import { Component, OnInit } from '@angular/core';
import { AdminService } from '../admin.service';

import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-attempts',
  standalone: true,
  imports: [CommonModule, HttpClientModule, RouterModule],
  templateUrl: './attempts.html',
  styleUrl: './attempts.scss'
})
export class Attempts implements OnInit {
  attempts: any[] = [];

  constructor(private adminService: AdminService) {}

  ngOnInit() {
    this.adminService.getAttempts().subscribe(data => {
      this.attempts = data;
    });
  }
}
