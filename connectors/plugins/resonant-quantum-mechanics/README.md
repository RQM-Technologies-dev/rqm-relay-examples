# Resonant Quantum Mechanics for Claude

RQM runs paid software and hardware jobs as well as free lessons and circuit analysis. Claude sends your selected inputs to RQM. With account access it can read balances and job history, save quotes, submit jobs, reserve or spend prepaid credits, request cancellation, approve budgets and change or stop workflows. Eligible owners can also save and revoke test templates.

**Approving a run.** In supported hosts, the optional Approve and run button submits the displayed experiment and can reserve credits. The card can then send up to 12 automatic status requests for the same job. Those checks and manual recovery can settle the approved charge. Request a price alone to review a quote without submitting.

**Checking a job can charge your balance.** If RQM has a verified result and a pending reservation, acknowledging delivery can settle the original approved charge. This can happen during submission, cancellation, status checks, receipt retrieval, recovery or a workflow budget lookup. One budget lookup can settle several child jobs. The tables below identify each of these actions. For an already settled result, ask for the settled result by execution ID and stop if it is unavailable.

## What you can ask

- “Teach me interference. Wait for my prediction before showing the ideal probabilities.”
- “Find a software service that repairs OpenQASM 3 and show the price. Stop before purchasing.”
- “Show my hardware job history and reopen an already settled result. Stop if the result still has a hold.”

## Before you use the connector

- **Data sent.** Even free requests send inputs such as search terms, predictions, circuit source or amplitudes. Paid work can also send device choices, shot counts, workflow parameters, job identifiers, request keys, quotes and approvals. Hardware providers may receive circuits and execution parameters. RQM retains job inputs, results, identity, consent and billing records, potentially beyond 30 days. See the [privacy notice](PRIVACY.md).
- **Account access.** Sign in through Claude to access your RQM account. The connector can read your balance, job history, results and receipts. Keep credentials out of chat.
- **Spending.** Review exact inputs and costs before approving. Software jobs use the account spending policy and price ceiling. Hardware submissions can reserve prepaid credits. Review the device, circuit, shots, fees, currency, expiry and maximum charge for each quote. A workflow budget can authorize separately billable runs.
- **Recovery.** Save the original job ID and request key. After a timeout, avoid duplicate submissions. Review which actions can settle a charge before requesting status, receipts or recovery. The original quote terms govern refunds.
- **Availability.** Tools depend on the server configuration and your account. If access fails, check that you connected the intended account. If a tool is missing, stop and check availability before retrying. Share only a redacted error with support.

The server advertises 62 tools before sign-in. Many require account access or spending approval. Four additional owner tools appear separately at the end.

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
| review_quantum_experiment_price | Creates a quote. The optional approval button submits the job and starts automatic checks that can settle the charge. |
| submit_hardware_execution | Sends a hardware task to a provider, saves the job, can reserve credits and can settle the charge on delivery. |
| submit_quantum_experiment | Sends one approved experiment to a provider, saves the job, can reserve credits and can settle the charge on delivery. |
| cancel_hardware_execution | Requests cancellation and can settle the charge if a result is already available. Cancellation and refunds are uncertain. |
| list_hardware_executions | Lists the account’s hardware execution history. |
| get_settled_hardware_result | Reads an already delivered and settled result and receipt by ID without a new charge. |

## Hardware status, receipts and recovery

Each lookup below can acknowledge delivery and settle the original charge. For a request to reopen a settled result, stop if that lookup fails. Get separate consent before switching to any of these tools.

| Tool | Action that can settle the charge |
| --- | --- |
| get_hardware_execution | Checks execution status and retrieves available results. |
| refresh_hardware_execution | Refreshes the status of an existing execution. |
| get_hardware_receipt | Retrieves billing and settlement details. |
| get_quantum_experiment | Retrieves experiment status, evidence and receipt. |
| recover_quantum_experiment | Recovers the original experiment by submission key. |

## Variational workflows and budgets

Workflow support depends on account and billing eligibility. A workflow can involve multiple hardware jobs. Approving a budget can authorize spending across those jobs. Stopping future iterations leaves accepted jobs potentially active and billable.

| Tool | What it does |
| --- | --- |
| plan_hardware_variational_workflow | Creates and saves a workflow with measurement groups. Budget approval is a separate action. |
| get_hardware_variational_workflow | Reads saved progress and status. |
| quote_variational_budget | Creates a proposed total budget, job count and per-job ceiling. |
| approve_variational_budget | Records explicit approval of spending up to the quoted limits. |
| get_variational_budget | Checks usage and each child result. This can settle multiple approved charges in one lookup. |
| submit_variational_child | Submits one separately billable hardware job under an approved budget and matching fresh quote. It can reserve credits and settle the child charge on delivery. |
| bind_hardware_variational_iteration | Saves the links between child execution IDs and a workflow iteration. |
| recover_hardware_variational_workflow | Updates the saved checkpoint from available results and can advance to the next trial. |
| stop_hardware_variational_workflow | Stops future iterations without cancelling already accepted jobs. |

## Additional owner tools

When enabled for an authorized owner, these tools manage hardware test templates. Preparation and revocation change saved records. They do not submit a hardware job or spend credits.

| Tool | What it does |
| --- | --- |
| describe_hardware_readiness | Shows the available test template and target. |
| prepare_hardware_readiness | Saves a test preparation for the selected target and returns its ID. |
| get_hardware_readiness | Retrieves a saved preparation and its state. |
| revoke_hardware_readiness | Marks the specified preparation as revoked. |
