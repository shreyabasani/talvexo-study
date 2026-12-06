export const SECTION_TIMERS = {
  1: 8 * 60, // 8 minutes (480 seconds)
  2: 8 * 60, // 8 minutes (480 seconds)
  3: 6 * 60, // 6 minutes (360 seconds)
};

export const INITIAL_INTEL_TOKENS = 4;

export const CHARACTERS = {
  priya: {
    name: 'Priya Sharma',
    role: 'HR Manager, Talvexo',
    color: '#0D9488',
    initials: 'PS',
    welcomeMarketing:
      'Welcome to Talvexo! Step into three interactive workplace zones: Zone 1 tests Marketing & Growth Aptitude, Zone 2 tests Regional Sales & Brand Data, and Zone 3 tests Commercial Ethics. Use your 4 Intel Tokens wisely to decode analyst clues on tough calls!',
    welcomeFinance:
      'Welcome to Talvexo! Step into three interactive workplace zones: Zone 1 tests Financial & Margin Aptitude, Zone 2 tests P&L & Liquidity Data, and Zone 3 tests Financial Governance. Use your 4 Intel Tokens wisely to decode analyst clues on tough calls!',
    welcomeHR:
      "Welcome to Talvexo's People & Culture desk! Step into three workplace zones: Zone 1 covers Onboarding & People Ops, Zone 2 covers Hiring Snapshots, and Zone 3 covers Workplace Ethics. Use your 4 Intel Tokens wisely to decode clues on tough calls!",
  },
  rohanMarketing: {
    name: 'Rohan Mehta',
    role: 'Regional Sales Head',
    color: '#4A90E2',
    initials: 'RM',
    intro:
      'Our Tier-2 numbers and brand margins need sharp commercial calls. Inspect the scenario cards and lock in your strategy.',
  },
  rohanFinance: {
    name: 'Rohan Mehta',
    role: 'CFO Office Lead',
    color: '#4A90E2',
    initials: 'RM',
    intro:
      'We are at a critical point for working capital and CapEx allocation. Review the figures and make your call.',
  },
  rohanHR: {
    name: 'Rohan Nair',
    role: 'HR Operations Lead',
    color: '#4A90E2',
    initials: 'RN',
    intro:
      'Welcome to the People & Operations desk! Let us streamline onboarding batches, hiring pipelines, and team coordination.',
  },
  ananya: {
    name: 'Ananya Iyer',
    role: 'Ethics & Compliance Lead',
    color: '#F59E0B',
    initials: 'AI',
    intro:
      'Welcome to the Ethics Boardroom. Review each priority case ticket and protect company standards under pressure.',
  },
};

