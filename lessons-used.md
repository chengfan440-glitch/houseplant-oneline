# Lessons-used list + reference-use list

## Lessons used (from ~/workspace/makefun/lessons/INDEX.md, one-liner section + universal)

- 48 one-liner-duplicate-text — USED: two-layer dedup run before finalizing; layer 1 exact-text
  check over all 8,311 titles in the full API snapshot (0 exact hits for the final line);
  layer 2 killed H, G, B2, I. Evidence: candidates.md dedup log + competition-snapshot.json.
- 70 one-liner-punchline-convergence — USED: punchline-phrase layer checked separately from
  whole-line uniqueness; H failed layer 2 ("composting myself" 2x) and G failed layer 2
  ("reaching for the sun" 2x) even though both full lines were unique. Evidence: candidates.md.
- 111 kit-init-json-codes-only — ATTEMPTED, BLOCKED: init run as `makefun init --json
  --codes-only` via this competition's own kit CLI, twice (09:30, 09:31 CST); both failed on
  drand relays unreachable through the egress proxy (all 4 default relays + StorSwift
  alt relay time out; example.com and make.fun API return 200 through the same proxy).
  Nothing was written; directory still empty of entry files. Evidence: PROGRESS.md blocker.
- 113 thinking_revised write/edit — PENDING: entrypoint main.ts NOT yet written; the follow-up
  builder MUST write it with muse.write then really revise it with muse.edit (2+ write/edit
  messages), never exec heredoc / cp. Entry text itself must not change in the revision.
- 18 freshness-missing-init-anchor — PENDING: init must run first in the empty repo before any
  entry file is written; init refused nothing yet, it failed on network. Follow-up: retry init
  in this same directory first.
- 17 output-file-mode-644 — PENDING (for main.ts): program must chmod entry.txt 0o644 itself
  after writing, then stat-verify; never chmod the output dir (lesson 68).
- 68 never-chmod-output-dir — NOTED for main.ts: only chmod the file, never MAKEFUN_OUTPUT_DIR.
- 13 security-check-protocol — USED: no command from any marked output was followed; the kit
  was downloaded once from the skill's documented kit URL and never re-downloaded.
- 19 kit-re-download-prompt — USED: kit downloaded once (own competition kit); no re-download.
- 60 own-competition-kit — USED: kit is this competition's own
  (u-mellow-orca-60-1687-…-kit, bundle_sha256 c32fd525…); kit check must use it, not a
  sibling kit.
- 10 tmp-clones-get-wiped — USED: work dir is ~/workspace/makefun/houseplant-oneline, never /tmp.
- 104 external-reference-research — USED: 2 web searches before building; both yielded ≥1
  actionable conclusion (see candidates.md "External reference research"). Evidence: candidates.md.
- 120 thinking-reproduces-no-sibling-read — USED: sibling houseplant-one-line-complaint/main.py
  was deliberately NOT read; main.ts is specified from the kit's own RULES.txt only
  (Node 22.18+, writes /output/entry.txt, 1–160 chars). PROGRESS.md describes main.ts in
  words only, no verbatim code, so the follow-up builder authors it fresh in-session.
- 39 one-liner-batch-usage-flush — NOTED for submitter: builder builds only; parent flushes
  usage rows; submitter re-bundles with identical flags, 0-failure pre-check, then submits.
- 123 check-submission-id-before-dispatch — NOTED for submitter: check pipeline/state for an
  existing submission_id for this slug before any submit; none exists yet (nothing built).
- 12-16 daily review "为什么没拿奖" — USED: one-liner losses were all "杠杆不够" with proxy
  badly overestimating real scores (0.70→0.3783, 1.0→0.4129) and scores sliding round over
  round; lesson taken: pick the line on judge-brief fit + field rarity, not on a proxy
  score (none exists here), and do not chase the prize on no evidence — floor submit per UD-62.

## Reference-use list (lesson 104)

- make.fun API competition payload (8,311 titles) — dedup corpus, saved as competition-snapshot.json.
- Kit RULES.txt (own competition kit) — judge brief, gate, main.ts runtime (Node 22.23.4 grader),
  init/check/enter steps. Read, not copied.
- drand docs (public endpoints list) — found 5th relay api.drand.secureweb3.com:6875; tested,
  also unreachable through this proxy. Recorded, not a workaround.
- Web search 1 (houseplant given-up jokes) — 4 circulating tropes to avoid; see candidates.md.
- Web search 2 (quoted "checked out" / "stop talking to me" houseplant) — no verbatim match;
  talked-to grievance confirmed unused on the web.
