'use strict';

document.addEventListener('DOMContentLoaded', function () {

  // element toggle function
  const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }


  // =====================
  // SIDEBAR
  // =====================
  const sidebar = document.querySelector("[data-sidebar]");
  const sidebarBtn = document.querySelector("[data-sidebar-btn]");
  sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });


  // =====================
  // SKILLS TAB FILTER + HIGHLIGHT
  // =====================
  const skillsTabs = document.querySelectorAll("[data-skills-tab]");
  const techItems = document.querySelectorAll(".tech-item");

  function activateSkillsTab(category) {
    for (let j = 0; j < skillsTabs.length; j++) {
      skillsTabs[j].classList.remove("active");
      if (skillsTabs[j].dataset.category === category) {
        skillsTabs[j].classList.add("active");
      }
    }
    for (let k = 0; k < techItems.length; k++) {
      if (category === "all") {
        techItems[k].classList.remove("hidden", "dimmed", "highlighted");
      } else if (techItems[k].dataset.techCategory === category) {
        techItems[k].classList.remove("hidden", "dimmed");
        techItems[k].classList.add("highlighted");
      } else {
        techItems[k].classList.remove("hidden", "highlighted");
        techItems[k].classList.add("dimmed");
      }
    }
  }

  for (let i = 0; i < skillsTabs.length; i++) {
    skillsTabs[i].addEventListener("click", function () {
      activateSkillsTab(this.dataset.category);
    });
  }

  for (let i = 0; i < techItems.length; i++) {
    techItems[i].addEventListener("mouseenter", function () {
      const cat = this.dataset.techCategory;
      for (let j = 0; j < skillsTabs.length; j++) {
        skillsTabs[j].classList.toggle("skills-tab-highlight", skillsTabs[j].dataset.category === cat);
        skillsTabs[j].classList.toggle("skills-tab-dim", skillsTabs[j].dataset.category !== cat);
      }
    });
    techItems[i].addEventListener("mouseleave", function () {
      for (let j = 0; j < skillsTabs.length; j++) {
        skillsTabs[j].classList.remove("skills-tab-highlight", "skills-tab-dim");
      }
    });
  }


  // =====================
  // PROJECT SHOWCASE
  // =====================
  const projects = [
    {
      title: "ChatNova",
      category: "Full-Stack",
      desc: "Enterprise-grade real-time messaging platform with polyglot persistence (MongoDB + PostgreSQL + Redis), cursor-based pagination, heartbeat presence, multi-language AI translation, and a fully containerised CI/CD pipeline.",
      tags: ["React 18", "Node.js", "Socket.io", "PostgreSQL", "MongoDB", "Redis", "Docker", "GitHub Actions"],
      img: "./assets/images/chatnova.png",
      live: "https://chatnova-1-pad9.onrender.com/",
      github: "https://github.com/Krish9927/ChatNova"
    },
    {
      title: "GetHired",
      category: "Full-Stack",
      desc: "Complete MERN job portal with ATS resume scoring, candidate trust scoring, company fraud detection, coding assessments, global job board integration, and OTP-based email verification.",
      tags: ["React 18", "Node.js", "MongoDB", "Redux Toolkit", "Tailwind CSS", "Cloudinary", "Nodemailer"],
      img: "./assets/images/gethired.png",
      live: "https://gethired-3f5z.onrender.com",
      github: "https://github.com/Krish9927/GetHired"
    },
    {
      title: "AIChatAssistant",
      category: "AI / Full-Stack",
      desc: "Full-stack AI chat interface with real-time SSE token streaming, conversation history sidebar, tone customization (Professional / Casual / Concise), auto-generated chat titles, and copy & regenerate actions. Built for the Quantiphi × NIT Allahabad Vibe Coding Round.",
      tags: ["React 18", "Node.js", "Express", "OpenAI API", "MongoDB", "SSE", "Tailwind CSS"],
      img: "./assets/images/aiassistant.png",
      live: "https://aichatassistant-reka.onrender.com/",
      github: "https://github.com/Krish9927/AIChatAssistant"
    },
    {
      title: "Stock Prediction Portal",
      category: "AI / Full-Stack",
      desc: "End-to-end stock analysis platform combining LSTM multi-day price forecasting with FinBERT financial news sentiment analysis. Generates STRONG BUY → STRONG SELL signals via a 65/35 hybrid fusion model with 95% confidence intervals.",
      tags: ["React 19", "Django REST Framework", "LSTM", "FinBERT", "TensorFlow", "JWT", "Tailwind CSS"],
      img: "./assets/images/stockforecast.png",
      live: null,
      github: "https://github.com/Krish9927/stock-prediction-portal"
    },
    {
      title: "Authentication",
      category: "Full-Stack",
      desc: "A full-stack authentication system built with Django REST Framework on the backend and React on the frontend, covering registration, JWT login, token refresh, and protected routes.",
      tags: ["React.js", "Django REST Framework", "JWT", "Python"],
      img: "./assets/images/Authentication.png",
      live: null,
      github: "https://github.com/Krish9927/Authentication"
    },
    {
      title: "HealthHub",
      category: "Web Development",
      desc: "A health-focused web platform connecting users with wellness resources, tracking features, and an intuitive dashboard for managing personal health data.",
      tags: ["React.js", "Node.js", "Tailwind CSS"],
      img: "./assets/images/healthub.png",
      live: "https://healthhub-1-qrjl.onrender.com/",
      github: "https://github.com/Krish9927/HealthHub"
    },
    {
      title: "CSS Project — Admin Dashboard",
      category: "Frontend",
      desc: "A fully responsive Admin Dashboard built with pure HTML & CSS. Features a sidebar navigation, stat cards (Total Users, Revenue, Orders, Support Tickets), chart placeholders, recent activity table, and a task checklist — all styled without any CSS framework.",
      tags: ["HTML5", "CSS3", "Font Awesome"],
      img: "./assets/images/cssproject.png",
      live: null,
      github: "https://github.com/Krish9927/CSSproject/tree/main"
    }
  ];

  const pfImg = document.getElementById("pf-img");
  const pfTitle = document.getElementById("pf-title");
  const pfCategory = document.getElementById("pf-category");
  const pfDesc = document.getElementById("pf-desc");
  const pfTags = document.getElementById("pf-tags");
  const pfLive = document.getElementById("pf-live");
  const pfGithub = document.getElementById("pf-github");
  const thumbs = document.querySelectorAll(".pthumb");
  const projPrev = document.getElementById("proj-prev");
  const projNext = document.getElementById("proj-next");

  let currentProjIdx = 0;

  function updateNavBtns() {
    if (projPrev) projPrev.disabled = currentProjIdx === 0;
    if (projNext) projNext.disabled = currentProjIdx === projects.length - 1;
  }

  function activateProject(idx) {
    currentProjIdx = idx;
    const p = projects[idx];

    pfImg.classList.add("pf-fade");

    setTimeout(function () {
      pfImg.src = p.img;
      pfImg.alt = p.title;
      pfTitle.textContent = p.title;
      pfCategory.textContent = p.category;
      pfDesc.textContent = p.desc;
      pfGithub.href = p.github;

      if (p.live) {
        pfLive.href = p.live;
        pfLive.style.display = "";
      } else {
        pfLive.style.display = "none";
      }

      pfTags.innerHTML = "";
      for (let t = 0; t < p.tags.length; t++) {
        const li = document.createElement("li");
        li.textContent = p.tags[t];
        pfTags.appendChild(li);
      }

      pfImg.onload = function () { pfImg.classList.remove("pf-fade"); };
      if (pfImg.complete) { pfImg.classList.remove("pf-fade"); }
    }, 220);

    for (let i = 0; i < thumbs.length; i++) {
      thumbs[i].classList.toggle("active", i === idx);
    }

    if (thumbs[idx]) {
      thumbs[idx].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }

    updateNavBtns();
  }

  for (let i = 0; i < thumbs.length; i++) {
    thumbs[i].addEventListener("click", (function (idx) {
      return function () { activateProject(idx); };
    })(i));
  }

  if (projPrev) {
    projPrev.addEventListener("click", function () {
      if (currentProjIdx > 0) activateProject(currentProjIdx - 1);
    });
  }
  if (projNext) {
    projNext.addEventListener("click", function () {
      if (currentProjIdx < projects.length - 1) activateProject(currentProjIdx + 1);
    });
  }

  updateNavBtns();


  // =====================
  // PORTFOLIO FILTER (custom select + filter buttons)
  // =====================
  const select = document.querySelector("[data-select]");
  const selectItems = document.querySelectorAll("[data-select-item]");
  const selectValue = document.querySelector("[data-selecct-value]");
  const filterBtn = document.querySelectorAll("[data-filter-btn]");
  const filterItems = document.querySelectorAll("[data-filter-item]");

  if (select) select.addEventListener("click", function () { elementToggleFunc(this); });

  for (let i = 0; i < selectItems.length; i++) {
    selectItems[i].addEventListener("click", function () {
      let selectedValue = this.innerText.toLowerCase();
      selectValue.innerText = this.innerText;
      elementToggleFunc(select);
      filterFunc(selectedValue);
    });
  }

  const filterFunc = function (selectedValue) {
    for (let i = 0; i < filterItems.length; i++) {
      if (selectedValue === "all") {
        filterItems[i].classList.add("active");
      } else if (selectedValue === filterItems[i].dataset.category) {
        filterItems[i].classList.add("active");
      } else {
        filterItems[i].classList.remove("active");
      }
    }
  };

  let lastClickedBtn = filterBtn[0];
  for (let i = 0; i < filterBtn.length; i++) {
    filterBtn[i].addEventListener("click", function () {
      let selectedValue = this.innerText.toLowerCase();
      if (selectValue) selectValue.innerText = this.innerText;
      filterFunc(selectedValue);
      lastClickedBtn.classList.remove("active");
      this.classList.add("active");
      lastClickedBtn = this;
    });
  }


  // =====================
  // CONTACT FORM
  // =====================
  const form = document.querySelector("[data-form]");
  const formInputs = document.querySelectorAll("[data-form-input]");
  const formBtn = document.querySelector("[data-form-btn]");
  const feedback = document.getElementById("form-feedback");
  const btnIcon = formBtn ? formBtn.querySelector(".btn-icon") : null;
  const btnSpinner = formBtn ? formBtn.querySelector(".btn-spinner") : null;
  const btnLabel = formBtn ? formBtn.querySelector(".btn-label") : null;

  // enable/disable button on input
  for (let i = 0; i < formInputs.length; i++) {
    formInputs[i].addEventListener("input", function () {
      if (form.checkValidity()) {
        formBtn.removeAttribute("disabled");
      } else {
        formBtn.setAttribute("disabled", "");
      }
    });
  }

  // submit via EmailJS
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // loading state
      formBtn.setAttribute("disabled", "");
      if (btnIcon) btnIcon.style.display = "none";
      if (btnSpinner) btnSpinner.style.display = "";
      if (btnLabel) btnLabel.textContent = "Sending…";
      if (feedback) { feedback.className = "form-feedback"; feedback.textContent = ""; }

      emailjs.sendForm("service_ck0zffl", "template_kj65nez", form)
        .then(function () {
          showFeedback("success", "✓ Message sent! I'll get back to you soon.");
          form.reset();
          formBtn.setAttribute("disabled", "");
        })
        .catch(function (err) {
          console.error("EmailJS error status:", err.status);
          console.error("EmailJS error text:", err.text);
          showFeedback("error", "Failed to send. Please email me directly at Iamkrish9927@gmail.com");
        })
        .finally(function () {
          if (btnIcon) btnIcon.style.display = "";
          if (btnSpinner) btnSpinner.style.display = "none";
          if (btnLabel) btnLabel.textContent = "Send Message";
        });
    });
  }

  function showFeedback(type, msg) {
    if (!feedback) return;
    feedback.textContent = msg;
    feedback.className = "form-feedback form-feedback--" + type;
    // auto-hide success after 6 s
    if (type === "success") {
      setTimeout(function () {
        feedback.textContent = "";
        feedback.className = "form-feedback";
      }, 6000);
    }
  }


  // =====================
  // PAGE NAVIGATION
  // =====================
  const navigationLinks = document.querySelectorAll("[data-nav-link]");
  const pages = document.querySelectorAll("[data-page]");

  function animateSkillBars() {
    document.querySelectorAll(".skill-progress-fill").forEach(function (bar) {
      var target = bar.getAttribute("data-width") || bar.style.width;
      if (!bar.getAttribute("data-width")) bar.setAttribute("data-width", bar.style.width);
      bar.style.width = "0";
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { bar.style.width = target; });
      });
    });
  }

  for (let i = 0; i < navigationLinks.length; i++) {
    navigationLinks[i].addEventListener("click", function () {
      const target = this.textContent.trim().toLowerCase();

      for (let j = 0; j < pages.length; j++) {
        if (target === pages[j].dataset.page) {
          pages[j].classList.add("active");
          navigationLinks[j].classList.add("active");
          window.scrollTo(0, 0);
          if (target === "resume") setTimeout(animateSkillBars, 50);
        } else {
          pages[j].classList.remove("active");
          navigationLinks[j].classList.remove("active");
        }
      }
    });
  }

  // Re-run Lucide after DOM is wired
  if (window.lucide) lucide.createIcons();

}); // end DOMContentLoaded