export const QUESTION_BANK = {
  Marketing: {
    roleTitle: 'Sales Executive',
    sectionTitles: {
      1: 'Marketing & Growth Aptitude',
      2: 'Regional Sales & Brand Data Interpretation',
      3: 'Commercial Integrity & Sales Ethics',
    },
    sectionBadges: {
      1: {
        title: 'Commercial Calculator',
        desc: 'Zone 1 cleared: Marketing & Growth Aptitude.',
      },
      2: {
        title: 'Market Diagnostician',
        desc: 'Zone 2 cleared: Regional Sales & Brand Data Interpretation.',
      },
      3: {
        title: 'Compliance Decision-Maker',
        desc: 'Zone 3 cleared: Commercial Integrity & Sales Ethics.',
      },
    },
    section1: [
      {
        id: 'M_S1_Q1',
        tag: 'Oral Care Division • Growth Projection',
        visualType: 'growth',
        visualTitle: 'Herbal Facewash Metro Rollout',
        visualSubtitle: '5 Metro Cities • Compounded Monthly Trajectory',
        briefStats: [
          { label: 'Month 1 Sales', value: '₹10,00,000' },
          { label: 'Monthly Growth', value: '+20% Compounded' },
          { label: 'Forecast Target', value: 'Month 3' },
        ],
        prompt: 'What will the herbal facewash sales reach in Month 3?',
        clue: 'Rohan’s Note: Compounded growth means Month 2 is 20% higher than Month 1 (₹12L), and Month 3 grows another 20% on top of Month 2’s base—not Month 1’s.',
        question:
          'Talvexo FMCG launched an herbal facewash in 5 metro cities with Month 1 sales of ₹10,00,000. If monthly sales grow at a compounded rate of 20% per month, what will the sales be in Month 3?',
        options: [
          { id: 'A', title: 'Simple Linear Estimate', text: '₹14,00,000', marks: 0 },
          { id: 'B', title: 'Compounded Forecast', text: '₹14,40,000', marks: 2 },
          { id: 'C', title: 'Single-Month Jump', text: '₹12,40,000', marks: 0 },
        ],
      },
      {
        id: 'M_S1_Q2',
        tag: 'Beverage Division • Acquisition Cost',
        visualType: 'funnel',
        visualTitle: 'Energy Drink Digital Campaign',
        visualSubtitle: 'Ad Spend vs. Paid Conversion Funnel',
        briefStats: [
          { label: 'Total Ad Spend', value: '₹4,50,000' },
          { label: 'Website Clicks', value: '60,000' },
          { label: 'Paid Conversion', value: '2.5%' },
        ],
        prompt: 'What is the Customer Acquisition Cost (CAC) per paying customer?',
        clue: 'Rohan’s Note: First calculate paying customers (2.5% of 60,000 = 1,500 customers), then divide total campaign spend by paying customers—not total clicks.',
        question:
          'A digital campaign for Talvexo’s new energy drink spent ₹4,50,000 and generated 60,000 website clicks, of which 2.5% converted into paying customers. What is the Customer Acquisition Cost (CAC)?',
        options: [
          { id: 'A', title: 'True Paid CAC', text: '₹300', marks: 2 },
          { id: 'B', title: 'Unadjusted Estimate', text: '₹180', marks: 0 },
          { id: 'C', title: 'Blended Estimate', text: '₹250', marks: 0 },
        ],
      },
      {
        id: 'M_S1_Q3',
        tag: 'Edible Oils Division • Discount Break-Even',
        visualType: 'discount',
        visualTitle: '1L Cooking Oil Trade Promo',
        visualSubtitle: 'Current Baseline: 30,000 packs/month',
        briefStats: [
          { label: 'Distributor Price', value: '₹200 → ₹180 (-10%)' },
          { label: 'Variable Cost', value: '₹140 / pack' },
          { label: 'Unit Margin', value: '₹60 → ₹40' },
        ],
        prompt: 'How many packs must be sold monthly to maintain current total contribution?',
        clue: 'Rohan’s Note: Current contribution is ₹60/pack × 30,000 = ₹18,00,000. A 10% price cut drops selling price to ₹180, shrinking unit contribution to ₹40.',
        question:
          'Talvexo sells a 1-liter cooking oil pack to distributors at ₹200 with a variable cost of ₹140 per pack (current volume: 30,000 packs/month). If you offer a 10% price discount, how many packs must be sold monthly just to maintain the current total contribution?',
        options: [
          { id: 'A', title: '17% Volume Lift', text: '35,000 packs', marks: 0 },
          { id: 'B', title: '50% Volume Lift', text: '45,000 packs', marks: 2 },
          { id: 'C', title: '33% Volume Lift', text: '40,000 packs', marks: 0 },
        ],
      },
      {
        id: 'M_S1_Q4',
        tag: 'Hair Care Division • Rural Sachet Sizing',
        visualType: 'market',
        visualTitle: 'Rural District Sachet Opportunity',
        visualSubtitle: '10,00,000 Total Households • Avg 4 sachets/month',
        briefStats: [
          { label: 'Category Buyers', value: '50% Households' },
          { label: 'Talvexo Share', value: '20% Market Share' },
          { label: 'Net Realization', value: '₹6 / sachet' },
        ],
        prompt: 'What is Talvexo’s projected monthly revenue in this district?',
        clue: 'Rohan’s Note: Active buyers = 5,00,000 households × 4 sachets = 20,00,000 total market sachets. Multiply by Talvexo’s 20% share (4,00,000) and ₹6 realization.',
        question:
          'In a target district of 10,00,000 households, 50% buy shampoo sachets, averaging 4 sachets per month. If Talvexo captures a 20% market share at a net realization of ₹6 per sachet, what is the monthly revenue?',
        options: [
          { id: 'A', title: 'Full Share Calculation', text: '₹24,00,000', marks: 2 },
          { id: 'B', title: 'Over-Indexed Estimate', text: '₹30,00,000', marks: 0 },
          { id: 'C', title: 'Conservative Estimate', text: '₹18,00,000', marks: 0 },
        ],
      },
    ],
    dashboard: {
      type: 'marketing',
      barTitle: 'Regional Quarterly Sales (₹ Lakhs)',
      bars: [
        { name: 'North', value: 420 },
        { name: 'South', value: 380 },
        { name: 'West', value: 350 },
        { name: 'Central', value: 290 },
        { name: 'East', value: 210 },
      ],
      segmentsTitle: 'Customer Segment Revenue Share',
      segments: [
        { name: 'Urban Mid', pct: 40 },
        { name: 'Tier-2 Towns', pct: 30 },
        { name: 'Urban Premium', pct: 18 },
        { name: 'Rural', pct: 12 },
      ],
      kpis: [
        { label: 'Overall CAC', value: '₹240' },
        { label: 'Net Promoter Score', value: '+42' },
        { label: 'Repeat Purchase Rate', value: '64%' },
      ],
    },
    section2: [
      {
        id: 'M_S2_Q1',
        tag: 'Regional Sales Chart • Budget Reallocation',
        visualType: 'growth',
        visualTitle: 'East Zone Turnaround Allocation',
        visualSubtitle: 'Check East Zone baseline in the Regional Sales chart above',
        briefStats: [
          { label: 'Target Zone', value: 'East Zone' },
          { label: 'Fresh Promo Budget', value: '+₹15 Lakhs' },
          { label: 'Expected ROI', value: '3x Incremental Return' },
        ],
        prompt:
          'If you allocate ₹15L of fresh budget to East Zone and achieve a 3x return, what will its new quarterly revenue be?',
        clue: 'Rohan’s Note: Look up East Zone’s current sales in the chart above, then add ₹45L (3 × ₹15L) in incremental sales.',
        question:
          'Looking at the Regional Quarterly Sales chart, East Zone (₹210L) currently lags behind all other regions. If you allocate ₹15L of fresh promotional budget to East Zone and achieve a 3x incremental revenue return on that spend, what will East Zone’s new quarterly revenue be?',
        options: [
          { id: 'A', text: '₹225L', marks: 0 },
          { id: 'B', text: '₹255L', marks: 2 },
          { id: 'C', text: '₹240L', marks: 0 },
        ],
      },
      {
        id: 'M_S2_Q2',
        tag: 'Customer Segment Data • Retention Strategy',
        visualType: 'market',
        visualTitle: 'Core Revenue Defense Strategy',
        visualSubtitle: 'Inspect the Customer Segment Revenue Share breakdown in the terminal above',
        briefStats: [
          { label: 'Top 2 Segments', value: 'Urban Mid + Tier-2' },
          { label: 'Threat', value: 'Local Price Rivals' },
        ],
        prompt:
          'Which commercial initiative best protects your two largest revenue segments against local price competitors?',
        clue: 'Rohan’s Note: Protect where 70% of your revenue lives right now using value-added trade incentives rather than abandoning core segments or slashing prices blindly.',
        question:
          'According to the Customer Segment Revenue Share chart, Urban Mid (40%) and Tier-2 Towns (30%) generate 70% of total company revenue. Which commercial initiative best protects this core revenue base against local price competitors?',
        options: [
          {
            id: 'A',
            title: 'Pivot to Rural Segment',
            text: 'Shift 80% of national advertising spend exclusively into Rural markets.',
            marks: 0,
          },
          {
            id: 'B',
            title: 'Bundles & Loyalty Rebates',
            text: 'Launch multi-pack value bundles and retailer loyalty rebates tailored specifically to Urban Mid and Tier-2 stores.',
            marks: 2,
          },
          {
            id: 'C',
            title: 'Exit Mid-Tier SKUs',
            text: 'Discontinue all mid-tier SKUs and focus solely on Urban Premium shoppers.',
            marks: 0,
          },
        ],
      },
      {
        id: 'M_S2_Q3',
        tag: 'Organic Tea Launch • Marketing Mix (4Ps)',
        visualType: 'package',
        visualTitle: 'Organic Green Tea Tier-2 Trial Barrier',
        visualSubtitle: 'Metro Flagship: ₹450 Glass Jar • Tier-2 Kirana Hesitation',
        prompt: 'Which Marketing Mix move unlocks Tier-2 trial without hurting metro brand equity?',
        clue: 'Rohan’s Note: In FMCG, lowering the cash outlay barrier via smaller pack sizes (sachets/trial pouches) unlocks Tier-2 trial without eroding flagship metro pricing.',
        question:
          'Talvexo’s organic green tea sells briskly in metro supermarkets, but Tier-2 shoppers hesitate to buy the ₹450 glass jar for a first-time trial. Which Marketing Mix adjustment directly solves this trial barrier without hurting metro brand equity?',
        options: [
          {
            id: 'A',
            title: 'Launch ₹49 Trial Pouch',
            text: 'Introduce a ₹49 trial pouch (Product & Pricing) for Tier-2 kirana stores while keeping the ₹450 flagship jar intact.',
            marks: 2,
          },
          {
            id: 'B',
            title: 'Cut Metro Price by 50%',
            text: 'Permanently slash the ₹450 jar price to ₹220 across all metro supermarkets.',
            marks: 0,
          },
          {
            id: 'C',
            title: 'Keep Only ₹450 Jar',
            text: 'Increase television celebrity endorsements while keeping only the ₹450 jar size.',
            marks: 0,
          },
        ],
      },
      {
        id: 'M_S2_Q4',
        tag: 'Digestive Biscuits • STP Framework',
        visualType: 'funnel',
        visualTitle: 'Sugar-Free Digestive Biscuit Strategy',
        visualSubtitle: 'Selected Group: Working Professionals (Ages 28–45)',
        prompt: 'In the STP framework, selecting this specific consumer group represents which step?',
        clue: 'Rohan’s Note: Segmentation divides the market; selecting the specific attractive group to serve is the second step of STP.',
        question:
          'Talvexo is launching a sugar-free digestive biscuit specifically formulated for working professionals aged 28–45 managing workplace stress and irregular meals. In the STP framework, selecting this specific consumer group represents which step?',
        options: [
          { id: 'A', text: 'Positioning', marks: 0 },
          { id: 'B', text: 'Targeting', marks: 2 },
          { id: 'C', text: 'Mass Distribution', marks: 0 },
        ],
      },
      {
        id: 'M_S2_Q5',
        tag: 'Cold-Pressed Juice • Brand Positioning',
        visualType: 'package',
        visualTitle: 'Cold-Pressed Juice (+15% Price Premium)',
        visualSubtitle: 'Claim: "100% Farm-Traceable Fruit • Zero Preservatives"',
        prompt: 'What retail execution priority is critical for this +15% positioning to succeed?',
        clue: 'Rohan’s Note: Premium differentiation only holds at the point of sale if shoppers immediately see why the product costs 15% more than budget rivals.',
        question:
          'Rivals in the packaged juice aisle compete on "lowest price per liter." Talvexo positions its new cold-pressed juice around "100% farm-traceable fruit with zero added preservatives" at a 15% price premium. What execution priority is critical for this positioning to succeed?',
        options: [
          {
            id: 'A',
            title: 'Eye-Level Shelf & Proof',
            text: 'Secure eye-level retail shelf placement with clear front-of-pack quality proof points that justify the 15% premium.',
            marks: 2,
          },
          {
            id: 'B',
            title: 'Match Rival Discounts',
            text: 'Match competitor weekend discounts every week so the price premium disappears.',
            marks: 0,
          },
          {
            id: 'C',
            title: 'Dilute Fruit Content',
            text: 'Reduce real fruit content to cut production costs while keeping the premium price tag.',
            marks: 0,
          },
        ],
      },
    ],
    section3: [
      {
        id: 'M_S3_Q1',
        tag: 'West Zone Personal Care • Quarter-End Targets',
        visualType: 'invoice',
        visualTitle: 'Q3 Target Gap: ₹6,00,000 Shortfall',
        visualSubtitle: 'Distributor Offer: ₹6.5L Order + Verbal Q4 Return Guarantee',
        prompt: 'How do you respond to the distributor’s conditional Q3 order?',
        clue: 'Ananya’s Compliance Brief: Informal side-agreements to take back unsold stock ("channel stuffing") distort revenue recognition, while legitimate policy-backed incentives protect both integrity and sales.',
        question:
          'It is the final two days of Q3, and your territory is ₹6,00,000 short of its quarterly target. A major distributor offers to place an immediate ₹6,50,000 order for Talvexo body wash—provided you verbally promise to take back unsold stock as "transit damaged returns" in Week 1 of Q4 without penalty. What do you do?',
        options: [
          {
            id: 'A',
            title: 'Accept Secret Side-Deal',
            text: 'Process the order under standard billing terms while keeping a private note to honor the return promise next month so the team hits its Q3 bonus.',
            marks: 0,
          },
          {
            id: 'B',
            title: 'Decline & Offer Policy Deal',
            text: 'Decline the informal return guarantee and offer a smaller, policy-approved Q3 display incentive based on realistic sell-through, even if the territory finishes slightly below target.',
            marks: 4,
          },
          {
            id: 'C',
            title: 'Escalate & Miss Q3 Cutoff',
            text: 'Forward the distributor’s conditional request to the Regional Finance Controller for formal written evaluation, allowing the Q3 billing cutoff to pass without closing a deal.',
            marks: 2,
          },
        ],
      },
      {
        id: 'M_S3_Q2',
        tag: 'North Zone Health Foods • Packaging Compliance',
        visualType: 'package',
        visualTitle: 'Protein Bar Label Discrepancy (40,000 Packs)',
        visualSubtitle: 'Printed Wrapper: "12g High Protein" vs. Lab Test: 11.2g',
        prompt: 'What action do you recommend before the festive retail dispatch?',
        clue: 'Ananya’s Compliance Brief: Consumer trust requires accurate front-of-pack claims, but commercial agility favors a fast corrective labeling fix over abandoning the entire festive season.',
        question:
          'Days before launching Talvexo’s new protein bar, a quality check shows actual protein is 11.2g per bar, whereas 40,000 printed wrappers state "12g High Protein" (within broad regulatory tolerance, though slightly below the bold front claim). Reprinting wrappers will miss the festive retail window. What do you recommend?',
        options: [
          {
            id: 'A',
            title: 'Ship Existing Wrappers',
            text: 'Dispatch the festive batch immediately with existing wrappers since it falls within general tolerance limits, and revise the artwork for the next print run.',
            marks: 0,
          },
          {
            id: 'B',
            title: '3-Day Sticker Correction',
            text: 'Hold dispatch for 3 days to apply compliant corrective nutrition stickers over the front claim before shipping to retailers.',
            marks: 4,
          },
          {
            id: 'C',
            title: 'Cancel Festive Launch',
            text: 'Cancel the festive launch altogether until brand-new wrappers are manufactured from scratch, ceding shelf space to competitors.',
            marks: 2,
          },
        ],
      },
      {
        id: 'M_S3_Q3',
        tag: 'South Zone Trade Marketing • Vendor Evaluation',
        visualType: 'gift',
        visualTitle: 'Active Tender Alert: Unsolicited Smartwatch Gift',
        visualSubtitle: 'Sender: Agency X (Finalist Bidder) • Delivery: Home Address',
        prompt: 'How do you handle the smartwatch delivered the night before final scoring?',
        clue: 'Ananya’s Compliance Brief: During an active tender, even keeping a vendor gift unopened or donating it internally leaves an undisclosed conflict of interest—transparent return and logging are required.',
        question:
          'You are scoring final bids from three event agencies for Talvexo’s annual dealer summit. Agency X—a strong contender—delivers an expensive smartwatch to your home address with a festive greeting card the evening before final selection. How do you respond?',
        options: [
          {
            id: 'A',
            title: 'Keep Sealed in Drawer',
            text: 'Keep the watch sealed in a drawer until after the tender closes so it does not affect your judgment, and score all three agencies strictly on merit.',
            marks: 0,
          },
          {
            id: 'B',
            title: 'Return & Log With Ethics',
            text: 'Return the smartwatch to Agency X immediately citing Talvexo’s gift policy, and formally log the incident with Ethics & Compliance before submitting your bid scores.',
            marks: 4,
          },
          {
            id: 'C',
            title: 'Donate to HR Raffle',
            text: 'Hand the watch over to HR to include in the annual employee raffle pool so you receive no personal gain, while continuing the vendor evaluation normally.',
            marks: 2,
          },
        ],
      },
    ],
  },
  Finance: {
    roleTitle: 'Financial Analyst',
    sectionTitles: {
      1: 'Financial & Margin Aptitude',
      2: 'P&L & Liquidity Data Interpretation',
      3: 'Financial Governance & Reporting Ethics',
    },
    sectionBadges: {
      1: {
        title: 'Margin Modeler',
        desc: 'Zone 1 cleared: Financial & Margin Aptitude.',
      },
      2: {
        title: 'Statement Analyst',
        desc: 'Zone 2 cleared: P&L & Liquidity Data Interpretation.',
      },
      3: {
        title: 'Governance Auditor',
        desc: 'Zone 3 cleared: Financial Governance & Reporting Ethics.',
      },
    },
    section1: [
      {
        id: 'F_S1_Q1',
        tag: 'Corporate Treasury • Debt Repayment',
        visualType: 'growth',
        visualTitle: 'Packaging Line Term Loan',
        visualSubtitle: 'Simple Interest Facility • 2-Year Maturity',
        briefStats: [
          { label: 'Principal', value: '₹25,00,000' },
          { label: 'Interest Rate', value: '12% p.a. Simple' },
          { label: 'Tenure', value: '2 Years' },
        ],
        prompt: 'What is the total repayment amount (principal + interest) at maturity?',
        clue: 'Rohan’s Note: Simple interest = Principal × Rate × Time (₹25L × 12% × 2 = ₹6L). Add that interest back to the ₹25L principal for total maturity repayment.',
        question:
          'Talvexo borrowed ₹25,00,000 at 12% per annum simple interest for 2 years to upgrade a packaging line. What is the total repayment amount (principal + interest) at maturity?',
        options: [
          { id: 'A', text: '₹28,00,000', title: '1-Year Interest Only', marks: 0 },
          { id: 'B', text: '₹31,00,000', title: 'Principal + ₹6L Interest', marks: 2 },
          { id: 'C', text: '₹31,36,000', title: 'Compounded Calculation', marks: 0 },
        ],
      },
      {
        id: 'F_S1_Q2',
        tag: 'Home Care Plant • CapEx Break-Even',
        visualType: 'discount',
        visualTitle: 'Detergent Bar Automation CapEx',
        visualSubtitle: 'Fixed Machinery Outlay: ₹36,00,000',
        briefStats: [
          { label: 'Machinery CapEx', value: '₹36,00,000' },
          { label: 'Selling Price', value: '₹30 / bar' },
          { label: 'Variable Cost', value: '₹18 / bar' },
        ],
        prompt: 'How many detergent bars must be sold to break even on the machinery investment?',
        clue: 'Rohan’s Note: Unit contribution is ₹30 − ₹18 = ₹12 per detergent bar. Divide the ₹36,00,000 fixed machinery outlay by ₹12 per unit.',
        question:
          'Talvexo invests ₹36,00,000 in automated machinery for a new detergent bar. Each bar sells to distributors at ₹30, with raw material and packaging costs of ₹18 per bar. How many units must be sold to break even on the machinery investment?',
        options: [
          { id: 'A', title: 'Exact Break-Even', text: '3,00,000 units', marks: 2 },
          { id: 'B', title: 'Overstated Margin', text: '2,00,000 units', marks: 0 },
          { id: 'C', title: 'Revenue-Only Division', text: '1,20,000 units', marks: 0 },
        ],
      },
      {
        id: 'F_S1_Q3',
        tag: 'Beverage Bottling Line • Bottleneck Contribution',
        visualType: 'funnel',
        visualTitle: 'Bottling Line Constraint (8,000 Machine Hrs)',
        visualSubtitle: 'SKU A: ₹24 / 0.4 hrs vs. SKU B: ₹18 / 0.25 hrs',
        briefStats: [
          { label: 'Line Capacity', value: '8,000 hrs' },
          { label: 'SKU A Output', value: '₹24 (0.4 hrs)' },
          { label: 'SKU B Output', value: '₹18 (0.25 hrs)' },
        ],
        prompt: 'Which SKU maximizes total profit under the 8,000-hour machine bottleneck?',
        clue: 'Rohan’s Note: When machine hours are the constraint, rank products by Contribution per Machine Hour (SKU A = ₹24 ÷ 0.4; SKU B = ₹18 ÷ 0.25).',
        question:
          'Factory line capacity is capped at 8,000 machine hours this month. SKU A yields ₹24 contribution per unit and takes 0.4 machine hours; SKU B yields ₹18 contribution per unit and takes 0.25 machine hours. Which SKU maximizes total profit under the bottleneck?',
        options: [
          { id: 'A', title: 'Higher Unit Margin', text: 'SKU A (₹60/hr)', marks: 0 },
          { id: 'B', title: 'Higher Hourly Yield', text: 'SKU B (₹72/hr)', marks: 2 },
          {
            id: 'C',
            title: 'Equal Yield',
            text: 'Both yield identical contribution per machine hour',
            marks: 0,
          },
        ],
      },
      {
        id: 'F_S1_Q4',
        tag: 'Modern Trade Channel • Credit Extension Cost',
        visualType: 'invoice',
        visualTitle: 'Supermarket Credit Terms Extension',
        visualSubtitle: 'Annual Sales: ₹3.6 Cr (360-day year) • Short-Term Debt: 10% p.a.',
        briefStats: [
          { label: 'Annual Sales', value: '₹3,60,00,000' },
          { label: 'Credit Shift', value: '30 → 60 Days' },
          { label: 'Borrowing Rate', value: '10% p.a.' },
        ],
        prompt: 'What is the annual financing cost of extending credit by 30 days?',
        clue: 'Rohan’s Note: Daily sales = ₹3,60,00,000 ÷ 360 = ₹1,00,000/day. An extra 30 days ties up ₹30,00,000 in working capital, financed at 10% p.a.',
        question:
          'To onboard a national supermarket chain, Talvexo extends credit terms from 30 days to 60 days on annual sales of ₹3,60,00,000 (360-day year). If Talvexo’s short-term borrowing cost is 10% p.a., what is the annual financing cost of this credit extension?',
        options: [
          { id: 'A', title: 'Full 60-Day Cost', text: '₹6,00,000', marks: 0 },
          { id: 'B', title: 'Incremental 30d Cost', text: '₹3,00,000', marks: 2 },
          { id: 'C', title: 'Half-Year Estimate', text: '₹1,50,000', marks: 0 },
        ],
      },
    ],
    dashboard: {
      type: 'finance',
      barTitle: 'Quarterly Revenue Progression (₹ Lakhs)',
      bars: [
        { name: 'Q1', value: 500 },
        { name: 'Q2', value: 540 },
        { name: 'Q3', value: 580 },
        { name: 'Q4', value: 620 },
      ],
      pnlTitle: 'Comparative P&L Summary (Q3 vs. Q4)',
      pnlRows: [
        { metric: 'Revenue', q3: '₹580.0L', q4: '₹620.0L (+6.9%)' },
        {
          metric: 'Cost of Goods Sold (COGS)',
          q3: '₹348.0L (60%)',
          q4: '₹390.6L (63%)',
        },
        { metric: 'Gross Profit', q3: '₹232.0L (40%)', q4: '₹229.4L (37%)' },
        { metric: 'Operating Expenses (OpEx)', q3: '₹145.0L', q4: '₹148.8L' },
        { metric: 'Net Profit', q3: '₹87.0L (15%)', q4: '₹80.6L (13%)' },
      ],
      kpis: [
        { label: 'Current Ratio (Norm: 1.50x)', value: '1.15x' },
        { label: 'Debt-to-Equity', value: '0.65x' },
        { label: 'Inventory Days (Prior: 52d)', value: '68 days' },
      ],
    },
    section2: [
      {
        id: 'F_S2_Q1',
        tag: 'Comparative P&L Table • Margin Diagnosis',
        visualType: 'discount',
        visualTitle: 'Q4 Profit Contraction Diagnosis',
        visualSubtitle: 'Compare Q3 vs. Q4 line items in the Comparative P&L table above',
        briefStats: [
          { label: 'Period Compared', value: 'Q3 vs. Q4' },
          { label: 'Anomaly', value: 'Revenue Up, Net Profit Down' },
        ],
        prompt:
          'Despite Q4 revenue rising, Net Profit declined—what is the primary financial cause in the P&L table?',
        clue: 'Rohan’s Note: Compare the percentage-of-revenue changes in the P&L table: OpEx stayed flat around ~24%, whereas COGS jumped 3 percentage points.',
        question:
          'Looking at the Comparative P&L table, Net Profit fell from ₹87L in Q3 to ₹80.6L in Q4 despite revenue rising to ₹620L. What is the primary financial cause of this profit contraction?',
        options: [
          {
            id: 'A',
            title: 'COGS Margin Compression',
            text: 'A 300-basis-point surge in COGS as a percentage of revenue (from 60% to 63%), compressing gross margin.',
            marks: 2,
          },
          {
            id: 'B',
            title: 'Debt Leverage Spike',
            text: 'Excessive interest expense from high Debt-to-Equity leverage.',
            marks: 0,
          },
          {
            id: 'C',
            title: 'OpEx Overrun',
            text: 'Uncontrolled Operating Expense growth, which doubled in Q4.',
            marks: 0,
          },
        ],
      },
      {
        id: 'F_S2_Q2',
        tag: 'Ratio Cards • Liquidity Risk Diagnosis',
        visualType: 'invoice',
        visualTitle: 'Liquidity & Working Capital Alert',
        visualSubtitle: 'Inspect Current Ratio and Inventory Days on the KPI cards above',
        briefStats: [
          { label: 'Metrics Flagged', value: 'Current Ratio & Inventory Days' },
          { label: 'Status', value: 'Below Industry Norm' },
        ],
        prompt:
          'Based on the Current Ratio and Inventory Days shown above, what immediate financial risk does this signal?',
        clue: 'Rohan’s Note: Current Ratio measures short-term liquidity (Current Assets vs. Current Liabilities), and rising Inventory Days means stock is converting to cash slower.',
        question:
          'Looking at the Ratio Cards, Talvexo’s Current Ratio is 1.15x (below the 1.50x industry benchmark) while Inventory Days jumped from 52 to 68 days. What immediate risk does this signal?',
        options: [
          {
            id: 'A',
            title: 'Cash Locked in Stock',
            text: 'Cash is increasingly locked in slow-moving inventory, tightening short-term liquidity to meet near-term payables.',
            marks: 2,
          },
          {
            id: 'B',
            title: 'Excess Idle Cash',
            text: 'The company holds too much idle cash and should immediately issue a special dividend.',
            marks: 0,
          },
          {
            id: 'C',
            title: 'Long-Term Insolvency',
            text: 'Long-term insolvency caused by excessive long-term debt.',
            marks: 0,
          },
        ],
      },
      {
        id: 'F_S2_Q3',
        tag: 'Supply Chain Finance • Working Capital',
        visualType: 'market',
        visualTitle: 'Regional Hub Cash Release (₹1.2 Cr Tied Up)',
        visualSubtitle: 'Excess Safety Stock + Overdue Distributor Receivables',
        prompt: 'Which action improves short-term cash flow without harming supplier trust?',
        clue: 'Rohan’s Note: Healthy working capital optimization accelerates cash inflows from receivables and slow inventory without defaulting on vendor payables.',
        question:
          'A regional distribution hub has ₹1.2 crore tied up in excess safety stock and overdue distributor receivables. Which action improves short-term cash flow without harming supplier relationships?',
        options: [
          {
            id: 'A',
            title: 'Early-Pay & Stock Clearance',
            text: 'Offer early-payment cash discounts to distributors and run targeted clearance schemes on slow-moving SKUs.',
            marks: 2,
          },
          {
            id: 'B',
            title: 'Overdraft Real Estate Buy',
            text: 'Use short-term bank overdraft funds to acquire long-term warehouse real estate.',
            marks: 0,
          },
          {
            id: 'C',
            title: 'Delay Vendor Bills 90d',
            text: 'Delay paying raw material suppliers by 90 days past agreed contract terms.',
            marks: 0,
          },
        ],
      },
      {
        id: 'F_S2_Q4',
        tag: 'Warehouse Automation • Capital Budgeting',
        visualType: 'growth',
        visualTitle: 'Mutually Exclusive CapEx (Cost of Capital: 11%)',
        visualSubtitle: 'Project Alpha: NPV +₹42L (IRR 16%) vs. Beta: NPV +₹58L (IRR 14.5%)',
        prompt: 'Under corporate finance rules, which automation project should you recommend?',
        clue: 'Rohan’s Note: When ranking mutually exclusive projects of different scales, Net Present Value (NPV) measures actual rupee wealth added to the firm.',
        question:
          'The CFO is evaluating two mutually exclusive warehouse automation projects. Project Alpha has an NPV of +₹42L and IRR of 16%; Project Beta has an NPV of +₹58L and IRR of 14.5% (both exceed Talvexo’s 11% cost of capital). Under standard corporate finance rules, which project should you recommend?',
        options: [
          {
            id: 'A',
            title: 'Select Project Beta (NPV)',
            text: 'Project Beta, because maximizing Net Present Value (+₹58L) directly maximizes firm value.',
            marks: 2,
          },
          {
            id: 'B',
            title: 'Select Project Alpha (IRR)',
            text: 'Project Alpha, because a higher IRR always creates more rupee wealth regardless of project scale.',
            marks: 0,
          },
          {
            id: 'C',
            title: 'Reject Both Projects',
            text: 'Reject both projects because their IRRs are below 20%.',
            marks: 0,
          },
        ],
      },
      {
        id: 'F_S2_Q5',
        tag: 'Balance Sheet Impact • Ratio Mechanics',
        visualType: 'funnel',
        visualTitle: 'Payables Paydown Simulation',
        visualSubtitle: 'Current Assets: ₹230L | Current Liabilities: ₹200L | Paydown: ₹40L',
        prompt: 'What happens to the 1.15x Current Ratio after paying ₹40L of payables with cash?',
        clue: 'Rohan’s Note: Subtract ₹40L from both numerator and denominator: ₹190L ÷ ₹160L = 1.1875x. When a ratio is above 1.0x, equal reductions raise it.',
        question:
          'A subsidiary currently has Current Assets of ₹230L and Current Liabilities of ₹200L (Current Ratio = 1.15x). If the subsidiary uses ₹40L of cash to pay down ₹40L of short-term accounts payable, what happens to its Current Ratio?',
        options: [
          {
            id: 'A',
            text: 'The Current Ratio increases from 1.15x to 1.1875x.',
            marks: 2,
          },
          {
            id: 'B',
            text: 'The Current Ratio drops below 1.00x.',
            marks: 0,
          },
          {
            id: 'C',
            text: 'The Current Ratio stays mathematically unchanged at 1.15x.',
            marks: 0,
          },
        ],
      },
    ],
    section3: [
      {
        id: 'F_S3_Q1',
        tag: 'Accounts Payable • Duplicate Payment Discovery',
        visualType: 'invoice',
        visualTitle: 'Duplicate Vendor Payout: ₹3,00,000 Paid Twice',
        visualSubtitle: 'Signed Off by Reporting Manager • Year-End Audit Starts Tomorrow',
        prompt: 'What is your immediate step upon discovering the duplicate payment?',
        clue: 'Ananya’s Governance Brief: Never hide accounting errors off-ledger; escalate internally first with a documented audit trail and formal vendor debit note.',
        question:
          'During your first month in Corporate Finance, you uncover that a logistics vendor invoice of ₹3,00,000 was accidentally approved and paid twice last week. Your reporting manager signed off on both vouchers without noticing, and year-end audit prep starts tomorrow. What is your immediate step?',
        options: [
          {
            id: 'A',
            title: 'Hide & Adjust Next Month',
            text: 'Quietly adjust next month’s vendor ledger to deduct ₹3,00,000 from future bills without raising an error log so your manager is protected during the audit.',
            marks: 0,
          },
          {
            id: 'B',
            title: 'Alert Manager & Log Audit',
            text: 'Document the duplicate voucher numbers clearly, alert your reporting manager privately with a recovery plan to issue a formal debit note to the vendor, and log the adjustment in the audit trail.',
            marks: 4,
          },
          {
            id: 'C',
            title: 'Email External Auditors',
            text: 'Bypass your reporting manager and email the external statutory auditors directly before verifying whether the vendor has already initiated a refund.',
            marks: 2,
          },
        ],
      },
      {
        id: 'F_S3_Q2',
        tag: 'Plant Operations • Expense Classification',
        visualType: 'discount',
        visualTitle: 'CapEx Reclassification Request: ₹18,00,000',
        visualSubtitle: 'Routine Annual Machinery Servicing vs. 5-Year CapEx Depreciation',
        prompt: 'How do you handle the Business Unit Head’s request?',
        clue: 'Ananya’s Governance Brief: Under Ind AS / IFRS, routine repairs and maintenance are period operating expenses—capitalizing them or omitting incurred invoices violates accounting standards.',
        question:
          'During an operational budget review at a bottling plant, a Business Unit Head asks you to classify ₹18,00,000 of routine annual machinery servicing expenses as "Capital Expenditure (CapEx)" so the cost is depreciated over 5 years instead of hitting the current operating statement. How do you handle this?',
        options: [
          {
            id: 'A',
            title: 'Reclassify & Reverse Later',
            text: 'Reclassify the ₹18,00,000 as CapEx for the current reporting cycle to support the plant’s operating margin, and plan to reverse the entry gradually next year.',
            marks: 0,
          },
          {
            id: 'B',
            title: 'Decline & Report Accurately',
            text: 'Decline the CapEx reclassification citing accounting standards, present the accurate operating margin transparently, and highlight legitimate discretionary cost deferrals if savings are needed.',
            marks: 4,
          },
          {
            id: 'C',
            title: 'Hold Back Invoice',
            text: 'Hold back the ₹18,00,000 invoice from the current ledger until the next accounting period so neither operating expenses nor CapEx rules are affected.',
            marks: 2,
          },
        ],
      },
      {
        id: 'F_S3_Q3',
        tag: 'Strategy Desk • Confidential M&A Data',
        visualType: 'gift',
        visualTitle: 'Confidential M&A Leak Inquiry',
        visualSubtitle: 'Caller: Close Friend (Equity Analyst) • Unannounced Snack Acquisition',
        prompt: 'How do you respond when your analyst friend asks about the acquisition rumor?',
        clue: 'Ananya’s Governance Brief: Unannounced M&A activity is material non-public information—even a subtle hint or conditional confirmation constitutes selective disclosure.',
        question:
          'You are building the valuation model for Talvexo’s confidential acquisition of a regional snack brand (to be announced next week). A close college friend—who works as an equity research analyst—messages you asking if rumors about Talvexo acquiring a snack company are true. What do you do?',
        options: [
          {
            id: 'A',
            title: 'Drop a Subtle Hint',
            text: 'Give a subtle hint that "next week’s announcement will be exciting" without sharing exact valuation numbers so you haven’t leaked confidential documents.',
            marks: 0,
          },
          {
            id: 'B',
            title: 'No Comment & Encrypt',
            text: 'Neither confirm nor deny any market rumors, state clearly that company policy prohibits commenting on corporate developments, and keep all valuation files encrypted.',
            marks: 4,
          },
          {
            id: 'C',
            title: 'Confirm Off-the-Record',
            text: 'Tell your friend the acquisition is happening so they don’t publish an inaccurate report, on the strict condition that they hold their report until the official press release.',
            marks: 2,
          },
        ],
      },
    ],
  },
  HR: {
    roleTitle: 'HR Executive',
    sectionTitles: {
      1: 'Workplace Coordination & People Ops',
      2: 'People & Hiring Snapshot',
      3: 'Workplace Integrity & Employee Relations',
    },
    sectionBadges: {
      1: {
        title: 'People Ops Coordinator',
        desc: 'Zone 1 cleared: Onboarding batches, offer tracking, and interview scheduling.',
      },
      2: {
        title: 'Talent Insights Specialist',
        desc: 'Zone 2 cleared: Workforce headcount and hiring pipeline snapshots.',
      },
      3: {
        title: 'Fairness & Culture Champion',
        desc: 'Zone 3 cleared: Confidentiality, bias-free hiring, and employee relations.',
      },
    },
    dashboard: {
      type: 'hr',
      unitPrefix: '',
      unitSuffix: '',
      kpis: [
        { label: 'Total Employees', value: '120' },
        { label: 'Monthly Attendance', value: '94%' },
        { label: 'Open Campus Roles', value: '8' },
      ],
      barTitle: 'Department Headcount (Staff)',
      bars: [
        { name: 'Sales', value: 45 },
        { name: 'Operations', value: 35 },
        { name: 'Tech', value: 25 },
        { name: 'HR & Admin', value: 15 },
      ],
      segmentsTitle: 'Hiring Pipeline Breakdown',
      segments: [
        { name: 'Applications Screened', pct: 60 },
        { name: 'Interviews Scheduled', pct: 25 },
        { name: 'Offers Rolled Out', pct: 15 },
      ],
    },
    section1: [
      {
        id: 'hr_s1_q1',
        tag: 'Onboarding Ops',
        visualType: 'market',
        visualTitle: 'Monday Trainee Orientation Room Plan',
        visualSubtitle: 'Conference Room Limit: 6 Trainees per Batch',
        briefStats: [
          { label: 'New Joiners', value: '18 Trainees' },
          { label: 'Room Capacity', value: '6 / Batch' },
          { label: 'Target Day', value: 'Day 1' },
        ],
        prompt: 'How many batches are needed so all 18 trainees complete orientation on Day 1?',
        clue: 'Divide total new joiners (18) by the maximum room capacity per batch (6).',
        question:
          '18 new management trainees are joining on Monday. Each orientation batch can accommodate 6 trainees in the conference room. How many batches are needed so everyone completes orientation on Day 1?',
        options: [
          { id: 'A', title: 'Under-Scheduled', text: '2 batches', marks: 0 },
          { id: 'B', title: 'Exact Capacity Fit', text: '3 batches', marks: 2 },
          { id: 'C', title: 'Extra Buffer Batch', text: '4 batches', marks: 0 },
        ],
      },
      {
        id: 'hr_s1_q2',
        tag: 'Campus Hiring',
        visualType: 'funnel',
        visualTitle: 'Campus Offer Tracker',
        visualSubtitle: 'Total Offers Rolled Out Last Week: 20',
        briefStats: [
          { label: 'Offers Sent', value: '20' },
          { label: 'Accepted / Declined', value: '15 Yes • 2 No' },
          { label: 'Deadline', value: 'Friday' },
        ],
        prompt: 'How many candidates still need a follow-up call before Friday?',
        clue: 'Subtract both accepted (15) and declined (2) offers from the 20 total offers.',
        question:
          'Out of 20 campus offers rolled out last week, 15 candidates have accepted and 2 have declined. How many candidates still need a follow-up call before Friday?',
        options: [
          { id: 'A', title: 'Pending Responses', text: '3 candidates', marks: 2 },
          { id: 'B', title: 'Includes Declines', text: '5 candidates', marks: 0 },
          { id: 'C', title: 'Over-Counted', text: '7 candidates', marks: 0 },
        ],
      },
      {
        id: 'hr_s1_q3',
        tag: 'HR Policy',
        visualType: 'growth',
        visualTitle: 'Casual Leave Accrual Check',
        visualSubtitle: 'Policy: 2 Casual Leaves Earned per Month',
        briefStats: [
          { label: 'Monthly Accrual', value: '2 Leaves / mo' },
          { label: 'Jan & Feb Usage', value: '1 in Jan • 0 in Feb' },
          { label: 'Check Date', value: 'Start of March' },
        ],
        prompt: 'How many casual leaves does the employee have available at the start of March?',
        clue: 'Total earned in Jan & Feb is 4 leaves; subtract the 1 leave already taken.',
        question:
          'An employee receives 2 casual leaves per month. If they took 1 leave in January and 0 leaves in February, how many casual leaves do they have available at the start of March?',
        options: [
          { id: 'A', title: 'Single Month Only', text: '2 leaves', marks: 0 },
          { id: 'B', title: 'Net Accrued Balance', text: '3 leaves', marks: 2 },
          { id: 'C', title: 'Unadjusted Total', text: '4 leaves', marks: 0 },
        ],
      },
      {
        id: 'hr_s1_q4',
        tag: 'Interview Coordination',
        visualType: 'invoice',
        visualTitle: 'Morning Panel Schedule (Starts 10:00 AM)',
        visualSubtitle: '4 Candidate Interviews • 20 Mins Each + 10-Min Buffer Between Slots',
        briefStats: [
          { label: 'Start Time', value: '10:00 AM' },
          { label: '4 Interviews', value: '4 × 20 mins' },
          { label: '3 Buffers', value: '3 × 10 mins' },
        ],
        prompt: 'What time will the 4th candidate interview finish?',
        clue: '4 interviews (80 mins) + 3 gaps between them (30 mins) = 110 minutes total after 10:00 AM.',
        question:
          'You need to schedule 4 back-to-back candidate interviews starting at 10:00 AM. Each interview lasts 20 minutes, with a 10-minute buffer between interviews. What time will the 4th interview finish?',
        options: [
          { id: 'A', title: '2 Buffers Counted', text: '11:40 AM', marks: 0 },
          { id: 'B', title: 'Exact Finish Time', text: '11:50 AM', marks: 2 },
          { id: 'C', title: '4 Buffers Counted', text: '12:00 PM', marks: 0 },
        ],
      },
    ],
    section2: [
      {
        id: 'hr_s2_q1',
        tag: 'Workforce Overview',
        visualType: 'market',
        visualTitle: 'Department Headcount Review',
        visualSubtitle: 'Inspect the Department Headcount bars in the Analytics Terminal above',
        prompt: 'Which department currently has the largest team size?',
        clue: 'Compare the four department bars in the terminal above to spot the longest bar.',
        question:
          'Looking at the Department Headcount snapshot above, which department currently has the largest team size?',
        options: [
          { id: 'A', text: 'Operations', marks: 0 },
          { id: 'B', text: 'Sales', marks: 2.5 },
          { id: 'C', text: 'Tech', marks: 0 },
        ],
      },
      {
        id: 'hr_s2_q2',
        tag: 'Talent Acquisition',
        visualType: 'funnel',
        visualTitle: 'Hiring Pipeline Bottleneck',
        visualSubtitle: 'Review the Hiring Pipeline Breakdown percentages in the terminal above',
        briefStats: [
          { label: 'Bottleneck Stage', value: 'Applications Screened' },
          { label: 'Next Funnel Step', value: 'Interviews Scheduled' },
        ],
        prompt:
          'Most candidates are stuck at the Applications Screened stage—what is the best immediate step for the HR team?',
        clue: 'Focus on moving shortlisted candidates from screening into active interview slots.',
        question:
          'Most candidates in the hiring pipeline are in the "Applications Screened" stage (60%), while only 25% have interviews scheduled. What is the best immediate step for the HR team?',
        options: [
          {
            id: 'A',
            title: 'Freeze Job Postings',
            text: 'Pause all job postings immediately',
            marks: 0,
          },
          {
            id: 'B',
            title: 'Schedule Panel Slots',
            text: 'Coordinate with hiring managers to schedule interviews for shortlisted candidates',
            marks: 2.5,
          },
          {
            id: 'C',
            title: 'Skip Interviews',
            text: 'Send offer letters before conducting interviews',
            marks: 0,
          },
        ],
      },
      {
        id: 'hr_s2_q3',
        tag: 'Employee Relations',
        visualType: 'growth',
        visualTitle: 'Operations Team Check-In Dip',
        visualSubtitle: 'Review the Operations department headcount in the terminal above',
        briefStats: [
          { label: 'Department', value: 'Operations Team' },
          { label: 'Observation', value: 'Drop in Weekly Check-Ins' },
        ],
        prompt:
          'The Operations team noticed a slight drop in weekly check-ins this month—what is the most constructive first step for an HR Executive?',
        clue: 'Start by listening to the team lead before issuing strict warnings.',
        question:
          'Operations has 35 employees and noticed a slight drop in weekly team check-ins this month. What is the most constructive first step for an HR Executive?',
        options: [
          {
            id: 'A',
            title: 'Pulse Check With Lead',
            text: 'Hold a quick pulse check-in with the team lead to understand workload or scheduling challenges',
            marks: 2.5,
          },
          {
            id: 'B',
            title: 'Issue Warning Letters',
            text: 'Issue formal warning letters to all 35 employees',
            marks: 0,
          },
          {
            id: 'C',
            title: 'Wait Until Appraisal',
            text: 'Ignore it until the annual appraisal cycle',
            marks: 0,
          },
        ],
      },
      {
        id: 'hr_s2_q4',
        tag: 'Resource Support',
        visualType: 'package',
        visualTitle: 'HR & Admin Onboarding Support',
        visualSubtitle: 'Check current HR & Admin headcount in the terminal above',
        briefStats: [
          { label: 'Department', value: 'HR & Admin' },
          { label: 'Incoming Next Week', value: '+3 Onboarding Interns' },
        ],
        prompt:
          'With 3 new interns joining HR & Admin next week, how many total people will be working in the department?',
        clue: 'Look up the current HR & Admin bar in the terminal above, then add the 3 incoming interns.',
        question:
          'HR & Admin currently has 15 staff members, and 3 interns are joining next week to help with campus onboarding. How many total people will be working in HR & Admin next week?',
        options: [
          { id: 'A', text: '12', marks: 0 },
          { id: 'B', text: '15', marks: 0 },
          { id: 'C', text: '18', marks: 2.5 },
        ],
      },
    ],
    section3: [
      {
        id: 'hr_s3_q1',
        tag: 'Data Privacy',
        visualType: 'gift',
        visualTitle: 'Confidential Payroll Inquiry',
        visualSubtitle: 'Request: Friend from Another Dept Asks for New Hire’s Salary',
        prompt: 'How should you respond to your colleague’s salary question?',
        clue: 'Employee compensation records are strictly confidential in HR.',
        question:
          'A friend from another department asks you to share the salary details of a newly hired colleague out of curiosity. How should you respond?',
        options: [
          {
            id: 'A',
            title: 'Share Verbal Estimate',
            text: 'Share an approximate figure verbally so there is no written record',
            marks: 0,
          },
          {
            id: 'B',
            title: 'Politely Decline',
            text: 'Politely decline and explain that employee salary details are confidential',
            marks: 3,
          },
          {
            id: 'C',
            title: 'Redirect to Payroll',
            text: 'Tell them to check with the payroll clerk directly',
            marks: 1,
          },
        ],
      },
      {
        id: 'hr_s3_q2',
        tag: 'Bias-Free Hiring',
        visualType: 'invoice',
        visualTitle: 'Campus Debrief Bias Alert',
        visualSubtitle: 'Panelist Wants to Reject Strong Candidate Based on Hometown',
        prompt: 'What should you do as the HR representative in the debrief?',
        clue: 'Selection decisions must be based on role competencies and structured rubric scores.',
        question:
          'During a campus interview debrief, a panelist wants to reject a strong candidate solely because they come from a non-metro city. What should you do as the HR representative?',
        options: [
          {
            id: 'A',
            title: 'Refocus on Rubric Scores',
            text: "Bring the discussion back to the candidate's rubric scores and communication skills",
            marks: 3,
          },
          {
            id: 'B',
            title: 'Accept Panelist Bias',
            text: "Quietly accept the panelist's preference to avoid disagreement",
            marks: 0,
          },
          {
            id: 'C',
            title: 'Hold Without Feedback',
            text: 'Put the candidate on hold without sharing feedback',
            marks: 1,
          },
        ],
      },
      {
        id: 'hr_s3_q3',
        tag: 'Candidate Experience',
        visualType: 'package',
        visualTitle: 'Double-Booked 2:00 PM Interview Slot',
        visualSubtitle: 'Both Candidates Arrived on Time Due to an Email Glitch',
        prompt: 'What is the best immediate action to handle both candidates?',
        clue: 'Acknowledge the mistake transparently and arrange a smooth, respectful solution for both candidates.',
        question:
          'Due to an email glitch, two candidates were accidentally given the same 2:00 PM interview slot. Both have arrived on time. What is the best action?',
        options: [
          {
            id: 'A',
            title: 'Apologize & Arrange Backup',
            text: 'Apologize sincerely, arrange a second panelist if available, or offer one candidate a priority slot with refreshments',
            marks: 3,
          },
          {
            id: 'B',
            title: 'Send One Home',
            text: 'Ask one candidate to go home and reapply next month',
            marks: 0,
          },
          {
            id: 'C',
            title: 'Leave Both Waiting',
            text: 'Let both candidates wait in the lobby without explaining why',
            marks: 1,
          },
        ],
      },
      {
        id: 'hr_s3_q4',
        tag: 'Employee Relations',
        visualType: 'funnel',
        visualTitle: 'Event Role Overlap Dispute',
        visualSubtitle: 'Two Junior Associates Complain Separately About Task Ownership',
        prompt: 'How should you resolve this role overlap?',
        clue: 'Facilitate a calm joint conversation to clarify role ownership.',
        question:
          'Two junior associates approach you separately complaining about overlapping responsibilities on a shared event. How should you handle this?',
        options: [
          {
            id: 'A',
            title: 'Joint Task Alignment',
            text: 'Bring both associates together to clearly map out who owns each task',
            marks: 3,
          },
          {
            id: 'B',
            title: 'Side With First Speaker',
            text: 'Agree with whoever spoke to you first and blame the other person',
            marks: 0,
          },
          {
            id: 'C',
            title: 'Cancel the Event',
            text: 'Cancel the event so neither of them has to work together',
            marks: 1,
          },
        ],
      },
    ],
  },
};

