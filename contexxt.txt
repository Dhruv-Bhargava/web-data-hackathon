# **NODE0**

**Product Context Document & Functional Specification**

Open Innovation · Jaipur Startup Ecosystem · AI-Powered Web Intelligence

| Attribute             | Description                                                                              |
| --------------------- | ---------------------------------------------------------------------------------------- |
| Project name          | NODE0                                                                         |
| Category              | Open Innovation                                                                          |
| Product type          | Startup Ecosystem Operating System                                                       |
| Geographic scope      | Jaipur, Rajasthan                                                                        |
| Target audience       | Founders, investors, event organisers, students, researchers and ecosystem organisations |
| Core technology       | AI agents, live web intelligence and structured data                                     |
| Mandatory integration | Scrapingdog API                                                                          |
| Development approach  | Scalable, modular and API-first                                                          |

# **1. Project overview**

NODE0 is a unified, AI-powered startup ecosystem platform designed to bridge the information and networking gaps between startups, founders, investors, event organisers, educational institutions, students and researchers.

The platform aggregates publicly available information from multiple web sources using the Scrapingdog API, transforms it into structured and verifiable intelligence, and enables users to discover, analyse, compare, save and connect with relevant ecosystem participants.

Unlike conventional startup directories, NODE0 combines three fundamental capabilities:

**Discovery & Data**

Discover startups, founders, investors, events, alumni and organisations through continuously enriched web data.

**Research & Intelligence**

Analyse companies, compare startups, verify information and conduct AI-assisted research.

**Networking & Action**

Discover relevant people, send invitations, organise research projects and establish professional connections.

The long-term vision is to establish a single digital platform through which participants can discover, understand and interact with their local startup ecosystem.

# **2. Problems identified through research**

The following six problems form the foundation of the product, based on the research conducted by the team.

| ID  | Stakeholder                         | Problem                                                                                                    |
| --- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| P01 | Hackathon and event organisers      | Difficulty discovering and connecting with relevant judges, mentors, speakers and founders.                |
| P02 | Startups and founders               | Difficulty identifying potential investors, business partners and collaborators.                           |
| P03 | Students and young professionals    | Limited access to information about startup events, seminars, networking opportunities and college alumni. |
| P04 | Researchers and analysts            | Lack of a unified tool for analysing company developments, growth indicators and startup ecosystem trends. |
| P05 | Ecosystem participants              | Difficulty finding reliable, publicly available professional contact information for founders.             |
| P06 | Investors, researchers and founders | Difficulty discovering newly established and emerging startups due to fragmented and outdated information. |

## **2.1 Root causes**

These problems share several underlying causes:

- Information is distributed across disconnected websites and platforms.
- Existing directories may contain outdated or incomplete information.
- Professional networking platforms do not necessarily offer ecosystem-specific discovery.
- Research and contact discovery require significant manual effort.
- Duplicate and inconsistent records reduce data reliability.
- There is no unified workflow for discovering, analysing, shortlisting and acting upon information.

# **3. Proposed solution**

NODE0 will provide a centralised, searchable and continuously enriched ecosystem knowledge base, combined with AI-assisted discovery, research tools and professional networking workflows.

## **3.1 Problem-to-solution mapping**

Every major feature must address at least one of the identified problems.

| Problem                              | Proposed solution                                                                    | Expected outcome                                                  |
| ------------------------------------ | ------------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| P01 — Finding judges and founders    | Advanced filters, AI research, event invitations, project shortlists                 | Faster identification and outreach to suitable event participants |
| P02 — Finding investors and partners | Investor discovery, startup comparison, AI matchmaking                               | More relevant investment and collaboration opportunities          |
| P03 — Events and alumni discovery    | Event discovery, alumni directory, institutional filters, bookmarks                  | Improved access to entrepreneurship and networking opportunities  |
| P04 — Company analysis               | Growth indicators, company timelines, comparisons, research projects and CSV exports | Reduced manual research and better-informed analysis              |
| P05 — Contact discovery              | Public professional contacts, source evidence, verification and claimed profiles     | More reliable and transparent contact information                 |
| P06 — Discovering new startups       | Live Scrapingdog discovery, scheduled enrichment, duplicate detection                | A continuously expanding startup knowledge base                   |

Two supporting features have been added to your original solution list: **an alumni discovery module and a company activity timeline**. These directly address P03 and P04, which would otherwise remain only partially solved.

# **4. Target users and their objectives**

The platform will support multiple user categories through a shared account system.

| User            | Primary objective                            | Core features                                        |
| --------------- | -------------------------------------------- | ---------------------------------------------------- |
| Event organiser | Find and invite judges, founders and mentors | Advanced discovery, research projects, invitations   |
| Founder         | Find investors, partners and opportunities   | Investor discovery, networking, profile claiming     |
| Investor        | Discover relevant and emerging startups      | Startup discovery, comparison, activity monitoring   |
| Student         | Find events, alumni and mentors              | Event discovery, alumni search, bookmarks            |
| Researcher      | Study companies and ecosystem trends         | Analytics, AI research, comparisons, exports         |
| Organisation    | Manage ecosystem presence and collaborations | Organisation profiles, events, invitations           |
| Administrator   | Maintain platform integrity                  | Verification, deduplication, profile claim approvals |

A registered user may have multiple roles. For example, a founder could also be an event organiser or college alumnus.

# **5. Functional feature specification**

## **F01. Advanced search and filtering**

The platform will provide a unified search interface for discovering startups, people, investors, events and organisations.

Users should be able to switch between entity categories without repeating their search.

Interactive feature concept

## **Ecosystem Discovery**

PeopleStartupsInvestorsEventsOrganisations

**Available filters**

Industry

Founding year

Business model

Company stage

Location

Recent activity

0 filter categories selected. This is a navigation concept, not a connected search engine.

Search should support exact keywords, structured filters and semantic queries.

**Example:** An organiser searching for technical judges can filter people by AI expertise, founder designation, Jaipur location and documented event experience.

**Problems solved:** P01, P02, P03, P05, P06.

## **F02. Duplicate entry detection**

All newly discovered or imported information will pass through an entity resolution pipeline before being published.

Duplicate detection will consider:

- Normalised company and person names.
- Canonical company website domains.
- Public professional profile URLs.
- Organisation affiliations.
- Company registration identifiers, when publicly available.
- Fuzzy text matching and semantic similarity.

\#chatgpt-mermaid-\_r_2qv\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;fill:rgb(205, 214, 244);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_2qv\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2qv\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2qv\_ .error-icon{fill:rgba(205, 214, 244, 0.03);}#chatgpt-mermaid-\_r_2qv\_ .error-text{fill:rgb(205, 214, 244);stroke:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2qv\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_2qv\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_2qv\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_2qv\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_2qv\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_2qv\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_2qv\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2qv\_ .marker.cross{stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2qv\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;}#chatgpt-mermaid-\_r_2qv\_ p{margin:0;}#chatgpt-mermaid-\_r_2qv\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2qv\_ .cluster-label text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2qv\_ .cluster-label span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2qv\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_2qv\_ .label text,#chatgpt-mermaid-\_r_2qv\_ span{fill:rgb(205, 214, 244);color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2qv\_ .node rect,#chatgpt-mermaid-\_r_2qv\_ .node circle,#chatgpt-mermaid-\_r_2qv\_ .node ellipse,#chatgpt-mermaid-\_r_2qv\_ .node polygon,#chatgpt-mermaid-\_r_2qv\_ .node path{fill:rgb(50, 41, 61);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2qv\_ .rough-node .label text,#chatgpt-mermaid-\_r_2qv\_ .node .label text,#chatgpt-mermaid-\_r_2qv\_ .image-shape .label,#chatgpt-mermaid-\_r_2qv\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_2qv\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_2qv\_ .rough-node .label,#chatgpt-mermaid-\_r_2qv\_ .node .label,#chatgpt-mermaid-\_r_2qv\_ .image-shape .label,#chatgpt-mermaid-\_r_2qv\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_2qv\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_2qv\_ .root .anchor path{fill:rgba(205, 214, 244, 0.498)!important;stroke-width:0;stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2qv\_ .arrowheadPath{fill:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2qv\_ .edgePath .path{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;}#chatgpt-mermaid-\_r_2qv\_ .flowchart-link{stroke:rgba(205, 214, 244, 0.498);fill:none;}#chatgpt-mermaid-\_r_2qv\_ .edgeLabel{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2qv\_ .edgeLabel p{background-color:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2qv\_ .edgeLabel rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2qv\_ .labelBkg{background-color:rgba(30, 30, 46, 0.5);}#chatgpt-mermaid-\_r_2qv\_ .cluster rect{fill:rgba(205, 214, 244, 0.03);stroke:rgba(205, 214, 244, 0.084);stroke-width:1px;}#chatgpt-mermaid-\_r_2qv\_ .cluster text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2qv\_ .cluster span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2qv\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:12px;background:rgba(205, 214, 244, 0.03);border:1px solid rgba(205, 214, 244, 0.084);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_2qv\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2qv\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_2qv\_ .icon-shape,#chatgpt-mermaid-\_r_2qv\_ .image-shape{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2qv\_ .icon-shape p,#chatgpt-mermaid-\_r_2qv\_ .image-shape p{background-color:rgb(30, 30, 46);padding:2px;}#chatgpt-mermaid-\_r_2qv\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_2qv\_ .image-shape .label rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2qv\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_2qv\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_2qv\_ .node .neo-node{stroke:rgb(108, 163, 252);}#chatgpt-mermaid-\_r_2qv\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_2qv\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_2qv\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_2qv\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2qv\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_2qv\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_2qv\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_2qv\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2qv\_ [data-look="neo"].node .neo-line path{stroke:rgb(108, 163, 252);filter:none;}#chatgpt-mermaid-\_r_2qv\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_2qv\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2qv\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_2qv\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_2qv\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2qv\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_2qv\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2qv\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2qv\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2qv\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_2qv\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_2qv\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2qv\_ .node rect,#chatgpt-mermaid-\_r_2qv\_ .node circle,#chatgpt-mermaid-\_r_2qv\_ .node ellipse,#chatgpt-mermaid-\_r_2qv\_ .node polygon,#chatgpt-mermaid-\_r_2qv\_ .node path{fill:rgb(50, 41, 61);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_2qv\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_2qv\_ .mermaid-decision .label-container{fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-dasharray:2px,2px;}#chatgpt-mermaid-\_r_2qv\_ .edgePaths .flowchart-link{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_2qv\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2qv\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;}New RecordNormalise FieldsSearch Existing RecordsPotential Duplicate?Create Candidate RecordStrong Identity Match?Merge Evidence and UpdateAdmin ReviewMerge or Retain SeparatelyNoYesYesUncertain

The system must not merge two founders solely because they have the same name.

**Problems solved:** P04, P05, P06.

## **F03. Source verification and evidence**

Important information displayed on the platform should include supporting evidence.

This applies to company details, founder affiliations, contact information, funding announcements, alumni relationships and event participation.

Illustrative record

**Example Founder**

Co-Founder · Example Technologies

Source checked

Professional email

**hello\@example.com**

**Supporting evidence**

Official company contact page

example.com/contact · Illustrative source

Source checking establishes provenance, not a guarantee that the email is still active.

### **Verification states**

| Status          | Meaning                                                     |
| --------------- | ----------------------------------------------------------- |
| Unverified      | Information discovered but not yet checked                  |
| Source checked  | Information supported by an identifiable source             |
| Cross-verified  | Information supported by independent corroborating evidence |
| Owner-confirmed | Information confirmed by the verified profile owner         |
| Disputed        | Conflicting or potentially inaccurate information           |
| Stale           | Information requires a freshness review                     |

Only publicly published professional contact channels or explicitly shared contact information should be displayed. The system must not invent email addresses or expose private contact details.

