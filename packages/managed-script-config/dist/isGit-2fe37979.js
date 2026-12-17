import { existsSync, statSync } from "node:fs";
// src/internal/isGit.ts
const isGit = existsSync(".git") && statSync(".git").isDirectory();
export { isGit as t };

//# sourceMappingURL=isGit-2fe37979.js.map