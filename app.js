/**
 * Namaste Telangana GenAI Editorial Assistant - Core Application Logic
 * Implements client-side Gemini API connections, real-time typing effects,
 * smartphone push notification previews, and high-fidelity mock generators.
 * Includes English Translation Helper overlays for non-Telugu users.
 */

// Preset Telugu News Data with English Helper Translations
const PRESETS = {
    it: {
        title: "హైదరాబాద్‌లో ఐటీ రంగం విస్తరణ: ద్వితీయ శ్రేణి నగరాలకు ఐటీ హబ్‌లు",
        content: `తెలంగాణ రాష్ట్రంలో ఐటీ పరిశ్రమను కేవలం హైదరాబాద్ మహానగరానికే పరిమితం చేయకుండా ద్వితీయ శ్రేణి నగరాలకు సైతం విజయవంతంగా విస్తరిస్తున్నారు. నూతన ఐటీ విధానం ప్రకారం వరంగల్, కరీంనగర్, ఖమ్మం, నిజామాబాద్, మహబూబ్‌నగర్ మరియు నల్గొండ వంటి ప్రముక జిల్లాలలో ఆధునిక ఐటీ టవర్లను ప్రభుత్వం నిర్మించింది.

ఈ ప్రాంతాల్లో ఇప్పటికే సైయంట్, టెక్ మహీంద్రా వంటి ప్రఖ్యాత బహుళజాతి కంపెనీలు తమ కార్యకలాపాలను ప్రారంభించాయి. దీనివల్ల వేలాది మంది స్థానిక గ్రామీణ ప్రతిభావంతులైన యువతకు తమ సొంత ప్రాంతాల్లోనే ఐటీ రంగంలో ఉద్యోగాలు లభిస్తున్నాయి. హైదరాబాద్‌పై మౌలిక వసతుల భారాన్ని తగ్గించడంతో పాటు ప్రాంతీయ సమతుల్య అభివృద్ధిని సాధించడమే ఈ ప్రాజెక్ట్ యొక్క ప్రధాన లక్ష్యమని అధికారులు వెల్లడించారు. భవిష్యత్తులో మరిన్ని పట్టణాలకు ఐటీ రంగ సేవలను విస్తరించాలని ప్రభుత్వం ముమ్మరంగా సన్నాహాలు చేస్తోంది.`,
        data: {
            summary: "హైదరాబాద్‌కే పరిమితం కాకుండా వరంగల్, ఖమ్మం, కరీంనగర్ వంటి ద్వితీయ శ్రేణి నగరాలకూ తెలంగాణ ఐటీ రంగం విస్తరిస్తోంది. కొత్త ఐటీ టవర్ల ఏర్పాటుతో స్థానిక యువతకు సొంత జిల్లాల్లోనే వేలాది ఉద్యోగ అవకాశాలు లభిస్తున్నాయి.",
            summary_en: "The Telangana IT industry is expanding beyond Hyderabad to tier-2 cities. The construction of new IT towers in districts like Warangal, Khammam, and Karimnagar is providing thousands of tech jobs to local youth in their hometowns.",
            highlights: [
                "తెలంగాణ ఐటీ రంగాన్ని ద్వితీయ శ్రేణి నగరాలలో విస్తరించేందుకు ప్రత్యేక ప్రణాళికలు.",
                "వరంగల్, కరీంనగర్, ఖమ్మం వంటి జిల్లాల్లో అందుబాటులోకి వచ్చిన అత్యాధునిక ఐటీ టవర్లు.",
                "ప్రముఖ బహుళజాతి సంస్థలు కార్యకలాపాలు ప్రారంభించడంతో స్థానిక యువతకు ఉపాధి అవకాశం.",
                "హైదరాబాద్ నగరంపై జనాభా మరియు మౌలిక వసతుల ఒత్తిడిని తగ్గించడమే ప్రధాన లక్ష్యం."
            ],
            highlights_en: [
                "Special strategies to expand Telangana's IT sector into tier-2 cities.",
                "Operational state-of-the-art IT towers established in Warangal, Karimnagar, and Khammam.",
                "MNCs starting operations locally, providing tech employment to rural graduates.",
                "The core goal is to reduce infrastructure load and density stress on Hyderabad."
            ],
            whatsapp: `*తెలంగాణ ఐటీ వికేంద్రీకరణ సక్సెస్!* 🚀

హైదరాబాద్‌కే పరిమితం కాకుండా వరంగల్, ఖమ్మం, కరీంనగర్ వంటి ద్వితీయ శ్రేణి నగరాలకూ ఐటీ హబ్‌లు విస్తరిస్తున్నాయి. స్థానిక యువతకు సొంత జిల్లాల్లోనే ఉద్యోగాలు లభిస్తున్నాయి.

పూర్తి వివరాల కోసం లింక్ క్లిక్ చేయండి! 👇
https://telanganatoday.com/
#TelanganaIT #Warangal #Khammam #NamasteTelangana`,
            whatsapp_en: `*Telangana IT Decentralization Success!* 🚀

IT hubs are expanding to Tier-2 cities like Warangal, Khammam, and Karimnagar. Local graduates are securing jobs in their hometowns.

Find out details here! 👇
https://telanganatoday.com/
#TelanganaIT #Jobs #NamasteTelangana`,
            twitter: `తెలంగాణలో ద్వితీయ శ్రేణి నగరాలకూ ఐటీ రంగం విస్తరణ! వరంగల్, ఖమ్మం, కరీంనగర్‌లలో ఐటీ టవర్లతో స్థానిక యువతకు వేలాది ఉద్యోగ అవకాశాలు. ఐటీ రంగాన్ని వికేంద్రీకరిస్తున్న ప్రభుత్వం. 💻✨ #TelanganaIT #Decentralization #Jobs #NamasteTelangana`,
            twitter_en: `Telangana IT sector decentralization expands to Tier-2 towns! New IT towers in Warangal, Khammam, and Karimnagar provide thousands of local tech jobs, easing pressure on Hyderabad. 💻✨ #TelanganaIT #Jobs #NamasteTelangana`,
            pushTitle: "ఐటీ వికేంద్రీకరణ సక్సెస్! 💻",
            pushTitle_en: "IT Decentralization Success! 💻",
            pushBody: "ద్వితీయ శ్రేణి నగరాలకు విస్తరిస్తున్న ఐటీ హబ్‌లు.. వరంగల్, ఖమ్మంలో ఉద్యోగాల జాతర!",
            pushBody_en: "IT hubs expanding to Tier-2 cities. Job opportunities soar in Warangal and Khammam!"
        }
    },
    budget: {
        title: "తెలంగాణ బడ్జెట్ 2026: సంక్షేమం, వ్యవసాయ రంగానికి పెద్దపీట",
        content: `తెలంగాణ ప్రభుత్వం ప్రవేశపెట్టిన వార్షిక బడ్జెట్‌లో గ్రామీణ ఆర్థిక వ్యవస్థ బలోపేతం, రైతు సంక్షేమం మరియు సామాజిక భద్రతకు అత్యధిక ప్రాధాన్యత లభించింది. వ్యవసాయ అనుబంధ రంగాలు, సాగునీటి పారుదల ప్రాజెక్టులకు బడ్జెట్‌లో భారీ నిధులు కేటాయించినట్లు ఆర్థిక మంత్రి సభలో ప్రకటించారు.

ముఖ్యంగా రైతు భరోసా పథకం కింద రైతులకు పెట్టుబడి సహాయాన్ని సకాలంలో అందించేందుకు ప్రత్యేక నిధిని సమకూర్చారు. దీంతో పాటు ఉచిత విద్యుత్ పథకాన్ని నిరంతరాయంగా కొనసాగించడానికి అవసరమైన కేటాయింపులు జరిపారు. బలహీన వర్గాల విద్య, వైద్య సౌకర్యాలను మెరుగుపరచడం కోసం విద్యా సంస్థల ఆధునీకరణకు బడ్జెట్‌లో గణనీయమైన నిధులను ప్రభుత్వం ప్రతిపాదించింది. మౌలిక వసతుల పెంపుదలకు కూడా ఇందులో సమ ప్రాధాన్యత కల్పించబడింది.`,
        data: {
            summary: "తెలంగాణ ప్రభుత్వం ప్రవేశపెట్టిన బడ్జెట్ లో వ్యవసాయం, రైతు భరోసా, ఉచిత విద్యుత్ మరియు సామాజిక సంక్షేమ పథకాలకు భారీ నిధులు కేటాయించారు. గ్రామీణ ఆర్థిక వ్యవస్థ మరియు మౌలిక వసతుల బలోపేతానికి పెద్దపీట వేశారు.",
            summary_en: "The newly proposed Telangana budget allocates massive funding towards agriculture, the Rythu Bharosa investment support scheme, free electricity, and social welfare programs, prioritizing rural development.",
            highlights: [
                "వ్యవసాయం మరియు సాగునీటి పారుదల రంగాలకు అత్యధిక నిధులు కేటాయింపు.",
                "రైతు భరోసా పథకానికి ముందస్తు నిధుల కేటాయింపుతో సాగు సహాయం భద్రత.",
                "ఉచిత విద్యుత్ సరఫరా మరియు బలహీన వర్గాల సంక్షేమానికి బడ్జెట్‌లో ప్రత్యేక నిధులు.",
                "ग్రామీణ ప్రాంతాలలో పాఠశాలలు, వైద్యశాలలు ఆధునీకరించడానికి అధిక నిధుల ప్రతిపాదన."
            ],
            highlights_en: [
                "Highest budget allocations assigned to agriculture and irrigation sectors.",
                "Advance financial reserves allocated to Rythu Bharosa for farmers' investment support.",
                "Dedicated resources budgeted to maintain continuous free power supplies.",
                "Significant infrastructure modernization proposed for rural schools and clinics."
            ],
            whatsapp: `*తెలంగాణ బడ్జెట్ 2026 ముఖ్యాంశాలు!* 🌾💰

ఈసారి బడ్జెట్‌లో రైతు సంక్షేమం, వ్యవసాయ రంగానికి పెద్దపీట వేశారు. రైతు భరోసా, ఉచిత విద్యుత్ పథకాలకు నిధుల కేటాయింపు పూర్తి వివరాలు తెలుసుకోండి! 👇

పూర్తి వివరాల కోసం లింక్ క్లిక్ చేయండి! 👇
https://telanganatoday.com/
#TelanganaBudget #RythuBharosa #Welfare #NamasteTelangana`,
            whatsapp_en: `*Telangana Budget 2026 Key Highlights!* 🌾💰

This budget prioritizes farmers' welfare and rural economy. Big allocations for Rythu Bharosa and free power schemes.

Learn more details here! 👇
https://telanganatoday.com/
#TelanganaBudget #RythuBharosa #NamasteTelangana`,
            twitter: `వ్యవసాయం, సంక్షేమానికి పెద్దపీట వేస్తూ తెలంగాణ బడ్జెట్! రైతు భరోసా మరియు ఉచిత విద్యుత్ పథకాలకు భారీ కేటాయింపులు. గ్రామీణ తెలంగాణ అభివృద్ధికి ప్రభుత్వం సరికొత్త ప్రణాళికలు. 🌾🚜 #TelanganaBudget #FarmersFirst #NamasteTelangana`,
            twitter_en: `Telangana Budget prioritizes farming and welfare! Massive funding for Rythu Bharosa investment aid and free electricity schemes. Focus on rural prosperity. 🌾🚜 #TelanganaBudget #FarmersFirst #NamasteTelangana`,
            pushTitle: "తెలంగాణ బడ్జెట్ 2026 🌾💰",
            pushTitle_en: "Telangana Budget 2026 🌾💰",
            pushBody: "వ్యవసాయం, రైతు భరోసా, ఉచిత విద్యుత్ పథకాల కోసం భారీ కేటాయింపులు.. ముఖ్యాంశాలు చూడండి!",
            pushBody_en: "Massive funding for farmers and power grids. Read the key highlights of the budget!"
        }
    },
    culture: {
        title: "తెలంగాణ పూల పండుగ బతుకమ్మ: విశ్వవ్యాప్తమైన సంస్కృతి",
        content: `తెలంగాణ రాష్ట్ర పండుగ అయిన బతుకమ్మ సంబురాలు రాష్ట్రవ్యాప్తంగా అంగరంగ వైభవంగా ప్రారంభమయ్యాయి. ప్రకృతిని పూజించే ఈ విశిష్ట పండుగలో ఆడపడుచులు రంగురంగుల తంగేడు, గునుగు, చామంతి మరియు గులాబీ పువ్వులతో బతుకమ్మలను అందంగా అలంకరించి పూజిస్తున్నారు. 

ఇప్పుడు బతుకమ్మ ఉత్సవాలు తెలంగాణ సరిహద్దులు దాటి విశ్వవ్యాప్తంగా ఘనంగా జరుగుతున్నాయి. అమెరికా, లండన్, ఆస్ట్రేలియా మరియు గల్ఫ్ దేశాలలో స్థిరపడిన తెలుగు సంఘాల ఆధ్వర్యంలో వేలాది మంది మహిళలు సంప్రదాయ దుస్తులుధరించి బతుకమ్మ ఆడటంతో పాటు సంస్కృతిని కాపాడుకుంటున్నారు. ప్రభుత్వం తరపున ఆడపడుచులకు బతుకమ్మ చీరల పంపిణీ కార్యక్రమం విజయవంతంగా ముగిసింది. శాంతిభద్రతల పరిరక్షణ కోసం చెరువుల వద్ద గట్టి పోలీస్ బందోబస్తు మరియు ప్రత్యేక లైటింగ్ ఏర్పాట్లను నిర్వహించారు.`,
        data: {
            summary: "తెలంగాణ సంస్కృతికి నిదర్శనమైన బతుకమ్మ పండుగ ఉత్సవాలు రాష్ట్రవ్యాప్తంగా వైభవంగా ప్రారంభమయ్యాయి. లండన్, అమెరికా వంటి దేశాల్లోనూ తెలుగు మహిళలు ఈ వేడుకలను అత్యంత భక్తిశ్రద్ధలతో జరుపుకుంటున్నారు.",
            summary_en: "Bathukamma, the iconic flower festival celebrating nature, has launched in grand style across Telangana and is being celebrated globally by Telugu associations in the US, UK, and Australia.",
            highlights: [
                "ప్రకృతిని ఆరాధించే విశిష్ట పూల పండుగ బతుకమ్మ రాష్ట్రవ్యాప్తంగా ఘనంగా ప్రారంభం.",
                "రంగురంగుల స్థానిక పూలతో బతుకమ్మలను అలంకరించి సామూహిక పూజలు చేసిన మహిళలు.",
                "అమెరికా, లండన్, గల్ఫ్ దేశాల్లో నివసిస్తున్న ఎన్ఆర్ఐల ఆధ్వర్యంలో గ్లోబల్ బతుకమ్మ వేడుకలు.",
                "ప్రభుత్వం తరపున బతుకమ్మ చీరల పంపిణీ మరియు చెరువుల వద్ద తగిన రక్షణ ఏర్పాట్లు పూర్తి."
            ],
            highlights_en: [
                "Bathukamma, a unique floral festival worshipping nature, begins across the state.",
                "Women decorate floral cones using local seasonal flowers and perform group dances.",
                "Telugu diaspora organizations arrange global Bathukamma festivals in US, UK, and Gulf.",
                "Government completes state saree distribution, securing lake immersion sites with patrols."
            ],
            whatsapp: `*విశ్వవ్యాప్తంగా బతుకమ్మ సంబరాలు!* 🌸🌼

మన తెలంగాణ పూల పండుగ బతుకమ్మ విశ్వవ్యాప్తమైంది. లండన్ నుండి అమెరికా వరకు తెలుగు ఆడపడుచులు జరుపుకుంటున్న బతుకమ్మ వేడుకల ప్రత్యేక కవరేజ్ చూడండి!

పూర్తి వివరాల కోసం లింక్ క్లిక్ చేయండి! 👇
https://telanganatoday.com/
#Bathukamma #TelanganaCulture #Festivals #NamasteTelangana`,
            whatsapp_en: `*Bathukamma Celebrated Globally!* 🌸🌼

Telangana's beautiful floral festival has gone global. Captivating coverage of celebrations from London to USA.

View the full gallery! 👇
https://telanganatoday.com/
#Bathukamma #TelanganaCulture #NamasteTelangana`,
            twitter: `ధూంధాంగా బతుకమ్మ సంబరాలు! 🌸✨ ప్రకృతిని ఆరాధిస్తూ, రంగురంగుల పూలతో సాగే తెలంగాణ సంస్కృతికి నిదర్శనం మన బతుకమ్మ. ప్రపంచవ్యాప్తంగా ఘనంగా జరుగుతున్న వేడుకలు. #Bathukamma #TelanganaFestival #GlobalTelugu #NamasteTelangana`,
            twitter_en: `Dhoom-Dhaam Bathukamma celebrations! 🌸✨ A vibrant tribute to nature decorated with colorful flowers, representing Telangana's cultural heritage globally. #Bathukamma #TelanganaFestival #NamasteTelangana`,
            pushTitle: "బతుకమ్మ సంబరాలు! 🌸✨",
            pushTitle_en: "Bathukamma Festivities! 🌸✨",
            pushBody: "ప్రపంచవ్యాప్తంగా ఘనంగా ప్రారంభమైన బతుకమ్మ వేడుకలు.. లండన్, అమెరికాలో సందడి చేసిన తెలుగు ఆడపడుచులు!",
            pushBody_en: "Flower festival kicks off worldwide. Grand celebrations reported in London, Chicago, and Sydney!"
        }
    }
};

