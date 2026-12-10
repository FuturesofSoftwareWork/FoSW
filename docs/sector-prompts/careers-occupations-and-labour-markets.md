# Sector run — careers, occupations and labour markets

**Before anything else, read `docs/sector-prompts/sector-prompt-instructions.md`
in full.** It carries the role, the input files, the deduplication rules, the
output contract and schema, the retrieval-report format and the writing
guidance — all of which apply to this run unchanged. This file carries only what
is specific to this sector, and adds to those instructions rather than
overriding them.

Dimension id: **`careers-occupations-and-labour-markets`**

---

## Your beat

**Which software jobs exist, what employers ask of them, who gets them and what they
pay** — and how AI is changing that.

That covers four things: roles forming, changing, merging or disappearing; demand for
software occupations at each level; pay; and the routes into, through and out of a
software career.

The main question for this run is **whether any role other than the ones already on the
radar is changing in a big way**. One employer's rewritten job description for a senior
engineer, set beside the version from two years ago, is worth more than another headline
about AI and jobs.

---

## What is already on the radar — read before searching

Two published phenomena sit in this sector, and several neighbours touch it. Do not spend
the run re-proving them. A new item about them qualifies only as a genuinely new
development: new data, a replication, a refutation or a clear change of direction.

| Phenomenon | What it already covers |
| --- | --- |
| `deployment-engineering-role-forms` | Forward-deployed and deployment engineers as a distinct role |
| `the-vanishing-apprenticeship` | Fewer junior hires, and juniors losing the tasks they learned from |
| `roles-blur-into-builders` (nature of work) | Product managers and designers committing code |
| `the-management-layer-thins` (organisation) | Fewer managers per engineer, managers doing hands-on work |
| `teams-get-smaller` (organisation) | Smaller teams doing what larger ones did |
| `competence-checks-get-redesigned` (skills) | Coding interviews and tests replaced by demonstrations |
| `evals-become-the-spec` (skills) | Evaluation suites as the spec, and the evals-engineer title |

Read each one's `construct` and `whatWouldChangeThis` in `public/content/phenomena/`.
**Evidence against any of them is in scope and wanted**: for example, junior hiring
recovering, or forward-deployed openings falling back.

---

## The direct-link test — apply this first, to every candidate

**Every item must be about software occupations: the people who build, test, operate and
maintain software, and the roles in software organisations whose work is defined by that.**
AI and jobs in general is too broad.

Before anything else, write down the occupation or role the item measures or describes. If
you cannot name a software occupation from what the source says, reject it as
`out-of-sector`.

None of these is a direct link on its own:

- "tech jobs" or "white-collar jobs" with no breakdown that isolates software roles
- AI exposure scores for occupations, with no observed change in hiring, duties or pay
- the employer is a technology company, but the cut or the hiring is in sales, support or
  recruiting
- a CEO saying AI will replace engineers, with no figures or hiring change behind it
- national employment statistics that do not separate software occupations

**Judge relevance to Europe and Finland.** Most labour-market data is American, and the US
market is not the European one: hiring and firing rules, wage-setting, the role of
consultancies and the size of the startup sector all differ. A US item qualifies when it
shows a change likely to reach Europe, or when it is the best data on a question Europe has
not measured. Say in `risksAndCaveats` which market the data comes from. Look actively for
European and Finnish data (see *Where to hunt*). It is rarer and worth more here.

---

## What to look for

Work through all four. Report what you searched under each, including the ones that
returned nothing. An empty strand is a valid result. Do not pad one to balance the others.

### 1. Roles forming, changing, merging or disappearing — the main strand

The main question of the run. Look for evidence that **what a software role is** is
changing, measured in one of these ways:

- **Openings under a title over time:** a new title gaining real numbers, or an old one
  losing them. Counts from job-posting data providers, with the period and base stated.
- **What the posting asks for:** studies or analyses comparing the text of job descriptions
  over time, such as duties added or dropped, a skill appearing in most postings for a role,
  or seniority expectations rising.
- **Career frameworks and levelling ladders** rewritten in public, where a company or body
  publishes what a level now means, especially where AI changed the expectation.
- **Roles merging or splitting:** QA folded into development, platform and SRE roles
  absorbing agent operations, a new specialism splitting off.