export const SURVEY_ITEMS = [
  {
    id: 'q1',
    section: 'Candidate Enjoyment & Preference',
    text: 'I found this assessment format to be engaging and enjoyable.',
  },
  {
    id: 'q2',
    section: 'Candidate Enjoyment & Preference',
    text: 'I prefer this assessment format over standard campus recruitment tests.',
  },
  {
    id: 'q3',
    section: 'Candidate Enjoyment & Preference',
    text: 'The challenge level of the questions matched my current skills.',
  },
  {
    id: 'q4',
    section: 'Perceived Fairness & Effectiveness',
    text: 'I felt this assessment gave me a fair opportunity to prove my actual skills.',
  },
  {
    id: 'q5',
    section: 'Perceived Fairness & Effectiveness',
    text: 'The content of the test felt highly relevant to the duties of a management trainee.',
  },
  {
    id: 'q6',
    section: 'Perceived Fairness & Effectiveness',
    text: 'I believe this format is an effective and reasonable way to evaluate candidates.',
  },
  {
    id: 'q7',
    section: 'Organizational Attractiveness',
    text: 'An assessment format like this makes a company more attractive to me as a potential employer.',
  },
  {
    id: 'q8',
    section: 'Organizational Attractiveness',
    text: 'I would speak positively about a company that uses this specific hiring process.',
  },
  {
    id: 'q9',
    section: 'Organizational Attractiveness',
    text: "This experience gave me a positive impression of the organization's culture.",
  },
  {
    id: 'q10',
    section: 'Clarity & Competence',
    text: 'The assessment gave me a clear idea of the types of data and scenarios I would handle in this job.',
  },
  {
    id: 'q11',
    section: 'Clarity & Competence',
    text: 'I felt I was competent enough to meet the demands of the situations presented.',
  },
  {
    id: 'q12',
    section: 'Clarity & Competence',
    text: 'The goals and instructions of the assessment were clearly defined.',
  },
];

export function getBadgeTier(totalScore) {
  if (totalScore >= 25) {
    return {
      tier: 'Top Strategist',
      color: '#0D9488',
      desc: 'Outstanding analytical precision and rock-solid ethical judgment across all three business rounds.',
    };
  }
  if (totalScore >= 18) {
    return {
      tier: 'Skilled Analyst',
      color: '#4A90E2',
      desc: 'Solid commercial reasoning and sound decision-making, with a few complex details left to sharpen.',
    };
  }
  if (totalScore >= 10) {
    return {
      tier: 'Developing Trainee',
      color: '#F59E0B',
      desc: 'You grasped the core business fundamentals, though several analytical and policy trade-offs need closer review.',
    };
  }
  return {
    tier: 'Needs Practice',
    color: '#64748B',
    desc: 'This attempt highlights clear gaps in quantitative analysis and policy application—a useful baseline to build from.',
  };
}
