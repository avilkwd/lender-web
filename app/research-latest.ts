import type { CommunityNote, PriceNote, ResearchListing } from "./research-types";

export const latestListings: ResearchListing[] = [
  {
    "id": "first-nationwide-mortgage",
    "name": "1st Nationwide Mortgage",
    "role": "Lends and places deals",
    "group": "Wholesale DSCR / Non-QM",
    "access": "Broker access unverified",
    "accessDetails": "Commercial desk publishes intake; does not establish a formal wholesale/TPO agreement.",
    "fundingEvidence": "Commercial page describes both direct programs and routing some transactions to specialist lenders; confirm lender of record.",
    "coverage": "Select US states and national placement network; verify property location.",
    "multifamily": "Commercial apartment financing.",
    "mixedUse": "Commercial mixed-use financing.",
    "loanSize": "$500K–$10M+.",
    "notes": "Typical commercial leverage 65–75% LTV, 5/7/10-year fixed/balloon term with 25/30-year amortization. Recourse and prepayment vary; do not treat placement terms as own capital.",
    "sources": [
      {
        "label": "Commercial loan products",
        "url": "https://www.1stnwm.com/commercial-loans/"
      },
      {
        "label": "Contact desk",
        "url": "https://www.1stnwm.com/contact/"
      },
      {
        "label": "State coverage",
        "url": "https://www.1stnwm.com/states/"
      }
    ],
    "dscr": "Typically 1.20–1.30 per commercial overview"
  },
  {
    "id": "3650-capital",
    "name": "3650 Capital / 3650 REIT",
    "role": "Direct lender",
    "group": "Agency / institutional",
    "access": "Commercial broker access",
    "accessDetails": "Broker-arranged originations documented; institutional loan desk rather than standardized wholesale pricing.",
    "fundingEvidence": "Direct CRE originator and lender through managed capital.",
    "coverage": "National.",
    "multifamily": "Multifamily transitional and large-loan programs.",
    "mixedUse": "Mixed-use listed across transitional lending scope.",
    "loanSize": "Transitional from $20M; bridge from $25M in separate sheet.",
    "notes": "Older transitional sheet: 2–3 years plus extensions, 55–75% LTV, first senior mortgage, nonrecourse carveouts/possible completion guaranty. Verify live terms and source of funds.",
    "sources": [
      {
        "label": "Transitional lending sheet (older)",
        "url": "https://3650capital.com/wp-content/uploads/2022/12/3650_TransitionalLending-Tear-Sheet-V279.pdf"
      },
      {
        "label": "Bridge sheet (2024)",
        "url": "https://3650capital.com/wp-content/uploads/2024/02/3650_OnePager_Bridge_Feb-202452.pdf"
      },
      {
        "label": "Meridian-arranged multifamily loan",
        "url": "https://www.connectcre.com/stories/3650-reit-originates-103m-mezzanine-loan-for-multifamily-portfolio/"
      }
    ]
  },
  {
    "id": "alpine-funding-corp",
    "name": "Alpine Funding Corp.",
    "role": "Lends and places deals",
    "access": "Commercial broker access",
    "accessDetails": "Company expressly works with brokers and individuals; confirm whether the file is direct or placed before sharing borrower information.",
    "fundingEvidence": "Company describes direct lending plus a broader lender network; separate from Alpine Capital Bank.",
    "coverage": "Confirm exact state coverage and lender-of-record.",
    "multifamily": "Dedicated 5+ multifamily program; recent apartment transaction published.",
    "multifamilyRange": {
      "min": 5
    },
    "mixedUse": "Shared multifamily and mixed-use financing page; recent $325K mixed-use loan displayed.",
    "loanSize": "$200K–$50M.",
    "notes": "Up to 75% LTV; tax/insurance impounds required. Application lists fixed and ARM options, but DSCR, 30-year mixed-use eligibility and which products use own funds remain open.",
    "sources": [
      {
        "label": "Multifamily and mixed-use program",
        "url": "https://alpinefundingcorp.com/multi-family-and-mixed-use/"
      },
      {
        "label": "Company role",
        "url": "https://alpinefundingcorp.com/"
      },
      {
        "label": "Broker channel",
        "url": "https://alpinefundingcorp.com/home/"
      }
    ],
    "group": "Private capital"
  },
  {
    "id": "archwest-capital",
    "name": "Archwest Capital / Archwest Lending",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Direct broker relationship and dedicated support team. Compensation and broker protection described.",
    "fundingEvidence": "Company legal footer identifies Archwest Funding LLC and Archwest Lending LLC and lender licenses. Affiliated brokerage may arrange California loans.",
    "coverage": "U.S. licensed states; consult official lending map.",
    "multifamily": "5–9 residential units, bridge and fix/flip",
    "mixedUse": "",
    "loanSize": "$150K–$5M+ bridge; $200K–$5M+ rehab",
    "notes": "Bridge term 6–15 months, 80% LTV and up to 75% cash-out, no prepayment penalty per FAQ. Mixed-use expressly excluded in current FAQ. Confirm term takeout eligibility.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://www.archwestcapital.com/products/"
      },
      {
        "label": "Broker desk",
        "url": "https://www.archwestcapital.com/brokers/"
      },
      {
        "label": "Collateral and prepayment FAQ",
        "url": "https://www.archwestcapital.com/faq/"
      }
    ],
    "multifamilyRange": {
      "min": 5,
      "max": 9
    }
  },
  {
    "id": "avant-capital",
    "name": "Avant Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Contact lending/origination team; no current formal broker agreement located.",
    "fundingEvidence": "Company markets direct commercial lending programs with traditional and institutional capital.",
    "coverage": "US commercial markets; verify location.",
    "multifamily": "Multifamily bridge.",
    "mixedUse": "Mixed-use bridge.",
    "loanSize": "Traditional $1M–$25M; institutional $5M–$75M.",
    "notes": "Traditional 12–24 months; institutional 12–36 months. Recourse alternatives available; pricing and overlays negotiated.",
    "sources": [
      {
        "label": "Lending terms",
        "url": "https://avant-capital.com/terms/"
      },
      {
        "label": "Direct lending platform",
        "url": "https://avant-capital.com/"
      }
    ]
  },
  {
    "id": "bayport-funding",
    "name": "Bayport Funding",
    "role": "Direct lender",
    "access": "Commercial broker access",
    "accessDetails": "Dedicated Bayport Broker Direct program; published FAQ describes referral and white-label table-funding channels separately.",
    "fundingEvidence": "Company describes itself as a direct portfolio lender; trade report documents a Webster credit facility.",
    "coverage": "NY-based; national lending advertised; confirm state availability per product.",
    "multifamily": "Dedicated 5–30-unit 30-year fixed DSCR product; purchase, refinance and cash-out.",
    "multifamilyRange": {
      "min": 5,
      "max": 30
    },
    "mixedUse": "Mixed-use bridge, construction and bridge-to-CO; permanent mixed-use DSCR unverified.",
    "loanSize": "DSCR up to $10M; FAQ lists $1M–$10M across multifamily lifecycle; mixed-use $1M–$8.5M.",
    "notes": "Multifamily DSCR up to 80% purchase LTV, 660+ FICO, interest-only option and foreign nationals considered. Mixed-use 12–18 months interest-only; up to 75% LTV, 65% LTARV and 80% TLTC; confirm eligibility and broker economics.",
    "fico": "660+ multifamily DSCR",
    "sources": [
      {
        "label": "Multifamily program",
        "url": "https://bayportfunding.com/multifamily-units/"
      },
      {
        "label": "Mixed-use program",
        "url": "https://bayportfunding.com/mixed-use/"
      },
      {
        "label": "Broker Direct program",
        "url": "https://bayportfunding.com/bayport-broker-direct/"
      },
      {
        "label": "Lender and broker FAQ",
        "url": "https://bayportfunding.com/bayport-funding-faq-bridge-loan-and-private-lending-questions-answered/"
      },
      {
        "label": "Company funding role",
        "url": "https://bayportfunding.com/about-bayport/"
      },
      {
        "label": "Trade credit-facility reporting",
        "url": "https://nyrej.com/print/56074"
      }
    ],
    "group": "Private capital"
  },
  {
    "id": "beb-credit",
    "name": "BEB Credit",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Public originations contact; formal broker approval and compensation not located.",
    "fundingEvidence": "Direct commercial debt platform affiliated with BEB Capital.",
    "coverage": "Nationwide.",
    "multifamily": "Multifamily senior bridge.",
    "mixedUse": "Mixed-use senior bridge.",
    "loanSize": "Up to $40M.",
    "notes": "12–36 months, max 70% LTV, nonrecourse with carve-outs, first mortgage, published origination fee 1–2%; debt-service and prepay terms require quote.",
    "sources": [
      {
        "label": "Lending strategy and terms",
        "url": "https://bebcredit.com/strategy/"
      },
      {
        "label": "About credit platform",
        "url": "https://bebcredit.com/about/"
      }
    ],
    "price": "SOFR + 400–600 bps (published strategy, researched 2026-11-30)",
    "priceType": "Floating spread; not an all-in rate"
  },
  {
    "id": "blue-gate-capital",
    "name": "Blue Gate Capital",
    "role": "Direct claim unverified",
    "access": "Commercial broker access",
    "accessDetails": "Official site advertises broker partnering/commission; dedicated broker portal; confirm lender-of-record and channel terms.",
    "fundingEvidence": "Company identifies as private-money lender; ultimate funding source and lender-of-record for each program not independently established.",
    "coverage": "Matrix excludes ID, MN, ND, NV, SD, UT, VT; confirm property state and program.",
    "multifamily": "Residential 5–9-unit DSCR; separate 5+ multifamily non-DSCR asset-based term.",
    "multifamilyRange": {
      "min": 5
    },
    "mixedUse": "Separate 5+ and mixed-use non-DSCR asset-based 30-year term, and bridge.",
    "loanSize": "5–9 DSCR $250K–$3M; separate 5+ and mixed-use term $100K–$10M; bridge $250K–$10M.",
    "notes": "Official matrix updated 10/28/2026: 5–9 DSCR 30-year fixed or 5/10-year IO, 75% purchase/rate-term, 70% cash-out; 680+ FICO, 680–700 capped at 70% LTV; DSCR 1.0 purchase/rate-term, 1.20 cash-out with exceptions; standard 5-4-3-2-1 or 3-2-1, alternative 1-year prepay. Separate 5+ and mixed-use non-DSCR program: 30-year fixed or 5/10-year IO, up to 75%, minimum coverage 0.80 purchase and 0.90 refinance, occupancy at least 70% above 50% LTV. Verify actual prepay and eligibility.",
    "fico": "680+ residential 5–9",
    "dscr": "1.0 purchase/rate-term; 1.2 cash-out (residential 5–9)",
    "sources": [
      {
        "label": "Official Oct. 28, 2026 program matrix (multifamily rental, p. 6)",
        "url": "https://bluegatecapital.s3.us-east-2.amazonaws.com/LoanPrograms/BlueGateLoanPrograms.pdf#page=5"
      },
      {
        "label": "Company and channel",
        "url": "https://bluegatecap.com/"
      },
      {
        "label": "Broker portal",
        "url": "https://brokerportal.bluegatecap.com/"
      }
    ],
    "group": "Private capital"
  },
  {
    "id": "blue-inc-capital",
    "name": "Blue-inc. Capital",
    "role": "Lends and places deals",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Official realtor and broker partner page invites customer financing enquiries; mortgage broker compensation unspecified.",
    "fundingEvidence": "Licensed Oregon mortgage lender; FAQ says it pairs borrower loans with individual investor capital. Confirm loan creditor and servicing entity.",
    "coverage": "OR.",
    "multifamily": "Multifamily housing bridge",
    "mixedUse": "Directory reports funded mixed-use multifamily with mobile-home-park component",
    "loanSize": "",
    "notes": "Official pricing is individually quoted. Directory reports $625K first lien purchase and rehab in Portland, funded Aug 2024 for 24 months; that property was mostly a mobile home park plus stick-built units. This is one example; confirm eligibility and terms for standard apartments or retail-residential mixed-use.",
    "sources": [
      {
        "label": "Official collateral list",
        "url": "https://blue-inc.com/"
      },
      {
        "label": "Broker and realtor route",
        "url": "https://blue-inc.com/realtors/"
      },
      {
        "label": "Investor capital and pricing disclosure",
        "url": "https://blue-inc.com/what-we-do/faqs/"
      },
      {
        "label": "Company-specific mixed-use funding example",
        "url": "https://privatelenderlink.com/transaction/215247/"
      }
    ]
  },
  {
    "id": "briar-cliff-financial",
    "name": "Briar Cliff Financial Services",
    "role": "Lends and places deals",
    "access": "Broker access unverified",
    "accessDetails": "Has its own brokerage service; acceptance of outside brokers and compensation unverified.",
    "fundingEvidence": "Company separates own direct lending from brokerage; its published story names apartment and mixed-use lending.",
    "coverage": "Western Pennsylvania and nearby OH/WV markets; confirm county and product.",
    "multifamily": "Multifamily collateral named; verify 5+ unit minimum/maximum and property condition requirements.",
    "mixedUse": "Mixed-use collateral named in own-lending history; qualify permitted commercial share.",
    "loanSize": "Own direct program $50K–$1.1M; separately brokered $1M–$15M.",
    "notes": "Direct program advertises terms of 1–7 years, interest-only or up to 25-year amortization, first/second liens, up to 85% LTV, personal recourse, and in-house appraisal. Undated general website price range is not a live quote; permanent 30-year DSCR not established.",
    "sources": [
      {
        "label": "Own lending",
        "url": "https://www.bcfsllc.com/-lending-services"
      },
      {
        "label": "Company collateral and role",
        "url": "https://www.bcfsllc.com/our-story"
      },
      {
        "label": "Separate brokerage program",
        "url": "https://www.bcfsllc.com/brokerage-services"
      },
      {
        "label": "Regional lender directory",
        "url": "https://privatelenderlink.com/profile/briar-cliff-financial-services/"
      }
    ],
    "group": "Private capital"
  },
  {
    "id": "capital-funding-financial",
    "name": "Capital Funding Financial / Capital Funding",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Published broker program, broker portal, relationship protection and commission up to 5%; get agreement and eligible loan-specific compensation.",
    "fundingEvidence": "NMLS 1500207; AAPL identifies firm and Private Lender Link describes direct balance-sheet funding.",
    "coverage": "Boca Raton, FL; confirm eligible states",
    "multifamily": "5+ explicit, small-balance commercial and bridge",
    "mixedUse": "Eligible for small-balance commercial and bridge; residential/commercial split unposted",
    "loanSize": "$250k–$5M term; $250k–$25M bridge",
    "notes": "Small-balance commercial: 1, 2, 5, 10 or 30-year options, IO or amortizing; up to 80% LTV, 1.5–3% origination, advertised prepay 1–5 years depending term. Bridge 6–24 months, asset-specific LTV; no-prepay option on private money product. All pricing indicative, not quote.",
    "sources": [
      {
        "label": "Small-balance commercial",
        "url": "https://capitalfunding.com/services/small-balance-commercial-loans/"
      },
      {
        "label": "Multifamily bridge",
        "url": "https://capitalfunding.com/services/multifamily-bridge-loan/"
      },
      {
        "label": "Broker program",
        "url": "https://capitalfunding.com/broker-program/"
      },
      {
        "label": "Private money criteria",
        "url": "https://capitalfunding.com/private-money-lender-florida/"
      },
      {
        "label": "AAPL membership",
        "url": "https://aaplonline.com/directory/capital-funding-financial/"
      },
      {
        "label": "Balance sheet / funding profile",
        "url": "https://privatelenderlink.com/profile/capital-funding-financial/"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "price": "Term starting 5-year Treasury + 200 bps; MF bridge starts 9.49%; private money 9.99–12.49%",
    "priceType": "Public advertised indications, accessed Nov 2026; different products",
    "fico": "No minimum on private money; term confirm",
    "dscr": "Request asset-specific minimum",
    "review": "Mixed signals: Birdeye aggregates 4.6/5 (73 reviews), with positive speed and service anecdotes; BBB shows A+ accreditation; Trustpilot 1.8/5 (19), including negative experiences, but firm warns some reviews concern unrelated similarly named personal-loan companies. Check exact entity and recent comparable commercial closings.",
    "reviewSources": [
      {
        "label": "Birdeye reviews",
        "url": "https://reviews.birdeye.com/capital-funding-financial-llc-157319530780463"
      },
      {
        "label": "BBB accreditation and rating",
        "url": "https://www.bbb.org/us/fl/boca-raton/profile/loans/capital-funding-financial-llc-0633-90412013"
      },
      {
        "label": "Trustpilot; possible mistaken identity",
        "url": "https://www.trustpilot.com/review/capitalfundingfinancial.com"
      }
    ]
  },
  {
    "id": "cb-south-capital",
    "name": "CB South Capital / Clifton Blake",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Direct private credit contact on official term sheet; broker onboarding and compensation not published; request permission before broker submission.",
    "fundingEvidence": "Official term sheet identifies U.S. lending subsidiary of Clifton Blake Asset Management with syndication partners for larger balances.",
    "coverage": "NY and FL offices; PDF: AZ, CA, CO, FL, GA, NY, NC, SC, TX; directory lists additional states",
    "multifamily": "Multifamily listed; count ask",
    "mixedUse": "Mixed-use listed",
    "loanSize": "$2M–$25M per July 2025 PDF; PLL profile says $1M–$25M; ask current minimum",
    "notes": "First/second mortgages, 6–36 months, IO or amortizing with early repayment options; up to 75% LTV/80% LTC; larger loans may be syndicated. Ask for minimum interest/prepay, bridge pricing and fees; no term DSCR claim.",
    "sources": [
      {
        "label": "Official loan parameters (July 2025 PDF)",
        "url": "https://static1.squarespace.com/static/670852f9727ed52ec7175224/t/6877d84d5eb0e95b8c758269/1752684622536/CB_SouthCapital_RevisedJuly16.pdf"
      },
      {
        "label": "Company profile LinkedIn",
        "url": "https://www.linkedin.com/company/cb-south-capital"
      },
      {
        "label": "Industry lender profile",
        "url": "https://privatelenderlink.com/profile/cb-south-capital/"
      }
    ]
  },
  {
    "id": "central-lending",
    "name": "Central Lending",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Company publishes loan officer/broker page; confirm current enrollment and fee agreement.",
    "fundingEvidence": "FAQ describes direct lender.",
    "coverage": "39 states per company; confirm current map.",
    "multifamily": "Commercial bridge 5+ units; fix-and-flip includes 5–10 units.",
    "mixedUse": "Mixed-use bridge and rehab.",
    "loanSize": "Up to $3M bridge; FAQ aggregate limits $5M or ten assets.",
    "notes": "Typically 12-month bridge; current product detail page is client-side rendered, search-indexed guidelines should be confirmed with AE. Permanent 5+ DSCR not documented.",
    "sources": [
      {
        "label": "Bridge loan",
        "url": "https://centrallending.com/bridge-loan"
      },
      {
        "label": "Direct lender FAQ",
        "url": "https://centrallending.com/faqs"
      },
      {
        "label": "Loan officers and brokers",
        "url": "https://sites.google.com/centrallending.com/centrallending/loan-officers-brokers"
      },
      {
        "label": "Fix-and-flip guidelines",
        "url": "https://centrallending.com/fix-and-flip"
      }
    ],
    "multifamilyRange": {
      "min": 5
    }
  },
  {
    "id": "certain-lending",
    "name": "Certain Lending",
    "role": "Direct lender",
    "group": "Wholesale DSCR / Non-QM",
    "access": "Broker access unverified",
    "accessDetails": "Lender Price wholesale marketplace announcement and independent wholesale listing, but current broker onboarding terms not verified.",
    "fundingEvidence": "Company described as loan originator/direct lending provider; confirm actual lender and program desk.",
    "coverage": "National per marketplace announcement; verify exact states.",
    "multifamily": "5–10 unit rental portfolio lane, minimum three properties; vacant/stabilized 5–10 unit bridge also listed.",
    "mixedUse": "Not documented for these products.",
    "loanSize": "$150K–$5M rental portfolio; $150K–$1.5M bridge.",
    "notes": "Rental portfolio 30-year fully amort or ARM, max 75% LTV (cash-out 70%), entity/personal guarantee. Bridge term 6/12/18/24 mo; no rural. Single-asset 5+ DSCR eligibility needs confirmation.",
    "sources": [
      {
        "label": "Products",
        "url": "https://www.certainlending.com/products"
      },
      {
        "label": "Wholesale marketplace announcement",
        "url": "https://lenderprice.com/certain-lending-joins-lender-price-marketplace-to-bring-innovative-loan-solutions-nationwide/"
      },
      {
        "label": "Wholesale lender directory",
        "url": "https://loanofficer.ai/wholesale-lenders/certain-lending"
      }
    ],
    "multifamilyRange": {
      "min": 5,
      "max": 10
    },
    "fico": "680 per listed rental portfolio / bridge programs"
  },
  {
    "id": "cohi-capital",
    "name": "CoHi Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Public borrower intake; formal third-party broker submission and fee agreement remain open.",
    "fundingEvidence": "Company says direct funding of commercial equity loans. Aspen Chamber listing corroborates local business identity.",
    "coverage": "CO; other select states per company, subject to inquiry.",
    "multifamily": "Multifamily commercial hard money",
    "mixedUse": "",
    "loanSize": "$50K–$3M",
    "notes": "Official program quotes 11–13% rates, 2–5 points, no upfront due diligence fees; up to 70% as-is LTV and up to 24 months. Prepay negotiated. Confirm 5+ unit threshold and mixed-use collateral.",
    "sources": [
      {
        "label": "Commercial property eligibility",
        "url": "https://cohicapital.com/commercial-loans/"
      },
      {
        "label": "Official rates and terms",
        "url": "https://cohicapital.com/pricing-terms/"
      },
      {
        "label": "Aspen Chamber listing",
        "url": "https://aspenchamber.org/business-directory/cohi-capital/"
      }
    ],
    "price": "11–13%",
    "priceType": "Published pricing range; 2–5 points additional"
  },
  {
    "id": "commercial-loans-of-texas",
    "name": "Commercial Loans of Texas / Home Equity Lending",
    "role": "Direct claim unverified",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Commercial broker form, explicit fee protection/referral; confirm whether file is funded and closed by this company.",
    "fundingEvidence": "Self-describes funding; Home Equity Lending identifies ownership of Commercial Loans of Texas. Actual funding/closing entity and balance sheet not independently confirmed.",
    "coverage": "Magnolia, TX; advertises 43 states",
    "multifamily": "5+ on commercial/property-specific product; term and bridge advertised",
    "mixedUse": "Mixed-use listed; confirm eligible occupancy mix",
    "loanSize": "$200k minimum on posted commercial grid",
    "notes": "November 2026 grid advertises 30-year fixed and DSCR up to 75% LTV; affiliated MF page also lists 5–10-year permanent with 30-year amortization and 12–36-month bridge. Do not assume all 5+ or mixed-use fit the same rate sheet; request actual term sheet, broker agreement and closing lender.",
    "sources": [
      {
        "label": "November program grid",
        "url": "https://commercialloansoftexas.com/programs-and-rate-sheets/"
      },
      {
        "label": "Broker form",
        "url": "https://commercialloansoftexas.com/broker-commercial-loan/"
      },
      {
        "label": "5+ and mixed-use commercial",
        "url": "https://commercialloansoftexas.com/commercial-loans-new-jersey/"
      },
      {
        "label": "Multifamily program affiliate",
        "url": "https://homeequitylending.com/multifamily-loans/"
      },
      {
        "label": "Common operator",
        "url": "https://homeequitylending.com/get-a-written-quote/"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "dscr": "Affiliated MF page says typically 1.20–1.25; confirm current property-specific minimum"
  },
  {
    "id": "conventus-lending",
    "name": "Conventus",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Partner/referral channel and published strategic broker relationship role; ask whether independent mortgage broker submissions and comp agreement are available.",
    "fundingEvidence": "Company and Private Lender Link identify direct loan origination/funding.",
    "coverage": "Multiple markets nationwide; verify exact location.",
    "multifamily": "Bridge 5–29 units.",
    "mixedUse": "Bridge mixed-use ≥60% residential income.",
    "loanSize": "Up to $15M bridge.",
    "notes": "12–18 month term. Multifamily/mixed-use maximum leverage: 80% purchase, 75% rate/term, 70% cash-out; 5+ permanent DSCR takeout not established.",
    "sources": [
      {
        "label": "Bridge loan matrix",
        "url": "https://www.cvlending.com/bridge-loans/"
      },
      {
        "label": "Partner with Conventus",
        "url": "https://www.cvlending.com/partner-with-conventus/"
      },
      {
        "label": "Broker relationship channel evidence",
        "url": "https://www.cvlending.com/careers/strategic-account-relationship-manager/"
      },
      {
        "label": "Lender profile",
        "url": "https://privatelenderlink.com/profile/conventus/"
      }
    ],
    "multifamilyRange": {
      "min": 5,
      "max": 29
    },
    "price": "From 8.50% published bridge rate researched 2026-11-30; confirm MF/MU",
    "priceType": "Advertised starting rate; not a quote",
    "review": "Birdeye displayed 4.1/5 across 91–93 aggregated Google ratings in checked snapshots. Reviewers describe communication, smooth investment-loan closings, and easier DSCR transactions; property unit counts unclear. BBB A+ accredited; its reviews page had zero reviews.",
    "reviewSources": [
      {
        "label": "Birdeye/Google reviews",
        "url": "https://reviews.birdeye.com/conventus-holdings-corp-157320762581817"
      },
      {
        "label": "BBB profile (business rating, not consumer score)",
        "url": "https://www.bbb.org/us/ca/san-francisco/profile/mortgage-lenders/conventus-lending-1116-963599"
      },
      {
        "label": "BBB reviews",
        "url": "https://www.bbb.org/us/ca/san-francisco/profile/mortgage-lenders/conventus-lending-1116-963599/customer-reviews"
      }
    ]
  },
  {
    "id": "crawford-real-estate-services",
    "name": "Crawford Real Estate Services",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Placement / referral",
    "accessDetails": "Published real estate and mortgage broker referrals; request precise commission and process.",
    "fundingEvidence": "Commercial/broker pages identify direct lender; trade directory reports in-house funding and servicing.",
    "coverage": "CA.",
    "multifamily": "Apartments and multifamily commercial loans",
    "mixedUse": "Mixed-use commercial loans",
    "loanSize": "From $50K per directory; confirm commercial cap",
    "notes": "Official program advertises starting 7.99% generally and no prepayment penalty on commercial options. No specific dated quote or collateral cap is published here. Request term, LTV, fees and note rate for the actual subject.",
    "sources": [
      {
        "label": "Commercial loan and eligible properties",
        "url": "https://crawford4funds.com/commercial-loans/"
      },
      {
        "label": "Loan referral partner page",
        "url": "https://crawford4funds.com/brokers/"
      },
      {
        "label": "California Mortgage Association lender listing",
        "url": "https://www.californiamortgageassociation.org/member-directory-lenders/entry/7cf0b/"
      },
      {
        "label": "Loan-size and funding directory",
        "url": "https://privatelenderlink.com/profile/crawford-real-estate-services/"
      }
    ],
    "price": "From 7.99%",
    "priceType": "Published general commercial program start; verify collateral"
  },
  {
    "id": "derby-copeland-capital",
    "name": "Derby Copeland Capital",
    "role": "Direct lender",
    "access": "Commercial broker access",
    "accessDetails": "Trade report names Arrow Real Estate Advisors as broker on the lender's mixed-use acquisition financing.",
    "fundingEvidence": "Private real estate credit platform's own published whole-loan investment strategy and reported lender closings.",
    "coverage": "NYC metro concentration; ask about other markets.",
    "multifamily": "Multifamily value-add and transitional whole loans; permanent DSCR unverified.",
    "mixedUse": "Mixed-use acquisition, refinance and transitional whole loans in NYC.",
    "loanSize": "Whole loans $1M–$200M.",
    "notes": "Typical 1–5-year interest-only bridge, approximately 65% LTV, with undated published starting spread over SOFR; current benchmark and all-in terms require dated quote. Commercial broker channel evidenced by a closing, not formal TPO approval.",
    "sources": [
      {
        "label": "Credit strategy and loan terms",
        "url": "https://www.derbycopeland.com/investment"
      },
      {
        "label": "Brokered mixed-use acquisition",
        "url": "https://traded.co/deals/new-york/mixed-use/loan/153-east-26th-street-2/"
      },
      {
        "label": "July 2026 Tribeca mixed-use loan",
        "url": "https://traded.co/deals/new-york/mixed-use/loan/derby-copeland-capital-closes-7-6-million-acquisition-loan-for-mixed-use-property-in-tribeca/"
      }
    ],
    "group": "Private capital"
  },
  {
    "id": "direct-money-lenders-rhf",
    "name": "Direct Money Lenders / Rental Home Financing",
    "role": "Lends and places deals",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Company states broker protection; published broker agreement under Rental Home Financing DBA. Verify current signed terms and lender of record.",
    "fundingEvidence": "Direct Money Lenders originates, underwrites and sells loans; permanent programs may also be placed with other sources. Rental Home Financing is its DBA, not a separate lender.",
    "coverage": "Rental Home Financing lists 44 states (excludes AK, ND, SD, NV, UT, VT); verify lane coverage.",
    "multifamily": "5+ multifamily; also portfolio blanket financing.",
    "mixedUse": "Mixed-use listed on micro-balance and blanket programs.",
    "loanSize": "$50K–$500K micro-balance; $500K–$3M blanket.",
    "notes": "Micro balance: 5–25-year fixed, fully amortizing option, max 70% as-is LTV, local population 3,000+, credit 600 preferred; blanket 5/10/30-year fixed options and published IO up to 75% LTV. Confirm DSCR and lender of record by lane.",
    "sources": [
      {
        "label": "Direct Money Lenders",
        "url": "https://www.directmoneylenders.com/"
      },
      {
        "label": "Micro-balance commercial loans",
        "url": "https://www.directmoneylenders.com/commercial-loans-under-500k/"
      },
      {
        "label": "Blanket multifamily loans",
        "url": "https://rentalhomefinancing.com/blanket-loans/blanket-multifamily-loan-lender.html"
      },
      {
        "label": "Licensing / DBA disclosure",
        "url": "https://rentalhomefinancing.com/about-us/licensing-disclosures.html"
      },
      {
        "label": "Broker agreement (verify current version)",
        "url": "https://www.rentalhomefinancing.com/documents/RHF-Broker-Agreement-8-14.pdf"
      }
    ],
    "multifamilyRange": {
      "min": 5
    }
  },
  {
    "id": "directed-capital",
    "name": "Directed Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Loan origination desk accepts inquiries; formal broker terms not located.",
    "fundingEvidence": "Private commercial debt fund with loan origination platform.",
    "coverage": "Continental US, principally Southeast, Northeast, TX and Western markets.",
    "multifamily": "Multifamily bridge.",
    "mixedUse": "Mixed use; official examples include $13.5M Southampton mixed-use/retail loan.",
    "loanSize": "$1M–$25M.",
    "notes": "18–24 months; floating WSJ Prime plus negotiated margin; leverage, recourse, and DSCR case-specific. Not permanent DSCR.",
    "sources": [
      {
        "label": "Loan originations and examples",
        "url": "https://directedcapital.com/loan-originations/"
      },
      {
        "label": "Direct debt fund",
        "url": "https://directedcapital.com/"
      },
      {
        "label": "Commercial mortgage records profile",
        "url": "https://elementix.com/lenders/directed-capital"
      }
    ]
  },
  {
    "id": "first-bridge-lending",
    "name": "First Bridge Lending",
    "role": "Lends and places deals",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Broker partnership enquiries invited on official contact page. Request formal commercial fee agreement.",
    "fundingEvidence": "Firm says loans are funded and serviced by principals; legal footer identifies affiliated mortgage arranger and licensed funding entities. Determine actual loan creditor.",
    "coverage": "Western U.S.; firm profile identifies CA, AZ, OR, WA commercial focus.",
    "multifamily": "Multifamily acquisition and repositioning bridge",
    "mixedUse": "",
    "loanSize": "$500K–$10M commercial",
    "notes": "6–24 months, up to 65% LTV, starting 9.99% and no prepayment penalty per published typical commercial program. Ask about mixed-use and applicable state. Separate residential program has $100K minimum.",
    "sources": [
      {
        "label": "Official commercial bridge criteria",
        "url": "https://firstbridgelending.com/loan-products/"
      },
      {
        "label": "Broker partnership contact",
        "url": "https://firstbridgelending.com/contact/"
      },
      {
        "label": "Commercial closing examples and entities",
        "url": "https://firstbridgelending.com/transactions/commercial"
      },
      {
        "label": "Trade-directory commercial footprint",
        "url": "https://privatelenderlink.com/profile/first-bridge-lending-cre/"
      }
    ],
    "price": "From 9.99%",
    "priceType": "Published typical commercial bridge start"
  },
  {
    "id": "hanover-capital-ny",
    "name": "Hanover Capital NY LLC",
    "role": "Direct lender",
    "access": "Commercial broker access",
    "accessDetails": "Published funded cases include broker-originated Queens mixed-use financing; confirm fee and registration rules.",
    "fundingEvidence": "Company identifies as a direct private commercial real estate lender; reported closings name Hanover Capital as lender. Not Hanover Bank.",
    "coverage": "NY/Tri-State emphasis.",
    "multifamily": "Multifamily bridge; published case over 100 apartments.",
    "mixedUse": "Mixed-use bridge and transitional loans; no permanent DSCR program verified.",
    "loanSize": "Published $5M–$40M; reported older $2.65M mixed-use financing below current stated floor.",
    "notes": "12–36 months, no prepayment penalty, no published minimum FICO and no tax returns or W-2s; borrower and collateral underwriting still applies.",
    "sources": [
      {
        "label": "Official program and funded cases",
        "url": "https://www.hanovercapny.com/"
      },
      {
        "label": "Queens mixed-use funding",
        "url": "https://traded.co/deals/new-york/mixed-use/loan/queens-midtown-expressway/"
      },
      {
        "label": "Historical $2.65M Nolita bridge",
        "url": "https://traded.co/deals/new-york/mixed-use/loan/hanover-capital-provides-2-65m-bridge-loan-for-mixed-use-property-in-nolita-manhattan/"
      }
    ],
    "group": "Private capital"
  },
  {
    "id": "hedge-wealth-capital",
    "name": "Hedge Wealth Capital",
    "role": "Direct claim unverified",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Broker program and licensing disclosure identify independent referring brokers.",
    "fundingEvidence": "Company states it makes private business-purpose loans. Publicly available independent funding/entity corroboration for multifamily remains limited.",
    "coverage": "Advertises nationwide coverage. Request state-specific requirements.",
    "multifamily": "5–10 units, acquisition and rehab bridge",
    "mixedUse": "",
    "loanSize": "",
    "notes": "Program markets up to 90% LTC, with asset/exit underwriting and vacancy considered; current cash flow is not considered in multifamily bridge lane. Verify balance, rate and fees.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://www.hedgewealthcapital.com/loan-programs/multifamily-bridge"
      },
      {
        "label": "Broker program",
        "url": "https://www.hedgewealthcapital.com/brokers"
      },
      {
        "label": "Lending disclosure",
        "url": "https://www.hedgewealthcapital.com/licensing-disclosures"
      }
    ],
    "multifamilyRange": {
      "min": 5,
      "max": 10
    }
  },
  {
    "id": "hill-country-capital",
    "name": "Hill Country Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Broker With Us section invites submissions via thedealdesk@hillcountrycapital.com; request fee and protection policy.",
    "fundingEvidence": "Site describes affiliate Hill Country Capital Investments making and servicing first-lien loans and investors allocated to individual mortgage investments; identify actual creditor on each deal.",
    "coverage": "Central Texas; confirm other states",
    "multifamily": "Multifamily eligible, units unposted",
    "mixedUse": "Mixed-use eligible; use mix and term limits unposted",
    "loanSize": "Advertised $50k–$20M across programs; confirm asset-specific minimum",
    "notes": "Generic public marketing describes 1–30-year loans and LTV 70–80%; rate references include obsolete LIBOR language. Treat all public terms as unverified/stale; not established as 30-year 5+ DSCR.",
    "sources": [
      {
        "label": "Company, eligible assets, investing and broker information",
        "url": "https://hillcountrycapital.com/"
      }
    ],
    "review": "Company-hosted testimonials praise quick, simple funding; independent reviews not verified.",
    "reviewSources": [
      {
        "label": "Company testimonials",
        "url": "https://hillcountrycapital.com/"
      }
    ]
  },
  {
    "id": "hirshmark-capital",
    "name": "Hirshmark Capital",
    "role": "Direct lender",
    "access": "Commercial broker access",
    "accessDetails": "Originations job description calls for mortgage broker relationships; recorded brokered mixed-use financing supports channel.",
    "fundingEvidence": "Direct real estate bridge lender through affiliated lending entities; publishes funded loan transactions.",
    "coverage": "New York based; national bridge lending; confirm state.",
    "multifamily": "Multifamily bridge; transaction history includes apartment and mixed-use packages.",
    "mixedUse": "Mixed-use bridge; published Brooklyn collateral package included five residential and four commercial units.",
    "loanSize": "$1M–$50M.",
    "notes": "12–36-month interest-only first, junior and mezzanine loans; up to 75% LTV. Bridge-page advertised starting rates conflict between headline and table; leave current rate and permanent DSCR open.",
    "sources": [
      {
        "label": "Bridge program",
        "url": "https://hirshmark.com/bridge-loans/"
      },
      {
        "label": "Multifamily and mixed-use closing",
        "url": "https://hirshmark.com/transactions/astoria-multifamily-mixed-use-package/"
      },
      {
        "label": "Brooklyn mixed-use funded",
        "url": "https://hirshmark.com/transactions/brooklyn-mixed-use-bridge-loan/"
      },
      {
        "label": "Mortgage broker channel evidence",
        "url": "https://hirshmark.com/careers/loan-origination-associate/"
      },
      {
        "label": "Brokered trade closing",
        "url": "https://traded.co/deals/new-york/mixed-use/loan/567-nostrand-avenue/"
      }
    ],
    "group": "Private capital"
  },
  {
    "id": "jenson-capital",
    "name": "Jenson Capital",
    "role": "Direct claim unverified",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Broker page discusses acquisition-related deals and listing/commission opportunities. Dedicated mortgage broker access and compensation remain open.",
    "fundingEvidence": "Official finance page says it provides capital, underwrites and directly wires loans. Capital vehicle and legal lender must be confirmed.",
    "coverage": "CA.",
    "multifamily": "5+ apartments, 1st/2nd deeds",
    "mixedUse": "Mixed-use",
    "loanSize": "Up to $10M; minimum unpublished",
    "notes": "Interest-only, up to 75% LTV and 36 months. First lien or second by exception. Ask minimum, pricing, prepayment, points and actual lender.",
    "sources": [
      {
        "label": "Official 5+ and mixed-use underwriting parameters",
        "url": "https://www.jensoncapital.com/finance/"
      },
      {
        "label": "Broker page (real estate acquisition focus)",
        "url": "https://www.jensoncapital.com/brokers/"
      }
    ],
    "multifamilyRange": {
      "min": 5
    }
  },
  {
    "id": "jlj-capital",
    "name": "JLJ Capital",
    "role": "Direct lender",
    "access": "Broker access unverified",
    "accessDetails": "No dedicated broker intake or broker fee policy confirmed.",
    "fundingEvidence": "Official principal financing platform and trade/directory entries describe JLJ as lender; owns fund/REIT financing structure.",
    "coverage": "NYC metro and selected national/Sunbelt deals.",
    "multifamily": "Bridge and construction multifamily; reported $6.693M Miami Beach loan.",
    "mixedUse": "Mixed-use transitional and construction loans in company transaction history.",
    "loanSize": "Confirm current minimum and maximum; historical loan report is not a product floor.",
    "notes": "Bridge up to 75% LTC and 65% stabilized LTV; construction up to 80% LTC and 70% LTV. Directory's 30-year SFR option is not evidence of permanent 5+ or mixed-use DSCR.",
    "sources": [
      {
        "label": "Principal platform and loan criteria",
        "url": "https://jljcapital.com/"
      },
      {
        "label": "Direct lender directory",
        "url": "https://privatelenderlink.com/profile/jlj-capital/"
      },
      {
        "label": "Trade multifamily closing",
        "url": "https://traded.co/deals/florida/multifamily/loan/jlj-capital-completes-6693000-loan-in-miami-beach/"
      }
    ],
    "group": "Private capital"
  },
  {
    "id": "lantzman-lending",
    "name": "Lantzman Lending",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Wholesale / TPO",
    "accessDetails": "Dedicated wholesale channel and broker partner application; licensed broker compensation available subject to terms.",
    "fundingEvidence": "Company identifies itself as direct lender and describes capital ownership; trade directory reports balance-sheet model.",
    "coverage": "CA and NV primary per trade directory; verify current state licensing and qualified broker requirement.",
    "multifamily": "Commercial multifamily bridge",
    "mixedUse": "",
    "loanSize": "$50K–$5M published broker channel",
    "notes": "Commercial product up to 65% market value. Rate and points depend on term/leverage. Directory reports different general amount range ($50K–$3M); confirm current commercial limits and prepay. Cash-out requires use-of-funds letter.",
    "sources": [
      {
        "label": "Commercial loan program",
        "url": "https://www.lantzmanlending.com/commercial-loans/"
      },
      {
        "label": "Broker wholesale channel",
        "url": "https://www.lantzmanlending.com/broker-partners/"
      },
      {
        "label": "Direct lender explanation",
        "url": "https://www.lantzmanlending.com/direct-lender/"
      },
      {
        "label": "Directory identifies multifamily and funding model",
        "url": "https://privatelenderlink.com/profile/lantzman-lending/"
      }
    ]
  },
  {
    "id": "levine-capital",
    "name": "Levine Capital",
    "role": "Lends and places deals",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Dedicated broker network and white-label TPO partner platform.",
    "fundingEvidence": "Company operates private lending and a partner platform. Separate resource page discloses third-party funding coordination on certain products; verify named lender for term file.",
    "coverage": "Confirm state; published business-purpose programs.",
    "multifamily": "5–9-unit 30-year term; 5+ short-term",
    "mixedUse": "Short-term mixed-use requires ≥70% residential by floor area; term mixed-use advertised separately in investor program overview",
    "loanSize": "$100K–$2M term; $250K–$2.5M short-term",
    "notes": "Term lane publishes 680 FICO, up to 70% purchase/refinance and 65% cash-out. Short-term minimum 660 and up to 75% stabilized purchase. Obtain current property matrix, funding entity and compensation.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://levinecapital.com/multi-family/"
      },
      {
        "label": "Broker partnership",
        "url": "https://levinecapital.com/broker/"
      },
      {
        "label": "White-label private lending",
        "url": "https://levinecapital.com/white-label-private-lending-platform/"
      },
      {
        "label": "Investor programs including mixed-use",
        "url": "https://levinecapital.com/investor-loan-programs-rentals-multifamily-commercial/"
      }
    ],
    "multifamilyRange": {
      "min": 5,
      "max": 9
    },
    "fico": "680 term; 660 short-term"
  },
  {
    "id": "lightstone-capital",
    "name": "Lightstone Capital",
    "role": "Direct lender",
    "access": "Commercial broker access",
    "accessDetails": "Trade report names Ackman-Ziff as broker on Orange, NJ multifamily bridge closing; channel terms remain open.",
    "fundingEvidence": "Direct debt-investment platform of Lightstone Group; both company and trade reports document funded loans.",
    "coverage": "National focus; transaction examples NY and NJ.",
    "multifamily": "Senior financing on multifamily; reported 102-unit Orange NJ bridge in October 2026.",
    "mixedUse": "Senior financing strategy includes mixed-use.",
    "loanSize": "Published program minimum not established; reported $29.5M multifamily loan.",
    "notes": "Institutional private-credit bridge/value-add option; permanent DSCR, rates, small-loan availability and broker terms open.",
    "sources": [
      {
        "label": "Official debt platform",
        "url": "https://www.lightstonegroup.com/lightstone-capital/"
      },
      {
        "label": "October 2026 brokered NJ closing",
        "url": "https://traded.co/deals/new-jersey/multifamily/loan/lightstone-capital-provides-29-5m-loan-for-orange-n-j-multifamily-development/"
      },
      {
        "label": "Independent trade coverage",
        "url": "https://commercialobserver.com/2026/10/lightstone-capital-peek-capital-bridge-loan-orange/"
      }
    ],
    "group": "Private capital"
  },
  {
    "id": "little-city-investments",
    "name": "Little City Investments",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Borrower-direct",
    "accessDetails": "Official broker page explicitly says broker intake paused. Do not submit broker deals until program reopens.",
    "fundingEvidence": "Direct Austin private lending/private fund origination model per company; ask actual closing lender.",
    "coverage": "Texas",
    "multifamily": "Multifamily eligible on commercial/private lending programs; blanket program includes assets",
    "mixedUse": "Mixed-use eligible; blanket program may allow portfolio mix",
    "loanSize": "Bridge minimum/maximum confirm; published lender profile $100k–$2M",
    "notes": "Separate hard money and DSCR blanket portfolio loan program; confirm standalone 5+ and mixed-use term DSCR. Listed as non-wholesale lead only because broker intake currently paused.",
    "sources": [
      {
        "label": "Asset-based real estate programs",
        "url": "https://www.littlecityinvestments.com/texas-real-estate-loans/"
      },
      {
        "label": "Blanket DSCR portfolio",
        "url": "https://www.littlecityinvestments.com/texas-real-estate-loans/dscr-loans-for-real-estate/blanket-portfolio-loans/"
      },
      {
        "label": "Broker intake status",
        "url": "https://www.littlecityinvestments.com/broker-your-deals/"
      },
      {
        "label": "Industry profile",
        "url": "https://privatelenderlink.com/profile/little-city-investments/"
      }
    ]
  },
  {
    "id": "loanedge",
    "name": "LoanEdge",
    "role": "Direct claim unverified",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Public scenario intake; commercial broker registration and compensation remain open.",
    "fundingEvidence": "Borrower page refers to its pool of capital; trade-directory profile identifies private money originator. Confirm actual funding source and creditor.",
    "coverage": "CA.",
    "multifamily": "Value-add and transitional multifamily bridge",
    "mixedUse": "",
    "loanSize": "Up to $8M general; minimum open",
    "notes": "Borrower page shows up to 75% LTV and possible nonrecourse for qualified multifamily. General home page gives 70% LTV, 8.25% starting interest-only and 1.5% starting origination while borrower page lists 1%; obtain collateral-specific current terms.",
    "sources": [
      {
        "label": "Multifamily and commercial bridge program",
        "url": "https://loanedge.com/borrowers/"
      },
      {
        "label": "General advertised terms and company",
        "url": "https://loanedge.com/"
      },
      {
        "label": "Trade directory profile",
        "url": "https://privatelenderlink.com/profile/loanedge/"
      }
    ],
    "price": "From 8.25%",
    "priceType": "General interest-only marketing start; confirm multifamily"
  },
  {
    "id": "loanspark",
    "name": "Loanspark",
    "role": "Broker / marketplace",
    "group": "Broker / marketplace",
    "access": "Placement / referral",
    "accessDetails": "Dedicated partner portal offers commission tracking and CRE submissions.",
    "fundingEvidence": "Company recruits independent approved lenders into its commercial marketplace. The selected lender makes the funding decision.",
    "coverage": "U.S. partner platform, property location varies by lender.",
    "multifamily": "Multifamily capital sourcing",
    "mixedUse": "Residential- or commercial-majority mixed-use placement",
    "loanSize": "Up to $5M advertised mixed-use",
    "notes": "Program page advertises up to 80% LTV and fixed or variable rates. Ask for unit range, specific lender of record, matched quote and commission split.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://loanspark.com/resources/loan-programs"
      },
      {
        "label": "Marketplace lender recruitment",
        "url": "https://www.loanspark.com/join-our-marketplace"
      },
      {
        "label": "Broker and partner FAQ",
        "url": "https://loanspark.com/education-hub/faq"
      }
    ]
  },
  {
    "id": "lorimer-capital",
    "name": "Lorimer Capital",
    "role": "Direct lender",
    "access": "Broker access unverified",
    "accessDetails": "Commercial financing strategy known; specific outside-broker terms not yet established.",
    "fundingEvidence": "Company directly originates first mortgage and mezzanine finance; trade report identifies collateral eligibility.",
    "coverage": "National with eastern US focus.",
    "multifamily": "Multifamily first mortgage, bridge and construction credit.",
    "mixedUse": "Mixed-use collateral explicitly included in trade program profile.",
    "loanSize": "$5M–$200M+.",
    "notes": "6 months–3 years+, up to 75% LTV, interest-only, published undated 1–2% fee range; spread over SOFR requires a dated all-in quote. Permanent DSCR or small-loan eligibility not established.",
    "sources": [
      {
        "label": "Direct lender program and terms",
        "url": "https://www.lorimercapital.com/"
      },
      {
        "label": "Trade collateral and financing profile",
        "url": "https://nyrej.com/print/54605"
      }
    ],
    "group": "Private capital"
  },
  {
    "id": "matrix-capital",
    "name": "Matrix Capital (Newport Beach)",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Public direct intake. Actual wholesale onboarding and compensation policy remain open.",
    "fundingEvidence": "Company publishes financing license number 60DBO-204451 and NMLS ID 2696098, and describes funded projects across its lending platform.",
    "coverage": "Nationwide marketing; confirm state and collateral eligibility.",
    "multifamily": "Large Property DSCR, 5–8 units",
    "mixedUse": "Mixed-use under Large Property DSCR",
    "loanSize": "$350K–$3M",
    "notes": "Published 70% purchase LTV, 60% cash-out LTV. 720+ FICO and minimum 1.00× DSCR. Request actual term, mixed-use concentration, pricing and broker arrangement.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://www.matrixcapital.us/programs/standard-dscr"
      },
      {
        "label": "Company lending identity and licenses",
        "url": "https://www.matrixcapital.us/"
      },
      {
        "label": "Terms of use",
        "url": "https://www.matrixcapital.us/terms"
      }
    ],
    "multifamilyRange": {
      "min": 5,
      "max": 8
    },
    "fico": "720+",
    "dscr": "1.00×"
  },
  {
    "id": "mesa-west-capital",
    "name": "Mesa West Capital",
    "role": "Direct lender",
    "group": "Agency / institutional",
    "access": "Commercial broker access",
    "accessDetails": "Institutional originations via commercial mortgage intermediaries evidenced by arranged transactions; no retail TPO enrollment or fee schedule.",
    "fundingEvidence": "Discretionary commercial real estate credit manager, direct loan originations.",
    "coverage": "Nationwide select institutional markets.",
    "multifamily": "Institutional multifamily first mortgage and mezzanine debt.",
    "mixedUse": "Mixed-use commercial lending.",
    "loanSize": "$20M–$400M.",
    "notes": "2–10+ years, up to 75% LTV/LTC; nonrecourse; typical one point. Debt coverage below 1.0 may be considered; institutional bridge/flexible capital, not a small balance DSCR rate sheet.",
    "sources": [
      {
        "label": "Lending programs",
        "url": "https://www.mesawestcapital.com/lending-programs.html"
      },
      {
        "label": "Capital platform",
        "url": "https://www.mesawestcapital.com/about-us.html"
      },
      {
        "label": "Broker-arranged transaction evidence",
        "url": "https://greatink.com/wp-content/uploads/2017/10/OCT-17-FINAL-Savanna-Acquires-19-West-44th-Street-.pdf"
      }
    ]
  },
  {
    "id": "mf1-capital",
    "name": "MF1 Capital",
    "role": "Direct lender",
    "group": "Agency / institutional",
    "access": "Commercial broker access",
    "accessDetails": "Third-party coverage identifies Landstone Capital as broker on a 2026 Brooklyn apartment loan; verify direct originations relationship.",
    "fundingEvidence": "Commercial trade sources document MF1 as lender on multifamily transactions.",
    "coverage": "Institutional nationwide; verify market.",
    "multifamily": "Multifamily debt; documented 99-unit Brooklyn $64M construction takeout in April 2026.",
    "mixedUse": "Not verified.",
    "loanSize": "Published range not found; $64M example is not a program minimum.",
    "notes": "Institutional multifamily financing; permanent DSCR product and rate sheet not confirmed. Quote terms open.",
    "sources": [
      {
        "label": "Capital platform",
        "url": "https://mf1cap.com/"
      },
      {
        "label": "Trade coverage of April 2026 originations",
        "url": "https://commercialobserver.com/2026/04/mf1-fort-greene-brooklyn-apartments/"
      },
      {
        "label": "Broker-arranged 99-unit transaction",
        "url": "https://traded.co/deals/new-york/multifamily/loan/151-south-elliott-place/"
      }
    ]
  },
  {
    "id": "mid-hudson-valley-fcu",
    "name": "Mid-Hudson Valley Federal Credit Union",
    "role": "Bank / credit union",
    "group": "Bank / credit union",
    "access": "Broker access unverified",
    "accessDetails": "Published direct commercial intake. Broker/correspondent agreements and compensation are open.",
    "fundingEvidence": "Credit union describes local in-house commercial underwriting and term sheet process.",
    "coverage": "Hudson Valley, NY.",
    "multifamily": "5+ stabilized apartments",
    "mixedUse": "Income-producing mixed-use",
    "loanSize": "",
    "notes": "NOI-based underwriting; FAQ generally seeks above 1.25× DSCR, plus rent rolls, operating statements and guarantor returns. Published multifamily page contains incomplete term/amortization fields, so these stay open.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://www.mhvfcu.com/business/borrow/commercial-lending/multifamily"
      },
      {
        "label": "Commercial FAQ and eligibility",
        "url": "https://www.mhvfcu.com/business/help-and-security/faqs-business"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "dscr": "Generally above 1.25×"
  },
  {
    "id": "montegra-capital",
    "name": "Montegra Capital Resources",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Dedicated broker desk states broker fee is included in loan commitment and paid at closing.",
    "fundingEvidence": "General partner of private capital limited partnership; says it controls funds and makes decisions in-house.",
    "coverage": "CO primarily, also considers income properties in NM and UT.",
    "multifamily": "Multifamily income-producing commercial bridge",
    "mixedUse": "Office and mixed-use bridge, including vacant or partly leased",
    "loanSize": "$250K–$4M on general guidelines; contact for other ranges",
    "notes": "First deeds only; up to 65% of appraised value. General program states typical 9.75–10.5%, 2–4 points, 6–24 months plus renewal option. Broker page also gives 9.5–11% and $200K–$4M; mixed-use page states up to $7M. Confirm current limit, rate and renewal charges.",
    "sources": [
      {
        "label": "Official general guidelines",
        "url": "https://montegra.com/lending-guidelines/"
      },
      {
        "label": "Broker desk with fee protection",
        "url": "https://montegra.com/lending-guidelines/for-brokers/"
      },
      {
        "label": "Office and mixed-use financing",
        "url": "https://montegra.com/office-or-mixed-use-loans/"
      },
      {
        "label": "Multifamily and footprint",
        "url": "https://montegra.com/apply-now/"
      }
    ],
    "price": "9.75–10.5% typical",
    "priceType": "Undated general program range; broker page differs"
  },
  {
    "id": "mortgage-vintage",
    "name": "Mortgage Vintage",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Wholesale / TPO",
    "accessDetails": "Preferred broker registration with commercial/multifamily programs and paid commissions.",
    "fundingEvidence": "Company identifies itself as direct originator and funder; funding supported by CrowdTrustDeed investor marketplace. Confirm actual noteholder.",
    "coverage": "CA-only real estate collateral.",
    "multifamily": "5+ apartment acquisition, refinance and repositioning; appraisal required",
    "mixedUse": "Mixed-use eligible on separate commercial program",
    "loanSize": "$100K–$2.5M+ multifamily",
    "notes": "Multifamily first deeds from 9.99%, second deeds from 12.50%; 1–4 year interest-only balloon, 3–6 months guaranteed interest, 2+ points plus underwriting/valuation fees starting $3,495. Up to 70% purchase and 65% refinance. Mixed-use commercial page specifies up to 65% purchase and 60% refinance. Quote separate terms.",
    "sources": [
      {
        "label": "Multifamily product matrix",
        "url": "https://mortgagevintage.com/multifamily-loan-program/"
      },
      {
        "label": "Commercial including mixed-use",
        "url": "https://mortgagevintage.com/commercial-loan-program/"
      },
      {
        "label": "Broker registration",
        "url": "https://mortgagevintage.com/brokers/broker-approval/"
      },
      {
        "label": "Broker resource page",
        "url": "https://mortgagevintage.com/brokers/"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "price": "From 9.99% first lien",
    "priceType": "Published multifamily bridge starter; 2+ points and fees additional",
    "review": "Company-selected broker reviews report quick turnaround and resolution of deals previously delayed with other lenders. Independent mixed-use review evidence remains unverified.",
    "reviewSources": [
      {
        "label": "Company-hosted broker testimonials",
        "url": "https://mortgagevintage.com/brokers/broker-reviews/"
      }
    ]
  },
  {
    "id": "navigator-private-capital",
    "name": "Navigator Private Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Dedicated broker partner and fee-protection program; request signed compensation agreement.",
    "fundingEvidence": "Company advertises direct lending and offers funding participation.",
    "coverage": "Multistate; rental matrix lists 38 states + DC; verify individual state and excludes NY in listed rental matrix.",
    "multifamily": "Rental DSCR matrix includes residential 5–9 units; separate multifamily page lists 5–8 units.",
    "mixedUse": "Not confirmed.",
    "loanSize": "$100K–$3.5M rental matrix; separate multifamily page $250K–$2.9M.",
    "notes": "Rental matrix offers 15/20/30-year fixed or 5/7/10-year ARM. Generic rental maximum 85% LTV and minimum 620 score not necessarily applicable to 5–9 units; separate multifamily page uses different guidelines. Typical 3–5-year prepay; ask about no/low-prepay alternatives.",
    "sources": [
      {
        "label": "Rental loan matrix",
        "url": "https://www.gonavcap.com/rental-property-loan-program"
      },
      {
        "label": "Multifamily program",
        "url": "https://www.gonavcap.com/multi-family-loan-program"
      },
      {
        "label": "Broker partners",
        "url": "https://www.gonavcap.com/brokers"
      },
      {
        "label": "Funding participation",
        "url": "https://www.gonavcap.com/funding-participant-information"
      }
    ],
    "multifamilyRange": {
      "min": 5,
      "max": 9
    },
    "review": "Birdeye displayed 4.3/5 across 23 aggregated ratings when opened; indexed Google comments praise responsive service and repeat transactions, while others complain about construction draw delays and reimbursement. Not uniquely 5+ DSCR feedback.",
    "reviewSources": [
      {
        "label": "Birdeye / Google reviews",
        "url": "https://reviews.birdeye.com/navigator-private-capital-llc-165762577816000"
      },
      {
        "label": "BiggerPockets lender directory (profile, not endorsement)",
        "url": "https://www.biggerpockets.com/dc/lenders"
      }
    ]
  },
  {
    "id": "navy-federal-cu",
    "name": "Navy Federal Credit Union",
    "role": "Bank / credit union",
    "group": "Bank / credit union",
    "access": "Borrower-direct",
    "accessDetails": "Borrower-directed business-member lending channel. No published wholesale compensation found.",
    "fundingEvidence": "Credit union publishes business CRE program and its own loan application.",
    "coverage": "Business must be in 50 states or DC; membership requirements apply.",
    "multifamily": "Business application lists >5 multifamily units",
    "mixedUse": "Mixed-use investment and CRE loans",
    "loanSize": "",
    "notes": "Navy Federal requires all owners to be current members in good standing, business membership, and personal guarantees. Typically maximum LTV 80%, terms subject to underwriting; standard CRE term described as five years. Ask about exactly five units, loan minimum and broker eligibility.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://www.navyfederal.org/services/business/loans/real-estate.html"
      },
      {
        "label": "Business loan application with collateral categories",
        "url": "https://aec-content.navyfederal.org/content/dam/nfculibs/pdfs/business-solutions/nfcu_96b.pdf"
      }
    ]
  },
  {
    "id": "new-providence-capital",
    "name": "New Providence Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Official lending program says brokers protected; no published broker compensation rate.",
    "fundingEvidence": "Company describes originations, servicing and holding loans on its own books; posted funded property examples and third-party lender profile support its description.",
    "coverage": "Dallas, TX; select markets TX, FL, GA, NC, SC, AZ, NV, CO, UT, TN, MI",
    "multifamily": "Apartments listed, unit limits not published",
    "mixedUse": "Mixed-use listed, split unposted",
    "loanSize": "$500k–$8M on official loan program",
    "notes": "First-lien bridge: 60% LTV, 1–2 years plus possible extensions, 2–3% origination; confirm prepay, reserves and recourse. Historical third-party profile quotes $6M cap, use current official grid subject to confirmation.",
    "sources": [
      {
        "label": "Lending terms / broker protection",
        "url": "https://newprovidencecapital.com/lending-program/"
      },
      {
        "label": "Company funding model",
        "url": "https://newprovidencecapital.com/about-us/"
      },
      {
        "label": "Funded transactions",
        "url": "https://newprovidencecapital.com/transactions/"
      },
      {
        "label": "Industry profile",
        "url": "https://www.freedommentor.com/new-providence-capital/"
      }
    ],
    "price": "11–13% bridge on undated public grid",
    "priceType": "Public marketing range accessed Nov 2026, not a quote"
  },
  {
    "id": "orange-countys-federal-cu",
    "name": "Orange County’s Federal Credit Union",
    "role": "Bank / credit union",
    "group": "Bank / credit union",
    "access": "Borrower-direct",
    "accessDetails": "Direct credit union commercial program; public materials promote no broker fee. Broker routing and compensation remain open.",
    "fundingEvidence": "CU's own multifamily credit application and program identify in-house commercial lending.",
    "coverage": "Orange, Riverside, San Bernardino and Los Angeles Counties, CA.",
    "multifamily": "5+ multifamily",
    "mixedUse": "",
    "loanSize": "$500K–$7.5M",
    "notes": "680 FICO, 1.20–1.25× DSCR, full recourse, two years tax returns and business-use-only cash out. Confirm membership, term, leverage and actual pricing.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://prod.orangecountyscu.org/products/business-services/commercial-real-estate-lending/Multifamily-Financing/"
      },
      {
        "label": "5+ application, revised Dec 2025",
        "url": "https://www.orangecountyscu.org/globalassets/pdf-files/business-services/frm-commercial-real-estate-loan-application.pdf"
      },
      {
        "label": "CRE intake",
        "url": "https://prod.orangecountyscu.org/products/business-services/commercial-real-estate-lending/"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "fico": "680",
    "dscr": "1.20–1.25×"
  },
  {
    "id": "orix-reis",
    "name": "ORIX USA — Real Estate Investment Strategies",
    "role": "Direct lender",
    "group": "Agency / institutional",
    "access": "Broker access unverified",
    "accessDetails": "Institutional origination desk; independent broker access not confirmed for this balance-sheet program. Distinct from affiliated agency desks.",
    "fundingEvidence": "ORIX REIS identifies fully discretionary balance-sheet loans.",
    "coverage": "US institutional markets.",
    "multifamily": "Multifamily eligible under CRE bridge program.",
    "mixedUse": "Mixed-use eligible.",
    "loanSize": "$20M+ per March 2026 guidelines.",
    "notes": "Up to 80% LTC, 75% as-is LTV, 72.5% stabilized LTV, 7–7.5% debt yield, four-year initial term with extension options to six, floating-rate cap required, nonrecourse with customary exceptions. Not 30-year DSCR.",
    "sources": [
      {
        "label": "ORIX REIS Bridge Lending Guidelines (March 2026)",
        "url": "https://www.orix.com/wp-content/uploads/2026/03/ORIX-USA-REIS-Bridge-Lending-Guidelines.pdf"
      }
    ]
  },
  {
    "id": "pbr-capital-partners",
    "name": "PBR Capital Partners",
    "role": "Direct claim unverified",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "No distinct formal broker onboarding or protection found; ask before sending borrower.",
    "fundingEvidence": "Website presents commercial mortgage lender and loan agency; direct funding source/creditor not independently verified.",
    "coverage": "Arlington, TX; U.S. coverage claim",
    "multifamily": "Multifamily under commercial program; units confirm",
    "mixedUse": "Mixed-use under commercial program",
    "loanSize": "Not published",
    "notes": "Bridge 12–24 months plus extensions; advertises up to 70–80% leverage depending on valuation and scenario. Confirm direct funding, broker channel, costs and recourse.",
    "sources": [
      {
        "label": "Company",
        "url": "https://pbrcap.com/"
      },
      {
        "label": "CRE bridge",
        "url": "https://pbrcap.com/bridge-loans-commercial-real-estate/"
      },
      {
        "label": "Multifamily and mixed use",
        "url": "https://pbrcap.com/commercial-lending-fort-worth-tx/"
      }
    ],
    "review": "Company-hosted testimonials only; not independently verified customer ratings.",
    "reviewSources": [
      {
        "label": "Company testimonials",
        "url": "https://pbrcap.com/testimonials/"
      }
    ]
  },
  {
    "id": "pim-rapid-lending",
    "name": "PIM Rapid Lending",
    "role": "Direct claim unverified",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Direct loan request publishes intake; wholesale and third-party compensation unknown.",
    "fundingEvidence": "Official page identifies private lending team, bridge and gap products; trade directory describes lender financing commercial and multifamily assets. Verify capital fund and noteholder.",
    "coverage": "Portland, OR; directory lists 19+ states, including secondary and tertiary markets. Verify current eligible states.",
    "multifamily": "Multifamily bridge; unit range unverified",
    "mixedUse": "Mixed-use listed in trade directory",
    "loanSize": "$250K–$3M trade-directory range",
    "notes": "Directory publishes 3–12 month first-lien bridge, up to 65% LTV/purchase price and 11–18% pricing. Company website does not publish same grid. Obtain current commercial program, extension terms and prepayment.",
    "sources": [
      {
        "label": "Company bridge products and lending team",
        "url": "https://pimrapidlending.com/"
      },
      {
        "label": "Commercial request form",
        "url": "https://pimrapidlending.com/request-loan/"
      },
      {
        "label": "Trade directory property and term evidence",
        "url": "https://privatelenderlink.com/profile/pim-rapid-lending/"
      }
    ],
    "price": "11–18% (directory)",
    "priceType": "Third-party listing range; current company quote required"
  },
  {
    "id": "private-capital-chicago",
    "name": "Private Capital LLC / Chicago Rehab Loans",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Broker-friendly language and archived broker contact form; obtain current broker paperwork and compensation terms.",
    "fundingEvidence": "Company website describes private-equity, in-house lending. Archived prior site explicitly describes in-house deals.",
    "coverage": "Chicago, IL; IL, IN, WI",
    "multifamily": "5+ apartments explicit on archived program page; current site lists multifamily",
    "mixedUse": "Mixed-use listed current site",
    "loanSize": "In-house up to $1M per archived page; current limits unposted",
    "notes": "Archived program advertises 1–5-year hard money 8.5–12.9%, up to 80% LTV for FICO 680+, and three completed deals in last 24 months. These are historical criteria only; get current written quote.",
    "sources": [
      {
        "label": "Current company and eligible assets",
        "url": "https://chicagorehabloans.com/"
      },
      {
        "label": "About",
        "url": "https://chicagorehabloans.com/about/"
      },
      {
        "label": "Archived 5+ program",
        "url": "https://old.chicagorehabloans.com/hard-money-loans/"
      },
      {
        "label": "Broker-friendly program",
        "url": "https://chicagorehabloans.com/chicago-rehab-hard-money-loans/"
      },
      {
        "label": "Archived broker contact terms",
        "url": "https://old.chicagorehabloans.com/about-us/terms-and-conditions/"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "price": "8.5–12.9% historical archived marketing; current unknown",
    "priceType": "Archived undated indication",
    "fico": "680+ on archived 80% LTV option; current unknown"
  },
  {
    "id": "privcap-funding",
    "name": "PrivCap Funding",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Placement / referral",
    "accessDetails": "Company states growth through industry referrals; dedicated current broker agreement not located; verify mortgage broker channel and pay terms first.",
    "fundingEvidence": "Official direct-lender claim and specific completed multifamily/mixed-use transactions; do not assume same as similarly named PrivCap Direct.",
    "coverage": "Boca Raton, FL; FL, NY, NJ, CT and major metros",
    "multifamily": "Multifamily listed and multiple funded deals posted",
    "mixedUse": "Mixed-use listed and $600K NJ deal posted",
    "loanSize": "$100k–$5M bridge; actual asset minima confirm",
    "notes": "6–24 months first lien, up to 65% LTV, SPE, personal guarantee, legal representation; hybrid JV and lines separate. Rates/points/prepay unposted.",
    "sources": [
      {
        "label": "Direct-lending programs and funded deals",
        "url": "https://www.privcapfunding.com/"
      }
    ]
  },
  {
    "id": "provident-bank-california",
    "name": "Provident Bank (California)",
    "role": "Bank / credit union",
    "group": "Bank / credit union",
    "access": "Broker access unverified",
    "accessDetails": "Public CRE officers and direct intake. Separate lender from existing NJ Provident Bank. Confirm broker access and compensation.",
    "fundingEvidence": "California Provident's own commercial loan application and bank program.",
    "coverage": "Southern California and Bay Area primary markets.",
    "multifamily": "Bank apartment term lending",
    "mixedUse": "Mixed-use rent-roll form; verify mixed-use program",
    "loanSize": "$350K–$6M, higher case-by-case",
    "notes": "Advertises adjustable financing and 1-, 3-, or 5-year fixed/adjustable options. Commercial loan agents provide rates on request. Obtain current property, coverage, and recourse criteria.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://www.myprovident.bank/commercial/"
      },
      {
        "label": "Bank rent-roll form including mixed-use",
        "url": "https://www.myprovident.bank/commercial/CmlAppForms/Rent_Roll.pdf"
      }
    ]
  },
  {
    "id": "red-star-mortgage",
    "name": "Red Star Mortgage",
    "role": "Lends and places deals",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Website states it works with commercial mortgage brokers; written comp not posted.",
    "fundingEvidence": "Program highlight describes funding with private capital; conventional program also places loans with bank consortium.",
    "coverage": "US commercial financing; verify state availability.",
    "multifamily": "Multifamily listed; confirm 5+ unit underwriting specifics.",
    "mixedUse": "Mixed-use listed.",
    "loanSize": "$200K–$5M program sheet; homepage generally $200K–$3M (higher case by case).",
    "notes": "Published no-doc/stated-income private commercial program with 30-year fully amortizing/no-balloon option and up to 80% LTV headline for good credit; actual property and DSCR overlays need confirmation. Verify source of funds and current prepay.",
    "sources": [
      {
        "label": "Program highlight sheet",
        "url": "https://redstarmortgage.com/program-highlight-sheet"
      },
      {
        "label": "Broker and lending overview",
        "url": "https://redstarmortgage.com/"
      },
      {
        "label": "Conventional placement lane",
        "url": "https://redstarmortgage.com/conventional-lending"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "review": "BiggerPockets thread asks about 30-year fixed commercial financing and documents difficulty finding borrower feedback. A competing originator claims lower rates but the thread does not show a confirmed borrower closing or published comparable quote.",
    "reviewSources": [
      {
        "label": "BiggerPockets discussion",
        "url": "https://www.biggerpockets.com/forums/32/topics/938821-anyone-have-experience-with-red-star-mortgage"
      }
    ]
  },
  {
    "id": "renovo-financial",
    "name": "Renovo Financial",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Placement / referral",
    "accessDetails": "Employee solicits banker/mortgage professional and commercial lender referrals on LinkedIn; formal wholesale onboarding, broker compensation and anti-solicitation terms unverified.",
    "fundingEvidence": "Renovo identifies itself as a private lender and mortgage servicer; company program materials separate multifamily and 1–4 rental loans.",
    "coverage": "Chicago, IL; U.S. market offices, confirm state",
    "multifamily": "5+ explicit dedicated term; rental term up to 30 units; bridge and construction 5–100",
    "mixedUse": "Explicitly eligible on $750k–$3M dedicated multifamily term",
    "loanSize": "$250k–$3M rental term, $750k–$10M dedicated MF term; bridge $250k–$10M",
    "notes": "Dedicated $750k–$3M: 5/7/10-year hybrid or 30-year FRM, minimum value $75k/unit, 30-year amortization/IO option, 75% LTV, step-down; $3M–$10M MF: 5/7/10-year fixed, 70% LTV, step-down or yield maintenance. Rental term separately publishes 30-year fixed/ARM. Confirm income calculation and broker access before treating as wholesale.",
    "sources": [
      {
        "label": "Dedicated multifamily / mixed-use term",
        "url": "https://renovofinancial.com/loan-programs/multifamily-loans/"
      },
      {
        "label": "Multifamily term (rental)",
        "url": "https://renovofinancial.com/loan-programs/rental-term-loans/"
      },
      {
        "label": "Multifamily bridge/construction",
        "url": "https://renovofinancial.com/loan-programs/multifamily-bridge-construction-loans/"
      },
      {
        "label": "Company/direct lending",
        "url": "https://renovofinancial.com/careers/"
      },
      {
        "label": "Mortgage professional referral solicitation (LinkedIn)",
        "url": "https://www.linkedin.com/posts/kevin-shipman-18b74964_im-excited-to-share-that-ive-made-a-move-activity-7505714118805401600-GHcI"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "dscr": "Dedicated term grid shows 1.20–1.25% without visible labels; confirm required DSCR (likely 1.20–1.25x).",
    "review": "BBB customer reviews 3.67/5 (6), positive recent communication and processing anecdotes; BBB F rating separately cites failure to respond to five complaints. Five complaints over last three years, 2 closed past 12 months. Verify current post-close servicing and dispute experience.",
    "reviewSources": [
      {
        "label": "BBB customer reviews",
        "url": "https://www.bbb.org/us/il/chicago/profile/real-estate-loans/renovo-financial-llc-0654-88575935/customer-reviews"
      },
      {
        "label": "BBB rating",
        "url": "https://www.bbb.org/us/il/chicago/profile/real-estate-loans/renovo-financial-llc-0654-88575935"
      },
      {
        "label": "BBB complaints",
        "url": "https://www.bbb.org/us/il/chicago/profile/real-estate-loans/renovo-financial-llc-0654-88575935/complaints"
      }
    ]
  },
  {
    "id": "rf-boston",
    "name": "RF Boston",
    "role": "Direct lender",
    "access": "Broker access unverified",
    "accessDetails": "External broker intake and compensation not established.",
    "fundingEvidence": "Company describes its own lending and underwriting without an outside committee; confirm funding entity at application.",
    "coverage": "Published bridge markets MA, RI, NH, ME, NC and FL; confirm DSCR state list.",
    "multifamily": "Company lists 5+ multifamily; separate DSCR page names multifamily collateral but does not clearly give a unit cap.",
    "multifamilyRange": {
      "min": 5
    },
    "mixedUse": "Published DSCR no-credit-requirement section names mixed-use, alongside multifamily and other commercial collateral.",
    "loanSize": "Property-specific DSCR amount open.",
    "notes": "No-credit-requirement DSCR section offers 30-year fixed and a five-year prepayment term, minimum one-year via buydown. Confirm coverage calculation, 5+ unit treatment, loan limits, LTV and actual notes.",
    "fico": "No minimum score advertised for separate no-credit-requirement DSCR option",
    "sources": [
      {
        "label": "Company and commercial collateral",
        "url": "https://rf-boston.com/"
      },
      {
        "label": "DSCR programs",
        "url": "https://rf-boston.com/dscr-loans/"
      },
      {
        "label": "Bridge geography",
        "url": "https://rf-boston.com/bridge-loans/"
      }
    ],
    "group": "Private capital"
  },
  {
    "id": "rhine-legacy-capital",
    "name": "Rhine Legacy Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Direct submission intake; signed broker fee terms not published.",
    "fundingEvidence": "Multifamily page describes principal balance-sheet lending.",
    "coverage": "US commercial markets; confirm state/market.",
    "multifamily": "Multifamily acquisition bridge.",
    "mixedUse": "Mixed-use considered case by case.",
    "loanSize": "$2M–$20M.",
    "notes": "Acquisition only, renovation capex considered, up to 85% LTC, 6–24 months interest-only; not advertised as permanent DSCR.",
    "sources": [
      {
        "label": "Programs",
        "url": "https://rhinelegacycapital.com/WhatWeDo"
      },
      {
        "label": "Multifamily bridge lending",
        "url": "https://rhinelegacycapital.com/multifamily-bridge-loans"
      },
      {
        "label": "Submit a deal",
        "url": "https://rhinelegacycapital.com/SubmitDeal"
      }
    ],
    "price": "From 8.99% (published, researched 2026-11-30)",
    "priceType": "Advertised starting rate; not a quote"
  },
  {
    "id": "rodeo-lending",
    "name": "Rodeo Lending",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Wholesale / TPO",
    "accessDetails": "Dedicated broker portal plus published historical white-label program requiring broker approval. Confirm current white-label structure and fee.",
    "fundingEvidence": "Company describes own fund control; executives manage Westridge Lending Fund. Published mixed-use and multifamily closed transactions.",
    "coverage": "Nationwide marketing; confirm collateral state.",
    "multifamily": "5+ apartments commercial bridge",
    "mixedUse": "Commercial mixed-use bridge",
    "loanSize": "Up to $20M from current program page; historical matrix $200K–$6M",
    "notes": "Current page states interest-only and no prepay for commercial and 5+ multifamily. Historical broker PDF showed $500K–$6M white-label multifamily/mixed use, up to 75% LTV; terms up to 5 years case by case. Do not assume older matrix still applies; request current one.",
    "sources": [
      {
        "label": "Multifamily and commercial programs",
        "url": "https://rodeolending.com/loan-programs/"
      },
      {
        "label": "Broker portal",
        "url": "https://rodeolending.com/broker-portal/"
      },
      {
        "label": "Historical broker program matrix",
        "url": "https://rodeolending.com/wp-content/uploads/2022/03/RodeoLendingBrokerPresentation.pdf"
      },
      {
        "label": "Named capital/fund team",
        "url": "https://rodeolending.com/about-us/"
      },
      {
        "label": "Mixed-use bridge example",
        "url": "https://rodeolending.com/funding/8-5-million-debtor-in-possession-dip-loan-in-seattle-wa/"
      },
      {
        "label": "Broker application",
        "url": "https://rodeolending.com/brokers/"
      },
      {
        "label": "Broker portal",
        "url": "https://rodeolending.com/broker-portal/"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "review": "BBB profile lists A− business rating, not accredited; it cites operating-history length. Rating is not customer feedback. Loan-specific reviews unconfirmed.",
    "reviewSources": [
      {
        "label": "BBB business profile",
        "url": "https://www.bbb.org/us/ca/los-angeles/profile/not-elsewhere-classified/rodeo-lending-private-mortgage-lender-1216-1000055216"
      }
    ]
  },
  {
    "id": "rp-capital-lending",
    "name": "RP Capital Lending / RP Capital Partners",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Dedicated broker program; compensation at closing per agreement. Obtain fee schedule and verify non-circumvention.",
    "fundingEvidence": "Company states direct private lending; AAPL and PLL identify business and qualifying multifamily programs.",
    "coverage": "Miami, FL; state eligibility confirm",
    "multifamily": "Multifamily in lender directory; 5+ eligibility ask",
    "mixedUse": "Commercial mixed-use advertised",
    "loanSize": "Public minimum $100k; maximum by scenario",
    "notes": "Bridge, up to 65% LTV, 12–24 months IO; no tax return program. Confirm actual multifamily/mixed-use minimum, fees, prepay and current quote.",
    "sources": [
      {
        "label": "Commercial programs / funding claim",
        "url": "https://rpcapitallending.com/"
      },
      {
        "label": "Broker program",
        "url": "https://rpcapitallending.com/brokers"
      },
      {
        "label": "AAPL lender profile",
        "url": "https://aaplonline.com/directory/rp-capital-lending/"
      },
      {
        "label": "Industry lender profile",
        "url": "https://privatelenderlink.com/profile/rp-capital-lending/"
      }
    ]
  },
  {
    "id": "sdc-capital",
    "name": "SDC Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Broker page promises compensation through closing statements; obtain actual payout amount and agreement.",
    "fundingEvidence": "Official broker page says it only uses its own funds without reliance on third-party capital.",
    "coverage": "CA; confirm property geography and exception policy.",
    "multifamily": "Multifamily commercial bridge",
    "mixedUse": "Published closed mixed-use loan",
    "loanSize": "$250K–$5M commercial",
    "notes": "6–24 months, up to 70% LTV. Published starting 8.99% and 0.5–2% origination. Homepage lists no minimum DSCR or FICO and no advanced lender fees; collateral review controls. Official transactions include $360K Burbank retail/residential mixed-use acquisition.",
    "sources": [
      {
        "label": "Commercial bridge matrix",
        "url": "https://sdcfinance.com/commercial-bridge-loan"
      },
      {
        "label": "Direct funding and paid broker fee",
        "url": "https://sdcfinance.com/broker-program"
      },
      {
        "label": "Mixed-use and other closings",
        "url": "https://sdcfinance.com/deals"
      },
      {
        "label": "Mixed-use closing reported by trade directory",
        "url": "https://privatelenderlink.com/transaction/272227/"
      }
    ],
    "price": "From 8.99%",
    "priceType": "Published commercial bridge start; 0.5–2 points",
    "review": "Company-hosted broker testimonial describes a challenging transaction completed despite complications and praises communication. Independent directory aggregates customer ratings, but property-specific experience is unconfirmed.",
    "reviewSources": [
      {
        "label": "Company broker testimonial",
        "url": "https://sdcfinance.com/broker-program"
      },
      {
        "label": "Independent hard-money directory profile",
        "url": "https://hardmoneysearch.com/hard-money-lenders/ca/los-angeles/sdc-capital-los-angeles"
      }
    ]
  },
  {
    "id": "simplending-financial",
    "name": "Simplending Financial",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Dedicated broker referral approval. Company says fee protection is reflected on commitment/settlement paperwork.",
    "fundingEvidence": "Broker page states use of company direct funds. Mortgage-record aggregator identifies Simplending as an originating private lender.",
    "coverage": "Houston based; confirm property-state coverage.",
    "multifamily": "5–10 units within the SimpleRent 2–10-unit DSCR program",
    "mixedUse": "Mixed-use eligible per SimpleRent collateral checklist",
    "loanSize": "$75K–$10M advertised across rental collateral",
    "notes": "30-year term; ARM and IO options; prepay options 0–5 years. Publishes 660 minimum FICO and up to 80% purchase/rate-term LTV, 75% cash-out. Verify exact leverage and loan amount for 5+ or mixed-use rather than applying the general ceiling.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://www.simplendingfinancial.com/single-family-rental-loans/"
      },
      {
        "label": "Broker approval and direct funding",
        "url": "https://www.simplendingfinancial.com/brokers/"
      },
      {
        "label": "Recorded originations",
        "url": "https://elementix.com/lenders/simplending-financial"
      }
    ],
    "multifamilyRange": {
      "min": 5,
      "max": 10
    },
    "fico": "660 published rental floor"
  },
  {
    "id": "skye-ocean-capital",
    "name": "Skye Ocean Capital LLC",
    "role": "Direct claim unverified",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "No explicit wholesale/broker agreement found; ask for submission eligibility, broker protection and creditor prior to introduction.",
    "fundingEvidence": "Company describes asset-based lending, also packaging and assistance on loans it cannot close; FL corporation registration confirms existence, not lending capacity.",
    "coverage": "Florida; state coverage confirm",
    "multifamily": "5+ on services page; long fixed multifamily advertised",
    "mixedUse": "Mixed-use listed; bridge eligibility, term eligibility unclear",
    "loanSize": "Not published",
    "notes": "Bridge generally 70% LTV; multifamily long fixed options up to 75%; minimum DSCR, rates and fees unknown. Determine direct vs placement per deal.",
    "sources": [
      {
        "label": "Company",
        "url": "https://skyeoceancapital.com/"
      },
      {
        "label": "5+ and mixed-use programs",
        "url": "https://skyeoceancapital.com/services"
      },
      {
        "label": "Hard money",
        "url": "https://skyeoceancapital.com/hard-money-lending"
      },
      {
        "label": "Florida corporate record",
        "url": "https://search.sunbiz.org/Inquiry/CorporationSearch/SearchResultDetail?aggregateId=flal-l21000235738-1e226434-2a0e-4805-ad52-a7a986799cc5"
      }
    ],
    "multifamilyRange": {
      "min": 5
    }
  },
  {
    "id": "swift-capital",
    "name": "Swift Capital LLC",
    "role": "Direct lender",
    "access": "Commercial broker access",
    "accessDetails": "Dedicated brokers page advertises in-house funding and broker fee protection; confirm nationwide state eligibility and specific economics.",
    "fundingEvidence": "Company says it funds loans in-house; recorded multifamily and mixed-use lending deals appear in trade coverage.",
    "coverage": "Broker page advertises 45 states and DC; confirm product geography.",
    "multifamily": "5+ unit multifamily bridge; permanent 5+ DSCR not established.",
    "multifamilyRange": {
      "min": 5
    },
    "mixedUse": "Mixed-use bridge; vacancy permitted; permanent mixed-use DSCR not established.",
    "loanSize": "$350K minimum for each collateral program; confirm product-specific maximum.",
    "notes": "12–18-month bridge; up to 75% purchase LTV, 100% capex, mixed-use up to 70% ARV. Broker page says no upfront costs except third-party appraisal. Pricing is a bridge advertisement, not permanent DSCR or lock.",
    "price": "From 9.99%",
    "priceType": "Oct 2026 advertised bridge starting rate",
    "sources": [
      {
        "label": "5+ multifamily bridge",
        "url": "https://swiftcapitalllc.com/multifamily-bridge-loans"
      },
      {
        "label": "Mixed-use bridge",
        "url": "https://swiftcapitalllc.com/mixed-use-bridge-loans"
      },
      {
        "label": "Brokers and direct funding",
        "url": "https://swiftcapitalllc.com/brokers"
      },
      {
        "label": "Recorded multifamily financing",
        "url": "https://traded.co/deals/new-york/multifamily/loan/astoria-3/"
      }
    ],
    "group": "Private capital"
  },
  {
    "id": "the-hard-money-co",
    "name": "The Hard Money Co. / F Street",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Dedicated broker page and deal application; client relationship protected, underwriting and servicing in-house.",
    "fundingEvidence": "F Street identifies its lending brand and private-debt fund; company states direct funding and servicing.",
    "coverage": "Milwaukee, WI; U.S. markets, confirm state",
    "multifamily": "Commercial multifamily on investment-financing sheet; minimum unit count unposted",
    "mixedUse": "Mixed-use expressly listed for commercial financing",
    "loanSize": "$1M+ commercial investment financing on published 2025 sheet",
    "notes": "Bridge/investment financing; commercial program marketed at 75/25 leverage, starting 10% on 2025 flyer. Confirm current term and pricing; broker compensation and prepay terms unknown.",
    "sources": [
      {
        "label": "Investment financing PDF",
        "url": "https://thehardmoneyco.com/wp-content/uploads/2025/03/THMC-Investment-Financing.pdf"
      },
      {
        "label": "Broker partnership",
        "url": "https://thehardmoneyco.com/brokers/"
      },
      {
        "label": "Parent fund",
        "url": "https://fstreet.com/about-us/"
      },
      {
        "label": "Direct servicing / agent channel",
        "url": "https://thehardmoneyco.com/agents/"
      }
    ],
    "price": "From 10% (dated 2025 flyer; stale indication)",
    "priceType": "Historical marketing indication",
    "review": "Company site reports 4.8/5 from 204 reviews; count not independently verified; don't treat as audited.",
    "reviewSources": [
      {
        "label": "Company-displayed review aggregate",
        "url": "https://thehardmoneyco.com/agents/"
      }
    ]
  },
  {
    "id": "the-hard-money-guys",
    "name": "The Hard Money Guys / THMG LLC",
    "role": "Direct claim unverified",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Company welcomes broker/referral submissions, says client relationship protected; get signed agreement and verify company identity.",
    "fundingEvidence": "Self-described direct private lender and in-house processing; independently documented closing creditor not established.",
    "coverage": "Boca Raton, FL; FL/NY focus, verify other states",
    "multifamily": "Apartment/multifamily bridge listed; 5+ count confirm",
    "mixedUse": "Mixed-use listed",
    "loanSize": "$200k–$50M advertised; scenario minimum confirm",
    "notes": "Advertises 12–24 months IO, extensions, up to 70% LTV and no prepayment penalty. Confirm quote, recourse, costs, minimum and creditor; do not treat self-claim as verified balance sheet.",
    "sources": [
      {
        "label": "Company, lending programs and broker route",
        "url": "https://thehardmoneyguys.com/"
      },
      {
        "label": "Website legal terms",
        "url": "https://thehardmoneyguys.com/terms-of-use/"
      }
    ]
  },
  {
    "id": "tower-fund-capital",
    "name": "Tower Fund Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Dedicated broker/lender registration; commission and protection require written terms.",
    "fundingEvidence": "Direct asset-backed bridge lender per company and Private Lender Link.",
    "coverage": "National; NY, NJ, CT, PA, FL preferred.",
    "multifamily": "Multifamily accepted.",
    "mixedUse": "Mixed-use accepted.",
    "loanSize": "$200K–$20M.",
    "notes": "Bridge only, not a permanent DSCR quote. Matrix: 6–24 months, up to 75% as-is and ARV, 85% LTC, entity borrower, personal guarantee, no owner occupancy, no prepay penalty. Foreign borrowers considered; confirm overlay.",
    "sources": [
      {
        "label": "Loan matrix",
        "url": "https://towerfundcapital.com/loan-matrix/"
      },
      {
        "label": "Broker registration",
        "url": "https://towerfundcapital.com/broker-lenders/"
      },
      {
        "label": "Lender profile",
        "url": "https://privatelenderlink.com/profile/tower-fund-capital/"
      }
    ],
    "price": "9.75% base in matrix; separate broker page advertised 10.50% starting. Researched 2026-11-30; both bridge, not comparable firm quotes.",
    "priceType": "Advertised starting / base rate; not a quote",
    "fico": "500 minimum in matrix; separate broker page says none. Confirm lane.",
    "dscr": "Not required per bridge matrix",
    "review": "BBB profile lists A+ business rating, not accredited. BBB is not a borrower-review score. Independent loan-specific feedback was not confirmed.",
    "reviewSources": [
      {
        "label": "BBB business profile",
        "url": "https://www.bbb.org/us/ny/new-york/profile/loans/tower-fund-capital-0121-87142338"
      }
    ]
  },
  {
    "id": "trellis-capital-partners",
    "name": "Trellis Capital Partners",
    "role": "Direct lender",
    "access": "Broker access unverified",
    "accessDetails": "No explicit outside-broker intake or broker compensation evidence located.",
    "fundingEvidence": "Private real estate-credit strategy directly provides senior, mezzanine and preferred-equity capital; trade reports record named lender transaction.",
    "coverage": "Top 25 metropolitan areas and selected other major markets.",
    "multifamily": "Senior bridge multifamily and other real-estate credit.",
    "mixedUse": "Recorded $16.1M mixed-use construction financing in Bronx.",
    "loanSize": "Senior $10M+; mezzanine/preferred equity $4M+.",
    "notes": "Up to 85% LTC / 75% LTV, floating rate, typically nonrecourse; larger transitional/structured loans, not verified permanent DSCR.",
    "sources": [
      {
        "label": "Real estate credit strategy",
        "url": "https://trelliscapitalpartners.com/strategies-real-estate-credit"
      },
      {
        "label": "Trade lender/closing profile",
        "url": "https://traded.co/company/trellis-capital-partners/"
      }
    ],
    "group": "Private capital"
  },
  {
    "id": "tritalent-funding-group",
    "name": "TriTalent Funding Group",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Commercial mortgage broker relationships specifically invited on official partner page. Request broker fee protection.",
    "fundingEvidence": "Company states commitments approved in-house and loans held in its portfolio, with servicing retained until payoff.",
    "coverage": "OR, WA, ID, NV, CA, AZ, UT, MT, CO and TX.",
    "multifamily": "Commercial multifamily and apartment property bridge",
    "mixedUse": "",
    "loanSize": "$100K–$4M",
    "notes": "First lien, up to one year, interest-only. Official 10–14% pricing, 1–4% fees, $595 document and $395 admin fee, up to 75% LTV and 85% LTC, no prepayment penalty; appraisal/environmental case by case. Inquire apartment minimum units and mixed-use configuration.",
    "sources": [
      {
        "label": "Official commercial lending criteria",
        "url": "https://tritalent.com/commercial-loans/"
      },
      {
        "label": "Broker partnerships and program reach",
        "url": "https://tritalent.com/about-us/hard-money-lending-partners/"
      }
    ],
    "price": "10–14%",
    "priceType": "Published commercial bridge range; 1–4 points and fees additional"
  },
  {
    "id": "unity-capital",
    "name": "Unity Capital LLC",
    "role": "Direct lender",
    "access": "Broker access unverified",
    "accessDetails": "External broker acceptance and fee protection not established.",
    "fundingEvidence": "Direct portfolio lending with reported first mortgage and mezzanine investments; mixed-use transaction includes Unity as mezzanine co-lender.",
    "coverage": "New York metro and selected national deals.",
    "multifamily": "Reported five-unit Manhattan refinance; portfolio includes large apartment and Section 8 assets.",
    "mixedUse": "Mixed-use construction/bridge credit; documented participation in 299-unit plus commercial NJ project.",
    "loanSize": "Current own site $2M–$100M+.",
    "notes": "Bridge, construction and mezzanine; the reported NJ $100M construction transaction included Unity's $15M mezzanine share, not a $100M Unity first mortgage. Permanent DSCR and terms open.",
    "sources": [
      {
        "label": "Company and loan range",
        "url": "https://www.unitycapitalllc.com/about-us"
      },
      {
        "label": "Selected loans",
        "url": "https://www.unitycapitalllc.com/select-transactions"
      },
      {
        "label": "Joint lender construction announcement",
        "url": "https://www.globenewswire.com/news-release/2024/05/13/2880455/0/en/Madison-Realty-Capital-and-Unity-Capital-Originate-100-Million-Construction-Loan-for-Mixed-Use-Multifamily-Development-in-Long-Branch-New-Jersey.html"
      }
    ],
    "group": "Private capital"
  },
  {
    "id": "washington-equity-funding",
    "name": "Washington Equity & Funding Corp.",
    "role": "Direct lender",
    "access": "Broker access unverified",
    "accessDetails": "Public commercial broker channel and compensation not established; do not assume wholesale.",
    "fundingEvidence": "Company describes direct financing and in-house servicing; mixed-use acquisition financing reported in trade coverage.",
    "coverage": "New York; confirm New Jersey availability and exact counties.",
    "multifamily": "Published 1–5-unit fix-and-flip product can reach five units only; larger 5+ multifamily not established.",
    "multifamilyRange": {
      "min": 5,
      "max": 5
    },
    "mixedUse": "Mixed-use asset-based program; minimum 50% residential.",
    "loanSize": "No product-wide floor or cap verified; $1.175M reported mixed-use acquisition loan.",
    "notes": "Up to 80% contract price and 100% construction, one year interest-only with extension; general advertised pricing is not a specific multifamily or mixed-use offer. Permanent DSCR unverified.",
    "sources": [
      {
        "label": "Direct funding role",
        "url": "https://www.wefundingcorp.com/about.html"
      },
      {
        "label": "Loan programs",
        "url": "https://www.wefundingcorp.com/loan-programs.html"
      },
      {
        "label": "Mixed-use acquisition loan",
        "url": "https://traded.co/deals/new-york/mixed-use/loan/deal-290837/"
      }
    ],
    "group": "Private capital"
  },
  {
    "id": "west-coast-commercial-capital",
    "name": "West Coast Commercial Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Direct borrower intake available; formal commercial mortgage broker route and fees unverified.",
    "fundingEvidence": "Company identifies direct commercial real estate lender; disclosures name West Coast Commercial Capital LLC, NMLS 1981372.",
    "coverage": "Western U.S.; exact lending states by enquiry.",
    "multifamily": "Multifamily private loans and construction",
    "mixedUse": "Mixed-use private mortgage loans",
    "loanSize": "",
    "notes": "Official company page describes temporary financing for developers and investors, bridge, construction, mortgage and debt capital. Confirm current fund availability, size, term, leverage and broker agreement.",
    "sources": [
      {
        "label": "Official company and products",
        "url": "https://www.westcoastcc.net/"
      },
      {
        "label": "Mixed-use private mortgage and principals",
        "url": "https://www.westcoastcc.net/about-us/"
      },
      {
        "label": "Contact and legal entity",
        "url": "https://www.westcoastcc.net/contact-us/"
      }
    ]
  },
  {
    "id": "worlds-fair-capital",
    "name": "World’s Fair Capital / WFC Lending",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Dedicated broker workflow. Compensation written into LOI and paid through closing statement.",
    "fundingEvidence": "Company identifies itself as direct lender of record and private investment platform. Confirm the closing entity in the actual LOI.",
    "coverage": "41+ states advertised; check property state.",
    "multifamily": "5+ unit small-balance term and multifamily bridge",
    "mixedUse": "Small-balance commercial term",
    "loanSize": "$250K–$25M commercial term; $250K–$10M multifamily bridge",
    "notes": "Commercial term publishes 1, 2, 5 or 10-year options, interest-only, 70% max LTV, 650 FICO, 3/2/1 prepayment. Typical commercial fees listed: 1.75–2.75% origination and separate underwriting, processing and legal fees each $2,495–$4,995. Obtain file-specific quote.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://www.worldsfaircapital.com/loan-programs/small-balance-commercial"
      },
      {
        "label": "Broker compensation workflow",
        "url": "https://www.worldsfaircapital.com/brokers"
      },
      {
        "label": "Program index and bridge terms",
        "url": "https://www.worldsfaircapital.com/loan-programs"
      },
      {
        "label": "Funding role FAQ",
        "url": "https://www.worldsfaircapital.com/faqs"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "price": "From 7.49%",
    "priceType": "Advertised small-balance commercial term floor (Nov 30, 2026)",
    "fico": "650 term"
  }
];

export const latestPriceNotes: PriceNote[] = [
  {
    "name": "World’s Fair Capital",
    "rate": "From 7.49%",
    "terms": "Official commercial term starting rate as checked Nov. 30, 2026. $250K–$25M, 70% maximum LTV, 1/2/5/10-year IO; origination usually 1.75–2.75%, 3/2/1 prepay and additional lender fees. Not a locked quote.",
    "source": {
      "label": "Commercial term program",
      "url": "https://www.worldsfaircapital.com/loan-programs/small-balance-commercial"
    }
  },
  {
    "name": "Capital Funding Financial",
    "rate": "5-year Treasury + 2.00%",
    "terms": "Posted small-balance commercial term starting spread, checked Nov. 30, 2026. $250K–$5M, up to 80% LTV, 1.5–3% origination, 1–5 year prepay by term; actual spread and underwriting fees need quote.",
    "source": {
      "label": "Official small balance program",
      "url": "https://capitalfunding.com/services/small-balance-commercial-loans/"
    }
  },
  {
    "name": "Mortgage Vintage",
    "rate": "From 9.99%",
    "terms": "Posted multifamily first-lien bridge rate with $100K minimum, 2+ points, fees from $3,495, 3–6 months guaranteed interest. Mixed-use leverage and terms are separate.",
    "source": {
      "label": "Multifamily program",
      "url": "https://mortgagevintage.com/multifamily-loan-program/"
    }
  },
  {
    "name": "SDC Capital",
    "rate": "From 8.99%",
    "terms": "Commercial bridge advertised floor, 0.5–2 origination points, 6–24 months, up to 70% LTV; not the actual pricing on its published $360K mixed-use closing.",
    "source": {
      "label": "Commercial bridge program",
      "url": "https://sdcfinance.com/commercial-bridge-loan"
    }
  }
];

export const latestCommunityNotes: CommunityNote[] = [
  {
    "title": "SDC Capital · $360K Burbank mixed-use acquisition",
    "kind": "Lender-submitted trade report",
    "text": "Reported funded May 10, 2026, for 12 months at 45% of $800K purchase. Trade report does not disclose actual rate or broker fee.",
    "source": {
      "label": "Private Lender Link deal report",
      "url": "https://privatelenderlink.com/transaction/272227/"
    }
  },
  {
    "title": "Capital Funding Financial · mixed customer feedback",
    "kind": "Independent review aggregator",
    "text": "Birdeye snapshot 4.6/5 from 73 reviews; customers praise speed and communication. Trustpilot feedback is much lower, but company warns of confusion with similarly named lenders. Confirm comparable commercial loans and correct entity.",
    "source": {
      "label": "Birdeye review profile",
      "url": "https://reviews.birdeye.com/capital-funding-financial-llc-157319530780463"
    }
  },
  {
    "title": "Renovo Financial · servicing and complaints diligence",
    "kind": "BBB profile",
    "text": "BBB customer reviews include positive processing anecdotes, but BBB separately reports an F rating because five complaints went unanswered. Verify servicing and broker approval.",
    "source": {
      "label": "BBB rating profile",
      "url": "https://www.bbb.org/us/il/chicago/profile/real-estate-loans/renovo-financial-llc-0654-88575935"
    }
  }
];
