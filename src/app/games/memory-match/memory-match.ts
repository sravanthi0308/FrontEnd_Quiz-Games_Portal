import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-memory-match',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './memory-match.html',
  styleUrls: ['./memory-match.scss']
})
export class MemoryMatch {
  emojis = ['🍎','🍌','🍇','🍉'];
  cards: {emoji: string, flipped: boolean, matched: boolean}[] = [];
  flippedIndices: number[] = [];
  matchedCount = 0;

  constructor() {
    this.resetGame();
  }

  shuffle(array: any[]) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  resetGame() {
    const pairs = this.shuffle([...this.emojis, ...this.emojis]);
    this.cards = pairs.map(e => ({emoji: e, flipped: false, matched: false}));
    this.flippedIndices = [];
    this.matchedCount = 0;
  }

  flipCard(idx: number) {
    if (this.cards[idx].flipped || this.cards[idx].matched || this.flippedIndices.length === 2) return;
    this.cards[idx].flipped = true;
    this.flippedIndices.push(idx);
    if (this.flippedIndices.length === 2) {
      setTimeout(() => {
        const [i, j] = this.flippedIndices;
        if (this.cards[i].emoji === this.cards[j].emoji) {
          this.cards[i].matched = this.cards[j].matched = true;
          this.matchedCount += 2;
        } else {
          this.cards[i].flipped = this.cards[j].flipped = false;
        }
        this.flippedIndices = [];
      }, 700);
    }
  }
}
