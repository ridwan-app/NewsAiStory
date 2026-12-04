import { ScheduledSoundCue, SoundCueType } from '@/lib/soundFx';
import { EntityEmblemId } from '@/lib/emblems';
import { SceneChapter, SubtitleCue } from '@/lib/timeline';
import { EXTRA_GPAI_THEMES } from '@/lib/extraGpaiThemes';
import { NEWS_THEMES } from '@/lib/newsThemes';

export type BuiltInThemeId =
  | 'prabowo-ri-miskin-tapi-bahagia-naf-bali'
  | 'rektor-ugm-ijazah-jokowi-terungkap'
  | 'pilpres-2024-digugat-mk-ulang-tanpa-prabowo-gibran'
  | 'listyo-surat-perpisahan-pecatan-polisi'
  | 'gibran-pensiun-wapres-10-miliar-mk'
  | 'anies-usul-voting-terbuka-wapres-mpr'
  | 'mpr-anggaran-54-miliar-wapres'
  | 'amran-kalah-dukungan-mpr'
  | 'pigai-kawal-kasus-siswi-malang'
  | 'listyo-kerja-jokowi-dan-psi-menuai'
  | '8-presiden-indonesia-8-kepribadian'
  | 'pasha-ungu-usul-penjara-sekolah-anti-bullying'
  | 'bersih-bersih-polri-anak-buah-listyo-dipecat'
  | 'listyo-sigit-dipecat-tidak-hormat-ptdh'
  | 'prabowo-peluk-dasad-latif-doa-sombong'
  | 'bahlil-goda-cawapres-hut-golkar'
  | 'prabowo-pidato-dia-bunuh-saya-hut-golkar'
  | 'pengamat-4-pertimbangan-koalisi-sugiono'
  | 'amran-sesalkan-dikaitkan-haji-isam-apbn'
  | 'mekanisme-wapres-tanpa-pemilu-mpr'
  | 'demokrat-somasi-3-kanal-youtube-hoaks'
  | 'peta-dukungan-sugiono-amran-wapres'
  | 'andi-azwan-desak-buka-sadapan-listyo'
  | 'david-pajung-listyo-sigit-rel-hukum'
  | 'massa-kepung-rumah-pelaku-siswi-malang-inews'
  | 'listyo-sigit-mangkir-sidang-etik-metrotv'
  | 'prabowo-kelakar-kdm-saingan-hgn'
  | 'mpr-verifikasi-ijazah-amran'
  | 'amran-menteri-saja-bersyukur-inews'
  | 'prabowo-kado-hari-guru-gaji';

export type ThemeId = BuiltInThemeId | (string & {});

export type CustomPaletteId =
  | 'parchment'
  | 'emerald'
  | 'cordoba'
  | 'midnight'
  | 'terracotta'
  | 'crimson-news'
  | 'slate-news';

export type CustomBumperEmblem =
  | 'scale'
  | 'wing'
  | 'coin'
  | 'lens'
  | 'scroll'
  | 'mosque'
  | 'heart'
  | 'compass'
  | 'news_alert'
  | 'gavel';

export type DesignStyleId =
  | 'cinematic-dark'
  | 'kurzgesagt-vector'
  | 'manuscript-classic';

export interface DesignStyleOption {
  id: DesignStyleId;
  name: string;
  subtitle: string;
  swatchBg: string;
  swatchAccent: string;
}

export const DESIGN_STYLES: DesignStyleOption[] = [
  {
    id: 'cinematic-dark',
    name: 'Sinematik Gelap & Emas',
    subtitle: 'Gelap dramatis, sinar cahaya emas & vektor bercahaya',
    swatchBg: '#111820',
    swatchAccent: '#F2C344',
  },
  {
    id: 'kurzgesagt-vector',
    name: 'Vektor Modern Berlapis',
    subtitle: 'Warna cerah tegas, gradien halus & ilustrasi sains hidup',
    swatchBg: '#1D2B53',
    swatchAccent: '#38BDF8',
  },
  {
    id: 'manuscript-classic',
    name: 'Manuskrip Klasik & Hangat',
    subtitle: 'Nuansa kitab hangat, bingkai arabesque & cahaya lentera',
    swatchBg: '#D8C39C',
    swatchAccent: '#9A3412',
  },
];

