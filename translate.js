/* Cumilla trip BN <-> EN helper.
   - Names are transliterated locally (best common Bangladeshi spelling),
     never sent to a translation service.
   - Other admin text uses the free MyMemory translation API when online,
     with a built-in dictionary / transliteration fallback when it is not.
   - Boarding passes always render in English through toEnglishSync(). */
(function(){
"use strict";
var BN_RE=/[\u0980-\u09FF]/, EN_RE=/[A-Za-z]/;
function hasBn(s){return BN_RE.test(String(s==null?"":s))}
function hasEn(s){return EN_RE.test(String(s==null?"":s))}
function detect(s){var b=hasBn(s),e=hasEn(s);return b&&e?"mixed":b?"bn":e?"en":"none"}
function digitsToEn(s){return String(s==null?"":s).replace(/[\u09E6-\u09EF]/g,function(d){return "0123456789"["\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF".indexOf(d)]})}
function digitsToBn(s){return String(s==null?"":s).replace(/\d/g,function(d){return "\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF"[d]})}
function trim(s){return String(s==null?"":s).trim()}
/* Bangladesh currency guard: auto-translation (MyMemory/Argos) renders
   টাকা as "rupees"/Rs/₹. This trip's money is always taka, so every
   English output is normalised here and Bengali output never says রুপি. */
function fixTakaEn(s){return String(s==null?"":s)
 .replace(/₹\s*/g,"\u09F3")
 .replace(/(\d[\d,]*)\s*(?:rupees?|Rs\.?|INR)\b/gi,"$1 taka")
 .replace(/\b(?:Rs\.?|INR)\s*(?=\d)/gi,"\u09F3")
 .replace(/\brupees?\b/gi,function(m){return m.charAt(0)==="R"?"Taka":"taka"})
 .replace(/র[ুূ]পি/g,"taka")}
function fixTakaBn(s){return String(s==null?"":s)
 .replace(/₹\s*(\d[\d,]*)/g,"$1 টাকা").replace(/₹/g,"টাকা")
 .replace(/(\d[\d,]*)\s*(?:rupees?|Rs\.?|INR)\b/gi,"$1 টাকা")
 .replace(/\b(?:Rs\.?|INR)\s*(\d[\d,]*)/gi,"$1 টাকা")
 .replace(/\brupees?\b/gi,"টাকা")
 .replace(/র[ুূ]পি/g,"টাকা")}

/* ---- common Bangladeshi names: best spelling both ways ---- */
var NAMES={
"\u09ae\u09cb\u0983":"MD","\u09ae\u09cb\u09b9\u09be\u09ae\u09cd\u09ae\u09a6":"Mohammad","\u09ae\u09c1\u09b9\u09be\u09ae\u09cd\u09ae\u09a6":"Muhammad",
"\u09ae\u09cb\u09b9\u09be\u09ae\u09cd\u09ae\u09a6\u09c0":"Mohammadi","\u0986\u09ac\u09cd\u09a6\u09c1\u09b2\u09cd\u09b2\u09be\u09b9":"Abdullah",
"\u0986\u09ac\u09cd\u09a6\u09c1\u09b2":"Abdul","\u0986\u09ac\u09cd\u09a6\u09c1\u09b0":"Abdur","\u09b0\u09b9\u09ae\u09be\u09a8":"Rahman",
"\u09b0\u09b9\u09bf\u09ae":"Rahim","\u0995\u09b0\u09bf\u09ae":"Karim","\u0995\u09be\u09ae\u09b0\u09c1\u09b2":"Kamrul",
"\u0987\u09b8\u09b2\u09be\u09ae":"Islam","\u09b6\u09be\u0995\u09bf\u09ac":"Shakib","\u09b8\u09be\u0995\u09bf\u09ac":"Sakib",
"\u0986\u09ae\u09bf\u09b0":"Amir","\u09b9\u09cb\u09b8\u09c7\u09a8":"Hossain","\u09b9\u09cb\u09b8\u09be\u0987\u09a8":"Hossain",
"\u09b9\u09be\u09b8\u09be\u09a8":"Hasan","\u09b9\u09be\u09b8\u09bf\u09ac":"Hasib","\u09b0\u09be\u099c\u09a8":"Rajon",
"\u09b0\u09be\u099c\u09bf\u09ac":"Rajib","\u09b0\u09be\u099c\u09c1":"Raju","\u09ac\u09bf\u09b6\u09cd\u09ac\u09be\u09b8":"Biswas",
"\u0986\u09b9\u09ae\u09c7\u09a6":"Ahmed","\u0986\u09b9\u09ae\u09a6":"Ahmad","\u0986\u09b2\u09c0":"Ali",
"\u0996\u09be\u09a8":"Khan","\u099a\u09cc\u09a7\u09c1\u09b0\u09c0":"Chowdhury","\u09b8\u09b0\u0995\u09be\u09b0":"Sarkar",
"\u09ae\u09bf\u09af\u09bc\u09be":"Mia","\u0989\u09a6\u09cd\u09a6\u09bf\u09a8":"Uddin","\u0986\u0995\u09cd\u09a4\u09be\u09b0":"Akter",
"\u09ac\u09c7\u0997\u09ae":"Begum","\u0996\u09be\u09a4\u09c1\u09a8":"Khatun","\u09b8\u09c1\u09b2\u09a4\u09be\u09a8\u09be":"Sultana",
"\u09ab\u09be\u09a4\u09c7\u09ae\u09be":"Fatema","\u0986\u09af\u09bc\u09c7\u09b6\u09be":"Ayesha","\u09a8\u09c1\u09b8\u09b0\u09be\u09a4":"Nusrat",
"\u09a4\u09be\u09a8\u099c\u09bf\u09b2\u09be":"Tanzila","\u09b0\u09be\u0995\u09bf\u09ac":"Rakib","\u09a8\u09be\u0988\u09ae":"Nayeem",
"\u09ab\u09be\u09b9\u09bf\u09ae":"Fahim","\u0986\u09b0\u09bf\u09ab":"Arif","\u09b8\u09c1\u09ae\u09a8":"Suman",
"\u09b0\u09be\u09a8\u09be":"Rana","\u09ae\u09be\u09ae\u09c1\u09a8":"Mamun","\u09ae\u09bf\u099c\u09be\u09a8\u09c1\u09b0":"Mizanur",
"\u09b6\u09be\u0993\u09a8":"Shaon","\u09b8\u09be\u09b2\u09be\u0989\u09a6\u09cd\u09a6\u09bf\u09a8":"Salauddin",
"\u099c\u09be\u0995\u09be\u09b0\u09bf\u09af\u09bc\u09be":"Zakaria","\u09a8\u09bf\u09b2\u09af\u09bc":"Niloy",
"\u09b6\u09b9\u09bf\u09a6\u09c1\u09b2":"Shahidul","\u09ac\u09be\u09aa\u09a8":"Bapon","\u09aa\u09c2\u099c\u09be":"Puja",
"\u0986\u09b6\u09bf\u0995":"Ashik","\u09ae\u09c7\u0995\u09be\u0987\u09b2":"Mekail","\u0987\u09ae\u09be\u09ae":"Imam",
"\u0995\u09be\u099c\u09c0":"Kazi","\u09b0\u09bf\u09af\u09bc\u09be\u099c\u09c1\u09b2":"Riazul","\u09ae\u09be\u09b8\u09c1\u09a6":"Masud",
"\u09b0\u09a8\u09bf":"Roni","\u09a4\u09be\u09b9\u09ae\u09bf\u09a6":"Tahmid","\u0997\u09be\u099c\u09c0":"Gazi",
"\u09b0\u09c7\u09a6\u0993\u09af\u09bc\u09be\u09a8":"Redwan","\u09b8\u09be\u09b9\u09be":"Saha","\u09ae\u09a3\u09cd\u09a1\u09b2":"Mondal",
"\u09b6\u09c7\u0996":"Sheikh","\u09b8\u09c8\u09af\u09bc\u09a6":"Syed","\u09ae\u09cb\u09b2\u09cd\u09b2\u09be":"Molla",
"\u09aa\u09be\u099f\u09cb\u09af\u09bc\u09be\u09b0\u09c0":"Patwary","\u09ad\u09c2\u0981\u0987\u09af\u09bc\u09be":"Bhuiyan",
"\u09a4\u09be\u09b2\u09c1\u0995\u09a6\u09be\u09b0":"Talukdar","\u09b9\u09be\u0993\u09b2\u09be\u09a6\u09be\u09b0":"Howlader",
"\u09b6\u09bf\u0995\u09a6\u09be\u09b0":"Sikder","\u09ab\u0995\u09bf\u09b0":"Fakir","\u09a6\u09c7\u0993\u09af\u09bc\u09be\u09a8":"Dewan",
"\u09ae\u09bf\u09b0\u09cd\u099c\u09be":"Mirza","\u09ac\u09c7\u09aa\u09be\u09b0\u09c0":"Bepari","\u09a6\u09be\u09b8":"Das",
"\u09b0\u09be\u09af\u09bc":"Roy","\u09aa\u09be\u09b2":"Pal","\u0998\u09cb\u09b7":"Ghosh","\u09ac\u09b8\u09c1":"Basu",
"\u099a\u0995\u09cd\u09b0\u09ac\u09b0\u09cd\u09a4\u09c0":"Chakraborty","\u09b8\u09c7\u09a8":"Sen","\u09a6\u09a4\u09cd\u09a4":"Dutta",
"\u099c\u09be\u09ae\u09be\u09b2":"Jamal","\u0995\u09be\u09ae\u09be\u09b2":"Kamal","\u09a8\u09be\u09b8\u09bf\u09b0":"Nasir",
"\u09ac\u09be\u09ac\u09c1\u09b2":"Babul","\u09b9\u09be\u09b0\u09c1\u09a8":"Harun","\u09b8\u09c7\u09b2\u09bf\u09ae":"Selim",
"\u099c\u09be\u09b9\u09be\u0999\u09cd\u0997\u09c0\u09b0":"Jahangir","\u0986\u09b2\u09ae\u0997\u09c0\u09b0":"Alamgir",
"\u09b6\u09be\u09b9\u09c0\u09a8":"Shahin","\u09b0\u09c1\u09ac\u09c7\u09b2":"Rubel","\u09b8\u09cb\u09b9\u09c7\u09b2":"Sohel",
"\u09ae\u09c7\u09b9\u09c7\u09a6\u09c0":"Mehedi","\u09a4\u09be\u09a8\u09ad\u09c0\u09b0":"Tanvir","\u0987\u09ae\u09b0\u09be\u09a8":"Imran",
"\u09ab\u09be\u09b0\u09c1\u0995":"Faruk","\u0993\u09ae\u09b0":"Omar","\u0987\u0989\u09b8\u09c1\u09ab":"Yusuf",
"\u0987\u09ac\u09cd\u09b0\u09be\u09b9\u09bf\u09ae":"Ibrahim","\u0987\u09b8\u09ae\u09be\u0987\u09b2":"Ismail",
"\u09b8\u09cb\u09b2\u09be\u09af\u09bc\u09ae\u09be\u09a8":"Solaiman","\u0986\u0995\u09ac\u09b0":"Akbar","\u0986\u099c\u09bf\u099c":"Aziz",
"\u09b2\u09a4\u09bf\u09ab":"Latif","\u09ae\u099c\u09bf\u09a6":"Majid","\u0993\u09af\u09bc\u09be\u09b9\u09bf\u09a6":"Wahid",
"\u09b9\u09be\u09ae\u09bf\u09a6":"Hamid","\u09b8\u09be\u0988\u09a6":"Said","\u099c\u09b9\u09bf\u09b0":"Zahir",
"\u09a8\u099c\u09b0\u09c1\u09b2":"Nazrul","\u09b0\u09ac\u09c0\u09a8\u09cd\u09a6\u09cd\u09b0":"Rabindra",
"\u09b8\u09c1\u0995\u09c1\u09ae\u09be\u09b0":"Sukumar","\u0985\u09ae\u09bf\u09a4":"Amit","\u09b8\u09c1\u09ae\u09bf\u09a4":"Sumit",
"\u09b0\u09a4\u09a8":"Ratan","\u09b8\u09cd\u09ac\u09aa\u09a8":"Swapan","\u09ac\u09bf\u09aa\u09cd\u09b2\u09ac":"Biplob",
"\u09a6\u09c0\u09aa\u0995":"Dipak","\u09b8\u099e\u09cd\u099c\u09af\u09bc":"Sanjoy","\u09ae\u09bf\u09a0\u09c1":"Mithu",
"\u09aa\u09b2\u09be\u09b6":"Palash","\u0995\u09ac\u09bf\u09b0":"Kabir","\u09a8\u09be\u09b8\u09b0\u09bf\u09a8":"Nasrin",
"\u09b6\u09be\u09b0\u09ae\u09bf\u09a8":"Sharmin","\u09b0\u09c1\u09ae\u09be":"Ruma","\u09b8\u09c1\u09ae\u09bf":"Sumi",
"\u09ae\u09bf\u09a4\u09c1":"Mitu","\u09b0\u09bf\u09af\u09bc\u09be":"Riya","\u09aa\u09cd\u09b0\u09bf\u09af\u09bc\u09be":"Priya",
"\u0985\u09a8\u09bf\u0995\u09be":"Anika","\u09a4\u09be\u09ae\u09be\u09a8\u09cd\u09a8\u09be":"Tamanna","\u099c\u09be\u09a8\u09cd\u09a8\u09be\u09a4":"Jannat",
"\u09ae\u09be\u09b0\u09bf\u09af\u09bc\u09be":"Maria","\u09b8\u09be\u09a6\u09bf\u09af\u09bc\u09be":"Sadia","\u09ab\u09be\u09b0\u099c\u09be\u09a8\u09be":"Farzana",
"\u09b6\u09be\u09b9\u09a8\u09be\u099c":"Shahnaz","\u09b0\u09cb\u0995\u09c7\u09af\u09bc\u09be":"Rokeya","\u09b9\u09be\u09b2\u09bf\u09ae\u09be":"Halima",
"\u0986\u09ae\u09bf\u09a8\u09be":"Amina","\u0996\u09be\u09a6\u09bf\u099c\u09be":"Khadija","\u09ae\u09b0\u09bf\u09af\u09bc\u09ae":"Maryam",
"\u099c\u09af\u09bc\u09a8\u09ac":"Zainab","\u09b9\u09be\u09ab\u09b8\u09be":"Hafsa","\u0989\u09ae\u09cd\u09ae\u09c7":"Umme",
"\u09a8\u09c2\u09b0":"Noor","\u09a8\u09c2\u09b0\u099c\u09be\u09b9\u09be\u09a8":"Nurjahan","\u09b6\u09be\u09b9\u099c\u09be\u09b9\u09be\u09a8":"Shahjahan",
"\u099c\u09be\u09b9\u09be\u09a8\u09be\u09b0\u09be":"Jahanara","\u09ab\u09c7\u09b0\u09a6\u09cc\u09b8":"Ferdous",
"\u09aa\u09be\u09b0\u09ad\u09c0\u09a8":"Parvin","\u09a8\u09be\u09b9\u09be\u09b0":"Nahar","\u0986\u09ab\u09b0\u09cb\u099c\u09be":"Afroza",
"\u09a6\u09bf\u09b2\u09b0\u09c1\u09ac\u09be":"Dilruba","\u09b6\u09bf\u09b0\u09bf\u09a8":"Shirin","\u09a8\u09be\u09b0\u09cd\u0997\u09bf\u09b8":"Nargis",
"\u09ac\u09bf\u09b2\u0995\u09bf\u09b8":"Bilkis","রাবেয়া":"Rabeya","সুরাইয়া":"Suraiya","তাহমিনা":"Tahmina","জেসমিন":"Jesmin",
"কানিজ":"Kaniz","মাহমুদ":"Mahmud","মাহমুদা":"Mahmuda","আহসান":"Ahsan","এহসান":"Ehsan","রিয়াদ":"Riyad",
"ফয়সাল":"Faisal","সাইফুল":"Saiful","শরিফুল":"Shariful","আরিফুল":"Ariful","নাজমুল":"Nazmul",
"মাহবুব":"Mahbub","মাহফুজ":"Mahfuz","হাফিজ":"Hafiz","আজিজুল":"Azizul","রফিকুল":"Rafiqul",
"শফিকুল":"Shafiqul","আমিনুল":"Aminul","জাহিদুল":"Zahidul","ওবায়দুল":"Obaidul","সিরাজুল":"Sirajul",
"নুরুল":"Nurul","ফজলুল":"Fazlul","বদরুল":"Badrul","কামরুজ্জামান":"Kamruzzaman","নুরুজ্জামান":"Nuruzzaman",
"আসাদুজ্জামান":"Asaduzzaman","মনিরুজ্জামান":"Moniruzzaman","শামসুজ্জামান":"Shamsuzzaman",
"মোস্তফা":"Mostafa","মোস্তাফিজুর":"Mostafizur","মুস্তাফিজ":"Mustafiz","তামিম":"Tamim","মুশফিক":"Mushfiq",
"মাহমুদুল্লাহ":"Mahmudullah","সাব্বির":"Sabbir","লিটন":"Liton","সৌম্য":"Soumya","নাঈম":"Naim",
"তাইজুল":"Taijul","মিরাজ":"Miraz","হৃদয়":"Hridoy","শান্ত":"Shanto","জাকের":"Jaker","তাসকিন":"Taskin",
"মুস্তাফিজুর":"Mustafizur","রিশাদ":"Rishad","তানজিম":"Tanzim","শরিফুল":"Shoriful","এবাদত":"Ebadot",
"খালেদ":"Khaled","নাহিদ":"Nahid","হাসান":"Hasan","মাহিদ":"Mahid","আকাশ":"Akash","সাগর":"Sagor",
"নদী":"Nodi","মেঘ":"Megh","রোদ":"Rod","চাঁদ":"Chand","তারা":"Tara","ফুল":"Ful","পাখি":"Pakhi",
"আলো":"Alo","ছায়া":"Chhaya","মায়া":"Maya","ভালোবাসা":"Bhalobasa","স্বপ্ন":"Swapna","আশা":"Asha",
"নিরব":"Nirob","সরব":"Sorob","ধীর":"Dhir","স্থির":"Sthir","গভীর":"Gobhir","উজ্জ্বল":"Ujjwal",
"কামরুন্নাহার":"Kamrunnahar","নুরুন্নাহার":"Nurunnahar","শামসুন্নাহার":"Shamsunnahar",
"আখতার":"Akhtar","আখতারী":"Akhtari","বানু":"Banu","আরা":"Ara","জাহান":"Jahan","নেছা":"Nesa",
"উদ্দীন":"Uddin","আলম":"Alam","হক":"Haque","হক্ক":"Haque","মজুমদার":"Majumdar","ভূঞা":"Bhuiyan",
"খন্দকার":"Khandaker","তরফদার":"Tarafdar","সর্দার":"Sardar","মাতব্বর":"Matubbor","প্রধান":"Prodhan",
"ব্যারিস্টার":"Barrister","ডাক্তার":"Doctor","ইঞ্জিনিয়ার":"Engineer","অধ্যাপক":"Professor"
};
var NAMES_EN={};
Object.keys(NAMES).forEach(function(k){var v=NAMES[k].toLowerCase();if(!NAMES_EN[v])NAMES_EN[v]=k});
Object.assign(NAMES_EN,{md:"মোঃ",mohammad:"মোহাম্মদ",muhammad:"মুহাম্মদ",mohammed:"মোহাম্মদ",
kamrul:"কামরুল",shakib:"শাকিব",sakib:"সাকিব",amir:"আমির",hossain:"হোসেন",hussain:"হোসেন",
hosen:"হোসেন",rajon:"রাজন",rajib:"রাজীব",biswas:"বিশ্বাস",abdullah:"আব্দুল্লাহ",nayeem:"নাঈম",
naim:"নাঈম",shaon:"শাওন",shawn:"শাওন",redwan:"রেদওয়ান",ridwan:"রিদওয়ান",mehedi:"মেহেদী",
mehdi:"মেহেদী",faruk:"ফারুক",farooq:"ফারুক",said:"সাঈদ",sayed:"সৈয়দ",syed:"সৈয়দ",
jesmin:"জেসমিন",jasmine:"জেসমিন",noor:"নূর",nur:"নূর",akter:"আক্তার",aktar:"আক্তার",
chowdhury:"চৌধুরী",chaudhury:"চৌধুরী",sarkar:"সরকার",sarker:"সরকার",mondal:"মন্ডল",
mandal:"মন্ডল",sheikh:"শেখ",shaikh:"শেখ",bhuiyan:"ভূঁইয়া",bhuiya:"ভূঁইয়া",howlader:"হাওলাদার",
hawlader:"হাওলাদার",sikder:"শিকদার",shikder:"শিকদার",patwary:"পাটোয়ারী",patwari:"পাটোয়ারী",
talukdar:"তালুকদার",talukder:"তালুকদার",khandaker:"খন্দকার",khandoker:"খন্দকার"});

/* ---- places / travel words & phrases (fallback dictionary) ---- */
var PHRASES_BN={
"আগের টিকিট":"Previous ticket","নতুন টিকিট":"New ticket","বোর্ডিং পাস":"Boarding pass",
"বিমানবন্দর স্টেশন":"Airport station","বিমান বন্দর স্টেশন":"Airport station",
"ঢাকা বিমানবন্দর":"Dhaka Airport","কুমিল্লা স্টেশন":"Cumilla Station","কমলাপুর স্টেশন":"Kamalapur Station",
"মহানগর প্রভাতী":"Mahanagar Provati","মহানগর গোধূলি":"Mahanagar Godhuli",
"ময়নামতি ওয়ার সিমেট্রি":"Mainamati War Cemetery","রাণী ময়নামতির প্রাসাদ":"Rani Mainamati's Palace",
"রানি ময়নামতি প্রাসাদ":"Rani Mainamati Palace","কুমিল্লা বিশ্ববিদ্যালয়":"Cumilla University",
"শালবন বিহার":"Shalban Vihara","নব শালবন বিহার":"Nab Shalban Vihara","ময়নামতি জাদুঘর":"Mainamati Museum",
"রূপবান মুড়া":"Rupban Mura","ইটাখোলা মুড়া":"Itakhola Mura","ধর্মসাগর দিঘি":"Dharmasagar Lake",
"যোহর ও খাবার":"Dhuhr & lunch","আসরের নামাজ":"Asr prayer","মাগরিবের নামাজ":"Maghrib prayer",
"ফজরের নামাজ":"Fajr prayer","এশার নামাজ":"Isha prayer","জুমার নামাজ":"Jumu'ah prayer",
"ট্রেন ভাড়া":"Train fare","যাওয়া-আসা":"round trip","জনপ্রতি":"per person","প্রতি জন":"per person",
"অনলাইন টিকিট চার্জ":"Online ticket charge","প্রবেশ টিকিট":"Entry tickets","পানি ও ছোটখাটো":"Water and miscellaneous",
"সিএনজি ভাড়া":"CNG fare","অটো ভাড়া":"Auto fare","রিকশা ভাড়া":"Rickshaw fare","বাস ভাড়া":"Bus fare",
"খাবার খরচ":"Food expense","নিজের পকেট থেকে":"From own pocket","ফান্ড থেকে":"From the fund",
"মোট জমা":"Total collected","মোট খরচ":"Total spent","হাতে আছে":"Balance in hand",
"উপস্থিত থাকবেন":"must be present","উপস্থিত থাকুন":"be present","উপস্থিত থাকতে হবে":"must be present",
"দয়া করে":"please","সবাইকে":"everyone","সবাই":"everyone","আগামীকাল":"tomorrow","পরশু":"day after tomorrow",
"সকালের":"morning","দুপুরের":"noon","বিকেলের":"afternoon","সন্ধ্যার":"evening","রাতের":"night",
"স্টেশনে":"at the station","বিমানবন্দর স্টেশনে":"at Airport station","বিমান বন্দর স্টেশনে":"at Airport station","কুমিল্লা স্টেশনে":"at Cumilla station","কমলাপুর স্টেশনে":"at Kamalapur station","বিমানবন্দরে":"at the airport","কুমিল্লায়":"in Cumilla","ঢাকায়":"in Dhaka",
"মধ্যে":"by","আগে":"before","পরে":"after","থেকে":"from","পর্যন্ত":"until","সঙ্গে":"with",
"নিয়ে আসবেন":"bring","নিয়ে আসুন":"bring","সাথে রাখুন":"keep with you","সঙ্গে রাখুন":"keep with you",
"পরিচয়পত্র":"ID","ছবিসহ পরিচয়পত্র":"photo ID","জাতীয় পরিচয়পত্র":"National ID",
"টিকিট কাটা হয়েছে":"tickets are booked","টিকিট কাটা হয়নি":"tickets are not booked yet",
"ট্রেন দেরি":"train is late","ট্রেন ছাড়বে":"train will depart","ট্রেন পৌঁছাবে":"train will arrive",
"ভ্রমণ সম্পন্ন":"trip completed","শেষ হিসাব":"final settlement","ফেরত পাবেন":"will get back",
"দিতে হবে":"will have to pay","মেটানো":"settled","খরচ হয়েছে":"has been spent",
"জমা দিয়েছেন":"has deposited","টাকা দিয়েছেন":"has paid","ধন্যবাদ":"thank you",
"আসসালামু আলাইকুম":"Assalamu alaikum","ইনশাআল্লাহ":"InshaAllah","আলহামদুলিল্লাহ":"Alhamdulillah",
"শুভ সকাল":"good morning","শুভ রাত্রি":"good night","স্বাগতম":"welcome","অভিনন্দন":"congratulations",
"জরুরি নোটিশ":"urgent notice","সাধারণ নোটিশ":"general notice","ছুটির নোটিশ":"holiday notice",
"রাস্তা পার":"cross the road","হেঁটে":"walk","কাছেই":"nearby","প্রায়":"approx","কিমি":"km",
"সিএনজি":"CNG","অটো":"auto","রিকশা":"rickshaw","বাস":"bus","ট্রেন":"train","টিকিট":"ticket",
"স্টেশন":"station","বিমানবন্দর":"airport","বিমান বন্দর":"airport","কুমিল্লা":"Cumilla","ঢাকা":"Dhaka",
"কমলাপুর":"Kamalapur","চট্টগ্রাম":"Chattogram","আখাউড়া":"Akhaura","কসবা":"Kasba","লাকসাম":"Laksam",
"ফেনী":"Feni","নারায়ণগঞ্জ":"Narayanganj","ময়মনসিংহ":"Mymensingh","জামালপুর":"Jamalpur",
"টাঙ্গাইল":"Tangail","কিশোরগঞ্জ":"Kishoreganj","নেত্রকোনা":"Netrokona","সিলেট":"Sylhet",
"শ্রীমঙ্গল":"Srimangal","শায়েস্তাগঞ্জ":"Shaistaganj","চাঁদপুর":"Chandpur","নোয়াখালী":"Noakhali",
"রাজশাহী":"Rajshahi","ঈশ্বরদী":"Ishwardi","খুলনা":"Khulna","যশোর":"Jashore","কুষ্টিয়া":"Kushtia",
"রংপুর":"Rangpur","দিনাজপুর":"Dinajpur","বগুড়া":"Bogura","সিরাজগঞ্জ":"Sirajganj","পাবনা":"Pabna",
"টঙ্গী":"Tongi","জয়দেবপুর":"Joydebpur","নরসিংদী":"Narsingdi","ভৈরব বাজার":"Bhairab Bazar",
"ব্রাহ্মণবাড়িয়া":"Brahmanbaria","কক্সবাজার":"Cox's Bazar","মহানগর":"Mahanagar","প্রভাতী":"Provati",
"গোধূলি":"Godhuli","শালবন":"Shalban","বিহার":"Vihara","জাদুঘর":"Museum","ময়নামতি":"Mainamati",
"ধর্মসাগর":"Dharmasagar","দিঘি":"Lake","প্রাসাদ":"Palace","রাণী":"Rani","রানি":"Rani",
"বিশ্ববিদ্যালয়":"University","লালমাই":"Lalmai","রূপবান":"Rupban","ইটাখোলা":"Itakhola","মুড়া":"Mura",
"ওয়ার":"War","সিমেট্রি":"Cemetery","খাবার":"food","নামাজ":"prayer","যোহর":"Dhuhr","আসর":"Asr",
"মাগরিব":"Maghrib","ফজর":"Fajr","এশা":"Isha","কোটবাড়ি":"Kotbari","ভাড়া":"fare","টাকা":"taka",
"আসন":"seat","কোচ":"coach","প্ল্যাটফর্ম":"platform","শ্রেণি":"class","যাত্রী":"passenger",
"নাম":"name","তারিখ":"date","সময়":"time","সকাল":"morning","দুপুর":"noon","বিকেল":"afternoon",
"সন্ধ্যা":"evening","রাত":"night","আজ":"today","কাল":"tomorrow","গতকাল":"yesterday",
"নোটিশ":"notice","জরুরি":"urgent","সাধারণ":"general","ছুটি":"holiday","ভ্রমণ":"trip",
"সম্পন্ন":"completed","শুরু":"start","শেষ":"end","নতুন":"new","আগের":"previous","পুরনো":"old",
"বড়":"big","ছোট":"small","সুন্দর":"beautiful","ভালো":"good","খারাপ":"bad","লাল":"red",
"সবুজ":"green","সোনালি":"golden","সাদা":"white","কালো":"black","নীল":"blue","হলুদ":"yellow",
"পানি":"water","চা":"tea","কফি":"coffee","ভাত":"rice","রুটি":"bread","মাছ":"fish","মাংস":"meat",
"ডিম":"egg","দুধ":"milk","ফল":"fruit","মিষ্টি":"sweets","নাস্তা":"snacks","দুপুরের খাবার":"lunch",
"রাতের খাবার":"dinner","সকালের নাস্তা":"breakfast","খরচ":"expense","জমা":"deposit","মোট":"total",
"বাকি":"remaining","ফেরত":"refund","বাজেট":"budget","হিসাব":"accounts","প্রবেশ":"entry",
"অনলাইন":"online","চার্জ":"charge","ছোটখাটো":"miscellaneous","স্ট্যান্ডিং":"Standing",
"শোভন":"Shovon","চেয়ার":"chair","স্নিগ্ধা":"Snigdha","প্রথম":"first","দ্বিতীয়":"second",
"তৃতীয়":"third","চতুর্থ":"fourth","পঞ্চম":"fifth","ষষ্ঠ":"sixth","সপ্তম":"seventh",
"অষ্টম":"eighth","নবম":"ninth","দশম":"tenth","এক":"one","দুই":"two","তিন":"three",
"চার":"four","পাঁচ":"five","ছয়":"six","সাত":"seven","আট":"eight","নয়":"nine","দশ":"ten",
"এগারো":"eleven","বারো":"twelve","তেরো":"thirteen","চৌদ্দ":"fourteen","পনেরো":"fifteen",
"ষোলো":"sixteen","সতেরো":"seventeen","আঠারো":"eighteen","উনিশ":"nineteen","বিশ":"twenty",
"ত্রিশ":"thirty","চল্লিশ":"forty","পঞ্চাশ":"fifty","ষাট":"sixty","সত্তর":"seventy",
"আশি":"eighty","নব্বই":"ninety","একশো":"one hundred","হাজার":"thousand","লাখ":"lakh",
"টায়":"o'clock","টার":"o'clock","মিনিট":"minutes","ঘণ্টা":"hours","দিন":"days","সপ্তাহ":"weeks",
"মাস":"months","বছর":"years","সোমবার":"Monday","মঙ্গলবার":"Tuesday","বুধবার":"Wednesday",
"বৃহস্পতিবার":"Thursday","শুক্রবার":"Friday","শনিবার":"Saturday","রবিবার":"Sunday",
"জানুয়ারি":"January","ফেব্রুয়ারি":"February","মার্চ":"March","এপ্রিল":"April","মে":"May",
"জুন":"June","জুলাই":"July","আগস্ট":"August","সেপ্টেম্বর":"September","অক্টোবর":"October",
"নভেম্বর":"November","ডিসেম্বর":"December","আমি":"I","তুমি":"you","আপনি":"you","আমরা":"we",
"তারা":"they","সে":"he/she","এটা":"this","ওটা":"that","কী":"what","কেন":"why","কখন":"when",
"কোথায়":"where","কীভাবে":"how","কত":"how much","কে":"who","হ্যাঁ":"yes","না":"no",
"ঠিক আছে":"okay","অবশ্যই":"of course","সম্ভবত":"maybe","এখন":"now","তখন":"then",
"এখানে":"here","ওখানে":"there","উপরে":"above","নিচে":"below","ভিতরে":"inside","বাইরে":"outside",
"কাছে":"near","দূরে":"far","বামে":"left","ডানে":"right","সামনে":"ahead","পিছনে":"behind",
"আসুন":"come","যান":"go","দেখুন":"see","রাখুন":"keep","থাকুন":"stay","বসুন":"sit",
"দাঁড়ান":"stand","হাঁটুন":"walk","দৌড়ান":"run","খান":"eat","পান করুন":"drink","ঘুমান":"sleep",
"উঠুন":"get up","পড়ুন":"read","লিখুন":"write","শুনুন":"listen","বলুন":"speak","কিনুন":"buy",
"বিক্রি করুন":"sell","দিন":"give","নিন":"take","আনুন":"bring","পাঠান":"send","খুলুন":"open",
"বন্ধ করুন":"close","শুরু করুন":"start","থামুন":"stop","অপেক্ষা করুন":"wait","সাহায্য করুন":"help",
"এর":"","টা":"","টায়":"","বা":"or","যাত্রায়":"during the journey","জায়গা":"place","আপনার":"your",
"তোমার":"your","আমার":"my","আমাদের":"our","তাদের":"their","তার":"his/her","এই":"this","সেই":"that",
"একটি":"a","একটা":"a","কোনো":"any","সব":"all","প্রতিটি":"each","জন্য":"for","কারণ":"because",
"কিন্তু":"but","এবং":"and","অথবা":"or","যদি":"if","তাহলে":"then","যেন":"so that","হবে":"will be",
"হয়":"is","আছে":"is","নেই":"is not","ছিল":"was","করবেন":"will do","করুন":"do","করতে":"to do",
"করে":"by","করা":"done","যাবেন":"will go","আসবেন":"will come","থাকবেন":"will be","পাবেন":"will get",
"দেবেন":"will give","নেবেন":"will take","দেখবেন":"will see","বলবেন":"will say","সঙ্গে রাখুন":"keep with you",
"বহন করুন":"carry","ধরে রাখুন":"hold","মনে রাখুন":"remember","ভুলবেন না":"do not forget",
"দেরি":"late","দেরিতে":"late","তাড়াতাড়ি":"quickly","আস্তে":"slowly","সাবধানে":"carefully",
"নিরাপদে":"safely","শুভ যাত্রা":"happy journey","ভালো থাকবেন":"take care","আবার দেখা হবে":"see you again"
};
var PHRASES_EN={};
Object.keys(PHRASES_BN).forEach(function(k){var v=PHRASES_BN[k].toLowerCase();if(!PHRASES_EN[v])PHRASES_EN[v]=k});
Object.assign(PHRASES_EN,{
"be at":"থাকবেন","be present":"উপস্থিত থাকবেন","please be":"দয়া করে থাকবেন",
"airport station":"বিমানবন্দর স্টেশন","previous ticket":"আগের টিকিট","boarding pass":"বোর্ডিং পাস",
"per person":"জনপ্রতি","round trip":"যাওয়া-আসা","own pocket":"নিজের পকেট","from the fund":"ফান্ড থেকে",
"total collected":"মোট জমা","total spent":"মোট খরচ","balance in hand":"হাতে আছে",
"entry tickets":"প্রবেশ টিকিট","online ticket charge":"অনলাইন টিকিট চার্জ",
"water and miscellaneous":"পানি ও ছোটখাটো","train fare":"ট্রেন ভাড়া","cng fare":"সিএনজি ভাড়া",
"auto fare":"অটো ভাড়া","rickshaw fare":"রিকশা ভাড়া","bus fare":"বাস ভাড়া","food expense":"খাবার খরচ",
"thank you":"ধন্যবাদ","good morning":"শুভ সকাল","good night":"শুভ রাত্রি","welcome":"স্বাগতম",
"tomorrow":"আগামীকাল","today":"আজ","yesterday":"গতকাল","morning":"সকাল","noon":"দুপুর",
"afternoon":"বিকেল","evening":"সন্ধ্যা","night":"রাত","station":"স্টেশন","airport":"বিমানবন্দর",
"cumilla":"কুমিল্লা","comilla":"কুমিল্লা","dhaka":"ঢাকা","kamalapur":"কমলাপুর","chattogram":"চট্টগ্রাম",
"chittagong":"চট্টগ্রাম","akhaura":"আখাউড়া","kasba":"কসবা","laksam":"লাকসাম","feni":"ফেনী",
"mahanagar":"মহানগর","provati":"প্রভাতী","godhuli":"গোধূলি","shalban":"শালবন","vihara":"বিহার",
"museum":"জাদুঘর","mainamati":"ময়নামতি","dharmasagar":"ধর্মসাগর","lake":"দিঘি","palace":"প্রাসাদ",
"rani":"রাণী","university":"বিশ্ববিদ্যালয়","lalmai":"লালমাই","rupban":"রূপবান","itakhola":"ইটাখোলা",
"mura":"মুড়া","war":"ওয়ার","cemetery":"সিমেট্রি","food":"খাবার","prayer":"নামাজ","dhuhr":"যোহর",
"zuhr":"যোহর","asr":"আসর","maghrib":"মাগরিব","fajr":"ফজর","isha":"এশা","kotbari":"কোটবাড়ি",
"fare":"ভাড়া","taka":"টাকা","tk":"টাকা","rupee":"টাকা","rupees":"টাকা","seat":"আসন","seats":"আসন","coach":"কোচ",
"platform":"প্ল্যাটফর্ম","class":"শ্রেণি","passenger":"যাত্রী","name":"নাম","date":"তারিখ",
"time":"সময়","notice":"নোটিশ","urgent":"জরুরি","general":"সাধারণ","holiday":"ছুটি",
"trip":"ভ্রমণ","completed":"সম্পন্ন","start":"শুরু","end":"শেষ","new":"নতুন","previous":"আগের",
"old":"পুরনো","big":"বড়","small":"ছোট","beautiful":"সুন্দর","good":"ভালো","bad":"খারাপ",
"red":"লাল","green":"সবুজ","golden":"সোনালি","white":"সাদা","black":"কালো","blue":"নীল",
"yellow":"হলুদ","water":"পানি","tea":"চা","coffee":"কফি","rice":"ভাত","bread":"রুটি",
"fish":"মাছ","meat":"মাংস","egg":"ডিম","milk":"দুধ","fruit":"ফল","sweets":"মিষ্টি",
"snacks":"নাস্তা","lunch":"দুপুরের খাবার","dinner":"রাতের খাবার","breakfast":"সকালের নাস্তা",
"expense":"খরচ","deposit":"জমা","total":"মোট","remaining":"বাকি","refund":"ফেরত",
"budget":"বাজেট","accounts":"হিসাব","entry":"প্রবেশ","online":"অনলাইন","charge":"চার্জ",
"miscellaneous":"ছোটখাটো","standing":"স্ট্যান্ডিং","shovon":"শোভন","chair":"চেয়ার",
"snigdha":"স্নিগ্ধা","first":"প্রথম","second":"দ্বিতীয়","third":"তৃতীয়","please":"দয়া করে",
"everyone":"সবাই","bring":"নিয়ে আসবেন","keep":"রাখুন","with":"সঙ্গে","id":"পরিচয়পত্র",
"photo":"ছবি","train":"ট্রেন","ticket":"টিকিট","tickets":"টিকিট","cng":"সিএনজি",
"auto":"অটো","rickshaw":"রিকশা","bus":"বাস","walk":"হেঁটে","nearby":"কাছেই","approx":"প্রায়",
"km":"কিমি","by":"মধ্যে","before":"আগে","after":"পরে","from":"থেকে","until":"পর্যন্ত",
"at":"এ","in":"এ","on":"এ","the":"", "a":"একটি","an":"একটি","and":"ও","or":"অথবা",
"is":"হলো","are":"হলো","will":"হবে","must":"অবশ্যই","must be":"উপস্থিত থাকবেন","must be at":"উপস্থিত থাকবেন","should":"উচিত","can":"পারেন",
"i":"আমি","you":"আপনি","we":"আমরা","they":"তারা","he":"সে","she":"সে","this":"এটা",
"that":"ওটা","what":"কী","why":"কেন","when":"কখন","where":"কোথায়","how":"কীভাবে",
"who":"কে","yes":"হ্যাঁ","no":"না","okay":"ঠিক আছে","now":"এখন","then":"তখন","here":"এখানে",
"there":"ওখানে","come":"আসুন","go":"যান","see":"দেখুন","stay":"থাকুন","sit":"বসুন",
"stand":"দাঁড়ান","eat":"খান","drink":"পান করুন","sleep":"ঘুমান","read":"পড়ুন","write":"লিখুন",
"listen":"শুনুন","speak":"বলুন","buy":"কিনুন","sell":"বিক্রি করুন","give":"দিন","take":"নিন",
"send":"পাঠান","open":"খুলুন","close":"বন্ধ করুন","stop":"থামুন","wait":"অপেক্ষা করুন","help":"সাহায্য করুন",
"carry":"সঙ্গে রাখুন","your":"আপনার","my":"আমার","our":"আমাদের","their":"তাদের","his":"তার","her":"তার",
"place":"জায়গা","places":"জায়গা","late":"দেরি","quickly":"তাড়াতাড়ি","slowly":"আস্তে",
"carefully":"সাবধানে","safely":"নিরাপদে","happy":"শুভ","journey":"যাত্রা","remember":"মনে রাখুন",
"forget":"ভুলবেন","all":"সব","each":"প্রতিটি","for":"জন্য","because":"কারণ","but":"কিন্তু",
"if":"যদি","then":"তাহলে","will":"হবে","must":"অবশ্যই","must be":"উপস্থিত থাকবেন","must be at":"উপস্থিত থাকবেন","should":"উচিত","during":"সময়",
"photo id":"ছবিসহ পরিচয়পত্র","national id":"জাতীয় পরিচয়পত্র","happy journey":"শুভ যাত্রা",
"take care":"ভালো থাকবেন","see you again":"আবার দেখা হবে","do not forget":"ভুলবেন না","while":"সময়","travelling":"ভ্রমণে","traveling":"ভ্রমণে","am":"সকাল","pm":"বিকেল"
});

/* ---- transliteration ---- */
var BN_CONS={"ক":"k","খ":"kh","গ":"g","ঘ":"gh","ঙ":"ng","চ":"ch","ছ":"chh","জ":"j","ঝ":"jh","ঞ":"n",
"ট":"t","ঠ":"th","ড":"d","ঢ":"dh","ণ":"n","ত":"t","থ":"th","দ":"d","ধ":"dh","ন":"n","প":"p","ফ":"f",
"ব":"b","ভ":"bh","ম":"m","য":"j","র":"r","ল":"l","শ":"sh","ষ":"sh","স":"s","হ":"h","ড়":"r","ঢ়":"rh","য়":"y","ৎ":"t"};
var BN_VOW={"অ":"o","আ":"a","ই":"i","ঈ":"i","উ":"u","ঊ":"u","ঋ":"ri","এ":"e","ঐ":"oi","ও":"o","ঔ":"ou"};
var BN_SIGN={"া":"a","ি":"i","ী":"i","ু":"u","ূ":"u","ৃ":"ri","ে":"e","ৈ":"oi","ো":"o","ৌ":"ou"};
function bnWordToEn(w){
 if(NAMES[w])return NAMES[w];
 if(PHRASES_BN[w])return PHRASES_BN[w];
 var chars=Array.from(w),hasSign=chars.some(function(c){return BN_SIGN[c]}),out="";
 for(var i=0;i<chars.length;i++){var c=chars[i],next=chars[i+1]||"";
  if(c==="্"||c==="ঁ"||c==="\u200c"||c==="\u200d")continue;
  if(c==="ং"){out+="ng";continue}
  if(c==="ঃ"){out+="h";continue}
  if(BN_VOW[c]){out+=BN_VOW[c];continue}
  if(BN_SIGN[c])continue; /* handled with its consonant */
  if(BN_CONS[c]){
   out+=BN_CONS[c];
   if(BN_SIGN[next]){out+=BN_SIGN[next];i++}
   else if(next==="্"){/* conjunct: no vowel */}
   else if(next==="য়"||next==="ং"){out+="o"}
   else if(i===chars.length-1){/* final schwa drops */}
   else if(!hasSign){out+="o"}
   else if(i===0&&chars.length>2&&BN_CONS[next]&&!BN_SIGN[chars[i+2]||""]){out+="o"}
   continue}
  out+=c}
 return out}
function titleCase(s){return String(s).replace(/[A-Za-z]+/g,function(w){
 return w.length<=2&&/^(md|tk|ac|id|cng)$/i.test(w)?w.toUpperCase():
  w.charAt(0).toUpperCase()+w.slice(1).toLowerCase()})}
function bnToEnSync(text,kind){
 var s=digitsToEn(trim(text)).replace(/র[ুূ]পি/g,"টাকা");if(!s)return "";
 /* mixed "বাংলা · English": the English part is already there */
 var parts=s.split(/\s*[·|]\s*/);
 if(parts.length>1&&parts.some(hasBn)&&parts.some(function(p){return hasEn(p)&&!hasBn(p)}))
  return parts.filter(function(p){return hasEn(p)&&!hasBn(p)}).join(" · ");
 s=s.replace(/সকাল\s*(\d+)\s*টা\s*(\d+)\s*এর মধ্যে/g,"by $1:$2 AM")
   .replace(/(বিকেল|সন্ধ্যা|রাত|দুপুর)\s*(\d+)\s*টা\s*(\d+)\s*এর মধ্যে/g,"by $2:$3 PM")
   .replace(/সকাল\s*(\d+(?::\d+)?)\s*টায়/g,"at $1 AM")
   .replace(/(বিকেল|সন্ধ্যা|রাত|দুপুর)\s*(\d+(?::\d+)?)\s*টায়/g,"at $2 PM")
   .replace(/(\d+)\s*টা\s*(\d+)\s*এর মধ্যে/g,"by $1:$2")
   .replace(/(\d+)\s*টা\s*(\d+)/g,"$1:$2").replace(/(\d+)\s*টায়/g,"at $1")
   .replace(/টাকা/g,"taka").replace(/৳/g,"Tk ");
 /* longest phrases first */
 Object.keys(PHRASES_BN).sort(function(a,b){return b.length-a.length}).forEach(function(k){
  if(s.indexOf(k)<0)return;
  var re=new RegExp("(^|[^\\u0980-\\u09FF])"+k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?=$|[^\\u0980-\\u09FF])","g");
  s=s.replace(re,function(m,pre){return pre+"\u0001"+PHRASES_BN[k]+"\u0002"})});
 var out=s.split(/(\s+)/).map(function(tok){
  if(!tok||/^\s+$/.test(tok))return tok;
  return tok.split(/([,.;:!?()\-–—/])/).map(function(piece){
   if(!piece||/^[,.;:!?()\-–—/]$/.test(piece))return piece;
   if(piece.indexOf("\u0001")>=0)return piece.replace(/[\u0001\u0002]/g,"");
   if(!hasBn(piece))return piece;
   var pre=(piece.match(/^[^\u0980-\u09FF]*/) ||[""])[0],
       post=(piece.match(/[^\u0980-\u09FF]*$/) ||[""])[0],
       core=piece.slice(pre.length,piece.length-post.length||undefined);
   if(!core)return piece;
   if(NAMES[core])return pre+NAMES[core]+post;
   if(PHRASES_BN[core])return pre+PHRASES_BN[core]+post;
   return pre+bnWordToEn(core)+post}).join("")}).join("");
 out=out.replace(/[\u0001\u0002]/g,"").replace(/।/g,".").replace(/\s+/g," ").trim();
 out=out.replace(/\bTk\s+(\d)/g,"Tk $1").replace(/(\d[\d,]*)\s+taka\b/gi,"Tk $1");
 if(kind!=="name"&&kind!=="place"){
  var dayWord=out.match(/^(Tomorrow|Today)\s+/i);
  if(dayWord){out=out.slice(dayWord[0].length).replace(/\.?\s*$/,"")+" "+dayWord[1].toLowerCase()+"."}}
 if(kind==="name"||kind==="place")out=titleCase(out);
 else if(out)out=out.charAt(0).toUpperCase()+out.slice(1);
 return kind==="name"?out:fixTakaEn(out)}
var EN_CONS=[["chh","ছ"],["kh","খ"],["gh","ঘ"],["ch","চ"],["jh","ঝ"],["th","থ"],["dh","ধ"],
["ph","ফ"],["bh","ভ"],["sh","শ"],["ck","ক"],["qu","কু"],["ng","ং"],["k","ক"],["g","গ"],["c","ক"],
["j","জ"],["z","জ"],["t","ট"],["d","ড"],["n","ন"],["p","প"],["f","ফ"],["b","ব"],["v","ভ"],
["m","ম"],["y","য়"],["r","র"],["l","ল"],["s","স"],["h","হ"],["w","ওয়"],["x","ক্স"]];
var EN_VOW=[["aa","া","আ"],["ee","ী","ঈ"],["oo","ু","উ"],["ai","ৈ","ঐ"],["au","ৌ","ঔ"],
["ou","ৌ","ঔ"],["oi","ৈ","ঐ"],["ea","ি","ই"],["ia","িয়া","ইয়া"],["io","িও","ইও"],
["a","া","আ"],["e","ে","এ"],["i","ি","ই"],["o","ো","ও"],["u","ু","উ"]];
function enWordToBn(w){
 var low=w.toLowerCase();
 if(NAMES_EN[low])return NAMES_EN[low];
 if(PHRASES_EN[low])return PHRASES_EN[low];
 var s=low,out="",i=0,started=false;
 while(i<s.length){
  var rest=s.slice(i),matched=false;
  for(var v=0;v<EN_VOW.length;v++){var ev=EN_VOW[v];
   if(rest.indexOf(ev[0])===0){
    /* silent final e after a consonant: name -> নাম handled by dict; hope -> হোপ */
    if(ev[0]==="e"&&i===s.length-1&&started){i++;matched=true;break}
    out+=started?ev[1]:ev[2];i+=ev[0].length;started=true;matched=true;break}}
  if(matched)continue;
  for(var c=0;c<EN_CONS.length;c++){var ec=EN_CONS[c];
   if(rest.indexOf(ec[0])===0){
    var after=rest.slice(ec[0].length);
    var nextIsVow=EN_VOW.some(function(ev){return after.indexOf(ev[0])===0});
    out+=ec[1];
    if(!nextIsVow&&after.length&&ec[1]!=="ং")out+="্";
    i+=ec[0].length;started=true;matched=true;break}}
  if(!matched){out+=s[i];i++}}
 return out.replace(/্$/,"")}
function enToBnSync(text,kind){
 var s=kind==="name"?trim(text):fixTakaBn(trim(text));if(!s)return "";
 var parts=s.split(/\s*[·|]\s*/);
 if(parts.length>1&&parts.some(hasEn)&&parts.some(function(p){return hasBn(p)&&!hasEn(p)}))
  return parts.filter(function(p){return hasBn(p)&&!hasEn(p)}).join(" · ");
 s=s.replace(/\bTk\.?\s*(\d[\d,]*)/gi,"$1 টাকা").replace(/৳\s*(\d[\d,]*)/g,"$1 টাকা")
   .replace(/\bby\s+(\d+(?::\d+)?)\s*AM\b/gi,"সকাল $1টার মধ্যে")
   .replace(/\bby\s+(\d+(?::\d+)?)\s*PM\b/gi,"বিকেল $1টার মধ্যে")
   .replace(/\bat\s+(\d+(?::\d+)?)\s*AM\b/gi,"সকাল $1টায়")
   .replace(/\bat\s+(\d+(?::\d+)?)\s*PM\b/gi,"বিকেল $1টায়");
 Object.keys(PHRASES_EN).sort(function(a,b){return b.length-a.length}).forEach(function(k){
  if(k.length<3)return;
  var re=new RegExp("\\b"+k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b","gi");
  s=s.replace(re,"\u0001"+PHRASES_EN[k]+"\u0002")});
 var out=s.split(/(\s+)/).map(function(tok){
  if(!tok||/^\s+$/.test(tok))return tok;
  return tok.split(/([,.;:!?()\-–—/])/).map(function(piece){
   if(!piece||/^[,.;:!?()\-–—/]$/.test(piece))return piece;
   if(piece.indexOf("\u0001")>=0)return piece.replace(/[\u0001\u0002]/g,"");
   if(hasBn(piece)||!hasEn(piece))return piece;
   if(/^[A-Z_]{2,}$/.test(piece)&&kind!=="name")return piece; /* codes stay */
   return enWordToBn(piece)}).join("")}).join("");
 out=out.replace(/[\u0001\u0002]/g,"").replace(/\s+/g," ").trim();
 return digitsToBn(kind==="name"?out:fixTakaBn(out))}

/* coach / seat / class codes */
var COACH_BN_EN={"ক":"KA","খ":"KHA","গ":"GA","ঘ":"GHA","ঙ":"UMA","চ":"CHA","ছ":"CHHA","জ":"JA",
"ঝ":"JHA","ঞ":"NA","ট":"TA","ঠ":"THA","ড":"DA","ঢ":"DHA","ণ":"NA","ত":"TA","থ":"THA","দ":"DA",
"ধ":"DHA","ন":"NA","প":"PA","ফ":"PHA","ব":"BA","ভ":"BHA","ম":"MA","য":"JA","র":"RA","ল":"LA",
"শ":"SHA","ষ":"SHA","স":"SA","হ":"HA"};
function codeToEn(s){var v=trim(s);if(!v)return "";
 if(COACH_BN_EN[v])return COACH_BN_EN[v];
 if(v==="স্ট্যান্ডিং")return "Standing";
 return digitsToEn(bnToEnSync(v,"code")).replace(/\s+/g," ").trim()}
function codeToBn(s){var v=trim(s);if(!v)return "";
 if(/^standing$/i.test(v))return "স্ট্যান্ডিং";
 return digitsToBn(v)}

/* ---- online translation (free API) with fallback ---- */
var cache={};try{cache=JSON.parse(localStorage.getItem("cumillaTrCache")||"{}")}catch(e){cache={}}
function saveCache(){try{var keys=Object.keys(cache);
 if(keys.length>300)keys.slice(0,keys.length-300).forEach(function(k){delete cache[k]});
 localStorage.setItem("cumillaTrCache",JSON.stringify(cache))}catch(e){}}
function fetchJson(url,opts,ms){
 return new Promise(function(resolve,reject){
  var ctrl=null,timer=null;
  try{ctrl=new AbortController();opts=Object.assign({},opts,{signal:ctrl.signal});
   timer=setTimeout(function(){try{ctrl.abort()}catch(e){}},ms||5000)}catch(e){}
  fetch(url,opts).then(function(r){clearTimeout(timer);
   if(!r.ok)throw new Error(r.status);return r.json()})
  .then(resolve).catch(function(e){clearTimeout(timer);reject(e)})})}
function apiTranslate(text,from,to){
 var q=trim(text);if(!q)return Promise.resolve("");
 var key=from+"|"+to+"|"+q;
 if(cache[key]){var hit=to==="en"?fixTakaEn(cache[key]):fixTakaBn(cache[key]);
  if(hit!==cache[key]){cache[key]=hit;saveCache()}return Promise.resolve(hit)}
 var url="https://api.mymemory.translated.net/get?q="+encodeURIComponent(q.slice(0,480))+
  "&langpair="+from+"|"+to;
 return fetchJson(url,{},5000).then(function(j){
  var out=j&&j.responseData&&j.responseData.translatedText;
  if(!out||/MYMEMORY WARNING|QUERY LENGTH|INVALID|NO QUERY/i.test(out))throw new Error("bad");
  out=to==="en"?fixTakaEn(trim(out)):fixTakaBn(trim(out));cache[key]=out;saveCache();return out})
 .catch(function(){
  return fetchJson("https://translate.argosopentech.com/translate",{
   method:"POST",headers:{"Content-Type":"application/json"},
   body:JSON.stringify({q:q,source:from,target:to,format:"text"})},5000)
  .then(function(j){var out=j&&j.translatedText;
   if(!out)throw new Error("bad");out=to==="en"?fixTakaEn(trim(out)):fixTakaBn(trim(out));
   cache[key]=out;saveCache();return out})})}
function translate(text,to,kind){
 var s=trim(text);if(!s)return Promise.resolve("");
 if(kind==="code")return Promise.resolve(to==="en"?codeToEn(s):codeToBn(s));
 var from=detect(s);
 if(from==="none")return Promise.resolve(to==="bn"?digitsToBn(s):digitsToEn(s));
 if(kind==="name")
  return Promise.resolve(to==="en"?bnToEnSync(s,"name"):enToBnSync(s,"name"));
 if(from===to)return Promise.resolve(kind==="name"?s:(to==="en"?fixTakaEn(s):fixTakaBn(s)));
 if(from==="mixed")
  return Promise.resolve(to==="en"?bnToEnSync(s,kind):enToBnSync(s,kind));
 /* preserve line breaks (notice lines) */
 var lines=s.split(/\r?\n/);
 if(lines.length>1)
  return Promise.all(lines.map(function(l){return l.trim()?translate(l,to,kind):Promise.resolve("")}))
   .then(function(a){return a.join("\n")});
 return apiTranslate(s,from,to).catch(function(){
  return to==="en"?bnToEnSync(s,kind):enToBnSync(s,kind)}).then(function(out){
   out=trim(out);
   if(!out)return to==="en"?bnToEnSync(s,kind):enToBnSync(s,kind);
   if(to==="en"&&hasBn(out))out=bnToEnSync(out,kind);
   if(to==="bn"&&!hasBn(out)&&hasEn(out))out=enToBnSync(out,kind);
   if(kind==="place"&&to==="en")out=titleCase(out);
   return to==="en"?fixTakaEn(out):fixTakaBn(out)})}
function both(text,kind){
 var s=trim(text);if(!s)return Promise.resolve({bn:"",en:""});
 var d=detect(s);
 if(d==="bn")return translate(s,"en",kind).then(function(en){return{bn:s,en:en}});
 if(d==="en")return translate(s,"bn",kind).then(function(bn){return{bn:bn,en:kind==="name"?s:fixTakaEn(s)}});
 if(d==="mixed")return Promise.resolve({bn:enToBnSync(s,kind),en:fixTakaEn(bnToEnSync(s,kind))});
 return Promise.resolve({bn:digitsToBn(s),en:digitsToEn(s)})}
function bothSync(text,kind){
 var s=trim(text);if(!s)return{bn:"",en:""};
 var d=detect(s);
 if(kind==="code")return{bn:codeToBn(s),en:codeToEn(s)};
 if(d==="bn")return{bn:kind==="name"?s:fixTakaBn(s),en:bnToEnSync(s,kind)};
 if(d==="en")return{bn:enToBnSync(s,kind),en:kind==="name"?s:fixTakaEn(s)};
 if(d==="mixed")return{bn:enToBnSync(s,kind),en:fixTakaEn(bnToEnSync(s,kind))};
 return{bn:digitsToBn(s),en:digitsToEn(s)}}
function keyOf(name,bn,en){
 var v=en||(name?bnToEnSync(name,"name"):"")||bn||"";
 return String(v).toLowerCase().replace(/[^a-z0-9]+/g," ").trim()}
function display(obj,base,lang){
 if(!obj)return "";
 var bn=obj[base+"Bn"],en=obj[base+"En"],orig=obj[base];
 if(lang==="bn")return bn||(orig?(hasBn(orig)?orig:enToBnSync(orig,base==="name"||base==="by"?"name":"text")):"");
 return fixTakaEn(en||(orig?(hasBn(orig)?bnToEnSync(orig,base==="name"||base==="by"?"name":"text"):orig):""))}
window.CumillaI18n={detect:detect,hasBn:hasBn,hasEn:hasEn,
 digitsToEn:digitsToEn,digitsToBn:digitsToBn,
 toEnglishSync:function(s,kind){return kind==="code"?codeToEn(s):bnToEnSync(s,kind||"text")},
 toBengaliSync:function(s,kind){return kind==="code"?codeToBn(s):enToBnSync(s,kind||"text")},
 translate:translate,both:both,bothSync:bothSync,keyOf:keyOf,display:display,
 fixTakaEn:fixTakaEn,fixTakaBn:fixTakaBn,
 NAMES:NAMES};
})();
