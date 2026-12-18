# Deterministic capability propagation artifacts

Jobs is the authoritative producer. `source-contract.json` is a **generated
release snapshot**, not an editable capability registry. `SOURCE.json` identifies
the producing Jobs commit. Each descriptor's public provider revision is retained;
provider HEAD is never assumed active. Host-specific packages remain owned here.

The reviewed candidate is exported offline from Jobs PR191 producer
`de0bab012a68e0453ad7a0ab958f4654d5c47e20`. `SOURCE.json` records its byte hash;
the synthetic regression fixture is imported from that same producer and retains
separate provenance. Named Wave/Quantum membership stays fixed: the synthetic
addition exercises only the legacy Robotics surface. All three products retain
the descriptor-change propagation checks. Producer `interest_guidance` is
preserved by the live observer and guidance-only changes require semantic review.
Runtime deployment, native host discovery and publication remain unobserved by
this candidate import. ChatGPT is the first rollout target; generated Claude and
Cursor cells are source coverage, not approvals or installations.

```sh
# In RQM-Jobs-MCP, after reviewing an approved source change:
npm run connectors:export
# Copy that generated contract into connectors/capabilities/source-contract.json
# and update SOURCE.json with the actual producer commit and file hash.

# In this repository:
node scripts/capability-sync.mjs compare old-contract.json new-contract.json
npm run capabilities:generate
npm run capabilities:check
npm run check

# Free public discovery; writes candidates only under dist/, exits 2 on drift:
npm run capabilities:live -- dist/capability-sync
```

Default/check mode never writes. Generate writes only `generated/`; live mode
never promotes its observation into the tracked release snapshot. A network,
schema, missing-product or unknown-tool failure must not be accepted as parity.
The infrastructure repository owns scheduled/manual coordination using an
immutable adapter commit. Source contract drift is caught in Jobs CI before
deployment; package/auth/artifact drift is caught here on push and PR.

The observer accepts two explicit account-execution contracts: the six-tool
`account_execution_contracts` / `run_account_job` surface, and the fixed named
`operation_tools` surfaces for Wave and Quantum. Named mode requires every one
of the 20 reviewed service/tool mappings, the exact supported tool inventory,
unchanged nested request schemas/definitions, OAuth `jobs.run`, and the published
idempotency/price guards. Missing, duplicate, mixed, cross-product or unknown
mappings fail closed. The fixed mapping source is separately hashed in the
generation manifest. Generated named-host coverage lists the actual tool for
each service; it does not advertise the absent generic purchase tool.

Supporting named contracts does not approve live descriptor drift, update a
tracked source snapshot, bypass the provider gitlink check, or establish host
acceptance. `live` still exits 2 on reviewed-source drift and records the observed
contract for the independent infrastructure pin check.

There are nine derived cells: three products times ChatGPT, Claude and Cursor.
All three hosts for a product share the same endpoint, catalog hash, tool hash
and buyer service IDs. Host metadata, referenced skills and MCP config have
separate hashes and versions. The manifest includes generator and artifact hashes.
These are reproducible source artifacts, **not imported host state**. They do not
replace the existing ChatGPT package validator or deterministic nine-file ZIP
packer. Existing Cursor and Claude auth wiring is checked without normalization.

| Change | Report / required action |
| --- | --- |
| Any unexplained descriptor change, including copy, implementation IDs or operational instructions | `descriptor_semantics_review_required`; unchanged schema hashes do not establish unchanged behavior |
| New service | `capability_added_readiness_review_required`; provider, allowlist, tariff, Core/Workflow mapping and pins must agree before deployment |
| Removed/renamed service | Removal is breaking; preserve old IDs or coordinate a versioned migration |
| Schema or service version | Compatibility review; no automatic claim that new schemas are backward compatible |
| Execution guidance/readiness | Review semantics and saved-policy prerequisites; do not infer permission from balance/readiness |
| Provider revision | Coordinated deployment review; infrastructure gitlink check fails mismatches |
| Tool definition hash | Host metadata review/refresh; unchanged source artifact is not proof of host refresh |
| Manifest/skill/MCP hash | Generated drift fails CI; review package version/update route separately |

## Host update boundaries (checked 2026-10-03)

- **ChatGPT:** stable tool output data can evolve without a new package. Changed
  tool definitions undergo continuous review, with old definitions active until
  checks pass. Imported skills/listing changes need a new reviewed version. See
  [OpenAI app review](https://developers.openai.com/plugins/deploy/app-review).
- **Claude:** remote MCP tool changes can be served without connector resubmission;
  displayed listing tool names need listing edits/review. Plugin commits are
  rescanned; default publication is reviewed, and automatic publishing requires an
  eligible Anthropic-enabled setting. See [after publishing](https://claude.com/docs/connectors/building/after-publishing),
  [listing management](https://claude.com/docs/connectors/building/managing-your-listing)
  and [plugin submission](https://claude.com/docs/plugins/submit).
  Claude Code [supports tool-list notifications](https://code.claude.com/docs/en/mcp#dynamic-tool-updates);
  do not generalize that guarantee to every hosted Claude surface.
- **Cursor:** Marketplace package updates require manual review; pushing source
  does not update installed listings. See [Marketplace security](https://prod.cursor.com/help/security-and-privacy/marketplace-security)
  and [MCP documentation](https://cursor.com/docs/mcp). No cross-client mid-session
  metadata-refresh guarantee is assumed.

For Claude and Cursor, catalog-result propagation through stable discovery tools
is an architectural inference from the common endpoint, not a host approval claim.
Use a fresh connection and native-host read-only discovery evidence after a
metadata change. Track deployed, discovered and published evidence separately.

## Protected releases and operator handoff

Current submitted ChatGPT releases are Quantum **0.5.6**, Wave **0.5.5** and
Robotics **0.5.5**. Their immutable ZIP hashes are recorded in
`protected-submissions.json`; main-branch source package versions can be older.
Never treat generated source versions as the submitted versions. Never overwrite
submitted ZIPs or auto-use `PORTAL_RECORD_NAMES` in the existing publication
script: those identifiers refer to older records. Current record selection must
come from verified release evidence. Published Claude connections and the existing
Cursor application remain unchanged by this tooling.

After reviewing a candidate, explicitly coordinate provider/Workflow/Jobs
deployment. Re-run infrastructure pin and public catalog checks. Then collect
fresh host discovery evidence in all nine cells. If package copy must change,
coordinate the current draft/update route with the package owner, increment the
appropriate version, run existing validators/packer and complete host review.
No tool here deploys, changes OAuth grants, funds accounts, executes paid jobs,
withdraws applications, submits packages, merges PRs or publishes a host listing.

## Claude Robotics Lab 1.5.0

The Claude Robotics Lab package uses the dedicated computational MCP endpoint.
Its named tool contract is in `claude-robotics.json`. Only the Cursor and historical
ChatGPT catalog cells follow the legacy robotics buyer snapshot. Run
`node scripts/check-claude-robotics.mjs` for an explicit, unauthenticated check of
all 50 names, 29 free examples and checks, missing-data handling and the three
viewer resource hashes and B5 assets. The probe does not invoke any account operation or verify
a Claude client's visual rendering.
