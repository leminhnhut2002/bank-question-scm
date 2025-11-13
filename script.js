/* ====== QUIZ AND TEST SCRIPT ====== */

const questions = [
    {
    question: " unit 1 Global procurement is also known as:",
    options: ["Global logistics", "Global sourcing", "Global trading", "Global manufacturing"],
    correct: 1 // B
  },
  {
    question: "The main goal of global procurement is to:",
    options: ["Expand production lines", "Find the most cost-effective supply location", "Increase labor costs", "Reduce domestic suppliers"],
    correct: 1 // B
  },
  {
    question: "Which is not a critical function of global procurement?",
    options: ["Seeking new suppliers", "Establishing supplier databases", "Reducing customer service", "Capital acquisition"],
    correct: 2 // C
  },
  {
    question: "An advantage of global sourcing is:",
    options: ["Higher logistics costs", "Access to cheaper labor and skilled workforce", "Lower production capacity", "Lack of technology"],
    correct: 1 // B
  },
  {
    question: "A disadvantage of global sourcing is:",
    options: ["Strong supply base", "Financial and political risks", "Shorter lead time", "Better product quality"],
    correct: 1 // B
  },
  {
    question: "ISO 9000 and ISO 14000 are examples of:",
    options: ["Marketing standards", "Quality standards", "Contract clauses", "Supplier awards"],
    correct: 1 // B
  },
  {
    question: "A major benefit of global procurement is:",
    options: ["Increasing costs", "Broadening the supply base", "Narrowing supplier selection", "Reducing competition"],
    correct: 1 // B
  },
  {
    question: "Procurement risk refers to:",
    options: ["Any profit from investment", "Chance of failure to purchase essential goods or services", "Supplier success", "Currency appreciation"],
    correct: 1 // B
  },
  {
    question: "Financial risks mainly arise from:",
    options: ["Employee turnover", "Exchange rate and inflation changes", "Customer complaints", "Poor leadership"],
    correct: 1 // B
  },
  {
    question: "If $1.50 = €1.00 and changes to $1.65 = €1.00, who loses?",
    options: ["German supplier", "U.S. buyer", "Both equally", "Neither"],
    correct: 1 // B
  },
  {
    question: "When USD strengthens to $1.40 = €1.00, the U.S. buyer pays:",
    options: ["Less in dollars", "More in dollars", "Same amount", "Extra tax"],
    correct: 0 // A
  },
  {
    question: "A pegged currency means:",
    options: ["Floating freely", "Exchange rate fixed by the host country", "Set by IMF", "No government control"],
    correct: 1 // B
  },
  {
    question: "Hedging in procurement is used to:",
    options: ["Increase cost", "Protect against currency risk", "Delay payments", "Increase interest"],
    correct: 1 // B
  },
  {
    question: "Inflation risk affects:",
    options: ["Employee morale", "Cost structure and supplier stability", "Supplier contracts only", "Product design"],
    correct: 1 // B
  },
  {
    question: "One way to treat inflation risk is:",
    options: ["Long-term contracts with locked price", "Ignoring price changes", "Using only local suppliers", "Reducing order volume"],
    correct: 0 // A
  },
  {
    question: "Cultural risk occurs when:",
    options: ["Employees work overtime", "Different business customs cause misunderstanding", "Laws are the same", "Customers agree too fast"],
    correct: 1 // B
  },
  {
    question: "In the case study, John misread 'Hai' from the Japanese CEO because:",
    options: ["'Hai' means agreement", "It means acknowledgment, not commitment", "It means 'No'", "It was a joke"],
    correct: 1 // B
  },
  {
    question: "Contract risk includes all except:",
    options: ["Price and payment", "Product color", "Delivery", "Inspection"],
    correct: 1 // B
  },
  {
    question: "A fixed contract has:",
    options: ["No delivery schedule", "Fixed price and volume", "Unlimited changes", "Open payment terms"],
    correct: 1 // B
  },
  {
    question: "Offer and acceptance form the base of a:",
    options: ["Legally binding contract", "Marketing plan", "Purchase order", "Quotation"],
    correct: 0 // A
  },
  {
    question: "Consideration in a contract means:",
    options: ["Exchange of value between parties", "Free service", "Penalty clause", "Verbal agreement"],
    correct: 0 // A
  },
  {
    question: "Legal age is required to:",
    options: ["Work abroad", "Sign a binding contract", "Apply for tender", "Be a supplier"],
    correct: 1 // B
  },
 
{
  question: "A Bill of Lading is issued by:",
  options: ["Carrier or shipping company", "Buyer", "Customs office", "Bank"],
  correct: 0 // A
},
{
  question: "The Bill of Lading represents:",
  options: ["Ownership and transport document", "Proof of insurance", "Packing list", "Price invoice"],
  correct: 0 // A
},
{
  question: "The Pro-forma Invoice is used for:",
  options: ["Preliminary quotation before shipment", "Customs clearance", "Official payment", "Insurance claim"],
  correct: 0 // A
},
{
  question: "The Packing List shows:",
  options: ["Details of quantity and packaging", "Product price", "Delivery date only", "Supplier contract terms"],
  correct: 0 // A
},
{
  question: "Certificate of Origin identifies:",
  options: ["Product quality", "Country where the goods are made", "Importer’s address", "Mode of transport"],
  correct: 1 // B
},
{
  question: "Certificate of Conformity proves that:",
  options: ["Seller has paid duty", "Product meets standards or specifications", "Supplier has a license", "Shipment is complete"],
  correct: 1 // B
},
{
  question: "Loss and Damage are part of:",
  options: ["Shipping claims", "Supplier audits", "Financial reports", "Logistics planning"],
  correct: 0 // A
},
{
  question: "Known Loss occurs when:",
  options: ["Carrier acknowledges damage immediately", "Buyer finds loss later", "Customs detects error", "Invoice is missing"],
  correct: 0 // A
},
{
  question: "Concealed Loss means:",
  options: ["Damage discovered after delivery", "Loss before loading", "Insurance approval", "Loss at warehouse"],
  correct: 0 // A
},
{
  question: "Reasonable time for delivery is based on:",
  options: ["Invoice date", "Comparison between actual and normal transit time", "Shipment value", "Product cost"],
  correct: 1 // B
},
{
  question: "Incoterms 2020 define:",
  options: ["Responsibilities between buyer and seller in shipping", "Product specifications", "Legal age of contractor", "Customs taxes"],
  correct: 0 // A
},
{
  question: "EXW means:",
  options: ["Goods available at seller’s premises", "Seller pays all transport", "Buyer pays no cost", "Delivered at port"],
  correct: 0 // A
},
{
  question: "DDP means:",
  options: ["Seller delivers goods with all costs and duties paid", "Buyer pays insurance", "Seller pays none", "Buyer picks up goods"],
  correct: 0 // A
},
{
  question: "Customs inspection ensures:",
  options: ["Fast shipping", "Compliance with import regulations", "Supplier certification", "Correct labeling only"],
  correct: 1 // B
},
{
  question: "Antidumping duty is applied when:",
  options: ["Prices are too high", "Goods sold below fair value to harm domestic industry", "Import taxes are low", "Currency weakens"],
  correct: 1 // B
},
{
  question: "The Harmonized Tariff Schedule (HTS) is used to:",
  options: ["Classify goods for duty calculation", "Record invoices", "Set packaging standards", "Evaluate supplier quality"],
  correct: 0 // A
},
{
  question: "One key social and labor issue in procurement is:",
  options: ["Trade balance", "Fair wages and working conditions", "Price inflation", "Technology change"],
  correct: 1 // B
},
{
  question: "Volume shortage, late delivery, and quality issues are:",
  options: ["Supply risks", "Cultural risks", "Financial risks", "Inflation risks"],
  correct: 0 // A
},
{
  question: "Imperial and metric size difference can lead to:",
  options: ["Production errors due to mismatched measurements", "Lower cost", "Currency losses", "Faster delivery"],
  correct: 0 // A
},
{
  question: "Buffer stock helps mitigate:",
  options: ["Financial risk", "Volume shortage risk", "Quality risk", "Political risk"],
  correct: 1 // B
},
{
  question: "Supplier quality audits help avoid:",
  options: ["Non-conforming goods", "Customs delays", "Price increases", "Political issues"],
  correct: 0 // A
},
{
  question: "Currency fluctuation affects:",
  options: ["Supplier reputation", "Buyer’s payment amount", "Transportation mode", "Product color"],
  correct: 1 // B
},
{
  question: "A 'floating currency' is determined by:",
  options: ["Market forces", "Government fix", "IMF rules", "Contract agreement"],
  correct: 0 // A
},
{
  question: "The Deming Prize and Malcolm Baldrige Award relate to:",
  options: ["Product quality performance", "Shipping terms", "Supplier age", "Payment systems"],
  correct: 0 // A
},
{
  question: "A 'known damage' claim is:",
  options: ["Visible damage acknowledged upon delivery", "Hidden loss", "Discovered at warehouse", "Payment issue"],
  correct: 0 // A
},
{
  question: "One challenge in concealed loss claims is:",
  options: ["Difficult to prove fault during transit", "Too many documents", "High tariffs", "Lack of invoice"],
  correct: 0 // A
},
{
  question: "Certificate of Conformity is sometimes called:",
  options: ["Certificate of Compliance", "Certificate of Insurance", "Bill of Lading", "Commercial Invoice"],
  correct: 0 // A
},
{
  question: "Risk management in global procurement aims to:",
  options: ["Increase spending", "Identify, evaluate, and control procurement risks", "Reduce supplier cooperation", "Avoid"],
  correct: 1 // B
},
/////////////////////////////////////////////////////
{
  question: " UNIT 2 The main goal of this unit is to:",
  options: ["Learn Incoterms", "Understand global sourcing risks", "Compare purchasing structures and trends", "Analyze supplier scorecards"],
  correct: 2 // C
},
{
  question: "Purchasing focuses mainly on:",
  options: ["Marketing activities", "Operational acquisition of goods and services", "Employee hiring", "Product design"],
  correct: 1 // B
},
{
  question: "Procurement is generally:",
  options: ["Short-term focused", "Broader and more strategic than purchasing", "Only related to logistics", "A part of warehousing"],
  correct: 1 // B
},
{
  question: "One key supply management activity is:",
  options: ["Advertising", "Supplier qualification and selection", "Employee payroll", "Inventory accounting"],
  correct: 1 // B
},
{
  question: "EPS and ESI relate to:",
  options: ["Early involvement in product design", "Engineering simulation", "Equipment setup", "Employee scheduling"],
  correct: 0 // A
},
{
  question: "Tactical purchasing focuses on:",
  options: ["Corporate policy", "Strategic innovation", "Daily operational buying", "Supplier financing"],
  correct: 2 // C
},
{
  question: "Procurement activities often include:",
  options: ["Accounting tasks", "Material specification and market research", "IT development", "Sales promotions"],
  correct: 1 // B
},
{
  question: "Purchasing and supply management together support:",
  options: ["Marketing strategy", "Corporate strategic planning", "Human resource policy", "R&D programs"],
  correct: 1 // B
},
{
  question: "Supply management emphasizes:",
  options: ["Daily orders", "Strategic integration with other functions", "Store management", "Warehouse layout"],
  correct: 1 // B
},
{
  question: "The “span of control” concept relates to:",
  options: ["How activities are coordinated and managed", "Job rotation", "Staff motivation", "Facility design"],
  correct: 0 // A
},
{
  question: "A key goal of materials management is to:",
  options: ["Improve coordination of material activities", "Reduce product variety", "Increase paperwork", "Control HR policies"],
  correct: 0 // A
},
{
  question: "One advantage of coordination under a single command is:",
  options: ["More effective team-oriented operation", "Higher confusion", "Lower motivation", "Less control"],
  correct: 0 // A
},
{
  question: "According to Fortune 1000 study, many purchasing departments report to:",
  options: ["HR", "Executive VP or Manufacturing VP", "Sales Manager", "Finance Clerk"],
  correct: 1 // B
},
{
  question: "A top-level purchasing structure reports directly to:",
  options: ["General Manager", "Production Line", "HR Manager", "Marketing Staff"],
  correct: 0 // A
},
{
  question: "In a second-level structure, purchasing often reports to:",
  options: ["Supply Chain Director", "CFO", "Sales Representative", "Legal Officer"],
  correct: 0 // A
},
{
  question: "One factor for deciding purchasing at top level is:",
  options: ["Product design", "High material cost proportion in total sales", "Number of employees", "Size of warehouse"],
  correct: 1 // B
},
{
  question: "When key materials are volatile and expensive, purchasing should be:",
  options: ["Outsourced", "A top-level function", "Informal", "Non-centralized"],
  correct: 1 // B
},
{
  question: "In a single-plant company, the purchasing manager oversees:",
  options: ["HR policies", "Economic, supplier, and systems studies", "Accounting audits", "Logistics only"],
  correct: 1 // B
},
{
  question: "Strategic purchasing function includes:",
  options: ["Supplier studies and value analysis", "Warehouse operations", "Customer feedback", "Finance reports"],
  correct: 0 // A
},
{
  question: "An advantage of product-based organization is:",
  options: ["Strong coordination within one product group", "Lower employee skill", "Lack of teamwork", "No motivation"],
  correct: 0 // A
},
{
  question: "A disadvantage of product-based purchasing is:",
  options: ["Loss of savings due to duplication", "Better control", "Centralized efficiency", "Higher innovation"],
  correct: 0 // A
},
{
  question: "In a multi-plant firm, purchasing is often:",
  options: ["Centralized for efficiency and cost-saving", "Outsourced to logistics", "Managed by marketing", "Decentralized locally"],
  correct: 0 // A
},
{
  question: "Centralization of purchasing allows:",
  options: ["Better coordination and cost leverage", "Increased duplication", "More local freedom", "Unclear communication"],
  correct: 0 // A
},
{
  question: "One benefit of centralized purchasing is:",
  options: ["Supplier consistency and better research", "Higher costs", "Poor coordination", "Reduced quality"],
  correct: 0 // A
},
{
  question: "A possible drawback of centralization is:",
  options: ["Reduced local flexibility", "Stronger standardization", "Better control", "Cost transparency"],
  correct: 0 // A
},
{
  question: "Decentralization of purchasing means:",
  options: ["One central department controls all", "Each location manages its own purchasing", "Global head office approval required", "Supplier approval by finance"],
  correct: 1 // B
},
{
  question: "An advantage of decentralization is:",
  options: ["Faster local decision-making", "Difficult coordination", "Weak supplier relations", "Duplicate negotiation"],
  correct: 0 // A
},
{
  question: "A combined structure (hybrid) aims to:",
  options: ["Eliminate communication", "Balance control and flexibility", "Increase costs", "Reduce productivity"],
  correct: 1 // B
},
{
  question: "According to survey results, most Fortune 1000 firms use:",
  options: ["Fully centralized model", "Fully decentralized model", "Combination of both", "Outsourced procurement"],
  correct: 2 // C
},
{
  question: "Cross-functional teams are used in procurement to:",
  options: ["Hire workers", "Integrate expertise from different departments", "Replace management", "Audit suppliers only"],
  correct: 1 // B
},
{
  question: "A successful cross-functional team includes:",
  options: ["Isolated members", "Strong leadership and supplier participation", "Unclear objectives", "Weak communication"],
  correct: 1 // B
},
{
  question: "The main benefit of a cross-functional team is:",
  options: ["Faster decision-making and shared responsibility", "More hierarchy", "Cost increase", "Reduced innovation"],
  correct: 0 // A
},
{
  question: "Strategic alliances with suppliers help:",
  options: ["Build long-term partnerships", "Shorten contracts", "Increase competition only", "Avoid negotiation"],
  correct: 0 // A
},
{
  question: "Partnering helps companies:",
  options: ["Share risks and improve performance", "Avoid cooperation", "Reduce quality", "Limit transparency"],
  correct: 0 // A
},
{
  question: "Supplier monitoring ensures:",
  options: ["Marketing control", "Continuous improvement", "Increased paperwork", "Legal compliance only"],
  correct: 1 // B
},
{
  question: "EPS means:",
  options: ["Early Purchasing System", "Electronic Procurement Software", "Extra Payment System", "Extended Product Sales"],
  correct: 0 // A
},
{
  question: "ESI means:",
  options: ["Early Supplier Involvement", "External Sales Integration", "Enterprise Strategy Indicator", "Environmental Safety Index"],
  correct: 0 // A
},
{
  question: "Strategic materials acquisition plans are made to:",
  options: ["Train workers", "Ensure supply availability and cost control", "Manage finance", "Regulate labor"],
  correct: 1 // B
},
{
  question: "Purchasing departments report to manufacturing when:",
  options: ["Production needs are material-intensive", "Finance needs control", "Sales volume is high", "Marketing runs procurement"],
  correct: 0 // A
},
{
  question: "Material management rearrangement aims to:",
  options: ["Simplify decision-making and reporting", "Complicate structure", "Create redundancy", "Reduce communication"],
  correct: 0 // A
},
{
  question: "Purchasing as a second-level function fits:",
  options: ["Small firms", "Medium-sized firms with department directors", "Global headquarters", "Government offices"],
  correct: 1 // B
},
{
  question: "A major disadvantage of decentralization is:",
  options: ["Duplication of work and loss of synergy", "Greater flexibility", "Cost reduction", "Fast reaction"],
  correct: 0 // A
},
{
  question: "In a single-plant firm, buyers are responsible for:",
  options: ["Finance", "Buying plans and administration", "Advertising", "Product design"],
  correct: 1 // B
},
{
  question: "Centralization improves:",
  options: ["Creativity only", "Planning, compliance, and consistency", "Supplier diversity", "Local autonomy"],
  correct: 1 // B
},
{
  question: "Decentralization fits:",
  options: ["Companies with different product lines or locations", "Firms with standard materials", "Centralized governance", "Export-only firms"],
  correct: 0 // A
},
{
  question: "Centralized purchasing reduces:",
  options: ["Paperwork and negotiation duplication", "Supplier cooperation", "Quality consistency", "Market research"],
  correct: 0 // A
},
{
  question: "Decentralized structure can lead to:",
  options: ["Inconsistent practices between plants", "Lower autonomy", "Easier standardization", "Stronger supplier control"],
  correct: 0 // A
},
{
  question: "One trend in procurement is:",
  options: ["Isolated operations", "Global integration and digitalization", "Manual systems", "Local-only sourcing"],
  correct: 1 // B
},
{
  question: "The role of technology in modern purchasing is:",
  options: ["Improving coordination and transparency", "Increasing manual work", "Delaying processes", "Replacing suppliers"],
  correct: 0 // A
},
{
  question: "Overall, global purchasing organization aims to:",
  options: ["Centralize HR", "Optimize efficiency, control, and collaboration", "Increase paperwork", "Limit communication"],
  correct: 1 // B
},
/////////////////////////////////////////////////////////////////////////
{
  question: " UNIT 3 The main goal of this unit is to:",
  options: ["Learn financial accounting", "Understand success factors in global operations and sourcing", "Study marketing trends", "Practice transport pricing"],
  correct: 1 // B
},
{
  question: "Early Supplier Involvement (ESI) helps:",
  options: ["Reduce design cycle time", "Increase negotiation time", "Delay product launch", "Reduce quality"],
  correct: 0 // A
},
{
  question: "A key element of early supplier involvement is:",
  options: ["Value engineering and product review", "Advertising", "Retail promotion", "Office relocation"],
  correct: 0 // A
},
{
  question: "The design process should include:",
  options: ["Customer service", "Supplier feedback and value analysis", "Government audits", "Employee appraisal"],
  correct: 1 // B
},
{
  question: "Purchasing and marketing together define:",
  options: ["Supplier contracts", "Customer needs and product specifications", "Warehouse layout", "Quality inspections"],
  correct: 1 // B
},
{
  question: "Shorter design cycles result in:",
  options: ["Faster time-to-market", "Higher cost", "More delays", "Slower supply chain"],
  correct: 0 // A
},
{
  question: "Collaboration from suppliers includes:",
  options: ["Avoiding feedback", "Assisting product development and timely delivery", "Ignoring cost issues", "Hiding information"],
  correct: 1 // B
},
{
  question: "Supplier goodwill helps:",
  options: ["Mutual understanding and cost reduction", "Conflict increase", "Isolation", "Reduced communication"],
  correct: 0 // A
},
{
  question: "A good supplier base includes:",
  options: ["Random suppliers", "Pre-qualified and evaluated suppliers", "Unverified contacts", "Temporary vendors"],
  correct: 1 // B
},
{
  question: "Partnership success depends on:",
  options: ["Low trust", "Mutual investment and information sharing", "Contract secrecy", "One-way control"],
  correct: 1 // B
},
{
  question: "Benchmarking means:",
  options: ["Comparing against the best standards and adopting them", "Copying competitors", "Ignoring industry practices", "Measuring cost only"],
  correct: 0 // A
},
{
  question: "Internal benchmarking measures:",
  options: ["Processes and performance within the company", "External supplier prices", "Competitor behavior", "Market rates"],
  correct: 0 // A
},
{
  question: "Competitive benchmarking focuses on:",
  options: ["Industry competitors", "Internal staff", "Accounting records", "Logistics only"],
  correct: 0 // A
},
{
  question: "Functional benchmarking evaluates:",
  options: ["Efficiency in specific functions like warehousing", "Total profit", "Employee turnover", "Office costs"],
  correct: 0 // A
},
{
  question: "One key success factor in benchmarking is:",
  options: ["Clear product specification and adequate sellers", "Confidential data", "Random selection", "Ignoring costs"],
  correct: 0 // A
},
{
  question: "Benchmarking is not suitable when:",
  options: ["Costs are unpredictable or products are complex", "Markets are stable", "Many sellers exist", "Data is transparent"],
  correct: 0 // A
},
{
  question: "Phase 1 of benchmarking process includes:",
  options: ["Deciding what to benchmark and collecting data", "Site visits", "Contract negotiation", "Supplier payment"],
  correct: 0 // A
},
{
  question: "Phase 2 includes:",
  options: ["Budgeting", "Identifying best-in-class organizations", "Packaging", "Import duties"],
  correct: 1 // B
},
{
  question: "Phase 3 includes:",
  options: ["Visiting best practices sites and using reports", "Drafting invoice", "Product testing", "Shipping documents"],
  correct: 0 // A
},
{
  question: "Global sourcing is defined as:",
  options: ["Buying goods/services from foreign suppliers", "Exporting domestic goods", "Local contracting only", "Manufacturing abroad"],
  correct: 0 // A
},
{
  question: "Global sourcing involves:",
  options: ["Contractual relationships between buyers and foreign suppliers", "Currency trading", "Bank lending", "Product licensing"],
  correct: 0 // A
},
{
  question: "Global sourcing is also called:",
  options: ["Global procurement or purchasing", "Outsourcing only", "Domestic trading", "Import management"],
  correct: 0 // A
},
{
  question: "Outsourcing is a:",
  options: ["Low-control sourcing strategy", "Marketing tool", "Government requirement", "Direct manufacturing process"],
  correct: 0 // A
},
{
  question: "A benefit of global sourcing is:",
  options: ["Access to new markets and cost efficiency", "Currency instability", "Poor quality", "High overhead"],
  correct: 0 // A
},
{
  question: "A challenge of global sourcing is:",
  options: ["Exchange rate fluctuation and partner monitoring cost", "Local expertise", "Low competition", "Stable laws"],
  correct: 0 // A
},
{
  question: "Preliminary research in sourcing involves:",
  options: ["Studying market and supplier availability", "Contract signing", "Shipping", "Payment processing"],
  correct: 0 // A
},
{
  question: "Market and supplier evaluation aims to:",
  options: ["Check transport routes", "Identify reliable suppliers", "Create ads", "Recruit staff"],
  correct: 1 // B
},
{
  question: "Implementation step in sourcing involves:",
  options: ["Executing contracts and delivery", "Design planning", "Marketing", "Billing"],
  correct: 0 // A
},
{
  question: "Performance monitoring ensures:",
  options: ["Supplier performance meets expectations", "Contract termination", "Increased cost", "Price control only"],
  correct: 0 // A
},
{
  question: "Purchase description drafting should:",
  options: ["Define functional, design, and inspection requirements", "Be general", "Focus on one area", "Ignore standards"],
  correct: 0 // A
},
{
  question: "A good specification helps:",
  options: ["Ensure quality, competition, and smooth procurement", "Raise costs", "Limit suppliers", "Delay delivery"],
  correct: 0 // A
},
{
  question: "Source mining includes:",
  options: ["HR records", "Supplier catalogues and trade directories", "Employee feedback", "Warehouse lists"],
  correct: 1 // B
},
{
  question: "Using a single source can:",
  options: ["Reduce logistics cost and simplify control", "Increase risk", "Slow communication", "Raise inventory"],
  correct: 0 // A
},
{
  question: "Dual sourcing helps:",
  options: ["Maintain competition and protect supply during shortages", "Reduce flexibility", "Focus on one vendor", "Eliminate audits"],
  correct: 0 // A
},
{
  question: "Ethical sourcing prevents:",
  options: ["High cost", "Conflicts of interest and dishonest suppliers", "Dual suppliers", "Cost reduction"],
  correct: 1 // B
},
{
  question: "Bidding is suitable when:",
  options: ["Specifications are clear and many sellers exist", "Product is unique", "Few suppliers exist", "Price is unknown"],
  correct: 0 // A
},
{
  question: "Competitive bidding methods include:",
  options: ["Tender, e-purchasing, reverse auction", "Negotiation only", "Supplier visit", "Internal audit"],
  correct: 0 // A
},
{
  question: "Make-or-buy decision considers:",
  options: ["Product design", "Whether to produce in-house or buy externally", "Supplier payment", "Transport cost"],
  correct: 1 // B
},
{
  question: "One factor for make-or-buy is:",
  options: ["Marketing plan", "Cost and production capacity", "Labor policy", "Product color"],
  correct: 1 // B
},
{
  question: "Value creation through outsourcing can achieve:",
  options: ["Cost reduction and flexibility", "Increased control", "Fewer suppliers", "Local isolation"],
  correct: 0 // A
},
{
  question: "Global sourcing channels include:",
  options: ["Trading companies and subsidiaries", "Local banks", "Advertising agencies", "Government offices"],
  correct: 0 // A
},
{
  question: "Import merchants are:",
  options: ["Exporters", "Buyers who purchase and sell through outlets", "Contract inspectors", "Logistics officers"],
  correct: 1 // B
},
{
  question: "Contract manufacturing outsourcing (CMO) means:",
  options: ["Hiring external companies to produce goods", "Doing all production in-house", "Selling licenses", "Leasing equipment"],
  correct: 0 // A
},
{
  question: "Third-party logistics (3PL) outsourcing helps:",
  options: ["Focus on core competencies", "Increase transport cost", "Reduce flexibility", "Remove control"],
  correct: 0 // A
},
{
  question: "A potential risk of outsourcing logistics is:",
  options: ["Loss of direct control over operations", "Cheaper transport", "Improved quality", "Faster delivery"],
  correct: 0 // A
},
{
  question: "Outsourcing allows a firm to:",
  options: ["Handle everything internally", "Access external expertise and reduce overhead", "Increase capital cost", "Eliminate suppliers"],
  correct: 1 // B
},
{
  question: "Value segmentation in procurement focuses on:",
  options: ["Color and design", "Classifying items by value and supply risk", "Warehouse size", "Employee rank"],
  correct: 1 // B
},
{
  question: "High-value, low-supplier items are called:",
  options: ["Generics", "Commodities", "Critical products", "Unique products"],
  correct: 2 // C
},
{
  question: "Standardized items with many suppliers are:",
  options: ["Commodities", "Critical", "Unique", "Outsourced"],
  correct: 0 // A
},
{
  question: "Overall, successful global procurement depends on:",
  options: ["Supplier collaboration, benchmarking, and strategic sourcing", "Random purchasing", "Short-term buying", "Domestic-only focus"],
  correct: 0 // A
},
////////////////////////////////////////////////////
{
  question: " UNIT 4 What is EDI?",
  options: ["Employee Data Index", "Electronic Data Interchange", "Electronic Direct Input", "Economic Data Interface"],
  correct: 1 // B
},
{
  question: "VMI stands for:",
  options: ["Value Market Integration", "Vendor Market Index", "Vendor Managed Inventory", "Variable Management Input"],
  correct: 2 // C
},
{
  question: "Main benefit of EDI?",
  options: ["Manual data", "Paper use", "Real-time data exchange", "Slow transaction"],
  correct: 2 // C
},
{
  question: "Barcoding helps reduce:",
  options: ["Inventory levels", "Manual errors", "Labor cost", "All of the above"],
  correct: 3 // D
},
{
  question: "RFID uses:",
  options: ["Wi-Fi", "Bluetooth", "Radio waves", "Cable signals"],
  correct: 2 // C
},
{
  question: "Reverse auction means:",
  options: ["Buyer bids higher", "Sellers compete by lowering prices", "Government auction", "Only one supplier"],
  correct: 1 // B
},
{
  question: "VMI reduces:",
  options: ["Supplier power", "Buyer reordering needs", "Warehouse size", "Payment terms"],
  correct: 1 // B
},
{
  question: "Before computerization, procurement faced:",
  options: ["Perfect accuracy", "Paperwork and delays", "Easy access", "Automation"],
  correct: 1 // B
},
{
  question: "MIS stands for:",
  options: ["Management Information System", "Management Information System (duplicate)", "Material Input System", "Market Intelligence System"],
  correct: 0 // A
},
{
  question: "Data encapsulation helps:",
  options: ["Store emails", "Align data sharing in real time", "Encrypt prices", "Send messages"],
  correct: 1 // B
},
/////////////////////////////////////////////////////////////////////////
{
  question: " UNIT 5 The goal of supplier evaluation is to:",
  options: ["Increase paperwork", "Measure and improve supplier performance", "Replace all suppliers", "Cut product lines"],
  correct: 1 // B
},
{
  question: "Supplier intelligence helps to:",
  options: ["Predict economy", "Anticipate supplier strategy and behavior", "Replace customers", "Build factories"],
  correct: 1 // B
},
{
  question: "Building supplier information sources is:",
  options: ["Time and energy consuming", "Quick and simple", "Only one-time work", "Not necessary"],
  correct: 0 // A
},
{
  question: "Each department should:",
  options: ["Work alone", "Gather market information during external contact", "Ignore suppliers", "Avoid communication"],
  correct: 1 // B
},
{
  question: "Main benefit of systematic supplier data collection:",
  options: ["Guesswork", "Better decision-making and risk control", "Random selection", "Reduced communication"],
  correct: 1 // B
},
{
  question: "Informal reporting is best for:",
  options: ["Small companies with limited resources", "Big corporations", "Government firms", "Automation"],
  correct: 0 // A
},
{
  question: "Formal reporting requires:",
  options: ["Dedicated staff and large resources", "Random surveys", "Outsourcing only", "No process"],
  correct: 0 // A
},
{
  question: "Supplier intelligence should be:",
  options: ["Purposeful and coordinated", "Accidental", "One-time only", "Secretive"],
  correct: 0 // A
},
{
  question: "SI supports supplier consolidation by:",
  options: ["Identifying key strategic suppliers", "Removing buyers", "Decreasing data", "Ignoring markets"],
  correct: 0 // A
},
{
  question: "Supplier intelligence gives advantage in:",
  options: ["HR management", "Negotiation and strategic sourcing", "Tax reporting", "Warehouse layout"],
  correct: 1 // B
},
{
  question: "Which is a public source of SI?",
  options: ["Industry media", "Personal chat", "Internal memo", "Phone call"],
  correct: 0 // A
},
{
  question: "Which is a private source?",
  options: ["Social media", "Company internal records", "TV news", "Newspapers"],
  correct: 1 // B
},
{
  question: "Benefit of using Acuity:",
  options: ["Combines many databases and search tools", "Increases data duplication", "Manual searching", "None"],
  correct: 0 // A
},
{
  question: "In Categorical Plan, data comes from:",
  options: ["Finance team only", "Multiple departments’ subjective assessments", "Automation", "Warehouse"],
  correct: 1 // B
},
{
  question: "Weighted Plan formula allows:",
  options: ["Random decision", "Quantified performance scoring", "Only opinion", "Verbal report"],
  correct: 1 // B
},
{
  question: "Weighted Point Plan helps reduce:",
  options: ["Bias and inconsistency", "Accuracy", "Cost", "Time"],
  correct: 0 // A
},
{
  question: "Cost Ratio Plan includes ratios for:",
  options: ["Defects, delays, administrative cost", "Advertising", "Training", "Salaries"],
  correct: 0 // A
},
{
  question: "Supplier with low price but high defect ratio means:",
  options: ["Good performance", "High total cost of ownership", "Best option", "Not measurable"],
  correct: 1 // B
},
{
  question: "The 12 selection criteria help ensure:",
  options: ["Balanced evaluation of all supplier factors", "Focus on price", "Subjective decision", "Local supplier only"],
  correct: 0 // A
},
{
  question: "Quality management includes:",
  options: ["Decoration", "Testing, inspection, and defect control", "Packaging only", "Customer emails"],
  correct: 1 // B
},
{
  question: "On-time delivery means:",
  options: ["Meeting promised lead times", "Shipping later", "No plan", "Flexible delay"],
  correct: 0 // A
},
{
  question: "Supplier reputation shows:",
  options: ["Market reliability and customer satisfaction", "Profit margin", "Product color", "Location"],
  correct: 0 // A
},
{
  question: "Financial stability ensures:",
  options: ["Supplier can sustain operations and deliver", "Bankruptcy risk", "Limited growth", "Lower quality"],
  correct: 0 // A
},
{
  question: "Compliance and sustainability relate to:",
  options: ["Sales discount", "Ethical and legal requirements", "Marketing ads", "Outsourcing"],
  correct: 1 // B
},
{
  question: "Geographical location affects:",
  options: ["Lead time and logistics cost", "Employee mood", "Supplier age", "Warranty"],
  correct: 0 // A
},
{
  question: "Innovation capability means supplier:",
  options: ["Develops new processes and technologies", "Copies others", "Stops R&D", "Focuses on paperwork"],
  correct: 0 // A
},
{
  question: "Cultural and strategic fit ensures:",
  options: ["Smooth cooperation and aligned goals", "Internal conflict", "Random negotiation", "No control"],
  correct: 0 // A
},
{
  question: "Risk management involves:",
  options: ["Ignoring issues", "Contingency and continuity planning", "Daily meetings", "Cost cutting"],
  correct: 1 // B
},
{
  question: "Supplier selection must align with:",
  options: ["Company’s strategic objectives", "Marketing trends", "Competitor design", "None"],
  correct: 0 // A
},
{
  question: "The “Survey” stage in life-cycle model means:",
  options: ["Payment", "Defining requirements and identifying suppliers", "Negotiating contracts", "Testing"],
  correct: 1 // B
},
{
  question: "“Inquiry” stage involves:",
  options: ["Request for quotation (RFQ)", "Shipment", "Warranty", "Promotion"],
  correct: 0 // A
},
{
  question: "“Negotiation and Selection” stage focuses on:",
  options: ["Clarifying terms and choosing best supplier", "Packaging", "Customer delivery", "Accounting"],
  correct: 0 // A
},
{
  question: "“Experience” stage includes:",
  options: ["Performance evaluation and relationship development", "Only payment", "Product return", "Advertisement"],
  correct: 0 // A
},
{
  question: "Dual sourcing helps:",
  options: ["Backup during emergencies", "Supplier monopoly", "Single risk", "None"],
  correct: 0 // A
},
{
  question: "In sourcing, 70:30 means:",
  options: ["Primary 70%, secondary 30% supplier split", "70 suppliers total", "30% discount", "Random ratio"],
  correct: 0 // A
},
{
  question: "Strategic scenario “Tactical Profit” aims to:",
  options: ["Secure safety", "Monitor price and take profit opportunities", "Reduce supply", "Eliminate vendors"],
  correct: 1 // B
},
{
  question: "“Strategic Security” aims to:",
  options: ["Ensure supply through frequent review", "Increase risk", "Avoid planning", "Focus only on cost"],
  correct: 0 // A
},
{
  question: "“Critical” items require:",
  options: ["Low inspection", "Zero-defect and close supplier relationship", "Multiple suppliers", "No control"],
  correct: 1 // B
},
{
  question: "“Acquisition” items should have:",
  options: ["Simple processes and convenience", "Complex approval", "Expensive contracts", "Many suppliers"],
  correct: 0 // A
},
{
  question: "Procurement portfolio management helps:",
  options: ["Balance cost, risk, and relationship strategy", "Eliminate suppliers", "Focus on HR", "Ignore market"],
  correct: 0 // A
},
{ question: "What is the primary focus of Unit 5?", options: ["Marketing and Sales Strategies", "Global Strategic Supplier Management", "Internal Human Resources", "Financial Accounting Principles"], correct: 1 },
{ question: "Which of the following is a key learning objective of this unit?", options: ["Understand financial derivatives", "Understand supplier intelligence", "Learn about digital marketing", "Master programming languages"], correct: 1 },
{ question: "According to the unit, what is Supplier Intelligence (SI) used for?", options: ["Stealing information from suppliers", "Stealthily getting information about suppliers", "Gaining foreknowledge of suppliers' plans to devise business strategy proactively", "Conducting covert operations on suppliers"], correct: 2 },
{ question: "Which of these is NOT a mindset for establishing Supplier Intelligence?", options: ["Only the procurement department interacts with the external world.", "Every department interfaces with the external world.", "Each employee should ask appropriate questions.", "Employees should gather knowledge about the market."], correct: 0 },
{ question: "Formal reporting of Supplier Intelligence is typically characterized by:", options: ["Ad-hoc data collection and low resources", "Systematic data collection and requires large resources", "No expertise in data analysis", "Used mainly by smaller companies"], correct: 1 },
{ question: "What is a 'Single Step Search' tool mentioned in the unit?", options: ["Google Scholar", "Acuity", "Wikipedia", "Yahoo Finance"], correct: 1 },
{ question: "The Categorical Plan for supplier evaluation is known for its:", options: ["High precision and numerical scoring", "Complexity and detailed financial analysis", "Ease of use and subjective assessment", "Focus solely on initial purchase price"], correct: 2 },
{ question: "In the Weighted Point Plan, if quality performance (weight 50%) has 5% rejects, what is the performance evaluation score for quality?", options: ["50", "47.50", "25", "5"], correct: 1 },
{ question: "The Cost Ratio Plan evaluates suppliers based on:", options: ["Initial purchase price only", "Supplier's brand reputation", "Total Cost of Ownership (TCO)", "Geographical location only"], correct: 2 },
{ question: "What is a disadvantage of the Cost Ratio Plan?", options: ["It is too simple", "It ignores quality", "It is complex and requires ongoing monitoring", "It is only suitable for small purchases"], correct: 2 },
{ question: "Which of these is a criterion for selecting strategic suppliers?", options: ["Supplier's favorite color", "Supplier Capability and Capacity", "CEO's personal hobbies", "Office decoration style"], correct: 1 },
{ question: "The Four-Stage Life Cycle Model for supplier selection does NOT include which stage?", options: ["Survey", "Inquiry", "Termination", "Negotiation & Selection"], correct: 2 },
{ question: "A single source selection might be chosen for:", options: ["Maintaining intense competition", "Achieving lower freight costs and better economies of scale", "Avoiding dependency on one supplier", "Meeting local content requirements"], correct: 1 },
{ question: "Dual or multiple sourcing is used to:", options: ["Increase total system inventory", "Protect the buyer during strikes and emergencies", "Ensure special tooling is required", "Reduce supplier commitment"], correct: 1 },
{ question: "What does ESI stand for?", options: ["Early Supplier Involvement", "Electronic System Integration", "Efficient Sourcing Initiative", "External Supplier Inspection"], correct: 0 },
{ question: "A key benefit of the ESI model is:", options: ["Increased upfront costs", "Faster time to market", "Guaranteed higher purchase price", "Complete supplier dependency"], correct: 1 },
{ question: "A challenge of the ESI model is:", options: ["Reduced innovation", "Intellectual Property Risk", "Slower product development", "Lack of supplier expertise"], correct: 1 },
{ question: "In the 'Strategic Scenario Model', a supplier with high profit potential and low vulnerability would be in which quadrant?", options: ["Strategic Security", "Tactical Acquisition", "Strategic Critical", "Tactical Profit"], correct: 3 },
{ question: "The formal committee approach for drafting purchase descriptions involves:", options: ["Only the marketing department", "A cross-functional committee", "Only the buyer challenging requests", "Using only external consultants"], correct: 1 },
{ question: "The performance-based approach to specifications focuses on:", options: ["Detailed design specifications", "Function or performance, not design detail", "Specific brand names", "Unreasonable tolerances"], correct: 1 },
{ question: "A key principle when writing specifications is to:", options: ["Make them ambiguous", "Write around a specific product", "Use standard specifications whenever possible", "Set very tight, costly tolerances"], correct: 2 },
{ question: "Which department requires specifications that allow economical receiving, storing, and issuing?", options: ["Design", "Manufacturing", "Stores", "Marketing"], correct: 2 },
{ question: "In the portfolio management case study, the 'Security' category aims to:", options: ["Secure profit", "Ensure supplies", "Secure simplicity", "Reduce quality"], correct: 1 },
{ question: "For 'Critical' items in the portfolio, a recommended action is:", options: ["Work on cost than price", "Ignore demand forecasting", "Avoid long-term contracts", "Use many suppliers"], correct: 0 },
{ question: "The 'Profit' category in the portfolio is characterized by:", options: ["Few alternative suppliers", "Price is a driven factor", "Low volume", "Quality is not important"], correct: 1 },
{ question: "The 'Acquisition' category aims for:", options: ["Maximum complexity", "High attention", "Securing simplicity", "Ensuring the highest price"], correct: 2 },
{ question: "According to the unit, strategic suppliers are those that provide goods and services without which a firm:", options: ["Can easily find alternatives", "Cannot compete for market share", "Can reduce its marketing budget", "Can ignore quality standards"], correct: 1 },
{ question: "Which of these is a public source of supplier information?", options: ["Internal database", "Informal network", "Internet", "Proprietary sources"], correct: 2 },
{ question: "Building a comprehensive Suppliers Information Source is described as:", options: ["Quick and easy", "Time-and-energy consuming", "Unnecessary", "Solely the responsibility of interns"], correct: 1 },
{ question: "Supplier Intelligence should be used in all of the following EXCEPT:", options: ["Negotiation", "To gain an 'upper hand' through covert operations", "To select suppliers", "To understand market segments"], correct: 1 },
{ question: "The process of Supplier Intelligence is needed during which procurement stage?", options: ["Only during payment", "Only during supplier selection", "Throughout the procurement process (Selection, Negotiation, Deliver, etc.)", "Only after contract signing"], correct: 2 },
{ question: "What does the 'Single Step Search' tool Acuity aim to reduce?", options: ["The number of suppliers", "Time spent searching for information", "Product quality", "Contract sizes"], correct: 1 },
{ question: "Which software is mentioned for locating and qualifying global suppliers?", options: ["SAS", "DnB", "Acuity", "Competitive Intelligence Services"], correct: 1 },
{ question: "A major disadvantage of the Categorical Plan is:", options: ["It is too expensive", "Lack of precision and potential bias", "It requires complex algorithms", "It focuses only on cost"], correct: 1 },
{ question: "In the Weighted Point Plan, why is training required?", options: ["To teach suppliers how to manufacture", "To ensure consistent scoring and reduce subjectivity", "To learn about new markets", "To calculate financial ratios"], correct: 1 },
{ question: "The Cost Ratio Plan helps in making:", options: ["Short-term, price-only decisions", "Better long-term decisions", "Decisions based solely on supplier reputation", "Decisions ignoring quality costs"], correct: 1 },
{ question: "Which of these is part of the detailed evaluation of strategic suppliers?", options: ["Checking the supplier's social media likes", "Site visit/assessments", "CEO's age", "Office location aesthetics"], correct: 1 },
{ question: "The supplier selection workflow includes:", options: ["Pre-qualification, Supplier Selection, Post Management", "Marketing, Sales, Delivery", "Hiring, Training, Firing", "Design, Production, Disposal"], correct: 0 },
{ question: "Which selecting criterion involves 'Proximity to Our Operations'?", options: ["Supplier Innovation Capability", "Geographical Location", "Cultural and Strategic Alignment", "Technology and Systems Integration"], correct: 1 },
{ question: "'Cultural and Strategic Alignment' of a supplier refers to:", options: ["The supplier's stock price", "Cultural fit and strategic fit with the buyer's company", "The number of employees", "The supplier's annual revenue"], correct: 1 },
{ question: "The unit emphasizes that supplier selection requires a holistic evaluation that goes beyond:", options: ["Just price and performance", "The supplier's name", "The color of their products", "The CEO's personality"], correct: 0 },
{ question: "In the Four-Stage Life Cycle Model, the 'Experience' stage involves:", options: ["Identifying potential suppliers", "Business transaction and performance evaluation", "Preliminary assessment", "Request for Quotation"], correct: 1 },
{ question: "The final responsibility for source selection typically lies with:", options: ["The Marketing Department", "The Procurement Function", "The Finance Department", "External Consultants"], correct: 1 },
{ question: "In the Strategic Scenario Model, a supplier with high vulnerability and high profit potential is considered:", options: ["Strategic Security", "Tactical Acquisition", "Strategic Critical", "Tactical Profit"], correct: 2 },
{ question: "A key concept of the ESI model is:", options: ["Involving suppliers late in the process", "Collaboration from the start", "Keeping supplier expertise separate", "Avoiding joint problem-solving"], correct: 1 },
{ question: "Which is a condition for a successful ESI?", options: ["Poor communication", "Lack of top management support", "Strong collaborative relationships", "Unaligned objectives"], correct: 2 },
{ question: "The informal approach to drafting purchase descriptions relies on:", options: ["A strict, non-communicative hierarchy", "Buyers 'challenging' material requests and direct communication", "Ignoring commercial issues", "Finalizing designs without any input"], correct: 1 },
{ question: "The Purchasing Coordinator Approach involves:", options: ["Materials engineers liaising with design early on", "Letting suppliers set all specifications", "No review of design work", "Isolating the purchasing department"], correct: 0 },
{ question: "Specifications must meet the needs of various departments. Which department needs specs that allow easy procurement?", options: ["Purchasing", "Manufacturing", "Inspection", "Design"], correct: 0 },
{ question: "The case study suggests that for 'Security' items, a company should:", options: ["Use short-term contracts", "Avoid demand forecasting", "Use long-term contracts and strong supplier relationships", "Focus only on the lowest price"], correct: 2 },

//////////////////////////////////////////////////////////
{
  question: " UNIT 6 Strategic Cost Management focuses on:",
  options: ["Increasing prices", "Using cost data for strategic advantage", "Marketing only", "Short-term savings"],
  correct: 1 // B
},
{
  question: "The main goal of SCM is:",
  options: ["Reduce profit", "Reduce cost and improve value", "Increase complexity", "Avoid competition"],
  correct: 1 // B
},
{
  question: "SCM focuses on:",
  options: ["Accounting reports", "Value creation", "Tax avoidance", "Sales"],
  correct: 1 // B
},
{
  question: "A key benefit of SCM in procurement is:",
  options: ["Better supplier negotiation", "Increased paperwork", "Supplier elimination", "Currency gains"],
  correct: 0 // A
},
{
  question: "Cost drivers cause:",
  options: ["Inflation", "Changes in total cost", "Lower revenue", "Tax deduction"],
  correct: 1 // B
},
{
  question: "Value chain analysis helps:",
  options: ["Find suppliers", "Identify cost and value in each activity", "Track payments", "Record invoices"],
  correct: 1 // B
},
{
  question: "Total Cost of Ownership includes:",
  options: ["Purchase, use, and disposal costs", "Purchase price only", "Advertising cost", "Labor cost only"],
  correct: 0 // A
},
{
  question: "Target costing begins with:",
  options: ["Supplier cost", "Customer price expectation", "Government regulation", "Historical data"],
  correct: 1 // B
},
{
  question: "Life-cycle costing includes:",
  options: ["Design to disposal", "All stages of a product’s life", "Only manufacturing", "Only marketing"],
  correct: 1 // B
},
{
  question: "Kaizen costing aims at:",
  options: ["Continuous improvement and cost reduction", "One-time savings", "Short-term control", "Employee layoffs"],
  correct: 0 // A
},
{
  question: "ABC stands for:",
  options: ["Actual Base Cost", "Activity-Based Costing", "Alternative Budget Control", "Annual Buying Cost"],
  correct: 1 // B
},
{
  question: "ABC allocates costs based on:",
  options: ["Activities using resources", "Department budgets", "Employee salaries", "Random estimation"],
  correct: 0 // A
},
{
  question: "Strategic sourcing ensures:",
  options: ["Random suppliers", "Long-term cost efficiency", "Supplier rotation", "Short contracts"],
  correct: 1 // B
},
{
  question: "Break-even analysis helps:",
  options: ["Find point where cost = revenue", "Reduce price", "Set product color", "Change currency"],
  correct: 0 // A
},
{
  question: "Variance analysis measures:",
  options: ["Difference between planned and actual cost", "Sales increase", "Inflation rate", "Labor turnover"],
  correct: 0 // A
},
{
  question: "The learning curve shows:",
  options: ["Cost decreases with experience", "Cost remains constant", "Output reduction", "Increased defect"],
  correct: 0 // A
},
{
  question: "Value Engineering focuses on:",
  options: ["More features at higher cost", "Improving function while reducing cost", "Design simplification", "Marketing innovation"],
  correct: 1 // B
},
{
  question: "Supplier cost breakdown helps:",
  options: ["Understand supplier cost structure", "Audit wages", "Check taxes", "Compare brands"],
  correct: 0 // A
},
{
  question: "Cost transparency improves:",
  options: ["Trust and fairness", "Competition only", "Confidentiality", "Speed"],
  correct: 0 // A
},
{
  question: "Life-cycle costing encourages:",
  options: ["Long-term decision making", "Short-term gains", "Avoiding maintenance", "Ignoring design phase"],
  correct: 0 // A
},
{
  question: "Strategic cost management differs from traditional cost control by:",
  options: ["Focusing on long-term strategy", "Focusing only on savings", "Ignoring data", "Using simple reports"],
  correct: 0 // A
},
{
  question: "Opportunity cost means:",
  options: ["Lost benefit from choosing another option", "Production loss", "Supplier loss", "Discounted price"],
  correct: 0 // A
},
{
  question: "Direct cost example is:",
  options: ["Raw materials", "Office rent", "Insurance", "Salary of admin staff"],
  correct: 0 // A
},
{
  question: "Indirect cost example is:",
  options: ["Freight", "Factory supervision", "Steel", "Packing"],
  correct: 1 // B
},
{
  question: "Fixed costs remain:",
  options: ["Constant regardless of output", "Proportional to output", "Variable", "Seasonal"],
  correct: 0 // A
},
{
  question: "Variable cost changes with:",
  options: ["Equipment", "Production volume", "Employees", "Rent"],
  correct: 1 // B
},
{
  question: "Target costing starts from:",
  options: ["Market price minus profit margin", "Supplier offer", "Internal budget", "Material list"],
  correct: 0 // A
},
{
  question: "Cost drivers can include:",
  options: ["Complexity, labor, and production volume", "Supplier name", "Invoice number", "Market color"],
  correct: 0 // A
},
{
  question: "The main tool for continuous cost improvement is:",
  options: ["Kaizen costing", "Fixed budgeting", "Expense audit", "ABC alone"],
  correct: 0 // A
},
{
  question: "Strategic sourcing reduces:",
  options: ["Total supply cost", "Product quality", "Supplier relationships", "Delivery performance"],
  correct: 0 // A
},
{
  question: "Break-even point means:",
  options: ["Revenue equals total cost", "Profit doubles", "Cost increases", "Margin decreases"],
  correct: 0 // A
},
{
  question: "Variance analysis supports:",
  options: ["Performance evaluation", "HR policy", "Marketing plan", "Transport cost"],
  correct: 0 // A
},
{
  question: "The learning curve applies when:",
  options: ["Processes repeat over time", "Product changes daily", "Staff rotates constantly", "One-time project"],
  correct: 0 // A
},
{
  question: "Value Engineering identifies:",
  options: ["Unnecessary cost without reducing function", "Product failure", "Quality defect", "Marketing issue"],
  correct: 0 // A
},
{
  question: "Cost negotiation based on data ensures:",
  options: ["Fair pricing and transparency", "Supplier pressure", "Random discounts", "Delayed approval"],
  correct: 0 // A
},
{
  question: "Cost transparency encourages:",
  options: ["Collaboration", "Hidden charges", "Conflict", "Supplier exit"],
  correct: 0 // A
},
{
  question: "Strategic cost management supports:",
  options: ["Sustainable competitive advantage", "Only annual reports", "Short-term sales", "Local procurement"],
  correct: 0 // A
},
{
  question: "Supplier collaboration in cost control leads to:",
  options: ["Joint efficiency improvement", "Loss of control", "Audit issues", "Payment delays"],
  correct: 0 // A
},
{
  question: "The ultimate goal of SCM is:",
  options: ["Value-based competitiveness", "Cheapest sourcing", "Local monopoly", "Limited profit"],
  correct: 0 // A
},
{
  question: "ABC helps identify:",
  options: ["Activities that consume most resources", "Material suppliers", "Tax errors", "HR cost"],
  correct: 0 // A
},
{
  question: "Life-cycle costing supports:",
  options: ["Sustainability and long-term planning", "Short-term cost cut", "Monthly reporting", "Supplier reduction"],
  correct: 0 // A
},
{
  question: "Target costing helps firms:",
  options: ["Meet customer price expectations", "Avoid competition", "Increase cost", "Change supplier"],
  correct: 0 // A
},
{
  question: "Kaizen costing relies on:",
  options: ["Employee involvement and continuous improvement", "Automation", "New facilities", "Market share"],
  correct: 0 // A
},
{
  question: "Cost driver analysis helps:",
  options: ["Find root causes of high costs", "Compare profits", "Report sales", "Ignore variance"],
  correct: 0 // A
},
{
  question: "Value chain analysis reveals:",
  options: ["Where costs can be reduced without harming value", "Product marketing cost", "HR turnover", "Rent variation"],
  correct: 0 // A
},
{
  question: "Supplier cost analysis supports:",
  options: ["Accurate negotiation and fair pricing", "Elimination of suppliers", "Random selection", "Cost hiding"],
  correct: 0 // A
},
{
  question: "Activity-Based Costing prevents:",
  options: ["Distorted product cost allocation", "Accurate budgets", "Employee bonuses", "Legal disputes"],
  correct: 0 // A
},
{
  question: "Continuous cost reduction is essential for:",
  options: ["Competitive advantage", "Bureaucracy", "Expansion delay", "Price inflation"],
  correct: 0 // A
},
{
  question: "Transparency and trust help:",
  options: ["Build long-term supplier partnerships", "Conflict", "Hidden margins", "Reduced quality"],
  correct: 0 // A
},
{
  question: "Overall, Strategic Cost Management aims to:",
  options: ["Increase complexity", "Link cost control to strategic goals", "Limit performance", "Ignore supplier data"],
  correct: 1 // B
},
////////////////////////////////////////////////////
{
  question: " UNIT 7 A project must have a clear:",
  options: ["start and end date."],
  correct: 0 // A
},
{
  question: "Which of the following is NOT a project dimension?",
  options: ["Scope", "Profit", "Time", "Cost"],
  correct: 1 // B
},
{
  question: "Success in a project means completion within budget and _____.",
  options: ["Early delivery", "Required performance", "Lower cost", "High profit"],
  correct: 1 // B
},
{
  question: "Executive support ensures project _____.",
  options: ["Delay", "Chaos", "Success", "Reduction"],
  correct: 2 // C
},
{
  question: "Which is NOT a phase of project management?",
  options: ["Planning", "Concept", "Performance", "Marketing"],
  correct: 3 // D
},
{
  question: "Gantt chart shows _____.",
  options: ["Network", "Tasks over time", "Slack", "Budget"],
  correct: 1 // B
},
{
  question: "CPM is used when time is _____.",
  options: ["Variable", "Fixed", "Unknown", "Random"],
  correct: 1 // B
},
{
  question: "PERT uses how many time estimates?",
  options: ["Two", "Three", "Four", "Five"],
  correct: 1 // B
},
{
  question: "Critical path determines _____.",
  options: ["Shortest route", "Longest time", "Cheapest cost", "Average flow"],
  correct: 1 // B
},
{
  question: "Slack means _____.",
  options: ["Free workers", "Extra time available", "Wasted effort", "Idle cost"],
  correct: 1 // B
},
{
  question: "Learning curve measures _____.",
  options: ["Profit", "Labor efficiency over time", "Supply risk", "Demand growth"],
  correct: 1 // B
},
{
  question: "85% learning curve means cost drops by _____.",
  options: ["5%", "15%", "20%", "25%"],
  correct: 1 // B
},
{
  question: "Learning curve applies best to _____.",
  options: ["Routine work", "Services", "Repetitive production", "Random work"],
  correct: 2 // C
},
{
  question: "Value Analysis ensures product performs at _____.",
  options: ["Maximum profit", "Lowest total cost", "Fastest time", "Minimal effort"],
  correct: 1 // B
},
{
  question: "Value = _____.",
  options: ["Cost ÷ Function", "Price × Quality", "Function ÷ Cost", "Function + Cost"],
  correct: 2 // C
},
{
  question: "VE is used during _____.",
  options: ["Production", "Design", "Disposal", "Packaging"],
  correct: 1 // B
},
{
  question: "In VA/VE, who is involved?",
  options: ["Only buyers", "Cross-functional teams", "Only engineers", "Only finance"],
  correct: 1 // B
},
{
  question: "First stage of VA process?",
  options: ["Gather information", "Analyze", "Recommend", "Follow up"],
  correct: 0 // A
},
{
  question: "“Speculate” means _____.",
  options: ["Stop work", "Brainstorm ideas", "Analyze data", "Test cost"],
  correct: 1 // B
},
{
  question: "Value analysis aims to _____.",
  options: ["Raise price", "Reduce unnecessary cost", "Delay output", "Increase complexity"],
  correct: 1 // B
},
{
  question: "Quantity discount analysis helps _____.",
  options: ["Add cost", "Negotiate prices", "Increase markup", "Ignore discounts"],
  correct: 1 // B
},
{
  question: "Which tool identifies waste in process?",
  options: ["Pareto", "Histogram", "Process map", "Forecast"],
  correct: 2 // C
},
{
  question: "Sequential process means _____.",
  options: ["Parallel", "Step-by-step", "Random", "Reverse"],
  correct: 1 // B
},
{
  question: "Cross-functional teams help process mapping by _____.",
  options: ["Isolating", "Integrating functions", "Removing members", "Outsourcing"],
  correct: 1 // B
},
{
  question: "Value Stream Mapping focuses on _____.",
  options: ["Demand", "Customers", "Material & info flow", "Inventory only"],
  correct: 2 // C
},
{
  question: "Waste type: waiting = _____.",
  options: ["Overproduction", "Idle time", "Rework", "Transport"],
  correct: 1 // B
},
{
  question: "Over-processing waste = _____.",
  options: ["Using too many steps", "Skipping steps", "Wrong order", "Delay"],
  correct: 0 // A
},
{
  question: "Excess inventory causes _____.",
  options: ["Hidden waste", "Faster flow", "Low cost", "Flexibility"],
  correct: 0 // A
},
{
  question: "Necessary non-value-added means _____.",
  options: ["Always bad", "Remove", "Keep but minimize", "Double cost"],
  correct: 2 // C
},
{
  question: "Pareto chart helps identify _____.",
  options: ["Random data", "Key causes by frequency", "Schedules", "Gantt tasks"],
  correct: 1 // B
},
{
  question: "Which stage verifies assumptions?",
  options: ["Preliminary studies", "Concept", "Performance", "Planning"],
  correct: 0 // A
},
{
  question: "Which phase closes the project?",
  options: ["Planning", "Post-completion", "Execution", "Concept"],
  correct: 1 // B
},
{
  question: "Process mapping helps eliminate _____.",
  options: ["Value", "Waste", "Data", "Products"],
  correct: 1 // B
},
{
  question: "In project network, dummy activity shows _____.",
  options: ["Slack", "Logical dependency", "Cost", "Delay"],
  correct: 1 // B
},
{
  question: "Expected activity time formula uses factor of _____.",
  options: ["2", "3", "6", "10"],
  correct: 1 // B
},
{
  question: "Main goal of VA/VE?",
  options: ["Add complexity", "Maximize value per cost", "Increase cost", "Shorten design"],
  correct: 1 // B
},
{
  question: "Process mapping step: represent process _____.",
  options: ["Randomly", "Graphically", "Verbally", "Statistically"],
  correct: 1 // B
},
{
  question: "Supplier evaluation can use _____.",
  options: ["Process mapping", "ABC analysis", "FIFO", "EOQ"],
  correct: 1 // B
},
{
  question: "Post-completion meeting used for _____.",
  options: ["Planning", "Lessons learned", "Costing", "Promotion"],
  correct: 1 // B
},
{
  question: "Value stream focuses from view of _____.",
  options: ["Supplier", "Customer", "Buyer", "Manager"],
  correct: 1 // B
},
{
  question: "Overproduction waste means _____.",
  options: ["Too little output", "Producing without orders", "Short supply", "High demand"],
  correct: 1 // B
},
{
  question: "Over-processing waste = _____.",
  options: ["Not enough steps", "Unnecessary extra steps", "Fewer workers", "Missing info"],
  correct: 1 // B
},
{
  question: "VA/VE function name includes _____.",
  options: ["Noun + Verb", "Adjective", "Number", "Symbol"],
  correct: 0 // A
},
{
  question: "Learning curve example: doubling units → labor hours _____.",
  options: ["Increase", "Decrease", "Stay same", "Unknown"],
  correct: 1 // B
},
{
  question: "Gantt chart disadvantage?",
  options: ["Visual", "Hard to update for large projects", "Simple", "Cheap"],
  correct: 1 // B
},
{
  question: "CPM assumes _____.",
  options: ["Known activity times", "Variable times", "Probabilistic times", "None"],
  correct: 0 // A
},
{
  question: "PERT best when times are _____.",
  options: ["Equal", "Certain", "Uncertain", "Long"],
  correct: 2 // C
},
{
  question: "Value analysis “recommend” stage requires _____.",
  options: ["Ignoring management", "Management approval", "Delay", "Skip cost"],
  correct: 1 // B
},
{
  question: "Value stream mapping tool example?",
  options: ["EOQ", "ABC", "Pareto chart", "FIFO"],
  correct: 2 // C
},
{
  question: "Overall goal of Unit 7 is _____.",
  options: ["Analyze and improve supply processes", "Increase sales", "Cut staff", "Change design"],
  correct: 0 // A
},
///////////////////////////////////////////////////////////////////
{
  question: " UNIT 8 Negotiation is a process to reach _____.",
  options: ["Conflict", "Argument", "Mutual agreement", "Competition"],
  correct: 2 // C
},
{
  question: "BATNA stands for _____.",
  options: ["Best Action To Negotiate Agreement", "Best Alternative To a Negotiated Agreement", "Basic Approach To Negotiation", "Better Agreement Terms"],
  correct: 1 // B
},
{
  question: "Position refers to _____.",
  options: ["True need", "Stated demand", "Hidden reason", "Weakness"],
  correct: 1 // B
},
{
  question: "Interests are _____.",
  options: ["Always visible", "Hidden motivations", "Same as position", "Irrelevant"],
  correct: 1 // B
},
{
  question: "Needs vs Wants: Needs are _____.",
  options: ["Must-haves", "Nice to have", "Optional", "None"],
  correct: 0 // A
},
{
  question: "Triangle Talk Step 1 is _____.",
  options: ["Know exactly what you want", "Know others", "Propose", "Listen"],
  correct: 0 // A
},
{
  question: "Negotiation in supply chain is used when _____.",
  options: ["Only price matters", "Many non-price issues exist", "For routine buys", "Never"],
  correct: 1 // B
},
{
  question: "A sourcing requirement comes from _____.",
  options: ["Purchase requisition", "Sales", "Marketing", "HR"],
  correct: 0 // A
},
{
  question: "When is negotiation preferred?",
  options: ["Simple orders", "Complex contracts", "Standard goods", "Bidding"],
  correct: 1 // B
},
{
  question: "Poor negotiation planning leads to _____.",
  options: ["Quick results", "Failure", "More trust", "Savings"],
  correct: 1 // B
},
{
  question: "Phase I of negotiation is _____.",
  options: ["Meeting", "Fact finding", "Agreement", "Feedback"],
  correct: 1 // B
},
{
  question: "Force field analysis identifies _____.",
  options: ["Driving and restraining forces", "Budget", "Schedule", "BATNA"],
  correct: 0 // A
},
{
  question: "Power is the ability to _____.",
  options: ["Influence others", "Win", "Dominate", "Order"],
  correct: 0 // A
},
{
  question: "Informational power comes from _____.",
  options: ["Knowledge and data", "Money", "Title", "Pressure"],
  correct: 0 // A
},
{
  question: "Reward power means _____.",
  options: ["Threats", "Offering benefits", "Penalty", "None"],
  correct: 1 // B
},
{
  question: "Coercive power means _____.",
  options: ["Using punishment", "Rewarding", "Teaching", "Listening"],
  correct: 0 // A
},
{
  question: "Legitimate power comes from _____.",
  options: ["Position", "Knowledge", "Charisma", "Pressure"],
  correct: 0 // A
},
{
  question: "Expert power = _____.",
  options: ["Based on skill and experience", "Based on fear", "Based on rank", "Random"],
  correct: 0 // A
},
{
  question: "Referent power = _____.",
  options: ["Financial", "Charisma or trust", "Data", "Rules"],
  correct: 1 // B
},
{
  question: "Concession means _____.",
  options: ["Giving up something for value", "Ending talk", "Threatening", "Refusing"],
  correct: 0 // A
},
{
  question: "Concessions should be made in _____.",
  options: ["Random", "Decreasing increments", "Large jumps", "Increasing values"],
  correct: 1 // B
},
{
  question: "Always keep record of _____.",
  options: ["Questions", "Goals", "Concessions", "BATNA"],
  correct: 2 // C
},
{
  question: "Too many concessions show _____.",
  options: ["Poor planning", "Strength", "Confidence", "Control"],
  correct: 0 // A
},
{
  question: "Tactics are used to _____.",
  options: ["Influence short-term moves", "Delay", "Avoid", "Replace strategy"],
  correct: 0 // A
},
{
  question: "High-ball tactic means _____.",
  options: ["Starting with unrealistically high offer", "Low price", "Silence", "Ignore"],
  correct: 0 // A
},
{
  question: "Reciprocation principle = _____.",
  options: ["Ignoring", "Return favors", "Delay", "Avoid"],
  correct: 1 // B
},
{
  question: "Consistency principle = _____.",
  options: ["Change often", "Act in line with previous commitments", "Lie", "Copy"],
  correct: 1 // B
},
{
  question: "Social proof = _____.",
  options: ["People follow others’ actions", "Individual thinking", "Authority", "Logic"],
  correct: 0 // A
},
{
  question: "Scarcity tactic uses _____.",
  options: ["Abundance", "Limited-time offers", "Repetition", "Openness"],
  correct: 1 // B
},
{
  question: "Win-win negotiation is _____.",
  options: ["Integrative and cooperative", "Competitive", "Aggressive", "Fixed-sum"],
  correct: 0 // A
},
{
  question: "Win-lose negotiation means _____.",
  options: ["One gains, one loses", "Both win", "Both lose", "None"],
  correct: 0 // A
},
{
  question: "Win-win focuses on _____.",
  options: ["Price", "Common ground", "Control", "Conflict"],
  correct: 1 // B
},
{
  question: "Expanding the pie means _____.",
  options: ["Creating additional value", "Reducing cost", "Limiting options", "Competing"],
  correct: 0 // A
},
{
  question: "International negotiation adds _____.",
  options: ["Cultural and legal complexity", "Speed", "Simplicity", "Certainty"],
  correct: 0 // A
},
{
  question: "Culture shock may cause _____.",
  options: ["Relaxation", "Confusion and anxiety", "Joy", "Neutrality"],
  correct: 1 // B
},
{
  question: "To overcome cultural barriers:",
  options: ["Respect, honesty, patience", "Ignore", "Demand", "Rush"],
  correct: 0 // A
},
{
  question: "Avoid ____ when negotiating abroad.",
  options: ["Stereotyping", "Preparation", "Listening", "Learning"],
  correct: 0 // A
},
{
  question: "E-negotiation loses _____.",
  options: ["Data", "Visual and tone cues", "Price info", "Speed"],
  correct: 1 // B
},
{
  question: "E-negotiations are often _____.",
  options: ["Personal", "Impersonal and slower", "Emotional", "Informal"],
  correct: 1 // B
},
{
  question: "Problem with electronic media?",
  options: ["Misunderstanding and aggression", "Easy tone", "Warm relation", "Flexibility"],
  correct: 0 // A
},
{
  question: "Best to start e-negotiation with _____.",
  options: ["Face-to-face or call", "Silence", "Email only", "Text"],
  correct: 0 // A
},
{
  question: "Email etiquette:",
  options: ["Use all caps", "CC boss always", "Clear and polite language", "Add emojis"],
  correct: 2 // C
},
{
  question: "Blended negotiation combines _____.",
  options: ["Online and face-to-face methods", "BATNA and Tactics", "Reward and coercion", "Win and lose"],
  correct: 0 // A
},
{
  question: "Good negotiators are _____.",
  options: ["Rigid", "Flexible and fair", "Arrogant", "Impulsive"],
  correct: 1 // B
},
{
  question: "Poor planning leads to _____.",
  options: ["Over-concession or confusion", "Agreement", "Profit", "None"],
  correct: 0 // A
},
{
  question: "BATNA should be _____.",
  options: ["Kept secret", "Told", "Ignored", "Published"],
  correct: 0 // A
},
{
  question: "Priority of “needs” and “wants” helps define _____.",
  options: ["Concession strategy", "Power type", "Schedule", "BATNA"],
  correct: 0 // A
},
{
  question: "Reward power can motivate if _____.",
  options: ["Value is perceived", "Threat is strong", "Silence used", "Info hidden"],
  correct: 0 // A
},
{
  question: "Coercive power damages _____.",
  options: ["Trust", "Relationships", "Contract", "Goals"],
  correct: 1 // B
},
{
  question: "Key goal of Unit 8 is _____.",
  options: ["Understand negotiation and conflict skills", "Raise prices", "Design logistics", "Avoid suppliers"],
  correct: 0 // A
},
////////////////////////////////////////////////////////
{
  question: " UNIT 9 A global alliance involves cooperation between _____.",
  options: ["Governments", "Firms across countries", "Customers", "Banks"],
  correct: 1 // B
},
{
  question: "Alliances help companies _____.",
  options: ["Compete only locally", "Gain market access and efficiency", "Work alone", "Avoid innovation"],
  correct: 1 // B
},
{
  question: "Which is a key foundation of alliances?",
  options: ["Trust and communication", "Regulation", "Secrecy", "Isolation"],
  correct: 0 // A
},
{
  question: "Vertical alliance example:",
  options: ["Between competitors", "Between buyer and supplier", "Between banks", "Within departments"],
  correct: 1 // B
},
{
  question: "Horizontal alliance example:",
  options: ["Competitors collaborating", "Buyer-supplier", "Government", "None"],
  correct: 0 // A
},
{
  question: "Global alliances cross _____.",
  options: ["National borders", "Functions", "Products", "Contracts"],
  correct: 0 // A
},
{
  question: "Goal of alliances:",
  options: ["Compete", "Create synergy", "Cut jobs", "Separate firms"],
  correct: 1 // B
},
{
  question: "One reason for alliance formation is _____.",
  options: ["To increase rivalry", "Share R&D costs", "Avoid communication", "Reduce innovation"],
  correct: 1 // B
},
{
  question: "Alliances improve competitiveness by _____.",
  options: ["Combining strengths", "Increasing secrecy", "Limiting scale", "Reducing innovation"],
  correct: 0 // A
},
{
  question: "Economies of scale means _____.",
  options: ["Lower cost by producing more", "Higher price", "Reduced trust", "Less output"],
  correct: 0 // A
},
{
  question: "Alliances reduce _____.",
  options: ["Trust", "Innovation", "Risk and cost", "Cooperation"],
  correct: 2 // C
},
{
  question: "First step of alliance process:",
  options: ["Strategy development", "Implementation", "Evaluation", "Negotiation"],
  correct: 0 // A
},
{
  question: "Partner selection based on _____.",
  options: ["Compatibility and resources", "Size", "Brand", "Country"],
  correct: 0 // A
},
{
  question: "Implementation stage includes _____.",
  options: ["Finding partners", "Setting up operations", "Ending contract", "Selling shares"],
  correct: 1 // B
},
{
  question: "Evaluation means _____.",
  options: ["Monitoring performance", "Ending alliance", "Negotiation", "Pricing"],
  correct: 0 // A
},
{
  question: "Cultural fit affects alliance _____.",
  options: ["Cost", "Success", "Product", "Market"],
  correct: 1 // B
},
{
  question: "Success factors include all except _____.",
  options: ["Shared goals", "Trust", "Secrecy", "Communication"],
  correct: 2 // C
},
{
  question: "Top management support is _____.",
  options: ["Critical for success", "Unnecessary", "Optional", "Costly"],
  correct: 0 // A
},
{
  question: "Fair sharing of rewards creates _____.",
  options: ["Long-term commitment", "Conflict", "Inequality", "Delay"],
  correct: 0 // A
},
{
  question: "Continuous performance measurement ensures _____.",
  options: ["Improvement", "Failure", "Power loss", "Confusion"],
  correct: 0 // A
},
{
  question: "Common problem in alliances:",
  options: ["Cultural misunderstanding", "Excess communication", "High loyalty", "Equality"],
  correct: 0 // A
},
{
  question: "Unequal benefits cause _____.",
  options: ["Cooperation", "Conflict", "Efficiency", "Trust"],
  correct: 1 // B
},
{
  question: "Lack of trust leads to _____.",
  options: ["Breakdown of alliance", "Growth", "Profit", "Innovation"],
  correct: 0 // A
},
{
  question: "Hidden agendas can lead to _____.",
  options: ["Opportunism", "Trust", "Transparency", "Agreement"],
  correct: 0 // A
},
{
  question: "Supplier alliances aim to _____.",
  options: ["Improve quality and reliability", "Cut ties", "Increase suppliers", "Isolate firms"],
  correct: 0 // A
},
{
  question: "Supplier partnerships rely on _____.",
  options: ["Long-term collaboration", "Short contracts", "Competition", "Conflict"],
  correct: 0 // A
},
{
  question: "Fewer suppliers mean _____.",
  options: ["Stronger relationships", "Lower quality", "Higher risk", "Less control"],
  correct: 0 // A
},
{
  question: "Joint planning improves _____.",
  options: ["Forecasting accuracy", "Cost", "Delays", "Miscommunication"],
  correct: 0 // A
},
{
  question: "Sharing information helps _____.",
  options: ["Integration and coordination", "Isolation", "Competition", "Duplication"],
  correct: 0 // A
},
{
  question: "Joint ventures involve _____.",
  options: ["Creating a new shared entity", "Temporary team", "Independent action", "Takeover"],
  correct: 0 // A
},
{
  question: "Partners contribute _____.",
  options: ["Capital or expertise", "Nothing", "Staff only", "Raw material only"],
  correct: 0 // A
},
{
  question: "Profits and risks in joint venture are _____.",
  options: ["One-sided", "Shared", "Ignored", "Delayed"],
  correct: 1 // B
},
{
  question: "Common reason for joint venture:",
  options: ["Market entry abroad", "Local exit", "Domestic growth", "Supplier reduction"],
  correct: 0 // A
},
{
  question: "Joint venture requires _____.",
  options: ["Governance and exit plan", "Hidden agenda", "Single ownership", "Conflict"],
  correct: 0 // A
},
{
  question: "Alliance success depends on _____.",
  options: ["Trust and aligned goals", "Competition", "Speed", "Size"],
  correct: 0 // A
},
{
  question: "Future alliances will be more _____.",
  options: ["Digital and global", "Local", "Manual", "Separate"],
  correct: 0 // A
},
{
  question: "Key future focus:",
  options: ["Sustainability and innovation", "Cheap labor", "Short-term gains", "Isolation"],
  correct: 0 // A
},
{
  question: "AI and data sharing enhance _____.",
  options: ["Collaboration", "Cost", "Rivalry", "Barriers"],
  correct: 0 // A
},
{
  question: "Cross-industry alliances mean _____.",
  options: ["Firms from different sectors cooperating", "Merging competitors", "Same field only", "Public sector only"],
  correct: 0 // A
},
{
  question: "Agile collaboration improves _____.",
  options: ["Responsiveness", "Rigidity", "Conflict", "Cost"],
  correct: 0 // A
},
{
  question: "One risk of alliances is _____.",
  options: ["Unequal benefits", "Shared learning", "Joint growth", "Innovation"],
  correct: 0 // A
},
{
  question: "Alliance evaluation helps _____.",
  options: ["Adjust and improve", "End abruptly", "Hide info", "Delay goals"],
  correct: 0 // A
},
{
  question: "Fair sharing of risks means _____.",
  options: ["Joint accountability", "Blaming", "Independence", "Refusal"],
  correct: 0 // A
},
{
  question: "Supplier alliance contracts are usually _____.",
  options: ["Long-term", "Short-term", "Verbal", "None"],
  correct: 0 // A
},
{
  question: "IT systems help supplier alliances by _____.",
  options: ["Sharing real-time data", "Hiding info", "Limiting access", "Replacing people"],
  correct: 0 // A
},
{
  question: "Alliances fail when partners _____.",
  options: ["Don’t communicate or trust", "Invest together", "Share goals", "Measure results"],
  correct: 0 // A
},
{
  question: "Cultural respect promotes _____.",
  options: ["Stability and trust", "Conflict", "Inequality", "Delay"],
  correct: 0 // A
},
{
  question: "Shared vision in alliance ensures _____.",
  options: ["Alignment and motivation", "Confusion", "Autonomy", "Distrust"],
  correct: 0 // A
},
{
  question: "Cross-border alliances may face _____.",
  options: ["Legal and cultural challenges", "Faster processes", "Simple rules", "High control"],
  correct: 0 // A
},
{
  question: "Overall goal of Unit 9 is _____.",
  options: ["Understand global partnership creation and success", "Avoid cooperation", "Reduce trade", "Localize supply"],
  correct: 0 // A
}




];

