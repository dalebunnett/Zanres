# ZANRES website (Node.js)

An exact copy of https://zanres.co.uk, taken 17 Dec 2026, served by a small Node.js server.

## Run it

```
npm start
```

Then open http://localhost:3000. Set `PORT` to use another port. Node 18 or newer; there are no packages to install.

Pages: `/`, `/peterhead`, `/mintlaw`, `/cafe`, `/order`.

## What's inside

- `server.js` serves `public/` and sends every page route to `index.html`, as the live site does.
- `public/` holds the site's own built code, plus every image (`public/images`) and font (`public/fonts`).

## Differences from the live site

- Base44 platform scripts are removed (sign-in token hook, page-view logging, demo banner, visitor tracking, analytics), so the copy doesn't depend on Base44's servers.
- Every image and font is stored in this repo. The only thing still loaded from the internet is the Restajet ordering widget on `/order`.
