const btn = document.getElementById('btn');
const container = document.getElementById('message-container');
const textDiv = document.getElementById('bday-text');
const reloadBtn = document.getElementById('reloadBtn');
const particlesDiv = document.getElementById('particles-js');

const word = "HAPPY 26th VIEW BIRTHDAY";

// สร้างตัวอักษรพร้อมเงาซ้อน
word.split('').forEach((char, i) => {
    const span = document.createElement('span');
    span.className = 'message__letters';
    span.style.animationDelay = `${0.4 + i * 0.1}s`;
    
    if(char === " ") {
    span.style.width = "100%"; // เมื่อเจอช่องว่าง ให้สั่งขึ้นบรรทัดใหม่ในมือถือ
    span.style.height = "0";    // ไม่ให้มีเนื้อที่แนวตั้งเกินจำเป็น
    } else {
        span.innerHTML = `
            <span class="message__letterMain">${char}</span>
            <span class="message__letterShadow">${char}</span>
        `;
    }
    textDiv.appendChild(span);
});

btn.addEventListener('click', () => {
    container.classList.add('clicked');
    particlesDiv.classList.add('show');
    btn.style.display = 'none';
    
    // รัน Particles
    particlesJS('particles-js', {
        "particles": {
            "number": { "value": 150 }, // เพิ่มจำนวนเม็ด
            "color": { "value": ["#ffffff", "#ffd700", "#ff69b4"] }, // สุ่มสีขาว ทอง ชมพู
            "shape": { "type": "circle" },
            "opacity": { "value": 0.8 },
            "size": { "value": 4 },
            "move": {
                "enable": true,
                "speed": 3,
                "direction": "none",
                "random": true,
                "out_mode": "out"
            }
        }
    });

    setTimeout(() => { reloadBtn.classList.add('show'); }, 3000);
});

reloadBtn.addEventListener('click', () => location.reload());