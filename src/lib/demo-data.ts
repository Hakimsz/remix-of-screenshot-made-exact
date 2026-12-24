import type { AppData } from "./types";

const DEFAULT_EXAMS = { snbp: "2027-02-04", snbt: "2027-04-23", tka: "2027-11-02" };

export function emptyData(): AppData {
  return {
    version: 1,
    isDemo: false,
    exams: { ...DEFAULT_EXAMS },
    targets: [],
    primaryTargetId: null,
    subjects: [],
    tryouts: [],
    learned: [],
    schedule: [],
    pomodoro: { focus: 25, rest: 5 },
    interestTest: null,
  };
}

/** Data contoh agar grafik langsung hidup saat pertama dibuka. */
export function demoData(): AppData {
  return {
    ...emptyData(),
    isDemo: true,
    targets: [
      {
        id: "demo-t1",
        campus: "Universitas Indonesia (UI)",
        major: "Ilmu Hukum",
        type: "PTN",
        snbt: 695,
        rapor: 91,
      },
      {
        id: "demo-t2",
        campus: "Universitas Padjadjaran (Unpad)",
        major: "Ilmu Komunikasi",
        type: "PTN",
        snbt: 665,
        rapor: 89,
      },
    ],
    primaryTargetId: "demo-t1",
    subjects: [
      { id: "demo-s1", name: "Matematika", pendukung: true, scores: [82, 84, 85, 88, 90] },
      { id: "demo-s2", name: "Bahasa Indonesia", pendukung: true, scores: [86, 87, 88, 88, 91] },
      { id: "demo-s3", name: "Bahasa Inggris", pendukung: true, scores: [84, 85, 88, 90, 92] },
      { id: "demo-s4", name: "Sosiologi", pendukung: false, scores: [85, 86, 86, 89, 90] },
      { id: "demo-s5", name: "Ekonomi", pendukung: false, scores: [80, 83, 85, 86, 88] },
    ],
    tryouts: [
      {
        id: "demo-to1",
        name: "TO Perdana",
        date: "2026-11-15",
        scores: { PU: 580, PPU: 560, PBM: 570, PK: 500, LBI: 600, LBE: 550, PM: 490 },
      },
      {
        id: "demo-to2",
        name: "TO Akbar Desember",
        date: "2026-12-13",
        scores: { PU: 620, PPU: 600, PBM: 610, PK: 540, LBI: 640, LBE: 590, PM: 530 },
      },
    ],
    learned: ["pu-implikasi"],
    schedule: [
      {
        id: "demo-b1",
        day: 0,
        start: "19:00",
        end: "20:30",
        title: "Drill Penalaran Matematika",
        tag: "PM",
        done: true,
      },
      {
        id: "demo-b2",
        day: 1,
        start: "19:00",
        end: "20:00",
        title: "Persentase & perbandingan",
        tag: "PK",
        done: false,
      },
      {
        id: "demo-b3",
        day: 2,
        start: "16:00",
        end: "17:00",
        title: "Silogisme & ingkaran",
        tag: "PU",
        done: false,
      },
      {
        id: "demo-b4",
        day: 3,
        start: "19:30",
        end: "20:30",
        title: "Reading: main idea & inference",
        tag: "LBE",
        done: false,
      },
      {
        id: "demo-b5",
        day: 5,
        start: "08:00",
        end: "11:00",
        title: "Tryout mingguan + evaluasi",
        tag: "UMUM",
        done: false,
      },
    ],
  };
}