**Problems solved:** P01, P04, P05.

## **F04. Founder profile claiming**

Founders whose profiles have been discovered through live research or existing data should be able to claim ownership.

### **Profile claiming flow**

\#chatgpt-mermaid-\_r_2r8\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;fill:rgb(205, 214, 244);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_2r8\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2r8\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2r8\_ .error-icon{fill:rgba(205, 214, 244, 0.03);}#chatgpt-mermaid-\_r_2r8\_ .error-text{fill:rgb(205, 214, 244);stroke:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2r8\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_2r8\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_2r8\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_2r8\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_2r8\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_2r8\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_2r8\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2r8\_ .marker.cross{stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2r8\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;}#chatgpt-mermaid-\_r_2r8\_ p{margin:0;}#chatgpt-mermaid-\_r_2r8\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2r8\_ .cluster-label text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2r8\_ .cluster-label span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2r8\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_2r8\_ .label text,#chatgpt-mermaid-\_r_2r8\_ span{fill:rgb(205, 214, 244);color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2r8\_ .node rect,#chatgpt-mermaid-\_r_2r8\_ .node circle,#chatgpt-mermaid-\_r_2r8\_ .node ellipse,#chatgpt-mermaid-\_r_2r8\_ .node polygon,#chatgpt-mermaid-\_r_2r8\_ .node path{fill:rgb(50, 41, 61);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2r8\_ .rough-node .label text,#chatgpt-mermaid-\_r_2r8\_ .node .label text,#chatgpt-mermaid-\_r_2r8\_ .image-shape .label,#chatgpt-mermaid-\_r_2r8\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_2r8\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_2r8\_ .rough-node .label,#chatgpt-mermaid-\_r_2r8\_ .node .label,#chatgpt-mermaid-\_r_2r8\_ .image-shape .label,#chatgpt-mermaid-\_r_2r8\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_2r8\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_2r8\_ .root .anchor path{fill:rgba(205, 214, 244, 0.498)!important;stroke-width:0;stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2r8\_ .arrowheadPath{fill:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2r8\_ .edgePath .path{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;}#chatgpt-mermaid-\_r_2r8\_ .flowchart-link{stroke:rgba(205, 214, 244, 0.498);fill:none;}#chatgpt-mermaid-\_r_2r8\_ .edgeLabel{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2r8\_ .edgeLabel p{background-color:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2r8\_ .edgeLabel rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2r8\_ .labelBkg{background-color:rgba(30, 30, 46, 0.5);}#chatgpt-mermaid-\_r_2r8\_ .cluster rect{fill:rgba(205, 214, 244, 0.03);stroke:rgba(205, 214, 244, 0.084);stroke-width:1px;}#chatgpt-mermaid-\_r_2r8\_ .cluster text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2r8\_ .cluster span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2r8\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:12px;background:rgba(205, 214, 244, 0.03);border:1px solid rgba(205, 214, 244, 0.084);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_2r8\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2r8\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_2r8\_ .icon-shape,#chatgpt-mermaid-\_r_2r8\_ .image-shape{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2r8\_ .icon-shape p,#chatgpt-mermaid-\_r_2r8\_ .image-shape p{background-color:rgb(30, 30, 46);padding:2px;}#chatgpt-mermaid-\_r_2r8\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_2r8\_ .image-shape .label rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2r8\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_2r8\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_2r8\_ .node .neo-node{stroke:rgb(108, 163, 252);}#chatgpt-mermaid-\_r_2r8\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_2r8\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_2r8\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_2r8\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2r8\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_2r8\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_2r8\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_2r8\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2r8\_ [data-look="neo"].node .neo-line path{stroke:rgb(108, 163, 252);filter:none;}#chatgpt-mermaid-\_r_2r8\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_2r8\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2r8\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_2r8\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_2r8\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2r8\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_2r8\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2r8\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2r8\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2r8\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_2r8\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_2r8\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2r8\_ .node rect,#chatgpt-mermaid-\_r_2r8\_ .node circle,#chatgpt-mermaid-\_r_2r8\_ .node ellipse,#chatgpt-mermaid-\_r_2r8\_ .node polygon,#chatgpt-mermaid-\_r_2r8\_ .node path{fill:rgb(50, 41, 61);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_2r8\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_2r8\_ .mermaid-decision .label-container{fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-dasharray:2px,2px;}#chatgpt-mermaid-\_r_2r8\_ .edgePaths .flowchart-link{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_2r8\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2r8\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;}Founder Logs InSearch Own ProfileSelect Claim ProfileSubmit Verification EvidenceAdmin ReviewApproved?Assign Profile OwnershipProvide Rejection ReasonResubmit EvidenceManage ProfileUpdate Information andVisibilityYesNo

Verification methods may include official company email verification, proof of website ownership or suitable documentation reviewed by an administrator.

Once approved, founders can update their biography, company details, professional interests, availability and contact visibility.

Existing third-party evidence should remain available for auditing rather than being silently overwritten.

**Problems solved:** P02, P05.

## **F05. Research projects and CSV exports**

This should be one of the central workflows of NODE0.

Instead of merely browsing profiles, users can create dedicated research projects, collect relevant information and export structured results.

### **Example projects**

- AI Hackathon Judges Shortlist.
- Potential Investors for Our Startup.
- Jaipur FinTech Ecosystem Research.
- College Alumni Outreach.
- Emerging Startups in Jaipur.
- Potential Business Partners.

**AI Hackathon Judges**

Research workspace · Example data

Project

**Collected profiles**

3 selected

**Example Founder A**

CTO · Example AI Startup

**Example Founder B**

Founder · Example Robotics

**Example Mentor C**

Technical Mentor · Example Incubator

**Example Founder D**

CEO · Example SaaS

**Export columns**

Name

Organisation

Designation

Professional contact

Source URL

Verification status

&#x20;Copy sample CSVInteractive demonstration using fictional records. The actual application will support downloadable CSV files.

### **Research workflow**

\#chatgpt-mermaid-\_r_2s5\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;fill:rgb(205, 214, 244);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_2s5\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2s5\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2s5\_ .error-icon{fill:rgba(205, 214, 244, 0.03);}#chatgpt-mermaid-\_r_2s5\_ .error-text{fill:rgb(205, 214, 244);stroke:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2s5\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_2s5\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_2s5\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_2s5\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_2s5\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_2s5\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_2s5\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2s5\_ .marker.cross{stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2s5\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;}#chatgpt-mermaid-\_r_2s5\_ p{margin:0;}#chatgpt-mermaid-\_r_2s5\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2s5\_ .cluster-label text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2s5\_ .cluster-label span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2s5\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_2s5\_ .label text,#chatgpt-mermaid-\_r_2s5\_ span{fill:rgb(205, 214, 244);color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2s5\_ .node rect,#chatgpt-mermaid-\_r_2s5\_ .node circle,#chatgpt-mermaid-\_r_2s5\_ .node ellipse,#chatgpt-mermaid-\_r_2s5\_ .node polygon,#chatgpt-mermaid-\_r_2s5\_ .node path{fill:rgb(50, 41, 61);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2s5\_ .rough-node .label text,#chatgpt-mermaid-\_r_2s5\_ .node .label text,#chatgpt-mermaid-\_r_2s5\_ .image-shape .label,#chatgpt-mermaid-\_r_2s5\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_2s5\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_2s5\_ .rough-node .label,#chatgpt-mermaid-\_r_2s5\_ .node .label,#chatgpt-mermaid-\_r_2s5\_ .image-shape .label,#chatgpt-mermaid-\_r_2s5\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_2s5\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_2s5\_ .root .anchor path{fill:rgba(205, 214, 244, 0.498)!important;stroke-width:0;stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2s5\_ .arrowheadPath{fill:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2s5\_ .edgePath .path{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;}#chatgpt-mermaid-\_r_2s5\_ .flowchart-link{stroke:rgba(205, 214, 244, 0.498);fill:none;}#chatgpt-mermaid-\_r_2s5\_ .edgeLabel{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2s5\_ .edgeLabel p{background-color:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2s5\_ .edgeLabel rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2s5\_ .labelBkg{background-color:rgba(30, 30, 46, 0.5);}#chatgpt-mermaid-\_r_2s5\_ .cluster rect{fill:rgba(205, 214, 244, 0.03);stroke:rgba(205, 214, 244, 0.084);stroke-width:1px;}#chatgpt-mermaid-\_r_2s5\_ .cluster text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2s5\_ .cluster span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2s5\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:12px;background:rgba(205, 214, 244, 0.03);border:1px solid rgba(205, 214, 244, 0.084);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_2s5\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2s5\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_2s5\_ .icon-shape,#chatgpt-mermaid-\_r_2s5\_ .image-shape{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2s5\_ .icon-shape p,#chatgpt-mermaid-\_r_2s5\_ .image-shape p{background-color:rgb(30, 30, 46);padding:2px;}#chatgpt-mermaid-\_r_2s5\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_2s5\_ .image-shape .label rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2s5\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_2s5\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_2s5\_ .node .neo-node{stroke:rgb(108, 163, 252);}#chatgpt-mermaid-\_r_2s5\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_2s5\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_2s5\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_2s5\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2s5\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_2s5\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_2s5\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_2s5\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2s5\_ [data-look="neo"].node .neo-line path{stroke:rgb(108, 163, 252);filter:none;}#chatgpt-mermaid-\_r_2s5\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_2s5\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2s5\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_2s5\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_2s5\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2s5\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_2s5\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2s5\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2s5\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2s5\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_2s5\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_2s5\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2s5\_ .node rect,#chatgpt-mermaid-\_r_2s5\_ .node circle,#chatgpt-mermaid-\_r_2s5\_ .node ellipse,#chatgpt-mermaid-\_r_2s5\_ .node polygon,#chatgpt-mermaid-\_r_2s5\_ .node path{fill:rgb(50, 41, 61);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_2s5\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_2s5\_ .mermaid-decision .label-container{fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-dasharray:2px,2px;}#chatgpt-mermaid-\_r_2s5\_ .edgePaths .flowchart-link{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_2s5\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2s5\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;}Create ProjectDiscover ProfilesSelect RecordsAdd to ProjectReview and AnnotateSelect Export ColumnsDownload CSV

Each project should support private notes, selected entities, custom tags, research objectives and export history.

CSV exports must respect contact visibility permissions and protect against spreadsheet formula injection.

**Problems solved:** P01, P02, P03, P04, P05, P06.

## **F06. Event invitation system**

Event organisers should be able to create events and invite relevant ecosystem participants.

### **Event organiser functionality**

- Create an event with its theme, date, venue and description.
- Define requirements for judges, mentors and speakers.
- Discover relevant professionals.
- Create participant shortlists.
- Generate personalised invitation drafts.
- Send invitations through permitted communication channels.
- Track invitation acceptance, rejection and pending responses.

