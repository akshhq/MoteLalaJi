'use strict';
(() => {
  const viewer = document.getElementById('rotation');
  if (!viewer) return;
  const stage = viewer.parentElement;
  const controls = document.querySelector('.spin-tools');
  const strip = viewer.querySelector('img');
  const image = document.getElementById('productImage');
  const tabs = document.querySelectorAll('.viewChoice');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const views = 8,
    step = 360 / views;
  const wrap = (value) => ((value % 360) + 360) % 360;

  // Build a surface from the eight silhouettes. Each horizontal slice has
  // a centre and radius measured in each camera, from the hair to the hem.
  function profiles(width, height) {
    const sheet = document.createElement('canvas');
    sheet.width = strip.naturalWidth;
    sheet.height = height;
    const ctx = sheet.getContext('2d');
    ctx.drawImage(strip, 0, 0);
    const rgba = ctx.getImageData(0, 0, sheet.width, height).data;
    return Array.from({ length: views }, (_, i) => {
      const rows = new Float32Array(height * 2);
      for (let y = 0; y < height; y++) {
        const start = (y * sheet.width + i * width) * 4 + 3;
        let a = 0,
          b = width - 1;
        while (a < b && rgba[start + a * 4] < 92) a++;
        while (b > a && rgba[start + b * 4] < 92) b--;
        rows[2 * y] = a === b ? width / 2 : (a + b + 1) / 2;
        rows[2 * y + 1] = a === b ? 1 : (b - a + 1) / 2;
      }
      // Smooth the contour so embroidery and hair do not create spikes.
      return rows.map((v, j) => {
        if (j < 4 || j >= rows.length - 4) return v;
        return (rows[j - 4] + 4 * rows[j - 2] + 6 * v + 4 * rows[j + 2] + rows[j + 4]) / 16;
      });
    });
  }

  function makeRenderer() {
    const canvas = document.createElement('canvas');
    const w = (canvas.width = strip.naturalWidth / views),
      h = (canvas.height = strip.naturalHeight);
    const gl = canvas.getContext('webgl2', { depth: false, antialias: false, powerPreference: 'low-power' });
    if (!gl) return null;
    const slices = profiles(w, h);
    const program = gl.createProgram();
    function shader(type, source) {
      const s = gl.createShader(type);
      gl.shaderSource(s, '#version 300 es\nprecision highp float;\n' + source);
      gl.compileShader(s);
      gl.attachShader(program, s);
      gl.deleteShader(s);
    }

    // One triangle strip around the front half of each ring. The rear
    // half is occluded. Project the visible 3D points into both cameras.
    shader(
      gl.VERTEX_SHADER,
      `
      layout(location=0) in vec2 cameraA;
      layout(location=1) in vec2 cameraB;
      uniform vec2 size;
      uniform float fraction;
      uniform vec2 columns;
      out vec3 uv;
      out float weight;
      void main(){
        float y=float(gl_InstanceID + gl_VertexID%2);
        float longitude=(float(gl_VertexID/2)/32.0-0.5)*3.14159265;
        vec2 xz=vec2(sin(longitude),cos(longitude));
        // Use a shallower surface for the wide, relatively flat folds.
        float arc=mix(0.72,0.53,smoothstep(0.1,0.22,y/size.y));
        float turn=fraction*arc;
        float other=arc-turn;
        vec2 ring=mix(cameraA,cameraB,fraction);
        float x=ring.x+ring.y*xz.x;
        gl_Position=vec4(x/size.x*2.0-1.0,1.0-y/size.y*2.0,0.,1.);
        vec2 projected=vec2(dot(xz,vec2(cos(turn),-sin(turn))),dot(xz,vec2(cos(other),sin(other))));
        uv=vec3((columns+(vec2(cameraA.x,cameraB.x)+vec2(cameraA.y,cameraB.y)*projected)/size.x)/8.0,y/size.y);
        // Prefer a single camera for detail, especially near the face.
        float bias=mix(0.06,0.23,smoothstep(0.1,0.2,y/size.y));
        weight=smoothstep(0.36,0.64,fraction-bias*xz.x);
      }
    `,
    );
    shader(
      gl.FRAGMENT_SHADER,
      `
      uniform sampler2D photos;
      in vec3 uv;
      in float weight;
      out vec4 color;
      void main(){
        vec4 a=texture(photos,uv.xz);
        vec4 b=texture(photos,uv.yz);
        // Use the unobstructed projection at a gap between arm and torso.
        float coverage=weight*(1.0-weight)*(b.a-a.a);
        color=mix(a,b,clamp(weight+coverage,0.0,1.0));
      }
    `,
    );
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, strip);
    gl.uniform2f(gl.getUniformLocation(program, 'size'), w, h);
    const fraction = gl.getUniformLocation(program, 'fraction');
    const columns = gl.getUniformLocation(program, 'columns');
    const buffers = slices.map((rows) => {
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, rows, gl.STATIC_DRAW);
      return buf;
    });
    gl.enableVertexAttribArray(0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribDivisor(0, 1);
    gl.vertexAttribDivisor(1, 1);
    const crop = strip.parentElement;
    canvas.addEventListener('webglcontextlost', () => {
      render = null;
      canvas.remove();
      strip.hidden = false;
      paint();
    });
    canvas.setAttribute('aria-hidden', 'true');
    crop.append(canvas);
    strip.hidden = true;
    return (degrees) => {
      const first = Math.floor(degrees / step),
        second = (first + 1) % views;
      for (const [index, view] of [first, second].entries()) {
        gl.bindBuffer(gl.ARRAY_BUFFER, buffers[view]);
        gl.vertexAttribPointer(index, 2, gl.FLOAT, false, 0, 0);
      }
      gl.uniform2f(columns, first, second);
      gl.uniform1f(fraction, degrees / step - first);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 66, h);
    };
  }

  let angle = 0,
    target = 0,
    drag = null,
    render = null,
    ready = false,
    failed = false;
  let raf = 0,
    last = 0;

  function load() {
    if (!failed && !strip.hasAttribute('src')) strip.src = viewer.dataset.sprite;
  }

  // The images are 45° apart. Render arbitrary angles during a drag and
  // settle on one of 24 stops, away from the midpoint between cameras.
  const increment = () => (ready && !render ? step : step / 3);
  const nearest = (value, spacing) => Math.round(value / spacing) * spacing;
  function paint() {
    const degrees = wrap(angle);
    const frame = Math.round(degrees / step) % views;
    const actual = render ? Math.round(degrees) % 360 : frame * step;
    const rotated =
      ready && !viewer.hidden && (render ? degrees !== 0 || !!drag || angle !== target : frame !== 0);
    stage.classList.toggle('turned', rotated);
    if (rotated) {
      if (render) render(degrees);
      else strip.style.transform = `translate3d(${(-frame * 100) / views}%,0,0)`;
    }
    viewer.setAttribute('aria-valuenow', actual);
    viewer.setAttribute('aria-valuetext', actual + '°');
    viewer.setAttribute('aria-busy', 'false');
  }

  strip.onload = () => {
    try {
      render = makeRenderer();
    } catch {
      /* Local files or blocked WebGL use the original strip. */
    }
    ready = true;
    if (!render && !drag && target) {
      angle = target = nearest(target, step) || Math.sign(target) * step;
    }
    if (angle !== target) raf = requestAnimationFrame(tick);
    else paint();
  };
  strip.onerror = () => {
    failed = true;
    viewer.hidden = controls.hidden = true;
    paint();
  };

  function tick(now) {
    raf = 0;
    const dt = last ? Math.min(48, now - last) : 16;
    last = now;
    angle += (target - angle) * (1 - Math.exp(-dt / (drag ? 22 : 65)));
    if (Math.abs(target - angle) < 0.15 || reduced.matches || (ready && !render)) angle = target;
    paint();
    if (angle !== target) raf = requestAnimationFrame(tick);
    else last = 0;
  }
  function turn(to) {
    if (failed || viewer.hidden) return;
    load();
    target = to;
    // Keep the first movement queued while the WebP downloads on touch.
    if (!ready) {
      viewer.setAttribute('aria-busy', 'true');
      return;
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  viewer.addEventListener('pointerenter', load, { once: true });
  viewer.addEventListener('focus', load, { once: true });
  viewer.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    load();
    image.getAnimations().forEach((a) => a.cancel());
    viewer.setPointerCapture(e.pointerId);
    target = angle;
    drag = {
      id: e.pointerId,
      start: angle,
      x: e.clientX,
      prev: e.clientX,
      time: e.timeStamp,
      speed: 0,
      scale: 360 / Math.max(300, Math.min(620, viewer.clientWidth)),
    };
    viewer.classList.add('turning');
  });
  viewer.addEventListener('pointermove', (e) => {
    if (drag?.id !== e.pointerId) return;
    const dt = e.timeStamp - drag.time;
    if (dt > 0) drag.speed = 0.65 * drag.speed + (0.35 * (e.clientX - drag.prev) * drag.scale) / dt;
    drag.prev = e.clientX;
    drag.time = e.timeStamp;
    turn(drag.start + (e.clientX - drag.x) * drag.scale);
  });
  function end(e) {
    if (drag?.id !== e.pointerId) return;
    let destination = target;
    if (e.type === 'pointerup' && !reduced.matches && e.timeStamp - drag.time < 65 && Math.abs(drag.speed) > 0.22)
      destination += Math.min(48, Math.max(-48, drag.speed * 55));
    drag = null;
    turn(nearest(destination, increment()));
    viewer.classList.remove('turning');
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) viewer.addEventListener(type, end);
  viewer.addEventListener('keydown', (e) => {
    const jump = increment();
    const to = {
      ArrowLeft: target - jump,
      ArrowDown: target - jump,
      ArrowRight: target + jump,
      ArrowUp: target + jump,
      Home: nearest(target, 360),
      End: nearest(target + jump, 360) - jump,
    }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    turn(to);
  });
  controls.querySelectorAll('[data-turn]').forEach((button) => {
    button.addEventListener('click', () => turn(target + Number(button.dataset.turn) * increment()));
  });
  tabs.forEach((tab) =>
    tab.addEventListener('click', () => {
      drag = null;
      cancelAnimationFrame(raf);
      raf = last = angle = target = 0;
      viewer.hidden = controls.hidden = failed || tab !== tabs[0];
      viewer.classList.remove('turning');
      paint();
    }),
  );
})();
