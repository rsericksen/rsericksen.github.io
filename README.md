# Ryan's homepage

My personal site and resume, built like it's 1998: a Windows 9X look, WordArt, a starfield background and a guestbook.

**Live site: https://rsericksen.github.io/**

![The homepage: a Windows 98 style window with Ryan Ericksen in WordArt lettering over a starfield](images/screenshot.png)

There are eleven secrets hidden on the page, and each one earns an achievement and a loot box. Find them all and there's one more prize. If you're stuck, try **Start > Run** and type `help`. Reading the source counts as cheating, but I respect it.

## Run it

It's plain HTML, CSS and JavaScript, with nothing to install or build. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Change it

| File | What's in it |
| --- | --- |
| `js/content.js` | All the words: bio, resume, projects, interests and links |
| `js/home.js` | Builds the homepage and hides the secrets |
| `js/apps.js` | What goes inside each window |
| `js/extras.js` | Achievements, loot and the hockey game |
| `js/bass.js` | The playable bass |
| `css/style.css`, `css/home.css` | The shared Windows look, and the homepage layout |
| `images/` | The TV and PlayStation, the portrait and photo that go on its screen, and the link preview |
| `404.html` | The page for broken links |
| `tools/build_resume.js` | Copies the resume into `index.html` for people and search engines without JavaScript. Run `node tools/build_resume.js` after changing it |
| `tools/retro_photo.py` | Turns a photo into a Game Boy Camera style picture (macOS) |

The page title, description and link preview are in `index.html`.

## Credits

- The pixel fonts are "MS Sans Serif" and "MS Sans Serif Bold" by lou, licensed [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), by way of [98.css](https://github.com/jdan/98.css). Details are in [`fonts/CREDITS.txt`](fonts/CREDITS.txt).
- The 88x31 buttons are originals from the 1990s and 2000s, by way of [The 88x31 GIF Collection](https://cyber.dabamos.de/88x31/). They belong to whoever made them.
- This is a fan-made tribute. It isn't affiliated with Microsoft, Sony, Square Enix, the New Jersey Devils, *Dungeon Crawler Carl*, or any of the companies on the buttons.
