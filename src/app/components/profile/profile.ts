import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Auth, User } from '../../services/auth';

@Component({
  selector: 'app-profile',
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {
  auth = inject(Auth);
}
