import { Auth } from './../../../services/auth/auth';
import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-forgetpassword',
  imports: [ReactiveFormsModule],
  templateUrl: './forgetpassword.html',
  styleUrl: './forgetpassword.scss',
})
export class Forgetpassword {
  errMsg!: string;
  isLoading: boolean = false;

  forgetpasswordForm: FormGroup = new FormGroup({
    email: new FormControl(null, [Validators.required, Validators.email]),
  });

  constructor(private _Auth: Auth, private _Router: Router) {}

  submitforgetpasswordForm() {
    //security condition
    if (this.forgetpasswordForm.valid) {
      this.isLoading = true;
      this._Auth.forgetPass(this.forgetpasswordForm.value).subscribe({
        next: (res) => {
          console.log(res);
          this.isLoading = false;

          // programatic routing --> go to resetcode Page
          this._Router.navigate(['/resetcode']);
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
