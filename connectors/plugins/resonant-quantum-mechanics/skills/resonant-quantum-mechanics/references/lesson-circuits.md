# Lesson circuit catalog

Each row is the exact circuit for one lesson choice. Show the gates, the logical measurement basis and the bit order, ask for a prediction, then show the ideal result. All rows are free previews computed from an ideal model; none runs on hardware.

Each row is an independent preparation. Measurement compares both bases, Interference compares three phases, and Gate Order compares both orders in both bases. A single row answers only its own measurement question.

Gates apply left to right on qubit 0. Bell uses two qubits: h on qubit 0, then cx with control 0 and target 1. rx and rz angles are in radians. None means no gates. Every row ends with a Z measurement of qubit 0, or of qubits 0 and 1 in that order for Bell. For X-basis rows the final h is already included, and bit 0 maps to + and bit 1 to −.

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
