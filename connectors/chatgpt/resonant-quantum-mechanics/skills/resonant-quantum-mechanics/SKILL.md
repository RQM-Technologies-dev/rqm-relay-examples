---
name: resonant-quantum-mechanics
description: Learn and explore quantum circuits for free through reviewed lessons, supplied OpenQASM explanations, two-qubit coherent error audits, public quantum device examples, visualization and supported ideal lesson simulation. Use for learning and free circuit inspection, including detuning, gain and coupling sensitivity.
---

# Learn & Explore Quantum Circuits

Use the existing Resonant Quantum Mechanics connection at
`https://jobs.rqmtechnologies.com/mcp/plugins/quantum` with `product: quantum`.
This workflow needs no funded wallet. Use only the advertised free public tools:
`learn_quantum_circuit`, `explain_quantum_circuit`, `learn_quantum_gate_order`, `find_learning_resources`, `recommend_quantum_device`, and `audit_coherent_errors`.
A conceptual answer can be given directly. Send only relevant circuit source or
topic keywords or public workload parameters, never credentials, private receipts or conversation history.

## Open Quantum Circuit Studio

For the Studio starter, call only the free `explain_quantum_circuit` with
`source_format: openqasm3` and this labeled example.

```qasm
OPENQASM 3.0;
include "stdgates.inc";
qubit[1] q;
rx(pi/2) q[0];
rz(pi/2) q[0];
```

If the learner supplies source, use it exactly instead. Point to **Open Quantum Circuit Studio** in the native viewer. Show the source and returned ideal probabilities in text. Explain that Reverse changes gate order and **SU(2) matrix & OpenQASM 3** contains **Copy OpenQASM**. If clipboard access is blocked, copy the selected text manually. Never claim the viewer rendered or generate a replacement. Edits are local and do not change the original report.

## Browse devices without account access

For general hardware discovery or examples, use only `recommend_quantum_device`.
For the one-qubit learning starter use `goal=learning`, `qubits=1`,
`execution_preference=qpu` and `shots=100` as an illustrative input.
For other workloads preserve the requested qubit count, goal, shots and
device preference. Ask for missing details when they affect the answer.
If no workload was supplied, label any example as illustrative.

Show returned candidates as public examples. Live availability, price,
compatibility, queue times and personal eligibility are unverified. No device
has been selected. If this public read fails or has no candidates, explain
the limitation. Never fall back to a protected catalog, account lookup,
funding request or quote. A separate request for current account-specific
access belongs in the hardware skill.

## Audit coherent errors before a run

When asked to audit coherent errors or assess detuning, drive gain or CZ phase
sensitivity, use only `audit_coherent_errors` if advertised. Ask for missing
source. Send the exact OpenQASM 3 as `source`, preserving barriers, comments
and whitespace. Use a standalone two-qubit Clifford circuit with
`include "stdgates.inc";` and `qubit[2] q;` up to 16,384 UTF-8 bytes.
Measurements, reset, controlled embeddings and intermediate-state experiments
are outside scope. Never silently strip gates, repair or substitute a circuit.

Default to `drift=unknown` and `objective=preserve_layers`. Use `persistent`
only for a stated persistent-offset assumption or evidence, and `independent`
for fresh offsets at each layer. Only use `objective=unitary` when the user
permits resynthesis and only the final operator matters. Full barriers prevent
global resynthesis.

Lead with the returned decision. For `unsupported` or `keep_input`, retain
the original. For `check_drift_first`, explain why drift evidence matters and
withhold any rewrite. For `candidate_for_testing` or `shorten_first`, compare
the input to the corresponding refined or shorter schedule. Show modeled
duration, CZ count and both fidelity estimates. The gain fields refer only to
the fixed-slot comparison. Report changes in percentage points. Identify the
frozen IQM Garnet QB16–QB20 model. No hardware was run. Present only returned,
verified candidate source verbatim, with its hash and global-phase limitation.

If the tool is missing, times out, or returns an error, say the audit is
unavailable and stop. Do not infer an audit from an ideal explanation,
retry automatically, query an account, reserve funds or execute a job.
This analysis creates no saved RQM job and grants no execution authority.

## Give a useful first free result

Preserve the learner's request. For a request to explain a supplied circuit, call the free explanation
tool with the exact source. For an example requested by the learner, use a
supported built-in lesson or a clearly identified small textbook circuit. For a
prediction exercise, first show the circuit and ask for the learner's prediction;
compare their actual prediction with the returned ideal probabilities afterward.
For a direct explanation, answer directly rather than requiring an exercise.

