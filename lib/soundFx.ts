// Procedural multi-layered Web Audio API foley & SFX engine
// Compatible with both live AudioContext playback and OfflineAudioContext MP4 export.

export type SoundCueType =
  | 'tick'
  | 'pop'
  | 'whoosh'
  | 'paper_flip'
  | 'coin_chime'
  | 'cash_kaching'
  | 'news_hit'
  | 'riser_whoosh'
  | 'alert_ping'
  | 'counter_tick'
  | 'kinetic_pop'
  | 'shimmer'
  | 'sparkle'
  | 'boom'
  | 'thunder'
  | 'snip'
  | 'stamp'
  | 'click'
  | 'blip'
  | 'crow';

export interface ScheduledSoundCue {
  id: string;
  time: number;
  type: SoundCueType;
}

export const SOUND_CUES: ScheduledSoundCue[] = [
  { id: 'v0-title', time: 0.12, type: 'news_hit' },
  { id: 'v1-table', time: 3.18, type: 'kinetic_pop' },
  { id: 'v1-serius', time: 8.12, type: 'stamp' },
  { id: 'v2-whoosh', time: 11.35, type: 'riser_whoosh' },
  { id: 'v2-boom', time: 12.6, type: 'boom' },
  { id: 'v2-thunder', time: 13.05, type: 'thunder' },
  { id: 'v2-drop', time: 14.4, type: 'paper_flip' },
  { id: 'v3-snip1', time: 18.8, type: 'snip' },
  { id: 'v3-snip2', time: 19.3, type: 'snip' },
  { id: 'v3-snip3', time: 19.8, type: 'snip' },
  { id: 'v3-fossil', time: 21.85, type: 'sparkle' },
  { id: 'v3-label1', time: 24.0, type: 'kinetic_pop' },
  { id: 'v3-label2', time: 25.9, type: 'kinetic_pop' },
  { id: 'v4-lamp', time: 27.9, type: 'click' },
  { id: 'v4-morph', time: 30.35, type: 'boom' },
  { id: 'v4-flock', time: 32.75, type: 'whoosh' },
  { id: 'v4-blip', time: 33.8, type: 'shimmer' },
  { id: 'v5-hop', time: 36.75, type: 'pop' },
  { id: 'v5-punah', time: 37.85, type: 'stamp' },
  { id: 'v5-crow', time: 41.05, type: 'crow' },
];

function createNoiseBuffer(ctx: BaseAudioContext, durationSec: number): AudioBuffer {
  const sampleRate = ctx.sampleRate || 44100;
  const length = Math.max(1, Math.floor(sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.997 * b0 + white * 0.029;
    b1 = 0.985 * b1 + white * 0.032;
    b2 = 0.95 * b2 + white * 0.048;
    data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.35) * 0.95));
  }
  return buffer;
}

