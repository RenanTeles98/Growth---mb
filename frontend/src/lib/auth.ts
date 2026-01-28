export function getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('auth_token');
}

export function setToken(token: string): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem('auth_token', token);
}

export function removeToken(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('auth_token');
}

export function isAuthenticated(): boolean {
    return !!getToken();
}

export function logout(): void {
    removeToken();
    if (typeof window !== 'undefined') {
        window.location.href = '/auth/login';
    }
}