\#chatgpt-mermaid-\_r_2s6\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;fill:rgb(205, 214, 244);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_2s6\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2s6\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2s6\_ .error-icon{fill:rgba(205, 214, 244, 0.03);}#chatgpt-mermaid-\_r_2s6\_ .error-text{fill:rgb(205, 214, 244);stroke:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2s6\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_2s6\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_2s6\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_2s6\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_2s6\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_2s6\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_2s6\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2s6\_ .marker.cross{stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2s6\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;}#chatgpt-mermaid-\_r_2s6\_ p{margin:0;}#chatgpt-mermaid-\_r_2s6\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2s6\_ .cluster-label text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2s6\_ .cluster-label span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2s6\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_2s6\_ .label text,#chatgpt-mermaid-\_r_2s6\_ span{fill:rgb(205, 214, 244);color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2s6\_ .node rect,#chatgpt-mermaid-\_r_2s6\_ .node circle,#chatgpt-mermaid-\_r_2s6\_ .node ellipse,#chatgpt-mermaid-\_r_2s6\_ .node polygon,#chatgpt-mermaid-\_r_2s6\_ .node path{fill:rgb(50, 41, 61);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2s6\_ .rough-node .label text,#chatgpt-mermaid-\_r_2s6\_ .node .label text,#chatgpt-mermaid-\_r_2s6\_ .image-shape .label,#chatgpt-mermaid-\_r_2s6\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_2s6\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_2s6\_ .rough-node .label,#chatgpt-mermaid-\_r_2s6\_ .node .label,#chatgpt-mermaid-\_r_2s6\_ .image-shape .label,#chatgpt-mermaid-\_r_2s6\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_2s6\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_2s6\_ .root .anchor path{fill:rgba(205, 214, 244, 0.498)!important;stroke-width:0;stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2s6\_ .arrowheadPath{fill:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2s6\_ .edgePath .path{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;}#chatgpt-mermaid-\_r_2s6\_ .flowchart-link{stroke:rgba(205, 214, 244, 0.498);fill:none;}#chatgpt-mermaid-\_r_2s6\_ .edgeLabel{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2s6\_ .edgeLabel p{background-color:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2s6\_ .edgeLabel rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2s6\_ .labelBkg{background-color:rgba(30, 30, 46, 0.5);}#chatgpt-mermaid-\_r_2s6\_ .cluster rect{fill:rgba(205, 214, 244, 0.03);stroke:rgba(205, 214, 244, 0.084);stroke-width:1px;}#chatgpt-mermaid-\_r_2s6\_ .cluster text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2s6\_ .cluster span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2s6\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:12px;background:rgba(205, 214, 244, 0.03);border:1px solid rgba(205, 214, 244, 0.084);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_2s6\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2s6\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_2s6\_ .icon-shape,#chatgpt-mermaid-\_r_2s6\_ .image-shape{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2s6\_ .icon-shape p,#chatgpt-mermaid-\_r_2s6\_ .image-shape p{background-color:rgb(30, 30, 46);padding:2px;}#chatgpt-mermaid-\_r_2s6\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_2s6\_ .image-shape .label rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2s6\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_2s6\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_2s6\_ .node .neo-node{stroke:rgb(108, 163, 252);}#chatgpt-mermaid-\_r_2s6\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_2s6\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_2s6\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_2s6\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2s6\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_2s6\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_2s6\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_2s6\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2s6\_ [data-look="neo"].node .neo-line path{stroke:rgb(108, 163, 252);filter:none;}#chatgpt-mermaid-\_r_2s6\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_2s6\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2s6\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_2s6\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_2s6\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2s6\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_2s6\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2s6\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2s6\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2s6\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_2s6\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_2s6\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2s6\_ .node rect,#chatgpt-mermaid-\_r_2s6\_ .node circle,#chatgpt-mermaid-\_r_2s6\_ .node ellipse,#chatgpt-mermaid-\_r_2s6\_ .node polygon,#chatgpt-mermaid-\_r_2s6\_ .node path{fill:rgb(50, 41, 61);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_2s6\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_2s6\_ .mermaid-decision .label-container{fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-dasharray:2px,2px;}#chatgpt-mermaid-\_r_2s6\_ .edgePaths .flowchart-link{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_2s6\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2s6\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;}Create EventDefine RequirementsDiscover Relevant PeopleBuild ShortlistDraft InvitationsOrganiser ApprovesSend InvitationsTrack ResponsesConfirmed Participants

### **Invitation lifecycle**

**Draft**

Not sent

**Sent**

Awaiting response

**Accepted**

Participation confirmed

**Declined**

Invitation rejected

**Expired**

Response window ended

The AI may generate invitations, but users must approve them before they are sent. Rate limits and recipient communication preferences should be enforced.

**Problems solved:** P01, P03.

## **F07. Investor and business partner discovery**

Founders should be able to discover investors and businesses relevant to their objectives.

The investor discovery engine will consider publicly stated investment preferences, including:

- Investment sectors.
- Preferred startup stage.
- Geographic focus.
- Publicly documented portfolio companies.
- Investor type.
- Public professional contact channels.

The business partner discovery feature will consider complementary products, sectors, technologies and stated collaboration interests.

Each recommendation should explain why the entity was selected.

For example, a SaaS startup seeking investment could discover investors with publicly documented interests in enterprise software and early-stage companies.

Investor recommendations represent relevance, not a guarantee of funding or willingness to invest.

**Problems solved:** P02.

## **F08. Startup comparison and growth intelligence**

Users should be able to select multiple companies and compare them side by side.

Illustrative startup comparison

|                  | **Startup A**  | **Startup B**  |
| ---------------- | -------------- | -------------- |
| Industry         | AI / SaaS      | AI / FinTech   |
| Founded          | 2023           | 2024           |
| Business model   | B2B            | B2B2C          |
| Public funding   | Not disclosed  | Seed announced |
| Recent activity  | Product launch | Hiring         |
| Source freshness | Recent         | Needs refresh  |

Fictional companies and example attributes.

### **Growth intelligence**

The system will collect public company activity signals and present them on a chronological timeline.

**Company activity timeline**

Illustrative example

1. **February 2025**

   Company founded.
2. **June 2025**

   First product announcement.
3. **December 2025**

   Public funding announcement.
4. **March 2026**

   Engineering job listings detected.
5. **October 2026**

   New business partnership announced.

Growth indicators may include funding announcements, product releases, hiring activity, partnerships, expansion announcements and publicly disclosed financial metrics.

The system should not invent revenue, profit or growth percentages for private companies. Public activity signals must be distinguished from verified financial performance.

**Problems solved:** P02, P04, P06.

## **F09. Bookmarks and saved entities**

Users should be able to bookmark startups, founders, investors, events, organisations and ecosystem collections.

There should be a clear distinction between:

| Bookmarks                | Research projects                      |
| ------------------------ | -------------------------------------- |
| Personal saved items     | Purpose-driven research workspace      |
| Quick access             | Structured collection and shortlisting |
| General interest         | Specific research objectives           |
| Lightweight organisation | Notes, tags and CSV exports            |

A user should be able to move bookmarked entities into research projects.

**Problems solved:** All six problems through improved organisation and information retrieval.

## **F10. AI research and discovery agent**

The AI agent should act as an intelligent interface to the ecosystem.

It must support natural language queries such as:

> Find five Jaipur-based founders with AI expertise who would be relevant judges for a college hackathon.

> Discover startups founded within the last two years that are working in sustainable technology.

> Find alumni of my college who are currently startup founders.

> Find potential early-stage investors for a B2B SaaS startup.

### **Agent capabilities**

- Search existing structured records.
- Interpret natural language requirements.
- Perform live web research using Scrapingdog.
- Discover previously unknown ecosystem participants.
- Analyse and compare entities.
- Produce explainable recommendations.
- Return source-backed results.
- Add selected results to research projects.
- Prepare invitation drafts.

\#chatgpt-mermaid-\_r_2sf\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;fill:rgb(205, 214, 244);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_2sf\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2sf\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2sf\_ .error-icon{fill:rgba(205, 214, 244, 0.03);}#chatgpt-mermaid-\_r_2sf\_ .error-text{fill:rgb(205, 214, 244);stroke:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2sf\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_2sf\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_2sf\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_2sf\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_2sf\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_2sf\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_2sf\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2sf\_ .marker.cross{stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2sf\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;}#chatgpt-mermaid-\_r_2sf\_ p{margin:0;}#chatgpt-mermaid-\_r_2sf\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2sf\_ .cluster-label text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2sf\_ .cluster-label span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2sf\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_2sf\_ .label text,#chatgpt-mermaid-\_r_2sf\_ span{fill:rgb(205, 214, 244);color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2sf\_ .node rect,#chatgpt-mermaid-\_r_2sf\_ .node circle,#chatgpt-mermaid-\_r_2sf\_ .node ellipse,#chatgpt-mermaid-\_r_2sf\_ .node polygon,#chatgpt-mermaid-\_r_2sf\_ .node path{fill:rgb(50, 41, 61);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2sf\_ .rough-node .label text,#chatgpt-mermaid-\_r_2sf\_ .node .label text,#chatgpt-mermaid-\_r_2sf\_ .image-shape .label,#chatgpt-mermaid-\_r_2sf\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_2sf\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_2sf\_ .rough-node .label,#chatgpt-mermaid-\_r_2sf\_ .node .label,#chatgpt-mermaid-\_r_2sf\_ .image-shape .label,#chatgpt-mermaid-\_r_2sf\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_2sf\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_2sf\_ .root .anchor path{fill:rgba(205, 214, 244, 0.498)!important;stroke-width:0;stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2sf\_ .arrowheadPath{fill:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2sf\_ .edgePath .path{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;}#chatgpt-mermaid-\_r_2sf\_ .flowchart-link{stroke:rgba(205, 214, 244, 0.498);fill:none;}#chatgpt-mermaid-\_r_2sf\_ .edgeLabel{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2sf\_ .edgeLabel p{background-color:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2sf\_ .edgeLabel rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2sf\_ .labelBkg{background-color:rgba(30, 30, 46, 0.5);}#chatgpt-mermaid-\_r_2sf\_ .cluster rect{fill:rgba(205, 214, 244, 0.03);stroke:rgba(205, 214, 244, 0.084);stroke-width:1px;}#chatgpt-mermaid-\_r_2sf\_ .cluster text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2sf\_ .cluster span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2sf\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:12px;background:rgba(205, 214, 244, 0.03);border:1px solid rgba(205, 214, 244, 0.084);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_2sf\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2sf\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_2sf\_ .icon-shape,#chatgpt-mermaid-\_r_2sf\_ .image-shape{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2sf\_ .icon-shape p,#chatgpt-mermaid-\_r_2sf\_ .image-shape p{background-color:rgb(30, 30, 46);padding:2px;}#chatgpt-mermaid-\_r_2sf\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_2sf\_ .image-shape .label rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2sf\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_2sf\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_2sf\_ .node .neo-node{stroke:rgb(108, 163, 252);}#chatgpt-mermaid-\_r_2sf\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_2sf\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_2sf\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_2sf\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2sf\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_2sf\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_2sf\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_2sf\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2sf\_ [data-look="neo"].node .neo-line path{stroke:rgb(108, 163, 252);filter:none;}#chatgpt-mermaid-\_r_2sf\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_2sf\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2sf\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_2sf\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_2sf\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2sf\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_2sf\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2sf\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2sf\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2sf\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_2sf\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_2sf\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2sf\_ .node rect,#chatgpt-mermaid-\_r_2sf\_ .node circle,#chatgpt-mermaid-\_r_2sf\_ .node ellipse,#chatgpt-mermaid-\_r_2sf\_ .node polygon,#chatgpt-mermaid-\_r_2sf\_ .node path{fill:rgb(50, 41, 61);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_2sf\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_2sf\_ .mermaid-decision .label-container{fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-dasharray:2px,2px;}#chatgpt-mermaid-\_r_2sf\_ .edgePaths .flowchart-link{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_2sf\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2sf\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;}User Research QueryAI Query PlannerSearch Existing DatabaseSufficient Fresh Data?Analyse Existing ResultsScrapingdog Live SearchExtract Public InformationVerify Sources and ResolveEntitiesRank Relevant ResultsReturn Results with EvidenceUser Selects Relevant ResultsSave to ProjectCompareDraft InvitationYesNo

The agent should function through controlled backend tools rather than unrestricted database access.

**Problems solved:** P01, P02, P03, P04, P05, P06.

## **F11. Event and alumni discovery**

This module specifically addresses students and young professionals.

Users can discover upcoming hackathons, seminars, startup competitions, entrepreneurship programmes, networking sessions and college alumni.

