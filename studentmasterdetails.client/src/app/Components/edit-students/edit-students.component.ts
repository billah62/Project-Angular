import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Student } from '../../models/student';
import { Class } from '../../models/class';
import { StudentsService } from '../../services/students.service';

import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-students',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './edit-students.component.html',
  styleUrls: ['./edit-students.component.css']
})
export class EditStudentsComponent implements OnInit {

  constructor(
    private service: StudentsService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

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
  };

  selectedFile?: File;

  ngOnInit(): void {
    this.route.paramMap.subscribe({
      next: (params) => {
        const id = params.get('id');
        if (id) {
          this.service.getClassById(Number(id)).subscribe({
            next: (res: Class) => {
              this.studentList = res.students ?? [];
              this.classObj = {
                classID: res.classID,
                className: res.className,
                students: this.studentList
              };
            }
          });
        }
      }
    });
  }

  onFileChange(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      this.selectedFile = event.target.files[0];
    }
  }

  addStudent() {
    if (this.studentObj.name.trim() !== '') {
      this.studentObj.classID = this.classObj.classID;
      this.service.addStudent(this.studentObj).subscribe({
        next: (created) => {
          this.studentList.unshift(created);
          if (this.selectedFile) {
            this.service.uploadStudentImage(created.studentID, this.selectedFile).subscribe();
          }
          this.resetForm();
        }
      });
    }
  }

  selectStudent(s: Student) {
    this.studentObj = { ...s };
  }

  updateStudent() {
    this.studentObj.classID = this.classObj.classID;
    this.service.updateStudent(this.studentObj.studentID, this.studentObj).subscribe({
      next: () => {
        alert('Student Updated Successfully');
        const idx = this.studentList.findIndex(x => x.studentID === this.studentObj.studentID);
        if (idx > -1) this.studentList[idx] = { ...this.studentObj };
        if (this.selectedFile) {
          this.service.uploadStudentImage(this.studentObj.studentID, this.selectedFile).subscribe();
        }
        this.resetForm();
      }
    });
  }

  deleteStudent(s: Student) {
    this.service.deleteStudent(s.studentID).subscribe({
      next: () => {
        const row = this.studentList.findIndex(obj => obj.studentID === s.studentID);
        if (row > -1) this.studentList.splice(row, 1);
      }
    });
  }

  updateStudentClass() {
    this.classObj.students = this.studentList;
    this.service.updateClass(this.classObj.classID, this.classObj).subscribe({
      next: () => {
        alert("Class Updated Successfully");
        this.router.navigate(['/students']);
      }
    });
  }

  resetForm() {
    this.studentObj = {
      studentID: 0,
      name: '',
      rollNo: '',
      age: 0,
      gender: '',
      classID: this.classObj.classID,
      imagePath: '',
      isActive: true,
      admissionDate: ''
    };
    this.selectedFile = undefined;
  }
}