// ======== DOM ELEMENTS ========
const tabQuestionsBtn = document.getElementById("tabQuestions");
const tabTestBtn = document.getElementById("tabTest");
const questionBank = document.getElementById("questionBank");
const testMode = document.getElementById("testMode");
const questionList = document.getElementById("questionList");
const startTestBtn = document.getElementById("startTest");
const testArea = document.getElementById("testArea");
const testQuestionsDiv = document.getElementById("testQuestions");
const submitTestBtn = document.getElementById("submitTest");
const testResult = document.getElementById("testResult");

// ======== TAB SWITCHING ========
tabQuestionsBtn.addEventListener("click", () => switchTab("questions"));
tabTestBtn.addEventListener("click", () => switchTab("test"));
function switchTab(tab){
  if(tab==="questions"){
    tabQuestionsBtn.classList.add("active");
    tabTestBtn.classList.remove("active");
    questionBank.classList.add("active");
    testMode.classList.remove("active");
  } else {
    tabTestBtn.classList.add("active");
    tabQuestionsBtn.classList.remove("active");
    testMode.classList.add("active");
    questionBank.classList.remove("active");
  }
}

// ======== LOAD QUESTION BANK ========
function loadQuestions(){
  questionList.innerHTML="";
  if(!questions.length){ questionList.innerHTML="<p>No questions yet.</p>"; return; }
  questions.forEach((q,index)=>{
    const div=document.createElement("div"); div.className="question";
    const h3=document.createElement("h3"); h3.textContent=`Q${index+1}. ${q.question}`;
    div.appendChild(h3);
    const optionsDiv=document.createElement("div"); optionsDiv.className="options";
    q.options.forEach((opt,i)=>{
      const span=document.createElement("span"); span.className="option"; span.textContent=opt;
      span.addEventListener("click",()=>checkAnswer(span,i,q.correct));
      optionsDiv.appendChild(span);
    });
    div.appendChild(optionsDiv);
    questionList.appendChild(div);
  });
}

