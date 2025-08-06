import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tech-match',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tech-match.html',
  styleUrls: ['./tech-match.scss']
})
export class TechMatch {
  get object() { return Object; }
  terms = [
    { term: 'API Endpoint', match: 'URL for a resource' },
    { term: 'HTTP Request', match: 'Communication to a server' },
    { term: 'JSON', match: 'Data format' },
    { term: 'Promise', match: 'Async result' }
  ];
  left: string[] = [];
  right: string[] = [];
  selectedLeft: string | null = null;
  selectedRight: string | null = null;
  matches: { [key: string]: string } = {};
  correct = false;

  constructor() {
    this.left = this.shuffle(this.terms.map(t => t.term));
    this.right = this.shuffle(this.terms.map(t => t.match));
  }

  shuffle(arr: string[]) {
    return arr.sort(() => Math.random() - 0.5);
  }

  selectLeft(term: string) {
    this.selectedLeft = term;
    this.checkMatch();
  }
  selectRight(match: string) {
    this.selectedRight = match;
    this.checkMatch();
  }
  checkMatch() {
    if (this.selectedLeft && this.selectedRight) {
      const pair = this.terms.find(t => t.term === this.selectedLeft && t.match === this.selectedRight);
      if (pair) {
        this.matches[this.selectedLeft] = this.selectedRight;
      }
      this.selectedLeft = null;
      this.selectedRight = null;
      this.correct = Object.keys(this.matches).length === this.terms.length;
    }
  }
}
