import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-logic-puzzles',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './logic-puzzles.html',
  styleUrls: ['./logic-puzzles.scss']
})
export class LogicPuzzles {
  answer = '';
  result = '';

  checkAnswer() {
    if (this.answer === 'Green') {
      this.result = '🎉 Correct! The person in the Green house owns the Fish.';
    } else {
      this.result = '❌ Incorrect. Try again!';
    }
  }
}