// Application State Variables
let selectedPreset = 'it';
let isGenerating = false;
let showEnglishHelper = true; // Enabled by default to guide English speakers

// DOM Elements
const articleInput = document.getElementById('telugu-article-input');
const inputCharCount = document.getElementById('input-char-count');
const btnGenerate = document.getElementById('btn-generate');
const btnPaste = document.getElementById('btn-paste');

// Settings Elements
const btnOpenSettings = document.getElementById('btn-open-settings');
const btnCloseModal = document.getElementById('btn-close-modal');
const settingsModal = document.getElementById('settings-modal');
const btnSaveSettings = document.getElementById('btn-save-settings');
const btnClearSettings = document.getElementById('btn-clear-settings');
const apiKeyInput = document.getElementById('gemini-api-key');
const btnToggleKeyVisibility = document.getElementById('btn-toggle-key-visibility');

// Views
const placeholderView = document.getElementById('placeholder-view');
const loadingView = document.getElementById('loading-view');
const dashboardView = document.getElementById('dashboard-view');
const outputSection = document.getElementById('output-section');
const loaderMessage = document.getElementById('loader-message');

// Output DOM elements
const tldrText = document.getElementById('tldr-text');
const tldrTextEn = document.getElementById('tldr-text-en');
const tldrTranslationContainer = document.getElementById('tldr-translation-container');
const highlightsList = document.getElementById('highlights-list');
const waShareContent = document.getElementById('wa-share-content');
const waShareContentEn = document.getElementById('wa-share-content-en');
const waTranslationContainer = document.getElementById('wa-translation-container');
const twitterPostContent = document.getElementById('twitter-post-content');
const twitterPostContentEn = document.getElementById('twitter-post-content-en');
const twitterTranslationContainer = document.getElementById('twitter-translation-container');

