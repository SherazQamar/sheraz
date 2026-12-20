// The 3D orbit in the first section. Topics circle a browser window that shows
// the selected project, and projects circle above and below it.
import { projects, topics } from "../../content_option";
import { calm, clamp, mouse } from "../../lib/motion";

const COLOR = {
  main: "#1d1f24",
  ink: "#090909",
  hot: "#8fe3cb",
  pale: "#e1f0eb",
  mid: "#454952",
  hub: "#5a606c",
  hubBack: "#33363e",
};
const FONT = "Geist, system-ui, sans-serif";
const TOUR_PAUSE = 4200;
const TAU = Math.PI * 2;

const mix = (a, b, k) => a + (b - a) * k;
const ease = (k) => 1 - (1 - k) ** 3;
// The angle equal to `to` that is the shortest turn away from `from`.
const nearest = (from, to) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from));

function roundRect(g, x, y, w, h, r) {
  const k = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + k, y);
  g.arcTo(x + w, y, x + w, y + h, k);
  g.arcTo(x + w, y + h, x, y + h, k);
  g.arcTo(x, y + h, x, y, k);
  g.arcTo(x, y, x + w, y, k);
  g.closePath();
}

export function createOrbit(canvas, { onPick, onTour, onOpen }) {
  const g = canvas.getContext("2d");
  // y: height on screen, tilt: how far the ring leans, r: radius, all relative
  // to the canvas size. `angle` eases towards `goal`.
  const rings = [
    { y: -0.33, tilt: 0.07, r: 0.43, angle: 0, goal: 0, turn: 1 },
    { y: 0.02, tilt: 0.18, r: 0.46, angle: 0, goal: 0, turn: -1 },
    { y: 0.355, tilt: 0.07, r: 0.43, angle: 0, goal: 0, turn: 1 },
  ];
  const perRing = Math.ceil(projects.length / 2);
  const projectNodes = projects.map((p, i) => ({
    label: p.name,
    index: i,
    ring: i % 2 ? 2 : 0,
    offset: (Math.floor(i / 2) / perRing) * TAU,
  }));
  const topicNodes = topics.map((t, i) => ({
    label: t.name,
    topic: true,
    ring: 1,
    offset: (i / topics.length) * TAU,
  }));
  const nodes = [...projectNodes, ...topicNodes];
  const links = projectNodes.flatMap((n) =>
    projects[n.index].topics.map((name) => [n, topicNodes.find((t) => t.label === name)])
  );
  const images = projects.map((p) => {
    const image = new Image();
    image.onload = () => calm && draw(0);
    image.src = p.image;
    return image;
  });

  let W = 0;
  let H = 0;
  let selected = projectNodes[0];
  let hovered = null;
  let shown = 0;
  let previous = 0;
  let swap = 1;
  let pulse = 1;
  let spin = 0;
  let drag = null;
  let moved = 0;
  let touring = !calm;
  let nextStop = 0;
  let born = 0;
  let last = 0;
  let frame = 0;
  let windowBox = { x: 0, y: 0, w: 0, h: 0 };

  function choose(node) {
    selected = node;
    pulse = 0;
    spin = 0;
    const index = node.topic ? projects.findIndex((p) => p.topics.includes(node.label)) : node.index;
    if (index >= 0 && index !== shown) {
      previous = shown;
      shown = index;
      swap = calm ? 1 : 0;
    }
    const topic = node.topic ? node : topicNodes.find((t) => t.label === projects[node.index].topics[0]);
    for (const n of [topic, projectNodes[shown]]) {
      const ring = rings[n.ring];
      ring.goal = nearest(ring.angle, -n.offset);
      if (calm) ring.angle = ring.goal;
    }
    onPick({ project: node.topic ? null : node.index, topic: topic.label });
    if (calm) draw(0);
  }

  function setTouring(on) {
    touring = on;
    nextStop = 0;
    onTour(on);
  }

  const advance = () => choose(projectNodes[(shown + 1) % projects.length]);

  function place(grow) {
    // The rings widen as the section scrolls away.
    const away = calm ? 0 : clamp((40 - canvas.getBoundingClientRect().top) / H, 0, 1);
    for (const n of nodes) {
      const ring = rings[n.ring];
      const angle = n.offset + ring.angle;
      n.z = Math.cos(angle);
      n.scale = mix(0.66, 1.06, (n.z + 1) / 2) * (W < 560 ? 0.9 : 1);
      n.w = (n.textWidth / 2 + (n.topic ? 17 : 13)) * n.scale;
      n.h = (n.topic ? 22 : 17) * n.scale;
      const x = W / 2 + Math.sin(angle) * W * ring.r * grow * (1 + away * 0.5) - mouse.x * n.z * 26;
      const y = H / 2 + (ring.y * (1 + away * 0.25) + n.z * (ring.tilt + mouse.y * 0.09)) * H * grow;
      n.x = clamp(x, n.w + 2, W - n.w - 2);
      n.y = clamp(y, n.h + 2, H - n.h - 2);
    }
  }

  function drawScreen(index, x, y, w, h) {
    const image = images[index];
    g.fillStyle = "#fff";
    g.fillRect(x, y, w, h);
    if (!image.complete || !image.naturalWidth) return;
    const k = Math.max(w / image.naturalWidth, h / image.naturalHeight);
    const left = projects[index].crop === "left" ? 0 : (image.naturalWidth - w / k) / 2;
    g.drawImage(image, left, 0, w / k, h / k, x, y, w, h);
  }

  function drawWindow(grow) {
    const w = Math.min(W * (W < 560 ? 0.76 : 0.64), H * 0.72) * grow;
    const h = w * 0.6;
    const bar = 26 * grow;
    const x = -w / 2;
    const y = -h / 2;
    windowBox = { x: W / 2 + x, y: H / 2 + y, w, h };
    if (w < 8) return;
    g.save();
    g.translate(W / 2 + mouse.x * 18, H / 2 + mouse.y * 12);
    g.transform(1 - Math.abs(mouse.x) * 0.06, mouse.x * mouse.y * 0.1 + mouse.x * 0.07, -mouse.x * 0.05, 1, 0, 0);
    g.fillStyle = COLOR.ink;
    roundRect(g, x - 10, y + 12, w, h, 14);
    g.fill();
    roundRect(g, x, y, w, h, 14);
    g.clip();
    const slide = ease(swap);
    drawScreen(previous, x - w * 0.3 * slide, y + bar, w, h - bar);
    if (slide > 0) drawScreen(shown, x + w * (1 - slide), y + bar, w, h - bar);
    g.fillStyle = "#fff";
    g.fillRect(x, y, w, bar);
    for (const i of [0, 1, 2]) {
      g.fillStyle = i ? COLOR.mid : COLOR.hot;
      g.beginPath();
      g.arc(x + 16 + i * 14, y + bar / 2, 4, 0, TAU);
      g.fill();
    }
    if (grow > 0.9) {
      g.fillStyle = COLOR.ink;
      g.font = `600 13px ${FONT}`;
      g.fillText(projects[shown].name, 0, y + bar / 2 + 1);
    }
    g.restore();
  }

  function drawPill(n, focus, near) {
    const on = near.has(n);
    const behind = n.z < -0.15 && !on;
    if (on) g.fillStyle = n.topic || n === focus ? COLOR.hot : "#fff";
    else if (n.topic) g.fillStyle = behind ? COLOR.hubBack : COLOR.hub;
    else g.fillStyle = behind ? COLOR.mid : COLOR.pale;
    roundRect(g, n.x - n.w, n.y - n.h, n.w * 2, n.h * 2, n.topic ? n.h : 9 * n.scale);
    g.fill();
    if (on) g.fillStyle = COLOR.ink;
    else g.fillStyle = n.topic || behind ? "#fff" : COLOR.main;
    g.font = `${n.topic ? 600 : 500} ${(n.topic ? 15 : 14) * n.scale}px ${FONT}`;
    g.fillText(n.label, n.x, n.y + 1);
  }

  function draw(time) {
    if (!W || !H) return;
    const grow = calm ? 1 : ease(clamp((time - born) / 1300, 0, 1));
    place(grow);
    g.clearRect(0, 0, W, H);
    g.textAlign = "center";
    g.textBaseline = "middle";

    const focus = hovered || selected;
    const near = new Set([focus]);
    for (const [a, b] of links) {
      if (a === focus) near.add(b);
      if (b === focus) near.add(a);
    }

    g.strokeStyle = "rgba(255,255,255,.25)";
    g.lineWidth = 1.5;
    for (const ring of rings) {
      const tilt = Math.abs(ring.tilt + mouse.y * 0.09);
      g.beginPath();
      g.ellipse(W / 2, H / 2 + ring.y * H * grow, W * ring.r * grow, tilt * H * grow, 0, 0, TAU);
      g.stroke();
    }
    if (pulse < 1) {
      g.strokeStyle = `rgba(255,255,255,${(1 - pulse) * 0.7})`;
      g.lineWidth = 3;
      g.beginPath();
      g.ellipse(W / 2, H / 2, W * 0.5 * ease(pulse) + 60, H * 0.5 * ease(pulse) + 40, 0, 0, TAU);
      g.stroke();
    }
    links.forEach(([a, b], i) => {
      const on = a === focus || b === focus;
      g.strokeStyle = on ? "#fff" : "rgba(255,255,255,.18)";
      g.lineWidth = on ? 3 : 1;
      g.beginPath();
      g.moveTo(a.x, a.y);
      g.lineTo(b.x, b.y);
      g.stroke();
      if (calm) return;
      const k = (time * 0.0003 + i * 0.37) % 1;
      g.fillStyle = on ? COLOR.hot : "rgba(255,255,255,.7)";
      g.beginPath();
      g.arc(mix(a.x, b.x, k), mix(a.y, b.y, k), on ? 6 : 2.5, 0, TAU);
      g.fill();
    });

    const order = [...nodes].sort((a, b) => a.z - b.z);
    order.filter((n) => n.z < 0).forEach((n) => drawPill(n, focus, near));
    drawWindow(grow);
    order.filter((n) => n.z >= 0).forEach((n) => drawPill(n, focus, near));
  }

  function step(time, dt) {
    if (!born) born = time;
    swap = Math.min(1, swap + dt / 650);
    pulse = Math.min(1, pulse + dt / 900);
    if (touring && !drag && !hovered && time > nextStop) {
      if (nextStop) advance();
      nextStop = time + TOUR_PAUSE;
    }
    if (drag) return;
    spin *= 0.95;
    for (const ring of rings) {
      const drift = ring.turn * dt * 0.00004 + spin * (ring.turn < 0 ? 0.7 : 1);
      ring.goal += drift;
      ring.angle += (ring.goal - ring.angle) * (1 - Math.exp(-dt / 260));
    }
  }

  function loop(time) {
    step(time, clamp(time - last, 0, 50));
    last = time;
    draw(time);
    frame = requestAnimationFrame(loop);
  }

  function resize() {
    const box = canvas.parentNode.getBoundingClientRect();
    const density = Math.min(2, window.devicePixelRatio || 1);
    W = box.width;
    H = box.height;
    canvas.width = W * density;
    canvas.height = H * density;
    g.setTransform(density, 0, 0, density, 0, 0);
    for (const n of nodes) {
      g.font = `${n.topic ? 600 : 500} ${n.topic ? 15 : 14}px ${FONT}`;
      n.textWidth = g.measureText(n.label).width;
    }
    draw(last);
  }

  const point = (e) => {
    const box = canvas.getBoundingClientRect();
    return { x: e.clientX - box.left, y: e.clientY - box.top };
  };
  const overWindow = (p) =>
    p.x > windowBox.x && p.x < windowBox.x + windowBox.w && p.y > windowBox.y && p.y < windowBox.y + windowBox.h;
  function nodeAt(p) {
    const order = [...nodes].sort((a, b) => b.z - a.z);
    const hit = (n) => Math.abs(p.x - n.x) < n.w + 4 && Math.abs(p.y - n.y) < n.h + 5;
    return order.find((n) => n.z >= 0 && hit(n)) || (!overWindow(p) && order.find(hit)) || null;
  }

  canvas.onpointerdown = (e) => {
    drag = point(e);
    moved = 0;
    spin = 0;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    const p = point(e);
    if (drag) {
      const turn = (p.x - drag.x) / (W * 0.43);
      moved += Math.abs(p.x - drag.x) + Math.abs(p.y - drag.y);
      drag = p;
      if (moved > 6) {
        if (touring) setTouring(false);
        spin = turn * 0.8;
        for (const ring of rings) {
          ring.angle += turn * (ring.turn < 0 ? 0.7 : 1);
          ring.goal = ring.angle;
        }
        canvas.style.cursor = "grabbing";
      }
    } else if (e.pointerType !== "touch") {
      hovered = nodeAt(p);
      canvas.style.cursor = hovered || overWindow(p) ? "pointer" : "grab";
    }
    if (calm) draw(0);
  };
  canvas.onpointerup = (e) => {
    drag = null;
    canvas.style.cursor = "grab";
    if (moved > 6) return;
    const p = point(e);
    const node = nodeAt(p);
    if (node) {
      hovered = null;
      if (touring) setTouring(false);
      choose(node);
    } else if (overWindow(p)) {
      onOpen(shown);
    }
  };
  canvas.onpointercancel = () => {
    drag = null;
  };
  canvas.onpointerleave = () => {
    if (!drag) hovered = null;
    if (calm) draw(0);
  };

  resize();
  choose(selected);
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas.parentNode);
  let alive = true;
  document.fonts.ready.then(() => alive && resize());

  // Only animate while the orbit is on screen.
  const visibility = new IntersectionObserver((entries) => {
    cancelAnimationFrame(frame);
    if (calm || !entries[entries.length - 1].isIntersecting) return;
    last = performance.now();
    frame = requestAnimationFrame(loop);
  });
  visibility.observe(canvas);

  return {
    setTouring,
    next() {
      if (touring) setTouring(false);
      advance();
    },
    destroy() {
      alive = false;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      visibility.disconnect();
    },
  };
}
