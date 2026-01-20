export interface Student {
  studentID: number;
  name: string;
  rollNo: string;
  age: number;
  gender: string;
  classID: number;

  imagePath?: string;
  isActive: boolean;
  admissionDate?: string;
}
