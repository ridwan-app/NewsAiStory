export interface SceneChapter {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  start: number;
  end: number;
  durationLabel: string;
  voLine: string;
  techniqueTitle: string;
  techniqueTags: string[];
}

export interface SubtitleCue {
  start: number;
  end: number;
  text: string;
}

export interface StageLayersConfig {
  paperGrain: boolean;
  whiteCutoutBorder: boolean;
  brassPins: boolean;
  stopMotionCadence: boolean;
  subtitles: boolean;
  showWatermark?: boolean;
}

export const BASE_DURATION = 43.72;

export const DEFAULT_VO_URL =
  '/assets/aistudio/Generated_Audio_November_22__2026_-_11_28AM_130a6efe.wav';

export const DEFAULT_VO_NAME = 'VO_Ayam_Itu_Dinosaurus_Final.wav';

export const VO_SCRIPT_TITLE = 'Yang Ada di Piringmu Itu Dinosaurus?!';

export const VO_SCRIPT_TEXT = `Yang ada di piringmu itu dinosaurus?!

Yang ada di piringmu minggu ini... mungkin adalah seekor dinosaurus. Serius.

Enam puluh enam juta tahun lalu, asteroid menghantam bumi dan melenyapkan tiga perempat spesies, termasuk Tyrannosaurus.

Tapi, satu cabang dinosaurus kecil berbulu selamat! Fosil Archaeopteryx membuktikan ia punya gigi dan cakar, sekaligus sayap dan bulu.

Jadi burung bukan sekadar kerabat, burung adalah dinosaurus! Kini ada sebelas ribu spesiesnya, mengalahkan mamalia.

Jadi dinosaurus tak pernah punah. Mereka cuma berkokok tiap pagi, kukuruyuk! Yang ujung-ujungnya...`;

export const VO_SCRIPT_LOOP_TEXT = `...ada di piringmu minggu ini. Mungkin itu adalah seekor dinosaurus. Serius.

Enam puluh enam juta tahun lalu, asteroid menghantam bumi dan melenyapkan tiga perempat spesies, termasuk Tyrannosaurus.

Tapi, satu cabang dinosaurus kecil berbulu selamat! Fosil Archaeopteryx membuktikan ia punya gigi dan cakar, sekaligus sayap dan bulu.

Jadi burung bukan sekadar kerabat, burung adalah dinosaurus! Kini ada sebelas ribu spesiesnya, mengalahkan mamalia.

Jadi dinosaurus tak pernah punah. Mereka cuma berkokok tiap pagi, kukuruyuk! Yang ujung-ujungnya...`;

export const SCENES: SceneChapter[] = [
  {
    id: 'title',
    index: '00',
    title: 'Judul Tegas: Di Piringmu Dinosaurus?!',
    shortTitle: 'Judul Pembuka',
    start: 0,
    end: 3.15,
    durationLabel: '00:00 – 00:03',
    voLine: 'Yang ada di piringmu itu dinosaurus?',
    techniqueTitle: 'Thumb-Stopper Title Bumper & Drumstick Reveal',
    techniqueTags: ['Title Card', 'Spring Slam', 'Silhouette Tease'],
  },
  {
    id: 'hook',
    index: '01',
    title: 'Hook Meja Makan & "Serius."',
    shortTitle: 'Hook Piring',
    start: 3.15,
    end: 9.35,
    durationLabel: '00:03 – 00:09',
    voLine: 'Yang ada di piringmu minggu ini... mungkin adalah seekor dinosaurus. Serius.',
    techniqueTitle: 'Kitchen Table Diorama & "SERIUS" Punch-In',
    techniqueTags: ['Chicken Rig', 'Arrow Draw', 'Punch Zoom'],
  },
  {
    id: 'impact',
    index: '02',
    title: 'Asteroid & 3/4 Spesies Lenyap',
    shortTitle: 'Asteroid & Punah',
    start: 9.35,
    end: 17.6,
    durationLabel: '00:09 – 00:17',
    voLine: '66 juta tahun lalu, asteroid menghantam bumi dan melenyapkan 3/4 spesies, termasuk Tyrannosaurus.',
    techniqueTitle: 'Valley Zoom, Yucatan Impact & 3×4 Extinction Grid',
    techniqueTags: ['12.6s Impact', 'Shake Decay', 'Grid 3×4'],
  },
  {
    id: 'survivor',
    index: '03',
    title: 'Cabang Selamat & Fosil Archaeopteryx',
    shortTitle: 'Cabang & Fosil',
    start: 17.6,
    end: 27.85,
    durationLabel: '00:17 – 00:27',
    voLine: 'Tapi satu cabang dinosaurus kecil berbulu selamat! Fosil Archaeopteryx membuktikan ia punya gigi dan cakar, sekaligus sayap dan bulu.',
    techniqueTitle: 'Phylogenetic Scissor Snip & Synchronized Callouts',
    techniqueTags: ['Scissor Rig', 'Fossil Slab', 'Word-Synced Labels'],
  },
  {
    id: 'reveal',
    index: '04',
    title: 'Bayangan T-Rex & 11.000 Spesies',
    shortTitle: 'Bayangan T-Rex',
    start: 27.85,
    end: 36.6,
    durationLabel: '00:27 – 00:36',
    voLine: 'Jadi burung bukan sekadar kerabat, burung adalah dinosaurus! Kini ada 11.000 spesiesnya, mengalahkan mamalia.',
    techniqueTitle: 'Spotlight Shadow Morph & Species Jars Counter',
    techniqueTags: ['Shadow Morph', '26-Bird Wipe', '11.000 vs 6.800'],
  },
  {
    id: 'loop',
    index: '05',
    title: 'Kukuruyuk! & Seamless Loop',
    shortTitle: 'Kukuruyuk Loop',
    start: 36.6,
    end: 43.72,
    durationLabel: '00:36 – 00:43',
    voLine: 'Jadi dinosaurus tak pernah punah. Mereka cuma berkokok tiap pagi, kukuruyuk! Yang ujung-ujungnya...',
    techniqueTitle: 'Squash-Stretch Leap, Barn Roar & Plate Loop Reset',
    techniqueTags: ['41.1s Crow', 'Barn Shadow', 'Seamless Loop'],
  },
];