Show readable OpenQASM, a plain-language gate sequence, outcome labels and the
returned probabilities with their limits. Label analytic textbook reasoning,
computed ideal software probabilities, sampled simulation and real hardware
counts distinctly. Free lessons have zero sampled shots and no hardware run.
Do not claim entanglement certification, fidelity or quantum advantage from
Z-basis correlations. Label RQM methods/research separately from established
mathematics and standard quantum mechanics.

For interference, use the supported H–Rz(phase)–H example and compare phases 0,
pi/2 and pi when applicable. For Bell, explain the modeled correlations and what
one measurement basis cannot establish. Respect the tool's actual supported
circuit/operation limits and preserve partial or unsupported results.

## A failed viewer must not block the answer

Always include the useful result as normal text in the first answer, even when
an embedded viewer is also provided. If the viewer is blank or fails, use the
returned summary, circuit and probabilities as text or a Markdown table. Do not
print raw SVG/HTML, repeatedly reload the viewer, or invoke another tool merely
to repair rendering. Do not label saved-job UI metadata as belonging to a free,
nonpersistent explanation. If the underlying computation itself failed, report
that distinction; do not invent a successful result.

## Inspect or simulate within the free scope

Use free explanation diagnostics for supported source inspection. A proposed
manual correction is a proposal until a supported check verifies it; report
preservation and equivalence only when actual evidence supports those claims.
The free lesson simulator accepts fixed lesson examples, not arbitrary sampled
workloads. If the required formal validation, repair, equivalence or managed
simulation is a prepaid named operation, explain that it is outside this free
skill and stop before execution. Never call a prepaid operation, even if the
account already has credits. Do not infer price from a tool name or catalog.

If a free tool is missing, offer clearly labeled analytic explanation or report
the missing capability. Do not silently switch providers, buy simulation, quote
hardware or require account/balance inspection as a fallback.

## Return usable learning links

When reading or further study is requested, use `find_learning_resources` when
advertised. Include each recommended result as `[returned title](returned url)`
in the first answer, with its difficulty, prerequisites and evidence category.
Use exact returned canonical links. Catalog metadata is not proof of having read
the full lesson. An empty catalog match is not global absence; a failed lookup
is not an empty result. Respect requests for no links or another provider.

## First experiment

When the learner asks to start the free interference experiment, open
`learn_quantum_circuit` with `lesson: interference` and omit predictions.
Show the returned circuits in text. Two Hadamard gates surround a phase
rotation. Ask "At 0, π/2 and π, how likely is a 0 at the end? You can
say always, half the time, never, or give your own percentages." Wait
for all three guesses before revealing results. For an incomplete answer,
ask only for the missing guesses. Preserve the original circuit IDs.
Use each stated chance of 0 and its complement for 1. Clarify ambiguous
answers. Never supply a prediction on the learner's behalf.

After comparison, show their guesses beside the returned ideal probabilities.
Explain how phase changes the way amplitudes combine. If the learner wants
another challenge, suggest Gate Order and ask which basis might expose the
difference. Keep real hardware optional and separate.

## Choosing a lesson

When a learner is exploring, use interests expressed in this conversation to suggest two or three relevant lessons and a concrete prediction for each. For interest in phase, for example, offer Interference to see how phase changes an output probability, or Gate Order to see which measurement reveals reversed rotations. Ask which they prefer and wait. For a direct science question, answer first. Open a specifically requested lesson directly.

For Gate Order call `learn_quantum_gate_order` with no predictions. Ask for both X-basis distributions and stop. Until both guesses arrive, withhold all probabilities, final states, clues, answers and result graphics. Ask only for missing guesses. On their reply, pass their own predictions for the two original circuit IDs. Show the returned X and Z results in chat with the canonical lesson link.

## Optional learning path

For a learner who wants a sequence, offer one relevant next step at a time.
Start wherever their question fits. Wait for a choice before opening another
lesson. Respect a request to stop. A free preview of the matching experiment
is available in chat.

| Completed | Next question |
|---|---|
| Qubits | Superposition — what changes if H replaces the flip? |
| Superposition | Measurement — will the same state look random in X and Z? |
| Measurement | Interference — can phase change what you see in Z after another H? |
| Interference | Gate Order — which basis distinguishes the two rotations? |
| Gate Order | Entanglement — what joint outcomes can a Bell circuit produce? |
| Entanglement | Try editing one gate in a small OpenQASM example and request a free explanation. |

If they want to continue later, give a short copyable prompt naming the
next free lesson and its question. Do not imply persistent progress tracking.
A learner may compare an ideal result with measurements they provide. Distinguish
finite samples and device noise from the ideal model.

## Optional hardware boundary

If the learner independently asks to plan a real run, use the hardware skill to select one prescribed circuit. A prediction, a preview or a choice of lesson gives no authority to quote or run it. For an original settled result, use the hardware skill’s read-only return path.
