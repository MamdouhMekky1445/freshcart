export interface SignUpData extends LogInData {
  password: string;
  rePassword: string;
  phone: string;
}

export interface LogInData {
  name: string;
  email: string;
}

export interface returedMessage {
  statusMsg: string;
  message: string;
}

export interface returedStatusOnly {
  status: string;
}
export interface sucessSignUp {
  message: string;
  user: User;
  token: string;
}

export interface User {
  name: string;
  email: string;
  role: string;
}

export interface resetNewPass extends UserEmail {
newPassword: string;
}

export interface UserEmail {
  email: string;
}
export interface UserResetCode {
  resetCode: string;
}

export interface UserToken {
  token: string;
}
