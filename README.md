# Herman Suede — Music

A self-contained listening page built around Herman Suede's **real** public catalogue.

**Live demo:** https://dist-two-blue-62.vercel.app

Open `index.html` in a browser. No build step or server is required.

## What is in it

- **28 real tracks** from the artist's Audiomack account, newest first.
- **Real titles, artwork, album, release date, producer, genre and play counts.**
- **Real waveform data** — the bars are drawn from Audiomack's amplitude samples, not generated.
- **Real audio playback** — each track streams from Audiomack's signed CDN URL through a standard `<audio>` element.
- **Real links** — every row opens the actual Audiomack release in a new tab. The artist cards open the verified Spotify, Apple Music, YouTube, Audiomack, Instagram and X pages.
- The homepage cover uses the supplied `Herman-4.png` image as a full-bleed, heavily blurred backdrop with a dark music-app scrim and sharp artwork in front. A waveform strip along the bottom of the cover is drawn from the current track's real Audiomack amplitude samples and pulses gently during playback. The player area picks up the same artwork as a blurred backdrop.
- **Listening gate:** “She Get” starts locked. Play 30 real seconds of “Be Mine” — documented by Unorthodox Reviews as his break-out single — to unlock it. The gate shows live progress and keeps the official Audiomack link available. The unlock lasts for the current visit only and resets on every page reload. Seeking backwards never counts as listening; next/previous simply skip the locked track.
- **Listening suspense:** each track opens with a short factual clue in the player and in a toast when selected. After 30 seconds of real playback, the clue flips to a sourced payoff that leads into the full story panel. Clues and payoffs live in `stories.js` and never invent a meaning for a song.
- **After listening:** 30 seconds of real playback unlocks a sourced “Behind the song” panel for that track, with the documented story and the credited people. Tracks without a published song-by-song account say so instead of inventing one. Research lives in `stories.js`.
- **Artist portfolio:** a sourced biography with a documented timeline, stats, musical influences, signature tracks that play from the page, recognition and a source ledger. “In his own words” is a dedicated editorial story: each real quote is set as a chapter with its own published image, caption and source link. Unverified claims are left out and date conflicts are stated rather than smoothed over. Research lives in `portfolio.js`.
- **Real image gallery:** nine real Herman Suede images from the project and cited press, with a keyboard-accessible lightbox and a link back to each published source.
- **Editorial design system:** a Fraunces display serif for headlines, DM Sans for interfaces and IBM Plex Mono for data labels; a warm signature accent used for monograms, section rules and active states; larger type scale and generous spacing. Still flat, with no gradients.
- **Brand mark:** the supplied `logo.png` appears in the sidebar brand lockup, a compact top-bar mark on tablet layouts, the footer and the browser favicon, with a quiet hover treatment in the sidebar.
- **Soft white theme with a dark cover:** one calm, low-glare light palette for the page, flat and gradient-free, plus a darker Spotify/Audacity-style cover at the top. Every colour comes from shared tokens, so the player, gallery, lightbox and controls stay consistent.
- **Motion system:** opening choreography for the hero, staggered scroll reveals, alternating quote-story entrances, gentle hero parallax, pointer-aware cover tilt, count-up portfolio stats, lightbox entrances and tactile hover states. Effects use transform and opacity, and collapse under `prefers-reduced-motion`.
- **Scroll experience:** a reading-progress line in the top bar, scroll-aware navigation, a back-to-top button and reduced-motion support.
- Persistent mini player, keyboard shortcuts, search, sort and responsive layout.

## Keep playback working

Audiomack's CDN links are signed and expire after roughly four hours. `songs.js` contains the current signed URLs and the time they were fetched.

If playback stops, run:

```powershell
python refresh_streams.py
```

Then reload `index.html`. The script uses only the Python standard library; it re-fetches the catalogue and writes fresh signed URLs into `songs.js`.

## Controls

| Input | Action |
|---|---|
| Click a track row | Load and play that track |
| Click the arrow in a row | Open the real release on Audiomack |
| Click / drag the waveform | Seek within the current track |
| `Space` | Play / pause |
| `J` / `K` | Next / previous track |
| `M` | Mute |
| `←` / `→` | Seek 5 seconds while the waveform has focus; move between images in the lightbox |
| `Esc` | Close the image lightbox |

## Files

- `index.html` — page structure
- `styles.css` — flat responsive styling, no gradients
- `app.js` — player, waveform, catalogue list, search and sort
- `songs.js` — generated catalogue data and signed stream URLs
- `stories.js` — sourced post-listening stories, credits and source links
- `portfolio.js` — sourced artist biography, gallery, timeline, influences and recognition
- `logo.png` — artist brand mark used in the sidebar, tablet top bar, footer and favicon
- `herman-*.webp` — optimized real artist and press images used by the gallery
- `refresh_streams.py` — regenerates `songs.js` with fresh official stream URLs

## Notes

The page contains no invented songs, fake notes, placeholder links, generated demo audio or invented song stories. Artwork and metadata come from the artist's public Audiomack account; the biography and post-listening context come from cited published sources. For a public launch, confirm rights for the audio and artwork with the artist or rights holder.
