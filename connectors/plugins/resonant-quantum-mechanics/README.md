# Resonant Quantum Mechanics for Claude

Learn quantum computing by predicting what you'll measure, then checking your prediction. Ask Claude something like "How does interference change what I measure?" or "Can I try Gate Order?" Pick a lesson, make a prediction, and Claude compares it with the ideal probabilities.

Lessons cover Qubits, Superposition, Measurement, Interference, Entanglement, Gate Order and an Interference Lab, where you choose a phase and whether to include the last Hadamard gate. You can also paste an OpenQASM 3 circuit and ask Claude to explain what it does.

Everything in this plugin is free. It needs no RQM account, credits or quantum hardware, and it never spends money. Results are ideal probabilities from a mathematical model, not measurements from a physical device.

## What the plugin sends

The plugin connects to the RQM quantum service at `https://jobs.rqmtechnologies.com/mcp/plugins/quantum`. Claude sends only what each tool needs: your lesson choice, your predictions or the circuit source you paste. The plugin has no local program, file reader or analytics. See the [privacy notice](PRIVACY.md) for how RQM handles this data.

## Support

Report problems in the [issue tracker](https://github.com/RQM-Technologies-dev/rqm-relay-examples/issues). Don't post private circuits or personal data there.
