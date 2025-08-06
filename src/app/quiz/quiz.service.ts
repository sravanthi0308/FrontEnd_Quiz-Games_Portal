import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class QuizService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  getQuizzes(): Observable<any> {
    return this.http.get(`${this.apiUrl}/quizzes`);
  }

  getQuiz(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/quizzes/${id}`);
  }

  submitQuiz(id: string, payload: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/quizzes/${id}/attempt`, payload);
  }

  getLeaderboard(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/quizzes/${id}/leaderboard`);
  }
}
