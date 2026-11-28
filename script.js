const ageGate = document.querySelector("#age-gate");
const profile = document.querySelector("#profile");
const continueButton = document.querySelector("#age-continue");
const ageError = document.querySelector("#age-error");
const sessionKey = "emilyrlly-age-confirmed";
const previewDialog = document.querySelector("#preview-dialog");
const lifetimePaymentUrl = "https://pay.hotmart.com/B104491931F?off=eyqtme27&bid=1794524989375";
// Set only to a trusted server endpoint that reports real presence.
const presenceEndpoint = "";

const translations = {
  en: {
    ageTitle: "Adults Only",
    ageCopy: "This content is intended for adults aged 18 and older. By continuing, you confirm that you are at least 18 years old.",
    continue18: "Continue (18+)",
    storageError: "Could not save your age confirmation in this browser session. Enable session storage and try again.",
    profileLabel: "OnlyFans",
    offline: "Offline",
    online: "Online",
    bio: "Your VIP corner ✨ Subscribe to see more and join me live!",
    posts: "Posts",
    photos: "Photos",
    videos: "Videos",
    likes: "Likes",
    subscription: "SUBSCRIPTION",
    offerTitle: "Limited offer - 75% off for 30 days!",
    subscribe: "SUBSCRIBE",
    monthlyPrice: "$20.00 for 30 days",
    normalPrice: "Regular price $41.99 /month",
    bundles: "SUBSCRIPTION BUNDLES",
    twelveMonths: "12 MONTHS",
    postsTab: "139 POSTAGENS",
    mediaTab: "321 MÍDIA",
    postsCount: "Showing {shown} of {total} posts",
    mediaCount: "Showing {shown} of {total} media items",
    postsGridLabel: "Post previews",
    mediaGridLabel: "Media previews",
    previewLabel: "Locked preview",
    freeVideo: "FREE ACCESS",
    publishedDateUnavailable: "Date unavailable",
    likesUnavailable: "Likes not provided",
    commentsUnavailable: "Comments not provided",
    noPublicComments: "No public comments available.",
    openPost: "Open public post",
    likesLabel: "Likes",
    commentsLabel: "Comments",
    notProvided: "Not provided",
    lifetimeCta: "SUBSCRIBE TO VIEW USER POSTS — LIFETIME ACCESS",
    lockedTitle: "This preview is locked",
    lockedCopy: "A subscription is required to access this protected content.",
    dialogCta: "GET LIFETIME ACCESS",
    closeDialog: "Close dialog",
    shareProfile: "Share profile",
    copied: "Link copied",
    postsRegion: "Profile content",
    statsLabel: "Profile statistics",
    coverSlot: "Emily rlly cover photo",
    avatarSlot: "Emily rlly profile photo",
    language: "Language",
    profileTitle: "Emily rlly — Profile"
  },
  pt: {
    ageTitle: "Apenas para adultos",
    ageCopy: "Este conteúdo destina-se a adultos com 18 anos ou mais. Ao continuar, confirma que tem pelo menos 18 anos.",
    continue18: "Continuar (18+)",
    storageError: "Não foi possível guardar a confirmação nesta sessão do navegador. Ative o armazenamento de sessão e tente novamente.",
    profileLabel: "OnlyFans",
    offline: "Offline",
    online: "Online",
    bio: "O teu cantinho VIP ✨ Subscreve para veres mais e junta-te à minha live!",
    posts: "Publicações",
    photos: "Fotografias",
    videos: "Vídeos",
    likes: "Gostos",
    subscription: "ASSINATURA",
    offerTitle: "Oferta limitada - 75% de desconto por 30 dias!",
    subscribe: "ASSINAR",
    monthlyPrice: "$20.00 por 30 dias",
    normalPrice: "Preço Normal $41.99 /mês",
    bundles: "PACOTES DE ASSINATURA",
    twelveMonths: "12 MESES",
    postsTab: "139 POSTAGENS",
    mediaTab: "321 MÍDIA",
    postsCount: "A mostrar {shown} de {total} publicações",
    mediaCount: "A mostrar {shown} de {total} itens de mídia",
    postsGridLabel: "Pré-visualizações de publicações",
    mediaGridLabel: "Pré-visualizações de mídia",
    previewLabel: "Pré-visualização bloqueada",
    freeVideo: "ACESSO GRATUITO",
    publishedDateUnavailable: "Data indisponível",
    likesUnavailable: "Gostos não fornecidos",
    commentsUnavailable: "Comentários não fornecidos",
    noPublicComments: "Não existem comentários públicos disponíveis.",
    openPost: "Abrir publicação pública",
    likesLabel: "Gostos",
    commentsLabel: "Comentários",
    notProvided: "Não fornecido",
    lifetimeCta: "INSCREVE-TE PARA VER AS PUBLICAÇÕES DO UTILIZADOR — ACESSO VITALÍCIO",
    lockedTitle: "Esta pré-visualização está bloqueada",
    lockedCopy: "É necessária uma assinatura para aceder a este conteúdo protegido.",
    dialogCta: "OBTER ACESSO VITALÍCIO",
    closeDialog: "Fechar janela",
    shareProfile: "Partilhar perfil",
    copied: "Ligação copiada",
    postsRegion: "Conteúdo do perfil",
    statsLabel: "Estatísticas do perfil",
    coverSlot: "Fotografia de capa de Emily rlly",
    avatarSlot: "Fotografia de perfil de Emily rlly",
    language: "Idioma",
    profileTitle: "Emily rlly — Perfil"
  }
};

