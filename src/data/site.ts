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
  address: ['School of Hotel Management, Block C', '[Street address]', '[City, State, PIN]'],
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
      { label: 'Specialisations', to: '/hotel-management#specialisations' },
      { label: 'Faculty', to: '/about#faculty' },
      { label: 'Academic calendar', to: '/admissions#dates' },
    ],
  },
  { label: 'Hotel Management', to: '/hotel-management' },
  { label: 'Campus Life', to: '/campus' },
  { label: 'Placements', to: '/placements' },
  { label: 'Admissions', to: '/admissions' },
  { label: 'Contact', to: '/contact' },
]

/* Programme */

export const programme = {
  name: 'Bachelor of Hotel Management',
  abbr: 'BHM',
  level: 'Undergraduate (Honours)',
  duration: '4 years, 8 semesters',
  credits: '145 credits',
  intake: '[number] seats',
  industrialTraining: '22 weeks, in Semester V',
  eligibility:
    'Pass in Class 12 (10+2) or equivalent from a recognised board, in any stream, with at least [50]% aggregate. Applicants who are awaiting results may apply.',
  ageLimit: 'No upper age limit',
  fees: 'Published with the admission notification',
}

export const specialisations = [
  { title: 'Food Production', image: 'kitchen-pass', text: 'Larder, pastry and the hot kitchen, menu costing and kitchen hygiene audits. Electives in Semesters VI and VII include regional Indian cuisine and modern plating.' },
  { title: 'Food & Beverage Service', image: 'restaurant-set', text: 'Restaurant and banquet service, wine and beverage studies, and running the floor during the Thursday lunch service.' },
  { title: 'Front Office', image: 'lobby-lounge', text: 'Reservations, guest relations, night audit and the property management system used in the front office lab.' },
  { title: 'Accommodation Operations', image: 'room-classic', text: 'Room standards, linen and laundry, contract cleaning and the business side of housekeeping in large hotels.' },
  { title: 'Hospitality Management', image: 'team-meeting', text: 'For students who want to move into general management: finance, HR, sales and revenue.' },
  { title: 'Events', image: 'banquet-table', text: 'Planning, costing and running conferences and weddings. Students run the school’s annual food festival as their project.' },
]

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
  'Run the day-to-day work of kitchen, restaurant, front office and housekeeping departments to the standard expected in a full-service hotel.',
  'Handle guests well, including complaints, and adjust service for guests from different cultures.',
  'Read a P&L statement, cost a menu, and use occupancy and rate data to make pricing decisions.',
  'Supervise a shift team, plan rosters and train new staff.',
  'Apply food safety, fire safety and hospitality law in daily operations.',
  'Carry out a small research project and present the findings in writing and in person.',
]

/* Home */

export const heroSlides = [
  { image: 'hero-dining', caption: 'Lunch service in the training restaurant' },
  { image: 'hero-chef', caption: 'Advanced kitchen practical, Semester IV' },
  { image: 'hero-banquet', caption: 'Banquet hall set for the annual dinner' },
]

export const notices = [
  { date: '18 Dec 2026', title: 'Admission notification for BHM 2027–28 published', to: '/admissions' },
  { date: '12 Dec 2026', title: 'Semester III practical examination timetable', to: '/hotel-management#curriculum' },
  { date: '05 Dec 2026', title: 'Industrial training allotment list, Semester V (2027 batch)', to: '/placements#training' },
  { date: '28 Nov 2026', title: 'Winter break: the school office stays open on Saturdays', to: '/contact' },
  { date: '20 Nov 2026', title: 'Call for volunteers: UStudy Food Festival 2027', to: '/campus' },
]

export const events = [
  { day: '17', month: 'Jan', year: '2027', title: 'Open day for applicants and parents', place: 'Block C, 10.00 am', text: 'Tour the kitchens and training rooms, sit in on a practical, and meet the admissions team.' },
  { day: '06', month: 'Feb', year: '2027', title: 'Guest lecture: running a 300-room hotel', place: 'Seminar Hall 2, 2.30 pm', text: 'A talk by a visiting general manager, followed by questions from final-year students.' },
  { day: '12', month: 'Mar', year: '2027', title: 'UStudy Food Festival', place: 'Main lawn, 12.00 – 9.00 pm', text: 'Organised by the third-year events class. Open to the public.' },
]

export const testimonials = [
  { name: 'Ananya R.', role: 'BHM, 4th year', quote: 'The first month in the kitchen I mostly burnt things. By the end of second year I was running the pass on Thursdays. Nobody talks about how much you learn from getting it wrong in front of a chef who doesn’t let it go.' },
  { name: 'Daniel M.', role: 'BHM graduate, front office', quote: 'Night audit in the lab felt pointless until my training hotel put me on nights in week three. I already knew the system, so I wasn’t the one holding everyone up.' },
  { name: 'Arjun K.', role: 'BHM, 3rd year', quote: 'I came in wanting to be a chef and I’m leaving wanting to do events. The training placement is where that changed.' },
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
  { name: '[Name]', designation: 'Assistant Professor', qualification: 'MA French, DALF C1', area: 'French language' },
]

