# Clearview Coastal LLC — Business Context & Website Analysis

**Website:** https://clearviewcoastal.com/  
**Research date:** December 10, 2026  
**Purpose:** A standalone knowledge base for business discovery, redesign, development, content migration, project planning, and AI-assisted implementation.

> This document describes the existing public website, not an approved redesign specification. Observed content establishes what the website publishes; it does not independently validate business claims. Inferred objectives, recommendations, unknowns, and untested behavior are identified explicitly.


## 1. Research Method and Evidence

### 1.1 Evidence conventions

| Label | Meaning | Use in future work |
|---|---|---|
| **Observed** | Directly present in retrieved HTML, styles, scripts, or visually inspected image assets | Evidence of the current website; confirm time-sensitive business information |
| **Site claim** | A statement the business publishes about itself | Attribute to the website until corroborated |
| **Inference** | A business or UX interpretation supported by the site | Discovery input, not an approved requirement |
| **Recommendation** | A proposed improvement | Agree scope and priority before implementation |
| **Unknown / untested** | Not established by public evidence or the research method | Obtain client input or perform a targeted check |

### 1.2 Research performed

- Retrieved Home, Services, About, and Contact; inspected their complete content, header/footer navigation, internal links, metadata, and source markup.
- Checked both `/` and `/index.html`. Both returned HTTP 200 with equivalent retrieved content, so they represent one business page with two URLs.
- Followed the discovered internal document-link graph. It closes on those four pages: none links to another first-party content page.
- Checked `robots.txt`, `sitemap.xml`, `sitemap_index.xml`, `sitemap.txt`, and `sitemap.xml.gz`; each returned HTTP 404. No sitemap was linked from the inspected pages.
- Inspected the primary CSS/JavaScript, active versus commented-out form markup, and the referenced local styles/scripts.
- Retrieved and visually inspected all ten unique first-party JPEG assets referenced by the pages. This revealed a promotion embedded in a homepage image that ordinary text extraction misses.
- Checked the payment, certification, and Facebook destinations at the HTTP level. No enquiries, messages, or payments were submitted.

### 1.3 Scope and limitations

**Coverage:** Four distinct first-party HTML pages, one homepage alias, ten referenced JPEG assets, and the linked external destinations documented below. This is complete for the discovered link graph, **not proof that no unlinked public URLs exist**. A server/CMS inventory or Search Console export could reveal additional URLs.

No blog, separate service-detail page, location landing page, FAQ, portfolio, privacy page, or terms page was discovered. Their absence from the discovered site does not prove they never existed or are unavailable at an unlinked URL.

The review used HTTP retrieval, source inspection, and direct image inspection. It did **not** include an interactive browser session, rendered desktop/mobile page review, keyboard/screen-reader test, Lighthouse audit, or real-user measurements. Responsive design and interaction descriptions are therefore source-supported, not verified cross-device behavior.

The CardPointe payment destination and GlassRenu website returned **HTTP 403 to automated requests**. This limits inspection; it does not establish that normal customers encounter broken links. Facebook returned HTTP 200, but profile ownership, reviews, activity, and content were not substantively audited.

No client interview, analytics, Search Console, CRM, invoices, private CMS, or operational records were available. Current ownership/staffing, conversion rates, revenue, customer mix, search performance, and business priorities remain unconfirmed.

## 2. Business and Client Overview

### 2.1 Identity and operating context

