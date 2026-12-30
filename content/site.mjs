/**
 * All the words and facts on the public site. Edit here, then run `npm run build`.
 *
 * Only write what is true and checked. A fact with `confirmed: false` is shown in the
 * preview build with a "to confirm" mark and is left out of the real build.
 */

export const SITE_URL = "https://shreenarayangaushala.org";
export const EMAIL = "sngsroffice@gmail.com";

/** Other spellings people search for. Used only in the details search engines read. */
export const ALSO_KNOWN_AS = ["Shri Narayan Gaushala", "Narayan Goshala", "Narayan Gaushala Radu", "नारायण गौशाला", "नारायण गोशाला", "श्री नारायण गोशाला रडू"];

/** From the registration certificate (Cooperative Department, Rajasthan), 13-02-2020. */
export const REGISTRATION = { number: "COOP/2020/BARMER/200178" };

/**
 * Where the gaushala is, from its Google Maps listing. The contact page shows that listing as a
 * live map. The distances there are Google Maps driving routes, read on 29-12-2026.
 */
export const MAP = {
  lat: 25.090071,
  lng: 71.531756,
  /** The listing's own id and name on Google Maps: the pin and its label come from these. */
  placeId: "0x3944f3ff45939c6b:0x757e856e6a8ca725",
  placeName: "Shri Narayan Gaushala Sansthan Rangu",
  /** How much ground the map shows when it opens, in metres across. Smaller is closer. */
  span: 115000,
  link: "https://maps.app.goo.gl/g7JmbUH5gd3Z5RTT8",
  directions: "https://www.google.com/maps/dir/?api=1&destination=25.090071%2C71.531756",
};

/** Mobile number for the public, given by the gaushala on 29-12-2026. */
export const PHONE = { value: "+91 99835 70542", confirmed: true };

/**
 * The Sansthan's official pages, shown as icons in the footer of every page, in this order.
 * To put one live: paste its full address in `url` and set `confirmed: true`.
 *   facebook   https://www.facebook.com/<page>
 *   whatsapp   https://wa.me/91XXXXXXXXXX (the number with 91 in front, no spaces) or a channel link
 *   instagram  https://www.instagram.com/<name>/
 *   youtube    https://www.youtube.com/@<name>
 * Until a link is confirmed the real site leaves its icon out. A confirmed https://wa.me/ link is also
 * shown as a button on the Donate page.
 */
export const OFFICIAL_LINKS = [
  { key: "facebook", url: "", confirmed: false },
  { key: "whatsapp", url: "https://wa.me/919983570542", confirmed: true },
  { key: "instagram", url: "https://www.instagram.com/shree_narayan_gaushala04/", confirmed: true },
  { key: "youtube", url: "", confirmed: false },
  { key: "email", url: `mailto:${EMAIL}`, confirmed: true },
];

/**
 * Bank and account number given by the gaushala on 29-12-2026; the IFSC is that of the Dhorimanna branch.
 * The account name is the one on the bank's own QR sheet; the owner agreed to it on 30-12-2026.
 */
export const BANK = {
  confirmed: true,
  accountNameHi: "श्री नारायण गौशाला संस्थान रडू चैनपुरा",
  accountNameEn: "Shree Narayan Gaushala Sansthan Radu Chainpura",
  accountNumber: "48550100017121",
  ifsc: "BARB0DHORIM",
  bankHi: "बैंक ऑफ बड़ौदा",
  bankEn: "Bank of Baroda",
  branchHi: "धोरीमन्ना",
  branchEn: "Dhorimanna",
};

/**
 * UPI, shown on the Donate page. Fill in the id (e.g. "name@bank"), put the QR picture in
 * `static/media/` and give its address in `qr`. Both are needed. The QR picture holds the id: if the id
 * changes, the picture must be made again. After any change, check with a small test payment.
 * Given by the gaushala on 29-12-2026.
 * `link` is what the bank's own QR code holds, and it is signed: keep every character. A payment with an unsigned
 * code of our own was refused ("Invalid UPI ID", 30-12-2026). The QR picture holds exactly this link.
 */
