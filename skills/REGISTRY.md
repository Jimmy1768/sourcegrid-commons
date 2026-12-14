# Skill registry — the commons' index of every Skill, built or not

The commons' index of every Skill that should exist, organized by family,
as `recipes/REGISTRY.md` is for Recipes — the Director's decision of
2026-10-17: organize a complete registry first, build on need. Its reach is
his, 2026-10-23: *"there are 98 profession categories and 867 blueprints
planned, to be built, by another blueprint, called Foundry. i aim to cover
all of these jobs."* A source is judged once against this registry, never
once per Blueprint. Nothing here is built by being listed: a Skill is built
in the Workshop, as a Mandate on the commons, on his word or when a
Blueprint being built needs it, never by a Control session (his rule,
2026-10-23). This file was
drafted by Workspace Strategy on his "write the registry frame" and entered
here by Commons Planning.

## What the registry is

- **One row per Skill that should exist**, built or not. A Skill is how a
  role does its work, told to a model, in the industry's SKILL.md form; its
  judgment is kept and its process left to the harness.
- **The families are SOC 2018's**, not invented (R26): 23 major groups, 98
  minor groups, as the Bureau of Labor Statistics writes them (Observed,
  bls.gov/soc/2018/major_groups.htm, 2026-10-23). One family stands above
  them: **general**, the Skills every Delegate uses whatever the occupation.
  A Blueprint built for an occupation gets the general rows and its minor
  group's rows.
- **Role** is the kernel's: aide, builder, reviewer, scribe, triager. A row's
  role says which folder it lives in, `skills/<role>/<name>/`.
- **Status** is `built` (in the commons today), `draft` (adapted, not
  entered) or `—` (none).
- **Source** names where it is taken from: open source first, with its
  licence in `THIRD_PARTY_NOTICES.md`. The Skill's own frontmatter records
  the source commit and paths; the registry only points.
- **A row enters on the Director's word**, 2026-10-23: "i can build what i want, this is my repo."
  Behaviour that composes from existing Skills gets no new row.
- **A row is built on his word, or when a Blueprint being built needs it**,
  never only because the row exists.

## Kernel consequence, for OperatorKit

A note, so that the first family outside software does not meet it
unprepared; the decision is not the commons'. The layout
`skills/<role>/<name>` has no family level, and the kernel tells each role
its whole index at every request. With 98 families the index is cut by the
Blueprint's occupation, which its Domain Map carries. Where the family is
recorded — a folder level, a frontmatter field, or this registry read by the
kernel — is infra with one answer, not the Director's; the kernel's side is
OperatorKit's, the commons' side a Workshop build. Settle it before the
first non-software family is built.

## general — every Delegate, whatever the occupation

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| interview | aide | built | mattpocock/skills grilling + grill-me (b0618bc); alirezarezvani/claude-skills engineering/grill-me/skills/grill-me; alirezarezvani/claude-skills engineering/grill-with-docs/skills/grill-with-docs | questioning a plan until both sides understand it the same way |
| spec | aide | built | mattpocock/skills to-spec (b0618bc) | writing agreed work down as a spec |
| domain-modeling | aide | — | mattpocock/skills domain-modeling | one meaning per term, challenged as it is used — the problem DDP names |
| to-questionnaire | aide | — | mattpocock/skills to-questionnaire | a decision the agent cannot make, turned into questions for the right person |
| wait-what | aide | — | mattpocock/skills wait-what | a message that did not land, re-pitched in plain words |
| handoff | scribe | — | mattpocock/skills handoff; alirezarezvani/claude-skills productivity/handoff/skills/session-handoff; alirezarezvani/claude-skills engineering/handoff/skills/handoff | what another agent continues from; check overlap with HAL before adapting |
| research | researcher (later) | — | mattpocock/skills research | cited answers from primary sources; with the Researcher role and web reads, last in the queue |
| experiment | builder | — | karpathy/autoresearch (MIT; the loop and program.md) | measure first, change one thing, measure again with a check the builder may not edit, keep only what improved, record each failed try, prefer the simpler change when results tie, never weaken the check to get a pass |
| docx | builder | — | anthropics/skills skills/docx | makes, reads and edits Word documents and templates: headings, tables of contents, page numbers, tracked changes and comments |
| pdf | builder | — | anthropics/skills skills/pdf | makes, merges, splits, fills and stamps PDFs, and pulls out their text, tables and images; a PDF a role reads goes through the pdftotext tool |
| pptx | builder | — | anthropics/skills skills/pptx | makes, reads and edits slide decks and their templates, layouts and speaker notes |
| xlsx | builder | — | anthropics/skills skills/xlsx | makes, reads and fixes spreadsheets and CSV files: formulas, formatting, charts and cleaned data, with every formula recalculated and checked |
| discernment-nudge | aide | — | anthropics/skills skills/discernment-nudge | after an answer the person may act on, names what they should check before relying on it |
| digest | scribe | — | anthropics/knowledge-work-plugins enterprise-search/skills/digest | a daily or weekly digest of what happened across the sources a person has, so a return from time away starts with the picture |
| knowledge-synthesis | aide | — | anthropics/knowledge-work-plugins enterprise-search/skills/knowledge-synthesis; alirezarezvani/claude-skills product-team/research-summarizer/skills/research-summarizer | results from several sources combined into one answer, with where each part came from and how far to trust it |
| search | aide | — | anthropics/knowledge-work-plugins enterprise-search/skills/search | finding the document, decision or conversation where a thing was said, across the sources a person has |
| memory-management | aide | — | anthropics/knowledge-work-plugins productivity/skills/memory-management | a workplace's shorthand and vocabulary held, so a request is read the way a colleague would read it |
| andreessen | aide | — | alirezarezvani/claude-skills productivity/andreessen/skills/andreessen | gives a blunt market-first verdict on an idea, leading with the strongest objection |
| capture | aide | — | alirezarezvani/claude-skills productivity/capture/skills/capture | sorts a messy dump of ideas, tasks and plans into what each of them is |
| deep-work | aide | — | alirezarezvani/claude-skills productivity/deep-work/skills/deep-work | plans a focus day, time-blocks it and keeps the record of what was protected |
| monetize | aide | — | alirezarezvani/claude-skills productivity/monetize | prices what a person's own experience is worth and how to earn from it |
| reflect | reviewer | — | alirezarezvani/claude-skills productivity/reflect/skills/reflect | steps back from the detail to check the direction, the assumptions and the bias |
| swedish-mentor | aide | — | alirezarezvani/claude-skills productivity/swedish-mentor | builds a Swedish learning path matched to a learner's level and listening to suit |
| behuman | aide | — | alirezarezvani/claude-skills engineering/behuman/skills/behuman | answers like a person, direct and warm, without lists or hedging |
| caveman | aide | — | alirezarezvani/claude-skills engineering/caveman/skills/caveman | drops filler and articles for the same meaning in far fewer words |
| markdown-html-design-system | builder | — | alirezarezvani/claude-skills markdown-html/skills/design-system | brand settings for markdown-to-HTML pages: colours, fonts, style and contents |
| md-document | builder | — | alirezarezvani/claude-skills markdown-html/skills/md-document | a long markdown document turned into one HTML page with contents, search and code copy |
| md-review | builder | — | alirezarezvani/claude-skills markdown-html/skills/md-review | a markdown code review turned into a two-column HTML page |
| md-slides | builder | — | alirezarezvani/claude-skills markdown-html/skills/md-slides | a markdown file turned into a single-file HTML slide deck with presenter notes |
| humanizer | builder | — | blader/humanizer . | Takes the signs of machine writing out of a text without changing what it says. |

Experiment is general because the loop holds wherever success can be
measured: a slow page, an email's open rate, a quiz's pass rate. It is told
to the builder on a Mandate whose spec names a measurable target and a
check that can be run again and again, not on every build.

Note: grill-with-docs (interview that builds the domain model as it goes)
is a composition of interview and domain-modeling; no row, by the rule
above.

## 11-0000 Management Occupations

### 11-1000 Top Executives

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| agent-hierarchy | builder | — | cbrock84/headcount plugins/executive/skills/agent-hierarchy | splits a repo's agents by write surface and pairs each producer with a checker |
| ai-research-analyst | aide | — | cbrock84/headcount plugins/executive/skills/ai-research-analyst | cited executive research on markets, competitors and trends |
| business-growth-consultant | aide | — | cbrock84/headcount plugins/executive/skills/business-growth-consultant | finds the one constraint holding growth and the best moves against it |
| ceo-advisor | aide | — | cbrock84/headcount plugins/executive/skills/ceo-advisor; alirezarezvani/claude-skills c-level-advisor/skills/ceo-advisor | stresses a decision against its assumptions and the case against it |
| chief-executive | aide | — | cbrock84/headcount plugins/executive/skills/chief-executive | sets direction and makes the calls no one else can |
| fundraising-and-investor-relations | builder | — | cbrock84/headcount plugins/executive/skills/fundraising-and-investor-relations | raises capital and keeps investors informed afterward |
| saas-idea-validator | reviewer | — | cbrock84/headcount plugins/executive/skills/saas-idea-validator | checks a software idea against problem, market and economics and gives a verdict |
| arquiteto-de-empresa | aide | — | alirezarezvani/claude-skills c-level-advisor/arquiteto-de-empresa/skills/arquiteto-de-empresa | writes a whole company down as version-controlled documents an agent can read |
| chief-ai-officer-advisor | aide | — | alirezarezvani/claude-skills c-level-advisor/chief-ai-officer-advisor/skills/chief-ai-officer-advisor | weighs AI build, buy or fine-tune, and the rules that now apply to it |
| board-deck-builder | builder | — | alirezarezvani/claude-skills c-level-advisor/skills/board-deck-builder | builds the board or investor deck from every executive's view |
| strategy-brief | scribe | — | alirezarezvani/claude-skills c-level-agents/skills/brief | frames a strategic question as one page: options, assumptions, what success is |
| boardroom | builder | — | alirezarezvani/claude-skills c-level-agents/skills/boardroom | runs a structured deliberation across the executives and writes the memo |
| challenge | reviewer | — | alirezarezvani/claude-skills c-level-advisor/executive-mentor/skills/challenge | assumes a plan failed and works back to what broke it |
| company-os | builder | — | alirezarezvani/claude-skills c-level-advisor/skills/company-os | sets how the company runs: its operating system, scorecard and meeting rhythm |
| cs-onboard | builder | — | alirezarezvani/claude-skills c-level-advisor/skills/cs-onboard | interviews the founder and writes the company context the advisors work from |
| decision-logger | scribe | — | alirezarezvani/claude-skills c-level-advisor/skills/decision-logger | keeps decisions and their follow-ups apart from the talk around them |
| execute | builder | — | alirezarezvani/claude-skills c-level-agents/skills/execute | turns an approved decision into a 90-day plan with owners and milestones |
| founder-coach | aide | — | alirezarezvani/claude-skills c-level-advisor/skills/founder-coach | works the founder's own bottleneck: delegating, energy, the move to running the company |
| freeze | reviewer | — | alirezarezvani/claude-skills c-level-agents/skills/freeze | holds an irreversible decision under a cooling-off period |
| hard-call | aide | — | alirezarezvani/claude-skills c-level-advisor/executive-mentor/skills/hard-call | works a decision where every option costs something |
| internal-narrative | scribe | — | alirezarezvani/claude-skills c-level-advisor/skills/internal-narrative | keeps one company story across every audience and flags where it drifts |
| intl-expansion | aide | — | alirezarezvani/claude-skills c-level-advisor/skills/intl-expansion | picks a country, an entry mode and the local rules for going there |
| ma-playbook | aide | — | alirezarezvani/claude-skills c-level-advisor/skills/ma-playbook | runs a purchase or a sale from diligence through to integration |
| org-health-diagnostic | reviewer | — | alirezarezvani/claude-skills c-level-advisor/skills/org-health-diagnostic | scores the whole company's health before a board review |
| postmortem | reviewer | — | alirezarezvani/claude-skills c-level-advisor/executive-mentor/skills/postmortem | traces a failed launch, quarter or hire to its cause, blamelessly, and records the change |
| strategic-alignment | reviewer | — | alirezarezvani/claude-skills c-level-advisor/skills/strategic-alignment | finds where goals are orphaned and teams pull apart |
| stress-test | reviewer | — | alirezarezvani/claude-skills c-level-advisor/executive-mentor/skills/stress-test | tests a plan's untested assumptions before it is bet on |
| vpe-advisor | aide | — | alirezarezvani/claude-skills c-level-advisor/skills/vpe-advisor | engineering leadership: delivery speed, hiring order and team shape |

### 11-2000 Advertising, Marketing, Promotions, Public Relations, and Sales Managers

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| behavioral-marketing | aide | — | cbrock84/headcount plugins/marketing/skills/behavioral-marketing | uses how people actually choose to sharpen marketing decisions |
| brand-voice | builder | — | cbrock84/headcount plugins/marketing/skills/brand-voice; anthropics/knowledge-work-plugins marketing/skills/brand-review; anthropics/knowledge-work-plugins partner-built/brand-voice/skills/brand-voice-enforcement | captures how a person or brand writes as reusable voice rules |
| chief-content-officer | aide | — | cbrock84/headcount plugins/marketing/skills/chief-content-officer | runs content production, calendar and reuse from one place |
| chief-marketing-officer | aide | — | cbrock84/headcount plugins/marketing/skills/chief-marketing-officer; alirezarezvani/claude-skills c-level-advisor/skills/cmo-advisor | owns brand, demand, content and communications |
| content-strategy | aide | — | cbrock84/headcount plugins/marketing/skills/content-strategy; anthropics/knowledge-work-plugins small-business/skills/content-strategy; alirezarezvani/claude-skills marketing-skill/skills/content-strategy; coreyhaines31/marketingskills skills/content-strategy | decides what content to make and ties it to a business outcome |
| customer-research | aide | — | cbrock84/headcount plugins/marketing/skills/customer-research; anthropics/knowledge-work-plugins customer-support/skills/customer-research; alirezarezvani/claude-skills product-team/skills/ux-researcher-designer; coreyhaines31/marketingskills skills/customer-research | plans and reads interviews and surveys into findings |
| events-and-field-marketing | builder | — | cbrock84/headcount plugins/marketing/skills/events-and-field-marketing; alirezarezvani/claude-skills marketing-skill/skills/webinar-marketing; coreyhaines31/marketingskills skills/events | runs conferences and field programs that produce pipeline |
| marketing-campaign-planner | builder | — | cbrock84/headcount plugins/marketing/skills/marketing-campaign-planner; anthropics/knowledge-work-plugins marketing/skills/campaign-plan | designs a multi-channel launch around one story |
| marketing-copywriting | builder | — | cbrock84/headcount plugins/marketing/skills/marketing-copywriting; anthropics/knowledge-work-plugins marketing/skills/content-creation; alirezarezvani/claude-skills marketing-skill/skills/copywriting; coreyhaines31/marketingskills skills/copywriting | writes copy for any marketing surface and sharpens existing copy |
| marketing-planning | aide | — | cbrock84/headcount plugins/marketing/skills/marketing-planning; coreyhaines31/marketingskills skills/marketing-plan | builds the plan of record with channel mix, budget and measures |
| newsletter-writer | builder | — | cbrock84/headcount plugins/marketing/skills/newsletter-writer | writes emails and newsletters people open and act on |
| partnership-marketing | builder | — | cbrock84/headcount plugins/marketing/skills/partnership-marketing | grows reach through co-marketing and creators |
| positioning-and-messaging | builder | — | cbrock84/headcount plugins/marketing/skills/positioning-and-messaging; alirezarezvani/claude-skills marketing-skill/skills/marketing-strategy-pmm | sets what a product is and turns it into shared wording |
| product-launch | builder | — | cbrock84/headcount plugins/marketing/skills/product-launch; coreyhaines31/marketingskills skills/launch | takes a finished thing to market in steps matched to its worth |
| public-relations | builder | — | cbrock84/headcount plugins/marketing/skills/public-relations; coreyhaines31/marketingskills skills/public-relations | plans press outreach and crisis response |
| social-post-craft | builder | — | cbrock84/headcount plugins/marketing/skills/social-post-craft; alirezarezvani/claude-skills marketing-skill/skills/social-content; coreyhaines31/marketingskills skills/social | writes and checks social posts end to end |
| video-content | builder | — | cbrock84/headcount plugins/marketing/skills/video-content; alirezarezvani/claude-skills marketing-skill/video-content-strategist/skills/video-content-strategist; coreyhaines31/marketingskills skills/video | plans and scripts video and designs its packaging |
| visual-content | builder | — | cbrock84/headcount plugins/marketing/skills/visual-content; coreyhaines31/marketingskills skills/image | designs carousels, infographics and social imagery |
| youtube-producer | builder | — | cbrock84/headcount plugins/marketing/skills/youtube-producer; alirezarezvani/claude-skills marketing-skill/skills/youtube-full | picks, packages and scripts long-form video for growth |
| account-based-marketing | builder | — | cbrock84/headcount plugins/demand-generation/skills/account-based-marketing | puts sales effort on a named account list with fitting economics |
| ai-search-optimization | builder | — | cbrock84/headcount plugins/demand-generation/skills/ai-search-optimization; zubair-trabzada/geo-seo-claude geo; alirezarezvani/claude-skills marketing-skill/skills/aeo; coreyhaines31/marketingskills skills/ai-seo | makes a brand findable and cited accurately by AI answers |
| app-store-optimization | builder | — | cbrock84/headcount plugins/demand-generation/skills/app-store-optimization; alirezarezvani/claude-skills marketing-skill/skills/app-store-optimization; coreyhaines31/marketingskills skills/aso | improves store visibility and conversion through metadata and assets |
| experimentation | builder | — | cbrock84/headcount plugins/demand-generation/skills/experimentation | designs honest A/B tests with sample size and duration |
| landing-page-cro-expert | builder | — | cbrock84/headcount plugins/demand-generation/skills/landing-page-cro-expert; alirezarezvani/claude-skills marketing-skill/skills/page-cro; coreyhaines31/marketingskills skills/cro | finds why a page does not convert and rewrites it |
| lead-capture | builder | — | cbrock84/headcount plugins/demand-generation/skills/lead-capture | turns anonymous traffic into known contacts through offers |
| lifecycle-messaging | builder | — | cbrock84/headcount plugins/demand-generation/skills/lifecycle-messaging; anthropics/knowledge-work-plugins marketing/skills/email-sequence; coreyhaines31/marketingskills skills/emails | designs automated email and SMS by where a person is in the journey |
| listing-distribution | builder | — | cbrock84/headcount plugins/demand-generation/skills/listing-distribution; coreyhaines31/marketingskills skills/directory-submissions | gets a product listed where buyers and crawlers look |
| marketing-analytics | builder | — | cbrock84/headcount plugins/demand-generation/skills/marketing-analytics; anthropics/knowledge-work-plugins marketing/skills/performance-report; coreyhaines31/marketingskills skills/analytics | sets up tracking and attribution that shows what marketing did |
| paid-advertising | builder | — | cbrock84/headcount plugins/demand-generation/skills/paid-advertising | plans and runs paid ads across search, social and display |
| programmatic-seo | builder | — | cbrock84/headcount plugins/demand-generation/skills/programmatic-seo; alirezarezvani/claude-skills marketing-skill/skills/programmatic-seo; coreyhaines31/marketingskills skills/programmatic-seo | builds many search-targeted pages from templates and data |
| seo-strategy | aide | — | cbrock84/headcount plugins/demand-generation/skills/seo-strategy | audits and improves organic search across site and content |
| ab-test-setup | builder | — | sickn33/agentic-awesome-skills growth/ab-test-setup; alirezarezvani/claude-skills product-team/skills/experiment-designer; alirezarezvani/claude-skills marketing-skill/skills/ab-test-setup | sets up an A/B test with one change, a measure and a pass check |
| ad-campaign-analyzer | reviewer | — | sickn33/agentic-awesome-skills marketing/ad-campaign-analyzer; alirezarezvani/claude-skills marketing-skill/skills/campaign-analytics | reads a paid campaign's numbers and names what to change |
| awareness-stage-mapper | aide | — | sickn33/agentic-awesome-skills marketing/awareness-stage-mapper | maps buyers by awareness stage and picks the next message |
| brand-perception-psychologist | aide | — | sickn33/agentic-awesome-skills marketing/brand-perception-psychologist | reads how people see a brand and finds the gaps |
| churn-prevention | aide | — | sickn33/agentic-awesome-skills growth/churn-prevention; alirezarezvani/claude-skills marketing-skill/skills/churn-prevention; coreyhaines31/marketingskills skills/churn-prevention | finds why customers leave and designs ways to keep them |
| co-marketing | builder | — | sickn33/agentic-awesome-skills marketing/co-marketing; coreyhaines31/marketingskills skills/co-marketing | plans and runs a campaign with a partner |
| community-building | builder | — | sickn33/agentic-awesome-skills marketing/community-building; coreyhaines31/marketingskills skills/community-marketing | grows and keeps an active community around a product |
| competitor-analysis | reviewer | — | sickn33/agentic-awesome-skills competitor analysis/competitor-analysis; anthropics/knowledge-work-plugins marketing/skills/competitive-brief | reads competitors to find their choices and weak spots |
| competitor-gap-analyzer | reviewer | — | sickn33/agentic-awesome-skills competitor analysis/competitor-gap-analyzer | finds the gaps between a product and its competitors |
| customer-psychographic-profiler | aide | — | sickn33/agentic-awesome-skills marketing/customer-psychographic-profiler | builds a picture of a customer by values and motives |
| define-my-content-pillars | aide | — | sickn33/agentic-awesome-skills content seo/define-my-content-pillars | chooses the few content themes a brand should own |
| developer-audience-context | aide | — | sickn33/agentic-awesome-skills marketing/developer-audience-context | finds what developers care about for a message |
| developer-churn | aide | — | sickn33/agentic-awesome-skills growth/developer-churn | learns why developers leave a product |
| developer-listening | aide | — | sickn33/agentic-awesome-skills marketing/developer-listening | reads developer talk for needs and objections |
| email-marketing-bible | builder | — | sickn33/agentic-awesome-skills marketing/email-marketing-bible | writes and improves marketing emails end to end |
| form-cro | builder | — | sickn33/agentic-awesome-skills growth/form-cro; alirezarezvani/claude-skills marketing-skill/skills/form-cro | finds why a form does not convert and fixes it |
| free-tier-strategy | aide | — | sickn33/agentic-awesome-skills growth/free-tier-strategy | designs a free tier that lets users reach value and upgrade |
| free-tool-strategy | aide | — | sickn33/agentic-awesome-skills growth/free-tool-strategy; alirezarezvani/claude-skills marketing-skill/skills/free-tool-strategy; coreyhaines31/marketingskills skills/free-tools | plans a free tool to pull in the right users |
| identity-mirror | aide | — | sickn33/agentic-awesome-skills marketing/identity-mirror | reflects a person's written identity back in their voice |
| jobs-to-be-done-analyst | aide | — | sickn33/agentic-awesome-skills marketing/jobs-to-be-done-analyst | finds the job a customer hires a product to do |
| launch-strategy | aide | — | sickn33/agentic-awesome-skills growth/launch-strategy; alirezarezvani/claude-skills marketing-skill/skills/launch-strategy | plans a launch's story, audience and sequence |
| lead-magnets | builder | — | sickn33/agentic-awesome-skills growth/lead-magnets; coreyhaines31/marketingskills skills/lead-magnets | creates offers that earn a visitor's contact |
| location-based-content-idea-generator | builder | — | sickn33/agentic-awesome-skills content seo/location-based-content-idea-generator | invents content ideas tied to places people search |
| marketing-ideas | aide | — | sickn33/agentic-awesome-skills marketing/marketing-ideas; alirezarezvani/claude-skills marketing-skill/skills/marketing-ideas; coreyhaines31/marketingskills skills/marketing-ideas | generates marketing campaign and tactic ideas |
| marketing-mindset | aide | — | sickn33/agentic-awesome-skills marketing/marketing-mindset | coaches a team to think in customer problems |
| marketing-psychology | aide | — | sickn33/agentic-awesome-skills marketing/marketing-psychology; alirezarezvani/claude-skills marketing-skill/skills/marketing-psychology; coreyhaines31/marketingskills skills/marketing-psychology | applies known biases and motives to a message |
| objection-preemptor | aide | — | sickn33/agentic-awesome-skills marketing/objection-preemptor | finds objections and answers them in the copy |
| offers | builder | — | sickn33/agentic-awesome-skills growth/offers; coreyhaines31/marketingskills skills/offers | designs an offer and its price, bundle and guarantee |
| onboarding | builder | — | sickn33/agentic-awesome-skills growth/onboarding; alirezarezvani/claude-skills marketing-skill/skills/onboarding-cro; coreyhaines31/marketingskills skills/onboarding | designs a first-run path to the product's value |
| open-source-marketing | builder | — | sickn33/agentic-awesome-skills marketing/open-source-marketing | markets an open-source project to users and contributors |
| paid-ads | builder | — | sickn33/agentic-awesome-skills marketing/paid-ads; alirezarezvani/claude-skills marketing-skill/skills/paid-ads; coreyhaines31/marketingskills skills/ads | plans, writes and manages paid search and social ads |
| paywall-upgrade-cro | reviewer | — | sickn33/agentic-awesome-skills growth/paywall-upgrade-cro; alirezarezvani/claude-skills marketing-skill/skills/paywall-upgrade-cro; coreyhaines31/marketingskills skills/paywalls | finds why users do not upgrade and changes the paywall |
| pitch-psychologist | aide | — | sickn33/agentic-awesome-skills marketing/pitch-psychologist | finds the mental hooks that make a pitch land |
| popup-cro | reviewer | — | sickn33/agentic-awesome-skills growth/popup-cro; alirezarezvani/claude-skills marketing-skill/skills/popup-cro; coreyhaines31/marketingskills skills/popups | improves a popup's timing, offer and wording |
| power-user-cultivation | builder | — | sickn33/agentic-awesome-skills growth/power-user-cultivation | finds and grows the users who drive word of mouth |
| scarcity-urgency-psychologist | aide | — | sickn33/agentic-awesome-skills marketing/scarcity-urgency-psychologist | adds honest scarcity and urgency that moves buyers |
| sequence-psychologist | builder | — | sickn33/agentic-awesome-skills growth/sequence-psychologist | writes an email or message sequence by psychology |
| signup-flow-cro | reviewer | — | sickn33/agentic-awesome-skills growth/signup-flow-cro; alirezarezvani/claude-skills marketing-skill/skills/signup-flow-cro; coreyhaines31/marketingskills skills/signup | finds why signups drop and fixes the flow |
| social-proof-architect | builder | — | sickn33/agentic-awesome-skills marketing/social-proof-architect | adds proof that fits the buyer's doubt |
| trust-calibrator | aide | — | sickn33/agentic-awesome-skills marketing/trust-calibrator | finds what trust is missing and how to show it |
| viral-generator-builder | builder | — | sickn33/agentic-awesome-skills growth/viral-generator-builder | builds a loop that turns users into bringers |
| account-tiering | reviewer | — | anthropics/knowledge-work-plugins sales/skills/account-tiering | accounts scored and tiered against fit and engagement, so time goes where it pays |
| competitive-intelligence | aide | — | anthropics/knowledge-work-plugins sales/skills/competitive-intelligence; coreyhaines31/marketingskills skills/competitor-profiling; alirezarezvani/claude-skills c-level-advisor/skills/competitive-intel | the play against a named competitor, and the patterns across won and lost deals |
| customer-health | reviewer | — | anthropics/knowledge-work-plugins sales/skills/customer-health; alirezarezvani/claude-skills business-growth/skills/customer-success-manager | an account's health read from its engagement and risk signals, with the agenda for its review |
| customer-voice | aide | — | anthropics/knowledge-work-plugins sales/skills/customer-voice | what customers actually say, in their own words, gathered across calls and mail |
| forecast | scribe | — | anthropics/knowledge-work-plugins sales/skills/forecast; alirezarezvani/claude-skills commercial/skills/commercial-forecaster | the commit, best-case and pipeline story for a forecast call |
| growth-pulse | reviewer | — | anthropics/knowledge-work-plugins small-business/skills/growth-pulse | whether the growth engine is working, from sales trend, funnel conversion and campaign return |
| lead-finder | builder | — | anthropics/knowledge-work-plugins small-business/skills/lead-finder | a ranked list of prospects who look like the customers already won |
| rep-context | aide | — | anthropics/knowledge-work-plugins sales/skills/rep-context | a leader's brief on one rep before a one-to-one |
| review-reputation | reviewer | — | anthropics/knowledge-work-plugins small-business/skills/review-reputation | what customers say in public and in private, gathered into themes to act on |
| social-content-engine | builder | — | anthropics/knowledge-work-plugins small-business/skills/social-content-engine | a standing content operation: the calendar, the graphics, the captions and the sends |
| team-pipeline | reviewer | — | anthropics/knowledge-work-plugins sales/skills/team-pipeline | a team's pipeline rolled up by rep and stage, with the deals at risk flagged |
| weekly-wrap | scribe | — | anthropics/knowledge-work-plugins sales/skills/weekly-wrap; alirezarezvani/claude-skills productivity/weekly-review/skills/weekly-review | the week's closed, moved and slipped, with Monday's list |
| win-loss-review | reviewer | — | anthropics/knowledge-work-plugins sales/skills/win-loss-review | patterns in what wins and what loses, read off deals already closed |
| guideline-generation | scribe | — | anthropics/knowledge-work-plugins partner-built/brand-voice/skills/guideline-generation | brand voice guidelines written out of the material a brand already has |
| blog-brand | builder | — | AgriciDaniel/claude-blog skills/blog-brand | sets the brand and voice context a blog's writing is held to |
| blog-calendar | builder | — | AgriciDaniel/claude-blog skills/blog-calendar | a dated editorial calendar of what to publish or review when |
| blog-flow | builder | — | AgriciDaniel/claude-blog skills/blog-flow | runs a post through a find, optimise, win loop stage by stage |
| blog-strategy | builder | — | AgriciDaniel/claude-blog skills/blog-strategy | a blog's strategy: audience, pillars, gaps, measurement and a quarter's plan |
| ads-amazon | reviewer | — | AgriciDaniel/claude-ads skills/ads-amazon | Amazon Ads audits: targeting, budgets, return and retail readiness |
| ads-apple | reviewer | — | AgriciDaniel/claude-ads skills/ads-apple | Apple Ads audits: measurement, keywords, placements and bidding |
| ads-attribution | reviewer | — | AgriciDaniel/claude-ads skills/ads-attribution | checks how conversions are counted and reconciled across platforms |
| ads-audit | reviewer | — | AgriciDaniel/claude-ads skills/ads-audit | a sourced audit of paid-ad accounts across the named platforms |
| ads-budget | builder | — | AgriciDaniel/claude-ads skills/ads-budget | plans and reviews paid-media budgets, bidding and pacing |
| ads-competitor | aide | — | AgriciDaniel/claude-ads skills/ads-competitor | reads rivals' ad presence, messaging and creative for the gaps |
| ads-create | builder | — | AgriciDaniel/claude-ads skills/ads-create | turns a brand profile and an objective into campaign concepts, copy and briefs |
| ads-creative | reviewer | — | AgriciDaniel/claude-ads skills/ads-creative | audits ad copy, images and video for fit, fatigue and policy |
| ads-dna | builder | — | AgriciDaniel/claude-ads skills/ads-dna | draws a public-safe brand and offer profile for ad work |
| ads-google | reviewer | — | AgriciDaniel/claude-ads skills/ads-google | Google Ads audits: search, shopping, demand and measurement |
| ads-landing | reviewer | — | AgriciDaniel/claude-ads skills/ads-landing | audits an ad's landing page for message match and conversion friction |
| ads-launch | builder | — | AgriciDaniel/claude-ads skills/ads-launch | drafts or applies a campaign launch; would change a person's ad account |
| ads-linkedin | reviewer | — | AgriciDaniel/claude-ads skills/ads-linkedin | LinkedIn Ads audits: audiences, lead generation and measurement |
| ads-math | aide | — | AgriciDaniel/claude-ads skills/ads-math | works the ad numbers: cost per result, return, break-even and forecasts |
| ads-meta | reviewer | — | AgriciDaniel/claude-ads skills/ads-meta | Meta Ads audits: pixel, audiences, creative and account structure |
| ads-microsoft | reviewer | — | AgriciDaniel/claude-ads skills/ads-microsoft | Microsoft Advertising audits: search, audiences, imports and policy |
| ads-monitor | reviewer | — | AgriciDaniel/claude-ads skills/ads-monitor | watches pacing, delivery, creative fatigue and data quality over time |
| ads-optimize | builder | — | AgriciDaniel/claude-ads skills/ads-optimize | diagnoses ad performance and drafts or applies changes; would change a person's ad account |
| ads-pinterest | reviewer | — | AgriciDaniel/claude-ads skills/ads-pinterest | Pinterest Ads audits: tag, catalog, creative and audiences |
| ads-plan | builder | — | AgriciDaniel/claude-ads skills/ads-plan | writes a paid-advertising strategy: platforms, audiences, budget and measurement |
| ads-reddit | reviewer | — | AgriciDaniel/claude-ads skills/ads-reddit | Reddit Ads audits: communities, targeting and creative fit |
| ads-report | builder | — | AgriciDaniel/claude-ads skills/ads-report | renders paid-ad reports as Markdown, HTML or PDF from a run's data |
| ads-research | aide | — | AgriciDaniel/claude-ads skills/ads-research | refreshes the platform, policy and benchmark evidence an ad audit rests on |
| ads-server-side-tracking | reviewer | — | AgriciDaniel/claude-ads skills/ads-server-side-tracking | audits server-side conversion tracking, deduplication and consent |
| ads-setup | builder | — | AgriciDaniel/claude-ads skills/ads-setup | sets up a client's accounts, data sources and change guardrails |
| ads-snapchat | reviewer | — | AgriciDaniel/claude-ads skills/ads-snapchat | Snapchat Ads audits: pixel, formats, audiences and budgets |
| ads-test | builder | — | AgriciDaniel/claude-ads skills/ads-test | designs and reads paid-ad experiments with guardrails and a decision rule |
| ads-tiktok | reviewer | — | AgriciDaniel/claude-ads skills/ads-tiktok | TikTok Ads audits: pixel, creative, commerce and pacing |
| ads-validate | reviewer | — | AgriciDaniel/claude-ads skills/ads-validate | checks an ads run's inputs, capabilities and release readiness |
| ads-x | reviewer | — | AgriciDaniel/claude-ads skills/ads-x | X Ads audits: measurement, targeting, creative and brand safety |
| ads-youtube | reviewer | — | AgriciDaniel/claude-ads skills/ads-youtube | YouTube Ads audits: video inventory, formats, targeting and measurement |
| youtube | builder | — | AgriciDaniel/claude-youtube skills/claude-youtube | channel audits, video search, scripts, hooks and thumbnail briefs for a channel |
| ai-decision-authority | reviewer | — | alirezarezvani/claude-skills marketing-skill/skills/ai-decision-authority | places each marketing workflow as machine-led, shared or person-led, and writes the review policy |
| business-name-fit | builder | — | alirezarezvani/claude-skills marketing-skill/skills/business-name-fit | tests a company, brand or product name for sound, meaning and trust in each market |
| marketing-demand-acquisition | builder | — | alirezarezvani/claude-skills marketing-skill/skills/marketing-demand-acquisition | a demand plan across paid channels, with blended and per-channel acquisition cost |
| social-media-analyzer | reviewer | — | alirezarezvani/claude-skills marketing-skill/skills/social-media-analyzer | social performance scored: engagement, reach and return, platform by platform |
| social-media-manager | builder | — | alirezarezvani/claude-skills marketing-skill/skills/social-media-manager | a social plan: strategy, calendar, community and follower growth |
| x-twitter-growth | builder | — | alirezarezvani/claude-skills marketing-skill/skills/x-twitter-growth | growing on X: profile audit, posts, threads and a posting plan |
| linkedin-analytics | reviewer | — | alirezarezvani/claude-skills marketing/linkedin/skills/linkedin-analytics | why LinkedIn reach moved, which posts worked and whether a pattern is real |
| linkedin-engagement | builder | — | alirezarezvani/claude-skills marketing/linkedin/skills/linkedin-engagement | LinkedIn comments, connection notes and outreach, kept inside a safe volume |
| linkedin-strategy | builder | — | alirezarezvani/claude-skills marketing/linkedin/skills/linkedin-strategy | a LinkedIn plan: pillars, positioning, cadence and whether to start a letter |
| attribution | aide | — | coreyhaines31/marketingskills skills/attribution | Works out which marketing earned the revenue, and which numbers to trust. |
| conversion-tracking | builder | — | coreyhaines31/marketingskills skills/conversion-tracking | Sets up and repairs conversion tracking, so a sale is counted once, in the right place. |
| influencer-marketing | builder | — | coreyhaines31/marketingskills skills/influencer-marketing | Picks creators to work with, and settles what they are paid and what rights come with it. |
| marketing-loops | builder | — | coreyhaines31/marketingskills skills/marketing-loops | Designs a marketing job an assistant repeats on a schedule, and says when it should stop. |
| reverse-engineer-marketing | aide | — | coreyhaines31/marketingskills skills/reverse-engineer-marketing | Rebuilds how another company grew, as a dated list of their moves. |
| sms | builder | — | coreyhaines31/marketingskills skills/sms | Plans text and WhatsApp campaigns, and what may lawfully be sent. |
| link-building | builder | — | coreyhaines31/marketingskills skills/link-building | Earns links to a page through outreach, unlinked mentions and guest posts. |
| marketing-council | aide | — | coreyhaines31/marketingskills skills/marketing-council | Runs a marketing decision past a panel of marketers' frameworks, over several rounds, before it is made. |

### 11-3000 Operations Specialties Managers

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| chief-product-officer | aide | — | cbrock84/headcount plugins/product/skills/chief-product-officer; alirezarezvani/claude-skills product-team/skills/product-strategist; alirezarezvani/claude-skills c-level-advisor/skills/cpo-advisor | owns what gets built and why, from strategy to the measure of success |
| product-discovery | aide | — | cbrock84/headcount plugins/product/skills/product-discovery; anthropics/knowledge-work-plugins product-management/skills/product-brainstorming; alirezarezvani/claude-skills product-team/skills/product-discovery | finds whether a problem is real and a solution would work before building |
| product-requirements | aide | — | cbrock84/headcount plugins/product/skills/product-requirements; anthropics/knowledge-work-plugins product-management/skills/write-spec | writes what is being built so a team can build it and know when done |
| business-continuity | builder | — | sickn33/agentic-awesome-skills security/business-continuity | develops business-continuity plans and impact analysis, with BCP testing and communication procedures |
| change-management | builder | — | sickn33/agentic-awesome-skills security/change-management; anthropics/knowledge-work-plugins operations/skills/change-request; alirezarezvani/claude-skills c-level-advisor/skills/change-management | implements change management with CAB reviews, change windows and rollback procedures |
| disaster-recovery | builder | — | sickn33/agentic-awesome-skills security/disaster-recovery | implements disaster-recovery strategies and runbooks, with RPO and RTO targets and failover procedures |
| security-bluebook-builder | builder | — | sickn33/agentic-awesome-skills security/security-bluebook-builder | builds a minimal but real security policy for a sensitive app as one coherent Blue Book |
| scrum-master | aide | — | alirezarezvani/claude-skills project-management/skills/scrum-master | forecasts a sprint's finish and scores its health from its own numbers |
| senior-pm | aide | — | alirezarezvani/claude-skills project-management/skills/senior-pm | runs a multi-workstream programme: plans, status, risks, capacity and the report upward |

### 11-9000 Other Management Occupations

No source yet.

## 13-0000 Business and Financial Operations Occupations

### 13-1000 Business Operations Specialists

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| chief-strategy-officer | aide | — | cbrock84/headcount plugins/corporate-strategy/skills/chief-strategy-officer | decides where to play and how to win across portfolios and partnerships |
| market-entry | aide | — | cbrock84/headcount plugins/corporate-strategy/skills/market-entry | sizes a new market from the bottom up and tests the advantage before deciding to enter |
| mergers-and-acquisitions | builder | — | cbrock84/headcount plugins/corporate-strategy/skills/mergers-and-acquisitions | runs a deal from thesis and screening through diligence to integration |
| portfolio-strategy | aide | — | cbrock84/headcount plugins/corporate-strategy/skills/portfolio-strategy | decides what to fund, hold, harvest or exit across business lines on evidence |
| scenario-planning | aide | — | cbrock84/headcount plugins/corporate-strategy/skills/scenario-planning; alirezarezvani/claude-skills c-level-advisor/skills/scenario-war-room | builds load-bearing scenarios with early-warning indicators under uncertainty |
| strategic-alliances | builder | — | cbrock84/headcount plugins/corporate-strategy/skills/strategic-alliances | structures partnerships, channels and ventures that change what the business can do |
| benefits-and-leave | builder | — | cbrock84/headcount plugins/people/skills/benefits-and-leave | designs and runs benefits and leave so they stay right and affordable |
| chief-human-resources-officer | aide | — | cbrock84/headcount plugins/people/skills/chief-human-resources-officer; alirezarezvani/claude-skills c-level-advisor/skills/chro-advisor | owns org design, hiring, performance, pay, development and employee relations |
| compensation-and-leveling | builder | — | cbrock84/headcount plugins/people/skills/compensation-and-leveling; anthropics/knowledge-work-plugins human-resources/skills/comp-analysis | builds levels, bands and pay equity so raises and promotions stay fair |
| employee-relations | aide | — | cbrock84/headcount plugins/people/skills/employee-relations | handles grievances, complaints, investigations and separations properly |
| employment-compliance | reviewer | — | cbrock84/headcount plugins/people/skills/employment-compliance | checks classification, overtime and hiring rules that carry real penalties |
| hiring-and-interviewing | builder | — | cbrock84/headcount plugins/people/skills/hiring-and-interviewing; anthropics/knowledge-work-plugins human-resources/skills/interview-prep | runs hiring from role definition and sourcing to a structured, decided loop |
| learning-and-development | builder | — | cbrock84/headcount plugins/people/skills/learning-and-development | builds capability with gaps, frameworks and training that transfers |
| onboarding-and-offboarding | builder | — | cbrock84/headcount plugins/people/skills/onboarding-and-offboarding; anthropics/knowledge-work-plugins human-resources/skills/onboarding | designs joining and leaving from first day to clean exit and kept knowledge |
| org-design | aide | — | cbrock84/headcount plugins/people/skills/org-design; anthropics/knowledge-work-plugins human-resources/skills/org-planning | designs structure, teams, spans and layers against the work and workforce |
| payroll-operations | builder | — | cbrock84/headcount plugins/people/skills/payroll-operations | runs the pay cycle right, on time and provable from HRIS to net pay |
| performance-management | builder | — | cbrock84/headcount plugins/people/skills/performance-management; anthropics/knowledge-work-plugins human-resources/skills/performance-review | runs expectations, reviews, calibration and underperformance so they change behavior |
| workforce-planning | aide | — | cbrock84/headcount plugins/people/skills/workforce-planning | plans role demand, build-versus-buy and attrition against budget and needs |
| business-continuity-and-resilience | builder | — | cbrock84/headcount plugins/operations/skills/business-continuity-and-resilience | plans impact, recovery objectives and exercises for operating through disruption |
| capacity-and-demand-planning | aide | — | cbrock84/headcount plugins/operations/skills/capacity-and-demand-planning; anthropics/knowledge-work-plugins operations/skills/capacity-plan | matches capacity to expected demand and decides when to add |
| chief-operating-officer | aide | — | cbrock84/headcount plugins/operations/skills/chief-operating-officer; alirezarezvani/claude-skills c-level-advisor/skills/coo-advisor | owns how work gets done: process, programs, capacity, vendors and supply |
| facilities-and-workplace | builder | — | cbrock84/headcount plugins/operations/skills/facilities-and-workplace | runs the physical and hybrid workplace, space, safety and office services |
| incident-management | builder | — | cbrock84/headcount plugins/operations/skills/incident-management | runs an incident from declaration to closed actions with a named commander |
| operating-cadence | builder | — | cbrock84/headcount plugins/operations/skills/operating-cadence | designs which reviews run when, what each decides and who owns its numbers |
| process-design | builder | — | cbrock84/headcount plugins/operations/skills/process-design; anthropics/knowledge-work-plugins operations/skills/process-doc; anthropics/knowledge-work-plugins operations/skills/process-optimization; alirezarezvani/claude-skills business-operations/skills/process-mapper | maps where work stalls, redesigns the flow and documents the process |
| procurement-and-sourcing | builder | — | cbrock84/headcount plugins/operations/skills/procurement-and-sourcing; alirezarezvani/claude-skills business-operations/skills/procurement-optimizer | specifies need, runs competitive sourcing and negotiates before contracts |
| quality-management | builder | — | cbrock84/headcount plugins/operations/skills/quality-management | builds quality in with standards, early defect capture and root cause |
| service-level-management | builder | — | cbrock84/headcount plugins/operations/skills/service-level-management | sets honest service targets and handles breaches |
| supply-chain-and-logistics | builder | — | cbrock84/headcount plugins/operations/skills/supply-chain-and-logistics | manages sourcing, inventory, lead times and supply risk |
| vendor-management | builder | — | cbrock84/headcount plugins/operations/skills/vendor-management; anthropics/knowledge-work-plugins operations/skills/vendor-review; alirezarezvani/claude-skills business-operations/skills/vendor-management | selects, contracts and manages suppliers from need to exit |
| benefits-realization | reviewer | — | cbrock84/headcount plugins/pmo/skills/benefits-realization | checks delivered projects against the value they were approved on |
| change-and-adoption | builder | — | cbrock84/headcount plugins/pmo/skills/change-and-adoption | gets people to use what was delivered with stakeholders and training |
| dependency-and-risk-management | aide | — | cbrock84/headcount plugins/pmo/skills/dependency-and-risk-management | identifies and sizes what could stop the work and escalates it |
| estimating-and-contingency | builder | — | cbrock84/headcount plugins/pmo/skills/estimating-and-contingency | produces defensible cost and effort estimates by decomposing the work |
| head-of-pmo | aide | — | cbrock84/headcount plugins/pmo/skills/head-of-pmo | sets what the PMO governs and how it earns standing, not compliance |
| portfolio-governance | reviewer | — | cbrock84/headcount plugins/pmo/skills/portfolio-governance | prioritizes intake, stage gates and stopping things across the portfolio |
| program-management | builder | — | cbrock84/headcount plugins/pmo/skills/program-management | drives cross-functional programs through scope, dependencies and escalations |
| project-delivery | builder | — | cbrock84/headcount plugins/pmo/skills/project-delivery | plans and delivers one project through schedule, critical path and recovery |
| schedule-development-and-analysis | builder | — | cbrock84/headcount plugins/pmo/skills/schedule-development-and-analysis | builds and checks logic-driven schedules with float and critical path |
| brand-discovery | aide | — | affaan-m/ECC skills/brand-discovery; anthropics/knowledge-work-plugins partner-built/brand-voice/skills/discover-brand | what a brand stands for and how it is heard, found by asking and listening |
| carrier-relationship-management | builder | — | affaan-m/ECC skills/carrier-relationship-management | carriers kept in a working relationship, from rates to performance |
| competitive-platform-analysis | aide | — | affaan-m/ECC skills/competitive-platform-analysis | rival platforms sized up against each other, on evidence |
| customer-billing-ops | builder | — | affaan-m/ECC skills/customer-billing-ops | customer billing run right, from invoice to clean payment |
| customs-trade-compliance | reviewer | — | affaan-m/ECC skills/customs-trade-compliance | goods moving across borders held to customs rules |
| energy-procurement | builder | — | affaan-m/ECC skills/energy-procurement | energy bought well: rates, contracts and the market read |
| finance-billing-ops | builder | — | affaan-m/ECC skills/finance-billing-ops | financial billing run right, invoices through to cash |
| inventory-demand-planning | aide | — | affaan-m/ECC skills/inventory-demand-planning | what will be needed and when, planned against demand |
| lead-intelligence | aide | — | affaan-m/ECC skills/lead-intelligence | leads known before the call: who they are and what they want |
| logistics-exception-management | builder | — | affaan-m/ECC skills/logistics-exception-management | shipments gone wrong found, fixed and watched |
| market-research | aide | — | affaan-m/ECC skills/market-research; anthropics/knowledge-work-plugins product-management/skills/synthesize-research; alirezarezvani/claude-skills research-ops/skills/market-research | a market read honestly: who buys, who sells and why |
| production-scheduling | builder | — | affaan-m/ECC skills/production-scheduling | production laid out so machines and people meet their dates |
| quality-nonconformance | reviewer | — | affaan-m/ECC skills/quality-nonconformance | work that fell short of quality found, named and traced to its cause |
| returns-reverse-logistics | builder | — | affaan-m/ECC skills/returns-reverse-logistics | returns moved backward through the chain without losing value |
| seo-agentic | reviewer | — | AgriciDaniel/claude-seo skills/seo-agentic | checks a site for what AI agents need and fixes what blocks them |
| seo-audit | reviewer | — | AgriciDaniel/claude-seo skills/seo-audit; anthropics/knowledge-work-plugins marketing/skills/seo-audit; alirezarezvani/claude-skills marketing-skill/skills/seo-audit; coreyhaines31/marketingskills skills/seo-audit | a scored whole-site search audit, its findings ranked by what to fix first |
| seo-backlinks | reviewer | — | AgriciDaniel/claude-seo skills/seo-backlinks | reads a site's backlinks for toxic links, gaps and disavow candidates |
| seo-cluster | aide | — | AgriciDaniel/claude-seo skills/seo-cluster | groups keywords by search overlap and plans hub pages with internal links |
| seo-competitor-pages | builder | — | AgriciDaniel/claude-seo skills/seo-competitor-pages | writes comparison and alternatives pages aimed at search |
| seo-content-brief | builder | — | AgriciDaniel/claude-seo skills/seo-content-brief | writes a brief for a page: word counts, keywords, section order |
| seo-content | reviewer | — | AgriciDaniel/claude-seo skills/seo-content | judges page content for usefulness, readability, thinness and AI citability |
| seo-dataforseo | builder | — | AgriciDaniel/claude-seo skills/seo-dataforseo | pulls live search, keyword and backlink data from DataForSEO |
| seo-drift | reviewer | — | AgriciDaniel/claude-seo skills/seo-drift | watches a site's search-critical elements and reports what changed |
| seo-ecommerce | reviewer | — | AgriciDaniel/claude-seo skills/seo-ecommerce | audits a shop's product pages, schema and marketplace visibility |
| seo-geo | reviewer | — | AgriciDaniel/claude-seo skills/seo-geo | audits content for AI answer engines: citability, entities, crawler access |
| seo-google | builder | — | AgriciDaniel/claude-seo skills/seo-google | pulls Search Console, PageSpeed and real-user speed data from Google's APIs |
| seo-hreflang | reviewer | — | AgriciDaniel/claude-seo skills/seo-hreflang | audits and checks the language and region tags on a multilingual site |
| seo-image-gen | builder | — | AgriciDaniel/claude-seo skills/seo-image-gen | makes social, hero and schema images for search |
| seo-images | reviewer | — | AgriciDaniel/claude-seo skills/seo-images | checks images for weight, format and alt text |
| seo-local | reviewer | — | AgriciDaniel/claude-seo skills/seo-local; alirezarezvani/claude-skills marketing-skill/skills/local-seo-manager | audits local listings, citations, reviews and location pages |
| seo-maps | reviewer | — | AgriciDaniel/claude-seo skills/seo-maps | tracks local search ranks across a map grid and audits listings and reviews |
| seo-page | reviewer | — | AgriciDaniel/claude-seo skills/seo-page | audits one page: content, metadata, schema, images and speed |
| seo-plan | aide | — | AgriciDaniel/claude-seo skills/seo-plan | plans a search strategy with the person for a new or an existing site |
| seo-programmatic | aide | — | AgriciDaniel/claude-seo skills/seo-programmatic | plans pages generated at scale from data sources |
| seo-schema | builder | — | AgriciDaniel/claude-seo skills/seo-schema | writes and checks a page's Schema.org structured data |
| seo-sitemap | builder | — | AgriciDaniel/claude-seo skills/seo-sitemap | makes an XML sitemap, or checks the one a site already has |
| seo-sxo | reviewer | — | AgriciDaniel/claude-seo skills/seo-sxo | diagnoses mismatches between what searchers mean and what a site shows |
| seo-technical | reviewer | — | AgriciDaniel/claude-seo skills/seo-technical | audits crawlability, indexability, speed, security and structured data |
| 360-feedback-system | builder | — | sickn33/agentic-awesome-skills business/360-feedback-system | sets up a 360-degree feedback cycle for staff reviews |
| access-matrix | builder | — | sickn33/agentic-awesome-skills business/access-matrix | builds a matrix of who can access what |
| alumni-re-hire-tracker | builder | — | sickn33/agentic-awesome-skills business/alumni-re-hire-tracker | tracks former staff and re-hire prospects |
| announcement-board | builder | — | sickn33/agentic-awesome-skills business/announcement-board | runs an internal announcement board |
| attendance | builder | — | sickn33/agentic-awesome-skills business/attendance | tracks attendance and time at work |
| board-governance | builder | — | sickn33/agentic-awesome-skills business/board-governance; alirezarezvani/claude-skills c-level-advisor/executive-mentor/skills/board-prep | supports board meetings and governance records |
| buddy-program-manager | builder | — | sickn33/agentic-awesome-skills business/buddy-program-manager | pairs new starters with buddies and tracks it |
| business-analyst | aide | — | sickn33/agentic-awesome-skills business/business-analyst | turns business needs into clear requirements |
| candidate-talent-pool | builder | — | sickn33/agentic-awesome-skills business/candidate-talent-pool | keeps a pool of candidates ready for openings |
| capacity-workload-planner | aide | — | sickn33/agentic-awesome-skills business/capacity-workload-planner; alirezarezvani/claude-skills business-operations/skills/capacity-planner | plans team capacity against expected workload |
| code-of-conduct | builder | — | sickn33/agentic-awesome-skills business/code-of-conduct | drafts and maintains the code of conduct |
| competency-matrix | builder | — | sickn33/agentic-awesome-skills business/competency-matrix | maps skills and levels across a team |
| competitive-landscape | aide | — | sickn33/agentic-awesome-skills business/competitive-landscape; alirezarezvani/claude-skills product-team/skills/competitive-teardown | maps competitors and how they differ |
| competitor-alternatives | builder | — | sickn33/agentic-awesome-skills business/competitor-alternatives; alirezarezvani/claude-skills marketing-skill/skills/competitor-alternatives; coreyhaines31/marketingskills skills/competitors | writes comparison and alternative pages for search |
| course-upskilling-requests | builder | — | sickn33/agentic-awesome-skills business/course-upskilling-requests | handles course and upskilling requests |
| culture-retention | builder | — | sickn33/agentic-awesome-skills business/culture-retention; alirezarezvani/claude-skills c-level-advisor/skills/culture-architect | runs culture and retention programs |
| disciplinary-pip-tracker | builder | — | sickn33/agentic-awesome-skills business/disciplinary-pip-tracker | tracks disciplinary cases and performance plans |
| employee-suggestion-hub | builder | — | sickn33/agentic-awesome-skills business/employee-suggestion-hub | collects and routes staff suggestions |
| gamification-engine | builder | — | sickn33/agentic-awesome-skills business/gamification-engine | adds points, levels and badges for staff |
| harvey-specter | aide | — | sickn33/agentic-awesome-skills business/harvey-specter | prepares hard conversations with evidence and limits |
| health-wellness | builder | — | sickn33/agentic-awesome-skills business/health-wellness | runs health and wellbeing initiatives |
| hr-pro | builder | — | sickn33/agentic-awesome-skills business/hr-pro | handles broad HR work end to end |
| intern-program | builder | — | sickn33/agentic-awesome-skills business/intern-program | runs an intern program from intake to review |
| issue-grievance-tracker | builder | — | sickn33/agentic-awesome-skills business/issue-grievance-tracker | logs and tracks grievances and issues |
| it-manager-pro | aide | — | sickn33/agentic-awesome-skills business/it-manager-pro | supports IT management decisions and oversight |
| kpi-tracker | builder | — | sickn33/agentic-awesome-skills business/kpi-tracker | tracks key performance indicators |
| leave-management | builder | — | sickn33/agentic-awesome-skills business/leave-management | handles leave requests, balances and approvals |
| market-sizing-analysis | aide | — | sickn33/agentic-awesome-skills business/market-sizing-analysis | sizes a market from the bottom up |
| mentorship-program | builder | — | sickn33/agentic-awesome-skills business/mentorship-program | matches mentors and mentees and tracks progress |
| micro-saas-launcher | builder | — | sickn33/agentic-awesome-skills business/micro-saas-launcher | takes a small idea to a paying product |
| moatmri | aide | — | sickn33/agentic-awesome-skills business/moatmri | maps AI disruption exposure and a defence plan |
| monetization | aide | — | sickn33/agentic-awesome-skills business/monetization | designs pricing, subscriptions and experiments |
| offboarding-exit | builder | — | sickn33/agentic-awesome-skills business/offboarding-exit | handles leaving staff and clean exits |
| offer-appointment | builder | — | sickn33/agentic-awesome-skills business/offer-appointment; anthropics/knowledge-work-plugins human-resources/skills/draft-offer | produces offer and appointment letters |
| okr-system | builder | — | sickn33/agentic-awesome-skills business/okr-system | runs OKR setting and tracking |
| onboarding-playbook | builder | — | sickn33/agentic-awesome-skills business/onboarding-playbook | builds a playbook for new starters |
| organization-design | aide | — | sickn33/agentic-awesome-skills business/organization-design | designs structure, teams and layers |
| people-directory | builder | — | sickn33/agentic-awesome-skills business/people-directory | keeps a directory of people and roles |
| policy-acknowledgement | builder | — | sickn33/agentic-awesome-skills business/policy-acknowledgement | tracks policy reading and acknowledgement |
| pre-boarding | builder | — | sickn33/agentic-awesome-skills business/pre-boarding | prepares new starters before day one |
| pricing-strategy | aide | — | sickn33/agentic-awesome-skills business/pricing-strategy; alirezarezvani/claude-skills marketing-skill/skills/pricing-strategy; alirezarezvani/claude-skills commercial/skills/pricing-strategist | sets price levels and packaging strategy |
| pro-launch | builder | — | sickn33/agentic-awesome-skills business/pro-launch | takes an app from idea to launch with gates |
| probation-tracker | builder | — | sickn33/agentic-awesome-skills business/probation-tracker | tracks probation periods and outcomes |
| product-manager | aide | — | sickn33/agentic-awesome-skills business/product-manager | owns what to build and why |
| product-manager-toolkit | builder | — | sickn33/agentic-awesome-skills business/product-manager-toolkit; alirezarezvani/claude-skills product-team/skills/product-manager-toolkit | gives product managers their working tools |
| product-marketing | builder | — | sickn33/agentic-awesome-skills business/product-marketing | takes a product to market with messaging and launch |
| product-marketing-context | builder | — | sickn33/agentic-awesome-skills business/product-marketing-context; alirezarezvani/claude-skills marketing-skill/skills/marketing-context; coreyhaines31/marketingskills skills/product-marketing | gathers market and product context for messaging |
| project-based-performance | builder | — | sickn33/agentic-awesome-skills business/project-based-performance | reviews performance against project work |
| projects-work-management | builder | — | sickn33/agentic-awesome-skills business/projects-work-management | manages projects and work in one place |
| promotion-upgrade-requests | builder | — | sickn33/agentic-awesome-skills business/promotion-upgrade-requests | handles promotion and upgrade requests |
| recognition-rewards | builder | — | sickn33/agentic-awesome-skills business/recognition-rewards | runs recognition and rewards programs |
| recruit | builder | — | sickn33/agentic-awesome-skills business/recruit | shortlists candidates from a job description |
| recruitment-pipeline | builder | — | sickn33/agentic-awesome-skills business/recruitment-pipeline; anthropics/knowledge-work-plugins human-resources/skills/recruiting-pipeline | runs the hiring pipeline from source to offer |
| remote-work-tracker | builder | — | sickn33/agentic-awesome-skills business/remote-work-tracker | tracks remote work and availability |
| risk-manager | aide | — | sickn33/agentic-awesome-skills business/risk-manager; anthropics/knowledge-work-plugins operations/skills/risk-assessment | identifies and sizes business risks |
| saas-mvp-launcher | builder | — | sickn33/agentic-awesome-skills business/saas-mvp-launcher; alirezarezvani/claude-skills product-team/skills/saas-scaffolder | launches a SaaS MVP |
| saas-pricing-strategist | aide | — | sickn33/agentic-awesome-skills business/saas-pricing-strategist | sets SaaS pricing strategy |
| shark | aide | — | sickn33/agentic-awesome-skills business/shark | pitches a business idea to investor agents for grilling |
| skill-gap-analysis | aide | — | sickn33/agentic-awesome-skills business/skill-gap-analysis | finds skills missing against a goal |
| startup-analyst | aide | — | sickn33/agentic-awesome-skills business/startup-analyst | analyses startup health and options |
| startup-business-analyst-business-case | aide | — | sickn33/agentic-awesome-skills business/startup-business-analyst-business-case | builds one investor business case for a startup |
| startup-metrics-framework | builder | — | sickn33/agentic-awesome-skills business/startup-metrics-framework | sets the metrics a startup runs on |
| team-composition-analysis | aide | — | sickn33/agentic-awesome-skills business/team-composition-analysis | analyses team shape and gaps |
| time-tracking | builder | — | sickn33/agentic-awesome-skills business/time-tracking | tracks time spent and reports it |
| usage-based-pricing | aide | — | sickn33/agentic-awesome-skills business/usage-based-pricing | designs usage-based pricing |
| find-complementary-founders | aide | — | sickn33/agentic-awesome-skills business-strategy/find-complementary-founders | finds a cofounder or project partner when asked |
| kotler-macro-analyzer | aide | — | sickn33/agentic-awesome-skills business-strategy/kotler-macro-analyzer | PESTEL and SWOT audit in Kotler's method |
| osterwalder-canvas-architect | builder | — | sickn33/agentic-awesome-skills business-strategy/osterwalder-canvas-architect | builds and tests a business model canvas |
| healthcare-job-search | builder | — | sickn33/agentic-awesome-skills career-jobs/healthcare-job-search | finds open US healthcare jobs |
| neverapply | builder | — | sickn33/agentic-awesome-skills career-jobs/neverapply | finds jobs, tailors a resume and applies with approval |
| web-project-brainstorming | aide | — | sickn33/agentic-awesome-skills consulting/web-project-brainstorming | brainstorms a web project and its pages |
| blueprint | aide | — | sickn33/agentic-awesome-skills planning/blueprint | turns an idea into a build plan |
| concise-planning | aide | — | sickn33/agentic-awesome-skills planning/concise-planning | writes a plan concisely |
| decision-navigator | aide | — | sickn33/agentic-awesome-skills planning/decision-navigator | helps make a decision through options and trade-offs |
| not-a-vibe-coder | builder | — | sickn33/agentic-awesome-skills planning/not-a-vibe-coder | writes code from a plan, not vibes |
| track-management | builder | — | sickn33/agentic-awesome-skills planning/track-management | works with Conductor tracks |
| before-you-build | aide | — | sickn33/agentic-awesome-skills product/before-you-build | checks whether something is worth building first |
| idea-autopsy | aide | — | sickn33/agentic-awesome-skills product/idea-autopsy | kills or saves an idea by examining it |
| product-decision-agent | aide | — | sickn33/agentic-awesome-skills product/product-decision-agent | product decisions: priority, roadmap, retention in Chinese |
| idea-os | builder | — | sickn33/agentic-awesome-skills product-management/idea-os | five phases from raw idea to four linked files |
| project-brief | aide | — | sickn33/agentic-awesome-skills project management/project-brief | sharpens rough notes into a project brief |
| accint-commitments | builder | — | sickn33/agentic-awesome-skills project-management/accint-commitments | closes a project's open promises with recorded verdicts |
| progressive-estimation | builder | — | sickn33/agentic-awesome-skills project-management/progressive-estimation | estimates agent and hybrid work with assumptions |
| project-skill-audit | reviewer | — | sickn33/agentic-awesome-skills project-management/project-skill-audit | names the skills a project would gain most from |
| resumable-implementation-contracts | builder | — | sickn33/agentic-awesome-skills project-management/resumable-implementation-contracts | writes execution contracts that survive sessions |
| understand-project-yylo | builder | — | sickn33/agentic-awesome-skills project-management/understand-project-yylo | reads a YYLO project's architecture before planning |
| ai-content-detector | reviewer | — | sickn33/agentic-awesome-skills ai-powered seo/ai-content-detector | checks whether text reads as AI-generated and reports the signs |
| ai-keyword-explainer | aide | — | sickn33/agentic-awesome-skills keyword research/ai-keyword-explainer | explains what a keyword means and why it matters to a search |
| anchor-text-analyzer | reviewer | — | sickn33/agentic-awesome-skills backlink & link-building/anchor-text-analyzer | reads anchor text across links for relevance and over-optimization |
| backlink-idea-generator | builder | — | sickn33/agentic-awesome-skills backlink & link-building/backlink-idea-generator | suggests places and ways to earn backlinks |
| bounce-rate-estimator | reviewer | — | sickn33/agentic-awesome-skills seo performance/bounce-rate-estimator | estimates and explains a page's likely bounce rate |
| broken-link-finder | reviewer | — | sickn33/agentic-awesome-skills technical seo/broken-link-finder | finds broken links and reports where they point |
| canonical-tag-checker | reviewer | — | sickn33/agentic-awesome-skills technical seo/canonical-tag-checker | checks canonical tags for conflicts and mistakes |
| canonical-url-builder | builder | — | sickn33/agentic-awesome-skills technical seo/canonical-url-builder | writes canonical URLs and confirms the right page is chosen |
| competitor-keyword-overlap-checker | reviewer | — | sickn33/agentic-awesome-skills competitor analysis/competitor-keyword-overlap-checker | finds keywords competitors both target and which one wins |
| content-freshness-checker | reviewer | — | sickn33/agentic-awesome-skills content seo/content-freshness-checker | checks content for signals it is out of date |
| content-gap-finder | aide | — | sickn33/agentic-awesome-skills content seo/content-gap-finder | finds topics the site should cover and does not |
| content-length-comparator | reviewer | — | sickn33/agentic-awesome-skills content seo/content-length-comparator | compares content length against ranking pages |
| ctr-predictor | reviewer | — | sickn33/agentic-awesome-skills seo performance/ctr-predictor | predicts and explains a page's click-through rate |
| developer-sandbox | builder | — | sickn33/agentic-awesome-skills seo utility/developer-sandbox | sets up a sandbox for trying SEO changes safely |
| domain-authority-simulator | reviewer | — | sickn33/agentic-awesome-skills seo performance/domain-authority-simulator | simulates domain authority changes from link scenarios |
| duplicate-content-checker | reviewer | — | sickn33/agentic-awesome-skills technical seo/duplicate-content-checker | finds duplicate content and near-duplicate pages |
| email-systems | builder | — | sickn33/agentic-awesome-skills marketing/email-systems | designs and builds marketing email systems and workflows |
| featured-snippet-optimizer | builder | — | sickn33/agentic-awesome-skills seo/featured-snippet-optimizer | rewrites content to win featured snippets |
| geo-audit | reviewer | — | sickn33/agentic-awesome-skills local seo/geo-audit; zubair-trabzada/geo-seo-claude skills/geo-audit | audits content for AI answer-engine readiness |
| geo-brand-mentions | reviewer | — | sickn33/agentic-awesome-skills local seo/geo-brand-mentions; zubair-trabzada/geo-seo-claude skills/geo-brand-mentions | finds brand mentions relevant to AI answers |
| geo-citability | reviewer | — | sickn33/agentic-awesome-skills local seo/geo-citability; zubair-trabzada/geo-seo-claude skills/geo-citability | checks sources and facts that AI engines can cite |
| geo-compare | reviewer | — | sickn33/agentic-awesome-skills local seo/geo-compare; zubair-trabzada/geo-seo-claude skills/geo-compare | compares AI engine visibility across pages |
| geo-content | builder | — | sickn33/agentic-awesome-skills local seo/geo-content; zubair-trabzada/geo-seo-claude skills/geo-content | shapes content so AI answer engines cite it |
| geo-crawlers | reviewer | — | sickn33/agentic-awesome-skills local seo/geo-crawlers; zubair-trabzada/geo-seo-claude skills/geo-crawlers | checks whether AI crawlers can reach key content |
| geo-llmstxt | builder | — | sickn33/agentic-awesome-skills local seo/geo-llmstxt; zubair-trabzada/geo-seo-claude skills/geo-llmstxt | builds or checks llms.txt for AI crawler access |
| geo-platform-optimizer | builder | — | sickn33/agentic-awesome-skills local seo/geo-platform-optimizer; zubair-trabzada/geo-seo-claude skills/geo-platform-optimizer | optimizes content for a named AI platform |
| geo-report | builder | — | sickn33/agentic-awesome-skills local seo/geo-report; zubair-trabzada/geo-seo-claude skills/geo-report | writes a report on AI answer-engine visibility |
| gmb-optimization-helper | builder | — | sickn33/agentic-awesome-skills local seo/gmb-optimization-helper | improves a Google Business Profile listing |
| guest-posting-opportunity-finder | builder | — | sickn33/agentic-awesome-skills backlink & link-building/guest-posting-opportunity-finder | finds sites that accept guest posts and ranks the fit |
| heading-analyzer | reviewer | — | sickn33/agentic-awesome-skills on-page optimization/heading-analyzer | checks heading structure and wording on a page |
| http-status-code-tester | reviewer | — | sickn33/agentic-awesome-skills technical seo/http-status-code-tester | tests URLs and reports their HTTP status codes |
| image-alt-tag-generator | builder | — | sickn33/agentic-awesome-skills on-page optimization/image-alt-tag-generator | writes alt text for images with keyword intent |
| impression-to-click-ratio-calculator | reviewer | — | sickn33/agentic-awesome-skills seo performance/impression-to-click-ratio-calculator | calculates the impression-to-click ratio and explains it |
| indexing-issue-auditor | reviewer | — | sickn33/agentic-awesome-skills technical seo/indexing-issue-auditor | finds pages blocked or missing from the index |
| internal-linking-planner | builder | — | sickn33/agentic-awesome-skills on-page optimization/internal-linking-planner | plans internal links that pass relevance and intent |
| keyword-clustering-tool | builder | — | sickn33/agentic-awesome-skills keyword research/keyword-clustering-tool | groups keywords by search intent and overlap |
| keyword-comparison-tool | reviewer | — | sickn33/agentic-awesome-skills keyword research/keyword-comparison-tool | compares keywords side by side for intent and reach |
| keyword-density-checker | reviewer | — | sickn33/agentic-awesome-skills on-page optimization/keyword-density-checker | measures keyword density and flags stuffing or thinness |
| keyword-difficulty-estimator | reviewer | — | sickn33/agentic-awesome-skills keyword research/keyword-difficulty-estimator | estimates how hard a keyword is to rank for |
| keyword-expansion-tool | builder | — | sickn33/agentic-awesome-skills keyword research/keyword-expansion-tool | expands a seed keyword into related terms |
| keyword-extractor | builder | — | sickn33/agentic-awesome-skills keyword research/keyword-extractor | pulls search terms from a page or brief |
| keyword-gap-finder | aide | — | sickn33/agentic-awesome-skills keyword research/keyword-gap-finder | finds keywords competitors rank for and the site does not |
| keyword-intent-identifier | aide | — | sickn33/agentic-awesome-skills keyword research/keyword-intent-identifier | labels a keyword's search intent |
| keyword-placement-highlighter | builder | — | sickn33/agentic-awesome-skills on-page optimization/keyword-placement-highlighter | shows where keywords belong on a page |
| keyword-roi-calculator | reviewer | — | sickn33/agentic-awesome-skills seo performance/keyword-roi-calculator | estimates the return of ranking for a keyword |
| keyword-share-estimator | reviewer | — | sickn33/agentic-awesome-skills seo performance/keyword-share-estimator | estimates a page's share of keyword searches |
| link-relevance-evaluator | reviewer | — | sickn33/agentic-awesome-skills backlink & link-building/link-relevance-evaluator | judges whether a link is relevant to a page |
| link-source-categorizer | reviewer | — | sickn33/agentic-awesome-skills backlink & link-building/link-source-categorizer | sorts link sources by type and quality |
| link-toxicity-checker | reviewer | — | sickn33/agentic-awesome-skills backlink & link-building/link-toxicity-checker | checks backlinks for toxic patterns |
| local-citation-finder | builder | — | sickn33/agentic-awesome-skills local seo/local-citation-finder | finds local directories and citation opportunities |
| local-legal-seo-audit | reviewer | — | sickn33/agentic-awesome-skills local seo/local-legal-seo-audit | audits local SEO with legal and compliance checks |
| meta-tag-comparison-tool | reviewer | — | sickn33/agentic-awesome-skills on-page optimization/meta-tag-comparison-tool | compares title and meta tags against ranking pages |
| mobile-friendly-test | reviewer | — | sickn33/agentic-awesome-skills technical seo/mobile-friendly-test | tests pages for mobile usability and errors |
| nap-consistency-checker | reviewer | — | sickn33/agentic-awesome-skills local seo/nap-consistency-checker | checks name, address and phone consistency online |
| nextjs-seo-indexing | builder | — | sickn33/agentic-awesome-skills technical seo/nextjs-seo-indexing | fixes indexing issues in Next.js sites |
| og-tag-generator | builder | — | sickn33/agentic-awesome-skills on-page optimization/og-tag-generator | writes Open Graph tags for shared links |
| on-page-seo-audit-checker | reviewer | — | sickn33/agentic-awesome-skills on-page optimization/on-page-seo-audit-checker | audits a page's on-page SEO and lists fixes |
| organic-growth-forecast-tool | reviewer | — | sickn33/agentic-awesome-skills seo performance/organic-growth-forecast-tool | forecasts organic traffic growth from planned work |
| page-speed-score-simulator | reviewer | — | sickn33/agentic-awesome-skills technical seo/page-speed-score-simulator | simulates page-speed scores and what slows a page |
| ranking-opportunity-finder | aide | — | sickn33/agentic-awesome-skills keyword research/ranking-opportunity-finder | finds keywords the site could rank for soon |
| ranking-progress-tracker | reviewer | — | sickn33/agentic-awesome-skills seo performance/ranking-progress-tracker | tracks rankings over time and reports movement |
| redirect-301-generator | builder | — | sickn33/agentic-awesome-skills technical seo/redirect-301-generator | writes 301 redirect rules and maps old to new URLs |
| redirect-checker | reviewer | — | sickn33/agentic-awesome-skills technical seo/redirect-checker | follows redirect chains and finds loops |
| robots-txt-creator | builder | — | sickn33/agentic-awesome-skills technical seo/robots-txt-creator | writes robots.txt rules for a site |
| robots-txt-validator | reviewer | — | sickn33/agentic-awesome-skills technical seo/robots-txt-validator | checks robots.txt for syntax and blocking mistakes |
| schema-markup | builder | — | sickn33/agentic-awesome-skills schema & structured data/schema-markup; alirezarezvani/claude-skills marketing-skill/skills/schema-markup; coreyhaines31/marketingskills skills/schema | writes and checks Schema.org structured data |
| search-preview-simulator | builder | — | sickn33/agentic-awesome-skills seo utility/search-preview-simulator | shows how a page will look in search results |
| seo-content-checker | reviewer | — | sickn33/agentic-awesome-skills content seo/seo-content-checker | checks content against search intent and SEO basics |
| seo-health-score-calculator | reviewer | — | sickn33/agentic-awesome-skills seo performance/seo-health-score-calculator | scores a site's SEO health from key signals |
| site-comparison-report-generator | builder | — | sickn33/agentic-awesome-skills competitor analysis/site-comparison-report-generator | builds a site-to-site comparison report |
| social-metadata-hardening | builder | — | sickn33/agentic-awesome-skills schema & structured data/social-metadata-hardening | adds and checks social sharing metadata |
| structured-data-validator | reviewer | — | sickn33/agentic-awesome-skills schema & structured data/structured-data-validator | validates structured data against schema rules |
| text-to-html-converter | builder | — | sickn33/agentic-awesome-skills seo utility/text-to-html-converter | turns plain text into clean HTML |
| text-translator | builder | — | sickn33/agentic-awesome-skills seo utility/text-translator | translates content with meaning and keywords kept |
| title-meta-length-counter | reviewer | — | sickn33/agentic-awesome-skills on-page optimization/title-meta-length-counter | measures title and meta lengths against search limits |
| tools-page-seo-optimizer | builder | — | sickn33/agentic-awesome-skills content seo/tools-page-seo-optimizer | optimizes tool pages for search intent and clicks |
| traffic-potential-calculator | reviewer | — | sickn33/agentic-awesome-skills keyword research/traffic-potential-calculator | estimates traffic potential for a keyword or page |
| trending-keyword-visualizer | builder | — | sickn33/agentic-awesome-skills keyword research/trending-keyword-visualizer | shows trending keywords and their movement |
| url-slug-generator | builder | — | sickn33/agentic-awesome-skills on-page optimization/url-slug-generator | turns page titles into clean, readable URL slugs |
| visibility-index-calculator | reviewer | — | sickn33/agentic-awesome-skills seo performance/visibility-index-calculator | calculates a visibility index from rankings |
| word-count-structure-checker | reviewer | — | sickn33/agentic-awesome-skills content seo/word-count-structure-checker | checks word count and structure for search fit |
| xml-sitemap-visualizer | builder | — | sickn33/agentic-awesome-skills technical seo/xml-sitemap-visualizer | builds or shows an XML sitemap with status |
| onboard | builder | — | sickn33/agentic-awesome-skills learning/onboard | takes a pile of varied project material and produces a cited summary plus a study route |
| cyber-audit | reviewer | — | sickn33/agentic-awesome-skills security/cyber-audit | read-only exposure checks for security advisories, written up as a structured local audit report |
| fedramp-compliance | builder | — | sickn33/agentic-awesome-skills security/fedramp-compliance | implements FedRAMP requirements for federal cloud services with NIST 800-53 controls and continuous monitoring |
| fsi-compliance-checker | reviewer | — | sickn33/agentic-awesome-skills security/fsi-compliance-checker | maps code, architecture and infrastructure changes to control IDs in PCI-DSS v4.0.1 and MAS TRM |
| gdpr-compliance | builder | — | sickn33/agentic-awesome-skills security/gdpr-compliance; alirezarezvani/claude-skills ra-qm-team/skills/gdpr-dsgvo-expert | implements GDPR data-protection requirements with consent management and data-subject rights |
| gdpr-data-handling | builder | — | sickn33/agentic-awesome-skills security/gdpr-data-handling | a practical guide to GDPR-oriented data-processing design, consent management and privacy controls |
| iso27001-compliance | builder | — | sickn33/agentic-awesome-skills security/iso27001-compliance; alirezarezvani/claude-skills ra-qm-team/skills/information-security-manager-iso27001 | implements an ISO 27001 information security management system with ISMS controls and risk management |
| launch-check | reviewer | — | sickn33/agentic-awesome-skills security/launch-check | a bounded pre-launch audit of a live URL for AI-built apps: exposed secret keys and open Supabase or Firebase tables |
| pci-compliance | reviewer | — | sickn33/agentic-awesome-skills security/pci-compliance | reviews payment data flows and engineering control evidence for a scoped PCI assessment |
| privacy-by-design | builder | — | sickn33/agentic-awesome-skills security/privacy-by-design | builds privacy protection into an app from the start when it collects user data |
| security-compliance-compliance-check | reviewer | — | sickn33/agentic-awesome-skills security/security-compliance-compliance-check | checks a system against the regulatory requirements that govern it |
| security-requirement-extraction | builder | — | sickn33/agentic-awesome-skills security/security-requirement-extraction | derives security requirements from threat models and business context |
| soc2-compliance | builder | — | sickn33/agentic-awesome-skills security/soc2-compliance; alirezarezvani/claude-skills ra-qm-team/skills/soc2-compliance | implements SOC 2 Trust Services Criteria: security, availability and processing-integrity controls |
| supply-chain-risk-auditor | reviewer | — | sickn33/agentic-awesome-skills security/supply-chain-risk-auditor | identifies dependencies at heightened risk of exploitation or takeover |
| brand-style | scribe | — | anthropics/knowledge-work-plugins small-business/skills/brand-style | a brand's look and voice held once, so every page and document follows it |
| business-pulse | scribe | — | anthropics/knowledge-work-plugins small-business/skills/business-pulse | one page of cash, sales, pipeline and customers for an owner |
| crm-autopilot | builder | — | anthropics/knowledge-work-plugins small-business/skills/crm-autopilot | the customer record kept current from mail, calendar and calls, without anyone opening it |
| crm-hygiene-check | reviewer | — | anthropics/knowledge-work-plugins sales/skills/crm-hygiene-check | a read-only audit of the record's missing fields, stale dates and wrong stages |
| deal-slip-scenario | aide | — | anthropics/knowledge-work-plugins sales/skills/deal-slip-scenario | what a slipping, shrinking or lost deal does to the number, and what covers it |
| grant-rfp-writer | builder | — | anthropics/knowledge-work-plugins small-business/skills/grant-rfp-writer | the funding calls a business qualifies for found, gated, and the application drafted |
| hiring-screener | reviewer | — | anthropics/knowledge-work-plugins small-business/skills/hiring-screener | applicants ranked against the job's own rubric, with a reply to each drafted |
| inventory-planner | builder | — | anthropics/knowledge-work-plugins small-business/skills/inventory-planner | what to reorder and when, from what is actually selling |
| job-post-builder | scribe | — | anthropics/knowledge-work-plugins small-business/skills/job-post-builder | a hiring packet: the post, the interview guide and the offer letter |
| pipeline-review | reviewer | — | anthropics/knowledge-work-plugins sales/skills/pipeline-review | stage-by-stage pipeline health: coverage, aging, conversion and risk |
| proposal-builder | builder | — | anthropics/knowledge-work-plugins small-business/skills/proposal-builder; alirezarezvani/claude-skills business-growth/skills/contract-and-proposal-writer | a branded, costed proposal made from a discovery call's raw material |
| reactivate | builder | — | anthropics/knowledge-work-plugins small-business/skills/reactivate | customers who quietly stopped buying found, ranked and won back |
| renewal-radar | aide | — | anthropics/knowledge-work-plugins sales/skills/renewal-radar | the renewals coming up, with their timing, risk and room to grow |
| report-builder | builder | — | anthropics/knowledge-work-plugins small-business/skills/report-builder | a plain-English description of a recurring report turned into a report that runs |
| seo-ai-visibility | reviewer | — | anthropics/knowledge-work-plugins small-business/skills/seo-ai-visibility | how a business is found in search and in AI answers, and what to fix |
| compliance-tracking | aide | — | anthropics/knowledge-work-plugins operations/skills/compliance-tracking; alirezarezvani/claude-skills compliance-os/skills/compliance-readiness | which compliance requirements apply tracked, with how ready the evidence is for an audit |
| people-report | scribe | — | anthropics/knowledge-work-plugins human-resources/skills/people-report | headcount, attrition and representation read off the people data, for leadership |
| policy-lookup | aide | — | anthropics/knowledge-work-plugins human-resources/skills/policy-lookup | a company policy found and explained in plain words |
| blog-analyze | reviewer | — | AgriciDaniel/claude-blog skills/blog-analyze | scores one post on content, search, experience, technical and AI-citation readiness |
| blog-audit | reviewer | — | AgriciDaniel/claude-blog skills/blog-audit | a whole blog's health: scores, orphan pages, competing posts and stale content |
| blog-brief | builder | — | AgriciDaniel/claude-blog skills/blog-brief | a brief for one planned post: terms, intent, competitors' gaps and section plan |
| blog-cannibalization | reviewer | — | AgriciDaniel/claude-blog skills/blog-cannibalization | finds posts that compete with each other for the same search terms |
| blog-cluster | builder | — | AgriciDaniel/claude-blog skills/blog-cluster | plans and builds topic clusters around a hub page |
| blog-decay | reviewer | — | AgriciDaniel/claude-blog skills/blog-decay | flags posts whose clicks or impressions fell, with a hint on what to do |
| blog-discourse | aide | — | AgriciDaniel/claude-blog skills/blog-discourse | what people are saying about a topic now, gathered from public conversation |
| blog-geo | reviewer | — | AgriciDaniel/claude-blog skills/blog-geo | audits one post for being quoted by AI answers |
| blog-locale-audit | reviewer | — | AgriciDaniel/claude-blog skills/blog-locale-audit | audits a set of translated posts for parity, hreflang and stale wording |
| blog-schema | builder | — | AgriciDaniel/claude-blog skills/blog-schema | writes and checks a post's structured data |
| blog-seo-check | reviewer | — | AgriciDaniel/claude-blog skills/blog-seo-check | a pass or fail search checklist over a written post |
| blog-taxonomy | builder | — | AgriciDaniel/claude-blog skills/blog-taxonomy | suggests tags and categories, and audits a site's taxonomy |
| geo-proposal | builder | — | zubair-trabzada/geo-seo-claude skills/geo-proposal | a client-ready service proposal built from an audit |
| geo-report-pdf | builder | — | zubair-trabzada/geo-seo-claude skills/geo-report-pdf | a styled PDF of an audit report, from its Markdown |
| geo-schema | builder | — | zubair-trabzada/geo-seo-claude skills/geo-schema | finds, checks and writes structured data for AI discoverability |
| geo-technical | reviewer | — | zubair-trabzada/geo-seo-claude skills/geo-technical | technical search audit with the AI crawler checks added |
| atlassian-admin | builder | — | alirezarezvani/claude-skills project-management/skills/atlassian-admin | administers a Jira and Confluence site: users, groups, permissions, SSO and an audit |
| atlassian-templates | builder | — | alirezarezvani/claude-skills project-management/skills/atlassian-templates | builds reusable Jira and Confluence templates, blueprints and page layouts |
| confluence-expert | builder | — | alirezarezvani/claude-skills project-management/skills/confluence-expert | structures a Confluence space: its page tree, permissions, templates and content audit |
| team-communications | scribe | — | alirezarezvani/claude-skills project-management/skills/team-communications | writes internal updates — status, FAQ, incident and leadership notes — for their audience |
| site-architecture | builder | — | alirezarezvani/claude-skills marketing-skill/skills/site-architecture | URL structure, navigation, internal links and hub pages, read from the sitemap and link graph |
| cmmc-readiness | reviewer | — | alirezarezvani/claude-skills ra-qm-team/cmmc-readiness/skills/cmmc-readiness | prepares a defense supplier for CMMC Level 2 and checks its SPRS score against NIST 800-171 |
| eu-ai-act-specialist | reviewer | — | alirezarezvani/claude-skills ra-qm-team/compliance-team-eu-ai-act/skills/eu-ai-act-specialist | sorts an AI system into its EU AI Act risk tier and its duties by role |
| iso42001-specialist | reviewer | — | alirezarezvani/claude-skills ra-qm-team/compliance-team-iso42001/skills/iso42001-specialist | checks an AI management system against ISO 42001's clauses, risk register and controls |
| cra-readiness | reviewer | — | alirezarezvani/claude-skills ra-qm-team/cra-readiness/skills/cra-readiness | says whether the EU Cyber Resilience Act applies and what it demands before a sale |
| dora-readiness | reviewer | — | alirezarezvani/claude-skills ra-qm-team/dora-readiness/skills/dora-readiness | readies a financial firm for EU DORA's resilience and incident-reporting duties |
| nis2-readiness | reviewer | — | alirezarezvani/claude-skills ra-qm-team/nis2-readiness/skills/nis2-readiness | readies an essential-services firm to report and respond under NIS2 |
| isms-audit-expert | reviewer | — | alirezarezvani/claude-skills ra-qm-team/skills/isms-audit-expert | plans and runs ISO 27001 internal and surveillance audits, nonconformities and all |

### 13-2000 Financial Specialists

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| budgeting-and-forecasting | builder | — | cbrock84/headcount plugins/finance/skills/budgeting-and-forecasting | runs the annual budget, rolling forecast and the variance checks against actuals |
| capital-allocation | aide | — | cbrock84/headcount plugins/finance/skills/capital-allocation; alirezarezvani/claude-skills finance/business-investment-advisor/skills/business-investment-advisor | judges competing uses of limited capital with hurdle rates and payback |
| capital-structure-and-covenants | aide | — | cbrock84/headcount plugins/finance/skills/capital-structure-and-covenants | decides debt versus equity and what that financing then requires |
| chief-financial-officer | aide | — | cbrock84/headcount plugins/finance/skills/chief-financial-officer; alirezarezvani/claude-skills c-level-advisor/skills/cfo-advisor | owns planning, cash, unit economics and the numbers the business runs on |
| cost-accounting | builder | — | cbrock84/headcount plugins/finance/skills/cost-accounting | says what something actually costs across fixed, variable and activity |
| financial-modeling | builder | — | cbrock84/headcount plugins/finance/skills/financial-modeling | builds and stress-tests revenue, cost and driver models for decisions |
| financial-reporting-and-close | builder | — | cbrock84/headcount plugins/finance/skills/financial-reporting-and-close; anthropics/knowledge-work-plugins finance/skills/financial-statements; alirezarezvani/claude-skills finance/month-end-close/skills/month-end-close | runs the period-end close, reconciliations and reporting people read |
| financial-statement-analysis | reviewer | — | cbrock84/headcount plugins/finance/skills/financial-statement-analysis; alirezarezvani/claude-skills finance/skills/financial-analyst | reads statements and says what changed and why, against period and budget |
| internal-controls-and-audit | reviewer | — | cbrock84/headcount plugins/finance/skills/internal-controls-and-audit; anthropics/knowledge-work-plugins finance/skills/audit-support | designs and tests segregation, limits and evidence over financial reporting |
| revenue-recognition | reviewer | — | cbrock84/headcount plugins/finance/skills/revenue-recognition | decides when and how revenue is recognized across contract terms |
| tax | aide | — | cbrock84/headcount plugins/finance/skills/tax | works the tax obligations a growing business faces, from income to payroll |
| treasury-and-liquidity | builder | — | cbrock84/headcount plugins/finance/skills/treasury-and-liquidity | manages cash, runway, working capital and currency exposure |
| unit-economics | builder | — | cbrock84/headcount plugins/finance/skills/unit-economics; alirezarezvani/claude-skills finance/skills/saas-metrics-coach | says whether the business makes money on each customer or unit |
| trade-pipeline | builder | — | The-Swarm-Corporation/AutoHedge | a trading decision as separate steps with structured output between them: a thesis, its quantitative test, position sizing under a risk limit, then an order; execution is the step the Gate holds, never the agent |
| fundamental-analysis | reviewer | — | TauricResearch/TradingAgents; alirezarezvani/claude-skills finance/skills/stock-analysis | reads a company's financials and performance and says what they support |
| technical-analysis | reviewer | — | TauricResearch/TradingAgents | reads price trends and indicators and says what they show |
| news-analysis | reviewer | — | TauricResearch/TradingAgents | weighs news and market events and says what a decision should take in |
| sentiment-analysis | reviewer | — | TauricResearch/TradingAgents | weighs the market's public mood from what people say and write |
| risk-review | reviewer | — | TauricResearch/TradingAgents | checks a proposed decision against risk before it goes further |
| counterparty-channel-discipline | builder | — | affaan-m/ECC skills/counterparty-channel-discipline | counterparty channels kept disciplined: who may speak, on what terms, recorded |
| investor-materials | builder | — | affaan-m/ECC skills/investor-materials | the deck, memo and data room investors read before a decision |
| investor-outreach | builder | — | affaan-m/ECC skills/investor-outreach | investors found and asked, in the order that works |
| audit-log | builder | — | sickn33/agentic-awesome-skills business/audit-log | keeps a log of changes and who made them for audit |
| audit-preparation | builder | — | sickn33/agentic-awesome-skills business/audit-preparation | gets books and evidence ready for an audit |
| backtesting-frameworks | builder | — | sickn33/agentic-awesome-skills business/backtesting-frameworks | frameworks for backtesting trading rules |
| budget-cash-flow | builder | — | sickn33/agentic-awesome-skills business/budget-cash-flow | plans budgets and cash flow |
| clients-accounts | builder | — | sickn33/agentic-awesome-skills business/clients-accounts | keeps client accounts and what they owe |
| credit-cycle-analysis | aide | — | sickn33/agentic-awesome-skills business/credit-cycle-analysis | analyses credit cycles and their turns |
| day-book | builder | — | sickn33/agentic-awesome-skills business/day-book | keeps the day book of money in and out |
| esop-equity-tracker | builder | — | sickn33/agentic-awesome-skills business/esop-equity-tracker | tracks equity and option plans |
| expense-accounting | builder | — | sickn33/agentic-awesome-skills business/expense-accounting | records expenses and keeps them right |
| expense-management | builder | — | sickn33/agentic-awesome-skills business/expense-management | runs expense claims and approvals |
| inventory-stock-reconciliation | builder | — | sickn33/agentic-awesome-skills business/inventory-stock-reconciliation | matches stock records to actual stock |
| invoices-billing | builder | — | sickn33/agentic-awesome-skills business/invoices-billing | raises invoices and chases payment |
| monthly-closing-statements | builder | — | sickn33/agentic-awesome-skills business/monthly-closing-statements; anthropics/knowledge-work-plugins finance/skills/close-management | produces month-end closing statements |
| party-ledger-reconciliation | builder | — | sickn33/agentic-awesome-skills business/party-ledger-reconciliation; anthropics/knowledge-work-plugins finance/skills/reconciliation | reconciles each party's ledger |
| payment-accounting | builder | — | sickn33/agentic-awesome-skills business/payment-accounting | records payments and their entries |
| payments-received | builder | — | sickn33/agentic-awesome-skills business/payments-received | tracks payments received and clears invoices |
| payroll-finance | builder | — | sickn33/agentic-awesome-skills business/payroll-finance | works payroll amounts and finance entries |
| petty-cash-management | builder | — | sickn33/agentic-awesome-skills business/petty-cash-management | manages petty cash and its records |
| purchase-accounting | builder | — | sickn33/agentic-awesome-skills business/purchase-accounting | records purchases and their accounting |
| receipt-accounting | builder | — | sickn33/agentic-awesome-skills business/receipt-accounting | records receipts and their accounting |
| risk-metrics-calculation | builder | — | sickn33/agentic-awesome-skills business/risk-metrics-calculation | calculates risk metrics for decisions |
| salary-benchmarking | aide | — | sickn33/agentic-awesome-skills business/salary-benchmarking | compares pay against market benchmarks |
| salary-wage-accounting | builder | — | sickn33/agentic-awesome-skills business/salary-wage-accounting | records wages and salaries in the books |
| sales-accounting | builder | — | sickn33/agentic-awesome-skills business/sales-accounting | records sales and their accounting |
| tds-booking-payment | builder | — | sickn33/agentic-awesome-skills business/tds-booking-payment | books tax deducted at source payments |
| quant-analyst | aide | — | sickn33/agentic-awesome-skills business/quant-analyst | analyses numbers to answer a business question |
| second-deposit-igaming | builder | — | sickn33/agentic-awesome-skills business/second-deposit-igaming | explores iGaming deposit exports with care for player data |
| axonx | builder | — | sickn33/agentic-awesome-skills finance/axonx | a research plugin and command interface for quantitative work |
| calibrate-first | builder | — | sickn33/agentic-awesome-skills finance/calibrate-first | measures a dataset's detection floor before trusting a signal |
| equibles | builder | — | sickn33/agentic-awesome-skills finance/equibles | queries SEC filings and market data |
| fxmacrodata | builder | — | sickn33/agentic-awesome-skills finance/fxmacrodata | official macro indicators, policy rates and currency data |
| krexa | builder | — | sickn33/agentic-awesome-skills finance/krexa | turns a trading idea into fixed rules and backtests them |
| longbridge | builder | — | sickn33/agentic-awesome-skills finance/longbridge | guide to a separately installed broker integration |
| longbridge-content | builder | — | sickn33/agentic-awesome-skills finance/longbridge-content | news, filings and discussion for listed stocks |
| longbridge-derivatives | builder | — | sickn33/agentic-awesome-skills finance/longbridge-derivatives | derivatives data and work from Longbridge |
| longbridge-fundamentals | builder | — | sickn33/agentic-awesome-skills finance/longbridge-fundamentals | fundamental data for listed companies |
| longbridge-market-data | builder | — | sickn33/agentic-awesome-skills finance/longbridge-market-data | market data from Longbridge |
| longbridge-quant | builder | — | sickn33/agentic-awesome-skills finance/longbridge-quant | quantitative work on Longbridge data |
| nano-settlement-verify | reviewer | — | sickn33/agentic-awesome-skills finance/nano-settlement-verify | checks a Nano payment settled before serving a paid call |
| options-flow-analyzer | builder | — | sickn33/agentic-awesome-skills finance/options-flow-analyzer | analyses options flow |
| traderspy-market-briefing | aide | — | sickn33/agentic-awesome-skills finance/traderspy-market-briefing | briefs the market state |
| traderspy-market-screener | builder | — | sickn33/agentic-awesome-skills finance/traderspy-market-screener | screens markets for what fits |
| traderspy-position-check | reviewer | — | sickn33/agentic-awesome-skills finance/traderspy-position-check | checks a trading position |
| traderspy-smart-money | builder | — | sickn33/agentic-awesome-skills finance/traderspy-smart-money | follows smart-money signals |
| traderspy-trading-signals | builder | — | sickn33/agentic-awesome-skills finance/traderspy-trading-signals | works trading signals |
| warren-buffett | aide | — | sickn33/agentic-awesome-skills finance/warren-buffett | investment judgement in Warren Buffett's manner |
| xvary-stock-research | aide | — | sickn33/agentic-awesome-skills finance/xvary-stock-research | thesis-driven equity analysis from SEC EDGAR |
| yield-intelligence | aide | — | sickn33/agentic-awesome-skills finance/yield-intelligence | dividend, Treasury and REIT income analysis |
| doom-pay | builder | — | sickn33/agentic-awesome-skills payments/doom-pay | self-custodial checkout links and payment receipt checks |
| trading-ledger | builder | — | sickn33/agentic-awesome-skills productivity/trading-ledger | keeps a journal of trades noting why each was made, the plan and the trader's mood |
| trader-scanner | builder | — | Jakeschincariol/day-trader | scans charts for setups such as opening-range breakouts |
| trader-entry | builder | — | Jakeschincariol/day-trader | watches a setup bar by bar and signals when to enter |
| trader-exit | builder | — | Jakeschincariol/day-trader | sets the stop and target before entering |
| trader-alerts | builder | — | Jakeschincariol/day-trader | sets alerts for prices, stops, targets and the market open |
| trader-timemachine | builder | — | Jakeschincariol/day-trader | simulates how a trade could play out from the stock's recent bars before any money is risked |
| trader-news | reviewer | — | Jakeschincariol/day-trader | tracks breaking news and filings for the stocks being watched |
| trader-analyst | reviewer | — | Jakeschincariol/day-trader | reads earnings reports and says what changed |
| trader-pelosi | reviewer | — | Jakeschincariol/day-trader | reads members of Congress's stock-trade disclosures as they're filed |
| cash-flow-snapshot | scribe | — | anthropics/knowledge-work-plugins small-business/skills/cash-flow-snapshot | the cash position and what it will be over the weeks ahead |
| month-end-prep | reviewer | — | anthropics/knowledge-work-plugins small-business/skills/month-end-prep | the books reconciled against what the payment services settled |
| tax-season-organizer | builder | — | anthropics/knowledge-work-plugins small-business/skills/tax-season-organizer | the quarterly estimate worked out, or the filing's papers assembled |
| journal-entry | scribe | — | anthropics/knowledge-work-plugins finance/skills/journal-entry | journal entries with their debits, credits and supporting detail, ready to post |
| variance-analysis | builder | — | anthropics/knowledge-work-plugins finance/skills/variance-analysis | a variance broken into its drivers and told as a story, with a waterfall |
| passive-deal-screener | reviewer | — | alirezarezvani/claude-skills finance/skills/passive-deal-screener | screens a private deal offered to a passive investor, fees and all |
| research-finance | builder | — | alirezarezvani/claude-skills research-ops/skills/research-finance | builds an R&D programme's budget and tracks burn against its milestones |

## 15-0000 Computer and Mathematical Occupations

### 15-1200 Computer Occupations

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| characterization-testing | reviewer | — | erkamyaman/rust-anything skills/rust-anything | proves a change left a program's behaviour alone: records what it does first, replays the recordings after every step, done only at zero mismatches |
| test-first | builder | built | mattpocock/skills tdd (b0618bc) | a feature or fix built test first, one thin slice at a time, checking behaviour |
| diagnose | builder | built | mattpocock/skills diagnosing-bugs (b0618bc) | a hard bug found from a fast signal that fails on it, then fixed |
| review | reviewer | built | mattpocock/skills code-review (b0618bc) | a change reviewed against the project's standards and against its spec |
| codebase-design | builder | — | mattpocock/skills codebase-design | deep modules, clean seams |
| prototype | builder | — | mattpocock/skills prototype | a throwaway build to answer one design question — his spike |
| pr | reviewer | — | mattpocock/skills pr | the evidence a change must show and the merge-danger call; the pull-request body falls away |
| inspect-without-source | builder | — | morluto/rea .agents/skills/reverse-engineer-anything | reading a tool's evidence: observation, inference and unknown kept apart, each piece cited, static analysis never claimed as execution, the target asked for and never chosen |
| ai-workflow-architect | builder | — | cbrock84/headcount plugins/technology/skills/ai-workflow-architect | designs automations and agent workflows for work worth automating |
| api-design | builder | — | cbrock84/headcount plugins/technology/skills/api-design | designs interfaces that survive their consumers |
| branch-and-worktree-workflow | builder | — | cbrock84/headcount plugins/technology/skills/branch-and-worktree-workflow | isolates work in its own branch or worktree and integrates cleanly |
| chief-technology-officer | aide | — | cbrock84/headcount plugins/technology/skills/chief-technology-officer; alirezarezvani/claude-skills c-level-advisor/skills/cto-advisor | owns architecture, delivery, infrastructure and data platform |
| cloud-infrastructure | builder | — | cbrock84/headcount plugins/technology/skills/cloud-infrastructure; alirezarezvani/claude-skills engineering-team/skills/aws-solution-architect; alirezarezvani/claude-skills engineering-team/skills/azure-cloud-architect; alirezarezvani/claude-skills engineering-team/skills/gcp-cloud-architect | designs and runs cloud infrastructure as code with isolation and cost in view |
| code-review | reviewer | — | cbrock84/headcount plugins/technology/skills/code-review; anthropics/knowledge-work-plugins engineering/skills/code-review; alirezarezvani/claude-skills engineering-team/skills/code-reviewer; DietrichGebert/ponytail skills/ponytail-review | reviews a change for correctness, design and risk, and answers feedback |
| completion-verification | reviewer | — | cbrock84/headcount plugins/technology/skills/completion-verification | verifies work is complete by running its checks and reading the output |
| data-migration | builder | — | cbrock84/headcount plugins/technology/skills/data-migration | moves data between systems without loss or corruption |
| implementation-planning | aide | — | cbrock84/headcount plugins/technology/skills/implementation-planning | turns a spec into an executable plan and drives it through review |
| observability-and-reliability | builder | — | cbrock84/headcount plugins/technology/skills/observability-and-reliability | makes systems debuggable with instrumenting and honest alerting |
| parallel-agent-delivery | builder | — | cbrock84/headcount plugins/technology/skills/parallel-agent-delivery | splits work across agents with disjoint surfaces that merge cleanly |
| prompt-optimizer | builder | — | cbrock84/headcount plugins/technology/skills/prompt-optimizer; alirezarezvani/claude-skills engineering-team/skills/senior-prompt-engineer; alirezarezvani/claude-skills marketing-skill/skills/prompt-engineer-toolkit | turns rough intent into reliable prompts by fixing inconsistency |
| release-and-deployment | builder | — | cbrock84/headcount plugins/technology/skills/release-and-deployment | ships changes with pipelines, flags, rollback and database steps |
| skill-authoring | builder | — | cbrock84/headcount plugins/technology/skills/skill-authoring; anthropics/skills skills/skill-creator | writes agent skills that trigger at the right moments |
| solution-architecture | aide | — | cbrock84/headcount plugins/technology/skills/solution-architecture; alirezarezvani/claude-skills engineering-team/skills/senior-architect | designs system boundaries and records why the trade-offs hold |
| solution-exploration | aide | — | cbrock84/headcount plugins/technology/skills/solution-exploration | explores the problem and its approaches before code is written |
| systematic-debugging | builder | — | cbrock84/headcount plugins/technology/skills/systematic-debugging | finds the root cause before proposing a fix |
| technical-debt-management | aide | — | cbrock84/headcount plugins/technology/skills/technical-debt-management | makes debt visible, quantified and decidable in business terms |
| test-driven-development | builder | — | cbrock84/headcount plugins/technology/skills/test-driven-development; alirezarezvani/claude-skills engineering-team/skills/tdd-guide | writes the failing test first, then the smallest passing code |
| access-and-identity | reviewer | — | cbrock84/headcount plugins/security/skills/access-and-identity; mukul975/Anthropic-Cybersecurity-Skills skills/performing-service-account-audit | audits who can reach what, from authentication to credentials |
| chief-information-security-officer | aide | — | cbrock84/headcount plugins/security/skills/chief-information-security-officer; alirezarezvani/claude-skills c-level-advisor/skills/ciso-advisor | owns the security posture and the authority to stop work at risk |
| data-protection-and-encryption | reviewer | — | cbrock84/headcount plugins/security/skills/data-protection-and-encryption; mukul975/Anthropic-Cybersecurity-Skills skills/implementing-gdpr-data-protection-controls; mukul975/Anthropic-Cybersecurity-Skills skills/implementing-aes-encryption-for-data-at-rest | reviews how data is classified, encrypted in transit and at rest |
| detection-and-monitoring | builder | — | cbrock84/headcount plugins/security/skills/detection-and-monitoring; mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-linux-audit-logs-for-intrusion | builds logging and detections that notice an attack in progress |
| incident-response | builder | — | cbrock84/headcount plugins/security/skills/incident-response; mukul975/Anthropic-Cybersecurity-Skills skills/implementing-ot-incident-response-playbook; anthropics/knowledge-work-plugins engineering/skills/incident-response; alirezarezvani/claude-skills engineering-team/skills/incident-response | runs a security incident from triage through closure and review |
| security-architecture-review | reviewer | — | cbrock84/headcount plugins/security/skills/security-architecture-review | reviews a design for security before it ships |
| threat-modeling | reviewer | — | cbrock84/headcount plugins/security/skills/threat-modeling; mukul975/Anthropic-Cybersecurity-Skills skills/performing-threat-modeling-with-owasp-threat-dragon; alirezarezvani/claude-skills engineering-team/skills/senior-security | finds the assets, entry points and trust boundaries worth attacking |
| vulnerability-management | reviewer | — | cbrock84/headcount plugins/security/skills/vulnerability-management; mukul975/Anthropic-Cybersecurity-Skills skills/performing-ot-vulnerability-assessment-with-claroty | tracks weaknesses from discovery to confirmed fix by exploitability |
| backup-and-recovery | builder | — | cbrock84/headcount plugins/it-operations/skills/backup-and-recovery | protects and proves restores with coverage, retention and tests |
| chief-information-officer | aide | — | cbrock84/headcount plugins/it-operations/skills/chief-information-officer | runs the technology the company works on, its quality and spend |
| cloud-administration | builder | — | cbrock84/headcount plugins/it-operations/skills/cloud-administration; alirezarezvani/claude-skills engineering-team/skills/ms365-tenant-manager | administers tenants, the SaaS estate and who owns each app |
| collaboration-platform-administration | builder | — | cbrock84/headcount plugins/it-operations/skills/collaboration-platform-administration | administers email, chat, meeting and file platforms with mail authentication |
| endpoint-management | builder | — | cbrock84/headcount plugins/it-operations/skills/endpoint-management | manages devices through enrollment, patching and lost-device handling |
| identity-lifecycle-administration | builder | — | cbrock84/headcount plugins/it-operations/skills/identity-lifecycle-administration | runs joiner, mover and leaver provisioning to full deprovisioning |
| it-asset-management | builder | — | cbrock84/headcount plugins/it-operations/skills/it-asset-management | tracks hardware and software from procurement to disposal |
| network-administration | builder | — | cbrock84/headcount plugins/it-operations/skills/network-administration | designs and runs segmentation, remote access and DNS |
| service-desk | builder | — | cbrock84/headcount plugins/it-operations/skills/service-desk | runs intake, triage and escalation with metrics that improve service |
| systems-administration | builder | — | cbrock84/headcount plugins/it-operations/skills/systems-administration | runs servers with patching, baselines, change control and capacity |
| telephony-and-conferencing | builder | — | cbrock84/headcount plugins/it-operations/skills/telephony-and-conferencing | runs voice, meetings and emergency calling obligations |
| virtualization-operations | builder | — | cbrock84/headcount plugins/it-operations/skills/virtualization-operations | runs the hypervisor layer with capacity, snapshots and resilience |
| brand-identity | builder | — | cbrock84/headcount plugins/product/skills/brand-identity; nextlevelbuilder/ui-ux-pro-max-skill .claude/skills/brand | defines logo, palette and type with guidelines that keep expression consistent |
| design-styles | builder | — | cbrock84/headcount plugins/product/skills/design-styles | applies a deliberate visual direction to an interface |
| design-system | builder | — | cbrock84/headcount plugins/product/skills/design-system; anthropics/knowledge-work-plugins design/skills/design-system; nextlevelbuilder/ui-ux-pro-max-skill .claude/skills/design-system; alirezarezvani/claude-skills product-team/skills/ui-design-system | builds the tokens, component contracts and rules a product is assembled from |
| interface-craft | builder | — | cbrock84/headcount plugins/product/skills/interface-craft | raises an interface's layout, hierarchy, type and density |
| interface-redesign | builder | — | cbrock84/headcount plugins/product/skills/interface-redesign | upgrades an existing interface to a higher standard in place |
| presentation-design | builder | — | cbrock84/headcount plugins/product/skills/presentation-design | designs decks and one-pagers that carry an argument |
| ux-product-auditor | reviewer | — | cbrock84/headcount plugins/product/skills/ux-product-auditor | ties usability and conversion findings to outcomes and fixes |
| visual-reference-generation | builder | — | cbrock84/headcount plugins/product/skills/visual-reference-generation | makes screen concepts and flows from a brief before implementation |
| ai-ml-governance | reviewer | — | cbrock84/headcount plugins/data-analytics/skills/ai-ml-governance | governs models in production with intended use, evaluation, monitoring and oversight |
| business-intelligence | builder | — | cbrock84/headcount plugins/data-analytics/skills/business-intelligence | builds reporting and self-serve analytics people actually use |
| chief-data-officer | aide | — | cbrock84/headcount plugins/data-analytics/skills/chief-data-officer; alirezarezvani/claude-skills c-level-advisor/chief-data-officer-advisor/skills/chief-data-officer-advisor | owns data as an asset: governance, quality, warehouse and model oversight |
| data-engineering | builder | — | cbrock84/headcount plugins/data-analytics/skills/data-engineering; alirezarezvani/claude-skills engineering-team/skills/senior-data-engineer; alirezarezvani/claude-skills engineering-team/snowflake-development/skills/snowflake-development | builds and runs reliable data pipelines |
| data-governance | reviewer | — | cbrock84/headcount plugins/data-analytics/skills/data-governance | sets ownership, definitions, quality, access and lineage for data |
| accessibility | builder | — | affaan-m/ECC skills/accessibility | software made usable by people with disabilities, held to standards |
| agent-eval | builder | — | affaan-m/ECC skills/agent-eval | builds and runs the measurements that show how an agent performs |
| agent-payment-x402 | builder | — | affaan-m/ECC skills/agent-payment-x402 | works the x402 payment flow for agents |
| agent-security-hardening | builder | — | affaan-m/ECC skills/agent-security-hardening | hardens an agent against attack and misuse |
| agent-self-evaluation | aide | — | affaan-m/ECC skills/agent-self-evaluation | questions its own work before it is handed over |
| agent-sort | builder | — | affaan-m/ECC skills/agent-sort | sorts and ranks what agents take on next |
| agentic-engineering | builder | — | affaan-m/ECC skills/agentic-engineering | builds systems that act through agents |
| agentic-os | builder | — | affaan-m/ECC skills/agentic-os | an operating layer for running many agents |
| ai-first-engineering | builder | — | affaan-m/ECC skills/ai-first-engineering | engineering where the model is the first part, not an add-on |
| ai-regression-testing | builder | — | affaan-m/ECC skills/ai-regression-testing | tests that a model's answers hold across changes |
| android-clean-architecture | builder | — | affaan-m/ECC skills/android-clean-architecture | clean architecture applied to Android apps |
| angular-developer | builder | — | affaan-m/ECC skills/angular-developer | Angular apps built to its own patterns |
| api-connector-builder | builder | — | affaan-m/ECC skills/api-connector-builder | connectors that talk to an outside API |
| architecture-decision-records | builder | — | affaan-m/ECC skills/architecture-decision-records | keeps the records of why a design was chosen |
| automation-audit-ops | reviewer | — | affaan-m/ECC skills/automation-audit-ops | audits running automations for safety, cost and effect |
| backend-patterns | builder | — | affaan-m/ECC skills/backend-patterns; alirezarezvani/claude-skills engineering-team/skills/senior-backend | the shared patterns a back end is built on |
| benchmark-methodology | aide | — | affaan-m/ECC skills/benchmark-methodology | the method of a fair benchmark, before it is run |
| benchmark-optimization-loop | builder | — | affaan-m/ECC skills/benchmark-optimization-loop | turns benchmark runs into a loop that improves the system |
| benchmark | builder | — | affaan-m/ECC skills/benchmark | measures a system against a fixed yardstick |
| bengali-nlp | builder | — | affaan-m/ECC skills/bengali-nlp | language work on Bengali text |
| brownfield-retrospective | aide | — | affaan-m/ECC skills/brownfield-retrospective | reads a live codebase and plans the changes it can take |
| browser-qa | builder | — | affaan-m/ECC skills/browser-qa | checks software in the browser, the way a user meets it |
| bun-runtime | builder | — | affaan-m/ECC skills/bun-runtime | the Bun runtime and its tooling |
| canary-watch | builder | — | affaan-m/ECC skills/canary-watch | watches a canary release and catches its regressions |
| change-impact | aide | — | affaan-m/ECC skills/change-impact | names the parts of a system a change will touch |
| cisco-ios-patterns | builder | — | affaan-m/ECC skills/cisco-ios-patterns | the patterns for configuring Cisco IOS gear |
| click-path-audit | reviewer | — | affaan-m/ECC skills/click-path-audit | walks the paths users click and finds where they stall |
| clickhouse-io | builder | — | affaan-m/ECC skills/clickhouse-io | ClickHouse, the columnar database, put to work |
| code-tour | builder | — | affaan-m/ECC skills/code-tour; alirezarezvani/claude-skills engineering/code-tour/skills/code-tour | leads a walk through unfamiliar code and explains it |
| codebase-onboarding | builder | — | affaan-m/ECC skills/codebase-onboarding; alirezarezvani/claude-skills engineering/skills/codebase-onboarding | the path a newcomer into a codebase takes |
| coding-standards | aide | — | affaan-m/ECC skills/coding-standards | sets and guards the standards a codebase is held to |
| compose-multiplatform-patterns | builder | — | affaan-m/ECC skills/compose-multiplatform-patterns | Compose UI across the platforms that share it |
| config-gc | builder | — | affaan-m/ECC skills/config-gc | clears out configuration that is no longer used |
| connections-optimizer | builder | — | affaan-m/ECC skills/connections-optimizer | trims connections and pooling to their least cost |
| content-hash-cache-pattern | builder | — | affaan-m/ECC skills/content-hash-cache-pattern | a cache keyed by content hash so stale never serves |
| context-and-decisions | aide | — | affaan-m/ECC skills/context-and-decisions | the context and decisions a piece of work carries |
| context-budget | builder | — | affaan-m/ECC skills/context-budget | spends a model's context on what earns its place |
| contract-first | builder | — | affaan-m/ECC skills/contract-first | the contract written and agreed before the code |
| cost-aware-llm-pipeline | builder | — | affaan-m/ECC skills/cost-aware-llm-pipeline | a model pipeline that knows what each call costs |
| cost-tracking | builder | — | affaan-m/ECC skills/cost-tracking | follows what a system costs as it runs |
| council-multi-model | builder | — | affaan-m/ECC skills/council-multi-model | several models weighed together on one decision |
| council | builder | — | affaan-m/ECC skills/council | models in council, challenged before a decision |
| cpp-coding-standards | aide | — | affaan-m/ECC skills/cpp-coding-standards | the standards a C++ codebase is held to |
| cpp-testing | builder | — | affaan-m/ECC skills/cpp-testing | tests for C++ code, written and run |
| csharp-testing | builder | — | affaan-m/ECC skills/csharp-testing | tests for C# code, written and run |
| dart-flutter-patterns | builder | — | affaan-m/ECC skills/dart-flutter-patterns | the patterns Dart and Flutter share |
| dashboard-builder | builder | — | affaan-m/ECC skills/dashboard-builder; abdiraimov-otabek/dashboard-design-skill skills/dashboard-design | a dashboard that shows the numbers that matter |
| data-scraper-agent | builder | — | affaan-m/ECC skills/data-scraper-agent; alirezarezvani/claude-skills engineering/universal-scraping-architect/skills/universal-scraping-architect | an agent that pulls data from its sources |
| data-throughput-accelerator | builder | — | affaan-m/ECC skills/data-throughput-accelerator | finds where data slows and widens the pipe |
| database-migrations | builder | — | affaan-m/ECC skills/database-migrations | schema changes written, ordered and rolled forward |
| defi-amm-security | builder | — | affaan-m/ECC skills/defi-amm-security | the risks of DeFi's automated markets, found first |
| deployment-patterns | builder | — | affaan-m/ECC skills/deployment-patterns | the patterns software is shipped under |
| django-celery | builder | — | affaan-m/ECC skills/django-celery | Celery's queued work inside a Django app |
| django-patterns | builder | — | affaan-m/ECC skills/django-patterns | the patterns a Django app is built on |
| django-security | builder | — | affaan-m/ECC skills/django-security | Django's security held unbroken |
| dmux-workflows | builder | — | affaan-m/ECC skills/dmux-workflows | multiplexed terminal sessions as a workflow |
| docker-patterns | builder | — | affaan-m/ECC skills/docker-patterns; alirezarezvani/claude-skills engineering/docker-development/skills/docker-development | images and containers built to the patterns that hold |
| docs-governance | aide | — | affaan-m/ECC skills/docs-governance | keeps the docs truthful, current and owned |
| documentation-lookup | builder | — | affaan-m/ECC skills/documentation-lookup | finds the doc that answers, fast |
| dotnet-patterns | builder | — | affaan-m/ECC skills/dotnet-patterns | the patterns .NET applications share |
| e2e-testing | builder | — | affaan-m/ECC skills/e2e-testing | the whole flow tested as a user walks it |
| email-ops | builder | — | affaan-m/ECC skills/email-ops | email sent, routed and observed |
| enterprise-agent-ops | builder | — | affaan-m/ECC skills/enterprise-agent-ops | agents run at the scale of a whole company |
| error-handling | builder | — | affaan-m/ECC skills/error-handling | errors caught, named and dealt with the same way everywhere |
| esign-field-placement | builder | — | affaan-m/ECC skills/esign-field-placement | signature fields placed where they hold |
| evm-token-decimals | builder | — | affaan-m/ECC skills/evm-token-decimals | token decimals on EVM chains, got right |
| exa-search | builder | — | affaan-m/ECC skills/exa-search | Exa's semantic search put to work |
| fal-ai-media | builder | — | affaan-m/ECC skills/fal-ai-media | fal.ai's models for generated media |
| fastapi-patterns | builder | — | affaan-m/ECC skills/fastapi-patterns | the patterns a FastAPI service is built on |
| flox-environments | builder | — | affaan-m/ECC skills/flox-environments | Flox environments, reproducible as built |
| foundation-models-on-device | builder | — | affaan-m/ECC skills/foundation-models-on-device | foundation models run on the device itself |
| frontend-a11y | builder | — | affaan-m/ECC skills/frontend-a11y; alirezarezvani/claude-skills engineering-team/a11y-audit/skills/a11y-audit | the front end made accessible |
| frontend-patterns | builder | — | affaan-m/ECC skills/frontend-patterns | the patterns a front end is built on |
| fsharp-testing | builder | — | affaan-m/ECC skills/fsharp-testing | tests for F# code, written and run |
| generating-python-installer | builder | — | affaan-m/ECC skills/generating-python-installer | a Python app turned into an installer |
| git-workflow | builder | — | affaan-m/ECC skills/git-workflow | the git habits a team works under |
| github-ops | builder | — | affaan-m/ECC skills/github-ops | GitHub repos and workflows operated |
| golang-patterns | builder | — | affaan-m/ECC skills/golang-patterns | the patterns Go code is built on |
| golang-testing | builder | — | affaan-m/ECC skills/golang-testing | tests for Go code, written and run |
| google-workspace-ops | builder | — | affaan-m/ECC skills/google-workspace-ops; alirezarezvani/claude-skills engineering-team/google-workspace-cli/skills/google-workspace-cli | Google Workspace administered |
| growth-log | builder | — | affaan-m/ECC skills/growth-log | the growth log kept and read back |
| healthcare-cdss-patterns | builder | — | affaan-m/ECC skills/healthcare-cdss-patterns | clinical decision support built to its patterns |
| healthcare-emr-patterns | builder | — | affaan-m/ECC skills/healthcare-emr-patterns | electronic medical records built to their patterns |
| healthcare-phi-compliance | reviewer | — | affaan-m/ECC skills/healthcare-phi-compliance | protected health information kept guarded |
| hermes-imports | builder | — | affaan-m/ECC skills/hermes-imports | Hermes imports worked through |
| hexagonal-architecture | builder | — | affaan-m/ECC skills/hexagonal-architecture | the core kept apart from its ports and adapters |
| hipaa-compliance | reviewer | — | affaan-m/ECC skills/hipaa-compliance | software held to HIPAA's rules |
| homelab-network-readiness | builder | — | affaan-m/ECC skills/homelab-network-readiness | a homelab network made ready |
| homelab-network-setup | builder | — | affaan-m/ECC skills/homelab-network-setup | a homelab network set up from bare metal |
| homelab-pihole-dns | builder | — | affaan-m/ECC skills/homelab-pihole-dns | Pi-hole DNS run at home |
| homelab-vlan-segmentation | builder | — | affaan-m/ECC skills/homelab-vlan-segmentation | a home network segmented with VLANs |
| homelab-wireguard-vpn | builder | — | affaan-m/ECC skills/homelab-wireguard-vpn | WireGuard VPN run from home |
| i18n-sync | builder | — | affaan-m/ECC skills/i18n-sync | translations kept in step across locales |
| inherit-legacy-style | builder | — | affaan-m/ECC skills/inherit-legacy-style | new code that matches the old code's style |
| intent-driven-development | builder | — | affaan-m/ECC skills/intent-driven-development | work driven from intent, not a full spec |
| iterative-retrieval | builder | — | affaan-m/ECC skills/iterative-retrieval | retrieval that comes back better each round |
| java-coding-standards | aide | — | affaan-m/ECC skills/java-coding-standards | the standards a Java codebase is held to |
| jira-integration | builder | — | affaan-m/ECC skills/jira-integration; alirezarezvani/claude-skills project-management/skills/jira-expert | Jira wired into the work |
| jpa-patterns | builder | — | affaan-m/ECC skills/jpa-patterns | the patterns JPA persistence is built on |
| knowledge-ops | builder | — | affaan-m/ECC skills/knowledge-ops; alirezarezvani/claude-skills business-operations/skills/knowledge-ops | knowledge kept, found and current |
| kotlin-coroutines-flows | builder | — | affaan-m/ECC skills/kotlin-coroutines-flows | coroutines and flows done the Kotlin way |
| kotlin-exposed-patterns | builder | — | affaan-m/ECC skills/kotlin-exposed-patterns | the patterns Kotlin Exposed is built on |
| kotlin-ktor-patterns | builder | — | affaan-m/ECC skills/kotlin-ktor-patterns | the patterns a Ktor service is built on |
| kotlin-patterns | builder | — | affaan-m/ECC skills/kotlin-patterns | the patterns Kotlin code is built on |
| kotlin-testing | builder | — | affaan-m/ECC skills/kotlin-testing | tests for Kotlin code, written and run |
| kubernetes-patterns | builder | — | affaan-m/ECC skills/kubernetes-patterns | the patterns Kubernetes workloads run under |
| laravel-patterns | builder | — | affaan-m/ECC skills/laravel-patterns | the patterns a Laravel app is built on |
| laravel-plugin-discovery | builder | — | affaan-m/ECC skills/laravel-plugin-discovery | Laravel plugins discovered, not declared |
| laravel-security | builder | — | affaan-m/ECC skills/laravel-security | Laravel's security held unbroken |
| latency-critical-systems | builder | — | affaan-m/ECC skills/latency-critical-systems | systems built where the deadline is the spec |
| living-docs-governance | aide | — | affaan-m/ECC skills/living-docs-governance | docs that change as the system changes |
| llm-trading-agent-security | builder | — | affaan-m/ECC skills/llm-trading-agent-security | the risks of a trading agent that thinks, closed |
| loop-design-check | reviewer | — | affaan-m/ECC skills/loop-design-check | an agent loop's design checked before it runs |
| mailtrap-email-integration | builder | — | affaan-m/ECC skills/mailtrap-email-integration | Mailtrap wired in for email under test |
| mcp-server-patterns | builder | — | affaan-m/ECC skills/mcp-server-patterns | the patterns an MCP server is built on |
| messages-ops | builder | — | affaan-m/ECC skills/messages-ops | messages routed and observed |
| ml-adoption-playbook | aide | — | affaan-m/ECC skills/ml-adoption-playbook | the playbook a team adopts machine learning under |
| mle-workflow | builder | — | affaan-m/ECC skills/mle-workflow | the machine learning engineer's loop, end to end |
| module-governance | aide | — | affaan-m/ECC skills/module-governance | modules owned, bounded and depended on |
| module-regression | builder | — | affaan-m/ECC skills/module-regression | a module tested alone against regressions |
| mybatis-patterns | builder | — | affaan-m/ECC skills/mybatis-patterns | the patterns MyBatis persistence is built on |
| mysql-patterns | builder | — | affaan-m/ECC skills/mysql-patterns | the patterns a MySQL database is run under |
| nestjs-patterns | builder | — | affaan-m/ECC skills/nestjs-patterns | the patterns a NestJS app is built on |
| netmiko-ssh-automation | builder | — | affaan-m/ECC skills/netmiko-ssh-automation | network gear driven over SSH with Netmiko |
| network-bgp-diagnostics | builder | — | affaan-m/ECC skills/network-bgp-diagnostics | BGP trouble found and named |
| network-config-validation | builder | — | affaan-m/ECC skills/network-config-validation | network configuration validated before it ships |
| network-interface-health | builder | — | affaan-m/ECC skills/network-interface-health | interfaces watched and their troubles named |
| nextjs-turbopack | builder | — | affaan-m/ECC skills/nextjs-turbopack | Next.js on Turbopack's fast build |
| nodejs-keccak256 | builder | — | affaan-m/ECC skills/nodejs-keccak256 | keccak256 in Node.js, got right |
| nutrient-document-processing | builder | — | affaan-m/ECC skills/nutrient-document-processing | documents processed with Nutrient's SDK |
| nuxt4-patterns | builder | — | affaan-m/ECC skills/nuxt4-patterns | the patterns a Nuxt 4 app is built on |
| opensource-pipeline | builder | — | affaan-m/ECC skills/opensource-pipeline | open source contributions moved through one pipeline |
| osint-investigation | builder | — | affaan-m/ECC skills/osint-investigation | an investigation built from open sources |
| parallel-execution-optimizer | builder | — | affaan-m/ECC skills/parallel-execution-optimizer | work parallelized where it pays |
| perl-patterns | builder | — | affaan-m/ECC skills/perl-patterns | the patterns Perl code is built on |
| perl-security | builder | — | affaan-m/ECC skills/perl-security | Perl's security held unbroken |
| perl-testing | builder | — | affaan-m/ECC skills/perl-testing | tests for Perl code, written and run |
| plan-canvas | aide | — | affaan-m/ECC skills/plan-canvas | a plan laid out on one canvas before work starts |
| plan-orchestrate | builder | — | affaan-m/ECC skills/plan-orchestrate | a plan carried across the steps that depend on each other |
| plankton-code-quality | builder | — | affaan-m/ECC skills/plankton-code-quality | code quality measured on the little things |
| postgres-patterns | builder | — | affaan-m/ECC skills/postgres-patterns | the patterns a PostgreSQL database is run under |
| prediction-market-oracle-research | builder | — | affaan-m/ECC skills/prediction-market-oracle-research | oracles for prediction markets, researched |
| prisma-patterns | builder | — | affaan-m/ECC skills/prisma-patterns | the patterns Prisma is built on |
| product-capability | builder | — | affaan-m/ECC skills/product-capability | a product capability built out in the software |
| product-lens | aide | — | affaan-m/ECC skills/product-lens | work seen through what the product needs |
| production-audit | reviewer | — | affaan-m/ECC skills/production-audit | production audited for what will fail next |
| project-flow-ops | builder | — | affaan-m/ECC skills/project-flow-ops | the project's flow kept moving |
| prompt-caching-strategy | builder | — | affaan-m/ECC skills/prompt-caching-strategy | prompts cached to save the cost of asking twice |
| python-patterns | builder | — | affaan-m/ECC skills/python-patterns | the patterns Python code is built on |
| python-testing | builder | — | affaan-m/ECC skills/python-testing | tests for Python code, written and run |
| pytorch-patterns | builder | — | affaan-m/ECC skills/pytorch-patterns | the patterns PyTorch models are built on |
| quarkus-patterns | builder | — | affaan-m/ECC skills/quarkus-patterns | the patterns a Quarkus app is built on |
| quarkus-security | builder | — | affaan-m/ECC skills/quarkus-security | Quarkus's security held unbroken |
| rails-patterns | builder | — | affaan-m/ECC skills/rails-patterns | the patterns a Rails app is built on |
| react-native-patterns | builder | — | affaan-m/ECC skills/react-native-patterns | the patterns React Native apps are built on |
| react-patterns | builder | — | affaan-m/ECC skills/react-patterns | the patterns React is built on |
| react-performance | builder | — | affaan-m/ECC skills/react-performance | React kept fast where renders are costly |
| react-testing | builder | — | affaan-m/ECC skills/react-testing; alirezarezvani/claude-skills engineering-team/skills/senior-qa | tests for React code, written and run |
| recsys-pipeline-architect | builder | — | affaan-m/ECC skills/recsys-pipeline-architect | recommendation pipelines architected end to end |
| recursive-decision-ledger | builder | — | affaan-m/ECC skills/recursive-decision-ledger | decisions kept in a ledger that reads itself |
| redis-patterns | builder | — | affaan-m/ECC skills/redis-patterns | the patterns Redis is run under |
| regex-vs-llm-structured-text | builder | — | affaan-m/ECC skills/regex-vs-llm-structured-text | knows when the regex and when the model reads the text |
| repo-scan | reviewer | — | affaan-m/ECC skills/repo-scan | a repository scanned for what is wrong or secret |
| research-ops | builder | — | affaan-m/ECC skills/research-ops | the research workflow operated |
| rules-distill | builder | — | affaan-m/ECC skills/rules-distill | rules distilled from what has worked |
| rust-patterns | builder | — | affaan-m/ECC skills/rust-patterns | the patterns Rust code is built on |
| rust-testing | builder | — | affaan-m/ECC skills/rust-testing | tests for Rust code, written and run |
| safety-guard | reviewer | — | affaan-m/ECC skills/safety-guard | unsafe behaviour caught before it acts |
| santa-method | builder | — | affaan-m/ECC skills/santa-method | work delivered the Santa method's way |
| scientific-db-pubmed-database | builder | — | affaan-m/ECC skills/scientific-db-pubmed-database | PubMed built and queried |
| scientific-db-uspto-database | builder | — | affaan-m/ECC skills/scientific-db-uspto-database | USPTO built and queried |
| scientific-pkg-gget | builder | — | affaan-m/ECC skills/scientific-pkg-gget | gget's scientific data retrieval at work |
| scientific-thinking-literature-review | builder | — | affaan-m/ECC skills/scientific-thinking-literature-review | a literature review done like a scientist |
| scientific-thinking-scholar-evaluation | reviewer | — | affaan-m/ECC skills/scientific-thinking-scholar-evaluation | scholars judged by their record, not their noise |
| search-first | builder | — | affaan-m/ECC skills/search-first | the existing answer found before a new one is built |
| security-bounty-hunter | reviewer | — | affaan-m/ECC skills/security-bounty-hunter | the bounty hunter's hunt for what is broken |
| security-scan | reviewer | — | affaan-m/ECC skills/security-scan | a system scanned for security weaknesses |
| social-graph-ranker | builder | — | affaan-m/ECC skills/social-graph-ranker | a social graph turned into a ranking |
| springboot-patterns | builder | — | affaan-m/ECC skills/springboot-patterns | the patterns a Spring Boot app is built on |
| springboot-security | builder | — | affaan-m/ECC skills/springboot-security | Spring Boot's security held unbroken |
| story-lifecycle | builder | — | affaan-m/ECC skills/story-lifecycle | a user story carried through its whole life |
| strategic-compact | aide | — | affaan-m/ECC skills/strategic-compact | strategy compressed to its load-bearing points |
| swift-actor-persistence | builder | — | affaan-m/ECC skills/swift-actor-persistence | Swift actors and what their state keeps |
| swift-concurrency-6-2 | builder | — | affaan-m/ECC skills/swift-concurrency-6-2 | Swift 6.2 concurrency used squarely |
| swift-protocol-di-testing | builder | — | affaan-m/ECC skills/swift-protocol-di-testing | dependency injection tested through Swift protocols |
| swiftui-patterns | builder | — | affaan-m/ECC skills/swiftui-patterns | the patterns SwiftUI is built on |
| taste-application | builder | — | affaan-m/ECC skills/taste-application | taste applied, not just talked about |
| taste-distillation | builder | — | affaan-m/ECC skills/taste-distillation | taste distilled into reusable judgment |
| taste | builder | — | affaan-m/ECC skills/taste | the judgment that knows good when it sees it |
| terminal-opener | builder | — | affaan-m/ECC skills/terminal-opener | the right terminal opened in the right place |
| terminal-ops | builder | — | affaan-m/ECC skills/terminal-ops | terminal sessions operated |
| test-collaboration | builder | — | affaan-m/ECC skills/test-collaboration | tests worked on together, without collision |
| tinystruct-patterns | builder | — | affaan-m/ECC skills/tinystruct-patterns | the patterns Tinystruct is built on |
| token-budget-advisor | aide | — | affaan-m/ECC skills/token-budget-advisor | advises how many tokens a call can afford |
| typescript-patterns | builder | — | affaan-m/ECC skills/typescript-patterns | the patterns TypeScript is built on |
| ui-demo | builder | — | affaan-m/ECC skills/ui-demo | a demo that shows the interface it promises |
| ui-to-vue | builder | — | affaan-m/ECC skills/ui-to-vue | a design carried into Vue components |
| unified-notifications-ops | builder | — | affaan-m/ECC skills/unified-notifications-ops | notifications from many channels, one flow |
| vite-patterns | builder | — | affaan-m/ECC skills/vite-patterns | the patterns Vite builds under |
| vue-patterns | builder | — | affaan-m/ECC skills/vue-patterns | the patterns Vue.js is built on |
| windows-desktop-e2e | builder | — | affaan-m/ECC skills/windows-desktop-e2e | the Windows desktop app tested end to end |
| workspace-surface-audit | reviewer | — | affaan-m/ECC skills/workspace-surface-audit | the workspace's outer surface audited for risks |
| agent-architecture-audit | reviewer | — | affaan-m/ECC skills/agent-architecture-audit | an agent system's architecture checked for risks and gaps |
| autonomous-loops | builder | — | affaan-m/ECC skills/autonomous-loops | loops that let agents run without a person in each step |
| claude-devfleet | builder | — | affaan-m/ECC skills/claude-devfleet | a fleet of Claude coding agents, run together |
| codehealth-mcp | builder | — | affaan-m/ECC skills/codehealth-mcp | code health reported through an MCP server |
| continuous-agent-loop | builder | — | affaan-m/ECC skills/continuous-agent-loop | an agent loop that keeps going |
| continuous-learning-v2 | builder | — | affaan-m/ECC skills/continuous-learning-v2 | the second cut of learning that never stops |
| continuous-learning | builder | — | affaan-m/ECC skills/continuous-learning | a model that keeps learning from new data |
| delivery-gate | builder | — | affaan-m/ECC skills/delivery-gate | release gated on the checks that matter |
| dev-team | builder | — | affaan-m/ECC skills/dev-team | a team of developer agents, organized |
| dynamic-workflow-mode | builder | — | affaan-m/ECC skills/dynamic-workflow-mode | the workflow mode that fits the moment, chosen as it runs |
| eval-harness | builder | — | affaan-m/ECC skills/eval-harness | the harness that evaluates a model |
| ito-baskets | builder | — | affaan-m/ECC skills/ito-baskets | IT operations work, bundled into baskets |
| ito-compute | builder | — | affaan-m/ECC skills/ito-compute | IT operations compute, run well |
| ito-inference | builder | — | affaan-m/ECC skills/ito-inference | IT operations inference, served |
| ito-training | builder | — | affaan-m/ECC skills/ito-training | IT operations models, trained |
| make-interfaces-feel-better | builder | — | affaan-m/ECC skills/make-interfaces-feel-better | interfaces made to feel right, not just look right |
| nanoclaw-repl | builder | — | affaan-m/ECC skills/nanoclaw-repl | the Nanoclaw REPL, at work |
| nasiko-control-plane | builder | — | affaan-m/ECC skills/nasiko-control-plane | the control plane Nasiko runs on |
| openclaw-persona-forge | builder | — | affaan-m/ECC skills/openclaw-persona-forge | personas forged with OpenClaw |
| operator-approval-loop | builder | — | affaan-m/ECC skills/operator-approval-loop | the loop where an operator approves an agent's act |
| orch-add-feature | builder | — | affaan-m/ECC skills/orch-add-feature | the orchestration step that adds a feature |
| orch-build-mvp | builder | — | affaan-m/ECC skills/orch-build-mvp | the orchestration step that builds an MVP |
| orch-change-feature | builder | — | affaan-m/ECC skills/orch-change-feature | the orchestration step that changes a feature |
| orch-fix-defect | builder | — | affaan-m/ECC skills/orch-fix-defect | the orchestration step that fixes a defect |
| orch-pipeline | builder | — | affaan-m/ECC skills/orch-pipeline | the orchestration pipeline, whole |
| orch-refine-code | builder | — | affaan-m/ECC skills/orch-refine-code | the orchestration step that refines code |
| ralphinho-rfc-pipeline | builder | — | affaan-m/ECC skills/ralphinho-rfc-pipeline | RFCs moved through a pipeline |
| skill-comply | reviewer | — | affaan-m/ECC skills/skill-comply | a skill checked against the standard it must meet |
| skill-host-compat | builder | — | affaan-m/ECC skills/skill-host-compat | a skill made to work on different hosts |
| skill-scout | builder | — | affaan-m/ECC skills/skill-scout | new skills found and judged |
| skill-stocktake | builder | — | affaan-m/ECC skills/skill-stocktake | the skills in hand, counted and known |
| team-agent-orchestration | builder | — | affaan-m/ECC skills/team-agent-orchestration | many agents, one piece of work, orchestrated |
| team-builder | builder | — | affaan-m/ECC skills/team-builder | a team of agents built with each role defined |
| token-card | builder | — | affaan-m/ECC skills/token-card | token cards managed for payment |
| uncloud | builder | — | affaan-m/ECC skills/uncloud | cloud resources not in use, found and handled |
| videodb | builder | — | affaan-m/ECC skills/videodb | video data stored and queried |
| x-api | builder | — | affaan-m/ECC skills/x-api | the X API, integrated |
| blender-motion-state-inspection | builder | — | affaan-m/ECC skills/blender-motion-state-inspection | motion state inside Blender inspected and understood |
| gan-style-harness | builder | — | affaan-m/ECC skills/gan-style-harness | a GAN-style model trained and checked inside its harness |
| healthcare-eval-harness | builder | — | affaan-m/ECC skills/healthcare-eval-harness | healthcare models evaluated against the measures that matter |
| accounting-software-selection | aide | — | sickn33/agentic-awesome-skills business/accounting-software-selection | chooses accounting software against the business's needs |
| admin-access-register | builder | — | sickn33/agentic-awesome-skills business/admin-access-register | keeps a register of admin access and who holds it |
| advanced-analytics-dashboard | builder | — | sickn33/agentic-awesome-skills business/advanced-analytics-dashboard; charlie947/social-media-skills skills/analytics-dashboard | builds advanced analytics dashboards |
| bamboohr-automation | builder | — | sickn33/agentic-awesome-skills business/bamboohr-automation | runs BambooHR tasks through a hosted connector |
| business-website-setup | builder | — | sickn33/agentic-awesome-skills business/business-website-setup | sets up a business website |
| company-email-accounts | builder | — | sickn33/agentic-awesome-skills business/company-email-accounts | runs company email accounts |
| csv-manual-export | builder | — | sickn33/agentic-awesome-skills business/csv-manual-export | builds an empty CSV from a confirmed field list |
| data-export-engine | builder | — | sickn33/agentic-awesome-skills business/data-export-engine | exports data on a schedule or on demand |
| data-privacy-controls | builder | — | sickn33/agentic-awesome-skills business/data-privacy-controls | sets and runs data privacy controls |
| dei-dashboard | builder | — | sickn33/agentic-awesome-skills business/dei-dashboard | tracks diversity, equity and inclusion measures against targets |
| json-schema-manual | builder | — | sickn33/agentic-awesome-skills business/json-schema-manual | builds a validation schema from a confirmed field list |
| notion-manual-import | builder | — | sickn33/agentic-awesome-skills business/notion-manual-import | performs the Notion step of an import with mapping and check |
| pipedrive-automation | builder | — | sickn33/agentic-awesome-skills business/pipedrive-automation | runs Pipedrive tasks through a hosted connector |
| reports-analytics | builder | — | sickn33/agentic-awesome-skills business/reports-analytics | builds reports and analytics |
| zoho-crm-automation | builder | — | sickn33/agentic-awesome-skills business/zoho-crm-automation | runs Zoho CRM tasks through a hosted connector |
| odoo-accounting-setup | builder | — | sickn33/agentic-awesome-skills business/odoo-accounting-setup | sets up Odoo accounting |
| odoo-automated-tests | builder | — | sickn33/agentic-awesome-skills business/odoo-automated-tests | writes automated tests for Odoo |
| odoo-backup-strategy | builder | — | sickn33/agentic-awesome-skills business/odoo-backup-strategy | plans Odoo backups and restores |
| odoo-docker-deployment | builder | — | sickn33/agentic-awesome-skills business/odoo-docker-deployment | deploys Odoo with Docker |
| odoo-ecommerce-configurator | builder | — | sickn33/agentic-awesome-skills business/odoo-ecommerce-configurator | configures Odoo ecommerce |
| odoo-edi-connector | builder | — | sickn33/agentic-awesome-skills business/odoo-edi-connector | builds Odoo EDI connectors |
| odoo-hr-payroll-setup | builder | — | sickn33/agentic-awesome-skills business/odoo-hr-payroll-setup | sets up Odoo HR and payroll |
| odoo-inventory-optimizer | builder | — | sickn33/agentic-awesome-skills business/odoo-inventory-optimizer | optimizes Odoo inventory |
| odoo-l10n-compliance | builder | — | sickn33/agentic-awesome-skills business/odoo-l10n-compliance | holds Odoo localization and compliance |
| odoo-manufacturing-advisor | builder | — | sickn33/agentic-awesome-skills business/odoo-manufacturing-advisor | advises Odoo manufacturing setup |
| odoo-migration-helper | builder | — | sickn33/agentic-awesome-skills business/odoo-migration-helper | helps migrate Odoo |
| odoo-module-developer | builder | — | sickn33/agentic-awesome-skills business/odoo-module-developer | develops Odoo modules |
| odoo-orm-expert | builder | — | sickn33/agentic-awesome-skills business/odoo-orm-expert | works Odoo's ORM |
| odoo-performance-tuner | builder | — | sickn33/agentic-awesome-skills business/odoo-performance-tuner | tunes Odoo performance |
| odoo-project-timesheet | builder | — | sickn33/agentic-awesome-skills business/odoo-project-timesheet | runs Odoo project timesheets |
| odoo-purchase-workflow | builder | — | sickn33/agentic-awesome-skills business/odoo-purchase-workflow | builds Odoo purchase workflows |
| odoo-qweb-templates | builder | — | sickn33/agentic-awesome-skills business/odoo-qweb-templates | writes Odoo QWeb templates |
| odoo-rpc-api | builder | — | sickn33/agentic-awesome-skills business/odoo-rpc-api | works Odoo's RPC API |
| odoo-sales-crm-expert | builder | — | sickn33/agentic-awesome-skills business/odoo-sales-crm-expert | runs Odoo sales and CRM |
| odoo-security-rules | builder | — | sickn33/agentic-awesome-skills business/odoo-security-rules | sets Odoo security rules |
| odoo-shopify-integration | builder | — | sickn33/agentic-awesome-skills business/odoo-shopify-integration | integrates Odoo with Shopify |
| odoo-upgrade-advisor | builder | — | sickn33/agentic-awesome-skills business/odoo-upgrade-advisor | advises Odoo upgrades |
| odoo-woocommerce-bridge | builder | — | sickn33/agentic-awesome-skills business/odoo-woocommerce-bridge | bridges Odoo and WooCommerce |
| odoo-xml-views-builder | builder | — | sickn33/agentic-awesome-skills business/odoo-xml-views-builder | builds Odoo XML views |
| woo-guard | reviewer | — | sickn33/agentic-awesome-skills ecommerce/woo-guard | reviews WooCommerce code and checkout changes |
| anti-sleep | builder | — | sickn33/agentic-awesome-skills operations/anti-sleep | keeps a Mac awake through a long run |
| it-manager-hospital | builder | — | sickn33/agentic-awesome-skills operations/it-manager-hospital | manages IT in a hospital setting |
| itil-expert | aide | — | sickn33/agentic-awesome-skills operations/itil-expert | advises IT service management with ITIL |
| mailtrap-setting-up-sending-domain | builder | — | sickn33/agentic-awesome-skills operations/mailtrap-setting-up-sending-domain | sets up a sending domain with DNS records in Mailtrap |
| pi-custom-model | builder | — | sickn33/agentic-awesome-skills operations/pi-custom-model | registers custom model names so saved variants resolve |
| powershell-windows | builder | — | sickn33/agentic-awesome-skills operations/powershell-windows | writes PowerShell for Windows tasks |
| pre-release-review | reviewer | — | sickn33/agentic-awesome-skills operations/pre-release-review | reviews a release before it ships |
| vps-server-management | builder | — | sickn33/agentic-awesome-skills operations/vps-server-management | manages a VPS server |
| asana-automation | builder | — | sickn33/agentic-awesome-skills project-management/asana-automation | runs Asana tasks through a hosted connector |
| basecamp-automation | builder | — | sickn33/agentic-awesome-skills project-management/basecamp-automation | runs Basecamp tasks through a hosted connector |
| confluence-automation | builder | — | sickn33/agentic-awesome-skills project-management/confluence-automation | runs Confluence pages through a hosted connector |
| freshservice-automation | builder | — | sickn33/agentic-awesome-skills project-management/freshservice-automation | runs Freshservice tickets through a hosted connector |
| github-issue-creator | builder | — | sickn33/agentic-awesome-skills project-management/github-issue-creator | turns rough reports into ready GitHub issues |
| jira-automation | builder | — | sickn33/agentic-awesome-skills project-management/jira-automation | runs Jira work through a hosted connector |
| linear-automation | builder | — | sickn33/agentic-awesome-skills project-management/linear-automation | runs Linear issues through a hosted connector |
| linear-claude-skill | builder | — | sickn33/agentic-awesome-skills project-management/linear-claude-skill | manages Linear issues, projects and teams |
| miro-automation | builder | — | sickn33/agentic-awesome-skills project-management/miro-automation | runs Miro boards through a hosted connector |
| monday-automation | builder | — | sickn33/agentic-awesome-skills project-management/monday-automation | runs Monday boards through a hosted connector |
| todoist-automation | builder | — | sickn33/agentic-awesome-skills project-management/todoist-automation | runs Todoist tasks through a hosted connector |
| trello-automation | builder | — | sickn33/agentic-awesome-skills project-management/trello-automation | runs Trello boards through a hosted connector |
| wrike-automation | builder | — | sickn33/agentic-awesome-skills project-management/wrike-automation | runs Wrike work through a hosted connector |
| shopify-review-triage | reviewer | — | sickn33/agentic-awesome-skills product/shopify-review-triage | triages Shopify reviews for the right next step |
| monopoly/security-checklist | reviewer | — | sickn33/agentic-awesome-skills monopoly/monopoly/security-checklist | reviews an architecture against a security checklist |
| agent-evals | builder | — | sickn33/agentic-awesome-skills | evaluates an agent's work against the measures that matter |
| ai-pipeline-orchestration | builder | — | sickn33/agentic-awesome-skills | orchestrates an AI pipeline end to end |
| alerting-oncall | builder | — | sickn33/agentic-awesome-skills | runs alerting and on-call handling |
| application-performance-performance-optimization | builder | — | sickn33/agentic-awesome-skills | optimizes an application's performance |
| backup-recovery | builder | — | sickn33/agentic-awesome-skills | backs up data and proves restores |
| block-storage | builder | — | sickn33/agentic-awesome-skills | runs block storage |
| blue-green-deploy | builder | — | sickn33/agentic-awesome-skills | deploys with blue-green cutover |
| brendangregg-use-tsa | builder | — | sickn33/agentic-awesome-skills | applies Brendan Gregg's TSA method to a performance problem |
| cdn-setup | builder | — | sickn33/agentic-awesome-skills | sets up a CDN |
| ci-cd-and-automation | builder | — | sickn33/agentic-awesome-skills | builds CI/CD pipelines and automation |
| cloud-penetration-testing | builder | — | sickn33/agentic-awesome-skills; mukul975/Anthropic-Cybersecurity-Skills skills/conducting-cloud-penetration-testing | penetration tests a cloud deployment |
| container-registries | builder | — | sickn33/agentic-awesome-skills | runs container registries |
| cost-optimization | builder | — | sickn33/agentic-awesome-skills | finds cost to cut safely |
| deployment-procedures | builder | — | sickn33/agentic-awesome-skills | defines and runs deployment procedures |
| deployment-validation-config-validate | reviewer | — | sickn33/agentic-awesome-skills | validates a deployment's configuration |
| devcontainers-nix | builder | — | sickn33/agentic-awesome-skills | sets up devcontainers with Nix |
| distributed-tracing | builder | — | sickn33/agentic-awesome-skills | traces a request across distributed systems |
| dns-management | builder | — | sickn33/agentic-awesome-skills | runs DNS |
| docker-management | builder | — | sickn33/agentic-awesome-skills | runs Docker hosts and images |
| ebpf-observability | builder | — | sickn33/agentic-awesome-skills | observes a system with eBPF |
| elk-stack | builder | — | sickn33/agentic-awesome-skills | runs the ELK stack for logs |
| feature-flags | builder | — | sickn33/agentic-awesome-skills | manages feature flags |
| frontend-observability | builder | — | sickn33/agentic-awesome-skills | observes frontend behaviour |
| gitops-workflow | builder | — | sickn33/agentic-awesome-skills | runs a GitOps workflow |
| gpu-kubernetes-operations | builder | — | sickn33/agentic-awesome-skills | runs GPU workloads on Kubernetes |
| gpu-server-management | builder | — | sickn33/agentic-awesome-skills | runs GPU servers |
| helm-charts | builder | — | sickn33/agentic-awesome-skills; alirezarezvani/claude-skills engineering/helm-chart-builder/skills/helm-chart-builder | writes and runs Helm charts |
| hybrid-cloud-networking | builder | — | sickn33/agentic-awesome-skills | runs networking across hybrid cloud |
| identity-access-management | builder | — | sickn33/agentic-awesome-skills | runs identity and access management |
| k8s-manifest-generator | builder | — | sickn33/agentic-awesome-skills | generates Kubernetes manifests |
| k8s-security-policies | builder | — | sickn33/agentic-awesome-skills; mukul975/Anthropic-Cybersecurity-Skills skills/implementing-network-policies-for-kubernetes | sets Kubernetes security policies |
| kubernetes-ops | builder | — | sickn33/agentic-awesome-skills | runs Kubernetes operations |
| linux-administration | builder | — | sickn33/agentic-awesome-skills | administers Linux systems |
| llm-caching | builder | — | sickn33/agentic-awesome-skills | caches LLM calls where they repeat |
| llm-cost-optimization | builder | — | sickn33/agentic-awesome-skills; alirezarezvani/claude-skills engineering/llm-cost-optimizer/skills/llm-cost-optimizer | cuts LLM cost without losing work |
| llm-fine-tuning | builder | — | sickn33/agentic-awesome-skills | fine-tunes an LLM |
| llm-gateway | builder | — | sickn33/agentic-awesome-skills | runs an LLM gateway |
| load-balancing | builder | — | sickn33/agentic-awesome-skills | runs load balancing |
| mdm-device-management | builder | — | sickn33/agentic-awesome-skills | manages devices through MDM |
| model-registry-governance | builder | — | sickn33/agentic-awesome-skills | governs the model registry |
| model-serving-kubernetes | builder | — | sickn33/agentic-awesome-skills | serves models on Kubernetes |
| mongodb | builder | — | sickn33/agentic-awesome-skills | runs MongoDB |
| multi-cloud-architecture | builder | — | sickn33/agentic-awesome-skills | designs architecture across clouds |
| multi-tenant-llm-hosting | builder | — | sickn33/agentic-awesome-skills | hosts LLMs for many tenants |
| mysql | builder | — | sickn33/agentic-awesome-skills | runs MySQL |
| nfs-storage | builder | — | sickn33/agentic-awesome-skills | runs NFS storage |
| object-storage | builder | — | sickn33/agentic-awesome-skills | runs object storage |
| observability-and-instrumentation | builder | — | sickn33/agentic-awesome-skills | instruments and observes systems |
| performance-tuning | builder | — | sickn33/agentic-awesome-skills | tunes performance |
| platform-engineering | builder | — | sickn33/agentic-awesome-skills; alirezarezvani/claude-skills engineering-team/skills/senior-devops | builds and runs the internal platform |
| postgresql-devsec | builder | — | sickn33/agentic-awesome-skills | runs PostgreSQL with development security |
| postmortem-writing | builder | — | sickn33/agentic-awesome-skills; mukul975/Anthropic-Cybersecurity-Skills skills/conducting-post-incident-lessons-learned | writes incident postmortems |
| production-runtime-certification | reviewer | — | sickn33/agentic-awesome-skills | certifies production runtime readiness |
| prometheus-grafana | builder | — | sickn33/agentic-awesome-skills | runs Prometheus and Grafana monitoring |
| rag-infrastructure | builder | — | sickn33/agentic-awesome-skills | runs the RAG infrastructure |
| redis | builder | — | sickn33/agentic-awesome-skills | runs Redis |
| reverse-proxy | builder | — | sickn33/agentic-awesome-skills | runs a reverse proxy |
| saas-security-posture | reviewer | — | sickn33/agentic-awesome-skills; mukul975/Anthropic-Cybersecurity-Skills skills/implementing-zero-trust-for-saas-applications | reviews a SaaS security posture |
| semantic-versioning | builder | — | sickn33/agentic-awesome-skills | applies semantic versioning to releases |
| service-mesh | builder | — | sickn33/agentic-awesome-skills | runs a service mesh |
| slo-implementation | builder | — | sickn33/agentic-awesome-skills | implements SLOs |
| sre-dashboards | builder | — | sickn33/agentic-awesome-skills | builds SRE dashboards |
| ssh-configuration | builder | — | sickn33/agentic-awesome-skills | configures SSH |
| startup-it-troubleshooting | builder | — | sickn33/agentic-awesome-skills | troubleshoots IT in a startup |
| systemd-services | builder | — | sickn33/agentic-awesome-skills | runs systemd services |
| terraform-skill | builder | — | sickn33/agentic-awesome-skills; alirezarezvani/claude-skills engineering/terraform-patterns/skills/terraform-patterns | writes and applies Terraform |
| tool-use-guardian | builder | — | sickn33/agentic-awesome-skills | guards tool use |
| user-management | builder | — | sickn33/agentic-awesome-skills | runs user accounts and access |
| vector-database-ops | builder | — | sickn33/agentic-awesome-skills | runs vector databases |
| windows-server | builder | — | sickn33/agentic-awesome-skills | administers Windows Server |
| analytics-tracking | builder | — | sickn33/agentic-awesome-skills; alirezarezvani/claude-skills marketing-skill/skills/analytics-tracking | instruments a product and tracks its usage events |
| api-analyzer | reviewer | — | sickn33/agentic-awesome-skills | reviews an API for design, security and consumer fit |
| api-documentation-generator | builder | — | sickn33/agentic-awesome-skills | generates API reference documentation from code or a spec |
| api-integration | builder | — | sickn33/agentic-awesome-skills | integrates an outside API into a product |
| api-onboarding | builder | — | sickn33/agentic-awesome-skills | leads a developer through an API's first integration |
| api-sdk-generator | builder | — | sickn33/agentic-awesome-skills | generates a typed SDK for an API |
| api-security | reviewer | — | sickn33/agentic-awesome-skills; mukul975/Anthropic-Cybersecurity-Skills skills/conducting-api-security-testing | reviews an API for security weaknesses |
| api-testing-observability-api-mock | builder | — | sickn33/agentic-awesome-skills | tests an API with mocks and observes its behaviour |
| appdeploy | builder | — | sickn33/agentic-awesome-skills | deploys an application to its runtime |
| arrowspace | builder | — | sickn33/agentic-awesome-skills | works Apache Arrow's in-memory columnar data and its tools |
| backend-security-coder | builder | — | sickn33/agentic-awesome-skills | writes backend code with security built in |
| data-quality-frameworks | builder | — | sickn33/agentic-awesome-skills | sets up the frameworks that measure and catch bad data |
| database-cloud-optimization-cost-optimize | builder | — | sickn33/agentic-awesome-skills | optimizes a database's cloud spend |
| database-design | builder | — | sickn33/agentic-awesome-skills | designs a database schema from the work it must support |
| database-security | reviewer | — | sickn33/agentic-awesome-skills | reviews a database's access, encryption and configuration for risk |
| dbt-transformation-patterns | builder | — | sickn33/agentic-awesome-skills | the patterns dbt transformations are built and tested under |
| django-access-review | reviewer | — | sickn33/agentic-awesome-skills | reviews who can reach what in a Django app |
| django-perf-review | reviewer | — | sickn33/agentic-awesome-skills | reviews a Django app's performance |
| dotnet-backend | builder | — | sickn33/agentic-awesome-skills | a backend built on .NET's patterns |
| graphql | builder | — | sickn33/agentic-awesome-skills | a GraphQL API designed, built and run |
| lightning-architecture-review | reviewer | — | sickn33/agentic-awesome-skills | reviews a Lightning network's architecture and channel design |
| nft-standards | builder | — | sickn33/agentic-awesome-skills | the token standards NFTs are built and traded under |
| nodejs-backend-patterns | builder | — | sickn33/agentic-awesome-skills | the patterns a Node.js backend is built on |
| nosql-expert | builder | — | sickn33/agentic-awesome-skills | NoSQL databases chosen, modelled and run |
| openapi-spec-generation | builder | — | sickn33/agentic-awesome-skills | generates an OpenAPI specification from a live API |
| payment-integration | builder | — | sickn33/agentic-awesome-skills; alirezarezvani/claude-skills engineering-team/skills/stripe-integration-expert | integrates payment providers into a product |
| saas-multi-tenant | builder | — | sickn33/agentic-awesome-skills | a SaaS product built for many tenants with isolation and pricing |
| spark-optimization | builder | — | sickn33/agentic-awesome-skills | optimizes Spark jobs and clusters |
| sql-optimization-patterns | builder | — | sickn33/agentic-awesome-skills | the patterns SQL queries are optimized under |
| weather-data-lifecycle-management | builder | — | sickn33/agentic-awesome-skills | manages weather data from ingest through retention |
| weather-data-reproducibility | builder | — | sickn33/agentic-awesome-skills | keeps weather data work reproducible and auditable |
| web3-testing | builder | — | sickn33/agentic-awesome-skills | tests Web3 applications and contracts |
| architect-review | reviewer | — | sickn33/agentic-awesome-skills | a system's architecture reviewed against its requirements and trade-offs |
| cqrs-implementation | builder | — | sickn33/agentic-awesome-skills | reads separated from writes, with commands, queries and their handlers |
| ddd-context-mapping | builder | — | sickn33/agentic-awesome-skills | bounded contexts mapped, with the integration contract between each pair |
| ddd-strategic-design | builder | — | sickn33/agentic-awesome-skills | subdomains, bounded contexts and one ubiquitous language |
| ddd-tactical-patterns | builder | — | sickn33/agentic-awesome-skills | entities, value objects, aggregates, repositories and domain events |
| docs-architect | builder | — | sickn33/agentic-awesome-skills | technical documentation drawn from an existing codebase's architecture and design |
| event-sourcing-architect | builder | — | sickn33/agentic-awesome-skills | event-sourced systems: the event store, projections and replay |
| graphql-architect | builder | — | sickn33/agentic-awesome-skills | GraphQL schemas with federation, performance and enterprise security |
| microservices-patterns | builder | — | sickn33/agentic-awesome-skills | service boundaries, inter-service communication and data ownership |
| nodejs-best-practices | builder | — | sickn33/agentic-awesome-skills | Node.js framework choice, async patterns, security and performance |
| software-architecture | builder | — | sickn33/agentic-awesome-skills | quality-focused architecture decisions taken while code is written |
| billing-automation | builder | — | sickn33/agentic-awesome-skills | recurring billing, invoicing, dunning, proration and plan changes |
| cicd-automation-workflow-automate | builder | — | sickn33/agentic-awesome-skills | CI/CD pipelines and the workflow files that run them |
| prompt-engineer | builder | — | sickn33/agentic-awesome-skills | a rough request turned into a prompt a model follows, by a stated framework |
| andrej-karpathy | builder | — | sickn33/agentic-awesome-skills; alirezarezvani/claude-skills engineering/karpathy-coder/skills/karpathy-coder | behavioural guidelines that cut the common LLM coding mistakes |
| break-ai-fix-loops | builder | — | sickn33/agentic-awesome-skills | ineffective repair loops stopped with failure fingerprints and an attempt budget |
| clean-code | builder | — | sickn33/agentic-awesome-skills | clean-code, SOLID, DRY and KISS applied to changed production code |
| codebase-cleanup-tech-debt | builder | — | sickn33/agentic-awesome-skills | technical debt found in code and history, prioritised into bounded fixes |
| complexity-cuts | builder | — | sickn33/agentic-awesome-skills | Big-O lowered one transformation at a time, each verified or reverted |
| constraint-driven-development | builder | — | sickn33/agentic-awesome-skills | the project's quality bar written as constraints that are enforced |
| doubt-driven-development | builder | — | sickn33/agentic-awesome-skills | every non-trivial decision put to a fresh-context adversarial pass |
| invariant-guard | builder | — | sickn33/agentic-awesome-skills | the contract, loop invariant, termination argument and edge cases written first |
| logic-review | builder | — | sickn33/agentic-awesome-skills | logic bugs found by semi-formal execution tracing of a file or function |
| shellcheck-configuration | builder | — | sickn33/agentic-awesome-skills | ShellCheck configured and used for shell script quality |
| simplify-code | builder | — | sickn33/agentic-awesome-skills | a diff reviewed for clarity and safe simplifications, then the low-risk ones applied |
| ui-review | reviewer | — | sickn33/agentic-awesome-skills | UI code checked against a design system and accessibility practice |
| vibe-code-auditor | reviewer | — | sickn33/agentic-awesome-skills | rapidly generated code audited for structural flaws and production risk |
| phase-gated-debugging | builder | — | sickn33/agentic-awesome-skills | a phased protocol that blocks edits until the root cause is confirmed |
| debugging-strategies | builder | — | sickn33/agentic-awesome-skills | debugging turned from guesswork into a systematic method |
| test-fixing | builder | — | sickn33/agentic-awesome-skills | failing tests grouped and fixed systematically |
| ai-agent-evaluation-benchmarking | builder | — | sickn33/agentic-awesome-skills | agents evaluated on task completion, planning accuracy and tool use |
| ai-agent-tool-routing | builder | — | sickn33/agentic-awesome-skills | an agent's tool registry and router designed and reviewed |
| ai-code-generation-guardrails | builder | — | sickn33/agentic-awesome-skills | AI-written code guarded before merge, from plan checks to isolated behaviour |
| observability-cloud-planning | builder | — | sickn33/agentic-awesome-skills; mukul975/Anthropic-Cybersecurity-Skills skills/implementing-security-monitoring-with-datadog | monitoring scope, SLOs and incident readiness planned together |
| ai-agent-development | builder | — | sickn33/agentic-awesome-skills | autonomous agents and multi-agent orchestration built |
| api-security-testing | builder | — | sickn33/agentic-awesome-skills; mukul975/Anthropic-Cybersecurity-Skills skills/testing-api-security-with-owasp-top-10 | API security testing across authentication, authorization and rate limiting |
| bash-scripting | builder | — | sickn33/agentic-awesome-skills | production-ready shell scripts with defensive patterns and error handling |
| kubernetes-deployment | builder | — | sickn33/agentic-awesome-skills | container orchestration, charts and production manifests |
| linux-troubleshooting | builder | — | sickn33/agentic-awesome-skills | Linux performance and system faults diagnosed |
| postgresql-optimization | builder | — | sickn33/agentic-awesome-skills | query tuning, indexing and performance analysis |
| rag-implementation | builder | — | sickn33/agentic-awesome-skills | retrieval-augmented generation, from embedding choice to retrieval |
| react-nextjs-development | builder | — | sickn33/agentic-awesome-skills; alirezarezvani/claude-skills engineering-team/skills/senior-frontend | React and Next.js apps with the app router and server components |
| terraform-infrastructure | builder | — | sickn33/agentic-awesome-skills | infrastructure as code with reusable modules |
| web-security-testing | builder | — | sickn33/agentic-awesome-skills; mukul975/Anthropic-Cybersecurity-Skills skills/performing-web-application-penetration-test | web application security testing across the OWASP Top 10 classes |
| dos-verify-done-claims | reviewer | — | sickn33/agentic-awesome-skills | a done claim verified against ground truth before it is accepted |
| pre-ship-gate | reviewer | — | sickn33/agentic-awesome-skills | the silent failure modes checked before a deploy |
| browser-automation | builder | — | sickn33/agentic-awesome-skills; alirezarezvani/claude-skills engineering/skills/browser-automation | reliable browser checks from observed UI state, semantic locators and bounded waits |
| e2e-testing-patterns | builder | — | sickn33/agentic-awesome-skills; alirezarezvani/claude-skills engineering-team/playwright-pro/skills/generate | end-to-end suites built fast and maintainable |
| playwright-skill | builder | — | sickn33/agentic-awesome-skills; anthropics/skills skills/webapp-testing; alirezarezvani/claude-skills engineering-team/playwright-pro/skills/fix; alirezarezvani/claude-skills engineering-team/playwright-pro/skills/pw-init; alirezarezvani/claude-skills engineering-team/playwright-pro/skills/pw-review; alirezarezvani/claude-skills engineering-team/playwright-pro/skills/report | Playwright browser automation, screenshots and login flows |
| ab-testing | builder | — | sickn33/agentic-awesome-skills; alirezarezvani/claude-skills engineering-team/skills/senior-data-scientist; coreyhaines31/marketingskills skills/ab-testing | an A/B test or growth experiment planned, designed and implemented |
| agentic-test-audit | reviewer | — | sickn33/agentic-awesome-skills | a test suite audited for mutants, order dependence, flakiness and slowness |
| agentic-verify | builder | — | sickn33/agentic-awesome-skills | a change proved caught by tests, tests written until it is |
| bats-testing-patterns | builder | — | sickn33/agentic-awesome-skills | shell scripts tested with the Bash Automated Testing System |
| k6-load-testing | builder | — | sickn33/agentic-awesome-skills | k6 load scenarios written for API, browser and scaling checks |
| mock-hunter | reviewer | — | sickn33/agentic-awesome-skills | a live page audited for mock data and hardcoded stand-ins |
| pypict-skill | builder | — | sickn33/agentic-awesome-skills | pairwise test cases generated |
| screen-reader-testing | builder | — | sickn33/agentic-awesome-skills | web applications tested with screen readers |
| test-framework-migration-skill | builder | — | sickn33/agentic-awesome-skills | test suites converted between Selenium, Playwright, Puppeteer and Cypress |
| test-guard | reviewer | — | sickn33/agentic-awesome-skills | changed test code reviewed against testing rules before it ships |
| unit-testing-test-generate | builder | — | sickn33/agentic-awesome-skills | unit tests generated across languages with edge cases and coverage in view |
| avoid-ai-writing | builder | — | sickn33/agentic-awesome-skills | prose audited and rewritten for formulaic or vague wording, meaning preserved |
| changelog-entry | builder | — | sickn33/agentic-awesome-skills | a changelog entry in Keep a Changelog form from a commit range or a pull request |
| production-code-audit | reviewer | — | sickn33/agentic-awesome-skills | a scoped codebase audited for evidenced security, correctness and performance issues |
| requirements-writing | builder | — | sickn33/agentic-awesome-skills | verifiable requirements written and reviewed, with traceability |
| reverse-engineer-anything | builder | — | sickn33/agentic-awesome-skills | a shipped app, binary or package investigated and its features traced with evidence |
| unslop-ui | builder | — | sickn33/agentic-awesome-skills | AI-generated interfaces audited and redesigned with a stated visual direction |
| ai-loop | builder | — | sickn33/agentic-awesome-skills | a bounded spec-build-review loop with explicit scope, stop conditions and approval |
| airflow-dag-patterns | builder | — | sickn33/agentic-awesome-skills | Apache Airflow DAGs built with operators, sensors, testing and deployment |
| brainstorming | builder | — | sickn33/agentic-awesome-skills | a vague idea turned into a validated design before creative work starts |
| build | builder | — | sickn33/agentic-awesome-skills | a major feature researched, planned in phases, and progress tracked |
| deprecation-and-migration | builder | — | sickn33/agentic-awesome-skills | old systems and APIs removed, their users migrated |
| executing-plans | builder | — | sickn33/agentic-awesome-skills | a written implementation plan executed with review checkpoints |
| finishing-a-development-branch | builder | — | sickn33/agentic-awesome-skills | completed work decided on: guided through integration |
| git-advanced-workflows | builder | — | sickn33/agentic-awesome-skills | advanced Git technique and history recovery |
| git-hooks-automation | builder | — | sickn33/agentic-awesome-skills | hooks set up with Husky, lint-staged, the pre-commit framework and commitlint |
| lint-and-validate | builder | — | sickn33/agentic-awesome-skills | configured lint and type checks run, real failures told apart from checks that did not run |
| ml-pipeline-workflow | builder | — | sickn33/agentic-awesome-skills | an end-to-end MLOps pipeline from data preparation to deployment |
| repo-maintainer | builder | — | sickn33/agentic-awesome-skills | repository hygiene audited and repaired across artifacts, dependencies, CI, docs and Git state |
| workflow-orchestration-patterns | builder | — | sickn33/agentic-awesome-skills | durable workflow design: Temporal and the patterns around it |
| c-pro | builder | — | sickn33/agentic-awesome-skills | C systems code with explicit memory ownership, pointer bounds and error handling |
| cpp-pro | builder | — | sickn33/agentic-awesome-skills | idiomatic C++ with RAII, smart pointers and the standard library |
| csharp-pro | builder | — | sickn33/agentic-awesome-skills | modern C# with records, pattern matching and async |
| elixir-pro | builder | — | sickn33/agentic-awesome-skills | Elixir with OTP supervision trees and Phoenix LiveView |
| golang-pro | builder | — | sickn33/agentic-awesome-skills | Go with modern concurrency and production-ready structure |
| haskell-pro | builder | — | sickn33/agentic-awesome-skills | Haskell types, pure domain logic and exception-safe concurrency |
| java-pro | builder | — | sickn33/agentic-awesome-skills | Java with virtual threads, pattern matching and Spring Boot |
| javascript-pro | builder | — | sickn33/agentic-awesome-skills | modern JavaScript with async patterns and the event loop |
| julia-pro | builder | — | sickn33/agentic-awesome-skills | Julia with multiple dispatch and performance work |
| php-pro | builder | — | sickn33/agentic-awesome-skills | idiomatic PHP with generators, iterators and SPL structures |
| python-pro | builder | — | sickn33/agentic-awesome-skills | Python with async, typing and production-ready structure |
| ruby-pro | builder | — | sickn33/agentic-awesome-skills | idiomatic Ruby with metaprogramming and Rails patterns |
| rust-pro | builder | — | sickn33/agentic-awesome-skills | Rust with ownership, async patterns and systems work |
| scala-pro | builder | — | sickn33/agentic-awesome-skills | Scala with functional programming and distributed data work |
| typescript-pro | builder | — | sickn33/agentic-awesome-skills | TypeScript with advanced types and strict type safety |
| vscode-extension-guide-en | builder | — | sickn33/agentic-awesome-skills | an editor extension from scaffolding to store publication |
| mcp-tool-developer | builder | — | sickn33/agentic-awesome-skills; anthropics/skills skills/mcp-builder | MCP servers and tools built from scratch |
| agent-harness-fault-injection | builder | — | sickn33/agentic-awesome-skills | fault injection that proves an agent workflow recovers |
| agents-md | builder | — | sickn33/agentic-awesome-skills | agent instruction files written and audited from repository evidence |
| api-contract-testing | builder | — | sickn33/agentic-awesome-skills | contract tests that hold a provider and its consumers together |
| api-endpoint-builder | builder | — | sickn33/agentic-awesome-skills | REST endpoint scaffolds with validation, authentication and docs |
| api-rate-limit-handler | builder | — | sickn33/agentic-awesome-skills | idempotent throttling, backoff and retry for 429 and transient 5xx |
| async-python-patterns | builder | — | sickn33/agentic-awesome-skills | asyncio and concurrent Python done properly |
| bash-defensive-patterns | builder | — | sickn33/agentic-awesome-skills | shell scripts that fail safely |
| browser-extension-launch | builder | — | sickn33/agentic-awesome-skills | a browser extension built, tested and packaged for a store |
| code-audit | reviewer | — | sickn33/agentic-awesome-skills; cloudflare/security-audit-skill skills/security-audit | security review and static analysis of a source tree; from cloudflare/security-audit-skill, its guidance mode and attack classes only: a suspected flaw is traced to a boundary failure before it is reported, source is read and never changed, and nothing runs outside a sandbox with no network |
| code-documentation-code-explain | builder | — | sickn33/agentic-awesome-skills | a difficult piece of code explained in plain words |
| code-documentation-doc-generate | builder | — | sickn33/agentic-awesome-skills | maintainable documentation written from the code |
| code-polish | builder | — | sickn33/agentic-awesome-skills | comments and small untidiness cleaned without changing behaviour |
| code-refactoring-context-restore | builder | — | sickn33/agentic-awesome-skills | interrupted work resumed from a handoff and the checkout |
| code-refactoring-tech-debt | builder | — | sickn33/agentic-awesome-skills | technical debt found, sized and prioritised from real code |
| code-review-and-quality | reviewer | — | sickn33/agentic-awesome-skills; alirezarezvani/claude-skills engineering-team/skills/adversarial-reviewer; alirezarezvani/claude-skills engineering-team/skills/named-persona-adversarial-review | a multi-axis review before a change is merged |
| code-simplification | builder | — | sickn33/agentic-awesome-skills | code made simpler without changing what it does |
| codebase-cleanup-deps-audit | reviewer | — | sickn33/agentic-awesome-skills | dependencies checked for vulnerabilities and licences |
| cross-platform-contract-propagation-audit | reviewer | — | sickn33/agentic-awesome-skills | whether a contract reaches every layer that must carry it |
| debugging-code | builder | — | sickn33/agentic-awesome-skills | live debugging with breakpoints and stepped execution |
| dependency-upgrade | builder | — | sickn33/agentic-awesome-skills | a major dependency upgrade planned and staged |
| devcontainer-setup | builder | — | sickn33/agentic-awesome-skills | a devcontainer with the tooling a project needs |
| diagnosing-bugs | builder | — | sickn33/agentic-awesome-skills | a hard bug or slowdown driven to its cause |
| distribute-skill-to-all-agents | builder | — | sickn33/agentic-awesome-skills | one skill distributed across the agent folders in use |
| dx-optimizer | builder | — | sickn33/agentic-awesome-skills | the tooling and setup a developer works in made better |
| effective-agent-skills | builder | — | sickn33/agentic-awesome-skills | agent skills authored and reviewed with triggers and safety notes |
| electron-development | builder | — | sickn33/agentic-awesome-skills | a desktop app with secure inter-process boundaries |
| environment-setup-guide | builder | — | sickn33/agentic-awesome-skills | a development environment set up and written down |
| error-debugging-error-analysis | builder | — | sickn33/agentic-awesome-skills | errors across a distributed system analysed |
| error-debugging-error-trace | builder | — | sickn33/agentic-awesome-skills | error tracking and monitoring put in place |
| error-debugging-multi-agent-review | reviewer | — | sickn33/agentic-awesome-skills | a diff reviewed from several viewpoints at once |
| error-detective | builder | — | sickn33/agentic-awesome-skills | error patterns and stack traces hunted across logs and code |
| error-handling-patterns | builder | — | sickn33/agentic-awesome-skills | failures handled as part of the design |
| framework-migration-code-migrate | builder | — | sickn33/agentic-awesome-skills; alirezarezvani/claude-skills engineering-team/playwright-pro/skills/migrate | code moved from one framework to another |
| git-commit-message | builder | — | sickn33/agentic-awesome-skills | a commit message in the conventional shape |
| go-concurrency-patterns | builder | — | sickn33/agentic-awesome-skills | goroutines, channels and context used well |
| go-rust-reverse | builder | — | sickn33/agentic-awesome-skills | stripped Go and Rust binaries taken apart |
| graceful-shutdown | builder | — | sickn33/agentic-awesome-skills | servers and workers that drain and release cleanly |
| grpc-golang | builder | — | sickn33/agentic-awesome-skills | gRPC services with streaming, mutual TLS and observability |
| i18n-localization | builder | — | sickn33/agentic-awesome-skills; alirezarezvani/claude-skills engineering/skills/i18n-localization; alirezarezvani/claude-skills engineering/i18n-localization/skills/i18n-localization | strings, locales and translations carried through an app |
| implement | builder | — | sickn33/agentic-awesome-skills | a piece of work built from a brief or a set of issues |
| improve-codebase-architecture | builder | — | sickn33/agentic-awesome-skills | places a codebase could be deepened, found and worked through |
| incremental-implementation | builder | — | sickn33/agentic-awesome-skills | a change delivered in small steps that each stand |
| javascript-testing-patterns | builder | — | sickn33/agentic-awesome-skills | JavaScript and TypeScript tests that hold |
| kotlin-coroutines-expert | builder | — | sickn33/agentic-awesome-skills | coroutines and flows with structured concurrency |
| laravel-development-workflow | builder | — | sickn33/agentic-awesome-skills | an existing Laravel app fixed from its cause |
| legacy-modernizer | builder | — | sickn33/agentic-awesome-skills | a legacy codebase modernised a piece at a time |
| linux-shell-scripting | builder | — | sickn33/agentic-awesome-skills | shell scripts for the usual system administration work |
| memory-safety-patterns | builder | — | sickn33/agentic-awesome-skills | ownership and resource rules that keep memory safe |
| monorepo-management | builder | — | sickn33/agentic-awesome-skills | a monorepo that stays cheap to build and change |
| multi-platform-apps-multi-platform | builder | — | sickn33/agentic-awesome-skills | one feature delivered the same on web, mobile and desktop |
| native-data-fetching | builder | — | sickn33/agentic-awesome-skills | network requests and data fetching done properly |
| performance-optimization | builder | — | sickn33/agentic-awesome-skills | an application made faster where it matters |
| performance-profiling | builder | — | sickn33/agentic-awesome-skills | where the time goes, measured before anything changes |
| personal-tool-builder | builder | — | sickn33/agentic-awesome-skills | a small tool built for one's own problem |
| poka-yoke | builder | — | sickn33/agentic-awesome-skills | the wrong action made impossible or self-announcing |
| posix-shell-pro | builder | — | sickn33/agentic-awesome-skills | strict POSIX shell that runs anywhere |
| python-development | builder | — | sickn33/agentic-awesome-skills | a Python application scaffolded and structured |
| python-packaging | builder | — | sickn33/agentic-awesome-skills | a Python package built and distributed |
| python-performance-optimization | builder | — | sickn33/agentic-awesome-skills | Python profiled and made faster |
| python-testing-patterns | builder | — | sickn33/agentic-awesome-skills | pytest suites with fixtures, mocks and test-first work |
| re-create | builder | — | sickn33/agentic-awesome-skills | a rotted module deleted and rewritten whole |
| repo-foundation | builder | — | sickn33/agentic-awesome-skills | features and migrations landed while the user's edits survive |
| resolving-merge-conflicts | builder | — | sickn33/agentic-awesome-skills | an in-progress merge or rebase resolved |
| rust-async-patterns | builder | — | sickn33/agentic-awesome-skills | async Rust with Tokio, errors and concurrency |
| show-the-change | builder | — | sickn33/agentic-awesome-skills | a change explained to people who do not read code |
| skill-check | reviewer | — | sickn33/agentic-awesome-skills | a skill checked against the published skill specification |
| spec-driven-loop | builder | — | sickn33/agentic-awesome-skills | requirements, design and acceptance frozen before a large change |
| swift-concurrency-expert | builder | — | sickn33/agentic-awesome-skills | Swift concurrency isolation and sendability fixed |
| systems-programming-rust-project | builder | — | sickn33/agentic-awesome-skills | a Rust systems project scaffolded and structured |
| tdd | builder | — | sickn33/agentic-awesome-skills | a feature or fix built test first |
| triage | builder | — | sickn33/agentic-awesome-skills | issues and outside pull requests moved through triage |
| unship | builder | — | sickn33/agentic-awesome-skills | UI variants compared in a real app and one kept |
| using-git-worktrees | builder | — | sickn33/agentic-awesome-skills | git worktrees used for parallel work |
| what-could-break | reviewer | — | sickn33/agentic-awesome-skills | what a change breaks outside its own diff, proven before it lands |
| vibe-code-cleanup | builder | — | sickn33/agentic-awesome-skills | a vibe-coded app cleaned and hardened for production |
| fixing-accessibility | builder | — | sickn33/agentic-awesome-skills | software made usable by people with disabilities, held to standards |
| fixing-metadata | builder | — | sickn33/agentic-awesome-skills | metadata made accurate and complete where search and sharing read it |
| web-performance-optimization | builder | — | sickn33/agentic-awesome-skills | a page made faster where it matters |
| frontend-seo | builder | — | sickn33/agentic-awesome-skills | a front end held findable and readable by search engines |
| ui-states | builder | — | sickn33/agentic-awesome-skills | the empty, loading, error and edge states of an interface designed fully |
| design-token-contrast | builder | — | sickn33/agentic-awesome-skills | design tokens checked and fixed for the contrast people need |
| scroll-experience | builder | — | sickn33/agentic-awesome-skills | the page's scrolling made smooth, readable and deliberate |
| landing-page | builder | — | sickn33/agentic-awesome-skills; alirezarezvani/claude-skills product-team/skills/landing-page-generator; alirezarezvani/claude-skills marketing/landing/skills/landing | one page built to convert its one audience |
| chat-widget | builder | — | sickn33/agentic-awesome-skills | a chat interface that streams answers and keeps them readable |
| progressive-web-app | builder | — | sickn33/agentic-awesome-skills | a web app that installs, works offline and re-engages |
| browser-extension-builder | builder | — | sickn33/agentic-awesome-skills | an extension built for a browser and kept working there |
| interactive-portfolio | builder | — | sickn33/agentic-awesome-skills | a portfolio whose motion and interaction show the work |
| frontend-architecture | builder | — | sickn33/agentic-awesome-skills | the structure a front end is built on, so change stays cheap |
| frontend-api-integration-patterns | builder | — | sickn33/agentic-awesome-skills | the interface and its APIs kept in step, retry and cache included |
| frontend-data-contracts | builder | — | sickn33/agentic-awesome-skills | the shape of data agreed between interface and API |
| frontend-optimistic-mutations | builder | — | sickn33/agentic-awesome-skills | an interface that changes first and reconciles with its data |
| fixing-motion-performance | builder | — | sickn33/agentic-awesome-skills | animation made fast enough for the device it runs on |
| improve-animations | builder | — | sickn33/agentic-awesome-skills | animation made more useful, clearer and more controlled |
| mobile-design | builder | — | sickn33/agentic-awesome-skills | the design of a phone interface across screens and sizes |
| mobile-security-coder | builder | — | sickn33/agentic-awesome-skills; mukul975/Anthropic-Cybersecurity-Skills skills/conducting-mobile-app-penetration-test | a mobile app's data, storage and traffic held secure |
| building-native-ui | builder | — | sickn33/agentic-awesome-skills | the platform's own controls and idioms for a mobile interface |
| add-app-clip | builder | — | sickn33/agentic-awesome-skills | an App Clip or instant piece built so a moment finds it fast |
| ios-flows | builder | — | sickn33/agentic-awesome-skills | the iOS flows a user moves through, from one screen to the next |
| ios-screens | builder | — | sickn33/agentic-awesome-skills | the iOS screens a flow is made of |
| mobile-reverse | builder | — | sickn33/agentic-awesome-skills | a built mobile app read back to its design and intent |
| game-design | builder | — | sickn33/agentic-awesome-skills | the rules, verbs and loops that make a game worth playing |
| game-art | builder | — | sickn33/agentic-awesome-skills | the look of a game, built as usable art |
| game-audio | builder | — | sickn33/agentic-awesome-skills | the sound of a game, built to its design |
| multiplayer | builder | — | sickn33/agentic-awesome-skills | players connected and authorized in a shared game world |
| shader-programming-glsl | builder | — | sickn33/agentic-awesome-skills | GPU-side effects and materials written in GLSL |
| bdistill-knowledge-extraction | builder | — | sickn33/agentic-awesome-skills ai-research/bdistill-knowledge-extraction | pulls a clean set of facts out of a model's replies or a locally run model |
| maintain-codex-wiki | builder | — | sickn33/agentic-awesome-skills knowledge-management/maintain-codex-wiki | runs an engineering wiki where each change is reviewed first and cites its sources |
| faf-wizard | builder | — | sickn33/agentic-awesome-skills productivity/faf-wizard | writes a single context file telling an agent what a project is about |
| json-canvas | builder | — | sickn33/agentic-awesome-skills productivity/json-canvas | draws canvas diagrams saved as plain files |
| kernel-prompt | builder | — | sickn33/agentic-awesome-skills productivity/kernel-prompt | drafts and sharpens an instruction to give a model |
| read-all-adrs | aide | — | sickn33/agentic-awesome-skills productivity/read-all-adrs | goes through every decision record, then sums up where the project stands |
| setup-help | aide | — | sickn33/agentic-awesome-skills productivity/setup-help | guides a person through an install one step at a time |
| usage-engineer | aide | — | sickn33/agentic-awesome-skills productivity/usage-engineer | trims token waste and needless retries from coding-agent sessions |
| entropy-box | builder | — | sickn33/agentic-awesome-skills research/entropy-box | grounds loose requirements for embodied AI into workable workflows |
| agent-self-scheduling | builder | — | sickn33/agentic-awesome-skills | Schedules AI agent runs with cron, loops or external clocks, and keeps autonomous timers from running away. |
| goal-instruction-writer | builder | — | sickn33/agentic-awesome-skills; alirezarezvani/claude-skills productivity/fable-goal/skills/fable-goal | Previews, drafts, refines and audits durable agent goals, with acceptance evidence, drift controls and proportional checks. |
| agent-creator | builder | — | sickn33/agentic-awesome-skills | Creates custom AI subagents with a proper plugin structure, a generated persona and companion routing skills. |
| computer-use-agents | builder | — | sickn33/agentic-awesome-skills | Builds agents that use a computer as a person does: viewing the screen, moving the cursor and clicking. |
| agent-memory | builder | — | sickn33/agentic-awesome-skills; alirezarezvani/claude-skills engineering-team/self-improving-agent/skills/remember; alirezarezvani/claude-skills engineering-team/self-improving-agent/skills/memory-review; alirezarezvani/claude-skills engineering-team/self-improving-agent/skills/promote; alirezarezvani/claude-skills engineering/agent-memory/skills/agent-memory; Asymptote-Labs/agent-beacon agent-skills/skills (beacon-memory-recall, beacon-memory-distill, beacon-memory-promote), read only: all three need the Beacon program on the machine, and distill sends a redacted projection of chosen session traces to a third-party scoring service after the person agrees | A hybrid memory system giving AI agents persistent, searchable knowledge. |
| prompt-engineering | builder | — | sickn33/agentic-awesome-skills | Prompt engineering patterns, practices and optimisation techniques, and when each of them applies. |
| tool-design | builder | — | sickn33/agentic-awesome-skills | Builds tools agents can use well, including the reduction patterns that keep a tool set small. |
| llm-structured-output | builder | — | sickn33/agentic-awesome-skills | Gets reliable JSON, enums and typed objects out of a model through response formats, tool use and schema constraints. |
| llm-security | builder | — | sickn33/agentic-awesome-skills; alirezarezvani/claude-skills engineering-team/skills/ai-security | Assesses LLM applications and AI agents for prompt injection, tool abuse and retrieval exposure. |
| llm-app-patterns | builder | — | sickn33/agentic-awesome-skills | Architecture and integration sketches for LLM applications, with explicit retrieval, tool, privacy and verification choices. |
| embedding-strategies | builder | — | sickn33/agentic-awesome-skills | How to choose and tune embedding models for a vector search application. |
| vector-index-tuning | builder | — | sickn33/agentic-awesome-skills | Tunes a vector index for latency, recall and memory, from its parameters to the choice of index. |
| hybrid-search-implementation | builder | — | sickn33/agentic-awesome-skills | Combines vector and keyword search to improve retrieval in a RAG or search system. |
| seek-and-analyze-video | builder | — | sickn33/agentic-awesome-skills | Seeks through and analyses video content, keeping a persistent visual memory of what was seen. |
| audio-transcriber | builder | — | sickn33/agentic-awesome-skills | Turns audio recordings into Markdown documentation with summaries. |
| voice-agents | builder | — | sickn33/agentic-awesome-skills | Builds voice agents in which a person speaks to a system and is answered in kind. |
| ai-wrapper-product | builder | — | sickn33/agentic-awesome-skills | Builds a product that wraps a model's API into one focused tool. |
| adopt | reviewer | — | Donchitos/Claude-Code-Game-Studios skills/adopt | whether a project's existing artifacts actually work: each read against what it must do |
| architecture-review | reviewer | — | Donchitos/Claude-Code-Game-Studios skills/architecture-review | every requirement in the design documents traced to the decision that covers it, and the gaps named |
| create-architecture | builder | — | Donchitos/Claude-Code-Game-Studios skills/create-architecture | the architecture blueprint a game is built to, written before any code |
| create-control-manifest | builder | — | Donchitos/Claude-Code-Game-Studios skills/create-control-manifest | the accepted decisions turned into a short must-do and never-do coding rules list per system |
| create-epics | builder | — | Donchitos/Claude-Code-Game-Studios skills/create-epics | the design documents and the architecture turned into epics, one per module |
| create-stories | builder | — | Donchitos/Claude-Code-Game-Studios skills/create-stories | one epic broken into stories a person can implement, each with its acceptance criteria |
| consistency-check | reviewer | — | Donchitos/Claude-Code-Game-Studios skills/consistency-check | the design documents scanned against the project's entity list for conflicts between them |
| content-audit | reviewer | — | Donchitos/Claude-Code-Game-Studios skills/content-audit | what the design documents say a game holds, set against what is built |
| map-systems | builder | — | Donchitos/Claude-Code-Game-Studios skills/map-systems | a concept split into its systems, with what depends on what mapped and the design order set |
| gate-check | reviewer | — | Donchitos/Claude-Code-Game-Studios skills/gate-check | whether the work is ready to move on to the next development stage |
| milestone-review | reviewer | — | Donchitos/Claude-Code-Game-Studios skills/milestone-review | a milestone's completeness, quality, risk and the go or no-go call |
| project-stage-detect | aide | — | Donchitos/Claude-Code-Game-Studios skills/project-stage-detect | the project's state read, its stage named, and what is missing before the next one |
| cut | aide | — | Donchitos/Claude-Code-Game-Studios skills/cut | what to cut and what to polish to finish the game, proposed from the brief and what is built, each cut the person's to pick |
| scope-check | reviewer | — | Donchitos/Claude-Code-Game-Studios skills/scope-check | what is being built set against the plan it started from |
| quick-design | builder | — | Donchitos/Claude-Code-Game-Studios skills/quick-design | a short spec for a small change: a tuning pass or a minor mechanic |
| design-review | reviewer | — | Donchitos/Claude-Code-Game-Studios skills/design-review | one design document read for completeness, consistency, implementability and the project's standards |
| review-all-gdds | reviewer | — | Donchitos/Claude-Code-Game-Studios skills/review-all-gdds | one review across all the design documents: contradictions, dominant strategies, imbalance, overload, drift from the pillars |
| propagate-design-change | builder | — | Donchitos/Claude-Code-Game-Studios skills/propagate-design-change | the decisions a changed design document has made stale, found, and each walked through |
| reverse-document | builder | — | Donchitos/Claude-Code-Game-Studios skills/reverse-document | the design or architecture documents, or a game's brief, written from the code a project already has |
| balance-check | reviewer | — | Donchitos/Claude-Code-Game-Studios skills/balance-check | outliers, broken progressions, degenerate strategies and economy imbalances found in the numbers and formulas |
| playtest-report | builder | — | Donchitos/Claude-Code-Game-Studios skills/playtest-report | playtest notes turned into structured feedback, or the report laid out to fill |
| qa-plan | builder | — | Donchitos/Claude-Code-Game-Studios skills/qa-plan | a sprint's test plan: which stories need logic, integration, visual or interface checks, and what is tested by hand |
| test-setup | builder | — | Donchitos/Claude-Code-Game-Studios skills/test-setup | a project's test framework and its continuous integration set up |
| test-helpers | builder | — | Donchitos/Claude-Code-Game-Studios skills/test-helpers | the test helper library an engine's tests need: assertions, factories, mocks |
| test-evidence-review | reviewer | — | Donchitos/Claude-Code-Game-Studios skills/test-evidence-review | what a test file actually asserts and what evidence it gives, rather than that it exists |
| soak-test | builder | — | Donchitos/Claude-Code-Game-Studios skills/soak-test | a long-play protocol: what to watch and log for slow leaks, fatigue and late edge cases |
| smoke-check | reviewer | — | Donchitos/Claude-Code-Game-Studios skills/smoke-check | the critical-path gate before a hand-off to QA: the automated suite run and read |
| vertical-slice | builder | — | Donchitos/Claude-Code-Game-Studios skills/vertical-slice | the whole loop built end to end, to prove it is achievable before production is committed to |
| bug-report | builder | — | Donchitos/Claude-Code-Game-Studios skills/bug-report | a structured bug report from a description, or a read of the code for the bugs likely in it |
| bug-triage | reviewer | — | Donchitos/Claude-Code-Game-Studios skills/bug-triage | open bugs sorted by priority against severity, placed in sprints, and the trends named |
| day-one-patch | builder | — | Donchitos/Claude-Code-Game-Studios skills/day-one-patch | the focused fix for the known issues found once the master build is signed off |
| hotfix | builder | — | Donchitos/Claude-Code-Game-Studios skills/hotfix | a fix taken outside the sprint: its branch, approvals, backport and audit trail |
| next-step | aide | — | Donchitos/Claude-Code-Game-Studios skills/next-step | the one next step named: make a game, change it after play, grow it, or the next studio step |
| start | aide | — | Donchitos/Claude-Code-Game-Studios skills/start | a first-time user walked into the work, with the workflow to begin with picked |
| security-audit | reviewer | — | Donchitos/Claude-Code-Game-Studios skills/security-audit | a game's security read: save tampering, cheat vectors, network exploits, exposed data, input checks |
| setup-engine | builder | — | Donchitos/Claude-Code-Game-Studios skills/setup-engine | a project's engine set up and its version pinned |
| retrospective | aide | — | Donchitos/Claude-Code-Game-Studios skills/retrospective | a sprint or milestone retrospective from the work done, the velocity and the blockers |
| launch-checklist | reviewer | — | Donchitos/Claude-Code-Game-Studios skills/launch-checklist | launch readiness across every department, with the go or no-go sign-offs |
| release-checklist | reviewer | — | Donchitos/Claude-Code-Game-Studios skills/release-checklist | the pre-release checks: the build, certification, store metadata, launch readiness |
| gdd-authoring | builder | — | Donchitos/Claude-Code-Game-Studios skills/design-system | one system's design document written section by section, its dependencies cross-referenced |
| 007 | reviewer | — | sickn33/agentic-awesome-skills security/007 | security audit, hardening and threat modeling with STRIDE and PASTA, red- and blue-team work, OWASP checks and code review |
| access-review | reviewer | — | sickn33/agentic-awesome-skills security/access-review; mukul975/Anthropic-Cybersecurity-Skills skills/performing-access-review-and-certification; mukul975/Anthropic-Cybersecurity-Skills skills/performing-entitlement-review-with-sailpoint-iiq; alirezarezvani/claude-skills ra-qm-team/access-lifecycle/skills/access-lifecycle | runs periodic access reviews and certifications, with access governance and recertification workflows |
| active-directory-attacks | reviewer | — | sickn33/agentic-awesome-skills security/active-directory-attacks; mukul975/Anthropic-Cybersecurity-Skills skills/performing-active-directory-vulnerability-assessment; mukul975/Anthropic-Cybersecurity-Skills skills/executing-active-directory-attack-simulation; mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-active-directory-acl-abuse | assesses Active Directory attack paths through scoped configuration review and controlled lab validation |
| ai-agent-security | builder | — | sickn33/agentic-awesome-skills security/ai-agent-security; mukul975/Anthropic-Cybersecurity-Skills skills/securing-agentic-ai-tool-invocation | secures AI agents against prompt injection, tool abuse and data exfiltration with defence in depth |
| ai-coding-agent-guardrails | builder | — | sickn33/agentic-awesome-skills security/ai-coding-agent-guardrails; alirezarezvani/claude-skills engineering/security-guidance/skills/security-guidance | secures AI coding agents with permission boundaries and secret protection |
| ai-red-teaming | reviewer | — | sickn33/agentic-awesome-skills security/ai-red-teaming; mukul975/Anthropic-Cybersecurity-Skills skills/red-teaming-llms-with-garak | runs structured AI red-team exercises for jailbreak resistance, data-exfiltration risk and harmful output |
| ai-security-hardening | builder | — | sickn33/agentic-awesome-skills security/ai-security-hardening | hardens AI and LLM deployments against prompt injection, data exfiltration, model theft and supply-chain attacks |
| anti-reversing-techniques | reviewer | — | sickn33/agentic-awesome-skills security/anti-reversing-techniques | analyses anti-debugging, obfuscation and anti-tamper techniques during authorised binary analysis |
| apk-redteam-pipeline | builder | — | sickn33/agentic-awesome-skills security/apk-redteam-pipeline; mukul975/Anthropic-Cybersecurity-Skills skills/performing-dynamic-analysis-of-android-app | an end-to-end red-team pipeline for Android APKs |
| apk-reverse | builder | — | sickn33/agentic-awesome-skills security/apk-reverse; mukul975/Anthropic-Cybersecurity-Skills skills/performing-android-app-static-analysis-with-mobsf | reverse-engineers Android APKs: unpacking, Java decompilation, smali modification, repacking and signing |
| asset-inventory | builder | — | sickn33/agentic-awesome-skills security/asset-inventory; mukul975/Anthropic-Cybersecurity-Skills skills/performing-cloud-asset-inventory-with-cartography | maintains the IT asset inventory and configuration management database for hardware, software and cloud |
| attack-chain | builder | — | sickn33/agentic-awesome-skills security/attack-chain | plans and runs an authorised multi-stage attack path from reconnaissance and initial access onward |
| attack-tree-construction | builder | — | sickn33/agentic-awesome-skills security/attack-tree-construction | builds attack trees that map threat paths and attack scenarios |
| audit-logging | builder | — | sickn33/agentic-awesome-skills security/audit-logging; mukul975/Anthropic-Cybersecurity-Skills skills/building-cloud-siem-with-sentinel | sets up centralised audit logging and SIEM integration, with log retention and security monitoring |
| auth-implementation-patterns | builder | — | sickn33/agentic-awesome-skills security/auth-implementation-patterns; mukul975/Anthropic-Cybersecurity-Skills skills/configuring-oauth2-authorization-flow | implements or reviews authentication and authorisation with explicit token, session and resource-access boundaries |
| bb-methodology | builder | — | sickn33/agentic-awesome-skills security/bb-methodology | the method to open a bug-bounty hunt with, and to return to when the target changes or the hunt loses its way |
| binary-analysis-patterns | reviewer | — | sickn33/agentic-awesome-skills security/binary-analysis-patterns | patterns and techniques for analysing compiled binaries and their assembly |
| binary-diff | builder | — | sickn33/agentic-awesome-skills security/binary-diff | diffs binaries across versions and recovers function names without PDBs |
| bug-bounty | builder | — | sickn33/agentic-awesome-skills security/bug-bounty | a complete bug-bounty workflow |
| cis-benchmarks | builder | — | sickn33/agentic-awesome-skills security/cis-benchmarks; mukul975/Anthropic-Cybersecurity-Skills skills/auditing-cloud-with-cis-benchmarks | audits and remediates CIS benchmark violations |
| client-secret-exposure-audit | reviewer | — | sickn33/agentic-awesome-skills security/client-secret-exposure-audit | audits a deployed web app for secrets exposed to the browser, from hardcoded keys in JavaScript to secrets in HTML |
| cloud-iam-deep | builder | — | sickn33/agentic-awesome-skills security/cloud-iam-deep; mukul975/Anthropic-Cybersecurity-Skills skills/auditing-entra-id-with-aadinternals | a cloud IAM red-team attack chain across AWS, Azure and GCP |
| cloud-k8s | reviewer | — | sickn33/agentic-awesome-skills security/cloud-k8s; mukul975/Anthropic-Cybersecurity-Skills skills/performing-kubernetes-penetration-testing | an authorised cloud, container and Kubernetes assessment covering metadata SSRF and IAM misconfiguration |
| constant-time-analysis | reviewer | — | sickn33/agentic-awesome-skills security/constant-time-analysis | analyses cryptographic code for operations that leak secrets through execution timing |
| container-hardening | builder | — | sickn33/agentic-awesome-skills security/container-hardening; mukul975/Anthropic-Cybersecurity-Skills skills/hardening-docker-containers-for-production | secures Docker images and container runtime configuration |
| container-scanning | reviewer | — | sickn33/agentic-awesome-skills security/container-scanning; mukul975/Anthropic-Cybersecurity-Skills skills/performing-container-security-scanning-with-trivy | scans container images for vulnerabilities with Trivy, Grype and cloud-native tools |
| darkmoon-pentest | builder | — | sickn33/agentic-awesome-skills security/darkmoon-pentest | starts, follows and triages authorised autonomous AI pentest runs on a self-hosted Darkmoon Pro instance |
| dast-scanning | reviewer | — | sickn33/agentic-awesome-skills security/dast-scanning; mukul975/Anthropic-Cybersecurity-Skills skills/integrating-dast-with-owasp-zap-in-pipeline | dynamic application security testing with OWASP ZAP, Burp Suite and Nikto |
| dependency-scanning | reviewer | — | sickn33/agentic-awesome-skills security/dependency-scanning; mukul975/Anthropic-Cybersecurity-Skills skills/performing-sca-dependency-scanning-with-snyk | scans package dependencies for known vulnerabilities with Snyk, Dependabot and OWASP Dependency-Check |
| differential-review | reviewer | — | sickn33/agentic-awesome-skills security/differential-review | security-focused code review of pull requests, commits and diffs |
| dotnet-reverse | builder | — | sickn33/agentic-awesome-skills security/dotnet-reverse | .NET and C# binary reverse engineering: managed PE analysis, dnSpyEx debugging and de4dot deobfuscation |
| dsl-vm-reverse | builder | — | sickn33/agentic-awesome-skills reverse-engineering/dsl-vm-reverse | reverse-engineers JavaScript-based custom DSL and VM interpreters and risk-control engines, starting from IIFE and switch-based operations |
| edr-bypass-re | reviewer | — | sickn33/agentic-awesome-skills security/edr-bypass-re | reviews EDR telemetry and known defence-evasion classes from offline evidence |
| email-security | reviewer | — | sickn33/agentic-awesome-skills security/email-security; mukul975/Anthropic-Cybersecurity-Skills skills/hunting-for-spearphishing-indicators | an authorised email security review: phishing analysis, SPF, DKIM and DMARC header authentication and BEC patterns |
| enterprise-vpn-attack | builder | — | sickn33/agentic-awesome-skills security/enterprise-vpn-attack | an attack matrix for external SSL VPN and remote-access appliances |
| ethical-hacking-methodology | builder | — | sickn33/agentic-awesome-skills security/ethical-hacking-methodology | the whole penetration-testing lifecycle, from reconnaissance through reporting |
| firewall-config | builder | — | sickn33/agentic-awesome-skills security/firewall-config; mukul975/Anthropic-Cybersecurity-Skills skills/implementing-gcp-vpc-firewall-rules | configures iptables, nftables and cloud firewalls, with network segmentation and traffic filtering |
| frontend-security-coder | builder | — | sickn33/agentic-awesome-skills security/frontend-security-coder | secure frontend coding practice for XSS prevention and output sanitisation |
| gha-security-review | reviewer | — | sickn33/agentic-awesome-skills security/gha-security-review; mukul975/Anthropic-Cybersecurity-Skills skills/securing-github-actions-workflows | reviews GitHub Actions workflows for exploitable vulnerabilities, with concrete attack paths |
| hunt-api-misconfig | reviewer | — | sickn33/agentic-awesome-skills security/hunt-api-misconfig | hunts API security misconfiguration |
| hunt-aspnet | reviewer | — | sickn33/agentic-awesome-skills security/hunt-aspnet | hunts ASP.NET-specific attack surface |
| hunt-ato | reviewer | — | sickn33/agentic-awesome-skills security/hunt-ato | hunts account takeover, by its taxonomy |
| hunt-auth-bypass | reviewer | — | sickn33/agentic-awesome-skills security/hunt-auth-bypass; mukul975/Anthropic-Cybersecurity-Skills skills/bypassing-authentication-with-forced-browsing | hunts authentication-bypass vulnerabilities |
| hunt-brute-force | reviewer | — | sickn33/agentic-awesome-skills security/hunt-brute-force; mukul975/Anthropic-Cybersecurity-Skills skills/hunting-credential-stuffing-attacks | hunts missing or weak rate limiting |
| hunt-business-logic | reviewer | — | sickn33/agentic-awesome-skills security/hunt-business-logic; mukul975/Anthropic-Cybersecurity-Skills skills/testing-for-business-logic-vulnerabilities | hunts business-logic vulnerabilities |
| hunt-cache-poison | reviewer | — | sickn33/agentic-awesome-skills security/hunt-cache-poison; mukul975/Anthropic-Cybersecurity-Skills skills/performing-web-cache-poisoning-attack | hunts cache-poisoning vulnerabilities |
| hunt-captcha-bypass | reviewer | — | sickn33/agentic-awesome-skills security/hunt-captcha-bypass | hunts CAPTCHA bypass |
| hunt-cicd | reviewer | — | sickn33/agentic-awesome-skills security/hunt-cicd; mukul975/Anthropic-Cybersecurity-Skills skills/detecting-supply-chain-attacks-in-ci-cd | hunts CI/CD pipeline vulnerabilities |
| hunt-clickjacking | reviewer | — | sickn33/agentic-awesome-skills security/hunt-clickjacking; mukul975/Anthropic-Cybersecurity-Skills skills/performing-clickjacking-attack-test | hunts clickjacking |
| hunt-cloud-misconfig | reviewer | — | sickn33/agentic-awesome-skills security/hunt-cloud-misconfig; alirezarezvani/claude-skills engineering-team/skills/cloud-security | hunts cloud and infrastructure misconfiguration |
| hunt-cors | reviewer | — | sickn33/agentic-awesome-skills security/hunt-cors; mukul975/Anthropic-Cybersecurity-Skills skills/testing-cors-misconfiguration | hunts CORS misconfiguration |
| hunt-csrf | reviewer | — | sickn33/agentic-awesome-skills security/hunt-csrf; mukul975/Anthropic-Cybersecurity-Skills skills/performing-csrf-attack-simulation | hunts CSRF vulnerabilities |
| hunt-deserialization | reviewer | — | sickn33/agentic-awesome-skills security/hunt-deserialization; mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-insecure-deserialization | hunts insecure deserialization |
| hunt-dispatch | builder | — | sickn33/agentic-awesome-skills security/hunt-dispatch | loads the skill set the hunt orchestrator works from |
| hunt-dom | reviewer | — | sickn33/agentic-awesome-skills security/hunt-dom | hunts client-side DOM vulnerabilities |
| hunt-exceptional-conditions | reviewer | — | sickn33/agentic-awesome-skills security/hunt-exceptional-conditions | hunts mishandled exceptional conditions |
| hunt-file-upload | reviewer | — | sickn33/agentic-awesome-skills security/hunt-file-upload | hunts file-upload bugs |
| hunt-fintech-graphql | reviewer | — | sickn33/agentic-awesome-skills security/hunt-fintech-graphql | hunts fintech-specific GraphQL vulnerabilities |
| hunt-forgot-password | reviewer | — | sickn33/agentic-awesome-skills security/hunt-forgot-password | hunts flaws in forgot-password and account-recovery authentication |
| hunt-graphql | reviewer | — | sickn33/agentic-awesome-skills security/hunt-graphql; mukul975/Anthropic-Cybersecurity-Skills skills/performing-graphql-security-assessment | hunts GraphQL vulnerabilities |
| hunt-grpc | reviewer | — | sickn33/agentic-awesome-skills security/hunt-grpc | hunts gRPC vulnerabilities |
| hunt-host-header | reviewer | — | sickn33/agentic-awesome-skills security/hunt-host-header; mukul975/Anthropic-Cybersecurity-Skills skills/testing-for-host-header-injection | hunts host-header injection |
| hunt-html-injection | reviewer | — | sickn33/agentic-awesome-skills security/hunt-html-injection | hunts HTML injection |
| hunt-http-smuggling | reviewer | — | sickn33/agentic-awesome-skills security/hunt-http-smuggling; mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-http-request-smuggling | hunts HTTP request smuggling across CL.TE, TE.CL, H2.CL and H2.TE |
| hunt-idor | reviewer | — | sickn33/agentic-awesome-skills security/hunt-idor; mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-idor-vulnerabilities | hunts IDOR vulnerabilities, built from public bug-bounty reports |
| hunt-jwt-crypto | reviewer | — | sickn33/agentic-awesome-skills security/hunt-jwt-crypto; mukul975/Anthropic-Cybersecurity-Skills skills/testing-for-json-web-token-vulnerabilities | hunts JWT cryptographic failures |
| hunt-k8s | reviewer | — | sickn33/agentic-awesome-skills security/hunt-k8s | hunts Kubernetes and Docker |
| hunt-laravel | reviewer | — | sickn33/agentic-awesome-skills security/hunt-laravel | hunts Laravel-specific vulnerabilities |
| hunt-ldap | reviewer | — | sickn33/agentic-awesome-skills security/hunt-ldap | hunts LDAP and XPath injection |
| hunt-lfi | reviewer | — | sickn33/agentic-awesome-skills security/hunt-lfi; mukul975/Anthropic-Cybersecurity-Skills skills/performing-directory-traversal-testing | hunts local and remote file inclusion and path traversal |
| hunt-llm-ai | reviewer | — | sickn33/agentic-awesome-skills security/hunt-llm-ai; mukul975/Anthropic-Cybersecurity-Skills skills/implementing-llm-guardrails-for-security | hunts LLM and AI feature bugs |
| hunt-mfa-bypass | reviewer | — | sickn33/agentic-awesome-skills security/hunt-mfa-bypass | hunts MFA and 2FA bypass |
| hunt-nextjs | reviewer | — | sickn33/agentic-awesome-skills security/hunt-nextjs | hunts Next.js-specific vulnerabilities |
| hunt-nodejs | reviewer | — | sickn33/agentic-awesome-skills security/hunt-nodejs | hunts Node.js-specific vulnerabilities |
| hunt-nosqli | reviewer | — | sickn33/agentic-awesome-skills security/hunt-nosqli; mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-nosql-injection-vulnerabilities | hunts NoSQL injection |
| hunt-ntlm-info | reviewer | — | sickn33/agentic-awesome-skills security/hunt-ntlm-info | hunts NTLM and Negotiate information disclosure on internet-reachable IIS, SharePoint and Exchange |
| hunt-oauth | reviewer | — | sickn33/agentic-awesome-skills security/hunt-oauth; mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-oauth-misconfiguration | hunts OAuth vulnerabilities, built from public bug-bounty reports |
| hunt-open-redirect | reviewer | — | sickn33/agentic-awesome-skills security/hunt-open-redirect; mukul975/Anthropic-Cybersecurity-Skills skills/testing-for-open-redirect-vulnerabilities | hunts open redirect |
| hunt-race-condition | reviewer | — | sickn33/agentic-awesome-skills security/hunt-race-condition; mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-race-condition-vulnerabilities | hunts race-condition vulnerabilities |
| hunt-rag-vector | reviewer | — | sickn33/agentic-awesome-skills security/hunt-rag-vector; mukul975/Anthropic-Cybersecurity-Skills skills/assessing-vector-and-embedding-weaknesses | hunts vector-store and embedding-layer weaknesses in RAG pipelines, OWASP LLM08 |
| hunt-rce | reviewer | — | sickn33/agentic-awesome-skills security/hunt-rce | hunts remote code execution, built from public bug-bounty reports |
| hunt-saml | reviewer | — | sickn33/agentic-awesome-skills security/hunt-saml | hunts SAML and SSO attacks |
| hunt-session | reviewer | — | sickn33/agentic-awesome-skills security/hunt-session | hunts session-management vulnerabilities |
| hunt-shadow-api | reviewer | — | sickn33/agentic-awesome-skills security/hunt-shadow-api; mukul975/Anthropic-Cybersecurity-Skills skills/detecting-shadow-api-endpoints | hunts shadow, zombie and undocumented API surface, OWASP API9 |
| hunt-sharepoint | reviewer | — | sickn33/agentic-awesome-skills security/hunt-sharepoint | hunts on-premises Microsoft SharePoint farms, 2013, 2016, 2019 and Subscription Edition |
| hunt-source-leak | reviewer | — | sickn33/agentic-awesome-skills security/hunt-source-leak | hunts source-code and build-artefact leakage |
| hunt-spa-api | reviewer | — | sickn33/agentic-awesome-skills security/hunt-spa-api | finds a single-page app's hidden backend API in its public JavaScript bundle, then tests that API for broken access control |
| hunt-springboot | reviewer | — | sickn33/agentic-awesome-skills security/hunt-springboot | hunts Spring Boot-specific vulnerabilities |
| hunt-sqli | reviewer | — | sickn33/agentic-awesome-skills security/hunt-sqli; mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-sql-injection-with-sqlmap | hunts SQL injection |
| hunt-ssrf | reviewer | — | sickn33/agentic-awesome-skills security/hunt-ssrf; mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-server-side-request-forgery | hunts server-side request forgery |
| hunt-ssti | reviewer | — | sickn33/agentic-awesome-skills security/hunt-ssti; mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-template-injection-vulnerabilities | hunts server-side template injection across Jinja2, Twig and Freemarker |
| hunt-subdomain | reviewer | — | sickn33/agentic-awesome-skills security/hunt-subdomain; mukul975/Anthropic-Cybersecurity-Skills skills/performing-subdomain-enumeration-with-subfinder | hunts subdomain-takeover vulnerabilities |
| hunt-tls-network | reviewer | — | sickn33/agentic-awesome-skills security/hunt-tls-network; mukul975/Anthropic-Cybersecurity-Skills skills/performing-ssl-tls-security-assessment | hunts TLS, SSL and DNS misconfiguration |
| hunt-websocket | reviewer | — | sickn33/agentic-awesome-skills security/hunt-websocket; mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-websocket-vulnerabilities | hunts WebSocket vulnerabilities |
| hunt-xss | reviewer | — | sickn33/agentic-awesome-skills security/hunt-xss; mukul975/Anthropic-Cybersecurity-Skills skills/testing-for-xss-vulnerabilities-with-burpsuite | hunts cross-site scripting |
| hunt-xxe | reviewer | — | sickn33/agentic-awesome-skills security/hunt-xxe; mukul975/Anthropic-Cybersecurity-Skills skills/testing-for-xml-injection-vulnerabilities | hunts XML external entity vulnerabilities |
| identity-federation | reviewer | — | sickn33/agentic-awesome-skills security/identity-federation; mukul975/Anthropic-Cybersecurity-Skills skills/building-identity-federation-with-saml-azure-ad; mukul975/Anthropic-Cybersecurity-Skills skills/implementing-saml-sso-with-okta | assesses federated identity systems: SAML, OIDC and OAuth2 flows and SSO misconfiguration |
| infinity | builder | — | sickn33/agentic-awesome-skills security/infinity | enforces a strict input boundary of detect, classify, filter and verify for untrusted data |
| ios-redteam-pipeline | builder | — | sickn33/agentic-awesome-skills security/ios-redteam-pipeline; mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-ios-app-security-with-objection | an end-to-end iOS red-team pipeline |
| js-reverse | builder | — | sickn33/agentic-awesome-skills security/js-reverse | front-end JavaScript reverse engineering: locating signature chains and analysing encrypted request parameters |
| kubernetes-hardening | builder | — | sickn33/agentic-awesome-skills security/kubernetes-hardening; mukul975/Anthropic-Cybersecurity-Skills skills/implementing-kubernetes-pod-security-standards | sets Kubernetes security contexts, Pod Security Standards and network policies |
| laravel-security-audit | reviewer | — | sickn33/agentic-awesome-skills security/laravel-security-audit | audits Laravel applications for vulnerabilities and misconfiguration |
| linux-hardening | builder | — | sickn33/agentic-awesome-skills security/linux-hardening; mukul975/Anthropic-Cybersecurity-Skills skills/hardening-linux-endpoint-with-cis-benchmark | applies CIS benchmarks and hardens Linux servers |
| linux-privilege-escalation | builder | — | sickn33/agentic-awesome-skills security/linux-privilege-escalation; mukul975/Anthropic-Cybersecurity-Skills skills/performing-privilege-escalation-on-linux | runs a systematic privilege-escalation assessment on Linux systems, finding and exploiting misconfiguration |
| llm-app-security | builder | — | sickn33/agentic-awesome-skills security/llm-app-security | secures LLM-powered applications with input validation, output controls, tenant isolation and abuse prevention |
| macos-reverse | builder | — | sickn33/agentic-awesome-skills security/macos-reverse | authorised macOS and Mach-O reverse engineering: codesign inspection and Objective-C and Swift recovery |
| malware-analysis | reviewer | — | sickn33/agentic-awesome-skills security/malware-analysis; mukul975/Anthropic-Cybersecurity-Skills skills/performing-malware-ioc-extraction | analyses suspected malware statically, dynamically and behaviourally: IOC extraction and YARA and Sigma rules |
| marketplace-rbac-audit | reviewer | — | sickn33/agentic-awesome-skills security/marketplace-rbac-audit | audits multi-role marketplace authorisation across roles, resource ownership and tenant boundaries |
| mcp-dependency-drift-audit | reviewer | — | sickn33/agentic-awesome-skills security/mcp-dependency-drift-audit | statically audits MCP configuration for mutable npm and npx package references before approval or CI, running nothing |
| mcp-server-security | builder | — | sickn33/agentic-awesome-skills security/mcp-server-security; mukul975/Anthropic-Cybersecurity-Skills skills/auditing-mcp-servers-for-tool-poisoning | secures Model Context Protocol servers with transport encryption, tool authorisation and input validation |
| meme-coin-audit | reviewer | — | sickn33/agentic-awesome-skills security/meme-coin-audit | audits meme coin and token security |
| mid-engagement-ir-detection | reviewer | — | sickn33/agentic-awesome-skills security/mid-engagement-ir-detection | detects client SOC patches, attacker activity and security-state changes during an engagement |
| model-supply-chain-security | builder | — | sickn33/agentic-awesome-skills security/model-supply-chain-security | secures the AI model supply chain with artefact signing, provenance attestation and SBOM workflows |
| mtls-configuration | builder | — | sickn33/agentic-awesome-skills security/mtls-configuration; mukul975/Anthropic-Cybersecurity-Skills skills/implementing-mtls-for-zero-trust-services | configures mutual TLS for zero-trust service-to-service communication |
| offensive-osint | builder | — | sickn33/agentic-awesome-skills security/offensive-osint; mukul975/Anthropic-Cybersecurity-Skills skills/performing-osint-with-spiderfoot | an operational arsenal for authorised external red-team and bug-bounty reconnaissance |
| osint-methodology | builder | — | sickn33/agentic-awesome-skills security/osint-methodology; mukul975/Anthropic-Cybersecurity-Skills skills/performing-open-source-intelligence-gathering | OSINT method for external red-team operations and authorised attack-surface assessment |
| ot-ics | reviewer | — | sickn33/agentic-awesome-skills security/ot-ics | an authorised OT and ICS security assessment covering Purdue-model zoning review and PLC and SCADA exposure |
| patch-diff-exploit | builder | — | sickn33/agentic-awesome-skills security/patch-diff-exploit | finds vulnerability fixes in vendor patches, diffs binaries across versions and builds N-day proofs of concept |
| penetration-testing | builder | — | sickn33/agentic-awesome-skills security/penetration-testing; mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-vulnerabilities-with-metasploit-framework; mukul975/Anthropic-Cybersecurity-Skills skills/performing-ssrf-vulnerability-exploitation; mukul975/Anthropic-Cybersecurity-Skills skills/conducting-network-penetration-test; alirezarezvani/claude-skills engineering-team/skills/security-pen-testing | basic penetration testing and security assessment |
| pentest-checklist | builder | — | sickn33/agentic-awesome-skills security/pentest-checklist; mukul975/Anthropic-Cybersecurity-Skills skills/executing-red-team-engagement-planning | a checklist for planning, running and following up a penetration test |
| permission-manager | builder | — | sickn33/agentic-awesome-skills security/permission-manager | manages opencode permissions: reviews always-allow lists and suggests safe read-only commands |
| policy-as-code | builder | — | sickn33/agentic-awesome-skills security/policy-as-code; mukul975/Anthropic-Cybersecurity-Skills skills/implementing-policy-as-code-with-open-policy-agent | implements policy as code with OPA, Sentinel and Kyverno, and automates enforcement in CI/CD |
| privacy-mask | builder | — | sickn33/agentic-awesome-skills security/privacy-mask | masks, redacts, anonymises and censors personal data in screenshots and images |
| privilege-escalation-methods | builder | — | sickn33/agentic-awesome-skills security/privilege-escalation-methods; mukul975/Anthropic-Cybersecurity-Skills skills/performing-privilege-escalation-assessment | the techniques for escalating from a low-privileged user to root or administrator |
| prompt-injection-defense | builder | — | sickn33/agentic-awesome-skills security/prompt-injection-defense; mukul975/Anthropic-Cybersecurity-Skills skills/detecting-ai-model-prompt-injection-attacks | defends AI systems against prompt injection and indirect prompt attacks with input controls and tool permissions |
| protocol-reverse | builder | — | sickn33/agentic-awesome-skills security/protocol-reverse | authorised reverse engineering of custom binary protocols, Protobuf and gRPC schemas and WebSocket frames |
| pwn-chain | builder | — | sickn33/agentic-awesome-skills security/pwn-chain; mukul975/Anthropic-Cybersecurity-Skills skills/performing-binary-exploitation-analysis | goes from reverse engineering to a working exploit: stack, heap and kernel pwn workflows with pwntools |
| recon-scope-triage | reviewer | — | sickn33/agentic-awesome-skills security/recon-scope-triage | triages reconnaissance and attack-surface output for ownership before anything is tested |
| red-team-tactics | builder | — | sickn33/agentic-awesome-skills security/red-team-tactics; alirezarezvani/claude-skills engineering-team/skills/red-team | red-team tactics from MITRE ATT&CK: attack phases, detection evasion and reporting |
| redteam-mindset | builder | — | sickn33/agentic-awesome-skills security/redteam-mindset | red-team operator discipline |
| reverse-engineer | builder | — | sickn33/agentic-awesome-skills security/reverse-engineer | binary analysis, disassembly, decompilation and software analysis |
| sast-configuration | builder | — | sickn33/agentic-awesome-skills security/sast-configuration; mukul975/Anthropic-Cybersecurity-Skills skills/implementing-semgrep-for-custom-sast-rules | sets up static application security testing tools and writes their custom rules |
| sast-scanning | reviewer | — | sickn33/agentic-awesome-skills security/sast-scanning; mukul975/Anthropic-Cybersecurity-Skills skills/integrating-sast-into-github-actions-pipeline | static application security testing with Semgrep, CodeQL and SonarQube |
| sbom-supply-chain | builder | — | sickn33/agentic-awesome-skills security/sbom-supply-chain; mukul975/Anthropic-Cybersecurity-Skills skills/implementing-supply-chain-security-with-in-toto | generates, signs and verifies SBOMs and provenance attestations to secure the software supply chain |
| secrets-management | builder | — | sickn33/agentic-awesome-skills security/secrets-management; mukul975/Anthropic-Cybersecurity-Skills skills/implementing-secrets-management-with-vault | secure secrets management for CI/CD pipelines with Vault, AWS Secrets Manager and other tools |
| security-and-hardening | builder | — | sickn33/agentic-awesome-skills security/security-and-hardening; alirezarezvani/claude-skills engineering-team/skills/senior-secops | hardens code against vulnerabilities in user input, authentication and data storage |
| security-auditor | reviewer | — | sickn33/agentic-awesome-skills security/security-auditor; mukul975/Anthropic-Cybersecurity-Skills skills/performing-soc2-type2-audit-preparation; mukul975/Anthropic-Cybersecurity-Skills skills/achieving-cmmc-level-2-compliance | security audit across DevSecOps, cybersecurity and compliance frameworks |
| security-automation | builder | — | sickn33/agentic-awesome-skills security/security-automation; mukul975/Anthropic-Cybersecurity-Skills skills/implementing-patch-management-workflow | automates security workflows and remediation: security pipelines and automated compliance checks |
| sharp-edges | reviewer | — | sickn33/agentic-awesome-skills security/sharp-edges | reviews misuse-prone security APIs, configuration defaults and cryptographic interfaces |
| skill-security-audit | reviewer | — | sickn33/agentic-awesome-skills security/skill-security-audit | audits an Agent Skill, MCP server, connector or desktop extension before installation by tracing code and dependencies |
| smtp-penetration-testing | reviewer | — | sickn33/agentic-awesome-skills security/smtp-penetration-testing | assesses SMTP servers for vulnerabilities |
| solidity-security | builder | — | sickn33/agentic-awesome-skills security/solidity-security; mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-ethereum-smart-contract-vulnerabilities | smart-contract security: best practice, vulnerability prevention and secure Solidity development patterns |
| src-hunter | builder | — | sickn33/agentic-awesome-skills pentest-tools/src-hunter | a bug-bounty and SRC vulnerability-hunting workflow in five phases, from intake and reconnaissance through enumeration and hunt |
| ssh-penetration-testing | reviewer | — | sickn33/agentic-awesome-skills security/ssh-penetration-testing | assesses SSH servers: enumeration, credential attacks and vulnerability exploitation |
| ssl-tls-management | builder | — | sickn33/agentic-awesome-skills security/ssl-tls-management; mukul975/Anthropic-Cybersecurity-Skills skills/configuring-tls-1-3-for-secure-communications; mukul975/Anthropic-Cybersecurity-Skills skills/performing-ssl-certificate-lifecycle-management | manages SSL and TLS certificates with Let's Encrypt and internal PKI, including secure HTTPS and certificate renewal |
| stride-analysis-patterns | reviewer | — | sickn33/agentic-awesome-skills security/stride-analysis-patterns | applies the STRIDE method to identify threats systematically |
| supply-chain-attack-recon | reviewer | — | sickn33/agentic-awesome-skills security/supply-chain-attack-recon | an authorised read-only review of public software supply-chain exposure |
| supply-chain-attack-response | builder | — | sickn33/agentic-awesome-skills security/supply-chain-attack-response; mukul975/Anthropic-Cybersecurity-Skills skills/hunting-for-supply-chain-compromise | detects, responds to and prevents software supply-chain attacks on package registries and container images |
| supply-chain-security | builder | — | sickn33/agentic-awesome-skills security/supply-chain-security; mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-sbom-for-supply-chain-vulnerabilities; mukul975/Anthropic-Cybersecurity-Skills skills/verifying-build-provenance-with-slsa-sigstore | supply-chain security assessment: SBOM generation, SCA scanning and CI/CD pipeline review |
| thick-client | reviewer | — | sickn33/agentic-awesome-skills security/thick-client; mukul975/Anthropic-Cybersecurity-Skills skills/performing-thick-client-application-penetration-test | authorised security testing of desktop thick clients: local storage, update channels, IPC and traffic interception |
| threat-hunting | builder | — | sickn33/agentic-awesome-skills security/threat-hunting; mukul975/Anthropic-Cybersecurity-Skills skills/building-threat-hunt-hypothesis-framework; alirezarezvani/claude-skills engineering-team/skills/threat-detection | blue-team threat hunting: detection engineering with Sigma and YARA, and SIEM query design |
| threat-intelligence | builder | — | sickn33/agentic-awesome-skills security/threat-intelligence; mukul975/Anthropic-Cybersecurity-Skills skills/automating-ioc-enrichment | authorised OSINT and cyber threat intelligence: enriching IOCs, campaigns, impersonation and scams |
| threat-mitigation-mapping | builder | — | sickn33/agentic-awesome-skills security/threat-mitigation-mapping; mukul975/Anthropic-Cybersecurity-Skills skills/implementing-threat-modeling-with-mitre-attack; mukul975/Anthropic-Cybersecurity-Skills skills/implementing-mitre-attack-coverage-mapping | maps identified threats to the controls and mitigations that answer them |
| top-web-vulnerabilities | builder | — | sickn33/agentic-awesome-skills security/top-web-vulnerabilities | an overlapping reference of common web-application vulnerability patterns |
| triage-validation | reviewer | — | sickn33/agentic-awesome-skills security/triage-validation; mukul975/Anthropic-Cybersecurity-Skills skills/triaging-security-incident | validates a finding before any report is written |
| variant-analysis | reviewer | — | sickn33/agentic-awesome-skills security/variant-analysis | finds similar vulnerabilities and bugs across codebases by pattern-based analysis |
| vpn-setup | builder | — | sickn33/agentic-awesome-skills security/vpn-setup; mukul975/Anthropic-Cybersecurity-Skills skills/deploying-tailscale-for-zero-trust-vpn | configures WireGuard, OpenVPN and cloud VPNs for secure remote access and site-to-site connectivity |
| vulnerability-scanning | reviewer | — | sickn33/agentic-awesome-skills security/vulnerability-scanning; mukul975/Anthropic-Cybersecurity-Skills skills/performing-authenticated-vulnerability-scan; mukul975/Anthropic-Cybersecurity-Skills skills/performing-agentless-vulnerability-scanning; mukul975/Anthropic-Cybersecurity-Skills skills/building-vulnerability-scanning-workflow; mukul975/Anthropic-Cybersecurity-Skills skills/performing-vulnerability-scanning-with-nessus | scans systems and dependencies for CVEs and security vulnerabilities |
| waf-setup | builder | — | sickn33/agentic-awesome-skills security/waf-setup; mukul975/Anthropic-Cybersecurity-Skills skills/implementing-cloud-waf-rules | deploys and tunes Web Application Firewalls with rules for OWASP Top 10 protection |
| web2-recon | builder | — | sickn33/agentic-awesome-skills security/web2-recon; mukul975/Anthropic-Cybersecurity-Skills skills/performing-dns-enumeration-and-zone-transfer | a Web2 reconnaissance pipeline |
| web3-audit | reviewer | — | sickn33/agentic-awesome-skills security/web3-audit; mukul975/Anthropic-Cybersecurity-Skills skills/auditing-foundry-smart-contract-security | smart-contract security audit |
| wifi-wireless | reviewer | — | sickn33/agentic-awesome-skills security/wifi-wireless; mukul975/Anthropic-Cybersecurity-Skills skills/performing-wireless-security-assessment-with-kismet | an authorised wireless assessment: Wi-Fi capture, WPA handshake analysis and rogue-AP detection research |
| windows-ad | reviewer | — | sickn33/agentic-awesome-skills security/windows-ad; mukul975/Anthropic-Cybersecurity-Skills skills/conducting-pass-the-ticket-attack | authorised Active Directory and Windows identity attacks: Kerberos abuse, AD CS escalation and BloodHound path analysis |
| windows-hardening | builder | — | sickn33/agentic-awesome-skills security/windows-hardening; mukul975/Anthropic-Cybersecurity-Skills skills/hardening-windows-endpoint-with-cis-benchmark | hardens Windows servers to security baselines and CIS benchmarks with Group Policy and Windows Defender |
| windows-privilege-escalation | reviewer | — | sickn33/agentic-awesome-skills security/windows-privilege-escalation | systematic methods for finding and exploiting privilege escalation on Windows |
| wordpress-penetration-testing | reviewer | — | sickn33/agentic-awesome-skills security/wordpress-penetration-testing | assesses WordPress installations for common vulnerabilities and REST permission boundaries in core and plugins |
| yes-md | builder | — | sickn33/agentic-awesome-skills security/yes-md | six-layer AI governance with safety gates, evidence-based debugging and anti-slack detection |
| zero-trust | builder | — | sickn33/agentic-awesome-skills security/zero-trust; mukul975/Anthropic-Cybersecurity-Skills skills/implementing-zero-trust-in-cloud | implements zero-trust network architecture with identity-based access and micro-segmentation |
| analyzing-cloud-storage-access-patterns | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-cloud-storage-access-patterns | finds abnormal access to S3, GCS and Azure Blob in data-event logs |
| analyzing-office365-audit-logs-for-compromise | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-office365-audit-logs-for-compromise | reads Office 365 audit logs for the forwarding and inbox rules that hide a compromise |
| auditing-aws-s3-bucket-permissions | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/auditing-aws-s3-bucket-permissions | audits S3 bucket permissions for public access and over-broad grants |
| auditing-azure-active-directory-configuration | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/auditing-azure-active-directory-configuration | audits Entra ID authentication policy and risky configuration |
| auditing-gcp-iam-permissions | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/auditing-gcp-iam-permissions | audits GCP IAM bindings for primitive roles and over-permissive grants |
| auditing-kubernetes-cluster-rbac | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/auditing-kubernetes-cluster-rbac | audits a cluster's RBAC for wildcard permissions and over-broad roles |
| auditing-terraform-infrastructure-for-security | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/auditing-terraform-infrastructure-for-security | audits Terraform for misconfiguration with Checkov, tfsec and Terrascan |
| detecting-aws-cloudtrail-anomalies | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-aws-cloudtrail-anomalies | finds unusual API calls in CloudTrail against a statistical baseline |
| detecting-aws-credential-exposure-with-trufflehog | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-aws-credential-exposure-with-trufflehog | scans repositories, pipelines and configuration for exposed AWS credentials with TruffleHog |
| detecting-aws-guardduty-findings-automation | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-aws-guardduty-findings-automation | answers GuardDuty findings automatically through EventBridge and Lambda |
| detecting-aws-iam-privilege-escalation | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-aws-iam-privilege-escalation | finds AWS IAM privilege-escalation paths with Cloudsplaining |
| detecting-azure-lateral-movement | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-azure-lateral-movement | detects lateral movement in Entra ID from Graph audit logs |
| detecting-azure-service-principal-abuse | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-azure-service-principal-abuse | detects abused service principals in Entra ID with KQL queries |
| detecting-azure-storage-account-misconfigurations | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-azure-storage-account-misconfigurations | audits Azure storage for public access, long-lived SAS tokens and missing encryption |
| detecting-compromised-cloud-credentials | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-compromised-cloud-credentials | notices compromised cloud credentials across AWS, Azure and GCP from anomalous API use |
| detecting-cryptomining-in-cloud | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-cryptomining-in-cloud | detects and answers unauthorised mining in a cloud account |
| detecting-oauth-token-theft | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-oauth-token-theft | detects OAuth token theft and replay in Entra ID |
| detecting-s3-data-exfiltration-attempts | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-s3-data-exfiltration-attempts | detects exfiltration from S3 in CloudTrail data events and flow logs |
| detecting-serverless-function-injection | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-serverless-function-injection | detects injection against Lambda, Azure Functions and Cloud Functions |
| detecting-shadow-it-cloud-usage | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-shadow-it-cloud-usage | finds unapproved SaaS and cloud use in proxy and DNS logs |
| detecting-suspicious-oauth-application-consent | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-suspicious-oauth-application-consent | finds risky OAuth consent grants in Entra ID |
| emulating-cloud-attacks-with-stratus-red-team | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/emulating-cloud-attacks-with-stratus-red-team | runs Stratus Red Team's mapped attacks across AWS, Azure, GCP and Kubernetes |
| enumerating-cloud-with-cloudfox | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/enumerating-cloud-with-cloudfox | enumerates a cloud account read-only with CloudFox |
| exploiting-aws-with-pacu | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-aws-with-pacu | runs the Pacu AWS exploitation framework end to end |
| implementing-aws-config-rules-for-compliance | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-aws-config-rules-for-compliance | writes AWS Config rules for continuous compliance |
| implementing-aws-macie-for-data-classification | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-aws-macie-for-data-classification | turns on Macie to find and classify sensitive data in S3 |
| implementing-aws-nitro-enclave-security | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-aws-nitro-enclave-security | builds Nitro Enclave confidential-computing environments |
| implementing-aws-security-hub-compliance | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-aws-security-hub-compliance | deploys Security Hub over Config to aggregate findings and hold compliance |
| implementing-azure-defender-for-cloud | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-azure-defender-for-cloud | turns on Defender for Cloud across VMs, containers, SQL, storage and Key Vault |
| implementing-cloud-dlp-for-data-protection | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-cloud-dlp-for-data-protection | puts cloud data-loss prevention in place with Macie, Cloud DLP, Purview and Information Protection |
| implementing-cloud-security-posture-management | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-cloud-security-posture-management | keeps a multi-cloud posture monitored for misconfiguration and drift |
| implementing-cloud-workload-protection | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-cloud-workload-protection | watches cloud workloads at runtime for threats and process behaviour |
| implementing-gcp-binary-authorization | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-gcp-binary-authorization | sets GCP Binary Authorization with KMS attestors and Container Analysis |
| implementing-gcp-organization-policy-constraints | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-gcp-organization-policy-constraints | writes GCP organization policy constraints through gcloud and Terraform |
| managing-cloud-identity-with-okta | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/managing-cloud-identity-with-okta | runs Okta as the identity provider for AWS, Azure and GCP |
| performing-aws-account-enumeration-with-scout-suite | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-aws-account-enumeration-with-scout-suite | enumerates an AWS account read-only with ScoutSuite |
| performing-aws-privilege-escalation-assessment | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-aws-privilege-escalation-assessment | runs an authorised AWS privilege-escalation assessment |
| performing-cloud-forensics-with-aws-cloudtrail | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-cloud-forensics-with-aws-cloudtrail | investigates an AWS compromise by querying CloudTrail and Athena |
| performing-cloud-native-threat-hunting-with-aws-detective | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-cloud-native-threat-hunting-with-aws-detective | hunts an AWS incident through Detective's behaviour graphs |
| performing-gcp-penetration-testing-with-gcpbucketbrute | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-gcp-penetration-testing-with-gcpbucketbrute | tests GCP storage exposure with GCPBucketBrute |
| performing-gcp-security-assessment-with-forseti | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-gcp-security-assessment-with-forseti | assesses a GCP estate with Forseti |
| securing-aws-iam-permissions | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/securing-aws-iam-permissions | hardens AWS IAM to least privilege with boundaries and scoping |
| securing-container-registry-images | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/securing-container-registry-images | scans, signs and admits registry images from ECR, ACR, GCR and Docker Hub |
| securing-kubernetes-on-cloud | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/securing-kubernetes-on-cloud | hardens EKS, AKS and GKE with pod security, network policy and workload identity |
| securing-serverless-functions | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/securing-serverless-functions | hardens serverless platforms with least-privilege roles and input limits |
| analyzing-kubernetes-audit-logs | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-kubernetes-audit-logs | reads API-server audit logs for exec-into-pod, secret access and RBAC changes |
| benchmarking-kubernetes-with-kube-bench | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/benchmarking-kubernetes-with-kube-bench | runs kube-bench against a cluster as a Job, a DaemonSet or a binary |
| detecting-container-drift-at-runtime | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-container-drift-at-runtime | notices binary, filesystem and configuration drift in a running container |
| detecting-container-escape-attempts | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-container-escape-attempts | detects escape attempts through namespaces, capabilities and kernel exploits |
| detecting-container-runtime-threats-with-falco | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-container-runtime-threats-with-falco | runs Falco on the eBPF driver across Kubernetes and Docker |
| escaping-containers-to-host | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/escaping-containers-to-host | breaks out of a container to the host through privileged pods, host mounts, runC and exposed docker sockets |
| hardening-docker-daemon-configuration | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/hardening-docker-daemon-configuration | hardens the Docker daemon with user namespaces, TLS, logging and live restore |
| implementing-container-image-minimal-base-with-distroless | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-container-image-minimal-base-with-distroless | builds images on distroless bases to cut attack surface |
| implementing-container-network-policies-with-calico | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-container-network-policies-with-calico | writes Calico's own policy kinds beyond the upstream network policy |
| implementing-image-provenance-verification-with-cosign | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-image-provenance-verification-with-cosign | signs and verifies image provenance with Cosign, keyed and keyless |
| implementing-rbac-hardening-for-kubernetes | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-rbac-hardening-for-kubernetes | designs least-privilege roles and cluster roles and audits their bindings |
| implementing-runtime-security-with-tetragon | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-runtime-security-with-tetragon | watches and enforces in the kernel with Cilium Tetragon |
| performing-kubernetes-etcd-security-assessment | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-kubernetes-etcd-security-assessment | assesses etcd for encryption at rest, TLS peers and clients, and access |
| scanning-kubernetes-manifests-with-kubesec | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/scanning-kubernetes-manifests-with-kubesec | scores manifests with Kubesec for privilege-escalation risk |
| securing-container-registry-with-harbor | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/securing-container-registry-with-harbor | configures Harbor's scanning, signing and replication controls |
| securing-helm-chart-deployments | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/securing-helm-chart-deployments | verifies chart signatures and provenance and lints rendered templates |
| building-devsecops-pipeline-with-gitlab-ci | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-devsecops-pipeline-with-gitlab-ci | builds a GitLab pipeline that embeds static, dynamic, container and secret scanning |
| implementing-code-signing-for-artifacts | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-code-signing-for-artifacts | signs build artefacts with GPG, Sigstore and platform signing |
| implementing-fuzz-testing-in-cicd-with-aflplusplus | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-fuzz-testing-in-cicd-with-aflplusplus | puts coverage-guided fuzzing with AFL++ into a pipeline |
| implementing-infrastructure-as-code-security-scanning | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-infrastructure-as-code-security-scanning | scans infrastructure as code with Checkov, tfsec and KICS in the pipeline |
| implementing-secrets-scanning-in-ci-cd | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-secrets-scanning-in-ci-cd | scans a pipeline for leaked secrets with gitleaks and trufflehog |
| analyzing-persistence-mechanisms-in-linux | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-persistence-mechanisms-in-linux | scans Linux hosts for the cron, systemd, LD_PRELOAD and shell-profile entries that keep an intruder present |
| analyzing-ransomware-network-indicators | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-ransomware-network-indicators | finds ransomware traffic: beaconing, TOR exit use and extortion-site lookups |
| detecting-dcsync-attack-in-active-directory | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-dcsync-attack-in-active-directory | detects DCSync replication abuse in Active Directory event logs |
| detecting-dll-sideloading-attacks | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-dll-sideloading-attacks | detects DLL side-loading and search-order hijacking on Windows endpoints |
| detecting-email-forwarding-rules-attack | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-email-forwarding-rules-attack | detects the inbox forwarding rules an intruder leaves to keep reading mail |
| detecting-golden-ticket-attacks-in-kerberos-logs | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-golden-ticket-attacks-in-kerberos-logs | detects forged Kerberos golden tickets in domain controller logs |
| detecting-kerberoasting-attacks | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-kerberoasting-attacks | detects anomalous Kerberos service-ticket requests that signal Kerberoasting |
| detecting-pass-the-hash-attacks | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-pass-the-hash-attacks | detects pass-the-hash logons from NTLM authentication patterns |
| detecting-privilege-escalation-attempts | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-privilege-escalation-attempts | detects privilege-escalation attempts across Windows and Linux |
| detecting-service-account-abuse | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-service-account-abuse | detects abused service accounts by their interactive and unusual logons |
| detecting-suspicious-powershell-execution | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-suspicious-powershell-execution | hunts encoded commands, download cradles and AMSI bypass in PowerShell |
| detecting-t1003-credential-dumping-with-edr | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-t1003-credential-dumping-with-edr | detects credential dumping from LSASS, SAM, NTDS.dit and cached secrets |
| detecting-t1055-process-injection-with-sysmon | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-t1055-process-injection-with-sysmon | detects process injection: DLL injection, hollowing and APC injection |
| detecting-wmi-persistence | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-wmi-persistence | detects WMI event-subscription persistence from Sysmon events |
| fleet-hunting-with-velociraptor | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/fleet-hunting-with-velociraptor | deploys a Velociraptor server and runs VQL hunts across a fleet |
| hunting-evtx-with-chainsaw | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/hunting-evtx-with-chainsaw | hunts collected Windows event logs with Chainsaw and the SigmaHQ rules |
| hunting-for-beaconing-with-frequency-analysis | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/hunting-for-beaconing-with-frequency-analysis | finds command-and-control beaconing by its timing and jitter |
| hunting-for-cobalt-strike-beacons | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/hunting-for-cobalt-strike-beacons | detects Cobalt Strike beacon traffic by its default TLS and profile tells |
| hunting-for-data-exfiltration-indicators | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/hunting-for-data-exfiltration-indicators | hunts exfiltration in network telemetry: unusual flows, DNS tunnelling and large uploads |
| hunting-for-dcom-lateral-movement | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/hunting-for-dcom-lateral-movement | hunts DCOM-based lateral movement across Windows hosts |
| hunting-for-defense-evasion-via-timestomping | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/hunting-for-defense-evasion-via-timestomping | detects NTFS timestamp manipulation that hides an intruder's files |
| hunting-for-dns-based-persistence | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/hunting-for-dns-based-persistence | hunts DNS hijacking and dangling records used to keep a foothold |
| hunting-for-dns-tunneling-with-zeek | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/hunting-for-dns-tunneling-with-zeek | detects DNS tunnelling and covert exfiltration in Zeek logs |
| hunting-for-domain-fronting-c2-traffic | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/hunting-for-domain-fronting-c2-traffic | detects domain fronting by the mismatch between the SNI and the HTTP host |
| hunting-for-lateral-movement-via-wmi | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/hunting-for-lateral-movement-via-wmi | detects WMI-based lateral movement |
| hunting-for-living-off-the-cloud-techniques | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/hunting-for-living-off-the-cloud-techniques | hunts abuse of legitimate cloud services for command and control |
| hunting-for-living-off-the-land-binaries | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/hunting-for-living-off-the-land-binaries | hunts abuse of signed system binaries for execution |
| hunting-for-ntlm-relay-attacks | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/hunting-for-ntlm-relay-attacks | detects NTLM relay from logon type 3 and NTLMSSP authentication patterns |
| hunting-for-registry-persistence-mechanisms | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/hunting-for-registry-persistence-mechanisms | hunts the registry keys that make a program run at logon or startup |
| hunting-for-scheduled-task-persistence | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/hunting-for-scheduled-task-persistence | runs a hypothesis-driven hunt for scheduled-task persistence |
| hunting-for-shadow-copy-deletion | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/hunting-for-shadow-copy-deletion | hunts volume shadow copy deletion that precedes ransomware encryption |
| hunting-for-t1098-account-manipulation | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/hunting-for-t1098-account-manipulation | hunts shadow admin creation, SID-history injection and group tampering |
| hunting-for-unusual-service-installations | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/hunting-for-unusual-service-installations | detects suspicious Windows service installations in the System log |
| hunting-for-webshell-activity | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/hunting-for-webshell-activity | hunts web shells on internet-facing servers |
| performing-threat-hunting-with-yara-rules | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-threat-hunting-with-yara-rules | hunts malware and suspicious files across a host estate with YARA rules |
| analyzing-campaign-attribution-evidence | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-campaign-attribution-evidence | weighs campaign evidence to attribute an operation to an actor |
| analyzing-certificate-transparency-for-phishing | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-certificate-transparency-for-phishing | watches certificate transparency logs for phishing and lookalike domains |
| analyzing-cyber-kill-chain | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-cyber-kill-chain | places intrusion activity against the cyber kill chain's phases |
| analyzing-malware-family-relationships-with-malpedia | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-malware-family-relationships-with-malpedia | looks up malware families, aliases and naming in Malpedia |
| analyzing-ransomware-leak-site-intelligence | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-ransomware-leak-site-intelligence | monitors ransomware leak sites for structured victim intelligence |
| analyzing-typosquatting-domains-with-dnstwist | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-typosquatting-domains-with-dnstwist | generates domain permutations and checks DNS for typosquatting |
| building-adversary-infrastructure-tracking-system | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-adversary-infrastructure-tracking-system | builds automated tracking of adversary infrastructure |
| building-threat-intelligence-platform | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-threat-intelligence-platform | designs and deploys a threat intelligence platform from open-source parts |
| collecting-threat-intelligence-with-misp | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/collecting-threat-intelligence-with-misp | deploys MISP with its feeds and works it through the API |
| correlating-threat-campaigns | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/correlating-threat-campaigns | correlates incidents, indicators and behaviours into one campaign |
| generating-threat-intelligence-reports | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/generating-threat-intelligence-reports | writes threat intelligence reports at strategic, operational and tactical level |
| hunting-advanced-persistent-threats | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/hunting-advanced-persistent-threats | hunts advanced persistent threats with hypothesis-driven method |
| implementing-diamond-model-analysis | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-diamond-model-analysis | analyses intrusions through the Diamond Model |
| implementing-security-information-sharing-with-stix2 | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-security-information-sharing-with-stix2 | creates, validates and shares STIX 2.1 intelligence |
| implementing-taxii-server-with-opentaxii | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-taxii-server-with-opentaxii | deploys and operates a TAXII 2.1 server |
| implementing-threat-intelligence-lifecycle-management | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-threat-intelligence-lifecycle-management | builds a CTI programme around the six-phase intelligence lifecycle |
| mapping-mitre-attack-techniques | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/mapping-mitre-attack-techniques | maps observed behaviour and detections to MITRE ATT&CK techniques |
| modeling-threats-with-opencti | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/modeling-threats-with-opencti | models threat actors and intrusions in OpenCTI |
| monitoring-darkweb-sources | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/monitoring-darkweb-sources | monitors dark-web forums, marketplaces and leak sites for mentions of the organisation |
| performing-brand-monitoring-for-impersonation | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-brand-monitoring-for-impersonation | monitors domains, social media and apps for brand impersonation |
| performing-ip-reputation-analysis-with-shodan | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-ip-reputation-analysis-with-shodan | reads an IP's reputation and exposure from Shodan |
| performing-malware-hash-enrichment-with-virustotal | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-malware-hash-enrichment-with-virustotal | enriches file hashes through VirusTotal's multi-engine reports |
| performing-paste-site-monitoring-for-credentials | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-paste-site-monitoring-for-credentials | monitors paste sites for leaked credentials and keys |
| performing-threat-emulation-with-atomic-red-team | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-threat-emulation-with-atomic-red-team | runs Atomic Red Team tests to validate detections |
| performing-threat-landscape-assessment-for-sector | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-threat-landscape-assessment-for-sector | assesses the threat landscape for one sector |
| profiling-threat-actor-groups | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/profiling-threat-actor-groups | profiles APT, criminal and hacktivist groups |
| tracking-threat-actor-infrastructure | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/tracking-threat-actor-infrastructure | maps adversary infrastructure: command-and-control, phishing domains and exploit hosts |
| detecting-insider-threat-with-ueba | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-insider-threat-with-ueba | builds user and entity behaviour analytics that notices insider threat |
| detecting-pass-the-ticket-attacks | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-pass-the-ticket-attacks | detects Kerberos pass-the-ticket from ticket-request event patterns |
| detecting-rdp-brute-force-attacks | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-rdp-brute-force-attacks | detects RDP brute force from failed logon records |
| analyzing-network-flow-data-with-netflow | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-network-flow-data-with-netflow | reads NetFlow and IPFIX records to spot volumetric anomalies, port scanning, exfiltration and command-and-control |
| analyzing-network-packets-with-scapy | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-network-packets-with-scapy | crafts, sniffs and dissects packets with Scapy to read a capture or test a filter |
| analyzing-network-traffic-with-wireshark | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-network-traffic-with-wireshark | reads packet captures in Wireshark and tshark to find malicious traffic |
| conducting-man-in-the-middle-attack-simulation | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/conducting-man-in-the-middle-attack-simulation | simulates a man-in-the-middle attack in an authorised lab with Ettercap, mitmproxy and Bettercap |
| configuring-network-segmentation-with-vlans | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/configuring-network-segmentation-with-vlans | segments a network with 802.1Q VLANs on managed switches |
| configuring-snort-ids-for-intrusion-detection | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/configuring-snort-ids-for-intrusion-detection | installs and tunes Snort 3 with custom and community rules |
| detecting-arp-poisoning-in-network-traffic | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-arp-poisoning-in-network-traffic | detects Layer 2 ARP spoofing with ARPWatch, dynamic ARP inspection and packet capture |
| detecting-command-and-control-over-dns | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-command-and-control-over-dns | detects command-and-control tunnelled over DNS by Iodine, dnscat2 and dns2tcp |
| detecting-lateral-movement-in-network | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-lateral-movement-in-network | finds lateral movement in authentication logs, network flows and endpoint telemetry |
| detecting-network-anomalies-with-zeek | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-network-anomalies-with-zeek | deploys Zeek as a passive monitor and reads its structured connection logs |
| exploiting-bgp-hijacking-vulnerabilities | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-bgp-hijacking-vulnerabilities | simulates BGP hijacking in an authorised lab and tests route origin validation |
| exploiting-ipv6-vulnerabilities | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-ipv6-vulnerabilities | finds and exploits IPv6-specific weaknesses: SLAAC spoofing, router advertisement flooding and more |
| exploiting-smb-vulnerabilities-with-metasploit | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-smb-vulnerabilities-with-metasploit | exploits SMB weaknesses with Metasploit during an authorised test |
| implementing-bgp-security-with-rpki | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-bgp-security-with-rpki | secures BGP with RPKI route origin authorisations and validation |
| implementing-browser-isolation-for-zero-trust | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-browser-isolation-for-zero-trust | deploys remote browser isolation as part of a zero trust architecture |
| implementing-network-access-control | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-network-access-control | enforces 802.1X port-based access control with RADIUS and PacketFence |
| implementing-network-segmentation-with-firewall-zones | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-network-segmentation-with-firewall-zones | segments a network with firewall security zones, inter-zone ACLs and VLANs |
| implementing-network-traffic-analysis-with-arkime | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-network-traffic-analysis-with-arkime | queries Arkime full packet capture to search sessions and pull pcaps |
| performing-ssl-tls-inspection-configuration | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-ssl-tls-inspection-configuration | configures break-and-inspect TLS on firewalls and forward proxies |
| scanning-network-with-nmap-advanced | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/scanning-network-with-nmap-advanced | runs advanced Nmap reconnaissance with the scripting engine and evasion controls |
| configuring-microsegmentation-for-zero-trust | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/configuring-microsegmentation-for-zero-trust | enforces least-privilege workload-to-workload access with microsegmentation |
| deploying-software-defined-perimeter | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/deploying-software-defined-perimeter | deploys a software-defined perimeter with single packet authorisation |
| implementing-cisa-zero-trust-maturity-model | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-cisa-zero-trust-maturity-model | assesses and progressively implements the CISA Zero Trust Maturity Model across its pillars |
| implementing-device-posture-assessment-in-zero-trust | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-device-posture-assessment-in-zero-trust | gates zero trust access on device posture and endpoint health |
| detecting-bluetooth-low-energy-attacks | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-bluetooth-low-energy-attacks | detects and analyses Bluetooth Low Energy attacks: sniffing, replay and GATT exposure |
| deploying-active-directory-honeytokens | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/deploying-active-directory-honeytokens | plants honeytokens in Active Directory, including decoy privileged accounts |
| deploying-cloud-deception-with-decoy-resources | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/deploying-cloud-deception-with-decoy-resources | deploys cloud-native decoy resources across AWS, Azure and GCP |
| designing-adversary-engagement-with-mitre-engage | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/designing-adversary-engagement-with-mitre-engage | plans and measures an adversary engagement operation with MITRE Engage |
| implementing-deception-based-detection-with-canarytoken | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-deception-based-detection-with-canarytoken | deploys and monitors Canary Tokens through the Thinkst Canary API |
| implementing-network-deception-with-honeypots | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-network-deception-with-honeypots | runs network honeypots with OpenCanary, T-Pot or Cowrie |
| detecting-anomalies-in-industrial-control-systems | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-anomalies-in-industrial-control-systems | detects OT anomalies with machine learning on OT baselines and physics-based rules |
| detecting-attacks-on-historian-servers | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-attacks-on-historian-servers | detects attacks on OT historian servers from their logs and behaviour |
| detecting-dnp3-protocol-anomalies | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-dnp3-protocol-anomalies | detects DNP3 anomalies by watching for unauthorised control commands |
| detecting-modbus-command-injection-attacks | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-modbus-command-injection-attacks | detects command injection against Modbus TCP/RTU by unauthorised register writes |
| implementing-dragos-platform-for-ot-monitoring | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-dragos-platform-for-ot-monitoring | deploys Dragos Platform sensors and detection analytics for OT |
| implementing-iec-62443-security-zones | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-iec-62443-security-zones | designs IEC 62443 security zones and conduits for industrial control systems |
| implementing-nerc-cip-compliance-controls | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-nerc-cip-compliance-controls | implements NERC CIP controls from asset categorisation through to recovery |
| implementing-ot-network-traffic-analysis-with-nozomi | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-ot-network-traffic-analysis-with-nozomi | deploys Nozomi Guardian sensors for passive OT traffic analysis |
| implementing-patch-management-for-ot-systems | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-patch-management-for-ot-systems | runs a patch programme for OT where IT-style patching breaks things |
| implementing-purdue-model-network-segmentation | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-purdue-model-network-segmentation | segments an OT network along the Purdue model |
| performing-ot-network-security-assessment | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-ot-network-security-assessment | assesses an OT network from outside and inside |
| performing-plc-firmware-security-analysis | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-plc-firmware-security-analysis | analyses PLC firmware for exploitable weaknesses |
| performing-power-grid-cybersecurity-assessment | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-power-grid-cybersecurity-assessment | assesses power grid generation, transmission and distribution security |
| performing-s7comm-protocol-security-analysis | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-s7comm-protocol-security-analysis | analyses Siemens S7comm and S7CommPlus security |
| performing-scada-hmi-security-assessment | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-scada-hmi-security-assessment | assesses SCADA human-machine interfaces for weakness |
| securing-remote-access-to-ot-environment | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/securing-remote-access-to-ot-environment | designs secure vendor and engineer remote access to an OT environment |
| exploiting-broken-link-hijacking | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-broken-link-hijacking | claims expired or dangling links to a third-party service that someone else could take over |
| exploiting-prototype-pollution-in-javascript | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-prototype-pollution-in-javascript | probes JavaScript object prototypes for pollution that changes what the program does |
| exploiting-type-juggling-vulnerabilities | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-type-juggling-vulnerabilities | tests loose type comparison in PHP and JavaScript for an authentication bypass |
| implementing-web-application-logging-with-modsecurity | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-web-application-logging-with-modsecurity | deploys ModSecurity with the OWASP Core Rule Set and tunes what it logs |
| performing-content-security-policy-bypass | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-content-security-policy-bypass | looks for Content-Security-Policy directives weak enough to allow script execution |
| performing-http-parameter-pollution-attack | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-http-parameter-pollution-attack | tests where a server and a proxy disagree over repeated parameters |
| performing-security-headers-audit | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-security-headers-audit | audits a site's security headers and what each leaves open |
| testing-for-broken-access-control | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/testing-for-broken-access-control | tests the access checks on each role and each object for gaps |
| testing-for-email-header-injection | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/testing-for-email-header-injection | tests contact forms and mail paths for injected headers and relay abuse |
| testing-for-sensitive-data-exposure | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/testing-for-sensitive-data-exposure | checks responses, caches and logs for personal data left in the open |
| detecting-api-enumeration-attacks | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-api-enumeration-attacks | detects systematic endpoint and identifier probing in API access logs |
| exploiting-api-injection-vulnerabilities | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-api-injection-vulnerabilities | injects into API parameters, headers and bodies to reach backend commands and queries |
| exploiting-excessive-data-exposure-in-api | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-excessive-data-exposure-in-api | reads API responses for more fields than the caller is entitled to |
| implementing-api-gateway-security-controls | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-api-gateway-security-controls | puts authentication, quotas and schema checks on an API gateway |
| implementing-api-key-security-controls | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-api-key-security-controls | issues, scopes, rotates and revokes API keys |
| implementing-api-rate-limiting-and-throttling | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-api-rate-limiting-and-throttling | applies rate limits and quotas per client and per route |
| implementing-api-schema-validation-security | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-api-schema-validation-security | validates request and response bodies against a schema as a security control |
| implementing-api-security-posture-management | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-api-security-posture-management | inventories API posture findings and drives them to closure |
| performing-api-fuzzing-with-restler | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-api-fuzzing-with-restler | fuzzes a REST API with RESTler and reads what breaks |
| performing-api-rate-limiting-bypass | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-api-rate-limiting-bypass | tries to slip past rate limits by header, address and timing tricks |
| performing-soap-web-service-security-testing | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-soap-web-service-security-testing | tests SOAP services for XML attacks, weak WS-Security and exposed methods |
| testing-api-authentication-weaknesses | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/testing-api-authentication-weaknesses | tests API authentication for weak tokens, missing expiry and replay |
| testing-api-for-mass-assignment-vulnerability | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/testing-api-for-mass-assignment-vulnerability | tries to write the fields an API never meant a client to set |
| implementing-runtime-application-self-protection | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-runtime-application-self-protection | runs a runtime self-protection agent and tunes its blocking rules |
| detecting-mobile-malware-behavior | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-mobile-malware-behavior | detects malicious behaviour in a mobile app's runtime activity |
| exploiting-deeplink-vulnerabilities | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-deeplink-vulnerabilities | tests app deep links for hijack and for actions the link should not reach |
| exploiting-insecure-data-storage-in-mobile | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-insecure-data-storage-in-mobile | checks what a mobile app writes to disk, keychain and backups |
| implementing-mobile-application-management | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-mobile-application-management | enrolls devices and applies a management policy to managed apps |
| intercepting-mobile-traffic-with-burpsuite | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/intercepting-mobile-traffic-with-burpsuite | intercepts a mobile app's traffic through a proxy the app trusts |
| performing-mobile-app-certificate-pinning-bypass | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-mobile-app-certificate-pinning-bypass | defeats certificate pinning to read a mobile app's traffic |
| testing-android-intents-for-vulnerabilities | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/testing-android-intents-for-vulnerabilities | tests exported activities, services and receivers for intent abuse |
| detecting-data-and-model-poisoning | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-data-and-model-poisoning | detects poisoned training data and tampered model artefacts |
| detecting-model-extraction-attacks | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-model-extraction-attacks | detects repeated queries that reconstruct a model or its training data |
| acquiring-disk-image-with-dd-and-dcfldd | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/acquiring-disk-image-with-dd-and-dcfldd | creates forensically sound bit-for-bit disk images with dd and dcfldd |
| analyzing-browser-forensics-with-hindsight | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-browser-forensics-with-hindsight | parses Chromium browser databases with Hindsight to correlate history, downloads and searches |
| analyzing-disk-image-with-autopsy | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-disk-image-with-autopsy | analyses raw, E01 and AFF disk images with Autopsy and The Sleuth Kit |
| analyzing-docker-container-forensics | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-docker-container-forensics | investigates a compromised Docker container from its layers, volumes, logs and runtime artefacts |
| analyzing-email-headers-for-phishing-investigation | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-email-headers-for-phishing-investigation | traces a phishing email's true origin from its Received chain and message identifiers |
| analyzing-linux-kernel-rootkits | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-linux-kernel-rootkits | detects kernel-level rootkits in Linux memory dumps with Volatility3 plugins |
| analyzing-linux-system-artifacts | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-linux-system-artifacts | examines Linux auth logs, cron and systemd persistence, shell history and SSH keys |
| analyzing-lnk-file-and-jump-list-artifacts | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-lnk-file-and-jump-list-artifacts | reads Windows shortcut and jump-list artefacts with LECmd and JLECmd |
| analyzing-mft-for-deleted-file-recovery | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-mft-for-deleted-file-recovery | reads the NTFS Master File Table with MFTECmd and analyzeMFT for deleted-file metadata |
| analyzing-outlook-pst-for-email-forensics | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-outlook-pst-for-email-forensics | parses Outlook PST and OST mail stores with libpff and pst-utils |
| analyzing-prefetch-files-for-execution-history | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-prefetch-files-for-execution-history | parses Windows Prefetch files to reconstruct what ran and when |
| analyzing-slack-space-and-file-system-artifacts | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-slack-space-and-file-system-artifacts | recovers data from NTFS slack space, the USN journal and alternate data streams |
| analyzing-usb-device-connection-history | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-usb-device-connection-history | reconstructs USB device history from registry keys, event logs and setupapi logs |
| analyzing-windows-amcache-artifacts | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-windows-amcache-artifacts | parses the Amcache hive with AmcacheParser to see what executed on a host |
| analyzing-windows-registry-for-artifacts | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-windows-registry-for-artifacts | extracts and reads Windows registry hives with RegRipper and Registry Explorer |
| analyzing-windows-shellbag-artifacts | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-windows-shellbag-artifacts | reconstructs folder access from Shellbag registry artefacts with SBECmd |
| building-super-timelines-with-plaso | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-super-timelines-with-plaso | builds forensic super-timelines with Plaso's log2timeline and psort |
| extracting-credentials-from-memory-dump | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/extracting-credentials-from-memory-dump | pulls cached credentials, hashes and Kerberos tickets out of a Windows memory dump |
| extracting-windows-event-logs-artifacts | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/extracting-windows-event-logs-artifacts | extracts and parses EVTX logs with Chainsaw, Hayabusa and EvtxECmd |
| generating-forensic-timelines-with-hayabusa | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/generating-forensic-timelines-with-hayabusa | runs Hayabusa over EVTX files to produce a Sigma-scored timeline |
| investigating-ransomware-attack-artifacts | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/investigating-ransomware-attack-artifacts | preserves and reads what a ransomware attack leaves behind to identify the family |
| performing-cloud-forensics-investigation | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-cloud-forensics-investigation | collects cloud forensic evidence by snapshotting volumes and capturing logs through the provider CLIs |
| performing-cloud-storage-forensic-acquisition | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-cloud-storage-forensic-acquisition | acquires evidence from Google Drive, OneDrive, Dropbox and Box |
| performing-file-carving-with-foremost | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-file-carving-with-foremost | carves files from disk images and unallocated space by header and footer signatures |
| performing-linux-log-forensics-investigation | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-linux-log-forensics-investigation | investigates syslog, auth.log and the systemd journal to reconstruct events |
| performing-malware-persistence-investigation | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-malware-persistence-investigation | works through Windows and Linux persistence mechanisms to find how malware survives |
| performing-memory-forensics-with-volatility3 | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-memory-forensics-with-volatility3 | analyses RAM dumps with Volatility 3 for processes, connections and injected code |
| performing-mobile-device-forensics-with-cellebrite | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-mobile-device-forensics-with-cellebrite | acquires and analyses mobile device data with Cellebrite UFED and open-source tools |
| performing-network-forensics-with-wireshark | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-network-forensics-with-wireshark | reconstructs network events from packet captures with Wireshark and tshark |
| performing-sqlite-database-forensics | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-sqlite-database-forensics | reads SQLite B-tree pages and recovers deleted records from app databases |
| performing-steganography-detection | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-steganography-detection | finds and extracts data hidden in images, audio and other media |
| performing-windows-artifact-analysis-with-eric-zimmerman-tools | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-windows-artifact-analysis-with-eric-zimmerman-tools | analyses Windows artefacts with the EZ Tools suite |
| recovering-deleted-files-with-photorec | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/recovering-deleted-files-with-photorec | recovers deleted files from disk images and storage media by signature with PhotoRec |
| triaging-windows-with-kape | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/triaging-windows-with-kape | runs KAPE to collect targeted Windows artefacts for triage |
| analyzing-android-malware-with-apktool | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-android-malware-with-apktool | statically analyses Android APK malware with apktool and jadx |
| analyzing-bootkit-and-rootkit-samples | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-bootkit-and-rootkit-samples | analyses bootkits and rootkits infecting the MBR, VBR and boot chain |
| analyzing-cobalt-strike-beacon-configuration | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-cobalt-strike-beacon-configuration | extracts Cobalt Strike beacon configuration from PE files and memory dumps |
| analyzing-cobaltstrike-malleable-c2-profiles | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-cobaltstrike-malleable-c2-profiles | parses Cobalt Strike Malleable C2 profiles with dissect.cobaltstrike |
| analyzing-command-and-control-communication | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-command-and-control-communication | reverse-engineers C2 beacon patterns over HTTP, HTTPS, DNS and custom protocols |
| analyzing-golang-malware-with-ghidra | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-golang-malware-with-ghidra | reverses Go-compiled malware in Ghidra from buildinfo and pclntab |
| analyzing-heap-spray-exploitation | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-heap-spray-exploitation | detects heap sprays in memory dumps with Volatility3 plugins |
| analyzing-linux-elf-malware | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-linux-elf-malware | analyses malicious Linux ELF binaries: botnets, miners, ransomware and rootkits |
| analyzing-macro-malware-in-office-documents | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-macro-malware-in-office-documents | analyses malicious VBA macros embedded in Office documents |
| analyzing-malware-behavior-with-cuckoo-sandbox | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-malware-behavior-with-cuckoo-sandbox | detonates samples in Cuckoo Sandbox to watch process, file and network behaviour |
| analyzing-malware-persistence-with-autoruns | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-malware-persistence-with-autoruns | enumerates persistence with Sysinternals Autoruns |
| analyzing-malware-sandbox-evasion-techniques | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-malware-sandbox-evasion-techniques | spots the timing, VM and hypervisor checks a sample uses to detect a sandbox |
| analyzing-network-covert-channels-in-malware | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-network-covert-channels-in-malware | detects DNS tunnelling, ICMP exfiltration and other covert channels |
| analyzing-network-traffic-of-malware | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-network-traffic-of-malware | reads the traffic a sample produces in a sandbox or during a live incident |
| analyzing-packed-malware-with-upx-unpacker | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-packed-malware-with-upx-unpacker | unpacks UPX-packed samples, including ones with modified magic bytes |
| analyzing-pdf-malware-with-pdfid | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-pdf-malware-with-pdfid | analyses malicious PDFs with PDFiD, pdf-parser and peepdf |
| analyzing-ransomware-encryption-mechanisms | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-ransomware-encryption-mechanisms | works out the algorithms, key handling and file routines a ransomware family uses |
| analyzing-supply-chain-malware-artifacts | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-supply-chain-malware-artifacts | investigates trojanised updates and compromised build pipelines |
| deobfuscating-javascript-malware | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/deobfuscating-javascript-malware | reverses obfuscated malicious JavaScript from phishing pages and skimmers |
| deobfuscating-powershell-obfuscated-malware | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/deobfuscating-powershell-obfuscated-malware | unwraps layered obfuscated PowerShell with AST analysis and dynamic tracing |
| detecting-fileless-malware-techniques | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-fileless-malware-techniques | detects malware that lives in memory through PowerShell, WMI and .NET reflection |
| detecting-process-injection-techniques | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-process-injection-techniques | detects DLL injection, process hollowing and related injection techniques |
| detecting-rootkit-activity | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-rootkit-activity | finds hidden processes, hooked system calls and modified kernel structures |
| extracting-config-from-agent-tesla-rat | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/extracting-config-from-agent-tesla-rat | extracts embedded configuration and exfiltration credentials from Agent Tesla samples |
| extracting-iocs-from-malware-samples | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/extracting-iocs-from-malware-samples | pulls file, network and host indicators out of a sample |
| performing-automated-malware-analysis-with-cape | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-automated-malware-analysis-with-cape | runs the CAPEv2 sandbox to detonate samples and collect their behaviour |
| performing-dynamic-analysis-with-any-run | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-dynamic-analysis-with-any-run | detonates samples in the ANY.RUN cloud sandbox and reads the report |
| performing-firmware-malware-analysis | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-firmware-malware-analysis | analyses firmware images for backdoors and unauthorised changes |
| performing-malware-triage-with-yara | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-malware-triage-with-yara | triages and classifies samples quickly with YARA rules |
| performing-static-malware-analysis-with-pe-studio | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-static-malware-analysis-with-pe-studio | reads PE headers, imports, strings and resources in PEStudio |
| performing-yara-rule-development-for-detection | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-yara-rule-development-for-detection | writes YARA and YARA-X rules from unique strings and byte sequences |
| reverse-engineering-dotnet-malware-with-dnspy | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/reverse-engineering-dotnet-malware-with-dnspy | reverses .NET malware in dnSpy to read the source and debug it |
| reverse-engineering-malware-with-ghidra | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/reverse-engineering-malware-with-ghidra | reverses malware in Ghidra's disassembler and decompiler |
| reverse-engineering-rust-malware | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/reverse-engineering-rust-malware | reverses Rust-compiled malware in IDA Pro and Ghidra |
| analyzing-network-traffic-for-incidents | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-network-traffic-for-incidents | reads captures and flow data to find adversary activity during an incident |
| analyzing-security-logs-with-splunk | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-security-logs-with-splunk | investigates incidents in Splunk Enterprise Security with SPL searches |
| building-incident-response-playbook | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-incident-response-playbook | writes structured incident response playbooks per incident type |
| building-incident-timeline-with-timesketch | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-incident-timeline-with-timesketch | builds a collaborative forensic timeline in Timesketch from many sources |
| building-malware-incident-communication-template | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-malware-incident-communication-template | writes communication templates for ransomware, wiper, trojan and worm incidents |
| collecting-indicators-of-compromise | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/collecting-indicators-of-compromise | collects, categorises and shares indicators during and after an incident |
| collecting-volatile-evidence-from-compromised-host | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/collecting-volatile-evidence-from-compromised-host | collects volatile evidence in order of volatility from a compromised host |
| conducting-cloud-incident-response | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/conducting-cloud-incident-response | responds to AWS, Azure and GCP incidents by identity-based containment and native log analysis |
| conducting-malware-incident-response | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/conducting-malware-incident-response | responds to endpoint malware: the family, the infection vector and its scope |
| conducting-phishing-incident-response | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/conducting-phishing-incident-response | responds to reported phishing: headers, indicators, and URL and attachment sandboxing |
| containing-active-breach | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/containing-active-breach | executes containment to stop an active adversary and prevent lateral movement |
| detecting-email-account-compromise | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-email-account-compromise | detects compromised O365 and Workspace accounts from audit logs and sign-in data |
| eradicating-malware-from-infected-systems | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/eradicating-malware-from-infected-systems | maps and removes malware, backdoors and persistence from infected hosts |
| implementing-velociraptor-for-ir-collection | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-velociraptor-for-ir-collection | deploys Velociraptor for endpoint artefact collection during an incident |
| performing-active-directory-compromise-investigation | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-active-directory-compromise-investigation | investigates AD compromise from authentication logs, replication metadata and Group Policy |
| performing-cloud-incident-containment-procedures | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-cloud-incident-containment-procedures | contains cloud incidents by revoking and disabling access through the provider CLIs |
| performing-disk-forensics-investigation | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-disk-forensics-investigation | runs a disk forensics investigation from imaging through file-system analysis to a timeline |
| performing-insider-threat-investigation | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-insider-threat-investigation | investigates an insider's misuse of the access they were trusted with |
| performing-ransomware-response | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-ransomware-response | runs ransomware response from detection through containment, analysis and recovery |
| testing-ransomware-recovery-procedures | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/testing-ransomware-recovery-procedures | tests backup restores and recovery procedures against ransomware scenarios |
| validating-backup-integrity-for-recovery | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/validating-backup-integrity-for-recovery | validates backups by hash verification and automated restore tests |
| analyzing-ransomware-payment-wallets | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-ransomware-payment-wallets | traces ransomware payment flows through blockchain analysis |
| building-ransomware-playbook-with-cisa-framework | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-ransomware-playbook-with-cisa-framework | writes a ransomware playbook aligned with the CISA StopRansomware guide |
| deploying-ransomware-canary-files | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/deploying-ransomware-canary-files | deploys and monitors ransomware canary files with Python's watchdog |
| detecting-ransomware-encryption-behavior | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-ransomware-encryption-behavior | detects encryption in progress from entropy and file-system I/O monitoring |
| detecting-ransomware-precursors-in-network | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-ransomware-precursors-in-network | detects early ransomware indicators in network traffic before encryption starts |
| implementing-anti-ransomware-group-policy | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-anti-ransomware-group-policy | blocks ransomware execution and spread with Windows Group Policy |
| implementing-immutable-backup-with-restic | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-immutable-backup-with-restic | makes ransomware-resistant backups with restic and S3 Object Lock |
| implementing-ransomware-backup-strategy | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-ransomware-backup-strategy | designs a 3-2-1-1-0 ransomware-resilient backup strategy |
| implementing-ransomware-kill-switch-detection | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-ransomware-kill-switch-detection | analyses mutex-based and domain-based ransomware kill switches |
| performing-ransomware-tabletop-exercise | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-ransomware-tabletop-exercise | plans and runs ransomware tabletop exercises |
| recovering-from-ransomware-attack | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/recovering-from-ransomware-attack | runs structured ransomware recovery following NIST and CISA guidance |
| web-artifacts-builder | builder | — | anthropics/skills skills/web-artifacts-builder | a multi-component HTML page built with React, Tailwind CSS and shadcn/ui, bundled into one file |
| claude-api | builder | — | anthropics/skills skills/claude-api | building on the Claude API and Anthropic's SDKs: choosing a model, tool use, streaming, prompt caching and moving between models |
| building-automated-malware-submission-pipeline | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-automated-malware-submission-pipeline | submitting samples to sandboxes automatically and reading the reports back |
| building-detection-rules-with-sigma | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-detection-rules-with-sigma | detection rules written in Sigma so they carry across SIEMs |
| building-incident-response-dashboard | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-incident-response-dashboard | one dashboard showing incident load, age and response times |
| building-soc-escalation-matrix | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-soc-escalation-matrix | which kinds of alert escalate, to whom, and how fast |
| building-soc-metrics-and-kpi-tracking | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-soc-metrics-and-kpi-tracking | measuring a SOC against the targets it set itself |
| building-soc-playbook-for-ransomware | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-soc-playbook-for-ransomware | the steps a SOC takes once ransomware is confirmed |
| building-threat-intelligence-enrichment-in-splunk | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-threat-intelligence-enrichment-in-splunk | enriching Splunk events from threat-intelligence lookups |
| building-threat-intelligence-feed-integration | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-threat-intelligence-feed-integration | pulling open and commercial feeds into detection |
| detecting-entra-offensive-tools-in-graph-logs | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-entra-offensive-tools-in-graph-logs | spotting ROADtools, AADInternals and GraphRunner in Entra logs |
| implementing-alert-fatigue-reduction | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-alert-fatigue-reduction | tuning alerts down to the ones worth waking someone for |
| implementing-siem-use-cases-for-detection | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-siem-use-cases-for-detection | the use cases a SIEM is set up to detect with |
| implementing-soar-playbook-with-palo-alto-xsoar | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-soar-playbook-with-palo-alto-xsoar | response playbooks automated in Palo Alto XSOAR |
| investigating-insider-threat-indicators | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/investigating-insider-threat-indicators | working an insider-threat case from its first indicator |
| investigating-phishing-email-incident | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/investigating-phishing-email-incident | taking a reported phishing email apart and containing it |
| performing-deception-technology-deployment | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-deception-technology-deployment | honeypots and decoys placed where an intruder will touch them |
| performing-ioc-enrichment-automation | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-ioc-enrichment-automation | indicators enriched automatically before anyone triages them |
| performing-lateral-movement-detection | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-lateral-movement-detection | finding an intruder moving from host to host |
| performing-log-source-onboarding-in-siem | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-log-source-onboarding-in-siem | bringing a new log source into a SIEM properly |
| performing-purple-team-exercise | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-purple-team-exercise | attackers and defenders exercising one detection together |
| performing-soc-tabletop-exercise | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-soc-tabletop-exercise | a SOC walked through a scenario with no live systems |
| performing-user-behavior-analytics | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-user-behavior-analytics | baselining each user and flagging departures from the baseline |
| analyzing-powershell-script-block-logging | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-powershell-script-block-logging | reading script-block logs for malicious PowerShell |
| analyzing-tls-certificate-transparency-logs | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/analyzing-tls-certificate-transparency-logs | finding an organisation's infrastructure in certificate transparency |
| detecting-beaconing-patterns-with-zeek | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-beaconing-patterns-with-zeek | catching regular callouts in Zeek connection logs |
| detecting-insider-data-exfiltration-via-dlp | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-insider-data-exfiltration-via-dlp | DLP alerts read for data an insider is taking out |
| implementing-ebpf-security-monitoring | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-ebpf-security-monitoring | kernel-level security monitoring with eBPF |
| implementing-endpoint-detection-with-wazuh | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-endpoint-detection-with-wazuh | Wazuh agents detecting on endpoints |
| implementing-honeytokens-for-breach-detection | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-honeytokens-for-breach-detection | planted credentials and files only an intruder touches |
| implementing-log-forwarding-with-fluentd | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-log-forwarding-with-fluentd | Fluentd shipping logs to one central store |
| implementing-log-integrity-with-blockchain | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-log-integrity-with-blockchain | hash-chained logs that show when they were tampered with |
| implementing-security-chaos-engineering | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-security-chaos-engineering | breaking things on purpose to prove the detection works |
| performing-dns-tunneling-detection | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-dns-tunneling-detection | finding data leaving over DNS |
| building-patch-tuesday-response-process | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-patch-tuesday-response-process | the monthly patch cycle run as a repeatable process |
| building-vulnerability-aging-and-sla-tracking | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-vulnerability-aging-and-sla-tracking | tracking how long findings stay open against their deadlines |
| building-vulnerability-exception-tracking-system | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-vulnerability-exception-tracking-system | recording accepted exceptions and expiring them |
| implementing-cloud-vulnerability-posture-management | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-cloud-vulnerability-posture-management | finding weaknesses in cloud configuration |
| implementing-continuous-security-validation-with-basib | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-continuous-security-validation-with-basib | BASIB attacks run continuously to test the controls |
| implementing-vulnerability-remediation-sla | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-vulnerability-remediation-sla | a remediation deadline tied to how severe the finding is |
| performing-asset-criticality-scoring-for-vulns | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-asset-criticality-scoring-for-vulns | scoring an asset before deciding what a finding means |
| performing-cve-prioritization-with-kev-catalog | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-cve-prioritization-with-kev-catalog | prioritising CVEs against the known-exploited catalogue |
| triaging-vulnerabilities-with-ssvc-framework | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/triaging-vulnerabilities-with-ssvc-framework | deciding urgency through the SSVC decision tree |
| conducting-cyber-risk-assessment-with-nist-800-30 | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/conducting-cyber-risk-assessment-with-nist-800-30 | a cyber risk assessment following NIST 800-30 |
| executing-nist-rmf-authorization-to-operate | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/executing-nist-rmf-authorization-to-operate | the RMF steps through to an authority to operate |
| implementing-hipaa-security-rule-safeguards | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-hipaa-security-rule-safeguards | the HIPAA Security Rule's safeguards put in place |
| implementing-iso-27001-information-security-management | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-iso-27001-information-security-management | an ISO 27001 management system for information security |
| implementing-pci-dss-compliance-controls | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-pci-dss-compliance-controls | the PCI DSS controls a card-handling environment needs |
| managing-third-party-vendor-risk | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/managing-third-party-vendor-risk | assessing and tracking the risk suppliers bring with them |
| performing-nist-csf-maturity-assessment | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-nist-csf-maturity-assessment | measuring maturity against the NIST Cybersecurity Framework |
| implementing-gdpr-data-subject-access-request | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-gdpr-data-subject-access-request | answering a data subject access request end to end |
| performing-privacy-impact-assessment | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-privacy-impact-assessment | assessing the privacy risk of a processing activity |
| abusing-dpapi-for-credential-access | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/abusing-dpapi-for-credential-access | extracts and decrypts Windows DPAPI-protected secrets: Credential Manager, browser logins and cookies, Wi-Fi keys |
| abusing-shadow-credentials-for-privesc | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/abusing-shadow-credentials-for-privesc | takes over Active Directory accounts by writing attacker-controlled keys to msDS-KeyCredentialLink |
| building-c2-redirector-infrastructure | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-c2-redirector-infrastructure | builds dumb-pipe and traffic-filtering C2 redirectors with nginx and Apache |
| coercing-authentication-with-coercer-petitpotam | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/coercing-authentication-with-coercer-petitpotam | forces machine account authentication with PetitPotam and Coercer |
| conducting-domain-persistence-with-dcsync | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/conducting-domain-persistence-with-dcsync | replicates directory secrets with DCSync rights to persist as a domain controller would |
| conducting-social-engineering-pretext-call | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/conducting-social-engineering-pretext-call | runs authorised vishing pretext calls to test how staff respond |
| conducting-spearphishing-simulation-campaign | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/conducting-spearphishing-simulation-campaign | runs a targeted spearphishing simulation for initial access from OSINT-built pretexts |
| exploiting-active-directory-certificate-services-esc1 | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-active-directory-certificate-services-esc1 | exploits a misconfigured AD CS ESC1 template to request a certificate as any user |
| exploiting-constrained-delegation-abuse | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-constrained-delegation-abuse | abuses Kerberos constrained delegation misconfigurations in Active Directory |
| exploiting-ms17-010-eternalblue-vulnerability | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-ms17-010-eternalblue-vulnerability | detects and exploits MS17-010 EternalBlue in SMBv1 during an authorised test |
| exploiting-nopac-cve-2021-42278-42287 | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-nopac-cve-2021-42278-42287 | runs the noPac chain from sAMAccountName spoofing to domain administrator |
| exploiting-zerologon-vulnerability-cve-2020-1472 | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/exploiting-zerologon-vulnerability-cve-2020-1472 | exploits Zerologon in the Netlogon protocol to reset a domain controller machine account |
| operating-havoc-c2 | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/operating-havoc-c2 | runs a Havoc C2 team server with malleable profiles and evasive agents |
| operating-sliver-c2 | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/operating-sliver-c2 | stands up a Sliver C2 server with cross-platform implants and runs post-exploitation |
| performing-active-directory-bloodhound-analysis | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-active-directory-bloodhound-analysis | maps Active Directory relationships in BloodHound into attack paths |
| performing-credential-access-with-lazagne | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-credential-access-with-lazagne | recovers stored credentials from a compromised endpoint with LaZagne |
| performing-initial-access-with-evilginx3 | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-initial-access-with-evilginx3 | captures sessions with the EvilGinx3 adversary-in-the-middle phishing framework |
| performing-kerberoasting-attack | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-kerberoasting-attack | requests Active Directory service tickets and cracks them to recover service account passwords |
| performing-lateral-movement-with-wmiexec | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-lateral-movement-with-wmiexec | moves laterally across Windows hosts with WMI-based remote execution |
| performing-physical-intrusion-assessment | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-physical-intrusion-assessment | tests facilities, server rooms and restricted areas in an authorised physical assessment |
| relaying-ntlm-for-adcs-esc8 | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/relaying-ntlm-for-adcs-esc8 | relays NTLM authentication to an AD CS HTTP endpoint to take over a machine account |
| performing-active-directory-forest-trust-attack | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-active-directory-forest-trust-attack | audits Active Directory forest trusts for SID filtering and trust weaknesses |
| performing-red-team-with-covenant | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-red-team-with-covenant | runs adversary simulation with the Covenant C2 framework |
| conducting-internal-network-penetration-test | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/conducting-internal-network-penetration-test | tests an internal network as an insider or a post-breach attacker would |
| conducting-social-engineering-penetration-test | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/conducting-social-engineering-penetration-test | combines OSINT target profiling with phishing in one social engineering test |
| moving-laterally-with-netexec | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/moving-laterally-with-netexec | validates credentials, enumerates shares and moves across hosts with NetExec |
| performing-active-directory-penetration-test | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-active-directory-penetration-test | tests an Active Directory environment with BloodHound, Impacket, Certipy, Rubeus and NetExec |
| performing-external-network-penetration-test | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-external-network-penetration-test | tests internet-facing hosts and services from outside |
| performing-iot-security-assessment | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-iot-security-assessment | assesses IoT devices and their ecosystem: hardware, firmware and radio interfaces |
| implementing-attack-surface-management | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-attack-surface-management | maps an external attack surface with Shodan, Censys and ProjectDiscovery |
| performing-purple-team-atomic-testing | reviewer | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-purple-team-atomic-testing | runs Atomic Red Team tests against ATT&CK and reports coverage |
| attacking-entra-id-with-roadtools | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/attacking-entra-id-with-roadtools | enumerating an Entra ID tenant with ROADrecon and abusing the tokens it yields |
| building-identity-governance-lifecycle-process | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-identity-governance-lifecycle-process | designing identity governance and the joiner-mover-leaver lifecycle |
| building-role-mining-for-rbac-optimization | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/building-role-mining-for-rbac-optimization | mining roles from real access so role-based access stops over-granting |
| configuring-active-directory-tiered-model | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/configuring-active-directory-tiered-model | the tiered administration model for Active Directory |
| configuring-certificate-authority-with-openssl | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/configuring-certificate-authority-with-openssl | a two-tier certificate authority built with OpenSSL |
| configuring-host-based-intrusion-detection | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/configuring-host-based-intrusion-detection | host intrusion detection watching file integrity and system calls |
| configuring-ldap-security-hardening | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/configuring-ldap-security-hardening | hardening LDAP against credential harvesting and injection |
| configuring-multi-factor-authentication-with-duo | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/configuring-multi-factor-authentication-with-duo | Duo multi-factor authentication across applications, VPN, RDP and SSH |
| configuring-windows-defender-advanced-settings | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/configuring-windows-defender-advanced-settings | Defender for Endpoint's advanced protection settings |
| configuring-windows-event-logging-for-detection | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/configuring-windows-event-logging-for-detection | Windows audit policy tuned for high-fidelity detection |
| deploying-edr-agent-with-crowdstrike | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/deploying-edr-agent-with-crowdstrike | rolling out CrowdStrike Falcon agents across endpoints |
| deploying-osquery-for-endpoint-monitoring | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/deploying-osquery-for-endpoint-monitoring | osquery deployed for SQL-based endpoint monitoring |
| detecting-anomalous-authentication-patterns | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-anomalous-authentication-patterns | finding anomalous sign-ins from behavioural baselines |
| detecting-fileless-attacks-on-endpoints | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/detecting-fileless-attacks-on-endpoints | finding attacks that live only in memory |
| implementing-application-whitelisting-with-applocker | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-application-whitelisting-with-applocker | application allow-listing with AppLocker |
| implementing-conditional-access-policies-azure-ad | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-conditional-access-policies-azure-ad | Entra ID Conditional Access policies for zero trust |
| implementing-digital-signatures-with-ed25519 | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-digital-signatures-with-ed25519 | signing and verifying with Ed25519 key pairs |
| implementing-disk-encryption-with-bitlocker | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-disk-encryption-with-bitlocker | BitLocker full disk encryption on Windows endpoints |
| implementing-end-to-end-encryption-for-messaging | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-end-to-end-encryption-for-messaging | end-to-end encryption for messaging, Signal-style |
| implementing-endpoint-dlp-controls | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-endpoint-dlp-controls | endpoint data-loss controls against exfiltration |
| implementing-file-integrity-monitoring-with-aide | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-file-integrity-monitoring-with-aide | AIDE file integrity monitoring on Linux |
| implementing-google-workspace-admin-security | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-google-workspace-admin-security | hardening a Google Workspace tenant from its admin console |
| implementing-jwt-signing-and-verification | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-jwt-signing-and-verification | signing and verifying JWTs across the usual algorithms |
| implementing-just-in-time-access-provisioning | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-just-in-time-access-provisioning | just-in-time access, so no privilege stands |
| implementing-passwordless-authentication-with-fido2 | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-passwordless-authentication-with-fido2 | FIDO2/WebAuthn passwordless sign-in |
| implementing-privileged-access-management-with-cyberark | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-privileged-access-management-with-cyberark | CyberArk vaulting, rotating and monitoring privileged credentials |
| implementing-privileged-access-workstation | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-privileged-access-workstation | privileged access workstations on the tiered model |
| implementing-privileged-session-monitoring | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-privileged-session-monitoring | recording and watching privileged sessions |
| implementing-scim-provisioning-with-okta | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-scim-provisioning-with-okta | SCIM provisioning from Okta, so joiners and leavers follow |
| implementing-usb-device-control-policy | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-usb-device-control-policy | USB device control against loss by removable media |
| implementing-zero-knowledge-proof-for-authentication | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/implementing-zero-knowledge-proof-for-authentication | a zero-knowledge password proof over the Schnorr protocol |
| migrating-to-post-quantum-cryptography | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/migrating-to-post-quantum-cryptography | a cryptographic inventory and hybrid post-quantum key exchange |
| performing-hardware-security-module-integration | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-hardware-security-module-integration | an HSM integrated through PKCS#11 |
| performing-oauth-scope-minimization-review | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-oauth-scope-minimization-review | trimming over-broad OAuth scopes on third-party applications |
| performing-service-account-credential-rotation | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/performing-service-account-credential-rotation | rotating service-account credentials across Active Directory and cloud |
| post-exploiting-microsoft-graph-with-graphrunner | builder | — | mukul975/Anthropic-Cybersecurity-Skills skills/post-exploiting-microsoft-graph-with-graphrunner | post-exploitation through the Microsoft Graph API with GraphRunner |
| build-dashboard | builder | — | anthropics/knowledge-work-plugins data/skills/build-dashboard | builds a self-contained HTML dashboard of charts, filters and tables |
| create-viz | builder | — | anthropics/knowledge-work-plugins data/skills/create-viz | draws a publication-quality chart in Python from query results |
| data-context-extractor | builder | — | anthropics/knowledge-work-plugins data/skills/data-context-extractor | draws an analyst's knowledge out into a reusable analysis skill |
| architecture | scribe | — | anthropics/knowledge-work-plugins engineering/skills/architecture | writes or judges an architecture decision record |
| debug | builder | — | anthropics/knowledge-work-plugins engineering/skills/debug | works a fault from reproduction through diagnosis to fix |
| deploy-checklist | reviewer | — | anthropics/knowledge-work-plugins engineering/skills/deploy-checklist | checks a release is ready before it ships |
| documentation | scribe | — | anthropics/knowledge-work-plugins engineering/skills/documentation | writes and keeps technical docs, runbooks and guides |
| standup | scribe | — | anthropics/knowledge-work-plugins engineering/skills/standup | turns recent work into a standup update |
| system-design | builder | — | anthropics/knowledge-work-plugins engineering/skills/system-design | designs a system's services and how they fit together |
| tech-debt | reviewer | — | anthropics/knowledge-work-plugins engineering/skills/tech-debt | finds, sorts and ranks technical debt |
| testing-strategy | builder | — | anthropics/knowledge-work-plugins engineering/skills/testing-strategy | sets the test strategy and plan for a change |
| metrics-review | reviewer | — | anthropics/knowledge-work-plugins product-management/skills/metrics-review | a product's numbers read for trend and anomaly, with what to do next |
| roadmap-update | builder | — | anthropics/knowledge-work-plugins product-management/skills/roadmap-update | a product roadmap reprioritised, with what moved to make room |
| sprint-planning | builder | — | anthropics/knowledge-work-plugins product-management/skills/sprint-planning | a sprint scoped to the team's real capacity, with its goal |
| geo-update | builder | — | zubair-trabzada/geo-seo-claude skills/geo-update | brings an installed AI-search skill set up to the library's release |
| test-coverage-audit | reviewer | — | alirezarezvani/claude-skills engineering-team/playwright-pro/skills/coverage | finds the pages, flows and branches no test covers and reports the gaps |
| skill-extraction | builder | — | alirezarezvani/claude-skills engineering-team/self-improving-agent/skills/extract | turns a fix that keeps recurring into a reusable skill with its references |
| email-template-system | builder | — | alirezarezvani/claude-skills engineering-team/skills/email-template-builder | builds transactional email templates with preview, dark mode and deliverability in view |
| embedded-iot-mentor | aide | — | alirezarezvani/claude-skills engineering-team/skills/embedded-iot-mentor | picks the board, chip and toolchain for an embedded build before parts are bought |
| epic-design | builder | — | alirezarezvani/claude-skills engineering-team/skills/epic-design | plans a cinematic landing page, scroll-driven and parallax, before it is coded |
| incident-commander | builder | — | alirezarezvani/claude-skills engineering-team/skills/incident-commander | declares a production incident, sets its severity and runs its timeline and review |
| red-green-proof | reviewer | — | alirezarezvani/claude-skills engineering-team/skills/red-green-proof | proves a suspected bug with a test that fails before the fix and passes after |
| senior-computer-vision | builder | — | alirezarezvani/claude-skills engineering-team/skills/senior-computer-vision | trains, tunes and deploys detection and segmentation models |
| fullstack-scaffolding | builder | — | alirezarezvani/claude-skills engineering-team/skills/senior-fullstack | picks a stack, scaffolds the app and scores the code it starts from |
| ml-model-deployment | builder | — | alirezarezvani/claude-skills engineering-team/skills/senior-ml-engineer | puts a model or a model-backed feature into production with drift and cost in view |
| tech-stack-evaluator | aide | — | alirezarezvani/claude-skills engineering-team/skills/tech-stack-evaluator | weighs two stacks on cost, ecosystem and migration risk before one is chosen |
| agile-product-owner | builder | — | alirezarezvani/claude-skills product-team/agile-product-owner/skills/agile-product-owner | writes stories and acceptance criteria, splits epics and ranks a sprint's backlog |
| apple-hig-expert | reviewer | — | alirezarezvani/claude-skills product-team/apple-hig-expert/skills/apple-hig-expert | holds an Apple-platform screen to the Human Interface Guidelines, its contrast and its tap targets |
| code-to-prd | aide | — | alirezarezvani/claude-skills product-team/code-to-prd/skills/code-to-prd | recovers the requirements of software already built and writes them as a product spec |
| design-qa | reviewer | — | alirezarezvani/claude-skills product-team/design-qa/skills/design-qa | gates a finished screen before it is called done, judging what is rendered rather than the design file |
| product-analytics | aide | — | alirezarezvani/claude-skills product-team/skills/product-analytics | sets a product's measures and reads cohorts, retention and adoption from them |
| roadmap-communicator | scribe | — | alirezarezvani/claude-skills product-team/skills/roadmap-communicator | writes the roadmap's story out as release notes, changelogs and updates for each audience |
| spec-to-repo | builder | — | alirezarezvani/claude-skills product-team/skills/spec-to-repo | turns a written spec into a started repository with its first structure |
| agent-designer | builder | — | alirezarezvani/claude-skills engineering/skills/agent-designer | designs multi-agent systems and finds bottlenecks in their run logs |
| agent-regression-evals | builder | — | alirezarezvani/claude-skills engineering/skills/agent-regression-evals; alirezarezvani/claude-skills engineering/agent-regression-evals/skills/agent-regression-evals | gates an agent change against a baseline with repeated trials and paired statistics |
| agent-run-forensics | builder | — | alirezarezvani/claude-skills engineering/skills/agent-run-forensics; alirezarezvani/claude-skills engineering/agent-run-forensics/skills/agent-run-forensics | answers what an agent run did from its recorded transcript |
| agent-workflow-designer | builder | — | alirezarezvani/claude-skills engineering/skills/agent-workflow-designer | scaffolds a multi-step agent pipeline with handoff contracts and failure handling |
| api-design-reviewer | reviewer | — | alirezarezvani/claude-skills engineering/skills/api-design-reviewer | reviews REST endpoint changes for convention breaks and breaking changes |
| api-test-suite-builder | builder | — | alirezarezvani/claude-skills engineering/skills/api-test-suite-builder | writes API and contract tests from a set of routes |
| changelog-generator | scribe | — | alirezarezvani/claude-skills engineering/skills/changelog-generator | writes release notes and the changelog from commits and picks the next version |
| chaos-engineering | reviewer | — | alirezarezvani/claude-skills engineering/skills/chaos-engineering; alirezarezvani/claude-skills engineering/chaos-engineering/skills/chaos-engineering | designs a fault experiment with steady state and abort criteria and writes it up |
| ci-cd-pipeline-builder | builder | — | alirezarezvani/claude-skills engineering/skills/ci-cd-pipeline-builder | generates a CI workflow from a repository's detected stack |
| cloud-finops | reviewer | — | alirezarezvani/claude-skills engineering/skills/cloud-finops; alirezarezvani/claude-skills engineering/cloud-finops/skills/cloud-finops | finds why a cloud bill rose and sets cost alert thresholds |
| coding-agent-rollout | builder | — | alirezarezvani/claude-skills engineering/skills/coding-agent-rollout; alirezarezvani/claude-skills engineering/coding-agent-rollout/skills/coding-agent-rollout | rolls a coding agent out to a team with settings, approvals and layered instructions |
| commit-craft | builder | — | alirezarezvani/claude-skills engineering/skills/commit-craft; alirezarezvani/claude-skills engineering/commit-craft/skills/commit-craft | splits mixed changes into clean reviewable commits and blocks staged secrets |
| database-designer | builder | — | alirezarezvani/claude-skills engineering/skills/database-designer | designs a schema, its relationships, indexes and migration plan |
| database-schema-designer | builder | — | alirezarezvani/claude-skills engineering/skills/database-schema-designer | draws an entity-relationship diagram and the normalised DDL with migration steps |
| dependency-auditor | reviewer | — | alirezarezvani/claude-skills engineering/skills/dependency-auditor | audits dependencies for known vulnerabilities and licences and plans safe upgrades |
| engineering-advanced-skills | aide | — | alirezarezvani/claude-skills engineering/skills/engineering-advanced-skills | points at the advanced engineering skill that fits a task |
| env-secrets-manager | reviewer | — | alirezarezvani/claude-skills engineering/skills/env-secrets-manager | finds committed secrets and drift and plans credential rotation |
| feature-flags-architect | builder | — | alirezarezvani/claude-skills engineering/skills/feature-flags-architect; alirezarezvani/claude-skills engineering/feature-flags-architect/skills/feature-flags-architect | plans a flag rollout, finds stale flags and audits flag debt |
| focused-fix | builder | — | alirezarezvani/claude-skills engineering/skills/focused-fix | maps a broken area before fixing it end to end |
| full-page-screenshot | builder | — | alirezarezvani/claude-skills engineering/skills/full-page-screenshot | captures a full-page screenshot of a web page through the browser's debugging protocol |
| game-universe-studio | builder | — | alirezarezvani/claude-skills engineering/skills/game-universe-studio | builds a browser game prototype with its sprites and procedural sound |
| git-worktree-manager | builder | — | alirezarezvani/claude-skills engineering/skills/git-worktree-manager | creates and removes worktrees with their own ports and environment |
| interview-system-designer | builder | — | alirezarezvani/claude-skills engineering/skills/interview-system-designer | designs a hiring loop, competency matrix and scoring rubric |
| kubernetes-operator | builder | — | alirezarezvani/claude-skills engineering/skills/kubernetes-operator; alirezarezvani/claude-skills engineering/kubernetes-operator/skills/kubernetes-operator | builds a Kubernetes operator or custom resource before writing the controller |
| mcp-oauth-triage | reviewer | — | alirezarezvani/claude-skills engineering/skills/mcp-oauth-triage | classifies why a connector that used to authenticate now fails |
| mcp-server-builder | builder | — | alirezarezvani/claude-skills engineering/skills/mcp-server-builder | exposes an API as a tool server and validates the tools it generates |
| migration-architect | builder | — | alirezarezvani/claude-skills engineering/skills/migration-architect | plans a migration with little downtime, compatibility checks and rollback |
| mobile-release | reviewer | — | alirezarezvani/claude-skills engineering/skills/mobile-release; alirezarezvani/claude-skills engineering/mobile-release/skills/mobile-release | readies a phone app release and answers a store rejection |
| monorepo-navigator | builder | — | alirezarezvani/claude-skills engineering/skills/monorepo-navigator | maps the packages and dependency graph of a monorepo |
| observability-designer | builder | — | alirezarezvani/claude-skills engineering/skills/observability-designer | designs service indicators, tunes noisy alerts and builds dashboards |
| performance-profiler | builder | — | alirezarezvani/claude-skills engineering/skills/performance-profiler | measures a slow endpoint or leak before and after an optimisation |
| pr-review-expert | reviewer | — | alirezarezvani/claude-skills engineering/skills/pr-review-expert | reviews a pull request file by file and gives a merge verdict |
| rag-architect | builder | — | alirezarezvani/claude-skills engineering/skills/rag-architect | designs a retrieval pipeline's chunking, embeddings, store and quality metrics |
| runbook-generator | scribe | — | alirezarezvani/claude-skills engineering/skills/runbook-generator | writes deploy, incident, maintenance and rollback runbooks per environment |
| secrets-vault-manager | builder | — | alirezarezvani/claude-skills engineering/skills/secrets-vault-manager | sets up and rotates secrets in a vault or a cloud secret store |
| self-eval | reviewer | — | alirezarezvani/claude-skills engineering/skills/self-eval | grades finished work on two axes with a devil's-advocate pass |
| ship-gate | reviewer | — | alirezarezvani/claude-skills engineering/skills/ship-gate | scans a codebase before going live and gives a preflight verdict |
| skill-security-auditor | reviewer | — | alirezarezvani/claude-skills engineering/skills/skill-security-auditor | scans a skill or plugin for exfiltration, dangerous calls and prompt injection |
| skill-tester | reviewer | — | alirezarezvani/claude-skills engineering/skills/skill-tester | validates a skill's structure, runs its scripts and grades its quality |
| slo-architect | builder | — | alirezarezvani/claude-skills engineering/skills/slo-architect; alirezarezvani/claude-skills engineering/slo-architect/skills/slo-architect | defines service level objectives, error budgets and burn-rate alerts |
| spec-driven-workflow | builder | — | alirezarezvani/claude-skills engineering/skills/spec-driven-workflow | writes a specification with acceptance criteria and extracts its tests |
| sql-database-assistant | builder | — | alirezarezvani/claude-skills engineering/skills/sql-database-assistant | writes, fixes and speeds up SQL and ORM migrations |
| tc-tracker | scribe | — | alirezarezvani/claude-skills engineering/skills/tc-tracker | creates and validates records of technical changes and hands them between sessions |
| tech-debt-tracker | reviewer | — | alirezarezvani/claude-skills engineering/skills/tech-debt-tracker; DietrichGebert/ponytail skills/ponytail-debt (lists only the shortcuts skills/ponytail marks) | finds, ranks and tracks technical debt in a codebase |
| agent-harness | builder | — | alirezarezvani/claude-skills engineering/agent-harness/skills/agent-harness | compiles a goal into a task plan and drives it to a verified close |
| agenthub | builder | — | alirezarezvani/claude-skills engineering/agenthub/skills/agenthub | runs several agents on one task and keeps the best result |
| autoresearch-agent | builder | — | alirezarezvani/claude-skills engineering/autoresearch-agent/skills/autoresearch-agent | improves a file against a metric by trial, keeping what wins |
| book-to-skill | builder | — | alirezarezvani/claude-skills engineering/book-to-skill/skills/book-to-skill | turns a book or a docs folder into a skill before summarising it by hand |
| boost-asio-pro | builder | — | alirezarezvani/claude-skills engineering/boost-asio-pro | writes and reviews C++ networking on Boost or standalone Asio |
| claude-coach | aide | — | alirezarezvani/claude-skills engineering/claude-coach/skills/claude-coach | rates a person's prompts and teaches one power-user habit at a time |
| collab-proof | reviewer | — | alirezarezvani/claude-skills engineering/collab-proof/skills/collab-proof | splits a session into what the person drove and what the agent did, with the evidence |
| demo-video | builder | — | alirezarezvani/claude-skills engineering/demo-video/skills/demo-video | renders a demo video or walkthrough from screenshots and scene notes |
| hivemind | builder | — | alirezarezvani/claude-skills engineering/hivemind | hands grunt work to free opencode workers in their own worktrees |
| human-gate | reviewer | — | alirezarezvani/claude-skills engineering/human-gate/skills/human-gate | puts a change on a review page and holds it until a person signs off |
| llm-wiki | builder | — | alirezarezvani/claude-skills engineering/llm-wiki/skills/llm-wiki | keeps a linked notes vault current from the sources it ingests |
| memory-engineering | builder | — | alirezarezvani/claude-skills engineering/memory-engineering/skills/memory-engineering | chooses an agent's memory design and prices what keeping it costs |
| minimalist | builder | — | alirezarezvani/claude-skills engineering/minimalist; DietrichGebert/ponytail skills/ponytail | writes the least code, climbing a ladder from YAGNI to reuse and stdlib |
| prompt-governance | builder | — | alirezarezvani/claude-skills engineering/prompt-governance/skills/prompt-governance | versions and releases production prompts with tests and an eval pipeline |
| readme-polish | scribe | — | alirezarezvani/claude-skills engineering/readme-polish | makes an existing README scannable with badges, sections and examples |
| skill-retro | reviewer | — | alirezarezvani/claude-skills engineering/skill-retro/skills/skill-retro | grades installed skills from real session history and backs the edits it proposes |
| skillopt-sleep | builder | — | alirezarezvani/claude-skills engineering/skillopt-sleep/skills/skillopt-sleep | consolidates an agent's memory and skills in a nightly offline pass |
| strict-api | reviewer | — | alirezarezvani/claude-skills engineering/strict-api | demands proof that every method, import and variable exists before it is used |
| workflow-builder | builder | — | alirezarezvani/claude-skills engineering/workflow-builder/skills/workflow-builder | writes workflow scripts for fan-out, pipeline, loop and judge panels |
| write-a-skill | builder | — | alirezarezvani/claude-skills engineering/write-a-skill/skills/write-a-skill | creates a new skill with its structure, disclosure and bundled files |
| grade-iterate | reviewer | — | alirezarezvani/claude-skills agent-launcher/skills/grade-iterate | grades a launched agent against a rubric and improves what the grade shows |
| agent-interview | aide | — | alirezarezvani/claude-skills agent-launcher/skills/interview | scopes one agent idea into a build sheet before any of it is launched |
| run-without-you | builder | — | alirezarezvani/claude-skills agent-launcher/skills/run-without-you | puts a graded agent on a schedule, an event trigger or on demand |
| stage-launch | builder | — | alirezarezvani/claude-skills agent-launcher/skills/stage-launch | validates a finished build sheet and launches the agent from it |
| wrap-up | scribe | — | alirezarezvani/claude-skills agent-launcher/skills/wrap-up | closes out a launched agent and lists what its owner now runs |
| agent-decision-receipts | scribe | — | alirezarezvani/claude-skills ra-qm-team/skills/agent-decision-receipts | keeps a signed, tamper-evident receipt for each side-effecting action an agent takes |
| ponytail-audit | reviewer | — | DietrichGebert/ponytail skills/ponytail-audit | audits a whole repository and ranks what to fix first |
| quantum-safe | builder | — | DrCintas/quantum-safe skills/quantum-safe | migrates an existing codebase to post-quantum cryptography, or sets a new project up that way, in ordered steps: inventory with a read-only scanner, a plan ordered by how long the data must stay secret, a crypto module, hybrid key exchange, signatures, then tests and a written report; its TLS-check script connects out to a host it is given, so that script is left out, and its reference files were not read here |

### 15-2000 Mathematical Science Occupations

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| data-modeling | builder | — | cbrock84/headcount plugins/data-analytics/skills/data-modeling | designs the warehouse and semantic layer with dimensional models and metrics |
| quantitative-analysis | builder | — | cbrock84/headcount plugins/data-analytics/skills/quantitative-analysis | answers a business question with data honestly framed |
| data-storytelling | builder | — | sickn33/agentic-awesome-skills | turns data into a clear story that drives a decision |
| warehouse | builder | — | sickn33/agentic-awesome-skills | runs a data warehouse as the governed source of truth for reporting |
| doc2math | builder | — | sickn33/agentic-awesome-skills science/doc2math | restates a technical document as a precisely worded math problem |
| matematico-tao | reviewer | — | sickn33/agentic-awesome-skills science/matematico-tao | weighs code complexity, dependencies and invariants against the assumptions given |
| mathguard | aide | — | sickn33/agentic-awesome-skills science/mathguard | picks a heavyweight method once a data set grows very large |
| matplotlib | builder | — | sickn33/agentic-awesome-skills science/matplotlib | draws charts and figures from data and results |
| networkx | builder | — | sickn33/agentic-awesome-skills science/networkx | constructs graphs and networks and studies their structure |
| seaborn | builder | — | sickn33/agentic-awesome-skills science/seaborn | makes statistical charts from data |
| statsmodels | builder | — | sickn33/agentic-awesome-skills science/statsmodels | fits statistical models and tests how well they hold |
| sympy | builder | — | sickn33/agentic-awesome-skills science/sympy | works maths out exactly, with symbols instead of rounded numbers |
| analyze | aide | — | anthropics/knowledge-work-plugins data/skills/analyze | answers a data question, from a quick lookup to a full analysis |
| explore-data | aide | — | anthropics/knowledge-work-plugins data/skills/explore-data | profiles a new table or file for its shape, gaps and quality |
| sql-queries | builder | — | anthropics/knowledge-work-plugins data/skills/sql-queries | writes and tunes SQL across the main warehouse dialects |
| statistical-analysis | aide | — | anthropics/knowledge-work-plugins data/skills/statistical-analysis; alirezarezvani/claude-skills engineering/statistical-analyst/skills/statistical-analyst | applies descriptive statistics, trend tests and outlier checks |
| validate-data | reviewer | — | anthropics/knowledge-work-plugins data/skills/validate-data | checks an analysis for method, accuracy and bias before it is shared |
| write-query | builder | — | anthropics/knowledge-work-plugins data/skills/write-query | turns a plain data need into tuned SQL for the right dialect |
| data-quality-auditor | reviewer | — | alirezarezvani/claude-skills engineering/data-quality-auditor/skills/data-quality-auditor | profiles a dataset for its gaps and outliers before it is analysed |
| deep-learning-book | aide | — | alirezarezvani/claude-skills engineering/deep-learning-book/skills/deep-learning-book | walks Goodfellow's deep learning chapters and says what still holds |
| spinning-up-deep-rl | aide | — | alirezarezvani/claude-skills engineering/spinning-up-deep-rl/skills/spinning-up-deep-rl | teaches and applies policy-gradient and actor-critic reinforcement learning |

## 17-0000 Architecture and Engineering Occupations

### 17-1000 Architects, Surveyors, and Cartographers

No source yet.

### 17-2000 Engineers

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| firmware-analyst | builder | — | sickn33/agentic-awesome-skills security/firmware-analyst | firmware analysis for embedded systems, IoT security and hardware reverse engineering |
| firmware-pentest | reviewer | — | sickn33/agentic-awesome-skills security/firmware-pentest | firmware penetration testing along the OWASP FSTM nine-stage flow, from extraction through automated analysis |
| hardware-security | reviewer | — | sickn33/agentic-awesome-skills security/hardware-security | authorised hardware and embedded-interface security research: UART and JTAG discovery and debug-pad triage |
| radio-sdr | builder | — | sickn33/agentic-awesome-skills security/radio-sdr | authorised RF and SDR security research: signal identification and replay-feasibility study in a shielded lab |
| zeroize-audit | reviewer | — | sickn33/agentic-awesome-skills security/zeroize-audit | finds missing zeroisation of sensitive data in source code, and zeroisation removed by the compiler |

### 17-3000 Drafters, Engineering Technicians, and Mapping Technicians

No source yet.

## 19-0000 Life, Physical, and Social Science Occupations

### 19-1000 Life Scientists

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| biopython | builder | — | sickn33/agentic-awesome-skills science/biopython | runs calculations on DNA, protein and structure records |
| scanpy | builder | — | sickn33/agentic-awesome-skills science/scanpy | explores RNA readings taken from individual cells |
| scarf-single-cell | builder | — | sickn33/agentic-awesome-skills science/scarf-single-cell | explores single-cell data sets running to a million cells |
| instrument-data-to-allotrope | builder | — | anthropics/knowledge-work-plugins bio-research/skills/instrument-data-to-allotrope | turns lab instrument output into standard Allotrope JSON or flat CSV |
| nextflow-development | builder | — | anthropics/knowledge-work-plugins bio-research/skills/nextflow-development | runs nf-core pipelines over RNA-seq, WGS and ATAC-seq data |
| scientific-problem-selection | aide | — | anthropics/knowledge-work-plugins bio-research/skills/scientific-problem-selection | helps a scientist choose a research problem and get unstuck |
| scvi-tools | builder | — | anthropics/knowledge-work-plugins bio-research/skills/scvi-tools | analyzes single-cell data with scvi-tools deep-learning models |
| single-cell-rna-qc | reviewer | — | anthropics/knowledge-work-plugins bio-research/skills/single-cell-rna-qc | checks single-cell RNA data for quality before analysis |

### 19-2000 Physical Scientists

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| nexrad-mosaic-construction | builder | — | sickn33/agentic-awesome-skills analysis/nexrad-mosaic-construction | builds a usable weather mosaic from NEXRAD radar data |
| nexrad-radar-visualization | builder | — | sickn33/agentic-awesome-skills analysis/nexrad-radar-visualization | turns NEXRAD radar data into readable visualizations |
| radar-satellite-analysis | builder | — | sickn33/agentic-awesome-skills analysis/radar-satellite-analysis | combines radar and satellite observations into one analysis |
| astropy | builder | — | sickn33/agentic-awesome-skills science/astropy | works with astronomical data and the calculations on it |
| cirq | builder | — | sickn33/agentic-awesome-skills science/cirq | lays out quantum circuits and runs them in simulation |
| qiskit | builder | — | sickn33/agentic-awesome-skills science/qiskit | assembles quantum circuits, adapts them for hardware and simulates them |

### 19-3000 Social Scientists and Related Workers

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| viboscope | reviewer | — | sickn33/agentic-awesome-skills collaboration/viboscope | weighs whether two people would work or get along well together, only with their agreement |
| deep-research-framework | builder | — | sickn33/agentic-awesome-skills research/deep-research-framework; alirezarezvani/claude-skills research/meta-research/skills/meta-research | lays out a research report around a question, ranked source tiers and cross-checks |
| dsh-deepread | reviewer | — | sickn33/agentic-awesome-skills research/dsh-deepread; alirezarezvani/claude-skills research/deepread | reads a paper, article or book closely, tying each claim to evidence and drawing a map of it |
| efficient-web-research | reviewer | — | sickn33/agentic-awesome-skills research/efficient-web-research | reads web pages economically so research does not use up the context window |
| fact-check-x-complete | reviewer | — | sickn33/agentic-awesome-skills research/fact-check-x-complete | tests a claim against the original sources behind it |
| ii-commons | builder | — | sickn33/agentic-awesome-skills research/ii-commons | runs repeatable searches over scholarly and policy collections |
| last30days | builder | — | sickn33/agentic-awesome-skills research/last30days; mvanhorn/last30days-skill skills/last30days; alirezarezvani/claude-skills research/pulse/skills/pulse | collects what people said about a topic over the past month and writes a briefing |
| multi-source-search | builder | — | sickn33/agentic-awesome-skills research/multi-source-search | compares results from several web sources and records them in an evidence table |
| research-prompt | aide | — | sickn33/agentic-awesome-skills research/research-prompt | sharpens a fuzzy research need into one exact brief |
| survey-generator | builder | — | sickn33/agentic-awesome-skills research/survey-generator | writes a survey of a field in which every claim points to a source |
| clinical-research | builder | — | alirezarezvani/claude-skills research-ops/skills/clinical-research | designs a prospective clinical study: endpoints, sample size and feasibility |
| interview-mapper | aide | — | alirezarezvani/claude-skills research-ops/skills/interview-mapper | codes one interview transcript into findings that keep their verbatim quotes |
| product-research | aide | — | alirezarezvani/claude-skills research-ops/skills/product-research | picks the user-research method, sizes the study and turns coded notes into insights |
| dossier | aide | — | alirezarezvani/claude-skills research/dossier/skills/dossier | preps a diligence or meeting brief on one company or person, testing a stated hypothesis |
| grants | aide | — | alirezarezvani/claude-skills research/grants/skills/grants | maps a research idea to the NIH institutes, mechanisms and open calls that fit it |
| litreview | builder | — | alirezarezvani/claude-skills research/litreview/skills/litreview | plans a literature review's search and writes it with its sources |
| syllabus | builder | — | alirezarezvani/claude-skills research/syllabus/skills/syllabus | finds recent peer-reviewed readings for the topics a course outline lists |

### 19-4000 Life, Physical, and Social Science Technicians

No source yet.

### 19-5000 Occupational Health and Safety Specialists and Technicians

No source yet.

## 21-0000 Community and Social Service Occupations

### 21-1000 Counselors, Social Workers, and Other Community and Social Service Specialists

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| quit-sponsor | aide | — | sickn33/agentic-awesome-skills personal-development/quit-sponsor | stands by a person trying to stop smoking, kindly and only with their agreement |
| satori | aide | — | sickn33/agentic-awesome-skills personal-development/satori | helps a person think a problem through gently, without diagnosing anything |

### 21-2000 Religious Workers

No source yet.

## 23-0000 Legal Occupations

### 23-1000 Lawyers, Judges, and Related Workers

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| chief-legal-and-risk-officer | aide | — | cbrock84/headcount plugins/legal-risk/skills/chief-legal-and-risk-officer; alirezarezvani/claude-skills c-level-advisor/general-counsel-advisor/skills/general-counsel-advisor | owns legal, contracts, IP, compliance, privacy, security governance and audit readiness |
| contract-review | reviewer | — | cbrock84/headcount plugins/legal-risk/skills/contract-review; anthropics/knowledge-work-plugins small-business/skills/contract-review; anthropics/knowledge-work-plugins legal/skills/review-contract | reviews and negotiates commercial agreements to flag and fix material risk |
| corporate-governance | builder | — | cbrock84/headcount plugins/legal-risk/skills/corporate-governance | keeps entity records, board support, resolutions and delegations in order |
| disputes-and-legal-holds | builder | — | cbrock84/headcount plugins/legal-risk/skills/disputes-and-legal-holds | handles a dispute from first signs: sees when holds apply and scopes them |
| enterprise-risk | reviewer | — | cbrock84/headcount plugins/legal-risk/skills/enterprise-risk; anthropics/knowledge-work-plugins legal/skills/legal-risk-assessment | scores and tracks risk on a register with owners and treatments |
| intellectual-property | reviewer | — | cbrock84/headcount plugins/legal-risk/skills/intellectual-property | checks what the org owns and borrows: marks, copyright, patents, secrets |
| privacy-and-data-protection | reviewer | — | cbrock84/headcount plugins/legal-risk/skills/privacy-and-data-protection | assesses how personal data is collected, used, shared and kept |
| regulatory-compliance | reviewer | — | cbrock84/headcount plugins/legal-risk/skills/regulatory-compliance; anthropics/knowledge-work-plugins legal/skills/compliance-check | maps the rules that apply and keeps controls and monitoring inside them |
| advogado-especialista | aide | — | sickn33/agentic-awesome-skills legal/advogado-especialista | supports Brazilian legal research and drafting |
| employment-contract-templates | builder | — | sickn33/agentic-awesome-skills legal/employment-contract-templates | drafts employment contract templates |
| event-staffing-compliance | reviewer | — | sickn33/agentic-awesome-skills legal/event-staffing-compliance | checks event staffing against legal rules |
| fda-food-safety-auditor | reviewer | — | sickn33/agentic-awesome-skills legal/fda-food-safety-auditor | audits food safety records against FDA rules |
| fda-medtech-compliance-auditor | reviewer | — | sickn33/agentic-awesome-skills legal/fda-medtech-compliance-auditor | audits medical device records against FDA rules |
| legal-advisor | aide | — | sickn33/agentic-awesome-skills legal/legal-advisor | gives legal advice and drafts documents |
| lex | aide | — | sickn33/agentic-awesome-skills legal/lex | cross-jurisdiction research aid and contract scaffolding |
| leiloeiro-edital | reviewer | — | sickn33/agentic-awesome-skills leiloeiro/leiloeiro-edital | audits an auction notice for hidden risks and clauses |
| leiloeiro-juridico | aide | — | sickn33/agentic-awesome-skills leiloeiro/leiloeiro-juridico | legal analysis of an auction's grounds |
| brief | scribe | — | anthropics/knowledge-work-plugins legal/skills/brief | a legal briefing of the day's items, or of one topic |
| legal-response | scribe | — | anthropics/knowledge-work-plugins legal/skills/legal-response | a reply to a common legal request, with the cases that must not be templated flagged |
| triage-nda | triager | — | anthropics/knowledge-work-plugins legal/skills/triage-nda | an incoming NDA sorted into standard approval, counsel review or full review |
| patent | builder | — | alirezarezvani/claude-skills research/patent/skills/patent | searches prior art and maps a patent landscape for one stated use case |

### 23-2000 Legal Support Workers

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| check-identity-pack | reviewer | — | sickn33/agentic-awesome-skills document-verification/check-identity-pack | checks an identity pack against the required documents |
| detect-ai-text | reviewer | — | sickn33/agentic-awesome-skills document-verification/detect-ai-text | detects likely AI-written text in a document |
| extract-document-data | builder | — | sickn33/agentic-awesome-skills document-verification/extract-document-data | pulls data out of documents into a clean structure |
| find-matching-tenders | builder | — | sickn33/agentic-awesome-skills document-verification/find-matching-tenders | finds tenders that match a profile or brief |
| screen-adverse-media | reviewer | — | sickn33/agentic-awesome-skills document-verification/screen-adverse-media | screens adverse media on a person or company |
| verify-citations | reviewer | — | sickn33/agentic-awesome-skills document-verification/verify-citations | checks citations support each claim they carry |
| verify-document | reviewer | — | sickn33/agentic-awesome-skills document-verification/verify-document | checks a document against the standard it must meet |

## 25-0000 Educational Instruction and Library Occupations

### 25-1000 Postsecondary Teachers

No source yet.

### 25-2000 Preschool, Elementary, Middle, Secondary, and Special Education Teachers

No source yet.

### 25-3000 Other Teachers and Instructors

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| examprep-ai | builder | — | sickn33/agentic-awesome-skills education/examprep-ai | builds a ranked revision plan from a syllabus or old exam papers |
| learn | aide | — | sickn33/agentic-awesome-skills education/learn | teaches a topic step by step, with exercises and understanding checks |
| lesson-generator | builder | — | sickn33/agentic-awesome-skills education/lesson-generator | creates a short course of several lessons, each with goals and a quiz |
| puzzle-activity-planner | builder | — | sickn33/agentic-awesome-skills education/puzzle-activity-planner | arranges puzzle-based activities for a classroom or an event |

### 25-4000 Librarians, Curators, and Archivists

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| wiki-builder | builder | — | sickn33/agentic-awesome-skills knowledge-management/wiki-builder | sets up a research wiki with a clear structure and a source for each page |
| compile-knowledge | builder | — | sickn33/agentic-awesome-skills productivity/compile-knowledge | gathers lasting findings into a store of notes that link to one another |
| obsidian-markdown | builder | — | sickn33/agentic-awesome-skills productivity/obsidian-markdown | writes notes using links, callout boxes and property fields |
| obsidian-bases | builder | — | sickn33/agentic-awesome-skills productivity/obsidian-bases | sets up table-style views across notes, kept as plain files |
| unpaid-intern | builder | — | sickn33/agentic-awesome-skills productivity/unpaid-intern | feeds transcripts, documents and tickets into a second brain the user owns |

### 25-9000 Other Educational Instruction and Library Occupations

No source yet.

## 27-0000 Arts, Design, Entertainment, Sports, and Media Occupations

### 27-1000 Art and Design Workers

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |

| hyperframes | builder | — | heygen-com/hyperframes skills/hyperframes | makes, edits, animates and renders a video from a web page written as a composition: films, explainers, music videos, charts, maps, vertical clips, title cards, captions |
| hyperframes-registry | aide | — | heygen-com/hyperframes skills/hyperframes-registry | finds and installs a ready-made block as editable source: transitions, overlays, titles, kinetic type, captions, charts, maps, 3D and camera moves |
| figma | builder | — | heygen-com/hyperframes skills/figma | brings Figma into a video: rendered assets, brand tokens, components, and storyboard frames rebuilt as motion |

| isometric-figure | builder | — | wheresryan22/anatomy SKILL.md and references/ | explaining a thing as an isometric figure: what to draw, what to leave out, the kit's conventions |
| frontend-design-direction | aide | — | affaan-m/ECC skills/frontend-design-direction; anthropics/skills skills/frontend-design | the visual direction of a front end, set and held |
| frontend-slides | builder | — | affaan-m/ECC skills/frontend-slides | slides that present front-end work |
| liquid-glass-design | builder | — | affaan-m/ECC skills/liquid-glass-design | the liquid-glass look applied to interface design |
| motion-advanced | builder | — | affaan-m/ECC skills/motion-advanced | the hard parts of motion, mastered |
| motion-foundations | builder | — | affaan-m/ECC skills/motion-foundations | motion's basics, solid |
| motion-patterns | builder | — | affaan-m/ECC skills/motion-patterns | the patterns motion repeats |
| brand-kit-print-collateral | builder | — | sickn33/agentic-awesome-skills business/brand-kit-print-collateral | designs brand print collateral from the brand kit |
| design-theme-guide | builder | — | sickn33/agentic-awesome-skills business/design-theme-guide | writes a visual design theme guide |
| logo-image-design | builder | — | sickn33/agentic-awesome-skills business/logo-image-design | designs logos and image assets |
| presentation-deck | builder | — | sickn33/agentic-awesome-skills business/presentation-deck; Owl-Listener/designer-skills designer-toolkit/skills/presentation-deck; nextlevelbuilder/ui-ux-pro-max-skill .claude/skills/slides; heygen-com/hyperframes skills/slideshow; nexu-io/open-design design-templates/ (a second source to build from: Apache-2.0, some folders keep their own licence such as MIT; the decks expect OpenDesign's own design-system files, and their example pages load Google Fonts from the network, which a build must not copy) | builds presentation decks to a visual standard |
| product-design | builder | — | sickn33/agentic-awesome-skills business/product-design | designs product visuals, user flows and accessibility |
| product-inventor | builder | — | sickn33/agentic-awesome-skills business/product-inventor | invents a product across thinking and interface craft |
| product-design-harness | builder | — | sickn33/agentic-awesome-skills product/product-design-harness | harnesses product design work end to end |
| 3d-web-experience | builder | — | sickn33/agentic-awesome-skills | building and debugging web 3D scenes with Three.js and React Three Fiber |
| accessibility-compliance-accessibility-audit | reviewer | — | sickn33/agentic-awesome-skills | reviewer |
| algorithmic-art | builder | — | sickn33/agentic-awesome-skills; anthropics/skills skills/algorithmic-art | computational aesthetic work expressed through code |
| better-colors | builder | — | sickn33/agentic-awesome-skills | building and checking colour systems, palettes and semantic tokens |
| better-layout | builder | — | sickn33/agentic-awesome-skills | grouping, alignment, reading order and responsive structure |
| better-typography | builder | — | sickn33/agentic-awesome-skills | type scale, spacing, font features, wrapping and truncation |
| better-writing | builder | — | sickn33/agentic-awesome-skills | writing and reviewing interface copy |
| build-design | builder | — | sickn33/agentic-awesome-skills | building UI from a design file or image so it matches the design |
| design-philosophy | builder | — | sickn33/agentic-awesome-skills | visual philosophy and art direction for frontend work |
| deterministic-design | reviewer | — | sickn33/agentic-awesome-skills | reviewer |
| diagram-generator | builder | — | sickn33/agentic-awesome-skills; cathrynlavery/diagram-design skills/diagram-design | generating, validating and rendering diagrams from language, notes or schemas |
| interface-review | reviewer | — | sickn33/agentic-awesome-skills | reviewer |
| teardown | builder | — | sickn33/agentic-awesome-skills | technical illustrations of physical objects and how they work |
| ui-visual-validator | reviewer | — | sickn33/agentic-awesome-skills | reviewer |
| ux-audit | reviewer | — | sickn33/agentic-awesome-skills | reviewer |
| ux-flow | builder | — | sickn33/agentic-awesome-skills | designing user flows and navigation structure |
| ad-creative | builder | — | sickn33/agentic-awesome-skills marketing/ad-creative; alirezarezvani/claude-skills marketing-skill/skills/ad-creative; coreyhaines31/marketingskills skills/ad-creative | writes and designs ad creatives for campaigns |
| post | builder | — | sickn33/agentic-awesome-skills marketing/post | writes and designs a social post or image |
| screenshots | builder | — | sickn33/agentic-awesome-skills seo utility/screenshots | captures and prepares screenshots for search and social |
| pptx-deck-creation | builder | — | sickn33/agentic-awesome-skills office-productivity/pptx-deck-creation | makes a slide deck that stays fully editable afterwards |
| art-bible | builder | — | Donchitos/Claude-Code-Game-Studios skills/art-bible | the art bible: the visual identity every asset is made to |
| asset-audit | reviewer | — | Donchitos/Claude-Code-Game-Studios skills/asset-audit | assets read against the naming, size and format standards they must hold |
| asset-spec | builder | — | Donchitos/Claude-Code-Game-Studios skills/asset-spec | one asset's visual spec and its generation prompt, from the design documents and the character profiles |
| ux-design | builder | — | Donchitos/Claude-Code-Game-Studios skills/ux-design | one screen, flow or HUD spec written section by section |
| ux-review | reviewer | — | Donchitos/Claude-Code-Game-Studios skills/ux-review | a UX spec, HUD design or pattern library checked for accessibility, fit with the design documents and readiness |
| motionmaxxing | builder | — | Tejashmakwana/Motionmaxxing; cth9191/animate plugins/animate/skills/animate | the craft of motion design: a brand captured, a visual world built from it, and timing taken frame by frame from professional motion pieces, rendered locally from plain HTML with no outside service |
| canvas-design | builder | — | anthropics/skills skills/canvas-design | an original poster or static design as PNG or PDF, from a design philosophy written first; never a copy of an artist's work |
| theme-factory | builder | — | anthropics/skills skills/theme-factory | a theme of colours and fonts, one of ten or made new, applied to slides, documents, reports or a landing page |
| brand-guidelines | builder | — | anthropics/skills skills/brand-guidelines; alirezarezvani/claude-skills marketing-skill/skills/brand-guidelines | applies a brand's colours and type to any artifact; the source carries Anthropic's own, which a Delegate replaces with the person's brand |
| slack-gif-creator | builder | — | anthropics/skills skills/slack-gif-creator | an animated GIF made within Slack's size and frame limits, checked before it is sent |
| design-critique | reviewer | — | Owl-Listener/designer-skills design-ops/skills/design-critique; anthropics/knowledge-work-plugins design/skills/design-critique | runs a structured team critique of a design, with the rules for feedback |
| design-debt-audit | reviewer | — | Owl-Listener/designer-skills design-ops/skills/design-debt-audit | finds and ranks the design inconsistencies a product has accumulated |
| design-impact-reporting | aide | — | Owl-Listener/designer-skills design-ops/skills/design-impact-reporting | reports what design contributed in the language stakeholders use |
| design-qa-checklist | reviewer | — | Owl-Listener/designer-skills design-ops/skills/design-qa-checklist | checks a build against the design it was specified from |
| design-review-process | aide | — | Owl-Listener/designer-skills design-ops/skills/design-review-process | sets the gates, checkpoints and approvals design work passes |
| design-sprint-plan | aide | — | Owl-Listener/designer-skills design-ops/skills/design-sprint-plan | plans and runs a design sprint from framing to prototype testing |
| handoff-spec | aide | — | Owl-Listener/designer-skills design-ops/skills/handoff-spec | writes what engineering needs to build a design |
| team-workflow | aide | — | Owl-Listener/designer-skills design-ops/skills/team-workflow | sets a design team's day-to-day rhythm and tooling |
| version-control-strategy | aide | — | Owl-Listener/designer-skills design-ops/skills/version-control-strategy | decides how design files, components and libraries are versioned |
| affinity-diagram | aide | — | Owl-Listener/designer-skills design-research/skills/affinity-diagram | clusters qualitative findings into themes and insight statements |
| behavioural-analytics | reviewer | — | Owl-Listener/designer-skills design-research/skills/behavioural-analytics | reads funnels and retention as a designer, telling design problems from tracking faults |
| card-sort-analysis | aide | — | Owl-Listener/designer-skills design-research/skills/card-sort-analysis | turns card sort results into a grouping and a set of labels |
| diary-study-plan | aide | — | Owl-Listener/designer-skills design-research/skills/diary-study-plan | plans a diary study: prompts, cadence, duration and analysis |
| empathy-map | aide | — | Owl-Listener/designer-skills design-research/skills/empathy-map | maps what one user says, thinks, does and feels |
| interview-script | aide | — | Owl-Listener/designer-skills design-research/skills/interview-script | writes a structured interview guide |
| jobs-to-be-done | aide | — | Owl-Listener/designer-skills design-research/skills/jobs-to-be-done | maps the jobs a user wants done and what they expect of them |
| journey-map | aide | — | Owl-Listener/designer-skills design-research/skills/journey-map | maps one persona's end-to-end experience, stage by stage |
| qual-quant-triangulation | reviewer | — | Owl-Listener/designer-skills design-research/skills/qual-quant-triangulation | settles what to believe when the numbers and the interviews disagree |
| research-repository | aide | — | Owl-Listener/designer-skills design-research/skills/research-repository | keeps research findings findable and reusable |
| summarize-interview | scribe | — | Owl-Listener/designer-skills design-research/skills/summarize-interview | turns one interview into themes, quotes and actions |
| survey-design | aide | — | Owl-Listener/designer-skills design-research/skills/survey-design | writes an unbiased survey: wording, scales and sampling |
| usability-test-plan | aide | — | Owl-Listener/designer-skills design-research/skills/usability-test-plan | plans a usability study: questions, method, participants and metrics |
| user-persona | aide | — | Owl-Listener/designer-skills design-research/skills/user-persona | builds personas grounded in research, with goals and frustrations |
| accessibility-audit | reviewer | — | Owl-Listener/designer-skills design-systems/skills/accessibility-audit | audits an interface against WCAG, with severity and fixes |
| component-spec | aide | — | Owl-Listener/designer-skills design-systems/skills/component-spec | specifies one component: props, states, variants, accessibility and usage |
| design-system-governance | aide | — | Owl-Listener/designer-skills design-systems/skills/design-system-governance | sets how a design system changes: contribution, versioning, deprecation |
| design-token | aide | — | Owl-Listener/designer-skills design-systems/skills/design-token | defines and organises tokens for colour, spacing, type and elevation |
| documentation-template | aide | — | Owl-Listener/designer-skills design-systems/skills/documentation-template | gives components and patterns one reusable documentation shape |
| icon-system | aide | — | Owl-Listener/designer-skills design-systems/skills/icon-system | specifies an icon system: grid, sizing, stroke, naming and categories |
| localization-design | aide | — | Owl-Listener/designer-skills design-systems/skills/localization-design | designs for other languages, writing directions and cultures |
| motion-system | aide | — | Owl-Listener/designer-skills design-systems/skills/motion-system | sets motion tokens: durations, easing and reduced-motion handling |
| naming-convention | aide | — | Owl-Listener/designer-skills design-systems/skills/naming-convention | sets naming rules for components, tokens and layers |
| pattern-library | aide | — | Owl-Listener/designer-skills design-systems/skills/pattern-library | structures a pattern entry: problem, solution, usage and related patterns |
| theming-system | aide | — | Owl-Listener/designer-skills design-systems/skills/theming-system | designs theming: brand variants, dark mode and high contrast through tokens |
| case-study | builder | — | Owl-Listener/designer-skills designer-toolkit/skills/case-study | writes a portfolio case study with process evidence and outcomes |
| design-negotiation | aide | — | Owl-Listener/designer-skills designer-toolkit/skills/design-negotiation | argues for design quality, scope and time with partners and leadership |
| design-rationale | aide | — | Owl-Listener/designer-skills designer-toolkit/skills/design-rationale | writes why a design decision was made, tied to needs and goals |
| design-system-adoption | aide | — | Owl-Listener/designer-skills designer-toolkit/skills/design-system-adoption | drives teams to actually use a design system that exists |
| design-token-audit | reviewer | — | Owl-Listener/designer-skills designer-toolkit/skills/design-token-audit | audits token use for coverage, drift and hard-coded values |
| ux-writing | builder | — | Owl-Listener/designer-skills designer-toolkit/skills/ux-writing | writes interface copy: microcopy, errors, empty states and buttons |
| animation-principles | builder | — | Owl-Listener/designer-skills interaction-design/skills/animation-principles | tunes one piece of UI motion by easing, staging and follow-through |
| conversational-ux | builder | — | Owl-Listener/designer-skills interaction-design/skills/conversational-ux | designs flows where the interface speaks and listens |
| doherty-threshold | aide | — | Owl-Listener/designer-skills interaction-design/skills/doherty-threshold | keeps response under the Doherty threshold and sets a budget |
| error-handling-ux | builder | — | Owl-Listener/designer-skills interaction-design/skills/error-handling-ux | designs how errors are prevented, caught and escaped across flows |
| feedback-patterns | builder | — | Owl-Listener/designer-skills interaction-design/skills/feedback-patterns | designs the confirmations and status updates that say an action registered |
| fitts-law | aide | — | Owl-Listener/designer-skills interaction-design/skills/fitts-law | applies Fitts's law to how controls are sized and placed |
| form-design | builder | — | Owl-Listener/designer-skills interaction-design/skills/form-design | designs a form end to end: order, grouping, validation and completion |
| gesture-patterns | builder | — | Owl-Listener/designer-skills interaction-design/skills/gesture-patterns | designs swipe, drag, long-press and their discoverability |
| hicks-law | aide | — | Owl-Listener/designer-skills interaction-design/skills/hicks-law | applies Hick's law to how many choices a screen offers |
| interfaces-that-feel | reviewer | — | Owl-Listener/designer-skills interaction-design/skills/interfaces-that-feel | diagnoses an interface that is correct but lands cold, and prescribes the fix |
| jakobs-law | aide | — | Owl-Listener/designer-skills interaction-design/skills/jakobs-law | decides when to follow the patterns people already know |
| loading-states | builder | — | Owl-Listener/designer-skills interaction-design/skills/loading-states | designs waiting: spinners, skeletons, optimistic updates, progressive reveal |
| micro-interaction-spec | aide | — | Owl-Listener/designer-skills interaction-design/skills/micro-interaction-spec | specifies one micro-interaction: trigger, rules, feedback, loops, modes |
| millers-law | aide | — | Owl-Listener/designer-skills interaction-design/skills/millers-law | applies Miller's law to grouping fields, items and steps |
| navigation-patterns | builder | — | Owl-Listener/designer-skills interaction-design/skills/navigation-patterns | chooses and designs tabs, drawers, hierarchy or hub |
| onboarding-design | builder | — | Owl-Listener/designer-skills interaction-design/skills/onboarding-design | designs the first run: activation path and time to first value |
| peak-end-rule | aide | — | Owl-Listener/designer-skills interaction-design/skills/peak-end-rule | applies the peak-end rule to completion and cancellation moments |
| search-ux | builder | — | Owl-Listener/designer-skills interaction-design/skills/search-ux | designs search: query, zero results, refinement, results |
| serial-position-effect | aide | — | Owl-Listener/designer-skills interaction-design/skills/serial-position-effect | applies the serial position effect to how menus and lists are ordered |
| state-machine | aide | — | Owl-Listener/designer-skills interaction-design/skills/state-machine | models a component's states, events and transitions explicitly |
| teslers-law | aide | — | Owl-Listener/designer-skills interaction-design/skills/teslers-law | applies Tesler's law when deciding who carries the complexity |
| zeigarnik-effect | aide | — | Owl-Listener/designer-skills interaction-design/skills/zeigarnik-effect | applies the Zeigarnik effect to progress, drafts and return hooks |
| a-b-test-design | aide | — | Owl-Listener/designer-skills prototyping-testing/skills/a-b-test-design | designs an A/B experiment: hypothesis, variants, metric and sample |
| accessibility-test-plan | aide | — | Owl-Listener/designer-skills prototyping-testing/skills/accessibility-test-plan | plans testing with assistive technology and real users of it |
| click-test-plan | aide | — | Owl-Listener/designer-skills prototyping-testing/skills/click-test-plan | designs first-click and click tests for findability |
| concept-selection | aide | — | Owl-Listener/designer-skills prototyping-testing/skills/concept-selection | chooses between concepts against criteria fixed in advance |
| heuristic-evaluation | reviewer | — | Owl-Listener/designer-skills prototyping-testing/skills/heuristic-evaluation | reviews a design against Nielsen's heuristics, with severity |
| parallel-concepts | builder | — | Owl-Listener/designer-skills prototyping-testing/skills/parallel-concepts | builds several genuinely different solutions to one problem at once |
| prototype-strategy | aide | — | Owl-Listener/designer-skills prototyping-testing/skills/prototype-strategy | chooses prototype fidelity and method to fit the question |
| test-scenario | aide | — | Owl-Listener/designer-skills prototyping-testing/skills/test-scenario | writes realistic usability tasks with success criteria |
| user-flow-diagram | builder | — | Owl-Listener/designer-skills prototyping-testing/skills/user-flow-diagram | diagrams screen-level paths, decisions and branches |
| wireframe-spec | aide | — | Owl-Listener/designer-skills prototyping-testing/skills/wireframe-spec | specifies wireframe layout: priority, placement and annotation |
| aesthetic-usability | aide | — | Owl-Listener/designer-skills ui-design/skills/aesthetic-usability | applies the aesthetic-usability effect when justifying polish |
| color-system | builder | — | Owl-Listener/designer-skills ui-design/skills/color-system | builds a product colour system: tonal scales, roles and contrast |
| dark-mode-design | builder | — | Owl-Listener/designer-skills ui-design/skills/dark-mode-design | adapts an existing palette to dark mode |
| data-visualization | builder | — | Owl-Listener/designer-skills ui-design/skills/data-visualization; anthropics/knowledge-work-plugins data/skills/data-visualization | selects chart types and designs marks, axes and labels |
| illustration-style | aide | — | Owl-Listener/designer-skills ui-design/skills/illustration-style | defines an illustration style guide |
| law-of-closure | aide | — | Owl-Listener/designer-skills ui-design/skills/law-of-closure | applies the law of closure to cut visual weight |
| law-of-common-region | aide | — | Owl-Listener/designer-skills ui-design/skills/law-of-common-region | applies the law of common region when grouping must survive |
| law-of-continuity | aide | — | Owl-Listener/designer-skills ui-design/skills/law-of-continuity | applies the law of continuity to sequencing and alignment |
| law-of-figure-ground | aide | — | Owl-Listener/designer-skills ui-design/skills/law-of-figure-ground | applies figure and ground to modals, overlays and depth |
| law-of-proximity | aide | — | Owl-Listener/designer-skills ui-design/skills/law-of-proximity | applies the law of proximity when spacing alone carries grouping |
| law-of-similarity | aide | — | Owl-Listener/designer-skills ui-design/skills/law-of-similarity | applies the law of similarity to signal what belongs together |
| layout-grid | builder | — | Owl-Listener/designer-skills ui-design/skills/layout-grid | defines a responsive grid: columns, gutters, margins, breakpoints |
| platform-conventions | aide | — | Owl-Listener/designer-skills ui-design/skills/platform-conventions | designs to what iOS and Android each mandate, and where to unify |
| readable-measure | aide | — | Owl-Listener/designer-skills ui-design/skills/readable-measure | sets line length for comfortable reading across sizes |
| responsive-design | builder | — | Owl-Listener/designer-skills ui-design/skills/responsive-design | designs layouts and interactions that adapt across screens and inputs |
| spacing-system | builder | — | Owl-Listener/designer-skills ui-design/skills/spacing-system | creates a spacing scale from a base unit, with rules for each step |
| typography-scale | builder | — | Owl-Listener/designer-skills ui-design/skills/typography-scale | creates a modular type scale with size, weight and line height |
| visual-hierarchy | builder | — | Owl-Listener/designer-skills ui-design/skills/visual-hierarchy | establishes hierarchy so the eye lands in the intended order |
| von-restorff-effect | aide | — | Owl-Listener/designer-skills ui-design/skills/von-restorff-effect | applies the Von Restorff effect when one action must dominate |
| business-design | aide | — | Owl-Listener/designer-skills ux-strategy/skills/business-design | argues design decisions in the language of value and money |
| competitive-analysis | reviewer | — | Owl-Listener/designer-skills ux-strategy/skills/competitive-analysis | compares UX patterns, strengths and gaps across rival products |
| design-content-strategy | aide | — | Owl-Listener/designer-skills ux-strategy/skills/content-strategy | decides what content a product needs, how it is structured and who owns it |
| design-brief | aide | — | Owl-Listener/designer-skills ux-strategy/skills/design-brief | writes a project brief: problem, constraints, audience and success |
| design-principles | aide | — | Owl-Listener/designer-skills ux-strategy/skills/design-principles | sets principles that settle the arguments a team keeps repeating |
| experience-map | aide | — | Owl-Listener/designer-skills ux-strategy/skills/experience-map | maps the whole ecosystem of touchpoints and channels a service has |
| information-architecture | builder | — | Owl-Listener/designer-skills ux-strategy/skills/information-architecture; coreyhaines31/marketingskills skills/site-architecture | designs content structure, hierarchy, labelling and navigation model |
| metrics-definition | aide | — | Owl-Listener/designer-skills ux-strategy/skills/metrics-definition | defines the UX metrics that connect design to outcomes |
| north-star-vision | aide | — | Owl-Listener/designer-skills ux-strategy/skills/north-star-vision | articulates a long-horizon product vision |
| opportunity-framework | aide | — | Owl-Listener/designer-skills ux-strategy/skills/opportunity-framework | scores and prioritises design opportunities by impact and effort |
| service-blueprint | aide | — | Owl-Listener/designer-skills ux-strategy/skills/service-blueprint | maps service delivery across front stage, backstage and systems |
| stakeholder-alignment | aide | — | Owl-Listener/designer-skills ux-strategy/skills/stakeholder-alignment | builds responsibility matrices, decision rights and communication plans |
| critique-affordance | reviewer | — | Owl-Listener/designer-skills visual-critique/skills/critique-affordance | critiques a screen's affordances: what looks clickable and what is clear |
| critique-brand-consistency | reviewer | — | Owl-Listener/designer-skills visual-critique/skills/critique-brand-consistency | critiques a screen against the brand's own files |
| critique-color | reviewer | — | Owl-Listener/designer-skills visual-critique/skills/critique-color | critiques a screen's colour: contrast, coherence and meaning |
| critique-composition | reviewer | — | Owl-Listener/designer-skills visual-critique/skills/critique-composition | critiques a screen's balance, whitespace, rhythm and grouping |
| critique-information-density | reviewer | — | Owl-Listener/designer-skills visual-critique/skills/critique-information-density | critiques a screen's density: load, priority, scanning, disclosure |
| critique-typography | reviewer | — | Owl-Listener/designer-skills visual-critique/skills/critique-typography | critiques a screen's type: scale use, readability and consistency |
| critique-visual-hierarchy | reviewer | — | Owl-Listener/designer-skills visual-critique/skills/critique-visual-hierarchy | critiques where attention lands on a screen and why |
| accessibility-review | reviewer | — | anthropics/knowledge-work-plugins design/skills/accessibility-review | audits a design or page against WCAG 2.1 AA |
| design-handoff | builder | — | anthropics/knowledge-work-plugins design/skills/design-handoff | turns a finished design into a developer handoff spec |
| research-synthesis | scribe | — | anthropics/knowledge-work-plugins design/skills/research-synthesis | draws themes and recommendations out of research notes |
| user-research | builder | — | anthropics/knowledge-work-plugins design/skills/user-research | plans and runs user research, interviews and usability tests |
| ux-copy | builder | — | anthropics/knowledge-work-plugins design/skills/ux-copy | writes and reviews interface copy, error messages and calls to action |
| impeccable | builder | — | pbakaus/impeccable | designs, critiques and polishes a front end against named design faults, and runs the impeccable-detect tool to find them |
| design-taste-frontend | builder | — | Leonxlnx/taste-skill skills/taste-skill | a company website built to one system, with real photographs and product UI, checked in a real browser at four widths until no fixable failure is left |
| ui-ux-pro-max | builder | — | nextlevelbuilder/ui-ux-pro-max-skill | picks a product's style, palette, font pairing and UX rules from searchable tables, kept on the machine |
| design-md | builder | — | VoltAgent/awesome-design-md (the DESIGN.md format, Google Stitch's) | writes a project's DESIGN.md, one plain file of its colours, type, components and layout rules that the builder builds to |
| blog-chart | builder | — | AgriciDaniel/claude-blog skills/blog-chart | draws inline charts from a post's research data |
| refero-design | builder | — | referodesign/refero_skill skills/refero-design | designs an interface by researching real reference styles, screens and flows first, then building to craft rules for type, colour, motion and copy and checking against a list of generic-looking tells; the skill and its guides only, never the Refero MCP server it can call, which needs a paid plan and a sign-in |

### 27-2000 Entertainers and Performers, Sports and Related Workers

No source yet.

### 27-3000 Media and Communication Workers

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| content-engine | builder | — | affaan-m/ECC skills/content-engine | the engine that turns a source into content |
| article-writing | builder | — | affaan-m/ECC skills/article-writing; alirezarezvani/claude-skills marketing-skill/skills/content-production | an article written from its sources, ready to publish |
| crosspost | builder | — | affaan-m/ECC skills/crosspost | one piece posted across the channels |
| manim-video | builder | — | affaan-m/ECC skills/manim-video | math explained as a Manim video |
| remotion-video-creation | builder | — | affaan-m/ECC skills/remotion-video-creation | a video built with Remotion, frame by frame |
| social-publisher | builder | — | affaan-m/ECC skills/social-publisher | social posts written and published |
| tasteforge-video | builder | — | affaan-m/ECC skills/tasteforge-video | video made with TasteForge's tooling |
| video-editing | builder | — | affaan-m/ECC skills/video-editing | raw footage cut into a finished video |
| visa-doc-translate | builder | — | affaan-m/ECC skills/visa-doc-translate | visa documents translated for submission |
| beautiful-prose | builder | — | sickn33/agentic-awesome-skills | a writing style contract for forceful English prose without AI tics |
| bluebook-writing | builder | — | sickn33/agentic-awesome-skills | writing design-reading books and articles in plain language |
| changelog-updates | builder | — | sickn33/agentic-awesome-skills | release notes and product updates developers read |
| citation-management | builder | — | sickn33/agentic-awesome-skills | managing citations through the research and writing process |
| devrel-content | builder | — | sickn33/agentic-awesome-skills | technical content for developers: posts, tutorials and documents |
| docs-generator | builder | — | sickn33/agentic-awesome-skills | generating technical deliverables from completed analysis |
| docs-guard | reviewer | — | sickn33/agentic-awesome-skills | reviewer |
| documentation-and-adrs | builder | — | sickn33/agentic-awesome-skills | recording decisions and writing documentation |
| emotional-arc-designer | builder | — | sickn33/agentic-awesome-skills | mapping the emotional progression of a narrative or campaign |
| humanize-chinese | builder | — | sickn33/agentic-awesome-skills | detecting and rewriting AI-like Chinese text |
| internal-comms | builder | — | sickn33/agentic-awesome-skills; anthropics/skills skills/internal-comms; alirezarezvani/claude-skills business-operations/skills/internal-comms | status reports, leadership updates, newsletters and FAQs |
| professional-proofreader | reviewer | — | sickn33/agentic-awesome-skills | reviewer |
| readme | builder | — | sickn33/agentic-awesome-skills | writing an accurate project README |
| scientific-writing | builder | — | sickn33/agentic-awesome-skills | drafting and revising scientific manuscripts |
| search-specialist | builder | — | sickn33/agentic-awesome-skills | focused web research with primary-source verification |
| story-bible-continuity | reviewer | — | sickn33/agentic-awesome-skills | reviewer |
| technical-tutorials | builder | — | sickn33/agentic-awesome-skills | step-by-step technical tutorials and code walkthroughs |
| video-router | builder | — | sickn33/agentic-awesome-skills | routing a video-production brief to generation, composition, editing or a supplied-footage cut |
| wiki-architect | builder | — | sickn33/agentic-awesome-skills | structured wiki catalogues and onboarding guides from a codebase |
| ai-blog-intro-writer | builder | — | sickn33/agentic-awesome-skills content seo/ai-blog-intro-writer | writes an opening paragraph for a blog post |
| ai-competitor-title-rewriter | builder | — | sickn33/agentic-awesome-skills content seo/ai-competitor-title-rewriter | rewrites your title using competitor titles as reference |
| ai-content-improver | builder | — | sickn33/agentic-awesome-skills content seo/ai-content-improver | improves existing content for search and reader |
| ai-content-outline-generator | builder | — | sickn33/agentic-awesome-skills content seo/ai-content-outline-generator | builds an outline before writing |
| ai-faq-creator | builder | — | sickn33/agentic-awesome-skills content seo/ai-faq-creator | writes FAQs from content and search questions |
| alternatives-pages | builder | — | sickn33/agentic-awesome-skills content seo/alternatives-pages | writes comparison and alternatives pages |
| blog-title-generator | builder | — | sickn33/agentic-awesome-skills content seo/blog-title-generator | invents blog titles around keywords |
| comment-to-dm-cta | builder | — | sickn33/agentic-awesome-skills marketing/comment-to-dm-cta | turns commenters into direct-message leads |
| content-creator | builder | — | sickn33/agentic-awesome-skills marketing/content-creator | creates content from brief to finished piece |
| copy-editing | builder | — | sickn33/agentic-awesome-skills marketing/copy-editing; alirezarezvani/claude-skills marketing-skill/skills/copy-editing; coreyhaines31/marketingskills skills/copy-editing | edits copy for clarity, grammar and style |
| developer-newsletter | builder | — | sickn33/agentic-awesome-skills marketing/developer-newsletter | writes newsletters for developers |
| docs-as-marketing | builder | — | sickn33/agentic-awesome-skills marketing/docs-as-marketing | turns docs into marketing content that converts |
| draft-my-comments | builder | — | sickn33/agentic-awesome-skills marketing/draft-my-comments | drafts social media comments in the writer's voice |
| email-sequence | builder | — | sickn33/agentic-awesome-skills marketing/email-sequence; alirezarezvani/claude-skills marketing-skill/skills/email-sequence | writes a sequence of marketing emails |
| get-seen-in-replies | builder | — | sickn33/agentic-awesome-skills marketing/get-seen-in-replies | writes replies that raise visibility |
| headline-analyzer | reviewer | — | sickn33/agentic-awesome-skills content seo/headline-analyzer | judges headlines for promise, clarity and click |
| linkedin-content-generator | builder | — | sickn33/agentic-awesome-skills marketing/linkedin-content-generator; alirezarezvani/claude-skills marketing/linkedin/skills/linkedin-content; charlie947/social-media-skills skills/post-writer | writes LinkedIn posts and articles |
| linkedin-profile-optimizer | builder | — | sickn33/agentic-awesome-skills marketing/linkedin-profile-optimizer; alirezarezvani/claude-skills marketing/linkedin/skills/linkedin-profile; charlie947/social-media-skills skills/profile-optimizer | improves a LinkedIn profile for search and visitors |
| meta-description-writer | builder | — | sickn33/agentic-awesome-skills on-page optimization/meta-description-writer | writes meta descriptions under search length limits |
| paragraph-keyword-optimizer | builder | — | sickn33/agentic-awesome-skills on-page optimization/paragraph-keyword-optimizer | rewrites paragraphs to include keywords naturally |
| postel-writing | builder | — | sickn33/agentic-awesome-skills marketing/postel-writing | writes in the Postel style, plain and precise |
| product-description-generator | builder | — | sickn33/agentic-awesome-skills content seo/product-description-generator | writes product descriptions for search and buyers |
| readability-enhancer | builder | — | sickn33/agentic-awesome-skills content seo/readability-enhancer | rewrites content to be easier to read |
| repurpose-into-a-post | builder | — | sickn33/agentic-awesome-skills marketing/repurpose-into-a-post | turns one piece into a social post |
| review-response-generator | builder | — | sickn33/agentic-awesome-skills marketing/review-response-generator | writes replies to reviews |
| same-idea-both-platforms | builder | — | sickn33/agentic-awesome-skills marketing/same-idea-both-platforms | adapts one idea for two platforms without duplicate feel |
| seo-aeo-landing-page-writer | builder | — | sickn33/agentic-awesome-skills content seo/seo-aeo-landing-page-writer | writes landing pages aimed at search and AI engines |
| subject-line-psychologist | builder | — | sickn33/agentic-awesome-skills marketing/subject-line-psychologist | writes subject lines that get opens |
| tone-of-voice-analyzer | aide | — | sickn33/agentic-awesome-skills marketing/tone-of-voice-analyzer | finds and documents a brand's tone of voice |
| turn-this-into-a-thread | builder | — | sickn33/agentic-awesome-skills marketing/turn-this-into-a-thread | turns a piece into a social thread |
| wechat-official-account-strategist | aide | — | sickn33/agentic-awesome-skills marketing/wechat-official-account-strategist | plans content for a WeChat official account |
| why-did-this-post-flop | reviewer | — | sickn33/agentic-awesome-skills marketing/why-did-this-post-flop | reads a failed post and finds likely causes |
| write-in-my-voice | builder | — | sickn33/agentic-awesome-skills marketing/write-in-my-voice | writes like the person by learning their voice |
| xiaohongshu-content-strategist | aide | — | sickn33/agentic-awesome-skills marketing/xiaohongshu-content-strategist | plans content for Xiaohongshu |
| doc-coauthoring | builder | — | sickn33/agentic-awesome-skills document-processing/doc-coauthoring | works alongside a person to draft a document, step by step |
| latex-paper-conversion | builder | — | sickn33/agentic-awesome-skills document-processing/latex-paper-conversion | turns a LaTeX paper into some other document format |
| i-have-adhd | builder | — | sickn33/agentic-awesome-skills productivity/i-have-adhd | shapes text for readers with ADHD: the next action first, in small steps |
| mdpr-skill | reviewer | — | sickn33/agentic-awesome-skills productivity/mdpr-skill | proofreads a Markdown slide deck before it is shared |
| news-sentiment-engine | builder | — | sickn33/agentic-awesome-skills research/news-sentiment-engine | sums up current news on a subject and the mood of the coverage |
| redteam-report-template | builder | — | sickn33/agentic-awesome-skills security/redteam-report-template | the client-facing format for a red-team deliverable |
| report-writing | builder | — | sickn33/agentic-awesome-skills security/report-writing; anthropics/knowledge-work-plugins operations/skills/status-report | bug-bounty report writing for HackerOne, Bugcrowd, Intigriti and Immunefi |
| runbook-creation | builder | — | sickn33/agentic-awesome-skills security/runbook-creation; anthropics/knowledge-work-plugins operations/skills/runbook | writes operational runbooks and standard operating procedures, with troubleshooting and recovery guides |
| blog-factcheck | reviewer | — | AgriciDaniel/claude-blog skills/blog-factcheck | checks a post's claims against the sources it cites |
| blog-localize | builder | — | AgriciDaniel/claude-blog skills/blog-localize | adapts a translated post to one market's examples, tone and law |
| blog-outline | builder | — | AgriciDaniel/claude-blog skills/blog-outline | an outline built from the search results' gaps, heading by heading |
| blog-persona | builder | — | AgriciDaniel/claude-blog skills/blog-persona | writing personas with tone, readability and vocabulary targets |
| blog-repurpose | builder | — | AgriciDaniel/claude-blog skills/blog-repurpose | one post turned into draft text for other channels |
| blog-rewrite | builder | — | AgriciDaniel/claude-blog skills/blog-rewrite | rewrites an existing post for search rankings and AI citations |
| blog-style | builder | — | AgriciDaniel/claude-blog skills/blog-style | measures how someone writes and turns it into a voice profile |
| blog-translate | builder | — | AgriciDaniel/claude-blog skills/blog-translate | translates posts into other languages with the markup and data kept |
| blog-write | builder | — | AgriciDaniel/claude-blog skills/blog-write | writes a new post for search rankings and AI citations |
| content-humanizer | builder | — | alirezarezvani/claude-skills marketing-skill/skills/content-humanizer | makes a draft sound less like a machine: rhythm, specifics, voice |
| source-audit | reviewer | — | alirezarezvani/claude-skills marketing-skill/skills/source-audit | checks link by link that each claim a draft cites is supported by its source |
| content-matrix | builder | — | charlie947/social-media-skills skills/content-matrix | Turns a writer's themes and a set of post formats into a table of ideas. |
| gemini-carousel | builder | — | charlie947/social-media-skills skills/gemini-carousel | Plans a post carousel slide by slide, with the image brief for each slide. |
| graphic-designer | builder | — | charlie947/social-media-skills skills/graphic-designer | Makes the picture beside a post, choosing a drawn layout or a generated image. |
| hook-generator | builder | — | charlie947/social-media-skills skills/hook-generator | Writes opening lines for a post, several of them to choose from. |
| newsletter-voice | builder | — | charlie947/social-media-skills skills/newsletter-voice | Writes down how one person's newsletters should sound, as a guide for drafting them. |
| niche-research | aide | — | charlie947/social-media-skills skills/niche-research | Finds the stories worth sharing in a subject from the past week, with links. |
| pinned-comment | builder | — | charlie947/social-media-skills skills/pinned-comment | Writes the first comment under a post, in the writer's own voice. |
| post-scorer | reviewer | — | charlie947/social-media-skills skills/post-scorer | Scores a draft post against what has worked for that writer before. |
| quote-post | builder | — | charlie947/social-media-skills skills/quote-post | Makes a quote post: a short original line, and the picture that carries it. |
| reels-scripting | builder | — | charlie947/social-media-skills skills/reels-scripting | Turns a short video worth copying into a script for the writer's own. |
| voice-builder | builder | — | charlie947/social-media-skills skills/voice-builder | Builds a written profile of how one person writes, from samples and a short interview. |
| youtube-thumbnail | builder | — | charlie947/social-media-skills skills/youtube-thumbnail | Plans a video thumbnail and the brief for making the image. |

### 27-4000 Media and Communication Equipment Workers

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| edit-video | builder | — | browser-use/video-use SKILL.md; soumatheusgomes/editonny | the editor's craft: which take, where to cut, filler and pacing, the grade, subtitle style, fades at cuts; retake removal, and reframing to 9:16, 16:9, 1:1 and 4:5 with the subject centred; the plan proposed before any cut |
| cinematic-shot-prompting | builder | — | alirezarezvani/claude-skills marketing-skill/skills/cinematic-shot-prompting | camera movement and angle prompts for video generators, in a fixed slot contract |
| video-animatic | builder | — | alirezarezvani/claude-skills video/skills/video-animatic | an animation or animated chart built from a scene file and rendered to a frame-exact MP4 |
| video-beat-board | builder | — | alirezarezvani/claude-skills video/skills/video-beat-board | a script timed into a shot list, so a voice-over fits its length |
| video-conform | builder | — | alirezarezvani/claude-skills video/skills/video-conform | finishes a video for delivery: mix, loudness, captions and a checked MP4 |
| video-director | builder | — | alirezarezvani/claude-skills video/skills/video-director | plans and produces a whole video from a brief, a changelog or data |
| hyperframes-cli | builder | — | heygen-com/hyperframes skills/hyperframes-cli | drives the HyperFrames command line: scaffold, check frames, edit timelines, preview, render, share, project history |
| media-use | builder | — | heygen-com/hyperframes skills/media-use | gets or makes the media a video needs: music, sound effects, images, icons, logos, voiceover, avatar and generated video, transcripts, cutouts and colour grades |
| remotion-to-hyperframes | builder | — | heygen-com/hyperframes skills/remotion-to-hyperframes | brings existing video code or footage into HyperFrames and checks it frame by frame against the original |
| reverse-any-video | builder | — | heygen-com/hyperframes skills/reverse-any-video | rebuilds a video file as an editable HyperFrames project, checked against the original frame by frame |
| style-sampling | builder | — | heygen-com/hyperframes skills/style-sampling | makes a new episode in a proven video style on the person's topic |

## 29-0000 Healthcare Practitioners and Technical Occupations

### 29-1000 Healthcare Diagnosing or Treating Practitioners

No source yet.

### 29-2000 Health Technologists and Technicians

No source yet.

### 29-9000 Other Healthcare Practitioners and Technical Occupations

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| emergency-card | builder | — | sickn33/agentic-awesome-skills health/emergency-card | makes a wallet card listing allergies, medications and conditions for emergencies |
| family-health-analyzer | reviewer | — | sickn33/agentic-awesome-skills health/family-health-analyzer | goes through a family's medical history and flags what a doctor should look at |
| fitness-analyzer | reviewer | — | sickn33/agentic-awesome-skills health/fitness-analyzer | reads exercise history and says how training is going, with advice |
| food-database-query | aide | — | sickn33/agentic-awesome-skills health/food-database-query | finds the nutrients and contents of a given food |
| goal-analyzer | reviewer | — | sickn33/agentic-awesome-skills health/goal-analyzer | checks how health goals are advancing and suggests what to do next |
| health-trend-analyzer | reviewer | — | sickn33/agentic-awesome-skills health/health-trend-analyzer | follows health measurements across time and points out changes that matter |
| mental-health-analyzer | reviewer | — | sickn33/agentic-awesome-skills health/mental-health-analyzer | looks through mental-health logs for patterns and ways to support the person |
| nutrition-analyzer | reviewer | — | sickn33/agentic-awesome-skills health/nutrition-analyzer | goes over food and nutrient logs and says what to adjust |
| occupational-health-analyzer | reviewer | — | sickn33/agentic-awesome-skills health/occupational-health-analyzer | goes over health records tied to a job and spots the hazards |
| oral-health-analyzer | reviewer | — | sickn33/agentic-awesome-skills health/oral-health-analyzer | goes over dental history and picks out recurring patterns |
| rehabilitation-analyzer | reviewer | — | sickn33/agentic-awesome-skills health/rehabilitation-analyzer | goes over recovery records and tracks how far the person has come |
| sexual-health-analyzer | reviewer | — | sickn33/agentic-awesome-skills health/sexual-health-analyzer | goes over sexual-health history and picks out recurring patterns |
| skin-health-analyzer | reviewer | — | sickn33/agentic-awesome-skills health/skin-health-analyzer | goes over skin records and picks out recurring patterns |
| sleep-analyzer | reviewer | — | sickn33/agentic-awesome-skills health/sleep-analyzer | goes over sleep logs for quality and suggests changes |
| tcm-constitution-analyzer | reviewer | — | sickn33/agentic-awesome-skills health/tcm-constitution-analyzer | judges a person's traditional-medicine body type and offers daily-life tips |
| travel-health-analyzer | reviewer | — | sickn33/agentic-awesome-skills health/travel-health-analyzer | assesses the health dangers of a destination and what to pack or arrange |
| weightloss-analyzer | reviewer | — | sickn33/agentic-awesome-skills health/weightloss-analyzer | goes over weight logs for the pace of loss and the balance of energy |
| medical-device-software | reviewer | — | alirezarezvani/claude-skills ra-qm-team/medical-device-software/skills/medical-device-software | sorts device software into its IEC 62304 safety class and says what that class needs |
| capa-officer | reviewer | — | alirezarezvani/claude-skills ra-qm-team/skills/capa-officer | runs a corrective action from root cause through its effectiveness check |
| fda-consultant-specialist | reviewer | — | alirezarezvani/claude-skills ra-qm-team/skills/fda-consultant-specialist | works an FDA device route: 510(k), De Novo or PMA, and QMSR duties |
| mdr-745-specialist | reviewer | — | alirezarezvani/claude-skills ra-qm-team/skills/mdr-745-specialist | classifies a device under EU MDR and readies its technical file and post-market duties |
| qms-audit-expert | reviewer | — | alirezarezvani/claude-skills ra-qm-team/skills/qms-audit-expert | plans and runs ISO 13485 internal audits and classifies their findings |
| quality-documentation-manager | scribe | — | alirezarezvani/claude-skills ra-qm-team/skills/quality-documentation-manager | controls QMS documents: numbering, versioning, change control and e-signatures |
| quality-manager-qmr | reviewer | — | alirezarezvani/claude-skills ra-qm-team/skills/quality-manager-qmr | runs the management review, quality objectives and cost of quality a QMR owes |
| quality-manager-qms-iso13485 | builder | — | alirezarezvani/claude-skills ra-qm-team/skills/quality-manager-qms-iso13485 | builds and keeps an ISO 13485 quality management system through its audits |
| regulatory-affairs-head | aide | — | alirezarezvani/claude-skills ra-qm-team/skills/regulatory-affairs-head | plans device market access across the FDA and MDR routes and answers agency findings |
| risk-management-specialist | reviewer | — | alirezarezvani/claude-skills ra-qm-team/skills/risk-management-specialist | runs ISO 14971 device risk management: hazards, FMEA and residual risk |

## 31-0000 Healthcare Support Occupations

### 31-1100 Home Health and Personal Care Aides; and Nursing Assistants, Orderlies, and Psychiatric Aides

No source yet.

### 31-2000 Occupational Therapy and Physical Therapist Assistants and Aides

No source yet.

### 31-9000 Other Healthcare Support Occupations

No source yet.

## 33-0000 Protective Service Occupations

### 33-1000 Supervisors of Protective Service Workers

No source yet.

### 33-2000 Firefighting and Prevention Workers

No source yet.

### 33-3000 Law Enforcement Workers

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| case-review | reviewer | — | sickn33/agentic-awesome-skills security/case-review | a quality-gate review of a reverse-engineering or assessment case package: scope readiness and evidence-to-finding traceability |
| digital-forensics | reviewer | — | sickn33/agentic-awesome-skills security/digital-forensics | authorised digital forensics: memory dumps, disk timelines, PCAP investigation and artefact triage |
| evidence-hygiene | builder | — | sickn33/agentic-awesome-skills security/evidence-hygiene | evidence-capture and proof-of-concept redaction discipline for bug-bounty submissions |
| memory-forensics | reviewer | — | sickn33/agentic-awesome-skills security/memory-forensics | acquires, analyses and extracts artefacts from memory dumps |

### 33-9000 Other Protective Service Workers

No source yet.

## 35-0000 Food Preparation and Serving Related Occupations

### 35-1000 Supervisors of Food Preparation and Serving Workers

No source yet.

### 35-2000 Cooks and Food Preparation Workers

No source yet.

### 35-3000 Food and Beverage Serving Workers

No source yet.

### 35-9000 Other Food Preparation and Serving Related Workers

No source yet.

## 37-0000 Building and Grounds Cleaning and Maintenance Occupations

### 37-1000 Supervisors of Building and Grounds Cleaning and Maintenance Workers

No source yet.

### 37-2000 Building Cleaning and Pest Control Workers

No source yet.

### 37-3000 Grounds Maintenance Workers

No source yet.

## 39-0000 Personal Care and Service Occupations

### 39-1000 Supervisors of Personal Care and Service Workers

No source yet.

### 39-2000 Animal Care and Service Workers

No source yet.

### 39-3000 Entertainment Attendants and Related Workers

No source yet.

### 39-4000 Funeral Service Workers

No source yet.

### 39-5000 Personal Appearance Workers

No source yet.

### 39-6000 Baggage Porters, Bellhops, and Concierges

No source yet.

### 39-7000 Tour and Travel Guides

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| travel-planner | builder | — | sickn33/agentic-awesome-skills travel/travel-planner | lays out a trip one day at a time, with costs and reservations worked in |

### 39-9000 Other Personal Care and Service Workers

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| party-planning | builder | — | sickn33/agentic-awesome-skills lifestyle/party-planning | organises a gathering: what to serve, which games to play and when things happen |

## 41-0000 Sales and Related Occupations

### 41-1000 Supervisors of Sales Workers

No source yet.

### 41-2000 Retail Sales Workers

No source yet.

### 41-3000 Sales Representatives, Services

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| activation | builder | — | cbrock84/headcount plugins/revenue/skills/activation | gets new users from signup to their first real value |
| chief-revenue-officer | aide | — | cbrock84/headcount plugins/revenue/skills/chief-revenue-officer; alirezarezvani/claude-skills c-level-advisor/skills/cro-advisor | owns the revenue engine end to end: sales, pricing, success, retention |
| deal-negotiation | builder | — | cbrock84/headcount plugins/revenue/skills/deal-negotiation | negotiates a deal without giving away the terms that matter |
| outbound-prospecting | builder | — | cbrock84/headcount plugins/revenue/skills/outbound-prospecting; coreyhaines31/marketingskills skills/prospecting | finds and qualifies prospects through cold, multi-channel outreach |
| pricing-and-packaging | builder | — | cbrock84/headcount plugins/revenue/skills/pricing-and-packaging; coreyhaines31/marketingskills skills/pricing | sets price, packages and tiers with upgrade paths and paywalls |
| referral-programs | builder | — | cbrock84/headcount plugins/revenue/skills/referral-programs; alirezarezvani/claude-skills marketing-skill/skills/referral-program; coreyhaines31/marketingskills skills/referrals | designs referral and affiliate programs with incentives and fraud control |
| retention | builder | — | cbrock84/headcount plugins/revenue/skills/retention | diagnoses and reduces churn across cancellation, recovery and at-risk detection |
| revenue-operations | builder | — | cbrock84/headcount plugins/revenue/skills/revenue-operations; alirezarezvani/claude-skills business-growth/skills/revenue-operations; coreyhaines31/marketingskills skills/revops | runs lead routing, CRM hygiene and forecasting mechanics |
| sales-compensation-and-territory | builder | — | cbrock84/headcount plugins/revenue/skills/sales-compensation-and-territory | designs quotas, territories and commission plans that drive the behavior needed |
| sales-enablement | builder | — | cbrock84/headcount plugins/revenue/skills/sales-enablement; coreyhaines31/marketingskills skills/sales-enablement | builds pitch decks, battlecards, objections and demo scripts for sales |
| cold-email | builder | — | sickn33/agentic-awesome-skills marketing/cold-email; alirezarezvani/claude-skills marketing-skill/skills/cold-email; coreyhaines31/marketingskills skills/cold-email | writes cold outreach emails that get replies |
| daily-gift | builder | — | sickn33/agentic-awesome-skills productivity/daily-gift | suggests a present suited to who it is for and what is being celebrated |
| account-context | aide | — | anthropics/knowledge-work-plugins sales/skills/account-context | one account's whole picture, records, threads, documents and chatter, in a brief |
| account-plan | builder | — | anthropics/knowledge-work-plugins sales/skills/account-plan | a strategic account plan: where it stands, who matters, what to do next |
| account-research | aide | — | anthropics/knowledge-work-plugins sales/skills/account-research | a target company researched, with how well it fits who you sell to |
| call-prep | aide | — | anthropics/knowledge-work-plugins sales/skills/call-prep | the brief before a call: who is coming, what was said, what to ask |
| call-summary | scribe | — | anthropics/knowledge-work-plugins sales/skills/call-summary | a call turned into a follow-up note, an internal summary and the record's updates |
| close-plan | builder | — | anthropics/knowledge-work-plugins sales/skills/close-plan | the case for buying now, and the dated path to signature |
| create-an-asset | builder | — | anthropics/knowledge-work-plugins sales/skills/create-an-asset | a deck, one-pager or leave-behind made from the account's own material |
| daily-briefing | scribe | — | anthropics/knowledge-work-plugins sales/skills/daily-briefing | the morning rundown: the meetings, the deals closing, the replies waiting, the day's top actions |
| deal-advance-gap | reviewer | — | anthropics/knowledge-work-plugins sales/skills/deal-advance-gap | what is missing to move a deal on, and who does what by when |
| deal-review | reviewer | — | anthropics/knowledge-work-plugins sales/skills/deal-review; alirezarezvani/claude-skills commercial/skills/deal-desk | one deal's health, risks, gaps and next actions |
| deal-signals | aide | — | anthropics/knowledge-work-plugins sales/skills/deal-signals | deals gone quiet, dates slipping into view, champions changing, renewals opening |
| draft-outreach | scribe | — | anthropics/knowledge-work-plugins sales/skills/draft-outreach | an outreach message or a sequence, written in the sender's own voice |
| end-of-day | scribe | — | anthropics/knowledge-work-plugins sales/skills/end-of-day | the day's calls processed, the record brought current, tomorrow's three |
| expansion-whitespace | aide | — | anthropics/knowledge-work-plugins sales/skills/expansion-whitespace | what an account owns against what it could own, with the evidence for each play |
| handle-objection | aide | — | anthropics/knowledge-work-plugins sales/skills/handle-objection | a live objection worked through with what has worked before |
| inbox-sweep | triager | — | anthropics/knowledge-work-plugins sales/skills/inbox-sweep | unread customer mail sorted, prioritised and replied to |
| lead-triage | triager | — | anthropics/knowledge-work-plugins sales/skills/lead-triage | an inbound lead scored, ranked and given its next action |
| log-activity | scribe | — | anthropics/knowledge-work-plugins sales/skills/log-activity | a call, meeting or exchange written into the record as an activity |
| route-lead | triager | — | anthropics/knowledge-work-plugins sales/skills/route-lead | an unrouted lead given an owner, with the handoff notes drafted |
| schedule-meeting | aide | — | anthropics/knowledge-work-plugins sales/skills/schedule-meeting | a time found, the invite drafted, the meeting booked and logged |
| speed-to-lead | builder | — | anthropics/knowledge-work-plugins small-business/skills/speed-to-lead | every new enquiry answered, qualified and replied to in the owner's voice |
| stakeholder-map | aide | — | anthropics/knowledge-work-plugins sales/skills/stakeholder-map | the people in a deal mapped: their roles, influence, sentiment and the way in |
| update-opportunity | builder | — | anthropics/knowledge-work-plugins sales/skills/update-opportunity | a deal's stage, date, amount or next steps moved on, with the before and after shown |
| sales-engineer | builder | — | alirezarezvani/claude-skills business-growth/skills/sales-engineer | pre-sales work: RFP coverage gaps, feature comparisons and a proof-of-concept plan |
| support-ops | builder | — | alirezarezvani/claude-skills business-growth/skills/support-ops | support operations: SLA attainment, breaches and the agents each hour needs |
| channel-economics | reviewer | — | alirezarezvani/claude-skills commercial/skills/channel-economics | a direct-versus-partner channel review: cost to serve, return and the best mix |
| commercial-policy | builder | — | alirezarezvani/claude-skills commercial/skills/commercial-policy | discount rules, approver thresholds and the exception flow a deal works under |
| partnerships-architect | builder | — | alirezarezvani/claude-skills commercial/skills/partnerships-architect | whether to sign a partner, at which tier, with what joint plan and revenue share |
| rfp-responder | builder | — | alirezarezvani/claude-skills commercial/skills/rfp-responder | an RFP, RFI or vendor questionnaire answered: requirements, proof points and effort |

### 41-4000 Sales Representatives, Wholesale and Manufacturing

No source yet.

### 41-9000 Other Sales and Related Workers

No source yet.

## 43-0000 Office and Administrative Support Occupations

### 43-1000 Supervisors of Office and Administrative Support Workers

No source yet.

### 43-2000 Communications Equipment Operators

No source yet.

### 43-3000 Financial Clerks

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| ap-processor | scribe | — | anthropics/knowledge-work-plugins small-business/skills/ap-processor | bills read and coded out of the inbox or a photo, ready to pay |
| invoice-chase | scribe | — | anthropics/knowledge-work-plugins small-business/skills/invoice-chase | overdue-invoice reminders drafted in the tone each customer answers |
| payroll-prep | builder | — | anthropics/knowledge-work-plugins small-business/skills/payroll-prep | payroll totalled from timesheets and checked before it runs |

### 43-4000 Information and Record Clerks

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| chief-customer-officer | aide | — | cbrock84/headcount plugins/customer-experience/skills/chief-customer-officer; alirezarezvani/claude-skills c-level-advisor/chief-customer-officer-advisor/skills/chief-customer-officer-advisor | owns the customer's experience after the sale and the feedback loop into product |
| customer-onboarding-and-implementation | builder | — | cbrock84/headcount plugins/customer-experience/skills/customer-onboarding-and-implementation | takes a new customer from signature to working against an agreed definition of live |
| customer-success-management | builder | — | cbrock84/headcount plugins/customer-experience/skills/customer-success-management | runs ongoing accounts with coverage, health scores and renewal risk |
| escalation-management | builder | — | cbrock84/headcount plugins/customer-experience/skills/escalation-management; anthropics/knowledge-work-plugins customer-support/skills/customer-escalation | handles exceeded situations with severity, incident talk and recovery |
| self-service-and-knowledge | builder | — | cbrock84/headcount plugins/customer-experience/skills/self-service-and-knowledge; anthropics/knowledge-work-plugins customer-support/skills/kb-article | builds help center, in-product guidance and knowledge base |
| support-operations | builder | — | cbrock84/headcount plugins/customer-experience/skills/support-operations | designs and runs support with channels, queues, levels and honest metrics |
| voice-of-customer | builder | — | cbrock84/headcount plugins/customer-experience/skills/voice-of-customer | builds the loop from what customers say to what gets changed |
| backlink-tracking-template-generator | builder | — | sickn33/agentic-awesome-skills backlink & link-building/backlink-tracking-template-generator | makes a template for tracking backlinks and their status |
| local-seo-audit-checklist | builder | — | sickn33/agentic-awesome-skills local seo/local-seo-audit-checklist | makes a checklist for auditing local SEO |
| seo-checklist-generator | builder | — | sickn33/agentic-awesome-skills seo utility/seo-checklist-generator | makes an SEO checklist from a site's needs |
| file-organizer | builder | — | sickn33/agentic-awesome-skills productivity/file-organizer | suggests a tidier layout for a folder and hunts down duplicate files |
| project-memory-log | builder | — | sickn33/agentic-awesome-skills productivity/project-memory-log | maintains a single log and a single index for a project that runs for a long time |
| time-ledger | builder | — | sickn33/agentic-awesome-skills productivity/time-ledger | converts a person's account of their day into entries in a time record |
| inbox-manager | triager | — | anthropics/knowledge-work-plugins small-business/skills/inbox-manager; alirezarezvani/claude-skills productivity/email/skills/inbox-setup; alirezarezvani/claude-skills productivity/email/skills/inbox-triage | a full inbox cut to what actually needs the owner, with the replies drafted |
| ticket-deflector | triager | — | anthropics/knowledge-work-plugins small-business/skills/ticket-deflector | support questions answered from what the business already knows |
| draft-response | scribe | — | anthropics/knowledge-work-plugins customer-support/skills/draft-response | a customer reply fitted to the situation and to the relationship |
| ticket-triage | triager | — | anthropics/knowledge-work-plugins customer-support/skills/ticket-triage | a support ticket categorised, given its priority and sent to the team that handles it |

### 43-5000 Material Recording, Scheduling, Dispatching, and Distributing Workers

No source yet.

### 43-6000 Secretaries and Administrative Assistants

| Skill | role | status | source | what it is |
| --- | --- | --- | --- | --- |
| libreoffice/writer | builder | — | sickn33/agentic-awesome-skills document-processing/libreoffice/writer | creates word-processor documents, converts their format and runs mail merges |
| pdf-conversion-router | builder | — | sickn33/agentic-awesome-skills document-processing/pdf-conversion-router | sends a PDF down the right path to come out as Markdown, text, HTML or a document |
| meeting-notes | builder | — | sickn33/agentic-awesome-skills productivity/meeting-notes | shapes rough meeting jottings into minutes that list decisions and follow-ups |
| libreoffice/calc | builder | — | sickn33/agentic-awesome-skills spreadsheet-processing/libreoffice/calc | creates spreadsheets with formulas and handles unit or format conversions |
| meeting-minutes | builder | — | video-db/call.md | turns a meeting transcript into minutes: a summary, the points discussed and action items each with an owner |
| task-management | aide | — | anthropics/knowledge-work-plugins productivity/skills/task-management | a person's tasks kept in one shared list |
| view-pdf | scribe | — | anthropics/knowledge-work-plugins pdf-viewer/skills/view-pdf | a PDF read and marked up where it is — annotation, form fields, a signature |
| meetings | aide | — | alirezarezvani/claude-skills productivity/meetings/skills/meetings | decides whether a meeting earns its cost, then gives it an agenda and owned actions |
| meeting-analyzer | reviewer | — | alirezarezvani/claude-skills project-management/skills/meeting-analyzer | reads a meeting transcript for speaking share, filler words and what was avoided |

### 43-9000 Other Office and Administrative Support Workers

No source yet.

## 45-0000 Farming, Fishing, and Forestry Occupations

### 45-1000 Supervisors of Farming, Fishing, and Forestry Workers

No source yet.

### 45-2000 Agricultural Workers

No source yet.

### 45-3000 Fishing and Hunting Workers

No source yet.

### 45-4000 Forest, Conservation, and Logging Workers

No source yet.

## 47-0000 Construction and Extraction Occupations

### 47-1000 Supervisors of Construction and Extraction Workers

No source yet.

### 47-2000 Construction Trades Workers

No source yet.

### 47-3000 Helpers, Construction Trades

No source yet.

### 47-4000 Other Construction and Related Workers

No source yet.

### 47-5000 Extraction Workers

No source yet.

## 49-0000 Installation, Maintenance, and Repair Occupations

### 49-1000 Supervisors of Installation, Maintenance, and Repair Workers

No source yet.

### 49-2000 Electrical and Electronic Equipment Mechanics, Installers, and Repairers

No source yet.

### 49-3000 Vehicle and Mobile Equipment Mechanics, Installers, and Repairers

No source yet.

### 49-9000 Other Installation, Maintenance, and Repair Occupations

No source yet.

## 51-0000 Production Occupations

### 51-1000 Supervisors of Production Workers

No source yet.

### 51-2000 Assemblers and Fabricators

No source yet.

### 51-3000 Food Processing Workers

No source yet.

### 51-4000 Metal Workers and Plastic Workers

No source yet.

### 51-5100 Printing Workers

No source yet.

### 51-6000 Textile, Apparel, and Furnishings Workers

No source yet.

### 51-7000 Woodworkers

No source yet.

### 51-8000 Plant and System Operators

No source yet.

### 51-9000 Other Production Occupations

No source yet.

## 53-0000 Transportation and Material Moving Occupations

### 53-1000 Supervisors of Transportation and Material Moving Workers

No source yet.

### 53-2000 Air Transportation Workers

No source yet.

### 53-3000 Motor Vehicle Operators

No source yet.

### 53-4000 Rail Transportation Workers

No source yet.

### 53-5000 Water Transportation Workers

No source yet.

### 53-6000 Other Transportation Workers

No source yet.

### 53-7000 Material Moving Workers

No source yet.

## 55-0000 Military Specific Occupations

### 55-1000 Military Officer Special and Tactical Operations Leaders

No source yet.

### 55-2000 First-Line Enlisted Military Supervisors

No source yet.

### 55-3000 Military Enlisted Tactical Operations and Air/Weapons Specialists and Crew Members

No source yet.

## Counts

| | |
| --- | --- |
| families | general + 98 minor groups in 23 major groups |
| rows | 2505 (5 built, 2500 not) |
| families with a row | 28 of 99 (general; 11-1000 Top Executives; 11-2000 Advertising, Marketing, Promotions, Public Relations, and Sales Managers; 11-3000 Operations Specialties Managers; 13-1000 Business Operations Specialists; 13-2000 Financial Specialists; 15-1200 Computer Occupations; 15-2000 Mathematical Science Occupations; 17-2000 Engineers; 19-1000 Life Scientists; 19-2000 Physical Scientists; 19-3000 Social Scientists and Related Workers; 21-1000 Counselors, Social Workers, and Other Community and Social Service Specialists; 23-1000 Lawyers, Judges, and Related Workers; 23-2000 Legal Support Workers; 25-3000 Other Teachers and Instructors; 25-4000 Librarians, Curators, and Archivists; 27-1000 Art and Design Workers; 27-3000 Media and Communication Workers; 27-4000 Media and Communication Equipment Workers; 29-9000 Other Healthcare Practitioners and Technical Occupations; 33-3000 Law Enforcement Workers; 39-7000 Tour and Travel Guides; 39-9000 Other Personal Care and Service Workers; 41-3000 Sales Representatives, Services; 43-3000 Financial Clerks; 43-4000 Information and Record Clerks; 43-6000 Secretaries and Administrative Assistants) |
| sources assessed | 45 (mattpocock/skills, karpathy/autoresearch, morluto/rea, cbrock84/headcount, The-Swarm-Corporation/AutoHedge, wheresryan22/anatomy, affaan-m/ECC, browser-use/video-use, AgriciDaniel/claude-seo, TauricResearch/TradingAgents, sickn33/agentic-awesome-skills, Donchitos/Claude-Code-Game-Studios, video-db/call.md, soumatheusgomes/editonny, Tejashmakwana/Motionmaxxing, Jakeschincariol/day-trader, mukul975/Anthropic-Cybersecurity-Skills, Owl-Listener/designer-skills, anthropics/skills, anthropics/knowledge-work-plugins, pbakaus/impeccable, Leonxlnx/taste-skill, nextlevelbuilder/ui-ux-pro-max-skill, VoltAgent/awesome-design-md, AgriciDaniel/claude-blog, AgriciDaniel/claude-ads, AgriciDaniel/claude-youtube, zubair-trabzada/geo-seo-claude, alirezarezvani/claude-skills, cathrynlavery/diagram-design, coreyhaines31/marketingskills, blader/humanizer, charlie947/social-media-skills, mvanhorn/last30days-skill, wondelai/skills, heygen-com/hyperframes, abdiraimov-otabek/dashboard-design-skill, cth9191/animate, DietrichGebert/ponytail, erkamyaman/rust-anything, cloudflare/security-audit-skill, referodesign/refero_skill, nexu-io/open-design, DrCintas/quantum-safe, Asymptote-Labs/agent-beacon; 2026-12-14) |

Which rows are built, and in what order, follows his word and the
Blueprints being built; the registry only says what exists and what does not.
