import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const name = process.argv[2];
if (!name || !/^[a-z0-9-]+$/.test(name)) {
  console.error("Usage: npm run preview -- <example>");
  process.exit(1);
}
const path = resolve("examples", name, "agent-workflow", "workflow.json");
const workflow = JSON.parse(await readFile(path, "utf8"));
console.log("\n" + workflow.title);
console.log(workflow.goal + "\n");
for (const [index, step] of workflow.steps.entries()) {
  const approval = step.handoffMode === "needs-approval" || step.actor === "human" ? " [approval]" : "";
  console.log(String(index + 1).padStart(2, "0") + ". " + step.title + approval);
  console.log("    " + step.action);
}
console.log("\nPreview only: no model, connector, or Codelit service was called.\n");
