import { Component } from '@angular/core';
import { AdminService } from '../admin.service';

import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-quiz-create',
  standalone: true,
  imports: [FormsModule, HttpClientModule, RouterModule],
  templateUrl: './quiz-create.html',
  styleUrls: ['./quiz-create.scss']
})
export class QuizCreate {
  quiz = { title: '', description: '' };
  success = false;

  constructor(private adminService: AdminService) {
    console.log('[QuizCreate] constructor');
  }

  createQuiz() {
    console.log('[QuizCreate] Creating quiz:', this.quiz);
    this.adminService.createQuiz(this.quiz).subscribe(result => {
      console.log('[QuizCreate] Quiz created:', result);
      this.success = true;
      this.quiz = { title: '', description: '' };
    });
  }
}
