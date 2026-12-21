# Post-Quantum Cryptography

Opening the free lab in Claude requires a connected RQM account. You can ask for a walkthrough in chat without signing in.

1. Choose **Connect** in Claude. On the RQM sign-in page, choose **Sign in with Google** or use your email. If you’re new, choose **Create free RQM account**.
2. For a new email account, open the verification email, return to the sign-in window and choose **I verified my email**. Keep passwords and verification links out of chat.
3. Review the permissions and choose **Allow connection**. Return to Claude to continue the demo.

You can use the same account across RQM plugins. Free tools require no card or credits. Connecting does not authorize purchases, start a GitHub workflow or create a pull request.

**Which file changed?** Try the three-file demo in Claude. Files and secret keys stay in your browser. Local signing, verification and encryption need no GitHub account.

- **Software releases** — check a build, installer and release notes together.
- **Research datasets** — catch missing or edited files before repeating an analysis.
- **Document sharing** — encrypt a document for a recipient or check a signed copy.

## What the plugin can do on your behalf

Claude connects to the [RQM Post-Quantum Cryptography server](https://jobs.rqmtechnologies.com/mcp/plugins/pqc). Opening the lab does not grant access to a GitHub repository.

| Tool | What Claude sends and what happens |
| --- | --- |
| Open the lab (`pqc_open_lab`) | Claude sends the selected activity to RQM. The lab processes files in your browser. |
| List projects (`pqc_list_projects`) | RQM returns the enrolled projects you can access and their draft permissions. |
| Check HTTPS (`pqc_verify_project`) | When you request a check, Claude sends the project alias to RQM. RQM starts the approved GitHub Actions workflow on the default branch. |
| Propose a migration (`pqc_propose_migration`) | When you request a draft for an enabled project, RQM starts a workflow that creates a branch and opens a draft pull request on GitHub. |
| Read status (`pqc_run_status`) | Claude sends the project alias, request ID and run number to RQM to retrieve an existing result. This does not start another run. |

Checks and proposals use GitHub Actions minutes and may incur GitHub charges. The plugin never merges or deploys changes. If a request times out, check GitHub Actions before trying again to avoid duplicate work.

## CNSA 2.0 readiness

Ask Claude to “Open the CNSA 2.0 readiness scanner.” Choose Scan sample or use Open private scanner to check public settings and PEM certificates locally. Save a report with line numbers and recommended next steps. Static matches cannot establish compliance, deployed behavior or certificate trust.

New files in the free browser preview default to ML-DSA-87 proofs and ML-KEM-1024 file protection with AES-256-GCM and HKDF-SHA-384. The standard tabs accept the same key and file formats as the CNSA preview. Decrypt older .age files with the original locked key and verify older ML-DSA-65 proofs in the standard tabs. For new encryption ask the recipient for a .rqmpub file and verify its fingerprint. No NSA approval or FIPS module validation is claimed.

### Try the demo

Ask “Which file changed? Show me the three-file demo.” Choose **Run three-file demo** to see a one-bit edit detected. Choose **Open batch signing** for your own files. Select up to 50 files in the browser, sign and save one JSON proof. To check the set later, select the files and proof, add a fingerprint received independently and choose **Verify batch**. No GitHub connection is needed for the lab.

Ask “Help me encrypt a file locally.” In Encrypt & decrypt, try the disposable sample or choose Open file encryption to work with real files in the browser lab. Create keys and download the locked key and public recipient separately, or select someone else's verified public recipient. Encrypt files up to 32 MiB. To decrypt, choose the encrypted file, your locked key and your passphrase. Test recovery before deleting any original. Use a local folder without cloud sync. Never attach files or paste secrets in chat.

Choose Try in chat and ask “Show me how to sign and verify a file.” In Sign & verify, use a sample or select a file directly in the panel. Do not attach it to the conversation. Choose Sign locally and keep the portable proof separately. Verify it against the original file. Compare its fingerprint through a trusted independent channel.

Use the optional RQM Account Core page to save just the fingerprint and registration time. This private history does not keep a copy of your proof or certify your identity. Each signature uses a fresh disposable key.

Choose Try in chat and ask “Open the interactive cryptography lab.” Choose ML-KEM-768 and press Run experiment. One click tests both the original and a one-bit change. Compare signatures with ML-DSA-65 and SLH-DSA-SHA2-128f.

Choose Readiness assessment to make a private six-question review plan. You can also ask Claude to walk you through it in chat. Neither activity requires GitHub or a paid plan.

The optional RQM account tab opens Account Core. Signing in there does not grant Claude access or start a purchase. For hosted checks, connect the RQM service in Claude and review its permissions.

## Optional Go HTTPS checks

Check how a Go HTTPS service negotiates hybrid TLS with Go and OpenSSL clients. Request a draft pull request for a supported Go listener and review the test results before deciding whether to merge.

### Getting started with hosted checks

Hosted verification requires an RQM account and an enrolled GitHub repository. Connect the RQM service in Claude, sign in and review the requested permissions. The repository administrator selects a trusted Go module on the enrolled default branch, reviews the workflow and separately enables draft proposals. If your list is empty, choose Manage Go projects in the RQM account tab or continue with the lab. Contact RQM support if the workflow has changed.

## Try it

- Which Go projects can I check and which allow drafts?
- Run the HTTPS check on main for my enrolled demo project.
- Open one draft hybrid TLS migration for demo.
- What passed on the run we just started?

Review the draft and any pending GitHub approvals. A proposed change can disable TLS session tickets to force fresh handshakes.

A passing check covers fresh loopback connections on the tested revision. Compatible mode permits classical fallback. Strict mode rejects classical-only clients. The test certificate uses classical authentication. These checks cannot establish production protection or FIPS validation.

## Privacy policy

This plugin sends project aliases and run references to RQM. GitHub runners execute the enrolled project. Keep source, credentials and keys out of chat. See [data handling and revocation](PRIVACY.md).

Keep the receipt and ask for status after a few minutes. Check the tested commit against the latest draft head before review. A changed or missing head leaves the current draft unverified. Connection details and regression results depend on the installed workflow. A missing result is not a pass.