// Push Mockup Elements
const pushTitle = document.getElementById('push-title');
const pushBody = document.getElementById('push-body');
const pushTitleEn = document.getElementById('push-title-en');
const pushBodyEn = document.getElementById('push-body-en');
const pushTeluguBlock = document.getElementById('push-telugu-block');
const pushEnglishBlock = document.getElementById('push-english-block');
const pushActionLbl = document.getElementById('push-action-lbl');

const outputToneLbl = document.getElementById('output-tone-lbl');
const lengthValIndicator = document.getElementById('length-val');
const summaryLengthSlider = document.getElementById('summary-length');
const mockupClock = document.getElementById('mockup-clock');
const btnToggleTranslation = document.getElementById('btn-toggle-translation');

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    loadApiKey();
    initializeClock();
    setupPresetListeners();
    setupTabListeners();
    setupChannelListeners();
    setupModalListeners();
    setupTextEditorListeners();
    setupTranslationToggleListener();
    
    // Select first preset by default
    loadPreset('it');
});

// Update the Smartphone Clock in real-time
function initializeClock() {
    const updateTime = () => {
        const now = new Date();
        let hours = now.getHours();
        let minutes = now.getMinutes();
        hours = hours < 10 ? '0' + hours : hours;
        minutes = minutes < 10 ? '0' + minutes : minutes;
        mockupClock.textContent = `${hours}:${minutes}`;
    };
    updateTime();
    setInterval(updateTime, 60000);
}

