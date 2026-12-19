# Optional mobile ZION cinematic introduction

Place the authorized portrait-oriented H.264/AAC MP4 at `public/assets/zion-intro.mp4`, or configure `VITE_ZION_INTRO_URL` to an authorized public HTTPS media URL before building. Do not use a Google Drive preview page as the video source. Encode with fast-start metadata and use a server supporting byte-range requests.

- First eligible mobile visit: normal universe opens immediately; preload happens without a loading interface.
- Invitation appears only when the contiguous playable range from 0 reaches at least 80% of the duration and a frame is available.
- Accept: full-viewport native dialog, optional browser fullscreen, no native video controls; background audio is turned off to avoid overlap.
- Pause/resume, skip, Escape, end of film: native buttons or dialog cancellation; the original universe is preserved. Audio can be re-enabled via existing controls.
- Dismiss or accept: local preference suppresses repeat invitations; clear localStorage key zion.intro.v1.choice to test again.
- Media error, missing asset, connection stall during playback, or rejected play(): exit gracefully; no loading screen. Browsers that refuse to preload enough never display the invitation. Data saver disables preload. 80% is a playable-time threshold, not a guarantee of uninterrupted network delivery.

Manual QA: test Android Chrome and iOS Safari, slow/normal connections, missing video, reduced motion, portrait/landscape, pause/resume, skip/end, and returning visitors. Fullscreen API support depends on browser. Use devtools to verify no offer before 80% contiguous buffered duration.
