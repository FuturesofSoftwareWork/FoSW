# Handover — reach review after the 9 December clustering run

**Written:** 2026-12-09, by the session that ran the clustering pass. Read this
before opening `docs/radar-reach-review-prompt.md`.

**Run the review in a fresh session, with a person in it.** This note was written
by the agent that proposed the evidence and drafted `knowledge-leaves-the-team`.
It tells you what is pending, not what the answers are, so don't take the
framing below as a recommendation.

## Where things stand

| Step | State |
| --- | --- |
| `radar:prepare` → clustering → `radar:apply` | Done. Two proposals applied |
| Commit | `d57052b` on `main`, pushed 2026-12-09 |
| Deploy | Live: Pages reported `built` for `d57052b` at 13:23 UTC on 2026-12-09 |
| Reach review | **Not started — this is the next step** |
| `radar:derive` → `radar:accept` | Not started |

What the commit contains:

- 16 evidence items from the 30 November – 9 December signals on eight
  published phenomena (15 `supports`, 1 `counter`, 1 `contextual`; one signal is
  on several phenomena).
- A new **draft** phenomenon, `knowledge-leaves-the-team`.
- `2026-04-20-02` (O'Reilly comprehension-debt essay) detached from
  `the-vanishing-apprenticeship` and moved to the new draft.
- The insight `comprehension-debt` ("Faster coding, thinner understanding?",
  Nuutinen & Wallin) now has `relatedPhenomena: ["knowledge-leaves-the-team"]`.
  The validator accepts draft ids, and the drawer shows only links to phenomena
  that are loaded. So the link is visible in dev and on `/FoSW/preview/`, and
  production shows nothing until the phenomenon is published. No change is
  needed at publish time.

Working files, all under the gitignored `data/` (so not in the repo):

- `data/_radar-proposal.json`: the 16 attachments, with 3 suggestions
- `data/_radar-proposal.knowledge-leaves-the-team.2026-12-09.json`: the new
  draft plus the detachment, with 2 suggestions
- `data/_radar-apply-report.2026-12-09.attachments.md`: the report from the
  first apply, which holds the suggestions you should read
- `data/_radar-apply-report.md`: the report from the second apply
- `data/_radar-proposal.2026-11-25.json`, `data/_radar-apply-report.2026-11-30.md`:
  the previous run, kept under dated names

## What to review

### 1. `knowledge-leaves-the-team`: never reviewed, and it blocks publishing

The only phenomenon without `reachReviewedAt` (`grep -L reachReviewedAt
public/content/phenomena/*.json`). Proposed `early-manifestations`, impact `high`,
6 independent contexts, 1 quarter spanned, no counter-evidence.

Already settled with the user, so don't redo it:

- **Overlap was checked before drafting.** The construct names each neighbour it
  excludes: `review-shifts-to-verification` (how a change is checked),
  `responsibility-without-means` (who answers), `the-vanishing-apprenticeship`
  (what individual learners acquire), `supervision-without-recovery` (felt
  authorship), plus code quality and revert rates. The user chose to draft it
  rather than wait for more evidence.
- **The thesis covers two directions on purpose:** knowledge lost, or knowledge
  moved deliberately into checks, tests and specifications. Which way teams go is
  the open question the phenomenon exists to track.

Still open for the person:

- **Ring.** The rationale argues for the rim: forerunner cases, plus one survey
  of 377 read as pressure rather than spread. It names gaining-traction as the
  alternative.
- **The rationale is written in the proposer's first person** ("I read it as
  pressure…"). The text is public once published, so rewrite it in the radar's
  voice whatever ring is chosen.
- **The evidence is thin, and the draft says so:**
  - Nothing measures team understanding directly. The strongest item is a
    self-reported survey (`2026-11-30-01`, sponsored by CodeRabbit).
  - Four of the six supports are single accounts from October to December 2026.
  - `2026-12-07-02` (Ramp) and `2026-11-16-02` (AWS) are also cited by other
    phenomena.
  - The Pragmatic Engineer survey line about "fewer engineers who still
    understand the codebase" was **deliberately not attached**: it is the signal
    writer's interpretation in `whyItMatters`, not a survey finding.
- **`potentialImpact: high`** sets blip size on the public page. Treat it as an
  editorial decision.
- **`developmentPaths`** are absent, as for every proposal. Add them here if wanted.

### 2. The seven `possibleReachChange` flags

Each was raised because new `supports` items added independent contexts. A flag
means the reach is worth another look, not that it should change. Current state:

| Phenomenon | Ring now | Contexts | Last reviewed | New items |
| --- | --- | --- | --- | --- |
| `responsibility-without-means` | early-manifestations | 4 → 6 | 2026-11-10 | 11-30-01, 12-07-02 |
| `review-shifts-to-verification` | gaining-traction | 14 → 18 | 2026-11-30 | 12-09-01, 11-30-01, 11-30-04, 11-30-02 (+ 11-30-03 counter) |
| `the-gain-shrinks-downstream` | field-level-shift | 14 → 16 | 2026-11-30 | 12-07-02, 11-30-01 |
| `supervision-without-recovery` | gaining-traction | 10 → 12 | 2026-11-30 | 11-30-02, 11-30-03 |
| `roles-blur-into-builders` | gaining-traction | 5 → 7 | 2026-11-30 | 12-09-02, 11-30-03 |
| `maintenance-at-scale` | gaining-traction | 3 → 4 | 2026-10-27 | 12-07-02 |
| `configuring-the-machine` | gaining-traction | 7 → 8 | 2026-11-09 | 12-09-01 |

Notes per item, about the evidence, not the verdict:

- **`responsibility-without-means`** is the only one where an inward move is
  really in question. Its rationale says *"Nothing yet shows employers, vendors or
  projects across the field adopting this arrangement as a common model."* The
  new LeadDev survey (377 respondents) asks who answers when agents write, review
  and merge: 48% name the requester, and only 14% have defined review standards.
  Decide whether that is the field adopting a model or a broad sign of the same
  pressure.
- **`review-shifts-to-verification`** has `contested: false`, set by a person, so
  derive did not flag the new counter item (HoneyBook dropped human review
  without checks in its place, the codebase got worse, and the team moved to
  bring review back). The proposer's suggestion in the attachments report argues
  it is not yet a substantive dispute. That call is yours. The same survey also
  cuts both ways: 47% let agents review agent code, while 82% still read most AI
  code by hand.
- **`the-gain-shrinks-downstream`** is already at the centre and can't move
  further in. Confirming it only clears the flag.
- **`maintenance-at-scale`**: the new Ramp item does not state any volume.
- **Ramp twice.** `2026-12-07-02` and `2026-12-09-02` come from the same
  company. They sit on different phenomena, so nothing double-counts today. Watch
  for it in later runs.

## What will bite you

- **Do not write `reachReviewedAt` without a person's answer.** That date is the
  only record that a human judged reach (see the prompt).
- **Run `npm run radar:derive` after the review.** It clears the flags you
  resolved. Each decision also goes into `data/_radar-reach-log.jsonl`, as in
  earlier reviews.
- **`radar:accept` refuses** `knowledge-leaves-the-team` until it has
  `reachReviewedAt`, `construct` and `potentialImpact`. It only **warns**, and
  does not refuse, when `reachReviewedAt` predates `latestEvidenceDate`
  (2026-12-01 for the new draft).
- **Suggestions are human-owned**, and no script acts on them. The 25 November
  proposal (`data/_radar-proposal.2026-11-25.json`) also raised one about widening
  the `roles-blur-into-builders` thesis and one about the `evals-become-the-spec`
  construct. This note has not checked whether either was handled. Look at the
  current files before raising them again.
- **The untracked files** `data/_claim-run-prompt-feedback.configuring-the-machine.2026-10-27.md`,
  `data/events/` and `docs/events-watch-prompt.md` belong to other strands.
  Leave them out of the reach-review commit.
