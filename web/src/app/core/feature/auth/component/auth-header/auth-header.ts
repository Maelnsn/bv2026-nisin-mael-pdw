import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-auth-header',
  styleUrl: './auth-header.scss',
  templateUrl: './auth-header.html',
})
export class AuthHeader {}