// Add only verified public engagement, publication dates, comments, and links here.
const previewData = {
  posts: [
    { imageSlot: "assets/posts/post-01.jpg", publishedAt: null, likes: null, comments: null, publicUrl: "", publicComments: [] },
    { imageSlot: "assets/posts/post-02.jpg", publishedAt: null, likes: null, comments: null, publicUrl: "", publicComments: [] },
    { imageSlot: "assets/posts/post-03.jpg", publishedAt: null, likes: null, comments: null, publicUrl: "", publicComments: [] },
    { imageSlot: "assets/posts/post-04.jpg", publishedAt: null, likes: null, comments: null, publicUrl: "", publicComments: [] },
    { imageSlot: "assets/posts/post-05.jpg", publishedAt: null, likes: null, comments: null, publicUrl: "", publicComments: [] }
  ],
  media: [
    { videoPath: "assets/media/free-video.mp4", free: true, publishedAt: null, likes: null, comments: null, publicUrl: "", publicComments: [] },
    { imageSlot: "assets/media/media-02.jpg", publishedAt: null, likes: null, comments: null, publicUrl: "", publicComments: [] },
    { imageSlot: "assets/media/media-03.jpg", publishedAt: null, likes: null, comments: null, publicUrl: "", publicComments: [] },
    { imageSlot: "assets/media/media-04.jpg", publishedAt: null, likes: null, comments: null, publicUrl: "", publicComments: [] }
  ]
};

let currentLanguage = "en";
let presenceTimer;

function loadProfilePhotos() {
  document.querySelectorAll("img[data-src]").forEach((image) => {
    image.addEventListener("load", () => {
      image.hidden = false;
      image.parentElement.classList.add("has-image");
    }, { once: true });
    image.addEventListener("error", () => {
      console.error(`Could not load profile image: ${image.dataset.src}`);
    }, { once: true });
    image.src = image.dataset.src;
  });
}

function showProfile() {
  ageGate.hidden = true;
  profile.hidden = false;
  document.body.style.overflow = "";
  loadProfilePhotos();
  refreshPresence();
  window.clearInterval(presenceTimer);
  presenceTimer = window.setInterval(refreshPresence, 30000);
}

function currentText(key) {
  return translations[currentLanguage][key];
}

function setLanguage(language) {
  currentLanguage = language === "pt" ? "pt" : "en";
  document.documentElement.lang = currentLanguage;
  document.title = currentText("profileTitle");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const text = currentText(element.dataset.i18n);
    if (text) element.textContent = text;
  });

  document.querySelectorAll("#age-language, #profile-language").forEach((select) => {
    select.value = currentLanguage;
    select.setAttribute("aria-label", currentText("language"));
  });

  document.querySelector("#presence-label").textContent =
    document.querySelector("#presence").dataset.online === "true"
      ? currentText("online")
      : currentText("offline");
  document.querySelector("#share-button").setAttribute("aria-label", currentText("shareProfile"));
  document.querySelector("#posts-grid").setAttribute("aria-label", currentText("postsGridLabel"));
  document.querySelector("#media-grid").setAttribute("aria-label", currentText("mediaGridLabel"));
  document.querySelector(".posts-section").setAttribute("aria-label", currentText("postsRegion"));
  document.querySelector(".stats").setAttribute("aria-label", currentText("statsLabel"));
  document.querySelector(".post-tabs").setAttribute("aria-label", currentText("postsRegion"));
  document.querySelector("#cover-photo").alt = currentText("coverSlot");
  document.querySelector("#profile-photo").alt = currentText("avatarSlot");
  document.querySelector(".dialog-close").setAttribute("aria-label", currentText("closeDialog"));
  updatePreviewCounts();
  renderPreviewGrid("posts");
  renderPreviewGrid("media");
}

