import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Observable } from 'rxjs';
import { Course } from '../../models/course.model';
import { CoursesService } from '../../services/courses.service';

@Component({
  selector: 'app-courses-manager-page',
  standalone: true,
  imports: [ReactiveFormsModule, AsyncPipe],
  templateUrl: './courses-manager-page.component.html',
  styleUrl: './courses-manager-page.component.css',
})
export class CoursesManagerPageComponent {
  private readonly coursesService = inject(CoursesService);

  readonly courses$: Observable<Course[]> = this.coursesService.getCourses();

  readonly courseForm = new FormGroup({
    title: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    category: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    duration: new FormControl(1, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1)],
    }),
  });

  onSubmit(): void {
    if (this.courseForm.invalid) {
      this.courseForm.markAllAsTouched();
      return;
    }

    const { title, category, duration } = this.courseForm.getRawValue();
    this.coursesService.addCourse({ title, category, duration });
    this.courseForm.reset({ title: '', category: '', duration: 1 });
  }

  onDelete(id: number): void {
    this.coursesService.deleteCourse(id);
  }
}