// Preset Loader setup
function setupPresetListeners() {
    const presetButtons = document.querySelectorAll('.preset-btn');
    presetButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            presetButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const presetName = btn.dataset.preset;
            selectedPreset = presetName;
            loadPreset(presetName);
        });
    });
}

function loadPreset(presetName) {
    if (presetName === 'custom') {
        articleInput.value = '';
        inputCharCount.textContent = '0 characters';
        articleInput.focus();
        return;
    }
    
    const preset = PRESETS[presetName];
    if (preset) {
        // Clear value and animate loading of preset text
        articleInput.value = '';
        let charIndex = 0;
        const speed = 3; // Speeds up the typing of raw text
        
        function typePreset() {
            if (charIndex < preset.content.length) {
                articleInput.value += preset.content.charAt(charIndex);
                charIndex++;
                inputCharCount.textContent = `${articleInput.value.length} characters`;
                // Auto scroll to bottom
                articleInput.scrollTop = articleInput.scrollHeight;
                setTimeout(typePreset, speed);
            } else {
                articleInput.focus();
            }
        }
        typePreset();
    }
}

// Ingestion text events
function setupTextEditorListeners() {
    articleInput.addEventListener('input', () => {
        inputCharCount.textContent = `${articleInput.value.length} characters`;
        // If typing custom text, mark Preset as Custom
        if (selectedPreset !== 'custom') {
            const presets = document.querySelectorAll('.preset-btn');
            presets.forEach(b => b.classList.remove('active'));
            document.querySelector('[data-preset="custom"]').classList.add('active');
            selectedPreset = 'custom';
        }
    });

    btnPaste.addEventListener('click', async () => {
        try {
            const text = await navigator.clipboard.readText();
            articleInput.value = text;
            inputCharCount.textContent = `${text.length} characters`;
            
            // Toggle to custom preset since user pasted clipboard content
            const presets = document.querySelectorAll('.preset-btn');
            presets.forEach(b => b.classList.remove('active'));
            document.querySelector('[data-preset="custom"]').classList.add('active');
            selectedPreset = 'custom';
            
            showToast('Text pasted from clipboard!', 'success');
        } catch (err) {
            showToast('Unable to read clipboard. Please paste manually.', 'error');
        }
    });

    // Length Slider Value Indicator
    const sliderLabels = ['Concise (TL;DR)', 'Balanced', 'Detailed'];
    summaryLengthSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value);
        lengthValIndicator.textContent = sliderLabels[val - 1];
    });

    // Trigger Generator
    btnGenerate.addEventListener('click', generateSummary);
    
    // Output reset buttons
    document.getElementById('btn-reset-output').addEventListener('click', () => {
        placeholderView.classList.remove('hidden');
        dashboardView.classList.add('hidden');
        loadingView.classList.add('hidden');
        showToast('Output panel cleared', 'info');
    });
}

