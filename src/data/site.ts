/**
 * SITE CONTENT
 * Edit this file to update the website.
 *
 * "Ardenmoor University" is a placeholder name. Dates, notices, people and
 * figures below are sample content for a fictional institution. Replace them
 * with the university's verified information before the site goes live.
 * Anything that must never be guessed (accreditations, address, phone numbers)
 * is left in [square brackets].
 */

export const university = {
  name: 'Ardenmoor University',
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
      { label: 'Bachelor of Hotel Management', to: '/hotel-management' },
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

export type Subject = { code: string; title: string; type: 'Theory' | 'Practical' | 'Project' | 'Training'; credits: number }

export const curriculum: { semester: string; theme: string; image: string; subjects: Subject[] }[] = [
  {
    semester: 'Semester I',
    theme: 'Foundation',
    image: '/images/cooking-class.jpg', // stock photo, replace later
    subjects: [
      { code: 'BHM101', title: 'Introduction to Hospitality', type: 'Theory', credits: 3 },
      { code: 'BHM102', title: 'Food Production I', type: 'Practical', credits: 4 },
      { code: 'BHM103', title: 'Food & Beverage Service I', type: 'Practical', credits: 3 },
      { code: 'BHM104', title: 'Front Office I', type: 'Theory', credits: 3 },
      { code: 'BHM105', title: 'Housekeeping Operations I', type: 'Practical', credits: 3 },
      { code: 'BHM106', title: 'Communication Skills in English', type: 'Theory', credits: 3 },
    ],
  },
  {
    semester: 'Semester II',
    theme: 'Foundation',
    image: '/images/restaurant-set.jpg', // stock photo, replace later
    subjects: [
      { code: 'BHM201', title: 'Food Production II', type: 'Practical', credits: 4 },
      { code: 'BHM202', title: 'Food & Beverage Service II', type: 'Practical', credits: 3 },
      { code: 'BHM203', title: 'Front Office Management', type: 'Theory', credits: 3 },
      { code: 'BHM204', title: 'Food Safety, Hygiene & Nutrition', type: 'Theory', credits: 3 },
      { code: 'BHM205', title: 'Computer Applications in Hotels', type: 'Practical', credits: 2 },
      { code: 'BHM206', title: 'French I', type: 'Theory', credits: 2 },
    ],
  },
  {
    semester: 'Semester III',
    theme: 'Operations',
    image: '/images/kitchen-pass.jpg', // stock photo, replace later
    subjects: [
      { code: 'BHM301', title: 'Quantity Food Production', type: 'Practical', credits: 4 },
      { code: 'BHM302', title: 'Beverage Studies & Bar Operations', type: 'Practical', credits: 3 },
      { code: 'BHM303', title: 'Housekeeping Operations II', type: 'Practical', credits: 3 },
      { code: 'BHM304', title: 'Hospitality Accounting', type: 'Theory', credits: 3 },
      { code: 'BHM305', title: 'Tourism Studies', type: 'Theory', credits: 2 },
      { code: 'BHM306', title: 'French II', type: 'Theory', credits: 2 },
    ],
  },
  {
    semester: 'Semester IV',
    theme: 'Operations',
    image: '/images/room-classic.jpg', // stock photo, replace later
    subjects: [
      { code: 'BHM401', title: 'Advanced Food Production & Bakery', type: 'Practical', credits: 4 },
      { code: 'BHM402', title: 'Banquet & Specialised Service', type: 'Practical', credits: 3 },
      { code: 'BHM403', title: 'Front Office Systems (PMS)', type: 'Practical', credits: 2 },
      { code: 'BHM404', title: 'Hotel Marketing', type: 'Theory', credits: 3 },
      { code: 'BHM405', title: 'Facility Planning & Maintenance', type: 'Theory', credits: 3 },
      { code: 'BHM406', title: 'Pre-training Workshop', type: 'Project', credits: 1 },
    ],
  },
  {
    semester: 'Semester V',
    theme: 'Industrial training',
    image: '/images/hotel-exterior.jpg', // stock photo, replace later
    subjects: [
      { code: 'BHM501', title: 'Industrial Training (22 weeks)', type: 'Training', credits: 16 },
      { code: 'BHM502', title: 'Training Logbook & Report', type: 'Project', credits: 4 },
      { code: 'BHM503', title: 'Viva Voce', type: 'Project', credits: 2 },
    ],
  },
  {
    semester: 'Semester VI',
    theme: 'Management',
    image: '/images/team-meeting.jpg', // stock photo, replace later
    subjects: [
      { code: 'BHM601', title: 'Human Resource Management', type: 'Theory', credits: 3 },
      { code: 'BHM602', title: 'Hospitality Law', type: 'Theory', credits: 3 },
      { code: 'BHM603', title: 'Food & Beverage Management', type: 'Theory', credits: 3 },
      { code: 'BHM604', title: 'Accommodation Management', type: 'Theory', credits: 3 },
      { code: 'BHM605', title: 'Research Methodology', type: 'Theory', credits: 2 },
      { code: 'BHM606', title: 'Specialisation Elective I', type: 'Practical', credits: 4 },
    ],
  },
  {
    semester: 'Semester VII',
    theme: 'Specialisation',
    image: '/images/chef-plating.jpg', // stock photo, replace later
    subjects: [
      { code: 'BHM701', title: 'Revenue Management', type: 'Theory', credits: 3 },
      { code: 'BHM702', title: 'Event Planning & Management', type: 'Theory', credits: 3 },
      { code: 'BHM703', title: 'Financial Management for Hotels', type: 'Theory', credits: 3 },
      { code: 'BHM704', title: 'Sustainability in Hospitality', type: 'Theory', credits: 2 },
      { code: 'BHM705', title: 'Specialisation Elective II', type: 'Practical', credits: 4 },
      { code: 'BHM706', title: 'Dissertation, Part 1', type: 'Project', credits: 3 },
    ],
  },
  {
    semester: 'Semester VIII',
    theme: 'Capstone',
    image: '/images/students-laptop.jpg', // stock photo, replace later
    subjects: [
      { code: 'BHM801', title: 'Strategic Hospitality Management', type: 'Theory', credits: 3 },
      { code: 'BHM802', title: 'Entrepreneurship', type: 'Theory', credits: 3 },
      { code: 'BHM803', title: 'Leadership & Organisational Behaviour', type: 'Theory', credits: 3 },
      { code: 'BHM804', title: 'Training Hotel Capstone', type: 'Practical', credits: 4 },
      { code: 'BHM805', title: 'Dissertation, Part 2', type: 'Project', credits: 5 },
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
  { date: '20 Nov 2026', title: 'Call for volunteers: Ardenmoor Food Festival 2027', to: '/campus' },
]

export const events = [
  { day: '17', month: 'Jan', year: '2027', title: 'Open day for applicants and parents', place: 'Block C, 10.00 am', text: 'Tour the kitchens and training rooms, sit in on a practical, and meet the admissions team.' },
  { day: '06', month: 'Feb', year: '2027', title: 'Guest lecture: running a 300-room hotel', place: 'Seminar Hall 2, 2.30 pm', text: 'A talk by a visiting general manager, followed by questions from final-year students.' },
  { day: '12', month: 'Mar', year: '2027', title: 'Ardenmoor Food Festival', place: 'Main lawn, 12.00 – 9.00 pm', text: 'Organised by the third-year events class. Open to the public.' },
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
