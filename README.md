# Evolve Credit Business Academy

Public interactive demo for entrepreneurs exploring a credit repair and funding business. Compare the two launch packages, try a sample sales handoff, and walk through a simulated consultation booking. The demo uses sample details. Live bookings, lead collection, and enrollment are disabled.

The production target is the Vercel project `evolve-business-launch`. Vercel has verified the custom-domain assignment for `evolvecredit.academy`. The site requests search-engine exclusion through robots directives.

## Run locally

Run these commands from the repository root with Node 22 or newer.

```sh
node --test
node build.mjs
```

Open `dist/index.html` or serve `dist/` with a static web server. For demo behavior, evidence status, and the remaining live integrations, see [the implementation handoff](HANDOFF.md).
