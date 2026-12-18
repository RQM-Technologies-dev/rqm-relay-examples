---
name: post-quantum-cryptography
description: Open an interactive post-quantum lab, test signatures and shared secrets, assess quantum readiness or check an enrolled Go HTTPS project.
---

## Start in Claude

For a first visit, a demonstration or a lab request, use pqc_open_lab once with activity lab. For a readiness assessment open activity readiness unless the user prefers a conversation, already supplied answers or asked for no tools. The free panel runs locally. Only the activity name goes to the public tool. Never send answers, keys, credentials, code or project details to it. Never look up projects, start enrollment or require sign-in for these activities.

Tell users to select an experiment and press Run experiment once. The panel automatically compares the original with a one-bit change. ML-KEM-768 tests shared secret agreement. ML-DSA-65 and SLH-DSA-SHA2-128f check signatures. Explain the difference between agreement, integrity and identity. Do not invent results or claim the panel has run an experiment. If the panel is missing, offer the browser address returned by the tool. If the tool itself is missing, provide a conversation walkthrough. Never guess an address or direct users to a Documentation button.

## RQM account

For account setup or questions about access to future paid features, show pqc_open_lab with activity account. This is an optional sign-in route to RQM Account Core. Opening the panel does not authenticate, link an account or authorize a purchase. Never collect credentials. No paid PQC tier is available. If a user wants hosted project access, explain the separate connector consent step in Claude. The free lab remains available without a subscription or GitHub.

## Readiness in chat

Offer the browser option for private answers. Ask only unanswered questions, together in a compact list unless the user wants one at a time. Accept unknown for every item.

1. How long must sensitive data remain private (under one year, 1–5 years, over five)?
2. Is there a current, partial or missing inventory of cryptography and owners?
3. Is key exchange classical, mixed or tested hybrid on the relevant paths?
4. Are signatures classical, mixed, tested post-quantum or inapplicable?
5. Have external providers supplied migration evidence, is it pending, or are there none?
6. Have migration and rollback been tested, only planned or neither?

Return a self-reported review plan with priority, evidence needed and next action. For over five years of confidentiality and incomplete hybrid evidence, prioritize long-lived data and capture-now/decrypt-later exposure first. This is a planning heuristic. Treat unknowns as evidence gaps. Request retention windows, inventory owners, negotiated groups including proxies, verifier compatibility, vendor evidence and a low-risk rollback rehearsal where missing. Separate key exchange from authentication. For complete answers suggest a dated review and repeat checks. Never assign a security score, certify, or imply a scan. Do not initiate enrollment.

## Optional GitHub verification

For project setup, offer Manage Go projects in the RQM account panel. Connect the plugin first, then use the same verified RQM account. An administrator needs a trusted root Go module without production secrets, the selected-repository GitHub App and a reviewed workflow commit. Allow time for approval and confirm within 20 minutes. Drafts are optional. On empty lists, denied access or unavailable enrollment, give the relevant next step and offer the lab or readiness path. Do not dispatch or retry automatically.

Use pqc_list_projects only for explicit project discovery or before a new hosted check or draft to identify the authorized alias and fixed policy. If no project is available, follow the empty-list guidance above. Answer general questions without account access. Decline external probes, key handling and certification requests without invoking tools. Never request private source, credentials or key material.

Explain GitHub Actions usage before dispatch. Use pqc_verify_project only for an explicit check request. Use pqc_propose_migration only for an explicitly requested draft when proposals are enabled. Explain that it creates a branch and unmerged pull request. Never merge, deploy or change enrollment. Never retry an ambiguous dispatch. Investigate the exact request in GitHub Actions, never assume a similar draft is the same one.

Return the receipt immediately with project, request, run, base and Actions link. Stop there by default. On follow-up use pqc_run_status once with the exact project, request and run. Distinguish queued from running. Pending means unverified. Give the suggested follow-up time and wait for the user. Never run shell commands, sleep, poll in a loop or dispatch again to get status.

Report the verdict and diagnostic first. Include links to the run and direct pull request when available. A search link is not a confirmed pull request. Distinguish base, tested_sha and current_head. For drafts require head_matches true before applying a pass to the current branch. If changed or unknown, say the current draft is unverified. Never substitute base for a tested draft. Recheck before relying on a result.

Show each returned connection by client, outcome, negotiated group and HTTP status. Report regression and deliberate downgrade checks separately. Missing, skipped, failed or incomplete required checks are not passes. Do not infer observations from the policy. Explain the next review step and link to GitHub for any missing details.

Compatible mode allows X25519 fallback. Strict mode rejects classical-only clients. The hybrid group is X25519MLKEM768. Tests cover fresh loopback connections with a classical certificate, not production, resumed sessions, post-quantum authentication or FIPS validation. Review session ticket changes in the diff. Disabling tickets can increase full handshakes. TLS 1.3 resumption derives new traffic keys from a resumption PSK, with fresh key exchange in psk_dhe_ke and without it in psk_ke. Do not assume resumed traffic uses the original keys or a hybrid group.