// Tab panel triggers
function setupTabListeners() {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const targetPanel = tab.dataset.tab;
            const panels = document.querySelectorAll('.tab-panel');
            panels.forEach(p => p.classList.remove('active'));
            document.getElementById(targetPanel).classList.add('active');
            
            // Re-trigger Smartphone animation if App push tab is selected
            if (targetPanel === 'tab-channels') {
                const activeChanBtn = document.querySelector('.channel-menu-btn.active');
                if (activeChanBtn && activeChanBtn.dataset.channel === 'push') {
                    triggerPushAnimation();
                }
            }
        });
    });
}

// Channel display sub-tabs
function setupChannelListeners() {
    const channelBtns = document.querySelectorAll('.channel-menu-btn');
    channelBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            channelBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const targetChannel = btn.dataset.channel;
            const displayCards = document.querySelectorAll('.channel-preview-card');
            displayCards.forEach(c => c.classList.remove('active'));
            document.getElementById(`channel-${targetChannel}`).classList.add('active');
            
            if (targetChannel === 'push') {
                triggerPushAnimation();
            }
        });
    });
    
    // Copy content listeners
    const copyBtns = document.querySelectorAll('.btn-copy');
    copyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.copyTarget;
            const textToCopy = document.getElementById(targetId);
            
            if (textToCopy) {
                // For custom elements (e.g. lists), extract plain text content
                let content = '';
                if (textToCopy.tagName === 'UL') {
                    const listItems = textToCopy.querySelectorAll('li');
                    listItems.forEach((li, idx) => {
                        // Extract only telugu portion of text, avoiding English sub translation spans
                        const teluguTextNode = li.firstChild;
                        if (teluguTextNode) {
                            content += `• ${teluguTextNode.textContent.trim()}\n`;
                        }
                    });
                } else {
                    content = textToCopy.innerText;
                }
                
                navigator.clipboard.writeText(content).then(() => {
                    // Update button temporarily
                    const originalHTML = btn.innerHTML;
                    btn.innerHTML = `<i class="fa-solid fa-check"></i> Copied!`;
                    btn.style.borderColor = 'var(--success)';
                    showToast('Copied to clipboard successfully!', 'success');
                    
                    setTimeout(() => {
                        btn.innerHTML = originalHTML;
                        btn.style.borderColor = '';
                    }, 2000);
                });
            }
        });
    });
}

