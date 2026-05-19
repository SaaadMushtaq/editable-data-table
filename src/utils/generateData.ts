import {
  COUNTRIES,
  DEPARTMENTS,
  ROLES,
  STATUSES,
} from "../constants/dropdownOptions";
import type { Row } from "../types";

const FIRST_NAMES = [
  "James",
  "Mary",
  "John",
  "Patricia",
  "Robert",
  "Jennifer",
  "Michael",
  "Linda",
  "William",
  "Barbara",
  "David",
  "Susan",
  "Richard",
  "Jessica",
  "Joseph",
  "Sarah",
  "Thomas",
  "Karen",
  "Charles",
  "Lisa",
  "Christopher",
  "Nancy",
  "Daniel",
  "Betty",
];

const LAST_NAMES = [
  "Smith",
  "Johnson",
  "Williams",
  "Brown",
  "Jones",
  "Garcia",
  "Miller",
  "Davis",
  "Rodriguez",
  "Martinez",
  "Hernandez",
  "Lopez",
  "Gonzalez",
  "Wilson",
  "Anderson",
  "Thomas",
  "Taylor",
  "Moore",
];

const DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "outlook.com",
  "company.io",
  "work.net",
];

function makeRand(seed: number): () => number {
  let s = seed;
  return () => {
    s = (Math.imul(1664525, s) + 1013904223) | 0;
    return (s >>> 0) / 0xffffffff;
  };
}

function pick<T>(arr: readonly T[], rand: () => number): T {
  return arr[Math.floor(rand() * arr.length)];
}

function randomDate(rand: () => number): string {
  const year = 2010 + Math.floor(rand() * 14);
  const month = String(Math.floor(rand() * 12) + 1).padStart(2, "0");
  const day = String(Math.floor(rand() * 28) + 1).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function generateRows(count = 10_100): Row[] {
  const rows: Row[] = [];

  for (let i = 1; i <= count; i++) {
    const rand = makeRand(i * 7919);
    const firstName = pick(FIRST_NAMES, rand);
    const lastName = pick(LAST_NAMES, rand);
    const name = `${firstName} ${lastName}`;
    const domain = DOMAINS[i % DOMAINS.length];
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@${domain}`;

    rows.push({
      id: i,
      name,
      email,
      department: pick(DEPARTMENTS, rand),
      role: pick(ROLES, rand),
      salary: Math.floor(rand() * 150_000) + 30_000,
      age: Math.floor(rand() * 42) + 18,
      country: pick(COUNTRIES, rand),
      joinDate: randomDate(rand),
      status: pick(STATUSES, rand),
    });
  }

  return rows;
}
