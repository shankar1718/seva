/* =========================================================
   Bhakti & Seva — Client-Side Sanctuary & Community Engine
   ========================================================= */

const STORAGE_KEYS = {
    posts: 'bhakti_sangam_posts_v1',
    author: 'bhakti_sangam_last_author',
    japa: 'bhakti_sangam_japa_v1',
    learnLegacy: 'bhakti_sangam_learn_v1',
    feedMerged: 'bhakti_sangam_feed_merged_v2',
    sevaMerged: 'bhakti_seva_feed_added_v1',
    theme: 'bhakti_seva_theme_v1',
    font: 'bhakti_seva_font_v1',
    sadhana: 'bhakti_seva_sadhana_v1',
    sevaLog: 'bhakti_seva_log_v1',
    dhyanaSessions: 'bhakti_seva_dhyana_sessions_v1',
    customMantras: 'bhakti_seva_custom_mantras_v1',
    japaSound: 'bhakti_seva_japa_sound_v1',
    libraryMerged: 'bhakti_seva_full_library_v2'
};

const FEED_CATEGORIES = [
    'Shloka', 'Ashtakam', 'Stotram', 'Sahasranamam', 'Dandakam',
    'Suktam', 'Mantra', 'Bhajan', 'Scripture', 'Seva',
    'Aarti', 'Katha', 'Thought', 'Festival', 'Darshan'
];

const STATUS_LABELS = {
    to_learn: 'To Learn',
    learning: 'Learning',
    learned: 'Learned'
};

const STATUS_CYCLE = {
    to_learn: 'learning',
    learning: 'learned',
    learned: 'to_learn'
};

const WEEKDAY_GUIDE = [
    { deity: 'Surya Narayana', chant: 'Aditya Hrudayam', note: 'Vitality, clarity, and gratitude to the rising Sun.' },
    { deity: 'Lord Shiva', chant: 'Lingastakam', note: 'Stillness, surrender, and inner peace.' },
    { deity: 'Hanuman & Devi', chant: 'Anjaneya Dandakam', note: 'Courage, devotion, and selfless strength.' },
    { deity: 'Vishnu & Krishna', chant: 'Vishnu Sahasranamam', note: 'Love, dharma, and harmony.' },
    { deity: 'Dakshinamurthy & Guru', chant: 'Dakshinamurthy', note: 'Wisdom, learning, and grace of the Guru.' },
    { deity: 'Mahalakshmi & Devi', chant: 'Lalitha Sahasranamam', note: 'Abundance, compassion, and Shakti.' },
    { deity: 'Venkateswara & Hanuman', chant: 'Venkateswara Suprabhatam', note: 'Steadfast faith, service, and humility.' }
];

const DAILY_SHLOKAS = [
    {
        text: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥',
        meaning: 'You have a right to perform your duty, but not to the fruits of action. Never consider yourself the cause of results, nor be attached to inaction.',
        source: 'Bhagavad Gita 2.47'
    },
    {
        text: 'त्वमेव माता च पिता त्वमेव,\nत्वमेव बन्धुश्च सखा त्वमेव।\nत्वमेव विद्या द्रविणं त्वमेव,\nत्वमेव सर्वं मम देव देव॥',
        meaning: 'You alone are my mother and father, relative and friend, knowledge and wealth — You are everything to me, O Lord of Lords.',
        source: 'Devotional Prarthana'
    },
    {
        text: 'ॐ सर्वे भवन्तु सुखिनः,\nसर्वे सन्तु निरामयाः।\nसर्वे भद्राणि पश्यन्तु,\nमा कश्चिद्दुःखभाग्भवेत्॥',
        meaning: 'May all beings be happy, may all be free from illness, may all see auspiciousness, and may no one suffer sorrow.',
        source: 'Brihadaranyaka Upanishad · Shanti Mantra'
    },
    {
        text: 'असतो मा सद्गमय।\nतमसो मा ज्योतिर्गमय।\nमृत्योर्मा अमृतं गमय॥',
        meaning: 'Lead me from the unreal to the Real. Lead me from darkness to Light. Lead me from mortality to Immortality.',
        source: 'Brihadaranyaka Upanishad 1.3.28'
    },
    {
        text: 'परोपकाराय फलन्ति वृक्षाः,\nपरोपकाराय वहन्ति नद्यः।\nपरोपकाराय दुहन्ति गावः,\nपरोपकारार्थमिदं शरीरम्॥',
        meaning: 'Trees bear fruit for others, rivers flow for others, cows give milk for others — this human body too is meant for selfless seva.',
        source: 'Subhashita on Seva'
    },
    {
        text: 'या देवी सर्वभूतेषु शक्तिरूपेण संस्थिता।\nनमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः॥',
        meaning: 'Salutations again and again to the Divine Mother who abides in all beings as strength and consciousness.',
        source: 'Durga Saptashati'
    },
    {
        text: 'अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते।\nतेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम्॥',
        meaning: 'To those who worship Me with undivided devotion, I provide what they lack and protect what they have.',
        source: 'Bhagavad Gita 9.22'
    }
];

function getDefaultSadhanaTasks() {
    return [
        { id: 'sad-1', text: 'Light a morning/evening diya & offer gratitude', done: false, custom: false },
        { id: 'sad-2', text: 'Chant 1 mala (108 beads) of my chosen mantra', done: false, custom: false },
        { id: 'sad-3', text: 'Recite 1 Sloka, Ashtakam, or Stotram', done: false, custom: false },
        { id: 'sad-4', text: 'Read a verse from Bhagavadgita or Sundarkanda', done: false, custom: false },
        { id: 'sad-5', text: 'Offer 1 humble act of Seva today', done: false, custom: false }
    ];
}

