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
  selector: 'app-newpassword',
  imports: [ReactiveFormsModule],
  templateUrl: './newpassword.html',
  styleUrl: './newpassword.scss'
})
export class Newpassword {
  errMsg!: string;
  isLoading: boolean = false;

  newPassForm: FormGroup = new FormGroup({
    email: new FormControl(null, [Validators.required, Validators.email]),
    newPassword: new FormControl(null, [
      Validators.required,
      Validators.pattern(/^[A-Z][a-z0-9]{7,}$/),
      Validators.maxLength(20),
    ]),
  });

  constructor(private _Auth: Auth, private _Router: Router) {}

  submitnewPassForm() {
    //security condition
    if (this.newPassForm.valid) {
      this.isLoading = true;
      this._Auth.resetNewPass(this.newPassForm.value).subscribe({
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
