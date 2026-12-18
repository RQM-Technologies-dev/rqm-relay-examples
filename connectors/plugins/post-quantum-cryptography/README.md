# Post-Quantum Cryptography

Choose Try in chat and ask “Assess my quantum readiness.” Claude can guide you through six questions and create a review plan immediately.

For the interactive experiments, open the official homepage shown in this plugin’s manifest. In Claude, choose Files, open the first folder and select the plugin manifest. Copy the homepage into your browser and choose “Try the cryptography lab” or “Build a readiness plan”.

Both activities run in your browser without GitHub or an RQM account. Try “Show me how a changed message affects a signature” or “Guide me through a quantum readiness assessment.” Use the browser to keep your answers out of chat.

## Optional Go HTTPS checks

Check how a Go HTTPS service negotiates hybrid TLS with Go and OpenSSL clients. Request a draft pull request for a supported Go listener and review the test results before deciding whether to merge.

## Getting started

Hosted verification requires an RQM account and an enrolled GitHub repository. Connect the RQM service in Claude, sign in and review the requested permissions. The repository administrator selects a trusted Go module on the enrolled default branch, reviews the workflow and separately enables draft proposals. If your list is empty, choose “manage your projects” on the homepage or continue with the lab. Contact RQM support if the workflow has changed.

## Try it

- Which Go projects can I check and which allow drafts?
- Run the HTTPS check on main for my enrolled demo project.
- Open one draft hybrid TLS migration for demo.
- What passed on the run we just started?

Checks and proposals use GitHub Actions minutes. A proposal creates a branch and draft pull request. It can disable TLS session tickets to force fresh handshakes. Review the diff and any pending GitHub approvals. The plugin never merges or deploys changes.

A passing check covers fresh loopback connections on the tested revision. Compatible mode permits classical fallback. Strict mode rejects classical-only clients. The test certificate uses classical authentication. These checks cannot establish production protection or FIPS validation.

## Privacy policy

This plugin sends project aliases and run references to RQM. GitHub runners execute the enrolled project. Keep source, credentials and keys out of chat. See [data handling and revocation](PRIVACY.md).

Keep the receipt and ask for status after a few minutes. Check the tested commit against the latest draft head before review. A changed or missing head leaves the current draft unverified. Connection details and regression results depend on the installed workflow. A missing result is not a pass.
