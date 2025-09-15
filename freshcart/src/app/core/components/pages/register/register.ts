import { Auth } from './../../../services/auth/auth';
import { Component } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  errMsg!: string;
  isLoading: boolean = false;
  //form group , form control
  // validator : methods , properties
  //custom validation //regex

  registerForm: FormGroup = new FormGroup(
    {
      name: new FormControl(null, [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(30),
      ]),
      email: new FormControl(null, [Validators.required, Validators.email]),
      password: new FormControl(null, [
        Validators.required,
        Validators.pattern(/^[A-Z][a-z0-9]{7,}$/),
        Validators.maxLength(20),
      ]),
      rePassword: new FormControl(null, [
        Validators.required,
        Validators.maxLength(20),
      ]),
      phone: new FormControl(null, [
        Validators.required,
        Validators.pattern(/^01[0125][0-9]{8}$/),
      ]),
    },
    // { updateOn: 'blur' } // blur , submit , change
    this.passwordMatchValidation
  );
  /*{
    "name": "Mamdouh Mekky",
    "email":"mamdouhmekky101@gmail.com",
    "password":"Mekky@101",
    "rePassword":"Mekky@101",
    "phone":"01061310362"
} */

  constructor(private _Auth: Auth, private _Router: Router) {}

  submitRegisterForm() {
    //security condition
    if (this.registerForm.valid) {
      this.isLoading = true;
      this._Auth.signUp(this.registerForm.value).subscribe({
        next: (res) => {
          console.log(res);
          this.isLoading = false;
          localStorage.setItem('userToken', res.token);
          this._Auth.decodeUserToken();
          // programatic routing --> go to login Page
          this._Router.navigate(['login']);
        },
        error: (err) => {
          this.errMsg = err.error.message;
          console.log(this.errMsg);
          this.isLoading = false;
        },
      });
    }
  }

  //AbstractControl ---> combination between form group + form control

  passwordMatchValidation(x: AbstractControl) {
    if (x.get('password')?.value === x.get('rePassword')?.value) {
      return null;
    } else {
      x.get('rePassword')?.setErrors({ mismatch: true });
      return { mismatch: true };
    }
  }
}
