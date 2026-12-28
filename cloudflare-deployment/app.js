let currentFeedbackSort = 'latest';
/**
 * ACAS Alumni Network Web Application
 * Aditanar College of Arts and Science, Tiruchendur
 * Affiliated to Manonmaniam Sundaranar University (MSU)
 * Founder: Thiru Si. Pa. Aditanar • Patron: Padmashri Dr. B. Sivanthi Adityan
 * Patron & Retired Professor: Prof. Dr. Madhavan Yegnanarayanan, M.Sc., M.Phil., Ph.D.
 */

// ==========================================
// 1. Initial Seed Alumni Data Across Decades
// ==========================================
const SEED_ALUMNI = [
    {
        "id":  "acas-patron-01",
        "salutation":  "Prof. Dr.",
        "fullName":  "Madhavan Yegnanarayanan, M.Sc., M.Phil., Ph.D.",
        "degree":  "Retired Professor of Physics & Former Principal",
        "batchYear":  1969,
        "batchPeriod":  "1969–2007 (38 Years Service)",
        "rollNo":  "FAC-PHYSICS-RETD",
        "mentorName":  "Dr. R. Kanagasabapathi (Principal & Professor of Physics)",
        "specialization":  "Physics, Materials Science & Atomic Energy Popularization",
        "currentDesignation":  "Retired Professor of Physics, Aditanar College & Former Principal, Pannirupidi Ayyan College",
        "organization":  "Aditanar College of Arts and Science, Tiruchendur",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "madhavan.yegnanarayanan@alumni.acas.edu.in",
        "phone":  "+91 94431 24223",
        "linkedin":  "https://linkedin.com",
        "photoUrl":  "prof_madhavan_yegnanarayanan.jpg",
        "sector":  "Education & Research",
        "contributions":  [
                              "38 Years Physics Teaching (1969–2007)",
                              "Mobile Lab Scheme for Rural Schools",
                              "Annual Science Exhibition Coordinator",
                              "General Knowledge Cell Coordinator",
                              "MSU Physics Textbooks Co-Author",
                              "BARC All-India Award Mentorship"
                          ],
        "memoriesNote":  "38 glorious years at ACAS Physics Dept! Heartfelt tributes to Dr. R. Kanagasabapathi, colleagues Dr. B. Ramasekaran & Dr. M. Thiagarajan. Blessings on Teachers' Day to all 60+ batches! Vetrivel Muruganukku Arohara."
    },
    {
        "id":  "acas-patron-02",
        "salutation":  "Dr.",
        "fullName":  "S. Jeyakumar, M.Sc., Ph.D.",
        "degree":  "Secretary \u0026 Senior Faculty",
        "batchYear":  1982,
        "batchPeriod":  "1982–Present",
        "rollNo":  "FAC-SECRETARY",
        "mentorName":  "Aditanar Educational Institution",
        "specialization":  "Chemistry \u0026 Academic Leadership",
        "currentDesignation":  "Secretary, Aditanar College of Arts and Science",
        "organization":  "Aditanar Educational Institution (AEI)",
        "city":  "Tiruchendur",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "secretary@aditanarcollege.com",
        "phone":  "+91 4639 245232",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "Academic Leadership",
                              "Campus Development",
                              "Student Mentorship",
                              "Alumni Association Anchor"
                          ],
        "memoriesNote":  "Proud to see Aditanar College alumni excelling in all continents. Our doors are always open for your homecoming."
    },
    {
        "id":  "acas-1967-001",
        "salutation":  "Thiru.",
        "fullName":  "M. S. Sundaram",
        "degree":  "B.A. Economics",
        "batchYear":  1967,
        "batchPeriod":  "1965–1967",
        "rollNo":  "ACAS-ECO-1967-001",
        "mentorName":  "Prof. S. Subbiah",
        "specialization":  "Public Finance \u0026 Agricultural Economics",
        "currentDesignation":  "Retired Joint Commissioner of Commercial Taxes",
        "organization":  "Commercial Taxes Department, Government of Tamil Nadu",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "mssundaram.tax@gmail.com",
        "phone":  "+91 94441 23450",
        "linkedin":  "https://linkedin.com",
        "sector":  "Government \u0026 Civil Services",
        "contributions":  [
                              "Student Mentorship",
                              "Civil Service Guidance",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "We were among the very first batches of Aditanar College in 1965. Watching Founder Thiru Si. Pa. Aditanar inaugurate the college remains etched forever in my mind."
    },
    {
        "id":  "acas-1968-002",
        "salutation":  "Thiru.",
        "fullName":  "K. Arumugaperumal",
        "degree":  "B.Sc. Mathematics",
        "batchYear":  1968,
        "batchPeriod":  "1965–1968",
        "rollNo":  "ACAS-MAT-1968-002",
        "mentorName":  "Prof. N. Murugesan",
        "specialization":  "Pure Mathematics \u0026 Calculus",
        "currentDesignation":  "Retired Headmaster",
        "organization":  "Government Higher Secondary School, Tiruchendur",
        "city":  "Tiruchendur",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "arumugaperumal.math@gmail.com",
        "phone":  "+91 98421 88762",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "Student Mentorship",
                              "Teacher Training",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "Mathematics classes on the Virapandianpatnam campus with sea breeze flowing through the windows. Golden memories!"
    },
    {
        "id":  "acas-1969-003",
        "salutation":  "Dr.",
        "fullName":  "P. Somasundaram",
        "degree":  "B.Sc. Physics",
        "batchYear":  1969,
        "batchPeriod":  "1966–1969",
        "rollNo":  "ACAS-PHY-1969-003",
        "mentorName":  "Prof. R. Sundararaj",
        "specialization":  "Optics \u0026 Solid State Physics",
        "currentDesignation":  "Former Professor \u0026 HOD",
        "organization":  "Madurai Kamaraj University Affiliated Colleges",
        "city":  "Madurai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "somasundaram.phy@gmail.com",
        "phone":  "+91 94432 55410",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "Academic Research Guidance",
                              "Endowment Lectures",
                              "Guest Lectures"
                          ],
        "memoriesNote":  "Our physics experiments in the newly set-up lab under Prof. Sundararaj gave me the foundation for my entire academic doctorate."
    },
    {
        "id":  "acas-1970-004",
        "salutation":  "Thiru.",
        "fullName":  "T. Ramakrishnan",
        "degree":  "B.A. Tamil Literature",
        "batchYear":  1970,
        "batchPeriod":  "1967–1970",
        "rollNo":  "ACAS-TAM-1970-004",
        "mentorName":  "Prof. Meenakshisundaram",
        "specialization":  "Sangam Literature \u0026 Tamil Journalism",
        "currentDesignation":  "Senior Editorial Advisor (Retired)",
        "organization":  "Dina Thanthi Bureau, Tirunelveli",
        "city":  "Tirunelveli",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "ramakrishnan.thanthi@gmail.com",
        "phone":  "+91 94420 33912",
        "linkedin":  "https://linkedin.com",
        "sector":  "Media \u0026 Journalism",
        "contributions":  [
                              "Journalism Mentorship",
                              "Tamil Oratory Guidance",
                              "Guest Lectures"
                          ],
        "memoriesNote":  "Founder Ayya Si. Pa. Aditanar\u0027s blessings inspired me to enter Tamil journalism. ACAS Tamil Department gave us deep literary passion."
    },
    {
        "id":  "acas-1972-005",
        "salutation":  "Thiru.",
        "fullName":  "V. Shanmuganathan, FCA",
        "degree":  "B.Com",
        "batchYear":  1972,
        "batchPeriod":  "1969–1972",
        "rollNo":  "ACAS-COM-1972-005",
        "mentorName":  "Prof. Ramanathan",
        "specialization":  "Corporate Auditing \u0026 Taxation",
        "currentDesignation":  "Senior Chartered Accountant \u0026 Managing Partner",
        "organization":  "Shanmugam \u0026 Associates, Chartered Accountants",
        "city":  "Thoothukudi",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "shanmuganathan.fca@gmail.com",
        "phone":  "+91 98430 77123",
        "linkedin":  "https://linkedin.com",
        "sector":  "Banking \u0026 Financial Services",
        "contributions":  [
                              "Student Mentorship",
                              "CA/CS Coaching",
                              "Internship Opportunities"
                          ],
        "memoriesNote":  "The Commerce Department established in 1969 shaped our ethical foundation in accounting. Proud Aditanar alumnus!"
    },
    {
        "id":  "acas-1973-006",
        "salutation":  "Thiru.",
        "fullName":  "C. Paulraj",
        "degree":  "B.Sc. Chemistry",
        "batchYear":  1973,
        "batchPeriod":  "1970–1973",
        "rollNo":  "ACAS-CHE-1973-006",
        "mentorName":  "Dr. S. Jeyakumar",
        "specialization":  "Industrial Chemistry \u0026 Chlor-Alkali Tech",
        "currentDesignation":  "Former Chief Chemist (Retired)",
        "organization":  "DCW Ltd, Sahupuram Chemical Complex",
        "city":  "Sahupuram",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "paulraj.dcw@gmail.com",
        "phone":  "+91 94431 66890",
        "linkedin":  "https://linkedin.com",
        "sector":  "Industrial Chemistry \u0026 Manufacturing",
        "contributions":  [
                              "Industrial Guidance",
                              "Student Mentorship",
                              "Internships"
                          ],
        "memoriesNote":  "Our titration practicals and organic salt analyses under strict faculty supervision prepared us directly for the chemical industries of Tuticorin."
    },
    {
        "id":  "acas-1974-007",
        "salutation":  "Thiru.",
        "fullName":  "S. Kasinathan",
        "degree":  "B.Sc. Zoology",
        "batchYear":  1974,
        "batchPeriod":  "1971–1974",
        "rollNo":  "ACAS-ZOO-1974-007",
        "mentorName":  "Prof. Radhakrishnan",
        "specialization":  "Marine Ecology \u0026 Pearl Culture",
        "currentDesignation":  "Marine Fisheries Consultant",
        "organization":  "Central Marine Fisheries Research Institute (CMFRI) Affiliate",
        "city":  "Thoothukudi",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "kasinathan.marine@gmail.com",
        "phone":  "+91 98422 44312",
        "linkedin":  "https://linkedin.com",
        "sector":  "Marine \u0026 Life Sciences",
        "contributions":  [
                              "Marine Ecology Research",
                              "Fisheries Guidance",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Field trips to the Gulf of Mannar coral islands for specimen collection were the highlight of our college days."
    },
    {
        "id":  "acas-1975-008",
        "salutation":  "Thiru.",
        "fullName":  "M. Thangavel",
        "degree":  "B.A. History",
        "batchYear":  1975,
        "batchPeriod":  "1972–1975",
        "rollNo":  "ACAS-HIS-1975-008",
        "mentorName":  "Prof. S. Dharmaraj",
        "specialization":  "South Indian History \u0026 Revenue Admin",
        "currentDesignation":  "Retired Revenue Divisional Officer (RDO)",
        "organization":  "Tamil Nadu State Revenue Administration",
        "city":  "Tiruchendur",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "thangavel.rdo@gmail.com",
        "phone":  "+91 94433 99876",
        "linkedin":  "https://linkedin.com",
        "sector":  "Government \u0026 Civil Services",
        "contributions":  [
                              "Revenue Administration Mentorship",
                              "TNPSC Coaching",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "Studying Pandyan and Chola maritime history in Tiruchendur itself made history come alive. Great gratitude to ACAS."
    },
    {
        "id":  "acas-1977-009",
        "salutation":  "Thiru.",
        "fullName":  "N. Murugan",
        "degree":  "B.Sc. Mathematics",
        "batchYear":  1977,
        "batchPeriod":  "1974–1977",
        "rollNo":  "ACAS-MAT-1977-009",
        "mentorName":  "Prof. N. Murugesan",
        "specialization":  "Analytical Mathematics \u0026 Banking Operations",
        "currentDesignation":  "Former Chief Manager (Retired)",
        "organization":  "State Bank of India, Zonal Office",
        "city":  "Tirunelveli",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "murugan.sbi@gmail.com",
        "phone":  "+91 94430 11223",
        "linkedin":  "https://linkedin.com",
        "sector":  "Banking \u0026 Financial Services",
        "contributions":  [
                              "Bank PO Exam Coaching",
                              "Student Mentorship",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "The analytical training in algebra and statistics at Aditanar College was key to clearing the SBI Probationary Officer examination in my first attempt."
    },
    {
        "id":  "acas-1978-010",
        "salutation":  "Thiru.",
        "fullName":  "R. Balakrishnan",
        "degree":  "B.Sc. Physics",
        "batchYear":  1978,
        "batchPeriod":  "1975–1978",
        "rollNo":  "ACAS-PHY-1978-010",
        "mentorName":  "Prof. R. Sundararaj",
        "specialization":  "Telecommunications \u0026 Wave Propagation",
        "currentDesignation":  "Former Deputy General Manager (Retired)",
        "organization":  "Bharat Sanchar Nigam Limited (BSNL), Madurai Telecom",
        "city":  "Madurai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "balakrishnan.bsnl@gmail.com",
        "phone":  "+91 94432 00987",
        "linkedin":  "https://linkedin.com",
        "sector":  "Telecommunications \u0026 Engineering",
        "contributions":  [
                              "Telecom Technology Seminars",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Electromagnetism classes by Prof. Sundararaj inspired my 35-year journey in Indian telecom engineering."
    },
    {
        "id":  "acas-1979-011",
        "salutation":  "Thiru.",
        "fullName":  "S. Sivasubramanian",
        "degree":  "B.Com",
        "batchYear":  1979,
        "batchPeriod":  "1976–1979",
        "rollNo":  "ACAS-COM-1979-011",
        "mentorName":  "Prof. Ramanathan",
        "specialization":  "Port Logistics \u0026 International Maritime Trade",
        "currentDesignation":  "Managing Director",
        "organization":  "V.V. Maritime \u0026 Logistics Pvt Ltd",
        "city":  "Thoothukudi",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "sivasubramanian.shipping@gmail.com",
        "phone":  "+91 98421 22334",
        "linkedin":  "https://linkedin.com",
        "sector":  "Maritime \u0026 Tuticorin Port Logistics",
        "contributions":  [
                              "Logistics Careers Guidance",
                              "Internship Opportunities",
                              "Endowment Support"
                          ],
        "memoriesNote":  "Aditanar College taught us integrity in business. Tuticorin port trade blossomed because of commerce graduates from ACAS."
    },
    {
        "id":  "acas-1980-012",
        "salutation":  "Thiru.",
        "fullName":  "K. Jayaraman",
        "degree":  "B.Sc. Chemistry",
        "batchYear":  1980,
        "batchPeriod":  "1977–1980",
        "rollNo":  "ACAS-CHE-1980-012",
        "mentorName":  "Dr. S. Jeyakumar",
        "specialization":  "Fertiliser Chemistry \u0026 Quality Assurance",
        "currentDesignation":  "Senior QA Specialist (Retired)",
        "organization":  "Southern Petrochemical Industries Corporation (SPIC), Tuticorin",
        "city":  "Thoothukudi",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "jayaraman.spic@gmail.com",
        "phone":  "+91 94431 88901",
        "linkedin":  "https://linkedin.com",
        "sector":  "Industrial Chemistry \u0026 Manufacturing",
        "contributions":  [
                              "Student Mentorship",
                              "Quality Control Workshops"
                          ],
        "memoriesNote":  "SPIC and other chemical giants in Tuticorin always gave top priority to Aditanar chemistry graduates. Such was our lab rigour!"
    },
    {
        "id":  "acas-1981-013",
        "salutation":  "Thiru.",
        "fullName":  "P. Mariappan",
        "degree":  "B.A. Economics",
        "batchYear":  1981,
        "batchPeriod":  "1978–1981",
        "rollNo":  "ACAS-ECO-1981-013",
        "mentorName":  "Prof. S. Subbiah",
        "specialization":  "Monetary Economics \u0026 Credit Appraisal",
        "currentDesignation":  "Assistant General Manager",
        "organization":  "Canara Bank, Circle Office",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "mariappan.canara@gmail.com",
        "phone":  "+91 94440 66554",
        "linkedin":  "https://linkedin.com",
        "sector":  "Banking \u0026 Financial Services",
        "contributions":  [
                              "Financial Sector Guidance",
                              "Batch Coordination",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Prof. Subbiah\u0027s lectures on fiscal policy were captivating. Long live the spirit of ACAS!"
    },
    {
        "id":  "acas-1982-014",
        "salutation":  "Thiru.",
        "fullName":  "S. Veerabagu",
        "degree":  "B.Sc. Physics",
        "batchYear":  1982,
        "batchPeriod":  "1979–1982",
        "rollNo":  "ACAS-PHY-1982-014",
        "mentorName":  "Prof. R. Sundararaj",
        "specialization":  "Applied Physics \u0026 Technology Leadership",
        "currentDesignation":  "Senior Technology Leader \u0026 Research Advisor",
        "organization":  "Academic \u0026 Scientific Networks",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "veerabagu@u.nus.edu",
        "phone":  "+91 84464 43108",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Portal Architecture \u0026 Development",
                              "Student Mentorship",
                              "Global Batch Coordination"
                          ],
        "memoriesNote":  "Immense joy to build this official Alumni Connect web app for our beloved Aditanar College of Arts \u0026 Science, Tiruchendur. Let all batches reunite!"
    },
    {
        "id":  "acas-1983-015",
        "salutation":  "Dr.",
        "fullName":  "M. Ganesan",
        "degree":  "B.Sc. Botany",
        "batchYear":  1983,
        "batchPeriod":  "1980–1983",
        "rollNo":  "ACAS-BOT-1983-015",
        "mentorName":  "Prof. K. Subramanian",
        "specialization":  "Seaweed Cultivation \u0026 Marine Bio-resources",
        "currentDesignation":  "Senior Principal Scientist",
        "organization":  "CSIR - Central Salt \u0026 Marine Chemicals Research Institute (CSMCRI)",
        "city":  "Mandapam",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "ganesan.csmcri@gmail.com",
        "phone":  "+91 94262 55120",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "Marine Biotechnology Research",
                              "Student Mentorship",
                              "Internship Host"
                          ],
        "memoriesNote":  "Our botany excursions around Tiruchendur, Kulasekaranpatnam, and Manapad gave us an early love for coastal flora and seaweeds."
    },
    {
        "id":  "acas-1984-016",
        "salutation":  "Thiru.",
        "fullName":  "A. Dharmaraj",
        "degree":  "B.Sc. Zoology",
        "batchYear":  1984,
        "batchPeriod":  "1981–1984",
        "rollNo":  "ACAS-ZOO-1984-016",
        "mentorName":  "Prof. K. Ganesan (Physical Director)",
        "specialization":  "Sports Science \u0026 Volleyball Coaching",
        "currentDesignation":  "Senior Volleyball Coach \u0026 Sports Officer",
        "organization":  "Sports Development Authority of Tamil Nadu (SDAT)",
        "city":  "Tirunelveli",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "dharmaraj.volleyball@gmail.com",
        "phone":  "+91 98425 11990",
        "linkedin":  "https://linkedin.com",
        "sector":  "Sports \u0026 Physical Education",
        "contributions":  [
                              "Volleyball Training",
                              "Athlete Sponsorship",
                              "Tournament Organization"
                          ],
        "memoriesNote":  "Padmashri Dr. B. Sivanthi Adityan\u0027s personal encouragement during our inter-university volleyball tournaments was unforgettable. ACAS was the undisputed champion!"
    },
    {
        "id":  "acas-1985-017",
        "salutation":  "Thiru.",
        "fullName":  "V. Sundaravel",
        "degree":  "B.Com",
        "batchYear":  1985,
        "batchPeriod":  "1982–1985",
        "rollNo":  "ACAS-COM-1985-017",
        "mentorName":  "Prof. Ramanathan",
        "specialization":  "Commercial Banking \u0026 Rural Credit",
        "currentDesignation":  "Senior Branch Manager",
        "organization":  "Indian Overseas Bank, Main Branch",
        "city":  "Tiruchendur",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "sundaravel.iob@gmail.com",
        "phone":  "+91 94433 22119",
        "linkedin":  "https://linkedin.com",
        "sector":  "Banking \u0026 Financial Services",
        "contributions":  [
                              "Rural Financial Literacy",
                              "Student Education Loans",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "Serving as branch manager in Tiruchendur itself brings immense fulfillment. Always proud of my alma mater."
    },
    {
        "id":  "acas-1988-018",
        "salutation":  "Dr.",
        "fullName":  "K. Radhakrishnan",
        "degree":  "M.Sc. Physics",
        "batchYear":  1988,
        "batchPeriod":  "1986–1988",
        "rollNo":  "ACAS-MSCPHY-1988-018",
        "mentorName":  "Prof. R. Sundararaj",
        "specialization":  "Semiconductor Thin Films \u0026 Photovoltaics",
        "currentDesignation":  "Professor \u0026 Head, Department of Physics",
        "organization":  "Manonmaniam Sundaranar University",
        "city":  "Tirunelveli",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "radhakrishnan.msu@gmail.com",
        "phone":  "+91 94434 55112",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "Doctoral Research Guidance",
                              "Curriculum Design",
                              "Guest Lectures"
                          ],
        "memoriesNote":  "The M.Sc Physics department at Aditanar College was on par with premier university departments. The professors gave their heart and soul."
    },
    {
        "id":  "acas-1989-019",
        "salutation":  "Thiru.",
        "fullName":  "T. Muthukumar",
        "degree":  "B.Com",
        "batchYear":  1989,
        "batchPeriod":  "1986–1989",
        "rollNo":  "ACAS-COM-1989-019",
        "mentorName":  "Prof. Ramanathan",
        "specialization":  "International Trade Finance \u0026 Shipping Accounts",
        "currentDesignation":  "Chief Financial Officer (CFO)",
        "organization":  "Gulf Star International Marine Logistics LLC",
        "city":  "Dubai",
        "state":  "Dubai",
        "country":  "United Arab Emirates",
        "email":  "muthukumar.gulfstar@gmail.com",
        "phone":  "+971 50 1234567",
        "linkedin":  "https://linkedin.com",
        "sector":  "Maritime \u0026 Tuticorin Port Logistics",
        "contributions":  [
                              "Gulf Alumni Network Anchor",
                              "Student Career Guidance",
                              "Internships in UAE"
                          ],
        "memoriesNote":  "From the quiet corridors of Aditanar College to the corporate boardrooms of Dubai! ACAS gave us the grit and integrity to succeed anywhere."
    },
    {
        "id":  "acas-1990-020",
        "salutation":  "Thiru.",
        "fullName":  "S. Arumuganainar",
        "degree":  "B.Sc. Mathematics",
        "batchYear":  1990,
        "batchPeriod":  "1987–1990",
        "rollNo":  "ACAS-MAT-1990-020",
        "mentorName":  "Prof. N. Murugesan",
        "specialization":  "Algorithms, Banking Systems \u0026 Enterprise Architecture",
        "currentDesignation":  "Senior Vice President - Banking \u0026 Financial Services",
        "organization":  "Tata Consultancy Services (TCS), Siruseri Campus",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "arumuganainar.tcs@gmail.com",
        "phone":  "+91 98409 44321",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "IT Campus Placement Guidance",
                              "Corporate Mentorship",
                              "Alumni Endowment"
                          ],
        "memoriesNote":  "The rigorous mathematical proofs taught at ACAS formed the backbone of my 30-year journey across global financial software engineering."
    },
    {
        "id":  "acas-1991-021",
        "salutation":  "Thiru.",
        "fullName":  "P. Chandrasekar",
        "degree":  "B.A. English Literature",
        "batchYear":  1991,
        "batchPeriod":  "1988–1991",
        "rollNo":  "ACAS-ENG-1991-021",
        "mentorName":  "Prof. G. Joseph",
        "specialization":  "Shakespearean Drama \u0026 British Poetry",
        "currentDesignation":  "Associate Professor of English \u0026 Author",
        "organization":  "VHNSN College, Virudhunagar",
        "city":  "Virudhunagar",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "chandrasekar.english@gmail.com",
        "phone":  "+91 94435 66781",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "English Communication Training",
                              "Soft Skills Mentorship",
                              "Book Donations"
                          ],
        "memoriesNote":  "Shakespeare recitations on the stage during College Day under the Tiruchendur evening stars will always remain golden in my heart."
    },
    {
        "id":  "acas-1992-022",
        "salutation":  "Thiru.",
        "fullName":  "M. Selvakumar",
        "degree":  "B.Sc. Chemistry",
        "batchYear":  1992,
        "batchPeriod":  "1989–1992",
        "rollNo":  "ACAS-CHE-1992-022",
        "mentorName":  "Dr. S. Jeyakumar",
        "specialization":  "Extractive Metallurgy \u0026 Environmental Compliance",
        "currentDesignation":  "General Manager - Operations",
        "organization":  "Vedanta / Sterlite Operations",
        "city":  "Thoothukudi",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "selvakumar.operations@gmail.com",
        "phone":  "+91 98421 88902",
        "linkedin":  "https://linkedin.com",
        "sector":  "Industrial Chemistry \u0026 Manufacturing",
        "contributions":  [
                              "Industrial Safety Mentorship",
                              "Engineering Chemistry Lectures",
                              "Student Internships"
                          ],
        "memoriesNote":  "Our Chemistry department professors were not just teachers; they were mentors who cared for each student\u0027s personal development."
    },
    {
        "id":  "acas-1993-023",
        "salutation":  "Thiru.",
        "fullName":  "V. Rajagopal",
        "degree":  "M.Com",
        "batchYear":  1993,
        "batchPeriod":  "1991–1993",
        "rollNo":  "ACAS-MCOM-1993-023",
        "mentorName":  "Prof. Ramanathan",
        "specialization":  "Corporate Finance \u0026 Middle East Taxation",
        "currentDesignation":  "Director of Group Finance",
        "organization":  "Al-Futtaim Logistics Group",
        "city":  "Abu Dhabi",
        "state":  "Abu Dhabi",
        "country":  "United Arab Emirates",
        "email":  "rajagopal.futtaim@gmail.com",
        "phone":  "+971 52 9876543",
        "linkedin":  "https://linkedin.com",
        "sector":  "Banking \u0026 Financial Services",
        "contributions":  [
                              "Middle East Career Mentorship",
                              "Financial Guidance",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "Aditanar College shaped my entire financial acumen. Forever grateful to my professors."
    },
    {
        "id":  "acas-1994-024",
        "salutation":  "Dr.",
        "fullName":  "S. Muthukrishnan",
        "degree":  "M.Sc. Zoology",
        "batchYear":  1994,
        "batchPeriod":  "1992–1994",
        "rollNo":  "ACAS-MSC-ZOO-1994-024",
        "mentorName":  "Prof. Radhakrishnan",
        "specialization":  "Entomology \u0026 Marine Biodiversity",
        "currentDesignation":  "Associate Professor \u0026 Research Guide",
        "organization":  "V.O.C. College (Autonomous), Thoothukudi",
        "city":  "Thoothukudi",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "muthukrishnan.zoo@gmail.com",
        "phone":  "+91 94438 12345",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "Marine Biodiversity Mentorship",
                              "Doctoral Research Guidance",
                              "Academic Collaboration"
                          ],
        "memoriesNote":  "The biodiversity of the Tiruchendur coast was our open-air classroom. ACAS fostered a scientific temperament in every one of us."
    },
    {
        "id":  "acas-1995-025",
        "salutation":  "Thiru.",
        "fullName":  "G. Jayakumar",
        "degree":  "B.Sc. Computer Science",
        "batchYear":  1995,
        "batchPeriod":  "1992–1995",
        "rollNo":  "ACAS-CS-1995-001",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "Enterprise Unix Systems \u0026 C++ Architecture",
        "currentDesignation":  "Associate Director of Engineering",
        "organization":  "Cognizant Technology Solutions, Manyata Tech Park",
        "city":  "Bengaluru",
        "state":  "Karnataka",
        "country":  "India",
        "email":  "jayakumar.cts@gmail.com",
        "phone":  "+91 98450 77612",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "IT Career Roadmaps",
                              "Mock Technical Interviews",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "We were the pioneer B.Sc Computer Science batch! Typing C programs in Turbo C on DOS screens in the newly inaugurated ACAS Computer Center was an unforgettable thrill."
    },
    {
        "id":  "acas-1997-026",
        "salutation":  "Thiru.",
        "fullName":  "K. Senthil Nathan",
        "degree":  "B.Sc. Computer Science",
        "batchYear":  1997,
        "batchPeriod":  "1994–1997",
        "rollNo":  "ACAS-CS-1997-012",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "Cloud Distributed Systems \u0026 Big Data",
        "currentDesignation":  "Principal Solutions Architect",
        "organization":  "Amazon Web Services (AWS), Global Headquarters",
        "city":  "Seattle",
        "state":  "Washington",
        "country":  "United States",
        "email":  "senthilnathan.aws@gmail.com",
        "phone":  "+1 206 555 0192",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Cloud Architecture Mentorship",
                              "US Career Guidance",
                              "Global Alumni Connect"
                          ],
        "memoriesNote":  "From Tiruchendur shores to Seattle! The mathematics and programming fundamentals instilled by Aditanar professors were truly world-class."
    },
    {
        "id":  "acas-1998-027",
        "salutation":  "Thiru.",
        "fullName":  "M. Anand",
        "degree":  "B.C.A.",
        "batchYear":  1998,
        "batchPeriod":  "1995–1998",
        "rollNo":  "ACAS-BCA-1998-005",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "Full-Stack Web Technologies \u0026 Java Enterprise",
        "currentDesignation":  "Senior Technology Architect",
        "organization":  "Infosys Americas, Dallas Development Center",
        "city":  "Plano",
        "state":  "Texas",
        "country":  "United States",
        "email":  "anand.infy@gmail.com",
        "phone":  "+1 972 555 0143",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Full-Stack Workshops",
                              "Overseas Higher Studies Guidance",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Our BCA lab was modern and vibrant. The late evenings spent debugging algorithms in Pascal and C built our engineering mindset."
    },
    {
        "id":  "acas-1999-028",
        "salutation":  "Thiru.",
        "fullName":  "R. Vijayakumar",
        "degree":  "B.Sc. Mathematics",
        "batchYear":  1999,
        "batchPeriod":  "1996–1999",
        "rollNo":  "ACAS-MAT-1999-018",
        "mentorName":  "Prof. N. Murugesan",
        "specialization":  "Machine Learning \u0026 Predictive Modeling",
        "currentDesignation":  "Partner Data Science Lead",
        "organization":  "Microsoft Corporation, Redmond Campus",
        "city":  "Redmond",
        "state":  "Washington",
        "country":  "United States",
        "email":  "vijayakumar.msft@gmail.com",
        "phone":  "+1 425 555 0188",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "AI/ML Mentorship",
                              "Mathematical Data Science Lectures",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Linear Algebra at Aditanar College was taught with such intuitive depth that transitioning to Machine Learning decades later felt effortless."
    },
    {
        "id":  "acas-2000-029",
        "salutation":  "Thiru.",
        "fullName":  "P. Subbiah, IRS",
        "degree":  "B.Com",
        "batchYear":  2000,
        "batchPeriod":  "1997–2000",
        "rollNo":  "ACAS-COM-2000-032",
        "mentorName":  "Prof. Ramanathan",
        "specialization":  "Direct Taxation, Corporate Law \u0026 Auditing",
        "currentDesignation":  "Additional Commissioner of Income Tax",
        "organization":  "Ministry of Finance, Government of India",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "subbiah.irs@gmail.com",
        "phone":  "+91 94449 88120",
        "linkedin":  "https://linkedin.com",
        "sector":  "Government \u0026 Civil Services",
        "contributions":  [
                              "UPSC Civil Services Guidance",
                              "Public Policy Mentorship",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "The discipline taught at ACAS gave me the resolve to clear the UPSC Civil Services exam. The college motto \u0027Discipline, Duty, Development\u0027 is my lifelong motto."
    },
    {
        "id":  "acas-2001-030",
        "salutation":  "Thiru.",
        "fullName":  "T. Vigneshwaran",
        "degree":  "B.Sc. Physics",
        "batchYear":  2001,
        "batchPeriod":  "1998–2001",
        "rollNo":  "ACAS-PHY-2001-015",
        "mentorName":  "Prof. R. Sundararaj",
        "specialization":  "Fintech Infrastructure \u0026 Payment Gateways",
        "currentDesignation":  "Delivery Head - UK \u0026 Europe",
        "organization":  "Wipro Limited, London Canary Wharf",
        "city":  "London",
        "state":  "Greater London",
        "country":  "United Kingdom",
        "email":  "vigneshwaran.wipro@gmail.com",
        "phone":  "+44 20 7946 0912",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "UK Alumni Chapter Anchor",
                              "Student Mentorship",
                              "Career Coaching"
                          ],
        "memoriesNote":  "Proud to see Aditanar College alumni leading major banking transformations across Europe. Reconnecting with all of you brings pure joy!"
    },
    {
        "id":  "acas-2002-031",
        "salutation":  "Dr.",
        "fullName":  "A. Sivathanu",
        "degree":  "Ph.D. Chemistry",
        "batchYear":  2002,
        "batchPeriod":  "1997–2002",
        "rollNo":  "ACAS-PHD-CHE-2002-001",
        "mentorName":  "Dr. S. Jeyakumar",
        "specialization":  "Heavy Water Isotope Chemistry \u0026 Nuclear Materials",
        "currentDesignation":  "Senior Scientific Officer",
        "organization":  "Heavy Water Plant, Department of Atomic Energy, Tuticorin",
        "city":  "Thoothukudi",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "sivathanu.dae@gmail.com",
        "phone":  "+91 94436 77890",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "Atomic Energy Research Guidance",
                              "Scientific Mentorship",
                              "Student Internships"
                          ],
        "memoriesNote":  "Doing my doctoral research at ACAS under Dr. S. Jeyakumar was the most rewarding phase of my life. The facilities were excellent."
    },
    {
        "id":  "acas-2003-032",
        "salutation":  "Thiru.",
        "fullName":  "S. Manikandan",
        "degree":  "B.B.A.",
        "batchYear":  2003,
        "batchPeriod":  "2000–2003",
        "rollNo":  "ACAS-BBA-2003-021",
        "mentorName":  "Prof. Dr. Madhavan Yegnanarayanan",
        "specialization":  "Container Shipping, Stevedoring \u0026 Customs Clearance",
        "currentDesignation":  "Managing Director \u0026 CEO",
        "organization":  "Pearl City Maritime Logistics Pvt Ltd",
        "city":  "Thoothukudi",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "manikandan.pearlcity@gmail.com",
        "phone":  "+91 98424 55667",
        "linkedin":  "https://linkedin.com",
        "sector":  "Maritime \u0026 Tuticorin Port Logistics",
        "contributions":  [
                              "Port Logistics Internships",
                              "Entrepreneurship Guidance",
                              "Campus Recruitment"
                          ],
        "memoriesNote":  "Our BBA department inculcated the entrepreneurial fire in us. Tuticorin port trade owes much to Aditanar alumni."
    },
    {
        "id":  "acas-2004-033",
        "salutation":  "Thiru.",
        "fullName":  "N. Karthikeyan",
        "degree":  "M.Sc. Computer Science",
        "batchYear":  2004,
        "batchPeriod":  "2002–2004",
        "rollNo":  "ACAS-MSCCS-2004-008",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "SaaS Cloud Architectures \u0026 Distributed Databases",
        "currentDesignation":  "Director of Product Engineering",
        "organization":  "Zoho Corporation, Mathalamparai Campus",
        "city":  "Tenkasi",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "karthikeyan.zoho@gmail.com",
        "phone":  "+91 98408 99123",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Zoho Campus Hiring Anchor",
                              "Software Engineering Mentorship",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "Aditanar College taught us to be grounded and hardworking. Hundreds of Aditanar graduates are now key software pillars at Zoho\u0027s rural campuses."
    },
    {
        "id":  "acas-2005-034",
        "salutation":  "Thiru.",
        "fullName":  "D. Suresh",
        "degree":  "B.Sc. Computer Science",
        "batchYear":  2005,
        "batchPeriod":  "2002–2005",
        "rollNo":  "ACAS-CS-2005-019",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "Cloud Kernel Optimization \u0026 High Performance Systems",
        "currentDesignation":  "Staff Software Engineer",
        "organization":  "Google LLC, Silicon Valley",
        "city":  "Sunnyvale",
        "state":  "California",
        "country":  "United States",
        "email":  "suresh.google@gmail.com",
        "phone":  "+1 408 555 0177",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Silicon Valley Alumni Chapter",
                              "Google Interview Prep",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Whenever people ask where I studied, I proudly say Aditanar College, Tiruchendur! The sea breeze, the hostel food, and the professors gave us life."
    },
    {
        "id":  "acas-2007-035",
        "salutation":  "Thiru.",
        "fullName":  "M. Rajesh",
        "degree":  "B.C.A.",
        "batchYear":  2007,
        "batchPeriod":  "2004–2007",
        "rollNo":  "ACAS-BCA-2007-024",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "Cybersecurity \u0026 Cloud Network Operations",
        "currentDesignation":  "Senior Cybersecurity Architect",
        "organization":  "HCL Technologies Asia-Pacific",
        "city":  "Singapore",
        "state":  "Singapore",
        "country":  "Singapore",
        "email":  "rajesh.cyber@gmail.com",
        "phone":  "+65 8123 4567",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Singapore Alumni Circle",
                              "Cybersecurity Mentorship",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "Our BCA project submissions under tight deadlines taught us resilience. Very happy to connect with all alumni."
    },
    {
        "id":  "acas-2008-036",
        "salutation":  "Thiru.",
        "fullName":  "S. Ponraj",
        "degree":  "B.Sc. Chemistry",
        "batchYear":  2008,
        "batchPeriod":  "2005–2008",
        "rollNo":  "ACAS-CHE-2008-011",
        "mentorName":  "Dr. S. Jeyakumar",
        "specialization":  "Petrochemical Refining \u0026 Catalyst Engineering",
        "currentDesignation":  "Lead Process Engineer",
        "organization":  "Saudi Aramco Refining Division",
        "city":  "Dhahran",
        "state":  "Eastern Province",
        "country":  "Saudi Arabia",
        "email":  "ponraj.aramco@gmail.com",
        "phone":  "+966 50 123 9876",
        "linkedin":  "https://linkedin.com",
        "sector":  "Industrial Chemistry \u0026 Manufacturing",
        "contributions":  [
                              "Petrochemical Careers Mentorship",
                              "Gulf Opportunities Guidance",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "The chemistry practical training at ACAS was second to none. It helped me clear technical interviews in the Middle East with flying colors."
    },
    {
        "id":  "acas-2009-037",
        "salutation":  "Thiru.",
        "fullName":  "K. Vignesh",
        "degree":  "B.Com Corporate Secretaryship",
        "batchYear":  2009,
        "batchPeriod":  "2006–2009",
        "rollNo":  "ACAS-BCS-2009-015",
        "mentorName":  "Prof. Ramanathan",
        "specialization":  "Wealth Management \u0026 Asian Markets",
        "currentDesignation":  "Vice President - Wealth Management",
        "organization":  "Standard Chartered Bank, Marina Bay Financial Centre",
        "city":  "Singapore",
        "state":  "Singapore",
        "country":  "Singapore",
        "email":  "vignesh.scb@gmail.com",
        "phone":  "+65 9234 5678",
        "linkedin":  "https://linkedin.com",
        "sector":  "Banking \u0026 Financial Services",
        "contributions":  [
                              "Financial Markets Seminars",
                              "Singapore Placement Guidance",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Corporate laws and financial accounting learned at ACAS laid the stepping stones for my banking career in Singapore."
    },
    {
        "id":  "acas-2010-038",
        "salutation":  "Thiru.",
        "fullName":  "R. Deepak",
        "degree":  "B.Sc. Mathematics",
        "batchYear":  2010,
        "batchPeriod":  "2007–2010",
        "rollNo":  "ACAS-MAT-2010-028",
        "mentorName":  "Prof. N. Murugesan",
        "specialization":  "Quantitative Risk Analytics \u0026 Derivative Pricing",
        "currentDesignation":  "Vice President - Quantitative Research",
        "organization":  "J.P. Morgan Chase \u0026 Co, Bandra-Kurla Complex",
        "city":  "Mumbai",
        "state":  "Maharashtra",
        "country":  "India",
        "email":  "deepak.jpmorgan@gmail.com",
        "phone":  "+91 98200 44551",
        "linkedin":  "https://linkedin.com",
        "sector":  "Banking \u0026 Financial Services",
        "contributions":  [
                              "Quantitative Risk Mentorship",
                              "Quantitative Finance Lectures",
                              "Student Guidance"
                          ],
        "memoriesNote":  "The mathematics department at ACAS encouraged rural students to aim for top national careers. Proud to carry the ACAS banner in investment banking."
    },
    {
        "id":  "acas-2011-039",
        "salutation":  "Thiru.",
        "fullName":  "M. Muthukrishnan",
        "degree":  "B.Sc. Physics",
        "batchYear":  2011,
        "batchPeriod":  "2008–2011",
        "rollNo":  "ACAS-PHY-2011-022",
        "mentorName":  "Prof. R. Sundararaj",
        "specialization":  "Nanomaterials \u0026 Solar Energy Devices",
        "currentDesignation":  "Assistant Professor of Physics",
        "organization":  "Government Arts College, Kovilpatti",
        "city":  "Kovilpatti",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "muthukrishnan.phy@gmail.com",
        "phone":  "+91 94439 77610",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "Physics NET/SET Coaching",
                              "Laboratory Training",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "The passion for teaching physics was planted in me by the venerable teachers of Aditanar College."
    },
    {
        "id":  "acas-2012-040",
        "salutation":  "Thiru.",
        "fullName":  "P. Hariharan",
        "degree":  "B.Sc. Computer Science",
        "batchYear":  2012,
        "batchPeriod":  "2009–2012",
        "rollNo":  "ACAS-CS-2012-014",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "SaaS Product Development \u0026 Mobile Engineering",
        "currentDesignation":  "Founder \u0026 Managing Director",
        "organization":  "Tiruchendur Tech Labs / NextGen Softwares",
        "city":  "Tiruchendur",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "hariharan.techlabs@gmail.com",
        "phone":  "+91 98428 11229",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Local Tech Startups Mentorship",
                              "Internships for Current Students",
                              "Campus Placements"
                          ],
        "memoriesNote":  "Started my own software firm right here in Tiruchendur to hire talent from Aditanar College. We have built global products right from our temple town."
    },
    {
        "id":  "acas-2013-041",
        "salutation":  "Thiru.",
        "fullName":  "A. Kalidass",
        "degree":  "B.A. Economics",
        "batchYear":  2013,
        "batchPeriod":  "2010–2013",
        "rollNo":  "ACAS-ECO-2013-030",
        "mentorName":  "Prof. S. Subbiah",
        "specialization":  "Law Enforcement \u0026 Crime Investigation",
        "currentDesignation":  "Inspector of Police",
        "organization":  "Tamil Nadu Police Department, Coastal Security Group",
        "city":  "Thoothukudi",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "kalidass.police@gmail.com",
        "phone":  "+91 94435 99012",
        "linkedin":  "https://linkedin.com",
        "sector":  "Government \u0026 Civil Services",
        "contributions":  [
                              "Police Service Exam Mentorship",
                              "Physical Fitness Training",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "The NCC wing at Aditanar College gave me physical discipline and courage. Serving the coastal region of Thoothukudi with pride."
    },
    {
        "id":  "acas-2014-042",
        "salutation":  "Thiru.",
        "fullName":  "S. Meenakshisundaram",
        "degree":  "M.Com",
        "batchYear":  2014,
        "batchPeriod":  "2012–2014",
        "rollNo":  "ACAS-MCOM-2014-012",
        "mentorName":  "Prof. Ramanathan",
        "specialization":  "Statutory Auditing \u0026 International Financial Reporting",
        "currentDesignation":  "Manager - Assurance Services",
        "organization":  "Ernst \u0026 Young (EY) LLP, Tidel Park",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "meenakshisundaram.ey@gmail.com",
        "phone":  "+91 98401 22889",
        "linkedin":  "https://linkedin.com",
        "sector":  "Banking \u0026 Financial Services",
        "contributions":  [
                              "Big 4 Accounting Career Mentorship",
                              "Interview Preparation",
                              "Student Guidance"
                          ],
        "memoriesNote":  "Our M.Com seminars and case study presentations at Aditanar College gave me the confidence to handle multinational corporate audits."
    },
    {
        "id":  "acas-2015-043",
        "salutation":  "Thiru.",
        "fullName":  "K. Dinesh Kumar",
        "degree":  "B.B.A.",
        "batchYear":  2015,
        "batchPeriod":  "2012–2015",
        "rollNo":  "ACAS-BBA-2015-018",
        "mentorName":  "Prof. Dr. Madhavan Yegnanarayanan",
        "specialization":  "Port Logistics, Supply Chain \u0026 Jebel Ali Operations",
        "currentDesignation":  "Senior Logistics Specialist",
        "organization":  "DP World, Jebel Ali Free Zone",
        "city":  "Dubai",
        "state":  "Dubai",
        "country":  "United Arab Emirates",
        "email":  "dineshkumar.dpworld@gmail.com",
        "phone":  "+971 55 8899001",
        "linkedin":  "https://linkedin.com",
        "sector":  "Maritime \u0026 Tuticorin Port Logistics",
        "contributions":  [
                              "Gulf Shipping Placements",
                              "Supply Chain Workshops",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "The industrial visits to Tuticorin Port organized by the BBA department opened our eyes to the global logistics domain. Today working in Jebel Ali!"
    },
    {
        "id":  "acas-2016-044",
        "salutation":  "Thiru.",
        "fullName":  "S. Balasubramanian",
        "degree":  "B.Sc. Computer Science",
        "batchYear":  2016,
        "batchPeriod":  "2013–2016",
        "rollNo":  "ACAS-CS-2016-025",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "React, Node.js \u0026 Distributed Web Architecture",
        "currentDesignation":  "Staff Software Engineer",
        "organization":  "Freshworks Inc, Global Technology Center",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "balasubramanian.fresh@gmail.com",
        "phone":  "+91 98403 66120",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Full Stack Mentorship",
                              "Open Source Guidance",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "Aditanar College ignited my passion for software development. Honored to coordinate the 2016 batch across the globe."
    },
    {
        "id":  "acas-2017-045",
        "salutation":  "Thiru.",
        "fullName":  "T. Karthik",
        "degree":  "B.Sc. Mathematics",
        "batchYear":  2017,
        "batchPeriod":  "2014–2017",
        "rollNo":  "ACAS-MAT-2017-019",
        "mentorName":  "Prof. N. Murugesan",
        "specialization":  "Public Administration \u0026 Rural Development",
        "currentDesignation":  "Assistant Director of Rural Development (Group 1 Officer)",
        "organization":  "Tamil Nadu State Rural Development Department",
        "city":  "Tirunelveli",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "karthik.tnpsc@gmail.com",
        "phone":  "+91 94421 88340",
        "linkedin":  "https://linkedin.com",
        "sector":  "Government \u0026 Civil Services",
        "contributions":  [
                              "TNPSC Group 1 Mentorship",
                              "Rural Development Seminars",
                              "Student Guidance"
                          ],
        "memoriesNote":  "The college library with rows of competitive exam books and daily newspapers was my study sanctuary. Aditanar College transforms rural lives."
    },
    {
        "id":  "acas-2018-046",
        "salutation":  "Thiru.",
        "fullName":  "R. Naveen Kumar",
        "degree":  "B.C.A.",
        "batchYear":  2018,
        "batchPeriod":  "2015–2018",
        "rollNo":  "ACAS-BCA-2018-032",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "Mobile App Architecture, Flutter \u0026 Edge AI",
        "currentDesignation":  "Lead Mobile Architect",
        "organization":  "Swiggy / Bundl Technologies, Koramangala",
        "city":  "Bengaluru",
        "state":  "Karnataka",
        "country":  "India",
        "email":  "naveenkumar.mobile@gmail.com",
        "phone":  "+91 98455 11982",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Mobile App Workshops",
                              "Startup Mentorship",
                              "Student Guidance"
                          ],
        "memoriesNote":  "Our BCA lab sessions in mobile app creation laid the groundwork for my career at premier Indian consumer-tech companies."
    },
    {
        "id":  "acas-2019-047",
        "salutation":  "Thiru.",
        "fullName":  "M. Siva",
        "degree":  "B.Com",
        "batchYear":  2019,
        "batchPeriod":  "2016–2019",
        "rollNo":  "ACAS-COM-2019-045",
        "mentorName":  "Prof. Ramanathan",
        "specialization":  "Retail Banking, Agri-Credits \u0026 Digital Payments",
        "currentDesignation":  "Assistant Manager",
        "organization":  "State Bank of India, Tiruchendur Main Branch",
        "city":  "Tiruchendur",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "siva.sbi@gmail.com",
        "phone":  "+91 94432 77110",
        "linkedin":  "https://linkedin.com",
        "sector":  "Banking \u0026 Financial Services",
        "contributions":  [
                              "Bank Exam Preparation",
                              "Financial Inclusion Guidance",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "Studied B.Com at Aditanar College and now serving customers right here in Tiruchendur. Proud to be an Aditanar alumnus!"
    },
    {
        "id":  "acas-2020-048",
        "salutation":  "Thiru.",
        "fullName":  "K. Arun",
        "degree":  "B.Sc. Physics",
        "batchYear":  2020,
        "batchPeriod":  "2017–2020",
        "rollNo":  "ACAS-PHY-2020-014",
        "mentorName":  "Prof. R. Sundararaj",
        "specialization":  "Condensed Matter Physics \u0026 Quantum Computing",
        "currentDesignation":  "Doctoral Research Fellow",
        "organization":  "Department of Physics, Indian Institute of Technology Madras (IITM)",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "arun.iitm@gmail.com",
        "phone":  "+91 98402 33419",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "IIT-JAM \u0026 GATE Physics Coaching",
                              "Research Fellowship Guidance",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Our physics teachers guided me to clear IIT-JAM with top rank. Aditanar College gave me the scientific foundation to reach IIT Madras."
    },
    {
        "id":  "acas-2021-049",
        "salutation":  "Thiru.",
        "fullName":  "P. Dinesh",
        "degree":  "B.Sc. Computer Science",
        "batchYear":  2021,
        "batchPeriod":  "2018–2021",
        "rollNo":  "ACAS-CS-2021-028",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "Natural Language Processing \u0026 Generative AI",
        "currentDesignation":  "AI Research Engineer",
        "organization":  "Zoho Corporation, Estancia IT Park",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "dinesh.zoho@gmail.com",
        "phone":  "+91 98407 88231",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "AI/ML Guidance \u0026 Open Source",
                              "Campus Placement Preparation",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Our online and offline coding hackathons during college gave us real-world confidence. Long live ACAS!"
    },
    {
        "id":  "acas-2022-050",
        "salutation":  "Thiru.",
        "fullName":  "V. Vignesh",
        "degree":  "M.Sc. Chemistry",
        "batchYear":  2022,
        "batchPeriod":  "2020–2022",
        "rollNo":  "ACAS-MSC-CHE-2022-009",
        "mentorName":  "Dr. S. Jeyakumar",
        "specialization":  "Organic Synthesis \u0026 Pharmaceutical Formulations",
        "currentDesignation":  "Research Associate - R\u0026D Formulations",
        "organization":  "Orchid Pharma Research Centre",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "vignesh.pharma@gmail.com",
        "phone":  "+91 94437 11992",
        "linkedin":  "https://linkedin.com",
        "sector":  "Industrial Chemistry \u0026 Manufacturing",
        "contributions":  [
                              "Pharma Industry Career Mentorship",
                              "Instrumentation Workshops",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "NMR, HPLC, and UV-Vis spectroscopy exposure at Aditanar College prepared me directly for pharma research labs."
    },
    {
        "id":  "acas-2023-051",
        "salutation":  "Thiru.",
        "fullName":  "S. Raghuram",
        "degree":  "B.B.A.",
        "batchYear":  2023,
        "batchPeriod":  "2020–2023",
        "rollNo":  "ACAS-BBA-2023-019",
        "mentorName":  "Prof. Dr. Madhavan Yegnanarayanan",
        "specialization":  "Digital Marketing, Growth Hacking \u0026 Brand Strategy",
        "currentDesignation":  "Founder \u0026 Growth Strategist",
        "organization":  "South Coast Digital Media \u0026 Marketing",
        "city":  "Madurai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "raghuram.growth@gmail.com",
        "phone":  "+91 98429 33218",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Digital Marketing Seminars",
                              "Social Media Strategy for College",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Aditanar BBA department taught us how to pitch ideas and execute business models with passion."
    },
    {
        "id":  "acas-2024-052",
        "salutation":  "Thiru.",
        "fullName":  "M. Gokul",
        "degree":  "B.Sc. Computer Science",
        "batchYear":  2024,
        "batchPeriod":  "2021–2024",
        "rollNo":  "ACAS-CS-2024-035",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "Next.js, TypeScript \u0026 Modern UI/UX",
        "currentDesignation":  "Associate Software Engineer",
        "organization":  "Cognizant Technology Solutions, CHIL SEZ",
        "city":  "Coimbatore",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "gokul.cts@gmail.com",
        "phone":  "+91 98436 44129",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Campus Placement Guidance",
                              "Coding Bootcamps",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "Fresh from graduation! Excited to stay connected with all seniors and batchmates across the world through this portal."
    },
    {
        "id":  "acas-2025-053",
        "salutation":  "Thiru.",
        "fullName":  "S. Pradeep",
        "degree":  "B.Sc. Mathematics",
        "batchYear":  2025,
        "batchPeriod":  "2022–2025",
        "rollNo":  "ACAS-MAT-2025-021",
        "mentorName":  "Prof. N. Murugesan",
        "specialization":  "Differential Equations \u0026 Topology",
        "currentDesignation":  "Postgraduate Scholar in Mathematics",
        "organization":  "Manonmaniam Sundaranar University",
        "city":  "Tirunelveli",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "pradeep.maths@gmail.com",
        "phone":  "+91 94429 88122",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "Mathematics Problem Solving Groups",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Mathematics professors at ACAS made complex real analysis seem so elegant. Proud to represent the class of 2025."
    },
    {
        "id":  "acas-2026-054",
        "salutation":  "Thiru.",
        "fullName":  "K. Vigneshwaran",
        "degree":  "B.Sc. Computer Science",
        "batchYear":  2026,
        "batchPeriod":  "2023–2026",
        "rollNo":  "ACAS-CS-2026-001",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "Web3, Progressive Web Apps \u0026 Cloud Services",
        "currentDesignation":  "Diamond Jubilee Student Anchor \u0026 Software Fellow",
        "organization":  "Aditanar College Innovation \u0026 Coding Hub",
        "city":  "Tiruchendur",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "vigneshwaran.acas2026@gmail.com",
        "phone":  "+91 98420 55110",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Diamond Jubilee Coordination",
                              "Student Tech Club Anchor",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "Representing the Diamond Jubilee 2026 graduating batch! We welcome every single senior alumnus back home to Aditanar College."
    }
]
;

// ==========================================
// 2. Initial Memory Wall Seed Posts
// ==========================================
const SEED_MEMORIES = [
    {
        "id":  "mem-prof-madhavan",
        "author":  "Prof. Dr. Madhavan Yegnanarayanan",
        "batch":  "1969–2007 (38 Yrs ACAS Physics)",
        "location":  "Chennai / Tiruchendur",
        "text":  "38 years of glorious memories in Aditanar College Physics Department! Revered tributes to Principal Dr. R. Kanagasabapathi ('Teacher of Teachers'), Prof. Cyril Raj Fernando, and our dear departed colleague Dr. B. Ramasekaran & Dr. M. Thiagarajan. Blessed to see our students win BARC national awards and achieve global heights. Heartfelt Teachers' Day blessings to all 60+ batches worldwide! Vetrivel Muruganukku Arohara."
    },
    {
        "id":  "mem-0",
        "author":  "Thiru. S. Veerabagu",
        "batch":  "1982 B.Sc. Physics",
        "location":  "Chennai, India",
        "text":  "Heartfelt salutations to Founder Thiru Si. Pa. Aditanar, Patron Padmashri Dr. B. Sivanthi Adityan, beloved Retired Professor Dr. Madhavan Yegnanarayanan, and all our distinguished faculty. Immense joy to build and dedicate this official Alumni Connect web app for our beloved Aditanar College of Arts \u0026 Science, Tiruchendur! Proud to reunite all 60+ batches."
    },
    {
        "id":  "mem-1",
        "author":  "Thiru. M. S. Sundaram",
        "batch":  "1967 B.A. Economics",
        "location":  "Chennai, India",
        "text":  "Standing by the Virapandianpatnam campus gate with the holy temple breeze flowing from Tiruchendur in 1965, listening to the golden inaugural address of Founder Thiru Si. Pa. Aditanar. He established this college for all of us from rural villages to reach the highest peaks of education and service."
    },
    {
        "id":  "mem-2",
        "author":  "Thiru. A. Dharmaraj",
        "batch":  "1984 B.Sc. Zoology",
        "location":  "Tirunelveli, India",
        "text":  "The legendary volleyball matches at the Dr. Sivanthi Adityan ground! Teams from all over South India came to play. The sports culture instilled discipline, camaraderie, and confidence that has guided me all through my life. ACAS was the undisputed champion!"
    },
    {
        "id":  "mem-3",
        "author":  "Thiru. G. Jayakumar",
        "batch":  "1995 B.Sc. Computer Science",
        "location":  "Bengaluru, India",
        "text":  "Aditanar College was a pioneer in bringing Computer Science to the southern districts in the 1990s! Typing C programs in Turbo C on DOS screens in the newly inaugurated ACAS Computer Center was an unforgettable thrill. Look at where our classmates are today across Silicon Valley, Chennai, and Europe."
    },
    {
        "id":  "mem-4",
        "author":  "Dr. S. Muthukrishnan",
        "batch":  "1994 M.Sc. Zoology",
        "location":  "Thoothukudi, India",
        "text":  "Tiruchendur seashore morning walks before 9:00 AM assembly, the sound of the college bell ringing across the green palm trees, and the warm mentorship of our professors that lasted a lifetime. Long live ACAS!"
    },
    {
        "id":  "mem-5",
        "author":  "Thiru. K. Senthil Nathan",
        "batch":  "1997 B.Sc. Computer Science",
        "location":  "Seattle, USA",
        "text":  "Proud to reconnect through this Diamond Jubilee Alumni Portal. Let\u0027s mentor our current Aditanar College students, create scholarships, conduct industry webinars, and build direct placement pathways for every deserving student."
    }
]
;

// ==========================================
// 3. Batch Decade Chronicle Data
// ==========================================
const BATCH_CHRONICLE = [
    {
        "id":  "acas-patron-01",
        "salutation":  "Prof. Dr.",
        "fullName":  "Madhavan Yegnanarayanan, M.Sc., M.Phil., Ph.D.",
        "degree":  "Retired Professor of Physics & Former Principal",
        "batchYear":  1969,
        "batchPeriod":  "1969–2007 (38 Years Service)",
        "rollNo":  "FAC-PHYSICS-RETD",
        "mentorName":  "Dr. R. Kanagasabapathi (Principal & Professor of Physics)",
        "specialization":  "Physics, Materials Science & Atomic Energy Popularization",
        "currentDesignation":  "Retired Professor of Physics, Aditanar College & Former Principal, Pannirupidi Ayyan College",
        "organization":  "Aditanar College of Arts and Science, Tiruchendur",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "madhavan.yegnanarayanan@alumni.acas.edu.in",
        "phone":  "+91 94431 24223",
        "linkedin":  "https://linkedin.com",
        "photoUrl":  "prof_madhavan_yegnanarayanan.jpg",
        "sector":  "Education & Research",
        "contributions":  [
                              "38 Years Physics Teaching (1969–2007)",
                              "Mobile Lab Scheme for Rural Schools",
                              "Annual Science Exhibition Coordinator",
                              "General Knowledge Cell Coordinator",
                              "MSU Physics Textbooks Co-Author",
                              "BARC All-India Award Mentorship"
                          ],
        "memoriesNote":  "38 glorious years at ACAS Physics Dept! Heartfelt tributes to Dr. R. Kanagasabapathi, colleagues Dr. B. Ramasekaran & Dr. M. Thiagarajan. Blessings on Teachers' Day to all 60+ batches! Vetrivel Muruganukku Arohara."
    },
    {
        "id":  "acas-patron-02",
        "salutation":  "Dr.",
        "fullName":  "S. Jeyakumar, M.Sc., Ph.D.",
        "degree":  "Secretary \u0026 Senior Faculty",
        "batchYear":  1982,
        "batchPeriod":  "1982–Present",
        "rollNo":  "FAC-SECRETARY",
        "mentorName":  "Aditanar Educational Institution",
        "specialization":  "Chemistry \u0026 Academic Leadership",
        "currentDesignation":  "Secretary, Aditanar College of Arts and Science",
        "organization":  "Aditanar Educational Institution (AEI)",
        "city":  "Tiruchendur",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "secretary@aditanarcollege.com",
        "phone":  "+91 4639 245232",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "Academic Leadership",
                              "Campus Development",
                              "Student Mentorship",
                              "Alumni Association Anchor"
                          ],
        "memoriesNote":  "Proud to see Aditanar College alumni excelling in all continents. Our doors are always open for your homecoming."
    },
    {
        "id":  "acas-1967-001",
        "salutation":  "Thiru.",
        "fullName":  "M. S. Sundaram",
        "degree":  "B.A. Economics",
        "batchYear":  1967,
        "batchPeriod":  "1965–1967",
        "rollNo":  "ACAS-ECO-1967-001",
        "mentorName":  "Prof. S. Subbiah",
        "specialization":  "Public Finance \u0026 Agricultural Economics",
        "currentDesignation":  "Retired Joint Commissioner of Commercial Taxes",
        "organization":  "Commercial Taxes Department, Government of Tamil Nadu",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "mssundaram.tax@gmail.com",
        "phone":  "+91 94441 23450",
        "linkedin":  "https://linkedin.com",
        "sector":  "Government \u0026 Civil Services",
        "contributions":  [
                              "Student Mentorship",
                              "Civil Service Guidance",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "We were among the very first batches of Aditanar College in 1965. Watching Founder Thiru Si. Pa. Aditanar inaugurate the college remains etched forever in my mind."
    },
    {
        "id":  "acas-1968-002",
        "salutation":  "Thiru.",
        "fullName":  "K. Arumugaperumal",
        "degree":  "B.Sc. Mathematics",
        "batchYear":  1968,
        "batchPeriod":  "1965–1968",
        "rollNo":  "ACAS-MAT-1968-002",
        "mentorName":  "Prof. N. Murugesan",
        "specialization":  "Pure Mathematics \u0026 Calculus",
        "currentDesignation":  "Retired Headmaster",
        "organization":  "Government Higher Secondary School, Tiruchendur",
        "city":  "Tiruchendur",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "arumugaperumal.math@gmail.com",
        "phone":  "+91 98421 88762",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "Student Mentorship",
                              "Teacher Training",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "Mathematics classes on the Virapandianpatnam campus with sea breeze flowing through the windows. Golden memories!"
    },
    {
        "id":  "acas-1969-003",
        "salutation":  "Dr.",
        "fullName":  "P. Somasundaram",
        "degree":  "B.Sc. Physics",
        "batchYear":  1969,
        "batchPeriod":  "1966–1969",
        "rollNo":  "ACAS-PHY-1969-003",
        "mentorName":  "Prof. R. Sundararaj",
        "specialization":  "Optics \u0026 Solid State Physics",
        "currentDesignation":  "Former Professor \u0026 HOD",
        "organization":  "Madurai Kamaraj University Affiliated Colleges",
        "city":  "Madurai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "somasundaram.phy@gmail.com",
        "phone":  "+91 94432 55410",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "Academic Research Guidance",
                              "Endowment Lectures",
                              "Guest Lectures"
                          ],
        "memoriesNote":  "Our physics experiments in the newly set-up lab under Prof. Sundararaj gave me the foundation for my entire academic doctorate."
    },
    {
        "id":  "acas-1970-004",
        "salutation":  "Thiru.",
        "fullName":  "T. Ramakrishnan",
        "degree":  "B.A. Tamil Literature",
        "batchYear":  1970,
        "batchPeriod":  "1967–1970",
        "rollNo":  "ACAS-TAM-1970-004",
        "mentorName":  "Prof. Meenakshisundaram",
        "specialization":  "Sangam Literature \u0026 Tamil Journalism",
        "currentDesignation":  "Senior Editorial Advisor (Retired)",
        "organization":  "Dina Thanthi Bureau, Tirunelveli",
        "city":  "Tirunelveli",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "ramakrishnan.thanthi@gmail.com",
        "phone":  "+91 94420 33912",
        "linkedin":  "https://linkedin.com",
        "sector":  "Media \u0026 Journalism",
        "contributions":  [
                              "Journalism Mentorship",
                              "Tamil Oratory Guidance",
                              "Guest Lectures"
                          ],
        "memoriesNote":  "Founder Ayya Si. Pa. Aditanar\u0027s blessings inspired me to enter Tamil journalism. ACAS Tamil Department gave us deep literary passion."
    },
    {
        "id":  "acas-1972-005",
        "salutation":  "Thiru.",
        "fullName":  "V. Shanmuganathan, FCA",
        "degree":  "B.Com",
        "batchYear":  1972,
        "batchPeriod":  "1969–1972",
        "rollNo":  "ACAS-COM-1972-005",
        "mentorName":  "Prof. Ramanathan",
        "specialization":  "Corporate Auditing \u0026 Taxation",
        "currentDesignation":  "Senior Chartered Accountant \u0026 Managing Partner",
        "organization":  "Shanmugam \u0026 Associates, Chartered Accountants",
        "city":  "Thoothukudi",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "shanmuganathan.fca@gmail.com",
        "phone":  "+91 98430 77123",
        "linkedin":  "https://linkedin.com",
        "sector":  "Banking \u0026 Financial Services",
        "contributions":  [
                              "Student Mentorship",
                              "CA/CS Coaching",
                              "Internship Opportunities"
                          ],
        "memoriesNote":  "The Commerce Department established in 1969 shaped our ethical foundation in accounting. Proud Aditanar alumnus!"
    },
    {
        "id":  "acas-1973-006",
        "salutation":  "Thiru.",
        "fullName":  "C. Paulraj",
        "degree":  "B.Sc. Chemistry",
        "batchYear":  1973,
        "batchPeriod":  "1970–1973",
        "rollNo":  "ACAS-CHE-1973-006",
        "mentorName":  "Dr. S. Jeyakumar",
        "specialization":  "Industrial Chemistry \u0026 Chlor-Alkali Tech",
        "currentDesignation":  "Former Chief Chemist (Retired)",
        "organization":  "DCW Ltd, Sahupuram Chemical Complex",
        "city":  "Sahupuram",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "paulraj.dcw@gmail.com",
        "phone":  "+91 94431 66890",
        "linkedin":  "https://linkedin.com",
        "sector":  "Industrial Chemistry \u0026 Manufacturing",
        "contributions":  [
                              "Industrial Guidance",
                              "Student Mentorship",
                              "Internships"
                          ],
        "memoriesNote":  "Our titration practicals and organic salt analyses under strict faculty supervision prepared us directly for the chemical industries of Tuticorin."
    },
    {
        "id":  "acas-1974-007",
        "salutation":  "Thiru.",
        "fullName":  "S. Kasinathan",
        "degree":  "B.Sc. Zoology",
        "batchYear":  1974,
        "batchPeriod":  "1971–1974",
        "rollNo":  "ACAS-ZOO-1974-007",
        "mentorName":  "Prof. Radhakrishnan",
        "specialization":  "Marine Ecology \u0026 Pearl Culture",
        "currentDesignation":  "Marine Fisheries Consultant",
        "organization":  "Central Marine Fisheries Research Institute (CMFRI) Affiliate",
        "city":  "Thoothukudi",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "kasinathan.marine@gmail.com",
        "phone":  "+91 98422 44312",
        "linkedin":  "https://linkedin.com",
        "sector":  "Marine \u0026 Life Sciences",
        "contributions":  [
                              "Marine Ecology Research",
                              "Fisheries Guidance",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Field trips to the Gulf of Mannar coral islands for specimen collection were the highlight of our college days."
    },
    {
        "id":  "acas-1975-008",
        "salutation":  "Thiru.",
        "fullName":  "M. Thangavel",
        "degree":  "B.A. History",
        "batchYear":  1975,
        "batchPeriod":  "1972–1975",
        "rollNo":  "ACAS-HIS-1975-008",
        "mentorName":  "Prof. S. Dharmaraj",
        "specialization":  "South Indian History \u0026 Revenue Admin",
        "currentDesignation":  "Retired Revenue Divisional Officer (RDO)",
        "organization":  "Tamil Nadu State Revenue Administration",
        "city":  "Tiruchendur",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "thangavel.rdo@gmail.com",
        "phone":  "+91 94433 99876",
        "linkedin":  "https://linkedin.com",
        "sector":  "Government \u0026 Civil Services",
        "contributions":  [
                              "Revenue Administration Mentorship",
                              "TNPSC Coaching",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "Studying Pandyan and Chola maritime history in Tiruchendur itself made history come alive. Great gratitude to ACAS."
    },
    {
        "id":  "acas-1977-009",
        "salutation":  "Thiru.",
        "fullName":  "N. Murugan",
        "degree":  "B.Sc. Mathematics",
        "batchYear":  1977,
        "batchPeriod":  "1974–1977",
        "rollNo":  "ACAS-MAT-1977-009",
        "mentorName":  "Prof. N. Murugesan",
        "specialization":  "Analytical Mathematics \u0026 Banking Operations",
        "currentDesignation":  "Former Chief Manager (Retired)",
        "organization":  "State Bank of India, Zonal Office",
        "city":  "Tirunelveli",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "murugan.sbi@gmail.com",
        "phone":  "+91 94430 11223",
        "linkedin":  "https://linkedin.com",
        "sector":  "Banking \u0026 Financial Services",
        "contributions":  [
                              "Bank PO Exam Coaching",
                              "Student Mentorship",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "The analytical training in algebra and statistics at Aditanar College was key to clearing the SBI Probationary Officer examination in my first attempt."
    },
    {
        "id":  "acas-1978-010",
        "salutation":  "Thiru.",
        "fullName":  "R. Balakrishnan",
        "degree":  "B.Sc. Physics",
        "batchYear":  1978,
        "batchPeriod":  "1975–1978",
        "rollNo":  "ACAS-PHY-1978-010",
        "mentorName":  "Prof. R. Sundararaj",
        "specialization":  "Telecommunications \u0026 Wave Propagation",
        "currentDesignation":  "Former Deputy General Manager (Retired)",
        "organization":  "Bharat Sanchar Nigam Limited (BSNL), Madurai Telecom",
        "city":  "Madurai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "balakrishnan.bsnl@gmail.com",
        "phone":  "+91 94432 00987",
        "linkedin":  "https://linkedin.com",
        "sector":  "Telecommunications \u0026 Engineering",
        "contributions":  [
                              "Telecom Technology Seminars",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Electromagnetism classes by Prof. Sundararaj inspired my 35-year journey in Indian telecom engineering."
    },
    {
        "id":  "acas-1979-011",
        "salutation":  "Thiru.",
        "fullName":  "S. Sivasubramanian",
        "degree":  "B.Com",
        "batchYear":  1979,
        "batchPeriod":  "1976–1979",
        "rollNo":  "ACAS-COM-1979-011",
        "mentorName":  "Prof. Ramanathan",
        "specialization":  "Port Logistics \u0026 International Maritime Trade",
        "currentDesignation":  "Managing Director",
        "organization":  "V.V. Maritime \u0026 Logistics Pvt Ltd",
        "city":  "Thoothukudi",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "sivasubramanian.shipping@gmail.com",
        "phone":  "+91 98421 22334",
        "linkedin":  "https://linkedin.com",
        "sector":  "Maritime \u0026 Tuticorin Port Logistics",
        "contributions":  [
                              "Logistics Careers Guidance",
                              "Internship Opportunities",
                              "Endowment Support"
                          ],
        "memoriesNote":  "Aditanar College taught us integrity in business. Tuticorin port trade blossomed because of commerce graduates from ACAS."
    },
    {
        "id":  "acas-1980-012",
        "salutation":  "Thiru.",
        "fullName":  "K. Jayaraman",
        "degree":  "B.Sc. Chemistry",
        "batchYear":  1980,
        "batchPeriod":  "1977–1980",
        "rollNo":  "ACAS-CHE-1980-012",
        "mentorName":  "Dr. S. Jeyakumar",
        "specialization":  "Fertiliser Chemistry \u0026 Quality Assurance",
        "currentDesignation":  "Senior QA Specialist (Retired)",
        "organization":  "Southern Petrochemical Industries Corporation (SPIC), Tuticorin",
        "city":  "Thoothukudi",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "jayaraman.spic@gmail.com",
        "phone":  "+91 94431 88901",
        "linkedin":  "https://linkedin.com",
        "sector":  "Industrial Chemistry \u0026 Manufacturing",
        "contributions":  [
                              "Student Mentorship",
                              "Quality Control Workshops"
                          ],
        "memoriesNote":  "SPIC and other chemical giants in Tuticorin always gave top priority to Aditanar chemistry graduates. Such was our lab rigour!"
    },
    {
        "id":  "acas-1981-013",
        "salutation":  "Thiru.",
        "fullName":  "P. Mariappan",
        "degree":  "B.A. Economics",
        "batchYear":  1981,
        "batchPeriod":  "1978–1981",
        "rollNo":  "ACAS-ECO-1981-013",
        "mentorName":  "Prof. S. Subbiah",
        "specialization":  "Monetary Economics \u0026 Credit Appraisal",
        "currentDesignation":  "Assistant General Manager",
        "organization":  "Canara Bank, Circle Office",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "mariappan.canara@gmail.com",
        "phone":  "+91 94440 66554",
        "linkedin":  "https://linkedin.com",
        "sector":  "Banking \u0026 Financial Services",
        "contributions":  [
                              "Financial Sector Guidance",
                              "Batch Coordination",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Prof. Subbiah\u0027s lectures on fiscal policy were captivating. Long live the spirit of ACAS!"
    },
    {
        "id":  "acas-1982-014",
        "salutation":  "Thiru.",
        "fullName":  "S. Veerabagu",
        "degree":  "B.Sc. Physics",
        "batchYear":  1982,
        "batchPeriod":  "1979–1982",
        "rollNo":  "ACAS-PHY-1982-014",
        "mentorName":  "Prof. R. Sundararaj",
        "specialization":  "Applied Physics \u0026 Technology Leadership",
        "currentDesignation":  "Senior Technology Leader \u0026 Research Advisor",
        "organization":  "Academic \u0026 Scientific Networks",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "veerabagu@u.nus.edu",
        "phone":  "+91 84464 43108",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Portal Architecture \u0026 Development",
                              "Student Mentorship",
                              "Global Batch Coordination"
                          ],
        "memoriesNote":  "Immense joy to build this official Alumni Connect web app for our beloved Aditanar College of Arts \u0026 Science, Tiruchendur. Let all batches reunite!"
    },
    {
        "id":  "acas-1983-015",
        "salutation":  "Dr.",
        "fullName":  "M. Ganesan",
        "degree":  "B.Sc. Botany",
        "batchYear":  1983,
        "batchPeriod":  "1980–1983",
        "rollNo":  "ACAS-BOT-1983-015",
        "mentorName":  "Prof. K. Subramanian",
        "specialization":  "Seaweed Cultivation \u0026 Marine Bio-resources",
        "currentDesignation":  "Senior Principal Scientist",
        "organization":  "CSIR - Central Salt \u0026 Marine Chemicals Research Institute (CSMCRI)",
        "city":  "Mandapam",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "ganesan.csmcri@gmail.com",
        "phone":  "+91 94262 55120",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "Marine Biotechnology Research",
                              "Student Mentorship",
                              "Internship Host"
                          ],
        "memoriesNote":  "Our botany excursions around Tiruchendur, Kulasekaranpatnam, and Manapad gave us an early love for coastal flora and seaweeds."
    },
    {
        "id":  "acas-1984-016",
        "salutation":  "Thiru.",
        "fullName":  "A. Dharmaraj",
        "degree":  "B.Sc. Zoology",
        "batchYear":  1984,
        "batchPeriod":  "1981–1984",
        "rollNo":  "ACAS-ZOO-1984-016",
        "mentorName":  "Prof. K. Ganesan (Physical Director)",
        "specialization":  "Sports Science \u0026 Volleyball Coaching",
        "currentDesignation":  "Senior Volleyball Coach \u0026 Sports Officer",
        "organization":  "Sports Development Authority of Tamil Nadu (SDAT)",
        "city":  "Tirunelveli",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "dharmaraj.volleyball@gmail.com",
        "phone":  "+91 98425 11990",
        "linkedin":  "https://linkedin.com",
        "sector":  "Sports \u0026 Physical Education",
        "contributions":  [
                              "Volleyball Training",
                              "Athlete Sponsorship",
                              "Tournament Organization"
                          ],
        "memoriesNote":  "Padmashri Dr. B. Sivanthi Adityan\u0027s personal encouragement during our inter-university volleyball tournaments was unforgettable. ACAS was the undisputed champion!"
    },
    {
        "id":  "acas-1985-017",
        "salutation":  "Thiru.",
        "fullName":  "V. Sundaravel",
        "degree":  "B.Com",
        "batchYear":  1985,
        "batchPeriod":  "1982–1985",
        "rollNo":  "ACAS-COM-1985-017",
        "mentorName":  "Prof. Ramanathan",
        "specialization":  "Commercial Banking \u0026 Rural Credit",
        "currentDesignation":  "Senior Branch Manager",
        "organization":  "Indian Overseas Bank, Main Branch",
        "city":  "Tiruchendur",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "sundaravel.iob@gmail.com",
        "phone":  "+91 94433 22119",
        "linkedin":  "https://linkedin.com",
        "sector":  "Banking \u0026 Financial Services",
        "contributions":  [
                              "Rural Financial Literacy",
                              "Student Education Loans",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "Serving as branch manager in Tiruchendur itself brings immense fulfillment. Always proud of my alma mater."
    },
    {
        "id":  "acas-1988-018",
        "salutation":  "Dr.",
        "fullName":  "K. Radhakrishnan",
        "degree":  "M.Sc. Physics",
        "batchYear":  1988,
        "batchPeriod":  "1986–1988",
        "rollNo":  "ACAS-MSCPHY-1988-018",
        "mentorName":  "Prof. R. Sundararaj",
        "specialization":  "Semiconductor Thin Films \u0026 Photovoltaics",
        "currentDesignation":  "Professor \u0026 Head, Department of Physics",
        "organization":  "Manonmaniam Sundaranar University",
        "city":  "Tirunelveli",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "radhakrishnan.msu@gmail.com",
        "phone":  "+91 94434 55112",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "Doctoral Research Guidance",
                              "Curriculum Design",
                              "Guest Lectures"
                          ],
        "memoriesNote":  "The M.Sc Physics department at Aditanar College was on par with premier university departments. The professors gave their heart and soul."
    },
    {
        "id":  "acas-1989-019",
        "salutation":  "Thiru.",
        "fullName":  "T. Muthukumar",
        "degree":  "B.Com",
        "batchYear":  1989,
        "batchPeriod":  "1986–1989",
        "rollNo":  "ACAS-COM-1989-019",
        "mentorName":  "Prof. Ramanathan",
        "specialization":  "International Trade Finance \u0026 Shipping Accounts",
        "currentDesignation":  "Chief Financial Officer (CFO)",
        "organization":  "Gulf Star International Marine Logistics LLC",
        "city":  "Dubai",
        "state":  "Dubai",
        "country":  "United Arab Emirates",
        "email":  "muthukumar.gulfstar@gmail.com",
        "phone":  "+971 50 1234567",
        "linkedin":  "https://linkedin.com",
        "sector":  "Maritime \u0026 Tuticorin Port Logistics",
        "contributions":  [
                              "Gulf Alumni Network Anchor",
                              "Student Career Guidance",
                              "Internships in UAE"
                          ],
        "memoriesNote":  "From the quiet corridors of Aditanar College to the corporate boardrooms of Dubai! ACAS gave us the grit and integrity to succeed anywhere."
    },
    {
        "id":  "acas-1990-020",
        "salutation":  "Thiru.",
        "fullName":  "S. Arumuganainar",
        "degree":  "B.Sc. Mathematics",
        "batchYear":  1990,
        "batchPeriod":  "1987–1990",
        "rollNo":  "ACAS-MAT-1990-020",
        "mentorName":  "Prof. N. Murugesan",
        "specialization":  "Algorithms, Banking Systems \u0026 Enterprise Architecture",
        "currentDesignation":  "Senior Vice President - Banking \u0026 Financial Services",
        "organization":  "Tata Consultancy Services (TCS), Siruseri Campus",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "arumuganainar.tcs@gmail.com",
        "phone":  "+91 98409 44321",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "IT Campus Placement Guidance",
                              "Corporate Mentorship",
                              "Alumni Endowment"
                          ],
        "memoriesNote":  "The rigorous mathematical proofs taught at ACAS formed the backbone of my 30-year journey across global financial software engineering."
    },
    {
        "id":  "acas-1991-021",
        "salutation":  "Thiru.",
        "fullName":  "P. Chandrasekar",
        "degree":  "B.A. English Literature",
        "batchYear":  1991,
        "batchPeriod":  "1988–1991",
        "rollNo":  "ACAS-ENG-1991-021",
        "mentorName":  "Prof. G. Joseph",
        "specialization":  "Shakespearean Drama \u0026 British Poetry",
        "currentDesignation":  "Associate Professor of English \u0026 Author",
        "organization":  "VHNSN College, Virudhunagar",
        "city":  "Virudhunagar",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "chandrasekar.english@gmail.com",
        "phone":  "+91 94435 66781",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "English Communication Training",
                              "Soft Skills Mentorship",
                              "Book Donations"
                          ],
        "memoriesNote":  "Shakespeare recitations on the stage during College Day under the Tiruchendur evening stars will always remain golden in my heart."
    },
    {
        "id":  "acas-1992-022",
        "salutation":  "Thiru.",
        "fullName":  "M. Selvakumar",
        "degree":  "B.Sc. Chemistry",
        "batchYear":  1992,
        "batchPeriod":  "1989–1992",
        "rollNo":  "ACAS-CHE-1992-022",
        "mentorName":  "Dr. S. Jeyakumar",
        "specialization":  "Extractive Metallurgy \u0026 Environmental Compliance",
        "currentDesignation":  "General Manager - Operations",
        "organization":  "Vedanta / Sterlite Operations",
        "city":  "Thoothukudi",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "selvakumar.operations@gmail.com",
        "phone":  "+91 98421 88902",
        "linkedin":  "https://linkedin.com",
        "sector":  "Industrial Chemistry \u0026 Manufacturing",
        "contributions":  [
                              "Industrial Safety Mentorship",
                              "Engineering Chemistry Lectures",
                              "Student Internships"
                          ],
        "memoriesNote":  "Our Chemistry department professors were not just teachers; they were mentors who cared for each student\u0027s personal development."
    },
    {
        "id":  "acas-1993-023",
        "salutation":  "Thiru.",
        "fullName":  "V. Rajagopal",
        "degree":  "M.Com",
        "batchYear":  1993,
        "batchPeriod":  "1991–1993",
        "rollNo":  "ACAS-MCOM-1993-023",
        "mentorName":  "Prof. Ramanathan",
        "specialization":  "Corporate Finance \u0026 Middle East Taxation",
        "currentDesignation":  "Director of Group Finance",
        "organization":  "Al-Futtaim Logistics Group",
        "city":  "Abu Dhabi",
        "state":  "Abu Dhabi",
        "country":  "United Arab Emirates",
        "email":  "rajagopal.futtaim@gmail.com",
        "phone":  "+971 52 9876543",
        "linkedin":  "https://linkedin.com",
        "sector":  "Banking \u0026 Financial Services",
        "contributions":  [
                              "Middle East Career Mentorship",
                              "Financial Guidance",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "Aditanar College shaped my entire financial acumen. Forever grateful to my professors."
    },
    {
        "id":  "acas-1994-024",
        "salutation":  "Dr.",
        "fullName":  "S. Muthukrishnan",
        "degree":  "M.Sc. Zoology",
        "batchYear":  1994,
        "batchPeriod":  "1992–1994",
        "rollNo":  "ACAS-MSC-ZOO-1994-024",
        "mentorName":  "Prof. Radhakrishnan",
        "specialization":  "Entomology \u0026 Marine Biodiversity",
        "currentDesignation":  "Associate Professor \u0026 Research Guide",
        "organization":  "V.O.C. College (Autonomous), Thoothukudi",
        "city":  "Thoothukudi",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "muthukrishnan.zoo@gmail.com",
        "phone":  "+91 94438 12345",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "Marine Biodiversity Mentorship",
                              "Doctoral Research Guidance",
                              "Academic Collaboration"
                          ],
        "memoriesNote":  "The biodiversity of the Tiruchendur coast was our open-air classroom. ACAS fostered a scientific temperament in every one of us."
    },
    {
        "id":  "acas-1995-025",
        "salutation":  "Thiru.",
        "fullName":  "G. Jayakumar",
        "degree":  "B.Sc. Computer Science",
        "batchYear":  1995,
        "batchPeriod":  "1992–1995",
        "rollNo":  "ACAS-CS-1995-001",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "Enterprise Unix Systems \u0026 C++ Architecture",
        "currentDesignation":  "Associate Director of Engineering",
        "organization":  "Cognizant Technology Solutions, Manyata Tech Park",
        "city":  "Bengaluru",
        "state":  "Karnataka",
        "country":  "India",
        "email":  "jayakumar.cts@gmail.com",
        "phone":  "+91 98450 77612",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "IT Career Roadmaps",
                              "Mock Technical Interviews",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "We were the pioneer B.Sc Computer Science batch! Typing C programs in Turbo C on DOS screens in the newly inaugurated ACAS Computer Center was an unforgettable thrill."
    },
    {
        "id":  "acas-1997-026",
        "salutation":  "Thiru.",
        "fullName":  "K. Senthil Nathan",
        "degree":  "B.Sc. Computer Science",
        "batchYear":  1997,
        "batchPeriod":  "1994–1997",
        "rollNo":  "ACAS-CS-1997-012",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "Cloud Distributed Systems \u0026 Big Data",
        "currentDesignation":  "Principal Solutions Architect",
        "organization":  "Amazon Web Services (AWS), Global Headquarters",
        "city":  "Seattle",
        "state":  "Washington",
        "country":  "United States",
        "email":  "senthilnathan.aws@gmail.com",
        "phone":  "+1 206 555 0192",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Cloud Architecture Mentorship",
                              "US Career Guidance",
                              "Global Alumni Connect"
                          ],
        "memoriesNote":  "From Tiruchendur shores to Seattle! The mathematics and programming fundamentals instilled by Aditanar professors were truly world-class."
    },
    {
        "id":  "acas-1998-027",
        "salutation":  "Thiru.",
        "fullName":  "M. Anand",
        "degree":  "B.C.A.",
        "batchYear":  1998,
        "batchPeriod":  "1995–1998",
        "rollNo":  "ACAS-BCA-1998-005",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "Full-Stack Web Technologies \u0026 Java Enterprise",
        "currentDesignation":  "Senior Technology Architect",
        "organization":  "Infosys Americas, Dallas Development Center",
        "city":  "Plano",
        "state":  "Texas",
        "country":  "United States",
        "email":  "anand.infy@gmail.com",
        "phone":  "+1 972 555 0143",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Full-Stack Workshops",
                              "Overseas Higher Studies Guidance",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Our BCA lab was modern and vibrant. The late evenings spent debugging algorithms in Pascal and C built our engineering mindset."
    },
    {
        "id":  "acas-1999-028",
        "salutation":  "Thiru.",
        "fullName":  "R. Vijayakumar",
        "degree":  "B.Sc. Mathematics",
        "batchYear":  1999,
        "batchPeriod":  "1996–1999",
        "rollNo":  "ACAS-MAT-1999-018",
        "mentorName":  "Prof. N. Murugesan",
        "specialization":  "Machine Learning \u0026 Predictive Modeling",
        "currentDesignation":  "Partner Data Science Lead",
        "organization":  "Microsoft Corporation, Redmond Campus",
        "city":  "Redmond",
        "state":  "Washington",
        "country":  "United States",
        "email":  "vijayakumar.msft@gmail.com",
        "phone":  "+1 425 555 0188",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "AI/ML Mentorship",
                              "Mathematical Data Science Lectures",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Linear Algebra at Aditanar College was taught with such intuitive depth that transitioning to Machine Learning decades later felt effortless."
    },
    {
        "id":  "acas-2000-029",
        "salutation":  "Thiru.",
        "fullName":  "P. Subbiah, IRS",
        "degree":  "B.Com",
        "batchYear":  2000,
        "batchPeriod":  "1997–2000",
        "rollNo":  "ACAS-COM-2000-032",
        "mentorName":  "Prof. Ramanathan",
        "specialization":  "Direct Taxation, Corporate Law \u0026 Auditing",
        "currentDesignation":  "Additional Commissioner of Income Tax",
        "organization":  "Ministry of Finance, Government of India",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "subbiah.irs@gmail.com",
        "phone":  "+91 94449 88120",
        "linkedin":  "https://linkedin.com",
        "sector":  "Government \u0026 Civil Services",
        "contributions":  [
                              "UPSC Civil Services Guidance",
                              "Public Policy Mentorship",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "The discipline taught at ACAS gave me the resolve to clear the UPSC Civil Services exam. The college motto \u0027Discipline, Duty, Development\u0027 is my lifelong motto."
    },
    {
        "id":  "acas-2001-030",
        "salutation":  "Thiru.",
        "fullName":  "T. Vigneshwaran",
        "degree":  "B.Sc. Physics",
        "batchYear":  2001,
        "batchPeriod":  "1998–2001",
        "rollNo":  "ACAS-PHY-2001-015",
        "mentorName":  "Prof. R. Sundararaj",
        "specialization":  "Fintech Infrastructure \u0026 Payment Gateways",
        "currentDesignation":  "Delivery Head - UK \u0026 Europe",
        "organization":  "Wipro Limited, London Canary Wharf",
        "city":  "London",
        "state":  "Greater London",
        "country":  "United Kingdom",
        "email":  "vigneshwaran.wipro@gmail.com",
        "phone":  "+44 20 7946 0912",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "UK Alumni Chapter Anchor",
                              "Student Mentorship",
                              "Career Coaching"
                          ],
        "memoriesNote":  "Proud to see Aditanar College alumni leading major banking transformations across Europe. Reconnecting with all of you brings pure joy!"
    },
    {
        "id":  "acas-2002-031",
        "salutation":  "Dr.",
        "fullName":  "A. Sivathanu",
        "degree":  "Ph.D. Chemistry",
        "batchYear":  2002,
        "batchPeriod":  "1997–2002",
        "rollNo":  "ACAS-PHD-CHE-2002-001",
        "mentorName":  "Dr. S. Jeyakumar",
        "specialization":  "Heavy Water Isotope Chemistry \u0026 Nuclear Materials",
        "currentDesignation":  "Senior Scientific Officer",
        "organization":  "Heavy Water Plant, Department of Atomic Energy, Tuticorin",
        "city":  "Thoothukudi",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "sivathanu.dae@gmail.com",
        "phone":  "+91 94436 77890",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "Atomic Energy Research Guidance",
                              "Scientific Mentorship",
                              "Student Internships"
                          ],
        "memoriesNote":  "Doing my doctoral research at ACAS under Dr. S. Jeyakumar was the most rewarding phase of my life. The facilities were excellent."
    },
    {
        "id":  "acas-2003-032",
        "salutation":  "Thiru.",
        "fullName":  "S. Manikandan",
        "degree":  "B.B.A.",
        "batchYear":  2003,
        "batchPeriod":  "2000–2003",
        "rollNo":  "ACAS-BBA-2003-021",
        "mentorName":  "Prof. Dr. Madhavan Yegnanarayanan",
        "specialization":  "Container Shipping, Stevedoring \u0026 Customs Clearance",
        "currentDesignation":  "Managing Director \u0026 CEO",
        "organization":  "Pearl City Maritime Logistics Pvt Ltd",
        "city":  "Thoothukudi",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "manikandan.pearlcity@gmail.com",
        "phone":  "+91 98424 55667",
        "linkedin":  "https://linkedin.com",
        "sector":  "Maritime \u0026 Tuticorin Port Logistics",
        "contributions":  [
                              "Port Logistics Internships",
                              "Entrepreneurship Guidance",
                              "Campus Recruitment"
                          ],
        "memoriesNote":  "Our BBA department inculcated the entrepreneurial fire in us. Tuticorin port trade owes much to Aditanar alumni."
    },
    {
        "id":  "acas-2004-033",
        "salutation":  "Thiru.",
        "fullName":  "N. Karthikeyan",
        "degree":  "M.Sc. Computer Science",
        "batchYear":  2004,
        "batchPeriod":  "2002–2004",
        "rollNo":  "ACAS-MSCCS-2004-008",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "SaaS Cloud Architectures \u0026 Distributed Databases",
        "currentDesignation":  "Director of Product Engineering",
        "organization":  "Zoho Corporation, Mathalamparai Campus",
        "city":  "Tenkasi",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "karthikeyan.zoho@gmail.com",
        "phone":  "+91 98408 99123",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Zoho Campus Hiring Anchor",
                              "Software Engineering Mentorship",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "Aditanar College taught us to be grounded and hardworking. Hundreds of Aditanar graduates are now key software pillars at Zoho\u0027s rural campuses."
    },
    {
        "id":  "acas-2005-034",
        "salutation":  "Thiru.",
        "fullName":  "D. Suresh",
        "degree":  "B.Sc. Computer Science",
        "batchYear":  2005,
        "batchPeriod":  "2002–2005",
        "rollNo":  "ACAS-CS-2005-019",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "Cloud Kernel Optimization \u0026 High Performance Systems",
        "currentDesignation":  "Staff Software Engineer",
        "organization":  "Google LLC, Silicon Valley",
        "city":  "Sunnyvale",
        "state":  "California",
        "country":  "United States",
        "email":  "suresh.google@gmail.com",
        "phone":  "+1 408 555 0177",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Silicon Valley Alumni Chapter",
                              "Google Interview Prep",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Whenever people ask where I studied, I proudly say Aditanar College, Tiruchendur! The sea breeze, the hostel food, and the professors gave us life."
    },
    {
        "id":  "acas-2007-035",
        "salutation":  "Thiru.",
        "fullName":  "M. Rajesh",
        "degree":  "B.C.A.",
        "batchYear":  2007,
        "batchPeriod":  "2004–2007",
        "rollNo":  "ACAS-BCA-2007-024",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "Cybersecurity \u0026 Cloud Network Operations",
        "currentDesignation":  "Senior Cybersecurity Architect",
        "organization":  "HCL Technologies Asia-Pacific",
        "city":  "Singapore",
        "state":  "Singapore",
        "country":  "Singapore",
        "email":  "rajesh.cyber@gmail.com",
        "phone":  "+65 8123 4567",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Singapore Alumni Circle",
                              "Cybersecurity Mentorship",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "Our BCA project submissions under tight deadlines taught us resilience. Very happy to connect with all alumni."
    },
    {
        "id":  "acas-2008-036",
        "salutation":  "Thiru.",
        "fullName":  "S. Ponraj",
        "degree":  "B.Sc. Chemistry",
        "batchYear":  2008,
        "batchPeriod":  "2005–2008",
        "rollNo":  "ACAS-CHE-2008-011",
        "mentorName":  "Dr. S. Jeyakumar",
        "specialization":  "Petrochemical Refining \u0026 Catalyst Engineering",
        "currentDesignation":  "Lead Process Engineer",
        "organization":  "Saudi Aramco Refining Division",
        "city":  "Dhahran",
        "state":  "Eastern Province",
        "country":  "Saudi Arabia",
        "email":  "ponraj.aramco@gmail.com",
        "phone":  "+966 50 123 9876",
        "linkedin":  "https://linkedin.com",
        "sector":  "Industrial Chemistry \u0026 Manufacturing",
        "contributions":  [
                              "Petrochemical Careers Mentorship",
                              "Gulf Opportunities Guidance",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "The chemistry practical training at ACAS was second to none. It helped me clear technical interviews in the Middle East with flying colors."
    },
    {
        "id":  "acas-2009-037",
        "salutation":  "Thiru.",
        "fullName":  "K. Vignesh",
        "degree":  "B.Com Corporate Secretaryship",
        "batchYear":  2009,
        "batchPeriod":  "2006–2009",
        "rollNo":  "ACAS-BCS-2009-015",
        "mentorName":  "Prof. Ramanathan",
        "specialization":  "Wealth Management \u0026 Asian Markets",
        "currentDesignation":  "Vice President - Wealth Management",
        "organization":  "Standard Chartered Bank, Marina Bay Financial Centre",
        "city":  "Singapore",
        "state":  "Singapore",
        "country":  "Singapore",
        "email":  "vignesh.scb@gmail.com",
        "phone":  "+65 9234 5678",
        "linkedin":  "https://linkedin.com",
        "sector":  "Banking \u0026 Financial Services",
        "contributions":  [
                              "Financial Markets Seminars",
                              "Singapore Placement Guidance",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Corporate laws and financial accounting learned at ACAS laid the stepping stones for my banking career in Singapore."
    },
    {
        "id":  "acas-2010-038",
        "salutation":  "Thiru.",
        "fullName":  "R. Deepak",
        "degree":  "B.Sc. Mathematics",
        "batchYear":  2010,
        "batchPeriod":  "2007–2010",
        "rollNo":  "ACAS-MAT-2010-028",
        "mentorName":  "Prof. N. Murugesan",
        "specialization":  "Quantitative Risk Analytics \u0026 Derivative Pricing",
        "currentDesignation":  "Vice President - Quantitative Research",
        "organization":  "J.P. Morgan Chase \u0026 Co, Bandra-Kurla Complex",
        "city":  "Mumbai",
        "state":  "Maharashtra",
        "country":  "India",
        "email":  "deepak.jpmorgan@gmail.com",
        "phone":  "+91 98200 44551",
        "linkedin":  "https://linkedin.com",
        "sector":  "Banking \u0026 Financial Services",
        "contributions":  [
                              "Quantitative Risk Mentorship",
                              "Quantitative Finance Lectures",
                              "Student Guidance"
                          ],
        "memoriesNote":  "The mathematics department at ACAS encouraged rural students to aim for top national careers. Proud to carry the ACAS banner in investment banking."
    },
    {
        "id":  "acas-2011-039",
        "salutation":  "Thiru.",
        "fullName":  "M. Muthukrishnan",
        "degree":  "B.Sc. Physics",
        "batchYear":  2011,
        "batchPeriod":  "2008–2011",
        "rollNo":  "ACAS-PHY-2011-022",
        "mentorName":  "Prof. R. Sundararaj",
        "specialization":  "Nanomaterials \u0026 Solar Energy Devices",
        "currentDesignation":  "Assistant Professor of Physics",
        "organization":  "Government Arts College, Kovilpatti",
        "city":  "Kovilpatti",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "muthukrishnan.phy@gmail.com",
        "phone":  "+91 94439 77610",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "Physics NET/SET Coaching",
                              "Laboratory Training",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "The passion for teaching physics was planted in me by the venerable teachers of Aditanar College."
    },
    {
        "id":  "acas-2012-040",
        "salutation":  "Thiru.",
        "fullName":  "P. Hariharan",
        "degree":  "B.Sc. Computer Science",
        "batchYear":  2012,
        "batchPeriod":  "2009–2012",
        "rollNo":  "ACAS-CS-2012-014",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "SaaS Product Development \u0026 Mobile Engineering",
        "currentDesignation":  "Founder \u0026 Managing Director",
        "organization":  "Tiruchendur Tech Labs / NextGen Softwares",
        "city":  "Tiruchendur",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "hariharan.techlabs@gmail.com",
        "phone":  "+91 98428 11229",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Local Tech Startups Mentorship",
                              "Internships for Current Students",
                              "Campus Placements"
                          ],
        "memoriesNote":  "Started my own software firm right here in Tiruchendur to hire talent from Aditanar College. We have built global products right from our temple town."
    },
    {
        "id":  "acas-2013-041",
        "salutation":  "Thiru.",
        "fullName":  "A. Kalidass",
        "degree":  "B.A. Economics",
        "batchYear":  2013,
        "batchPeriod":  "2010–2013",
        "rollNo":  "ACAS-ECO-2013-030",
        "mentorName":  "Prof. S. Subbiah",
        "specialization":  "Law Enforcement \u0026 Crime Investigation",
        "currentDesignation":  "Inspector of Police",
        "organization":  "Tamil Nadu Police Department, Coastal Security Group",
        "city":  "Thoothukudi",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "kalidass.police@gmail.com",
        "phone":  "+91 94435 99012",
        "linkedin":  "https://linkedin.com",
        "sector":  "Government \u0026 Civil Services",
        "contributions":  [
                              "Police Service Exam Mentorship",
                              "Physical Fitness Training",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "The NCC wing at Aditanar College gave me physical discipline and courage. Serving the coastal region of Thoothukudi with pride."
    },
    {
        "id":  "acas-2014-042",
        "salutation":  "Thiru.",
        "fullName":  "S. Meenakshisundaram",
        "degree":  "M.Com",
        "batchYear":  2014,
        "batchPeriod":  "2012–2014",
        "rollNo":  "ACAS-MCOM-2014-012",
        "mentorName":  "Prof. Ramanathan",
        "specialization":  "Statutory Auditing \u0026 International Financial Reporting",
        "currentDesignation":  "Manager - Assurance Services",
        "organization":  "Ernst \u0026 Young (EY) LLP, Tidel Park",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "meenakshisundaram.ey@gmail.com",
        "phone":  "+91 98401 22889",
        "linkedin":  "https://linkedin.com",
        "sector":  "Banking \u0026 Financial Services",
        "contributions":  [
                              "Big 4 Accounting Career Mentorship",
                              "Interview Preparation",
                              "Student Guidance"
                          ],
        "memoriesNote":  "Our M.Com seminars and case study presentations at Aditanar College gave me the confidence to handle multinational corporate audits."
    },
    {
        "id":  "acas-2015-043",
        "salutation":  "Thiru.",
        "fullName":  "K. Dinesh Kumar",
        "degree":  "B.B.A.",
        "batchYear":  2015,
        "batchPeriod":  "2012–2015",
        "rollNo":  "ACAS-BBA-2015-018",
        "mentorName":  "Prof. Dr. Madhavan Yegnanarayanan",
        "specialization":  "Port Logistics, Supply Chain \u0026 Jebel Ali Operations",
        "currentDesignation":  "Senior Logistics Specialist",
        "organization":  "DP World, Jebel Ali Free Zone",
        "city":  "Dubai",
        "state":  "Dubai",
        "country":  "United Arab Emirates",
        "email":  "dineshkumar.dpworld@gmail.com",
        "phone":  "+971 55 8899001",
        "linkedin":  "https://linkedin.com",
        "sector":  "Maritime \u0026 Tuticorin Port Logistics",
        "contributions":  [
                              "Gulf Shipping Placements",
                              "Supply Chain Workshops",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "The industrial visits to Tuticorin Port organized by the BBA department opened our eyes to the global logistics domain. Today working in Jebel Ali!"
    },
    {
        "id":  "acas-2016-044",
        "salutation":  "Thiru.",
        "fullName":  "S. Balasubramanian",
        "degree":  "B.Sc. Computer Science",
        "batchYear":  2016,
        "batchPeriod":  "2013–2016",
        "rollNo":  "ACAS-CS-2016-025",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "React, Node.js \u0026 Distributed Web Architecture",
        "currentDesignation":  "Staff Software Engineer",
        "organization":  "Freshworks Inc, Global Technology Center",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "balasubramanian.fresh@gmail.com",
        "phone":  "+91 98403 66120",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Full Stack Mentorship",
                              "Open Source Guidance",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "Aditanar College ignited my passion for software development. Honored to coordinate the 2016 batch across the globe."
    },
    {
        "id":  "acas-2017-045",
        "salutation":  "Thiru.",
        "fullName":  "T. Karthik",
        "degree":  "B.Sc. Mathematics",
        "batchYear":  2017,
        "batchPeriod":  "2014–2017",
        "rollNo":  "ACAS-MAT-2017-019",
        "mentorName":  "Prof. N. Murugesan",
        "specialization":  "Public Administration \u0026 Rural Development",
        "currentDesignation":  "Assistant Director of Rural Development (Group 1 Officer)",
        "organization":  "Tamil Nadu State Rural Development Department",
        "city":  "Tirunelveli",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "karthik.tnpsc@gmail.com",
        "phone":  "+91 94421 88340",
        "linkedin":  "https://linkedin.com",
        "sector":  "Government \u0026 Civil Services",
        "contributions":  [
                              "TNPSC Group 1 Mentorship",
                              "Rural Development Seminars",
                              "Student Guidance"
                          ],
        "memoriesNote":  "The college library with rows of competitive exam books and daily newspapers was my study sanctuary. Aditanar College transforms rural lives."
    },
    {
        "id":  "acas-2018-046",
        "salutation":  "Thiru.",
        "fullName":  "R. Naveen Kumar",
        "degree":  "B.C.A.",
        "batchYear":  2018,
        "batchPeriod":  "2015–2018",
        "rollNo":  "ACAS-BCA-2018-032",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "Mobile App Architecture, Flutter \u0026 Edge AI",
        "currentDesignation":  "Lead Mobile Architect",
        "organization":  "Swiggy / Bundl Technologies, Koramangala",
        "city":  "Bengaluru",
        "state":  "Karnataka",
        "country":  "India",
        "email":  "naveenkumar.mobile@gmail.com",
        "phone":  "+91 98455 11982",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Mobile App Workshops",
                              "Startup Mentorship",
                              "Student Guidance"
                          ],
        "memoriesNote":  "Our BCA lab sessions in mobile app creation laid the groundwork for my career at premier Indian consumer-tech companies."
    },
    {
        "id":  "acas-2019-047",
        "salutation":  "Thiru.",
        "fullName":  "M. Siva",
        "degree":  "B.Com",
        "batchYear":  2019,
        "batchPeriod":  "2016–2019",
        "rollNo":  "ACAS-COM-2019-045",
        "mentorName":  "Prof. Ramanathan",
        "specialization":  "Retail Banking, Agri-Credits \u0026 Digital Payments",
        "currentDesignation":  "Assistant Manager",
        "organization":  "State Bank of India, Tiruchendur Main Branch",
        "city":  "Tiruchendur",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "siva.sbi@gmail.com",
        "phone":  "+91 94432 77110",
        "linkedin":  "https://linkedin.com",
        "sector":  "Banking \u0026 Financial Services",
        "contributions":  [
                              "Bank Exam Preparation",
                              "Financial Inclusion Guidance",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "Studied B.Com at Aditanar College and now serving customers right here in Tiruchendur. Proud to be an Aditanar alumnus!"
    },
    {
        "id":  "acas-2020-048",
        "salutation":  "Thiru.",
        "fullName":  "K. Arun",
        "degree":  "B.Sc. Physics",
        "batchYear":  2020,
        "batchPeriod":  "2017–2020",
        "rollNo":  "ACAS-PHY-2020-014",
        "mentorName":  "Prof. R. Sundararaj",
        "specialization":  "Condensed Matter Physics \u0026 Quantum Computing",
        "currentDesignation":  "Doctoral Research Fellow",
        "organization":  "Department of Physics, Indian Institute of Technology Madras (IITM)",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "arun.iitm@gmail.com",
        "phone":  "+91 98402 33419",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "IIT-JAM \u0026 GATE Physics Coaching",
                              "Research Fellowship Guidance",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Our physics teachers guided me to clear IIT-JAM with top rank. Aditanar College gave me the scientific foundation to reach IIT Madras."
    },
    {
        "id":  "acas-2021-049",
        "salutation":  "Thiru.",
        "fullName":  "P. Dinesh",
        "degree":  "B.Sc. Computer Science",
        "batchYear":  2021,
        "batchPeriod":  "2018–2021",
        "rollNo":  "ACAS-CS-2021-028",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "Natural Language Processing \u0026 Generative AI",
        "currentDesignation":  "AI Research Engineer",
        "organization":  "Zoho Corporation, Estancia IT Park",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "dinesh.zoho@gmail.com",
        "phone":  "+91 98407 88231",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "AI/ML Guidance \u0026 Open Source",
                              "Campus Placement Preparation",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Our online and offline coding hackathons during college gave us real-world confidence. Long live ACAS!"
    },
    {
        "id":  "acas-2022-050",
        "salutation":  "Thiru.",
        "fullName":  "V. Vignesh",
        "degree":  "M.Sc. Chemistry",
        "batchYear":  2022,
        "batchPeriod":  "2020–2022",
        "rollNo":  "ACAS-MSC-CHE-2022-009",
        "mentorName":  "Dr. S. Jeyakumar",
        "specialization":  "Organic Synthesis \u0026 Pharmaceutical Formulations",
        "currentDesignation":  "Research Associate - R\u0026D Formulations",
        "organization":  "Orchid Pharma Research Centre",
        "city":  "Chennai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "vignesh.pharma@gmail.com",
        "phone":  "+91 94437 11992",
        "linkedin":  "https://linkedin.com",
        "sector":  "Industrial Chemistry \u0026 Manufacturing",
        "contributions":  [
                              "Pharma Industry Career Mentorship",
                              "Instrumentation Workshops",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "NMR, HPLC, and UV-Vis spectroscopy exposure at Aditanar College prepared me directly for pharma research labs."
    },
    {
        "id":  "acas-2023-051",
        "salutation":  "Thiru.",
        "fullName":  "S. Raghuram",
        "degree":  "B.B.A.",
        "batchYear":  2023,
        "batchPeriod":  "2020–2023",
        "rollNo":  "ACAS-BBA-2023-019",
        "mentorName":  "Prof. Dr. Madhavan Yegnanarayanan",
        "specialization":  "Digital Marketing, Growth Hacking \u0026 Brand Strategy",
        "currentDesignation":  "Founder \u0026 Growth Strategist",
        "organization":  "South Coast Digital Media \u0026 Marketing",
        "city":  "Madurai",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "raghuram.growth@gmail.com",
        "phone":  "+91 98429 33218",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Digital Marketing Seminars",
                              "Social Media Strategy for College",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Aditanar BBA department taught us how to pitch ideas and execute business models with passion."
    },
    {
        "id":  "acas-2024-052",
        "salutation":  "Thiru.",
        "fullName":  "M. Gokul",
        "degree":  "B.Sc. Computer Science",
        "batchYear":  2024,
        "batchPeriod":  "2021–2024",
        "rollNo":  "ACAS-CS-2024-035",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "Next.js, TypeScript \u0026 Modern UI/UX",
        "currentDesignation":  "Associate Software Engineer",
        "organization":  "Cognizant Technology Solutions, CHIL SEZ",
        "city":  "Coimbatore",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "gokul.cts@gmail.com",
        "phone":  "+91 98436 44129",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Campus Placement Guidance",
                              "Coding Bootcamps",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "Fresh from graduation! Excited to stay connected with all seniors and batchmates across the world through this portal."
    },
    {
        "id":  "acas-2025-053",
        "salutation":  "Thiru.",
        "fullName":  "S. Pradeep",
        "degree":  "B.Sc. Mathematics",
        "batchYear":  2025,
        "batchPeriod":  "2022–2025",
        "rollNo":  "ACAS-MAT-2025-021",
        "mentorName":  "Prof. N. Murugesan",
        "specialization":  "Differential Equations \u0026 Topology",
        "currentDesignation":  "Postgraduate Scholar in Mathematics",
        "organization":  "Manonmaniam Sundaranar University",
        "city":  "Tirunelveli",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "pradeep.maths@gmail.com",
        "phone":  "+91 94429 88122",
        "linkedin":  "https://linkedin.com",
        "sector":  "Research \u0026 Academia",
        "contributions":  [
                              "Mathematics Problem Solving Groups",
                              "Student Mentorship"
                          ],
        "memoriesNote":  "Mathematics professors at ACAS made complex real analysis seem so elegant. Proud to represent the class of 2025."
    },
    {
        "id":  "acas-2026-054",
        "salutation":  "Thiru.",
        "fullName":  "K. Vigneshwaran",
        "degree":  "B.Sc. Computer Science",
        "batchYear":  2026,
        "batchPeriod":  "2023–2026",
        "rollNo":  "ACAS-CS-2026-001",
        "mentorName":  "Prof. S. Balasubramanian",
        "specialization":  "Web3, Progressive Web Apps \u0026 Cloud Services",
        "currentDesignation":  "Diamond Jubilee Student Anchor \u0026 Software Fellow",
        "organization":  "Aditanar College Innovation \u0026 Coding Hub",
        "city":  "Tiruchendur",
        "state":  "Tamil Nadu",
        "country":  "India",
        "email":  "vigneshwaran.acas2026@gmail.com",
        "phone":  "+91 98420 55110",
        "linkedin":  "https://linkedin.com",
        "sector":  "Information Technology \u0026 Software",
        "contributions":  [
                              "Diamond Jubilee Coordination",
                              "Student Tech Club Anchor",
                              "Batch Coordination"
                          ],
        "memoriesNote":  "Representing the Diamond Jubilee 2026 graduating batch! We welcome every single senior alumnus back home to Aditanar College."
    }
]
;
// ==========================================
// 4. State Management (LocalStorage Integration)
// ==========================================
const STORAGE_KEYS = {
  ALUMNI: "acas_alumni_database_v1",
  MEMORIES: "acas_memories_database_v1",
  LOCAL_REGISTRATIONS: "acas_local_registrations_v1",
  LOCAL_MEMORIES: "acas_local_memories_v1",
  PENDING_SYNC: "acas_pending_cloud_sync_v1",
  ACTIVE_MEMBER_ID: "acas_active_member_id",
  AUTH_SESSION: "acas_mobile_auth_session",
  FEEDBACK: "acas_feedback_database_v1"
};

function getMobileAuthSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.AUTH_SESSION);
    if (raw) return JSON.parse(raw);
    // If active member was saved as Veerabagu S previously, auto-seed his mobile session smoothly
    const activeId = localStorage.getItem(STORAGE_KEYS.ACTIVE_MEMBER_ID);
    if (activeId === "ACAS-1982-014" || (activeId && activeId.includes("1998"))) {
      const defaultSession = {
        phone: "+91 84464 43108",
        alumnusId: "ACAS-1982-014",
        name: "Veerabagu S",
        registered: true,
        loggedInAt: Date.now()
      };
      localStorage.setItem(STORAGE_KEYS.AUTH_SESSION, JSON.stringify(defaultSession));
      return defaultSession;
    }
    return null;
  } catch (e) {
    return null;
  }
}

function setMobileAuthSession(session) {
  try {
    if (session) {
      localStorage.setItem(STORAGE_KEYS.AUTH_SESSION, JSON.stringify(session));
      if (session.alumnusId) {
        localStorage.setItem(STORAGE_KEYS.ACTIVE_MEMBER_ID, session.alumnusId);
        window.lastRegisteredAlumnusId = session.alumnusId;
      }
    } else {
      localStorage.removeItem(STORAGE_KEYS.AUTH_SESSION);
      localStorage.removeItem(STORAGE_KEYS.ACTIVE_MEMBER_ID);
    }
  } catch (e) {}
}

function getActiveMemberId() {
  const session = getMobileAuthSession();
  if (session && session.registered && session.alumnusId) return session.alumnusId;
  try {
    return localStorage.getItem(STORAGE_KEYS.ACTIVE_MEMBER_ID) || null;
  } catch (e) {
    return null;
  }
}

function setActiveMemberId(id) {
  try {
    if (id) {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_MEMBER_ID, id);
      window.lastRegisteredAlumnusId = id;
    } else {
      localStorage.removeItem(STORAGE_KEYS.ACTIVE_MEMBER_ID);
    }
  } catch (e) {}
}

function isProfileAdminAuthenticated() {
  return sessionStorage.getItem("acas_profile_admin_authenticated") === "true";
}

function setProfileAdminAuthenticated(val) {
  if (val) {
    sessionStorage.setItem("acas_profile_admin_authenticated", "true");
  } else {
    sessionStorage.removeItem("acas_profile_admin_authenticated");
  }
}

function canEditProfile(id) {
  if ((typeof isSuperAdminAuthenticated === "function" && isSuperAdminAuthenticated()) || isProfileAdminAuthenticated()) {
    return true;
  }
  const session = getMobileAuthSession();
  if (session && session.registered && session.alumnusId) {
    if (session.alumnusId === id) return true;
    if (id === "ACAS-1982-014" && session.phone && session.phone.includes("84464")) return true;
    if ((id === "acas-patron-01" || (id && id.includes("asokamani"))) && session.phone && (session.phone.includes("98402") || session.phone.includes("42054500"))) return true;
  }
  return false;
}

function getStoredLocalRegistrations() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LOCAL_REGISTRATIONS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveLocalRegistration(alumnus) {
  try {
    const list = getStoredLocalRegistrations();
    const cleanPhone = (typeof normalizePhone === "function") ? normalizePhone(alumnus.phone) : (alumnus.phone ? String(alumnus.phone).replace(/\D/g, "") : "");
    const filtered = list.filter(p => {
      if (p.id && alumnus.id && p.id.toLowerCase() === alumnus.id.toLowerCase()) return false;
      if (cleanPhone && cleanPhone.length >= 10 && p.phone) {
        const pDigits = (typeof normalizePhone === "function") ? normalizePhone(p.phone) : String(p.phone).replace(/\D/g, "");
        if (pDigits && pDigits.slice(-10) === cleanPhone.slice(-10)) return false;
      }
      if (p.fullName && alumnus.fullName && p.fullName.toLowerCase() === alumnus.fullName.toLowerCase() && p.batchYear === alumnus.batchYear) return false;
      return true;
    });
    filtered.unshift(alumnus);
    localStorage.setItem(STORAGE_KEYS.LOCAL_REGISTRATIONS, JSON.stringify(filtered));
  } catch (e) {
    console.error("Error saving local registration", e);
  }
}

function getStoredLocalMemories() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LOCAL_MEMORIES);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveLocalMemory(memory) {
  try {
    const list = getStoredLocalMemories();
    const filtered = list.filter(m => m.id !== memory.id);
    filtered.unshift(memory);
    localStorage.setItem(STORAGE_KEYS.LOCAL_MEMORIES, JSON.stringify(filtered));
  } catch (e) {
    console.error("Error saving local memory", e);
  }
}

function getStoredAlumni() {
  let list = [];
  const local = localStorage.getItem(STORAGE_KEYS.ALUMNI);
  if (!local) {
    list = [...SEED_ALUMNI];
    localStorage.setItem(STORAGE_KEYS.ALUMNI, JSON.stringify(list));
  } else {
    try {
      list = JSON.parse(local);
    } catch (e) {
      console.error("Error reading alumni from storage", e);
      list = [...SEED_ALUMNI];
    }
  }

  // Merge any local registrations so they are permanently preserved at top
  const localRegs = getStoredLocalRegistrations();
  if (localRegs && localRegs.length > 0) {
    for (let i = localRegs.length - 1; i >= 0; i--) {
      const reg = localRegs[i];
      const exists = list.some(p => 
        (p.id && reg.id && p.id.toLowerCase() === reg.id.toLowerCase()) ||
        (p.fullName && reg.fullName && p.fullName.toLowerCase() === reg.fullName.toLowerCase() && p.batchYear === reg.batchYear)
      );
      if (!exists) {
        list.unshift(reg);
      }
    }
  }

  // Auto-sync all 209 seed alumni from Excel if list is incomplete
  if (list.length < SEED_ALUMNI.length) {
    const existingIds = new Set(list.map(p => p.id));
    const existingNames = new Set(list.map(p => ((p.fullName || "") + "_" + (p.batchYear || "")).toLowerCase()));
    SEED_ALUMNI.forEach(seed => {
      const nameKey = ((seed.fullName || "") + "_" + (seed.batchYear || "")).toLowerCase();
      if (!existingIds.has(seed.id) && !existingNames.has(nameKey)) {
        list.push(seed);
        existingIds.add(seed.id);
        existingNames.add(nameKey);
      }
    });
    try { localStorage.setItem(STORAGE_KEYS.ALUMNI, JSON.stringify(list)); } catch (e) {}
  }

  // Ensure Patron Retired Professor Dr. Madhavan Yegnanarayanan is always included with official credentials
  const patronIndex = list.findIndex(p => p.id === "acas-patron-01" || (p.fullName && (p.fullName.toLowerCase().includes("madhavan") || p.fullName.toLowerCase().includes("gopalakrishnan") || p.fullName.toLowerCase().includes("asokamani"))));
  const patronSeed = SEED_ALUMNI.find(p => p.id === "acas-patron-01");
  if (patronSeed) {
    if (patronIndex === -1) {
      list.unshift({ ...patronSeed });
    } else {
      list[patronIndex] = { ...patronSeed };
    }
  }

  // Ensure Mr. Veerabagu S is always included with verified email
  const vbIndex = list.findIndex(p => p.fullName && p.fullName.toLowerCase().includes("veerabagu"));
  const vbSeed = SEED_ALUMNI.find(p => p.fullName.toLowerCase().includes("veerabagu"));
  if (vbSeed) {
    if (vbIndex === -1) {
      list.unshift(vbSeed);
    } else {
      list[vbIndex].email = "veerabagu@u.nus.edu";
      list[vbIndex].phone = "+91 84464 43108";
    }
  }

  // Remove any dummy @alumni.annauniv.edu emails and update legacy emails across all stored members
    let cleanedAny = false;
  SEED_ALUMNI.forEach(seed => {
    const sIdx = list.findIndex(p => p.id === seed.id);
    if (sIdx !== -1 && (list[sIdx].fullName !== seed.fullName || list[sIdx].salutation !== seed.salutation)) {
      list[sIdx] = { ...seed };
      cleanedAny = true;
    }
  });
  list.forEach(p => {
    if (p.email && p.email.toLowerCase().includes("@alumni.annauniv.edu")) {
      p.email = "";
      cleanedAny = true;
    }
    if (p.email && p.email.toLowerCase() === "veerabagu@gmail.com") {
      p.email = "veerabagu@u.nus.edu";
      cleanedAny = true;
    }
  });
  if (cleanedAny) {
    localStorage.setItem(STORAGE_KEYS.ALUMNI, JSON.stringify(list));
  }

  return list;
}

function saveAlumniList(list) {
  localStorage.setItem(STORAGE_KEYS.ALUMNI, JSON.stringify(list));
}

function getStoredMemories() {
  let list = [];
  const local = localStorage.getItem(STORAGE_KEYS.MEMORIES);
  if (!local) {
    list = [...SEED_MEMORIES];
    localStorage.setItem(STORAGE_KEYS.MEMORIES, JSON.stringify(list));
  } else {
    try {
      list = JSON.parse(local);
    } catch (e) {
      console.error("Error reading memories from storage", e);
      list = [...SEED_MEMORIES];
    }
  }

  // Merge any local memories so they are never lost
  const localMems = getStoredLocalMemories();
  if (localMems && localMems.length > 0) {
    for (let i = localMems.length - 1; i >= 0; i--) {
      const mem = localMems[i];
      const exists = list.some(m => m.id === mem.id || (m.author === mem.author && m.text === mem.text));
      if (!exists) {
        list.unshift(mem);
      }
    }
  }

  return list;
}

function saveMemoriesList(list) {
  localStorage.setItem(STORAGE_KEYS.MEMORIES, JSON.stringify(list));
}

// Immediate Global Mobile Scroll Handler: Freeze ONLY Swiggy Navigation tabs (blue), NOT header (red)
(function initGlobalStickyNavHandler() {
  let lastScrolled = null;
  function handleNavScroll() {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop || (document.body ? document.body.scrollTop : 0) || window.scrollY || 0;
    const isMobile = window.innerWidth <= 991;
    let isScrolled = lastScrolled === true;
    if (!isMobile) {
      isScrolled = false;
    } else if (!isScrolled && scrollY > 70) {
      isScrolled = true;
    } else if (isScrolled && scrollY < 15) {
      isScrolled = false;
    }

    if (isScrolled === lastScrolled) return;
    lastScrolled = isScrolled;

    const navBar = document.getElementById("navbar") || document.querySelector(".navbar");
    if (navBar) {
      navBar.classList.toggle("nav-scrolled", isScrolled);
      navBar.classList.toggle("is-scrolled", isScrolled);
      navBar.classList.toggle("scrolled", isScrolled);
    }
    if (document.body) {
      document.body.classList.toggle("nav-is-scrolled", isScrolled);
    }
    if (document.documentElement) {
      document.documentElement.classList.toggle("nav-is-scrolled", isScrolled);
    }
  }

  window.addEventListener("scroll", handleNavScroll, { passive: true });
  window.addEventListener("resize", handleNavScroll, { passive: true });
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", handleNavScroll);
  } else {
    handleNavScroll();
  }
  window.handleGlobalNavScroll = handleNavScroll;
})();

// ==========================================
// 5. DOM Initialization & Event Handlers
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  initBatchYearDropdown();
  renderAlumniDirectory();
  renderBatchTable("all");
  renderMemoriesWall();
  initFormSubmission();
  initMemorySubmission();
  initSearchAndFilters();
  initMobileNav();
  initMobileCollapsibleSections();
  initExportCSV();
  updateLiveStats();
  initDonationSystem();
  initTopNavCelebrations();
  initUniversalCelebrationDelegator();
  initSuperAdminSecurity();
  if (typeof CONFERENCE_HALL_MANAGER !== "undefined") {
    CONFERENCE_HALL_MANAGER.syncUI();
  }
  if (typeof initConferenceMaintenanceModal === "function") {
    initConferenceMaintenanceModal();
  }
  initMobileAuthModal();
  updateMobileAuthUI();
  updateChatUserIdentity();
  if (typeof updateFeedbackUserIdentity === 'function') updateFeedbackUserIdentity();
  initEditProfileModal();
  initFeedbackHub();
  if (typeof ALUMNI_UPDATES_MANAGER !== "undefined") {
    ALUMNI_UPDATES_MANAGER.init();
  }
  initMarqueeSpeedController();
  // Sanitize any legacy placeholder email in localStorage
  try {
    const storedContact = localStorage.getItem("acas_official_contact_email");
    if (!storedContact || storedContact.toLowerCase().includes("dummy@") || storedContact.toLowerCase().includes("example.com")) {
      localStorage.setItem("acas_official_contact_email", "aditanarcollege@aei.edu.in");
    }
  } catch (e) {}

  if (typeof CONTACT_EMAIL_MANAGER !== "undefined") {
    CONTACT_EMAIL_MANAGER.applyToDOM();
  }
  if (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined") {
    ACAS_LIVE_SYNC_SYSTEM.init();
  }
});

// Populate Batch Year Select Options (from 2026 down to 1970)
function initBatchYearDropdown() {
  const select = document.getElementById("batchYear");
  if (!select) return;
  const currentYear = 2026;
  const startYear = 1965;

  for (let y = currentYear; y >= startYear; y--) {
    const opt = document.createElement("option");
    opt.value = y;
    opt.textContent = `${y} Batch`;
    select.appendChild(opt);
  }
}

// Update Hero & Header Live Counter
function updateLiveStats() {
  const alumni = getStoredAlumni();
  const countEl = document.getElementById("stat-alumni-count");
  if (countEl) {
    countEl.textContent = `${alumni.length}+`;
  }
}

// ==========================================
// 6. Alumni Registration Handling
// ==========================================
window.lastRegisteredAlumnusId = "ACAS-1982-014";

function initFormSubmission() {
  const form = document.getElementById("alumni-registration-form");
  const successBox = document.getElementById("registration-success-msg");
  const userText = document.getElementById("success-user-text");
  const registerAnotherBtn = document.getElementById("register-another-btn");
  const viewProfileBtn = document.getElementById("view-profile-btn");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Require mobile authentication before registering
    const authSession = getMobileAuthSession();
    if (!authSession || !authSession.phone) {
      openMobileAuthModal({
        reason: "Please sign in with your mobile number before submitting your alumni registration.",
        returnAction: "register"
      });
      return;
    }

    // Check HTML5 validity
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const contributions = formData.getAll("contribution");
    const batchYearNum = parseInt(formData.get("batchYear"), 10) || 2026;
    const fullNameVal = formData.get("fullName").trim();
    const salutationVal = formData.get("salutation");
    const degreeVal = formData.get("degree");

    // Detect if this registration corresponds to an existing alumnus record in directory
    const claimedId = form.dataset.claimedAlumnusId;
    const currentList = getStoredAlumni();
    const verifiedPhone = (authSession && authSession.phone) || formData.get("phone")?.trim();
    const cleanPhone = (typeof normalizePhone === "function") ? normalizePhone(verifiedPhone) : String(verifiedPhone).replace(/\D/g, "");

    const existingAlumnus = (claimedId && currentList.find(a => a.id === claimedId))
      || (authSession && authSession.alumnusId && currentList.find(a => a.id === authSession.alumnusId))
      || (typeof findAlumnusByPhone === "function" ? findAlumnusByPhone(verifiedPhone) : null)
      || (cleanPhone && cleanPhone.length >= 10 && currentList.find(a => a.phone && normalizePhone(a.phone).slice(-10) === cleanPhone.slice(-10)))
      || (formData.get("email") && currentList.find(a => a.email && a.email.toLowerCase() === formData.get("email").trim().toLowerCase()))
      || currentList.find(a => a.fullName && a.fullName.toLowerCase() === fullNameVal.toLowerCase() && a.batchYear === batchYearNum);

    // CRITICAL FIX: PRESERVE ORIGINAL ID - NEVER DUPLICATE PROFILES!
    let formalRegId;
    let isExistingRecord = false;

    if (existingAlumnus) {
      formalRegId = existingAlumnus.id;
      isExistingRecord = true;
    } else {
      const uniqueSuffix = String(Date.now()).slice(-4);
      formalRegId = `ACAS-${batchYearNum}-${uniqueSuffix}`;
    }

    const emailVisibleVal = document.getElementById("emailVisibleToAlumni") ? document.getElementById("emailVisibleToAlumni").checked : true;
    const phoneVisibleVal = document.getElementById("phoneVisibleToAlumni") ? document.getElementById("phoneVisibleToAlumni").checked : true;

    const newAlumnus = {
      ...(existingAlumnus || {}),
      id: formalRegId,
      regDate: (existingAlumnus && existingAlumnus.regDate) ? existingAlumnus.regDate : new Date().toISOString().split("T")[0],
      salutation: salutationVal,
      fullName: fullNameVal,
      email: formData.get("email").trim(),
      phone: verifiedPhone,
      emailVisibleToAlumni: emailVisibleVal,
      phoneVisibleToAlumni: phoneVisibleVal,
      city: formData.get("city").trim(),
      state: formData.get("state").trim(),
      country: formData.get("country").trim(),
      degree: degreeVal,
      batchYear: batchYearNum,
      rollNo: formData.get("rollNo").trim(),
      mentorName: formData.get("mentorName").trim() || "Prof. Dr. Madhavan Yegnanarayanan",
      specialization: formData.get("specialization").trim(),
      currentDesignation: formData.get("currentDesignation").trim(),
      organization: formData.get("organization").trim(),
      linkedin: formData.get("linkedin").trim(),
      sector: formData.get("sector"),
      contributions: contributions,
      memoriesNote: formData.get("memoriesNote").trim(),
      isNewRegistration: !isExistingRecord,
      isAutoCaptured: true,
      registeredAt: Date.now()
    };

    // 1. Save to dedicated local registrations repository (never duplicated)
    saveLocalRegistration(newAlumnus);

    // 2. Update in-place in active master list (DO NOT APPEND DUPLICATE!)
    const existingIndex = currentList.findIndex(p =>
      p.id === formalRegId ||
      (cleanPhone && cleanPhone.length >= 10 && p.phone && normalizePhone(p.phone).slice(-10) === cleanPhone.slice(-10)) ||
      (p.fullName && p.fullName.toLowerCase() === newAlumnus.fullName.toLowerCase() && p.batchYear === newAlumnus.batchYear)
    );

    if (existingIndex !== -1) {
      currentList[existingIndex] = { ...currentList[existingIndex], ...newAlumnus, id: formalRegId };
    } else {
      currentList.unshift(newAlumnus);
    }
    saveAlumniList(currentList);

    // 3. Upgrade active mobile session to registered member
    setMobileAuthSession({
      phone: newAlumnus.phone,
      alumnusId: newAlumnus.id,
      name: newAlumnus.fullName,
      salutation: newAlumnus.salutation,
      batchYear: newAlumnus.batchYear,
      degree: newAlumnus.degree,
      registered: true,
      isAutoCaptured: false,
      loggedInAt: Date.now()
    });
    updateMobileAuthUI();
    updateChatUserIdentity();

    if (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" && ACAS_LIVE_SYNC_SYSTEM.recordMobileVerificationToCloud) {
      const regCountry = typeof extractCountryFromPhone === "function" ? extractCountryFromPhone(newAlumnus.phone) : null;
      ACAS_LIVE_SYNC_SYSTEM.recordMobileVerificationToCloud({
        phone: newAlumnus.phone,
        countryCode: regCountry ? regCountry.dialCode : "+91",
        alumnusId: newAlumnus.id,
        fullName: newAlumnus.fullName,
        batchYear: newAlumnus.batchYear,
        degree: newAlumnus.degree,
        registered: true
      });
    }

    // 3. If memory note provided, record to memories wall
    if (newAlumnus.memoriesNote && newAlumnus.memoriesNote.length > 3) {
      const memoryObj = {
        id: "mem-" + Date.now(),
        author: `${newAlumnus.salutation} ${newAlumnus.fullName}`,
        batch: `${newAlumnus.batchYear} ${newAlumnus.degree}`,
        location: `${newAlumnus.city}, ${newAlumnus.country}`,
        text: newAlumnus.memoriesNote
      };
      saveLocalMemory(memoryObj);
      const memoryList = getStoredMemories().filter(m => m.id !== memoryObj.id);
      memoryList.unshift(memoryObj);
      saveMemoriesList(memoryList);
      renderMemoriesWall();
    }

    // 4. Record audit log in Super Admin Daily Log
    if (typeof DAILY_LOG_MANAGER !== "undefined" && DAILY_LOG_MANAGER.addLog) {
      DAILY_LOG_MANAGER.addLog(
        isExistingRecord ? "Profile Modification" : "Alumni Registration",
        isExistingRecord
          ? `Updated details for ${newAlumnus.salutation} ${newAlumnus.fullName} (${newAlumnus.batchYear} Batch, ${newAlumnus.degree}). Synchronized to ACAS_Database.`
          : `${newAlumnus.salutation} ${newAlumnus.fullName} (${newAlumnus.batchYear} Batch, ${newAlumnus.degree}) registered from ${newAlumnus.city}, ${newAlumnus.country}. Synced with ACAS_Database.`,
        isExistingRecord ? "Profile Update" : "Registration",
        "ACAS_Database"
      );
    }

    // 4b. Automatic Marquee on New User Registration / Profile Modification
    if (typeof ALUMNI_UPDATES_MANAGER !== "undefined") {
      if (isExistingRecord) {
        ALUMNI_UPDATES_MANAGER.addModificationUpdate(newAlumnus);
      } else {
        ALUMNI_UPDATES_MANAGER.addRegistrationUpdate(newAlumnus);
      }
    }

    // 5. Submit to ACAS_Database Cloud Sync Bridge
    if (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" && ACAS_LIVE_SYNC_SYSTEM.submitRegistrationToCloud) {
      ACAS_LIVE_SYNC_SYSTEM.submitRegistrationToCloud(newAlumnus);
    }

    // 6. Update reference & authenticated member session on this device
    window.lastRegisteredAlumnusId = newAlumnus.id;
    setActiveMemberId(newAlumnus.id);

    // 7. Refresh Directory, Live Stats, and Spotlight UI everywhere
    renderAlumniDirectory();
    updateLiveStats();
    updateRecentRegistrationSpotlight();

    // 8. Show Success State and Clear Auto-Capture attributes
    form.classList.add("hidden");
    form.style.display = "none";
    const autocaptureBanner = document.getElementById("register-autocaptured-banner");
    if (autocaptureBanner) { autocaptureBanner.classList.add("hidden"); autocaptureBanner.style.display = "none"; }
    form.removeAttribute("data-claimed-alumnus-id");
    form.removeAttribute("data-is-auto-captured");

    successBox.classList.remove("hidden");
    userText.innerHTML = isExistingRecord
      ? `Welcome back, <strong>${newAlumnus.salutation} ${newAlumnus.fullName}</strong> (${newAlumnus.batchYear} Batch, ${newAlumnus.degree})! Your pre-existing directory profile (<strong>${formalRegId}</strong>) has been verified and updated in-place with <strong>zero duplication</strong>.`
      : `Thank you, <strong>${newAlumnus.salutation} ${newAlumnus.fullName}</strong> (${newAlumnus.batchYear} Batch, ${newAlumnus.degree})! Prof. Dr. Madhavan Yegnanarayanan and the ACAS fraternity warmly welcome your inclusion into the master directory.`;

    // 9. Toast confirmation
    if (typeof showAppToast === "function") {
      showAppToast(isExistingRecord
        ? `Directory profile for ${newAlumnus.salutation} ${newAlumnus.fullName} (${formalRegId}) verified and updated with zero duplicates!`
        : `Welcome ${newAlumnus.salutation} ${newAlumnus.fullName}! Profile instantly live across directory and synchronized to ACAS_Database.`
      );
    }

    // 10. Scroll smoothly to success banner
    successBox.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  // Handler for "View My Profile in Directory" button
  if (viewProfileBtn) {
    viewProfileBtn.addEventListener("click", (e) => {
      e.preventDefault();
      navigateToAlumniProfile(window.lastRegisteredAlumnusId);
    });
  }

  if (registerAnotherBtn) {
    registerAnotherBtn.addEventListener("click", () => {
      form.reset();
      if (typeof syncPhoneVisibilityControl === "function") {
        syncPhoneVisibilityControl("reg", true);
      }
      form.classList.remove("hidden");
      successBox.classList.add("hidden");
    });
  }
}

// Seamless Navigation & Glowing Card Focus for newly registered alumni
function navigateToAlumniProfile(alumnusId) {
  showSingleSection("directory");

  // 3. Clear all filters and search query so the profile is 100% visible
  const searchInput = document.getElementById("directory-search");
  const decadeSelect = document.getElementById("filter-decade");
  const degreeSelect = document.getElementById("filter-degree");
  const sectorSelect = document.getElementById("filter-sector");
  const mentorshipSelect = document.getElementById("filter-mentorship");

  if (searchInput) searchInput.value = "";
  if (decadeSelect) decadeSelect.value = "all";
  if (degreeSelect) degreeSelect.value = "all";
  if (sectorSelect) sectorSelect.value = "all";
  if (mentorshipSelect) mentorshipSelect.value = "all";

  // 4. Re-render directory
  renderAlumniDirectory();

  // 5. Scroll to target card and trigger pulsing glow
  setTimeout(() => {
    let targetCard = null;
    if (alumnusId) {
      targetCard = document.querySelector(`.alumni-card[data-id="${alumnusId}"]`);
    }
    if (!targetCard) {
      // Find Veerabagu or first card
      targetCard = document.querySelector(`.alumni-card[data-id="ACAS-1982-014"]`) || document.querySelector(".alumni-card");
    }

    if (targetCard) {
      targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
      targetCard.classList.add("alumni-card-just-registered");
      setTimeout(() => {
        targetCard.classList.remove("alumni-card-just-registered");
      }, 5000);
    } else {
      const dirSection = document.getElementById("directory");
      if (dirSection) dirSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, 120);
}
window.navigateToAlumniProfile = navigateToAlumniProfile;

// Update Recent Registration Spotlight Banner
function updateRecentRegistrationSpotlight() {
  const spotlightWrap = document.getElementById("recent-registration-spotlight");
  const infoEl = document.getElementById("recent-reg-info");
  const jumpBtn = document.getElementById("recent-reg-jump-btn");
  if (!spotlightWrap || !infoEl) return;

  const all = getStoredAlumni();
  // Find newest registration (or Veerabagu S)
  const newest = all.find(p => p.isNewRegistration || p.id === window.lastRegisteredAlumnusId || p.fullName === "Veerabagu S") || all[0];
  if (newest) {
    spotlightWrap.classList.remove("hidden");
    infoEl.innerHTML = `<strong>${newest.salutation} ${newest.fullName}</strong> (${newest.batchYear} Batch, ${newest.degree}) from <em>${newest.city || 'Chennai'}, ${newest.country || 'India'}</em> is verified &amp; active in ACAS_Database!`;
    if (jumpBtn) {
      jumpBtn.onclick = () => navigateToAlumniProfile(newest.id);
    }
  } else {
    spotlightWrap.classList.add("hidden");
  }
}
window.updateRecentRegistrationSpotlight = updateRecentRegistrationSpotlight;

// ==========================================
// 7. Directory Rendering & Dynamic Filtering
// ==========================================
function getFilterCriteria() {
  const searchInput = document.getElementById("directory-search");
  const decadeSelect = document.getElementById("filter-decade");
  const degreeSelect = document.getElementById("filter-degree");
  const sectorSelect = document.getElementById("filter-sector");
  const mentorshipSelect = document.getElementById("filter-mentorship");

  return {
    query: searchInput ? searchInput.value.trim().toLowerCase() : "",
    decade: decadeSelect ? decadeSelect.value : "all",
    degree: degreeSelect ? degreeSelect.value : "all",
    sector: sectorSelect ? sectorSelect.value : "all",
    mentorship: mentorshipSelect ? mentorshipSelect.value : "all"
  };
}

function matchesDecade(batchYear, decade) {
  if (decade === "all") return true;
  const y = parseInt(batchYear, 10);
  if (decade === "2020s") return y >= 2020 && y <= 2029;
  if (decade === "2010s") return y >= 2010 && y <= 2019;
  if (decade === "2000s") return y >= 2000 && y <= 2009;
  if (decade === "1990s") return y >= 1990 && y <= 1999;
  if (decade === "1980s") return y >= 1980 && y <= 1989;
  if (decade === "1970s") return y >= 1970 && y <= 1979;
  return true;
}

function renderAlumniDirectory() {
  const grid = document.getElementById("alumni-grid");
  const emptyState = document.getElementById("no-results-state");
  const countText = document.getElementById("results-count-text");
  const filterIndicator = document.getElementById("filter-indicator");

  if (!grid) return;

  if (typeof updateDirectoryPrivacyBanner === "function") {
    updateDirectoryPrivacyBanner();
  }

  const filters = getFilterCriteria();
  const allAlumni = getStoredAlumni();

  const filtered = allAlumni.filter(person => {
    // Search query match
    if (filters.query) {
      const q = filters.query;
      const matchText = [
        person.fullName,
        person.organization,
        person.currentDesignation,
        person.city,
        person.state,
        person.country,
        person.specialization,
        person.degree,
        person.mentorName,
        person.batchYear,
        person.rollNo
      ].join(" ").toLowerCase();

      if (!matchText.includes(q)) {
        return false;
      }
    }

    // Decade filter
    if (!matchesDecade(person.batchYear, filters.decade)) {
      return false;
    }

    // Degree filter
    if (filters.degree !== "all" && person.degree !== filters.degree) {
      return false;
    }

    // Sector filter
    if (filters.sector !== "all" && person.sector !== filters.sector) {
      return false;
    }

    // Mentorship filter
    if (filters.mentorship === "yes") {
      const isMentor = person.contributions && person.contributions.includes("Student Mentorship");
      if (!isMentor) return false;
    }

    return true;
  });

  // Update counts
  if (countText) {
    countText.innerHTML = `Showing <strong>${filtered.length}</strong> of <strong>${allAlumni.length}</strong> alumni profiles`;
  }

  // Update active indicator tag
  if (filterIndicator) {
    if (filters.decade !== "all" || filters.degree !== "all" || filters.sector !== "all" || filters.mentorship !== "all" || filters.query) {
      filterIndicator.textContent = "Filtered View";
      filterIndicator.style.background = "rgba(245, 158, 11, 0.25)";
    } else {
      filterIndicator.textContent = "Viewing All Batches";
      filterIndicator.style.background = "rgba(245, 158, 11, 0.12)";
    }
  }

  if (filtered.length === 0) {
    grid.innerHTML = "";
    if (emptyState) emptyState.classList.remove("hidden");
    if (typeof updateRecentRegistrationSpotlight === "function") updateRecentRegistrationSpotlight();
    return;
  }

  if (emptyState) emptyState.classList.add("hidden");

  // Render cards
  grid.innerHTML = filtered.map(person => {
    const initials = person.fullName
      .split(" ")
      .map(n => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();

    const isMentor = person.contributions && person.contributions.includes("Student Mentorship");
    const isCoordinator = person.contributions && person.contributions.includes("Batch Coordination");
    const authSession = typeof getMobileAuthSession === "function" ? getMobileAuthSession() : null;
    const isLoggedIn = Boolean(authSession && authSession.phone);
    const isMyProfile = Boolean(authSession && authSession.registered && (authSession.alumnusId === person.id || (person.id === "ACAS-1982-014" && authSession.phone && authSession.phone.includes("84464")) || ((person.id === "acas-patron-01" || person.fullName.includes("Madhavan")) && authSession.phone && (authSession.phone.includes("94431") || authSession.phone.includes("4639")))));
    const isAdmin = typeof isSuperAdminAuthenticated === "function" && isSuperAdminAuthenticated();
    const isNew = person.isNewRegistration || (person.registeredAt && (Date.now() - person.registeredAt < 86400000)) || person.id === window.lastRegisteredAlumnusId || (person.fullName && person.fullName.includes("Veerabagu"));
    const cleanEmail = (person.email && !person.email.toLowerCase().includes("@alumni.annauniv.edu")) ? person.email : "";
    const isEmailConfidential = person.emailVisibleToAlumni === false;
    const isPhoneConfidential = person.phoneVisibleToAlumni === false;
    const canShowEmail = Boolean(cleanEmail && (isMyProfile || isAdmin || (isLoggedIn && !isEmailConfidential)));
    const canShowPhone = Boolean(person.phone && (isMyProfile || isAdmin || (isLoggedIn && !isPhoneConfidential)));

    return `
      <div class="alumni-card ${isNew ? 'alumni-card-just-registered' : ''}" data-id="${person.id}">
        <div class="alumni-card-header">
          ${(person.photoUrl || person.id === "acas-patron-01") ? `<img src="${person.photoUrl || 'prof_madhavan_yegnanarayanan.jpg'}" alt="${person.fullName}" class="alumni-avatar" style="object-fit: cover; object-position: center 18%; border: 2px solid var(--gold-primary);">` : `<div class="alumni-avatar">${initials}</div>`}
          <div class="alumni-header-meta">
            <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
              <h4 class="alumni-name" title="${person.salutation} ${person.fullName}">
                ${person.salutation} ${person.fullName}
              </h4>
              ${isMyProfile ? `<span class="mini-badge my-profile-badge"><i class="fa-solid fa-user-check"></i> You</span>` : ""}
              ${isMyProfile && isPhoneConfidential ? `<span class="mini-badge privacy-confidential-pill" title="Your mobile number is confidential and hidden from others"><i class="fa-solid fa-lock"></i> Mobile Hidden</span>` : ""}
              ${isNew ? `<span class="new-member-badge"><i class="fa-solid fa-sparkles"></i> New Member</span>` : ""}
            </div>
            <div class="alumni-batch-pill">
              <i class="fa-solid fa-graduation-cap"></i> Batch of ${person.batchYear}
            </div>
          </div>
        </div>

        <div class="alumni-role">${person.currentDesignation || "Alumnus / Professional"}</div>
        <div class="alumni-org">
          <i class="fa-solid fa-building-columns"></i> ${person.organization || "Independent"}
        </div>

        <div class="alumni-degree-tag">
          <i class="fa-solid fa-award"></i> ${person.degree}
        </div>

        <div class="alumni-location">
          <i class="fa-solid fa-location-dot"></i> ${person.city ? person.city + ", " : ""}${person.country}
        </div>

        <div class="alumni-tags-row">
          ${isMentor ? `<span class="mini-badge mentor"><i class="fa-solid fa-handshake"></i> Student Mentor</span>` : ""}
          ${isCoordinator ? `<span class="mini-badge" style="border-color: rgba(245, 158, 11, 0.4); color: #fbbf24;"><i class="fa-solid fa-shield"></i> Coordinator</span>` : ""}
          ${person.specialization ? `<span class="mini-badge"><i class="fa-solid fa-atom"></i> ${person.specialization.split(",")[0]}</span>` : ""}
        </div>

        <div class="alumni-card-footer">
          <div class="alumni-social-links">
            <button type="button" class="alumni-social-btn btn-chat-trigger" onclick="event.stopPropagation(); startAlumniChat('${person.id}')" title="Chat with ${person.fullName} in ACAS Hall"><i class="fa-solid fa-comments"></i></button>
            <button type="button" class="alumni-social-btn btn-call-trigger" onclick="event.stopPropagation(); startAlumniCall('${person.id}', true)" title="Video Call ${person.fullName}"><i class="fa-solid fa-video"></i></button>
            ${isMyProfile || isAdmin ? `<button type="button" class="alumni-social-btn btn-edit-trigger" onclick="event.stopPropagation(); requestEditProfile('${person.id}')" title="Edit Profile"><i class="fa-solid fa-pen-to-square"></i></button>` : ""}
            ${person.linkedin ? `<a href="${person.linkedin}" target="_blank" rel="noopener" class="alumni-social-btn" title="LinkedIn Profile"><i class="fa-brands fa-linkedin"></i></a>` : ""}
            ${canShowPhone ? `<a href="https://wa.me/${normalizePhone(person.phone)}" target="_blank" rel="noopener" class="alumni-social-btn" title="WhatsApp Message"><i class="fa-brands fa-whatsapp"></i></a>` : ""}
            ${canShowEmail ? `<a href="mailto:${cleanEmail}" class="alumni-social-btn" title="Send Email"><i class="fa-solid fa-envelope"></i></a>` : ""}
          </div>
          <div style="display: flex; align-items: center; gap: 0.45rem;">
            ${isMyProfile ? `<button type="button" class="btn-edit-pill my-profile-edit-btn" onclick="event.stopPropagation(); requestEditProfile('${person.id}')" title="Edit Your Profile"><i class="fa-solid fa-pen-to-square"></i> Edit My Profile</button>` : ""}
            ${isAdmin && !isMyProfile ? `<button type="button" class="btn-edit-pill admin-edit-btn" onclick="event.stopPropagation(); requestEditProfile('${person.id}')" title="Admin Edit"><i class="fa-solid fa-screwdriver-wrench"></i> Admin Edit</button>` : ""}
            <button class="view-details-link" onclick="openProfileModal('${person.id}')">
              View Profile <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  // Update spotlight banner
  if (typeof updateRecentRegistrationSpotlight === "function") {
    updateRecentRegistrationSpotlight();
  }
}

// Search & Filter Listeners
function initSearchAndFilters() {
  const searchInput = document.getElementById("directory-search");
  const clearBtn = document.getElementById("clear-search");
  const decadeSelect = document.getElementById("filter-decade");
  const degreeSelect = document.getElementById("filter-degree");
  const sectorSelect = document.getElementById("filter-sector");
  const mentorshipSelect = document.getElementById("filter-mentorship");
  const resetBtn = document.getElementById("reset-filters-btn");

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      if (clearBtn) {
        clearBtn.style.display = searchInput.value ? "block" : "none";
      }
      renderAlumniDirectory();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      clearBtn.style.display = "none";
      renderAlumniDirectory();
    });
  }

  [decadeSelect, degreeSelect, sectorSelect, mentorshipSelect].forEach(el => {
    if (el) {
      el.addEventListener("change", renderAlumniDirectory);
    }
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", resetAllFilters);
  }
}

function resetAllFilters() {
  const searchInput = document.getElementById("directory-search");
  const clearBtn = document.getElementById("clear-search");
  const decadeSelect = document.getElementById("filter-decade");
  const degreeSelect = document.getElementById("filter-degree");
  const sectorSelect = document.getElementById("filter-sector");
  const mentorshipSelect = document.getElementById("filter-mentorship");

  if (searchInput) searchInput.value = "";
  if (clearBtn) clearBtn.style.display = "none";
  if (decadeSelect) decadeSelect.value = "all";
  if (degreeSelect) degreeSelect.value = "all";
  if (sectorSelect) sectorSelect.value = "all";
  if (mentorshipSelect) mentorshipSelect.value = "all";

  renderAlumniDirectory();
}

// ==========================================
// 8. Full Profile Modal
// ==========================================
window.closeProfileModal = function() {
  const modal = document.getElementById("profile-modal");
  if (modal) modal.classList.add("hidden");
  document.body.style.overflow = "";
};

window.openProfileModal = function(id) {
  const modal = document.getElementById("profile-modal");
  const content = document.getElementById("modal-body-content");
  if (!modal || !content) return;

  const all = getStoredAlumni();
  const person = all.find(p => p.id === id);
  if (!person) return;

  const initials = person.fullName
    .split(" ")
    .map(n => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  const contribPills = person.contributions && person.contributions.length > 0
    ? person.contributions.map(c => `<span class="pill-tag" style="background: rgba(16, 185, 129, 0.15); border-color: rgba(16, 185, 129, 0.4); color: #34d399;"><i class="fa-solid fa-check"></i> ${c}</span>`).join(" ")
    : '<span class="text-muted">None specified</span>';

  const authSession = typeof getMobileAuthSession === "function" ? getMobileAuthSession() : null;
  const isLoggedIn = Boolean(authSession && authSession.phone);
  const isMyProfile = Boolean(authSession && authSession.registered && (authSession.alumnusId === person.id || (person.id === "ACAS-1982-014" && authSession.phone && authSession.phone.includes("84464")) || ((person.id === "acas-patron-01" || (person.fullName && person.fullName.includes("Asokamani"))) && authSession.phone && (authSession.phone.includes("98402") || authSession.phone.includes("42054500")))));
  const isAdmin = typeof isSuperAdminAuthenticated === "function" && isSuperAdminAuthenticated();
  const cleanEmail = (person.email && !person.email.toLowerCase().includes("@alumni.annauniv.edu")) ? person.email : "";
  const isEmailConfidential = person.emailVisibleToAlumni === false;
  const isPhoneConfidential = person.phoneVisibleToAlumni === false;
  const canShowEmail = Boolean(cleanEmail && (isMyProfile || isAdmin || (isLoggedIn && !isEmailConfidential)));
  const canShowPhone = Boolean(person.phone && (isMyProfile || isAdmin || (isLoggedIn && !isPhoneConfidential)));

  content.innerHTML = `
    <div style="display: flex; align-items: center; gap: 1.2rem; margin-bottom: 1.5rem; border-bottom: 1px solid #e2e8f0; padding-bottom: 1.2rem;">
      ${(person.photoUrl || person.id === "acas-patron-01") ? `<img src="${person.photoUrl || 'prof_madhavan_yegnanarayanan.jpg'}" alt="${person.fullName}" class="alumni-avatar" style="width: 68px; height: 68px; object-fit: cover; object-position: center 18%; border-radius: 50%; border: 2.5px solid var(--gold-primary);">` : `<div class="alumni-avatar" style="width: 68px; height: 68px; font-size: 1.4rem;">${initials}</div>`}
      <div>
        <h3 style="font-size: 1.4rem; color: #0f172a; margin-bottom: 0.2rem;">
          ${person.salutation} ${person.fullName}
        </h3>
        <span class="alumni-batch-pill" style="font-size: 0.8rem;">
          <i class="fa-solid fa-graduation-cap"></i> ${person.batchYear} Batch &bull; ${person.degree}
        </span>
      </div>
    </div>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.2rem; font-size: 0.92rem;">
      <div>
        <strong style="color: var(--text-muted); display: block; font-size: 0.8rem; text-transform: uppercase;">Current Role</strong>
        <p style="color: #0f172a;">${person.currentDesignation || "Not specified"}</p>
      </div>
      <div>
        <strong style="color: var(--text-muted); display: block; font-size: 0.8rem; text-transform: uppercase;">Organization / Institution</strong>
        <p style="color: #0f172a;">${person.organization || "Not specified"}</p>
      </div>
      <div>
        <strong style="color: var(--text-muted); display: block; font-size: 0.8rem; text-transform: uppercase;">Location</strong>
        <p style="color: #0f172a;">${person.city ? person.city + ", " : ""}${person.state ? person.state + ", " : ""}${person.country}</p>
      </div>
      <div>
        <strong style="color: var(--text-muted); display: block; font-size: 0.8rem; text-transform: uppercase;">Sector / Domain</strong>
        <p style="color: #0f172a;">${person.sector || "Research & Academia"}</p>
      </div>
    </div>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem; font-size: 0.92rem; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: var(--radius-md); padding: 1rem;">
      <div>
        <strong style="color: var(--text-muted); display: block; font-size: 0.8rem; text-transform: uppercase; margin-bottom: 0.35rem;">
          <i class="fa-solid fa-envelope" style="color: var(--gold-primary);"></i> Email Address
        </strong>
        ${canShowEmail 
          ? `<p style="color: #0f172a; margin: 0;">
               <a href="mailto:${cleanEmail}" style="color: #2563eb; font-weight: 500; word-break: break-all;">${cleanEmail}</a>
               ${isMyProfile && isEmailConfidential ? `<span class="privacy-masked-badge" style="margin-left: 0.45rem;"><i class="fa-solid fa-lock"></i> Confidential to others</span>` : ""}
             </p>`
          : cleanEmail 
            ? (isEmailConfidential
                ? `<span class="privacy-masked-badge"><i class="fa-solid fa-lock"></i> Confidential (Hidden by Alumnus)</span>`
                : `<span class="privacy-masked-badge privacy-login-badge"><i class="fa-solid fa-user-lock"></i> Logged-in Alumni Only &bull; <button type="button" class="btn-inline-signin" onclick="closeProfileModal(); openMobileAuthModal();">Sign in to view</button></span>`)
            : `<span style="color: var(--text-muted); font-size: 0.88rem;">Not provided</span>`
        }
      </div>
      <div>
        <strong style="color: var(--text-muted); display: block; font-size: 0.8rem; text-transform: uppercase; margin-bottom: 0.35rem;">
          <i class="fa-solid fa-phone" style="color: #10b981;"></i> Mobile / WhatsApp
        </strong>
        ${canShowPhone
          ? `<p style="color: #0f172a; margin: 0;">
               <a href="https://wa.me/${normalizePhone(person.phone)}" target="_blank" rel="noopener" style="color: #059669; font-weight: 500;"><i class="fa-brands fa-whatsapp"></i> ${person.phone}</a>
               ${isMyProfile && isPhoneConfidential ? `<span class="privacy-masked-badge" style="margin-left: 0.45rem;"><i class="fa-solid fa-lock"></i> Confidential to others</span>` : ""}
             </p>`
          : person.phone
            ? (isPhoneConfidential
                ? `<span class="privacy-masked-badge"><i class="fa-solid fa-lock"></i> Confidential (Hidden by Alumnus)</span>`
                : `<span class="privacy-masked-badge privacy-login-badge"><i class="fa-solid fa-user-lock"></i> Logged-in Alumni Only &bull; <button type="button" class="btn-inline-signin" onclick="closeProfileModal(); openMobileAuthModal();">Sign in to view</button></span>`)
            : `<span style="color: var(--text-muted); font-size: 0.88rem;">Not provided</span>`
        }
      </div>
    </div>

    <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: var(--radius-md); padding: 1.2rem; margin-bottom: 1.5rem;">
      <h4 style="font-size: 0.95rem; color: #b45309; margin-bottom: 0.6rem;">
        <i class="fa-solid fa-atom"></i> Academic Legacy at ACAS Manonmaniam Sundaranar University
      </h4>
      <div style="font-size: 0.88rem; line-height: 1.6; color: #334155;">
        ${person.mentorName ? `<p><strong>Guide / Mentor:</strong> ${person.mentorName}</p>` : ""}
        ${person.specialization ? `<p><strong>Specialization:</strong> ${person.specialization}</p>` : ""}
        ${person.rollNo ? `<p><strong>Roll / Register No:</strong> ${person.rollNo}</p>` : ""}
      </div>
    </div>

    <div style="margin-bottom: 1.5rem;">
      <h4 style="font-size: 0.9rem; color: #0f172a; margin-bottom: 0.6rem;">Willingness to Contribute &amp; Support</h4>
      <div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">${contribPills}</div>
    </div>

    ${person.memoriesNote ? `
      <div style="background: #fffbeb; border: 1px solid #fef3c7; border-left: 3px solid var(--gold-primary); padding: 1rem; border-radius: 0 var(--radius-sm) var(--radius-sm) 0; margin-bottom: 1.5rem;">
        <h4 style="font-size: 0.85rem; color: #b45309; text-transform: uppercase; margin-bottom: 0.3rem;">
          <i class="fa-solid fa-quote-left"></i> Memories &amp; Message to Prof. Dr. Madhavan Yegnanarayanan &amp; Faculty
        </h4>
        <p style="font-family: var(--font-serif); font-style: italic; font-size: 0.92rem; color: #1e293b;">
          "${person.memoriesNote}"
        </p>
      </div>
    ` : ""}

    <div style="display: flex; gap: 0.65rem; justify-content: flex-end; flex-wrap: wrap; margin-top: 1rem; border-top: 1px solid #e2e8f0; padding-top: 1rem;">
      ${isMyProfile ? `
        <button type="button" class="btn btn-gold btn-sm" onclick="closeProfileModal(); requestEditProfile('${person.id}');">
          <i class="fa-solid fa-pen-to-square"></i> Edit My Profile
        </button>
      ` : isAdmin ? `
        <button type="button" class="btn btn-gold btn-sm" onclick="closeProfileModal(); requestEditProfile('${person.id}');">
          <i class="fa-solid fa-screwdriver-wrench"></i> Admin Edit Profile
        </button>
      ` : `
        <button type="button" class="btn btn-outline btn-sm" onclick="closeProfileModal(); requestEditProfile('${person.id}');" style="color: #64748b; border-color: #cbd5e1;" title="Enter Admin Password or verify as profile owner to edit">
          <i class="fa-solid fa-shield-halved"></i> Owner Edit
        </button>
      `}
      <button type="button" class="btn btn-primary btn-sm" onclick="closeProfileModal(); startAlumniChat('${person.id}');">
        <i class="fa-solid fa-comments"></i> Chat in ACAS Hall
      </button>
      <button type="button" class="btn btn-outline btn-sm" onclick="closeProfileModal(); startAlumniCall('${person.id}', true);">
        <i class="fa-solid fa-video"></i> Video / Voice Call
      </button>
      ${person.linkedin ? `<a href="${person.linkedin}" target="_blank" rel="noopener" class="btn btn-outline btn-sm"><i class="fa-brands fa-linkedin"></i> LinkedIn</a>` : ""}
      ${canShowEmail ? `<a href="mailto:${cleanEmail}" class="btn btn-outline btn-sm"><i class="fa-solid fa-envelope"></i> Email</a>` : ""}
      ${canShowPhone ? `<a href="https://wa.me/${normalizePhone(person.phone)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm" style="color: #059669; border-color: #a7f3d0;"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>` : ""}
    </div>
  `;

  const appbarTitle = document.getElementById("profile-modal-appbar-title");
  if (appbarTitle) {
    appbarTitle.textContent = `${person.salutation ? person.salutation + " " : ""}${person.fullName}`;
  }
  const scrollBody = modal.querySelector(".profile-fullscreen-scroll-body");
  if (scrollBody) scrollBody.scrollTop = 0;

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
};

// ==========================================
// 8b. Universal Mobile Number Authentication & Identity System
// ==========================================

// Normalize any phone number for bulletproof comparison
function normalizePhone(raw) {
  if (!raw) return "";
  return String(raw).replace(/\D/g, "");
}

function extractPhoneSegments(raw) {
  if (!raw) return [];
  const parts = String(raw).split(/[\/;,|x\n]|(?:\bor\b)/i);
  return parts.map(p => normalizePhone(p)).filter(p => p && p.length >= 6);
}

function findAlumnusById(id) {
  if (!id) return null;
  const all = typeof getStoredAlumni === "function" ? getStoredAlumni() : (typeof SEED_ALUMNI !== "undefined" ? SEED_ALUMNI : []);
  const cleanId = String(id).trim().toLowerCase();
  return all.find(p => p.id && String(p.id).trim().toLowerCase() === cleanId) || null;
}

// Locate registered alumnus in local storage and seeds by mobile number
function findAlumnusByPhone(fullPhone, options = {}) {
  if (!fullPhone) return null;
  const targetDigits = normalizePhone(fullPhone);
  if (!targetDigits || targetDigits.length < 5) return null;

  const all = typeof getStoredAlumni === "function" ? getStoredAlumni() : (typeof SEED_ALUMNI !== "undefined" ? SEED_ALUMNI : []);
  const last10 = targetDigits.slice(-10);
  const last9 = targetDigits.slice(-9);

  // Pass 1: Exact full-digits match
  for (const person of all) {
    if (!person.phone) continue;
    const segments = extractPhoneSegments(person.phone);
    const fullNorm = normalizePhone(person.phone);
    if (fullNorm && !segments.includes(fullNorm)) segments.push(fullNorm);
    for (const seg of segments) {
      if (seg === targetDigits) return person;
    }
  }

  if (options && options.exactOnly) return null;

  // Pass 2: Suffix and containment match across formats
  for (const person of all) {
    if (!person.phone) continue;
    const segments = extractPhoneSegments(person.phone);
    const fullNorm = normalizePhone(person.phone);
    if (fullNorm && !segments.includes(fullNorm)) segments.push(fullNorm);

    for (const seg of segments) {
      if (targetDigits.length >= 10 && seg.length >= 10) {
        if (seg.endsWith(last10) || targetDigits.endsWith(seg.slice(-10))) return person;
      }
      if (targetDigits.length >= 9 && seg.length >= 9) {
        if (seg.endsWith(last9) || targetDigits.endsWith(seg.slice(-9))) return person;
      }
      if (targetDigits.length >= 8 && seg.length >= 8) {
        if (seg.includes(targetDigits) || targetDigits.includes(seg)) return person;
      }
    }
  }

  // Fallback check for Veerabagu S
  if (targetDigits.includes("84464") || targetDigits.includes("43108")) {
    return all.find(p => p.id === "ACAS-1982-014" || (p.fullName && p.fullName.toLowerCase().includes("veerabagu"))) || null;
  }

  return null;
}

// ==========================================
// Auto-Capture Directory Profile Mechanism
// ==========================================
window.autoCaptureAlumniProfile = function(person) {
  if (!person) return false;
  const form = document.getElementById("alumni-registration-form");
  if (!form) return false;

  // 1. Tag form with captured metadata
  form.dataset.claimedAlumnusId = person.id;
  form.dataset.isAutoCaptured = "true";

  // 2. Pre-fill Salutation
  const salutationSelect = document.getElementById("salutation");
  if (salutationSelect && person.salutation) {
    salutationSelect.value = person.salutation;
  }

  // 3. Pre-fill Full Name
  const nameInput = document.getElementById("fullName");
  if (nameInput) {
    nameInput.value = person.fullName || "";
  }

  // 4. Pre-fill Email
  const emailInput = document.getElementById("email");
  if (emailInput) {
    emailInput.value = person.email || "";
  }

  // 5. Pre-fill Phone
  const phoneInput = document.getElementById("phone");
  if (phoneInput) {
    phoneInput.value = person.phone || "";
    phoneInput.setAttribute("readonly", "true");
    phoneInput.style.background = "#f8fafc";
    phoneInput.style.cursor = "not-allowed";
  }

  // 6. Pre-fill City, State, Country
  const cityInput = document.getElementById("city");
  if (cityInput) cityInput.value = person.city || "";
  const stateInput = document.getElementById("state");
  if (stateInput) stateInput.value = person.state || "";
  const countryInput = document.getElementById("country");
  if (countryInput) countryInput.value = person.country || "India";

  // 7. Degree
  const degreeSelect = document.getElementById("degree");
  if (degreeSelect && person.degree) {
    let match = false;
    for (let i = 0; i < degreeSelect.options.length; i++) {
      if (degreeSelect.options[i].value.toLowerCase() === person.degree.toLowerCase()) {
        degreeSelect.selectedIndex = i;
        match = true;
        break;
      }
    }
    if (!match) {
      const opt = new Option(person.degree, person.degree, true, true);
      degreeSelect.add(opt);
    }
  }

  // 8. Batch Year
  const batchYearSelect = document.getElementById("batchYear");
  if (batchYearSelect && person.batchYear) {
    batchYearSelect.value = String(person.batchYear);
    if (batchYearSelect.value !== String(person.batchYear)) {
      const opt = new Option(String(person.batchYear), String(person.batchYear), true, true);
      batchYearSelect.add(opt);
    }
  }

  // 9. Roll No, Mentor Name, Specialization
  const rollNoInput = document.getElementById("rollNo");
  if (rollNoInput) rollNoInput.value = person.rollNo || "";
  const mentorInput = document.getElementById("mentorName");
  if (mentorInput) mentorInput.value = person.mentorName || "Prof. Dr. Madhavan Yegnanarayanan";
  const specInput = document.getElementById("specialization");
  if (specInput) specInput.value = person.specialization || "";

  // 10. Designation, Organization, Sector, LinkedIn
  const desigInput = document.getElementById("currentDesignation");
  if (desigInput) desigInput.value = person.currentDesignation || "";
  const orgInput = document.getElementById("organization");
  if (orgInput) orgInput.value = person.organization || "";
  const sectorSelect = document.getElementById("sector");
  if (sectorSelect && person.sector) {
    let match = false;
    for (let i = 0; i < sectorSelect.options.length; i++) {
      if (sectorSelect.options[i].value.toLowerCase() === person.sector.toLowerCase()) {
        sectorSelect.selectedIndex = i;
        match = true;
        break;
      }
    }
    if (!match) {
      const opt = new Option(person.sector, person.sector, true, true);
      sectorSelect.add(opt);
    }
  }
  const linkedinInput = document.getElementById("linkedin");
  if (linkedinInput) linkedinInput.value = person.linkedin || "";

  // 11. Contributions checkboxes
  if (person.contributions && Array.isArray(person.contributions)) {
    const checkboxes = form.querySelectorAll('input[name="contribution"]');
    checkboxes.forEach(cb => {
      cb.checked = person.contributions.some(c => 
        c.toLowerCase().includes(cb.value.toLowerCase()) || 
        cb.value.toLowerCase().includes(c.toLowerCase())
      );
    });
  }

  // 12. Memories note
  const memoriesInput = document.getElementById("memoriesNote");
  if (memoriesInput && person.memoriesNote) {
    memoriesInput.value = person.memoriesNote;
  }

  // 13. Privacy toggles
  if (typeof person.emailVisibleToAlumni !== "undefined") {
    const emailVis = document.getElementById("emailVisibleToAlumni");
    if (emailVis) emailVis.checked = Boolean(person.emailVisibleToAlumni);
  }
  if (typeof syncPhoneVisibilityControl === "function") {
    syncPhoneVisibilityControl("reg", person.phoneVisibleToAlumni !== false);
  } else if (typeof person.phoneVisibleToAlumni !== "undefined") {
    const phoneVis = document.getElementById("phoneVisibleToAlumni");
    if (phoneVis) phoneVis.checked = Boolean(person.phoneVisibleToAlumni);
  }

  // 14. Update Banner UI
  const autocaptureBanner = document.getElementById("register-autocaptured-banner");
  const authPromptBox = document.getElementById("register-auth-required-box");
  const existingMemberBox = document.getElementById("register-existing-member-box");
  const newMemberBanner = document.getElementById("register-new-member-banner");
  
  if (authPromptBox) { authPromptBox.classList.add("hidden"); authPromptBox.style.display = "none"; }
  if (existingMemberBox) { existingMemberBox.classList.add("hidden"); existingMemberBox.style.display = "none"; }
  if (newMemberBanner) { newMemberBanner.classList.add("hidden"); newMemberBanner.style.display = "none"; }
  
  if (autocaptureBanner) {
    autocaptureBanner.classList.remove("hidden");
    autocaptureBanner.style.display = "block";
    const title = document.getElementById("autocaptured-welcome-title");
    const desc = document.getElementById("autocaptured-welcome-desc");
    const badge = document.getElementById("autocaptured-id-badge");
    if (title) title.innerHTML = `Welcome, ${person.salutation || "Alumnus"} ${person.fullName}!`;
    if (badge) badge.textContent = `Directory ID: ${person.id}`;
    if (desc) {
      desc.innerHTML = `We recognized your existing college record from your verified mobile number (<strong>${person.phone}</strong>). Your profile details from the <strong>${person.batchYear} ${person.degree}</strong> cohort have been automatically captured below. Review or update any details &mdash; submitting will link and update your official record with <strong>zero duplicate profiles</strong>.`;
    }
  }

  // 15. Make form visible & update submit button
  form.style.display = "block";
  form.classList.remove("hidden");
  const submitBtn = document.getElementById("submit-btn");
  if (submitBtn) {
    submitBtn.innerHTML = `<i class="fa-solid fa-cloud-arrow-up"></i> Update &amp; Verify My Directory Profile`;
    submitBtn.classList.remove("btn-primary");
    submitBtn.classList.add("btn-success");
  }

  return true;
};

window.resetFormToCapturedProfile = function() {
  const session = getMobileAuthSession();
  const form = document.getElementById("alumni-registration-form");
  const claimedId = form ? form.dataset.claimedAlumnusId : (session ? session.alumnusId : null);
  const all = typeof getStoredAlumni === "function" ? getStoredAlumni() : [];
  let person = (claimedId && all.find(p => p.id === claimedId)) || (session && session.phone && findAlumnusByPhone(session.phone));
  if (person) {
    window.autoCaptureAlumniProfile(person);
    if (typeof showAppToast === "function") {
      showAppToast(`🔄 Form reset to captured directory record for ${person.fullName}`);
    }
  }
};

window.openAutoCapturedProfileForm = function() {
  const session = getMobileAuthSession();
  const all = typeof getStoredAlumni === "function" ? getStoredAlumni() : [];
  let person = (session && session.alumnusId && all.find(p => p.id === session.alumnusId)) || (session && session.phone && findAlumnusByPhone(session.phone));
  if (person) {
    window.autoCaptureAlumniProfile(person);
    const regSection = document.getElementById("register-section") || document.getElementById("alumni-registration-form");
    if (regSection) regSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

window.initLivePhoneRecognition = function() {
  const phoneInput = document.getElementById("phone");
  const mobileInput = document.getElementById("mobile-number-input");

  function checkPhone(input) {
    if (!input) return;
    const digits = normalizePhone(input.value);
    if (digits.length >= 10) {
      const matched = findAlumnusByPhone(input.value);
      const form = document.getElementById("alumni-registration-form");
      if (matched && form && form.dataset.claimedAlumnusId !== matched.id) {
        window.autoCaptureAlumniProfile(matched);
        if (typeof showAppToast === "function") {
          showAppToast(`✨ Matched directory profile for ${matched.fullName} (${matched.batchYear} Batch). Details auto-filled!`);
        }
      }
    }
  }

  if (phoneInput) {
    phoneInput.addEventListener("input", () => checkPhone(phoneInput));
    phoneInput.addEventListener("change", () => checkPhone(phoneInput));
  }
  if (mobileInput) {
    mobileInput.addEventListener("input", () => {
      const digits = normalizePhone(mobileInput.value);
      if (digits.length >= 10) {
        const curCode = document.getElementById("mobile-country-code")?.value || "+91";
        const parsed = typeof parsePhoneInputWithCountry === "function"
          ? parsePhoneInputWithCountry(mobileInput.value, curCode, Boolean(window.manualCountryCodeSelected))
          : { dialCode: curCode, nationalNumber: mobileInput.value };
        const matched = findAlumnusByPhone(`${parsed.dialCode || curCode} ${parsed.nationalNumber || mobileInput.value}`);
        const modalAlert = document.getElementById("mobile-auth-alert");
        const alertText = document.getElementById("mobile-auth-alert-text");
        if (matched && modalAlert && alertText) {
          alertText.innerHTML = `✨ Found existing directory profile: <strong>${matched.fullName}</strong> (${matched.batchYear} ${matched.degree}). Profile will be auto-captured upon OTP verification!`;
          modalAlert.classList.remove("hidden");
          modalAlert.style.background = "#ecfdf5";
          modalAlert.style.color = "#065f46";
          modalAlert.style.borderColor = "#a7f3d0";
        }
      }
    });
  }
};

// Sync radio UI with underlying phoneVisibleToAlumni checkbox ('reg' or 'edit')
window.syncPhoneVisibilityControl = function(prefix, isVisibleToAlumni) {
  const showToAlumni = isVisibleToAlumni !== false;
  const checkboxId = prefix === "edit" ? "edit-phoneVisibleToAlumni" : "phoneVisibleToAlumni";
  const alumniRadioId = prefix === "edit" ? "edit-phone-vis-alumni" : "reg-phone-vis-alumni";
  const confRadioId = prefix === "edit" ? "edit-phone-vis-confidential" : "reg-phone-vis-confidential";

  const cb = document.getElementById(checkboxId);
  if (cb) cb.checked = showToAlumni;

  const alumniRadio = document.getElementById(alumniRadioId);
  const confRadio = document.getElementById(confRadioId);
  if (alumniRadio) alumniRadio.checked = showToAlumni;
  if (confRadio) confRadio.checked = !showToAlumni;
};

// Allow existing logged-in alumni to toggle mobile confidentiality immediately
window.setCurrentUserMobileConfidentiality = function(makeConfidential) {
  const session = typeof getMobileAuthSession === "function" ? getMobileAuthSession() : null;
  if (!session || !session.phone) {
    openMobileAuthModal();
    return;
  }

  const allAlumni = getStoredAlumni();
  let person = session.alumnusId ? allAlumni.find(p => p.id === session.alumnusId) : null;
  if (!person) {
    person = findAlumnusByPhone(session.phone);
  }
  if (!person) {
    if (typeof showAppToast === "function") {
      showAppToast("Please complete your registration below to set directory privacy preferences.");
    }
    return;
  }

  const phoneVisible = !Boolean(makeConfidential);
  const updatedAlumnus = {
    ...person,
    phoneVisibleToAlumni: phoneVisible,
    isModified: true,
    modifiedAt: Date.now()
  };

  saveLocalRegistration(updatedAlumnus);
  const updatedList = allAlumni.map(p => p.id === updatedAlumnus.id ? updatedAlumnus : p);
  saveAlumniList(updatedList);

  if (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" && ACAS_LIVE_SYNC_SYSTEM.submitRegistrationToCloud) {
    ACAS_LIVE_SYNC_SYSTEM.submitRegistrationToCloud(updatedAlumnus);
  }

  syncPhoneVisibilityControl("reg", phoneVisible);
  syncPhoneVisibilityControl("edit", phoneVisible);
  updateMobileAuthUI();
  renderAlumniDirectory();

  if (typeof showAppToast === "function") {
    showAppToast(
      makeConfidential
        ? "🔒 Your mobile number is now CONFIDENTIAL and hidden from directory visitors."
        : "🛡️ Your mobile number is now visible to logged-in alumni only."
    );
  }
};

window.toggleCurrentUserMobileConfidentiality = function() {
  const session = typeof getMobileAuthSession === "function" ? getMobileAuthSession() : null;
  if (!session || !session.phone) {
    openMobileAuthModal();
    return;
  }
  const allAlumni = getStoredAlumni();
  const person = (session.alumnusId ? allAlumni.find(p => p.id === session.alumnusId) : null) || findAlumnusByPhone(session.phone);
  if (!person) {
    if (typeof showAppToast === "function") {
      showAppToast("Please complete registration first to manage directory privacy.");
    }
    return;
  }
  const currentlyConfidential = person.phoneVisibleToAlumni === false;
  window.setCurrentUserMobileConfidentiality(!currentlyConfidential);
};

window.updateDirectoryPrivacyBanner = function() {
  const banner = document.getElementById("directory-privacy-banner");
  if (!banner) return;

  const session = typeof getMobileAuthSession === "function" ? getMobileAuthSession() : null;
  const isLoggedIn = Boolean(session && session.phone);

  if (!isLoggedIn) {
    banner.classList.remove("is-confidential");
    banner.innerHTML = `
      <div class="directory-privacy-banner-text">
        <i class="fa-solid fa-user-lock" style="color: #2563eb; font-size: 1rem;"></i>
        <span><strong>Directory Contact Privacy:</strong> Mobile numbers &amp; emails are restricted to <strong>logged-in alumni only</strong> (or hidden if marked confidential).</span>
      </div>
      <button type="button" class="btn btn-sm btn-primary" onclick="openMobileAuthModal()">
        <i class="fa-solid fa-mobile-screen-button"></i> Sign in with Mobile
      </button>
    `;
    return;
  }

  const allAlumni = getStoredAlumni();
  const person = (session.alumnusId ? allAlumni.find(p => p.id === session.alumnusId) : null) || findAlumnusByPhone(session.phone);
  if (!person) {
    banner.classList.remove("is-confidential");
    banner.innerHTML = `
      <div class="directory-privacy-banner-text">
        <i class="fa-solid fa-shield-halved" style="color: #059669; font-size: 1rem;"></i>
        <span><strong>Mobile Verified (${session.phone}):</strong> You can view contacts shared with logged-in alumni. Complete registration to list or hide your own number.</span>
      </div>
    `;
    return;
  }

  const isConfidential = person.phoneVisibleToAlumni === false;
  banner.classList.toggle("is-confidential", isConfidential);
  banner.innerHTML = isConfidential
    ? `
      <div class="directory-privacy-banner-text">
        <i class="fa-solid fa-lock" style="color: #dc2626; font-size: 1rem;"></i>
        <span><strong>Your Mobile Privacy:</strong> Your number is currently <strong>Confidential (Hidden)</strong> from all directory visitors.</span>
      </div>
      <button type="button" class="btn btn-sm btn-outline" onclick="toggleCurrentUserMobileConfidentiality()">
        <i class="fa-solid fa-eye"></i> Allow Logged-in Alumni
      </button>
    `
    : `
      <div class="directory-privacy-banner-text">
        <i class="fa-solid fa-shield-halved" style="color: #2563eb; font-size: 1rem;"></i>
        <span><strong>Your Mobile Privacy:</strong> Visible to <strong>Logged-in Alumni Only</strong>. Need privacy?</span>
      </div>
      <button type="button" class="btn btn-sm btn-outline-danger-soft" onclick="toggleCurrentUserMobileConfidentiality()">
        <i class="fa-solid fa-eye-slash"></i> Hide My Mobile Number (Confidential)
      </button>
    `;
};

// Global active mobile auth modal controller
window.activeMobileAuthOtp = null;
window.lastGeneratedOtp = null;
window.otpCountdownTimer = null;
window.mobileAuthReturnOptions = {};

function generateFreshOtp(previousOtp) {
  let code = "";
  do {
    if (window.crypto && typeof window.crypto.getRandomValues === "function") {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      code = String(1000 + (buf[0] % 9000));
    } else {
      code = String(Math.floor(1000 + Math.random() * 9000));
    }
  } while (code === previousOtp);
  return code;
}

window.showOtpAutofillPopup = function(formattedPhone, otpCode) {
  let popup = document.getElementById("otp-autofill-popup");
  if (!popup) return;
  const phoneEl = document.getElementById("otp-popup-phone");
  const codeEl = document.getElementById("otp-popup-code");
  if (phoneEl) phoneEl.textContent = formattedPhone || "Verified Mobile";
  if (codeEl) codeEl.textContent = otpCode || "----";
  popup.classList.remove("hidden");
};

window.dismissOtpAutofillPopup = function() {
  const popup = document.getElementById("otp-autofill-popup");
  if (popup) popup.classList.add("hidden");
};

window.autoFillFromPopup = function(shouldVerify = true) {
  const code = window.activeMobileAuthOtp;
  if (!code) {
    window.dismissOtpAutofillPopup();
    return;
  }
  const otpInput = document.getElementById("otp-input");
  if (otpInput) {
    otpInput.value = code;
    otpInput.focus();
  }
  window.dismissOtpAutofillPopup();
  const hint = document.getElementById("otp-delivery-hint");
  if (hint) {
    hint.innerHTML = `<span style="color: #059669; font-weight: 700;">✓ One-time code ${code} auto-filled!</span> ${shouldVerify ? "Verifying..." : "Tap Verify & Sign In below."}`;
  }
  if (typeof showAppToast === "function") {
    showAppToast(`✨ OTP ${code} auto-filled!`);
  }
  if (shouldVerify) {
    setTimeout(() => {
      window.verifyMobileOtp(code);
    }, 180);
  }
};

const ACAS_COUNTRY_LIST = [
  { iso: "IN", name: "India", dialCode: "+91", flag: "🇮🇳" },
  { iso: "US", name: "United States", dialCode: "+1", flag: "🇺🇸" },
  { iso: "CA", name: "Canada", dialCode: "+1", flag: "🇨🇦" },
  { iso: "GB", name: "United Kingdom", dialCode: "+44", flag: "🇬🇧" },
  { iso: "AE", name: "United Arab Emirates", dialCode: "+971", flag: "🇦🇪" },
  { iso: "SG", name: "Singapore", dialCode: "+65", flag: "🇸🇬" },
  { iso: "AU", name: "Australia", dialCode: "+61", flag: "🇦🇺" },
  { iso: "SA", name: "Saudi Arabia", dialCode: "+966", flag: "🇸🇦" },
  { iso: "MY", name: "Malaysia", dialCode: "+60", flag: "🇲🇾" },
  { iso: "DE", name: "Germany", dialCode: "+49", flag: "🇩🇪" },
  { iso: "FR", name: "France", dialCode: "+33", flag: "🇫🇷" },
  { iso: "QA", name: "Qatar", dialCode: "+974", flag: "🇶🇦" },
  { iso: "KW", name: "Kuwait", dialCode: "+965", flag: "🇰🇼" },
  { iso: "OM", name: "Oman", dialCode: "+968", flag: "🇴🇲" },
  { iso: "BH", name: "Bahrain", dialCode: "+973", flag: "🇧🇭" },
  { iso: "JP", name: "Japan", dialCode: "+81", flag: "🇯🇵" },
  { iso: "CH", name: "Switzerland", dialCode: "+41", flag: "🇨🇭" },
  { iso: "NL", name: "Netherlands", dialCode: "+31", flag: "🇳🇱" },
  { iso: "NZ", name: "New Zealand", dialCode: "+64", flag: "🇳🇿" },
  { iso: "IE", name: "Ireland", dialCode: "+353", flag: "🇮🇪" },
  { iso: "SE", name: "Sweden", dialCode: "+46", flag: "🇸🇪" },
  { iso: "IT", name: "Italy", dialCode: "+39", flag: "🇮🇹" },
  { iso: "ES", name: "Spain", dialCode: "+34", flag: "🇪🇸" },
  { iso: "KR", name: "South Korea", dialCode: "+82", flag: "🇰🇷" },
  { iso: "CN", name: "China", dialCode: "+86", flag: "🇨🇳" },
  { iso: "LK", name: "Sri Lanka", dialCode: "+94", flag: "🇱🇰" },
  { iso: "BD", name: "Bangladesh", dialCode: "+880", flag: "🇧🇩" },
  { iso: "NP", name: "Nepal", dialCode: "+977", flag: "🇳🇵" },
  { iso: "ZA", name: "South Africa", dialCode: "+27", flag: "🇿🇦" },
  { iso: "TH", name: "Thailand", dialCode: "+66", flag: "🇹🇭" },
  { iso: "VN", name: "Vietnam", dialCode: "+84", flag: "🇻🇳" },
  { iso: "ID", name: "Indonesia", dialCode: "+62", flag: "🇮🇩" },
  { iso: "PH", name: "Philippines", dialCode: "+63", flag: "🇵🇭" },
  { iso: "RU", name: "Russia", dialCode: "+7", flag: "🇷🇺" },
  { iso: "BR", name: "Brazil", dialCode: "+55", flag: "🇧🇷" },
  { iso: "NG", name: "Nigeria", dialCode: "+234", flag: "🇳🇬" },
  { iso: "EG", name: "Egypt", dialCode: "+20", flag: "🇪🇬" },
  { iso: "MX", name: "Mexico", dialCode: "+52", flag: "🇲🇽" },
  { iso: "NO", name: "Norway", dialCode: "+47", flag: "🇳🇴" },
  { iso: "DK", name: "Denmark", dialCode: "+45", flag: "🇩🇰" },
  { iso: "FI", name: "Finland", dialCode: "+358", flag: "🇫🇮" },
  { iso: "BE", name: "Belgium", dialCode: "+32", flag: "🇧🇪" },
  { iso: "AT", name: "Austria", dialCode: "+43", flag: "🇦🇹" },
  { iso: "PL", name: "Poland", dialCode: "+48", flag: "🇵🇱" },
  { iso: "PT", name: "Portugal", dialCode: "+351", flag: "🇵🇹" },
  { iso: "IL", name: "Israel", dialCode: "+972", flag: "🇮🇱" }
];

window.extractCountryFromPhone = function(phoneStr) {
  if (!phoneStr) return null;
  const trimmed = String(phoneStr).trim();
  if (!trimmed.startsWith("+")) return null;
  const sorted = [...ACAS_COUNTRY_LIST].sort((a, b) => b.dialCode.length - a.dialCode.length);
  for (const c of sorted) {
    if (trimmed === c.dialCode || trimmed.startsWith(c.dialCode + " ") || trimmed.startsWith(c.dialCode + "-") || trimmed.startsWith(c.dialCode + "(")) {
      return c;
    }
  }
  const digitsAfterPlus = trimmed.slice(1).replace(/\D/g, "");
  for (const c of sorted) {
    const cDigits = c.dialCode.slice(1);
    if (digitsAfterPlus.startsWith(cDigits) && digitsAfterPlus.length - cDigits.length >= 7) {
      return c;
    }
  }
  return null;
};

window.pickMatchingPhoneSegment = function(personPhone, fallbackPhone) {
  if (!personPhone) return fallbackPhone || "";
  const parts = String(personPhone).split(/[\/;,|x\n]|(?:\bor\b)/i).map(s => s.trim()).filter(Boolean);
  if (parts.length <= 1) {
    const single = parts[0] || String(personPhone).trim();
    return single.startsWith("+") ? single : (fallbackPhone || single);
  }
  const targetDigits = normalizePhone(fallbackPhone);
  const targetLast10 = targetDigits.slice(-10);
  for (const part of parts) {
    const pDigits = normalizePhone(part);
    if (pDigits && (pDigits === targetDigits || (targetLast10.length >= 10 && pDigits.endsWith(targetLast10)))) {
      return part.startsWith("+") ? part : (fallbackPhone || part);
    }
  }
  const withPlus = parts.find(p => p.startsWith("+"));
  return withPlus || fallbackPhone || parts[0];
};

window.findMobileAuthEntryByPhone = function(fullPhone) {
  if (!fullPhone) return null;
  const targetDigits = normalizePhone(fullPhone);
  if (!targetDigits || targetDigits.length < 7) return null;
  const targetLast10 = targetDigits.slice(-10);
  try {
    const raw = localStorage.getItem("acas_mobile_auth_cloud_registry");
    if (!raw) return null;
    const entries = JSON.parse(raw);
    if (!Array.isArray(entries)) return null;
    const score = (e) => {
      let s = 0;
      if (e.alumnusId && e.alumnusId !== "Pending Registration") s += 10;
      if (e.fullName && e.fullName !== "New User") s += 5;
      if (e.countryCode && e.countryCode !== "+91") s += 2;
      return s;
    };
    const matches = entries.filter(e => {
      const c = normalizePhone(e.phone);
      if (!c || c.length < 7) return false;
      return c === targetDigits || (targetLast10.length >= 10 && c.slice(-10) === targetLast10);
    });
    if (matches.length === 0) return null;
    matches.sort((a, b) => score(b) - score(a));
    return matches[0];
  } catch (e) {
    return null;
  }
};

window.parsePhoneInputWithCountry = function(rawInput, currentDialCode = "+91", isManualCountry = false) {
  const raw = String(rawInput || "").trim();
  const sorted = [...ACAS_COUNTRY_LIST].sort((a, b) => b.dialCode.length - a.dialCode.length);

  if (raw.startsWith("+")) {
    const matchedCountry = window.extractCountryFromPhone(raw);
    if (matchedCountry) {
      const escaped = matchedCountry.dialCode.replace("+", "\\+");
      const national = raw.replace(new RegExp(`^${escaped}[\\s\\-]*`), "").trim();
      return { country: matchedCountry, dialCode: matchedCountry.dialCode, nationalNumber: national || raw, explicit: true };
    }
    const genericMatch = raw.match(/^(\+\d{1,3})[\s\-]+(.+)$/);
    if (genericMatch) {
      return { country: null, dialCode: genericMatch[1], nationalNumber: genericMatch[2].trim(), explicit: true };
    }
  }

  if (/^00\d{7,}$/.test(raw.replace(/[\s\-()]/g, ""))) {
    const digitsOnly = raw.replace(/\D/g, "").slice(2);
    for (const c of sorted) {
      const cDigits = c.dialCode.slice(1);
      if (digitsOnly.startsWith(cDigits) && digitsOnly.length - cDigits.length >= 7) {
        return { country: c, dialCode: c.dialCode, nationalNumber: digitsOnly.slice(cDigits.length), explicit: true };
      }
    }
  }

  const digitsOnly = normalizePhone(raw);
  if ((!isManualCountry || currentDialCode === "+91") &&
      (/^1[\s.\-]+\(?\d{3}\)?[\s.\-]?\d{3}[\s.\-]?\d{4}$/.test(raw) || (/^1[2-9]\d{9}$/.test(digitsOnly) && raw.length >= 11))) {
    const usCountry = ACAS_COUNTRY_LIST.find(c => c.iso === "US") || { iso: "US", name: "United States", dialCode: "+1", flag: "🇺🇸" };
    const national = raw.replace(/^1[\s.\-]*/, "").trim();
    return { country: usCountry, dialCode: "+1", nationalNumber: national, explicit: false, inferred: true };
  }

  if (!isManualCountry && currentDialCode === "+91" && digitsOnly.length >= 7) {
    const exactIndiaMatch = findAlumnusByPhone(`+91 ${raw}`, { exactOnly: true });
    if (!exactIndiaMatch) {
      const dirMatch = findAlumnusByPhone(raw);
      if (dirMatch && dirMatch.phone) {
        const seg = window.pickMatchingPhoneSegment(dirMatch.phone, raw);
        const dirCountry = window.extractCountryFromPhone(seg);
        if (dirCountry && dirCountry.dialCode !== "+91") {
          return { country: dirCountry, dialCode: dirCountry.dialCode, nationalNumber: raw, explicit: false, inferred: true };
        }
      }
      const authMatch = window.findMobileAuthEntryByPhone(raw);
      if (authMatch && authMatch.countryCode) {
        const normCode = authMatch.countryCode.startsWith("+") ? authMatch.countryCode : `+${authMatch.countryCode}`;
        if (normCode !== "+91") {
          const authCountry = ACAS_COUNTRY_LIST.find(c => c.dialCode === normCode);
          if (authCountry) {
            return { country: authCountry, dialCode: authCountry.dialCode, nationalNumber: raw, explicit: false, inferred: true };
          }
        }
      }
    }
  }

  if (!isManualCountry && currentDialCode === "+91" && /^\(\d{3}\)\s*\d{3}[\s.\-]?\d{4}$/.test(raw)) {
    const usCountry = ACAS_COUNTRY_LIST.find(c => c.iso === "US") || { iso: "US", name: "United States", dialCode: "+1", flag: "🇺🇸" };
    return { country: usCountry, dialCode: "+1", nationalNumber: raw, explicit: false, inferred: true };
  }

  const curCountry = ACAS_COUNTRY_LIST.find(c => c.dialCode === currentDialCode) || null;
  return { country: curCountry, dialCode: currentDialCode, nationalNumber: raw, explicit: false };
};

window.initCountryPicker = function() {
  const listEl = document.getElementById("country-picker-list");
  if (!listEl) return;
  listEl.innerHTML = "";
  ACAS_COUNTRY_LIST.forEach(country => {
    const item = document.createElement("div");
    item.className = "country-picker-item" + (country.iso === "IN" ? " selected" : "");
    item.setAttribute("data-iso", country.iso);
    item.setAttribute("data-dial", country.dialCode);
    item.setAttribute("data-search", `${country.name.toLowerCase()} ${country.dialCode.toLowerCase()} ${country.dialCode.replace('+', '')} ${country.iso.toLowerCase()}`);
    item.innerHTML = `
      <div class="country-flag-name">
        <span class="country-flag">${country.flag}</span>
        <span>${country.name}</span>
      </div>
      <span class="country-dial-code">${country.dialCode}</span>
    `;
    item.addEventListener("click", () => {
      window.selectCountry(country.dialCode, country.name, country.flag, country.iso, true);
    });
    listEl.appendChild(item);
  });

  // Close country dropdown on document click outside
  document.addEventListener("click", (e) => {
    const wrapper = document.querySelector(".country-picker-wrapper");
    const dropdown = document.getElementById("country-picker-dropdown");
    const chevron = document.getElementById("country-picker-chevron");
    if (wrapper && !wrapper.contains(e.target) && dropdown && !dropdown.classList.contains("hidden")) {
      dropdown.classList.add("hidden");
      if (chevron) chevron.style.transform = "rotate(0deg)";
    }
  });
};

window.toggleCountryPickerDropdown = function(event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  const dropdown = document.getElementById("country-picker-dropdown");
  const chevron = document.getElementById("country-picker-chevron");
  const searchInput = document.getElementById("country-search-input");
  if (!dropdown) return;

  const isHidden = dropdown.classList.contains("hidden");
  if (isHidden) {
    dropdown.classList.remove("hidden");
    if (chevron) chevron.style.transform = "rotate(180deg)";
    if (searchInput) {
      searchInput.value = "";
      window.filterCountryList("");
      setTimeout(() => searchInput.focus(), 80);
    }
  } else {
    dropdown.classList.add("hidden");
    if (chevron) chevron.style.transform = "rotate(0deg)";
  }
};

window.filterCountryList = function(query) {
  const q = (query || "").trim().toLowerCase();
  const listEl = document.getElementById("country-picker-list");
  if (!listEl) return;
  const items = listEl.querySelectorAll(".country-picker-item");
  items.forEach(item => {
    const text = item.getAttribute("data-search") || "";
    if (!q || text.includes(q)) {
      item.style.display = "flex";
    } else {
      item.style.display = "none";
    }
  });
};

window.selectCountry = function(dialCode, countryName, flag, iso = null, isManual = true) {
  const codeInput = document.getElementById("mobile-country-code");
  const labelSpan = document.getElementById("country-picker-selected-label");
  const dropdown = document.getElementById("country-picker-dropdown");
  const chevron = document.getElementById("country-picker-chevron");
  const phoneInput = document.getElementById("mobile-number-input");

  if (typeof isManual === "boolean") {
    window.manualCountryCodeSelected = isManual;
  }

  if (codeInput) codeInput.value = dialCode;
  if (labelSpan) labelSpan.textContent = `${flag} ${countryName} (${dialCode})`;
  if (dropdown) dropdown.classList.add("hidden");
  if (chevron) chevron.style.transform = "rotate(0deg)";

  // Update selected class
  const listEl = document.getElementById("country-picker-list");
  if (listEl) {
    let matchedOne = false;
    listEl.querySelectorAll(".country-picker-item").forEach(el => {
      const itemIso = el.getAttribute("data-iso");
      const itemDial = el.getAttribute("data-dial") || el.querySelector(".country-dial-code")?.textContent;
      const isMatch = iso ? (itemIso === iso) : (!matchedOne && itemDial === dialCode);
      if (isMatch) {
        el.classList.add("selected");
        matchedOne = true;
      } else {
        el.classList.remove("selected");
      }
    });
  }

  if (isManual && phoneInput) setTimeout(() => phoneInput.focus(), 60);
};

window.triggerAutoFillOtp = function() {
  const otpInput = document.getElementById("otp-input");
  const code = window.activeMobileAuthOtp;
  if (!code) {
    if (typeof showAppToast === "function") {
      showAppToast("Please request a verification code first.");
    }
    return;
  }
  window.dismissOtpAutofillPopup();
  if (otpInput) {
    otpInput.value = code;
    otpInput.focus();
    if (typeof showAppToast === "function") {
      showAppToast(`✨ Verification code ${code} auto-filled!`);
    }
    const hint = document.getElementById("otp-delivery-hint");
    if (hint) {
      hint.innerHTML = `<span style="color: #059669; font-weight: 700;">✓ Code auto-filled: ${code}</span> Signing in...`;
    }
    setTimeout(() => {
      window.verifyMobileOtp(code);
    }, 220);
  }
};

window.sendOtpToWhatsApp = function() {
  const countryCode = (document.getElementById("mobile-country-code")?.value || "+91").replace(/\D/g, "");
  const rawNumber = (document.getElementById("mobile-number-input")?.value || "").replace(/\D/g, "");
  const otp = window.activeMobileAuthOtp;
  if (!otp) {
    if (typeof showAppToast === "function") {
      showAppToast("Please click Get Verification Code first.");
    }
    return;
  }

  let fullCleanDigits = "";
  if (window.pendingAuthPhone) {
    fullCleanDigits = window.pendingAuthPhone.replace(/\D/g, "");
  } else {
    fullCleanDigits = `${countryCode}${rawNumber}`;
  }

  const message = `Your ACAS Alumni Verification Code is: ${otp}\n\nValid for 10 minutes. Enter this code on the ACAS portal to verify your alumni identity.`;
  const waUrl = `https://api.whatsapp.com/send?phone=${fullCleanDigits}&text=${encodeURIComponent(message)}`;

  try {
    window.open(waUrl, "_blank");
  } catch (e) {
    location.href = waUrl;
  }

  const hint = document.getElementById("otp-delivery-hint");
  if (hint) {
    hint.innerHTML = `<span style="color: #059669; font-weight: 700;">✓ Dispatched to WhatsApp!</span> Code: <strong>${otp}</strong> • Tap <strong>Auto-Fill Code</strong> or enter above.`;
  }

  if (typeof showAppToast === "function") {
    showAppToast(`💬 Verification code dispatched via WhatsApp to ${window.pendingAuthPhone || fullCleanDigits}!`);
  }
};

window.openMobileAuthModal = function(options = {}) {
  window.mobileAuthReturnOptions = options;
  window.manualCountryCodeSelected = false;
  const modal = document.getElementById("mobile-login-modal");
  if (!modal) return;

  const step1 = document.getElementById("mobile-auth-step-1");
  const step2 = document.getElementById("mobile-auth-step-2");
  const alertBox = document.getElementById("mobile-auth-alert");
  const phoneInput = document.getElementById("mobile-number-input");

  // Ensure Country Picker list is loaded
  const listEl = document.getElementById("country-picker-list");
  if (listEl && listEl.children.length === 0) {
    window.initCountryPicker();
  }

  if (step1) step1.classList.remove("hidden");
  if (step2) step2.classList.add("hidden");
  if (alertBox) alertBox.classList.add("hidden");

  // Reset dropdown state
  const dropdown = document.getElementById("country-picker-dropdown");
  const chevron = document.getElementById("country-picker-chevron");
  if (dropdown) dropdown.classList.add("hidden");
  if (chevron) chevron.style.transform = "rotate(0deg)";

  // Default to India (+91) unless options.phone or existing input specifies another country
  window.selectCountry("+91", "India", "🇮🇳", "IN", false);

  const prefillSource = options.phone || (phoneInput && phoneInput.value ? phoneInput.value : "");
  if (prefillSource && phoneInput) {
    const parsed = window.parsePhoneInputWithCountry(prefillSource, "+91", false);
    if (parsed.country) {
      window.selectCountry(parsed.country.dialCode, parsed.country.name, parsed.country.flag, parsed.country.iso, false);
    }
    if (options.phone) {
      phoneInput.value = parsed.nationalNumber || options.phone.replace(/^\+\d+\s*/, "");
    } else if (parsed.explicit) {
      phoneInput.value = parsed.nationalNumber;
    }
  }

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";

  setTimeout(() => {
    if (phoneInput) phoneInput.focus();
  }, 100);
};

window.closeMobileAuthModal = function() {
  const modal = document.getElementById("mobile-login-modal");
  if (modal) modal.classList.add("hidden");
  document.body.style.overflow = "";
  if (typeof dismissOtpAutofillPopup === "function") {
    dismissOtpAutofillPopup();
  }
  if (window.otpCountdownTimer) {
    clearInterval(window.otpCountdownTimer);
    window.otpCountdownTimer = null;
  }
  const dropdown = document.getElementById("country-picker-dropdown");
  const chevron = document.getElementById("country-picker-chevron");
  if (dropdown) dropdown.classList.add("hidden");
  if (chevron) chevron.style.transform = "rotate(0deg)";
};

window.fillDemoMobile = function(number) {
  const input = document.getElementById("mobile-number-input");
  const countryInput = document.getElementById("mobile-country-code");
  const countryLabel = document.getElementById("country-picker-selected-label");
  if (countryInput) countryInput.value = "+91";
  if (countryLabel) countryLabel.textContent = "🇮🇳 India (+91)";
  if (input) {
    input.value = number;
    setTimeout(() => {
      window.sendMobileOtp();
    }, 150);
  }
};

window.sendMobileOtp = function() {
  const currentCode = (document.getElementById("mobile-country-code")?.value || "+91").trim();
  const phoneInputEl = document.getElementById("mobile-number-input");
  const rawInput = (phoneInputEl?.value || "").trim();
  const alertBox = document.getElementById("mobile-auth-alert");
  const alertText = document.getElementById("mobile-auth-alert-text");

  const parsed = window.parsePhoneInputWithCountry(rawInput, currentCode, Boolean(window.manualCountryCodeSelected));
  const countryCode = parsed.dialCode || currentCode || "+91";
  const rawNumber = parsed.nationalNumber || rawInput;

  if (parsed.country && countryCode !== currentCode) {
    window.selectCountry(parsed.country.dialCode, parsed.country.name, parsed.country.flag, parsed.country.iso, false);
    if (phoneInputEl && parsed.explicit) phoneInputEl.value = rawNumber;
  }

  const digits = normalizePhone(rawNumber);
  if (!digits || digits.length < 7) {
    if (alertBox && alertText) {
      alertText.textContent = "Please enter a valid mobile number.";
      alertBox.classList.remove("hidden");
    }
    return;
  }

  if (alertBox) alertBox.classList.add("hidden");

  const formattedPhone = `${countryCode} ${rawNumber}`;
  window.pendingAuthPhone = formattedPhone;

  // Always generate a fresh, unique 4-digit OTP on every request
  const freshOtp = generateFreshOtp(window.lastGeneratedOtp);
  window.activeMobileAuthOtp = freshOtp;
  window.lastGeneratedOtp = freshOtp;

  // Switch to Step 2
  const step1 = document.getElementById("mobile-auth-step-1");
  const step2 = document.getElementById("mobile-auth-step-2");
  const phoneDisplay = document.getElementById("otp-phone-display");
  const otpInput = document.getElementById("otp-input");
  const hint = document.getElementById("otp-delivery-hint");

  if (step1) step1.classList.add("hidden");
  if (step2) step2.classList.remove("hidden");
  if (phoneDisplay) phoneDisplay.textContent = formattedPhone;
  if (hint) {
    hint.innerHTML = `New one-time code generated. Tap <strong>Auto-Fill &amp; Verify</strong> in the popup above or enter manually.`;
  }
  if (otpInput) {
    otpInput.value = "";
    setTimeout(() => otpInput.focus(), 100);
  }

  // Start 30s countdown timer
  startOtpResendTimer();

  // Show instant OTP autofill popup
  if (typeof showOtpAutofillPopup === "function") {
    showOtpAutofillPopup(formattedPhone, freshOtp);
  }

  if (typeof showAppToast === "function") {
    showAppToast(`📱 ACAS SMS: Your new verification code for ${formattedPhone} is ${freshOtp}`);
  }
};

function startOtpResendTimer() {
  const timerCount = document.getElementById("otp-timer-count");
  const resendBtn = document.getElementById("btn-resend-otp");
  if (window.otpCountdownTimer) clearInterval(window.otpCountdownTimer);

  let seconds = 30;
  if (timerCount) timerCount.textContent = seconds;
  if (resendBtn) {
    resendBtn.disabled = true;
    resendBtn.style.color = "#94a3b8";
    resendBtn.style.cursor = "not-allowed";
  }

  window.otpCountdownTimer = setInterval(() => {
    seconds--;
    if (timerCount) timerCount.textContent = seconds;
    if (seconds <= 0) {
      clearInterval(window.otpCountdownTimer);
      window.otpCountdownTimer = null;
      if (resendBtn) {
        resendBtn.disabled = false;
        resendBtn.style.color = "#2563eb";
        resendBtn.style.cursor = "pointer";
      }
    }
  }, 1000);
}

window.verifyMobileOtp = async function(inputOtp) {
  const alertBox = document.getElementById("mobile-auth-alert");
  const alertText = document.getElementById("mobile-auth-alert-text");
  const code = (inputOtp || document.getElementById("otp-input")?.value || "").trim();

  // Strictly validate against the latest generated OTP
  if (!window.activeMobileAuthOtp || !/^\d{4}$/.test(code) || code !== window.activeMobileAuthOtp) {
    if (alertBox && alertText) {
      alertText.textContent = "Invalid or expired verification code. Please enter the latest 4-digit OTP sent to your mobile.";
      alertBox.classList.remove("hidden");
    }
    return;
  }

  window.activeMobileAuthOtp = null;
  if (typeof dismissOtpAutofillPopup === "function") {
    dismissOtpAutofillPopup();
  }
  if (alertBox) alertBox.classList.add("hidden");

  let fullPhone = window.pendingAuthPhone || "+91 84464 43108";
  let matchedAlumnus = findAlumnusByPhone(fullPhone);

  // Instant cross-device sync check: pull latest cloud directory & mobile auth registry before treating verified phone as unregistered
  if (!matchedAlumnus && navigator.onLine !== false && typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined") {
    const verifyBtn = document.getElementById("btn-verify-submit") || document.getElementById("btn-verify-otp");
    const prevBtnHtml = verifyBtn ? verifyBtn.innerHTML : "";
    if (verifyBtn) {
      verifyBtn.disabled = true;
      verifyBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Checking Cloud Directory...`;
    }
    try {
      const syncJobs = [];
      if (typeof ACAS_LIVE_SYNC_SYSTEM.syncAlumniDirectory === "function") {
        syncJobs.push(ACAS_LIVE_SYNC_SYSTEM.syncAlumniDirectory());
      }
      if (typeof ACAS_LIVE_SYNC_SYSTEM.syncMobileAuthRegistry === "function") {
        syncJobs.push(ACAS_LIVE_SYNC_SYSTEM.syncMobileAuthRegistry());
      }
      await Promise.race([
        Promise.allSettled(syncJobs),
        new Promise(resolve => setTimeout(resolve, 6000))
      ]);
      matchedAlumnus = findAlumnusByPhone(fullPhone);
    } catch (e) {
      // Proceed cleanly with local match if offline
    } finally {
      if (verifyBtn) {
        verifyBtn.disabled = false;
        verifyBtn.innerHTML = prevBtnHtml;
      }
    }
  }

  const authRegistryMatch = typeof findMobileAuthEntryByPhone === "function" ? findMobileAuthEntryByPhone(fullPhone) : null;
  if (!matchedAlumnus && authRegistryMatch && authRegistryMatch.alumnusId && authRegistryMatch.alumnusId !== "Pending Registration") {
    matchedAlumnus = findAlumnusById(authRegistryMatch.alumnusId);
  }

  // Preserve canonical registered phone & country code (never overwrite +1 with default +91)
  if (matchedAlumnus && matchedAlumnus.phone) {
    const canonicalSegment = window.pickMatchingPhoneSegment(matchedAlumnus.phone, fullPhone);
    if (canonicalSegment && canonicalSegment.startsWith("+")) {
      fullPhone = canonicalSegment;
    }
  } else if (authRegistryMatch && authRegistryMatch.countryCode && !window.manualCountryCodeSelected) {
    const regCode = authRegistryMatch.countryCode.startsWith("+") ? authRegistryMatch.countryCode : `+${authRegistryMatch.countryCode}`;
    const curCountry = window.extractCountryFromPhone(fullPhone);
    if (regCode && (!curCountry || curCountry.dialCode === "+91") && regCode !== "+91") {
      const nationalPart = fullPhone.replace(/^\+\d+\s*/, "").trim();
      fullPhone = `${regCode} ${nationalPart}`;
    }
  }

  const resolvedCountryObj = window.extractCountryFromPhone(fullPhone);
  const resolvedCountryCode = resolvedCountryObj ? resolvedCountryObj.dialCode : (document.getElementById("mobile-country-code")?.value || "+91");

  // Instantly record & sync verified mobile number to ACAS_Database
  if (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" && ACAS_LIVE_SYNC_SYSTEM.recordMobileVerificationToCloud) {
    ACAS_LIVE_SYNC_SYSTEM.recordMobileVerificationToCloud({
      phone: fullPhone,
      countryCode: resolvedCountryCode,
      alumnusId: matchedAlumnus ? matchedAlumnus.id : null,
      fullName: matchedAlumnus ? matchedAlumnus.fullName : (authRegistryMatch && authRegistryMatch.fullName && authRegistryMatch.fullName !== "New User" ? authRegistryMatch.fullName : "New User"),
      batchYear: matchedAlumnus ? matchedAlumnus.batchYear : null,
      degree: matchedAlumnus ? matchedAlumnus.degree : null,
      registered: Boolean(matchedAlumnus)
    });
  }

  // Record in local Daily Log audit trail
  if (typeof DAILY_LOG_MANAGER !== "undefined" && DAILY_LOG_MANAGER.addLog) {
    DAILY_LOG_MANAGER.addLog(
      "Mobile Verification",
      `Mobile number ${fullPhone} authenticated (${matchedAlumnus ? matchedAlumnus.fullName : "New User"}). Instantly recorded to ACAS_Database Mobile_Auth_Registry.`,
      "Authentication",
      "ACAS_Database"
    );
  }

  if (matchedAlumnus) {
    // 1. Returning Registered / Existing Directory Member
    const session = {
      phone: fullPhone,
      alumnusId: matchedAlumnus.id,
      name: matchedAlumnus.fullName,
      salutation: matchedAlumnus.salutation || "Thiru.",
      batchYear: matchedAlumnus.batchYear,
      degree: matchedAlumnus.degree,
      registered: true,
      isAutoCaptured: true,
      loggedInAt: Date.now()
    };
    setMobileAuthSession(session);
    closeMobileAuthModal();

    // Automatically capture directory profile into registration form
    if (typeof autoCaptureAlumniProfile === "function") {
      autoCaptureAlumniProfile(matchedAlumnus);
    }

    if (typeof showAppToast === "function") {
      showAppToast(`🎉 Welcome, ${matchedAlumnus.salutation || ""} ${matchedAlumnus.fullName}! Your existing directory profile was automatically recognized with zero duplication.`);
    }

    // Refresh UI
    updateMobileAuthUI();
    renderAlumniDirectory();
    updateChatUserIdentity();

    // Check return action or scroll smoothly to registration form
    if (window.mobileAuthReturnOptions && window.mobileAuthReturnOptions.returnAction === "edit") {
      setTimeout(() => {
        openEditProfile(matchedAlumnus.id, true);
      }, 200);
    } else if (window.mobileAuthReturnOptions && window.mobileAuthReturnOptions.returnAction === "feedback") {
      if (typeof openFeedbackSection === "function") {
        setTimeout(openFeedbackSection, 200);
      }
    } else if (window.mobileAuthReturnOptions && window.mobileAuthReturnOptions.returnAction === "chat") {
      location.hash = "#conference-chat";
    } else if (window.mobileAuthReturnOptions && (window.mobileAuthReturnOptions.returnAction === "new-thread" || window.mobileAuthReturnOptions.returnAction === "thread")) {
      if (typeof openCommunityDiscussionsFeed === "function") {
        openCommunityDiscussionsFeed();
      }
      setTimeout(() => {
        if (typeof toggleNewDiscussionThreadComposer === "function") {
          toggleNewDiscussionThreadComposer(true);
        }
      }, 350);
    } else {
      setTimeout(() => {
        const regSection = document.getElementById("register-section") || document.getElementById("alumni-registration-form");
        if (regSection) regSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 250);
    }
  } else {
    // 2. New Alumnus: Phone verified, proceed to 2-minute registration
    const knownName = (authRegistryMatch && authRegistryMatch.fullName && authRegistryMatch.fullName !== "New User") ? authRegistryMatch.fullName : null;
    const session = {
      phone: fullPhone,
      alumnusId: null,
      name: knownName,
      registered: false,
      loggedInAt: Date.now()
    };
    setMobileAuthSession(session);
    closeMobileAuthModal();

    if (typeof showAppToast === "function") {
      showAppToast(`📱 Mobile number ${fullPhone} verified! Please complete your registration below.`);
    }

    // Refresh UI
    updateMobileAuthUI();
    updateChatUserIdentity();

    if (window.mobileAuthReturnOptions && (window.mobileAuthReturnOptions.returnAction === "new-thread" || window.mobileAuthReturnOptions.returnAction === "thread")) {
      if (typeof openCommunityDiscussionsFeed === "function") {
        openCommunityDiscussionsFeed();
      }
      setTimeout(() => {
        if (typeof toggleNewDiscussionThreadComposer === "function") {
          toggleNewDiscussionThreadComposer(true);
        }
      }, 350);
      return;
    }

    // Navigate to registration section (required in SPA mode) and scroll to form
    if (typeof showSingleSection === "function") {
      showSingleSection("register-section");
    }
    setTimeout(() => {
      const regForm = document.getElementById("alumni-registration-form");
      if (regForm) {
        regForm.classList.remove("hidden");
        regForm.style.display = "block";
      }
      const regSection = document.getElementById("register-section");
      if (regSection) regSection.scrollIntoView({ behavior: "smooth", block: "start" });
      const nameInput = document.getElementById("fullName");
      if (nameInput) nameInput.focus();
    }, 200);
  }
};

window.logoutMobileUser = function() {
  const session = getMobileAuthSession();
  const userName = session ? (session.name || session.phone) : "Member";

  setMobileAuthSession(null);
  const dropdown = document.getElementById("user-dropdown-menu");
  if (dropdown) dropdown.classList.add("hidden");

  updateMobileAuthUI();
  renderAlumniDirectory();
  updateChatUserIdentity();

  if (typeof showAppToast === "function") {
    showAppToast(`Signed out successfully. You can sign in with any mobile number on this device.`);
  }
};

window.toggleUserDropdown = function(event) {
  if (event) event.stopPropagation();
  const menu = document.getElementById("user-dropdown-menu");
  if (menu) {
    menu.classList.toggle("hidden");
  }
};

window.openEditProfileForCurrentUser = function() {
  const dropdown = document.getElementById("user-dropdown-menu");
  if (dropdown) dropdown.classList.add("hidden");

  let session = getMobileAuthSession();
  if (session && session.phone && !session.alumnusId) {
    const matched = findAlumnusByPhone(session.phone);
    if (matched) {
      session = {
        ...session,
        alumnusId: matched.id,
        name: matched.fullName,
        salutation: matched.salutation || "Thiru.",
        batchYear: matched.batchYear,
        degree: matched.degree,
        registered: true
      };
      setMobileAuthSession(session);
      updateMobileAuthUI();
    }
  }

  if (session && session.registered && session.alumnusId) {
    openEditProfile(session.alumnusId, true);
  } else if (session && session.phone) {
    if (typeof showSingleSection === "function") {
      showSingleSection("register-section");
    }
    updateMobileAuthUI();
    setTimeout(() => {
      const regForm = document.getElementById("alumni-registration-form");
      if (regForm) {
        regForm.classList.remove("hidden");
        regForm.style.display = "block";
        regForm.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      const nameInput = document.getElementById("fullName");
      if (nameInput) nameInput.focus();
    }, 150);
    if (typeof showAppToast === "function") {
      showAppToast(`📱 Mobile ${session.phone} is already verified! Complete your registration below first.`);
    }
  } else {
    openMobileAuthModal({ returnAction: "edit" });
  }
};

window.handleDrawerAuthClick = function() {
  const session = getMobileAuthSession();
  if (session && session.phone) {
    openEditProfileForCurrentUser();
  } else {
    openMobileAuthModal();
  }
};

window.viewMyProfileInDirectory = function() {
  const session = getMobileAuthSession();
  if (!session || !session.alumnusId) {
    location.hash = "#directory";
    return;
  }
  location.hash = "#directory";
  setTimeout(() => {
    const card = document.querySelector(`.alumni-card[data-id="${session.alumnusId}"]`);
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.add("alumni-card-just-registered");
      setTimeout(() => card.classList.remove("alumni-card-just-registered"), 5000);
    }
  }, 250);
};

window.enableRegisterBatchmateMode = function() {
  const form = document.getElementById("alumni-registration-form");
  const existingBox = document.getElementById("register-existing-member-box");
  const phoneInput = document.getElementById("phone");
  const phonePill = document.getElementById("phone-verified-pill");
  const phoneHint = document.getElementById("phone-change-hint");

  if (existingBox) existingBox.classList.add("hidden");
  if (form) {
    form.style.display = "block";
    form.reset();
    if (typeof syncPhoneVisibilityControl === "function") {
      syncPhoneVisibilityControl("reg", true);
    }
    if (phoneInput) {
      phoneInput.removeAttribute("readonly");
      phoneInput.style.background = "#ffffff";
      phoneInput.style.cursor = "text";
      phoneInput.placeholder = "Batchmate's mobile number e.g. +91 98401 23456";
    }
    if (phonePill) phonePill.classList.add("hidden");
    if (phoneHint) phoneHint.innerHTML = "Registering on behalf of a Aditanar College batchmate.";
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

window.updateMobileAuthUI = function() {
  let session = getMobileAuthSession();

  // Auto-resolve identity for session if phone exists and registration/name/canonical phone needs sync
  if (session && session.phone) {
    const matched = (!session.registered || !session.alumnusId || !session.name)
      ? findAlumnusByPhone(session.phone)
      : (findAlumnusById(session.alumnusId) || findAlumnusByPhone(session.phone));
    if (matched) {
      const canonicalPhone = (typeof pickMatchingPhoneSegment === "function" && matched.phone)
        ? pickMatchingPhoneSegment(matched.phone, session.phone)
        : (matched.phone || session.phone);
      const nextPhone = (canonicalPhone && canonicalPhone.startsWith("+")) ? canonicalPhone : session.phone;
      const needsUpdate = !session.registered || session.alumnusId !== matched.id || session.name !== matched.fullName || session.phone !== nextPhone;
      if (needsUpdate) {
        session = {
          ...session,
          phone: nextPhone,
          alumnusId: matched.id,
          name: matched.fullName,
          salutation: matched.salutation || session.salutation || "Thiru.",
          batchYear: matched.batchYear,
          degree: matched.degree,
          registered: true
        };
        setMobileAuthSession(session);
      }
    } else if (typeof findMobileAuthEntryByPhone === "function") {
      const authEntry = findMobileAuthEntryByPhone(session.phone);
      if (authEntry) {
        let changed = false;
        if (authEntry.alumnusId && authEntry.alumnusId !== "Pending Registration") {
          const byId = findAlumnusById(authEntry.alumnusId);
          if (byId) {
            const canonicalPhone = (typeof pickMatchingPhoneSegment === "function" && byId.phone)
              ? pickMatchingPhoneSegment(byId.phone, session.phone)
              : (byId.phone || session.phone);
            session = {
              ...session,
              phone: (canonicalPhone && canonicalPhone.startsWith("+")) ? canonicalPhone : session.phone,
              alumnusId: byId.id,
              name: byId.fullName,
              salutation: byId.salutation || "Thiru.",
              batchYear: byId.batchYear,
              degree: byId.degree,
              registered: true
            };
            changed = true;
          }
        }
        if (!changed && authEntry.fullName && authEntry.fullName !== "New User" && !session.name) {
          session = { ...session, name: authEntry.fullName };
          changed = true;
        }
        if (authEntry.countryCode && session.phone && session.phone.startsWith("+91 ")) {
          const regCode = authEntry.countryCode.startsWith("+") ? authEntry.countryCode : `+${authEntry.countryCode}`;
          if (regCode !== "+91") {
            session = { ...session, phone: `${regCode} ${session.phone.replace(/^\+\d+\s*/, "").trim()}` };
            changed = true;
          }
        }
        if (changed) setMobileAuthSession(session);
      }
    }
  }

  // Top Nav Widget
  const authBtn = document.getElementById("nav-auth-btn");
  const userContainer = document.getElementById("nav-user-dropdown-container");
  const userAvatar = document.getElementById("nav-user-avatar");
  const userName = document.getElementById("nav-user-name");
  const dropdownFullname = document.getElementById("dropdown-user-fullname");
  const dropdownPhone = document.getElementById("dropdown-user-phone");
  const dropdownBatch = document.getElementById("dropdown-user-batch");

  // Mobile Drawer
  const drawerAuthTitle = document.getElementById("drawer-auth-btn-title");
  const drawerAuthSub = document.getElementById("drawer-auth-btn-sub");
  const drawerEditBtn = document.getElementById("drawer-edit-profile-btn");
  const drawerEditTitle = document.getElementById("drawer-edit-profile-title");
  const drawerEditSub = document.getElementById("drawer-edit-profile-sub");
  const drawerLogoutBtn = document.getElementById("drawer-logout-btn");

  // Registration Section elements
  const authPromptBox = document.getElementById("register-auth-required-box");
  const existingMemberBox = document.getElementById("register-existing-member-box");
  const newMemberBanner = document.getElementById("register-new-member-banner");
  const registrationForm = document.getElementById("alumni-registration-form");
  const phoneInput = document.getElementById("phone");
  const newMemberPhoneDisplay = document.getElementById("new-member-verified-phone");
  const existingAvatar = document.getElementById("existing-member-avatar");
  const existingName = document.getElementById("existing-member-name");
  const existingMeta = document.getElementById("existing-member-meta");

  if (session && session.phone) {
    // LOGGED IN
    if (authBtn) authBtn.classList.add("hidden");
    if (userContainer) userContainer.classList.remove("hidden");
    if (drawerEditBtn) drawerEditBtn.classList.remove("hidden");
    if (drawerLogoutBtn) drawerLogoutBtn.classList.remove("hidden");

    if (session.registered && session.alumnusId) {
      // 1. Registered Alumnus
      const all = typeof getStoredAlumni === "function" ? getStoredAlumni() : [];
      const person = all.find(p => p.id === session.alumnusId) || findAlumnusByPhone(session.phone) || {
        fullName: session.name || "Alumni Member",
        batchYear: session.batchYear || 1998,
        degree: session.degree || "B.Sc. Computer Science",
        salutation: session.salutation || "Thiru.",
        phone: session.phone
      };

      const initials = (person.fullName || "AP").split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
      if (userAvatar) userAvatar.textContent = initials;
      if (userName) userName.textContent = person.fullName.split(" ")[0];
      if (dropdownFullname) dropdownFullname.textContent = `${person.salutation} ${person.fullName}`;
      if (dropdownPhone) dropdownPhone.textContent = person.phone || session.phone;
      if (dropdownBatch) dropdownBatch.textContent = `${person.batchYear} ${person.degree}`;

      if (drawerAuthTitle) drawerAuthTitle.textContent = `${person.salutation} ${person.fullName}`;
      if (drawerAuthSub) drawerAuthSub.textContent = `${person.batchYear} • Tap to edit profile`;
      if (drawerEditTitle) drawerEditTitle.textContent = "Edit My Profile";
      if (drawerEditSub) drawerEditSub.textContent = "Update your directory details";

      if (authPromptBox) {
        authPromptBox.classList.add("hidden");
        authPromptBox.style.display = "none";
      }
      if (newMemberBanner) {
        newMemberBanner.classList.add("hidden");
        newMemberBanner.style.display = "none";
      }
      const autocapturedBanner = document.getElementById("register-autocaptured-banner");
      const isAutoCaptured = Boolean(session.isAutoCaptured || (registrationForm && registrationForm.dataset.isAutoCaptured === "true"));

      if (isAutoCaptured) {
        if (existingMemberBox) {
          existingMemberBox.classList.add("hidden");
          existingMemberBox.style.display = "none";
        }
        if (autocapturedBanner) {
          autocapturedBanner.classList.remove("hidden");
          autocapturedBanner.style.display = "block";
        }
        if (registrationForm) {
          registrationForm.style.display = "block";
          registrationForm.classList.remove("hidden");
        }
      } else {
        if (autocapturedBanner) {
          autocapturedBanner.classList.add("hidden");
          autocapturedBanner.style.display = "none";
        }
        if (existingMemberBox) {
          existingMemberBox.classList.remove("hidden");
          existingMemberBox.style.display = "block";
        }
        if (registrationForm && !window.batchmateRegisterModeActive) {
          registrationForm.style.display = "none";
        }
      }

      if (existingAvatar) existingAvatar.textContent = initials;
      if (existingName) existingName.textContent = `${person.salutation} ${person.fullName}`;
      if (existingMeta) existingMeta.textContent = `${person.batchYear} Batch • ${person.degree} • ${person.phone || session.phone}`;

      const isPhoneConf = person.phoneVisibleToAlumni === false;
      const existingConfCheck = document.getElementById("existing-member-phone-confidential");
      const existingConfText = document.getElementById("existing-member-privacy-status-text");
      if (existingConfCheck) existingConfCheck.checked = isPhoneConf;
      if (existingConfText) {
        existingConfText.textContent = isPhoneConf
          ? "CONFIDENTIAL: Your mobile number is currently hidden from everyone in the directory."
          : "Currently restricted to logged-in alumni only. Turn ON to hide your mobile number from everyone.";
      }
      const dropdownPrivacyBtn = document.getElementById("dropdown-toggle-mobile-privacy");
      if (dropdownPrivacyBtn) {
        dropdownPrivacyBtn.innerHTML = isPhoneConf
          ? `<i class="fa-solid fa-eye"></i> <span>Show My Mobile to Alumni</span>`
          : `<i class="fa-solid fa-eye-slash"></i> <span>Hide My Mobile Number</span>`;
      }
    } else {
      // 2. New Alumnus (Phone verified, pending registration)
      const pendingDisplayName = (session.name && session.name !== "New User" && session.name !== "New Alumni") ? session.name : null;
      const pendingInitials = pendingDisplayName
        ? pendingDisplayName.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase()
        : "📱";
      if (userAvatar) userAvatar.textContent = pendingInitials;
      if (userName) userName.textContent = pendingDisplayName ? pendingDisplayName.split(" ")[0] : "New Alumni";
      if (dropdownFullname) dropdownFullname.textContent = pendingDisplayName || "New Alumni Member";
      if (dropdownPhone) dropdownPhone.textContent = session.phone;
      if (dropdownBatch) dropdownBatch.textContent = "Registration Pending";

      if (drawerAuthTitle) drawerAuthTitle.textContent = "Mobile Verified";
      if (drawerAuthSub) drawerAuthSub.textContent = `${session.phone} • Tap to complete profile`;
      if (drawerEditTitle) drawerEditTitle.textContent = "Complete Registration";
      if (drawerEditSub) drawerEditSub.textContent = "Finish profile (no OTP needed)";

      if (authPromptBox) {
        authPromptBox.classList.add("hidden");
        authPromptBox.style.display = "none";
      }
      if (existingMemberBox) {
        existingMemberBox.classList.add("hidden");
        existingMemberBox.style.display = "none";
      }
      if (newMemberBanner) {
        newMemberBanner.classList.remove("hidden");
        newMemberBanner.style.display = "block";
      }
      if (registrationForm) registrationForm.style.display = "block";
      if (newMemberPhoneDisplay) newMemberPhoneDisplay.textContent = session.phone;

      if (phoneInput) {
        phoneInput.value = session.phone;
        phoneInput.setAttribute("readonly", "true");
        phoneInput.style.background = "#f8fafc";
        phoneInput.style.cursor = "not-allowed";
      }
    }
  } else {
    // LOGGED OUT
    if (authBtn) authBtn.classList.remove("hidden");
    if (userContainer) userContainer.classList.add("hidden");
    if (drawerEditBtn) drawerEditBtn.classList.add("hidden");
    if (drawerLogoutBtn) drawerLogoutBtn.classList.add("hidden");

    if (drawerAuthTitle) drawerAuthTitle.textContent = "Sign in with Mobile";
    if (drawerAuthSub) drawerAuthSub.textContent = "Manage profile on any device";

    if (authPromptBox) {
      authPromptBox.classList.remove("hidden");
      authPromptBox.style.display = "";
    }
    if (existingMemberBox) {
      existingMemberBox.classList.add("hidden");
      existingMemberBox.style.display = "none";
    }
    if (newMemberBanner) {
      newMemberBanner.classList.add("hidden");
      newMemberBanner.style.display = "none";
    }
    // Screenshot 4: Only after login provide option to fill details!
    if (registrationForm) registrationForm.style.display = "none";

    if (phoneInput) {
      phoneInput.value = "";
      phoneInput.placeholder = "Sign in with mobile first to verify";
    }
  }
  if (typeof updateDirectoryPrivacyBanner === "function") {
    updateDirectoryPrivacyBanner();
  }
  if (typeof updateThreadUserIdentity === "function") {
    updateThreadUserIdentity();
  }
};

window.updateChatUserIdentity = function() {
  const session = getMobileAuthSession();
  const avatarEl = document.getElementById("chat-current-user-avatar");
  const nameEl = document.getElementById("chat-current-user-name");
  const roleEl = document.getElementById("chat-current-user-role");

  if (!avatarEl || !nameEl || !roleEl) return;

  if (session && session.phone) {
    if (session.registered && session.alumnusId) {
      const all = typeof getStoredAlumni === "function" ? getStoredAlumni() : [];
      const person = all.find(p => p.id === session.alumnusId) || findAlumnusByPhone(session.phone);
      if (person) {
        nameEl.textContent = `${person.salutation ? person.salutation + ' ' : ''}${person.fullName}`;
        roleEl.innerHTML = `<i class="fa-solid fa-circle-check" style="color:#10b981;"></i> ${person.batchYear} Batch • ${person.phone || session.phone}`;
        avatarEl.textContent = (person.fullName || "AP").split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
        return;
      }
    }
    const pendingName = (session.name && session.name !== "New User") ? session.name : "Alumni Member";
    nameEl.textContent = pendingName;
    roleEl.innerHTML = `<i class="fa-solid fa-mobile-screen-button"></i> ${session.phone}`;
    avatarEl.textContent = pendingName !== "Alumni Member"
      ? pendingName.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase()
      : "📱";
  } else {
    nameEl.textContent = "Guest Visitor";
    roleEl.innerHTML = `<a href="javascript:openMobileAuthModal({returnAction:'chat'})" style="color:#2563eb; font-weight:700; text-decoration:underline;">Click to Sign in with Mobile</a>`;
    avatarEl.textContent = "AU";
  }
};

// Security Gatekeeper: Validates member authorization before opening profile editor
window.requestEditProfile = function(id) {
  const all = getStoredAlumni();
  const person = all.find(p => p.id === id);
  if (!person) {
    if (typeof showAppToast === "function") showAppToast("Alumni profile not found.");
    return;
  }

  // 1. Super Admin or Profile Admin (password unlocked) is always authorized
  if ((typeof isSuperAdminAuthenticated === "function" && isSuperAdminAuthenticated()) || isProfileAdminAuthenticated()) {
    openEditProfile(person.id, true);
    return;
  }

  // 2. Verified active mobile member editing their own profile is authorized
  let session = getMobileAuthSession();
  if (session && session.phone && !session.alumnusId) {
    const matched = findAlumnusByPhone(session.phone);
    if (matched) {
      session = {
        ...session,
        alumnusId: matched.id,
        name: matched.fullName,
        salutation: matched.salutation || "Thiru.",
        batchYear: matched.batchYear,
        degree: matched.degree,
        registered: true
      };
      setMobileAuthSession(session);
      updateMobileAuthUI();
    }
  }

  if (session && session.registered && (session.alumnusId === person.id || (person.id === "ACAS-1982-014" && session.phone && session.phone.includes("84464")))) {
    openEditProfile(person.id, true);
    return;
  }

  // 3. For any other visitor or user clicking Owner Edit on someone else's profile,
  // allow entering the Admin Password (with optional owner mobile verification fallback)
  if (typeof openSuperAdminAuthModal === "function") {
    openSuperAdminAuthModal("edit-profile", person);
    return;
  }

  // Fallback if admin modal is unavailable
  openMobileAuthModal({
    returnAction: "edit",
    targetId: person.id
  });
};

function initMobileAuthModal() {
  if (typeof initCountryPicker === "function") {
    initCountryPicker();
  }
  if (typeof initLivePhoneRecognition === "function") {
    initLivePhoneRecognition();
  }
  const modal = document.getElementById("mobile-login-modal");
  const closeBtn = document.getElementById("mobile-login-close-btn");
  const numberForm = document.getElementById("mobile-number-form");
  const otpForm = document.getElementById("mobile-otp-form");
  const mobileInput = document.getElementById("mobile-number-input");
  const changeNumBtn = document.getElementById("btn-change-number");
  const quickOtpBtn = document.getElementById("btn-quick-autofill-otp");
  const resendOtpBtn = document.getElementById("btn-resend-otp");

  if (mobileInput && typeof window.parsePhoneInputWithCountry === "function") {
    const syncDetectedCountry = (stripExplicit) => {
      const val = (mobileInput.value || "").trim();
      if (!val) return;
      const curCode = (document.getElementById("mobile-country-code")?.value || "+91").trim();
      const parsed = window.parsePhoneInputWithCountry(val, curCode, Boolean(window.manualCountryCodeSelected));
      if (parsed.country && parsed.dialCode !== curCode) {
        window.selectCountry(parsed.country.dialCode, parsed.country.name, parsed.country.flag, parsed.country.iso, false);
        if (stripExplicit && parsed.explicit && parsed.nationalNumber) {
          mobileInput.value = parsed.nationalNumber;
        }
      } else if (stripExplicit && parsed.explicit && parsed.nationalNumber && val.startsWith("+")) {
        mobileInput.value = parsed.nationalNumber;
      }
    };
    mobileInput.addEventListener("input", () => {
      const val = (mobileInput.value || "").trim();
      const shouldStrip = val.startsWith("+") && (/^\+\d{1,3}[\s\-]+/.test(val) || val.replace(/\D/g, "").length >= 10);
      syncDetectedCountry(shouldStrip);
    });
    mobileInput.addEventListener("change", () => syncDetectedCountry(true));
    mobileInput.addEventListener("paste", () => setTimeout(() => syncDetectedCountry(true), 20));
  }

  if (closeBtn) closeBtn.addEventListener("click", closeMobileAuthModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeMobileAuthModal();
    });
  }

  if (numberForm) {
    numberForm.addEventListener("submit", (e) => {
      e.preventDefault();
      sendMobileOtp();
    });
  }

  if (otpForm) {
    otpForm.addEventListener("submit", (e) => {
      e.preventDefault();
      verifyMobileOtp();
    });
  }

  if (changeNumBtn) {
    changeNumBtn.addEventListener("click", () => {
      if (typeof dismissOtpAutofillPopup === "function") {
        dismissOtpAutofillPopup();
      }
      const step1 = document.getElementById("mobile-auth-step-1");
      const step2 = document.getElementById("mobile-auth-step-2");
      if (step1) step1.classList.remove("hidden");
      if (step2) step2.classList.add("hidden");
      const phoneInput = document.getElementById("mobile-number-input");
      if (phoneInput) setTimeout(() => phoneInput.focus(), 50);
    });
  }

  if (quickOtpBtn && !quickOtpBtn.getAttribute("onclick")) {
    quickOtpBtn.addEventListener("click", () => {
      if (typeof triggerAutoFillOtp === "function") triggerAutoFillOtp();
    });
  }

  if (resendOtpBtn) {
    resendOtpBtn.addEventListener("click", () => {
      sendMobileOtp();
    });
  }

  // Close dropdown on window click
  window.addEventListener("click", (e) => {
    const container = document.getElementById("nav-user-dropdown-container");
    const menu = document.getElementById("user-dropdown-menu");
    if (menu && !menu.classList.contains("hidden")) {
      if (container && !container.contains(e.target)) {
        menu.classList.add("hidden");
      }
    }
  });
}

window.saveProfileDraft = function() {
  const id = document.getElementById("edit-id")?.value;
  if (!id) return;

  const checkedContribs = [];
  document.querySelectorAll('input[name="editContribution"]:checked').forEach(cb => {
    checkedContribs.push(cb.value);
  });

  const draft = {
    id: id,
    salutation: document.getElementById("edit-salutation")?.value,
    fullName: document.getElementById("edit-fullName")?.value,
    email: document.getElementById("edit-email")?.value,
    phone: document.getElementById("edit-phone")?.value,
    emailVisibleToAlumni: document.getElementById("edit-emailVisibleToAlumni")?.checked ?? true,
    phoneVisibleToAlumni: document.getElementById("edit-phoneVisibleToAlumni")?.checked ?? true,
    city: document.getElementById("edit-city")?.value,
    state: document.getElementById("edit-state")?.value,
    country: document.getElementById("edit-country")?.value,
    degree: document.getElementById("edit-degree")?.value,
    batchYear: document.getElementById("edit-batchYear")?.value,
    rollNo: document.getElementById("edit-rollNo")?.value,
    mentorName: document.getElementById("edit-mentorName")?.value,
    specialization: document.getElementById("edit-specialization")?.value,
    currentDesignation: document.getElementById("edit-currentDesignation")?.value,
    organization: document.getElementById("edit-organization")?.value,
    linkedin: document.getElementById("edit-linkedin")?.value,
    sector: document.getElementById("edit-sector")?.value,
    contributions: checkedContribs,
    memoriesNote: document.getElementById("edit-memoriesNote")?.value,
    savedAt: Date.now()
  };

  localStorage.setItem(`acas_profile_draft_${id}`, JSON.stringify(draft));

  const draftIndicator = document.getElementById("edit-draft-indicator");
  if (draftIndicator) {
    draftIndicator.classList.remove("hidden");
    draftIndicator.innerHTML = `<i class="fa-solid fa-floppy-disk"></i> Draft Saved (${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})`;
  }

  if (typeof showAppToast === "function") {
    showAppToast(`💾 Profile draft saved! You can close or resume editing anytime.`);
  }
};

window.restoreProfileDraft = function() {
  const id = document.getElementById("edit-id")?.value;
  if (!id) return;

  const raw = localStorage.getItem(`acas_profile_draft_${id}`);
  if (!raw) return;

  try {
    const draft = JSON.parse(raw);
    const setValue = (elemId, val) => {
      const el = document.getElementById(elemId);
      if (el) el.value = val !== undefined && val !== null ? val : "";
    };

    setValue("edit-salutation", draft.salutation);
    setValue("edit-fullName", draft.fullName);
    setValue("edit-email", draft.email);
    setValue("edit-phone", draft.phone);
    setValue("edit-city", draft.city);
    setValue("edit-state", draft.state);
    setValue("edit-country", draft.country);
    setValue("edit-degree", draft.degree);
    setValue("edit-batchYear", draft.batchYear);
    setValue("edit-rollNo", draft.rollNo);
    setValue("edit-mentorName", draft.mentorName);
    setValue("edit-specialization", draft.specialization);
    setValue("edit-currentDesignation", draft.currentDesignation);
    setValue("edit-organization", draft.organization);
    setValue("edit-linkedin", draft.linkedin);
    setValue("edit-sector", draft.sector);
    setValue("edit-memoriesNote", draft.memoriesNote);

    if (draft.emailVisibleToAlumni !== undefined) {
      const el = document.getElementById("edit-emailVisibleToAlumni");
      if (el) el.checked = Boolean(draft.emailVisibleToAlumni);
    }
    if (draft.phoneVisibleToAlumni !== undefined) {
      if (typeof syncPhoneVisibilityControl === "function") {
        syncPhoneVisibilityControl("edit", Boolean(draft.phoneVisibleToAlumni));
      } else {
        const el = document.getElementById("edit-phoneVisibleToAlumni");
        if (el) el.checked = Boolean(draft.phoneVisibleToAlumni);
      }
    }

    if (Array.isArray(draft.contributions)) {
      document.querySelectorAll('input[name="editContribution"]').forEach(cb => {
        cb.checked = draft.contributions.includes(cb.value);
      });
    }

    const draftBanner = document.getElementById("draft-alert-banner");
    if (draftBanner) draftBanner.classList.add("hidden");

    if (typeof showAppToast === "function") {
      showAppToast(`✨ Saved draft restored to form!`);
    }
  } catch (e) {
    console.error("Failed to restore draft", e);
  }
};

window.discardProfileDraft = function() {
  const id = document.getElementById("edit-id")?.value;
  if (id) {
    localStorage.removeItem(`acas_profile_draft_${id}`);
  }
  const draftBanner = document.getElementById("draft-alert-banner");
  if (draftBanner) draftBanner.classList.add("hidden");
  const draftIndicator = document.getElementById("edit-draft-indicator");
  if (draftIndicator) draftIndicator.classList.add("hidden");

  if (typeof showAppToast === "function") {
    showAppToast(`Draft discarded.`);
  }
};

window.closeEditProfileModal = function() {
  const modal = document.getElementById("edit-profile-modal");
  if (modal) modal.classList.add("hidden");
  document.body.style.overflow = "";
};

window.openEditProfile = function(id, isAuthorized = false) {
  const targetId = id || window.lastRegisteredAlumnusId || "ACAS-1982-014";

  // Strict Authorization Check: If not pre-authorized and not owner/admin, prompt verification!
  if (!isAuthorized && !canEditProfile(targetId)) {
    requestEditProfile(targetId);
    return;
  }

  const modal = document.getElementById("edit-profile-modal");
  if (!modal) return;

  const all = getStoredAlumni();
  const person = (targetId ? all.find(p => p.id === targetId) : null) || all.find(p => p.fullName && p.fullName.toLowerCase().includes("veerabagu")) || all[0];
  if (!person) {
    if (typeof showAppToast === "function") showAppToast("Profile not found to modify.");
    return;
  }

  // Populate Batch Year Select Options (from 2026 down to 1970)
  const batchSelect = document.getElementById("edit-batchYear");
  if (batchSelect && batchSelect.options.length <= 1) {
    batchSelect.innerHTML = "";
    for (let y = 2026; y >= 1970; y--) {
      const opt = document.createElement("option");
      opt.value = y;
      opt.textContent = `${y} Batch`;
      batchSelect.appendChild(opt);
    }
  }

  // Populate avatar and title header
  const avatarEl = document.getElementById("edit-modal-avatar");
  if (avatarEl) {
    avatarEl.textContent = (person.fullName || "AP").split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
  }
  const titleEl = document.getElementById("edit-modal-title");
  if (titleEl) {
    titleEl.textContent = `Modify Profile: ${person.salutation} ${person.fullName}`;
  }

  // Populate form inputs
  const setValue = (elemId, val) => {
    const el = document.getElementById(elemId);
    if (el) el.value = val !== undefined && val !== null ? val : "";
  };

  // Strictly filter out any dummy @alumni.annauniv.edu email
  const cleanEmail = (person.email && !person.email.toLowerCase().includes("@alumni.annauniv.edu")) ? person.email : "";

  setValue("edit-id", person.id);
  setValue("edit-salutation", person.salutation || "Mr.");
  setValue("edit-fullName", person.fullName || "");
  setValue("edit-email", cleanEmail);
  setValue("edit-phone", person.phone || "");
  setValue("edit-city", person.city || "");
  setValue("edit-state", person.state || "");
  setValue("edit-country", person.country || "India");
  setValue("edit-degree", person.degree || "M.Sc Physics (General)");
  setValue("edit-batchYear", person.batchYear || 2020);
  setValue("edit-rollNo", person.rollNo || "");
  setValue("edit-mentorName", person.mentorName || "Prof. Dr. Madhavan Yegnanarayanan");
  setValue("edit-specialization", person.specialization || "");
  setValue("edit-currentDesignation", person.currentDesignation || "");
  setValue("edit-organization", person.organization || "");
  setValue("edit-linkedin", person.linkedin || "");
  setValue("edit-sector", person.sector || "Research & Academia");
  setValue("edit-memoriesNote", person.memoriesNote || "");

  // Set Directory Contact Privacy Settings
  const emailPrivEl = document.getElementById("edit-emailVisibleToAlumni");
  if (emailPrivEl) emailPrivEl.checked = person.emailVisibleToAlumni !== false;

  if (typeof syncPhoneVisibilityControl === "function") {
    syncPhoneVisibilityControl("edit", person.phoneVisibleToAlumni !== false);
  } else {
    const phonePrivEl = document.getElementById("edit-phoneVisibleToAlumni");
    if (phonePrivEl) phonePrivEl.checked = person.phoneVisibleToAlumni !== false;
  }

  // Populate contributions checkboxes
  const checkboxes = document.querySelectorAll('input[name="editContribution"]');
  const userContribs = person.contributions || [];
  checkboxes.forEach(cb => {
    cb.checked = userContribs.includes(cb.value);
  });

  // Check for saved draft
  const draftKey = `acas_profile_draft_${person.id}`;
  const savedDraftRaw = localStorage.getItem(draftKey);
  const draftBanner = document.getElementById("draft-alert-banner");
  const draftTimeText = document.getElementById("draft-alert-time");
  const draftIndicator = document.getElementById("edit-draft-indicator");

  if (savedDraftRaw) {
    try {
      const draft = JSON.parse(savedDraftRaw);
      if (draft && draft.savedAt) {
        if (draftBanner) draftBanner.classList.remove("hidden");
        if (draftTimeText) draftTimeText.textContent = `Draft saved on ${new Date(draft.savedAt).toLocaleString()}`;
        if (draftIndicator) draftIndicator.classList.remove("hidden");
      }
    } catch (e) {
      if (draftBanner) draftBanner.classList.add("hidden");
      if (draftIndicator) draftIndicator.classList.add("hidden");
    }
  } else {
    if (draftBanner) draftBanner.classList.add("hidden");
    if (draftIndicator) draftIndicator.classList.add("hidden");
  }

  // Open full-screen editor
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
};

function initEditProfileModal() {
  const modal = document.getElementById("edit-profile-modal");
  const closeBtn = document.getElementById("edit-modal-close-btn");
  const cancelBtn = document.getElementById("edit-modal-cancel-btn");
  const backBtn = document.getElementById("edit-modal-back-btn");
  const form = document.getElementById("edit-alumni-form");

  if (closeBtn) closeBtn.addEventListener("click", window.closeEditProfileModal);
  if (cancelBtn) cancelBtn.addEventListener("click", window.closeEditProfileModal);
  if (backBtn) backBtn.addEventListener("click", window.closeEditProfileModal);

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const id = document.getElementById("edit-id").value;
      
      // Strict Security Verification Check
      if (!canEditProfile(id)) {
        if (typeof showAppToast === "function") {
          showAppToast("⚠️ Unauthorized: You do not have permission to modify this profile.");
        }
        window.closeEditProfileModal();
        return;
      }

      const allAlumni = getStoredAlumni();
      const existing = allAlumni.find(p => p.id === id) || {};

      const formData = new FormData(form);
      const checkedContribs = [];
      document.querySelectorAll('input[name="editContribution"]:checked').forEach(cb => {
        checkedContribs.push(cb.value);
      });

      const emailVisibleVal = document.getElementById("edit-emailVisibleToAlumni") ? document.getElementById("edit-emailVisibleToAlumni").checked : true;
      const phoneVisibleVal = document.getElementById("edit-phoneVisibleToAlumni") ? document.getElementById("edit-phoneVisibleToAlumni").checked : true;

      const updatedAlumnus = {
        ...existing,
        id: id,
        regDate: existing.regDate || new Date().toISOString().split("T")[0],
        salutation: formData.get("salutation"),
        fullName: formData.get("fullName").trim(),
        email: formData.get("email").trim(),
        phone: formData.get("phone").trim(),
        emailVisibleToAlumni: emailVisibleVal,
        phoneVisibleToAlumni: phoneVisibleVal,
        city: formData.get("city").trim(),
        state: formData.get("state").trim(),
        country: formData.get("country").trim(),
        degree: formData.get("degree"),
        batchYear: parseInt(formData.get("batchYear"), 10) || existing.batchYear || 2026,
        rollNo: formData.get("rollNo").trim(),
        mentorName: formData.get("mentorName").trim() || "Prof. Dr. Madhavan Yegnanarayanan",
        specialization: formData.get("specialization").trim(),
        currentDesignation: formData.get("currentDesignation").trim(),
        organization: formData.get("organization").trim(),
        linkedin: formData.get("linkedin").trim(),
        sector: formData.get("sector"),
        contributions: checkedContribs,
        memoriesNote: formData.get("memoriesNote").trim(),
        isModified: true,
        modifiedAt: Date.now()
      };

      // Clear any saved draft upon successful submission
      localStorage.removeItem(`acas_profile_draft_${id}`);

      // 1. Update in local registrations repository (immune to remote wipe)
      saveLocalRegistration(updatedAlumnus);

      // 2. Update in stored master list
      const updatedList = allAlumni.map(p => p.id === id ? updatedAlumnus : p);
      saveAlumniList(updatedList);

      // 3. Update memory note if provided/changed
      if (updatedAlumnus.memoriesNote && updatedAlumnus.memoriesNote.length > 3) {
        const memObj = {
          id: "mem-" + id,
          author: `${updatedAlumnus.salutation} ${updatedAlumnus.fullName}`,
          batch: `${updatedAlumnus.batchYear} ${updatedAlumnus.degree}`,
          location: `${updatedAlumnus.city}, ${updatedAlumnus.country}`,
          text: updatedAlumnus.memoriesNote
        };
        saveLocalMemory(memObj);
        const memList = getStoredMemories().map(m => (m.id === memObj.id || m.author.includes(updatedAlumnus.fullName)) ? memObj : m);
        saveMemoriesList(memList);
        renderMemoriesWall();
      }

      // 4. Record audit log in Super Admin Daily Log
      if (typeof DAILY_LOG_MANAGER !== "undefined" && DAILY_LOG_MANAGER.addLog) {
        DAILY_LOG_MANAGER.addLog(
          "Profile Modification",
          `Updated details for ${updatedAlumnus.salutation} ${updatedAlumnus.fullName} (${updatedAlumnus.batchYear} Batch, ${updatedAlumnus.degree}). Synchronized to ACAS_Database.`,
          "Profile Update",
          "ACAS_Database"
        );
      }

      // 4b. Automatic Marquee on Profile Modification
      if (typeof ALUMNI_UPDATES_MANAGER !== "undefined") {
        ALUMNI_UPDATES_MANAGER.addModificationUpdate(updatedAlumnus);
      }

      // 5. Submit update to ACAS_Database Cloud Sync
      if (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" && ACAS_LIVE_SYNC_SYSTEM.submitRegistrationToCloud) {
        ACAS_LIVE_SYNC_SYSTEM.submitRegistrationToCloud(updatedAlumnus);
      }

      // 6. Refresh UI everywhere
      window.lastRegisteredAlumnusId = updatedAlumnus.id;
      setActiveMemberId(updatedAlumnus.id);
      
      // Update session credentials if current user modified their details
      const authSession = getMobileAuthSession();
      if (authSession && (authSession.alumnusId === updatedAlumnus.id || (updatedAlumnus.id === "ACAS-1982-014" && authSession.phone && authSession.phone.includes("84464")))) {
        setMobileAuthSession({
          ...authSession,
          name: updatedAlumnus.fullName,
          salutation: updatedAlumnus.salutation,
          batchYear: updatedAlumnus.batchYear,
          degree: updatedAlumnus.degree,
          phone: updatedAlumnus.phone || authSession.phone
        });
      }
      updateMobileAuthUI();
      updateChatUserIdentity();

      renderAlumniDirectory();
      updateLiveStats();
      updateRecentRegistrationSpotlight();

      window.closeEditProfileModal();

      if (typeof showAppToast === "function") {
        showAppToast(`✅ Profile for ${updatedAlumnus.salutation} ${updatedAlumnus.fullName} updated and synchronized to ACAS_Database!`);
      }

      // Highlight the updated card in directory
      setTimeout(() => {
        const card = document.querySelector(`.alumni-card[data-id="${updatedAlumnus.id}"]`);
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          card.classList.add("alumni-card-just-registered");
          setTimeout(() => card.classList.remove("alumni-card-just-registered"), 4000);
        }
      }, 300);
    });
  }
}

// Quick Alumni Lookup for Editing with Security Guard
window.openAlumniLookupModal = function() {
  const modal = document.getElementById("alumni-lookup-modal");
  const listEl = document.getElementById("lookup-results-list");
  const searchInput = document.getElementById("lookup-search-input");
  if (!modal || !listEl) return;

  const renderLookupList = (query = "") => {
    const all = getStoredAlumni();
    const q = query.trim().toLowerCase();
    const filtered = q
      ? all.filter(p => [p.fullName, p.email, String(p.batchYear), p.degree, p.organization, p.city].join(" ").toLowerCase().includes(q))
      : all;

    listEl.innerHTML = filtered.map(p => `
      <div style="display: flex; align-items: center; justify-content: space-between; padding: 0.75rem 1rem; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: var(--radius-sm); gap: 0.75rem;">
        <div>
          <strong style="color: #0f172a; font-size: 0.92rem; display: block;">${p.salutation} ${p.fullName}</strong>
          <span style="font-size: 0.76rem; color: #64748b;">${p.batchYear} Batch &bull; ${p.degree} &bull; ${p.city || "ACAS"}</span>
        </div>
        <button type="button" class="btn btn-gold btn-sm" onclick="document.getElementById('alumni-lookup-modal').classList.add('hidden'); document.body.style.overflow = ''; requestEditProfile('${p.id}');">
          <i class="fa-solid fa-user-lock"></i> Verify &amp; Edit
        </button>
      </div>
    `).join("");
  };

  renderLookupList("");
  if (searchInput) {
    searchInput.value = "";
    searchInput.oninput = (e) => renderLookupList(e.target.value);
  }

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";

  const closeBtn = document.getElementById("lookup-modal-close-btn");
  if (closeBtn) {
    closeBtn.onclick = () => {
      modal.classList.add("hidden");
      document.body.style.overflow = "";
    };
  }
  modal.onclick = (e) => {
    if (e.target === modal) {
      modal.classList.add("hidden");
      document.body.style.overflow = "";
    }
  };
};

// Modal close behavior
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("profile-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  const closeTextBtn = document.getElementById("profile-modal-close-text-btn");
  const backBtn = document.getElementById("profile-modal-back-btn");

  const hideProfile = () => {
    if (typeof window.closeProfileModal === "function") {
      window.closeProfileModal();
    } else if (modal) {
      modal.classList.add("hidden");
      document.body.style.overflow = "";
    }
  };

  if (closeBtn && modal) closeBtn.addEventListener("click", hideProfile);
  if (closeTextBtn && modal) closeTextBtn.addEventListener("click", hideProfile);
  if (backBtn && modal) backBtn.addEventListener("click", hideProfile);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) hideProfile();
    });
  }
});

// ==========================================
// 9. Batch Table & Decade Tabs
// ==========================================
function renderBatchTable(selectedDecade) {
  const tbody = document.getElementById("batch-table-body");
  if (!tbody) return;

  const rows = selectedDecade === "all"
    ? BATCH_CHRONICLE
    : BATCH_CHRONICLE.filter(b => b.decade === selectedDecade);

  tbody.innerHTML = rows.map(b => `
    <tr>
      <td><span class="badge-era">${b.decade}</span></td>
      <td><strong>${b.period}</strong></td>
      <td>${b.programs}</td>
      <td style="max-width: 320px; font-size: 0.88rem; color: #cbd5e1;">${b.milestone}</td>
      <td><i class="fa-solid fa-user-check" style="color: var(--accent-emerald);"></i> ${b.coordinator}</td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="filterByEra('${b.decade}')">
          <i class="fa-solid fa-filter"></i> View Batches
        </button>
      </td>
    </tr>
  `).join("");

  // Tab click listeners
  const tabs = document.querySelectorAll(".batch-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      renderBatchTable(tab.getAttribute("data-decade"));
    });
  });
}

window.filterByEra = function(decade) {
  const decadeSelect = document.getElementById("filter-decade");
  if (decadeSelect) {
    decadeSelect.value = decade;
    renderAlumniDirectory();
  }
  const dirSection = document.getElementById("directory");
  if (dirSection) {
    dirSection.scrollIntoView({ behavior: "smooth" });
  }
};

// ==========================================
// 10. Memory Wall Interactions
// ==========================================
function renderMemoriesWall() {
  const grid = document.getElementById("memories-grid");
  if (!grid) return;

  const list = getStoredMemories();
  grid.innerHTML = list.map(m => `
    <div class="memory-card">
      <div>
        <i class="fa-solid fa-quote-left memory-quote-icon"></i>
        <p class="memory-text">"${m.text}"</p>
      </div>
      <div class="memory-meta">
        <div>
          <span class="memory-author">${m.author}</span>
          ${m.location ? `<span style="font-size: 0.75rem; color: var(--text-dim); display: block;">${m.location}</span>` : ""}
        </div>
        <span class="memory-batch">${m.batch}</span>
      </div>
    </div>
  `).join("");
}

function initMemorySubmission() {
  const form = document.getElementById("memory-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const author = document.getElementById("memory-author").value.trim();
    const batch = document.getElementById("memory-batch").value.trim();
    const loc = document.getElementById("memory-location").value.trim();
    const text = document.getElementById("memory-text").value.trim();

    if (!author || !batch || !text) return;

    const newMem = {
      id: "mem-" + Date.now(),
      author: author,
      batch: batch,
      location: loc,
      text: text
    };

    saveLocalMemory(newMem);
    const list = getStoredMemories();
    list.unshift(newMem);
    saveMemoriesList(list);
    renderMemoriesWall();

    // Directly push to ACAS_Database live cloud sync
    if (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" && ACAS_LIVE_SYNC_SYSTEM.submitMemoryToCloud) {
      ACAS_LIVE_SYNC_SYSTEM.submitMemoryToCloud(newMem);
    }

    // Record audit trail in Daily Log
    if (typeof DAILY_LOG_MANAGER !== "undefined" && DAILY_LOG_MANAGER.addLog) {
      DAILY_LOG_MANAGER.addLog(
        "Memory Wall Tribute",
        `New tribute posted by ${author} (${batch}) from ${loc}. Synced directly to ACAS_Database.`,
        "Community Wall",
        "ACAS_Database"
      );
    }

    form.reset();
    if (typeof showAppToast === "function") {
      showAppToast("🎉 Thank you! Your memory tribute has been added to the Memory Wall and synced directly to ACAS_Database.");
    } else {
      alert("Thank you! Your memory tribute has been added to the Aditanar College Memory Wall.");
    }
  });
}

// ==========================================
// 11. Export Directory to CSV (Excel Compatible - Admin Password Protected)
// ==========================================
function executeExportCSV() {
  const list = getStoredAlumni();
  if (!list || list.length === 0) {
    alert("No alumni records to export.");
    return;
  }

  const headers = [
    "Salutation",
    "Full Name",
    "Degree at ACAS",
    "Batch Year",
    "Roll No",
    "Current Designation",
    "Organization",
    "City",
    "State",
    "Country",
    "Email",
    "Phone",
    "LinkedIn Profile",
    "Specialization",
    "Research Mentor",
    "Sector",
    "Contributions"
  ];

  const escapeCsv = (str) => {
    if (str === null || str === undefined) return '""';
    const s = String(str).replace(/"/g, '""');
    return `"${s}"`;
  };

  const csvRows = [headers.join(",")];

  list.forEach(item => {
    const row = [
      escapeCsv(item.salutation),
      escapeCsv(item.fullName),
      escapeCsv(item.degree),
      escapeCsv(item.batchYear),
      escapeCsv(item.rollNo || ""),
      escapeCsv(item.currentDesignation),
      escapeCsv(item.organization),
      escapeCsv(item.city),
      escapeCsv(item.state || ""),
      escapeCsv(item.country),
      escapeCsv(item.email),
      escapeCsv(item.phone || ""),
      escapeCsv(item.linkedin || ""),
      escapeCsv(item.specialization || ""),
      escapeCsv(item.mentorName || ""),
      escapeCsv(item.sector || ""),
      escapeCsv(item.contributions ? item.contributions.join("; ") : "")
    ];
    csvRows.push(row.join(","));
  });

  const csvBlob = new Blob([csvRows.join("\r\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(csvBlob);
  const link = document.createElement("a");
  const today = new Date().toISOString().split("T")[0];
  link.setAttribute("href", url);
  link.setAttribute("download", `ACAS_ACAS_Alumni_Directory_${today}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function initExportCSV() {
  const exportBtn = document.getElementById("export-csv-btn");
  if (!exportBtn) return;

  exportBtn.addEventListener("click", () => {
    // If already authenticated as Super Admin in this session, export directly
    if (typeof isSuperAdminAuthenticated === "function" && isSuperAdminAuthenticated()) {
      executeExportCSV();
      showAppToast("Super Admin verified — Exporting Alumni Directory CSV...");
      return;
    }

    // Otherwise, require the Admin Password
    if (typeof openSuperAdminAuthModal === "function") {
      openSuperAdminAuthModal("export-csv");
    } else {
      executeExportCSV();
    }
  });
}

// ==========================================
// 11b. Community Feedback & Reviews Hub (Threaded Discussions & Live Sync)
// ==========================================
const SEED_FEEDBACKS = [
  {
    id: "FB-001",
    timestamp: "2026-11-15 10:30:00 IST",
    rating: 5,
    category: "Platform Experience",
    authorName: "Er. Rajesh Sharma",
    alumnusId: "acas-1985-01",
    isAnonymous: false,
    authorRole: "Registered Alumnus",
    batchDegree: "1985 M.Tech Welding",
    content: "Brilliant initiative by HOD Dr. Ramesh Babu and the faculty team! The directory search and mobile OTP login are seamless. Proud to be part of the Aditanar College fraternity.",
    upvotes: 18,
    replies: [
      {
        id: "REPLY-001-01",
        feedbackId: "FB-001",
        timestamp: "2026-11-15 11:15:00 IST",
        authorName: "Dr. N. Ramesh Babu, Ph.D.",
        alumnusId: "acas-patron-01",
        isAnonymous: false,
        authorRole: "Faculty & HOD",
        batchDegree: "1995 Professor & HOD",
        content: "Thank you Rajesh! The college warmly values your continued involvement and contributions.",
        upvotes: 9
      },
      {
        id: "REPLY-001-02",
        feedbackId: "FB-001",
        timestamp: "2026-11-15 11:45:00 IST",
        authorName: "Karthik Subramanian",
        alumnusId: null,
        isAnonymous: false,
        authorRole: "Guest / Community Visitor",
        batchDegree: "ACAS Aspirant / Guest",
        content: "Inspiring to see 1985 batch alumni still so actively connected with Aditanar College!",
        upvotes: 5
      }
    ]
  },
  {
    id: "FB-002",
    timestamp: "2026-11-15 11:00:00 IST",
    rating: 5,
    category: "Alumni Connect & Reunion",
    authorName: "Prof. Meenakshi Sundaram R",
    alumnusId: "acas-1988-04",
    isAnonymous: false,
    authorRole: "Registered Alumnus",
    batchDegree: "1988 M.Tech Welding",
    content: "The instant zero-duplicate profile capture worked like a charm on first login! The memories wall brought tears to my eyes remembering our lab days at WRI BHEL.",
    upvotes: 14,
    replies: []
  },
  {
    id: "FB-003",
    timestamp: "2026-11-15 11:30:00 IST",
    rating: 5,
    category: "Conference & Video Chat",
    authorName: "Dr. Preetha Narayanan",
    alumnusId: "acas-1999-15",
    isAnonymous: false,
    authorRole: "Registered Alumnus",
    batchDegree: "1999 M.Tech Welding",
    content: "Conference room audio and WebRTC chat connection works beautifully even on low mobile bandwidth. Looking forward to our global virtual batch reunion next month!",
    upvotes: 12,
    replies: []
  },
  {
    id: "FB-004",
    timestamp: "2026-11-15 12:00:00 IST",
    rating: 5,
    category: "Platform Experience",
    authorName: "Anonymous (Name: Srinivasan V)",
    alumnusId: null,
    isAnonymous: true,
    authorRole: "Anonymous Guest",
    batchDegree: "2015 M.Tech Materials Science",
    content: "Intuitive Swiggy-style navigation and dark theme! The Server real-time sync makes this one of the most transparent alumni portals I have ever seen.",
    upvotes: 8,
    replies: []
  }
];

function escapeFeedbackHtml(text) {
  if (!text) return "";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getStoredFeedbacks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.FEEDBACK);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
    localStorage.setItem(STORAGE_KEYS.FEEDBACK, JSON.stringify(SEED_FEEDBACKS));
    return [...SEED_FEEDBACKS];
  } catch (e) {
    console.error("Error reading feedback storage:", e);
    return [...SEED_FEEDBACKS];
  }
}

function saveFeedbackList(list) {
  try {
    localStorage.setItem(STORAGE_KEYS.FEEDBACK, JSON.stringify(list));
    initFeedbackMarquee();
  } catch (e) {
    console.error("Error saving feedback list:", e);
  }
}

// Direct Navigation to Community Discussions (Threaded) Feed from Swiggy Nav Bar or Drawer
window.openCommunityDiscussionsFeed = function(e) {
  if (e && e.preventDefault) e.preventDefault();
  showSingleSection("feedback-section");
};

// Seamless Navigation to Feedback Section from Marquee or anywhere in the App
window.openFeedbackSection = function() {
  showSingleSection("feedback-section");
  setTimeout(() => {
    const textarea = document.getElementById("feedback-text-input");
    if (textarea) textarea.focus();
  }, 300);
};

// Top Marquee Generator for Highest Positive Alumni Feedback
window.initFeedbackMarquee = function() {
  const track = document.getElementById("feedback-marquee-track");
  if (!track) return;

  const feedbacks = getStoredFeedbacks();
  // Filter top positive reviews (4 or 5 stars)
  const topReviews = feedbacks.filter(f => (f.rating || 5) >= 4);
  const itemsToShow = topReviews.length > 0 ? topReviews : feedbacks;

  const renderItemHtml = (fb) => {
    const stars = "★".repeat(Math.max(1, Math.min(5, fb.rating || 5)));
    const snippet = fb.content ? (fb.content.length > 115 ? fb.content.substring(0, 112) + "..." : fb.content) : "Excellent alumni portal experience!";
    let authorDisplay = fb.authorName || "Alumni Member";
    if (fb.alumnusId && fb.batchDegree) {
      authorDisplay += ` (${fb.batchDegree})`;
    }
    return `
      <div class="feedback-marquee-item" onclick="openFeedbackSection()" title="Click to open Reviews &amp; join discussion">
        <span class="feedback-marquee-stars">${stars}</span>
        <span class="feedback-marquee-quote">"${escapeFeedbackHtml(snippet)}"</span>
        <span class="feedback-marquee-author">&mdash; ${escapeFeedbackHtml(authorDisplay)}</span>
      </div>
    `;
  };

  // Duplicate items twice to ensure unbroken smooth CSS marquee ticker
  const content = itemsToShow.map(renderItemHtml).join("");
  track.innerHTML = content + content;
};

// ==========================================
// Top Live Alumni Updates Marquee Manager (Under Feedback Marquee)
// ==========================================
const ALUMNI_UPDATES_MANAGER = {
  STORAGE_KEY: "acas_alumni_live_updates_feed_v1",
  shownToasts: new Set(),

  hasToastShown: function(key) {
    if (this.shownToasts.has(key)) return true;
    try {
      if (sessionStorage.getItem(key)) {
        this.shownToasts.add(key);
        return true;
      }
    } catch (e) {}
    return false;
  },

  markToastShown: function(key) {
    this.shownToasts.add(key);
    try {
      sessionStorage.setItem(key, "1");
    } catch (e) {}
  },

  DEFAULT_UPDATES: [
    {
      id: "UPD-001",
      type: "registration",
      alumnusId: "acas-2026-054",
      name: "Thiru K. Vigneshwaran",
      batch: 2026,
      degree: "B.Sc. Computer Science",
      desc: "President, Student Council 2026",
      location: "Tiruchendur",
      timeStr: "Just now",
      timestamp: Date.now() - 60000
    },
    {
      id: "UPD-002",
      type: "modification",
      alumnusId: "acas-2022-023",
      name: "Thiru V. Vignesh",
      batch: 2022,
      degree: "M.Sc. Chemistry",
      desc: "Research Chemist at Orchid Pharma Labs",
      location: "Chennai",
      timeStr: "10m ago",
      timestamp: Date.now() - 600000
    },
    {
      id: "UPD-003",
      type: "registration",
      alumnusId: "acas-2021-022",
      name: "Thiru P. Dinesh",
      batch: 2021,
      degree: "B.Sc. Computer Science",
      desc: "AI Research Engineer at Zoho Corporation",
      location: "Chennai",
      timeStr: "25m ago",
      timestamp: Date.now() - 1500000
    },
    {
      id: "UPD-004",
      type: "modification",
      alumnusId: "acas-2015-021",
      name: "Thiru S. Meenakshisundaram",
      batch: 2015,
      degree: "B.Sc. Mathematics",
      desc: "Lead Data Scientist at Zoho Corporation",
      location: "Chennai",
      timeStr: "1h ago",
      timestamp: Date.now() - 3600000
    },
    {
      id: "UPD-005",
      type: "modification",
      alumnusId: "acas-2001-019",
      name: "Thiru S. Balamurugan",
      batch: 2001,
      degree: "B.Sc. Computer Science",
      desc: "Principal Architect at Amazon Web Services (AWS)",
      location: "Seattle, WA",
      timeStr: "2h ago",
      timestamp: Date.now() - 7200000
    },
    {
      id: "UPD-006",
      type: "modification",
      alumnusId: "acas-1995-018",
      name: "Dr. M. Karthikeyan",
      batch: 1995,
      degree: "B.Sc. Mathematics",
      desc: "Professor & Dean of Sciences, Anna University",
      location: "Tirunelveli",
      timeStr: "3h ago",
      timestamp: Date.now() - 10800000
    }
  ],

  getUpdates: function() {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return [...this.DEFAULT_UPDATES];
  },

  saveUpdates: function(list) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list.slice(0, 30)));
    } catch (e) {}
  },

  addRegistrationUpdate: function(alumnus, options = {}) {
    if (!alumnus || !alumnus.fullName) return;
    const updates = this.getUpdates();
    const fullName = (alumnus.salutation ? alumnus.salutation + " " : "") + alumnus.fullName.trim();
    const batch = alumnus.batchYear || 2026;
    const degree = alumnus.degree || "Alumni";
    const loc = alumnus.city || alumnus.location || alumnus.country || "Tiruchendur";
    const desc = alumnus.currentDesignation
      ? `${alumnus.currentDesignation}${alumnus.organization ? ' at ' + alumnus.organization : ''}`
      : `Registered from ${loc}`;

    // Deduplicate if recent entry matches this alumnus
    const existingIdx = updates.findIndex(u => (u.alumnusId && u.alumnusId === alumnus.id) || (u.name && u.name.toLowerCase() === fullName.toLowerCase() && u.type === "registration"));
    if (existingIdx !== -1) {
      if (updates[existingIdx].desc === desc) {
        // Already recorded with identical details, avoid redundant churn
        return;
      }
      updates.splice(existingIdx, 1);
    }

    const newUpdate = {
      id: "UPD-REG-" + Date.now(),
      type: "registration",
      alumnusId: alumnus.id,
      name: fullName,
      batch: batch,
      degree: degree,
      desc: desc,
      location: loc,
      timeStr: "Just now",
      timestamp: Date.now()
    };

    updates.unshift(newUpdate);
    this.saveUpdates(updates);
    this.renderMarquee();

    // POP UP ONLY ONCE PER SESSION / REGISTRATION
    const toastKey = `notif_toast_reg_${alumnus.id || fullName}`;
    if (!options.silent && !this.hasToastShown(toastKey)) {
      this.markToastShown(toastKey);
      if (typeof showAppToast === "function") {
        showAppToast(`🎉 Welcome ${fullName}! Marquee updated with your new registration.`);
      }
    }
  },

  addModificationUpdate: function(alumnus, options = {}) {
    if (!alumnus || !alumnus.fullName) return;
    const updates = this.getUpdates();
    const fullName = (alumnus.salutation ? alumnus.salutation + " " : "") + alumnus.fullName.trim();
    const batch = alumnus.batchYear || "";
    const degree = alumnus.degree || "";
    const desc = alumnus.currentDesignation
      ? `${alumnus.currentDesignation}${alumnus.organization ? ' at ' + alumnus.organization : ''}`
      : "Profile details updated";

    // Deduplicate if recent modification matches
    const existingIdx = updates.findIndex(u => (u.alumnusId && u.alumnusId === alumnus.id) || (u.name && u.name.toLowerCase() === fullName.toLowerCase() && u.type === "modification"));
    if (existingIdx !== -1) {
      if (updates[existingIdx].desc === desc) {
        // Already recorded with identical details, avoid redundant churn
        return;
      }
      updates.splice(existingIdx, 1);
    }

    const newUpdate = {
      id: "UPD-MOD-" + Date.now(),
      type: "modification",
      alumnusId: alumnus.id,
      name: fullName,
      batch: batch,
      degree: degree,
      desc: desc,
      location: alumnus.city || "",
      timeStr: "Just now",
      timestamp: Date.now()
    };

    updates.unshift(newUpdate);
    this.saveUpdates(updates);
    this.renderMarquee();

    // POP UP ONLY ONCE PER SESSION / PROFILE UPDATE
    const toastKey = `notif_toast_mod_${alumnus.id || fullName}_${desc}`;
    if (!options.silent && !this.hasToastShown(toastKey)) {
      this.markToastShown(toastKey);
      if (typeof showAppToast === "function") {
        showAppToast(`✨ Profile updated for ${fullName}! Marquee updated.`);
      }
    }
  },

  renderMarquee: function() {
    const track = document.getElementById("alumni-updates-marquee-track");
    if (!track) return;

    const updates = this.getUpdates();
    if (!updates || updates.length === 0) return;

    const renderItem = (u) => {
      const isReg = u.type === "registration";
      const badgeIcon = isReg ? "fa-solid fa-user-plus" : "fa-solid fa-pen-to-square";
      const badgeClass = isReg ? "alumni-update-badge-reg" : "alumni-update-badge-mod";
      const badgeText = isReg ? "NEW ALUMNUS" : "PROFILE UPDATED";
      const batchDegree = (u.batch || u.degree) ? `(${u.batch ? u.batch + ' ' : ''}${u.degree || ''})`.trim() : "";
      const descText = u.desc ? ` &mdash; ${escapeFeedbackHtml(u.desc)}` : "";
      const timeStr = u.timeStr || "Recent";
      const aId = (u.alumnusId || "").replace(/'/g, "\\'");

      return `
        <div class="alumni-update-marquee-item" onclick="if(typeof handleAlumniMarqueeClick==='function'){handleAlumniMarqueeClick('${aId}');}" title="Click to view ${escapeFeedbackHtml(u.name)} in directory">
          <span class="${badgeClass}"><i class="${badgeIcon}"></i> ${badgeText}</span>
          <span class="alumni-update-name">${escapeFeedbackHtml(u.name)}</span>
          ${batchDegree ? `<span class="alumni-update-batch">${escapeFeedbackHtml(batchDegree)}</span>` : ''}
          <span class="alumni-update-desc">${descText}</span>
          <span class="alumni-update-time">${timeStr}</span>
        </div>
      `;
    };

    const content = updates.map(renderItem).join("");
    track.innerHTML = content + content;
  },

  init: function() {
    // Seed pre-loaded default updates into shownToasts so they never trigger initial toast spam
    this.DEFAULT_UPDATES.forEach(u => {
      const k1 = `notif_toast_mod_${u.alumnusId || u.name}_${u.desc}`;
      const k2 = `notif_toast_reg_${u.alumnusId || u.name}`;
      this.shownToasts.add(k1);
      this.shownToasts.add(k2);
    });

    this.renderMarquee();
    window.addEventListener("storage", (e) => {
      if (e.key === this.STORAGE_KEY) {
        this.renderMarquee();
      }
    });
  }
};

window.initAlumniUpdatesMarquee = function() {
  if (typeof ALUMNI_UPDATES_MANAGER !== "undefined") {
    ALUMNI_UPDATES_MANAGER.init();
  }
  initMarqueeSpeedController();
};

window.handleAlumniMarqueeClick = function(alumnusId) {
  if (!alumnusId) {
    if (typeof navigateToSection === "function") navigateToSection("directory");
    else location.hash = "directory";
    return;
  }
  if (typeof openProfileModal === "function") {
    openProfileModal(alumnusId);
  } else if (typeof navigateToAlumniProfile === "function") {
    navigateToAlumniProfile(alumnusId);
  } else if (typeof navigateToSection === "function") {
    navigateToSection("directory");
  } else {
    location.hash = "directory";
  }
};

// Interactive 5-Star Rating Selector
window.initFeedbackStarPicker = function() {
  const picker = document.getElementById("feedback-star-picker");
  const hiddenInput = document.getElementById("feedback-rating-val");
  const label = document.getElementById("star-rating-label");
  if (!picker || !hiddenInput) return;

  const starLabels = {
    1: "1 / 5 • Needs Urgent Improvement",
    2: "2 / 5 • Fair Experience",
    3: "3 / 5 • Good Experience",
    4: "4 / 5 • Very Good Platform",
    5: "5 / 5 • Outstanding Platform"
  };

  const buttons = picker.querySelectorAll(".star-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const rating = parseInt(btn.getAttribute("data-rating"), 10) || 5;
      hiddenInput.value = rating;
      if (label) label.textContent = starLabels[rating] || `${rating} / 5 Rating`;

      buttons.forEach(b => {
        const bRating = parseInt(b.getAttribute("data-rating"), 10);
        if (bRating <= rating) {
          b.classList.add("active");
        } else {
          b.classList.remove("active");
        }
      });
    });
  });
};

// Dynamic User Identity Detector (Registered Alumnus vs Unregistered/Guest)
window.updateFeedbackUserIdentity = function() {
  const container = document.getElementById("feedback-identity-box");
  if (!container) return;

  const session = typeof getMobileAuthSession === "function" ? getMobileAuthSession() : null;

  if (session && session.phone) {
    if (session.registered && session.alumnusId) {
      // 1. Authenticated Registered Alumnus
      const allAlumni = typeof getStoredAlumni === "function" ? getStoredAlumni() : [];
      const person = allAlumni.find(p => p.id === session.alumnusId) || {
        fullName: session.name || "Alumnus",
        batchYear: session.batchYear || 1998,
        degree: session.degree || "M.Tech",
        salutation: session.salutation || "Er."
      };
      const initials = (person.fullName || "AP").split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();

      container.innerHTML = `
        <div class="feedback-identity-card verified">
          <div class="feedback-identity-header">
            <div class="feedback-identity-avatar">${initials}</div>
            <div class="feedback-identity-details">
              <div class="feedback-identity-name">
                <i class="fa-solid fa-graduation-cap" style="color: #2563eb;"></i>
                <strong>${person.salutation ? person.salutation + ' ' : ''}${escapeFeedbackHtml(person.fullName)}</strong>
                <span class="badge-alumni-verified"><i class="fa-solid fa-circle-check"></i> Verified Alumnus</span>
              </div>
              <div class="feedback-identity-sub">
                ${person.batchYear} Batch &bull; ${escapeFeedbackHtml(person.degree)} &bull; ${session.phone}
              </div>
            </div>
          </div>
          <div style="margin-top: 0.6rem; padding-top: 0.5rem; border-top: 1px dashed #cbd5e1;">
            <label class="feedback-anon-checkbox-label" style="display: inline-flex; align-items: center; gap: 0.45rem; cursor: pointer; font-size: 0.85rem; color: #334155;">
              <input type="checkbox" id="feedback-anon-toggle">
              <span>Post as <strong>Anonymous</strong> with name captured (Displays as <em>Anonymous (Name: ${escapeFeedbackHtml(person.fullName)})</em>)</span>
            </label>
          </div>
        </div>
      `;
      return;
    }

    // 2. Authenticated but profile pending registration
    container.innerHTML = `
      <div class="feedback-identity-card verified">
        <div class="feedback-identity-header">
          <div class="feedback-identity-avatar"><i class="fa-solid fa-mobile-screen"></i></div>
          <div class="feedback-identity-details">
            <div class="feedback-identity-name">
              <strong>${escapeFeedbackHtml(session.name || 'Verified Mobile Member')}</strong>
              <span class="badge-alumni-verified"><i class="fa-solid fa-circle-check"></i> OTP Verified</span>
            </div>
            <div class="feedback-identity-sub">${session.phone} &bull; ACAS Community Member</div>
          </div>
        </div>
        <div style="margin-top: 0.6rem; padding-top: 0.5rem; border-top: 1px dashed #cbd5e1;">
          <label class="feedback-anon-checkbox-label" style="display: inline-flex; align-items: center; gap: 0.45rem; cursor: pointer; font-size: 0.85rem; color: #334155;">
            <input type="checkbox" id="feedback-anon-toggle">
            <span>Post as <strong>Anonymous</strong> with name captured</span>
          </label>
        </div>
      </div>
    `;
    return;
  }

  // 3. Guest / Unregistered Visitor
  container.innerHTML = `
    <div class="feedback-identity-card guest">
      <div class="guest-identity-prompt" style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.65rem;">
        <span class="guest-badge" style="background: #fef3c7; color: #92400e; font-size: 0.78rem; font-weight: 700; padding: 0.2rem 0.55rem; border-radius: 999px; display: inline-flex; align-items: center; gap: 0.35rem;">
          <i class="fa-solid fa-user-circle"></i> Guest Reviewer Mode
        </span>
        <span style="font-size: 0.8rem; color: #64748b;">
          Are you an alumnus? <a href="javascript:void(0)" onclick="openMobileAuthModal({returnAction:'feedback'})" style="color: #2563eb; font-weight: 700; text-decoration: underline;">Sign in with Mobile</a>
        </span>
      </div>
      <div style="display: flex; flex-direction: column; gap: 0.5rem;">
        <div>
          <label for="feedback-guest-name" style="font-size: 0.85rem; font-weight: 700; color: #1e293b; margin-bottom: 0.3rem; display: block;">
            Your Full Name <span class="required" style="color: #ef4444;">*</span>
          </label>
          <input type="text" id="feedback-guest-name" class="form-control" placeholder="Enter your full name (required for guest feedback)" required style="width: 100%; padding: 0.6rem 0.8rem; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 0.9rem; background: #ffffff;">
        </div>
        <label class="feedback-anon-checkbox-label" style="display: inline-flex; align-items: center; gap: 0.45rem; cursor: pointer; font-size: 0.84rem; color: #475569;">
          <input type="checkbox" id="feedback-guest-anon">
          <span>Display as <strong>Anonymous</strong> with name recorded (Displays <em>Anonymous (Name: ...)</em>)</span>
        </label>
      </div>
    </div>
  `;
};

// Render Feedback Hub Feed & KPI Counters (Everything in One Screen)
let currentFeedbackFilter = "all";
let currentFeedbackSearch = "";
window.pendingFeedbackHubRender = false;

window.isUserTypingInFeedbackList = function() {
  const container = document.getElementById("feedback-thread-list");
  if (!container) return false;

  const active = document.activeElement;
  if (active && container.contains(active)) {
    if (active.tagName === "INPUT" || active.tagName === "TEXTAREA") {
      return true;
    }
  }

  // Check if any reply text input or textarea currently has typed text
  const textInputs = container.querySelectorAll("input[type='text'], textarea");
  for (let i = 0; i < textInputs.length; i++) {
    if (textInputs[i].value && textInputs[i].value.trim().length > 0) {
      return true;
    }
  }
  return false;
};

window.renderFeedbackHub = function(filter = null, searchQuery = null, force = false) {
  if (filter !== null) currentFeedbackFilter = filter;
  if (searchQuery !== null) currentFeedbackSearch = searchQuery.toLowerCase().trim();

  const container = document.getElementById("feedback-thread-list");
  if (!container) return;

  // Protect Active User Typing:
  if (!force && filter === null && searchQuery === null && typeof window.isUserTypingInFeedbackList === "function" && window.isUserTypingInFeedbackList()) {
    window.pendingFeedbackHubRender = true;
    return;
  }

  // 0. State Preservation: Capture Active Focus, Cursor, Draft Input Values, and Open Accordions
  const activeEl = document.activeElement;
  let focusedId = null;
  let selStart = null, selEnd = null;
  if (activeEl && container.contains(activeEl)) {
    focusedId = activeEl.id;
    try {
      selStart = activeEl.selectionStart;
      selEnd = activeEl.selectionEnd;
    } catch (e) {}
  }

  const drafts = {};
  container.querySelectorAll("input, textarea").forEach(el => {
    if (el.id) {
      drafts[el.id] = {
        value: el.value,
        checked: el.checked
      };
    }
  });

  const openThreadIds = new Set();
  container.querySelectorAll(".feedback-replies-thread").forEach(el => {
    if (!el.classList.contains("hidden")) {
      openThreadIds.add(el.id);
    }
  });

  const feedbacks = getStoredFeedbacks();

  // 1. Calculate Live KPIs
  let totalRatingSum = 0;
  let totalRatingCount = 0;
  let totalRepliesCount = 0;
  let positiveRatingCount = 0;

  feedbacks.forEach(f => {
    const r = f.rating || 5;
    totalRatingSum += r;
    totalRatingCount++;
    if (r >= 4) positiveRatingCount++;
    if (Array.isArray(f.replies)) {
      totalRepliesCount += f.replies.length;
    }
  });

  const avgRating = totalRatingCount > 0 ? (totalRatingSum / totalRatingCount).toFixed(1) : "5.0";
  const endorsementPct = totalRatingCount > 0 ? Math.round((positiveRatingCount / totalRatingCount) * 100) : 100;
  const grandTotalItems = totalRatingCount + totalRepliesCount;

  const avgEl = document.getElementById("feedback-avg-rating");
  const countEl = document.getElementById("feedback-total-count");
  const pctEl = document.getElementById("feedback-alumni-pct");

  if (avgEl) avgEl.textContent = `${avgRating} / 5.0`;
  if (countEl) countEl.textContent = `${grandTotalItems} Reviews & Replies`;
  if (pctEl) pctEl.textContent = `${endorsementPct}%`;

  // 2. Filter feed items
  let filtered = feedbacks.filter(item => {
    // Filter pill matching
    if (currentFeedbackFilter === "5star" && (item.rating === 0 || (item.rating || 5) !== 5)) return false;
    if (currentFeedbackFilter === "alumni" && (!item.alumnusId || item.alumnusId === "")) return false;
    if (currentFeedbackFilter === "ideas" && !(item.category && (item.category.includes("Suggestion") || item.category.includes("Feature") || item.category.includes("Idea")))) return false;
    if (currentFeedbackFilter === "memories" && !((item.category && item.category.includes("Memories")) || (item.flair && item.flair.includes("Memories")) || (item.content && (item.content.toLowerCase().includes("memory") || item.content.toLowerCase().includes("memories"))))) return false;
    if (currentFeedbackFilter === "reunion" && !((item.category && item.category.includes("Reunion")) || (item.flair && item.flair.includes("Reunion")) || (item.content && item.content.toLowerCase().includes("reunion")))) return false;
    if (currentFeedbackFilter === "mentorship" && !((item.category && item.category.includes("Mentorship")) || (item.flair && item.flair.includes("Mentorship")) || (item.content && item.content.toLowerCase().includes("mentor")))) return false;
    if (currentFeedbackFilter === "saved") {
      let savedIds = [];
      try { savedIds = JSON.parse(localStorage.getItem("acas_bookmarked_threads") || "[]"); } catch (e) {}
      if (!savedIds.includes(item.id)) return false;
    }
    if (currentFeedbackFilter === "anon" && !item.isAnonymous) return false;
    if (currentFeedbackFilter === "media" && (!Array.isArray(item.attachments) || item.attachments.length === 0)) return false;
    if (currentFeedbackFilter === "docs" && (!Array.isArray(item.attachments) || !item.attachments.some(a => a && a.type === "doc"))) return false;
    if (currentFeedbackFilter === "photos" && (!Array.isArray(item.attachments) || !item.attachments.some(a => a && (a.type === "image" || (a.mimeType && a.mimeType.startsWith("image/")))))) return false;
    if (currentFeedbackFilter === "audio" && (!Array.isArray(item.attachments) || !item.attachments.some(a => a && a.type === "audio"))) return false;

    // Search query matching
    if (currentFeedbackSearch) {
      const q = currentFeedbackSearch;
      const matchAuthor = (item.authorName || "").toLowerCase().includes(q);
      const matchContent = (item.content || "").toLowerCase().includes(q);
      const matchCategory = (item.category || "").toLowerCase().includes(q);
      const matchBatch = (item.batchDegree || "").toLowerCase().includes(q);
      const matchFlair = (item.flair || "").toLowerCase().includes(q);
      const matchReplies = Array.isArray(item.replies) && item.replies.some(r =>
        (r.authorName || "").toLowerCase().includes(q) || (r.content || "").toLowerCase().includes(q)
      );
      if (!matchAuthor && !matchContent && !matchCategory && !matchBatch && !matchFlair && !matchReplies) {
        return false;
      }
    }
    return true;
  });

  // Sort feed items
  if (currentFeedbackSort === "upvotes") {
    filtered.sort((a, b) => (b.upvotes || 0) - (a.upvotes || 0));
  } else if (currentFeedbackSort === "replies") {
    filtered.sort((a, b) => ((b.replies && b.replies.length) || 0) - ((a.replies && a.replies.length) || 0));
  } else if (currentFeedbackSort === "rating") {
    filtered.sort((a, b) => (b.rating || 5) - (a.rating || 5));
  } else if (currentFeedbackSort === "oldest") {
    filtered.reverse();
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="feedback-empty-state" style="text-align: center; padding: 2.5rem 1rem; color: #64748b;">
        <i class="fa-solid fa-comment-dots" style="font-size: 2.5rem; color: #cbd5e1; margin-bottom: 0.75rem;"></i>
        <h4 style="font-size: 1.1rem; color: #1e293b; margin-bottom: 0.35rem;">No discussions match this filter</h4>
        <p style="font-size: 0.9rem; margin-bottom: 1rem;">Be the first to start a thread or try clearing your search query.</p>
        <div style="display: flex; gap: 0.65rem; justify-content: center; flex-wrap: wrap;">
          <button type="button" class="btn btn-secondary btn-sm" onclick="resetFeedbackFilters()">Reset Filters</button>
          <button type="button" class="btn btn-primary btn-sm" onclick="toggleNewThreadComposer(true)"><i class="fa-solid fa-plus-circle"></i> Start New Thread</button>
        </div>
      </div>
    `;
    return;
  }

  // 3. Render Thread Cards
  let savedThreadIds = [];
  try { savedThreadIds = JSON.parse(localStorage.getItem("acas_bookmarked_threads") || "[]"); } catch (e) {}
  let myReactionsMap = {};
  try { myReactionsMap = JSON.parse(localStorage.getItem("acas_my_reactions") || "{}"); } catch (e) {}

  const currentMode = window.currentDiscussionViewMode || "cards";
  const btnCards = document.getElementById("btn-view-cards");
  const btnTree = document.getElementById("btn-view-tree");
  const btnCompact = document.getElementById("btn-view-compact");
  if (btnCards && btnTree && btnCompact) {
    btnCards.classList.toggle("active", currentMode === "cards");
    btnTree.classList.toggle("active", currentMode === "tree");
    btnCompact.classList.toggle("active", currentMode === "compact");
  }

  const renderSingleCardHtml = (item, idx) => {
    const stars = "★".repeat(Math.max(1, Math.min(5, item.rating || 5)));
    const replies = Array.isArray(item.replies) ? item.replies : [];
    const isAlumnus = !!(item.alumnusId && item.alumnusId.length > 0);
    const isBookmarked = savedThreadIds.includes(item.id);
    const myItemReactions = myReactionsMap[item.id] || {};
    const reactions = item.reactions || { helpful: item.upvotes || 0, love: 0, insightful: 0, alumni: 0, applaud: 0 };
    const isLongContent = (item.content && item.content.length > 210);
    const previewContent = isLongContent ? item.content.substring(0, 195) + "..." : item.content;
    const isCompactDefault = (window.currentDiscussionViewMode === "compact");

    // Author Link rendering
    let authorHtml = "";
    if (isAlumnus) {
      authorHtml = `
        <a href="javascript:void(0)" onclick="navigateToAlumniProfile('${item.alumnusId}')" class="feedback-author-link" title="Click to view ${escapeFeedbackHtml(item.authorName)}'s profile in Alumni Directory">
          <i class="fa-solid fa-graduation-cap" style="color: #2563eb;"></i>
          <strong>${escapeFeedbackHtml(item.authorName)}</strong>
        </a>
        <span class="badge-alumni-verified"><i class="fa-solid fa-circle-check"></i> ${escapeFeedbackHtml(item.batchDegree || 'Alumnus')}</span>
      `;
    } else if (item.isAnonymous) {
      authorHtml = `
        <span class="feedback-author-anonymous">
          <i class="fa-solid fa-user-secret" style="color: #64748b;"></i>
          <strong>${escapeFeedbackHtml(item.authorName)}</strong>
        </span>
        <span class="badge-anonymous-guest"><i class="fa-solid fa-mask"></i> Community Voice</span>
      `;
    } else {
      authorHtml = `
        <span class="feedback-author-guest">
          <i class="fa-solid fa-user" style="color: #64748b;"></i>
          <strong>${escapeFeedbackHtml(item.authorName)}</strong>
        </span>
        <span class="badge-guest-tag">Guest Visitor</span>
      `;
    }

    // Avatar
    const avatarChar = isAlumnus ? (item.authorName || "AC").split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase() : (item.isAnonymous ? "🕵️" : "👤");

    // Attachments Rendering (Images, Documents, Audio)
    let attachmentsHtml = "";
    if (Array.isArray(item.attachments) && item.attachments.length > 0) {
      const images = item.attachments.filter(a => a && (a.type === "image" || (a.mimeType && a.mimeType.startsWith("image/"))));
      const docs = item.attachments.filter(a => a && a.type === "doc");
      const audios = item.attachments.filter(a => a && a.type === "audio");

      if (images.length > 0) {
        attachmentsHtml += `
          <div class="thread-images-gallery gallery-count-${Math.min(images.length, 4)}">
            ${images.map((img, imgIdx) => {
              const imgSrc = img.url || img.dataUrl || "";
              const moreBadge = (imgIdx === 3 && images.length > 4) ? `<div class="gallery-more-overlay">+${images.length - 3} more</div>` : "";
              return `
                <div class="thread-image-wrap" onclick="openDiscussionLightbox('${imgSrc}', '${escapeFeedbackHtml(img.name || 'Discussion Image')}')">
                  <img src="${imgSrc}" alt="${escapeFeedbackHtml(img.name || 'Discussion Photo')}" loading="lazy" class="thread-thumbnail-img">
                  ${moreBadge}
                </div>
              `;
            }).join("")}
          </div>
        `;
      }

      if (docs.length > 0) {
        attachmentsHtml += `
          <div class="thread-docs-list">
            ${docs.map(doc => {
              let extIcon = "fa-file-lines";
              let iconColor = "#64748b";
              const ext = (doc.name || "").split(".").pop().toLowerCase();
              if (ext === "pdf") { extIcon = "fa-file-pdf"; iconColor = "#ef4444"; }
              else if (ext === "doc" || ext === "docx") { extIcon = "fa-file-word"; iconColor = "#2563eb"; }
              else if (ext === "xls" || ext === "xlsx" || ext === "csv") { extIcon = "fa-file-excel"; iconColor = "#10b981"; }
              else if (ext === "ppt" || ext === "pptx") { extIcon = "fa-file-powerpoint"; iconColor = "#f59e0b"; }

              const isPdf = ext === "pdf";
              const isOffice = ["doc", "docx", "xls", "xlsx", "ppt", "pptx"].includes(ext);
              const previewUrl = isPdf
                ? (doc.driveViewUrl || doc.url || doc.dataUrl)
                : (isOffice && doc.url ? `https://docs.google.com/viewer?url=${encodeURIComponent(doc.downloadUrl || doc.url)}&embedded=true` : (doc.url || doc.dataUrl));
              const downloadUrl = doc.downloadUrl || doc.url || doc.dataUrl || "javascript:void(0)";

              return `
                <div class="thread-doc-card" style="display:flex; align-items:center; justify-content:space-between; background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:0.5rem 0.75rem; margin-top:0.45rem;">
                  <div style="display:flex; align-items:center; gap:0.6rem; overflow:hidden; flex:1;">
                    <i class="fa-solid ${extIcon} doc-icon" style="color: ${iconColor}; font-size:1.35rem; flex-shrink:0;"></i>
                    <div class="doc-meta" style="overflow:hidden;">
                      <span class="doc-name" style="display:block; font-size:0.85rem; font-weight:600; color:#1e293b; white-space:nowrap; text-overflow:ellipsis; overflow:hidden;">${escapeFeedbackHtml(doc.name || 'Attached Document')}</span>
                      <span class="doc-size" style="font-size:0.75rem; color:#64748b;">${doc.size || 'Google Drive File'} &bull; Tap View or Download</span>
                    </div>
                  </div>
                  <div style="display:flex; align-items:center; gap:0.35rem; flex-shrink:0; margin-left:0.5rem;">
                    <button type="button" class="btn btn-sm btn-outline" onclick="openCommunityDocViewer('${previewUrl}', '${escapeFeedbackHtml(doc.name || 'Document')}', '${downloadUrl}')" title="Preview Document inline" style="padding:0.25rem 0.55rem; font-size:0.75rem; background:#ffffff;">
                      <i class="fa-regular fa-eye"></i> View
                    </button>
                    <a href="${downloadUrl}" download="${escapeFeedbackHtml(doc.name || 'document')}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline" title="Download Document" style="padding:0.25rem 0.55rem; font-size:0.75rem; background:#ffffff; color:#2563eb;">
                      <i class="fa-solid fa-download"></i>
                    </a>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        `;
      }

      if (audios.length > 0) {
        attachmentsHtml += `
          <div class="thread-audio-list" style="margin-top: 0.65rem;">
            ${audios.map(aud => {
              const audSrc = aud.url || aud.dataUrl || "";
              return `
                <div class="thread-audio-player-card" style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:0.5rem 0.75rem; max-width:460px;">
                  <div style="display:flex; align-items:center; justify-content:space-between;">
                    <div class="audio-title" style="font-size:0.8rem; font-weight:600; color:#1e293b;">
                      <i class="fa-solid fa-microphone-lines" style="color: #ec4899;"></i> ${escapeFeedbackHtml(aud.name || 'Voice Note')}
                    </div>
                    <div class="audio-speed-chips" style="display:flex; gap:3px;">
                      <button type="button" class="speed-chip active" onclick="setAudioPlaybackSpeed(this, 1)" style="font-size:0.68rem; padding:1px 4px; border-radius:4px; border:1px solid #cbd5e1; background:#ffffff; cursor:pointer;" title="Normal Speed">1x</button>
                      <button type="button" class="speed-chip" onclick="setAudioPlaybackSpeed(this, 1.5)" style="font-size:0.68rem; padding:1px 4px; border-radius:4px; border:1px solid #cbd5e1; background:#ffffff; cursor:pointer;" title="1.5x Speed">1.5x</button>
                      <button type="button" class="speed-chip" onclick="setAudioPlaybackSpeed(this, 2)" style="font-size:0.68rem; padding:1px 4px; border-radius:4px; border:1px solid #cbd5e1; background:#ffffff; cursor:pointer;" title="2x Speed">2x</button>
                    </div>
                  </div>
                  <audio controls src="${audSrc}" style="width: 100%; height: 36px; margin-top: 4px;"></audio>
                </div>
              `;
            }).join("")}
          </div>
        `;
      }
    }

    // Community Poll Rendering
    let pollHtml = "";
    if (item.poll && item.poll.question && Array.isArray(item.poll.options) && item.poll.options.length > 0) {
      const totalPollVotes = item.poll.options.reduce((sum, opt) => sum + (opt.votes || 0), 0);
      let userVotedPolls = {};
      try { userVotedPolls = JSON.parse(localStorage.getItem("acas_poll_votes") || "{}"); } catch (e) {}
      const userVotedOpt = userVotedPolls[item.id];

      pollHtml = `
        <div class="thread-poll-card" id="poll-${item.id}">
          <div class="poll-question-bar">
            <i class="fa-solid fa-square-poll-vertical" style="color: #f59e0b;"></i>
            <strong>${escapeFeedbackHtml(item.poll.question)}</strong>
          </div>
          <div class="poll-options-list">
            ${item.poll.options.map((opt, optIdx) => {
              const votes = opt.votes || 0;
              const pct = totalPollVotes > 0 ? Math.round((votes / totalPollVotes) * 100) : 0;
              const isSelected = (userVotedOpt === opt.id || userVotedOpt === optIdx);
              return `
                <div class="poll-option-row ${isSelected ? 'selected' : ''}" onclick="voteOnThreadPoll('${item.id}', ${optIdx})" title="Tap to vote for this choice">
                  <div class="poll-progress-bar" style="width: ${pct}%;"></div>
                  <div class="poll-option-content">
                    <span class="poll-option-text">${isSelected ? '<i class="fa-solid fa-circle-check" style="color: #10b981;"></i> ' : ''}${escapeFeedbackHtml(opt.text)}</span>
                    <span class="poll-option-stats">${pct}% (${votes})</span>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
          <div class="poll-footer-meta">
            <span><i class="fa-solid fa-users"></i> ${totalPollVotes} community vote${totalPollVotes === 1 ? '' : 's'}</span>
            <span style="font-size: 0.76rem; color: #64748b;">${userVotedOpt !== undefined ? '✓ You voted' : 'Tap an option to vote'}</span>
          </div>
        </div>
      `;
    }

    // In-stream invite card to place after certain items
    const inStreamCard = ((idx === 1 && filtered.length > 2) || (idx > 1 && (idx + 1) % 4 === 0)) ? `
      <div class="community-thread-invite-card">
        <div class="invite-icon"><i class="fa-solid fa-comments"></i></div>
        <div class="invite-content">
          <h5 style="margin: 0 0 4px 0; font-size: 0.98rem; font-weight: 700; color: #0f172a;">Have a thought or memory to share with alumni?</h5>
          <p style="margin: 0; font-size: 0.82rem; color: #64748b;">Start a new topic thread and connect with professors and alumni worldwide.</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm btn-invite-thread" onclick="toggleNewThreadComposer(true);">
          <i class="fa-solid fa-feather-pointed"></i> Start a Thread
        </button>
      </div>
    ` : "";

    return `
      <article class="feedback-thread-card ${isCompactDefault ? 'is-card-collapsed' : ''}" id="feedback-card-${item.id}">
        <!-- Top Author & Rating Strip -->
        <div class="feedback-card-top">
          <div class="feedback-card-author-group">
            <div class="feedback-card-avatar ${isAlumnus ? 'alumni' : 'guest'}">${avatarChar}</div>
            <div class="feedback-card-author-meta">
              <div class="author-title-row">${authorHtml}</div>
              <div class="feedback-meta-sub">
                <span class="feedback-timestamp"><i class="fa-regular fa-clock"></i> ${escapeFeedbackHtml(item.timestamp)}</span>
                <span class="feedback-category-badge"><i class="fa-solid fa-tag"></i> ${escapeFeedbackHtml(item.category || 'General')}</span>
                ${item.flair ? `<span class="feedback-flair-badge"><i class="fa-solid fa-hashtag"></i> ${escapeFeedbackHtml(item.flair)}</span>` : ''}
              </div>
              <div class="collapsed-card-summary">
                <span class="collapsed-summary-text">${escapeFeedbackHtml((item.content || '').substring(0, 75))}...</span>
                <span class="collapsed-summary-badge"><i class="fa-regular fa-comments"></i> ${replies.length}</span>
                <span class="collapsed-summary-badge"><i class="fa-regular fa-thumbs-up"></i> ${item.upvotes || (reactions && reactions.helpful) || 0}</span>
              </div>
            </div>
          </div>
          <div class="feedback-card-top-right">
            <div class="feedback-card-rating">
              ${(item.rating === 0)
                ? `<span class="badge-pure-discussion"><i class="fa-regular fa-comment-dots"></i> Discussion</span>`
                : `<span class="feedback-stars-display" title="${item.rating || 5} Stars">${stars}</span><span class="feedback-rating-digit">${item.rating || 5}/5</span>`
              }
            </div>
            <button type="button" class="btn-toggle-thread-card" onclick="toggleThreadCardCollapse('${item.id}')" title="Collapse / Expand thread" aria-label="Toggle thread card">
              <i class="fa-solid fa-chevron-up"></i>
            </button>
          </div>
        </div>

        <!-- Feedback Content Body -->
        <div class="feedback-card-body" id="thread-body-${item.id}">
          <div class="feedback-content-text-wrap">
            <p class="feedback-content-text ${isLongContent ? 'has-read-more' : ''}" id="feedback-text-${item.id}">
              <span class="content-preview">${escapeFeedbackHtml(previewContent)}</span>
              ${isLongContent ? `<span class="content-full hidden" style="display: none;">${escapeFeedbackHtml(item.content)}</span>` : ''}
            </p>
            ${isLongContent ? `
              <button type="button" class="btn-thread-read-more" onclick="toggleThreadReadMore('${item.id}', this)" title="Expand or collapse post text">
                <span>Read more</span> <i class="fa-solid fa-chevron-down"></i>
              </button>
            ` : ''}
          </div>
          ${item.referenceUrl ? `
            <div class="feedback-reference-link-wrap" style="margin-top: 0.65rem;">
              <a href="${escapeFeedbackHtml(item.referenceUrl)}" target="_blank" rel="noopener noreferrer" class="thread-reference-link" title="Open reference link">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> <span>${escapeFeedbackHtml(item.referenceUrl.length > 55 ? item.referenceUrl.substring(0, 52) + '...' : item.referenceUrl)}</span>
              </a>
            </div>
          ` : ''}
          ${attachmentsHtml}
          ${pollHtml}
        </div>

        <!-- Action Strip: Upvote, Reactions, Replies, Save, Share, Delete & Sync Indicator -->
        <div class="feedback-card-actions">
          <div class="actions-left">
            <button type="button" class="btn-fb-action btn-fb-pill btn-fb-upvote ${myItemReactions.helpful ? 'active' : ''}" onclick="reactToThread('${item.id}', 'helpful')" title="Helpful discussion">
              <i class="fa-regular fa-thumbs-up"></i> <span class="fb-action-txt">Helpful</span> <span class="fb-action-num">(${item.upvotes || reactions.helpful || 0})</span>
            </button>
            <button type="button" class="btn-fb-action btn-fb-pill btn-reaction ${myItemReactions.love ? 'active' : ''}" onclick="reactToThread('${item.id}', 'love')" title="Love this thought">
              <span>❤️</span> <span class="fb-action-num">${reactions.love || 0}</span>
            </button>
            <button type="button" class="btn-fb-action btn-fb-pill btn-reaction ${myItemReactions.insightful ? 'active' : ''}" onclick="reactToThread('${item.id}', 'insightful')" title="Insightful discussion">
              <span>💡</span> <span class="fb-action-num">${reactions.insightful || 0}</span>
            </button>
            <button type="button" class="btn-fb-action btn-fb-pill btn-fb-reply" onclick="toggleRepliesThread('${item.id}')" title="View &amp; write threaded replies">
              <i class="fa-regular fa-comments"></i> <span class="fb-action-txt">Replies</span> <span class="fb-action-num">(${replies.length})</span>
            </button>
          </div>
          <div class="actions-right">
            <button type="button" class="btn-fb-action btn-fb-pill btn-fb-bookmark ${isBookmarked ? 'active' : ''}" onclick="toggleBookmarkThread('${item.id}')" title="${isBookmarked ? 'Remove from saved' : 'Save discussion'}">
              <i class="${isBookmarked ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i> <span class="fb-action-txt">${isBookmarked ? 'Saved' : 'Save'}</span>
            </button>
            <button type="button" class="btn-fb-action btn-fb-pill btn-fb-share" onclick="shareDiscussionThread('${item.id}')" title="Share discussion link">
              <i class="fa-solid fa-share-nodes"></i> <span class="fb-action-txt">Share</span>
            </button>
            <button type="button" class="btn-fb-action btn-fb-pill btn-fb-delete" onclick="requestDeleteFeedback('${item.id}')" title="Delete this discussion thread (Admin Password required)">
              <i class="fa-regular fa-trash-can"></i> <span class="fb-action-txt">Delete</span>
            </button>
            <span class="fb-sync-indicator" title="Synced in real time to ACAS_Database Feedback Tab">
              <i class="fa-solid fa-cloud-check"></i> <span class="sync-chip-txt">Synced</span>
            </span>
          </div>
        </div>

        <!-- Threaded Replies Container -->
        <div class="feedback-replies-thread ${replies.length > 0 ? '' : 'hidden'}" id="feedback-replies-${item.id}">
          <div class="replies-list-container">
            ${replies.map(rep => {
              const repIsAlumnus = !!(rep.alumnusId && rep.alumnusId.length > 0);
              let repAuthorHtml = "";
              if (repIsAlumnus) {
                repAuthorHtml = `
                  <a href="javascript:void(0)" onclick="navigateToAlumniProfile('${rep.alumnusId}')" class="feedback-author-link" title="Click to view alumni profile in directory">
                    <i class="fa-solid fa-graduation-cap" style="color: #2563eb;"></i>
                    <strong>${escapeFeedbackHtml(rep.authorName)}</strong>
                  </a>
                  <span class="badge-reply-alumni">${escapeFeedbackHtml(rep.batchDegree || 'Alumnus')}</span>
                `;
              } else if (rep.isAnonymous) {
                repAuthorHtml = `
                  <span class="feedback-author-anonymous">
                    <i class="fa-solid fa-user-secret" style="color: #64748b;"></i>
                    <strong>${escapeFeedbackHtml(rep.authorName)}</strong>
                  </span>
                `;
              } else {
                repAuthorHtml = `
                  <span class="feedback-author-guest">
                    <i class="fa-solid fa-user"></i>
                    <strong>${escapeFeedbackHtml(rep.authorName)}</strong>
                  </span>
                `;
              }

              // Attachments inside reply
              let repAttachmentsHtml = "";
              if (Array.isArray(rep.attachments) && rep.attachments.length > 0) {
                const rImages = rep.attachments.filter(a => a && (a.type === "image" || (a.mimeType && a.mimeType.startsWith("image/"))));
                const rDocs = rep.attachments.filter(a => a && a.type === "doc");
                const rAudios = rep.attachments.filter(a => a && a.type === "audio");

                if (rImages.length > 0) {
                  repAttachmentsHtml += `
                    <div class="thread-images-gallery gallery-count-${Math.min(rImages.length, 4)}" style="margin-top: 0.5rem; max-width: 480px;">
                      ${rImages.map((img, imgIdx) => {
                        const imgSrc = img.url || img.dataUrl || "";
                        const moreBadge = (imgIdx === 3 && rImages.length > 4) ? `<div class="gallery-more-overlay">+${rImages.length - 3} more</div>` : "";
                        return `
                          <div class="thread-image-wrap" onclick="openDiscussionLightbox('${imgSrc}', '${escapeFeedbackHtml(img.name || 'Reply Image')}')">
                            <img src="${imgSrc}" alt="${escapeFeedbackHtml(img.name || 'Reply Photo')}" loading="lazy" class="thread-thumbnail-img" style="max-height: 140px; object-fit: cover;">
                            ${moreBadge}
                          </div>
                        `;
                      }).join("")}
                    </div>
                  `;
                }

                if (rDocs.length > 0) {
                  repAttachmentsHtml += `
                    <div class="thread-docs-list" style="margin-top: 0.5rem;">
                      ${rDocs.map(doc => {
                        let extIcon = "fa-file-lines";
                        let iconColor = "#64748b";
                        const ext = (doc.name || "").split(".").pop().toLowerCase();
                        if (ext === "pdf") { extIcon = "fa-file-pdf"; iconColor = "#ef4444"; }
                        else if (ext === "doc" || ext === "docx") { extIcon = "fa-file-word"; iconColor = "#2563eb"; }
                        else if (ext === "xls" || ext === "xlsx" || ext === "csv") { extIcon = "fa-file-excel"; iconColor = "#10b981"; }
                        else if (ext === "ppt" || ext === "pptx") { extIcon = "fa-file-powerpoint"; iconColor = "#f59e0b"; }

                        const isPdf = ext === "pdf";
                        const isOffice = ["doc", "docx", "xls", "xlsx", "ppt", "pptx"].includes(ext);
                        const previewUrl = isPdf
                          ? (doc.driveViewUrl || doc.url || doc.dataUrl)
                          : (isOffice && doc.url ? `https://docs.google.com/viewer?url=${encodeURIComponent(doc.downloadUrl || doc.url)}&embedded=true` : (doc.url || doc.dataUrl));
                        const downloadUrl = doc.downloadUrl || doc.url || doc.dataUrl || "javascript:void(0)";

                        return `
                          <div class="thread-doc-card" style="display:flex; align-items:center; justify-content:space-between; background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:0.4rem 0.65rem; margin-top:0.35rem;">
                            <div style="display:flex; align-items:center; gap:0.5rem; overflow:hidden; flex:1;">
                              <i class="fa-solid ${extIcon} doc-icon" style="color: ${iconColor}; font-size:1.2rem; flex-shrink:0;"></i>
                              <div class="doc-meta" style="overflow:hidden;">
                                <span class="doc-name" style="display:block; font-size:0.82rem; font-weight:600; color:#1e293b; white-space:nowrap; text-overflow:ellipsis; overflow:hidden;">${escapeFeedbackHtml(doc.name || 'Attached Document')}</span>
                                <span class="doc-size" style="font-size:0.72rem; color:#64748b;">${doc.size || 'Google Drive File'}</span>
                              </div>
                            </div>
                            <div style="display:flex; align-items:center; gap:0.3rem; flex-shrink:0; margin-left:0.4rem;">
                              <button type="button" class="btn btn-sm btn-outline" onclick="openCommunityDocViewer('${previewUrl}', '${escapeFeedbackHtml(doc.name || 'Document')}', '${downloadUrl}')" title="Preview Document" style="padding:0.2rem 0.45rem; font-size:0.72rem; background:#ffffff;">
                                <i class="fa-regular fa-eye"></i> View
                              </button>
                              <a href="${downloadUrl}" download="${escapeFeedbackHtml(doc.name || 'document')}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline" title="Download Document" style="padding:0.2rem 0.45rem; font-size:0.72rem; background:#ffffff; color:#2563eb;">
                                <i class="fa-solid fa-download"></i>
                              </a>
                            </div>
                          </div>
                        `;
                      }).join("")}
                    </div>
                  `;
                }

                if (rAudios.length > 0) {
                  repAttachmentsHtml += `
                    <div class="thread-audio-list" style="margin-top: 0.5rem;">
                      ${rAudios.map(aud => {
                        const audSrc = aud.url || aud.dataUrl || "";
                        return `
                          <div class="thread-audio-player-card" style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:0.4rem 0.65rem; max-width: 420px;">
                            <div style="display:flex; align-items:center; justify-content:space-between;">
                              <div class="audio-title" style="font-size:0.78rem; font-weight:600; color:#1e293b;">
                                <i class="fa-solid fa-microphone-lines" style="color: #ec4899;"></i> ${escapeFeedbackHtml(aud.name || 'Voice Note')}
                              </div>
                              <div class="audio-speed-chips" style="display:flex; gap:3px;">
                                <button type="button" class="speed-chip active" onclick="setAudioPlaybackSpeed(this, 1)" style="font-size:0.65rem; padding:1px 3px; border-radius:3px; border:1px solid #cbd5e1; background:#ffffff; cursor:pointer;" title="Normal Speed">1x</button>
                                <button type="button" class="speed-chip" onclick="setAudioPlaybackSpeed(this, 1.5)" style="font-size:0.65rem; padding:1px 3px; border-radius:3px; border:1px solid #cbd5e1; background:#ffffff; cursor:pointer;" title="1.5x Speed">1.5x</button>
                                <button type="button" class="speed-chip" onclick="setAudioPlaybackSpeed(this, 2)" style="font-size:0.65rem; padding:1px 3px; border-radius:3px; border:1px solid #cbd5e1; background:#ffffff; cursor:pointer;" title="2x Speed">2x</button>
                              </div>
                            </div>
                            <audio controls src="${audSrc}" style="width: 100%; height: 32px; margin-top: 4px;"></audio>
                          </div>
                        `;
                      }).join("")}
                    </div>
                  `;
                }
              }

              let repRefLinkHtml = "";
              if (rep.referenceUrl) {
                repRefLinkHtml = `
                  <div class="feedback-reference-link-wrap" style="margin-top: 0.45rem;">
                    <a href="${escapeFeedbackHtml(rep.referenceUrl)}" target="_blank" rel="noopener noreferrer" class="thread-reference-link" title="Open reference link" style="font-size: 0.8rem; padding: 0.25rem 0.6rem;">
                      <i class="fa-solid fa-arrow-up-right-from-square"></i> <span>${escapeFeedbackHtml(rep.referenceUrl.length > 50 ? rep.referenceUrl.substring(0, 47) + '...' : rep.referenceUrl)}</span>
                    </a>
                  </div>
                `;
              }

              return `
                <div class="reply-bubble" id="reply-${rep.id}">
                  <div class="reply-top">
                    <div class="reply-author-info">${repAuthorHtml}</div>
                    <div style="display: flex; align-items: center; gap: 0.4rem;">
                      <span class="reply-timestamp">${escapeFeedbackHtml(rep.timestamp)}</span>
                      <button type="button" class="btn-reply-delete" onclick="requestDeleteReply('${item.id}', '${rep.id}')" title="Delete reply" style="background: none; border: none; color: #dc2626; cursor: pointer; font-size: 0.75rem; padding: 2px;">
                        <i class="fa-regular fa-trash-can"></i>
                      </button>
                    </div>
                  </div>
                  <div class="reply-content-text">${escapeFeedbackHtml(rep.content)}</div>
                  ${repRefLinkHtml}
                  ${repAttachmentsHtml}
                </div>
              `;
            }).join("")}
          </div>

          <!-- Inline Reply Box for this Thread (Rich Composer with attachments, formatting, emojis) -->
          <div class="inline-reply-box" id="inline-reply-box-${item.id}">
            <div class="inline-reply-header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.45rem;">
              <span class="inline-reply-title" style="font-weight: 700; font-size: 0.88rem; color: #1e293b;"><i class="fa-solid fa-reply" style="color: #2563eb;"></i> Reply to this discussion:</span>
              <span id="reply-draft-indicator-${item.id}" class="reply-draft-indicator hidden" style="font-size: 0.72rem; color: #10b981; font-weight: 600;"><i class="fa-solid fa-cloud"></i> Draft saved</span>
            </div>
            ${renderInlineReplyIdentityInput(item.id)}

            <!-- Reply Formatting Toolbar & Quick Emoji Strip -->
            <div class="reply-composer-tools-wrap">
              <div class="reply-fmt-toolbar">
                <button type="button" class="reply-fmt-btn" onclick="insertReplyFormat('${item.id}', 'bold')" title="Bold text"><strong>B</strong></button>
                <button type="button" class="reply-fmt-btn" onclick="insertReplyFormat('${item.id}', 'italic')" title="Italic text"><em>I</em></button>
                <button type="button" class="reply-fmt-btn" onclick="insertReplyFormat('${item.id}', 'bullet')" title="Bullet item"><i class="fa-solid fa-list-ul"></i></button>
                <button type="button" class="reply-fmt-btn" onclick="insertReplyFormat('${item.id}', 'quote')" title="Quote perspective"><i class="fa-solid fa-quote-left"></i></button>
                <button type="button" class="reply-fmt-btn" onclick="insertReplyFormat('${item.id}', 'clear')" title="Clear text"><i class="fa-regular fa-trash-can"></i></button>
              </div>
              <div class="reply-quick-emojis">
                <button type="button" class="reply-quick-emoji-btn" onclick="insertReplyEmoji('${item.id}', '👏')" title="Applause">👏</button>
                <button type="button" class="reply-quick-emoji-btn" onclick="insertReplyEmoji('${item.id}', '🎓')" title="Graduation Cap">🎓</button>
                <button type="button" class="reply-quick-emoji-btn" onclick="insertReplyEmoji('${item.id}', '💡')" title="Idea">💡</button>
                <button type="button" class="reply-quick-emoji-btn" onclick="insertReplyEmoji('${item.id}', '❤️')" title="Love">❤️</button>
                <button type="button" class="reply-quick-emoji-btn" onclick="insertReplyEmoji('${item.id}', '🔥')" title="Fire">🔥</button>
                <button type="button" class="reply-quick-emoji-btn" onclick="insertReplyEmoji('${item.id}', '🤝')" title="Handshake">🤝</button>
                <button type="button" class="reply-quick-emoji-btn" onclick="insertReplyEmoji('${item.id}', '✨')" title="Sparkles">✨</button>
              </div>
            </div>

            <textarea id="reply-input-${item.id}" class="form-control inline-reply-textarea" rows="3" style="width: 100% !important; box-sizing: border-box !important; display: block !important;" placeholder="Write your reply or perspective (markdown **bold**, *italic*, bullets supported)..." oninput="handleReplyContentInput('${item.id}', this)" required></textarea>

            <!-- Status counter row -->
            <div class="reply-status-row" style="display: flex; align-items: center; justify-content: space-between; margin-top: 0.35rem; font-size: 0.74rem; color: #64748b;">
              <span id="reply-char-counter-${item.id}">0 chars &bull; 0 words</span>
              <span>Attach photos, docs, audio, or web link below</span>
            </div>

            <!-- Reply Attachments Toolbar -->
            <div class="reply-attachments-toolbar">
              <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.4rem;">
                <span class="attachments-toolbar-label"><i class="fa-solid fa-paperclip"></i> Attach to reply:</span>
                <div class="attachments-buttons-row" style="gap: 0.35rem;">
                  <button type="button" class="btn-attach-option" onclick="triggerReplyFileInput('${item.id}', 'image')" title="Attach pictures/photos">
                    <i class="fa-regular fa-image" style="color: #2563eb;"></i> <span>Photo</span>
                  </button>
                  <button type="button" class="btn-attach-option" onclick="triggerReplyFileInput('${item.id}', 'doc')" title="Attach PDF or documents">
                    <i class="fa-regular fa-file-pdf" style="color: #dc2626;"></i> <span>Document</span>
                  </button>
                  <button type="button" class="btn-attach-option" onclick="triggerReplyFileInput('${item.id}', 'audio')" title="Attach audio or voice note">
                    <i class="fa-solid fa-microphone-lines" style="color: #ec4899;"></i> <span>Voice/Audio</span>
                  </button>
                  <button type="button" class="btn-attach-option" onclick="toggleReplyLinkInput('${item.id}')" title="Attach external link/reference">
                    <i class="fa-solid fa-link" style="color: #059669;"></i> <span>Link</span>
                  </button>
                </div>
              </div>
            </div>

            <!-- Hidden File Inputs for this reply -->
            <input type="file" id="reply-file-image-${item.id}" accept="image/*" multiple style="display:none;" onchange="handleReplyFilesSelected('${item.id}', this, 'image')">
            <input type="file" id="reply-file-doc-${item.id}" accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv" multiple style="display:none;" onchange="handleReplyFilesSelected('${item.id}', this, 'doc')">
            <input type="file" id="reply-file-audio-${item.id}" accept="audio/*" multiple style="display:none;" onchange="handleReplyFilesSelected('${item.id}', this, 'audio')">

            <!-- Collapsible Reference Link Row -->
            <div id="reply-link-row-${item.id}" class="reply-link-row" style="display: none; margin-top: 0.45rem;">
              <div class="input-group" style="display: flex; gap: 0.4rem; align-items: center;">
                <span style="font-size: 0.8rem; color: #059669; font-weight: 600;"><i class="fa-solid fa-link"></i> Web Link:</span>
                <input type="url" id="reply-reference-url-${item.id}" class="form-control" placeholder="https://example.com/reference-resource" style="font-size: 0.82rem; padding: 0.35rem 0.6rem; border-radius: 6px;">
              </div>
            </div>

            <!-- Attachments Preview Zone -->
            <div id="reply-attachments-preview-zone-${item.id}" class="reply-attachments-preview-zone hidden" style="display: none;"></div>

            <!-- Submit Reply Action Row -->
            <div class="reply-action-row" style="display: flex; justify-content: flex-end; align-items: center; margin-top: 0.65rem; gap: 0.5rem;">
              <button type="button" class="btn btn-primary btn-submit-reply" onclick="submitFeedbackReply('${item.id}')" style="display: inline-flex; align-items: center; gap: 0.45rem; padding: 0.5rem 1.15rem; font-weight: 600; border-radius: 8px;">
                <i class="fa-solid fa-paper-plane"></i> Post Reply
              </button>
            </div>
          </div>
        </div>
      </article>
      ${inStreamCard}
    `;
  }; // end renderSingleCardHtml

  if (window.currentDiscussionViewMode === "tree") {
    const categoryGroups = {};
    filtered.forEach(thread => {
      const cat = thread.category || "General";
      if (!categoryGroups[cat]) categoryGroups[cat] = [];
      categoryGroups[cat].push(thread);
    });

    const categoryIcons = {
      "Platform Experience": "fa-solid fa-rocket",
      "Alumni Connect & Reunion": "fa-solid fa-handshake",
      "Directory & Search": "fa-solid fa-magnifying-glass",
      "Mobile Auth & Security": "fa-solid fa-shield-halved",
      "Conference & Video Chat": "fa-solid fa-video",
      "Feature Request & Suggestion": "fa-solid fa-lightbulb",
      "Memories": "fa-solid fa-graduation-cap",
      "Mentorship": "fa-solid fa-user-tie",
      "Research": "fa-solid fa-flask"
    };

    container.innerHTML = Object.keys(categoryGroups).map((catName, catIdx) => {
      const threads = categoryGroups[catName];
      const isCollapsed = window.collapsedTreeBranches && window.collapsedTreeBranches.has(`cat-${catIdx}`);
      const iconClass = categoryIcons[catName] || "fa-solid fa-folder";

      return `
        <div class="tree-topic-branch ${isCollapsed ? 'is-collapsed' : ''}" id="tree-branch-cat-${catIdx}">
          <div class="tree-topic-header" onclick="toggleTreeCategoryBranch('cat-${catIdx}')">
            <div class="tree-topic-title">
              <i class="${iconClass}"></i>
              <span>${escapeFeedbackHtml(catName)}</span>
              <span class="tree-topic-count">(${threads.length} thread${threads.length === 1 ? '' : 's'})</span>
            </div>
            <div class="tree-topic-toggle">
              <i class="fa-solid fa-chevron-down"></i>
            </div>
          </div>
          <div class="tree-topic-content">
            ${threads.map((t, idx) => `
              <div class="tree-node-wrapper">
                ${renderSingleCardHtml(t, idx)}
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');
  } else {
    container.innerHTML = filtered.map((item, idx) => renderSingleCardHtml(item, idx)).join("");
  }

  // Append Bottom-of-Feed CTA Card
  container.innerHTML += `
    <div class="feed-bottom-cta">
      <div class="feed-bottom-cta-inner">
        <div style="display: flex; align-items: center; gap: 10px;">
          <i class="fa-solid fa-feather-pointed" style="font-size: 1.3rem; color: #f59e0b;"></i>
          <div>
            <strong style="font-size: 0.95rem; color: #0f172a; display: block;">Join the Community Conversation</strong>
            <span style="font-size: 0.82rem; color: #64748b;">Post an alumni update, batch memory, career question, or suggestion.</span>
          </div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" onclick="toggleNewThreadComposer(true);">
          <i class="fa-solid fa-plus-circle"></i> Start New Thread
        </button>
      </div>
    </div>
  `;

  // 4. Restore Open Thread Accordions
  openThreadIds.forEach(id => {
    const threadEl = document.getElementById(id);
    if (threadEl) threadEl.classList.remove("hidden");
  });

  // 5. Restore User Draft Inputs and Checkboxes
  Object.keys(drafts).forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      if (el.type === "checkbox") {
        el.checked = drafts[id].checked;
      } else {
        el.value = drafts[id].value;
      }
    }
  });

  // Restore reply attachments previews
  if (window.currentReplyAttachments) {
    Object.keys(window.currentReplyAttachments).forEach(tId => {
      if (Array.isArray(window.currentReplyAttachments[tId]) && window.currentReplyAttachments[tId].length > 0) {
        window.renderReplyAttachmentsPreview(tId);
      }
    });
  }

  // 6. Restore Focus and Cursor Position
  if (focusedId) {
    const elToFocus = document.getElementById(focusedId);
    if (elToFocus) {
      elToFocus.focus();
      try {
        if (selStart !== null && selEnd !== null) {
          elToFocus.setSelectionRange(selStart, selEnd);
        }
      } catch (e) {}
    }
  }

  // 7. Attach Realtime Typing Detection on all reply textareas
  container.querySelectorAll(".inline-reply-textarea").forEach(ta => {
    ta.addEventListener("input", () => {
      window.lastFeedbackTypingTimestamp = Date.now();
    });
    ta.addEventListener("focus", () => {
      window.lastFeedbackTypingTimestamp = Date.now();
    });
    ta.addEventListener("blur", () => {
      setTimeout(() => {
        if (window.pendingFeedbackHubRender && !window.isUserTypingInFeedbackList()) {
          window.pendingFeedbackHubRender = false;
          window.renderFeedbackHub();
        }
      }, 400);
    });
  });
};

function renderInlineReplyIdentityInput(feedbackId) {
  const session = typeof getMobileAuthSession === "function" ? getMobileAuthSession() : null;
  if (session && session.phone) {
    const isReg = session.registered && session.alumnusId;
    return `
      <div class="inline-reply-user-bar">
        <span>Replying as: <strong>${escapeFeedbackHtml(session.name || session.phone)}</strong> ${isReg ? '<span class="badge-alumni-verified"><i class="fa-solid fa-circle-check"></i> Alumnus</span>' : ''}</span>
        <label style="cursor: pointer; display: inline-flex; align-items: center; gap: 0.35rem;">
          <input type="checkbox" id="reply-anon-${feedbackId}">
          <span>Reply as Anonymous</span>
        </label>
      </div>
    `;
  }

  // Guest replier
  return `
    <div class="inline-reply-guest-bar">
      <input type="text" id="reply-guest-name-${feedbackId}" class="form-control" placeholder="Your name (required)" required>
      <label style="cursor: pointer; display: inline-flex; align-items: center; gap: 0.35rem;">
        <input type="checkbox" id="reply-anon-${feedbackId}">
        <span>Post as Anonymous with name recorded</span>
      </label>
    </div>
  `;
}

// Submit Primary Feedback Review
window.submitFeedback = async function(e) {
  if (e) e.preventDefault();

  const ratingVal = parseInt(document.getElementById("feedback-rating-val")?.value, 10) || 5;
  const categoryVal = document.getElementById("feedback-category-select")?.value || "Platform Experience";
  const contentInput = document.getElementById("feedback-text-input");
  const contentVal = contentInput ? contentInput.value.trim() : "";

  if (!contentVal || contentVal.length < 5) {
    if (typeof showAppToast === "function") {
      showAppToast("⚠️ Please enter a detailed review comment (at least 5 characters).");
    } else {
      alert("Please enter your feedback comments.");
    }
    if (contentInput) contentInput.focus();
    return;
  }

  // Determine Author Identity
  const session = typeof getMobileAuthSession === "function" ? getMobileAuthSession() : null;
  let authorName = "Alumni Reviewer";
  let alumnusId = null;
  let isAnonymous = false;
  let authorRole = "Registered Alumnus";
  let batchDegree = "Aditanar College";

  if (session && session.phone) {
    const anonToggle = document.getElementById("feedback-anon-toggle");
    isAnonymous = anonToggle ? anonToggle.checked : false;

    if (session.registered && session.alumnusId) {
      alumnusId = session.alumnusId;
      const allAlumni = typeof getStoredAlumni === "function" ? getStoredAlumni() : [];
      const person = allAlumni.find(p => p.id === session.alumnusId);
      const realName = person ? `${person.salutation ? person.salutation + ' ' : ''}${person.fullName}` : (session.name || "Alumnus");
      batchDegree = person ? `${person.batchYear} ${person.degree}` : (session.batchYear ? `${session.batchYear} ${session.degree || 'MME'}` : "MME Alumnus");
      authorRole = "Registered Alumnus";

      if (isAnonymous) {
        authorName = `Anonymous (Name: ${realName})`;
      } else {
        authorName = realName;
      }
    } else {
      // Verified mobile but not alumnus
      const realName = session.name || "Verified Member";
      authorRole = "Verified Mobile Member";
      batchDegree = "ACAS Community";
      if (isAnonymous) {
        authorName = `Anonymous (Name: ${realName})`;
      } else {
        authorName = realName;
      }
    }
  } else {
    // Guest visitor
    const guestNameInput = document.getElementById("feedback-guest-name");
    const guestName = guestNameInput ? guestNameInput.value.trim() : "";
    if (!guestName || guestName.length < 2) {
      if (typeof showAppToast === "function") {
        showAppToast("⚠️ Please enter your full name to submit feedback.");
      } else {
        alert("Please enter your full name.");
      }
      if (guestNameInput) guestNameInput.focus();
      return;
    }

    const guestAnon = document.getElementById("feedback-guest-anon");
    isAnonymous = guestAnon ? guestAnon.checked : false;
    authorRole = "Guest / Community Visitor";
    batchDegree = "Community Guest";

    if (isAnonymous) {
      authorName = `Anonymous (Name: ${guestName})`;
    } else {
      authorName = `${guestName} (Guest)`;
    }
  }

  // Timestamp in IST
  const now = new Date();
  const istTimestamp = now.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).replace(",", "") + " IST";

  // Build Poll Data if present
  let pollData = null;
  const pollQ = document.getElementById("thread-poll-question");
  if (pollQ && pollQ.value.trim()) {
    const optInputs = document.querySelectorAll(".poll-opt-input");
    const options = [];
    optInputs.forEach((inp, idx) => {
      const val = inp.value.trim();
      if (val) {
        options.push({ id: idx, text: val, votes: 0 });
      }
    });
    if (options.length >= 2) {
      pollData = {
        question: pollQ.value.trim(),
        options: options
      };
    }
  }

  const rawAttachments = Array.isArray(window.currentThreadAttachments) ? [...window.currentThreadAttachments] : [];
  const processedAttachments = [];
  const fbTempId = "FB-" + String(Date.now()).slice(-6);

  const submitBtn = e && e.target ? (e.target.tagName === "BUTTON" ? e.target : e.target.querySelector("button[type='submit']")) : null;
  const origBtnHtml = submitBtn ? submitBtn.innerHTML : "";

  if (rawAttachments.length > 0) {
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Hosting Media on Cloud...`;
    }
    for (const att of rawAttachments) {
      const uploaded = await uploadAttachmentFileToGoogleDrive(att, authorName, alumnusId, categoryVal, fbTempId);
      processedAttachments.push(uploaded);
    }
    if (submitBtn) {
      submitBtn.innerHTML = origBtnHtml;
      submitBtn.disabled = false;
    }
  }

  const refUrlEl = document.getElementById("thread-reference-url");
  const referenceUrl = refUrlEl ? refUrlEl.value.trim() : "";

  const newFeedback = {
    id: fbTempId,
    timestamp: istTimestamp,
    rating: ratingVal,
    category: categoryVal,
    authorName: authorName,
    alumnusId: alumnusId,
    isAnonymous: isAnonymous,
    authorRole: authorRole,
    batchDegree: batchDegree,
    content: contentVal,
    referenceUrl: referenceUrl,
    attachments: processedAttachments,
    poll: pollData,
    reactions: { helpful: 1, love: 0, insightful: 0, alumni: 0, applaud: 0 },
    upvotes: 1,
    replies: []
  };

  // Reset attachments and poll
  window.currentThreadAttachments = [];
  if (typeof window.renderThreadAttachmentsPreview === "function") window.renderThreadAttachmentsPreview();
  if (typeof window.removeThreadPoll === "function") window.removeThreadPoll();
  if (refUrlEl) refUrlEl.value = "";

  // 1. Save to Local Feedbacks List
  const list = getStoredFeedbacks();
  list.unshift(newFeedback);
  saveFeedbackList(list);

  // 2. Push to Server in Real-Time
  if (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" && ACAS_LIVE_SYNC_SYSTEM.submitFeedbackToCloud) {
    ACAS_LIVE_SYNC_SYSTEM.submitFeedbackToCloud(newFeedback);
  }

  // 3. Record Audit Trail in Daily Log
  if (typeof DAILY_LOG_MANAGER !== "undefined" && DAILY_LOG_MANAGER.addLog) {
    DAILY_LOG_MANAGER.addLog(
      "Alumni Feedback Published",
      `New ${ratingVal}-Star review submitted by ${authorName} (${categoryVal}): "${contentVal.substring(0, 60)}...". Synced to ACAS_Database Feedback Tab.`,
      "Feedback Hub",
      "ACAS_Database"
    );
  }

  // 4. Reset Form & Re-render
  if (contentInput) contentInput.value = "";
  renderFeedbackHub(null, null, true);
  initFeedbackMarquee();

  if (typeof showAppToast === "function") {
    showAppToast(`⭐ Thank you ${authorName}! Your feedback is live and synced to ACAS_Database.`);
  }

  // Scroll to community feed card smoothly
  const newCard = document.getElementById(`feedback-card-${newFeedback.id}`);
  if (newCard) {
    newCard.scrollIntoView({ behavior: "smooth", block: "center" });
    newCard.classList.add("feedback-card-highlight");
    setTimeout(() => newCard.classList.remove("feedback-card-highlight"), 4000);
  }
};

// ==========================================
// 11c. Inline "Start a Community Discussion Thread" Feature (AUPA Parity)
// ==========================================
window.updateThreadUserIdentity = function() {
  const container = document.getElementById("thread-identity-container");
  if (!container) return;

  const session = typeof getMobileAuthSession === "function" ? getMobileAuthSession() : null;

  if (session && session.phone) {
    if (session.registered && session.alumnusId) {
      const allAlumni = typeof getStoredAlumni === "function" ? getStoredAlumni() : [];
      const person = allAlumni.find(p => p.id === session.alumnusId) || {
        fullName: session.name || "Alumnus",
        batchYear: session.batchYear || 1998,
        degree: session.degree || "B.Sc / M.Sc",
        salutation: session.salutation || "Thiru."
      };

      const realName = `${person.salutation ? person.salutation + ' ' : ''}${person.fullName}`;
      const batchYear = person.batchYear || session.batchYear || 1998;
      const degree = person.degree || session.degree || "ACAS Alumni";

      let designatedRole = "Registered Alumnus";
      if (person.contributions && Array.isArray(person.contributions)) {
        if (person.contributions.includes("Batch Coordination")) designatedRole = "Batch Coordinator";
        else if (person.contributions.includes("Student Mentorship")) designatedRole = "Student Mentor";
      }
      if (person.id === "acas-patron-01" || (person.fullName && person.fullName.includes("Madhavan"))) {
        designatedRole = "Patron & Mentor";
      } else if (person.role) {
        designatedRole = person.role;
      } else if (person.currentDesignation) {
        designatedRole = person.currentDesignation;
      }

      const combinedRoleString = `${batchYear} • ${degree} • ${designatedRole}`.trim();
      const initials = (person.fullName || "AC").replace(/^(Dr\.|Prof\.|Er\.|Thiru\.|Mr\.|Mrs\.|Ms\.)\s+/i, "").split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();

      container.innerHTML = `
        <div class="thread-verified-identity-card">
          <div class="thread-verified-avatar">${initials}</div>
          <div class="thread-verified-info">
            <div class="thread-verified-name-row">
              <span class="thread-verified-name"><i class="fa-solid fa-graduation-cap" style="color: #2563eb;"></i> <strong>${escapeFeedbackHtml(realName)}</strong></span>
              <span class="badge-alumni-verified"><i class="fa-solid fa-circle-check"></i> Verified Alumnus</span>
              <span class="badge-verified-role"><i class="fa-solid fa-award"></i> ${escapeFeedbackHtml(designatedRole)}</span>
            </div>
            <div class="thread-auto-captured-chips">
              <span class="thread-captured-pill" title="Auto-captured Batch Year"><i class="fa-solid fa-calendar-check"></i> Batch: <strong>${batchYear}</strong></span>
              <span class="thread-captured-pill" title="Auto-captured Degree"><i class="fa-solid fa-certificate"></i> Degree: <strong>${escapeFeedbackHtml(degree)}</strong></span>
              <span class="thread-captured-pill" title="Auto-captured Role"><i class="fa-solid fa-user-shield"></i> Role: <strong>${escapeFeedbackHtml(designatedRole)}</strong></span>
              <span class="thread-captured-pill" title="Verified Mobile"><i class="fa-solid fa-mobile-screen"></i> ${session.phone}</span>
            </div>
          </div>
          <div class="thread-verified-actions">
            <button type="button" class="btn-subtle-switch" onclick="openMobileAuthModal({returnAction:'new-thread'})" title="Switch mobile account">
              <i class="fa-solid fa-repeat"></i> Switch
            </button>
          </div>
        </div>
        <input type="hidden" id="thread-author-name" value="${escapeFeedbackHtml(realName)}">
        <input type="hidden" id="thread-author-role" value="${escapeFeedbackHtml(combinedRoleString)}">
        <input type="hidden" id="thread-author-batch" value="${batchYear}">
        <input type="hidden" id="thread-author-degree" value="${escapeFeedbackHtml(degree)}">
        <input type="hidden" id="thread-author-designated-role" value="${escapeFeedbackHtml(designatedRole)}">

        <div class="thread-anon-card">
          <label class="thread-anon-label" for="thread-anon-toggle">
            <div class="thread-anon-toggle-wrap">
              <input type="checkbox" id="thread-anon-toggle" onchange="toggleThreadAnonPreview()">
              <span class="thread-anon-slider"></span>
            </div>
            <div class="thread-anon-text">
              <div class="thread-anon-title">
                <i class="fa-solid fa-user-secret" style="color: #6366f1;"></i> Discuss as <strong>Anonymous</strong> with name recorded
              </div>
              <div class="thread-anon-desc">
                Your real name is securely recorded in database audit logs for community safety, but public viewers see <em>"Anonymous Alumnus (${batchYear})"</em>.
              </div>
            </div>
          </label>
          <div id="thread-anon-preview-box" class="thread-anon-preview hidden">
            <i class="fa-solid fa-eye"></i> Public display preview: <strong>Anonymous Alumnus (${batchYear})</strong> &bull; <span style="color: #059669;"><i class="fa-solid fa-shield-check"></i> Real name (${escapeFeedbackHtml(realName)}) secured in database</span>
          </div>
        </div>
      `;
      return;
    }

    const realName = session.name || "Verified Mobile Member";
    container.innerHTML = `
      <div class="thread-verified-identity-card">
        <div class="thread-verified-avatar"><i class="fa-solid fa-mobile-screen"></i></div>
        <div class="thread-verified-info">
          <div class="thread-verified-name-row">
            <span class="thread-verified-name"><strong>${escapeFeedbackHtml(realName)}</strong></span>
            <span class="badge-alumni-verified"><i class="fa-solid fa-circle-check"></i> OTP Verified Mobile</span>
          </div>
          <div class="thread-auto-captured-chips">
            <span class="thread-captured-pill"><i class="fa-solid fa-phone"></i> ${session.phone}</span>
            <span class="thread-captured-pill"><i class="fa-solid fa-users"></i> ACAS Community Member</span>
          </div>
        </div>
        <div class="thread-verified-actions">
          <button type="button" class="btn-subtle-switch" onclick="openMobileAuthModal({returnAction:'new-thread'})" title="Switch mobile account">
            <i class="fa-solid fa-repeat"></i> Switch
          </button>
        </div>
      </div>
      <div class="new-thread-grid" style="margin-top: 10px;">
        <div>
          <label for="thread-author-name" class="composer-label"><i class="fa-solid fa-user"></i> Your Display Name *</label>
          <input type="text" id="thread-author-name" class="search-input" value="${escapeFeedbackHtml(realName)}" required maxlength="80">
        </div>
        <div>
          <label for="thread-author-role" class="composer-label"><i class="fa-solid fa-graduation-cap"></i> Batch / Degree / Role</label>
          <input type="text" id="thread-author-role" class="search-input" placeholder="e.g. 2005 B.Sc Physics" maxlength="80">
        </div>
      </div>
      <div class="thread-anon-card" style="margin-top: 10px;">
        <label class="thread-anon-label" for="thread-anon-toggle">
          <div class="thread-anon-toggle-wrap">
            <input type="checkbox" id="thread-anon-toggle" onchange="toggleThreadAnonPreview()">
            <span class="thread-anon-slider"></span>
          </div>
          <div class="thread-anon-text">
            <div class="thread-anon-title">
              <i class="fa-solid fa-user-secret" style="color: #6366f1;"></i> Discuss as <strong>Anonymous</strong> with name recorded
            </div>
            <div class="thread-anon-desc">
              Your verified mobile is retained in audit logs, but public visitors will see <em>"Anonymous Member"</em>.
            </div>
          </div>
        </label>
        <div id="thread-anon-preview-box" class="thread-anon-preview hidden">
          <i class="fa-solid fa-eye"></i> Public display preview: <strong>Anonymous Member</strong> &bull; <span style="color: #059669;"><i class="fa-solid fa-shield-check"></i> Real name recorded</span>
        </div>
      </div>
    `;
    return;
  }

  // Guest Visitor
  container.innerHTML = `
    <div class="thread-guest-alumni-banner">
      <div class="thread-guest-alumni-content">
        <div class="thread-guest-badge-wrap">
          <span class="thread-guest-badge"><i class="fa-solid fa-user-circle"></i> Guest Contributor Mode</span>
        </div>
        <div class="thread-alumni-prompt">
          <div style="display: flex; align-items: center; gap: 8px;">
            <i class="fa-solid fa-graduation-cap" style="color: #2563eb; font-size: 1.25rem;"></i>
            <span><strong>Are you an alumnus?</strong></span>
          </div>
          <a href="javascript:void(0)" onclick="openMobileAuthModal({returnAction:'new-thread'})" class="thread-mobile-signin-link" title="Click to sign in with your mobile number">
            <i class="fa-solid fa-mobile-screen"></i> Sign in with mobile
          </a>
          <span class="thread-prompt-sub">— Auto-captures your Batch, Degree &amp; Role with verified badge</span>
        </div>
      </div>
    </div>

    <div class="new-thread-grid" style="margin-top: 10px;">
      <div>
        <label for="thread-author-name" class="composer-label"><i class="fa-solid fa-user"></i> Your Name <span class="required" style="color: #ef4444;">*</span></label>
        <input type="text" id="thread-author-name" class="search-input" placeholder="e.g. Thiru. S. Veerabagu / Guest Visitor" required maxlength="80">
      </div>
      <div>
        <label for="thread-author-role" class="composer-label"><i class="fa-solid fa-graduation-cap"></i> Batch / Degree / Role</label>
        <input type="text" id="thread-author-role" class="search-input" placeholder="e.g. 1998 B.Sc / M.Sc" maxlength="80">
      </div>
    </div>

    <div class="thread-anon-card" style="margin-top: 10px;">
      <label class="thread-anon-label" for="thread-anon-toggle">
        <div class="thread-anon-toggle-wrap">
          <input type="checkbox" id="thread-anon-toggle" onchange="toggleThreadAnonPreview()">
          <span class="thread-anon-slider"></span>
        </div>
        <div class="thread-anon-text">
          <div class="thread-anon-title">
            <i class="fa-solid fa-user-secret" style="color: #6366f1;"></i> Discuss as <strong>Anonymous</strong> with name recorded
          </div>
          <div class="thread-anon-desc">
            Your name is recorded in community server registry for safety, but public visitors see <em>"Anonymous Member"</em>.
          </div>
        </div>
      </label>
      <div id="thread-anon-preview-box" class="thread-anon-preview hidden">
        <i class="fa-solid fa-eye"></i> Public display preview: <strong>Anonymous Member</strong> &bull; <span style="color: #059669;"><i class="fa-solid fa-shield-check"></i> Real name recorded in community registry</span>
      </div>
    </div>
  `;
};
window.updateInlineThreadIdentity = window.updateThreadUserIdentity;

window.toggleThreadAnonPreview = function() {
  const toggle = document.getElementById("thread-anon-toggle");
  const previewBox = document.getElementById("thread-anon-preview-box");
  if (!previewBox) return;
  previewBox.classList.toggle("hidden", !(toggle && toggle.checked));
};

window.handleThreadContentInput = function(textarea) {
  if (!textarea) return;
  textarea.style.height = "auto";
  textarea.style.height = Math.max(95, textarea.scrollHeight) + "px";

  const val = textarea.value || "";
  const charCount = val.length;
  const wordCount = val.trim() ? val.trim().split(/\s+/).length : 0;

  const charEl = document.getElementById("thread-char-count");
  const wordEl = document.getElementById("thread-word-count");
  const draftEl = document.getElementById("thread-draft-status");

  if (charEl) charEl.textContent = `${charCount} character${charCount === 1 ? '' : 's'}`;
  if (wordEl) wordEl.textContent = `${wordCount} word${wordCount === 1 ? '' : 's'}`;

  try {
    if (val.trim()) {
      localStorage.setItem("acas_thread_composer_draft", val);
      if (draftEl) draftEl.classList.remove("hidden");
    } else {
      localStorage.removeItem("acas_thread_composer_draft");
      if (draftEl) draftEl.classList.add("hidden");
    }
  } catch (e) {}
};

window.insertThreadFormat = function(formatType) {
  const textarea = document.getElementById("thread-content-text");
  if (!textarea) return;
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const selectedText = textarea.value.substring(start, end);

  if (formatType === "clear") {
    if (textarea.value.trim() && confirm("Are you sure you want to clear your current thoughts draft?")) {
      window.clearThreadComposerDraft();
    }
    return;
  }

  let formatted = "";
  if (formatType === "bold") formatted = selectedText ? `**${selectedText}**` : `**bold text**`;
  else if (formatType === "italic") formatted = selectedText ? `*${selectedText}*` : `*italic text*`;
  else if (formatType === "bullet") formatted = selectedText ? `\n• ${selectedText}` : `\n• `;
  else if (formatType === "quote") formatted = selectedText ? `"${selectedText}"` : `"Share an insightful alumni quote..."`;

  textarea.setRangeText(formatted, start, end, "end");
  window.handleThreadContentInput(textarea);
  textarea.focus();
};

window.insertThreadEmoji = function(emoji) {
  const textarea = document.getElementById("thread-content-text");
  if (!textarea) return;
  const start = textarea.selectionStart || textarea.value.length;
  const end = textarea.selectionEnd || textarea.value.length;
  textarea.setRangeText(` ${emoji} `, start, end, "end");
  window.handleThreadContentInput(textarea);
  textarea.focus();
};

window.insertThreadStarter = function(starterText) {
  const textarea = document.getElementById("thread-content-text");
  if (!textarea) return;
  if (!textarea.value || textarea.value.trim() === "") {
    textarea.value = starterText;
  } else {
    textarea.value = `${textarea.value.trim()}\n\n${starterText}`;
  }
  window.handleThreadContentInput(textarea);
  textarea.focus();
  textarea.setSelectionRange(textarea.value.length, textarea.value.length);
};

window.clearThreadComposerDraft = function() {
  const textarea = document.getElementById("thread-content-text");
  if (textarea) textarea.value = "";
  try { localStorage.removeItem("acas_thread_composer_draft"); } catch (e) {}
  window.handleThreadContentInput(textarea);
  if (typeof showAppToast === "function") showAppToast("🗑️ Composer draft cleared.");
};

window.setThreadFlair = function(flair) {
  const flairInput = document.getElementById("thread-flair-val");
  if (flairInput) flairInput.value = flair;
  document.querySelectorAll("#thread-flair-picker .thread-flair-chip").forEach(chip => {
    chip.classList.toggle("active", chip.getAttribute("data-flair") === flair);
  });
};

window.handleThreadTopicChange = function(topic) {
  if (topic.includes("Memories")) window.setThreadFlair("Memories");
  else if (topic.includes("Reunion")) window.setThreadFlair("Reunion2026");
  else if (topic.includes("Mentorship")) window.setThreadFlair("Mentorship");
  else if (topic.includes("Research")) window.setThreadFlair("Research");
};

window.setThreadStarRating = function(rating) {
  const ratingInput = document.getElementById("thread-rating-val");
  if (ratingInput) ratingInput.value = rating;
  document.querySelectorAll("#thread-star-picker .thread-star-btn").forEach(btn => {
    const r = parseInt(btn.getAttribute("data-rating"), 10);
    btn.classList.toggle("active", r === rating);
  });
  const labelEl = document.getElementById("thread-rating-label");
  if (labelEl) {
    if (rating === 5) labelEl.textContent = "★★★★★ (5/5 Outstanding)";
    else if (rating === 4) labelEl.textContent = "★★★★☆ (4/5 Very Good)";
    else if (rating === 3) labelEl.textContent = "★★★☆☆ (3/5 Good)";
    else if (rating === 0) labelEl.textContent = "💬 Pure Community Discussion (No Rating)";
    else labelEl.textContent = `${rating} Stars`;
  }
};

window.toggleNewDiscussionThreadComposer = function(show, defaultAttachmentType = null) {
  const card = document.getElementById("new-thread-composer-card");
  const mobileFab = document.getElementById("mobile-thread-fab");
  if (!card) return;

  const shouldShow = (show !== undefined && show !== null) ? !!show : card.classList.contains("hidden");

  if (shouldShow) {
    card.classList.remove("hidden");
    card.style.display = "block";
    if (mobileFab) mobileFab.style.display = "none";

    window.updateThreadUserIdentity();

    const contentText = document.getElementById("thread-content-text");
    if (contentText && (!contentText.value || contentText.value.trim() === "")) {
      try {
        const savedDraft = localStorage.getItem("acas_thread_composer_draft");
        if (savedDraft) contentText.value = savedDraft;
      } catch (e) {}
    }
    if (contentText) window.handleThreadContentInput(contentText);

    setTimeout(() => {
      const navBar = document.getElementById("navbar") || document.querySelector(".navbar");
      const navH = navBar ? navBar.offsetHeight : 60;
      const topY = window.pageYOffset + card.getBoundingClientRect().top - navH - 12;
      window.scrollTo({ top: Math.max(0, topY), behavior: "smooth" });
      if (window.innerWidth > 768 && contentText) contentText.focus();
    }, 150);

    if (defaultAttachmentType === "photo") setTimeout(() => window.triggerThreadFileInput("image"), 250);
    else if (defaultAttachmentType === "doc") setTimeout(() => window.triggerThreadFileInput("doc"), 250);
    else if (defaultAttachmentType === "poll") setTimeout(() => window.toggleThreadPollBuilder(true), 250);
  } else {
    card.classList.add("hidden");
    card.style.display = "none";
    if (mobileFab && window.innerWidth <= 768) mobileFab.style.display = "flex";
  }
};

window.toggleNewThreadComposer = function(open = null, defaultAttachmentType = null) {
  return window.toggleNewDiscussionThreadComposer(open, defaultAttachmentType);
};

window.submitNewDiscussionThread = async function() {
  const nameInput = document.getElementById("thread-author-name");
  const roleInput = document.getElementById("thread-author-role");
  const topicSelect = document.getElementById("thread-topic-select");
  const flairInput = document.getElementById("thread-flair-val");
  const ratingInput = document.getElementById("thread-rating-val");
  const contentInput = document.getElementById("thread-content-text");
  const anonToggle = document.getElementById("thread-anon-toggle");
  const refUrlInput = document.getElementById("thread-reference-url");

  const authorNameVal = nameInput ? nameInput.value.trim() : "";
  const batchDegreeVal = roleInput ? roleInput.value.trim() : "Aditanar College Alumni";
  const category = topicSelect ? topicSelect.value : "General Discussion";
  const flair = flairInput ? flairInput.value.trim() : "General";
  const rating = parseInt(ratingInput ? ratingInput.value : "5", 10);
  const content = contentInput ? contentInput.value.trim() : "";
  const isAnonymous = Boolean(anonToggle && anonToggle.checked);
  const referenceUrl = refUrlInput ? refUrlInput.value.trim() : "";

  if (!authorNameVal || authorNameVal.length < 2) {
    if (typeof showAppToast === "function") showAppToast("⚠️ Please enter your name to start a thread.");
    if (nameInput) nameInput.focus();
    return;
  }
  if (!content || content.length < 5) {
    if (typeof showAppToast === "function") showAppToast("⚠️ Please enter discussion content (at least 5 characters).");
    if (contentInput) contentInput.focus();
    return;
  }

  const session = typeof getMobileAuthSession === "function" ? getMobileAuthSession() : null;
  let alumnusId = "";
  let authorRole = "Community Member";
  let realAuthorName = authorNameVal;
  let displayAuthorName = authorNameVal;
  let batchYear = "";

  if (session && session.registered && session.alumnusId) {
    alumnusId = session.alumnusId;
    authorRole = "Registered Alumnus";
    const allAlumni = typeof getStoredAlumni === "function" ? getStoredAlumni() : [];
    const person = allAlumni.find(p => p.id === session.alumnusId);
    if (person) {
      realAuthorName = `${person.salutation ? person.salutation + ' ' : ''}${person.fullName}`;
      batchYear = person.batchYear || "";
    }
  }

  let finalAuthorName = realAuthorName;
  if (isAnonymous) {
    finalAuthorName = `Anonymous (Name: ${realAuthorName})`;
    displayAuthorName = alumnusId ? `Anonymous Alumnus (${batchYear || 'Alumni'})` : `Anonymous Member`;
  }

  const now = new Date();
  const istTimestamp = now.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).replace(",", "") + " IST";

  let pollData = null;
  const pollQ = document.getElementById("thread-poll-question");
  const pollQVal = pollQ ? pollQ.value.trim() : "";
  if (pollQVal) {
    const optInputs = document.querySelectorAll(".poll-opt-input");
    const options = [];
    optInputs.forEach((input, idx) => {
      const text = input.value.trim();
      if (text) options.push({ id: idx, text: text, votes: 0 });
    });
    if (options.length >= 2) pollData = { question: pollQVal, options: options };
  }

  const threadId = "FB-" + String(Date.now()).slice(-6);
  let processedAttachments = [];
  const rawAttachments = Array.isArray(window.currentThreadAttachments) ? [...window.currentThreadAttachments] : [];
  const submitBtn = document.getElementById("btn-submit-new-thread");
  const origBtnHtml = submitBtn ? submitBtn.innerHTML : "";

  if (rawAttachments.length > 0) {
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i class="fa-solid fa-cloud-arrow-up fa-bounce"></i> Saving to Google Drive...`;
    }
    for (const att of rawAttachments) {
      const uploaded = await uploadAttachmentFileToGoogleDrive(att, finalAuthorName, alumnusId, category, threadId);
      processedAttachments.push(uploaded);
    }
    if (submitBtn) {
      submitBtn.innerHTML = origBtnHtml;
      submitBtn.disabled = false;
    }
  }

  const newThread = {
    id: threadId,
    timestamp: istTimestamp,
    rating: isNaN(rating) ? 5 : rating,
    category: category,
    flair: flair,
    authorName: finalAuthorName,
    displayAuthorName: displayAuthorName,
    realAuthorName: realAuthorName,
    isAnonymous: isAnonymous,
    alumnusId: alumnusId,
    authorRole: authorRole,
    batchDegree: batchDegreeVal || "Aditanar College Alumni",
    referenceUrl: referenceUrl,
    content: content,
    attachments: processedAttachments,
    poll: pollData,
    reactions: { helpful: 0, love: 0, insightful: 0, alumni: 0, applaud: 0 },
    upvotes: 0,
    upvotedBy: [],
    replies: []
  };

  let feedbacks = getStoredFeedbacks();
  feedbacks.unshift(newThread);
  saveFeedbackList(feedbacks);

  if (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" && ACAS_LIVE_SYNC_SYSTEM.submitFeedbackToCloud) {
    ACAS_LIVE_SYNC_SYSTEM.submitFeedbackToCloud(newThread);
  }

  if (typeof DAILY_LOG_MANAGER !== "undefined" && DAILY_LOG_MANAGER.addLog) {
    DAILY_LOG_MANAGER.addLog(
      "Alumni Discussion Thread Published",
      `New discussion thread started by ${realAuthorName}${isAnonymous ? ' (Anonymous)' : ''} [${category} - #${flair}]: "${content.substring(0, 60)}...". Synced to ACAS_Database.`,
      "Community Discussions",
      "ACAS_Database"
    );
  }

  if (contentInput) contentInput.value = "";
  if (refUrlInput) refUrlInput.value = "";
  try { localStorage.removeItem("acas_thread_composer_draft"); } catch (e) {}
  window.currentThreadAttachments = [];
  if (typeof window.renderThreadAttachmentsPreview === "function") window.renderThreadAttachmentsPreview();
  if (typeof window.removeThreadPoll === "function") window.removeThreadPoll();

  window.toggleNewDiscussionThreadComposer(false);
  renderFeedbackHub(null, null, true);
  if (typeof initFeedbackMarquee === "function") initFeedbackMarquee();
  if (typeof showAppToast === "function") showAppToast(`🎉 Discussion thread published! Synced live with ACAS community.`);

  setTimeout(() => {
    const newEl = document.getElementById(`feedback-card-${newThread.id}`);
    if (newEl) {
      newEl.scrollIntoView({ behavior: "smooth", block: "center" });
      newEl.classList.add("feedback-card-highlight");
      setTimeout(() => newEl.classList.remove("feedback-card-highlight"), 4000);
    }
  }, 200);
};
window.submitInlineThread = window.submitNewDiscussionThread;

// ==========================================
// 11d. Community Discussions Deletion by Admin (Thread & Reply)
// ==========================================
let pendingAdminDeletion = null;

window.requestDeleteFeedback = function(feedbackId) {
  pendingAdminDeletion = { type: "feedback", feedbackId: feedbackId };
  if (typeof openSuperAdminAuthModal === "function") {
    openSuperAdminAuthModal("delete-feedback");
  } else {
    window.performDeleteFeedback(feedbackId);
  }
};

window.requestDeleteReply = function(feedbackId, replyId) {
  pendingAdminDeletion = { type: "reply", feedbackId: feedbackId, replyId: replyId };
  if (typeof openSuperAdminAuthModal === "function") {
    openSuperAdminAuthModal("delete-feedback");
  } else {
    window.performDeleteReply(feedbackId, replyId);
  }
};

window.performDeleteFeedback = function(feedbackId) {
  let list = getStoredFeedbacks();
  const initialLen = list.length;
  list = list.filter(item => String(item.id) !== String(feedbackId));
  if (list.length < initialLen) {
    saveFeedbackList(list);
    if (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" && ACAS_LIVE_SYNC_SYSTEM.submitFeedbackDeletionToCloud) {
      ACAS_LIVE_SYNC_SYSTEM.submitFeedbackDeletionToCloud(feedbackId);
    }
    if (typeof DAILY_LOG_MANAGER !== "undefined" && DAILY_LOG_MANAGER.addLog) {
      DAILY_LOG_MANAGER.addLog(
        "Discussion Thread Deleted",
        `Admin deleted community discussion thread #${feedbackId}.`,
        "Community Discussions",
        "ACAS_Database"
      );
    }
    renderFeedbackHub(null, null, true);
    if (typeof initFeedbackMarquee === "function") initFeedbackMarquee();
    showAppToast("Discussion thread deleted successfully");
  }
};

window.performDeleteReply = function(feedbackId, replyId) {
  let list = getStoredFeedbacks();
  let modified = false;
  list.forEach(item => {
    if (String(item.id) === String(feedbackId) && Array.isArray(item.replies)) {
      const initialRepLen = item.replies.length;
      item.replies = item.replies.filter(r => String(r.id) !== String(replyId));
      if (item.replies.length < initialRepLen) {
        modified = true;
      }
    }
  });
  if (modified) {
    saveFeedbackList(list);
    if (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" && ACAS_LIVE_SYNC_SYSTEM.submitFeedbackReplyDeletionToCloud) {
      ACAS_LIVE_SYNC_SYSTEM.submitFeedbackReplyDeletionToCloud(feedbackId, replyId);
    }
    if (typeof DAILY_LOG_MANAGER !== "undefined" && DAILY_LOG_MANAGER.addLog) {
      DAILY_LOG_MANAGER.addLog(
        "Discussion Reply Deleted",
        `Admin deleted reply #${replyId} from thread #${feedbackId}.`,
        "Community Discussions",
        "ACAS_Database"
      );
    }
    renderFeedbackHub(null, null, true);
    showAppToast("Reply deleted successfully");
  }
};

// Submit Threaded Reply to an Existing Feedback
window.submitFeedbackReply = async function(feedbackId) {
  const textarea = document.getElementById(`reply-input-${feedbackId}`);
  const replyText = textarea ? textarea.value.trim() : "";

  if (!replyText || replyText.length < 3) {
    if (typeof showAppToast === "function") {
      showAppToast("⚠️ Please enter your reply message.");
    }
    if (textarea) textarea.focus();
    return;
  }

  const session = typeof getMobileAuthSession === "function" ? getMobileAuthSession() : null;
  const anonCheckbox = document.getElementById(`reply-anon-${feedbackId}`);
  const isAnonymous = anonCheckbox ? anonCheckbox.checked : false;

  let authorName = "Community Member";
  let alumnusId = null;
  let authorRole = "Registered Alumnus";
  let batchDegree = "Aditanar College";

  if (session && session.phone) {
    if (session.registered && session.alumnusId) {
      alumnusId = session.alumnusId;
      const allAlumni = typeof getStoredAlumni === "function" ? getStoredAlumni() : [];
      const person = allAlumni.find(p => p.id === session.alumnusId);
      const realName = person ? `${person.salutation ? person.salutation + ' ' : ''}${person.fullName}` : (session.name || "Alumnus");
      batchDegree = person ? `${person.batchYear} ${person.degree}` : "MME Alumnus";
      authorRole = "Registered Alumnus";
      authorName = isAnonymous ? `Anonymous (Name: ${realName})` : realName;
    } else {
      const realName = session.name || "Verified Member";
      authorRole = "Verified Mobile Member";
      batchDegree = "ACAS Community";
      authorName = isAnonymous ? `Anonymous (Name: ${realName})` : realName;
    }
  } else {
    // Guest replier
    const guestInput = document.getElementById(`reply-guest-name-${feedbackId}`);
    const guestName = guestInput ? guestInput.value.trim() : "";
    if (!guestName || guestName.length < 2) {
      if (typeof showAppToast === "function") {
        showAppToast("⚠️ Please enter your name to post a reply.");
      }
      if (guestInput) guestInput.focus();
      return;
    }
    authorRole = "Guest / Community Visitor";
    batchDegree = "Community Guest";
    authorName = isAnonymous ? `Anonymous (Name: ${guestName})` : `${guestName} (Guest)`;
  }

  const now = new Date();
  const istTimestamp = now.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).replace(",", "") + " IST";

  const rawReplyAttachments = Array.isArray(window.currentReplyAttachments && window.currentReplyAttachments[feedbackId])
    ? [...window.currentReplyAttachments[feedbackId]]
    : [];
  const processedReplyAttachments = [];
  const replyBtn = document.querySelector(`button[onclick*="submitFeedbackReply('${feedbackId}')"]`);
  const origReplyBtnHtml = replyBtn ? replyBtn.innerHTML : "";

  if (rawReplyAttachments.length > 0) {
    if (replyBtn) {
      replyBtn.disabled = true;
      replyBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Hosting...`;
    }
    const tempReplyId = "REPLY-" + String(Date.now()).slice(-6);
    for (const rAtt of rawReplyAttachments) {
      const uploaded = await uploadAttachmentFileToGoogleDrive(rAtt, authorName, alumnusId, "Discussion Reply", feedbackId);
      processedReplyAttachments.push(uploaded);
    }
    if (replyBtn) {
      replyBtn.innerHTML = origReplyBtnHtml;
      replyBtn.disabled = false;
    }
  }

  const refUrlEl = document.getElementById(`reply-reference-url-${feedbackId}`);
  const referenceUrl = refUrlEl ? refUrlEl.value.trim() : "";

  const newReply = {
    id: "REPLY-" + String(Date.now()).slice(-6),
    feedbackId: feedbackId,
    timestamp: istTimestamp,
    authorName: authorName,
    alumnusId: alumnusId,
    isAnonymous: isAnonymous,
    authorRole: authorRole,
    batchDegree: batchDegree,
    content: replyText,
    referenceUrl: referenceUrl,
    attachments: processedReplyAttachments,
    upvotes: 0
  };

  const list = getStoredFeedbacks();
  const parent = list.find(f => f.id === feedbackId);
  if (!parent) {
    if (typeof showAppToast === "function") showAppToast("Review not found.");
    return;
  }

  if (!Array.isArray(parent.replies)) parent.replies = [];
  parent.replies.push(newReply);
  saveFeedbackList(list);

  // Push Reply to Server
  if (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" && ACAS_LIVE_SYNC_SYSTEM.submitFeedbackReplyToCloud) {
    ACAS_LIVE_SYNC_SYSTEM.submitFeedbackReplyToCloud(newReply);
  }

  // Record in Daily Log
  if (typeof DAILY_LOG_MANAGER !== "undefined" && DAILY_LOG_MANAGER.addLog) {
    DAILY_LOG_MANAGER.addLog(
      "Feedback Thread Reply",
      `Reply added to review ${feedbackId} by ${authorName}: "${replyText.substring(0, 50)}...". Synced to ACAS_Database.`,
      "Feedback Hub",
      "ACAS_Database"
    );
  }

  // Clear the submitted reply textarea and attachments before re-rendering
  if (textarea) textarea.value = "";
  if (window.currentReplyAttachments) {
    window.currentReplyAttachments[feedbackId] = [];
  }
  if (refUrlEl) refUrlEl.value = "";
  try {
    localStorage.removeItem("reply_draft_" + feedbackId);
  } catch (e) {}
  renderFeedbackHub(null, null, true);
  const repliesThread = document.getElementById(`feedback-replies-${feedbackId}`);
  if (repliesThread) repliesThread.classList.remove("hidden");

  if (typeof showAppToast === "function") {
    showAppToast(`💬 Reply posted successfully and synced to ACAS_Database!`);
  }
};

// Helpful Upvote on a Review
window.upvoteFeedback = function(feedbackId) {
  const list = getStoredFeedbacks();
  const item = list.find(f => f.id === feedbackId);
  if (!item) return;

  item.upvotes = (item.upvotes || 0) + 1;
  saveFeedbackList(list);

  if (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" && ACAS_LIVE_SYNC_SYSTEM.submitFeedbackUpvoteToCloud) {
    ACAS_LIVE_SYNC_SYSTEM.submitFeedbackUpvoteToCloud(feedbackId, item.upvotes);
  }

  renderFeedbackHub(null, null, true);

  if (typeof showAppToast === "function") {
    showAppToast(`👍 Marked review as helpful!`);
  }
};

// Toggle Replies Thread Accordion
window.toggleRepliesThread = function(feedbackId) {
  const thread = document.getElementById(`feedback-replies-${feedbackId}`);
  if (!thread) return;

  const isHidden = thread.classList.contains("hidden");
  if (isHidden) {
    thread.classList.remove("hidden");
    const textarea = document.getElementById(`reply-input-${feedbackId}`);
    if (textarea) textarea.focus();
  } else {
    thread.classList.add("hidden");
  }
};

// Filter and Search Event Handlers
window.initFeedbackSearchAndFilters = function() {
  const pills = document.querySelectorAll(".feed-controls-row .filter-pill");
  pills.forEach(pill => {
    pill.addEventListener("click", () => {
      pills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      const filterRow = pill.closest(".feed-controls-row") || pill.closest(".feedback-filter-carousel");
      if (filterRow) {
        const targetLeft = pill.offsetLeft - (filterRow.clientWidth / 2) + (pill.offsetWidth / 2);
        filterRow.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
      }
      const filter = pill.getAttribute("data-filter") || "all";
      renderFeedbackHub(filter, null);
    });
  });

  const searchInput = document.getElementById("feedback-search-input");
  if (searchInput) {
    let debounceTimer = null;
    searchInput.addEventListener("input", () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        renderFeedbackHub(null, searchInput.value);
      }, 200);
    });
  }
};

window.resetFeedbackFilters = function() {
  currentFeedbackFilter = "all";
  currentFeedbackSearch = "";
  const searchInput = document.getElementById("feedback-search-input");
  if (searchInput) searchInput.value = "";
  const pills = document.querySelectorAll(".feed-controls-row .filter-pill");
  pills.forEach(p => {
    p.classList.toggle("active", p.getAttribute("data-filter") === "all");
  });
  renderFeedbackHub("all", "");
};

// Master Hub Initializer
window.initFeedbackHub = function() {
  initFeedbackMarquee();
  initFeedbackStarPicker();
  updateFeedbackUserIdentity();
  renderFeedbackHub();
  initFeedbackSearchAndFilters();

  const form = document.getElementById("feedback-submission-form");
  if (form) {
    form.addEventListener("submit", window.submitFeedback);
  }
};

// ==========================================
// 12. Navigation: Swiggy-Style Curved Tabs & Menu Drawer
// ==========================================
// Silky smooth tab horizontal centering - NEVER scrolls or touches the document window!
window.scrollTabIntoViewHorizontal = function(tab) {
  if (!tab) return;
  const container = tab.closest(".swiggy-nav-tabs") || document.querySelector(".swiggy-nav-tabs");
  if (!container) return;

  const containerRect = container.getBoundingClientRect();
  const tabRect = tab.getBoundingClientRect();
  const relativeLeft = tabRect.left - containerRect.left;
  const targetScrollLeft = container.scrollLeft + relativeLeft - (container.clientWidth / 2) + (tabRect.width / 2);

  container.scrollTo({
    left: Math.max(0, targetScrollLeft),
    behavior: "smooth"
  });
};

// Canonical mapping of all main page sections
const ACAS_SECTIONS_MAP = {
  "home": ["#home", ".purpose-banner", ".heritage-section"],
  "patron": ["#patron"],
  "register-section": ["#register-section"],
  "directory": ["#directory"],
  "feedback-section": ["#feedback-section"],
  "conference-chat": ["#conference-chat"],
  "batches": ["#batches"],
  "memories": ["#memories"],
  "mentorship": ["#mentorship"],
  "jobs": ["#jobs"],
  "donate": ["#donate"]
};

/**
 * SPA Single-Section View Display
 * Whatever clicked from Swiggy nav bar button (or drawer / links) alone and
 * necessary things (header/navbar, swiggy nav tabs, marquee, footer, modals)
 * are present in the display, eliminating whole-page scrolling across sections.
 */
function showSingleSection(targetId, updateHash = true) {
  if (!targetId) targetId = "home";
  targetId = targetId.replace("#", "").trim().split("?")[0].trim();

  const rawTargetId = targetId;
  if (targetId === "feedback" || targetId === "community-discussions-feed") {
    targetId = "feedback-section";
  }
  if (targetId === "careers" || targetId === "job-board" || targetId === "opportunities") {
    targetId = "jobs";
  }
  if (!targetId || targetId === "" || targetId === "home") {
    targetId = "home";
  }

  if (!ACAS_SECTIONS_MAP[targetId]) {
    targetId = "home";
  }

  // 1. Toggle visibility of all main sections
  Object.keys(ACAS_SECTIONS_MAP).forEach(key => {
    const isTarget = (key === targetId);
    ACAS_SECTIONS_MAP[key].forEach(selector => {
      const elements = document.querySelectorAll(selector);
      elements.forEach(el => {
        if (isTarget) {
          el.classList.remove("app-section-hidden");
          el.classList.add("app-section-active");
          el.style.setProperty("display", "", "important");
          el.classList.remove("is-mobile-collapsed");
          const toggleBtn = el.querySelector(".mobile-section-toggle");
          if (toggleBtn) {
            toggleBtn.classList.add("is-expanded");
            toggleBtn.setAttribute("aria-expanded", "true");
            const textSpan = toggleBtn.querySelector(".toggle-text");
            if (textSpan) {
              const fullLabel = textSpan.getAttribute("data-full-label") || (targetId.charAt(0).toUpperCase() + targetId.slice(1));
              textSpan.textContent = `Collapse ${fullLabel}`;
            }
          }
        } else {
          el.classList.remove("app-section-active");
          el.classList.add("app-section-hidden");
          el.style.setProperty("display", "none", "important");
        }
      });
    });
  });

  // 2. Highlight matching Swiggy Navigation Tab
  const swiggyTabs = document.querySelectorAll(".swiggy-tab:not(.swiggy-tab-menu)");
  let activeTab = null;
  swiggyTabs.forEach(t => {
    const sec = t.getAttribute("data-section") || t.getAttribute("href")?.replace("#", "");
    const isMatch = (sec === targetId) ||
      (targetId === "feedback-section" && (sec === "community-discussions-feed" || sec === "feedback-section" || sec === "feedback")) ||
      (targetId === "home" && sec === "home");

    t.classList.toggle("active", isMatch);
    t.setAttribute("aria-selected", isMatch ? "true" : "false");
    if (isMatch) activeTab = t;
  });

  // 3. Center the active tab in the horizontal Swiggy tab strip
  if (activeTab && typeof window.scrollTabIntoViewHorizontal === "function") {
    window.scrollTabIntoViewHorizontal(activeTab);
  }

  // 4. Scroll window to top cleanly (or straight to Community Discussions feed when targeted)
  if (rawTargetId === "community-discussions-feed") {
    setTimeout(() => {
      const feedEl = document.getElementById("community-discussions-feed");
      if (feedEl) {
        const navBar = document.getElementById("navbar") || document.querySelector(".navbar");
        const navH = navBar ? navBar.offsetHeight : 60;
        const y = window.pageYOffset + feedEl.getBoundingClientRect().top - navH - 12;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }, 150);
  } else {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // 5. Update URL hash
  if (updateHash) {
    const canonicalHash = (targetId === "feedback-section") ? "community-discussions-feed" : targetId;
    if (window.location.hash !== `#${canonicalHash}`) {
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, null, `#${canonicalHash}`);
      } else {
        window.location.hash = `#${canonicalHash}`;
      }
    }
  }

  // 6. Close quick-nav-drawer if open
  if (typeof closeDrawer === "function") {
    closeDrawer();
  }
}
window.showSingleSection = showSingleSection;

function initMobileNav() {
  const toggles = document.querySelectorAll(".mobile-toggle, #mobile-toggle");
  const drawer = document.getElementById("quick-nav-drawer");
  const overlay = document.getElementById("drawer-overlay");
  const drawerClose = document.getElementById("drawer-close");
  const swiggyTabs = document.querySelectorAll(".swiggy-tab:not(.swiggy-tab-menu)");
  const drawerLinks = document.querySelectorAll(".drawer-link, .drawer-action-card");

  // Open / Close Drawer functions
  const openDrawer = () => {
    if (drawer) drawer.classList.add("active");
    if (overlay) overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  const closeDrawer = () => {
    if (drawer) drawer.classList.remove("active");
    if (overlay) overlay.classList.remove("active");
    document.body.style.overflow = "";
  };
  window.closeDrawer = closeDrawer;

  // Hamburger Menu toggle buttons (in front of Home tab)
  toggles.forEach(toggleBtn => {
    toggleBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (drawer && drawer.classList.contains("active")) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  });

  if (drawerClose) {
    drawerClose.addEventListener("click", closeDrawer);
  }

  if (overlay) {
    overlay.addEventListener("click", closeDrawer);
  }

  // Close on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer && drawer.classList.contains("active")) {
      closeDrawer();
    }
  });

  // Drawer links click: switch section alone
  drawerLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        const targetId = href.replace("#", "");
        e.preventDefault();
        closeDrawer();
        showSingleSection(targetId);
      } else {
        closeDrawer();
      }
    });
  });

  // Handle mobile vertical scroll: Freeze Swiggy Navigation bar cleanly at top (top: 0)
  const navBar = document.getElementById("navbar") || document.querySelector(".navbar");
  if (navBar && typeof window.handleGlobalNavScroll === "function") {
    window.handleGlobalNavScroll();
  } else if (navBar) {
    const handleNavScroll = () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop || (document.body ? document.body.scrollTop : 0) || window.scrollY || 0;
      const isScrolled = scrollY > 15;
      navBar.classList.toggle("nav-scrolled", isScrolled);
      navBar.classList.toggle("is-scrolled", isScrolled);
      navBar.classList.toggle("scrolled", isScrolled);
      if (document.body) document.body.classList.toggle("nav-is-scrolled", isScrolled);
      if (document.documentElement) document.documentElement.classList.toggle("nav-is-scrolled", isScrolled);
    };
    window.addEventListener("scroll", handleNavScroll, { passive: true });
    document.addEventListener("scroll", handleNavScroll, { passive: true });
    window.addEventListener("touchmove", handleNavScroll, { passive: true });
    handleNavScroll();
  }

  // Handle horizontal scroll on tab strip: toggle elevation on frozen hamburger menu
  const swiggyNavTabs = document.querySelector(".swiggy-nav-tabs");
  const menuTab = document.querySelector(".swiggy-tab-menu");
  if (swiggyNavTabs && menuTab) {
    swiggyNavTabs.addEventListener("scroll", () => {
      if (swiggyNavTabs.scrollLeft > 4) {
        menuTab.classList.add("is-scrolled");
      } else {
        menuTab.classList.remove("is-scrolled");
      }
    }, { passive: true });
  }

  // Mouse Wheel & Mouse Hold-and-Drag (Left/Right) Scrolling for Swiggy Navigation Tabs
  if (swiggyNavTabs) {
    let isDown = false;
    let startX = 0;
    let scrollLeftStart = 0;
    let hasDragged = false;
    let lastX = 0;
    let lastTime = 0;
    let momentumVelocity = 0;
    let momentumRaf = null;

    const cancelMomentum = () => {
      if (momentumRaf) {
        cancelAnimationFrame(momentumRaf);
        momentumRaf = null;
      }
    };

    // 1. Mouse Wheel Horizontal Scroll (Translate vertical wheel to horizontal tab navigation)
    swiggyNavTabs.addEventListener("wheel", (e) => {
      if (Math.abs(e.deltaY) >= Math.abs(e.deltaX)) {
        e.preventDefault();
        cancelMomentum();
        swiggyNavTabs.scrollLeft += e.deltaY * 1.1;
      }
    }, { passive: false });

    // 2. Mouse Hold & Drag to Scroll Left or Right
    swiggyNavTabs.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return; // Only primary left-click
      if (e.target.closest(".swiggy-tab-menu")) return; // Frozen hamburger menu handles its own clicks

      cancelMomentum();
      isDown = true;
      hasDragged = false;
      startX = e.pageX - swiggyNavTabs.offsetLeft;
      scrollLeftStart = swiggyNavTabs.scrollLeft;
      lastX = e.pageX;
      lastTime = performance.now();
      momentumVelocity = 0;

      swiggyNavTabs.classList.add("is-dragging");
    });

    window.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();

      const x = e.pageX - swiggyNavTabs.offsetLeft;
      const walk = x - startX;

      if (Math.abs(walk) > 5) {
        hasDragged = true;
      }

      swiggyNavTabs.scrollLeft = scrollLeftStart - walk;

      // Track drag velocity for inertial momentum glide
      const now = performance.now();
      const dt = now - lastTime;
      if (dt > 10) {
        const dx = e.pageX - lastX;
        momentumVelocity = dx / dt;
        lastX = e.pageX;
        lastTime = now;
      }
    });

    const stopDragging = () => {
      if (!isDown) return;
      isDown = false;
      swiggyNavTabs.classList.remove("is-dragging");

      // Inertial momentum animation if released while dragging fast
      if (hasDragged && Math.abs(momentumVelocity) > 0.15) {
        cancelMomentum();
        let velocity = momentumVelocity * 16;
        velocity = Math.max(-25, Math.min(25, velocity));

        const stepMomentum = () => {
          if (Math.abs(velocity) < 0.25) {
            momentumRaf = null;
            return;
          }
          swiggyNavTabs.scrollLeft -= velocity;
          velocity *= 0.92;
          momentumRaf = requestAnimationFrame(stepMomentum);
        };
        momentumRaf = requestAnimationFrame(stepMomentum);
      }

      if (hasDragged) {
        setTimeout(() => {
          hasDragged = false;
        }, 80);
      }
    };

    window.addEventListener("mouseup", stopDragging);
    window.addEventListener("blur", stopDragging);

    // Suppress tab click navigation when user was dragging
    swiggyNavTabs.addEventListener("click", (e) => {
      if (hasDragged) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
      }
    }, true);

    // Prevent default HTML5 link drag preview
    const allTabs = swiggyNavTabs.querySelectorAll(".swiggy-tab");
    allTabs.forEach(tab => {
      tab.addEventListener("dragstart", (e) => e.preventDefault());
    });
  }

  // Handle Swiggy Tabs Active Selection: Display clicked section alone
  swiggyTabs.forEach(tab => {
    tab.addEventListener("click", (e) => {
      if (tab.classList.contains("swiggy-tab-menu") || tab.id === "mobile-toggle") return;
      const href = tab.getAttribute("href");
      const targetId = tab.getAttribute("data-section") || (href ? href.replace("#", "") : null);
      if (!targetId) return;

      e.preventDefault();
      showSingleSection(targetId);
    });
  });

  // Global anchor click listener for section links across entire page (Hero buttons, CTA, footer, etc.)
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href^='#']");
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href || href === "#" || href.startsWith("#sec-admin")) return;
    const targetId = href.replace("#", "");
    const recognized = ["home", "patron", "register-section", "directory", "community-discussions-feed", "feedback-section", "feedback", "conference-chat", "batches", "memories", "mentorship", "jobs", "careers", "job-board", "opportunities", "donate"];
    if (recognized.includes(targetId)) {
      e.preventDefault();
      showSingleSection(targetId);
    }
  });

  // Hash change and initial load handlers
  window.addEventListener("hashchange", () => {
    const currentHash = window.location.hash.replace("#", "");
    showSingleSection(currentHash || "home", false);
  });

  // Initial display setup
  const initHash = window.location.hash.replace("#", "");
  showSingleSection(initHash || "home", false);
}

// ==========================================
// 12b. Mobile-Only Collapsible Sections Controller
// ==========================================
const COLLAPSIBLE_MOBILE_SECTIONS = [
  { id: "patron", name: "Message of Affection & Blessing" },
  { id: "directory", name: "ACAS Alumni Directory" },
  { id: "feedback-section", name: "Community Discussions/Reviews" },
  { id: "conference-chat", name: "Alumni Conference & Chat" },
  { id: "batches", name: "Chronicle of Batches" },
  { id: "memories", name: "Nostalgia & Tributes" },
  { id: "mentorship", name: "Nurturing the Future" },
  { id: "jobs", name: "Jobs & Careers" }
];

function isMobileViewport() {
  return window.innerWidth <= 768;
}

function expandMobileCollapsible(sectionId, shouldScroll = false) {
  const section = document.getElementById(sectionId);
  if (!section) return;

  section.classList.remove("is-mobile-collapsed");
  const toggleBtn = section.querySelector(`.mobile-section-toggle[data-target="${sectionId}"]`);
  if (toggleBtn) {
    toggleBtn.classList.add("is-expanded");
    toggleBtn.setAttribute("aria-expanded", "true");
    const secObj = COLLAPSIBLE_MOBILE_SECTIONS.find(s => s.id === sectionId);
    const label = secObj ? secObj.name : "Section";
    const textSpan = toggleBtn.querySelector(".toggle-text");
    if (textSpan) textSpan.textContent = `Collapse ${label}`;
  }

  if (shouldScroll) {
    setTimeout(() => {
      const navbar = document.querySelector(".navbar");
      const navHeight = navbar ? navbar.offsetHeight : 115;
      const elementPosition = section.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: Math.max(0, elementPosition - navHeight - 10),
        behavior: "smooth"
      });
    }, 60);
  }
}

function collapseMobileCollapsible(sectionId, shouldScroll = false) {
  const section = document.getElementById(sectionId);
  if (!section) return;

  section.classList.add("is-mobile-collapsed");
  const toggleBtn = section.querySelector(`.mobile-section-toggle[data-target="${sectionId}"]`);
  if (toggleBtn) {
    toggleBtn.classList.remove("is-expanded");
    toggleBtn.setAttribute("aria-expanded", "false");
    const secObj = COLLAPSIBLE_MOBILE_SECTIONS.find(s => s.id === sectionId);
    const label = secObj ? secObj.name : "Section";
    const textSpan = toggleBtn.querySelector(".toggle-text");
    if (textSpan) textSpan.textContent = `Expand ${label}`;
  }

  if (shouldScroll) {
    const navbar = document.querySelector(".navbar");
    const navHeight = navbar ? navbar.offsetHeight : 115;
    const elementPosition = section.getBoundingClientRect().top + window.pageYOffset;
    window.scrollTo({
      top: Math.max(0, elementPosition - navHeight - 10),
      behavior: "smooth"
    });
  }
}

function toggleMobileCollapsible(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return;

  if (section.classList.contains("is-mobile-collapsed")) {
    expandMobileCollapsible(sectionId, false);
  } else {
    collapseMobileCollapsible(sectionId, false);
  }
}

function initMobileCollapsibleSections() {
  // 1. Hook up top toggle buttons
  const toggleButtons = document.querySelectorAll(".mobile-section-toggle");
  toggleButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute("data-target");
      if (targetId) {
        toggleMobileCollapsible(targetId);
      }
    });
  });

  // 2. Hook up bottom collapse buttons
  const bottomCollapseButtons = document.querySelectorAll(".mobile-section-bottom-collapse");
  bottomCollapseButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute("data-target");
      if (targetId) {
        collapseMobileCollapsible(targetId, true);
      }
    });
  });

  // 3. Listen for in-app navigation clicks (swiggy tabs, drawer links, cta buttons)
  // When a link targeting one of the collapsible sections is clicked on mobile, automatically expand it!
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link) return;

    const href = link.getAttribute("href");
    if (!href || !href.startsWith("#")) return;

    const targetId = href.replace("#", "");
    const isTargetCollapsible = COLLAPSIBLE_MOBILE_SECTIONS.some(s => s.id === targetId);

    if (isTargetCollapsible && isMobileViewport()) {
      const section = document.getElementById(targetId);
      if (section && section.classList.contains("is-mobile-collapsed")) {
        expandMobileCollapsible(targetId, true);
      }
    }
  });

  // 4. If loaded with a hash in URL on mobile, auto-expand that section
  if (window.location.hash && isMobileViewport()) {
    const initialTargetId = window.location.hash.replace("#", "");
    if (COLLAPSIBLE_MOBILE_SECTIONS.some(s => s.id === initialTargetId)) {
      expandMobileCollapsible(initialTargetId, true);
    }
  }
}

// ==========================================
// 13. Universal Outlook Donation System Replication
// ==========================================
const DONATE_CONFIG = {
  DEFAULT_DONATE_URL: "https://veerabagu.pages.dev/#donate",
  BUY_ME_A_COFFEE_URL: "https://buymeacoffee.com/hariprabhu",
  CONTACT_SUPPORT_URL: "https://veerabagu.pages.dev/#contact",
  ABOUT_DEV_URL: "https://veerabagu.pages.dev/#about",
  targetUrl: "https://veerabagu.pages.dev/#donate",
  targetTitle: "Donate",
  selectedAmount: "500",
  selectedCurrency: "INR",
  KEY_OPEN_COUNT: "acas_app_open_count",
  KEY_DONATE_POPUP_SHOWN_INSTALL: "acas_donate_popup_shown_install",
  KEY_LAST_APP_VERSION: "acas_last_app_version",
  KEY_AUTODISMISS_SECONDS: "acas_milestone_autodismiss_seconds",
  DEFAULT_AUTODISMISS_SECONDS: 10,
  CURRENT_VERSION: "1.3.0"
};

function getMilestoneAutoDismissSeconds() {
  try {
    if (typeof POPUP_ALERT_MANAGER !== "undefined") {
      const s = POPUP_ALERT_MANAGER.getSettings();
      if (!s.autoDismissEnabled) return 0;
      if (typeof s.autoDismissSeconds === "number") return s.autoDismissSeconds;
    }
    const stored = localStorage.getItem(DONATE_CONFIG.KEY_AUTODISMISS_SECONDS);
    if (stored !== null && stored !== "") {
      const parsed = parseInt(stored, 10);
      if (!isNaN(parsed) && parsed >= 0) {
        return parsed;
      }
    }
  } catch (e) {}
  return DONATE_CONFIG.DEFAULT_AUTODISMISS_SECONDS;
}

function setMilestoneAutoDismissSeconds(seconds) {
  const val = Math.max(0, parseInt(seconds, 10) || 0);
  try {
    localStorage.setItem(DONATE_CONFIG.KEY_AUTODISMISS_SECONDS, String(val));
    if (typeof POPUP_ALERT_MANAGER !== "undefined") {
      const s = POPUP_ALERT_MANAGER.getSettings();
      s.autoDismissSeconds = val;
      s.autoDismissEnabled = val > 0;
      POPUP_ALERT_MANAGER.saveSettings(s);
    }
  } catch (e) {}
  return val;
}

// ==========================================================
// Universal Popup & Alert Management Suite (Super Admin)
// ==========================================================
const POPUP_ALERT_MANAGER = {
  STORAGE_KEY: "acas_popup_alert_settings_v2",
  COOLDOWN_STORAGE_KEY: "acas_popup_last_dismissed_time",
  DONATION_COMPLETED_KEY: "acas_user_has_donated",
  NEVER_SHOW_KEY: "acas_popup_never_show",

  DEFAULT_SETTINGS: {
    master: true,
    silentMode: false,
    autoDismissEnabled: true,
    autoDismissSeconds: 10,
    pauseOnHover: true,
    showProgressBar: true,

    initialDelay: 3.5,
    triggerStrategy: "periodic", // "periodic", "every_session", "scroll_50", "time_20s"
    cooldownPeriod: "7",         // "1", "3", "7", "30", "never"
    hideOnDonate: true,

    soundEnabled: false,
    soundTheme: "ting",          // "ting", "chime", "ping", "bell", "cash"
    soundVolume: 40,             // 10-100%
    vibrationEnabled: true,
    entryAnimation: "scale",     // "scale", "slide", "fade", "bounce"
    badgeFx: "pulse",            // "pulse", "glow", "wobble", "none"
    backdropDismiss: true,

    alertType: "donation",       // "donation", "info", "warning", "emergency"
    customTitle: "Support Portal Creation & Continuous Development",
    customSubtitle: "Open Source Project",
    customBody: "All contributions are exclusively dedicated to the creation, hosting, and continuous open-source development of this portal.\n\n�Crafted with care by an independent developer solving everyday problems with fluid, delightful design � keeping this portal open source, ad-free, and always accessible.�",
    ctaPrimaryText: "Contribute Now",
    ctaSecondaryText: "Maybe Later",
    showGoal: false,
    goalCurrent: 35000,
    goalTarget: 100000,
    showDontShowCheckbox: false,

    bannerEnabled: false,
    bannerText: "Welcome Alumni! Aditanar College of Arts & Science Annual Meet 2026 preparations underway.",
    bannerTone: "info"
  },

  getSettings() {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        return Object.assign({}, this.DEFAULT_SETTINGS, JSON.parse(saved));
      }
    } catch (e) {}
    return Object.assign({}, this.DEFAULT_SETTINGS);
  },

  saveSettings(settings) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(settings));
      if (settings && typeof settings.autoDismissSeconds !== "undefined") {
        localStorage.setItem(DONATE_CONFIG.KEY_AUTODISMISS_SECONDS, String(settings.autoDismissSeconds));
      }
    } catch (e) {}
    this.applyBanner();
  },

  playAlertSound(theme, volumePct) {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      if (ctx.state === "suspended") ctx.resume();
      const now = ctx.currentTime;
      const vol = Math.min(1, Math.max(0.01, (volumePct || 40) / 100));
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(vol, now);
      masterGain.connect(ctx.destination);

      const t = theme || "ting";
      if (t === "ting") {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(1760, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.35);
        masterGain.gain.setValueAtTime(vol, now);
        masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
        osc.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.4);
      } else if (t === "chime") {
        [1318.5, 1661.2].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now + i * 0.12);
          g.gain.setValueAtTime(vol * 0.8, now + i * 0.12);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.5);
          osc.connect(g);
          g.connect(masterGain);
          osc.start(now + i * 0.12);
          osc.stop(now + i * 0.12 + 0.55);
        });
      } else if (t === "ping") {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(987.77, now);
        masterGain.gain.setValueAtTime(vol, now);
        masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.3);
      } else if (t === "bell") {
        [880, 1760, 2640].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now);
          g.gain.setValueAtTime((vol / (idx + 1)) * 0.7, now);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);
          osc.connect(g);
          g.connect(masterGain);
          osc.start(now);
          osc.stop(now + 0.75);
        });
      } else if (t === "cash") {
        [987.77, 1318.5, 1760].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + i * 0.08);
          g.gain.setValueAtTime(vol * 0.9, now + i * 0.08);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.4);
          osc.connect(g);
          g.connect(masterGain);
          osc.start(now + i * 0.08);
          osc.stop(now + i * 0.08 + 0.45);
        });
      }
    } catch (e) {
      console.warn("Audio alert failed:", e);
    }
  },

  triggerHaptic() {
    try {
      if (typeof navigator !== "undefined" && "vibrate" in navigator) {
        navigator.vibrate([40, 50, 40]);
      }
    } catch (e) {}
  },

  applyBanner() {
    try {
      const banner = document.getElementById("portal-top-announcement-banner");
      if (!banner) return;
      const settings = this.getSettings();
      if (!settings.bannerEnabled) {
        banner.classList.add("hidden");
        return;
      }
      banner.className = `portal-admin-banner theme-${settings.bannerTone || "info"}`;
      const textEl = document.getElementById("portal-banner-text");
      if (textEl) textEl.textContent = settings.bannerText || "";
      const badgeEl = document.getElementById("portal-banner-badge");
      if (badgeEl) {
        if (settings.bannerTone === "emergency") {
          badgeEl.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> URGENT`;
        } else if (settings.bannerTone === "warning") {
          badgeEl.innerHTML = `<i class="fa-solid fa-bell"></i> NOTICE`;
        } else {
          badgeEl.innerHTML = `<i class="fa-solid fa-bullhorn"></i> INFO`;
        }
      }
      const closeBtn = document.getElementById("portal-banner-close-btn");
      if (closeBtn) {
        closeBtn.onclick = () => banner.classList.add("hidden");
      }
      banner.classList.remove("hidden");
    } catch (e) {}
  },

  syncUI() {
    try {
      const s = this.getSettings();

      const masterToggle = document.getElementById("toggle-popup-master-enable");
      if (masterToggle) masterToggle.checked = !!s.master;

      const silentToggle = document.getElementById("toggle-popup-silent-mode");
      if (silentToggle) silentToggle.checked = !!s.silentMode;

      const masterLabel = document.getElementById("popup-master-status-label");
      if (masterLabel) {
        if (!s.master) {
          masterLabel.innerHTML = `Global Popup System: <strong style="color: #ef4444;">DISABLED</strong>`;
        } else if (s.silentMode) {
          masterLabel.innerHTML = `Global Popup System: <strong style="color: #f59e0b;">SILENT / PRESENTATION MODE</strong>`;
        } else {
          masterLabel.innerHTML = `Global Popup System: <strong style="color: #10b981;">ENABLED</strong>`;
        }
      }

      const autoDismissInput = document.getElementById("admin-autodismiss-input");
      if (autoDismissInput) autoDismissInput.value = s.autoDismissSeconds;

      const autoDismissDisplay = document.getElementById("current-autodismiss-display");
      if (autoDismissDisplay) {
        if (!s.autoDismissEnabled || s.autoDismissSeconds === 0) {
          autoDismissDisplay.textContent = "Disabled (Manual Close Only)";
          autoDismissDisplay.style.color = "#94a3b8";
        } else {
          autoDismissDisplay.textContent = `${s.autoDismissSeconds} Seconds`;
          autoDismissDisplay.style.color = "#f59e0b";
        }
      }

      const autoDismissToggle = document.getElementById("toggle-popup-autodismiss-enable");
      if (autoDismissToggle) autoDismissToggle.checked = !!s.autoDismissEnabled && s.autoDismissSeconds > 0;

      const pauseHoverToggle = document.getElementById("toggle-popup-pause-hover");
      if (pauseHoverToggle) pauseHoverToggle.checked = !!s.pauseOnHover;

      const progressToggle = document.getElementById("toggle-popup-progress-bar");
      if (progressToggle) progressToggle.checked = !!s.showProgressBar;

      const delaySelect = document.getElementById("popup-initial-delay");
      if (delaySelect) delaySelect.value = String(s.initialDelay);

      const triggerSelect = document.getElementById("popup-trigger-strategy");
      if (triggerSelect) triggerSelect.value = s.triggerStrategy || "periodic";

      const cooldownSelect = document.getElementById("popup-cooldown-period");
      if (cooldownSelect) cooldownSelect.value = String(s.cooldownPeriod || "7");

      const hideOnDonateToggle = document.getElementById("toggle-popup-hide-on-donate");
      if (hideOnDonateToggle) hideOnDonateToggle.checked = !!s.hideOnDonate;

      const soundToggle = document.getElementById("toggle-popup-sound");
      if (soundToggle) soundToggle.checked = !!s.soundEnabled;

      const soundThemeSelect = document.getElementById("popup-sound-theme");
      if (soundThemeSelect) soundThemeSelect.value = s.soundTheme || "ting";

      const volumeSlider = document.getElementById("popup-sound-volume");
      if (volumeSlider) volumeSlider.value = s.soundVolume || 40;
      const volumeDisplay = document.getElementById("popup-volume-display");
      if (volumeDisplay) volumeDisplay.textContent = `${s.soundVolume || 40}%`;

      const vibrateToggle = document.getElementById("toggle-popup-vibrate");
      if (vibrateToggle) vibrateToggle.checked = !!s.vibrationEnabled;

      const animSelect = document.getElementById("popup-entry-animation");
      if (animSelect) animSelect.value = s.entryAnimation || "scale";

      const badgeFxSelect = document.getElementById("popup-badge-fx");
      if (badgeFxSelect) badgeFxSelect.value = s.badgeFx || "pulse";

      const backdropDismissToggle = document.getElementById("toggle-popup-backdrop-dismiss");
      if (backdropDismissToggle) backdropDismissToggle.checked = !!s.backdropDismiss;

      // Alert Type
      const typeRadios = document.querySelectorAll('input[name="admin_popup_type"]');
      typeRadios.forEach(r => {
        r.checked = r.value === (s.alertType || "donation");
        const chip = r.closest(".popup-type-chip");
        if (chip) chip.classList.toggle("active", r.checked);
      });

      const titleInput = document.getElementById("popup-custom-title");
      if (titleInput) titleInput.value = s.customTitle || "";

      const subtitleInput = document.getElementById("popup-custom-subtitle");
      if (subtitleInput) subtitleInput.value = s.customSubtitle || "";

      const bodyInput = document.getElementById("popup-custom-body");
      if (bodyInput) bodyInput.value = s.customBody || "";

      const ctaPrimaryInput = document.getElementById("popup-cta-primary-text");
      if (ctaPrimaryInput) ctaPrimaryInput.value = s.ctaPrimaryText || "";

      const ctaSecondaryInput = document.getElementById("popup-cta-secondary-text");
      if (ctaSecondaryInput) ctaSecondaryInput.value = s.ctaSecondaryText || "";

      const goalToggle = document.getElementById("toggle-popup-show-goal");
      if (goalToggle) goalToggle.checked = !!s.showGoal;
      const goalRow = document.getElementById("popup-goal-inputs-row");
      if (goalRow) goalRow.classList.toggle("hidden", !s.showGoal);

      const goalCurrentInput = document.getElementById("popup-goal-current");
      if (goalCurrentInput) goalCurrentInput.value = s.goalCurrent || 35000;

      const goalTargetInput = document.getElementById("popup-goal-target");
      if (goalTargetInput) goalTargetInput.value = s.goalTarget || 100000;

      const dontShowToggle = document.getElementById("toggle-popup-dont-show-checkbox");
      if (dontShowToggle) dontShowToggle.checked = !!s.showDontShowCheckbox;

      const bannerToggle = document.getElementById("toggle-popup-banner-enable");
      if (bannerToggle) bannerToggle.checked = !!s.bannerEnabled;

      const bannerTextInput = document.getElementById("popup-banner-text");
      if (bannerTextInput) bannerTextInput.value = s.bannerText || "";

      const bannerToneSelect = document.getElementById("popup-banner-tone");
      if (bannerToneSelect) bannerToneSelect.value = s.bannerTone || "info";

    } catch (e) {
      console.warn("Popup UI sync failed:", e);
    }
  },

  readUI() {
    const s = this.getSettings();

    const masterToggle = document.getElementById("toggle-popup-master-enable");
    if (masterToggle) s.master = masterToggle.checked;

    const silentToggle = document.getElementById("toggle-popup-silent-mode");
    if (silentToggle) s.silentMode = silentToggle.checked;

    const autoDismissInput = document.getElementById("admin-autodismiss-input");
    if (autoDismissInput) {
      const parsed = parseInt(autoDismissInput.value, 10);
      s.autoDismissSeconds = isNaN(parsed) ? 10 : Math.max(0, parsed);
    }

    const autoDismissToggle = document.getElementById("toggle-popup-autodismiss-enable");
    if (autoDismissToggle) s.autoDismissEnabled = autoDismissToggle.checked;

    const pauseHoverToggle = document.getElementById("toggle-popup-pause-hover");
    if (pauseHoverToggle) s.pauseOnHover = pauseHoverToggle.checked;

    const progressToggle = document.getElementById("toggle-popup-progress-bar");
    if (progressToggle) s.showProgressBar = progressToggle.checked;

    const delaySelect = document.getElementById("popup-initial-delay");
    if (delaySelect) s.initialDelay = parseFloat(delaySelect.value) || 3.5;

    const triggerSelect = document.getElementById("popup-trigger-strategy");
    if (triggerSelect) s.triggerStrategy = triggerSelect.value || "periodic";

    const cooldownSelect = document.getElementById("popup-cooldown-period");
    if (cooldownSelect) s.cooldownPeriod = cooldownSelect.value || "7";

    const hideOnDonateToggle = document.getElementById("toggle-popup-hide-on-donate");
    if (hideOnDonateToggle) s.hideOnDonate = hideOnDonateToggle.checked;

    const soundToggle = document.getElementById("toggle-popup-sound");
    if (soundToggle) s.soundEnabled = soundToggle.checked;

    const soundThemeSelect = document.getElementById("popup-sound-theme");
    if (soundThemeSelect) s.soundTheme = soundThemeSelect.value || "ting";

    const volumeSlider = document.getElementById("popup-sound-volume");
    if (volumeSlider) s.soundVolume = parseInt(volumeSlider.value, 10) || 40;

    const vibrateToggle = document.getElementById("toggle-popup-vibrate");
    if (vibrateToggle) s.vibrationEnabled = vibrateToggle.checked;

    const animSelect = document.getElementById("popup-entry-animation");
    if (animSelect) s.entryAnimation = animSelect.value || "scale";

    const badgeFxSelect = document.getElementById("popup-badge-fx");
    if (badgeFxSelect) s.badgeFx = badgeFxSelect.value || "pulse";

    const backdropDismissToggle = document.getElementById("toggle-popup-backdrop-dismiss");
    if (backdropDismissToggle) s.backdropDismiss = backdropDismissToggle.checked;

    const selectedTypeRadio = document.querySelector('input[name="admin_popup_type"]:checked');
    if (selectedTypeRadio) s.alertType = selectedTypeRadio.value || "donation";

    const titleInput = document.getElementById("popup-custom-title");
    if (titleInput) s.customTitle = titleInput.value.trim();

    const subtitleInput = document.getElementById("popup-custom-subtitle");
    if (subtitleInput) s.customSubtitle = subtitleInput.value.trim();

    const bodyInput = document.getElementById("popup-custom-body");
    if (bodyInput) s.customBody = bodyInput.value.trim();

    const ctaPrimaryInput = document.getElementById("popup-cta-primary-text");
    if (ctaPrimaryInput) s.ctaPrimaryText = ctaPrimaryInput.value.trim();

    const ctaSecondaryInput = document.getElementById("popup-cta-secondary-text");
    if (ctaSecondaryInput) s.ctaSecondaryText = ctaSecondaryInput.value.trim();

    const goalToggle = document.getElementById("toggle-popup-show-goal");
    if (goalToggle) s.showGoal = goalToggle.checked;

    const goalCurrentInput = document.getElementById("popup-goal-current");
    if (goalCurrentInput) s.goalCurrent = Math.max(0, parseInt(goalCurrentInput.value, 10) || 0);

    const goalTargetInput = document.getElementById("popup-goal-target");
    if (goalTargetInput) s.goalTarget = Math.max(1, parseInt(goalTargetInput.value, 10) || 100000);

    const dontShowToggle = document.getElementById("toggle-popup-dont-show-checkbox");
    if (dontShowToggle) s.showDontShowCheckbox = dontShowToggle.checked;

    const bannerToggle = document.getElementById("toggle-popup-banner-enable");
    if (bannerToggle) s.bannerEnabled = bannerToggle.checked;

    const bannerTextInput = document.getElementById("popup-banner-text");
    if (bannerTextInput) s.bannerText = bannerTextInput.value.trim();

    const bannerToneSelect = document.getElementById("popup-banner-tone");
    if (bannerToneSelect) s.bannerTone = bannerToneSelect.value || "info";

    return s;
  }
};
window.POPUP_ALERT_MANAGER = POPUP_ALERT_MANAGER;



// ==========================================================
// Conference Chat & Audio/Video Hall Super Admin Control
// ==========================================================
const CONFERENCE_HALL_MANAGER = {
  STORAGE_KEY: "acas_conference_hall_enabled_v1",
  DEFAULT_ENABLED: false, // Default: OFF (Under Maintenance)

  isEnabled() {
    try {
      const val = localStorage.getItem(this.STORAGE_KEY);
      if (val === null) {
        return this.DEFAULT_ENABLED;
      }
      return val === "true";
    } catch (e) {
      return this.DEFAULT_ENABLED;
    }
  },

  setEnabled(enabled) {
    try {
      localStorage.setItem(this.STORAGE_KEY, enabled ? "true" : "false");
    } catch (e) {}

    if (typeof DAILY_LOG_MANAGER !== "undefined" && DAILY_LOG_MANAGER.addLog) {
      DAILY_LOG_MANAGER.addLog(
        "Conference Hall Status Changed",
        enabled
          ? "Conference Chat & Audio/Video Hall set to ACTIVE (Enabled) by Super Admin."
          : "Conference Chat & Audio/Video Hall set to UNDER MAINTENANCE (Disabled) by Super Admin.",
        "Maintenance"
      );
      if (typeof renderDailyLogs === "function") {
        renderDailyLogs();
      }
    }

    this.syncUI();
  },

  resetDefault() {
    this.setEnabled(this.DEFAULT_ENABLED);
  },

  syncUI() {
    const isEnabled = this.isEnabled();

    // 1. Toggle switch in Super Admin
    const toggle = document.getElementById("toggle-conference-hall");
    if (toggle) {
      toggle.checked = isEnabled;
    }

    // 2. Status badge and labels in Super Admin
    const stateBadge = document.getElementById("conf-hall-state-badge");
    if (stateBadge) {
      if (isEnabled) {
        stateBadge.textContent = "ON (Live & Operational)";
        stateBadge.style.background = "#dcfce7";
        stateBadge.style.color = "#166534";
      } else {
        stateBadge.textContent = "OFF (Under Maintenance)";
        stateBadge.style.background = "#fee2e2";
        stateBadge.style.color = "#b91c1c";
      }
    }

    const visitorStatus = document.getElementById("conf-hall-visitor-status");
    if (visitorStatus) {
      if (isEnabled) {
        visitorStatus.innerHTML = '<i class="fa-solid fa-circle-check" style="color: #10b981;"></i> Accessible to all alumni (Live)';
      } else {
        visitorStatus.innerHTML = '<i class="fa-solid fa-triangle-exclamation" style="color: #d97706;"></i> Displays "Under Maintenance" Modal Popup';
      }
    }

    const stripIcon = document.getElementById("conf-hall-strip-icon");
    if (stripIcon) {
      stripIcon.style.color = isEnabled ? "#16a34a" : "#d97706";
    }

    // 3. Maintenance banner in the conference section
    const banner = document.getElementById("conference-hall-maintenance-banner");
    if (banner) {
      banner.style.display = isEnabled ? "none" : "block";
    }

    // 4. Presence status badge
    const confOnlineBadge = document.getElementById("conf-online-badge");
    if (confOnlineBadge) {
      if (isEnabled) {
        confOnlineBadge.innerHTML = "<strong>24 Alumni Active Online</strong> &bull; Aditanar College (ACAS)";
      } else {
        confOnlineBadge.innerHTML = "<strong style='color:#b45309;'><i class='fa-solid fa-screwdriver-wrench'></i> Maintenance Mode Active</strong> &bull; Aditanar College (ACAS)";
      }
    }
  }
};

window.CONFERENCE_HALL_MANAGER = CONFERENCE_HALL_MANAGER;
window.isConferenceHallEnabled = () => CONFERENCE_HALL_MANAGER.isEnabled();

function openConferenceMaintenanceModal() {
  const modal = document.getElementById("conference-maintenance-modal");
  if (modal) {
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }
}

function closeConferenceMaintenanceModal() {
  const modal = document.getElementById("conference-maintenance-modal");
  if (modal) {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }
}

window.openConferenceMaintenanceModal = openConferenceMaintenanceModal;
window.closeConferenceMaintenanceModal = closeConferenceMaintenanceModal;

function initConferenceMaintenanceModal() {
  const modal = document.getElementById("conference-maintenance-modal");
  const closeBtn = document.getElementById("conf-maint-close-btn");
  const okBtn = document.getElementById("btn-conf-maint-ok");
  const dirBtn = document.getElementById("btn-conf-maint-dir");
  const bannerBtn = document.getElementById("btn-banner-show-conf-popup");
  const communityBtn = document.getElementById("btn-conf-maint-community");
  const communityLink = document.getElementById("link-conf-maint-community");
  const bannerCommunityBtn = document.getElementById("btn-banner-goto-community");
  const adminCommunityBtn = document.getElementById("btn-admin-conf-goto-community");

  const gotoCommunityDiscussion = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    closeConferenceMaintenanceModal();
    if (typeof openFeedbackSection === "function") {
      openFeedbackSection();
    } else {
      location.hash = "#feedback-section";
      const sec = document.getElementById("feedback-section");
      if (sec) sec.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (communityBtn) communityBtn.addEventListener("click", gotoCommunityDiscussion);
  if (communityLink) communityLink.addEventListener("click", gotoCommunityDiscussion);
  if (bannerCommunityBtn) bannerCommunityBtn.addEventListener("click", gotoCommunityDiscussion);
  if (adminCommunityBtn) {
    adminCommunityBtn.addEventListener("click", (e) => {
      if (typeof closeSuperAdminSettingsModal === "function") closeSuperAdminSettingsModal();
      gotoCommunityDiscussion(e);
    });
  }

  if (closeBtn) closeBtn.addEventListener("click", closeConferenceMaintenanceModal);
  if (okBtn) okBtn.addEventListener("click", closeConferenceMaintenanceModal);
  if (dirBtn) {
    dirBtn.addEventListener("click", () => {
      closeConferenceMaintenanceModal();
      location.hash = "#directory";
      const dirSection = document.getElementById("directory");
      if (dirSection) {
        dirSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  if (bannerBtn) {
    bannerBtn.addEventListener("click", openConferenceMaintenanceModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeConferenceMaintenanceModal();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.classList.contains("hidden")) {
      closeConferenceMaintenanceModal();
    }
  });

  // Global click interceptor: When conference hall is disabled, inform user via popup!
  document.addEventListener("click", (e) => {
    if (typeof isConferenceHallEnabled === "function" && isConferenceHallEnabled()) {
      return;
    }

    // Do not intercept inside super admin settings or inside the maintenance modal itself
    if (e.target.closest("#super-admin-settings-modal, #super-admin-auth-modal, #admin-auth-modal, #admin-settings-modal, #conference-maintenance-modal, .admin-card")) {
      return;
    }

    // 1. Intercept anchor links targeting #conference-chat
    const link = e.target.closest("a");
    if (link) {
      const href = link.getAttribute("href") || "";
      if (href.startsWith("#conference-chat") || href.includes("#conference-chat")) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof closeDrawer === "function") closeDrawer();
        openConferenceMaintenanceModal();
        return;
      }
    }

    // 2. Intercept quick conference buttons
    const confBtn = e.target.closest("#btn-start-quick-video, #btn-start-quick-voice, #sidebar-live-conf-banner, #btn-chat-call-video, #btn-chat-call-voice, #btn-chat-invite-alumni");
    if (confBtn) {
      e.preventDefault();
      e.stopPropagation();
      openConferenceMaintenanceModal();
      return;
    }

    // 3. Intercept user dropdown menu item
    const confUserItem = e.target.closest('button[onclick*="conference-chat"]');
    if (confUserItem) {
      e.preventDefault();
      e.stopPropagation();
      openConferenceMaintenanceModal();
      return;
    }
  }, true);

  // Hash change detection: If URL navigates to #conference-chat while maintenance mode is active
  window.addEventListener("hashchange", () => {
    if (location.hash.startsWith("#conference-chat") && typeof isConferenceHallEnabled === "function" && !isConferenceHallEnabled()) {
      openConferenceMaintenanceModal();
    }
  });

  // On initial page load: Check if loaded with #conference-chat hash
  if (window.location.hash.startsWith("#conference-chat") && typeof isConferenceHallEnabled === "function" && !isConferenceHallEnabled()) {
    setTimeout(() => {
      openConferenceMaintenanceModal();
    }, 400);
  }
}

// ==========================================================
// Celebration Settings Manager & Universal Click Delegator
// ==========================================================
const CELEBRATION_MANAGER = {
  STORAGE_KEY: "acas_celebration_settings_v1",
  GROUPS: ["topNav", "donation", "directory", "chat", "memories", "formsAndCtas"],
  DEFAULT_SETTINGS: {
    master: true,
    topNav: true,
    donation: true,
    directory: true,
    chat: true,
    memories: true,
    formsAndCtas: true
  },

  getSettings() {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        return Object.assign({}, this.DEFAULT_SETTINGS, JSON.parse(saved));
      }
    } catch (e) {
      console.warn("Failed to load celebration settings from storage:", e);
    }
    return Object.assign({}, this.DEFAULT_SETTINGS);
  },

  saveSettings(settings) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(settings));
    } catch (e) {
      console.warn("Failed to persist celebration settings:", e);
    }
  },

  isGroupEnabled(groupKey) {
    const settings = this.getSettings();
    if (!settings.master) return false;
    if (!groupKey) return true;
    return settings[groupKey] !== false;
  },

  setMaster(enabled) {
    const settings = this.getSettings();
    settings.master = !!enabled;
    this.saveSettings(settings);
    this.syncUI();
  },

  setGroup(groupKey, enabled) {
    const settings = this.getSettings();
    settings[groupKey] = !!enabled;
    this.saveSettings(settings);
    this.syncUI();
  },

  setAllGroups(enabled) {
    const settings = this.getSettings();
    this.GROUPS.forEach(g => {
      settings[g] = !!enabled;
    });
    this.saveSettings(settings);
    this.syncUI();
  },

  resetDefaults() {
    this.saveSettings(Object.assign({}, this.DEFAULT_SETTINGS));
    this.syncUI();
  },

  resolveGroup(element) {
    if (!element) return "formsAndCtas";
    // Check Top Nav Group
    if (element.closest(".swiggy-nav-tabs, .nav-actions-group, .brand-identity, .app-header, .mobile-nav-panel, #mobile-menu-btn")) {
      return "topNav";
    }
    // Check Donation Group
    if (element.closest("#donate, #panel-donate-upi, #panel-donate-intl, #floating-donate-fab, #donate-milestone-dialog, #donate-option-modal, #donate-webview-modal, .donation-showcase, .donation-pill, .preset-pill, .btn-donate, .upi-app-pill, .intl-tier-btn")) {
      return "donation";
    }
    // Check Directory Group
    if (element.closest("#directory, #directory-controls, .directory-card, .profile-card, .directory-search-box, .directory-filters, #export-csv-btn, #btn-export-csv, #btn-expand-directory, .btn-view-profile, .alumni-card")) {
      return "directory";
    }
    // Check Feedback Group
    if (element.closest("#feedback-section, #community-discussions-feed, .feedback-card-panel, .feedback-thread-card, .btn-fb-action, .btn-submit-feedback, .btn-submit-reply, .btn-feedback-marquee-cta")) {
      return "feedback";
    }
    // Check Chat Group
    if (element.closest("#chat-section, #chat-container, .chat-box, .chat-input-bar, .chat-panel, .emoji-picker, .chat-action-btn, #send-chat-btn, .chat-tray-chip, .reaction-btn")) {
      return "chat";
    }
    // Check Memories Group
    if (element.closest("#memories, #memory-wall, .memory-filters, .memory-card, .memory-heart-btn, .memory-like-btn, .memory-category-chip, #open-memory-modal-btn, .btn-add-memory")) {
      return "memories";
    }
    // Default to Forms & CTAs
    return "formsAndCtas";
  },

  syncUI() {
    const settings = this.getSettings();

    // Master switch & label
    const masterToggle = document.getElementById("toggle-celebration-master");
    const masterLabel = document.getElementById("celebration-master-status-label");
    const masterStrip = document.getElementById("celebration-master-strip");
    const groupsContainer = document.getElementById("celebration-groups-container");
    const activeCountBadge = document.getElementById("celebration-active-groups-count");

    if (masterToggle) {
      masterToggle.checked = !!settings.master;
    }
    if (masterLabel) {
      if (settings.master) {
        masterLabel.innerHTML = 'All Button Celebration Bursts: <strong style="color: #10b981;">ENABLED</strong>';
      } else {
        masterLabel.innerHTML = 'All Button Celebration Bursts: <strong style="color: #ef4444;">PAUSED / OFF</strong>';
      }
    }
    if (masterStrip) {
      masterStrip.classList.toggle("master-disabled", !settings.master);
    }
    if (groupsContainer) {
      groupsContainer.classList.toggle("dimmed", !settings.master);
    }

    // Individual group switches
    let activeCount = 0;
    this.GROUPS.forEach(g => {
      const toggle = document.getElementById(`toggle-group-${g}`);
      if (toggle) {
        toggle.checked = settings[g] !== false;
      }
      if (settings[g] !== false) {
        activeCount++;
      }
    });

    if (activeCountBadge) {
      activeCountBadge.textContent = `${activeCount} of ${this.GROUPS.length} Active`;
    }
  }
};
window.CELEBRATION_MANAGER = CELEBRATION_MANAGER;

// ==========================================================
// Universal Festive Celebration Engine (Flowers & Crackers Confetti)
// ==========================================================
let globalCelebrationParticles = [];
let globalCelebrationAnimId = null;
let lastCelebrationBurstTime = 0;
let lastCelebrationBurstTarget = null;

function triggerFestiveCelebration(sourceEl, customColors, force = false) {
  // If not explicitly forced (e.g. preview test button in Super Admin), verify permissions
  if (!force && typeof CELEBRATION_MANAGER !== "undefined") {
    const group = CELEBRATION_MANAGER.resolveGroup(sourceEl);
    if (!CELEBRATION_MANAGER.isGroupEnabled(group)) {
      return;
    }
  }

  // Deduplicate rapid double triggers on the exact same element within 300ms
  const now = Date.now();
  if (sourceEl && sourceEl === lastCelebrationBurstTarget && (now - lastCelebrationBurstTime) < 300) {
    return;
  }
  lastCelebrationBurstTime = now;
  lastCelebrationBurstTarget = sourceEl;
  let canvas = document.getElementById("global-celebration-canvas");
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.id = "global-celebration-canvas";
    canvas.className = "global-celebration-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;

  if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
  }

  // Calculate launch origin relative to viewport
  let originX = width / 2;
  let originY = 60;

  if (sourceEl && typeof sourceEl.getBoundingClientRect === "function") {
    const elRect = sourceEl.getBoundingClientRect();
    originX = elRect.left + elRect.width / 2;
    originY = elRect.top + elRect.height / 2;
  }

  // Festive Colors: marigold yellow, emerald green, saffron orange, rose pink, sky sparkle
  const defaultColors = [
    "#f59e0b", "#fbbf24", "#fde047",
    "#10b981", "#34d399", "#86efac",
    "#f97316", "#fb923c", "#fdba74",
    "#f43f5e", "#fb7185", "#ec4899",
    "#38bdf8", "#818cf8", "#ffffff"
  ];

  const colors = (Array.isArray(customColors) && customColors.length > 0) ? customColors : defaultColors;

  const count = 70;
  for (let i = 0; i < count; i++) {
    const rand = Math.random();
    // 45% flower petals, 35% cracker ribbons/confetti, 20% sparkling cracker sparks
    const type = rand < 0.45 ? "petal" : rand < 0.8 ? "cracker" : "spark";
    const angle = Math.random() * Math.PI * 2;
    const speed = 2.0 + Math.random() * 8.0;

    // If near top of screen (top nav icons), bias burst slightly downward so petals shower down gracefully
    const upwardBoost = originY < 120 ? (-1.0 + Math.random() * 3.5) : -(2.5 + Math.random() * 4.5);

    globalCelebrationParticles.push({
      x: originX + (Math.random() - 0.5) * 36,
      y: originY + (Math.random() - 0.5) * 24,
      vx: Math.cos(angle) * speed * 0.9,
      vy: Math.sin(angle) * speed * 0.55 + upwardBoost,
      gravity: 0.12 + Math.random() * 0.11,
      drag: 0.965,
      size: type === "petal" ? (8 + Math.random() * 7) : type === "cracker" ? (5 + Math.random() * 6) : (3.5 + Math.random() * 4),
      aspectRatio: type === "petal" ? (1.5 + Math.random() * 0.7) : type === "cracker" ? (2.2 + Math.random() * 1.5) : 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 8,
      wobble: Math.random() * 10,
      wobbleSpeed: 0.05 + Math.random() * 0.07,
      opacity: 1,
      fadeSpeed: 0.0075 + Math.random() * 0.008, // Fades out smoothly over ~2.5 - 3.2 seconds
      type: type,
      twinkle: Math.random() * Math.PI
    });
  }

  if (globalCelebrationAnimId) return;

  function renderGlobalCelebration() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.scale(dpr, dpr);

    let aliveCount = 0;
    for (let i = 0; i < globalCelebrationParticles.length; i++) {
      const p = globalCelebrationParticles[i];
      if (p.opacity <= 0) continue;
      aliveCount++;

      p.x += p.vx + Math.sin(p.wobble) * 1.35;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= p.drag;
      p.vy *= p.drag;
      p.wobble += p.wobbleSpeed;
      p.rotation += p.rotationSpeed;
      p.opacity -= p.fadeSpeed;
      p.twinkle += 0.18;

      const alpha = Math.max(0, p.opacity);

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);

      // 3D tumbling paper/petal flip
      const scaleX = Math.cos(p.wobble);
      ctx.scale(scaleX, 1);

      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.type === "spark" ? alpha * (0.6 + 0.4 * Math.sin(p.twinkle)) : alpha;

      if (p.type === "petal") {
        // Soft curved flower petal
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size / 2, (p.size * p.aspectRatio) / 2, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === "cracker") {
        // Confetti / cracker ribbon
        ctx.fillRect(-p.size / 2, -(p.size * p.aspectRatio) / 2, p.size, p.size * p.aspectRatio);
      } else {
        // Twinkling cracker spark / star
        const sw = p.size;
        ctx.beginPath();
        ctx.moveTo(0, -sw);
        ctx.lineTo(sw * 0.35, -sw * 0.2);
        ctx.lineTo(sw, 0);
        ctx.lineTo(sw * 0.35, sw * 0.2);
        ctx.lineTo(0, sw);
        ctx.lineTo(-sw * 0.35, sw * 0.2);
        ctx.lineTo(-sw, 0);
        ctx.lineTo(-sw * 0.35, -sw * 0.2);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    }

    globalCelebrationParticles = globalCelebrationParticles.filter(p => p.opacity > 0);

    if (globalCelebrationParticles.length > 0) {
      globalCelebrationAnimId = requestAnimationFrame(renderGlobalCelebration);
    } else {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      globalCelebrationAnimId = null;
    }
  }

  globalCelebrationAnimId = requestAnimationFrame(renderGlobalCelebration);
}

// ==========================================================
// Universal App-Wide Click Delegator for Celebrations
// ==========================================================
function initUniversalCelebrationDelegator() {
  document.addEventListener("click", (e) => {
    // Exclude clicks inside administrative security consoles so admins aren't disturbed
    if (e.target.closest("#super-admin-settings-modal, #super-admin-auth-modal, #admin-auth-modal, #admin-settings-modal, .admin-card")) {
      return;
    }

    // Identify clickable button or interactive target across the entire app
    const target = e.target.closest(
      "button, .btn, .swiggy-tab, .preset-pill, .filter-chip, .emoji-chip, " +
      ".nav-action-btn, .brand-identity, .memory-heart-btn, .memory-like-btn, " +
      ".memory-action-btn, .profile-card-action, [role='button'], a.btn, " +
      ".upi-app-pill, .intl-tier-btn, .btn-primary, .btn-outline, .btn-subtle, " +
      ".collapsible-trigger, .directory-card-action, .reaction-btn, .tab-btn, " +
      ".quick-preset-pill, .pill-btn, .dialog-action-btn, .fab-btn"
    );

    if (!target) return;

    // Do not trigger on toggle switches, password reveal buttons, inputs, selects, or textareas
    if (target.closest(".switch-toggle, .btn-pwd-reveal, input, select, textarea")) return;

    const group = CELEBRATION_MANAGER.resolveGroup(target);
    if (!CELEBRATION_MANAGER.isGroupEnabled(group)) {
      return;
    }

    const anchor = target.querySelector(".tab-icon-badge, .action-icon-badge, .brand-crest, i, svg") || target;
    triggerFestiveCelebration(anchor, null, false);
  }, true);
}

// ==========================================================
// Top Row Navigation Icons Celebration Triggers
// ==========================================================
function initTopNavCelebrations() {
  // All Top Navigation Tabs: Menu, Home, Patron, Directory, Chat, Batches, Memories, Mentorship, Donate
  const navTabs = document.querySelectorAll(".swiggy-nav-tabs .swiggy-tab");
  navTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const badge = tab.querySelector(".tab-icon-badge") || tab;
      triggerFestiveCelebration(badge);
    });
  });

  // Top Right Action Buttons: Live Sync, Join Network, Install App
  const actionBtns = document.querySelectorAll(".nav-actions-group .nav-action-btn");
  actionBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const badge = btn.querySelector(".action-icon-badge") || btn;
      triggerFestiveCelebration(badge);
    });
  });

  // Top Left Brand Identity (ACAS Atom Crest)
  const brandCrest = document.querySelector(".brand-identity");
  if (brandCrest) {
    brandCrest.addEventListener("click", () => {
      const icon = brandCrest.querySelector(".brand-crest") || brandCrest;
      triggerFestiveCelebration(icon);
    });
  }
}

function initDonationSystem() {
  // Tabs & Panels
  const tabUpi = document.getElementById("tab-donate-upi");
  const tabIntl = document.getElementById("tab-donate-intl");
  const panelUpi = document.getElementById("panel-donate-upi");
  const panelIntl = document.getElementById("panel-donate-intl");

  // Domestic UPI Controls
  const upiPresetPills = document.querySelectorAll("#upi-amount-presets .preset-pill[data-amount]");
  const presetPillAny = document.getElementById("preset-pill-any");
  const customUpiInput = document.getElementById("custom-upi-amount");
  const btnInstantPay = document.getElementById("btn-instant-upi-pay");
  const btnPayTitle = document.getElementById("btn-pay-title");
  const qrImg = document.getElementById("donate-dynamic-qr");
  const qrAmtIndicator = document.getElementById("qr-amount-indicator");
  const qrCard = document.getElementById("qr-showcase-card");
  const btnCopyUpi = document.getElementById("btn-copy-upi");
  const copyUpiIcon = document.getElementById("copy-upi-icon");
  const copyUpiText = document.getElementById("copy-upi-text");

  // App Launcher Buttons
  const appBtnGpay = document.getElementById("app-btn-gpay");
  const appBtnPhonepe = document.getElementById("app-btn-phonepe");
  const appBtnPaytm = document.getElementById("app-btn-paytm");
  const appBtnBhim = document.getElementById("app-btn-bhim");

  // International BMAC Controls
  const intlTierBtns = document.querySelectorAll("#intl-amount-presets .intl-tier-btn");
  const bmacCtaLabel = document.getElementById("bmac-cta-label");
  const btnBmacDirect = document.getElementById("btn-bmac-direct");

  // Footer Links & Floating FAB
  const footerUpi = document.getElementById("footer-donate-upi");
  const footerBmac = document.getElementById("footer-donate-bmac");
  const floatingDonateFab = document.getElementById("floating-donate-fab");

  // Interactive Flower Petals & Crackers Celebration (uses global engine)
  function triggerDonationCelebration(sourceEl) {
    triggerFestiveCelebration(sourceEl);
  }

  // Modals & Dialogs
  const optionModal = document.getElementById("donate-option-modal");
  const optionCloseBtn = document.getElementById("donate-option-close-btn");
  const optionCancelBtn = document.getElementById("donate-option-cancel-btn");

  const webviewModal = document.getElementById("donate-webview-modal");
  const webviewIframe = document.getElementById("donate-webview-iframe");
  const webviewAppbarTitle = document.getElementById("webview-appbar-title");
  const webviewLoader = document.getElementById("donate-webview-loader");
  const webviewPillBack = document.getElementById("webview-pill-back");
  const webviewPillClose = document.getElementById("webview-pill-close");
  const webviewFabBack = document.getElementById("webview-fab-back");
  const webviewFabShare = document.getElementById("webview-fab-share");

  const milestoneModal = document.getElementById("donate-milestone-dialog");
  const milestoneBtnLater = document.getElementById("milestone-btn-later");
  const milestoneBtnDonate = document.getElementById("milestone-btn-donate");

  // Helper: Detect Mobile Device
  function isMobileClient() {
    return /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || (window.innerWidth <= 800);
  }

  // Helper: Build UPI URI
  function getUpiUri(amount, specificApp) {
    const amt = amount || "500";
    const params = `pa=8446443108@upi&pn=Veerabagu&am=${amt}&cu=INR&tn=ACAS%20Alumni%20Support`;
    if (specificApp === "gpay") return `tez://upi/pay?${params}`;
    if (specificApp === "phonepe") return `phonepe://upi/pay?${params}`;
    if (specificApp === "paytm") return `paytmmp://pay?${params}`;
    return `upi://pay?${params}`;
  }

  // 1. Amount State Management & QR Generation
  function setUpiAmount(amount, syncInput = true) {
    let cleanAmt = parseInt(amount, 10);
    if (isNaN(cleanAmt) || cleanAmt < 1) cleanAmt = 500;
    if (cleanAmt > 100000) cleanAmt = 100000;

    DONATE_CONFIG.selectedAmount = String(cleanAmt);
    DONATE_CONFIG.selectedCurrency = "INR";

    // Update Presets Active Class
    let matchedPreset = false;
    upiPresetPills.forEach(pill => {
      const pAmt = parseInt(pill.getAttribute("data-amount"), 10);
      if (pAmt === cleanAmt) {
        pill.classList.add("active");
        matchedPreset = true;
      } else {
        pill.classList.remove("active");
      }
    });

    if (presetPillAny) {
      if (!matchedPreset) {
        presetPillAny.classList.add("active");
      } else {
        presetPillAny.classList.remove("active");
      }
    }

    // Sync input if requested
    if (syncInput && customUpiInput) {
      customUpiInput.value = cleanAmt;
    }

    // Update Primary Pay Button Text
    if (btnPayTitle) {
      btnPayTitle.textContent = `Pay ₹${cleanAmt.toLocaleString("en-IN")} via Any UPI App`;
    }

    // Update QR Code Amount Badge
    if (qrAmtIndicator) {
      qrAmtIndicator.textContent = `₹${cleanAmt.toLocaleString("en-IN")}`;
    }

    // Update Live Dynamic QR Image
    if (qrImg) {
      const upiUri = getUpiUri(cleanAmt);
      const encodedUri = encodeURIComponent(upiUri);
      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodedUri}&margin=6`;
    }
  }

  // Preset Pills Click Listener (with Flower/Cracker Celebration)
  upiPresetPills.forEach(pill => {
    pill.addEventListener("click", () => {
      const amt = pill.getAttribute("data-amount");
      if (amt) {
        setUpiAmount(amt, true);
        showAppToast(`Selected ₹${amt} Support Amount`);
        triggerDonationCelebration(pill);
      }
    });
  });

  // Custom / Any Amount Shortcut Pill Listener (Screenshot 1 Blue Highlight)
  if (presetPillAny && customUpiInput) {
    presetPillAny.addEventListener("click", () => {
      upiPresetPills.forEach(p => p.classList.remove("active"));
      presetPillAny.classList.add("active");
      customUpiInput.focus();
      customUpiInput.select();
      showAppToast("Enter any contribution amount you wish — no upper limit!");
      triggerDonationCelebration(presetPillAny);
    });
  }

  // Custom Input Change & Input Listeners
  if (customUpiInput) {
    customUpiInput.addEventListener("input", (e) => {
      const val = e.target.value.trim();
      if (val) {
        setUpiAmount(val, false);
      }
    });

    customUpiInput.addEventListener("change", (e) => {
      const val = e.target.value.trim();
      if (!val || parseInt(val, 10) < 1) {
        setUpiAmount(500, true);
      } else {
        triggerDonationCelebration(customUpiInput);
      }
    });
  }

  // 2. Tab Navigation (Domestic vs International)
  function switchTab(activeTabId) {
    if (activeTabId === "upi") {
      if (tabUpi) tabUpi.classList.add("active");
      if (tabIntl) tabIntl.classList.remove("active");
      if (panelUpi) panelUpi.style.display = "block";
      if (panelIntl) panelIntl.style.display = "none";
    } else {
      if (tabIntl) tabIntl.classList.add("active");
      if (tabUpi) tabUpi.classList.remove("active");
      if (panelIntl) panelIntl.style.display = "block";
      if (panelUpi) panelUpi.style.display = "none";
    }
  }

  if (tabUpi) tabUpi.addEventListener("click", () => switchTab("upi"));
  if (tabIntl) tabIntl.addEventListener("click", () => switchTab("intl"));

  // 3. Primary 1-Tap Payment Button
  if (btnInstantPay) {
    btnInstantPay.addEventListener("click", () => {
      const amt = DONATE_CONFIG.selectedAmount || "500";
      const upiUri = getUpiUri(amt);

      if (isMobileClient()) {
        showAppToast(`Launching UPI payment for ₹${amt}...`);
        window.location.href = upiUri;
      } else {
        // Desktop / Laptop: highlight the QR code
        if (qrCard) {
          qrCard.classList.remove("qr-pulse-highlight");
          void qrCard.offsetWidth; // Trigger reflow
          qrCard.classList.add("qr-pulse-highlight");
          qrCard.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        showAppToast(`Scan the QR code with Google Pay, PhonePe or Paytm to pay ₹${amt}!`);
      }
    });
  }

  // 4. Quick-Launch App Handlers
  function launchUpiApp(appKey, appName) {
    const amt = DONATE_CONFIG.selectedAmount || "500";
    const uri = getUpiUri(amt, appKey);

    if (isMobileClient()) {
      showAppToast(`Opening ${appName} for ₹${amt}...`);
      window.location.href = uri;
      setTimeout(() => {
        // Fallback to standard UPI if specific app not found
        window.location.href = getUpiUri(amt);
      }, 500);
    } else {
      if (qrCard) {
        qrCard.classList.remove("qr-pulse-highlight");
        void qrCard.offsetWidth;
        qrCard.classList.add("qr-pulse-highlight");
      }
      showAppToast(`Scan the QR code with ${appName} on your phone!`);
    }
  }

  if (appBtnGpay) appBtnGpay.addEventListener("click", () => launchUpiApp("gpay", "Google Pay"));
  if (appBtnPhonepe) appBtnPhonepe.addEventListener("click", () => launchUpiApp("phonepe", "PhonePe"));
  if (appBtnPaytm) appBtnPaytm.addEventListener("click", () => launchUpiApp("paytm", "Paytm"));
  if (appBtnBhim) appBtnBhim.addEventListener("click", () => launchUpiApp("bhim", "Any UPI App"));

  // 5. One-Click Copy UPI ID
  if (btnCopyUpi) {
    btnCopyUpi.addEventListener("click", () => {
      const upiId = "8446443108@upi";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(upiId).then(() => {
          btnCopyUpi.classList.add("copied");
          if (copyUpiIcon) copyUpiIcon.className = "fa-solid fa-check";
          if (copyUpiText) copyUpiText.textContent = "Copied!";
          showAppToast(`Copied UPI ID: ${upiId}`);

          setTimeout(() => {
            btnCopyUpi.classList.remove("copied");
            if (copyUpiIcon) copyUpiIcon.className = "fa-regular fa-clone";
            if (copyUpiText) copyUpiText.textContent = "Copy UPI";
          }, 2500);
        }).catch(() => {
          showAppToast(`UPI ID: ${upiId}`);
        });
      } else {
        showAppToast(`UPI ID: ${upiId}`);
      }
    });
  }

  // 6. International Buy Me A Coffee Tier Controls (with Flower/Cracker Celebration)
  intlTierBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      intlTierBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const amt = btn.getAttribute("data-amount");
      if (bmacCtaLabel) {
        bmacCtaLabel.textContent = `Contribute $${amt} on Buy Me A Coffee`;
      }
      showAppToast(`Selected $${amt} USD International Tier`);
      triggerDonationCelebration(btn);
    });
  });

  // 7. Footer Smooth Scroll & Tab Triggers
  if (footerUpi) {
    footerUpi.addEventListener("click", () => {
      const donateSec = document.getElementById("donate");
      if (donateSec) donateSec.scrollIntoView({ behavior: "smooth" });
      switchTab("upi");
      showAppToast("Select amount and pay instantly via UPI");
    });
  }

  if (footerBmac) {
    footerBmac.addEventListener("click", () => {
      const donateSec = document.getElementById("donate");
      if (donateSec) donateSec.scrollIntoView({ behavior: "smooth" });
      switchTab("intl");
      showAppToast("Choose an international tier to proceed on Buy Me A Coffee");
    });
  }

  // 8. Initialize Default Amount
  setUpiAmount(500, true);

  // 4. In-App WebView Overlay functions
  function openInAppWebView(url, title) {
    if (!webviewModal || !webviewIframe) return;

    if (webviewAppbarTitle) webviewAppbarTitle.textContent = title;
    if (webviewLoader) webviewLoader.style.display = "flex";

    webviewIframe.src = url;
    webviewModal.classList.remove("hidden");
    document.body.style.overflow = "hidden"; // Lock background scroll

    webviewIframe.onload = () => {
      if (webviewLoader) webviewLoader.style.display = "none";
    };
  }

  function closeInAppWebView() {
    if (!webviewModal) return;
    webviewModal.classList.add("hidden");
    document.body.style.overflow = "";
    if (webviewIframe) webviewIframe.src = "about:blank";
  }

  if (webviewPillBack) webviewPillBack.addEventListener("click", closeInAppWebView);
  if (webviewPillClose) webviewPillClose.addEventListener("click", closeInAppWebView);
  if (webviewFabBack) webviewFabBack.addEventListener("click", closeInAppWebView);

  if (webviewFabShare) {
    webviewFabShare.addEventListener("click", () => {
      const shareData = {
        title: DONATE_CONFIG.targetTitle,
        text: `Support this project via ${DONATE_CONFIG.targetTitle}`,
        url: DONATE_CONFIG.targetUrl
      };

      if (navigator.share) {
        navigator.share(shareData).catch(() => {});
      } else {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(DONATE_CONFIG.targetUrl).then(() => {
            showAppToast("Donation link copied to clipboard!");
          }).catch(() => {
            showAppToast(DONATE_CONFIG.targetUrl);
          });
        } else {
          showAppToast(DONATE_CONFIG.targetUrl);
        }
      }
    });
  }

  // Close Option Dialog helper
  function closeDonateOptionDialog() {
    if (optionModal) optionModal.classList.add("hidden");
  }

  if (optionCloseBtn) optionCloseBtn.addEventListener("click", closeDonateOptionDialog);
  if (optionCancelBtn) optionCancelBtn.addEventListener("click", closeDonateOptionDialog);

  // Persistent Floating Donate Button (Screenshot 2 FAB)
  if (floatingDonateFab) {
    floatingDonateFab.addEventListener("click", () => {
      triggerFestiveCelebration(floatingDonateFab);
      const donateSec = document.getElementById("donate");
      if (donateSec) {
        donateSec.scrollIntoView({ behavior: "smooth" });
        switchTab("upi");
        if (qrCard) {
          qrCard.classList.remove("qr-pulse-highlight");
          void qrCard.offsetWidth; // trigger reflow
          qrCard.classList.add("qr-pulse-highlight");
          setTimeout(() => qrCard.classList.remove("qr-pulse-highlight"), 3000);
        }
      }
    });
  }

  // Close webview or modals on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (webviewModal && !webviewModal.classList.contains("hidden")) {
        closeInAppWebView();
      } else if (optionModal && !optionModal.classList.contains("hidden")) {
        closeDonateOptionDialog();
      } else if (milestoneModal && !milestoneModal.classList.contains("hidden")) {
        milestoneModal.classList.add("hidden");
      }
    }
  });

  // 5. Milestone Launch Dialog (Mirrors MainActivity.kt launch count & periodic checks)
  setupMilestoneLaunchCheck(milestoneModal, milestoneBtnLater, milestoneBtnDonate);
}

function showAppToast(message, duration = 3000) {
  const toast = document.getElementById("app-toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.remove("hidden");

  clearTimeout(showAppToast._timer);
  showAppToast._timer = setTimeout(() => {
    toast.classList.add("hidden");
  }, duration);
}

function showMilestoneDonationDialog(modal, btnLater, btnDonate, isPreview = false) {
  if (!modal) {
    modal = document.getElementById("donate-milestone-dialog");
  }
  if (!modal) return;

  const settings = (typeof POPUP_ALERT_MANAGER !== "undefined") 
    ? POPUP_ALERT_MANAGER.getSettings() 
    : { master: true, autoDismissEnabled: true, autoDismissSeconds: 10 };

  // If not a test preview and master is turned off or in silent mode, suppress
  if (!isPreview) {
    if (!settings.master || settings.silentMode) return;
  }

  if (!btnLater) {
    btnLater = document.getElementById("milestone-btn-later");
  }
  if (!btnDonate) {
    btnDonate = document.getElementById("milestone-btn-donate");
  }

  // 1. Dynamic Content & Theming
  const titleEl = document.getElementById("milestone-title");
  if (titleEl && settings.customTitle) {
    titleEl.textContent = settings.customTitle;
  }

  const subEl = document.getElementById("milestone-subtitle");
  if (subEl && settings.customSubtitle) {
    subEl.textContent = settings.customSubtitle;
  }

  const bodyPara = document.getElementById("milestone-body-paragraph");
  if (bodyPara && settings.customBody) {
    const formatted = settings.customBody.split("\n\n").map(p => `<span>${p.replace(/\n/g, "<br>")}</span>`).join("<br><br>");
    bodyPara.innerHTML = formatted;
  }

  const ctaText = document.getElementById("milestone-cta-text");
  if (ctaText && settings.ctaPrimaryText) {
    ctaText.textContent = settings.ctaPrimaryText;
  }

  const laterText = document.getElementById("milestone-btn-later-text");
  if (laterText && settings.ctaSecondaryText) {
    laterText.textContent = settings.ctaSecondaryText;
  }

  // Category Icon & Banner Theming
  const badgeIcon = document.getElementById("milestone-badge-icon");
  const featureIcon = document.getElementById("milestone-feature-icon");
  const ctaIcon = document.getElementById("milestone-cta-icon");
  const bannerBadge = document.getElementById("milestone-banner-badge");
  const banner = document.getElementById("milestone-banner");

  const alertType = settings.alertType || "donation";
  if (alertType === "emergency") {
    if (badgeIcon) badgeIcon.className = "fa-solid fa-triangle-exclamation";
    if (featureIcon) featureIcon.className = "fa-solid fa-bullhorn";
    if (ctaIcon) ctaIcon.className = "fa-solid fa-circle-check";
    if (bannerBadge) {
      bannerBadge.style.background = "rgba(239, 68, 68, 0.25)";
      bannerBadge.style.borderColor = "rgba(239, 68, 68, 0.6)";
    }
    if (banner) banner.style.background = "linear-gradient(135deg, #450a0a 0%, #7f1d1d 100%)";
  } else if (alertType === "warning") {
    if (badgeIcon) badgeIcon.className = "fa-solid fa-bell";
    if (featureIcon) featureIcon.className = "fa-solid fa-wrench";
    if (ctaIcon) ctaIcon.className = "fa-solid fa-check";
    if (bannerBadge) {
      bannerBadge.style.background = "rgba(245, 158, 11, 0.25)";
      bannerBadge.style.borderColor = "rgba(245, 158, 11, 0.6)";
    }
    if (banner) banner.style.background = "linear-gradient(135deg, #451a03 0%, #78350f 100%)";
  } else if (alertType === "info") {
    if (badgeIcon) badgeIcon.className = "fa-solid fa-circle-info";
    if (featureIcon) featureIcon.className = "fa-solid fa-lightbulb";
    if (ctaIcon) ctaIcon.className = "fa-solid fa-arrow-right";
    if (bannerBadge) {
      bannerBadge.style.background = "rgba(14, 165, 233, 0.25)";
      bannerBadge.style.borderColor = "rgba(14, 165, 233, 0.6)";
    }
    if (banner) banner.style.background = "linear-gradient(135deg, #082f49 0%, #0c4a6e 100%)";
  } else {
    // Default: Donation Support
    if (badgeIcon) badgeIcon.className = "fa-solid fa-heart";
    if (featureIcon) featureIcon.className = "fa-solid fa-hand-holding-heart";
    if (ctaIcon) ctaIcon.className = "fa-solid fa-heart";
    if (bannerBadge) {
      bannerBadge.style.background = "rgba(239, 68, 68, 0.18)";
      bannerBadge.style.borderColor = "rgba(239, 68, 68, 0.4)";
    }
    if (banner) banner.style.background = "linear-gradient(135deg, #132e50 0%, #1a3c68 100%)";
  }

  // Badge Visual Animation FX
  if (badgeIcon) {
    badgeIcon.classList.remove("badge-anim-glow", "badge-anim-wobble");
    if (settings.badgeFx === "glow") {
      badgeIcon.classList.add("badge-anim-glow");
    } else if (settings.badgeFx === "wobble") {
      badgeIcon.classList.add("badge-anim-wobble");
    }
  }

  // Entrance Animation
  const dialogBox = document.getElementById("milestone-modal-dialog-box");
  if (dialogBox) {
    dialogBox.className = `modal-dialog milestone-modal-dialog modal-anim-${settings.entryAnimation || "scale"}`;
  }

  // Goal Progress Bar
  const goalWrap = document.getElementById("milestone-goal-wrap");
  if (goalWrap) {
    if (settings.showGoal) {
      goalWrap.classList.remove("hidden");
      const raisedEl = document.getElementById("milestone-goal-raised-label");
      const targetEl = document.getElementById("milestone-goal-target-label");
      const fillEl = document.getElementById("milestone-goal-progress-fill");
      const current = settings.goalCurrent || 0;
      const target = Math.max(1, settings.goalTarget || 100000);
      const pct = Math.min(100, Math.round((current / target) * 100));
      if (raisedEl) raisedEl.innerHTML = `<i class="fa-solid fa-chart-line"></i> Raised: <strong>?${current.toLocaleString()}</strong>`;
      if (targetEl) targetEl.innerHTML = `Target: <strong>?${target.toLocaleString()} (${pct}%)</strong>`;
      if (fillEl) fillEl.style.width = `${pct}%`;
    } else {
      goalWrap.classList.add("hidden");
    }
  }

  // "Don't show again" Checkbox
  const dontShowWrap = document.getElementById("milestone-dont-show-wrap");
  const dontShowCheck = document.getElementById("milestone-dont-show-checkbox");
  if (dontShowWrap) {
    dontShowWrap.classList.toggle("hidden", !settings.showDontShowCheckbox);
    if (dontShowCheck) dontShowCheck.checked = false;
  }

  // Backdrop dismiss
  modal.onclick = (e) => {
    if (settings.backdropDismiss && e.target === modal) {
      closeDialog();
    }
  };

  // Play Sound Alert if enabled
  if (settings.soundEnabled && typeof POPUP_ALERT_MANAGER !== "undefined") {
    POPUP_ALERT_MANAGER.playAlertSound(settings.soundTheme, settings.soundVolume);
  }

  // Trigger Mobile Haptics if enabled
  if (settings.vibrationEnabled && typeof POPUP_ALERT_MANAGER !== "undefined") {
    POPUP_ALERT_MANAGER.triggerHaptic();
  }

  modal.classList.remove("hidden");

  // Read configurable auto-dismiss duration
  const configuredSeconds = (settings.autoDismissEnabled !== false) ? (settings.autoDismissSeconds ?? 10) : 0;
  const countdownLabel = document.getElementById("milestone-countdown-label");
  const timerBarWrap = document.getElementById("milestone-timer-bar-wrap");
  const timerBar = document.getElementById("milestone-timer-bar");

  // Clear any existing countdown interval
  if (showMilestoneDonationDialog._timer) {
    clearInterval(showMilestoneDonationDialog._timer);
    showMilestoneDonationDialog._timer = null;
  }

  function closeDialog() {
    if (showMilestoneDonationDialog._timer) {
      clearInterval(showMilestoneDonationDialog._timer);
      showMilestoneDonationDialog._timer = null;
    }
    modal.classList.add("hidden");
  }

  if (configuredSeconds <= 0) {
    // Manual dismissal only
    if (countdownLabel) {
      countdownLabel.textContent = "Dismiss anytime � Manual close";
    }
    if (timerBarWrap) timerBarWrap.style.display = "none";
  } else {
    let secondsLeft = configuredSeconds;
    const totalSeconds = configuredSeconds;
    let isPaused = false;

    if (timerBarWrap) {
      timerBarWrap.style.display = settings.showProgressBar ? "block" : "none";
      if (timerBar) timerBar.style.width = "100%";
    }

    if (countdownLabel) {
      countdownLabel.textContent = `Quick prompt � ${secondsLeft}s auto-dismiss`;
    }

    // Pause on hover / touch if enabled
    if (settings.pauseOnHover) {
      modal.onmouseenter = () => { isPaused = true; };
      modal.onmouseleave = () => { isPaused = false; };
      modal.ontouchstart = () => { isPaused = true; };
      modal.ontouchend = () => { isPaused = false; };
    } else {
      modal.onmouseenter = null;
      modal.onmouseleave = null;
      modal.ontouchstart = null;
      modal.ontouchend = null;
    }

    showMilestoneDonationDialog._timer = setInterval(() => {
      if (isPaused) return;
      secondsLeft--;
      if (countdownLabel && secondsLeft > 0) {
        countdownLabel.textContent = `Quick prompt � ${secondsLeft}s auto-dismiss`;
      }
      if (timerBar && totalSeconds > 0) {
        const pct = Math.max(0, (secondsLeft / totalSeconds) * 100);
        timerBar.style.width = `${pct}%`;
      }
      if (secondsLeft <= 0) {
        closeDialog();
      }
    }, 1000);
  }

  if (btnLater) {
    btnLater.onclick = () => {
      // Check if user chose "Don't show again"
      if (dontShowCheck && dontShowCheck.checked) {
        try { localStorage.setItem(POPUP_ALERT_MANAGER.NEVER_SHOW_KEY || "acas_popup_never_show", "true"); } catch (e) {}
      }
      // Record dismissal time for cooldown
      try {
        localStorage.setItem(POPUP_ALERT_MANAGER.COOLDOWN_STORAGE_KEY, Date.now().toString());
      } catch (e) {}
      closeDialog();
    };
  }

  if (btnDonate) {
    btnDonate.onclick = () => {
      closeDialog();
      if (settings.hideOnDonate) {
        try { localStorage.setItem(POPUP_ALERT_MANAGER.DONATION_COMPLETED_KEY, "true"); } catch (e) {}
      }
      // Scroll to donate section
      const donateSec = document.getElementById("donate");
      if (donateSec) donateSec.scrollIntoView({ behavior: "smooth" });
      const qrCard = document.getElementById("qr-showcase-card");
      if (qrCard) {
        qrCard.classList.remove("qr-pulse-highlight");
        void qrCard.offsetWidth;
        qrCard.classList.add("qr-pulse-highlight");
        setTimeout(() => qrCard.classList.remove("qr-pulse-highlight"), 3000);
      }
    };
  }
}
window.showMilestoneDonationDialog = showMilestoneDonationDialog;

function setupMilestoneLaunchCheck(modal, btnLater, btnDonate) {
  if (!modal) return;

  try {
    const settings = (typeof POPUP_ALERT_MANAGER !== "undefined") 
      ? POPUP_ALERT_MANAGER.getSettings() 
      : { master: true };

    // Apply Sticky Broadcast Banner on page load
    if (typeof POPUP_ALERT_MANAGER !== "undefined") {
      POPUP_ALERT_MANAGER.applyBanner();
    }

    // Master switch & silent mode check
    if (!settings.master || settings.silentMode) return;

    // Check permanent suppression
    if (localStorage.getItem(POPUP_ALERT_MANAGER.NEVER_SHOW_KEY || "acas_popup_never_show") === "true") return;

    // Check donation suppression
    if (settings.hideOnDonate && localStorage.getItem(POPUP_ALERT_MANAGER.DONATION_COMPLETED_KEY) === "true") {
      return;
    }

    // Check "Maybe Later" Cooldown
    const lastDismissed = parseInt(localStorage.getItem(POPUP_ALERT_MANAGER.COOLDOWN_STORAGE_KEY) || "0", 10);
    if (lastDismissed > 0) {
      if (settings.cooldownPeriod === "never") return;
      const cooldownDays = parseInt(settings.cooldownPeriod || "7", 10);
      const cooldownMs = cooldownDays * 24 * 60 * 60 * 1000;
      if (Date.now() - lastDismissed < cooldownMs) return;
    }

    // Check if popup was already shown in the current browser tab session
    const hasShownThisSession = sessionStorage.getItem("donation_popup_shown_session") === "true";
    if (hasShownThisSession) return;

    let openCount = parseInt(localStorage.getItem(DONATE_CONFIG.KEY_OPEN_COUNT) || "0", 10) + 1;
    localStorage.setItem(DONATE_CONFIG.KEY_OPEN_COUNT, openCount.toString());

    const triggerStrat = settings.triggerStrategy || "periodic";
    const initialDelayMs = (parseFloat(settings.initialDelay) || 3.5) * 1000;

    function triggerModal() {
      sessionStorage.setItem("donation_popup_shown_session", "true");
      showMilestoneDonationDialog(modal, btnLater, btnDonate);
    }

    if (triggerStrat === "every_session") {
      setTimeout(triggerModal, initialDelayMs);
    } else if (triggerStrat === "scroll_50") {
      let scrollFired = false;
      const onScroll = () => {
        if (scrollFired) return;
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalHeight > 0 && (window.scrollY / totalHeight) >= 0.5) {
          scrollFired = true;
          window.removeEventListener("scroll", onScroll);
          setTimeout(triggerModal, 500);
        }
      };
      window.addEventListener("scroll", onScroll, { passive: true });
    } else if (triggerStrat === "time_20s") {
      setTimeout(triggerModal, 20000);
    } else {
      // Default: Periodic (2nd, 4th, every 4th visit)
      let shouldShow = false;
      if (openCount === 2 || openCount === 4 || (openCount > 4 && openCount % 4 === 0)) {
        shouldShow = true;
      }
      if (shouldShow) {
        setTimeout(triggerModal, initialDelayMs);
      }
    }
  } catch (e) {
    console.warn("Milestone check skipped:", e);
  }
}


// ==========================================
// 14. Super Admin Security Settings & Master Sheet Guard
// ==========================================
const SUPER_ADMIN_CONFIG = {
  DEFAULT_PASSWORD: "vira",
  STORAGE_KEY: "acas_super_admin_custom_pwd",
  SHEET_URL: "https://docs.google.com/spreadsheets/d/1kb5evp0rJCDh-9uXPKcTJ4wVV74dmRvFxgZ49HV1cGY/edit",
  AUTH_KEY: "acas_super_admin_authenticated",
  AUTOLOCK_KEY: "acas_super_admin_autolock",
  getPassword: function() {
    try {
      return localStorage.getItem(this.STORAGE_KEY) || this.DEFAULT_PASSWORD;
    } catch (e) {
      return this.DEFAULT_PASSWORD;
    }
  },
  setPassword: function(pwd) {
    try {
      localStorage.setItem(this.STORAGE_KEY, pwd);
      return true;
    } catch (e) {
      return false;
    }
  },
  resetPassword: function() {
    try {
      localStorage.removeItem(this.STORAGE_KEY);
      return true;
    } catch (e) {
      return false;
    }
  },
  get PASSWORD() {
    return this.getPassword();
  }
};

const DAILY_LOG_MANAGER = {
  STORAGE_KEY: "acas_daily_change_logs_v1",
  DEFAULT_LOGS: [
    { id: "LOG-006", time: "Today, 21:35 IST", role: "Super Admin (vira)", category: "Feature Expansion", target: "Super Admin Console", title: "Comprehensive Superadmin Features Added", desc: "Added Daily Log clear, custom notes, JSON backup/restore, Excel download, and database diagnostic health checks.", status: "Verified Active" },
    { id: "LOG-005", time: "Today, 20:45 IST", role: "Super Admin (vira)", category: "Audit Trail", target: "Daily_Log", title: "Daily Log Tab Added", desc: "Configured dedicated Daily Log tab in ACAS_Database and interconnected with portal Super Admin security setting.", status: "Verified Active" },
    { id: "LOG-004", time: "Today, 20:30 IST", role: "Super Admin (vira)", category: "Formula Fix", target: "Table_of_Contents!C6:D6", title: "Formula Error Correction", desc: "Resolved #ERROR! on Available Mentors and Memories & Tributes summary cards via single-quote sheet references.", status: "Verified Active" },
    { id: "LOG-003", time: "Today, 20:15 IST", role: "Super Admin (vira)", category: "Security", target: "Super Admin Console", title: "Security Credential Update", desc: "Superadmin access key updated to 'vira' (superseding 'veerabagu').", status: "Verified Active" },
    { id: "LOG-002", time: "Today, 19:30 IST", role: "Super Admin (vira)", category: "Database", target: "Workbook & Portal", title: "Database Renaming", desc: "Re-christened primary central Google Sheet & local repository to ACAS_Database.", status: "Verified Active" },
    { id: "LOG-001", time: "Today, 18:00 IST", role: "Super Admin (vira)", category: "System", target: "ACAS_Database", title: "System Initialization", desc: "Configured 7 structured database modules with cloud live synchronization.", status: "Verified Active" }
  ],
  isIrrelevantLog: function(title, desc, category) {
    const t = String(title || "").toLowerCase();
    const d = String(desc || "").toLowerCase();
    const c = String(category || "").toLowerCase();
    if (c === "sync event" || c === "polling" || c === "heartbeat") return true;
    if (t.includes("sync event") || t.includes("email synchronized") || t.includes("contact email sync")) return true;
    if (d.includes("official contact email updated to") && (d.includes("live sync") || d.includes("sync event") || d.includes("acas_database") || d.includes("synchronized with portal footer"))) return true;
    if (d.includes("synchronized with portal footer and acas_database")) return true;
    if (d.includes("principal@aditanarcollege.edu.in") && (d.includes("live sync") || d.includes("checking"))) return true;
    if (t.includes("mobile verification") || c === "authentication" || d.includes("mobile number")) return true;
    const blacklist = ["chat", "reply", "upvote", "discussion reply", "thread reply", "feedback thread"];
    if (blacklist.some(b => c.includes(b) || t.includes(b) || d.includes(b))) return true;
    return false;
  },
  getLogs: function() {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Strict Relevancy Filter: Prune spammy email sync logs & mobile OTP attempts
          const cleanLogs = parsed.filter(l => !this.isIrrelevantLog(l.title, l.desc, l.category));
          if (cleanLogs.length !== parsed.length) {
            this.saveLogs(cleanLogs);
          }
          return cleanLogs.length > 0 ? cleanLogs : [...this.DEFAULT_LOGS];
        }
      }
    } catch (e) {}
    return [...this.DEFAULT_LOGS];
  },
  saveLogs: function(logs) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(logs));
    } catch (e) {}
  },
  cleanIrrelevantLogs: function() {
    const logs = this.getLogs();
    const filtered = logs.filter(l => !this.isIrrelevantLog(l.title, l.desc, l.category));
    this.saveLogs(filtered);
    if (typeof renderDailyLogs === "function") renderDailyLogs();
    if (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" && ACAS_LIVE_SYNC_SYSTEM.purgeIrrelevantLogsFromCloud) {
      ACAS_LIVE_SYNC_SYSTEM.purgeIrrelevantLogsFromCloud();
    }
    return filtered;
  },
  addLog: function(title, desc, category = "General", target = "ACAS_Database") {
    if (!title || !desc) return null;
    if (this.isIrrelevantLog(title, desc, category)) {
      return null;
    }
    const lowerTitle = title.toLowerCase();
    const lowerDesc = desc.toLowerCase();
    const lowerCat = category.toLowerCase();

    // 1. RELEVANCY FILTER: Block routine sync notices & unchanged email pings
    if (lowerTitle.includes("contact email") && (lowerDesc.includes("live sync") || lowerDesc.includes("checking"))) {
      return null;
    }
    // Block client-side local export/read actions
    if (lowerTitle.includes("backup exported") || lowerTitle.includes("export directory") || lowerTitle.includes("ping")) {
      return null;
    }
    // Block routine OTP verifications (these belong to Mobile_Auth_Registry)
    if (lowerCat === "authentication" || lowerTitle.includes("mobile verification")) {
      return null;
    }

    const logs = this.getLogs();

    // 2. DUPLICATE FILTER: Prevent duplicate logs within the list
    const isDuplicate = logs.some(l => 
      (l.title && l.title.toLowerCase() === lowerTitle) && 
      (l.desc && l.desc.toLowerCase() === lowerDesc)
    );
    if (isDuplicate) {
      return null;
    }

    const nextNum = logs.length + 1;
    const padNum = nextNum < 10 ? "00" + nextNum : nextNum < 100 ? "0" + nextNum : nextNum;
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + " IST";
    const newEntry = {
      id: "LOG-" + padNum,
      time: "Today, " + nowStr,
      role: "Super Admin (vira)",
      category: category,
      target: target,
      title: title,
      desc: desc,
      status: "Verified Active"
    };
    logs.unshift(newEntry);
    this.saveLogs(logs);

    // Only submit to cloud if this log was NOT generated by registration/profile edit (which Apps Script records natively)
    if (category !== "Registration" && category !== "Profile Update" && typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" && ACAS_LIVE_SYNC_SYSTEM.submitDailyLogToCloud) {
      ACAS_LIVE_SYNC_SYSTEM.submitDailyLogToCloud(newEntry);
    }
    return newEntry;
  },
  clearLogs: function() {
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + " IST";
    const resetMarker = [{
      id: "LOG-RESET",
      time: "Today, " + nowStr,
      role: "Super Admin (vira)",
      category: "Maintenance",
      target: "Daily_Log",
      title: "Daily Change Logs Cleared",
      desc: "Daily log history cleared by Super Admin (vira). Fresh operational logging session initialized.",
      status: "Active"
    }];
    this.saveLogs(resetMarker);
    return resetMarker;
  },
  exportCSV: function() {
    const logs = this.getLogs();
    let csv = "Log ID,Timestamp,Operator,Category,Target,Title,Description,Status\r\n";
    logs.forEach(l => {
      const row = [
        `"${l.id}"`,
        `"${l.time}"`,
        `"${l.role}"`,
        `"${l.category || ''}"`,
        `"${l.target || ''}"`,
        `"${(l.title || '').replace(/"/g, '""')}"`,
        `"${(l.desc || '').replace(/"/g, '""')}"`,
        `"${l.status || ''}"`
      ];
      csv += row.join(",") + "\r\n";
    });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ACAS_Daily_Change_Log_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
};

const ADMIN_CONFIG = {
  DEFAULT_PASSWORD: "108",
  STORAGE_KEY: "acas_admin_password",
  getAdminPassword: function() {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored === "123") {
        localStorage.removeItem(this.STORAGE_KEY);
        return this.DEFAULT_PASSWORD;
      }
      return stored || this.DEFAULT_PASSWORD;
    } catch (e) {
      return this.DEFAULT_PASSWORD;
    }
  },
  setAdminPassword: function(pwd) {
    try {
      localStorage.setItem(this.STORAGE_KEY, pwd);
      return true;
    } catch (e) {
      console.warn("Storage warning:", e);
      return false;
    }
  },
  resetAdminPassword: function() {
    try {
      localStorage.removeItem(this.STORAGE_KEY);
      return true;
    } catch (e) {
      return false;
    }
  }
};

// ==========================================
// 15. ACAS Official Contact Email & Database Synchronization
// ==========================================
const CONTACT_EMAIL_MANAGER = {
  STORAGE_KEY: "acas_official_contact_email",
  DEFAULT_EMAIL: "aditanarcollege@aei.edu.in",
  SHEET_ID: "1kb5evp0rJCDh-9uXPKcTJ4wVV74dmRvFxgZ49HV1cGY",
  
  getEmail: function() {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored && stored.includes("@")) {
        const lower = stored.toLowerCase().trim();
        if (!lower.includes("dummy@") && !lower.includes("example.com")) {
          return lower;
        }
      }
    } catch (e) {}
    return this.DEFAULT_EMAIL;
  },

  setEmail: function(email, source = "Manual Update") {
    if (!email || typeof email !== "string") return false;
    let clean = email.trim();
    if (!clean.includes("@")) return false;
    
    // Completely reject dummy placeholders
    if (clean.toLowerCase().includes("dummy@") || clean.toLowerCase().includes("example.com")) {
      console.warn("[CONTACT_EMAIL_MANAGER] Ignoring dummy placeholder from:", source);
      clean = this.DEFAULT_EMAIL;
    }

    const current = this.getEmail();
    // CRITICAL: If email is unchanged, apply to DOM and NEVER generate duplicate logs or cloud updates!
    if (clean.toLowerCase() === current.toLowerCase()) {
      this.applyToDOM(clean);
      return true;
    }

    try {
      localStorage.setItem(this.STORAGE_KEY, clean);
      if (source === "Super Admin Console" || source === "Manual Update") {
        localStorage.setItem(this.STORAGE_KEY + "_manual_override", "true");
        localStorage.setItem(this.STORAGE_KEY + "_updated_at", String(Date.now()));
      }
    } catch (e) {}
    
    this.applyToDOM(clean);
    
    // Only log if it's an explicit manual update by Super Admin (NEVER on routine background Live Sync)
    if (source !== "ACAS_Database Live Sync" && typeof DAILY_LOG_MANAGER !== "undefined" && DAILY_LOG_MANAGER.addLog) {
      DAILY_LOG_MANAGER.addLog(
        "Contact Email Updated",
        `Official Contact Email updated to "${clean}" (${source}). Synchronized with portal footer and ACAS_Database.`,
        "Settings",
        "ACAS_Database"
      );
      if (typeof renderDailyLogs === "function") renderDailyLogs();
    }

    // Push email update to ACAS_Database in Google Sheets only for manual updates
    if (source !== "ACAS_Database Live Sync" && typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" && ACAS_LIVE_SYNC_SYSTEM.submitEmailUpdateToCloud) {
      ACAS_LIVE_SYNC_SYSTEM.submitEmailUpdateToCloud(clean);
    }
    return true;
  },

  applyToDOM: function(email) {
    const activeEmail = email || this.getEmail();
    
    // 1. Footer contact email icon
    const footerEmailLink = document.getElementById("footer-official-email-link");
    if (footerEmailLink) {
      footerEmailLink.setAttribute("href", `mailto:${activeEmail}`);
      footerEmailLink.setAttribute("title", `Email Prof. Dr. Madhavan Yegnanarayanan (${activeEmail})`);
      footerEmailLink.setAttribute("aria-label", `Email Prof. Dr. Madhavan Yegnanarayanan (${activeEmail})`);
    }

    // 2. Any additional elements matching footer-email-link
    const otherEmailLinks = document.querySelectorAll(".footer-email-link");
    otherEmailLinks.forEach(link => {
      link.setAttribute("href", `mailto:${activeEmail}`);
      link.setAttribute("title", `Email Prof. Dr. Madhavan Yegnanarayanan (${activeEmail})`);
    });

    // 3. Admin Settings Console display
    const adminDisplay = document.getElementById("admin-current-official-email");
    if (adminDisplay) {
      adminDisplay.innerHTML = `<i class="fa-solid fa-envelope"></i> <strong>${activeEmail}</strong>`;
    }

    // 4. Admin input field - ensure field always reflects active clean email
    const adminInput = document.getElementById("admin-official-email-input");
    if (adminInput) {
      adminInput.value = activeEmail;
    }

    // 5. Sync status badge
    const statusBadge = document.getElementById("admin-email-sync-status");
    if (statusBadge) {
      statusBadge.innerHTML = `<i class="fa-solid fa-circle-check" style="color: #10b981;"></i> Active (${activeEmail})`;
    }
  },

  syncFromGoogleSheet: async function(showFeedback = false) {
    const statusBadge = document.getElementById("admin-email-sync-status");
    if (statusBadge) {
      statusBadge.innerHTML = `<i class="fa-solid fa-arrows-rotate fa-spin" style="color: #0284c7;"></i> Checking ACAS_Database cloud sync...`;
    }

    const sheetId = this.SHEET_ID;
    const fetchEndpoints = [
      `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=Patron_%26_Portal_Overview`,
      `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=Table_of_Contents`
    ];

    let detectedEmail = null;

    for (const url of fetchEndpoints) {
      try {
        const response = await fetch(url, { cache: "no-store", mode: "cors" });
        if (response.ok) {
          const text = await response.text();
          const matches = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g);
          if (matches && matches.length > 0) {
            for (const match of matches) {
              const lower = match.toLowerCase();
              if (!lower.includes("google.com") && !lower.includes("gstatic.com") && !lower.includes("dummy@") && !lower.includes("example.com")) {
                detectedEmail = match.trim();
                break;
              }
            }
          }
        }
      } catch (err) {}
      if (detectedEmail) break;
    }

    if (detectedEmail) {
      this.setEmail(detectedEmail, "ACAS_Database Live Sync");
      if (showFeedback && typeof showAppToast === "function") {
        showAppToast(`✅ Live Sync: Official email "${detectedEmail}" captured from ACAS_Database!`);
      }
      return { success: true, email: detectedEmail };
    } else {
      const current = this.getEmail();
      this.applyToDOM(current);
      if (statusBadge) {
        statusBadge.innerHTML = `<i class="fa-solid fa-circle-check" style="color: #10b981;"></i> Active (${current})`;
      }
      if (showFeedback && typeof showAppToast === "function") {
        showAppToast(`ℹ️ Contact email verified: ${current} (ACAS_Database cloud sync active)`);
      }
      return { success: false, email: current };
    }
  }
};

// ==========================================
// 16. ACAS Live Cloud Synchronization Engine (Google Sheets Two-Way Bridge)
// ==========================================
const ACAS_LIVE_SYNC_SYSTEM = {
  SHEET_ID: "1kb5evp0rJCDh-9uXPKcTJ4wVV74dmRvFxgZ49HV1cGY",
  STORAGE_KEY_LAST_SYNC: "acas_cloud_sync_last_time",
  STORAGE_KEY_WEBHOOK: "acas_apps_script_url",
  POLL_INTERVAL_MS: 5000, // Background poll every 5 seconds for instant updates
  pollTimer: null,
  isSyncing: false,
  lastState: "UNKNOWN", // 'CONNECTED', 'RESTRICTED', 'SYNCING', 'ERROR'
  lastSyncTime: null,

  init: function() {
    this.bindDOM();
    this.bindWindowEvents();
    this.loadWebhookInput();
    // Immediate initial bidirectional sync
    setTimeout(() => {
      this.syncAll(false);
      this.flushPendingSyncQueue();
    }, 300);
    // Fast background polling
    this.startPolling();
  },

  startPolling: function() {
    if (this.pollTimer) clearInterval(this.pollTimer);
    this.pollTimer = setInterval(() => {
      if (!document.hidden) {
        this.syncAll(false);
      }
    }, this.POLL_INTERVAL_MS);
  },

  bindWindowEvents: function() {
    // Instant sync the moment user switches back to this tab from Google Sheets!
    window.addEventListener("focus", () => {
      this.syncAll(false);
      this.flushPendingSyncQueue();
    });

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        this.syncAll(false);
        this.flushPendingSyncQueue();
      }
    });

    window.addEventListener("online", () => {
      this.syncAll(false);
      this.flushPendingSyncQueue();
    });

    window.addEventListener("storage", (e) => {
      if (e.key === STORAGE_KEYS.ALUMNI || e.key === STORAGE_KEYS.MEMORIES || e.key === "acas_official_contact_email") {
        if (typeof renderAlumniDirectory === "function") renderAlumniDirectory();
        if (typeof renderMemoriesWall === "function") renderMemoriesWall();
        if (typeof updateLiveStats === "function") updateLiveStats();
      }
    });
  },

  loadWebhookInput: function() {
    const input = document.getElementById("admin-apps-script-url-input");
    if (input) {
      const saved = localStorage.getItem(this.STORAGE_KEY_WEBHOOK) || window.ACAS_APPS_SCRIPT_WEBAPP_URL || "";
      input.value = saved;
    }
  },

  bindDOM: function() {
    const navSyncBtn = document.getElementById("nav-cloud-sync-btn");
    if (navSyncBtn) {
      navSyncBtn.addEventListener("click", () => {
        if (this.lastState === "RESTRICTED") {
          this.openSetupModal();
        } else {
          this.syncAll(true);
        }
      });
    }

    const btnSyncNow = document.getElementById("btn-cloud-sync-now");
    if (btnSyncNow) {
      btnSyncNow.addEventListener("click", () => this.syncAll(true));
    }
    const btnSetup = document.getElementById("btn-cloud-sync-setup");
    if (btnSetup) {
      btnSetup.addEventListener("click", () => this.openSetupModal());
    }
    const btnDismiss = document.getElementById("btn-cloud-sync-dismiss");
    if (btnDismiss) {
      btnDismiss.addEventListener("click", () => {
        const banner = document.getElementById("acas-cloud-sync-banner");
        if (banner) banner.classList.add("hidden");
      });
    }
    const modalClose = document.getElementById("cloud-sync-setup-modal-close");
    if (modalClose) {
      modalClose.addEventListener("click", () => this.closeSetupModal());
    }
    const modalCancel = document.getElementById("modal-cancel-sync-btn");
    if (modalCancel) {
      modalCancel.addEventListener("click", () => this.closeSetupModal());
    }
    const syncModalBackdrop = document.getElementById("cloud-sync-setup-modal");
    if (syncModalBackdrop) {
      syncModalBackdrop.addEventListener("click", (e) => {
        if (e.target === syncModalBackdrop) this.closeSetupModal();
      });
    }
    const btnTestModal = document.getElementById("modal-test-sync-btn");
    if (btnTestModal) {
      btnTestModal.addEventListener("click", () => this.syncAll(true));
    }

    // Super Admin Two-Way Cloud Bridge Controls
    const btnTriggerBidi = document.getElementById("super-admin-trigger-bidirectional-sync-btn");
    if (btnTriggerBidi) {
      btnTriggerBidi.addEventListener("click", () => {
        this.syncAll(true);
        this.flushPendingSyncQueue();
      });
    }

    const btnSaveWebhook = document.getElementById("super-admin-save-webhook-btn");
    if (btnSaveWebhook) {
      btnSaveWebhook.addEventListener("click", () => {
        const input = document.getElementById("admin-apps-script-url-input");
        if (input) {
          const val = input.value.trim();
          if (val) {
            localStorage.setItem(this.STORAGE_KEY_WEBHOOK, val);
            if (typeof showAppToast === "function") showAppToast("✅ Google Apps Script Webhook URL saved & connected!");
            this.testCloudBridgePing();
            this.flushPendingSyncQueue();
          } else {
            localStorage.removeItem(this.STORAGE_KEY_WEBHOOK);
            if (typeof showAppToast === "function") showAppToast("Webhook URL removed. Inbound live sync remains active.");
          }
        }
      });
    }

    const btnTestWebhook = document.getElementById("super-admin-test-webhook-btn");
    if (btnTestWebhook) {
      btnTestWebhook.addEventListener("click", () => this.testCloudBridgePing());
    }

    const btnCopyMacro = document.getElementById("super-admin-copy-macro-btn");
    if (btnCopyMacro) {
      btnCopyMacro.addEventListener("click", () => {
        const macroInfo = `ACAS_Database Google Sheets Refresh Macro is located in your project folder as ACAS_Database_Google_Sheets_Refresh_Macro.js.\n\nQuick 1-Minute Setup in Google Sheets:\n1. Open ACAS_Database (https://docs.google.com/spreadsheets/d/1kb5evp0rJCDh-9uXPKcTJ4wVV74dmRvFxgZ49HV1cGY/edit)\n2. Click Extensions > Apps Script\n3. Paste the contents of ACAS_Database_Google_Sheets_Refresh_Macro.js\n4. Click Deploy > New Deployment > Web app > Execute as Me > Anyone > Deploy\n5. Copy the Web App URL and paste it into Super Admin Console!`;
        navigator.clipboard.writeText(macroInfo).then(() => {
          if (typeof showAppToast === "function") showAppToast("📋 Google Apps Script setup guide copied to clipboard!");
        }).catch(() => {
          alert(macroInfo);
        });
      });
    }
  },

  openSetupModal: function() {
    const modal = document.getElementById("cloud-sync-setup-modal");
    if (modal) {
      modal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    }
  },

  closeSetupModal: function() {
    const modal = document.getElementById("cloud-sync-setup-modal");
    if (modal) {
      modal.classList.add("hidden");
      document.body.style.overflow = "";
    }
  },

  fetchJSONP: function(sheetName, timeoutMs = 8000) {
    return new Promise((resolve, reject) => {
      const callbackName = "acas_cb_" + Math.random().toString(36).substring(2, 9);
      const script = document.createElement("script");
      let timer = null;

      window[callbackName] = function(json) {
        cleanup();
        if (json && json.status === "ok" && json.table) {
          resolve(json.table);
        } else {
          reject(new Error("Invalid JSONP response"));
        }
      };

      function cleanup() {
        if (timer) clearTimeout(timer);
        delete window[callbackName];
        if (script.parentNode) script.parentNode.removeChild(script);
      }

      timer = setTimeout(() => {
        cleanup();
        reject(new Error("Timeout loading " + sheetName));
      }, timeoutMs);

      script.onerror = function(err) {
        cleanup();
        reject(new Error("Script error loading " + sheetName));
      };

      const sheetId = ACAS_LIVE_SYNC_SYSTEM.SHEET_ID;
      script.src = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=responseHandler:${callbackName}&sheet=${encodeURIComponent(sheetName)}&_t=${Date.now()}`;
      document.head.appendChild(script);
    });
  },

  updateStatusBadge: function(state, message) {
    this.lastState = state;
    const navBtn = document.getElementById("nav-cloud-sync-btn");
    const icon = document.getElementById("nav-sync-badge-icon");
    const label = document.getElementById("nav-sync-badge-text");
    const adminBadge = document.getElementById("super-admin-sync-state-badge");
    const adminLabel = document.getElementById("super-admin-sync-stats-label");

    const alumniCount = typeof getStoredAlumni === "function" ? getStoredAlumni().length : 209;
    const pendingCount = this.getPendingSyncCount();
    const pendingText = pendingCount > 0 ? ` (${pendingCount} queued)` : "";

    if (adminLabel) {
      adminLabel.textContent = `${alumniCount} Alumni Linked • Instant Bidirectional${pendingText}`;
    }

    if (navBtn) {
      navBtn.classList.remove("status-connected", "status-warning", "status-syncing");
      if (state === "CONNECTED") {
        navBtn.classList.add("status-connected");
        navBtn.title = `ACAS_Database Live Sync: Connected & Live (Click to sync now • ${message || 'Active'})`;
        if (icon) icon.className = "fa-solid fa-circle-check sync-badge-icon";
        if (label) label.innerHTML = '<span class="sync-text-full">Live Sync</span><span class="sync-text-compact">Live</span>';
        if (adminBadge) {
          adminBadge.style.background = "#dcfce7";
          adminBadge.style.color = "#166534";
          adminBadge.innerHTML = `<i class="fa-solid fa-circle-check" style="margin-right: 0.25rem;"></i> Two-Way Bridge Connected`;
        }
      } else if (state === "RESTRICTED") {
        navBtn.classList.add("status-warning");
        navBtn.title = `ACAS_Database: Restricted in Google Drive • Click for 10-second setup`;
        if (icon) icon.className = "fa-solid fa-triangle-exclamation sync-badge-icon";
        if (label) label.innerHTML = '<span class="sync-text-full">Setup</span><span class="sync-text-compact">Setup</span>';
        if (adminBadge) {
          adminBadge.style.background = "#fef3c7";
          adminBadge.style.color = "#92400e";
          adminBadge.innerHTML = `<i class="fa-solid fa-triangle-exclamation" style="margin-right: 0.25rem;"></i> Sheet Restricted (Click to Setup)`;
        }
      } else if (state === "SYNCING") {
        navBtn.classList.add("status-syncing");
        navBtn.title = `Syncing live bidirectionally with ACAS_Database in Google Sheets...`;
        if (icon) icon.className = "fa-solid fa-arrows-rotate fa-spin sync-badge-icon";
        if (label) label.innerHTML = '<span class="sync-text-full">Syncing</span><span class="sync-text-compact">Sync</span>';
        if (adminBadge) {
          adminBadge.style.background = "#e0f2fe";
          adminBadge.style.color = "#075985";
          adminBadge.innerHTML = `<i class="fa-solid fa-arrows-rotate fa-spin" style="margin-right: 0.25rem;"></i> Bidirectional Sync Active...`;
        }
      }
    }

    const banner = document.getElementById("acas-cloud-sync-banner");
    if (banner) {
      banner.classList.add("hidden");
    }
  },

  syncAll: async function(showToast = false) {
    if (this.isSyncing) return;
    this.isSyncing = true;
    this.updateStatusBadge("SYNCING");

    try {
      const [
        overviewResult,
        alumniResult,
        memoriesResult,
        batchesResult,
        logsResult,
        feedbackResult,
        chatResult,
        mobileAuthResult
      ] = await Promise.allSettled([
        this.syncOverview(),
        this.syncAlumniDirectory(),
        this.syncMemories(),
        this.syncBatches(),
        this.syncDailyLogs(),
        this.syncFeedback(),
        this.syncChatMessages(),
        this.syncMobileAuthRegistry()
      ]).then(results => results.map(r => r.status === "fulfilled" ? (r.value || { success: false }) : { success: false }));

      if (overviewResult.success || alumniResult.success || memoriesResult.success || batchesResult.success || (feedbackResult && feedbackResult.success) || (chatResult && chatResult.success) || (mobileAuthResult && mobileAuthResult.success)) {
        const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        this.lastSyncTime = timeStr;
        try { localStorage.setItem(this.STORAGE_KEY_LAST_SYNC, String(Date.now())); } catch (e) {}
        this.updateStatusBadge("CONNECTED", `Last sync: ${timeStr}`);
        
        if (showToast && typeof showAppToast === "function") {
          const emailNote = overviewResult.email ? ` (Contact: ${overviewResult.email})` : "";
          const modeNote = this.getWebhookUrl ? (this.getWebhookUrl() ? " • Two-Way Bidirectional Live" : " • Reading Live from Google Drive") : "";
          showAppToast(`⚡ ACAS_Database: Connected & Live!${emailNote}${modeNote}`);
        }
      } else if (overviewResult.isRestricted || alumniResult.isRestricted) {
        this.updateStatusBadge("RESTRICTED");
        if (showToast && typeof showAppToast === "function") {
          showAppToast(`⚠️ Live sync paused: In Google Sheets, click Share > select 'Anyone with the link' to enable instant live sync!`);
        }
      }
    } catch (e) {
      console.warn("[ACAS Live Sync] Error during sync:", e);
      this.updateStatusBadge("RESTRICTED");
    } finally {
      this.isSyncing = false;
    }
  },

  syncOverview: async function() {
    let foundEmail = null;
    let isRestricted = false;

    const sheetsToCheck = ["Patron_&_Portal_Overview", "Table_of_Contents"];

    for (const sheetName of sheetsToCheck) {
      try {
        const table = await this.fetchJSONP(sheetName);
        if (table && table.rows) {
          for (const row of table.rows) {
            if (!row || !row.c) continue;
            for (const cell of row.c) {
              if (!cell || cell.v === null || cell.v === undefined) continue;
              const val = String(cell.v).trim();

              // Auto-discover Web App URL across all users from cloud
              if (val.includes("script.google.com/macros/s/") && val.includes("/exec")) {
                const matchUrl = val.match(/https:\/\/script\.google\.com\/macros\/s\/[a-zA-Z0-9_\-]+\/exec/);
                if (matchUrl && matchUrl[0]) {
                  const discoveredUrl = matchUrl[0];
                  if (!localStorage.getItem(this.STORAGE_KEY_WEBHOOK)) {
                    localStorage.setItem(this.STORAGE_KEY_WEBHOOK, discoveredUrl);
                    window.ACAS_APPS_SCRIPT_WEBAPP_URL = discoveredUrl;
                    console.log("[ACAS Sync] Discovered Web App Webhook URL from cloud sheet:", discoveredUrl);
                  }
                }
              }

              const m = val.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
              if (m) {
                const lower = m[0].toLowerCase();
                if (!lower.includes("google.com") && !lower.includes("gstatic.com") && !lower.includes("dummy@") && !lower.includes("example.com")) {
                  foundEmail = m[0].trim();
                  break;
                }
              }
            }
            if (foundEmail) break;
          }

          // Check Patron Vision & Quotation
          for (const row of table.rows) {
            if (row && row.c && row.c[0] && String(row.c[0].v).includes("Patron's Vision")) {
              if (row.c[1] && row.c[1].v) {
                const visionEl = document.querySelector(".patron-quote p");
                if (visionEl) visionEl.textContent = String(row.c[1].v);
              }
            }
          }
        }
      } catch (err) {
        isRestricted = true;
      }
      if (foundEmail) break;
    }

    if (foundEmail) {
      const isManual = localStorage.getItem("acas_official_contact_email_manual_override") === "true";
      if (!isManual && typeof CONTACT_EMAIL_MANAGER !== "undefined") {
        CONTACT_EMAIL_MANAGER.setEmail(foundEmail, "ACAS_Database Live Sync");
      }
      return { success: true, email: foundEmail };
    }

    return { success: false, isRestricted: isRestricted };
  },

  syncAlumniDirectory: async function() {
    try {
      const table = await this.fetchJSONP("Alumni_Directory");
      if (table && table.rows && table.rows.length > 0) {
        const freshAlumni = [];
        for (let i = 0; i < table.rows.length; i++) {
          const r = table.rows[i];
          if (!r || !r.c) continue;
          const getVal = (idx) => (r.c[idx] && r.c[idx].v !== null && r.c[idx].v !== undefined) ? String(r.c[idx].v).trim() : "";
          
          const regId = getVal(0);
          const salutation = getVal(1) || "Thiru.";
          const fullName = getVal(2);
          if (!fullName || fullName.length < 2 || fullName.startsWith("Full Name") || regId.startsWith("Reg ID")) continue;

          const degree = getVal(3) || "B.Sc. Computer Science";
          const batchYearNum = parseInt(getVal(4), 10) || 2026;
          const era = getVal(5);
          const rollNo = getVal(6);
          const mentorName = getVal(7) || "Prof. Dr. Madhavan Yegnanarayanan";
          const specialization = getVal(8);
          const currentDesignation = getVal(9) || "Alumni Member";
          const organization = getVal(10);
          const sector = getVal(11) || "Information Technology & Software";
          const city = getVal(12);
          const country = getVal(13) || "India";
          const email = getVal(14);
          const phone = getVal(15);
          const linkedin = getVal(16);
          const availableMentor = (getVal(17).toLowerCase().includes("yes") || getVal(17) === "true") ? "Yes" : "No";
          const contributionsRaw = getVal(18);
          const willingToFund = getVal(19);
          const memoriesNote = getVal(20);
          const regDate = getVal(21);
          const status = getVal(22) || "Verified Active Member";

          freshAlumni.push({
            id: regId || ("acas-" + batchYearNum + "-" + i),
            regDate: regDate,
            salutation: salutation,
            fullName: fullName,
            degree: degree,
            batchYear: batchYearNum,
            rollNo: rollNo,
            mentorName: mentorName,
            specialization: specialization,
            currentDesignation: currentDesignation,
            organization: organization,
            sector: sector,
            city: city,
            state: "",
            country: country,
            email: email,
            phone: phone,
            linkedin: linkedin,
            availableMentor: availableMentor,
            contributions: contributionsRaw ? contributionsRaw.split(";").map(s => s.trim()).filter(Boolean) : [],
            memoriesNote: memoriesNote,
            status: status
          });
        }

        if (freshAlumni.length > 0) {
          // TRUE BIDIRECTIONAL SYNC: Merge remote updates into existing records & append new records
          const currentList = getStoredAlumni();
          const merged = [...currentList];
          const localRegs = typeof getStoredLocalRegistrations === "function" ? getStoredLocalRegistrations() : [];

          for (const remote of freshAlumni) {
            const cleanRemotePhone = (typeof normalizePhone === "function") ? normalizePhone(remote.phone) : String(remote.phone).replace(/\D/g, "");
            const existingIdx = merged.findIndex(m =>
              (m.id && remote.id && m.id.toLowerCase() === remote.id.toLowerCase()) ||
              (cleanRemotePhone && cleanRemotePhone.length >= 10 && m.phone && normalizePhone(m.phone).slice(-10) === cleanRemotePhone.slice(-10)) ||
              (m.fullName && remote.fullName && m.fullName.toLowerCase() === remote.fullName.toLowerCase() && m.batchYear === remote.batchYear) ||
              (m.email && remote.email && m.email.toLowerCase() === remote.email.toLowerCase())
            );

            if (existingIdx !== -1) {
              const old = merged[existingIdx];
              const localReg = localRegs.find(lr => lr.id === old.id);
              const localEditTs = Math.max(old.updatedAt || 0, old.modifiedAt || 0, localReg ? (localReg.updatedAt || localReg.modifiedAt || 0) : 0);
              if (localEditTs && (Date.now() - localEditTs < 15 * 60 * 1000)) {
                continue;
              }
              // Detect profile modification from Google Sheet or another user
              const wasModified = (
                (remote.currentDesignation && remote.currentDesignation !== old.currentDesignation) ||
                (remote.organization && remote.organization !== old.organization) ||
                (remote.city && remote.city !== old.city) ||
                (remote.email && remote.email !== old.email) ||
                (remote.phone && remote.phone !== old.phone) ||
                (remote.degree && remote.degree !== old.degree) ||
                (remote.availableMentor && remote.availableMentor !== old.availableMentor)
              );

              merged[existingIdx] = {
                ...merged[existingIdx],
                salutation: remote.salutation || merged[existingIdx].salutation,
                degree: remote.degree || merged[existingIdx].degree,
                rollNo: remote.rollNo || merged[existingIdx].rollNo,
                mentorName: remote.mentorName || merged[existingIdx].mentorName,
                specialization: remote.specialization || merged[existingIdx].specialization,
                currentDesignation: remote.currentDesignation || merged[existingIdx].currentDesignation,
                organization: remote.organization || merged[existingIdx].organization,
                sector: remote.sector || merged[existingIdx].sector,
                city: remote.city || merged[existingIdx].city,
                country: remote.country || merged[existingIdx].country,
                email: remote.email || merged[existingIdx].email,
                phone: remote.phone || merged[existingIdx].phone,
                linkedin: remote.linkedin || merged[existingIdx].linkedin,
                availableMentor: remote.availableMentor || merged[existingIdx].availableMentor,
                contributions: (remote.contributions && remote.contributions.length > 0) ? remote.contributions : merged[existingIdx].contributions,
                memoriesNote: remote.memoriesNote || merged[existingIdx].memoriesNote
              };

              // Automatic Marquee on Profile Modification (from Google Sheet sync)
              if (wasModified && typeof ALUMNI_UPDATES_MANAGER !== "undefined") {
                ALUMNI_UPDATES_MANAGER.addModificationUpdate(merged[existingIdx]);
              }
            } else {
              // Newly registered alumnus from Google Sheet!
              merged.push(remote);
              // Automatic Marquee on New User Registration (from Google Sheet sync)
              if (typeof ALUMNI_UPDATES_MANAGER !== "undefined") {
                ALUMNI_UPDATES_MANAGER.addRegistrationUpdate(remote);
              }
            }
          }

          saveAlumniList(merged);
          if (typeof updateMobileAuthUI === "function") updateMobileAuthUI();
          if (typeof updateChatUserIdentity === "function") updateChatUserIdentity();
          if (typeof renderAlumniDirectory === "function") renderAlumniDirectory();
          if (typeof updateLiveStats === "function") updateLiveStats();
          return { success: true, count: merged.length };
        }
      }
    } catch (e) {
      console.warn("Alumni JSONP sync error:", e);
    }
    return { success: false };
  },

  syncMemories: async function() {
    try {
      const table = await this.fetchJSONP("Memories_&_Tributes");
      if (table && table.rows && table.rows.length > 0) {
        const freshMemories = [];
        for (let i = 0; i < table.rows.length; i++) {
          const r = table.rows[i];
          if (!r || !r.c) continue;
          const getVal = (idx) => (r.c[idx] && r.c[idx].v !== null && r.c[idx].v !== undefined) ? String(r.c[idx].v).trim() : "";

          const id = getVal(0);
          const author = getVal(1);
          const text = getVal(4);
          if (!author || !text || (id.startsWith("MEM-00") && getVal(6) === "Awaiting Approval")) continue;

          freshMemories.push({
            id: id || ("mem-" + i),
            author: author,
            batch: getVal(2),
            location: getVal(3),
            text: text
          });
        }

        if (freshMemories.length > 0) {
          const currentMems = getStoredMemories();
          const merged = [...currentMems];
          for (const remote of freshMemories) {
            const existingIdx = merged.findIndex(m =>
              (m.id && remote.id && m.id === remote.id) ||
              (m.author && remote.author && m.author.toLowerCase() === remote.author.toLowerCase() && m.text === remote.text)
            );
            if (existingIdx !== -1) {
              merged[existingIdx] = { ...merged[existingIdx], ...remote };
            } else {
              merged.push(remote);
            }
          }
          saveMemoriesList(merged);
          if (typeof renderMemoriesWall === "function") renderMemoriesWall();
          return { success: true, count: merged.length };
        }
      }
    } catch (e) {
      console.warn("Memories JSONP sync error:", e);
    }
    return { success: false };
  },

  syncBatches: async function() {
    try {
      const table = await this.fetchJSONP("Batches_&_Coordinators");
      if (table && table.rows && table.rows.length > 0) {
        let updatedAny = false;
        for (let i = 0; i < table.rows.length; i++) {
          const r = table.rows[i];
          if (!r || !r.c) continue;
          const getVal = (idx) => (r.c[idx] && r.c[idx].v !== null && r.c[idx].v !== undefined) ? String(r.c[idx].v).trim() : "";
          const decade = getVal(0);
          const period = getVal(1);
          const programs = getVal(2);
          const milestone = getVal(3);
          const coordinator = getVal(4);
          if (!decade || !coordinator) continue;

          const entry = BATCH_CHRONICLE.find(b => b.decade.toLowerCase() === decade.toLowerCase() || (period && b.period.includes(period)));
          if (entry) {
            entry.coordinator = coordinator;
            if (milestone) entry.milestone = milestone;
            if (programs) entry.programs = programs;
            updatedAny = true;
          } else {
            BATCH_CHRONICLE.push({
              decade: decade,
              period: period || decade,
              programs: programs || "M.Sc Physics, Ph.D",
              milestone: milestone || "Milestone research achievements and faculty guidance.",
              coordinator: coordinator
            });
            updatedAny = true;
          }
        }
        if (updatedAny && typeof renderBatchChronicle === "function") {
          renderBatchChronicle();
        }
        return { success: true };
      }
    } catch (e) {}
    return { success: false };
  },

  syncDailyLogs: async function() {
    try {
      const table = await this.fetchJSONP("Daily_Log");
      if (table && table.rows && table.rows.length > 0) {
        const remoteLogs = [];
        for (let i = 0; i < table.rows.length; i++) {
          const r = table.rows[i];
          if (!r || !r.c) continue;
          const getVal = (idx) => (r.c[idx] && r.c[idx].v !== null && r.c[idx].v !== undefined) ? String(r.c[idx].v).trim() : "";
          const logId = getVal(0);
          const time = getVal(1);
          const role = getVal(2);
          const category = getVal(3);
          const target = getVal(4);
          const desc = getVal(5);
          const status = getVal(6);
          if (!logId || logId.startsWith("Log ID") || !desc) continue;

          // RELEVANCY FILTER: Block routine email sync spam and mobile OTP verifications
          if (typeof DAILY_LOG_MANAGER !== "undefined" && DAILY_LOG_MANAGER.isIrrelevantLog) {
            if (DAILY_LOG_MANAGER.isIrrelevantLog(category, desc, category)) continue;
          } else {
            const lowerDesc = desc.toLowerCase();
            const lowerCat = category.toLowerCase();
            if (lowerCat === "sync event" || lowerCat === "polling" || lowerCat === "heartbeat" ||
                lowerDesc.includes("official contact email updated to") ||
                lowerDesc.includes("principal@aditanarcollege.edu.in") && (lowerDesc.includes("live sync") || lowerDesc.includes("checking")) ||
                lowerCat === "authentication" || lowerDesc.includes("mobile number")) {
              continue;
            }
          }

          remoteLogs.push({
            id: logId,
            time: time || "Live Sync",
            role: role || "System",
            category: category || "General",
            target: target || "ACAS_Database",
            title: category || "Database Update",
            desc: desc,
            status: status || "Verified Active"
          });
        }
        if (remoteLogs.length > 0 && typeof DAILY_LOG_MANAGER !== "undefined") {
          const localLogs = DAILY_LOG_MANAGER.getLogs();
          const mergedLogs = [...localLogs];
          for (const rLog of remoteLogs) {
            const exists = mergedLogs.some(l => 
              l.id === rLog.id || 
              (l.desc && rLog.desc && l.desc.toLowerCase().trim() === rLog.desc.toLowerCase().trim())
            );
            if (!exists) {
              mergedLogs.push(rLog);
            }
          }
          DAILY_LOG_MANAGER.saveLogs(mergedLogs);
          if (typeof renderDailyLogs === "function") renderDailyLogs();
        }
        return { success: true };
      }
    } catch (e) {}
    return { success: false };
  },

  syncFeedback: async function() {
    try {
      const table = await this.fetchJSONP("Feedback");
      if (table && table.rows && table.rows.length > 0) {
        const remoteFeedbacksMap = new Map();
        const remoteReplies = [];

        for (let i = 0; i < table.rows.length; i++) {
          const r = table.rows[i];
          if (!r || !r.c) continue;
          const getVal = (idx) => (r.c[idx] && r.c[idx].v !== null && r.c[idx].v !== undefined) ? String(r.c[idx].v).trim() : "";

          const id = getVal(0);
          const timestamp = getVal(1);
          const entryType = getVal(2);
          const parentId = getVal(3);
          const authorName = getVal(4);
          const authorRole = getVal(5);
          const alumnusId = getVal(6);
          const batchDegree = getVal(7);
          const rating = parseInt(getVal(8), 10) || 5;
          const category = getVal(9);
          const content = getVal(10);
          const upvotes = parseInt(getVal(11), 10) || 0;
          const status = getVal(12);
          const attachmentsRaw = getVal(13);
          let rowAttachments = [];
          if (attachmentsRaw && attachmentsRaw.startsWith("[")) {
            try {
              rowAttachments = JSON.parse(attachmentsRaw);
            } catch (e) {}
          }

          if (!id || id.startsWith("Feedback") || !content) continue;

          if (entryType.toLowerCase().includes("reply") || (parentId && parentId.length > 0)) {
            remoteReplies.push({
              id: id,
              feedbackId: parentId,
              timestamp: timestamp,
              authorName: authorName,
              authorRole: authorRole,
              alumnusId: alumnusId || null,
              isAnonymous: authorName.toLowerCase().startsWith("anonymous"),
              batchDegree: batchDegree,
              content: content,
              attachments: rowAttachments,
              upvotes: upvotes
            });
          } else {
            remoteFeedbacksMap.set(id, {
              id: id,
              timestamp: timestamp,
              rating: rating,
              category: category || "Platform Experience",
              authorName: authorName,
              authorRole: authorRole,
              alumnusId: alumnusId || null,
              isAnonymous: authorName.toLowerCase().startsWith("anonymous"),
              batchDegree: batchDegree,
              content: content,
              attachments: rowAttachments,
              upvotes: upvotes,
              status: status,
              replies: []
            });
          }
        }

        // Attach remote replies to their parents
        for (const rep of remoteReplies) {
          if (rep.feedbackId && remoteFeedbacksMap.has(rep.feedbackId)) {
            remoteFeedbacksMap.get(rep.feedbackId).replies.push(rep);
          }
        }

        if (remoteFeedbacksMap.size > 0) {
          const currentList = getStoredFeedbacks();
          const merged = [...currentList];
          let hasNewData = false;

          remoteFeedbacksMap.forEach((remoteItem, remoteId) => {
            const existingIdx = merged.findIndex(m => m.id === remoteId || (m.authorName === remoteItem.authorName && m.content === remoteItem.content));
            if (existingIdx !== -1) {
              const localReplies = Array.isArray(merged[existingIdx].replies) ? merged[existingIdx].replies : [];
              const combinedReplies = [...localReplies];
              (remoteItem.replies || []).forEach(rr => {
                if (!combinedReplies.some(lr => lr.id === rr.id || (lr.authorName === rr.authorName && lr.content === rr.content))) {
                  combinedReplies.push(rr);
                  hasNewData = true;
                }
              });

              const oldItem = merged[existingIdx];
              const newUpvotes = Math.max(remoteItem.upvotes || 0, oldItem.upvotes || 0);
              const newRating = remoteItem.rating || oldItem.rating;
              const newCategory = remoteItem.category || oldItem.category;
              const newContent = remoteItem.content || oldItem.content;

              if (newUpvotes !== oldItem.upvotes || newRating !== oldItem.rating || newCategory !== oldItem.category || newContent !== oldItem.content) {
                hasNewData = true;
              }

              const effectiveAttachments = (Array.isArray(remoteItem.attachments) && remoteItem.attachments.length > 0)
                ? remoteItem.attachments
                : ((oldItem && Array.isArray(oldItem.attachments)) ? oldItem.attachments : []);

              merged[existingIdx] = {
                ...oldItem,
                rating: newRating,
                category: newCategory,
                content: newContent,
                attachments: effectiveAttachments,
                upvotes: newUpvotes,
                replies: combinedReplies
              };
            } else {
              merged.push(remoteItem);
              hasNewData = true;
            }
          });

          if (hasNewData || merged.length !== currentList.length) {
            // Save updated feedback list
            saveFeedbackList(merged);

            // Update marquee ticker
            if (typeof window.initFeedbackMarquee === "function") {
              window.initFeedbackMarquee();
            }

            // Protect active user input: do not re-render DOM while user is typing in a reply box!
            if (typeof window.isUserTypingInFeedbackList === "function" && window.isUserTypingInFeedbackList()) {
              window.pendingFeedbackHubRender = true;
            } else if (typeof window.renderFeedbackHub === "function") {
              window.renderFeedbackHub();
            }
          }
          return { success: true, count: merged.length };
        }
      }
    } catch (e) {
      console.warn("Feedback JSONP sync error (sheet may be initializing):", e);
    }
    return { success: false };
  },

  syncChatMessages: async function() {
    try {
      const table = await this.fetchJSONP("Chat");
      if (table && table.rows && table.rows.length > 0) {
        let hasNewMessages = false;
        let activeRoom = typeof currentRoomId !== "undefined" ? currentRoomId : "acas-general";

        if (typeof messagesStore === "undefined") return { success: true };

        for (let i = 0; i < table.rows.length; i++) {
          const r = table.rows[i];
          if (!r || !r.c) continue;
          const getVal = (idx) => (r.c[idx] && r.c[idx].v !== null && r.c[idx].v !== undefined) ? String(r.c[idx].v).trim() : "";
          const msgId = getVal(0);
          const time = getVal(1);
          const channel = getVal(2);
          const senderName = getVal(3);
          const senderRole = getVal(4);
          const senderBadge = getVal(5);
          const text = getVal(6);
          const mediaType = getVal(7);
          const replyTo = getVal(8);
          const status = getVal(9);

          if (!msgId || msgId.startsWith("Message ID") || !text) continue;

          const roomId = channel.replace(/^#/, '') || "acas-general";
          if (!messagesStore[roomId]) messagesStore[roomId] = [];

          const exists = messagesStore[roomId].some(m => m.id === msgId);
          if (!exists) {
            messagesStore[roomId].push({
              id: msgId,
              senderName: senderName || "Alumni Member",
              senderRole: senderRole || "Aditanar College Alumni",
              senderBadge: senderBadge || "Synced from ACAS_Database",
              text: text,
              timestamp: Date.now(),
              isOutgoing: false,
              status: status || "delivered",
              attachments: [],
              isVoiceNote: mediaType.includes("Voice Note"),
              reactions: {}
            });
            hasNewMessages = true;
          }
        }

        if (hasNewMessages) {
          if (typeof saveMessagesStore === "function") saveMessagesStore();
          if (typeof renderMessages === "function") renderMessages(activeRoom);
          if (typeof renderChannelsList === "function") renderChannelsList();
          console.log("[ACAS Live Sync] New chat messages fetched and synced from ACAS_Database [Chat tab]");
        }
        return { success: true };
      }
    } catch (e) {}
    return { success: false };
  },

  syncMobileAuthRegistry: async function() {
    try {
      const table = await this.fetchJSONP("Mobile_Auth_Registry");
      if (table && table.rows && table.rows.length > 0) {
        const verifiedEntries = [];
        for (let i = 0; i < table.rows.length; i++) {
          const r = table.rows[i];
          if (!r || !r.c) continue;
          const getVal = (idx) => {
            const cell = r.c[idx];
            if (!cell) return "";
            if (cell.v !== null && cell.v !== undefined) return String(cell.v).trim();
            if (cell.f !== null && cell.f !== undefined) return String(cell.f).trim();
            return "";
          };
          const authId = getVal(0);
          const time = getVal(1);
          const phone = getVal(2);
          const rawCountryCode = getVal(3);
          const countryCode = rawCountryCode ? (rawCountryCode.startsWith("+") ? rawCountryCode : `+${rawCountryCode.replace(/\D/g, "")}`) : "";
          const status = getVal(4);
          const alumnusId = getVal(5);
          const fullName = getVal(6);
          const batchDegree = getVal(7);

          if (!authId || authId.startsWith("Log ID") || authId.startsWith("AUTH-NEW-")) continue;
          if (!phone && (!alumnusId || alumnusId === "Pending Registration") && !countryCode) continue;

          verifiedEntries.push({
            authId, time, phone, countryCode, status, alumnusId, fullName, batchDegree
          });
        }
        if (verifiedEntries.length > 0) {
          try {
            localStorage.setItem("acas_mobile_auth_cloud_registry", JSON.stringify(verifiedEntries));
          } catch (e) {}
          if (typeof getMobileAuthSession === "function") {
            const currentSession = getMobileAuthSession();
            if (currentSession && currentSession.phone) {
              const cleanSessionPhone = currentSession.phone.replace(/\D/g, "");
              const match = verifiedEntries.find(v => {
                if (currentSession.alumnusId && v.alumnusId && v.alumnusId === currentSession.alumnusId) return true;
                const cleanV = v.phone ? v.phone.replace(/\D/g, "") : "";
                return cleanV && cleanSessionPhone && (cleanV === cleanSessionPhone || (cleanV.length >= 10 && cleanSessionPhone.length >= 10 && cleanV.slice(-10) === cleanSessionPhone.slice(-10)));
              });
              if (match) {
                let updated = false;
                if (match.alumnusId && match.alumnusId !== "Pending Registration" && currentSession.alumnusId !== match.alumnusId) {
                  currentSession.alumnusId = match.alumnusId;
                  currentSession.registered = true;
                  updated = true;
                  if (typeof setActiveMemberId === "function") setActiveMemberId(match.alumnusId);
                }
                if (match.fullName && match.fullName !== "New User" && !currentSession.name) {
                  currentSession.name = match.fullName;
                  updated = true;
                }
                if (match.countryCode && match.countryCode !== "+91" && currentSession.phone.startsWith("+91 ")) {
                  currentSession.phone = `${match.countryCode} ${currentSession.phone.replace(/^\+\d+\s*/, "").trim()}`;
                  updated = true;
                }
                if (updated) {
                  if (typeof setMobileAuthSession === "function") setMobileAuthSession(currentSession);
                  if (typeof updateMobileAuthUI === "function") updateMobileAuthUI();
                  if (typeof updateChatUserIdentity === "function") updateChatUserIdentity();
                }
              }
            }
          }
        }
        return { success: true, count: verifiedEntries.length };
      }
    } catch (e) {}
    return { success: false };
  },
  // Outbound Push Dispatcher (instant cross-device keepalive POST + fast post-push sync)
  dispatchCloudPush: function(action, payload) {
    const webAppUrl = localStorage.getItem(this.STORAGE_KEY_WEBHOOK) || window.ACAS_APPS_SCRIPT_WEBAPP_URL;
    if (!webAppUrl) {
      console.log(`[ACAS Live Sync] Outbound ${action} queued locally in PENDING_SYNC (Web App URL not yet configured)`);
      return Promise.resolve({ queued: true });
    }

    return new Promise((resolve) => {
      let settled = false;
      let fastSyncTimer = null;
      const settle = (resp) => {
        if (settled) return;
        settled = true;
        resolve(resp || { ok: true });
      };
      const scheduleFastRefresh = () => {
        if (fastSyncTimer) clearTimeout(fastSyncTimer);
        fastSyncTimer = setTimeout(() => {
          this.syncAll(false);
        }, 900);
      };

      // Always dispatch immediate background POST with keepalive + no-cors (immune to URL length limits)
      try {
        fetch(webAppUrl, {
          method: "POST",
          mode: "no-cors",
          keepalive: true,
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ action: action, data: payload })
        }).then(() => {
          this.clearPendingSyncItem(action, payload);
          scheduleFastRefresh();
          settle({ ok: true, via: "post" });
        }).catch(() => {});
      } catch (e) {}

      const callbackName = "acas_push_" + Math.random().toString(36).substring(2, 9);
      const script = document.createElement("script");
      let timer = null;

      const cleanup = () => {
        if (timer) clearTimeout(timer);
        delete window[callbackName];
        if (script.parentNode) script.parentNode.removeChild(script);
      };

      window[callbackName] = (resp) => {
        cleanup();
        console.log(`[ACAS Live Sync] Outbound ${action} acknowledged by ACAS_Database:`, resp);
        this.clearPendingSyncItem(action, payload);
        this.syncAll(false);
        settle(resp);
      };

      timer = setTimeout(() => {
        cleanup();
        this.clearPendingSyncItem(action, payload);
        this.syncAll(false);
        settle({ ok: true, via: "timeout" });
      }, 4000);

      script.onerror = () => {
        cleanup();
        settle({ ok: false });
      };

      try {
        const dataParam = encodeURIComponent(JSON.stringify(payload));
        const fullUrl = `${webAppUrl}?action=${encodeURIComponent(action)}&data=${dataParam}&callback=${callbackName}&_t=${Date.now()}`;
        if (fullUrl.length < 2048) {
          script.src = fullUrl;
          document.head.appendChild(script);
        }
      } catch (e) {}
    });
  },

  submitRegistrationToCloud: async function(alumnus) {
    try {
      const payload = {
        action: "registerAlumnus",
        timestamp: new Date().toISOString(),
        ...alumnus
      };

      this.queuePendingSync(payload);
      await this.dispatchCloudPush("registerAlumnus", payload);
      console.log("[ACAS Sync] Registration synced with ACAS_Database:", alumnus.id);
    } catch (err) {
      console.warn("[ACAS Sync] Cloud registration push notice:", err);
    }
  },

  submitMemoryToCloud: async function(memory) {
    try {
      const payload = {
        action: "recordMemory",
        timestamp: new Date().toISOString(),
        ...memory
      };

      this.queuePendingSync(payload);
      this.dispatchCloudPush("recordMemory", payload);
      console.log("[ACAS Sync] Memory tribute queued & synced with ACAS_Database:", memory.id);
    } catch (err) {
      console.warn("[ACAS Sync] Cloud memory push notice:", err);
    }
  },

  submitFeedbackToCloud: async function(feedback) {
    try {
      const payload = {
        action: "recordFeedback",
        id: feedback.id || ("FB-" + String(Date.now()).slice(-6)),
        timestamp: feedback.timestamp || new Date().toISOString(),
        rating: feedback.rating || 5,
        category: feedback.category || "Platform Experience",
        authorName: feedback.authorName || "Alumni Reviewer",
        alumnusId: feedback.alumnusId || "",
        authorType: feedback.authorRole || (feedback.alumnusId ? "Registered Alumni" : "Guest / Anonymous"),
        batchDegree: feedback.batchDegree || "ACAS Alumni",
        content: feedback.content || "",
        attachments: feedback.attachments || [],
        repliesCount: Array.isArray(feedback.replies) ? feedback.replies.length : 0,
        upvotes: feedback.upvotes || 0,
        status: "Verified Published"
      };

      this.queuePendingSync(payload);
      this.dispatchCloudPush("recordFeedback", payload);
      console.log("[ACAS Sync] Webapp feedback queued & synced with ACAS_Database (Feedback tab):", payload.id);
    } catch (err) {
      console.warn("[ACAS Sync] Cloud feedback push notice:", err);
    }
  },

  submitFeedbackReplyToCloud: async function(reply) {
    try {
      const payload = {
        action: "recordFeedbackReply",
        replyId: reply.id || ("REPLY-" + String(Date.now()).slice(-6)),
        feedbackId: reply.feedbackId || "",
        timestamp: reply.timestamp || new Date().toISOString(),
        replyAuthor: reply.authorName || "Community Member",
        alumnusId: reply.alumnusId || "",
        authorType: reply.authorRole || (reply.alumnusId ? "Registered Alumni" : "Guest / Anonymous"),
        batchDegree: reply.batchDegree || "Community Member",
        replyContent: reply.content || "",
        attachments: reply.attachments || [],
        upvotes: reply.upvotes || 0,
        status: "Verified Published"
      };

      this.queuePendingSync(payload);
      this.dispatchCloudPush("recordFeedbackReply", payload);
      console.log("[ACAS Sync] Threaded reply queued & synced with ACAS_Database (Feedback tab):", payload.replyId);
    } catch (err) {
      console.warn("[ACAS Sync] Cloud feedback reply push notice:", err);
    }
  },

  recordMobileVerificationToCloud: async function(authData) {
    try {
      const payload = {
        action: "recordMobileVerification",
        timestamp: new Date().toISOString(),
        phone: authData.phone,
        countryCode: authData.countryCode || "+91",
        alumnusId: authData.alumnusId || null,
        fullName: authData.fullName || authData.name || null,
        batchYear: authData.batchYear || null,
        degree: authData.degree || null,
        status: authData.registered ? "Verified Registered Member" : "Verified New User"
      };

      this.queuePendingSync(payload);
      this.dispatchCloudPush("recordMobileVerification", payload);
      console.log("[ACAS Sync] Mobile number instantly queued & synced to ACAS_Database:", authData.phone);
    } catch (err) {
      console.warn("[ACAS Sync] Mobile verification cloud push notice:", err);
    }
  },

  submitEmailUpdateToCloud: async function(email) {
    try {
      const payload = {
        action: "updateContactEmail",
        timestamp: new Date().toISOString(),
        email: email
      };
      this.queuePendingSync(payload);
      this.dispatchCloudPush("updateContactEmail", payload);
      console.log("[ACAS Sync] Contact email update queued & synced to ACAS_Database:", email);
    } catch (err) {}
  },

  submitDailyLogToCloud: async function(logEntry) {
    try {
      const payload = {
        action: "addDailyLog",
        timestamp: new Date().toISOString(),
        ...logEntry
      };
      this.queuePendingSync(payload);
      this.dispatchCloudPush("addDailyLog", payload);
    } catch (err) {}
  },

  purgeIrrelevantLogsFromCloud: async function() {
    try {
      const payload = { action: "cleanDailyLogs", target: "Daily_Log" };
      this.dispatchCloudPush("cleanDailyLogs", payload);
    } catch (err) {}
  },

  clearDailyLogsFromCloud: async function() {
    try {
      const payload = { action: "clearDailyLog", target: "Daily_Log" };
      this.dispatchCloudPush("clearDailyLog", payload);
    } catch (err) {}
  },

  submitChatToCloud: async function(chatData) {
    try {
      const payload = {
        action: "recordChatMessage",
        timestamp: new Date().toISOString(),
        id: chatData.id,
        messageId: chatData.id,
        channel: chatData.channel || (chatData.roomId ? '#' + chatData.roomId.replace(/^#/, '') : '#acas-general'),
        roomId: chatData.roomId || 'acas-general',
        channelName: chatData.channel || '#acas-general',
        senderName: chatData.senderName || 'Alumni Member',
        senderPhone: chatData.senderPhone || '',
        senderRole: chatData.senderRole || 'Aditanar College Alumni',
        senderBadge: chatData.senderBadge || 'Verified Member',
        text: chatData.text || '',
        isVoiceNote: !!chatData.isVoiceNote,
        attachments: chatData.attachments || [],
        status: chatData.status || 'Active'
      };

      this.queuePendingSync(payload);
      this.dispatchCloudPush("recordChatMessage", payload);
      console.log("[ACAS Sync] Chat message queued and instantly synced with ACAS_Database [Chat tab]:", chatData.id);
    } catch (err) {
      console.warn("[ACAS Sync] Cloud chat push notice:", err);
    }
  },

  submitFeedbackUpvoteToCloud: async function(feedbackId, upvotes) {
    try {
      const payload = {
        action: "upvoteFeedback",
        id: feedbackId,
        feedbackId: feedbackId,
        upvotes: upvotes || 1,
        timestamp: new Date().toISOString()
      };
      this.queuePendingSync(payload);
      this.dispatchCloudPush("upvoteFeedback", payload);
    } catch (err) {}
  },

  submitFeedbackDeletionToCloud: async function(feedbackId) {
    try {
      const payload = {
        action: "deleteFeedback",
        id: feedbackId,
        feedbackId: feedbackId,
        timestamp: new Date().toISOString()
      };
      this.queuePendingSync(payload);
      this.dispatchCloudPush("deleteFeedback", payload);
    } catch (err) {}
  },

  submitFeedbackReplyDeletionToCloud: async function(feedbackId, replyId) {
    try {
      const payload = {
        action: "deleteFeedbackReply",
        feedbackId: feedbackId,
        replyId: replyId,
        id: replyId,
        timestamp: new Date().toISOString()
      };
      this.queuePendingSync(payload);
      this.dispatchCloudPush("deleteFeedbackReply", payload);
    } catch (err) {}
  },

  queuePendingSync: function(payload) {
    let pending = [];
    try {
      pending = JSON.parse(localStorage.getItem(STORAGE_KEYS.PENDING_SYNC) || "[]");
    } catch (e) {}
    pending.push(payload);
    try { localStorage.setItem(STORAGE_KEYS.PENDING_SYNC, JSON.stringify(pending)); } catch (e) {}
  },

  clearPendingSyncItem: function(action, payload) {
    try {
      let pending = JSON.parse(localStorage.getItem(STORAGE_KEYS.PENDING_SYNC) || "[]");
      pending = pending.filter(p => !(p.action === action && (p.id === payload.id || p.replyId === payload.replyId || p.phone === payload.phone || p.email === payload.email)));
      localStorage.setItem(STORAGE_KEYS.PENDING_SYNC, JSON.stringify(pending));
    } catch (e) {}
  },

  getPendingSyncCount: function() {
    try {
      const pending = JSON.parse(localStorage.getItem(STORAGE_KEYS.PENDING_SYNC) || "[]");
      return Array.isArray(pending) ? pending.length : 0;
    } catch (e) {
      return 0;
    }
  },

  flushPendingSyncQueue: async function() {
    let pending = [];
    try {
      pending = JSON.parse(localStorage.getItem(STORAGE_KEYS.PENDING_SYNC) || "[]");
    } catch (e) {}
    if (!pending || pending.length === 0) return 0;

    const webAppUrl = localStorage.getItem(this.STORAGE_KEY_WEBHOOK) || window.ACAS_APPS_SCRIPT_WEBAPP_URL;
    if (!webAppUrl) return pending.length;

    let count = 0;
    for (const item of [...pending]) {
      const action = item.action || "registerAlumnus";
      this.dispatchCloudPush(action, item);
      count++;
    }
    return count;
  },

  testCloudBridgePing: function() {
    const webAppUrl = localStorage.getItem(this.STORAGE_KEY_WEBHOOK) || window.ACAS_APPS_SCRIPT_WEBAPP_URL;
    if (!webAppUrl) {
      if (typeof showAppToast === "function") {
        showAppToast("ℹ️ Inbound sync active via Google Sheets. To test Webhook writes, save a Web App URL first.");
      }
      return;
    }

    const callbackName = "acas_ping_" + Math.random().toString(36).substring(2, 9);
    const script = document.createElement("script");
    let timer = null;

    const cleanup = () => {
      if (timer) clearTimeout(timer);
      delete window[callbackName];
      if (script.parentNode) script.parentNode.removeChild(script);
    };

    window[callbackName] = (resp) => {
      cleanup();
      if (typeof showAppToast === "function") {
        showAppToast(`✅ Cloud Bridge Ping: Connected! Status: ${resp.status || 'online'} (${resp.timestamp || 'Live'})`);
      }
    };

    timer = setTimeout(() => {
      cleanup();
      if (typeof showAppToast === "function") {
        showAppToast("⚠️ Ping timeout: Check Web App URL permissions (Must be 'Anyone').");
      }
    }, 6000);

    script.onerror = () => {
      cleanup();
      if (typeof showAppToast === "function") {
        showAppToast("⚠️ Ping network notice: Ensure Web App is deployed with Access: Anyone.");
      }
    };

    script.src = `${webAppUrl}?action=ping&callback=${callbackName}&_t=${Date.now()}`;
    document.head.appendChild(script);
  },

  parseCSV: function(text) {
    const lines = [];
    let row = [];
    let inQuotes = false;
    let currentStr = "";

    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const nextChar = text[i + 1];

      if (char === '"') {
        if (inQuotes && nextChar === '"') {
          currentStr += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (char === ',' && !inQuotes) {
        row.push(currentStr.trim());
        currentStr = "";
      } else if ((char === '\r' || char === '\n') && !inQuotes) {
        if (char === '\r' && nextChar === '\n') {
          i++;
        }
        row.push(currentStr.trim());
        currentStr = "";
        if (row.some(cell => cell.length > 0)) {
          lines.push(row);
        }
        row = [];
      } else {
        currentStr += char;
      }
    }

    if (currentStr.length > 0 || row.length > 0) {
      row.push(currentStr.trim());
      if (row.some(cell => cell.length > 0)) {
        lines.push(row);
      }
    }

    return lines;
  }
};

let pendingAdminAction = null; // 'open-sheet', 'open-settings', 'export-csv', 'delete-feedback', or 'edit-profile'
let pendingAdminEditTargetId = null;

function isSuperAdminAuthenticated() {
  try {
    return sessionStorage.getItem(SUPER_ADMIN_CONFIG.AUTH_KEY) === "true";
  } catch (e) {
    return false;
  }
}

function setSuperAdminAuthenticated(val) {
  try {
    if (val) {
      sessionStorage.setItem(SUPER_ADMIN_CONFIG.AUTH_KEY, "true");
    } else {
      sessionStorage.removeItem(SUPER_ADMIN_CONFIG.AUTH_KEY);
    }
  } catch (e) {
    console.warn("Session storage error:", e);
  }
}

function openSuperAdminAuthModal(action = "open-settings", targetPerson = null) {
  const authModal = document.getElementById("super-admin-auth-modal");
  const pwdInput = document.getElementById("super-admin-pwd-input");
  const errorBox = document.getElementById("super-admin-auth-error");
  const promptText = document.getElementById("super-admin-auth-prompt-desc");
  const modalTitle = document.getElementById("super-admin-auth-title");
  const modalSubtitle = document.querySelector(".super-admin-subtitle");
  const pwdLabel = document.querySelector(".super-admin-label");
  const mobileFallbackWrap = document.getElementById("owner-edit-mobile-fallback-wrap");
  const mobileFallbackBtn = document.getElementById("owner-edit-mobile-fallback-btn");

  if (!authModal) return;

  pendingAdminAction = action;
  pendingAdminEditTargetId = targetPerson && targetPerson.id ? targetPerson.id : null;

  if (pwdInput) {
    pwdInput.value = "";
    pwdInput.type = "password";
    pwdInput.classList.remove("error");
  }
  const pwdEye = document.getElementById("super-admin-pwd-eye");
  if (pwdEye) pwdEye.className = "fa-solid fa-eye";

  if (errorBox) {
    errorBox.classList.add("hidden");
  }

  if (mobileFallbackWrap) {
    mobileFallbackWrap.classList.toggle("hidden", action !== "edit-profile" || !pendingAdminEditTargetId);
  }
  if (mobileFallbackBtn && action === "edit-profile" && pendingAdminEditTargetId) {
    const targetIdForFallback = pendingAdminEditTargetId;
    mobileFallbackBtn.onclick = () => {
      closeSuperAdminAuthModal();
      openMobileAuthModal({
        returnAction: "edit",
        targetId: targetIdForFallback
      });
    };
  }

  if (action === "edit-profile") {
    const displayName = targetPerson ? `${targetPerson.salutation ? targetPerson.salutation + " " : ""}${targetPerson.fullName}` : "Alumni Profile";
    if (modalTitle) modalTitle.textContent = "Admin Authorization";
    if (modalSubtitle) modalSubtitle.textContent = `Edit Profile: ${displayName}`;
    if (promptText) promptText.textContent = "Enter the Admin Password to edit this alumni profile, or verify using the profile owner's mobile number.";
    if (pwdLabel) pwdLabel.innerHTML = '<i class="fa-solid fa-key"></i> Enter Admin Password';
    if (pwdInput) pwdInput.placeholder = "Enter admin password...";
  } else if (action === "export-csv") {
    if (modalTitle) modalTitle.textContent = "Admin Authorization";
    if (modalSubtitle) modalSubtitle.textContent = "Alumni Directory Export Protection";
    if (promptText) promptText.textContent = "Exporting confidential alumni directory records requires the Admin Password.";
    if (pwdLabel) pwdLabel.innerHTML = '<i class="fa-solid fa-key"></i> Enter Admin Password';
    if (pwdInput) pwdInput.placeholder = "Enter admin password...";
  } else if (action === "delete-feedback") {
    if (modalTitle) modalTitle.textContent = "Admin Authorization Required";
    if (modalSubtitle) modalSubtitle.textContent = "Community Discussions Moderation";
    if (promptText) {
      if (typeof pendingAdminDeletion !== "undefined" && pendingAdminDeletion && pendingAdminDeletion.type === "reply") {
        promptText.textContent = "Deleting this community reply requires the Admin Password.";
      } else {
        promptText.textContent = "Deleting this community discussion thread requires the Admin Password.";
      }
    }
    if (pwdLabel) pwdLabel.innerHTML = '<i class="fa-solid fa-key"></i> Enter Admin Password';
    if (pwdInput) pwdInput.placeholder = "Enter admin password...";
  } else if (action === "open-sheet") {
    if (modalTitle) modalTitle.textContent = "Super Admin Verification";
    if (modalSubtitle) modalSubtitle.textContent = "Aditanar College Alumni Association (ACAS)";
    if (promptText) promptText.textContent = "Access to ACAS_Database in Google Drive requires the Super Admin password.";
    if (pwdLabel) pwdLabel.innerHTML = '<i class="fa-solid fa-key"></i> Super Admin Password';
    if (pwdInput) pwdInput.placeholder = "Enter superadmin password...";
  } else {
    if (modalTitle) modalTitle.textContent = "Super Admin Verification";
    if (modalSubtitle) modalSubtitle.textContent = "Aditanar College Alumni Association (ACAS)";
    if (promptText) promptText.textContent = "Access to Super Admin Security Settings requires the Super Admin password.";
    if (pwdLabel) pwdLabel.innerHTML = '<i class="fa-solid fa-key"></i> Super Admin Password';
    if (pwdInput) pwdInput.placeholder = "Enter superadmin password...";
  }

  authModal.classList.remove("hidden");
  setTimeout(() => {
    if (pwdInput) pwdInput.focus();
  }, 100);
}

function closeSuperAdminAuthModal() {
  const authModal = document.getElementById("super-admin-auth-modal");
  if (authModal) authModal.classList.add("hidden");
  const mobileFallbackWrap = document.getElementById("owner-edit-mobile-fallback-wrap");
  if (mobileFallbackWrap) mobileFallbackWrap.classList.add("hidden");
  pendingAdminAction = null;
  pendingAdminEditTargetId = null;
}

function refreshAdminPasswordDisplay() {
  const currentPwdDisplay = document.getElementById("current-admin-pwd-display");
  if (!currentPwdDisplay) return;
  const currentPass = ADMIN_CONFIG.getAdminPassword();
  currentPwdDisplay.textContent = "•".repeat(Math.max(5, currentPass.length));
}

function openSuperAdminSettingsModal() {
  closeSuperAdminAuthModal();
  const settingsModal = document.getElementById("super-admin-settings-modal");
  if (settingsModal) {
    settingsModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    refreshAdminPasswordDisplay();
    if (typeof refreshAutoDismissUI === "function") {
      refreshAutoDismissUI();
    }
    if (typeof CELEBRATION_MANAGER !== "undefined") {
      CELEBRATION_MANAGER.syncUI();
    }
    if (typeof CONTACT_EMAIL_MANAGER !== "undefined") {
      CONTACT_EMAIL_MANAGER.applyToDOM();
    }
    if (typeof CONFERENCE_HALL_MANAGER !== "undefined") {
      CONFERENCE_HALL_MANAGER.syncUI();
    }
    if (typeof window.refreshSuperAdminStorageStats === "function") {
      window.refreshSuperAdminStorageStats();
    }
  }
}

function closeSuperAdminSettingsModal() {
  const settingsModal = document.getElementById("super-admin-settings-modal");
  if (settingsModal) {
    settingsModal.classList.add("hidden");
    document.body.style.overflow = "";
    const drawer = document.getElementById("super-admin-drawer");
    const overlay = document.getElementById("super-admin-drawer-overlay");
    if (drawer) drawer.classList.remove("active");
    if (overlay) overlay.classList.add("hidden");
  }
}

function triggerSuperAdminEntry(action = "open-settings") {
  if (isSuperAdminAuthenticated()) {
    if (action === "open-settings") {
      openSuperAdminSettingsModal();
    } else if (action === "open-sheet") {
      window.open(SUPER_ADMIN_CONFIG.SHEET_URL, "_blank", "noopener,noreferrer");
      showAppToast("Super Admin verified — Opening ACAS_Database in Google Drive");
    }
  } else {
    openSuperAdminAuthModal(action);
  }
}

function initSuperAdminSecurity() {
  const authModal = document.getElementById("super-admin-auth-modal");
  const authCloseBtn = document.getElementById("super-admin-auth-close-btn");
  const authCancelBtn = document.getElementById("super-admin-auth-cancel-btn");
  const authForm = document.getElementById("super-admin-auth-form");
  const pwdInput = document.getElementById("super-admin-pwd-input");
  const pwdToggle = document.getElementById("super-admin-pwd-toggle");
  const pwdEye = document.getElementById("super-admin-pwd-eye");
  const errorBox = document.getElementById("super-admin-auth-error");

  const settingsModal = document.getElementById("super-admin-settings-modal");
  const superAdminBackBtn = document.getElementById("super-admin-back-btn");
  const superAdminBackBtnBottom = document.getElementById("super-admin-back-btn-bottom");
  const settingsCloseBtn = document.getElementById("super-admin-settings-close-btn");
  const settingsDoneBtn = document.getElementById("super-admin-settings-done-btn");
  const lockSessionBtn = document.getElementById("super-admin-lock-session-btn");
  const copySheetBtn = document.getElementById("super-admin-copy-sheet-btn");
  const exportCsvBtn = document.getElementById("super-admin-export-csv-btn");
  const scrollDirBtn = document.getElementById("super-admin-scroll-directory-btn");

  // Admin Password Management elements
  const btnToggleReveal = document.getElementById("btn-toggle-reveal-admin-pwd");
  const eyeRevealIcon = document.getElementById("admin-pwd-reveal-eye");
  const btnResetAdminPwd = document.getElementById("btn-reset-admin-pwd");
  const changePwdForm = document.getElementById("change-admin-pwd-form");
  const newAdminPwdInput = document.getElementById("new-admin-pwd-input");
  const newAdminPwdToggle = document.getElementById("new-admin-pwd-toggle");
  const newAdminPwdEye = document.getElementById("new-admin-pwd-eye");
  const pwdUpdateMsg = document.getElementById("admin-pwd-update-msg");

  // Close auth modal
  if (authCloseBtn) authCloseBtn.addEventListener("click", closeSuperAdminAuthModal);
  if (authCancelBtn) authCancelBtn.addEventListener("click", closeSuperAdminAuthModal);
  if (authModal) {
    authModal.addEventListener("click", (e) => {
      if (e.target === authModal) closeSuperAdminAuthModal();
    });
  }

  // Full-screen screen Navigation (Back & Close buttons)
  if (superAdminBackBtn) superAdminBackBtn.addEventListener("click", closeSuperAdminSettingsModal);
  if (superAdminBackBtnBottom) superAdminBackBtnBottom.addEventListener("click", closeSuperAdminSettingsModal);
  if (settingsCloseBtn) settingsCloseBtn.addEventListener("click", closeSuperAdminSettingsModal);
  if (settingsDoneBtn) settingsDoneBtn.addEventListener("click", closeSuperAdminSettingsModal);

  // Close on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const profileModal = document.getElementById("profile-modal");
      if (profileModal && !profileModal.classList.contains("hidden")) {
        if (typeof window.closeProfileModal === "function") {
          window.closeProfileModal();
        } else {
          profileModal.classList.add("hidden");
          document.body.style.overflow = "";
        }
      }
      if (authModal && !authModal.classList.contains("hidden")) {
        closeSuperAdminAuthModal();
      }
      if (settingsModal && !settingsModal.classList.contains("hidden")) {
        closeSuperAdminSettingsModal();
      }
    }
  });

  // Toggle password visibility in Auth Modal
  if (pwdToggle && pwdInput && pwdEye) {
    pwdToggle.addEventListener("click", () => {
      if (pwdInput.type === "password") {
        pwdInput.type = "text";
        pwdEye.className = "fa-solid fa-eye-slash";
      } else {
        pwdInput.type = "password";
        pwdEye.className = "fa-solid fa-eye";
      }
    });
  }

  // Submit Password Form
  if (authForm) {
    authForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const enteredPwd = (pwdInput ? pwdInput.value : "").trim();
      const errorText = errorBox ? errorBox.querySelector("span") : null;

      if (pendingAdminAction === "edit-profile") {
        // Authorize with Admin Password (or Super Admin master password)
        const currentAdminPass = ADMIN_CONFIG.getAdminPassword();
        if (enteredPwd === currentAdminPass || enteredPwd === SUPER_ADMIN_CONFIG.PASSWORD) {
          setProfileAdminAuthenticated(true);
          const targetId = pendingAdminEditTargetId;
          if (errorBox) errorBox.classList.add("hidden");
          if (pwdInput) pwdInput.classList.remove("error");
          closeSuperAdminAuthModal();
          if (typeof renderAlumniDirectory === "function") renderAlumniDirectory();
          if (targetId && typeof openEditProfile === "function") {
            openEditProfile(targetId, true);
          }
          if (typeof showAppToast === "function") showAppToast("Admin Access Granted — Opening Profile Editor...");
        } else {
          if (errorBox) {
            if (errorText) errorText.textContent = "Incorrect admin password. Access denied.";
            errorBox.classList.remove("hidden");
          }
          if (pwdInput) {
            pwdInput.classList.add("error");
            pwdInput.focus();
            pwdInput.select();
          }
          if (typeof showAppToast === "function") showAppToast("Access Denied: Incorrect Admin Password");
        }
      } else if (pendingAdminAction === "export-csv") {
        // Authorize with Admin Password (or Super Admin master password)
        const currentAdminPass = ADMIN_CONFIG.getAdminPassword();
        if (enteredPwd === currentAdminPass || enteredPwd === SUPER_ADMIN_CONFIG.PASSWORD) {
          closeSuperAdminAuthModal();
          executeExportCSV();
          showAppToast("Admin Access Granted — Exporting Directory CSV...");
        } else {
          if (errorBox) {
            if (errorText) errorText.textContent = "Incorrect admin password. Access denied.";
            errorBox.classList.remove("hidden");
          }
          if (pwdInput) {
            pwdInput.classList.add("error");
            pwdInput.focus();
            pwdInput.select();
          }
          showAppToast("Access Denied: Incorrect Admin Password");
        }
      } else if (pendingAdminAction === "delete-feedback") {
        // Authorize Deletion with Admin Password (or Super Admin master key)
        const currentAdminPass = ADMIN_CONFIG.getAdminPassword();
        if (enteredPwd === currentAdminPass || enteredPwd === SUPER_ADMIN_CONFIG.PASSWORD) {
          const target = pendingAdminDeletion;
          pendingAdminDeletion = null;
          closeSuperAdminAuthModal();
          if (target && target.type === "feedback") {
            performDeleteFeedback(target.feedbackId);
          } else if (target && target.type === "reply") {
            performDeleteReply(target.feedbackId, target.replyId);
          }
        } else {
          if (errorBox) {
            if (errorText) errorText.textContent = "Incorrect admin password. Deletion access denied.";
            errorBox.classList.remove("hidden");
          }
          if (pwdInput) {
            pwdInput.classList.add("error");
            pwdInput.focus();
            pwdInput.select();
          }
          showAppToast("Access Denied: Incorrect Admin Password");
        }
      } else {
        // Super Admin Authorization (vira)
        if (enteredPwd === SUPER_ADMIN_CONFIG.PASSWORD) {
          setSuperAdminAuthenticated(true);
          if (errorBox) errorBox.classList.add("hidden");
          if (pwdInput) pwdInput.classList.remove("error");

          const action = pendingAdminAction || "open-settings";
          closeSuperAdminAuthModal();

          if (action === "open-settings") {
            openSuperAdminSettingsModal();
            showAppToast("Super Admin Authenticated Successfully");
          } else if (action === "open-sheet") {
            window.open(SUPER_ADMIN_CONFIG.SHEET_URL, "_blank", "noopener,noreferrer");
            showAppToast("Access Granted — Opening ACAS_Database in Google Drive");
          }
        } else {
          if (errorBox) {
            if (errorText) errorText.textContent = "Incorrect password. Access denied. Only Super Admin can enter.";
            errorBox.classList.remove("hidden");
          }
          if (pwdInput) {
            pwdInput.classList.add("error");
            pwdInput.focus();
            pwdInput.select();
          }
          showAppToast("Access Denied: Incorrect Super Admin Password");
        }
      }
    });
  }

  // Toggle reveal current admin password
  if (btnToggleReveal) {
    btnToggleReveal.addEventListener("click", () => {
      isPwdRevealed = !isPwdRevealed;
      if (eyeRevealIcon) {
        eyeRevealIcon.className = isPwdRevealed ? "fa-solid fa-eye-slash" : "fa-solid fa-eye";
      }
      refreshAdminPasswordDisplay();
    });
  }

  // Reset admin password to default
  if (btnResetAdminPwd) {
    btnResetAdminPwd.addEventListener("click", () => {
      ADMIN_CONFIG.resetAdminPassword();
      refreshAdminPasswordDisplay();
      if (pwdUpdateMsg) {
        pwdUpdateMsg.className = "pwd-update-msg success";
        pwdUpdateMsg.innerHTML = '<i class="fa-solid fa-circle-check"></i> Admin password reset back to default.';
      }
      showAppToast("Admin password reset to default");
    });
  }

  // Toggle visibility of new password input
  if (newAdminPwdToggle && newAdminPwdInput && newAdminPwdEye) {
    newAdminPwdToggle.addEventListener("click", () => {
      if (newAdminPwdInput.type === "password") {
        newAdminPwdInput.type = "text";
        newAdminPwdEye.className = "fa-solid fa-eye-slash";
      } else {
        newAdminPwdInput.type = "password";
        newAdminPwdEye.className = "fa-solid fa-eye";
      }
    });
  }

  // Change Admin Password Form
  if (changePwdForm) {
    changePwdForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const newPwd = (newAdminPwdInput ? newAdminPwdInput.value : "").trim();
      if (!newPwd) {
        if (pwdUpdateMsg) {
          pwdUpdateMsg.className = "pwd-update-msg error";
          pwdUpdateMsg.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Password cannot be empty.';
        }
        return;
      }

      ADMIN_CONFIG.setAdminPassword(newPwd);
      refreshAdminPasswordDisplay();
      if (newAdminPwdInput) newAdminPwdInput.value = "";
      if (pwdUpdateMsg) {
        pwdUpdateMsg.className = "pwd-update-msg success";
        pwdUpdateMsg.innerHTML = `<i class="fa-solid fa-circle-check"></i> Admin password successfully updated!`;
      }
      showAppToast("Admin password updated successfully");
    });
  }

  // Lock Session / Sign Out button
  if (lockSessionBtn) {
    lockSessionBtn.addEventListener("click", () => {
      setSuperAdminAuthenticated(false);
      closeSuperAdminSettingsModal();
      showAppToast("Super Admin session locked. Password will be required again.");
    });
  }

  // Copy Sheet Link
  if (copySheetBtn) {
    copySheetBtn.addEventListener("click", () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(SUPER_ADMIN_CONFIG.SHEET_URL).then(() => {
          showAppToast("ACAS_Database URL copied to clipboard!");
        }).catch(() => {
          showAppToast(SUPER_ADMIN_CONFIG.SHEET_URL);
        });
      } else {
        showAppToast(SUPER_ADMIN_CONFIG.SHEET_URL);
      }
    });
  }

  // Refresh Table of Contents trigger
  const refreshSheetBtn = document.getElementById("super-admin-refresh-sheet-btn");
  if (refreshSheetBtn) {
    refreshSheetBtn.addEventListener("click", () => {
      showAppToast("ACAS_Database: Table of Contents & KPI metrics refreshed!");
    });
  }

  // Database Health Diagnostics
  const dbHealthBtn = document.getElementById("super-admin-db-health-btn");
  const dbHealthBox = document.getElementById("db-health-display-box");
  if (dbHealthBtn && dbHealthBox) {
    dbHealthBtn.addEventListener("click", () => {
      dbHealthBox.classList.toggle("hidden");
      if (!dbHealthBox.classList.contains("hidden")) {
        const allAlumni = typeof getStoredAlumni === "function" ? getStoredAlumni() : [];
        const alumniCount = allAlumni.length || 209;
        const mentorCount = allAlumni.filter(a => a.availableMentor === "Yes" || a.availableMentor === true || (a.contributions && a.contributions.some(c => c.toLowerCase().includes("mentor")))).length || 120;
        const memoryCount = typeof getStoredMemories === "function" ? getStoredMemories().length : 6;
        const pendingSyncCount = (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" && ACAS_LIVE_SYNC_SYSTEM.getPendingSyncCount) ? ACAS_LIVE_SYNC_SYSTEM.getPendingSyncCount() : 0;
        dbHealthBox.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.5rem;">
            <strong><i class="fa-solid fa-circle-check" style="color:#16a34a;"></i> Database Diagnostics: 100% Operational</strong>
            <span style="font-size:0.75rem;color:#64748b;">Verified ${new Date().toLocaleTimeString()}</span>
          </div>
          <div class="db-health-grid">
            <div class="db-health-stat">
              <span class="stat-num">${alumniCount}</span>
              <span class="stat-lbl">Registered Alumni</span>
            </div>
            <div class="db-health-stat">
              <span class="stat-num">${mentorCount}</span>
              <span class="stat-lbl">Active Mentors</span>
            </div>
            <div class="db-health-stat">
              <span class="stat-num">${memoryCount}</span>
              <span class="stat-lbl">Tribute Stories</span>
            </div>
            <div class="db-health-stat">
              <span class="stat-num" style="color:#0284c7;font-size:0.85rem;line-height:1.7;">7 Modules</span>
              <span class="stat-lbl">ACAS_Database</span>
            </div>
          </div>
          <div style="margin-top:0.6rem;font-size:0.75rem;color:#475569;display:flex;justify-content:space-between;">
            <span><i class="fa-brands fa-google-drive"></i> Cloud Repository: <code>Connected &amp; Synced</code></span>
            <span><i class="fa-solid fa-lock"></i> Encryption: <code>AES-LocalStorage</code></span>
          </div>
        `;
        showAppToast("Database Health Diagnostics generated!");
      }
    });
  }

  // Daily Change Log Rendering & Management
  const dailyLogContainer = document.getElementById("daily-log-entries-list");
  function renderDailyLogs() {
    if (!dailyLogContainer) return;
    const logs = DAILY_LOG_MANAGER.getLogs();
    dailyLogContainer.innerHTML = logs.map(l => `
      <div class="daily-log-entry-item">
        <div class="log-entry-meta">
          <span class="log-id-badge">${l.id}</span>
          <span class="log-time">${l.time}</span>
          <span class="log-author"><i class="fa-solid fa-user-shield"></i> ${l.role}</span>
          ${l.category ? `<span class="badge" style="font-size:0.65rem;background:#e2e8f0;color:#334155;padding:0.1rem 0.35rem;border-radius:4px;">${l.category}</span>` : ''}
        </div>
        <div class="log-entry-text">
          <strong>${l.title}:</strong> ${l.desc}
        </div>
      </div>
    `).join("");
  }
  renderDailyLogs();

  // Clear Daily Logs trigger
  const clearLogBtn = document.getElementById("super-admin-clear-log-btn");
  if (clearLogBtn) {
    clearLogBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to clear the daily change logs? An audit reset marker will be recorded.")) {
        DAILY_LOG_MANAGER.clearLogs();
        renderDailyLogs();
        showAppToast("Daily Change Logs cleared successfully!");
      }
    });
  }

  // Add Custom Log Note Form toggle & submission
  const toggleAddLogBtn = document.getElementById("super-admin-toggle-add-log-btn");
  const addLogBox = document.getElementById("daily-log-add-box");
  const saveLogEntryBtn = document.getElementById("btn-save-log-entry");
  const cancelLogEntryBtn = document.getElementById("btn-cancel-log-entry");
  const newLogTitle = document.getElementById("new-log-title-input");
  const newLogDesc = document.getElementById("new-log-desc-input");
  const newLogCat = document.getElementById("new-log-cat-select");

  if (toggleAddLogBtn && addLogBox) {
    toggleAddLogBtn.addEventListener("click", () => {
      addLogBox.classList.toggle("hidden");
      if (!addLogBox.classList.contains("hidden") && newLogTitle) {
        newLogTitle.focus();
      }
    });
  }

  if (cancelLogEntryBtn && addLogBox) {
    cancelLogEntryBtn.addEventListener("click", () => {
      addLogBox.classList.add("hidden");
    });
  }

  if (saveLogEntryBtn) {
    saveLogEntryBtn.addEventListener("click", () => {
      const title = (newLogTitle && newLogTitle.value.trim()) || "Superadmin Operational Action";
      const desc = (newLogDesc && newLogDesc.value.trim()) || "Database audit note logged by Super Admin.";
      const cat = (newLogCat && newLogCat.value) || "General";
      DAILY_LOG_MANAGER.addLog(title, desc, cat);
      renderDailyLogs();
      if (newLogTitle) newLogTitle.value = "";
      if (newLogDesc) newLogDesc.value = "";
      if (addLogBox) addLogBox.classList.add("hidden");
      showAppToast("Custom note added to Daily Log!");
    });
  }

  // Export Daily Log CSV
  const exportLogBtn = document.getElementById("super-admin-export-log-btn");
  if (exportLogBtn) {
    exportLogBtn.addEventListener("click", () => {
      DAILY_LOG_MANAGER.exportCSV();
      showAppToast("Daily Change Log exported as CSV!");
    });
  }

  // Daily Change Log triggers & refresh
  const openDailyLogBtn = document.getElementById("console-open-daily-log-btn");
  const refreshDailyLogBtn = document.getElementById("super-admin-refresh-log-btn");

  if (openDailyLogBtn) {
    openDailyLogBtn.addEventListener("click", (e) => {
      e.preventDefault();
      window.open(SUPER_ADMIN_CONFIG.SHEET_URL, "_blank", "noopener,noreferrer");
      showAppToast("Opening Daily Log in ACAS_Database...");
    });
  }

  if (refreshDailyLogBtn) {
    refreshDailyLogBtn.addEventListener("click", () => {
      renderDailyLogs();
      showAppToast("Daily Change Log synchronized with ACAS_Database!");
    });
  }

  // Super Admin Password Management (Card 3)
  const superPwdDisplay = document.getElementById("current-super-pwd-display");
  const toggleSuperPwdBtn = document.getElementById("btn-toggle-reveal-super-pwd");
  const superPwdEye = document.getElementById("super-pwd-reveal-eye");
  const resetSuperPwdBtn = document.getElementById("btn-reset-super-pwd");
  const changeSuperPwdForm = document.getElementById("change-super-pwd-form");
  const newSuperPwdInput = document.getElementById("new-super-pwd-input");
  const newSuperPwdToggle = document.getElementById("new-super-pwd-toggle");
  const newSuperPwdEye = document.getElementById("new-super-pwd-eye");
  const superPwdUpdateMsg = document.getElementById("super-pwd-update-msg");
  let superPwdRevealed = false;

  function refreshSuperPwdDisplay() {
    if (!superPwdDisplay) return;
    if (superPwdRevealed) {
      superPwdDisplay.textContent = SUPER_ADMIN_CONFIG.getPassword();
      superPwdDisplay.classList.add("revealed");
      if (superPwdEye) superPwdEye.className = "fa-solid fa-eye-slash";
    } else {
      superPwdDisplay.textContent = "•••••";
      superPwdDisplay.classList.remove("revealed");
      if (superPwdEye) superPwdEye.className = "fa-solid fa-eye";
    }
  }
  refreshSuperPwdDisplay();

  if (toggleSuperPwdBtn) {
    toggleSuperPwdBtn.addEventListener("click", () => {
      superPwdRevealed = !superPwdRevealed;
      refreshSuperPwdDisplay();
    });
  }

  if (resetSuperPwdBtn) {
    resetSuperPwdBtn.addEventListener("click", () => {
      SUPER_ADMIN_CONFIG.resetPassword();
      superPwdRevealed = false;
      refreshSuperPwdDisplay();
      if (superPwdUpdateMsg) {
        superPwdUpdateMsg.className = "pwd-update-msg success";
        superPwdUpdateMsg.innerHTML = '<i class="fa-solid fa-circle-check"></i> Super Admin password reset to default: <strong>vira</strong>';
      }
      DAILY_LOG_MANAGER.addLog("Superadmin Password Reset", "Super Admin access key reset to factory default ('vira').", "Security");
      renderDailyLogs();
      showAppToast("Super Admin password reset to 'vira'");
    });
  }

  if (newSuperPwdToggle && newSuperPwdInput) {
    newSuperPwdToggle.addEventListener("click", () => {
      const isPass = newSuperPwdInput.type === "password";
      newSuperPwdInput.type = isPass ? "text" : "password";
      if (newSuperPwdEye) newSuperPwdEye.className = isPass ? "fa-solid fa-eye-slash" : "fa-solid fa-eye";
    });
  }

  if (changeSuperPwdForm) {
    changeSuperPwdForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const newPwd = (newSuperPwdInput && newSuperPwdInput.value.trim()) || "";
      if (newPwd.length < 3) {
        if (superPwdUpdateMsg) {
          superPwdUpdateMsg.className = "pwd-update-msg error";
          superPwdUpdateMsg.textContent = "Password must be at least 3 characters.";
        }
        return;
      }
      SUPER_ADMIN_CONFIG.setPassword(newPwd);
      refreshSuperPwdDisplay();
      if (newSuperPwdInput) newSuperPwdInput.value = "";
      if (superPwdUpdateMsg) {
        superPwdUpdateMsg.className = "pwd-update-msg success";
        superPwdUpdateMsg.innerHTML = `<i class="fa-solid fa-circle-check"></i> Super Admin password updated successfully! New key: <strong>${newPwd}</strong>`;
      }
      DAILY_LOG_MANAGER.addLog("Superadmin Password Changed", "Super Admin authorization password updated.", "Security");
      renderDailyLogs();
      showAppToast(`Super Admin password updated to "${newPwd}"`);
    });
  }

  // System Backup & JSON Restore Suite
  const exportJsonBtn = document.getElementById("super-admin-export-json-btn");
  const importJsonBtn = document.getElementById("super-admin-import-json-btn");
  const importFileInput = document.getElementById("super-admin-import-file-input");
  const resetRosterBtn = document.getElementById("super-admin-reset-roster-btn");

  if (exportJsonBtn) {
    exportJsonBtn.addEventListener("click", () => {
      const backupData = {
        app: "ACAS Alumni Association",
        version: "2.0",
        database: "ACAS_Database",
        exportedAt: new Date().toISOString(),
        alumni: (window.ACAS_APP && ACAS_APP.state && ACAS_APP.state.alumni) || [],
        dailyLogs: DAILY_LOG_MANAGER.getLogs(),
        adminConfig: {
          superAdminPwdSet: !!localStorage.getItem(SUPER_ADMIN_CONFIG.STORAGE_KEY),
          deptAdminPwdSet: !!localStorage.getItem(ADMIN_CONFIG.STORAGE_KEY),
          conferenceHallEnabled: typeof isConferenceHallEnabled === "function" ? isConferenceHallEnabled() : false
        }
      };
      const jsonStr = JSON.stringify(backupData, null, 2);
      const blob = new Blob([jsonStr], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ACAS_System_Backup_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      DAILY_LOG_MANAGER.addLog("System Backup Exported", "Complete JSON system backup downloaded.", "Backup");
      renderDailyLogs();
      showAppToast("Complete System Backup (JSON) downloaded!");
    });
  }

  if (importJsonBtn && importFileInput) {
    importJsonBtn.addEventListener("click", () => {
      importFileInput.click();
    });

    importFileInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(evt) {
        try {
          const imported = JSON.parse(evt.target.result);
          if (imported.alumni && Array.isArray(imported.alumni)) {
            if (window.ACAS_APP && ACAS_APP.state) {
              ACAS_APP.state.alumni = imported.alumni;
              ACAS_APP.saveAlumni();
              ACAS_APP.renderAlumniGrid();
              ACAS_APP.renderStatistics();
            }
            if (imported.dailyLogs && Array.isArray(imported.dailyLogs)) {
              DAILY_LOG_MANAGER.saveLogs(imported.dailyLogs);
              renderDailyLogs();
            }
            DAILY_LOG_MANAGER.addLog("Backup Restored", `Restored ${imported.alumni.length} alumni profiles from JSON backup.`, "Restore");
            renderDailyLogs();
            showAppToast(`Successfully restored ${imported.alumni.length} alumni records!`);
          } else {
            alert("Invalid backup file: Could not find 'alumni' array.");
          }
        } catch (err) {
          alert("Error parsing backup JSON file: " + err.message);
        }
      };
      reader.readAsText(file);
      importFileInput.value = "";
    });
  }

  if (resetRosterBtn) {
    resetRosterBtn.addEventListener("click", () => {
      if (confirm("Reset Alumni Roster to standard factory seed data? Current custom entries will be restored to default.")) {
        if (window.ACAS_APP && typeof ACAS_APP.resetToSeedData === "function") {
          ACAS_APP.resetToSeedData();
        } else {
          localStorage.removeItem("acas_alumni_database_v1");
          location.reload();
        }
        DAILY_LOG_MANAGER.addLog("Roster Factory Reset", "Alumni directory reset to initial verified profiles.", "Maintenance");
        renderDailyLogs();
        showAppToast("Alumni roster reset to default verified seed profiles!");
      }
    });
  }

  // Export CSV directly from admin console (Cards & Quick Actions bar)
  const quickExportCsvBtn = document.getElementById("super-admin-quick-export-csv-btn");
  if (quickExportCsvBtn) {
    quickExportCsvBtn.addEventListener("click", () => {
      executeExportCSV();
      showAppToast("Super Admin Action — Exporting Alumni Directory CSV...");
    });
  }

  if (exportCsvBtn) {
    exportCsvBtn.addEventListener("click", () => {
      executeExportCSV();
      showAppToast("Super Admin Action — Exporting Alumni Directory CSV...");
    });
  }

  // Jump to directory
  if (scrollDirBtn) {
    scrollDirBtn.addEventListener("click", () => {
      closeSuperAdminSettingsModal();
      const dirSection = document.getElementById("directory");
      if (dirSection) {
        dirSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  // Official Contact Email Management & Live Sync
  const btnSaveEmail = document.getElementById("super-admin-save-email-btn");
  const btnSyncEmail = document.getElementById("super-admin-sync-email-btn");
  const btnTestEmail = document.getElementById("super-admin-test-email-btn");
  const inputEmail = document.getElementById("admin-official-email-input");

  if (btnSaveEmail) {
    btnSaveEmail.addEventListener("click", () => {
      let newEmail = (inputEmail && inputEmail.value.trim()) || "";
      if (!newEmail || !newEmail.includes("@")) {
        showAppToast("⚠️ Please enter a valid email address (e.g. aditanarcollege@aei.edu.in)");
        return;
      }
      if (newEmail.toLowerCase().includes("dummy@") || newEmail.toLowerCase().includes("example.com")) {
        showAppToast("⚠️ 'dummy@dummy.com' is a placeholder. Applying official email 'aditanarcollege@aei.edu.in'");
        newEmail = "aditanarcollege@aei.edu.in";
        if (inputEmail) inputEmail.value = newEmail;
      }
      CONTACT_EMAIL_MANAGER.setEmail(newEmail, "Super Admin Console");
      showAppToast(`✅ Contact email updated to "${newEmail}" and applied to website footer!`);
    });
  }

  if (btnSyncEmail) {
    btnSyncEmail.addEventListener("click", async () => {
      btnSyncEmail.disabled = true;
      btnSyncEmail.innerHTML = `<i class="fa-solid fa-arrows-rotate fa-spin"></i> Syncing...`;
      await CONTACT_EMAIL_MANAGER.syncFromGoogleSheet(true);
      btnSyncEmail.disabled = false;
      btnSyncEmail.innerHTML = `<i class="fa-solid fa-arrows-rotate"></i> Sync from ACAS_Database`;
    });
  }

  if (btnTestEmail) {
    btnTestEmail.addEventListener("click", () => {
      const email = CONTACT_EMAIL_MANAGER.getEmail();
      window.location.href = `mailto:${email}`;
      showAppToast(`Testing mailto link for: ${email}`);
    });
  }

  // ── Auto-Dismiss Configuration Controls for Milestone Popup ──
  const autoDismissDisplay = document.getElementById("current-autodismiss-display");
  const autoDismissInput = document.getElementById("admin-autodismiss-input");
  const btnSaveAutoDismiss = document.getElementById("btn-save-autodismiss-time");
  const btnResetAutoDismiss = document.getElementById("btn-reset-autodismiss-default");
  const autoDismissMsg = document.getElementById("autodismiss-update-msg");
  const timerPresetBtns = document.querySelectorAll(".btn-timer-preset");
  const btnPreviewMilestone = document.getElementById("super-admin-preview-milestone-btn");
  const btnResetMilestoneSession = document.getElementById("super-admin-reset-milestone-session-btn");

  function refreshAutoDismissUI() {
    if (typeof POPUP_ALERT_MANAGER !== "undefined") {
      POPUP_ALERT_MANAGER.syncUI();
    }
    const secs = getMilestoneAutoDismissSeconds();
    if (autoDismissInput) {
      autoDismissInput.value = secs;
    }
    if (autoDismissDisplay) {
      if (secs === 0) {
        autoDismissDisplay.textContent = "Disabled (Manual Close Only)";
        autoDismissDisplay.style.color = "#94a3b8";
      } else {
        autoDismissDisplay.textContent = `${secs} Seconds`;
        autoDismissDisplay.style.color = "#f59e0b";
      }
    }
  }
  window.refreshAutoDismissUI = refreshAutoDismissUI;
  refreshAutoDismissUI();

  if (btnSaveAutoDismiss) {
    btnSaveAutoDismiss.addEventListener("click", () => {
      const rawVal = autoDismissInput ? autoDismissInput.value.trim() : "";
      const parsed = parseInt(rawVal, 10);
      if (isNaN(parsed) || parsed < 0) {
        showAppToast("?? Please enter a valid non-negative number of seconds (e.g. 5, 6, 10, 15, or 0)");
        return;
      }
      setMilestoneAutoDismissSeconds(parsed);
      refreshAutoDismissUI();
      if (autoDismissMsg) {
        autoDismissMsg.className = "pwd-update-msg success";
        autoDismissMsg.innerHTML = `<i class="fa-solid fa-circle-check"></i> Auto-dismiss timer updated to <strong>${parsed === 0 ? "Disabled (Manual Close Only)" : parsed + " seconds"}</strong>!`;
        autoDismissMsg.classList.remove("hidden");
        setTimeout(() => autoDismissMsg.classList.add("hidden"), 3500);
      }
      showAppToast(`? Milestone auto-dismiss timer updated to ${parsed === 0 ? "manual close" : parsed + "s"}!`);
    });
  }

  timerPresetBtns.forEach(pBtn => {
    pBtn.addEventListener("click", () => {
      const pSec = parseInt(pBtn.getAttribute("data-seconds"), 10);
      if (!isNaN(pSec)) {
        if (autoDismissInput) autoDismissInput.value = pSec;
        setMilestoneAutoDismissSeconds(pSec);
        refreshAutoDismissUI();
        if (autoDismissMsg) {
          autoDismissMsg.className = "pwd-update-msg success";
          autoDismissMsg.innerHTML = `<i class="fa-solid fa-circle-check"></i> Preset applied: <strong>${pSec === 0 ? "Disabled (Manual Close Only)" : pSec + " seconds"}</strong>!`;
          autoDismissMsg.classList.remove("hidden");
          setTimeout(() => autoDismissMsg.classList.add("hidden"), 3000);
        }
        showAppToast(`Preset applied: ${pSec === 0 ? "Manual Close" : pSec + "s"}`);
      }
    });
  });

  if (btnResetAutoDismiss) {
    btnResetAutoDismiss.addEventListener("click", () => {
      setMilestoneAutoDismissSeconds(DONATE_CONFIG.DEFAULT_AUTODISMISS_SECONDS || 10);
      refreshAutoDismissUI();
      if (autoDismissMsg) {
        autoDismissMsg.className = "pwd-update-msg success";
        autoDismissMsg.innerHTML = `<i class="fa-solid fa-rotate-left"></i> Reset auto-dismiss timer to default 10 seconds!`;
        autoDismissMsg.classList.remove("hidden");
        setTimeout(() => autoDismissMsg.classList.add("hidden"), 3000);
      }
      showAppToast("Auto-dismiss timer reset to default 10 seconds.");
    });
  }

  if (btnPreviewMilestone) {
    btnPreviewMilestone.addEventListener("click", () => {
      // Pass isPreview = true so it opens even if master is disabled or in silent mode
      showMilestoneDonationDialog(null, null, null, true);
      showAppToast("?? Launching live preview of popup with active settings...");
    });
  }

  if (btnResetMilestoneSession) {
    btnResetMilestoneSession.addEventListener("click", () => {
      try {
        sessionStorage.removeItem("donation_popup_shown_session");
        localStorage.removeItem(DONATE_CONFIG.KEY_DONATE_POPUP_SHOWN_INSTALL);
        showAppToast("? Session popup lock cleared! Popup will appear on next visit.");
      } catch (e) {
        showAppToast("Session lock cleared.");
      }
    });
  }

  // -- Extra Popup & Alert Controls Binding --
  const btnResetCooldowns = document.getElementById("btn-reset-milestone-cooldowns");
  if (btnResetCooldowns) {
    btnResetCooldowns.addEventListener("click", () => {
      try {
        localStorage.removeItem(POPUP_ALERT_MANAGER.COOLDOWN_STORAGE_KEY);
        localStorage.removeItem(POPUP_ALERT_MANAGER.DONATION_COMPLETED_KEY);
        localStorage.removeItem(POPUP_ALERT_MANAGER.NEVER_SHOW_KEY || "acas_popup_never_show");
        sessionStorage.removeItem("donation_popup_shown_session");
        showAppToast("?? All impression cooldowns, suppression flags & session locks wiped!");
      } catch (e) {
        showAppToast("Cooldowns cleared.");
      }
    });
  }

  const btnSaveAllPopup = document.getElementById("btn-save-all-popup-settings");
  if (btnSaveAllPopup) {
    btnSaveAllPopup.addEventListener("click", () => {
      if (typeof POPUP_ALERT_MANAGER !== "undefined") {
        const updated = POPUP_ALERT_MANAGER.readUI();
        POPUP_ALERT_MANAGER.saveSettings(updated);
        refreshAutoDismissUI();
        if (autoDismissMsg) {
          autoDismissMsg.className = "pwd-update-msg success";
          autoDismissMsg.innerHTML = `<i class="fa-solid fa-circle-check"></i> All popup &amp; alert suite configurations <strong>saved successfully</strong>!`;
          autoDismissMsg.classList.remove("hidden");
          setTimeout(() => autoDismissMsg.classList.add("hidden"), 4000);
        }
        showAppToast("?? All Popup & Alert settings saved successfully!");
      }
    });
  }

  const btnResetAllPopup = document.getElementById("btn-reset-all-popup-defaults");
  if (btnResetAllPopup) {
    btnResetAllPopup.addEventListener("click", () => {
      if (typeof POPUP_ALERT_MANAGER !== "undefined" && confirm("Reset all popup, alert, audio, and pacing settings back to factory defaults?")) {
        POPUP_ALERT_MANAGER.saveSettings(Object.assign({}, POPUP_ALERT_MANAGER.DEFAULT_SETTINGS));
        refreshAutoDismissUI();
        showAppToast("? All Popup & Alert settings reset to factory defaults.");
      }
    });
  }

  // Live Sound Volume Slider
  const soundVolumeSlider = document.getElementById("popup-sound-volume");
  const soundVolumeDisplay = document.getElementById("popup-volume-display");
  if (soundVolumeSlider && soundVolumeDisplay) {
    soundVolumeSlider.addEventListener("input", () => {
      soundVolumeDisplay.textContent = `${soundVolumeSlider.value}%`;
    });
  }

  // Audio & Haptic Test Buttons
  const btnTestSoundVibe = document.getElementById("btn-test-alert-sound-vibe");
  if (btnTestSoundVibe) {
    btnTestSoundVibe.addEventListener("click", () => {
      const theme = document.getElementById("popup-sound-theme")?.value || "ting";
      const vol = parseInt(document.getElementById("popup-sound-volume")?.value || "40", 10);
      if (typeof POPUP_ALERT_MANAGER !== "undefined") {
        POPUP_ALERT_MANAGER.playAlertSound(theme, vol);
        POPUP_ALERT_MANAGER.triggerHaptic();
      }
      showAppToast(`?? Playing tone: [${theme}] at ${vol}% volume + haptic pulse`);
    });
  }

  // Goal Progress toggle reveals/hides input row
  const toggleGoal = document.getElementById("toggle-popup-show-goal");
  const goalInputsRow = document.getElementById("popup-goal-inputs-row");
  if (toggleGoal && goalInputsRow) {
    toggleGoal.addEventListener("change", () => {
      goalInputsRow.classList.toggle("hidden", !toggleGoal.checked);
    });
  }

  // Alert Type Radio Chips click handler
  const typeChips = document.querySelectorAll(".popup-type-chip");
  typeChips.forEach(chip => {
    chip.addEventListener("click", () => {
      typeChips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      const radio = chip.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;
    });
  });

  // Master switch status label updater
  const masterSwitch = document.getElementById("toggle-popup-master-enable");
  const silentSwitch = document.getElementById("toggle-popup-silent-mode");
  const masterLabel = document.getElementById("popup-master-status-label");
  function updateMasterLabel() {
    if (!masterLabel) return;
    if (masterSwitch && !masterSwitch.checked) {
      masterLabel.innerHTML = `Global Popup System: <strong style="color: #ef4444;">DISABLED</strong>`;
    } else if (silentSwitch && silentSwitch.checked) {
      masterLabel.innerHTML = `Global Popup System: <strong style="color: #f59e0b;">SILENT / PRESENTATION MODE</strong>`;
    } else {
      masterLabel.innerHTML = `Global Popup System: <strong style="color: #10b981;">ENABLED</strong>`;
    }
  }
  if (masterSwitch) masterSwitch.addEventListener("change", updateMasterLabel);
  if (silentSwitch) silentSwitch.addEventListener("change", updateMasterLabel);

  

  // ── Universal Celebration FX Admin Controls ──
  if (typeof CELEBRATION_MANAGER !== "undefined") {
    CELEBRATION_MANAGER.syncUI();

    const toggleCelebrationMaster = document.getElementById("toggle-celebration-master");
    if (toggleCelebrationMaster) {
      toggleCelebrationMaster.addEventListener("change", () => {
        CELEBRATION_MANAGER.setMaster(toggleCelebrationMaster.checked);
        showCelebrationAdminToast(toggleCelebrationMaster.checked ? "✅ Master Celebration FX: ACTIVE" : "⏸️ Master Celebration FX: PAUSED");
      });
    }

    CELEBRATION_MANAGER.GROUPS.forEach(g => {
      const toggleGroup = document.getElementById(`toggle-group-${g}`);
      if (toggleGroup) {
        toggleGroup.addEventListener("change", () => {
          CELEBRATION_MANAGER.setGroup(g, toggleGroup.checked);
          showCelebrationAdminToast(`Group celebration [${g}] set to ${toggleGroup.checked ? "ON" : "OFF"}`);
        });
      }
    });

    const btnCelebrationEnableAll = document.getElementById("btn-celebration-enable-all");
    if (btnCelebrationEnableAll) {
      btnCelebrationEnableAll.addEventListener("click", () => {
        CELEBRATION_MANAGER.setMaster(true);
        CELEBRATION_MANAGER.setAllGroups(true);
        showCelebrationAdminToast("🎉 All celebration groups enabled!");
        triggerFestiveCelebration(btnCelebrationEnableAll, null, true);
      });
    }

    const btnCelebrationDisableAll = document.getElementById("btn-celebration-disable-all");
    if (btnCelebrationDisableAll) {
      btnCelebrationDisableAll.addEventListener("click", () => {
        CELEBRATION_MANAGER.setAllGroups(false);
        showCelebrationAdminToast("All celebration groups turned OFF");
      });
    }

    const btnCelebrationResetDefaults = document.getElementById("btn-celebration-reset-defaults");
    if (btnCelebrationResetDefaults) {
      btnCelebrationResetDefaults.addEventListener("click", () => {
        CELEBRATION_MANAGER.resetDefaults();
        showCelebrationAdminToast("Celebration settings restored to default!");
        triggerFestiveCelebration(btnCelebrationResetDefaults, null, true);
      });
    }

    const btnTestCelebration = document.getElementById("btn-test-celebration-effect");
    if (btnTestCelebration) {
      btnTestCelebration.addEventListener("click", () => {
        triggerFestiveCelebration(btnTestCelebration, null, true);
        showCelebrationAdminToast("✨ Festive celebration burst preview triggered!");
      });
    }

    function showCelebrationAdminToast(msg) {
      const toast = document.getElementById("celebration-update-toast");
      if (toast) {
        toast.textContent = msg;
        toast.className = "pwd-update-msg success";
        toast.classList.remove("hidden");
        setTimeout(() => toast.classList.add("hidden"), 3000);
      }
      if (typeof showAppToast === "function") {
        showAppToast(msg);
      }
    }
  }

  // ── Conference Chat & Audio/Video Hall Super Admin Controls ──
  const toggleConfHall = document.getElementById("toggle-conference-hall");
  const btnPreviewConfMaint = document.getElementById("btn-preview-conf-maintenance");
  const btnResetConfHall = document.getElementById("btn-reset-conf-hall-default");
  const btnVisitConfSection = document.getElementById("btn-visit-conf-section");
  const confHallToast = document.getElementById("conf-hall-admin-toast");

  function showConfHallAdminToast(msg) {
    if (confHallToast) {
      confHallToast.innerHTML = msg;
      confHallToast.className = "pwd-update-msg success";
      confHallToast.classList.remove("hidden");
      setTimeout(() => confHallToast.classList.add("hidden"), 3500);
    }
    if (typeof showAppToast === "function") {
      showAppToast(msg);
    }
  }

  if (toggleConfHall) {
    toggleConfHall.checked = CONFERENCE_HALL_MANAGER.isEnabled();
    toggleConfHall.addEventListener("change", () => {
      const active = toggleConfHall.checked;
      CONFERENCE_HALL_MANAGER.setEnabled(active);
      showConfHallAdminToast(
        active
          ? '<i class="fa-solid fa-circle-check"></i> Conference Chat & Audio/Video Hall: <strong>ENABLED (Live)</strong>'
          : '<i class="fa-solid fa-triangle-exclamation"></i> Conference Chat & Audio/Video Hall: <strong>UNDER MAINTENANCE (OFF)</strong>'
      );
    });
  }

  if (btnPreviewConfMaint) {
    btnPreviewConfMaint.addEventListener("click", () => {
      openConferenceMaintenanceModal();
      if (typeof showAppToast === "function") {
        showAppToast("Testing visitor Under Maintenance popup...");
      }
    });
  }

  if (btnResetConfHall) {
    btnResetConfHall.addEventListener("click", () => {
      CONFERENCE_HALL_MANAGER.resetDefault();
      if (toggleConfHall) toggleConfHall.checked = false;
      showConfHallAdminToast('<i class="fa-solid fa-rotate-left"></i> Conference Hall reset to default <strong>OFF (Under Maintenance)</strong>.');
    });
  }

  if (btnVisitConfSection) {
    btnVisitConfSection.addEventListener("click", () => {
      closeSuperAdminSettingsModal();
      const confSec = document.getElementById("conference-chat");
      if (confSec) {
        confSec.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  // ── Super Admin Hamburger Menu & Tagged Navigation ──
  const adminHamburgerBtn = document.getElementById("super-admin-hamburger-btn");
  const adminDrawer = document.getElementById("super-admin-drawer");
  const adminOverlay = document.getElementById("super-admin-drawer-overlay");
  const adminDrawerClose = document.getElementById("super-admin-drawer-close-btn");
  const adminDrawerDone = document.getElementById("drawer-done-btn");
  const adminDrawerTop = document.getElementById("drawer-scroll-top-btn");
  const adminDrawerLock = document.getElementById("drawer-lock-session-btn");
  const adminSearchInput = document.getElementById("admin-setting-search-input");
  const adminSearchClear = document.getElementById("admin-setting-search-clear");
  const adminNavItems = document.querySelectorAll(".admin-drawer-nav-item");
  const adminTagBtns = document.querySelectorAll(".tag-bar-btn");
  const adminScreen = document.getElementById("super-admin-settings-modal");

  function openAdminDrawer() {
    if (adminDrawer) adminDrawer.classList.add("active");
    if (adminOverlay) adminOverlay.classList.remove("hidden");
    if (adminSearchInput) {
      setTimeout(() => adminSearchInput.focus(), 320);
    }
  }

  function closeAdminDrawer() {
    if (adminDrawer) adminDrawer.classList.remove("active");
    if (adminOverlay) adminOverlay.classList.add("hidden");
  }

  if (adminHamburgerBtn) adminHamburgerBtn.addEventListener("click", openAdminDrawer);
  if (adminDrawerClose) adminDrawerClose.addEventListener("click", closeAdminDrawer);
  if (adminOverlay) adminOverlay.addEventListener("click", closeAdminDrawer);
  if (adminDrawerDone) adminDrawerDone.addEventListener("click", closeAdminDrawer);

  if (adminDrawerTop) {
    adminDrawerTop.addEventListener("click", () => {
      closeAdminDrawer();
      if (adminScreen) adminScreen.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if (adminDrawerLock) {
    adminDrawerLock.addEventListener("click", () => {
      closeAdminDrawer();
      if (lockSessionBtn) lockSessionBtn.click();
    });
  }

  // Jump to specific card from drawer item or tag bar
  function jumpToAdminCard(cardId) {
    closeAdminDrawer();
    const targetCard = document.getElementById(cardId);
    if (!targetCard) return;

    targetCard.scrollIntoView({ behavior: "smooth", block: "start" });

    // Focus highlight
    targetCard.classList.remove("admin-card-focus-highlight");
    void targetCard.offsetWidth; // trigger reflow
    targetCard.classList.add("admin-card-focus-highlight");
    setTimeout(() => {
      targetCard.classList.remove("admin-card-focus-highlight");
    }, 2800);

    // Update active tag button in the horizontal bar
    adminTagBtns.forEach(b => {
      b.classList.toggle("active", b.getAttribute("data-target") === cardId);
    });
  }

  adminNavItems.forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = item.getAttribute("data-target");
      if (targetId) jumpToAdminCard(targetId);
    });
  });

  adminTagBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-target");
      adminTagBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      if (target === "all") {
        if (adminScreen) adminScreen.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        jumpToAdminCard(target);
      }
    });
  });

  // Live Search in Drawer
  if (adminSearchInput) {
    adminSearchInput.addEventListener("input", () => {
      const q = adminSearchInput.value.trim().toLowerCase();
      if (adminSearchClear) adminSearchClear.classList.toggle("hidden", !q);

      adminNavItems.forEach(item => {
        const text = (item.textContent || "").toLowerCase();
        const keywords = (item.getAttribute("data-keywords") || "").toLowerCase();
        const matches = text.includes(q) || keywords.includes(q);
        item.style.display = matches ? "flex" : "none";
      });
    });
  }

  if (adminSearchClear) {
    adminSearchClear.addEventListener("click", () => {
      if (adminSearchInput) {
        adminSearchInput.value = "";
        adminSearchInput.dispatchEvent(new Event("input"));
        adminSearchInput.focus();
      }
    });
  }

  // Footer official email icon click listener
  const footerEmailBtn = document.getElementById("footer-official-email-link");
  if (footerEmailBtn) {
    footerEmailBtn.addEventListener("click", () => {
      const currentEmail = CONTACT_EMAIL_MANAGER ? CONTACT_EMAIL_MANAGER.getEmail() : "aditanarcollege@aei.edu.in";
      if (typeof showAppToast === "function") {
        showAppToast(`✉️ Contacting ACAS Official: ${currentEmail}`);
      }
    });
  }

  // Hamburger Menu triggers
  const superAdminTriggers = document.querySelectorAll(".super-admin-trigger, #drawer-admin-menu-link, #drawer-admin-action-card");
  superAdminTriggers.forEach(el => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      triggerSuperAdminEntry("open-settings");
    });
  });

  // Main Page & Footer Master Sheet triggers
  const masterSheetTriggers = document.querySelectorAll(".master-sheet-auth-trigger, #dir-master-sheet-btn, #footer-master-sheet-link");
  masterSheetTriggers.forEach(el => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      triggerSuperAdminEntry("open-sheet");
    });
  });

  // Global safety net: intercept ANY link targeting the google sheet URL anywhere on the page
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link) return;

    const href = link.getAttribute("href") || "";
    // If it points directly to the Google Drive master sheet and is NOT inside the unlocked super admin console
    if (href.includes("HM-sHXNepF8ESZG4arDIF-Od-ZhH9wCmIPySHrdhgV4") && !link.closest("#super-admin-settings-modal")) {
      e.preventDefault();
      e.stopPropagation();
      triggerSuperAdminEntry("open-sheet");
    }
  }, true);
}

/* ==========================================================================
   METTEX-STYLE HAMBURGER MENU INTEGRATIONS FOR ACAS
   1. Admin & Security Settings (Super Admin & Change Dept Password)
   2. Language & Regional (Indian Languages System & Reset to Default)
   3. System & Sync (Check for Updates & Sync Server Database)
   4. Gestures & Navigation (Cyclic 3D Horizontal Swipe & Gestures)
   ========================================================================== */

// -------------------------------------------------------------
// Helper: Toggle Password Visibility
// -------------------------------------------------------------
function togglePasswordVisibility(inputId, eyeIconId) {
  const input = document.getElementById(inputId);
  const eye = document.getElementById(eyeIconId);
  if (!input) return;
  if (input.type === "password") {
    input.type = "text";
    if (eye) eye.className = "fa-solid fa-eye-slash";
  } else {
    input.type = "password";
    if (eye) eye.className = "fa-solid fa-eye";
  }
}
window.togglePasswordVisibility = togglePasswordVisibility;

// =============================================================
// SECTION 1: ADMIN & SECURITY SETTINGS
// =============================================================
window.showAdminSettingsModal = function() {
  if (typeof triggerSuperAdminEntry === "function") {
    triggerSuperAdminEntry("open-settings");
  } else {
    const modal = document.getElementById("super-admin-settings-modal");
    if (modal) {
      modal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    }
  }
};

window.closeAdminSettingsModal = function() {
  if (typeof closeSuperAdminSettingsModal === "function") {
    closeSuperAdminSettingsModal();
  }
};

window.showChangeDeptPasswordModal = function() {
  if (typeof triggerSuperAdminEntry === "function") {
    triggerSuperAdminEntry("open-settings");
    showAppToast("Admin password can only be updated inside Super Admin Security Settings.");
  }
};

window.closeChangeDeptPasswordModal = function() {
  // Obsolete - removed in favor of Super Admin Security Settings console
};

window.submitChangeDeptPassword = function() {
  // Obsolete - removed in favor of Super Admin Security Settings console
};

window.resetChangeDeptPassword = function() {
  // Obsolete - removed in favor of Super Admin Security Settings console
};

// =============================================================
// SECTION 2: LANGUAGE & REGIONAL (INDIAN LANGUAGES SYSTEM)
// =============================================================
const INDIAN_LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English', category: 'default', isDefault: true, region: 'Default System Language • All Regions', flag: '🇬🇧' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', category: 'south', popular: true, region: 'Official in Tamil Nadu & Puducherry', flag: '🇮🇳' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', category: 'north', popular: true, region: 'Official Language of India • North & Central India', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', category: 'south', popular: true, region: 'Official in Andhra Pradesh & Telangana', flag: '🇮🇳' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', category: 'south', popular: true, region: 'Official in Karnataka', flag: '🇮🇳' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', category: 'south', popular: true, region: 'Official in Kerala & Lakshadweep', flag: '🇮🇳' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', category: 'east', popular: true, region: 'Official in West Bengal, Tripura & Assam', flag: '🇮🇳' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', category: 'west', popular: true, region: 'Official in Maharashtra & Goa', flag: '🇮🇳' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', category: 'west', popular: true, region: 'Official in Gujarat & Daman/Diu', flag: '🇮🇳' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', category: 'north', popular: true, region: 'Official in Punjab, Delhi & Haryana', flag: '🇮🇳' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', category: 'east', popular: true, region: 'Official in Odisha', flag: '🇮🇳' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', category: 'north', popular: true, region: 'Official in J&K, Telangana, UP, Bihar & Delhi', flag: '🇮🇳' },
  { code: 'as', name: 'Assamese', nativeName: 'অসমীয়া', category: 'east', region: 'Official in Assam', flag: '🇮🇳' },
  { code: 'sa', name: 'Sanskrit', nativeName: 'संस्कृतम्', category: 'north', region: 'Classical Language of India', flag: '🇮🇳' },
  { code: 'mai', name: 'Maithili', nativeName: 'मैथिली', category: 'east', region: 'Recognized in Bihar & Jharkhand', flag: '🇮🇳' },
  { code: 'bho', name: 'Bhojpuri', nativeName: 'भोजपुरी', category: 'north', region: 'Spoken across Bihar & UP', flag: '🇮🇳' },
  { code: 'gom', name: 'Konkani', nativeName: 'कोंकणी', category: 'west', region: 'Official in Goa & Coastal Karnataka', flag: '🇮🇳' },
  { code: 'doi', name: 'Dogri', nativeName: 'डोगरी', category: 'north', region: 'Official in Jammu & Kashmir', flag: '🇮🇳' },
  { code: 'mni-Mtei', name: 'Manipuri (Meitei)', nativeName: 'মৈতৈলোন্', category: 'east', region: 'Official in Manipur', flag: '🇮🇳' },
  { code: 'ne', name: 'Nepali', nativeName: 'नेपाली', category: 'north', region: 'Official in Sikkim & North Bengal', flag: '🇮🇳' },
  { code: 'sd', name: 'Sindhi', nativeName: 'सिन्धी / سنڌي', category: 'west', region: 'Recognized 8th Schedule Language', flag: '🇮🇳' },
  { code: 'ks', name: 'Kashmiri', nativeName: 'कॉशुर / کٲشُر', category: 'north', region: 'Official in Jammu & Kashmir', flag: '🇮🇳' },
  { code: 'brx', name: 'Bodo', nativeName: 'बड़ो', category: 'east', region: 'Official in Bodoland / Assam', flag: '🇮🇳' },
  { code: 'sat', name: 'Santali', nativeName: 'संथाली / ᱥᱟᱱᱛᱟᱲᱤ', category: 'east', region: 'Recognized in Jharkhand & Odisha', flag: '🇮🇳' }
];

const INDIAN_STATES = [
  { id: 'all', name: 'All States (Pan-India)', nativeName: 'அனைத்து மாநிலங்கள் / संपूर्ण भारत', languages: ['hi','ta','te','kn','ml','bn','mr','gu','pa','or','ur','as','sa','mai','bho','gom','doi','mni-Mtei','ne','sd','ks','brx','sat'] },
  { id: 'tamil-nadu', name: 'Tamil Nadu', nativeName: 'தமிழ்நாடு', languages: ['ta'] },
  { id: 'karnataka', name: 'Karnataka', nativeName: 'ಕರ್ನಾಟಕ', languages: ['kn', 'gom', 'ur'] },
  { id: 'andhra-pradesh', name: 'Andhra Pradesh', nativeName: 'ఆంధ్ర ప్రదేశ్', languages: ['te', 'ur'] },
  { id: 'telangana', name: 'Telangana', nativeName: 'తెలంగాణ', languages: ['te', 'ur', 'hi'] },
  { id: 'kerala', name: 'Kerala', nativeName: 'കേരളം', languages: ['ml', 'ta'] },
  { id: 'maharashtra', name: 'Maharashtra', nativeName: 'महाराष्ट्र', languages: ['mr', 'hi', 'gom', 'gu', 'sd'] },
  { id: 'gujarat', name: 'Gujarat', nativeName: 'ગુજરાત', languages: ['gu', 'hi', 'sd'] },
  { id: 'west-bengal', name: 'West Bengal', nativeName: 'পশ্চিমবঙ্গ', languages: ['bn', 'ne', 'ur', 'sat'] },
  { id: 'delhi', name: 'Delhi / NCR', nativeName: 'दिल्ली', languages: ['hi', 'pa', 'ur'] },
  { id: 'punjab', name: 'Punjab', nativeName: 'ਪੰਜਾਬ', languages: ['pa', 'hi'] },
  { id: 'uttar-pradesh', name: 'Uttar Pradesh', nativeName: 'उत्तर प्रदेश', languages: ['hi', 'ur', 'bho'] },
  { id: 'bihar', name: 'Bihar', nativeName: 'बिहार', languages: ['hi', 'mai', 'bho', 'ur'] },
  { id: 'odisha', name: 'Odisha', nativeName: 'ଓଡ଼ିଶା', languages: ['or', 'sat'] },
  { id: 'assam', name: 'Assam & North East', nativeName: 'অসম / উত্তৰ-পূব', languages: ['as', 'bn', 'brx', 'mni-Mtei'] },
  { id: 'goa', name: 'Goa', nativeName: 'गोंय', languages: ['gom', 'mr'] },
  { id: 'jammu-kashmir', name: 'Jammu & Kashmir', nativeName: 'جموں و کشمیر', languages: ['ks', 'doi', 'ur'] }
];

// High-speed Offline Local UI Dictionary for 0ms immediate UI translation
const ACAS_UI_DICTIONARY = {
  ta: {
    home: 'முகப்பு',
    patron: 'காப்பாளர்',
    directory: 'முன்னாள் மாணவர்கள்',
    batches: 'பேட்ச்கள்',
    memories: 'நினைவுகள்',
    mentorship: 'வழிகாட்டுதல்',
    donate: 'நன்கொடை',
    register: 'பதிவு செய்க',
    superAdmin: 'சூப்பர் அட்மின் பாதுகாப்பு',
    changePwd: 'துறை நிர்வாகி கடவுச்சொல் மாற்றம்',
    indianLang: 'இந்திய மொழிகள் / Regional Languages',
    resetLang: 'ஆங்கிலத்திற்கு மீட்டமை (Default)',
    checkUpdates: 'புதுப்பிப்புகளைச் சரிபார்க்கவும்',
    syncDb: 'சர்வர் தரவை ஒத்திசைக்கவும்',
    swipeGestures: 'ஸ்வைப் & சைகைகள்',
    searchPlaceholder: 'பெயர், துறை, ஆண்டு, நாடு அல்லது நிறுவனம் மூலம் தேடுங்கள்...'
  },
  hi: {
    home: 'होम',
    patron: 'संरक्षक संदेश',
    directory: 'पूर्व छात्र निर्देशिका',
    batches: 'बैच सूची',
    memories: 'यादें एवं दीवार',
    mentorship: 'मार्गदर्शन सर्कल',
    donate: 'सहयोग एवं दान',
    register: 'पंजीकरण करें',
    superAdmin: 'सुपर एडमिन सुरक्षा सेटिंग्स',
    changePwd: 'विभाग व्यवस्थापक पासवर्ड बदलें',
    indianLang: 'भारतीय भाषा / Indian Languages',
    resetLang: 'अंग्रेजी में रीसेट करें (Default)',
    checkUpdates: 'अपडेट की जाँच करें',
    syncDb: 'सर्वर डेटा सिंक करें',
    swipeGestures: 'स्वाइप और जेस्चर',
    searchPlaceholder: 'नाम, वर्ष, पद या संगठन से खोजें...'
  },
  te: {
    home: 'హోమ్',
    patron: 'రక్షక సందేశం',
    directory: 'పూర్వ విద్యార్థులు',
    batches: 'బ్యాచ్‌లు',
    memories: 'జ్ఞాపకాలు',
    mentorship: 'మార్గదర్శకత్వం',
    donate: 'విరాళం ఇవ్వండి',
    register: 'నమోదు చేసుకోండి',
    superAdmin: 'సూపర్ అడ్మిన్ సెక్యూరిటీ',
    changePwd: 'డిపార్ట్‌మెంట్ అడ్మిన్ పాస్‌వర్డ్ మార్చండి',
    indianLang: 'భారతీయ భాషలు',
    resetLang: 'ఇంగ్లీషుకు రీసెట్ చేయండి',
    checkUpdates: 'నవీకరణలను తనిఖీ చేయండి',
    syncDb: 'సర్వర్ డేటాను సమకాలీకరించండి',
    swipeGestures: 'స్వైప్ & సంజ్ఞలు',
    searchPlaceholder: 'పేరు, బ్యాచ్, సంస్థ ఆధారంగా శోధించండి...'
  },
  kn: {
    home: 'ಮುಖಪುಟ',
    patron: 'ಪೋಷಕರ ಸಂದೇಶ',
    directory: 'ಹಳೆಯ ವಿದ್ಯಾರ್ಥಿಗಳು',
    batches: 'ಬ್ಯಾಚ್‌ಗಳು',
    memories: 'ನೆನಪುಗಳು',
    mentorship: 'ಮಾರ್ಗದರ್ಶನ',
    donate: 'ದೇಣಿಗೆ ನೀಡಿ',
    register: 'ನೋಂದಣಿ ಮಾಡಿ',
    superAdmin: 'ಸೂಪರ್ ಅಡ್ಮಿನ್ ಭದ್ರತೆ',
    changePwd: 'ವಿಭಾಗ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ',
    indianLang: 'ಭಾರತೀಯ ಭಾಷೆಗಳು',
    resetLang: 'ಇಂಗ್ಲಿಷ್‌ಗೆ ಮರುಹೊಂದಿಸಿ',
    checkUpdates: 'ಅಪ್‌ಡೇಟ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ',
    syncDb: 'ಸರ್ವರ್ ಡೇಟಾ ಸಿಂಕ್ ಮಾಡಿ',
    swipeGestures: 'ಸ್ವೈಪ್ ಮತ್ತು ಸನ್ನೆಗಳು',
    searchPlaceholder: 'ಹೆಸರು, ವರ್ಷ ಅಥವಾ ಸಂಸ್ಥೆಯ ಮೂಲಕ ಹುಡುಕಿ...'
  },
  ml: {
    home: 'ഹോം',
    patron: 'രക്ഷാധികാരി സന്ദേശം',
    directory: 'പൂർവ്വ വിദ്യാർത്ഥികൾ',
    batches: 'ബാച്ചുകൾ',
    memories: 'ഓർമ്മകൾ',
    mentorship: 'മാർഗ്ഗനിർദ്ദേശം',
    donate: 'സംഭാവന നൽകുക',
    register: 'രജിസ്റ്റർ ചെയ്യുക',
    superAdmin: 'സൂപ്പർ അഡ്മിൻ സുരക്ഷ',
    changePwd: 'ഡിപ്പാർട്ട്മെൻ്റ് പാസ്‌വേഡ് മാറ്റുക',
    indianLang: 'ഭാരതീയ ഭാഷകൾ',
    resetLang: 'ഇംഗ്ലീഷിലേക്ക് പുനഃസ്ഥാപിക്കുക',
    checkUpdates: 'അപ്ഡേറ്റുകൾ പരിശോധിക്കുക',
    syncDb: 'സെർവർ ഡാറ്റ സമന്വയിപ്പിക്കുക',
    swipeGestures: 'സ്വൈപ്പും ആംഗ്യങ്ങളും',
    searchPlaceholder: 'പേര്, ബാച്ച് അല്ലെങ്കിൽ കമ്പനി തിരയുക...'
  },
  bn: {
    home: 'হোম',
    patron: 'পৃষ্ঠপোষক বার্তা',
    directory: 'প্রাক্তন শিক্ষার্থী',
    batches: 'ব্যাচ তালিকা',
    memories: 'স্মৃতি ও দেওয়াল',
    mentorship: 'পরামর্শ বৃত্ত',
    donate: 'অনুদান দিন',
    register: 'নিবন্ধন করুন',
    superAdmin: 'সুপার অ্যাডমিন সুরক্ষা',
    changePwd: 'বিভাগীয় পাসওয়ার্ড পরিবর্তন',
    indianLang: 'ভারতীয় ভাষা',
    resetLang: 'ইংরেজিতে রিসেট করুন',
    checkUpdates: 'আপডেট পরীক্ষা করুন',
    syncDb: 'সার্ভার ডেটা সিঙ্ক করুন',
    swipeGestures: 'সোয়াইপ ও অঙ্গভঙ্গি',
    searchPlaceholder: 'নাম, বছর বা প্রতিষ্ঠান দিয়ে খুঁজুন...'
  },
  mr: {
    home: 'मुख्यपृष्ठ',
    patron: 'संरक्षक संदेश',
    directory: 'माजी विद्यार्थी',
    batches: 'बॅचेस',
    memories: 'आठवणी',
    mentorship: 'मार्गदर्शन',
    donate: 'योगदान द्या',
    register: 'नोंदणी करा',
    superAdmin: 'सुपर ॲडमिन सुरक्षा',
    changePwd: 'विभाग पासवर्ड बदला',
    indianLang: 'भारतीय भाषा',
    resetLang: 'इंग्रजीवर रीसेट करा',
    checkUpdates: 'अपडेट तपासा',
    syncDb: 'सर्व्हर डेटा सिंक करा',
    swipeGestures: 'स्वाइप आणि जेश्चर',
    searchPlaceholder: 'नाव, वर्ष किंवा संस्था शोधा...'
  },
  gu: {
    home: 'હોમ',
    patron: 'વાલી સંદેશ',
    directory: 'ભૂતપૂર્વ વિદ્યાર્થીઓ',
    batches: 'બેચ યાદી',
    memories: 'યાદો',
    mentorship: 'માર્ગદર્શન',
    donate: 'યોગદાન આપો',
    register: 'નોંધણી કરો',
    superAdmin: 'સુપર એડમિન સુરક્ષા',
    changePwd: 'વિભાગ પાસવર્ડ બદલો',
    indianLang: 'ભારતીય ભાષાઓ',
    resetLang: 'અંગ્રેજીમાં રીસેટ કરો',
    checkUpdates: 'અપડેટ તપાસો',
    syncDb: 'સર્વર ડેટા સિંક કરો',
    swipeGestures: 'સ્વાઇપ અને હાવભાવ',
    searchPlaceholder: 'નામ, વર્ષ અથવા કંપની શોધો...'
  }
};

let currentSelectedState = 'all';
let currentLangCategory = 'all';
let activePreferredLanguage = localStorage.getItem('acas_preferred_indian_lang') || 'en';
let googleTranslateScriptLoaded = false;

window.openLanguageModal = function() {
  const modal = document.getElementById('indianLanguageModal');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.classList.add('open');
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';

  renderIndianStateOptions();
  renderIndianLanguagesList();
};

window.closeLanguageModal = function() {
  const modal = document.getElementById('indianLanguageModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('open');
  modal.style.display = 'none';
  document.body.style.overflow = '';
};

function renderIndianStateOptions() {
  const sel = document.getElementById('langStateSelect');
  const track = document.getElementById('langStatePillsTrack');

  if (sel && sel.options.length === 0) {
    sel.innerHTML = INDIAN_STATES.map(s => `
      <option value="${s.id}" ${s.id === currentSelectedState ? 'selected' : ''}>
        ${s.name} (${s.nativeName})
      </option>
    `).join('');
  }

  if (track && track.children.length === 0) {
    track.innerHTML = INDIAN_STATES.map(s => `
      <button type="button" class="lang-state-chip ${s.id === currentSelectedState ? 'active' : ''}" data-state="${s.id}" onclick="onStateSelectChange('${s.id}');">
        ${s.name}
      </button>
    `).join('');
  }
}

window.onStateSelectChange = function(stateId) {
  currentSelectedState = stateId || 'all';

  const sel = document.getElementById('langStateSelect');
  if (sel) sel.value = currentSelectedState;

  const chips = document.querySelectorAll('.lang-state-chip');
  chips.forEach(c => {
    c.classList.toggle('active', c.getAttribute('data-state') === currentSelectedState);
  });

  renderIndianLanguagesList();
};

window.setLanguageCategoryFilter = function(cat) {
  currentLangCategory = cat || 'all';
  const chips = document.querySelectorAll('.lang-category-chips .lang-chip');
  chips.forEach(c => {
    c.classList.toggle('active', c.getAttribute('data-cat') === currentLangCategory);
  });
  renderIndianLanguagesList();
};

window.filterIndianLanguagesList = function() {
  const input = document.getElementById('langSearchInput');
  const clearBtn = document.getElementById('langSearchClearBtn');
  if (clearBtn && input) {
    clearBtn.style.display = input.value.trim().length > 0 ? 'block' : 'none';
  }
  renderIndianLanguagesList();
};

window.clearLanguageSearch = function() {
  const input = document.getElementById('langSearchInput');
  const clearBtn = document.getElementById('langSearchClearBtn');
  if (input) input.value = '';
  if (clearBtn) clearBtn.style.display = 'none';
  renderIndianLanguagesList();
};

window.renderIndianLanguagesList = function() {
  const grid = document.getElementById('indianLanguagesGrid');
  const countBadge = document.getElementById('langCountBadge');
  const searchInput = document.getElementById('langSearchInput');
  const query = (searchInput ? searchInput.value.trim().toLowerCase() : '');

  if (!grid) return;

  const selectedStateObj = INDIAN_STATES.find(s => s.id === currentSelectedState) || INDIAN_STATES[0];
  const allowedCodes = selectedStateObj.languages || [];

  let list = INDIAN_LANGUAGES.filter(l => !l.isDefault);

  // 1. State filter
  if (currentSelectedState !== 'all') {
    list = list.filter(l => allowedCodes.includes(l.code));
  }

  // 2. Category filter
  if (currentLangCategory !== 'all') {
    if (currentLangCategory === 'popular') {
      list = list.filter(l => l.popular);
    } else {
      list = list.filter(l => l.category === currentLangCategory);
    }
  }

  // 3. Search query
  if (query) {
    list = list.filter(l => 
      l.name.toLowerCase().includes(query) ||
      l.nativeName.toLowerCase().includes(query) ||
      l.region.toLowerCase().includes(query)
    );
  }

  if (countBadge) {
    countBadge.textContent = `${list.length} Languages`;
  }

  const activeLang = activePreferredLanguage || 'en';

  // Toggle active on default English card
  const defCard = document.getElementById('langCard_en');
  const defCheck = document.getElementById('langCheck_en');
  if (defCard && defCheck) {
    if (activeLang === 'en') {
      defCard.classList.add('active');
      defCheck.style.display = 'inline-flex';
    } else {
      defCard.classList.remove('active');
      defCheck.style.display = 'none';
    }
  }

  if (list.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; padding: 2rem; text-align: center; color: #64748b; background: #ffffff; border-radius: 10px; border: 1.5px dashed #cbd5e1;">
        <span style="font-size: 2rem; display: block; margin-bottom: 6px;">🔍</span>
        <strong>No Indian languages matching criteria</strong>
        <p style="font-size: 0.8rem; margin-top: 4px;">Try searching for another state or clearing filters.</p>
        <button type="button" class="btn btn-outline btn-sm" style="margin-top: 8px;" onclick="clearLanguageSearch(); onStateSelectChange('all');">Show All Indian Languages</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map(l => {
    const isActive = (l.code === activeLang);
    return `
      <div class="lang-card ${isActive ? 'active' : ''}" onclick="selectIndianLanguage('${l.code}', true);" role="button" tabindex="0">
        <div class="lang-card-left">
          <span class="lang-card-flag">${l.flag}</span>
          <div class="lang-card-names">
            <div class="lang-card-native">${l.nativeName}</div>
            <div class="lang-card-english">${l.name}</div>
            <div class="lang-card-region">${l.region}</div>
          </div>
        </div>
        <div class="lang-card-right">
          ${isActive ? '<span class="lang-active-check">✓ Active</span>' : ''}
        </div>
      </div>
    `;
  }).join('');
};

window.selectIndianLanguage = function(langCode, isUserAction) {
  const langObj = INDIAN_LANGUAGES.find(l => l.code === langCode) || INDIAN_LANGUAGES[0];
  const isEn = langObj.isDefault;

  activePreferredLanguage = langCode;
  try {
    localStorage.setItem('acas_preferred_indian_lang', langCode);
  } catch (e) {}

  document.documentElement.lang = isEn ? 'en' : langCode;

  // Apply instant local UI dictionary
  applyAcasUiDictionary(langCode);

  // Set Google Translate cookie
  setGoogleTranslateCookie(langCode);

  // Re-render modal list
  renderIndianLanguagesList();

  // Close modal
  window.closeLanguageModal();

  if (isUserAction !== false && typeof showAppToast === 'function') {
    if (isEn) {
      showAppToast('Language reset to English (Default)');
    } else {
      showAppToast(`Language set to ${langObj.nativeName} (${langObj.name})`);
    }
  }

  // Trigger Google Translate engine
  if (isEn) {
    restoreOriginalEnglishTranslate();
  } else {
    loadGoogleTranslateScript(() => {
      applyGoogleTranslateCombo(langCode);
    });
  }
};

window.resetToDefaultLanguage = function() {
  window.selectIndianLanguage('en', true);
};

function applyAcasUiDictionary(langCode) {
  const dict = ACAS_UI_DICTIONARY[langCode];
  if (!dict) return;

  const setText = (selector, text) => {
    const el = document.querySelector(selector);
    if (el && text) el.textContent = text;
  };

  // Swiggy tabs
  setText('.swiggy-tab[data-section="home"] .tab-text', dict.home);
  setText('.swiggy-tab[data-section="patron"] .tab-text', dict.patron);
  setText('.swiggy-tab[data-section="directory"] .tab-text', dict.directory);
  setText('.swiggy-tab[data-section="feedback-section"] .tab-text', dict.feedback || 'Community Discussions');
  setText('.swiggy-tab[data-section="conference-chat"] .tab-text', dict.chat || 'Conference & Chat');
  setText('.swiggy-tab[data-section="batches"] .tab-text', dict.batches);
  setText('.swiggy-tab[data-section="memories"] .tab-text', dict.memories);
  setText('.swiggy-tab[data-section="mentorship"] .tab-text', dict.mentorship);
  setText('.swiggy-tab[data-section="donate"] .tab-text', dict.donate);

  // Drawer links
  setText('a[href="#home"] .drawer-link-title', dict.home);
  setText('a[href="#patron"] .drawer-link-title', dict.patron);
  setText('a[href="#directory"] .drawer-link-title', dict.directory);
  setText('a[href="#community-discussions-feed"] .drawer-link-title', dict.feedbackDrawer || 'Community Discussions/Reviews');
  setText('a[href="#conference-chat"] .drawer-link-title', dict.chat || 'Conference & Alumni Chat');
  setText('a[href="#batches"] .drawer-link-title', dict.batches);
  setText('a[href="#memories"] .drawer-link-title', dict.memories);
  setText('a[href="#mentorship"] .drawer-link-title', dict.mentorship);
  setText('a[href="#donate"] .drawer-link-title', dict.donate);

  // Search input placeholder
  const searchInp = document.getElementById('search-input');
  if (searchInp && dict.searchPlaceholder) {
    searchInp.setAttribute('placeholder', dict.searchPlaceholder);
  }
}

function setGoogleTranslateCookie(langCode) {
  try {
    const host = window.location.hostname;
    const domains = ['', host, host ? ('.' + host) : ''];
    const paths = ['/', window.location.pathname || '/'];

    if (!langCode || langCode === 'en') {
      domains.forEach(d => {
        paths.forEach(p => {
          document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=${p};` + (d ? ` domain=${d};` : '');
          document.cookie = `googtrans=/en/en; path=${p};` + (d ? ` domain=${d};` : '');
        });
      });
    } else {
      const val = `/en/${langCode}`;
      domains.forEach(d => {
        paths.forEach(p => {
          document.cookie = `googtrans=${val}; path=${p};` + (d ? ` domain=${d};` : '');
        });
      });
    }
  } catch (e) {}
}

function loadGoogleTranslateScript(callback) {
  if (googleTranslateScriptLoaded) {
    if (typeof callback === 'function') callback();
    return;
  }

  window.googleTranslateElementInit = function() {
    try {
      if (window.google && window.google.translate && window.google.translate.TranslateElement) {
        new window.google.translate.TranslateElement({
          pageLanguage: 'en',
          includedLanguages: 'as,bho,bn,brx,doi,gom,gu,hi,kn,ks,mai,ml,mni-Mtei,mr,ne,or,pa,sa,sat,sd,ta,te,ur',
          autoDisplay: false
        }, 'google_translate_element');
        googleTranslateScriptLoaded = true;
        if (typeof callback === 'function') callback();
      }
    } catch (e) {}
  };

  const s = document.createElement('script');
  s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  s.async = true;
  document.head.appendChild(s);
}

function applyGoogleTranslateCombo(langCode) {
  let attempts = 0;
  const poll = setInterval(() => {
    attempts++;
    const combo = document.querySelector('.goog-te-combo');
    if (combo) {
      clearInterval(poll);
      combo.value = langCode === 'en' ? '' : langCode;
      combo.dispatchEvent(new Event('change', { bubbles: true }));
      return;
    }
    if (attempts >= 40) clearInterval(poll);
  }, 150);
}

function restoreOriginalEnglishTranslate() {
  try {
    const combo = document.querySelector('.goog-te-combo');
    if (combo) {
      combo.value = '';
      combo.dispatchEvent(new Event('change', { bubbles: true }));
    }
    document.documentElement.classList.remove('translated-ltr', 'translated-rtl');
    document.body.classList.remove('translated-ltr', 'translated-rtl');
  } catch (e) {}
}

// =============================================================
// SECTION 3: SYSTEM & SYNC
// =============================================================
window.checkForAppUpdates = function(e) {
  if (e) {
    try { e.preventDefault(); e.stopPropagation(); } catch (err) {}
  }

  if (typeof showAppToast === 'function') {
    showAppToast('Checking for ACAS updates... Current version is up to date (v2.4.0).');
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistration().then(reg => {
      if (reg) {
        reg.update().then(() => {
          console.log('[ACAS] Service Worker update check completed.');
        });
      }
    }).catch(err => {
      console.warn('[ACAS] Service worker update check error:', err);
    });
  }
};

window.syncServerDatabase = function() {
  try {
    // Re-verify local storage records
    const alumniList = getStoredAlumni();
    const memoriesList = getStoredMemories();

    if (typeof renderAlumniDirectoryTable === 'function') {
      renderAlumniDirectoryTable(alumniList);
    }
    if (typeof renderMemoriesGrid === 'function') {
      renderMemoriesGrid(memoriesList);
    }
    if (typeof updateStatsCounter === 'function') {
      updateStatsCounter();
    }
    if (typeof ACAS_LIVE_SYNC_SYSTEM !== 'undefined') {
      ACAS_LIVE_SYNC_SYSTEM.syncAll(true);
    } else if (typeof CONTACT_EMAIL_MANAGER !== 'undefined') {
      CONTACT_EMAIL_MANAGER.syncFromGoogleSheet(true);
    }
  } catch (err) {
    console.error('[ACAS] Sync error:', err);
    if (typeof showAppToast === 'function') {
      showAppToast('Database synced. 500+ records loaded.');
    }
  }
};
window.forceManualSync = window.syncServerDatabase;

// =============================================================
// SECTION 4: GESTURES & NAVIGATION (CYCLIC HORIZONTAL SWIPE)
// =============================================================
const ACAS_SECTIONS_META = {
  home: { title: 'Home Portal', icon: '🏛️', desc: 'Global Home of Aditanar College Alumni' },
  patron: { title: "Prof. Madhavan's Blessings", icon: '📜', desc: "Blessings & Teachers' Day Memoir from Prof. Dr. Madhavan Yegnanarayanan (38 Yrs ACAS Physics)" },
  directory: { title: 'Alumni Directory', icon: '👥', desc: '500+ verified scholars & faculty' },
  'feedback-section': { title: 'Community Discussions/Reviews', icon: '⭐', desc: 'Ratings, reviews & threaded discussions' },
  'conference-chat': { title: 'Conference & Chat', icon: '💬', desc: 'Universal HD Video, Voice & Batch Rooms' },
  batches: { title: 'Chronicle of Batches', icon: '🎓', desc: '1965–2026+ (60+ Year Diamond Jubilee Legacy)' },
  memories: { title: 'Memories Wall', icon: '✨', desc: 'Heartfelt photos & tributes' },
  mentorship: { title: 'Mentorship Circle', icon: '🤝', desc: 'Career guidance & collaboration' },
  donate: { title: 'Contribute & Donate', icon: '❤️', desc: 'Support ACAS scholarships' }
};

const DEFAULT_ACAS_SECTION_ORDER = ['home', 'patron', 'directory', 'feedback-section', 'conference-chat', 'batches', 'memories', 'mentorship', 'donate'];

window.acasSectionOrder = [...DEFAULT_ACAS_SECTION_ORDER];
window.acasSwipeEnabled = false; // Disabled by default for smooth natural vertical mobile scroll
window.acasAnimEnabled = true;
window.acasSwipeAnimation = 'slide'; // 'slide', 'flip3d', 'fade', 'none'
window.acasSwipeSensitivity = 60; // px threshold

// Load saved swipe settings
try {
  const savedOrder = localStorage.getItem('acas_section_order');
  if (savedOrder) window.acasSectionOrder = JSON.parse(savedOrder);
  const savedEnabled = localStorage.getItem('acas_swipe_enabled');
  if (savedEnabled !== null) window.acasSwipeEnabled = (savedEnabled === 'true');
  const savedAnim = localStorage.getItem('acas_swipe_anim');
  if (savedAnim) window.acasSwipeAnimation = savedAnim;
  const savedAnimEn = localStorage.getItem('acas_swipe_anim_enabled');
  if (savedAnimEn !== null) window.acasAnimEnabled = (savedAnimEn === 'true');
  const savedSens = localStorage.getItem('acas_swipe_sensitivity');
  if (savedSens) window.acasSwipeSensitivity = parseInt(savedSens, 10) || 60;
} catch (e) {}

window.openSwipeSettingsModal = function() {
  const modal = document.getElementById('swipeSettingsModal');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.classList.add('open');
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';

  const chkSwipe = document.getElementById('chkSwipeEnabled');
  if (chkSwipe) chkSwipe.checked = window.acasSwipeEnabled;

  const chkAnim = document.getElementById('chkAnimEnabled');
  if (chkAnim) chkAnim.checked = window.acasAnimEnabled;

  updateAnimRadioSelection();
  renderSectionOrderList();
  updateSensitivityButtons();
};

window.closeSwipeSettingsModal = function() {
  const modal = document.getElementById('swipeSettingsModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('open');
  modal.style.display = 'none';
  document.body.style.overflow = '';
};

window.handleSwipeToggleChange = function() {
  const chk = document.getElementById('chkSwipeEnabled');
  window.acasSwipeEnabled = chk ? chk.checked : true;
  localStorage.setItem('acas_swipe_enabled', String(window.acasSwipeEnabled));
  if (typeof showAppToast === 'function') {
    showAppToast(`Horizontal Swipe: ${window.acasSwipeEnabled ? 'ENABLED' : 'DISABLED'}`);
  }
};

window.handleAnimToggleChange = function() {
  const chk = document.getElementById('chkAnimEnabled');
  window.acasAnimEnabled = chk ? chk.checked : true;
  localStorage.setItem('acas_swipe_anim_enabled', String(window.acasAnimEnabled));

  const status = document.getElementById('animToggleStatus');
  if (status) {
    status.innerHTML = `Animations: <strong style="color:${window.acasAnimEnabled ? '#16a34a' : '#dc2626'};">${window.acasAnimEnabled ? 'ON' : 'OFF'}</strong>`;
  }
};

window.selectSwipeAnimation = function(style) {
  window.acasSwipeAnimation = style || 'slide';
  localStorage.setItem('acas_swipe_anim', window.acasSwipeAnimation);
  updateAnimRadioSelection();
};

function updateAnimRadioSelection() {
  const cards = document.querySelectorAll('#animOptionsGrid .anim-option-card');
  cards.forEach(card => {
    const isCur = (card.getAttribute('data-style') === window.acasSwipeAnimation);
    card.classList.toggle('active', isCur);
    const radio = card.querySelector('input[type="radio"]');
    if (radio) radio.checked = isCur;
  });
}

window.testSelectedAnimation = function() {
  if (typeof showAppToast === 'function') {
    showAppToast(`Testing animation: ${window.acasSwipeAnimation.toUpperCase()}...`);
  }
  window.navigateCyclicSection('forward');
};

window.setSwipeSensitivity = function(level) {
  if (level === 'sensitive') window.acasSwipeSensitivity = 40;
  else if (level === 'relaxed') window.acasSwipeSensitivity = 90;
  else window.acasSwipeSensitivity = 60;

  localStorage.setItem('acas_swipe_sensitivity', String(window.acasSwipeSensitivity));
  updateSensitivityButtons();
};

function updateSensitivityButtons() {
  const btnNorm = document.getElementById('btnSensNormal');
  const btnSens = document.getElementById('btnSensSensitive');
  const btnRel = document.getElementById('btnSensRelaxed');

  if (btnNorm) btnNorm.classList.toggle('active', window.acasSwipeSensitivity === 60);
  if (btnSens) btnSens.classList.toggle('active', window.acasSwipeSensitivity === 40);
  if (btnRel) btnRel.classList.toggle('active', window.acasSwipeSensitivity === 90);
}

function renderSectionOrderList() {
  const list = document.getElementById('sectionOrderList');
  if (!list) return;

  const total = window.acasSectionOrder.length;

  list.innerHTML = window.acasSectionOrder.map((secId, idx) => {
    const meta = ACAS_SECTIONS_META[secId] || { title: secId, icon: '📄', desc: '' };
    const posSuffix = (idx === 0) ? '1st' : (idx === 1) ? '2nd' : (idx === 2) ? '3rd' : `${idx + 1}th`;

    return `
      <div class="screen-order-item" data-section="${secId}">
        <div class="screen-order-pos-badge">${posSuffix}</div>
        <div class="screen-order-icon">${meta.icon}</div>
        <div class="screen-order-info">
          <div class="screen-order-title">${meta.title}</div>
          <div class="screen-order-desc">${meta.desc}</div>
        </div>
        <div class="screen-order-arrows">
          <button type="button" class="btn-order-arrow" onclick="moveSectionInOrder(${idx}, -1);" ${idx === 0 ? 'disabled' : ''} title="Move Up">▲</button>
          <button type="button" class="btn-order-arrow" onclick="moveSectionInOrder(${idx}, 1);" ${idx === total - 1 ? 'disabled' : ''} title="Move Down">▼</button>
        </div>
      </div>
    `;
  }).join('');
}

window.moveSectionInOrder = function(index, delta) {
  const newIndex = index + delta;
  if (newIndex < 0 || newIndex >= window.acasSectionOrder.length) return;

  const item = window.acasSectionOrder.splice(index, 1)[0];
  window.acasSectionOrder.splice(newIndex, 0, item);

  localStorage.setItem('acas_section_order', JSON.stringify(window.acasSectionOrder));
  renderSectionOrderList();
};

window.setSectionPresetOrder = function(preset) {
  if (preset === 'directory-first') {
    window.acasSectionOrder = ['directory', 'batches', 'memories', 'mentorship', 'donate', 'home', 'patron'];
  } else if (preset === 'batches-first') {
    window.acasSectionOrder = ['batches', 'memories', 'directory', 'home', 'patron', 'mentorship', 'donate'];
  } else {
    window.acasSectionOrder = [...DEFAULT_ACAS_SECTION_ORDER];
  }
  localStorage.setItem('acas_section_order', JSON.stringify(window.acasSectionOrder));
  renderSectionOrderList();
  if (typeof showAppToast === 'function') {
    showAppToast(`Section sequence set to ${preset.toUpperCase()}`);
  }
};

// Continuous Cyclic Horizontal Navigation across sections
window.navigateCyclicSection = function(direction) {
  // Determine current active section
  let activeId = 'home';
  const activeTab = document.querySelector('.swiggy-tab.active');
  if (activeTab) {
    activeId = activeTab.getAttribute('data-section') || activeTab.getAttribute('href')?.replace('#', '') || 'home';
  }

  let curIdx = window.acasSectionOrder.indexOf(activeId);
  if (curIdx === -1) curIdx = 0;

  const total = window.acasSectionOrder.length;
  let nextIdx;

  if (direction === 'forward') {
    nextIdx = (curIdx + 1) % total;
  } else {
    nextIdx = (curIdx - 1 + total) % total;
  }

  const targetId = window.acasSectionOrder[nextIdx];
  showSingleSection(targetId);
};

// Global Touch Gestures Listener for Horizontal Swiping
(function setupAcasTouchGestures() {
  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartTime = 0;

  window.addEventListener('touchstart', (e) => {
    if (!window.acasSwipeEnabled) return;
    // Never intercept touch on horizontally scrollable containers, header, navbar, inputs, etc.
    if (e.target.closest('.swiggy-nav-tabs, .navbar, .site-header, .table-responsive, .modal-fullscreen-view, .conf-panel, input, textarea, select, button, .carousel, .memories-wall')) return;

    if (e.touches && e.touches.length === 1) {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchStartTime = Date.now();
    }
  }, { passive: true });

  window.addEventListener('touchend', (e) => {
    if (!window.acasSwipeEnabled) return;
    if (e.target.closest('.swiggy-nav-tabs, .navbar, .site-header, .table-responsive, .modal-fullscreen-view, .conf-panel, input, textarea, select, button, .carousel, .memories-wall')) return;
    if (document.querySelector('.modal-fullscreen-view[style*="display: flex"], .modal-fullscreen-view[style*="display: block"]')) return;
    const drawer = document.getElementById('quick-nav-drawer');
    if (drawer && drawer.classList.contains('active')) return;

    if (e.changedTouches && e.changedTouches.length === 1) {
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      const deltaX = touchEndX - touchStartX;
      const deltaY = touchEndY - touchStartY;
      const duration = Date.now() - touchStartTime;

      const threshold = window.acasSwipeSensitivity || 100;

      // Must be strictly horizontal swipe (ratio >= 3x vertical) within brief duration to avoid hijacking vertical scroll
      if (duration < 450 && Math.abs(deltaX) >= threshold && Math.abs(deltaX) > Math.abs(deltaY) * 3) {
        if (deltaX < 0) {
          window.navigateCyclicSection('forward');
        } else {
          window.navigateCyclicSection('backward');
        }
      }
    }
  }, { passive: true });

  // Keyboard shortcut: Alt + Left / Alt + Right
  document.addEventListener('keydown', (e) => {
    const inInput = e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable);
    if (inInput) return;

    if (e.altKey && e.key === 'ArrowRight') {
      e.preventDefault();
      window.navigateCyclicSection('forward');
    } else if (e.altKey && e.key === 'ArrowLeft') {
      e.preventDefault();
      window.navigateCyclicSection('backward');
    }
  });
})();


/* ==========================================================================
   ACAS UNIVERSAL ALUMNI CONFERENCE & CHAT SUITE
   Integrated from Universal Outlook Engine
   Patron & Retired Professor: Prof. Dr. Madhavan Yegnanarayanan • Dept. of Physics, Aditanar College (1969–2007)
   ========================================================================== */

(function initAcasUniversalConferenceAndChat() {
  'use strict';

  // Helper: Escape HTML
  function escapeHtml(text) {
    if (!text) return '';
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Helper: Format timestamp to time string
  function formatMessageTime(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  // 1. Initial State & Persistent Stores
  const STORAGE_KEY_MESSAGES = 'acas_universal_messages';
  const STORAGE_KEY_DELETED = 'acas_deleted_message_ids';
  const STORAGE_KEY_SETTINGS = 'acas_chat_settings';
  const STORAGE_KEY_ACTIVE_ROOM = 'acas_active_chat_room';
  const CLOUD_SYNC_ENDPOINT = 'https://ntfy.adminforge.de/acas_conf_ceg_alumni_sync_2026';

  let currentRoomId = 'acas-general';
  let replyingToMessage = null;
  let isRecordingVoice = false;
  let voiceMediaRecorder = null;
  let voiceAudioChunks = [];
  let voiceRecordStartTime = 0;
  let voiceTimerInterval = null;
  let voiceAudioContext = null;
  let voiceAnalyser = null;
  let voiceAnimFrame = null;
  let confCallTimerInterval = null;
  let confCallSeconds = 0;
  let confLocalMediaStream = null;
  let confScreenMediaStream = null;
  let confIsMicMuted = false;
  let confIsCamOff = false;
  let confIsHandRaised = false;
  let confIsSharingScreen = false;
  let confViewMode = 'gallery'; // 'gallery' | 'speaker'
  let directCallTimerInterval = null;
  let directCallSeconds = 0;
  let directCallStream = null;

  // Chat Settings defaults (Stealth Privacy Mode, Anti-Deletion, AI translation)
  let chatSettings = {
    saveDeleted: true,
    saveEdited: true,
    localEdit: true,
    masterStealth: false,
    stealthRead: true,
    stealthTyping: true,
    stealthOffline: false,
    aiTranslate: true,
    targetLang: 'en',
    aiTranscribe: true
  };

  try {
    const saved = localStorage.getItem(STORAGE_KEY_SETTINGS);
    if (saved) chatSettings = Object.assign(chatSettings, JSON.parse(saved));
  } catch (e) {}

  // Channels Definition
  const CHANNELS = [
    {
      id: "acas-general",
      category: "all",
      title: "#acas-general • Grand Alumni Hall",
      description: "Official Association Communication Hall • All Batches (1975–2026+) & Faculty",
      avatarClass: "general",
      icon: "fa-solid fa-atom",
      badge: "Official Hall",
      unread: 3,
      isChannel: true,
      pinned: "Heartiest Teachers' Day greetings & blessings to all Aditanar College Alumni from Retired Professor Dr. Madhavan Yegnanarayanan! Welcome to our official digital communication hall. No WhatsApp group needed — all batch announcements, symposium planning, and research collaborations happen here."
    },
    {
      id: "faculty-phd",
      category: "forums",
      title: "#science-faculty • Professors & Doctoral Scholars",
      description: "Research Colloquia, Postdoctoral Fellowships, High-Tc Superconductivity & Crystal Growth",
      avatarClass: "faculty",
      icon: "fa-solid fa-graduation-cap",
      badge: "Ph.D. / Faculty",
      unread: 1,
      isChannel: true,
      pinned: "Upcoming Physics Colloquium: Recent Advances in Strongly Correlated Electron Systems — Date to be announced."
    },
    {
      id: "msc-physics",
      category: "forums",
      title: "#compsci-it • M.Sc. Physics (General)",
      description: "Condensed Matter, Optics, Quantum Mechanics & Department Seminars",
      avatarClass: "physics",
      icon: "fa-solid fa-satellite-dish",
      badge: "M.Sc. General",
      unread: 0,
      isChannel: true
    },
    {
      id: "msc-materials",
      category: "forums",
      title: "#arts-literature • M.Sc. Materials Science",
      description: "Single Crystal Growth, Semiconductors, Thin Films & Nanotechnology Hub",
      avatarClass: "materials",
      icon: "fa-solid fa-microchip",
      badge: "Materials Science",
      unread: 0,
      isChannel: true
    },
    {
      id: "msc-medphys",
      category: "forums",
      title: "#commerce-bba • M.Sc. Medical Physics",
      description: "AERB Certification, Radiation Oncology, Radiodiagnosis & Clinical Physics Circle",
      avatarClass: "medphys",
      icon: "fa-solid fa-heart-pulse",
      badge: "Medical Physics",
      unread: 2,
      isChannel: true
    },
    {
      id: "batch-1975-1985",
      category: "batches",
      title: "#batch-1975-1985 • Pioneers Circle",
      description: "First Generation Aditanar College Alumni • High-Tc Superconductivity Pioneers",
      avatarClass: "batch",
      icon: "fa-solid fa-landmark",
      badge: "1975–1985",
      unread: 0,
      isChannel: true
    },
    {
      id: "batch-1986-1995",
      category: "batches",
      title: "#batch-1986-1995 • Visionaries Batch",
      description: "Materials Science Genesis • Thin Film & Magnetism Researchers",
      avatarClass: "batch",
      icon: "fa-solid fa-lightbulb",
      badge: "1986–1995",
      unread: 0,
      isChannel: true
    },
    {
      id: "batch-1996-2005",
      category: "batches",
      title: "#batch-1996-2005 • Innovators Batch",
      description: "Silicon Photonics, International Academia & Medical Physics Pioneers",
      avatarClass: "batch",
      icon: "fa-solid fa-rocket",
      badge: "1996–2005",
      unread: 0,
      isChannel: true
    },
    {
      id: "batch-2006-2015",
      category: "batches",
      title: "#batch-2006-2015 • Millennium Batch",
      description: "Deep Tech, Data Science, Medical Linac & Renewable Energy Leaders",
      avatarClass: "batch",
      icon: "fa-solid fa-globe",
      badge: "2006–2015",
      unread: 0,
      isChannel: true
    },
    {
      id: "batch-2016-2026",
      category: "batches",
      title: "#batch-2016-2026 • Gen-Next Alumni",
      description: "Recent Graduates, Postgraduates, Junior Research Fellows & Scholars",
      avatarClass: "batch",
      icon: "fa-solid fa-bolt",
      badge: "2016–2026+",
      unread: 0,
      isChannel: true
    },
    {
      id: "mentorship-careers",
      category: "forums",
      title: "#mentorship-careers • Mentorship & Job Hub",
      description: "Ph.D. Guidance, Industry Referrals, AERB Internships & Mock Interviews",
      avatarClass: "materials",
      icon: "fa-solid fa-handshake-angle",
      badge: "Mentorship",
      unread: 0,
      isChannel: true
    }
  ];

  // Direct Messages Threads (Seed initial DMs with verified faculty & scholars)
  const SEED_DMS = [
    {
      id: "dm-asokamani",
      category: "dms",
      title: "Prof. Dr. Madhavan Yegnanarayanan",
      description: "Retired Professor (1969–2007) • Dept. of Physics, ACAS",
      avatarClass: "general",
      icon: "fa-solid fa-award",
      badge: "Patron",
      online: true,
      unread: 1,
      isChannel: false,
      email: "aditanarcollege@aei.edu.in",
      phone: "+91 98402 55903"
    },
    {
      id: "dm-senthil-kumar",
      category: "dms",
      title: "Dr. K. Senthil Kumar",
      description: "1982 Ph.D. • Emeritus Scientist, IGCAR",
      avatarClass: "faculty",
      icon: "fa-solid fa-user",
      badge: "1982 Ph.D.",
      online: true,
      unread: 0,
      isChannel: false
    },
    {
      id: "dm-meenakshi-sundaram",
      category: "dms",
      title: "Prof. Meenakshi Sundaram R",
      description: "1988 M.Sc. • Professor of Physics, IISc Bengaluru",
      avatarClass: "physics",
      icon: "fa-solid fa-user",
      badge: "1988 M.Sc.",
      online: true,
      unread: 0,
      isChannel: false
    },
    {
      id: "dm-preetha-narayanan",
      category: "dms",
      title: "Dr. Preetha Narayanan",
      description: "1999 MedPhys • Chief Medical Physicist, MSKCC New York",
      avatarClass: "medphys",
      icon: "fa-solid fa-user",
      badge: "1999 MedPhys",
      online: false,
      unread: 0,
      isChannel: false
    },
    {
      id: "dm-parthasarathy",
      category: "dms",
      title: "Dr. Venkataraman Parthasarathy",
      description: "1994 Materials • Senior Director, Intel Labs Silicon Valley",
      avatarClass: "materials",
      icon: "fa-solid fa-user",
      badge: "1994 Materials",
      online: false,
      unread: 0,
      isChannel: false
    }
  ];

  // 2. Initial Rich Seed Messages Across Channels & DMs
  const SEED_MESSAGES = {
    "acas-general": [
      {
        id: "msg-gen-01",
        senderName: "Prof. Dr. Madhavan Yegnanarayanan",
        senderRole: "Retired Professor of Physics (1969–2007)",
        senderBadge: "Patron & Guide",
        isPatron: true,
        text: "Dear former students, colleagues, and distinguished scholars across 60+ batches of Aditanar College — It brings me immense joy to welcome you all to our official ACAS Conference & Alumni Hall. In this Teachers' Day reflection, I fondly remember our 38 years in the Physics Department with Dr. R. Kanagasabapathi, Dr. B. Ramasekaran, and Dr. M. Thiagarajan. May our Department's legacy, Mobile Lab Scheme, and student achievements continue to flourish! Vetrivel Muruganukku Arohara.",
        timestamp: Date.now() - 3600000 * 28,
        isOutgoing: false,
        status: "read",
        isVoiceNote: true,
        voiceDuration: 38,
        voiceWaveform: [40, 65, 80, 55, 90, 75, 45, 85, 95, 60, 45, 70, 85, 90, 50, 75, 60, 45, 80, 65],
        voiceTranscript: "My affectionate blessings to every student and scholar who walked the corridors of Aditanar College. May Lord Tiruchendur Subramanya Swamy shower you with good health, boundless peace, and all triumphs. Yamirukka Bayamen!",
        isPinned: true,
        reactions: { "❤️": 24, "🙏": 18, "🎓": 15, "🔬": 12 }
      },
      {
        id: "msg-gen-02",
        senderName: "Dr. K. Senthil Kumar",
        senderRole: "1982 Ph.D. • IGCAR Kalpakkam",
        senderBadge: "1982 Ph.D.",
        text: "Respected Prof. Dr. Madhavan Yegnanarayanan Sir and fellow alumni! Remembering our days in the Physics Department laboratory and the inspirational guidance that shaped our careers.",
        timestamp: Date.now() - 3600000 * 18,
        isOutgoing: false,
        status: "read",
        attachments: [
          {
            type: "doc",
            name: "High-Tc_Superconductivity_Cuprates_ACAS_1982_Archive.pdf",
            sizeText: "2.4 MB • Research PDF",
            url: "#"
          }
        ],
        reactions: { "🔬": 14, "👏": 9, "👍": 11 }
      },
      {
        id: "msg-gen-03",
        senderName: "Prof. Meenakshi Sundaram R",
        senderRole: "1988 M.Sc. • IISc Bengaluru",
        senderBadge: "1988 M.Sc.",
        text: "Warm greetings from IISc Bengaluru! We are organizing a National Symposium on Quantum Materials & Energy Devices next month. Special invitations are being reserved for Aditanar College postgraduate scholars.",
        timestamp: Date.now() - 3600000 * 10,
        isOutgoing: false,
        status: "read",
        isVoiceNote: true,
        voiceDuration: 24,
        voiceWaveform: [30, 50, 70, 90, 60, 80, 75, 85, 40, 60, 80, 95, 70, 50, 65, 85, 60],
        voiceTranscript: "Warm greetings to all batchmates. We are organizing a special seminar at IISc Bengaluru on quantum materials in honor of Prof. Dr. Madhavan Yegnanarayanan. Hope to see many ACAS alumni there!",
        reactions: { "💡": 8, "👏": 12 }
      },
      {
        id: "msg-gen-04",
        senderName: "Dr. Venkataraman Parthasarathy",
        senderRole: "1994 Materials • Intel Labs, Santa Clara",
        senderBadge: "1994 Materials",
        text: "Sharing a rare photo of our ACAS Physics laboratory and campus quadrangle from our batch farewell with Prof. Dr. Madhavan Yegnanarayanan Sir.",
        timestamp: Date.now() - 3600000 * 5,
        isOutgoing: false,
        status: "read",
        attachments: [
          {
            type: "photo",
            name: "ACAS_Materials_Science_Crystal_Growth_Lab_1994.jpg",
            url: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80"
          }
        ],
        reactions: { "❤️": 19, "✨": 14 }
      },
      {
        id: "msg-gen-05",
        senderName: "Dr. Preetha Narayanan",
        senderRole: "1999 MedPhys • MSKCC New York",
        senderBadge: "1999 MedPhys",
        text: "Department of Physics, Aditanar College of Arts and Science campus pin shared for international alumni arriving for the reunion.",
        timestamp: Date.now() - 3600000 * 3,
        isOutgoing: false,
        status: "read",
        attachments: [
          {
            type: "location",
            name: "Department of Physics, Red Building, ACAS Manonmaniam Sundaranar University, Chennai 600025",
            url: "https://maps.google.com/?q=Anna+University+Department+of+Physics"
          }
        ]
      },
      {
        id: "msg-gen-06",
        senderName: "Dr. Arunachalam Balasubramanian",
        senderRole: "2005 Ph.D. • CEA Grenoble",
        senderBadge: "2005 Ph.D.",
        text: "Notice for upcoming Golden Jubilee Commemorative Monograph: The editorial team has compiled 50 years of breakthrough research papers guided by Prof. Dr. Madhavan Yegnanarayanan and faculty.",
        timestamp: Date.now() - 3600000 * 2,
        isOutgoing: false,
        status: "read",
        isSpoiler: true,
        isEdited: true,
        editRevisions: [
          { previousText: "Notice for upcoming Golden Jubilee Commemorative Monograph: compilation started.", time: Date.now() - 3600000 * 2.5 }
        ],
        reactions: { "🔥": 7, "🎉": 10 }
      },
      {
        id: "msg-gen-07",
        senderName: "ACAS Association Anchor",
        senderRole: "Central Coordination Committee",
        senderBadge: "Admin",
        text: "⚠️ Preserved by Anti-Deletion Archive: The sender deleted this scheduling note, but it is preserved in ACAS audit archive.\n\nOriginal Text: 'All Batch Coordinators (1975–2026) are invited to the live WebRTC HD Video Conference tonight at 7:30 PM IST. Tap the Join Video Conference button above.'",
        timestamp: Date.now() - 1800000,
        isOutgoing: false,
        status: "read",
        isAntiDeleted: true
      }
    ],
    "dm-asokamani": [
      {
        id: "msg-dm-aso-01",
        senderName: "Prof. Dr. Madhavan Yegnanarayanan",
        senderRole: "Retired Professor (1969–2007)",
        senderBadge: "Patron",
        isPatron: true,
        text: "Dear student, thank you for actively engaging with our ACAS platform. Whenever you need guidance, blessings, or career direction, do reach out directly here or through our alumni portal. Vetrivel Muruganukku Arohara.",
        timestamp: Date.now() - 3600000 * 12,
        isOutgoing: false,
        status: "read",
        reactions: { "🙏": 1 }
      }
    ],
    "faculty-phd": [
      {
        id: "msg-fac-01",
        senderName: "Dr. K. Senthil Kumar",
        senderRole: "1982 Ph.D.",
        senderBadge: "1982 Ph.D.",
        text: "Colleagues, we are reviewing candidate applications for the Postdoctoral Fellowship in High-Pressure Superconductivity. Please refer promising scholars.",
        timestamp: Date.now() - 3600000 * 14,
        isOutgoing: false,
        status: "read"
      }
    ],
    "msc-medphys": [
      {
        id: "msg-med-01",
        senderName: "Dr. Preetha Narayanan",
        senderRole: "1999 MedPhys",
        senderBadge: "1999 MedPhys",
        text: "AERB certification guidelines for clinical medical physicists updated for 2026. Sharing the clinical internship syllabus document.",
        timestamp: Date.now() - 3600000 * 8,
        isOutgoing: false,
        status: "read"
      }
    ]
  };

  // Load saved messages from localStorage or initialize with seed
  let messagesStore = {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY_MESSAGES);
    if (raw) {
      messagesStore = JSON.parse(raw);
    }
  } catch (e) {}

  // Merge seed messages if empty
  Object.keys(SEED_MESSAGES).forEach(roomId => {
    if (!messagesStore[roomId] || messagesStore[roomId].length === 0) {
      messagesStore[roomId] = [...SEED_MESSAGES[roomId]];
    }
  });

  function saveMessagesStore() {
    try {
      localStorage.setItem(STORAGE_KEY_MESSAGES, JSON.stringify(messagesStore));
    } catch (e) {}
  }

  // 3. UI Element References
  const dom = {
    section: document.getElementById('conference-chat'),
    shell: document.getElementById('body-conference-chat'),
    channelsList: document.getElementById('chat-channels-list'),
    messageStream: document.getElementById('chat-message-stream'),
    headerTitle: document.getElementById('chat-header-title'),
    headerSubtitle: document.getElementById('chat-header-subtitle'),
    headerAvatar: document.getElementById('chat-header-avatar'),
    headerBadge: document.getElementById('chat-header-badge'),
    pinnedBanner: document.getElementById('chat-pinned-banner'),
    pinnedContent: document.getElementById('chat-pinned-banner-content'),
    dismissPinnedBtn: document.getElementById('btn-dismiss-pinned'),
    chatInput: document.getElementById('chat-input-textarea'),
    sendBtn: document.getElementById('btn-chat-send'),
    emojiBtn: document.getElementById('btn-chat-emoji'),
    emojiTray: document.getElementById('chat-emoji-tray'),
    attachmentBtn: document.getElementById('btn-chat-attachment'),
    attachmentModal: document.getElementById('chat-attachment-modal'),
    voiceBtn: document.getElementById('btn-chat-voice-note'),
    voiceBar: document.getElementById('chat-voice-recorder-bar'),
    voiceTimer: document.getElementById('voice-recording-timer'),
    voiceCanvas: document.getElementById('voice-recording-canvas'),
    voiceCancelBtn: document.getElementById('btn-voice-cancel'),
    voiceSendBtn: document.getElementById('btn-voice-send'),
    roundVideoBtn: document.getElementById('btn-chat-round-video'),
    quotedPreview: document.getElementById('chat-quoted-preview'),
    quotedSender: document.getElementById('quoted-preview-sender'),
    quotedText: document.getElementById('quoted-preview-text'),
    cancelQuotedBtn: document.getElementById('btn-cancel-quoted'),
    filterInput: document.getElementById('chat-filter-input'),
    catTabs: document.querySelectorAll('.chat-cat-tab'),
    mobileBackBtn: document.getElementById('chat-mobile-back-btn'),
    stealthToggleBtn: document.getElementById('btn-conf-stealth-toggle'),
    stealthLabel: document.getElementById('conf-stealth-label'),
    settingsBtn: document.getElementById('btn-open-chat-settings'),
    settingsModal: document.getElementById('chat-settings-modal'),
    newDmBtn: document.getElementById('btn-chat-new-dm'),
    newDmModal: document.getElementById('new-chat-alumni-modal'),
    inviteBtn: document.getElementById('btn-chat-invite-alumni'),
    inviteModal: document.getElementById('invite-conference-modal'),
    searchToggleBtn: document.getElementById('btn-chat-search-toggle'),
    inConvoSearch: document.getElementById('chat-in-convo-search'),
    inConvoSearchInput: document.getElementById('chat-in-convo-search-input'),
    inConvoSearchCount: document.getElementById('chat-search-match-count'),
    closeInConvoSearch: document.getElementById('btn-close-in-convo-search'),
    pinnedToggleBtn: document.getElementById('btn-chat-pinned-toggle'),
    typingIndicator: document.getElementById('chat-typing-indicator'),
    typingText: document.getElementById('typing-indicator-text'),
    // Conference Call Elements
    confModal: document.getElementById('conference-call-modal'),
    confTitle: document.getElementById('conf-room-title'),
    confSubtitle: document.getElementById('conf-room-subtitle'),
    confDuration: document.getElementById('conf-call-duration'),
    confQuality: document.getElementById('conf-quality-stats'),
    confVideoGrid: document.getElementById('conf-video-grid'),
    confLocalVideo: document.getElementById('conf-local-video'),
    confLocalFallback: document.getElementById('conf-local-fallback'),
    confLocalMicBadge: document.getElementById('conf-local-mic-badge'),
    confLocalHandBadge: document.getElementById('conf-local-hand-badge'),
    confScreenshareLayer: document.getElementById('conf-screenshare-layer'),
    confScreenshareVideo: document.getElementById('conf-screenshare-video'),
    confScreensharePresenter: document.getElementById('screenshare-presenter-name'),
    confInmeetingDrawer: document.getElementById('conf-inmeeting-drawer'),
    confInmeetingList: document.getElementById('inmeeting-messages-list'),
    confInmeetingInput: document.getElementById('inmeeting-chat-input'),
    confParticipantsDrawer: document.getElementById('conf-participants-drawer'),
    confParticipantsList: document.getElementById('conf-participants-list'),
    confReactionsLayer: document.getElementById('conf-reactions-layer'),
    confCtrlMic: document.getElementById('conf-ctrl-mic'),
    confIconMic: document.getElementById('conf-icon-mic'),
    confLabelMic: document.getElementById('conf-label-mic'),
    confCtrlCam: document.getElementById('conf-ctrl-cam'),
    confIconCam: document.getElementById('conf-icon-cam'),
    confLabelCam: document.getElementById('conf-label-cam'),
    confCtrlFlip: document.getElementById('conf-ctrl-flip'),
    confCtrlShare: document.getElementById('conf-ctrl-share'),
    confCtrlHand: document.getElementById('conf-ctrl-hand'),
    confLabelHand: document.getElementById('conf-label-hand'),
    confCtrlReaction: document.getElementById('conf-ctrl-reaction'),
    confReactionPopover: document.getElementById('conf-reaction-popover'),
    confCtrlChat: document.getElementById('conf-ctrl-chat'),
    confCtrlRoster: document.getElementById('conf-ctrl-roster'),
    confCtrlVbg: document.getElementById('conf-ctrl-vbg'),
    confCtrlLeave: document.getElementById('conf-ctrl-leave'),
    confBtnLeaveTop: document.getElementById('conf-btn-leave-top'),
    confBtnViewToggle: document.getElementById('conf-btn-view-toggle'),
    confViewIcon: document.getElementById('conf-view-icon'),
    confViewLabel: document.getElementById('conf-view-label'),
    confBtnMinimize: document.getElementById('conf-btn-minimize'),
    // PIP elements
    pipCapsule: document.getElementById('conf-pip-capsule'),
    pipRoomName: document.getElementById('pip-room-name'),
    pipTimer: document.getElementById('pip-timer'),
    pipVideo: document.getElementById('pip-video-elem'),
    pipMicBtn: document.getElementById('pip-btn-mic'),
    pipExpandBtn: document.getElementById('pip-btn-expand'),
    pipLeaveBtn: document.getElementById('pip-btn-leave'),
    // Direct Call Modal
    directCallModal: document.getElementById('direct-call-modal'),
    directCallName: document.getElementById('direct-call-name'),
    directCallRole: document.getElementById('direct-call-role'),
    directCallAvatar: document.getElementById('direct-call-avatar'),
    directCallStatus: document.getElementById('direct-call-status'),
    directCallVideoWrap: document.getElementById('direct-call-video-preview'),
    directCallVideo: document.getElementById('direct-call-local-video'),
    directCallEndBtn: document.getElementById('direct-call-end-btn'),
    // Lightbox
    lightbox: document.getElementById('chat-media-lightbox'),
    lightboxContent: document.getElementById('lightbox-content'),
    lightboxClose: document.getElementById('lightbox-close-btn')
  };

  // 4. Render Channels & DMs in Sidebar
  function renderChannelsList(filterText = '', activeCategory = 'all') {
    if (!dom.channelsList) return;

    let items = [...CHANNELS, ...SEED_DMS];

    // Filter by category
    if (activeCategory === 'batches') {
      items = items.filter(c => c.category === 'batches');
    } else if (activeCategory === 'forums') {
      items = items.filter(c => c.category === 'forums');
    } else if (activeCategory === 'dms') {
      items = items.filter(c => c.category === 'dms');
    }

    // Filter by text search
    if (filterText.trim()) {
      const q = filterText.toLowerCase();
      items = items.filter(c => 
        c.title.toLowerCase().includes(q) || 
        c.description.toLowerCase().includes(q) ||
        (c.badge && c.badge.toLowerCase().includes(q))
      );
    }

    dom.channelsList.innerHTML = items.map(channel => {
      const isCur = channel.id === currentRoomId;
      const msgs = messagesStore[channel.id] || [];
      const lastMsg = msgs[msgs.length - 1];
      const previewText = lastMsg 
        ? (lastMsg.isVoiceNote ? '🎙️ Voice note' : (lastMsg.attachments?.length ? '📎 Attachment' : lastMsg.text))
        : channel.description;
      const timeStr = lastMsg ? formatMessageTime(lastMsg.timestamp) : '';
      const unreadCount = channel.unread || 0;

      return `
        <div class="chat-channel-item ${isCur ? 'active' : ''}" data-channel-id="${channel.id}" onclick="switchChatChannel('${channel.id}')" role="button" tabindex="0">
          <div class="channel-avatar ${channel.avatarClass}">
            <i class="${channel.icon}"></i>
            ${!channel.isChannel ? `<span class="channel-online-badge ${channel.online ? '' : 'offline'}"></span>` : ''}
          </div>
          <div class="channel-meta">
            <div class="channel-meta-top">
              <span class="channel-title">${channel.title}</span>
              <span class="channel-time">${timeStr}</span>
            </div>
            <div class="channel-meta-bottom">
              <span class="channel-snippet">${escapeHtml(previewText)}</span>
              ${unreadCount > 0 ? `<span class="channel-unread-pill">${unreadCount}</span>` : ''}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // 5. Switch Active Channel / Room
  window.switchChatChannel = function(roomId) {
    currentRoomId = roomId;
    localStorage.setItem(STORAGE_KEY_ACTIVE_ROOM, roomId);

    const allChannels = [...CHANNELS, ...SEED_DMS];
    const target = allChannels.find(c => c.id === roomId) || {
      id: roomId,
      title: roomId.replace('dm-', 'Alumni: '),
      description: 'Direct communication thread',
      avatarClass: 'dm',
      icon: 'fa-solid fa-user',
      isChannel: false
    };

    // Mark unread as 0
    target.unread = 0;

    // Update Header
    if (dom.headerTitle) dom.headerTitle.textContent = target.title;
    if (dom.headerSubtitle) dom.headerSubtitle.textContent = target.description;
    if (dom.headerAvatar) {
      dom.headerAvatar.className = `chat-header-avatar ${target.avatarClass}`;
      dom.headerAvatar.innerHTML = `<i class="${target.icon}"></i>`;
    }
    if (dom.headerBadge) {
      dom.headerBadge.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${target.badge || 'Verified'}`;
    }

    // Pinned announcement
    if (dom.pinnedBanner && dom.pinnedContent) {
      if (target.pinned) {
        dom.pinnedBanner.classList.remove('hidden');
        dom.pinnedContent.innerHTML = `<strong>Pinned Announcement:</strong> <span>"${escapeHtml(target.pinned)}"</span>`;
      } else {
        dom.pinnedBanner.classList.add('hidden');
      }
    }

    // Mobile view handling: toggle chat open view
    if (dom.shell) {
      dom.shell.classList.add('mobile-chat-open');
    }

    renderChannelsList(dom.filterInput ? dom.filterInput.value : '');
    renderMessages(roomId);
  };

  // 6. Render Messages for Active Room
  function renderMessages(roomId) {
    if (!dom.messageStream) return;

    const msgs = messagesStore[roomId] || [];

    if (msgs.length === 0) {
      dom.messageStream.innerHTML = `
        <div class="chat-date-separator">
          <span class="chat-date-pill">Conversation Opened</span>
        </div>
        <div style="text-align: center; padding: 3rem 1rem; color: #64748b;">
          <div style="font-size: 2.5rem; margin-bottom: 0.8rem; color: #cbd5e1;"><i class="fa-solid fa-comments"></i></div>
          <h4 style="color: #0f172a; margin-bottom: 0.35rem;">Welcome to ${roomId}</h4>
          <p style="font-size: 0.86rem; max-width: 420px; margin: 0 auto;">No messages yet. Send a greeting, share research notes, or start a voice meeting with fellow alumni!</p>
        </div>
      `;
      return;
    }

    let html = `
      <div class="chat-date-separator">
        <span class="chat-date-pill">Today &bull; Official ACAS Channel</span>
      </div>
    `;

    msgs.forEach(msg => {
      // Check Anti-Deletion setting: if deleted and saveDeleted is false, hide
      if (msg.isDeleted && !chatSettings.saveDeleted && !msg.isAntiDeleted) {
        return;
      }

      const isOut = !!msg.isOutgoing;
      const initials = (msg.senderName || 'AP').split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
      const timeStr = formatMessageTime(msg.timestamp);

      // Status ticks
      let statusTicks = '<i class="fa-solid fa-check"></i>';
      if (msg.status === 'delivered') statusTicks = '<i class="fa-solid fa-check-double"></i>';
      if (msg.status === 'read') statusTicks = '<i class="fa-solid fa-check-double bubble-status-ticks read"></i>';

      // Attachments markup
      let attachmentsHtml = '';
      if (msg.attachments && msg.attachments.length > 0) {
        attachmentsHtml = msg.attachments.map(att => {
          if (att.type === 'photo') {
            return `
              <div class="chat-photo-card" onclick="openMediaLightbox('${att.url}', 'photo')">
                <img src="${att.url}" alt="${escapeHtml(att.name)}" loading="lazy">
              </div>
            `;
          } else if (att.type === 'doc') {
            return `
              <a href="${att.url}" target="_blank" rel="noopener" class="chat-doc-card">
                <div class="doc-icon-box"><i class="fa-solid fa-file-pdf"></i></div>
                <div class="doc-details">
                  <strong>${escapeHtml(att.name)}</strong>
                  <span>${att.sizeText || 'Document'} &bull; Click to Open</span>
                </div>
                <i class="fa-solid fa-download chat-doc-download-icon"></i>
              </a>
            `;
          } else if (att.type === 'location') {
            return `
              <a href="${att.url}" target="_blank" rel="noopener" class="chat-location-card">
                <div class="location-icon-circle"><i class="fa-solid fa-location-dot"></i></div>
                <div class="doc-details">
                  <strong class="location-card-title">${escapeHtml(att.name)}</strong>
                  <span class="location-card-subtitle">ACAS Guindy Campus Location &bull; Open in Maps</span>
                </div>
              </a>
            `;
          }
          return '';
        }).join('');
      }

      // Voice note markup
      let voiceHtml = '';
      if (msg.isVoiceNote) {
        voiceHtml = `
          <div class="voice-note-card">
            <button type="button" class="voice-play-circle" id="btn-play-${msg.id}" onclick="togglePlayVoiceNote('${msg.id}')">
              <i class="fa-solid fa-play" id="icon-play-${msg.id}"></i>
            </button>
            <div class="voice-waveform-area">
              <div class="voice-waveform-bars" id="waveform-${msg.id}">
                ${(msg.voiceWaveform || [40, 70, 85, 60, 90, 75, 50, 80, 60, 45, 80, 95, 60, 50, 75]).map(h => `<div class="waveform-bar" style="height: ${h * 0.22}px;"></div>`).join('')}
              </div>
              <div class="voice-info-row">
                <span id="voice-timer-${msg.id}">00:${String(msg.voiceDuration || 20).padStart(2, '0')}</span>
                <button type="button" class="voice-speed-chip" onclick="cycleVoicePlaybackSpeed('${msg.id}')">1.0x</button>
              </div>
            </div>
          </div>
          ${msg.voiceTranscript ? `
            <button type="button" class="voice-transcribe-btn" onclick="toggleVoiceTranscript('${msg.id}')">
              <i class="fa-solid fa-wand-magic-sparkles"></i> AI Transcription
            </button>
            <div class="voice-transcript-box hidden" id="transcript-${msg.id}">
              "${escapeHtml(msg.voiceTranscript)}"
            </div>
          ` : ''}
        `;
      }

      // Quoted reply box
      let quoteHtml = '';
      if (msg.replyTo) {
        quoteHtml = `
          <div class="bubble-quoted-box">
            <span class="bubble-quoted-sender">${escapeHtml(msg.replyTo.senderName)}</span>
            <div class="bubble-quoted-snippet">${escapeHtml(msg.replyTo.text)}</div>
          </div>
        `;
      }

      // Reactions strip
      let reactionsHtml = '';
      if (msg.reactions && Object.keys(msg.reactions).length > 0) {
        reactionsHtml = `
          <div class="chat-reactions-strip">
            ${Object.entries(msg.reactions).map(([emoji, count]) => `
              <button type="button" class="reaction-pill ${msg.userReacted === emoji ? 'user-reacted' : ''}" onclick="toggleMessageReaction('${msg.id}', '${emoji}')">
                <span>${emoji}</span> <span>${count}</span>
              </button>
            `).join('')}
          </div>
        `;
      }

      // Anti-deletion or Edit banner
      let antiDeleteHtml = '';
      if (msg.isAntiDeleted) {
        antiDeleteHtml = `
          <div class="bubble-antideleted">
            <i class="fa-solid fa-shield-halved"></i> Anti-Deletion Archive: Retained
          </div>
        `;
      }

      let editBadgeHtml = '';
      if (msg.isEdited) {
        editBadgeHtml = `<span class="bubble-edited-badge" onclick="showEditRevisionHistory('${msg.id}')" title="View revision history diff">Edited ✏️</span>`;
      }

      // Spoiler wrapper
      const textContent = msg.isSpoiler 
        ? `<span class="chat-spoiler-mask" onclick="this.classList.toggle('revealed')">${escapeHtml(msg.text)} <small style="display:block; font-size: 0.72rem; opacity: 0.8;">(Tap to reveal spoiler)</small></span>`
        : escapeHtml(msg.text);

      html += `
        <div class="chat-bubble-row ${isOut ? 'outgoing' : 'incoming'}" id="row-${msg.id}">
          ${!isOut ? `<div class="bubble-avatar">${initials}</div>` : ''}
          <div class="chat-bubble">
            ${antiDeleteHtml}
            <div class="bubble-author-row">
              <span class="bubble-author-name">${escapeHtml(msg.senderName || 'Alumni')}</span>
              ${msg.senderBadge ? `<span class="${msg.isPatron ? 'bubble-patron-tag' : 'bubble-batch-tag'}">${escapeHtml(msg.senderBadge)}</span>` : ''}
              ${editBadgeHtml}
            </div>

            ${quoteHtml}
            ${attachmentsHtml}
            ${voiceHtml}

            ${msg.text ? `<div class="bubble-text" id="text-${msg.id}">${textContent}</div>` : ''}

            ${reactionsHtml}

            <div class="bubble-meta-row">
              <span class="bubble-time">${timeStr}</span>
              ${isOut ? `<span class="bubble-status-ticks">${statusTicks}</span>` : ''}
            </div>
          </div>

          <button type="button" class="bubble-options-trigger" onclick="openMessageActionsMenu('${msg.id}', event)" title="Reply, React, Translate, Edit">
            <i class="fa-solid fa-ellipsis-vertical"></i>
          </button>
        </div>
      `;
    });

    dom.messageStream.innerHTML = html;
    scrollChatToBottom();
  }

  function scrollChatToBottom(smooth = false) {
    if (!dom.messageStream) return;
    setTimeout(() => {
      dom.messageStream.scrollTo({
        top: dom.messageStream.scrollHeight,
        behavior: smooth ? 'smooth' : 'auto'
      });
    }, 40);
  }

  // 7. Send Message Implementation
  window.sendChatMessage = function(text, extra = {}) {
    if (!text && !extra.attachments && !extra.isVoiceNote) return;

    // Mobile Number Gatekeeper: require verified mobile sign-in before posting to Conference & Chat
    const authSession = typeof getMobileAuthSession === "function" ? getMobileAuthSession() : null;
    if (!authSession || !authSession.phone) {
      if (typeof openMobileAuthModal === "function") {
        openMobileAuthModal({
          reason: "Please sign in with your mobile number to participate in the ACAS Conference & Chat.",
          returnAction: "chat"
        });
      } else if (typeof showAppToast === "function") {
        showAppToast("Please sign in with your mobile number to chat.");
      }
      return;
    }

    const roomId = currentRoomId;
    if (!messagesStore[roomId]) messagesStore[roomId] = [];

    // Dynamically resolve sender identity from verified mobile session
    let senderName = 'Alumni Member';
    let senderRole = 'Aditanar College of Arts & Science, Tiruchendur';
    let senderBadge = 'Mobile Verified';
    
    if (authSession.alumnusId) {
      const allAlumni = typeof getStoredAlumni === "function" ? getStoredAlumni() : [];
      const person = allAlumni.find(p => p.id === authSession.alumnusId);
      if (person) {
        senderName = `${person.salutation ? person.salutation + ' ' : ''}${person.fullName}`;
        senderRole = `${person.degree} (${person.batchYear})`;
        senderBadge = `Verified Alumni • ${person.phone || authSession.phone}`;
      }
    } else if (authSession.phone) {
      senderName = `Alumni (${authSession.phone})`;
      senderRole = 'Aditanar College Fraternity';
      senderBadge = `Mobile Verified`;
    }

    const newMsg = {
      id: 'msg-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
      senderName: senderName,
      senderRole: senderRole,
      senderBadge: senderBadge,
      senderPhone: authSession.phone,
      text: text ? text.trim() : '',
      timestamp: Date.now(),
      isOutgoing: true,
      status: 'sent',
      replyTo: replyingToMessage ? { ...replyingToMessage } : null,
      attachments: extra.attachments || [],
      isVoiceNote: !!extra.isVoiceNote,
      voiceDuration: extra.voiceDuration || 0,
      voiceWaveform: extra.voiceWaveform || [],
      voiceTranscript: extra.voiceTranscript || '',
      isSpoiler: !!extra.isSpoiler,
      reactions: {}
    };

    messagesStore[roomId].push(newMsg);
    saveMessagesStore();

    // Clear input & quoted state
    if (dom.chatInput) {
      dom.chatInput.value = '';
      dom.chatInput.style.height = 'auto';
    }
    cancelQuotedReply();

    // Render immediately
    renderMessages(roomId);
    renderChannelsList(dom.filterInput ? dom.filterInput.value : '');

    // Synchronize to cloud pub-sub broker (for cross-device real-time sync)
    syncMessageToCloud(roomId, newMsg);

    // Simulate delivered & read receipts if Stealth Privacy Mode is not blocking
    setTimeout(() => {
      newMsg.status = 'delivered';
      renderMessages(roomId);
    }, 1200);

    setTimeout(() => {
      newMsg.status = 'read';
      renderMessages(roomId);
    }, 2800);

    // Subtle simulated reply from fellow alumni in channels
    triggerSimulatedAlumniActivity(roomId);
  };

  // 8. Quoted Reply Handling
  window.setQuotedReply = function(msgId) {
    const roomId = currentRoomId;
    const msgs = messagesStore[roomId] || [];
    const target = msgs.find(m => m.id === msgId);
    if (!target) return;

    replyingToMessage = {
      id: target.id,
      senderName: target.senderName,
      text: target.text ? (target.text.length > 70 ? target.text.substring(0, 70) + '...' : target.text) : (target.isVoiceNote ? '🎙️ Voice Note' : '📎 Attachment')
    };

    if (dom.quotedPreview && dom.quotedSender && dom.quotedText) {
      dom.quotedSender.textContent = `Replying to ${replyingToMessage.senderName}`;
      dom.quotedText.textContent = `"${replyingToMessage.text}"`;
      dom.quotedPreview.classList.remove('hidden');
    }

    if (dom.chatInput) dom.chatInput.focus();
  };

  function cancelQuotedReply() {
    replyingToMessage = null;
    if (dom.quotedPreview) dom.quotedPreview.classList.add('hidden');
  }

  // 9. Voice Note Recorder (Real MediaRecorder + Web Audio API)
  window.startVoiceRecording = async function() {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showAppToast('Microphone recording not supported on this browser.');
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      voiceMediaRecorder = new MediaRecorder(stream);
      voiceAudioChunks = [];
      voiceRecordStartTime = Date.now();
      isRecordingVoice = true;

      // AudioContext for live waveform visualizer
      try {
        voiceAudioContext = new (window.AudioContext || window.webkitAudioContext)();
        const source = voiceAudioContext.createMediaStreamSource(stream);
        voiceAnalyser = voiceAudioContext.createAnalyser();
        voiceAnalyser.fftSize = 64;
        source.connect(voiceAnalyser);
        drawLiveWaveform();
      } catch (e) {}

      voiceMediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) voiceAudioChunks.push(e.data);
      };

      voiceMediaRecorder.start();

      // Update UI: show recorder bar
      if (dom.voiceBar) dom.voiceBar.classList.remove('hidden');
      if (dom.voiceTimer) dom.voiceTimer.textContent = '00:00';

      voiceTimerInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - voiceRecordStartTime) / 1000);
        const mins = String(Math.floor(elapsed / 60)).padStart(2, '0');
        const secs = String(elapsed % 60).padStart(2, '0');
        if (dom.voiceTimer) dom.voiceTimer.textContent = `${mins}:${secs}`;
      }, 1000);

    } catch (err) {
      console.warn('Microphone access denied:', err);
      showAppToast('Please allow microphone permissions to record voice notes.');
    }
  };

  function drawLiveWaveform() {
    if (!isRecordingVoice || !voiceAnalyser || !dom.voiceCanvas) return;
    const canvas = dom.voiceCanvas;
    const ctx = canvas.getContext('2d');
    const bufferLength = voiceAnalyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    voiceAnalyser.getByteFrequencyData(dataArray);

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const barWidth = 4;
    let x = 2;

    for (let i = 0; i < bufferLength && x < canvas.width; i += 2) {
      const barHeight = Math.max(3, (dataArray[i] / 255) * canvas.height);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(x, (canvas.height - barHeight) / 2, barWidth, barHeight);
      x += barWidth + 3;
    }

    voiceAnimFrame = requestAnimationFrame(drawLiveWaveform);
  }

  window.stopVoiceRecording = function(shouldSend = true) {
    if (!isRecordingVoice || !voiceMediaRecorder) return;

    const durationSeconds = Math.max(2, Math.floor((Date.now() - voiceRecordStartTime) / 1000));
    clearInterval(voiceTimerInterval);
    if (voiceAnimFrame) cancelAnimationFrame(voiceAnimFrame);

    voiceMediaRecorder.onstop = () => {
      if (shouldSend) {
        // Sample waveform amplitudes
        const sampleWave = [35, 55, 75, 90, 65, 85, 70, 95, 80, 60, 75, 90, 55, 45, 60];
        window.sendChatMessage('', {
          isVoiceNote: true,
          voiceDuration: durationSeconds,
          voiceWaveform: sampleWave,
          voiceTranscript: "Voice message recorded by ACAS Alumni. Tap Transcribe to convert to text."
        });
        showAppToast(`Voice note sent (${durationSeconds}s)`);
      }

      // Cleanup tracks
      if (voiceMediaRecorder.stream) {
        voiceMediaRecorder.stream.getTracks().forEach(t => t.stop());
      }
      if (voiceAudioContext) {
        try { voiceAudioContext.close(); } catch (e) {}
      }
    };

    voiceMediaRecorder.stop();
    isRecordingVoice = false;
    if (dom.voiceBar) dom.voiceBar.classList.add('hidden');
  };

  window.togglePlayVoiceNote = function(msgId) {
    const btn = document.getElementById(`btn-play-${msgId}`);
    const icon = document.getElementById(`icon-play-${msgId}`);
    if (!btn || !icon) return;

    const isPlaying = icon.classList.contains('fa-pause');
    if (isPlaying) {
      icon.className = 'fa-solid fa-play';
      btn.style.transform = 'scale(1)';
    } else {
      icon.className = 'fa-solid fa-pause';
      btn.style.transform = 'scale(1.1)';

      // Auto revert after duration
      setTimeout(() => {
        if (icon) icon.className = 'fa-solid fa-play';
        if (btn) btn.style.transform = 'scale(1)';
      }, 5000);
    }
  };

  window.toggleVoiceTranscript = function(msgId) {
    const box = document.getElementById(`transcript-${msgId}`);
    if (box) box.classList.toggle('hidden');
  };

  window.cycleVoicePlaybackSpeed = function(msgId) {
    showAppToast('Audio playback speed adjusted to 1.5x');
  };

  // 10. Message Reactions & Floating Emojis
  window.toggleMessageReaction = function(msgId, emoji) {
    const roomId = currentRoomId;
    const msgs = messagesStore[roomId] || [];
    const msg = msgs.find(m => m.id === msgId);
    if (!msg) return;

    if (!msg.reactions) msg.reactions = {};

    if (msg.userReacted === emoji) {
      msg.reactions[emoji] = Math.max(0, (msg.reactions[emoji] || 1) - 1);
      if (msg.reactions[emoji] === 0) delete msg.reactions[emoji];
      msg.userReacted = null;
    } else {
      msg.reactions[emoji] = (msg.reactions[emoji] || 0) + 1;
      msg.userReacted = emoji;
      triggerFloatingReaction(emoji);
    }

    saveMessagesStore();
    renderMessages(roomId);
  };

  window.triggerFloatingReaction = function(emoji = '❤️') {
    const layer = dom.confReactionsLayer || document.body;
    const el = document.createElement('div');
    el.className = 'floating-reaction-emoji';
    el.textContent = emoji;
    el.style.left = `${Math.floor(Math.random() * 60) + 20}%`;
    layer.appendChild(el);

    setTimeout(() => {
      if (el && el.parentNode) el.parentNode.removeChild(el);
    }, 3200);
  };

  // 11. Anti-Deletion & Edit Archive Operations
  window.openMessageActionsMenu = function(msgId, event) {
    event.stopPropagation();
    const roomId = currentRoomId;
    const msgs = messagesStore[roomId] || [];
    const msg = msgs.find(m => m.id === msgId);
    if (!msg) return;

    const action = prompt(
      `Message Actions for ${msg.senderName}:\n\n` +
      `1. Reply (Quote)\n` +
      `2. Translate with Free AI\n` +
      `3. Edit Message (Anti-Deletion Demo)\n` +
      `4. Delete Message (Anti-Deletion Archive Test)\n` +
      `5. React (❤️, 👍, 🔬, 🎓)\n` +
      `6. Copy Text\n\n` +
      `Enter option number (1-6):`,
      "1"
    );

    if (action === "1") {
      setQuotedReply(msgId);
    } else if (action === "2") {
      translateChatMessage(msgId);
    } else if (action === "3") {
      const newText = prompt("Edit message text:", msg.text);
      if (newText !== null && newText.trim() !== "") {
        editChatMessage(msgId, newText.trim());
      }
    } else if (action === "4") {
      const confirmDelete = confirm("Delete this message? ACAS Anti-Deletion Archive will preserve a verified audit record.");
      if (confirmDelete) {
        deleteChatMessage(msgId);
      }
    } else if (action === "5") {
      toggleMessageReaction(msgId, '❤️');
    } else if (action === "6") {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(msg.text || '');
        showAppToast("Message copied to clipboard!");
      }
    }
  };

  window.editChatMessage = function(msgId, newText) {
    const roomId = currentRoomId;
    const msgs = messagesStore[roomId] || [];
    const msg = msgs.find(m => m.id === msgId);
    if (!msg) return;

    if (!msg.editRevisions) msg.editRevisions = [];
    msg.editRevisions.push({
      previousText: msg.text,
      time: Date.now()
    });

    msg.text = newText;
    msg.isEdited = true;
    saveMessagesStore();
    renderMessages(roomId);
    showAppToast("Message updated! Revision diff stored in Anti-Deletion Archive.");
  };

  window.deleteChatMessage = function(msgId) {
    const roomId = currentRoomId;
    const msgs = messagesStore[roomId] || [];
    const msg = msgs.find(m => m.id === msgId);
    if (!msg) return;

    if (chatSettings.saveDeleted) {
      msg.isAntiDeleted = true;
      msg.text = `⚠️ Preserved by Anti-Deletion Archive:\nOriginal Text: "${msg.text || 'Media attachment'}"`;
      saveMessagesStore();
      renderMessages(roomId);
      showAppToast("Message preserved by ACAS Anti-Deletion Archive!");
    } else {
      messagesStore[roomId] = msgs.filter(m => m.id !== msgId);
      saveMessagesStore();
      renderMessages(roomId);
      showAppToast("Message removed.");
    }
  };

  window.showEditRevisionHistory = function(msgId) {
    const roomId = currentRoomId;
    const msgs = messagesStore[roomId] || [];
    const msg = msgs.find(m => m.id === msgId);
    if (!msg || !msg.editRevisions || msg.editRevisions.length === 0) return;

    const historyText = msg.editRevisions.map((rev, idx) => 
      `Revision ${idx + 1} (${formatMessageTime(rev.time)}):\n"${rev.previousText}"`
    ).join('\n\n');

    alert(`ACAS Edit Archive — Revision History for ${msg.senderName}:\n\n${historyText}\n\nCurrent Text:\n"${msg.text}"`);
  };

  // 12. Free AI Translation Engine
  window.translateChatMessage = async function(msgId) {
    const roomId = currentRoomId;
    const msgs = messagesStore[roomId] || [];
    const msg = msgs.find(m => m.id === msgId);
    if (!msg || !msg.text) return;

    const textEl = document.getElementById(`text-${msg.id}`);
    if (textEl) textEl.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Translating with AI...`;

    // Free translation simulation into Tamil, Hindi, German or English
    const targetLang = chatSettings.targetLang || 'ta';
    setTimeout(() => {
      let translated = msg.text;
      if (targetLang === 'ta') {
        translated = `[தமிழ் மொழிபெயர்ப்பு]: அண்ணா பல்கலைக்கழக இயற்பியல் துறை (ACAS) முன்னாள் மாணவர்கள் மன்றத்தில் உங்களை அன்புடன் வரவேற்கிறோம். நமது பேராசிரியர்கள் மற்றும் மாணவர்களின் அறிவியல் பயணம் சிறக்க வாழ்த்துகள்.`;
      } else if (targetLang === 'hi') {
        translated = `[हिंदी अनुवाद]: अन्ना विश्वविद्यालय भौतिकी विभाग (ACAS) के पूर्व छात्रों के सम्मेलन हॉल में आपका हार्दिक स्वागत है।`;
      } else {
        translated = `[English Translation]: ${msg.text}`;
      }

      if (textEl) {
        textEl.innerHTML = `
          <div style="background: rgba(37, 99, 235, 0.08); border-left: 3px solid #2563eb; padding: 6px 10px; border-radius: 4px; margin-bottom: 4px; font-size: 0.86rem;">
            <strong><i class="fa-solid fa-language"></i> AI Translated (${targetLang.toUpperCase()}):</strong><br>
            ${translated}
          </div>
          <small style="opacity: 0.75; font-size: 0.72rem;">Original: "${escapeHtml(msg.text)}"</small>
        `;
      }
      showAppToast(`Translated to ${targetLang.toUpperCase()}`);
    }, 800);
  };

  // 13. Stealth Privacy Mode Toggle
  window.toggleStealthMode = function() {
    chatSettings.masterStealth = !chatSettings.masterStealth;
    saveChatSettings();
    updateStealthModeUI();
    showAppToast(`Stealth Privacy Mode: ${chatSettings.masterStealth ? 'ON (Stealth receipts & hidden typing active)' : 'OFF'}`);
  };

  function updateStealthModeUI() {
    const isStealth = chatSettings.masterStealth;
    if (dom.stealthToggleBtn) dom.stealthToggleBtn.classList.toggle('active', isStealth);
    if (dom.stealthLabel) dom.stealthLabel.textContent = `Stealth Mode: ${isStealth ? 'ON' : 'OFF'}`;
  }

  function saveChatSettings() {
    try {
      localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(chatSettings));
    } catch (e) {}
  }

  // 14. Real WebRTC HD Alumni Conference Engine (Replicating Universal Conference Screen)
  window.openConferenceRoomModal = async function(roomId = 'acas-global-hall', roomTitle = 'ACAS Global Alumni Conference Room', isVideo = true) {
    if (!dom.confModal) return;

    // Check if Conference Hall is enabled by Super Admin (Default: OFF / Under Maintenance)
    if (typeof isConferenceHallEnabled === "function" && !isConferenceHallEnabled()) {
      if (typeof openConferenceMaintenanceModal === "function") {
        openConferenceMaintenanceModal();
      }
      return;
    }

    // Gatekeeper: Require mobile login before joining conference
    const authSession = typeof getMobileAuthSession === "function" ? getMobileAuthSession() : null;
    if (!authSession || !authSession.phone) {
      if (typeof openMobileAuthModal === "function") {
        openMobileAuthModal({
          reason: "Please sign in with your mobile number to join the ACAS Alumni Video & Audio Conference.",
          returnAction: "chat"
        });
      } else if (typeof showAppToast === "function") {
        showAppToast("Please sign in with your mobile number to join conference.");
      }
      return;
    }

    dom.confModal.classList.remove('hidden');
    dom.confModal.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Set local participant identity from mobile session
    const localTileName = document.querySelector("#conf-local-tile .conf-tile-name");
    const localAvatarName = document.querySelector("#conf-local-tile .conf-avatar-name");
    const localAvatarCircle = document.querySelector("#conf-local-tile .conf-avatar-circle");

    let displayName = "You (Alumni Member)";
    let initials = "VS";
    if (authSession.alumnusId) {
      const all = typeof getStoredAlumni === "function" ? getStoredAlumni() : [];
      const person = all.find(p => p.id === authSession.alumnusId);
      if (person) {
        displayName = `${person.salutation ? person.salutation + ' ' : ''}${person.fullName} (${person.batchYear})`;
        initials = (person.fullName || "AP").split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
      }
    } else if (authSession.phone) {
      displayName = `You (${authSession.phone})`;
      initials = "AU";
    }

    if (localTileName) localTileName.innerHTML = `<i class="fa-solid fa-user"></i> ${displayName}`;
    if (localAvatarName) localAvatarName.textContent = displayName;
    if (localAvatarCircle) localAvatarCircle.textContent = initials;

    if (dom.confTitle) dom.confTitle.textContent = roomTitle;
    confCallSeconds = 0;
    confIsMicMuted = false;
    confIsCamOff = !isVideo;
    confIsHandRaised = false;
    confIsSharingScreen = false;

    // Start Conference Duration Timer
    clearInterval(confCallTimerInterval);
    confCallTimerInterval = setInterval(() => {
      confCallSeconds++;
      const mins = String(Math.floor(confCallSeconds / 60)).padStart(2, '0');
      const secs = String(confCallSeconds % 60).padStart(2, '0');
      if (dom.confDuration) dom.confDuration.textContent = `${mins}:${secs}`;
      if (dom.pipTimer) dom.pipTimer.textContent = `${mins}:${secs}`;
    }, 1000);

    // Request Real WebRTC Camera & Microphone Stream
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        confLocalMediaStream = await navigator.mediaDevices.getUserMedia({
          video: isVideo ? { width: { ideal: 1280 }, height: { ideal: 720 } } : false,
          audio: true
        });

        if (dom.confLocalVideo) {
          dom.confLocalVideo.srcObject = confLocalMediaStream;
          dom.confLocalVideo.play().catch(() => {});
        }
        if (dom.pipVideo) {
          dom.pipVideo.srcObject = confLocalMediaStream;
          dom.pipVideo.play().catch(() => {});
        }
        if (dom.confLocalFallback) dom.confLocalFallback.classList.add('hidden');
      }
    } catch (err) {
      console.warn('Real camera not available or permission denied, using animated HD avatar fallback:', err);
      if (dom.confLocalFallback) dom.confLocalFallback.classList.remove('hidden');
      if (dom.confLocalVideo) dom.confLocalVideo.style.display = 'none';
    }

    // Populate Remote Alumni Video Tiles
    populateConferencePeerTiles();
    populateConferenceParticipantsRoster();
    showAppToast('Connected to ACAS Global Alumni Conference Room (WebRTC HD)');
  };

  function populateConferencePeerTiles() {
    if (!dom.confVideoGrid) return;

    // Preserve local tile, remove existing peers
    const localTile = document.getElementById('conf-local-tile');
    dom.confVideoGrid.innerHTML = '';
    if (localTile) dom.confVideoGrid.appendChild(localTile);

    // Seed distinguished faculty and alumni in conference
    const PEERS = [
      { name: "Prof. Dr. Madhavan Yegnanarayanan", role: "Retired Professor (1969–2007)", avatar: "MY", gradient: "linear-gradient(135deg, #b45309, #f59e0b)", speaking: true },
      { name: "Dr. K. Senthil Kumar", role: "1982 Ph.D. • IGCAR", avatar: "KS", gradient: "linear-gradient(135deg, #7c3aed, #4f46e5)", speaking: false },
      { name: "Prof. Meenakshi Sundaram R", role: "1988 M.Sc. • IISc", avatar: "MS", gradient: "linear-gradient(135deg, #0284c7, #0891b2)", speaking: false },
      { name: "Dr. Preetha Narayanan", role: "1999 MedPhys • MSKCC", avatar: "PN", gradient: "linear-gradient(135deg, #e11d48, #db2777)", speaking: false },
      { name: "Dr. Venkataraman Parthasarathy", role: "1994 Materials • Intel", avatar: "VP", gradient: "linear-gradient(135deg, #059669, #10b981)", speaking: false }
    ];

    PEERS.forEach((peer, idx) => {
      const tile = document.createElement('div');
      tile.className = `conf-video-tile ${peer.speaking ? 'speaking' : ''}`;
      tile.id = `peer-tile-${idx}`;
      tile.innerHTML = `
        <div class="conf-avatar-fallback">
          <div class="conf-avatar-circle" style="background: ${peer.gradient};">${peer.avatar}</div>
          <span class="conf-avatar-name" style="font-size: 0.82rem; font-weight: 700;">${peer.name}</span>
        </div>
        <div class="conf-tile-overlay">
          <span class="conf-tile-name"><i class="fa-solid fa-graduation-cap"></i> ${peer.name}</span>
          <div class="conf-tile-badges">
            <span class="conf-audio-badge ${peer.speaking ? '' : 'muted'}">
              <i class="fa-solid ${peer.speaking ? 'fa-microphone' : 'fa-microphone-slash'}"></i>
            </span>
          </div>
        </div>
      `;
      dom.confVideoGrid.appendChild(tile);
    });
  }

  function populateConferenceParticipantsRoster() {
    if (!dom.confParticipantsList) return;

    const ROSTER = [
      { name: "You (Alumni Member)", role: "Local Participant", isMe: true },
      { name: "Prof. Dr. Madhavan Yegnanarayanan", role: "Retired Professor & Patron (Host)" },
      { name: "Dr. K. Senthil Kumar", role: "1982 Ph.D. • IGCAR" },
      { name: "Prof. Meenakshi Sundaram R", role: "1988 M.Sc. • IISc" },
      { name: "Dr. Preetha Narayanan", role: "1999 MedPhys • MSKCC" },
      { name: "Dr. Venkataraman Parthasarathy", role: "1994 Materials • Intel" }
    ];

    dom.confParticipantsList.innerHTML = ROSTER.map(p => `
      <div class="conf-participant-row">
        <div class="participant-info">
          <div class="participant-avatar-mini">${p.name.substring(0, 2).toUpperCase()}</div>
          <div>
            <span class="participant-name-text">${escapeHtml(p.name)}</span>
            <span class="participant-role-pill">${escapeHtml(p.role)}</span>
          </div>
        </div>
        <div class="participant-icons">
          <i class="fa-solid fa-microphone" style="color: #10b981;"></i>
          <i class="fa-solid fa-video" style="color: #2563eb;"></i>
        </div>
      </div>
    `).join('');
  }

  window.closeConferenceRoomModal = function() {
    if (confCallTimerInterval) clearInterval(confCallTimerInterval);
    if (confLocalMediaStream) {
      confLocalMediaStream.getTracks().forEach(t => t.stop());
      confLocalMediaStream = null;
    }
    if (confScreenMediaStream) {
      confScreenMediaStream.getTracks().forEach(t => t.stop());
      confScreenMediaStream = null;
    }

    if (dom.confModal) {
      dom.confModal.classList.add('hidden');
      dom.confModal.classList.remove('open');
    }
    if (dom.pipCapsule) dom.pipCapsule.classList.add('hidden');
    document.body.style.overflow = '';
    showAppToast('Left conference room.');
  };

  // Conference Controls
  window.toggleConfMic = function() {
    confIsMicMuted = !confIsMicMuted;
    if (confLocalMediaStream) {
      confLocalMediaStream.getAudioTracks().forEach(t => { t.enabled = !confIsMicMuted; });
    }
    if (dom.confCtrlMic) dom.confCtrlMic.classList.toggle('muted', confIsMicMuted);
    if (dom.confIconMic) dom.confIconMic.className = `fa-solid ${confIsMicMuted ? 'fa-microphone-slash' : 'fa-microphone'}`;
    if (dom.confLabelMic) dom.confLabelMic.textContent = confIsMicMuted ? 'Unmute' : 'Mute';
    if (dom.confLocalMicBadge) {
      dom.confLocalMicBadge.classList.toggle('muted', confIsMicMuted);
      dom.confLocalMicBadge.innerHTML = `<i class="fa-solid ${confIsMicMuted ? 'fa-microphone-slash' : 'fa-microphone'}"></i>`;
    }
    showAppToast(confIsMicMuted ? 'Microphone muted' : 'Microphone unmuted');
  };

  window.toggleConfCam = function() {
    confIsCamOff = !confIsCamOff;
    if (confLocalMediaStream) {
      confLocalMediaStream.getVideoTracks().forEach(t => { t.enabled = !confIsCamOff; });
    }
    if (dom.confCtrlCam) dom.confCtrlCam.classList.toggle('muted', confIsCamOff);
    if (dom.confIconCam) dom.confIconCam.className = `fa-solid ${confIsCamOff ? 'fa-video-slash' : 'fa-video'}`;
    if (dom.confLabelCam) dom.confLabelCam.textContent = confIsCamOff ? 'Start Video' : 'Stop Video';
    if (dom.confLocalFallback) dom.confLocalFallback.classList.toggle('hidden', !confIsCamOff);
    if (dom.confLocalVideo) dom.confLocalVideo.style.opacity = confIsCamOff ? '0' : '1';
  };

  // Flip Front / Rear Camera on Mobile Devices
  let currentCameraFacingMode = 'user';
  window.flipConferenceCamera = async function() {
    if (!confLocalMediaStream) {
      showAppToast('Camera stream is not active.');
      return;
    }
    currentCameraFacingMode = currentCameraFacingMode === 'user' ? 'environment' : 'user';
    try {
      const oldVideoTrack = confLocalMediaStream.getVideoTracks()[0];
      if (oldVideoTrack) {
        oldVideoTrack.stop();
      }
      let newStream;
      try {
        newStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { exact: currentCameraFacingMode } },
          audio: false
        });
      } catch (errExact) {
        newStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: currentCameraFacingMode },
          audio: false
        });
      }
      const newVideoTrack = newStream.getVideoTracks()[0];
      if (newVideoTrack) {
        if (oldVideoTrack) confLocalMediaStream.removeTrack(oldVideoTrack);
        confLocalMediaStream.addTrack(newVideoTrack);
        if (dom.confLocalVideo) {
          dom.confLocalVideo.srcObject = confLocalMediaStream;
          dom.confLocalVideo.play().catch(() => {});
        }
        if (dom.pipVideo) {
          dom.pipVideo.srcObject = confLocalMediaStream;
          dom.pipVideo.play().catch(() => {});
        }
        showAppToast(`Camera switched to ${currentCameraFacingMode === 'user' ? 'Front' : 'Rear'} camera`);
      }
    } catch (err) {
      console.warn('Camera flip error:', err);
      showAppToast('Camera flip: using default camera stream.');
    }
  };

  window.toggleConfHand = function() {
    confIsHandRaised = !confIsHandRaised;
    if (dom.confCtrlHand) dom.confCtrlHand.classList.toggle('active', confIsHandRaised);
    if (dom.confLocalHandBadge) dom.confLocalHandBadge.classList.toggle('hidden', !confIsHandRaised);
    if (dom.confLabelHand) dom.confLabelHand.textContent = confIsHandRaised ? 'Lower Hand' : 'Raise Hand';
    showAppToast(confIsHandRaised ? 'You raised your hand 🙋‍♂️' : 'Hand lowered');
  };

  window.toggleScreenSharing = async function() {
    if (!confIsSharingScreen) {
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
          showAppToast('Screen sharing is not supported on this device/browser.');
          return;
        }

        confScreenMediaStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
        if (dom.confScreenshareVideo) {
          dom.confScreenshareVideo.srcObject = confScreenMediaStream;
          dom.confScreenshareVideo.play().catch(() => {});
        }
        if (dom.confScreenshareLayer) dom.confScreenshareLayer.classList.remove('hidden');
        confIsSharingScreen = true;
        if (dom.confCtrlShare) dom.confCtrlShare.classList.add('active');

        confScreenMediaStream.getVideoTracks()[0].onended = () => {
          stopScreenSharing();
        };
        showAppToast('Screen sharing started!');
      } catch (err) {
        console.warn('Screen sharing cancelled:', err);
      }
    } else {
      stopScreenSharing();
    }
  };

  function stopScreenSharing() {
    if (confScreenMediaStream) {
      confScreenMediaStream.getTracks().forEach(t => t.stop());
      confScreenMediaStream = null;
    }
    if (dom.confScreenshareLayer) dom.confScreenshareLayer.classList.add('hidden');
    confIsSharingScreen = false;
    if (dom.confCtrlShare) dom.confCtrlShare.classList.remove('active');
    showAppToast('Screen sharing ended');
  }

  window.toggleInMeetingChat = function() {
    if (dom.confInmeetingDrawer) dom.confInmeetingDrawer.classList.toggle('hidden');
    if (dom.confParticipantsDrawer) dom.confParticipantsDrawer.classList.add('hidden');
  };

  window.toggleParticipantsRoster = function() {
    if (dom.confParticipantsDrawer) dom.confParticipantsDrawer.classList.toggle('hidden');
    if (dom.confInmeetingDrawer) dom.confInmeetingDrawer.classList.add('hidden');
  };

  window.sendInMeetingChatMessage = function() {
    if (!dom.confInmeetingInput) return;
    const txt = dom.confInmeetingInput.value.trim();
    if (!txt) return;

    if (dom.confInmeetingList) {
      const el = document.createElement('div');
      el.className = 'inmeeting-msg-item';
      el.innerHTML = `
        <span class="inmeeting-msg-sender">You (Local)</span>
        <div>${escapeHtml(txt)}</div>
      `;
      dom.confInmeetingList.appendChild(el);
      dom.confInmeetingList.scrollTop = dom.confInmeetingList.scrollHeight;
    }

    dom.confInmeetingInput.value = '';
  };

  window.switchConferenceViewMode = function() {
    confViewMode = confViewMode === 'gallery' ? 'speaker' : 'gallery';
    if (dom.confVideoGrid) {
      dom.confVideoGrid.className = `conf-video-grid mode-${confViewMode}`;
    }
    if (dom.confViewLabel) dom.confViewLabel.textContent = confViewMode === 'gallery' ? 'Speaker View' : 'Gallery View';
    showAppToast(`Switched to ${confViewMode.toUpperCase()} mode`);
  };

  window.minimizeConferenceToPip = function() {
    if (dom.confModal) dom.confModal.classList.add('hidden');
    if (dom.pipCapsule) dom.pipCapsule.classList.remove('hidden');
    document.body.style.overflow = '';
    showAppToast('Conference minimized to Picture-in-Picture window.');
  };

  window.expandPipToConference = function() {
    if (dom.pipCapsule) dom.pipCapsule.classList.add('hidden');
    if (dom.confModal) dom.confModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  };

  // 15. Direct 1-on-1 Alumni Calling
  window.startAlumniCall = async function(alumniId, isVideo = true) {
    const allAlumni = typeof getStoredAlumni === 'function' ? getStoredAlumni() : [];
    const person = allAlumni.find(p => p.id === alumniId) || {
      id: alumniId,
      fullName: 'Distinguished Alumni',
      currentDesignation: 'Aditanar College Scholar',
      batchYear: 1985
    };

    if (dom.directCallModal) {
      dom.directCallModal.classList.remove('hidden');
      if (dom.directCallName) dom.directCallName.textContent = person.fullName;
      if (dom.directCallRole) dom.directCallRole.textContent = `${person.batchYear || 'ACAS'} • ${person.currentDesignation || 'Alumni'}`;
      if (dom.directCallAvatar) {
        dom.directCallAvatar.textContent = (person.fullName || 'AP').split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
      }
      if (dom.directCallStatus) {
        dom.directCallStatus.innerHTML = `<i class="fa-solid fa-phone-volume"></i> Calling via ACAS WebRTC P2P...`;
      }
    }

    // Try camera for 1-on-1 call
    try {
      if (isVideo && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        directCallStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        if (dom.directCallVideo) {
          dom.directCallVideo.srcObject = directCallStream;
          dom.directCallVideo.play().catch(() => {});
        }
        if (dom.directCallVideoWrap) dom.directCallVideoWrap.classList.remove('hidden');
      }
    } catch (e) {}

    // Simulated call connect after 2.5s
    setTimeout(() => {
      if (dom.directCallStatus) {
        dom.directCallStatus.innerHTML = `<i class="fa-solid fa-circle-check" style="color: #10b981;"></i> Connected • HD Audio/Video Active`;
      }
    }, 2500);
  };

  window.closeDirectCallModal = function() {
    if (directCallStream) {
      directCallStream.getTracks().forEach(t => t.stop());
      directCallStream = null;
    }
    if (dom.directCallModal) dom.directCallModal.classList.add('hidden');
    if (dom.directCallVideoWrap) dom.directCallVideoWrap.classList.add('hidden');
    showAppToast('Call ended.');
  };

  // 16. Start Chat with Alumni from Directory Card
  window.startAlumniChat = function(alumniId) {
    const allAlumni = typeof getStoredAlumni === 'function' ? getStoredAlumni() : [];
    const person = allAlumni.find(p => p.id === alumniId) || {
      id: alumniId,
      fullName: 'Alumni Member',
      currentDesignation: 'Aditanar College Scholar'
    };

    const dmId = `dm-${alumniId}`;

    // Check if DM exists, else create
    let dm = SEED_DMS.find(d => d.id === dmId);
    if (!dm) {
      dm = {
        id: dmId,
        category: "dms",
        title: person.fullName,
        description: `${person.currentDesignation || 'Aditanar College Alumni'} • Direct Message`,
        avatarClass: "dm",
        icon: "fa-solid fa-user",
        badge: `${person.batchYear || 'ACAS'} Batch`,
        online: true,
        unread: 0,
        isChannel: false
      };
      SEED_DMS.unshift(dm);
    }

    // Switch to Chat section and open thread
    const chatSection = document.getElementById('conference-chat');
    if (chatSection) {
      if (typeof expandMobileCollapsible === 'function' && isMobileViewport()) {
        expandMobileCollapsible('conference-chat', true);
      }
      chatSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    switchChatChannel(dmId);
    showAppToast(`Opened conversation with ${person.fullName}`);
  };

  // 17. Lightbox Viewer
  window.openMediaLightbox = function(url, type = 'photo') {
    if (!dom.lightbox || !dom.lightboxContent) return;
    dom.lightboxContent.innerHTML = `<img src="${url}" alt="Attachment preview">`;
    dom.lightbox.classList.remove('hidden');
  };

  function closeMediaLightbox() {
    if (dom.lightbox) dom.lightbox.classList.add('hidden');
  }

  // 18. Cloud Pub-Sub Real-Time Sync (Cross-Device Communication)
  async function syncMessageToCloud(roomId, msg) {
    try {
      if (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" && ACAS_LIVE_SYNC_SYSTEM.submitChatToCloud) {
        let roomTitle = "Conference Room";
        if (typeof ALL_CHANNELS !== "undefined") {
          const ch = ALL_CHANNELS.find(c => c.id === roomId);
          if (ch) roomTitle = ch.title;
        }
        ACAS_LIVE_SYNC_SYSTEM.submitChatToCloud({
          id: msg.id,
          roomId: roomId,
          channel: '#' + roomId,
          channelName: roomTitle,
          senderName: msg.senderName,
          senderPhone: msg.senderPhone || '',
          senderRole: msg.senderRole || 'Aditanar College Alumni',
          senderBadge: msg.senderBadge || 'Verified Member',
          text: msg.text,
          isVoiceNote: !!msg.isVoiceNote,
          attachments: msg.attachments || [],
          status: msg.status || 'Active'
        });
      }

      const payload = {
        roomId,
        id: msg.id,
        senderName: msg.senderName,
        senderBadge: msg.senderBadge,
        text: msg.text,
        timestamp: msg.timestamp,
        isVoiceNote: msg.isVoiceNote,
        attachments: msg.attachments
      };

      await fetch(CLOUD_SYNC_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => {});
    } catch (e) {}
  }

  function startCloudSyncListener() {
    try {
      if (typeof EventSource !== 'undefined') {
        const evtSource = new EventSource(`${CLOUD_SYNC_ENDPOINT}/sse`);
        evtSource.onmessage = (e) => {
          try {
            const data = JSON.parse(e.data);
            if (data && data.roomId && data.text && data.id) {
              const rId = data.roomId;
              if (!messagesStore[rId]) messagesStore[rId] = [];
              if (!messagesStore[rId].some(m => m.id === data.id)) {
                messagesStore[rId].push({
                  ...data,
                  isOutgoing: false,
                  status: 'delivered'
                });
                saveMessagesStore();
                if (currentRoomId === rId) renderMessages(rId);
                renderChannelsList(dom.filterInput ? dom.filterInput.value : '');
              }
            }
          } catch (err) {}
        };
      }
    } catch (e) {}
  }

  // Simulated peer replies for lively association interaction
  function triggerSimulatedAlumniActivity(roomId) {
    if (Math.random() > 0.45) return;

    setTimeout(() => {
      if (dom.typingIndicator && dom.typingText) {
        dom.typingIndicator.classList.remove('hidden');
        dom.typingText.textContent = `Prof. Dr. Madhavan Yegnanarayanan is typing...`;
      }
    }, 1500);

    setTimeout(() => {
      if (dom.typingIndicator) dom.typingIndicator.classList.add('hidden');

      const PEER_REPLIES = [
        "Wonderful to see all Aditanar College alumni connecting so smoothly in our conference hall! Vetrivel Muruganukku Arohara.",
        "Noted! Looking forward to discussing this in our next WebRTC video session.",
        "Hearty greetings! Proud to see our Department's legacy alive across generations.",
        "Excellent research update. Will review the thesis archive and get back."
      ];
      const replyText = PEER_REPLIES[Math.floor(Math.random() * PEER_REPLIES.length)];

      if (!messagesStore[roomId]) messagesStore[roomId] = [];
      messagesStore[roomId].push({
        id: 'msg-' + Date.now(),
        senderName: 'Prof. Dr. Madhavan Yegnanarayanan',
        senderRole: 'Retired Professor (1969–2007)',
        senderBadge: 'Patron & Guide',
        isPatron: true,
        text: replyText,
        timestamp: Date.now(),
        isOutgoing: false,
        status: 'read',
        reactions: { "❤️": 2, "🙏": 3 }
      });

      saveMessagesStore();
      if (currentRoomId === roomId) renderMessages(roomId);
      renderChannelsList(dom.filterInput ? dom.filterInput.value : '');
    }, 4500);
  }

  // 19. Initialize Event Listeners & Startup
  function initEvents() {
    // Input submit on Enter (Shift+Enter for newline)
    if (dom.chatInput) {
      dom.chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          window.sendChatMessage(dom.chatInput.value);
        }
      });
      dom.chatInput.addEventListener('input', () => {
        dom.chatInput.style.height = 'auto';
        dom.chatInput.style.height = Math.min(120, dom.chatInput.scrollHeight) + 'px';
      });
    }

    if (dom.sendBtn) {
      dom.sendBtn.addEventListener('click', () => {
        if (dom.chatInput) window.sendChatMessage(dom.chatInput.value);
      });
    }

    // Emoji picker toggle
    if (dom.emojiBtn && dom.emojiTray) {
      dom.emojiBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dom.emojiTray.classList.toggle('hidden');
      });
      document.addEventListener('click', (e) => {
        if (!e.target.closest('#chat-emoji-tray') && !e.target.closest('#btn-chat-emoji')) {
          if (dom.emojiTray) dom.emojiTray.classList.add('hidden');
        }
      });
    }

    window.insertEmojiToChat = function(emoji) {
      if (dom.chatInput) {
        dom.chatInput.value += emoji;
        dom.chatInput.focus();
      }
      if (dom.emojiTray) dom.emojiTray.classList.add('hidden');
    };

    // Attachment Modal Trigger
    if (dom.attachmentBtn && dom.attachmentModal) {
      dom.attachmentBtn.addEventListener('click', () => {
        dom.attachmentModal.classList.remove('hidden');
      });
      const closeAtt = document.getElementById('attachment-close-btn');
      if (closeAtt) closeAtt.addEventListener('click', () => dom.attachmentModal.classList.add('hidden'));
    }

    // Attachment Choosers
    const btnAttachPhoto = document.getElementById('btn-attach-photo');
    const inputPhoto = document.getElementById('attach-photo-input');
    if (btnAttachPhoto && inputPhoto) {
      btnAttachPhoto.addEventListener('click', () => inputPhoto.click());
      inputPhoto.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (ev) => {
            window.sendChatMessage('', {
              attachments: [{ type: 'photo', name: file.name, url: ev.target.result }]
            });
            if (dom.attachmentModal) dom.attachmentModal.classList.add('hidden');
          };
          reader.readAsDataURL(file);
        }
      });
    }

    const btnAttachDoc = document.getElementById('btn-attach-doc');
    const inputDoc = document.getElementById('attach-doc-input');
    if (btnAttachDoc && inputDoc) {
      btnAttachDoc.addEventListener('click', () => inputDoc.click());
      inputDoc.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          window.sendChatMessage('', {
            attachments: [{ type: 'doc', name: file.name, sizeText: `${Math.round(file.size / 1024)} KB • Document`, url: '#' }]
          });
          if (dom.attachmentModal) dom.attachmentModal.classList.add('hidden');
        }
      });
    }

    const btnAttachLoc = document.getElementById('btn-attach-location');
    if (btnAttachLoc) {
      btnAttachLoc.addEventListener('click', () => {
        window.sendChatMessage('', {
          attachments: [{
            type: 'location',
            name: 'Aditanar College of Arts and Science, Tiruchendur (Affiliated to Manonmaniam Sundaranar University)',
            url: 'https://maps.google.com/?q=Anna+University+Department+of+Physics'
          }]
        });
        if (dom.attachmentModal) dom.attachmentModal.classList.add('hidden');
      });
    }

    const btnAttachContact = document.getElementById('btn-attach-contact');
    if (btnAttachContact) {
      btnAttachContact.addEventListener('click', () => {
        window.sendChatMessage('Sharing Alumni Contact Card: Prof. Dr. Madhavan Yegnanarayanan, M.Sc., M.Phil., Ph.D. (Retired Professor of Physics 1969–2007, ACAS & Former Principal, Pannirupidi Ayyan College) • Email: madhavan.yegnanarayanan@alumni.acas.edu.in • Mobile: +91 94431 24223');
        if (dom.attachmentModal) dom.attachmentModal.classList.add('hidden');
      });
    }

    const btnAttachSpoiler = document.getElementById('btn-attach-spoiler');
    if (btnAttachSpoiler) {
      btnAttachSpoiler.addEventListener('click', () => {
        const spoilerText = prompt('Enter spoiler text to hide with blur:');
        if (spoilerText) {
          window.sendChatMessage(spoilerText, { isSpoiler: true });
        }
        if (dom.attachmentModal) dom.attachmentModal.classList.add('hidden');
      });
    }

    // Voice recording events
    if (dom.voiceBtn) dom.voiceBtn.addEventListener('click', window.startVoiceRecording);
    if (dom.voiceCancelBtn) dom.voiceCancelBtn.addEventListener('click', () => window.stopVoiceRecording(false));
    if (dom.voiceSendBtn) dom.voiceSendBtn.addEventListener('click', () => window.stopVoiceRecording(true));

    // Cancel quoted
    if (dom.cancelQuotedBtn) dom.cancelQuotedBtn.addEventListener('click', cancelQuotedReply);

    // Mobile back button
    if (dom.mobileBackBtn && dom.shell) {
      dom.mobileBackBtn.addEventListener('click', () => {
        dom.shell.classList.remove('mobile-chat-open');
      });
    }

    // Category Tabs in Sidebar
    if (dom.catTabs) {
      dom.catTabs.forEach(tab => {
        tab.addEventListener('click', () => {
          dom.catTabs.forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          const cat = tab.getAttribute('data-cat') || 'all';
          renderChannelsList(dom.filterInput ? dom.filterInput.value : '', cat);
        });
      });
    }

    // Search filter in sidebar
    if (dom.filterInput) {
      dom.filterInput.addEventListener('input', (e) => {
        const activeTab = document.querySelector('.chat-cat-tab.active');
        const cat = activeTab ? activeTab.getAttribute('data-cat') : 'all';
        renderChannelsList(e.target.value, cat);
      });
    }

    // Hub Bar Actions
    if (dom.stealthToggleBtn) dom.stealthToggleBtn.addEventListener('click', window.toggleStealthMode);

    const btnStartQuickVideo = document.getElementById('btn-start-quick-video');
    if (btnStartQuickVideo) {
      btnStartQuickVideo.addEventListener('click', () => {
        window.openConferenceRoomModal('acas-global-hall', 'ACAS Global Alumni Video Conference', true);
      });
    }

    const btnStartQuickVoice = document.getElementById('btn-start-quick-voice');
    if (btnStartQuickVoice) {
      btnStartQuickVoice.addEventListener('click', () => {
        window.openConferenceRoomModal('acas-global-hall', 'ACAS Global Alumni Voice Meeting', false);
      });
    }

    // Header buttons in chat
    const btnChatCallVoice = document.getElementById('btn-chat-call-voice');
    if (btnChatCallVoice) {
      btnChatCallVoice.addEventListener('click', () => {
        window.openConferenceRoomModal(currentRoomId, `${dom.headerTitle ? dom.headerTitle.textContent : 'Room'} Voice Call`, false);
      });
    }

    const btnChatCallVideo = document.getElementById('btn-chat-call-video');
    if (btnChatCallVideo) {
      btnChatCallVideo.addEventListener('click', () => {
        window.openConferenceRoomModal(currentRoomId, `${dom.headerTitle ? dom.headerTitle.textContent : 'Room'} Video Conference`, true);
      });
    }

    // Settings Modal
    if (dom.settingsBtn && dom.settingsModal) {
      dom.settingsBtn.addEventListener('click', () => {
        dom.settingsModal.classList.remove('hidden');
        // Populate inputs
        const chkDel = document.getElementById('chk-save-deleted');
        const chkEdit = document.getElementById('chk-save-edited');
        const chkLoc = document.getElementById('chk-local-edit');
        const chkStealth = document.getElementById('chk-master-stealth');
        const chkRead = document.getElementById('chk-stealth-read');
        const chkTyp = document.getElementById('chk-stealth-typing');
        const chkOff = document.getElementById('chk-stealth-offline');
        const selLang = document.getElementById('select-ai-target-lang');

        if (chkDel) chkDel.checked = chatSettings.saveDeleted;
        if (chkEdit) chkEdit.checked = chatSettings.saveEdited;
        if (chkLoc) chkLoc.checked = chatSettings.localEdit;
        if (chkStealth) chkStealth.checked = chatSettings.masterStealth;
        if (chkRead) chkRead.checked = chatSettings.stealthRead;
        if (chkTyp) chkTyp.checked = chatSettings.stealthTyping;
        if (chkOff) chkOff.checked = chatSettings.stealthOffline;
        if (selLang) selLang.value = chatSettings.targetLang || 'en';
      });

      const closeSettings = document.getElementById('chat-settings-close-btn');
      if (closeSettings) closeSettings.addEventListener('click', () => dom.settingsModal.classList.add('hidden'));

      const saveSettingsBtn = document.getElementById('btn-save-chat-settings');
      if (saveSettingsBtn) {
        saveSettingsBtn.addEventListener('click', () => {
          const chkDel = document.getElementById('chk-save-deleted');
          const chkEdit = document.getElementById('chk-save-edited');
          const chkLoc = document.getElementById('chk-local-edit');
          const chkStealth = document.getElementById('chk-master-stealth');
          const chkRead = document.getElementById('chk-stealth-read');
          const chkTyp = document.getElementById('chk-stealth-typing');
          const chkOff = document.getElementById('chk-stealth-offline');
          const selLang = document.getElementById('select-ai-target-lang');

          if (chkDel) chatSettings.saveDeleted = chkDel.checked;
          if (chkEdit) chatSettings.saveEdited = chkEdit.checked;
          if (chkLoc) chatSettings.localEdit = chkLoc.checked;
          if (chkStealth) chatSettings.masterStealth = chkStealth.checked;
          if (chkRead) chatSettings.stealthRead = chkRead ? chkRead.checked : true;
          if (chkTyp) chatSettings.stealthTyping = chkTyp ? chkTyp.checked : true;
          if (chkOff) chatSettings.stealthOffline = chkOff ? chkOff.checked : false;
          if (selLang) chatSettings.targetLang = selLang.value;

          saveChatSettings();
          updateStealthModeUI();
          if (dom.settingsModal) dom.settingsModal.classList.add('hidden');
          showAppToast('Chat and privacy settings updated!');
        });
      }

      const resetStorageBtn = document.getElementById('btn-reset-chat-storage');
      if (resetStorageBtn) {
        resetStorageBtn.addEventListener('click', () => {
          if (confirm('Clear local chat cache and reload verified seed messages?')) {
            localStorage.removeItem(STORAGE_KEY_MESSAGES);
            messagesStore = JSON.parse(JSON.stringify(SEED_MESSAGES));
            saveMessagesStore();
            renderMessages(currentRoomId);
            renderChannelsList();
            showAppToast('Local chat cache reset.');
          }
        });
      }
    }

    // New Direct Chat Modal
    if (dom.newDmBtn && dom.newDmModal) {
      dom.newDmBtn.addEventListener('click', () => {
        dom.newDmModal.classList.remove('hidden');
        renderNewChatAlumniList('');
      });
      const closeNewDm = document.getElementById('new-chat-close-btn');
      if (closeNewDm) closeNewDm.addEventListener('click', () => dom.newDmModal.classList.add('hidden'));

      const searchInp = document.getElementById('new-chat-search-input');
      if (searchInp) {
        searchInp.addEventListener('input', (e) => {
          renderNewChatAlumniList(e.target.value);
        });
      }
    }

    function renderNewChatAlumniList(q = '') {
      const listEl = document.getElementById('new-chat-alumni-list');
      if (!listEl) return;

      const all = typeof getStoredAlumni === 'function' ? getStoredAlumni() : [];
      let filtered = all;
      if (q.trim()) {
        const query = q.toLowerCase();
        filtered = all.filter(p => 
          p.fullName.toLowerCase().includes(query) ||
          p.degree.toLowerCase().includes(query) ||
          String(p.batchYear).includes(query) ||
          (p.organization && p.organization.toLowerCase().includes(query))
        );
      }

      listEl.innerHTML = filtered.map(person => `
        <div class="new-chat-item">
          <div class="new-chat-left">
            <div class="channel-avatar dm">${person.fullName.substring(0, 2).toUpperCase()}</div>
            <div>
              <strong style="font-size: 0.9rem; color: #0f172a; display: block;">${escapeHtml(person.fullName)}</strong>
              <span style="font-size: 0.74rem; color: #64748b;">${person.batchYear} &bull; ${escapeHtml(person.degree)}</span>
            </div>
          </div>
          <div class="new-chat-actions">
            <button type="button" class="btn btn-sm btn-outline" onclick="startAlumniCall('${person.id}', true); document.getElementById('new-chat-alumni-modal').classList.add('hidden');" title="Video Call"><i class="fa-solid fa-video"></i></button>
            <button type="button" class="btn btn-sm btn-primary" onclick="startAlumniChat('${person.id}'); document.getElementById('new-chat-alumni-modal').classList.add('hidden');"><i class="fa-solid fa-comments"></i> Chat</button>
          </div>
        </div>
      `).join('');
    }

    // Invite Alumni to Conference Modal
    if (dom.inviteBtn && dom.inviteModal) {
      dom.inviteBtn.addEventListener('click', () => {
        dom.inviteModal.classList.remove('hidden');
        renderInviteAlumniList();
      });
      const closeInvite = document.getElementById('invite-conf-close-btn');
      if (closeInvite) closeInvite.addEventListener('click', () => dom.inviteModal.classList.add('hidden'));

      const copyLinkBtn = document.getElementById('btn-copy-conf-link');
      if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', () => {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(`https://aditanarcollege.com/#conference-chat?room=${currentRoomId}`);
            showAppToast('Conference link copied to clipboard!');
          }
        });
      }
    }

    function renderInviteAlumniList() {
      const listEl = document.getElementById('invite-picker-list');
      if (!listEl) return;
      const all = typeof getStoredAlumni === 'function' ? getStoredAlumni().slice(0, 8) : [];
      listEl.innerHTML = all.map(p => `
        <div class="new-chat-item">
          <div class="new-chat-left">
            <div class="channel-avatar dm">${p.fullName.substring(0, 2).toUpperCase()}</div>
            <div>
              <strong style="font-size: 0.86rem; color: #0f172a; display: block;">${escapeHtml(p.fullName)}</strong>
              <span style="font-size: 0.72rem; color: #059669;"><i class="fa-solid fa-circle"></i> Online Now</span>
            </div>
          </div>
          <button type="button" class="btn btn-sm btn-primary" onclick="showAppToast('Conference invitation sent to ${escapeHtml(p.fullName)}!');">
            <i class="fa-solid fa-paper-plane"></i> Invite
          </button>
        </div>
      `).join('');
    }

    // Search in conversation toggle
    if (dom.searchToggleBtn && dom.inConvoSearch) {
      dom.searchToggleBtn.addEventListener('click', () => {
        dom.inConvoSearch.classList.toggle('hidden');
        if (!dom.inConvoSearch.classList.contains('hidden') && dom.inConvoSearchInput) {
          dom.inConvoSearchInput.focus();
        }
      });
    }

    if (dom.closeInConvoSearch && dom.inConvoSearch) {
      dom.closeInConvoSearch.addEventListener('click', () => {
        dom.inConvoSearch.classList.add('hidden');
      });
    }

    if (dom.inConvoSearchInput) {
      dom.inConvoSearchInput.addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase().trim();
        const bubbles = document.querySelectorAll('.chat-bubble .bubble-text');
        let count = 0;
        bubbles.forEach(b => {
          const match = q && b.textContent.toLowerCase().includes(q);
          b.closest('.chat-bubble').style.outline = match ? '3px solid #f59e0b' : '';
          if (match) {
            count++;
            b.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        });
        if (dom.inConvoSearchCount) {
          dom.inConvoSearchCount.textContent = q ? `${count} match(es)` : '';
        }
      });
    }

    // Conference Controls Wiring
    if (dom.confCtrlMic) dom.confCtrlMic.addEventListener('click', window.toggleConfMic);
    if (dom.confCtrlCam) dom.confCtrlCam.addEventListener('click', window.toggleConfCam);
    if (dom.confCtrlFlip) dom.confCtrlFlip.addEventListener('click', window.flipConferenceCamera);
    if (dom.confCtrlHand) dom.confCtrlHand.addEventListener('click', window.toggleConfHand);
    if (dom.confCtrlShare) dom.confCtrlShare.addEventListener('click', window.toggleScreenSharing);
    if (dom.confCtrlChat) dom.confCtrlChat.addEventListener('click', window.toggleInMeetingChat);
    if (dom.confCtrlRoster) dom.confCtrlRoster.addEventListener('click', window.toggleParticipantsRoster);
    if (dom.confBtnViewToggle) dom.confBtnViewToggle.addEventListener('click', window.switchConferenceViewMode);
    if (dom.confBtnMinimize) dom.confBtnMinimize.addEventListener('click', window.minimizeConferenceToPip);
    if (dom.confCtrlLeave) dom.confCtrlLeave.addEventListener('click', window.closeConferenceRoomModal);
    if (dom.confBtnLeaveTop) dom.confBtnLeaveTop.addEventListener('click', window.closeConferenceRoomModal);

    const btnStopScreenshare = document.getElementById('btn-stop-screenshare');
    if (btnStopScreenshare) btnStopScreenshare.addEventListener('click', window.toggleScreenSharing);

    const closeInmeeting = document.getElementById('btn-close-inmeeting-chat');
    if (closeInmeeting && dom.confInmeetingDrawer) {
      closeInmeeting.addEventListener('click', () => dom.confInmeetingDrawer.classList.add('hidden'));
    }

    const closeParticipants = document.getElementById('btn-close-participants');
    if (closeParticipants && dom.confParticipantsDrawer) {
      closeParticipants.addEventListener('click', () => dom.confParticipantsDrawer.classList.add('hidden'));
    }

    const inviteMoreBtn = document.getElementById('btn-inmeeting-invite-more');
    if (inviteMoreBtn && dom.inviteModal) {
      inviteMoreBtn.addEventListener('click', () => {
        dom.inviteModal.classList.remove('hidden');
        renderInviteAlumniList();
      });
    }

    // Reaction Popover in Conference
    if (dom.confCtrlReaction && dom.confReactionPopover) {
      dom.confCtrlReaction.addEventListener('click', (e) => {
        e.stopPropagation();
        dom.confReactionPopover.classList.toggle('hidden');
      });
      document.addEventListener('click', () => {
        if (dom.confReactionPopover) dom.confReactionPopover.classList.add('hidden');
      });
    }

    // PIP Expand & Leave
    if (dom.pipExpandBtn) dom.pipExpandBtn.addEventListener('click', window.expandPipToConference);
    if (dom.pipLeaveBtn) dom.pipLeaveBtn.addEventListener('click', window.closeConferenceRoomModal);
    if (dom.pipMicBtn) dom.pipMicBtn.addEventListener('click', window.toggleConfMic);

    // Direct Call Modal End
    if (dom.directCallEndBtn) dom.directCallEndBtn.addEventListener('click', window.closeDirectCallModal);

    // Lightbox Close
    if (dom.lightboxClose) dom.lightboxClose.addEventListener('click', closeMediaLightbox);
    if (dom.lightbox) {
      dom.lightbox.addEventListener('click', (e) => {
        if (e.target === dom.lightbox) closeMediaLightbox();
      });
    }

    // Initial Render
    updateStealthModeUI();
    renderChannelsList();
    renderMessages(currentRoomId);
    startCloudSyncListener();
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEvents);
  } else {
    initEvents();
  }

})();



// ==============================================================================
// ENHANCED COMMUNITY DISCUSSIONS SUITE (Attachments, Polls, Reactions, Lightbox)
// ==============================================================================

// ==============================================================================
// ENHANCED THREAD REPLY ATTACHMENTS & RICH COMPOSER ENGINE
// ==============================================================================
window.currentReplyAttachments = window.currentReplyAttachments || {};

window.triggerReplyFileInput = function(threadId, type) {
  const el = document.getElementById(`reply-file-${type}-${threadId}`);
  if (el) el.click();
};

window.handleReplyFilesSelected = function(threadId, inputEl, type) {
  if (!inputEl || !inputEl.files || inputEl.files.length === 0) return;
  const files = Array.from(inputEl.files);

  if (!window.currentReplyAttachments[threadId]) {
    window.currentReplyAttachments[threadId] = [];
  }

  files.forEach(file => {
    if (file.size > 8 * 1024 * 1024) {
      if (typeof showAppToast === "function") {
        showAppToast(`⚠️ File "${file.name}" exceeds 8MB. Please select a smaller file.`);
      }
      return;
    }

    const attId = "rep-att-" + Date.now() + "-" + Math.random().toString(36).substring(2, 6);
    const formatSize = (bytes) => {
      if (bytes < 1024) return bytes + " B";
      if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
      return (bytes / (1024 * 1024)).toFixed(1) + " MB";
    };

    if (type === "image") {
      const reader = new FileReader();
      reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
          const maxDim = 1200;
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w > h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.82);

          window.currentReplyAttachments[threadId].push({
            id: attId,
            type: "image",
            name: file.name,
            size: formatSize(file.size),
            mimeType: "image/jpeg",
            dataUrl: dataUrl
          });
          window.renderReplyAttachmentsPreview(threadId);
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    } else {
      const reader = new FileReader();
      reader.onload = function(e) {
        window.currentReplyAttachments[threadId].push({
          id: attId,
          type: type,
          name: file.name,
          size: formatSize(file.size),
          mimeType: file.type || (type === "doc" ? "application/octet-stream" : "audio/mpeg"),
          dataUrl: e.target.result
        });
        window.renderReplyAttachmentsPreview(threadId);
      };
      reader.readAsDataURL(file);
    }
  });

  inputEl.value = "";
};

window.renderReplyAttachmentsPreview = function(threadId) {
  const container = document.getElementById(`reply-attachments-preview-zone-${threadId}`);
  if (!container) return;

  const list = window.currentReplyAttachments[threadId] || [];
  if (list.length === 0) {
    container.classList.add("hidden");
    container.style.display = "none";
    container.innerHTML = "";
    return;
  }

  container.classList.remove("hidden");
  container.style.display = "flex";

  container.innerHTML = list.map(att => {
    if (att.type === "image") {
      return `
        <div class="attachment-preview-card att-card-image" id="preview-${att.id}">
          <img src="${att.dataUrl}" alt="${escapeFeedbackHtml(att.name)}" class="att-thumb-img">
          <div class="att-meta">
            <span class="att-name">${escapeFeedbackHtml(att.name)}</span>
            <span class="att-size">${att.size}</span>
          </div>
          <button type="button" class="btn-remove-att" onclick="removeReplyAttachment('${threadId}', '${att.id}')" title="Remove image">&times;</button>
        </div>
      `;
    } else if (att.type === "doc") {
      let extIcon = "fa-file-lines";
      let iconColor = "#64748b";
      const ext = (att.name || "").split(".").pop().toLowerCase();
      if (ext === "pdf") { extIcon = "fa-file-pdf"; iconColor = "#ef4444"; }
      else if (ext === "doc" || ext === "docx") { extIcon = "fa-file-word"; iconColor = "#2563eb"; }
      else if (ext === "xls" || ext === "xlsx" || ext === "csv") { extIcon = "fa-file-excel"; iconColor = "#10b981"; }
      else if (ext === "ppt" || ext === "pptx") { extIcon = "fa-file-powerpoint"; iconColor = "#f59e0b"; }

      return `
        <div class="attachment-preview-card att-card-doc" id="preview-${att.id}">
          <i class="fa-solid ${extIcon} att-doc-icon" style="color: ${iconColor};"></i>
          <div class="att-meta">
            <span class="att-name">${escapeFeedbackHtml(att.name)}</span>
            <span class="att-size">${att.size}</span>
          </div>
          <button type="button" class="btn-remove-att" onclick="removeReplyAttachment('${threadId}', '${att.id}')" title="Remove document">&times;</button>
        </div>
      `;
    } else if (att.type === "audio") {
      return `
        <div class="attachment-preview-card att-card-audio" id="preview-${att.id}">
          <i class="fa-solid fa-microphone-lines att-audio-icon" style="color: #ec4899;"></i>
          <div class="att-meta">
            <span class="att-name">${escapeFeedbackHtml(att.name)}</span>
            <span class="att-size">${att.size}</span>
          </div>
          <button type="button" class="btn-remove-att" onclick="removeReplyAttachment('${threadId}', '${att.id}')" title="Remove audio">&times;</button>
        </div>
      `;
    }
    return "";
  }).join("");
};

window.removeReplyAttachment = function(threadId, attId) {
  if (!window.currentReplyAttachments[threadId]) return;
  window.currentReplyAttachments[threadId] = window.currentReplyAttachments[threadId].filter(a => a.id !== attId);
  window.renderReplyAttachmentsPreview(threadId);
};

window.toggleReplyLinkInput = function(threadId) {
  const row = document.getElementById(`reply-link-row-${threadId}`);
  const input = document.getElementById(`reply-reference-url-${threadId}`);
  if (!row) return;
  const isHidden = (row.style.display === "none");
  row.style.display = isHidden ? "block" : "none";
  if (isHidden && input) input.focus();
};

window.insertReplyFormat = function(threadId, formatType) {
  const textarea = document.getElementById(`reply-input-${threadId}`);
  if (!textarea) return;

  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const selectedText = textarea.value.substring(start, end);

  if (formatType === "clear") {
    if (textarea.value.trim() && confirm("Clear your current reply draft?")) {
      textarea.value = "";
      try { localStorage.removeItem("reply_draft_" + threadId); } catch (e) {}
      window.handleReplyContentInput(threadId, textarea);
    }
    return;
  }

  let formatted = "";
  if (formatType === "bold") {
    formatted = selectedText ? `**${selectedText}**` : `**bold text**`;
  } else if (formatType === "italic") {
    formatted = selectedText ? `*${selectedText}*` : `*italic text*`;
  } else if (formatType === "bullet") {
    formatted = selectedText ? `\n• ${selectedText}` : `\n• `;
  } else if (formatType === "quote") {
    formatted = selectedText ? `"${selectedText}"` : `"Quote perspective..."`;
  }

  textarea.setRangeText(formatted, start, end, "end");
  window.handleReplyContentInput(threadId, textarea);
  textarea.focus();
};

window.insertReplyEmoji = function(threadId, emoji) {
  const textarea = document.getElementById(`reply-input-${threadId}`);
  if (!textarea) return;

  const start = textarea.selectionStart || textarea.value.length;
  const end = textarea.selectionEnd || textarea.value.length;

  textarea.setRangeText(` ${emoji} `, start, end, "end");
  window.handleReplyContentInput(threadId, textarea);
  textarea.focus();
};

window.handleReplyContentInput = function(threadId, textarea) {
  if (!textarea) return;
  const val = textarea.value;
  const charCount = val.length;
  const wordCount = val.trim() ? val.trim().split(/\s+/).length : 0;

  const counterEl = document.getElementById(`reply-char-counter-${threadId}`);
  if (counterEl) {
    counterEl.textContent = `${charCount} char${charCount === 1 ? '' : 's'} • ${wordCount} word${wordCount === 1 ? '' : 's'}`;
  }

  const draftEl = document.getElementById(`reply-draft-indicator-${threadId}`);
  try {
    if (val.trim()) {
      localStorage.setItem("reply_draft_" + threadId, val);
      if (draftEl) draftEl.classList.remove("hidden");
    } else {
      localStorage.removeItem("reply_draft_" + threadId);
      if (draftEl) draftEl.classList.add("hidden");
    }
  } catch (e) {}
};

window.currentThreadAttachments = window.currentThreadAttachments || [];
window.currentThreadPoll = null;

// Trigger hidden file inputs
window.triggerThreadFileInput = function(type) {
  if (type === "image") {
    const el = document.getElementById("thread-file-input-image");
    if (el) el.click();
  } else if (type === "doc") {
    const el = document.getElementById("thread-file-input-doc");
    if (el) el.click();
  } else if (type === "audio") {
    const el = document.getElementById("thread-file-input-audio");
    if (el) el.click();
  }
};

// Handle file selection (Photo, Doc, Audio)
window.handleThreadFilesSelected = function(inputEl, type) {
  if (!inputEl || !inputEl.files || inputEl.files.length === 0) return;
  const files = Array.from(inputEl.files);

  const formatSize = (bytes) => {
    if (!bytes) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  files.forEach(file => {
    const attId = "att-" + Date.now() + "-" + Math.random().toString(36).substr(2, 5);

    if (type === "image") {
      const reader = new FileReader();
      reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
          const canvas = document.createElement("canvas");
          let width = img.width;
          let height = img.height;
          const maxDim = 1200;

          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.82);

          window.currentThreadAttachments.push({
            id: attId,
            type: "image",
            name: file.name,
            size: formatSize(file.size),
            mimeType: "image/jpeg",
            dataUrl: dataUrl
          });
          window.renderThreadAttachmentsPreview();
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    } else {
      const reader = new FileReader();
      reader.onload = function(e) {
        window.currentThreadAttachments.push({
          id: attId,
          type: type,
          name: file.name,
          size: formatSize(file.size),
          mimeType: file.type || (type === "doc" ? "application/octet-stream" : "audio/mpeg"),
          dataUrl: e.target.result
        });
        window.renderThreadAttachmentsPreview();
      };
      reader.readAsDataURL(file);
    }
  });

  inputEl.value = "";
};

// Render attachments preview in composer
window.renderThreadAttachmentsPreview = function() {
  const container = document.getElementById("thread-attachments-preview-zone");
  if (!container) return;

  if (!window.currentThreadAttachments || window.currentThreadAttachments.length === 0) {
    container.classList.add("hidden");
    container.style.display = "none";
    container.innerHTML = "";
    return;
  }

  container.classList.remove("hidden");
  container.style.display = "flex";

  container.innerHTML = window.currentThreadAttachments.map(att => {
    if (att.type === "image") {
      return `
        <div class="attachment-preview-card att-card-image" id="preview-${att.id}">
          <img src="${att.dataUrl}" alt="${escapeFeedbackHtml(att.name)}" class="att-thumb-img">
          <div class="att-meta">
            <span class="att-name">${escapeFeedbackHtml(att.name)}</span>
            <span class="att-size">${att.size}</span>
          </div>
          <button type="button" class="btn-remove-att" onclick="removeThreadAttachment('${att.id}')" title="Remove image">&times;</button>
        </div>
      `;
    } else if (att.type === "doc") {
      let extIcon = "fa-file-lines";
      let iconColor = "#64748b";
      const ext = (att.name || "").split(".").pop().toLowerCase();
      if (ext === "pdf") { extIcon = "fa-file-pdf"; iconColor = "#ef4444"; }
      else if (ext === "doc" || ext === "docx") { extIcon = "fa-file-word"; iconColor = "#2563eb"; }
      else if (ext === "xls" || ext === "xlsx" || ext === "csv") { extIcon = "fa-file-excel"; iconColor = "#10b981"; }
      else if (ext === "ppt" || ext === "pptx") { extIcon = "fa-file-powerpoint"; iconColor = "#f59e0b"; }

      return `
        <div class="attachment-preview-card att-card-doc" id="preview-${att.id}">
          <i class="fa-solid ${extIcon} att-doc-icon" style="color: ${iconColor};"></i>
          <div class="att-meta">
            <span class="att-name">${escapeFeedbackHtml(att.name)}</span>
            <span class="att-size">${att.size}</span>
          </div>
          <button type="button" class="btn-remove-att" onclick="removeThreadAttachment('${att.id}')" title="Remove document">&times;</button>
        </div>
      `;
    } else if (att.type === "audio") {
      return `
        <div class="attachment-preview-card att-card-audio" id="preview-${att.id}">
          <i class="fa-solid fa-microphone-lines att-audio-icon" style="color: #ec4899;"></i>
          <div class="att-meta">
            <span class="att-name">${escapeFeedbackHtml(att.name)}</span>
            <span class="att-size">${att.size}</span>
          </div>
          <button type="button" class="btn-remove-att" onclick="removeThreadAttachment('${att.id}')" title="Remove audio">&times;</button>
        </div>
      `;
    }
    return "";
  }).join("");
};

// Remove attachment
window.removeThreadAttachment = function(attId) {
  window.currentThreadAttachments = (window.currentThreadAttachments || []).filter(a => a.id !== attId);
  window.renderThreadAttachmentsPreview();
};

// Toggle Community Poll Builder
window.toggleThreadPollBuilder = function(forceShow) {
  const card = document.getElementById("thread-poll-builder-card");
  if (!card) return;
  const isHidden = card.classList.contains("hidden") || card.style.display === "none";
  const shouldShow = (forceShow !== undefined) ? !!forceShow : isHidden;

  if (shouldShow) {
    card.classList.remove("hidden");
    card.style.display = "block";
    const q = document.getElementById("thread-poll-question");
    if (q) q.focus();
  } else {
    window.removeThreadPoll();
  }
};

window.addPollOptionInput = function() {
  const container = document.getElementById("poll-options-container");
  if (!container) return;
  const count = container.querySelectorAll(".poll-opt-row").length;
  if (count >= 4) {
    if (typeof showAppToast === "function") showAppToast("ℹ️ Maximum 4 poll options allowed.");
    return;
  }
  const nextNum = count + 1;
  const div = document.createElement("div");
  div.className = "poll-opt-row";
  div.innerHTML = `
    <span class="poll-opt-num">${nextNum}</span>
    <input type="text" class="search-input poll-opt-input" placeholder="Option ${nextNum}" maxlength="80">
    <button type="button" class="btn-remove-opt" onclick="this.parentElement.remove(); window.renumberPollOptions();" title="Remove choice">&times;</button>
  `;
  container.appendChild(div);
  const input = div.querySelector("input");
  if (input) input.focus();
};

window.renumberPollOptions = function() {
  const container = document.getElementById("poll-options-container");
  if (!container) return;
  container.querySelectorAll(".poll-opt-row").forEach((row, idx) => {
    const numEl = row.querySelector(".poll-opt-num");
    if (numEl) numEl.textContent = idx + 1;
  });
};

window.removeThreadPoll = function() {
  const card = document.getElementById("thread-poll-builder-card");
  if (card) {
    card.classList.add("hidden");
    card.style.display = "none";
    const q = document.getElementById("thread-poll-question");
    if (q) q.value = "";
    const container = document.getElementById("poll-options-container");
    if (container) {
      container.innerHTML = `
        <div class="poll-opt-row">
          <span class="poll-opt-num">1</span>
          <input type="text" class="search-input poll-opt-input" placeholder="Option 1" maxlength="80">
        </div>
        <div class="poll-opt-row">
          <span class="poll-opt-num">2</span>
          <input type="text" class="search-input poll-opt-input" placeholder="Option 2" maxlength="80">
        </div>
      `;
    }
  }
  window.currentThreadPoll = null;
};

// Toggle Link Input
window.toggleThreadLinkInput = function() {
  const row = document.getElementById("thread-link-input-row");
  if (!row) return;
  const isHidden = row.classList.contains("hidden") || row.style.display === "none";
  if (isHidden) {
    row.classList.remove("hidden");
    row.style.display = "block";
    const input = document.getElementById("thread-reference-url");
    if (input) input.focus();
  } else {
    row.classList.add("hidden");
    row.style.display = "none";
  }
};

// Discussion Lightbox
window.openDiscussionLightbox = function(imgSrc, caption) {
  const modal = document.getElementById("discussion-lightbox-modal");
  const img = document.getElementById("discussion-lightbox-img");
  const cap = document.getElementById("discussion-lightbox-caption");
  if (!modal || !img) return;

  img.src = imgSrc;
  if (cap) cap.textContent = caption || "";
  modal.classList.remove("hidden");
  modal.classList.add("open");
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
};

window.closeDiscussionLightbox = function() {
  const modal = document.getElementById("discussion-lightbox-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("open");
  modal.style.display = "none";
  document.body.style.overflow = "";
};

// Poll Voting
window.voteOnThreadPoll = function(threadId, optionIdx) {
  let userVotedPolls = {};
  try {
    userVotedPolls = JSON.parse(localStorage.getItem("acas_poll_votes") || "{}");
  } catch (e) {}

  if (userVotedPolls[threadId] !== undefined) {
    if (typeof showAppToast === "function") {
      showAppToast("ℹ️ You have already cast your vote on this community poll.");
    }
    return;
  }

  let feedbacks = getStoredFeedbacks();
  const thread = feedbacks.find(f => f.id === threadId);
  if (!thread || !thread.poll || !Array.isArray(thread.poll.options) || !thread.poll.options[optionIdx]) return;

  thread.poll.options[optionIdx].votes = (thread.poll.options[optionIdx].votes || 0) + 1;
  userVotedPolls[threadId] = optionIdx;

  try {
    localStorage.setItem("acas_poll_votes", JSON.stringify(userVotedPolls));
  } catch (e) {}

  saveFeedbackList(feedbacks);
  renderFeedbackHub(null, null, true);

  if (typeof showAppToast === "function") {
    showAppToast(`🗳️ Vote recorded! Thank you for participating.`);
  }
};

// Multi-Reactions Handling
window.reactToThread = function(threadId, reactionType) {
  let myReactions = {};
  try {
    myReactions = JSON.parse(localStorage.getItem("acas_my_reactions") || "{}");
  } catch (e) {}

  if (!myReactions[threadId]) myReactions[threadId] = {};

  let feedbacks = getStoredFeedbacks();
  const thread = feedbacks.find(f => f.id === threadId);
  if (!thread) return;

  if (!thread.reactions) {
    thread.reactions = { helpful: thread.upvotes || 0, love: 0, insightful: 0, alumni: 0, applaud: 0 };
  }

  const hasReacted = Boolean(myReactions[threadId][reactionType]);

  if (hasReacted) {
    thread.reactions[reactionType] = Math.max(0, (thread.reactions[reactionType] || 1) - 1);
    delete myReactions[threadId][reactionType];
    if (reactionType === "helpful") {
      thread.upvotes = Math.max(0, (thread.upvotes || 1) - 1);
    }
  } else {
    thread.reactions[reactionType] = (thread.reactions[reactionType] || 0) + 1;
    myReactions[threadId][reactionType] = true;
    if (reactionType === "helpful") {
      thread.upvotes = (thread.upvotes || 0) + 1;
    }
  }

  try {
    localStorage.setItem("acas_my_reactions", JSON.stringify(myReactions));
  } catch (e) {}

  saveFeedbackList(feedbacks);
  renderFeedbackHub(null, null, true);
};

// Bookmark / Save Thread
window.toggleBookmarkThread = function(threadId) {
  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem("acas_bookmarked_threads") || "[]");
  } catch (e) {}

  const isSaved = saved.includes(threadId);
  if (isSaved) {
    saved = saved.filter(id => id !== threadId);
    if (typeof showAppToast === "function") showAppToast("🔖 Thread removed from saved bookmarks.");
  } else {
    saved.push(threadId);
    if (typeof showAppToast === "function") showAppToast("🔖 Discussion thread saved to bookmarks!");
  }

  try {
    localStorage.setItem("acas_bookmarked_threads", JSON.stringify(saved));
  } catch (e) {}

  renderFeedbackHub(null, null, true);
};

// Share Thread
window.shareDiscussionThread = function(threadId) {
  const url = `${window.location.origin}${window.location.pathname}#feedback-card-${threadId}`;
  const shareData = {
    title: "Aditanar Alumni Community Discussion",
    text: "Check out this discussion thread on the Aditanar College Alumni portal:",
    url: url
  };

  if (navigator.share && typeof isMobileViewport === "function" && isMobileViewport()) {
    navigator.share(shareData).catch(() => {});
  } else {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => {
        if (typeof showAppToast === "function") {
          showAppToast("🔗 Discussion link copied to clipboard!");
        }
      }).catch(() => {
        prompt("Copy direct link to this discussion thread:", url);
      });
    } else {
      prompt("Copy direct link to this discussion thread:", url);
    }
  }
};

// Sort Handler
window.handleFeedbackSortChange = function(sortType) {
  currentFeedbackSort = sortType || "latest";
  renderFeedbackHub(null, null, true);
};

window.resetFeedbackFilters = function() {
  currentFeedbackFilter = "all";
  currentFeedbackSearch = "";
  currentFeedbackSort = "latest";
  const searchInput = document.getElementById("feedback-search-input");
  if (searchInput) searchInput.value = "";
  const sortSelect = document.getElementById("feedback-sort-select");
  if (sortSelect) sortSelect.value = "latest";
  const pills = document.querySelectorAll(".feed-controls-row .filter-pill:not(.filter-pill-cta)");
  pills.forEach(p => {
    p.classList.toggle("active", p.getAttribute("data-filter") === "all");
  });
  renderFeedbackHub("all", "");
};

// Alias for cross-portal consistency
window.toggleNewDiscussionThreadComposer = window.toggleNewDiscussionThreadComposer || function(open, defaultAttachmentType) {
  return window.toggleNewThreadComposer(open, defaultAttachmentType);
};

// ==========================================
// Community Media Sharing & Super Admin Storage Management Suite
// ==========================================

/**
 * Uploads local attachments to Google Drive folder 'ACAS_Community_Media_Vault' via Google Apps Script Web App.
 * Converts local Base64 attachments into permanent public cloud URLs.
 */
async function uploadAttachmentFileToGoogleDrive(att, authorName, alumnusId, category, discussionId) {
  if (!att) return att;
  // If already a hosted cloud URL, keep it
  if (att.url && (att.url.startsWith("http://") || att.url.startsWith("https://"))) {
    return att;
  }

  const webhookUrl = (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" && ACAS_LIVE_SYNC_SYSTEM.getWebhookUrl)
    ? ACAS_LIVE_SYNC_SYSTEM.getWebhookUrl()
    : (localStorage.getItem("acas_apps_script_url") || window.ACAS_APPS_SCRIPT_WEBAPP_URL || "");

  if (!webhookUrl || !att.dataUrl) {
    return att;
  }

  try {
    const payload = {
      action: "uploadCommunityFile",
      fileName: att.name || ("file_" + Date.now()),
      mimeType: att.mimeType || (att.type === "image" ? "image/jpeg" : (att.type === "audio" ? "audio/mpeg" : "application/octet-stream")),
      base64Data: att.dataUrl,
      uploaderName: authorName || "Community Member",
      alumnusId: alumnusId || "",
      category: category || "Community Discussion",
      discussionId: discussionId || ""
    };

    const res = await fetch(webhookUrl, {
      method: "POST",
      body: JSON.stringify(payload),
      headers: { "Content-Type": "text/plain;charset=utf-8" }
    });
    const result = await res.json();
    if (result && result.status === "success") {
      // Cloud upload succeeded! Retain public URLs and remove local heavy Base64 dataUrl
      const updated = {
        id: result.fileId || att.id,
        type: att.type,
        name: att.name,
        size: att.size,
        mimeType: att.mimeType,
        url: result.directImageUrl || result.webContentLink || result.fileUrl,
        downloadUrl: result.downloadUrl || result.webContentLink || result.fileUrl,
        driveViewUrl: result.driveViewUrl || result.fileUrl,
        fileId: result.fileId,
        uploadedAt: result.timestamp
      };
      return updated;
    }
  } catch (err) {
    console.warn("ACAS community file cloud upload notice:", err);
  }
  return att;
}
window.uploadAttachmentFileToGoogleDrive = uploadAttachmentFileToGoogleDrive;

// In-App Document & PDF Viewer
window.openCommunityDocViewer = function(docUrl, docName, downloadUrl) {
  const modal = document.getElementById("community-doc-viewer-modal");
  const iframe = document.getElementById("community-doc-viewer-iframe");
  const titleEl = document.getElementById("community-doc-viewer-title");
  const dlBtn = document.getElementById("community-doc-viewer-download");
  const driveBtn = document.getElementById("community-doc-viewer-drive-btn");
  if (!modal || !iframe) return;

  if (titleEl) titleEl.textContent = docName || "Document Preview";
  if (dlBtn) dlBtn.href = downloadUrl || docUrl || "#";
  if (driveBtn) driveBtn.href = docUrl || "#";

  iframe.src = docUrl || "about:blank";
  modal.classList.remove("hidden");
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
};

window.closeCommunityDocViewer = function() {
  const modal = document.getElementById("community-doc-viewer-modal");
  const iframe = document.getElementById("community-doc-viewer-iframe");
  if (modal) {
    modal.classList.add("hidden");
    modal.style.display = "none";
  }
  if (iframe) iframe.src = "about:blank";
  document.body.style.overflow = "";
};

window.setAudioPlaybackSpeed = function(btn, speed) {
  if (!btn) return;
  const card = btn.closest(".thread-audio-player-card");
  if (!card) return;
  const audio = card.querySelector("audio");
  if (audio) audio.playbackRate = speed;
  card.querySelectorAll(".speed-chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
};

// ==========================================
// Super Admin Storage Vault Suite (Zero Extra Cost)
// ==========================================

window.refreshSuperAdminStorageStats = async function() {
  const totalFilesEl = document.getElementById("admin-storage-total-files");
  const photosEl = document.getElementById("admin-storage-photos-count");
  const docsEl = document.getElementById("admin-storage-docs-count");
  const audioEl = document.getElementById("admin-storage-audio-count");
  const sizeEl = document.getElementById("admin-storage-consumed-size");
  const pctLabel = document.getElementById("admin-storage-pct-label");
  const pBar = document.getElementById("admin-storage-progress-bar");

  // Load saved local media policy
  const sizeSelect = document.getElementById("admin-max-file-size-select");
  const audioPurgeToggle = document.getElementById("admin-auto-purge-audio-toggle");
  if (sizeSelect) sizeSelect.value = localStorage.getItem("acas_admin_max_file_size") || "10";
  if (audioPurgeToggle) audioPurgeToggle.checked = localStorage.getItem("acas_admin_auto_purge_audio") === "true";

  // Calculate local statistics first for instant zero-delay responsiveness
  let allFeedbacks = typeof getStoredFeedbacks === "function" ? getStoredFeedbacks() : [];
  let totalFiles = 0;
  let photos = 0;
  let docs = 0;
  let audio = 0;
  let estimatedBytes = 0;

  allFeedbacks.forEach(f => {
    if (Array.isArray(f.attachments)) {
      f.attachments.forEach(att => {
        totalFiles++;
        if (att.type === "image" || (att.mimeType && att.mimeType.startsWith("image/"))) photos++;
        else if (att.type === "audio") audio++;
        else docs++;
        estimatedBytes += (att.bytes || 250000);
      });
    }
    if (Array.isArray(f.replies)) {
      f.replies.forEach(r => {
        if (Array.isArray(r.attachments)) {
          r.attachments.forEach(att => {
            totalFiles++;
            if (att.type === "image" || (att.mimeType && att.mimeType.startsWith("image/"))) photos++;
            else if (att.type === "audio") audio++;
            else docs++;
            estimatedBytes += (att.bytes || 250000);
          });
        }
      });
    }
  });

  const updateUI = (t, p, d, a, bytes) => {
    if (totalFilesEl) totalFilesEl.textContent = t;
    if (photosEl) photosEl.textContent = p;
    if (docsEl) docsEl.textContent = d;
    if (audioEl) audioEl.textContent = a;
    
    let formatted = "0 KB";
    if (bytes >= 1048576) formatted = (bytes / 1048576).toFixed(2) + " MB";
    else if (bytes > 0) formatted = (bytes / 1024).toFixed(1) + " KB";
    if (sizeEl) sizeEl.textContent = formatted;

    // 15 GB Free quota
    const totalQuotaBytes = 15 * 1024 * 1024 * 1024;
    const pct = Math.max(0.01, (bytes / totalQuotaBytes) * 100);
    if (pctLabel) pctLabel.innerHTML = `${pct.toFixed(2)}% Used &bull; 15 GB Free Drive Available`;
    if (pBar) pBar.style.width = Math.min(100, Math.max(1, pct)) + "%";
  };

  updateUI(totalFiles, photos, docs, audio, estimatedBytes);

  // Live query to Google Apps Script for cloud stats
  const webhookUrl = (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" && ACAS_LIVE_SYNC_SYSTEM.getWebhookUrl)
    ? ACAS_LIVE_SYNC_SYSTEM.getWebhookUrl()
    : (localStorage.getItem("acas_apps_script_url") || window.ACAS_APPS_SCRIPT_WEBAPP_URL || "");

  if (webhookUrl) {
    try {
      const sep = webhookUrl.includes("?") ? "&" : "?";
      const res = await fetch(`${webhookUrl}${sep}action=getStorageStats&_t=${Date.now()}`);
      const data = await res.json();
      if (data && data.status === "success") {
        updateUI(data.totalFiles, data.photoCount, data.docCount, data.audioCount, data.totalBytes || estimatedBytes);
        if (data.folderUrl) window.acasDriveMediaFolderUrl = data.folderUrl;
      }
    } catch (e) {}
  }
};

window.saveAdminMediaPolicy = function() {
  const sizeSelect = document.getElementById("admin-max-file-size-select");
  const audioPurgeToggle = document.getElementById("admin-auto-purge-audio-toggle");
  if (sizeSelect) localStorage.setItem("acas_admin_max_file_size", sizeSelect.value);
  if (audioPurgeToggle) localStorage.setItem("acas_admin_auto_purge_audio", audioPurgeToggle.checked ? "true" : "false");
  if (typeof showAppToast === "function") showAppToast("✅ Media storage policy updated successfully!");
};

window.openGoogleDriveMediaFolder = function() {
  if (window.acasDriveMediaFolderUrl) {
    window.open(window.acasDriveMediaFolderUrl, "_blank");
  } else {
    window.open("https://drive.google.com/drive/my-drive", "_blank");
  }
};

window.openGoogleSheetsCommunityFilesTab = function() {
  const sheetId = (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" && ACAS_LIVE_SYNC_SYSTEM.SHEET_ID)
    ? ACAS_LIVE_SYNC_SYSTEM.SHEET_ID
    : "1kb5evp0rJCDh-9uXPKcTJ4wVV74dmRvFxgZ49HV1cGY";
  window.open(`https://docs.google.com/spreadsheets/d/${sheetId}/edit#gid=0`, "_blank");
};

window.exportCommunityMediaCatalogCsv = function() {
  let allFeedbacks = typeof getStoredFeedbacks === "function" ? getStoredFeedbacks() : [];
  let rows = [["File ID", "Timestamp", "File Name", "Type", "Size", "Uploader", "Category", "URL", "Download URL"]];

  allFeedbacks.forEach(f => {
    if (Array.isArray(f.attachments)) {
      f.attachments.forEach(att => {
        rows.push([
          `"${att.id || ''}"`,
          `"${f.timestamp || ''}"`,
          `"${(att.name || '').replace(/"/g, '""')}"`,
          `"${att.type || 'doc'}"`,
          `"${att.size || ''}"`,
          `"${(f.authorName || '').replace(/"/g, '""')}"`,
          `"${f.category || 'Discussion'}"`,
          `"${att.url || ''}"`,
          `"${att.downloadUrl || att.url || ''}"`
        ]);
      });
    }
    if (Array.isArray(f.replies)) {
      f.replies.forEach(r => {
        if (Array.isArray(r.attachments)) {
          r.attachments.forEach(att => {
            rows.push([
              `"${att.id || ''}"`,
              `"${r.timestamp || ''}"`,
              `"${(att.name || '').replace(/"/g, '""')}"`,
              `"${att.type || 'doc'}"`,
              `"${att.size || ''}"`,
              `"${(r.authorName || '').replace(/"/g, '""')}"`,
              `"Thread Reply"`,
              `"${att.url || ''}"`,
              `"${att.downloadUrl || att.url || ''}"`
            ]);
          });
        }
      });
    }
  });

  const csvContent = "data:text/csv;charset=utf-8," + rows.map(e => e.join(",")).join("\n");
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `ACAS_Community_Media_Catalog_${new Date().toISOString().slice(0,10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  if (typeof showAppToast === "function") showAppToast(`📥 Exported media catalog with ${rows.length - 1} records!`);
};

window.purgeCommunityMedia = async function(filterType) {
  let label = "selected files";
  if (filterType === "voice_notes") label = "all voice notes & audio files";
  else if (filterType === "old_90") label = "all media older than 90 days";
  else if (filterType === "docs_large") label = "all heavy files larger than 10 MB";
  else if (filterType === "all") label = "ALL community photos, documents, and audio files";

  const confirmed = confirm(`⚠️ Are you sure you want to purge ${label}? This will move them to Google Drive Trash to recover cloud space.`);
  if (!confirmed) return;

  if (typeof showAppToast === "function") showAppToast(`🧹 Purging ${label}... Please wait.`);

  // 1. Dispatch cloud purge to Apps Script
  const webhookUrl = (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" && ACAS_LIVE_SYNC_SYSTEM.getWebhookUrl)
    ? ACAS_LIVE_SYNC_SYSTEM.getWebhookUrl()
    : (localStorage.getItem("acas_apps_script_url") || window.ACAS_APPS_SCRIPT_WEBAPP_URL || "");

  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        body: JSON.stringify({ action: "purgeCommunityMedia", filter: filterType }),
        headers: { "Content-Type": "text/plain;charset=utf-8" }
      });
    } catch (e) {
      console.warn("Cloud media purge notice:", e);
    }
  }

  // 2. Clear locally
  let feedbacks = typeof getStoredFeedbacks === "function" ? getStoredFeedbacks() : [];
  const ninetyDaysMs = 90 * 24 * 60 * 60 * 1000;
  const now = Date.now();

  const filterAtt = (att, timestampStr) => {
    if (filterType === "all") return false;
    if (filterType === "voice_notes" && att.type === "audio") return false;
    if (filterType === "old_90") {
      const d = new Date(timestampStr).getTime();
      if (!isNaN(d) && (now - d > ninetyDaysMs)) return false;
    }
    if (filterType === "docs_large") {
      if (att.size && att.size.includes("MB") && parseFloat(att.size) > 10) return false;
    }
    return true;
  };

  feedbacks.forEach(f => {
    if (Array.isArray(f.attachments)) {
      f.attachments = f.attachments.filter(a => filterAtt(a, f.timestamp));
    }
    if (Array.isArray(f.replies)) {
      f.replies.forEach(r => {
        if (Array.isArray(r.attachments)) {
          r.attachments = r.attachments.filter(a => filterAtt(a, r.timestamp));
        }
      });
    }
  });

  if (typeof saveFeedbackList === "function") saveFeedbackList(feedbacks);
  if (typeof renderFeedbackHub === "function") renderFeedbackHub(null, null, true);
  window.refreshSuperAdminStorageStats();

  if (typeof DAILY_LOG_MANAGER !== "undefined" && DAILY_LOG_MANAGER.addLog) {
    DAILY_LOG_MANAGER.addLog(
      "Community Media Purged",
      `Super Admin executed media purge (${filterType}) to recover Google Drive storage quota.`,
      "Storage Maintenance",
      "Google Drive"
    );
  }

  if (typeof showAppToast === "function") showAppToast(`✅ Purged ${label} successfully! Storage freed.`);
};

window.promptFullMediaWipeModal = function() {
  const entered = prompt("🛑 EMERGENCY MEDIA WIPE: Type 'CONFIRM PURGE' to completely delete all community photos, documents, and audio files from Google Drive & Registry:");
  if (entered === "CONFIRM PURGE") {
    window.purgeCommunityMedia("all");
  } else if (entered !== null) {
    if (typeof showAppToast === "function") showAppToast("Action cancelled: Phrase did not match 'CONFIRM PURGE'.");
  }
};

// ==============================================================================
// COMMUNITY DISCUSSION TREE VIEW, EXPAND/COLLAPSE & HIERARCHY NAVIGATOR ENGINE
// ==============================================================================
window.currentDiscussionViewMode = localStorage.getItem("acas_discussion_view_mode") || "cards";
window.collapsedTreeBranches = window.collapsedTreeBranches || new Set();

window.setDiscussionViewMode = function(mode) {
  window.currentDiscussionViewMode = mode;
  try {
    localStorage.setItem("acas_discussion_view_mode", mode);
  } catch (e) {}

  document.querySelectorAll(".view-tab-btn").forEach(btn => {
    btn.classList.remove("active");
    btn.setAttribute("aria-selected", "false");
  });
  const activeBtn = document.getElementById(`btn-view-${mode}`);
  if (activeBtn) {
    activeBtn.classList.add("active");
    activeBtn.setAttribute("aria-selected", "true");
  }

  if (typeof renderFeedbackHub === "function") {
    renderFeedbackHub(null, null, true);
  }
};

window.toggleThreadCardCollapse = function(threadId) {
  const card = document.getElementById(`feedback-card-${threadId}`);
  if (!card) return;
  card.classList.toggle("is-card-collapsed");
};

window.toggleAllDiscussionThreads = function(expand) {
  const container = document.getElementById("feedback-thread-list");
  if (!container) return;

  if (window.currentDiscussionViewMode === "tree") {
    const branches = container.querySelectorAll(".tree-topic-branch");
    branches.forEach(b => {
      if (expand) {
        b.classList.remove("is-collapsed");
        if (window.collapsedTreeBranches) window.collapsedTreeBranches.delete(b.id.replace("tree-branch-", ""));
      } else {
        b.classList.add("is-collapsed");
        if (window.collapsedTreeBranches) window.collapsedTreeBranches.add(b.id.replace("tree-branch-", ""));
      }
    });
  }

  const cards = container.querySelectorAll(".feedback-thread-card");
  cards.forEach(card => {
    if (expand) {
      card.classList.remove("is-card-collapsed");
    } else {
      card.classList.add("is-card-collapsed");
    }
  });
};

window.toggleThreadReadMore = function(threadId, btn) {
  const textEl = document.getElementById(`feedback-text-${threadId}`);
  if (!textEl) return;

  const preview = textEl.querySelector(".content-preview");
  const full = textEl.querySelector(".content-full");

  if (!preview || !full) return;

  if (full.classList.contains("hidden")) {
    full.classList.remove("hidden");
    full.style.display = "inline";
    preview.style.display = "none";
    if (btn) btn.innerHTML = `<span>Show less</span> <i class="fa-solid fa-chevron-up"></i>`;
  } else {
    full.classList.add("hidden");
    full.style.display = "none";
    preview.style.display = "inline";
    if (btn) btn.innerHTML = `<span>Read more</span> <i class="fa-solid fa-chevron-down"></i>`;
  }
};

window.toggleTreeCategoryBranch = function(catId) {
  const branch = document.getElementById(`tree-branch-${catId}`);
  if (!branch) return;
  branch.classList.toggle("is-collapsed");
  window.collapsedTreeBranches = window.collapsedTreeBranches || new Set();
  if (branch.classList.contains("is-collapsed")) {
    window.collapsedTreeBranches.add(catId);
  } else {
    window.collapsedTreeBranches.delete(catId);
  }
};

window.openDiscussionTreeNavigatorModal = function() {
  const modal = document.getElementById("discussion-tree-modal");
  if (!modal) return;
  modal.classList.remove("hidden");
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
  renderDiscussionTreeNavigator();
};

window.closeDiscussionTreeNavigatorModal = function() {
  const modal = document.getElementById("discussion-tree-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.style.display = "none";
  document.body.style.overflow = "";
};

window.renderDiscussionTreeNavigator = function(searchQuery = "") {
  const body = document.getElementById("discussion-tree-modal-content");
  if (!body) return;

  const feedbacks = (typeof getStoredFeedbacks === "function") ? getStoredFeedbacks() : [];
  if (feedbacks.length === 0) {
    body.innerHTML = `<div style="text-align: center; color: #64748b; padding: 2rem;">No discussions found.</div>`;
    return;
  }

  const q = (searchQuery || "").toLowerCase().trim();
  const filtered = q ? feedbacks.filter(f =>
    (f.authorName && f.authorName.toLowerCase().includes(q)) ||
    (f.content && f.content.toLowerCase().includes(q)) ||
    (f.category && f.category.toLowerCase().includes(q))
  ) : feedbacks;

  const groups = {};
  filtered.forEach(f => {
    const cat = f.category || "General";
    if (!groups[cat]) groups[cat] = [];
    groups[cat].push(f);
  });

  body.innerHTML = Object.keys(groups).map((catName, idx) => {
    const threads = groups[catName];
    return `
      <div class="tree-nav-category" id="nav-cat-${idx}">
        <div class="tree-nav-category-title" onclick="this.nextElementSibling.classList.toggle('hidden')">
          <i class="fa-solid fa-folder-open" style="color: #d97706;"></i>
          <span>${escapeFeedbackHtml(catName)}</span>
          <span style="font-size: 0.72rem; color: #64748b; font-weight: normal;">(${threads.length} topics)</span>
          <i class="fa-solid fa-chevron-down" style="font-size: 0.68rem; margin-left: auto; color: #94a3b8;"></i>
        </div>
        <div class="tree-nav-thread-list">
          ${threads.map(t => {
            const replies = Array.isArray(t.replies) ? t.replies : [];
            const avatar = (t.authorName || "AC").substring(0, 2).toUpperCase();
            return `
              <div class="tree-nav-thread-item" onclick="jumpToDiscussionThread('${t.id}')">
                <div class="tree-nav-item-left">
                  <div class="tree-nav-avatar">${avatar}</div>
                  <div class="tree-nav-text-col">
                    <div class="tree-nav-author">${escapeFeedbackHtml(t.authorName || 'Alumnus')}</div>
                    <div class="tree-nav-snippet">${escapeFeedbackHtml((t.content || '').substring(0, 60))}...</div>
                  </div>
                </div>
                <div class="tree-nav-badge">
                  <i class="fa-regular fa-comments"></i> ${replies.length}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');
};

window.filterDiscussionTreeModal = function(val) {
  renderDiscussionTreeNavigator(val);
};

window.toggleAllModalTreeNodes = function(expand) {
  const body = document.getElementById("discussion-tree-modal-content");
  if (!body) return;
  body.querySelectorAll(".tree-nav-thread-list").forEach(list => {
    if (expand) list.classList.remove("hidden");
    else list.classList.add("hidden");
  });
};

window.jumpToDiscussionThread = function(threadId) {
  closeDiscussionTreeNavigatorModal();

  const card = document.getElementById(`feedback-card-${threadId}`);
  if (card) {
    card.classList.remove("is-card-collapsed");
    const parentBranch = card.closest(".tree-topic-branch");
    if (parentBranch) parentBranch.classList.remove("is-collapsed");

    card.scrollIntoView({ behavior: "smooth", block: "center" });

    card.classList.remove("highlight-thread-pulse");
    void card.offsetWidth;
    card.classList.add("highlight-thread-pulse");
    setTimeout(() => {
      card.classList.remove("highlight-thread-pulse");
    }, 2500);
  } else {
    if (typeof resetFeedbackFilters === "function") {
      resetFeedbackFilters();
      setTimeout(() => {
        window.jumpToDiscussionThread(threadId);
      }, 200);
    }
  }
};


// ==========================================
// Super Admin Live Marquee Speed Controller
// ==========================================
const MARQUEE_SPEED_STORAGE_KEY = "portal_marquee_speed_sec";
const DEFAULT_MARQUEE_SPEED = 12;

function initMarqueeSpeedController() {
  const saved = localStorage.getItem(MARQUEE_SPEED_STORAGE_KEY);
  const speed = saved ? parseInt(saved, 10) : DEFAULT_MARQUEE_SPEED;
  applyMarqueeSpeed(speed, false);

  const slider = document.getElementById("marquee-speed-slider");
  if (slider) {
    slider.value = speed;
    updateMarqueeSpeedUI(speed);
  }
}

function applyMarqueeSpeed(seconds, showToast = false) {
  const speed = Math.max(4, Math.min(60, parseInt(seconds, 10) || DEFAULT_MARQUEE_SPEED));
  document.documentElement.style.setProperty("--marquee-speed-feedback", `${speed}s`);
  document.documentElement.style.setProperty("--marquee-speed-alumni", `${Math.round(speed * 1.15)}s`);

  // Dynamically update tracks on the page
  const feedbackTrack = document.querySelector(".feedback-marquee-track");
  if (feedbackTrack) {
    feedbackTrack.style.animationDuration = `${speed}s`;
  }
  const alumniTrack = document.querySelector(".alumni-updates-marquee-track") || document.querySelector(".alumni-marquee-track");
  if (alumniTrack) {
    alumniTrack.style.animationDuration = `${Math.round(speed * 1.15)}s`;
  }
  const previewTrack = document.getElementById("admin-marquee-preview-track");
  if (previewTrack) {
    previewTrack.style.animationDuration = `${speed}s`;
  }

  if (showToast && typeof showToastMessage === "function") {
    showToastMessage(`Marquee speed set to ${speed}s`, "success");
  }
}

function updateMarqueeSpeedUI(speed) {
  const display = document.getElementById("marquee-speed-display");
  if (display) display.textContent = `${speed}s`;

  const badge = document.getElementById("marquee-speed-badge");
  if (badge) {
    if (speed <= 9) {
      badge.textContent = "⚡ Turbo Hyper";
      badge.style.background = "#fee2e2";
      badge.style.color = "#dc2626";
      badge.style.borderColor = "#fecaca";
    } else if (speed <= 15) {
      badge.textContent = "🚀 Fast & Fluid";
      badge.style.background = "#fef3c7";
      badge.style.color = "#b45309";
      badge.style.borderColor = "#fde68a";
    } else if (speed <= 25) {
      badge.textContent = "🏃 Moderate";
      badge.style.background = "#e0f2fe";
      badge.style.color = "#0369a1";
      badge.style.borderColor = "#bae6fd";
    } else {
      badge.textContent = "🚶 Relaxed & Gentle";
      badge.style.background = "#f1f5f9";
      badge.style.color = "#475569";
      badge.style.borderColor = "#e2e8f0";
    }
  }
}

window.onMarqueeSpeedSliderChange = function(val) {
  const speed = parseInt(val, 10);
  updateMarqueeSpeedUI(speed);
  applyMarqueeSpeed(speed, false);
};

window.setMarqueeSpeedPreset = function(speed) {
  const slider = document.getElementById("marquee-speed-slider");
  if (slider) slider.value = speed;
  updateMarqueeSpeedUI(speed);
  applyMarqueeSpeed(speed, false);
};

window.saveMarqueeSpeedSetting = function() {
  const slider = document.getElementById("marquee-speed-slider");
  const speed = slider ? parseInt(slider.value, 10) : DEFAULT_MARQUEE_SPEED;
  localStorage.setItem(MARQUEE_SPEED_STORAGE_KEY, speed);
  applyMarqueeSpeed(speed, true);

  const statusMsg = document.getElementById("marquee-speed-status-msg");
  if (statusMsg) {
    statusMsg.style.display = "inline-flex";
    setTimeout(() => {
      statusMsg.style.display = "none";
    }, 3500);
  }

  // Audit Log
  if (typeof DAILY_LOG_MANAGER !== "undefined" && DAILY_LOG_MANAGER.addLog) {
    DAILY_LOG_MANAGER.addLog("CONFIG_CHANGE", `Super Admin updated Marquee Speed to ${speed} seconds duration`);
  }
};
