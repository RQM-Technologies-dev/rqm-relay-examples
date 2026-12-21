---
name: quantum-hardware
description: Compare quantum hardware, plan an experiment on a chosen device, review a fresh RQM quote, submit only after explicit approval and retrieve an existing hardware result.
---

Use the host’s RQM connection for hosted tools, including free examples. If sign-in is required, guide the user to Connect, then Google sign-in or Create free RQM account. For email registration, verify the address, return to the same window, select I verified my email and review the connection. Never request passwords, verification links or tokens in chat. Resume the requested free tool after connection. Do not check balances, enroll projects or start purchases for onboarding. Sign-in never authorizes a paid action.

Use the bundled resonant-quantum-mechanics connector. Ask for the user's objective, circuit and desired shot count when missing. Use host sign-in for protected operations. Never ask for credentials or initiate account funding.

## Select and plan

Use list_quantum_hardware for the current account's catalog. Compare supported targets using the returned capability, location, queue and availability evidence. A listing alone does not establish readiness. Preserve unknown values. Never silently swap devices or replace a physical experiment with an ideal model.

Have the user select a specific target. Use plan_quantum_experiment with the requested inputs and target. Explain any unsupported operations or limits and stop if the exact plan cannot be supported.

## Price and approval

On a request for a quote use review_quantum_experiment_price with the selected device, exact plan, plan digest, target snapshot and a stable quote key. Show the circuit, shots, physical target, provider estimate, fees, total maximum charge, currency and expiry. A price-only quote cannot authorize submission. Stop for stale, mismatched or incomplete evidence.

Require explicit approval of the exact fresh quote on the external RQM page before execution. When the user explicitly requests this exact eligible run, call submit_quantum_experiment with quote_id, approved_quote_sha256, approved_currency, approved_maximum_charge and a distinct stable submission idempotency_key. When external review is pending, present only the secure RQM account approval link returned by the tool, preserving its original reference. If the tool asks for in-chat spending confirmation or offers an in-chat run button, stop and reconnect through Claude. Never open or approve on the user’s behalf. Pause. Only after the user confirms approval on RQM, repeat the identical call once with the same key before expiry. Chat consent alone cannot approve spending. Stop on expiry or refusal. Apply the same external review to any variational budget and each child. Never transfer an approval to changed inputs.

## Results and recovery

Keep the execution ID and original submission key. For a read-only return to an already delivered and settled result use get_settled_hardware_result by execution ID. If it is unavailable, report that limitation.

Getting or recovering an unsettled experiment can settle its original charge. Explain that consequence and obtain consent before get_quantum_experiment by ID or recover_quantum_experiment by original key. Never create a replacement purchase to recover an uncertain request. Report the actual provider status, shots, returned measurements and receipt. A reservation is not completion. Cancellation alone does not prove a refund.
