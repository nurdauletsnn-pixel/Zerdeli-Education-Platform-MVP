// Mock data for Zerdeli Education Management System

// ========== TYPE DEFINITIONS ==========

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  iin: string; // 12 digits
  profileSubjects: string[]; // Profile subjects for UNT
  courses: string[]; // Course IDs
  dateOfBirth: string;
  gender: 'male' | 'female';
  phone: string;
  parentName: string;
  parentPhone: string;
  address: string;
  email: string;
  password?: string;
  avatar?: string;
  group?: string;
  curator?: string;
  status: 'active' | 'frozen' | 'inactive';
  enrollmentDate: string;
  attendanceRate: number;
  averageScore: number;
  absenceCount: number;
  attendanceHistory: AttendanceRecord[];
  scoreHistory: ScoreRecord[];
  notes: Note[];
}

export interface Professor {
  id: string;
  role: 'curator' | 'teacher';
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female';
  address: string;
  university?: string;
  specialization: string;
  subjects: string[]; // For teachers
  profileSubjects?: string[]; // For curators
  groups: string[];
  avatar?: string;
  employmentDate: string;
  status: 'active' | 'inactive';
}

export interface Course {
  id: string;
  code: string;
  name: string;
  description: string;
  department: string;
  professor: string; // Professor ID
  professorName: string;
  subjects: string[]; // UNT subjects
  credits: number;
  duration: number; // weeks
  maxStudents: number;
  enrolledStudents: number;
  schedule: string;
  semester: string;
  type: string;
  status: 'active' | 'inactive' | 'full';
  image?: string;
  startDate: string;
  endDate: string;
}

export interface AttendanceRecord {
  date: string;
  status: 'present' | 'absent' | 'late';
  subject?: string;
}

export interface ScoreRecord {
  date: string;
  subject: string;
  score: number;
  maxScore: number;
  type: 'quiz' | 'homework' | 'exam' | 'project';
}

export interface Note {
  id: string;
  author: string;
  date: string;
  content: string;
  type: 'general' | 'alert' | 'achievement';
}

// ========== PROFESSORS DATA ==========

export const mockProfessors: Professor[] = [
  {
    id: 'PROF001',
    role: 'teacher',
    firstName: 'Қайрат',
    lastName: 'Нұрланов',
    email: 'kairat.nurlanov@zerdeli.kz',
    phone: '+7 701 111 2222',
    dateOfBirth: '1985-05-15',
    gender: 'male',
    address: 'г. Алматы, мкр. Самал-2, д. 45',
    university: 'КазНУ им. аль-Фараби',
    specialization: 'Математика и информатика',
    subjects: ['Математика', 'Алгебра', 'Геометрия'],
    groups: ['Math-A1', 'Math-A2'],
    employmentDate: '2020-09-01',
    status: 'active',
  },
  {
    id: 'PROF002',
    role: 'teacher',
    firstName: 'Асем',
    lastName: 'Жұмабаева',
    email: 'asem.zhumabayeva@zerdeli.kz',
    phone: '+7 702 222 3333',
    dateOfBirth: '1988-08-22',
    gender: 'female',
    address: 'г. Алматы, ул. Фурманова, д. 120',
    university: 'КБТУ',
    specialization: 'Физика',
    subjects: ['Физика', 'Механика', 'Электродинамика'],
    groups: ['Physics-B2', 'Physics-B3'],
    employmentDate: '2019-01-15',
    status: 'active',
  },
  {
    id: 'PROF003',
    role: 'teacher',
    firstName: 'Гүлнар',
    lastName: 'Оразбаева',
    email: 'gulnar.orazbayeva@zerdeli.kz',
    phone: '+7 705 333 4444',
    dateOfBirth: '1990-03-10',
    gender: 'female',
    address: 'г. Алматы, пр. Достык, д. 78',
    university: 'КазНУ им. аль-Фараби',
    specialization: 'Химия',
    subjects: ['Химия', 'Органическая химия', 'Неорганическая химия'],
    groups: ['Chemistry-C1'],
    employmentDate: '2021-09-01',
    status: 'active',
  },
  {
    id: 'CUR001',
    role: 'curator',
    firstName: 'Сауле',
    lastName: 'Әміров',
    email: 'saule.amirov@zerdeli.kz',
    phone: '+7 707 444 5555',
    dateOfBirth: '1987-11-25',
    gender: 'female',
    address: 'г. Алматы, мкр. Аксай-4, д. 32',
    university: 'Абай атындағы ҚазҰПУ',
    specialization: 'Педагогика и психология',
    profileSubjects: ['Математика', 'Физика'],
    groups: ['Math-A1', 'Physics-B2'],
    employmentDate: '2018-08-20',
    status: 'active',
  },
  {
    id: 'CUR002',
    role: 'curator',
    firstName: 'Алмас',
    lastName: 'Сейітов',
    email: 'almas.seitov@zerdeli.kz',
    phone: '+7 708 555 6666',
    dateOfBirth: '1989-06-18',
    gender: 'male',
    address: 'г. Алматы, ул. Розыбакиева, д. 156',
    university: 'ЕНУ им. Л.Н. Гумилева',
    specialization: 'Менеджмент в образовании',
    profileSubjects: ['Химия', 'Биология'],
    groups: ['Chemistry-C1', 'Biology-D1'],
    employmentDate: '2020-02-10',
    status: 'active',
  },
];