// English helper translation toggle
function setupTranslationToggleListener() {
    btnToggleTranslation.addEventListener('click', () => {
        showEnglishHelper = !showEnglishHelper;
        btnToggleTranslation.classList.toggle('active', showEnglishHelper);
        btnToggleTranslation.innerHTML = showEnglishHelper 
            ? `<i class="fa-solid fa-language"></i> English Helper: ON` 
            : `<i class="fa-solid fa-language"></i> English Helper: OFF`;
            
        updateTranslationUIVisibility();
        showToast(showEnglishHelper ? "English helper translations active" : "English helpers deactivated", "info");
    });
}

function updateTranslationUIVisibility() {
    const translationBlocks = document.querySelectorAll('.translation-block');
    translationBlocks.forEach(block => {
        block.classList.toggle('hidden', !showEnglishHelper);
    });
    
    const inlineTranslations = document.querySelectorAll('.highlight-en-sub');
    inlineTranslations.forEach(inline => {
        inline.classList.toggle('hidden', !showEnglishHelper);
    });

    // Toggle Smartphone screen layout
    if (showEnglishHelper) {
        pushTeluguBlock.classList.add('hidden');
        pushEnglishBlock.classList.remove('hidden');
        pushActionLbl.textContent = "Tap to open article";
    } else {
        pushTeluguBlock.classList.remove('hidden');
        pushEnglishBlock.classList.add('hidden');
        pushActionLbl.textContent = "చదవడానికి నొక్కండి";
    }
}

// Trigger mobile notification pop animation
function triggerPushAnimation() {
    const notifCard = document.querySelector('.phone-notification');
    if (notifCard) {
        notifCard.style.animation = 'none';
        notifCard.offsetHeight; /* trigger reflow */
        notifCard.style.animation = 'notification-drop 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.2) forwards';
    }
}

// Modal handling logic
function setupModalListeners() {
    btnOpenSettings.addEventListener('click', () => {
        settingsModal.classList.add('active');
        apiKeyInput.value = localStorage.getItem('gemini_api_key') || '';
    });
    
    btnCloseModal.addEventListener('click', () => {
        settingsModal.classList.remove('active');
    });
    
    settingsModal.addEventListener('click', (e) => {
        if (e.target === settingsModal) {
            settingsModal.classList.remove('active');
        }
    });

    btnToggleKeyVisibility.addEventListener('click', () => {
        const type = apiKeyInput.getAttribute('type') === 'password' ? 'text' : 'password';
        apiKeyInput.setAttribute('type', type);
        
        const icon = btnToggleKeyVisibility.querySelector('i');
        icon.classList.toggle('fa-eye');
        icon.classList.toggle('fa-eye-slash');
    });

    btnSaveSettings.addEventListener('click', () => {
        const key = apiKeyInput.value.trim();
        if (key) {
            localStorage.setItem('gemini_api_key', key);
            showToast('Gemini API Key saved successfully!', 'success');
            btnOpenSettings.innerHTML = `<i class="fa-solid fa-gear" style="color: var(--success);"></i> Settings`;
        } else {
            localStorage.removeItem('gemini_api_key');
            showToast('Settings cleared.', 'info');
            btnOpenSettings.innerHTML = `<i class="fa-solid fa-gear"></i> Settings`;
        }
        settingsModal.classList.remove('active');
    });

    btnClearSettings.addEventListener('click', () => {
        localStorage.removeItem('gemini_api_key');
        apiKeyInput.value = '';
        btnOpenSettings.innerHTML = `<i class="fa-solid fa-gear"></i> Settings`;
        showToast('Saved settings cleared.', 'info');
        settingsModal.classList.remove('active');
    });
}

function loadApiKey() {
    const savedKey = localStorage.getItem('gemini_api_key');
    if (savedKey) {
        btnOpenSettings.innerHTML = `<i class="fa-solid fa-gear" style="color: var(--success);"></i> Settings`;
    }
}

