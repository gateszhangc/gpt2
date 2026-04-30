const palette = {
  ink: "#15191f",
  paper: "#fbfcf8",
  green: "#12a77f",
  blue: "#3867e8",
  orange: "#f2a33d",
  rose: "#e0617a",
  violet: "#8067e8",
  white: "#ffffff",
};

function scaleCanvas(canvas) {
  const ratio = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(1, Math.round(rect.width * ratio));
  const height = Math.max(1, Math.round(rect.height * ratio));

  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }

  const ctx = canvas.getContext("2d");
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, width: rect.width, height: rect.height };
}

function roundedRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function drawMark(ctx, x, y, size) {
  const unit = size / 72;
  ctx.save();
  ctx.translate(x, y);

  roundedRect(ctx, unit, unit, 70 * unit, 70 * unit, 16 * unit);
  ctx.fillStyle = palette.ink;
  ctx.fill();

  const nodes = [
    [20, 20, palette.green],
    [36, 14, palette.blue],
    [52, 20, palette.orange],
    [22, 42, palette.violet],
    [36, 52, palette.rose],
    [50, 42, palette.green],
  ];

  ctx.strokeStyle = "rgba(255, 255, 255, 0.7)";
  ctx.lineWidth = 2.5 * unit;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(20 * unit, 20 * unit);
  ctx.lineTo(36 * unit, 14 * unit);
  ctx.lineTo(52 * unit, 20 * unit);
  ctx.lineTo(50 * unit, 42 * unit);
  ctx.lineTo(36 * unit, 52 * unit);
  ctx.lineTo(22 * unit, 42 * unit);
  ctx.lineTo(20 * unit, 20 * unit);
  ctx.moveTo(20 * unit, 20 * unit);
  ctx.lineTo(50 * unit, 42 * unit);
  ctx.moveTo(52 * unit, 20 * unit);
  ctx.lineTo(22 * unit, 42 * unit);
  ctx.stroke();

  nodes.forEach(([nx, ny, color]) => {
    ctx.beginPath();
    ctx.arc(nx * unit, ny * unit, 5.8 * unit, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  });

  ctx.font = `${13 * unit}px Inter, system-ui, sans-serif`;
  ctx.fillStyle = palette.white;
  ctx.fillText("GPT", 22 * unit, 64 * unit);
  ctx.restore();
}

function drawBrandLogo() {
  const canvas = document.getElementById("brand-canvas");
  if (!canvas) return;
  const { ctx, width, height } = scaleCanvas(canvas);
  ctx.clearRect(0, 0, width, height);
  drawMark(ctx, 0, 0, Math.min(width, height));
}

function drawConnection(ctx, x1, y1, x2, y2, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.bezierCurveTo((x1 + x2) / 2, y1 - 30, (x1 + x2) / 2, y2 + 30, x2, y2);
  ctx.stroke();
}

function drawGptPanel() {
  const canvas = document.getElementById("gpt-canvas");
  if (!canvas) return;
  const { ctx, width, height } = scaleCanvas(canvas);
  ctx.clearRect(0, 0, width, height);

  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "#fbfcf8");
  gradient.addColorStop(0.5, "#eef8f4");
  gradient.addColorStop(1, "#edf3ff");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  for (let x = 26; x < width; x += 46) {
    ctx.strokeStyle = "rgba(21, 25, 31, 0.055)";
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  for (let y = 24; y < height; y += 42) {
    ctx.strokeStyle = "rgba(21, 25, 31, 0.055)";
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  drawMark(ctx, 30, 28, 84);
  ctx.font = "900 40px Inter, system-ui, sans-serif";
  ctx.fillStyle = palette.ink;
  ctx.fillText("GPT-2", 128, 62);
  ctx.font = "750 15px Inter, system-ui, sans-serif";
  ctx.fillStyle = "#5d6874";
  ctx.fillText("Language Models are Unsupervised Multitask Learners", 132, 90);

  const columns = [width * 0.35, width * 0.5, width * 0.65];
  const rows = [height * 0.34, height * 0.48, height * 0.62, height * 0.76];
  const colors = [palette.green, palette.blue, palette.orange, palette.violet, palette.rose];

  columns.forEach((x, ci) => {
    rows.forEach((y, ri) => {
      if (ci < columns.length - 1) {
        rows.forEach((targetY, ti) => {
          if ((ri + ti) % 2 === 0) {
            drawConnection(ctx, x + 12, y, columns[ci + 1] - 12, targetY, "rgba(21, 25, 31, 0.1)");
          }
        });
      }
    });
  });

  columns.forEach((x, ci) => {
    rows.forEach((y, ri) => {
      ctx.beginPath();
      ctx.arc(x, y, 9, 0, Math.PI * 2);
      ctx.fillStyle = colors[(ci + ri) % colors.length];
      ctx.fill();
    });
  });

  const chips = [
    ["124M", 42, height - 72, palette.green],
    ["355M", 138, height - 72, palette.blue],
    ["774M", 234, height - 72, palette.orange],
    ["1.5B", 330, height - 72, palette.violet],
  ];

  chips.forEach(([label, x, y, color]) => {
    roundedRect(ctx, x, y, 76, 34, 17);
    ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.font = "850 14px Inter, system-ui, sans-serif";
    ctx.fillStyle = palette.ink;
    ctx.fillText(label, x + 18, y + 22);
  });
}

function installCanvasFavicon() {
  const canvas = document.createElement("canvas");
  canvas.width = 72;
  canvas.height = 72;
  const ctx = canvas.getContext("2d");
  drawMark(ctx, 0, 0, 72);

  const link = document.querySelector("link[rel='icon']") || document.createElement("link");
  link.rel = "icon";
  link.type = "image/png";
  link.href = canvas.toDataURL("image/png");
  document.head.appendChild(link);
}

function drawAll() {
  drawBrandLogo();
  drawGptPanel();
}

window.addEventListener("load", () => {
  drawAll();
  installCanvasFavicon();
});
window.addEventListener("resize", drawAll);
