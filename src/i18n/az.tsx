// Azerbaijani site text. Mirrors en.tsx key for key.
// Brand and proper names stay as they are: Massive Dreamers, Mind Your Stay,
// Safe Haven, character names.

import type { Dictionary } from './en';

export const az: Dictionary = {
  nav: {
    games: 'Oyunlar',
    news: 'Xəbərlər',
    about: 'Haqqımızda',
    aboutUs: 'Haqqımızda',
    contact: 'Əlaqə',
    wishlist: 'Wishlist',
    language: 'Dil',
  },

  common: {
    sending: 'Göndərilir',
    comingSoon: 'Tezliklə',
    projectX: 'Layihə XXX',
    read: 'Oxu',
    emailAddress: 'E-poçt ünvanı',
    allDispatches: 'Bütün yazılar',
    dispatchesTitle: 'Studiyadan xəbərlər.',
  },

  signup: {
    success: 'Siyahıdasınız.',
    invalid: 'Bu e-poçt ünvanı düzgün görünmür.',
    error: 'Nəsə xəta baş verdi. Zəhmət olmasa, yenidən cəhd edin.',
  },

  footer: {
    desc: 'Atmosferli, hekayə yönümlü və oyunçunun seçimlərinə dərin önəm verən macəra oyunları yaradan müstəqil oyun studiyası.',
    studio: 'Studiya',
    community: 'İcma',
    legal: 'Hüquqi',
    support: 'Dəstək',
    privacy: 'Məxfilik və Şərtlər',
    rights: 'Bütün hüquqlar qorunur.',
  },

  notFound: {
    meta: <>Tapılmadı &nbsp;·&nbsp; Xəta 404</>,
    copy: 'Qeydiyyat kitabında belə bir otaq yoxdur.',
    back: 'Lobbiyə qayıt',
  },

  categories: {
    announcement: 'Elan',
    devlog: 'Devloq',
    design: 'Dizayn gündəliyi',
    tech: 'Texnologiya',
  },

  home: {
    heroWelcome: ['Xoş', 'gəlmisiniz'],
    heroDesc: 'Biz xəyalları reallığa çevirməyə çalışan, Azərbaycandan olan indie studiyayıq.',
    seeGames: 'Oyunlarımıza baxın',
    aboutStudio: 'Studiya haqqında',
    scroll: 'Aşağı',
    promoLabel: 'Yeni oyun elanı',
    dismiss: 'Bağla',
    slateTitle: 'Qurduğumuz üç dünya.',
    fullSlate: 'Bütün layihələr',
    manifesto: [
      'Oyunlar bəşər tarixinin',
      'ən güclü hekayə vasitəsidir.',
      'Onların çoxu özünü buna uyğun aparmaqdan imtina edir.',
    ],
    pillars: [
      {
        title: 'Dərin hekayə',
        body: 'İncə dialoqlar, mənəvi cəhətdən çətin qərarlar, asan cavabı olmayan hekayələr.',
      },
      {
        title: 'Əl əməyi ilə qurulan dünyalar',
        body: 'Hər dəhliz, otaq və sənəd müəllif işidir. Prosedur doldurma yoxdur.',
      },
      {
        title: 'Nəticəsi olan seçimlər',
        body: 'Seçimlər iz qoyur. Dünya nə etdiyinizi və nədən imtina etdiyinizi xatırlayır.',
      },
    ],
    readManifesto: 'Manifesti oxuyun',
    trailerTitle: <>Mind Your Stay &mdash; ilk təqdimat.</>,
    trailerDesc: 'Atmosferli gərginlik, incə işlənmiş piksel-art və yaddaqalan orijinal musiqi.',
    watchTrailer: 'Treylerə baxın',
    trailerLabel: 'Mind Your Stay treyleri',
    closeTrailer: 'Treyleri bağla',
    signupTitle: 'Studiyadan sakit qeydlər — birbaşa poçt qutunuzda.',
    signupDesc: 'Devloqlar, elanlar, pleytest dəvətləri. Hay-küysüz, cədvəlsiz.',
    subscribe: 'Abunə ol',
    subscribed: 'Abunə oldunuz',
  },

  games: {
    title: 'Hazırladığımız oyunlar.',
    subtitle:
      'Kiçik, sıx, əl əməyi ilə. Biri hazırlanır, ikisi planlaşdırılır — hamısı bitirdiyi oyunları unutmayan oyunçular üçündür.',
    underWraps: <>Layihə XXX &middot; təfərrüatlar hələlik sirr olaraq qalır</>,
    explore: 'Mind Your Stay ilə tanış olun',
    pending: 'Elan gözlənilir',
  },

  about: {
    heroLines: [
      'Biz dünyaları',
      'bitirilmək üçün yox,',
      'hiss edilmək, xatırlanmaq',
      'və titrlər bitəndən çox sonra da',
      'müzakirə edilmək üçün qururuq.',
    ],
    studioLabel: 'Studiya',
    narrative: [
      <>
        Massive Dreamers Azərbaycanın Bakı şəhərində yerləşən müstəqil studiyadır. Bizi ortaq
        bir inam bir araya gətirib: video oyunlar bəşər tarixinin ən güclü hekayə vasitəsidir
        və onların çoxu özünü buna uyğun aparmaqdan imtina edir.
      </>,
      <>
        Nəhəng, amma dayaz açıq dünyalar əvəzinə biz sıx, mənalı, əl əməyi ilə yaradılmış
        dünyalar qururuq. İlk layihəmiz <strong>Mind Your Stay</strong> oyunçunu siyasi
        qarışıqlığın, mənəvi qeyri-müəyyənliyin və dərin personaj psixologiyasının qaynadığı
        bir qazana &mdash; sizi izləyən bir otelə salır.
      </>,
      <>
        Biz kiçik komandayıq. Bu, ambisiyamızın məhdudiyyəti deyil; ambisiyamızın forması
        məhz belədir.
      </>,
    ],
    pillarsHeading: 'Studiya nə üçün var.',
    pillars: [
      {
        title: 'Dərin hekayə',
        body: 'İncə dialoqlar, mənəvi cəhətdən çətin qərarlar, asan cavabı olmayan hekayələr. Biz sətiraltı mənanı oxuyan oyunçular üçün yazırıq.',
      },
      {
        title: 'Əl əməyi ilə qurulan dünyalar',
        body: 'Hər dəhliz, otaq və sənəd müəllif işidir. Biz prosedur generasiya ilə yaradılan genişlikdənsə, mühit vasitəsilə danışılan sıx hekayəni üstün tuturuq.',
      },
      {
        title: 'Nəticəsi olan seçimlər',
        body: 'Seçimlər iz qoyur. Dialoq, idarəetmə, kiçik tərəddüdlər — hər biri dünyanın yadda saxladığı yeni bir qol yaradır.',
      },
    ],
  },

  contact: {
    hello: 'Salam deyin.',
    subtitle: 'Mətbuat, nəşriyyat, pleytest və ya sadəcə bir məktub. Hamısını oxuyuruq.',
    formTitle: 'Və ya mesaj göndərin.',
    formDesc: 'Formu doldurun, bir neçə gün ərzində cavab verəcəyik.',
    name: 'Ad',
    namePlaceholder: 'Adınız',
    email: 'E-poçt',
    inquiry: 'Müraciət növü',
    inquiries: {
      general: 'Ümumi',
      press: 'Mətbuat və media',
      publishing: 'Nəşriyyat və əməkdaşlıq',
      playtest: 'Pleytest',
      careers: 'Karyera',
    },
    message: 'Mesaj',
    messagePlaceholder: 'Nə barədə yazmaq istəyirsiniz?',
    send: 'Göndər',
    sent: 'Göndərildi',
    success: 'Təşəkkür edirik. Sizinlə əlaqə saxlayacağıq.',
    error: 'Nəsə xəta baş verdi. Zəhmət olmasa, bizə e-poçtla yazın:',
  },

  news: {
    subtitle:
      'Massive Dreamers-dən hazırlanma prosesi haqqında yazılar, elanlar və dizayn gündəlikləri.',
    filterLabel: 'Yazıları filtrlə',
    filters: {
      all: 'Hamısı',
      announcement: 'Elanlar',
      devlog: 'Devloqlar',
      design: 'Dizayn gündəlikləri',
      tech: 'Texnologiya',
    },
  },

  article: {
    defaultSignoff: 'Hörmətlə,',
    wishlistCta: 'Mind Your Stay-i Steam-də wishlist-ə əlavə edin',
    untranslated: 'Bu yazı hələlik yalnız ingilis dilindədir.',
  },

  links: {
    meta: <>2027-də &nbsp;·&nbsp; PC</>,
    copy: 'Güclənən inqilab dövründə Safe Haven otelində cərəyan edən nuar hekayə RPG-si.',
    aboutGame: 'Oyun haqqında',
    followLabel: 'İzlə',
    followTitle: 'Studiyanı izləyin',
    studio: 'Studiya',
    website: 'Vebsayt',
    allGames: 'Bütün oyunlar',
    allGamesDetail: 'Studiyanın layihələri',
    newsDetail: 'Hazırlanma prosesindən qeydlər',
    email: 'E-poçt',
    footer: 'Bakıdan müstəqil studiya.',
  },

  steamCard: {
    title: (
      <>
        Mind Your Stay <span>Steam-də</span>
      </>
    ),
    copy: 'Safe Haven müharibənin ortasında qalmış bir oteldir, siz isə onun resepsionistisiniz. Qonaqları qəbul edin, onlara otaq verin, sirlərini üzə çıxarın və onları qoruyun.',
    status: 'Tezliklə',
    button: 'Wishlist-ə əlavə et',
  },

  game: {
    heroSubtitle:
      'Papers, Please və Disco Elysium oyunlarının mexanikalarından və hekayəçiliyindən güclü şəkildə ilhamlanan indie point & click oyunu.',
    addToWishlist: 'Wishlist-ə əlavə et',
    watchTrailer: 'Treylerə bax',

    storyTitle: (
      <>
        İntiqam
        <br />
        <span className="highlight-orange">beş yüz</span> il
        <br />
        gözləyə bilərmi?
      </>
    ),
    storyBody: [
      'Bu oyunda siz yerli əhalinin işğalçıları öz torpaqlarından qovmaq üçün başladığı inqilabın şahidi olacaqsınız. Bəs onlar inqilaba başlamaq üçün niyə beş yüz il gözlədilər? Bunu nəsillər boyu planlaşdırıblar, yoxsa bu, sadəcə işğalçıların artan zorakılığına reaksiya idi?',
      'Hekayənin bir parçası olun, hər iki tərəfi dinləyin və bütün bunların arxasındakı həqiqəti üzə çıxarmağa çalışın.',
    ],

    worldTitle: (
      <>
        Oyun nə <span className="highlight-orange">haqqındadır</span>
      </>
    ),
    worldBody: [
      'Safe Haven-in qonaqları ilə söhbət edin - bu otel böyüməkdə olan inqilabın düz yanında yerləşir.',
      'Hekayədə öz yolunuzu seçin, oteli idarə edin və tarix, siyasət və dramla dolu bir dünyanı yaşayın.',
    ],
    worldCards: [
      {
        category: 'Seçimlər',
        title: 'Öz yolunuzu seçin',
        desc: 'Qərarlarınız önəmlidir: şaxələnən dialoq seçimləri ilə hekayədə öz yolunuzu seçin.',
      },
      {
        category: 'Simulyasiya',
        title: 'Oteli idarə edin',
        desc: 'Qızğın inqilabın ortasında bu oteli idarə edin. Qonaqları yerləşdirin, pul qazanın və otaqları təkmilləşdirin.',
      },
      {
        category: 'Hekayə',
        title: 'Zəngin dünyanı yaşayın',
        desc: 'Qonaqlarınızla danışın, onların hekayələrini öyrənin və dram, siyasət və müharibə ilə dolu bu zəngin dünyanı yaşayın.',
      },
    ],

    castTitle: 'Safe Haven-in personajları',
    cast: [
      {
        role: 'Peşəkar müşayiətçi',
        desc: 'Sara Walker “peşəkar müşayiətçidir”. Yadların ucsuz-bucaqsız okeanında itmiş bir ruh.',
      },
      {
        role: 'Əvvəlki resepsionist',
        desc: 'Safe Haven-in itkin düşmüş əvvəlki resepsionisti. Onun yoxa çıxması daha dərin bir hekayə ilə bağlı ola bilərmi? Bunu zaman göstərəcək.',
      },
      {
        role: 'Xeyriyyəçi',
        desc: 'Bu adamın tanışları çoxdur. Üstəlik, deyəsən, əsl xeyriyyəçidir. Bəs bu görüntünün arxasında başqa nəsə varmı…',
      },
    ],

    trailer: {
      play: 'Treyleri oynat',
      playKey: 'Oynat (k)',
      pauseKey: 'Fasilə (k)',
      playShort: 'Oynat',
      pauseShort: 'Fasilə',
      mute: 'Səsi bağla',
      unmute: 'Səsi aç',
      fullscreen: 'Tam ekran',
      exitFullscreen: 'Tam ekrandan çıx',
      miniTitle: 'MIND YOUR STAY — RƏSMİ TREYLER',
      expand: 'Tam görünüşə qaytar',
      close: 'Bağla',
    },

    releaseTag: 'Tezliklə PC-də',
    wishlistNow: 'Wishlist-ə əlavə et',
    getNotified: 'Xəbərdar ol',
    notifyTitle: 'İlk bilən siz olun',
    notifyDesc: (
      <>
        <strong>Mind Your Stay</strong> rəsmi olaraq çıxan kimi xəbər almaq üçün e-poçtunuzla
        abunə olun.
      </>
    ),
    emailPlaceholder: 'E-poçtunuzu daxil edin',
    notifySending: 'Göndərilir...',
    notifyMe: 'Mənə xəbər ver',
    notifySuccessTitle: 'Siyahıdasınız!',
    notifySuccessDesc: 'Safe Haven 2027-ci ildə qapılarını açan kimi ilk siz biləcəksiniz.',

    ctaBgAlt: 'Şəhər binaları',
    ctaText: 'Siyahıya qoşulun və bu dünyanın bir parçası olun.',
    ctaButton: 'Xəbərdar qalın',
  },
};