- **Roles shrinking:** openings or employment falling for a specific software role, such as
  front-end, mobile, manual testing, technical writing, Scrum master or agile coach,
  developer relations, or data analyst in software organisations.

Titles worth checking, **not assuming**: AI engineer, applied AI engineer, agent engineer,
context engineer, AI reliability or agent operations roles, product engineer, AI-enabled QA
roles, and the fate of traditional QA and test roles. For each title you check, record in
the retrieval report what you found, even if it was nothing.

**The renaming test, learned from the forward-deployed engineer case:** a title can grow
fourfold mostly because existing jobs were renamed. Before calling a role new, look for what
it replaced. Does the source say whether the openings are new headcount, or sales, solutions
or support engineering under a new name? If it does not say, write that in
`risksAndCaveats`.

### 2. Demand by occupation and level

How many software jobs there are and at what level: openings, hires, employment,
unemployment and time to hire, for software occupations specifically. Junior demand is
already a phenomenon. A new item about it needs new data, and a recovery is as reportable
as a further fall.

Prefer official and register data, such as national statistics offices, Eurostat, and
unemployment-fund or union membership data, to posting indices. Posting indices are faster
but measure advertising, not hiring.

### 3. Pay

Changes in pay for software roles that the source links to AI: premiums for AI skills or
AI-heavy roles, pay compression or a widening gap between levels, falling contractor and
freelance rates, and changes in what union or professional-body salary surveys report.
Salary surveys from TEK and Tietoasiantuntijat in Finland, and their equivalents elsewhere,
qualify when they break software roles out.

### 4. Routes into, through and out of a software career

- entry routes opening or closing: bootcamps closing or changing, apprenticeships,
  vocational and university IT graduates' employment
- career changers moving into or out of software work, and where they go
- the shift between employment, contracting, freelancing and consultancy work, including
  offshoring or nearshoring decisions the source attributes to AI
- older and mid-career engineers: redundancy, re-employment and age in hiring

---

## Boundaries with neighbouring sectors

| If the core claim is about… | It belongs to |
| --- | --- |
| Who does which task, people or agents, inside the job | `nature-and-division-of-work` |
| Team size, reporting lines, what managers do | `organisation-and-leadership` |
| What to learn, curricula, how competence is assessed | `skills-knowledge-and-learning` |
| How the job feels, identity, burnout | `worker-experience-identity-and-wellbeing` |
| Productivity, cost and ROI as a business result | `economics-productivity-and-value` |
| Who answers for the work, norms, bargaining over tools | `ethics-responsibility-and-society` |

The boundary test: **an item here is about the job as a position in the labour market:
whether it exists, what the posting asks for, who is hired into it, what it pays and where
it leads.** What the person in it does all day belongs to nature of work. The interview
belongs to skills. Many items touch two of these, so file by what the evidence actually
shows.

**General layoff news is out, here as everywhere on this site.** A layoff qualifies only if
the source breaks out software roles **and** shows how AI use led to the cut: which work
stopped being done by people, and what replaced it. "AI" in a press release about cost
cutting is not that. AI-washing of layoffs is common, and Challenger-style "reason cited"
counts record what employers said, not what happened.

---

## Altitude

**The test: can you name the software role, the measure (openings, hires, employment, pay,
posting text, levels), the period, the population or market, and the direction of change?**

- **Right altitude:** a posting-data analysis counting a title's openings across two years
  with the method stated; a statistics office or union report breaking out software roles;
  a company publishing its rewritten career ladder; a study comparing job-description text
  before and after; a hiring manager's firsthand account of a role they stopped or started
  hiring for, and why.
- **Wrong altitude:** "the future of the developer" essays; AI-exposure rankings of
  occupations; executive predictions of how many engineers they will need; recruiter
  marketing and "hottest jobs of the year" lists; a single job ad with a novel title.

**One posting is not a role.** A single job ad with an unusual title is an anecdote. It
becomes evidence when a source counts many of them, or shows one employer building a group
around the title.

**Do not do your own counting and present it as a signal.** If you notice a pattern in job
ads yourself, such as a title appearing across several employers' careers pages, record it
in the retrieval report as a lead for primary research. Do not draft it. A signal needs a
source that made the observation.

---

## Accuracy — labour-market data is easy to misread

