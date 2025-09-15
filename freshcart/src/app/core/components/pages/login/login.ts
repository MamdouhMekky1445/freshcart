import { Auth } from './../../../services/auth/auth';
import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  errMsg!: string;
  isLoading: boolean = false;

  loginForm: FormGroup = new FormGroup({
    email: new FormControl(null, [Validators.required, Validators.email]),
    password: new FormControl(null, [
      Validators.required,
      Validators.pattern(/^[A-Z][a-z0-9]{7,}$/),
      Validators.maxLength(20),
    ]),
  });

  constructor(private _Auth: Auth, private _Router: Router) {}

  submitLoginForm() {
    //security condition
    if (this.loginForm.valid) {
      this.isLoading = true;
      this._Auth.logIn(this.loginForm.value).subscribe({
        next: (res) => {
          console.log(res);
          this.isLoading = false;
          localStorage.setItem('userToken', res.token);
          this._Auth.decodeUserToken();
          // programatic routing --> go to Home Page
          this._Router.navigate(['home']);
        },
        error: (err) => {
          this.errMsg = err.error.message;
          console.log(this.errMsg);
          this.isLoading = false;
        },
      });
    }
  }
}
