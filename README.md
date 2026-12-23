# SoundWave — Liquid Glass Music

A standalone HTML, CSS and JavaScript music player, including nine original
instrumental demo tracks, cover artwork, search, library, playlists, favorites,
ratings, split confirmations, magnetic save, and animated audio downloads.

## GitHub and Render
1. Extract this ZIP and create a new GitHub repository.
2. Upload the entire public folder and the two root files (README.md and render.yaml).
   Keep the folders intact. Do not upload the ZIP itself.
3. In https://dashboard.render.com/ select New > Static Site, connect GitHub
   and select the new repository.
4. Branch: main. Root Directory: leave blank.
   Build Command: test -f public/index.html
   Publish Directory: public
5. Select Deploy Static Site, then open the onrender.com URL shown in Render.
   Alternatively, deploy using the included render.yaml as a Blueprint.

## Local preview
Run a static HTTP server in the public folder, for example:
```sh
cd public
python -m http.server 8000
```
Then open http://localhost:8000. Using HTTP rather than file:// allows fetch-based
downloads and other browser features to work reliably.

## Notes
No Node.js server, dependency installation, API key, payment, or account sign-in
is required. The nine included tracks are original demo recordings, not a
Spotify or YouTube Music catalog. Imported audio and personal collections are
stored locally on the listener's browser and device.
