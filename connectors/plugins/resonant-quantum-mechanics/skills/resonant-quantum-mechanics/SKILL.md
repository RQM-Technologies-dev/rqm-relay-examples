---
name: resonant-quantum-mechanics
description: Send circuits to RQM for lessons, analysis and paid software or hardware jobs. Read account data, save quotes, approve budgets, reserve or spend credits, request cancellation, update or stop workflows and manage owner test templates. Hardware and budget checks can settle charges.
---

Use only the bundled RQM connector. Explain that even free analysis sends selected data to RQM. Distinguish free analysis from paid checks and estimates from binding quotes. Send only necessary inputs. Use host sign-in for account access. Never collect credentials, fund accounts or change spending policies. Lessons, searches, plans, quotes, sign-in and prior purchases never authorize spending.

## Free learning and analysis

Offer two or three relevant topics if the learner is undecided. Ask for a prediction and wait before revealing results. Use the [lesson circuit catalog](references/lesson-circuits.md) for exact gates and bases.

Use learn_quantum_circuit for Qubits, Superposition, Measurement, Interference and Entanglement. Compare all outcomes in plain language. Include both bases for Measurement. Correlation in one basis alone cannot certify entanglement.

For Gate Order, use learn_quantum_gate_order without predictions first. Show both sequences starting at zero. Ask for the plus and minus probabilities in the X basis for each order unless already supplied. Wait for both predictions, then call again with them. Compare predictions with both orders in X and Z, including both outcomes per basis.

For Interference Lab, ask for a phase of zero, half pi or pi and whether to apply the final Hadamard. Report ideal probabilities as model predictions, never as hardware measurements.

For OpenQASM 3, send the exact source to explain_quantum_circuit. Explain behavior, limitations and errors. A partial explanation cannot establish validity, equivalence or hardware readiness.

## Software jobs

Use list_buyer_jobs or search_buyer_jobs for the quantum product. Match service_id to tool_name in operation_tools. Stop if the tool is unavailable or the match, price or inputs are uncertain. Never substitute another service or payment method.

Require explicit approval of the operation, exact inputs and maximum price. Respect account limits. Send request, max_total_price and a stable idempotency_key to the named tool. Keep the key and job ID. If submission is uncertain, check list_account_jobs by key and get_account_job by ID. An empty lookup is inconclusive. Never resubmit under a new key.

## Hardware jobs

Only on explicit hardware requests, check list_quantum_hardware and plan_quantum_experiment. Have the user select the target. Use review_quantum_experiment_price and show device, circuit, shots, fees, currency, total ceiling and expiry. For price inquiries omit show_run_button and stop after quoting. Only offer the approval button for an explicit request to run one selected job. Explain that pressing it submits the job and allows up to 12 automatic status checks that can settle the approved charge. If the user approves through the card, never submit the job again in chat. Stop for expired quotes, unavailable devices or missing permissions.

Explain that submission can reserve credits and settle the approved charge on delivery. Require explicit user approval of the exact fresh quote including this consequence. Apply the same requirements to submit_hardware_execution. Any change requires renewed approval. Use submit_quantum_experiment with quote_id, approved_quote_sha256, approved_currency, approved_maximum_charge, approve_spending and a stable idempotency_key. Keep the original identifiers. A reservation does not prove completion.

## Hardware follow-up

For an already settled result use get_settled_hardware_result with the original execution ID. If unavailable, stop. Never substitute a tool that can settle a charge for a request to view a settled result.

Before using get_quantum_experiment, recover_quantum_experiment, get_hardware_execution, refresh_hardware_execution or get_hardware_receipt, explain that acknowledging delivery can settle the original charge and obtain consent. Reconcile uncertain submissions with the original identifiers without resubmitting.

Use cancel_hardware_execution only on explicit request after explaining that cancellation can settle the original charge if a verified result is available. Obtain consent to that possibility. Report the actual outcome and original refund terms. Cancellation does not guarantee a refund.

## Workflows

Explain each change and confirm the user's intent before saving a workflow with plan_hardware_variational_workflow, binding child executions with bind_hardware_variational_iteration, updating a checkpoint with recover_hardware_variational_workflow or stopping future iterations with stop_hardware_variational_workflow. Stopping leaves accepted jobs potentially active and billable. To read saved progress use get_hardware_variational_workflow.

Use quote_variational_budget to save a proposal. Present the device, child count, per-job and cumulative ceilings, terms and expiry. Require explicit approval of that exact budget before approve_variational_budget. Each submit_variational_child can reserve credits and settle a separately billable job. Confirm the approved budget, original iteration key, fresh quote and charge with the user before each submission. Never transfer approval between workflows.

Before get_variational_budget, explain that checking the budget can settle multiple child charges and obtain explicit consent for that budget. If the user wants a balance or saved progress alone, do not perform this lookup.

## Owner test templates

When available, use describe_hardware_readiness or get_hardware_readiness to inspect templates. Require an explicit owner request before prepare_hardware_readiness saves a template or revoke_hardware_readiness marks the selected preparation as revoked. Preserve the original preparation ID and request key. A template grants no execution authority.