function updatePreviewCounts() {
  document.querySelector("#posts-count").textContent =
    currentText("postsCount").replace("{shown}", "5").replace("{total}", "139");
  document.querySelector("#media-count").textContent =
    currentText("mediaCount").replace("{shown}", "4").replace("{total}", "321");
}

function makeLockIcon(className) {
  const namespace = "http://www.w3.org/2000/svg";
  const icon = document.createElementNS(namespace, "svg");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("aria-hidden", "true");
  icon.classList.add(className);

  const body = document.createElementNS(namespace, "rect");
  body.setAttribute("x", "5");
  body.setAttribute("y", "10");
  body.setAttribute("width", "14");
  body.setAttribute("height", "11");
  body.setAttribute("rx", "2");
  const shackle = document.createElementNS(namespace, "path");
  shackle.setAttribute("d", "M8 10V7a4 4 0 0 1 8 0v3");
  icon.append(body, shackle);
  return icon;
}

function makeEngagementIcon(kind) {
  const namespace = "http://www.w3.org/2000/svg";
  const icon = document.createElementNS(namespace, "svg");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("aria-hidden", "true");
  icon.classList.add("engagement-icon", `${kind}-icon`);

  const shape = document.createElementNS(namespace, "path");
  shape.setAttribute(
    "d",
    kind === "heart"
      ? "M20.8 8.8c0 5.2-8.8 10.1-8.8 10.1S3.2 14 3.2 8.8a4.5 4.5 0 0 1 8-2.8 4.5 4.5 0 0 1 9.6 2.8Z"
      : "M4 5.5h16v11H9l-5 3v-14Z"
  );
  icon.append(shape);
  return icon;
}

function makeMetric(kind, value, label, missingText) {
  const metric = document.createElement("span");
  metric.className = "engagement-metric";
  const shownValue = value === null || value === undefined || value === "" ? "—" : String(value);
  metric.setAttribute(
    "aria-label",
    `${label}: ${shownValue === "—" ? missingText : shownValue}`
  );
  metric.append(makeEngagementIcon(kind));

  const count = document.createElement("strong");
  count.textContent = shownValue;
  metric.append(count);
  return metric;
}

function makePreviewCard(item, type, index) {
  const card = document.createElement("article");
  card.className = item.free ? "preview-card free-video-card" : "preview-card";
  card.id = `${type === "posts" ? "post" : "media"}-${index + 1}`;

  if (item.free && item.videoPath) {
    const videoFrame = document.createElement("div");
    videoFrame.className = "free-video-frame";
    const video = document.createElement("video");
    video.className = "free-video";
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.setAttribute("aria-label", currentText("freeVideo"));

    const source = document.createElement("source");
    source.src = item.videoPath;
    source.type = "video/mp4";
    video.append(source);
    videoFrame.append(video);

    const freeLabel = document.createElement("span");
    freeLabel.className = "free-video-label";
    freeLabel.textContent = currentText("freeVideo");
    videoFrame.append(freeLabel);
    card.append(videoFrame);
  } else {
    const trigger = document.createElement("button");
    trigger.className = "preview-trigger";
    trigger.type = "button";
    trigger.setAttribute("aria-label", `${currentText("previewLabel")} ${index + 1}`);
    trigger.addEventListener("click", () => {
      document.querySelector("#dialog-title").textContent = currentText("lockedTitle");
      document.querySelector("#dialog-copy").textContent = currentText("lockedCopy");
      previewDialog.showModal();
    });

    const art = document.createElement("span");
    art.className = "preview-art";
    art.setAttribute("role", "img");
    art.setAttribute("aria-label", `${currentText("previewLabel")} ${index + 1}`);
    art.dataset.imageSlot = item.imageSlot;
    art.style.setProperty("--preview-tone", String((index * 67 + (type === "media" ? 122 : 0)) % 360));

    const slotLabel = document.createElement("span");
    slotLabel.className = "preview-slot-label";
    slotLabel.textContent = `${currentText("previewLabel")} ${String(index + 1).padStart(2, "0")}`;

    const image = document.createElement("img");
    image.className = "preview-photo";
    image.alt = "";
    image.setAttribute("aria-hidden", "true");
    image.loading = "lazy";
    image.hidden = true;
    image.addEventListener("load", () => {
      image.hidden = false;
      slotLabel.hidden = true;
    });
    image.addEventListener("error", () => image.remove(), { once: true });
    image.src = item.imageSlot;
    art.append(image, slotLabel);

    const lock = document.createElement("span");
    lock.className = "preview-lock";
    lock.append(makeLockIcon("lock-icon"));
    art.append(lock);
    trigger.append(art);
    card.append(trigger);
  }

  const meta = document.createElement("div");
  meta.className = "preview-meta";
  const date = document.createElement("time");
  if (item.publishedAt) {
    date.textContent = item.publishedAt;
    date.dateTime = item.publishedAt;
  } else {
    date.textContent = currentText("publishedDateUnavailable");
  }
  meta.append(date);
  if (item.publicUrl) {
    const publicLink = document.createElement("a");
    publicLink.className = "post-link";
    publicLink.href = item.publicUrl;
    publicLink.target = "_blank";
    publicLink.rel = "noopener noreferrer";
    publicLink.textContent = currentText("openPost");
    meta.append(publicLink);
  }
  card.append(meta);

  const engagement = document.createElement("div");
  engagement.className = "preview-engagement";
  engagement.setAttribute(
    "aria-label",
    `${currentText("likesLabel")}: ${item.likes ?? currentText("notProvided")}; ${currentText("commentsLabel")}: ${item.comments ?? currentText("notProvided")}`
  );
  engagement.append(
    makeMetric("heart", item.likes, currentText("likesLabel"), currentText("likesUnavailable")),
    makeMetric("comment", item.comments, currentText("commentsLabel"), currentText("commentsUnavailable"))
  );
  card.append(engagement);

  const comments = document.createElement("div");
  comments.className = "preview-comments";
  if (item.publicComments.length) {
    item.publicComments.forEach((text) => {
      const comment = document.createElement("p");
      comment.className = "public-comment";
      comment.textContent = text;
      comments.append(comment);
    });
  } else {
    const unavailable = document.createElement("p");
    unavailable.className = "no-comments";
    unavailable.textContent = currentText("noPublicComments");
    comments.append(unavailable);
  }
  card.append(comments);
  return card;
}

