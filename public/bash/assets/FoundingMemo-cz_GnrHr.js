import{A as e,D as t,M as n,N as r,O as i,Ot as a,Tt as o,ft as s,k as c,ut as l,w as u}from"./index-3cw1hqbJ.js";import{n as d,t as f}from"./download-Bnh1zl41.js";import{a as p,t as m}from"./ScenePieces-B8TyXT4W.js";var h=a(o(),1),g=`# Founding memo\r
\r
All words for the Founding memo page and its PDF (ticket 67, stage 8), for Antonio to read and edit before the page is built (ticket 68). The page takes its words from here.\r
\r
**How to read this.** The memo runs in the order the page shows it: the cover, the 2-minute summary, the memo's sections (written by Bash's founders in January 2027, first person plural), the sources, then "Bash in 2035" (written by Bash in 2035). Notes in *italics* are for the build, not for the page. The five visuals are described where they sit and again in "Visual notes" at the end.\r
\r
**Rules.** No em dashes. Terms follow \`GLOSSARY.md\`. Money as the Site writes it ("R$ 30.000"; billions as words, "R$ 8 billion"). In the founders' part, anything after January 2027 is a plan, so it is written as one ("we aim", "by 2030"); figures from the real world carry a source. Figures in "Bash in 2035" match the Site's figures list in \`docs/site-copy.md\`. The source is \`docs/founding-document.html\`; its draft parts (How to use, Open questions, Presentation ideas, the decisions log) are left out.\r
\r
---\r
\r
## Cover\r
\r
*Full-screen night blue; the neon wordmark; a Hero world blueprint drawing itself behind. The PDF's page 1 is this cover, still.*\r
\r
- **Wordmark:** bash\r
- **Eyebrow:** Founding memo\r
- **Title:** The place where agents and people make events real.\r
- **Place and date:** Rio de Janeiro · January 2027\r
- **Tagline:** Why every event will be planned by agents, and why someone must still answer for it.\r
- **Reading time:** A 25-minute read · a 2-minute summary first\r
- **Buttons:** Read the summary · Download PDF\r
- **Fiction line (small, at the foot of the cover and on the PDF's page 1):** Bash is a fictional company imagined for 2035, a case study by Antonio Bento for Norte Ventures Compass.\r
\r
### Published note (above the summary)\r
\r
*A short note in Bash's 2035 voice, set apart from the founders' text.*\r
\r
We wrote this memo in a rented room in Barra da Tijuca in January 2027, before our first event. We publish it as it was, numbers and guesses included, because it is still the clearest account of why Bash exists. What happened next is at the end, in "Bash in 2035".\r
\r
---\r
\r
## The memo in two minutes\r
\r
*Sits right after the cover, before the side table of contents starts. On the page: five short blocks with a bold lead line each.*\r
\r
**The problem.** A 300-person party in Rio today means three to five quotes from each of about nine suppliers, a budget in a spreadsheet, deposits sent by Pix on trust and nobody to call when the generator fails at 11 pm. Finding suppliers is not the hard part. Committing, paying and having someone answer for the result are.\r
\r
**What is changing.** AI agents can already plan an event in seconds, and assistants already sell tickets inside chat. Within a few years most event buying will start with an agent. But the physical world those agents must hire (venues, crews, sound, food, security, power) is offline, unverified and paid informally. An agent can draft the perfect plan and still have nowhere to make it real.\r
\r
**What we are building.** Bash is one place, and one API, where a person or their agent can see verified venues and suppliers, check live dates, sign standard contracts, pay into a protected Wallet and hand the night to a human. Every event has a Guardian: a person who answers for it. The organiser on a personal event pays no fee; suppliers pay a commission from inside their price.\r
\r
**Why it wins.** Agents take the path with the fewest unknowns. We will be that path: supply checked in person, dates that are true, terms that are the same for everyone, money held until the work is done and ratings that only paid, completed events can create. Each event makes the data, the ratings and the library of venue twins better, and none of that can be copied.\r
\r
**The plan.** We start in January 2027 with small events in Barra, Recreio and Jacarepaguá, supply first. São Paulo and the agent API follow in 2028, every Brazilian capital in 2030, Latin America from 2031, Europe in 2035. By 2035 we aim to carry about R$ 8 billion of bookings a year, with six in ten started by an agent and every one of them still answered for by a person.\r
\r
**In one line.** AI plans, Bash makes it real, and a person answers for it.\r
\r
---\r
\r
## 1. The problem: events still run on trust\r
\r
**Our claim.** Most of the pain in events is not discovery. It is coordination, commitment, payment and accountability, and today nobody owns those four.\r
\r
Picture Ana, planning her daughter's festa de 15 anos for 200 guests in Barra with R$ 35.000. She needs a venue, a buffet, a bar, a DJ, decoration, security, a generator and more. For each she asks three to five suppliers on WhatsApp, compares quotes in a spreadsheet and sends a sinal by Pix to hold the date, with no contract. On the night, if the power trips, she is the one on the phone.\r
\r
This is not a Brazilian quirk. It is how events work almost everywhere below the corporate top end, and the evidence is consistent:\r
\r
- **Buyers pick whoever answers first, not whoever is best.** 62% of corporate requests for proposals go to one of the first three venues to reply, and 80% of planners want an answer within four days (Cvent). Speed of reply wins over fit.\r
- **Quoting is slow.** Small meeting planners are 86% more likely to choose a venue that lets them book online (Cvent, 2026).\r
- **Contracts are missing or rigid.** 52% of corporate buyers name inflexible contracts as a problem, and 69% say food and drink cost more than expected (Amex GBT, Meetings and Events Forecast 2026). Families usually sign nothing at all.\r
- **Payments are informal.** Deposits go by Pix on trust, with no protection for either side. Some ticket platforms pay producers only after the event, so the producer funds the suppliers out of pocket.\r
- **There are too many vendors.** The average wedding in the United States needs 13 vendors, costs about US$ 34,000 and hosts 117 guests (The Knot, 2026 Real Weddings Study).\r
- **Nobody can see the event before it happens.** Venues sell with photos of empty rooms. Whether the power holds is discovered on the night.\r
- **Ticket fees are high and live apart from suppliers.** Brazilian ticket fees run from 10% to 20% (Sympla's 10% plus 2% to 2.5% processing, and market comparisons), and the ticket money sits on one platform while the suppliers are paid from another.\r
- **No one is accountable on the day.** No-shows and failures are solved by phone, by whoever is holding it.\r
\r
There is a pattern under these problems. In live events, the money concentrates with whoever controls access: ticketing runs at margins of roughly 37% to 46% and sponsorship around 65%, while the promoters carrying the risk earn 3% to 6% or lose money (Live Nation and CTS Eventim, 2025 results). We do not want to be one more risk carrier. We want to be the gate that removes risk for both sides.\r
\r
---\r
\r
## 2. The market\r
\r
**Our claim.** Events are a very large market made of many small transactions, and the part we can serve (contracted supply for events below the mega-event level) is big enough in Rio and São Paulo alone to build a large company.\r
\r
Global "events market" estimates differ by two to four times between research firms, so we anchor on figures we can trace instead of one total. Business events alone account for about US$ 1.3 trillion of direct spending worldwide (Events Industry Council and Oxford Economics). Exhibitions add about €150 billion of direct spend (UFI, 2026). Weddings in the United States alone are about US$ 68 billion a year in core spend, derived from The Knot's study.\r
\r
In Brazil, Abrape projected R$ 141.1 billion of consumption on events in 2025, across a supply chain of about 836,700 firms. Rock in Rio 2026 drew more than 700,000 visitors and an estimated R$ 3.36 billion in economic impact. Abrape is an industry association and its figures support policy campaigns, so we treat them as an upper bound.\r
\r
From these anchors we size what Bash can address. Every figure below the reported ones is our assumption, to be tested.\r
\r
| Layer | What it is | Bookings a year | Bash revenue a year |\r
| --- | --- | --- | --- |\r
| Total, world | Contracted venue and supplier spend for events (30% to 40% of business events spend, plus private events and weddings) | US$ 0.5 to 1 trillion | US$ 15 to 30 billion |\r
| Total, Brazil | Contracted event supply (40% to 60% of the R$ 141.1 billion) | R$ 55 to 85 billion | R$ 2 to 3 billion |\r
| Serviceable | Rio and São Paulo, without mega-events and hotel business locked in exclusive contracts | R$ 10 to 18 billion | R$ 350 to 630 million |\r
| Our aim, 2030 | 2% to 4% of the serviceable market | R$ 300 to 600 million | R$ 25 to 55 million |\r
| Our aim, 2035 | About a tenth of Brazil's contracted supply, plus Latin America and a first step into Europe | about R$ 8 billion | R$ 600 to 800 million |\r
\r
A cross-check from the supply side: about 25,000 active event suppliers in Rio and São Paulo, at about R$ 400.000 of event revenue each, give about R$ 10 billion. The revenue column uses about 3.5% of bookings for the market layers and 9% to 10% for our own aims. Ticket sales are not counted.\r
\r
The market is also shaped by size, not type. The same kind of event can be tiny or enormous: a formatura can be a R$ 30.000 party or a medical school graduation with the country's biggest artists, costing millions. So we will enter by size. Small events of any type (up to about R$ 100.000) open in 2027, medium events (up to R$ 1 million) in 2028, large events (up to R$ 40 million) in 2030 and major events above that in 2031.\r
\r
> **Visual 1: market sizing.** *Placed after the table.* See "Visual notes".\r
\r
---\r
\r
## 3. The thesis: agents take the path of least resistance\r
\r
**Our claim.** By 2035 most event buying will start with an agent, and agents will send their work to the place where they can finish the job with the fewest unknowns. Bash is designed to be that place.\r
\r
A coding agent that needs to process images installs a well-known library; it does not write one from scratch. An agent asked to "throw a 300-person party in Barra on 14 March under R$ 80.000" will do the same. Without Bash it faces hundreds of separate supplier chatbots, stale listings, reviews it cannot trust and payments it cannot protect. With Bash it gets one interface where it can see verified supply, hold dates, sign, pay and hand a person the accountability.\r
\r
Agents will be able to do each task on their own. What they will lack is a place where the tasks connect, with shared rules, real data and someone accountable.\r
\r
| An agent needs to | In 2035, without Bash |\r
| --- | --- |\r
| See verified supply | It can read everything online, but cannot tell a real venue from a pretty listing |\r
| Know live availability | It can message hundreds of supplier bots at once; the answers are inconsistent and the calendars stale |\r
| Hold a date | It can negotiate a hold, but nothing makes it binding across thousands of small suppliers |\r
| Sign a contract | It drafts perfectly, but every supplier uses different terms, so comparing stays hard |\r
| Pay many parties safely | Agent payment rails (Visa Intelligent Commerce, Google's AP2, the Agentic Commerce Protocol) move money; they do not hold it per milestone or settle disputes |\r
| Trust ratings | Fake reviews cost nothing to make; only ratings tied to paid, completed events mean anything |\r
| See the event before it exists | It can generate a beautiful image, but not one tied to the real room's measurements, power and exits |\r
| Hand off accountability | It acts, but cannot answer for the night; a person still has to |\r
\r
Six beliefs hold the thesis up:\r
\r
1. **Agents become the main buyers.** Assistants already sell tickets inside chat: Ticketmaster launched inside ChatGPT in 2026.\r
2. **Physical work stays physical.** AI makes planning nearly free. Staging, power, security and food still need people and equipment, so value moves to whoever coordinates that layer reliably.\r
3. **Trust needs history.** Ratings built from paid, completed events cannot be faked or copied.\r
4. **Money is the glue.** Once deposits, ticket revenue and payouts run through one Wallet, the event stays whole. Mercado Livre proved this with Mercado Pago.\r
5. **Seeing is selling.** 3D renders changed how property is sold. Events will follow, and whoever holds the model holds the project.\r
6. **People still want a person.** The bigger and more emotional the event, the more organisers want a named human. AI scales the human; it does not replace accountability.\r
\r
Our first customers are people. Our fastest-growing customers, by 2035, will be their agents. We design for both from the first day.\r
\r
---\r
\r
## 4. The product, and how Bash's AI works\r
\r
**Our claim.** One product serves both people and agents: the same capabilities sit behind the organiser's app and behind an API, and every event follows the same lifecycle from a sentence to the last payment.\r
\r
### The lifecycle\r
\r
An event on Bash moves through five phases, and the organiser always sees which one is now and what the next step is.\r
\r
- **Plan.** Describe the event, or start from a budget, a venue or nothing. Bash splits the budget by category from past events, proposes a venue and every supplier the event needs, and places the event in the 3D Studio.\r
- **Book.** Request the venue and suppliers. Each request signs Bash's Standard contract for that supplier type; the supplier confirms on Bash, which countersigns. Some suppliers then ask for a sinal, a deposit that counts toward the price, to reserve the date.\r
- **Pay.** Money enters the event's Wallet once, from the organiser's deposit, from ticket sales or both. It leaves on the dates each contract sets.\r
- **Run.** A minute-by-minute run sheet shared with every supplier, check-in at the door, live alerts, and the Guardian and the ops centre on call.\r
- **Wrap up.** Final payments, a nota fiscal for every payment, a full account of the money, ratings on all sides, and the option to plan it again.\r
\r
> **Visual 3: the event lifecycle.** *Placed here.* See "Visual notes".\r
\r
### How Bash's AI works\r
\r
Bash's intelligence does the work between a sentence and a signed event. Agents from outside, acting for people and companies, reach the same intelligence through our API.\r
\r
- **The planner.** An organiser describes the event in their own words, by text or voice: "a sunset party for 120 friends, beach vibe, open bar, around R$ 40.000". The planner turns intent into supplier requirements. "Elite open bar" becomes a spirits list, a bartender count per guest and a volume of ice, not a generic bar quote. It splits the budget from past events and drafts the whole event, with its timeline, for the organiser to review. Nothing is booked until a person, or an agent within its limits, says so.\r
- **Matching to verified supply.** For each Event feature, Bash recommends one supplier and one of its Packages, Bash's Choice: of the Packages that fit the event's date, guests and space, the best rated, then the cheapest. Every recommendation shows its reason and a match score. It is only a suggestion; the organiser can see every fitting supplier and choose another.\r
- **Checking the plan against itself.** Bash checks each supplier against the venue and the others: the sound system against the venue's circuits, the guest count against the exits, the size of the speakers against the size of the party. When something does not fit, the Guardian sees it and suggests the change.\r
- **Agents through the API and MCP.** Every capability is exposed to outside agents: search, design, hold, contract, pay, sell and monitor. From 2028 we will publish the API and a server for the Model Context Protocol, the open standard through which agents plug into tools, so any assistant can book on Bash without custom work. Venue twins are machine-readable, so an agent can check a layout with no human in the loop.\r
- **The Mandate.** An agent acts on Bash only within a Mandate: what its person or company lets it do. A Mandate sets a spending limit, what the agent may sign and what always needs the person. Anything that would take the signed total over the limit is the person's own signature, never the agent's. Every action is logged, and reversible where the contract allows.\r
\r
### The modules\r
\r
Under the apps and the API sits one data core (supply, prices, ratings, event outcomes and venue twins) that learns from every finished event. Around it: the Marketplace of verified venues and suppliers with live calendars and instant quotes; the 3D Studio, where each venue twin has an experience layer (stage, bar, tables, light at any hour) and an infrastructure layer (circuits, exits, capacity, floor load) that suppliers comment on; contracts with change orders that cascade (twelve fewer guests, and catering and transport adjust); the Wallet; ticketing with batches (lotes), promoters and meia-entrada rules, whose money pays the suppliers; guest lists and QR check-in; live financials; and the Guardian console.\r
\r
---\r
\r
## 5. Supply: winning and keeping venues and suppliers\r
\r
**Our claim.** Supply quality is the product. In an agent world a wrong listing does not cost a click; it causes a physical failure on someone's night. So we will win suppliers with tools they want, verify them in person, and keep them with money they can count on.\r
\r
### Winning them\r
\r
We start supply first, in one dense area: Barra, Recreio and Jacarepaguá, full of casas de festa, buffets and party suppliers. Our wedge is a free WhatsApp quote assistant. A supplier gives us a structured profile (what they offer, their prices by date and size, their calendar) and the assistant answers the forty quote requests they get each week, in minutes, in their voice. They get time back; we get the structured supply data a marketplace needs. In the first year we will also scan venues in 3D for free.\r
\r
Everything a supplier needs to run their business on Bash is free: listing, verification, the 3D scan, calendar, price rules, the quote assistant. Suppliers pay only when they are paid.\r
\r
### Verifying them\r
\r
Every venue and supplier is checked in person before it is listed: the business exists, the venue's capacity and power are what it says, the gear is the gear in the photos. After that, AI keeps the profile current from calendars, conversations and completed events, and a supplier whose calendar goes stale stops being recommended.\r
\r
### The scan team and the venue twins\r
\r
A small scan team visits each venue with a phone and a laser measure and builds its venue twin: a measured 3D copy of the room with its circuits, exits, capacity per area, ceiling height and floor load. In 2027 this is slow, partly manual work, and we accept the cost for the venues that matter most. Phone scans already produce usable 3D models, and the cost falls every year; by around 2031 we expect venues to scan themselves, with a walkthrough becoming a measured twin in minutes. The scan team is the bridge until then. A venue without a twin is simply marked as not scanned yet.\r
\r
### Keeping them\r
\r
- **The Standard contract.** One contract per supplier type, the same for everyone, with clear change, cancellation and force majeure rules. Suppliers stop writing their own; agents can compare like with like.\r
- **Guaranteed payment.** Once money for a contract is in the Wallet, the supplier can see it is there. It is released on the contract's rule (before, at the start, after, or split), and a disputed amount stays protected while the Guardian mediates. From 2029, suppliers will be able to take an advance on a confirmed booking, paid before the event.\r
- **Ratings that can't be faked.** Only paid, completed events create ratings, scored on punctuality, quality and communication. A good reputation built on Bash grows only on Bash.\r
- **Demand they could not reach alone.** Agents find a supplier by live availability, so idle weekdays get filled by corporate events and the Saturday sells out sooner.\r
\r
---\r
\r
## 6. The Guardians: a person who answers for every event\r
\r
**Our claim.** AI does the work; people own the outcome. A named human answering for every event is what lets a family trust a platform with their daughter's party, and what lets an agent hand off the one thing it cannot do.\r
\r
### Why they matter\r
\r
An agent can plan, negotiate, sign and pay. It cannot stand in a venue at 11 pm, decide what to do about a failed generator and be held responsible for that decision. The Guardian is that person: they review the plan, decide the exceptions, mediate disputes and close the event. On the night, a 24/7 ops centre watches every event live and sends replacements from a backup network.\r
\r
### Who the Guardian is\r
\r
Who answers for an event follows from the Bash plan and the event's size:\r
\r
- **Personal, under about R$ 50.000.** A pooled Guardian, working in business hours across a portfolio of events, with the ops centre on the night.\r
- **Personal, above about R$ 50.000.** A named Guardian with a priority line; an on-site producer for events above R$ 1 million.\r
- **Business.** A priority Guardian team that knows the company's rules and approvals.\r
- **Enterprise.** A dedicated team of three to ten or more, led by former big-event organisers, handling permits and authorities.\r
\r
### How they scale\r
\r
On a small event, AI does the routine work and the Guardian handles exceptions. That is what makes the cost work. Our rough model: a Guardian costs about R$ 10.000 a month fully loaded, and the ops centre adds about R$ 100 per small event. A pooled Guardian handling 25 small events a month in 2027 costs about R$ 400 per event; as agents take on more of the routine work we expect 60 a month by 2030 (about R$ 170) and around 120 by 2035 (about R$ 85). A named Guardian handles five to ten events a month, about R$ 1.250 per event, which is why named Guardians start where the Supplier commission can pay for them. We will measure events per Guardian every month.\r
\r
### What we aim for by 2035\r
\r
More than a thousand Guardians, every event with a person who answers for it, and almost every event closing with no open incident.\r
\r
---\r
\r
## 7. Money\r
\r
**Our claim.** Money is where trust is made. If deposits, ticket revenue and payouts run through one Wallet, every side is protected, the event stays on Bash, and we can earn from suppliers instead of charging the organiser.\r
\r
### The Wallet\r
\r
Money enters the event's Wallet once, from the organiser's deposit, from ticket sales, or both. It leaves for a supplier only on a signed contract, on that supplier's payment rule. The organiser chooses how due payments go out: automatically, after asking them first, or all at once. Any amount can be withdrawn at any time; the Wallet warns before a withdrawal would leave less than is still owed on signed contracts.\r
\r
Every payment moves from **funded** to **committed** (assigned to a signed contract), **due**, **released** and **closed**. A **dispute** keeps the money held while the Guardian mediates under the contract; an **advance** pays a supplier committed money early, for a fee.\r
\r
### Sinais\r
\r
Some suppliers ask for a sinal after they confirm: a deposit that reserves the date and counts toward the price. On Bash a sinal is paid into a signed contract, not sent by Pix on trust, and paying it makes the feature ready.\r
\r
### Escrow and payouts\r
\r
Holding client money in Brazil requires authorisation from the Central Bank. We start with a licensed payment partner: event money sits in segregated accounts at a regulated institution, and payouts go by Pix, which settles instantly and costs almost nothing. When volume justifies it (we expect 2031) we will apply for our own licence as a payment institution.\r
\r
### Bash plans\r
\r
Every organiser uses Bash on a Bash plan:\r
\r
- **Personal: free.** For anyone planning their own event. No service fee, ever; the Guardian included.\r
- **Business: from about R$ 1.500 a month.** For companies, producers and planners: supplier discounts, seats and approvals, company agents with spending limits, invoicing, a priority Guardian team.\r
- **Enterprise: custom.** For big events and large companies: a retainer plus a share of the budget, with a dedicated team.\r
\r
### The Supplier commission and other revenue\r
\r
Bash earns mainly from the Supplier commission: 12% of the supplier's price, 10% for verified or high-volume suppliers, and about 5% on a supplier's own repeat clients, so bringing them to Bash costs little. The commission is already inside the price the organiser sees. Suppliers charge the same on and off Bash, so the organiser on Personal pays nothing extra. Around the commission sit the Business and Enterprise plans, a ticket fee of 0% to 5% (free when the event already pays Bash another way), a monthly rate on advances, and a share of the premium on insurance bought at checkout. Blended, we expect revenue of about 9% to 10% of bookings.\r
\r
Two examples show the mechanism:\r
\r
- **A private party on Personal.** A R$ 30.000 festa de 15 anos. The organiser pays R$ 30.000 and no fee. Suppliers receive R$ 26.400 after a 12% commission. Bash earns R$ 3.600.\r
- **A ticketed party.** 1,000 tickets at R$ 80 put R$ 80.000 in the Wallet, plus a 3% ticket fee of R$ 2.400 paid by buyers. The producer books R$ 45.000 of suppliers, who receive R$ 39.600 after a 12% commission. Bash earns R$ 7.800; the producer withdraws a R$ 35.000 margin the morning after.\r
\r
> **Visual 2: the money flow.** *Placed after the two examples.* See "Visual notes".\r
\r
### Unit economics\r
\r
Bash's revenue per event, before acquisition costs. Human cost uses the Guardian model above; payment costs are close to zero on Pix. All figures are our assumptions.\r
\r
| Event | Supplier spend | Bash plan | Bash revenue | Human cost | Contribution |\r
| --- | --- | --- | --- | --- | --- |\r
| Kid's birthday party | R$ 8.000 | Personal | R$ 960 | R$ 300 | R$ 660 |\r
| Festa de 15 anos, 200 guests | R$ 30.000 | Personal | R$ 3.600 | R$ 500 | R$ 3.100 |\r
| Ticketed party, 1,000 people | R$ 45.000 | Personal | R$ 7.800 | R$ 700 | R$ 7.100 |\r
| Wedding, 150 guests | R$ 120.000 | Personal | R$ 14.400 | R$ 3.000 | R$ 11.400 |\r
| Corporate event, 300 people | R$ 500.000 | Business | R$ 50.000 plus the subscription | R$ 15.000 | R$ 35.000 or more |\r
| Convention, 10,000 a day | R$ 20 million or more | Enterprise | R$ 800.000 or more | a dedicated team | custom |\r
\r
Even the smallest event pays for its Guardian. The larger the event, the more the named human is worth to the organiser, and the more the commission can pay for them.\r
\r
---\r
\r
## 8. Regulation and trust\r
\r
**Our claim.** An events platform that holds money, handles personal data and lets agents sign is regulated three times over. We will treat each rule as a feature, not a cost, because trust is what we sell.\r
\r
- **Personal data (LGPD).** Guest lists, phone numbers, ID for meia-entrada and check-in data are personal data under Brazil's General Data Protection Law (Lei 13.709/2018). We collect only what an event needs, keep it only as long as needed, never sell it, and let every guest see and delete their data. We answer to the national authority, the ANPD.\r
- **Payments licensing.** Holding and moving client money needs Central Bank authorisation (Lei 12.865/2013 and its rules for payment institutions). We start on a licensed partner's rails, with client money segregated from ours, and apply for our own payment institution licence when volume justifies it. Advances are credit, so they will run through a licensed credit partner until we hold the right licence. Insurance is sold by a licensed insurer, with Bash as distributor, under the insurance regulator, SUSEP.\r
- **AI rules.** Brazil's AI bill (PL 2338/2023) is moving through Congress, and Europe's AI Act will apply when we arrive there. Whatever their final form, we will build to the same principles: people know when an agent acted, every agent action is logged, a Mandate limits what an agent may sign, the person signs anything over its limit, and a human answers for the outcome.\r
- **Consumers and events.** Our contracts follow the Consumer Defence Code (Código de Defesa do Consumidor) for personal events; ticketing follows the meia-entrada law (Lei 12.933/2013); every supplier payment has its nota fiscal.\r
\r
---\r
\r
## 9. Partners\r
\r
**Our claim.** We will build the event layer ourselves and partner for everything that is already solved, so the team spends its time on supply, money and the human layer.\r
\r
### Who we start with in 2027\r
\r
*Real companies, named for what each brings; Antonio's call (stage 8). Names in text only, no logos.*\r
\r
- **Celcoin.** Banking-as-a-service and Pix infrastructure, so event money sits in segregated accounts at a licensed institution until we hold our own licence.\r
- **Meta, through the WhatsApp Business Platform.** The channel for our first product, the quote assistant, because WhatsApp is where Brazilian suppliers already work.\r
- **Clicksign.** Electronic signatures with legal validity in Brazil, for every Standard contract, signed by people or by agents within their Mandate.\r
- **NFE.io.** Notas fiscais issued automatically for every supplier payment.\r
- **Polycam.** Phone-based 3D scanning, so our scan team can capture a venue in an afternoon in year one.\r
- **Anthropic.** The models behind the planner and the quote assistant, with a second model provider kept ready, so no single provider is a point of failure.\r
- **Climatempo.** Weather forecasts for outdoor events, feeding the live alerts that warn a Guardian about rain before the organiser notices.\r
- **Sebrae.** Training for small suppliers in going digital: profiles, price rules and contracts. Most of our supply is small businesses, and Sebrae already reaches them.\r
- **Abrape.** The events industry association: market data, and a voice for event businesses with the authorities.\r
\r
### Partnerships we expect to need\r
\r
As we grow, we will connect to the agent payment rails (Visa Intelligent Commerce, Google's AP2 and the Agentic Commerce Protocol) so outside agents can fund a Wallet within their Mandate; add an insurer for cancellation, rain and liability cover at checkout (2029); and work with city halls and fire departments on sending permit files directly (2032).\r
\r
*The 2035 partners, invented, are in "Bash in 2035".*\r
\r
---\r
\r
## 10. Competition\r
\r
**Our claim.** Many companies serve a piece of the event. Nobody connects verified supply, protected money, agents and a person who answers for it, for the long tail of events and suppliers.\r
\r
- **Sympla and Ingresse.** Ticketing and event pages in Brazil, with a strong brand among producers. No suppliers, no venues, no escrow; fees of 10% to 20%.\r
- **Eventbrite and Ticketmaster.** Ticketing with global reach, Ticketmaster now inside the big assistants. Tickets only, not suppliers or private events.\r
- **Wedding directories** (Casamentos.com.br, The Knot). Search traffic for weddings; contracting and payment happen elsewhere.\r
- **Lead sites** (GetNinjas and others). Sell leads to service providers, not outcomes, with no model of an event.\r
- **Agencies and cerimonialistas.** Relationships, taste and trust, but they do not scale and their tools are spreadsheets and WhatsApp. We will make them power users, not enemies.\r
- **General AI assistants.** They own the conversation, but need a reliable supply layer to act. We intend to be that layer.\r
\r
### The closest one: Cvent\r
\r
Cvent is building something that looks like our vision, with a 25-year head start, and we take it seriously. It has more than 34,000 customers and was taken private by Blackstone in a US$ 4.6 billion deal in 2023. In July 2026 it announced more than 70 product launches backed by a US$ 1 billion technology investment, including CventIQ Skills, which let AI agents run event workflows directly, among them from Claude and Salesforce Agentforce. It sourced US$ 16.5 billion of group business in 2024.\r
\r
Where we differ: Cvent serves enterprise planners, marketers and hotels; we start with everyone else. Cvent earns from software licences and hotel leads; we earn from the transaction and hold the money. Its network is hotel-centred; ours is the informal supply that runs on WhatsApp. It sells tools; we put a person on the hook for the outcome. Its 3D diagrams floor plans; our Studio checks the real room's infrastructure for suppliers and agents. And we are built for Brazil first, with Pix, meia-entrada and notas fiscais.\r
\r
We will not fight Cvent for enterprise meetings. We will win the segments it is not built for, become the best supply layer in Brazil and Latin America, and stay ready for either outcome: Cvent's agents booking Bash supply, or interest in buying us. If Cvent moves into payments and small events, our difference narrows to the money flow, the Guardians and local supply, so that is where we invest first.\r
\r
---\r
\r
## 11. The flywheel and the moats\r
\r
**Our claim.** Every completed event makes the next one cheaper, safer and more likely to happen on Bash, and what it leaves behind cannot be bought.\r
\r
The flywheel: more verified supply gives better options and better 3D; better options bring more organisers and agents; more organisers and agents mean more completed events; more completed events give better ratings and data; better ratings and data lower risk and prices; and lower risk attracts more supply.\r
\r
> **Visual 4: the flywheel.** *Placed here.* See "Visual notes".\r
\r
What it leaves behind are six moats:\r
\r
- **Verified supply.** Every venue and supplier checked in person, then kept current. A copycat starts with stale, unverified listings.\r
- **The venue twin library.** Thousands of measured twins with infrastructure data, slow and costly to replicate.\r
- **The money flow.** Deposits, tickets and payouts in one Wallet. Leaving means redoing contracts, payments and invoices.\r
- **Outcome data.** Ratings from paid, completed events and the history of real prices. It cannot be bought.\r
- **The agent default.** Once agents learn that jobs finish on Bash, they come back without being asked.\r
- **Human trust.** A named person on every event and, at the top, a team of former big-event organisers.\r
\r
---\r
\r
## 12. Go-to-market\r
\r
**Our claim.** Supply first, in one small area, until it is the obvious place to book there; then demand, from the people who plan the most events.\r
\r
Our first 24 months:\r
\r
| Months | What happens |\r
| --- | --- |\r
| 1 to 2 | Interview 50 suppliers and 30 organisers in Barra and Recreio; sign the payment partner. |\r
| 3 to 4 | The quote assistant, free, for 30 casas de festa and buffets; scan their venues. |\r
| 5 to 6 | The first 20 events through contracts and the Wallet, with a Guardian on each. |\r
| 7 to 12 | The planner, version one; 500 suppliers; partnerships with cerimonialistas. |\r
| 13 to 15 | Ticketing joins the Wallet; the first producers. |\r
| 16 to 18 | São Paulo, with the same supply-first playbook; the agent API and MCP server. |\r
| 19 to 21 | The first bookings made by agents; small corporate events and sports. |\r
| 22 to 24 | A seed round on bookings, revenue per booking and repeat use. |\r
\r
Demand comes in three waves. First, cerimonialistas and party planners: they plan many events a year and become our power users. Second, any small event in the area: festas de 15 anos, birthdays, formaturas, small corporate events, amateur tournaments such as a tennis open or a beach volleyball cup. Third, companies: executive assistants and HR teams in Rio, then agencies, then the agents those companies run.\r
\r
The number we steer by is money settled through the Wallet: it measures real trust, money that stayed on Bash. Around it we watch the share of bookings started by an agent (our thesis in one number), how often pairs who met on Bash book again on Bash (our leakage), events closed with no open incident, events per Guardian, and the time from brief to fully booked, which should be hours, not weeks.\r
\r
---\r
\r
## 13. Team and how it scales\r
\r
**Our claim.** Bash needs three kinds of people from the start (product and AI, payments and operations, events), and a team that grows with the human layer, not ahead of it.\r
\r
We are three founders: one who builds product and AI, one from payments and operations, and one who has produced events in Rio for a decade and knows its suppliers by name. In 2027 our first hires are a Guardian lead, a payments and compliance lead, two engineers, and a scan and verification team of two who visit every venue we list.\r
\r
The team scales in three layers:\r
\r
- **Product and engineering** stays small and grows with the platform, not with the number of events.\r
- **Supply** (verification, scans, supplier success) grows with each new city, which opens with the same playbook and a small local team.\r
- **The human layer** (Guardians and the ops centre) grows with events, but more slowly every year, as agents take the routine work. From 2031, Bash Enterprise will bring former big-event organisers onto the payroll.\r
We hire Guardians from the trade: producers, cerimonialistas, venue managers. They know what a bad night looks like.\r
\r
---\r
\r
## 14. Risks, and how we handle each\r
\r
**Our claim.** Each serious risk has a specific answer built into the product, not just a plan to deal with it later.\r
\r
- **Off-platform deals.** Organisers find a supplier on Bash and close on WhatsApp. *Our answer:* the organiser pays no fee, so going around Bash saves them nothing and loses the protected Wallet, the Guardian and the insurance. Suppliers pay about 5% on their own repeat clients; ratings count only for work done on Bash; contact details are shared after the contract, not before; and the free tools only work for events on Bash.\r
- **Cold start.** No supply, no buyers; no buyers, no supply. *Our answer:* supply first in one dense area, with the free quote assistant and free scans as the wedge, and cerimonialistas as the first power users.\r
- **Assistants become gatekeepers.** The big assistants own demand and charge for placement. *Our answer:* own what they cannot (verified supply, holds, the money flow, people), be the best-documented API and MCP server from 2028.\r
- **Payment regulation.** Holding client money needs a licence. *Our answer:* a licensed partner from day one, and our own licence when volume justifies it.\r
- **Supply quality and no-shows.** A wrong listing causes a physical failure on the day. *Our answer:* verification in person, ratings only from completed events, a backup supplier network with the 24/7 ops centre, and money released only on delivery.\r
- **Human costs that do not scale.** Guardians turn us into an agency. *Our answer:* pooled Guardians on small events, AI doing the routine work, named Guardians only where the Supplier commission or a Business or Enterprise plan pays for them, and events per Guardian measured every month.\r
- **Liability.** Who pays when something goes wrong? *Our answer:* clear Standard contracts in which Bash is the intermediary, not the producer (except on Enterprise); insurance at checkout from 2029; professional liability cover for Bash.\r
- **Big-event execution.** One failed large event damages the brand. *Our answer:* large events only from 2030 and major ones from 2031, as co-producer on mid-size events first, with former big-event organisers hired to lead.\r
- **A slower AI timeline.** If agents arrive later than we think, the thesis is late. *Our answer:* the product works for people today. Agents make it bigger; they are not needed for it to work.\r
- **Fraud.** Fake suppliers, stolen cards, invented disputes. *Our answer:* in-person verification, money held until delivery, proof of delivery for every milestone, and the Guardian as the person who looks.\r
\r
---\r
\r
## 15. Roadmap, 2027 to 2035\r
\r
**Our claim.** Start small and deep, learn from every event, and add size, cities and features step by step. Every milestone here is a plan, not a promise; the targets are ours to beat or revise.\r
\r
- **2027, Rio.** The payment partner, the quote assistant, the first scans, the first events through the Wallet by mid-year, the planner and the Standard contracts. Small events of any type. *Target: 500 suppliers, 1,000 events, R$ 5 million of bookings, two Guardians.*\r
- **2028, Rio and São Paulo.** Ticketing joins the Wallet; the agent API and MCP server, version one; the 3D Studio opens to suppliers; a seed round. Medium events open. *Target: 3,000 suppliers, 6,000 events, R$ 40 million.*\r
- **2029, the trust layer.** Insurance at checkout, advances to suppliers, the full 3D Studio with feasibility checks and photoreal renders on request, ratings from more than 10,000 completed events. *Target: 8,000 suppliers, 15% of bookings started by agents, R$ 150 million.*\r
- **2030, agents arrive.** Agents book end to end within Mandates; every Brazilian state capital; large events open; pooled Guardians handle 60 events a month. *Target: 30% of bookings by agents, R$ 500 million.*\r
- **2031, Bash Enterprise.** A big-events team of former organisers; our own payment institution licence; venues scan themselves; major events open; Buenos Aires and Santiago. *Target: R$ 1.1 billion, the first event above R$ 40 million.*\r
- **2032 to 2034, Latin America.** Bogotá and Mexico City; permits sent from Bash to city halls; conventions at full scale. *Target: from R$ 2 billion to R$ 5.4 billion.*\r
- **2035, global.** Most bookings start with an agent; every venue has a twin; every payment goes through the Wallet; a person still answers for every event. The first European cities, starting with Portugal, then Spain, France and England. *Target: about R$ 8 billion of bookings, about R$ 700 million of revenue, more than 60% of bookings by agents.*\r
\r
> **Visual 5: the roadmap.** *Placed here.* See "Visual notes".\r
\r
---\r
\r
## 16. What we ask of ourselves\r
\r
*A short closing section of the founders' part, before the sources.*\r
\r
We are building something that will only work if three things are true at once: agents become the main buyers of events, the physical world they buy from can be made trustworthy, and people still want a person to answer for the night. We think all three are true. If we are wrong about the first, Bash is still a better way for people to make events. If we are wrong about the second, no one can build this. We are betting that the third will never be wrong.\r
\r
Every event on Bash should end the same way: paid, rated, and with no one left holding the phone.\r
\r
*The founders of Bash, Rio de Janeiro, January 2027*\r
\r
---\r
\r
## Sources\r
\r
*Small type, numbered. Research synthesised with AI from company filings, trade bodies and trade press. Figures beyond the reported ones are the founders' assumptions, stated as such in the text. URLs from the founding document's Sources list.*\r
\r
1. Abrape, R$ 141.1 billion projection for 2025. abrape.com.br\r
2. Abrape, employment in the events sector. abrape.com.br\r
3. Diário do Rio, Rock in Rio 2026 in numbers.\r
4. Live Nation Entertainment, full year 2025 results.\r
5. CTS Eventim, 2025 results.\r
6. Cvent, group sourcing volume record, 2024.\r
7. Cvent, hotel group sales and RFP response statistics.\r
8. Hotel Online, 20 statistics for hotel group sales teams.\r
9. Amex GBT, Meetings and Events Forecast 2026.\r
10. The Knot Worldwide, 2026 Real Weddings Study.\r
11. CNM, Économie des festivals 2024.\r
12. Events Industry Council and Oxford Economics, the global economic significance of business events (PCMA).\r
13. UFI, Global Exhibition Industry Report 2026.\r
14. Lumency and IEG, global sponsorship trends.\r
15. StubHub, annual report (10-K) 2025.\r
16. Ticketmaster, its app in ChatGPT.\r
17. Visa Intelligent Commerce, explained.\r
18. The state of agentic commerce.\r
19. Sympla, meia-entrada rules.\r
20. Tikzet, ticket service fees in Brazil.\r
21. Instituto Itinerante, alternatives to Sympla and payout timing.\r
22. Cvent, CONNECT 2026: 70+ innovations and a US$ 1 billion investment.\r
23. Business Wire, CventIQ Skills for AI agents.\r
24. Business Travel News Europe, Cvent's technology roadmap.\r
25. Cvent, Event Diagramming: 13,000 customers.\r
26. Cvent, company overview.\r
27. Yahoo Finance, Blackstone and Cvent.\r
28. Cvent's acquisitions of Reposite and Wedding Spot.\r
29. Brazil, Lei 13.709/2018 (LGPD); Lei 12.865/2013 (payment arrangements and institutions); Lei 12.933/2013 (meia-entrada); PL 2338/2023 (the AI bill).\r
\r
*Sources 1 to 28 link to the URLs in \`docs/founding-document.html\`; source 29 links to the official texts at planalto.gov.br and camara.leg.br. Ticket 68 wires the links.*\r
\r
---\r
\r
## Bash in 2035\r
\r
*A new part, set apart from the founders' memo (a full-width band or a change of ground), with its own heading in the table of contents. Written by Bash in 2035, present tense.*\r
\r
**Lead.** Eight years later, here is where events stand, how agents changed the way they are bought, and what Bash has become. The founders' targets were guesses; some we missed, some we beat. These are the numbers now.\r
\r
### The market now\r
\r
Brazilians now spend about R$ 230 billion a year on events, and about R$ 110 billion of that is contracted supply: venues, food, bars, sound, light, decoration, security, power, staff. Across Latin America the contracted market is roughly twice Brazil's; in Europe, where we are just arriving, it is many times larger again.\r
\r
The segments have not changed much in kind. They have changed in how they buy:\r
\r
- **Private celebrations** (festas de 15 anos, birthdays, weddings, formaturas) are still the most numerous events and about four in ten of the reais booked on Bash. They are where an organiser most wants a person to call.\r
- **Corporate events** (offsites, launches, conferences, training days) are about a third of bookings, and the segment most bought by agents: a company agent with a Mandate books a two-day offsite in under an hour.\r
- **Ticketed parties and sports** (producers' monthly parties, amateur and professional tournaments) are about a sixth, and the segment where ticket money paying suppliers from one Wallet changed the most.\r
- **Major events** (conventions, festivals, large tournaments) are fewer than one in a thousand events but about a tenth of bookings, run by Bash Enterprise.\r
\r
### How agents changed buying\r
\r
Six in ten bookings on Bash now start with an agent, and the act of buying changed with them.\r
\r
- **The request for proposals is gone.** An agent no longer emails three venues and waits. It asks for everything that fits the date, the guests and the budget, gets live answers from verified supply, and negotiates with the venue's and suppliers' own agents inside a Mandate. "Who answered first?" became "who has delivered?"\r
- **The brief got shorter.** People say what they want in a sentence or a voice note. The plan, the budget split and the supplier requirements come back whole. The median event on Bash goes from brief to fully booked in under a day.\r
- **Suppliers have agents too.** Most of our suppliers answer through their own agents, set by their price rules and calendars.\r
- **Outcomes beat advertising.** Agents read verified capacity, live calendars and ratings from paid events, not slogans. A small buffet with a perfect record now beats a big one with a big ad budget.\r
- **People still sign the big things.** Agents book within their limits; anything over a Mandate comes back to a person.\r
\r
### The business at scale\r
\r
In 2034, R$ 8 billion was booked through Bash: 110,000 events, with 38,000 verified venues and suppliers in 32 cities in 6 countries. 21,000 venues have a twin.\r
\r
Revenue was about R$ 720 million, roughly 9% of bookings:\r
\r
- **Supplier commission**, about R$ 560 million. Most suppliers now pay 10%, being verified or high volume, and much of the volume is repeat clients at about 5% or on Enterprise terms.\r
- **Business and Enterprise plans**, about R$ 80 million, from about 4,000 companies and the big events.\r
- **Advances and insurance**, about R$ 50 million. Advances start at 1.2% a month; insurance is bound at checkout on about half of all events.\r
- **Ticket fees**, about R$ 30 million, free on most events that already pay Bash another way.\r
\r
Organisers on Personal still pay R$ 0 in fees. Ana's festa de 15 anos shows the model at the size of one family: R$ 122.500 booked, R$ 0 in fees for Ana, R$ 109.040 to her twelve suppliers, and R$ 13.460 of Supplier commission, which pays for her named Guardian, the ops centre on the night and the protection on every payment.\r
\r
The human layer is our largest cost and our reason to exist: Guardians and the ops centre cost about a third of revenue, down from more than half in our first years. Bash has been profitable since 2032.\r
\r
### The Guardians in 2035\r
\r
Every one of the 110,000 events had a person who answered for it.\r
\r
- **1,400 Guardians** and one 24/7 ops centre across three time zones.\r
- **About 80 pooled Guardians** for the small personal events, each following about 80 a month, against 25 in 2027.\r
- **About 320 named Guardians** for personal events above R$ 50.000, each with five to ten events a month.\r
- **About 1,000 people in Guardian teams** for Business companies and Bash Enterprise, many of them former producers and big-event organisers.\r
- **99.4% of events** close with no open incident.\r
- **Under an hour** to a replacement supplier in every city we serve, from a backup network that is already booked.\r
\r
The 1,000th Guardian joined in November 2033. We still hire them from the trade.\r
\r
### Partners in 2035\r
\r
*Invented companies, standing for partnerships that only exist in 2035; marked here as invented for the build, not on the page. The 2027 partners stay in the founders' part.*\r
\r
- **Plateia.** Audience response for business events. With the audience's opt-in, a speaker sees one curve of the room's attention through a presentation, aggregated across everyone who agreed: no one is identified, no images are kept, and nothing is stored beyond the curve. It is a trust point: the room learns, and no person is watched.\r
- **Abrigo Seguros.** Rain insurance that pays itself: if more than 10 mm falls on an outdoor event in its hours, the payout reaches the Wallet before the organiser asks.\r
- **Volt Móvel.** A shared network of mobile power across our cities, so a venue's circuits are never the limit and a failed generator is replaced from the nearest one.\r
- **Rota Crew.** A network of certified event crew (bartenders, security, stagehands, first aid) booked by the hour, with call times read straight from the run sheet.\r
- **Gêmeo.** The open standard for venue twins that venues use to scan themselves, so a twin made for Bash can be read by any agent.\r
\r
### Where Bash stands\r
\r
Bash is the default place where agents and people make events real in Brazil and Latin America, and it has just arrived in Europe: Lisbon opened in January 2035, with Madrid, Paris and London next. We carry about a tenth of the contracted event supply in the cities we serve.\r
\r
Cvent remains strong in enterprise meetings and hotels, and its agents now book Bash supply in Brazil. The big assistants send their users' events to us rather than build their own event layer: verified supply, held money and people on the night cannot be generated.\r
\r
What did not change is the line we wrote in 2027. AI plans, Bash makes it real, and a person answers for it. Every one of our 110,000 events last year had one.\r
\r
*Bash, Rio de Janeiro, 2035*\r
\r
---\r
\r
## Visual notes\r
\r
*The five visuals are drawn in code in the Site's style (no images), and print into the PDF. Each sits where its marker is in the text above.*\r
\r
1. **Market sizing** (section 2, after the table). Nested shapes, largest to smallest: the world's contracted event supply (US$ 0.5 to 1 trillion), Brazil's (R$ 55 to 85 billion), Rio and São Paulo (R$ 10 to 18 billion), Bash's aim for 2030 (R$ 300 to 600 million) and for 2035 (about R$ 8 billion). Each shape names its layer and figure; the 2035 aim is the one accent colour. A small tag says which figures are reported and which are assumptions.\r
2. **The money flow** (section 7, after the two examples). The private party as a flow from left to right: the organiser's R$ 30.000 into the Wallet, out to the venue, buffet, bar, sound and decoration, with the R$ 3.600 Supplier commission split off to Bash, and a "no fee" label on the organiser. Optionally a second small flow for the ticketed party (ticket buyers R$ 80.000 plus the R$ 2.400 fee, suppliers R$ 39.600, Bash R$ 5.400 plus the fee, the producer's R$ 35.000 margin). Shows that the organiser pays the supplier's price and nothing more.\r
3. **The event lifecycle** (section 4, after "The lifecycle"). The five phases as a horizontal rail (Plan, Book, Pay, Run, Wrap up), the same names and order as the Platform's sidebar, each with its steps below (Brief, Plan, Design · Hold, Contract · Fund, Sell, Pay · Run · Finalise, Learn, Repeat) and a line for who acts: the agent drafts, the supplier confirms, the Guardian answers.\r
4. **The flywheel** (section 11). Six nodes on a circle with arrows between them: more verified supply, better options and 3D, more organisers and agents, more completed events, better ratings and data, lower risk and prices. The six moats sit beside it as short labels, not inside the circle.\r
5. **The roadmap** (section 15). A timeline from 2027 to 2035 with one row per track (cities, event sizes, product, money, agents' share of bookings) and the yearly booking targets as a small line rising from R$ 5 million to R$ 8 billion. In the founders' voice it is a plan, so its labels are targets.\r
\r
---\r
\r
## Check against the Platform and the Site\r
\r
*The light check the ticket asks for: main ideas only, figures need not match.*\r
\r
| Idea in the memo | Where it shows today |\r
| --- | --- |\r
| Five phases: Plan, Book, Pay, Run, Wrap up | The Platform's sidebar Event phases; How it works' phase rail |\r
| The planner drafts the event; nothing is booked until a person says so | The Agent's draft, where the Tour starts; Home's "Your agent drafts it. You decide." |\r
| Bash's Choice: best rated of what fits, then cheapest, with a reason | The Marketplace's Bash's Choice tag and match score |\r
| Standard contract signed on request, countersigned on confirmation; sinais for some suppliers | Feature status (Not booked, Awaiting confirmation, Sinal needed, Ready) |\r
| Wallet: deposit once, pay on each contract's rule, withdraw any amount, with a warning | The Wallet screen; Payment rules (Before, At the start, After, Split); Payment modes (Automatic, Ask me first, Pay everything now) |\r
| A Guardian on every event, pooled under R$ 50.000, named above, teams on Business and Enterprise | The Guardian card and its tip (the smaller sound system); Pricing's plans |\r
| Checking the plan against itself (sound against the venue's power) | The Guardian's tip in the Tour; How it works' requirements graph |\r
| The Mandate | The Platform's Mandate; For agents' Mandate band |\r
| 3D Studio and venue twins, a scan team, "not scanned yet" | The 3D Studio from the Studio preview; venues without a twin read as not scanned |\r
| Supplier commission inside the price, R$ 0 for organisers on Personal | Pricing's "How Bash earns" and Ana's worked example (R$ 13.460) |\r
| Notas fiscais per payment, exports | The Platform's Wrap up (notas fiscais, CSV export) |\r
| 2035 figures (R$ 8 billion, 110,000 events, 38,000 suppliers, 21,000 twins, 6 in 10 by agents, 1,400 Guardians, 32 cities, Lisbon) | The Site's figures list, Home's "Bash today", Our story |\r
| Milestones (payment partner 2027, API 2028, insurance 2029, licence 2031, Lisbon 2035) | Our story's timeline |\r
\r
Differences, left on purpose: the founders' 2027 targets are plans, and "Bash in 2035" says where they were missed or beaten (for example, the founders hoped for about 120 small events a month per pooled Guardian; in 2035 it is about 80). The founders' unit economics use round illustrative events; the 2035 part uses Ana's real Demo numbers (R$ 122.500, R$ 13.460), as Pricing does.\r
`,_=e=>e.map(e=>e.text).join(``);function v(e){let t=[],n=/\*\*(.+?)\*\*|\*(\S(?:.*?\S)?)\*/g,r=0;for(let i of e.matchAll(n)){let n=i.index??0;n>r&&t.push({text:e.slice(r,n)}),t.push(i[1]===void 0?{text:i[2],italic:!0}:{text:i[1],bold:!0}),r=n+i[0].length}return r<e.length&&t.push({text:e.slice(r)}),t}var y=/^(-|\d+\.)\s+(.*)$/,ee=/^>\s*\*\*Visual (\d+): (.+?)\.\*\*/,b=/^\*([^*].*[^*])\*$/,x=e=>e.trim().replace(/^\||\|$/g,``).split(`|`).map(e=>v(e.trim()));function S(e){let t=e.split(/\r?\n/),n=[],r=0;for(;r<t.length;){let e=t[r].trim();if(e===``){r++;continue}let i=/^(#{2,3})\s+(.*)$/.exec(e);if(i){n.push({kind:`heading`,level:i[1].length,text:i[2]}),r++;continue}if(e===`---`){n.push({kind:`rule`}),r++;continue}let a=ee.exec(e);if(a){n.push({kind:`visual`,number:Number(a[1]),title:a[2]}),r++;continue}if(e.startsWith(`|`)){let e=[];for(;r<t.length&&t[r].trim().startsWith(`|`);)e.push(t[r++].trim());let[i,,...a]=e;n.push({kind:`table`,head:x(i),rows:a.map(x)});continue}let o=y.exec(e);if(o){let e=o[1]!==`-`,i=[],a;for(;r<t.length&&(a=y.exec(t[r].trim()))&&a[1]!==`-`===e;)i.push(v(a[2])),r++;n.push({kind:`list`,ordered:e,items:i});continue}let s=[e];for(r++;r<t.length;){let e=t[r].trim();if(e===``||/^(#{2,3}\s|---$|\||>|-\s|\d+\.\s)/.test(e))break;s.push(e),r++}let c=s.join(` `),l=b.exec(c);n.push(l&&!l[1].includes(`*`)?{kind:`note`,text:l[1]}:{kind:`paragraph`,runs:v(c)})}return n}var te=/^(The founders of Bash|Bash, Rio de Janeiro)/,C=[`https://www.abrape.com.br/abrape-preve-r-141-bilhoes-em-consumo-e-forte-expansao-de-empregos-no-setor-de-eventos-em-2025/`,`https://www.abrape.com.br/geracao-de-empregos-do-setor-de-eventos-e-tres-vezes-maior-que-a-media-nacional/`,`https://diariodorio.com/agenda/2026/09/13/rock-in-rio-confirma-volta-em-2028-apos-edicao-de-chuva.html`,`https://news.livenationentertainment.com/news/live-nation-entertainment-full-year-and-fourth-quarter-2025-results`,`https://www.investegate.co.uk/announcement/eqs/cts-eventim-ag-co-kgaa--0eee/eqs-news-cts-eventim-exceeds-eur-3-billion-i-/9494538`,`https://www.cvent.com/en/press-release/cvent-group-sourcing-volume-sets-new-record-2024`,`https://www.cvent.com/en/blog/hospitality/hotel-group-sales`,`https://www.hotel-online.com/news/20-stats-every-hotel-group-sales-team-should-know-to-prepare-for-2027`,`https://explorer.amexglobalbusinesstravel.com/rs/346-POJ-129/images/ME-Forecast-2026.pdf`,`https://www.theknotww.com/press-releases/the-knot-worldwide-unveils-2026-real-weddings-study`,`https://cnm.fr/wp-content/uploads/2025/07/CNM_Economie-des-festivals-2024_Publication.pdf`,`https://www.pcma.org/eic-global-economic-significance-business-events/`,`https://worldofexpos.com/wp-content/uploads/2026/04/Global_Exhibition_Industry_Report_2026_Real_Data_v2.pdf`,`https://lumency.co/2025/01/22/global-sponsorship-trends-report/`,`https://www.sec.gov/Archives/edgar/data/1337634/000162828026014844/stub-20251231.htm`,`https://business.ticketmaster.com/ticketmaster-drives-a-new-era-of-ai-powered-event-discovery-with-app-in-chatgpt/`,`https://stellagent.ai/insights/visa-intelligent-commerce-vic-explained`,`https://agenticplug.ai/current-state-of-agentic-commerce`,`https://ajuda.sympla.com.br/hc/pt-br/articles/360026413972-Meia-entrada-confira-tudo-o-que-voc%C3%AA-precisa-saber-para-produzir-seu-evento`,`https://www.tikzet.com/blog/taxa-de-servico-ingressos-brasil/`,`http://institutoitinerante.com.br/blog/vender-ingressos-online-sem-sympla-alternativas/`,`https://www.cvent.com/en/press-release/cvent-unveils-more-70-product-innovations-cvent-connect-2026-backed-1-billion`,`https://secure.businesswire.com/news/home/20260714846533/en/Cvent-Unveils-More-Than-70-Product-Innovations-at-Cvent-CONNECT-2026-Backed-by-%241-Billion-Technology-Investment`,`https://www.businesstravelnewseurope.com/Meetings/Cvent-tech-roadmap-Candy-Land-of-AI-upgrades-2146504646`,`https://www.cvent.com/en/press-release/cvent-event-diagramming-proves-its-value-planners-gain-confidence-and-venues-get-more`,`https://cvent.com/en/company-overview`,`https://finance.yahoo.com/news/blackstone-acquires-cvent-stake-vista-164940982.html`,`https://www.wikiwand.com/en/articles/Cvent`,[`https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm`,`https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12865.htm`,`https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12933.htm`,`https://www25.senado.leg.br/web/atividade/materias/-/materia/157233`]];function ne(e,t){if(typeof t==`string`)return[{text:_(e),url:t}];let n=_(e).replace(/\.$/,``).split(`; `);if(n.length!==t.length)throw Error(`founding-memo.md: a source's parts and links differ in number`);return n.map((e,n)=>({text:e,url:t[n]}))}var re=e=>`memo-`+e.normalize(`NFD`).replace(/[̀-ͯ]/g,``).toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``);function ie(e){let t=[];for(let n of e)n.kind===`heading`&&n.level===2?t.push({title:n.text,blocks:[]}):t.at(-1)?.blocks.push(n);return t}function w(e){return e.flatMap(e=>e.kind===`rule`?[]:e.kind===`note`?te.test(e.text)?[{kind:`signature`,text:e.text}]:[]:e.kind===`paragraph`&&e.runs[0]?.bold&&e.runs[0].text===`Our claim.`?[{kind:`claim`,runs:e.runs.slice(1)}]:[e])}function T(e){if(e.kind!==`paragraph`||!e.runs[0]?.bold)throw Error(`founding-memo.md: expected a paragraph with a bold lead`);return{lead:e.runs[0].text,body:e.runs.slice(1)}}function ae(e){let t=ie(S(e)),n=e=>{let n=t.find(t=>t.title===e);if(!n)throw Error(`founding-memo.md: no "## ${e}"`);return n},r=n(`Cover`).blocks,i=new Map;for(let e of r)if(e.kind===`list`)for(let t of e.items)i.set(t[0].text.replace(/:$/,``),_(t.slice(1)).trim());let a=e=>{let t=[...i.keys()].find(t=>t.startsWith(e));if(!t)throw Error(`founding-memo.md: no cover field "${e}"`);return i.get(t)},o=r.findIndex(e=>e.kind===`heading`&&e.text.startsWith(`Published note`)),s=w(r.slice(o+1)).flatMap(e=>e.kind===`paragraph`?[e.runs]:[]),c=w(n(`The memo in two minutes`).blocks).map(T),l=c.pop();if(!l)throw Error(`founding-memo.md: an empty summary`);let u=t.flatMap(e=>{let t=/^(\d+)\.\s+(.*)$/.exec(e.title);return t?[{id:re(t[2]),number:t[1],title:t[2],blocks:w(e.blocks)}]:[]}),d=n(`Sources`).blocks.find(e=>e.kind===`list`),f=d?.kind===`list`?d.items:[];if(f.length!==C.length)throw Error(`founding-memo.md: the sources and their links differ in number`);let p=f.map((e,t)=>({number:t+1,links:ne(e,C[t])})),[m,...h]=w(n(`Bash in 2035`).blocks),g={id:`memo-bash-in-2035`,title:`Bash in 2035`,lead:T(m).body,blocks:h};return{cover:{eyebrow:a(`Eyebrow`),title:a(`Title`),placeAndDate:a(`Place and date`),tagline:a(`Tagline`),readingTime:a(`Reading time`),fiction:a(`Fiction line`),buttons:a(`Buttons`).split(` · `)},publishedNote:s,summary:c,oneLine:l,sections:u,sources:{id:`memo-sources`,list:p},bash2035:g}}var E=ae(g),D=r(),oe={1:{alt:`Market sizing, as nested layers from largest to smallest. The world's contracted event supply: US$ 0.5 to 1 trillion of bookings a year. Within it, Brazil's: R$ 55 to 85 billion. Within Brazil, Rio de Janeiro and São Paulo, the serviceable market: R$ 10 to 18 billion. Within that, Bash's aim for 2030: R$ 300 to 600 million. Beside Brazil, the accent: Bash's aim for 2035, about R$ 8 billion, about a tenth of Brazil's contracted supply plus Latin America and a first step into Europe. Every layer is the founders' estimate, built on reported anchors: business events worldwide (Events Industry Council and Oxford Economics) and Brazil's R$ 141.1 billion of event consumption (Abrape).`,Drawing:se},2:{alt:`The money flow. A private party on Personal: the organiser pays R$ 30.000 and no fee into the event's Wallet, held at a licensed partner. The Wallet pays the venue, buffet, bar, sound and decoration on each contract's rule (a sinal, at the start or after), by Pix. Suppliers receive R$ 26.400; the 12% Supplier commission, R$ 3.600, is already inside their prices and goes to Bash. A ticketed party: buyers pay R$ 82.400 (R$ 80.000 of tickets plus a R$ 2.400 fee). Suppliers receive R$ 39.600, Bash earns R$ 7.800 (R$ 5.400 of commission plus the fee), and the producer withdraws a R$ 35.000 margin.`,Drawing:ue},3:{alt:`The event lifecycle in five phases. Plan: brief, plan, design. Book: hold, contract. Pay: fund, sell, pay. Run: run. Wrap up: finalise, learn, repeat. Who acts: the agent drafts, through Plan and Book; the supplier confirms, from Book to Run; the Guardian answers, through every phase.`,Drawing:fe},4:{alt:`The flywheel, six steps in a circle: more verified supply gives better options and 3D; better options bring more organisers and agents; they mean more completed events; completed events give better ratings and data; better ratings and data lower risk and prices; lower risk attracts more verified supply. What it leaves behind, six moats: verified supply, the venue twin library, the money flow, outcome data, the agent default and human trust.`,Drawing:pe},5:{alt:`The roadmap from 2027 to 2035, as targets. Bookings a year: R$ 5 million in 2027, R$ 40 million in 2028, R$ 150 million in 2029, R$ 500 million in 2030, R$ 1.1 billion in 2031, R$ 2 billion in 2032, R$ 5.4 billion in 2034 and about R$ 8 billion in 2035. Cities: Rio in 2027, São Paulo in 2028, every Brazilian state capital in 2030, Buenos Aires and Santiago in 2031, Bogotá and Mexico City from 2032, Europe from Portugal in 2035. Event sizes: small in 2027, medium in 2028, large in 2030, major in 2031. Product: the quote assistant and the planner in 2027; ticketing and the agent API and MCP server in 2028; the full 3D Studio in 2029; agents booking end to end in 2030; venues scanning themselves in 2031; permits sent to city halls from 2032; every venue with a twin in 2035. Money: the payment partner and the Wallet in 2027; a seed round in 2028; insurance and advances in 2029; Bash's own payment licence in 2031; every payment through the Wallet in 2035. Share of bookings started by an agent: 15% in 2029, 30% in 2030, more than 60% in 2035.`,Drawing:he}},O={name:`World`,what:`Contracted event supply`,figure:`US$ 0.5 to 1 trillion`,tone:`world`,inside:[{name:`Brazil`,what:`Contracted event supply`,figure:`R$ 55 to 85 billion`,tone:`brazil`,inside:[{name:`Rio and São Paulo`,what:`What we can serve`,figure:`R$ 10 to 18 billion`,tone:`serviceable`,inside:[{name:`Our aim, 2030`,what:`2% to 4% of what we can serve`,figure:`R$ 300 to 600 million`,tone:`aim`}]}]},{name:`Our aim, 2035`,what:`A tenth of Brazil, plus Latin America and a first step into Europe`,figure:`about R$ 8 billion`,tone:`accent`}]};function k({layer:e}){return(0,D.jsxs)(`div`,{className:`mv-market-layer is-${e.tone}`,children:[(0,D.jsxs)(`p`,{className:`mv-market-label`,children:[(0,D.jsx)(`span`,{className:`mv-market-layer-name`,children:e.name}),(0,D.jsx)(`span`,{className:`mv-market-figure`,children:e.figure}),(0,D.jsx)(`span`,{className:`mv-market-what`,children:e.what})]}),e.inside?.map(e=>(0,D.jsx)(k,{layer:e},e.name))]})}function se(){return(0,D.jsxs)(`div`,{className:`mv-market`,children:[(0,D.jsx)(`p`,{className:`mv-kicker`,children:`Bookings a year · not to scale`}),(0,D.jsx)(k,{layer:O}),(0,D.jsxs)(`p`,{className:`mv-tag`,children:[(0,D.jsx)(`span`,{className:`mv-tag-dot`}),`Every layer is our estimate, built on reported anchors: business events worldwide (EIC and Oxford Economics) and Brazil's R$ 141.1 billion (Abrape).`]})]})}var A=[{name:`Venue`,share:30},{name:`Buffet`,share:35},{name:`Bar`,share:15},{name:`Sound`,share:10},{name:`Decoration`,share:10}],j=[{name:`Suppliers`,value:39600,tone:`supplier`},{name:`Bash, commission`,value:5400,tone:`bash`},{name:`Bash, ticket fee`,value:2400,tone:`fee`},{name:`Producer's margin`,value:35e3,tone:`producer`}],M=j.reduce((e,t)=>e+t.value,0),N=3e4,ce=.12,le=Math.max(...A.map(e=>e.share));function ue(){return(0,D.jsxs)(`div`,{className:`mv-money`,children:[(0,D.jsx)(`p`,{className:`mv-kicker`,children:`A festa de 15 anos on Personal`}),(0,D.jsxs)(`div`,{className:`mv-money-flow`,children:[(0,D.jsxs)(`div`,{className:`mv-money-node`,children:[(0,D.jsx)(`span`,{className:`mv-money-role`,children:`Organiser`}),(0,D.jsx)(`span`,{className:`mv-money-amount`,children:t(N)}),(0,D.jsx)(`span`,{className:`mv-money-pill`,children:`No fee`})]}),(0,D.jsx)(P,{}),(0,D.jsxs)(`div`,{className:`mv-money-node is-wallet`,children:[(0,D.jsx)(`span`,{className:`mv-money-role`,children:`The event's Wallet`}),(0,D.jsx)(`span`,{className:`mv-money-amount`,children:t(N)}),(0,D.jsx)(`span`,{className:`mv-money-note`,children:`Held in a segregated account at a licensed partner`}),(0,D.jsx)(`span`,{className:`mv-money-states`,children:`funded · committed · due · released · closed`})]}),(0,D.jsx)(P,{label:`On each contract's rule: a sinal, at the start or after, by Pix`}),(0,D.jsxs)(`div`,{className:`mv-money-suppliers`,children:[A.map(({name:e,share:t})=>(0,D.jsxs)(`div`,{className:`mv-money-supplier`,children:[(0,D.jsx)(`span`,{className:`mv-money-supplier-name`,children:e}),(0,D.jsxs)(`span`,{className:`mv-money-bar`,style:{"--width":`${t/le*100}%`},children:[(0,D.jsx)(`span`,{className:`mv-money-bar-paid`}),(0,D.jsx)(`span`,{className:`mv-money-bar-cut`})]})]},e)),(0,D.jsxs)(`p`,{className:`mv-money-split`,children:[(0,D.jsxs)(`span`,{children:[(0,D.jsx)(`span`,{className:`mv-key is-supplier`}),`Suppliers receive `,(0,D.jsx)(`strong`,{children:t(N*.88)})]}),(0,D.jsxs)(`span`,{children:[(0,D.jsx)(`span`,{className:`mv-key is-bash`}),`Bash `,(0,D.jsx)(`strong`,{children:t(N*ce)}),`, 12% inside each price`]})]})]})]}),(0,D.jsxs)(`p`,{className:`mv-kicker mv-money-second`,children:[`A ticketed party: where the buyers' `,t(M),` goes`]}),(0,D.jsx)(`div`,{className:`mv-money-stack`,children:j.map(e=>(0,D.jsx)(`span`,{className:`mv-money-stack-part is-${e.tone}`,style:{"--share":e.value/M*100}},e.name))}),(0,D.jsx)(`ul`,{className:`mv-money-legend`,children:j.map(e=>(0,D.jsxs)(`li`,{children:[(0,D.jsx)(`span`,{className:`mv-key is-${e.tone}`}),e.name,` `,(0,D.jsx)(`strong`,{children:t(e.value)})]},e.name))}),(0,D.jsx)(`p`,{className:`mv-tag`,children:`The organiser pays the suppliers' prices and nothing more. Supplier split illustrative.`})]})}function P({label:e}){return(0,D.jsxs)(`div`,{className:`mv-arrow`,children:[(0,D.jsx)(l,{size:20,strokeWidth:1.75}),e&&(0,D.jsx)(`span`,{children:e})]})}var F=[{name:`Plan`,steps:[`Brief`,`Plan`,`Design`]},{name:`Book`,steps:[`Hold`,`Contract`]},{name:`Pay`,steps:[`Fund`,`Sell`,`Pay`]},{name:`Run`,steps:[`Run`]},{name:`Wrap up`,steps:[`Finalise`,`Learn`,`Repeat`]}],de=[{who:`The agent drafts`,from:1,to:2,tone:`agent`},{who:`The supplier confirms`,from:2,to:4,tone:`supplier`},{who:`The Guardian answers`,from:1,to:5,tone:`guardian`}];function fe(){return(0,D.jsxs)(`div`,{className:`mv-life`,children:[(0,D.jsx)(`ol`,{className:`mv-life-rail`,children:F.map((e,t)=>(0,D.jsxs)(`li`,{className:`mv-life-phase`,children:[(0,D.jsx)(`span`,{className:`mv-life-dot`,children:t+1}),(0,D.jsx)(`span`,{className:`mv-life-name`,children:e.name}),(0,D.jsx)(`ul`,{className:`mv-life-steps`,children:e.steps.map(e=>(0,D.jsx)(`li`,{children:e},e))})]},e.name))}),(0,D.jsx)(`p`,{className:`mv-kicker mv-life-who-title`,children:`Who acts`}),(0,D.jsx)(`ul`,{className:`mv-life-who`,children:de.map(e=>(0,D.jsxs)(`li`,{className:`mv-life-lane is-${e.tone}`,style:{"--from":e.from,"--to":e.to+1},children:[e.who,(0,D.jsx)(`span`,{className:`mv-life-span`,children:e.from===1&&e.to===F.length?`every phase`:`${F[e.from-1].name} to ${F[e.to-1].name}`})]},e.who))})]})}var I=[`More verified supply`,`Better options and 3D`,`More organisers and agents`,`More completed events`,`Better ratings and data`,`Lower risk and prices`],L=[`Verified supply`,`The venue twin library`,`The money flow`,`Outcome data`,`The agent default`,`Human trust`],R=150,z=e=>(-90+e*60)*Math.PI/180,B=(e,t=R)=>({x:200+t*Math.cos(z(e)),y:200+t*Math.sin(z(e))});function pe(){let e=I.map((e,t)=>{let n=.36,r=z(t)+n,i=z(t+1)-n,a=e=>`${200+R*Math.cos(e)} ${200+R*Math.sin(e)}`;return`M ${a(r)} A ${R} ${R} 0 0 1 ${a(i)}`});return(0,D.jsxs)(`div`,{className:`mv-wheel`,children:[(0,D.jsxs)(`div`,{className:`mv-wheel-circle`,children:[(0,D.jsxs)(`svg`,{viewBox:`0 0 400 400`,className:`mv-wheel-svg`,children:[(0,D.jsx)(`defs`,{children:(0,D.jsx)(`marker`,{id:`mv-wheel-head`,viewBox:`0 0 10 10`,refX:`7`,refY:`5`,markerWidth:`7`,markerHeight:`7`,orient:`auto-start-reverse`,children:(0,D.jsx)(`path`,{d:`M 0 0 L 10 5 L 0 10 z`,fill:`var(--bash-red)`})})}),(0,D.jsx)(`circle`,{cx:`200`,cy:`200`,r:R,className:`mv-wheel-ring`}),e.map((e,t)=>(0,D.jsx)(`path`,{d:e,className:`mv-wheel-arc`,markerEnd:`url(#mv-wheel-head)`},t))]}),I.map((e,t)=>{let{x:n,y:r}=B(t);return(0,D.jsx)(`span`,{className:`mv-wheel-node`,style:{left:`${n/4}%`,top:`${r/4}%`},children:e},e)}),(0,D.jsx)(`span`,{className:`mv-wheel-centre`,children:`Every completed event turns it`})]}),(0,D.jsxs)(`ol`,{className:`mv-wheel-list`,children:[I.map(e=>(0,D.jsx)(`li`,{children:e},e)),(0,D.jsx)(`li`,{className:`mv-wheel-again`,children:`and back to more verified supply`})]}),(0,D.jsxs)(`div`,{className:`mv-wheel-moats`,children:[(0,D.jsx)(`p`,{className:`mv-kicker`,children:`What it leaves behind`}),(0,D.jsx)(`ul`,{children:L.map(e=>(0,D.jsx)(`li`,{children:e},e))})]})]})}var V=[2027,2028,2029,2030,2031,2032,2033,2034,2035],H=[{year:2027,value:5e6,label:[`R$ 5`,`million`]},{year:2028,value:4e7,label:[`R$ 40`,`million`]},{year:2029,value:15e7,label:[`R$ 150`,`million`]},{year:2030,value:5e8,label:[`R$ 500`,`million`]},{year:2031,value:11e8,label:[`R$ 1.1`,`billion`]},{year:2032,value:2e9,label:[`R$ 2`,`billion`]},{year:2034,value:54e8,label:[`R$ 5.4`,`billion`]},{year:2035,value:8e9,label:[`R$ 8`,`billion`],accent:!0}],me=[{name:`Cities`,tone:`place`,items:[{from:2027,text:`Rio`},{from:2028,to:2029,text:`Rio and São Paulo`},{from:2030,text:`Every state capital`},{from:2031,text:`Buenos Aires, Santiago`},{from:2032,to:2034,text:`Bogotá, Mexico City`},{from:2035,text:`Europe, from Portugal`}]},{name:`Event sizes`,tone:`plain`,items:[{from:2027,text:`Small`},{from:2028,to:2029,text:`Medium`},{from:2030,text:`Large`},{from:2031,to:2035,text:`Major`}]},{name:`Product`,tone:`plain`,items:[{from:2027,text:`Quote assistant and planner`},{from:2028,text:`Ticketing, agent API and MCP`},{from:2029,text:`The full 3D Studio`},{from:2030,text:`Agents book end to end`},{from:2031,text:`Venues scan themselves`},{from:2032,to:2034,text:`Permits sent to city halls`},{from:2035,text:`Every venue a twin`}]},{name:`Money`,tone:`plain`,items:[{from:2027,text:`Payment partner, the Wallet`},{from:2028,text:`Seed round`},{from:2029,to:2030,text:`Insurance and advances`},{from:2031,to:2034,text:`Our own payment licence`},{from:2035,text:`Every payment in the Wallet`}]},{name:`Started by an agent`,tone:`share`,items:[{from:2029,text:`15%`},{from:2030,text:`30%`},{from:2035,text:`More than 60%`}]}],U=e=>(Math.log10(e)-6.5)/3.5*100,W=e=>(e-V[0]+.5)/V.length*100;function he(){let e=H.map((e,t)=>`${t?`L`:`M`} ${W(e.year)} ${100-U(e.value)}`).join(` `);return(0,D.jsx)(`div`,{className:`mv-road-scroll`,tabIndex:-1,children:(0,D.jsxs)(`div`,{className:`mv-road`,style:{"--years":V.length},children:[(0,D.jsx)(`p`,{className:`mv-kicker mv-road-kicker`,children:`Bookings a year, targets · log scale`}),(0,D.jsx)(`p`,{className:`mv-road-hint`,children:`Scroll sideways for 2035`}),(0,D.jsxs)(`div`,{className:`mv-road-chart`,children:[(0,D.jsx)(`svg`,{viewBox:`0 0 100 100`,preserveAspectRatio:`none`,className:`mv-road-svg`,children:(0,D.jsx)(`path`,{d:e,className:`mv-road-line`,vectorEffect:`non-scaling-stroke`})}),H.map(e=>(0,D.jsx)(`span`,{className:e.accent?`mv-road-point is-accent`:`mv-road-point`,style:{left:`${W(e.year)}%`,bottom:`${U(e.value)}%`},children:(0,D.jsxs)(`span`,{className:`mv-road-value`,children:[e.label[0],(0,D.jsx)(`br`,{}),e.label[1]]})},e.year))]}),(0,D.jsx)(`ol`,{className:`mv-road-years`,children:V.map(e=>(0,D.jsx)(`li`,{children:e},e))}),me.map(e=>(0,D.jsxs)(`div`,{className:`mv-road-track is-${e.tone}`,children:[(0,D.jsx)(`p`,{className:`mv-road-track-name`,children:e.name}),(0,D.jsx)(`ul`,{className:`mv-road-lane`,children:e.items.map(e=>(0,D.jsx)(`li`,{style:{gridColumn:`${e.from-V[0]+1} / ${(e.to??e.from)-V[0]+2}`},children:e.text},e.text))})]},e.name))]})})}var ge=`bash-founding-memo.pdf`,G=`memo-summary`,K=[{id:G,number:``,title:`The memo in two minutes`},...E.sections.map(({id:e,number:t,title:n})=>({id:e,number:t,title:n})),{id:E.sources.id,number:``,title:`Sources`},{id:E.bash2035.id,number:``,title:E.bash2035.title}];function q(e){let t=document.getElementById(e);if(!t)return;let n=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;t.scrollIntoView({behavior:n?`auto`:`smooth`,block:`start`}),t.tabIndex=-1,t.focus({preventScroll:!0})}function _e(){return(0,D.jsxs)(`div`,{className:`memo`,children:[(0,D.jsx)(ve,{}),(0,D.jsx)(be,{}),(0,D.jsx)(xe,{}),(0,D.jsx)(i,{tone:`red`,className:`band-memo-close`,title:_(E.oneLine.body).trim(),children:(0,D.jsx)(c,{})})]})}function ve(){let{cover:e}=E;return(0,D.jsxs)(`section`,{className:`memo-cover`,"aria-labelledby":`memo-title`,children:[(0,D.jsx)(ye,{}),(0,D.jsxs)(`div`,{className:`memo-cover-inner`,children:[(0,D.jsx)(n,{onDark:!0}),(0,D.jsx)(`p`,{className:`memo-cover-eyebrow`,children:e.eyebrow}),(0,D.jsx)(`h1`,{id:`memo-title`,className:`memo-cover-title`,"data-screen-title":e.eyebrow,children:e.title}),(0,D.jsx)(`p`,{className:`memo-cover-place`,children:e.placeAndDate}),(0,D.jsx)(`p`,{className:`memo-cover-tagline`,children:e.tagline}),(0,D.jsxs)(`div`,{className:`memo-cover-actions`,children:[(0,D.jsxs)(`button`,{type:`button`,className:`btn btn-primary site-pill`,onClick:()=>q(G),children:[(0,D.jsx)(s,{size:18,"aria-hidden":`true`}),e.buttons[0]]}),(0,D.jsxs)(`a`,{href:ge,download:!0,className:`btn btn-on-dark site-pill`,children:[(0,D.jsx)(f,{size:18,"aria-hidden":`true`}),e.buttons[1]]}),(0,D.jsx)(`span`,{className:`memo-cover-time`,children:e.readingTime})]})]}),(0,D.jsx)(`p`,{className:`memo-cover-fiction`,children:e.fiction})]})}var J={spread:3.6,line:1.1};function ye(){let e=(0,h.useRef)(null);return(0,h.useEffect)(()=>{let t=e.current?.querySelectorAll(`.hw-wire > *`)??[];t.forEach((e,n)=>{e.style.setProperty(`--draw-at`,`${.4+n/t.length*J.spread}s`),e.style.setProperty(`--draw-for`,`${J.line}s`)})},[]),(0,D.jsx)(`div`,{ref:e,className:`memo-cover-world`,"aria-hidden":`true`,children:(0,D.jsx)(u,{children:(0,D.jsx)(m,{scene:p,index:0})})})}function be(){let{summary:e,oneLine:t}=E;return(0,D.jsx)(`section`,{className:`memo-summary`,"aria-labelledby":G,children:(0,D.jsxs)(`div`,{className:`memo-summary-inner`,children:[(0,D.jsxs)(`aside`,{className:`memo-published`,"aria-label":`A note from 2035`,children:[(0,D.jsx)(`span`,{className:`memo-published-label`,children:`Published by Bash, 2035`}),E.publishedNote.map((e,t)=>(0,D.jsx)(`p`,{children:(0,D.jsx)($,{runs:e})},t))]}),(0,D.jsx)(`h2`,{id:G,className:`memo-summary-title`,children:`The memo in two minutes`}),(0,D.jsx)(`dl`,{className:`memo-summary-blocks`,children:e.map(e=>(0,D.jsxs)(`div`,{children:[(0,D.jsx)(`dt`,{children:Z(e.lead)}),(0,D.jsx)(`dd`,{children:(0,D.jsx)($,{runs:e.body})})]},e.lead))}),(0,D.jsxs)(`p`,{className:`memo-one-line`,children:[(0,D.jsx)(`span`,{children:Z(t.lead)}),(0,D.jsx)($,{runs:t.body})]})]})})}function xe(){let e=Y();return(0,D.jsxs)(`div`,{className:`memo-body`,children:[(0,D.jsx)(Se,{current:e}),(0,D.jsxs)(`article`,{className:`memo-article`,"aria-label":`The founding memo`,children:[E.sections.map(e=>(0,D.jsxs)(`section`,{className:`memo-section`,"aria-labelledby":e.id,children:[(0,D.jsxs)(`h2`,{id:e.id,className:`memo-section-title`,children:[(0,D.jsx)(`span`,{className:`memo-section-number`,children:Q(e.number)}),e.title]}),(0,D.jsx)(X,{blocks:e.blocks})]},e.id)),(0,D.jsxs)(`section`,{className:`memo-section memo-sources`,"aria-labelledby":E.sources.id,children:[(0,D.jsx)(`h2`,{id:E.sources.id,className:`memo-sources-title`,children:`Sources`}),(0,D.jsx)(`ol`,{children:E.sources.list.map(e=>(0,D.jsx)(`li`,{children:e.links.map((e,t)=>(0,D.jsxs)(h.Fragment,{children:[t>0&&`; `,(0,D.jsx)(`a`,{href:e.url,target:`_blank`,rel:`noreferrer`,children:e.text})]},e.url))},e.number))})]}),(0,D.jsxs)(`section`,{className:`memo-2035`,"aria-labelledby":E.bash2035.id,children:[(0,D.jsx)(`h2`,{id:E.bash2035.id,className:`memo-2035-title`,children:E.bash2035.title}),(0,D.jsx)(`p`,{className:`memo-2035-lead`,children:(0,D.jsx)($,{runs:E.bash2035.lead})}),(0,D.jsx)(X,{blocks:E.bash2035.blocks})]})]})]})}function Y(){let[t,n]=(0,h.useState)(K[0].id);return e(()=>{let e=window.innerHeight/3,t=K[0].id;for(let n of K){let r=document.getElementById(n.id);r&&r.getBoundingClientRect().top<=e&&(t=n.id)}n(t)}),t}function Se({current:e}){let[t,n]=(0,h.useState)(!1),r=(0,h.useRef)(null),i=K.find(t=>t.id===e)??K[0],a=e=>{n(!1),q(e)};return(0,h.useEffect)(()=>{if(!t)return;let e=e=>{e.key===`Escape`&&(n(!1),r.current?.querySelector(`.memo-contents-toggle`)?.focus())},i=e=>{r.current?.contains(e.target)||n(!1)};return document.addEventListener(`keydown`,e),document.addEventListener(`pointerdown`,i),()=>{document.removeEventListener(`keydown`,e),document.removeEventListener(`pointerdown`,i)}},[t]),(0,D.jsxs)(`nav`,{ref:r,className:t?`memo-contents is-open`:`memo-contents`,"aria-label":`Memo contents`,children:[(0,D.jsxs)(`button`,{type:`button`,className:`memo-contents-toggle`,"aria-expanded":t,"aria-controls":`memo-contents-list`,onClick:()=>n(!t),children:[(0,D.jsx)(`span`,{className:`memo-contents-label`,children:`Contents`}),(0,D.jsx)(`span`,{className:`memo-contents-current`,children:i.title}),(0,D.jsx)(d,{size:18,"aria-hidden":`true`})]}),(0,D.jsx)(`p`,{className:`memo-contents-heading`,children:`Contents`}),(0,D.jsx)(`ol`,{id:`memo-contents-list`,className:`memo-contents-list`,children:K.map(t=>(0,D.jsx)(`li`,{className:t.id===E.bash2035.id?`memo-contents-2035`:void 0,children:(0,D.jsxs)(`a`,{href:`#${t.id}`,"aria-current":t.id===e?`location`:void 0,onClick:e=>{e.preventDefault(),a(t.id)},children:[t.number&&(0,D.jsx)(`span`,{className:`memo-contents-number`,children:Q(t.number)}),t.title]})},t.id))})]})}function X({blocks:e}){return(0,D.jsx)(D.Fragment,{children:e.map((e,t)=>(0,D.jsx)(h.Fragment,{children:Ce(e)},t))})}function Ce(e){switch(e.kind){case`heading`:return(0,D.jsx)(`h3`,{className:`memo-subtitle`,children:e.text});case`claim`:return(0,D.jsxs)(`p`,{className:`memo-claim`,children:[(0,D.jsx)(`span`,{className:`memo-claim-label`,children:`Our claim`}),(0,D.jsx)($,{runs:e.runs})]});case`paragraph`:return(0,D.jsx)(`p`,{children:(0,D.jsx)($,{runs:e.runs})});case`list`:{let t=e.ordered?`ol`:`ul`;return(0,D.jsx)(t,{className:`memo-list`,children:e.items.map((e,t)=>(0,D.jsx)(`li`,{children:(0,D.jsx)($,{runs:e})},t))})}case`table`:return(0,D.jsx)(`div`,{className:`memo-table`,role:`region`,"aria-label":`Table: ${e.head.map(e=>_(e)).join(`, `)}`,tabIndex:0,children:(0,D.jsxs)(`table`,{children:[(0,D.jsx)(`thead`,{children:(0,D.jsx)(`tr`,{children:e.head.map((e,t)=>(0,D.jsx)(`th`,{scope:`col`,children:(0,D.jsx)($,{runs:e})},t))})}),(0,D.jsx)(`tbody`,{children:e.rows.map((e,t)=>(0,D.jsx)(`tr`,{children:e.map((e,t)=>t===0?(0,D.jsx)(`th`,{scope:`row`,children:(0,D.jsx)($,{runs:e})},t):(0,D.jsx)(`td`,{children:(0,D.jsx)($,{runs:e})},t))},t))})]})});case`visual`:return(0,D.jsx)(we,{number:e.number,title:e.title});case`signature`:return(0,D.jsx)(`p`,{className:`memo-signature`,children:e.text})}}function we({number:e,title:t}){let n=oe[e];return(0,D.jsxs)(`figure`,{className:`memo-visual`,"data-visual":e,children:[(0,D.jsx)(`div`,{className:`memo-visual-frame`,"aria-hidden":`true`,children:n&&(0,D.jsx)(n.Drawing,{})}),n&&(0,D.jsx)(`p`,{className:`visually-hidden`,children:n.alt}),(0,D.jsxs)(`figcaption`,{children:[(0,D.jsxs)(`span`,{className:`memo-visual-number`,children:[`Figure `,e]}),` `,t.charAt(0).toUpperCase()+t.slice(1)]})]})}var Z=e=>e.replace(/\.$/,``),Q=e=>e.padStart(2,`0`);function $({runs:e}){return(0,D.jsx)(D.Fragment,{children:e.map((e,t)=>e.bold?(0,D.jsx)(`strong`,{children:e.text},t):e.italic?(0,D.jsx)(`em`,{children:e.text},t):(0,D.jsx)(h.Fragment,{children:e.text},t))})}export{_e as default};