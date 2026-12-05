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
      'Welcome to Talvexo! Today you face three real-world business challenges: Challenge 1 tests Marketing & Growth Aptitude, Challenge 2 tests Regional Sales & Brand Data Interpretation, and Challenge 3 tests Commercial Integrity & Sales Ethics. You have been allocated 4 Intel Tokens for the entire simulation—spend them wisely to unlock analyst clues on tough calls!',
    welcomeFinance:
      'Welcome to Talvexo! Today you face three real-world business challenges: Challenge 1 tests Financial & Margin Aptitude, Challenge 2 tests P&L & Liquidity Data Interpretation, and Challenge 3 tests Financial Governance & Reporting Ethics. You have been allocated 4 Intel Tokens for the entire simulation—spend them wisely to unlock analyst clues on tough calls!',
    welcomeHR:
      "Welcome to Talvexo's People & Culture team! Today you face three practical workplace challenges: Challenge 1 covers Workplace Coordination & People Ops, Challenge 2 covers People & Hiring Snapshots, and Challenge 3 covers Workplace Integrity & Employee Relations. You have 4 Intel Tokens for the entire simulation—spend them wisely to unlock clues on tough calls!",
  },
  rohanMarketing: {
    name: 'Rohan Mehta',
    role: 'Regional Sales Head',
    color: '#4A90E2',
    initials: 'RM',
    intro:
      'Our Tier-2 numbers and brand margins need sharp commercial calls. Show me how you analyze data and prioritize growth under pressure.',
  },
  rohanFinance: {
    name: 'Rohan Mehta',
    role: 'CFO Office Lead',
    color: '#4A90E2',
    initials: 'RM',
    intro:
      'We are at a critical point for working capital and CapEx allocation. Walk me through your analytical reasoning.',
  },
  rohanHR: {
    name: 'Rohan Nair',
    role: 'HR Operations Lead',
    color: '#4A90E2',
    initials: 'RN',
    intro:
      'Welcome to the People & Operations desk! Let us handle onboarding schedules, hiring pipelines, and team coordination.',
  },
  ananya: {
    name: 'Ananya Iyer',
    role: 'Ethics & Compliance Lead',
    color: '#F59E0B',
    initials: 'AI',
    intro:
      'This challenge tests Commercial & Governance Integrity—how you protect company standards when business targets create pressure.',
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
        desc: 'Challenge 1 completed: Marketing & Growth Aptitude.',
      },
      2: {
        title: 'Market Diagnostician',
        desc: 'Challenge 2 completed: Regional Sales & Brand Data Interpretation.',
      },
      3: {
        title: 'Compliance Decision-Maker',
        desc: 'Challenge 3 completed: Commercial Integrity & Sales Ethics.',
      },
    },
    section1: [
      {
        id: 'M_S1_Q1',
        tag: 'Oral Care Division • Growth Projection',
        briefStats: ['Month 1: ₹10,00,000', 'Growth: +20% / mo', 'Target: Month 3'],
        clue: 'Rohan’s Note: Compounded growth means Month 2 is 20% higher than Month 1 (₹12L), and Month 3 grows another 20% on top of Month 2’s base—not Month 1’s.',
        question:
          'Talvexo FMCG launched an herbal facewash in 5 metro cities with Month 1 sales of ₹10,00,000. If monthly sales grow at a compounded rate of 20% per month, what will the sales be in Month 3?',
        options: [
          { id: 'A', text: '₹14,00,000', marks: 0 },
          { id: 'B', text: '₹14,40,000', marks: 2 },
          { id: 'C', text: '₹12,40,000', marks: 0 },
        ],
      },
      {
        id: 'M_S1_Q2',
        tag: 'Beverage Division • Acquisition Cost',
        briefStats: ['Spend: ₹4,50,000', 'Clicks: 60,000', 'Conversion: 2.5%'],
        clue: 'Rohan’s Note: First calculate paying customers (2.5% of 60,000 = 1,500 customers), then divide total campaign spend by paying customers—not total clicks.',
        question:
          'A digital campaign for Talvexo’s new energy drink spent ₹4,50,000 and generated 60,000 website clicks, of which 2.5% converted into paying customers. What is the Customer Acquisition Cost (CAC)?',
        options: [
          { id: 'A', text: '₹300', marks: 2 },
          { id: 'B', text: '₹180', marks: 0 },
          { id: 'C', text: '₹250', marks: 0 },
        ],
      },
      {
        id: 'M_S1_Q3',
        tag: 'Edible Oils Division • Discount Break-Even',
        briefStats: ['Price: ₹200', 'Var. Cost: ₹140', 'Discount: 10%'],
        clue: 'Rohan’s Note: Current contribution is ₹60/pack × 30,000 = ₹18,00,000. A 10% price cut drops selling price to ₹180, shrinking unit contribution to ₹40.',
        question:
          'Talvexo sells a 1-liter cooking oil pack to distributors at ₹200 with a variable cost of ₹140 per pack (current volume: 30,000 packs/month). If you offer a 10% price discount, how many packs must be sold monthly just to maintain the current total contribution?',
        options: [
          { id: 'A', text: '35,000 packs', marks: 0 },
          { id: 'B', text: '45,000 packs', marks: 2 },
          { id: 'C', text: '40,000 packs', marks: 0 },
        ],
      },
      {
        id: 'M_S1_Q4',
        tag: 'Hair Care Division • Rural Sachet Sizing',
        briefStats: ['10L Households', '50% Penetration', '20% Share @ ₹6'],
        clue: 'Rohan’s Note: Active buyers = 5,00,000 households × 4 sachets = 20,00,000 total market sachets. Multiply by Talvexo’s 20% share (4,00,000) and ₹6 realization.',
        question:
          'In a target district of 10,00,000 households, 50% buy shampoo sachets, averaging 4 sachets per month. If Talvexo captures a 20% market share at a net realization of ₹6 per sachet, what is the monthly revenue?',
        options: [
          { id: 'A', text: '₹24,00,000', marks: 2 },
          { id: 'B', text: '₹30,00,000', marks: 0 },
          { id: 'C', text: '₹18,00,000', marks: 0 },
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
        clue: 'Rohan’s Note: A 3x incremental return on ₹15L adds ₹45L in new sales on top of East Zone’s existing ₹210L baseline.',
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
        clue: 'Rohan’s Note: Protect where 70% of your revenue lives right now using value-added trade incentives rather than abandoning core segments or slashing prices blindly.',
        question:
          'According to the Customer Segment Revenue Share chart, Urban Mid (40%) and Tier-2 Towns (30%) generate 70% of total company revenue. Which commercial initiative best protects this core revenue base against local price competitors?',
        options: [
          {
            id: 'A',
            text: 'Shift 80% of national advertising spend exclusively into Rural markets where current share is 12%.',
            marks: 0,
          },
          {
            id: 'B',
            text: 'Launch multi-pack value bundles and retailer loyalty rebates tailored specifically to Urban Mid and Tier-2 stores.',
            marks: 2,
          },
          {
            id: 'C',
            text: 'Discontinue all mid-tier SKUs and focus solely on Urban Premium shoppers.',
            marks: 0,
          },
        ],
      },
      {
        id: 'M_S2_Q3',
        tag: 'Organic Tea Launch • Marketing Mix (4Ps)',
        clue: 'Rohan’s Note: In FMCG, lowering the cash outlay barrier via smaller pack sizes (sachets/trial pouches) unlocks Tier-2 trial without eroding flagship metro pricing.',
        question:
          'Talvexo’s organic green tea sells briskly in metro supermarkets, but Tier-2 shoppers hesitate to buy the ₹450 glass jar for a first-time trial. Which Marketing Mix adjustment directly solves this trial barrier without hurting metro brand equity?',
        options: [
          {
            id: 'A',
            text: 'Introduce a ₹49 trial pouch (Product & Pricing) for Tier-2 kirana stores while keeping the ₹450 flagship jar intact.',
            marks: 2,
          },
          {
            id: 'B',
            text: 'Permanently slash the ₹450 jar price to ₹220 across all metro supermarkets.',
            marks: 0,
          },
          {
            id: 'C',
            text: 'Increase television celebrity endorsements while keeping only the ₹450 jar size.',
            marks: 0,
          },
        ],
      },
      {
        id: 'M_S2_Q4',
        tag: 'Digestive Biscuits • STP Framework',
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
        clue: 'Rohan’s Note: Premium differentiation only holds at the point of sale if shoppers immediately see why the product costs 15% more than budget rivals.',
        question:
          'Rivals in the packaged juice aisle compete on "lowest price per liter." Talvexo positions its new cold-pressed juice around "100% farm-traceable fruit with zero added preservatives" at a 15% price premium. What execution priority is critical for this positioning to succeed?',
        options: [
          {
            id: 'A',
            text: 'Secure eye-level retail shelf placement with clear front-of-pack quality proof points that justify the 15% premium.',
            marks: 2,
          },
          {
            id: 'B',
            text: 'Match competitor weekend discounts every week so the price premium disappears.',
            marks: 0,
          },
          {
            id: 'C',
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
        clue: 'Ananya’s Compliance Brief: Informal side-agreements to take back unsold stock ("channel stuffing") distort revenue recognition, while legitimate policy-backed incentives protect both integrity and sales.',
        question:
          'It is the final two days of Q3, and your territory is ₹6,00,000 short of its quarterly target. A major distributor offers to place an immediate ₹6,50,000 order for Talvexo body wash—provided you verbally promise to take back unsold stock as "transit damaged returns" in Week 1 of Q4 without penalty. What do you do?',
        options: [
          {
            id: 'A',
            text: 'Process the order under standard billing terms while keeping a private note to honor the return promise next month so the team hits its Q3 bonus.',
            marks: 0,
          },
          {
            id: 'B',
            text: 'Decline the informal return guarantee and offer a smaller, policy-approved Q3 display incentive based on realistic sell-through, even if the territory finishes slightly below target.',
            marks: 4,
          },
          {
            id: 'C',
            text: 'Forward the distributor’s conditional request to the Regional Finance Controller for formal written evaluation, allowing the Q3 billing cutoff to pass without closing a deal.',
            marks: 2,
          },
        ],
      },
      {
        id: 'M_S3_Q2',
        tag: 'North Zone Health Foods • Packaging Compliance',
        clue: 'Ananya’s Compliance Brief: Consumer trust requires accurate front-of-pack claims, but commercial agility favors a fast corrective labeling fix over abandoning the entire festive season.',
        question:
          'Days before launching Talvexo’s new protein bar, a quality check shows actual protein is 11.2g per bar, whereas 40,000 printed wrappers state "12g High Protein" (within broad regulatory tolerance, though slightly below the bold front claim). Reprinting wrappers will miss the festive retail window. What do you recommend?',
        options: [
          {
            id: 'A',
            text: 'Dispatch the festive batch immediately with existing wrappers since it falls within general tolerance limits, and revise the artwork for the next print run.',
            marks: 0,
          },
          {
            id: 'B',
            text: 'Hold dispatch for 3 days to apply compliant corrective nutrition stickers over the front claim before shipping to retailers.',
            marks: 4,
          },
          {
            id: 'C',
            text: 'Cancel the festive launch altogether until brand-new wrappers are manufactured from scratch, ceding shelf space to competitors.',
            marks: 2,
          },
        ],
      },
      {
        id: 'M_S3_Q3',
        tag: 'South Zone Trade Marketing • Vendor Evaluation',
        clue: 'Ananya’s Compliance Brief: During an active tender, even keeping a vendor gift unopened or donating it internally leaves an undisclosed conflict of interest—transparent return and logging are required.',
        question:
          'You are scoring final bids from three event agencies for Talvexo’s annual dealer summit. Agency X—a strong contender—delivers an expensive smartwatch to your home address with a festive greeting card the evening before final selection. How do you respond?',
        options: [
          {
            id: 'A',
            text: 'Keep the watch sealed in a drawer until after the tender closes so it does not affect your judgment, and score all three agencies strictly on merit.',
            marks: 0,
          },
          {
            id: 'B',
            text: 'Return the smartwatch to Agency X immediately citing Talvexo’s gift policy, and formally log the incident with Ethics & Compliance before submitting your bid scores.',
            marks: 4,
          },
          {
            id: 'C',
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
        desc: 'Challenge 1 completed: Financial & Margin Aptitude.',
      },
      2: {
        title: 'Statement Analyst',
        desc: 'Challenge 2 completed: P&L & Liquidity Data Interpretation.',
      },
      3: {
        title: 'Governance Auditor',
        desc: 'Challenge 3 completed: Financial Governance & Reporting Ethics.',
      },
    },
    section1: [
      {
        id: 'F_S1_Q1',
        tag: 'Corporate Treasury • Debt Repayment',
        briefStats: ['Principal: ₹25L', 'Rate: 12% Simple', 'Tenure: 2 Years'],
        clue: 'Rohan’s Note: Simple interest = Principal × Rate × Time (₹25L × 12% × 2 = ₹6L). Add that interest back to the ₹25L principal for total maturity repayment.',
        question:
          'Talvexo borrowed ₹25,00,000 at 12% per annum simple interest for 2 years to upgrade a packaging line. What is the total repayment amount (principal + interest) at maturity?',
        options: [
          { id: 'A', text: '₹28,00,000', marks: 0 },
          { id: 'B', text: '₹31,00,000', marks: 2 },
          { id: 'C', text: '₹31,36,000', marks: 0 },
        ],
      },
      {
        id: 'F_S1_Q2',
        tag: 'Home Care Plant • CapEx Break-Even',
        briefStats: ['CapEx: ₹36,00,000', 'Price: ₹30 / bar', 'Var. Cost: ₹18 / bar'],
        clue: 'Rohan’s Note: Unit contribution is ₹30 − ₹18 = ₹12 per detergent bar. Divide the ₹36,00,000 fixed machinery outlay by ₹12 per unit.',
        question:
          'Talvexo invests ₹36,00,000 in automated machinery for a new detergent bar. Each bar sells to distributors at ₹30, with raw material and packaging costs of ₹18 per bar. How many units must be sold to break even on the machinery investment?',
        options: [
          { id: 'A', text: '3,00,000 units', marks: 2 },
          { id: 'B', text: '2,00,000 units', marks: 0 },
          { id: 'C', text: '1,20,000 units', marks: 0 },
        ],
      },
      {
        id: 'F_S1_Q3',
        tag: 'Beverage Bottling Line • Bottleneck Contribution',
        briefStats: ['Cap: 8,000 hrs', 'SKU A: ₹24 / 0.4h', 'SKU B: ₹18 / 0.25h'],
        clue: 'Rohan’s Note: When machine hours are the constraint, rank products by Contribution per Machine Hour (SKU A = ₹24 ÷ 0.4; SKU B = ₹18 ÷ 0.25).',
        question:
          'Factory line capacity is capped at 8,000 machine hours this month. SKU A yields ₹24 contribution per unit and takes 0.4 machine hours; SKU B yields ₹18 contribution per unit and takes 0.25 machine hours. Which SKU maximizes total profit under the bottleneck?',
        options: [
          { id: 'A', text: 'SKU A (₹60/hr)', marks: 0 },
          { id: 'B', text: 'SKU B (₹72/hr)', marks: 2 },
          {
            id: 'C',
            text: 'Both yield identical contribution per machine hour',
            marks: 0,
          },
        ],
      },
      {
        id: 'F_S1_Q4',
        tag: 'Modern Trade Channel • Credit Extension Cost',
        briefStats: ['Sales: ₹3.6 Cr', 'Credit: +30 Days', 'Cost of Debt: 10%'],
        clue: 'Rohan’s Note: Daily sales = ₹3,60,00,000 ÷ 360 = ₹1,00,000/day. An extra 30 days ties up ₹30,00,000 in working capital, financed at 10% p.a.',
        question:
          'To onboard a national supermarket chain, Talvexo extends credit terms from 30 days to 60 days on annual sales of ₹3,60,00,000 (360-day year). If Talvexo’s short-term borrowing cost is 10% p.a., what is the annual financing cost of this credit extension?',
        options: [
          { id: 'A', text: '₹6,00,000', marks: 0 },
          { id: 'B', text: '₹3,00,000', marks: 2 },
          { id: 'C', text: '₹1,50,000', marks: 0 },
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
        clue: 'Rohan’s Note: Compare the percentage-of-revenue changes in the P&L table: OpEx stayed flat around ~24%, whereas COGS jumped 3 percentage points.',
        question:
          'Looking at the Comparative P&L table, Net Profit fell from ₹87L in Q3 to ₹80.6L in Q4 despite revenue rising to ₹620L. What is the primary financial cause of this profit contraction?',
        options: [
          {
            id: 'A',
            text: 'A 300-basis-point surge in COGS as a percentage of revenue (from 60% to 63%), compressing gross margin.',
            marks: 2,
          },
          {
            id: 'B',
            text: 'Excessive interest expense from high Debt-to-Equity leverage.',
            marks: 0,
          },
          {
            id: 'C',
            text: 'Uncontrolled Operating Expense growth, which doubled in Q4.',
            marks: 0,
          },
        ],
      },
      {
        id: 'F_S2_Q2',
        tag: 'Ratio Cards • Liquidity Risk Diagnosis',
        clue: 'Rohan’s Note: Current Ratio measures short-term liquidity (Current Assets vs. Current Liabilities), and rising Inventory Days means stock is converting to cash slower.',
        question:
          'Looking at the Ratio Cards, Talvexo’s Current Ratio is 1.15x (below the 1.50x industry benchmark) while Inventory Days jumped from 52 to 68 days. What immediate risk does this signal?',
        options: [
          {
            id: 'A',
            text: 'Cash is increasingly locked in slow-moving inventory, tightening short-term liquidity to meet near-term payables.',
            marks: 2,
          },
          {
            id: 'B',
            text: 'The company holds too much idle cash and should immediately issue a special dividend.',
            marks: 0,
          },
          {
            id: 'C',
            text: 'Long-term insolvency caused by excessive long-term debt.',
            marks: 0,
          },
        ],
      },
      {
        id: 'F_S2_Q3',
        tag: 'Supply Chain Finance • Working Capital',
        clue: 'Rohan’s Note: Healthy working capital optimization accelerates cash inflows from receivables and slow inventory without defaulting on vendor payables.',
        question:
          'A regional distribution hub has ₹1.2 crore tied up in excess safety stock and overdue distributor receivables. Which action improves short-term cash flow without harming supplier relationships?',
        options: [
          {
            id: 'A',
            text: 'Offer early-payment cash discounts to distributors and run targeted clearance schemes on slow-moving SKUs.',
            marks: 2,
          },
          {
            id: 'B',
            text: 'Use short-term bank overdraft funds to acquire long-term warehouse real estate.',
            marks: 0,
          },
          {
            id: 'C',
            text: 'Delay paying raw material suppliers by 90 days past agreed contract terms.',
            marks: 0,
          },
        ],
      },
      {
        id: 'F_S2_Q4',
        tag: 'Warehouse Automation • Capital Budgeting',
        clue: 'Rohan’s Note: When ranking mutually exclusive projects of different scales, Net Present Value (NPV) measures actual rupee wealth added to the firm.',
        question:
          'The CFO is evaluating two mutually exclusive warehouse automation projects. Project Alpha has an NPV of +₹42L and IRR of 16%; Project Beta has an NPV of +₹58L and IRR of 14.5% (both exceed Talvexo’s 11% cost of capital). Under standard corporate finance rules, which project should you recommend?',
        options: [
          {
            id: 'A',
            text: 'Project Beta, because maximizing Net Present Value (+₹58L) directly maximizes firm value.',
            marks: 2,
          },
          {
            id: 'B',
            text: 'Project Alpha, because a higher IRR always creates more rupee wealth regardless of project scale.',
            marks: 0,
          },
          {
            id: 'C',
            text: 'Reject both projects because their IRRs are below 20%.',
            marks: 0,
          },
        ],
      },
      {
        id: 'F_S2_Q5',
        tag: 'Balance Sheet Impact • Ratio Mechanics',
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
        clue: 'Ananya’s Governance Brief: Never hide accounting errors off-ledger; escalate internally first with a documented audit trail and formal vendor debit note.',
        question:
          'During your first month in Corporate Finance, you uncover that a logistics vendor invoice of ₹3,00,000 was accidentally approved and paid twice last week. Your reporting manager signed off on both vouchers without noticing, and year-end audit prep starts tomorrow. What is your immediate step?',
        options: [
          {
            id: 'A',
            text: 'Quietly adjust next month’s vendor ledger to deduct ₹3,00,000 from future bills without raising an error log so your manager is protected during the audit.',
            marks: 0,
          },
          {
            id: 'B',
            text: 'Document the duplicate voucher numbers clearly, alert your reporting manager privately with a recovery plan to issue a formal debit note to the vendor, and log the adjustment in the audit trail.',
            marks: 4,
          },
          {
            id: 'C',
            text: 'Bypass your reporting manager and email the external statutory auditors directly before verifying whether the vendor has already initiated a refund.',
            marks: 2,
          },
        ],
      },
      {
        id: 'F_S3_Q2',
        tag: 'Plant Operations • Expense Classification',
        clue: 'Ananya’s Governance Brief: Under Ind AS / IFRS, routine repairs and maintenance are period operating expenses—capitalizing them or omitting incurred invoices violates accounting standards.',
        question:
          'During an operational budget review at a bottling plant, a Business Unit Head asks you to classify ₹18,00,000 of routine annual machinery servicing expenses as "Capital Expenditure (CapEx)" so the cost is depreciated over 5 years instead of hitting the current operating statement. How do you handle this?',
        options: [
          {
            id: 'A',
            text: 'Reclassify the ₹18,00,000 as CapEx for the current reporting cycle to support the plant’s operating margin, and plan to reverse the entry gradually next year.',
            marks: 0,
          },
          {
            id: 'B',
            text: 'Decline the CapEx reclassification citing accounting standards, present the accurate operating margin transparently, and highlight legitimate discretionary cost deferrals if savings are needed.',
            marks: 4,
          },
          {
            id: 'C',
            text: 'Hold back the ₹18,00,000 invoice from the current ledger until the next accounting period so neither operating expenses nor CapEx rules are affected.',
            marks: 2,
          },
        ],
      },
      {
        id: 'F_S3_Q3',
        tag: 'Strategy Desk • Confidential M&A Data',
        clue: 'Ananya’s Governance Brief: Unannounced M&A activity is material non-public information—even a subtle hint or conditional confirmation constitutes selective disclosure.',
        question:
          'You are building the valuation model for Talvexo’s confidential acquisition of a regional snack brand (to be announced next week). A close college friend—who works as an equity research analyst—messages you asking if rumors about Talvexo acquiring a snack company are true. What do you do?',
        options: [
          {
            id: 'A',
            text: 'Give a subtle hint that "next week’s announcement will be exciting" without sharing exact valuation numbers so you haven’t leaked confidential documents.',
            marks: 0,
          },
          {
            id: 'B',
            text: 'Neither confirm nor deny any market rumors, state clearly that company policy prohibits commenting on corporate developments, and keep all valuation files encrypted.',
            marks: 4,
          },
          {
            id: 'C',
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
        desc: 'Smoothly handled onboarding batches, offer tracking, and interview scheduling.',
      },
      2: {
        title: 'Talent Insights Specialist',
        desc: 'Interpreted workforce headcount and hiring pipeline snapshots with clarity.',
      },
      3: {
        title: 'Fairness & Culture Champion',
        desc: 'Upheld confidentiality, bias-free hiring, and constructive employee relations.',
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
        briefStats: ['18 New Trainees', 'Max 6 per Batch'],
        question:
          '18 new management trainees are joining on Monday. Each orientation batch can accommodate 6 trainees in the conference room. How many batches are needed so everyone completes orientation on Day 1?',
        clue: 'Divide total new joiners (18) by the maximum room capacity per batch (6).',
        options: [
          { id: 'A', text: '2 batches', marks: 0 },
          { id: 'B', text: '3 batches', marks: 2 },
          { id: 'C', text: '4 batches', marks: 0 },
        ],
      },
      {
        id: 'hr_s1_q2',
        tag: 'Campus Hiring',
        briefStats: ['20 Offers Sent', '15 Accepted • 2 Declined'],
        question:
          'Out of 20 campus offers rolled out last week, 15 candidates have accepted and 2 have declined. How many candidates still need a follow-up call before Friday?',
        clue: 'Subtract both accepted (15) and declined (2) offers from the 20 total offers.',
        options: [
          { id: 'A', text: '3 candidates', marks: 2 },
          { id: 'B', text: '5 candidates', marks: 0 },
          { id: 'C', text: '7 candidates', marks: 0 },
        ],
      },
      {
        id: 'hr_s1_q3',
        tag: 'HR Policy',
        briefStats: ['2 Casual Leaves / Month', '1 Used in Jan • 0 in Feb'],
        question:
          'An employee receives 2 casual leaves per month. If they took 1 leave in January and 0 leaves in February, how many casual leaves do they have available at the start of March?',
        clue: 'Total earned in Jan & Feb is 4 leaves; subtract the 1 leave already taken.',
        options: [
          { id: 'A', text: '2 leaves', marks: 0 },
          { id: 'B', text: '3 leaves', marks: 2 },
          { id: 'C', text: '4 leaves', marks: 0 },
        ],
      },
      {
        id: 'hr_s1_q4',
        tag: 'Interview Coordination',
        briefStats: ['Start: 10:00 AM', '4 Slots × 20m + 10m Buffer'],
        question:
          'You need to schedule 4 back-to-back candidate interviews starting at 10:00 AM. Each interview lasts 20 minutes, with a 10-minute buffer between interviews. What time will the 4th interview finish?',
        clue: '4 interviews (80 mins) + 3 gaps between them (30 mins) = 110 minutes total after 10:00 AM.',
        options: [
          { id: 'A', text: '11:40 AM', marks: 0 },
          { id: 'B', text: '11:50 AM', marks: 2 },
          { id: 'C', text: '12:00 PM', marks: 0 },
        ],
      },
    ],
    section2: [
      {
        id: 'hr_s2_q1',
        tag: 'Workforce Overview',
        question:
          'Looking at the Department Headcount snapshot above, which department currently has the largest team size?',
        clue: 'Compare the four department bars—Sales stands at 45 employees.',
        options: [
          { id: 'A', text: 'Operations', marks: 0 },
          { id: 'B', text: 'Sales', marks: 2.5 },
          { id: 'C', text: 'Tech', marks: 0 },
        ],
      },
      {
        id: 'hr_s2_q2',
        tag: 'Talent Acquisition',
        question:
          'Most candidates in the hiring pipeline are in the "Applications Screened" stage (60%), while only 25% have interviews scheduled. What is the best immediate step for the HR team?',
        clue: 'Focus on moving shortlisted candidates from screening into active interview slots.',
        options: [
          {
            id: 'A',
            text: 'Pause all job postings immediately',
            marks: 0,
          },
          {
            id: 'B',
            text: 'Coordinate with hiring managers to schedule interviews for shortlisted candidates',
            marks: 2.5,
          },
          {
            id: 'C',
            text: 'Send offer letters before conducting interviews',
            marks: 0,
          },
        ],
      },
      {
        id: 'hr_s2_q3',
        tag: 'Employee Relations',
        question:
          'Operations has 35 employees and noticed a slight drop in weekly team check-ins this month. What is the most constructive first step for an HR Executive?',
        clue: 'Start by listening to the team lead before issuing strict warnings.',
        options: [
          {
            id: 'A',
            text: 'Hold a quick pulse check-in with the team lead to understand workload or scheduling challenges',
            marks: 2.5,
          },
          {
            id: 'B',
            text: 'Issue formal warning letters to all 35 employees',
            marks: 0,
          },
          {
            id: 'C',
            text: 'Ignore it until the annual appraisal cycle',
            marks: 0,
          },
        ],
      },
      {
        id: 'hr_s2_q4',
        tag: 'Resource Support',
        question:
          'HR & Admin currently has 15 staff members, and 3 interns are joining next week to help with campus onboarding. How many total people will be working in HR & Admin next week?',
        clue: 'Add the 3 incoming interns to the existing 15 HR & Admin staff.',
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
        question:
          'A friend from another department asks you to share the salary details of a newly hired colleague out of curiosity. How should you respond?',
        clue: 'Employee compensation records are strictly confidential in HR.',
        options: [
          {
            id: 'A',
            text: 'Share an approximate figure verbally so there is no written record',
            marks: 0,
          },
          {
            id: 'B',
            text: 'Politely decline and explain that employee salary details are confidential',
            marks: 3,
          },
          {
            id: 'C',
            text: 'Tell them to check with the payroll clerk directly',
            marks: 1,
          },
        ],
      },
      {
        id: 'hr_s3_q2',
        tag: 'Bias-Free Hiring',
        question:
          'During a campus interview debrief, a panelist wants to reject a strong candidate solely because they come from a non-metro city. What should you do as the HR representative?',
        clue: 'Selection decisions must be based on role competencies and structured rubric scores.',
        options: [
          {
            id: 'A',
            text: "Bring the discussion back to the candidate's rubric scores and communication skills",
            marks: 3,
          },
          {
            id: 'B',
            text: "Quietly accept the panelist's preference to avoid disagreement",
            marks: 0,
          },
          {
            id: 'C',
            text: 'Put the candidate on hold without sharing feedback',
            marks: 1,
          },
        ],
      },
      {
        id: 'hr_s3_q3',
        tag: 'Candidate Experience',
        question:
          'Due to an email glitch, two candidates were accidentally given the same 2:00 PM interview slot. Both have arrived on time. What is the best action?',
        clue: 'Acknowledge the mistake transparently and arrange a smooth, respectful solution for both candidates.',
        options: [
          {
            id: 'A',
            text: 'Apologize sincerely, arrange a second panelist if available, or offer one candidate a priority slot with refreshments',
            marks: 3,
          },
          {
            id: 'B',
            text: 'Ask one candidate to go home and reapply next month',
            marks: 0,
          },
          {
            id: 'C',
            text: 'Let both candidates wait in the lobby without explaining why',
            marks: 1,
          },
        ],
      },
      {
        id: 'hr_s3_q4',
        tag: 'Employee Relations',
        question:
          'Two junior associates approach you separately complaining about overlapping responsibilities on a shared event. How should you handle this?',
        clue: 'Facilitate a calm joint conversation to clarify role ownership.',
        options: [
          {
            id: 'A',
            text: 'Bring both associates together to clearly map out who owns each task',
            marks: 3,
          },
          {
            id: 'B',
            text: 'Agree with whoever spoke to you first and blame the other person',
            marks: 0,
          },
          {
            id: 'C',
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
    id: 'attn_check',
    section: 'Data Quality Check',
    text: 'To confirm you are reading carefully, please select "4" for this statement.',
    expectedValue: 4,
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
