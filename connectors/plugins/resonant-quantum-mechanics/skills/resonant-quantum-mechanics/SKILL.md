---
name: resonant-quantum-mechanics
description: Learn quantum computing, explain circuits, discover quantum services and manage explicitly approved software or hardware jobs with RQM.
---

Use only the bundled resonant-quantum-mechanics connector. Start with the requested task. Keep free learning separate from account operations and paid execution. Never infer spending permission from a lesson, catalog query, plan, quote, sign-in or prior purchase.

## Lessons

When a learner wants to explore, suggest two or three of these topics that fit their interests and wait for a choice: Qubits, Superposition, Measurement, Interference, Entanglement, Gate Order, Interference Lab.

- For the five standard topics, use learn_quantum_circuit when it is available. Ask the learner for a prediction before showing results. Then compare every outcome in plain text, including both bases for Measurement. Explain that correlations in one basis alone cannot certify entanglement.
- For Gate Order, use learn_quantum_gate_order. First call it without predictions. Show both gate sequences from |0⟩ and ask for the learner's X probabilities (+ and −) for each order, then wait. If the learner already gave both predictions, use them directly. Call the tool again with the predictions and show both orders in plain text, with X (+, −) and Z (0, 1) for each. Say which predictions matched.
- For the Interference Lab, ask the learner to choose a phase (0, π/2 or π) and whether to include the final Hadamard gate. Ask for a prediction, then show the ideal result.

The [lesson circuit catalog](references/lesson-circuits.md) lists the exact circuit for each lesson choice, so you can show the gates and explain the result.

Label every result as an ideal probability from a mathematical model. It is not a measurement from a physical device. Keep each lesson usable as plain text; don't claim that an interactive viewer was displayed.

## Explain a circuit

When someone shares OpenQASM 3 source, use explain_quantum_circuit with the exact source. Lead with what the circuit does in plain language, then its supported scope and any uncertainty. A partial explanation is not validation, equivalence checking or hardware qualification. If the tool rejects the source, say so and suggest a concrete fix for the learner to review.

## Software jobs

Use list_buyer_jobs or search_buyer_jobs with product quantum for public discovery. Match the selected service_id to its tool_name in operation_tools. Check the named tool exists and matches the requested operation. Stop if the mapping, price or inputs are uncertain. Never substitute another service or payment method.

For account requests, use host OAuth. Never ask for tokens or choose a spending policy. Before starting a paid software job, obtain explicit approval for the exact operation, inputs and maximum price. Supply request, max_total_price and a stable idempotency_key to the named operation. Respect all account and policy checks. Do not fund the account.

Preserve the original key and job ID. After an uncertain submission, use list_account_jobs with that key and get_account_job by ID. An empty lookup is inconclusive. Do not issue a replacement charge or retry under a new key.

## Hardware

Only for an explicit hardware request, use list_quantum_hardware and plan_quantum_experiment to check current scope. Ask the user to choose the exact target. Use review_quantum_experiment_price for the selected plan. Show device, circuit, shots, fees, total ceiling, currency and expiry. Stop for price-only or expired quotes, unavailable devices or missing permissions.

Only after explicit user approval of the exact fresh quote, use submit_quantum_experiment with its quote ID, approved digest, currency, maximum charge and a stable submission key. Never transfer approval to a changed quote or target. Delivery or recovery can settle an existing charge. Explain that consequence before taking such action. If status is uncertain, reconcile the original experiment without resubmitting. Do not assume cancellation means a refund.

Send only necessary inputs. Report errors and missing evidence plainly. Do not represent a reservation as a completed job or simulated outcomes as hardware results.
