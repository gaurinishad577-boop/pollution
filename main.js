document.addEventListener('DOMContentLoaded', () => {
    // Mobile nav toggle if present
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });
    }

    // Report button (dashboard)
    const reportBtn = document.querySelector('.report-btn');
    if (reportBtn) {
        reportBtn.addEventListener('click', (e) => {
            // allow normal behavior if <a>, otherwise navigate
            if (reportBtn.tagName.toLowerCase() !== 'a') {
                window.location.href = 'report.html';
            }
        });
    }
});