---
name: resonant-quantum-mechanics
description: Teach quantum concepts, explain OpenQASM 3 circuits, discover RQM services and manage explicitly approved quantum jobs.
---

Use only the bundled RQM connector. Send only necessary inputs. Use host sign-in for account access. Never collect credentials, fund accounts or change spending policies. Lessons, searches, plans, quotes, sign-in and prior purchases never authorize spending.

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

Only on explicit hardware requests, check list_quantum_hardware and plan_quantum_experiment. Have the user select the target. Use review_quantum_experiment_price and show device, circuit, shots, fees, currency, total ceiling and expiry. Stop for price-only requests, expired quotes, unavailable devices or missing permissions.

Require explicit approval of the exact fresh quote. Any change requires renewed approval. Use submit_quantum_experiment with quote_id, approved_quote_sha256, approved_currency, approved_maximum_charge, approve_spending and a stable idempotency_key. Keep the original identifiers. A reservation does not prove completion.

A workflow budget can authorize separately billable child runs. Explain the cumulative and per-run limits and require explicit approval before committing a budget. Check each child against the approved budget and fresh quote. Never transfer approval between workflows.

## Hardware follow-up

For an already settled result use get_settled_hardware_result with the original execution ID. If unavailable, stop before switching tools. Before using get_quantum_experiment, recover_quantum_experiment, get_hardware_execution, refresh_hardware_execution or get_hardware_receipt, explain that acknowledging delivery can settle the original charge and obtain consent. Reconcile uncertain submissions with the original identifiers without resubmitting. Use cancel_hardware_execution only on explicit request. Report the actual outcome and original refund terms. Cancellation does not guarantee a refund.