// ========== COURSES DATA ==========

export const mockCourses: Course[] = [
  {
    id: 'CS101',
    code: 'MATH-101',
    name: 'Математика. Подготовка к ЕНТ',
    description: 'Комплексный курс подготовки к ЕНТ по математике. Включает все разделы: алгебру, геометрию, начала анализа.',
    department: 'Математика',
    professor: 'PROF001',
    professorName: 'Қайрат Нұрланов',
    subjects: ['Математика', 'Алгебра', 'Геометрия'],
    credits: 3,
    duration: 16,
    maxStudents: 30,
    enrolledStudents: 45,
    schedule: 'Пн, Ср, Пт - 10:00 AM',
    semester: 'Весна 2025',
    type: 'Основной курс',
    status: 'active',
    startDate: '2025-01-15',
    endDate: '2025-05-30',
  },
  {
    id: 'PHY301',
    code: 'PHYS-201',
    name: 'Физика. Углубленный курс',
    description: 'Углубленная подготовка по физике для ЕНТ. Механика, термодинамика, электродинамика, оптика.',
    department: 'Физика',
    professor: 'PROF002',
    professorName: 'Асем Жұмабаева',
    subjects: ['Физика', 'Механика'],
    credits: 4,
    duration: 16,
    maxStudents: 25,
    enrolledStudents: 32,
    schedule: 'Вт, Чт - 2:00 PM',
    semester: 'Весна 2025',
    type: 'Основной курс',
    status: 'active',
    startDate: '2025-01-15',
    endDate: '2025-05-30',
  },
  {
    id: 'CHEM202',
    code: 'CHEM-101',
    name: 'Органическая химия',
    description: 'Полный курс органической хим��и для подготовки к ЕНТ. Теория и практика решения задач.',
    department: 'Химия',
    professor: 'PROF003',
    professorName: 'Гүлнар Оразбаева',
    subjects: ['Химия', 'Органическая химия'],
    credits: 3,
    duration: 16,
    maxStudents: 20,
    enrolledStudents: 38,
    schedule: 'Пн, Ср, Пт - 1:00 PM',
    semester: 'Весна 2025',
    type: 'Основной курс',
    status: 'active',
    startDate: '2025-01-15',
    endDate: '2025-05-30',
  },
  {
    id: 'BIO102',
    code: 'BIO-101',
    name: 'Клеточная биология',
    description: 'Основы биологии клетки. Подготовка к ЕНТ по биологии.',
    department: 'Биология',
    professor: 'PROF003',
    professorName: 'Гүлнар Оразбаева',
    subjects: ['Биология'],
    credits: 3,
    duration: 16,
    maxStudents: 30,
    enrolledStudents: 50,
    schedule: 'Вт, Чт - 9:00 AM',
    semester: 'Весна 2025',
    type: 'Основной курс',
    status: 'full',
    startDate: '2025-01-15',
    endDate: '2025-05-30',
  },
  {
    id: 'ENG101',
    code: 'ENG-101',
    name: 'Английский язык для ЕНТ',
    description: 'Комплексная подготовка по английскому языку.',
    department: 'Иностранные языки',
    professor: 'PROF001',
    professorName: 'Қайрат Нұрланов',
    subjects: ['Английский язык'],
    credits: 3,
    duration: 16,
    maxStudents: 30,
    enrolledStudents: 25,
    schedule: 'Вт, Чт - 11:00 AM',
    semester: 'Весна 2025',
    type: 'Основной курс',
    status: 'active',
    startDate: '2025-01-15',
    endDate: '2025-05-30',
  },
  {
    id: 'HIST203',
    code: 'HIST-201',
    name: 'История Казахстана',
    description: 'Полный курс истории Казахстана для ЕНТ.',
    department: 'История',
    professor: 'PROF002',
    professorName: 'Асем Жұмабаева',
    subjects: ['История Казахстана'],
    credits: 3,
    duration: 16,
    maxStudents: 30,
    enrolledStudents: 0,
    schedule: 'Пн, Ср - 4:00 PM',
    semester: 'Весна 2025',
    type: 'Основной курс',
    status: 'inactive',
    startDate: '2025-01-15',
    endDate: '2025-05-30',
  },
];

