// Main JavaScript dengan modular components
export function loadComponent(componentName, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    // Load komponen berdasarkan nama
    const componentMap = {
        'navbar': './components/navbar.js',
        'footer': './components/footer.js',
        'room-card': './components/room-card.js'
    };
    
    if (componentMap[componentName]) {
        fetch(componentMap[componentName])
            .then(response => response.text())
            .then(html => {
                container.innerHTML = html;
                // Jalankan script yang ada dalam komponen
                const scripts = container.querySelectorAll('script');
                scripts.forEach(script => {
                    const newScript = document.createElement('script');
                    newScript.textContent = script.textContent;
                    document.body.appendChild(newScript).remove();
                });
            })
            .catch(error => console.error(`Error loading ${componentName}:`, error));
    }
}

// Notification system
export function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const colors = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        warning: 'bg-yellow-500',
        info: 'bg-blue-500'
    };
    
    notification.className = `fixed top-4 right-4 text-white px-6 py-3 rounded-lg shadow-lg z-50 ${colors[type]}`;
    notification.innerHTML = `
        <div class="flex items-center">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'} mr-2"></i>
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-4">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove setelah 5 detik
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Check authentication status
export function checkAuth() {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    return user;
}

// Redirect berdasarkan role
export function redirectBasedOnRole() {
    const user = checkAuth();
    if (!user) {
        window.location.href = 'login.html';
        return;
    }
    
    if (user.role === 'admin') {
        window.location.href = 'dashboard/admin.html';
    } else {
        window.location.href = 'dashboard/user.html';
    }
}