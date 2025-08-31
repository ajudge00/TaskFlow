import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-register',
    templateUrl: './register.component.html',
    styleUrls: ['./register.component.scss'],
})
export class RegisterComponent {
    registerForm: FormGroup;
    errorMessage: string = '';
    successMessage: string = '';
    isLoading: boolean = false;

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router
    ) {
        this.registerForm = this.fb.group({
            username: [
                '',
                [
                    Validators.required,
                    Validators.minLength(3),
                    Validators.maxLength(20),
                ],
            ],
            email: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required, Validators.minLength(6)]],
        });
    }

    onSubmit(): void {
        if (this.registerForm.valid) {
            this.isLoading = true;
            this.errorMessage = '';
            this.successMessage = '';

            const { username, email, password } = this.registerForm.value;

            this.authService.register(username, email, password).subscribe({
                next: (response) => {
                    this.isLoading = false;
                    this.successMessage =
                        'Registration successful! Redirecting to login...';

                    setTimeout(() => {
                        this.router.navigate(['/login']);
                    }, 2000);
                },
                error: (err) => {
                    this.isLoading = false;
                    this.errorMessage = 'Registration failed. ';

                    if (err.error && err.error.message) {
                        this.errorMessage += err.error.message;
                    } else if (err.status === 400) {
                        this.errorMessage += 'Please check your input.';
                    } else {
                        this.errorMessage += 'Please try again later.';
                    }

                    console.error('Registration error:', err);
                },
            });
        }
    }
}
