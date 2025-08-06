import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-quiz-landing',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './quiz-landing.html',
  styleUrls: ['./quiz-landing.scss']
})
export class QuizLanding {}
