import type { CommunityNote, PriceNote, ResearchListing } from "./research-types";

export const privateMoneyListings: ResearchListing[] = [
  {
    "id": "first-private-capital",
    "name": "1st Private Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Broker portal prices scenarios and identifies broker of record on term sheet. Compensation under separate agreement.",
    "fundingEvidence": "Company states it is a lender and originates business-purpose loans. Private investor partnerships supply bridge capital; confirm noteholder for term loan.",
    "coverage": "Advertises commercial loans in 40 states; verify property state.",
    "multifamily": "5+ apartments, 30-year fixed",
    "mixedUse": "Commercial mixed-use, 30-year fixed",
    "loanSize": "$100K–$5M",
    "notes": "Up to 75% LTV for multifamily and mixed-use; lower maximums on larger amounts, first deals and foreign borrowers. Fully amortizing or 1–10-year IO option. Tax/insurance impounds and adjustable step-down prepay. Equity-only 30-year option at up to 50% LTV. Rate, points and prepay schedule per quote.",
    "sources": [
      {
        "label": "Commercial and mixed-use term program",
        "url": "https://www.1stprivatecapital.com/commercial-loans"
      },
      {
        "label": "Broker portal",
        "url": "https://www.1stprivatecapital.com/partners/brokers"
      },
      {
        "label": "Licensing and compensation disclosures",
        "url": "https://www.1stprivatecapital.com/licenses-disclosures"
      },
      {
        "label": "Company lending and markets",
        "url": "https://www.1stprivatecapital.com/"
      }
    ],
    "multifamilyRange": {
      "min": 5
    }
  },
  {
    "id": "accolend",
    "name": "Accolend",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Published broker registration, portal, white-label services and commission through settlement or paid after closing.",
    "fundingEvidence": "Broker page identifies Accolend as closing in its own name with its own funds. Company states funding backed by institutional capital.",
    "coverage": "Multiple U.S. markets including documented NY/NJ and OH/IN/CA examples; confirm availability.",
    "multifamily": "5+ apartments up to 50 units, bridge/rehab/development",
    "mixedUse": "Mixed-use bridge, rehab or development, up to 50 units",
    "loanSize": "$300K–$8M per current program",
    "notes": "Program table advertises up to 80% LTC/as-is value and 67.5% ARV LTV, 24-month term, 670 minimum score, rates from 10.99% with no points at research date Nov. 30, 2026. No-points loans have six-month minimum; loans with points may have no prepay penalty. Company funded examples include a $2M Newark 23-unit purchase and $605K six-unit mixed-use rental cash-out; ask for current permanent parameters.",
    "sources": [
      {
        "label": "Multifamily and mixed-use program",
        "url": "https://accolend.com/programs-multifamily.html"
      },
      {
        "label": "Broker compensation and funding details",
        "url": "https://accolend.com/broker.html"
      },
      {
        "label": "Terms and direct lending disclosure",
        "url": "https://accolend.com/terms.html"
      }
    ],
    "multifamilyRange": {
      "min": 5,
      "max": 50
    },
    "price": "From 10.99%",
    "priceType": "Advertised bridge with no points, Nov. 30, 2026",
    "fico": "670 published program minimum",
    "review": "Birdeye Paramus, NJ page shows 4.8/5 from 66 syndicated Google reviews in the retrieved snapshot. A self-identified private-money broker praised prompt communication and direct underwriting access; another reported funding a difficult loan. A separate older Teaneck location page shows 3.0/5 across four reviews. The reviewed deals' collateral and terms are unspecified.",
    "reviewSources": [
      {
        "label": "Paramus Google reviews",
        "url": "https://reviews.birdeye.com/accolend-168380897914038"
      },
      {
        "label": "Teaneck Google/Birdeye reviews",
        "url": "https://reviews.birdeye.com/accolend-157319592332165"
      }
    ]
  },
  {
    "id": "afi-private-lenders",
    "name": "AFI Private Lenders / Action Funding",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Broker program has no application or membership fee; accepts broker applications and deal emails.",
    "fundingEvidence": "Action Funding identifies itself as direct private lender; investor page describes loan guarantees and private investment capital.",
    "coverage": "Florida, California and Texas",
    "multifamily": "Apartment acquisitions, renovation and development bridge",
    "mixedUse": "Mixed-use commercial lending",
    "loanSize": "Commercial loans up to $7M; published general minimum $100K",
    "notes": "Commercial marketing advertises from 10% and 1–3% origination, case-specific. Ask whether a given multifamily or mixed-use loan qualifies at that amount, and get full written terms, prepay and compensation.",
    "sources": [
      {
        "label": "Multifamily program",
        "url": "https://afiprivatelenders.com/multifamily-loans/"
      },
      {
        "label": "Mixed-use commercial",
        "url": "https://afiprivatelenders.com/commercial-loans/"
      },
      {
        "label": "Broker partnership",
        "url": "https://afiprivatelenders.com/brokers/"
      },
      {
        "label": "Investment capital information",
        "url": "https://afiprivatelenders.com/investors/"
      },
      {
        "label": "Published programs/pricing",
        "url": "https://afiprivatelenders.com/where-we-lend/"
      }
    ]
  },
  {
    "id": "apollonia-equities",
    "name": "Apollonia Equities",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Dedicated broker referral portal and written transaction-specific compensation terms.",
    "fundingEvidence": "Company describes in-house underwriting and direct closing on its broker program.",
    "coverage": "Advertises nationwide; restrictions depend on state and collateral.",
    "multifamily": "5+ multifamily, acquisition/refinance/renovation bridge",
    "mixedUse": "",
    "loanSize": "$250K–$10M",
    "notes": "Published 6–24-month multifamily terms, indicative rates from 8.99%, up to 90% of purchase and case-dependent DSCR. Verify leverage and current points. Mixed-use term remains open.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://apolloniaeq.com/multifamily-loans/"
      },
      {
        "label": "Broker partner portal",
        "url": "https://apolloniaeq.com/broker/"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "fico": "620",
    "dscr": "Case dependent",
    "price": "From 8.99%",
    "priceType": "Advertised multifamily bridge, checked Nov 30, 2026"
  },
  {
    "id": "atlanta-private-lending",
    "name": "Atlanta Private Lending",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Commercial intake includes introducing-broker field and requested pricing. Confirm fee protection and agreed compensation.",
    "fundingEvidence": "Company identifies local direct private lending and property-based underwriting.",
    "coverage": "Georgia/Southeast core; company markets lending in most other states",
    "multifamily": "Multifamily bridge",
    "mixedUse": "Mixed-use bridge",
    "loanSize": "From $50K",
    "notes": "Published bridge program: 12–35 months, first lien only, up to 70% LTV, no minimum credit score, starting at 12% and 2.5% fees. Permanent rental/DSCR program is a separate execution. Ask about unit count, prepay and broker fee.",
    "sources": [
      {
        "label": "Bridge program",
        "url": "https://atlantaprivatelending.com/bridge-lending/"
      },
      {
        "label": "Commercial submission with broker field",
        "url": "https://atlantaprivatelending.com/online-application/"
      },
      {
        "label": "Company",
        "url": "https://atlantaprivatelending.com/about-us/"
      }
    ],
    "price": "From 12% / 2.5% fees",
    "priceType": "Published bridge starting terms",
    "review": "BBB profile shows A+ rating and no BBB complaints filed in the prior three years; company is not accredited. This is business profile evidence, with limited independent product-level reviews.",
    "reviewSources": [
      {
        "label": "BBB profile",
        "url": "https://www.bbb.org/us/ga/cumming/profile/loans/atlanta-private-lending-0443-27942622"
      }
    ]
  },
  {
    "id": "avatar-financial-group",
    "name": "Avatar Financial Group",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Mortgage broker participation evidenced by $7.3M Houston multifamily refinance arranged by Northmarq. Product guide accepts executed loan summaries for clients.",
    "fundingEvidence": "Direct private bridge lender with independently reported financings in Houston and Paterson, NJ.",
    "coverage": "Nationwide including AK/HI, excluding NV; urban/suburban only per April 2026 guide.",
    "multifamily": "Multifamily bridge",
    "mixedUse": "Mixed-use bridge",
    "loanSize": "$1M–$50M+",
    "notes": "April 2026 guide: 6 months–3 years, up to 70% LTV/LTC, interest-only typically 9.50–11.50%, most deals 1% in and 1% out plus six-month minimum interest. First liens, 650 min FICO, recourse usually required below $20M. No ground-up or heavy-lift rehab.",
    "sources": [
      {
        "label": "April 2026 product guide",
        "url": "https://www.avatarfinancial.com/wp-content/uploads/2026/04/AVA-Product-Summary-4.26-1.pdf"
      },
      {
        "label": "Brokered Houston multifamily closing",
        "url": "https://rebusinessonline.com/avatar-financial-provides-7-3m-bridge-loan-for-two-houston-multifamily-properties/"
      },
      {
        "label": "Paterson mixed-use funding",
        "url": "https://nyrej.com/avatar-financial-group-provides-37-million-bridge-loan-on-newly-completed-mixed-use-project"
      }
    ],
    "price": "9.50%–11.50%",
    "priceType": "Indicative range, April 2026 guide",
    "fico": "650"
  },
  {
    "id": "balcones-commercial-capital",
    "name": "Balcones Commercial Capital",
    "role": "Direct claim unverified",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Company has a downloadable scenario pricing sheet and direct desk; formal broker compensation and intake route unverified.",
    "fundingEvidence": "Company markets direct mortgage lender and national private real estate financing. Independent funding-entity evidence is open.",
    "coverage": "Based in Austin, Texas; national marketing",
    "multifamily": "5+ multifamily, commercial and term possibilities",
    "mixedUse": "Mixed-use, including 30-year term advertised",
    "loanSize": "$75K–$25M overall marketing range",
    "notes": "Markets no personal-income/global underwriting and 30-year terms for residential/mixed-use. Ask whether the minimum applies to 5+ or mixed-use, verify rate, DSCR, LTV, prepay and current funding entity.",
    "sources": [
      {
        "label": "Official investment property programs",
        "url": "https://balconescommercialcapital.com/"
      },
      {
        "label": "Managing director profile",
        "url": "https://www.linkedin.com/in/brentbrentham"
      }
    ],
    "multifamilyRange": {
      "min": 5
    }
  },
  {
    "id": "baron-creek-partners",
    "name": "Baron Creek Partners",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Public loan application. Broker intake and commission are open.",
    "fundingEvidence": "Company's loan tear sheet identifies its own balance sheet and direct lending decisions.",
    "coverage": "Texas",
    "multifamily": "Multifamily acquisition/refi bridge",
    "mixedUse": "Mixed-use bridge",
    "loanSize": "$150K–$10M",
    "notes": "Up to 80% LTV, three-year interest-only max, 650 FICO. Published 1–4% lender fees and exit fee typically 3%, negotiable. Recourse or certain nonrecourse executions. Request exact fee and program.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://baroncreek.com/wp-content/uploads/2026/01/Baron_Creek_Lending_Tear_Sheet.pdf"
      },
      {
        "label": "Official CRE desk",
        "url": "https://baroncreek.com/"
      },
      {
        "label": "Loan application",
        "url": "https://baroncreek.com/apply/"
      }
    ],
    "fico": "650",
    "price": "9%–12%",
    "priceType": "Published bridge parameters, 2026 tear sheet"
  },
  {
    "id": "boston-trust",
    "name": "Boston Trust Corp",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Dedicated broker intake. Company says broker fee appears on settlement statement and client relationship is protected.",
    "fundingEvidence": "Publishes explicit own-money first-lien originations held through payoff and in-house servicing.",
    "coverage": "Massachusetts only on current broker page.",
    "multifamily": "Short-term multifamily",
    "mixedUse": "Commercial bridge; verify mixed-use property specifics",
    "loanSize": "$100K–$10M",
    "notes": "Typical 70–75% LTV, 6–12 months, senior liens; business-purpose investor loans. Rate and points per transaction.",
    "sources": [
      {
        "label": "Broker compensation and portfolio capital",
        "url": "https://www.bostontrustcorp.com/brokers"
      },
      {
        "label": "Massachusetts program and collateral",
        "url": "https://www.bostontrustcorp.com/hard-money-loans-massachusetts"
      }
    ],
    "review": "Birdeye displays 5.0/5 from eight syndicated Google reviews, checked Nov 30, 2026. Comments describe responsiveness; one older commenter reports an eight-day closing. Collateral and complete costs were not specified.",
    "reviewSources": [
      {
        "label": "Syndicated Google reviews (Birdeye)",
        "url": "https://reviews.birdeye.com/boston-trust-corp-168380934626278"
      }
    ]
  },
  {
    "id": "bridge-financing-group",
    "name": "Bridge Financing Group (BFG)",
    "role": "Direct claim unverified",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Broker relationship and direct submission outlined on primary page.",
    "fundingEvidence": "Marketing describes direct lending, while the About section says BFG connects borrowers and brokers to a capital-partner network. Request lender of record and capital source.",
    "coverage": "Eastern US focus with funded deals across 20+ states; verify state.",
    "multifamily": "Equity-based multifamily bridge",
    "mixedUse": "Equity-based mixed-use / commercial bridge",
    "loanSize": "$200K–$5M+",
    "notes": "Typical 50% LTV; additional collateral may support larger proceeds. Reviews property, equity and exit. Loan period, rate, lender points and prepay are open.",
    "sources": [
      {
        "label": "Collateral, broker route, and capital-network disclosure",
        "url": "https://www.bfgdirect.com/"
      }
    ]
  },
  {
    "id": "bridgeco-financial",
    "name": "BridgeCo Financial",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Company LinkedIn identifies brokers as its clients; official contact intake available. Confirm agreement and compensation.",
    "fundingEvidence": "Company identifies itself as direct Texas CRE lender and publishes a funded multifamily portfolio example.",
    "coverage": "Texas only per first-party lending site",
    "multifamily": "5+ unit multifamily acquisition, refinance and rehabilitation",
    "mixedUse": "",
    "loanSize": "$500K–$10M",
    "notes": "Published platform offers 6-month to three-year terms and up to 70% LTV, flexible DSC. Company FAQ describes application financials and guarantor credit. Obtain exact property eligibility and fees.",
    "sources": [
      {
        "label": "Texas financing and multifamily",
        "url": "https://bridgecofinancial.com/"
      },
      {
        "label": "CRE loan parameters",
        "url": "https://bridgecofinancial.com/about-us/"
      },
      {
        "label": "FAQ and funded case",
        "url": "https://bridgecofinancial.com/faqs/"
      },
      {
        "label": "Company broker-market profile",
        "url": "https://www.linkedin.com/company/bridgeco-financial"
      }
    ],
    "multifamilyRange": {
      "min": 5
    }
  },
  {
    "id": "bridgecore-capital",
    "name": "BridgeCore Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Company reports transactions coordinated with mortgage brokers. No published fee arrangement found.",
    "fundingEvidence": "Company announces direct bridge originations and recorded funded transactions; industry membership describes private direct lender.",
    "coverage": "Nationwide, small balance primary/secondary/tertiary markets; ask for metro criteria.",
    "multifamily": "Multifamily bridge",
    "mixedUse": "Mixed-use listed on program table; confirm current product",
    "loanSize": "$500K–$5M small balance; $5M–$100M+ larger bridge",
    "notes": "Homepage advertises up to 18 months, fixed IO starting at 9.99%, up to 70% commercial as-is LTV and flexible prepay on small-balance execution. Separate table lists mixed use with different rate/size assumptions, so request the active mixed-use term sheet. Larger bridge floating starting SOFR + 295 bps, 1–3 years plus extensions.",
    "sources": [
      {
        "label": "Current homepage lending programs",
        "url": "https://bridgecorecapital.com/"
      },
      {
        "label": "Additional collateral table",
        "url": "https://bridgecorecapital.com/table/"
      },
      {
        "label": "Broker-coordinated transaction announcement",
        "url": "https://bridgecorecapital.com/bridgecore-capital-finances-grease-monkey-property-in-auburndale-florida/"
      }
    ],
    "price": "From 9.99% small balance",
    "priceType": "Undated published small-balance starting rate"
  },
  {
    "id": "brooklyn-bridge-capital",
    "name": "Brooklyn Bridge Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Dedicated broker deal-submission page. Ask for written payout terms.",
    "fundingEvidence": "Company states its loans are funded solely with its private capital and decisions are made internally.",
    "coverage": "NY and NJ; confirm property county.",
    "multifamily": "Multifamily bridge / commercial mortgage",
    "mixedUse": "Mixed-use bridge / commercial mortgage",
    "loanSize": "$100K–$100M request range",
    "notes": "Purchase, refinance, equity extraction, rescue, construction and partnership buyout. Reviews asset, rents, occupancy, equity, value and exit. Flag rent-regulated units. Current pricing and broker compensation by quote.",
    "sources": [
      {
        "label": "Commercial property programs",
        "url": "https://www.brooklynbridgecapital.com/commercial-real-estate-loans"
      },
      {
        "label": "Broker submission and capital source",
        "url": "https://www.brooklynbridgecapital.com/brokers"
      }
    ]
  },
  {
    "id": "brookview-financial",
    "name": "Brookview Financial",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Company broker package publishes referral process; packet is dated June 2020. Request active conditions.",
    "fundingEvidence": "Commercial bridge page identifies direct private lender; publishes senior, mezzanine and preferred equity options.",
    "coverage": "Continental US.",
    "multifamily": "Multifamily commercial bridge",
    "mixedUse": "",
    "loanSize": "$2M–$50M commercial bridge",
    "notes": "Typically 1–3 years, up to 5 by exception. Up to 75% stabilized appraised value, interest-only, published average lender fee 2%, recourse/nonrecourse options. Mixed-use fit by scenario. Experience and track record required.",
    "sources": [
      {
        "label": "Commercial bridge guidelines",
        "url": "https://www.brookviewfinancial.com/commercial-bridge-loans/"
      },
      {
        "label": "Broker package (historical)",
        "url": "https://www.brookviewfinancial.com/wp-content/uploads/2020/07/BrokerPackage-61120-v7.pdf"
      }
    ],
    "price": "SOFR + 400 bps starting",
    "priceType": "Undated advertised floating bridge spread checked Nov 30, 2026"
  },
  {
    "id": "buildup-capital",
    "name": "BuildUp Capital",
    "role": "Lends and places deals",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Mortgage and commercial broker submissions. Broker compensation agreed in writing and shown in term sheet.",
    "fundingEvidence": "Company markets direct lending; terms allow BuildUp or a lender named in term sheet. Check actual funding entity.",
    "coverage": "TX, CO, UT, AZ, OK, ID, MT and WY.",
    "multifamily": "5+ units acquisition, stabilization, value-add",
    "mixedUse": "Mixed-use first-position business purpose",
    "loanSize": "$100K–$10M",
    "notes": "6–18 months, entity borrower, leverage set deal-by-deal. Published indicative starting rate around 12% interest-only as observed Nov 30, 2026. Nonrefundable diligence deposit typically $2,500–$10K, credited to origination if closed. Confirm prepay and sponsor requirements.",
    "sources": [
      {
        "label": "Multifamily bridge parameters",
        "url": "https://www.buildup.capital/property-types/multifamily"
      },
      {
        "label": "Mixed-use parameters",
        "url": "https://www.buildup.capital/property-types/mixed-use"
      },
      {
        "label": "Broker access and compensation",
        "url": "https://www.buildup.capital/partners/brokers"
      },
      {
        "label": "Direct-lending description",
        "url": "https://www.buildup.capital/private-money-lenders"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "price": "Around 12%+",
    "priceType": "Indicative interest-only bridge start; Nov 30, 2026"
  },
  {
    "id": "capital-bridge-partners",
    "name": "Capital Bridge Partners",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Commercial program welcomes and protects brokers. Request written compensation and fee terms.",
    "fundingEvidence": "Company states it lends its own portfolio capital and lists funded commercial transactions. California financing licenses disclosed for company and affiliated fund.",
    "coverage": "California, including San Francisco Bay Area and Southern California.",
    "multifamily": "Apartments 2–100+ units; 5+ eligible",
    "mixedUse": "Apartments over retail or office",
    "loanSize": "$100K–$12M",
    "notes": "12–24 months, starts at 10.99% as observed Nov 30, 2026, subject to property and exit. Stabilization, vacancies or renovations may be financed with reserve/draws. Obtain leverage, points and minimum interest.",
    "sources": [
      {
        "label": "Official multifamily, mixed-use and broker program",
        "url": "https://www.capbridgepartners.com/multifamily-bridge-loans"
      },
      {
        "label": "Lender and capital platform",
        "url": "https://www.capbridgepartners.com/"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "price": "From 10.99%",
    "priceType": "Published 12–24 month bridge start; Nov 30, 2026"
  },
  {
    "id": "capstone-capital-partners-texas",
    "name": "Capstone Capital Partners (Texas)",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Public direct loan application. Confirm whether third-party brokers may originate and receive fees.",
    "fundingEvidence": "Family-owned private lender identifies private individuals as capital sources and describes its in-house origination, closing and servicing operation.",
    "coverage": "Texas metros including Austin, San Antonio, Houston, Corpus Christi and DFW",
    "multifamily": "Multifamily apartments, 12–24 month hard money",
    "mixedUse": "Mixed-use rental bridge / commercial bridge",
    "loanSize": "$100K–$7M multifamily; $250K–$3M commercial bridge",
    "notes": "Current collateral-specific program page markets multifamily at 10–12% APR and 3–4 points, 12–24 months interest-only and no prepayment penalties. Separate commercial matrix has up to 70% as-is LTV, 12–36 months, and a two-year experience requirement. Request terms and broker channel.",
    "sources": [
      {
        "label": "Multifamily program",
        "url": "https://www.capstonelending.com/loans/multifamily"
      },
      {
        "label": "Multifamily/mixed-use lending parameters",
        "url": "https://www.capstonelending.com/lending-parameters"
      },
      {
        "label": "Funding and servicing role",
        "url": "https://www.capstonelending.com/about-us"
      }
    ],
    "price": "10–12% APR / 3–4 points",
    "priceType": "Published multifamily guidance",
    "review": "Company-hosted testimonials praise professionalism and repeat service. BBB lists the entity as accredited; this is distinct from a loan-pricing endorsement.",
    "reviewSources": [
      {
        "label": "Testimonials and review links",
        "url": "https://www.capstonelending.com/loans/multifamily"
      },
      {
        "label": "BBB profile",
        "url": "https://www.bbb.org/us/tx/cedar-park/profile/real-estate-investing/capstone-capital-partners-llc-0825-90115084"
      }
    ]
  },
  {
    "id": "cardinal-capital-group",
    "name": "Cardinal Capital Group",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "A reported brokered closing identifies a $8,475 commission; obtain current broker terms.",
    "fundingEvidence": "Company legal footer identifies CCG Fund 1 LLC and Cardinal Capital Group Inc. as loan-making entities.",
    "coverage": "CT, FL, MA, ME, NH, NJ, NC, RI, SC, VT per footer.",
    "multifamily": "Multifamily bridge and rental program; 5+ evidence via trade profile",
    "mixedUse": "Documented eight-unit mixed-use bridge",
    "loanSize": "$847,500 documented mixed-use closing; general mixed-use sizing open",
    "notes": "June 2025 Haverhill, MA acquisition: six leased apartments and two vacant commercial units, 75% of $1.13M purchase, 12 months, 1.5 origination points and $8,475 paid to broker. Bridge page advertises no prepay. Current mixed-use terms need quote.",
    "sources": [
      {
        "label": "Bridge options",
        "url": "https://ccgloans.com/bridge-loans-for-real-estate-investors/"
      },
      {
        "label": "Company and fund name",
        "url": "https://ccgloans.com/"
      },
      {
        "label": "Trade-reported Haverhill mixed-use closing",
        "url": "https://privatelenderlink.com/transaction/258477/"
      },
      {
        "label": "AAPL multifamily lender directory",
        "url": "https://aaplonline.com/directory/cardinal-capital-group/"
      }
    ],
    "price": "11.25%",
    "priceType": "June 2025 lender-reported 8-unit mixed-use bridge closing"
  },
  {
    "id": "carolina-capital-management",
    "name": "Carolina Capital Management / Carolina Hard Money",
    "role": "Lends and places deals",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Company FAQ advertises 1% broker fee and protection of client relationship.",
    "fundingEvidence": "Manager for Carolina Capital Reserve Fund II, whose memorandum addresses originating property-secured loans. Company LinkedIn describes a commercial loan brokerage, so confirm fund origination versus placement.",
    "coverage": "Carolinas and Southeast core; nationwide multifamily/commercial case-by-case",
    "multifamily": "Multifamily hard money case-by-case",
    "mixedUse": "Commercial bridge mixed-use listed in industry program profile",
    "loanSize": "",
    "notes": "Official FAQ considers nationwide multifamily/commercial loans individually and has broad credit/experience and capital requirements. Generic rehab disclosures discuss 660 credit and 55–65% ARV for other properties; commercial thresholds may differ. Obtain a current collateral-specific loan quote.",
    "sources": [
      {
        "label": "Official commercial offering",
        "url": "https://carolinahardmoney.com/commercial"
      },
      {
        "label": "Broker fees and criteria FAQ",
        "url": "https://carolinahardmoney.com/faqs"
      },
      {
        "label": "Fund offering disclosure",
        "url": "https://storage.googleapis.com/msgsndr/rVTSNhc4CFdNP1rx7dJv/media/661eb93bd03e9181a19690f7.pdf"
      },
      {
        "label": "Company profile",
        "url": "https://www.linkedin.com/company/carolina-hard-money"
      },
      {
        "label": "Commercial collateral profile",
        "url": "https://lendding.com/lender/carolina-capital-management-llc/"
      }
    ]
  },
  {
    "id": "commercial-capital-bidco",
    "name": "Commercial Capital BIDCO",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Company website describes broker protection and commissions of 1–5 points; confirm written compensation on each deal.",
    "fundingEvidence": "Company specifically says it lends its own capital and uses its own internal credit committee. Affiliate Alternative Capital Solutions operates a brokerage.",
    "coverage": "Based in Franklin, TN; confirm property state",
    "multifamily": "Commercial bridge (multifamily listed in lender program profile)",
    "mixedUse": "Mixed-use bridge listed in lender program profile",
    "loanSize": "$250K–$3M bridge page; homepage quotes $500K–$3M+",
    "notes": "First-lien bridge page publishes 65% LTV and 6–12 months with renewal options. Mixed-use and multifamily collateral are documented in industry directory. Ask about current minimum and rate, points, renewals and prepay.",
    "sources": [
      {
        "label": "Official bridge terms",
        "url": "https://commercialcapitalbidco.com/bridge-loans/"
      },
      {
        "label": "Direct capital and broker compensation",
        "url": "https://commercialcapitalbidco.com/"
      },
      {
        "label": "Collateral profile",
        "url": "https://lendding.com/lender/commercial-capital-bidco/"
      }
    ]
  },
  {
    "id": "crosby-capital-usa",
    "name": "Crosby Capital USA",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Direct loan scenario application. Confirm whether broker submissions and compensation are accepted.",
    "fundingEvidence": "Firm describes actual loan origination and private investment operations. Private Lender Link and Elementix provide lending activity evidence.",
    "coverage": "Headquartered in Miami Beach. Website advertises nationwide; directory says core FL and NYC metro.",
    "multifamily": "Multifamily private bridge",
    "mixedUse": "Mixed-use private bridge in directory transaction profile",
    "loanSize": "$200K–$50M advertised",
    "notes": "September 2026 directory reports 2–12 months, up to 60% LTV and 1–3 origination points, with four months minimum interest and rates of 11–14%. Ask for current collateral-specific rate, prepay and broker acceptance.",
    "sources": [
      {
        "label": "Official loan origination and closed examples",
        "url": "https://www.crosbycapitalusa.com/"
      },
      {
        "label": "Loan profile and activity",
        "url": "https://privatelenderlink.com/profile/crosby-capital-usa/"
      },
      {
        "label": "Loan data",
        "url": "https://elementix.com/lenders/crosby-capital-usa"
      }
    ]
  },
  {
    "id": "cross-bridge-capital",
    "name": "Cross Bridge Capital",
    "role": "Direct claim unverified",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Dedicated broker portal states compensation is agreed up front and paid at closing on the settlement statement.",
    "fundingEvidence": "Company markets itself as a Coral Gables direct lender, with an in-house underwriting channel. Independent identification of the funding vehicle remains open.",
    "coverage": "Florida; published commercial overview also mentions Southeast",
    "multifamily": "Commercial and multifamily acquisition and value-add bridge",
    "mixedUse": "Commercial and mixed-use bridge",
    "loanSize": "$1M–$15M",
    "notes": "Published commercial terms are up to 70% LTV, 12–36 months, interest-only options and qualifying nonrecourse. Rate, reserves, points and prepay are deal-specific.",
    "sources": [
      {
        "label": "Commercial/multifamily program",
        "url": "https://www.crossbridgeloans.com/programs/commercial-multifamily"
      },
      {
        "label": "Broker intake",
        "url": "https://crossbridgeloans.com/brokers"
      },
      {
        "label": "Company and direct-lender claim",
        "url": "https://crossbridgeloans.com/"
      }
    ]
  },
  {
    "id": "direct-mortgage-loan-company",
    "name": "Direct Mortgage Loan Company (DMLC)",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Published borrower intake. Broker program and compensation require direct confirmation.",
    "fundingEvidence": "Locally owned private lender describes in-house underwriting, direct originations and its funded loan history.",
    "coverage": "Philadelphia, Southeastern PA and NJ.",
    "multifamily": "Multifamily bridge; exact unit eligibility open",
    "mixedUse": "Mixed-use bridge",
    "loanSize": "Usually up to $3M; advises at least $25K",
    "notes": "Short-term fixed-rate 4–15 months, interest-only or amortizing, typical 75% LTV / 70% LTARV. Minimum origination $3K; no prepay penalty stated. Case-specific credit and liquidity analysis.",
    "sources": [
      {
        "label": "Collateral and bridge FAQ",
        "url": "https://www.dmlc-lending.com/about-us/"
      },
      {
        "label": "Direct lender and region",
        "url": "https://www.dmlc-lending.com/"
      }
    ]
  },
  {
    "id": "equity-cap-lending",
    "name": "Equity Cap Lending",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Official program page accepts loan requests from mortgage brokers, agents and borrowers. Confirm agreement and referral fee.",
    "fundingEvidence": "Company identifies as direct nationwide private nonbank balance-sheet lender.",
    "coverage": "Nationwide subject to state authorization and scenario.",
    "multifamily": "5–100+ units targeted; first-lien bridge",
    "mixedUse": "Bridge, majority residential (51%+ stated)",
    "loanSize": "",
    "notes": "Multifamily program identifies acquisition, rate-term and business-purpose cash-out, with bridge up to one year. Company also offers equity participation credits with distinct criteria. Ask whether any term takeout is available for 5+ and request exact limits.",
    "sources": [
      {
        "label": "Program list, broker intake and capital",
        "url": "https://equitycaplending.com/loan-programs/"
      },
      {
        "label": "Multifamily loan programs",
        "url": "https://equitycaplending.com/multifamily-loan-programs/"
      },
      {
        "label": "Mixed-use application",
        "url": "https://equitycaplending.com/loan-apps-2/"
      }
    ],
    "multifamilyRange": {
      "min": 5
    }
  },
  {
    "id": "express-capital-financing",
    "name": "Express Capital Financing",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Dedicated broker partner program explicitly includes multifamily/mixed-use bridge.",
    "fundingEvidence": "Company states direct nationwide lending with in-house underwriting, funding and draws. Company history describes direct balance sheet origination; funding may later be assigned.",
    "coverage": "Nationwide marketing; confirm state restrictions.",
    "multifamily": "5+ multifamily bridge",
    "mixedUse": "Mixed-use bridge",
    "loanSize": "",
    "notes": "Program advertises up to 75% of acquisition and 100% of renovation costs, with non-credit-sensitive asset-based underwriting and no prepayment penalties. Pricing table unavailable in retrieved page. Ask for current maximum combined leverage, loan size, holdback and broker fee.",
    "sources": [
      {
        "label": "Multifamily and mixed-use bridge",
        "url": "https://expresscapitalfinancing.com/loan-programs/multi-family-and-mixed-use-loans/"
      },
      {
        "label": "Broker partnership",
        "url": "https://expresscapitalfinancing.com/partner-with-us/brokers/"
      },
      {
        "label": "Company history and funding model",
        "url": "https://expresscapitalfinancing.com/about-us/our-story/"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "review": "BBB accreditation and A+ business rating shown as of Nov. 30, 2026. This is a business rating, not borrower feedback.",
    "reviewSources": [
      {
        "label": "BBB business profile",
        "url": "https://www.bbb.org/us/ny/brooklyn/profile/financial-consultants/express-capital-financing-0121-179356"
      }
    ]
  },
  {
    "id": "f2-finance",
    "name": "F2 Finance",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Dedicated mortgage broker program and repeat-funder incentives.",
    "fundingEvidence": "Company discloses own balance-sheet lending via proprietary fund capital and institutional funding partners.",
    "coverage": "15 listed states including CA and WA; check state eligibility on commercial desk.",
    "multifamily": "Apartment buildings 4+ units",
    "mixedUse": "Mixed-use commercial bridge",
    "loanSize": "$300K–$3M+",
    "notes": "1–24 months, LTV up to 70%, no upfront fees; no prepayment penalty but minimum 30 days interest. Multifamily minimum unit value $75K and minimum area 750 sq ft per unit. Ask for commercial coupon and points.",
    "sources": [
      {
        "label": "Commercial bridge and multifamily terms",
        "url": "https://www.f2finance.com/commercial-bridge-loans"
      },
      {
        "label": "Broker program",
        "url": "https://www.f2finance.com/brokers"
      },
      {
        "label": "Capital sources and company",
        "url": "https://www.f2finance.com/about"
      }
    ],
    "multifamilyRange": {
      "min": 5
    }
  },
  {
    "id": "faco-lending",
    "name": "FACo Lending / Finance of America Commercial (Roc360)",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Wholesale / TPO",
    "accessDetails": "Published NMLS broker portal plus separate TPO option. Broker points paid by title at closing; confirm target product eligibility and points.",
    "fundingEvidence": "Finance of America Commercial is a Roc360 company; published lender-originated investor loan programs.",
    "coverage": "Confirm markets: current multifamily page lists primary, secondary and tertiary in one table and select East Coast markets in another.",
    "multifamily": "Residential 5+ multifamily bridge",
    "mixedUse": "",
    "loanSize": "$500K–$5M in one table; $1M–$10M in separate execution",
    "notes": "Published SOFR + 400 bps, interest-only, 12–24 months and up to 80% LTC or 70% stabilized LTV. Two program tables differ in score, per-door value, market and loan sizes; ask for governing matrix. Select East Coast table has 725 FICO, 1.25× exit DSCR and excludes mixed-use; verify product-specific criteria.",
    "sources": [
      {
        "label": "5+ residential multifamily bridge page",
        "url": "https://facolending.com/multifamily-bridge-loan/"
      },
      {
        "label": "Broker program",
        "url": "https://facolending.com/brokers/"
      },
      {
        "label": "Roc360 affiliate announcement",
        "url": "https://facolending.com/get-started/"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "price": "SOFR + 400 bps",
    "priceType": "Published indicative floating bridge rate"
  },
  {
    "id": "fairview-commercial-lending",
    "name": "Fairview Commercial Lending",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Company describes working with mortgage brokers; request referral protection and compensation.",
    "fundingEvidence": "Family-owned firm privately funds, underwrites, holds and services loans in-house.",
    "coverage": "CO, GA, FL; Chicago metro commercial only.",
    "multifamily": "Multifamily hard money",
    "mixedUse": "Mixed-use hard money",
    "loanSize": "$150K–$2M; smaller by exception in CO and GA",
    "notes": "First mortgages up to 50–60% of current value/purchase price. Terms up to 10 years, interest-only or flexible amortization. No upfront fees or external appraisal claimed. Rate by property and leverage; check prepay.",
    "sources": [
      {
        "label": "Direct capital, broker access, collateral and terms",
        "url": "https://www.fairviewlending.com/"
      },
      {
        "label": "Commercial lending FAQ",
        "url": "https://www.fairviewlending.com/hard-money-loan-programs/hard-money-frequently-asked-questions/"
      }
    ]
  },
  {
    "id": "fidelity-funding-corp",
    "name": "Fidelity Funding Corp.",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Public commercial scenario intake. Wholesale and broker fees remain unconfirmed.",
    "fundingEvidence": "California lender markets its own real estate funding since 2006; verify legal capital vehicle and proposed lender.",
    "coverage": "CA.",
    "multifamily": "5+ multifamily commercial bridge",
    "mixedUse": "Mixed-use commercial bridge",
    "loanSize": "$500K–$50M",
    "notes": "Official commercial program publishes up to 75% LTV and one to five-year maturity. Lender can size by stabilized cash flow. Some non-recourse exceptions. Request rate, fees, actual leverage and broker access.",
    "sources": [
      {
        "label": "Commercial real estate program with 5+ and mixed-use",
        "url": "https://fidelityfundingcorp.com/loan-programs/commercial-real-estate-loans/"
      },
      {
        "label": "Commercial lending process",
        "url": "https://fidelityfundingcorp.com/commercial-loans/"
      }
    ],
    "multifamilyRange": {
      "min": 5
    }
  },
  {
    "id": "fixedlending",
    "name": "FixedLending",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Published broker submission page states it works with brokers and funds their borrowers' loans; ask for signed compensation agreement.",
    "fundingEvidence": "March 2026 broker flyer identifies its own capital and in-house decision making.",
    "coverage": "Texas and Oklahoma",
    "multifamily": "Multifamily and small-balance commercial bridge/rehab",
    "mixedUse": "",
    "loanSize": "Deal-specific",
    "notes": "Commercial broker illustration dated 3/21/26 models a $1.3M loan at 12% interest-only, 3 points, 6–12 months, 50–60% of appraised value, no draw fees. Company flyer states no prepayment penalties. Confirm the unit count, minimum, terms and broker fees.",
    "sources": [
      {
        "label": "Broker flyer and example",
        "url": "https://fixedlending.com/wp-content/uploads/2026/03/2026-3-16-Broker-Flyers-TX.pdf"
      },
      {
        "label": "Broker desk",
        "url": "https://fixedlending.com/brokers/"
      },
      {
        "label": "Loan information",
        "url": "https://fixedlending.com/loan-info/"
      }
    ],
    "price": "12% / 3 points",
    "priceType": "March 2026 illustrative commercial term sheet"
  },
  {
    "id": "fk-capital-fund",
    "name": "FK Capital Fund",
    "role": "Lends and places deals",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Broker portal and FAQ publish direct scenario intake, including commercial and BPO options.",
    "fundingEvidence": "Company describes hybrid direct lending and brokerage in its lender material. Obtain the specific lender and noteholder.",
    "coverage": "CA.",
    "multifamily": "Multifamily residential commercial private money",
    "mixedUse": "Mixed-use; verify whole-building configuration",
    "loanSize": "$100K–$6M generally; exceptions considered",
    "notes": "Private commercial bridge, 1st and selective 2nd trust deeds. General program advertises bridge rates from 8.99%, up to 70% LTV with compensating factors above 65%, 1–3 points, up to 36 months; confirm commercial collateral-specific rate, lien and prepay. Lower or higher balances by exception.",
    "sources": [
      {
        "label": "California loan programs",
        "url": "https://fkcapitalfund.com/hard-money-loan-programs/"
      },
      {
        "label": "Broker portal and lending amounts",
        "url": "https://fkcapitalfund.com/brokers/"
      },
      {
        "label": "Company/about mixed-use collateral",
        "url": "https://fkcapitalfund.com/about/"
      },
      {
        "label": "Direct lending and brokerage with multifamily collateral",
        "url": "https://www.fkcapitalfund.com/images/nick_lekas_fk_capital_fund_1_sheet.pdf"
      }
    ]
  },
  {
    "id": "gelt-financial",
    "name": "Gelt Financial",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Published broker FAQ: title company pays broker points at closing, and PAR considered when notes are under 65% LTV.",
    "fundingEvidence": "Company identifies direct portfolio lending, and the FAQ describes in-house servicing and decision-making.",
    "coverage": "38 states; see current program exclusions (AK, AZ, CA, HI, ID, MN, ND, NV, OR, SD, UT, VT)",
    "multifamily": "Multifamily commercial bridge and stabilization",
    "mixedUse": "Mixed-use commercial bridge",
    "loanSize": "From $50K; $250K minimum property value",
    "notes": "Published CRE bridge guideline: 6 months to five years, up to 65% of current value (higher with additional collateral), purpose acquisition/refinance/renovation. Published max and rates open. Confirm points and prepay; non-income verification may be available.",
    "sources": [
      {
        "label": "Lending program",
        "url": "https://geltfinancial.com/lending/"
      },
      {
        "label": "Direct commercial asset types",
        "url": "https://geltfinancial.com/"
      },
      {
        "label": "Broker compensation FAQ",
        "url": "https://geltfinancial.com/faq/"
      },
      {
        "label": "Broker submission",
        "url": "https://geltfinancial.com/hard-money-loans-get-started/"
      }
    ],
    "review": "Birdeye page snapshot displayed 4.8/5 across 96 reviews, with some reports of quick funding; reviews span multiple loan products.",
    "reviewSources": [
      {
        "label": "Birdeye reviews",
        "url": "https://reviews.birdeye.com/gelt-financial-llc-166580949033831"
      },
      {
        "label": "BBB company profile",
        "url": "https://www.bbb.org/us/fl/boca-raton/profile/commercial-loans/gelt-financial-llc-0633-92088039"
      }
    ]
  },
  {
    "id": "hakimian-capital",
    "name": "Hakimian Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Public private bridge request form. Broker agreement and fee protection open.",
    "fundingEvidence": "Company states it is a New York direct private bridge lender.",
    "coverage": "NYC/Tri-State and South FL.",
    "multifamily": "Commercial multifamily bridge",
    "mixedUse": "Mixed-use bridge",
    "loanSize": "$2M–$50M published",
    "notes": "Published focus on complex transactions, refinance or sale exits and sponsor track record. General stated term 6–24 months. Confirm leverage and lien conditions on actual term sheet.",
    "sources": [
      {
        "label": "Direct lending and collateral",
        "url": "https://www.hakimiancapital.com/"
      },
      {
        "label": "Loan request and term",
        "url": "https://www.hakimiancapital.com/loan-request"
      }
    ]
  },
  {
    "id": "hamilton-square-capital",
    "name": "Hamilton Square Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Online direct intake; terms of use contemplate a broker acting as agent. Formal wholesale desk and payout schedule remain open.",
    "fundingEvidence": "Company identifies as a direct NY private lender in main site and publishes own loan criteria.",
    "coverage": "NY-based; confirm lending geography.",
    "multifamily": "5+ multifamily bridge and commercial term",
    "mixedUse": "Mixed-use commercial term",
    "loanSize": "$150K–$2.5M commercial term",
    "notes": "Stabilized commercial property 5–30 years, up to 80% purchase cost / 75% as-is refinance, fixed 15 or 30-year and 5/1 ARM options. Separate FAQ generally specifies residential majority by square footage for mixed-use, and initial-years prepay on term loans.",
    "sources": [
      {
        "label": "Commercial term program",
        "url": "https://www.hamiltonsq.com/commercial-property-term-loans"
      },
      {
        "label": "5+ bridge program",
        "url": "https://www.hamiltonsq.com/bridge-loan-program"
      },
      {
        "label": "Property and prepay FAQ",
        "url": "https://www.hamiltonsq.com/faq"
      },
      {
        "label": "Broker as borrower agent terms",
        "url": "https://www.hamiltonsq.com/terms-of-use-privacy-policy"
      },
      {
        "label": "Direct lender identity",
        "url": "https://www.hamiltonsq.com/"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "fico": "660 commercial term",
    "dscr": "1.15× commercial term",
    "price": "From 6.875%",
    "priceType": "Undated advertised commercial term floor checked Nov 30, 2026"
  },
  {
    "id": "i-fund-cities",
    "name": "i Fund Cities",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Company case studies describe closing referred deals from lender brokers. Confirm current multifamily submission and compensation.",
    "fundingEvidence": "Company advertises private capital lending; trade profile describes balance-sheet origination supported by institutional capital relationships.",
    "coverage": "Nationwide except CA, NY, NV per official multifamily program footer; verify subject state.",
    "multifamily": "5–30-unit bridge; 5–12-unit rental, larger case-by-case",
    "mixedUse": "Mixed-use with 50% residential in program overview",
    "loanSize": "Up to $10M bridge; rental size not published",
    "notes": "Program lists bridge 6–24 months, up to 70% LTV purchase or 90% LTC incl. renovation. Rental 30-year fixed or 5/1, 7/1, 10/1 ARM, up to 65–70% LTV purchase. Displayed rates from 7.25% rental and 10% bridge checked Nov. 30, 2026; no specific quote assumptions.",
    "sources": [
      {
        "label": "Multifamily bridge and rental program",
        "url": "https://ifundcities.com/multifamily-bridge-loans/"
      },
      {
        "label": "Company broker referral closing",
        "url": "https://ifundcities.com/case-studies/611000-fix-flip-loan-lakewood-nj/"
      },
      {
        "label": "Trade profile funding structure",
        "url": "https://privatelenderlink.com/profile/ifundcities/"
      }
    ],
    "multifamilyRange": {
      "min": 5,
      "max": 30
    },
    "price": "From 7.25% rental / 10% bridge",
    "priceType": "Advertised program floors checked Nov. 30, 2026",
    "review": "California DFPI public enforcement index lists a 2025 action with both desist-and-refrain and petition orders. Scope and current regulatory implications require confirmation; this is a regulatory record, not borrower feedback.",
    "reviewSources": [
      {
        "label": "California DFPI action index, Nov. 2025",
        "url": "https://dfpi.ca.gov/enforcement_action/i-fund-cities-llc/"
      }
    ]
  },
  {
    "id": "ifdc-capital-group",
    "name": "IFDC Capital Group",
    "role": "Direct claim unverified",
    "group": "Private capital",
    "access": "Placement / referral",
    "accessDetails": "Publishes commission-based loan broker/referral authorization. Formal TPO rates and funding documents need confirmation.",
    "fundingEvidence": "Company calls itself nationwide nonbank private money lender, and markets broad referral/loan arrangements including SBA. Independent confirmation of capital for this term product is open.",
    "coverage": "Markets nationwide. Confirm subject-state availability.",
    "multifamily": "5–8 residential, 30-year cash-flow program advertised",
    "mixedUse": "Eligible mixed-use in published term program",
    "loanSize": "",
    "notes": "Ask for current program matrix, actual lender of record, compensation and prepayment terms before quoting.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://ifdccapitalgroup.com/residential-investment-property-loan/"
      },
      {
        "label": "Broker-referral program",
        "url": "https://ifdccapitalgroup.com/broker-referrel-partner-program/"
      },
      {
        "label": "Private lending description",
        "url": "https://ifdccapitalgroup.com/no-income-verification-cre-loans/"
      }
    ],
    "multifamilyRange": {
      "min": 5,
      "max": 8
    }
  },
  {
    "id": "inca-capital",
    "name": "INCA Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Direct intake and contact available; current outside broker program and compensation unknown.",
    "fundingEvidence": "Official company site describes own investor capital and funded transactions. Industry trade profile confirms acquisition of Scottsdale Private Lending.",
    "coverage": "AZ, CA, CO, NV, UT.",
    "multifamily": "Multifamily private bridge",
    "mixedUse": "Mixed-use private bridge",
    "loanSize": "$500K–$25M",
    "notes": "Company advertises 8.99% starting rate and up to 75% LTV as observed Nov 30, 2026. Individual property, location and sponsorship determine terms. Check unit eligibility, broker process and funding vehicle.",
    "sources": [
      {
        "label": "Official lender collateral, pricing and capital",
        "url": "https://incacapital.com/"
      },
      {
        "label": "Own investor capital and terms",
        "url": "https://incacapital.com/company-hard-money-info/"
      },
      {
        "label": "Industry acquisition report",
        "url": "https://aaplonline.com/articles/news/inca-capital-acquires-scottsdale-private-lending/"
      }
    ],
    "price": "From 8.99%",
    "priceType": "Advertised real estate starting rate; Nov 30, 2026"
  },
  {
    "id": "instalend",
    "name": "InstaLend",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Direct intake and public materials address borrowers or brokers. No dedicated wholesale or fee schedule located; confirm broker submission.",
    "fundingEvidence": "Company markets its own asset-based loans. Public mortgage-record aggregator Elementix identifies InstaLend as lender with recent originations.",
    "coverage": "46 states; verify property state.",
    "multifamily": "5+ residential units, permanent and bridge",
    "mixedUse": "Majority-residential mixed-use",
    "loanSize": "$500K–$10M+ term and bridge",
    "notes": "Term loan prefers 85% occupancy, uses NOI and asset value with no personal W-2 or tax return qualification, minimum 1.20–1.25x DSCR. No upfront application fee advertised. Term structure and pricing customized; ask for actual amortization and prepay.",
    "sources": [
      {
        "label": "Multifamily term program",
        "url": "https://www.instalend.com/lending-products/multi-family-term-loans"
      },
      {
        "label": "Bridge collateral and eligibility",
        "url": "https://www.instalend.com/blog/how-multifamily-bridge-loans-fund-value-add-properties"
      },
      {
        "label": "Public broker-facing geography page",
        "url": "https://www.instalend.com/resources/where-we-lend/arizona"
      },
      {
        "label": "Recorded lender originations",
        "url": "https://elementix.com/lenders/instalend"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "dscr": "1.20–1.25× term",
    "review": "Birdeye displayed a 4.8/5 average from 264 syndicated Google reviews in the retrieved snapshot, including positive remarks about responsiveness, speed and communication. BBB showed zero customer reviews. Product-specific feedback unverified.",
    "reviewSources": [
      {
        "label": "Syndicated Google reviews",
        "url": "https://reviews.birdeye.com/instalend-168008045537511"
      },
      {
        "label": "BBB customer reviews",
        "url": "https://www.bbb.org/us/ny/new-york/profile/crowdfunding/instalend-0121-87136820/customer-reviews"
      }
    ]
  },
  {
    "id": "jdi-realty",
    "name": "JDI Realty",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Official debt investments page accepts broker-originated opportunities. Trade profile describes broker protection.",
    "fundingEvidence": "Trade profile describes proprietary open-ended capital fund originating loans, not a placement model. Official history describes debt investments since 1992.",
    "coverage": "Nationwide urban/suburban and infill markets; rural excluded.",
    "multifamily": "Multifamily among CRE assets in trade profile",
    "mixedUse": "",
    "loanSize": "$2.5M minimum stated by originator; up to $30M listed",
    "notes": "Trade profile updated Oct. 6, 2026 advertises 3–24 months, 65% purchase/refi LTV, sponsor credit review, 11–14% interest and 2–4% origination as indications. At least three-month minimum interest depending on deal. No heavy rehab or ground-up. Exact multifamily unit count and eligibility need confirmation.",
    "sources": [
      {
        "label": "Direct commercial bridge and broker route",
        "url": "https://www.jdirealty.com/debt-investments"
      },
      {
        "label": "Lender and illustrative pricing profile",
        "url": "https://privatelenderlink.com/profile/jdi-realty/"
      }
    ],
    "price": "11%–14%",
    "priceType": "Trade-directory indication, Oct. 6, 2026"
  },
  {
    "id": "lake-michigan-capital",
    "name": "Lake Michigan Capital",
    "role": "Direct claim unverified",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Contact form accepts broker partners; company says it protects client relationships.",
    "fundingEvidence": "Company presents private non-agency lending with direct underwriter access. Independent evidence of balance-sheet funding remains open.",
    "coverage": "MI, IN, OH, FL core footprint",
    "multifamily": "Value-add multifamily custom bridge",
    "mixedUse": "Custom mixed-use and small commercial",
    "loanSize": "Case-by-case",
    "notes": "Custom program offers bridge, repositioning, buyouts and construction, sized to property and exit. Long-term published DSCR guidelines identify 1–4 units, so larger stabilized loans require separate confirmation. Published licensing exclusions include NY, CA and several other states.",
    "sources": [
      {
        "label": "Custom financing",
        "url": "https://lakemichcap.com/programs/custom-financing"
      },
      {
        "label": "Broker contact",
        "url": "https://lakemichcap.com/contact"
      },
      {
        "label": "Company",
        "url": "https://lakemichcap.com/about"
      }
    ]
  },
  {
    "id": "lancewood-capital",
    "name": "Lancewood Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Company originations contact; public wholesale agreement and broker fees remain open.",
    "fundingEvidence": "Explicitly identifies family-office capital as source for its direct commercial first-lien bridge originations.",
    "coverage": "Larger markets primarily NY, FL, TX and CA; other major markets considered.",
    "multifamily": "Multifamily commercial first-lien bridge",
    "mixedUse": "Mixed-use commercial first-lien bridge",
    "loanSize": "Typical $3M–$50M; historical $1.95M six-unit case",
    "notes": "Published up to 65% LTV/LTC, 6–60 months, flexible prepay, origination fees from 0%. Company reports $1.95M direct loan on six-unit Williamsburg building. Separate lender finance program is distinct from its originations.",
    "sources": [
      {
        "label": "Family office originations and terms",
        "url": "https://www.lancewoodcapital.com/Originations"
      },
      {
        "label": "Company-funded transaction history",
        "url": "https://www.lancewoodcapital.com/Transactions"
      }
    ],
    "price": "From 8.5%",
    "priceType": "Undated advertised family-office bridge floor checked Nov 30, 2026"
  },
  {
    "id": "layla-capital",
    "name": "Layla Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Fund II announcement describes broker network. Company closing announcement names a broker of record.",
    "fundingEvidence": "Own Fund II LP provides first mortgage bridge financing, with published lending criteria.",
    "coverage": "East Coast and select primary/secondary markets nationwide.",
    "multifamily": "Multifamily bridge",
    "mixedUse": "Mixed-use bridge",
    "loanSize": "$1M–$15M",
    "notes": "Up to 65% LTV and 75% LTC; terms up to 36 months including extensions. Starting 1.5% origination, flexible minimum yield typically half initial term, available nonrecourse carveouts.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://www.laylacapital.com/lending-criteria"
      },
      {
        "label": "Fund II and broker network",
        "url": "https://www.laylacapital.com/post/layla-capital-completes-initial-closing-of-its-second-fund"
      },
      {
        "label": "Documented broker involvement",
        "url": "https://www.laylacapital.com/post/layla-capital-closes-bridge-loan-for-hamptons-property"
      }
    ],
    "price": "From 10%",
    "priceType": "Advertised fixed bridge starting rate"
  },
  {
    "id": "lend-private-money",
    "name": "Lend Private Money",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Published signed broker agreement, intake through a dedicated loan officer.",
    "fundingEvidence": "Company describes direct lending and in-house underwriting on the broker page.",
    "coverage": "Advertises nationwide lending. Confirm state and licensing.",
    "multifamily": "5–8 residential, 30-year cash-flow term; separate 5+ bridge",
    "mixedUse": "Residential floor area must exceed commercial rental area",
    "loanSize": "$250K–$3M term",
    "notes": "Up to 75% purchase, rate-term or cash-out. Published term guidance leaves rate open. Obtain the current coverage ratio, pricing tier, fees, and prepayment schedule.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://lendprivatemoney.com/loans/multifamily-term/"
      },
      {
        "label": "Broker partner agreement",
        "url": "https://lendprivatemoney.com/partner/brokers/"
      },
      {
        "label": "Multifamily bridge",
        "url": "https://lendprivatemoney.com/loans/multi-family-bridge/"
      }
    ],
    "multifamilyRange": {
      "min": 5,
      "max": 8
    }
  },
  {
    "id": "lendbridge-capital",
    "name": "LendBridge Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Public loan intake. Broker compensation policy and formal agreement open.",
    "fundingEvidence": "Commercial bridge page, family-office/private fund profile and income fund description provide lending evidence.",
    "coverage": "DC, MD, VA, NC, SC, GA, TN, FL and TX focus. Excludes LA, CA and Northeast in official matrix.",
    "multifamily": "Selective stabilized or lightly transitional multifamily",
    "mixedUse": "Mixed-use referenced on bridge page",
    "loanSize": "$1M–$20M",
    "notes": "12–36 months IO. Up to 65–70% LTV, 10–13% and 2–3 points; nonrecourse options. Multifamily sized to agency takeout requirements. Confirm eligibility for mixed-use and broker fee.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://www.lendbridgecapital.com/commercial-bridge"
      },
      {
        "label": "Income fund structure",
        "url": "https://www.lendbridgecapital.com/invest"
      },
      {
        "label": "Independent directory profile",
        "url": "https://privatelenderlink.com/profile/lendbridge-capital/"
      }
    ],
    "price": "10%–13%",
    "priceType": "Published bridge rate range"
  },
  {
    "id": "liberty-sbf",
    "name": "LibertySBF",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Publishes broker referral page. Fee commitment there specifically covers SBA and conventional loans. Verify bridge compensation.",
    "fundingEvidence": "Credit fund describes its integrated origination, underwriting and servicing, and broker page identifies balance-sheet origination.",
    "coverage": "Nationwide commercial desk.",
    "multifamily": "Multifamily acquisition/refinance bridge",
    "mixedUse": "",
    "loanSize": "$2M–$10M bridge lane; $5M–$15M nonrecourse floater",
    "notes": "Property page identifies multifamily. Bridge program publishes 75% LTC/stabilized LTV on one lane. Permanent or mixed-use availability needs program confirmation.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://libertysbf.com/industry/multifamily/"
      },
      {
        "label": "Bridge parameters",
        "url": "https://libertysbf.com/loans/bridge/"
      },
      {
        "label": "Broker program",
        "url": "https://libertysbf.com/broker/"
      },
      {
        "label": "Credit funds",
        "url": "https://libertysbf.com/creditfunds/"
      }
    ]
  },
  {
    "id": "lnb-commercial-capital",
    "name": "LNB Commercial Capital",
    "role": "Lends and places deals",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Publishes a broker application packet required before the first closing.",
    "fundingEvidence": "Describes its boutique lending desk and its advisory relationships with opportunity funds and other external capital sources. Confirm noteholder for each execution.",
    "coverage": "Moorestown, NJ; eligible state list open.",
    "multifamily": "Small-balance commercial term / large balance",
    "mixedUse": "Small-balance commercial term",
    "loanSize": "$50K–$5M small-balance",
    "notes": "Small-balance program advertises full, limited or stated income, up to 80% LTV, FICO above 500, 20/25/30-year amortization and fixed or hybrid adjustable terms. Page appears undated and its separate bridge table references legacy LIBOR; request an active term sheet.",
    "sources": [
      {
        "label": "Multifamily/mixed-use small-balance terms",
        "url": "https://www.lnbcommercialcapital.com/loan-programs"
      },
      {
        "label": "Broker packet",
        "url": "https://www.lnbcommercialcapital.com/submissions"
      },
      {
        "label": "Funding role",
        "url": "https://www.lnbcommercialcapital.com/about"
      }
    ]
  },
  {
    "id": "m-and-m-private-lending",
    "name": "M&M Private Lending Group / MME Capital",
    "role": "Lends and places deals",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "2025 broker package includes application, broker protection and negotiated fee-sharing arrangements.",
    "fundingEvidence": "Broker package identifies a direct asset-based lender. Company private-loans page also describes arranging loans with private investors and funding partners. Confirm funding entity on the term sheet.",
    "coverage": "FL, NY, CO, TX, MA, GA per 2025 package",
    "multifamily": "Multifamily asset-based private lending",
    "mixedUse": "Mixed-use private money",
    "loanSize": "$90K–$5M+ in 2025 broker package",
    "notes": "2025 package publishes 12–36 month terms, rates from 11.99%, negotiable points and up to 60% LTV on purchase/refinance. A separate matrix has up to 48 months and 60–65% purchase/refi leverage. Obtain current matrix and closing entity.",
    "sources": [
      {
        "label": "2025 broker registration and guidelines",
        "url": "https://mmprivatelending.com/wp-content/uploads/2025/01/MandMBrokerProgram2025.pdf"
      },
      {
        "label": "Private money and lender role",
        "url": "https://mmprivatelending.com/private-loans-2/"
      }
    ],
    "price": "From 11.99%",
    "priceType": "2025 historical broker package",
    "review": "Birdeye captured a 4.7/5 rating across 90 reviews; some reviewers praise the team and repeat relationships. BBB profile also describes arranging private loans.",
    "reviewSources": [
      {
        "label": "Birdeye review snapshot",
        "url": "https://reviews.birdeye.com/m-m-private-lending-157319908729452"
      },
      {
        "label": "BBB profile",
        "url": "https://www.bbb.org/us/fl/fort-lauderdale/profile/loans/m-m-private-lending-group-llc-0633-90402899"
      }
    ]
  },
  {
    "id": "national-private-lending-chicago",
    "name": "National Private Lending (Chicago)",
    "role": "Direct claim unverified",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Company provides a partner signup and broker portal.",
    "fundingEvidence": "Company markets direct private money financing. License disclaimer says loans may be made or arranged. Ask who makes/funds stabilized and bridge loans.",
    "coverage": "Nationwide marketing; lender headquartered in Chicago",
    "multifamily": "5–20 unit bridge; separate 5+ multifamily stabilized term",
    "mixedUse": "Mixed-use eligible under multifamily and bridge programs",
    "loanSize": "$50K–$3M bridge; $500K–$5M multifamily stabilized",
    "notes": "Bridge term 12 months plus extensions. Multifamily lane publishes 12–24 month bridge/renovation and 30-year stabilized loans, generally up to 70% stabilized value. Portfolio 30-year program lists 5–8 units. Confirm exact DSCR, term, mixed-use restrictions and lender identity.",
    "sources": [
      {
        "label": "Published collateral and terms",
        "url": "https://www.nationalprivatelending.com/products"
      },
      {
        "label": "Broker partner program",
        "url": "https://www.nationalprivatelending.com/become-a-partner"
      },
      {
        "label": "Direct finance and license disclosure",
        "url": "https://www.nationalprivatelending.com/"
      }
    ],
    "multifamilyRange": {
      "min": 5,
      "max": 20
    }
  },
  {
    "id": "north-shore-private-lending",
    "name": "North Shore Private Lending",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "FAQ specifically asks mortgage brokers to call regarding referral or finder compensation.",
    "fundingEvidence": "Principal handles decisions directly; company describes its own private real estate financing program. Noteholder remains a deal-specific check.",
    "coverage": "Greater Boston / Essex, Middlesex, Suffolk, Norfolk and Rockingham County NH; MA/NH exceptions.",
    "multifamily": "Multifamily purchases and refinance",
    "mixedUse": "Mixed-use private lending",
    "loanSize": "",
    "notes": "Standard website example 12% interest plus two origination points and up to 80% project cost. Generally no credit check or third-party appraisal, with in-house valuation. Ask max size, fees and term.",
    "sources": [
      {
        "label": "Eligible collateral, typical terms, and broker fees",
        "url": "https://www.northshoreprivatelending.com/faqs"
      },
      {
        "label": "Company and principal",
        "url": "https://www.northshoreprivatelending.com/about-us"
      }
    ],
    "price": "12%",
    "priceType": "Undated typical advertised hard-money rate checked Nov 30, 2026"
  },
  {
    "id": "northwest-private-lending",
    "name": "Northwest Private Lending",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Direct application and contact route published. Broker compensation and third-party submission access require confirmation.",
    "fundingEvidence": "Commercial page states it uses its own money and in-house decisions. AAPL member listing corroborates lender identity.",
    "coverage": "OR, ID and WA.",
    "multifamily": "",
    "mixedUse": "Mixed-use commercial collateral",
    "loanSize": "$50K–$2M",
    "notes": "Advertised commercial rate 12% (1% monthly interest), 3 origination points or $2,500 minimum, $650 non-owner-occupied documentation fee, generally two years and interest-only. No prepay or extensions fee on performing loans. See funded retail/office mixed-use example. Confirm residential component eligibility.",
    "sources": [
      {
        "label": "Commercial / industrial including mixed-use",
        "url": "https://nwprivatelending.com/hard-money-loans-we-offer/commercial-industrial-loans/"
      },
      {
        "label": "AAPL directory",
        "url": "https://aaplonline.com/member-directory/9016/"
      },
      {
        "label": "Lending area",
        "url": "https://nwprivatelending.com/faqs/where-does-nwpl-operate-and-make-loans/"
      }
    ],
    "price": "12% / 3 points",
    "priceType": "Published commercial example; Nov 30, 2026"
  },
  {
    "id": "onyx-capital-lending",
    "name": "Onyx Capital Lending",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Publishes broker partnership and separately paid referral program. Referral page explicitly accepts both collateral types; confirm wholesale terms.",
    "fundingEvidence": "Company advertises direct funding and servicing in-house.",
    "coverage": "48 states advertised; verify state exclusions.",
    "multifamily": "5+ units DSCR, bridge and value-add",
    "mixedUse": "Mixed-use bridge",
    "loanSize": "$500K–$20M+ multifamily; $150K–$15M+ general bridge",
    "notes": "Multifamily term options 5, 10, 25 or 30 years and up to 75% LTV. Bridge 6–24 months, up to 75% current value or 85% value-add cost. Ask about mixed-use permanent eligibility, fees, point schedule and prepayment.",
    "sources": [
      {
        "label": "5+ multifamily program",
        "url": "https://onyxcapitallending.com/multifamily-loan"
      },
      {
        "label": "Mixed-use and multifamily bridge",
        "url": "https://onyxcapitallending.com/bridge-loan"
      },
      {
        "label": "Broker referral collateral and payout",
        "url": "https://onyxcapitallending.com/referral-partners/"
      },
      {
        "label": "Broker partner route",
        "url": "https://onyxcapitallending.com/broker-partners"
      },
      {
        "label": "Direct lender disclosure",
        "url": "https://onyxcapitallending.com/about-us/"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "dscr": "1.20× multifamily"
  },
  {
    "id": "passy-capital",
    "name": "Passy Capital",
    "role": "Lends and places deals",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Dedicated broker channel, written compensation negotiated upfront, with co-broker and white-label options.",
    "fundingEvidence": "Company identifies which residential files are funded in-house and which larger/commercial files are placed through partners.",
    "coverage": "Most US states. Published core program excludes NV, ND, SD, VT.",
    "multifamily": "5–9 units in direct residential bridge box; 10+ placed",
    "mixedUse": "Placed through capital partner network",
    "loanSize": "$500K–$5M direct residential",
    "notes": "12-month IO bridge, up to 80% LTV depending on deal, no prepayment charge. October 2026 indicative bridge pricing 8–12% and 1–2% fee. Long-term DSCR loan is outside its own credit box. Request placement funder and fee split on mixed-use.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://passycapital.com/what-we-fund"
      },
      {
        "label": "Broker channel and funding distinction",
        "url": "https://www.passycapital.com/lenders"
      }
    ],
    "multifamilyRange": {
      "min": 5,
      "max": 9
    },
    "price": "8%–12%",
    "priceType": "Oct. 2026 indicative bridge range"
  },
  {
    "id": "pb-financial-group",
    "name": "PB Financial Group Corp.",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Wholesale / TPO",
    "accessDetails": "Dedicated wholesale broker desk and downloadable broker approval package on mixed-use page.",
    "fundingEvidence": "Official California lender page describes direct asset-based funding and company reports funded loans over many years.",
    "coverage": "CA.",
    "multifamily": "Multifamily and small commercial hard money",
    "mixedUse": "Mixed-use commercial loans",
    "loanSize": "",
    "notes": "Mixed-use page states up to 50–65% LTV with no-income-verification and LLC vesting options. Confirm apartment unit counts and current program limits, origination and investor prepayment provisions.",
    "sources": [
      {
        "label": "Mixed-use wholesale broker program",
        "url": "https://www.calhardmoney.com/wholesale-brokers/mixed-use-commercial-hard-money-loans.php"
      },
      {
        "label": "Broker relationships",
        "url": "https://www.calhardmoney.com/wholesale-brokers.php"
      },
      {
        "label": "Investment property including multifamily",
        "url": "https://www.calhardmoney.com/borrowers/investment-property-loans.php"
      },
      {
        "label": "Direct funding statement",
        "url": "https://www.calhardmoney.com/borrowers.php"
      }
    ]
  },
  {
    "id": "pensam-capital",
    "name": "Pensam Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Commercial intermediaries arrange transactions, including JLL-arranged preferred equity; prior Pensam publication addressed broker soft quotes. Confirm compensation for senior debt submissions.",
    "fundingEvidence": "Official private direct lender providing whole loans and mezzanine plus preferred equity. Published 760-unit bridge and JLL deal establish funding role.",
    "coverage": "Nationwide multifamily targets.",
    "multifamily": "Institutional-scale apartments, value-add and stabilized debt",
    "mixedUse": "",
    "loanSize": "$4M–$100M+ funding presentation",
    "notes": "Published 2025-linked presentation describes whole-loan fixed and floating structures, up to 85% LTV, no minimum initial DSCR, future capital budget advances, generally freely prepayable subject to minimum interest. Historic presentation needs current term sheet. Larger debt and preferred equity products have distinct requirements.",
    "sources": [
      {
        "label": "Direct multifamily lending desk",
        "url": "https://pensamcapital.com/debt/"
      },
      {
        "label": "Published funding presentation",
        "url": "https://pensamcapital.com/wp-content/uploads/2025/01/Innovative-Capital-Solutions-For-Multifamily-Real-Estate-Q4.pdf"
      },
      {
        "label": "Independent brokered funding report",
        "url": "https://www.jll.com/en-us/newsroom/recapitalization-arranged-for-miami-multihousing-community"
      }
    ]
  },
  {
    "id": "precision-capital",
    "name": "Precision Capital (PacWest Funding)",
    "role": "Lends and places deals",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Mortgage broker participation and referring partner options published. Ask which partner route and compensation apply.",
    "fundingEvidence": "Company offers private financing and investor participation through a fund managed by PacWest Funding, Inc. dba Precision Capital. Determine fund versus investor noteholder on each deal.",
    "coverage": "OR, WA and TX.",
    "multifamily": "Apartment building private loan",
    "mixedUse": "Mixed-use private loan",
    "loanSize": "",
    "notes": "Most business-purpose terms are one or two years; typically no prepay. Pricing by property, structure and borrower. Request balance ranges, LTV and compensation.",
    "sources": [
      {
        "label": "Fast and easy financing eligibility/terms",
        "url": "https://www.precisioncapital.net/private-money-loans/fast-easy-loans"
      },
      {
        "label": "Mortgage broker partner page",
        "url": "https://www.precisioncapital.net/private-money-loans/mortgage-brokers"
      },
      {
        "label": "Private accredited fund and investment structures",
        "url": "https://www.precisioncapital.net/investments/investment-models"
      }
    ]
  },
  {
    "id": "private-capital-northwest",
    "name": "Private Capital Northwest",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Dedicated brokers page welcomes third-party requests; rates and fees quoted case-by-case.",
    "fundingEvidence": "Official page identifies it as a direct private lender, with a disclosure that it is not licensed as mortgage broker.",
    "coverage": "WA, OR and ID. Oregon excludes 1–4 residential investment property at lender desk.",
    "multifamily": "Multifamily commercial projects; inquire unit thresholds",
    "mixedUse": "",
    "loanSize": "$100K–$10M+ general lending range",
    "notes": "General programs advertise up to 75% LTV, 1–5 years and interest-only. Broker page reports prepayment penalties rare. Confirm eligible stabilized multifamily, actual term, rate and mixed-use allocation.",
    "sources": [
      {
        "label": "Commercial collateral including multifamily",
        "url": "https://privatecapitalnw.com/commercial-real-estate-loans/"
      },
      {
        "label": "Loans and general parameters",
        "url": "https://privatecapitalnw.com/loan-programs/"
      },
      {
        "label": "Direct capital and broker submissions",
        "url": "https://privatecapitalnw.com/brokers/"
      }
    ]
  },
  {
    "id": "private-money-utah",
    "name": "Private Money Utah (Wolf Creek Mortgage)",
    "role": "Lends and places deals",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Lender's broker partnership guidance discusses referral fees. Request actual compensation and commercial broker submissions.",
    "fundingEvidence": "Official commercial program describes direct private lending. Company discloses brokerage license; confirm funder under the named commercial execution.",
    "coverage": "UT and Mountain West; confirm geographic restrictions with desk.",
    "multifamily": "5+ unit commercial bridge",
    "mixedUse": "Mixed-use commercial bridge",
    "loanSize": "$500K–$5M+",
    "notes": "Up to 75% LTV, no minimum FICO, no prepay, and no processing/application fees claimed. Collateral and exit-driven. Obtain loan term and rate.",
    "sources": [
      {
        "label": "5+ and mixed-use commercial product",
        "url": "https://privatemoneyutah.com/loan-programs/commercial-bridge-loans/"
      },
      {
        "label": "Utah broker partnership guidance",
        "url": "https://privatemoneyutah.com/blog/utah-mortgage-brokers-hard-money-2025/"
      },
      {
        "label": "Company and licensing",
        "url": "https://privatemoneyutah.com/about/"
      }
    ],
    "multifamilyRange": {
      "min": 5
    }
  },
  {
    "id": "private-mortgage-financing-partners",
    "name": "Private Mortgage Financing Partners (PMF)",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Broker program and company-reported funded examples with stated commissions; ask case-specific terms and broker protection.",
    "fundingEvidence": "Company says it directly originates and structures loans owned by separate Texas series LLCs; loans presented to pre-approved private investors, so verify funding series.",
    "coverage": "Nationwide; higher minimum in judicial foreclosure states",
    "multifamily": "Commercial multifamily hard money; company shows Iowa apartment deal",
    "mixedUse": "Mixed-use commercial bridge (industry collateral profile)",
    "loanSize": "$400K–$5M; $800K minimum in judicial foreclosure states",
    "notes": "Current site describes 1–5 year maturity, interest-only or 25-year amortization, up to 65% LTV, 0–2% prepayment, 13% rate and 3–4 points. Site shows historic Iowa apartment loan $355K and $14.2K broker fee; current minimum is higher.",
    "sources": [
      {
        "label": "Program, funding and broker commissions",
        "url": "https://pmfpartners.com/"
      },
      {
        "label": "Funding role and terms",
        "url": "https://pmfpartners.com/terms/"
      },
      {
        "label": "Commercial collateral profile",
        "url": "https://privatelenderlink.com/profile/private-mortgage-financing-partners/"
      }
    ],
    "price": "From 13% / 3–4 points",
    "priceType": "Published loan indications"
  },
  {
    "id": "prospera-investments",
    "name": "Prospera Investments",
    "role": "Lends and places deals",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Broker-facing program page explicitly welcomes broker fees.",
    "fundingEvidence": "Private lending site markets its own bridge financing and describes institutional relationships for permanent/agency programs.",
    "coverage": "Confirm eligible market and partner capital source.",
    "multifamily": "5+ multifamily bridge",
    "mixedUse": "Mixed-use and commercial bridge",
    "loanSize": "$500K–$10M standard multifamily bridge; commercial bridge $1.5M–$20M",
    "notes": "Multifamily bridge typically under 24 months, from 8.31%; broader commercial bridge from 8.99%. Separate broker campaign markets terms from $150K and bridge/permanent options. Request current collateral-specific minimum and whether funding is in-house.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://prospera.fund/products/"
      },
      {
        "label": "Broker-fee-friendly offerings",
        "url": "https://prospera.fund/cpc-deals/"
      },
      {
        "label": "Private lending platform",
        "url": "https://prospera.fund/lending/"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "price": "From 8.31%",
    "priceType": "Advertised multifamily bridge"
  },
  {
    "id": "regina-capital",
    "name": "Regina Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Dedicated broker page explicitly shows broker protection and payment as separate closing item.",
    "fundingEvidence": "Company identifies as a direct private equity lender with funds provided to borrowers.",
    "coverage": "CT, MA, NJ, NY.",
    "multifamily": "Direct hard money multifamily",
    "mixedUse": "Mixed-use funded cases",
    "loanSize": "$300K–$5M",
    "notes": "Published 1–3 years interest-only, up to 70% LTV, 2–5% funding fee, collateral-focused underwriting. Owner-occupied homes excluded. Website includes $3.5M first construction loan on nine-unit Brooklyn mixed-use.",
    "sources": [
      {
        "label": "Hard money loan criteria",
        "url": "https://reginacapital.net/services/"
      },
      {
        "label": "Broker payout and role",
        "url": "https://reginacapital.net/brokers/"
      },
      {
        "label": "Funded collateral examples",
        "url": "https://reginacapital.net/"
      }
    ],
    "price": "10–15%",
    "priceType": "Undated advertised hard-money range checked Nov 30, 2026"
  },
  {
    "id": "reprop-financial",
    "name": "ReProp Financial",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Wholesale / TPO",
    "accessDetails": "Posted special commercial program is marked wholesale-only; bank and broker partnerships advertised.",
    "fundingEvidence": "Company explicitly states it funds directly. ReProp Investments, Inc. is underlying company.",
    "coverage": "Best for Best program targets select California coastal markets. Other loans available in CA, WA, OR, AZ, NV and surrounding states.",
    "multifamily": "Multifamily commercial bridge",
    "mixedUse": "Mixed-use apartment buildings; commercial bridge",
    "loanSize": "$250K–$3.5M special program",
    "notes": "Two-year step loan special for Class A property up to 50% LTV, first liens. Body of program shows 8.99% yr 1 and 9.99% yr 2; heading says 8.89%. Nine months minimum interest; appraisal for balances above $250K. Confirm discrepancy and current terms.",
    "sources": [
      {
        "label": "Wholesale commercial rate and collateral matrix",
        "url": "https://www.repropfinancial.com/best-for-best/"
      },
      {
        "label": "Eligible commercial properties",
        "url": "https://www.repropfinancial.com/commercial-loans/"
      },
      {
        "label": "Direct funder statement",
        "url": "https://www.repropfinancial.com/about-reprop-financial/"
      },
      {
        "label": "Broker partnerships and footprint",
        "url": "https://www.repropfinancial.com/lending-map/"
      }
    ],
    "price": "8.99% yr 1 / 9.99% yr 2",
    "priceType": "Published low-leverage bridge step rate; headline conflict, Nov 30, 2026"
  },
  {
    "id": "revitalending",
    "name": "RevitaLending",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Direct application. Current public broker and compensation route open.",
    "fundingEvidence": "Current bridge page says every loan is funded internally with the company's private capital.",
    "coverage": "DC, MD and VA; exclusions include Baltimore City on Maryland page.",
    "multifamily": "Small multifamily bridge; verify unit count",
    "mixedUse": "Mixed-use commercial bridge",
    "loanSize": "$50K–$2M bridge",
    "notes": "6–12 months; purchase up to 80% cost, cash-out up to 60–65% LTV, interest-only. No minimum FICO, no tax returns, no appraisal as published. No prepay penalty with three-month minimum interest; points quoted. Confirm takeout 5+ eligibility.",
    "sources": [
      {
        "label": "Commercial and mixed-use bridge program",
        "url": "https://www.revitalending.com/bridge-loans.html"
      },
      {
        "label": "Direct lender funding",
        "url": "https://www.revitalending.com/"
      },
      {
        "label": "Maryland area exclusions",
        "url": "https://www.revitalending.com/states/maryland/"
      }
    ],
    "price": "10.49–12.99%",
    "priceType": "Undated advertised bridge range checked Nov 30, 2026"
  },
  {
    "id": "sherpa-capital-group",
    "name": "Sherpa Capital Group",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Trade-reported mixed-use closing explicitly reports broker commission.",
    "fundingEvidence": "Company describes principal-led credit and its proprietary private fund. Published funded-deal history supports direct origination.",
    "coverage": "Select markets nationwide, including NY and IL examples.",
    "multifamily": "Multifamily bridge",
    "mixedUse": "Mixed-use bridge",
    "loanSize": "$500K–$10M typical",
    "notes": "6–24 month bridge, leverage based on sponsor and exit; published 9–13% indicative. July 2024 lender-reported Buffalo mixed-use refi was $2.2M, 12 months IO, 15%, three lender points and $33K broker commission (1.5% of loan). Actual quote and prepay remain open.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://sherpacapitalgroup.com/loan-parameters"
      },
      {
        "label": "Company fund and underwriting",
        "url": "https://sherpacapitalgroup.com/the-team/"
      },
      {
        "label": "Reported Buffalo mixed-use closing and fees",
        "url": "https://privatelenderlink.com/transaction/213101/"
      }
    ],
    "price": "9%–13%",
    "priceType": "Advertised bridge range; separate documented deal"
  },
  {
    "id": "so-cal-capital",
    "name": "SO-CAL Capital",
    "role": "Lends and places deals",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Commercial desk publishes mortgage broker relationship program across Western states.",
    "fundingEvidence": "Company says private capital and in-house principals fund loans; disclosures permit making or arranging loans with investment vehicles or trust deed investors. Verify funding entity.",
    "coverage": "CA focus; broker partnerships in CA, OR, WA, AZ, NV, CO, ID, UT, MT and WY plus others.",
    "multifamily": "5+ units",
    "mixedUse": "Retail and mixed-use commercial property",
    "loanSize": "$100K–$10M",
    "notes": "Short-term fixed-rate bridge, up to 70% LTV. No published minimum FICO or prepayment penalty. Coupon and points determined case by case. Ask for actual fund/vehicle and state-based terms.",
    "sources": [
      {
        "label": "Official commercial terms, broker access and direct-capital description",
        "url": "https://www.so-calcapital.com/commercial-loans"
      },
      {
        "label": "Investment and legal disclosures",
        "url": "https://www.so-calcapital.com/disclosures"
      }
    ],
    "multifamilyRange": {
      "min": 5
    }
  },
  {
    "id": "spreo-capital",
    "name": "Spreo Capital Partners",
    "role": "Lends and places deals",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Dedicated private lender broker partnership and broker protection.",
    "fundingEvidence": "Spreo Capital Manager/Advisors and affiliated brokerage disclose making or arranging loans. Confirm own fund versus third-party funding.",
    "coverage": "CA for multifamily and commercial program.",
    "multifamily": "5+ residential units",
    "mixedUse": "Mixed-use small balance commercial",
    "loanSize": "From $500K",
    "notes": "California commercial program 6–24 months, up to 80% LTC, starting rate 9.00% and starting origination 1.00% as observed Nov 30, 2026. Recourse and nonrecourse available. Obtain property-specific leverage, points and minimum interest.",
    "sources": [
      {
        "label": "Multifamily and mixed-use loan parameters",
        "url": "https://www.spreocapitalpartners.com/loan-programs/"
      },
      {
        "label": "Broker partnership",
        "url": "https://www.spreocapitalpartners.com/brokers/"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "price": "From 9.00%",
    "priceType": "Published multifamily commercial bridge floor; Nov 30, 2026"
  },
  {
    "id": "stratton-equities",
    "name": "Stratton Equities",
    "role": "Direct claim unverified",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Company publishes broker-oriented asset-based loan material and industry directory lists a broker program. Confirm current agreement.",
    "fundingEvidence": "Company markets itself as a national private mortgage and Non-QM lender; independent 5+ closing-party evidence open.",
    "coverage": "Nationwide marketing; verify states.",
    "multifamily": "Multifamily (apartments) no-doc commercial term and bridge",
    "mixedUse": "Investment mixed-use no-doc commercial",
    "loanSize": "$200K–$5M",
    "notes": "Published no-doc commercial program advertises up to 80% LTV, 5/1 ARM or 30-year fixed, IO and no-prepayment-penalty option, foreign nationals. From 8.49% advertised on commercial page, undated. Sponsor credit, experience, liquidity may drive underwriting. Exact unit caps and fee allocation per scenario.",
    "sources": [
      {
        "label": "No-doc commercial program",
        "url": "https://www.strattonequities.com/no-doc-commercial-real-estate-loans"
      },
      {
        "label": "Broker-oriented lending page",
        "url": "https://www.strattonequities.com/post/how-do-brokers-benefit-from-working-with-an-asset-based-lender"
      },
      {
        "label": "Industry lending directory",
        "url": "https://www.abladvisor.com/industry-directory/finance-companies/378/stratton-equities"
      }
    ],
    "price": "From 8.49%",
    "priceType": "Advertised no-doc commercial floor"
  },
  {
    "id": "union-home-loan",
    "name": "Union Home Loan",
    "role": "Lends and places deals",
    "group": "Private capital",
    "access": "Placement / referral",
    "accessDetails": "Pays licensed California brokers, mortgage brokers and lenders referral fees; request amount and transaction process.",
    "fundingEvidence": "Company describes in-house underwriting and direct processing with trust deed investor funding. Terms and investor identity vary.",
    "coverage": "CA only.",
    "multifamily": "Apartments and multifamily private loans",
    "mixedUse": "Mixed-use private loans",
    "loanSize": "$50K–$3M",
    "notes": "6–36 month hard money, typically up to 65% LTV. Published 8–13% is expressly described as APR, so cannot compare to advertised note rate. Request commercial coupon, fees, eligibility and broker compensation. Non-owner-occupied properties.",
    "sources": [
      {
        "label": "Commercial and mixed-use collateral, terms",
        "url": "https://www.unionhomeloan.com/borrowers-hard-money-loans"
      },
      {
        "label": "Broker referral fees",
        "url": "https://www.unionhomeloan.com/brokers"
      },
      {
        "label": "How investor financing works",
        "url": "https://www.unionhomeloan.com/about-us"
      }
    ]
  },
  {
    "id": "united-funding",
    "name": "United Funding (United Lending LLC)",
    "role": "Direct claim unverified",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Company offers borrower-direct loan officer intake; no wholesale onboarding or broker terms found.",
    "fundingEvidence": "Company identifies United Lending LLC as the Brooklyn private lender behind United Funding. Independent closing-party evidence was not found.",
    "coverage": "Nationwide investor lending advertised; verify exclusions.",
    "multifamily": "5+ unit income property term and bridge",
    "mixedUse": "Qualifying mixed-use and commercial",
    "loanSize": "",
    "notes": "October 2026 program page shows from 6.875%, max 75% LTV, 5/1, 7/1 or 10/1 ARM. Qualifies on rent roll, operating statements and business plan with personal income verification not required. Verify loan size, DSCR, amortization, fees, pricing assumptions and lender-of-record.",
    "sources": [
      {
        "label": "October 2026 multifamily and mixed-use",
        "url": "https://www.unitedfunding.biz/loan-products/commercial-multifamily"
      },
      {
        "label": "Company identity",
        "url": "https://www.unitedfunding.biz/apply"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "price": "From 6.875%",
    "priceType": "Advertised Oct. 2026 rate floor"
  },
  {
    "id": "versara-capital",
    "name": "Versara Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Published broker registration, lender-paid compensation and relationship protection.",
    "fundingEvidence": "Official commercial program calls out direct lending and BK #0944451. Individual program is subject to underwriting.",
    "coverage": "Advertises a multi-state footprint. Confirm property state.",
    "multifamily": "5+ multifamily, bridge/value-add",
    "mixedUse": "Mixed-use bridge",
    "loanSize": "$500K–$5M",
    "notes": "Published 12–24 months and entity borrowers. Up to 80% purchase on no-value-add bridge, up to 70% LTV rate-term refinance. Pricing and lender-paid compensation by scenario.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://versaracapital.com/commercial-loans/"
      },
      {
        "label": "Broker program",
        "url": "https://versaracapital.com/brokers/"
      }
    ],
    "multifamilyRange": {
      "min": 5
    }
  },
  {
    "id": "west-forest-capital",
    "name": "West Forest Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Published broker relationship invitation and loan submission. Broker payout amount remains open.",
    "fundingEvidence": "Identifies itself as direct lender on its regional private-money pages.",
    "coverage": "NY, NJ, CT, MA, NH, RI, GA, FL per website; confirm exact market.",
    "multifamily": "Multifamily short-term asset-based",
    "mixedUse": "Mixed-use short-term asset-based",
    "loanSize": "NJ published $100K–$5M",
    "notes": "NJ guide lists standard 12 months, possible 24–36 months, up to 80% purchase cost, up to 70% ARV and 1.5–2 points. Obtain property-specific loan limits because headline and table differ.",
    "sources": [
      {
        "label": "NJ collateral and terms",
        "url": "https://westforestcapital.com/private-money-lenders-new-jersey/"
      },
      {
        "label": "Broker relationship and intake",
        "url": "https://westforestcapital.com/connecticut-hard-money-lender/"
      }
    ],
    "price": "10–12.5%",
    "priceType": "Undated advertised NJ private-money range checked Nov 30, 2026; reprice",
    "review": "Local directory reviews from 2021–22 describe responsive service, market knowledge and flexibility with collateral. Their specific property unit counts and pricing are undisclosed.",
    "reviewSources": [
      {
        "label": "Local listing review excerpts",
        "url": "https://www.loc8nearme.com/new-york/cedarhurst/west-forest-capital-hard-money-loans/6953296/"
      }
    ]
  },
  {
    "id": "westgate-capital",
    "name": "Westgate Capital Ventures",
    "role": "Lends and places deals",
    "group": "Private capital",
    "access": "Broker access unverified",
    "accessDetails": "Public borrower loan intake. No third-party wholesale agreement located; confirm broker participation.",
    "fundingEvidence": "Firm explicitly describes originating direct loans and brokering commercial/business-purpose mortgages; refers stabilized deals to agency and institutional debt.",
    "coverage": "Nationwide marketing; confirm state and licensing.",
    "multifamily": "Bridge, DSCR for small apartments, agency/institutional takeout",
    "mixedUse": "Mixed-use with residential income component",
    "loanSize": "$500K–$100M marketed across programs; direct select loans up to $5M",
    "notes": "Multifamily page markets duplex through 200 units and DSCR for six-unit buildings from $500K. Bridge 6–36 months, IO; longer terms may use third-party capital. Confirm quote's lender of record, DSCR, LTV and terms.",
    "sources": [
      {
        "label": "Multifamily and bridge-to-agency program",
        "url": "https://westgate-cap.com/multifamily-loans/"
      },
      {
        "label": "Direct versus brokered services",
        "url": "https://westgate-cap.com/"
      }
    ],
    "multifamilyRange": {
      "min": 5,
      "max": 200
    }
  },
  {
    "id": "wilshire-finance-partners",
    "name": "Wilshire Finance Partners",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Commercial bridge FAQ confirms working with intermediaries and broker protection; contact origination desk.",
    "fundingEvidence": "Direct on-balance-sheet portfolio lender; company manages WFP Income Fund, Income REIT and Opportunity Fund.",
    "coverage": "Nationwide multifamily and commercial bridge; verify state.",
    "multifamily": "5+ multifamily bridge including bridge-to-permanent",
    "mixedUse": "Primarily residential mixed-use bridge",
    "loanSize": "$500K–$10M multifamily; $1M–$10M mixed-use",
    "notes": "Multifamily bridge up to three years, first or subordinate lien, fixed or floating. Mixed-use bridge up to five years, up to 70% LTC / 65% stabilized LTV, recourse case-by-case. Rate and permanent takeout terms by quote.",
    "sources": [
      {
        "label": "Multifamily bridge program",
        "url": "https://www.wilshirefp.com/multifamily-bridge-loan"
      },
      {
        "label": "Mixed-use bridge program",
        "url": "https://www.wilshirefp.com/mixed-use-bridge-loan-wilshire-finance-partners"
      },
      {
        "label": "Broker FAQ and loan desk",
        "url": "https://www.wilshirefp.com/commercial-real-estate-bridge-loans"
      },
      {
        "label": "Managed funds and lending",
        "url": "https://www.wilshirefp.com/about"
      }
    ],
    "multifamilyRange": {
      "min": 5
    },
    "review": "Birdeye Newport Beach profile reports 5.0/5 with 11 reviews, a limited snapshot. BBB lists the company as accredited. No property-specific borrower outcome inferred.",
    "reviewSources": [
      {
        "label": "Syndicated review profile",
        "url": "https://reviews.birdeye.com/wilshire-finance-partners-inc-157315434221481"
      },
      {
        "label": "BBB accreditation profile",
        "url": "https://www.bbb.org/us/ca/irvine/profile/real-estate/wilshire-finance-partners-1126-172020221"
      }
    ]
  },
  {
    "id": "wilshire-quinn-capital",
    "name": "Wilshire Quinn Capital",
    "role": "Direct lender",
    "group": "Private capital",
    "access": "Commercial broker access",
    "accessDetails": "Broker referral program and fees agreed before LOI, paid through escrow.",
    "fundingEvidence": "Legal footer identifies Wilshire Quinn Income Fund LLC as the entity making or arranging loans, NMLS 2282570. Direct bridge and portfolio origination described.",
    "coverage": "Nationwide, focused on California.",
    "multifamily": "Multifamily bridge",
    "mixedUse": "Mixed-use bridge",
    "loanSize": "$200K–$20M on detailed criteria; home page advertises $500K minimum",
    "notes": "6–18 months fixed interest-only, up to 60% LTV, no prepayment penalty, 1–5 origination points. Confirm minimum and exact origination quote.",
    "sources": [
      {
        "label": "Official program",
        "url": "https://wilshirequinn.com/lending-options/"
      },
      {
        "label": "Broker referral and funding disclosure",
        "url": "https://wilshirequinn.com/"
      },
      {
        "label": "Multifamily loans",
        "url": "https://wilshirequinn.com/multifamily-loan/"
      }
    ],
    "price": "9%–12%",
    "priceType": "Advertised fixed bridge range",
    "review": "Birdeye displayed 4.9/5 across 62 Google reviews. One self-described multifamily developer reported three bridge loans and praised speed and certainty of closing. Other broker reviewers highlighted responsiveness and terms. Reviewed Nov 30, 2026.",
    "reviewSources": [
      {
        "label": "Google reviews via Birdeye",
        "url": "https://reviews.birdeye.com/wilshire-quinn-capital-inc-168328025248236"
      }
    ]
  }
];

export const privateMoneyPriceNotes: PriceNote[] = [
  {
    "name": "Cardinal Capital Group",
    "rate": "11.25%",
    "terms": "Reported June 2025 eight-unit mixed-use purchase, Haverhill MA. $847,500, 75% of purchase, 12-month term, 1.5 origination points and $8,475 broker commission. Separate fees and current quote remain open.",
    "source": {
      "label": "Trade-reported funded loan",
      "url": "https://privatelenderlink.com/transaction/258477/"
    }
  },
  {
    "name": "Sherpa Capital Group",
    "rate": "15%",
    "terms": "Reported July 2024 Buffalo mixed-use bridge refinance. $2.2M, 12 months interest-only, 3 origination points and $33,000 broker commission (1.5%). Current indicative bridge range published separately is 9–13%.",
    "source": {
      "label": "Trade-reported funded loan",
      "url": "https://privatelenderlink.com/transaction/213101/"
    }
  },
  {
    "name": "Passy Capital",
    "rate": "8%–12%",
    "terms": "October 2026 indicative bridge range for in-house residential investment; $500K–$5M and up to 9 units. 12-month IO bridge, fee 1–2%, no prepay. Mixed-use is placed with other capital.",
    "source": {
      "label": "Dated credit box",
      "url": "https://passycapital.com/what-we-fund"
    }
  },
  {
    "name": "Baron Creek Partners",
    "rate": "9%–12%",
    "terms": "2026 Texas bridge tear sheet, $150K–$10M: up to three years interest-only, 1–4% lender fees, exit fee typically 3% and negotiable. Broker terms open.",
    "source": {
      "label": "Official program tear sheet",
      "url": "https://baroncreek.com/wp-content/uploads/2026/01/Baron_Creek_Lending_Tear_Sheet.pdf"
    }
  },
  {
    "name": "ReProp Financial",
    "rate": "8.99% yr 1 / 9.99% yr 2",
    "terms": "Published two-year wholesale bridge promotion for select Class A properties, at most 50% LTV and nine months minimum interest. The page headline gives 8.89%; confirm the discrepancy and availability.",
    "source": {
      "label": "Wholesale special program",
      "url": "https://www.repropfinancial.com/best-for-best/"
    }
  },
  {
    "name": "Hamilton Square Capital",
    "rate": "From 6.875%",
    "terms": "Advertised commercial term floor, checked Nov 30. $150K–$2.5M stabilized commercial and mixed-use; no published wholesale agreement. Request actual scenario terms.",
    "source": {
      "label": "Commercial property term program",
      "url": "https://www.hamiltonsq.com/commercial-property-term-loans"
    }
  },
  {
    "name": "Wilshire Quinn Capital",
    "rate": "9%–12%",
    "terms": "Published fixed interest-only bridge, 6–18 months, up to 60% LTV, 1–5 lender points and no prepayment penalty. Broker fees agreed before LOI.",
    "source": {
      "label": "Direct lending parameters",
      "url": "https://wilshirequinn.com/lending-options/"
    }
  }
];

export const privateMoneyCommunityNotes: CommunityNote[] = [
  {
    "title": "Cardinal Capital Group · mixed-use loan with vacant commercial space",
    "kind": "Lender-submitted trade report",
    "text": "An eight-unit Massachusetts closing included six leased apartments and two vacant commercial units. The published deal record includes interest, origination points and actual broker commission.",
    "source": {
      "label": "Funded deal evidence",
      "url": "https://privatelenderlink.com/transaction/258477/"
    }
  },
  {
    "title": "Sherpa Capital Group · building transition in Buffalo",
    "kind": "Lender-submitted trade report",
    "text": "A July 2024 first-lien refinance covered apartments and offices in a partially occupied building. The report includes rate, lender points and dollar broker compensation.",
    "source": {
      "label": "Funded deal evidence",
      "url": "https://privatelenderlink.com/transaction/213101/"
    }
  },
  {
    "title": "Wilshire Quinn Capital · repeat bridge loans",
    "kind": "Independent review aggregator",
    "text": "A self-described multifamily developer describes using the lender three times and credits fast closings. Other reviewers identify as brokers and discuss execution. The Los Angeles listing showed 4.9/5 from 62 Google reviews when checked.",
    "source": {
      "label": "Google reviews via Birdeye",
      "url": "https://reviews.birdeye.com/wilshire-quinn-capital-inc-168328025248236"
    }
  }
];
