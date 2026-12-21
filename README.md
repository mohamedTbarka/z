# Z, the website

The web page of Z, a small operating system written from scratch for 64-bit
PCs, whose prompt is a compiler.

It is a static page: `index.html`, `style.css` and `z.js`, served by GitHub
Pages from the root of `main`. To look at it locally:

    python3 -m http.server 8000

The colours are Z's palette. `fonts/z8.woff` is the 8x8 character set Z draws
on screen, turned into a web font so that the page writes in the same letters.
The pictures in `img/` are Z running in QEMU at 960x540.

`z.js` imitates the prompt: a small reader for the same language, with a few of
Z's programs (Raml, Mandel, Buduh, Nim, Kings, Mlouk). The real prompt compiles
each line to x86-64.

The page is at https://mohamedtbarka.github.io/z/. Questions and ideas go to
the [discussions](https://github.com/mohamedTbarka/z/discussions); a star on
this repository tells me the work is worth going on with.
