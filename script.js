/**
 * MUSGO - Pembelajaran Fiqih Interaktif
 * Script Utama (Modern, Modular, & Optimized)
 */

document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. PENGATURAN HAMBURGER MENU (MOBILE)
    // ==========================================
    const initNavigation = () => {
        const hamburger = document.querySelector(".hamburger");
        const navLinks = document.querySelector(".nav-links");
        const links = document.querySelectorAll(".nav-links a");

        // Guard clause: Hentikan fungsi jika elemen tidak ada di halaman ini
        if (!hamburger || !navLinks) return; 

        // Toggle menu saat hamburger diklik
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            
            // Aksesibilitas: Memberitahu screen reader status menu (buka/tutup)
            const isExpanded = navLinks.classList.contains("active");
            hamburger.setAttribute("aria-expanded", isExpanded);
        });

        // Tutup menu secara otomatis saat salah satu link diklik
        links.forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                hamburger.setAttribute("aria-expanded", "false");
            });
        });
    };

    // ==========================================
    // 2. SMOOTH SCROLLING YANG LEBIH AMAN
    // ==========================================
    const initSmoothScroll = () => {
        // Ambil semua link anchor, tapi abaikan yang hanya berisi href="#" kosong
        const anchorLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])');

        anchorLinks.forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    e.preventDefault(); // Cegah lompatan mendadak
                    
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start' // Posisikan elemen tepat di atas layar
                    });
                    
                    // Opsional: Update URL browser tanpa memicu lompatan halaman
                    history.pushState(null, null, targetId);
                }
            });
        });
    };

    // ==========================================
    // 3. ANIMASI SAAT DI-SCROLL (PERFORMANCE OPTIMIZED)
    // ==========================================
    const initScrollAnimations = () => {
        const elements = document.querySelectorAll('.animate-on-scroll');
        if (elements.length === 0) return;

        // Cek dukungan browser untuk IntersectionObserver (fitur modern)
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('show');
                        
                        // Performa: Berhenti mengamati elemen setelah animasi berjalan
                        // Ini akan menghemat resource memori perangkat pengguna
                        observer.unobserve(entry.target);
                    }
                });
            }, { 
                root: null,
                rootMargin: '0px',
                threshold: 0.15 // Elemen harus terlihat 15% sebelum animasi mulai
            });

            // Pasang observer ke semua elemen target
            elements.forEach(el => observer.observe(el));
        } else {
            // Fallback untuk browser sangat lawas: langsung tampilkan semua
            elements.forEach(el => el.classList.add('show'));
        }
    };

    // ==========================================
    // 4. PENANGANAN GAMBAR GAGAL DIMUAT (ANTI-INFINITE LOOP)
    // ==========================================
    const initImageFallback = () => {
        const images = document.querySelectorAll('img');
        
        // Menggunakan warna placeholder yang senada dengan desain modern kita
        const fallbackSrc = 'https://via.placeholder.com/600x400/f1f5f9/64748b?text=Gambar+Gagal+Dimuat';

        images.forEach(img => {
            img.addEventListener('error', function fallbackHandler() {
                // Pastikan kita tidak mengganti gambar dengan fallback yang sama berulang kali
                if (this.src !== fallbackSrc) {
                    this.src = fallbackSrc;
                    this.alt = 'Gambar tidak tersedia saat ini';
                    
                    // Hapus listener setelah dijalankan untuk mencegah infinite loop
                    this.removeEventListener('error', fallbackHandler);
                }
            });
        });
    };

    // ==========================================
    // JALANKAN SEMUA FUNGSI (INITIALIZATION)
    // ==========================================
    initNavigation();
    initSmoothScroll();
    initScrollAnimations();
    initImageFallback();

});