// Text for each supported language. Keys match the data-i18n attributes in index.html.
const translations = {
  en: {
    pageTitle: "Shobdo — Words that bring us closer",
    navLabel: "Main navigation",
    languageLabel: "Choose a language",
    homeLabel: "Shobdo home",
    socialLabel: "Social links",
    themeDark: "Switch to dark theme",
    themeLight: "Switch to light theme",
    navAbout: "Our approach",
    navMoments: "Everyday moments",
    breakingNews: "BREAKING NEWS",
    tickerHeadlineOne: "A warm hello helps people feel welcome.",
    tickerHeadlineTwo: "Listening with care makes room for everyone.",
    eyebrow: "WORDS FOR EVERYONE",
    heroLineOne: "More",
    heroLineTwo: "understanding.",
    heroDescription:
      "Language opens doors, not walls. Explore this space in English or Bangla, and feel at home in the words you choose.",
    discover: "Explore our approach",
    introTitleLineOne: "More than translation.",
    introTitleLineTwo: "A sense of belonging.",
    introParagraphOne:
      "Good conversations begin when everyone feels included. Natural, familiar words make room for everyone.",
    momentsTitle: "A good word can change a moment.",
    momentsDescription:
      "A greeting, a listening ear, a little encouragement. Small moments matter when we meet with care.",
    cardOneTitle: "Start with hello.",
    cardOneDescription:
      "A warm greeting starts a conversation and lets people know they belong.",
    cardTwoTitle: "Take time to listen.",
    cardTwoDescription:
      "Understanding begins with patience, curiosity, and being present—not perfect words.",
    cardThreeTitle: "Make room for everyone.",
    cardThreeDescription:
      "Speaking a preferred language lets people bring more of themselves to every conversation.",
    footerText: "Made with care in English and Bangla.",
  },
  bn: {
    pageTitle: "শব্দ — যে ভাষা আমাদের আরও কাছে আনে",
    navLabel: "প্রধান নেভিগেশন",
    languageLabel: "ভাষা বেছে নিন",
    homeLabel: "শব্দের শুরুতে ফিরুন",
    socialLabel: "সামাজিক যোগাযোগমাধ্যম",
    themeDark: "ডার্ক থিম চালু করুন",
    themeLight: "লাইট থিম চালু করুন",
    navAbout: "আমাদের ভাবনা",
    navMoments: "প্রতিদিনের মুহূর্ত",
    breakingNews: "সর্বশেষ খবর",
    tickerHeadlineOne: "আন্তরিক শুভেচ্ছায় সবাই আপন অনুভব করেন।",
    tickerHeadlineTwo: "মন দিয়ে শুনলে সবার জন্য জায়গা হয়।",
    eyebrow: "সবার জন্য ভাষা",
    heroLineOne: "আরও",
    heroLineTwo: "বোঝাপড়া।",
    heroDescription:
      "ভাষা দেয়াল নয়, খুলে দেয় নতুন দরজা। বাংলা বা ইংরেজিতে ঘুরে দেখুন এই জগৎ। পছন্দের ভাষায় খুঁজে নিন আপন ঠিকানা।",
    discover: "আমাদের ভাবনা দেখুন",
    introTitleLineOne: "অনুবাদের চেয়েও বেশি।",
    introTitleLineTwo: "আপন হয়ে ওঠার অনুভূতি।",
    introParagraphOne:
      "সবার অন্তর্ভুক্তির অনুভূতি থেকেই ভালো কথোপকথন শুরু হয়। স্বাভাবিক, পরিচিত শব্দে সবার জন্য জায়গা থাকে।",
    momentsTitle: "একটি সুন্দর কথা বদলে দিতে পারে মুহূর্ত।",
    momentsDescription:
      "একটি শুভেচ্ছা, মন দিয়ে শোনা, একটু সাহস দেওয়া। যত্ন নিয়ে মিললেই ছোট মুহূর্ত অর্থপূর্ণ হয়।",
    cardOneTitle: "শুরু হোক শুভেচ্ছায়।",
    cardOneDescription:
      "আন্তরিক শুভেচ্ছায় কথার শুরু হয়, আর মানুষ বুঝতে পারেন—এখানে তিনি আপন।",
    cardTwoTitle: "মন দিয়ে শুনুন।",
    cardTwoDescription:
      "বোঝাপড়া শুরু হয় ধৈর্য, কৌতূহল ও পাশে থাকা দিয়ে—নিখুঁত শব্দ দিয়ে নয়।",
    cardThreeTitle: "সবার জন্য জায়গা রাখুন।",
    cardThreeDescription:
      "পছন্দের ভাষায় কথা বললে মানুষ প্রতিটি আলাপে নিজেকে আরও ভালোভাবে প্রকাশ করতে পারেন।",
    footerText: "বাংলা ও ইংরেজিতে, যত্ন নিয়ে তৈরি।",
  },
};

