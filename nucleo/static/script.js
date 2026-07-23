document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('open-card-btn');
    
    if (openBtn) {
        openBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            document.body.classList.add('fade-out');
            
            setTimeout(() => {
                window.location.href = '/card/';
            }, 1000);
        });
    }
});