// ======== CHECK ANSWER ========
function checkAnswer(el, selected, correct){
  const options=el.parentNode.querySelectorAll(".option");
  options.forEach(o=>o.classList.remove("correct","wrong"));
  if(selected===correct) el.classList.add("correct");
  else { el.classList.add("wrong"); options[correct].classList.add("correct"); }
}

// ======== TEST MODE ========
startTestBtn.addEventListener("click", startTest);
let currentTest=[]; let userAnswers={};

function startTest(){
  const numQuestions=Math.min(questions.length,50);
  currentTest=getRandomQuestions(questions,numQuestions);
  testArea.classList.remove("hidden");
  testResult.innerHTML=""; testQuestionsDiv.innerHTML="";
  submitTestBtn.classList.remove("hidden"); userAnswers={};

  currentTest.forEach((q,index)=>{
    const div=document.createElement("div"); div.className="question";
    const h3=document.createElement("h3"); h3.textContent=`Q${index+1}. ${q.question}`;
    div.appendChild(h3);
    const optionsDiv=document.createElement("div"); optionsDiv.className="options";
    q.options.forEach((opt,i)=>{
      const span=document.createElement("span"); span.className="option"; span.textContent=opt;
      span.dataset.index=i; span.addEventListener("click",()=>selectOption(span,index));
      optionsDiv.appendChild(span);
    });
    div.appendChild(optionsDiv); testQuestionsDiv.appendChild(div);
  });
}

function getRandomQuestions(arr,num){ return [...arr].sort(()=>0.5-Math.random()).slice(0,num); }

function selectOption(el,qIndex){
  const options=el.parentNode.querySelectorAll(".option");
  options.forEach(o=>o.classList.remove("selected"));
  el.classList.add("selected");
  userAnswers[qIndex]=parseInt(el.dataset.index);
}

submitTestBtn.addEventListener("click",()=>{
  let score=0;
  currentTest.forEach((q,i)=>{
    const options=testQuestionsDiv.children[i].querySelectorAll(".option");
    if(userAnswers[i]===q.correct){ score++; options[q.correct].classList.add("correct"); }
    else{ if(userAnswers[i]!=null) options[userAnswers[i]].classList.add("wrong"); options[q.correct].classList.add("correct"); }
  });
  testResult.innerHTML=`You scored <strong>${score}/${currentTest.length}</strong>`;
  submitTestBtn.classList.add("hidden");
});

// ======== INITIAL LOAD ========
loadQuestions();



 

