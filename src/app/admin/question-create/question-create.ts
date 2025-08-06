import { Component } from '@angular/core';
import { AdminService } from '../admin.service';

import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-question-create',
  standalone: true,
  imports: [FormsModule, HttpClientModule, RouterModule],
  templateUrl: './question-create.html',
  styleUrls: ['./question-create.scss']
})
export class QuestionCreate {
  question: any = { quizId: '', type: 'mcq', question: '', answer: '' };
  optionsStr = '';
  success = false;

  constructor(private adminService: AdminService) {
    console.log('[QuestionCreate] constructor');
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.question.pictureUrl = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  createQuestion() {
    const payload = { ...this.question };
    if (payload.type === 'mcq') {
      payload.options = this.optionsStr.split(',').map((o: string) => o.trim());
    }
    if (!payload.pictureUrl) delete payload.pictureUrl;
    console.log('[QuestionCreate] Creating question:', payload);
    this.adminService.addQuestion(payload.quizId, payload).subscribe(result => {
      console.log('[QuestionCreate] Question created:', result);
      this.success = true;
      this.question = { quizId: '', type: 'mcq', question: '', answer: '' };
      this.optionsStr = '';
    });
  }
}

