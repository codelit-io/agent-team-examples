import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { test } from "node:test";

const directories = await readdir(new URL("../examples", import.meta.url));

test("every example has a valid, internally connected workflow", async () => {
  assert.ok(directories.length >= 5);
  for (const directory of directories) {
    const workflow = JSON.parse(await readFile(new URL("../examples/" + directory + "/agent-workflow/workflow.json", import.meta.url), "utf8"));
    assert.ok(workflow.title);
    assert.ok(workflow.goal);
    assert.ok(workflow.agents.length >= 2);
    assert.ok(workflow.steps.length >= 2);
    assert.ok(workflow.evaluations.length > 0);
    const agents = new Set(workflow.agents.map((agent) => agent.id));
    const steps = new Set(workflow.steps.map((step) => step.id));
    const tools = new Set(workflow.tools.map((tool) => tool.id));
    for (const agent of workflow.agents) {
      for (const tool of agent.tools) assert.ok(tools.has(tool), directory + " references missing tool " + tool);
    }
    for (const step of workflow.steps) {
      assert.ok(step.actor === "human" || agents.has(step.actor), directory + " references missing actor " + step.actor);
      for (const next of step.next) assert.ok(steps.has(next), directory + " references missing step " + next);
    }
    const highRisk = workflow.tools.some((tool) => tool.riskLevel === "high");
    const guarded = workflow.guardrails.some((guardrail) => guardrail.severity === "high")
      || workflow.steps.some((step) => step.actor === "human" || step.handoffMode === "needs-approval");
    assert.ok(!highRisk || guarded, directory + " has an unguarded high-risk tool");
  }
});
