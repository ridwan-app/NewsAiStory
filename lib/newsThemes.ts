import type { StoryTheme } from '@/lib/themes';

export const NEWS_THEMES: StoryTheme[] = [
  {
    id: 'prabowo-ri-miskin-tapi-bahagia-naf-bali',
    category: 'Berita Terkini · Ekonomi & Sosial',
    name: 'RAKYAT KITA MISKIN TAPI BAHAGIA! Pidato Prabowo di New Asia Forum Bali',
    summary:
      'Dalam pidato New Asia Forum (NAF) 2026 di Nusa Dua, Bali (3 Des 2026), Presiden Prabowo Subianto menyebut Indonesia penuh paradoks: masih banyak warga miskin, tetapi menjadi salah satu bangsa paling bahagia di dunia.',
    baseDuration: 38.6,
    titleOptions: [
      'Pidato Prabowo di New Asia Forum Bali: Indonesia Penuh Paradoks!',
      'RAKYAT KITA MISKIN TAPI BAHAGIA?! Pidato Prabowo di Bali Sebut Paradoks RI',
      'Prabowo di Forum Bali: Banyak Warga Miskin Tapi Tetap Bisa Tersenyum!',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...miskin tapi paling bahagia di dunia?! Pidato Presiden Prabowo di Bali langsung memicu perbincangan setelah menyebut Indonesia sebagai negara penuh paradoks!

Di hadapan peserta forum, Prabowo mengakui secara terbuka bahwa hingga kini masih banyak warga hidup sulit dan berada di bawah garis kemiskinan.

Namun menurutnya, berbagai indikator menempatkan Indonesia sebagai bangsa paling bahagia tepat di bawah Bhutan karena kekuatan spiritual dan rasa syukur.

Prabowo mengaku bangga melihat rakyat tetap sanggup tersenyum, tertawa, dan mensyukuri hidupnya meski dihadapkan pada fasilitas yang serba terbatas.

Menurutmu masyarakat kita memang bahagia karena syukur atau sekadar terpaksa bertahan dalam keadaan yang—`,
    scriptWithTitle: `Miskin Tapi Paling Bahagia?! Pidato Prabowo di Bali Sebut Paradoks Rakyat RI

Miskin tapi paling bahagia di dunia?! Pidato Presiden Prabowo di Bali langsung memicu perbincangan setelah menyebut Indonesia sebagai negara penuh paradoks!

Di hadapan peserta forum, Prabowo mengakui secara terbuka bahwa hingga kini masih banyak warga hidup sulit dan berada di bawah garis kemiskinan.

Namun menurutnya, berbagai indikator menempatkan Indonesia sebagai bangsa paling bahagia tepat di bawah Bhutan karena kekuatan spiritual dan rasa syukur.

Prabowo mengaku bangga melihat rakyat tetap sanggup tersenyum, tertawa, dan mensyukuri hidupnya meski dihadapkan pada fasilitas yang serba terbatas.

Menurutmu masyarakat kita memang bahagia karena syukur atau sekadar terpaksa bertahan? Tulis pilihanmu di komentar!`,
    loopBridgeHint:
      'Penutup "...dalam keadaan yang—" menyambung mulus ke pembuka "...miskin tapi paling bahagia di dunia?!" bersama foto Prabowo berpidato.',
    voStylePrompt:
      'Bacakan dengan suara narator berita pendek yang berwibawa, berenergi tinggi, dan penuh rasa heran di kalimat pembuka. Turunkan nada menjadi lebih serius saat menyebut realitas warga di bawah garis kemiskinan, lalu ubah menjadi sedikit hangat sekaligus retoris saat membandingkan dengan Bhutan dan senyum rakyat, sebelum menajam pada pertanyaan syukur atau terpaksa bertahan di akhir.',
    publishKit: {
      ytTitleSuffix: '#Shorts #PrabowoSubianto #NewAsiaForum #Bali #RakyatIndonesia',
      ytDescription: `Presiden RI Prabowo Subianto menyoroti sebuah paradoks unik di Indonesia saat berpidato dalam ajang New Asia Forum (NAF) 2026 di The Mulia, Nusa Dua, Bali, Kamis (3/12/2026).

Poin utama pidato Presiden Prabowo di Bali:
1. Akui Realitas Kemiskinan: Prabowo secara terbuka mengakui masih banyak masyarakat Indonesia yang hidup sulit dan berada di bawah garis kemiskinan dengan keterbatasan fasilitas.
2. Salah Satu Bangsa Paling Bahagia: Meski demikian, ia menyebut Indonesia termasuk salah satu negara dengan rakyat paling bahagia di dunia—membandingkannya di bawah Bhutan karena nilai spiritual dan rasa syukur.
3. Ketangguhan Mental Rakyat: Prabowo menyatakan bangga melihat masyarakat Indonesia tetap mampu tersenyum dan tertawa di tengah tantangan ekonomi.

Menurutmu tingginya indeks kebahagiaan ini memang karena kuatnya rasa syukur atau warga sekadar terpaksa pasrah menghadapi kondisi ekonomi? Tulis A atau B di komentar!`,
      ytTags:
        'prabowo subianto, prabowo miskin bahagia, new asia forum 2026, nusa dua bali, paradoks indonesia, bhutan kebahagiaan, berita terkini, shorts berita',
      ytHashtags:
        '#Shorts #PrabowoSubianto #IndonesiaBahagia #NewAsiaForum #NewsAiStory',
      fbReelsCaption: `MISKIN TAPI PALING BAHAGIA DI DUNIA?! 🇮🇩💬

Berpidato di New Asia Forum 2026, Nusa Dua, Bali (3 Des 2026), Presiden Prabowo Subianto menyebut Indonesia penuh paradoks:
• Mengakui masih banyak warga hidup sulit & di bawah garis kemiskinan
• Namun masuk jajaran bangsa paling bahagia di dunia (di bawah Bhutan)
• Bangga melihat rakyat tetap tersenyum & bersyukur dalam keterbatasan

Kalau menurutmu jujur:
A. Memang Kuat Rasa Syukur
B. Terpaksa Bertahan Karena Sulit!

Tulis pilihanmu di bawah! 👇`,
      fbReelsHashtags:
        '#PrabowoSubianto #NewAsiaForum #BeritaTerkini #EkonomiRakyat #Indonesia #NewsAiStory',
      coverOverlayText: 'RAKYAT KITA MISKIN TAPI BAHAGIA',
      pinnedComment:
        'Dalam pidato di New Asia Forum Bali (3 Des 2026), Presiden Prabowo mengakui banyak warga RI masih miskin tetapi menilai Indonesia salah satu bangsa paling bahagia di dunia setelah Bhutan. Menurutmu jujur: A (Memang Kuat Rasa Syukur) atau B (Terpaksa Bertahan Karena Sulit)? 👇',
      fbFeedPost: {
        hookAboveFold:
          'Pidato Presiden Prabowo Subianto di New Asia Forum Bali memicu diskusi ramai: ia mengakui masih banyak rakyat miskin, tapi menilai Indonesia salah satu bangsa paling bahagia di dunia!',
        narrativeChronology: `Presiden RI Prabowo Subianto menyampaikan pidato di forum internasional New Asia Forum (NAF) 2026 di The Mulia, Nusa Dua, Bali, pada Kamis (3/12/2026). Dalam forum tersebut, ia menggambarkan Indonesia sebagai negara yang penuh paradoks.

Di satu sisi, Prabowo secara terbuka menyatakan bahwa pemerintah dan bangsa Indonesia harus jujur mengakui masih banyaknya warga yang hidup sulit dan berada di bawah garis kemiskinan dengan sarana kehidupan serba terbatas.`,
        narrativeDebate: `Namun di sisi lain, Prabowo menyoroti berbagai indikator kebahagiaan yang menempatkan masyarakat Indonesia sebagai salah satu yang paling bahagia di dunia—bahkan membandingkannya dengan Bhutan yang terkenal akan kedamaian alamnya.

Menurutnya, ketangguhan emosional, keyakinan spiritual, dan rasa syukur membuat masyarakat tetap sanggup tersenyum serta tertawa di tengah himpitan ekonomi. Pernyataan ini pun memancing ragam reaksi warganet: sebagian sepakat dengan karakter syukur bangsa Indonesia, sementara lainnya menilai senyum warga lebih mencerminkan ketegaran menghadapi biaya hidup yang berat.`,
        narrativeBullets: `4 Poin Pidato Prabowo di New Asia Forum Bali (3 Des 2026):
1. Indonesia Penuh Paradoks: Kontras antara angka kemiskinan dan tingkat kebahagiaan.
2. Akui Masih Banyak Warga Miskin: Presiden akui realitas ekonomi warga di bawah garis kemiskinan.
3. Dibandingkan dengan Bhutan: RI dinilai salah satu bangsa paling bahagia di dunia.
4. Faktor Spiritual & Syukur: Rakyat tetap mampu tersenyum meski fasilitas hidup terbatas.`,
        closingCta:
          'Melihat pernyataan Presiden Prabowo tersebut, kamu condong ke A (Memang Kuat Rasa Syukur) atau B (Terpaksa Bertahan Karena Ekonomi Sulit)? Tulis komentarmu di bawah!',
        hashtagsTopic: ['#PrabowoSubianto', '#NewAsiaForum', '#ParadoksIndonesia', '#EkonomiRakyat'],
        hashtagsNational: ['#BeritaNasional', '#NusaDuaBali', '#BeritaTerkini'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Pidato Prabowo Soal Paradoks Rakyat RI',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Alert Emblem',
        techniqueTags: ['News AiStory', 'Ekonomi & Sosial'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Pidato Prabowo di Forum Bali Soal Paradoks RI',
        shortTitle: 'Pidato Prabowo di New Asia Forum Bali',
        start: 2.8,
        end: 9.8,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...miskin tapi paling bahagia di dunia?! Pidato Presiden Prabowo di Bali langsung memicu perbincangan setelah menyebut Indonesia sebagai negara penuh paradoks!',
        techniqueTitle: 'Potret Podium Prabowo + Seamless Loop Hook',
        techniqueTags: ['NAF 2026 Bali', 'Paradoks RI'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Pengakuan Terbuka Soal Realitas Kemiskinan',
        shortTitle: 'Pengakuan Terbuka di Hadapan Forum',
        start: 9.8,
        end: 17.4,
        durationLabel: '00:09 – 00:17',
        voLine:
          'Di hadapan peserta forum, Prabowo mengakui secara terbuka bahwa hingga kini masih banyak warga hidup sulit dan berada di bawah garis kemiskinan.',
        techniqueTitle: 'Data Ekonomi & Neraca Kesejahteraan Rakyat',
        techniqueTags: ['Garis Kemiskinan', 'Realitas Sosial'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Perbandingan dengan Bhutan & Kekuatan Spiritual',
        shortTitle: 'Indikator Kebahagiaan Warga Dunia',
        start: 17.4,
        end: 25.0,
        durationLabel: '00:17 – 00:25',
        voLine:
          'Namun menurutnya, berbagai indikator menempatkan Indonesia sebagai bangsa paling bahagia tepat di bawah Bhutan karena kekuatan spiritual dan rasa syukur.',
        techniqueTitle: 'Panorama Bhutan + Perbandingan Indeks Global',
        techniqueTags: ['Bawah Bhutan', 'Rasa Syukur'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Kebanggaan atas Ketegaran & Senyum Rakyat',
        shortTitle: 'Pujian Presiden atas Daya Tahan Rakyat',
        start: 25.0,
        end: 32.0,
        durationLabel: '00:25 – 00:32',
        voLine:
          'Prabowo mengaku bangga melihat rakyat tetap sanggup tersenyum, tertawa, dan mensyukuri hidupnya meski dihadapkan pada fasilitas yang serba terbatas.',
        techniqueTitle: 'Potret Aktivitas Warga + Nilai Ketegaran Harian',
        techniqueTags: ['Daya Tahan', 'Tetap Tersenyum'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Debat Publik: Kuat Syukur atau Terpaksa Bertahan?',
        shortTitle: 'Pro Kontra Publik Soal Pernyataan Ini',
        start: 32.0,
        end: 38.6,
        durationLabel: '00:32 – 00:38',
        voLine:
          'Menurutmu masyarakat kita memang bahagia karena syukur atau sekadar terpaksa bertahan dalam keadaan yang—',
        techniqueTitle: 'Boxed A/B Choice CTA + Seamless Loop',
        techniqueTags: ['Pilihan A / B', 'Suara Publik'],
      },
    ],
    subtitles: [
      { start: 0.1, end: 2.7, text: 'Miskin Tapi Paling Bahagia?! Pidato Prabowo di Bali' },
      { start: 2.8, end: 6.2, text: '...miskin tapi paling bahagia di dunia?!' },
      { start: 6.2, end: 9.7, text: 'Pidato Prabowo di Bali sebut Indonesia penuh paradoks!' },
      { start: 9.85, end: 13.6, text: 'Ia mengakui secara terbuka masih banyak warga hidup sulit' },
      { start: 13.6, end: 17.3, text: 'dan berada di bawah garis kemiskinan saat ini.' },
      { start: 17.45, end: 21.2, text: 'Namun Indonesia disebut salah satu bangsa terbahagia' },
      { start: 21.2, end: 24.9, text: 'tepat di bawah Bhutan karena nilai spiritual dan syukur.' },
      { start: 25.05, end: 28.5, text: 'Prabowo bangga melihat warga tetap tersenyum dan tertawa' },
      { start: 28.5, end: 31.9, text: 'meski menjalani kehidupan dengan fasilitas serba terbatas.' },
      { start: 32.05, end: 35.3, text: 'Warga bahagia karena kuatnya rasa syukur' },
      { start: 35.3, end: 38.6, text: 'atau sekadar terpaksa bertahan dalam keadaan yang—' },
    ],
    soundCues: [
      { id: 'prbnaf-sfx-0', time: 0.1, type: 'news_hit' },
      { id: 'prbnaf-sfx-1a', time: 2.86, type: 'news_hit' },
      { id: 'prbnaf-sfx-1b', time: 5.4, type: 'kinetic_pop' },
      { id: 'prbnaf-sfx-1c', time: 7.8, type: 'alert_ping' },
      { id: 'prbnaf-sfx-2a', time: 9.86, type: 'kinetic_pop' },
      { id: 'prbnaf-sfx-2b', time: 12.7, type: 'cash_kaching' },
      { id: 'prbnaf-sfx-2c', time: 15.3, type: 'boom' },
      { id: 'prbnaf-sfx-3a', time: 17.46, type: 'alert_ping' },
      { id: 'prbnaf-sfx-3b', time: 20.3, type: 'kinetic_pop' },
      { id: 'prbnaf-sfx-3c', time: 23.0, type: 'boom' },
      { id: 'prbnaf-sfx-4a', time: 25.06, type: 'kinetic_pop' },
      { id: 'prbnaf-sfx-4b', time: 27.8, type: 'alert_ping' },
      { id: 'prbnaf-sfx-4c', time: 30.2, type: 'stamp' },
      { id: 'prbnaf-sfx-5a', time: 32.06, type: 'alert_ping' },
      { id: 'prbnaf-sfx-5b', time: 34.1, type: 'kinetic_pop' },
      { id: 'prbnaf-sfx-5c', time: 36.8, type: 'news_hit' },
    ],
    customVisual: {
      palette: 'crimson-news',
      bumperEmblem: 'news_alert',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      sourceAttribution: 'Sumber: detikcom (3 Des 2026)',
      kineticMode: true,
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'RAKYAT KITA MISKIN\nTAPI BAHAGIA',
          heroProp: 'breaking_mic',
          statLabel: 'PIDATO PRABOWO DI NEW ASIA FORUM BALI · 3 DES 2026',
          photoUrl: '/assets/news/news_prabowo_pidato_naf.jpg',
          photoFit: 'portrait-focus',
          photoFocusX: 0.49,
          photoFocusY: 375,
          photoBoxW: 1920,
          photoBoxH: 1280,
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          kineticBeats: [
            { at: 0.0, label: 'NUSA DUA · KAMIS 3 DESEMBER 2026', tone: 'gold', size: 'xl', hideIcon: true, sfx: 'news_hit' },
            { at: 0.36, label: 'SEBUT INDONESIA PENUH PARADOKS', tone: 'white', size: 'lg', hideIcon: true, sfx: 'kinetic_pop' },
            { at: 0.72, label: 'PERNYATAANNYA BIKIN RAMAI PUBLIK!', tone: 'red', size: 'xl', hideIcon: true, sfx: 'alert_ping' },
          ],
        },
        {
          sceneIndex: 2,
          headlineBadge: 'AKUI BANYAK WARGA SULIT',
          heroProp: 'coins',
          statLabel: 'PENGAKUAN TERBUKA DI HADAPAN FORUM',
          photoUrl: '/assets/news/news_isam_apbn_audit.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          centerFocus: true,
          kineticBeats: [
            { at: 0.0, label: 'KENYATAAN EKONOMI MASIH BERAT', tone: 'white', size: 'lg', sfx: 'kinetic_pop' },
            { at: 0.38, label: 'MASIH ADA DI BAWAH GARIS MISKIN', tone: 'gold', size: 'xl', icon: 'rupiah', sfx: 'cash_kaching' },
            { at: 0.72, label: 'SARANA HIDUP BELUM MERATA', tone: 'red', size: 'lg', sfx: 'boom' },
          ],
        },
        {
          sceneIndex: 3,
          headlineBadge: 'DIBANDINGKAN DENGAN BHUTAN',
          heroProp: 'compass',
          statLabel: 'INDIKATOR KEBAHAGIAAN WARGA DUNIA',
          photoUrl: '/assets/news/news_bhutan_happy.jpg',
          photoFit: 'contain-wide',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          centerFocus: true,
          kineticBeats: [
            { at: 0.0, label: 'MASUK JAJARAN BANGSA TERBAHAGIA', tone: 'gold', size: 'xl', sfx: 'alert_ping' },
            { at: 0.38, label: 'NILAI SPIRITUAL JADI PENOPANG', tone: 'white', size: 'lg', sfx: 'kinetic_pop' },
            { at: 0.74, label: 'MENTAL TANGGUH HADAPI TANTANGAN', tone: 'red', size: 'lg', sfx: 'boom' },
          ],
        },
        {
          sceneIndex: 4,
          headlineBadge: 'TETAP TERSENYUM WALAU TERBATAS',
          heroProp: 'heart',
          statLabel: 'PUJIAN PRESIDEN ATAS DAYA TAHAN RAKYAT',
          photoUrl: '/assets/aistudio/935c28b0-b61d-4e0e-a9a7-e06fb0709da3-750x375_593f0300.jpeg',
          photoFit: 'portrait-focus',
          photoFocusX: 0.52,
          photoFocusY: 440,
          photoBoxW: 1360,
          photoBoxH: 680,
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          kineticBeats: [
            { at: 0.0, label: 'BANGGA DENGAN KETANGGUHAN WARGA', tone: 'gold', size: 'xl', sfx: 'kinetic_pop' },
            { at: 0.4, label: 'SANGGUP TERTAWA SAAT HIDUP SULIT', tone: 'white', size: 'lg', sfx: 'alert_ping' },
            { at: 0.74, label: 'BERSYUKUR DENGAN APA YANG ADA', tone: 'red', size: 'lg', sfx: 'stamp' },
          ],
        },
        {
          sceneIndex: 5,
          headlineBadge: 'SYUKUR ATAU TERPAKSA?!',
          heroProp: 'gavel_law',
          statLabel: 'PRO KONTRA PUBLIK SOAL PERNYATAAN INI',
          photoUrl: '/assets/news/news_presiden_closing_istana.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          centerFocus: true,
          kineticBeats: [
            { at: 0.0, label: 'BENARKAH WARGA KITA BAHAGIA?', tone: 'gold', size: 'xl', sfx: 'alert_ping' },
            {
              at: 0.32,
              label: 'MENURUTMU BAGAIMANA?',
              tone: 'white',
              size: 'lg',
              choices: ['MEMANG KUAT RASA SYUKUR', 'TERPAKSA BERTAHAN KARENA SULIT!'],
              sfx: 'kinetic_pop',
            },
            {
              at: 0.74,
              label: 'TULIS A ATAU B DI KOMENTAR 👇',
              tone: 'pill-gold',
              size: 'lg',
              ctaStyle: 'open',
              sfx: 'news_hit',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'rektor-ugm-ijazah-jokowi-terungkap',
    category: 'Berita Terkini · Hukum & Pendidikan',
    name: 'AKHIRNYA TERUNGKAP! Sudah 4 Kali Klarifikasi, Rektor UGM Akui Tak Pernah Lihat Ijazah Asli Jokowi',
    summary:
      'Dalam sidang PN Jakarta Timur (2 Des 2026), Rektor UGM Prof. Ova Emilia mengakui tidak pernah melihat ataupun memegang ijazah asli Joko Widodo karena kampus hanya menyimpan salinan arsip wisuda 1985.',
    baseDuration: 38.6,
    titleOptions: [
      'AKHIRNYA TERUNGKAP! Sudah 4 Kali Klarifikasi, Rektor UGM Akui Tak Pernah Lihat Ijazah Asli Jokowi',
      'AKHIRNYA TERUNGKAP: Rektor UGM Mengaku Hanya Pegang Salinan Ijazah Jokowi!',
      'Sudah 4 Kali Klarifikasi! Ini Pengakuan Rektor UGM di Sidang PN Jaktim',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...akhirnya terungkap di pengadilan?! Sudah empat kali klarifikasi, Rektor UGM Ova Emilia mengakui tak pernah melihat ijazah asli Jokowi!

Hadir sebagai saksi di Pengadilan Negeri Jakarta Timur dua Desember, ia menjelaskan kampus hanya mencetak satu lembar ijazah asli saat wisuda.

Karena langsung diserahkan kepada lulusan tahun delapan puluh lima, pihak universitas mengaku tak pernah memegang fisiknya dan cuma menyimpan salinan arsip.

Meski kuasa hukum terdakwa menyoroti perbedaan letak huruf memakai kaca pembesar, UGM tetap memastikan seluruh catatan akademik Jokowi sah.

Menurutmu pengakuan itu membuktikan arsip kampus sudah cukup atau ijazah asli tetap wajib diperlihatkan demi—fakta yang...`,
    scriptWithTitle: `Akhirnya Terungkap! Sudah 4 Kali Klarifikasi, Rektor UGM Akui Tak Pernah Lihat Ijazah Asli Jokowi

Akhirnya terungkap di pengadilan?! Sudah empat kali klarifikasi, Rektor UGM Ova Emilia mengakui tak pernah melihat ijazah asli Jokowi!

Hadir sebagai saksi di Pengadilan Negeri Jakarta Timur dua Desember, ia menjelaskan kampus hanya mencetak satu lembar ijazah asli saat wisuda.

Karena langsung diserahkan kepada lulusan tahun delapan puluh lima, pihak universitas mengaku tak pernah memegang fisiknya dan cuma menyimpan salinan arsip.

Meski kuasa hukum terdakwa menyoroti perbedaan letak huruf memakai kaca pembesar, UGM tetap memastikan seluruh catatan akademik Jokowi sah.

Menurutmu pengakuan itu membuktikan arsip kampus sudah cukup atau ijazah asli tetap wajib diperlihatkan? Tulis pilihanmu di komentar!`,
    loopBridgeHint:
      'Penutup "...diperlihatkan demi fakta yang..." menyambung mulus ke pembuka "...akhirnya terungkap di pengadilan?!" bersama potret murung Rektor UGM dan Jokowi.',
    voStylePrompt:
      'Bacakan dengan gaya jurnalis investigasi ruang sidang yang tajam, serius, dan penuh bobot fakta. Beri penekanan kuat pada frasa empat kali klarifikasi serta satu lembar ijazah tahun delapan puluh lima, hadirkan ketegangan halus saat menyinggung pemeriksaan kaca pembesar di persidangan, lalu tutup dengan intonasi kritis yang memancing penonton menimbang antara arsip atau bukti fisik.',
    publishKit: {
      ytTitleSuffix: '#Shorts #RektorUGM #IjazahJokowi #OvaEmilia #PNJakartaTimur',
      ytDescription: `Rektor Universitas Gadjah Mada (UGM) Prof. Dr. Ova Emilia hadir sebagai saksi dalam sidang lanjutan di Pengadilan Negeri Jakarta Timur pada Rabu (2/12/2026) terkait polemik ijazah Presiden ke-7 RI Joko Widodo (Jokowi).

Fakta persidangan yang terungkap:
1. Pengakuan di Bawah Sumpah: Sudah empat kali memberikan klarifikasi, Ova Emilia mengakui tidak pernah melihat langsung maupun menyimpan ijazah asli Jokowi karena ijazah asli hanya dicetak satu lembar saat wisuda 19 November 1985.
2. Kampus Simpan Salinan: UGM menegaskan hanya memegang arsip salinan dan dokumen registrasi akademik mulai dari perkuliahan, KKN, hingga ujian skripsi 23 Oktober 1985.
3. Sorotan Kaca Pembesar: Kuasa hukum terdakwa sempat meminta pembandingan dokumen menggunakan kaca pembesar terkait perbedaan posisi huruf dan stempel, namun UGM tetap menyatakan kelulusan Jokowi sah secara administratif.

Menurutmu pengakuan ini sudah membuktikan keabsahan arsip kampus atau dokumen asli tetap wajib ditunjukkan langsung ke publik? Tulis A atau B di komentar!`,
      ytTags:
        'rektor ugm, ova emilia, ijazah jokowi, sudah 4 kali klarifikasi, pn jakarta timur, sidang ijazah, ugm yogyakarta, berita terkini, shorts berita',
      ytHashtags:
        '#Shorts #RektorUGM #IjazahJokowi #UGM #NewsAiStory',
      fbReelsCaption: `AKHIRNYA TERUNGKAP DI PERSIDANGAN?! ⚖️🎓

Sudah 4 kali memberi klarifikasi, Rektor UGM Prof. Ova Emilia mengakui di PN Jakarta Timur (2 Des 2026) bahwa pihak kampus tak pernah melihat maupun memegang ijazah asli Jokowi karena cuma dicetak satu lembar saat wisuda 1985—kampus hanya menyimpan salinannya.

Sementara itu, pihak terdakwa menyoroti perbedaan letak huruf lewat kaca pembesar, namun UGM menegaskan catatan akademiknya sah.

Menurutmu bagaimana?
A. Arsip Kampus Sudah Sah
B. Wajib Tunjukkan Ijazah Asli!

Tulis pilihanmu di bawah! 👇`,
      fbReelsHashtags:
        '#RektorUGM #IjazahJokowi #OvaEmilia #BeritaTerkini #PNJaktim #NewsAiStory',
      coverOverlayText: 'AKHIRNYA TERUNGKAP',
      pinnedComment:
        'Dalam sidang di PN Jakarta Timur (2 Des 2026), Rektor UGM Prof. Ova Emilia mengakui tidak pernah melihat ijazah asli Jokowi karena sejak wisuda 1985 hanya dicetak satu lembar untuk alumni dan kampus menyimpan salinannya. Menurutmu: A (Arsip Kampus Sudah Sah) atau B (Wajib Tunjukkan Ijazah Asli)? 👇',
      fbFeedPost: {
        hookAboveFold:
          'Sudah empat kali klarifikasi, Rektor UGM Prof. Ova Emilia akhirnya mengakui di persidangan PN Jakarta Timur bahwa dirinya tak pernah melihat ijazah asli Joko Widodo!',
        narrativeChronology: `Rektor Universitas Gadjah Mada (UGM), Prof. Dr. Ova Emilia, memberikan kesaksian langsung dalam sidang lanjutan di Pengadilan Negeri Jakarta Timur pada Rabu (2/12/2026). Di hadapan majelis hakim, ia menjawab pertanyaan mengenai keberadaan fisik ijazah asli Presiden ke-7 RI Joko Widodo.

Ova menjelaskan bahwa sejak wisuda 19 November 1985, UGM hanya menerbitkan satu lembar ijazah asli yang langsung diserahkan kepada mahasiswa bersangkutan. Karena itu, pihak universitas maupun dirinya pribadi tidak pernah melihat ataupun menyimpan dokumen asli tersebut, melainkan hanya memegang arsip berupa salinan.`,
        narrativeDebate: `Dalam persidangan yang sama, tim kuasa hukum terdakwa meminta pembandingan dokumen menggunakan kaca pembesar dan menyoroti perbedaan tata letak huruf kata "Sarjana" terhadap lintasan stempel bila dibandingkan ijazah rekan seangkatan.

Menanggapi hal itu, Rektor UGM mengakui adanya perbedaan kasat mata pada dokumen pembanding tersebut, namun tetap berpegang pada arsip akademik internal—mulai dari registrasi, KKN, hingga ujian skripsi 23 Oktober 1985—yang memastikan Jokowi sah sebagai alumnus Fakultas Kehutanan UGM.`,
        narrativeBullets: `4 Poin Kesaksian Rektor UGM di PN Jaktim (2 Des 2026):
1. Tak Pernah Lihat Asli: Ijazah asli hanya terbit satu lembar untuk alumni saat wisuda.
2. Kampus Simpan Salinan: UGM memegang arsip salinan dan catatan perkuliahan sejak 1985.
3. Sorotan Kaca Pembesar: Ditemukan perbedaan posisi huruf terhadap stempel dengan pembanding.
4. Sikap Resmi Kampus: UGM tetap menjamin kelulusan Jokowi sah sesuai prosedur akademik.`,
        closingCta:
          'Setelah mendengar langsung kesaksian Rektor UGM di pengadilan, kamu pilih A (Arsip Kampus Sudah Sah) atau B (Wajib Tunjukkan Ijazah Asli ke Publik)? Tulis komentarmu di bawah!',
        hashtagsTopic: ['#RektorUGM', '#IjazahJokowi', '#OvaEmilia', '#SidangPNJaktim'],
        hashtagsNational: ['#BeritaHukum', '#KlarifikasiUGM', '#BeritaTerkini'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Akhirnya Terungkap Pengakuan Rektor UGM',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Alert Emblem',
        techniqueTags: ['News AiStory', 'Hukum & Kampus'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Pengakuan Rektor UGM Soal Ijazah Jokowi',
        shortTitle: 'Kesaksian Mengejutkan di PN Jaktim',
        start: 2.8,
        end: 9.8,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...akhirnya terungkap di pengadilan?! Sudah empat kali klarifikasi, Rektor UGM Ova Emilia mengakui tak pernah melihat ijazah asli Jokowi!',
        techniqueTitle: 'Editorial Duo Portrait + Seamless Loop Hook',
        techniqueTags: ['Ova Emilia', '4x Klarifikasi'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Saksi Sidang 2 Desember: Cetak Satu Lembar Asli',
        shortTitle: 'Penjelasan di PN Jakarta Timur',
        start: 9.8,
        end: 17.4,
        durationLabel: '00:09 – 00:17',
        voLine:
          'Hadir sebagai saksi di Pengadilan Negeri Jakarta Timur dua Desember, ia menjelaskan kampus hanya mencetak satu lembar ijazah asli saat wisuda.',
        techniqueTitle: 'Potret Rektor UGM + Keterangan Sumpah Saksi',
        techniqueTags: ['2 Des 2026', 'Satu Lembar'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Kampus Hanya Simpan Salinan Arsip 1985',
        shortTitle: 'Arsip Kelulusan November 1985',
        start: 17.4,
        end: 25.0,
        durationLabel: '00:17 – 00:25',
        voLine:
          'Karena langsung diserahkan kepada lulusan tahun delapan puluh lima, pihak universitas mengaku tak pernah memegang fisiknya dan cuma menyimpan salinan arsip.',
        techniqueTitle: 'Gedung Balairung UGM + Status Arsip Salinan',
        techniqueTags: ['Wisuda 1985', 'Arsip Salinan'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Sorotan Kaca Pembesar & Sikap Resmi UGM',
        shortTitle: 'Diperiksa Memakai Kaca Pembesar',
        start: 25.0,
        end: 32.0,
        durationLabel: '00:25 – 00:32',
        voLine:
          'Meski kuasa hukum terdakwa menyoroti perbedaan letak huruf memakai kaca pembesar, UGM tetap memastikan seluruh catatan akademik Jokowi sah.',
        techniqueTitle: 'Dokumen Akademik + Uji Pembanding Sidang',
        techniqueTags: ['Kaca Pembesar', 'Catatan Sah'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Pilihan Publik: Arsip Sah atau Wajib Buka Asli?',
        shortTitle: 'Publik Menanti Bukti Fisik',
        start: 32.0,
        end: 38.6,
        durationLabel: '00:32 – 00:38',
        voLine:
          'Menurutmu pengakuan itu membuktikan arsip kampus sudah cukup atau ijazah asli tetap wajib diperlihatkan demi—fakta yang...',
        techniqueTitle: 'Boxed A/B Choice CTA + Seamless Loop',
        techniqueTags: ['Pilihan A / B', 'Suara Publik'],
      },
    ],
    subtitles: [
      { start: 0.1, end: 2.7, text: 'Akhirnya Terungkap! Pengakuan Rektor UGM Soal Ijazah' },
      { start: 2.8, end: 6.2, text: '...akhirnya terungkap di pengadilan?!' },
      { start: 6.2, end: 9.7, text: 'Rektor UGM akui tak pernah lihat ijazah asli Jokowi!' },
      { start: 9.85, end: 13.6, text: 'Di PN Jakarta Timur pada 2 Desember 2026,' },
      { start: 13.6, end: 17.3, text: 'ia menyebut kampus hanya mencetak satu lembar saat wisuda.' },
      { start: 17.45, end: 21.2, text: 'Karena diserahkan ke lulusan tahun 1985,' },
      { start: 21.2, end: 24.9, text: 'pihak kampus mengaku hanya menyimpan salinan arsip saja.' },
      { start: 25.05, end: 28.5, text: 'Perbedaan letak huruf disorot memakai kaca pembesar,' },
      { start: 28.5, end: 31.9, text: 'namun UGM tetap memastikan catatan akademiknya sah.' },
      { start: 32.05, end: 35.3, text: 'Pengakuan itu cukup membuktikan arsip kampus sah' },
      { start: 35.3, end: 38.6, text: 'atau ijazah asli tetap wajib diperlihatkan demi—fakta yang...' },
    ],
    soundCues: [
      { id: 'ugmijz-sfx-0', time: 0.1, type: 'news_hit' },
      { id: 'ugmijz-sfx-1a', time: 2.86, type: 'news_hit' },
      { id: 'ugmijz-sfx-1b', time: 5.4, type: 'kinetic_pop' },
      { id: 'ugmijz-sfx-1c', time: 7.8, type: 'alert_ping' },
      { id: 'ugmijz-sfx-2a', time: 9.86, type: 'kinetic_pop' },
      { id: 'ugmijz-sfx-2b', time: 12.7, type: 'stamp' },
      { id: 'ugmijz-sfx-2c', time: 15.3, type: 'boom' },
      { id: 'ugmijz-sfx-3a', time: 17.46, type: 'alert_ping' },
      { id: 'ugmijz-sfx-3b', time: 20.3, type: 'kinetic_pop' },
      { id: 'ugmijz-sfx-3c', time: 23.0, type: 'boom' },
      { id: 'ugmijz-sfx-4a', time: 25.06, type: 'kinetic_pop' },
      { id: 'ugmijz-sfx-4b', time: 27.8, type: 'alert_ping' },
      { id: 'ugmijz-sfx-4c', time: 30.2, type: 'stamp' },
      { id: 'ugmijz-sfx-5a', time: 32.06, type: 'alert_ping' },
      { id: 'ugmijz-sfx-5b', time: 34.1, type: 'kinetic_pop' },
      { id: 'ugmijz-sfx-5c', time: 36.8, type: 'news_hit' },
    ],
    customVisual: {
      palette: 'crimson-news',
      bumperEmblem: 'news_alert',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      sourceAttribution: 'Sumber: YouTube Official iNews (2 Des 2026)',
      kineticMode: true,
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'AKHIRNYA TERUNGKAP',
          heroProp: 'breaking_mic',
          statLabel: 'KESAKSIAN MENGEJUTKAN DI PN JAKTIM',
          photoUrl: '/assets/news/news_ova_emilia_ugm.jpg',
          secondaryPhotoUrl: '/assets/aistudio/jokowi-di-apec-1_169_519eda4a.jpeg',
          photoFit: 'duo-split',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          kineticBeats: [
            { at: 0.0, label: 'SUDAH 4 KALI KLARIFIKASI RESMI', tone: 'gold', size: 'xl', hideIcon: true, sfx: 'news_hit' },
            { at: 0.36, label: 'REKTOR UGM AKUI TAK LIHAT ASLINYA', tone: 'white', size: 'lg', hideIcon: true, sfx: 'kinetic_pop' },
            { at: 0.72, label: 'SIDANG PN JAKARTA TIMUR MEMANAS!', tone: 'red', size: 'xl', hideIcon: true, sfx: 'alert_ping' },
          ],
        },
        {
          sceneIndex: 2,
          headlineBadge: 'IJAZAH SATU LEMBAR',
          heroProp: 'gavel_law',
          statLabel: 'KESAKSIAN OVA EMILIA · 2 DESEMBER 2026',
          photoUrl: '/assets/news/news_ova_emilia_ugm.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          kineticBeats: [
            { at: 0.0, label: 'SAKSI DI HADAPAN MAJELIS HAKIM', tone: 'white', size: 'lg', sfx: 'kinetic_pop' },
            { at: 0.38, label: 'DICETAK TUNGGAL SAAT WISUDA', tone: 'gold', size: 'xl', icon: 'gavel', sfx: 'stamp' },
            { at: 0.72, label: 'LANGSUNG DIBERIKAN KE ALUMNI', tone: 'red', size: 'lg', sfx: 'boom' },
          ],
        },
        {
          sceneIndex: 3,
          headlineBadge: 'KAMPUS SIMPAN SALINAN',
          heroProp: 'scroll',
          statLabel: 'ARSIP KELULUSAN NOVEMBER 1985',
          photoUrl: '/assets/news/news_balairung_ugm.jpg',
          photoFit: 'contain-wide',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          centerFocus: true,
          kineticBeats: [
            { at: 0.0, label: 'TIDAK PERNAH MEMEGANG FISIK ASLI', tone: 'red', size: 'xl', sfx: 'alert_ping' },
            { at: 0.38, label: 'KAMPUS CUMA PUNYA ARSIP FOTOKOPI', tone: 'gold', size: 'lg', sfx: 'kinetic_pop' },
            { at: 0.74, label: 'TERCATAT DI FAKULTAS KEHUTANAN', tone: 'white', size: 'lg', sfx: 'boom' },
          ],
        },
        {
          sceneIndex: 4,
          headlineBadge: 'BEDA LETAK DISOROT',
          heroProp: 'gavel_law',
          statLabel: 'DIPERIKSA MEMAKAI KACA PEMBESAR',
          photoUrl: '/assets/news/news_amran_ijazah_dokumen.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          centerFocus: true,
          kineticBeats: [
            { at: 0.0, label: 'POSISI HURUF & STEMPEL DIBANDINGKAN', tone: 'gold', size: 'xl', sfx: 'kinetic_pop' },
            { at: 0.4, label: 'ADA PERBEDAAN KASAT MATA DI SIDANG', tone: 'white', size: 'lg', sfx: 'alert_ping' },
            { at: 0.74, label: 'UGM TETAP JAMIN KELULUSANNYA SAH', tone: 'red', size: 'lg', sfx: 'stamp' },
          ],
        },
        {
          sceneIndex: 5,
          headlineBadge: 'SAH ATAU TUNJUKKAN?',
          heroProp: 'gavel_law',
          statLabel: 'PUBLIK MENANTI BUKTI FISIK ASLI',
          photoUrl: '/assets/news/news_listyo_dossier_gavel.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          centerFocus: true,
          kineticBeats: [
            { at: 0.0, label: 'MENURUTMU PENJELASAN INI CUKUP?', tone: 'gold', size: 'xl', sfx: 'alert_ping' },
            {
              at: 0.32,
              label: 'PILIHANMU YANG MANA?',
              tone: 'white',
              size: 'lg',
              choices: ['ARSIP KAMPUS SUDAH SAH', 'WAJIB TUNJUKKAN IJAZAH ASLI!'],
              sfx: 'kinetic_pop',
            },
            {
              at: 0.74,
              label: 'TULIS A ATAU B DI KOMENTAR 👇',
              tone: 'pill-gold',
              size: 'lg',
              ctaStyle: 'open',
              sfx: 'news_hit',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'pilpres-2024-digugat-mk-ulang-tanpa-prabowo-gibran',
    category: 'Berita Terkini · Hukum & Pemilu',
    name: 'KEJUTAN DI MK! Gugatan Baru Minta Diskualifikasi Prabowo-Gibran & Pemilu Ulang',
    summary:
      'Perkara Nomor 02/PHPU.PRES-XXIV/2026 yang diajukan Windu Wijaya mulai disidangkan MK (1 Des 2026) dengan tuntutan pembatalan pelantikan Prabowo-Gibran dan pemilu ulang tanpa keduanya.',
    baseDuration: 38.6,
    titleOptions: [
      'KEJUTAN DI MK! Gugatan Baru Minta Diskualifikasi Prabowo-Gibran & Pemilu Ulang',
      'PILPRES ULANG TANPA PRABOWO-GIBRAN?! Hasil 2024 Kembali Digugat di MK',
      'Perkara 02 MK: Pemohon Tuntut Pemilu Ulang Tanpa Prabowo-Gibran!',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...pemilu ulang tanpa Prabowo-Gibran?! Hasil Pilpres dua ribu dua puluh empat mendadak kembali digugat ke Mahkamah Konstitusi!

Dalam sidang pendahuluan satu Desember yang dipimpin Ketua MK Suhartoyo, pemohon Windu Wijaya meminta pelantikan dua puluh Oktober dua ribu dua puluh empat dinyatakan tidak sah.

Pemohon menyoroti dugaan ketidakabsahan syarat administrasi pencalonan cawapres dengan merujuk putusan kasasi Mahkamah Agung soal surat penyetaraan pendidikan.

Saat ini perkara tersebut baru memasuki tahap pemeriksaan pendahuluan dan belum ada putusan final dari majelis hakim konstitusi atas gugatan tersebut.

Menurutmu gugatan ini wajib diuji demi kepastian hukum atau hasil pemilu sudah final tanpa perlu adanya—pemilu ulang tanpa Prabowo-Gibran?!`,
    scriptWithTitle: `Kejutan di MK! Gugatan Baru Minta Diskualifikasi Prabowo-Gibran dan Pemilu Ulang

Pemilu ulang tanpa Prabowo-Gibran?! Hasil Pilpres dua ribu dua puluh empat mendadak kembali digugat ke Mahkamah Konstitusi!

Dalam sidang pendahuluan satu Desember yang dipimpin Ketua MK Suhartoyo, pemohon Windu Wijaya meminta pelantikan dua puluh Oktober dua ribu dua puluh empat dinyatakan tidak sah.

Pemohon menyoroti dugaan ketidakabsahan syarat administrasi pencalonan cawapres dengan merujuk putusan kasasi Mahkamah Agung soal surat penyetaraan pendidikan.

Saat ini perkara tersebut baru memasuki tahap pemeriksaan pendahuluan dan belum ada putusan final dari majelis hakim konstitusi atas gugatan tersebut.

Menurutmu gugatan ini wajib diuji demi kepastian hukum atau hasil pemilu sudah final? Tulis pilihanmu di komentar!`,
    loopBridgeHint:
      'Penutup "...tanpa perlu adanya—" menyambung langsung ke pembuka "...pemilu ulang tanpa Prabowo-Gibran?!" dengan potret Prabowo Subianto.',
    voStylePrompt:
      'Bacakan dengan intonasi breaking news politik yang cepat, berwibawa, dan mencekam perhatian sejak detik pertama. Tekankan secara presisi fakta sidang pendahuluan satu Desember, tanggal pelantikan dua puluh Oktober, serta putusan kasasi Mahkamah Agung, jaga suara tetap netral namun bertenaga tinggi, dan akhiri dengan pertanyaan tajam soal kepastian hukum.',
    publishKit: {
      ytTitleSuffix: '#Shorts #Pilpres2024 #MahkamahKonstitusi #PrabowoGibran #BeritaPolitik',
      ytDescription: `Hasil Pemilihan Presiden 2024 kembali digugat ke Mahkamah Konstitusi (MK) melalui Perkara Nomor 02/PHPU.PRES-XXIV/2026 oleh pemohon Windu Wijaya dan telah menjalani sidang pemeriksaan pendahuluan dipimpin Ketua MK Suhartoyo pada Selasa (1/12/2026).

Pokok permohonan yang disampaikan ke MK:
1. Pembatalan Penetapan & Pelantikan: Meminta MK menyatakan pelantikan Presiden dan Wakil Presiden pada 20 Oktober 2024 tidak sah serta membatalkan keputusan penetapan KPU.
2. Soroti Syarat Administrasi Cawapres: Mengaitkan syarat pencalonan dengan pertimbangan putusan hukum sebelumnya termasuk putusan kasasi Mahkamah Agung terkait surat keterangan penyetaraan pendidikan.
3. Tuntutan Pilpres Ulang: Memohon diskualifikasi pasangan Prabowo Subianto–Gibran Rakabuming Raka dan memerintahkan KPU menggelar pemungutan suara ulang tanpa mengikutsertakan keduanya.

Saat ini sidang baru berada pada tahap pemeriksaan pendahuluan dan belum ada putusan akhir dari MK. Bagaimana sikapmu: A (Uji Demi Kepastian Hukum) atau B (Hasil Pemilu Sudah Final)? Tulis di komentar!`,
      ytTags:
        'pilpres 2024 digugat, pemilu ulang tanpa prabowo gibran, sidang mk desember 2026, perkara 02 phpu pres, suhartoyo mk, windu wijaya, berita politik, shorts berita',
      ytHashtags:
        '#Shorts #Pilpres2024 #MahkamahKonstitusi #PrabowoGibran #NewsAiStory',
      fbReelsCaption: `KEJUTAN! HASIL PILPRES 2024 KEMBALI DIGUGAT KE MK?! ⚖️🇮🇩

Perkara Nomor 02/PHPU.PRES-XXIV/2026 mulai disidangkan dalam pemeriksaan pendahuluan (1 Des 2026) dipimpin Ketua MK Suhartoyo!

Pemohon Windu Wijaya menuntut pembatalan pelantikan 20 Oktober 2024 hingga pemungutan suara ulang tanpa Prabowo-Gibran dengan menyoroti syarat administrasi pencalonan. Perkara ini baru tahap awal dan belum ada putusan final MK.

Menurutmu bagaimana?
A. Uji Demi Kepastian Hukum
B. Hasil Pemilu Sudah Final!

Tulis pilihanmu di bawah! 👇`,
      fbReelsHashtags:
        '#Pilpres2024 #MahkamahKonstitusi #PrabowoGibran #PemiluUlang #BeritaTerkini #NewsAiStory',
      coverOverlayText: 'PRABOWO-GIBRAN TERANCAM DISKUALIFIKASI?',
      pinnedComment:
        'Sidang pendahuluan perkara Nomor 02/PHPU.PRES-XXIV/2026 sudah digelar MK (1 Des 2026) dengan tuntutan pemilu ulang tanpa Prabowo-Gibran. Belum ada putusan final dari majelis hakim. Kamu pilih A (Uji Demi Kepastian Hukum) atau B (Hasil Pemilu Sudah Final)? 👇',
      fbFeedPost: {
        hookAboveFold:
          'Hasil Pilpres 2024 mendadak kembali digugat ke Mahkamah Konstitusi lewat Perkara 02/PHPU.PRES-XXIV/2026—pemohon menuntut pemilu ulang tanpa Prabowo-Gibran!',
        narrativeChronology: `Mahkamah Konstitusi (MK) menggelar sidang pemeriksaan pendahuluan perkara Nomor 02/PHPU.PRES-XXIV/2026 yang dipimpin langsung Ketua MK Suhartoyo pada Selasa malam (1/12/2026). Permohonan tersebut diajukan oleh warga negara sekaligus pemilih bernama Windu Wijaya.

Dalam petitumnya, pemohon meminta MK menyatakan pasangan Prabowo Subianto–Gibran Rakabuming Raka tidak memenuhi syarat pencalonan, membatalkan keputusan penetapan KPU, menyatakan pelantikan 20 Oktober 2024 tidak sah, serta memerintahkan KPU menggelar pemungutan suara ulang tanpa keduanya.`,
        narrativeDebate: `Dasar argumen pemohon bertumpu pada keabsahan syarat administrasi pendidikan cawapres dengan merujuk putusan hukum terdahulu termasuk kasasi Mahkamah Agung mengenai surat keterangan penyetaraan pendidikan.

Meski demikian, agenda persidangan saat ini baru memasuki tahap pemeriksaan pendahuluan—yakni pembacaan pokok permohonan oleh pemohon—dan belum ada ketetapan atau putusan final dari Mahkamah Konstitusi. Sebagian pihak menilai uji konstitusi sah sebagai hak warga negara demi kepastian hukum, sementara kubu lainnya menegaskan hasil Pemilu 2024 sudah berkekuatan hukum tetap dan final.`,
        narrativeBullets: `4 Fakta Gugatan Pilpres 2024 di MK (Awal Des 2026):
1. Nomor Perkara: 02/PHPU.PRES-XXIV/2026, diajukan pemohon Windu Wijaya.
2. Sidang Pendahuluan: Dipimpin Ketua MK Suhartoyo pada 1 Desember 2026.
3. Tuntutan Pemohon: Diskualifikasi paslon 02, batalkan pelantikan 20 Okt 2024, dan gelar Pilpres ulang.
4. Status Terkini: Baru tahap pemeriksaan awal, belum ada putusan final MK.`,
        closingCta:
          'Melihat gugatan baru di MK ini, sikapmu condong ke A (Uji Demi Kepastian Hukum) atau B (Hasil Pemilu Sudah Final)? Tulis komentarmu di bawah!',
        hashtagsTopic: ['#Pilpres2024', '#MahkamahKonstitusi', '#PrabowoGibran', '#PemiluUlang'],
        hashtagsNational: ['#BeritaHukum', '#SidangMK', '#PolitikIndonesia'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Kejutan di MK Gugat Diskualifikasi Prabowo-Gibran',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Gavel Emblem',
        techniqueTags: ['News AiStory', 'Hukum & Pemilu'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Hasil Pilpres 2024 Digugat Pemilu Ulang',
        shortTitle: 'Hasil Pilpres 2024 Digugat di MK',
        start: 2.8,
        end: 9.8,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...pemilu ulang tanpa Prabowo-Gibran?! Hasil Pilpres dua ribu dua puluh empat mendadak kembali digugat ke Mahkamah Konstitusi!',
        techniqueTitle: 'Kinetic Portrait Prabowo + Seamless Loop Hook',
        techniqueTags: ['Sidang MK', 'Pilpres 2024'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Sidang Pendahuluan & Petitum Pembatalan Pelantikan',
        shortTitle: 'Sidang Perkara Nomor 02/PHPU',
        start: 9.8,
        end: 17.4,
        durationLabel: '00:09 – 00:17',
        voLine:
          'Dalam sidang pendahuluan satu Desember yang dipimpin Ketua MK Suhartoyo, pemohon Windu Wijaya meminta pelantikan dua puluh Oktober dua ribu dua puluh empat dinyatakan tidak sah.',
        techniqueTitle: 'Gedung Mahkamah Konstitusi + Petitum Pemohon',
        techniqueTags: ['1 Des 2026', 'Petitum MK'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Soroti Syarat Pencalonan & Putusan Kasasi MA',
        shortTitle: 'Rujuk Putusan Kasasi MA',
        start: 17.4,
        end: 25.0,
        durationLabel: '00:17 – 00:25',
        voLine:
          'Pemohon menyoroti dugaan ketidakabsahan syarat administrasi pencalonan cawapres dengan merujuk putusan kasasi Mahkamah Agung soal surat penyetaraan pendidikan.',
        techniqueTitle: 'Potret Gibran + Sorotan Syarat Pendidikan',
        techniqueTags: ['Kasasi MA', 'Syarat Cawapres'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Status Terkini: Baru Pemeriksaan Pendahuluan',
        shortTitle: 'Masih Tahap Pemeriksaan Awal',
        start: 25.0,
        end: 32.0,
        durationLabel: '00:25 – 00:32',
        voLine:
          'Saat ini perkara tersebut baru memasuki tahap pemeriksaan pendahuluan dan belum ada putusan final dari majelis hakim konstitusi atas gugatan tersebut.',
        techniqueTitle: 'Palu & Kitab Konstitusi + Status Sidang',
        techniqueTags: ['Sidang Awal', 'Belum Putus'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Pilihan Publik: Kepastian Hukum atau Sudah Final?',
        shortTitle: 'Perdebatan Publik di MK',
        start: 32.0,
        end: 38.6,
        durationLabel: '00:32 – 00:38',
        voLine:
          'Menurutmu gugatan ini wajib diuji demi kepastian hukum atau hasil pemilu sudah final tanpa perlu adanya—',
        techniqueTitle: 'Boxed A/B Choice CTA + Seamless Loop',
        techniqueTags: ['Pilihan A / B', 'Suara Publik'],
      },
    ],
    subtitles: [
      { start: 0.1, end: 2.7, text: 'Prabowo-Gibran Terancam Diskualifikasi? Gugatan di MK' },
      { start: 2.8, end: 6.2, text: '...pemilu ulang tanpa Prabowo-Gibran?!' },
      { start: 6.2, end: 9.7, text: 'Hasil Pilpres 2024 mendadak kembali digugat ke MK!' },
      { start: 9.85, end: 13.6, text: 'Dalam sidang pendahuluan dipimpin Ketua MK Suhartoyo' },
      { start: 13.6, end: 17.3, text: 'pemohon meminta pelantikan 20 Oktober 2024 tak sah.' },
      { start: 17.45, end: 21.2, text: 'Pemohon menyoroti dugaan syarat administrasi cawapres' },
      { start: 21.2, end: 24.9, text: 'dengan merujuk putusan kasasi Mahkamah Agung soal penyetaraan.' },
      { start: 25.05, end: 28.5, text: 'Perkara ini baru memasuki pemeriksaan pendahuluan' },
      { start: 28.5, end: 31.9, text: 'dan belum ada putusan final dari hakim konstitusi.' },
      { start: 32.05, end: 35.3, text: 'Gugatan wajib diuji demi kepastian hukum' },
      { start: 35.3, end: 38.6, text: 'atau hasil pemilu sudah final tanpa perlu adanya—' },
    ],
    soundCues: [
      { id: 'pilpres02-sfx-0', time: 0.1, type: 'news_hit' },
      { id: 'pilpres02-sfx-1a', time: 2.86, type: 'news_hit' },
      { id: 'pilpres02-sfx-1b', time: 5.4, type: 'kinetic_pop' },
      { id: 'pilpres02-sfx-1c', time: 7.8, type: 'alert_ping' },
      { id: 'pilpres02-sfx-2a', time: 9.86, type: 'kinetic_pop' },
      { id: 'pilpres02-sfx-2b', time: 12.7, type: 'stamp' },
      { id: 'pilpres02-sfx-2c', time: 15.3, type: 'boom' },
      { id: 'pilpres02-sfx-3a', time: 17.46, type: 'alert_ping' },
      { id: 'pilpres02-sfx-3b', time: 20.3, type: 'boom' },
      { id: 'pilpres02-sfx-3c', time: 23.0, type: 'kinetic_pop' },
      { id: 'pilpres02-sfx-4a', time: 25.06, type: 'kinetic_pop' },
      { id: 'pilpres02-sfx-4b', time: 27.8, type: 'alert_ping' },
      { id: 'pilpres02-sfx-4c', time: 30.2, type: 'stamp' },
      { id: 'pilpres02-sfx-5a', time: 32.06, type: 'alert_ping' },
      { id: 'pilpres02-sfx-5b', time: 34.1, type: 'kinetic_pop' },
      { id: 'pilpres02-sfx-5c', time: 36.8, type: 'news_hit' },
    ],
    customVisual: {
      palette: 'crimson-news',
      bumperEmblem: 'gavel',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      sourceAttribution: 'Sumber: YouTube Tribun MedanTV (2 Des 2026)',
      kineticMode: true,
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'PRABOWO-GIBRAN TERANCAM DISKUALIFIKASI?',
          heroProp: 'breaking_mic',
          statLabel: 'HASIL 2024 DIGUGAT LAGI · PERKARA 02/PHPU',
          photoUrl: '/assets/aistudio/405194914_897664371726922_3223879407929749971_n-1536x1024_b8532fe5.jpg',
          photoFit: 'portrait-focus',
          photoFocusX: 0.425,
          photoFocusY: 240,
          photoBoxW: 1860,
          photoBoxH: 1240,
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          kineticBeats: [
            { at: 0.0, label: 'PERKARA BARU RESMI DISIDANGKAN', tone: 'gold', size: 'xl', hideIcon: true, sfx: 'news_hit' },
            { at: 0.36, label: 'MINTA PELANTIKAN OKTOBER BATAL', tone: 'white', size: 'lg', hideIcon: true, sfx: 'kinetic_pop' },
            { at: 0.72, label: 'TUNTUT PEMILU DIGELAR KEMBALI!', tone: 'red', size: 'xl', hideIcon: true, sfx: 'alert_ping' },
          ],
        },
        {
          sceneIndex: 2,
          headlineBadge: 'TUNTUTAN PEMOHON MK',
          heroProp: 'gavel_law',
          statLabel: 'SIDANG PERKARA NOMOR 02/PHPU · 1 DES 2026',
          photoUrl: '/assets/news/news_mk_gedung_ri.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          centerFocus: true,
          kineticBeats: [
            { at: 0.0, label: 'DIPIMPIN KETUA MK SUHARTOYO', tone: 'white', size: 'lg', sfx: 'kinetic_pop' },
            { at: 0.38, label: 'PELANTIKAN 20 OKTOBER DISOAL', tone: 'gold', size: 'xl', icon: 'gavel', sfx: 'stamp' },
            { at: 0.72, label: 'MINTA PENETAPAN KPU DIBATALKAN', tone: 'red', size: 'lg', sfx: 'boom' },
          ],
        },
        {
          sceneIndex: 3,
          headlineBadge: 'SOROTI SYARAT CAWAPRES',
          heroProp: 'scroll',
          statLabel: 'RUJUK PUTUSAN KASASI MAHKAMAH AGUNG',
          photoUrl: '/assets/news/news_gibran_official_wapres.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          kineticBeats: [
            { at: 0.0, label: 'PERSOALKAN DOKUMEN PENDIDIKAN', tone: 'gold', size: 'xl', sfx: 'alert_ping' },
            { at: 0.38, label: 'NILAI TIDAK PENUHI SYARAT', tone: 'red', size: 'xl', sfx: 'boom' },
            { at: 0.74, label: 'MINTA KEDUANYA DIDISKUALIFIKASI', tone: 'white', size: 'lg', sfx: 'kinetic_pop' },
          ],
        },
        {
          sceneIndex: 4,
          headlineBadge: 'BELUM ADA PUTUSAN FINAL',
          heroProp: 'gavel_law',
          statLabel: 'MASIH TAHAP PEMERIKSAAN AWAL',
          photoUrl: '/assets/news/news_wapres_mekanisme_konstitusi.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          centerFocus: true,
          kineticBeats: [
            { at: 0.0, label: 'SIDANG MASIH BERPROSES DI MK', tone: 'gold', size: 'xl', sfx: 'kinetic_pop' },
            { at: 0.4, label: 'BARU PEMBACAAN POKOK GUGATAN', tone: 'white', size: 'lg', sfx: 'alert_ping' },
            { at: 0.74, label: 'MENUNGGU SIKAP HAKIM KONSTITUSI', tone: 'red', size: 'lg', sfx: 'stamp' },
          ],
        },
        {
          sceneIndex: 5,
          headlineBadge: 'LANJUT ATAU SUDAH FINAL?',
          heroProp: 'gavel_law',
          statLabel: 'PERDEBATAN PUBLIK ATAS GUGATAN MK',
          photoUrl: '/assets/news/news_wapres_mpr_hall.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          centerFocus: true,
          kineticBeats: [
            { at: 0.0, label: 'HASIL PILPRES 2024 DIGUGAT LAGI!', tone: 'gold', size: 'xl', sfx: 'alert_ping' },
            {
              at: 0.32,
              label: 'SIKAPMU BAGAIMANA?',
              tone: 'white',
              size: 'lg',
              choices: ['UJI DEMI KEPASTIAN HUKUM', 'HASIL PEMILU SUDAH FINAL!'],
              sfx: 'kinetic_pop',
            },
            {
              at: 0.74,
              label: 'TULIS A ATAU B DI KOMENTAR 👇',
              tone: 'pill-gold',
              size: 'lg',
              ctaStyle: 'open',
              sfx: 'news_hit',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'listyo-surat-perpisahan-pecatan-polisi',
    category: 'Berita Terkini · Hukum & Polri',
    name: 'WASIAT TERAKHIR LISTYO? Tulis "(Pecatan Polisi)" dari Mako Brimob',
    summary:
      'Usai dijatuhi sanksi PTDH oleh KKEP (30 Nov 2026) tanpa banding, mantan Kapolri Jenderal Listyo Sigit Prabowo menulis surat perpisahan tangan dari Rutan Mako Brimob untuk jajaran Polri dan meneken namanya dengan label "(Pecatan Polisi)".',
    baseDuration: 38.4,
    titleOptions: [
      'WASIAT TERAKHIR LISTYO? Tulis "(Pecatan Polisi)" dari Mako Brimob',
      'Wasiat "Pecatan Polisi"?! Isi Surat Listyo Sigit dari Balik Rutan',
      'Usai Terima PTDH Tanpa Banding, Listyo Tulis Pesan Terakhir untuk Polri',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...ditulis tangan dengan label pecatan polisi?! Dari balik Rutan Mako Brimob, mantan Kapolri Listyo Sigit menulis surat perpisahan menyentuh untuk seluruh jajaran Polri!

Dalam suratnya, ia meminta maaf jika banyak kekurangan saat memimpin dan mengaku memilih menerima sanksi PTDH tanpa mengajukan banding meski terasa menyakitkan.

Listyo juga menegaskan dirinya bukan pengkhianat sampai mati, berpegang teguh pada doktrin Setya Haprabu, dan yakin Tuhan punya rencana indah di balik lukanya.

Menutup pesannya, ia berpesan agar anggota Polri menjaga Tri Brata serta Catur Prasetya, lalu membubuhkan keterangan pecatan polisi di bawah tanda tangannya.

Menurutmu surat perpisahan itu cermin sikap kesatria bertanggung jawab atau publik tetap menuntut proses tuntas—lewat surat yang...`,
    scriptWithTitle: `Wasiat Terakhir Listyo? Tulis Pecatan Polisi dari Mako Brimob

Ditulis tangan dengan label pecatan polisi?! Dari balik Rutan Mako Brimob, mantan Kapolri Listyo Sigit menulis surat perpisahan menyentuh untuk seluruh jajaran Polri!

Dalam suratnya, ia meminta maaf jika banyak kekurangan saat memimpin dan mengaku memilih menerima sanksi PTDH tanpa mengajukan banding meski terasa menyakitkan.

Listyo juga menegaskan dirinya bukan pengkhianat sampai mati, berpegang teguh pada doktrin Setya Haprabu, dan yakin Tuhan punya rencana indah di balik lukanya.

Menutup pesannya, ia berpesan agar anggota Polri menjaga Tri Brata serta Catur Prasetya, lalu membubuhkan keterangan pecatan polisi di bawah tanda tangannya.

Menurutmu surat perpisahan itu cermin sikap kesatria bertanggung jawab atau publik tetap menuntut proses hukum sampai tuntas? Tulis pilihanmu di komentar!`,
    loopBridgeHint:
      'Penutup "...lewat surat yang..." menyambung langsung ke pembuka "...ditulis tangan dengan label pecatan polisi?!" dengan potret Listyo Sigit.',
    voStylePrompt:
      'Bacakan dengan perpaduan suara narator berita hukum yang berwibawa namun menyimpan sentuhan haru yang tertahan. Pelankan sedikit tempo saat menyebut label pecatan polisi dari balik Rutan Mako Brimob dan penolakan banding PTDH, beri kehangatan emosional ketika membacakan doktrin Setya Haprabu serta amanat Tri Brata, lalu kembalikan ketegasan penuh pada pertanyaan penutup.',
    publishKit: {
      ytTitleSuffix: '#Shorts #ListyoSigit #SuratPerpisahan #MakoBrimob #PTDH',
      ytDescription: `Mantan Kapolri Jenderal Polisi Listyo Sigit Prabowo menulis surat perpisahan tangan dari dalam Rutan Mako Brimob, Kelapa Dua, Depok, menyusul putusan Pemberhentian Tidak Dengan Hormat (PTDH) oleh Komisi Kode Etik Polri (KKEP) pada 30 November 2026.

Isi pokok surat perpisahan Listyo Sigit kepada jajaran Polri:
1. Permohonan Maaf & Terima PTDH: Meminta maaf atas kekurangan selama memimpin dan menegaskan memilih menerima hukuman PTDH tanpa mengajukan banding.
2. Tegaskan Bukan Pengkhianat: Menulis dirinya berpegang pada doktrin Setya Haprabu—setia kepada negara dan pimpinan negara—serta meyakini Tuhan menyiapkan rencana terbaik di balik ujian ini.
3. Pesan Terakhir & Label "(Pecatan Polisi)": Mengingatkan anggota Polri menjaga marwah Tri Brata dan Catur Prasetya, lalu menutup tanda tangan dengan keterangan "(Pecatan Polisi)".

Apakah menurutmu surat ini menunjukkan sikap kesatria atau publik tetap wajib mengawal proses hukum hingga tuntas? Tulis A atau B di komentar!`,
      ytTags:
        'listyo sigit, surat perpisahan listyo, pecatan polisi, mako brimob, ptdh listyo sigit, kkep polri, setya haprabu, tri brata, berita polri, shorts berita',
      ytHashtags:
        '#Shorts #ListyoSigit #PTDH #MakoBrimob #NewsAiStory',
      fbReelsCaption: `WASIAT TERAKHIR LISTYO? TULIS "(PECATAN POLISI)" DARI MAKO BRIMOB ✍️⚖️

Usai dijatuhi sanksi PTDH oleh KKEP tanpa mengajukan banding, Listyo Sigit menulis surat tangan menyentuh untuk jajaran Polri:
• Meminta maaf atas luka & kekurangan selama memimpin
• Menegaskan bukan pengkhianat & pegang doktrin Setya Haprabu
• Berpesan menjaga Tri Brata lalu meneken nama "(Pecatan Polisi)"

Menurutmu bagaimana sikap ini?
A. Sikap Kesatria Terima PTDH
B. Usut Proses Hukum Sampai Tuntas!

Tulis pilihanmu di bawah! 👇`,
      fbReelsHashtags:
        '#ListyoSigit #SuratPerpisahan #PecatanPolisi #MakoBrimob #BeritaPolri #NewsAiStory',
      coverOverlayText: 'WASIAT TERAKHIR LISTYO?',
      pinnedComment:
        'Dari balik Rutan Mako Brimob usai putusan PTDH KKEP (30 Nov 2026), mantan Kapolri Listyo Sigit menulis surat perpisahan dan meneken namanya dengan "(Pecatan Polisi)". Bagaimana tanggapanmu: A (Sikap Kesatria Terima PTDH) atau B (Tetap Usut Proses Hukum Sampai Tuntas)? 👇',
      fbFeedPost: {
        hookAboveFold:
          'Mantan Kapolri Listyo Sigit Prabowo menulis surat perpisahan dari balik Rutan Mako Brimob usai putusan PTDH—di bagian paling bawah ia menuliskan "(Pecatan Polisi)"!',
        narrativeChronology: `Menyusul putusan Komisi Kode Etik Polri (KKEP) pada Senin (30/11/2026) yang menjatuhkan sanksi Pemberhentian Tidak Dengan Hormat (PTDH), surat tulisan tangan Jenderal Polisi Listyo Sigit Prabowo dari Rutan Mako Brimob, Kelapa Dua, Depok beredar luas dan menjadi sorotan publik.

Dalam surat tersebut, Listyo menyampaikan permohonan maaf kepada seluruh keluarga besar anggota Polri atas segala kekurangan selama masa kepemimpinannya, serta menyatakan memilih menerima sanksi PTDH tanpa mengajukan upaya banding.`,
        narrativeDebate: `Di paragraf berikutnya, Listyo menegaskan dirinya bukanlah pengkhianat dan tidak akan pernah berkhianat sampai mati karena dibesarkan dengan doktrin Setya Haprabu—setia kepada negara dan pimpinan negara—seraya meyakini Tuhan memiliki rencana indah di balik cobaan tersebut.

Menutup suratnya, ia berpesan agar para personel tetap memegang teguh Tri Brata dan Catur Prasetya, lalu membubuhkan nama lengkapnya disertai keterangan "(Pecatan Polisi)". Pesan ini pun memicu pro-kontra: sebagian menilai sebagai sikap kesatria menerima sanksi etik, sementara publik lain menuntut proses hukum berjalan tuntas tanpa kompromi.`,
        narrativeBullets: `4 Poin Utama Surat Perpisahan Listyo Sigit (1 Des 2026):
1. Meminta Maaf ke Jajaran: Akui banyak kekurangan saat memimpin Polri.
2. Terima PTDH Tanpa Banding: Memilih langsung menerima putusan etik KKEP.
3. Tegaskan Setya Haprabu: Membantah dicap pengkhianat dan berpasrah pada Tuhan.
4. Teken "(Pecatan Polisi)": Titip pesan Tri Brata & Catur Prasetya di akhir surat.`,
        closingCta:
          'Melihat isi surat perpisahan dari Mako Brimob itu, mana pendapatmu: A (Sikap Kesatria Terima PTDH) atau B (Usut Proses Hukum Sampai Tuntas)? Tulis komentarmu di bawah!',
        hashtagsTopic: ['#ListyoSigit', '#SuratPerpisahan', '#PecatanPolisi', '#SetyaHaprabu'],
        hashtagsNational: ['#KKEPPolri', '#MakoBrimob', '#BeritaHukum'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Wasiat Terakhir Listyo?',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Alert Emblem',
        techniqueTags: ['News AiStory', 'Hukum & Polri'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Surat Tulisan Tangan dari Rutan Mako Brimob',
        shortTitle: 'Pesan dari Balik Rutan Kelapa Dua',
        start: 2.8,
        end: 9.8,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...ditulis tangan dengan label pecatan polisi?! Dari balik Rutan Mako Brimob, mantan Kapolri Listyo Sigit menulis surat perpisahan menyentuh untuk seluruh jajaran Polri!',
        techniqueTitle: 'Kinetic Portrait Listyo + Seamless Loop Hook',
        techniqueTags: ['Mako Brimob', 'Surat Tangan'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Permohonan Maaf & Terima PTDH Tanpa Banding',
        shortTitle: 'Putusan Etik 30 November 2026',
        start: 9.8,
        end: 17.4,
        durationLabel: '00:09 – 00:17',
        voLine:
          'Dalam suratnya, ia meminta maaf jika banyak kekurangan saat memimpin dan mengaku memilih menerima sanksi PTDH tanpa mengajukan banding meski terasa menyakitkan.',
        techniqueTitle: 'Kursi Sidang KKEP + Ikhlas Tanpa Banding',
        techniqueTags: ['Minta Maaf', 'Terima PTDH'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Bukan Pengkhianat & Doktrin Setya Haprabu',
        shortTitle: 'Pegang Doktrin Setya Haprabu',
        start: 17.4,
        end: 25.0,
        durationLabel: '00:17 – 00:25',
        voLine:
          'Listyo juga menegaskan dirinya bukan pengkhianat sampai mati, berpegang teguh pada doktrin Setya Haprabu, dan yakin Tuhan punya rencana indah di balik lukanya.',
        techniqueTitle: 'Ruang Sidang Propam + Kutipan Doktrin Setia',
        techniqueTags: ['Setya Haprabu', 'Bukan Pengkhianat'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Amanat Tri Brata & Label "(Pecatan Polisi)"',
        shortTitle: 'Amanat Tri Brata & Catur Prasetya',
        start: 25.0,
        end: 32.0,
        durationLabel: '00:25 – 00:32',
        voLine:
          'Menutup pesannya, ia berpesan agar anggota Polri menjaga Tri Brata serta Catur Prasetya, lalu membubuhkan keterangan pecatan polisi di bawah tanda tangannya.',
        techniqueTitle: 'Berkas Hukum & Palu Sidang + Penutup Surat',
        techniqueTags: ['Tri Brata', 'Pecatan Polisi'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Pilihan Publik: Sikap Kesatria atau Proses Tuntas?',
        shortTitle: 'Sorotan Publik atas Surat Listyo',
        start: 32.0,
        end: 38.4,
        durationLabel: '00:32 – 00:38',
        voLine:
          'Menurutmu surat perpisahan itu cermin sikap kesatria bertanggung jawab atau publik tetap menuntut proses tuntas—lewat surat yang...',
        techniqueTitle: 'Boxed A/B Choice CTA + Seamless Loop',
        techniqueTags: ['Pilihan A / B', 'Suara Publik'],
      },
    ],
    subtitles: [
      { start: 0.1, end: 2.7, text: 'Wasiat Terakhir Listyo? Surat dari Mako Brimob' },
      { start: 2.8, end: 6.2, text: '...ditulis tangan dengan label pecatan polisi?!' },
      { start: 6.2, end: 9.7, text: 'Dari Rutan Mako Brimob, Listyo menulis surat untuk Polri!' },
      { start: 9.85, end: 13.6, text: 'Ia meminta maaf atas kekurangan selama memimpin' },
      { start: 13.6, end: 17.3, text: 'dan memilih menerima sanksi PTDH tanpa mengajukan banding.' },
      { start: 17.45, end: 21.2, text: 'Listyo menegaskan bukan pengkhianat sampai mati' },
      { start: 21.2, end: 24.9, text: 'dan berpegang pada doktrin Setya Haprabu serta rencana Tuhan.' },
      { start: 25.05, end: 28.5, text: 'Ia menitipkan pesan menjaga Tri Brata dan Catur Prasetya' },
      { start: 28.5, end: 31.9, text: 'lalu meneken namanya dengan keterangan pecatan polisi.' },
      { start: 32.05, end: 35.2, text: 'Surat itu cermin sikap kesatria bertanggung jawab' },
      { start: 35.2, end: 38.4, text: 'atau publik tetap menuntut proses tuntas—lewat surat yang...' },
    ],
    soundCues: [
      { id: 'lstprt-sfx-0', time: 0.1, type: 'news_hit' },
      { id: 'lstprt-sfx-1a', time: 2.86, type: 'news_hit' },
      { id: 'lstprt-sfx-1b', time: 5.4, type: 'kinetic_pop' },
      { id: 'lstprt-sfx-1c', time: 7.8, type: 'alert_ping' },
      { id: 'lstprt-sfx-2a', time: 9.86, type: 'kinetic_pop' },
      { id: 'lstprt-sfx-2b', time: 12.7, type: 'stamp' },
      { id: 'lstprt-sfx-2c', time: 15.3, type: 'boom' },
      { id: 'lstprt-sfx-3a', time: 17.46, type: 'boom' },
      { id: 'lstprt-sfx-3b', time: 20.3, type: 'kinetic_pop' },
      { id: 'lstprt-sfx-3c', time: 23.0, type: 'alert_ping' },
      { id: 'lstprt-sfx-4a', time: 25.06, type: 'kinetic_pop' },
      { id: 'lstprt-sfx-4b', time: 27.8, type: 'alert_ping' },
      { id: 'lstprt-sfx-4c', time: 30.2, type: 'stamp' },
      { id: 'lstprt-sfx-5a', time: 32.06, type: 'alert_ping' },
      { id: 'lstprt-sfx-5b', time: 34.1, type: 'kinetic_pop' },
      { id: 'lstprt-sfx-5c', time: 36.8, type: 'news_hit' },
    ],
    customVisual: {
      palette: 'crimson-news',
      bumperEmblem: 'news_alert',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      sourceAttribution: 'Sumber: YouTube VIVA.CO.ID (1 Des 2026)',
      kineticMode: true,
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'WASIAT TERAKHIR LISTYO?',
          heroProp: 'breaking_mic',
          statLabel: 'PESAN DARI BALIK RUTAN KELAPA DUA',
          photoUrl: '/assets/aistudio/37885_0cbe75f6.jpg',
          photoFit: 'portrait-focus',
          photoFocusX: 0.66,
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          kineticBeats: [
            { at: 0.0, label: 'DITULIS TANGAN UNTUK JAJARAN', tone: 'gold', size: 'xl', hideIcon: true, sfx: 'news_hit' },
            { at: 0.36, label: 'MANTAN KAPOLRI PAMIT KE POLRI', tone: 'white', size: 'lg', hideIcon: true, sfx: 'kinetic_pop' },
            { at: 0.72, label: 'TEKEN NAMA "(PECATAN POLISI)"!', tone: 'red', size: 'xl', hideIcon: true, sfx: 'alert_ping' },
          ],
        },
        {
          sceneIndex: 2,
          headlineBadge: 'MINTA MAAF & TERIMA PTDH',
          heroProp: 'gavel_law',
          statLabel: 'PUTUSAN ETIK KKEP · 30 NOVEMBER 2026',
          photoUrl: '/assets/news/news_listyo_kkep_chair.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          centerFocus: true,
          kineticBeats: [
            { at: 0.0, label: 'MEMOHON MAAF KE SELURUH ANGGOTA', tone: 'white', size: 'lg', sfx: 'kinetic_pop' },
            { at: 0.38, label: 'PILIH IKHLAS DIHUKUM PTDH', tone: 'gold', size: 'xl', icon: 'gavel', sfx: 'stamp' },
            { at: 0.72, label: 'TANPA MENGAJUKAN BANDING!', tone: 'red', size: 'lg', sfx: 'boom' },
          ],
        },
        {
          sceneIndex: 3,
          headlineBadge: 'BUKAN PENGKHIANAT',
          heroProp: 'scroll',
          statLabel: 'PEGANG DOKTRIN SETYA HAPRABU',
          photoUrl: '/assets/news/news_listyo_propam_hearing.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          kineticBeats: [
            { at: 0.0, label: 'TIDAK AKAN KHIANAT SAMPAI MATI', tone: 'red', size: 'xl', sfx: 'boom' },
            { at: 0.38, label: 'SETIA PADA NEGARA & PIMPINAN', tone: 'gold', size: 'lg', sfx: 'kinetic_pop' },
            { at: 0.74, label: 'YAKIN ADA RENCANA TUHAN', tone: 'white', size: 'lg', sfx: 'alert_ping' },
          ],
        },
        {
          sceneIndex: 4,
          headlineBadge: 'PESAN PENUTUP SURAT',
          heroProp: 'gavel_law',
          statLabel: 'AMANAT TRI BRATA & CATUR PRASETYA',
          photoUrl: '/assets/news/news_listyo_dossier_gavel.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          centerFocus: true,
          kineticBeats: [
            { at: 0.0, label: 'JAGA TRI BRATA & CATUR PRASETYA', tone: 'gold', size: 'xl', sfx: 'kinetic_pop' },
            { at: 0.4, label: 'TITIP MARWAH KORPS BHAYANGKARA', tone: 'white', size: 'lg', sfx: 'alert_ping' },
            { at: 0.74, label: 'TANDA TANGAN BERLABEL KHUSUS', tone: 'red', size: 'lg', sfx: 'stamp' },
          ],
        },
        {
          sceneIndex: 5,
          headlineBadge: 'KESATRIA ATAU HUKUM?',
          heroProp: 'gavel_law',
          statLabel: 'SOROTAN PUBLIK ATAS SURAT LISTYO',
          photoUrl: '/assets/news/news_david_dossier_scale.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          centerFocus: true,
          kineticBeats: [
            { at: 0.0, label: 'APAKAH INI CUKUP MENJAWAB?', tone: 'gold', size: 'xl', sfx: 'alert_ping' },
            {
              at: 0.32,
              label: 'MENURUTMU BAGAIMANA?',
              tone: 'white',
              size: 'lg',
              choices: ['SIKAP KESATRIA TERIMA PTDH', 'USUT PROSES HUKUM SAMPAI TUNTAS!'],
              sfx: 'kinetic_pop',
            },
            {
              at: 0.74,
              label: 'TULIS A ATAU B DI KOMENTAR 👇',
              tone: 'pill-gold',
              size: 'lg',
              ctaStyle: 'open',
              sfx: 'news_hit',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'gibran-pensiun-wapres-10-miliar-mk',
    category: 'Berita Terkini · Hukum & APBN',
    name: 'PENSIUN WAPRES 10 MILIAR DIGUGAT?! Nasib Hak Gibran Usai Mundur',
    summary:
      'Hak pensiun dan fasilitas negara Gibran Rakabuming Raka usai mundur dari Wapres RI—yang diperkirakan pemohon mencapai hampir Rp10 miliar hingga usia 80 tahun—kini digugat ke Mahkamah Konstitusi (1 Des 2026).',
    baseDuration: 38.4,
    titleOptions: [
      'PENSIUN WAPRES 10 MILIAR DIGUGAT?! Nasib Hak Gibran Usai Mundur',
      'Gugatan MK: Hak Pensiun Gibran Bisa Tembus Rp10 Miliar dari Pajak?',
      'Pensiun Gibran Rp20 Juta/Bulan + Rumah Dinas Digugat! Cabut atau Bayar?',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...pensiun Wapres nyaris sepuluh miliar?! Hak pensiun Gibran Rakabuming usai mundur kini resmi dipermasalahkan dan digugat ke Mahkamah Konstitusi!

Mengacu Undang-Undang Tujuh Tahun tujuh puluh delapan, Wapres yang mundur tetap mendapat pensiun pokok sekitar dua puluh juta per bulan plus rumah dan mobil dinas.

Dalam sidang MK satu Desember, pemohon memperkirakan total pensiun pokok hingga usia delapan puluh tahun mendekati sepuluh miliar rupiah—belum termasuk fasilitasnya!

Para pemohon menilai pencalonan Gibran bermasalah secara administratif sehingga uang pajak buruh, guru, dan petani tak layak membiayai pensiunnya.

Menurutmu hak keuangan itu tetap wajib dibayar sesuai aturan atau harus dicabut demi menghemat—karena...`,
    scriptWithTitle: `Pensiun Wapres 10 Miliar Digugat?! Nasib Hak Gibran Usai Mundur

Pensiun Wapres nyaris sepuluh miliar?! Hak pensiun Gibran Rakabuming usai mundur kini resmi dipermasalahkan dan digugat ke Mahkamah Konstitusi!

Mengacu Undang-Undang Tujuh Tahun tujuh puluh delapan, Wapres yang mundur tetap mendapat pensiun pokok sekitar dua puluh juta per bulan plus rumah dan mobil dinas.

Dalam sidang MK satu Desember, pemohon memperkirakan total pensiun pokok hingga usia delapan puluh tahun mendekati sepuluh miliar rupiah—belum termasuk fasilitasnya!

Para pemohon menilai pencalonan Gibran bermasalah secara administratif sehingga uang pajak buruh, guru, dan petani tak layak membiayai pensiunnya.

Menurutmu hak keuangan itu tetap wajib dibayar sesuai aturan atau harus dicabut demi menghemat anggaran? Tulis pilihanmu di bawah!`,
    loopBridgeHint:
      'Penutup "...harus dicabut demi menghemat—karena..." menyambung langsung ke pembuka "...pensiun Wapres nyaris sepuluh miliar?!" bersama potret resmi Gibran.',
    voStylePrompt:
      'Bacakan dengan gaya presenter berita investigasi anggaran yang tajam, ritmis, dan menyentil nalar publik. Tekankan dengan artikulasi ekstra jelas angka nyaris sepuluh miliar rupiah, dua puluh juta per bulan, serta frasa uang pajak buruh, guru, dan petani agar terasa kontrasnya, lalu tutup dengan nada retoris yang memancing penonton langsung memilih di komentar.',
    publishKit: {
      ytTitleSuffix: '#Shorts #GibranRakabuming #PensiunWapres #MahkamahKonstitusi #APBN',
      ytDescription: `Hak pensiun dan fasilitas negara untuk mantan Wakil Presiden Gibran Rakabuming Raka setelah resmi mengundurkan diri menuai gugatan di Mahkamah Konstitusi (MK) pada sidang 1 Desember 2026.

Rincian hitungan & alasan gugatan pemohon:
1. Aturan UU No. 7 Tahun 1978: Wapres yang berhenti dengan hormat berhak memperoleh pensiun pokok 100% gaji pokok (±Rp20,16 juta/bulan), rumah kediaman layak, mobil dinas beserta pengemudi, serta jaminan kesehatan keluarga dan biaya rumah tangga.
2. Estimasi Nyaris Rp10 Miliar: Dalam sidang pendahuluan MK, pemohon Erna Ratnaningsih memperkirakan akumulasi pensiun pokok hingga usia 80 tahun bisa mendekati Rp10 miliar—angka itu belum termasuk pengadaan rumah dan tunjangan fasilitas seumur hidup.
3. Materi Gugatan MK: Pemohon mempersoalkan keabsahan syarat administrasi pencalonan sebelumnya dan meminta MK mencabut hak keuangan tersebut agar tidak membebani uang pajak rakyat.

Menurutmu hak pensiun tersebut tetap harus dibayar sesuai undang-undang atau dicabut? Tulis pilihan A atau B di komentar!`,
      ytTags:
        'pensiun gibran, uang pensiun wapres, gibran mundur, gugatan mk 10 miliar, uu 7 tahun 1978, fasilitas mantan wapres, berita politik, apbn, shorts berita',
      ytHashtags:
        '#Shorts #PensiunWapres #Gibran #MahkamahKonstitusi #NewsAiStory',
      fbReelsCaption: `PENSIUN WAPRES NYARIS RP10 MILIAR DIGUGAT KE MK?! ⚖️💸

Usai resmi mundur, hak pensiun Gibran Rakabuming (~Rp20 juta/bulan + rumah & mobil dinas berdasarkan UU 7/1978) diperkirakan mencapai nyaris Rp10 miliar hingga usia 80 tahun!

Pemohon meminta MK mencabut hak itu agar tak membebani uang pajak rakyat. Menurutmu bagaimana?
A. Bayar Sesuai Undang-Undang
B. Cabut Demi Hemat Anggaran!

Tulis pilihanmu di bawah! 👇`,
      fbReelsHashtags:
        '#PensiunWapres #GibranRakabuming #MahkamahKonstitusi #UangPajak #BeritaTerkini #NewsAiStory',
      coverOverlayText: 'PENSIUN WAPRES 10 MILIAR DIGUGAT?!',
      pinnedComment:
        'Berdasarkan UU No. 7/1978, mantan Wapres mendapat pensiun pokok ~Rp20 juta/bulan plus rumah, mobil dinas, dan kesehatan keluarga. Dalam sidang MK (1/12/2026), pemohon memperkirakan nilainya hampir Rp10 miliar hingga usia 80 tahun dan menggugat agar dicabut. Kamu pilih A (Bayar Sesuai Aturan) atau B (Cabut Demi Hemat Anggaran)? 👇',
      fbFeedPost: {
        hookAboveFold:
          'Hak pensiun Gibran Rakabuming usai mundur dari jabatan Wapres resmi digugat ke Mahkamah Konstitusi—totalnya diperkirakan bisa mendekati Rp10 miliar dari kas negara!',
        narrativeChronology: `Dalam sidang pemeriksaan pendahuluan di Mahkamah Konstitusi (MK) pada Selasa (1/12/2026), sejumlah pemohon termasuk Erna Ratnaningsih menggugat ketentuan hak keuangan dan fasilitas mantan pejabat tinggi negara setelah pengunduran diri Gibran Rakabuming Raka dari kursi Wakil Presiden RI.

Mengacu pada UU Nomor 7 Tahun 1978, mantan Wapres berhak atas pensiun pokok sebesar 100% gaji pokok terakhir (diperkirakan ±Rp20,16 juta per bulan), rumah kediaman yang layak beserta perlengkapannya, kendaraan dinas lengkap dengan pengemudi, biaya listrik-air-telepon, serta perawatan kesehatan sekeluarga.`,
        narrativeDebate: `Di hadapan majelis hakim konstitusi, pemohon menghitung apabila Gibran diberi umur panjang hingga 80 tahun, akumulasi uang pensiun pokoknya saja bisa mendekati angka Rp10 miliar—dan jumlah tersebut belum mencakup nilai rumah maupun seluruh fasilitas operasional lainnya.

Para pemohon menilai uang pajak rakyat dari pekerja, guru, dan petani tidak semestinya membiayai fasilitas seumur hidup apabila keabsahan syarat pencalonan pejabat yang bersangkutan dipersoalkan. Sebaliknya, secara hukum positif saat ini, ketentuan UU No. 7/1978 tetap berlaku selama belum dibatalkan MK.`,
        narrativeBullets: `Rincian Pensiun & Pokok Gugatan MK (1 Des 2026):
1. Pensiun Pokok UU 7/1978: ±Rp20,16 juta per bulan + rumah kediaman, mobil dinas, kesehatan, & biaya rumah tangga.
2. Estimasi Nyaris Rp10 Miliar: Kalkulasi pemohon hingga usia 80 tahun belum termasuk pengadaan rumah dan tunjangan lain.
3. Tuntutan di MK: Pemohon meminta hak pensiun dicabut demi menjaga keadilan anggaran dari pajak rakyat.`,
        closingCta:
          'Setelah resmi mundur dari kursi Wapres, menurutmu hak pensiun tersebut lebih tepat A (Tetap Dibayar Sesuai UU) atau B (Dicabut Demi Hemat Anggaran)? Tulis komentarmu di bawah!',
        hashtagsTopic: ['#PensiunWapres', '#GibranRakabuming', '#MahkamahKonstitusi', '#UU7Tahun1978'],
        hashtagsNational: ['#TransparansiAPBN', '#UangPajakRakyat', '#BeritaHukum'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Gugatan MK Hak Pensiun Wapres Rp10 Miliar',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Gavel Emblem',
        techniqueTags: ['News AiStory', 'Hukum & APBN'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Pensiun Wapres Nyaris Rp10 Miliar Digugat',
        shortTitle: 'Nasib Hak Gibran Usai Mundur',
        start: 2.8,
        end: 9.8,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...pensiun Wapres nyaris sepuluh miliar?! Hak pensiun Gibran Rakabuming usai mundur kini resmi dipermasalahkan dan digugat ke Mahkamah Konstitusi!',
        techniqueTitle: 'Kinetic Portrait Gibran + Seamless Loop Hook',
        techniqueTags: ['Kinetic Photo', 'Rp10 Miliar'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Rincian UU No. 7/1978: Pensiun & Fasilitas',
        shortTitle: 'Aturan Pensiun Usai Mundur Hormat',
        start: 9.8,
        end: 17.4,
        durationLabel: '00:09 – 00:17',
        voLine:
          'Mengacu Undang-Undang Tujuh Tahun tujuh puluh delapan, Wapres yang mundur tetap mendapat pensiun pokok sekitar dua puluh juta per bulan plus rumah dan mobil dinas.',
        techniqueTitle: 'Serah Surat Mundur ke MPR + Data UU 7/1978',
        techniqueTags: ['±Rp20 Juta/Bln', 'Rumah & Mobil'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Kalkulasi Pemohon Hingga Usia 80 Tahun',
        shortTitle: 'Beban Pajak Seumur Hidup',
        start: 17.4,
        end: 24.8,
        durationLabel: '00:17 – 00:24',
        voLine:
          'Dalam sidang MK satu Desember, pemohon memperkirakan total pensiun pokok hingga usia delapan puluh tahun mendekati sepuluh miliar rupiah—belum termasuk fasilitasnya!',
        techniqueTitle: 'Audit Anggaran Negara · Kalkulasi Rp10 Miliar',
        techniqueTags: ['Usia 80 Tahun', 'Rp10 Miliar'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Alasan Gugatan: Syarat Pencalonan & Pajak Rakyat',
        shortTitle: 'Soroti Syarat Pencalonan & Pajak',
        start: 24.8,
        end: 31.8,
        durationLabel: '00:24 – 00:31',
        voLine:
          'Para pemohon menilai pencalonan Gibran bermasalah secara administratif sehingga uang pajak buruh, guru, dan petani tak layak membiayai pensiunnya.',
        techniqueTitle: 'Berkas Uji Materiil & Palu Sidang MK',
        techniqueTags: ['Gugatan MK', 'Pajak Rakyat'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Pilihan Publik: Bayar Sesuai UU atau Cabut?',
        shortTitle: 'Putusan Uji Materiil Menanti',
        start: 31.8,
        end: 38.4,
        durationLabel: '00:31 – 00:38',
        voLine:
          'Menurutmu hak keuangan itu tetap wajib dibayar sesuai aturan atau harus dicabut demi menghemat—karena...',
        techniqueTitle: 'Boxed A/B Choice CTA + Seamless Loop',
        techniqueTags: ['Pilihan A / B', 'Hemat APBN'],
      },
    ],
    subtitles: [
      { start: 0.1, end: 2.7, text: 'Pensiun Wapres 10 Miliar Digugat?! Nasib Hak Gibran' },
      { start: 2.8, end: 6.2, text: '...pensiun Wapres nyaris sepuluh miliar?!' },
      { start: 6.2, end: 9.7, text: 'Hak pensiun Gibran usai mundur digugat ke MK!' },
      { start: 9.85, end: 13.6, text: 'Sesuai UU 7/1978, Wapres mendapat pensiun ±Rp20 juta/bulan' },
      { start: 13.6, end: 17.3, text: 'ditambah rumah kediaman, mobil dinas, dan kesehatan.' },
      { start: 17.45, end: 21.1, text: 'Pemohon menghitung pensiun pokok hingga usia 80 tahun' },
      { start: 21.1, end: 24.7, text: 'mencapai hampir Rp10 miliar, belum termasuk fasilitasnya!' },
      { start: 24.85, end: 28.3, text: 'Pemohon mempersoalkan syarat pencalonan di masa lalu' },
      { start: 28.3, end: 31.7, text: 'agar uang pajak rakyat tak membiayai pensiunnya.' },
      { start: 31.85, end: 35.1, text: 'Hak keuangan wajib dibayar sesuai aturan negara' },
      { start: 35.1, end: 38.4, text: 'atau harus dicabut demi menghemat—karena...' },
    ],
    soundCues: [
      { id: 'gbr10m-sfx-0', time: 0.1, type: 'news_hit' },
      { id: 'gbr10m-sfx-1a', time: 2.86, type: 'news_hit' },
      { id: 'gbr10m-sfx-1b', time: 5.4, type: 'cash_kaching' },
      { id: 'gbr10m-sfx-1c', time: 7.8, type: 'alert_ping' },
      { id: 'gbr10m-sfx-2a', time: 9.86, type: 'cash_kaching' },
      { id: 'gbr10m-sfx-2b', time: 12.7, type: 'kinetic_pop' },
      { id: 'gbr10m-sfx-2c', time: 15.3, type: 'coin_chime' },
      { id: 'gbr10m-sfx-3a', time: 17.46, type: 'counter_tick' },
      { id: 'gbr10m-sfx-3b', time: 20.1, type: 'cash_kaching' },
      { id: 'gbr10m-sfx-3c', time: 22.8, type: 'alert_ping' },
      { id: 'gbr10m-sfx-4a', time: 24.86, type: 'boom' },
      { id: 'gbr10m-sfx-4b', time: 27.5, type: 'cash_kaching' },
      { id: 'gbr10m-sfx-4c', time: 29.8, type: 'stamp' },
      { id: 'gbr10m-sfx-5a', time: 31.86, type: 'cash_kaching' },
      { id: 'gbr10m-sfx-5b', time: 33.9, type: 'alert_ping' },
      { id: 'gbr10m-sfx-5c', time: 36.6, type: 'kinetic_pop' },
    ],
    customVisual: {
      palette: 'crimson-news',
      bumperEmblem: 'scale',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      sourceAttribution: 'Sumber: RakyatPos (1 Des 2026)',
      kineticMode: true,
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'PENSIUN WAPRES 10 MILIAR?!',
          heroProp: 'breaking_mic',
          statLabel: 'GUGATAN HAK KEUANGAN GIBRAN · SIDANG MK 1 DES 2026',
          photoUrl: '/assets/news/news_gibran_official_wapres.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          kineticBeats: [
            { at: 0.0, label: 'RESMI DIGUGAT KE MK!', tone: 'gold', size: 'xl', hideIcon: true, sfx: 'news_hit' },
            { at: 0.36, label: 'DANA PAJAK RAKYAT DISOROT', tone: 'white', size: 'lg', hideIcon: true, sfx: 'kinetic_pop' },
            { at: 0.72, label: 'SIDANG PERDANA 1 DESEMBER', tone: 'red', size: 'lg', hideIcon: true, sfx: 'alert_ping' },
          ],
        },
        {
          sceneIndex: 2,
          headlineBadge: 'RINCIAN HAK KEUANGAN',
          heroProp: 'coins',
          statLabel: 'UU NO. 7 TAHUN 1978 · HAK MANTAN WAPRES',
          photoUrl: '/assets/news/news_gibran_resign_mpr.jpg',
          photoFit: 'contain-wide',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          kineticBeats: [
            { at: 0.0, label: 'PENSIUN POKOK ± RP 20 JUTA / BLN', tone: 'gold', size: 'xl', icon: 'rupiah', sfx: 'cash_kaching' },
            { at: 0.38, label: 'DITAMBAH RUMAH & MOBIL DINAS', tone: 'white', size: 'lg', sfx: 'kinetic_pop' },
            { at: 0.72, label: 'PLUS BIAYA KESEHATAN KELUARGA', tone: 'red', size: 'lg', sfx: 'coin_chime' },
          ],
        },
        {
          sceneIndex: 3,
          headlineBadge: 'HITUNGAN RP10 MILIAR',
          heroProp: 'coins',
          statLabel: 'KALKULASI PEMOHON HINGGA USIA 80 TAHUN',
          photoUrl: '/assets/news/news_isam_apbn_audit.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          centerFocus: true,
          kineticBeats: [
            { at: 0.0, label: 'DIHITUNG SAMPAI USIA 80 TAHUN', tone: 'white', size: 'lg', sfx: 'counter_tick' },
            { at: 0.36, label: 'TEMBUS HAMPIR RP 10 MILIAR!', tone: 'gold', size: 'xl', icon: 'rupiah', sfx: 'cash_kaching' },
            { at: 0.72, label: 'BELUM TERMASUK RUMAH & FASILITAS', tone: 'red', size: 'lg', sfx: 'alert_ping' },
          ],
        },
        {
          sceneIndex: 4,
          headlineBadge: 'ALASAN PEMOHON MK',
          heroProp: 'gavel_law',
          statLabel: 'SOROTI SYARAT JABATAN & UANG PAJAK RAKYAT',
          photoUrl: '/assets/news/news_listyo_dossier_gavel.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          centerFocus: true,
          kineticBeats: [
            { at: 0.0, label: 'GUGAT KEABSAHAN JABATAN AWAL', tone: 'red', size: 'xl', sfx: 'boom' },
            { at: 0.38, label: 'DANA BERASAL DARI PAJAK RAKYAT', tone: 'gold', size: 'xl', icon: 'rupiah', sfx: 'cash_kaching' },
            { at: 0.72, label: 'MINTA HAK PENSIUN DICABUT MK', tone: 'white', size: 'lg', sfx: 'stamp' },
          ],
        },
        {
          sceneIndex: 5,
          headlineBadge: 'HAK ATAU CABUT?',
          heroProp: 'gavel_law',
          statLabel: 'BAYAR SESUAI UU ATAU CABUT DEMI HEMAT ANGGARAN?',
          photoUrl: '/assets/news/news_wapres_mekanisme_konstitusi.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          centerFocus: true,
          kineticBeats: [
            { at: 0.0, label: 'UANG PAJAK RAKYAT DIPERTARUHKAN!', tone: 'gold', size: 'xl', icon: 'rupiah', sfx: 'cash_kaching' },
            {
              at: 0.32,
              label: 'MENURUTMU BAGAIMANA?',
              tone: 'white',
              size: 'lg',
              choices: ['BAYAR SESUAI UNDANG-UNDANG', 'CABUT DEMI HEMAT ANGGARAN!'],
              sfx: 'alert_ping',
            },
            {
              at: 0.74,
              label: 'TULIS A ATAU B DI KOMENTAR 👇',
              tone: 'pill-gold',
              size: 'lg',
              ctaStyle: 'open',
              sfx: 'kinetic_pop',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'anies-usul-voting-terbuka-wapres-mpr',
    category: 'Berita Terkini · Politik & MPR',
    name: 'WAPRES BUKAN MILIK PRIBADI! Anies Desak Voting Terbuka di MPR',
    summary:
      'Anies Baswedan mendesak MPR RI menerapkan voting terbuka dalam pemilihan Wakil Presiden karena suara anggota dewan adalah amanah rakyat, namun usulan ini ditolak Panitia Ad Hoc MPR Benny K. Harman.',
    baseDuration: 38.2,
    titleOptions: [
      'WAPRES BUKAN MILIK PRIBADI! Anies Desak Voting Terbuka di MPR',
      'Suara MPR Bukan Milik Pribadi! Anies Tuntut Pemilihan Wapres Terbuka',
      'Anies vs MPR Soal Voting Wapres: Pilih Transparan atau Tetap Rahasia?',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...suara di MPR bukan milik pribadi! Anies Baswedan mendesak pemilihan wakil presiden wajib lewat voting terbuka agar publik tahu siapa memilih siapa!

Anies mengingatkan jangan terkecoh dengan istilah sidang terbuka. Percuma siaran langsung bila suara tetap dicoblos diam-diam di balik kotak rahasia!

Menurutnya, bilik suara rahasia berlaku bagi warga biasa di TPS. Anggota DPR dan DPD membawa mandat rakyat sehingga rekam suaranya wajib terbuka!

Namun Panitia Ad Hoc MPR Benny K Harman tegas menolak usulan itu, menyebut voting parlemen tetap rahasia seperti pemilu guna mencegah tekanan politik.

Kalau menurutmu pemilihan wapres di MPR lebih baik lewat voting terbuka agar transparan atau tetap rahasia biar bebas tekanan—karena...`,
    scriptWithTitle: `Anies Usul Voting Terbuka Wapres! MPR Tolak Keras: Harus Rahasia?

Suara di MPR bukan milik pribadi! Anies Baswedan mendesak pemilihan wakil presiden wajib lewat voting terbuka agar publik tahu siapa memilih siapa!

Anies mengingatkan jangan terkecoh dengan istilah sidang terbuka. Percuma siaran langsung bila suara tetap dicoblos diam-diam di balik kotak rahasia!

Menurutnya, bilik suara rahasia berlaku bagi warga biasa di TPS. Anggota DPR dan DPD membawa mandat rakyat sehingga rekam suaranya wajib terbuka!

Namun Panitia Ad Hoc MPR Benny K Harman tegas menolak usulan itu, menyebut voting parlemen tetap rahasia seperti pemilu guna mencegah tekanan politik.

Kalau menurutmu pemilihan wapres di MPR lebih baik lewat voting terbuka agar transparan atau tetap rahasia biar bebas tekanan? Tulis pilihanmu di bawah!`,
    loopBridgeHint:
      'Penutup "...biar bebas tekanan—karena..." menyambung langsung ke pembuka "...suara di MPR bukan milik pribadi! Anies Baswedan..." bersama potret Anies.',
    voStylePrompt:
      'Bacakan dengan energi debat parlemen yang lugas, berkarisma, dan penuh penekanan argumen. Beri tekanan tegas pada seruan bukan milik pribadi dan pembedaan antara sidang terbuka dengan voting terbuka, hadirkan nada berimbang yang tetap menegangkan saat masuk penolakan Benny K Harman, lalu tutup dengan pertanyaan pilihan dua kubu yang mengundang komentar.',
    publishKit: {
      ytTitleSuffix: '#Shorts #AniesBaswedan #VotingTerbuka #WapresRI #MPRRI',
      ytDescription: `Usulan Anies Baswedan soal mekanisme pemilihan Wakil Presiden di MPR RI memicu perdebatan tajam antara kubu transparansi dan pendukung asas kerahasiaan parlemen.

Poin utama pernyataan & respons Senayan:
1. Desakan Voting Terbuka: Anies Baswedan menegaskan bahwa suara anggota DPR dan DPD di MPR bukan hak pribadi, melainkan mandat rakyat dari daerah pemilihan masing-masing.
2. Beda Sidang Terbuka vs Voting Terbuka: Menurut Anies, sidang yang disiarkan langsung tidak cukup bila hasil coblosan tetap disembunyikan dalam kotak suara rahasia.
3. Penolakan Panitia Ad Hoc MPR: Benny K. Harman menolak voting terbuka dan menegaskan pemilihan pemimpin di parlemen tetap menganut asas rahasia seperti TPS Pemilu agar anggota bebas dari tekanan.

Menurutmu pemilihan Wapres di MPR sebaiknya voting terbuka atau tetap rahasia? Tulis pilihan A atau B di komentar!`,
      ytTags:
        'anies baswedan, voting terbuka mpr, pemilihan wapres baru, benny k harman, mpr ri, suara rakyat, dpr dpd, berita politik, shorts berita',
      ytHashtags:
        '#Shorts #AniesBaswedan #MPRRI #WapresRI #VotingTerbuka #NewsAiStory',
      fbReelsCaption: `SUARA DI MPR BUKAN MILIK PRIBADI! 🏛️🗣️

Anies Baswedan mendesak pemilihan Wapres di MPR memakai voting terbuka agar rakyat tahu pilihan wakilnya. Tapi Panitia Ad Hoc MPR Benny K. Harman menolak tegas karena asas rahasia mencegah tekanan.

Kamu setuju yang mana:
A. Voting Terbuka (Rakyat Wajib Tahu!)
B. Voting Rahasia (Bebas Tekanan)

Tulis pilihanmu di bawah! 👇`,
      fbReelsHashtags:
        '#AniesBaswedan #MPRRI #WapresRI #VotingTerbuka #BeritaPolitik #NewsAiStory',
      coverOverlayText: 'WAPRES BUKAN MILIK PRIBADI!',
      pinnedComment:
        'Anies Baswedan mendesak voting terbuka pemilihan Wapres di MPR karena anggota dewan membawa mandat rakyat, sementara Benny K. Harman menolaknya demi menjaga kerahasiaan bebas tekanan. Kamu pilih A (Voting Terbuka) atau B (Voting Rahasia)? Tulis alasanmu di bawah! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Anies Baswedan melontarkan kritik tajam menjelang pemilihan Wakil Presiden di MPR: jangan terkecoh sidang terbuka jika votingnya tetap diam-diam!',
        narrativeChronology: `Mantan Gubernur DKI Jakarta Anies Baswedan mendorong Majelis Permusyawaratan Rakyat (MPR RI) menerapkan mekanisme pemungutan suara atau voting terbuka dalam agenda pemilihan Wakil Presiden pengganti.

Anies menekankan agar publik membedakan antara sidang terbuka yang disiarkan langsung dengan voting terbuka. Menurutnya, siaran sidang terbuka menjadi kurang bermakna bila para anggota parlemen tetap memasukkan suara secara rahasia sehingga konstituen tidak pernah tahu siapa memilih siapa.`,
        narrativeDebate: `Menurut Anies, asas kerahasiaan di bilik suara Pemilu hanya ditujukan untuk melindungi warga negara biasa. Sebaliknya, anggota DPR dan DPD di MPR hadir sebagai pemegang mandat publik sehingga rekam jejak suara mereka wajib dipertanggungjawabkan secara transparan.

Namun usulan tersebut langsung ditolak Ketua Pelaksana Harian Panitia Ad Hoc MPR Benny K. Harman. Politisi Partai Demokrat itu menegaskan mekanisme voting di parlemen tetap harus rahasia sebagaimana TPS Pemilu agar wakil rakyat terbebas dari tekanan politik.`,
        narrativeBullets: `Dua Pandangan Soal Voting Wapres di MPR:
1. Usulan Anies Baswedan: Suara di MPR adalah titipan rakyat, wajib voting terbuka agar publik tahu pilihan tiap anggota dewan.
2. Sikap Benny K. Harman (Ad Hoc MPR): Voting harus tetap rahasia seperti Pemilu untuk melindungi pemilih dari tekanan.
3. Pertaruhan Akuntabilitas: Publik terbelah antara menuntut transparansi wakil rakyat atau menjaga independensi suara parlemen.`,
        closingCta:
          'Untuk pemilihan Wapres oleh MPR RI nanti, kamu lebih setuju A (Voting Terbuka agar rakyat tahu) atau B (Voting Rahasia agar bebas tekanan)? Tulis komentarmu di bawah!',
        hashtagsTopic: ['#AniesBaswedan', '#VotingTerbuka', '#MPRRI', '#WapresRI'],
        hashtagsNational: ['#PolitikIndonesia', '#TransparansiParlemen', '#Senayan'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Usulan Voting Terbuka Anies untuk Pemilihan Wapres',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Gavel Emblem',
        techniqueTags: ['News AiStory', 'Politik & MPR'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Wapres Bukan Milik Pribadi',
        shortTitle: 'Desakan Voting Terbuka di MPR',
        start: 2.8,
        end: 9.8,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...suara di MPR bukan milik pribadi! Anies Baswedan mendesak pemilihan wakil presiden wajib lewat voting terbuka agar publik tahu siapa memilih siapa!',
        techniqueTitle: 'Kinetic Portrait Anies Baswedan + Seamless Loop',
        techniqueTags: ['Kinetic Photo', 'Voting Terbuka'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Jangan Terkecoh Sidang Terbuka',
        shortTitle: 'Sidang Terbuka vs Voting Terbuka',
        start: 9.8,
        end: 17.2,
        durationLabel: '00:09 – 00:17',
        voLine:
          'Anies mengingatkan jangan terkecoh dengan istilah sidang terbuka. Percuma siaran langsung bila suara tetap dicoblos diam-diam di balik kotak rahasia!',
        techniqueTitle: 'Ruang Paripurna MPR · Sorotan Kotak Suara',
        techniqueTags: ['MPR RI', 'Transparansi'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Mandat Rakyat Bukan Bilik TPS Pribadi',
        shortTitle: 'Beda Pemilu Rakyat & Wakil Rakyat',
        start: 17.2,
        end: 24.8,
        durationLabel: '00:17 – 00:24',
        voLine:
          'Menurutnya, bilik suara rahasia berlaku bagi warga biasa di TPS. Anggota DPR dan DPD membawa mandat rakyat sehingga rekam suaranya wajib terbuka!',
        techniqueTitle: 'Mandat Konstituen DPR & DPD',
        techniqueTags: ['Mandat Rakyat', 'Rekam Suara'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Penolakan Tegas Benny K. Harman',
        shortTitle: 'Respons Panitia Ad Hoc MPR',
        start: 24.8,
        end: 31.8,
        durationLabel: '00:24 – 00:31',
        voLine:
          'Namun Panitia Ad Hoc MPR Benny K Harman tegas menolak usulan itu, menyebut voting parlemen tetap rahasia seperti pemilu guna mencegah tekanan politik.',
        techniqueTitle: 'Pernyataan Benny K. Harman · Ad Hoc MPR',
        techniqueTags: ['Benny K Harman', 'Voting Rahasia'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Pilihan Publik: Terbuka atau Rahasia?',
        shortTitle: 'Transparansi vs Kerahasiaan',
        start: 31.8,
        end: 38.2,
        durationLabel: '00:31 – 00:38',
        voLine:
          'Kalau menurutmu pemilihan wapres di MPR lebih baik lewat voting terbuka agar transparan atau tetap rahasia biar bebas tekanan—karena...',
        techniqueTitle: 'Boxed A/B Choice CTA + Seamless Loop',
        techniqueTags: ['Pilihan A / B', 'Pertanyaan Terbuka'],
      },
    ],
    subtitles: [
      { start: 0.1, end: 2.7, text: 'Anies Usul Voting Terbuka Wapres! MPR Menolak?' },
      { start: 2.8, end: 6.2, text: '...suara di MPR bukan milik pribadi!' },
      { start: 6.2, end: 9.7, text: 'Anies desak pemilihan wapres lewat voting terbuka.' },
      { start: 9.85, end: 13.5, text: 'Jangan terkecoh dengan istilah sidang terbuka,' },
      { start: 13.5, end: 17.1, text: 'percuma siaran langsung jika suara tetap diam-diam.' },
      { start: 17.25, end: 21.0, text: 'Bilik suara rahasia hanya untuk warga biasa di TPS.' },
      { start: 21.0, end: 24.7, text: 'Anggota DPR & DPD membawa mandat suara rakyat.' },
      { start: 24.85, end: 28.3, text: 'Namun Benny K Harman tegas menolak usulan tersebut,' },
      { start: 28.3, end: 31.7, text: 'menyebut voting parlemen tetap rahasia cegah tekanan.' },
      { start: 31.85, end: 34.9, text: 'Menurutmu pilih voting terbuka agar transparan' },
      { start: 34.9, end: 38.2, text: 'atau tetap rahasia biar bebas tekanan—karena...' },
    ],
    soundCues: [
      { id: 'anies-sfx-0', time: 0.1, type: 'news_hit' },
      { id: 'anies-sfx-1a', time: 2.86, type: 'news_hit' },
      { id: 'anies-sfx-1b', time: 5.4, type: 'kinetic_pop' },
      { id: 'anies-sfx-1c', time: 7.8, type: 'alert_ping' },
      { id: 'anies-sfx-2a', time: 9.86, type: 'riser_whoosh' },
      { id: 'anies-sfx-2b', time: 12.6, type: 'kinetic_pop' },
      { id: 'anies-sfx-2c', time: 15.1, type: 'stamp' },
      { id: 'anies-sfx-3a', time: 17.26, type: 'paper_flip' },
      { id: 'anies-sfx-3b', time: 20.1, type: 'kinetic_pop' },
      { id: 'anies-sfx-3c', time: 22.7, type: 'alert_ping' },
      { id: 'anies-sfx-4a', time: 24.86, type: 'boom' },
      { id: 'anies-sfx-4b', time: 27.4, type: 'kinetic_pop' },
      { id: 'anies-sfx-4c', time: 29.8, type: 'stamp' },
      { id: 'anies-sfx-5a', time: 31.86, type: 'news_hit' },
      { id: 'anies-sfx-5b', time: 33.9, type: 'alert_ping' },
      { id: 'anies-sfx-5c', time: 36.5, type: 'kinetic_pop' },
    ],
    customVisual: {
      palette: 'crimson-news',
      bumperEmblem: 'gavel',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      sourceAttribution: 'Sumber: YouTube TVAsuransi (1 Des 2026)',
      kineticMode: true,
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'WAPRES BUKAN MILIK PRIBADI',
          heroProp: 'breaking_mic',
          statLabel: 'ANIES BASWEDAN · DESAK VOTING TERBUKA WAPRES MPR',
          photoUrl: '/assets/news/news_anies_voting_terbuka.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          kineticBeats: [
            { at: 0.0, label: 'ANIES BASWEDAN BUKA SUARA', tone: 'gold', size: 'xl', hideIcon: true, sfx: 'news_hit' },
            { at: 0.36, label: 'TOLAK PEMILIHAN TERTUTUP MPR', tone: 'white', size: 'lg', hideIcon: true, sfx: 'kinetic_pop' },
            { at: 0.72, label: 'PUBLIK WAJIB TAHU PILIHANNYA', tone: 'red', size: 'lg', hideIcon: true, sfx: 'alert_ping' },
          ],
        },
        {
          sceneIndex: 2,
          headlineBadge: 'JANGAN TERTUKAR',
          heroProp: 'gavel_law',
          statLabel: 'BEDAKAN SIDANG TERBUKA DAN VOTING TERBUKA',
          photoUrl: '/assets/news/news_wapres_mpr_hall.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          centerFocus: true,
          kineticBeats: [
            { at: 0.0, label: 'SIARAN LANGSUNG SAJA PERCUMA', tone: 'white', size: 'lg', sfx: 'riser_whoosh' },
            { at: 0.36, label: 'JIKA SUARA TETAP DIAM-DIAM', tone: 'gold', size: 'xl', sfx: 'kinetic_pop' },
            { at: 0.72, label: 'DI BALIK KOTAK RAHASIA!', tone: 'red', size: 'xl', sfx: 'stamp' },
          ],
        },
        {
          sceneIndex: 3,
          headlineBadge: 'MANDAT KONSTITUEN',
          heroProp: 'scroll',
          statLabel: 'ANGGOTA DPR & DPD MEMBAWA SUARA TITIPAN RAKYAT',
          photoUrl: '/assets/news/news_wapres_mekanisme_konstitusi.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          centerFocus: true,
          kineticBeats: [
            { at: 0.0, label: 'RAHASIA HANYA UNTUK WARGA TPS', tone: 'white', size: 'lg', sfx: 'paper_flip' },
            { at: 0.36, label: 'DPR & DPD BAWA AMANAH RAKYAT', tone: 'gold', size: 'xl', sfx: 'kinetic_pop' },
            { at: 0.72, label: 'CATATAN SUARA HARUS TRANSPARAN', tone: 'red', size: 'lg', sfx: 'alert_ping' },
          ],
        },
        {
          sceneIndex: 4,
          headlineBadge: 'PENOLAKAN SENAYAN',
          heroProp: 'gavel_law',
          statLabel: 'BENNY K HARMAN · PANITIA AD HOC MPR RI',
          photoUrl: '/assets/news/news_benny_harman_mpr.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          kineticBeats: [
            { at: 0.0, label: 'BENNY K HARMAN TEGAS MENOLAK', tone: 'red', size: 'xl', sfx: 'boom' },
            { at: 0.36, label: 'TEGASKAN VOTING TETAP RAHASIA', tone: 'white', size: 'lg', sfx: 'kinetic_pop' },
            { at: 0.72, label: 'SEBUT CEGAH TEKANAN POLITIK', tone: 'gold', size: 'lg', sfx: 'stamp' },
          ],
        },
        {
          sceneIndex: 5,
          headlineBadge: 'SIKAP RAKYAT',
          heroProp: 'gavel_law',
          statLabel: 'VOTING TERBUKA ATAU VOTING RAHASIA?',
          photoUrl: '/assets/news/news_wapres_mpr_hall.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          centerFocus: true,
          kineticBeats: [
            { at: 0.0, label: 'DUA KUBU BEDA PANDANGAN!', tone: 'gold', size: 'xl', sfx: 'news_hit' },
            {
              at: 0.32,
              label: 'PILIH MANA UNTUK MPR?',
              tone: 'white',
              size: 'lg',
              choices: ['VOTING TERBUKA (TRANSPARAN)', 'VOTING RAHASIA (BEBAS TEKANAN)'],
              sfx: 'alert_ping',
            },
            {
              at: 0.74,
              label: 'TULIS A ATAU B DI KOMENTAR 👇',
              tone: 'pill-gold',
              size: 'lg',
              ctaStyle: 'open',
              sfx: 'kinetic_pop',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'mpr-anggaran-54-miliar-wapres',
    category: 'Berita Terkini · Politik & Anggaran',
    name: '54 MILIAR CUMA PILIH WAPRES?! MPR Buka Suara Soal Biaya Paripurna',
    summary:
      'Ketua MPR RI Ahmad Muzani menjelaskan alokasi anggaran Rp54 miliar untuk sidang paripurna pemilihan wakil presiden baru pada 10–11 Desember 2026, mengklaim Rp20 miliar pos verifikasi luar negeri tidak terpakai dan membantah sewa 700 kamar hotel mewah.',
    baseDuration: 37.6,
    titleOptions: [
      '54 MILIAR CUMA PILIH WAPRES?! MPR Buka Suara Soal Biaya Paripurna',
      'Anggaran Pemilihan Wapres Rp54 Miliar Disorot! Rp20 Miliar Batal Dipakai?',
      'Sisa Rp34 Miliar untuk Sidang Wapres 2 Hari, Wajar atau Perlu Audit BPK?',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...lima puluh empat miliar hanya untuk memilih satu wapres?! Ketua MPR Ahmad Muzani akhirnya angkat bicara soal rincian anggaran sidang pemilihan wakil presiden yang bikin publik terkejut!

Jika dibagi rata untuk tujuh ratus tiga puluh dua anggota MPR, angkanya hampir tembus tujuh puluh empat juta rupiah per orang untuk agenda dua hari di Senayan!

Muzani mengklaim sekitar dua puluh miliar rupiah untuk verifikasi pendidikan di luar negeri tidak terpakai, dan membantah penyewaan tujuh ratus kamar hotel mewah.

Dua kandidat pengganti yakni Mentan Andi Amran Sulaiman dan Menko Sugiono dijadwalkan mengikuti pemungutan suara paripurna MPR pada sebelas Desember nanti.

Artinya masih ada sisa sekitar tiga puluh empat miliar untuk sidang dua hari itu. Menurutmu wajar untuk tugas negara atau BPK wajib turun mengaudit—karena...`,
    scriptWithTitle: `54 MILIAR CUMA PILIH WAPRES?! MPR Buka Suara Soal Biaya Paripurna

Lima puluh empat miliar hanya untuk memilih satu wapres?! Ketua MPR Ahmad Muzani akhirnya angkat bicara soal rincian anggaran sidang pemilihan wakil presiden yang bikin publik terkejut!

Jika dibagi rata untuk tujuh ratus tiga puluh dua anggota MPR, angkanya hampir tembus tujuh puluh empat juta rupiah per orang untuk agenda dua hari di Senayan!

Muzani mengklaim sekitar dua puluh miliar rupiah untuk verifikasi pendidikan di luar negeri tidak terpakai, dan membantah penyewaan tujuh ratus kamar hotel mewah.

Dua kandidat pengganti yakni Mentan Andi Amran Sulaiman dan Menko Sugiono dijadwalkan mengikuti pemungutan suara paripurna MPR pada sebelas Desember nanti.

Artinya masih ada sisa sekitar tiga puluh empat miliar untuk sidang dua hari itu. Menurutmu wajar untuk tugas negara atau BPK wajib turun mengaudit? Tulis pendapatmu di bawah!`,
    loopBridgeHint:
      'Penutup "...atau BPK wajib turun mengaudit—karena..." menyambung langsung ke pembuka "...lima puluh empat miliar hanya untuk memilih satu wapres?!" bersama foto Ketua MPR Ahmad Muzani.',
    publishKit: {
      ytTitleSuffix: '#Shorts #MPR #Anggaran54Miliar #AhmadMuzani #PolitikIndonesia',
      ytDescription: `Sorotan publik mengarah ke Kompleks Parlemen Senayan setelah Ketua MPR RI Ahmad Muzani menjelaskan alokasi anggaran sekitar Rp54 miliar untuk rangkaian Sidang Paripurna pemilihan Wakil Presiden pengganti sisa masa jabatan 2024–2029 pada 10–11 Desember 2026.

Rincian fakta yang diungkap MPR & hitungan publik:
1. Anggaran Awal Rp54 Miliar: Jika dibagi rata untuk sekitar 732 anggota MPR (DPR + DPD), angkanya setara ±Rp74 juta per orang untuk agenda 2 hari di Senayan.
2. Klaim Rp20 Miliar Tidak Terpakai: Muzani menyebut pos ~Rp20 miliar sebelumnya disiapkan untuk verifikasi pendidikan kandidat ke luar negeri apabila dibutuhkan, namun batal terpakai karena seluruh verifikasi dilakukan di dalam negeri.
3. Bantahan Hotel Mewah: Pimpinan MPR membantah kabar penyewaan 700 kamar hotel bintang 4 dan 5 di sekitar Senayan bagi para anggota.
4. Sisa Rp34 Miliar: Setelah dikurangi pos Rp20 miliar yang tidak terpakai, publik mempertanyakan rincian sisa Rp34 miliar jelang pemungutan suara kandidat Andi Amran Sulaiman vs Sugiono pada 11 Desember 2026.

Menurutmu anggaran ini wajar untuk agenda konstitusi atau BPK wajib melakukan audit terbuka? Tulis pendapatmu di komentar!`,
      ytTags:
        'anggaran mpr 54 miliar, pemilihan wapres baru, ahmad muzani, mpr ri, andi amran sulaiman, sugiono, sidang paripurna mpr, audit bpk, berita politik, shorts berita',
      ytHashtags:
        '#Shorts #MPR #AnggaranNegara #AhmadMuzani #WapresRI #NewsAiStory',
      fbReelsCaption: `Rp54 Miliar hanya untuk memilih satu Wapres dalam sidang 2 hari?! 🏛️💸

Ketua MPR RI Ahmad Muzani menjelaskan pos sekitar Rp20 miliar untuk verifikasi luar negeri tidak terpakai dan membantah sewa 700 hotel mewah. Tapi jika dihitung ulang, masih tersisa Rp34 miliar untuk Paripurna 11 Desember nanti (Amran vs Sugiono).

Menurutmu biaya sebesar ini wajar untuk agenda konstitusi atau wajib diaudit BPK secara terbuka? Tulis komentarmu di bawah! 👇`,
      fbReelsHashtags:
        '#MPRRI #Anggaran54Miliar #AhmadMuzani #WapresRI #TransparansiAnggaran #NewsAiStory',
      coverOverlayText: '54 MILIAR CUMA PILIH WAPRES?!',
      pinnedComment:
        'Ketua MPR Ahmad Muzani menyebut anggaran Rp54 miliar untuk sidang pemilihan Wapres (10–11 Des) tidak memakai pos verifikasi luar negeri Rp20 miliar dan membantah sewa 700 kamar hotel. Artinya tersisa Rp34 miliar—menurutmu wajar untuk agenda kenegaraan atau perlu diaudit BPK secara terbuka? Tulis pendapatmu! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Anggaran Rp54 miliar untuk pemilihan Wakil Presiden baru oleh MPR RI memicu tanda tanya besar—ke mana larinya sisa Rp34 miliar jika Rp20 miliar diklaim tak terpakai?',
        narrativeChronology: `Ketua MPR RI Ahmad Muzani pada Selasa (1/12/2026) memberikan penjelasan terbuka di Kompleks Parlemen Senayan terkait sorotan publik atas anggaran sekitar Rp54 miliar untuk agenda Sidang Paripurna pemilihan Wakil Presiden pengganti sisa masa jabatan 2024–2029 pada 10–11 Desember 2026.

Muzani menyatakan bahwa dalam pagu tersebut terdapat sekitar Rp20 miliar yang awalnya disiapkan untuk verifikasi riwayat pendidikan kandidat apabila harus mengecek berkas di luar negeri. Karena seluruh proses verifikasi tuntas di dalam negeri, pos Rp20 miliar itu diklaim tidak digunakan.

Pimpinan MPR juga membantah keras tudingan adanya penyewaan lebih dari 700 kamar hotel bintang 4 dan 5 di kawasan Senayan bagi sekitar 732 anggota MPR.`,
        narrativeDebate: `Meski demikian, kalkulasi warganet memicu perdebatan tajam: apabila pagu awal Rp54 miliar dibagi untuk 732 anggota MPR, nilainya setara hampir Rp74 juta per orang untuk agenda dua hari.

Bahkan setelah dikurangi Rp20 miliar yang disebut tidak terpakai, masih tersisa Rp34 miliar menjelang pemungutan suara antara Andi Amran Sulaiman dan Sugiono pada 11 Desember nanti. Publik pun terbelah: sebagian menilai sidang paripurna konstitusional memang menuntut dukungan logistik dan pengamanan besar, sementara pihak lain menuntut rincian per pos dan audit terbuka dari BPK.`,
        narrativeBullets: `Rincian Angka Anggaran Pemilihan Wapres MPR (10–11 Des 2026):
1. Pagu Awal Rp54 Miliar: Setara ±Rp74 juta per anggota MPR jika dibagi 732 orang.
2. Pos Rp20 Miliar Diklaim Tak Terpakai: Anggaran verifikasi berkas luar negeri tidak digunakan.
3. Sisa Rp34 Miliar Disorot: Publik menuntut transparansi rincian rapat 2 hari dan kesiapan voting Amran vs Sugiono.`,
        closingCta:
          'Menurutmu sisa anggaran Rp34 miliar untuk Sidang Paripurna pemilihan Wapres itu wajar sebagai biaya konstitusi atau BPK wajib turun melakukan audit terbuka? Tulis komentarmu di bawah!',
        hashtagsTopic: ['#MPRRI', '#Anggaran54Miliar', '#AhmadMuzani', '#WapresRI'],
        hashtagsNational: ['#TransparansiAPBN', '#BeritaPolitik', '#Senayan'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Klarifikasi Anggaran Rp54 Miliar Pemilihan Wapres',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & MPR Emblem',
        techniqueTags: ['News AiStory', 'Politik & Anggaran'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Anggaran Rp54 Miliar untuk Memilih 1 Wapres',
        shortTitle: 'Klarifikasi Ketua MPR di Senayan',
        start: 2.8,
        end: 9.6,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...lima puluh empat miliar hanya untuk memilih satu wapres?! Ketua MPR Ahmad Muzani akhirnya angkat bicara soal rincian anggaran sidang pemilihan wakil presiden yang bikin publik terkejut!',
        techniqueTitle: 'Kinetic Photo Ketua MPR Ahmad Muzani + Loop Anchor',
        techniqueTags: ['Kinetic Photo', 'Rp54 Miliar'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Hitungan Publik: ±Rp74 Juta per Anggota MPR',
        shortTitle: '732 Anggota Parlemen Senayan',
        start: 9.6,
        end: 16.8,
        durationLabel: '00:09 – 00:16',
        voLine:
          'Jika dibagi rata untuk tujuh ratus tiga puluh dua anggota MPR, angkanya hampir tembus tujuh puluh empat juta rupiah per orang untuk agenda dua hari di Senayan!',
        techniqueTitle: 'Ruang Sidang MPR + Kalkulasi Biaya 2 Hari',
        techniqueTags: ['732 Anggota', '2 Hari Sidang'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Klarifikasi Muzani: Rp20 Miliar Tak Terpakai & Bantah Hotel',
        shortTitle: 'Bantahan Soal Pos Biaya',
        start: 16.8,
        end: 24.4,
        durationLabel: '00:16 – 00:24',
        voLine:
          'Muzani mengklaim sekitar dua puluh miliar rupiah untuk verifikasi pendidikan di luar negeri tidak terpakai, dan membantah penyewaan tujuh ratus kamar hotel mewah.',
        techniqueTitle: 'Pernyataan Senayan & Bantahan 700 Hotel',
        techniqueTags: ['Klarifikasi MPR', 'Rp20 Miliar'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Amran vs Sugiono ke Pemungutan Suara 11 Desember',
        shortTitle: 'Tahapan Menuju Paripurna',
        start: 24.4,
        end: 31.2,
        durationLabel: '00:24 – 00:31',
        voLine:
          'Dua kandidat pengganti yakni Mentan Andi Amran Sulaiman dan Menko Sugiono dijadwalkan mengikuti pemungutan suara paripurna MPR pada sebelas Desember nanti.',
        techniqueTitle: 'Kandidat Wapres Paripurna 11 Desember 2026',
        techniqueTags: ['Amran & Sugiono', '11 Desember'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Sisa Rp34 Miliar: Wajar atau Audit BPK?',
        shortTitle: 'Wajar atau Audit Terbuka?',
        start: 31.2,
        end: 37.6,
        durationLabel: '00:31 – 00:37',
        voLine:
          'Artinya masih ada sisa sekitar tiga puluh empat miliar untuk sidang dua hari itu. Menurutmu wajar untuk tugas negara atau BPK wajib turun mengaudit—karena...',
        techniqueTitle: 'Open-Ended Punchline CTA + Seamless Loop',
        techniqueTags: ['Sisa Rp34 Miliar', 'Pertanyaan Terbuka'],
      },
    ],
    subtitles: [
      { start: 0.1, end: 2.7, text: '54 Miliar Cuma Pilih Wapres?! MPR Buka Suara' },
      { start: 2.8, end: 6.1, text: '...lima puluh empat miliar hanya untuk memilih satu wapres?!' },
      { start: 6.1, end: 9.5, text: 'Ketua MPR Ahmad Muzani jelaskan rincian anggaran sidang pemilihan wapres.' },
      { start: 9.65, end: 13.2, text: 'Jika dibagi rata untuk 732 anggota MPR di Senayan,' },
      { start: 13.2, end: 16.7, text: 'nilainya hampir tembus Rp74 juta per orang untuk agenda 2 hari!' },
      { start: 16.85, end: 20.6, text: 'Muzani mengklaim Rp20 miliar untuk verifikasi luar negeri tidak terpakai,' },
      { start: 20.6, end: 24.3, text: 'serta membantah kabar penyewaan 700 kamar hotel mewah.' },
      { start: 24.45, end: 27.8, text: 'Andi Amran Sulaiman dan Menko Sugiono telah lolos verifikasi' },
      { start: 27.8, end: 31.1, text: 'menuju pemungutan suara paripurna MPR pada 11 Desember nanti.' },
      { start: 31.25, end: 34.4, text: 'Masih ada sisa Rp34 miliar untuk sidang dua hari tersebut.' },
      { start: 34.4, end: 37.6, text: 'Wajar untuk tugas negara atau BPK wajib mengaudit—karena...' },
    ],
    soundCues: [
      { id: 'mpr54-sfx-0', time: 0.1, type: 'news_hit' },
      { id: 'mpr54-sfx-1a', time: 2.86, type: 'cash_kaching' },
      { id: 'mpr54-sfx-1b', time: 5.1, type: 'kinetic_pop' },
      { id: 'mpr54-sfx-1c', time: 7.4, type: 'news_hit' },
      { id: 'mpr54-sfx-2a', time: 9.66, type: 'counter_tick' },
      { id: 'mpr54-sfx-2b', time: 12.2, type: 'cash_kaching' },
      { id: 'mpr54-sfx-2c', time: 14.8, type: 'kinetic_pop' },
      { id: 'mpr54-sfx-3a', time: 16.86, type: 'coin_chime' },
      { id: 'mpr54-sfx-3b', time: 19.4, type: 'kinetic_pop' },
      { id: 'mpr54-sfx-3c', time: 22.0, type: 'stamp' },
      { id: 'mpr54-sfx-4a', time: 24.46, type: 'riser_whoosh' },
      { id: 'mpr54-sfx-4b', time: 26.8, type: 'kinetic_pop' },
      { id: 'mpr54-sfx-4c', time: 29.1, type: 'news_hit' },
      { id: 'mpr54-sfx-5a', time: 31.26, type: 'cash_kaching' },
      { id: 'mpr54-sfx-5b', time: 33.5, type: 'alert_ping' },
      { id: 'mpr54-sfx-5c', time: 35.8, type: 'kinetic_pop' },
    ],
    customVisual: {
      palette: 'crimson-news',
      bumperEmblem: 'gavel',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      sourceAttribution: 'Sumber: CNN Indonesia (1 Des 2026)',
      kineticMode: true,
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'ANGGARAN 54 MILIAR',
          heroProp: 'breaking_mic',
          statLabel: 'KETUA MPR AHMAD MUZANI · SENAYAN 1 DESEMBER 2026',
          photoUrl: '/assets/news/news_mpr_konferensi_54m.jpg',
          photoFit: 'contain-wide',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          kineticBeats: [
            { at: 0.0, label: 'CUMA BUAT PILIH SATU WAPRES?!', tone: 'gold', size: 'xl', hideIcon: true, sfx: 'cash_kaching' },
            { at: 0.35, label: 'AHMAD MUZANI ANGKAT BICARA', tone: 'white', size: 'lg', hideIcon: true, sfx: 'kinetic_pop' },
            { at: 0.7, label: 'RINCIAN DANA BIKIN PUBLIK KAGET', tone: 'red', size: 'lg', hideIcon: true, sfx: 'news_hit' },
          ],
        },
        {
          sceneIndex: 2,
          headlineBadge: 'HITUNGAN PER ORANG',
          heroProp: 'gavel_law',
          statLabel: '732 ANGGOTA MPR · SETARA ±RP74 JUTA PER ORANG',
          photoUrl: '/assets/news/news_wapres_mpr_hall.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          centerFocus: true,
          kineticBeats: [
            { at: 0.0, label: 'DIBAGI RATA 732 WAKIL RAKYAT', tone: 'white', size: 'lg', sfx: 'counter_tick' },
            { at: 0.36, label: 'TEMBUS ± RP 74 JUTA PER ORANG', tone: 'gold', size: 'xl', icon: 'rupiah', sfx: 'cash_kaching' },
            { at: 0.72, label: 'UNTUK AGENDA DUA HARI SAJA', tone: 'red', size: 'lg', sfx: 'kinetic_pop' },
          ],
        },
        {
          sceneIndex: 3,
          headlineBadge: 'KLARIFIKASI MUZANI',
          heroProp: 'breaking_mic',
          statLabel: 'RP20 MILIAR VERIFIKASI LUAR NEGERI TAK TERPAKAI',
          photoUrl: '/assets/news/news_muzani_ketua_mpr.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          kineticBeats: [
            { at: 0.0, label: 'RP 20 MILIAR VERIFIKASI LUAR NEGERI', tone: 'gold', size: 'lg', icon: 'rupiah', sfx: 'coin_chime' },
            { at: 0.36, label: 'DIKLAIM TAK JADI DIGUNAKAN', tone: 'white', size: 'lg', sfx: 'kinetic_pop' },
            { at: 0.7, label: 'BANTAH SEWA 700 HOTEL MEWAH', tone: 'red', size: 'lg', sfx: 'stamp' },
          ],
        },
        {
          sceneIndex: 4,
          headlineBadge: 'DUA KANDIDAT WAPRES',
          heroProp: 'gavel_law',
          statLabel: 'ANDI AMRAN SULAIMAN VS SUGIONO · PARIPURNA MPR',
          photoUrl: '/assets/news/news_wapres_duel_serious.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          kineticBeats: [
            { at: 0.0, label: 'MENTAN AMRAN VS MENKO SUGIONO', tone: 'white', size: 'lg', sfx: 'riser_whoosh' },
            { at: 0.36, label: 'SIAP IKUT PEMUNGUTAN SUARA', tone: 'gold', size: 'lg', sfx: 'kinetic_pop' },
            { at: 0.7, label: 'PENENTUAN FINAL 11 DESEMBER', tone: 'pill-gold', size: 'lg', sfx: 'news_hit' },
          ],
        },
        {
          sceneIndex: 5,
          headlineBadge: 'SISA ANGGARAN',
          heroProp: 'mpr_54m_punchline_cta',
          statLabel: 'SISA RP34 MILIAR · WAJAR ATAU PERLU AUDIT BPK?',
          photoUrl: '/assets/news/news_isam_apbn_audit.jpg',
          layoutMode: 'photo-hero',
          hideBottomSubtitle: true,
          centerFocus: true,
          kineticBeats: [
            { at: 0.0, label: 'MASIH ADA RP 34 MILIAR LAGI!', tone: 'gold', size: 'xl', icon: 'rupiah', sfx: 'cash_kaching' },
            {
              at: 0.34,
              label: 'MENURUTMU BAGAIMANA?',
              tone: 'white',
              size: 'lg',
              choices: ['WAJAR TUGAS NEGARA', 'BPK WAJIB AUDIT TERBUKA!'],
              sfx: 'alert_ping',
            },
            {
              at: 0.74,
              label: 'TULIS PILIHAN A ATAU B DI BAWAH 👇',
              tone: 'pill-gold',
              size: 'lg',
              ctaStyle: 'open',
              sfx: 'kinetic_pop',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'amran-kalah-dukungan-mpr',
    category: 'Berita Terkini · Politik & MPR',
    name: 'Amran Mengaku Tak Masalah Belum Ada Fraksi MPR yang Mendukungnya Jadi Wapres!',
    summary:
      'Menteri Pertanian Andi Amran Sulaiman mengaku tak masalah belum ada fraksi di MPR yang menyatakan dukungan untuknya dalam bursa calon wakil presiden, menegaskan loyalitas kepada Presiden dan menyerahkan sepenuhnya keputusan kepada MPR.',
    baseDuration: 37.8,
    titleOptions: [
      'Amran Mengaku Tak Masalah Belum Ada Fraksi MPR yang Mendukungnya Jadi Wapres!',
      'Belum Ada Fraksi Merapat! Andi Amran Pilih Loyal ke Presiden & Serahkan ke MPR!',
      'Lolos Verifikasi Cawapres, Bagaimana Peluang Amran di Sidang Paripurna 11 Desember?',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...apakah Amran sudah kalah dukungan? Menteri Pertanian Andi Amran Sulaiman mengaku tak masalah belum ada fraksi di MPR yang menyatakan dukungan untuknya!

Di Senayan pada Selasa, 1 Desember, ia menegaskan tetap loyal pada Bapak Presiden dan menyerahkan sepenuhnya hasil terbaik kepada keputusan MPR.

Amran menyebut dirinya bersyukur sudah dicalonkan, memilih fokus menjaga ketahanan pangan nasional, dan tak gentar menghadapi peta dukungan fraksi.

Ketua MPR Ahmad Muzani memastikan Amran dan Sugiono sama-sama lolos verifikasi syarat menuju sidang paripurna pemilihan wakil presiden 11 Desember nanti.

Menurutmu Amran masih bisa mengejutkan suara MPR atau dukungan fraksi sudah terkunci? Tulis pilihanmu di bawah—karena banyak yang bertanya...`,
    scriptWithTitle: `Amran Mengaku Tak Masalah Belum Ada Fraksi MPR yang Mendukungnya Jadi Wapres!

Apakah Amran sudah kalah dukungan? Menteri Pertanian Andi Amran Sulaiman mengaku tak masalah belum ada fraksi di MPR yang menyatakan dukungan untuknya!

Di Senayan pada Selasa, 1 Desember, ia menegaskan tetap loyal pada Bapak Presiden dan menyerahkan sepenuhnya hasil terbaik kepada keputusan MPR.

Amran menyebut dirinya bersyukur sudah dicalonkan, memilih fokus menjaga ketahanan pangan nasional, dan tak gentar menghadapi peta dukungan fraksi.

Ketua MPR Ahmad Muzani memastikan Amran dan Sugiono sama-sama lolos verifikasi syarat menuju sidang paripurna pemilihan wakil presiden 11 Desember nanti.

Menurutmu Amran masih bisa mengejutkan suara MPR atau dukungan fraksi sudah terkunci? Tulis pilihanmu di kolom komentar!`,
    loopBridgeHint:
      'Penutup "...karena banyak yang bertanya..." menyambung mulus ke pembuka "...apakah Amran sudah kalah dukungan? Menteri Pertanian Andi Amran Sulaiman..." bersama potret Amran di podium.',
    publishKit: {
      ytTitleSuffix: '#Shorts #AmranSulaiman #Wapres #MPR #PolitikIndonesia',
      ytDescription: `Menteri Pertanian Andi Amran Sulaiman menanggapi santai situasi belum adanya fraksi di MPR RI yang menyatakan dukungan secara spesifik untuknya dalam bursa calon wakil presiden (cawapres).

Fakta perkembangan bursa Cawapres di MPR:
1. Sikap Andi Amran (1/12/2026): Di Kompleks Parlemen Senayan, Jakarta, Amran mengaku tak masalah belum ada fraksi MPR yang mendukungnya. Ia menegaskan tetap loyal pada Presiden Prabowo Subianto, fokus mengurus ketahanan pangan, dan menyerahkan hasil terbaik kepada MPR.
2. Lolos Verifikasi Syarat: Ketua MPR Ahmad Muzani mengumumkan bahwa Andi Amran Sulaiman dan Menko PMK Sugiono sama-sama dinyatakan memenuhi syarat administratif dan kesehatan sebagai cawapres.
3. Jadwal Paripurna MPR: Puncak Sidang Paripurna MPR untuk memilih Wakil Presiden pengganti sisa masa jabatan 2024–2029 dijadwalkan berlangsung pada 11 Desember 2026.

Menurutmu jelang voting 11 Desember, Amran masih berpeluang membuat kejutan atau blok dukungan fraksi sudah terkunci? Tulis "MASIH BISA" atau "TERKUNCI" di komentar!`,
      ytTags:
        'andi amran sulaiman, amran kalah dukungan, cawapres mpr, sugiono, wakil presiden 2026, sidang paripurna mpr, ahmad muzani, mentan amran, berita politik, shorts berita',
      ytHashtags:
        '#Shorts #AmranSulaiman #Cawapres #MPR #PolitikIndonesia #NewsAiStory',
      fbReelsCaption: `Belum ada fraksi MPR yang menyatakan dukungan untuknya jadi Wapres, bagaimana sikap Mentan Andi Amran Sulaiman? 🏛️🎙️

Di Senayan (1/12/2026), Amran mengaku tak masalah dan menyerahkan sepenuhnya kepada MPR: "Kami loyal pada Bapak Presiden, apa keputusannya itu yang terbaik." Sementara itu, MPR memastikan Amran dan Sugiono sama-sama lolos verifikasi menuju sidang paripurna 11 Desember!

Menurutmu jelang pemilihan, Amran masih bisa bikin kejutan atau dukungan sudah terkunci? Tulis "MASIH BISA" atau "TERKUNCI" di bawah! 👇`,
      fbReelsHashtags:
        '#AmranSulaiman #BursaWapres #MPRRI #Sugiono #BeritaPolitik #NewsAiStory',
      coverOverlayText: 'AMRAN KALAH DUKUNGAN?',
      pinnedComment:
        'Andi Amran Sulaiman mengaku tak masalah belum ada fraksi MPR yang menyatakan dukungan untuknya sebagai cawapres, dan memilih loyal pada Presiden serta menyerahkan keputusan ke MPR. Jelang sidang paripurna 11 Desember bersama Sugiono, menurutmu Amran masih berpeluang ("MASIH BISA") atau dukungan sudah terkunci ("TERKUNCI")? Tulis komentarmu! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Menteri Pertanian Andi Amran Sulaiman mengaku tak masalah belum ada fraksi di MPR yang menyatakan dukungan untuknya dalam bursa calon wakil presiden!',
        narrativeChronology: `Pernyataan tersebut disampaikan Andi Amran Sulaiman di Kompleks Parlemen, Senayan, Jakarta, pada Selasa (1/12/2026). Alih-alih gusar soal peta dukungan fraksi, Amran menegaskan tetap loyal kepada Presiden dan menyerahkan sepenuhnya proses pemilihan kepada mekanisme MPR.

"Kami loyal pada Bapak Presiden, serahkan pada MPR. Apa keputusannya itu yang terbaik," tegas Amran kepada awak media.

Pada hari yang sama, Ketua MPR RI Ahmad Muzani mengumumkan bahwa Tim Verifikasi MPR telah menyatakan dua kandidat usulan Presiden—Andi Amran Sulaiman dan Menko PMK Sugiono—sama-sama lolos verifikasi administratif dan kesehatan sebagai calon wakil presiden.`,
        narrativeDebate: `Di tengah menguatnya sinyal dukungan sejumlah blok fraksi kepada kandidat pesaing, sikap santai Amran memicu beragam spekulasi pengamat dan warganet: apakah lobi politik masih bisa berubah jelang pemungutan suara di Sidang Paripurna MPR pada 11 Desember 2026, atau arah dukungan fraksi sudah hampir final?

Amran sendiri mengaku bersyukur atas pencalonan tersebut dan menegaskan prioritasnya saat ini tetap mengawal sektor pertanian serta ketahanan pangan nasional.`,
        narrativeBullets: `Tiga poin sikap Andi Amran Sulaiman di Senayan:
1. Tak Masalah Soal Fraksi: Mengaku santai meski belum ada fraksi MPR yang mendeklarasikan dukungan.
2. Loyal Pada Presiden: Tetap fokus bekerja menjaga ketahanan pangan dan pasrah pada keputusan konstitusi.
3. Siap Hadapi Paripurna: Sama-sama dinyatakan lolos verifikasi MPR bersama Sugiono menuju pemilihan 11 Desember 2026.`,
        closingCta:
          'Menurutmu di Sidang Paripurna MPR 11 Desember nanti, apakah Amran masih punya peluang membalikkan keadaan ("MASIH BISA") atau peta dukungan sudah final ("TERKUNCI")? Tulis pendapatmu di kolom komentar!',
        hashtagsTopic: ['#AmranSulaiman', '#CawapresMPR', '#Sugiono', '#SidangMPR'],
        hashtagsNational: ['#BeritaPolitik', '#WapresRI', '#Senayan'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Sikap Andi Amran Soal Dukungan Fraksi MPR',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & MPR Emblem',
        techniqueTags: ['News AiStory', 'Politik & MPR'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Amran Mengaku Tak Masalah Belum Ada Dukungan Fraksi',
        shortTitle: 'Tak Masalah Belum Ada Fraksi',
        start: 2.8,
        end: 9.6,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...apakah Amran sudah kalah dukungan? Menteri Pertanian Andi Amran Sulaiman mengaku tak masalah belum ada fraksi di MPR yang menyatakan dukungan untuknya!',
        techniqueTitle: 'Full-Screen Mentan Andi Amran Sulaiman + Loop Anchor',
        techniqueTags: ['Full-Screen Photo', 'Hook Amran'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Pernyataan di Senayan: Loyal & Serahkan ke MPR',
        shortTitle: 'Loyal & Serahkan ke MPR',
        start: 9.6,
        end: 16.8,
        durationLabel: '00:09 – 00:16',
        voLine:
          'Di Senayan pada Selasa, 1 Desember, ia menegaskan tetap loyal pada Bapak Presiden dan menyerahkan sepenuhnya hasil terbaik kepada keputusan MPR.',
        techniqueTitle: 'Ruang Sidang Paripurna MPR RI Senayan',
        techniqueTags: ['Senayan', '1 Desember 2026'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: '3 Sikap Andi Amran Sulaiman Jelang Pemilihan',
        shortTitle: '3 Sikap Utama Amran',
        start: 16.8,
        end: 24.4,
        durationLabel: '00:16 – 00:24',
        voLine:
          'Amran menyebut dirinya bersyukur sudah dicalonkan, memilih fokus menjaga ketahanan pangan nasional, dan tak gentar menghadapi peta dukungan fraksi.',
        techniqueTitle: 'Papan 3 Sikap Andi Amran Sulaiman',
        techniqueTags: ['Vector Infographic', 'Fokus Pangan'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Amran & Sugiono Sama-Sama Lolos Verifikasi MPR',
        shortTitle: 'Lolos Verifikasi Menuju 11 Des',
        start: 24.4,
        end: 31.4,
        durationLabel: '00:24 – 00:31',
        voLine:
          'Ketua MPR Ahmad Muzani memastikan Amran dan Sugiono sama-sama lolos verifikasi syarat menuju sidang paripurna pemilihan wakil presiden 11 Desember nanti.',
        techniqueTitle: 'Duel Kandidat Cawapres Amran vs Sugiono di MPR',
        techniqueTags: ['Lolos Verifikasi', 'Paripurna 11 Des'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Polling Penonton & Seamless Loop',
        shortTitle: 'Masih Bisa atau Terkunci?',
        start: 31.4,
        end: 37.8,
        durationLabel: '00:31 – 00:37',
        voLine:
          'Menurutmu Amran masih bisa mengejutkan suara MPR atau dukungan fraksi sudah terkunci? Tulis pilihanmu di bawah—karena banyak yang bertanya...',
        techniqueTitle: 'Versus Card Peluang Amran & Seamless Loop',
        techniqueTags: ['Polling Penonton', 'Seamless Loop'],
      },
    ],
    subtitles: [
      { start: 0.1, end: 2.7, text: 'Amran Tak Masalah Belum Ada Fraksi MPR Mendukung!' },
      { start: 2.8, end: 5.9, text: '...apakah Amran sudah kalah dukungan?' },
      { start: 5.9, end: 9.5, text: 'Mentan Andi Amran mengaku tak masalah belum ada fraksi mendukungnya!' },
      { start: 9.65, end: 13.1, text: 'Di Senayan (1/12), ia menegaskan tetap loyal pada Bapak Presiden' },
      { start: 13.1, end: 16.7, text: 'dan menyerahkan sepenuhnya hasil terbaik kepada keputusan MPR.' },
      { start: 16.85, end: 20.5, text: 'Amran mengaku bersyukur dicalonkan dan memilih fokus urus pangan,' },
      { start: 20.5, end: 24.3, text: 'tanpa gusar menghadapi peta dukungan fraksi di parlemen.' },
      { start: 24.45, end: 27.9, text: 'Ketua MPR Ahmad Muzani pastikan Amran dan Sugiono lolos verifikasi' },
      { start: 27.9, end: 31.3, text: 'menuju sidang paripurna pemilihan wakil presiden 11 Desember nanti.' },
      { start: 31.45, end: 34.7, text: 'Amran masih bisa bikin kejutan atau dukungan fraksi sudah terkunci?' },
      { start: 34.7, end: 37.8, text: 'Tulis pilihanmu di bawah—karena banyak yang bertanya...' },
    ],
    soundCues: [
      { id: 'amk-sfx-0', time: 0.1, type: 'stamp' },
      { id: 'amk-sfx-1', time: 2.86, type: 'whoosh' },
      { id: 'amk-sfx-1b', time: 5.9, type: 'boom' },
      { id: 'amk-sfx-2', time: 9.66, type: 'paper_flip' },
      { id: 'amk-sfx-2b', time: 13.1, type: 'tick' },
      { id: 'amk-sfx-3', time: 16.86, type: 'paper_flip' },
      { id: 'amk-sfx-3b', time: 20.5, type: 'stamp' },
      { id: 'amk-sfx-4', time: 24.46, type: 'whoosh' },
      { id: 'amk-sfx-4b', time: 27.9, type: 'boom' },
      { id: 'amk-sfx-5', time: 31.46, type: 'stamp' },
      { id: 'amk-sfx-5b', time: 34.7, type: 'pop' },
    ],
    customVisual: {
      palette: 'slate-news',
      bumperEmblem: 'gavel',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      sourceAttribution: 'Sumber: Pikiran Rakyat (1 Des 2026)',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'AMRAN KALAH DUKUNGAN?',
          heroProp: 'breaking_mic',
          statLabel: 'KOMPLEKS PARLEMEN SENAYAN · 1 DESEMBER 2026',
          photoUrl: '/assets/news/news_isam_amran_press.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: 'PASRAH PADA MPR!',
          heroProp: 'gavel_law',
          statLabel: 'BURSA CALON WAKIL PRESIDEN · MASA JABATAN 2024–2029',
          photoUrl: '/assets/news/news_wapres_mpr_hall.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: '3 SIKAP AMRAN!',
          heroProp: 'amran_mpr_sikap_board',
          statLabel: 'TAK MASALAH · LOYAL PRESIDEN · FOKUS PANGAN',
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: 'PENENTUAN 11 DESEMBER!',
          heroProp: 'breaking_mic',
          statLabel: 'AMRAN VS SUGIONO · LOLOS VERIFIKASI SYARAT MPR',
          photoUrl: '/assets/news/news_wapres_duel_serious.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'BISA MENANG?',
          heroProp: 'amran_mpr_poll_versus',
          statLabel: 'TULIS "MASIH BISA" ATAU "TERKUNCI" DI KOMENTAR!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
  {
    id: 'pigai-kawal-kasus-siswi-malang',
    category: 'Berita Terkini · HAM & Kriminalitas',
    name: 'Menteri HAM Natalius Pigai Perintahkan Tim Kawal Kasus Penganiayaan Maut Siswi di Malang!',
    summary:
      'Menteri HAM Natalius Pigai memerintahkan Kanwil HAM Jawa Timur turun mengawal kasus meninggalnya siswi SMA berinisial SN (17) di Kota Malang, mendorong efek jera terhadap 4 pelaku ABH, evaluasi regulasi perlindungan anak, serta pemulihan psikologis keluarga korban.',
    baseDuration: 38.2,
    titleOptions: [
      'Menteri HAM Natalius Pigai Perintahkan Tim Kawal Kasus Penganiayaan Maut Siswi di Malang!',
      'Lebih dari Perundungan Biasa! KemenHAM Kawal 4 Tersangka Kasus Kematian Siswi di Malang!',
      'Ancaman 15 Tahun Penjara! KemenHAM Evaluasi UU Perlindungan Anak Usai Tragedi Malang!',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...untuk mengawal langsung tragedi di Malang! Menteri HAM Natalius Pigai memerintahkan Kanwil HAM Jawa Timur turun menemui keluarga korban!

Siswi SMA berinisial SN usia tujuh belas tahun meninggal usai diduga dipukul dan ditendang berulang kali di Kedungkandang pada 25 November lalu.

WamenHAM Mugiyanto menegaskan kasus ini lebih parah dari perundungan biasa, sehingga proses sidang, penguatan aturan anak, dan pemulihan mental keluarga dikawal penuh.

Polresta Malang Kota telah menetapkan empat anak berkonflik dengan hukum dengan ancaman Pasal 80 UU Perlindungan Anak hingga 15 tahun penjara.

Menurutmu agar tragedi seperti ini tak terulang, hukuman maksimal harus dijatuhkan atau aturan anak perlu direvisi? Tulis di bawah—karena Pigai turun...`,
    scriptWithTitle: `Menteri HAM Natalius Pigai Perintahkan Tim Kawal Kasus Penganiayaan Maut Siswi di Malang!

Untuk mengawal langsung tragedi di Malang! Menteri HAM Natalius Pigai memerintahkan Kanwil HAM Jawa Timur turun menemui keluarga korban!

Siswi SMA berinisial SN usia tujuh belas tahun meninggal usai diduga dipukul dan ditendang berulang kali di Kedungkandang pada 25 November lalu.

WamenHAM Mugiyanto menegaskan kasus ini lebih parah dari perundungan biasa, sehingga proses sidang, penguatan aturan anak, dan pemulihan mental keluarga dikawal penuh.

Polresta Malang Kota telah menetapkan empat anak berkonflik dengan hukum dengan ancaman Pasal 80 UU Perlindungan Anak hingga 15 tahun penjara.

Menurutmu agar tragedi seperti ini tak terulang, hukuman maksimal harus dijatuhkan atau aturan anak perlu direvisi? Tulis pilihanmu di kolom komentar!`,
    loopBridgeHint:
      'Penutup "...karena Pigai turun..." menyambung mulus ke pembuka "...untuk mengawal langsung tragedi di Malang! Menteri HAM Natalius Pigai..." bersama foto Natalius Pigai.',
    publishKit: {
      ytTitleSuffix: '#Shorts #NataliusPigai #Malang #KemenHAM #PerlindunganAnak',
      ytDescription: `Menteri HAM Natalius Pigai memerintahkan Kanwil Kementerian HAM Jawa Timur turun langsung mengawal kasus meninggalnya siswi SMA berinisial SN (17) di Kota Malang yang diduga menjadi korban penganiayaan sesama remaja.

Fakta lengkap perkembangan kasus:
1. Sikap Tegas KemenHAM: WamenHAM Mugiyanto (30/11/2026) menyatakan kasus ini jauh lebih parah daripada perundungan biasa. KemenHAM memantau peradilan agar menimbulkan efek jera, mengevaluasi celah UU Perlindungan Anak & RUU HAM, serta memastikan pendampingan psikososial bagi keluarga korban.
2. Kronologi Singkat: Korban SN dijemput dua remaja putri lalu diduga mengalami pemukulan di kepala dan tendangan berulang kali di kawasan Perumahan Bulan Terang Utama (BTU), Kedungkandang, Rabu (25/11/2026) malam, hingga meninggal setelah dilarikan ke IGD RS Lavalette.
3. Penetapan 4 Pelaku: Polresta Malang Kota menetapkan 4 anak berkonflik dengan hukum (CAN 16, SP 16, IDH 17, WRLI 16) dengan jeratan Pasal 80 UU Perlindungan Anak — ancaman maksimal 15 tahun penjara dan/atau denda Rp3 miliar.

Menurutmu agar tragedi remaja ini berhenti, hukuman harus dijatuhkan maksimal atau UU Perlindungan Anak perlu segera direvisi? Tulis "EFEK JERA" atau "REVISI UU" di komentar!`,
      ytTags:
        'natalius pigai, wamenham mugiyanto, siswi malang, sn malang, penganiayaan siswi malang, kementerian ham, uu perlindungan anak, polresta malang kota, shorts berita',
      ytHashtags:
        '#Shorts #NataliusPigai #Malang #StopKekerasan #PerlindunganAnak #NewsAiStory',
      fbReelsCaption: `Menteri HAM Natalius Pigai perintahkan tim Kanwil HAM Jatim turun mengawal kasus penganiayaan maut siswi SN (17) di Malang! ⚖️🕯️

WamenHAM Mugiyanto menegaskan peristiwa ini lebih parah dari perundungan biasa. Empat pelaku ABH dijerat Pasal 80 UU Perlindungan Anak dengan ancaman maksimal 15 tahun penjara!

Menurutmu hukuman maksimal harus dijatuhkan atau regulasi anak perlu direvisi lebih tegas? Tulis "EFEK JERA" atau "REVISI UU" di bawah! 👇`,
      fbReelsHashtags:
        '#NataliusPigai #KasusMalang #PerlindunganAnak #HukumIndonesia #NewsAiStory',
      coverOverlayText: 'AKHIRNYA PIGAI TURUN TANGAN!',
      pinnedComment:
        'Kementerian HAM turun mengawal peradilan 4 pelaku penganiayaan maut siswi SN (17) di Malang sekaligus mengevaluasi celah UU Perlindungan Anak dan memberi pendampingan psikososial bagi keluarga. Agar tak terulang, lebih mendesak vonis maksimal ("EFEK JERA") atau revisi aturan ("REVISI UU")? Tulis komentarmu! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Menteri HAM Natalius Pigai memerintahkan jajarannya turun langsung ke Malang mengawal kasus penganiayaan maut siswi SMA berinisial SN (17)!',
        narrativeChronology: `Kementerian Hak Asasi Manusia (KemenHAM) bergerak cepat menindaklanjuti tragedi kematian siswi SMA berinisial SN (17) di Kota Malang, Jawa Timur. Wakil Menteri HAM Mugiyanto pada Senin (30/11/2026) mengungkapkan Menteri HAM Natalius Pigai telah memerintahkan Kanwil HAM Jawa Timur turun ke lapangan menemui keluarga korban dan berkoordinasi dengan aparat setempat.

SN meninggal dunia usai diduga mengalami penganiayaan di kawasan Perumahan Bulan Terang Utama (BTU), Kedungkandang, pada Rabu (25/11/2026) malam. Korban diduga dijemput dua remaja putri lalu mengalami pukulan di kepala dan tendangan berulang kali sebelum meninggal di IGD RS Lavalette.

Polresta Malang Kota telah menetapkan empat anak berkonflik dengan hukum (CAN 16, SP 16, IDH 17, dan WRLI 16) dengan Pasal 80 UU Nomor 35 Tahun 2014 tentang Perlindungan Anak—ancaman pidana maksimal 15 tahun penjara dan/atau denda hingga Rp3 miliar.`,
        narrativeDebate: `Mugiyanto menegaskan peristiwa ini jauh melampaui perundungan biasa sehingga hukum wajib ditegakkan demi efek jera, meski para pelaku masih berusia anak. KemenHAM juga memprioritaskan pemulihan psikologis dan psikososial bagi keluarga korban.

Selain mengawal sidang, pemerintah mengidentifikasi celah regulasi dalam UU Perlindungan Anak dan penguatan aturan di RUU HAM agar tragedi serupa tidak kembali terulang.`,
        narrativeBullets: `Tiga fokus langkah Kementerian HAM di kasus Malang:
1. Kawal Peradilan: Memantau proses hukum terhadap 4 tersangka ABH agar sanksi memberi efek jera.
2. Evaluasi Regulasi: Mengidentifikasi celah UU Perlindungan Anak serta memperkuat perlindungan anak di RUU HAM.
3. Pemulihan Keluarga: Menjamin pendampingan psikologis dan psikososial bagi keluarga almarhumah SN.`,
        closingCta:
          'Menurutmu untuk mencegah kekerasan mematikan antar-remaja terulang, lebih mendesak penjatuhan vonis maksimal ("EFEK JERA") atau perketat aturan pidana anak ("REVISI UU")? Tulis di kolom komentar!',
        hashtagsTopic: ['#NataliusPigai', '#KasusMalang', '#KemenHAM', '#StopKekerasan'],
        hashtagsNational: ['#PerlindunganAnak', '#HukumIndonesia', '#BeritaMalang'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul MenHAM Pigai Kawal Kasus Siswi Malang',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Legal Scale',
        techniqueTags: ['News AiStory', 'HAM & Kriminalitas'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Perintah MenHAM Natalius Pigai Turun ke Malang',
        shortTitle: 'Perintah MenHAM Natalius Pigai',
        start: 2.8,
        end: 9.4,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...untuk mengawal langsung tragedi di Malang! Menteri HAM Natalius Pigai memerintahkan Kanwil HAM Jawa Timur turun menemui keluarga korban!',
        techniqueTitle: 'Full-Screen MenHAM Natalius Pigai + Loop Anchor',
        techniqueTags: ['Full-Screen Photo', 'Hook Pigai'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Kronologi Penganiayaan Siswi SN (17) di Kedungkandang',
        shortTitle: 'Kronologi Tragedi Siswi SN (17)',
        start: 9.4,
        end: 16.8,
        durationLabel: '00:09 – 00:16',
        voLine:
          'Siswi SMA berinisial SN usia tujuh belas tahun meninggal usai diduga dipukul dan ditendang berulang kali di Kedungkandang pada 25 November lalu.',
        techniqueTitle: 'Suasana Duka Sekolah & Kronologi BTU Malang',
        techniqueTags: ['Kedungkandang', 'Kronologi'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: '3 Langkah KemenHAM Disampaikan WamenHAM Mugiyanto',
        shortTitle: 'WamenHAM Tegaskan Efek Jera',
        start: 16.8,
        end: 24.4,
        durationLabel: '00:16 – 00:24',
        voLine:
          'WamenHAM Mugiyanto menegaskan kasus ini lebih parah dari perundungan biasa, sehingga proses sidang, penguatan aturan anak, dan pemulihan mental keluarga dikawal penuh.',
        techniqueTitle: 'Papan 3 Komitmen Kementerian HAM',
        techniqueTags: ['Vector Infographic', 'Kawal Hukum'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: '4 Tersangka ABH Dijerat Pasal 80 UU Perlindungan Anak',
        shortTitle: '4 Pelaku Dijerat Pasal 80 UU Anak',
        start: 24.4,
        end: 31.6,
        durationLabel: '00:24 – 00:31',
        voLine:
          'Polresta Malang Kota telah menetapkan empat anak berkonflik dengan hukum dengan ancaman Pasal 80 UU Perlindungan Anak hingga 15 tahun penjara.',
        techniqueTitle: 'Olah TKP & Proses Hukum Polresta Malang Kota',
        techniqueTags: ['4 Tersangka ABH', '15 Tahun Penjara'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Polling Penonton & Seamless Loop',
        shortTitle: 'Cegah Kekerasan Remaja Terulang',
        start: 31.6,
        end: 38.2,
        durationLabel: '00:31 – 00:38',
        voLine:
          'Menurutmu agar tragedi seperti ini tak terulang, hukuman maksimal harus dijatuhkan atau aturan anak perlu direvisi? Tulis di bawah—karena Pigai turun...',
        techniqueTitle: 'Versus Card Efek Jera vs Revisi UU & Seamless Loop',
        techniqueTags: ['Polling Penonton', 'Seamless Loop'],
      },
    ],
    subtitles: [
      { start: 0.1, end: 2.7, text: 'MenHAM Pigai Kawal Kasus Siswi Malang!' },
      { start: 2.8, end: 5.9, text: '...untuk mengawal langsung tragedi di Malang!' },
      { start: 5.9, end: 9.35, text: 'MenHAM Natalius Pigai perintahkan Kanwil HAM Jatim temui keluarga korban!' },
      { start: 9.45, end: 13.1, text: 'Siswi SN (17) meninggal usai diduga dipukul dan ditendang' },
      { start: 13.1, end: 16.7, text: 'berulang kali di Kedungkandang, Malang, pada 25 November lalu.' },
      { start: 16.85, end: 20.4, text: 'WamenHAM Mugiyanto tegas: kasus ini lebih parah dari bullying biasa.' },
      { start: 20.4, end: 24.3, text: 'Sidang, revisi aturan anak, dan pemulihan keluarga dikawal penuh!' },
      { start: 24.45, end: 28.0, text: 'Polresta Malang Kota tetapkan 4 pelaku berkonflik dengan hukum' },
      { start: 28.0, end: 31.5, text: 'dengan ancaman Pasal 80 UU Anak hingga 15 tahun penjara!' },
      { start: 31.65, end: 34.9, text: 'Hukuman maksimal harus dijatuhkan atau aturan anak direvisi?' },
      { start: 34.9, end: 38.2, text: 'Tulis di bawah—karena Pigai turun...' },
    ],
    soundCues: [
      { id: 'pmg-sfx-0', time: 0.1, type: 'stamp' },
      { id: 'pmg-sfx-1', time: 2.86, type: 'whoosh' },
      { id: 'pmg-sfx-1b', time: 5.9, type: 'boom' },
      { id: 'pmg-sfx-2', time: 9.46, type: 'paper_flip' },
      { id: 'pmg-sfx-2b', time: 13.1, type: 'tick' },
      { id: 'pmg-sfx-3', time: 16.86, type: 'paper_flip' },
      { id: 'pmg-sfx-3b', time: 20.4, type: 'stamp' },
      { id: 'pmg-sfx-4', time: 24.46, type: 'whoosh' },
      { id: 'pmg-sfx-4b', time: 28.0, type: 'boom' },
      { id: 'pmg-sfx-5', time: 31.66, type: 'stamp' },
      { id: 'pmg-sfx-5b', time: 34.9, type: 'pop' },
    ],
    customVisual: {
      palette: 'crimson-news',
      bumperEmblem: 'gavel',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      sourceAttribution: 'Sumber: Kompas (30 Nov 2026)',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'AKHIRNYA PIGAI TURUN TANGAN!',
          heroProp: 'breaking_mic',
          statLabel: 'KANWIL HAM JATIM TURUN KE LAPANGAN · 30 NOV 2026',
          photoUrl: '/assets/aistudio/Screenshot_20261201_170835_Google_6cad88d3.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: 'BUKAN BULLYING BIASA!',
          heroProp: 'warning',
          statLabel: 'SISWI SN (17) · KEDUNGKANDANG, MALANG 25 NOV 2026',
          photoUrl: '/assets/news/news_malang_memorial_desk.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: '3 LANGKAH KEMENHAM!',
          heroProp: 'pigai_malang_steps_board',
          statLabel: 'KAWAL SIDANG · EVALUASI UU · PULIHKAN KELUARGA',
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: 'ANCAMAN 15 TAHUN!',
          heroProp: 'gavel_law',
          statLabel: '4 TERSANGKA ABH · PASAL 80 UU PERLINDUNGAN ANAK',
          photoUrl: '/assets/aistudio/Screenshot_20261201_174644_Google_7901c0fd.jpg',
          photoFit: 'contain-wide',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'BAGAIMANA SOLUSINYA?',
          heroProp: 'pigai_malang_poll_versus',
          statLabel: 'TULIS "EFEK JERA" ATAU "REVISI UU" DI KOMENTAR!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
  {
    id: 'listyo-kerja-jokowi-dan-psi-menuai',
    category: 'Berita Terkini · Politik & Hukum',
    name: 'Nama Jokowi & PSI Kembali Disinggung di Tengah Polemik Eks Kapolri Listyo!',
    summary:
      'Kolom opini soal "Listyo Kerja, Jokowi dan PSI Menuai" menyoroti kesaksian mantan Penasihat Ahli Kapolri Prof. Muradi terkait peringatan netralitas Polri jelang Pemilu 2024 serta isu atribut PSI, yang telah dibantah keras oleh pihak PSI.',
    baseDuration: 37.6,
    titleOptions: [
      'Nama Jokowi & PSI Kembali Disinggung di Tengah Polemik Eks Kapolri Listyo!',
      'Kesaksian Eks Penasihat Kapolri Soal Netralitas Polri hingga Nama Jokowi dan PSI!',
      'Listyo Kerja, Jokowi dan PSI Menuai? Simak Fakta Klaim Prof. Muradi & Bantahan PSI!',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...hingga nama Jokowi dan PSI kembali ikut terseret! Kesaksian terbaru soal eks Kapolri Listyo Sigit langsung memicu sorotan tajam.

Mantan Penasihat Ahli Kapolri Prof. Muradi mengaku sempat memperingatkan Listyo pada 2023 agar Polri tidak terseret ke politik praktis.

Muradi menyinggung dugaan pemasangan atribut PSI di wilayah dan gaya kepemimpinan keras, meski pihak PSI tegas membantah keterlibatan aparat.

Pengamat menilai polemik ini menguji persepsi publik atas relasi Jokowi, PSI, dan mantan petinggi Polri di tengah kasus hukum berjalan.

Menurutmu kesaksian ini membuka fakta baru atau sekadar opini politik? Tulis di bawah—karena polemik ini menyeret nama-nama besar...`,
    scriptWithTitle: `Nama Jokowi & PSI Kembali Disinggung di Tengah Polemik Eks Kapolri Listyo!

Hingga nama Jokowi dan PSI kembali ikut terseret! Kesaksian terbaru soal eks Kapolri Listyo Sigit langsung memicu sorotan tajam.

Mantan Penasihat Ahli Kapolri Prof. Muradi mengaku sempat memperingatkan Listyo pada 2023 agar Polri tidak terseret ke politik praktis.

Muradi menyinggung dugaan pemasangan atribut PSI di wilayah dan gaya kepemimpinan keras, meski pihak PSI tegas membantah keterlibatan aparat.

Pengamat menilai polemik ini menguji persepsi publik atas relasi Jokowi, PSI, dan mantan petinggi Polri di tengah kasus hukum berjalan.

Menurutmu kesaksian ini membuka fakta baru atau sekadar opini politik? Tulis pilihanmu di kolom komentar!`,
    loopBridgeHint:
      'Penutup "...karena polemik ini menyeret nama-nama besar..." menyambung langsung ke pembuka "...hingga nama Jokowi dan PSI kembali ikut terseret!" sambil kembali ke potret Listyo Sigit.',
    publishKit: {
      ytTitleSuffix: '#Shorts #ListyoSigit #Jokowi #PSI #Polri',
      ytDescription: `Sorotan publik kembali mengarah pada dinamika netralitas Polri jelang Pemilu 2024 usai munculnya kolom opini bertajuk "Listyo Kerja, Jokowi dan PSI Menuai" pada 1 Desember 2026.

Poin utama perdebatan:
1. Kesaksian Prof. Muradi: Guru Besar Ilmu Politik sekaligus mantan Penasihat Ahli Kapolri itu mengaku sempat memperingatkan Jenderal Listyo Sigit pada 2023 agar institusi kepolisian tidak terseret politik praktis.
2. Isu Atribut Partai: Muradi menyinggung temuan dugaan pemasangan atribut PSI di tingkat wilayah, sementara pihak PSI secara konsisten membantah adanya keterlibatan aparat maupun upaya menyeret nama Presiden ke-7 RI Joko Widodo.
3. Ujian Pembuktian: Publik kini menanti kejelasan fakta hukum di tengah proses etik dan hukum yang sedang berjalan.

Menurutmu kesaksian ini membuka fakta baru atau sekadar opini politik yang butuh pembuktian? Tulis "FAKTA" atau "OPINI" di kolom komentar!`,
      ytTags:
        'listyo sigit, jokowi, psi, prof muradi, netralitas polri, listyo kerja jokowi dan psi menuai, berita politik, shorts berita',
      ytHashtags:
        '#Shorts #ListyoSigit #Jokowi #PSI #PolitikIndonesia #NewsAiStory',
      fbReelsCaption: `Nama Jokowi dan PSI kembali ikut disinggung di tengah polemik mantan Kapolri Listyo Sigit! ⚖️🇮🇩

Mantan Penasihat Ahli Kapolri Prof. Muradi mengaku sempat memperingatkan soal netralitas Polri sejak 2023 dan menyinggung isu atribut partai, meski pihak PSI telah tegas membantah keterlibatan aparat.

Menurutmu pengakuan ini membuka "FAKTA" baru atau masih sebatas "OPINI" politik? Tulis komentarmu di bawah! 👇`,
      fbReelsHashtags:
        '#ListyoSigit #Jokowi #PSI #NetralitasPolri #BeritaPolitik #NewsAiStory',
      coverOverlayText: 'JOKOWI & PSI DISINGGUNG!',
      pinnedComment:
        'Di tengah polemik eks Kapolri Listyo Sigit, kesaksian Prof. Muradi soal netralitas Polri 2024 kembali menyeret nama Jokowi dan PSI—yang tegas dibantah oleh pihak PSI. Menurutmu ini "FAKTA" yang perlu diusut atau "OPINI" yang butuh bukti resmi? Tulis komentarmu! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Kesaksian mantan Penasihat Ahli Kapolri Prof. Muradi soal netralitas Polri jelang Pemilu 2024 kembali menyeret nama Jokowi dan PSI di tengah polemik eks Kapolri Listyo Sigit!',
        narrativeChronology: `Perdebatan politik nasional memanas pada awal Desember 2026 seiring ramainya ulasan mengenai hubungan relasi kuasa antara mantan Kapolri Listyo Sigit Prabowo, Presiden ke-7 RI Joko Widodo, dan Partai Solidaritas Indonesia (PSI).

Dalam kesaksiannya, Guru Besar Ilmu Politik sekaligus mantan Penasihat Ahli Kapolri Prof. Muradi mengaku sempat beberapa kali memperingatkan Listyo Sigit pada 2023 agar institusi kepolisian tetap netral dan tidak terseret ke dalam politik praktis.

Muradi juga menyinggung adanya klaim temuan di lapangan terkait atribut PSI di tingkat wilayah. Namun, tudingan keterlibatan institusi kepolisian maupun upaya mengaitkan persoalan tersebut dengan Jokowi telah berkali-kali dibantah keras oleh pihak PSI.`,
        narrativeDebate: `Di ruang publik, kesaksian tersebut memicu dua sudut pandang yang berseberangan. Sebagian pihak menilai pengakuan eks penasihat ahli patut ditelusuri secara terbuka demi menjaga marwah dan netralitas aparat ke depan.

Sebaliknya, pihak lain menekankan asas praduga dan menilai narasi yang beredar masih berupa opini sepihak sebelum ada bukti hukum yang sah di persidangan maupun lembaga resmi.`,
        narrativeBullets: `Tiga poin utama polemik "Listyo, Jokowi & PSI":
1. Peringatan 2023: Prof. Muradi mengaku sempat mengingatkan pimpinan Polri agar menjaga jarak dari politik praktis.
2. Klaim Atribut Wilayah: Sorotan mengenai dugaan keterlibatan di tingkat bawah pada masa Pemilu 2024.
3. Bantahan PSI: Pihak PSI menolak tudingan keterlibatan aparat maupun narasi yang menyeret nama Jokowi.`,
        closingCta:
          'Menurutmu apakah kesaksian ini merupakan fakta yang harus diusut tuntas atau masih sebatas opini politik? Tulis "FAKTA" atau "OPINI" beserta alasanmu di kolom komentar!',
        hashtagsTopic: ['#ListyoSigit', '#Jokowi', '#PSI', '#NetralitasPolri'],
        hashtagsNational: ['#BeritaNasional', '#HukumDanPolitik', '#PolitikIndonesia'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Jokowi & PSI Disinggung di Polemik Listyo',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Legal Scale',
        techniqueTags: ['News AiStory', 'Politik & Hukum'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Foto Listyo Sigit & Nama Jokowi-PSI Terseret',
        shortTitle: 'Sorotan Eks Penasihat Soal Polri',
        start: 2.8,
        end: 9.2,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...hingga nama Jokowi dan PSI kembali ikut terseret! Kesaksian terbaru soal eks Kapolri Listyo Sigit langsung memicu sorotan tajam.',
        techniqueTitle: 'Full-Screen Potret Listyo Sigit + Loop Anchor',
        techniqueTags: ['Full-Screen Photo', 'Hook Listyo'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Pengakuan Prof. Muradi Soal Peringatan 2023',
        shortTitle: 'Peringatan Netralitas Sejak 2023',
        start: 9.2,
        end: 16.4,
        durationLabel: '00:09 – 00:16',
        voLine:
          'Mantan Penasihat Ahli Kapolri Prof. Muradi mengaku sempat memperingatkan Listyo pada 2023 agar Polri tidak terseret ke politik praktis.',
        techniqueTitle: 'Kesaksian Siniar Eks Penasihat Ahli Kapolri',
        techniqueTags: ['Kesaksian Muradi', 'Netralitas'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Klaim Atribut PSI vs Bantahan Tegas Partai',
        shortTitle: 'Isu Atribut Partai di Wilayah',
        start: 16.4,
        end: 24.0,
        durationLabel: '00:16 – 00:24',
        voLine:
          'Muradi menyinggung dugaan pemasangan atribut PSI di wilayah dan gaya kepemimpinan keras, meski pihak PSI tegas membantah keterlibatan aparat.',
        techniqueTitle: 'Papan Perbandingan Klaim & Bantahan PSI',
        techniqueTags: ['Vector Comparison', 'Berimbang'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Sorotan Relasi Jokowi, PSI & Eks Petinggi Polri',
        shortTitle: 'Perdebatan Relasi Kuasa 2024–2026',
        start: 24.0,
        end: 31.2,
        durationLabel: '00:24 – 00:31',
        voLine:
          'Pengamat menilai polemik ini menguji persepsi publik atas relasi Jokowi, PSI, dan mantan petinggi Polri di tengah kasus hukum berjalan.',
        techniqueTitle: 'Full-Screen Editorial Jokowi & Listyo',
        techniqueTags: ['Relasi Politik', 'Analisis'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Polling Penonton & Seamless Loop',
        shortTitle: 'Bagaimana Pendapatmu Soal Isu Ini?',
        start: 31.2,
        end: 37.6,
        durationLabel: '00:31 – 00:37',
        voLine:
          'Menurutmu kesaksian ini membuka fakta baru atau sekadar opini politik? Tulis di bawah—karena polemik ini menyeret nama-nama besar...',
        techniqueTitle: 'Versus Card Fakta vs Opini & Seamless Loop',
        techniqueTags: ['Polling Penonton', 'Seamless Loop'],
      },
    ],
    subtitles: [
      { start: 0.1, end: 2.7, text: 'Jokowi & PSI Kembali Disinggung!' },
      { start: 2.8, end: 5.9, text: '...hingga nama Jokowi dan PSI kembali ikut terseret!' },
      { start: 5.9, end: 9.15, text: 'Kesaksian soal eks Kapolri Listyo Sigit langsung picu sorotan tajam.' },
      { start: 9.25, end: 12.8, text: 'Eks Penasihat Kapolri Prof. Muradi mengaku ingatkan Listyo pada 2023' },
      { start: 12.8, end: 16.3, text: 'agar institusi Polri tidak terseret ke pusaran politik praktis.' },
      { start: 16.45, end: 20.1, text: 'Muradi menyinggung dugaan pemasangan atribut PSI di wilayah,' },
      { start: 20.1, end: 23.9, text: 'namun pihak PSI tegas membantah adanya keterlibatan aparat.' },
      { start: 24.05, end: 27.6, text: 'Polemik ini menguji persepsi publik atas relasi Jokowi, PSI,' },
      { start: 27.6, end: 31.1, text: 'dan eks petinggi Polri di tengah proses hukum yang berjalan.' },
      { start: 31.25, end: 34.5, text: 'Kesaksian ini buka fakta baru atau sekadar opini politik?' },
      { start: 34.5, end: 37.6, text: 'Tulis di bawah—karena menyeret nama-nama besar...' },
    ],
    soundCues: [
      { id: 'ljp-sfx-0', time: 0.1, type: 'stamp' },
      { id: 'ljp-sfx-1', time: 2.86, type: 'whoosh' },
      { id: 'ljp-sfx-1b', time: 5.9, type: 'boom' },
      { id: 'ljp-sfx-2', time: 9.26, type: 'paper_flip' },
      { id: 'ljp-sfx-2b', time: 12.8, type: 'tick' },
      { id: 'ljp-sfx-3', time: 16.46, type: 'paper_flip' },
      { id: 'ljp-sfx-3b', time: 20.1, type: 'stamp' },
      { id: 'ljp-sfx-4', time: 24.06, type: 'whoosh' },
      { id: 'ljp-sfx-4b', time: 27.6, type: 'tick' },
      { id: 'ljp-sfx-5', time: 31.26, type: 'stamp' },
      { id: 'ljp-sfx-5b', time: 34.5, type: 'pop' },
    ],
    customVisual: {
      palette: 'crimson-news',
      bumperEmblem: 'news_alert',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'JOKOWI & PSI DISINGGUNG!',
          heroProp: 'breaking_mic',
          statLabel: 'SOROTAN EKS PENASIHAT SOAL EKS KAPOLRI LISTYO',
          photoUrl: '/assets/news/news_listyo_jokowi_psi_hook.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: 'PENGAKUAN MURADI!',
          heroProp: 'news_headline',
          statLabel: 'PROF. MURADI · MANTAN PENASIHAT AHLI KAPOLRI',
          photoUrl: '/assets/news/news_muradi_testimony.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: 'KLAIM VS BANTAHAN!',
          heroProp: 'listyo_psi_klaim_board',
          statLabel: 'ANTARA KESAKSIAN 2023–2024 & BANTAHAN PSI',
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: 'EFEK KE JOKOWI?',
          heroProp: 'gavel_law',
          statLabel: 'UJI PERSEPSI PUBLIK & PROSES HUKUM BERJALAN',
          photoUrl: '/assets/news/news_david_listyo_jokowi_faceoff.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'FAKTA ATAU ASUMSI?',
          heroProp: 'listyo_psi_poll_versus',
          statLabel: 'TULIS "FAKTA" ATAU "OPINI" DI KOMENTAR!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
  {
    id: '8-presiden-indonesia-8-kepribadian',
    category: 'Sejarah & Kepemimpinan · Nasional',
    name: 'Beda Jauh! Begini 8 Karakter Presiden Indonesia Sepanjang Sejarah',
    summary:
      'Dari Soekarno hingga Prabowo Subianto, delapan Presiden Republik Indonesia memiliki karakter, cara berpikir, kekuatan, serta catatan kritik kepemimpinan yang berbeda sepanjang sejarah bangsa.',
    baseDuration: 72.0,
    titleOptions: [
      'Beda Jauh! Begini 8 Karakter Presiden Indonesia dari Soekarno hingga Prabowo!',
      '8 Presiden Indonesia, 8 Kepribadian dan Cara Memandang Kekuasaan!',
      'Siapa Berkarakter Paling Kuat? Potret 8 Presiden RI!',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...delapan presiden pernah memimpin Indonesia. Namun, masing-masing memiliki karakter, cara berpikir, dan gaya kepemimpinan yang sangat berbeda!

Soekarno. Karismatik, flamboyan, dan visioner. Ia mampu membakar semangat rakyat melalui pidato, tetapi ambisi politiknya juga membuat kekuasaan semakin terpusat.

Soeharto. Pendiam, tenang, dan penuh perhitungan. Ia bukan tipe pemimpin yang banyak bicara, tetapi sangat kuat dalam mengendalikan kekuasaan. Namun, pemerintahannya dikenal otoriter dan sarat kontroversi.

Habibie. Cerdas, idealis, dan inovatif. Seorang pemikir yang berani mengambil keputusan besar, meskipun masa kepemimpinannya sangat singkat.

Gus Dur. Humoris, humanis, berani, dan sulit ditebak. Ia sering melawan arus, bahkan ketika pandangannya membuat banyak orang tidak nyaman.

Megawati. Teguh, pendiam, dan memiliki pendirian kuat. Ia tidak banyak berbicara, tetapi dikenal memiliki daya tahan politik yang luar biasa.

SBY. Santun, diplomatis, dan sangat berhati-hati. Ia suka mempertimbangkan banyak hal sebelum mengambil keputusan, tetapi terkadang dianggap terlalu lambat.

Jokowi. Sederhana, pragmatis, dan berorientasi hasil. Ia lebih suka bekerja langsung daripada banyak berteori, tetapi gaya politiknya juga menuai kritik, terutama terkait dinasti politik.

Prabowo. Tegas, ekspresif, ambisius, dan berjiwa komando. Ia memiliki karakter kuat, tetapi temperamen dan rekam jejak masa lalunya juga menjadi bahan kontroversi.

Delapan presiden, delapan karakter, delapan cara memandang kekuasaan. Menurutmu, siapa yang memiliki karakter kepemimpinan paling kuat? Tulis di bawah—karena...`,
    scriptWithTitle: `8 Presiden Indonesia, 8 Kepribadian yang Berbeda!

Indonesia pernah dipimpin delapan presiden. Namun, masing-masing memiliki karakter, cara berpikir, dan gaya kepemimpinan yang sangat berbeda.

Soekarno. Karismatik, flamboyan, dan visioner. Ia mampu membakar semangat rakyat melalui pidato, tetapi ambisi politiknya juga membuat kekuasaan semakin terpusat.

Soeharto. Pendiam, tenang, dan penuh perhitungan. Ia bukan tipe pemimpin yang banyak bicara, tetapi sangat kuat dalam mengendalikan kekuasaan. Namun, pemerintahannya dikenal otoriter dan sarat kontroversi.

Habibie. Cerdas, idealis, dan inovatif. Seorang pemikir yang berani mengambil keputusan besar, meskipun masa kepemimpinannya sangat singkat.

Gus Dur. Humoris, humanis, berani, dan sulit ditebak. Ia sering melawan arus, bahkan ketika pandangannya membuat banyak orang tidak nyaman.

Megawati. Teguh, pendiam, dan memiliki pendirian kuat. Ia tidak banyak berbicara, tetapi dikenal memiliki daya tahan politik yang luar biasa.

SBY. Santun, diplomatis, dan sangat berhati-hati. Ia suka mempertimbangkan banyak hal sebelum mengambil keputusan, tetapi terkadang dianggap terlalu lambat.

Jokowi. Sederhana, pragmatis, dan berorientasi hasil. Ia lebih suka bekerja langsung daripada banyak berteori, tetapi gaya politiknya juga menuai kritik, terutama terkait dinasti politik.

Prabowo. Tegas, ekspresif, ambisius, dan berjiwa komando. Ia memiliki karakter kuat, tetapi temperamen dan rekam jejak masa lalunya juga menjadi bahan kontroversi.

Delapan presiden, delapan karakter, delapan cara memandang kekuasaan. Menurut Anda, siapa yang memiliki karakter kepemimpinan paling kuat?`,
    loopBridgeHint:
      'Penutup "...Tulis di bawah—karena..." menyambung mulus ke pembuka "...delapan presiden pernah memimpin Indonesia. Namun, masing-masing memiliki karakter..." sekaligus visual Istana kembali ke galeri 8 presiden.',
    publishKit: {
      ytTitleSuffix: '#Shorts #PresidenIndonesia #SejarahIndonesia #Kepemimpinan',
      ytDescription: `Indonesia pernah dipimpin delapan presiden dari masa kemerdekaan hingga era kini—masing-masing membawa kepribadian, kekuatan, sekaligus catatan sejarah tersendiri:

1. Soekarno (1945–1967): Karismatik, flamboyan, visioner, orator ulung, dengan kekuasaan yang makin terpusat.
2. Soeharto (1967–1998): Pendiam, tenang, penuh perhitungan, kuat mengendalikan kekuasaan, namun dikenal otoriter dan sarat kontroversi.
3. B.J. Habibie (1998–1999): Cerdas, idealis, inovatif, berani mengambil keputusan besar di masa singkat.
4. Abdurrahman Wahid / Gus Dur (1999–2001): Humoris, humanis, berani, dan kerap melawan arus.
5. Megawati Soekarnoputri (2001–2004): Teguh, pendiam, berpendirian kuat, berdaya tahan politik tinggi.
6. Susilo Bambang Yudhoyono / SBY (2004–2014): Santun, diplomatis, hati-hati, namun kadang dinilai terlalu lambat.
7. Joko Widodo / Jokowi (2014–2024): Sederhana, pragmatis, berorientasi hasil, namun menuai kritik terkait dinasti politik.
8. Prabowo Subianto (2024–sekarang): Tegas, ekspresif, ambisius, berjiwa komando, dengan catatan diskusi soal temperamen dan rekam jejak masa lalu.

Menurutmu, siapa Presiden RI yang memiliki karakter kepemimpinan paling kuat? Tulis pilihan dan alasanmu di komentar!`,
      ytTags:
        '8 presiden indonesia, karakter presiden indonesia, soekarno, soeharto, habibie, gus dur, megawati, sby, jokowi, prabowo subianto, sejarah kepemimpinan, shorts sejarah',
      ytHashtags:
        '#Shorts #PresidenIndonesia #SejarahNasional #Kepemimpinan #Indonesia #NewsAiStory',
      fbReelsCaption: `8 Presiden Indonesia, 8 kepribadian dan cara memandang kekuasaan yang sangat berbeda! 🇮🇩

Dari Soekarno yang karismatik, Soeharto yang penuh perhitungan, Habibie yang inovatif, Gus Dur yang humanis, Megawati yang teguh, SBY yang diplomatis, Jokowi yang pragmatis, hingga Prabowo yang berjiwa komando.

Menurutmu, siapa yang punya karakter kepemimpinan paling kuat? Tulis nama dan alasanmu di komentar! 👇`,
      fbReelsHashtags:
        '#PresidenIndonesia #SejarahIndonesia #Kepemimpinan #TokohBangsa #NewsAiStory',
      coverOverlayText: 'BEDA JAUH !!!',
      pinnedComment:
        'Delapan presiden, delapan karakter, delapan cara memandang kekuasaan dari 1945 hingga kini. Menurut Anda, presiden mana yang memiliki karakter kepemimpinan paling kuat? Tulis nama & alasanmu dengan santun di bawah! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Beda jauh! Delapan Presiden Indonesia memiliki karakter, cara berpikir, kekuatan, sekaligus catatan kritik yang sangat berbeda dalam memimpin bangsa.',
        narrativeChronology: `Sejak kemerdekaan 1945 hingga hari ini, Indonesia telah dipimpin delapan presiden dengan watak kepemimpinan yang kontras satu sama lain:

1. Soekarno: Karismatik, flamboyan, dan visioner—mampu membakar semangat rakyat lewat pidato, namun ambisi politiknya membuat kekuasaan makin terpusat.
2. Soeharto: Pendiam, tenang, dan penuh perhitungan—kuat mengendalikan stabilitas kekuasaan, tetapi pemerintahannya dikenal otoriter dan sarat kontroversi.
3. B.J. Habibie: Cerdas, idealis, dan inovatif—pemikir yang berani mengambil keputusan besar meski menjabat sangat singkat.
4. Gus Dur: Humoris, humanis, berani, dan sulit ditebak—sering melawan arus walau memicu ketidaknyamanan banyak pihak.
5. Megawati Soekarnoputri: Teguh, pendiam, dan berpendirian kuat dengan daya tahan politik luar biasa.
6. SBY: Santun, diplomatis, dan sangat berhati-hati—selalu menimbang banyak hal walau terkadang dinilai terlalu lambat.
7. Jokowi: Sederhana, pragmatis, dan berorientasi hasil—gemar bekerja langsung di lapangan, namun menuai kritik terutama terkait isu dinasti politik.
8. Prabowo Subianto: Tegas, ekspresif, ambisius, dan berjiwa komando—berkarakter kuat, namun temperamen serta rekam jejak masa lalunya tetap menjadi sorotan.`,
        narrativeDebate: `Setiap era menuntut gaya kepemimpinan yang berbeda—ada masa revolusi, konsolidasi pembangunan, transisi reformasi, demokrasi elektoral, hingga tantangan global modern.

Tak heran jika publik menilai kelebihan maupun kekurangan tiap presiden dengan sudut pandang yang beragam, tergantung nilai apa yang paling diutamakan: ketegasan, empati, diplomasi, inovasi, atau kerja lapangan.`,
        narrativeBullets: `Ringkasan 8 Karakter Presiden RI:
1. Soekarno — Karismatik & Visioner
2. Soeharto — Tenang & Penuh Perhitungan
3. Habibie — Cerdas & Inovatif
4. Gus Dur — Humanis & Melawan Arus
5. Megawati — Teguh & Tahan Uji
6. SBY — Santun & Diplomatis
7. Jokowi — Pragmatis & Orientasi Hasil
8. Prabowo — Tegas & Berjiwa Komando`,
        closingCta:
          'Delapan presiden, delapan karakter, delapan cara memandang kekuasaan. Menurut Anda, siapa yang memiliki karakter kepemimpinan paling kuat? Tulis pendapatmu di kolom komentar!',
        hashtagsTopic: ['#PresidenIndonesia', '#SejarahIndonesia', '#Kepemimpinan'],
        hashtagsNational: ['#TokohBangsa', '#PolitikIndonesia', '#Nasional'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul 8 Presiden Indonesia, 8 Kepribadian',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Title Card & Historical Seal',
        techniqueTags: ['News AiStory', 'Sejarah Nasional'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Beda Jauh! 8 Presiden RI dengan Karakter Berbeda',
        shortTitle: '8 Presiden, 8 Cara Memimpin',
        start: 2.8,
        end: 8.8,
        durationLabel: '00:02 – 00:08',
        voLine:
          '...delapan presiden pernah memimpin Indonesia. Namun, masing-masing memiliki karakter, cara berpikir, dan gaya kepemimpinan yang sangat berbeda!',
        techniqueTitle: 'Galeri 8 Presiden RI di Latar Istana Merdeka',
        techniqueTags: ['Full-Screen Collage', 'Hook 8 Presiden'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Presiden ke-1: Ir. Soekarno (1945–1967)',
        shortTitle: 'Karismatik, Flamboyan & Visioner',
        start: 8.8,
        end: 15.6,
        durationLabel: '00:08 – 00:15',
        voLine:
          'Soekarno. Karismatik, flamboyan, dan visioner. Ia mampu membakar semangat rakyat melalui pidato, tetapi ambisi politiknya juga membuat kekuasaan semakin terpusat.',
        techniqueTitle: 'Potret Resmi Presiden Soekarno · Era Kemerdekaan',
        techniqueTags: ['Potret Resmi', 'Soekarno'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Presiden ke-2: Soeharto (1967–1998)',
        shortTitle: 'Tenang, Terhitung & Otoriter',
        start: 15.6,
        end: 24.4,
        durationLabel: '00:15 – 00:24',
        voLine:
          'Soeharto. Pendiam, tenang, dan penuh perhitungan. Ia bukan tipe pemimpin yang banyak bicara, tetapi sangat kuat dalam mengendalikan kekuasaan. Namun, pemerintahannya dikenal otoriter dan sarat kontroversi.',
        techniqueTitle: 'Potret Resmi Presiden Soeharto · Orde Baru',
        techniqueTags: ['Potret Resmi', 'Soeharto'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Presiden ke-3: B.J. Habibie (1998–1999)',
        shortTitle: 'Cerdas, Idealis & Inovatif',
        start: 24.4,
        end: 30.8,
        durationLabel: '00:24 – 00:30',
        voLine:
          'Habibie. Cerdas, idealis, dan inovatif. Seorang pemikir yang berani mengambil keputusan besar, meskipun masa kepemimpinannya sangat singkat.',
        techniqueTitle: 'Potret Resmi Presiden B.J. Habibie · Transisi Reformasi',
        techniqueTags: ['Potret Resmi', 'Habibie'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Presiden ke-4: Abdurrahman Wahid / Gus Dur (1999–2001)',
        shortTitle: 'Humoris, Humanis & Berani',
        start: 30.8,
        end: 37.2,
        durationLabel: '00:30 – 00:37',
        voLine:
          'Gus Dur. Humoris, humanis, berani, dan sulit ditebak. Ia sering melawan arus, bahkan ketika pandangannya membuat banyak orang tidak nyaman.',
        techniqueTitle: 'Potret Resmi Presiden Gus Dur · Pluralisme',
        techniqueTags: ['Potret Resmi', 'Gus Dur'],
      },
      {
        id: 'scene-06',
        index: '06',
        title: 'Presiden ke-5: Megawati Soekarnoputri (2001–2004)',
        shortTitle: 'Teguh & Berpendirian Kuat',
        start: 37.2,
        end: 43.4,
        durationLabel: '00:37 – 00:43',
        voLine:
          'Megawati. Teguh, pendiam, dan memiliki pendirian kuat. Ia tidak banyak berbicara, tetapi dikenal memiliki daya tahan politik yang luar biasa.',
        techniqueTitle: 'Potret Resmi Presiden Megawati Soekarnoputri',
        techniqueTags: ['Potret Resmi', 'Megawati'],
      },
      {
        id: 'scene-07',
        index: '07',
        title: 'Presiden ke-6: Susilo Bambang Yudhoyono / SBY (2004–2014)',
        shortTitle: 'Santun, Diplomatis & Hati-Hati',
        start: 43.4,
        end: 50.4,
        durationLabel: '00:43 – 00:50',
        voLine:
          'SBY. Santun, diplomatis, dan sangat berhati-hati. Ia suka mempertimbangkan banyak hal sebelum mengambil keputusan, tetapi terkadang dianggap terlalu lambat.',
        techniqueTitle: 'Potret Resmi Presiden SBY · Era Pemilu Langsung',
        techniqueTags: ['Potret Resmi', 'SBY'],
      },
      {
        id: 'scene-08',
        index: '08',
        title: 'Presiden ke-7: Joko Widodo / Jokowi (2014–2024)',
        shortTitle: 'Pragmatis & Berorientasi Hasil',
        start: 50.4,
        end: 58.2,
        durationLabel: '00:50 – 00:58',
        voLine:
          'Jokowi. Sederhana, pragmatis, dan berorientasi hasil. Ia lebih suka bekerja langsung daripada banyak berteori, tetapi gaya politiknya juga menuai kritik, terutama terkait dinasti politik.',
        techniqueTitle: 'Potret Resmi Presiden Joko Widodo',
        techniqueTags: ['Potret Resmi', 'Jokowi'],
      },
      {
        id: 'scene-09',
        index: '09',
        title: 'Presiden ke-8: Prabowo Subianto (2024–Kini)',
        shortTitle: 'Tegas, Ekspresif & Berjiwa Komando',
        start: 58.2,
        end: 65.4,
        durationLabel: '00:58 – 01:05',
        voLine:
          'Prabowo. Tegas, ekspresif, ambisius, dan berjiwa komando. Ia memiliki karakter kuat, tetapi temperamen dan rekam jejak masa lalunya juga menjadi bahan kontroversi.',
        techniqueTitle: 'Potret Resmi Presiden Prabowo Subianto',
        techniqueTags: ['Potret Resmi', 'Prabowo'],
      },
      {
        id: 'scene-10',
        index: '10',
        title: 'Penutup & Polling: Siapa Paling Kuat?',
        shortTitle: '8 Cara Memandang Kekuasaan',
        start: 65.4,
        end: 72.0,
        durationLabel: '01:05 – 01:12',
        voLine:
          'Delapan presiden, delapan karakter, delapan cara memandang kekuasaan. Menurutmu, siapa yang memiliki karakter kepemimpinan paling kuat? Tulis di bawah—karena...',
        techniqueTitle: 'Grid Polling Interaktif 8 Presiden & Seamless Loop',
        techniqueTags: ['Polling 8 Presiden', 'Seamless Loop'],
      },
    ],
    subtitles: [
      { start: 0.1, end: 2.7, text: '8 Presiden Indonesia, 8 Kepribadian yang Berbeda!' },
      { start: 2.8, end: 5.5, text: '...delapan presiden pernah memimpin Indonesia.' },
      { start: 5.5, end: 8.75, text: 'Namun, masing-masing punya karakter & gaya kepemimpinan berbeda!' },
      { start: 8.85, end: 11.4, text: 'Soekarno. Karismatik, flamboyan, dan visioner.' },
      { start: 11.4, end: 15.5, text: 'Pidatonya membakar semangat, tetapi kekuasaan makin terpusat.' },
      { start: 15.65, end: 18.6, text: 'Soeharto. Pendiam, tenang, dan penuh perhitungan.' },
      { start: 18.6, end: 21.6, text: 'Kuat mengendalikan kekuasaan dengan sedikit bicara.' },
      { start: 21.6, end: 24.3, text: 'Namun, pemerintahannya dikenal otoriter dan sarat kontroversi.' },
      { start: 24.45, end: 27.1, text: 'Habibie. Cerdas, idealis, dan inovatif.' },
      { start: 27.1, end: 30.7, text: 'Berani ambil keputusan besar meski masa jabatannya sangat singkat.' },
      { start: 30.85, end: 33.7, text: 'Gus Dur. Humoris, humanis, berani, dan sulit ditebak.' },
      { start: 33.7, end: 37.1, text: 'Kerap melawan arus walau membuat banyak orang tidak nyaman.' },
      { start: 37.25, end: 40.0, text: 'Megawati. Teguh, pendiam, dan berpendirian kuat.' },
      { start: 40.0, end: 43.3, text: 'Tak banyak bicara, tapi berdaya tahan politik luar biasa.' },
      { start: 43.45, end: 46.2, text: 'SBY. Santun, diplomatis, dan sangat berhati-hati.' },
      { start: 46.2, end: 50.3, text: 'Menimbang banyak hal, namun terkadang dianggap terlalu lambat.' },
      { start: 50.45, end: 53.5, text: 'Jokowi. Sederhana, pragmatis, dan berorientasi hasil.' },
      { start: 53.5, end: 58.1, text: 'Suka kerja langsung, namun menuai kritik soal dinasti politik.' },
      { start: 58.25, end: 61.2, text: 'Prabowo. Tegas, ekspresif, ambisius, berjiwa komando.' },
      { start: 61.2, end: 65.3, text: 'Berkarakter kuat, tapi temperamen & masa lalunya jadi kontroversi.' },
      { start: 65.45, end: 68.4, text: 'Delapan presiden, delapan cara memandang kekuasaan.' },
      { start: 68.4, end: 72.0, text: 'Siapa berkarakter paling kuat? Tulis di bawah—karena...' },
    ],
    soundCues: [
      { id: 'p8-sfx-0', time: 0.1, type: 'stamp' },
      { id: 'p8-sfx-1', time: 2.86, type: 'whoosh' },
      { id: 'p8-sfx-2', time: 8.86, type: 'paper_flip' },
      { id: 'p8-sfx-3', time: 15.66, type: 'tick' },
      { id: 'p8-sfx-4', time: 24.46, type: 'paper_flip' },
      { id: 'p8-sfx-5', time: 30.86, type: 'pop' },
      { id: 'p8-sfx-6', time: 37.26, type: 'paper_flip' },
      { id: 'p8-sfx-7', time: 43.46, type: 'tick' },
      { id: 'p8-sfx-8', time: 50.46, type: 'paper_flip' },
      { id: 'p8-sfx-9', time: 58.26, type: 'boom' },
      { id: 'p8-sfx-10', time: 65.46, type: 'stamp' },
      { id: 'p8-sfx-10b', time: 68.5, type: 'shimmer' },
    ],
    customVisual: {
      palette: 'slate-news',
      bumperEmblem: 'scale',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'BEDA JAUH !!!',
          heroProp: 'presiden_8_timeline_board',
          photoUrl: '/assets/news/news_presiden_hook_collage.jpg',
          statLabel: '1945–SEKARANG · 8 KARAKTER KEPEMIMPINAN',
        },
        {
          sceneIndex: 2,
          headlineBadge: '01 · SOEKARNO',
          heroProp: 'presiden_8_timeline_board',
          photoUrl: '/assets/news/news_presiden_1_soekarno.jpg',
          statLabel: '1945–1967 · ORATOR ULUNG · KEKUASAAN TERPUSAT',
        },
        {
          sceneIndex: 3,
          headlineBadge: '02 · SOEHARTO',
          heroProp: 'presiden_8_timeline_board',
          photoUrl: '/assets/news/news_presiden_2_soeharto.jpg',
          statLabel: '1967–1998 · KONTROL KUAT · SARAT KONTROVERSI',
        },
        {
          sceneIndex: 4,
          headlineBadge: '03 · B.J. HABIBIE',
          heroProp: 'presiden_8_timeline_board',
          photoUrl: '/assets/news/news_presiden_3_habibie.jpg',
          statLabel: '1998–1999 · PEMIKIR INOVATIF · MASA SINGKAT',
        },
        {
          sceneIndex: 5,
          headlineBadge: '04 · GUS DUR',
          heroProp: 'presiden_8_timeline_board',
          photoUrl: '/assets/news/news_presiden_4_gusdur.jpg',
          statLabel: '1999–2001 · HUMANIS · BERANI MELAWAN ARUS',
        },
        {
          sceneIndex: 6,
          headlineBadge: '05 · MEGAWATI',
          heroProp: 'presiden_8_timeline_board',
          photoUrl: '/assets/news/news_presiden_5_megawati.jpg',
          statLabel: '2001–2004 · PENDIRIAN KUAT · DAYA TAHAN TINGGI',
        },
        {
          sceneIndex: 7,
          headlineBadge: '06 · SBY',
          heroProp: 'presiden_8_timeline_board',
          photoUrl: '/assets/news/news_presiden_6_sby.jpg',
          statLabel: '2004–2014 · DIPLOMATIS · PENUH PERTIMBANGAN',
        },
        {
          sceneIndex: 8,
          headlineBadge: '07 · JOKOWI',
          heroProp: 'presiden_8_timeline_board',
          photoUrl: '/assets/news/news_presiden_7_jokowi.jpg',
          statLabel: '2014–2024 · ORIENTASI HASIL · KRITIK DINASTI',
        },
        {
          sceneIndex: 9,
          headlineBadge: '08 · PRABOWO',
          heroProp: 'presiden_8_timeline_board',
          photoUrl: '/assets/news/news_presiden_8_prabowo.jpg',
          statLabel: '2024–KINI · BERJIWA KOMANDO · SOROTAN REKAM JEJAK',
        },
        {
          sceneIndex: 10,
          headlineBadge: 'SIAPA TERKUAT?',
          heroProp: 'presiden_8_poll_versus',
          overlayProp: 'presiden_8_poll_versus',
          photoUrl: '/assets/news/news_presiden_closing_istana.jpg',
          statLabel: 'PENDAPATMU? TULIS DI KOLOM KOMENTAR!',
        },
      ],
    },
  },
  {
    id: 'pasha-ungu-usul-penjara-sekolah-anti-bullying',
    category: 'Berita Terkini · Pendidikan & Hukum',
    name: 'Pasha Ungu Usul Buat "Penjara Sekolah" di DPR untuk Cegah Perundungan Pelajar!',
    summary:
      'Anggota Komisi VIII DPR RI Sigit Purnomo (Pasha Ungu) mengusulkan konsep simulasi "penjara sekolah" saat rapat bersama Menteri PPPA pada 30 November 2026 sebagai langkah tegas menyadarkan pelajar akan konsekuensi hukum perundungan.',
    baseDuration: 37.2,
    titleOptions: [
      'Pasha Ungu Usul Buat "Penjara Sekolah" di DPR untuk Cegah Perundungan Pelajar!',
      'Merespons Kasus Kekerasan Maut Siswa, Pasha Ungu Dorong Edukasi Hukum Rutin di Sekolah!',
      'Bukan Menakuti Anak! Ini Maksud Konsep "School Prison" yang Diusulkan Pasha Ungu di Senayan!',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...untuk mencegah kekerasan pelajar! Anggota DPR Pasha Ungu mengusulkan konsep penjara sekolah di hadapan Menteri PPPA!

Gagasan itu muncul di Senayan pada 30 November 2026 usai rentetan kasus perundungan brutal, termasuk tragedi siswi di Malang.

Pasha menegaskan penjara sekolah bukan memenjarakan anak, melainkan simulasi tegas soal konsekuensi hukum dan masa depan yang hilang.

Ia mendorong pemutaran video edukasi dan arahan polisi rutin setiap pagi sebelum belajar dengan menggandeng empat kementerian lembaga.

Menurutmu simulasi penjara sekolah efektif menekan perundungan atau cukup bimbingan guru dan orang tua? Tulis di bawah—karena usulan ini...`,
    scriptWithTitle: `Pasha Ungu Usul Buat "Penjara Sekolah" di DPR untuk Cegah Perundungan Pelajar!

Untuk mencegah kekerasan pelajar! Anggota DPR Pasha Ungu mengusulkan konsep penjara sekolah di hadapan Menteri PPPA!

Gagasan itu muncul di Senayan pada 30 November 2026 usai rentetan kasus perundungan brutal, termasuk tragedi siswi di Malang.

Pasha menegaskan penjara sekolah bukan memenjarakan anak, melainkan simulasi tegas soal konsekuensi hukum dan masa depan yang hilang.

Ia mendorong pemutaran video edukasi dan arahan polisi rutin setiap pagi sebelum belajar dengan menggandeng empat kementerian lembaga.

Menurutmu simulasi penjara sekolah efektif menekan perundungan atau cukup bimbingan guru dan orang tua? Tulis pilihanmu di komentar!`,
    loopBridgeHint:
      'Penutup "...karena usulan ini..." menyambung langsung ke pembuka "...untuk mencegah kekerasan pelajar! Anggota DPR Pasha Ungu mengusulkan konsep penjara sekolah di hadapan Menteri PPPA!" sekaligus visual kembali mulus ke awal.',
    publishKit: {
      ytTitleSuffix: '#Shorts #PashaUngu #PenjaraSekolah #StopBullying',
      ytDescription: `Anggota Komisi VIII DPR RI Sigit Purnomo Syamsuddin Said (Pasha Ungu) melontarkan gagasan "penjara sekolah" atau school prison dalam Rapat Kerja bersama Menteri Pemberdayaan Perempuan dan Perlindungan Anak (PPPA) di Kompleks Parlemen Senayan, Jakarta, Senin (30/11/2026).

Poin utama usulan Pasha Ungu untuk menekan maraknya perundungan (bullying) pelajar:
1. Bukan Penjara Fisik: Simulasi visual agar siswa paham dampak pidana dan masa depan yang hilang bila nekat melakukan kekerasan.
2. Edukasi Pagi Hari: Pemutaran video edukatif singkat dan arahan rutin dari pihak kepolisian sebelum jam pelajaran dimulai.
3. Sinergi Lintas Sektor: Kerja sama berkelanjutan antara KemenPPPA, Kemendikdasmen, Kementerian Agama, dan Polri.

Menurutmu metode simulasi penjara sekolah efektif menimbulkan efek jera atau cukup pendekatan konseling guru dan orang tua? Tulis "SETUJU" atau "BIMBING" di komentar!`,
      ytTags:
        'pasha ungu, usul penjara sekolah, school prison, anti bullying, stop perundungan, komisi viii dpr ri, kementerian pppa, kekerasan pelajar, berita pendidikan, shorts berita',
      ytHashtags:
        '#Shorts #PashaUngu #StopBullying #PendidikanIndonesia #DPRRI #NewsAiStory',
      fbReelsCaption: `Pasha Ungu di Komisi VIII DPR RI mengusulkan konsep "Penjara Sekolah" untuk mencegah kekerasan dan perundungan pelajar! 🏫⚖️

Ia menegaskan konsep ini bukan memenjarakan anak secara nyata, melainkan simulasi visual soal konsekuensi hukum serta edukasi pagi rutin bersama polisi sebelum pelajaran dimulai.

Menurutmu cara tegas ini efektif cegah bullying atau cukup lewat bimbingan guru dan orang tua? Tulis "SETUJU" atau "BIMBING" di komentar! 👇`,
      fbReelsHashtags:
        '#PashaUngu #StopBullying #PendidikanIndonesia #AntiKekerasan #NewsAiStory',
      coverOverlayText: 'USUL PENJARA SEKOLAH',
      pinnedComment:
        'Di rapat DPR bersama Menteri PPPA (30/11/2026), Pasha Ungu mengusulkan simulasi "penjara sekolah" dan edukasi rutin sebelum belajar untuk menekan bullying pelajar. Menurutmu langkah ini efektif ("SETUJU") atau lebih baik fokus konseling ("BIMBING")? Tulis komentarmu! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Merespons maraknya kekerasan maut antar pelajar, anggota DPR Pasha Ungu mengusulkan konsep "penjara sekolah" dan edukasi polisi sebelum jam belajar dimulai!',
        narrativeChronology: `Anggota Komisi VIII DPR RI, Sigit Purnomo Syamsuddin Said atau Pasha Ungu, menyampaikan gagasan tegas dalam Rapat Kerja bersama Menteri Pemberdayaan Perempuan dan Perlindungan Anak (PPPA) di Kompleks Parlemen, Senayan, Jakarta, Senin (30/11/2026).

Usulan tersebut muncul sebagai respons atas masih maraknya kasus perundungan dan kekerasan di lingkungan sekolah, termasuk tragedi pengeroyokan maut terhadap seorang siswi di Malang.

Pasha menjelaskan bahwa istilah "penjara sekolah" atau school prison bukanlah upaya menakut-nakuti atau memenjarakan siswa secara fisik, melainkan menghadirkan simulasi visual tegas mengenai konsekuensi hukum serta hilangnya masa depan jika pelajar melakukan kekerasan. Selain itu, ia mendorong pemutaran video edukatif atau pengarahan rutin kepolisian sebelum jam belajar dimulai, didukung sinergi KemenPPPA, Kemendikdasmen, Kemenag, dan Polri.`,
        narrativeDebate: `Gagasan tersebut langsung memicu diskusi hangat di kalangan pendidik dan orang tua murid. Sebagian mendukung langkah shock therapy edukatif agar siswa sejak dini memahami bahwa perundungan memiliki risiko hukum serius, bukan sekadar kenakalan biasa.

Di sisi lain, sejumlah kalangan menekankan agar pendekatan visual tegas tersebut tetap diimbangi penguatan bimbingan konseling di sekolah dan pengawasan hangat dari keluarga di rumah.`,
        narrativeBullets: `Tiga gagasan Pasha Ungu dalam Rapat Komisi VIII DPR RI (30 November 2026):
1. Simulasi "Penjara Sekolah": Memperlihatkan secara visual dampak pidana dan rusaknya masa depan pelaku bullying.
2. Edukasi Pagi Rutin: Pemutaran video kesadaran hukum dan arahan kepolisian sebelum jam belajar dimulai.
3. Kolaborasi 4 Lembaga: Sinergi KemenPPPA, Kemendikdasmen, Kementerian Agama, dan Polri.`,
        closingCta:
          'Menurutmu apakah simulasi "penjara sekolah" ini perlu diterapkan di sekolah-sekolah untuk menekan angka bullying, atau lebih efektif memperkuat pembinaan guru dan orang tua? Tulis "SETUJU" atau "BIMBING" di kolom komentar!',
        hashtagsTopic: ['#PashaUngu', '#PenjaraSekolah', '#StopBullying', '#DPRRI'],
        hashtagsNational: ['#PendidikanIndonesia', '#PerlindunganAnak', '#BeritaNasional'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Usulan Penjara Sekolah Pasha Ungu',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Legal Scale',
        techniqueTags: ['News AiStory', 'Pendidikan & Hukum'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Usulan Penjara Sekolah di Komisi VIII DPR',
        shortTitle: 'Gagasan Tegas Pasha Ungu di DPR RI!',
        start: 2.8,
        end: 9.4,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...untuk mencegah kekerasan pelajar! Anggota DPR Pasha Ungu mengusulkan konsep penjara sekolah di hadapan Menteri PPPA!',
        techniqueTitle: 'Full-Screen Rapat Komisi VIII Senayan + Loop Anchor',
        techniqueTags: ['Full-Screen Photo', 'Hook DPR'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Latar Belakang Tragedi Perundungan Pelajar',
        shortTitle: 'Prihatin Tragedi Perundungan Siswi',
        start: 9.4,
        end: 16.4,
        durationLabel: '00:09 – 00:16',
        voLine:
          'Gagasan itu muncul di Senayan pada 30 November 2026 usai rentetan kasus perundungan brutal, termasuk tragedi siswi di Malang.',
        techniqueTitle: 'Full-Screen Bangku Duka Sekolah + Pan Motion',
        techniqueTags: ['Full-Screen Photo', 'Darurat Bullying'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Penjelasan Simulasi School Prison & Sinergi',
        shortTitle: 'Bukan Menakuti, Tapi Sadarkan Dampak',
        start: 16.4,
        end: 23.4,
        durationLabel: '00:16 – 00:23',
        voLine:
          'Pasha menegaskan penjara sekolah bukan memenjarakan anak, melainkan simulasi tegas soal konsekuensi hukum dan masa depan yang hilang.',
        techniqueTitle: 'Papan 3 Poin Usulan Penjara Sekolah DPR',
        techniqueTags: ['Vector Board', 'School Prison'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Edukasi Pagi Rutin Bersama Polisi & Sekolah',
        shortTitle: 'Libatkan Polisi & Video Sebelum Belajar',
        start: 23.4,
        end: 30.4,
        durationLabel: '00:23 – 00:30',
        voLine:
          'Ia mendorong pemutaran video edukasi dan arahan polisi rutin setiap pagi sebelum belajar dengan menggandeng empat kementerian lembaga.',
        techniqueTitle: 'Full-Screen Kelas Edukasi Anti-Bullying',
        techniqueTags: ['Full-Screen Photo', 'Sinergi Lembaga'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Polling Publik Setuju vs Bimbing & Loop',
        shortTitle: 'Cara Efektif Tekan Bullying Pelajar',
        start: 30.4,
        end: 37.2,
        durationLabel: '00:30 – 00:37',
        voLine:
          'Menurutmu simulasi penjara sekolah efektif menekan perundungan atau cukup bimbingan guru dan orang tua? Tulis di bawah—karena usulan ini...',
        techniqueTitle: 'Kartu Voting Setuju vs Bimbing + Visual Loop ke Awal',
        techniqueTags: ['Voting Komentar', 'Visual Loop'],
      },
    ],
    subtitles: [
      {
        start: 2.8,
        end: 6.1,
        text: '...untuk mencegah kekerasan pelajar! Anggota DPR Pasha Ungu',
      },
      {
        start: 6.1,
        end: 9.35,
        text: 'mengusulkan konsep penjara sekolah di hadapan Menteri PPPA!',
      },
      {
        start: 9.45,
        end: 12.9,
        text: 'Gagasan itu muncul di Senayan pada 30 November 2026 usai',
      },
      {
        start: 12.9,
        end: 16.35,
        text: 'rentetan perundungan brutal, termasuk tragedi siswi di Malang.',
      },
      {
        start: 16.45,
        end: 19.9,
        text: 'Pasha menegaskan konsep ini bukan memenjarakan anak, tapi simulasi',
      },
      {
        start: 19.9,
        end: 23.35,
        text: 'konsekuensi hukum dan masa depan yang hilang jika berbuat jahat.',
      },
      {
        start: 23.45,
        end: 26.9,
        text: 'Ia mendorong video edukasi dan arahan polisi tiap pagi sebelum belajar',
      },
      {
        start: 26.9,
        end: 30.35,
        text: 'dengan menggandeng KemenPPPA, Kemendikdasmen, Kemenag, dan Polri.',
      },
      {
        start: 30.45,
        end: 33.8,
        text: 'Simulasi penjara sekolah efektif cegah bully atau cukup bimbingan?',
      },
      {
        start: 33.8,
        end: 37.2,
        text: 'Tulis di bawah—karena usulan ini...',
      },
    ],
    soundCues: [
      { id: 'pps-sfx-0', time: 0.12, type: 'boom' },
      { id: 'pps-sfx-1b', time: 6.1, type: 'stamp' },
      { id: 'pps-sfx-2a', time: 9.46, type: 'paper_flip' },
      { id: 'pps-sfx-2b', time: 12.9, type: 'tick' },
      { id: 'pps-sfx-3a', time: 16.46, type: 'paper_flip' },
      { id: 'pps-sfx-3b', time: 19.9, type: 'stamp' },
      { id: 'pps-sfx-4a', time: 23.46, type: 'paper_flip' },
      { id: 'pps-sfx-4b', time: 26.9, type: 'boom' },
      { id: 'pps-sfx-5a', time: 30.46, type: 'stamp' },
    ],
    customVisual: {
      palette: 'slate-news',
      bumperEmblem: 'scale',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'USUL PENJARA SEKOLAH',
          heroProp: 'breaking_mic',
          statLabel: 'RAPAT KOMISI VIII DPR RI · SENIN 30 NOVEMBER 2026',
          photoUrl: '/assets/news/news_pasha_penjara_sekolah.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: 'RESPON KASUS MAUT!',
          heroProp: 'warning',
          statLabel: 'BERAWAL DARI MARAKNYA KEKERASAN ANAK SEKOLAH',
          photoUrl: '/assets/news/news_malang_memorial_desk.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: 'SIMULASI HUKUM!',
          heroProp: 'pasha_penjara_sekolah_board',
          statLabel: 'KEMENPPPA · KEMENDIKDASMEN · KEMENAG · POLRI',
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: 'EDUKASI PAGI HARI!',
          heroProp: 'gavel_law',
          statLabel: 'ARAHAN RUTIN BAHAYA & SANKSI HUKUM PERUNDUNGAN',
          photoUrl: '/assets/news/news_edukasi_anti_bully.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'SETUJU KONSEP INI?',
          heroProp: 'pasha_penjara_sekolah_poll_versus',
          statLabel: 'TULIS "SETUJU" ATAU "BIMBING" DI KOMENTAR!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
  {
    id: 'bersih-bersih-polri-anak-buah-listyo-dipecat',
    category: 'Berita Terkini · Hukum & Etik Polri',
    name: 'Gerbong Bersih-Bersih Polri! Anak Buah Listyo Sigit Prabowo Resmi Dipecat PTDH!',
    summary:
      'Di era kepemimpinan Kapolri Jenderal Pol. Suyudi Ario Seto bersama penerapan Perpol Nomor 4 Tahun 2026, gerbong penegakan etik menyapu jajaran eks anak buah Listyo Sigit Prabowo—mulai dari perwira tinggi hingga perwira menengah—buntut kasus penyadapan ilegal dan dugaan makar.',
    baseDuration: 37.2,
    titleOptions: [
      'Gerbong Bersih-Bersih Polri! Anak Buah Listyo Sigit Prabowo Resmi Dipecat PTDH!',
      'Dari Irjen hingga Kombes! Deretan Perwira Dekat Eks Kapolri Kena Sapu Sidang Etik Polri!',
      'Perpol 4/2026 & Mutasi Beruntun! Begini Langkah Kapolri Suyudi Benahi Tubuh Kepolisian!',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...hingga puncaknya memutus mata rantai! Satu per satu anak buah Listyo Sigit Prabowo resmi dipecat tidak dengan hormat dari Polri!

Sepanjang November 2026, majelis etik menjatuhkan PTDH kepada Irjen Ahrie Sonta, Irjen Eko Hadi Santoso, hingga Brigjen Tedjo Kusumo.

Sejumlah perwira menengah juga ikut terseret dalam pusaran penyadapan ilegal dan dugaan makar, meski beberapa memilih mengajukan banding.

Di bawah Kapolri Suyudi Ario Seto, aturan etik diperketat lewat Perpol nomor empat tahun dua ribu dua puluh enam disertai rotasi besar.

Menurutmu langkah bersih-bersih gerbong lama ini mutlak dituntaskan sekarang atau wajib kawal ketat proses hukumnya? Tulis di bawah—pembersihan ini berjalan...`,
    scriptWithTitle: `Gerbong Bersih-Bersih Polri! Anak Buah Listyo Sigit Prabowo Resmi Dipecat PTDH!

Hingga puncaknya memutus mata rantai! Satu per satu anak buah Listyo Sigit Prabowo resmi dipecat tidak dengan hormat dari Polri!

Sepanjang November 2026, majelis etik menjatuhkan PTDH kepada Irjen Ahrie Sonta, Irjen Eko Hadi Santoso, hingga Brigjen Tedjo Kusumo.

Sejumlah perwira menengah juga ikut terseret dalam pusaran penyadapan ilegal dan dugaan makar, meski beberapa memilih mengajukan banding.

Di bawah Kapolri Suyudi Ario Seto, aturan etik diperketat lewat Perpol nomor empat tahun dua ribu dua puluh enam disertai rotasi besar.

Menurutmu langkah bersih-bersih gerbong lama ini mutlak dituntaskan sekarang atau wajib kawal ketat proses hukumnya? Tulis pilihanmu di komentar!`,
    loopBridgeHint:
      'Penutup "...pembersihan ini berjalan..." menyambung langsung ke pembuka "...hingga puncaknya memutus mata rantai! Satu per satu anak buah Listyo Sigit Prabowo resmi dipecat tidak dengan hormat dari Polri!" sekaligus visual kembali mulus ke awal.',
    publishKit: {
      ytTitleSuffix: '#Shorts #SuyudiArioSeto #Polri #PTDH',
      ytDescription: `Gelombang bersih-bersih internal dan penegakan kode etik di tubuh Kepolisian Negara Republik Indonesia terus bergulir sepanjang November 2026 di bawah kepemimpinan Kapolri Jenderal Polisi Suyudi Ario Seto.

Menyusul penerbitan Perpol Nomor 4 Tahun 2026 tentang mekanisme sidang etik perwira tinggi serta rotasi besar-besaran perwira, sejumlah mantan pejabat teras di era eks Kapolri Listyo Sigit Prabowo resmi dijatuhi sanksi Pemberhentian Tidak Dengan Hormat (PTDH) akibat kasus penyadapan ilegal dan dugaan makar:
1. Irjen Pol. Ahrie Sonta Nasution (eks Kadivkum Polri) — divonis PTDH pada 11 November 2026.
2. Irjen Pol. Eko Hadi Santoso (eks Kadiv TIK Polri) — divonis PTDH pada 17 November 2026.
3. Brigjen Pol. Tedjo Kusumo (eks Dirintel Densus 88 AT) — divonis PTDH pada 24 November 2026.
4. Sejumlah perwira menengah turut disanksi PTDH oleh Propam Polri, di mana sebagian mengajukan banding.

Menurutmu pembenahan total di tubuh Polri ini harus terus dikawal hingga tuntas atau perlu pengawasan khusus di pengadilan? Tulis "BERSIH" atau "ADIL" di komentar!`,
      ytTags:
        'suyudi ario seto, buang orang listyo, anak buah listyo sigit dipecat, ptdh polri, ahrie sonta, eko hadi santoso, tedjo kusumo, perpol 4 2026, mutasi polri, berita hukum, shorts berita',
      ytHashtags:
        '#Shorts #KapolriSuyudi #Polri #PTDH #ReformasiPolri #BeritaHukum #NewsAiStory',
      fbReelsCaption: `Sapu bersih internal Polri berjalan tegas! Satu per satu perwira tinggi dan menengah di pusaran kasus penyadapan ilegal resmi dijatuhi sanksi PTDH sepanjang November 2026! 🚨⚖️

Mulai dari Irjen Ahrie Sonta, Irjen Eko Hadi Santoso, hingga Brigjen Tedjo Kusumo terkena vonis etik, sementara Kapolri Jenderal Suyudi Ario Seto memperketat aturan lewat Perpol Nomor 4 Tahun 2026 dan mutasi beruntun.

Menurutmu langkah bersih-bersih ini mutlak dituntaskan sampai akar atau perlu pengawasan ketat di pengadilan? Tulis "BERSIH" atau "ADIL" di komentar! 👇`,
      fbReelsHashtags:
        '#KapolriSuyudi #Polri #PTDH #BeritaHukum #ReformasiPolri #NewsAiStory',
      coverOverlayText: 'BUANG ORANG LISTYO',
      pinnedComment:
        'Sepanjang November 2026, sidang etik Polri menjatuhkan PTDH kepada Irjen Ahrie Sonta, Irjen Eko Hadi Santoso, Brigjen Tedjo Kusumo, dan sejumlah pamen buntut kasus penyadapan ilegal serta dugaan makar, seiring langkah penataan di era Kapolri Suyudi Ario Seto. Menurutmu lebih tepat "BERSIH" total sekarang atau kawal proses hukum yang "ADIL"? Tulis komentarmu! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Gelombang pemecatan dan rotasi internal Polri terus bergulir! Satu per satu mantan anak buah Listyo Sigit Prabowo resmi disanksi PTDH sepanjang November 2026.',
        narrativeChronology: `Pasca pelantikan Kapolri Jenderal Pol. Suyudi Ario Seto sejak 1 Oktober 2026, wajah kepemimpinan dan pengawasan internal di tubuh Kepolisian Negara Republik Indonesia mengalami perombakan besar-besaran melalui gelombang mutasi beruntun dan penegakan kode etik ketat.

Didukung penerbitan Peraturan Kepolisian (Perpol) Nomor 4 Tahun 2026 yang menata mekanisme sidang Komisi Kode Etik Polri (KKEP) bagi perwira tinggi, Divpropam Polri menjatuhkan sanksi Pemberhentian Tidak Dengan Hormat (PTDH) kepada sejumlah jenderal dan perwira yang terseret kasus dugaan penyadapan ilegal dan makar.

Daftar perwira tinggi yang diputus PTDH sepanjang November 2026 mencakup Irjen Pol. Ahrie Sonta Nasution (11 November), Irjen Pol. Eko Hadi Santoso (17 November), serta Brigjen Pol. Tedjo Kusumo (24 November), disusul sejumlah perwira menengah sebelum puncak putusan etik terhadap eks Kapolri Listyo Sigit Prabowo pada 30 November 2026.`,
        narrativeDebate: `Di antara perwira yang dikenai sanksi PTDH dalam rangkaian sidang tersebut, sebagian dilaporkan menempuh mekanisme banding sesuai ketentuan internal kepolisian sambil menunggu proses penyidikan pidana berjalan.

Langkah tegas membersihkan oknum di struktur strategis ini memicu dukungan luas publik yang mendambakan reformasi meritokrasi dan profesionalisme Polri, di samping dorongan kuat agar proses peradilan tetap transparan dan bebas intervensi.`,
        narrativeBullets: `Fakta perombakan dan pemecatan internal Polri (November 2026):
1. Deretan Pati PTDH: Irjen Ahrie Sonta, Irjen Eko Hadi Santoso, dan Brigjen Tedjo Kusumo.
2. Perwira Menengah Terdampak: Sejumlah pamen turut disanksi PTDH dalam perkara yang sama.
3. Penataan Organisasi: Penerapan Perpol Nomor 4 Tahun 2026 serta gelombang mutasi beruntun di era Kapolri Suyudi Ario Seto.`,
        closingCta:
          'Menurutmu dengan gelombang perombakan dan pemecatan etik ini, langkah apa yang paling penting dikawal masyarakat selanjutnya? Tulis "BERSIH" atau "ADIL" beserta pendapatmu di kolom komentar!',
        hashtagsTopic: ['#KapolriSuyudi', '#Polri', '#PTDH', '#ListyoSigit'],
        hashtagsNational: ['#BeritaHukum', '#ReformasiPolri', '#HukumIndonesia'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Gerbong Bersih-Bersih Polri',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Police Alert',
        techniqueTags: ['News AiStory', 'Hukum & Etik'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Anak Buah Eks Kapolri Dipecat Massal',
        shortTitle: 'Anak Buah Eks Kapolri Dipecat Massal!',
        start: 2.8,
        end: 9.4,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...hingga puncaknya memutus mata rantai! Satu per satu anak buah Listyo Sigit Prabowo resmi dipecat tidak dengan hormat dari Polri!',
        techniqueTitle: 'Full-Screen Doorstop Kapolri Suyudi + Loop Anchor',
        techniqueTags: ['Full-Screen Photo', 'Hook Polri'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Tiga Jenderal Kena Vonis Etik November 2026',
        shortTitle: 'Tiga Jenderal Kena Sanksi Etik',
        start: 9.4,
        end: 16.4,
        durationLabel: '00:09 – 00:16',
        voLine:
          'Sepanjang November 2026, majelis etik menjatuhkan PTDH kepada Irjen Ahrie Sonta, Irjen Eko Hadi Santoso, hingga Brigjen Tedjo Kusumo.',
        techniqueTitle: 'Full-Screen Sidang Propam Mabes Polri + Pan Motion',
        techniqueTags: ['Full-Screen Photo', 'Sidang KKEP'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Daftar Perwira Tinggi & Pamen Disanksi PTDH',
        shortTitle: 'Pati hingga Pamen Diberhentikan',
        start: 16.4,
        end: 23.4,
        durationLabel: '00:16 – 00:23',
        voLine:
          'Sejumlah perwira menengah juga ikut terseret dalam pusaran penyadapan ilegal dan dugaan makar, meski beberapa memilih mengajukan banding.',
        techniqueTitle: 'Papan Daftar Perwira Tinggi Terkena Sanksi PTDH',
        techniqueTags: ['Vector Board', 'Daftar PTDH'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Aturan Etik Perpol 4/2026 & Rotasi Massal',
        shortTitle: 'Aturan Etik Baru & Mutasi Beruntun',
        start: 23.4,
        end: 30.4,
        durationLabel: '00:23 – 00:30',
        voLine:
          'Di bawah Kapolri Suyudi Ario Seto, aturan etik diperketat lewat Perpol nomor empat tahun dua ribu dua puluh enam disertai rotasi besar.',
        techniqueTitle: 'Full-Screen Berkas Penyadapan & Audit Etik',
        techniqueTags: ['Full-Screen Photo', 'Perpol 4/2026'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Polling Publik Bersih vs Adil & Loop',
        shortTitle: 'Langkah Reformasi Polri ke Depan',
        start: 30.4,
        end: 37.2,
        durationLabel: '00:30 – 00:37',
        voLine:
          'Menurutmu langkah bersih-bersih gerbong lama ini mutlak dituntaskan sekarang atau wajib kawal ketat proses hukumnya? Tulis di bawah—pembersihan ini berjalan...',
        techniqueTitle: 'Kartu Voting Bersih vs Adil + Visual Loop ke Awal',
        techniqueTags: ['Voting Komentar', 'Visual Loop'],
      },
    ],
    subtitles: [
      {
        start: 2.8,
        end: 6.1,
        text: '...hingga puncaknya memutus mata rantai! Satu per satu',
      },
      {
        start: 6.1,
        end: 9.35,
        text: 'anak buah Listyo Sigit resmi dipecat tidak hormat dari Polri!',
      },
      {
        start: 9.45,
        end: 12.9,
        text: 'Sepanjang November 2026, majelis etik memvonis PTDH Irjen Ahrie Sonta,',
      },
      {
        start: 12.9,
        end: 16.35,
        text: 'Irjen Eko Hadi Santoso, hingga Brigjen Tedjo Kusumo.',
      },
      {
        start: 16.45,
        end: 19.9,
        text: 'Sejumlah perwira menengah ikut terseret kasus penyadapan & makar,',
      },
      {
        start: 19.9,
        end: 23.35,
        text: 'meski beberapa di antaranya memilih mengajukan banding.',
      },
      {
        start: 23.45,
        end: 26.9,
        text: 'Di era Kapolri Suyudi Ario Seto, aturan etik diperketat lewat',
      },
      {
        start: 26.9,
        end: 30.35,
        text: 'Perpol Nomor 4 Tahun 2026 disertai gelombang mutasi besar.',
      },
      {
        start: 30.45,
        end: 33.8,
        text: 'Langkah bersih-bersih ini dituntaskan sekarang atau kawal ketat?',
      },
      {
        start: 33.8,
        end: 37.2,
        text: 'Tulis di bawah—pembersihan ini berjalan...',
      },
    ],
    soundCues: [
      { id: 'syd-sfx-0', time: 0.12, type: 'boom' },
      { id: 'syd-sfx-1b', time: 6.1, type: 'stamp' },
      { id: 'syd-sfx-2a', time: 9.46, type: 'paper_flip' },
      { id: 'syd-sfx-2b', time: 12.9, type: 'tick' },
      { id: 'syd-sfx-3a', time: 16.46, type: 'paper_flip' },
      { id: 'syd-sfx-3b', time: 19.9, type: 'stamp' },
      { id: 'syd-sfx-4a', time: 23.46, type: 'paper_flip' },
      { id: 'syd-sfx-4b', time: 26.9, type: 'boom' },
      { id: 'syd-sfx-5a', time: 30.46, type: 'stamp' },
    ],
    customVisual: {
      palette: 'crimson-news',
      bumperEmblem: 'gavel',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'BUANG ORANG LISTYO',
          heroProp: 'police_siren',
          statLabel: 'ERA KAPOLRI SUYUDI ARIO SETO · BERSIH-BERSIH INTERNAL',
          photoUrl: '/assets/aistudio/suyudi2_b4208ab9.jpeg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: 'GERBONG PTDH POLRI!',
          heroProp: 'gavel_law',
          statLabel: 'BUNTUT KASUS PENYADAPAN ILEGAL & DUGAAN MAKAR',
          photoUrl: '/assets/news/news_listyo_propam_hearing.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: 'DAFTAR PERWIRA DIPECAT!',
          heroProp: 'suyudi_bersih_perwira_board',
          statLabel: 'SEJUMLAH PERWIRA MENENGAH JUGA IKUT DISANKSI',
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: 'ROMBAK STRUKTUR!',
          heroProp: 'breaking_mic',
          statLabel: 'PERPOL NOMOR 4 TAHUN 2026 & ROTASI MASSAL',
          photoUrl: '/assets/news/news_andi_sadapan_dossier.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'BERSIH TOTAL?',
          heroProp: 'suyudi_bersih_poll_versus',
          statLabel: 'TULIS "BERSIH" ATAU "ADIL" DI KOMENTAR!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
  {
    id: 'listyo-sigit-dipecat-tidak-hormat-ptdh',
    category: 'Berita Terkini · Hukum & Etik Polri',
    name: 'Mantan Kapolri Listyo Sigit Prabowo Resmi Dipecat Tidak Dengan Hormat (PTDH)!',
    summary:
      'Majelis Komisi Kode Etik Polri (KKEP) menjatuhkan sanksi Pemberhentian Tidak Dengan Hormat (PTDH) secara in absentia kepada mantan Kapolri Listyo Sigit Prabowo pada 30 November 2026 terkait kasus penyadapan ilegal dan dugaan makar—final tanpa hak banding serta menggugurkan hak pensiun.',
    baseDuration: 37.2,
    titleOptions: [
      'Mantan Kapolri Listyo Sigit Prabowo Resmi Dipecat Tidak Dengan Hormat (PTDH)!',
      'Vonis In Absentia KKEP! Listyo Sigit Dipecat dari Polri Tanpa Hak Banding & Pensiun Gugur!',
      'Buntut Kasus Penyadapan Ilegal & Makar, Majelis Etik Nyatakan Perbuatan Listyo Sigit Tercela!',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...putusan final tanpa hak banding! Mantan Kapolri Listyo Sigit Prabowo resmi dipecat tidak dengan hormat dari Polri!

Majelis KKEP pimpinan Komjen Hendro Pandowo memutus perkara secara in absentia setelah Listyo dua kali menolak panggilan sidang.

Dalam kasus penyadapan ilegal dan dugaan makar itu, majelis menyatakan perbuatannya tercela sekaligus menjatuhkan sanksi PTDH.

Karena absen hingga vonis diketok, putusan bersifat final tanpa hak banding serta menggugurkan hak pensiun maupun tunjangannya.

Menurutmu vonis etik ini sudah cukup memberi efek jera atau proses pidananya wajib dikawal sampai tuntas? Tulis di bawah—karena ini...`,
    scriptWithTitle: `Mantan Kapolri Listyo Sigit Prabowo Resmi Dipecat Tidak Dengan Hormat (PTDH)!

Putusan final tanpa hak banding! Mantan Kapolri Listyo Sigit Prabowo resmi dipecat tidak dengan hormat dari Polri!

Majelis KKEP pimpinan Komjen Hendro Pandowo memutus perkara secara in absentia setelah Listyo dua kali menolak panggilan sidang.

Dalam kasus penyadapan ilegal dan dugaan makar itu, majelis menyatakan perbuatannya tercela sekaligus menjatuhkan sanksi PTDH.

Karena absen hingga vonis diketok, putusan bersifat final tanpa hak banding serta menggugurkan hak pensiun maupun tunjangannya.

Menurutmu vonis etik ini sudah cukup memberi efek jera atau proses pidananya wajib dikawal sampai tuntas? Tulis pilihanmu di komentar!`,
    loopBridgeHint:
      'Penutup "...karena ini..." menyambung langsung ke pembuka "...putusan final tanpa hak banding! Mantan Kapolri Listyo Sigit Prabowo resmi dipecat tidak dengan hormat dari Polri!" sekaligus visual kembali mulus ke awal.',
    publishKit: {
      ytTitleSuffix: '#Shorts #ListyoSigit #PTDH #SidangEtikPolri',
      ytDescription: `Majelis Komisi Kode Etik Polri (KKEP) di Gedung Divpropam Mabes Polri, Jakarta, resmi menjatuhkan sanksi Pemberhentian Tidak Dengan Hormat (PTDH) kepada mantan Kapolri Jenderal Polisi (Purn.) Listyo Sigit Prabowo pada Senin, 30 November 2026.

Fakta utama putusan sidang etik tersebut:
1. Sidang In Absentia: Dipimpin Komjen Hendro Pandowo tanpa kehadiran Listyo Sigit setelah dua kali mangkir dan menandatangani surat penolakan hadir.
2. Amar Putusan: Dinyatakan melakukan perbuatan tercela dan dijatuhi sanksi administratif PTDH atas keterlibatan dalam perkara dugaan penyadapan ilegal (illegal access) serta dugaan makar.
3. Konsekuensi Hukum & Pensiun: Putusan bersifat final dan mengikat tanpa hak banding, serta menggugurkan hak pensiun maupun tunjangan bersifat pensiun (hanya menerima santunan Asabri dan pengembalian iuran dana pensiun sesuai aturan).

Menurutmu vonis PTDH ini sudah tepat menegakkan disiplin etik atau proses pidananya masih wajib dikawal ketat? Tulis "TEPAT" atau "PIDANA" di komentar!`,
      ytTags:
        'listyo sigit prabowo, pecat tidak hormat, ptdh polri, sidang etik kkep, divpropam mabes polri, hendro pandowo, penyadapan ilegal, makar, berita hukum, shorts berita',
      ytHashtags:
        '#Shorts #ListyoSigit #PTDH #KKEP #Polri #BeritaHukum #NewsAiStory',
      fbReelsCaption: `RESMI! Mantan Kapolri Listyo Sigit Prabowo dijatuhi sanksi Pemberhentian Tidak Dengan Hormat (PTDH) oleh Majelis Sidang KKEP Mabes Polri (30/11/2026)! ⚖️🚨

Diputus secara in absentia usai dua kali mangkir panggilan sidang terkait kasus dugaan penyadapan ilegal dan makar, putusan ini bersifat final tanpa hak banding serta menggugurkan hak pensiun.

Menurutmu sanksi etik PTDH ini sudah tepat atau proses pidananya harus terus dikawal? Tulis "TEPAT" atau "PIDANA" di komentar! 👇`,
      fbReelsHashtags:
        '#ListyoSigit #PTDH #SidangEtik #Polri #BeritaHukum #NewsAiStory',
      coverOverlayText: 'PECAT TIDAK HORMAT',
      pinnedComment:
        'Majelis KKEP Mabes Polri resmi memecat tidak dengan hormat (PTDH) eks Kapolri Listyo Sigit Prabowo secara in absentia pada 30 November 2026—final tanpa hak banding dan hak pensiun gugur. Menurutmu vonis ini sudah "TEPAT" atau proses "PIDANA" wajib dikawal sampai tuntas? Tulis pendapatmu! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Putusan final tanpa hak banding! Eks Kapolri Listyo Sigit Prabowo resmi dijatuhi sanksi Pemberhentian Tidak Dengan Hormat (PTDH) oleh Majelis Sidang Kode Etik Polri.',
        narrativeChronology: `Majelis Komisi Kode Etik Polri (KKEP) yang dipimpin oleh Komjen Pol. Hendro Pandowo di Gedung Divpropam Mabes Polri, Jakarta Selatan, Senin (30/11/2026), resmi mengetok palu pemecatan terhadap mantan Kapolri Listyo Sigit Prabowo.

Persidangan etik ini digelar secara in absentia atau tanpa kehadiran terduga pelanggar setelah Listyo Sigit tercatat dua kali menolak panggilan serta menandatangani surat penolakan hadir dalam sidang etik yang mengusut kasus dugaan penyadapan ilegal (illegal access) dan dugaan makar terhadap pemerintahan.

Dalam amar putusannya, majelis menyatakan Listyo Sigit terbukti secara sah melakukan pelanggaran berat dengan sanksi etika berupa perbuatan tercela dan sanksi administratif Pemberhentian Tidak Dengan Hormat (PTDH) sebagai anggota Polri.`,
        narrativeDebate: `Merujuk peraturan kepolisian yang berlaku, karena terduga pelanggar tidak pernah hadir hingga putusan dibacakan, vonis PTDH tersebut langsung berkekuatan final dan mengikat sehingga tidak tersedia hak mengajukan banding.

Selain kehilangan status kehormatan purnawirawan, sanksi PTDH turut menggugurkan hak pensiun serta tunjangan bersifat pensiun—sehingga yang bersangkutan hanya menerima santunan Asabri serta pengembalian iuran dana pensiun. Publik kini menyoroti langkah lanjutan agar proses pidana di pengadilan tetap berjalan transparan.`,
        narrativeBullets: `Poin lengkap vonis KKEP terhadap Listyo Sigit Prabowo (30 November 2026):
1. Diputus In Absentia: Mangkir 2 kali dan menolak menghadiri panggilan sidang etik.
2. Vonis PTDH: Dinyatakan melakukan perbuatan tercela dan dipecat tidak dengan hormat.
3. Tanpa Banding & Pensiun Gugur: Putusan bersifat final serta mencabut hak pensiun dan tunjangan.`,
        closingCta:
          'Menurutmu dengan dijatuhkannya sanksi pemecatan tidak dengan hormat secara final ini, bagaimana kelanjutan perkara pidananya? Tulis "TEPAT" atau "PIDANA" disertai pandanganmu di kolom komentar!',
        hashtagsTopic: ['#ListyoSigit', '#PTDH', '#SidangEtik', '#KKEP'],
        hashtagsNational: ['#BeritaHukum', '#Polri', '#HukumIndonesia'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Putusan PTDH Eks Kapolri Listyo Sigit',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Legal Gavel',
        techniqueTags: ['News AiStory', 'Hukum & Etik'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Eks Kapolri Listyo Sigit Resmi Dipecat PTDH',
        shortTitle: 'Putusan Resmi Sidang Etik Eks Kapolri!',
        start: 2.8,
        end: 9.4,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...putusan final tanpa hak banding! Mantan Kapolri Listyo Sigit Prabowo resmi dipecat tidak dengan hormat dari Polri!',
        techniqueTitle: 'Full-Screen Potret Sidang Etik + Loop Anchor',
        techniqueTags: ['Full-Screen Photo', 'Hook Putusan'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Putusan In Absentia Usai 2 Kali Mangkir',
        shortTitle: 'Dua Kali Mangkir Panggilan Etik',
        start: 9.4,
        end: 16.4,
        durationLabel: '00:09 – 00:16',
        voLine:
          'Majelis KKEP pimpinan Komjen Hendro Pandowo memutus perkara secara in absentia setelah Listyo dua kali menolak panggilan sidang.',
        techniqueTitle: 'Full-Screen Kursi Kosong Sidang KKEP + Pan Motion',
        techniqueTags: ['Full-Screen Photo', 'In Absentia'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Tiga Amar Vonis KKEP Divpropam Polri',
        shortTitle: 'Perbuatan Tercela hingga Gugur Pensiun',
        start: 16.4,
        end: 23.4,
        durationLabel: '00:16 – 00:23',
        voLine:
          'Dalam kasus penyadapan ilegal dan dugaan makar itu, majelis menyatakan perbuatannya tercela sekaligus menjatuhkan sanksi PTDH.',
        techniqueTitle: 'Papan 3 Amar Putusan KKEP Mabes Polri',
        techniqueTags: ['Vector Board', 'Amar Vonis'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Tanpa Hak Banding & Hak Pensiun Gugur',
        shortTitle: 'Tanpa Banding & Tunjangan Dicabut',
        start: 23.4,
        end: 30.4,
        durationLabel: '00:23 – 00:30',
        voLine:
          'Karena absen hingga vonis diketok, putusan bersifat final tanpa hak banding serta menggugurkan hak pensiun maupun tunjangannya.',
        techniqueTitle: 'Full-Screen Berkas Perkara & Palu Vonis',
        techniqueTags: ['Full-Screen Photo', 'Putusan Final'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Polling Publik Tepat vs Kawal Pidana & Loop',
        shortTitle: 'Sorotan Publik Pasca Vonis Etik',
        start: 30.4,
        end: 37.2,
        durationLabel: '00:30 – 00:37',
        voLine:
          'Menurutmu vonis etik ini sudah cukup memberi efek jera atau proses pidananya wajib dikawal sampai tuntas? Tulis di bawah—karena ini...',
        techniqueTitle: 'Kartu Voting Tepat vs Pidana + Visual Loop ke Awal',
        techniqueTags: ['Voting Komentar', 'Visual Loop'],
      },
    ],
    subtitles: [
      {
        start: 2.8,
        end: 6.1,
        text: '...putusan final tanpa hak banding! Eks Kapolri Listyo Sigit',
      },
      {
        start: 6.1,
        end: 9.35,
        text: 'resmi dipecat tidak dengan hormat dari Polri!',
      },
      {
        start: 9.45,
        end: 12.9,
        text: 'Majelis KKEP pimpinan Komjen Hendro Pandowo memutus in absentia',
      },
      {
        start: 12.9,
        end: 16.35,
        text: 'setelah Listyo dua kali menolak panggilan sidang etik.',
      },
      {
        start: 16.45,
        end: 19.9,
        text: 'Dalam kasus penyadapan ilegal dan dugaan makar itu,',
      },
      {
        start: 19.9,
        end: 23.35,
        text: 'majelis menyatakan perbuatan tercela dan menjatuhkan sanksi PTDH.',
      },
      {
        start: 23.45,
        end: 26.9,
        text: 'Karena absen hingga vonis diketok, putusan bersifat final',
      },
      {
        start: 26.9,
        end: 30.35,
        text: 'tanpa hak banding dan menggugurkan hak pensiun maupun tunjangan.',
      },
      {
        start: 30.45,
        end: 33.8,
        text: 'Vonis etik ini sudah cukup atau proses pidananya wajib dikawal?',
      },
      {
        start: 33.8,
        end: 37.2,
        text: 'Tulis di bawah—karena ini...',
      },
    ],
    soundCues: [
      { id: 'ptdh-sfx-0', time: 0.12, type: 'boom' },
      { id: 'ptdh-sfx-1b', time: 6.1, type: 'stamp' },
      { id: 'ptdh-sfx-2a', time: 9.46, type: 'paper_flip' },
      { id: 'ptdh-sfx-2b', time: 12.9, type: 'tick' },
      { id: 'ptdh-sfx-3a', time: 16.46, type: 'paper_flip' },
      { id: 'ptdh-sfx-3b', time: 19.9, type: 'stamp' },
      { id: 'ptdh-sfx-4a', time: 23.46, type: 'paper_flip' },
      { id: 'ptdh-sfx-4b', time: 26.9, type: 'boom' },
      { id: 'ptdh-sfx-5a', time: 30.46, type: 'stamp' },
    ],
    customVisual: {
      palette: 'crimson-news',
      bumperEmblem: 'gavel',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'PECAT TIDAK HORMAT',
          heroProp: 'gavel_law',
          statLabel: 'KKEP MABES POLRI · SENIN 30 NOVEMBER 2026',
          photoUrl: '/assets/aistudio/Screenshot_20261201_070927_YouTube_572121f2.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: 'SIDANG IN ABSENTIA!',
          heroProp: 'police_siren',
          statLabel: 'DIPIMPIN KOMJEN HENDRO PANDOWO DI DIVPROPAM',
          photoUrl: '/assets/news/news_listyo_kkep_chair.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: 'TIGA POIN VONIS!',
          heroProp: 'listyo_ptdh_putusan_board',
          statLabel: 'KASUS PENYADAPAN ILEGAL LIMS & DUGAAN MAKAR',
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: 'PENSIUN GUGUR!',
          heroProp: 'gavel_law',
          statLabel: 'PUTUSAN ETIK BERSIFAT FINAL & MENGIKAT',
          photoUrl: '/assets/news/news_listyo_dossier_gavel.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'LANJUT PIDANA?',
          heroProp: 'listyo_ptdh_poll_versus',
          statLabel: 'TULIS "TEPAT" ATAU "PIDANA" DI KOMENTAR!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
  {
    id: 'prabowo-peluk-dasad-latif-doa-sombong',
    category: 'Berita Terkini · Nasional & Moralitas',
    name: "Prabowo Peluk Das'ad Latif Usai Doa Singgung Pejabat Sombong dan Pengkhianatan!",
    summary:
      "Presiden Prabowo Subianto bangkit dari kursinya dan langsung memeluk hangat Ustadz Das'ad Latif usai sang pendakwah memimpin doa yang menyinggung pejabat sombong, serakah, korupsi, dan pengkhianatan negara di puncak HUT ke-62 Golkar di Sentul (29/11/2026).",
    baseDuration: 37.2,
    titleOptions: [
      "Prabowo Peluk Das'ad Latif Usai Doa Singgung Pejabat Sombong dan Pengkhianatan!",
      "Momen Haru di Sentul! Doa Tajam Ustadz Das'ad Latif Disambut Pelukan Hangat Presiden Prabowo!",
      "Singgung Korupsi hingga Politik Mengorbankan Kebenaran, Doa Das'ad Latif Bikin Seisi Ruang Riuh!",
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...pejabat yang sombong dan berkhianat! Doa keras Ustadz Das'ad Latif langsung disambut pelukan Presiden Prabowo!

Di puncak HUT ke-62 Golkar di Sentul, Ustadz Das'ad memohon agar pejabat diberi hati yang lembut serta dijauhkan dari sifat serakah.

Ia juga berdoa agar pemimpin tak mengorbankan kebenaran demi politik, serta bangsa ini dijauhkan dari korupsi dan pengkhianatan.

Begitu doa selesai dan ia turun panggung, Presiden Prabowo langsung menghampiri lalu memeluknya disambut tepuk tangan riuh hadirin.

Menurutmu doa tajam seperti ini tepat menyentil elite kekuasaan atau jadi pengingat bersama? Tulis di bawah—agar tak ada...`,
    scriptWithTitle: `Prabowo Peluk Das'ad Latif Usai Doa Singgung Pejabat Sombong dan Pengkhianatan!

Pejabat yang sombong dan berkhianat! Doa keras Ustadz Das'ad Latif langsung disambut pelukan Presiden Prabowo!

Di puncak HUT ke-62 Golkar di Sentul, Ustadz Das'ad memohon agar pejabat diberi hati yang lembut serta dijauhkan dari sifat serakah.

Ia juga berdoa agar pemimpin tak mengorbankan kebenaran demi politik, serta bangsa ini dijauhkan dari korupsi dan pengkhianatan.

Begitu doa selesai dan ia turun panggung, Presiden Prabowo langsung menghampiri lalu memeluknya disambut tepuk tangan riuh hadirin.

Menurutmu doa tajam seperti ini tepat menyentil elite kekuasaan atau jadi pengingat bersama? Tulis pilihanmu di komentar!`,
    loopBridgeHint:
      'Penutup "...agar tak ada..." menyambung langsung ke pembuka "...pejabat yang sombong dan berkhianat! Doa keras Ustadz Das\'ad Latif langsung disambut pelukan Presiden Prabowo!" sekaligus visual kembali mulus ke awal.',
    publishKit: {
      ytTitleSuffix: "#Shorts #Prabowo #DasadLatif #DoaPejabat",
      ytDescription: `Momen penuh makna terjadi pada puncak perayaan HUT ke-62 Partai Golkar di Sentul International Convention Center (SICC), Bogor, Minggu malam (29/11/2026).

Pendakwah Ustadz Das'ad Latif yang memimpin doa menyampaikan permohonan yang menyentuh langsung persoalan moralitas pejabat dan kekuasaan:
1. Pejabat Sombong & Serakah: Memohon agar Allah melembutkan hati para pejabat yang kerap berubah sombong setelah meraih kedudukan serta menjauhkan dari keserakahan.
2. Kebenaran vs Politik: Mengingatkan agar pemimpin tidak mengorbankan kebenaran demi kepentingan politik semata.
3. Korupsi & Pengkhianatan: Memohon agar Indonesia dijauhkan dari korupsi, pengkhianatan terhadap negara, dan kebiasaan mencari pembenaran atas kesalahan.

Begitu Ustadz Das'ad turun dari panggung, Presiden Prabowo Subianto bangkit dari tempat duduk, menghampiri, dan langsung memeluk erat sang ustadz diiringi tepuk tangan riuh tamu undangan.

Menurutmu pesan doa ini paling tepat menyentil siapa dan menjadi pengingat apa bagi para pemimpin? Tulis "TEPAT" atau "PENGINGAT" di komentar!`,
      ytTags:
        "prabowo subianto, das'ad latif, ustadz dasad latif, prabowo peluk dasad latif, doa pejabat sombong, pengkhianatan negara, hut golkar 62, sicc sentul, berita terkini, shorts berita",
      ytHashtags:
        "#Shorts #Prabowo #DasadLatif #DoaUntukNegeri #BeritaNasional #NewsAiStory",
      fbReelsCaption: `Merinding dan mengharukan! Usai memimpin doa yang menyinggung pejabat sombong, serakah, korupsi, hingga pengkhianatan negara, Ustadz Das'ad Latif langsung dipeluk erat Presiden Prabowo Subianto! 🤲🇮🇩

Momen itu terjadi di hadapan ribuan hadirin dan pejabat di SICC Sentul (29/11/2026), langsung disambut tepuk tangan riuh seisi ruangan.

Menurutmu doa lantang Ustadz Das'ad ini sentilan tepat bagi elite atau pengingat moral bersama? Tulis "TEPAT" atau "PENGINGAT" di komentar! 👇`,
      fbReelsHashtags:
        "#Prabowo #DasadLatif #DoaUntukBangsa #AntiKorupsi #BeritaNasional #NewsAiStory",
      coverOverlayText: 'SOMBONG PENGKHIANAT',
      pinnedComment:
        'Usai doa Ustadz Das\'ad Latif yang menyinggung pejabat sombong, pengkhianatan negara, dan politik yang mengorbankan kebenaran, Presiden Prabowo langsung bangkit dan memeluknya di hadapan para elite. Menurutmu pesan doa ini lebih tepat disebut "TEPAT" menyentil pejabat atau "PENGINGAT" bersama? Tulis komentarmu! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Pesan doa Ustadz Das\'ad Latif tentang pejabat sombong dan pengkhianatan negara bikin seisi ruangan tertegun—dan sesaat turun panggung, Presiden Prabowo langsung memeluknya erat!',
        narrativeChronology: `Puncak perayaan HUT ke-62 Partai Golkar di Sentul International Convention Center (SICC), Bogor, Minggu malam (29/11/2026), menghadirkan momen emosional sekaligus sarat pesan moral ketika pendakwah Ustadz Das'ad Latif memimpin doa di hadapan Presiden Prabowo Subianto dan para petinggi negara.

Dalam munajatnya, Ustadz Das'ad secara terang-terangan memohon agar para pemegang kekuasaan diberi hati yang lembut, tidak berubah sombong setelah memperoleh jabatan, serta dijauhkan dari sifat serakah. Ia juga mengingatkan agar kepentingan politik tidak sampai membuat para pemimpin mengorbankan kebenaran.

Lebih lanjut, doa tersebut turut memohon agar bangsa Indonesia dijauhkan dari praktik korupsi, pengkhianatan terhadap negara, serta kebiasaan mencari pembenaran atas kesalahan. Usai doa ditutup dan sang ustadz menuruni panggung, Presiden Prabowo bangkit menghampiri lalu memeluk hangat Ustadz Das'ad Latif disambut tepuk tangan meriah para hadirin.`,
        narrativeDebate: `Sikap spontan Presiden Prabowo yang memeluk Ustadz Das'ad Latif usai doa keras tersebut menuai beragam respons positif di tengah publik dan media sosial.

Banyak warganet menilai pelukan tersebut sebagai simbol keterbukaan kepala negara terhadap nasihat moral dan teguran ulama di hadapan para elite kekuasaan. Di sisi lain, publik berharap isi doa tentang menjauhi kesombongan jabatan, korupsi, dan pengkhianatan benar-benar diwujudkan dalam keteladanan nyata seluruh jajaran pejabat pemerintah.`,
        narrativeBullets: `Tiga pesan utama doa Ustadz Das'ad Latif di hadapan Presiden & pejabat:
1. Hati Pemimpin: Memohon pejabat dijauhkan dari sifat sombong dan serakah saat memegang jabatan.
2. Integritas Politik: Mengingatkan agar tidak mengorbankan kebenaran demi kepentingan politik.
3. Bersih dari Khianat: Menolak korupsi, pengkhianatan negara, dan pembenaran atas kesalahan.`,
        closingCta:
          'Bagaimana tanggapanmu melihat momen pelukan Presiden Prabowo kepada Ustadz Das\'ad Latif usai doa tegas tersebut? Tulis "TEPAT" atau "PENGINGAT" disertai pesanmu untuk para pejabat di kolom komentar!',
        hashtagsTopic: ['#Prabowo', '#DasadLatif', '#DoaPejabat', '#SICC'],
        hashtagsNational: ['#BeritaNasional', '#AntiKorupsi', '#MoralPemimpin'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: "Bumper Judul Prabowo Peluk Ustadz Das'ad Latif",
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Moral Bell',
        techniqueTags: ['News AiStory', 'Nasional & Moralitas'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: "Hook: Prabowo Peluk Hangat Ustadz Das'ad Latif",
        shortTitle: "Prabowo Peluk Das'ad Latif Usai Doa",
        start: 2.8,
        end: 9.4,
        durationLabel: '00:02 – 00:09',
        voLine:
          "...pejabat yang sombong dan berkhianat! Doa keras Ustadz Das'ad Latif langsung disambut pelukan Presiden Prabowo!",
        techniqueTitle: "Full-Screen Pelukan Prabowo & Das'ad Latif + Loop Anchor",
        techniqueTags: ['Full-Screen Photo', 'Hook Pelukan'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: "Munajat Ustadz Das'ad Latif di Podium SICC",
        shortTitle: 'Singgung Pejabat Berubah Sombong',
        start: 9.4,
        end: 16.4,
        durationLabel: '00:09 – 00:16',
        voLine:
          "Di puncak HUT ke-62 Golkar di Sentul, Ustadz Das'ad memohon agar pejabat diberi hati yang lembut serta dijauhkan dari sifat serakah.",
        techniqueTitle: "Full-Screen Doa Ustadz Das'ad Latif + Pan Motion",
        techniqueTags: ['Full-Screen Photo', 'Isi Doa'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Tiga Peringatan Moral Terhadap Kekuasaan',
        shortTitle: 'Tiga Peringatan Keras ke Penguasa',
        start: 16.4,
        end: 23.4,
        durationLabel: '00:16 – 00:23',
        voLine:
          'Ia juga berdoa agar pemimpin tak mengorbankan kebenaran demi politik, serta bangsa ini dijauhkan dari korupsi dan pengkhianatan.',
        techniqueTitle: "Papan 3 Poin Doa Moral Ustadz Das'ad Latif",
        techniqueTags: ['Vector Board', 'Integritas Pejabat'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Apresiasi & Tepuk Tangan Riuh Para Hadirin',
        shortTitle: 'Prabowo Bangkit & Beri Apresiasi',
        start: 23.4,
        end: 30.4,
        durationLabel: '00:23 – 00:30',
        voLine:
          'Begitu doa selesai dan ia turun panggung, Presiden Prabowo langsung menghampiri lalu memeluknya disambut tepuk tangan riuh hadirin.',
        techniqueTitle: 'Full-Screen Suasana Ruang Acara Nasional',
        techniqueTags: ['Full-Screen Photo', 'Tepuk Tangan'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Polling Publik Tepat vs Pengingat & Loop',
        shortTitle: 'Pesan Moral untuk Para Pemimpin',
        start: 30.4,
        end: 37.2,
        durationLabel: '00:30 – 00:37',
        voLine:
          'Menurutmu doa tajam seperti ini tepat menyentil elite kekuasaan atau jadi pengingat bersama? Tulis di bawah—agar tak ada...',
        techniqueTitle: 'Kartu Voting Tepat vs Pengingat + Visual Loop ke Awal',
        techniqueTags: ['Voting Komentar', 'Visual Loop'],
      },
    ],
    subtitles: [
      {
        start: 2.8,
        end: 6.1,
        text: "...pejabat yang sombong dan berkhianat! Doa Ustadz Das'ad",
      },
      {
        start: 6.1,
        end: 9.35,
        text: 'langsung disambut pelukan hangat Presiden Prabowo!',
      },
      {
        start: 9.45,
        end: 12.9,
        text: "Di HUT ke-62 Golkar Sentul, Ustadz Das'ad memohon agar",
      },
      {
        start: 12.9,
        end: 16.35,
        text: 'pejabat diberi hati lembut dan dijauhkan dari sifat serakah.',
      },
      {
        start: 16.45,
        end: 19.9,
        text: 'Ia berdoa agar pemimpin tak korbankan kebenaran demi politik,',
      },
      {
        start: 19.9,
        end: 23.35,
        text: 'serta bangsa ini dijauhkan dari korupsi dan pengkhianatan.',
      },
      {
        start: 23.45,
        end: 26.9,
        text: 'Begitu turun panggung, Presiden Prabowo langsung menghampiri',
      },
      {
        start: 26.9,
        end: 30.35,
        text: 'dan memeluknya disambut tepuk tangan riuh hadirin.',
      },
      {
        start: 30.45,
        end: 33.8,
        text: 'Doa tajam ini tepat menyentil elite atau jadi pengingat bersama?',
      },
      {
        start: 33.8,
        end: 37.2,
        text: 'Tulis di bawah—agar tak ada...',
      },
    ],
    soundCues: [
      { id: 'pdl-sfx-0', time: 0.12, type: 'boom' },
      { id: 'pdl-sfx-1b', time: 6.1, type: 'stamp' },
      { id: 'pdl-sfx-2a', time: 9.46, type: 'paper_flip' },
      { id: 'pdl-sfx-2b', time: 12.9, type: 'tick' },
      { id: 'pdl-sfx-3a', time: 16.46, type: 'paper_flip' },
      { id: 'pdl-sfx-3b', time: 19.9, type: 'stamp' },
      { id: 'pdl-sfx-4a', time: 23.46, type: 'paper_flip' },
      { id: 'pdl-sfx-4b', time: 26.9, type: 'boom' },
      { id: 'pdl-sfx-5a', time: 30.46, type: 'stamp' },
    ],
    customVisual: {
      palette: 'slate-news',
      bumperEmblem: 'heart',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'SOMBONG PENGKHIANAT',
          heroProp: 'hands_sincerity',
          statLabel: "PRABOWO PELUK USTADZ DAS'AD LATIF · SENTUL",
          photoUrl: '/assets/news/news_prabowo_dasad_pelukan.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: 'DOA GETARKAN HALL!',
          heroProp: 'breaking_mic',
          statLabel: 'MOHON JAUHKAN PEJABAT DARI SOMBONG & SERAKAH',
          photoUrl: '/assets/news/news_dasad_doa_podium.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: 'JANGAN KHIANAT!',
          heroProp: 'dasad_doa_pejabat_board',
          statLabel: 'KORUPSI · KHIANAT · POLITIK VS KEBENARAN',
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: 'DISAMBUT PELUKAN!',
          heroProp: 'gavel_law',
          statLabel: 'TEPUK TANGAN RIUH TAMU UNDANGAN DI SICC',
          photoUrl: '/assets/news/news_wapres_mpr_hall.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'SETUJU DOA INI?',
          heroProp: 'dasad_doa_poll_versus',
          statLabel: 'TULIS "TEPAT" ATAU "PENGINGAT" DI KOMENTAR!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
  {
    id: 'bahlil-goda-cawapres-hut-golkar',
    category: 'Berita Terkini · Politik & Koalisi',
    name: 'Bahlil Goda Sugiono & Amran di HUT Golkar: Suara 102, Golkar Jadi Makmum Prabowo!',
    summary:
      'Ketua Umum Partai Golkar Bahlil Lahadalia melontarkan kelakar hangat kepada dua kandidat cawapres—Menko PMK Sugiono dan Mentan Andi Amran Sulaiman—saat puncak HUT ke-62 Golkar di SICC Sentul (29/11/2026), sembari menegaskan Golkar akan menjadi makmum bagi keputusan Presiden Prabowo.',
    baseDuration: 37.2,
    titleOptions: [
      'Bahlil Goda Sugiono & Amran di HUT Golkar: Suara 102, Golkar Jadi Makmum Prabowo!',
      'Momen Cair HUT Golkar! Bahlil Berseloroh Soal Cawapres di Hadapan Pejabat VIP!',
      'Dilema Dua Sahabat Paten! Begini Kelakar Bahlil kepada Sugiono dan Andi Amran!',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...dengan modal seratus dua kursi! Ketum Golkar Bahlil Lahadalia terang-terangan menggoda dua calon wakil presiden!

Di HUT ke-62 Golkar di Sentul, Bahlil menoleh ke Sugiono sambil berseloroh bahwa partainya memegang seratus dua suara di parlemen.

Tak berhenti di situ, Bahlil juga menggoda Mentan Andi Amran Sulaiman apakah siap bergabung—karena keduanya sama-sama sahabat paten.

Namun soal pilihan akhir, Bahlil menegaskan Golkar bertindak layaknya makmum yang tegak lurus mengikuti keputusan Presiden Prabowo.

Menurutmu sinyal kelakar Bahlil ini lebih mengarah ke Sugiono atau Amran Sulaiman? Tulis di bawah—apalagi...`,
    scriptWithTitle: `Bahlil Goda Sugiono & Amran di HUT Golkar: Suara 102, Golkar Jadi Makmum Prabowo!

Dengan modal seratus dua kursi! Ketum Golkar Bahlil Lahadalia terang-terangan menggoda dua calon wakil presiden!

Di HUT ke-62 Golkar di Sentul, Bahlil menoleh ke Sugiono sambil berseloroh bahwa partainya memegang seratus dua suara di parlemen.

Tak berhenti di situ, Bahlil juga menggoda Mentan Andi Amran Sulaiman apakah siap bergabung—karena keduanya sama-sama sahabat paten.

Namun soal pilihan akhir, Bahlil menegaskan Golkar bertindak layaknya makmum yang tegak lurus mengikuti keputusan Presiden Prabowo.

Menurutmu sinyal kelakar Bahlil ini lebih mengarah ke Sugiono atau Amran Sulaiman? Tulis pilihanmu di komentar!`,
    loopBridgeHint:
      'Penutup "...apalagi..." menyambung langsung ke pembuka "...dengan modal seratus dua kursi! Ketum Golkar Bahlil Lahadalia terang-terangan menggoda dua calon wakil presiden!" sekaligus visual kembali mulus ke awal.',
    publishKit: {
      ytTitleSuffix: '#Shorts #BahlilLahadalia #Cawapres #Golkar',
      ytDescription: `Suasana puncak perayaan HUT ke-62 Partai Golkar di Sentul International Convention Center (SICC), Bogor, Minggu malam (29/11/2026), mendadak cair saat Ketua Umum Partai Golkar Bahlil Lahadalia melontarkan candaan dari atas podium di hadapan para pejabat dan tamu VIP.

Bahlil secara terbuka menyapa dan menggoda dua kandidat calon wakil presiden yang diusulkan Presiden Prabowo Subianto ke MPR, yakni Menko PMK Sugiono dan Menteri Pertanian Andi Amran Sulaiman:
1. Sapaan ke Sugiono: Bahlil berseloroh "Ini calon wakil presiden ini, cocok juga barang ini... Suara 102 di Golkar loh."
2. Godaan ke Amran Sulaiman: Bahlil melontarkan candaan apakah Mentan yang ia juluki "ayam jantan dari timur" itu juga bersedia masuk Golkar.
3. Analogi Makmum: Meski mengaku dekat dengan kedua sahabatnya itu, Bahlil menegaskan Partai Golkar tetap tegak lurus sebagai makmum yang baik bagi imamnya, Presiden Prabowo Subianto.

Menurutmu suara 102 kursi Golkar di MPR nanti bakal condong ke Sugiono atau Andi Amran Sulaiman? Tulis "SUGIONO" atau "AMRAN" di komentar!`,
      ytTags:
        'bahlil lahadalia, bahlil goda cawapres, sugiono, andi amran sulaiman, hut golkar 62, sicc sentul, wapres ri, prabowo subianto, 102 kursi golkar, berita politik, shorts berita',
      ytHashtags:
        '#Shorts #BahlilLahadalia #Sugiono #AmranSulaiman #HUTGolkar62 #BeritaPolitik #NewsAiStory',
      fbReelsCaption: `Momen cair di HUT ke-62 Golkar Sentul saat Ketum Bahlil Lahadalia menggoda dua kandidat cawapres di depan para pejabat! 😄🏛️

Kepada Sugiono, Bahlil berseloroh soal "suara 102 di Golkar", sementara Amran Sulaiman dijuluki "ayam jantan dari timur" dan ditanya soal bergabung ke Golkar. Meski begitu, Bahlil menegaskan Golkar akan menjadi "makmum yang baik" mengikuti pilihan Presiden Prabowo.

Menurutmu kelakar hangat ini sinyal dukungan ke Sugiono atau Amran? Tulis "SUGIONO" atau "AMRAN" di komentar! 👇`,
      fbReelsHashtags:
        '#BahlilLahadalia #Cawapres #Sugiono #AmranSulaiman #PartaiGolkar #BeritaPolitik #NewsAiStory',
      coverOverlayText: 'BAHLIL GODA CAWAPRES',
      pinnedComment:
        'Di HUT ke-62 Golkar Sentul (29/11/2026), Bahlil Lahadalia berkelakar di depan pejabat dengan menyapa Sugiono ("suara 102 di Golkar") dan Andi Amran Sulaiman ("ayam jantan dari timur"), sekaligus menegaskan Golkar jadi makmum Prabowo. Menurutmu lebih cocok ke "SUGIONO" atau "AMRAN"? Tulis pendapatmu! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Panggung HUT ke-62 Partai Golkar di Sentul mendadak riuh tawa saat Bahlil Lahadalia terang-terangan menggoda dua calon wakil presiden di hadapan Presiden Prabowo dan para pejabat!',
        narrativeChronology: `Ketua Umum DPP Partai Golkar Bahlil Lahadalia mencairkan suasana puncak perayaan HUT ke-62 Partai Golkar di Sentul International Convention Center (SICC), Bogor, Minggu malam (29/11/2026).

Dari atas podium, Bahlil menyapa para tamu VIP dan secara khusus berkelakar ke arah dua tokoh yang masuk bursa calon wakil presiden (cawapres) untuk sisa masa jabatan 2024–2029, yakni Menko PMK Sugiono dan Menteri Pertanian Andi Amran Sulaiman.

Menunjuk Sugiono, Bahlil berseloroh, "Ini calon wakil presiden ini, cocok juga barang ini... Suara 102 di Golkar loh." Sementara kepada Amran Sulaiman, ia bercanda menanyakan kesediaannya bergabung dengan Golkar. Bahlil menyebut keduanya sahabat paten—Amran sebagai "ayam jantan dari timur" dan Sugiono sebagai teman diskusi malamnya.`,
        narrativeDebate: `Meski berkelakar hangat sambil mengingatkan bobot 102 kursi Partai Golkar di parlemen, Bahlil menegaskan posisi politik partainya tetap tegak lurus di belakang Presiden Prabowo Subianto. Ia mengibaratkan Golkar sebagai "makmum yang baik" yang akan mengikuti siapa pun figur pilihan presiden sebagai imam koalisi.

Candaan Bahlil di tengah forum besar koalisi ini langsung menarik perhatian publik dan pengamat politik: sebagian melihatnya sebagai sinyal diplomasi cair Golkar sebelum voting di MPR, sementara yang lain menunggu kata akhir Presiden Prabowo dalam menentukan pendampingnya.`,
        narrativeBullets: `Momen penting pidato Bahlil Lahadalia di HUT ke-62 Golkar (29 November 2026):
1. Goda Sugiono: Berseloroh "cocok juga barang ini" sambil menyebut modal 102 kursi Golkar.
2. Sapa Amran Sulaiman: Menjuluki "ayam jantan dari timur" dan bercanda mengajaknya masuk Golkar.
3. Sikap Politik: Golkar menegaskan siap menjadi makmum yang tegak lurus pada keputusan Prabowo.`,
        closingCta:
          'Menurutmu dengan kekuatan 102 kursi di MPR, sinyal hangat Bahlil dan koalisi pada akhirnya akan berlabuh ke siapa? Tulis "SUGIONO" atau "AMRAN" beserta alasanmu di kolom komentar!',
        hashtagsTopic: ['#BahlilLahadalia', '#PartaiGolkar', '#Sugiono', '#AmranSulaiman'],
        hashtagsNational: ['#BeritaPolitik', '#WapresRI', '#KoalisiIndonesia'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Kelakar Bahlil di HUT Golkar',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Parliament Emblem',
        techniqueTags: ['News AiStory', 'Politik & Koalisi'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Bahlil Berkelakar di Depan Para Pejabat',
        shortTitle: 'Kelakar Ketum Golkar di Depan Pejabat',
        start: 2.8,
        end: 9.4,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...dengan modal seratus dua kursi! Ketum Golkar Bahlil Lahadalia terang-terangan menggoda dua calon wakil presiden!',
        techniqueTitle: 'Full-Screen Podium Bahlil & Tamu VIP + Loop Anchor',
        techniqueTags: ['Full-Screen Photo', 'Hook Pidato'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Sapaan 102 Suara Golkar ke Sugiono',
        shortTitle: 'Sapa Sugiono & Ajak Amran Gabung',
        start: 9.4,
        end: 16.4,
        durationLabel: '00:09 – 00:16',
        voLine:
          'Di HUT ke-62 Golkar di Sentul, Bahlil menoleh ke Sugiono sambil berseloroh bahwa partainya memegang seratus dua suara di parlemen.',
        techniqueTitle: 'Full-Screen Potret Sugiono & Amran + Pan Motion',
        techniqueTags: ['Full-Screen Photo', 'Kandidat Cawapres'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Dilema Sahabat Paten & Ayam Jantan Timur',
        shortTitle: 'Antara Sugiono dan Ayam Jantan Timur',
        start: 16.4,
        end: 23.4,
        durationLabel: '00:16 – 00:23',
        voLine:
          'Tak berhenti di situ, Bahlil juga menggoda Mentan Andi Amran Sulaiman apakah siap bergabung—karena keduanya sama-sama sahabat paten.',
        techniqueTitle: 'Papan 3 Momen Kelakar Bahlil + Logo Golkar',
        techniqueTags: ['Vector Board', 'Logo Golkar'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Golkar Sebagai Makmum Pilihan Prabowo',
        shortTitle: 'Tegak Lurus Tunggu Pilihan Imam',
        start: 23.4,
        end: 30.4,
        durationLabel: '00:23 – 00:30',
        voLine:
          'Namun soal pilihan akhir, Bahlil menegaskan Golkar bertindak layaknya makmum yang tegak lurus mengikuti keputusan Presiden Prabowo.',
        techniqueTitle: 'Full-Screen Ruang Sidang Parlemen Senayan',
        techniqueTags: ['Full-Screen Photo', '102 Kursi MPR'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Polling Publik Sugiono vs Amran & Loop',
        shortTitle: 'Arah 102 Kursi di Sidang MPR',
        start: 30.4,
        end: 37.2,
        durationLabel: '00:30 – 00:37',
        voLine:
          'Menurutmu sinyal kelakar Bahlil ini lebih mengarah ke Sugiono atau Amran Sulaiman? Tulis di bawah—apalagi...',
        techniqueTitle: 'Kartu Voting Sugiono vs Amran + Visual Loop ke Awal',
        techniqueTags: ['Voting Komentar', 'Visual Loop'],
      },
    ],
    subtitles: [
      {
        start: 2.8,
        end: 6.1,
        text: '...dengan modal 102 kursi! Ketum Golkar Bahlil Lahadalia',
      },
      {
        start: 6.1,
        end: 9.35,
        text: 'terang-terangan menggoda dua calon wakil presiden!',
      },
      {
        start: 9.45,
        end: 12.9,
        text: 'Di HUT ke-62 Golkar Sentul, Bahlil menoleh ke Sugiono',
      },
      {
        start: 12.9,
        end: 16.35,
        text: 'sambil berseloroh partainya memegang 102 suara di parlemen.',
      },
      {
        start: 16.45,
        end: 19.9,
        text: 'Bahlil juga menggoda Mentan Amran Sulaiman apakah siap bergabung—',
      },
      {
        start: 19.9,
        end: 23.35,
        text: 'karena keduanya disebut sebagai sahabat yang sama-sama paten.',
      },
      {
        start: 23.45,
        end: 26.9,
        text: 'Namun soal pilihan akhir, Bahlil menegaskan Golkar bertindak',
      },
      {
        start: 26.9,
        end: 30.35,
        text: 'layaknya makmum yang tegak lurus mengikuti Presiden Prabowo.',
      },
      {
        start: 30.45,
        end: 33.8,
        text: 'Sinyal kelakar Bahlil ini lebih condong ke Sugiono atau Amran?',
      },
      {
        start: 33.8,
        end: 37.2,
        text: 'Tulis di bawah—apalagi...',
      },
    ],
    soundCues: [
      { id: 'bgc-sfx-0', time: 0.12, type: 'boom' },
      { id: 'bgc-sfx-1b', time: 6.1, type: 'stamp' },
      { id: 'bgc-sfx-2a', time: 9.46, type: 'paper_flip' },
      { id: 'bgc-sfx-2b', time: 12.9, type: 'tick' },
      { id: 'bgc-sfx-3a', time: 16.46, type: 'paper_flip' },
      { id: 'bgc-sfx-3b', time: 19.9, type: 'stamp' },
      { id: 'bgc-sfx-4a', time: 23.46, type: 'paper_flip' },
      { id: 'bgc-sfx-4b', time: 26.9, type: 'boom' },
      { id: 'bgc-sfx-5a', time: 30.46, type: 'stamp' },
    ],
    customVisual: {
      palette: 'slate-news',
      bumperEmblem: 'scale',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'BAHLIL GODA CAWAPRES',
          heroProp: 'breaking_mic',
          statLabel: 'HUT KE-62 GOLKAR · SENTUL 29 NOVEMBER 2026',
          photoUrl: '/assets/news/news_bahlil_goda_cawapres.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: 'SUARA 102 GOLKAR!',
          heroProp: 'social_spotlight',
          statLabel: 'DUA KANDIDAT WAPRES HADIR DI KURSI VIP',
          photoUrl: '/assets/news/news_wapres_duel_serious.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: 'DUA SAHABAT PATEN!',
          heroProp: 'bahlil_goda_cawapres_board',
          statLabel: 'TEMAN DISKUSI MALAM VS AYAM JANTAN TIMUR',
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: 'MAKMUM PRABOWO!',
          heroProp: 'gavel_law',
          statLabel: 'TEGAK LURUS MENUNGGU PILIHAN IMAM KOALISI',
          photoUrl: '/assets/news/news_wapres_mpr_hall.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'SINYAL KE SIAPA?',
          heroProp: 'bahlil_cawapres_poll_versus',
          statLabel: 'TULIS "SUGIONO" ATAU "AMRAN" DI KOMENTAR!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
  {
    id: 'prabowo-pidato-dia-bunuh-saya-hut-golkar',
    category: 'Berita Terkini · Politik & Hukum',
    name: 'Prabowo Sebut Listyo Sigit Ingin Membunuh Dirinya Saat Pidato HUT Golkar!',
    summary:
      'Presiden Prabowo Subianto mengejutkan panggung HUT ke-62 Partai Golkar di SICC Sentul (29/11/2026) dengan menyebut nama mantan Kapolri Listyo Sigit Prabowo terkait dugaan rencana pembunuhan, pertemuan 3 Oktober 2024 sebelum pelantikan, serta kasus penyadapan ilegal dan makar.',
    baseDuration: 37.2,
    titleOptions: [
      'Prabowo Sebut Listyo Sigit Ingin Membunuh Dirinya Saat Pidato HUT Golkar!',
      'Guncang Panggung SICC! Prabowo Ungkap Dugaan Permufakatan Jahat 3 Oktober 2024!',
      'Terkait Kasus Penyadapan & Makar, Prabowo: Saya Siap Mati untuk Bangsa dan Negara!',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...bukan sekadar caci maki—dia ingin membunuh saya! Ucapan Presiden Prabowo itu langsung mengguncang panggung HUT ke-62 Golkar!

Di Sentul, 29 November 2026, Prabowo secara terbuka menyebut nama mantan Kapolri Listyo Sigit Prabowo di hadapan elite partai.

Ia mengungkap pertemuan sejak 3 Oktober 2024 sebelum pelantikan, di tengah penyidikan penyadapan ilegal dan dugaan makar.

Prabowo menegaskan telah siap mati membela bangsa sejak muda dan menantang pihak yang menolak pemberantasan praktik ilegal.

Menurutmu kasus penyadapan hingga dugaan rencana jahat ini harus dibuka transparan di sidang, atau tunggu berkas penyidik? Tulis di bawah—sebab katanya...`,
    scriptWithTitle: `Prabowo Sebut Listyo Sigit Ingin Membunuh Dirinya Saat Pidato HUT Golkar!

Bukan sekadar caci maki—dia ingin membunuh saya! Ucapan Presiden Prabowo itu langsung mengguncang panggung HUT ke-62 Golkar!

Di Sentul, 29 November 2026, Prabowo secara terbuka menyebut nama mantan Kapolri Listyo Sigit Prabowo di hadapan elite partai.

Ia mengungkap pertemuan sejak 3 Oktober 2024 sebelum pelantikan, di tengah penyidikan penyadapan ilegal dan dugaan makar.

Prabowo menegaskan telah siap mati membela bangsa sejak muda dan menantang pihak yang menolak pemberantasan praktik ilegal.

Menurutmu kasus penyadapan hingga dugaan rencana jahat ini harus dibuka transparan di sidang, atau tunggu berkas penyidik? Tulis pilihanmu di komentar!`,
    loopBridgeHint:
      'Penutup "...sebab katanya..." menyambung langsung ke pembuka "...bukan sekadar caci maki—dia ingin membunuh saya!" sekaligus visual kembali mulus ke awal.',
    publishKit: {
      ytTitleSuffix: '#Shorts #Prabowo #ListyoSigit #BeritaPolitik',
      ytDescription: `Pernyataan mengejutkan disampaikan Presiden RI Prabowo Subianto saat berpidato pada puncak perayaan HUT ke-62 Partai Golkar di Sentul International Convention Center (SICC), Bogor, Minggu malam, 29 November 2026.

Di hadapan para kader dan pimpinan partai, Prabowo menyebut nama mantan Kapolri Jenderal Pol. (Purn.) Listyo Sigit Prabowo dan menegaskan bahwa yang ia hadapi bukan sekadar cacian, melainkan dugaan niat pembunuhan serta permufakatan jahat.

Poin-poin utama pengungkapan Prabowo:
1. Pertemuan 3 Oktober 2024: Prabowo menyebut adanya pertemuan permufakatan jahat beberapa pekan sebelum dirinya resmi dilantik sebagai Presiden pada 20 Oktober 2024.
2. Konteks Hukum: Sebelumnya Bareskrim Polri telah menetapkan Listyo Sigit dan sejumlah perwira tinggi sebagai tersangka kasus dugaan penyadapan ilegal (LIMS) yang berkembang ke penyidikan makar.
3. Komitmen Pemberantasan: Prabowo menyentil pihak-pihak yang menolak agenda pemberantasan tambang ilegal, penyelundupan, dan judi online, sembari menegaskan siap mati untuk bangsa dan negara.

Menurutmu kasus ini lebih baik dibuka transparan di persidangan atau menunggu seluruh berkas penyidik tuntas? Tulis "BONGKAR" atau "KAWAL" di komentar!`,
      ytTags:
        'prabowo subianto, dia bunuh saya, listyo sigit prabowo, hut golkar 62, sicc sentul, penyadapan ilegal, makar, bareskrim polri, berita politik, shorts berita',
      ytHashtags:
        '#Shorts #Prabowo #ListyoSigit #HUTGolkar #BeritaPolitik #Bareskrim #NewsAiStory',
      fbReelsCaption: `"Bukan sekadar caci maki—dia ingin membunuh saya!" 🔥⚠️

Ucapan Presiden Prabowo Subianto di panggung HUT ke-62 Partai Golkar di SICC Sentul (29/11/2026) langsung menggemparkan publik.

Ia secara terbuka menyebut nama mantan Kapolri Listyo Sigit Prabowo, menyinggung pertemuan 3 Oktober 2024 sebelum pelantikan, serta kasus dugaan penyadapan ilegal dan makar yang ditangani Bareskrim.

Menurutmu fakta kasus ini harus langsung dibuka di persidangan terbuka atau kita kawal dulu proses penyidikan resminya? Tulis "BONGKAR" atau "KAWAL" di komentar! 👇`,
      fbReelsHashtags:
        '#Prabowo #ListyoSigit #DiaBunuhSaya #HUTGolkar #BeritaPolitik #NewsAiStory',
      coverOverlayText: 'DIA BUNUH SAYA',
      pinnedComment:
        'Pidato Presiden Prabowo di SICC Sentul (29/11/2026) menyebut nama Listyo Sigit Prabowo terkait dugaan niat pembunuhan dan pertemuan 3 Oktober 2024 di tengah kasus penyadapan ilegal LIMS. Menurutmu lebih tepat langsung "BONGKAR" di sidang terbuka atau "KAWAL" proses penyidikan dulu? Tulis pendapatmu! 👇',
      fbFeedPost: {
        hookAboveFold:
          '"Dia ingin membunuh saya!" Pernyataan mengejutkan Presiden Prabowo Subianto sambil menyebut nama Listyo Sigit Prabowo langsung mengguncang panggung HUT ke-62 Partai Golkar di Sentul.',
        narrativeChronology: `Puncak perayaan HUT ke-62 Partai Golkar di Sentul International Convention Center (SICC), Bogor, Minggu malam (29/11/2026), mendadak hening saat Presiden Prabowo Subianto melontarkan pengakuan terbuka dari atas podium.

Di hadapan elite partai politik, Prabowo menyebut nama mantan Kapolri Jenderal Pol. (Purn.) Listyo Sigit Prabowo. Ia meralat ucapannya sendiri—menegaskan bahwa ancaman yang ia hadapi bukan lagi soal caci maki, melainkan dugaan niat pembunuhan dan permufakatan jahat yang disebut mulai dirancang sejak pertemuan 3 Oktober 2024, sebelum pelantikan presiden pada 20 Oktober 2024.

Pernyataan keras itu beririsan dengan langkah hukum di Bareskrim Polri yang telah menetapkan Listyo Sigit bersama sejumlah perwira tinggi Polri sebagai tersangka kasus dugaan penyadapan ilegal menggunakan sistem Lawful Interception Management System (LIMS) yang berkembang menjadi penyidikan dugaan makar.`,
        narrativeDebate: `Dalam pidatonya, Prabowo juga menyinggung pihak-pihak yang tidak senang dengan upaya pemerintah memberantas praktik tambang ilegal, penyelundupan, hingga judi online, sembari menegaskan dirinya menyerahkan segalanya kepada Tuhan dan telah siap mati membela negara sejak muda.

Publik pun terbelah menyoroti dampak politik dan hukum dari pidato tersebut: sebagian mendesak agar seluruh bukti penyadapan dan kronologi pertemuan 3 Oktober 2024 segera dibuka secara terang benderang di persidangan terbuka, sementara kalangan lain menekankan pentingnya mengawal proses penyidikan Bareskrim agar berjalan objektif dan menjunjung asas praduga tak bersalah.`,
        narrativeBullets: `Rangkuman pernyataan Presiden Prabowo di SICC Sentul (29 November 2026):
1. Penyebutan Nama: Secara terbuka menyebut Listyo Sigit Prabowo dengan tudingan niat membunuh dan permufakatan jahat.
2. Jejak 3 Oktober 2024: Mengungkap dugaan pertemuan sebelum pelantikan Presiden 20 Oktober 2024.
3. Kaitan Perkara: Berlangsung di tengah penyidikan tersangka kasus penyadapan ilegal (LIMS) dan makar di Bareskrim Polri.`,
        closingCta:
          'Menurutmu bagaimana seharusnya tindak lanjut kasus besar yang menyangkut kepala negara dan mantan pucuk pimpinan Polri ini? Tulis "BONGKAR" jika ingin fakta dibuka terbuka di sidang, atau "KAWAL" untuk mengawal proses penyidik!',
        hashtagsTopic: ['#Prabowo', '#ListyoSigit', '#HUTGolkar62', '#SICC'],
        hashtagsNational: ['#BeritaPolitik', '#Bareskrim', '#HukumIndonesia'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Pidato Prabowo HUT Golkar',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Siren Alert',
        techniqueTags: ['News AiStory', 'Politik & Hukum'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Ucapan Mengejutkan Presiden Prabowo di SICC',
        shortTitle: 'Pernyataan Keras Prabowo di HUT Golkar!',
        start: 2.8,
        end: 9.4,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...bukan sekadar caci maki—dia ingin membunuh saya! Ucapan Presiden Prabowo itu langsung mengguncang panggung HUT ke-62 Golkar!',
        techniqueTitle: 'Full-Screen Podium Prabowo + Loop Anchor',
        techniqueTags: ['Full-Screen Photo', 'Hook Pidato'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Penyebutan Nama Listyo Sigit Prabowo',
        shortTitle: 'Bongkar Dugaan Permufakatan Jahat',
        start: 9.4,
        end: 16.4,
        durationLabel: '00:09 – 00:16',
        voLine:
          'Di Sentul, 29 November 2026, Prabowo secara terbuka menyebut nama mantan Kapolri Listyo Sigit Prabowo di hadapan elite partai.',
        techniqueTitle: 'Full-Screen Berkas Penyadapan LIMS + Pan Motion',
        techniqueTags: ['Full-Screen Photo', 'Kasus LIMS'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Jejak Pertemuan 3 Oktober 2024 & Kasus Makar',
        shortTitle: 'Rencana Sebelum Pelantikan Presiden',
        start: 16.4,
        end: 23.4,
        durationLabel: '00:16 – 00:23',
        voLine:
          'Ia mengungkap pertemuan sejak 3 Oktober 2024 sebelum pelantikan, di tengah penyidikan penyadapan ilegal dan dugaan makar.',
        techniqueTitle: 'Papan Kronologi 3 Poin Pidato SICC',
        techniqueTags: ['Vector Board', 'Kronologi 2024'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Siap Mati untuk Bangsa & Tantang Praktik Ilegal',
        shortTitle: 'Serahkan pada Kuasa Tuhan',
        start: 23.4,
        end: 30.4,
        durationLabel: '00:23 – 00:30',
        voLine:
          'Prabowo menegaskan telah siap mati membela bangsa sejak muda dan menantang pihak yang menolak pemberantasan praktik ilegal.',
        techniqueTitle: 'Full-Screen Berkas Perkara & Palu Hukum',
        techniqueTags: ['Full-Screen Photo', 'Penyidikan Bareskrim'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Polling Publik Bongkar vs Kawal & Loop',
        shortTitle: 'Sorotan Publik Terhadap Pengakuan Presiden',
        start: 30.4,
        end: 37.2,
        durationLabel: '00:30 – 00:37',
        voLine:
          'Menurutmu kasus penyadapan hingga dugaan rencana jahat ini harus dibuka transparan di sidang, atau tunggu berkas penyidik? Tulis di bawah—sebab katanya...',
        techniqueTitle: 'Kartu Voting Bongkar vs Kawal + Visual Loop ke Awal',
        techniqueTags: ['Voting Komentar', 'Visual Loop'],
      },
    ],
    subtitles: [
      {
        start: 2.8,
        end: 6.1,
        text: '...bukan sekadar caci maki—dia ingin membunuh saya!',
      },
      {
        start: 6.1,
        end: 9.35,
        text: 'Ucapan Prabowo itu mengguncang panggung HUT ke-62 Golkar.',
      },
      {
        start: 9.45,
        end: 12.9,
        text: 'Di Sentul, 29 November 2026, Prabowo secara terbuka menyebut',
      },
      {
        start: 12.9,
        end: 16.35,
        text: 'nama mantan Kapolri Listyo Sigit Prabowo di hadapan elite partai.',
      },
      {
        start: 16.45,
        end: 19.9,
        text: 'Ia mengungkap pertemuan sejak 3 Oktober 2024 sebelum pelantikan,',
      },
      {
        start: 19.9,
        end: 23.35,
        text: 'di tengah penyidikan penyadapan ilegal dan dugaan makar.',
      },
      {
        start: 23.45,
        end: 26.9,
        text: 'Prabowo tegas mengaku siap mati membela bangsa sejak muda',
      },
      {
        start: 26.9,
        end: 30.35,
        text: 'dan menantang pihak penolak pemberantasan praktik ilegal.',
      },
      {
        start: 30.45,
        end: 33.8,
        text: 'Kasus ini harus dibuka transparan di sidang atau tunggu penyidik?',
      },
      {
        start: 33.8,
        end: 37.2,
        text: 'Tulis di bawah—sebab katanya...',
      },
    ],
    soundCues: [
      { id: 'pbs-sfx-0', time: 0.12, type: 'boom' },
      { id: 'pbs-sfx-1b', time: 6.1, type: 'stamp' },
      { id: 'pbs-sfx-2a', time: 9.46, type: 'paper_flip' },
      { id: 'pbs-sfx-2b', time: 12.9, type: 'tick' },
      { id: 'pbs-sfx-3a', time: 16.46, type: 'paper_flip' },
      { id: 'pbs-sfx-3b', time: 19.9, type: 'stamp' },
      { id: 'pbs-sfx-4a', time: 23.46, type: 'paper_flip' },
      { id: 'pbs-sfx-4b', time: 26.9, type: 'boom' },
      { id: 'pbs-sfx-5a', time: 30.46, type: 'stamp' },
    ],
    customVisual: {
      palette: 'crimson-news',
      bumperEmblem: 'news_alert',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'DIA BUNUH SAYA',
          heroProp: 'breaking_mic',
          statLabel: 'PIDATO DI SICC SENTUL · MINGGU 29 NOVEMBER 2026',
          photoUrl: '/assets/aistudio/Screenshot_20261130_052544_YouTube_d462f811.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: 'SEBUT LISTYO SIGIT!',
          heroProp: 'social_spotlight',
          statLabel: 'TERKAIT DUGAAN PENYADAPAN ILEGAL LIMS & MAKAR',
          photoUrl: '/assets/news/news_andi_sadapan_dossier.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: 'JEJAK 3 OKTOBER!',
          heroProp: 'prabowo_ancaman_fakta_board',
          statLabel: 'TAMBANG ILEGAL · PENYELUNDUPAN · JUDI ONLINE',
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: 'SIAP MATI DEMI NEGARA!',
          heroProp: 'gavel_law',
          statLabel: 'BERKAS PENYIDIKAN BARESKRIM POLRI BERJALAN',
          photoUrl: '/assets/news/news_listyo_dossier_gavel.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'USUT TUNTAS?',
          heroProp: 'prabowo_ancaman_poll_versus',
          statLabel: 'TULIS "BONGKAR" ATAU "KAWAL" DI KOMENTAR!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
  {
    id: 'demokrat-somasi-3-kanal-youtube-hoaks',
    category: 'Berita Terkini · Politik & Hukum',
    name: 'Isu Koalisi Pilpres 2029 SBY–Jokowi Picu Somasi Demokrat ke 3 Kanal YouTube!',
    summary:
      'Narasi soal pertemuan SBY, AHY, dan Jokowi di Solo untuk membahas Koalisi Pilpres 2029 dibantah keras DPP Partai Demokrat sebagai hoaks dan fitnah, berujung somasi 3x24 jam terhadap tiga kanal YouTube.',
    baseDuration: 37.2,
    titleOptions: [
      'Isu Koalisi 2029 Jokowi–SBY Memanas, Demokrat Somasi 3 Kanal YouTube!',
      'Bantah Pertemuan Solo SBY & Jokowi, Demokrat Beri Tenggat 3x24 Jam ke 3 Akun!',
      'Heboh Rumor Koalisi Pilpres 2029, Demokrat Ancam Polisikan 3 Kanal YouTube!',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...isu koalisi Pilpres 2029 antara Jokowi dan SBY! Tuduhan itu memicu somasi keras Partai Demokrat terhadap tiga kanal YouTube!

BHPP dan Bakomstra Partai Demokrat resmi memperingatkan akun Dangkal Politik, Berita Semampir, serta Tinta Kahiyang pada 27 November 2026.

Mereka membantah keras narasi bohong yang menuduh SBY dan AHY menemui Jokowi di Solo untuk merancang koalisi Pilpres 2029.

Tiga kanal tersebut diberi tenggat 3 kali 24 jam untuk meminta maaf terbuka dan menghapus videonya, atau menghadapi jeratan pidana UU ITE dan KUHP.

Menurutmu kreator penyebar narasi koalisi ini harus langsung diproses pidana atau cukup minta maaf? Tulis di bawah—karena heboh...`,
    scriptWithTitle: `Isu Koalisi 2029 Jokowi–SBY Memanas, Demokrat Somasi 3 Kanal YouTube!

Isu koalisi Pilpres 2029 antara Jokowi dan SBY! Tuduhan itu memicu somasi keras Partai Demokrat terhadap tiga kanal YouTube!

BHPP dan Bakomstra Partai Demokrat resmi memperingatkan akun Dangkal Politik, Berita Semampir, serta Tinta Kahiyang pada 27 November 2026.

Mereka membantah keras narasi bohong yang menuduh SBY dan AHY menemui Jokowi di Solo untuk merancang koalisi Pilpres 2029.

Tiga kanal tersebut diberi tenggat 3 kali 24 jam untuk meminta maaf terbuka dan menghapus videonya, atau menghadapi jeratan pidana UU ITE dan KUHP.

Menurutmu kreator penyebar narasi koalisi ini harus langsung diproses pidana atau cukup minta maaf? Tulis pilihanmu di komentar!`,
    loopBridgeHint:
      'Penutup "...karena heboh..." menyambung langsung ke pembuka "...isu koalisi Pilpres 2029 antara Jokowi dan SBY! Tuduhan itu memicu somasi keras Partai Demokrat terhadap tiga kanal YouTube!" sekaligus visual kembali mulus ke awal.',
    publishKit: {
      ytTitleSuffix: '#Shorts #Koalisi2029 #JokowiSBY #Demokrat',
      ytDescription: `Isu pertemuan Susilo Bambang Yudhoyono (SBY) dan Agus Harimurti Yudhoyono (AHY) dengan Joko Widodo di Solo terkait wacana Koalisi Pilpres 2029 memicu langkah hukum keras dari DPP Partai Demokrat.

Melalui BHPP dan Bakomstra, Partai Demokrat resmi melayangkan somasi terbuka tertanggal 27 November 2026 kepada tiga kanal YouTube: Dangkal Politik, Berita Semampir, dan Tinta Kahiyang.

Tiga tuntutan utama dalam tenggat 3x24 jam:
1. Menyampaikan permintaan maaf secara terbuka di kanal YouTube dan media nasional.
2. Menghapus (takedown) seluruh video yang memuat tuduhan pertemuan Solo dan koalisi 2029 tersebut.
3. Menghentikan pengulangan narasi hoaks atau menghadapi laporan pidana UU ITE serta KUHP.

Menurutmu penyebar isu koalisi seperti ini lebih tepat langsung diproses hukum atau cukup minta maaf terbuka? Tulis "PROSES" atau "MAAF" di komentar!`,
      ytTags:
        'koalisi pilpres 2029, jokowi sby, partai demokrat, somasi demokrat, ahy, jokowi solo, dangkal politik, berita semampir, tinta kahiyang, uu ite, berita politik, shorts berita',
      ytHashtags:
        '#Shorts #Koalisi2029 #Jokowi #SBY #PartaiDemokrat #UUITE #NewsAiStory',
      fbReelsCaption: `Heboh rumor Koalisi Pilpres 2029 antara Jokowi dan SBY berujung somasi keras Partai Demokrat! ⚖️🚫

BHPP & Bakomstra Demokrat membantah keras narasi pertemuan SBY–AHY dan Jokowi di Solo, lalu memberi tenggat 3x24 jam ke 3 kanal YouTube sebelum melaporkan dengan pasal UU ITE dan KUHP.

Menurutmu penyebar fitnah politik lebih baik langsung diproses hukum atau cukup hapus video? Tulis "PROSES" atau "MAAF" di komentar! 👇`,
      fbReelsHashtags:
        '#Koalisi2029 #Jokowi #SBY #PartaiDemokrat #SomasiHoaks #BeritaPolitik #NewsAiStory',
      coverOverlayText: 'KOALISI PILPRES 2029',
      pinnedComment:
        'Isu pertemuan SBY–AHY dengan Jokowi di Solo soal Koalisi Pilpres 2029 dibantah keras Demokrat dan berujung somasi 3x24 jam ke 3 kanal YouTube. Menurutmu lebih tepat langsung "PROSES" hukum atau cukup "MAAF" terbuka? Tulis pendapatmu! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Heboh isu Koalisi Pilpres 2029 antara Jokowi dan SBY! Tuduhan pertemuan rahasia di Solo itu langsung memicu somasi keras Partai Demokrat terhadap tiga kanal YouTube.',
        narrativeChronology: `Narasi mengenai dugaan pertemuan antara Ketua Majelis Tinggi Partai Demokrat Susilo Bambang Yudhoyono (SBY) dan Ketua Umum AHY dengan Presiden ke-7 RI Joko Widodo di Solo untuk membahas Koalisi Pilpres 2029 mendadak ramai beredar di YouTube.

Merespons video-video tersebut, Badan Hukum dan Pengamanan Partai (BHPP) bersama Badan Komunikasi Strategis (Bakomstra) DPP Partai Demokrat langsung melayangkan surat somasi resmi tertanggal 27 November 2026 kepada tiga pengelola kanal: Dangkal Politik, Berita Semampir, dan Tinta Kahiyang.

Pihak Demokrat menegaskan klaim pertemuan di Solo maupun skenario koalisi 2029 itu adalah hoaks dan fitnah tanpa dasar fakta. Ketiga pengelola kanal diberi tenggat 3x24 jam untuk menyampaikan permintaan maaf terbuka di YouTube dan media nasional, men-takedown konten terkait, serta menghentikan narasi serupa sebelum diproses pidana lewat UU ITE dan KUHP.`,
        narrativeDebate: `Sorotan hukum terhadap konten isu koalisi tokoh nasional memantik perdebatan publik mengenai batas spekulasi politik dan penyebaran informasi palsu di ruang digital.

Sebagian publik menilai penindakan hukum lewat UU ITE perlu ditegakkan agar kanal pemburu klik tidak sembarangan menggoreng skenario politik yang menyeret nama tokoh besar seperti SBY dan Jokowi. Sementara pihak lain menganggap teguran hukum sekaligus kewajiban klarifikasi serta penghapusan video sudah cukup memberi pelajaran jika ditaati dalam batas waktu somasi.`,
        narrativeBullets: `Fakta lengkap polemik isu Koalisi Pilpres 2029 & somasi Demokrat:
1. Isu yang Beredar: Tuduhan pertemuan SBY–AHY dengan Jokowi di Solo membahas Koalisi 2029.
2. Tiga Target Somasi: Kanal YouTube Dangkal Politik, Berita Semampir, dan Tinta Kahiyang.
3. Ultimatum 3x24 Jam: Minta maaf terbuka dan hapus video sebelum laporan pidana UU ITE & KUHP.`,
        closingCta:
          'Menurutmu konten hoaks bertema isu koalisi tokoh nasional seperti ini sebaiknya langsung diproses pidana atau cukup diselesaikan lewat permintaan maaf terbuka? Tulis "PROSES" atau "MAAF" di komentar!',
        hashtagsTopic: ['#Koalisi2029', '#Jokowi', '#SBY', '#PartaiDemokrat'],
        hashtagsNational: ['#BeritaPolitik', '#AntiHoaks', '#UUITE'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Isu Koalisi 2029 & Somasi Demokrat',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Gavel Emblem',
        techniqueTags: ['News AiStory', 'Politik & Hukum'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Rumor Koalisi Pilpres 2029 Jokowi & SBY',
        shortTitle: 'Isu Pertemuan SBY & Jokowi Disomasi!',
        start: 2.8,
        end: 9.4,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...isu koalisi Pilpres 2029 antara Jokowi dan SBY! Tuduhan itu memicu somasi keras Partai Demokrat terhadap tiga kanal YouTube!',
        techniqueTitle: 'Full-Screen Pertemuan Jokowi & SBY + Loop Anchor',
        techniqueTags: ['Full-Screen Photo', 'Hook Komentar'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: '3 Akun YouTube Sasaran Somasi 27 November',
        shortTitle: 'Daftar Kanal Dilaporkan',
        start: 9.4,
        end: 16.4,
        durationLabel: '00:09 – 00:16',
        voLine:
          'BHPP dan Bakomstra Partai Demokrat resmi memperingatkan akun Dangkal Politik, Berita Semampir, serta Tinta Kahiyang pada 27 November 2026.',
        techniqueTitle: 'Full-Screen Layar Konten + Overlay Logo Demokrat & 3 Akun',
        techniqueTags: ['Logo Demokrat', 'Daftar 3 Kanal'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Bantahan Hoaks Solo & Tenggat 3x24 Jam',
        shortTitle: 'Bantah Isu Koalisi 2029',
        start: 16.4,
        end: 23.4,
        durationLabel: '00:16 – 00:23',
        voLine:
          'Mereka membantah keras narasi bohong yang menuduh SBY dan AHY menemui Jokowi di Solo untuk merancang koalisi Pilpres 2029.',
        techniqueTitle: 'Papan Ultimatum 3 Tuntutan Partai Demokrat',
        techniqueTags: ['Vector Board', 'Logo Demokrat'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Ultimatum Hapus Video atau Jerat UU ITE',
        shortTitle: 'Ultimatum Hapus Video',
        start: 23.4,
        end: 30.4,
        durationLabel: '00:23 – 00:30',
        voLine:
          'Tiga kanal tersebut diberi tenggat 3 kali 24 jam untuk meminta maaf terbuka dan menghapus videonya, atau menghadapi jeratan pidana UU ITE dan KUHP.',
        techniqueTitle: 'Full-Screen Palu Hukum UU ITE',
        techniqueTags: ['Full-Screen Photo', 'Ancaman Pidana'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Polling Publik Proses Hukum vs Maaf & Loop',
        shortTitle: 'Sikap Publik',
        start: 30.4,
        end: 37.2,
        durationLabel: '00:30 – 00:37',
        voLine:
          'Menurutmu kreator penyebar narasi koalisi ini harus langsung diproses pidana atau cukup minta maaf? Tulis di bawah—karena heboh...',
        techniqueTitle: 'Kartu Voting Proses vs Maaf + Visual Loop ke Awal',
        techniqueTags: ['Voting Komentar', 'Visual Loop'],
      },
    ],
    subtitles: [
      {
        start: 2.8,
        end: 6.1,
        text: '...isu koalisi Pilpres 2029 antara Jokowi dan SBY!',
      },
      {
        start: 6.1,
        end: 9.35,
        text: 'Tuduhan itu memicu somasi Demokrat terhadap 3 kanal YouTube.',
      },
      {
        start: 9.45,
        end: 12.9,
        text: 'BHPP dan Bakomstra Demokrat memperingatkan Dangkal Politik,',
      },
      {
        start: 12.9,
        end: 16.35,
        text: 'Berita Semampir, serta Tinta Kahiyang pada 27 November 2026.',
      },
      {
        start: 16.45,
        end: 19.9,
        text: 'Demokrat membantah keras narasi bohong pertemuan SBY dan AHY',
      },
      {
        start: 19.9,
        end: 23.35,
        text: 'dengan Jokowi di Solo untuk merancang koalisi Pilpres 2029.',
      },
      {
        start: 23.45,
        end: 26.9,
        text: 'Ketiganya diberi tenggat 3x24 jam untuk minta maaf terbuka',
      },
      {
        start: 26.9,
        end: 30.35,
        text: 'dan menghapus video, atau menghadapi pidana UU ITE & KUHP.',
      },
      {
        start: 30.45,
        end: 33.8,
        text: 'Penyebar narasi koalisi ini langsung diproses pidana atau cukup maaf?',
      },
      {
        start: 33.8,
        end: 37.2,
        text: 'Tulis di bawah—karena heboh...',
      },
    ],
    soundCues: [
      { id: 'dmk-sfx-0', time: 0.12, type: 'boom' },
      { id: 'dmk-sfx-1b', time: 6.1, type: 'stamp' },
      { id: 'dmk-sfx-2a', time: 9.46, type: 'paper_flip' },
      { id: 'dmk-sfx-2b', time: 12.9, type: 'tick' },
      { id: 'dmk-sfx-3a', time: 16.46, type: 'paper_flip' },
      { id: 'dmk-sfx-3b', time: 19.9, type: 'stamp' },
      { id: 'dmk-sfx-4a', time: 23.46, type: 'paper_flip' },
      { id: 'dmk-sfx-4b', time: 26.9, type: 'boom' },
      { id: 'dmk-sfx-5a', time: 30.46, type: 'stamp' },
    ],
    customVisual: {
      palette: 'slate-news',
      bumperEmblem: 'gavel',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'KOALISI PILPRES 2029',
          heroProp: 'breaking_mic',
          statLabel: 'RUMOR PERTEMUAN JOKOWI–SBY DISOMASI PARTAI DEMOKRAT',
          photoUrl: '/assets/news/news_demokrat_jokowi_sby_santai.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: '3 AKUN HOAKS!',
          heroProp: 'social_spotlight',
          overlayProp: 'demokrat_somasi_channels',
          statLabel: 'DANGKAL POLITIK · BERITA SEMAMPIR · TINTA KAHIYANG',
          photoUrl: '/assets/news/news_demokrat_hoax_screens.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: 'TENGGAT 3×24 JAM!',
          heroProp: 'demokrat_tuntutan_board',
          statLabel: 'MINTA MAAF TERBUKA · HAPUS VIDEO · STOP FITNAH',
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: 'JERAT UU ITE!',
          heroProp: 'gavel_law',
          statLabel: 'ABAIKAN SOMASI = PROSES PIDANA UU ITE & KUHP',
          photoUrl: '/assets/news/news_demokrat_ite_law.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'PROSES HUKUM?',
          heroProp: 'demokrat_poll_versus',
          statLabel: 'TULIS "PROSES" ATAU "MAAF" DI KOMENTAR!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
  {
    id: 'pengamat-4-pertimbangan-koalisi-sugiono',
    category: 'Berita Terkini · Politik & Parlemen',
    name: '4 Pertimbangan Partai Koalisi Cenderung Dukung Sugiono Jadi Wapres!',
    summary:
      'Direktur Eksekutif Poltracking Indonesia Hanta Yuda mengungkap empat alasan partai koalisi condong ke Sugiono ketimbang Andi Amran Sulaiman: preferensi Prabowo, stabilitas koalisi dengan Gerindra, kalkulasi elektoral 2029, dan keterukuran politik.',
    baseDuration: 37.2,
    titleOptions: [
      '4 Alasan Partai Koalisi Lebih Condong Dukung Sugiono Ketimbang Amran!',
      'Pengamat Bongkar Hitungan Politik 2029 di Balik Peluang Kuat Sugiono!',
      'Preferensi Prabowo hingga Aman Rivalitas 2029: Mengapa Koalisi Pilih Sugiono?',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...bukan kebetulan jika partai koalisi mulai mengerucut ke Sugiono! Pengamat ungkap empat alasan kuncinya!

Pertama, partai membaca arah preferensi Presiden Prabowo, lalu kedua menjaga stabilitas koalisi agar tak berbenturan dengan Gerindra.

Ketiga, Sugiono dinilai tak mengancam rivalitas elite partai pada 2029, berbeda dengan Amran yang berpotensi bertarung lagi.

Keempat soal keterukuran politik—karena berada di lingkaran Gerindra, sikap Sugiono jauh lebih mudah diprediksi koalisi.

Menurutmu dengan empat faktor ini peluang Sugiono mengunci kursi RI-2 sudah pasti menang, atau masih bisa dibalikkan? Tulis di bawah—karena memang...`,
    scriptWithTitle: `4 Pertimbangan Partai Koalisi Cenderung Dukung Sugiono Jadi Wapres!

Bukan kebetulan jika partai koalisi mulai mengerucut ke Sugiono! Pengamat ungkap empat alasan kuncinya!

Pertama, partai membaca arah preferensi Presiden Prabowo, lalu kedua menjaga stabilitas koalisi agar tak berbenturan dengan Gerindra.

Ketiga, Sugiono dinilai tak mengancam rivalitas elite partai pada 2029, berbeda dengan Amran yang berpotensi bertarung lagi.

Keempat soal keterukuran politik—karena berada di lingkaran Gerindra, sikap Sugiono jauh lebih mudah diprediksi koalisi.

Menurutmu dengan empat faktor ini peluang Sugiono mengunci kursi RI-2 sudah pasti menang, atau masih bisa dibalikkan? Tulis pilihanmu di komentar!`,
    loopBridgeHint:
      'Penutup "...karena memang..." menyambung langsung ke pembuka "...bukan kebetulan jika partai koalisi mulai mengerucut ke Sugiono! Pengamat ungkap empat alasan kuncinya!" sekaligus visual kembali mulus ke awal.',
    publishKit: {
      ytTitleSuffix: '#Shorts #Sugiono #WapresRI #Koalisi',
      ytDescription: `Direktur Eksekutif Poltracking Indonesia Hanta Yuda memaparkan empat pertimbangan utama mengapa partai-partai koalisi pemerintah cenderung mendukung Menko PMK sekaligus Sekjen Gerindra Sugiono dalam pemilihan Wakil Presiden di MPR:

1. Preferensi Presiden Prabowo: Partai koalisi membaca arah sinyal dukungan presiden dan menyesuaikan pilihan politiknya.
2. Stabilitas Koalisi: Partai koalisi berupaya menjaga soliditas dan menghindari gesekan langsung dengan Partai Gerindra.
3. Kalkulasi Elektoral 2029: Sugiono dinilai relatif tidak menjadi ancaman rivalitas politik bagi tokoh koalisi lain pada pemilu berikutnya—berbeda dengan Amran Sulaiman yang dinilai berpotensi bertarung kembali.
4. Political Predictability (Keterukuran Politik): Sebagai bagian dari struktur Gerindra dan lingkaran Prabowo, arah kebijakan Sugiono dianggap jauh lebih mudah ditebak dan terukur oleh mitra koalisi.

Menurutmu apakah Sugiono sudah hampir pasti menang di MPR, atau peta masih bisa berubah? Tulis "SUGIONO" atau "AMRAN" di komentar!`,
      ytTags:
        'sugiono, wapres ri, hanta yuda, poltracking, gerindra, andi amran sulaiman, koalisi pemerintah, prabowo subianto, pilpres 2029, sidang mpr, berita politik, shorts berita',
      ytHashtags:
        '#Shorts #Sugiono #WapresRI #KoalisiPemerintah #Gerindra #PolitikIndonesia #NewsAiStory',
      fbReelsCaption: `Kenapa partai koalisi makin condong mendukung Sugiono dalam pemilihan Wapres di MPR? 🏛️⚖️

Pengamat Poltracking Hanta Yuda membeberkan 4 pertimbangan utama: mulai dari preferensi Prabowo, menjaga soliditas dengan Gerindra, aman dari ancaman rivalitas 2029, hingga faktor keterukuran politik!

Menurutmu dengan 4 hitung-hitungan ini Sugiono bakal menang mulus atau masih ada kejutan? Tulis "SUGIONO" atau "AMRAN" di komentar! 👇`,
      fbReelsHashtags:
        '#Sugiono #AmranSulaiman #WapresRI #Gerindra #MPRRI #BeritaPolitik #NewsAiStory',
      coverOverlayText: 'SUGIONO MENANG',
      pinnedComment:
        'Pengamat Poltracking Hanta Yuda menyebut 4 faktor keunggulan Sugiono di mata koalisi: preferensi Prabowo, stabilitas dengan Gerindra, aman rivalitas 2029, dan keterukuran politik. Menurutmu hasil akhirnya tetap "SUGIONO" atau kejutan ke "AMRAN"? Tulis alasanmu! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Bukan sekadar lobi biasa—pengamat ungkap empat pertimbangan strategis di balik menguatnya dukungan partai koalisi terhadap Sugiono dalam pemilihan Wakil Presiden.',
        narrativeChronology: `Direktur Eksekutif Poltracking Indonesia, Hanta Yuda, menganalisis kecenderungan partai-partai koalisi pemerintah yang semakin mengarah pada dukungan terhadap Menko PMK sekaligus Sekjen Partai Gerindra, Sugiono, menjelang pemilihan Wakil Presiden pengganti di Sidang Paripurna MPR.

Faktor pertama adalah preferensi Presiden Prabowo Subianto, di mana mitra koalisi membaca arah sinyal politik istana dan menyelaraskan langkah mereka. Faktor kedua menyangkut stabilitas koalisi, karena partai mitra cenderung menghindari benturan politik langsung dengan Partai Gerindra yang solid mengusung kadernya sendiri.

Pada pertimbangan ketiga, soal kalkulasi elektoral jangka panjang, Sugiono dinilai tidak mengancam peluang elite partai lain untuk maju pada Pilpres 2029—berbeda dengan Andi Amran Sulaiman yang dinilai berpotensi menjadi rival baru. Keempat adalah political predictability atau keterukuran politik, karena posisi Sugiono di dalam lingkaran inti Gerindra membuat langkahnya lebih mudah diprediksi dibanding Amran yang memiliki jejaring independen.`,
        narrativeDebate: `Analisis empat faktor ini menyoroti tarik-menarik klasik antara kenyamanan elite koalisi dan daya tarik figur teknokrat di luar struktur partai.

Bagi partai-partai koalisi, sosok yang terukur dan minim risiko elektoral di masa depan memberi rasa aman politik menjelang kontestasi 2029. Namun di sisi lain, publik juga menantikan apakah pertimbangan stabilitas parlemen tersebut sejalan dengan kebutuhan eksekusi program strategis nasional di sisa masa jabatan.`,
        narrativeBullets: `4 pertimbangan partai koalisi condong ke Sugiono (analisis Hanta Yuda):
1. Preferensi Presiden: Koalisi membaca dan menyesuaikan sinyal dukungan Prabowo.
2. Stabilitas Koalisi: Menghindari konflik terbuka dengan Partai Gerindra.
3. Aman Elektoral 2029: Dinilai tak menjadi rival bagi ambisi elite koalisi lain.
4. Political Predictability: Arah politik Sugiono lebih mudah diterka dan dikalkulasi.`,
        closingCta:
          'Dengan hitung-hitungan politik seperti ini, apakah menurutmu Sugiono otomatis melenggang mulus atau suara di MPR masih bisa memberi kejutan? Tulis "SUGIONO" atau "AMRAN" beserta pendapatmu di kolom komentar!',
        hashtagsTopic: ['#Sugiono', '#WapresRI', '#Gerindra', '#Koalisi'],
        hashtagsNational: ['#BeritaPolitik', '#MPRRI', '#PolitikIndonesia'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul 4 Pertimbangan Koalisi Dukung Sugiono',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Parliament Scale',
        techniqueTags: ['News AiStory', 'Politik Koalisi'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Sinyal Menguatnya Dukungan ke Sugiono',
        shortTitle: '4 Alasan Koalisi Merapat',
        start: 2.8,
        end: 9.4,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...bukan kebetulan jika partai koalisi mulai mengerucut ke Sugiono! Pengamat ungkap empat alasan kuncinya!',
        techniqueTitle: 'Full-Screen Potret Parlemen Sugiono + Loop Anchor',
        techniqueTags: ['Full-Screen Photo', 'Hook Analisis'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Preferensi Prabowo & Stabilitas dengan Gerindra',
        shortTitle: 'Preferensi & Stabilitas Koalisi',
        start: 9.4,
        end: 16.4,
        durationLabel: '00:09 – 00:16',
        voLine:
          'Pertama, partai membaca arah preferensi Presiden Prabowo, lalu kedua menjaga stabilitas koalisi agar tak berbenturan dengan Gerindra.',
        techniqueTitle: 'Full-Screen Ruang Lobi Koalisi + Pan Motion',
        techniqueTags: ['Full-Screen Photo', 'Soliditas Koalisi'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Empat Pertimbangan Strategis Menurut Pengamat',
        shortTitle: 'Kalkulasi Elite 2029',
        start: 16.4,
        end: 23.4,
        durationLabel: '00:16 – 00:23',
        voLine:
          'Ketiga, Sugiono dinilai tak mengancam rivalitas elite partai pada 2029, berbeda dengan Amran yang berpotensi bertarung lagi.',
        techniqueTitle: 'Papan 4 Pertimbangan Koalisi Poltracking Indonesia',
        techniqueTags: ['Vector Board', '4 Faktor Kunci'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Political Predictability di Lingkaran Gerindra',
        shortTitle: 'Faktor Keterukuran Politik',
        start: 23.4,
        end: 30.4,
        durationLabel: '00:23 – 00:30',
        voLine:
          'Keempat soal keterukuran politik—karena berada di lingkaran Gerindra, sikap Sugiono jauh lebih mudah diprediksi koalisi.',
        techniqueTitle: 'Full-Screen Konsolidasi Fraksi Senayan + Fokus Terukur',
        techniqueTags: ['Full-Screen Photo', 'Predictability'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Polling Publik Sugiono Menang atau Kejutan & Loop',
        shortTitle: 'Peluang Akhir MPR',
        start: 30.4,
        end: 37.2,
        durationLabel: '00:30 – 00:37',
        voLine:
          'Menurutmu dengan empat faktor ini peluang Sugiono mengunci kursi RI-2 sudah pasti menang, atau masih bisa dibalikkan? Tulis di bawah—karena memang...',
        techniqueTitle: 'Kartu Voting Sugiono vs Amran + Visual Loop ke Awal',
        techniqueTags: ['Voting Komentar', 'Visual Loop'],
      },
    ],
    subtitles: [
      {
        start: 2.8,
        end: 6.1,
        text: '...bukan kebetulan jika partai koalisi mulai mengerucut ke Sugiono!',
      },
      {
        start: 6.1,
        end: 9.35,
        text: 'Pengamat politik ungkap empat alasan kuncinya.',
      },
      {
        start: 9.45,
        end: 12.9,
        text: 'Pertama membaca preferensi Prabowo, kedua menjaga stabilitas',
      },
      {
        start: 12.9,
        end: 16.35,
        text: 'koalisi agar tidak berbenturan dengan Partai Gerindra.',
      },
      {
        start: 16.45,
        end: 19.9,
        text: 'Ketiga, Sugiono dinilai tak mengancam rivalitas elite pada 2029—',
      },
      {
        start: 19.9,
        end: 23.35,
        text: 'berbeda dengan Amran yang dinilai berpotensi bertarung lagi.',
      },
      {
        start: 23.45,
        end: 26.9,
        text: 'Keempat soal keterukuran politik: karena di lingkaran Gerindra,',
      },
      {
        start: 26.9,
        end: 30.35,
        text: 'sikap Sugiono jauh lebih mudah diprediksi partai koalisi.',
      },
      {
        start: 30.45,
        end: 33.8,
        text: 'Dengan 4 faktor ini, Sugiono sudah pasti menang atau bisa berbalik?',
      },
      {
        start: 33.8,
        end: 37.2,
        text: 'Tulis pendapatmu di bawah—karena memang...',
      },
    ],
    soundCues: [
      { id: 'sgm-sfx-0', time: 0.12, type: 'boom' },
      { id: 'sgm-sfx-1b', time: 6.1, type: 'stamp' },
      { id: 'sgm-sfx-2a', time: 9.46, type: 'paper_flip' },
      { id: 'sgm-sfx-2b', time: 12.9, type: 'tick' },
      { id: 'sgm-sfx-3a', time: 16.46, type: 'paper_flip' },
      { id: 'sgm-sfx-3b', time: 19.9, type: 'stamp' },
      { id: 'sgm-sfx-4a', time: 23.46, type: 'paper_flip' },
      { id: 'sgm-sfx-4b', time: 26.9, type: 'boom' },
      { id: 'sgm-sfx-5a', time: 30.46, type: 'stamp' },
    ],
    customVisual: {
      palette: 'slate-news',
      bumperEmblem: 'scale',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'SUGIONO MENANG',
          heroProp: 'breaking_mic',
          statLabel: '4 PERTIMBANGAN KOALISI · ANALISIS POLTRACKING',
          photoUrl: '/assets/news/news_sugiono_menang_hero.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: 'SINYAL PRABOWO!',
          heroProp: 'scale',
          statLabel: 'PREFERENSI PRESIDEN · JAGA STABILITAS DENGAN GERINDRA',
          photoUrl: '/assets/news/news_sugiono_koalisi_lobi.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: '4 ALASAN KUNCI!',
          heroProp: 'sugiono_menang_factors_board',
          statLabel: 'AMAN RIVALITAS 2029 · BERBEDA DENGAN AMRAN',
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: 'MUDAH DIPREDIKSI!',
          heroProp: 'chart_pulse',
          statLabel: 'POLITICAL PREDICTABILITY · LINGKARAN INTI GERINDRA',
          photoUrl: '/assets/news/news_wapres_lobby.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'PASTI MENANG?',
          heroProp: 'sugiono_menang_poll_versus',
          statLabel: 'TULIS "SUGIONO" ATAU "AMRAN" DI KOMENTAR!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
  {
    id: 'amran-sesalkan-dikaitkan-haji-isam-apbn',
    category: 'Berita Terkini · Politik & Ekonomi',
    name: 'Andi Amran Sesalkan Terus Dikaitkan dengan Haji Isam: Kaya Bukan Karena APBN!',
    summary:
      'Menteri Pertanian Andi Amran Sulaiman menyesalkan namanya kerap diseret dalam isu bisnis Haji Isam. Ia menegaskan kekayaan pengusaha asal Kalimantan Selatan itu murni dari sawit dan batu bara sebelum dirinya menjadi menteri, bukan dari APBN.',
    baseDuration: 37.2,
    titleOptions: [
      'Andi Amran Sesalkan Namanya Terus Dikaitkan dengan Haji Isam: Bukan Karena APBN!',
      'Bantah Keras Isu Proyek Negara, Mentan Amran Bongkar Fakta Bisnis Haji Isam!',
      'Kaya Jauh Sebelum Saya Jadi Menteri! Klarifikasi Tegas Amran Soal Haji Isam',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...dikaitkan terus dengan nama Haji Isam! Menteri Pertanian Andi Amran Sulaiman akhirnya angkat bicara dengan nada kecewa!

Amran tidak menampik adanya hubungan kekerabatan, namun menegaskan dirinya baru mengenal Haji Isam setelah sang pengusaha sukses.

Ia menekankan bisnis sawit dan batu bara Haji Isam sudah berjalan jauh sebelum dirinya menjadi menteri dan sama sekali bukan dari proyek APBN.

Amran pun mempertanyakan mengapa hanya satu pengusaha yang terus disorot tajam, seraya memastikan integritas tanpa konflik kepentingan.

Menurutmu klarifikasi Amran soal tidak adanya kaitan APBN itu sudah jelas, atau tetap perlu diawasi ketat? Tulis di bawah—karena namanya memang kerap...`,
    scriptWithTitle: `Andi Amran Sesalkan Namanya Terus Dikaitkan dengan Haji Isam: Bukan Karena APBN!

Dikaitkan terus dengan nama Haji Isam! Menteri Pertanian Andi Amran Sulaiman akhirnya angkat bicara dengan nada kecewa!

Amran tidak menampik adanya hubungan kekerabatan, namun menegaskan dirinya baru mengenal Haji Isam setelah sang pengusaha sukses.

Ia menekankan bisnis sawit dan batu bara Haji Isam sudah berjalan jauh sebelum dirinya menjadi menteri dan sama sekali bukan dari proyek APBN.

Amran pun mempertanyakan mengapa hanya satu pengusaha yang terus disorot tajam, seraya memastikan integritas tanpa konflik kepentingan.

Menurutmu klarifikasi Amran soal tidak adanya kaitan APBN itu sudah jelas, atau tetap perlu diawasi ketat? Tulis pilihanmu di komentar!`,
    loopBridgeHint:
      'Penutup "...karena namanya memang kerap..." menyambung langsung ke pembuka "...dikaitkan terus dengan nama Haji Isam! Menteri Pertanian Andi Amran Sulaiman akhirnya angkat bicara dengan nada kecewa!" sekaligus visual kembali mulus ke awal.',
    publishKit: {
      ytTitleSuffix: '#Shorts #AndiAmran #HajiIsam #APBN',
      ytDescription: `Menteri Pertanian Andi Amran Sulaiman angkat bicara dan menyesalkan namanya terus dikaitkan dengan pengusaha asal Kalimantan Selatan, Haji Isam (Andi Syamsuddin Arsyad).

Dalam klarifikasinya, Amran menyampaikan tiga hal penting:
1. Hubungan Kekerabatan & Perkenalan: Amran mengakui adanya hubungan keluarga jauh, namun baru mengenal Haji Isam ketika pengusaha tersebut sudah mapan dan sukses.
2. Bisnis Sawit & Batu Bara Swasta: Usaha Haji Isam di sektor perkebunan sawit dan batu bara telah berjalan jauh sebelum Amran menjabat sebagai Menteri Pertanian.
3. Bantahan Kaitan APBN: Amran menegaskan kekayaan Haji Isam bukan berasal dari proyek pemerintah ataupun dana APBN, dan memastikan jabatannya bebas dari konflik kepentingan.

Bagaimana pendapatmu—klarifikasi ini sudah cukup jelas atau tetap perlu pengawasan ketat publik? Tulis "WAJAR" atau "AWASI" di komentar!`,
      ytTags:
        'andi amran sulaiman, haji isam, klarifikasi amran, apbn, sawit batu bara, jhonlin, menteri pertanian, berita politik, berita terkini, shorts berita',
      ytHashtags:
        '#Shorts #AndiAmran #HajiIsam #APBN #BeritaPolitik #BeritaTerkini #NewsAiStory',
      fbReelsCaption: `Mentan Andi Amran Sulaiman angkat bicara soal tudingan yang terus mengaitkan namanya dengan Haji Isam! 🎙️⚖️

Amran menegaskan dirinya baru mengenal Haji Isam setelah sukses di bisnis sawit dan batu bara—jauh sebelum ia menjabat menteri, dan sama sekali bukan bersumber dari dana APBN.

Menurutmu klarifikasi ini sudah jelas atau tetap perlu diawasi ketat publik? Tulis "WAJAR" atau "AWASI" di komentar! 👇`,
      fbReelsHashtags:
        '#AndiAmran #HajiIsam #APBN #Klarifikasi #BeritaPolitik #NewsAiStory',
      coverOverlayText: 'SESALKAN NAMA ISAM',
      pinnedComment:
        'Mentan Andi Amran menegaskan kekayaan Haji Isam berasal dari usaha sawit dan batu bara jauh sebelum ia jadi menteri, bukan dari proyek APBN. Menurutmu klarifikasi ini sudah "WAJAR" atau tetap harus "AWASI"? Tulis pendapatmu! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Andi Amran Sulaiman angkat bicara dengan nada kecewa karena namanya terus dikaitkan dengan pengusaha Haji Isam dan isu anggaran negara.',
        narrativeChronology: `Menteri Pertanian Andi Amran Sulaiman memberikan klarifikasi terbuka menanggapi sorotan publik yang berulang kali mengaitkan namanya dengan pengusaha asal Kalimantan Selatan, Andi Syamsuddin Arsyad atau Haji Isam. Amran menyatakan kekecewaannya karena narasi tersebut seolah mengesankan keberhasilan bisnis kerabatnya bergantung pada jabatan pemerintah.

Dalam keterangannya, Amran membenarkan adanya hubungan kekerabatan dengan Haji Isam. Namun ia menegaskan bahwa perkenalan mereka justru terjadi setelah Haji Isam sudah menjadi pengusaha sukses di sektor kelapa sawit dan pertambangan batu bara—jauh sebelum dirinya masuk ke kabinet sebagai Menteri Pertanian.

Amran juga membantah keras anggapan bahwa gurita bisnis Haji Isam ditopang proyek atau dana Anggaran Pendapatan dan Belanja Negara (APBN), termasuk program bantuan fasilitas pertanian. Ia mempertanyakan mengapa hanya satu figur pengusaha yang terus dijadikan sasaran isu, seraya menegaskan komitmennya menjaga integritas dan menghindari konflik kepentingan.`,
        narrativeDebate: `Pernyataan klarifikasi Amran kembali membuka diskusi publik mengenai batas antara relasi kekerabatan pribadi dan standar pengawasan pejabat negara.

Di satu sisi, pendukung kinerja kementerian menilai tidak adil apabila rekam jejak bisnis swasta yang sudah berdiri lama terus dicampuradukkan dengan kinerja jabatan publik tanpa bukti pelanggaran anggaran. Di sisi lain, kalangan pengamat tata kelola pemerintahan tetap mengingatkan bahwa transparansi dan pengawasan terhadap potensi konflik kepentingan harus selalu dijaga secara konsisten.`,
        narrativeBullets: `Poin klarifikasi Andi Amran Sulaiman soal Haji Isam:
1. Kekerabatan Setelah Sukses: Baru mengenal Haji Isam setelah pengusaha itu sudah mapan.
2. Bisnis Sawit & Batu Bara: Berjalan jauh sebelum Amran duduk sebagai Menteri Pertanian.
3. Nol Proyek APBN: Membantah keterkaitan anggaran negara dan menjamin bebas konflik kepentingan.`,
        closingCta:
          'Menurutmu apakah klarifikasi soal pemisahan bisnis swasta dan APBN ini sudah jelas, atau tetap perlu diawasi ketat oleh publik dan lembaga pengawas? Tulis "WAJAR" atau "AWASI" di kolom komentar!',
        hashtagsTopic: ['#AndiAmran', '#HajiIsam', '#APBN', '#Klarifikasi'],
        hashtagsNational: ['#BeritaPolitik', '#BeritaNasional', '#BeritaTerkini'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Amran Sesalkan Dikaitkan Haji Isam',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Balance Scale',
        techniqueTags: ['News AiStory', 'Politik & Ekonomi'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Amran Sesalkan Nama Haji Isam Diseret',
        shortTitle: 'Amran Bantah Kaitkan APBN',
        start: 2.8,
        end: 9.4,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...dikaitkan terus dengan nama Haji Isam! Menteri Pertanian Andi Amran Sulaiman akhirnya angkat bicara dengan nada kecewa!',
        techniqueTitle: 'Full-Screen Pernyataan Pers Mentan Amran + Loop Anchor',
        techniqueTags: ['Full-Screen Photo', 'Hook Klarifikasi'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Bisnis Sawit & Batu Bara Sebelum Jadi Menteri',
        shortTitle: 'Bisnis Sawit & Batu Bara',
        start: 9.4,
        end: 16.4,
        durationLabel: '00:09 – 00:16',
        voLine:
          'Amran tidak menampik adanya hubungan kekerabatan, namun menegaskan dirinya baru mengenal Haji Isam setelah sang pengusaha sukses.',
        techniqueTitle: 'Full-Screen Sektor Sawit & Batu Bara Kalimantan + Pan Motion',
        techniqueTags: ['Full-Screen Photo', 'Rekam Jejak Swasta'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Tiga Poin Klarifikasi: Bukan Karena APBN',
        shortTitle: 'Fakta Tiga Poin Utama',
        start: 16.4,
        end: 23.4,
        durationLabel: '00:16 – 00:23',
        voLine:
          'Ia menekankan bisnis sawit dan batu bara Haji Isam sudah berjalan jauh sebelum dirinya menjadi menteri dan sama sekali bukan dari proyek APBN.',
        techniqueTitle: 'Papan Klarifikasi 3 Poin Mentan Amran Soal Haji Isam',
        techniqueTags: ['Vector Board', 'Bukan APBN'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Pertanyakan Sorotan & Jaga Integritas Jabatan',
        shortTitle: 'Jaga Integritas Publik',
        start: 23.4,
        end: 30.4,
        durationLabel: '00:23 – 00:30',
        voLine:
          'Amran pun mempertanyakan mengapa hanya satu pengusaha yang terus disorot tajam, seraya memastikan integritas tanpa konflik kepentingan.',
        techniqueTitle: 'Full-Screen Neraca Integritas & Dokumen Anggaran Negara',
        techniqueTags: ['Full-Screen Photo', 'Transparansi'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Polling Publik Wajar vs Awasi Ketat & Loop',
        shortTitle: 'Sikap Publik',
        start: 30.4,
        end: 37.2,
        durationLabel: '00:30 – 00:37',
        voLine:
          'Menurutmu klarifikasi Amran soal tidak adanya kaitan APBN itu sudah jelas, atau tetap perlu diawasi ketat? Tulis di bawah—karena namanya memang kerap...',
        techniqueTitle: 'Kartu Voting Wajar vs Awasi + Visual Loop ke Awal',
        techniqueTags: ['Voting Komentar', 'Visual Loop'],
      },
    ],
    subtitles: [
      {
        start: 2.8,
        end: 6.1,
        text: '...dikaitkan terus dengan nama Haji Isam!',
      },
      {
        start: 6.1,
        end: 9.35,
        text: 'Mentan Andi Amran akhirnya angkat bicara dengan nada kecewa.',
      },
      {
        start: 9.45,
        end: 12.9,
        text: 'Amran mengakui hubungan kekerabatan, namun baru kenal',
      },
      {
        start: 12.9,
        end: 16.35,
        text: 'setelah Haji Isam sudah menjadi pengusaha sukses.',
      },
      {
        start: 16.45,
        end: 19.9,
        text: 'Bisnis sawit dan batu bara itu jalan jauh sebelum ia jadi menteri',
      },
      {
        start: 19.9,
        end: 23.35,
        text: 'dan sama sekali bukan bersumber dari proyek APBN.',
      },
      {
        start: 23.45,
        end: 26.9,
        text: 'Amran heran mengapa hanya satu pengusaha terus disorot tajam,',
      },
      {
        start: 26.9,
        end: 30.35,
        text: 'seraya menjamin integritas bebas konflik kepentingan.',
      },
      {
        start: 30.45,
        end: 33.8,
        text: 'Klarifikasi bukan APBN ini sudah jelas atau tetap perlu diawasi?',
      },
      {
        start: 33.8,
        end: 37.2,
        text: 'Tulis di bawah—karena namanya memang kerap...',
      },
    ],
    soundCues: [
      { id: 'ism-sfx-0', time: 0.12, type: 'boom' },
      { id: 'ism-sfx-1b', time: 6.1, type: 'stamp' },
      { id: 'ism-sfx-2a', time: 9.46, type: 'paper_flip' },
      { id: 'ism-sfx-2b', time: 12.9, type: 'tick' },
      { id: 'ism-sfx-3a', time: 16.46, type: 'paper_flip' },
      { id: 'ism-sfx-3b', time: 19.9, type: 'stamp' },
      { id: 'ism-sfx-4a', time: 23.46, type: 'paper_flip' },
      { id: 'ism-sfx-4b', time: 26.9, type: 'boom' },
      { id: 'ism-sfx-5a', time: 30.46, type: 'stamp' },
    ],
    customVisual: {
      palette: 'slate-news',
      bumperEmblem: 'scale',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'SESALKAN NAMA ISAM',
          heroProp: 'breaking_mic',
          statLabel: 'MENTAN AMRAN · KAYA BUKAN KARENA APBN!',
          photoUrl: '/assets/news/news_isam_amran_press.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: 'SUKSES LEBIH DULU!',
          heroProp: 'chart_pulse',
          statLabel: 'BISNIS SAWIT & BATU BARA SEBELUM AMRAN JADI MENTERI',
          photoUrl: '/assets/news/news_isam_sawit_batubara.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: 'BUKAN DARI APBN!',
          heroProp: 'isam_klarifikasi_board',
          statLabel: 'KENAL SETELAH KAYA · NOL PROYEK APBN',
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: 'MENGAPA DISOROT?',
          heroProp: 'scale',
          statLabel: 'AMRAN PASTIKAN BEBAS KONFLIK KEPENTINGAN',
          photoUrl: '/assets/news/news_isam_apbn_audit.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'WAJAR / AWASI?',
          heroProp: 'isam_poll_versus',
          statLabel: 'TULIS "WAJAR" ATAU "AWASI" DI KOMENTAR!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
  {
    id: 'mekanisme-wapres-tanpa-pemilu-mpr',
    category: 'Berita Terkini · Konstitusi & Parlemen',
    name: 'Tanpa Pemilu! Begini Mekanisme Pemilihan Wapres Baru di Sidang MPR',
    summary:
      'Sesuai Pasal 8 ayat (2) UUD 1945 dan UU MD3, kekosongan Wakil Presiden tidak diisi lewat Pemilu ulang oleh rakyat, melainkan lewat usulan dua nama dari Presiden dan voting Sidang Paripurna MPR maksimal 60 hari.',
    baseDuration: 37.2,
    titleOptions: [
      'Tanpa Pemilu! Begini Cara Resmi MPR Memilih Wapres Baru Pengganti Gibran',
      'Tidak Butuh Pemilu Ulang: Ini Mekanisme Konstitusi Penentuan Kursi RI-2!',
      'Hak Usul 2 Nama Presiden & Voting 60 Hari MPR: Aturan Main Wapres Pengganti!',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...bukan lewat pilihan rakyat! Begini mekanisme resmi memilih wakil presiden baru pengganti Gibran di sidang MPR!

Berdasarkan Pasal 8 ayat 2 UUD 1945, jika kursi wakil presiden kosong di tengah jalan, tidak ada pemilu ulang—melainkan Presiden mengusulkan dua nama calon ke MPR.

Paling lambat empat belas hari sebelum sidang, berkas kedua kandidat dikirim ke MPR untuk diverifikasi persyaratannya oleh tim khusus.

Setelah pernyataan siap di Sidang Paripurna yang wajib digelar maksimal enam puluh hari, anggota MPR langsung menggelar voting suara terbanyak.

Menurutmu mekanisme dipilih MPR ini sudah tepat, atau rakyat harus tetap memilih lewat pemilu? Tulis di bawah—karena penetapan kursi RI-2 kali ini memang...`,
    scriptWithTitle: `Tanpa Pemilu! Begini Cara Resmi MPR Memilih Wapres Baru Pengganti Gibran

Bukan lewat pilihan rakyat! Begini mekanisme resmi memilih wakil presiden baru pengganti Gibran di sidang MPR!

Berdasarkan Pasal 8 ayat 2 UUD 1945, jika kursi wakil presiden kosong di tengah jalan, tidak ada pemilu ulang—melainkan Presiden mengusulkan dua nama calon ke MPR.

Paling lambat empat belas hari sebelum sidang, berkas kedua kandidat dikirim ke MPR untuk diverifikasi persyaratannya oleh tim khusus.

Setelah pernyataan siap di Sidang Paripurna yang wajib digelar maksimal enam puluh hari, anggota MPR langsung menggelar voting suara terbanyak.

Menurutmu mekanisme dipilih MPR ini sudah tepat, atau rakyat harus tetap memilih lewat pemilu? Tulis pilihanmu di komentar!`,
    loopBridgeHint:
      'Penutup "...karena penetapan kursi RI-2 kali ini memang..." menyambung langsung ke pembuka "...bukan lewat pilihan rakyat! Begini mekanisme resmi memilih wakil presiden baru pengganti Gibran di sidang MPR!" sekaligus visual kembali mulus ke awal.',
    publishKit: {
      ytTitleSuffix: '#Shorts #WapresRI #MPRRI #UUD1945',
      ytDescription: `Bagaimana mekanisme memilih Wakil Presiden pengganti ketika terjadi kekosongan jabatan di tengah masa bakti? Sesuai Pasal 8 ayat (2) UUD 1945, UU MD3, dan Tata Tertib MPR RI, pengisian jabatan ini tidak dilakukan lewat Pemilu ulang oleh rakyat di TPS.

Berikut tahapan konstitusionalnya:
1. Pengusulan 2 Nama oleh Presiden: Presiden Prabowo mengajukan 2 kandidat calon Wakil Presiden beserta berkas syaratnya kepada pimpinan MPR paling lambat 14 hari sebelum sidang.
2. Verifikasi Berkas oleh MPR: Tim/Panitia Ad Hoc MPR memeriksa keabsahan persyaratan administratif kedua kandidat.
3. Sidang Paripurna Maksimal 60 Hari: Kedua calon menyampaikan pernyataan kesiapan pencalonan, lalu anggota MPR memilih 1 pemenang melalui voting suara terbanyak sebelum dilantik untuk sisa masa jabatan 2024–2029.

Menurutmu mekanisme lewat MPR ini sudah tepat, atau seharusnya tetap melalui pemilu rakyat? Tulis "MPR" atau "PEMILU" di komentar!`,
      ytTags:
        'mekanisme wapres baru, pengganti gibran, pasal 8 uud 1945, sidang paripurna mpr, prabowo subianto, sugiono, amran sulaiman, uu md3, tata tertib mpr, berita politik, shorts berita',
      ytHashtags:
        '#Shorts #WapresRI #MPRRI #UUD1945 #Prabowo #BeritaPolitik #NewsAiStory',
      fbReelsCaption: `Tanpa Pemilu ulang di TPS! Begini aturan konstitusi memilih Wakil Presiden baru pengganti Gibran menurut Pasal 8 ayat (2) UUD 1945! 🏛️⚖️

Presiden mengajukan 2 nama kandidat ke MPR minimal H-14, berkas diverifikasi, lalu Sidang Paripurna wajib digelar maksimal 60 hari untuk voting suara terbanyak!

Menurutmu dipilih MPR sudah tepat atau harus tetap lewat Pemilu rakyat? Tulis "MPR" atau "PEMILU" di komentar! 👇`,
      fbReelsHashtags:
        '#WapresRI #MPRRI #UUD1945 #Prabowo #Sugiono #AmranSulaiman #NewsAiStory',
      coverOverlayText: 'TIDAK BUTUH RAKYAT',
      pinnedComment:
        'Berdasarkan Pasal 8 ayat (2) UUD 1945, pengisian Wapres pengganti dilakukan lewat usulan 2 nama oleh Presiden dan voting Sidang Paripurna MPR maksimal 60 hari tanpa Pemilu ulang. Menurutmu lebih tepat dipilih "MPR" atau tetap "PEMILU"? Tulis pendapatmu! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Bukan lewat pilihan rakyat di TPS! Begini mekanisme konstitusi memilih Wakil Presiden baru pengganti di Sidang Paripurna MPR berdasarkan Pasal 8 ayat (2) UUD 1945.',
        narrativeChronology: `Banyak publik bertanya mengapa pengisian kekosongan jabatan Wakil Presiden di tengah periode tidak dilakukan melalui pemungutan suara ulang oleh rakyat. Jawabannya tertuang jelas dalam Pasal 8 ayat (2) Undang-Undang Dasar 1945 serta diatur lebih rinci dalam Undang-Undang MD3 dan Tata Tertib MPR RI.

Ketika kursi Wakil Presiden kosong akibat pengunduran diri atau berhalangan tetap, konstitusi memberi mandat kepada Majelis Permusyawaratan Rakyat (MPR) untuk menyelenggarakan Sidang Paripurna pemilihan paling lambat dalam waktu 60 hari. Dalam proses ini, Presiden memiliki hak prerogatif konstitusional untuk mengusulkan dua nama kandidat Wakil Presiden kepada pimpinan MPR paling lambat 14 hari sebelum sidang digelar.

Kedua kandidat tersebut kemudian melewati tahapan verifikasi kelengkapan administratif oleh tim khusus MPR, termasuk menyerahkan pernyataan kesiapan pencalonan di hadapan forum paripurna. Selanjutnya, seluruh anggota MPR memilih satu di antara dua kandidat melalui pemungutan suara (voting) untuk menentukan peraih suara terbanyak yang akan dilantik melanjutkan sisa masa jabatan 2024–2029.`,
        narrativeDebate: `Mekanisme pengisian jabatan Wakil Presiden melalui forum MPR memantik diskusi menarik di ruang publik terkait legitimasi dan efisiensi ketatanegaraan.

Pihak yang mendukung aturan konstitusi menilai pemilihan melalui MPR jauh lebih cepat, menjaga stabilitas pemerintahan agar tidak terjadi kekosongan kepemimpinan berkepanjangan, serta menghemat anggaran negara ketimbang menggelar pemilu nasional ulang. Sebaliknya, sebagian warga menilai jabatan eksekutif puncak tetap memiliki bobot legitimasi lebih kuat apabila melibatkan suara rakyat secara langsung.`,
        narrativeBullets: `Tahapan resmi pemilihan Wapres baru menurut Pasal 8 ayat (2) UUD 1945:
1. Tanpa Pemilu Ulang: Tidak ada pencoblosan ulang di TPS; mandat beralih ke MPR RI.
2. Hak Usul Presiden: Presiden menyerahkan 2 nama kandidat minimal 14 hari sebelum sidang.
3. Verifikasi & Sidang 60 Hari: Tim MPR memverifikasi berkas, lalu voting suara terbanyak di Sidang Paripurna MPR.`,
        closingCta:
          'Menurutmu mekanisme penentuan Wapres pengganti melalui MPR ini sudah tepat sesuai konstitusi, atau idealnya tetap melibatkan pilihan rakyat lewat Pemilu? Tulis "MPR" atau "PEMILU" beserta alasanmu di kolom komentar!',
        hashtagsTopic: ['#WapresRI', '#MPRRI', '#UUD1945', '#Prabowo'],
        hashtagsNational: ['#BeritaPolitik', '#Konstitusi', '#BeritaNasional'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Mekanisme Wapres Tanpa Pemilu',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Parliament Scale',
        techniqueTags: ['News AiStory', 'Konstitusi MPR'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Tidak Butuh Rakyat & Trio Parlemen',
        shortTitle: 'Dilakukan Tanpa Pemilu',
        start: 2.8,
        end: 9.4,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...bukan lewat pilihan rakyat! Begini mekanisme resmi memilih wakil presiden baru pengganti Gibran di sidang MPR!',
        techniqueTitle: 'Full-Screen Trio Parlemen (Prabowo + Amran & Sugiono) + Loop Anchor',
        techniqueTags: ['Full-Screen Photo', 'Hook Konstitusi'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Pasal 8 Ayat (2) UUD 1945 & Hak Usul 2 Nama',
        shortTitle: 'Pasal 8 Ayat (2) UUD 1945',
        start: 9.4,
        end: 16.4,
        durationLabel: '00:09 – 00:16',
        voLine:
          'Berdasarkan Pasal 8 ayat 2 UUD 1945, jika kursi wakil presiden kosong di tengah jalan, tidak ada pemilu ulang—melainkan Presiden mengusulkan dua nama calon ke MPR.',
        techniqueTitle: 'Full-Screen Konstitusi + Overlay Logo MPR & Pasal 8',
        techniqueTags: ['Logo MPR RI', 'Pasal 8 UUD 1945'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Batas 14 Hari & Verifikasi Persyaratan MPR',
        shortTitle: 'Usul 2 Nama & Verifikasi',
        start: 16.4,
        end: 23.4,
        durationLabel: '00:16 – 00:23',
        voLine:
          'Paling lambat empat belas hari sebelum sidang, berkas kedua kandidat dikirim ke MPR untuk diverifikasi persyaratannya oleh tim khusus.',
        techniqueTitle: 'Papan Alur 3 Tahap Pemilihan Wapres Baru di MPR',
        techniqueTags: ['Vector Board', 'Alur 60 Hari'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Sidang Paripurna 60 Hari & Voting Suara Terbanyak',
        shortTitle: 'Sidang Paripurna MPR RI',
        start: 23.4,
        end: 30.4,
        durationLabel: '00:23 – 00:30',
        voLine:
          'Setelah pernyataan siap di Sidang Paripurna yang wajib digelar maksimal enam puluh hari, anggota MPR langsung menggelar voting suara terbanyak.',
        techniqueTitle: 'Full-Screen Ruang Paripurna MPR + Emblem MPR RI',
        techniqueTags: ['Full-Screen Photo', 'Sidang Paripurna'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Polling Publik MPR vs Pemilu Rakyat & Loop',
        shortTitle: 'MPR vs Pemilu',
        start: 30.4,
        end: 37.2,
        durationLabel: '00:30 – 00:37',
        voLine:
          'Menurutmu mekanisme dipilih MPR ini sudah tepat, atau rakyat harus tetap memilih lewat pemilu? Tulis di bawah—karena penetapan kursi RI-2 kali ini memang...',
        techniqueTitle: 'Kartu Voting MPR vs Pemilu + Visual Loop ke Awal',
        techniqueTags: ['Voting Komentar', 'Visual Loop'],
      },
    ],
    subtitles: [
      {
        start: 2.8,
        end: 6.1,
        text: '...bukan lewat pilihan rakyat! Begini mekanisme resmi',
      },
      {
        start: 6.1,
        end: 9.35,
        text: 'memilih wakil presiden baru pengganti Gibran di sidang MPR!',
      },
      {
        start: 9.45,
        end: 12.9,
        text: 'Sesuai Pasal 8 ayat 2 UUD 1945, tidak ada pemilu ulang—',
      },
      {
        start: 12.9,
        end: 16.35,
        text: 'melainkan Presiden mengusulkan dua nama calon ke MPR.',
      },
      {
        start: 16.45,
        end: 19.9,
        text: 'Paling lambat 14 hari sebelum sidang, berkas dua kandidat',
      },
      {
        start: 19.9,
        end: 23.35,
        text: 'dikirim ke MPR untuk diverifikasi persyaratannya.',
      },
      {
        start: 23.45,
        end: 26.9,
        text: 'Setelah pernyataan siap di Sidang Paripurna maksimal 60 hari,',
      },
      {
        start: 26.9,
        end: 30.35,
        text: 'anggota MPR langsung menggelar voting suara terbanyak.',
      },
      {
        start: 30.45,
        end: 33.8,
        text: 'Lebih tepat dipilih MPR atau tetap lewat pemilu rakyat?',
      },
      {
        start: 33.8,
        end: 37.2,
        text: 'Karena penetapan kursi RI-2 kali ini memang...',
      },
    ],
    soundCues: [
      { id: 'mek-sfx-0', time: 0.12, type: 'boom' },
      { id: 'mek-sfx-1b', time: 6.1, type: 'stamp' },
      { id: 'mek-sfx-2a', time: 9.46, type: 'paper_flip' },
      { id: 'mek-sfx-2b', time: 12.9, type: 'tick' },
      { id: 'mek-sfx-3a', time: 16.46, type: 'paper_flip' },
      { id: 'mek-sfx-3b', time: 19.9, type: 'stamp' },
      { id: 'mek-sfx-4a', time: 23.46, type: 'paper_flip' },
      { id: 'mek-sfx-4b', time: 26.9, type: 'boom' },
      { id: 'mek-sfx-5a', time: 30.46, type: 'stamp' },
    ],
    customVisual: {
      palette: 'slate-news',
      bumperEmblem: 'scale',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'TIDAK BUTUH RAKYAT',
          heroProp: 'breaking_mic',
          statLabel: 'PASAL 8 AYAT (2) UUD 1945 · TANPA PEMILU ULANG',
          photoUrl: '/assets/news/news_wapres_mekanisme_trio.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: 'TANPA PEMILU!',
          heroProp: 'gavel_law',
          overlayProp: 'mekanisme_pasal8_overlay',
          statLabel: 'PRESIDEN USULKAN 2 NAMA · KEWENANGAN MPR RI',
          photoUrl: '/assets/news/news_wapres_mekanisme_konstitusi.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: 'ALUR 3 TAHAP!',
          heroProp: 'mekanisme_alur_board',
          statLabel: 'MINIMAL H-14 · VERIFIKASI BERKAS · MAKSIMAL 60 HARI',
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: 'VOTING 60 HARI!',
          heroProp: 'scale',
          statLabel: 'SIDANG PARIPURNA MPR · SUARA TERBANYAK DILANTIK',
          photoUrl: '/assets/news/news_wapres_mpr_hall.jpg',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'PILIH MANA?',
          heroProp: 'mekanisme_poll_versus',
          statLabel: 'TULIS "MPR" ATAU "PEMILU" DI KOMENTAR!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
  {
    id: 'peta-dukungan-sugiono-amran-wapres',
    category: 'Berita Terkini · Politik & Parlemen',
    name: 'Sugiono vs Amran: Peta Dukungan Kursi Wakil Presiden!',
    summary:
      'Menjelang Sidang Paripurna MPR 11 Desember 2026, Gerindra all out dorong Sugiono bersama sinyal NasDem, Golkar, dan PAN—sementara DPD melirik Amran dan empat partai besar masih menunggu keputusan final.',
    baseDuration: 37.2,
    titleOptions: [
      'Sugiono vs Amran: Peta Dukungan Menuju Kursi Wakil Presiden!',
      'Gerindra All Out ke Sugiono, DPD Melirik Amran: Siapa Menang di MPR?',
      'Aklamasi atau Voting? Hitung-hitungan Kursi Calon Wapres 11 Desember!',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...semakin memanas! Peta dukungan dua kandidat calon wakil presiden, Sugiono dan Andi Amran Sulaiman, jelang sidang MPR!

Di blok pertama, Partai Gerindra tampil all out mengamankan suara untuk Sekjennya, Sugiono, disusul sinyal kuat dari NasDem, Golkar, dan PAN.

Sementara itu, sejumlah tokoh DPD RI mulai melirik Menteri Pertanian Amran Sulaiman karena rekam jejak teknokrat serta representasi Indonesia Timur.

Namun empat partai penentu—PDIP, Demokrat, PKB, dan PKS—masih menggodok keputusan final pimpinan sebelum mengetuk palu pada 11 Desember.

Menurutmu siapa yang paling layak mendampingi Prabowo hingga 2029—Sugiono atau Amran? Tulis di bawah—karena perebutan kursi RI-2 itu kini...`,
    scriptWithTitle: `Peta Dukungan Sugiono vs Amran Menuju Kursi Wakil Presiden!

Semakin memanas! Peta dukungan dua kandidat calon wakil presiden, Sugiono dan Andi Amran Sulaiman, jelang sidang MPR!

Di blok pertama, Partai Gerindra tampil all out mengamankan suara untuk Sekjennya, Sugiono, disusul sinyal kuat dari NasDem, Golkar, dan PAN.

Sementara itu, sejumlah tokoh DPD RI mulai melirik Menteri Pertanian Amran Sulaiman karena rekam jejak teknokrat serta representasi Indonesia Timur.

Namun empat partai penentu—PDIP, Demokrat, PKB, dan PKS—masih menggodok keputusan final pimpinan sebelum mengetuk palu pada 11 Desember.

Menurutmu siapa yang paling layak mendampingi Prabowo hingga 2029—Sugiono atau Amran? Tulis pilihanmu di komentar!`,
    loopBridgeHint:
      'Penutup "...karena perebutan kursi RI-2 itu kini..." menyambung langsung ke pembuka "...semakin memanas! Peta dukungan dua kandidat calon wakil presiden, Sugiono dan Andi Amran Sulaiman, jelang sidang MPR!" sekaligus visual kembali mulus ke awal.',
    publishKit: {
      ytTitleSuffix: '#Shorts #Sugiono #AmranSulaiman #WapresRI',
      ytDescription: `Menjelang Sidang Paripurna MPR RI pada 11 Desember 2026 untuk memilih Wakil Presiden pengganti sisa masa jabatan 2024–2029, konstelasi dukungan terhadap dua kandidat usulan Presiden Prabowo Subianto—Sugiono dan Andi Amran Sulaiman—semakin mengerucut.

Rangkuman peta kekuatan di parlemen:
1. Blok Sugiono: Partai Gerindra menggerakkan dukungan penuh (all out) dan berupaya mendorong aklamasi, dengan sinyal positif dari Fraksi NasDem, Golkar, dan PAN.
2. Blok Andi Amran Sulaiman: Sejumlah anggota dan tokoh DPD RI mengapresiasi rekam jejak Amran sebagai teknokrat ketahanan pangan serta figur perwakilan Indonesia Timur.
3. Partai Penentu (Undecided): PDI-P (menunggu Megawati), Demokrat (menunggu AHY), PKB (menunggu Cak Imin & kiai), serta PKS (Majelis Syuro) masih mengkaji sikap resmi sebelum sidang paripurna.

Menurutmu siapa yang paling tepat mendampingi Presiden Prabowo hingga 2029? Tulis "SUGIONO" atau "AMRAN" di komentar!`,
      ytTags:
        'sugiono, andi amran sulaiman, calon wakil presiden 2026, sidang paripurna mpr, gerindra, golkar, pan, nasdem, dpd ri, prabowo subianto, berita politik, shorts berita',
      ytHashtags:
        '#Shorts #Sugiono #AmranSulaiman #WapresRI #MPRRI #PolitikIndonesia #NewsAiStory',
      fbReelsCaption: `Bursa Wakil Presiden pengganti makin mengerucut jelang Sidang Paripurna MPR 11 Desember 2026! 🏛️⚖️

Gerindra all out mendorong Sugiono bersama sinyal positif NasDem, Golkar & PAN. Di sisi lain, tokoh DPD melirik rekam jejak pangan Andi Amran Sulaiman—sementara PDIP, Demokrat, PKB & PKS masih mengunci sikap!

Siapa jagoanmu mendampingi Presiden Prabowo hingga 2029? Tulis "SUGIONO" atau "AMRAN" di komentar! 👇`,
      fbReelsHashtags:
        '#Sugiono #AmranSulaiman #WapresRI #MPRRI #Prabowo #BeritaPolitik #NewsAiStory',
      coverOverlayText: 'KUAT MANA?',
      pinnedComment:
        'Jelang Sidang Paripurna MPR 11 Desember 2026, dukungan untuk Sugiono (Gerindra, NasDem, Golkar, PAN) bersaing dengan dukungan ke Amran Sulaiman (sejumlah tokoh DPD), sementara 4 partai masih menimbang. Kamu pilih "SUGIONO" atau "AMRAN"? Tulis alasanmu! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Semakin memanas! Peta dukungan dua kandidat calon wakil presiden, Sugiono dan Andi Amran Sulaiman, jelang Sidang Paripurna MPR 11 Desember 2026.',
        narrativeChronology: `Dinamika politik di Senayan menghangat menyusul penyerahan dua nama kandidat calon Wakil Presiden oleh Presiden Prabowo Subianto kepada pimpinan MPR RI, yakni Menko PMK sekaligus Sekjen Gerindra Sugiono dan Menteri Pertanian Andi Amran Sulaiman. Kedua kandidat tengah melewati verifikasi administrasi serta tes kesehatan sebelum diputuskan pada Sidang Paripurna MPR 11 Desember 2026.

Di jajaran fraksi koalisi pemerintah, Partai Gerindra langsung bergerak penuh menggalang dukungan bagi Sugiono dan mendorong opsi musyawarah mufakat (aklamasi). Sejumlah elite NasDem, Golkar, serta PAN turut memberi sinyal kuat merapat ke barisan Sugiono demi percepatan program strategis pemerintah.

Sementara itu, kubu Dewan Perwakilan Daerah (DPD RI) justru memunculkan dukungan terbuka untuk Andi Amran Sulaiman yang dinilai matang di birokrasi, kuat mengawal ketahanan pangan, dan merepresentasikan Indonesia bagian timur. Di sisi lain, PDI-P, Partai Demokrat, PKB, dan PKS masih menunggu arahan resmi pimpinan tertinggi serta rapat internal sebelum menentukan pilihan final.`,
        narrativeDebate: `Konstelasi antara figur ideologis partai penguasa dan teknokrat spesialis lapangan memicu perbincangan luas di masyarakat.

Pendukung Sugiono menilai keselarasan visi dan soliditas parlemen menjadi kunci agar program kabinet berjalan mulus tanpa hambatan politik. Sebaliknya, barisan pendukung Amran Sulaiman menonjolkan pentingnya sosok eksekutor berpengalaman di sektor pangan dan representasi luar Jawa-Sumatra untuk menyeimbangkan kepemimpinan nasional.`,
        narrativeBullets: `Peta kekuatan jelang Paripurna MPR 11 Desember 2026:
1. Blok Sugiono: Gerindra all out mendorong aklamasi, ditopang sinyal positif NasDem, Golkar & PAN.
2. Blok Andi Amran Sulaiman: Mendapat simpati tokoh DPD RI berkat rekam jejak teknokrat & ketahanan pangan.
3. Penentu Aklamasi atau Voting: PDIP (Megawati), Demokrat (AHY), PKB & PKS masih menggodok keputusan final.`,
        closingCta:
          'Jika pemungutan suara digelar hari ini, siapa menurutmu yang paling tepat mendampingi Presiden Prabowo hingga 2029? Tulis "SUGIONO" atau "AMRAN" beserta alasanmu di kolom komentar!',
        hashtagsTopic: ['#Sugiono', '#AmranSulaiman', '#WapresRI', '#MPRRI'],
        hashtagsNational: ['#PolitikIndonesia', '#BeritaTerkini', '#BeritaNasional'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Peta Dukungan Sugiono vs Amran',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Parliament Emblem',
        techniqueTags: ['News AiStory', 'Politik MPR'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Duel Peta Dukungan Sugiono vs Amran',
        shortTitle: 'Sugiono vs Amran',
        start: 2.8,
        end: 9.4,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...semakin memanas! Peta dukungan dua kandidat calon wakil presiden, Sugiono dan Andi Amran Sulaiman, jelang sidang MPR!',
        techniqueTitle: 'Full-Screen Duel Kandidat Parlemen + Loop Anchor',
        techniqueTags: ['Full-Screen Photo', 'Hook Komentar'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Blok Sugiono: Gerindra All Out & Sinyal Koalisi',
        shortTitle: 'Blok Sugiono',
        start: 9.4,
        end: 16.4,
        durationLabel: '00:09 – 00:16',
        voLine:
          'Di blok pertama, Partai Gerindra tampil all out mengamankan suara untuk Sekjennya, Sugiono, disusul sinyal kuat dari NasDem, Golkar, dan PAN.',
        techniqueTitle: 'Full-Screen Ruang Paripurna MPR + Pan Motion',
        techniqueTags: ['Full-Screen Photo', 'Fraksi Parpol'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Blok Amran di DPD & Empat Partai Penentu',
        shortTitle: 'Amran Dilirik DPD RI',
        start: 16.4,
        end: 23.4,
        durationLabel: '00:16 – 00:23',
        voLine:
          'Sementara itu, sejumlah tokoh DPD RI mulai melirik Menteri Pertanian Amran Sulaiman karena rekam jejak teknokrat serta representasi Indonesia Timur.',
        techniqueTitle: 'Papan Peta Koalisi MPR: Sugiono vs Amran vs 4 Partai',
        techniqueTags: ['Vector Board', 'Peta Kursi'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Empat Partai Kunci Menjelang 11 Desember',
        shortTitle: 'Empat Partai Kunci',
        start: 23.4,
        end: 30.4,
        durationLabel: '00:23 – 00:30',
        voLine:
          'Namun empat partai penentu—PDIP, Demokrat, PKB, dan PKS—masih menggodok keputusan final pimpinan sebelum mengetuk palu pada 11 Desember.',
        techniqueTitle: 'Full-Screen Lobi Koridor Senayan + Fokus Koalisi',
        techniqueTags: ['Full-Screen Photo', 'Lobi Fraksi'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Pancingan Komentar Sugiono vs Amran & Loop',
        shortTitle: 'Pilihan Publik',
        start: 30.4,
        end: 37.2,
        durationLabel: '00:30 – 00:37',
        voLine:
          'Menurutmu siapa yang paling layak mendampingi Prabowo hingga 2029—Sugiono atau Amran? Tulis di bawah—karena perebutan kursi RI-2 itu kini...',
        techniqueTitle: 'Kartu Voting Sugiono vs Amran + Visual Loop ke Awal',
        techniqueTags: ['Voting Komentar', 'Visual Loop'],
      },
    ],
    subtitles: [
      {
        start: 2.8,
        end: 6.1,
        text: '...semakin memanas! Peta dukungan dua kandidat calon wakil presiden,',
      },
      {
        start: 6.1,
        end: 9.35,
        text: 'Sugiono dan Andi Amran Sulaiman, jelang sidang MPR!',
      },
      {
        start: 9.45,
        end: 12.9,
        text: 'Partai Gerindra tampil all out mendukung Sekjennya, Sugiono,',
      },
      {
        start: 12.9,
        end: 16.35,
        text: 'disusul sinyal kuat dari Fraksi NasDem, Golkar, dan PAN.',
      },
      {
        start: 16.45,
        end: 19.9,
        text: 'Sementara itu, sejumlah tokoh DPD RI melirik Amran Sulaiman',
      },
      {
        start: 19.9,
        end: 23.35,
        text: 'berkat rekam jejak teknokrat pangan & figur Indonesia Timur.',
      },
      {
        start: 23.45,
        end: 26.9,
        text: 'Namun PDIP, Demokrat, PKB, dan PKS masih menunggu arahan final',
      },
      {
        start: 26.9,
        end: 30.35,
        text: 'sebelum Sidang Paripurna MPR mengetuk palu 11 Desember.',
      },
      {
        start: 30.45,
        end: 33.8,
        text: 'Siapa paling layak mendampingi Prabowo hingga 2029:',
      },
      {
        start: 33.8,
        end: 37.2,
        text: 'Sugiono atau Amran? Karena perebutan kursi RI-2 itu kini...',
      },
    ],
    soundCues: [
      { id: 'wpr-sfx-0', time: 0.12, type: 'boom' },
      { id: 'wpr-sfx-1b', time: 6.1, type: 'stamp' },
      { id: 'wpr-sfx-2a', time: 9.46, type: 'paper_flip' },
      { id: 'wpr-sfx-2b', time: 12.9, type: 'tick' },
      { id: 'wpr-sfx-3a', time: 16.46, type: 'paper_flip' },
      { id: 'wpr-sfx-3b', time: 19.9, type: 'stamp' },
      { id: 'wpr-sfx-4a', time: 23.46, type: 'paper_flip' },
      { id: 'wpr-sfx-4b', time: 26.9, type: 'boom' },
      { id: 'wpr-sfx-5a', time: 30.46, type: 'stamp' },
    ],
    customVisual: {
      palette: 'slate-news',
      bumperEmblem: 'scale',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'KUAT MANA?',
          heroProp: 'breaking_mic',
          statLabel: 'SUGIONO VS AMRAN · PARIPURNA MPR 11 DES 2026',
          photoUrl: '/assets/news/news_wapres_duel_serious.jpg',
          photoCaption: 'Sugiono vs Andi Amran Sulaiman: Peta Dukungan Menuju Kursi Wapres',
          photoCredit: 'Ilustrasi Konstelasi Parlemen',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: 'KUBU SUGIONO!',
          heroProp: 'gavel_law',
          overlayProp: 'wapres_blok_sugiono_logos',
          statLabel: 'GERINDRA ALL OUT · NASDEM, GOLKAR & PAN MERAPAT',
          photoUrl: '/assets/news/news_wapres_mpr_hall.jpg',
          photoCaption: 'Konsolidasi Fraksi DPR/MPR Menuju Sidang Paripurna',
          photoCredit: 'Ilustrasi Ruang Sidang Paripurna',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: 'PETA PARLEMEN!',
          heroProp: 'wapres_peta_dukungan_board',
          statLabel: 'DPD DUKUNG AMRAN · 4 PARTAI MASIH MENIMBANG',
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: 'LOBI FRAKSI!',
          heroProp: 'scale',
          overlayProp: 'wapres_empat_partai_logos',
          statLabel: 'AKLAMASI ATAU VOTING · PENENTUAN 11 DESEMBER',
          photoUrl: '/assets/news/news_wapres_lobby.jpg',
          photoCaption: 'Lobi Fraksi Penentu PDIP, Demokrat, PKB dan PKS',
          photoCredit: 'Ilustrasi Konsultasi Lintas Fraksi',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'PILIH SIAPA?',
          heroProp: 'wapres_poll_versus',
          statLabel: 'TULIS "SUGIONO" ATAU "AMRAN" DI KOMENTAR!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
  {
    id: 'andi-azwan-desak-buka-sadapan-listyo',
    category: 'Berita Terkini · Hukum & Transparansi',
    name: 'Andi Azwan Desak Polisi Buka Hasil Sadapan Listyo ke Publik!',
    summary:
      'Ketum Militan Gibran 08 Nusantara Andi Azwan mendesak Bareskrim membuka hasil penyadapan Listyo Sigit terhadap Prabowo secara terang-benderang ke publik dan membantah isu liar "Kurir Boyolali".',
    baseDuration: 37.2,
    titleOptions: [
      'Andi Azwan Desak Polisi Buka Hasil Sadapan Listyo Terhadap Prabowo ke Publik!',
      'Buka Biar Terang! Desakan Keras Andi Azwan Soal Kasus Sadapan Listyo Sigit',
      'Bantah Isu Kurir Boyolali, Andi Azwan Minta Bareskrim Buka Bukti Sadapan!',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...desakan keras Andi Azwan agar polisi membuka hasil sadapan Listyo terhadap Prabowo secara terang-benderang ke publik!

Ketua Umum Militan Gibran 08 Nusantara itu meminta Bareskrim membuktikan perkara penyadapan ilegal ini secara objektif dan transparan.

Ia juga menepis tegas isu liar "Kurir Boyolali" yang mencoba menyeret nama Presiden ke-7 Jokowi, karena keterangan resmi menyebut end-user mengarah ke kepentingan internal.

Menurutnya, keterbukaan fakta hukum adalah satu-satunya jalan menghentikan fitnah, konspirasi, dan kegaduhan politik di media sosial.

Menurutmu hasil sadapan dalam kasus ini sebaiknya dibuka ke publik atau tetap dirahasiakan demi penyidikan? Tulis "BUKA" atau "RAHASIA" di bawah—karena desakan transparansi itulah yang memicu...`,
    scriptWithTitle: `Andi Azwan Desak Polisi Buka Hasil Sadapan Listyo Terhadap Prabowo ke Publik!

Desakan keras Andi Azwan agar polisi membuka hasil sadapan Listyo terhadap Prabowo secara terang-benderang ke publik!

Ketua Umum Militan Gibran 08 Nusantara itu meminta Bareskrim membuktikan perkara penyadapan ilegal ini secara objektif dan transparan.

Ia juga menepis tegas isu liar "Kurir Boyolali" yang mencoba menyeret nama Presiden ke-7 Jokowi, karena keterangan resmi menyebut end-user mengarah ke kepentingan internal.

Menurutnya, keterbukaan fakta hukum adalah satu-satunya jalan menghentikan fitnah, konspirasi, dan kegaduhan politik di media sosial.

Menurutmu hasil sadapan dalam kasus ini sebaiknya dibuka ke publik atau tetap dirahasiakan demi penyidikan? Tulis "BUKA" atau "RAHASIA" di bawah!`,
    loopBridgeHint:
      'Penutup "...karena desakan transparansi itulah yang memicu..." menyambung langsung ke pembuka "...desakan keras Andi Azwan agar polisi membuka hasil sadapan Listyo terhadap Prabowo ke publik!" sekaligus visual kembali mulus ke awal.',
    publishKit: {
      ytTitleSuffix: '#Shorts #AndiAzwan #ListyoSigit #Prabowo',
      ytDescription: `Ketua Umum Militan Gibran 08 Nusantara Andi Azwan angkat suara menanggapi polemik kasus dugaan penyadapan ilegal (illegal tapping) yang menyeret mantan Kapolri Listyo Sigit Prabowo terhadap Presiden Prabowo Subianto.

Poin-poin utama pernyataan Andi Azwan di Solo:
1. Buka Hasil Sadapan ke Publik: Mendesak Bareskrim Polri membuktikan perkara secara hukum dan membeberkan fakta penyelidikan secara transparan kepada masyarakat.
2. Bantah Spekulasi "Kurir Boyolali": Menepis keras asumsi liar yang mengaitkan polemik sadapan dengan Jokowi, karena berdasarkan keterangan penyidik, pengguna akhir (end-user) merujuk ke kepentingan internal terkait.
3. Redam Fitnah & Kegaduhan: Keterbukaan bukti hukum dinilai penting agar ruang publik tidak terus disetir teori konspirasi dan framing politik.

Menurutmu hasil penyelidikan kasus sadapan ini sebaiknya dibuka ke publik atau cukup dibuka di persidangan? Tulis "BUKA" atau "RAHASIA" di komentar!`,
      ytTags:
        'andi azwan, hasil sadapan listyo sigit, prabowo subianto, bareskrim polri, kurir boyolali, jokowi, illegal tapping, transparansi hukum, berita terkini, shorts berita',
      ytHashtags:
        '#Shorts #AndiAzwan #ListyoSigit #Prabowo #HukumIndonesia #BeritaTerkini #NewsAiStory',
      fbReelsCaption: `Polemik kasus dugaan penyadapan ilegal Listyo Sigit terhadap Prabowo kembali memanas! 🎙️⚖️

Ketua Umum Militan Gibran 08 Nusantara Andi Azwan mendesak Bareskrim Polri membuka hasil sadapan secara terang-benderang ke publik dan membantah keras isu liar "Kurir Boyolali" yang mengaitkan nama Jokowi.

Setuju hasil sadapan dibuka ke publik biar terang atau tetap tertutup demi proses penyidikan? Tulis "BUKA" atau "RAHASIA" di bawah! 👇`,
      fbReelsHashtags:
        '#AndiAzwan #ListyoSigit #Prabowo #TransparansiHukum #BeritaHukum #BeritaTerkini #NewsAiStory',
      coverOverlayText: 'BUKA HASIL SADAPAN?',
      pinnedComment:
        'Andi Azwan mendesak polisi buka hasil sadapan Listyo terhadap Prabowo ke publik & menepis isu "Kurir Boyolali". Kamu setuju hasil penyadapan ini "BUKA" ke publik atau "RAHASIA" demi penyidikan? Tulis alasanmu! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Andi Azwan mendesak Bareskrim membuka hasil penyadapan Listyo Sigit terhadap Prabowo ke publik dan menepis keras isu liar "Kurir Boyolali".',
        narrativeChronology: `Polemik dugaan penyadapan ilegal (illegal tapping) terhadap Presiden Prabowo Subianto yang menyeret mantan Kapolri Jenderal Listyo Sigit Prabowo terus memicu perbincangan luas. Dalam keterangannya di Solo, Ketua Umum Militan Gibran 08 Nusantara Andi Azwan mendesak penyidik Bareskrim Polri membuktikan perkara ini secara transparan dan membuka hasil penyadapan tersebut kepada publik.

Andi Azwan secara tegas menepis spekulasi liar "Kurir Boyolali" di media sosial yang mencoba mengaitkan alur dokumen sadapan ke lingkaran Presiden ke-7 RI Joko Widodo.

Ia menekankan bahwa berdasarkan keterangan resmi penyidik, pihak pengguna akhir (end-user) informasi penyadapan tersebut mengarah pada kepentingan internal terkait saat itu, sehingga pembuktian terbuka sangat dibutuhkan agar fakta hukum duduk pada porsinya.`,
        narrativeDebate: `Desakan membuka fakta penyadapan secara terbuka ini langsung membelah opini publik di linimasa.

Sebagian warga menilai transparansi total adalah cara paling efektif mengakhiri kabar burung, fitnah, dan spekulasi politik yang kian liar. Namun sebagian lainnya mengingatkan bahwa bukti teknis intelijen dan penyidikan pidana tetap memiliki batasan prosedural sebelum seluruhnya diuji di pengadilan terbuka.`,
        narrativeBullets: `Tiga tuntutan utama Andi Azwan dalam kasus sadapan ini:
1. Transparansi publik: Bareskrim diminta membuka fakta hukum hasil penyadapan agar perkara terang-benderang.
2. Tepis isu "Kurir Boyolali": Tegaskan narasi liar tersebut tidak pernah menjadi keterangan resmi penyidik.
3. Hentikan spekulasi politik: Jangan biarkan ruang publik disetir asumsi tanpa dasar alat bukti sah.`,
        closingCta:
          'Menurutmu dalam perkara sensitif seperti ini, apakah hasil sadapan lebih baik dibuka ke publik sekarang atau dijaga tertutup hingga dibuka di persidangan? Tulis "BUKA" atau "RAHASIA" beserta alasanmu di komentar!',
        hashtagsTopic: ['#AndiAzwan', '#ListyoSigit', '#PrabowoSubianto', '#TransparansiHukum'],
        hashtagsNational: ['#HukumIndonesia', '#BeritaTerkini', '#BeritaNasional'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Desakan Buka Hasil Sadapan',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Gavel Emblem',
        techniqueTags: ['News AiStory', 'Transparansi'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Desakan Andi Azwan Buka Hasil Sadapan',
        shortTitle: 'Buka Hasil Sadapan',
        start: 2.8,
        end: 9.4,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...desakan keras Andi Azwan agar polisi membuka hasil sadapan Listyo terhadap Prabowo secara terang-benderang ke publik!',
        techniqueTitle: 'Full-Screen Pernyataan Media di Solo + Loop Anchor',
        techniqueTags: ['Full-Screen Photo', 'Hook Komentar'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Pembuktian Objektif Bareskrim Soal Illegal Tapping',
        shortTitle: 'Uji Bukti Bareskrim',
        start: 9.4,
        end: 16.4,
        durationLabel: '00:09 – 00:16',
        voLine:
          'Ketua Umum Militan Gibran 08 Nusantara itu meminta Bareskrim membuktikan perkara penyadapan ilegal ini secara objektif dan transparan.',
        techniqueTitle: 'Full-Screen Berkas Bukti & Gelombang Audio + Pan Motion',
        techniqueTags: ['Full-Screen Photo', 'Alat Bukti'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Bantah Isu Kurir Boyolali & Soroti End-User',
        shortTitle: 'Bantah Isu Liar',
        start: 16.4,
        end: 23.4,
        durationLabel: '00:16 – 00:23',
        voLine:
          'Ia juga menepis tegas isu liar "Kurir Boyolali" yang mencoba menyeret nama Presiden ke-7 Jokowi, karena keterangan resmi menyebut end-user mengarah ke kepentingan internal.',
        techniqueTitle: 'Kartu Klarifikasi Andi Azwan & Penjelasan End-User',
        techniqueTags: ['Vector Board', 'Klarifikasi'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Transparansi Hukum Hentikan Fitnah & Konspirasi',
        shortTitle: 'Hentikan Kegaduhan',
        start: 23.4,
        end: 30.4,
        durationLabel: '00:23 – 00:30',
        voLine:
          'Menurutnya, keterbukaan fakta hukum adalah satu-satunya jalan menghentikan fitnah, konspirasi, dan kegaduhan politik di media sosial.',
        techniqueTitle: 'Full-Screen Podium Transparansi Publik + Spotlight',
        techniqueTags: ['Full-Screen Photo', 'Akuntabilitas'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Pancingan Komentar Buka vs Rahasia & Visual Loop',
        shortTitle: 'Sikap Publik',
        start: 30.4,
        end: 37.2,
        durationLabel: '00:30 – 00:37',
        voLine:
          'Menurutmu hasil sadapan dalam kasus ini sebaiknya dibuka ke publik atau tetap dirahasiakan demi penyidikan? Tulis "BUKA" atau "RAHASIA" di bawah—karena desakan transparansi itulah yang memicu...',
        techniqueTitle: 'Kartu Voting Buka vs Rahasia + Visual Loop ke Awal',
        techniqueTags: ['Voting Komentar', 'Visual Loop'],
      },
    ],
    subtitles: [
      {
        start: 2.85,
        end: 6.1,
        text: '...desakan keras Andi Azwan agar polisi membuka hasil sadapan',
      },
      {
        start: 6.1,
        end: 9.35,
        text: 'Listyo terhadap Prabowo secara terang-benderang ke publik!',
      },
      {
        start: 9.45,
        end: 12.9,
        text: 'Ketum Militan Gibran 08 Nusantara itu meminta Bareskrim',
      },
      {
        start: 12.9,
        end: 16.35,
        text: 'membuktikan perkara penyadapan ilegal secara objektif & transparan.',
      },
      {
        start: 16.45,
        end: 19.9,
        text: 'Ia menepis tegas isu liar "Kurir Boyolali" yang menyeret nama Jokowi,',
      },
      {
        start: 19.9,
        end: 23.35,
        text: 'karena keterangan resmi menyebut end-user ke kepentingan internal.',
      },
      {
        start: 23.45,
        end: 26.9,
        text: 'Keterbukaan fakta hukum dinilai satu-satunya jalan menghentikan',
      },
      {
        start: 26.9,
        end: 30.35,
        text: 'fitnah, teori konspirasi, dan kegaduhan politik di media sosial.',
      },
      {
        start: 30.45,
        end: 33.8,
        text: 'Hasil sadapan sebaiknya dibuka ke publik atau tetap dirahasiakan?',
      },
      {
        start: 33.8,
        end: 37.15,
        text: 'Tulis "BUKA" atau "RAHASIA"—karena desakan transparansi itulah yang memicu...',
      },
    ],
    soundCues: [
      { id: 'azw-sfx-0', time: 0.12, type: 'boom' },
      { id: 'azw-sfx-1a', time: 2.86, type: 'boom' },
      { id: 'azw-sfx-1b', time: 6.1, type: 'stamp' },
      { id: 'azw-sfx-2a', time: 9.46, type: 'paper_flip' },
      { id: 'azw-sfx-2b', time: 12.9, type: 'tick' },
      { id: 'azw-sfx-3a', time: 16.46, type: 'paper_flip' },
      { id: 'azw-sfx-3b', time: 19.9, type: 'stamp' },
      { id: 'azw-sfx-4a', time: 23.46, type: 'paper_flip' },
      { id: 'azw-sfx-4b', time: 26.9, type: 'boom' },
      { id: 'azw-sfx-5a', time: 30.46, type: 'stamp' },
      { id: 'azw-sfx-5b', time: 35.8, type: 'whoosh' },
    ],
    customVisual: {
      palette: 'crimson-news',
      bumperEmblem: 'gavel',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'BUKA SADAPAN!',
          heroProp: 'breaking_mic',
          statLabel: 'ANDI AZWAN · DESAKAN TERBUKA KE PUBLIK',
          photoUrl: '/assets/news/news_andi_press_statement.jpg',
          photoCaption: 'Andi Azwan Desak Polisi Buka Hasil Sadapan Listyo Terhadap Prabowo',
          photoCredit: 'Ilustrasi Pernyataan Pers',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: 'SIAPA END-USER?',
          heroProp: 'gavel_law',
          statLabel: 'BARESKRIM · KASUS ILLEGAL TAPPING',
          photoUrl: '/assets/news/news_andi_sadapan_dossier.jpg',
          photoCaption: 'Pembuktian Objektif Berkas & Rekaman Penyadapan Ilegal',
          photoCredit: 'Ilustrasi Berkas Bukti Digital',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: 'STOP FITNAH!',
          heroProp: 'andi_transparansi_board',
          statLabel: 'BANTAH ISU "KURIR BOYOLALI" & KAITAN JOKOWI',
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: 'HARUS TERBUKA!',
          heroProp: 'scale',
          statLabel: 'FAKTA HUKUM · AKHIRI KEGADUHAN MEDSOS',
          photoUrl: '/assets/news/news_andi_public_spotlight.jpg',
          photoCaption: 'Transparansi Penyidikan Untuk Meredam Spekulasi Publik',
          photoCredit: 'Ilustrasi Forum Transparansi Hukum',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'BUKA / RAHASIA?',
          heroProp: 'andi_poll_versus',
          statLabel: 'TULIS PENDAPATMU DI KOMENTAR!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
  {
    id: 'david-pajung-listyo-sigit-rel-hukum',
    category: 'Berita Terkini · Hukum & Opini Publik',
    name: 'David Pajung: Kasus Makar Listyo Sigit cs Harus di Rel Hukum!',
    summary:
      'Ketum All Cipayung Nusantara David Pajung meminta dugaan penyadapan & makar Listyo Sigit cs ditempatkan pada pidana objektif—bukan ditarik ke ranah politik atau spekulasi liar medsos.',
    baseDuration: 37.2,
    titleOptions: [
      'David Pajung Minta Kasus Dugaan Makar Listyo Sigit cs Tetap di Rel Hukum!',
      'Jangan Tarik ke Politik! Pesan Tegas David Pajung soal Kasus Listyo Sigit',
      'Pidana Biasa atau Makar? Ini Peringatan David Pajung Soal Spekulasi Liar!',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...peringatan keras David Pajung agar kasus dugaan makar Listyo Sigit cs tetap berada di rel hukum—jangan ditarik ke ranah politik!

Ketua Umum All Cipayung Nusantara itu meminta dugaan penyadapan ini ditempatkan sebagai perkara pidana lebih dulu, bukan langsung dicap makar.

Menurutnya, tanpa pembuktian tuntas, pelabelan prematur justru mengaburkan proses penyidikan dan menggeser hukum menjadi panglima politik.

Ia juga mengingatkan publik menyetop spekulasi liar di media sosial seperti isu kurir Boyolali yang memicu kegaduhan dan pembelahan.

Menurutmu kasus Listyo Sigit cs ini murni penegakan hukum atau mulai sarat tarikan politik? Tulis "HUKUM" atau "POLITIK" di bawah—karena desakan menjaga koridor itulah yang memicu...`,
    scriptWithTitle: `David Pajung Minta Kasus Dugaan Makar Listyo Sigit cs Tetap di Rel Hukum!

Peringatan keras David Pajung agar kasus dugaan makar Listyo Sigit cs tetap berada di rel hukum—jangan ditarik ke ranah politik!

Ketua Umum All Cipayung Nusantara itu meminta dugaan penyadapan ini ditempatkan sebagai perkara pidana lebih dulu, bukan langsung dicap makar.

Menurutnya, tanpa pembuktian tuntas, pelabelan prematur justru mengaburkan proses penyidikan dan menggeser hukum menjadi panglima politik.

Ia juga mengingatkan publik menyetop spekulasi liar di media sosial seperti isu kurir Boyolali yang memicu kegaduhan dan pembelahan.

Menurutmu kasus Listyo Sigit cs ini murni penegakan hukum atau mulai sarat tarikan politik? Tulis "HUKUM" atau "POLITIK" di bawah!`,
    loopBridgeHint:
      'Penutup "...karena desakan menjaga koridor itulah yang memicu..." menyambung langsung ke pembuka "...peringatan keras David Pajung agar kasus dugaan makar Listyo Sigit cs tetap berada di rel hukum!" sekaligus visual kembali mulus ke awal.',
    publishKit: {
      ytTitleSuffix: '#Shorts #ListyoSigit #DavidPajung #HukumIndonesia',
      ytDescription: `Ketua Umum All Cipayung Nusantara David Pajung menyoroti penanganan kasus dugaan penyadapan dan pemufakatan makar yang menyeret mantan Kapolri Listyo Sigit Prabowo beserta sejumlah pihak.

Poin-poin tegas pandangan David Pajung:
1. Tetap di Rel Hukum, Jangan ke Ranah Politik: Penanganan perkara Listyo Sigit cs wajib berjalan objektif sesuai koridor negara hukum (rechtsstaat), tidak ditarik menjadi komoditas politik.
2. Posisikan sebagai Pidana Terlebih Dahulu: Kasus penyadapan dinilai perlu diuji terlebih dahulu lewat alat bukti tindak pidana secara terang-benderang sebelum langsung menyimpulkan label makar secara prematur.
3. Stop Spekulasi Liar Medsos: Publik diimbau tidak terpancing isu liar seperti kabar "kurir Boyolali" atau asumsi pemanggilan tokoh tertentu yang memicu kegaduhan dan pembelahan di masyarakat.

Menurutmu kasus Listyo Sigit cs ini murni proses penegakan hukum atau sudah sarat tarikan politik? Tulis "HUKUM" atau "POLITIK" di komentar!`,
      ytTags:
        'david pajung listyo sigit, dugaan makar listyo sigit, kasus penyadapan presiden, all cipayung nusantara, kurir boyolali, rel hukum bukan politik, berita hukum terkini, shorts berita',
      ytHashtags:
        '#Shorts #ListyoSigit #DavidPajung #KasusMakar #HukumIndonesia #BeritaTerkini #NewsAiStory',
      fbReelsCaption: `Kasus dugaan penyadapan hingga isu makar yang menyeret Listyo Sigit cs makin memanas di ruang publik! ⚖️🎙️

Ketua Umum All Cipayung Nusantara David Pajung mengeluarkan peringatan tegas: kawal perkara ini tetap di rel hukum berdasarkan bukti sah—jangan ditarik ke ranah politik dan hentikan spekulasi liar seperti isu "kurir Boyolali" yang bikin gaduh!

Menurutmu kasus ini murni penegakan hukum atau mulai sarat tarikan politik? Tulis "HUKUM" atau "POLITIK" di komentar! 👇`,
      fbReelsHashtags:
        '#ListyoSigit #DavidPajung #HukumIndonesia #BeritaHukum #BeritaTerkini #Rechtsstaat #NewsAiStory',
      coverOverlayText: 'REL HUKUM ATAU POLITIK?',
      pinnedComment:
        'David Pajung minta kasus dugaan makar Listyo Sigit cs diuji lewat bukti pidana biasa dulu & tidak ditarik ke ranah politik. Menurutmu kasus ini murni "HUKUM" atau sarat "POLITIK"? Tulis alasanmu di bawah! 👇',
      fbFeedPost: {
        hookAboveFold:
          'David Pajung mendesak kasus dugaan penyadapan dan makar Listyo Sigit cs tetap di rel hukum—jangan ditarik ke ranah politik atau spekulasi liar medsos.',
        narrativeChronology: `Polemik penyidikan dugaan penyadapan yang mengarah pada sangkaan makar terhadap mantan Kapolri Listyo Sigit Prabowo cs memicu beragam spekulasi di tengah masyarakat. Menanggapi situasi tersebut, Ketua Umum All Cipayung Nusantara David Pajung menyampaikan imbauan tegas agar proses hukum tetap berjalan objektif di jalurnya.

Menurut David Pajung, perkara ini semestinya ditempatkan dalam kerangka tindak pidana terlebih dahulu secara terang-benderang berdasarkan alat bukti yang sah, ketimbang tergesa-gesa langsung melabelinya sebagai makar sebelum pembuktian penyidikan tuntas.

Ia juga mengingatkan publik agar tidak terjebak asumsi liar di media sosial—seperti ramainya isu "kurir Boyolali" maupun spekulasi pemanggilan sejumlah tokoh—karena kegaduhan informasi berisiko menggeser prinsip negara hukum menjadi tarik-menarik kepentingan politik.`,
        narrativeDebate: `Seruan David Pajung ini memunculkan dua sudut pandang di kalangan warganet yang mengikuti perkembangan kasus tersebut.

Di satu sisi, banyak pihak sepakat bahwa penegakan hukum tidak boleh kalah oleh opini media sosial maupun tekanan politik agar hasilnya adil dan berkekuatan hukum tetap. Di sisi lain, sebagian publik menilai sorotan politik tak terhindarkan mengingat posisi strategis para pihak serta isu penyadapan yang menyangkut kepala negara.`,
        narrativeBullets: `Tiga pesan utama David Pajung soal kasus Listyo Sigit cs:
1. Tetap di rel hukum: Serahkan penyidikan kepada aparat penegak hukum secara objektif tanpa intervensi politik.
2. Uji pidana dulu: Hindari pelabelan prematur sebelum pembuktian alat bukti di penyidikan rampung.
3. Redam kegaduhan medsos: Hentikan spekulasi liar seperti isu "kurir Boyolali" yang memicu pembelahan publik.`,
        closingCta:
          'Menurutmu perkembangan kasus Listyo Sigit cs saat ini masih murni berada di rel penegakan hukum atau sudah terasa sarat tarikan politik? Tulis "HUKUM" atau "POLITIK" beserta pandanganmu di komentar!',
        hashtagsTopic: ['#DavidPajung', '#ListyoSigit', '#RelHukum', '#AllCipayungNusantara'],
        hashtagsNational: ['#HukumIndonesia', '#BeritaTerkini', '#BeritaHukum'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Kasus Listyo cs di Rel Hukum',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Gavel Emblem',
        techniqueTags: ['News AiStory', 'Hukum'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Desakan David Pajung Tetap di Rel Hukum',
        shortTitle: 'Tetap di Rel Hukum',
        start: 2.8,
        end: 9.4,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...peringatan keras David Pajung agar kasus dugaan makar Listyo Sigit cs tetap berada di rel hukum—jangan ditarik ke ranah politik!',
        techniqueTitle: 'Full-Screen Forum Dialog Hukum + Loop Anchor',
        techniqueTags: ['Full-Screen Photo', 'Hook Komentar'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Pidana Dulu Sebelum Label Prematur Makar',
        shortTitle: 'Uji Pidana Dulu',
        start: 9.4,
        end: 16.4,
        durationLabel: '00:09 – 00:16',
        voLine:
          'Ketua Umum All Cipayung Nusantara itu meminta dugaan penyadapan ini ditempatkan sebagai perkara pidana lebih dulu, bukan langsung dicap makar.',
        techniqueTitle: 'Full-Screen Meja Berkas & Timbangan Hukum + Pan Motion',
        techniqueTags: ['Full-Screen Photo', 'Alat Bukti'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Kritik Hukum vs Panglima Politik',
        shortTitle: 'Hukum vs Politik',
        start: 16.4,
        end: 23.4,
        durationLabel: '00:16 – 00:23',
        voLine:
          'Menurutnya, tanpa pembuktian tuntas, pelabelan prematur justru mengaburkan proses penyidikan dan menggeser hukum menjadi panglima politik.',
        techniqueTitle: 'Kartu Sikap David Pajung & Prinsip Negara Hukum',
        techniqueTags: ['Vector Board', 'Rechtsstaat'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Stop Spekulasi Liar Medsos & Isu Kurir Boyolali',
        shortTitle: 'Stop Noise Medsos',
        start: 23.4,
        end: 30.4,
        durationLabel: '00:23 – 00:30',
        voLine:
          'Ia juga mengingatkan publik menyetop spekulasi liar di media sosial seperti isu kurir Boyolali yang memicu kegaduhan dan pembelahan.',
        techniqueTitle: 'Full-Screen Ilustrasi Medsos vs Hukum + Peringatan Noise',
        techniqueTags: ['Full-Screen Photo', 'Stop Spekulasi'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Pancingan Komentar Hukum vs Politik & Loop',
        shortTitle: 'Sikap Publik',
        start: 30.4,
        end: 37.2,
        durationLabel: '00:30 – 00:37',
        voLine:
          'Menurutmu kasus Listyo Sigit cs ini murni penegakan hukum atau mulai sarat tarikan politik? Tulis "HUKUM" atau "POLITIK" di bawah—karena desakan menjaga koridor itulah yang memicu...',
        techniqueTitle: 'Kartu Voting Hukum vs Politik + Visual Loop ke Awal',
        techniqueTags: ['Voting Komentar', 'Visual Loop'],
      },
    ],
    subtitles: [
      {
        start: 2.85,
        end: 6.1,
        text: '...peringatan keras David Pajung agar kasus dugaan makar',
      },
      {
        start: 6.1,
        end: 9.35,
        text: 'Listyo Sigit cs tetap di rel hukum—jangan ke ranah politik!',
      },
      {
        start: 9.45,
        end: 12.9,
        text: 'Ketum All Cipayung Nusantara itu meminta dugaan penyadapan',
      },
      {
        start: 12.9,
        end: 16.35,
        text: 'ditempatkan sebagai perkara pidana dulu, bukan langsung dicap makar.',
      },
      {
        start: 16.45,
        end: 19.9,
        text: 'Tanpa pembuktian tuntas, pelabelan prematur bisa mengaburkan',
      },
      {
        start: 19.9,
        end: 23.35,
        text: 'penyidikan dan menggeser hukum menjadi panglima politik.',
      },
      {
        start: 23.45,
        end: 26.9,
        text: 'Publik diminta menyetop spekulasi liar di media sosial,',
      },
      {
        start: 26.9,
        end: 30.35,
        text: 'seperti isu kurir Boyolali yang memicu kegaduhan & pembelahan.',
      },
      {
        start: 30.45,
        end: 33.8,
        text: 'Kasus ini murni penegakan hukum atau sarat tarikan politik?',
      },
      {
        start: 33.8,
        end: 37.15,
        text: 'Tulis "HUKUM" atau "POLITIK"—karena desakan menjaga koridor itulah yang memicu...',
      },
    ],
    soundCues: [
      { id: 'dpj-sfx-0', time: 0.12, type: 'boom' },
      { id: 'dpj-sfx-1a', time: 2.86, type: 'boom' },
      { id: 'dpj-sfx-1b', time: 6.1, type: 'stamp' },
      { id: 'dpj-sfx-2a', time: 9.46, type: 'paper_flip' },
      { id: 'dpj-sfx-2b', time: 12.9, type: 'tick' },
      { id: 'dpj-sfx-3a', time: 16.46, type: 'paper_flip' },
      { id: 'dpj-sfx-3b', time: 19.9, type: 'stamp' },
      { id: 'dpj-sfx-4a', time: 23.46, type: 'paper_flip' },
      { id: 'dpj-sfx-4b', time: 26.9, type: 'boom' },
      { id: 'dpj-sfx-5a', time: 30.46, type: 'stamp' },
      { id: 'dpj-sfx-5b', time: 35.8, type: 'whoosh' },
    ],
    customVisual: {
      palette: 'slate-news',
      bumperEmblem: 'scale',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'KASUS MAKAR',
          heroProp: 'gavel_law',
          statLabel: 'ALL CIPAYUNG NUSANTARA · KASUS LISTYO CS',
          photoUrl: '/assets/news/news_david_listyo_jokowi_faceoff.jpg',
          photoCaption: 'David Pajung Minta Kasus Listyo Sigit cs Tetap di Rel Hukum',
          photoCredit: 'Ilustrasi Polemik Hukum',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: 'PIDANA DULU!',
          heroProp: 'scale',
          statLabel: 'UJI ALAT BUKTI · HINDARI LABEL PREMATUR',
          photoUrl: '/assets/news/news_david_dossier_scale.jpg',
          photoCaption: 'Perkara Penyadapan Diminta Diuji Bukti Pidana Terlebih Dahulu',
          photoCredit: 'Ilustrasi Berkas & Keadilan',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: 'BUKAN POLITIK!',
          heroProp: 'david_rel_hukum_board',
          statLabel: 'NEGARA HUKUM · PRINSIP RECHTSSTAAT',
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: 'STOP NOISE!',
          heroProp: 'warning',
          overlayProp: 'david_noise_warning',
          statLabel: 'HINDARI SPEKULASI · KAWAL OBJEKTIVITAS',
          photoUrl: '/assets/news/news_david_social_noise.jpg',
          photoCaption: 'Waspadai Spekulasi Liar Medsos yang Picu Kegaduhan Publik',
          photoCredit: 'Ilustrasi Arus Informasi Digital',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'HUKUM / POLITIK?',
          heroProp: 'david_poll_versus',
          statLabel: 'TULIS PENDAPATMU DI KOMENTAR!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
  {
    id: 'massa-kepung-rumah-pelaku-siswi-malang-inews',
    category: 'Berita Terkini · Kriminal & Peristiwa',
    name: 'Massa Kepung Rumah Pelaku & Bakar Mobil Polisi di Malang!',
    summary:
      'Buntut pengeroyokan maut siswi SMA berinisial SNIP (17) di Malang, ratusan massa mengepung rumah keluarga terduga pelaku di Pakis hingga dua mobil patroli polisi dibakar.',
    baseDuration: 37.2,
    titleOptions: [
      'Massa Kepung Rumah Pelaku & Bakar Mobil Polisi, Buntut Pengeroyokan Maut Siswi SMA Malang!',
      'Digeruduk Ratusan Massa, Rumah Keluarga Terduga Pelaku Pengeroyokan Siswi Malang Ricuh!',
      'Buntut Siswi SMA Tewas Dikeroyok, Dua Mobil Patroli Polisi Dibakar Massa di Pakis Malang!',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...kepungan ratusan massa di Malang hingga membakar mobil polisi buntut pengeroyokan maut siswi SMA!

Tragedi bermula saat korban berinisial SNIP tewas dikeroyok rekan sebayanya, hingga empat remaja ditetapkan sebagai tersangka.

Terprovokasi kabar di media sosial, massa menggeruduk Perumahan Emerald Garden Pakis pada Jumat malam dan merusak fasilitas.

Situasi makin tak terkendali hingga dua mobil patroli dibakar, Kapolsek terluka, dan puluhan pemuda langsung diamankan polisi.

Menurutmu aksi warga ini bentuk kecewa yang bisa dimaklumi atau tetap salah karena anarkis? Tulis "MAKLUM" atau "SALAH" di bawah—karena duka dan emosi publik itulah yang memicu...`,
    scriptWithTitle: `Massa Kepung Rumah Pelaku & Bakar Mobil Polisi, Buntut Pengeroyokan Maut Siswi SMA Malang!

Kepungan ratusan massa di Malang hingga membakar mobil polisi buntut pengeroyokan maut siswi SMA!

Tragedi bermula saat korban berinisial SNIP tewas dikeroyok rekan sebayanya, hingga empat remaja ditetapkan sebagai tersangka.

Terprovokasi kabar di media sosial, massa menggeruduk Perumahan Emerald Garden Pakis pada Jumat malam dan merusak fasilitas.

Situasi makin tak terkendali hingga dua mobil patroli dibakar, Kapolsek terluka, dan puluhan pemuda langsung diamankan polisi.

Menurutmu aksi warga ini bentuk kecewa yang bisa dimaklumi atau tetap salah karena anarkis? Tulis "MAKLUM" atau "SALAH" di bawah!`,
    loopBridgeHint:
      'Penutup "...karena duka dan emosi publik itulah yang memicu..." menyambung langsung ke pembuka "...kepungan ratusan massa di Malang hingga membakar mobil polisi buntut pengeroyokan maut siswi SMA!" sekaligus visual kembali mulus ke awal.',
    publishKit: {
      ytTitleSuffix: '#Shorts #Malang #BreakingNews #PolresMalang',
      ytDescription: `Ratusan massa mengepung rumah keluarga salah satu terduga pelaku pengeroyokan maut terhadap siswi SMAN 7 Malang berinisial SNIP (17) hingga berujung pembakaran mobil patroli polisi.

Fakta utama peristiwa di Malang (25–28 November 2026):
1. Kasus Pengeroyokan Maut: Korban SNIP (17) meninggal dunia pada Rabu malam (25/11/2026) setelah dikeroyok rekan sebayanya di kawasan Kedungkandang. Polresta Malang Kota telah menetapkan empat anak berhadapan dengan hukum (ABH) berinisial CAN, SP, IDH, dan WRLI sebagai tersangka.
2. Massa Geruduk Perumahan Pakis: Terprovokasi informasi di media sosial, ratusan orang mengepung rumah orang tua salah satu terduga pelaku di Perumahan Emerald Garden, Kecamatan Pakis, Kabupaten Malang pada Jumat malam (27/11/2026).
3. Bentrokan & Pembakaran Mobil Polisi: Massa merusak pos satpam perumahan serta membakar dua unit mobil patroli polisi. Kapolsek Pakis AKP Bambang Subinanjar dan beberapa petugas terluka akibat lemparan batu, sementara puluhan pemuda diamankan aparat.

Menurutmu aksi massa ini bentuk kemarahan yang bisa dimaklumi atau tetap salah karena main hakim sendiri dan anarkis? Tulis "MAKLUM" atau "SALAH" di komentar!`,
      ytTags:
        'massa kepung rumah pelaku malang, pengeroyokan siswi sma malang, bakar mobil polisi pakis malang, emerald garden pakis, polres malang kericuhan, kasus snip malang, shorts berita kriminal',
      ytHashtags:
        '#Shorts #Malang #BeritaTerkini #PengeroyokanMalang #PolresMalang #BeritaKriminal #NewsAiStory',
      fbReelsCaption: `Ratusan massa mengepung rumah keluarga terduga pelaku pengeroyokan maut siswi SMA Malang hingga dua mobil patroli polisi ikut dibakar! 🚨🔥

Korban berinisial SNIP (17) meninggal dunia pada 25 November 2026 dan polisi sudah menetapkan 4 remaja sebagai tersangka. Namun pada Jumat malam (27/11), massa yang terprovokasi informasi medsos menggeruduk Perumahan Emerald Garden Pakis, merusak gerbang, dan melukai Kapolsek Pakis sebelum puluhan pelaku kericuhan diamankan.

Menurutmu, aksi warga ini bentuk kecewa yang bisa dimaklumi atau tetap salah karena anarkis? Tulis "MAKLUM" atau "SALAH" di komentar! 👇`,
      fbReelsHashtags:
        '#Malang #BeritaMalang #KriminalTerkini #HukumIndonesia #PolresMalang #StopBullying #NewsAiStory',
      coverOverlayText: 'MAKLUM ATAU SALAH?',
      pinnedComment:
        'Empat tersangka pengeroyokan siswi SMA Malang sudah ditetapkan polisi, tapi massa justru membakar 2 mobil patroli saat mengepung rumah keluarga pelaku di Pakis. Menurutmu aksi massa ini bisa "MAKLUM" karena emosi warga atau tetap "SALAH" karena anarkis? Tulis pendapatmu di bawah! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Ratusan massa mengepung rumah terduga pelaku pengeroyokan maut siswi SMA Malang di Kecamatan Pakis—dua mobil patroli polisi dibakar dan puluhan pemuda diamankan.',
        narrativeChronology: `Kematian tragis siswi SMAN 7 Kota Malang berinisial SNIP (17) akibat dugaan pengeroyokan oleh rekan sebayanya pada Rabu malam, 25 November 2026, memicu kemarahan besar publik. Polresta Malang Kota sejatinya telah bergerak cepat dengan menetapkan empat anak berhadapan dengan hukum (ABH) berinisial CAN, SP, IDH, dan WRLI sebagai tersangka.

Namun pada Jumat malam, 27 November 2026 sekitar pukul 21.00 WIB, ratusan massa yang terprovokasi kabar di media sosial mendatangi dan mengepung rumah orang tua salah satu terduga pelaku di Perumahan Emerald Garden, Desa Saptorenggo, Kecamatan Pakis, Kabupaten Malang.

Situasi yang semula berupa desakan pengusutan tuntas berubah ricuh menjelang tengah malam. Massa merusak gerbang serta pos keamanan perumahan dan membakar dua unit mobil patroli polisi. Sejumlah aparat, termasuk Kapolsek Pakis AKP Bambang Subinanjar, mengalami luka akibat lemparan batu sebelum aparat gabungan Polres Malang mengendalikan keadaan dan mengamankan puluhan pemuda yang diduga terlibat perusakan.`,
        narrativeDebate: `Peristiwa ini membelah opini warganet secara tajam antara empati atas wafatnya korban dan kekhawatiran atas aksi main hakim sendiri.

Sebagian warga menilai amukan massa lahir dari rasa duka, geram terhadap kekerasan remaja yang merenggut nyawa, dan tuntutan keadilan seberat-beratnya. Sebaliknya, banyak pihak menegaskan bahwa ketika 4 tersangka sudah diproses resmi oleh polisi, tindakan merusak perumahan dan membakar fasilitas negara justru melanggar hukum, melukai petugas yang menjaga keamanan, serta melahirkan tindak pidana baru.`,
        narrativeBullets: `Fakta utama kericuhan buntut pengeroyokan maut siswi SMA di Malang:
1. Empat Tersangka Ditetapkan: Korban SNIP (17) wafat pada Rabu (25/11/2026); Polresta Malang Kota menetapkan 4 ABH sebagai tersangka.
2. Kepungan di Pakis: Jumat malam (27/11/2026), ratusan massa menggeruduk rumah keluarga terduga pelaku di Emerald Garden Pakis.
3. Dua Mobil Polisi Dibakar: Kericuhan merusak pos satpam, melukai Kapolsek Pakis, dan puluhan terduga pelaku perusakan diamankan polisi.`,
        closingCta:
          'Menurutmu, apakah kemarahan massa di rumah keluarga pelaku itu bisa dimaklumi demi solidaritas korban, atau tetap salah karena main hakim sendiri? Tulis "MAKLUM" atau "SALAH" beserta alasanmu di kolom komentar!',
        hashtagsTopic: ['#Malang', '#PengeroyokanSiswiSMA', '#PakisMalang', '#PolresMalang'],
        hashtagsNational: ['#BeritaTerkini', '#KriminalIndonesia', '#StopKekerasan'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Breaking Tragedi Malang',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Siren Emblem',
        techniqueTags: ['News AiStory', 'Kriminal'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Massa Kepung Rumah Pelaku & Bakar Mobil',
        shortTitle: 'Kepungan Massa',
        start: 2.8,
        end: 9.4,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...kepungan ratusan massa di Malang hingga membakar mobil polisi buntut pengeroyokan maut siswi SMA!',
        techniqueTitle: 'Full-Screen Ilustrasi Malam Pakis + Loop Anchor',
        techniqueTags: ['Full-Screen Photo', 'Hook Komentar'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Tragedi Pengeroyokan Maut Siswi SNIP & 4 Tersangka',
        shortTitle: 'Tragedi Korban SNIP',
        start: 9.4,
        end: 16.4,
        durationLabel: '00:09 – 00:16',
        voLine:
          'Tragedi bermula saat korban berinisial SNIP tewas dikeroyok rekan sebayanya, hingga empat remaja ditetapkan sebagai tersangka.',
        techniqueTitle: 'Full-Screen Meja Duka Sekolah + Pan Motion',
        techniqueTags: ['Full-Screen Photo', '4 ABH Tersangka'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Kronologi Provokasi Medsos & Penggerudukan Pakis',
        shortTitle: 'Kronologi Pakis',
        start: 16.4,
        end: 23.4,
        durationLabel: '00:16 – 00:23',
        voLine:
          'Terprovokasi kabar di media sosial, massa menggeruduk Perumahan Emerald Garden Pakis pada Jumat malam dan merusak fasilitas.',
        techniqueTitle: 'Kartu Kronologi 25–27 Nov di Malang',
        techniqueTags: ['Vector Timeline', 'Emerald Garden'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: '2 Mobil Patroli Dibakar, Kapolsek Terluka & Penangkapan',
        shortTitle: 'Ricuh & Penangkapan',
        start: 23.4,
        end: 30.4,
        durationLabel: '00:23 – 00:30',
        voLine:
          'Situasi makin tak terkendali hingga dua mobil patroli dibakar, Kapolsek terluka, dan puluhan pemuda langsung diamankan polisi.',
        techniqueTitle: 'Full-Screen Garis Polisi Malam + Kartu Dampak Kericuhan',
        techniqueTags: ['Full-Screen Photo', 'Polres Malang'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Pancingan Komentar Maklum vs Salah & Loop',
        shortTitle: 'Sikap Publik',
        start: 30.4,
        end: 37.2,
        durationLabel: '00:30 – 00:37',
        voLine:
          'Menurutmu aksi warga ini bentuk kecewa yang bisa dimaklumi atau tetap salah karena anarkis? Tulis "MAKLUM" atau "SALAH" di bawah—karena duka dan emosi publik itulah yang memicu...',
        techniqueTitle: 'Kartu Voting Maklum vs Salah + Visual Loop ke Awal',
        techniqueTags: ['Voting Komentar', 'Visual Loop'],
      },
    ],
    subtitles: [
      {
        start: 2.85,
        end: 6.1,
        text: '...kepungan ratusan massa di Malang hingga membakar mobil polisi',
      },
      {
        start: 6.1,
        end: 9.35,
        text: 'buntut pengeroyokan maut terhadap seorang siswi SMA!',
      },
      {
        start: 9.45,
        end: 12.9,
        text: 'Tragedi bermula saat korban SNIP tewas dikeroyok rekan sebayanya,',
      },
      {
        start: 12.9,
        end: 16.35,
        text: 'hingga empat remaja resmi ditetapkan polisi sebagai tersangka.',
      },
      {
        start: 16.45,
        end: 19.9,
        text: 'Terprovokasi kabar di medsos, massa menggeruduk Emerald Garden Pakis',
      },
      {
        start: 19.9,
        end: 23.35,
        text: 'pada Jumat malam dan merusak fasilitas perumahan!',
      },
      {
        start: 23.45,
        end: 26.9,
        text: 'Situasi ricuh hingga dua mobil patroli polisi dibakar massa,',
      },
      {
        start: 26.9,
        end: 30.35,
        text: 'Kapolsek Pakis terluka, dan puluhan pemuda langsung diamankan!',
      },
      {
        start: 30.45,
        end: 33.8,
        text: 'Aksi warga ini bisa dimaklumi atau tetap salah karena anarkis?',
      },
      {
        start: 33.8,
        end: 37.15,
        text: 'Tulis "MAKLUM" atau "SALAH"—karena duka dan emosi publik itulah yang memicu...',
      },
    ],
    soundCues: [
      { id: 'mlg-sfx-0', time: 0.12, type: 'boom' },
      { id: 'mlg-sfx-1a', time: 2.86, type: 'boom' },
      { id: 'mlg-sfx-1b', time: 6.1, type: 'stamp' },
      { id: 'mlg-sfx-2a', time: 9.46, type: 'paper_flip' },
      { id: 'mlg-sfx-2b', time: 12.9, type: 'tick' },
      { id: 'mlg-sfx-3a', time: 16.46, type: 'paper_flip' },
      { id: 'mlg-sfx-3b', time: 19.9, type: 'stamp' },
      { id: 'mlg-sfx-4a', time: 23.46, type: 'paper_flip' },
      { id: 'mlg-sfx-4b', time: 26.9, type: 'boom' },
      { id: 'mlg-sfx-5a', time: 30.46, type: 'stamp' },
      { id: 'mlg-sfx-5b', time: 35.8, type: 'whoosh' },
    ],
    customVisual: {
      palette: 'crimson-news',
      bumperEmblem: 'news_alert',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'RICUH MALANG!',
          heroProp: 'police_siren',
          statLabel: 'PAKIS, MALANG · 27 NOV 2026',
          photoUrl: '/assets/news/news_malang_crowd_night.jpg',
          photoCaption: 'Massa Kepung Rumah Keluarga Terduga Pelaku & Bakar Mobil',
          photoCredit: 'Ilustrasi Peristiwa Pakis Malang',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: '4 TERSANGKA!',
          heroProp: 'gavel_law',
          statLabel: 'KORBAN SNIP (17) · POLRESTA MALANG KOTA',
          photoUrl: '/assets/news/news_malang_memorial_desk.jpg',
          photoCaption: 'Siswi SMA Malang Wafat Dikeroyok · 4 Remaja Jadi Tersangka',
          photoCredit: 'Ilustrasi Duka Sekolah Malang',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: 'GERUDUK PAKIS!',
          heroProp: 'malang_case_timeline',
          statLabel: 'EMERALD GARDEN PAKIS · JUMAT MALAM',
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: '2 MOBIL DIBAKAR!',
          heroProp: 'police_siren',
          overlayProp: 'malang_ricuh_alert',
          statLabel: 'KAPOLSEK TERLUKA · PULUHAN DIAMANKAN',
          photoUrl: '/assets/news/news_malang_patrol_police.jpg',
          photoCaption: 'Garis Polisi di Lokasi Kericuhan Pakis Malang',
          photoCredit: 'Ilustrasi Pengamanan Polres Malang',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'MAKLUM / SALAH?',
          heroProp: 'malang_poll_versus',
          statLabel: 'TULIS PENDAPATMU DI KOMENTAR!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
  {
    id: 'listyo-sigit-mangkir-sidang-etik-metrotv',
    category: 'Berita Terkini · Hukum & Kepolisian',
    name: 'Listyo Sigit Mangkir Sidang Etik, Kompolnas: Perlawanan Hukum?',
    summary:
      'Mantan Kapolri Listyo Sigit resmi meneken penolakan hadir di sidang etik perdana KKEP Divpropam Polri—Kompolnas menilai bentuk perlawanan hukum, terancam diputus in absentia.',
    baseDuration: 37.2,
    titleOptions: [
      'Mangkir Sidang Etik Perdana, Sikap Listyo Sigit Dinilai Perlawanan Hukum!',
      'Teken Tolak Hadir di Propam, Listyo Sigit Terancam Vonis In Absentia 30 Nov!',
      'Perlawanan Hukum atau Strategi? Listyo Sigit Mangkir dari Sidang KKEP!',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...sorotan tajam usai mantan Kapolri Listyo Sigit mangkir dari sidang kode etik perdananya di Propam Polri!

Menjelang pemeriksaan kasus dugaan penyadapan ilegal dan makar, ia justru menandatangani surat penolakan hadir tanpa alasan jelas.

Ketua Harian Kompolnas Arief Wicaksono menilai sikap itu bisa dimaknai sebagai bentuk perlawanan terhadap proses hukum internal Polri!

Meski tak ada jemput paksa, sidang dipanggil ulang tiga puluh November—jika mangkir lagi, diputus in absentia serta hilang hak banding!

Menurutmu sikap Listyo Sigit ini bentuk perlawanan hukum atau strategi pembelaan diri? Tulis "LAWAN" atau "STRATEGI" di bawah—karena penolakan itulah yang memicu...`,
    scriptWithTitle: `Mangkir Sidang Etik Perdana, Sikap Listyo Sigit Dinilai Perlawanan Hukum!

Sorotan tajam usai mantan Kapolri Listyo Sigit mangkir dari sidang kode etik perdananya di Propam Polri!

Menjelang pemeriksaan kasus dugaan penyadapan ilegal dan makar, ia justru menandatangani surat penolakan hadir tanpa alasan jelas.

Ketua Harian Kompolnas Arief Wicaksono menilai sikap itu bisa dimaknai sebagai bentuk perlawanan terhadap proses hukum internal Polri!

Meski tak ada jemput paksa, sidang dipanggil ulang tiga puluh November—jika mangkir lagi, diputus in absentia serta hilang hak banding!

Menurutmu sikap Listyo Sigit ini bentuk perlawanan hukum atau strategi pembelaan diri? Tulis "LAWAN" atau "STRATEGI" di bawah!`,
    loopBridgeHint:
      'Penutup "...karena penolakan itulah yang memicu..." menyambung langsung ke pembuka "...sorotan tajam usai mantan Kapolri Listyo Sigit mangkir dari sidang kode etik perdananya di Propam Polri!" sekaligus visual kembali mulus ke awal.',
    publishKit: {
      ytTitleSuffix: '#Shorts #ListyoSigit #SidangEtik #Polri',
      ytDescription: `Mantan Kapolri Jenderal Listyo Sigit Prabowo mangkir dari sidang perdana Komisi Kode Etik Polri (KKEP) di Gedung Divpropam Polri pada Kamis, 26 November 2026.

Fakta utama dalam persidangan etik:
1. Teken Penolakan Hadir: Tersangka kasus dugaan penyadapan ilegal dan pemufakatan makar yang ditahan di Rutan Mako Brimob itu menolak hadir dan menandatangani berita acara penolakan tanpa alasan eksplisit.
2. Dinilai Perlawanan Hukum: Ketua Harian Kompolnas Arief Wicaksono Sudiutomo menilai sikap menolak hadir tersebut dapat dimaknai sebagai bentuk resistensi atau perlawanan terhadap proses hukum internal kepolisian.
3. Panggilan Kedua & Ancaman In Absentia: Ketua Majelis KKEP Komjen Hendro Pandowo menunda sidang ke Senin, 30 November 2026 pukul 09.00 WIB. Sesuai Perpol No. 4 Tahun 2026, bila kembali mangkir, sidang digelar secara in absentia dan teradu kehilangan hak pembelaan maupun hak banding (putusan final & mengikat).

Menurutmu sikap Listyo Sigit ini bentuk perlawanan hukum atau strategi pembelaan? Tulis "LAWAN" atau "STRATEGI" di komentar!`,
      ytTags:
        'listyo sigit mangkir sidang etik, kkep divpropam polri, kompolnas arief wicaksono, perlawanan hukum listyo sigit, in absentia perpol 4 2026, sidang kode etik polri, shorts berita hukum',
      ytHashtags:
        '#Shorts #ListyoSigit #SidangEtikPolri #Kompolnas #BeritaHukum #DivpropamPolri #NewsAiStory',
      fbReelsCaption: `Mantan Kapolri Listyo Sigit resmi menandatangani penolakan hadir pada sidang etik perdananya di Propam Polri (26/11/2026)! ⚖️🚨

Ketua Harian Kompolnas menilai langkah itu sebagai bentuk perlawanan terhadap proses hukum. Majelis KKEP menjadwalkan panggilan kedua 30 November 2026—dan jika kembali mangkir sesuai Perpol No. 4 Tahun 2026, sidang diputus in absentia tanpa hak pembelaan dan tanpa hak banding!

Menurutmu ini perlawanan hukum atau strategi pembelaan? Tulis "LAWAN" atau "STRATEGI" di komentar! 👇`,
      fbReelsHashtags:
        '#ListyoSigit #SidangEtikPolri #Kompolnas #HukumIndonesia #BeritaTerkini #Polri #NewsAiStory',
      coverOverlayText: 'LAWAN HUKUM ATAU STRATEGI?',
      pinnedComment:
        'Listyo Sigit tekan surat penolakan hadir sidang etik KKEP & terancam putusan in absentia tanpa hak banding pada 30 Nov. Menurutmu ini bentuk "LAWAN" hukum atau "STRATEGI" pembelaan? Tulis alasanmu di bawah! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Mantan Kapolri Listyo Sigit resmi menandatangani surat penolakan hadir di sidang etik perdananya—Kompolnas menilai itu bentuk perlawanan hukum.',
        narrativeChronology: `Mantan Kapolri Jenderal Listyo Sigit Prabowo mangkir dari sidang perdana Komisi Kode Etik Polri (KKEP) yang digelar di Gedung Divpropam Polri pada Kamis, 26 November 2026. Tersangka kasus dugaan penyadapan ilegal dan pemufakatan makar yang ditahan di Rutan Mako Brimob itu secara resmi menandatangani berita acara penolakan kehadiran tanpa menyebutkan alasan secara eksplisit.

Ketua Harian Kompolnas Arief Wicaksono Sudiutomo menyayangkan sikap tersebut dan menilai penolakan hadir itu dapat dimaknai sebagai bentuk resistensi atau perlawanan terhadap proses hukum internal Polri. Sementara Kadiv Humas Polri Irjen Pol Johnny Eddizon Isir menjelaskan mekanisme kode etik internal memang tidak mengenal penjemputan paksa.

Ketua Majelis KKEP Komjen Hendro Pandowo akhirnya menunda sidang dan menjadwalkan pemanggilan kedua pada Senin, 30 November 2026 pukul 09.00 WIB. Berdasarkan Perpol Nomor 4 Tahun 2026, apabila Listyo Sigit kembali mangkir, sidang tetap diputus secara in absentia dan yang bersangkutan kehilangan hak pembelaan sekaligus hak mengajukan banding.`,
        narrativeDebate: `Keputusan Listyo Sigit menolak hadir meski statusnya sudah ditahan di Mako Brimob memicu perdebatan keras di ruang publik.

Di satu pihak, pandangan Kompolnas menganggap ketidakhadiran tanpa alasan yang sah mencerminkan sikap tidak kooperatif dan perlawanan terhadap akuntabilitas etik kepolisian. Di pihak lain, ada yang menduga langkah tersebut merupakan strategi hukum teradu atau bentuk protes terhadap proses hukum paralel yang tengah berjalan—meski risikonya sangat berat karena putusan in absentia bersifat final dan menutup pintu banding.`,
        narrativeBullets: `Fakta utama sidang etik perdana Listyo Sigit di Divpropam Polri:
1. Tolak hadir resmi: Listyo Sigit meneken berita acara penolakan hadir pada Kamis, 26 November 2026 tanpa alasan eksplisit.
2. Sorotan Kompolnas: Arief Wicaksono menilai sikap tersebut dapat dimaknai sebagai perlawanan terhadap proses hukum.
3. Batas akhir 30 Nov 2026: Jika mangkir di panggilan kedua, KKEP memutus secara in absentia sesuai Perpol No. 4/2026—hak bela dan hak banding gugur.`,
        closingCta:
          'Menurut penilaianmu, apakah sikap Listyo Sigit menolak hadir di sidang etik ini bentuk perlawanan terhadap proses hukum atau strategi pembelaan diri? Tulis "LAWAN" atau "STRATEGI" di kolom komentar!',
        hashtagsTopic: ['#ListyoSigit', '#SidangEtikKKEP', '#DivpropamPolri', '#Kompolnas'],
        hashtagsNational: ['#HukumIndonesia', '#BeritaTerkini', '#BeritaHukum'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Breaking Sidang Etik',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Gavel Emblem',
        techniqueTags: ['News AiStory', 'Sidang Etik'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Listyo Sigit Mangkir Sidang Etik Perdana',
        shortTitle: 'Mangkir Sidang Etik',
        start: 2.8,
        end: 9.4,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...sorotan tajam usai mantan Kapolri Listyo Sigit mangkir dari sidang kode etik perdananya di Propam Polri!',
        techniqueTitle: 'Full-Screen Ruang Sidang Etik + Loop Anchor',
        techniqueTags: ['Full-Screen Photo', 'Hook Komentar'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Teken Surat Penolakan Hadir Tanpa Alasan',
        shortTitle: 'Kursi Terperiksa Kosong',
        start: 9.4,
        end: 16.4,
        durationLabel: '00:09 – 00:16',
        voLine:
          'Menjelang pemeriksaan kasus dugaan penyadapan ilegal dan makar, ia justru menandatangani surat penolakan hadir tanpa alasan jelas.',
        techniqueTitle: 'Full-Screen Ruang Sidang KKEP Kursi Kosong + Pan Motion',
        techniqueTags: ['Full-Screen Photo', 'Rutan Brimob'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Kompolnas Nilai Bentuk Perlawanan Hukum',
        shortTitle: 'Sorotan Kompolnas',
        start: 16.4,
        end: 23.4,
        durationLabel: '00:16 – 00:23',
        voLine:
          'Ketua Harian Kompolnas Arief Wicaksono menilai sikap itu bisa dimaknai sebagai bentuk perlawanan terhadap proses hukum internal Polri!',
        techniqueTitle: 'Kartu Kronologi & Pernyataan Kompolnas',
        techniqueTags: ['Vector Timeline', 'Perlawanan Hukum'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Panggilan II 30 Nov & Ancaman In Absentia',
        shortTitle: 'Ancaman In Absentia',
        start: 23.4,
        end: 30.4,
        durationLabel: '00:23 – 00:30',
        voLine:
          'Meski tak ada jemput paksa, sidang dipanggil ulang tiga puluh November—jika mangkir lagi, diputus in absentia serta hilang hak banding!',
        techniqueTitle: 'Full-Screen Berkas KKEP + Kartu Peringatan Perpol 4/2026',
        techniqueTags: ['Full-Screen Photo', 'In Absentia'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Pancingan Komentar Lawan vs Strategi & Loop',
        shortTitle: 'Sikap Publik',
        start: 30.4,
        end: 37.2,
        durationLabel: '00:30 – 00:37',
        voLine:
          'Menurutmu sikap Listyo Sigit ini bentuk perlawanan hukum atau strategi pembelaan diri? Tulis "LAWAN" atau "STRATEGI" di bawah—karena penolakan itulah yang memicu...',
        techniqueTitle: 'Kartu Voting Lawan vs Strategi + Visual Loop ke Awal',
        techniqueTags: ['Voting Komentar', 'Visual Loop'],
      },
    ],
    subtitles: [
      {
        start: 2.85,
        end: 6.1,
        text: '...sorotan tajam usai mantan Kapolri Listyo Sigit',
      },
      {
        start: 6.1,
        end: 9.35,
        text: 'mangkir dari sidang kode etik perdananya di Propam Polri!',
      },
      {
        start: 9.45,
        end: 12.9,
        text: 'Dalam kasus dugaan penyadapan ilegal dan makar,',
      },
      {
        start: 12.9,
        end: 16.35,
        text: 'ia justru teken surat penolakan hadir tanpa alasan jelas.',
      },
      {
        start: 16.45,
        end: 19.9,
        text: 'Ketua Harian Kompolnas Arief Wicaksono menilai sikap itu',
      },
      {
        start: 19.9,
        end: 23.35,
        text: 'bisa dimaknai sebagai bentuk perlawanan proses hukum Polri!',
      },
      {
        start: 23.45,
        end: 26.9,
        text: 'Sidang dipanggil ulang 30 November tanpa jemput paksa—',
      },
      {
        start: 26.9,
        end: 30.35,
        text: 'bila mangkir lagi, diputus in absentia & hilang hak banding!',
      },
      {
        start: 30.45,
        end: 33.8,
        text: 'Ini bentuk perlawanan hukum atau strategi pembelaan diri?',
      },
      {
        start: 33.8,
        end: 37.15,
        text: 'Tulis "LAWAN" atau "STRATEGI"—karena penolakan itulah yang memicu...',
      },
    ],
    soundCues: [
      { id: 'ls-sfx-0', time: 0.12, type: 'boom' },
      { id: 'ls-sfx-1a', time: 2.86, type: 'boom' },
      { id: 'ls-sfx-1b', time: 6.1, type: 'stamp' },
      { id: 'ls-sfx-2a', time: 9.46, type: 'paper_flip' },
      { id: 'ls-sfx-2b', time: 12.9, type: 'tick' },
      { id: 'ls-sfx-3a', time: 16.46, type: 'paper_flip' },
      { id: 'ls-sfx-3b', time: 19.9, type: 'stamp' },
      { id: 'ls-sfx-4a', time: 23.46, type: 'paper_flip' },
      { id: 'ls-sfx-4b', time: 26.9, type: 'boom' },
      { id: 'ls-sfx-5a', time: 30.46, type: 'stamp' },
      { id: 'ls-sfx-5b', time: 35.8, type: 'whoosh' },
    ],
    customVisual: {
      palette: 'crimson-news',
      bumperEmblem: 'gavel',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'MANGKIR ETIK!',
          heroProp: 'gavel_law',
          statLabel: 'DIVPROPAM POLRI · 26 NOV 2026',
          photoUrl: '/assets/news/news_listyo_propam_hearing.jpg',
          photoCaption: 'Listyo Sigit Mangkir dari Sidang Perdana Kode Etik Polri',
          photoCredit: 'Ilustrasi Ruang Sidang KKEP',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: 'TEKEN TOLAK!',
          heroProp: 'gavel_law',
          statLabel: 'KASUS PENYADAPAN & MAKAR · MAKO BRIMOB',
          photoUrl: '/assets/news/news_listyo_kkep_chair.jpg',
          photoCaption: 'Kursi Teradu Kosong Usai Teken Berita Acara Tolak Hadir',
          photoCredit: 'Ilustrasi Sidang KKEP Divpropam',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: 'LAWAN HUKUM?',
          heroProp: 'listyo_etik_timeline',
          statLabel: 'KOMPOLNAS · ARIEF WICAKSONO',
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: 'IN ABSENTIA!',
          heroProp: 'gavel_law',
          overlayProp: 'listyo_in_absentia_alert',
          statLabel: 'PANGGILAN II · 30 NOVEMBER 2026',
          photoUrl: '/assets/news/news_listyo_dossier_gavel.jpg',
          photoCaption: 'Panggilan Kedua 30 Nov: Mangkir Lagi Hilang Hak Banding',
          photoCredit: 'Ilustrasi Berkas Sidang KKEP',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'LAWAN / STRATEGI?',
          heroProp: 'listyo_poll_versus',
          statLabel: 'TULIS PENDAPATMU DI KOMENTAR!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
  {
    id: 'prabowo-kelakar-kdm-saingan-hgn',
    category: 'Berita Terkini · Politik & Momen Publik',
    name: 'KDM Disambut Meriah, Prabowo: Mulai Banyak Saingan!',
    summary:
      'Saat Gubernur Jabar Dedi Mulyadi (KDM) disambut sorak paling meriah ribuan guru di HGN 2026 Sentul, Presiden Prabowo berseloroh takut kalah tepuk tangan karena mulai banyak saingan.',
    baseDuration: 37.0,
    titleOptions: [
      'KDM Disambut Meriah di Hari Guru, Kelakar Prabowo: Sekarang Mulai Banyak Saingan!',
      'Ribuan Guru Soraki KDM, Ini Alasan Prabowo Tak Mau Absen Pejabat Satu per Satu!',
      'Kelakar Santai atau Kode Politik? Ucapan Prabowo ke KDM Bikin Heboh HGN!',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...kelakar mengejutkan Presiden Prabowo di Hari Guru Nasional usai Gubernur Jabar Dedi Mulyadi alias KDM disambut sorak paling meriah!

Saat Mendikdasmen Abdul Mu'ti menyapa Sugiono, Kapolri, Seskab Teddy, hingga Dedi Mulyadi, ribuan guru langsung bergemuruh memberi tepuk tangan paling keras.

Prabowo pun memilih tak mengabsen ulang pejabat dan berseloroh—kalau diulang, yang paling banyak tepuk tangan bisa bukan dirinya karena mulai banyak saingan!

Meski disambut tawa KDM dan Sugiono di kursi kehormatan, Prabowo menegaskan hal itu positif karena muncul banyak kader potensial penerus bangsa.

Menurutmu ini murni kelakar santai atau kode halus membaca peta saingan politik ke depan? Tulis "BERCANDA" atau "SERIUS" di bawah—karena tepuk tangan riuh itulah yang memicu...`,
    scriptWithTitle: `KDM Disambut Meriah di Hari Guru, Kelakar Prabowo: Sekarang Mulai Banyak Saingan!

Kelakar mengejutkan Presiden Prabowo di Hari Guru Nasional usai Gubernur Jabar Dedi Mulyadi alias KDM disambut sorak paling meriah!

Saat Mendikdasmen Abdul Mu'ti menyapa Sugiono, Kapolri, Seskab Teddy, hingga Dedi Mulyadi, ribuan guru langsung bergemuruh memberi tepuk tangan paling keras.

Prabowo pun memilih tak mengabsen ulang pejabat dan berseloroh—kalau diulang, yang paling banyak tepuk tangan bisa bukan dirinya karena mulai banyak saingan!

Meski disambut tawa KDM dan Sugiono di kursi kehormatan, Prabowo menegaskan hal itu positif karena muncul banyak kader potensial penerus bangsa.

Menurutmu ini murni kelakar santai atau kode halus membaca peta saingan politik ke depan? Tulis "BERCANDA" atau "SERIUS" di bawah!`,
    loopBridgeHint:
      'Penutup "...karena tepuk tangan riuh itulah yang memicu..." menyambung langsung ke pembuka "...kelakar mengejutkan Presiden Prabowo di Hari Guru Nasional..." sekaligus visual kembali mulus ke frame awal.',
    publishKit: {
      ytTitleSuffix: '#Shorts #Prabowo #KDM #HariGuruNasional',
      ytDescription: `Momen hangat sekaligus menyita perhatian terjadi saat Puncak Peringatan Hari Guru Nasional (HGN) 2026 di Sentul International Convention Center (SICC), Bogor, Kamis (26/11/2026).

Rangkaian faktanya:
1. Sambutan Meriah untuk Pejabat & KDM: Sebelum Presiden Prabowo Subianto berpidato, Mendikdasmen Abdul Mu'ti menyapa pejabat yang hadir—mulai dari Menko PMK Sugiono, Kapolri Jenderal Suyudi Ario Seto, Seskab Teddy Indra Wijaya, hingga Gubernur Jawa Barat Dedi Mulyadi (KDM). Saat nama KDM disebut, ribuan guru langsung bersorak dan bertepuk tangan paling riuh.
2. Kelakar Prabowo "Mulai Banyak Saingan": Melihat antusiasme itu, Prabowo memutuskan tidak mengabsen ulang tamu VIP dan berseloroh: "Kalau saya ulangi nanti yang paling banyak tepuk tangan bisa-bisa bukan saya. Sudah mulai banyak saingan ini."
3. Makna Kader Penerus Bangsa: Di balik tawa KDM dan Sugiono di kursi kehormatan, Prabowo menegaskan ramainya dukungan publik tersebut positif sebagai tanda munculnya banyak kader potensial penerus kepemimpinan nasional.

Menurutmu kelakar Prabowo ini murni mencairkan suasana atau sinyal membaca peta politik? Tulis "BERCANDA" atau "SERIUS" di komentar!`,
      ytTags:
        'prabowo kdm, dedi mulyadi hari guru, prabowo mulai banyak saingan, hari guru nasional 2026, sicc sentul, hgn 2026 sentul, sugiono, abdul muti, shorts berita politik',
      ytHashtags:
        '#Shorts #Prabowo #DediMulyadi #KDM #HariGuruNasional2026 #BeritaTerkini #NewsAiStory',
      fbReelsCaption: `Momen tak terduga di Hari Guru Nasional 2026 Sentul: saat KDM alias Dedi Mulyadi disambut sorak paling meriah ribuan guru, Presiden Prabowo langsung melempar kelakar! 🎙️👏

"Kalau saya ulangi nanti yang paling banyak tepuk tangan bisa-bisa bukan saya. Sudah mulai banyak saingan ini," ujar Prabowo yang disambut gelak tawa KDM, Sugiono, dan seisi aula SICC.

Meski ditegaskan sebagai tanda positif munculnya banyak kader penerus bangsa—menurutmu ini murni kelakar santai atau kode serius membaca peta saingan politik ke depan? Tulis "BERCANDA" atau "SERIUS" di komentar! 👇`,
      fbReelsHashtags:
        '#Prabowo #DediMulyadi #KDM #HariGuruNasional2026 #PolitikIndonesia #BeritaTerkini #NewsAiStory',
      coverOverlayText: 'CUMA BERCANDA ATAU KODE?',
      pinnedComment:
        'Prabowo kelakar "mulai banyak saingan" usai KDM disambut tepuk tangan paling meriah ribuan guru di HGN Sentul. Menurutmu: murni mencairkan suasana ("BERCANDA") atau sinyal membaca peta politik ("SERIUS")? Tulis di bawah! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Ribuan guru bersorak paling meriah saat nama KDM disebut di HGN 2026 Sentul—hingga Presiden Prabowo berseloroh: "Sudah mulai banyak saingan ini."',
        narrativeChronology: `Momen hangat mencuri perhatian pada Puncak Peringatan Hari Guru Nasional (HGN) 2026 di Sentul International Convention Center (SICC), Bogor, Kamis (26/11/2026). Sebelum Presiden Prabowo Subianto naik podium, Mendikdasmen Abdul Mu'ti menyapa para pejabat yang hadir, mulai dari Menko PMK Sugiono, Kapolri Jenderal Suyudi Ario Seto, Seskab Teddy Indra Wijaya, hingga Gubernur Jawa Barat Dedi Mulyadi (KDM).

Ketika nama KDM disebut, ribuan guru di arena langsung menyambutnya dengan sorak dan tepuk tangan paling riuh. Melihat reaksi itu, Prabowo memutuskan tidak mengabsen ulang satu per satu pejabat dan berkelakar di luar teks: "Kalau saya ulangi nanti yang paling banyak tepuk tangan bisa-bisa bukan saya. Sudah mulai banyak saingan ini."

Candaan tersebut disambut gelak tawa para undangan, termasuk Dedi Mulyadi dan Sugiono di barisan kursi kehormatan. Prabowo kemudian menegaskan bahwa besarnya perhatian publik terhadap tokoh-tokoh tersebut justru pertanda positif karena semakin banyak kader potensial penerus kepemimpinan bangsa.`,
        narrativeDebate: `Di jagat maya, potongan kelakar Presiden Prabowo ini langsung memicu dua sudut pandang di kalangan warganet.

Sebagian menilai ucapan tersebut murni humor khas Prabowo untuk mencairkan suasana dan memberi apresiasi elegan atas popularitas figur daerah seperti KDM serta jajaran menterinya. Namun tak sedikit pula pengamat dan netizen yang membacanya sebagai kode halus bahwa dinamika tokoh populer menuju kontestasi kepemimpinan masa depan mulai terasa bahkan di panggung non-politik.`,
        narrativeBullets: `Fakta utama momen HGN 2026 di SICC Sentul:
1. Sorak termeriah untuk KDM: Ribuan guru langsung riuh saat Mendikdasmen Abdul Mu'ti menyapa Gubernur Jabar Dedi Mulyadi, selain Menko PMK Sugiono, Kapolri, dan Seskab Teddy.
2. Kelakar di luar teks: Prabowo memilih tak mengabsen ulang pejabat sambil berseloroh "mulai banyak saingan".
3. Pesan regenerasi: Prabowo menyebut tingginya dukungan publik sebagai tanda positif banyaknya kader potensial penerus bangsa.`,
        closingCta:
          'Kalau menurutmu, kalimat "mulai banyak saingan" dari Prabowo ke KDM dan para pejabat itu murni kelakar santai atau kode serius membaca peta politik ke depan? Tulis "BERCANDA" atau "SERIUS" beserta alasanmu di komentar!',
        hashtagsTopic: ['#PrabowoKDM', '#DediMulyadi', '#HariGuruNasional2026', '#SICCSentul'],
        hashtagsNational: ['#PolitikIndonesia', '#BeritaTerkini', '#PrabowoSubianto'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Kelakar Prabowo & KDM',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Gavel Emblem',
        techniqueTags: ['News AiStory', 'HGN 2026'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: KDM Disambut Sorak Paling Meriah',
        shortTitle: 'KDM Disambut Meriah',
        start: 2.8,
        end: 9.4,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...kelakar mengejutkan Presiden Prabowo di Hari Guru Nasional usai Gubernur Jabar Dedi Mulyadi alias KDM disambut sorak paling meriah!',
        techniqueTitle: 'Full-Screen Ribuan Guru HGN + Loop Anchor',
        techniqueTags: ['Full-Screen Photo', 'Hook Komentar'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Absen Pejabat HGN & Gemuruh Tepuk Tangan',
        shortTitle: 'Absen Pejabat HGN',
        start: 9.4,
        end: 16.6,
        durationLabel: '00:09 – 00:16',
        voLine:
          "Saat Mendikdasmen Abdul Mu'ti menyapa Sugiono, Kapolri, Seskab Teddy, hingga Dedi Mulyadi, ribuan guru langsung bergemuruh memberi tepuk tangan paling keras.",
        techniqueTitle: 'Grafik Meter Intensitas Tepuk Tangan Guru SICC Sentul',
        techniqueTags: ['Infografis Sorak', 'KDM & Sugiono'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Kelakar Prabowo: Mulai Banyak Saingan',
        shortTitle: 'Takut Kalah Tepuk Tangan',
        start: 16.6,
        end: 23.8,
        durationLabel: '00:16 – 00:23',
        voLine:
          'Prabowo pun memilih tak mengabsen ulang pejabat dan berseloroh—kalau diulang, yang paling banyak tepuk tangan bisa bukan dirinya karena mulai banyak saingan!',
        techniqueTitle: 'Full-Screen Podium HGN + Kartu Kutipan Kelakar Prabowo',
        techniqueTags: ['Full-Screen Photo', 'Kartu Kutipan'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Makna Positif Kader Penerus Bangsa',
        shortTitle: 'Sinyal Estafet Pemimpin',
        start: 23.8,
        end: 30.4,
        durationLabel: '00:23 – 00:30',
        voLine:
          'Meski disambut tawa KDM dan Sugiono di kursi kehormatan, Prabowo menegaskan hal itu positif karena muncul banyak kader potensial penerus bangsa.',
        techniqueTitle: 'Full-Screen Barisan Kehormatan HGN + Pan Motion',
        techniqueTags: ['Full-Screen Photo', 'Kader Potensial'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Pancingan Komentar Bercanda vs Serius & Loop',
        shortTitle: 'Membaca Kode Panggung',
        start: 30.4,
        end: 37.0,
        durationLabel: '00:30 – 00:37',
        voLine:
          'Menurutmu ini murni kelakar santai atau kode halus membaca peta saingan politik ke depan? Tulis "BERCANDA" atau "SERIUS" di bawah—karena tepuk tangan riuh itulah yang memicu...',
        techniqueTitle: 'Kartu Voting Bercanda vs Serius + Visual Loop ke Awal',
        techniqueTags: ['Voting Komentar', 'Visual Loop'],
      },
    ],
    subtitles: [
      {
        start: 2.85,
        end: 6.1,
        text: '...kelakar mengejutkan Presiden Prabowo di Hari Guru Nasional',
      },
      {
        start: 6.1,
        end: 9.35,
        text: 'usai KDM Dedi Mulyadi disambut sorak paling meriah!',
      },
      {
        start: 9.45,
        end: 13.0,
        text: "Saat Abdul Mu'ti menyapa Sugiono, Kapolri, Teddy, hingga KDM,",
      },
      {
        start: 13.0,
        end: 16.55,
        text: 'ribuan guru langsung bergemuruh tepuk tangan paling keras.',
      },
      {
        start: 16.65,
        end: 20.1,
        text: 'Prabowo pun pilih tak mengabsen ulang pejabat & berseloroh—',
      },
      {
        start: 20.1,
        end: 23.75,
        text: 'yang paling banyak tepuk tangan bisa bukan dirinya: banyak saingan!',
      },
      {
        start: 23.85,
        end: 27.1,
        text: 'Meski disambut tawa KDM & Sugiono di kursi kehormatan,',
      },
      {
        start: 27.1,
        end: 30.35,
        text: 'Prabowo sebut itu positif tanda banyak kader penerus bangsa.',
      },
      {
        start: 30.45,
        end: 33.8,
        text: 'Murni kelakar santai atau kode peta saingan politik ke depan?',
      },
      {
        start: 33.8,
        end: 36.95,
        text: 'Tulis "BERCANDA" atau "SERIUS"—karena tepuk tangan riuh itulah yang memicu...',
      },
    ],
    soundCues: [
      { id: 'kdm-sfx-0', time: 0.12, type: 'boom' },
      { id: 'kdm-sfx-1a', time: 2.86, type: 'boom' },
      { id: 'kdm-sfx-1b', time: 6.1, type: 'stamp' },
      { id: 'kdm-sfx-2a', time: 9.46, type: 'paper_flip' },
      { id: 'kdm-sfx-2b', time: 13.0, type: 'pop' },
      { id: 'kdm-sfx-3a', time: 16.66, type: 'paper_flip' },
      { id: 'kdm-sfx-3b', time: 20.1, type: 'stamp' },
      { id: 'kdm-sfx-4a', time: 23.86, type: 'paper_flip' },
      { id: 'kdm-sfx-4b', time: 27.1, type: 'sparkle' },
      { id: 'kdm-sfx-5a', time: 30.46, type: 'stamp' },
      { id: 'kdm-sfx-5b', time: 35.6, type: 'whoosh' },
    ],
    customVisual: {
      palette: 'slate-news',
      bumperEmblem: 'gavel',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'BANYAK SAINGAN?!',
          heroProp: 'breaking_mic',
          statLabel: 'HGN 2026 · SICC SENTUL BOGOR',
          photoUrl: '/assets/news/news_kdm_hgn_audience.jpg',
          photoCaption: 'Kelakar Prabowo Saat KDM Disambut Sorak Ribuan Guru',
          photoCredit: 'Ilustrasi Puncak HGN 2026 Sentul',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: 'SORAK TERMERIAH!',
          heroProp: 'kdm_applause_meter',
          statLabel: "ABDUL MU'TI SAPA KDM, SUGIONO & TEDDY",
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: 'KELAKAR PRABOWO',
          heroProp: 'breaking_mic',
          overlayProp: 'prabowo_saingan_quote',
          statLabel: 'PIDATO DI LUAR TEKS · HGN 2026',
          photoUrl: '/assets/news/news_kdm_podium_stage.jpg',
          photoCaption: 'Prabowo Berseloroh Tak Mau Absen Pejabat Satu per Satu',
          photoCredit: 'Ilustrasi Panggung Pidato HGN',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: 'KADER POTENSIAL?',
          heroProp: 'news_headline',
          statLabel: 'DINILAI POSITIF · PENERUS BANGSA',
          photoUrl: '/assets/news/news_kdm_leaders_hall.jpg',
          photoCaption: 'Prabowo Nilai Antusiasme Publik Tanda Banyak Kader Potensial',
          photoCredit: 'Ilustrasi Kursi Kehormatan HGN',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'BERCANDA / SERIUS?',
          heroProp: 'kdm_poll_versus',
          statLabel: 'TULIS PENDAPATMU DI KOMENTAR!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
  {
    id: 'mpr-verifikasi-ijazah-amran',
    category: 'Berita Terkini · Politik & Verifikasi',
    name: 'Ijazah Amran Disorot Usai Kasus Jokowi & Gibran',
    summary:
      'Tak lama usai polemik ijazah Jokowi dan mundurnya Gibran karena suket penyetaraan, MPR mendapati dua perbedaan data di ijazah SMAN 5 Bone milik Amran Sulaiman—sah atau janggal?',
    baseDuration: 37.6,
    titleOptions: [
      'Usai Kasus Jokowi & Gibran, Ijazah SMA Amran Disorot MPR—Sah atau Janggal?',
      'Tertulis "Amran" & Penetapan PN 2022: Ijazah Cawapres Amran Lolos MPR!',
      'Trauma Ijazah Pejabat Terulang? MPR Temukan 2 Data Beda di Ijazah Amran!',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...kejadian tak terduga saat MPR memverifikasi ijazah SMA bakal cawapres Andi Amran Sulaiman—tak lama usai polemik ijazah Jokowi dan Gibran!

Di tengah kasus ijazah Jokowi yang bergulir di pengadilan dan mundurnya Gibran usai sorotan suket penyetaraan, MPR menemukan dua data beda di ijazah SMAN 5 Bone milik Amran!

Berkas tertulis Andi Amran Sulaiman, tapi ijazah hanya bertuliskan "Amran" plus variasi tahun—anehnya, penetapan pengadilannya baru terbit dua ribu dua puluh dua!

Meski begitu, MPR lewat Ahmad Basarah menyatakan ijazah itu sah secara hukum, sementara Amran memilih menyerahkan teknisnya ke pihak sekolah.

Menurutmu ini murni administrasi masa lalu atau trauma kasus ijazah terulang lagi? Tulis "SAH" atau "JANGGAL" di bawah—karena publik kembali dikejutkan...`,
    scriptWithTitle: `Usai Kasus Jokowi & Gibran, Ijazah SMA Amran Disorot MPR—Sah atau Janggal?

Kejadian tak terduga saat MPR memverifikasi ijazah SMA bakal cawapres Andi Amran Sulaiman—tak lama usai polemik ijazah Jokowi dan Gibran!

Di tengah kasus ijazah Jokowi yang bergulir di pengadilan dan mundurnya Gibran usai sorotan suket penyetaraan, MPR menemukan dua data beda di ijazah SMAN 5 Bone milik Amran!

Berkas tertulis Andi Amran Sulaiman, tapi ijazah hanya bertuliskan "Amran" plus variasi tahun—anehnya, penetapan pengadilannya baru terbit dua ribu dua puluh dua!

Meski begitu, MPR lewat Ahmad Basarah menyatakan ijazah itu sah secara hukum, sementara Amran memilih menyerahkan teknisnya ke pihak sekolah.

Menurutmu ini murni administrasi masa lalu atau trauma kasus ijazah terulang lagi? Tulis "SAH" atau "JANGGAL" di bawah!`,
    loopBridgeHint:
      'Penutup "...karena publik kembali dikejutkan..." menyambung langsung ke pembuka "...kejadian tak terduga saat MPR memverifikasi ijazah SMA bakal cawapres Andi Amran Sulaiman..." sekaligus visualnya kembali ke frame pembuka.',
    publishKit: {
      ytTitleSuffix: '#Shorts #BeritaTerkini #MPRRI #AmranSulaiman',
      ytDescription: `Belum reda polemik hukum soal ijazah Presiden ke-7 RI Joko Widodo di persidangan dan pengunduran diri Wapres Gibran Rakabuming Raka di tengah sorotan keabsahan suket penyetaraan, kini verifikasi dokumen bakal cawapres Andi Amran Sulaiman ikut mencuri perhatian publik.

Berikut fakta yang ditemukan Tim Pokja I Verifikasi MPR RI:
1. Dua Ketidaksesuaian Data: Dokumen pencalonan tertulis "Andi Amran Sulaiman", sedangkan ijazah SMAN 5 Bone hanya menuliskan "Amran", disertai variasi detail tahun/kelulusan.
2. Penetapan PN Makassar 2022: Perubahan dan penyesuaian nama tersebut ternyata telah memiliki dasar penetapan Pengadilan Negeri Makassar sejak 2022.
3. Dinyatakan Sah: Sekretaris Tim Verifikasi MPR Ahmad Basarah memastikan ijazah SMA Amran Sulaiman sah dan berkekuatan hukum, sementara Amran menyerahkan penjelasan teknis kepada pihak sekolah serta instansi terkait.

Apakah menurutmu penjelasan MPR sudah cukup meyakinkan publik? Tulis "SAH" atau "JANGGAL" di kolom komentar!`,
      ytTags:
        'ijazah amran sulaiman, polemik ijazah jokowi gibran, verifikasi mpr ri, suket penyetaraan gibran, ahmad basarah, pn makassar 2022, verifikasi dokumen mpr, berita politik terkini, shorts berita',
      ytHashtags:
        '#Shorts #BeritaTerkini #AmranSulaiman #MPRRI #IjazahPejabat #PolitikIndonesia #NewsAiStory',
      fbReelsCaption: `Seakan mengulang trauma polemik ijazah Jokowi di pengadilan dan mundurnya Gibran usai sorotan suket penyetaraan—kini ijazah SMA bakal cawapres Andi Amran Sulaiman kedapatan punya 2 data berbeda di MPR RI! 📄⚖️

Di ijazah SMAN 5 Bone tertulis "Amran" (bukan Andi Amran Sulaiman), plus variasi detail tahun—dan penetapan Pengadilan Negeri Makassar baru terbit 2022. Meski MPR lewat Ahmad Basarah menyatakannya SAH secara hukum, pertanyaan publik langsung ramai.

Menurutmu ini murni administrasi atau masih mengganjal? Tulis "SAH" atau "JANGGAL" di komentar! 👇`,
      fbReelsHashtags:
        '#BeritaTerkini #AmranSulaiman #MPRRI #IjazahPejabat #PolitikNasional #BeritaIndonesia #NewsAiStory',
      coverOverlayText: 'SAH ATAU JANGGAL?',
      pinnedComment:
        'Usai polemik ijazah Jokowi & suket Gibran, kini ijazah SMA Amran punya 2 data beda namun dinyatakan sah oleh MPR lewat penetapan PN 2022. Tim "SAH" atau Tim "JANGGAL"? Tulis alasanmu di bawah! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Belum reda polemik ijazah Jokowi & mundurnya Gibran, kini verifikasi ijazah SMA Amran Sulaiman di MPR kembali jadi sorotan.',
        narrativeChronology: `Tim Pokja I Verifikasi MPR RI memeriksa dokumen persyaratan bakal calon wakil presiden Andi Amran Sulaiman dan menemukan dua perbedaan data pada ijazah SMAN 5 Bone miliknya.

Di berkas pencalonan tertulis nama lengkap "Andi Amran Sulaiman", sedangkan di lembar ijazah SMA hanya tertulis "Amran" disertai variasi detail tahun kelulusan. Penetapan Pengadilan Negeri Makassar atas penyesuaian nama tersebut diketahui baru terbit pada 2022.

Meski menimbulkan tanda tanya di tengah publik, Sekretaris Tim Verifikasi MPR Ahmad Basarah menyatakan dokumen tersebut sah secara hukum. Sementara itu, Amran menyerahkan penjelasan teknis kepada pihak sekolah serta instansi berwenang.`,
        narrativeDebate: `Publik langsung membandingkan temuan ini dengan rangkaian kasus ijazah pejabat sebelumnya—mulai dari gugatan ijazah Presiden ke-7 RI Joko Widodo yang bergulir di pengadilan hingga pengunduran diri Wapres Gibran Rakabuming Raka di tengah sorotan keabsahan suket penyetaraan.

Di satu sisi, penetapan Pengadilan Negeri Makassar tahun 2022 menjadi payung hukum resmi yang membuat MPR menilai dokumen Amran memenuhi syarat konstitusional. Di sisi lain, sebagian warganet mempertanyakan mengapa penyesuaian administrasi lintas dekade baru disahkan menjelang kontestasi politik.`,
        narrativeBullets: `Fakta utama temuan Pokja Verifikasi MPR RI:
1. Dua data berbeda: Berkas tertulis "Andi Amran Sulaiman", sedangkan ijazah SMAN 5 Bone hanya menuliskan "Amran" + variasi detail tahun.
2. Payung hukum 2022: Penyesuaian nama disahkan lewat penetapan PN Makassar pada 2022.
3. Keputusan MPR: Ahmad Basarah memastikan ijazah sah secara hukum; teknis diserahkan ke pihak sekolah.`,
        closingCta:
          'Menurutmu kasus ini murni kendala administrasi masa lalu atau trauma isu ijazah pejabat kembali terulang? Tulis "SAH" atau "JANGGAL" beserta alasanmu di kolom komentar!',
        hashtagsTopic: ['#IjazahAmran', '#MPRRI', '#PNMakassar2022', '#SMAN5Bone'],
        hashtagsNational: ['#PolitikIndonesia', '#BeritaTerkini', '#HukumDanPolitik'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Verifikasi MPR',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Gavel Emblem',
        techniqueTags: ['News AiStory', 'MPR RI'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Usai Polemik Jokowi & Gibran',
        shortTitle: 'Ijazah Disorot Lagi',
        start: 2.8,
        end: 9.8,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...kejadian tak terduga saat MPR memverifikasi ijazah SMA bakal cawapres Andi Amran Sulaiman—tak lama usai polemik ijazah Jokowi dan Gibran!',
        techniqueTitle: 'Full-Screen Foto Pernyataan MPR RI + Loop Anchor',
        techniqueTags: ['Full-Screen Photo', 'Hook Komentar'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Bayang-Bayang Kasus Jokowi & Gibran vs Amran',
        shortTitle: '2 Data Beda',
        start: 9.8,
        end: 17.4,
        durationLabel: '00:09 – 00:17',
        voLine:
          'Di tengah kasus ijazah Jokowi yang bergulir di pengadilan dan mundurnya Gibran usai sorotan suket penyetaraan, MPR menemukan dua data beda di ijazah SMAN 5 Bone milik Amran!',
        techniqueTitle: 'Timeline Kasus Jokowi → Gibran → Amran',
        techniqueTags: ['Vector Timeline', 'SMAN 5 Bone'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Dugaan Publik: Penetapan PN Makassar 2022',
        shortTitle: 'Penetapan PN 2022',
        start: 17.4,
        end: 24.6,
        durationLabel: '00:17 – 00:24',
        voLine:
          'Berkas tertulis Andi Amran Sulaiman, tapi ijazah hanya bertuliskan "Amran" plus variasi tahun—anehnya, penetapan pengadilannya baru terbit dua ribu dua puluh dua!',
        techniqueTitle: 'Full-Screen Berkas Arsip + Kartu Perbandingan Data',
        techniqueTags: ['Full-Screen Photo', 'PN Makassar 2022'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'MPR Nyatakan Sah & Sikap Amran',
        shortTitle: 'Dinyatakan Sah',
        start: 24.6,
        end: 31.0,
        durationLabel: '00:24 – 00:31',
        voLine:
          'Meski begitu, MPR lewat Ahmad Basarah menyatakan ijazah itu sah secara hukum, sementara Amran memilih menyerahkan teknisnya ke pihak sekolah.',
        techniqueTitle: 'Full-Screen Gedung MPR RI + Stempel SAH Secara Hukum',
        techniqueTags: ['Full-Screen Photo', 'Stempel SAH'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Pancingan Komentar "SAH / JANGGAL" & Visual Loop',
        shortTitle: 'Komentar Publik',
        start: 31.0,
        end: 37.6,
        durationLabel: '00:31 – 00:37',
        voLine:
          'Menurutmu ini murni administrasi masa lalu atau trauma kasus ijazah terulang lagi? Tulis "SAH" atau "JANGGAL" di bawah—karena publik kembali dikejutkan...',
        techniqueTitle: 'Kartu Voting SAH vs JANGGAL + Visual Loop ke Awal',
        techniqueTags: ['Voting Komentar', 'Visual Loop'],
      },
    ],
    subtitles: [
      {
        start: 2.85,
        end: 6.2,
        text: '...kejadian tak terduga saat MPR verifikasi ijazah Amran—',
      },
      {
        start: 6.2,
        end: 9.75,
        text: 'tak lama usai polemik ijazah Jokowi dan Gibran!',
      },
      {
        start: 9.85,
        end: 13.6,
        text: 'Di tengah kasus ijazah Jokowi & mundurnya Gibran,',
      },
      {
        start: 13.6,
        end: 17.35,
        text: 'MPR temukan 2 data beda di ijazah SMAN 5 Bone milik Amran!',
      },
      {
        start: 17.45,
        end: 21.0,
        text: 'Di ijazah cuma tertulis "Amran" plus variasi tahun—',
      },
      {
        start: 21.0,
        end: 24.55,
        text: 'anehnya, penetapan pengadilan baru terbit tahun 2022!',
      },
      {
        start: 24.65,
        end: 27.8,
        text: 'Meski begitu, Ahmad Basarah pastikan ijazah itu sah,',
      },
      {
        start: 27.8,
        end: 30.95,
        text: 'dan Amran serahkan teknisnya ke pihak sekolah.',
      },
      {
        start: 31.05,
        end: 34.4,
        text: 'Murni administrasi atau trauma kasus ijazah terulang?',
      },
      {
        start: 34.4,
        end: 37.55,
        text: 'Tulis "SAH" atau "JANGGAL" di bawah—karena publik kembali dikejutkan...',
      },
    ],
    soundCues: [
      { id: 'ijz-sfx-0', time: 0.12, type: 'boom' },
      { id: 'ijz-sfx-1a', time: 2.86, type: 'boom' },
      { id: 'ijz-sfx-1b', time: 6.2, type: 'stamp' },
      { id: 'ijz-sfx-2a', time: 9.86, type: 'paper_flip' },
      { id: 'ijz-sfx-2b', time: 13.6, type: 'tick' },
      { id: 'ijz-sfx-3a', time: 17.46, type: 'paper_flip' },
      { id: 'ijz-sfx-3b', time: 21.0, type: 'stamp' },
      { id: 'ijz-sfx-4a', time: 24.66, type: 'paper_flip' },
      { id: 'ijz-sfx-4b', time: 27.8, type: 'pop' },
      { id: 'ijz-sfx-5a', time: 31.06, type: 'stamp' },
      { id: 'ijz-sfx-5b', time: 36.1, type: 'whoosh' },
    ],
    customVisual: {
      palette: 'slate-news',
      bumperEmblem: 'gavel',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'IJAZAH DISOROT!',
          heroProp: 'breaking_mic',
          statLabel: 'USAI KASUS JOKOWI & GIBRAN',
          photoUrl: '/assets/news/news_amran_ijazah_liputan6.jpg',
          photoCaption: 'Tim Verifikasi MPR RI Periksa Ijazah Amran Sulaiman',
          photoCredit: 'Dokumentasi Rapat MPR RI',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: 'JOKOWI · GIBRAN?',
          heroProp: 'ijazah_triple_timeline',
          statLabel: 'JOKOWI → GIBRAN → AMRAN',
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: '2 DATA BEDA!',
          heroProp: 'gavel_law',
          overlayProp: 'ijazah_diff_overlay',
          statLabel: 'PENETAPAN PN MAKASSAR 2022',
          photoUrl: '/assets/news/news_amran_ijazah_dokumen.jpg',
          photoCaption: '"Amran" di Ijazah SMAN 5 Bone & PN 2022',
          photoCredit: 'Ilustrasi Verifikasi Dokumen',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: 'SAH HUKUM',
          heroProp: 'news_headline',
          overlayProp: 'ijazah_sah_stamp',
          statLabel: 'AHMAD BASARAH · VERIFIKASI MPR',
          photoUrl: '/assets/news/news_amran_ijazah_mpr_gedung.jpg',
          photoCaption: 'Ahmad Basarah Pastikan Ijazah Sah Secara Hukum',
          photoCredit: 'Ilustrasi Gedung MPR RI',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'SAH / JANGGAL?',
          heroProp: 'ijazah_poll_versus',
          statLabel: 'TULIS PENDAPATMU DI KOMENTAR!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
  {
    id: 'amran-menteri-saja-bersyukur-inews',
    category: 'Berita Terkini · Politik Nasional',
    name: 'Amran: Jadi Menteri Saja Saya Sudah Bersyukur',
    summary:
      'Diusulkan Presiden Prabowo ke MPR sebagai calon wakil presiden bersama Menko PMK Sugiono, Mentan Amran Sulaiman mengaku ikut takdir dan bersyukur tetap fokus urus pangan.',
    baseDuration: 36.8,
    titleOptions: [
      'Dipilih Jadi Cawapres Prabowo, Amran: Jadi Menteri Saja Sudah Bersyukur!',
      'Masuk Bursa Wapres ke MPR, Ini Jawaban Menohok Amran Sulaiman',
      'Merendah atau Kode Keras? Ini Sikap Amran Usai Tes Kesehatan Wapres!',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...kalimat mengejutkan Amran Sulaiman saat namanya dipilih Presiden Prabowo menjadi calon wakil presiden ke MPR!

Ia diusulkan bersama Menko PMK Sugiono untuk mengisi kursi wapres sisa masa jabatan, dan keduanya sudah menjalani tes kesehatan di RSPAD.

Banyak yang menduga ini sinyal kuat ia bakal melaju—tapi Amran justru bilang jadi menteri saja sudah bersyukur dan mengaku ikut pada takdir.

Ia pun menegaskan menolak melobi partai politik dan memilih tetap turun ke lapangan mengurus ketahanan pangan serta petani.

Kira-kira ini sikap tulus merendah atau kode keras sudah siap duduk di RI Dua? Tebak di kolom komentar—karena publik masih membaca makna...`,
    scriptWithTitle: `Dipilih Jadi Cawapres Prabowo, Amran: Jadi Menteri Saja Sudah Bersyukur!

Kalimat mengejutkan Amran Sulaiman saat namanya dipilih Presiden Prabowo menjadi calon wakil presiden ke MPR!

Ia diusulkan bersama Menko PMK Sugiono untuk mengisi kursi wapres sisa masa jabatan, dan keduanya sudah menjalani tes kesehatan di RSPAD.

Banyak yang menduga ini sinyal kuat ia bakal melaju—tapi Amran justru bilang jadi menteri saja sudah bersyukur dan mengaku ikut pada takdir.

Ia pun menegaskan menolak melobi partai politik dan memilih tetap turun ke lapangan mengurus ketahanan pangan serta petani.

Kira-kira ini sikap tulus merendah atau kode keras sudah siap duduk di RI Dua?`,
    loopBridgeHint:
      'Penutup "...karena publik masih membaca makna..." menyambung langsung ke pembuka "...kalimat mengejutkan Amran Sulaiman..." sekaligus visual kembali mulus ke awal.',
    publishKit: {
      ytTitleSuffix: '#Shorts #BeritaTerkini #PolitikIndonesia #AmranSulaiman',
      ytDescription: `Menteri Pertanian Andi Amran Sulaiman angkat bicara usai namanya dipilih dan diusulkan Presiden Prabowo Subianto sebagai salah satu calon wakil presiden (cawapres) ke MPR RI.

Fakta utama dalam pemberitaan:
1. Sikap Penuh Syukur: Amran menegaskan ikut pada takdirnya—menjadi menteri saja sudah bersyukur, apalagi dipercaya Presiden masuk bursa cawapres.
2. Dua Nama ke MPR: Presiden Prabowo mengusulkan Andi Amran Sulaiman dan Menko PMK Sugiono pada 23 November 2026 untuk mengisi kekosongan posisi Wapres sisa masa jabatan 2024–2029 berdasarkan prestasi dan pengabdian.
3. Verifikasi & Tes Medis: Keduanya menjalani pemeriksaan kesehatan di RSPAD Gatot Soebroto serta verifikasi faktual oleh Panitia Verifikasi Cawapres MPR RI.
4. Tolak Manuver Politik: Amran memastikan tidak melakukan lobi parpol dan tetap fokus bekerja mengurus ketahanan pangan dan petani.

Menurutmu, ini sikap tulus merendah atau sinyal kuat siap di RI-2? Tulis tebakanmu di komentar!`,
      ytTags:
        'amran sulaiman cawapres, jadi menteri saja sudah bersyukur, prabowo subianto, mpr ri, sugiono, cawapres mpr ri, rspad gatot soebroto, berita politik terkini, shorts berita',
      ytHashtags:
        '#Shorts #BeritaTerkini #AmranSulaiman #Prabowo #MPRRI #PolitikIndonesia #NewsAiStory',
      fbReelsCaption: `"Jadi menteri saja saya sudah bersyukur, apalagi dicalonkan Bapak Presiden!" 🎙️🇮🇩

Menteri Pertanian Andi Amran Sulaiman menanggapi santai usulan namanya bersama Menko PMK Sugiono sebagai cawapres ke MPR RI. Setelah tes kesehatan di RSPAD dan proses verifikasi MPR, Amran menegaskan tidak akan melobi parpol dan tetap fokus mengawal urusan pangan.

Kira-kira ini sikap tulus merendah atau kode keras sudah siap duduk di RI-2? Tebak cepat di komentar! 👇`,
      fbReelsHashtags:
        '#BeritaTerkini #PolitikNasional #AmranSulaiman #Prabowo #MPRRI #BeritaIndonesia #NewsAiStory',
      coverOverlayText: 'MERENDAH ATAU KODE KERAS?',
      pinnedComment:
        'Amran bilang jadi menteri saja sudah bersyukur & tolak lobi parpol. Menurutmu: murni merendah atau justru kandidat terkuat RI-2? Tulis di bawah! 👇',
      fbFeedPost: {
        hookAboveFold:
          '"Jadi menteri saja saya sudah bersyukur." Ini respons mengejutkan Amran Sulaiman usai dipilih Prabowo masuk bursa Cawapres ke MPR.',
        narrativeChronology: `Presiden Prabowo Subianto resmi mengusulkan dua nama kepada MPR RI pada 23 November 2026 untuk mengisi kekosongan kursi Wakil Presiden sisa masa jabatan 2024–2029: Menteri Pertanian Andi Amran Sulaiman dan Menko PMK Sugiono.

Keduanya telah menjalani rangkaian pemeriksaan kesehatan di RSPAD Gatot Soebroto serta verifikasi faktual oleh Panitia Verifikasi Cawapres MPR RI. Menanggapi pencalonannya, Amran mengaku hanya ikut pada takdir dan tidak pernah bermimpi menjadi wapres.

Ia pun menegaskan tidak akan melakukan lobi politik ke partai mana pun dan memilih tetap turun ke lapangan mengawal ketahanan pangan nasional serta nasib petani.`,
        narrativeDebate: `Sikap santai Amran yang menolak manuver politik memicu dua pembacaan berbeda di ruang publik.

Pendukung menilai rekam jejaknya menjaga produksi pangan membuatnya layak melaju tanpa perlu transaksi lobi parpol. Namun pengamat politik melihat pernyataan "cukup bersyukur jadi menteri" bisa jadi strategi komunikasi tenang sambil menunggu keputusan final MPR bersama Menko PMK Sugiono.`,
        narrativeBullets: `Ringkasan fakta bursa Cawapres MPR RI:
1. Dua kandidat diusulkan Prabowo: Andi Amran Sulaiman & Menko PMK Sugiono.
2. Tahapan berjalan: Tes kesehatan di RSPAD Gatot Soebroto & verifikasi faktual MPR.
3. Sikap Amran: Mengaku ikut takdir, tolak lobi parpol, dan tetap fokus urus ketahanan pangan.`,
        closingCta:
          'Menurut pembacaanmu, sikap Amran ini tulus merendah atau justru sinyal kuat siap duduk di kursi RI-2? Tulis pendapatmu di komentar!',
        hashtagsTopic: ['#AmranSulaiman', '#CawapresMPR', '#Sugiono', '#RSPAD'],
        hashtagsNational: ['#PolitikNasional', '#BeritaTerkini', '#PrabowoSubianto'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Breaking Politik',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Gavel Emblem',
        techniqueTags: ['News AiStory', 'Politik Nasional'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Kalimat Mengejutkan Amran ke MPR',
        shortTitle: 'Sikap Amran',
        start: 2.8,
        end: 9.2,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...kalimat mengejutkan Amran Sulaiman saat namanya dipilih Presiden Prabowo menjadi calon wakil presiden ke MPR!',
        techniqueTitle: 'Full-Screen Podium Pers MPR RI + Loop Anchor',
        techniqueTags: ['Full-Screen Photo', 'MPR RI'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Diusulkan Bersama Sugiono & Tes RSPAD',
        shortTitle: 'Amran & Sugiono',
        start: 9.2,
        end: 16.2,
        durationLabel: '00:09 – 00:16',
        voLine:
          'Ia diusulkan bersama Menko PMK Sugiono untuk mengisi kursi wapres sisa masa jabatan, dan keduanya sudah menjalani tes kesehatan di RSPAD.',
        techniqueTitle: 'Kinetic Vector Gavel & Konstitusi MPR RI',
        techniqueTags: ['Vector Icon', 'Usulan Presiden'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: 'Dugaan Sinyal Kuat vs Ikut Takdir',
        shortTitle: 'Jadi Menteri Bersyukur',
        start: 16.2,
        end: 23.4,
        durationLabel: '00:16 – 00:23',
        voLine:
          'Banyak yang menduga ini sinyal kuat ia bakal melaju—tapi Amran justru bilang jadi menteri saja sudah bersyukur dan mengaku ikut pada takdir.',
        techniqueTitle: 'Full-Screen Berkas Verifikasi MPR & RSPAD',
        techniqueTags: ['Full-Screen Photo', 'Verifikasi'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Tolak Lobi Parpol & Fokus Pangan',
        shortTitle: 'Fokus Pangan',
        start: 23.4,
        end: 30.2,
        durationLabel: '00:23 – 00:30',
        voLine:
          'Ia pun menegaskan menolak melobi partai politik dan memilih tetap turun ke lapangan mengurus ketahanan pangan serta petani.',
        techniqueTitle: 'Full-Screen Sektor Pertanian & Pan Motion',
        techniqueTags: ['Full-Screen Photo', 'Tanpa Lobi'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Tebak Sikap Amran & Visual Loop',
        shortTitle: 'Komentar Publik',
        start: 30.2,
        end: 36.8,
        durationLabel: '00:30 – 00:36',
        voLine:
          'Kira-kira ini sikap tulus merendah atau kode keras sudah siap duduk di RI Dua? Tebak di kolom komentar—karena publik masih membaca makna...',
        techniqueTitle: 'Kinetic Vector Scale + Visual Crossfade Loop ke Awal',
        techniqueTags: ['Visual Loop', 'Pancing Komentar'],
      },
    ],
    subtitles: [
      {
        start: 2.85,
        end: 6.0,
        text: '...kalimat mengejutkan Amran Sulaiman saat dipilih',
      },
      {
        start: 6.0,
        end: 9.15,
        text: 'Presiden Prabowo menjadi calon wakil presiden ke MPR!',
      },
      {
        start: 9.25,
        end: 12.7,
        text: 'Ia diusulkan bersama Menko PMK Sugiono untuk kursi wapres,',
      },
      {
        start: 12.7,
        end: 16.15,
        text: 'dan keduanya sudah jalani tes kesehatan di RSPAD.',
      },
      {
        start: 16.25,
        end: 19.8,
        text: 'Banyak yang menduga ini sinyal kuat ia bakal melaju—',
      },
      {
        start: 19.8,
        end: 23.35,
        text: 'tapi Amran bilang jadi menteri saja sudah bersyukur!',
      },
      {
        start: 23.45,
        end: 26.8,
        text: 'Ia menegaskan menolak melobi partai politik,',
      },
      {
        start: 26.8,
        end: 30.15,
        text: 'dan tetap fokus mengurus pangan serta petani.',
      },
      {
        start: 30.25,
        end: 33.5,
        text: 'Sikap tulus merendah atau kode keras siap di RI-2?',
      },
      {
        start: 33.5,
        end: 36.75,
        text: 'Tebak di komentar—karena publik masih membaca makna...',
      },
    ],
    soundCues: [
      { id: 'ain-sfx-0', time: 0.12, type: 'boom' },
      { id: 'ain-sfx-1a', time: 2.86, type: 'boom' },
      { id: 'ain-sfx-1b', time: 6.0, type: 'stamp' },
      { id: 'ain-sfx-2a', time: 9.26, type: 'paper_flip' },
      { id: 'ain-sfx-2b', time: 12.7, type: 'pop' },
      { id: 'ain-sfx-3a', time: 16.26, type: 'paper_flip' },
      { id: 'ain-sfx-3b', time: 19.8, type: 'stamp' },
      { id: 'ain-sfx-4a', time: 23.46, type: 'paper_flip' },
      { id: 'ain-sfx-4b', time: 26.8, type: 'tick' },
      { id: 'ain-sfx-5a', time: 30.26, type: 'stamp' },
      { id: 'ain-sfx-5b', time: 35.4, type: 'whoosh' },
    ],
    customVisual: {
      palette: 'slate-news',
      bumperEmblem: 'gavel',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'SUDAH BERSYUKUR!',
          heroProp: 'breaking_mic',
          statLabel: 'BURSA CAWAPRES · MPR RI',
          photoUrl: '/assets/news/news_amran_press_podium.jpg',
          photoCaption: 'Amran Sulaiman: Jadi Menteri Saja Sudah Bersyukur',
          photoCredit: 'Ilustrasi Konferensi Pers MPR RI',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: '2 KANDIDAT',
          heroProp: 'gavel_law',
          secondaryProp: 'news_headline',
          statLabel: 'AMRAN & SUGIONO · TES RSPAD',
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: 'SINYAL KUAT?',
          heroProp: 'news_headline',
          statLabel: 'VERIFIKASI FAKTUAL · SISA 2024–2029',
          photoUrl: '/assets/news/news_amran_rspad_mpr.jpg',
          photoCaption: 'Verifikasi Administratif & Tes Kesehatan Cawapres',
          photoCredit: 'Ilustrasi Verifikasi MPR & RSPAD',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: 'NO LOBI PARPOL',
          heroProp: 'chart_pulse',
          statLabel: 'IKUT TAKDIR · FOKUS PANGAN',
          photoUrl: '/assets/news/news_amran_irigasi.jpg',
          photoCaption: 'Tetap Turun Kawal Petani & Ketahanan Pangan',
          photoCredit: 'Ilustrasi Sektor Pangan',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'MERENDAH / KODE?',
          heroProp: 'scale',
          secondaryProp: 'timeline_clock',
          statLabel: 'TEBAK SIKAP AMRAN DI KOMENTAR!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
  {
    id: 'prabowo-kado-hari-guru-gaji',
    category: 'Berita Terkini · Pendidikan & Kesejahteraan',
    name: 'Kado Hari Guru: Prabowo Janji Naikkan Gaji "Nanti"',
    summary:
      'Di HGN 2026 Sentul, Prabowo memaparkan tunjangan Rp 90,85 T, 242 ribu PPPK penuh tanpa tes, target 464 ribu CPNS guru, hingga rencana naikkan gaji "nanti" saat keuangan negara menguat.',
    baseDuration: 37.4,
    titleOptions: [
      'Kado Hari Guru, Prabowo: Kita Nanti Naikkan Gaji Guru, Nanti!',
      'Tunjangan Rp 90,85 T hingga Gaji Naik "Nanti": Realistis atau PHP?',
      '464 Ribu Guru Jadi CPNS & Syarat Gaji Naik Versi Presiden Prabowo',
    ],
    defaultIncludeTitle: false,
    scriptLoop: `...kata "nanti" dari Presiden Prabowo yang langsung bikin ribuan guru menahan tepuk tangan di Hari Guru Nasional!

Sepanjang dua ribu dua puluh enam, pemerintah memang menyalurkan tunjangan sembilan puluh koma delapan lima triliun rupiah untuk guru ASN dan non-ASN.

Status kepegawaian pun dikebut: dua ratus empat puluh dua ribu PPPK paruh waktu diangkat penuh tanpa tes, plus rencana empat ratus enam puluh empat ribu CPNS.

Belum lagi diklat guru ke sembilan negara pada dua ribu dua puluh tujuh—tapi soal gaji naik lewat pantun, syaratnya masih sama: kas negara kuat dan koruptor diberantas dulu!

Apakah ini kado realistis atau sekadar janji manis yang bikin menunggu lama? Guru wajib jawab jujur di bawah—mengingat ramainya reaksi atas...`,
    scriptWithTitle: `Kado Hari Guru, Prabowo: Kita Nanti Naikkan Gaji Guru, Nanti!

Kata "nanti" dari Presiden Prabowo langsung bikin ribuan guru menahan tepuk tangan di Hari Guru Nasional 2026!

Sepanjang dua ribu dua puluh enam, pemerintah memang menyalurkan tunjangan sembilan puluh koma delapan lima triliun rupiah untuk guru ASN dan non-ASN.

Status kepegawaian pun dikebut: dua ratus empat puluh dua ribu PPPK paruh waktu diangkat penuh tanpa tes, plus rencana empat ratus enam puluh empat ribu CPNS.

Belum lagi diklat guru ke sembilan negara pada dua ribu dua puluh tujuh—tapi soal gaji naik lewat pantun, syaratnya masih sama: kas negara kuat dan koruptor diberantas dulu!

Apakah ini kado realistis atau sekadar janji manis yang bikin menunggu lama? Guru wajib jawab jujur di kolom komentar!`,
    loopBridgeHint:
      'Penutup "...mengingat ramainya reaksi atas..." menyambung langsung ke pembuka "...kata \\"nanti\\" dari Presiden Prabowo yang langsung bikin ribuan guru menahan tepuk tangan!" sekaligus visual kembali mulus ke awal.',
    publishKit: {
      ytTitleSuffix: '#Shorts #HariGuruNasional #Prabowo #GajiGuru',
      ytDescription: `Presiden Prabowo Subianto menyampaikan sejumlah kado kebijakan sekaligus catatan soal kenaikan gaji guru pada Puncak Peringatan Hari Guru Nasional (HGN) 2026 di SICC Sentul, Kabupaten Bogor (26/11/2026).

Ringkasan fakta dari pidato Presiden Prabowo:
1. Soal Kenaikan Gaji "Nanti": Lewat pantun penutup, Prabowo menyebut "saatnya nanti kita naikkan gaji guru, nanti"—yang diprioritaskan bersama tenaga kesehatan apabila pengelolaan sumber daya, pemberantasan korupsi, dan keuangan negara makin kuat.
2. Tunjangan Rp 90,85 Triliun (Jan–Nov 2026): Terdiri atas Rp 70,64 triliun untuk guru ASN dan Rp 20,21 triliun bagi 916.075 guru non-ASN.
3. Kepastian Status Kepegawaian: 242.482 guru PPPK paruh waktu diangkat penuh waktu tanpa tes, 1.777.758 guru PPPK diberi akses formasi khusus CPNS, serta rencana 464.856 CPNS guru periode 2027–2029.
4. Pelatihan Luar Negeri 2027: Pengiriman guru ke 9 negara (Kanada, Inggris, Tiongkok, India, Maroko, Thailand, Filipina, Malaysia, dan Rusia).

Menurut Bapak/Ibu guru, ini kado realistis atau janji yang masih bikin menunggu? Jawab jujur di komentar!`,
      ytTags:
        'kado hari guru prabowo, naikkan gaji guru nanti, pidato prabowo guru, hari guru nasional 2026, tunjangan guru 90 triliun, pppk guru penuh waktu, cpns guru 2027, berita terkini, shorts berita',
      ytHashtags:
        '#Shorts #HariGuruNasional #Prabowo #GajiGuru #BeritaPendidikan #GuruIndonesia #NewsAiStory',
      fbReelsCaption: `Ramai soal kutipan Presiden Prabowo di Hari Guru Nasional 2026: "Saatnya nanti kita naikkan gaji guru, nanti!" 🇮🇩📚

Di SICC Sentul (26/11/2026), pemerintah memaparkan tunjangan Rp 90,85 triliun, pengangkatan 242 ribu PPPK tanpa tes, target 464 ribu CPNS guru, hingga diklat ke 9 negara—tapi kenaikan gaji tetap menunggu kas negara kuat dan koruptor diberantas.

Menurutmu ini kado realistis atau janji manis yang masih bikin menunggu lama? Guru wajib komen di bawah! 👇`,
      fbReelsHashtags:
        '#HariGuruNasional #Prabowo #GajiGuru #GuruIndonesia #BeritaTerkini #PendidikanIndonesia #NewsAiStory',
      coverOverlayText: 'REALISTIS ATAU PHP?',
      pinnedComment:
        'Dari tunjangan Rp 90,85 T hingga gaji naik "nanti" tunggu kas kuat—menurut Bapak/Ibu guru, ini kado realistis atau sekadar janji manis? Jawab jujur di bawah! 👇',
      fbFeedPost: {
        hookAboveFold:
          'Ribuan guru terdiam sejenak saat Presiden Prabowo menyebut kata "nanti" soal kenaikan gaji di Hari Guru Nasional 2026 Sentul.',
        narrativeChronology: `Pada Puncak Peringatan Hari Guru Nasional 2026 di SICC Sentul, Kabupaten Bogor (26 November 2026), Presiden Prabowo Subianto memaparkan sejumlah capaian sekaligus rencana kesejahteraan pendidik Indonesia.

Sepanjang Januari hingga November 2026, pemerintah telah menyalurkan tunjangan guru sebesar Rp 90,85 triliun—terdiri atas Rp 70,64 triliun untuk guru ASN dan Rp 20,21 triliun bagi 916.075 guru non-ASN. Selain itu, 242.482 guru PPPK paruh waktu diangkat penuh tanpa tes, serta disiapkan rencana formasi 464.856 CPNS guru periode 2027–2029.

Pemerintah juga merencanakan pengiriman diklat guru ke 9 negara pada 2027 (Kanada, Inggris, Tiongkok, India, Maroko, Thailand, Filipina, Malaysia, dan Rusia). Namun pada pantun penutup, Prabowo menegaskan kenaikan gaji guru diprioritaskan "nanti" apabila kas negara makin kuat dan pemberantasan korupsi berhasil.`,
        narrativeDebate: `Bagi sebagian kalangan, penyaluran tunjangan Rp 90,85 triliun dan pengangkatan ratusan ribu PPPK tanpa tes adalah bukti nyata perhatian pemerintah terhadap kepastian status guru.

Namun di kalangan tenaga pendidik, penekanan kata "nanti" dalam pantun kenaikan gaji kembali memantik diskusi: apakah penguatan kas dan pemberantasan korupsi bisa segera terwujud dalam waktu dekat, atau para guru masih harus bersabar menunggu lebih lama lagi?`,
        narrativeBullets: `Rangkuman Kado HGN 2026 dari Pidato Presiden Prabowo (SICC Sentul):
1. Tunjangan Rp 90,85 T (Jan–Nov 2026): Rp 70,64 T guru ASN & Rp 20,21 T untuk 916.075 non-ASN.
2. Kepastian status: 242.482 PPPK penuh tanpa tes + target 464.856 CPNS guru (2027–2029).
3. Diklat 2027 ke 9 negara: Inggris, Tiongkok, Kanada, Rusia, India, Maroko, Thailand, Filipina, Malaysia.
4. Kenaikan gaji "nanti": Menunggu kas negara kuat & koruptor diberantas.`,
        closingCta:
          'Khusus Bapak/Ibu guru dan pemerhati pendidikan: menurutmu ini kado realistis atau sekadar janji manis yang masih bikin menunggu? Jawab jujur di komentar!',
        hashtagsTopic: ['#HariGuruNasional2026', '#GajiGuru', '#PPPKGuru', '#TunjanganGuru'],
        hashtagsNational: ['#PendidikanIndonesia', '#BeritaTerkini', '#GuruIndonesia'],
        hashtagsBrand: ['#NewsAiStory'],
      },
    },
    scenes: [
      {
        id: 'title',
        index: '00',
        title: 'Bumper Judul Kado Hari Guru',
        shortTitle: 'Judul Pembuka',
        start: 0,
        end: 2.8,
        durationLabel: '00:00 – 00:02',
        voLine: 'Pembacaan judul berita pilihan (opsional)',
        techniqueTitle: 'News AiStory Breaking Card & Gavel Emblem',
        techniqueTags: ['News AiStory', 'HGN 2026'],
      },
      {
        id: 'scene-01',
        index: '01',
        title: 'Hook: Kata "Nanti" Naikkan Gaji Guru',
        shortTitle: 'Gaji Guru "Nanti"',
        start: 2.8,
        end: 9.4,
        durationLabel: '00:02 – 00:09',
        voLine:
          '...kata "nanti" dari Presiden Prabowo yang langsung bikin ribuan guru menahan tepuk tangan di Hari Guru Nasional!',
        techniqueTitle: 'Full-Screen Foto Pidato HGN 2026 + Loop Anchor',
        techniqueTags: ['Full-Screen Photo', 'Hook Komentar'],
      },
      {
        id: 'scene-02',
        index: '02',
        title: 'Tunjangan Rp 90,85 T untuk ASN & Non-ASN',
        shortTitle: 'Tunjangan Rp 90,85 T',
        start: 9.4,
        end: 16.6,
        durationLabel: '00:09 – 00:16',
        voLine:
          'Sepanjang dua ribu dua puluh enam, pemerintah memang menyalurkan tunjangan sembilan puluh koma delapan lima triliun rupiah untuk guru ASN dan non-ASN.',
        techniqueTitle: 'Grafik Batang Tunjangan ASN & Non-ASN Rp 90,85 T',
        techniqueTags: ['Infografis Anggaran', 'ASN & Non-ASN'],
      },
      {
        id: 'scene-03',
        index: '03',
        title: '242 Ribu PPPK Penuh & Target 464 Ribu CPNS',
        shortTitle: 'Status PPPK & CPNS',
        start: 16.6,
        end: 23.8,
        durationLabel: '00:16 – 00:23',
        voLine:
          'Status kepegawaian pun dikebut: dua ratus empat puluh dua ribu PPPK paruh waktu diangkat penuh tanpa tes, plus rencana empat ratus enam puluh empat ribu CPNS.',
        techniqueTitle: 'Full-Screen Foto Guru Nusantara + Pan Motion',
        techniqueTags: ['Full-Screen Photo', 'PPPK & CPNS'],
      },
      {
        id: 'scene-04',
        index: '04',
        title: 'Diklat 9 Negara vs Syarat Kas Kuat',
        shortTitle: 'Diklat & Syarat Gaji',
        start: 23.8,
        end: 30.6,
        durationLabel: '00:23 – 00:30',
        voLine:
          'Belum lagi diklat guru ke sembilan negara pada dua ribu dua puluh tujuh—tapi soal gaji naik lewat pantun, syaratnya masih sama: kas negara kuat dan koruptor diberantas dulu!',
        techniqueTitle: 'Overlay Bendera 9 Negara Diklat + Kartu Syarat Gaji Naik',
        techniqueTags: ['9 Bendera Negara', 'Diklat 2027'],
      },
      {
        id: 'scene-05',
        index: '05',
        title: 'Pancingan Komentar Guru & Visual Loop',
        shortTitle: 'Komentar Guru',
        start: 30.6,
        end: 37.4,
        durationLabel: '00:30 – 00:37',
        voLine:
          'Apakah ini kado realistis atau sekadar janji manis yang bikin menunggu lama? Guru wajib jawab jujur di bawah—mengingat ramainya reaksi atas...',
        techniqueTitle: 'Kartu Voting Realistis vs Janji Manis + Visual Loop ke Awal',
        techniqueTags: ['Voting Komentar', 'Visual Loop'],
      },
    ],
    subtitles: [
      {
        start: 2.85,
        end: 6.1,
        text: '...kata "nanti" dari Presiden Prabowo yang bikin ribuan guru',
      },
      {
        start: 6.1,
        end: 9.35,
        text: 'menahan tepuk tangan di Hari Guru Nasional!',
      },
      {
        start: 9.45,
        end: 13.0,
        text: 'Sepanjang 2026, pemerintah salurkan Rp 90,85 triliun',
      },
      {
        start: 13.0,
        end: 16.55,
        text: 'untuk tunjangan guru ASN dan non-ASN.',
      },
      {
        start: 16.65,
        end: 20.2,
        text: '242 ribu PPPK paruh waktu diangkat penuh tanpa tes,',
      },
      {
        start: 20.2,
        end: 23.75,
        text: 'plus rencana 464 ribu formasi CPNS guru.',
      },
      {
        start: 23.85,
        end: 27.1,
        text: 'Belum lagi diklat 9 negara—tapi soal gaji naik:',
      },
      {
        start: 27.1,
        end: 30.55,
        text: 'syaratnya kas negara kuat & koruptor diberantas dulu!',
      },
      {
        start: 30.65,
        end: 34.0,
        text: 'Kado realistis atau sekadar janji manis?',
      },
      {
        start: 34.0,
        end: 37.35,
        text: 'Guru wajib jawab jujur—mengingat ramainya reaksi atas...',
      },
    ],
    soundCues: [
      { id: 'kado-sfx-0', time: 0.12, type: 'boom' },
      { id: 'kado-sfx-1a', time: 2.86, type: 'boom' },
      { id: 'kado-sfx-1b', time: 6.1, type: 'stamp' },
      { id: 'kado-sfx-2a', time: 9.46, type: 'paper_flip' },
      { id: 'kado-sfx-2b', time: 13.0, type: 'coin_chime' },
      { id: 'kado-sfx-3a', time: 16.66, type: 'paper_flip' },
      { id: 'kado-sfx-3b', time: 20.2, type: 'pop' },
      { id: 'kado-sfx-4a', time: 23.86, type: 'paper_flip' },
      { id: 'kado-sfx-4b', time: 27.1, type: 'sparkle' },
      { id: 'kado-sfx-5a', time: 30.66, type: 'stamp' },
      { id: 'kado-sfx-5b', time: 36.0, type: 'whoosh' },
    ],
    customVisual: {
      palette: 'slate-news',
      bumperEmblem: 'gavel',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      scenes: [
        {
          sceneIndex: 1,
          headlineBadge: 'KATA "NANTI"?!',
          heroProp: 'breaking_mic',
          statLabel: 'RIBUAN GURU TAHAN TEPUK TANGAN',
          photoUrl: '/assets/news/news_hgn_ceremony_hall.jpg',
          photoCaption: 'Guru Menahan Tepuk Tangan Dengar Kata "Nanti"',
          photoCredit: 'Ilustrasi Pidato Kenegaraan HGN 2026',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 2,
          headlineBadge: 'RP 90,85 TRILIUN',
          heroProp: 'guru_allowance_stats',
          statLabel: 'ASN RP 70,64 T · NON-ASN RP 20,21 T',
          layoutMode: 'vector-hero',
        },
        {
          sceneIndex: 3,
          headlineBadge: '242 RB PPPK!',
          heroProp: 'news_headline',
          statLabel: 'PENUH TANPA TES · TARGET 464 RB CPNS',
          photoUrl: '/assets/news/news_hgn_guru_indo.jpg',
          photoCaption: '242 Ribu PPPK Penuh & Rencana 464 Ribu CPNS',
          photoCredit: 'Ilustrasi Pendidik Indonesia',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 4,
          headlineBadge: 'DIKLAT 9 NEGARA',
          heroProp: 'compass',
          overlayProp: 'diklat_9_countries',
          statLabel: 'DIKLAT 2027 & SYARAT KAS KUAT',
          photoUrl: '/assets/news/news_hgn_diklat_global.jpg',
          photoCaption: '9 Negara Diklat Guru & Syarat Kenaikan Gaji',
          photoCredit: 'Ilustrasi Diklat Global',
          layoutMode: 'photo-hero',
        },
        {
          sceneIndex: 5,
          headlineBadge: 'REALISTIS / PHP?',
          heroProp: 'guru_poll_versus',
          statLabel: 'GURU WAJIB JAWAB JUJUR DI BAWAH!',
          layoutMode: 'vector-hero',
        },
      ],
    },
  },
];