| Attribute | Published evidence | Status / qualification |
|---|---|---|
| Business name | **Clearview Coastal LLC** | Observed on [Home](https://clearviewcoastal.com/) and page titles; legal registration not checked |
| Core activity | Window cleaning and pressure washing | Logo, homepage, titles, and [Services](https://clearviewcoastal.com/services.html) |
| Additional services | Glass restoration, gutter cleaning, roof debris removal | Explicit service sections |
| Geography | Savannah, Hilton Head, and surrounding areas | Homepage and titles; exact boundaries unspecified |
| South Carolina phone | **843.785.4975** | Explicit state label in footer and [Contact](https://clearviewcoastal.com/contact.html) |
| Georgia phone | **912.351.9960** | Explicit state label in footer and Contact |
| Mailing address | **PO Box 30980, Savannah, GA 31410** | Mailing address; not evidence of a walk-in office |
| Email | **info@clearviewcoastal.com** | Published on Contact; deliverability untested |
| Founding | Robert Mayo founded Clearview in **1988** | Historical site claim on [About](https://clearviewcoastal.com/about.html) |
| Ownership history | Clarissa Knight joined as CFO in **2005** and purchased the business in **July 2008** | Site claim; current ownership requires confirmation |
| Named team | John Giddens, lead technician; Christina Giddens, office manager from **May 2017** | Published roles may be outdated |
| Revenue model | Paid cleaning/restoration work; online bill payment offered | Strong inference; actual pricing, billing terms, and revenue mix unknown |

The homepage says the business serves clients “from the smallest storefront to the largest residential and commercial properties in our area.” This establishes broad residential and commercial positioning. It does not establish high-rise capability, maximum access height, specialist access equipment, or capacity for every property type.

### 2.2 Mission, vision, and values

**No formal mission or vision statement was found.** The About narrative supplies a service philosophy:

- The founder believed a service company should serve customers “in a style of which a mother would be proud.”
- Respectful address, manners, **chivalry, honesty, and respect** are emphasized.
- Hiring is described as selecting technicians and office staff who reflect those values.
- Clarissa is described as continuing the traditions and providing a **“home town experience.”**

Home reinforces the same identity with “polite technicians,” “top quality service,” and “Southern Gallantry.”

**Inferred mission:** Provide quality window and exterior cleaning with courteous, honest, personal service. This is an analyst synthesis, not an approved mission statement or quotation.

**Vision unknown:** No expansion plans, growth targets, desired future market position, succession intentions, or digital-service strategy are stated.

### 2.3 Audience and customer problems

| Audience | Evidence | Likely needs — inference unless directly stated |
|---|---|---|
| Residential property owners | Home explicitly mentions residential properties; gutter copy refers to the home | Clean glass, attractive property appearance, debris removal, and a trustworthy provider |
| Storefront owners/operators | “Smallest storefront” explicitly included | Clean customer-facing windows and clarity about service availability |
| Commercial property decision-makers | Commercial properties explicitly included | Assess service breadth, suitability, reliability, scheduling, and access requirements |
| Property/facilities managers | Plausible buyer role, not explicitly named | Coordinate property maintenance and evaluate operational fit |
| Customers with stained/scratched glass | Services names minor scratches and hard-water stains | Determine whether restoration can improve affected glass |
| Existing customers | “Pay Your Bill” appears across the site | Find the external payment destination quickly |

Vacation-rental owners, HOAs, hospitality operators, builders, and multi-location chains may be relevant, but the site does not establish them as chosen segments. Avoid niche-specific promises until confirmed.

### 2.4 USP and differentiation

The published positioning combines:

1. **Longevity:** Home calls Clearview “Savannah's and Hilton Head's oldest window and pressure cleaning company.” About provides a founding year of 1988. The comparative “oldest” claim is uncorroborated; no competitor study was performed.
2. **Courtesy and personal service:** Manners, honesty, respect, and a hometown experience receive more emphasis than equipment, speed, or price leadership.
3. **Complementary services:** Five offerings allow customers to discuss several property-maintenance needs with one provider. Bundling beyond the published pressure-washing promotion is not confirmed.
4. **Specialist restoration:** Services claims GlassRenu certification and machinery for minor scratches and hard-water stains. No dated certificate or credential identifier is shown.
5. **Regional contact options:** Separate Georgia and South Carolina numbers support local relevance; separate offices or teams are not established.

These are published differentiators, not proof that competitors lack similar advantages. No “fully insured,” licensing, environmental certification, satisfaction guarantee, response-time promise, or lowest-price claim was found.

### 2.5 Commercial offer and revenue

**Inference:** Revenue comes from cleaning and restoration jobs for residential and commercial customers. “Pay Your Bill” suggests a billing/invoice workflow, but payment timing and reconciliation are not visible.

No numeric prices, minimum fees, deposits, subscription plans, or recurring-service rates were found. There is, however, a published promotion: the fifth homepage slide says **“ASK US ABOUT PRESSURE WASHING PACKAGE DISCOUNTS!”** See [the promotional image](https://clearviewcoastal.com/images/img_large_5.jpg).

The offer is image-only. Its amount, package contents, eligibility, expiry, and current validity are unknown. It must not be omitted from discovery merely because it is absent from HTML text.

## 3. Business Objectives

The objectives below are inferred from the website. The client has not supplied formal goals or KPIs.

| Objective | Inferred role | Existing support | Gap / confirmation needed |
|---|---|---|---|
| Generate service enquiries | Primary | Regional numbers repeated; Contact page | No explicit phone links, working email link, or active form |
| Acquire residential/commercial customers | Primary | Broad customer scope, five-service catalogue | No segment-specific process or conversion data |
| Enable bill payment | Primary operational objective | Repeated CardPointe CTA and card icons | Provider journey and completion untested |
| Establish credibility | Supporting acquisition | Founding story, named people, values, certification claim | Claims/roles need validation; no testimonials or attributed projects |
| Promote services and additional work | Secondary | Service overview, screen-cleaning suggestion, package-discount slide | No service-level next-step buttons or offer terms |
| Build local awareness | Secondary | Savannah/Hilton Head language, state numbers, brand identity | Exact coverage unclear; no location pages found |
| Educate customers | Secondary | Short service descriptions | Little preparation, process, suitability, exclusion, or FAQ detail |
| Engage existing customers | Secondary | Familiar team narrative, Facebook, payment access | No verified customer portal or ongoing content programme |
| Encourage repeat/bundled maintenance | Long-term opportunity, not stated strategy | Complementary services and package promotion | Recurring plans, capacity, and retention strategy unknown |

**Strategic interpretation:** The site is a small local-business brochure, contact directory, credibility resource, and payment gateway. Its most explicit button supports existing customers; prospects receive contact information but limited guidance toward requesting work.

Recommended measures, subject to agreement: state-specific phone-link activations, email activations, qualified enquiries, enquiry-to-booking rate, and payment-link activations. A click is not a booking or completed payment. Outcome attribution requires operational data and supported provider reporting.

## 4. Discovered Website Sitemap

### 4.1 First-party pages

The CTA column distinguishes explicit controls from implied actions based on displayed contact information.

| Page Name | URL | Page Type | Primary Objective | Target Audience | Primary CTA | Business Importance |
|---|---|---|---|---|---|---|
| Home | https://clearviewcoastal.com/ | Homepage | Establish identity, relevance, and service breadth | New prospects and returning clients | Call displayed numbers — implied; explicit “Pay Your Bill”; image says “Ask us…” | **Critical:** first impression and routing |
| Home alias | https://clearviewcoastal.com/index.html | Duplicate homepage URL | Same as Home; logo/navigation destination | Same as Home | Same as Home | **Critical URL:** not separate content |
| Services | https://clearviewcoastal.com/services.html | Service overview | Explain five services and restoration capability | Residential/commercial prospects | Contact via displayed numbers — implied; explicit “Pay Your Bill” | **Critical:** service qualification |
| About | https://clearviewcoastal.com/about.html | Company history / trust | Explain heritage, people, and values | Visitors evaluating credibility | Contact via displayed numbers — implied; explicit “Pay Your Bill” | **High:** differentiation |
| Contact | https://clearviewcoastal.com/contact.html | Contact directory | Supply contact and mailing information | Ready-to-enquire prospects and clients | Call or manually email — implied; explicit “Pay Your Bill” | **Critical:** enquiry/support |

All five services are sections of Services, not separately discovered pages. No blog, legal, FAQ, portfolio, location, booking, login, confirmation, or checkout page was discovered on the first-party site.

### 4.2 External destinations and linked assets

| Destination | URL | Role / verification boundary |
|---|---|---|
| Bill payment | https://clearviewcoastal.securepayments.cardpointe.com/pay? | Critical external handoff; automated GET returned 403 |
| GlassRenu | https://glassrenu.com/ | Certification-related reference from Services; automated GET returned 403 |
| Facebook | https://www.facebook.com/clearviewcoastal/?ref=br_rs | Shared social link; HTTP 200, content/ownership not verified |
| Template provider | http://freehtml5.co/ | Footer attribution; not a client business page; destination content not audited |
| Image-source attribution | https://unsplash.com/ | Footer “Demo Images” attribution; not proof of each image's provenance |
| Homepage images | `https://clearviewcoastal.com/images/img_large_1.jpg` through `img_large_5.jpg` | Five JPEG destinations, not service landing pages; individually inventoried below |

### 4.3 Discovery and access limitations

| URL / resource | Result | Meaning |
|---|---|---|
| https://clearviewcoastal.com/robots.txt | 404 | No crawl directives or sitemap location obtained from this endpoint |
| https://clearviewcoastal.com/sitemap.xml | 404 | No standard XML sitemap retrieved |
| https://clearviewcoastal.com/sitemap_index.xml | 404 | No standard sitemap index retrieved |
| https://clearviewcoastal.com/sitemap.txt | 404 | No text sitemap retrieved |
| https://clearviewcoastal.com/sitemap.xml.gz | 404 | No compressed sitemap retrieved |
| https://clearviewcoastal.com/favicon.ico | 404 | Referenced favicon unavailable |
| CardPointe URL above | 403 to automated request | Customer payment experience requires a manual check; not proven broken |
| GlassRenu URL above | 403 to automated request | Certification remains an unverified site claim |

Missing robots/sitemap files do not establish that search engines cannot crawl or index the website. Server/CMS records and Search Console are needed to extend this inventory beyond discovered links.

## 5. Detailed Page-by-Page Walkthrough

### 5.1 Shared header, navigation, and footer

These components appear across all four pages and contribute to each page's business function.

| Section | Observed content / implementation | User action and business contribution |
|---|---|---|
| Brand header | Blue/green logo image; link to `index.html`; alt “Clearview Coastal Logo” | Recognition and return to Home |
| Header contact | Both phone numbers in an `h3` | Contact visibility; state labels supplied lower down |
| Navigation | Home, Services, About, Contact; active list-item class | Move through overview, service qualification, trust, and contact |
| Footer phone line | “843.785.4975 South Carolina - 912.351.9960 Georgia” | Regional routing |
| Payment action | “Pay Your Bill” anchor to CardPointe | Existing-customer payment handoff |
| Card icons | Visa, Mastercard, Discover, American Express image references | Communicate card options; current acceptance not independently verified |
| Attribution | “Copyright 2016 Free Html5 Narrow. All Rights Reserved.”; Freehtml5.co and Unsplash links | Template/image attribution; not verified company copyright or last-update date |
| Social | Icon-only Facebook link | External social engagement; no review feed embedded |

Phone numbers are plain text, not explicit `tel:` links; device auto-detection may differ. The Facebook anchor has no descriptive text or accessible label in the inspected markup. “Narrow” points to `#`. Review licensing obligations before removing template credits.

### 5.2 Home

**URLs:** https://clearviewcoastal.com/ and https://clearviewcoastal.com/index.html  
**Audience:** New local prospects, referrals checking the business, and existing customers.  
**Primary objective — inference:** Establish relevance and prompt contact.  
**Secondary objectives — inference:** Build trust, introduce services, promote packages, and facilitate bill payment.

#### Meaningful sections

1. **Shared header and navigation:** Identity and numbers appear before detailed content; logo and Home link use `/index.html`.
2. **Five-image carousel:** Owl Carousel markup, animation hooks, and links to the underlying image files. Each image has generic alt text `image`.
   - Slide 1: Shuttered window with greenery; establishes a window/property theme.
   - Slide 2: Pressure washing outdoor steps beside a stone wall; illustrates pressure washing.
   - Slide 3: Stylized window units against a sky background; reinforces the window theme, not evidence of window sales/installation.
   - Slide 4: Residential dining space with large arched windows; suggests attractive views and property presentation.
   - Slide 5: Blue promotional graphic and pressure washer, saying “ASK US ABOUT PRESSURE WASHING PACKAGE DISCOUNTS!” No amount, terms, or offer-specific destination accompanies it.
3. **Welcome heading:** “Welcome to Clearview Coastal LLC,” marked up as `h3` rather than `h1`.
4. **Introduction paragraph:** Claims local longevity, courteous technicians, quality service, small-to-large residential/commercial coverage, and lists all five services. This is the most compact business summary on the site.
5. **Shared footer:** State-specific numbers, payment link, card marks, attribution, and Facebook. No active form or booking component.

#### Messaging, trust, links, and actions

Trust rests on the “oldest” claim, quality statement, and “Southern Gallantry.” No reviews, customer names, job locations, before/after pairs, or project captions establish the images as a portfolio.

Internal document links are the four navigation destinations. Carousel links lead to JPEGs, not Services or an enquiry. `image-popup` classes suggest template intent, but no corresponding popup initialization was found in `main.js`; a working lightbox was not verified. External links are the shared payment, social, and attribution destinations.

**Expected flow — inference:** Recognize geography/services → inspect Services or About → call or manually email. Returning customers can use bill payment directly. The package offer can prompt an enquiry, but the visitor must determine the next step independently.

**Business contribution:** Awareness, qualification, brand familiarity, and payment access. The main acquisition gap is the absence of an explicit service-enquiry button after the promotional content.

### 5.3 Services

**URL:** https://clearviewcoastal.com/services.html  
**Audience:** Prospects evaluating service fit, multiple maintenance tasks, or glass restoration.  
**Primary objective — inference:** Match customer needs to the catalogue.  
**Secondary objectives — inference:** Encourage related work and demonstrate specialist capability.

| Section | Actual content and assets | Business meaning / expected action |
|---|---|---|
| Header | Shared brand, numbers, navigation | Identity and contact access |
| Services introduction | `h2`; pressure-washing background fading to white; overlay/parallax hooks | Establish service context |
| Window Cleaning | “Window Cleaning is our bread and butter”; small-to-large windows and “streak free perfection”; screen cleaning suggested | Core offering and related-work opportunity |
| Pressure Washing | Standard and low-pressure washing | Two named approaches; suitability requires enquiry |
| Glass Restoration | Machinery for minor scratches and hard-water stains; GlassRenu certification claim and external link | Specialist proof point and assessment opportunity |
| Gutter Cleaning | Leaves/debris clog gutters; company removes debris from the home | Explain a maintenance problem and response |
| Roof Debris Removal | Leaves/pine needles accumulate; company blows debris off | Distinct service; not roof washing or repair |
| Footer | Shared contact/payment/social/attribution | Contact or payment handoff |

Each service has an `h3` and the same blue squeegee icon (`squeegee2sm.jpg`, alt `squeegee`). Source uses Bootstrap columns and repeated service/holder blocks.

No service-specific CTA, detail-page link, price calculator, booking feature, active form, package selector, or FAQ was found. GlassRenu opens in a new tab. No rates, assessment steps, preparation instructions, duration, warranties, or exclusions are stated.

**Trust:** Restoration machinery and the certification claim provide specificity; credential currency and scope remain unknown.

**Expected flow — inference:** Find service → assess brief description → optionally inspect GlassRenu → call or visit Contact. The page supports qualification but leaves most purchase questions to staff.

### 5.4 About

**URL:** https://clearviewcoastal.com/about.html  
**Audience:** Prospects assessing credibility, referrals, and customers interested in the team.  
**Primary objective — inference:** Build personal trust.  
**Secondary objective — inference:** Connect the company's history to expected service quality.

#### Meaningful sections

1. **Shared header:** Familiar identity, navigation, and contact information.
2. **About Us introduction:** `h2` with an oak-lined avenue image fading into white. It supports a Southern/regional tone; the precise location is not identified.
3. **Founder and values paragraph:** Robert Mayo founded Clearview in 1988. The story connects his mother's influence, respectful manners, chivalry, honesty, and respect to hiring choices.
4. **Ownership paragraph:** Clarissa Knight joined as CFO in 2005 and purchased the company in July 2008. She is described as continuing traditions “over the last decade” and offering a hometown experience. Relative-time wording is stale-sensitive and should not be treated as a reliable current date.
5. **Team paragraph:** John Giddens is described as the first full-time technician Clarissa hired after the purchase and “now” the lead technician. Christina Giddens became full-time office manager in May 2017 and is described as the cheerful voice on the phone. Present roles need confirmation.
6. **Shared footer:** Regional numbers, payment action, attribution, and Facebook.

There are no named staff portraits, testimonial blocks, certificate scans, case studies, or active forms. Links are the shared navigation and footer links. No contextual “Talk to our team” CTA is present.

**Expected action — inference:** Feel sufficiently confident to contact the business. **Contribution:** This is the strongest source of the company's values and personal differentiation. Preserve approved facts and the service philosophy while updating dated claims.

### 5.5 Contact

**URL:** https://clearviewcoastal.com/contact.html  
**Audience:** Ready-to-enquire prospects, returning clients, and people needing mailing/billing information.  
**Primary objective — inference:** Enable contact.  
**Secondary objectives — inference:** Confirm business identity and support existing customers.

#### Meaningful sections

1. **Shared header:** Logo, phone numbers, and four-page navigation.
2. **Contact Us introduction:** `h2` with a Clearview-branded cleaning bucket/tools image fading into white.
3. **Our Address:** `h3` and icon-led contact list containing:
   - PO Box 30980, Savannah, GA 31410.
   - 843.785.4975 South Carolina.
   - 912.351.9960 Georgia.
   - info@clearviewcoastal.com.
   - www.clearviewcoastal.com.
4. **Inactive form source:** First Name, Last Name, Email, Phone, Message, and Send Message markup exists entirely inside an HTML comment. It is **not an active public form**. Its action is `#`; the four single-line fields repeat `name="FName"`. No functioning submission backend is established.
5. **Shared footer:** Repeated regional contact information, payment, card marks, attribution, and Facebook.

The displayed email and website anchors both use `href="#"`. The email does not explicitly launch an email client. The phone numbers have no `tel:` anchors. No active map, directions, office hours, response-time commitment, appointment picker, or confirmation state was found.

**Expected flow — inference:** Manually dial the appropriate number or copy the email into an email application. The PO Box supports correspondence; it must not be presented as a physical customer-facing office.

**Contribution and barrier:** Contact is critical to acquisition, but the email's link styling suggests an action that its target does not perform. Do not migrate the commented-out form as if it were an existing working feature.

### 5.6 External payment handoff

**URL:** https://clearviewcoastal.securepayments.cardpointe.com/pay?

“Pay Your Bill” is present on all four pages. The first-party site shows card-brand icons but does not expose invoice fields, amount entry, receipts, fees, refunds, or a return URL. The provider returned 403 to automated inspection.

**Verified:** Exact handoff link and repeated CTA. **Untested:** Provider content, merchant identity displayed there, mobile experience, accepted methods, success/failure behavior, receipts, accessibility, reconciliation, and completion tracking.

Preserve the current destination until an approved replacement is supplied. This research neither processed a payment nor established a requirement to collect card details on the first-party site.

## 6. Products and Services Analysis

The business advertises services, not a retail catalogue. Window/equipment images do not establish product sales. Details below come from [Services](https://clearviewcoastal.com/services.html), with customer scope from [Home](https://clearviewcoastal.com/).

| Service | Published features / process | Benefits and problems addressed — interpretation | Intended customers | Pricing / unknown scope | Conversion opportunity |
|---|---|---|---|---|---|
| **Window Cleaning** | Small-to-large windows; streak-free result claimed; screen cleaning recommended alongside | Cleaner views and property presentation; dirty/streaked glass | Residential, storefront, commercial within overall positioning | No rates; interior/exterior, tracks, frames, height limits, frequency unspecified | Enquire about windows and screens; recurring plans are not confirmed |
| **Pressure Washing** | Standard and low-pressure methods | Exterior cleanliness; suitability must be assessed | Residential/commercial prospects | No rates or surface list; chemicals/method details unknown; package promotion has no terms | Enquire about method and package eligibility |
| **Glass Restoration** | Machinery for minor scratches and hard-water stains; GlassRenu claim | Improve affected glass; possible alternative to replacement in suitable cases, not a guaranteed saving | Owners/managers with stated glass problems | No rates; glass types, damage limits, assessment and exclusions unknown | Suitability enquiry supported by verified credential evidence |
| **Gutter Cleaning** | Remove leaves and clogging debris | Address accumulation and support gutter function | Homes explicitly mentioned; commercial scope should be confirmed | No rates; downspout flushing, disposal, height, and repairs unspecified | Standalone enquiry or discuss related exterior maintenance |
| **Roof Debris Removal** | Blow off leaves and pine needles | Clear accumulated roof debris | Property owners; exact eligible buildings unspecified | No rates; roof types, access, cleanup and exclusions unknown | Enquire alongside gutter work; no particular bundle confirmed |

### 6.1 Screen cleaning and promotion details

Screen cleaning is a recommendation within Window Cleaning, not a sixth separate service section. Inclusion, price, and process are unknown. Preserve the mention because it affects customer expectations and potential additional work.

The pressure-washing package discount is a real published offer, but it is only in [slide 5](https://clearviewcoastal.com/images/img_large_5.jpg). Do not invent a percentage, expiry, eligibility rule, or package composition.

### 6.2 End-to-end process

Only service methods are described. A plausible lifecycle is **enquiry → scope/estimate discussion → scheduling → delivery → billing/payment**, but this is an inference, not a documented procedure.

Free estimates, site visits, deposits, instant booking, reminders, contracts, post-job inspection, weather rescheduling, and satisfaction guarantees are unconfirmed. Future process copy should reflect staff operations, not generic industry assumptions.

### 6.3 Scope boundaries

Do not translate “low pressure” into an unapproved soft-wash specification, roof debris removal into roof washing/repair, glass restoration into universal scratch removal, or screen-cleaning advice into an included free service. Pricing and warranty language require explicit business approval.

## 7. Client-Critical Information and Priorities

These are analyst-assigned preservation priorities, not client-approved requirements. Preserve business meaning and access; confirm stale or sensitive claims before republication.

| Item | Priority | Evidence | Business importance and preservation requirement |
|---|---|---|---|
| Business name and recognizable logo | **Critical** | All pages | Maintain identity and customer recognition |
| Both phone numbers with correct state mapping | **Critical** | Contact/footer | Direct acquisition/support paths; never swap labels |
| Email | **Critical** | Contact | Alternative enquiry channel; retain value, repair behavior |
| Mailing address and PO Box designation | **Critical** | Contact | Accurate correspondence information; no invented office |
| Five-service catalogue and actual scope | **Critical** | Services | Defines what the company sells; avoid omission or scope inflation |
| Savannah/Hilton Head positioning | **Critical** | Home/titles | Local relevance and qualification; confirm exact coverage |
| CardPointe destination | **Critical** | All pages | Existing-customer operational continuity |
| Existing URLs or intentional redirects | **Critical** | Navigation/HTTP checks | Preserve bookmarks, inbound links, and potential search value |
| Screen-cleaning mention | **High** | Services | Customer expectations and related work |
| Package-discount message | **High** | Home slide 5 | Published commercial offer; review terms before changing/removing |
| Courtesy, honesty, respect, hometown values | **High** | Home/About | Core differentiation |
| Founding/ownership history | **High** | About | Credibility and continuity; validate dates/names |
| “Oldest” claim | **High review priority** | Home | Prominent positioning; substantiate or replace with approved wording |
| GlassRenu claim/link | **High** | Services | Specialist credibility; confirm currency/scope/mark permission |
| Staff names and roles | **High** | About | Personal familiarity; update facts and publication permission |
| Service/location keywords and metadata intent | **High** | Titles/copy | Preserve relevance while improving page-specific metadata |
| Lead generation forms | **Critical if introduced** | None active | No working form to preserve; new capture needs delivery, validation, ownership |
| Legal/compliance information | **High review priority** | No legal page found; template credits present | Determine actual policy/licensing needs; absence proves neither compliance nor violation |
| Testimonials/customer reviews | **High if supplied** | None found onsite | Request approved evidence; never fabricate reviews |
| Portfolio/previous projects | **High if supplied** | No attributed case studies | Preserve separately held evidence; illustrative imagery is not proof of work |
| Facebook destination | **Medium** | Footer | Retain if client confirms ownership/usefulness |
| Photos/illustrations | **Medium** | Asset inventory | Preserve originals/rights; improve selectively |
| Typeface and layout conventions | **Medium** | CSS | Continuity cues, not verified brand mandates |
| Carousel/parallax/animations | **Low** | Scripts/styles | Presentation choices, not essential business functions |
| “Narrow” placeholder | **Low** | Footer | No clear business value; review licence before cleanup |

## 8. User Journeys and Conversion Flows

These are representative, inferred journeys, not measured user sessions. Search, referral, social, and invoice entry sources need analytics confirmation.

### 8.1 Residential prospect

1. Enters Home from a referral or local search.
2. Recognizes location and residential service relevance.
3. Opens Services; identifies Window Cleaning and screen-cleaning advice.
4. Uses About to assess longevity and trust.
5. Finds a state number or email and contacts the business outside the site.
6. Desired outcome: qualified enquiry that staff can assess and schedule.

**Barriers:** No explicit enquiry button, active form, office hours, response expectation, or reliable email action. Booking is not completed onsite.

### 8.2 Commercial or storefront prospect

1. Enters Home or Services.
2. Sees explicit coverage of storefronts and commercial properties.
3. Evaluates services; needs answers about access, disruption, frequency, safety, and paperwork.
4. Reads About and possibly the restoration credential claim.
5. Calls to establish details absent from the website.
6. Desired outcome: a scoped commercial opportunity.

**Barriers:** No commercial process, case studies, scheduling detail, or insurance documentation. These are information gaps, not evidence that the business lacks those capabilities.

### 8.3 Glass-restoration prospect

1. Enters Services directly or through Home.
2. Matches the problem to “minor scratches and hard water stains.”
3. Notes machinery and GlassRenu claim; may follow the external reference.
4. Calls/emails about the specific condition.
5. Desired outcome: suitability assessment and an appropriate restoration job.

**Barriers:** No dedicated service URL, limitations, examples, or instructions for supplying photos. Credential currency is unverified; external navigation can interrupt the enquiry path.

### 8.4 Package-discount shopper

1. Enters Home and encounters slide 5.
2. Reads the package-discount image.
3. Looks at Pressure Washing on Services, which does not expand the offer.
4. Calls to ask what qualifies.
5. Desired outcome: valid package enquiry and possible bundled booking.

**Barriers:** Image-only message, generic alt text, carousel discovery dependency, no terms, and an image-file link rather than a contextual enquiry action.

### 8.5 Existing customer paying a bill

1. Enters any main page, possibly from a bookmark or invoice instruction.
2. Finds “Pay Your Bill” in shared lower-page content.
3. Leaves for the branded CardPointe destination.
4. Desired outcome: payment recorded against the correct bill.

Only the link/handoff is verified. Provider steps and completion are untested; a click must not be counted as a paid invoice.

### 8.6 Funnel interpretation

The enquiry funnel is **relevance → service match → confidence → offline contact**. The operational customer funnel is **website → external payment**. No onsite lead-submission, account, checkout, or appointment funnel was verified.

Improvements should remove contact friction and answer genuine qualification questions. A form should complement personal service and have an accountable staff owner; adding fields without reliable follow-up would not solve the business problem.

## 9. Branding and Design Analysis

### 9.1 Personality and voice

The current voice is local, courteous, traditional, and personal. “Bread and butter,” “home town experience,” “Southern Gallantry,” and the founder's family story create familiarity. Quality and manners receive more attention than price, speed, or technology.

Preserve recognizable identity, blue/green cues, courtesy, local relevance, and approved history. Discuss whether to keep exact legacy phrasing or express those values more directly for the client's current audience.

### 9.2 Palette and typography

Values below are from [CSS](https://clearviewcoastal.com/css/style.css) and inline payment styles, not a formal brand guide.

| Element | Observed value | Role |
|---|---|---|
| Primary blue | `#0000fe` | Links, active navigation, accents, payment button |
| Accent green | `#33cc00` | Named utility class and interactive rules; echoes logo |
| Link hover | `#0C5622` | Dark green hover treatment |
| Main surface | `#ffffff` | White content wrapper |
| Outer background | `#f9f7f7` | Light warm gray |
| Paragraph text | `#727272` | Gray body copy |
| Heading text | `rgba(0,0,0,0.8)` | Dark headings, with blue overrides |
| Main type | Open Sans; Arial/serif fallback | Body/headings |
| Body defaults | 20px; weight 300; line-height 1.8 | Spacious, light typography |
| Navigation | 15px; uppercase; weight 400 | Four top-level links |
| Service headings | 20px; bold; uppercase; 1px tracking | Repeated offering labels |
| Payment button | 24px; white on blue; 8px radius | Prominent explicit action |

Google Fonts references include Open Sans and an additional Raleway/Material Icons stylesheet near payment markup. A loaded font is not proof of widespread visible use. The logo lettering is a raster asset; no editable brand font or vector master was supplied.

### 9.3 Imagery and layout

The logo combines blue lettering, a green window/squeegee-like motif, and Window Cleaning / Pressure Washing wording. Home mixes property/window photography, pressure-washing imagery, a window illustration, and a promotional graphic. Inner banners place the subject to the left and fade into white: pressure washing, an oak-lined avenue, and a branded bucket.

No image proves a named customer project, staff identity, or exact location. The Unsplash attribution does not establish each asset's licence.

Source-supported patterns include a centered white wrapper with maximum width 1370px and subtle shadow, Bootstrap grid, shared header/footer, homepage carousel, inner-page introductions, repeated service blocks, About paragraphs, and a contact list. Navigation has four links, no discovered dropdowns or hierarchy. Active navigation has a blue treatment and decorative dot in CSS.

The visual structure devotes substantial space to imagery and an explicit payment button. Prospective-customer enquiry actions are less explicit. This hierarchy is inferred from source and assets; rendered page layout was not tested.

### 9.4 Responsive intent and accessibility

Viewport metadata, Bootstrap grids, and breakpoints at 992px, 768px, and 480px show responsive intent. Navigation items become full width below 768px; carousel controls and section padding also change. This is not proof of correct mobile rendering.

`main.js` defines off-canvas and sticky-header helpers but does not invoke them in its document-ready block. Do not assume a functioning hamburger menu or sticky header. Grid offsets deserve viewport testing; overflow was not measured.

Source concerns include generic image alt text, image-only promotion copy, no root `lang`, no `h1`, phone numbers used as headings, an unnamed social icon, and CSS removing anchor focus outlines. Contrast, keyboard operation, carousel announcements, reduced motion, and touch targets remain untested.

## 10. Functional and Technical Analysis

### 10.1 Capability inventory

| Capability | Observed evidence | Verification boundary |
|---|---|---|
| Navigation | Four linked HTML pages, all retrieved | Link structure verified; browser use not exercised |
| Carousel | Five slides; initializer sets one item, loop, arrows, dots, 500ms smart speed | Source configuration; autoplay not explicitly enabled in this initializer |
| Image popup | `image-popup` class, no matching initializer in main script | Working lightbox not verified; anchors target JPEGs |
| Scroll animation | Waypoints/Animate.css; fade/fade-up logic | Source-supported; runtime untested |
| Parallax | Stellar called on load; banner data attributes | Source-supported effect |
| Phone contact | Numbers without `tel:` anchors | Manual dialing or browser-dependent auto-detection |
| Email contact | Email text points to `#` | Not an email-client action |
| Lead capture | Form enclosed in HTML comment | No active first-party form verified |
| Payment | External CardPointe link | Handoff only; completion untested |
| Social | Facebook anchor | No feed/review integration found |
| Map | No active embed found | `#map` CSS is not evidence of a map feature |
| Search/account/booking/cart | Not found | Do not list as existing functionality |
| Analytics | No common GA/GTM or Meta pixel markers in page HTML | Does not rule out other/server-side measurement |

### 10.2 Identifiable stack and dependencies

| Technology | Evidence | Confidence / limits |
|---|---|---|
| HTML/CSS/JavaScript brochure frontend | `.html` URLs and public source | High for delivery; backend unknown |
| FREEHTML5 “Narrow” template lineage | Footer/source attribution | Template evidence; licence not audited |
| Bootstrap **3.3.5** | Version banner in public JS | Fetched version verified |
| jQuery **2.1.4** | Version banner in public JS | Fetched version verified |
| Modernizr **2.6.2** | Referenced filename | Identifiable dependency; no security assessment |
| Owl Carousel | CSS/JS and initializer | Presence verified; exact release not established |
| Easing, Waypoints, Stellar | Script references/calls | Presence verified |
| Animate.css and Icomoon | Stylesheets/font references | Nested font delivery not fully tested |
| Google Fonts | Font stylesheet references | External dependency |
| CardPointe | Branded hosted URL and card-image URLs | External payment handoff; no backend integration established |

**CMS unknown:** No authoritative CMS, hosting provider, login, or editing interface was established. `data-cke-saved-href` on the GlassRenu link may be an editor artifact but does not establish a current CMS. Do not infer WordPress or CRM integration.

**Local workspace distinction:** The local project has a Next.js starter scaffold. That does not establish that the live website uses Next.js. This documentation does not implement a migration or select a future technology stack.

### 10.3 SEO metadata and structure

- Titles substantially repeat “Clearview Coastal LLC - Window Cleaning and Pressure Washing in Savannah, Hilton Head, and surrounding areas”; inner pages add a final period. Service/location relevance exists, but page purposes are not differentiated.
- No standard meta description or canonical link was found in the inspected HTML.
- Open Graph and Twitter tags exist with empty values.
- No `h1` was found. Home uses `h3` for its welcome; inner pages use `h2` titles and `h3` subsections. Header/footer numbers are also headings.
- No JSON-LD block was found; validated LocalBusiness markup was not established.
- `/` and `/index.html` both return equivalent Home content. A canonical/redirect policy should be intentional.
- All five services share one URL. Dedicated pages could support depth if substantial approved content exists; thin duplicate pages are not recommended.
- Image alt text omits the promotion and useful descriptions.
- The address is a PO Box. Future local-business metadata must reflect actual service-area operations rather than inventing a storefront.

Search rankings, indexing, backlinks, organic traffic, and search-engine canonical selection were not measured. Missing sitemap files do not establish an indexing failure.

### 10.4 Accessibility and resilience

Source findings support remediation and testing, not a blanket compliance verdict. A future implementation should provide a meaningful page heading, logical heading order, language declaration, named controls, visible focus, accessible contact actions, and text equivalents for important image content.

`.js .animate-box` defaults to opacity zero until animation scripts reveal content. A script failure could affect visibility; this is a code-level risk, not a reproduced outage. Essential text/contact actions should remain usable when nonessential effects fail.

### 10.5 Performance

All **24 checked first-party JPEG/CSS/JavaScript resources** returned 200; the favicon returned 404. Nested fonts and every external request were not tested.

The five homepage JPEGs total approximately **1.40 MB in downloaded file bytes**, before other resources. The largest are roughly 408 KB and 415 KB. No `srcset`, modern-format alternative, or explicit lazy-loading attribute was found on the inspected image tags. The template references six local CSS files and eight local scripts, plus fonts and card images from external hosts.

These are optimization opportunities, not measured load-time failures. No Core Web Vitals, cache behavior, compression, CPU cost, or device timing was established. Baseline measurement should precede performance claims.

### 10.6 Security/privacy boundaries

Pages were retrievable over HTTPS. Security headers, certificates, server patching, vulnerabilities, and authentication were not audited. Old library versions justify review, but do not demonstrate an exploitable vulnerability by themselves.

No active first-party form, privacy notice, cookie banner, or terms page was discovered. Fonts/payment images create external dependencies. Actual data collection and applicable obligations require review; absence of a policy page alone establishes neither compliance nor a violation.

## 11. Content Inventory and Migration Requirements

### 11.1 Content disposition

| Content / function | Current location | Recommended treatment | Acceptance condition |
|---|---|---|---|
| Name/logo | All pages | **Preserve as-is** unless rebranding approved | Recognizable, accurate identity |
| Phones/state labels | Header/footer/Contact | **Preserve values; improve links** | Correct numbers/mapping; tested actions |
| Email/PO Box | Contact | **Preserve after confirmation; repair links** | Working email action; no false storefront |
| Business/service/geography summary | Home | **Preserve meaning; restructure** | All services, audience breadth, geography retained |
| Oldest/quality/courtesy claims | Home | **Review/update** | Approved, supportable wording |
| Five service descriptions | Services | **Preserve scope; expand** | Real inclusions/exclusions, no invented guarantees |
| Screen advice | Services | **Preserve/clarify** | Included-versus-extra status confirmed |
| Package offer | Home image | **Review before removal; convert to text** | Valid terms and enquiry destination |
| GlassRenu claim | Services | **Verify then preserve/update** | Current credential/permissions |
| History | About | **Preserve approved facts; update relative time** | Chronology checked |
| Staff roles | About | **Review with client** | Current facts and publication approval |
| Payment link | All pages | **Preserve functionality** | Manual destination/merchant check |
| Commented form | Contact source | **Do not treat as working functionality** | New form separately scoped and tested |
| Repeated header/footer | All pages | **Consolidate components** | Consistent contact/payment data |
| Metadata/headings | All pages | **Improve** | Unique metadata, meaningful semantics |
| Duplicate Home URLs | `/`, `/index.html` | **Consolidate deliberately** | Existing links still resolve |
| Facebook | Footer | **Preserve/update after ownership check** | Approved, accessible destination |
| Template/demo-image credits | Footer | **Review before removal** | Licence obligations resolved |
| Reviews/projects/legal content | Not found | **Request approved material** | No fabricated evidence or policies |

### 11.2 Image inventory

All ten assets were fetched and visually inspected. Dimensions are intrinsic JPEG dimensions, not rendered dimensions; sizes are approximate decimal KB. Archive originals and establish reuse rights before changing them.

| Asset | Source URL | Dimensions / size | Content and migration guidance |
|---|---|---|---|
| Logo | [Logo_sm.jpg](https://clearviewcoastal.com/images/Logo_sm.jpg) | 137 × 72; 49 KB | Blue/green identity and service wording. **Critical**; request vector/high-resolution master |
| Home slide 1 | [img_large_1.jpg](https://clearviewcoastal.com/images/img_large_1.jpg) | 1370 × 637; 350 KB | Shuttered window/greenery. **Medium**; verify rights and alt strategy |
| Home slide 2 | [img_large_2.jpg](https://clearviewcoastal.com/images/img_large_2.jpg) | 1370 × 637; 408 KB | Pressure washing steps. **Medium**; not a documented customer job |
| Home slide 3 | [img_large_3.jpg](https://clearviewcoastal.com/images/img_large_3.jpg) | 1370 × 637; 103 KB | Window illustration. **Medium**; avoid implying product sales |
| Home slide 4 | [img_large_4.jpg](https://clearviewcoastal.com/images/img_large_4.jpg) | 1370 × 637; 415 KB | Residential arched windows. **Medium**; optimize and verify rights |
| Offer slide | [img_large_5.jpg](https://clearviewcoastal.com/images/img_large_5.jpg) | 1370 × 636; 124 KB | Package-discount copy. **High message priority**; graphic replaceable after review |
| Services banner | [services.jpg](https://clearviewcoastal.com/images/services.jpg) | 1919 × 772; 170 KB | Pressure washing, fading to white. **Medium**; no implied staff identity |
| About banner | [about.jpg](https://clearviewcoastal.com/images/about.jpg) | 1919 × 772; 351 KB | Oak avenue. **Medium**; exact location/licence unknown |
| Contact banner | [bucketheader.jpg](https://clearviewcoastal.com/images/bucketheader.jpg) | 1919 × 772; 127 KB | Branded bucket/tools. **Medium**; useful business-specific image |
| Service icon | [squeegee2sm.jpg](https://clearviewcoastal.com/images/squeegee2sm.jpg) | 75 × 72; 18 KB | Blue squeegee used five times. **Low asset priority**; intentional decorative/informative semantics |

Other dependencies include CardPointe images under `/admin/hpp/img/cc--visa.png`, `cc--mastercard.png`, `cc--discover.png`, and `cc--amex.png` on the payment host; Google Fonts; Icomoon files; six local stylesheets; and eight local scripts. Card-image rendering and all nested font delivery were not verified. Replace the missing favicon with an approved brand asset.

### 11.3 URL migration proposal

This map applies **only if** redevelopment adopts extensionless routes. It is not an approved route change; retaining existing URLs is also valid.

| Existing URL | Suggested destination | Required behavior |
|---|---|---|
| `/` | `/` | Preserve primary Home |
| `/index.html` | `/` | Permanent redirect if `/` is canonical |
| `/services.html` | `/services` | Permanent redirect; preserve five offerings |
| `/about.html` | `/about` | Permanent redirect; preserve approved history |
| `/contact.html` | `/contact` | Permanent redirect; preserve contact routes |
| Linked JPEG URLs | Retain or map intentionally | Avoid accidentally breaking shared images/offers |
| External payment URL | Same unless replacement approved | Preserve payment intent |

Do not redirect every legacy page to Home. Update internal links and canonical metadata, generate a sitemap, and check for chains/loops. Supplement the inventory with server logs, CMS records, and Search Console before launch.

### 11.4 Proposed redevelopment acceptance checklist

- Client approves identity, contacts, service areas/scope, staff facts, commercial claims, certification, and promotion terms.
- All existing page intents and approved content remain represented.
- Legacy URLs resolve to corresponding content without loops or accidental 404s.
- Phone/email actions are tested; payment destination/merchant identity is manually verified without a charge.
- Any new form has validation, spam handling, correct delivery, success/failure states, privacy treatment, and a response owner; use approved test data.
- Mobile layouts, keyboard navigation, visible focus, control names, headings, alternatives, and motion preferences are tested.
- Metadata, canonical URLs, social previews, sitemap, favicon, and indexing settings are verified.
- Licensed imagery is optimized and performance measured against a baseline.
- Essential contact/content remains available if animation scripts fail.
- Originals, approvals, URL mappings, and rollback information are retained.

## 12. Observations and Improvement Opportunities

All items here are **recommendations**, not existing features or confirmed client requirements. Impact is qualitative; no numeric conversion or revenue uplift is claimed.

**P0:** Before/during replacement launch. **P1:** First improvement release. **P2:** Later, after evidence and operational agreement.

| Opportunity | Site-specific evidence | Business impact | Priority | Suggested action / dependency |
|---|---|---|---|---|
| Repair contact actions | Email/website use `#`; phones lack `tel:` | High: principal lead path | **P0** | Confirm values, correct links, test devices |
| Protect payment | Repeated CTA; provider untested | High: customer operations | **P0** | Preserve exact destination; client verifies merchant flow |
| Validate stale/sensitive claims | Oldest, relative dates, roles, certification, discount | High: credibility/expectations | **P0** | Approve facts and terms before republication |
| Preserve URLs/content | Four legacy HTML pages plus alias | High: continuity | **P0** | Explicit inventory, redirect/canonical policy |
| Add clear enquiry CTA | Prominent payment button, no service-enquiry button | High potential: acquisition clarity | **P1** | Approved request-service/estimate action; no unapproved “free” promise |
| Introduce reliable form if wanted | Existing form commented out | High potential, capacity-dependent | **P1** | Real backend/routing, minimal fields, accountable follow-up |
| Make offer accessible | Image-only slide 5 | High: commercial message visibility | **P1** | Approved HTML offer text, terms, contextual CTA |
| Clarify service/process/coverage | One- or two-sentence descriptions | High: lead quality | **P1** | Real inclusions, exclusions, methods, preparation, coverage |
| Fix semantics/accessibility | No H1/lang, focus removal, generic alt, unnamed social icon | High: access and usability | **P1** | Semantic templates and manual checks |
| Improve SEO/share metadata | Repeated titles, missing description/canonical, empty social tags | Medium–high: discovery clarity | **P1** | Unique metadata, approved business data, sitemap/social asset |
| Test mobile journey | Responsive CSS but unused off-canvas helper | High potential; failure unproven | **P1** | Real viewport/touch tests, prioritize contact/payment |
| Modernize assets/dependencies | Legacy libraries, 1.40 MB carousel images | Medium–high: maintainability/performance potential | **P1** | Measure, optimize images, remove unnecessary effects, retest |
| Clean footer/favicon | Template copyright, `Narrow` placeholder, favicon 404 | Medium: professionalism | **P1** | Resolve licensing and use accurate branded assets |
| Add genuine proof | No testimonials/attributed case studies | Medium–high: confidence | **P2** | Consented reviews and authentic project evidence |
| Expand service/location pages selectively | Five services share a URL; coverage broad | Medium: deeper qualification | **P2** | Unique useful content based on actual operations |
| Measure outcomes | No visible common analytics markers; no business data | Medium–high: prioritization | **P2**, earlier if required | Agree privacy-aware measurement and booking reconciliation |
| Explore recurring maintenance | Complementary services | Potential long-term value | **P2** | Confirm demand, pricing, capacity, and strategic fit |

A chatbot, portal, booking engine, new carousel, or onsite payment system is not automatically justified. Functionality should fit actual customer needs and staff operations.

## 13. Client Discovery Questions and Assumptions

### 13.1 Questions before implementation

| Topic | Questions | Decision supported |
|---|---|---|
| Priorities | More enquiries, better-qualified work, commercial growth, retention, or easier payment? Which services should grow? | Scope and CTA hierarchy |
| Target customers | Actual residential/storefront/commercial mix? Ideal and unsuitable customers/property types? | Audience strategy |
| Geography | Exact cities/ZIP codes? Travel fees/capacity limits? Do regional numbers route differently? | Local content and qualification |
| Ownership/staff | Are ownership history and named roles current? Who approves personal details? | About accuracy |
| Longevity | Evidence for “oldest”? Would confirmed “serving the area since 1988” be acceptable instead? | Supportable positioning |
| Scope | Windows inside/outside, screens, tracks, frames, downspouts, disposal, height limits? | Accurate service promises |
| Methods | Meaning of low pressure? Eligible surfaces, roofs, glass types and damage limits? | Suitability/exclusion content |
| Credentials | Current GlassRenu certification and permitted marks? Approved insurance/licence/guarantee statements? | Trust evidence |
| Prices/offers | Is the package discount active? Terms, minimum charge, estimate cost, publication preferences? | Commercial copy |
| Intake | Who answers calls/emails? Hours, response times, desired form destination? | Functional requirements |
| Scheduling | Enquiry, estimate request, or confirmed booking? Weather/access/rescheduling process? | Correct flow |
| Payment | Current CardPointe URL, accepted methods, invoice matching, receipts, fees/support? | Operational continuity |
| Branding | Required logo/colors/tone? Vector source and image licences available? | Design constraints |
| Proof | Approved reviews, project photos, before/after examples, commercial references? | Credibility content |
| Editing | Who maintains services/offers/staff details? Approval process and preferred tools? | CMS/governance |
| Integrations | Existing CRM, scheduling, accounting, email systems? Which integrations are required? | Technical architecture |
| Legal/privacy | Applicable policies, asset/template licences, data retention and consent requirements? | Approved implementation |
| Measurement | Analytics/Search Console/lead records available? What defines a qualified lead and success? | Baseline and validation |
| Future | Expansion, hiring, new services, recurring plans, ownership transition? | Roadmap |
| Delivery | Budget, launch date, approver, maintenance owner, hosting/domain access? | Delivery planning |

### 13.2 Assumptions register

| Assumption / unknown | Current handling | Required confirmation |
|---|---|---|
| Published services still offered | Recorded as website content, not independently checked operations | Client catalogue approval |
| Staff/contact data current | Preserved with freshness caveat | Owner/office check |
| Oldest claim defensible | Site claim only | Evidence or replacement wording |
| Certification current | Site claim only | Credential and permission |
| Discount active | Recorded because displayed; no invented terms | Offer status/conditions |
| Phone/email principal acquisition channels | Inferred from structure | Workflow and channel data |
| Estimate/schedule/invoice lifecycle | Plausible, not verified | Staff process walkthrough |
| Property managers important segment | Inferred buyer role | Customer data/business priorities |
| No other public pages exist | **Not assumed** | Server/CMS/Search Console inventory |
| Mobile/payment work for customers | **Not assumed** | Manual device/provider tests |
| Images licensed for reuse | **Not assumed** | Provenance/licence records |

## 14. Sources and Coverage

### 14.1 Evidence register

| ID | Source | Evidence supplied |
|---|---|---|
| S1 | [Home](https://clearviewcoastal.com/) / [alias](https://clearviewcoastal.com/index.html) | Identity, geography, customer scope, claims, images, contact/payment links |
| S2 | [Services](https://clearviewcoastal.com/services.html) | Five offerings, screen suggestion, methods, certification claim |
| S3 | [About](https://clearviewcoastal.com/about.html) | History, ownership chronology, values, staff |
| S4 | [Contact](https://clearviewcoastal.com/contact.html) | Address, phones, email, placeholder links, inactive form |
| S5 | [Stylesheet](https://clearviewcoastal.com/css/style.css) | Palette, typography, layout, responsive/focus/animation rules |
| S6 | [Main JavaScript](https://clearviewcoastal.com/js/main.js) | Carousel, animation, parallax initialization; unused helpers |
| S7 | [jQuery](https://clearviewcoastal.com/js/jquery.min.js) / [Bootstrap](https://clearviewcoastal.com/js/bootstrap.min.js) | Public version banners |
| S8 | [Discount image](https://clearviewcoastal.com/images/img_large_5.jpg) | Promotion absent from HTML text |
| S9 | [CardPointe](https://clearviewcoastal.securepayments.cardpointe.com/pay?) | Linked destination only; automated access blocked |
| S10 | [GlassRenu](https://glassrenu.com/) | Linked credential reference only; automated access blocked |
| S11 | [Facebook](https://www.facebook.com/clearviewcoastal/?ref=br_rs) | Social URL and HTTP reachability only |
| S12 | [Image inventory](#112-image-inventory) | Directly viewed logo, photos, illustration, icon, promotion |

**Used:** The user-supplied website and its linked public source/assets. Business facts are grounded in these sources, not external company databases.

**Unavailable or limited:** Internal records/interview, independent comparative/certification verification, authoritative server inventory, analytics/performance baseline, interactive device tests, and payment-provider content. Coverage is limited to this named company and discovered site; no exhaustive market or competitor research is claimed.

**Recommended next evidence step:** Review Critical/High preservation items and discovery questions with the business owner or designated approver before turning this document into an implementation backlog.

## 15. Executive Summary

Clearview Coastal LLC presents itself as an established window-cleaning and pressure-washing provider serving Savannah, Hilton Head, and surrounding areas, with residential, storefront, and commercial customers. It also offers glass restoration, gutter cleaning, and roof debris removal. Its strongest identity is courteous, honest, personal service rooted in a founding story dating to 1988. Published claims and current operating details require appropriate confirmation.

The discovered website has **four distinct pages: Home, Services, About, and Contact**, plus a homepage alias. It supports service discovery, local recognition, trust, offline enquiry, and an external **CardPointe “Pay Your Bill”** journey. Acquisition, qualified enquiries, additional work, and customer retention are inferred objectives; no formal growth targets or approved requirements were supplied.

The most important preservation requirements are the name/logo, correctly labelled regional numbers, email, PO Box address, five services, service-area language, legacy URL access, and payment destination. The history, courtesy values, GlassRenu claim, and **pressure-washing package-discount promotion embedded in an image** must not disappear unnoticed. Staff roles, credentials, comparative claims, promotional terms, and asset rights need review.

Immediate opportunities are practical: repair contact actions, clarify the enquiry path, retain payment access, make the offer accessible as text, explain service scope, and improve page semantics and metadata. The Contact form is commented out, not an active lead-capture feature. Mobile behavior, accessibility, performance, and payment completion still need direct testing.

A successful redevelopment should make it easier for appropriate customers to understand services, trust the team, enquire, and pay while retaining the business's recognizable local identity. Final scope depends on client priorities, coverage, customer mix, service/pricing policies, staff workflow, payment needs, branding preferences, and an agreed definition of success.
