import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-live-quiz',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './live-quiz.html',
  styleUrls: ['./live-quiz.scss']
})
export class LiveQuiz {
  // Placeholder for live quiz logic
}