function getSacredFeedEntries() {
    const entries = [
        // Shloka (1)
        { key: 'dakshinamurthy', category: 'Shloka', title: 'Dakshinamurthy', tag: 'Shiva', content: 'Long & short sloka. Click Edit anytime to add verses, meanings, or practice notes.' },

        // Ashtakams (15)
        { key: 'krishnastakam', category: 'Ashtakam', title: 'Krishnastakam', tag: 'Krishna', content: 'Sacred Ashtakam in praise of Lord Krishna. Click Edit to add lyrics or notes.' },
        { key: 'annapurnastakam', category: 'Ashtakam', title: 'Annapurnastakam', tag: 'Devi', content: 'Hymn by Adi Shankaracharya to Goddess Annapurna.' },
        { key: 'mahalakshmi-astakam', category: 'Ashtakam', title: 'Mahalakshmi Astakam', tag: 'Devi', content: 'Sacred eight-verse hymn praising Goddess Mahalakshmi.' },
        { key: 'lingastakam', category: 'Ashtakam', title: 'Lingastakam', tag: 'Shiva', content: 'Classic Ashtakam offering salutations to the Shiva Lingam.' },
        { key: 'kala-bhairava-astakam', category: 'Ashtakam', title: 'Kala Bhairava Astakam', tag: 'Shiva', content: 'Powerful hymn composed by Adi Shankaracharya to Lord Kala Bhairava.' },
        { key: 'brahmarambastakam', category: 'Ashtakam', title: 'Brahmarambastakam', tag: 'Devi', content: 'Devotional Ashtakam dedicated to Sri Bhramaramba Devi of Srisailam.' },
        { key: 'raja-rajeswara-astakam', category: 'Ashtakam', title: 'Raja Rajeswara Astakam', tag: 'Devi', content: 'Sacred Ashtakam dedicated to Sri Raja Rajeswari / Raja Rajeswara.' },
        { key: 'bilwastakam', category: 'Ashtakam', title: 'Bilwastakam', tag: 'Shiva', content: 'Eight verses describing the offering of sacred bilva leaves to Lord Shiva.' },
        { key: 'chandrashekar-astakam', category: 'Ashtakam', title: 'Chandrashekar Astakam', tag: 'Shiva', content: 'Hymn glorifying Lord Shiva adorned with the crescent moon.' },
        { key: 'rudrastakam', category: 'Ashtakam', title: 'Rudrastakam', tag: 'Shiva', content: 'Saint Tulsidas’s timeless hymn to Lord Rudra.' },
        { key: 'ramastakam', category: 'Ashtakam', title: 'Ramastakam', tag: 'Ram', content: 'Devotional Ashtakam in praise of Lord Sri Rama.' },
        { key: 'sri-vasavi-kanyakastakam', category: 'Ashtakam', title: 'Sri Vasavi Kanyakastakam', tag: 'Devi', content: 'Sacred Ashtakam dedicated to Sri Vasavi Kanyaka Parameswari.' },
        { key: 'shivastakam', category: 'Ashtakam', title: 'Shivastakam', tag: 'Shiva', content: 'Eight verses of heartfelt surrender to Lord Shiva.' },
        { key: 'suryastakam', category: 'Ashtakam', title: 'Suryastakam', tag: 'Surya', content: 'Sacred eight-verse hymn praising Lord Surya Narayana.' },
        { key: 'achyutashtakam', category: 'Ashtakam', title: 'Achyutashtakam', tag: 'Vishnu', content: 'Sweet hymn of devotion to Lord Achyuta (Vishnu / Krishna).' },

        // Stotrams (15)
        { key: 'kanakadhara-stotram', category: 'Stotram', title: 'Kanakadhara Stotram', tag: 'Devi', content: 'Sacred hymn composed by Adi Shankaracharya to Goddess Mahalakshmi.' },
        { key: 'aditya-hrudayam', category: 'Stotram', title: 'Aditya Hrudayam', tag: 'Surya', content: 'Sacred solar hymn from the Valmiki Ramayana.' },
        { key: 'shiva-thandava-stotram', category: 'Stotram', title: 'Shiva Thandava Stotram', tag: 'Shiva', content: 'Powerful hymn describing the cosmic dance of Lord Shiva.' },
        { key: 'asta-laxmi-stotram', category: 'Stotram', title: 'Asta Laxmi Stotram', tag: 'Devi', content: 'Hymn invoking the eight forms of Goddess Lakshmi.' },
        { key: 'sri-lakshmi-ashtothara-stotram', category: 'Stotram', title: 'Sri Lakshmi Ashtothara Shathanama Stotram', tag: 'Devi', content: '108 sacred names of Goddess Mahalakshmi in stotram form.' },
        { key: 'mahishasura-mardini-stotram', category: 'Stotram', title: 'Mahishasura Mardini Stotram', tag: 'Devi', content: 'Aigiri Nandini — devotional hymn praising Goddess Durga.' },
        { key: 'shiva-panchakshari-stotram', category: 'Stotram', title: 'Shiva Panchakshari Stotram', tag: 'Shiva', content: 'Five-syllable stotram dedicated to Na-Ma-Shi-Va-Ya.' },
        { key: 'sri-rama-raksha-stotram', category: 'Stotram', title: 'Sri Rama Raksha Stotram', tag: 'Ram', content: 'Protective prayer dedicated to Lord Sri Rama.' },
        { key: 'dwadasha-jyotirlinga-stotram', category: 'Stotram', title: 'Dwadasha Jyotirlinga Stotram', tag: 'Shiva', content: 'Sacred hymn praising the 12 Jyotirlingas of Lord Shiva.' },
        { key: 'sri-dakshinamurthy-kavacham', category: 'Stotram', title: 'Sri Dakshinamurthy Kavacham', tag: 'Shiva', content: 'Protective kavacham dedicated to Sri Dakshinamurthy.' },
        { key: 'sri-lakshmi-nrusimha-karavalambam', category: 'Stotram', title: 'Sri Lakshmi Nrusimha Karavalambam', tag: 'Vishnu', content: 'Heartfelt prayer seeking the sheltering grace of Lord Lakshmi Narasimha.' },
        { key: 'bhaja-govindam', category: 'Stotram', title: 'Bhaja Govindam', tag: 'Vishnu', content: 'Moha Mudgara — timeless devotional verses by Adi Shankaracharya.' },
        { key: 'lakshmi-narayana-hrudayam', category: 'Stotram', title: 'Lakshmi Narayana Hrudayam', tag: 'Vishnu', content: 'Sacred Hrudayam hymn dedicated to Sri Lakshmi Narayana.' },
        { key: 'mahapranadeepam', category: 'Stotram', title: 'Mahapranadeepam', tag: 'Shiva', content: 'Sacred devotional stotram in praise of Lord Shiva.' },
        { key: 'kamalakucha', category: 'Stotram', title: 'Kamalakucha', tag: 'Vishnu', content: 'Classic devotional stotram beginning with "Kamalakucha Chuchuka Kunkumato".' },

        // Sahasranamams (2)
        { key: 'vishnu-sahasranamam', category: 'Sahasranamam', title: 'Vishnu Sahasranamam', tag: 'Vishnu', content: '1,000 sacred names of Lord Vishnu.' },
        { key: 'lalitha-sahasranamam', category: 'Sahasranamam', title: 'Lalitha Sahasranamam', tag: 'Devi', content: '1,000 sacred names of Goddess Lalitha Tripurasundari.' },

        // Dandakams (2)
        { key: 'shyamala-dandakam', category: 'Dandakam', title: 'Shyamala Dandakam', tag: 'Devi', content: 'Sacred poetic hymn dedicated to Goddess Matangi (Raja Shyamala).' },
        { key: 'anjaneya-dandakam', category: 'Dandakam', title: 'Anjaneya Dandakam', tag: 'Hanuman', content: 'Powerful devotional dandakam in praise of Lord Anjaneya.' },

        // Suktam & Suprabhatam (2)
        { key: 'sri-suktam', category: 'Suktam', title: 'Sri Suktam', tag: 'Devi', content: 'Ancient Vedic hymn dedicated to Goddess Mahalakshmi.' },
        { key: 'venkateswara-suprabhatam', category: 'Suktam', title: 'Venkateswara Suprabhatam', tag: 'Vishnu', content: 'Morning awakening hymns dedicated to Lord Venkateswara of Tirumala.' },

        // Mantras, Namalu & Practice (7)
        { key: 'suryanamaskaralu', category: 'Mantra', title: 'Suryanamaskaralu', tag: 'Surya', content: 'Daily Sun salutations with accompanying mantras.' },
        { key: 'govinda-namalu', category: 'Mantra', title: 'Govinda Namalu', tag: 'Vishnu', content: 'Sacred chant of the divine names of Lord Govinda.' },
        { key: 'saraswati-dwadasha-namalu', category: 'Mantra', title: 'Saraswati Devi Dwadasha Namalu', tag: 'Devi', content: '12 sacred names of Goddess Saraswati for wisdom and learning.' },
        { key: 'mrutyunjaya-mantram', category: 'Mantra', title: 'Mrutyunjaya Mantram', tag: 'Shiva', content: 'Maha Mrutyunjaya mantra for healing, strength, and peace.' },
        { key: 'deepa-stuti', category: 'Mantra', title: 'Deepa Stuti', tag: 'Universal', content: 'Sacred evening prayer offered while lighting the lamp (diya).' },
        { key: 'sri-lakshmi-ashtothara-namavali', category: 'Mantra', title: 'Sri Lakshmi Ashtothara Shathanamavali', tag: 'Devi', content: '108 sacred names of Goddess Mahalakshmi for daily archana.' },
        { key: 'all-gayathris', category: 'Mantra', title: 'All Gayathris', tag: 'Universal', content: 'Collection of Gayathri mantras for different deities.' },

        // Bhajans & Songs (7)
        { key: 'soubhagya-laxmi-ravamma', category: 'Bhajan', title: 'Soubhagya Laxmi Ravamma', tag: 'Devi', content: 'Traditional devotional Lakshmi song.' },
        { key: 'jayajanardhana-krishna', category: 'Bhajan', title: 'Jayajanardhana Krishna', tag: 'Krishna', content: 'Devotional bhajan in praise of Lord Krishna.' },
        { key: 'ramanamamu-ramyamainadi', category: 'Bhajan', title: 'Ramanamamu Ramyamainadi', tag: 'Ram', content: 'Ramanamanu ramanamamu ramyamainadi — devotional song glorifying Rama Nama.' },
        { key: 'ramachandraya-janaka', category: 'Bhajan', title: 'Ramachandraya Janaka', tag: 'Ram', content: 'Ramachandraya Janaka Rajaja Manoharaya — traditional mangala keerthana to Lord Sri Rama.' },
        { key: 'annamayya-keerthanalu', category: 'Bhajan', title: 'Annamayya Keerthanalu', tag: 'Vishnu', content: 'Devotional sankeerthanas composed by Tallapaka Annamacharya in praise of Lord Venkateswara.' },
        { key: 'bhaktha-ramadasu-songs', category: 'Bhajan', title: 'Bhaktha Ramadasu Songs', tag: 'Ram', content: 'Soulful Telugu keerthanas composed by Bhadrachala Bhakta Ramadasu.' },
        { key: 'garuda-gamana', category: 'Bhajan', title: 'Garuda Gamana', tag: 'Vishnu', content: 'Garuda Gamana Tava Charana Kamale — serene devotional bhajan in praise of Lord Vishnu.' },

        // Scriptures & Geet (4)
        { key: 'bhagavadgita', category: 'Scripture', title: 'Bhagavadgita', tag: 'Krishna', content: 'Timeless spiritual dialogue between Sri Krishna and Arjuna.' },
        { key: 'gopigeeth', category: 'Scripture', title: 'Gopigeeth', tag: 'Krishna', content: 'Soulful song of devotion from the Srimad Bhagavatam.' },
        { key: 'sundarkanda', category: 'Scripture', title: 'Sundarkanda', tag: 'Hanuman', content: 'Inspiring chapter of the Ramayana celebrating Hanumanji’s devotion.' },
        { key: 'sri-nama-ramayanam', category: 'Scripture', title: 'Sri Nama Ramayanam', tag: 'Ram', content: 'The entire Ramayana told beautifully in 108 devotional verses.' }
    ];

    const lib = window.BHAKTI_LIBRARY || {};
    const baseTime = Date.now() - 3 * 24 * 3600 * 1000;
    return entries.map((entry, idx) => {
        const id = `sacred-${entry.key}`;
        const libItem = lib[id];
        return {
            id,
            author: 'Bhakti & Seva Collection',
            category: entry.category,
            title: entry.title,
            content: libItem?.content || entry.content,
            textBadge: libItem?.badge || '',
            tag: entry.tag,
            image: '',
            likes: 0,
            liked: false,
            saved: false,
            studyStatus: 'to_learn',
            createdAt: baseTime - idx * 60 * 1000,
            comments: []
        };
    });
}

function getSevaSamplePosts() {
    const now = Date.now();
    const hour = 3600 * 1000;
    return [
        {
            id: 'seva-sample-1',
            author: 'Radhika Rao',
            category: 'Seva',
            title: 'Saturday Annadanam & Water Seva',
            content: 'Prepared simple warm pongal and buttermilk packets for workers outside our street this morning. Watching someone smile after a cool drink reminded me that Seva is the sweetest form of Bhakti.',
            tag: 'Seva',
            image: '',
            likes: 19,
            liked: false,
            saved: false,
            studyStatus: '',
            createdAt: now - 4 * hour,
            comments: []
        },
        {
            id: 'seva-sample-2',
            author: 'Lakshmi Prasad',
            category: 'Seva',
            title: 'Water Bowl for Birds',
            content: 'Placed two earthen clay bowls of fresh water on the terrace and balcony this week. A tiny daily habit that serves so many little lives.',
            tag: 'Seva',
            image: '',
            likes: 15,
            liked: false,
            saved: false,
            studyStatus: '',
            createdAt: now - 16 * hour,
            comments: []
        }
    ];
}