// ========== STUDENTS DATA (Updated) ==========

export const mockStudents: Student[] = [
  {
    id: 'STU001',
    firstName: 'Айгерім',
    lastName: 'Бекова',
    iin: '041205400123',
    profileSubjects: ['Математика', 'Физика', 'Информатика'],
    courses: ['CS101', 'PHY301'],
    dateOfBirth: '2004-12-05',
    gender: 'female',
    phone: '+7 701 234 5678',
    parentName: 'Бекова Гүлжан',
    parentPhone: '+7 701 234 5679',
    address: 'г. Алматы, мкр. Алатау, д. 12, кв. 45',
    email: 'aigerim.bekova@zerdeli.kz',
    password: 'password123',
    avatar: 'https://via.placeholder.com/150/4F46E5/FFFFFF?text=AB',
    group: 'Math-A1',
    curator: 'Сауле Әміров',
    status: 'active',
    enrollmentDate: '2024-09-01',
    attendanceRate: 95,
    averageScore: 88,
    absenceCount: 2,
    attendanceHistory: [
      { date: '2025-03-20', status: 'present' },
      { date: '2025-03-19', status: 'present' },
      { date: '2025-03-18', status: 'present' },
      { date: '2025-03-17', status: 'absent' },
      { date: '2025-03-14', status: 'present' },
    ],
    scoreHistory: [
      { date: '2025-03-15', subject: 'Mathematics', score: 92, maxScore: 100, type: 'exam' },
      { date: '2025-03-10', subject: 'Physics', score: 85, maxScore: 100, type: 'quiz' },
      { date: '2025-03-05', subject: 'Mathematics', score: 88, maxScore: 100, type: 'homework' },
      { date: '2025-02-28', subject: 'Chemistry', score: 90, maxScore: 100, type: 'exam' },
    ],
    notes: [
      {
        id: 'N001',
        author: 'Сауле Әміров',
        date: '2025-03-15',
        content: 'Excellent progress in mathematics. Ready for advanced topics.',
        type: 'achievement'
      }
    ]
  },
  {
    id: 'STU002',
    firstName: 'Данияр',
    lastName: 'Төлеген',
    iin: '040515400124',
    profileSubjects: ['Физика', 'Математика'],
    courses: ['PHY301', 'CS101'],
    dateOfBirth: '2004-05-15',
    gender: 'male',
    phone: '+7 702 345 6789',
    parentName: 'Төлеген Нұрлан',
    parentPhone: '+7 702 345 6790',
    address: 'г. Алматы, мкр. Алатау, д. 15, кв. 50',
    email: 'daniyar.tolegen@zerdeli.kz',
    password: 'password123',
    group: 'Physics-B2',
    curator: 'Сауле Әміров',
    status: 'risk',
    enrollmentDate: '2024-09-01',
    attendanceRate: 68,
    averageScore: 62,
    absenceCount: 12,
    attendanceHistory: [
      { date: '2025-03-20', status: 'absent' },
      { date: '2025-03-19', status: 'present' },
      { date: '2025-03-18', status: 'absent' },
      { date: '2025-03-17', status: 'absent' },
      { date: '2025-03-14', status: 'present' },
    ],
    scoreHistory: [
      { date: '2025-03-15', subject: 'Physics', score: 55, maxScore: 100, type: 'exam' },
      { date: '2025-03-10', subject: 'Mathematics', score: 62, maxScore: 100, type: 'quiz' },
      { date: '2025-03-05', subject: 'Physics', score: 58, maxScore: 100, type: 'homework' },
      { date: '2025-02-28', subject: 'Chemistry', score: 72, maxScore: 100, type: 'exam' },
    ],
    notes: [
      {
        id: 'N002',
        author: 'Сауле Әміров',
        date: '2025-03-18',
        content: 'High absence rate. Scores declining. Requires immediate intervention.',
        type: 'alert'
      }
    ]
  },
  {
    id: 'STU003',
    firstName: 'Жанара',
    lastName: 'Қасымова',
    iin: '040820400125',
    profileSubjects: ['Математика', 'Физика'],
    courses: ['CS101', 'PHY301'],
    dateOfBirth: '2004-08-20',
    gender: 'female',
    phone: '+7 705 456 7890',
    parentName: 'Қасымова Айжан',
    parentPhone: '+7 705 456 7891',
    address: 'г. Алматы, мкр. Алатау, д. 20, кв. 60',
    email: 'zhanara.kasymova@zerdeli.kz',
    password: 'password123',
    group: 'Math-A1',
    curator: 'Алмас Сейітов',
    status: 'new',
    enrollmentDate: '2025-03-01',
    attendanceRate: 100,
    averageScore: 78,
    absenceCount: 0,
    attendanceHistory: [
      { date: '2025-03-20', status: 'present' },
      { date: '2025-03-19', status: 'present' },
      { date: '2025-03-18', status: 'present' },
      { date: '2025-03-17', status: 'present' },
      { date: '2025-03-14', status: 'present' },
    ],
    scoreHistory: [
      { date: '2025-03-15', subject: 'Mathematics', score: 75, maxScore: 100, type: 'quiz' },
      { date: '2025-03-10', subject: 'Physics', score: 80, maxScore: 100, type: 'homework' },
    ],
    notes: [
      {
        id: 'N003',
        author: 'Алмас Сейітов',
        date: '2025-03-05',
        content: 'New student. Onboarding in progress. Showing good adaptation.',
        type: 'general'
      }
    ]
  },
  {
    id: 'STU004',
    firstName: 'Нұрлан',
    lastName: 'Әбдіғалиев',
    iin: '040925400126',
    profileSubjects: ['Химия', 'Биология'],
    courses: ['CHEM202', 'BIO102'],
    dateOfBirth: '2004-09-25',
    gender: 'male',
    phone: '+7 707 567 8901',
    parentName: 'Әбдіғалиев Нұрлан',
    parentPhone: '+7 707 567 8902',
    address: 'г. Алматы, мкр. Алатау, д. 25, кв. 70',
    email: 'nurlan.abdigaliev@zerdeli.kz',
    password: 'password123',
    group: 'Chemistry-C1',
    curator: 'Сауле Әміров',
    status: 'active',
    enrollmentDate: '2024-09-01',
    attendanceRate: 92,
    averageScore: 85,
    absenceCount: 3,
    attendanceHistory: [
      { date: '2025-03-20', status: 'present' },
      { date: '2025-03-19', status: 'present' },
      { date: '2025-03-18', status: 'late' },
      { date: '2025-03-17', status: 'present' },
      { date: '2025-03-14', status: 'present' },
    ],
    scoreHistory: [
      { date: '2025-03-15', subject: 'Chemistry', score: 88, maxScore: 100, type: 'exam' },
      { date: '2025-03-10', subject: 'Biology', score: 82, maxScore: 100, type: 'quiz' },
      { date: '2025-03-05', subject: 'Chemistry', score: 85, maxScore: 100, type: 'homework' },
      { date: '2025-02-28', subject: 'Mathematics', score: 87, maxScore: 100, type: 'exam' },
    ],
    notes: []
  },
  {
    id: 'STU005',
    firstName: 'Сымбат',
    lastName: 'Төлепова',
    iin: '041030400127',
    profileSubjects: ['Физика', 'Математика'],
    courses: ['PHY301', 'CS101'],
    dateOfBirth: '2004-10-30',
    gender: 'female',
    phone: '+7 708 678 9012',
    parentName: 'Төлепова Айжан',
    parentPhone: '+7 708 678 9013',
    address: 'г. Алматы, мкр. Алатау, д. 30, кв. 80',
    email: 'symbat.tolepova@zerdeli.kz',
    password: 'password123',
    group: 'Physics-B2',
    curator: 'Алмас Сейітов',
    status: 'active',
    enrollmentDate: '2024-09-01',
    attendanceRate: 88,
    averageScore: 91,
    absenceCount: 4,
    attendanceHistory: [
      { date: '2025-03-20', status: 'present' },
      { date: '2025-03-19', status: 'present' },
      { date: '2025-03-18', status: 'present' },
      { date: '2025-03-17', status: 'present' },
      { date: '2025-03-14', status: 'absent' },
    ],
    scoreHistory: [
      { date: '2025-03-15', subject: 'Physics', score: 95, maxScore: 100, type: 'exam' },
      { date: '2025-03-10', subject: 'Mathematics', score: 90, maxScore: 100, type: 'quiz' },
      { date: '2025-03-05', subject: 'Physics', score: 88, maxScore: 100, type: 'homework' },
      { date: '2025-02-28', subject: 'Chemistry', score: 92, maxScore: 100, type: 'exam' },
    ],
    notes: []
  },
  {
    id: 'STU006',
    firstName: 'Арман',
    lastName: 'Серікбаев',
    iin: '041135400128',
    profileSubjects: ['Математика', 'Физика'],
    courses: ['CS101', 'PHY301'],
    dateOfBirth: '2004-11-35',
    gender: 'male',
    phone: '+7 709 789 0123',
    parentName: 'Серікбаев Нұрлан',
    parentPhone: '+7 709 789 0124',
    address: 'г. Алматы, мкр. Алатау, д. 35, кв. 90',
    email: 'arman.serikbayev@zerdeli.kz',
    password: 'password123',
    group: 'Math-A1',
    curator: 'Сауле Әміров',
    status: 'risk',
    enrollmentDate: '2024-09-01',
    attendanceRate: 75,
    averageScore: 68,
    absenceCount: 9,
    attendanceHistory: [
      { date: '2025-03-20', status: 'absent' },
      { date: '2025-03-19', status: 'present' },
      { date: '2025-03-18', status: 'present' },
      { date: '2025-03-17', status: 'absent' },
      { date: '2025-03-14', status: 'present' },
    ],
    scoreHistory: [
      { date: '2025-03-15', subject: 'Mathematics', score: 65, maxScore: 100, type: 'exam' },
      { date: '2025-03-10', subject: 'Physics', score: 70, maxScore: 100, type: 'quiz' },
      { date: '2025-03-05', subject: 'Mathematics', score: 68, maxScore: 100, type: 'homework' },
      { date: '2025-02-28', subject: 'Chemistry', score: 70, maxScore: 100, type: 'exam' },
    ],
    notes: [
      {
        id: 'N004',
        author: 'Сауле Әміров',
        date: '2025-03-12',
        content: 'Attendance issues affecting performance. Parent meeting scheduled.',
        type: 'alert'
      }
    ]
  },
];

export const dashboardStats = {
  totalStudents: 156,
  activeStudents: 142,
  attendanceRate: 87,
  averageScore: 82,
  studentsAtRisk: 12,
  newStudents: 8,
};

export const attendanceTrend = [
  { month: 'Sep', rate: 92 },
  { month: 'Oct', rate: 89 },
  { month: 'Nov', rate: 88 },
  { month: 'Dec', rate: 85 },
  { month: 'Jan', rate: 87 },
  { month: 'Feb', rate: 88 },
  { month: 'Mar', rate: 87 },
];

export const scoreTrend = [
  { month: 'Sep', score: 85 },
  { month: 'Oct', score: 83 },
  { month: 'Nov', score: 82 },
  { month: 'Dec', score: 80 },
  { month: 'Jan', score: 81 },
  { month: 'Feb', score: 82 },
  { month: 'Mar', score: 82 },
];