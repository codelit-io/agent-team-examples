# Simulation - Refund Resolution Team

Dry-run Refund Resolution Team from trigger to final output without calling external tools.

Trigger: App Event: refund.requested

| Step | Actor | Model | Tools | Gate | Output |
| --- | --- | --- | --- | --- | --- |
| 1 | Case Investigator | Grounded reasoning model | Zendesk / Search tickets, Shopify / Look up order, Stripe / Retrieve payment | Log approval context before tool use | Strict JSON preserving ticketId, paymentIntentId, maximumRefundAmount, refundPolicy, and requestSummary with source evidence |
| 2 | Refund Decision | Conservative policy model | None | No tool calls | Strict JSON with paymentIntentId, refundAmount, maximumRefundAmount, refundReason, ticketId, ticketStatus, customerReply |
| 3 | Refund Operator | Structured output model | Stripe / Create refund | Human approval required before write/destructive action | Strict JSON preserving ticketId, ticketStatus, customerReply plus Stripe receipt |
| 4 | Support Closer | Customer-safe writing model | Zendesk / Update ticket | Human approval required before write/destructive action | Financial and Zendesk Run Receipt |

## Trace Events

- trigger.received - App Event: refund.requested
- step.1.model_route - Grounded reasoning model
- step.1.tool_call - Zendesk / Search tickets
- step.1.tool_call - Shopify / Look up order
- step.1.tool_call - Stripe / Retrieve payment
- step.1.approval_requested - Case Investigator
- step.1.artifact_ready - Strict JSON preserving ticketId, paymentIntentId, maximumRefundAmount, refundPolicy, and requestSummary with source evidence
- step.2.model_route - Conservative policy model
- step.2.reasoning - Refund Decision
- step.2.audit_logged - Refund Decision
- step.2.artifact_ready - Strict JSON with paymentIntentId, refundAmount, maximumRefundAmount, refundReason, ticketId, ticketStatus, customerReply
- step.3.model_route - Structured output model
- step.3.tool_call - Stripe / Create refund
- step.3.approval_requested - Refund Operator
