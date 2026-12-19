# Resonant Quantum Mechanics for Claude

Claude sends selected inputs to RQM for lessons, circuit analysis, account queries and paid software and hardware jobs. The 62 tools below include actions that create records, authorize spending, reserve or spend prepaid credits, request hardware cancellation and stop workflows. Checking an existing hardware job can settle an existing charge.

## Before you use the connector

- **Data sent.** Even free requests send inputs such as search terms, predictions, circuit source or amplitudes. Paid work can also send device choices, shot counts, workflow parameters, job identifiers, request keys, quotes and approvals. Hardware providers may receive circuits and execution parameters. RQM retains job inputs, results, identity, consent and billing records, potentially beyond 30 days. See the [privacy notice](PRIVACY.md).
- **Account access.** Sign in through Claude to access your RQM account. The connector can read your balance, job history, results and receipts. Keep credentials out of chat.
- **Spending.** Review exact inputs and costs before approving. Software jobs use the account spending policy and price ceiling. Hardware submissions can reserve prepaid credits. Review the device, circuit, shots, fees, currency, expiry and maximum charge for each quote. A workflow budget can authorize separately billable runs.
- **Recovery.** Save the original job ID and request key. After a timeout, avoid duplicate submissions. Check the settlement section below before requesting status, receipts or recovery. The original quote terms govern refunds.

## Lessons, discovery and free analysis

Lesson probabilities are ideal model predictions. A circuit explanation does not establish hardware readiness.

| Tool | What it does |
| --- | --- |
| describe_quantum_capabilities | Summarizes supported capabilities and limits. |
| list_buyer_jobs | Lists software services, required inputs and pricing. |
| search_buyer_jobs | Searches the public service catalog by goal. |
| find_learning_resources | Finds resources by topic and difficulty. |
| learn_quantum_circuit | Generates a lesson or checks predictions against ideal probabilities. |
| learn_quantum_gate_order | Compares predictions for two rotation orders. |
| explain_quantum_circuit | Explains supported OpenQASM 3 source and ideal outcomes. |
| audit_coherent_errors | Estimates sensitivity to modeled errors in two-qubit Clifford circuits. |
| analyze_quantum_entanglement | Analyzes entanglement in an ideal circuit. |
| analyze_pure_state_entanglement | Evaluates entanglement from four complex amplitudes. |
| analyze_quantum_coupling | Examines coupling in an ideal circuit. |
| compare_quantum_coupling | Compares coupling across circuits. |
| recommend_quantum_device | Suggests a device category for a goal. |

## Account and software history

| Tool | What it does |
| --- | --- |
| get_account_balance | Reads the connected account’s prepaid USD balance. |
| list_account_jobs | Lists software jobs or searches by request key. An empty result after a timeout is inconclusive. |
| get_account_job | Retrieves a saved software job, available results and receipt details by ID. |

## Paid software jobs

Each tool in this section starts a paid job, including checks, comparisons and reports. Confirm the operation, inputs and maximum price. Submission sends the approved request and a stable request key, creates a job record on acceptance and can spend prepaid credits.

