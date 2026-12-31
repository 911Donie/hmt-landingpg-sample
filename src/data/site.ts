/**
 * SITE CONTENT
 * Edit this file to update the website.
 *
 * Dates, notices, people and figures below are sample content. Replace them
 * with the university's verified information before the site goes live.
 * Anything that must never be guessed (accreditations, address, phone numbers)
 * is left in [square brackets].
 */

export const university = {
  name: 'UStudy',
  school: 'School of Hotel Management & Hospitality Administration',
  shortSchool: 'School of Hotel Management',
  established: '[year]',
  admissionsYear: '2027–28',
  applicationsClose: '30 April 2027',
  address: ['School of Hotel Management', '[Street address]', '[City, State, PIN]'],
  phone: '+91 00000 00000',
  admissionsPhone: '+91 00000 00001',
  email: 'office.shm@university-domain.edu',
  admissionsEmail: 'admissions@university-domain.edu',
  placementsEmail: 'placements.shm@university-domain.edu',
  hours: 'Mon–Fri 9.00 am – 5.00 pm, Sat 9.00 am – 1.00 pm',
  social: { instagram: '#', facebook: '#', linkedin: '#', youtube: '#', x: '#' },
}

/**
 * Optional: a real endpoint (Formspree, CRM webhook…) to POST enquiries as JSON.
 * While empty, forms validate and then offer a pre-filled email instead.
 */
export const ENQUIRY_ENDPOINT = ''

export type NavItem = { label: string; to: string; children?: { label: string; to: string }[] }

export const nav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  {
    label: 'Academics',
    to: '/hotel-management',
    children: [
      { label: 'Curriculum & syllabus', to: '/hotel-management#curriculum' },
      { label: 'Faculty', to: '/about#faculty' },
      { label: 'Academic calendar', to: '/admissions#dates' },
    ],
  },
  { label: 'Hotel Management', to: '/hotel-management' },
  { label: 'Placements', to: '/placements' },
  { label: 'Admissions', to: '/admissions' },
  { label: 'Contact', to: '/contact' },
]

/* Programme */

export const programme = {
  name: 'Bachelor of Hotel Management',
  abbr: 'BHM',
  level: 'Undergraduate',
  duration: '2 semesters',
  intake: '[number] seats',
  eligibility:
    'Pass in Class 12 (10+2) or equivalent from a recognised board, in any stream, with at least [50]% aggregate. Applicants who are awaiting results may apply.',
  ageLimit: 'No upper age limit',
  fees: 'Published with the admission notification',
}

/** Thumbnails live in public/images/curriculum/. */
export const curriculum: { semester: string; topics: { title: string; image: string }[] }[] = [
  {
    semester: 'Semester 1',
    topics: [
      { title: 'Food Production', image: 's1-food-production' },
      { title: 'Food & Beverage Service', image: 's1-food-beverage-service' },
      { title: 'Front Office', image: 's1-front-office' },
      { title: 'Housekeeping', image: 's1-housekeeping' },
    ],
  },
  {
    semester: 'Semester 2',
    topics: [
      { title: 'Food Production', image: 's2-food-production' },
      { title: 'Food & Beverage Service', image: 's2-food-beverage-service' },
      { title: 'Front Office', image: 's2-front-office' },
      { title: 'Housekeeping', image: 's2-housekeeping' },
      { title: 'Communicative English', image: 's2-communicative-english' },
      { title: 'Personality Development', image: 's2-personality-development' },
      { title: 'Building Management', image: 's2-building-management' },
      { title: 'Stores & Stock Management', image: 's2-stores-stock-management' },
    ],
  },
]

export const programmeOutcomes = [
  'Carry out the day-to-day work of the kitchen, restaurant, front office and housekeeping departments to the standard expected in a full-service hotel.',
  'Handle guests well, including complaints, and adjust service for guests from different cultures.',
  'Communicate clearly in English with guests, colleagues and suppliers.',
  'Present themselves professionally and work confidently as part of a team.',
  'Understand how a hotel building and its services are looked after.',
  'Receive, store, issue and count stock, and keep accurate stores records.',
]