// Toast notification alert helper
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'success' ? 'toast-success' : ''}`;
    
    let iconClass = 'fa-circle-info';
    if (type === 'success') iconClass = 'fa-circle-check';
    if (type === 'error') iconClass = 'fa-circle-exclamation';
    
    toast.innerHTML = `<i class="fa-solid ${iconClass}"></i> ${message}`;
    container.appendChild(toast);
    
    // Auto dismiss after 3 seconds
    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Dynamic word-by-word fade animation renderer
function renderWordByWord(targetElement, text, callback) {
    targetElement.innerHTML = '';
    const words = text.split(' ');
    
    words.forEach((word, index) => {
        const span = document.createElement('span');
        span.className = 'word';
        span.textContent = word;
        span.style.animationDelay = `${index * 0.08}s`;
        targetElement.appendChild(span);
        
        // Add spaces after words, except for the last one
        if (index < words.length - 1) {
            targetElement.appendChild(document.createTextNode(' '));
        }
    });

    if (callback) {
        const totalDuration = words.length * 80 + 300;
        setTimeout(callback, totalDuration);
    }
}

// Stagger list elements rendering with English sub-translations
function renderStaggeredList(targetContainer, arrayItems, translationItems) {
    targetContainer.innerHTML = '';
    arrayItems.forEach((item, index) => {
        const li = document.createElement('li');
        li.className = 'telugu-text-render';
        
        // Add raw Telugu text
        li.textContent = item;
        
        // Add English Translation sub-block if available
        if (translationItems && translationItems[index]) {
            const spanEn = document.createElement('span');
            spanEn.className = 'highlight-en-sub';
            spanEn.textContent = translationItems[index];
            if (!showEnglishHelper) {
                spanEn.classList.add('hidden');
            }
            li.appendChild(spanEn);
        }
        
        li.style.animationDelay = `${index * 0.2}s`;
        targetContainer.appendChild(li);
    });
}

// API Generation Control Action
async function generateSummary() {
    const rawArticle = articleInput.value.trim();
    if (!rawArticle) {
        showToast('Please insert a news article in the text area first!', 'error');
        return;
    }

    if (isGenerating) return;
    isGenerating = true;

    // UI Updates: switch views to Loading
    placeholderView.classList.add('hidden');
    dashboardView.classList.add('hidden');
    loadingView.classList.remove('hidden');

    const selectedToneRadio = document.querySelector('input[name="tone"]:checked');
    const editorialTone = selectedToneRadio ? selectedToneRadio.value : 'formal';
    const lengthVal = parseInt(summaryLengthSlider.value);
    
    // Dynamic loader status text for immersion
    const loadingStates = [
        "Inhaling news article syntax...",
        "Decoding Telugu sentence structures...",
        "Analyzing local semantic highlights...",
        "Generating parallel English translations...",
        "Formatting WhatsApp templates...",
        "Generating smartphone push notifications..."
    ];
    let msgIdx = 0;
    const intervalId = setInterval(() => {
        msgIdx = (msgIdx + 1) % loadingStates.length;
        loaderMessage.textContent = loadingStates[msgIdx];
    }, 1200);

    const apiKey = localStorage.getItem('gemini_api_key');
    let summaryResult = null;

    try {
        if (apiKey) {
            // Live Gemini API client connection
            summaryResult = await callGeminiAPI(rawArticle, lengthVal, editorialTone, apiKey);
        } else {
            // Simulated Response with fallbacks
            await new Promise(resolve => setTimeout(resolve, 2500)); // Mimic networking latency
            summaryResult = getSimulationResponse(rawArticle, lengthVal, editorialTone);
        }
    } catch (error) {
        console.error("Summarization engine failure:", error);
        showToast("Gemini API call failed. Reverting to smart demo mock summary.", "error");
        summaryResult = getSimulationResponse(rawArticle, lengthVal, editorialTone);
    } finally {
        clearInterval(intervalId);
    }

    // Bind values to UI Output Panels
    isGenerating = false;
    loadingView.classList.add('hidden');
    dashboardView.classList.remove('hidden');
    
    // Label Updates
    outputToneLbl.textContent = editorialTone;
    
    // Animate summary typing effect
    renderWordByWord(tldrText, summaryResult.summary);
    tldrTextEn.textContent = summaryResult.summary_en || '';
    
    // Stagger bullet highlights with parallel translations
    renderStaggeredList(highlightsList, summaryResult.highlights, summaryResult.highlights_en);
    
    // Render Channel Previews
    waShareContent.innerText = summaryResult.whatsapp;
    waShareContentEn.innerText = summaryResult.whatsapp_en || '';
    
    twitterPostContent.innerText = summaryResult.twitter;
    twitterPostContentEn.innerText = summaryResult.twitter_en || '';
    
    // Check Twitter character counts
    const charLen = summaryResult.twitter.length;
    twitterCharCount.textContent = `${charLen} / 280 chars`;
    if (charLen > 280) {
        twitterCharCount.classList.add('danger');
    } else {
        twitterCharCount.classList.remove('danger');
    }

    // Set phone notifications (Telugu & English)
    pushTitle.textContent = summaryResult.pushTitle;
    pushBody.textContent = summaryResult.pushBody;
    pushTitleEn.textContent = summaryResult.pushTitle_en || '';
    pushBodyEn.textContent = summaryResult.pushBody_en || '';

    // Apply visibilities
    updateTranslationUIVisibility();

    // Reset default active tab
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(t => t.classList.remove('active'));
    document.querySelector('[data-tab="tab-tldr"]').classList.add('active');
    
    const panels = document.querySelectorAll('.tab-panel');
    panels.forEach(p => p.classList.remove('active'));
    document.getElementById('tab-tldr').classList.add('active');

    showToast("Telugu News Summary Synthesized!", "success");
}

// Direct fetch request client-side to Gemini API Studio
async function callGeminiAPI(article, lengthVal, tone, apiKey) {
    const lengths = ["brief (1-2 sentences)", "balanced (a robust paragraph)", "detailed (2 detailed paragraphs)"];
    const targetLength = lengths[lengthVal - 1];

    const systemPrompt = `You are a Telugu News Desk Chief AI Editor for "Namaste Telangana" (నమస్తే తెలంగాణ) newspaper.