function createSamplePosts() {
    const now = Date.now();
    const hour = 3600 * 1000;
    const reflections = [
        {
            id: 'sample-1',
            author: 'Meera Nair',
            category: 'Shloka',
            title: 'Finding Peace in Surrender',
            content: 'पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति।\nतदहं भक्त्युपहृतमश्नामि प्रयतात्मनः॥\n\nWhenever the mind feels overwhelmed by grand expectations, this verse gently reminds me that devotion is measured by sincerity, never by grandeur.',
            tag: 'Krishna',
            image: '',
            likes: 18,
            liked: false,
            saved: true,
            studyStatus: '',
            createdAt: now - 2 * hour,
            comments: [{ id: 'c-1', author: 'Raghav', text: 'Needed this reminder today. Radhe Radhe!', createdAt: now - 1 * hour }]
        },
        {
            id: 'sample-2',
            author: 'Anirudh Sharma',
            category: 'Mantra',
            title: 'Morning Silence with Shiva',
            content: 'ॐ नमः शिवाय\n\nChanting this five-syllable mantra eleven times before checking my phone completely shifts the tone of my morning.',
            tag: 'Shiva',
            image: '',
            likes: 14,
            liked: false,
            saved: false,
            studyStatus: '',
            createdAt: now - 8 * hour,
            comments: []
        },
        {
            id: 'sample-3',
            author: 'Kavita Deshmukh',
            category: 'Bhajan',
            title: 'Favourite Lines from Achyutam Keshavam',
            content: 'अच्युतं केशवं कृष्ण दामोदरं\nराम नारायणं जानकी वल्लभम्।\nकौन कहते हैं भगवान आते नहीं\nतुम मीरा के जैसे बुलाते नहीं॥',
            tag: 'Krishna',
            image: '',
            likes: 23,
            liked: false,
            saved: false,
            studyStatus: '',
            createdAt: now - 26 * hour,
            comments: []
        },
        {
            id: 'sample-4',
            author: 'Sandeep Verma',
            category: 'Thought',
            title: 'Strength & Humility Together',
            content: 'True bhakti never makes us proud — it softens the ego and turns every daily action into humble seva.',
            tag: 'Hanuman',
            image: '',
            likes: 11,
            liked: false,
            saved: false,
            studyStatus: '',
            createdAt: now - 52 * hour,
            comments: []
        }
    ];

    return [...getSevaSamplePosts(), ...reflections, ...getSacredFeedEntries()];
}

// Application State
const state = {
    posts: [],
    filter: 'All',
    statusFilter: 'all',
    activeTag: '',
    search: '',
    sort: 'newest',
    attachedImageData: '',
    openCommentIds: new Set(),
    shlokaIndex: 0,
    japa: { count: 0, malas: 0, mantra: 'Om Namah Shivaya' },
    japaSound: true,
    customMantras: [],
    sadhana: { date: '', streak: 0, lastCompletedDate: '', tasks: getDefaultSadhanaTasks() },
    sevaLog: [],
    dhyana: { durationMin: 5, remainingSec: 300, running: false, intervalId: null, phaseIdx: 0, sessions: 0 },
    readerPostId: null
};

let toastTimer = null;
let audioCtx = null;

const JAPA_CIRCUMFERENCE = 2 * Math.PI * 60; // 376.99

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    applyTheme(readStorage(STORAGE_KEYS.theme, 'ivory'));
    applyFontSize(readStorage(STORAGE_KEYS.font, 'md'));
    restoreAuthorInput();
    bindEvents();
    renderSpiritualHeader();
    renderDailyShloka();
    renderCustomMantras();
    renderJapa();
    renderSadhana();
    renderSevaLog();
    renderDhyana();
    renderAll();
});

// Storage Helpers
function readStorage(key, fallback) {
    try {
        const val = localStorage.getItem(key);
        return val === null ? fallback : val;
    } catch {
        return fallback;
    }
}

function writeStorage(key, val) {
    try {
        localStorage.setItem(key, val);
    } catch {
        // Ignore quota errors
    }
}

function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getYesterdayKey() {
    const d = new Date(Date.now() - 86400000);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function loadState() {
    // Posts
    try {
        const rawPosts = localStorage.getItem(STORAGE_KEYS.posts);
        if (rawPosts) {
            const parsed = JSON.parse(rawPosts);
            state.posts = Array.isArray(parsed) ? parsed : createSamplePosts();
        } else {
            state.posts = createSamplePosts();
            savePosts();
            writeStorage(STORAGE_KEYS.feedMerged, '1');
            writeStorage(STORAGE_KEYS.sevaMerged, '1');
            writeStorage(STORAGE_KEYS.libraryMerged, '1');
        }
    } catch {
        state.posts = createSamplePosts();
    }

    // Merge all 55 sacred items if not yet merged
    if (!readStorage(STORAGE_KEYS.feedMerged, '')) {
        let legacyMap = new Map();
        try {
            const rawLegacy = localStorage.getItem(STORAGE_KEYS.learnLegacy);
            if (rawLegacy) {
                const legacyItems = JSON.parse(rawLegacy);
                if (Array.isArray(legacyItems)) {
                    legacyItems.forEach(it => {
                        if (it.title && it.title !== 'Avi rendu (Vignahartha)') {
                            legacyMap.set(it.title.trim().toLowerCase(), it);
                        }
                    });
                }
            }
        } catch { /* ignore */ }

        const existing = new Set(state.posts.map(p => (p.title || '').trim().toLowerCase()));
        const additions = [];
        getSacredFeedEntries().forEach(entry => {
            const key = entry.title.trim().toLowerCase();
            if (existing.has(key)) return;
            const prev = legacyMap.get(key);
            if (prev) {
                entry.studyStatus = prev.status || 'to_learn';
                if (prev.notes?.trim()) entry.content = prev.notes.trim();
                if (prev.photos?.[0] && isSafeImageUrl(prev.photos[0])) entry.image = prev.photos[0];
                if (prev.deity?.trim()) entry.tag = prev.deity.trim();
            }
            additions.push(entry);
        });
        state.posts = state.posts.filter(p => (p.title || '').trim() !== 'Avi rendu (Vignahartha)');
        if (additions.length > 0) state.posts = [...state.posts, ...additions];
        savePosts();
        writeStorage(STORAGE_KEYS.feedMerged, '1');
    }

    // One-time merge of 2 inspiring Seva sample posts
    if (!readStorage(STORAGE_KEYS.sevaMerged, '')) {
        const existing = new Set(state.posts.map(p => (p.title || '').trim().toLowerCase()));
        const sevaAdditions = getSevaSamplePosts().filter(p => !existing.has(p.title.toLowerCase()));
        if (sevaAdditions.length > 0) {
            state.posts = [...sevaAdditions, ...state.posts];
            savePosts();
        }
        writeStorage(STORAGE_KEYS.sevaMerged, '1');
    }

    // One-time upgrade: populate full stotras, ashtakams, slokas & songs from library.js
    // whenever a sacred-* post hasn't been manually edited by the user and has a shorter version.
    if (!readStorage(STORAGE_KEYS.libraryMerged, '') && window.BHAKTI_LIBRARY) {
        let updated = false;
        state.posts = state.posts.map(p => {
            const libItem = window.BHAKTI_LIBRARY[p.id];
            if (!libItem || p.userEdited) return p;
            const currentLen = (p.content || '').trim().length;
            const looksLikePlaceholder = currentLen < 160 ||
                /Click Edit to add lyrics|Added to your community feed/i.test(p.content || '');
            const hasLongerLibraryVersion = libItem.content.length > currentLen + 80;
            if (looksLikePlaceholder || hasLongerLibraryVersion) {
                updated = true;
                return { ...p, content: libItem.content, textBadge: libItem.badge || '' };
            }
            if (p.textBadge !== libItem.badge && libItem.badge) {
                updated = true;
                return { ...p, textBadge: libItem.badge };
            }
            return p;
        });
        if (updated) savePosts();
        writeStorage(STORAGE_KEYS.libraryMerged, '1');
    }

    // Japa
    try {
        const rawJapa = localStorage.getItem(STORAGE_KEYS.japa);
        if (rawJapa) {
            const parsed = JSON.parse(rawJapa);
            state.japa = {
                count: Number(parsed.count) || 0,
                malas: Number(parsed.malas) || 0,
                mantra: typeof parsed.mantra === 'string' ? parsed.mantra : 'Om Namah Shivaya'
            };
        }
    } catch { /* defaults */ }

    state.japaSound = readStorage(STORAGE_KEYS.japaSound, 'on') !== 'off';

    try {
        const rawMantras = localStorage.getItem(STORAGE_KEYS.customMantras);
        if (rawMantras) {
            const parsed = JSON.parse(rawMantras);
            if (Array.isArray(parsed)) state.customMantras = parsed;
        }
    } catch { /* defaults */ }

    // Daily Sadhana with auto daily reset keeping streak intact
    const today = getTodayKey();
    try {
        const rawSad = localStorage.getItem(STORAGE_KEYS.sadhana);
        if (rawSad) {
            const parsed = JSON.parse(rawSad);
            const tasks = Array.isArray(parsed.tasks) && parsed.tasks.length ? parsed.tasks : getDefaultSadhanaTasks();
            if (parsed.date !== today) {
                const keptStreak = (parsed.lastCompletedDate === getYesterdayKey() || parsed.lastCompletedDate === today)
                    ? (Number(parsed.streak) || 0) : 0;
                state.sadhana = {
                    date: today,
                    streak: keptStreak,
                    lastCompletedDate: parsed.lastCompletedDate || '',
                    tasks: tasks.map(t => ({ ...t, done: false }))
                };
                saveSadhana();
            } else {
                state.sadhana = {
                    date: today,
                    streak: Number(parsed.streak) || 0,
                    lastCompletedDate: parsed.lastCompletedDate || '',
                    tasks
                };
            }
        } else {
            state.sadhana = { date: today, streak: 0, lastCompletedDate: '', tasks: getDefaultSadhanaTasks() };
            saveSadhana();
        }
    } catch {
        state.sadhana = { date: today, streak: 0, lastCompletedDate: '', tasks: getDefaultSadhanaTasks() };
    }

    // Seva Log
    try {
        const rawSeva = localStorage.getItem(STORAGE_KEYS.sevaLog);
        if (rawSeva) {
            const parsed = JSON.parse(rawSeva);
            if (Array.isArray(parsed)) state.sevaLog = parsed;
        }
    } catch { /* empty */ }

    state.dhyana.sessions = Number(readStorage(STORAGE_KEYS.dhyanaSessions, '0')) || 0;
    state.shlokaIndex = Math.floor(Date.now() / 86400000) % DAILY_SHLOKAS.length;
}

function savePosts() {
    try {
        localStorage.setItem(STORAGE_KEYS.posts, JSON.stringify(state.posts));
    } catch {
        showToast('Storage is almost full. Try removing large attached images.');
    }
}

function saveJapa() { writeStorage(STORAGE_KEYS.japa, JSON.stringify(state.japa)); }
function saveSadhana() { writeStorage(STORAGE_KEYS.sadhana, JSON.stringify(state.sadhana)); }
function saveSevaLog() { writeStorage(STORAGE_KEYS.sevaLog, JSON.stringify(state.sevaLog)); }

function restoreAuthorInput() {
    const el = document.getElementById('postAuthor');
    const saved = readStorage(STORAGE_KEYS.author, '');
    if (saved && el) el.value = saved;
}

// =========================================================
// Web Audio API — Temple Bell & Gentle Chime (100% Offline)
// =========================================================
function getAudioCtx() {
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) audioCtx = new AudioContextClass();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
}

