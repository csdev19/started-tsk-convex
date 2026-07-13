import alchemy from "alchemy";
import { TanStackStart } from "alchemy/cloudflare";
import { env } from "./config/env";

const app = await alchemy("starter-tsk-convex", {
	password: env.ALCHEMY_PASSWORD,
});

export const web = await TanStackStart("web", {
	bindings: {
		VITE_CONVEX_URL: process.env.VITE_CONVEX_URL || "",
		VITE_CONVEX_SITE_URL: process.env.VITE_CONVEX_SITE_URL || "",
	},
	dev: {
		command: "pnpm run dev:vite",
	},
});

console.log(`Web    -> ${web.url}`);

await app.finalize();
