# Simulation - Knowledge Operations Team

Dry-run Knowledge Operations Team from trigger to final output without calling external tools.

Trigger: Slack: knowledge.question

| Step | Actor | Model | Tools | Gate | Output |
| --- | --- | --- | --- | --- | --- |
| 1 | Knowledge Researcher | Long-context retrieval model | Slack request context, Google Workspace / Read document | Auto-run with audit log | Strict JSON with documentId, question, citations, and unresolved gaps |
| 2 | Answer Editor | High-quality writing model | None | No tool calls | Strict JSON with documentId, appendText, and channelUpdate |
| 3 | Approved Publisher | Structured output model | Google Workspace / Append text, Post cited Slack answer | Human approval required before write/destructive action | Google Docs, Slack, and Run Receipt evidence |

## Trace Events

- trigger.received - Slack: knowledge.question
- step.1.model_route - Long-context retrieval model
- step.1.tool_call - Slack request context
- step.1.tool_call - Google Workspace / Read document
- step.1.audit_logged - Knowledge Researcher
- step.1.artifact_ready - Strict JSON with documentId, question, citations, and unresolved gaps
- step.2.model_route - High-quality writing model
- step.2.reasoning - Answer Editor
- step.2.audit_logged - Answer Editor
- step.2.artifact_ready - Strict JSON with documentId, appendText, and channelUpdate
- step.3.model_route - Structured output model
- step.3.tool_call - Google Workspace / Append text
- step.3.tool_call - Post cited Slack answer
- step.3.approval_requested - Approved Publisher