function playTempleBell() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const partials = [
        { freq: 432, gain: 0.24, decay: 3.4 },
        { freq: 864, gain: 0.14, decay: 2.6 },
        { freq: 1296, gain: 0.08, decay: 2.0 },
        { freq: 1732, gain: 0.04, decay: 1.5 }
    ];
    partials.forEach(p => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(p.freq, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(p.gain, now + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + p.decay + 0.05);
    });

    const btn = document.getElementById('templeBellBtn');
    if (btn) {
        btn.classList.remove('ringing');
        void btn.offsetWidth;
        btn.classList.add('ringing');
    }
}

function playBeadTick() {
    if (!state.japaSound) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(528, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.06, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
}

// =========================================================
// Theme & Font Size
// =========================================================
function applyTheme(theme) {
    const valid = ['ivory', 'dusk', 'tulsi'].includes(theme) ? theme : 'ivory';
    document.documentElement.setAttribute('data-theme', valid);
    writeStorage(STORAGE_KEYS.theme, valid);
    document.querySelectorAll('[data-theme-set]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.themeSet === valid);
    });
}

function applyFontSize(size) {
    const valid = ['sm', 'md', 'lg'].includes(size) ? size : 'md';
    document.body.setAttribute('data-font', valid);
    writeStorage(STORAGE_KEYS.font, valid);
    document.querySelectorAll('[data-font]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.font === valid);
    });
}

