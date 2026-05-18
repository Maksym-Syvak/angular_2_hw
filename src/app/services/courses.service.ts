import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Course } from '../models/course.model';

@Injectable({ providedIn: 'root' })
export class CoursesService {
  private readonly coursesSubject = new BehaviorSubject<Course[]>([
    { id: 1, title: 'Вступ до JavaScript', category: 'Frontend', duration: 12 },
    { id: 2, title: 'TypeScript для початківців', category: 'Frontend', duration: 10 },
    { id: 3, title: 'Angular: основи', category: 'Frontend', duration: 18 },
  ]);

  getCourses(): Observable<Course[]> {
    return this.coursesSubject.asObservable();
  }

  addCourse(course: Omit<Course, 'id'>): void {
    const courses = this.coursesSubject.getValue();
    const id = courses.length ? Math.max(...courses.map((c) => c.id)) + 1 : 1;

    this.coursesSubject.next([...courses, { ...course, id }]);
  }

  deleteCourse(id: number): void {
    const courses = this.coursesSubject.getValue();
    this.coursesSubject.next(courses.filter((course) => course.id !== id));
  }
}
