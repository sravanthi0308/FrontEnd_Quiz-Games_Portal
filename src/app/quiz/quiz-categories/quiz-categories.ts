import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-quiz-categories',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './quiz-categories.html',
  styleUrls: ['./quiz-categories.scss']
})
export class QuizCategories {
  categories = [
    { name: 'Aptitude/Logical', path: '/quiz?category=Aptitude/Logical' },
    { name: 'Programming', path: '/quiz?category=Programming' }
  ];
}