export function scheduleSoundOnContext(
  ctx: BaseAudioContext,
  destination: AudioNode,
  type: SoundCueType,
  when: number,
  masterGain = 1.45
) {
  const now = Math.max(0, when);
  const gScale = Math.max(0.2, Math.min(2.2, masterGain));

  switch (type) {
    case 'cash_kaching': {
      // 1) Mechanical register drawer latch + crisp banknote snap
      const latch = ctx.createOscillator();
      const lGain = ctx.createGain();
      latch.type = 'triangle';
      latch.frequency.setValueAtTime(540, now);
      latch.frequency.exponentialRampToValueAtTime(160, now + 0.055);
      lGain.gain.setValueAtTime(0.32 * gScale, now);
      lGain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      latch.connect(lGain).connect(destination);
      latch.start(now);
      latch.stop(now + 0.07);

      // Crisp Rupiah banknote paper snap
      const paperSnap = ctx.createBufferSource();
      paperSnap.buffer = createNoiseBuffer(ctx, 0.09);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.setValueAtTime(1.8, now);
      bp.frequency.setValueAtTime(1900, now);
      bp.frequency.exponentialRampToValueAtTime(3800, now + 0.075);
      const pGain = ctx.createGain();
      pGain.gain.setValueAtTime(0.28 * gScale, now);
      pGain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
      paperSnap.connect(bp).connect(pGain).connect(destination);
      paperSnap.start(now);

      // 2) Dual shimmering metallic ka-ching register bell
      const hit1 = now + 0.045;
      const bell1 = [
        { freq: 2093.0, amp: 0.24, dur: 0.38 },
        { freq: 3135.96, amp: 0.16, dur: 0.32 },
        { freq: 4186.01, amp: 0.11, dur: 0.24 },
      ];
      bell1.forEach((p) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(p.freq, hit1);
        gain.gain.setValueAtTime(p.amp * gScale, hit1);
        gain.gain.exponentialRampToValueAtTime(0.0008, hit1 + p.dur);
        osc.connect(gain).connect(destination);
        osc.start(hit1);
        osc.stop(hit1 + p.dur + 0.02);
      });

      const hit2 = now + 0.135;
      const bell2 = [
        { freq: 2637.02, amp: 0.26, dur: 0.48 },
        { freq: 3951.07, amp: 0.17, dur: 0.38 },
        { freq: 5274.04, amp: 0.1, dur: 0.28 },
      ];
      bell2.forEach((p) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(p.freq, hit2);
        gain.gain.setValueAtTime(p.amp * gScale, hit2);
        gain.gain.exponentialRampToValueAtTime(0.0008, hit2 + p.dur);
        osc.connect(gain).connect(destination);
        osc.start(hit2);
        osc.stop(hit2 + p.dur + 0.02);
      });
      break;
    }

    case 'news_hit': {
      // Authoritative broadcast breaking-news hit: punchy sub + crisp snare transient + chord glint
      const sub = ctx.createOscillator();
      const sGain = ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(145, now);
      sub.frequency.exponentialRampToValueAtTime(36, now + 0.38);
      sGain.gain.setValueAtTime(0.48 * gScale, now);
      sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
      sub.connect(sGain).connect(destination);
      sub.start(now);
      sub.stop(now + 0.46);

      const impact = ctx.createBufferSource();
      impact.buffer = createNoiseBuffer(ctx, 0.14);
      const bp = ctx.createBiquadFilter();
      bp.type = 'lowpass';
      bp.frequency.setValueAtTime(2800, now);
      bp.frequency.exponentialRampToValueAtTime(380, now + 0.13);
      const iGain = ctx.createGain();
      iGain.gain.setValueAtTime(0.32 * gScale, now);
      iGain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      impact.connect(bp).connect(iGain).connect(destination);
      impact.start(now);

      // Broadcast fifth bell stab (D5 + A5)
      [587.33, 880.0].forEach((freq, idx) => {
        const stab = ctx.createOscillator();
        const stGain = ctx.createGain();
        stab.type = idx === 0 ? 'triangle' : 'sine';
        stab.frequency.setValueAtTime(freq, now);
        stGain.gain.setValueAtTime((idx === 0 ? 0.15 : 0.11) * gScale, now);
        stGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.36);
        stab.connect(stGain).connect(destination);
        stab.start(now);
        stab.stop(now + 0.38);
      });
      break;
    }

    case 'kinetic_pop': {
      // Ultra-crisp broadcast text pop: bright attack click + warm pitched bounce
      const body = ctx.createOscillator();
      const bGain = ctx.createGain();
      body.type = 'sine';
      body.frequency.setValueAtTime(210, now);
      body.frequency.exponentialRampToValueAtTime(790, now + 0.042);
      body.frequency.exponentialRampToValueAtTime(510, now + 0.11);
      bGain.gain.setValueAtTime(0.36 * gScale, now);
      bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      body.connect(bGain).connect(destination);
      body.start(now);
      body.stop(now + 0.13);

      const clickHi = ctx.createOscillator();
      const cGain = ctx.createGain();
      clickHi.type = 'triangle';
      clickHi.frequency.setValueAtTime(1950, now);
      clickHi.frequency.exponentialRampToValueAtTime(920, now + 0.032);
      cGain.gain.setValueAtTime(0.18 * gScale, now);
      cGain.gain.exponentialRampToValueAtTime(0.001, now + 0.038);
      clickHi.connect(cGain).connect(destination);
      clickHi.start(now);
      clickHi.stop(now + 0.045);
      break;
    }

    case 'riser_whoosh': {
      // Sweeping air riser + high harmonic breath
      const dur = 0.44;
      const noise = ctx.createBufferSource();
      noise.buffer = createNoiseBuffer(ctx, dur);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.setValueAtTime(1.4, now);
      bp.frequency.setValueAtTime(220, now);
      bp.frequency.exponentialRampToValueAtTime(2900, now + 0.24);
      bp.frequency.exponentialRampToValueAtTime(640, now + dur);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.34 * gScale, now + 0.18);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      noise.connect(bp).connect(gain).connect(destination);
      noise.start(now);

      const shimmerOsc = ctx.createOscillator();
      const shGain = ctx.createGain();
      shimmerOsc.type = 'sine';
      shimmerOsc.frequency.setValueAtTime(440, now);
      shimmerOsc.frequency.exponentialRampToValueAtTime(1180, now + 0.24);
      shGain.gain.setValueAtTime(0.001, now);
      shGain.gain.linearRampToValueAtTime(0.12 * gScale, now + 0.16);
      shGain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      shimmerOsc.connect(shGain).connect(destination);
      shimmerOsc.start(now);
      shimmerOsc.stop(now + 0.34);
      break;
    }

    case 'alert_ping': {
      // Investigative broadcast sonar double-ping for audit / CTA questions
      const notes = [
        { freq: 1318.51, offset: 0, dur: 0.26, amp: 0.22 },
        { freq: 1760.0, offset: 0.11, dur: 0.36, amp: 0.24 },
      ];
      notes.forEach((n) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.freq, now + n.offset);
        gain.gain.setValueAtTime(n.amp * gScale, now + n.offset);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + n.offset + n.dur);
        osc.connect(gain).connect(destination);
        osc.start(now + n.offset);
        osc.stop(now + n.offset + n.dur + 0.02);
      });
      break;
    }

    case 'counter_tick': {
      // Rapid 3-tick numeric tally ratchet (great for stats / member counts)
      [0, 0.055, 0.11].forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1180 + idx * 240, now + offset);
        osc.frequency.exponentialRampToValueAtTime(360, now + offset + 0.032);
        gain.gain.setValueAtTime(0.24 * gScale, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.038);
        osc.connect(gain).connect(destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.045);
      });
      break;
    }

    case 'tick': {
      // Crisp wooden & brass escapement tick
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1550, now);
      osc.frequency.exponentialRampToValueAtTime(380, now + 0.03);
      gain.gain.setValueAtTime(0.22 * gScale, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.04);
      osc.connect(gain).connect(destination);
      osc.start(now);
      osc.stop(now + 0.045);

      const noise = ctx.createBufferSource();
      noise.buffer = createNoiseBuffer(ctx, 0.03);
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(2400, now);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.14 * gScale, now);
      nGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.026);
      noise.connect(hp).connect(nGain).connect(destination);
      noise.start(now);
      break;
    }

    case 'pop': {
      // Tactile wooden/cardstock pop: pitched body + crisp snap
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.045);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.095);
      gain.gain.setValueAtTime(0.32 * gScale, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(gain).connect(destination);
      osc.start(now);
      osc.stop(now + 0.12);

      const overtone = ctx.createOscillator();
      const oGain = ctx.createGain();
      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(980, now);
      overtone.frequency.exponentialRampToValueAtTime(1420, now + 0.042);
      oGain.gain.setValueAtTime(0.14 * gScale, now);
      oGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.06);
      overtone.connect(oGain).connect(destination);
      overtone.start(now);
      overtone.stop(now + 0.065);
      break;
    }

    case 'click': {
      // Mechanical camera shutter / brass latch click (dual transient)
      [0, 0.028].forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(idx === 0 ? 1280 : 940, now + offset);
        osc.frequency.exponentialRampToValueAtTime(240, now + offset + 0.026);
        gain.gain.setValueAtTime((idx === 0 ? 0.24 : 0.16) * gScale, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + offset + 0.032);
        osc.connect(gain).connect(destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.036);
      });
      break;
    }

    case 'paper_flip': {
      // Tactile cardstock slide & page turn (dual shaped noise burst + subtle thump)
      [0, 0.06].forEach((offset, idx) => {
        const dur = idx === 0 ? 0.09 : 0.13;
        const noise = ctx.createBufferSource();
        noise.buffer = createNoiseBuffer(ctx, dur);

        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.Q.setValueAtTime(1.4, now + offset);
        bp.frequency.setValueAtTime(idx === 0 ? 1150 : 1750, now + offset);
        bp.frequency.exponentialRampToValueAtTime(idx === 0 ? 2600 : 880, now + offset + dur);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.001, now + offset);
        gain.gain.linearRampToValueAtTime((idx === 0 ? 0.26 : 0.22) * gScale, now + offset + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + dur);

        noise.connect(bp).connect(gain).connect(destination);
        noise.start(now + offset);
      });

      const thud = ctx.createOscillator();
      const tGain = ctx.createGain();
      thud.type = 'sine';
      thud.frequency.setValueAtTime(165, now + 0.055);
      thud.frequency.exponentialRampToValueAtTime(64, now + 0.15);
      tGain.gain.setValueAtTime(0.2 * gScale, now + 0.055);
      tGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      thud.connect(tGain).connect(destination);
      thud.start(now + 0.055);
      thud.stop(now + 0.17);
      break;
    }

    case 'snip': {
      // Metallic scissors blade shear
      const noise = ctx.createBufferSource();
      noise.buffer = createNoiseBuffer(ctx, 0.09);
      const hp = ctx.createBiquadFilter();
      hp.type = 'bandpass';
      hp.Q.setValueAtTime(2.6, now);
      hp.frequency.setValueAtTime(3600, now);
      hp.frequency.exponentialRampToValueAtTime(1400, now + 0.075);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.24 * gScale, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
      noise.connect(hp).connect(nGain).connect(destination);
      noise.start(now);

      const blade = ctx.createOscillator();
      const bGain = ctx.createGain();
      blade.type = 'triangle';
      blade.frequency.setValueAtTime(2400, now);
      blade.frequency.exponentialRampToValueAtTime(980, now + 0.055);
      bGain.gain.setValueAtTime(0.15 * gScale, now);
      bGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.07);
      blade.connect(bGain).connect(destination);
      blade.start(now);
      blade.stop(now + 0.08);
      break;
    }

    case 'stamp': {
      // Heavy wooden desk stamp + spring rebound
      const body = ctx.createOscillator();
      const bGain = ctx.createGain();
      body.type = 'sine';
      body.frequency.setValueAtTime(220, now);
      body.frequency.exponentialRampToValueAtTime(48, now + 0.14);
      bGain.gain.setValueAtTime(0.44 * gScale, now);
      bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      body.connect(bGain).connect(destination);
      body.start(now);
      body.stop(now + 0.17);

      const slap = ctx.createBufferSource();
      slap.buffer = createNoiseBuffer(ctx, 0.07);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1950, now);
      const sGain = ctx.createGain();
      sGain.gain.setValueAtTime(0.28 * gScale, now);
      sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      slap.connect(lp).connect(sGain).connect(destination);
      slap.start(now);
      break;
    }

    case 'whoosh': {
      // Smooth silk/air transition sweep + soft low air body
      const dur = 0.42;
      const noise = ctx.createBufferSource();
      noise.buffer = createNoiseBuffer(ctx, dur);

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.setValueAtTime(1.15, now);
      bp.frequency.setValueAtTime(220, now);
      bp.frequency.exponentialRampToValueAtTime(2100, now + 0.18);
      bp.frequency.exponentialRampToValueAtTime(440, now + dur);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.32 * gScale, now + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      noise.connect(bp).connect(gain).connect(destination);
      noise.start(now);

      const sub = ctx.createOscillator();
      const subGain = ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(175, now);
      sub.frequency.exponentialRampToValueAtTime(75, now + 0.28);
      subGain.gain.setValueAtTime(0.16 * gScale, now);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      sub.connect(subGain).connect(destination);
      sub.start(now);
      sub.stop(now + 0.32);
      break;
    }

    case 'coin_chime': {
      // Realistic metallic gold coin / brass clink (loud crisp partials)
      const partials = [
        { freq: 1568, amp: 0.22, dur: 0.38 },
        { freq: 2349, amp: 0.18, dur: 0.32 },
        { freq: 3520, amp: 0.12, dur: 0.24 },
        { freq: 4978, amp: 0.08, dur: 0.18 },
      ];
      partials.forEach((p) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(p.freq, now);
        gain.gain.setValueAtTime(p.amp * gScale, now);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + p.dur);
        osc.connect(gain).connect(destination);
        osc.start(now);
        osc.stop(now + p.dur + 0.02);
      });
      break;
    }

    case 'shimmer': {
      // Warm inspiring wisdom chord bloom (D-A-F#-E gentle pad chime)
      const notes = [587.33, 880.0, 1174.66, 1318.51];
      notes.forEach((freq, idx) => {
        const offset = idx * 0.045;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + offset);
        gain.gain.setValueAtTime(0.001, now + offset);
        gain.gain.linearRampToValueAtTime(0.13 * gScale, now + offset + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + offset + 0.65);
        osc.connect(gain).connect(destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.68);
      });
      break;
    }

    case 'sparkle': {
      // Bright ascending crystalline discovery glint
      const notes = [1046.5, 1318.5, 1568.0, 2093.0];
      notes.forEach((freq, idx) => {
        const offset = idx * 0.055;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + offset);
        gain.gain.setValueAtTime(0.16 * gScale, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + offset + 0.26);
        osc.connect(gain).connect(destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.28);
      });
      break;
    }

    case 'boom':
    case 'thunder': {
      // Cinematic sub-drop impact + warm low-passed texture tail
      const sub = ctx.createOscillator();
      const sGain = ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(type === 'boom' ? 132 : 102, now);
      sub.frequency.exponentialRampToValueAtTime(30, now + 0.58);
      sGain.gain.setValueAtTime(0.52 * gScale, now);
      sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
      sub.connect(sGain).connect(destination);
      sub.start(now);
      sub.stop(now + 0.68);

      const rumble = ctx.createBufferSource();
      rumble.buffer = createNoiseBuffer(ctx, type === 'thunder' ? 0.75 : 0.45);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(type === 'thunder' ? 560 : 360, now);
      lp.frequency.exponentialRampToValueAtTime(95, now + (type === 'thunder' ? 0.72 : 0.42));
      const rGain = ctx.createGain();
      rGain.gain.setValueAtTime((type === 'thunder' ? 0.32 : 0.24) * gScale, now);
      rGain.gain.exponentialRampToValueAtTime(0.001, now + (type === 'thunder' ? 0.74 : 0.44));
      rumble.connect(lp).connect(rGain).connect(destination);
      rumble.start(now);
      break;
    }

    case 'blip': {
      // Warm marimba-like melodic double pluck
      [0, 0.065].forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(idx === 0 ? 587.33 : 880, now + offset);
        gain.gain.setValueAtTime(0.22 * gScale, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + offset + 0.15);
        osc.connect(gain).connect(destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.16);
      });
      break;
    }

    case 'crow': {
      const notes = [
        { f1: 680, f2: 880, start: 0, dur: 0.18 },
        { f1: 880, f2: 760, start: 0.22, dur: 0.18 },
        { f1: 940, f2: 1120, start: 0.45, dur: 0.25 },
        { f1: 1050, f2: 520, start: 0.72, dur: 0.65 },
      ];
      notes.forEach((n) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(n.f1, now + n.start);
        osc.frequency.linearRampToValueAtTime(n.f2, now + n.start + n.dur);
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1200, now + n.start);
        gain.gain.setValueAtTime(0.18 * gScale, now + n.start);
        gain.gain.exponentialRampToValueAtTime(0.001, now + n.start + n.dur);
        osc.connect(filter).connect(gain).connect(destination);
        osc.start(now + n.start);
        osc.stop(now + n.start + n.dur + 0.02);
      });
      break;
    }
  }
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  public gainMultiplier = 1.45;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-9, this.ctx.currentTime);
        comp.knee.setValueAtTime(6, this.ctx.currentTime);
        comp.ratio.setValueAtTime(6, this.ctx.currentTime);
        comp.attack.setValueAtTime(0.002, this.ctx.currentTime);
        comp.release.setValueAtTime(0.12, this.ctx.currentTime);
        comp.connect(this.ctx.destination);
        this.compressor = comp;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock() {
    this.ensureContext();
  }

  public play(type: SoundCueType) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const dest = this.compressor ?? ctx.destination;
    scheduleSoundOnContext(ctx, dest, type, ctx.currentTime, this.gainMultiplier);
  }

  public playPreviewSequence() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const dest = this.compressor ?? ctx.destination;
    const base = ctx.currentTime + 0.02;
    scheduleSoundOnContext(ctx, dest, 'news_hit', base, this.gainMultiplier);
    scheduleSoundOnContext(ctx, dest, 'cash_kaching', base + 0.34, this.gainMultiplier);
    scheduleSoundOnContext(ctx, dest, 'kinetic_pop', base + 0.72, this.gainMultiplier);
    scheduleSoundOnContext(ctx, dest, 'alert_ping', base + 1.02, this.gainMultiplier);
  }
}

export const soundEngine = new SoundEngine();
