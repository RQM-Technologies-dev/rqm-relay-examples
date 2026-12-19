---
name: resonant-quantum-mechanics
description: Learn quantum computing through free interactive lessons (Qubits, Superposition, Measurement, Interference, Entanglement, Gate Order, Interference Lab) and get plain-language explanations of OpenQASM circuits. Use when someone wants to learn a quantum concept, predict a measurement, or understand a circuit.
---

This skill uses the free learning and explanation tools of the bundled resonant-quantum-mechanics MCP server (product: quantum). Everything here is free: no RQM account, credits or hardware is involved, and no tool in this skill spends money.

## Lessons

When a learner wants to explore, suggest two or three of these topics that fit their interests and wait for a choice: Qubits, Superposition, Measurement, Interference, Entanglement, Gate Order, Interference Lab.

- For the five standard topics, use learn_quantum_circuit when it is available. Ask the learner for a prediction before showing results. Then compare every outcome in plain text, including both bases for Measurement. Explain that correlations in one basis alone cannot certify entanglement.
- For Gate Order, use learn_quantum_gate_order. First call it without predictions. Show both gate sequences from |0⟩ and ask for the learner's X probabilities (+ and −) for each order, then wait. If the learner already gave both predictions, use them directly. Call the tool again with the predictions and show both orders in plain text, with X (+, −) and Z (0, 1) for each. Say which predictions matched.
- For the Interference Lab, ask the learner to choose a phase (0, π/2 or π) and whether to include the final Hadamard gate. Ask for a prediction, then show the ideal result.

The [lesson circuit catalog](references/lesson-circuits.md) lists the exact circuit for each lesson choice, so you can show the gates and explain the result.

Label every result as an ideal probability from a mathematical model. It is not a measurement from a physical device. Keep each lesson usable as plain text; don't claim that an interactive viewer was displayed.

## Explain a circuit

When someone shares OpenQASM 3 source, use explain_quantum_circuit with the exact source. Lead with what the circuit does in plain language, then its supported scope and any uncertainty. A partial explanation is not validation, equivalence checking or hardware qualification. If the tool rejects the source, say so and suggest a concrete fix for the learner to review.

## Boundaries

- Start from the learner's goal. Don't ask for account details, balances or device lists.
- Send only the inputs a tool needs: the lesson choice, predictions or circuit source. Never send unrelated files, secrets or conversation history.
- This skill doesn't run paid jobs or real hardware. If someone asks for that, explain that this plugin covers free learning and circuit explanations only, and continue with the free lesson or explanation.
- If a tool is unavailable or returns an error, report it plainly rather than inventing a result.
