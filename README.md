# Swasa Sadhana V30
Performance edition derived from V29. Original media extracted without re-encoding.
Keep the entire folder together. For local testing, open CMD in this folder and run:
    py -m http.server 8000
Then open http://localhost:8000/ . Do not use file:// because audio fetches may be blocked.
For GitHub Pages, copy index.html, assets/ and service-worker.js into the existing repository root.
The service worker caches the shell and complete assets fetched after activation; partial audio downloads are not cached, so full offline playback is not guaranteed. No automatic bulk download.