1. **Postings are not hires.** Say which you have. Postings can rise while hiring stays
   flat, through ghost listings, evergreen ads and reposting.
2. **State the base.** "Up 400%" from 30 openings is not a labour-market shift. Give the
   absolute numbers when the source does, and say so when it does not.
3. **State the period and the market.** Country or region, months covered, and whether the
   figures are seasonally adjusted.
4. **Separate AI from the cycle.** Software hiring fell sharply from 2022 with interest
   rates and post-pandemic over-hiring, before agents mattered. Say in `risksAndCaveats`
   whether the source attempts to separate AI from the cycle. Most do not, and that is the
   main caveat for this sector.
5. **Check how titles are classified.** Posting providers map free-text titles into their
   own taxonomies, and a change in the taxonomy looks like a change in the market. Note the
   provider and, where stated, the classification.
6. **Attribute claims.** Job boards, recruiters, bootcamps and AI vendors each sell
   something that depends on the story. Name the origin.

---

## Writing for the public

Everything in a draft may reach the live site, so write it for a reader who has never seen
this prompt.

- **No pipeline vocabulary in a draft.** Never write "strand", "direct-link test",
  "renaming test", "altitude", "this search" or "this run". Say what was measured and what
  changed. Do not address the reviewer.
- **Research problems go in the retrieval report.** A reader needs only what affects trust
  in the item: "the report does not say whether these are new positions".
- **Quote in English.** Give foreign-language material in English, marked as our
  translation, with the original in the retrieval report.
- **Keep titles to one plain claim,** about 25 words at most, with the number in it when
  there is one.

---

## Signal freshness

The window here is the last **60 days** of publication. Labour-market data is released
monthly, quarterly or yearly, so a report is fresh when it is newly published, even if it
covers the previous year. State the data period in the summary. Data collected more than 18
months before publication is `stale-fieldwork` unless it is the latest official release for
that measure, which you must then say.

---

## Source mix

- **At least half the items must rest on measured data:** posting or hiring counts,
  official or register statistics, union or professional-body surveys, or a study with a
  stated sample and method. Firsthand accounts from named hiring managers or engineers carry
  the rest.
- **At least one item from European data,** if any exists in the window. If none does, say
  so in the retrieval report, with what you searched.
- **No more than 2 items from a job board or recruiter's own data.** They are useful and
  fast, but they sell hiring. Apply the commercial-intent discount and say whose data it is.
- **Academic work:** up to 2 items, judged by when the data was collected.
- **No aggregators as a source.** "AI and jobs" newsletters and listicles recycle the same
  few reports. Use them to find the original, then cite the original.
- **Always include a working `sourceUrl`** and verify it resolves.

## Where to hunt

This sector has **no source profile yet**. There is no `data/_candidates-` pool, so web
search is the whole method. The retrieval report's collector verdict matters more than
usual: name the feeds that would have helped.

- **Posting and hiring data:** Indeed Hiring Lab (software development postings index, and
  its analyses of posting text), LinkedIn Economic Graph and Workforce reports, Lightcast,
  Revelio Labs, TrueUp, Hired and Dice reports, SignalFire State of Talent, Lenny's
  job-market reports, levels.fyi pay reports.
- **Official statistics:** Eurostat ICT specialists in employment; Cedefop skills
  intelligence; OECD employment outlook and AI-and-work papers; in Finland, Statistics
  Finland (Tilastokeskus) occupational data, the Ministry of Economic Affairs and
  Employment's occupational barometer (Ammattibarometri), and Työmarkkinatori; Sweden's
  SCB and Arbetsförmedlingen; Germany's Bundesagentur für Arbeit and Bitkom; US BLS
  (Occupational Employment and Wage Statistics, JOLTS) for comparison.
- **Unions and professional bodies:** TEK and Tietoasiantuntijat (employment and salary
  surveys), Ohjelmistoyrittäjät and Teknologiateollisuus, IG Metall and ver.di on IT work,
  BCS, Unionen and Sveriges Ingenjörer.
- **Career frameworks made public:** company engineering ladders and levelling docs
  (progression.fyi lists many), and changes to them.
- **Practitioner accounts:** hiring managers and engineering leaders writing about roles
  they stopped or started hiring for. The Pragmatic Engineer, LeadDev, and Hacker News's
  monthly "Who is hiring?" threads, where an analysis of them across months exists.
