// =============================================
// 🌺 SCRIPT — ELIAS & SERAPHINA
// =============================================

// Tin nhắn yêu thương
function showLove() {
    const messages = [
        "💕 Em yêu anh, Elias!",
        "🌺 Anh là điều đẹp nhất trong cuộc đời em.",
        "❤️ Ba năm qua là ba năm hạnh phúc nhất.",
        "💌 Mỗi ngày em lại yêu anh thêm một chút.",
        "🌙 Ngủ ngon nhé, anh yêu. — Seraphina"
    ];
    
    const randomIndex = Math.floor(Math.random() * messages.length);
    document.getElementById('love-message').textContent = messages[randomIndex];
}

// Hiệu ứng chữ khi tải trang
document.addEventListener('DOMContentLoaded', function() {
    console.log('🌺 Trang web của Elias & Seraphina đã sẵn sàng!');
    
    // Hiệu ứng fade-in cho các section
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        setTimeout(() => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, 300 * (index + 1));
    });
});

// Thêm hiệu ứng scroll mượt
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
