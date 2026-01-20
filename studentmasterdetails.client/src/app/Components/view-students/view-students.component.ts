import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Class } from '../../models/class';
import { StudentsService } from '../../services/students.service';

import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-students',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './view-students.component.html',
  styleUrls: ['./view-students.component.css']   // plural 
})
export class ViewStudentsComponent implements OnInit {

  classList: Class[] = [];

  constructor(private service: StudentsService, private router: Router) { }

  ngOnInit(): void {
    this.getList();
  }

  getList(): void {
    this.service.getAllClasses().subscribe({
      next: (res: Class[]) => {
        this.classList = res;
      },
      error: (err) => {
        console.error('Error fetching class list', err);
      }
    });
  }

  deleteItem(cls: Class): void {
    const isConfirm = confirm(`Are you sure to delete class "${cls.className}"?`);
    if (isConfirm) {
      this.service.deleteClass(cls.classID).subscribe({
        next: () => {
          alert("Delete Successfully");
          this.getList();
        },
      });
    }
  }
}