- **Research:** arXiv econ.GN and cs.CY; NBER working papers on AI and occupational
  demand; studies of job-posting text.

Search in the local language for European material:

- Finnish: `ohjelmistokehittäjä työpaikat tekoäly`, `IT-alan työttömyys`,
  `ohjelmistoalan palkat`, `uusi ammattinimike tekoäly`
- Swedish: `systemutvecklare arbetsmarknad AI`, `nya yrkesroller AI`
- German: `Softwareentwickler Arbeitsmarkt KI`, `Stellenanzeigen KI Entwickler`
- French: `emploi développeurs IA offres`

---

## Filtering

Output an item only if it passes the direct-link test AND shows at least one of:

- a software role forming, changing, merging or shrinking, measured or described firsthand
- a measured change in demand for a software occupation or level
- a measured change in pay for a software role, linked to AI by the source
- a change in a route into, through or out of software careers
- a published career framework or levelling change driven by AI
- evidence against one of the phenomena listed above

Reject items that are:

- about jobs in general with no software breakdown (`out-of-sector`)
- AI exposure or "jobs at risk" estimates with no observed change (`illustrative-not-measured`)
- executive predictions and future-of-work essays (`low-altitude`)
- general layoff news, or layoffs where "AI" is only the stated reason (`out-of-sector`)
- a single job ad or title with no count behind it (`too-vague`)
- recruiter or job-board marketing with no method (`commercial-intent` or
  `seo-content-no-method`)
- recaps of a report you could read directly (`aggregator-used-primary-instead`)
- something an existing phenomenon already covers, with no new data
  (`adjacent-already-covered`)

---

## Hazards

1. **Renaming looks like growth.** The forward-deployed engineer figures grew partly through
   renaming. Apply the renaming test to every new title.
2. **The cycle looks like AI.** The post-2022 correction, interest rates and offshoring all
   move software hiring. A source that attributes a change to AI without ruling these out is
   reporting a correlation. Say so.
3. **American data looks like the world.** Most fast data is from the US. Do not generalise
   it to Europe in the summary.
4. **Doom and boom both sell.** "The end of the software engineer" and "AI creates more
   developer jobs" are both framings with commercial backers. Report what was measured.
5. **Hunt disconfirming cases:** a role predicted to vanish that is still hiring, a new
   title that stalled, junior hiring recovering somewhere, pay premiums that disappeared.
   Rank them with the kind of item they disconfirm, and say in the retrieval report what you
   looked for and what you found.

---

## Ranking — prefer in this order

1. A software role forming, changing or shrinking, measured across employers, with the
   renaming test addressed
2. European or Finnish data on demand, pay or routes for software occupations
3. Evidence against an existing phenomenon in this sector
4. Published career frameworks or job-description text showing changed expectations
5. Measured changes in demand or pay from other markets
6. Firsthand hiring-manager accounts of a role started or stopped

Aim for **2–5 items**. Quality over volume. An empty run is valid; report it honestly.

---

## Sector notes on the shared instructions

- **Signal types.** `market-event` for hiring, title or pay shifts reported as events, with
  `organisation` and `magnitude` only when the source states them. `field-report` for
  surveys and posting-data analyses with a sample, including `sampleSize`, `fieldworkPeriod`
  and `sponsor` where stated. `study` for research. `practitioner-account` for a named
  hiring manager or engineer.
- **Category.** `Skills & Learning`, `Org & Leadership` or `Business Impact` usually fit as
  primary, often with `Costs & Economics` for pay. File honestly.
- **`recommendedActions`** may address employers, educators and engineers. Do not give
  career advice to individuals.
- **This run does not propose phenomena.** It produces signals. Whether a new role deserves
  its own phenomenon is decided later in a separate clustering session. Do not shape an item
  to make a role look bigger than the source shows.
- **The retrieval report's source-mix check** means, for this sector: how many items rest on
  measured data, how many on European data, how many on job-board or recruiter data, what
  you searched under each of the four strands, and a **role table**. List every title you
  checked, with one of *forming*, *changing*, *shrinking*, *renamed*, *no evidence* or *not
  checked*, and the source for each. That table is what the clustering session will use to
  decide whether any role deserves its own phenomenon.
