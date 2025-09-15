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
  selector: 'app-resetcode',
  imports: [ReactiveFormsModule],
  templateUrl: './resetcode.html',
  styleUrl: './resetcode.scss',
})
export class Resetcode {
  errMsg!: string;
  isLoading: boolean = false;

  resetCodeForm: FormGroup = new FormGroup({
    resetCode: new FormControl(null, [
      Validators.required,
      Validators.pattern(/^\d{6}$/), // 6-digit reset code
    ]),
  });

  constructor(private _Auth: Auth, private _Router: Router) {}

  submitresetCodeForm() {
    //security condition
    if (this.resetCodeForm.valid) {
      this.isLoading = true;
      this._Auth.verifyResetCode(this.resetCodeForm.value).subscribe({
        next: (res) => {
          console.log(res);
          // programatic routing --> go to Home Page
          this._Router.navigate(['/newpassword']);
        },
        error: (err) => {
          this.errMsg = err.error.message;
          console.log(this.errMsg);
        },
      });
    }
  }
}
