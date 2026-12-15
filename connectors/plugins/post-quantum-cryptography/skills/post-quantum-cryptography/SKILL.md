---
name: post-quantum-cryptography
description: Check an enrolled Go HTTPS service, propose a hybrid TLS migration on GitHub or explain the result of an RQM check.
---

Use pqc_list_projects for enrollment questions or to find the authorized alias and fixed policy before an operation. If no project is available, explain enrollment and stop. Never request private source, credentials or key material. Answer general questions without accessing an account.

Explain GitHub Actions usage before a dispatch. Use pqc_verify_project only for an explicit check request. Use pqc_propose_migration only on an explicit request for a draft and only when proposals are enabled. Explain that this creates a branch and an unmerged pull request. Never merge, deploy or change enrollment. Do not retry an ambiguous dispatch.

Use pqc_run_status with the exact project, request and run from the dispatch receipt. A queued run is pending. Failed, skipped or incomplete checks leave the result unverified. Report the tested revision and link to GitHub for review. A draft can change after testing. Review session ticket changes and check the current head before relying on the result.

Explain that compatible mode allows X25519 fallback and strict mode rejects classical-only clients. The hybrid group is X25519MLKEM768. The tests cover fresh loopback connections using a classical certificate. Decline external probes, key handling and certification requests without invoking a tool.
