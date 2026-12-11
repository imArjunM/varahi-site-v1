/**
 * Synthesised temple bells (Web Audio API) — no audio files needed.
 *
 * A brass temple bell (ganta) is built from inharmonic partials that decay at
 * different rates, plus a short metallic "strike" transient. Each partial uses
 * two slightly detuned oscillators so the tone shimmers like a real bell.
 */

type StrikeOptions = { pitch: number; gain: number; decay: number; brightness?: number };

// Partial ratios and relative amplitudes measured from small brass bells.
const PARTIALS: Array<[ratio: number, amp: number]> = [
  [0.5, 0.32], // hum
  [1, 1], // prime
  [1.19, 0.55], // tierce
  [1.56, 0.42],
  [2.0, 0.5],
  [2.51, 0.26],
  [2.66, 0.2],
  [3.01, 0.14],
  [4.1, 0.08],
  [5.4, 0.04],
];

let context: AudioContext | null = null;
let master: GainNode | null = null;

function audio() {
  if (typeof window === "undefined") return null;
  if (!context) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    context = new Ctx();
    const compressor = context.createDynamicsCompressor();
    compressor.threshold.value = -14;
    compressor.ratio.value = 3;
    master = context.createGain();
    master.gain.value = 0.7;
    master.connect(compressor).connect(context.destination);
  }
  if (context.state === "suspended") void context.resume();
  return context;
}

function strike(ctx: AudioContext, at: number, { pitch, gain, decay, brightness = 1 }: StrikeOptions) {
  if (!master) return;
  const out = ctx.createGain();
  out.gain.value = gain;
  out.connect(master);

  for (const [ratio, amp] of PARTIALS) {
    const freq = pitch * ratio;
    if (freq > 16000) continue;
    // Higher partials die away faster; brightness lifts the upper partials.
    const partialDecay = decay / Math.pow(ratio, 0.75);
    const level = amp * (ratio > 2 ? brightness : 1) * 0.16;
    for (const detune of [-0.9, 0.9]) {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq + detune * ratio;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0, at);
      env.gain.linearRampToValueAtTime(level, at + 0.004);
      env.gain.exponentialRampToValueAtTime(0.0001, at + partialDecay);
      env.gain.linearRampToValueAtTime(0, at + partialDecay + 0.04);
      osc.connect(env).connect(out);
      osc.start(at);
      osc.stop(at + partialDecay + 0.05);
    }
  }

  // Clapper strike: a very short burst of filtered noise.
  const length = Math.floor(ctx.sampleRate * 0.03);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3;
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = pitch * 3.2;
  band.Q.value = 1.4;
  const noiseGain = ctx.createGain();
  noiseGain.gain.value = 0.35 * brightness;
  noise.connect(band).connect(noiseGain).connect(out);
  noise.start(at);
}

/** A temple bell rung by hand: three swings of the clapper. */
export function ringTempleBell() {
  const ctx = audio();
  if (!ctx) return;
  const now = ctx.currentTime + 0.02;
  strike(ctx, now, { pitch: 740, gain: 1, decay: 4.2, brightness: 1 });
  strike(ctx, now + 0.46, { pitch: 740, gain: 0.72, decay: 3.8, brightness: 0.85 });
  strike(ctx, now + 0.92, { pitch: 740, gain: 0.5, decay: 3.4, brightness: 0.7 });
}

/** A single soft bell, used when something is added to the cart. */
export function ringChime() {
  const ctx = audio();
  if (!ctx) return;
  strike(ctx, ctx.currentTime + 0.01, { pitch: 1180, gain: 0.95, decay: 1.8, brightness: 0.6 });
}

/** A brighter double bell for checkout / sending an enquiry. */
export function ringBlessing() {
  const ctx = audio();
  if (!ctx) return;
  const now = ctx.currentTime + 0.01;
  strike(ctx, now, { pitch: 990, gain: 0.6, decay: 2.6, brightness: 0.8 });
  strike(ctx, now + 0.28, { pitch: 1320, gain: 0.45, decay: 2.2, brightness: 0.7 });
}
