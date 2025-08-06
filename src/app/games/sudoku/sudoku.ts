import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sudoku',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sudoku.html',
  styleUrls: ['./sudoku.scss']
})
export class Sudoku {
  // 0 means empty, other numbers are fixed
  fixed = [
    [1, 0, 0, 4],
    [0, 0, 3, 0],
    [0, 3, 0, 0],
    [2, 0, 0, 1]
  ];
  // User's board
  board = [
    [1, '', '', 4],
    ['', '', 3, ''],
    ['', 3, '', ''],
    [2, '', '', 1]
  ];
  sudokuResult = '';

  checkSudoku() {
    const solution = [
      [1,2,3,4],
      [4,1,3,2],
      [3,4,2,1],
      [2,3,4,1]
    ];
    let correct = true;
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        if (String(this.board[i][j]) !== String(solution[i][j])) {
          correct = false;
        }
      }
    }
    this.sudokuResult = correct ? '🎉 Correct Sudoku! Well done.' : '❌ Incorrect. Try again!';
  }
}
