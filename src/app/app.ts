import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterOutlet, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule, FormsModule, HttpClientModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  constructor(private titleService: Title, public router: Router) {
    this.titleService.setTitle('DevQuiz Nexus Portal');
  }

  get isLoginPage() {
    return this.router.url === '/login';
  }
}
