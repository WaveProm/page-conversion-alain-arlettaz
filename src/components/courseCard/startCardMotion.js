const restingAim = { x: -0.35, y: -0.45 };
const settleTimeMs = 140;
const settledGap = 0.002;
const swayPeriodXMs = 7000;
const swayPeriodYMs = 10500;
const nearReach = 2.5;
const farStrength = 0.5;

const clampUnit = (value) => Math.max(-1, Math.min(1, value));

const createPose = (scene) => {
  const current = { ...restingAim };
  let target = { ...restingAim };
  let frame = 0;
  let lastTime = 0;

  const paint = () => {
    scene.style.setProperty("--card-aim-x", current.x.toFixed(4));
    scene.style.setProperty("--card-aim-y", current.y.toFixed(4));
  };

  const step = (time) => {
    const elapsed = lastTime ? time - lastTime : 16;
    lastTime = time;
    const pull = 1 - Math.exp(-elapsed / settleTimeMs);
    current.x += (target.x - current.x) * pull;
    current.y += (target.y - current.y) * pull;
    paint();
    const settled =
      Math.abs(target.x - current.x) < settledGap &&
      Math.abs(target.y - current.y) < settledGap;
    frame = settled ? 0 : requestAnimationFrame(step);
    if (settled) lastTime = 0;
  };

  const aim = (point) => {
    target = { x: clampUnit(point.x), y: clampUnit(point.y) };
    if (!frame) frame = requestAnimationFrame(step);
  };

  const release = () => aim(restingAim);

  const dispose = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  paint();
  return { aim, release, dispose };
};

const aimToward = (scene, clientX, clientY) => {
  const box = scene.getBoundingClientRect();
  const radius = Math.max(box.width, box.height) / 2;
  const offsetX = (clientX - (box.left + box.width / 2)) / radius;
  const offsetY = (clientY - (box.top + box.height / 2)) / radius;
  const distance = Math.hypot(offsetX, offsetY);
  if (distance <= 1) return { x: offsetX, y: offsetY };
  const strength = Math.max(farStrength, Math.min(1, nearReach / distance));
  return {
    x: (offsetX / distance) * strength,
    y: (offsetY / distance) * strength,
  };
};

const followPage = ({ scene, pose }) => {
  const surface = document.documentElement;
  const onMove = (event) =>
    pose.aim(aimToward(scene, event.clientX, event.clientY));
  const onLeave = () => pose.release();
  surface.addEventListener("pointermove", onMove);
  surface.addEventListener("pointerleave", onLeave);
  return () => {
    surface.removeEventListener("pointermove", onMove);
    surface.removeEventListener("pointerleave", onLeave);
  };
};

const breathe = ({ scene, pose }) => {
  let frame = 0;

  const sway = (time) => {
    pose.aim({
      x: Math.sin((time / swayPeriodXMs) * 2 * Math.PI) * 0.75,
      y: Math.sin((time / swayPeriodYMs) * 2 * Math.PI + 1) * 0.6,
    });
    frame = requestAnimationFrame(sway);
  };

  const pause = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const resume = () => {
    if (!frame) frame = requestAnimationFrame(sway);
  };

  const onVisibility = ([entry]) =>
    entry?.isIntersecting ? resume() : pause();

  const watcher = new IntersectionObserver(onVisibility);
  watcher.observe(scene);

  return () => {
    watcher.disconnect();
    pause();
  };
};

const hasFinePointer = () =>
  matchMedia("(hover: hover) and (pointer: fine)").matches;

export const startCardMotion = (scene) => {
  const pose = createPose(scene);
  const drive = hasFinePointer() ? followPage : breathe;
  const stopDriver = drive({ scene, pose });
  return () => {
    stopDriver();
    pose.dispose();
  };
};
