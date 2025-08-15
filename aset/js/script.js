// File: aset/js/main.js

document.addEventListener('DOMContentLoaded', function() {
    
    /**
     * FITUR 1: FUNGSI PERALIHAN SECTION DENGAN AUTOSCROLL
     * Saat link navigasi diklik, halaman akan scroll dengan halus.
     */
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Mencegah perpindahan langsung
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                // Melakukan scroll otomatis dengan efek smooth
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    /**
     * FITUR 2: PEMILIHAN ITEM MENU ACTIVE SESUAI PILIHAN
     * Menandai menu navigasi yang aktif berdasarkan section yang terlihat di layar.
     */
    const sections = document.querySelectorAll('section[id]');
    
    const observerOptions = {
        root: null, // Menggunakan viewport browser
        rootMargin: '0px',
        threshold: 0.6 // Section dianggap aktif jika 60% areanya terlihat
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Hapus kelas 'active' dari semua menu
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });

                // Tambahkan kelas 'active' ke menu yang sesuai
                const activeLink = document.querySelector(`.navbar-nav .nav-link[href="#${entry.target.id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);

    // Amati setiap section
    sections.forEach(section => {
        observer.observe(section);
    });

    /**
     * FITUR 3: ELEMEN GRAFIK PADA SECTION ABOUT DENGAN CHART.JS
     * Membuat grafik bar untuk memvisualisasikan data keahlian.
     */
    const ctx = document.getElementById('skillsChart').getContext('2d');
    
    // Data statis untuk grafik (bisa diganti sesuai kebutuhan)
    const skillsData = {
        labels: ['Sistem Elektronika & Otomasi', 'Desain Produk & CAD', 'Analisis & Visualisasi Data'],
        datasets: [{
            label: 'Tingkat Keahlian',
            data: [85, 90, 78], // Data numerik (skala 1-100)
            backgroundColor: [
                'rgba(54, 162, 235, 0.6)',
                'rgba(255, 99, 132, 0.6)',
                'rgba(75, 192, 192, 0.6)'
            ],
            borderColor: [
                'rgba(54, 162, 235, 1)',
                'rgba(255, 99, 132, 1)',
                'rgba(75, 192, 192, 1)'
            ],
            borderWidth: 1
        }]
    };

    // Konfigurasi dan pembuatan grafik bar
    const skillsChart = new Chart(ctx, {
        type: 'bar',
        data: skillsData,
        options: {
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100 // Skala y-axis dari 0 hingga 100
                }
            },
            plugins: {
                legend: {
                    display: false // Sembunyikan legenda agar lebih simpel
                }
            },
            responsive: true
        }
    });
});