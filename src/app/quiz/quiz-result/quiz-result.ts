import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-quiz-result',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './quiz-result.html',
  styleUrl: './quiz-result.scss'
})
export class QuizResult implements OnInit {
  score: number = 0;

  constructor(private route: ActivatedRoute) {
    console.log('[QuizResult] constructor');
  }

  ngOnInit() {
    console.log('[QuizResult] ngOnInit');
    const scoreParam = this.route.snapshot.queryParamMap.get('score');
    this.score = scoreParam ? +scoreParam : 0;
    console.log('[QuizResult] Score loaded:', this.score);
  }
}
