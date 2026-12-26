# Ads Dashboard

A Next.js dashboard for displaying advertising metrics. The repository includes a landing page, login page, dashboard and a metrics API route.

## Run locally

Install Node.js and npm, then run:

```sh
npm install
npm run dev
```

The application uses configuration in [`src/lib/firebase.js`](src/lib/firebase.js). Features that connect to external services require a working project and appropriate credentials.

The application code is in [`src/app/`](src/app/). Use `npm run build` to create a production build.