| Tool | Work purchased |
| --- | --- |
| optimize_quantum_circuit | Optimizes a circuit with preservation checks. |
| quantum_failed_workflow_diagnosis_v1 | Diagnoses a failed workflow and proposes corrections. |
| quantum_phase_sensitive_inspection_v1 | Investigates phase, rotation, order and convention differences. |
| quantum_openqasm3_preflight_v1 | Parses and assesses OpenQASM 3 before execution. |
| quantum_simulation_anomaly_diagnostic_v1 | Checks a simulation against expected outcomes and anomaly rules. |
| quantum_openqasm3_repair_v1 | Repairs supplied source under the selected repair policy. |
| quantum_gate_basis_decomposition_v1 | Decomposes operations into a specified gate basis and verifies the result. |
| quantum_cross_provider_portability_v1 | Translates a circuit to a target toolchain format. |
| quantum_phase_aware_rewrite_v1 | Rewrites a circuit under phase and target constraints. |
| quantum_supported_circuit_equivalence_v1 | Compares two supported circuits for equivalence. |
| quantum_provider_result_compare_v1 | Compares supplied provider results under normalization rules. |
| quantum_simulation_result_compare_v1 | Compares supplied simulation probabilities. |
| quantum_two_qubit_local_equivalence_v1 | Classifies a two-qubit operation by local equivalence. |
| quantum_verified_circuit_optimization_v1 | Optimizes a circuit and keeps the original if preservation is unverified. |
| quantum_two_qubit_target_synthesis_v1 | Synthesizes and checks a two-qubit implementation in the target basis. |
| quantum_provider_target_compile_v1 | Compiles against a specified provider target. |
| quantum_execution_plan_select_v1 | Selects a plan using cost, depth and duration constraints. |
| quantum_circuit_assurance_report_v1 | Validates and compiles OpenQASM 3 for an assurance report. |
| quantum_optimization_preservation_audit_v1 | Audits equivalence and coupling preservation. |
| quantum_managed_simulator_v1 | Runs a circuit on a managed statevector simulator. |
| quantum_provider_readiness_check_v1 | Checks a circuit against provider requirements. |

## Hardware planning, quotes and execution

A listing does not establish availability. Plans and quotes alone do not authorize spending. Submit only against an explicitly approved, valid quote with a stable request key.

| Tool | What it does |
| --- | --- |
| list_quantum_hardware | Lists hardware targets and available evidence for your account. |
| describe_hardware_execution | Checks account configuration and readiness. |
| recommend_quantum_routes | Evaluates a circuit and shot count against routing and queue information. |
| plan_quantum_experiment | Prepares a plan for a selected target. |
| quote_hardware_execution | Creates a binding quote for a workload and target. |
| review_quantum_experiment_price | Creates an experiment quote and may present a confirmation screen. |
| submit_hardware_execution | Sends a hardware task for execution and can reserve credits. |
| submit_quantum_experiment | Submits one approved experiment and can reserve credits. |
| cancel_hardware_execution | Requests hardware cancellation. Neither cancellation nor a refund is guaranteed. |
| list_hardware_executions | Lists the account’s hardware execution history. |
| get_settled_hardware_result | Reads an already delivered and settled result and receipt by ID without a new charge. |

## Hardware settlement

Each of these five tools can acknowledge delivery and settle the original charge. Confirm that consequence before proceeding, including when a settled result lookup fails.

| Tool | Action that can settle the charge |
| --- | --- |
| get_hardware_execution | Checks execution status and retrieves available results. |
| refresh_hardware_execution | Refreshes the status of an existing execution. |
| get_hardware_receipt | Retrieves billing and settlement details. |
| get_quantum_experiment | Retrieves experiment status, evidence and receipt. |
| recover_quantum_experiment | Recovers the original experiment by submission key. |

## Variational workflows and budgets

A workflow can involve multiple hardware jobs. Approving a budget can authorize spending across those jobs. Stopping future iterations leaves accepted jobs potentially active and billable.

| Tool | What it does |
| --- | --- |
| plan_hardware_variational_workflow | Prepares a workflow and measurement groups without approving a budget. |
| get_hardware_variational_workflow | Reads saved progress and status. |
| quote_variational_budget | Creates a proposed total budget, job count and per-job ceiling. |
| approve_variational_budget | Records explicit approval of spending up to the quoted limits. |
| get_variational_budget | Retrieves the existing budget and recorded usage. |
| submit_variational_child | Submits one separately billable hardware job under an approved budget and matching fresh quote. It can reserve credits. |
| bind_hardware_variational_iteration | Attaches verified job results to the selected iteration. |
| recover_hardware_variational_workflow | Reconciles saved progress using available evidence. |
| stop_hardware_variational_workflow | Stops future iterations without cancelling already accepted jobs. |
