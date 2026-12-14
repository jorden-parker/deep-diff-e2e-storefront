# deep-diff-e2e-storefront

A small Vite and React demo storefront used as an end-to-end test target for [deep-diff](https://github.com/jorden-parker/deep-diff). Its pages call a built-in mock API with `fetch` and `axios`.

## Requirements

- Node.js and npm (`package-lock.json`; no version is pinned)

## Run

```sh
git clone https://github.com/jorden-parker/deep-diff-e2e-storefront.git
cd deep-diff-e2e-storefront
npm install
npm run dev
```

The Vite dev server serves the pages (`/`, `/products`, `/about`, `/contact`) and the `/api/summary`, `/api/products` and `/api/team` endpoints. `npm run build` builds it.
