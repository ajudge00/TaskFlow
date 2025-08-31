import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';

export interface User {
    username: string;
    authenticated: boolean;
    authorities: string[];
}

@Injectable({
    providedIn: 'root',
})
export class AuthService {
    private apiUrl = environment.authApiBaseUrl;
    private isAuthenticatedSubject = new BehaviorSubject<boolean>(
        this.hasToken()
    );
    private currentUserSubject = new BehaviorSubject<User | null>(null);

    constructor(private http: HttpClient, private router: Router) {}

    register(username: string, email: string, password: string): Observable<any> {
        return this.http.post(`${this.apiUrl}/register`, {
            username,
            email,
            password
        }, {
            withCredentials: true
        });
    }

    login(username: string, password: string): Observable<any> {
        const formData = new URLSearchParams();
        formData.set('username', username);
        formData.set('password', password);

        return this.http
            .post(`${this.apiUrl}/login`, formData.toString(), {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                withCredentials: true,
            })
            .pipe(
                tap(() => {
                    this.isAuthenticatedSubject.next(true);
                    this.fetchCurrentUser().subscribe();
                })
            );
    }

    logout(): Observable<any> {
        return this.http
            .post(
                `${this.apiUrl}/logout`,
                {},
                {
                    withCredentials: true,
                }
            )
            .pipe(
                tap(() => {
                    this.isAuthenticatedSubject.next(false);
                    this.currentUserSubject.next(null);
                    this.router.navigate(['/login']);
                })
            );
    }

    fetchCurrentUser(): Observable<User> {
        return this.http
            .get<User>(`${this.apiUrl}/me`, {
                withCredentials: true,
            })
            .pipe(
                tap((user) => {
                    this.currentUserSubject.next(user);
                })
            );
    }

    getCurrentUser(): Observable<User | null> {
        return this.currentUserSubject.asObservable();
    }

    getCurrentUserValue(): User | null {
        return this.currentUserSubject.value;
    }

    isAuthenticated(): Observable<boolean> {
        return this.isAuthenticatedSubject.asObservable();
    }

    private hasToken(): boolean {
        return false;
    }
}
