export const formatRelativeTime = (dateString) => {
    // Replace '-' with '/' for better cross-browser compatibility (e.g. Safari)
    const date = new Date(dateString.replace(/-/g, '/'));
    const now = new Date();
    
    if (isNaN(date.getTime())) return "Tanggal tidak valid";

    const diffInSeconds = Math.floor((now - date) / 1000);

    // Jika waktu di masa depan
    if (diffInSeconds < 0) {
        return "Akan datang";
    }

    const intervals = {
        tahun: 31536000,
        bulan: 2592000,
        minggu: 604800,
        hari: 86400,
        jam: 3600,
        menit: 60,
        detik: 1,
    };

    for (const [unit, seconds] of Object.entries(intervals)) {
        const interval = Math.floor(diffInSeconds / seconds);
        if (interval >= 1) {
            return `${interval} ${unit} yang lalu`;
        }
    }

    return "Baru saja";
};