/* Campus */

export type GalleryItem = { image: string; title: string; category: 'Kitchens' | 'Service' | 'Rooms' | 'Academic' | 'Student life'; text: string }

export const gallery: GalleryItem[] = [
  { image: 'kitchen-pass', title: 'Advanced kitchen', category: 'Kitchens', text: 'The hot pass during a Semester IV practical.' },
  { image: 'cooking-class', title: 'Basic training kitchen', category: 'Kitchens', text: 'Twenty individual stations, used by first-year batches.' },
  { image: 'bakery', title: 'Bakery & pastry lab', category: 'Kitchens', text: 'Deck oven, proving cabinet and marble benches.' },
  { image: 'spices', title: 'Regional cuisine room', category: 'Kitchens', text: 'Used for the regional Indian cuisine elective.' },
  { image: 'restaurant-set', title: 'Training restaurant', category: 'Service', text: 'Seats 48. Open to guests for lunch on Thursdays.' },
  { image: 'bar', title: 'Beverage lab', category: 'Service', text: 'A working bar counter for beverage practicals.' },
  { image: 'banquet-table', title: 'Banquet hall', category: 'Service', text: 'Seats up to 200 for dinners and conferences.' },
  { image: 'lobby-lounge', title: 'Front office lab', category: 'Rooms', text: 'Reception counter, lobby lounge and PMS terminals.' },
  { image: 'room-classic', title: 'Housekeeping lab', category: 'Rooms', text: 'One of six furnished training rooms.' },
  { image: 'room-suite', title: 'Training suite', category: 'Rooms', text: 'Used for room inspection and VIP set-up practicals.' },
  { image: 'computer-lab', title: 'Computer lab', category: 'Academic', text: '40 systems with reservation and accounting software.' },
  { image: 'lecture-hall', title: 'Seminar Hall 2', category: 'Academic', text: 'Where most guest lectures are held.' },
  { image: 'library', title: 'Library', category: 'Academic', text: 'The hospitality and culinary collection is on the first floor.' },
  { image: 'cafe-green', title: 'Student café', category: 'Student life', text: 'Run by second-year students as part of their F&B course.' },
  { image: 'students-study', title: 'Study rooms', category: 'Student life', text: 'Bookable group rooms next to the library.' },
  { image: 'auditorium', title: 'Auditorium', category: 'Student life', text: 'Cultural night, convocation and the induction programme.' },
]

/* Placements */

export const stats = [
  { value: '[xx]%', label: 'of the 2026 batch placed by convocation' },
  { value: '[xx]', label: 'organisations recruiting on campus in 2025–26' },
  { value: '22 weeks', label: 'of industrial training for every student' },
  { value: '[xx]', label: 'guest lectures and industry visits last year' },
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
  'Medical fitness certificate (form provided after the offer)',
]

export const importantDates = [
  { event: 'Applications open', date: '18 December 2026' },
  { event: 'Open day for applicants', date: '17 January 2027' },
  { event: 'Last date to apply', date: '30 April 2027' },
  { event: 'Aptitude test and interview', date: '17–19 May 2027' },
  { event: 'First list of offers', date: '2 June 2027' },
  { event: 'Fee payment and document check', date: 'by 20 June 2027' },
  { event: 'Induction week', date: '26–30 July 2027' },
  { event: 'Classes begin', date: '2 August 2027' },
]

export const faqs = [
  { q: 'I took commerce / arts in Class 12. Can I apply?', a: 'Yes. Any stream is accepted. What we look at in the interview is whether you can communicate clearly and whether you actually want to work in hotels.' },
  { q: 'Is there an entrance exam?', a: 'There is a short aptitude test (general awareness, English, reasoning) and an interview on the same day. There is no separate national entrance exam for this programme.' },
  { q: 'My Class 12 results are not out yet.', a: 'You can still apply and take the test. Your admission will be confirmed once you submit the mark sheet.' },
  { q: 'Is the industrial training paid?', a: 'Most hotels pay a monthly stipend to trainees, but the amount varies and some do not. Training is compulsory and carries 22 credits.' },
  { q: 'Do I have to stay in the hostel?', a: 'No. Hostel rooms are available for both men and women on a first-come basis. Day scholars are welcome.' },
  { q: 'Do I need to buy uniforms and knives?', a: 'Yes. Chef’s whites, a service uniform and a basic knife kit are required from the first week. The list is sent with your offer letter.' },
  { q: 'Is placement guaranteed?', a: 'No institution can honestly guarantee a job. The placement cell arranges campus interviews and prepares you for them; the offer depends on you.' },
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