function renderPreviewGrid(type) {
  const grid = document.querySelector(type === "posts" ? "#posts-grid" : "#media-grid");
  grid.replaceChildren(...previewData[type].map((item, index) => makePreviewCard(item, type, index)));
}

function setPresence(isOnline, isLive) {
  const presence = document.querySelector("#presence");
  presence.dataset.online = String(isOnline);
  presence.classList.toggle("is-online", isOnline);
  document.querySelector("#presence-label").textContent =
    isOnline ? currentText("online") : currentText("offline");
  document.querySelector("#live-indicator").hidden = !(isOnline && isLive);
}

async function refreshPresence() {
  setPresence(false, false);
  if (!presenceEndpoint || window.location.protocol === "file:") return;

  try {
    const response = await fetch(presenceEndpoint, {
      cache: "no-store",
      credentials: "same-origin"
    });
    if (!response.ok) {
      console.warn(`Presence service returned HTTP ${response.status}; showing Offline.`);
      return;
    }

    const state = await response.json();
    if (typeof state.online !== "boolean" || typeof state.live !== "boolean") {
      console.warn("Presence service must return boolean online and live fields; showing Offline.");
      return;
    }
    setPresence(state.online, state.live);
  } catch (error) {
    console.warn("Presence service is unavailable; showing Offline.", error);
  }
}

document.body.style.overflow = "hidden";

let hasAgeConfirmation = false;
try {
  hasAgeConfirmation = sessionStorage.getItem(sessionKey) === "yes";
} catch (error) {
  console.error("Could not read the age confirmation from session storage.", error);
}

if (hasAgeConfirmation) showProfile();

continueButton.addEventListener("click", () => {
  try {
    sessionStorage.setItem(sessionKey, "yes");
  } catch (error) {
    console.error("Could not save the age confirmation to session storage.", error);
    ageError.hidden = false;
    return;
  }
  showProfile();
});

document.querySelectorAll("#age-language, #profile-language").forEach((select) => {
  select.addEventListener("change", () => setLanguage(select.value));
});

document.querySelectorAll(".post-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".post-tab").forEach((item) => {
      const selected = item === tab;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-selected", String(selected));
      document.querySelector(`#${item.getAttribute("aria-controls")}`).hidden = !selected;
    });
  });
});

document.querySelector("#share-button").addEventListener("click", async () => {
  const shareData = {
    title: "Emily rlly",
    text: "Visit Emily rlly's profile",
    url: window.location.href
  };

  if (navigator.share) {
    await navigator.share(shareData);
    return;
  }

  await navigator.clipboard.writeText(shareData.url);
  const shareButton = document.querySelector("#share-button");
  shareButton.setAttribute("aria-label", currentText("copied"));
  window.setTimeout(() => shareButton.setAttribute("aria-label", currentText("shareProfile")), 1800);
});

document.querySelectorAll(".lifetime-button, .dialog-cta").forEach((link) => {
  link.href = lifetimePaymentUrl;
});

document.querySelectorAll("[data-lock-icon]").forEach((container) => {
  container.append(makeLockIcon("lock-icon"));
});

setLanguage("en");