export const UPI = {
  id: "shree99835121@barodampay",
  link: "upi://pay?pa=shree99835121@barodampay&pn=SHREE%20NARAYAN%20GAUSHALA%20SANSTHAN%20RADU%20CHAINPURA&mc=&tn=Verified%20Merchant&am=&cu=INR&url=&mode=02&orgid=159012&mid=&msid=&mtid=&sign=MEUCIQClOQJmFsBpxGh6/DD49/1FDnCer8dBKXf9FrOT1mvbmQIgdQTicDPBTWm2D1ula0Z760n7HldfvBS/Gm7mpOorc78=",
  qr: "/media/upi-qr.png",
  confirmed: true,
};

export const T = {
  hi: {
    lang: "hi",
    home: "/",
    org: "श्री नारायण गौशाला संस्थान",
    orgShort: "नारायण गौशाला",
    place: "रडू (चैनपुरा), जिला बाड़मेर, राजस्थान",
    address: ["श्री नारायण गौशाला संस्थान", "रडू (चैनपुरा), जिला बाड़मेर", "राजस्थान 344704"],
    invocation: "॥ जय गोमाता ॥",
    skip: "सीधे मुख्य भाग पर जाएं",
    otherLang: "English",
    nav: { home: "मुख्य पृष्ठ", events: "कार्यक्रम", gallery: "गैलरी", donate: "सहयोग", contact: "संपर्क" },
    toConfirm: "पुष्टि बाकी",

    homeTitle: "श्री नारायण गौशाला संस्थान, रडू (चैनपुरा), बाड़मेर | नारायण गौशाला",
    homeDesc: "श्री नारायण गौशाला संस्थान, रडू (चैनपुरा), जिला बाड़मेर, राजस्थान की पंजीकृत गौशाला। गोवंश को आश्रय, चारा-पानी और देखभाल। दान और संपर्क की जानकारी।",
    tagline: "गोवंश को आश्रय, चारा-पानी और रोज की देखभाल।",
    ctaDonate: "सहयोग करें",
    artAlt: "चित्रकारी: रेत के टीले, खेजड़ी के पेड़, और झूल और माला पहने गाय अपने बछड़े के साथ। पीछे गौशाला की असली तस्वीरें बदलती रहती हैं",
    quickReg: "पंजीकृत संस्था",
    quickAsk: "कुछ भी पूछें",
    quickWay: "रास्ता देखें",
    quickWayFrom: "धोरीमन्ना से लगभग 18 किमी",

    aboutTitle: "संस्थान के बारे में",
    about: [
      "श्री नारायण गौशाला संस्थान राजस्थान के बाड़मेर जिले के रडू (चैनपुरा) गांव की गौशाला है। यहां गोवंश को रहने की जगह, चारा-पानी और देखभाल मिलती है।",
      "संस्थान 13 फरवरी 2020 को राजस्थान सोसाइटीज रजिस्ट्रेशन एक्ट, 1958 के तहत पंजीकृत हुआ। गौशाला दानदाताओं के सहयोग से चलती है।",
    ],
    regTitle: "पंजीयन",
    reg: [
      ["संस्था", "श्री नारायण गौशाला संस्थान, रडू चैनपुरा"],
      ["पंजीयन संख्या", REGISTRATION.number],
      ["पंजीयन की तारीख", "13 फरवरी 2020"],
      ["अधिनियम", "राजस्थान सोसाइटीज रजिस्ट्रेशन एक्ट, 1958"],
    ],

    workTitle: "गौशाला में क्या होता है",
    work: [
      ["आश्रय", "गोवंश को रहने की सुरक्षित जगह।"],
      ["चारा-पानी", "रोज का चारा, दाना और पानी।"],
      ["देखभाल", "कर्मचारी रोज गोवंश की देखभाल करते हैं।"],
      ["साफ हिसाब", "हर दान की रसीद दी जाती है और हर खर्च का वाउचर बनता है।"],
    ],

    helpTitle: "आप कैसे जुड़ सकते हैं",
    help: [
      ["दान दें", "UPI से, बैंक खाते में या गौशाला के कार्यालय में। हर दान की रसीद मिलती है।", "donate", "दान के तरीके देखें"],
      ["गौशाला आएं", "गौशाला आकर गोवंश और काम को खुद देखें।", "contact", "पता देखें"],
    ],

    eventsTitle: "कार्यक्रम",
    eventsPageTitle: "कार्यक्रम · श्री नारायण गौशाला, रडू (बाड़मेर)",
    eventsDesc: "श्री नारायण गौशाला संस्थान, रडू (चैनपुरा) के आने वाले और हो चुके कार्यक्रम: तारीख, समय और जगह।",
    eventsIntro: "गौशाला में होने वाले कार्यक्रमों की तारीख, समय और जगह।",
    nextEventTitle: "आगामी कार्यक्रम",
    upcomingTitle: "आने वाले कार्यक्रम",
    pastTitle: "हो चुके कार्यक्रम",
    eventsSoonHead: "तारीख जल्द बताई जाएगी",
    eventsSoon: "अगले कार्यक्रम की तारीख तय होते ही यहां लिखी जाएगी।",
    eventsAskDate: "व्हाट्सऐप पर तारीख पूछें",
    eventsAll: "सभी कार्यक्रम देखें",
    eventsAsk: "किसी कार्यक्रम के बारे में पूछना हो तो लिखें:",
    eventLabels: { date: "तारीख", time: "समय", place: "जगह" },
    dateRange: " से ",

    galleryTitle: "चित्र और वीडियो",
    galleryPageTitle: "चित्र और वीडियो · श्री नारायण गौशाला, रडू (बाड़मेर)",
    galleryDesc: "श्री नारायण गौशाला संस्थान, रडू (चैनपुरा) के चित्र और वीडियो: गौशाला, गोवंश और कार्यक्रम।",
    galleryIntro: "गौशाला, गोवंश और कार्यक्रमों की झलक।",
    photosTitle: "चित्र",
    videosTitle: "वीडियो",
    gallerySoon: "गौशाला के चित्र और वीडियो जल्द यहां लगाए जाएंगे।",
    photoOpen: "बड़ा करके देखें",
    photoClose: "बंद करें",
    photoSoon: "चित्र जल्द",
    videoSoon: "वीडियो जल्द",
    galleryVisit: "तब तक गौशाला आकर गोवंश और काम को खुद देखें।",
    galleryVisitLink: "पता और रास्ता देखें",
    galleryAll: "सभी चित्र और वीडियो देखें",
    watchVideo: "वीडियो देखें",

    donateTitle: "सहयोग करें",
    donatePageTitle: "गौशाला को दान दें · श्री नारायण गौशाला, रडू (बाड़मेर)",
    donateDesc: "श्री नारायण गौशाला संस्थान को दान कैसे दें: गौशाला कार्यालय में या बैंक खाते में। हर दान की रसीद दी जाती है।",
    donateIntro: "आपका दान गोवंश के चारे, पानी और देखभाल में लगता है। हर दान की रसीद दी जाती है।",
    officeTitle: "गौशाला के कार्यालय में",
    officeText: "गौशाला आकर कार्यालय में दान दें और उसी समय रसीद लें।",
    bankTitle: "बैंक खाते में",
    bankLabels: { name: "खाते का नाम", number: "खाता संख्या", ifsc: "IFSC", bank: "बैंक", branch: "शाखा" },
    upiTitle: "UPI से",
    upiText: "किसी भी UPI ऐप से QR कोड स्कैन करें या इस UPI ID पर भेजें:",
    upiOpen: "UPI ऐप खोलें",
    upiCopy: "UPI ID कॉपी करें",
    upiCopied: "कॉपी हो गया",
    upiHome: "UPI से दान दें",
    otherWays: "बैंक खाता और दूसरे तरीके",
    upiQrAlt: "गौशाला को UPI से दान देने का QR कोड",
    upiQrNote: "यह QR कोड दूसरे फोन से स्कैन करने के लिए है।",
    upiMissing: "UPI की जानकारी अभी नहीं दी गई",
    askWhatsapp: "व्हाट्सऐप पर पूछें",
    askCall: "फोन करें",
    receiptTitle: "रसीद पाएं",
    bankAfter: "पैसे भेजने के बाद अपना नाम, राशि और तारीख इस ईमेल पर लिखें, ताकि आपकी रसीद बन सके:",
    bankAsk: "बैंक खाते की जानकारी के लिए गौशाला के कार्यालय से पूछें या इस ईमेल पर लिखें:",
    privacyNote: "आपकी जानकारी कैसे रखी जाती है, यह",
    privacyLink: "गोपनीयता नीति",
    privacyNoteEnd: "में लिखा है।",

    contactTitle: "संपर्क",
    contactPageTitle: "संपर्क और पता · श्री नारायण गौशाला, रडू (बाड़मेर)",
    contactDesc: "श्री नारायण गौशाला संस्थान का पता, नक्शा, पहुंचने का रास्ता और ईमेल। रडू (चैनपुरा), जिला बाड़मेर, राजस्थान 344704।",
    reachTitle: "गौशाला कैसे पहुंचें",
    reach: [
      "गौशाला रडू गांव के पास है, राष्ट्रीय राजमार्ग 68 (बाड़मेर–सांचौर रोड) से थोड़ा अंदर। धोरीमन्ना से सांचौर की ओर चलें तो लगभग 18 किमी पर रडू आता है।",
      "आखिरी हिस्से के लिए “रास्ता देखें” बटन दबाएं: Google Maps आपके फोन पर गौशाला तक का रास्ता दिखाएगा।",
    ],
    reachTableTitle: "सड़क से दूरी",
    reachRows: [
      ["धोरीमन्ना", "लगभग 18 किमी · 25 मिनट"],
      ["गुड़ामालानी", "लगभग 29 किमी · 35 मिनट"],
      ["सांचौर", "लगभग 53 किमी · 1 घंटा"],
      ["बाड़मेर रेलवे स्टेशन", "लगभग 84 किमी · 1 घंटा 20 मिनट"],
      ["जोधपुर हवाई अड्डा", "लगभग 240 किमी · 4 घंटे"],
    ],
    reachNote: "दूरी और समय Google Maps के अनुसार हैं और लगभग हैं।",
    reachDirections: "Google Maps में रास्ता देखें",
    reachOpen: "नक्शा खोलें",
    mapTitle: "Google Maps पर श्री नारायण गौशाला संस्थान, रडू",
    addressTitle: "पता",
    emailTitle: "ईमेल",
    phoneTitle: "मोबाइल",
    phoneMissing: "मोबाइल नंबर अभी नहीं दिया गया",
    linksTitle: "सोशल मीडिया और ईमेल",
    linkNames: { facebook: "फेसबुक", whatsapp: "व्हाट्सऐप", instagram: "इंस्टाग्राम", youtube: "यूट्यूब", email: "ईमेल" },
    linkSoon: "जल्द आ रहा है",

    privacyTitle: "गोपनीयता नीति",
    notFoundTitle: "यह पेज नहीं मिला",
    notFoundText: "पता गलत है या पेज हटा दिया गया है।",
    notFoundLink: "मुख्य पृष्ठ पर जाएं",

    footReg: "पंजीयन सं.",
    footRights: "श्री नारायण गौशाला संस्थान",
  },

  en: {
    lang: "en",
    home: "/en/",
    org: "Shree Narayan Gaushala Sansthan",
    orgShort: "Narayan Gaushala",
    place: "Radu (Chainpura), Barmer district, Rajasthan",
    address: ["Shree Narayan Gaushala Sansthan", "Radu (Chainpura), Barmer district", "Rajasthan 344704, India"],
    invocation: "॥ जय गोमाता ॥",
    skip: "Skip to main content",
    otherLang: "हिन्दी",
    nav: { home: "Home", events: "Events", gallery: "Gallery", donate: "Donate", contact: "Contact" },
    toConfirm: "To confirm",

    homeTitle: "Shree Narayan Gaushala Sansthan, Radu (Chainpura), Barmer | Narayan Gaushala",
    homeDesc: "Shree Narayan Gaushala Sansthan is the registered gaushala (cow shelter) of Radu (Chainpura), Barmer district, Rajasthan. Shelter, fodder and care for cattle. How to donate and contact.",
    tagline: "Shelter, fodder, water and daily care for cattle.",
    ctaDonate: "Donate",
    artAlt: "Drawing: sand dunes, khejri trees, and a cow in a printed cloth and garland with her calf. Behind them, real pictures of the gaushala change slowly",
    quickReg: "Registered society",
    quickAsk: "Ask us anything",
    quickWay: "Get directions",
    quickWayFrom: "About 18 km from Dhorimanna",

    aboutTitle: "About the Sansthan",
    about: [
      "Shree Narayan Gaushala Sansthan is the gaushala of Radu (Chainpura) village in Barmer district, Rajasthan. Cattle here get a place to stay, fodder and water, and care.",
      "The Sansthan was registered on 13 February 2020 under the Rajasthan Societies Registration Act, 1958. The gaushala runs on the support of its donors.",
    ],
    regTitle: "Registration",
    reg: [
      ["Society", "Shree Narayan Gaushala Sansthan, Radu Chainpura"],
      ["Registration no.", REGISTRATION.number],
      ["Registered on", "13 February 2020"],
      ["Act", "Rajasthan Societies Registration Act, 1958"],
    ],

    workTitle: "What happens at the gaushala",
    work: [
      ["Shelter", "A safe place for cattle to stay."],
      ["Fodder and water", "Fodder, feed and water every day."],
      ["Care", "Staff look after the cattle every day."],
      ["Clear accounts", "Every donation gets a receipt and every expense has a voucher."],
    ],

    helpTitle: "How you can help",
    help: [
      ["Donate", "By UPI, into the bank account or at the gaushala office. Every donation gets a receipt.", "donate", "See how to donate"],
      ["Visit", "Come and see the cattle and the work for yourself.", "contact", "See the address"],
    ],

    eventsTitle: "Events",
    eventsPageTitle: "Events · Shree Narayan Gaushala, Radu (Barmer)",
    eventsDesc: "Upcoming and past events at Shree Narayan Gaushala Sansthan, Radu (Chainpura): date, time and place.",
    eventsIntro: "Dates, times and places of events at the gaushala.",
    nextEventTitle: "Upcoming event",
    upcomingTitle: "Upcoming events",
    pastTitle: "Past events",
    eventsSoonHead: "Date to be announced",
    eventsSoon: "The date of the next event will be put here as soon as it is fixed.",
    eventsAskDate: "Ask for the date on WhatsApp",
    eventsAll: "See all events",
    eventsAsk: "To ask about an event, write to:",
    eventLabels: { date: "Date", time: "Time", place: "Place" },
    dateRange: " to ",

    galleryTitle: "Photos and videos",
    galleryPageTitle: "Photos and videos · Shree Narayan Gaushala, Radu (Barmer)",
    galleryDesc: "Photos and videos of Shree Narayan Gaushala Sansthan, Radu (Chainpura): the gaushala, the cattle and its events.",
    galleryIntro: "A look at the gaushala, the cattle and the events.",
    photosTitle: "Photos",
    videosTitle: "Videos",
    gallerySoon: "Photos and videos of the gaushala will be put here soon.",
    photoOpen: "See the photo larger",
    photoClose: "Close",
    photoSoon: "Photo coming soon",
    videoSoon: "Video coming soon",
    galleryVisit: "Until then, come and see the cattle and the work for yourself.",
    galleryVisitLink: "See the address and the way",
    galleryAll: "See all photos and videos",
    watchVideo: "Watch the video",

    donateTitle: "Donate",
    donatePageTitle: "Donate to the gaushala · Shree Narayan Gaushala, Radu (Barmer)",
    donateDesc: "How to donate to Shree Narayan Gaushala Sansthan: at the gaushala office or into the bank account. Every donation gets a receipt.",
    donateIntro: "Your donation pays for fodder, water and care for the cattle. Every donation gets a receipt.",
    officeTitle: "At the gaushala office",
    officeText: "Give your donation at the office and take your receipt at once.",
    bankTitle: "Into the bank account",
    bankLabels: { name: "Account name", number: "Account number", ifsc: "IFSC", bank: "Bank", branch: "Branch" },
    upiTitle: "By UPI",
    upiText: "Scan the QR code with any UPI app, or send to this UPI ID:",
    upiOpen: "Open your UPI app",
    upiCopy: "Copy the UPI ID",
    upiCopied: "Copied",
    upiHome: "Donate by UPI",
    otherWays: "Bank account and other ways",
    upiQrAlt: "QR code for donating to the gaushala by UPI",
    upiQrNote: "This QR code is for scanning from another phone.",
    upiMissing: "UPI details not given yet",
    askWhatsapp: "Ask on WhatsApp",
    askCall: "Call us",
    receiptTitle: "Get your receipt",
    bankAfter: "After you send the money, write your name, the amount and the date to this email so that your receipt can be made:",
    bankAsk: "For the bank account details, ask at the gaushala office or write to:",
    privacyNote: "How your details are kept is set out in the",
    privacyLink: "privacy policy",
    privacyNoteEnd: ".",

    contactTitle: "Contact",
    contactPageTitle: "Contact and address · Shree Narayan Gaushala, Radu (Barmer)",
    contactDesc: "Address, map, how to reach and email of Shree Narayan Gaushala Sansthan, Radu (Chainpura), Barmer district, Rajasthan 344704.",
    reachTitle: "How to reach the gaushala",
    reach: [
      "The gaushala is near Radu village, a short way off National Highway 68 (the Barmer–Sanchore road). From Dhorimanna, drive towards Sanchore; Radu is about 18 km along.",
      "For the last stretch, press “Get directions”: Google Maps will show the way to the gaushala on your phone.",
    ],
    reachTableTitle: "Distance by road",
    reachRows: [
      ["Dhorimanna", "About 18 km · 25 minutes"],
      ["Gudamalani", "About 29 km · 35 minutes"],
      ["Sanchore", "About 53 km · 1 hour"],
      ["Barmer railway station", "About 84 km · 1 hour 20 minutes"],
      ["Jodhpur airport", "About 240 km · 4 hours"],
    ],
    reachNote: "Distances and times are from Google Maps and are approximate.",
    reachDirections: "Get directions in Google Maps",
    reachOpen: "Open the map",
    mapTitle: "Shree Narayan Gaushala Sansthan, Radu, on Google Maps",
    addressTitle: "Address",
    emailTitle: "Email",
    phoneTitle: "Mobile",
    phoneMissing: "Mobile number not given yet",
    linksTitle: "Social media and email",
    linkNames: { facebook: "Facebook", whatsapp: "WhatsApp", instagram: "Instagram", youtube: "YouTube", email: "Email" },
    linkSoon: "Coming soon",

    privacyTitle: "Privacy policy",
    notFoundTitle: "Page not found",
    notFoundText: "The address is wrong or the page was removed.",
    notFoundLink: "Go to the home page",

    footReg: "Reg. no.",
    footRights: "Shree Narayan Gaushala Sansthan",
  },
};
