export type McqQuestion = { q: string; options: string[]; answer: number; explanation: string };
export type McqSet = { grade: 11 | 12; subject: string; questions: McqQuestion[] };

// Original revision questions written for SciNiraula. These are not copied from NEB papers.
export const NEB_MCQ_BANK: McqSet[] = [
  { grade: 11, subject: "Physics", questions: [
    { q: "Which physical quantity is the rate of change of displacement?", options: ["Speed", "Velocity", "Acceleration", "Momentum"], answer: 1, explanation: "Velocity is the rate of change of displacement with time." },
    { q: "The dimensional formula of force is:", options: ["[MLT⁻¹]", "[MLT⁻²]", "[ML²T⁻²]", "[M⁰LT⁻²]"], answer: 1, explanation: "Force = mass × acceleration, so its dimensions are [MLT⁻²]." },
    { q: "The SI unit of work is:", options: ["Watt", "Newton", "Joule", "Pascal"], answer: 2, explanation: "Work is measured in joules (J)." }
  ]},
  { grade: 12, subject: "Physics", questions: [
    { q: "The radius of gyration k is related to moment of inertia I and mass m by:", options: ["k = I/m", "k = √(I/m)", "k = m/I", "k = I m"], answer: 1, explanation: "Since I = mk², k = √(I/m)." },
    { q: "In an isothermal process for an ideal gas, which quantity remains constant?", options: ["Pressure", "Volume", "Temperature", "Density"], answer: 2, explanation: "An isothermal process takes place at constant temperature." },
    { q: "In Young’s double-slit experiment, fringe width increases if:", options: ["Slit separation increases", "Wavelength decreases", "Screen distance increases", "Wavelength becomes zero"], answer: 2, explanation: "Fringe width β = λD/d, so increasing D increases β." }
  ]},
  { grade: 11, subject: "Chemistry", questions: [
    { q: "The atomic number of an element equals the number of:", options: ["Neutrons", "Protons", "Nucleons", "Electron shells"], answer: 1, explanation: "Atomic number is defined by the number of protons in the nucleus." },
    { q: "Which bond involves sharing of electron pairs?", options: ["Ionic", "Covalent", "Metallic", "Hydrogen"], answer: 1, explanation: "Covalent bonds form when atoms share electron pairs." },
    { q: "The pH of a neutral aqueous solution at 25°C is approximately:", options: ["1", "5", "7", "14"], answer: 2, explanation: "At 25°C, a neutral solution has pH 7." }
  ]},
  { grade: 12, subject: "Chemistry", questions: [
    { q: "The functional group of alcohols is:", options: ["–CHO", "–COOH", "–OH", "–CO–"], answer: 2, explanation: "Alcohols contain the hydroxyl (–OH) functional group." },
    { q: "Which reagent is commonly used to test for a carbon-carbon double bond?", options: ["Bromine water", "Lime water", "Fehling’s solution", "Litmus"], answer: 0, explanation: "An alkene decolourises bromine water by addition across the double bond." },
    { q: "The oxidation state of oxygen in most compounds is:", options: ["+1", "−1", "−2", "+2"], answer: 2, explanation: "Oxygen commonly has oxidation state −2, with known exceptions." }
  ]},
  { grade: 11, subject: "Biology", questions: [
    { q: "The basic structural and functional unit of life is the:", options: ["Tissue", "Organ", "Cell", "Organ system"], answer: 2, explanation: "The cell is the basic unit of living organisms." },
    { q: "Which organelle is the main site of aerobic respiration?", options: ["Ribosome", "Mitochondrion", "Golgi body", "Lysosome"], answer: 1, explanation: "Most aerobic ATP production occurs in mitochondria." },
    { q: "The green pigment involved in photosynthesis is:", options: ["Haemoglobin", "Chlorophyll", "Melanin", "Keratin"], answer: 1, explanation: "Chlorophyll absorbs light energy for photosynthesis." }
  ]},
  { grade: 12, subject: "Biology", questions: [
    { q: "The hereditary material in most living organisms is:", options: ["Protein", "DNA", "Starch", "Lipid"], answer: 1, explanation: "DNA stores hereditary information in most organisms." },
    { q: "The site of protein synthesis is the:", options: ["Ribosome", "Vacuole", "Lysosome", "Centriole"], answer: 0, explanation: "Ribosomes translate mRNA to form polypeptides." },
    { q: "Which process produces gametes with half the chromosome number?", options: ["Mitosis", "Meiosis", "Binary fission", "Budding"], answer: 1, explanation: "Meiosis reduces chromosome number by half." }
  ]},
  { grade: 11, subject: "Mathematics", questions: [
    { q: "The value of sin²θ + cos²θ is:", options: ["0", "1", "2", "Depends on θ"], answer: 1, explanation: "This is the fundamental Pythagorean trigonometric identity." },
    { q: "The gradient of a horizontal line is:", options: ["0", "1", "Undefined", "−1"], answer: 0, explanation: "A horizontal line has no vertical change, so its gradient is zero." },
    { q: "The sum of the first n positive integers is:", options: ["n²", "n(n−1)/2", "n(n+1)/2", "2n+1"], answer: 2, explanation: "The arithmetic sum is n(n+1)/2." }
  ]},
  { grade: 12, subject: "Mathematics", questions: [
    { q: "The derivative of xⁿ with respect to x is:", options: ["nxⁿ", "nxⁿ⁻¹", "xⁿ⁺¹", "n/x"], answer: 1, explanation: "By the power rule, d(xⁿ)/dx = nxⁿ⁻¹." },
    { q: "The determinant of [[a,b],[c,d]] is:", options: ["ac−bd", "ad−bc", "ab−cd", "a+d−b−c"], answer: 1, explanation: "For a 2×2 matrix, determinant = ad − bc." },
    { q: "∫1 dx equals:", options: ["1", "x + C", "x² + C", "0"], answer: 1, explanation: "The antiderivative of 1 is x plus a constant." }
  ]},
  { grade: 11, subject: "Computer Science", questions: [
    { q: "Which component executes instructions in a computer?", options: ["Monitor", "CPU", "Keyboard", "Printer"], answer: 1, explanation: "The CPU processes instructions and coordinates operations." },
    { q: "Which of these is an input device?", options: ["Monitor", "Speaker", "Keyboard", "Projector"], answer: 2, explanation: "A keyboard sends data and commands into a computer." },
    { q: "The binary number system has base:", options: ["2", "8", "10", "16"], answer: 0, explanation: "Binary uses only the digits 0 and 1." }
  ]},
  { grade: 12, subject: "Computer Science", questions: [
    { q: "Which SQL command retrieves data from a table?", options: ["UPDATE", "SELECT", "DELETE", "INSERT"], answer: 1, explanation: "SELECT is used to query and retrieve records." },
    { q: "Which data structure follows FIFO order?", options: ["Stack", "Queue", "Tree", "Graph"], answer: 1, explanation: "A queue removes items in the order they were inserted." },
    { q: "In object-oriented programming, bundling data and methods is:", options: ["Iteration", "Encapsulation", "Compilation", "Recursion"], answer: 1, explanation: "Encapsulation combines data and the methods that operate on it." }
  ]},
  { grade: 11, subject: "English", questions: [
    { q: "Choose the grammatically correct sentence:", options: ["She go to school.", "She goes to school.", "She going school.", "She gone to school."], answer: 1, explanation: "A third-person singular subject takes 'goes' in the simple present." },
    { q: "A word opposite in meaning to 'ancient' is:", options: ["Old", "Historic", "Modern", "Antique"], answer: 2, explanation: "Modern is the antonym of ancient." },
    { q: "A comparison using 'like' or 'as' is called:", options: ["Metaphor", "Simile", "Irony", "Alliteration"], answer: 1, explanation: "A simile makes an explicit comparison using like or as." }
  ]},
  { grade: 12, subject: "English", questions: [
    { q: "The central idea of a literary text is its:", options: ["Setting", "Theme", "Rhyme", "Dialogue"], answer: 1, explanation: "Theme is the central idea or underlying message." },
    { q: "Choose the correct passive form: 'They completed the work.'", options: ["The work completed them.", "The work was completed by them.", "The work is completing.", "They were completed by the work."], answer: 1, explanation: "The simple past passive uses was/were + past participle." },
    { q: "A person who writes a play is a:", options: ["Novelist", "Playwright", "Biographer", "Poet laureate"], answer: 1, explanation: "A playwright writes plays for the stage." }
  ]},
  { grade: 11, subject: "Nepali", questions: [
    { q: "‘विद्यालय’ शब्द कुन समासको उदाहरण हो?", options: ["द्वन्द्व", "षष्ठी तत्पुरुष", "बहुव्रीहि", "अव्ययीभाव"], answer: 1, explanation: "‘विद्याको आलय’ बाट बनेको भएकाले यसलाई षष्ठी तत्पुरुष समास मानिन्छ।" },
    { q: "‘सुन्दर’ शब्दको विपरीतार्थी शब्द कुन हो?", options: ["राम्रो", "कुरूप", "आकर्षक", "मनोहर"], answer: 1, explanation: "‘कुरूप’ सुन्दरको विपरीतार्थी शब्द हो।" },
    { q: "कवितामा भाव वा विचार व्यक्त गर्ने माध्यमलाई के भनिन्छ?", options: ["लय", "विषयवस्तु", "छन्द", "अनुप्रास"], answer: 1, explanation: "विषयवस्तुले कविताको मुख्य भाव वा विचार जनाउँछ।" }
  ]},
  { grade: 12, subject: "Nepali", questions: [
    { q: "‘आकाश’ को पर्यायवाची शब्द कुन हो?", options: ["धरती", "गगन", "सागर", "पवन"], answer: 1, explanation: "गगन आकाशको पर्यायवाची शब्द हो।" },
    { q: "‘दिनरात’ कुन समासको उदाहरण हो?", options: ["द्वन्द्व", "कर्मधारय", "बहुव्रीहि", "अव्ययीभाव"], answer: 0, explanation: "दिन र रात दुवै पदको समान महत्त्व भएकाले द्वन्द्व समास हो।" },
    { q: "कुनै व्यक्तिको जीवनवृत्तमा आधारित रचनालाई के भनिन्छ?", options: ["आत्मकथा", "जीवनी", "निबन्ध", "कथा"], answer: 1, explanation: "अर्को व्यक्तिको जीवनमा आधारित लेखन जीवनी हो।" }
  ]},
  { grade: 11, subject: "Accountancy", questions: [
    { q: "The basic accounting equation is:", options: ["Assets = Capital − Liabilities", "Assets = Liabilities + Capital", "Capital = Assets + Liabilities", "Liabilities = Assets + Capital"], answer: 1, explanation: "Assets are financed by liabilities and owner's capital." },
    { q: "The book of original entry is the:", options: ["Ledger", "Journal", "Trial balance", "Balance sheet"], answer: 1, explanation: "Transactions are first recorded in the journal." },
    { q: "An increase in an asset is generally recorded on the:", options: ["Credit side", "Debit side", "Both sides", "Neither side"], answer: 1, explanation: "Under the traditional rules, increases in assets are debited." }
  ]},
  { grade: 12, subject: "Accountancy", questions: [
    { q: "Depreciation is the allocation of an asset's:", options: ["Market value", "Depreciable amount over useful life", "Purchase price to revenue", "Cash balance"], answer: 1, explanation: "Depreciation systematically allocates depreciable cost over useful life." },
    { q: "A bank reconciliation statement explains differences between:", options: ["Cash book and pass book balances", "Sales and purchases", "Assets and capital", "Journal and ledger totals"], answer: 0, explanation: "It reconciles the bank balance in the cash book with the bank statement." },
    { q: "Outstanding expenses are classified as:", options: ["Assets", "Current liabilities", "Capital", "Revenue"], answer: 1, explanation: "They are expenses incurred but not yet paid, so they are liabilities." }
  ]},
  { grade: 11, subject: "Economics", questions: [
    { q: "The basic economic problem arises mainly because:", options: ["Wants are limited", "Resources are scarce", "All goods are free", "Production is unnecessary"], answer: 1, explanation: "Scarce resources and unlimited wants require choices." },
    { q: "Opportunity cost means:", options: ["Total money spent", "Next best alternative forgone", "Accounting profit", "Fixed cost"], answer: 1, explanation: "Opportunity cost is the value of the next best option sacrificed." },
    { q: "A demand curve generally slopes:", options: ["Upward", "Downward", "Vertically", "Horizontally in all cases"], answer: 1, explanation: "Other things equal, quantity demanded usually rises as price falls." }
  ]},
  { grade: 12, subject: "Economics", questions: [
    { q: "GDP measures the value of:", options: ["All intermediate goods", "Final goods and services produced domestically", "Only exports", "Only government spending"], answer: 1, explanation: "GDP measures final production within a country's domestic territory in a period." },
    { q: "Inflation is a sustained rise in the:", options: ["General price level", "Value of money", "Unemployment rate only", "Production of one good"], answer: 0, explanation: "Inflation is a continuing increase in the general price level." },
    { q: "A central bank commonly controls monetary policy through:", options: ["School curriculum", "Policy interest rates and money supply tools", "Company advertising", "Import licences only"], answer: 1, explanation: "Central banks use monetary instruments to influence credit and money conditions." }
  ]},
  { grade: 11, subject: "Business Studies", questions: [
    { q: "The process of setting objectives and deciding how to achieve them is:", options: ["Planning", "Staffing", "Directing", "Controlling"], answer: 0, explanation: "Planning establishes objectives and courses of action." },
    { q: "A business owned and controlled by one person is a:", options: ["Partnership", "Sole proprietorship", "Cooperative", "Public company"], answer: 1, explanation: "A sole proprietorship has one owner." },
    { q: "The main purpose of organising is to:", options: ["Avoid all decisions", "Arrange tasks and resources", "Prepare tax returns only", "Set market prices"], answer: 1, explanation: "Organising groups tasks and allocates authority and resources." }
  ]},
  { grade: 12, subject: "Business Studies", questions: [
    { q: "Delegation means:", options: ["Transferring some authority to a subordinate", "Removing all responsibility", "Closing a department", "Selling company shares"], answer: 0, explanation: "Delegation assigns authority to a subordinate to perform specified tasks." },
    { q: "Which function compares actual performance with standards?", options: ["Planning", "Organising", "Controlling", "Recruiting"], answer: 2, explanation: "Controlling measures performance and takes corrective action." },
    { q: "Recruitment is primarily concerned with:", options: ["Attracting potential applicants", "Evaluating finished goods", "Preparing a balance sheet", "Fixing product prices"], answer: 0, explanation: "Recruitment creates a pool of candidates for vacant positions." }
  ]},
  { grade: 11, subject: "Business Mathematics", questions: [
    { q: "The simple interest on principal P at rate r% for t years is:", options: ["Prt/100", "P(1+r/100)^t", "P+r+t", "100P/rt"], answer: 0, explanation: "Simple interest = P × r × t / 100." },
    { q: "The mean of 2, 4 and 6 is:", options: ["3", "4", "5", "6"], answer: 1, explanation: "(2 + 4 + 6)/3 = 4." },
    { q: "A percentage is a fraction with denominator:", options: ["10", "12", "100", "1000"], answer: 2, explanation: "Percent means per hundred." }
  ]},
  { grade: 12, subject: "Business Mathematics", questions: [
    { q: "The compound amount on principal P at rate r per period for n periods is:", options: ["P(1+r)^n", "Pnr", "P + nr", "P/(1+r)^n"], answer: 0, explanation: "For a rate expressed as a decimal per period, amount = P(1+r)^n." },
    { q: "If two events are mutually exclusive, then:", options: ["P(A∩B)=0", "P(A∩B)=1", "P(A)=P(B)", "P(A∪B)=0"], answer: 0, explanation: "Mutually exclusive events cannot occur together." },
    { q: "The derivative of a constant is:", options: ["The constant", "1", "0", "Undefined"], answer: 2, explanation: "A constant function has zero rate of change." }
  ]},
  { grade: 11, subject: "Social Studies & Life Skills", questions: [
    { q: "The fundamental purpose of sustainable development is to:", options: ["Use all resources immediately", "Meet present needs without harming future generations' ability to meet theirs", "Stop all development", "Focus only on economic growth"], answer: 1, explanation: "Sustainable development balances present needs with future generations." },
    { q: "Which is an example of a civic responsibility?", options: ["Ignoring laws", "Respecting others' rights", "Damaging public property", "Spreading misinformation"], answer: 1, explanation: "Respecting the rights of others supports responsible citizenship." },
    { q: "A reliable way to evaluate online information is to:", options: ["Trust every headline", "Check evidence and credible sources", "Share it immediately", "Judge only by popularity"], answer: 1, explanation: "Cross-check claims against evidence and trustworthy sources." }
  ]},
  { grade: 12, subject: "Social Studies & Life Skills", questions: [
    { q: "Federalism primarily divides constitutional powers between:", options: ["Government levels", "Private companies", "Schools and families", "Courts and media only"], answer: 0, explanation: "Federal systems allocate powers among levels of government." },
    { q: "The main role of a constitution is to:", options: ["Set rules for governing the state", "Replace all laws daily", "Manage private businesses", "Determine individual salaries"], answer: 0, explanation: "A constitution establishes the framework, powers and limits of government." },
    { q: "Active listening involves:", options: ["Interrupting frequently", "Paying attention and responding thoughtfully", "Ignoring the speaker", "Changing the topic"], answer: 1, explanation: "Active listening requires attention, understanding and appropriate feedback." }
  ]},
  { grade: 11, subject: "Sociology", questions: [
    { q: "The systematic study of society is called:", options: ["Psychology", "Sociology", "Geology", "Biology"], answer: 1, explanation: "Sociology studies social life, groups and institutions." },
    { q: "The process through which people learn culture is:", options: ["Socialisation", "Industrialisation", "Urban planning", "Global warming"], answer: 0, explanation: "Socialisation is how individuals learn norms, values and roles." },
    { q: "A family is commonly considered a:", options: ["Social institution", "Weather system", "Market index", "Physical law"], answer: 0, explanation: "Family is a fundamental social institution." }
  ]},
  { grade: 12, subject: "Sociology", questions: [
    { q: "A social norm is:", options: ["A shared rule or expectation", "A chemical formula", "A type of tax", "A geographic coordinate"], answer: 0, explanation: "Norms guide behaviour within a society." },
    { q: "Research using interviews and observations is often:", options: ["Qualitative", "Only experimental physics", "Purely numerical", "A census by definition"], answer: 0, explanation: "Interviews and observations commonly produce qualitative data." },
    { q: "Social stratification refers to:", options: ["Structured social inequality", "Seasonal weather", "Population counting only", "Language translation"], answer: 0, explanation: "It is the hierarchical arrangement of groups in society." }
  ]},
  { grade: 11, subject: "Population Studies", questions: [
    { q: "Population density is calculated as:", options: ["Population ÷ land area", "Land area ÷ birth rate", "Births − deaths", "Population × rainfall"], answer: 0, explanation: "Density is the number of people per unit of area." },
    { q: "A census is:", options: ["A complete population enumeration", "A sample of rainfall", "A trade agreement", "A type of map projection"], answer: 0, explanation: "A census attempts to enumerate the whole population." },
    { q: "The crude birth rate is usually expressed per:", options: ["100 people", "1,000 people", "10,000 households", "100,000 births"], answer: 1, explanation: "Crude birth rate is commonly expressed as births per 1,000 population per year." }
  ]},
  { grade: 12, subject: "Population Studies", questions: [
    { q: "Net migration is:", options: ["Immigrants minus emigrants", "Births minus deaths", "Total population divided by area", "Deaths plus births"], answer: 0, explanation: "Net migration is the difference between immigration and emigration." },
    { q: "A population pyramid displays population by:", options: ["Age and sex", "Income and occupation only", "Language and religion only", "District and rainfall"], answer: 0, explanation: "Population pyramids show age-sex composition." },
    { q: "The demographic transition model describes changes in:", options: ["Birth and death rates over time", "Mountain heights", "Currency exchange rates", "School attendance only"], answer: 0, explanation: "It describes shifts in fertility and mortality as societies develop." }
  ]},
  { grade: 11, subject: "Rural Development", questions: [
    { q: "A key goal of rural development is to:", options: ["Improve rural livelihoods and services", "Reduce access to education", "Prevent local participation", "Stop all agriculture"], answer: 0, explanation: "Rural development aims to improve quality of life and opportunities." },
    { q: "Community participation means:", options: ["Residents help shape decisions", "Only outsiders decide", "No consultation occurs", "All projects are private"], answer: 0, explanation: "Participation involves local people in planning and implementation." },
    { q: "Which is an example of rural infrastructure?", options: ["Irrigation canal", "Stock exchange index", "Airline loyalty point", "Online game score"], answer: 0, explanation: "Irrigation systems support rural livelihoods and agriculture." }
  ]},
  { grade: 12, subject: "Rural Development", questions: [
    { q: "A cooperative is based mainly on:", options: ["Member ownership and democratic control", "One external owner's control", "No shared purpose", "Government ownership in every case"], answer: 0, explanation: "Cooperatives are member-owned and generally democratically governed." },
    { q: "Participatory rural appraisal emphasizes:", options: ["Local knowledge and involvement", "Decisions without residents", "Only foreign statistics", "Avoiding field visits"], answer: 0, explanation: "PRA methods engage communities in analysing their own conditions." },
    { q: "Microfinance mainly aims to improve access to:", options: ["Small-scale financial services", "Luxury imports", "Military equipment", "Weather forecasts"], answer: 0, explanation: "Microfinance provides services such as small loans and savings." }
  ]},
  { grade: 11, subject: "Environmental Science", questions: [
    { q: "The major gas contributing to human-caused global warming is:", options: ["Carbon dioxide", "Argon", "Neon", "Helium"], answer: 0, explanation: "Carbon dioxide is a major long-lived greenhouse gas from human activities." },
    { q: "Biodiversity means the variety of:", options: ["Life", "Rocks only", "Clouds", "Mineral fuels"], answer: 0, explanation: "Biodiversity includes variation among genes, species and ecosystems." },
    { q: "Which practice helps reduce soil erosion?", options: ["Contour farming", "Deforestation", "Overgrazing", "Removing vegetation"], answer: 0, explanation: "Contour farming slows runoff on slopes and helps retain soil." }
  ]},
  { grade: 12, subject: "Environmental Science", questions: [
    { q: "The ozone layer protects life by absorbing much of the Sun's:", options: ["Ultraviolet radiation", "Visible light", "Radio waves", "Sound waves"], answer: 0, explanation: "Stratospheric ozone absorbs much harmful UV radiation." },
    { q: "An ecosystem consists of:", options: ["Organisms and their physical environment", "Only animals", "Only plants", "Only soil and water"], answer: 0, explanation: "An ecosystem includes biotic communities and abiotic surroundings." },
    { q: "The 3Rs of waste management are:", options: ["Reduce, reuse, recycle", "Read, record, report", "Remove, replace, repair", "React, release, return"], answer: 0, explanation: "The 3Rs prioritize reducing waste, reusing items and recycling materials." }
  ]},
  { grade: 11, subject: "Marketing", questions: [
    { q: "The traditional marketing mix is known as the:", options: ["4Ps", "4Cs of accounting", "5Ms", "3Rs"], answer: 0, explanation: "The traditional marketing mix comprises product, price, place and promotion." },
    { q: "Market segmentation means:", options: ["Dividing a market into customer groups", "Setting one tax rate", "Closing distribution channels", "Producing without research"], answer: 0, explanation: "Segmentation groups customers with similar needs or characteristics." },
    { q: "A brand primarily helps to:", options: ["Identify and differentiate an offering", "Calculate depreciation", "Measure rainfall", "Replace product quality"], answer: 0, explanation: "Branding distinguishes a product or service in the market." }
  ]},
  { grade: 12, subject: "Marketing", questions: [
    { q: "The process of selecting a target market and shaping a distinct image is:", options: ["Segmentation, targeting and positioning", "Auditing and depreciation", "Recruitment and selection", "Importing and exporting"], answer: 0, explanation: "STP stands for segmentation, targeting and positioning." },
    { q: "Promotion is intended primarily to:", options: ["Inform and persuade customers", "Record journal entries", "Measure national income", "Determine employee leave"], answer: 0, explanation: "Promotion communicates value and encourages customer response." },
    { q: "Primary market research involves:", options: ["Collecting new data directly", "Only copying old reports", "Using no evidence", "Reading historical fiction"], answer: 0, explanation: "Primary research gathers original data for a specific purpose." }
  ]},
  { grade: 11, subject: "Finance", questions: [
    { q: "A budget is a:", options: ["Financial plan for a future period", "Record of weather", "Legal judgment", "Production machine"], answer: 0, explanation: "A budget estimates income and expenditure for a period." },
    { q: "Liquidity refers to the ability to:", options: ["Meet short-term obligations", "Increase building height", "Avoid all costs", "Issue textbooks"], answer: 0, explanation: "Liquidity is the ability to meet near-term financial commitments." },
    { q: "The time value of money means:", options: ["Money today can be worth more than the same amount later", "Money never changes value", "Only coins earn interest", "Inflation is always zero"], answer: 0, explanation: "Money available now can earn a return, so timing matters." }
  ]},
  { grade: 12, subject: "Finance", questions: [
    { q: "The present value of a future sum is found by:", options: ["Discounting", "Compounding only", "Adding depreciation", "Multiplying by inflation"], answer: 0, explanation: "Discounting converts a future cash flow into today's value." },
    { q: "Diversification helps investors by:", options: ["Spreading risk across investments", "Guaranteeing profit", "Removing all market risk", "Avoiding financial planning"], answer: 0, explanation: "Diversification can reduce concentration risk, though it cannot eliminate all risk." },
    { q: "A financial institution that accepts deposits and provides loans is a:", options: ["Bank", "Museum", "Weather station", "Publishing house"], answer: 0, explanation: "Banks commonly accept deposits and provide credit." }
  ]},
  { grade: 11, subject: "Tourism and Mountaineering Studies", questions: [
    { q: "Ecotourism places emphasis on:", options: ["Environmental responsibility and local benefits", "Maximum waste generation", "Wildlife disturbance", "Ignoring local communities"], answer: 0, explanation: "Ecotourism aims to conserve environments and support local communities." },
    { q: "A tourist is generally a visitor who:", options: ["Travels outside their usual environment", "Never leaves home", "Only commutes to work", "Must travel for permanent migration"], answer: 0, explanation: "Tourism involves travel outside the usual environment for a limited period." },
    { q: "A trekking guide should prioritise:", options: ["Safety and responsible conduct", "Leaving the group without notice", "Ignoring weather", "Disturbing wildlife"], answer: 0, explanation: "Guides help manage safety, route awareness and responsible travel." }
  ]},
  { grade: 12, subject: "Tourism and Mountaineering Studies", questions: [
    { q: "Carrying capacity in tourism refers to:", options: ["Visitor use an area can sustain without unacceptable impacts", "Maximum vehicle engine size", "A guide's luggage weight only", "The number of hotel brands"], answer: 0, explanation: "Carrying capacity considers environmental, social and facility limits." },
    { q: "The principle of Leave No Trace encourages visitors to:", options: ["Minimise their impact", "Leave rubbish behind", "Feed wild animals", "Remove natural objects"], answer: 0, explanation: "Leave No Trace promotes low-impact outdoor practices." },
    { q: "Responsible tourism should respect:", options: ["Local culture and environment", "Only visitor convenience", "Wildlife disturbance", "Unregulated waste disposal"], answer: 0, explanation: "Responsible tourism considers host communities, culture and ecosystems." }
  ]},
  { grade: 11, subject: "Health and Physical Education", questions: [
    { q: "A balanced diet provides:", options: ["Essential nutrients in appropriate amounts", "Only carbohydrates", "Only supplements", "No water"], answer: 0, explanation: "A balanced diet includes a variety of nutrients and adequate water." },
    { q: "The body's immediate energy currency is:", options: ["ATP", "DNA", "RNA", "Haemoglobin"], answer: 0, explanation: "ATP supplies usable energy for cellular processes." },
    { q: "Regular physical activity can support:", options: ["Cardiovascular fitness", "Guaranteed immunity from all illness", "Elimination of sleep needs", "Unlimited strength without recovery"], answer: 0, explanation: "Appropriate regular activity supports heart and overall health." }
  ]},
  { grade: 12, subject: "Health and Physical Education", questions: [
    { q: "The principle of progressive overload means:", options: ["Gradually increasing training demands", "Never changing exercise", "Training maximally every day", "Avoiding recovery"], answer: 0, explanation: "Progressive overload increases demands gradually as capacity improves." },
    { q: "Which nutrient is especially important for tissue growth and repair?", options: ["Protein", "Water only", "Fibre only", "Sodium only"], answer: 0, explanation: "Protein provides amino acids used in tissue maintenance and repair." },
    { q: "A warm-up is intended to:", options: ["Prepare the body for activity", "Replace all training", "Cause exhaustion", "Prevent the need for hydration"], answer: 0, explanation: "A warm-up gradually prepares the cardiovascular and musculoskeletal systems." }
  ]},
  { grade: 11, subject: "Nepalese Legal System", questions: [
    { q: "The supreme law of Nepal is the:", options: ["Constitution", "Municipal notice", "Private contract", "School regulation"], answer: 0, explanation: "The Constitution is the fundamental and supreme law of Nepal." },
    { q: "The principle that everyone is subject to law is known as:", options: ["Rule of law", "Rule by wealth", "Absolute discretion", "Market equilibrium"], answer: 0, explanation: "Rule of law requires public power to be exercised under law." },
    { q: "The judicial branch primarily:", options: ["Interprets and applies law", "Makes all household budgets", "Runs private companies", "Conducts school exams"], answer: 0, explanation: "Courts resolve disputes and interpret and apply the law." }
  ]},
  { grade: 12, subject: "Nepalese Legal System", questions: [
    { q: "Separation of powers distributes state authority among:", options: ["Legislature, executive and judiciary", "Only private firms", "Only local clubs", "Schools, banks and hospitals"], answer: 0, explanation: "The three branches have distinct constitutional roles." },
    { q: "A legal right is generally a claim recognised by:", options: ["Law", "Rumour", "Advertising", "Personal preference alone"], answer: 0, explanation: "Legal rights are recognised and protected by a legal system." },
    { q: "The main function of legislation is to:", options: ["Create laws through the authorised lawmaking body", "Decide sports scores", "Prepare company advertisements", "Measure population density"], answer: 0, explanation: "Legislation is law made by a competent legislative authority." }
  ]},
  { grade: 11, subject: "Education and Development", questions: [
    { q: "Education contributes to human development by:", options: ["Building knowledge and capabilities", "Reducing all opportunities", "Replacing public health", "Preventing social participation"], answer: 0, explanation: "Education expands knowledge, skills and opportunities." },
    { q: "Inclusive education aims to:", options: ["Enable learners with diverse needs to participate", "Exclude learners who need support", "Teach only one learning style", "Remove classroom interaction"], answer: 0, explanation: "Inclusive education seeks equitable participation and learning for all." },
    { q: "Literacy refers broadly to the ability to:", options: ["Read and write with understanding", "Memorise numbers only", "Operate every machine", "Speak only one language"], answer: 0, explanation: "Literacy involves reading and writing, including using information meaningfully." }
  ]},
  { grade: 12, subject: "Education and Development", questions: [
    { q: "Formative assessment is mainly used to:", options: ["Support learning during instruction", "Certify only final completion", "Rank schools by building size", "Replace teaching"], answer: 0, explanation: "Formative assessment provides feedback to improve ongoing learning." },
    { q: "A curriculum is best described as:", options: ["A planned learning experience", "Only a classroom building", "A list of school holidays", "A teacher's salary scale"], answer: 0, explanation: "Curriculum includes planned learning goals, content and experiences." },
    { q: "Learner-centred teaching gives priority to:", options: ["Learners' needs and active participation", "Teacher talk alone", "Memorisation without understanding", "Avoiding feedback"], answer: 0, explanation: "Learner-centred approaches engage students actively in learning." }
  ]},
  { grade: 11, subject: "Instructional Pedagogy & Evaluation", questions: [
    { q: "A lesson objective should describe:", options: ["Expected learning outcome", "Only the classroom colour", "The teacher's travel plan", "A student's family income"], answer: 0, explanation: "Objectives state what learners should know or be able to do." },
    { q: "Assessment conducted during teaching to guide improvement is:", options: ["Formative", "Summative only", "Placement only", "External audit"], answer: 0, explanation: "Formative assessment informs teaching and learning while it is happening." },
    { q: "A teaching method involving learners solving a real-world task is:", options: ["Problem-based learning", "Dictation only", "Silent copying", "Unstructured absence"], answer: 0, explanation: "Problem-based learning uses problems as a driver for inquiry and learning." }
  ]},
  { grade: 12, subject: "Instructional Pedagogy & Evaluation", questions: [
    { q: "A test is valid when it:", options: ["Measures what it is intended to measure", "Always gives the same score", "Contains the most questions", "Is difficult for everyone"], answer: 0, explanation: "Validity concerns whether interpretations and uses of scores are appropriate." },
    { q: "Reliability of an assessment concerns its:", options: ["Consistency", "Colour", "Length only", "Popularity"], answer: 0, explanation: "Reliability refers to consistency of measurement." },
    { q: "A rubric is used to:", options: ["Describe criteria and performance levels", "Calculate school rent", "Record attendance only", "Replace learning objectives"], answer: 0, explanation: "Rubrics make assessment criteria and standards explicit." }
  ]}
];
