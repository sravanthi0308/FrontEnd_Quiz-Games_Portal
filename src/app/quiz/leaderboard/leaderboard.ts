import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { QuizService } from '../quiz.service';

import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-leaderboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './leaderboard.html',
  styleUrl: './leaderboard.scss'
})
export class Leaderboard implements OnInit {
  leaderboard: any[] = [];

  constructor(private quizService: QuizService, private route: ActivatedRoute) {
    console.log('[Leaderboard] constructor');
  }

  ngOnInit() {
    console.log('[Leaderboard] ngOnInit');
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.quizService.getLeaderboard(id).subscribe(data => {
        console.log('[Leaderboard] Data received:', data);
        this.leaderboard = data.leaderboard || [];
      });
    }
  }
}
