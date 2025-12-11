export type Grade = {
  subject: string;
  teacher: string;
  semester1: number | null;
  semester2: number | null;
  final: number | null;
};

export type Attendance = {
  date: Date;
  status: 'Present' | 'Absent' | 'Late';
  notes?: string;
};

export type Announcement = {
  id: string;
  title: string;
  date: string;
  content: string;
  author: string;
};

export type Subject = {
  id: string;
  name: string;
  teacher: string;
  description: string;
  topicDetails: string;
  imageId: string;
};

export const student = {
  name: 'Alex Doe',
  email: 'alex.doe@student.edu',
  avatarId: 'student-avatar',
};

export const grades: Grade[] = [
  { subject: 'Mathematics', teacher: 'Mr. John Smith', semester1: 85, semester2: 90, final: 88 },
  { subject: 'Science', teacher: 'Ms. Emily White', semester1: 92, semester2: 88, final: 90 },
  { subject: 'History', teacher: 'Mr. David Green', semester1: 78, semester2: 82, final: 80 },
  { subject: 'English', teacher: 'Ms. Sarah Brown', semester1: 88, semester2: 91, final: 90 },
  { subject: 'Physical Education', teacher: 'Coach Miller', semester1: 95, semester2: 94, final: 95 },
  { subject: 'Art', teacher: 'Ms. Lisa Ray', semester1: 89, semester2: 85, final: 87 },
];

export const attendance: Attendance[] = [
  { date: new Date(2024, 4, 1), status: 'Present' },
  { date: new Date(2024, 4, 2), status: 'Present' },
  { date: new Date(2024, 4, 3), status: 'Absent', notes: 'Doctor\'s appointment' },
  { date: new Date(2024, 4, 6), status: 'Present' },
  { date: new Date(2024, 4, 7), status: 'Late', notes: 'Traffic' },
  { date: new Date(2024, 5, 10), status: 'Present' },
  { date: new Date(2024, 5, 11), status: 'Present' },
  { date: new Date(2024, 5, 12), status: 'Present' },
];

export const announcements: Announcement[] = [
  {
    id: 'ann1',
    title: 'School Spirit Week!',
    date: 'May 20, 2024',
    author: 'Principal Office',
    content: 'Get ready for spirit week starting next Monday! Each day has a different theme: Monday - Pajama Day, Tuesday - Crazy Hair Day, Wednesday - Sports Day, Thursday - Throwback Thursday, and Friday - School Colors Day!',
  },
  {
    id: 'ann2',
    title: 'Mid-Term Exams Schedule',
    date: 'May 15, 2024',
    author: 'Academic Office',
    content: 'Mid-term exams will be held from June 3rd to June 7th. The detailed schedule has been sent to your student emails. Please prepare well and good luck!',
  },
  {
    id: 'ann3',
    title: 'Library Books Due',
    date: 'May 10, 2024',
    author: 'School Library',
    content: 'All library books must be returned by May 30th. Please check for any overdue books to avoid fines. You can check your account on the library portal.',
  },
];

export const subjects: Subject[] = [
  { id: 'math', name: 'Mathematics', teacher: 'Mr. John Smith', imageId: 'subjectMath', description: 'Explore the world of numbers, from algebra to geometry.', topicDetails: 'This course covers linear equations, quadratic functions, geometric shapes and theorems, and basic trigonometry. It aims to build a strong foundation for advanced mathematical concepts.' },
  { id: 'sci', name: 'Science', teacher: 'Ms. Emily White', imageId: 'subjectScience', description: 'Discover the laws of nature, from biology to physics.', topicDetails: 'We will study cell biology, ecosystems, basic principles of chemistry including atomic structure, and an introduction to classical mechanics in physics. Labs are a key component.' },
  { id: 'hist', name: 'History', teacher: 'Mr. David Green', imageId: 'subjectHistory', description: 'Journey through time and learn about past civilizations.', topicDetails: 'This class focuses on World History from ancient civilizations to the modern era. Key topics include ancient Rome, the Middle Ages, the Renaissance, and major world conflicts.' },
  { id: 'eng', name: 'English', teacher: 'Ms. Sarah Brown', imageId: 'subjectEnglish', description: 'Enhance your reading, writing, and communication skills.', topicDetails: 'Students will analyze literature, including novels and poetry, develop essay writing skills, and practice public speaking. Grammar and vocabulary are also emphasized.' },
];
