import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Student } from '../../models/student';
import { Class } from '../../models/class';
import { StudentsService } from '../../services/students.service';

import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-students',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './add-students.component.html',
  styleUrls: ['./add-students.component.css']
})
export class AddStudentsComponent {

  constructor(private service: StudentsService, private router: Router) { }

  studentObj: Student = {
    studentID: 0,
    name: '',
    rollNo: '',
    age: 0,
    gender: '',
    classID: 0,
    imagePath: '',
    isActive: true,
    admissionDate: ''
  };

  studentList: Student[] = [];

  classObj: Class = {
    classID: 0,
    className: '',
    students: []
  }

  // ---------------- ADD STUDENT ----------------
  addStudent() {

    if (!this.studentObj.name.trim()) {
      alert('Student name is required');
      return;
    }

    if (!this.studentObj.rollNo.trim()) {
      alert('Roll No is required');
      return;
    }

    if (this.studentObj.age <= 0) {
      alert('Age must be greater than 0');
      return;
    }

    if (!this.studentObj.gender) {
      alert('Please select gender');
      return;
    }

    if (!this.studentObj.admissionDate) {
      alert('Admission date is required');
      return;
    }

    var exp = JSON.stringify(this.studentObj);
    var obj = JSON.parse(exp);
    this.studentList.unshift(obj);

    this.studentObj = {
      studentID: 0,
      name: '',
      rollNo: '',
      age: 0,
      gender: '',
      classID: 0,
      imagePath: '',
      isActive: true,
      admissionDate: ''
    };
  }

  // ---------------- FILE ----------------
  selectedFile?: File;

  onFileChange(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      this.selectedFile = event.target.files[0];
    }
  }

  // ---------------- DELETE ----------------
  deleteStudent(s: Student, array: any[]) {
    const row = array.findIndex(x => x.rollNo == s.rollNo);
    if (row > -1) {
      array.splice(row, 1);
    }
  }

  // ---------------- SAVE CLASS ----------------
  addStudentClass() {

    if (!this.classObj.className.trim()) {
      alert('Class name is required');
      return;
    }

    if (this.studentList.length === 0) {
      alert('Please add at least one student');
      return;
    }

    const cls: Class = {
      students: this.studentList,
      className: this.classObj.className,
      classID: this.classObj.classID
    };

    this.service.addClass(cls).subscribe({
      next: (res) => {

        res.students?.forEach((s, index) => {
          if (this.selectedFile && index === 0) {
            this.service
              .uploadStudentImage(s.studentID, this.selectedFile)
              .subscribe();
          }
        });

        alert('Class & Students saved successfully');
        this.router.navigate(['students']);
      }
    });

  }
}

