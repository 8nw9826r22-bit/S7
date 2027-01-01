# Music
Landscape music player, gradient clock and driving dashboard for iPhone. No build step, no outside services, works offline.

## Update your app on GitHub
GitHub Pages does **not** unpack zip files. Don't upload the zip itself.
1. Unzip `music-app.zip` (on iPhone: tap it in the Files app). You get 7 files.
2. Open your existing GitHub repo > Add file > Upload files.
3. Choose all 7 files so they land in the root of the repo, replacing the old ones. Commit.
4. Wait a minute or two, open the app, close it fully and open it again.

Your songs, playlists and artwork are stored on the phone, not on GitHub, so they stay. Don't delete the Home Screen icon: that can delete your music.
After this version the app opens straight from the phone and checks for updates in the background, so a new upload shows the *second* time you open it.

First time only: make a repo, upload the files, then Settings > Pages > Deploy from branch > main / root. Open the address in Safari > Share > Add to Home Screen.

## Pages (swipe left/right): Music · Clock
- **Music:** library button (top right) for Songs / Playlists / Up Next. Add songs from the Files app.
  ••• on a song: Play next, Add to queue, Add to playlist, Add artwork, Delete.
  Tap the album art to flip to the playlist cover. The Coverflow button lets you pick a playlist and swipe its covers.
- **Clock:** tap to change the colours (10 sets).
- **Dashboard:** tap the small icon at the top right of the clock. Tap it again for the clock. The gradient behind both is the same one.

## Dashboard gestures
| Do this | What happens |
|---|---|
| Swipe up or down on one half | Next or previous widget for that half |
| Tap a widget | Changes its style |
| Press and hold the speedometer | Swaps mph and km/h |
| Tap an empty area | Changes the colours |
| Swipe left or right | Changes page |

| Widget | Styles (tap to change) |
|---|---|
| Compass | 7: numbers, fine dial, pebble, segment ring, ball, flat ring, chrome star |
| Speedometer | 5: numbers, ring, segment display, turning drum, chrome orbit |
| G-force meter | 6: fine circle, disc, arrows, ball, grid, chrome ball |
| G-force graph | 3: line, soft fill, chrome tube |
| Height and climb | 2: segment display, chrome bars. Both show the shape of the road behind you |
| Music | 2: plain, chrome CD. Tap the artwork or title to change; the buttons only play and skip |

Height is in metres. Each column is about 200 m of road and the last one is where you are. The slope appears after about 120 m of driving. GPS height is rougher than GPS speed, so treat it as a guide.
The G-force dot moves the way you are pushed: up when braking, down when accelerating, left in a right-hand bend.
"--" means there is no live reading. iPhone may ask for location and motion access each time the app starts. If you see "Tap to start sensors", tap it.
Set the widgets up before you drive.

## Songs without artwork
They show the app's logo in one of five soft colours. Each song keeps its colour. Add your own picture from ••• > Add artwork and it takes over.

## Playing
One tap on play is enough. If a song is slow to load, the button pulses gently while it waits. If nothing starts within 25 seconds the app says so; close the app fully and reopen it.

## Battery and heat
Only the page you can see is drawn. The gradient redraws about 12 times a second, live gauges about 30, and quick changes (a number rolling over, a style change) at full speed. Location and motion sensors run only while the dashboard is on screen. In the background only the music keeps going.
The screen stays on while the app is open, and GPS has to run on the dashboard. Both still use battery, so charge the phone on long drives and lower the brightness if it gets warm.

## Shuffle
Every song plays once before any repeats, songs you just heard can't open the next round, and each round is a new order.

## If iOS closes the app
It reopens on the same screen with the same song, second, queue and shuffle order, paused. Press play to carry on. iOS doesn't let a web app start sound by itself.

## Adjusting the G-force smoothing
In `index.html`, search for `G_TUNE` (height has its own, `ALT_TUNE`). All the settings are there with notes. If it feels jumpy, raise `smooth` a little (for example .080 to .090). If it feels late, lower it.

The clock and dashboard drift slowly to protect the OLED screen. The screen stays on while the app is open.