/* Home */

export const heroSlides = [
  { image: 'hero-dining', caption: 'A plated dish being served to a guest' },
  { image: 'hero-chef', caption: 'A chef working over a flaming pan' },
  { image: 'hero-banquet', caption: 'A banquet hall set for dinner' },
]

/** Shown on the Home and About pages. Worded as aims: income depends on the student and the job. */
export const goals = [
  { title: 'Earn before your degree', text: 'We want students to be ready for paid hospitality work before they finish, not only after they graduate. Semester 1 starts with the skills hotels use every day.' },
  { title: 'Earn while you study', text: 'Online learning leaves room for a job. You can work in a hotel, restaurant or café and bring what you learn to your next shift.' },
  { title: 'Build a hotel career', text: 'Food production, service, front office and housekeeping, backed by English and personality development, give you a base to grow from.' },
]

export const notices = [
  { date: '18 Dec 2026', title: 'Admission notification for BHM 2027–28 published', to: '/admissions' },
  { date: '12 Dec 2026', title: 'Semester 1 practical examination timetable', to: '/hotel-management#curriculum' },
  { date: '05 Dec 2026', title: 'Industrial training allotment list (2027 batch)', to: '/placements#training' },
  { date: '28 Nov 2026', title: 'Winter break: the school office stays open on Saturdays', to: '/contact' },
]

export const events = [
  { day: '17', month: 'Jan', year: '2027', title: 'Online open day for applicants and parents', place: 'Online, 10.00 am', text: 'See how the programme works, look through the topics and put your questions to the admissions team.' },
  { day: '06', month: 'Feb', year: '2027', title: 'Guest lecture: running a 300-room hotel', place: 'Online, 2.30 pm', text: 'A talk by a hotel general manager, followed by questions from students.' },
  { day: '12', month: 'Mar', year: '2027', title: 'Careers session: earning while you study', place: 'Online, 3.00 pm', text: 'How to find hospitality work that fits around your studies.' },
]

export const testimonials = [
  { name: 'Ananya R.', role: 'BHM, Semester 2', quote: 'I burnt plenty of things in my own kitchen before I got them right. Nobody talks about how much you learn from getting it wrong and trying again the next day.' },
  { name: 'Daniel M.', role: 'BHM graduate, front office', quote: 'I studied in the mornings and worked evenings at a hotel reception. What I read about one week, I was often doing at the desk the next.' },
  { name: 'Arjun K.', role: 'BHM graduate', quote: 'I came in wanting to be a chef and I’m leaving wanting to do events. Learning about every department is where that changed.' },
]

/* About */

export const leadership = [
  { name: '[Name]', role: 'Chancellor' },
  { name: '[Name]', role: 'Vice-Chancellor' },
  { name: '[Name]', role: 'Registrar' },
  { name: 'Prof. [Name]', role: 'Dean, School of Hotel Management' },
]

export const faculty = [
  { name: 'Prof. [Name]', designation: 'Professor & Head', qualification: 'PhD, M.Sc. Hospitality Administration', area: 'Food production, kitchen management' },
  { name: 'Dr. [Name]', designation: 'Associate Professor', qualification: 'PhD, MHM', area: 'Food & beverage service, beverage studies' },
  { name: '[Name]', designation: 'Associate Professor', qualification: 'M.Sc. HHA', area: 'Front office, revenue management' },
  { name: '[Name]', designation: 'Assistant Professor', qualification: 'MHM', area: 'Accommodation operations' },
  { name: '[Name]', designation: 'Assistant Professor', qualification: 'MBA, BHM', area: 'Hospitality marketing, HR' },
  { name: 'Chef [Name]', designation: 'Assistant Professor (Practice)', qualification: 'BHM, 14 years in hotel kitchens', area: 'Bakery & pastry' },
  { name: '[Name]', designation: 'Assistant Professor', qualification: 'MA English', area: 'Communicative English, personality development' },
]