Alumni discovery should support educational institution, graduation year where available, current organisation, industry and professional role.

Alumni relationships must be supported by public evidence or user-confirmed information.

Students should be able to bookmark events, follow relevant institutions and request introductions to alumni who are available for networking.

**Problems solved:** P03.

# **6. Application navigation and information architecture**

The application should follow a discovery-first architecture. Users should not have to navigate through several dashboards before accessing the information they need.

The platform will have three access environments:

1. Public exploration environment.
2. Authenticated user workspace.
3. Administrative management environment.

## **6.1 Application layout**

**NODE0**

WORKSPACE

Overview

Discover

AI Research

Projects

Bookmarks

ECOSYSTEM

Events

Analytics

Connections

Invitations

Settings

## **Discover Jaipur**

Explore your startup ecosystem.

Search anything...

Startups

People

Investors

Alumni

**Emerging startups**

Discover newly listed companies

**Upcoming events**

Explore networking opportunities

**Ask AI**

Find relevant people and companies

Proposed desktop navigation wireframe.

## **6.2 Main navigation modules**

| Navigation item | Purpose                                          |
| --------------- | ------------------------------------------------ |
| Overview        | Personalised dashboard and recent activity       |
| Discover        | Unified ecosystem search and advanced filtering  |
| AI Research     | Natural language research and live web discovery |
| Projects        | Research workspaces, shortlists and exports      |
| Bookmarks       | Saved people, startups and organisations         |
| Events          | Event discovery, creation and management         |
| Analytics       | Company comparison and ecosystem intelligence    |
| Connections     | Professional introduction requests               |
| Invitations     | Sent and received event invitations              |
| Settings        | Account, preferences and privacy                 |

The Discover module will contain subcategories for startups, founders, investors, mentors, alumni and ecosystem organisations.

This prevents the sidebar from becoming an enormous catalogue of every database entity.

## **6.3 Application routes**

```
/
├── /login
├── /register
├── /onboarding
│
├── /dashboard
├── /discover
│   ├── /startups
│   ├── /people
│   ├── /investors
│   ├── /alumni
│   └── /organisations
│
├── /startups/[slug]
├── /people/[slug]
├── /investors/[slug]
├── /organisations/[slug]
│
├── /research
│   └── /[session-id]
│
├── /projects
│   ├── /new
│   └── /[project-id]
│
├── /bookmarks
├── /compare
├── /analytics
│
├── /events
│   ├── /new
│   └── /[event-id]
│
├── /connections
├── /invitations
├── /notifications
│
├── /settings
│   ├── /profile
│   ├── /privacy
│   └── /preferences
│
└── /admin
    ├── /verification
    ├── /claims
    ├── /duplicates
    ├── /imports
    ├── /research-jobs
    └── /users
```

# **7. Authentication, onboarding and login flow**

Users should be able to explore public ecosystem information without being forced to create an account.

Authentication becomes necessary when users want to save information, create research projects, initiate resource-intensive AI research, claim profiles or interact with other users.

## **7.1 Login and registration flow**

\#chatgpt-mermaid-\_r_2th\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;fill:rgb(205, 214, 244);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_2th\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2th\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2th\_ .error-icon{fill:rgba(205, 214, 244, 0.03);}#chatgpt-mermaid-\_r_2th\_ .error-text{fill:rgb(205, 214, 244);stroke:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2th\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_2th\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_2th\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_2th\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_2th\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_2th\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_2th\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2th\_ .marker.cross{stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2th\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;}#chatgpt-mermaid-\_r_2th\_ p{margin:0;}#chatgpt-mermaid-\_r_2th\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2th\_ .cluster-label text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2th\_ .cluster-label span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2th\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_2th\_ .label text,#chatgpt-mermaid-\_r_2th\_ span{fill:rgb(205, 214, 244);color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2th\_ .node rect,#chatgpt-mermaid-\_r_2th\_ .node circle,#chatgpt-mermaid-\_r_2th\_ .node ellipse,#chatgpt-mermaid-\_r_2th\_ .node polygon,#chatgpt-mermaid-\_r_2th\_ .node path{fill:rgb(50, 41, 61);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2th\_ .rough-node .label text,#chatgpt-mermaid-\_r_2th\_ .node .label text,#chatgpt-mermaid-\_r_2th\_ .image-shape .label,#chatgpt-mermaid-\_r_2th\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_2th\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_2th\_ .rough-node .label,#chatgpt-mermaid-\_r_2th\_ .node .label,#chatgpt-mermaid-\_r_2th\_ .image-shape .label,#chatgpt-mermaid-\_r_2th\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_2th\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_2th\_ .root .anchor path{fill:rgba(205, 214, 244, 0.498)!important;stroke-width:0;stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2th\_ .arrowheadPath{fill:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2th\_ .edgePath .path{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;}#chatgpt-mermaid-\_r_2th\_ .flowchart-link{stroke:rgba(205, 214, 244, 0.498);fill:none;}#chatgpt-mermaid-\_r_2th\_ .edgeLabel{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2th\_ .edgeLabel p{background-color:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2th\_ .edgeLabel rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2th\_ .labelBkg{background-color:rgba(30, 30, 46, 0.5);}#chatgpt-mermaid-\_r_2th\_ .cluster rect{fill:rgba(205, 214, 244, 0.03);stroke:rgba(205, 214, 244, 0.084);stroke-width:1px;}#chatgpt-mermaid-\_r_2th\_ .cluster text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2th\_ .cluster span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2th\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:12px;background:rgba(205, 214, 244, 0.03);border:1px solid rgba(205, 214, 244, 0.084);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_2th\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2th\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_2th\_ .icon-shape,#chatgpt-mermaid-\_r_2th\_ .image-shape{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2th\_ .icon-shape p,#chatgpt-mermaid-\_r_2th\_ .image-shape p{background-color:rgb(30, 30, 46);padding:2px;}#chatgpt-mermaid-\_r_2th\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_2th\_ .image-shape .label rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2th\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_2th\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_2th\_ .node .neo-node{stroke:rgb(108, 163, 252);}#chatgpt-mermaid-\_r_2th\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_2th\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_2th\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_2th\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2th\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_2th\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_2th\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_2th\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2th\_ [data-look="neo"].node .neo-line path{stroke:rgb(108, 163, 252);filter:none;}#chatgpt-mermaid-\_r_2th\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_2th\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2th\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_2th\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_2th\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2th\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_2th\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2th\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2th\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2th\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_2th\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_2th\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2th\_ .node rect,#chatgpt-mermaid-\_r_2th\_ .node circle,#chatgpt-mermaid-\_r_2th\_ .node ellipse,#chatgpt-mermaid-\_r_2th\_ .node polygon,#chatgpt-mermaid-\_r_2th\_ .node path{fill:rgb(50, 41, 61);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_2th\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_2th\_ .mermaid-decision .label-container{fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-dasharray:2px,2px;}#chatgpt-mermaid-\_r_2th\_ .edgePaths .flowchart-link{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_2th\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2th\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;}Landing PageUser ActionPublic DiscoveryAuthentication PageGoogle OAuth or EmailAuthenticate UserAuthentication Successful?Show Error and RetryNew User?OnboardingRestore Intended DestinationSelect Roles and InterestsComplete Basic ProfileAuthenticated ApplicationExploreLogin or RegisterProtected ActionNoYesYesNo

## **7.2 Onboarding experience**

**NODE0**

Step 1 of 3

# **How will you use NODE0?**

Select one or more roles.

Founder

Investor

Event Organiser

Student

Researcher

Mentor

Organisation Representative

Continue

Interactive onboarding prototype. No account is created or data submitted.

### **Onboarding design principles**

- Allow users to select multiple roles.
- Ask only for information necessary to personalise the platform.
- Keep optional professional details skippable.
- Allow users to change interests later.
- Avoid requiring profile verification for basic exploration.
- Require verified ownership before editing discovered public profiles.

## **7.3 Role-based dashboard**

Users share the same application structure, but the dashboard prioritises different features based on their selected roles.

| User role       | Dashboard priorities                                                  |
| --------------- | --------------------------------------------------------------------- |
| Event organiser | Active events, research projects, invitation status, suggested judges |
| Founder         | Investor recommendations, potential partners, upcoming events         |
| Investor        | Emerging startups, sector activity, saved companies                   |
| Student         | Upcoming hackathons, seminars, alumni and mentors                     |
| Researcher      | Research projects, company comparisons, recent activity signals       |
| Administrator   | Pending claims, duplicate records, verification jobs                  |

This approach avoids maintaining separate applications for every user category.

# **8. End-to-end user journeys**

These journeys demonstrate how each identified problem is solved within the application.

## **Journey A — Hackathon organiser finding judges**

**Objective:** Find suitable AI and technology professionals to judge a hackathon.

\#chatgpt-mermaid-\_r_2u1\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;fill:rgb(205, 214, 244);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_2u1\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2u1\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2u1\_ .error-icon{fill:rgba(205, 214, 244, 0.03);}#chatgpt-mermaid-\_r_2u1\_ .error-text{fill:rgb(205, 214, 244);stroke:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u1\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_2u1\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_2u1\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_2u1\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_2u1\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_2u1\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_2u1\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u1\_ .marker.cross{stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u1\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;}#chatgpt-mermaid-\_r_2u1\_ p{margin:0;}#chatgpt-mermaid-\_r_2u1\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u1\_ .cluster-label text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u1\_ .cluster-label span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u1\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_2u1\_ .label text,#chatgpt-mermaid-\_r_2u1\_ span{fill:rgb(205, 214, 244);color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u1\_ .node rect,#chatgpt-mermaid-\_r_2u1\_ .node circle,#chatgpt-mermaid-\_r_2u1\_ .node ellipse,#chatgpt-mermaid-\_r_2u1\_ .node polygon,#chatgpt-mermaid-\_r_2u1\_ .node path{fill:rgb(50, 41, 61);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2u1\_ .rough-node .label text,#chatgpt-mermaid-\_r_2u1\_ .node .label text,#chatgpt-mermaid-\_r_2u1\_ .image-shape .label,#chatgpt-mermaid-\_r_2u1\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_2u1\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_2u1\_ .rough-node .label,#chatgpt-mermaid-\_r_2u1\_ .node .label,#chatgpt-mermaid-\_r_2u1\_ .image-shape .label,#chatgpt-mermaid-\_r_2u1\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_2u1\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_2u1\_ .root .anchor path{fill:rgba(205, 214, 244, 0.498)!important;stroke-width:0;stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u1\_ .arrowheadPath{fill:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u1\_ .edgePath .path{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;}#chatgpt-mermaid-\_r_2u1\_ .flowchart-link{stroke:rgba(205, 214, 244, 0.498);fill:none;}#chatgpt-mermaid-\_r_2u1\_ .edgeLabel{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2u1\_ .edgeLabel p{background-color:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2u1\_ .edgeLabel rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2u1\_ .labelBkg{background-color:rgba(30, 30, 46, 0.5);}#chatgpt-mermaid-\_r_2u1\_ .cluster rect{fill:rgba(205, 214, 244, 0.03);stroke:rgba(205, 214, 244, 0.084);stroke-width:1px;}#chatgpt-mermaid-\_r_2u1\_ .cluster text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u1\_ .cluster span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u1\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:12px;background:rgba(205, 214, 244, 0.03);border:1px solid rgba(205, 214, 244, 0.084);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_2u1\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u1\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_2u1\_ .icon-shape,#chatgpt-mermaid-\_r_2u1\_ .image-shape{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2u1\_ .icon-shape p,#chatgpt-mermaid-\_r_2u1\_ .image-shape p{background-color:rgb(30, 30, 46);padding:2px;}#chatgpt-mermaid-\_r_2u1\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_2u1\_ .image-shape .label rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2u1\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_2u1\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_2u1\_ .node .neo-node{stroke:rgb(108, 163, 252);}#chatgpt-mermaid-\_r_2u1\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_2u1\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_2u1\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_2u1\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u1\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_2u1\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_2u1\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_2u1\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u1\_ [data-look="neo"].node .neo-line path{stroke:rgb(108, 163, 252);filter:none;}#chatgpt-mermaid-\_r_2u1\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_2u1\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u1\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_2u1\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_2u1\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u1\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_2u1\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u1\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2u1\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2u1\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_2u1\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_2u1\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2u1\_ .node rect,#chatgpt-mermaid-\_r_2u1\_ .node circle,#chatgpt-mermaid-\_r_2u1\_ .node ellipse,#chatgpt-mermaid-\_r_2u1\_ .node polygon,#chatgpt-mermaid-\_r_2u1\_ .node path{fill:rgb(50, 41, 61);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_2u1\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_2u1\_ .mermaid-decision .label-container{fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-dasharray:2px,2px;}#chatgpt-mermaid-\_r_2u1\_ .edgePaths .flowchart-link{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_2u1\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u1\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;}Login as OrganiserCreate Research ProjectSearch PeopleApply Expertise and LocationFiltersUse AI for RecommendationsReview Profiles and EvidenceAdd Selected People to ProjectCreate Hackathon EventGenerate Invitation DraftsReview and SendTrack Responses

