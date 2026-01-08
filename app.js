/* Multilingual Advice Web App (no backend) */

const LANGS = /** @type {const} */ (["en", "fr", "es"]);
const TYPES = /** @type {const} */ (["girl", "man"]);

const i18n = {
  en: {
    appTitle: "Multilingual Advice",
    appSubtitle: "Quick, personalized advice in your language.",
    languageLabel: "Language",
    typeLabel: "Advice for",
    typeGirl: "A girl",
    typeMan: "A man",
    newAdviceBtn: "New advice",
    copyBtn: "Copy",
    adviceTitle: "Advice",
    feedbackTitle: "Was this helpful?",
    helpfulBtn: "Helpful",
    notHelpfulBtn: "Not helpful",
    feedbackThanksHelpful: "Thanks! Glad it helped.",
    feedbackThanksNotHelpful: "Thanks for the feedback — we’ll do better next time.",
    copied: "Copied!",
    copyFailed: "Copy failed. You can select and copy the text manually.",
    helpfulCountLabel: "Helpful",
    notHelpfulCountLabel: "Not helpful",
    footerText: "Runs entirely in your browser. No data is sent to a server.",
    meta: ({ langLabel, typeLabel }) => `${langLabel} • ${typeLabel}`,
  },
  fr: {
    appTitle: "Conseils multilingues",
    appSubtitle: "Des conseils rapides et personnalisés dans votre langue.",
    languageLabel: "Langue",
    typeLabel: "Conseils pour",
    typeGirl: "Une fille",
    typeMan: "Un homme",
    newAdviceBtn: "Nouveau conseil",
    copyBtn: "Copier",
    adviceTitle: "Conseil",
    feedbackTitle: "Est-ce utile ?",
    helpfulBtn: "Utile",
    notHelpfulBtn: "Pas utile",
    feedbackThanksHelpful: "Merci ! Ravi que cela vous aide.",
    feedbackThanksNotHelpful:
      "Merci pour votre avis — nous ferons mieux la prochaine fois.",
    copied: "Copié !",
    copyFailed:
      "La copie a échoué. Vous pouvez sélectionner et copier le texte manuellement.",
    helpfulCountLabel: "Utile",
    notHelpfulCountLabel: "Pas utile",
    footerText:
      "Fonctionne entièrement dans votre navigateur. Aucune donnée n’est envoyée à un serveur.",
    meta: ({ langLabel, typeLabel }) => `${langLabel} • ${typeLabel}`,
  },
  es: {
    appTitle: "Consejos multilingües",
    appSubtitle: "Consejos rápidos y personalizados en tu idioma.",
    languageLabel: "Idioma",
    typeLabel: "Consejos para",
    typeGirl: "Una chica",
    typeMan: "Un hombre",
    newAdviceBtn: "Nuevo consejo",
    copyBtn: "Copiar",
    adviceTitle: "Consejo",
    feedbackTitle: "¿Fue útil?",
    helpfulBtn: "Útil",
    notHelpfulBtn: "No útil",
    feedbackThanksHelpful: "¡Gracias! Me alegra que te haya servido.",
    feedbackThanksNotHelpful: "Gracias por tu comentario — lo haremos mejor.",
    copied: "¡Copiado!",
    copyFailed:
      "No se pudo copiar. Puedes seleccionar y copiar el texto manualmente.",
    helpfulCountLabel: "Útil",
    notHelpfulCountLabel: "No útil",
    footerText:
      "Funciona completamente en tu navegador. No se envían datos a un servidor.",
    meta: ({ langLabel, typeLabel }) => `${langLabel} • ${typeLabel}`,
  },
};