// Find page elements once so the event handlers can reuse them.
const languageButtons = document.querySelectorAll("[data-language]");
const translatedElements = document.querySelectorAll("[data-i18n]");
const themeToggle = document.querySelector(".theme-toggle");
const dateElement = document.querySelector("#current-date");
const yearElement = document.querySelector("#current-year");
const themeStorageKey = "shobdo-theme";

// Show today's date in the selected language and keep the machine-readable date in sync.
function updateDate(language) {
  const now = new Date();
  dateElement.dateTime = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
  dateElement.textContent = new Intl.DateTimeFormat(
    language === "bn" ? "bn-BD" : "en",
    { dateStyle: "long" },
  ).format(now);
  yearElement.textContent = String(now.getFullYear());
}

// Apply a theme, update the button for screen readers, and tint the browser UI.
function setTheme(isDark) {
  document.body.classList.toggle("dark-theme", isDark);
  document.documentElement.style.colorScheme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  const copy = translations[document.documentElement.lang];
  const label = isDark ? copy.themeLight : copy.themeDark;
  themeToggle.setAttribute("aria-label", label);
  themeToggle.title = label;
  themeToggle.querySelector("span").textContent = isDark ? "☀" : "☾";
  document
    .querySelector('meta[name="theme-color"]')
    .setAttribute("content", isDark ? "#17231d" : "#f6f7f2");
}

// Update all translated text and labels when the visitor chooses a language.
function setLanguage(language) {
  const copy = translations[language];
  if (!copy) {
    return;
  }

  document.documentElement.lang = language;
  document.title = copy.pageTitle;
  document.querySelector("nav").setAttribute("aria-label", copy.navLabel);
  document
    .querySelector(".language-switch")
    .setAttribute("aria-label", copy.languageLabel);
  document
    .querySelector(".social-links")
    .setAttribute("aria-label", copy.socialLabel);
  document.querySelectorAll(".brand").forEach((brand) => {
    brand.setAttribute("aria-label", copy.homeLabel);
  });

  translatedElements.forEach((element) => {
    const translation = copy[element.dataset.i18n];
    if (translation) {
      element.textContent = translation;
    }
  });
  updateDate(language);
  setTheme(document.body.classList.contains("dark-theme"));

  languageButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.language === language),
    );
  });
}

// A saved choice wins; otherwise, start with the operating system's theme preference.
const savedTheme = localStorage.getItem(themeStorageKey);
setTheme(
  savedTheme
    ? savedTheme === "dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches,
);

// Toggle the current theme and remember the visitor's choice for next time.
themeToggle.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark-theme");
  setTheme(isDark);
  localStorage.setItem(themeStorageKey, isDark ? "dark" : "light");
});

// Fill in the date and year as soon as the page is ready.
updateDate(document.documentElement.lang);

// Connect each language button to the translation updater.
languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.language);
  });
});