export const DEFAULT_SCENE_CUES = SCENES.map((s) => s.start);

export const SUBTITLES: SubtitleCue[] = [
  { start: 0.1, end: 3.05, text: 'Yang ada di piringmu itu dinosaurus?!' },
  { start: 3.2, end: 7.95, text: 'Yang ada di piringmu minggu ini... mungkin adalah seekor dinosaurus.' },
  { start: 8.05, end: 9.1, text: 'Serius.' },
  { start: 9.35, end: 11.25, text: '66 juta tahun lalu,' },
  { start: 11.25, end: 12.95, text: 'asteroid menghantam bumi' },
  { start: 12.95, end: 15.5, text: 'dan melenyapkan 3/4 spesies,' },
  { start: 15.5, end: 17.35, text: 'termasuk Tyrannosaurus.' },
  { start: 17.6, end: 21.6, text: 'Tapi, satu cabang dinosaurus kecil berbulu selamat!' },
  { start: 21.8, end: 23.6, text: 'Fosil Archaeopteryx membuktikan' },
  { start: 23.6, end: 25.5, text: 'ia punya gigi dan cakar,' },
  { start: 25.5, end: 27.55, text: 'sekaligus sayap dan bulu.' },
  { start: 27.85, end: 30.25, text: 'Jadi burung bukan sekadar kerabat,' },
  { start: 30.25, end: 32.55, text: 'burung adalah dinosaurus!' },
  { start: 32.7, end: 34.75, text: 'Kini ada 11.000 spesiesnya,' },
  { start: 34.75, end: 36.35, text: 'mengalahkan mamalia.' },
  { start: 36.6, end: 39.0, text: 'Jadi dinosaurus tak pernah punah.' },
  { start: 39.0, end: 40.95, text: 'Mereka cuma berkokok tiap pagi,' },
  { start: 40.95, end: 41.85, text: 'kukuruyuk!' },
  { start: 41.85, end: 43.72, text: 'Yang ujung-ujungnya...' },
];

export function mapRealTimeToBaseTimeline(
  realTime: number,
  totalRealDuration: number,
  cueStarts: number[],
  scenes: SceneChapter[] = SCENES,
  baseDuration: number = BASE_DURATION
): number {
  const safeTotal = Math.max(5, totalRealDuration);
  const clamped = Math.max(0, Math.min(safeTotal, realTime));
  const baseBounds = [...scenes.map((s) => s.start), baseDuration];
  const realBounds = [...cueStarts, safeTotal];

  for (let i = 0; i < scenes.length; i++) {
    const rStart = realBounds[i];
    const rEnd = realBounds[i + 1];
    if (rEnd <= rStart + 0.01 && i < scenes.length - 1) {
      continue;
    }
    const safeEnd = Math.max(rStart + 0.05, rEnd);
    if (clamped <= safeEnd || i === scenes.length - 1) {
      const localP = clamp01((clamped - rStart) / (safeEnd - rStart));
      return lerp(baseBounds[i], baseBounds[i + 1], localP);
    }
  }
  return baseDuration;
}

export function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function progressIn(t: number, start: number, end: number): number {
  if (end <= start) return t >= end ? 1 : 0;
  return clamp01((t - start) / (end - start));
}

export function lerp(a: number, b: number, p: number): number {
  return a + (b - a) * p;
}

export function easeOutCubic(x: number): number {
  const t = clamp01(x);
  return 1 - Math.pow(1 - t, 3);
}

export function easeInCubic(x: number): number {
  const t = clamp01(x);
  return t * t * t;
}

export function easeInOutCubic(x: number): number {
  const t = clamp01(x);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function easeOutBack(x: number): number {
  const t = clamp01(x);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

export function springPop(x: number, damping = 6.5, freq = 14): number {
  const t = clamp01(x);
  if (t === 0) return 0;
  if (t === 1) return 1;
  return 1 - Math.exp(-damping * t) * Math.cos(freq * t);
}

export function squashStretch(amount: number): { sx: number; sy: number } {
  const clamped = Math.max(-0.35, Math.min(0.35, amount));
  const sy = 1 + clamped;
  const sx = 1 / Math.sqrt(sy);
  return { sx, sy };
}

export function paperBoilFrame(t: number, enabled: boolean, fps = 8): number {
  if (!enabled) return 0;
  return Math.floor(t * fps);
}

export function formatTimecode(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
