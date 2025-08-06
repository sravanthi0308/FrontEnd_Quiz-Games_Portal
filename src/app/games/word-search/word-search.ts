import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-word-search',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './word-search.html',
  styleUrls: ['./word-search.scss']
})
export class WordSearch {
  grid = [
    ['A', 'N', 'G', 'U', 'L', 'A', 'R'],
    ['R', 'E', 'A', 'C', 'T', 'X', 'S'],
    ['N', 'O', 'D', 'E', 'J', 'S', 'C'],
    ['T', 'Y', 'P', 'E', 'S', 'C', 'R'],
    ['H', 'T', 'M', 'L', 'C', 'S', 'S'],
    ['G', 'I', 'T', 'D', 'O', 'C', 'K'],
    ['S', 'Q', 'L', 'C', 'L', 'O', 'U'],
    ['P', 'Y', 'T', 'H', 'O', 'N', 'D'],
  ];
  words = [
    'ANGULAR', 'REACT', 'NODE', 'TYPESCRIPT', 'HTML', 'CSS', 'GIT', 'DOCKER', 'SQL', 'CLOUD', 'PYTHON'
  ];
  foundWords: string[] = [];

  toggleWord(word: string) {
    if (this.foundWords.includes(word)) return;
    this.foundWords.push(word);
  }
}
