document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-primary/95', 'backdrop-blur-md');
            navbar.classList.remove('bg-primary');
        } else {
            navbar.classList.add('bg-primary');
            navbar.classList.remove('bg-primary/95', 'backdrop-blur-md');
        }
    });

    // Animated Counter
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // Semakin kecil semakin cepat

    const animateCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText.replace(/\./g, '');

                // Hitung langkah increment
                const inc = target / speed;

                if (count < target) {
                    // Tambahkan increment dan format dengan titik
                    counter.innerText = Math.ceil(count + inc).toLocaleString('id-ID');
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target.toLocaleString('id-ID');
                }
            };
            
            // Check if element is in viewport
            const rect = counter.getBoundingClientRect();
            const isInViewport = rect.top <= (window.innerHeight || document.documentElement.clientHeight);
            
            if(isInViewport && counter.innerText === '0') {
                updateCount();
            }
        });
    };

    window.addEventListener('scroll', animateCounters);
    // Jalankan sekali saat load
    animateCounters();
});