export type CustomPropType =
  | 'mpr_54m_punchline_cta'
  | 'amran_mpr_sikap_board'
  | 'amran_mpr_poll_versus'
  | 'pigai_malang_steps_board'
  | 'pigai_malang_poll_versus'
  | 'listyo_psi_klaim_board'
  | 'listyo_psi_poll_versus'
  | 'presiden_8_timeline_board'
  | 'presiden_8_poll_versus'
  | 'pasha_penjara_sekolah_board'
  | 'pasha_penjara_sekolah_poll_versus'
  | 'suyudi_bersih_perwira_board'
  | 'suyudi_bersih_poll_versus'
  | 'listyo_ptdh_putusan_board'
  | 'listyo_ptdh_poll_versus'
  | 'dasad_doa_pejabat_board'
  | 'dasad_doa_poll_versus'
  | 'bahlil_goda_cawapres_board'
  | 'bahlil_cawapres_poll_versus'
  | 'prabowo_ancaman_fakta_board'
  | 'prabowo_ancaman_poll_versus'
  | 'sugiono_menang_factors_board'
  | 'sugiono_menang_poll_versus'
  | 'isam_klarifikasi_board'
  | 'isam_poll_versus'
  | 'mekanisme_pasal8_overlay'
  | 'mekanisme_alur_board'
  | 'mekanisme_poll_versus'
  | 'demokrat_somasi_channels'
  | 'demokrat_tuntutan_board'
  | 'demokrat_poll_versus'
  | 'wapres_blok_sugiono_logos'
  | 'wapres_peta_dukungan_board'
  | 'wapres_empat_partai_logos'
  | 'wapres_poll_versus'
  | 'andi_transparansi_board'
  | 'andi_poll_versus'
  | 'david_rel_hukum_board'
  | 'david_noise_warning'
  | 'david_poll_versus'
  | 'malang_case_timeline'
  | 'malang_ricuh_alert'
  | 'malang_poll_versus'
  | 'listyo_etik_timeline'
  | 'listyo_in_absentia_alert'
  | 'listyo_poll_versus'
  | 'kdm_applause_meter'
  | 'prabowo_saingan_quote'
  | 'kdm_poll_versus'
  | 'diklat_9_countries'
  | 'guru_allowance_stats'
  | 'guru_poll_versus'
  | 'ijazah_triple_timeline'
  | 'ijazah_diff_overlay'
  | 'ijazah_sah_stamp'
  | 'ijazah_poll_versus'
  | 'news_headline'
  | 'police_siren'
  | 'crime_map'
  | 'breaking_mic'
  | 'timeline_clock'
  | 'gavel_law'
  | 'chart_pulse'
  | 'anger_heart_fracture'
  | 'calm_silence_shield'
  | 'posture_step_calm'
  | 'wudhu_water_cool'
  | 'dust_stone_rain'
  | 'al_jazari_elephant'
  | 'gear_crankshaft'
  | 'tahajud_sanctuary'
  | 'one_word_abyss'
  | 'social_spotlight'
  | 'hands_sincerity'
  | 'hadith_library'
  | 'heart_balance'
  | 'mosque_skyline'
  | 'scale'
  | 'scholar'
  | 'scroll'
  | 'mosque'
  | 'heart'
  | 'coins'
  | 'compass'
  | 'lamp'
  | 'phone'
  | 'warning';

export interface KineticBeat {
  at: number;
  label: string;
  tone?: 'white' | 'gold' | 'red' | 'pill-red' | 'pill-gold' | 'muted';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  icon?: 'rupiah' | 'gavel' | 'alert' | 'vote';
  hideIcon?: boolean;
  sfx?: SoundCueType;
  choices?: [string, string];
  ctaStyle?: 'choices' | 'open';
}

