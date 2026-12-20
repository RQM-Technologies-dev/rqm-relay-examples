---
name: run-quantum-hardware
description: Check explicitly requested account-specific hardware readiness, preview a prescribed lesson circuit, guide one separately requested and approved hardware job, or reopen an original settled result.
---

# One prescribed lesson circuit

Preview the exact circuit and ideal in chat for free. Use free source explanation when requested. A learner who explicitly asks for real hardware chooses one row below. Show the gates, logical measurement basis, bit order and 100 shots. For the interactive interference example, retain the chosen phase and final H. If the native Lab is unavailable, offer the circuit as a text example. Wait for any missing choice.

Each row is an independent preparation. Measurement needs both bases for the comparison, Interference needs three phases, and Gate Order needs both orders in both bases. A single row answers only its own measurement question. Compare runs only when all required original results match their respective settings and device. Keep missing arms incomplete. Never loop, auto-quote a second row, or purchase a comparison under one approval. For the untouched Qubits preparation, pass its standalone_preset field only to the price-review tool. If the tool or device lacks this reviewed preset, keep the free ideal available and stop. Never pad it with a gate or substitute the flip for the comparison.

## Separate public browsing from protected access

For general examples or a list of candidate device types, use the free
learning skill's public device guidance. Do not start an account check.
For an explicit question about the connected account, use only the relevant
read: `describe_hardware_execution` for default readiness or
`list_quantum_hardware` for the authenticated catalog. These reads do not
approve a job. Do not chain them to retry a denial.

- On an OAuth challenge, explain that sign-in or renewed access is needed.
- On `customer_quote_requires_funded_account`, stop. Live enrollment,
  review clearance or a positive available balance may be missing. The code
  does not distinguish them. Do not conclude the balance is zero, suggest
  repeated funding, switch accounts or reconnect automatically.
- On an eligibility or permission denial, preserve the refusal. On a timeout,
  state that readiness is unknown. Neither permits a quote or submission.
- Offer public examples separately if useful. Never present them as verified
  availability. Use the original settled-result path for past results even
  when current purchase eligibility is unknown.

## Use the existing standalone workflow

1. Free preview requires no sign-in or account call. For a separate request to plan a real run, use the existing owner connection. If authentication interrupts the flow, restate the selected row and named device before continuing. Keep the free lesson available.
2. Use `recommend_quantum_routes` and `list_quantum_hardware` for this exact workload and the approved targets. Offer the returned technology and device names only when compatibility, current active window and both normal and priority queue depths support the short-queue choice. If freshness, processing or queue eligibility is unknown, stop before price review. Offer an explicit fastest-ready choice only with supporting evidence. Show the observation time. Queue depth alone gives no ETA. Never switch the selected device.
3. Call `plan_quantum_experiment` for the one selected row with `entry=expert`, its exact `circuit_ir`, `shots=100`, `prepare_hardware=true`, `optimization_level=0` and the confirmed `target_device_arn`. Copy the row verbatim, including readout rotation and wire order. Verify the returned intent, shots and target match. A plan can be rejected. Stop on any mismatch or unavailable reviewed target.
4. Only on a request for the price, recheck the named device and use `review_quantum_experiment_price` with the original plan request, digest, snapshot and one quote key. Show the one circuit, selected device, shots, returned itemized terms, exact maximum USD charge and expiry. A price-only response ends at review. Wait for explicit approval of the execution-enabled original quote. Changed terms, device, expired readiness or quote require new selection or review and fresh approval.
5. On that approval, use `submit_quantum_experiment` once with the original quote ID, quote digest, approved currency, exact maximum charge, explicit spending confirmation and one stable submission key. The existing RQM balance funds the job. After an uncertain response use `recover_quantum_experiment` with the original submission key. Never invent another key or start a replacement.
6. For requested delivery of that job, use the existing verified result workflow. Delivery may settle the authorized charge. Report returned evidence and receipt with the original execution ID. Label a histogram of unknown origin as such. Use recorded shots or device-reported probabilities only when supported by the original evidence. X readout maps bit 0 to + and bit 1 to −.

## Original settled result

When the learner requests a previously settled hardware result, ask for the original execution ID if missing. Use only the advertised `get_settled_hardware_result` with that ID and the current owner's authenticated connection. Report the returned circuit, basis, counts and receipt fields when present. Label measured counts separately from ideal probabilities. If authentication is required, use the host's normal sign-in. If unavailable, pending or denied, explain the observed status and stop. Never change accounts, acknowledge delivery, refresh settlement or start another job.

