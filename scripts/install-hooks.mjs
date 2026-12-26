import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";

// Git worktrees have a .git file. Hosting providers may omit Git metadata entirely.
if (existsSync(".git") && !process.env.CI && process.env.LEFTHOOK !== "0") {
	execFileSync("lefthook", ["install"], { stdio: "inherit" });
}
