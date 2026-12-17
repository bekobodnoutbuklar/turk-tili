export const GRAMMAR_TOPICS = {
  A1: [
    {
      id: "g1",
      title: { uz: "Alifbo va taloqqin", tr: "Alfabe ve Telaffuz", en: "Alphabet and Pronunciation" },
      level: "A1" as const,
      explanation: {
        uz: "Turk tilida 29 ta harf bor. Ularning biri-biridan farqi taloqqinida. Ç, Ğ, I, İ, Ö, Ş, Ü harflariga xususiyat berilgan.",
        tr: "Türkçe'de 29 harf vardır. Harfinin farklı telaffuz özellikleri var. Ç, Ğ, I, İ, Ö, Ş, Ü harfleri özel.",
        en: "Turkish has 29 letters. Ç, Ğ, I, İ, Ö, Ş, Ü have special pronunciation rules.",
      },
      formation: { uz: "Harflar katta (A) va kichik (a) shaklda bo'lishi mumkin.", tr: "Harfler büyük (A) ve küçük (a) şeklinde olabilir.", en: "Letters can be uppercase (A) or lowercase (a)." },
      examples: [
        { turkish: "Merhaba", translation: { uz: "Salom", en: "Hello" } },
        { turkish: "Çay", translation: { uz: "Choy", en: "Tea" } },
      ],
      commonMistakes: { uz: "I va İ harflarini ayrimaslik.", tr: "I ve İ harflerini ayırt etmemek.", en: "Confusing I and İ." },
      practice: [
        { question: { uz: "Merhaba so'zi nima deb tarjima qilinadi?", tr: "Merhaba ne demek?", en: "What does Merhaba mean?" }, correctAnswer: "Salom", options: ["Salom", "Xayr", "Rahmat", "Ha"] },
      ],
    },
    {
      id: "g2",
      title: { uz: "Shaxslik zamonlari", tr: "Kişisel Zamirler", en: "Personal Pronouns" },
      level: "A1" as const,
      explanation: {
        uz: "Ben - men, Sen - sen, O - u, Biz - biz, Siz - siz, Onlar - ular.",
        tr: "Ben, Sen, O, Biz, Siz, Onlar.",
        en: "I, you, he/she/it, we, you (plural), they.",
      },
      examples: [
        { turkish: "Ben öğrenciyim.", translation: { uz: "Men o'quvchiman.", en: "I am a student." } },
        { turkish: "Onlar mutlu.", translation: { uz: "Ular xursand.", en: "They are happy." } },
      ],
      commonMistakes: { uz: "O - u (uchun/uning) ayirmaslik.", tr: "O (o, onun) karıştırmak.", en: "Confusing O forms." },
      practice: [
        { question: { uz: "'Men' turk tilida nima?", tr: "'Men' Türkçe'de ne?", en: "What is 'Men' in Turkish?" }, correctAnswer: "Ben", options: ["Ben", "Sen", "O", "Biz"] },
      ],
    },
    {
      id: "g3",
      title: { uz: "To'g'ri turlash (olish)", tr: "Olma Yapısı (To Be)", en: "To Be Structures" },
      level: "A1" as const,
      explanation: {
        uz: "Turk tilida 'bolmoq' feoli yozilmaydi, lekin qo'shimchalarga aylantiriladi: -Im, -Im, -Dir, -Imiz, -Siniz, -Lar.",
        tr: "Türkçe'de 'olmak' fiili yazılmaz, eki takılır: -Im, -Im, -Dir, -Imiz, -Siniz, -Lar.",
        en: "In Turkish 'to be' is not written, it becomes a suffix: -Im, -Im, -Dir, -Imiz, -Siniz, -Lar.",
      },
      examples: [
        { turkish: "Ben iyiyim.", translation: { uz: "Men yaxshiman.", en: "I am fine." } },
        { turkish: "O öğretmendir.", translation: { uz: "U o'qituvchi.", en: "He is a teacher." } },
      ],
      commonMistakes: { uz: "Qo'shimchani noto'g'ri tanlash.", tr: "Eki yanlış seçmek.", en: "Choosing wrong suffix." },
      practice: [
        { question: { uz: "O shifokor. Turk tilida: O doktor...?", tr: "O bir doktor. Türkçe: O doktor...?", en: "He is a doctor. Turkish: O doktor...?" }, correctAnswer: "dir", options: ["im", "dir", "siniz", "lar"] },
      ],
    },
    {
      id: "g4",
      title: { uz: "Ko'plik qo'shimchasi", tr: "Çoğluk Eki", en: "Plural Suffixes" },
      level: "A1" as const,
      explanation: {
        uz: "Ko'plik uchun -lar / -ler qo'shimchasi ishlatilidir.",
        tr: "Çoğluk için -lar / -ler eki kullanılır.",
        en: "For plural, -lar / -ler suffix is used.",
      },
      examples: [
        { turkish: "kitaplar", translation: { uz: "kitoblar", en: "books" } },
        { turkish: "evler", translation: { uz: "uylar", en: "houses" } },
      ],
      commonMistakes: { uz: "Har armoniyasi qoidasi unutilish.", tr: "Ülkem uyumu unutmak.", en: "Forgetting vowel harmony." },
      practice: [
        { question: { uz: "Kitap -> ?", tr: "Kitap -> ?", en: "Book -> ?" }, correctAnswer: "kitaplar", options: ["kitaplar", "kitaplar", "kitaplar", "kitaplar"] },
      ],
    },
    {
      id: "g5",
      title: { uz: "Savol belgisi", tr: "Soru Sıfızı (mı/mi/mu/mü)", en: "Question Particle" },
      level: "A1" as const,
      explanation: {
        uz: "Savol belgisi -mı / -mi / -mu / -mü yozilishi har armoniyasiga bog'langan.",
        tr: "Soru ekleri -mı / -mi / -mu / -mü ünlü uyumuna göre yazılır.",
        en: "Question particle -mı/-mi/-mu/-mü follows vowel harmony.",
      },
      examples: [
        { turkish: "Sen öğrenci misin?", translation: { uz: "Sen o'quvchisizmi?", en: "Are you a student?" } },
      ],
      commonMistakes: { uz: "Savol belgisini ajratmaslik.", tr: "Soru ekini ayırmamak.", en: "Not separating question particle." },
      practice: [
        { question: { uz: "O doktor mu?", tr: "O doktor mu?", en: "Is he a doctor?" }, correctAnswer: "Evet", options: ["Evet", "Hayır", "Belki", "Bilmiyorum"] },
      ],
    },
  ],
  A2: [
    {
      id: "g6",
      title: { uz: "O'tgan zamon", tr: "Geçmiş Zaman", en: "Past Tense" },
      level: "A2" as const,
      explanation: {
        uz: "O'tgan zamon uchun -dİ / -dI qo'shimchasi ishlatiladi.",
        tr: "Geçmiş zaman için -dİ / -dI eki kullanılır.",
        en: "For past tense, -dİ / -dI suffix is used.",
      },
      examples: [
        { turkish: "Ben yeme oldum.", translation: { uz: "Men ovqat ye'dim.", en: "I ate food." } },
      ],
      commonMistakes: { uz: "d/t unvoqni tanlashda xato.", tr: "d/t yumuşaklık karışıklığı.", en: "Confusing d/t softening." },
      practice: [
        { question: { uz: "Ye'maq -> O'tgan zamon?", tr: "Yeşmek -> Geçmiş zaman?", en: "Eat -> Past tense?" }, correctAnswer: "yedi", options: ["yedi", "yer", "yecek", "yiyecek"] },
      ],
    },
    {
      id: "g7",
      title: { uz: "Kelajak zamon", tr: "Gelecek Zaman", en: "Future Tense" },
      level: "A2" as const,
      explanation: {
        uz: "Kelajak zamon için -AcAK / -ecek qo'shimchasi ishlatiladi.",
        tr: "Gelecek zaman için -AcAK / -ecek eki kullanılır.",
        en: "For future tense, -AcAK / -ecek suffix is used.",
      },
      examples: [
        { turkish: "Ben okula gideceğim.", translation: { uz: "Men maktabga kiraman.", en: "I will go to school." } },
      ],
      commonMistakes: { uz: "e/a tanlovda xato.", tr: "e/a seçimi karışıklığı.", en: "Confusion in e/a choice." },
      practice: [
        { question: { uz: "Kelajak: O keladi?", tr: "Gelecek: O gelecek?", en: "Future: He will come?" }, correctAnswer: "gelecek", options: ["geliyor", "geldi", "gelecek", "gelir"] },
      ],
    },
  ],
  B1: [
    {
      id: "g8",
      title: { uz: "Shartli gaplar", tr: "Şartlı Cümleler", en: "Conditional Sentences" },
      level: "B1" as const,
      explanation: {
        uz: "Agar-agar (eğer) uchun -sA / -se qo'shimchasi ishlatiladi.",
        tr: "Eğer için -sA / -se eki kullanılır.",
        en: "For 'if', -sA / -se suffix is used.",
      },
      examples: [
        { turkish: "Agar o'qisangiz, muvaffaqiyat bo'lasiz.", translation: { uz: "Ders çalışırsanız başarılı olursunuz.", en: "If you study, you will be successful." } },
      ],
      commonMistakes: { uz: "-sA/-se tanlovi xato.", tr: "-sA/-se seçimi yanlış.", en: "Wrong -sA/-se choice." },
      practice: [
        { question: { uz: "Agar... (agar) turk tilida?", tr: "Agar (if) Türkçe'de?", en: "If (agar) in Turkish?" }, correctAnswer: "eğer", options: ["eğer", "ama", "çünkü", "yani"] },
      ],
    },
    {
      id: "g9",
      title: { uz: "Bildirgan gaplar", tr: "Döşeme Cümleler", en: "Reported Speech" },
      level: "B1" as const,
      explanation: {
        uz: "Bildirgan (-DIk, -GAn, -AcAK) gaplar hisob berish uchun ishlatiladi.",
        tr: "Döşeme (-DIk, -GAn, -AcAK) cümleler haber vermek için kullanılır.",
        en: "Reported (-DIk, -GAn, -AcAK) clauses are used for giving news.",
      },
      examples: [
        { turkish: "O geldigini duydu.", translation: { uz: "U kelganini eshitdi.", en: "He heard that he came." } },
      ],
      commonMistakes: { uz: "-DIk/-GAn ayirmaslik.", tr: "-DIk/-GAn karıştırma.", en: "Confusing -DIk/-GAn." },
      practice: [
        { question: { uz: "Kelgan (kelgan) - bildirgan qaysi?", tr: "Gelen (gelen) - hangi döşeme?", en: "Came (came) - which reported?" }, correctAnswer: "-DIk", options: ["-DIk", "-GAn", "-AcAK", "-DIr"] },
      ],
    },
  ],
  B2: [
    {
      id: "g10",
      title: { uz: "Qat'iyat (passive)", tr: "Eş-fiil (Passive)", en: "Passive Voice" },
      level: "B2" as const,
      explanation: {
        uz: "Qat'iyat uchun -Il / -In qo'shimchasi ishlatiladi.",
        tr: "Eş-fiil için -Il / -In eki kullanılır.",
        en: "For passive, -Il / -In suffix is used.",
      },
      examples: [
        { turkish: "Kitap okundu.", translation: { uz: "Kitob o'qildi.", en: "The book was read." } },
      ],
      commonMistakes: { uz: "-Il/-In tanlovda xato.", tr: "-Il/-In seçimi yanlış.", en: "Wrong -Il/-In choice." },
      practice: [
        { question: { uz: "O'qilmoqda (okunuyor) - qat'iyatmi?", tr: "Okunuyor - eş-fiil mi?", en: "Being read - passive?" }, correctAnswer: "Evet", options: ["Evet", "Hayır"] },
      ],
    },
    {
      id: "g11",
      title: { uz: "Sababdan (causative)", tr: "Nedenden (Causative)", en: "Causative Structures" },
      level: "B2" as const,
      explanation: {
        uz: "Sababdan (biroga nima qilmoqchi bo'lish) -tIr / -Ir qo'shimchasi bilan yasalanadi.",
        tr: "Nedenden (biriyle bir şeyi yaptırmak) -tIr / -Ir eki ile kurulur.",
        en: "Causative (make someone do) -tIr / -Ir suffix.",
      },
      examples: [
        { turkish: "O bana kitap okuttu.", translation: { uz: "U meni kitob o'qirdi.", en: "He made me read a book." } },
      ],
      commonMistakes: { uz: "-tIr/-Ir tanlovi xato.", tr: "-tIr/-Ir seçimi yanlış.", en: "Wrong -tIr/-Ir choice." },
      practice: [
        { question: { uz: "O'qitmoq (okutmak) - sababdanmi?", tr: "Okutmak - nedenden mi?", en: "Make read - causative?" }, correctAnswer: "Evet", options: ["Evet", "Hayır"] },
      ],
    },
  ],
  C1: [
    {
      id: "g12",
      title: { uz: "Idiomatik ifodalar", tr: "İdyomatik İfadeler", en: "Idiomatic Expressions" },
      level: "C1" as const,
      explanation: {
        uz: "Idiomlar - ifodalar, bunlar so'z tomonidan so'z tarjima qilinmaydi.",
        tr: "İdyomlar - ifadeler, kelime kelime çevrilmezler.",
        en: "Idioms - phrases, not translated word by word.",
      },
      examples: [
        { turkish: "Ağzından tükürüp yutmak.", translation: { uz: "Tilmizidan tuxum yig'ib yutmoq.", en: "To spit from mouth and swallow." } },
      ],
      commonMistakes: { uz: "So'z-ga-so'z tarjima qilish.", tr: "Kelime kelime çevirmek.", en: "Word-for-word translation." },
      practice: [
        { question: { uz: "Idiom nima?", tr: "İdyom nedir?", en: "What is an idiom?" }, correctAnswer: "Ifoda", options: ["Ifoda", "So'z", "Harf", "Raqam"] },
      ],
    },
    {
      id: "g13",
      title: { uz: "Rasmiy yozish", tr: "Rasmi Yazım", en: "Formal Writing" },
      level: "C1" as const,
      explanation: {
        uz: "Rasmiy yozishda sayratma zamonlari va murakkab gaplar ishlatiladi.",
        tr: "Rasmi yazımda sıfat zamanlar ve karmaşık cümleler kullanılır.",
        en: "Formal writing uses adjective tenses and complex sentences.",
      },
      examples: [
        { turkish: "Sayın yetkiliye.", translation: { uz: "Hurmatli xodimga.", en: "To the esteemed official." } },
      ],
      commonMistakes: { uz: "Xususan so'zlar xato.", tr: "Özel kelimeler yanlış.", en: "Wrong special words." },
      practice: [
        { question: { uz: "Sayin (sayın) - nima?", tr: "Sayın - ne?", en: "Sayin - what?" }, correctAnswer: "Hurmatli", options: ["Hurmatli", "Do'st", "Qarindosh", "Sherik"] },
      ],
    },
  ],
};
