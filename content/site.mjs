/**
 * All the words and facts on the public site. Edit here, then run `npm run build`.
 *
 * Only write what is true and checked. A fact with `confirmed: false` is shown in the
 * preview build with a "to confirm" mark and is left out of the real build.
 */

export const SITE_URL = "https://shreenarayangaushala.org";
export const EMAIL = "superadmin@shreenarayangaushala.org";

/** Other spellings people search for. Used only in the details search engines read. */
export const ALSO_KNOWN_AS = ["Shri Narayan Gaushala", "Narayan Goshala", "Narayan Gaushala Radu", "नारायण गौशाला", "नारायण गोशाला", "श्री नारायण गोशाला रडू"];

/** From the registration certificate (Cooperative Department, Rajasthan), 13-02-2020. */
export const REGISTRATION = { number: "COOP/2020/BARMER/200178" };

/** Mobile number for the public. Fill in, e.g. "+91 98XXX XXXXX", and set confirmed. */
export const PHONE = { value: "", confirmed: false };

/** Taken from the 2026 draft site. Must be checked against the passbook before going live. */
export const BANK = {
  confirmed: false,
  accountNameHi: "श्री नारायण गौशाला सेवा संस्थान",
  accountNameEn: "Shree Narayan Gaushala Seva Sansthan",
  accountNumber: "48550100017121",
  ifsc: "BARB0DHORIM",
  bankHi: "बैंक ऑफ बड़ौदा",
  bankEn: "Bank of Baroda",
  branchHi: "धोरीमन्ना",
  branchEn: "Dhorimanna",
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
    nav: { home: "मुख्य पृष्ठ", donate: "सहयोग", contact: "संपर्क" },
    toConfirm: "पुष्टि बाकी",

    homeTitle: "श्री नारायण गौशाला संस्थान, रडू (चैनपुरा), बाड़मेर | नारायण गौशाला",
    homeDesc: "श्री नारायण गौशाला संस्थान, रडू (चैनपुरा), जिला बाड़मेर, राजस्थान की पंजीकृत गौशाला। गोवंश को आश्रय, चारा-पानी और देखभाल। दान और संपर्क की जानकारी।",
    welcome: "श्री नारायण गौशाला संस्थान, रडू (चैनपुरा) आपका हार्दिक स्वागत करता है।",
    ctaDonate: "सहयोग करें",
    ctaContact: "संपर्क करें",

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
      ["जिला", "बाड़मेर, राजस्थान"],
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
      ["दान दें", "गौशाला के कार्यालय में या बैंक खाते में। हर दान की रसीद मिलती है।", "donate", "दान के तरीके देखें"],
      ["गौशाला आएं", "गौशाला आकर गोवंश और काम को खुद देखें।", "contact", "पता देखें"],
    ],

    donateTitle: "सहयोग करें",
    donatePageTitle: "गौशाला को दान दें · श्री नारायण गौशाला, रडू (बाड़मेर)",
    donateDesc: "श्री नारायण गौशाला संस्थान को दान कैसे दें: गौशाला कार्यालय में या बैंक खाते में। हर दान की रसीद दी जाती है।",
    donateIntro: "आपका दान गोवंश के चारे, पानी और देखभाल में लगता है। हर दान की रसीद दी जाती है।",
    officeTitle: "गौशाला के कार्यालय में",
    officeText: "गौशाला आकर कार्यालय में दान दें और उसी समय रसीद लें।",
    bankTitle: "बैंक खाते में",
    bankLabels: { name: "खाते का नाम", number: "खाता संख्या", ifsc: "IFSC", bank: "बैंक", branch: "शाखा" },
    bankAfter: "पैसे भेजने के बाद अपना नाम, राशि और तारीख इस ईमेल पर लिखें, ताकि आपकी रसीद बन सके:",
    bankAsk: "बैंक खाते की जानकारी के लिए गौशाला के कार्यालय से पूछें या इस ईमेल पर लिखें:",
    privacyNote: "आपकी जानकारी कैसे रखी जाती है, यह",
    privacyLink: "गोपनीयता नीति",
    privacyNoteEnd: "में लिखा है।",

    contactTitle: "संपर्क",
    contactPageTitle: "संपर्क और पता · श्री नारायण गौशाला, रडू (बाड़मेर)",
    contactDesc: "श्री नारायण गौशाला संस्थान का पता और ईमेल। रडू (चैनपुरा), जिला बाड़मेर, राजस्थान 344704।",
    addressTitle: "पता",
    emailTitle: "ईमेल",
    phoneTitle: "मोबाइल",
    phoneMissing: "मोबाइल नंबर अभी नहीं दिया गया",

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
    nav: { home: "Home", donate: "Donate", contact: "Contact" },
    toConfirm: "To confirm",

    homeTitle: "Shree Narayan Gaushala Sansthan, Radu (Chainpura), Barmer | Narayan Gaushala",
    homeDesc: "Shree Narayan Gaushala Sansthan is the registered gaushala (cow shelter) of Radu (Chainpura), Barmer district, Rajasthan. Shelter, fodder and care for cattle. How to donate and contact.",
    welcome: "Welcome to Shree Narayan Gaushala Sansthan, Radu (Chainpura).",
    ctaDonate: "Donate",
    ctaContact: "Contact us",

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
      ["District", "Barmer, Rajasthan"],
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
      ["Donate", "At the gaushala office or into the bank account. Every donation gets a receipt.", "donate", "See how to donate"],
      ["Visit", "Come and see the cattle and the work for yourself.", "contact", "See the address"],
    ],

    donateTitle: "Donate",
    donatePageTitle: "Donate to the gaushala · Shree Narayan Gaushala, Radu (Barmer)",
    donateDesc: "How to donate to Shree Narayan Gaushala Sansthan: at the gaushala office or into the bank account. Every donation gets a receipt.",
    donateIntro: "Your donation pays for fodder, water and care for the cattle. Every donation gets a receipt.",
    officeTitle: "At the gaushala office",
    officeText: "Give your donation at the office and take your receipt at once.",
    bankTitle: "Into the bank account",
    bankLabels: { name: "Account name", number: "Account number", ifsc: "IFSC", bank: "Bank", branch: "Branch" },
    bankAfter: "After you send the money, write your name, the amount and the date to this email so that your receipt can be made:",
    bankAsk: "For the bank account details, ask at the gaushala office or write to:",
    privacyNote: "How your details are kept is set out in the",
    privacyLink: "privacy policy",
    privacyNoteEnd: ".",

    contactTitle: "Contact",
    contactPageTitle: "Contact and address · Shree Narayan Gaushala, Radu (Barmer)",
    contactDesc: "Address and email of Shree Narayan Gaushala Sansthan, Radu (Chainpura), Barmer district, Rajasthan 344704.",
    addressTitle: "Address",
    emailTitle: "Email",
    phoneTitle: "Mobile",
    phoneMissing: "Mobile number not given yet",

    privacyTitle: "Privacy policy",
    notFoundTitle: "Page not found",
    notFoundText: "The address is wrong or the page was removed.",
    notFoundLink: "Go to the home page",

    footReg: "Reg. no.",
    footRights: "Shree Narayan Gaushala Sansthan",
  },
};
