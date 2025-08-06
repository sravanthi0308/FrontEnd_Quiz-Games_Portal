import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { QuizService } from '../quiz.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-quiz-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './quiz-list.html',
  styleUrls: ['./quiz-list.scss']
})
export class QuizList implements OnInit {
  quizzes: any[] = [];
  cardColors = ['#ff6f61', '#42a5f5', '#ab47bc', '#ffb300', '#26a69a', '#ef5350'];

  constructor(private quizService: QuizService, private cdr: ChangeDetectorRef) {
    console.log('[QuizList] constructor');
  }

  ngOnInit() {
    console.log('[QuizList] ngOnInit');
    this.quizService.getQuizzes().subscribe({
      next: data => {
        console.log('[QuizList] Data received from API:', data);
        this.quizzes = data;
        this.cdr.detectChanges();
      },
      error: err => {
        console.error('[QuizList] Error fetching quizzes:', err);
      },
      complete: () => {
        console.log('[QuizList] getQuizzes() observable completed');
      }
    });
  }
}