const advicePools = {
  en: {
    girl: [
      "Trust your instincts — they’re often wiser than you think.",
      "Set boundaries early and protect your peace.",
      "Choose friends who celebrate your growth, not your comfort zone.",
      "If you wouldn’t say it to a friend, don’t say it to yourself.",
      "Confidence is built by keeping small promises to yourself.",
      "You don’t need to be perfect to be respected — be consistent.",
      "Learn to rest without guilt; recovery is part of progress.",
      "Say yes to opportunities that scare you a little (and keep you safe).",
      "Spend time with people who make you feel calm, not confused.",
      "Be kind, but don’t negotiate your self-worth.",
    ],
    man: [
      "Lead with actions, not words — consistency builds trust.",
      "Talk less about goals and do the next small step.",
      "Strength includes listening, apologizing, and changing behavior.",
      "Build routines that make the right choice the easy choice.",
      "Focus on what you can control: effort, attitude, and time.",
      "Discipline beats motivation on the days you don’t feel like it.",
      "Choose your circle carefully — you become what you tolerate.",
      "Ask for help early; it’s a skill, not a weakness.",
      "Protect your sleep; everything is harder when you’re tired.",
      "Respect is earned daily through honesty and follow-through.",
    ],
  },
  fr: {
    girl: [
      "Faites confiance à votre intuition — elle a souvent raison.",
      "Fixez des limites tôt et protégez votre tranquillité.",
      "Entourez-vous de personnes qui célèbrent votre évolution.",
      "Parlez-vous comme vous parleriez à une amie.",
      "La confiance se construit en tenant de petites promesses à soi-même.",
      "Vous n’avez pas besoin d’être parfaite pour être respectée — soyez constante.",
      "Reposez-vous sans culpabilité : la récupération fait partie du progrès.",
      "Dites oui aux opportunités qui vous challengent (en restant en sécurité).",
      "Préférez les relations qui apaisent, pas celles qui embrouillent.",
      "Soyez gentille, mais ne négociez pas votre valeur.",
    ],
    man: [
      "Agissez plus que vous ne parlez : la constance crée la confiance.",
      "Parlez moins de vos objectifs et faites la prochaine petite étape.",
      "La force, c’est aussi écouter, s’excuser et changer.",
      "Créez des habitudes qui rendent le bon choix plus facile.",
      "Concentrez-vous sur ce que vous contrôlez : effort, attitude, temps.",
      "La discipline bat la motivation quand vous n’en avez pas envie.",
      "Choisissez bien votre entourage : vous devenez ce que vous tolérez.",
      "Demandez de l’aide tôt : c’est une compétence, pas une faiblesse.",
      "Protégez votre sommeil : tout est plus difficile quand on est fatigué.",
      "Le respect se gagne chaque jour par l’honnêteté et la fiabilité.",
    ],
  },
  es: {
    girl: [
      "Confía en tu intuición: muchas veces sabe más de lo que crees.",
      "Pon límites pronto y protege tu paz.",
      "Elige amigas que celebren tu crecimiento, no tu estancamiento.",
      "No te digas a ti misma lo que no le dirías a una amiga.",
      "La confianza se construye cumpliendo pequeñas promesas contigo.",
      "No necesitas ser perfecta para que te respeten: sé constante.",
      "Descansa sin culpa; recuperarte también es avanzar.",
      "Di sí a oportunidades que te den un poco de miedo (con seguridad).",
      "Quédate con personas que te traen calma, no confusión.",
      "Sé amable, pero no negocies tu valor.",
    ],
    man: [
      "Que tus acciones hablen: la constancia genera confianza.",
      "Habla menos de tus metas y da el siguiente pequeño paso.",
      "Ser fuerte también es escuchar, pedir perdón y cambiar.",
      "Crea hábitos que hagan fácil elegir lo correcto.",
      "Enfócate en lo que controlas: esfuerzo, actitud y tiempo.",
      "La disciplina gana cuando la motivación falla.",
      "Cuida tu círculo: te conviertes en lo que permites.",
      "Pide ayuda a tiempo; es una habilidad, no una debilidad.",
      "Protege tu sueño: todo cuesta más cuando estás cansado.",
      "El respeto se gana cada día con honestidad y coherencia.",
    ],
  },
};

/**
 * @typedef {Object} AppState
 * @property {'en'|'fr'|'es'} lang
 * @property {'girl'|'man'} type
 * @property {number} helpful
 * @property {number} notHelpful
 * @property {string|null} lastAdvice
 */

/** @type {AppState} */
const state = {
  lang: "en",
  type: "girl",
  helpful: 0,
  notHelpful: 0,
  lastAdvice: null,
};

function $(id) {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing element: #${id}`);
  return el;
}

const els = {
  appTitle: $("appTitle"),
  appSubtitle: $("appSubtitle"),
  languageLabel: $("languageLabel"),
  languageSelect: $("languageSelect"),
  typeLabel: $("typeLabel"),
  typeGirl: $("typeGirl"),
  typeMan: $("typeMan"),
  newAdviceBtn: $("newAdviceBtn"),
  copyBtn: $("copyBtn"),
  adviceTitle: $("adviceTitle"),
  adviceText: $("adviceText"),
  adviceMeta: $("adviceMeta"),
  feedbackTitle: $("feedbackTitle"),
  helpfulBtn: $("helpfulBtn"),
  notHelpfulBtn: $("notHelpfulBtn"),
  feedbackNote: $("feedbackNote"),
  helpfulCountLabel: $("helpfulCountLabel"),
  notHelpfulCountLabel: $("notHelpfulCountLabel"),
  helpfulCount: $("helpfulCount"),
  notHelpfulCount: $("notHelpfulCount"),
  footerText: $("footerText"),
};

