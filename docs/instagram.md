# Updating Instagram reels

The [homepage Reels section](../index.html#muse) reads [data/reels.json](../data/reels.json). The [Instagram workflow](https://github.com/akshhq/MoteLalaJi/actions/workflows/instagram.yml) checks every 15 minutes. GitHub can delay scheduled runs. The first successful import replaces the sample clips with the 12 newest reels, newest first. The site shows a short caption and a local WebP cover. Clicking the cover opens the original Instagram post. No videos, signed media links or login tokens are copied from Instagram into the repository.

1. In [Meta Apps](https://developers.facebook.com/apps/), select or [create an Instagram app](https://developers.facebook.com/documentation/instagram-platform/create-an-instagram-app). Choose Instagram API setup with Instagram Login, add the professional account @motelalajii and accept its tester invitation if prompted. This integration uses `instagram_business_basic`.
2. [Generate a long-lived Instagram user token](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/get-started) for that account. Save it directly as the [GitHub Actions repository secret](https://github.com/akshhq/MoteLalaJi/settings/secrets/actions/new) `INSTAGRAM_ACCESS_TOKEN`. Never put it in the code, a chat, or a workflow input.
3. Run the workflow on main, or wait for the schedule. Without the secret the import is skipped. The workflow checks the username from `data/catalog.js`, ignores non-reel posts, and preserves the last feed if a request fails or returns no reels. Changed feeds trigger a Pages build. Pull the latest main before editing the website.

### Renewal

[Meta dashboard tokens last 60 days](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/business-login). Replace the secret before expiry, or opt into automatic renewal. For that option alone, put a fine-grained GitHub token restricted to this repository with [Secrets read and write](https://docs.github.com/en/rest/actions/secrets#create-or-update-a-repository-secret) in a second Actions secret named `INSTAGRAM_SECRET_WRITER`. This permission allows replacing any Actions secret in this repository. The weekly renewal job refreshes the Instagram token after 24 days and updates the secret via GitHub CLI. Renew the GitHub credential before its own expiry. If Instagram access is revoked, reconnect the account and replace the Instagram token manually.

Public repositories can have schedules [disabled after 60 days of inactivity](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule). Re-enable the workflow from Actions if needed.

### Feed format

Each item needs a cover and either an Instagram permalink or a video. The title and collection label are optional. For example, a sample local reel uses the following record.

```json
[
  {
    "title": "The groom edit",
    "collection": "Sherwanis",
    "cover": "assets/images/products/men/sherwanis/maharaja/story.webp",
    "video": "assets/videos/reel-6.mp4"
  }
]
```

For a link to a post, set `permalink` to its full HTTPS Instagram URL and omit `video`. If both fields are present, the reel plays on the site with a link to the original post. Covers and videos can use paths relative to the website root or public HTTPS URLs. The importer puts new thumbnails in `assets/images/instagram/`. If the feed is unavailable or empty, the Instagram profile link stays visible.
