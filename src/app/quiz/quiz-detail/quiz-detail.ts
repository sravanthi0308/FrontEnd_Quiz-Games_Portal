import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { QuizService } from '../quiz.service';

import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-quiz-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './quiz-detail.html',
  styleUrl: './quiz-detail.scss'
})
export class QuizDetail implements OnInit {
  quiz: any;
  questions: any[] = [];
  currentIndex = 0;
  currentQuestion: any;
  noQuestions = false;
  answers: { [questionId: string]: string } = {};
  submitting = false;
  showFeedback = false;
  lastWasCorrect = false;
  timerEnabled = true;
  timeLeft = 60;
  timer: any;
  timeUp: boolean = false;
  earnedBadge = false;
  score: number = 0;
  showScore: boolean = false;

  constructor(
    private quizService: QuizService,
    private route: ActivatedRoute,
    private router: Router,
    private cd: ChangeDetectorRef
  ) {
    console.log('[QuizDetail] constructor');
  }

  ngOnInit() {
    console.log('[QuizDetail] ngOnInit');
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.quizService.getQuiz(id).subscribe(data => {
        console.log('[QuizDetail] Quiz data received:', data);
        this.quiz = data;
        this.questions = data.questions || [];
        if (this.questions.length === 0) {
          this.noQuestions = true;
          this.currentQuestion = null;
          console.warn('[QuizDetail] No questions found for this quiz');
        } else {
          this.currentQuestion = this.questions[0];
          this.noQuestions = false;
          this.resetTimer();
        }
      });
    }
  }

  resetTimer() {
    if (this.timer) clearInterval(this.timer);
    this.timeLeft = 60;
    this.timeUp = false;
    if (!this.questions || this.questions.length === 0) return;
    if (this.timerEnabled) {
      this.timer = setInterval(() => {
        if (this.timeLeft > 0) {
          this.timeLeft--;
          this.cd.detectChanges();
        }
        if (this.timeLeft === 0) {
          clearInterval(this.timer);
          this.timeUp = true;
          this.cd.detectChanges();
          this.submitQuiz();
        }
      }, 1000);
    }
  }

  nextQuestion() {
    if (this.questions.length === 0) return;
    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex++;
      this.currentQuestion = this.questions[this.currentIndex];
      this.showFeedback = false;
      this.resetTimer();
    }
  }

  prevQuestion() {
    if (this.questions.length === 0) return;
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.currentQuestion = this.questions[this.currentIndex];
      this.showFeedback = false;
      this.resetTimer();
    }
  }

  checkAnswer() {
    const q = this.currentQuestion;
    const ans = this.answers[q.id];
    let correct = false;
    if (q.type === 'mcq' || q.type === 'fill') {
      correct = String(ans).trim().toLowerCase() === String(q.answer).trim().toLowerCase();
    } else if (q.type === 'truefalse') {
      correct = String(ans).toLowerCase() === String(q.answer).toLowerCase();
    }
    this.lastWasCorrect = correct;
    this.showFeedback = true;
  }

  submitQuiz() {
    if (this.timer) clearInterval(this.timer);
    if (!this.quiz?.id) return;
    this.submitting = true;
    const payload = {
      answers: Object.keys(this.answers).map(id => ({ id, answer: this.answers[id] })),
      user: 'Anonymous', // You can enhance this with real user info
      time: 0 // You can track time if needed
    };
    // Badge logic: if all answers correct, earn badge
    let allCorrect = true;
    let score = 0;
    for (const q of this.questions) {
      const ans = this.answers[q.id];
      let correct = false;
      if (q.type === 'mcq' || q.type === 'fill') {
        correct = String(ans).trim().toLowerCase() === String(q.answer).trim().toLowerCase();
      } else if (q.type === 'truefalse') {
        correct = String(ans).toLowerCase() === String(q.answer).toLowerCase();
      }
      if (correct) score++;
      if (!correct) allCorrect = false;
    }
    this.earnedBadge = allCorrect;
    this.quizService.submitQuiz(this.quiz.id, payload).subscribe(result => {
      this.submitting = false;
      this.score = score;
      this.showScore = true;
    });
  }
}

