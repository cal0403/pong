// Glowing trail that follows the ball, like light from a star.
// This file only reads where the ball is; it does not change the game.

const game = document.getElementById("game");
const ball = document.getElementById("ball");

const TRAIL_LIFE = 400; // how long each glow lasts, in milliseconds (bigger = longer trail)
let lastLeft = null;
let lastTop = null;

function addGlow() {
  const left = ball.style.left;
  const top = ball.style.top;

  // only leave a glow when the ball has actually moved
  if (left && top && (left !== lastLeft || top !== lastTop)) {
    const glow = document.createElement("div");
    glow.className = "trail";
    glow.style.left = left;
    glow.style.top = top;
    game.insertBefore(glow, ball); // put it behind the ball

    // fade and shrink, then remove it
    requestAnimationFrame(() => {
      glow.style.opacity = "0";
      glow.style.transform = "scale(0.3)";
    });
    setTimeout(() => glow.remove(), TRAIL_LIFE);

    lastLeft = left;
    lastTop = top;
  }
  requestAnimationFrame(addGlow);
}

requestAnimationFrame(addGlow);