**Result:** A source-backed shortlist of potential judges, along with an invitation tracking workflow.

## **Journey B — Founder searching for investors and business partners**

**Objective:** Discover relevant investors and companies for collaboration.

\#chatgpt-mermaid-\_r_2u2\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;fill:rgb(205, 214, 244);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_2u2\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2u2\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2u2\_ .error-icon{fill:rgba(205, 214, 244, 0.03);}#chatgpt-mermaid-\_r_2u2\_ .error-text{fill:rgb(205, 214, 244);stroke:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u2\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_2u2\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_2u2\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_2u2\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_2u2\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_2u2\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_2u2\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u2\_ .marker.cross{stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u2\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;}#chatgpt-mermaid-\_r_2u2\_ p{margin:0;}#chatgpt-mermaid-\_r_2u2\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u2\_ .cluster-label text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u2\_ .cluster-label span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u2\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_2u2\_ .label text,#chatgpt-mermaid-\_r_2u2\_ span{fill:rgb(205, 214, 244);color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u2\_ .node rect,#chatgpt-mermaid-\_r_2u2\_ .node circle,#chatgpt-mermaid-\_r_2u2\_ .node ellipse,#chatgpt-mermaid-\_r_2u2\_ .node polygon,#chatgpt-mermaid-\_r_2u2\_ .node path{fill:rgb(50, 41, 61);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2u2\_ .rough-node .label text,#chatgpt-mermaid-\_r_2u2\_ .node .label text,#chatgpt-mermaid-\_r_2u2\_ .image-shape .label,#chatgpt-mermaid-\_r_2u2\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_2u2\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_2u2\_ .rough-node .label,#chatgpt-mermaid-\_r_2u2\_ .node .label,#chatgpt-mermaid-\_r_2u2\_ .image-shape .label,#chatgpt-mermaid-\_r_2u2\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_2u2\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_2u2\_ .root .anchor path{fill:rgba(205, 214, 244, 0.498)!important;stroke-width:0;stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u2\_ .arrowheadPath{fill:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u2\_ .edgePath .path{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;}#chatgpt-mermaid-\_r_2u2\_ .flowchart-link{stroke:rgba(205, 214, 244, 0.498);fill:none;}#chatgpt-mermaid-\_r_2u2\_ .edgeLabel{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2u2\_ .edgeLabel p{background-color:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2u2\_ .edgeLabel rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2u2\_ .labelBkg{background-color:rgba(30, 30, 46, 0.5);}#chatgpt-mermaid-\_r_2u2\_ .cluster rect{fill:rgba(205, 214, 244, 0.03);stroke:rgba(205, 214, 244, 0.084);stroke-width:1px;}#chatgpt-mermaid-\_r_2u2\_ .cluster text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u2\_ .cluster span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u2\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:12px;background:rgba(205, 214, 244, 0.03);border:1px solid rgba(205, 214, 244, 0.084);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_2u2\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u2\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_2u2\_ .icon-shape,#chatgpt-mermaid-\_r_2u2\_ .image-shape{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2u2\_ .icon-shape p,#chatgpt-mermaid-\_r_2u2\_ .image-shape p{background-color:rgb(30, 30, 46);padding:2px;}#chatgpt-mermaid-\_r_2u2\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_2u2\_ .image-shape .label rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2u2\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_2u2\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_2u2\_ .node .neo-node{stroke:rgb(108, 163, 252);}#chatgpt-mermaid-\_r_2u2\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_2u2\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_2u2\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_2u2\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u2\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_2u2\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_2u2\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_2u2\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u2\_ [data-look="neo"].node .neo-line path{stroke:rgb(108, 163, 252);filter:none;}#chatgpt-mermaid-\_r_2u2\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_2u2\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u2\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_2u2\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_2u2\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u2\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_2u2\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u2\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2u2\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2u2\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_2u2\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_2u2\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2u2\_ .node rect,#chatgpt-mermaid-\_r_2u2\_ .node circle,#chatgpt-mermaid-\_r_2u2\_ .node ellipse,#chatgpt-mermaid-\_r_2u2\_ .node polygon,#chatgpt-mermaid-\_r_2u2\_ .node path{fill:rgb(50, 41, 61);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_2u2\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_2u2\_ .mermaid-decision .label-container{fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-dasharray:2px,2px;}#chatgpt-mermaid-\_r_2u2\_ .edgePaths .flowchart-link{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_2u2\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u2\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;}Founder DashboardInvestor or Partner DiscoveryDefine Business RequirementsApply Sector and Stage FiltersAI Relevance MatchingReview RecommendationsBookmark or Add to ProjectRequest IntroductionRecipient Responds

**Result:** Relevant and explainable professional recommendations instead of generic contact lists.

## **Journey C — Student discovering events and alumni**

**Objective:** Explore entrepreneurship opportunities and connect with experienced alumni.

\#chatgpt-mermaid-\_r_2u3\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;fill:rgb(205, 214, 244);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_2u3\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2u3\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2u3\_ .error-icon{fill:rgba(205, 214, 244, 0.03);}#chatgpt-mermaid-\_r_2u3\_ .error-text{fill:rgb(205, 214, 244);stroke:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u3\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_2u3\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_2u3\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_2u3\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_2u3\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_2u3\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_2u3\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u3\_ .marker.cross{stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u3\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;}#chatgpt-mermaid-\_r_2u3\_ p{margin:0;}#chatgpt-mermaid-\_r_2u3\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u3\_ .cluster-label text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u3\_ .cluster-label span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u3\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_2u3\_ .label text,#chatgpt-mermaid-\_r_2u3\_ span{fill:rgb(205, 214, 244);color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u3\_ .node rect,#chatgpt-mermaid-\_r_2u3\_ .node circle,#chatgpt-mermaid-\_r_2u3\_ .node ellipse,#chatgpt-mermaid-\_r_2u3\_ .node polygon,#chatgpt-mermaid-\_r_2u3\_ .node path{fill:rgb(50, 41, 61);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2u3\_ .rough-node .label text,#chatgpt-mermaid-\_r_2u3\_ .node .label text,#chatgpt-mermaid-\_r_2u3\_ .image-shape .label,#chatgpt-mermaid-\_r_2u3\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_2u3\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_2u3\_ .rough-node .label,#chatgpt-mermaid-\_r_2u3\_ .node .label,#chatgpt-mermaid-\_r_2u3\_ .image-shape .label,#chatgpt-mermaid-\_r_2u3\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_2u3\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_2u3\_ .root .anchor path{fill:rgba(205, 214, 244, 0.498)!important;stroke-width:0;stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u3\_ .arrowheadPath{fill:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u3\_ .edgePath .path{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;}#chatgpt-mermaid-\_r_2u3\_ .flowchart-link{stroke:rgba(205, 214, 244, 0.498);fill:none;}#chatgpt-mermaid-\_r_2u3\_ .edgeLabel{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2u3\_ .edgeLabel p{background-color:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2u3\_ .edgeLabel rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2u3\_ .labelBkg{background-color:rgba(30, 30, 46, 0.5);}#chatgpt-mermaid-\_r_2u3\_ .cluster rect{fill:rgba(205, 214, 244, 0.03);stroke:rgba(205, 214, 244, 0.084);stroke-width:1px;}#chatgpt-mermaid-\_r_2u3\_ .cluster text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u3\_ .cluster span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u3\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:12px;background:rgba(205, 214, 244, 0.03);border:1px solid rgba(205, 214, 244, 0.084);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_2u3\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u3\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_2u3\_ .icon-shape,#chatgpt-mermaid-\_r_2u3\_ .image-shape{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2u3\_ .icon-shape p,#chatgpt-mermaid-\_r_2u3\_ .image-shape p{background-color:rgb(30, 30, 46);padding:2px;}#chatgpt-mermaid-\_r_2u3\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_2u3\_ .image-shape .label rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2u3\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_2u3\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_2u3\_ .node .neo-node{stroke:rgb(108, 163, 252);}#chatgpt-mermaid-\_r_2u3\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_2u3\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_2u3\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_2u3\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u3\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_2u3\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_2u3\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_2u3\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u3\_ [data-look="neo"].node .neo-line path{stroke:rgb(108, 163, 252);filter:none;}#chatgpt-mermaid-\_r_2u3\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_2u3\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u3\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_2u3\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_2u3\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u3\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_2u3\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u3\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2u3\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2u3\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_2u3\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_2u3\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2u3\_ .node rect,#chatgpt-mermaid-\_r_2u3\_ .node circle,#chatgpt-mermaid-\_r_2u3\_ .node ellipse,#chatgpt-mermaid-\_r_2u3\_ .node polygon,#chatgpt-mermaid-\_r_2u3\_ .node path{fill:rgb(50, 41, 61);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_2u3\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_2u3\_ .mermaid-decision .label-container{fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-dasharray:2px,2px;}#chatgpt-mermaid-\_r_2u3\_ .edgePaths .flowchart-link{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_2u3\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u3\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;}Student DashboardSelect College and InterestsExplore Events and AlumniApply Relevant FiltersReview Profiles or Event DetailsDesired ActionRegister or BookmarkRequest IntroductionReceive UpdatesEventAlumni

**Result:** Improved access to local events, mentorship and professional networking opportunities.

## **Journey D — Researcher analysing companies**

**Objective:** Analyse and compare startups operating in a particular sector.

