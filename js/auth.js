import { showNotification } from './main.js';

// Initialize users jika belum ada
if (!localStorage.getItem('users')) {
    const initialUsers = [
        {
            id: 1,
            name: "Admin",
            email: "admin@example.com",
            password: "admin123",
            role: "admin",
            createdAt: new Date().toISOString()
        },
        {
            id: 2,
            name: "User Demo",
            email: "user@example.com",
            password: "user123",
            role: "user",
            createdAt: new Date().toISOString()
        }
    ];
    localStorage.setItem('users', JSON.stringify(initialUsers));
}

// Register user
export function registerUser(name, email, password) {
    const users = JSON.parse(localStorage.getItem('users'));
    
    // Check jika email sudah terdaftar
    if (users.find(user => user.email === email)) {
        showNotification('Email sudah terdaftar!', 'error');
        return false;
    }
    
    // Create user baru
    const newUser = {
        id: users.length + 1,
        name,
        email,
        password,
        role: 'user',
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    showNotification('Registrasi berhasil! Silakan login.', 'success');
    return true;
}

// Login user
export function loginUser(email, password) {
    const users = JSON.parse(localStorage.getItem('users'));
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        showNotification('Login berhasil!', 'success');
        return user;
    }
    
    showNotification('Email atau password salah!', 'error');
    return null;
}

// Logout
export function logout() {
    localStorage.removeItem('currentUser');
    showNotification('Logout berhasil!', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Get current user
export function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser') || 'null');
}

// Check if user is authenticated
export function isAuthenticated() {
    return localStorage.getItem('currentUser') !== null;
}

// Check if user is admin
export function isAdmin() {
    const user = getCurrentUser();
    return user && user.role === 'admin';
}