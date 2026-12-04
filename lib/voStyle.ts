import { StoryTheme } from '@/lib/themes';

function cleanInline(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

function extractKeyEntityPhrase(theme: StoryTheme): string {
  const combined = `${theme.name} ${theme.summary}`;
  const moneyMatch = combined.match(/Rp\s*[\d.,]+\s*(?:miliar|juta|triliun|ribu)?/i);
  const numberMatch = combined.match(/\b\d+\s*(?:kali|persen|tahun|orang|pasal|kamar)\b/i);
  if (moneyMatch && numberMatch) {
    return `${moneyMatch[0]} dan ${numberMatch[0]}`;
  }
  if (moneyMatch) {
    return `angka ${moneyMatch[0]}`;
  }
  if (numberMatch) {
    return `fakta ${numberMatch[0]}`;
  }

  const stat = cleanInline(
    theme.customVisual?.scenes
      ?.map((s) => s.statLabel || '')
      .find((s) => s.length >= 6 && s.length <= 42) ?? ''
  );
  if (stat) {
    return stat.toLowerCase();
  }
  return 'poin konflik utama dan fakta kuncinya';
}

function deriveDynamicStyleByCategory(theme: StoryTheme): string {
  const haystack = `${theme.category} ${theme.name} ${theme.summary}`.toLowerCase();
  const focusPhrase = extractKeyEntityPhrase(theme);

  if (/(mk|mahkamah konstitusi|sidang|gugatan|hakim|ijazah|diskualifikasi|pemilu|pilpres)/.test(haystack)) {
    return `Bacakan dengan suara narator berita hukum yang tegas, cepat, dan berwibawa seperti breaking news ruang sidang. Beri penekanan tajam pada ${focusPhrase}, turunkan sedikit tempo saat membacakan fakta persidangan agar terdengar kredibel, lalu naikkan intonasi penuh tanya di kalimat penutup untuk memancing perdebatan penonton.`;
  }

  if (/(polri|kapolri|mako brimob|ptdh|surat|perpisahan|wasiat|pecatan|polisi|korban|bullying)/.test(haystack)) {
    return `Bacakan dengan gaya jurnalis investigasi yang serius, berempati, namun tetap menusuk rasa penasaran. Jaga artikulasi tetap padat dan jelas saat menyoroti ${focusPhrase}, berikan sentuhan nada haru yang tertahan pada bagian pesan pribadi, lalu kembalikan ketegasan suara pada pertanyaan keadilan di akhir.`;
  }

  if (/(miliar|triliun|apbn|pajak|pensiun|anggaran|korupsi|dana|gaji|ekonomi|kemiskinan|miskin)/.test(haystack)) {
    return `Bacakan dengan intonasi presenter berita investigasi yang tajam, kritis, dan menyentil nalar publik. Tekankan secara tegas ${focusPhrase} dengan artikulasi yang jernih dan ritme cepat, hadirkan kontras nada saat membandingkan fakta di lapangan, dan akhiri dengan nada retoris yang memancing opini penonton.`;
  }

  if (/(mpr|dpr|wapres|presiden|prabowo|gibran|anies|partai|koalisi|voting|pidato)/.test(haystack)) {
    return `Bacakan dengan suara pembawa berita politik yang dinamis, berenergi tinggi, dan penuh daya tarik sejak kata pertama. Tekankan ${focusPhrase} dengan intonasi tegas agar kontras antar-sikap terasa hidup, jaga tempo tetap mengalir lincah untuk video vertikal, dan tutup dengan pertanyaan pilihan yang menggugah komentar.`;
  }

  if (theme.category.toLowerCase().includes('gpai') || theme.category.toLowerCase().includes('kisah')) {
    return `Bacakan dengan suara pencerita yang hangat, khidmat, namun tetap memikat dan dinamis untuk video pendek. Gunakan tempo tenang dengan jeda napas halus di momen perenungan agar makna ${focusPhrase} terasa menyentuh, lalu tutup dengan nada reflektif yang mengundang penonton merenung.`;
  }

  return `Bacakan dengan gaya narator berita video pendek yang jernih, bertenaga, dan dramatis sejak detik pertama. Jaga tempo tetap ritmis, beri penekanan khusus pada ${focusPhrase}, dan hadirkan sedikit jeda ketegangan sebelum kalimat tanya di akhir agar audiens terpancing berdiskusi.`;
}

export function buildVoStylePrompt(
  theme: StoryTheme,
  includeTitleBumper: boolean
): string {
  const coreStyle = theme.voStylePrompt?.trim()
    ? cleanInline(theme.voStylePrompt)
    : deriveDynamicStyleByCategory(theme);

  const deliveryCue = includeTitleBumper
    ? 'Bacakan kalimat judul pembuka dengan nada tegas seperti tajuk berita utama, beri jeda setengah detik, lalu lanjutkan ke alur inti dengan tempo hidup hingga tuntas.'
    : 'Mulai langsung dengan intonasi menyambung tanpa salam pembuka, jaga ritme mengalir, dan biarkan nada kata terakhir sedikit menggantung agar looping video terdengar mulus.';

  return `${coreStyle} ${deliveryCue}`;
}
