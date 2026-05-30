const gameArea = document.getElementById('gameArea');
const scoreDisplay = document.getElementById('score');
const levelDisplay = document.getElementById('level');
const startScreen = document.getElementById('startScreen');

let player = { speed: 5, score: 0, level: 1, isPlaying: false };
let keys = { ArrowLeft: false, ArrowRight: false };
let animationId;

// Input tracking
document.addEventListener('keydown', (e) => keys[e.key] = true);
document.addEventListener('keyup', (e) => keys[e.key] = false);

function startGame() {
    startScreen.classList.add('hide');
    startScreen.style.display = 'none';
    gameArea.innerHTML = ''; // Clear area
    
    player.isPlaying = true;
    player.score = 0;
    player.level = 1;
    player.speed = 5;
    
    // Create road lines
    for(let i = 0; i < 5; i++) {
        let line = document.createElement('div');
        line.setAttribute('class', 'line');
        line.y = (i * 150);
        line.style.top = line.y + "px";
        gameArea.appendChild(line);
    }
    
    // Create Player Car
    let car = document.createElement('div');
    car.setAttribute('class', 'car');
    gameArea.appendChild(car);
    player.x = car.offsetLeft;
    player.y = car.offsetTop;

    // Create Enemies
    for(let i = 0; i < 3; i++) {
        let enemy = document.createElement('div');
        enemy.setAttribute('class', 'enemy');
        enemy.y = ((i + 1) * 350) * -1;
        enemy.style.top = enemy.y + "px";
        enemy.style.left = Math.floor(Math.random() * 350) + "px";
        gameArea.appendChild(enemy);
    }
    
    animationId = requestAnimationFrame(gameLoop);
}

function checkCollision(car, enemy) {
    let cRect = car.getBoundingClientRect();
    let eRect = enemy.getBoundingClientRect();
    return !((cRect.top > eRect.bottom) || (cRect.bottom < eRect.top) || 
             (cRect.right < eRect.left) || (cRect.left > eRect.right));
}

function gameOver() {
    player.isPlaying = false;
    cancelAnimationFrame(animationId);
    
    // Save High Score specific to this game ID ("car-racing")
    const currentHighScore = localStorage.getItem('highscore_car-racing') || 0;
    if(player.score > currentHighScore) {
        localStorage.setItem('highscore_car-racing', player.score);
    }

    startScreen.style.display = 'flex';
    startScreen.innerHTML = `<h2>Game Over!</h2><p>Score: ${player.score}</p><button onclick="startGame()">Restart</button>`;
}

function gameLoop() {
    if(!player.isPlaying) return;

    let car = document.querySelector('.car');
    
    // Move lines
    let lines = document.querySelectorAll('.line');
    lines.forEach(line => {
        if(line.y >= 700) line.y -= 750;
        line.y += player.speed;
        line.style.top = line.y + "px";
    });

    // Move enemies
    let enemies = document.querySelectorAll('.enemy');
    enemies.forEach(enemy => {
        if(checkCollision(car, enemy)) { gameOver(); }

        if(enemy.y >= 750) {
            enemy.y = -300;
            enemy.style.left = Math.floor(Math.random() * 350) + "px";
        }
        enemy.y += player.speed;
        enemy.style.top = enemy.y + "px";
    });

    // Move player
    if(keys.ArrowLeft && player.x > 0) player.x -= 5;
    if(keys.ArrowRight && player.x < 350) player.x += 5;
    car.style.left = player.x + "px";

    // Scoring & Leveling
    player.score++;
    scoreDisplay.innerText = player.score;
    
    if(player.score % 1000 === 0) {
        player.level++;
        player.speed++; // Game gets harder!
        levelDisplay.innerText = player.level;
    }

    animationId = requestAnimationFrame(gameLoop);
}