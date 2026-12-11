// Scroll reveal
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", initReveal);

// Mobile nav & active section highlight
const menuBtn = document.getElementById("menu-icon");
const navbar = document.getElementById("navbar");
const header = document.getElementById("header");
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

menuBtn.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);

  let activeId = "";
  sections.forEach((sec) => {
    const top = sec.offsetTop - 180;
    if (window.scrollY >= top && window.scrollY < top + sec.offsetHeight) {
      activeId = sec.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${activeId}`) {
      link.classList.add("active");
    }
  });

  navbar.classList.remove("active");
});

// Copy email
function copyEmail() {
  const email = document.getElementById("email-text").textContent.trim();
  const icon = document.getElementById("copy-icon");
  const label = document.getElementById("copy-label");

  navigator.clipboard.writeText(email).then(() => {
    icon.className = "fa-solid fa-check";
    label.textContent = "Copied";
    setTimeout(() => {
      icon.className = "fa-regular fa-copy";
      label.textContent = "Copy";
    }, 2000);
  });
}

// Certificate modal
function openCert(fileSrc, title) {
  const modal = document.getElementById("cert-modal");
  const img = document.getElementById("cert-modal-img");
  const pdf = document.getElementById("cert-modal-pdf");
  const caption = document.getElementById("cert-modal-caption");

  caption.textContent = title;

  if (fileSrc.toLowerCase().endsWith(".pdf")) {
    img.style.display = "none";
    pdf.style.display = "block";
    pdf.src = encodeURI(fileSrc);
  } else {
    pdf.style.display = "none";
    pdf.src = "";
    img.style.display = "block";
    img.src = encodeURI(fileSrc);
  }

  modal.classList.add("open");
}

function closeCert(event) {
  const modal = document.getElementById("cert-modal");
  const pdf = document.getElementById("cert-modal-pdf");
  if (event.target.id === "cert-modal" || event.target.classList.contains("close-btn")) {
    modal.classList.remove("open");
    pdf.src = "";
  }
}

// Project gallery modal (photos + videos)
// Each item is { type: "image" | "video", src: "path" }.
// Plain strings are still accepted and treated as images.
const projectGalleries = {
  "project-1": {
    title: "IoT Monitoring & Automation Prototype",
    subtitle: "Circuit wiring, sensors, and dashboard preview",
    media: [
      { type: "image", src: "projects/PIC1_1.jpg" },
      { type: "image", src: "projects/PIC1_2.jpg" },
      { type: "image", src: "projects/PIC1_3.jpg" },
      { type: "image", src: "projects/PIC1_4.jpg" },
      { type: "image", src: "projects/PIC1_5.jpg" },
      { type: "image", src: "projects/PIC1_6.jpg" },
      { type: "image", src: "projects/PIC1_7.jpg" },
      { type: "image", src: "projects/PIC1_8.jpg" }
    ]
  },
  "project-2": {
    title: "Line-Following Robot",
    subtitle: "IR sensor setup and track testing",
    media: [
      { type: "image", src: "projects/PIC1.jpg" },
      { type: "video", src: "projects/VID1_2.mp4" }
    ]
  },
  "project-3": {
    title: "Autonomous Sumobot",
    subtitle: "Chassis build and ultrasonic sensor layout",
    media: [
      { type: "image", src: "projects/PIC2_1.jpg" },
      { type: "image", src: "projects/PIC2.jpg" },
      { type: "video", src: "projects/VID2.mp4" }
    ]
  },
  "project-4": {
    title: "Smart Poultry Automated",
    subtitle: "Manure removal conveyor with real-time waste level monitoring",
    media: [
      { type: "image", src: "projects/PIC4.jpg" },
      { type: "video", src: "projects/VID4.mp4"}
      
    ]
  },
};

let activeKey = null;
let imgIndex = 0;

function getMedia(project) {
  return (project.media || project.images || []).map((item) =>
    typeof item === "string" ? { type: "image", src: item } : item
  );
}

function getMainVideo() {
  let video = document.getElementById("project-main-video");
  if (!video) {
    video = document.createElement("video");
    video.id = "project-main-video";
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.style.display = "none";
    video.style.width = "100%";
    video.style.height = "100%";
    video.style.objectFit = "contain";
    video.style.background = "#000";
    const box = document.querySelector("#project-modal .img-box");
    if (box) box.appendChild(video);
  }
  return video;
}

function stopProjectVideo() {
  const video = document.getElementById("project-main-video");
  if (video) {
    video.pause();
    video.removeAttribute("src");
    video.load();
  }
}

function openProjectGallery(key) {
  const project = projectGalleries[key];
  if (!project) return;

  activeKey = key;
  imgIndex = 0;

  document.getElementById("project-modal-title").textContent = project.title;
  document.getElementById("project-modal-subtitle").textContent = project.subtitle;

  const thumbs = document.getElementById("gallery-thumbnails");
  thumbs.innerHTML = "";

  getMedia(project).forEach((item, i) => {
    const wrap = document.createElement("div");
    wrap.className = "thumb-wrap";
    wrap.onclick = () => showGalleryImage(i);

    let thumb;
    if (item.type === "video") {
      thumb = document.createElement("video");
      thumb.src = encodeURI(item.src) + "#t=0.5";
      thumb.muted = true;
      thumb.preload = "metadata";
      thumb.playsInline = true;

      const play = document.createElement("i");
      play.className = "fa-solid fa-play thumb-play";
      wrap.appendChild(thumb);
      wrap.appendChild(play);
    } else {
      thumb = document.createElement("img");
      thumb.src = encodeURI(item.src);
      thumb.alt = `${project.title} ${i + 1}`;
      wrap.appendChild(thumb);
    }

    thumb.className = "gallery-thumb" + (i === 0 ? " active" : "");
    thumb.onerror = () => (wrap.style.display = "none");
    thumbs.appendChild(wrap);
  });

  document.getElementById("project-modal").classList.add("open");
  showGalleryImage(0);
}

function showGalleryImage(index) {
  const project = projectGalleries[activeKey];
  if (!project) return;

  const media = getMedia(project);
  const item = media[index];
  if (!item) return;

  imgIndex = index;

  const mainImg = document.getElementById("project-main-img");
  const mainVideo = getMainVideo();
  const placeholder = document.getElementById("gallery-placeholder");
  const placeholderText = document.getElementById("gallery-placeholder-text");

  const showMissing = () => {
    mainImg.style.display = "none";
    mainVideo.style.display = "none";
    placeholder.style.display = "flex";
    placeholderText.textContent = `Missing file: ${item.src}`;
  };

  placeholder.style.display = "none";
  stopProjectVideo();

  if (item.type === "video") {
    mainImg.style.display = "none";
    mainImg.removeAttribute("src");
    mainVideo.style.display = "block";
    mainVideo.onerror = showMissing;
    mainVideo.src = encodeURI(item.src);
    mainVideo.load();
  } else {
    mainVideo.style.display = "none";
    mainImg.style.display = "block";
    mainImg.onerror = showMissing;
    mainImg.src = encodeURI(item.src);
  }

  document.getElementById("gallery-counter").textContent = `${index + 1} / ${media.length}`;
  document
    .querySelectorAll(".gallery-thumb")
    .forEach((t, i) => t.classList.toggle("active", i === index));
}

function nextGalleryImage() {
  const project = projectGalleries[activeKey];
  if (!project) return;
  const total = getMedia(project).length;
  showGalleryImage((imgIndex + 1) % total);
}

function prevGalleryImage() {
  const project = projectGalleries[activeKey];
  if (!project) return;
  const total = getMedia(project).length;
  showGalleryImage((imgIndex - 1 + total) % total);
}

function closeProjectGallery(event) {
  const modal = document.getElementById("project-modal");
  if (event.target.id === "project-modal" || event.target.classList.contains("close-btn")) {
    modal.classList.remove("open");
    stopProjectVideo();
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.getElementById("cert-modal").classList.remove("open");
    document.getElementById("cert-modal-pdf").src = "";
    document.getElementById("project-modal").classList.remove("open");
    stopProjectVideo();
  }
  if (document.getElementById("project-modal").classList.contains("open")) {
    if (e.key === "ArrowRight") nextGalleryImage();
    if (e.key === "ArrowLeft") prevGalleryImage();
  }
});