// =========================================================
// Event Bindings
// =========================================================
function bindEvents() {
    window.addEventListener('scroll', () => {
        document.getElementById('siteHeader')?.classList.toggle('scrolled', window.scrollY > 24);
    });

    // Bell & Themes
    document.getElementById('templeBellBtn').addEventListener('click', () => {
        playTempleBell();
        showToast('ॐ — May peace fill your space.');
    });
    document.getElementById('readerBellBtn').addEventListener('click', playTempleBell);

    document.querySelectorAll('[data-theme-set]').forEach(btn => {
        btn.addEventListener('click', () => applyTheme(btn.dataset.themeSet));
    });

    document.querySelectorAll('[data-font]').forEach(btn => {
        btn.addEventListener('click', () => applyFontSize(btn.dataset.font));
    });

    // Mobile nav
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navLinks = document.getElementById('navLinks');
    hamburgerBtn.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('active');
        hamburgerBtn.classList.toggle('active', isOpen);
        hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburgerBtn.classList.remove('active');
            hamburgerBtn.setAttribute('aria-expanded', 'false');
            if (link.getAttribute('href') === '#seva') switchSanctuaryTab('seva');
        });
    });

    document.getElementById('openComposerBtn').addEventListener('click', () => {
        document.getElementById('compose').scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => document.getElementById('postContent').focus({ preventScroll: true }), 400);
    });

    // Sanctuary Tabs
    document.querySelectorAll('.sanctuary-tab').forEach(tab => {
        tab.addEventListener('click', () => switchSanctuaryTab(tab.dataset.tab));
    });

    // Sadhana Events
    document.getElementById('sadhanaList').addEventListener('change', e => {
        const box = e.target.closest('input[type="checkbox"]');
        if (!box) return;
        const task = state.sadhana.tasks.find(t => t.id === box.dataset.id);
        if (!task) return;
        task.done = box.checked;
        updateStreakIfComplete();
        saveSadhana();
        renderSadhana();
    });

    document.getElementById('sadhanaList').addEventListener('click', e => {
        const del = e.target.closest('[data-del-sadhana]');
        if (!del) return;
        state.sadhana.tasks = state.sadhana.tasks.filter(t => t.id !== del.dataset.delSadhana);
        saveSadhana();
        renderSadhana();
    });

    document.getElementById('addSadhanaForm').addEventListener('submit', e => {
        e.preventDefault();
        const input = document.getElementById('newSadhanaInput');
        const text = input.value.trim();
        if (!text) return;
        state.sadhana.tasks.push({ id: `sad-${Date.now()}`, text, done: false, custom: true });
        input.value = '';
        saveSadhana();
        renderSadhana();
        showToast('Added to today’s sadhana.');
    });

    document.getElementById('openSuggestedChantBtn').addEventListener('click', () => {
        const guide = WEEKDAY_GUIDE[new Date().getDay()];
        const match = state.posts.find(p => (p.title || '').toLowerCase() === guide.chant.toLowerCase());
        if (match) {
            openReaderModal(match.id);
        } else {
            state.search = guide.chant.toLowerCase();
            document.getElementById('searchInput').value = guide.chant;
            renderFeed();
            document.getElementById('feed').scrollIntoView({ behavior: 'smooth' });
        }
    });

    // Seva Events
    document.getElementById('sevaForm').addEventListener('submit', handleSevaSubmit);
    document.querySelectorAll('[data-seva-fill]').forEach(chip => {
        chip.addEventListener('click', () => {
            const [cat, note] = chip.dataset.sevaFill.split('|');
            document.getElementById('sevaCategory').value = cat;
            document.getElementById('sevaNote').value = note;
        });
    });

    // Dhyana Timer
    document.querySelectorAll('.dur-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            if (state.dhyana.running) stopDhyana();
            const mins = Number(pill.dataset.minutes);
            state.dhyana.durationMin = mins;
            state.dhyana.remainingSec = mins * 60;
            document.querySelectorAll('.dur-pill').forEach(p => p.classList.toggle('active', p === pill));
            renderDhyana();
        });
    });
    document.getElementById('dhyanaStartBtn').addEventListener('click', toggleDhyana);
    document.getElementById('dhyanaResetBtn').addEventListener('click', resetDhyana);

    // Post Composer
    const postForm = document.getElementById('postForm');
    const postContent = document.getElementById('postContent');
    postContent.addEventListener('input', () => {
        document.getElementById('charCount').textContent = `${postContent.value.length} chars`;
        if (postContent.value.trim()) document.getElementById('formError').textContent = '';
    });

    document.getElementById('insertOmBtn').addEventListener('click', () => {
        const start = postContent.selectionStart ?? postContent.value.length;
        const val = postContent.value;
        postContent.value = `${val.slice(0, start)}ॐ ${val.slice(start)}`;
        postContent.focus();
        document.getElementById('charCount').textContent = `${postContent.value.length} chars`;
    });

    document.querySelectorAll('[data-tag-fill]').forEach(chip => {
        chip.addEventListener('click', () => { document.getElementById('postTag').value = chip.dataset.tagFill; });
    });

    document.getElementById('postImageFile').addEventListener('change', handleFileSelect);
    document.getElementById('postImageUrl').addEventListener('input', handleUrlInput);
    document.getElementById('removeImageBtn').addEventListener('click', clearAttachedImage);
    document.getElementById('clearFormBtn').addEventListener('click', () => {
        postForm.reset();
        restoreAuthorInput();
        clearAttachedImage();
        document.getElementById('charCount').textContent = '0 chars';
        document.getElementById('formError').textContent = '';
    });
    postForm.addEventListener('submit', handleCreatePost);

    // Feed Search, Filters, Sort
    document.getElementById('searchInput').addEventListener('input', e => {
        state.search = e.target.value.trim().toLowerCase();
        renderFeed();
    });
    document.getElementById('statusFilterSelect').addEventListener('change', e => {
        state.statusFilter = e.target.value;
        renderFeed();
    });
    document.getElementById('sortSelect').addEventListener('change', e => {
        state.sort = e.target.value;
        renderFeed();
    });
    document.getElementById('filterBar').addEventListener('click', e => {
        const pill = e.target.closest('.filter-pill');
        if (!pill) return;
        state.filter = pill.dataset.filter;
        renderFilterBar();
        renderFeed();
    });
    document.getElementById('clearTagFilterBtn').addEventListener('click', () => {
        state.activeTag = '';
        renderFeed();
        renderTagCloud();
    });
    document.getElementById('resetFiltersBtn').addEventListener('click', () => {
        state.filter = 'All';
        state.statusFilter = 'all';
        state.activeTag = '';
        state.search = '';
        document.getElementById('searchInput').value = '';
        document.getElementById('statusFilterSelect').value = 'all';
        renderFilterBar();
        renderFeed();
        renderTagCloud();
    });

    // Daily Shloka
    document.getElementById('nextShlokaBtn').addEventListener('click', () => {
        state.shlokaIndex = (state.shlokaIndex + 1) % DAILY_SHLOKAS.length;
        renderDailyShloka();
    });
    document.getElementById('postShlokaBtn').addEventListener('click', () => {
        const verse = DAILY_SHLOKAS[state.shlokaIndex];
        document.getElementById('postCategory').value = 'Shloka';
        document.getElementById('postTitle').value = verse.source;
        document.getElementById('postContent').value = `${verse.text}\n\n${verse.meaning}`;
        document.getElementById('charCount').textContent = `${document.getElementById('postContent').value.length} chars`;
        document.getElementById('compose').scrollIntoView({ behavior: 'smooth', block: 'start' });
        showToast('Shloka loaded into the composer.');
    });

    // Japa Mala
    const mantraSelect = document.getElementById('mantraSelect');
    mantraSelect.addEventListener('change', e => {
        state.japa.mantra = e.target.value;
        saveJapa();
    });
    document.getElementById('japaSoundToggle').addEventListener('click', () => {
        state.japaSound = !state.japaSound;
        writeStorage(STORAGE_KEYS.japaSound, state.japaSound ? 'on' : 'off');
        renderJapa();
    });
    document.getElementById('japaTapBtn').addEventListener('click', tapJapaBead);
    document.getElementById('resetJapaBtn').addEventListener('click', () => {
        if (state.japa.count === 0 && state.japa.malas === 0) return;
        if (confirm('Reset your Japa count and completed malas?')) {
            state.japa.count = 0;
            state.japa.malas = 0;
            saveJapa();
            renderJapa();
            showToast('Japa counter reset.');
        }
    });
    document.getElementById('customMantraForm').addEventListener('submit', e => {
        e.preventDefault();
        const input = document.getElementById('customMantraInput');
        const m = input.value.trim();
        if (!m) return;
        if (!state.customMantras.includes(m)) {
            state.customMantras.push(m);
            writeStorage(STORAGE_KEYS.customMantras, JSON.stringify(state.customMantras));
        }
        state.japa.mantra = m;
        saveJapa();
        input.value = '';
        renderCustomMantras();
        showToast(`Selected "${m}".`);
    });

    // Feed Delegation
    document.getElementById('postsList').addEventListener('click', handlePostListClick);
    document.getElementById('postsList').addEventListener('submit', handleCommentSubmit);
    document.getElementById('tagCloud').addEventListener('click', e => {
        const btn = e.target.closest('.cloud-tag');
        if (!btn) return;
        state.activeTag = state.activeTag === btn.dataset.tag ? '' : btn.dataset.tag;
        renderFeed();
        renderTagCloud();
        if (state.activeTag) document.getElementById('feed').scrollIntoView({ behavior: 'smooth' });
    });

    // Backup Export / Import / Restore Defaults
    document.getElementById('exportDataBtn').addEventListener('click', exportBackupJson);
    document.getElementById('importDataInput').addEventListener('change', importBackupJson);
    document.getElementById('restoreSamplesBtn').addEventListener('click', () => {
        const existingTitles = new Set(state.posts.map(p => (p.title || '').trim().toLowerCase()));
        const missing = createSamplePosts().filter(p => !existingTitles.has((p.title || '').trim().toLowerCase()));
        if (missing.length === 0) {
            showToast('All default posts are already present.');
            return;
        }
        state.posts = [...state.posts, ...missing];
        savePosts();
        renderAll();
        showToast(`Restored ${missing.length} default post(s).`);
    });

    // Modals
    document.getElementById('closeEditModalBtn').addEventListener('click', closeEditModal);
    document.getElementById('cancelEditBtn').addEventListener('click', closeEditModal);
    document.getElementById('editModal').addEventListener('click', e => { if (e.target.id === 'editModal') closeEditModal(); });
    document.getElementById('editPostForm').addEventListener('submit', handleEditSubmit);

    document.getElementById('closeReaderBtn').addEventListener('click', closeReaderModal);
    document.getElementById('readerCopyBtn').addEventListener('click', () => {
        const post = state.posts.find(p => p.id === state.readerPostId);
        if (!post) return;
        const text = [post.title, post.content].filter(Boolean).join('\n\n');
        navigator.clipboard?.writeText(text).then(
            () => showToast('Full text copied to clipboard.'),
            () => showToast('Could not copy automatically.')
        );
    });
    document.getElementById('readerPrintBtn').addEventListener('click', () => window.print());
    document.getElementById('readerModal').addEventListener('click', e => { if (e.target.id === 'readerModal') closeReaderModal(); });
    document.getElementById('readerPrevBtn').addEventListener('click', () => stepReader(-1));
    document.getElementById('readerNextBtn').addEventListener('click', () => stepReader(1));
    document.getElementById('readerStatusBtn').addEventListener('click', () => {
        const post = state.posts.find(p => p.id === state.readerPostId);
        if (!post) return;
        post.studyStatus = STATUS_CYCLE[post.studyStatus || 'to_learn'] || 'learning';
        savePosts();
        renderAll();
        openReaderModal(post.id);
    });

    document.getElementById('closeLightboxBtn').addEventListener('click', closeLightbox);
    document.getElementById('imageLightbox').addEventListener('click', e => { if (e.target.id === 'imageLightbox') closeLightbox(); });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            closeEditModal();
            closeReaderModal();
            closeLightbox();
        }
    });
}

// =========================================================
// Sanctuary Tabs, Sadhana, Seva, Dhyana
// =========================================================
function switchSanctuaryTab(name) {
    document.querySelectorAll('.sanctuary-tab').forEach(t => {
        const active = t.dataset.tab === name;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.sanctuary-panel').forEach(panel => {
        const active = panel.id === `tab-${name}`;
        panel.hidden = !active;
        panel.classList.toggle('active', active);
    });
}

function renderSpiritualHeader() {
    const hr = new Date().getHours();
    let greet = 'Suprabhatam';
    if (hr >= 4 && hr < 6) greet = 'Brahma Muhurta Namaskaram';
    else if (hr >= 6 && hr < 12) greet = 'Suprabhatam';
    else if (hr >= 12 && hr < 16) greet = 'Madhyahna Namaskaram';
    else if (hr >= 16 && hr < 20) greet = 'Sandhya Vandana';
    else greet = 'Shubh Ratri · Peaceful Night';

    document.getElementById('spiritualGreeting').textContent = `${greet} · Bhakti & Seva Sanctuary`;

    const guide = WEEKDAY_GUIDE[new Date().getDay()];
    const dayName = new Date().toLocaleDateString(undefined, { weekday: 'long' });
    document.getElementById('weekdayText').textContent = `${dayName}: ${guide.deity} — ${guide.note}`;
    document.getElementById('suggestedChantTitle').textContent = guide.chant;
    document.getElementById('suggestedChantDesc').textContent = `Recommended for ${dayName} to honor ${guide.deity}.`;
}

function updateStreakIfComplete() {
    const allDone = state.sadhana.tasks.length > 0 && state.sadhana.tasks.every(t => t.done);
    const today = getTodayKey();
    if (allDone && state.sadhana.lastCompletedDate !== today) {
        state.sadhana.streak = (state.sadhana.lastCompletedDate === getYesterdayKey())
            ? state.sadhana.streak + 1
            : 1;
        state.sadhana.lastCompletedDate = today;
        playTempleBell();
        showToast(`Daily Sadhana complete! ${state.sadhana.streak}-day streak!`);
    }
}

function renderSadhana() {
    const list = document.getElementById('sadhanaList');
    const total = state.sadhana.tasks.length;
    const done = state.sadhana.tasks.filter(t => t.done).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    document.getElementById('sadhanaSummary').innerHTML = `<strong>${done} / ${total}</strong> practices completed today`;
    document.getElementById('sadhanaStreakBadge').textContent = `${state.sadhana.streak} day streak`;
    document.getElementById('sadhanaProgressFill').style.width = `${pct}%`;

    list.innerHTML = state.sadhana.tasks.map(t => `
        <li class="sadhana-item ${t.done ? 'done' : ''}">
            <label>
                <input type="checkbox" data-id="${escapeHtml(t.id)}" ${t.done ? 'checked' : ''}>
                <span>${escapeHtml(t.text)}</span>
            </label>
            ${t.custom ? `<button type="button" class="sadhana-del" data-del-sadhana="${escapeHtml(t.id)}" aria-label="Remove item">&times;</button>` : ''}
        </li>
    `).join('');
}

