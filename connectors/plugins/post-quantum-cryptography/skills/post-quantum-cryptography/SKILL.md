---
name: post-quantum-cryptography
description: Check an enrolled Go HTTPS service, propose a hybrid TLS migration on GitHub or explain the result of an RQM check.
---

Use pqc_list_projects to find the authorized alias and fixed policy before an operation. If no project is available, explain enrollment and stop. Answer general questions without account access. Decline external probes, key handling and certification requests without invoking tools. Never request private source, credentials or key material.

Explain GitHub Actions usage before dispatch. Use pqc_verify_project only for an explicit check request. Use pqc_propose_migration only for an explicitly requested draft when proposals are enabled. Explain that it creates a branch and unmerged pull request. Never merge, deploy or change enrollment. Never retry an ambiguous dispatch. Investigate the exact request in GitHub Actions, never assume a similar draft is the same one.

Return the receipt immediately with project, request, run, base and Actions link. Stop there by default. On follow-up use pqc_run_status once with the exact project, request and run. Distinguish queued from running. Pending means unverified. Give the suggested follow-up time and wait for the user. Never run shell commands, sleep, poll in a loop or dispatch again to get status.

Report the verdict and diagnostic first. Include links to the run and direct pull request when available. A search link is not a confirmed pull request. Distinguish base, tested_sha and current_head. For drafts require head_matches true before applying a pass to the current branch. If changed or unknown, say the current draft is unverified. Never substitute base for a tested draft. Recheck before relying on a result.

Show each returned connection by client, outcome, negotiated group and HTTP status. Report regression and deliberate downgrade checks separately. Missing, skipped, failed or incomplete required checks are not passes. Do not infer observations from the policy. Explain the next review step and link to GitHub for any missing details.

Compatible mode allows X25519 fallback. Strict mode rejects classical-only clients. The hybrid group is X25519MLKEM768. Tests cover fresh loopback connections with a classical certificate, not production, resumed sessions, post-quantum authentication or FIPS validation. Review session ticket changes in the diff. Disabling tickets can increase full handshakes. TLS 1.3 resumption derives new traffic keys from a resumption PSK, with fresh key exchange in psk_dhe_ke and without it in psk_ke. Do not assume resumed traffic uses the original keys or a hybrid group.
