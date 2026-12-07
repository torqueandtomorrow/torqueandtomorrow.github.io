# Torque & Tomorrow – channel website

Free static site for GitHub Pages: https://torqueandtomorrow.github.io

Engineered for what's next. Automotive · Engineering · Technology.

## What's here

| Path | What it is |
|---|---|
| `index.html` | Home: animated intro banner, latest Shorts, latest videos, subscribe |
| `videos.html` | Every video and Short, with All / Videos / Shorts filter |
| `about.html` | About the channel |
| `links.html` | YouTube, Shorts, Facebook, channel intro |
| `assets/data/videos.js` | **The video list.** Newest first. Edit by hand or let the updater do it |
| `.github/workflows/update-videos.yml` | Every 6 hours, reads the channel's YouTube feed and adds new uploads |
| `scripts/update_videos.py` | The script that workflow runs |

No build step, no libraries, no cost. Videos play from YouTube when clicked.

## Publish (one time)

1. Create a **public** repository named exactly `torqueandtomorrow.github.io` on the `torqueandtomorrow` account.
2. Upload everything in this folder (keep the folders; include `.github` and `.nojekyll`).
3. Settings → Pages → Source: *Deploy from a branch* → `main` / root → Save.
4. Settings → Actions → General → Workflow permissions: *Read and write* → Save.
5. Actions tab → *Update videos* → *Run workflow* once to pull the latest uploads.

## Adding a video by hand

Add a line at the top of `assets/data/videos.js`:

```js
{ "id": "YOUTUBE_ID", "title": "Video title", "type": "short" },
```

This is a channel/portfolio site: nothing is sold here, which keeps it within GitHub Pages' rules.
