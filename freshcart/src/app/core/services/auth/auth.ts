import { HttpClient } from '@angular/common/http';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import {
  LogInData,
  resetNewPass,
  returedMessage,
  returedStatusOnly,
  SignUpData,
  sucessSignUp,
  UserEmail,
  UserResetCode,
  UserToken,
} from '../../interfaces/data';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../environment/environment';
import { jwtDecode, JwtPayload } from 'jwt-decode';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { __values } from 'tslib';

type DecodedUser = JwtPayload & {
  id?: string; // some backends use id
  _id?: string; // some use _id
  name?: string;
  role?: string;
};

@Injectable({
  providedIn: 'root',
})
export class Auth {
  userdata: BehaviorSubject<null | JwtPayload> =
    new BehaviorSubject<null | JwtPayload>(null);

  constructor(
    private _HttpClient: HttpClient,
    @Inject(PLATFORM_ID) ID: object,
    private _Router: Router
  ) {
    if (isPlatformBrowser(ID)) {
      if (localStorage.getItem('userToken') != null) {
        this.decodeUserToken();
      }
    }
  }

  signUp(data: SignUpData): Observable<sucessSignUp> {
    return this._HttpClient.post<sucessSignUp>(
      `${environment.baseUrl}api/v1/auth/signup`,
      data
    );
  }

  logIn(data: LogInData): Observable<sucessSignUp> {
    return this._HttpClient.post<sucessSignUp>(
      `${environment.baseUrl}api/v1/auth/signin`,
      data
    );
  }

  decodeUserToken(): void {
    const token = localStorage.getItem('userToken');
    if (!token) {
      this.userdata.next(null);
      localStorage.removeItem('userId');
      localStorage.removeItem('orders:lastUserId');
      return;
    }

    try {
      const decoded = jwtDecode<DecodedUser>(token);
      this.userdata.next(decoded);

      // prefer id, fall back to _id or sub if your backend uses those
      const uid = decoded.id ?? decoded._id ?? decoded.sub ?? null;

      if (uid) {
        localStorage.setItem('userId', uid);
        // keep orders feature in sync if you use it elsewhere
        localStorage.setItem('orders:lastUserId', uid);
      } else {
        localStorage.removeItem('userId');
        localStorage.removeItem('orders:lastUserId');
      }

      // Debug:
      // console.log('decoded', decoded);
    } catch {
      // malformed/expired token
      this.userdata.next(null);
      localStorage.removeItem('userId');
      localStorage.removeItem('orders:lastUserId');
    }
  }

  logout(): void {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userId');
    localStorage.removeItem('orders:lastUserId');
    this.userdata.next(null);
    this._Router.navigate(['/login']);
  }

  forgetPass(data: UserEmail): Observable<returedMessage> {
    return this._HttpClient.post<returedMessage>(
      `${environment.baseUrl}api/v1/auth/forgotPasswords`,
      data
    );
  }

  verifyResetCode(data: UserResetCode): Observable<returedStatusOnly> {
    return this._HttpClient.post<returedStatusOnly>(
      `${environment.baseUrl}api/v1/auth/verifyResetCode`,
      data
    );
  }

  resetNewPass(data: resetNewPass): Observable<UserToken> {
    return this._HttpClient.put<UserToken>(
      `${environment.baseUrl}api/v1/auth/resetPassword`,
      data
    );
  }
}
