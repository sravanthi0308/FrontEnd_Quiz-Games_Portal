import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  createQuiz(payload: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/quizzes`, payload);
  }

  addQuestion(quizId: string, payload: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/quizzes/${quizId}/questions`, payload);
  }

  getAttempts(): Observable<any> {
    return this.http.get(`${this.apiUrl}/attempts`);
  }
}
