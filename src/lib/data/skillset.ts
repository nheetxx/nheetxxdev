export const skillGroups = [
  { title: "Cybersecurity & networking", skills: ["Cybersecurity fundamentals", "Networking"] },
  { title: "Systems", skills: ["Linux", "System troubleshooting"] },
  { title: "Development", skills: ["JavaScript", "TypeScript", "Python", "C"] },
];

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  image?: string;
  hallOfFameUrl?: string;
};

export const certificates: Certificate[] = [
  {
    title: "AI for Work & Career Readiness with Google AI Products",
    issuer: "Hacktiv8 · Maju Bareng AI",
    date: "15 May 2026",
    image: "/images/certificates/sertif1hacktiv8.jpg",
  },
  {
    title: "Vulnerability Bug Report Appreciation",
    issuer: "detikcom",
    date: "15 December 2026",
    image: "/images/certificates/sertif2detikcom.jpg",
  },
  {
    title: "Electronic System Security Coordination Appreciation",
    issuer: "Diskominfo Kutai Kartanegara",
    date: "8 December 2026",
    image: "/images/certificates/sertif3kukarkab.jpg",
    hallOfFameUrl: "https://ttis.kukarkab.go.id/whitehat-etam",
  },
  {
    title: "Sumedang Computer Security Incident Response Team Appreciation",
    issuer: "Pemerintah Daerah Kabupaten Sumedang",
    date: "4 December 2026",
    image: "/images/certificates/sertif4sumedangkab.jpg",
    hallOfFameUrl: "https://csirt.sumedangkab.go.id/hall-of-fame?search=Fajarin+Naufal+Al+Ghazir&month=all&year=all",
  },
  {
    title: "Participation Award",
    issuer: "Hackathon Berantas Web Ilegal di Indonesia",
    date: "5–10 December 2026",
    image: "/images/certificates/sertif5hackathon.jpg",
  },
];