function getRandomAdvice(lang, type, last) {
  const pool = advicePools[lang]?.[type] ?? [];
  if (pool.length === 0) return "";
  if (pool.length === 1) return pool[0];

  // Avoid immediate repeat when possible
  let next = pool[Math.floor(Math.random() * pool.length)];
  let guard = 0;
  while (next === last && guard < 10) {
    next = pool[Math.floor(Math.random() * pool.length)];
    guard += 1;
  }
  return next;
}

function setAdviceText(nextAdvice) {
  els.adviceText.classList.add("isSwitching");
  window.setTimeout(() => {
    els.adviceText.textContent = nextAdvice;
    els.adviceText.classList.remove("isSwitching");
  }, 140);
}

function renderTexts() {
  const t = i18n[state.lang];
  document.documentElement.lang = state.lang;

  els.appTitle.textContent = t.appTitle;
  els.appSubtitle.textContent = t.appSubtitle;
  els.languageLabel.textContent = t.languageLabel;
  els.typeLabel.textContent = t.typeLabel;
  els.typeGirl.textContent = t.typeGirl;
  els.typeMan.textContent = t.typeMan;
  els.newAdviceBtn.textContent = t.newAdviceBtn;
  els.copyBtn.textContent = t.copyBtn;
  els.adviceTitle.textContent = t.adviceTitle;
  els.feedbackTitle.textContent = t.feedbackTitle;
  els.helpfulBtn.textContent = t.helpfulBtn;
  els.notHelpfulBtn.textContent = t.notHelpfulBtn;
  els.helpfulCountLabel.textContent = t.helpfulCountLabel;
  els.notHelpfulCountLabel.textContent = t.notHelpfulCountLabel;
  els.footerText.textContent = t.footerText;

  const langLabel =
    state.lang === "en" ? "English" : state.lang === "fr" ? "Français" : "Español";
  const typeLabel = state.type === "girl" ? t.typeGirl : t.typeMan;
  els.adviceMeta.textContent = t.meta({ langLabel, typeLabel });
}

function renderCounts() {
  els.helpfulCount.textContent = String(state.helpful);
  els.notHelpfulCount.textContent = String(state.notHelpful);
}

function clearFeedbackNote() {
  els.feedbackNote.textContent = "";
}

function setFeedbackNote(text) {
  els.feedbackNote.textContent = text;
}

function generateAdvice() {
  const nextAdvice = getRandomAdvice(state.lang, state.type, state.lastAdvice);
  state.lastAdvice = nextAdvice;
  clearFeedbackNote();
  setAdviceText(nextAdvice);
  renderTexts();
}

async function copyAdvice() {
  const t = i18n[state.lang];
  const text = els.adviceText.textContent || "";
  if (!text.trim()) return;

  try {
    await navigator.clipboard.writeText(text);
    setFeedbackNote(t.copied);
  } catch {
    setFeedbackNote(t.copyFailed);
  }
}

function setType(type) {
  if (!TYPES.includes(type)) return;
  state.type = type;
  generateAdvice();
}

function setLang(lang) {
  if (!LANGS.includes(lang)) return;
  state.lang = lang;
  renderTexts();
  // Regenerate to ensure advice language matches UI language.
  generateAdvice();
}

function init() {
  // Defaults based on browser language where possible.
  const browserLang = (navigator.language || "").slice(0, 2).toLowerCase();
  if (LANGS.includes(browserLang)) {
    state.lang = /** @type {'en'|'fr'|'es'} */ (browserLang);
  }
  els.languageSelect.value = state.lang;

  els.languageSelect.addEventListener("change", (e) => {
    const next = /** @type {HTMLSelectElement} */ (e.currentTarget).value;
    setLang(/** @type {'en'|'fr'|'es'} */ (next));
  });

  document.querySelectorAll("input[name='adviceType']").forEach((input) => {
    input.addEventListener("change", (e) => {
      const next = /** @type {HTMLInputElement} */ (e.currentTarget).value;
      setType(/** @type {'girl'|'man'} */ (next));
    });
  });

  els.newAdviceBtn.addEventListener("click", generateAdvice);
  els.copyBtn.addEventListener("click", copyAdvice);

  els.helpfulBtn.addEventListener("click", () => {
    state.helpful += 1;
    renderCounts();
    setFeedbackNote(i18n[state.lang].feedbackThanksHelpful);
  });
  els.notHelpfulBtn.addEventListener("click", () => {
    state.notHelpful += 1;
    renderCounts();
    setFeedbackNote(i18n[state.lang].feedbackThanksNotHelpful);
  });

  renderTexts();
  renderCounts();
  generateAdvice();
}

init();

