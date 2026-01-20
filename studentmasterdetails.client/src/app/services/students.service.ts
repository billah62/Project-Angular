import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Class } from '../models/class';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentsService {

  private baseUrl: string = "https://localhost:7211/Classes";

  constructor(private http: HttpClient) { }

  // ---------- Student ----------
  updateStudent(id: number, student: Student): Observable<Student> {
    return this.http.put<Student>(`${this.baseUrl}/students/${id}`, student);
  }

  addStudent(student: Student): Observable<Student> {
    return this.http.post<Student>(`${this.baseUrl}/students`, student);
  }

  getStudentById(id: number): Observable<Student> {
    return this.http.get<Student>(`${this.baseUrl}/students/${id}`);
  }

  deleteStudent(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/students/${id}`);
  }

  // ---------- Image Upload ----------
  uploadStudentImage(studentId: number, file: File): Observable<{ studentID: number, imagePath: string }> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<{ studentID: number, imagePath: string }>(
      `${this.baseUrl}/students/${studentId}/upload-image`,
      formData
    );
  }

  // ---------- Class ----------
  getAllClasses(): Observable<Class[]> {
    return this.http.get<Class[]>(this.baseUrl);
  }

  getClassById(classId: number): Observable<Class> {
    return this.http.get<Class>(`${this.baseUrl}/${classId}`);
  }

  updateClass(classId: number, cls: Class): Observable<Class> {
    return this.http.put<Class>(`${this.baseUrl}/${classId}`, cls);
  }

  addClass(cls: Class): Observable<Class> {
    return this.http.post<Class>(this.baseUrl, cls);
  }

  deleteClass(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
