import { initBotId } from "botid/client/core";

// BotID runs on Vercel only. Loading it on localhost makes the
// challenge script fail and breaks the contact form.
const hostname = window.location.hostname;
const isLocalhost = hostname === "localhost" || hostname === "127.0.0.1";

if (!isLocalhost) {
  initBotId({
    protect: [
      {
        path: "/",
        method: "POST",
      },
      {
        path: "/api/contact",
        method: "POST",
      },
    ],
  });
}
