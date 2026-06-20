/**
 * data.js — Mock data & helper functions
 * Used across the app for seeding state / simulating API responses
 */

/* ── Doctors ─────────────────────────────────────────────── */
export const DOCTORS = [
  { id: 1, name: 'Dr. Sarah Mitchell',   specialty: 'Cardiology',      avatar: '', exp: 14, rating: 4.9, available: true,  fee: 1200 },
  { id: 2, name: 'Dr. James Patel',      specialty: 'Neurology',       avatar: '', exp: 20, rating: 4.8, available: true,  fee: 1500 },
  { id: 3, name: 'Dr. Emily Chen',       specialty: 'Orthopedics',     avatar: '', exp: 10, rating: 4.7, available: false, fee: 1100 },
  { id: 4, name: 'Dr. Michael Torres',   specialty: 'Pediatrics',      avatar: '', exp: 8,  rating: 4.9, available: true,  fee: 900  },
  { id: 5, name: 'Dr. Priya Sharma',     specialty: 'Dermatology',     avatar: '', exp: 12, rating: 4.6, available: true,  fee: 800  },
  { id: 6, name: 'Dr. Robert Kane',      specialty: 'Oncology',        avatar: '', exp: 22, rating: 4.9, available: false, fee: 2000 },
  { id: 7, name: 'Dr. Aisha Johnson',    specialty: 'Gynecology',      avatar: '', exp: 16, rating: 4.8, available: true,  fee: 1000 },
  { id: 8, name: 'Dr. Liam O\'Brien',    specialty: 'General Medicine', avatar: '', exp: 7,  rating: 4.5, available: true,  fee: 600  },
];

/* ── Services ────────────────────────────────────────────── */
export const SERVICES = [
  {
    id: 'emergency',
    slug: 'emergency',
    title: 'Emergency Care',
    icon: '🚨',
    color: '#fdecea',
    accent: '#e74c3c',
    tagline: '24 / 7 Critical Response',
    description: 'Round-the-clock emergency services with trained paramedics, trauma specialists, and state-of-the-art resuscitation facilities.',
    features: ['Trauma bay with 12 beds', 'On-call cardiac team', 'Stroke fast-track protocol', 'Pediatric emergency unit'],
  },
  {
    id: 'cardiology',
    slug: 'cardiology',
    title: 'Cardiology',
    icon: '❤️',
    color: '#fce7f3',
    accent: '#db2777',
    tagline: 'Heart Health Centre',
    description: 'Comprehensive cardiovascular care — from preventive screenings to complex interventional procedures.',
    features: ['Echocardiography', 'Coronary angioplasty', 'Holter monitoring', 'Cardiac rehab program'],
  },
  {
    id: 'neurology',
    slug: 'neurology',
    title: 'Neurology',
    icon: '🧠',
    color: '#ede9fe',
    accent: '#7c3aed',
    tagline: 'Brain & Spine Care',
    description: 'Diagnosis and treatment of conditions affecting the brain, spinal cord, and nervous system.',
    features: ['EEG & EMG diagnostics', 'Epilepsy monitoring unit', 'Stroke management', 'Memory disorders clinic'],
  },
  {
    id: 'orthopedics',
    slug: 'orthopedics',
    title: 'Orthopedics',
    icon: '🦴',
    color: '#ecfdf5',
    accent: '#059669',
    tagline: 'Joint & Bone Health',
    description: 'Surgical and non-surgical treatments for musculoskeletal conditions, sports injuries, and joint replacements.',
    features: ['Joint replacement surgery', 'Sports medicine', 'Spine surgery', 'Physiotherapy center'],
  },
  {
    id: 'pediatrics',
    slug: 'pediatrics',
    title: 'Pediatrics',
    icon: '👶',
    color: '#fffbeb',
    accent: '#d97706',
    tagline: 'Child Health & Wellness',
    description: 'Specialized medical care for infants, children, and adolescents in a child-friendly environment.',
    features: ['Neonatal ICU', 'Vaccination clinic', 'Child development assessment', 'Pediatric surgery'],
  },
];

/* ── Stats ───────────────────────────────────────────────── */
export const STATS = [
  { label: 'Patients Served', value: '48,000+' },
  { label: 'Specialist Doctors', value: '120+' },
  { label: 'Years of Excellence', value: '35' },
  { label: 'Beds', value: '500' },
];

/* ── Testimonials ────────────────────────────────────────── */
export const TESTIMONIALS = [
  { id: 1, name: 'Ramesh K.', text: 'The cardiology team saved my life. Exceptional care and compassionate staff.', rating: 5 },
  { id: 2, name: 'Priyanka S.', text: 'Delivered my baby here — the nurses were wonderful and the NICU team is top-notch.', rating: 5 },
  { id: 3, name: 'Arun M.', text: 'Fast emergency response and thorough follow-up. I trust MediCare completely.', rating: 5 },
];

/* ── Appointment time slots ──────────────────────────────── */
export const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
];

/* ── Helper: generate unique id ──────────────────────────── */
export const genId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

/* ── Helper: format date ─────────────────────────────────── */
export const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