\#chatgpt-mermaid-\_r_2u4\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;fill:rgb(205, 214, 244);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_2u4\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2u4\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2u4\_ .error-icon{fill:rgba(205, 214, 244, 0.03);}#chatgpt-mermaid-\_r_2u4\_ .error-text{fill:rgb(205, 214, 244);stroke:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u4\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_2u4\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_2u4\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_2u4\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_2u4\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_2u4\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_2u4\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u4\_ .marker.cross{stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u4\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;}#chatgpt-mermaid-\_r_2u4\_ p{margin:0;}#chatgpt-mermaid-\_r_2u4\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u4\_ .cluster-label text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u4\_ .cluster-label span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u4\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_2u4\_ .label text,#chatgpt-mermaid-\_r_2u4\_ span{fill:rgb(205, 214, 244);color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u4\_ .node rect,#chatgpt-mermaid-\_r_2u4\_ .node circle,#chatgpt-mermaid-\_r_2u4\_ .node ellipse,#chatgpt-mermaid-\_r_2u4\_ .node polygon,#chatgpt-mermaid-\_r_2u4\_ .node path{fill:rgb(50, 41, 61);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2u4\_ .rough-node .label text,#chatgpt-mermaid-\_r_2u4\_ .node .label text,#chatgpt-mermaid-\_r_2u4\_ .image-shape .label,#chatgpt-mermaid-\_r_2u4\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_2u4\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_2u4\_ .rough-node .label,#chatgpt-mermaid-\_r_2u4\_ .node .label,#chatgpt-mermaid-\_r_2u4\_ .image-shape .label,#chatgpt-mermaid-\_r_2u4\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_2u4\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_2u4\_ .root .anchor path{fill:rgba(205, 214, 244, 0.498)!important;stroke-width:0;stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u4\_ .arrowheadPath{fill:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u4\_ .edgePath .path{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;}#chatgpt-mermaid-\_r_2u4\_ .flowchart-link{stroke:rgba(205, 214, 244, 0.498);fill:none;}#chatgpt-mermaid-\_r_2u4\_ .edgeLabel{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2u4\_ .edgeLabel p{background-color:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2u4\_ .edgeLabel rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2u4\_ .labelBkg{background-color:rgba(30, 30, 46, 0.5);}#chatgpt-mermaid-\_r_2u4\_ .cluster rect{fill:rgba(205, 214, 244, 0.03);stroke:rgba(205, 214, 244, 0.084);stroke-width:1px;}#chatgpt-mermaid-\_r_2u4\_ .cluster text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u4\_ .cluster span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u4\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:12px;background:rgba(205, 214, 244, 0.03);border:1px solid rgba(205, 214, 244, 0.084);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_2u4\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u4\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_2u4\_ .icon-shape,#chatgpt-mermaid-\_r_2u4\_ .image-shape{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2u4\_ .icon-shape p,#chatgpt-mermaid-\_r_2u4\_ .image-shape p{background-color:rgb(30, 30, 46);padding:2px;}#chatgpt-mermaid-\_r_2u4\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_2u4\_ .image-shape .label rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2u4\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_2u4\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_2u4\_ .node .neo-node{stroke:rgb(108, 163, 252);}#chatgpt-mermaid-\_r_2u4\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_2u4\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_2u4\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_2u4\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u4\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_2u4\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_2u4\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_2u4\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u4\_ [data-look="neo"].node .neo-line path{stroke:rgb(108, 163, 252);filter:none;}#chatgpt-mermaid-\_r_2u4\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_2u4\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u4\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_2u4\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_2u4\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u4\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_2u4\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u4\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2u4\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2u4\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_2u4\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_2u4\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2u4\_ .node rect,#chatgpt-mermaid-\_r_2u4\_ .node circle,#chatgpt-mermaid-\_r_2u4\_ .node ellipse,#chatgpt-mermaid-\_r_2u4\_ .node polygon,#chatgpt-mermaid-\_r_2u4\_ .node path{fill:rgb(50, 41, 61);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_2u4\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_2u4\_ .mermaid-decision .label-container{fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-dasharray:2px,2px;}#chatgpt-mermaid-\_r_2u4\_ .edgePaths .flowchart-link{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_2u4\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u4\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;}Researcher DashboardCreate Research ProjectDiscover Relevant StartupsInspect Company ActivityCompare Selected CompaniesAI Research and AnalysisReview EvidenceSelect Required Records andFieldsExport CSV

**Result:** An organised, exportable research dataset with supporting evidence.

## **Journey E — Discovering founder contact information**

**Objective:** Find a reliable professional communication channel.

\#chatgpt-mermaid-\_r_2u5\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;fill:rgb(205, 214, 244);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_2u5\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2u5\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2u5\_ .error-icon{fill:rgba(205, 214, 244, 0.03);}#chatgpt-mermaid-\_r_2u5\_ .error-text{fill:rgb(205, 214, 244);stroke:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u5\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_2u5\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_2u5\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_2u5\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_2u5\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_2u5\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_2u5\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u5\_ .marker.cross{stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u5\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;}#chatgpt-mermaid-\_r_2u5\_ p{margin:0;}#chatgpt-mermaid-\_r_2u5\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u5\_ .cluster-label text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u5\_ .cluster-label span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u5\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_2u5\_ .label text,#chatgpt-mermaid-\_r_2u5\_ span{fill:rgb(205, 214, 244);color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u5\_ .node rect,#chatgpt-mermaid-\_r_2u5\_ .node circle,#chatgpt-mermaid-\_r_2u5\_ .node ellipse,#chatgpt-mermaid-\_r_2u5\_ .node polygon,#chatgpt-mermaid-\_r_2u5\_ .node path{fill:rgb(50, 41, 61);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2u5\_ .rough-node .label text,#chatgpt-mermaid-\_r_2u5\_ .node .label text,#chatgpt-mermaid-\_r_2u5\_ .image-shape .label,#chatgpt-mermaid-\_r_2u5\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_2u5\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_2u5\_ .rough-node .label,#chatgpt-mermaid-\_r_2u5\_ .node .label,#chatgpt-mermaid-\_r_2u5\_ .image-shape .label,#chatgpt-mermaid-\_r_2u5\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_2u5\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_2u5\_ .root .anchor path{fill:rgba(205, 214, 244, 0.498)!important;stroke-width:0;stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u5\_ .arrowheadPath{fill:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u5\_ .edgePath .path{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;}#chatgpt-mermaid-\_r_2u5\_ .flowchart-link{stroke:rgba(205, 214, 244, 0.498);fill:none;}#chatgpt-mermaid-\_r_2u5\_ .edgeLabel{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2u5\_ .edgeLabel p{background-color:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2u5\_ .edgeLabel rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2u5\_ .labelBkg{background-color:rgba(30, 30, 46, 0.5);}#chatgpt-mermaid-\_r_2u5\_ .cluster rect{fill:rgba(205, 214, 244, 0.03);stroke:rgba(205, 214, 244, 0.084);stroke-width:1px;}#chatgpt-mermaid-\_r_2u5\_ .cluster text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u5\_ .cluster span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u5\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:12px;background:rgba(205, 214, 244, 0.03);border:1px solid rgba(205, 214, 244, 0.084);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_2u5\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u5\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_2u5\_ .icon-shape,#chatgpt-mermaid-\_r_2u5\_ .image-shape{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2u5\_ .icon-shape p,#chatgpt-mermaid-\_r_2u5\_ .image-shape p{background-color:rgb(30, 30, 46);padding:2px;}#chatgpt-mermaid-\_r_2u5\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_2u5\_ .image-shape .label rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2u5\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_2u5\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_2u5\_ .node .neo-node{stroke:rgb(108, 163, 252);}#chatgpt-mermaid-\_r_2u5\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_2u5\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_2u5\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_2u5\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u5\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_2u5\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_2u5\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_2u5\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u5\_ [data-look="neo"].node .neo-line path{stroke:rgb(108, 163, 252);filter:none;}#chatgpt-mermaid-\_r_2u5\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_2u5\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u5\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_2u5\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_2u5\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u5\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_2u5\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u5\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2u5\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2u5\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_2u5\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_2u5\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2u5\_ .node rect,#chatgpt-mermaid-\_r_2u5\_ .node circle,#chatgpt-mermaid-\_r_2u5\_ .node ellipse,#chatgpt-mermaid-\_r_2u5\_ .node polygon,#chatgpt-mermaid-\_r_2u5\_ .node path{fill:rgb(50, 41, 61);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_2u5\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_2u5\_ .mermaid-decision .label-container{fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-dasharray:2px,2px;}#chatgpt-mermaid-\_r_2u5\_ .edgePaths .flowchart-link{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_2u5\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u5\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;}Search FounderOpen Founder ProfilePublic Contact Available?View Contact and SourceRequest Live EnrichmentScrapingdog Public WebResearchReliable Public Contact Found?Show Not AvailableRequest Introduction ifSupportedYesNoYesNo

**Result:** Users receive evidence-backed public contact information rather than guessed or fabricated details.

## **Journey F — Discovering newly established startups**

**Objective:** Discover companies that may not yet appear in the platform's database.

\#chatgpt-mermaid-\_r_2u6\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;fill:rgb(205, 214, 244);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_2u6\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2u6\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_2u6\_ .error-icon{fill:rgba(205, 214, 244, 0.03);}#chatgpt-mermaid-\_r_2u6\_ .error-text{fill:rgb(205, 214, 244);stroke:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u6\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_2u6\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_2u6\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_2u6\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_2u6\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_2u6\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_2u6\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u6\_ .marker.cross{stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u6\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;}#chatgpt-mermaid-\_r_2u6\_ p{margin:0;}#chatgpt-mermaid-\_r_2u6\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u6\_ .cluster-label text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u6\_ .cluster-label span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u6\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_2u6\_ .label text,#chatgpt-mermaid-\_r_2u6\_ span{fill:rgb(205, 214, 244);color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u6\_ .node rect,#chatgpt-mermaid-\_r_2u6\_ .node circle,#chatgpt-mermaid-\_r_2u6\_ .node ellipse,#chatgpt-mermaid-\_r_2u6\_ .node polygon,#chatgpt-mermaid-\_r_2u6\_ .node path{fill:rgb(50, 41, 61);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2u6\_ .rough-node .label text,#chatgpt-mermaid-\_r_2u6\_ .node .label text,#chatgpt-mermaid-\_r_2u6\_ .image-shape .label,#chatgpt-mermaid-\_r_2u6\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_2u6\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_2u6\_ .rough-node .label,#chatgpt-mermaid-\_r_2u6\_ .node .label,#chatgpt-mermaid-\_r_2u6\_ .image-shape .label,#chatgpt-mermaid-\_r_2u6\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_2u6\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_2u6\_ .root .anchor path{fill:rgba(205, 214, 244, 0.498)!important;stroke-width:0;stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u6\_ .arrowheadPath{fill:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u6\_ .edgePath .path{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;}#chatgpt-mermaid-\_r_2u6\_ .flowchart-link{stroke:rgba(205, 214, 244, 0.498);fill:none;}#chatgpt-mermaid-\_r_2u6\_ .edgeLabel{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2u6\_ .edgeLabel p{background-color:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2u6\_ .edgeLabel rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2u6\_ .labelBkg{background-color:rgba(30, 30, 46, 0.5);}#chatgpt-mermaid-\_r_2u6\_ .cluster rect{fill:rgba(205, 214, 244, 0.03);stroke:rgba(205, 214, 244, 0.084);stroke-width:1px;}#chatgpt-mermaid-\_r_2u6\_ .cluster text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u6\_ .cluster span{color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u6\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:12px;background:rgba(205, 214, 244, 0.03);border:1px solid rgba(205, 214, 244, 0.084);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_2u6\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_2u6\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_2u6\_ .icon-shape,#chatgpt-mermaid-\_r_2u6\_ .image-shape{background-color:rgb(30, 30, 46);text-align:center;}#chatgpt-mermaid-\_r_2u6\_ .icon-shape p,#chatgpt-mermaid-\_r_2u6\_ .image-shape p{background-color:rgb(30, 30, 46);padding:2px;}#chatgpt-mermaid-\_r_2u6\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_2u6\_ .image-shape .label rect{opacity:0.5;background-color:rgb(30, 30, 46);fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_2u6\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_2u6\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_2u6\_ .node .neo-node{stroke:rgb(108, 163, 252);}#chatgpt-mermaid-\_r_2u6\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_2u6\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_2u6\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_2u6\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u6\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_2u6\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_2u6\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_2u6\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u6\_ [data-look="neo"].node .neo-line path{stroke:rgb(108, 163, 252);filter:none;}#chatgpt-mermaid-\_r_2u6\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_2u6\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u6\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_2u6\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_2u6\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u6\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_2u6\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_2u6\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2u6\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(223, 201, 250);}#chatgpt-mermaid-\_r_2u6\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_2u6\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_2u6\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_2u6\_ .node rect,#chatgpt-mermaid-\_r_2u6\_ .node circle,#chatgpt-mermaid-\_r_2u6\_ .node ellipse,#chatgpt-mermaid-\_r_2u6\_ .node polygon,#chatgpt-mermaid-\_r_2u6\_ .node path{fill:rgb(50, 41, 61);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_2u6\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_2u6\_ .mermaid-decision .label-container{fill:rgb(30, 30, 46);stroke:rgb(108, 163, 252);stroke-dasharray:2px,2px;}#chatgpt-mermaid-\_r_2u6\_ .edgePaths .flowchart-link{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_2u6\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_2u6\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;}Open Startup DiscoveryFilter by Founding DateReview Existing ResultsEnable Live DiscoveryScrapingdog SearchExtract Candidate CompaniesDeduplicate and ValidateDisplay Candidate ProfilesSave or Submit for VerificationApproved Ecosystem Database

