// Nine of Cups waitlist site on Cloudflare (cf CLI). Static pages in public/, API in src/.
// D1 "nine-of-cups-waitlist" is in the EU jurisdiction, on the Flume x JetSkiBay account (where nineofcups.app lives).
// STATS_KEY is a secret, uploaded with `cf deploy --secrets-file ~/.config/nine-of-cups/secrets.json`; never in this repo.
import { bindings, defineConfig } from "cf/config";

import * as entrypoint from "./src/worker.js" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "nine-of-cups",
		entrypoint,
		compatibilityDate: "2026-12-01",
		env: {
			DB: bindings.d1({ id: "ffadd7f9-c049-407a-b0d0-49ea8575bc24" }),
			ASSETS: bindings.assets(),
			STATS_KEY: bindings.secret(),
		},
		assets: {
			runWorkerFirst: ["/api/*"],
		},
		domains: ["nineofcups.app", "www.nineofcups.app"],
		workersDev: true,
	},
});
