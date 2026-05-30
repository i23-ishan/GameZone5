document.addEventListener("DOMContentLoaded", () => {
    const grid = document.querySelector('.game-grid');

    gamesConfig.forEach(game => {
        // Fetch high score from Local Storage (defaults to 0)
        const highScore = localStorage.getItem(`highscore_${game.id}`) || 0;

        const card = document.createElement('div');
        card.className = 'game-card';
        card.innerHTML = `
            <h3>${game.title}</h3>
            <p>${game.description}</p>
            <div class="score">High Score: ${highScore}</div>
            <a href="${game.path}" class="play-btn">Play Now</a>
        `;
        grid.appendChild(card);
    });
});