function handleSevaSubmit(e) {
    e.preventDefault();
    const category = document.getElementById('sevaCategory').value;
    const minutes = Math.max(0, Number(document.getElementById('sevaMinutes').value) || 0);
    const note = document.getElementById('sevaNote').value.trim();
    const share = document.getElementById('sevaShareToFeed').checked;
    if (!note) return;

    const entry = {
        id: `seva-${Date.now()}`,
        category,
        minutes,
        note,
        createdAt: Date.now()
    };
    state.sevaLog.unshift(entry);
    saveSevaLog();

    // Auto-tick Seva item in today's sadhana if present
    const sadhanaSeva = state.sadhana.tasks.find(t => t.id === 'sad-5' && !t.done);
    if (sadhanaSeva) {
        sadhanaSeva.done = true;
        updateStreakIfComplete();
        saveSadhana();
        renderSadhana();
    }

    if (share) {
        const author = document.getElementById('postAuthor').value.trim() || 'Devotee';
        state.posts.unshift({
            id: `post-seva-${Date.now()}`,
            author,
            category: 'Seva',
            title: `${category}${minutes ? ` · ${minutes} min` : ''}`,
            content: note,
            tag: 'Seva',
            image: '',
            likes: 0,
            liked: false,
            saved: false,
            studyStatus: '',
            createdAt: Date.now(),
            comments: []
        });
        savePosts();
        renderAll();
    }

    document.getElementById('sevaNote').value = '';
    document.getElementById('sevaMinutes').value = '';
    document.getElementById('sevaShareToFeed').checked = false;
    renderSevaLog();
    showToast(share ? 'Seva logged and shared to the feed!' : 'Seva act logged with gratitude.');
}

function renderSevaLog() {
    document.getElementById('sevaTotalActs').textContent = state.sevaLog.length;
    const totalMin = state.sevaLog.reduce((sum, s) => sum + (Number(s.minutes) || 0), 0);
    const hrs = totalMin >= 60 ? `${(totalMin / 60).toFixed(1)}h` : `${totalMin}m`;
    document.getElementById('sevaTotalHours').textContent = hrs;

    const list = document.getElementById('sevaLogList');
    if (state.sevaLog.length === 0) {
        list.innerHTML = `<li class="muted-text">No seva acts logged yet. Record your first offering on the left.</li>`;
        return;
    }

    list.innerHTML = state.sevaLog.slice(0, 12).map(s => `
        <li class="seva-entry">
            <div class="seva-entry-head">
                <span class="seva-entry-cat">${escapeHtml(s.category)}</span>
                <span class="seva-entry-meta">${s.minutes ? `${s.minutes} min · ` : ''}${formatTimeAgo(s.createdAt)}</span>
            </div>
            <p>${escapeHtml(s.note)}</p>
        </li>
    `).join('');
}

// Dhyana Timer
const BREATH_PHASES = [
    { name: 'inhale', label: 'Inhale deeply...', sec: 4 },
    { name: 'hold', label: 'Hold gently...', sec: 4 },
    { name: 'exhale', label: 'Exhale softly...', sec: 4 }
];

function toggleDhyana() {
    if (state.dhyana.running) {
        stopDhyana();
        return;
    }
    playTempleBell();
    state.dhyana.running = true;
    document.getElementById('dhyanaStartBtn').textContent = 'Pause';
    let breathTick = 0;
    state.dhyana.intervalId = setInterval(() => {
        state.dhyana.remainingSec -= 1;
        const phase = BREATH_PHASES[Math.floor(breathTick / 4) % BREATH_PHASES.length];
        breathTick += 1;
        const ring = document.getElementById('breathRing');
        ring.className = `breath-ring ${phase.name}`;
        document.getElementById('dhyanaPhase').textContent = phase.label;

        if (state.dhyana.remainingSec <= 0) {
            stopDhyana();
            state.dhyana.sessions += 1;
            writeStorage(STORAGE_KEYS.dhyanaSessions, String(state.dhyana.sessions));
            state.dhyana.remainingSec = state.dhyana.durationMin * 60;
            playTempleBell();
            document.getElementById('dhyanaPhase').textContent = 'Shanti · Session complete';
            showToast('Dhyana complete. Om Shanti Shanti Shanti.');
        }
        renderDhyana();
    }, 1000);
}

function stopDhyana() {
    state.dhyana.running = false;
    clearInterval(state.dhyana.intervalId);
    state.dhyana.intervalId = null;
    document.getElementById('dhyanaStartBtn').textContent = 'Begin Dhyana';
    document.getElementById('breathRing').className = 'breath-ring';
}

function resetDhyana() {
    stopDhyana();
    state.dhyana.remainingSec = state.dhyana.durationMin * 60;
    document.getElementById('dhyanaPhase').textContent = 'Ready for stillness';
    renderDhyana();
}

function renderDhyana() {
    const mins = Math.floor(state.dhyana.remainingSec / 60);
    const secs = state.dhyana.remainingSec % 60;
    document.getElementById('dhyanaDisplay').textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    document.getElementById('dhyanaSessionsText').textContent = `${state.dhyana.sessions} peaceful ${state.dhyana.sessions === 1 ? 'session' : 'sessions'} completed`;
}

// =========================================================
// Japa Mala Counter
// =========================================================
function renderCustomMantras() {
    const select = document.getElementById('mantraSelect');
    const existing = new Set([...select.options].map(o => o.value));
    state.customMantras.forEach(m => {
        if (!existing.has(m)) {
            const opt = document.createElement('option');
            opt.value = m;
            opt.textContent = m;
            select.appendChild(opt);
        }
    });
    select.value = state.japa.mantra;
}

function tapJapaBead() {
    state.japa.count += 1;
    if (state.japa.count >= 108) {
        state.japa.count = 0;
        state.japa.malas += 1;
        if (state.japaSound) playTempleBell();
        showToast(`Mala ${state.japa.malas} completed with devotion!`);
        const sadhanaJapa = state.sadhana.tasks.find(t => t.id === 'sad-2' && !t.done);
        if (sadhanaJapa) {
            sadhanaJapa.done = true;
            updateStreakIfComplete();
            saveSadhana();
            renderSadhana();
        }
    } else {
        playBeadTick();
    }
    saveJapa();
    renderJapa();
}

function renderJapa() {
    document.getElementById('japaCount').textContent = state.japa.count;
    const fill = document.getElementById('japaRingFill');
    const offset = JAPA_CIRCUMFERENCE * (1 - Math.min(1, state.japa.count / 108));
    fill.style.strokeDashoffset = `${offset}`;
    document.getElementById('japaMalas').textContent = `${state.japa.malas} ${state.japa.malas === 1 ? 'mala' : 'malas'} completed · Tap or press Space`;
    document.getElementById('japaSoundToggle').textContent = state.japaSound ? 'Sound On' : 'Muted';
}

// =========================================================
// Images & Posts
// =========================================================
function handleFileSelect(e) {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) {
        if (file) showToast('Please select a valid image file.');
        e.target.value = '';
        return;
    }
    const reader = new FileReader();
    reader.onload = ev => {
        const img = new Image();
        img.onload = () => {
            const maxDim = 960;
            let { width, height } = img;
            if (width > maxDim || height > maxDim) {
                if (width > height) { height = Math.round((height * maxDim) / width); width = maxDim; }
                else { width = Math.round((width * maxDim) / height); height = maxDim; }
            }
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            canvas.getContext('2d').drawImage(img, 0, 0, width, height);
            state.attachedImageData = canvas.toDataURL('image/jpeg', 0.8);
            document.getElementById('postImageUrl').value = '';
            showImagePreview(state.attachedImageData);
        };
        img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
}

function handleUrlInput(e) {
    const url = e.target.value.trim();
    if (isSafeImageUrl(url)) {
        state.attachedImageData = '';
        showImagePreview(url);
    } else if (!url && !state.attachedImageData) {
        document.getElementById('imagePreviewWrap').hidden = true;
    }
}

function showImagePreview(src) {
    document.getElementById('imagePreview').src = src;
    document.getElementById('imagePreviewWrap').hidden = false;
}

function clearAttachedImage() {
    state.attachedImageData = '';
    document.getElementById('postImageFile').value = '';
    document.getElementById('postImageUrl').value = '';
    document.getElementById('imagePreview').src = '';
    document.getElementById('imagePreviewWrap').hidden = true;
}