Your task is to analyze the user's Telugu article and generate structured editorial formats, along with parallel English helper translations for editors who do not read Telugu.
You MUST respond strictly in valid JSON format. Do not wrap it in markdown code fences.
Output structure:
{
  "summary": "Short summary in beautiful, natural Telugu according to specified length.",
  "summary_en": "Accurate English translation of the generated Telugu summary.",
  "highlights": ["3 to 4 core bullet points in Telugu"],
  "highlights_en": ["Direct English translation of the Telugu bullet points, in matching index order."],
  "whatsapp": "Pre-formatted shareable text in Telugu with bold formatting (*bold*) and relevant emojis.",
  "whatsapp_en": "Pre-formatted shareable text in English representing the Telugu WhatsApp template.",
  "twitter": "A short engaging tweet caption in Telugu (less than 240 chars) including hashtags like #NamasteTelangana.",
  "twitter_en": "A short engaging tweet caption in English corresponding to the Telugu tweet.",
  "pushTitle": "Short catchy notification title (4-6 words) in Telugu.",
  "pushTitle_en": "English translation of the push title.",
  "pushBody": "Catchy notification brief (10-12 words) in Telugu.",
  "pushBody_en": "English translation of the push notification brief."
}`;

    const userPrompt = `News Article to Summarize:
"${article}"

Summarization Directives:
- Target Summary Length: ${targetLength}
- Editorial Tone: ${tone} (Formal News, Engaging, or WhatsApp-ready)
- Language: Telugu (Native script) with parallel English translations.

Format the entire response as a direct JSON object containing: summary, summary_en, highlights, highlights_en, whatsapp, whatsapp_en, twitter, twitter_en, pushTitle, pushTitle_en, pushBody, pushBody_en. Ensure proper escaping for quotes.`;

    const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: userPrompt }] }],
                systemInstruction: { parts: [{ text: systemPrompt }] },
                generationConfig: {
                    responseMimeType: "application/json",
                    temperature: 0.2
                }
            })
        }
    );

    if (!response.ok) {
        const errText = await response.text();
        throw new Error(`API Error ${response.status}: ${errText}`);
    }

    const resJson = await response.json();
    const cleanText = resJson.candidates[0].content.parts[0].text;
    
    // Parse the JSON output from Gemini
    return JSON.parse(cleanText.trim());
}

// Fallback smart mock dictionary generator
function getSimulationResponse(article, lengthVal, tone) {
    // If it maps to an existing preset, return pre-computed high quality Indic datasets
    if (selectedPreset !== 'custom' && PRESETS[selectedPreset]) {
        return PRESETS[selectedPreset].data;
    }
    
    // Otherwise, parse general text and generate dynamically constructed mock summaries
    const snippet = article.slice(0, 100) + '...';
    
    return {
        summary: `వ్యాసం సారాంశం: నమోదు చేసిన సమాచారం ప్రకారం, ఈ వార్తా నివేదికలోని ముఖ్యాంశాలు స్థానిక వ్యవహారాలు మరియు తాజా పరిణామాలను వివరిస్తాయి. తెలంగాణ ప్రజలకు మరియు పాఠకులకు ఈ వివరాలు అత్యంత ప్రాముఖ్యమైనవి.`,
        summary_en: "Article Summary: According to the entered text, the key highlights of this news report detail local affairs and recent updates. These details are highly important for local citizens.",
        highlights: [
            "పాఠకుల అవగాహన కోసం ఈ ప్రత్యేక వ్యాసంలో ప్రాథమిక నివేదికలను సమర్పించారు.",
            "మరింత లోతైన విశ్లేషణ కోసం సంబంధిత బృందాలు దర్యాప్తు చేస్తున్నట్లు సమాచారం.",
            "ఈ అంశానికి సంబంధించిన పూర్తి నివేదికలను త్వరలోనే అధికారికంగా వెల్లడిస్తారు."
        ],
        highlights_en: [
            "Preliminary reports have been submitted in this special article for reader awareness.",
            "Information indicates that relevant teams are investigating for deeper analysis.",
            "Complete reports relating to this subject will be officially released soon."
        ],
        whatsapp: `*తాజా వార్తలు - నమస్తే తెలంగాణ* 📢

వ్యాసం: ${snippet}

విషయంపై పూర్తి విశ్లేషణ మరియు మరిన్ని అప్‌డేట్ల కొరకు లింక్‌ను అనుసరించండి.

లింక్ క్లిక్ చేయండి 👇
https://telanganatoday.com/
#TelanganaNews #Breaking #NamasteTelangana`,
        whatsapp_en: `*Latest News - Namaste Telangana* 📢

Article: ${snippet}

Follow the link for complete analysis and further updates.

Click link 👇
https://telanganatoday.com/
#TelanganaNews #Breaking #NamasteTelangana`,
        twitter: `తాజా సమాచారం: నమోదు చేసిన కథనానికి సంబంధించిన సవివరమైన నివేదికలు మరియు ముఖ్యాంశాలు సిద్ధంగా ఉన్నాయి. మరిన్ని వివరాలు చదవండి. 📰✨ #TelanganaNews #BreakingNews #NamasteTelangana`,
        twitter_en: `Latest Update: Detailed reports and highlights relating to the submitted article are ready. Read more details here. 📰✨ #TelanganaNews #BreakingNews #NamasteTelangana`,
        pushTitle: "తాజా వార్తలు! 📰",
        pushTitle_en: "Latest News! 📰",
        pushBody: `వార్తా కథనానికి సంబంధించిన ముఖ్య ముఖ్యాంశాలు ఇప్పుడే అప్‌డేట్ చేయబడ్డాయి...`,
        pushBody_en: "Key highlights related to the news article have just been updated..."
    };
}
