// Data dummy untuk aplikasi
export const users = JSON.parse(localStorage.getItem('users') || '[]');

export const rooms = [
    {
        id: 1,
        name: "Ruang Executive",
        capacity: 20,
        price: "Rp 500.000/jam",
        amenities: ["Proyektor", "Whiteboard", "AC", "Koneksi Internet"],
        available: true,
        image: "executive.jpg"
    },
    {
        id: 2,
        name: "Ruang Kreatif",
        capacity: 10,
        price: "Rp 300.000/jam",
        amenities: ["Whiteboard", "AC", "Flipchart"],
        available: true,
        image: "creative.jpg"
    },
    {
        id: 3,
        name: "Ruang Konferensi",
        capacity: 30,
        price: "Rp 750.000/jam",
        amenities: ["Proyektor", "Sound System", "AC", "Koneksi Internet", "Video Conference"],
        available: false,
        image: "conference.jpg"
    },
    {
        id: 4,
        name: "Ruang Brainstorming",
        capacity: 8,
        price: "Rp 200.000/jam",
        amenities: ["Whiteboard", "AC"],
        available: true,
        image: "brainstorm.jpg"
    }
];

export const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');

// Get all rooms
export function getRooms() {
    return rooms;
}

// Get available rooms
export function getAvailableRooms() {
    return rooms.filter(room => room.available);
}

// Get room by ID
export function getRoomById(id) {
    return rooms.find(room => room.id === id);
}

// Add new booking
export function addBooking(booking) {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    booking.id = bookings.length + 1;
    booking.status = 'pending';
    booking.createdAt = new Date().toISOString();
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    return booking;
}

// Get user bookings
export function getUserBookings(userId) {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    return bookings.filter(booking => booking.userId === userId);
}

// Get all bookings for admin
export function getAllBookings() {
    return JSON.parse(localStorage.getItem('bookings') || '[]');
}

// Update booking status
export function updateBookingStatus(bookingId, status) {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const bookingIndex = bookings.findIndex(b => b.id === bookingId);
    if (bookingIndex !== -1) {
        bookings[bookingIndex].status = status;
        localStorage.setItem('bookings', JSON.stringify(bookings));
        return true;
    }
    return false;
}