function isSafeImageUrl(url) {
    if (!url) return false;
    if (url.startsWith('data:image/')) return true;
    try {
        const parsed = new URL(url);
        return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch { return false; }
}

function handleCreatePost(e) {
    e.preventDefault();
    const authorEl = document.getElementById('postAuthor');
    const contentEl = document.getElementById('postContent');
    const urlEl = document.getElementById('postImageUrl');
    const formError = document.getElementById('formError');

    const content = contentEl.value.trim();
    if (!content) {
        formError.textContent = 'Please write a message, verse, or seva story before posting.';
        contentEl.focus();
        return;
    }
    const rawUrl = urlEl.value.trim();
    if (rawUrl && !isSafeImageUrl(rawUrl)) {
        formError.textContent = 'Please enter a valid http:// or https:// image URL.';
        return;
    }

    const author = authorEl.value.trim() || 'Devotee';
    state.posts.unshift({
        id: `post-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        author,
        category: document.getElementById('postCategory').value,
        title: document.getElementById('postTitle').value.trim(),
        content,
        tag: normalizeTag(document.getElementById('postTag').value),
        image: state.attachedImageData || (isSafeImageUrl(rawUrl) ? rawUrl : ''),
        likes: 0,
        liked: false,
        saved: false,
        studyStatus: '',
        createdAt: Date.now(),
        comments: []
    });
    savePosts();
    writeStorage(STORAGE_KEYS.author, author);

    document.getElementById('postTitle').value = '';
    contentEl.value = '';
    document.getElementById('postTag').value = '';
    clearAttachedImage();
    document.getElementById('charCount').textContent = '0 chars';
    formError.textContent = '';

    state.filter = 'All';
    state.statusFilter = 'all';
    state.activeTag = '';
    state.search = '';
    document.getElementById('searchInput').value = '';
    document.getElementById('statusFilterSelect').value = 'all';

    renderAll();
    showToast('Your post has been shared with the Sangam.');
    document.getElementById('feed').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function handlePostListClick(e) {
    const tagBtn = e.target.closest('.tag-badge');
    if (tagBtn) {
        state.activeTag = tagBtn.dataset.tag;
        renderFeed();
        renderTagCloud();
        return;
    }
    const imgWrap = e.target.closest('.post-image-wrap');
    if (imgWrap) {
        const img = imgWrap.querySelector('img');
        if (img?.src) openLightbox(img.src, img.alt);
        return;
    }
    const actionBtn = e.target.closest('[data-action]');
    if (!actionBtn) return;

    const { id, action } = actionBtn.dataset;
    const post = state.posts.find(p => p.id === id);
    if (!post) return;

    if (action === 'read') {
        openReaderModal(id);
    } else if (action === 'cycle-status') {
        post.studyStatus = STATUS_CYCLE[post.studyStatus || 'to_learn'] || 'learning';
        savePosts();
        renderAll();
        showToast(`${post.title || 'Post'} marked as ${STATUS_LABELS[post.studyStatus]}.`);
    } else if (action === 'like') {
        post.liked = !post.liked;
        post.likes = Math.max(0, post.likes + (post.liked ? 1 : -1));
        savePosts();
        renderFeed();
        renderStats();
    } else if (action === 'save') {
        post.saved = !post.saved;
        savePosts();
        renderAll();
        showToast(post.saved ? 'Saved to your collection.' : 'Removed from saved.');
    } else if (action === 'comments') {
        if (state.openCommentIds.has(id)) state.openCommentIds.delete(id);
        else state.openCommentIds.add(id);
        renderFeed();
    } else if (action === 'copy') {
        const text = [post.title, post.content, `— ${post.author}`].filter(Boolean).join('\n\n');
        navigator.clipboard?.writeText(text).then(
            () => showToast('Copied to clipboard.'),
            () => showToast('Could not copy automatically.')
        );
    } else if (action === 'edit') {
        openEditModal(post);
    } else if (action === 'delete') {
        if (confirm('Delete this post from the feed?')) {
            state.posts = state.posts.filter(p => p.id !== id);
            state.openCommentIds.delete(id);
            savePosts();
            renderAll();
            showToast('Post deleted.');
        }
    }
}

function handleCommentSubmit(e) {
    const form = e.target.closest('.comment-form');
    if (!form) return;
    e.preventDefault();
    const post = state.posts.find(p => p.id === form.dataset.postId);
    if (!post) return;
    const text = form.querySelector('input').value.trim();
    if (!text) return;
    const author = document.getElementById('postAuthor').value.trim() || 'Devotee';
    if (!Array.isArray(post.comments)) post.comments = [];
    post.comments.push({ id: `c-${Date.now()}`, author, text, createdAt: Date.now() });
    savePosts();
    renderFeed();
    showToast('Reflection added.');
}

// =========================================================
// Reader Modal, Edit Modal, Lightbox
// =========================================================
function openReaderModal(postId) {
    const post = state.posts.find(p => p.id === postId);
    if (!post) return;
    state.readerPostId = postId;

    const catEl = document.getElementById('readerCategory');
    catEl.textContent = post.category;
    catEl.setAttribute('data-cat', post.category);

    const tagEl = document.getElementById('readerTag');
    if (post.tag) { tagEl.textContent = `#${post.tag}`; tagEl.hidden = false; }
    else { tagEl.hidden = true; }

    document.getElementById('readerTitle').textContent = post.title || post.category;
    const readerMeta = document.getElementById('readerMeta');
    if (isSacredLibraryPost(post)) {
        readerMeta.textContent = '';
        readerMeta.hidden = true;
    } else {
        readerMeta.textContent = `${post.author} · ${formatTimeAgo(post.createdAt)}`;
        readerMeta.hidden = false;
    }
    document.getElementById('readerContent').textContent = post.content;

    const imgWrap = document.getElementById('readerImageWrap');
    if (isSafeImageUrl(post.image)) {
        document.getElementById('readerImage').src = post.image;
        imgWrap.hidden = false;
    } else {
        imgWrap.hidden = true;
    }

    const statusBtn = document.getElementById('readerStatusBtn');
    if (post.studyStatus) {
        const icon = post.studyStatus === 'learned' ? '✓' : post.studyStatus === 'learning' ? '◐' : '○';
        statusBtn.textContent = `${icon} ${STATUS_LABELS[post.studyStatus]}`;
        statusBtn.setAttribute('data-status', post.studyStatus);
        statusBtn.hidden = false;
    } else {
        statusBtn.hidden = true;
    }

    document.getElementById('readerModal').hidden = false;
}

function stepReader(delta) {
    const list = getFilteredPosts();
    if (list.length === 0) return;
    const idx = list.findIndex(p => p.id === state.readerPostId);
    const nextIdx = (idx + delta + list.length) % list.length;
    openReaderModal(list[nextIdx].id);
}

function closeReaderModal() {
    document.getElementById('readerModal').hidden = true;
    state.readerPostId = null;
}

function openEditModal(post) {
    document.getElementById('editPostId').value = post.id;
    document.getElementById('editAuthor').value = post.author;
    document.getElementById('editCategory').value = post.category;
    document.getElementById('editTitle').value = post.title || '';
    document.getElementById('editTag').value = post.tag || '';
    document.getElementById('editStatus').value = post.studyStatus || '';
    document.getElementById('editContent').value = post.content;
    document.getElementById('editModal').hidden = false;
    document.getElementById('editContent').focus();
}

function closeEditModal() { document.getElementById('editModal').hidden = true; }

function handleEditSubmit(e) {
    e.preventDefault();
    const post = state.posts.find(p => p.id === document.getElementById('editPostId').value);
    if (!post) return;
    const content = document.getElementById('editContent').value.trim();
    if (!content) return;
    post.author = document.getElementById('editAuthor').value.trim() || 'Devotee';
    post.category = document.getElementById('editCategory').value;
    post.title = document.getElementById('editTitle').value.trim();
    post.tag = normalizeTag(document.getElementById('editTag').value);
    post.studyStatus = document.getElementById('editStatus').value;
    post.content = content;
    post.userEdited = true;
    savePosts();
    closeEditModal();
    renderAll();
    showToast('Post updated.');
}

function openLightbox(src, alt) {
    document.getElementById('lightboxImg').src = src;
    document.getElementById('lightboxImg').alt = alt || 'Preview';
    document.getElementById('imageLightbox').hidden = false;
}

function closeLightbox() {
    document.getElementById('imageLightbox').hidden = true;
    document.getElementById('lightboxImg').src = '';
}

// =========================================================
// Backup Export / Import
// =========================================================
function exportBackupJson() {
    const payload = {
        app: 'Bhakti & Seva',
        exportedAt: new Date().toISOString(),
        posts: state.posts,
        japa: state.japa,
        customMantras: state.customMantras,
        sadhana: state.sadhana,
        sevaLog: state.sevaLog,
        dhyanaSessions: state.dhyana.sessions
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bhakti-and-seva-backup-${getTodayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup file downloaded.');
}

function importBackupJson(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
        try {
            const data = JSON.parse(ev.target.result);
            if (!Array.isArray(data.posts)) throw new Error('Invalid');
            state.posts = data.posts;
            if (data.japa) state.japa = data.japa;
            if (Array.isArray(data.customMantras)) state.customMantras = data.customMantras;
            if (data.sadhana?.tasks) state.sadhana = data.sadhana;
            if (Array.isArray(data.sevaLog)) state.sevaLog = data.sevaLog;
            if (typeof data.dhyanaSessions === 'number') {
                state.dhyana.sessions = data.dhyanaSessions;
                writeStorage(STORAGE_KEYS.dhyanaSessions, String(data.dhyanaSessions));
            }
            savePosts();
            saveJapa();
            writeStorage(STORAGE_KEYS.customMantras, JSON.stringify(state.customMantras));
            saveSadhana();
            saveSevaLog();
            renderCustomMantras();
            renderJapa();
            renderSadhana();
            renderSevaLog();
            renderDhyana();
            renderAll();
            showToast('Backup restored successfully!');
        } catch {
            showToast('Could not read that backup file.');
        }
    };
    reader.readAsText(file);
    e.target.value = '';
}

// =========================================================
// Rendering
// =========================================================
function renderAll() {
    renderFilterBar();
    renderFeed();
    renderStats();
    renderTagCloud();
}

function renderFilterBar() {
    const bar = document.getElementById('filterBar');
    const counts = new Map();
    let savedCount = 0;
    state.posts.forEach(p => {
        counts.set(p.category, (counts.get(p.category) || 0) + 1);
        if (p.saved) savedCount += 1;
    });
    const ordered = [
        ...FEED_CATEGORIES.filter(c => counts.has(c)),
        ...[...counts.keys()].filter(c => !FEED_CATEGORIES.includes(c))
    ];
    const pills = [
        { key: 'All', label: `All (${state.posts.length})`, saved: false },
        ...ordered.map(cat => ({ key: cat, label: `${cat} (${counts.get(cat)})`, saved: false })),
        { key: 'Saved', label: `Saved (${savedCount})`, saved: true }
    ];
    bar.innerHTML = pills.map(p => `
        <button type="button" class="filter-pill ${p.saved ? 'filter-pill-saved' : ''} ${state.filter === p.key ? 'active' : ''}" data-filter="${escapeHtml(p.key)}" role="tab" aria-selected="${state.filter === p.key}">
            ${escapeHtml(p.label)}
        </button>
    `).join('');
}

function getFilteredPosts() {
    let list = [...state.posts];
    if (state.filter === 'Saved') list = list.filter(p => p.saved);
    else if (state.filter !== 'All') list = list.filter(p => p.category === state.filter);

    if (state.statusFilter !== 'all') list = list.filter(p => p.studyStatus === state.statusFilter);
    if (state.activeTag) {
        const t = state.activeTag.toLowerCase();
        list = list.filter(p => (p.tag || '').toLowerCase() === t);
    }
    if (state.search) {
        const q = state.search;
        list = list.filter(p =>
            (p.title || '').toLowerCase().includes(q) ||
            (p.content || '').toLowerCase().includes(q) ||
            (p.author || '').toLowerCase().includes(q) ||
            (p.tag || '').toLowerCase().includes(q) ||
            (p.category || '').toLowerCase().includes(q)
        );
    }
    if (state.sort === 'popular') list.sort((a, b) => b.likes - a.likes || b.createdAt - a.createdAt);
    else if (state.sort === 'title') list.sort((a, b) => (a.title || a.content).localeCompare(b.title || b.content));
    else if (state.sort === 'oldest') list.sort((a, b) => a.createdAt - b.createdAt);
    else list.sort((a, b) => b.createdAt - a.createdAt);
    return list;
}

function renderFeed() {
    const postsList = document.getElementById('postsList');
    const emptyState = document.getElementById('emptyState');
    const banner = document.getElementById('activeTagBanner');
    if (state.activeTag) {
        banner.hidden = false;
        document.getElementById('activeTagName').textContent = `#${state.activeTag}`;
    } else {
        banner.hidden = true;
    }

    const filtered = getFilteredPosts();
    if (filtered.length === 0) {
        postsList.innerHTML = '';
        emptyState.hidden = false;
        return;
    }
    emptyState.hidden = true;
    postsList.innerHTML = filtered.map(renderPostCard).join('');
}

function isSacredLibraryPost(post) {
    return String(post.id || '').startsWith('sacred-') ||
        post.author === 'Bhakti Study List' ||
        post.author === 'Bhakti & Seva Collection';
}

function renderPostCard(post) {
    const isVerse = ['Shloka', 'Ashtakam', 'Stotram', 'Sahasranamam', 'Dandakam', 'Suktam', 'Mantra', 'Aarti'].includes(post.category);
    const hideAuthorHeader = isSacredLibraryPost(post);
    const commentsOpen = state.openCommentIds.has(post.id);
    const comments = Array.isArray(post.comments) ? post.comments : [];
    const safeImg = isSafeImageUrl(post.image) ? escapeHtml(post.image) : '';
    const initial = escapeHtml((post.author || 'D').charAt(0).toUpperCase());
    const status = post.studyStatus || '';
    const statusIcon = status === 'learned' ? '✓' : status === 'learning' ? '◐' : '○';
    const rawContent = post.content || '';
    const lineCount = rawContent.split('\n').length;
    const isLong = rawContent.length > 340 || lineCount > 8;

    return `
        <article class="post-card ${status === 'learned' ? 'is-learned' : ''} ${post.category === 'Seva' ? 'is-seva' : ''}" data-post-id="${escapeHtml(post.id)}">
            <div class="post-meta-top ${hideAuthorHeader ? 'compact-meta' : ''}">
                ${hideAuthorHeader ? '' : `
                    <div class="author-block">
                        <div class="avatar" aria-hidden="true">${initial}</div>
                        <div>
                            <div class="author-name">${escapeHtml(post.author)}</div>
                            <div class="post-time">${formatTimeAgo(post.createdAt)}</div>
                        </div>
                    </div>
                `}
                <div class="post-badges">
                    <span class="category-badge" data-cat="${escapeHtml(post.category)}">${escapeHtml(post.category)}</span>
                    ${post.textBadge ? `<span class="text-status-pill">${escapeHtml(post.textBadge)}</span>` : ''}
                    ${post.tag ? `<button type="button" class="tag-badge" data-tag="${escapeHtml(post.tag)}">#${escapeHtml(post.tag)}</button>` : ''}
                </div>
            </div>

            ${post.title ? `<h3 class="post-title">${escapeHtml(post.title)}</h3>` : ''}
            <div class="post-body ${isVerse ? 'verse-style' : ''} ${isLong ? 'is-collapsed' : ''}">${escapeHtml(rawContent)}</div>
            ${isLong ? `<button type="button" class="read-more-btn" data-action="read" data-id="${escapeHtml(post.id)}">Read full ${escapeHtml(post.category.toLowerCase())} &rarr;</button>` : ''}

            ${safeImg ? `
                <div class="post-image-wrap">
                    <img src="${safeImg}" alt="${escapeHtml(post.title || post.category)}" loading="lazy">
                </div>
            ` : ''}

            <div class="post-actions">
                <div class="actions-left">
                    ${status ? `
                        <button type="button" class="status-btn" data-action="cycle-status" data-id="${escapeHtml(post.id)}" data-status="${escapeHtml(status)}" title="Cycle learning status">
                            <span aria-hidden="true">${statusIcon}</span>
                            <span>${STATUS_LABELS[status] || 'To Learn'}</span>
                        </button>
                    ` : ''}
                    <button type="button" class="action-btn ${post.liked ? 'liked' : ''}" data-action="like" data-id="${escapeHtml(post.id)}">
                        <svg viewBox="0 0 20 20" width="15" height="15" fill="${post.liked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.7"><path d="M10 17s-6.5-4.1-6.5-9A3.8 3.8 0 0 1 10 5.4 3.8 3.8 0 0 1 16.5 8c0 4.9-6.5 9-6.5 9z"/></svg>
                        <span>${post.likes}</span>
                    </button>
                    <button type="button" class="action-btn" data-action="comments" data-id="${escapeHtml(post.id)}">
                        <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3.5 4.5h13v9.2h-7l-3.5 2.8v-2.8h-2.5z"/></svg>
                        <span>${comments.length}</span>
                    </button>
                    <button type="button" class="action-btn ${post.saved ? 'saved' : ''}" data-action="save" data-id="${escapeHtml(post.id)}">
                        <svg viewBox="0 0 20 20" width="15" height="15" fill="${post.saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.7"><path d="M5.5 3.5h9v13l-4.5-3-4.5 3z"/></svg>
                        <span>${post.saved ? 'Saved' : 'Save'}</span>
                    </button>
                    <button type="button" class="action-btn" data-action="read" data-id="${escapeHtml(post.id)}">Read</button>
                    <button type="button" class="action-btn" data-action="copy" data-id="${escapeHtml(post.id)}">Copy</button>
                </div>
                <div class="actions-right">
                    <button type="button" class="action-btn" data-action="edit" data-id="${escapeHtml(post.id)}">Edit</button>
                    <button type="button" class="action-btn danger" data-action="delete" data-id="${escapeHtml(post.id)}">Delete</button>
                </div>
            </div>

            ${commentsOpen ? `
                <div class="comments-panel">
                    ${comments.length === 0 ? `<p class="muted-text">No reflections yet. Share a kind word below.</p>` : comments.map(c => `
                        <div class="comment-item">
                            <div class="comment-head">
                                <span class="comment-author">${escapeHtml(c.author)}</span>
                                <span class="comment-time">${formatTimeAgo(c.createdAt)}</span>
                            </div>
                            <p class="comment-text">${escapeHtml(c.text)}</p>
                        </div>
                    `).join('')}
                    <form class="comment-form" data-post-id="${escapeHtml(post.id)}">
                        <input type="text" maxlength="400" placeholder="Add a devotional reflection..." required>
                        <button type="submit" class="btn btn-primary btn-sm">Reply</button>
                    </form>
                </div>
            ` : ''}
        </article>
    `;
}

function renderStats() {
    document.getElementById('statPosts').textContent = state.posts.length;
    document.getElementById('statLearned').textContent = state.posts.filter(p => p.studyStatus === 'learned').length;
    document.getElementById('statSaved').textContent = state.posts.filter(p => p.saved).length;
}

function renderTagCloud() {
    const cloud = document.getElementById('tagCloud');
    const counts = new Map();
    state.posts.forEach(p => {
        const tag = (p.tag || '').trim();
        if (tag) counts.set(tag, (counts.get(tag) || 0) + 1);
    });
    const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    cloud.innerHTML = sorted.map(([tag, count]) => `
        <button type="button" class="cloud-tag ${state.activeTag === tag ? 'active' : ''}" data-tag="${escapeHtml(tag)}">
            #${escapeHtml(tag)} (${count})
        </button>
    `).join('');
}

function renderDailyShloka() {
    const v = DAILY_SHLOKAS[state.shlokaIndex];
    document.getElementById('shlokaText').textContent = v.text;
    document.getElementById('shlokaMeaning').textContent = v.meaning;
    document.getElementById('shlokaSource').textContent = `— ${v.source}`;
}

// Helpers
function normalizeTag(raw) { return (raw || '').trim().replace(/^#+/, '').slice(0, 40); }

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function formatTimeAgo(timestamp) {
    const diff = Math.max(0, Math.floor((Date.now() - Number(timestamp)) / 1000));
    if (diff < 60) return 'Just now';
    const min = Math.floor(diff / 60);
    if (min < 60) return `${min}m ago`;
    const hrs = Math.floor(min / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    if (days < 7) return `${days}d ago`;
    return new Date(timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2900);
}
