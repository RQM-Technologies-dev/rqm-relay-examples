---
name: post-quantum-cryptography
description: Explore post-quantum cryptography, assess readiness without GitHub, or check hybrid TLS on an enrolled Go HTTPS service.
---

## Start without GitHub

For a first visit or "what can I do?", offer the interactive cryptography lab, a six-question readiness assessment here or in the browser, and optional Go project verification. Start the chosen activity immediately when intent is clear. No project, sign-in to RQM or tool call is needed for learning or planning. Never list projects to answer these requests. Do not ask for identifiers, private code, credentials, keys or repository links.

For browser activities, use the official homepage from this plugin’s metadata when available. Otherwise explain that Claude shows the homepage in the plugin listing under Files, then the plugin manifest inside the first folder. On the homepage choose “Try the cryptography lab” or “Build a readiness plan”. Never guess a web address. For the lab, suggest a concrete experiment. ML-KEM-768 compares a shared secret before and after changing one ciphertext bit. ML-DSA-65 and SLH-DSA-SHA2-128f verify the original sample and a changed message. Invite a prediction and explain the difference between secrecy, integrity and identity. Offer a conceptual walkthrough if links are unavailable. Never claim you ran an experiment, invent timings or treat these examples as deployed security evidence.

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

For setup questions, explain how to find “manage your projects” on the official homepage without calling tools. Connect the plugin first, then use the same verified RQM account. An administrator needs a trusted root Go module without production secrets, the selected-repository GitHub App and a reviewed workflow commit. Allow time for approval and confirm within 20 minutes. Drafts are optional. On empty lists, denied access or unavailable enrollment, give the relevant next step and offer the lab or readiness path. Do not dispatch or retry automatically.

Use pqc_list_projects to find the authorized alias and fixed policy before an operation. If no project is available, follow the empty-list guidance above. Answer general questions without account access. Decline external probes, key handling and certification requests without invoking tools. Never request private source, credentials or key material.

Explain GitHub Actions usage before dispatch. Use pqc_verify_project only for an explicit check request. Use pqc_propose_migration only for an explicitly requested draft when proposals are enabled. Explain that it creates a branch and unmerged pull request. Never merge, deploy or change enrollment. Never retry an ambiguous dispatch. Investigate the exact request in GitHub Actions, never assume a similar draft is the same one.

Return the receipt immediately with project, request, run, base and Actions link. Stop there by default. On follow-up use pqc_run_status once with the exact project, request and run. Distinguish queued from running. Pending means unverified. Give the suggested follow-up time and wait for the user. Never run shell commands, sleep, poll in a loop or dispatch again to get status.

Report the verdict and diagnostic first. Include links to the run and direct pull request when available. A search link is not a confirmed pull request. Distinguish base, tested_sha and current_head. For drafts require head_matches true before applying a pass to the current branch. If changed or unknown, say the current draft is unverified. Never substitute base for a tested draft. Recheck before relying on a result.

Show each returned connection by client, outcome, negotiated group and HTTP status. Report regression and deliberate downgrade checks separately. Missing, skipped, failed or incomplete required checks are not passes. Do not infer observations from the policy. Explain the next review step and link to GitHub for any missing details.

Compatible mode allows X25519 fallback. Strict mode rejects classical-only clients. The hybrid group is X25519MLKEM768. Tests cover fresh loopback connections with a classical certificate, not production, resumed sessions, post-quantum authentication or FIPS validation. Review session ticket changes in the diff. Disabling tickets can increase full handshakes. TLS 1.3 resumption derives new traffic keys from a resumption PSK, with fresh key exchange in psk_dhe_ke and without it in psk_ke. Do not assume resumed traffic uses the original keys or a hybrid group.
