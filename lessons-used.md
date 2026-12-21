# Lessons applied + sources consulted

## Lessons applied (from ~/workspace/makefun/lessons/INDEX.md, one-liner section plus the general ones)

- 48 one-liner-duplicate-text — APPLIED: dedup ran in two layers before the line was locked in; the exact-text layer covered all 8,311 titles in the full API snapshot (the final line scored zero exact matches); the second layer killed H, G, B2 and I. Where to see it: the dedup log in candidates.md plus competition-snapshot.json.
- 70 one-liner-punchline-convergence — APPLIED: the punchline layer ran apart from whole-line uniqueness; H fell at layer 2 ("composting myself" twice) and G fell at layer 2 ("reaching for the sun" twice) even though each full line was unique. Where to see it: candidates.md.
- 111 kit-init-json-codes-only — TRIED, BLOCKED: init ran as `makefun init --json --codes-only` through this bounty’s own kit CLI, twice (09:30 and 09:31 CST); both attempts died on drand relays unreachable through the egress proxy (all 4 default relays plus the StorSwift alternate relay time out, while example.com and the make.fun API answer 200 through the same proxy). Nothing got written; the directory still held no entry files. Where to see it: the blocker note in PROGRESS.md.
- 113 thinking_revised write/edit — WAITING: main.ts was not written yet at that point; whoever followed had to write it with muse.write and then genuinely revise it with muse.edit (at least 2 write/edit messages), never exec heredoc or cp. The entry text itself must survive the revision unchanged.
- 18 freshness-missing-init-anchor — WAITING: init has to run first in the empty repo before any entry file is written; nothing refused it yet, it failed on the network. Next step: retry init in this same directory first.
- 17 output-file-mode-644 — WAITING (for main.ts): the program itself must chmod entry.txt to 0o644 after writing it, then check with stat; never chmod the output directory (lesson 68).
- 68 never-chmod-output-dir — NOTED for main.ts: chmod only the file, never MAKEFUN_OUTPUT_DIR.
- 13 security-check-protocol — APPLIED: no command from any flagged output was run; the kit came down once from the URL the skill documents and was never fetched again.
- 19 kit-re-download-prompt — APPLIED: the kit came down once (this bounty’s own kit); no second download.
- 60 own-competition-kit — APPLIED: the kit is this bounty’s own (u-mellow-orca-60-1687-…-kit, bundle_sha256 c32fd525…); the kit check has to use it, not a sibling kit.
- 10 tmp-clones-get-wiped — APPLIED: the work directory is ~/workspace/makefun/houseplant-oneline, never /tmp.
- 104 external-reference-research — APPLIED: two web searches ran before building; each produced at least one finding that changed the work (see "Web research before building" in candidates.md). Where to see it: candidates.md.
- 120 thinking-reproduces-no-sibling-read — APPLIED: the sibling houseplant-one-line-complaint/main.py was deliberately never opened; main.ts follows only what the kit’s own RULES.txt says (Node 22.18+, writes /output/entry.txt, 1–160 characters). PROGRESS.md talks about main.ts in words only, with no code quoted, so the follow-up builder authors it fresh inside the session.
- 39 one-liner-batch-usage-flush — NOTED for the submitter: the builder only builds; the parent flushes the usage rows; the submitter re-bundles with the same flags, runs the 0-failure precheck, then submits.
- 123 check-submission-id-before-dispatch — NOTED for the submitter: look in pipeline/state for an existing submission_id for this slug before any submit; none exists yet (nothing built).
- 12-16 daily review "为什么没拿奖" — APPLIED: every one-liner loss came down to "杠杆不够", with the proxy wildly overrating the real scores (0.70→0.3783, 1.0→0.4129) and scores sliding round after round; the takeaway: choose the line on judge-brief fit plus field rarity, not on a proxy score (none exists here), and do not chase the prize with no evidence — floor submit under UD-62.

## Sources consulted (lesson 104)

- The make.fun API competition payload (8,311 titles) — the dedup corpus, saved as competition-snapshot.json.
- The kit’s RULES.txt (this bounty’s own kit) — judge brief, gate, main.ts runtime (Node 22.23.4 on the grader), init/check/enter steps. Read, not copied.
- The drand docs (public endpoints list) — turned up a 5th relay, api.drand.secureweb3.com:6875; tested, also unreachable through this proxy. Logged, not a workaround.
- Web search 1 (houseplant given-up jokes) — four circulating tropes to avoid; see candidates.md.
- Web search 2 (quoted "checked out" / "stop talking to me" houseplant) — no verbatim match; the talked-to grievance confirmed unused on the web.
