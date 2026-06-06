function password_maker(){
    document.getElementById("copyBtn").style.display = "none";
    let length =Number(document.getElementById("passwordLength").value) ;

    if(length<=0) {
        document.getElementById("result").innerText = "Enter a valid length...";
        return ;
    }

    let char_lower=['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z'];
    let char_upper=['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'];
    let numbers=['0','1','2','3','4','5','6','7','8','9'];
    let symbols=['!','@','#','$','%','^','&','*','(',')'];

    let lwr = document.getElementById("includeLowercase").checked;
    let upr = document.getElementById("includeUppercase").checked;
    let num = document.getElementById("includeNumbers").checked;
    let sym = document.getElementById("includeSymbols").checked;

    document.getElementById("result").innerText = "Generating...";

    let pas = "";
    let available_char = [];

    if(pas.length <length && lwr){
        pas+=char_lower[Math.floor(Math.random() * char_lower.length)];
        available_char.push(...char_lower);
    }
    if(pas.length<length && upr){
        pas+=char_upper[Math.floor(Math.random() * char_upper.length)];
        available_char.push(...char_upper);
    }
        
    if(pas.length<length && num){
        pas+=numbers[Math.floor(Math.random() * numbers.length)];
        available_char.push(...numbers);
    }
        
    if(pas.length<length && sym){
        pas+=symbols[Math.floor(Math.random() * symbols.length)];
        available_char.push(...symbols);
    }

    if(pas.length==0){
        document.getElementById("result").innerText = "Please select at least one character type.\n"; 
        return; 
    }
        
    let len = length - pas.length;

    for(let i=0 ; i < len ; i++){
        pas+=available_char[Math.floor(Math.random() * available_char.length)];
    }

    let arr= pas.split("");
    arr = shuffleArray(arr);
    pas = arr.join("");
    document.getElementById("result").innerText=pas;

    document.getElementById("copyBtn").style.display = "inline-block";
    document.getElementById("copyBtn").innerHTML = '<i class="fa-solid fa-copy"></i>';
    return ;
}

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));

        // swap
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function copyPassword() {
    let text = document.getElementById("result").innerText;

    if (!text || text.includes("Generate") || text.includes("Enter")) {
        alert("Nothing to copy yet");
        return;
    }

    navigator.clipboard.writeText(text)
        .then(() => {
            document.getElementById("copyBtn").innerHTML = '<i class="fa-solid fa-check"></i>';

            setTimeout(() => {
                document.getElementById("copyBtn").innerHTML = '<i class="fa-solid fa-copy"></i>';
            }, 1500);
        })
        .catch(() => {
            alert("Copy failed");
        });
}


const container = document.getElementById("particles");
let particles = [];

for (let i = 0; i < 80; i++) {
    let dot = document.createElement("div");
    dot.classList.add("particle");

    let particle = {
    el: dot,
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() < 0.5 ? -1 : 1) * 2,
    vy: (Math.random() < 0.5 ? -1 : 1) * 2,

    // ✨ NEW
    glow: Math.random(),
    glowDir: Math.random() < 0.5 ? -0.01 : 0.01
};

    particles.push(particle);
    container.appendChild(dot);
}

function animate() {
    for (let i = 0; i < particles.length; i++) {
        let p1 = particles[i];

        p1.glow += p1.glowDir;

    if (p1.glow > 1) {
        p1.glow = 1;
        p1.glowDir *= -1;
    }
    if (p1.glow < 0) {
        p1.glow = 0;
        p1.glowDir *= -1;
    }
    let intensity = p1.glow;

    // brightness
    p1.el.style.opacity = 0.2 + intensity * 0.8;

    // glow strength
    p1.el.style.boxShadow =
    intensity > 0.7
        ? "0 0 10px white, 0 0 20px white"
        : intensity > 0.4
        ? "0 0 6px rgba(255,255,255,0.6)"
        : "none";

    // slight size pulse (optional but beautiful)
    p1.el.style.transform = `scale(${0.8 + intensity * 0.6})`;

        // move
        p1.x += p1.vx;
        p1.y += p1.vy;

        // wall bounce
        if (p1.x <= 0 || p1.x >= window.innerWidth) p1.vx *= -1;
        if (p1.y <= 0 || p1.y >= window.innerHeight) p1.vy *= -1;

        // particle collision
        for (let j = i + 1; j < particles.length; j++) {
            let p2 = particles[j];

            let dx = p2.x - p1.x;
            let dy = p2.y - p1.y;
            let dist = Math.sqrt(dx * dx + dy * dy);

            let minDist = 10;

            if (dist < minDist && dist > 0) {
                let tempVx = p1.vx;
                let tempVy = p1.vy;

                p1.vx = p2.vx;
                p1.vy = p2.vy;

                p2.vx = tempVx;
                p2.vy = tempVy;
            }
        }

        // render
        p1.el.style.left = p1.x + "px";
        p1.el.style.top = p1.y + "px";
    }

    requestAnimationFrame(animate);
}

animate();