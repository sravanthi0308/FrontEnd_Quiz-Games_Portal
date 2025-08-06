import { Routes } from '@angular/router';
import { QuizList } from './quiz/quiz-list/quiz-list';
import { QuizDetail } from './quiz/quiz-detail/quiz-detail';
import { QuizResult } from './quiz/quiz-result/quiz-result';
import { Leaderboard } from './quiz/leaderboard/leaderboard';
import { AdminDashboard } from './admin/admin-dashboard/admin-dashboard';
import { QuizCreate } from './admin/quiz-create/quiz-create';
import { QuestionCreate } from './admin/question-create/question-create';
import { Attempts } from './admin/attempts/attempts';
import { TechMatch } from './games/tech-match/tech-match';

// ...then use component: TechMatch in the route instead of loadComponent
export const routes: Routes = [
  { path: 'quiz-categories', loadComponent: () => import('./quiz/quiz-categories/quiz-categories').then(m => m.QuizCategories) },
  { path: 'adaptive-quiz', loadComponent: () => import('./quiz/adaptive-quiz/adaptive-quiz').then(m => m.AdaptiveQuiz) },
  { path: 'daily-challenge', loadComponent: () => import('./quiz/daily-challenge/daily-challenge').then(m => m.DailyChallenge) },
  { path: 'learning-path', loadComponent: () => import('./quiz/learning-path/learning-path').then(m => m.LearningPath) },

  { path: 'games/tech-match', loadComponent: () => import('./games/tech-match/tech-match').then(m => m.TechMatch) },
  { path: 'games/word-search', loadComponent: () => import('./games/word-search/word-search').then(m => m.WordSearch) },
  { path: 'games/sudoku', loadComponent: () => import('./games/sudoku/sudoku').then(m => m.Sudoku) },
  { path: 'profile', loadComponent: () => import('./user/profile/profile').then(m => m.Profile) },
  { path: '', redirectTo: 'main', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./user/login/login').then(m => m.Login) },
  { path: 'main', loadComponent: () => import('./app').then(m => m.App) },
  { path: 'quiz', loadComponent: () => import('./quiz/quiz-landing/quiz-landing').then(m => m.QuizLanding) },
  { path: 'quiz/list', component: QuizList },
  { path: 'quiz/list/:id', component: QuizDetail },
  { path: 'quiz/list/:id/result', component: QuizResult },
  { path: 'quiz/list/:id/leaderboard', component: Leaderboard },
  { path: 'admin', component: AdminDashboard },
  { path: 'admin/quiz-create', component: QuizCreate },
  { path: 'admin/question-create', component: QuestionCreate },
  { path: 'admin/attempts', component: Attempts },
  { path: '**', redirectTo: '' }
];
