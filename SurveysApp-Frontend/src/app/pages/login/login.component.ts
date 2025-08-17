import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../shared/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  formLogin = new FormGroup({
    email: new FormControl('jan@test.pl', [Validators.required, Validators.email]),
    password: new FormControl('123456', [Validators.required]),
  });

  hide: boolean = true;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {}

  onSubmit(): void {
    this.authService.loginUser({
      email: this.formLogin.get('email')?.value,
      password: this.formLogin.get('password')?.value,
    });
  }
}
