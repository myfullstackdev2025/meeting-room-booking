<nav class="bg-white shadow-md">
    <div class="container mx-auto px-4">
        <div class="flex justify-between items-center py-4">
            <!-- Logo -->
            <a href="index.html" class="flex items-center space-x-2">
                <div class="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                    <i class="fas fa-calendar-alt text-white"></i>
                </div>
                <span class="text-xl font-bold text-gray-800">RoomBook</span>
            </a>

            <!-- Desktop Menu -->
            <div class="hidden md:flex items-center space-x-6">
                <a href="index.html" class="text-gray-600 hover:text-blue-600 font-medium">Beranda</a>
                <a href="pages/rooms.html" class="text-gray-600 hover:text-blue-600 font-medium">Ruang Meeting</a>
                
                <!-- Conditional Menu Berdasarkan Login Status -->
                <script type="module">
                    import { getCurrentUser, isAdmin, logout } from '../js/auth.js';
                    import { showNotification } from '../js/main.js';
                    
                    const user = getCurrentUser();
                    const navMenu = document.currentScript.parentElement;
                    
                    if (user) {
                        // User sudah login
                        const userMenu = document.createElement('div');
                        userMenu.className = 'flex items-center space-x-4';
                        userMenu.innerHTML = `
                            <span class="text-gray-700">Halo, ${user.name}</span>
                            <div class="relative group">
                                <button class="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 rounded-full px-4 py-2">
                                    <i class="fas fa-user-circle text-gray-600"></i>
                                    <i class="fas fa-chevron-down text-xs"></i>
                                </button>
                                <div class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 hidden group-hover:block z-50">
                                    ${isAdmin() ? '<a href="dashboard/admin.html" class="block px-4 py-2 text-gray-700 hover:bg-gray-100"><i class="fas fa-tachometer-alt mr-2"></i>Admin Dashboard</a>' : ''}
                                    <a href="dashboard/user.html" class="block px-4 py-2 text-gray-700 hover:bg-gray-100"><i class="fas fa-user mr-2"></i>Dashboard Saya</a>
                                    <a href="pages/history.html" class="block px-4 py-2 text-gray-700 hover:bg-gray-100"><i class="fas fa-history mr-2"></i>History Booking</a>
                                    <hr class="my-2">
                                    <button onclick="logout()" class="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100">
                                        <i class="fas fa-sign-out-alt mr-2"></i>Logout
                                    </button>
                                </div>
                            </div>
                        `;
                        navMenu.appendChild(userMenu);
                    } else {
                        // User belum login
                        const authButtons = document.createElement('div');
                        authButtons.className = 'flex items-center space-x-4';
                        authButtons.innerHTML = `
                            <a href="login.html" class="text-gray-600 hover:text-blue-600 font-medium">Login</a>
                            <a href="register.html" class="text-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium">
                                Daftar
                            </a>
                        `;
                        navMenu.appendChild(authButtons);
                    }
                    
                    // Tambahkan logout function ke window object
                    window.logout = logout;
                </script>
            </div>

            <!-- Mobile Menu Button -->
            <button id="mobile-menu-button" class="md:hidden text-gray-600 hover:text-blue-600">
                <i class="fas fa-bars text-xl"></i>
            </button>
        </div>

        <!-- Mobile Menu -->
        <div id="mobile-menu" class="md:hidden hidden py-4 border-t">
            <div class="flex flex-col space-y-4">
                <a href="index.html" class="text-gray-600 hover:text-blue-600 font-medium">Beranda</a>
                <a href="pages/rooms.html" class="text-gray-600 hover:text-blue-600 font-medium">Ruang Meeting</a>
                
                <!-- Mobile Auth Buttons -->
                <script type="module">
                    import { getCurrentUser, isAdmin } from '../js/auth.js';
                    
                    const user = getCurrentUser();
                    const mobileMenu = document.currentScript.parentElement;
                    
                    if (user) {
                        mobileMenu.innerHTML += `
                            <a href="dashboard/${isAdmin() ? 'admin' : 'user'}.html" class="text-gray-600 hover:text-blue-600 font-medium">Dashboard</a>
                            <a href="pages/history.html" class="text-gray-600 hover:text-blue-600 font-medium">History Booking</a>
                            <button onclick="logout()" class="text-red-600 font-medium text-left">Logout</button>
                        `;
                    } else {
                        mobileMenu.innerHTML += `
                            <a href="login.html" class="text-gray-600 hover:text-blue-600 font-medium">Login</a>
                            <a href="register.html" class="text-blue-600 font-medium">Daftar</a>
                        `;
                    }
                </script>
            </div>
        </div>
    </div>
</nav>

<script>
    // Mobile menu toggle
    document.addEventListener('DOMContentLoaded', () => {
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        
        if (mobileMenuButton && mobileMenu) {
            mobileMenuButton.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });
        }
    });
</script>