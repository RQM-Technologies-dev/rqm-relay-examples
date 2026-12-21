# RQM Quantum Computing

Connect your free RQM account before using hosted tools. Choose **Sign in with Google** or enter your email and a password and choose **Create free RQM account**. For a new email login, open the verification email, return to this window and choose **I verified my email**. Review the permissions and choose **Allow connection**. Use the same account across RQM plugins. Free tools require no card or credits. Connecting does not authorize purchases.

Use Claude to inspect circuits, discover software services and plan quantum hardware experiments. The plugin connects to the [RQM full-service MCP server](https://jobs.rqmtechnologies.com/mcp/plugins/quantum). It includes two skills for software computations and hardware experiments.

## What the server can do on your behalf

- **Send data.** The plugin can send your circuit, code and job settings to RQM for analysis or execution. When you approve a hardware run, RQM can send the workload to the selected hardware provider.
- **Pay for jobs.** After your approval, the server can submit paid software and hardware jobs and use your prepaid RQM credits to pay for them. A hardware submission can reserve credits. Checking status, refreshing a job, fetching a receipt or recovering a result can settle an existing charge.
- **Manage a series of runs.** The server can save a workflow, record your budget approval, submit separately billed runs within that budget, and use results to update the saved plan. Review both the per-run limit and the total before approving.
- **Request cancellation or stop future runs.** The server can request cancellation of a hardware job or stop a workflow. Jobs already accepted may still run and cost money. Cancellation and refunds are not guaranteed.

## Start without spending

- “Explain a Bell circuit and show the ideal outcome probabilities.”
- “Which RQM services support OpenQASM 3? Describe their inputs and limits only.”
- “Show me how reversing two rotations changes the predicted result.”

Free public discovery and supported circuit explanations are free with an RQM account. The ideal model does not produce hardware measurements. Interactive panels depend on the Claude client.

## Work with an account

Sign in through Claude’s connector prompt for protected features. Never paste credentials in chat. A Claude subscription does not pay for RQM jobs.

For a software job, review the requested service, inputs and maximum price. Paid jobs require available prepaid credits and applicable account permissions. For hardware, select an eligible target and review the exact plan and fresh quote, including fees, currency and expiry. Follow the RQM review link and sign in with the same Google account. Check the inputs and maximum charge before approving. Return to Claude and ask it to continue the identical request within five minutes or before the quote expires, whichever comes first. Closing the review page without approving leaves the job unsubmitted. Planning alone cannot start a job.

Keep the execution ID or original submission key if a connection drops. Check the existing request before considering a new one. Hardware result delivery and recovery can settle an approved charge. Ask to reopen an already settled result for a read-only lookup.

## Data and support

RQM receives the selected tool inputs, which may include source code, circuit data, job identifiers, target selection and approval details. Account, job and billing records can be retained beyond 30 days. See the [privacy notice](PRIVACY.md). Report issues through [support](https://github.com/RQM-Technologies-dev/rqm-relay-examples/issues) without private inputs or credentials.
