/* Pink Circuit: original browser mini-game, independent of the Python project. */
(() => {
  const c = document.querySelector("#race"),
    ctx = c.getContext("2d"),
    startBtn = document.querySelector("#race-start"),
    status = document.querySelector("#race-status"),
    scoreLabel = document.querySelector("#score"),
    bestLabel = document.querySelector("#highscore");
  const lanes = [250, 320, 390];
  let lane = 1,
    obstacles = [],
    score = 0,
    best = 0,
    running = false,
    frame = 0,
    last = 0,
    spawnTimer = 0,
    tick = 0;
  try {
    best = Number(localStorage.getItem("pink-circuit-best") || 0) || 0;
  } catch (e) {}
  bestLabel.textContent = best;
  function car(x, y, color, windowColor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "#3c233c";
    for (const a of [-20, 14])
      for (const b of [7, 42]) ctx.fillRect(a, b, 6, 16);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(-17, 0, 34, 65, 10);
    ctx.fill();
    ctx.fillStyle = windowColor;
    ctx.beginPath();
    ctx.roundRect(-12, 10, 24, 17, 6);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(-12, 42, 24, 12, 4);
    ctx.fill();
    ctx.fillStyle = "#fff9de";
    ctx.fillRect(-13, 2, 7, 5);
    ctx.fillRect(6, 2, 7, 5);
    ctx.restore();
  }
  function draw() {
    const w = c.width,
      h = c.height;
    ctx.fillStyle = "#f6d5e7";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#e7a5c5";
    for (let i = 0; i < 8; i++) {
      let y = ((i * 67 + tick * 0.5) % 460) - 30;
      ctx.beginPath();
      ctx.ellipse(70 + (i % 2) * 45, y, 32, 17, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(w - 70 - (i % 2) * 45, y, 32, 17, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#705469";
    ctx.fillRect(205, 0, 230, h);
    ctx.fillStyle = "#fff8fa";
    ctx.fillRect(204, 0, 5, h);
    ctx.fillRect(431, 0, 5, h);
    ctx.fillStyle = "#e6c9d9";
    for (let x of [285, 355])
      for (let y = -30; y < h; y += 58) ctx.fillRect(x, y + (tick % 58), 4, 27);
    for (const o of obstacles) car(lanes[o.lane], o.y, o.color, "#dcd3e2");
    car(lanes[lane], 315, "#f879b2", "#ffe8f3");
    if (!running && score === 0) {
      ctx.fillStyle = "#472c43c9";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#fff5fb";
      ctx.font = "italic 40px Georgia";
      ctx.textAlign = "center";
      ctx.fillText("Pink Circuit", w / 2, 170);
      ctx.font = "18px Arial";
      ctx.fillText("Bereit für eine kleine Runde?", w / 2, 210);
    }
  }
  function end() {
    running = false;
    startBtn.textContent = "Erneut starten";
    if (score > best) {
      best = score;
      bestLabel.textContent = best;
      try {
        localStorage.setItem("pink-circuit-best", String(best));
      } catch (e) {}
    }
    status.textContent =
      "Rennen beendet · " + score + " Punkte. Versuch es noch einmal!";
  }
  function loop(now) {
    if (!running) return;
    const delta = last ? Math.min(50, now - last) : 16;
    last = now;
    const speed = 0.15 + Math.min(score * 0.005, 0.13),
      speedPX = speed * delta;
    tick += speedPX;
    spawnTimer += delta;
    if (spawnTimer > Math.max(520, 1150 - score * 12)) {
      spawnTimer = 0;
      let pick = Math.floor(Math.random() * 3);
      obstacles.push({
        lane: pick,
        y: -70,
        color: ["#e9b65a", "#b49bdd", "#6aa6a2"][pick],
      });
    }
    for (const o of obstacles) o.y += speedPX;
    if (obstacles.some((o) => o.lane === lane && o.y + 60 > 315 && o.y < 375)) {
      end();
      draw();
      return;
    }
    obstacles = obstacles.filter((o) => {
      if (o.y > 400) {
        score++;
        scoreLabel.textContent = score;
        return false;
      }
      return true;
    });
    draw();
    frame = requestAnimationFrame(loop);
  }
  function start() {
    cancelAnimationFrame(frame);
    lane = 1;
    obstacles = [];
    score = 0;
    scoreLabel.textContent = 0;
    last = 0;
    tick = 0;
    spawnTimer = 650;
    running = true;
    status.textContent = "Läuft! Weiche den Autos aus.";
    startBtn.textContent = "Neu starten";
    frame = requestAnimationFrame(loop);
  }
  function move(dir) {
    lane = Math.max(0, Math.min(2, lane + dir));
    draw();
  }
  startBtn.onclick = start;
  document.querySelector("#left").onclick = () => move(-1);
  document.querySelector("#right").onclick = () => move(1);
  document.addEventListener("keydown", (e) => {
    if (["ArrowLeft", "ArrowRight"].includes(e.key) && running) {
      e.preventDefault();
      move(e.key === "ArrowLeft" ? -1 : 1);
    }
  });
  draw();
})();
