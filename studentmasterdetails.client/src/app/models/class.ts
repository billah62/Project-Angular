import { Student } from "./student";

export interface Class {
  classID: number;
  className: string;
  students: Student[];
}