/* Placements */

export const stats = [
  { value: '[xx]%', label: 'of the 2026 batch placed by convocation' },
  { value: '[xx]', label: 'organisations recruiting our students in 2025–26' },
  { value: '4', label: 'hotel departments covered in both semesters' },
  { value: '[xx]', label: 'guest lectures and careers sessions last year' },
]

export const sampleRecruiters = [
  'Hotel group', 'Resort chain', 'Cruise line', 'Airline catering', 'Restaurant group',
  'Events company', 'Facility management', 'Luxury retail',
]

/* Admissions */

export const documentsRequired = [
  'Class 10 mark sheet and certificate',
  'Class 12 mark sheet (or admit card, if results are awaited)',
  'Transfer certificate and conduct certificate from the last institution',
  'Photo ID (Aadhaar, passport or similar)',
  'Four passport-size photographs',
  'Community certificate, if applicable',
  'Migration certificate, for boards other than the state board',
  'Medical fitness certificate, if you go on industrial training in a hotel',
]

export const importantDates = [
  { event: 'Applications open', date: '18 December 2026' },
  { event: 'Online open day for applicants', date: '17 January 2027' },
  { event: 'Last date to apply', date: '30 April 2027' },
  { event: 'Aptitude test and interview', date: '17–19 May 2027' },
  { event: 'First list of offers', date: '2 June 2027' },
  { event: 'Fee payment and document check', date: 'by 20 June 2027' },
  { event: 'Online induction week', date: '26–30 July 2027' },
  { event: 'Classes begin', date: '2 August 2027' },
]

export const faqs = [
  { q: 'I took commerce / arts in Class 12. Can I apply?', a: 'Yes. Any stream is accepted. What we look at in the interview is whether you can communicate clearly and whether you actually want to work in hotels.' },
  { q: 'Is there an entrance exam?', a: 'There is a short aptitude test (general awareness, English, reasoning) and an interview on the same day. There is no separate national entrance exam for this programme.' },
  { q: 'My Class 12 results are not out yet.', a: 'You can still apply and take the test. Your admission will be confirmed once you submit the mark sheet.' },
  { q: 'Is the industrial training paid?', a: 'Most hotels pay a monthly stipend to trainees, but the amount varies and some do not. The placement cell can tell you what to expect.' },
  { q: 'Do I have to attend a campus?', a: 'No. UStudy is an online school, so you can study from wherever you live.' },
  { q: 'Can I work while I study?', a: 'Yes, and we encourage it. Earning while you study is one of our goals, and experience in a hotel, restaurant or café will help you with the course.' },
  { q: 'What do I need to study online?', a: 'A computer, tablet or phone and a reliable internet connection.' },
  { q: 'Is placement guaranteed?', a: 'No institution can honestly guarantee a job. The placement cell arranges interviews with employers and prepares you for them; the offer depends on you.' },
]

export const programmesOfInterest = [
  'Bachelor of Hotel Management (BHM)',
  'B.Sc. Culinary Arts',
  'Diploma in Food Production',
  'Master of Hospitality Management',
  'Not sure yet',
]

export const qualifications = [
  'Currently in Class 12',
  'Passed Class 12',
  'Diploma',
  'Undergraduate degree',
  'Other',
]

export const otherProgrammes = [
  { title: 'B.Sc. Culinary Arts', level: 'UG', duration: '3 years', eligibility: '10+2, any stream' },
  { title: 'Diploma in Food Production', level: 'Diploma', duration: '1 year', eligibility: 'Class 10 pass' },
  { title: 'Master of Hospitality Management', level: 'PG', duration: '2 years', eligibility: 'Any bachelor’s degree' },
]