**Result:** The platform can continuously expand beyond the existing founder CSV.

The system should distinguish a newly founded startup from a startup that has only recently been discovered.

# **9. Access control and permissions**

| Action                       | Guest   | Registered user | Verified owner  | Admin |
| ---------------------------- | ------- | --------------- | --------------- | ----- |
| Explore public profiles      | Yes     | Yes             | Yes             | Yes   |
| Search and filter            | Yes     | Yes             | Yes             | Yes   |
| View public contact evidence | Limited | Yes             | Yes             | Yes   |
| Save bookmarks               | No      | Yes             | Yes             | Yes   |
| Create research projects     | No      | Yes             | Yes             | Yes   |
| Use AI research              | No      | Yes             | Yes             | Yes   |
| Export permitted data        | No      | Yes             | Yes             | Yes   |
| Request introductions        | No      | Yes             | Yes             | Yes   |
| Create events                | No      | With permission | With permission | Yes   |
| Claim a profile              | No      | Yes             | Yes             | Yes   |
| Edit a claimed profile       | No      | No              | Own profile     | Yes   |
| Approve profile claims       | No      | No              | No              | Yes   |
| Merge duplicate records      | No      | No              | No              | Yes   |
| Moderate platform data       | No      | No              | No              | Yes   |

Roles selected during onboarding primarily determine personalisation. Sensitive permissions, such as profile ownership and administrative privileges, must be granted and enforced separately by the backend.

# **10. Technical architecture**

## **10.1 Recommended technology stack**

Given the scalability constraint, I recommend a modular, API-first architecture using the following technologies.

| Layer             | Technology                             | Purpose                                 |
| ----------------- | -------------------------------------- | --------------------------------------- |
| Frontend          | Next.js + TypeScript                   | Scalable, SEO-friendly web application  |
| Styling           | Tailwind CSS                           | Responsive interface                    |
| Component library | shadcn/ui                              | Accessible, reusable components         |
| Backend           | FastAPI + Python                       | Business logic, APIs and AI pipelines   |
| ORM               | SQLAlchemy                             | Database access and modelling           |
| Migrations        | Alembic                                | Database schema versioning              |
| Validation        | Pydantic                               | Structured data and API validation      |
| Database          | PostgreSQL                             | Relational ecosystem knowledge base     |
| Semantic search   | pgvector                               | AI-powered similarity and discovery     |
| Cache             | Redis                                  | Query caching and rate limiting         |
| Task processing   | Celery + Redis                         | Background scraping and enrichment      |
| Authentication    | Managed OIDC-compatible authentication | Google OAuth and email authentication   |
| AI orchestration  | Structured tool calling / LangGraph    | Research agent workflows                |
| Web intelligence  | **Scrapingdog API**                    | Mandatory live web data acquisition     |
| Object storage    | S3-compatible storage                  | Images, documents and generated reports |
| Email             | Transactional email provider           | Invitations and notifications           |
| Data analytics    | Recharts                               | Company comparisons and analytics       |
| Deployment        | Docker                                 | Portable, reproducible infrastructure   |
| CI/CD             | GitHub Actions                         | Automated testing and deployment        |

The choice of a separate Python backend is particularly useful because the application involves substantial data processing, entity resolution, AI orchestration and web intelligence workflows.

A modular monolith should be used initially. Individual services can be separated later when actual traffic and workload justify it.

Starting with fifteen microservices for a Jaipur startup platform would solve an infrastructure problem that hasn't happened yet.

## **10.2 High-level system architecture**

**CLIENT APPLICATION**

Next.js · TypeScript · Responsive UI

HTTPS / REST / SSE

**BACKEND API**

FastAPI · Authentication · RBAC · Rate limiting

Discovery Service

Search and filters

Profile Service

People and startups

Research Service

AI agent orchestration

Project Service

Collections and exports

Networking Service

Connections and invitations

Analytics Service

Comparisons and signals

**PostgreSQL**

Entities · Evidence · pgvector

**Redis**

Cache · Background queue

**Background Workers**

Scraping · Normalisation · Verification · Deduplication

**SCRAPINGDOG API**

Live web search · Public website extraction · News discovery

## **10.3 Scalability strategy**

The architecture should support increasing data volume, user traffic and geographic expansion.

| Potential bottleneck         | Scalability solution                                                 |
| ---------------------------- | -------------------------------------------------------------------- |
| Repeated web scraping        | Cache extracted information and use freshness-based refresh policies |
| Expensive AI queries         | Query budgets, bounded agent execution and database-first retrieval  |
| Large discovery requests     | Asynchronous background processing                                   |
| Growing database             | Appropriate indexes, pagination and efficient queries                |
| Duplicate information        | Centralised entity resolution pipeline                               |
| Multiple simultaneous users  | Horizontally scalable API instances                                  |
| Increasing scraping workload | Independently scalable worker instances                              |
| Expansion beyond Jaipur      | Location-independent database schema                                 |
| Growing media storage        | Object storage and CDN                                               |
| External API failures        | Retries, backoff and circuit breakers                                |

Although Jaipur is the initial target, Jaipur should not be hardcoded into the database architecture. It should be a configured geographic scope.

# **11. Mandatory Scrapingdog integration**

Scrapingdog will be the core external data acquisition layer of NODE0, not merely an additional feature included to satisfy the hackathon requirements.

The official Scrapingdog documentation provides Google Search, general web scraping, Google News, Google Jobs and other APIs suitable for this architecture.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www.scrapingdog.com\&sz=32)

Scrapingdog+1



## **11.1 API utilisation**

| Scrapingdog API   | Application                                               |
| ----------------- | --------------------------------------------------------- |
| Google Search API | Discover founders, startups, investors, alumni and events |
| Web Scraping API  | Extract company details and public professional contacts  |
| Google News API   | Detect funding, partnerships and product announcements    |
| Google Jobs API   | Discover publicly advertised hiring activity              |
| Google Maps API   | Discover business locations and ecosystem organisations   |
| Google Trends API | Analyse broader sector-level search interest              |

Google Search, Web Scraping and Google News should be the primary APIs for the initial implementation.

The remaining APIs can be integrated when their specific use cases require them.

## **11.2 Data acquisition pipeline**

01

**Query generation**

Generate targeted search queries from user requirements.

02

**Live web discovery**

Retrieve relevant public search results through Scrapingdog.

03

**Source extraction**

Fetch relevant pages and extract useful information.

04

**Structured transformation**

Convert extracted information into validated entity schemas.

05

**Entity resolution**

Identify existing records and potential duplicates.

06

**Evidence association**

Associate extracted claims with their original sources.

07

**Verification**

Check identities, contradictions and data completeness.

08

**Storage and indexing**

Store approved records and unverified candidates separately.

09

**Delivery**

Return searchable profiles, AI results and research records.

## **11.3 Scrapingdog usage example**

Suppose a user asks:

*"Find founders of newly established AI startups in Jaipur who could be hackathon judges."*

The system generates targeted queries such as:

```
Jaipur AI startup founders 2025 2026
Jaipur artificial intelligence startup founder
Jaipur AI hackathon judges founders
Jaipur startup incubator AI companies
```

The discovery engine retrieves relevant search results, fetches suitable public pages and extracts:

- Founder name.
- Company name.
- Designation.
- Industry.
- Founding date, if available.
- Public professional contact information.
- Relevant experience.
- Source URLs.
- Retrieval timestamps.

The research agent then analyses these structured records and presents relevant recommendations.

## **11.4 API cost and reliability management**

Scrapingdog's documented standard Google Search requests consume five credits each, while other request modes and scraping options have different costs.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www.scrapingdog.com\&sz=32)

Scrapingdog+1



Therefore, the application must maintain per-user research limits, query caching, API credit monitoring, request deduplication, timeout handling and retry policies.

API keys must remain exclusively on the backend.

