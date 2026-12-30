export type DemoStandingEntry = {
  position: number;
  racer: { id: string; en: string };
  team: string;
  points: number;
};

export type StandingDivision = {
  id: string;
  label: { id: string; en: string };
  season: string;
  entries: DemoStandingEntry[];
};

export type FeaturedRider = {
  id: string;
  number: string;
  name: string;
  team: string;
  discipline: { id: string; en: string };
  image: string;
};

export const standingDivisions: StandingDivision[] = [
  {
    id: 'rr-150',
    label: { id: 'Road Race • 150cc Open', en: 'Road Race • 150cc Open' },
    season: '2027',
    entries: [
      { position: 1, racer: { id: 'Raka Pratama', en: 'Raka Pratama' }, team: 'Garuda Racing Team', points: 75 },
      { position: 2, racer: { id: 'Dimas Aditya', en: 'Dimas Aditya' }, team: 'Surya Motorsport', points: 62 },
      { position: 3, racer: { id: 'Bagas Saputra', en: 'Bagas Saputra' }, team: 'Nusantara Speed', points: 54 },
      { position: 4, racer: { id: 'Fajar Nugroho', en: 'Fajar Nugroho' }, team: 'Bima MX', points: 48 },
      { position: 5, racer: { id: 'Aldi Mahendra', en: 'Aldi Mahendra' }, team: 'Java Velocity', points: 41 },
      { position: 6, racer: { id: 'Reza Kurniawan', en: 'Reza Kurniawan' }, team: 'Merah Putih Racing', points: 36 },
      { position: 7, racer: { id: 'Yoga Permana', en: 'Yoga Permana' }, team: 'Kencana Pit', points: 30 },
      { position: 8, racer: { id: 'Ilham Akbar', en: 'Ilham Akbar' }, team: 'Tunas Balap', points: 25 },
      { position: 9, racer: { id: 'Naufal Hakim', en: 'Naufal Hakim' }, team: 'Apex Mandiri', points: 19 },
      { position: 10, racer: { id: 'Hendra Wijaya', en: 'Hendra Wijaya' }, team: 'Sentul Track Club', points: 14 },
    ],
  },
  {
    id: 'db-250',
    label: { id: 'Drag Bike • Open 250cc', en: 'Drag Bike • Open 250cc' },
    season: '2027',
    entries: [
      { position: 1, racer: { id: 'Bagas Saputra', en: 'Bagas Saputra' }, team: 'Nusantara Speed', points: 50 },
      { position: 2, racer: { id: 'Budi Santoso', en: 'Budi Santoso' }, team: 'LineLock Jakarta', points: 42 },
      { position: 3, racer: { id: 'Arif Hidayat', en: 'Arif Hidayat' }, team: 'QuarterMile ID', points: 34 },
      { position: 4, racer: { id: 'Rizal Fauzi', en: 'Rizal Fauzi' }, team: 'Sprint Lab', points: 28 },
      { position: 5, racer: { id: 'Taufik Rahman', en: 'Taufik Rahman' }, team: 'NightShift Drag', points: 20 },
    ],
  },
];

export const demoStandings = {
  competition: standingDivisions[0].label,
  entries: standingDivisions[0].entries.slice(0, 3),
};

export const featuredRiders: FeaturedRider[] = [
  { id: 'r1', number: '14', name: 'Raka Pratama', team: 'Garuda Racing Team', discipline: { id: 'Road Race', en: 'Road Race' }, image: '/images/rider-4.jpg' },
  { id: 'r2', number: '27', name: 'Dimas Aditya', team: 'Surya Motorsport', discipline: { id: 'Road Race', en: 'Road Race' }, image: '/images/hero-1.jpg' },
  { id: 'r3', number: '88', name: 'Bagas Saputra', team: 'Nusantara Speed', discipline: { id: 'Drag Bike', en: 'Drag Bike' }, image: '/images/rider-1.jpg' },
  { id: 'r4', number: '09', name: 'Fajar Nugroho', team: 'Bima MX', discipline: { id: 'Motocross', en: 'Motocross' }, image: '/images/rider-2.jpg' },
];
