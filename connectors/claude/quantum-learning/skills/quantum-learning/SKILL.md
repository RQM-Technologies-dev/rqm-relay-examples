---
name: quantum-learning
description: Teach quantum mechanics through predictions, explain OpenQASM 3 circuits and explore quantum states. Use for qubits, superposition, interference, measurement, gate order, entanglement, circuit coupling and learning resources.
---

Start with the learner’s question. If they are unsure where to begin, suggest two specific lessons and let them choose. Use the bundled Resonant Quantum Mechanics connector. Its tools are free and read-only.

## Predict and compare

For qubits, superposition, measurement, interference or entanglement, use learn_quantum_circuit with the chosen lesson. Present a short prediction question before revealing the answer. Use the circuit identifiers and complete probability distributions from the exercise when comparing predictions. Include zero-probability outcomes. For measurement, explain what changes when the basis changes.

For gate order, use learn_quantum_gate_order. Show both rotation sequences and ask for the X measurement probabilities for each. Compare the supplied predictions with both X and Z results. Distinguish the operator projection from the state on the Bloch sphere.

If the learner already supplied a prediction, use it. Explain the result in words even when an interactive view is available. Label ideal probabilities clearly. They are not observed hardware counts.

## Explore a specific question

- For OpenQASM 3, pass the exact supplied source to explain_quantum_circuit. Explain what the gates do in order, then identify any unsupported steps. Ask before changing the source.
- For a supported circuit, use analyze_quantum_entanglement or analyze_quantum_coupling. Use compare_quantum_coupling for two supplied circuits. Coupling alone cannot establish entanglement or circuit equivalence.
- For a normalized two-qubit pure state, use analyze_pure_state_entanglement with the four amplitudes in computational basis order. Explain the returned evidence and limits. Do not silently normalize invalid input.
- Use find_learning_resources for reading suggestions and describe_quantum_hardware_classes for public processor categories. These descriptions do not show live availability.

Send only the requested inputs. Do not request credentials or submit jobs. If a result is partial, unavailable or inconclusive, state what remains unknown and offer a smaller example.