**Official integration references:** [Scrapingdog documentation](https://www.scrapingdog.com/documentation/?utm_source=chatgpt.com) · [Google Search API](https://www.scrapingdog.com/documentation/google-search-api/?utm_source=chatgpt.com) · [Google News API](https://www.scrapingdog.com/documentation/google-news-api/?utm_source=chatgpt.com).

# **12. Database context and entity model**

The database should represent the ecosystem as interconnected entities rather than independent lists.

## **12.1 Core data model**

\#chatgpt-mermaid-\_r_30n\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;fill:rgb(205, 214, 244);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_30n\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_30n\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_30n\_ .error-icon{fill:rgba(205, 214, 244, 0.03);}#chatgpt-mermaid-\_r_30n\_ .error-text{fill:rgb(205, 214, 244);stroke:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_30n\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_30n\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_30n\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_30n\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_30n\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_30n\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_30n\_ .marker{fill:rgba(205, 214, 244, 0.498);stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_30n\_ .marker.cross{stroke:rgba(205, 214, 244, 0.498);}#chatgpt-mermaid-\_r_30n\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;font-size:16px;}#chatgpt-mermaid-\_r_30n\_ p{margin:0;}#chatgpt-mermaid-\_r_30n\_ .entityBox{fill:rgb(50, 41, 61);stroke:rgb(108, 163, 252);}#chatgpt-mermaid-\_r_30n\_ .relationshipLabelBox{fill:rgba(205, 214, 244, 0.03);opacity:0.7;background-color:rgba(205, 214, 244, 0.03);}#chatgpt-mermaid-\_r_30n\_ .relationshipLabelBox rect{opacity:0.5;}#chatgpt-mermaid-\_r_30n\_ .labelBkg{background-color:rgba(205, 214, 244, 0.5);}#chatgpt-mermaid-\_r_30n\_ .edgeLabel{background-color:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_30n\_ .edgeLabel .label rect{fill:rgb(30, 30, 46);}#chatgpt-mermaid-\_r_30n\_ .edgeLabel .label text{fill:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_30n\_ .edgeLabel .label{fill:rgb(108, 163, 252);font-size:14px;}#chatgpt-mermaid-\_r_30n\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;color:rgb(205, 214, 244);}#chatgpt-mermaid-\_r_30n\_ .edge-pattern-dashed{stroke-dasharray:8,8;}#chatgpt-mermaid-\_r_30n\_ .node rect,#chatgpt-mermaid-\_r_30n\_ .node circle,#chatgpt-mermaid-\_r_30n\_ .node ellipse,#chatgpt-mermaid-\_r_30n\_ .node polygon{fill:rgb(50, 41, 61);stroke:rgb(108, 163, 252);stroke-width:1px;}#chatgpt-mermaid-\_r_30n\_ .relationshipLine{stroke:rgba(205, 214, 244, 0.498);stroke-width:1px;fill:none;}#chatgpt-mermaid-\_r_30n\_ .marker{fill:none!important;stroke:rgba(205, 214, 244, 0.498)!important;stroke-width:1;}#chatgpt-mermaid-\_r_30n\_ [data-look=neo].labelBkg{background-color:rgba(205, 214, 244, 0.5);}#chatgpt-mermaid-\_r_30n\_ .node .neo-node{stroke:rgb(108, 163, 252);}#chatgpt-mermaid-\_r_30n\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_30n\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_30n\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_30n\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_30n\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_30n\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_30n\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_30n\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_30n\_ [data-look="neo"].node .neo-line path{stroke:rgb(108, 163, 252);filter:none;}#chatgpt-mermaid-\_r_30n\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_30n\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_30n\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_30n\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_30n\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_30n\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_30n\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_30n\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,Segoe UI,Helvetica,Apple Color Emoji,Arial,sans-serif,Segoe UI Emoji,Segoe UI Symbol;}USERSUSER_ROLESPROJECTSBOOKMARKSPROFILE_CLAIMSENTITIESPEOPLESTARTUPSORGANISATIONSEVENTSRELATIONSHIPSCLAIMSCLAIM_EVIDENCESOURCESPROJECT_ITEMSINVITATIONSACTIVITY_SIGNALShasownscreatessubmitssubtypesubtypesubtypesubtypeoriginatesreceivesdescribed_bysupported_byprovidescontainsreferenced_bysaved_ascontainsreceivesgenerates

## **12.2 Proposed database tables**

| Domain                   | Tables                                                                             |
| ------------------------ | ---------------------------------------------------------------------------------- |
| Identity                 | `users`, `user_roles`, `user_preferences`                                          |
| Ecosystem                | `entities`, `people`, `startups`, `organisations`, `events`                        |
| Professional information | `education_records`, `employment_records`, `investor_profiles`, `contact_channels` |
| Relationships            | `entity_relationships`, `sectors`, `entity_sectors`                                |
| Evidence                 | `sources`, `claims`, `claim_evidence`, `verification_reviews`                      |
| Research                 | `projects`, `project_items`, `research_sessions`, `research_jobs`, `exports`       |
| Networking               | `connection_requests`, `invitations`, `event_registrations`                        |
| Engagement               | `bookmarks`, `notifications`, `saved_searches`                                     |
| Intelligence             | `activity_signals`, `embeddings`, `enrichment_jobs`                                |
| Administration           | `profile_claims`, `duplicate_candidates`, `audit_logs`, `import_jobs`              |

### **Shared entity architecture**

Every discoverable entity should have a common identifier in an `entities` table.

For example:

```
Entity
├── Person
│   ├── Founder
│   ├── Mentor
│   ├── Investor
│   └── Alumnus
├── Startup
├── Organisation
│   ├── University
│   ├── Incubator
│   ├── Investment Firm
│   └── Startup Community
└── Event
```

This allows the same bookmarking, evidence, project and relationship systems to work across different entity categories.

It also avoids creating separate person records for someone who happens to be a founder, investor and alumnus simultaneously.

# **13. Non-functional requirements**

| Requirement     | Specification                                                                        |
| --------------- | ------------------------------------------------------------------------------------ |
| Scalability     | Backend API and workers must scale independently                                     |
| Performance     | Indexed searches, pagination and cached frequent requests                            |
| Responsiveness  | Desktop, tablet and mobile support                                                   |
| Security        | Authentication, access control, input validation and rate limits                     |
| Data integrity  | Database constraints, entity resolution and transaction-safe operations              |
| Transparency    | Source evidence for important factual claims                                         |
| Reliability     | Background retries, failure tracking and recovery                                    |
| Maintainability | Modular services, documented APIs and typed interfaces                               |
| Privacy         | Public or consented professional data, visibility controls and correction mechanisms |
| AI reliability  | Structured outputs, evidence-backed responses and bounded tool execution             |
| Extensibility   | Support additional cities, industries and entity types                               |
| Accessibility   | Keyboard navigation, readable contrast and accessible form controls                  |
| Observability   | Structured logs, request tracing and job monitoring                                  |

### **Proposed measurable engineering targets**

These are initial targets, not measured results.

| Metric                             | Target                                       |
| ---------------------------------- | -------------------------------------------- |
| Cached database search             | Under 500 ms at p95 backend latency          |
| Standard API requests              | Under 1 second at p95                        |
| Source-backed AI factual claims    | 100% target                                  |
| Long-running research              | Asynchronous execution with visible progress |
| Secret exposure                    | Zero client-side API keys                    |
| Unauthorised profile modifications | Zero permitted                               |
| Failed background jobs             | Logged and recoverable                       |

Live web research latency will depend on external API response times, query complexity and available credits.

# **14. Development and implementation roadmap**

## **Phase 1 — Core platform**

**Objective:** Establish the application foundation.

- Authentication and onboarding.
- User roles and permissions.
- PostgreSQL database.
- Existing founder CSV migration.
- Startup and person profiles.
- Unified discovery.
- Advanced filters.
- Basic dashboard.

**Deliverable:** A functional, searchable ecosystem platform.

## **Phase 2 — Web intelligence**

**Objective:** Transform the static database into a live knowledge base.

- Scrapingdog integration.
- Public web discovery.
- Structured information extraction.
- Source verification.
- Duplicate detection.
- Background research workers.
- Administrative review queue.

**Deliverable:** Continuous startup and founder discovery with supporting evidence.

## **Phase 3 — Research workspace**

**Objective:** Allow users to organise and utilise discovered information.

- Research project creation.
- Profile shortlisting.
- Bookmarks.
- Project notes and tags.
- CSV exports.
- Startup comparison.
- Company activity timelines.

**Deliverable:** A usable startup ecosystem research tool.

## **Phase 4 — AI research agent**

**Objective:** Enable natural language ecosystem discovery.

- Tool-calling research agent.
- Hybrid database search.
- Live research capabilities.
- Explainable recommendations.
- Source-backed answers.
- Investor and partner discovery.
- Project integration.

**Deliverable:** AI-assisted ecosystem intelligence.

## **Phase 5 — Networking and ecosystem features**

**Objective:** Convert intelligence into real-world interactions.

- Event creation and discovery.
- Invitation management.
- Introduction requests.
- Alumni discovery.
- Founder profile claiming.
- Notifications.

**Deliverable:** A functional startup networking ecosystem.

## **Phase 6 — Production readiness**

**Objective:** Prepare the platform for real-world adoption.

- Security testing.
- Data quality evaluation.
- AI reliability testing.
- Performance benchmarking.
- Accessibility testing.
- API usage optimisation.
- Deployment and monitoring.

# **15. Hackathon MVP prioritisation**

The complete product specification defines the long-term vision. For the hackathon, the team should implement a focused version that demonstrates all six problems without attempting to build every production-grade capability.

## **Implementation checklist**

0/19 completed

**Essential MVP**

0/13

Login and onboarding

Existing dataset import

Startup and founder profiles

Advanced search and filters

Scrapingdog live discovery

Source and contact evidence

Basic duplicate detection

AI research agent

Projects and CSV exports

Investor and partner discovery

Event and alumni discovery

Basic startup comparison

Event invitation drafts and tracking

**Secondary features**

0/3

Bookmarks

Profile claiming and admin approval

Automated company activity monitoring

**Post-hackathon**

0/3

Full messaging infrastructure

Advanced ecosystem analytics

Personalised recommendation learning

P0 functionality can be implemented in lightweight forms. For example, event invitations can initially support draft generation and manual response tracking rather than a complete email delivery infrastructure.

# **16. Primary hackathon demonstration flow**

I would demonstrate the platform through one coherent research and networking workflow, rather than randomly clicking through every implemented feature.

1. **Login as an event organiser**

   Select AI, entrepreneurship and hackathons during onboarding.
2. **Create a research project**

   Name it "Jaipur AI Hackathon — Judges & Partners".
3. **Discover relevant founders**

   Search the existing database using advanced filters.
4. **Activate live web discovery**

   Use Scrapingdog to discover additional relevant startups and founders.
5. **Demonstrate data intelligence**

   Show duplicate detection, supporting source evidence and newly discovered company information.
6. **Ask the AI research agent**

   Identify potential judges, investors and startup partners based on event requirements.
7. **Compare and shortlist**

   Review relevant companies and add selected people to the research project.
8. **Export the research**

   Select required columns and download a CSV containing permitted professional information and sources.
9. **Create an event and prepare invitations**

   Convert the shortlist into actionable invitation drafts.
10. **Switch to student discovery**

    Demonstrate how the same ecosystem data enables students to discover events and relevant alumni.

This demonstration shows that NODE0 is not simply scraping information. It converts fragmented web data into structured intelligence, actionable research and real networking opportunities.

# **17. Expected impact and success metrics**

The project's success should be evaluated based on the problems it solves rather than the number of features implemented.

| Problem                        | Success metric                                                   |
| ------------------------------ | ---------------------------------------------------------------- |
| Finding judges and founders    | Time required to generate a relevant shortlist                   |
| Investor and partner discovery | Relevance and usefulness of recommendations                      |
| Student opportunities          | Relevant events and alumni discovered                            |
| Company analysis               | Research time saved and comparison completeness                  |
| Public contact discovery       | Percentage of displayed contacts with reliable source evidence   |
| Emerging startup discovery     | Number of unique, relevant, source-supported startups discovered |

Additional system metrics should include duplicate detection accuracy, AI claim accuracy, data freshness, research completion rate and Scrapingdog credit consumption per research task.

A strong hackathon evaluation would compare the manual research process against the NODE0 workflow using the same research task.

# **18. Final product context summary**

## NODE0 — Core Project Context

NODE0 is a scalable, AI-powered startup ecosystem operating system focused initially on Jaipur, Rajasthan.

The platform addresses six major problems: difficulty connecting event organisers with judges and founders, limited investor and business partner discovery, poor accessibility of events and alumni networks for students, fragmented company research and growth analysis, difficulty finding reliable public professional contact information, and limited discovery of emerging startups.

The proposed solution combines advanced search and filtering, automated duplicate detection, source-backed information verification, founder profile claiming, research workspaces, configurable CSV exports, event invitations, investor discovery, startup comparisons, bookmarks, alumni discovery and an AI-powered research agent.

Scrapingdog API serves as the mandatory live web intelligence layer, enabling the platform to discover new entities, extract publicly available professional information, collect company activity signals and continuously enrich its structured knowledge base.

The application follows a discovery-first navigation architecture, allowing users to explore public information and authenticate when they require personalised research, saved projects, exports, networking or profile management.

The system will use a scalable, modular and API-first architecture with Next.js, TypeScript, FastAPI, PostgreSQL, Redis, background workers and AI-powered research workflows.

The fundamental product workflow is:

**Discover → Verify → Analyse → Organise → Connect**

The ultimate objective is to reduce the time, effort and information barriers involved in understanding and participating in Jaipur's startup ecosystem, while maintaining reliable, transparent and source-backed information.

## **19. Product constraints and assumptions**

The following constraints should remain fixed throughout development:

- **Scrapingdog API integration is mandatory** and must directly contribute to core discovery and research functionality.
- All six identified problems must be addressed by the product.
- The architecture must support expansion beyond Jaipur without major redesign.
- Important factual information must retain its supporting evidence.
- The AI agent must not fabricate missing company or founder information.
- Private contact information must not be exposed.
- Profile ownership must require verification and administrative approval.
- The existing founder dataset should be preserved and migrated rather than discarded.

**Design assumptions:** The technology stack, public browsing policy, multi-role onboarding, introduction-request system, alumni module and activity-based growth analysis are proposed product decisions. Your original research does not specify these implementation details. I have also not inspected the existing codebase or CSV schema, so the technical architecture should be reconciled with your current implementation before development begins.

The central principle for the entire team should be:

**NODE0 is not a startup directory with an AI chatbot attached. It is an ecosystem intelligence platform that transforms live web information into verifiable knowledge, organised research and meaningful professional connections.**