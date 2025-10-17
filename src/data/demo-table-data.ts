import { faker } from "@faker-js/faker";

export type Person = {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  visits: number;
  progress: number;
  status: "relationship" | "complicated" | "single";
  subRows?: Person[];
};

const range = (len: number) => {
  const arr: number[] = [];
  for (let i = 0; i < len; i++) {
    arr.push(i);
  }
  return arr;
};

const AGE_MAX = 40;
const VISITS_MAX = 1000;
const PROGRESS_MAX = 100;
const STATUS_OPTIONS: Person["status"][] = [
  "relationship",
  "complicated",
  "single",
];

const newPerson = (num: number): Person => {
  const statusShuffled =
    faker.helpers.shuffle<Person["status"]>(STATUS_OPTIONS);
  return {
    id: num,
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    age: faker.number.int(AGE_MAX),
    visits: faker.number.int(VISITS_MAX),
    progress: faker.number.int(PROGRESS_MAX),
    status: statusShuffled.length > 0 ? statusShuffled[0] : "single",
  };
};

export function makeData(...lens: number[]) {
  const makeDataLevel = (depth = 0): Person[] => {
    const len = lens[depth] ?? 0;
    return range(len).map(
      (index): Person => ({
        ...newPerson(index),
        subRows: lens[depth + 1] ? makeDataLevel(depth + 1) : undefined,
      })
    );
  };

  return makeDataLevel();
}