## Presets

Each JSON line supplies a label, one arm and its exact circuit. Phase identifiers zero, half and pi mean 0, π/2 and π. Lab suffix h includes the final H and open omits it. An X-basis row includes its H readout rotation before terminal Z measurement.

```jsonl
{"lesson":"qubits","id":"initial","shots":100,"circuit_ir":{"schema_version":"0.2","qubits":1,"operations":[],"measurements":[{"qubits":[0],"basis":"Z","register":null}],"metadata":{}},"basis":"Z","standalone_preset":"qubits_initial_z_v1"}
{"lesson":"qubits","id":"flip","shots":100,"circuit_ir":{"schema_version":"0.2","qubits":1,"operations":[{"gate":"x","targets":[0],"controls":[],"params":{}}],"measurements":[{"qubits":[0],"basis":"Z","register":null}],"metadata":{}},"basis":"Z"}
{"lesson":"superposition","id":"one_h","shots":100,"circuit_ir":{"schema_version":"0.2","qubits":1,"operations":[{"gate":"h","targets":[0],"controls":[],"params":{}}],"measurements":[{"qubits":[0],"basis":"Z","register":null}],"metadata":{}},"basis":"Z"}
{"lesson":"measurement","id":"z_basis","shots":100,"circuit_ir":{"schema_version":"0.2","qubits":1,"operations":[{"gate":"h","targets":[0],"controls":[],"params":{}}],"measurements":[{"qubits":[0],"basis":"Z","register":null}],"metadata":{}},"basis":"Z"}
{"lesson":"measurement","id":"x_basis","shots":100,"circuit_ir":{"schema_version":"0.2","qubits":1,"operations":[{"gate":"h","targets":[0],"controls":[],"params":{}},{"gate":"h","targets":[0],"controls":[],"params":{}}],"measurements":[{"qubits":[0],"basis":"Z","register":null}],"metadata":{}},"basis":"X"}
{"lesson":"interference","id":"phase_zero","shots":100,"circuit_ir":{"schema_version":"0.2","qubits":1,"operations":[{"gate":"h","targets":[0],"controls":[],"params":{}},{"gate":"rz","targets":[0],"controls":[],"params":{"angle":0}},{"gate":"h","targets":[0],"controls":[],"params":{}}],"measurements":[{"qubits":[0],"basis":"Z","register":null}],"metadata":{}},"basis":"Z"}
{"lesson":"interference","id":"phase_half_pi","shots":100,"circuit_ir":{"schema_version":"0.2","qubits":1,"operations":[{"gate":"h","targets":[0],"controls":[],"params":{}},{"gate":"rz","targets":[0],"controls":[],"params":{"angle":1.5707963267948966}},{"gate":"h","targets":[0],"controls":[],"params":{}}],"measurements":[{"qubits":[0],"basis":"Z","register":null}],"metadata":{}},"basis":"Z"}
{"lesson":"interference","id":"phase_pi","shots":100,"circuit_ir":{"schema_version":"0.2","qubits":1,"operations":[{"gate":"h","targets":[0],"controls":[],"params":{}},{"gate":"rz","targets":[0],"controls":[],"params":{"angle":3.141592653589793}},{"gate":"h","targets":[0],"controls":[],"params":{}}],"measurements":[{"qubits":[0],"basis":"Z","register":null}],"metadata":{}},"basis":"Z"}
{"lesson":"entanglement","id":"bell","shots":100,"circuit_ir":{"schema_version":"0.2","qubits":2,"operations":[{"gate":"h","targets":[0],"controls":[],"params":{}},{"gate":"cx","targets":[1],"controls":[0],"params":{}}],"measurements":[{"qubits":[0,1],"basis":"Z","register":null}],"metadata":{}},"basis":"Z"}
{"lesson":"gate_order","id":"rx_then_rz_x","shots":100,"circuit_ir":{"schema_version":"0.2","qubits":1,"operations":[{"gate":"rx","targets":[0],"controls":[],"params":{"angle":1.5707963267948966}},{"gate":"rz","targets":[0],"controls":[],"params":{"angle":1.5707963267948966}},{"gate":"h","targets":[0],"controls":[],"params":{}}],"measurements":[{"qubits":[0],"basis":"Z","register":null}],"metadata":{}},"basis":"X"}
{"lesson":"gate_order","id":"rx_then_rz_z","shots":100,"circuit_ir":{"schema_version":"0.2","qubits":1,"operations":[{"gate":"rx","targets":[0],"controls":[],"params":{"angle":1.5707963267948966}},{"gate":"rz","targets":[0],"controls":[],"params":{"angle":1.5707963267948966}}],"measurements":[{"qubits":[0],"basis":"Z","register":null}],"metadata":{}},"basis":"Z"}
{"lesson":"gate_order","id":"rz_then_rx_x","shots":100,"circuit_ir":{"schema_version":"0.2","qubits":1,"operations":[{"gate":"rz","targets":[0],"controls":[],"params":{"angle":1.5707963267948966}},{"gate":"rx","targets":[0],"controls":[],"params":{"angle":1.5707963267948966}},{"gate":"h","targets":[0],"controls":[],"params":{}}],"measurements":[{"qubits":[0],"basis":"Z","register":null}],"metadata":{}},"basis":"X"}
{"lesson":"gate_order","id":"rz_then_rx_z","shots":100,"circuit_ir":{"schema_version":"0.2","qubits":1,"operations":[{"gate":"rz","targets":[0],"controls":[],"params":{"angle":1.5707963267948966}},{"gate":"rx","targets":[0],"controls":[],"params":{"angle":1.5707963267948966}}],"measurements":[{"qubits":[0],"basis":"Z","register":null}],"metadata":{}},"basis":"Z"}
{"lesson":"lab-zero-h","id":"selected","shots":100,"circuit_ir":{"schema_version":"0.2","qubits":1,"operations":[{"gate":"h","targets":[0],"controls":[],"params":{}},{"gate":"rz","targets":[0],"controls":[],"params":{"angle":0}},{"gate":"h","targets":[0],"controls":[],"params":{}}],"measurements":[{"qubits":[0],"basis":"Z","register":null}],"metadata":{}},"basis":"Z"}
{"lesson":"lab-zero-open","id":"selected","shots":100,"circuit_ir":{"schema_version":"0.2","qubits":1,"operations":[{"gate":"h","targets":[0],"controls":[],"params":{}},{"gate":"rz","targets":[0],"controls":[],"params":{"angle":0}}],"measurements":[{"qubits":[0],"basis":"Z","register":null}],"metadata":{}},"basis":"Z"}
{"lesson":"lab-half-h","id":"selected","shots":100,"circuit_ir":{"schema_version":"0.2","qubits":1,"operations":[{"gate":"h","targets":[0],"controls":[],"params":{}},{"gate":"rz","targets":[0],"controls":[],"params":{"angle":1.5707963267948966}},{"gate":"h","targets":[0],"controls":[],"params":{}}],"measurements":[{"qubits":[0],"basis":"Z","register":null}],"metadata":{}},"basis":"Z"}
{"lesson":"lab-half-open","id":"selected","shots":100,"circuit_ir":{"schema_version":"0.2","qubits":1,"operations":[{"gate":"h","targets":[0],"controls":[],"params":{}},{"gate":"rz","targets":[0],"controls":[],"params":{"angle":1.5707963267948966}}],"measurements":[{"qubits":[0],"basis":"Z","register":null}],"metadata":{}},"basis":"Z"}
{"lesson":"lab-pi-h","id":"selected","shots":100,"circuit_ir":{"schema_version":"0.2","qubits":1,"operations":[{"gate":"h","targets":[0],"controls":[],"params":{}},{"gate":"rz","targets":[0],"controls":[],"params":{"angle":3.141592653589793}},{"gate":"h","targets":[0],"controls":[],"params":{}}],"measurements":[{"qubits":[0],"basis":"Z","register":null}],"metadata":{}},"basis":"Z"}
{"lesson":"lab-pi-open","id":"selected","shots":100,"circuit_ir":{"schema_version":"0.2","qubits":1,"operations":[{"gate":"h","targets":[0],"controls":[],"params":{}},{"gate":"rz","targets":[0],"controls":[],"params":{"angle":3.141592653589793}}],"measurements":[{"qubits":[0],"basis":"Z","register":null}],"metadata":{}},"basis":"Z"}
```
