/* JavaScript only draws the data returned by Python. The generator is in Python. */
(() => {
  const c = document.querySelector("#garden"),
    ctx = c.getContext("2d");
  function backdrop() {
    const g = ctx.createLinearGradient(0, 0, 0, c.height);
    g.addColorStop(0, "#fff0f8");
    g.addColorStop(1, "#f7d8e6");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = "#edc7d7";
    ctx.beginPath();
    ctx.ellipse(320, 470, 410, 84, 0, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 18; i++) {
      let x = (i * 157) % 640,
        y = ((i * 83) % 280) + 30;
      ctx.fillStyle = "#ffffff86";
      ctx.beginPath();
      ctx.arc(x, y, 2 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  window.renderGarden = (json) => {
    const data = JSON.parse(json);
    if (!Array.isArray(data)) throw Error("result muss eine Liste sein.");
    const flowers = data
      .slice(0, 100)
      .map((f) => ({
        x: (Math.min(93, Math.max(7, Number(f.x))) * c.width) / 100,
        y: (Math.min(75, Math.max(12, Number(f.y))) * c.height) / 100,
        size: Math.min(45, Math.max(6, Number(f.size))),
        petals: Math.min(14, Math.max(3, Math.floor(Number(f.petals)))),
        color: /^#[0-9a-f]{6}$/i.test(f.color) ? f.color : "#e26c9f",
      }))
      .filter((f) => [f.x, f.y, f.size, f.petals].every(Number.isFinite));
    backdrop();
    flowers.sort((a, b) => a.y - b.y);
    for (const f of flowers) {
      const bottom = c.height - 28;
      ctx.strokeStyle = "#83a389";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(f.x, bottom);
      ctx.quadraticCurveTo(f.x - 20, (bottom + f.y) / 2, f.x, f.y);
      ctx.stroke();
      ctx.save();
      ctx.translate(f.x, (bottom + f.y) / 2);
      ctx.rotate(-0.8);
      ctx.fillStyle = "#9bb49a";
      ctx.beginPath();
      ctx.ellipse(13, 0, 15, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    for (const f of flowers) {
      ctx.save();
      ctx.translate(f.x, f.y);
      for (let i = 0; i < f.petals; i++) {
        ctx.save();
        ctx.rotate((i / f.petals) * Math.PI * 2);
        ctx.fillStyle = f.color;
        ctx.beginPath();
        ctx.ellipse(
          0,
          -f.size * 0.72,
          f.size * 0.43,
          f.size * 0.78,
          0,
          0,
          Math.PI * 2,
        );
        ctx.fill();
        ctx.strokeStyle = "#ffffff80";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = "#ffedab";
      ctx.beginPath();
      ctx.arc(0, 0, f.size * 0.38, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#d5a25c";
      ctx.beginPath();
      ctx.arc(2, -1, f.size * 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    return flowers.length;
  };
  backdrop();
  const status = document.querySelector("#python-status");
  setTimeout(() => {
    if (status.textContent.includes("initialisiert")) {
      status.textContent =
        "Python konnte nicht starten. Öffne das Projekt über den IntelliJ-Browser oder einen lokalen Webserver.";
      status.classList.add("error");
    }
  }, 6000);
})();
