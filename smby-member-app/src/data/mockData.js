export const currentUser = {
  id: "SMBY-0142",
  name: "John Paul Fernandes",
  initials: "JP",
  role: "member", // "member" | "executive" | "admin"
  committee: "Media Committee",
  position: "Member",
  bloodGroup: "O+",
  dob: "12 March 2001",
  phone: "+91 98765 43210",
  parish: "St. Mary's Basilica",
  profession: "Graphic Designer",
  volunteerHours: 62,
  validThrough: "DEC 2026",
};

export const attendanceStats = {
  overallPercent: 94,
  present: 47,
  absent: 3,
  todayStatus: "Present",
  todayNote: "Marked at 9:12 AM · Sunday Assembly",
};

// 1 = present, 0 = absent, 2 = late, null = no record
export const calendarDays = [
  null, null,
  1, 0, 0, 1, 1,
  0, 1, 0, 0, 2, 1, 1,
  0, 1, 0, 1, 1, 1, 1,
];

export const events = [
  {
    id: "e1",
    title: "Annual Youth Camp 2026",
    date: "Jul 14–16",
    location: "Basilica Grounds",
    featured: true,
  },
  {
    id: "e2",
    title: "Committee Meeting",
    day: "21",
    month: "JUL",
    location: "Parish Hall · 6:30 PM",
  },
  {
    id: "e3",
    title: "Sunday Assembly & Fellowship",
    day: "28",
    month: "JUL",
    location: "Main Chapel · 9:00 AM",
  },
  {
    id: "e4",
    title: "Feast Day Preparations",
    day: "04",
    month: "AUG",
    location: "Parish Hall · All day",
  },
];

export const notifications = [
  { id: "n1", text: "Attendance approved for Sunday Assembly", time: "2 hours ago", read: false },
  { id: "n2", text: "Birthday wishes to Anita Rodrigues", time: "Yesterday", read: false },
  { id: "n3", text: "Prayer request: for Fr. Thomas's recovery", time: "2 days ago", read: true },
];

export const members = [
  { id: "m1", name: "Anita Rodrigues", role: "Secretary · Media Committee", initials: "AR", phone: "+91 90000 00001" },
  { id: "m2", name: "Michael John", role: "Coordinator · Youth Wing", initials: "MJ", phone: "+91 90000 00002" },
  { id: "m3", name: "Sarah Pinto", role: "Member · Choir Group", initials: "SP", phone: "+91 90000 00003" },
  { id: "m4", name: "Rohan D'Souza", role: "Treasurer · Executive", initials: "RD", phone: "+91 90000 00004" },
  { id: "m5", name: "Lisa Fernandes", role: "Member · Youth Wing", initials: "LF", phone: "+91 90000 00005" },
  { id: "m6", name: "Thomas Kutty", role: "Member · Media Committee", initials: "TK", phone: "+91 90000 00006" },
];

export const adminStats = {
  totalMembers: 214,
  presentToday: 168,
  upcomingEvents: 4,
  birthdaysToday: 2,
  pendingRequests: 6,
  attendancePercent: 91,
};

// simple mock login directory — swap for real auth later
export const demoAccounts = [
  { email: "john.paul@smby.org", password: "member123", role: "member" },
  { email: "anita.rodrigues@smby.org", password: "exec123", role: "executive" },
  { email: "admin@smby.org", password: "admin123", role: "admin" },
];