export interface CustomSceneVisual {
  sceneIndex: number;
  headlineBadge: string;
  heroProp: CustomPropType;
  secondaryProp?: CustomPropType;
  overlayProp?: CustomPropType;
  entityBadges?: EntityEmblemId[];
  statLabel?: string;
  photoUrl?: string;
  secondaryPhotoUrl?: string;
  photoFit?: 'cover' | 'contain-wide' | 'portrait-focus' | 'duo-split';
  photoFocusX?: number;
  photoFocusY?: number;
  photoBoxW?: number;
  photoBoxH?: number;
  photoCaption?: string;
  photoCredit?: string;
  layoutMode?: 'photo-hero' | 'vector-hero';
  kineticBeats?: KineticBeat[];
  hideBottomSubtitle?: boolean;
  centerFocus?: boolean;
}

export interface CustomEpisodeVisualSpec {
  palette: CustomPaletteId;
  bumperEmblem: CustomBumperEmblem;
  newsMode?: boolean;
  sourceLabel?: string;
  sourceAttribution?: string;
  kineticMode?: boolean;
  scenes: CustomSceneVisual[];
}

export interface FbFeedPostKit {
  hookAboveFold: string;
  narrativeChronology: string;
  narrativeDebate: string;
  narrativeBullets: string;
  closingCta: string;
  hashtagsTopic: string[];
  hashtagsNational: string[];
  hashtagsBrand: string[];
}

export interface ThemePublishKit {
  ytTitleSuffix: string;
  ytDescription: string;
  ytTags: string;
  ytHashtags: string;
  fbReelsCaption: string;
  fbReelsHashtags: string;
  coverOverlayText: string;
  pinnedComment: string;
  fbFeedPost?: FbFeedPostKit;
}

export interface StoryTheme {
  id: ThemeId;
  category: string;
  name: string;
  summary: string;
  baseDuration: number;
  titleOptions: string[];
  defaultIncludeTitle: boolean;
  defaultVoUrl?: string;
  defaultVoName?: string;
  scriptLoop: string;
  scriptWithTitle: string;
  loopBridgeHint: string;
  voStylePrompt?: string;
  publishKit: ThemePublishKit;
  scenes: SceneChapter[];
  subtitles: SubtitleCue[];
  soundCues: ScheduledSoundCue[];
  isCustom?: boolean;
  createdAt?: string;
  customVisual?: CustomEpisodeVisualSpec;
}

export const STORY_THEMES: StoryTheme[] = [
  ...NEWS_THEMES,
  ...EXTRA_GPAI_THEMES,
];

export function getThemeById(
  id: ThemeId,
  extraThemes: StoryTheme[] = []
): StoryTheme {
  return (
    extraThemes.find((t) => t.id === id) ??
    STORY_THEMES.find((t) => t.id === id) ??
    STORY_THEMES[0]
  );
}

export function getFbFeedPostKit(
  theme: StoryTheme,
  selectedTitle?: string
): FbFeedPostKit {
  if (theme.publishKit.fbFeedPost) {
    return theme.publishKit.fbFeedPost;
  }

  const title = (selectedTitle || theme.titleOptions[0] || theme.name).trim();
  const storyScenes = theme.scenes.filter((s) => s.index !== '00');
  const cleanLines = storyScenes.map((s) =>
    s.voLine.replace(/^\.\.\.\s*/, '').replace(/\.\.\.$/, '').trim()
  );
  const rawTags = theme.publishKit.fbReelsHashtags
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.startsWith('#'));

  const brandTags = rawTags.filter((t) => t.toLowerCase().includes('newsaistory'));
  const nonBrand = rawTags.filter((t) => !t.toLowerCase().includes('newsaistory'));

  return {
    hookAboveFold: `${title}\nFakta lengkapnya memicu perdebatan tajam di publik.`,
    narrativeChronology: cleanLines.join('\n\n'),
    narrativeDebate: `${theme.summary}\n\n${cleanLines.slice(1, 4).join('\n\n')}`,
    narrativeBullets: cleanLines
      .slice(0, 4)
      .map((line, i) => `${i + 1}. ${line}`)
      .join('\n'),
    closingCta: theme.publishKit.pinnedComment,
    hashtagsTopic: nonBrand.slice(0, 3),
    hashtagsNational: nonBrand.slice(3, 6),
    hashtagsBrand: brandTags.length > 0 ? brandTags : ['#NewsAiStory'],
  };
}
