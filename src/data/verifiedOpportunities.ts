export type EarningRegion = "india" | "international";

export type EarningCategory =
  | "AI Training & Data"
  | "Freelance Marketplace"
  | "UX & QA Testing"
  | "Remote Tech & Jobs"
  | "Writing & Marketing"
  | "Telesales & Microtasks"
  | "Bug Bounty";

export interface OpportunityRequirements {
  skills: string[];
  equipment: string[];
  kycAndDocs: string[];
  assessments: string[];
  eligibility: string;
}

export interface VerifiedOpportunity {
  id: string;
  name: string;
  tagline: string;
  region: EarningRegion;
  category: EarningCategory;
  officialUrl: string;
  applyUrl: string;
  payRange: string;
  currency: "INR" | "USD";
  payoutMethods: string[];
  payoutSchedule: string;
  difficulty: "Beginner Friendly" | "Intermediate" | "Expert / Vetted";
  matchingNiches: string[];
  requirements: OpportunityRequirements;
  processSteps: string[];
  scamWarningNote: string;
}

export const VERIFIED_OPPORTUNITIES: VerifiedOpportunity[] = [
  // ================= INDIA (INR / UPI / DOMESTIC BANK) =================
  {
    id: "in-internshala",
    name: "Internshala",
    tagline: "Verified work-from-home internships & fresher remote roles across India.",
    region: "india",
    category: "Remote Tech & Jobs",
    officialUrl: "https://internshala.com",
    applyUrl: "https://internshala.com/internships/work-from-home-internships/",
    payRange: "₹5,000 – ₹35,000 / month",
    currency: "INR",
    payoutMethods: ["Direct Bank Transfer", "UPI (Employer Direct)"],
    payoutSchedule: "Monthly stipend",
    difficulty: "Beginner Friendly",
    matchingNiches: ["Video Editing", "UI/UX Design", "Content Strategy", "AI Automation", "Brand Design"],
    requirements: {
      skills: ["Video editing, graphic design, content writing, digital marketing, or web dev"],
      equipment: ["Laptop or desktop for technical roles; stable 4G/broadband internet"],
      kycAndDocs: ["Updated resume", "Portfolio links (Drive/Behance/GitHub)", "Bank account / UPI for stipend"],
      assessments: ["Custom cover letter per role", "Short company skill assignment"],
      eligibility: "Indian students, freshers, and graduates (18+)"
    },
    processSteps: [
      "Create a 100% complete profile on internshala.com (free, zero registration fee).",
      "Select 'Work from Home' filter and pick your exact skill category.",
      "Write a tailored 2-3 line answer to 'Why should you be hired' with portfolio links.",
      "Complete the employer's short test assignment and attend the online interview.",
      "Confirm the offer letter on Internshala before starting work and receive monthly stipend."
    ],
    scamWarningNote: "Never pay any 'security deposit' or 'training fee' to an employer claiming to hire via Internshala."
  },
  {
    id: "in-squadstack",
    name: "SquadStack",
    tagline: "Flexible app-based remote telesales & customer onboarding for Indian fintech/brands.",
    region: "india",
    category: "Telesales & Microtasks",
    officialUrl: "https://www.squadstack.com",
    applyUrl: "https://telecalling.squadstack.com",
    payRange: "₹12,000 – ₹35,000+ / month",
    currency: "INR",
    payoutMethods: ["Indian Bank Transfer (IMPS/NEFT)"],
    payoutSchedule: "Bi-weekly / Monthly cycle",
    difficulty: "Beginner Friendly",
    matchingNiches: ["Content Strategy", "General"],
    requirements: {
      skills: ["Fluent spoken Hindi and/or English + regional Indian languages", "Persuasive phone communication"],
      equipment: ["Android smartphone (or laptop)", "Wired/clear mic earphones", "Quiet room & stable 4G/Wi-Fi"],
      kycAndDocs: ["PAN Card (mandatory for TDS)", "Aadhaar Card KYC", "Indian savings bank account"],
      assessments: ["Voice & pronunciation test", "Mock sales call assessment & training modules"],
      eligibility: "Indian residents 18+ with valid PAN & Aadhaar"
    },
    processSteps: [
      "Visit telecalling.squadstack.com and submit your mobile number & language preferences.",
      "Complete the voice recording and grammar screening directly inside the portal/app.",
      "Finish the free self-paced training and pass the mock call evaluation.",
      "Complete Aadhaar + PAN KYC and link your Indian bank account.",
      "Pick flexible calling slots daily and earn per qualified connected call and conversion."
    ],
    scamWarningNote: "SquadStack never charges money to join or unlock calling campaigns."
  },
  {
    id: "in-pepper-content",
    name: "Pepper Content (Creators)",
    tagline: "Managed content writing, editing, localization & design briefs from Indian/global brands.",
    region: "india",
    category: "Writing & Marketing",
    officialUrl: "https://www.peppercontent.io",
    applyUrl: "https://www.peppercontent.io/join-the-network/",
    payRange: "₹1,500 – ₹20,000 / project",
    currency: "INR",
    payoutMethods: ["Indian Bank Transfer (NEFT/IMPS)"],
    payoutSchedule: "Post-approval monthly / bi-weekly payout",
    difficulty: "Intermediate",
    matchingNiches: ["Content Strategy", "Brand Design", "UI/UX Design"],
    requirements: {
      skills: ["SEO article writing, copywriting, translation, or brand graphic design"],
      equipment: ["Laptop/desktop", "Grammarly / portfolio samples"],
      kycAndDocs: ["PAN Card (for TDS compliance)", "Bank account details"],
      assessments: ["Live sample writing or design test assignment graded by editors"],
      eligibility: "Freelance writers, editors, designers in India (18+)"
    },
    processSteps: [
      "Apply at peppercontent.io/join-the-network with your niche and best 3 published samples.",
      "Pass the timed sample test task without using raw AI copy-paste.",
      "Once approved into the creator network, set your availability and rates.",
      "Claim matching brand briefs on the Pepper dashboard and submit before deadline.",
      "Receive automated payout to your Indian bank after editor/client sign-off."
    ],
    scamWarningNote: "AI-generated plagiarized submissions lead to permanent rejection."
  },
  {
    id: "in-unstop",
    name: "Unstop",
    tagline: "Paid hackathons, case competitions, freelance challenges & remote tech jobs in India.",
    region: "india",
    category: "Remote Tech & Jobs",
    officialUrl: "https://unstop.com",
    applyUrl: "https://unstop.com/jobs",
    payRange: "₹10,000 – ₹5,00,000+ (prizes & stipends)",
    currency: "INR",
    payoutMethods: ["Bank Transfer", "UPI"],
    payoutSchedule: "Upon challenge results / monthly for jobs",
    difficulty: "Intermediate",
    matchingNiches: ["AI Automation", "UI/UX Design", "Brand Design", "3D Motion"],
    requirements: {
      skills: ["Coding, product case study, UI/UX prototyping, or data analytics"],
      equipment: ["Laptop with stable internet"],
      kycAndDocs: ["Verified profile / College or Corporate ID", "PAN & Bank/UPI for cash prize transfer"],
      assessments: ["Online MCQs, coding rounds, or pitch deck submissions"],
      eligibility: "Indian students, developers, designers, and early-career pros"
    },
    processSteps: [
      "Sign up free on unstop.com and verify your email & phone.",
      "Filter 'Competitions' (cash prizes) or 'Jobs/Internships -> Work from Home'.",
      "Register solo or with a team before the deadline.",
      "Submit your working prototype, deck, or coding test.",
      "Win cash rewards directly to bank/UPI or convert corporate challenges into remote job offers."
    ],
    scamWarningNote: "Always apply only to verified corporate badges on Unstop."
  },
  {
    id: "in-workflexi",
    name: "Workflexi",
    tagline: "Indian marketplace for verified freelance & part-time tech/non-tech projects.",
    region: "india",
    category: "Freelance Marketplace",
    officialUrl: "https://www.workflexi.in",
    applyUrl: "https://www.workflexi.in",
    payRange: "₹1,000 – ₹50,000 / gig",
    currency: "INR",
    payoutMethods: ["Indian Bank Transfer", "UPI"],
    payoutSchedule: "Milestone / project completion",
    difficulty: "Beginner Friendly",
    matchingNiches: ["Video Editing", "Brand Design", "Content Strategy", "AI Automation"],
    requirements: {
      skills: ["Web dev, design, digital marketing, video editing, or operations"],
      equipment: ["Laptop or desktop", "Stable internet"],
      kycAndDocs: ["PAN Card", "Aadhaar verification", "Indian bank account"],
      assessments: ["Profile completeness & portfolio review"],
      eligibility: "Indian freelancers & gig workers (18+)"
    },
    processSteps: [
      "Create a freelancer account on workflexi.in.",
      "Complete KYC verification and upload portfolio samples.",
      "Browse open domestic remote gigs and submit concise proposals.",
      "Deliver agreed milestones on time.",
      "Withdraw earnings directly to your Indian bank account or UPI."
    ],
    scamWarningNote: "Keep all milestone agreements and payments inside the official platform."
  },
  {
    id: "in-pollpe",
    name: "PollPe & Funngro",
    tagline: "Micro-tasks, consumer surveys & youth brand gigs with fast low-threshold UPI cashouts.",
    region: "india",
    category: "Telesales & Microtasks",
    officialUrl: "https://pollpe.app",
    applyUrl: "https://pollpe.app",
    payRange: "₹500 – ₹8,000 / month (side micro-income)",
    currency: "INR",
    payoutMethods: ["Direct UPI (GPay / PhonePe / Paytm)"],
    payoutSchedule: "Instant / 24-48 hrs once threshold (~₹50+) is reached",
    difficulty: "Beginner Friendly",
    matchingNiches: ["Content Strategy", "General"],
    requirements: {
      skills: ["Smartphone literacy, honest survey responses, basic social/content tasks"],
      equipment: ["Android/iOS smartphone", "Active internet"],
      kycAndDocs: ["Valid Indian mobile number", "Verified UPI ID (Funngro requires parent consent for teens)"],
      assessments: ["Consistent profile answers (quality checks reject speed-clicking)"],
      eligibility: "Indian users (PollPe: 18+; Funngro: 14-22 with parental verification)"
    },
    processSteps: [
      "Download official PollPe (or Funngro at funngro.com) only from verified website/Play Store.",
      "Complete your demographic profile honestly.",
      "Attempt matched brand surveys or simple digital micro-projects.",
      "Wait for task verification (usually 24 hours).",
      "Withdraw coins/balance straight to your UPI ID."
    ],
    scamWarningNote: "Avoid fake Telegram 'like & subscribe' clones; real micro-task apps NEVER ask you to deposit money first."
  },

  // ================= INTERNATIONAL (USD / WISE / PAYPAL / GLOBAL) =================
  {
    id: "intl-outlier",
    name: "Outlier (by Scale AI)",
    tagline: "Train frontier LLMs by rating, rewriting & fact-checking AI responses globally.",
    region: "international",
    category: "AI Training & Data",
    officialUrl: "https://outlier.ai",
    applyUrl: "https://app.outlier.ai",
    payRange: "$15 – $50+ / hr USD",
    currency: "USD",
    payoutMethods: ["PayPal", "AirTM (Global)"],
    payoutSchedule: "Weekly (every Tuesday)",
    difficulty: "Intermediate",
    matchingNiches: ["AI Automation", "Content Strategy"],
    requirements: {
      skills: ["Strong English writing/logic OR Coding (Python/JS/C++), Math, Physics, Regional Languages"],
      equipment: ["Desktop or laptop (Chrome browser)", "High-speed broadband"],
      kycAndDocs: ["Government Passport / National ID (Persona KYC)", "LinkedIn profile", "PayPal or AirTM account"],
      assessments: ["Unpaid domain qualification & style-guide training modules"],
      eligibility: "Global remote contributors 18+ in supported countries (includes India, US, EU, LATAM)"
    },
    processSteps: [
      "Visit app.outlier.ai and select an open domain track matching your real expertise.",
      "Complete Persona ID verification with your original government ID (one account per person).",
      "Pass the domain assessment & unpaid onboarding rubrics carefully.",
      "Claim active task batches on your dashboard and follow quality guidelines strictly.",
      "Link PayPal or AirTM to receive automated weekly USD payouts every Tuesday."
    ],
    scamWarningNote: "Never buy/sell Outlier accounts or use ChatGPT on assessments — accounts are permanently banned."
  },
  {
    id: "intl-mercor",
    name: "Mercor",
    tagline: "High-paying AI lab talent marketplace for engineers, writers & domain specialists.",
    region: "international",
    category: "AI Training & Data",
    officialUrl: "https://www.mercor.com",
    applyUrl: "https://work.mercor.com",
    payRange: "$20 – $210+ / hr USD",
    currency: "USD",
    payoutMethods: ["Stripe Connect", "Wise"],
    payoutSchedule: "Weekly payouts",
    difficulty: "Expert / Vetted",
    matchingNiches: ["AI Automation", "UI/UX Design", "Content Strategy"],
    requirements: {
      skills: ["Software engineering, ML, finance, law, medicine, or expert technical writing"],
      equipment: ["Laptop with working webcam & microphone", "Quiet interview environment"],
      kycAndDocs: ["Detailed PDF Resume", "Government ID verification", "Wise or Stripe supported payout account"],
      assessments: ["20-minute AI-conducted technical/domain video interview + project tests"],
      eligibility: "Global remote experts (highly selective; domain depth required)"
    },
    processSteps: [
      "Go to work.mercor.com and upload your updated CV/Resume.",
      "Browse open AI evaluation & engineering contracts and click Apply.",
      "Complete the automated AI voice/video interview honestly without external scripts.",
      "Pass any domain-specific follow-up evaluation.",
      "Track hours and receive weekly USD payouts via Stripe Connect or Wise."
    ],
    scamWarningNote: "Mercor is 100% free to apply; ignore third-party 'guaranteed job' brokers."
  },
  {
    id: "intl-dataannotation",
    name: "DataAnnotation.tech",
    tagline: "Evaluate AI models, write complex prompts & debug LLM code on flexible hours.",
    region: "international",
    category: "AI Training & Data",
    officialUrl: "https://dataannotation.tech",
    applyUrl: "https://app.dataannotation.tech",
    payRange: "$20 – $40+ / hr USD",
    currency: "USD",
    payoutMethods: ["PayPal (USD)"],
    payoutSchedule: "On-demand (after 3–7 day approval window)",
    difficulty: "Intermediate",
    matchingNiches: ["AI Automation", "Content Strategy"],
    requirements: {
      skills: ["Exceptional English reading/writing logic OR Python/JS/SQL/C++ coding"],
      equipment: ["Desktop or laptop", "Reliable internet"],
      kycAndDocs: ["Valid phone number", "Verified PayPal account matching your identity"],
      assessments: ["Strict unpaid Starter Assessment (~45-60 mins) testing reasoning & instruction following"],
      eligibility: "Currently concentrated in US, UK, Canada, Ireland, Australia, NZ (check signup availability)"
    },
    processSteps: [
      "Sign up at app.dataannotation.tech with your real email and phone.",
      "Take the Starter Assessment carefully — verify every fact and write original answers.",
      "Wait 3–14 days for manual review email (only top scorers get approved).",
      "Complete paid qualification tests to unlock $20/hr generalist or $40+/hr coding projects.",
      "Log time accurately and withdraw USD directly to PayPal."
    ],
    scamWarningNote: "Do not use VPNs or AI tools during the starter test — your account will be silently rejected."
  },
  {
    id: "intl-alignerr",
    name: "Alignerr (by Labelbox)",
    tagline: "Specialized AI alignment, coding, math & multilingual reasoning projects.",
    region: "international",
    category: "AI Training & Data",
    officialUrl: "https://www.alignerr.com",
    applyUrl: "https://app.alignerr.com",
    payRange: "$15 – $120 / hr USD",
    currency: "USD",
    payoutMethods: ["Stripe", "Wise", "Deel"],
    payoutSchedule: "Weekly / Project cycle",
    difficulty: "Intermediate",
    matchingNiches: ["AI Automation", "Content Strategy"],
    requirements: {
      skills: ["Coding, Mathematics, Science, Linguistics, or Creative/Technical Writing"],
      equipment: ["Laptop/desktop", "Stable internet"],
      kycAndDocs: ["Government ID verification", "Contractor tax profile", "Wise/Stripe/Deel account"],
      assessments: ["Role-specific automated skill & AI reasoning assessments"],
      eligibility: "Global remote specialists 18+ in eligible regions"
    },
    processSteps: [
      "Register at app.alignerr.com and choose your core specialties.",
      "Complete the skill assessments (typically 15–30 minutes per subject).",
      "Complete ID verification and contractor onboarding once invited.",
      "Join active Labelbox project channels for instructions and rubrics.",
      "Submit tasks and get paid weekly via Stripe/Wise/Deel."
    ],
    scamWarningNote: "Pay rates vary significantly by project complexity; check each project brief before starting."
  },
  {
    id: "intl-prolific",
    name: "Prolific",
    tagline: "Gold-standard academic research studies & ethical AI feedback micro-tasks.",
    region: "international",
    category: "UX & QA Testing",
    officialUrl: "https://www.prolific.com",
    applyUrl: "https://www.prolific.com",
    payRange: "$8 – $18+ / hr USD",
    currency: "USD",
    payoutMethods: ["PayPal", "Wise"],
    payoutSchedule: "Instant cashout once $6 / £6 balance is approved",
    difficulty: "Beginner Friendly",
    matchingNiches: ["General", "Content Strategy"],
    requirements: {
      skills: ["Careful reading comprehension", "Honest attention checks"],
      equipment: ["Laptop/desktop (required for most studies)", "Stable home Wi-Fi (no VPNs)"],
      kycAndDocs: ["Government Photo ID + selfie verification", "PayPal or Wise account"],
      assessments: ["Onboarding attention check & complete 'About You' demographic profile"],
      eligibility: "Supported OECD/partner countries 18+ (waitlist may apply by country)"
    },
    processSteps: [
      "Join the participant waitlist at prolific.com.",
      "Once invited, verify your Government ID and link PayPal or Wise.",
      "Fill out 100% of the 'About You' demographic questions truthfully.",
      "Keep the dashboard open to reserve matched academic/AI studies quickly.",
      "Cash out approved earnings in USD/GBP to PayPal or Wise."
    ],
    scamWarningNote: "Never use VPNs or proxy IPs — Prolific automatically blocks VPN traffic."
  },
  {
    id: "intl-usertesting",
    name: "UserTesting",
    tagline: "Get paid to speak your thoughts aloud while testing websites and mobile apps.",
    region: "international",
    category: "UX & QA Testing",
    officialUrl: "https://www.usertesting.com",
    applyUrl: "https://www.usertesting.com/get-started/become-a-tester",
    payRange: "$10 / 20-min test · $30–$60+ live interviews",
    currency: "USD",
    payoutMethods: ["PayPal (USD)"],
    payoutSchedule: "14 days after each completed test",
    difficulty: "Beginner Friendly",
    matchingNiches: ["UI/UX Design", "General"],
    requirements: {
      skills: ["Clear spoken English", "Ability to narrate UX friction clearly while clicking"],
      equipment: ["Windows/Mac laptop or iOS/Android phone", "Clear microphone", "Quiet room"],
      kycAndDocs: ["Verified PayPal account", "Email verification"],
      assessments: ["1 recorded Practice Test reviewed by UserTesting QA team"],
      eligibility: "18+ globally in supported countries (India is supported for many contributor panels)"
    },
    processSteps: [
      "Apply at usertesting.com/get-started/become-a-tester.",
      "Install their screen/mic recorder and complete the sample practice test cleanly.",
      "Wait for approval email (usually 3–7 days).",
      "Answer short screener questions honestly to qualify for $10 unmoderated or $30–$60 live tests.",
      "Receive automatic PayPal payout exactly 14 days after test upload."
    ],
    scamWarningNote: "Low mic quality or background noise leads to 1-star ratings and fewer tests."
  },
  {
    id: "intl-testlio",
    name: "Testlio",
    tagline: "Managed freelance software & mobile QA testing network for top global tech brands.",
    region: "international",
    category: "UX & QA Testing",
    officialUrl: "https://testlio.com",
    applyUrl: "https://platform.testlio.com/register",
    payRange: "$15 – $35+ / hr USD",
    currency: "USD",
    payoutMethods: ["PayPal", "Payoneer", "Bank Transfer"],
    payoutSchedule: "Weekly / Bi-weekly after run sign-off",
    difficulty: "Intermediate",
    matchingNiches: ["UI/UX Design", "AI Automation"],
    requirements: {
      skills: ["Manual QA testing, bug reproduction steps, crash logs, localization testing"],
      equipment: ["Physical Android/iOS phones and/or Windows/Mac devices (no emulators)"],
      kycAndDocs: ["Verified ID", "PayPal/Payoneer/Bank payout profile"],
      assessments: ["QA knowledge quiz & sandbox bug-reporting evaluation"],
      eligibility: "Global freelance QA testers 18+"
    },
    processSteps: [
      "Register at platform.testlio.com/register and list every real physical device you own.",
      "Complete your language, testing type, and QA experience profile.",
      "Pass the Testlio onboarding quiz and practice bug report review.",
      "Accept scheduled test cycle invitations when apps match your devices.",
      "Submit reproducible bug reports with screen recordings & logs to earn hourly/task pay."
    ],
    scamWarningNote: "Duplicate or low-detail bug reports are rejected; follow test plans strictly."
  },
  {
    id: "intl-upwork",
    name: "Upwork",
    tagline: "World's largest client marketplace for freelance dev, design, video editing & AI.",
    region: "international",
    category: "Freelance Marketplace",
    officialUrl: "https://www.upwork.com",
    applyUrl: "https://www.upwork.com/nx/signup/",
    payRange: "$15 – $150+ / hr USD",
    currency: "USD",
    payoutMethods: ["Wise", "Payoneer", "Direct Local Bank", "PayPal"],
    payoutSchedule: "Weekly (hourly) / 5-day clearing (fixed price)",
    difficulty: "Intermediate",
    matchingNiches: ["Video Editing", "UI/UX Design", "Brand Design", "3D Motion", "AI Automation", "Content Strategy"],
    requirements: {
      skills: ["Verifiable portfolio in coding, video editing, design, marketing, or AI automation"],
      equipment: ["Dedicated laptop/desktop & broadband"],
      kycAndDocs: ["Passport/National ID video verification", "W-8BEN tax form (for non-US)", "PAN (for India GST/tax compliance)"],
      assessments: ["Connects required to submit proposals; identity badge verification"],
      eligibility: "Global freelancers 18+ (Upwork charges a 10% service fee)"
    },
    processSteps: [
      "Create a specialized profile focused on one clear skill (not 'I do everything').",
      "Upload 3–5 strong portfolio case studies with measurable outcomes.",
      "Submit customized proposals addressing the client's first 2 sentences immediately.",
      "Only start work once a funded Escrow milestone or hourly contract is active.",
      "Withdraw USD to Wise, Payoneer, or your local bank (avoid poor bank FX spreads)."
    ],
    scamWarningNote: "NEVER move communication to Telegram before a contract is funded on Upwork."
  },
  {
    id: "intl-contra",
    name: "Contra",
    tagline: "Commission-free freelance network for independent designers, devs & creators.",
    region: "international",
    category: "Freelance Marketplace",
    officialUrl: "https://contra.com",
    applyUrl: "https://contra.com",
    payRange: "$25 – $125+ / hr USD (0% freelancer fee)",
    currency: "USD",
    payoutMethods: ["Stripe", "Wise", "USDC", "Direct Bank"],
    payoutSchedule: "Upon milestone / contract release",
    difficulty: "Intermediate",
    matchingNiches: ["UI/UX Design", "Brand Design", "Video Editing", "3D Motion", "AI Automation"],
    requirements: {
      skills: ["Visual portfolio in UI/UX, Framer/Webflow, video editing, branding, or engineering"],
      equipment: ["Laptop/desktop"],
      kycAndDocs: ["Government ID verification", "Payout wallet/bank verification"],
      assessments: ["Curated portfolio quality check for discovery feed"],
      eligibility: "Global independent freelancers 18+"
    },
    processSteps: [
      "Sign up at contra.com and build a visual portfolio with live project links.",
      "Publish clear fixed-scope service packages (e.g. 'SaaS Landing Page - $800').",
      "Apply to verified freelance job boards or send Contra proposals to off-platform clients.",
      "Use Contra Contracts & Escrow with zero platform commission cut from freelancers.",
      "Withdraw 100% of your project fee via Stripe/Wise/bank."
    ],
    scamWarningNote: "Ensure clients fund the project milestone inside Contra before delivering source files."
  },
  {
    id: "intl-turing",
    name: "Turing",
    tagline: "Long-term remote U.S./global engineering & AI trainer contracts for vetted developers.",
    region: "international",
    category: "Remote Tech & Jobs",
    officialUrl: "https://www.turing.com",
    applyUrl: "https://work.turing.com",
    payRange: "$3,000 – $10,000+ / month USD",
    currency: "USD",
    payoutMethods: ["Deel", "Wise", "International Wire"],
    payoutSchedule: "Monthly / Bi-weekly contractor payroll",
    difficulty: "Expert / Vetted",
    matchingNiches: ["AI Automation"],
    requirements: {
      skills: ["3+ to 5+ years experience in Python, React, Node, Java, Go, or LLM/ML engineering"],
      equipment: ["High-spec dev machine & fast broadband"],
      kycAndDocs: ["Resume", "Government ID", "International tax/contractor agreement"],
      assessments: ["Automated coding challenges, algorithmic vetting & live technical interview"],
      eligibility: "Global software & AI engineers (strong India & global remote presence)"
    },
    processSteps: [
      "Apply at work.turing.com and upload your engineering resume.",
      "Pass automated stack quizzes and live algorithmic coding problems.",
      "Complete English & technical architecture screening interview.",
      "Get matched with U.S./global AI labs or SaaS engineering teams.",
      "Receive steady monthly USD contractor payouts."
    ],
    scamWarningNote: "Cheating or dual-screen assistance during coding interviews results in permanent ban."
  },
  {
    id: "intl-wellfound",
    name: "Wellfound & WeWorkRemotely",
    tagline: "Direct full-time & contract remote roles at funded global tech startups.",
    region: "international",
    category: "Remote Tech & Jobs",
    officialUrl: "https://wellfound.com",
    applyUrl: "https://wellfound.com/jobs",
    payRange: "$2,000 – $12,000+ / month USD",
    currency: "USD",
    payoutMethods: ["Deel", "Remote.com", "Wise", "Direct Wire"],
    payoutSchedule: "Monthly / Bi-weekly salary",
    difficulty: "Expert / Vetted",
    matchingNiches: ["UI/UX Design", "AI Automation", "Brand Design", "Content Strategy"],
    requirements: {
      skills: ["Software engineering, product design, growth marketing, or customer success"],
      equipment: ["Laptop & remote home office setup"],
      kycAndDocs: ["Tailored resume, GitHub/Dribbble links", "Passport/ID for EOR onboarding (Deel/Remote)"],
      assessments: ["Startup take-home projects & founder/team interviews"],
      eligibility: "Global candidates matching role timezone overlap (check 'Remote Anywhere' tag)"
    },
    processSteps: [
      "Create a complete startup profile on wellfound.com/jobs (also check weworkremotely.com and remotive.com).",
      "Filter specifically by 'Remote' + 'Open to Worldwide / Anywhere' or your timezone.",
      "Write a crisp note directly to the founder/hiring manager with a relevant work link.",
      "Complete technical/design interview rounds.",
      "Sign an international contractor or EOR (Deel/Remote) agreement and get paid in USD."
    ],
    scamWarningNote: "Real startups never interview solely via text on Telegram or ask you to buy equipment from a 'vendor link'."
  },
  {
    id: "intl-hackerone",
    name: "HackerOne",
    tagline: "Crowdsourced ethical hacking & bug bounty rewards from Fortune 500 & tech firms.",
    region: "international",
    category: "Bug Bounty",
    officialUrl: "https://www.hackerone.com",
    applyUrl: "https://hackerone.com/users/sign_up",
    payRange: "$100 – $50,000+ / valid vulnerability",
    currency: "USD",
    payoutMethods: ["PayPal", "Payoneer", "Wise", "Bank Wire"],
    payoutSchedule: "Upon triage & severity validation",
    difficulty: "Expert / Vetted",
    matchingNiches: ["AI Automation"],
    requirements: {
      skills: ["Web/API security, OWASP Top 10, authentication bypass, Burp Suite, code auditing"],
      equipment: ["Linux/Mac/Windows security testing setup"],
      kycAndDocs: ["Government ID KYC + tax documentation before first bounty payout"],
      assessments: ["HackerOne CTF / Hacker101 recommended for beginners; strict scope compliance"],
      eligibility: "Global security researchers (18+, subject to OFAC sanctions list)"
    },
    processSteps: [
      "Sign up at hackerone.com and complete Hacker101 free labs if learning.",
      "Carefully read a program's In-Scope vs Out-of-Scope domains before testing.",
      "Test ethically without disrupting live user data or running destructive scanners.",
      "Write a clear Proof-of-Concept (PoC) reproduction report with security impact.",
      "Collect verified USD bounties via Wise/PayPal/Bank once triaged."
    ],
    scamWarningNote: "Testing out-of-scope targets or extorting companies is illegal; always stay strictly within program rules."
  }
];

export const DISCONTINUED_NOTICES = [
  {
    name: "Chegg India (Q&A Subject Matter Expert)",
    status: "Wound Down / Discontinued",
    note: "Chegg concluded its global Q&A expert authoring operations, so new SME Q&A payouts are no longer a reliable active path. Use Outlier, Mercor, or Pepper Content instead."
  }
];
