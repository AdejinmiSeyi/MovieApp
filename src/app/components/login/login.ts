import { Component, inject} from '@angular/core';
import { Authservices } from '../../services/authservices';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { email } from '@angular/forms/signals';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  authService = inject(Authservices);

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  }  );

  onLogin() {
    const email = this.loginForm.value.email as string;
    if (this.loginForm.valid) {
      this.authService.login(email);
    }
  }

  // onSubmit(){
    
  // }

}
