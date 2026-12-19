# Resonant Quantum Mechanics for Claude

Learn quantum computing by predicting what you'll measure, then checking your prediction. Ask Claude something like "How does interference change what I measure?" or "Can I try Gate Order?" Pick a lesson, make a prediction, and Claude compares it with the ideal probabilities.

Lessons cover Qubits, Superposition, Measurement, Interference, Entanglement, Gate Order and an Interference Lab, where you choose a phase and whether to include the last Hadamard gate. You can also paste an OpenQASM 3 circuit and ask Claude to explain what it does.

Everything in this plugin is free. It needs no RQM account, credits or quantum hardware, and it never spends money. Results are ideal probabilities from a mathematical model, not measurements from a physical device.

## Free Claude connector

Connect using the server URL below. No credentials are needed. Ask for a beginner resource, compare two circuits, or supply a normalized two-qubit state to explore its entanglement. Public hardware descriptions cover processor classes and capabilities. The connector has no live availability, job submission, account or billing tools.

Try asking “What happens if I reverse the two gates in the Gate Order lesson?” or “Explain the probabilities in this circuit.”

```qasm
OPENQASM 3.0;
include "stdgates.inc";
qubit[1] q;
h q[0];
```

## What the plugin sends

The plugin connects to the [free RQM quantum service](https://jobs.rqmtechnologies.com/mcp/plugins/quantum/claude). Claude sends only what each tool needs: your lesson choice, predictions, search terms, circuit or state amplitudes. The plugin has no local program, file reader or analytics.

[Privacy policy](https://github.com/RQM-Technologies-dev/rqm-relay-examples/blob/db6fd86752f50e4bf600fc1f997a6ee380b3fded/connectors/plugins/resonant-quantum-mechanics/PRIVACY.md)

## Support

Report problems in the [issue tracker](https://github.com/RQM-Technologies-dev/rqm-relay-examples/issues). Don't post private circuits or personal data there.
