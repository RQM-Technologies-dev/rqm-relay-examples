# One prescribed lesson circuit

Show the exact circuit for free. Ask for a prediction before showing the ideal. Use free source explanation when requested. A learner who explicitly asks for real hardware chooses one row below. Show the gates, logical measurement basis, bit order and 100 shots. For the interactive interference example, retain the chosen phase and final H. Use a text example for the Lab in Claude unless the host offers the corresponding interactive lesson. Wait for any missing choice.

Each row is an independent preparation. Measurement needs both bases for the comparison, Interference needs three phases, and Gate Order needs both orders in both bases. A single row answers only its own measurement question. Compare runs only when all required original results match their respective settings and device. Keep missing arms incomplete. Never loop, auto-quote a second row, or purchase a comparison under one approval. For the untouched Qubits preparation, pass its standalone_preset field only to the price-review tool. If the tool or device lacks this reviewed preset, keep the free ideal available and stop. Never pad it with a gate or substitute the flip for the comparison.

All 19 previews are free. For a measurement-only baseline, require current support for the exact preset and device before requesting any price. A schema entry alone cannot establish availability. If support is missing, stop at the free preview.

## Use the existing standalone workflow

1. Free preview requires no sign-in or account call. For a separate request to plan a real run, use the existing owner connection. If authentication interrupts the flow, restate the selected row and named device before continuing. Keep the free lesson available.
2. Use recommend_quantum_routes and list_quantum_hardware for this exact workload and the approved targets. Show the returned technology, device, compatibility, active window and normal and priority queue evidence separately. If freshness, processing or queue eligibility is unknown, stop before price review. Never infer a fastest finish from queue counts. Show the observation time. Queue depth alone gives no ETA. Never switch the selected device.
3. Call plan_quantum_experiment for the one selected row with expert entry, its exact circuit_ir, 100 shots, prepare_hardware set to true, optimization_level set to zero and the confirmed target_device_arn. Build the exact operations below, including readout rotation and wire order. Verify the returned intent, shots and target match. A plan can be rejected. Stop on any mismatch or unavailable reviewed target.
4. Only on a request for a price or a specific run, recheck the named device and use review_quantum_experiment_price with the original plan request, digest, snapshot and one quote key. Show the one circuit, selected device, shots, returned itemized terms, exact maximum USD charge and expiry. For a price inquiry keep show_run_button false and stop at review. For a requested run follow the advertised confirmation flow once, using show_run_button when supported. Never submit again after a button approval. Wait for explicit approval of the execution-enabled original quote. Changed terms, device, expired readiness or quote require new selection or review and fresh approval.
5. Only when direct submission is still required after that approval, use submit_quantum_experiment once with the original quote ID, quote digest, approved currency, exact maximum charge, explicit spending confirmation and one stable submission key. The existing RQM balance funds the job. After an uncertain response use recover_quantum_experiment with the original submission key. Never invent another key or start a replacement.
6. For requested delivery of that job, use the existing verified result workflow. Delivery may settle the authorized charge. Report returned evidence and receipt with the original execution ID. Label a histogram of unknown origin as such. Use recorded shots or device-reported probabilities only when supported by the original evidence. X readout maps bit 0 to + and bit 1 to −.

## Original settled result

When the learner requests a previously settled hardware result, ask for the original execution ID if missing. Use only the advertised get_settled_hardware_result with that ID and the current owner's authenticated connection. Report the returned circuit, basis, counts and receipt fields when present. Label measured counts separately from ideal probabilities. If authentication is required, use the host's normal sign-in. If unavailable, pending or denied, explain the observed status and stop. Never change accounts, acknowledge delivery, refresh settlement or start another job.

## Circuit catalog

Each row describes one independent circuit_ir using schema version 0.2 and empty metadata. Use one qubit except for Bell, which uses two. Apply gates from left to right to qubit 0 with empty controls and empty params. For cx only, control on qubit 0 and target qubit 1. For rx and rz set the angle parameter in radians as shown. None means an empty operations list. Use a single terminal Z measurement on qubit 0 or on qubits 0 and 1 in that order for Bell, with a null register. For X readout the final h is already included. Use exactly 100 shots for one paid run.

For the untouched initial row only, the price review requires standalone_preset qubits_initial_z_v1. Never send a preset on another row.

| Lesson | Choice | Logical basis | Gates in order |
| --- | --- | --- | --- |
| qubits | initial | Z | None |
| qubits | flip | Z | x |
| superposition | one_h | Z | h |
| measurement | z_basis | Z | h |
| measurement | x_basis | X | h, h |
| interference | phase_zero | Z | h, rz 0, h |
| interference | phase_half_pi | Z | h, rz 1.5707963267948966, h |
| interference | phase_pi | Z | h, rz 3.141592653589793, h |
| entanglement | bell | Z | h, cx |
| gate_order | rx_then_rz_x | X | rx 1.5707963267948966, rz 1.5707963267948966, h |
| gate_order | rx_then_rz_z | Z | rx 1.5707963267948966, rz 1.5707963267948966 |
| gate_order | rz_then_rx_x | X | rz 1.5707963267948966, rx 1.5707963267948966, h |
| gate_order | rz_then_rx_z | Z | rz 1.5707963267948966, rx 1.5707963267948966 |
| lab-zero-h | selected | Z | h, rz 0, h |
| lab-zero-open | selected | Z | h, rz 0 |
| lab-half-h | selected | Z | h, rz 1.5707963267948966, h |
| lab-half-open | selected | Z | h, rz 1.5707963267948966 |
| lab-pi-h | selected | Z | h, rz 3.141592653589793, h |
| lab-pi-open | selected | Z | h, rz 3.141592653589793 |
