let _ctx: AudioContext | null = null;

function ctx(): AudioContext {
  if (!_ctx) _ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  return _ctx;
}

function tone(freq: number, dur: number, type: OscillatorType, vol: number, delay = 0) {
  try {
    const c = ctx();
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.connect(gain);
    gain.connect(c.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, c.currentTime + delay);
    gain.gain.setValueAtTime(0.001, c.currentTime + delay);
    gain.gain.linearRampToValueAtTime(vol, c.currentTime + delay + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + delay + dur);
    osc.start(c.currentTime + delay);
    osc.stop(c.currentTime + delay + dur + 0.05);
  } catch {}
}

export function playCorrect(vol = 0.5) {
  const v = vol * 0.22;
  tone(523.25, 0.1,  'triangle', v);
  tone(659.25, 0.1,  'triangle', v, 0.08);
  tone(783.99, 0.18, 'triangle', v, 0.16);
}

export function playWrong(vol = 0.5) {
  try {
    const c = ctx();
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.connect(gain);
    gain.connect(c.destination);
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, c.currentTime);
    osc.frequency.exponentialRampToValueAtTime(80, c.currentTime + 0.3);
    gain.gain.setValueAtTime(vol * 0.3, c.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.3);
    osc.start(c.currentTime);
    osc.stop(c.currentTime + 0.35);
  } catch {}
}

export function playLevelUp(vol = 0.5) {
  const notes = [392, 494, 587, 784, 988];
  notes.forEach((f, i) => tone(f, 0.22, 'sine', vol * 0.28, i * 0.11));
}

export function playArmorAdd(vol = 0.5) {
  try {
    const c = ctx();
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.connect(gain);
    gain.connect(c.destination);
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1400, c.currentTime);
    osc.frequency.exponentialRampToValueAtTime(280, c.currentTime + 0.55);
    gain.gain.setValueAtTime(vol * 0.38, c.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.55);
    osc.start(c.currentTime);
    osc.stop(c.currentTime + 0.6);
  } catch {}
}

export function playAchievement(vol = 0.5) {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((f, i) => tone(f, 0.25, 'sine', vol * 0.25, i * 0.09));
}
