// This file configures the initialization of Sentry on the server.
// The config you add here will be used whenever the server handles a request.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import { init, serveTunnelIntegration } from "@sentry/nextjs";

if (process.env["NODE_ENV"] === "production") {
  init({
    dsn: "https://bee7036eb429c556dd0f999127e11598@o308775.ingest.us.sentry.io/4512232803270656",

    // Define how likely traces are sampled. Adjust this value in production, or use tracesSampler for greater control.
    tracesSampleRate: 1,

    dataCollection: {
      // To disable sending user data and HTTP bodies, uncomment the lines below. For more info visit:
      // https://docs.sentry.io/platforms/javascript/guides/nextjs/configuration/options/#dataCollection
      // userInfo: false,
      // httpBodies: [],
    },
  });
  serveTunnelIntegration();
}
