const content = {
    nav: {
      projects: "Projects",
      skills: "Skills",
      academics: "Academic Results",
      cv: "CV",
      documents: "Documents",
      contact: "Contact",
    },
    documents: {
      cvEn: "CV PDF English",
      cvFr: "CV PDF Francais",
    },
    home: {
      hero: {
        eyebrow: "Final-year robotics engineering student",
        title: "Evan Ayoub",
        text:
          "Robotics MSc student at EPFL specializing in computer vision, embedded systems and autonomous systems, with hands-on experience in vision-based mobile robots, aerial robotics and power electronics.",
        primary: "View projects",
        secondary: "Open CV",
      },
      about: {
        label: "About",
        title: "Hi, I am Evan.",
        text:
          "I am a final-year university engineering student in robotics with a minor in Data Science. I like the full stack of robotics: electronics, code, vision, CAD, mechanics, and the small engineering choices that make a system actually work.",
      },
      projects: {
        label: "Selected Work",
        title: "Projects",
      },
      skills: {
        label: "Technical Profile",
        title: "Skills",
      },
      academics: {
        label: "Academic Results",
        title: "Education and results",
        transcript: "Academic record",
      },
      cv: {
        label: "CV",
        title: "Experience and skills",
        text:
          "Robotics projects, tutoring and teaching assistant experience, embedded electronics, data analysis, and technical tools.",
        link: "Open CV page",
      },
      contact: {
        label: "Contact",
        title: "Let us build something useful.",
      },
    },
    cv: {
      label: "Curriculum Vitae",
      summary:
        "Final-year robotics engineering student at EPFL with a Data Science minor and a Microengineering Bachelor's degree. Interested in electronics, coding, computer vision, CAD, mechanics, autonomous robotics, and applied AI.",
      transcript: "Academic record",
      contact: { title: "Contact" },
      skills: {
        title: "Skills",
        technical:
          "Mobile robotics, computer vision, image processing, embedded systems, PCB design.",
        programming:
          "Python, C/C++, OpenCV, NumPy, Pandas, Git, PyTorch, TensorFlow.",
        tools:
          "MATLAB, Webots, Catia, KiCad, LTspice, Codex, Raspberry Pi, Arduino.",
      },
      languages: {
        title: "Languages",
        items: "French and Lebanese: native. English: C2. Spanish: B2. German: beginner.",
      },
      education: { title: "Education" },
      experience: { title: "Experience" },
      projects: { title: "Projects" },
      activities: { title: "Activities" },
    },
    projects: [
      {
        title: "1st Place - Leukerbad Robotics Hackathon 2026",
        category: "Hackathon",
        date: "November 2026",
        description:
          "Co-developed Sisyphus, a low-cost mobile robot designed around interchangeable modules for different urban services. Combining manipulation, vision and autonomous navigation, its first application, Leukerbad Postman, identifies recipient names on envelopes and delivers them to matching mailboxes. Winner of both the Autonomous Urban Services track and the Grand Final.",
        credits: "Organized by Edelweiss Innovation & Intelligence Institute (EIII) and EuroTech Federation.",
        gallery: [
          { src: "assets/projects/sisyphus/awards.jpg", alt: "The six-person Sisyphus team with the robot at the Leukerbad awards ceremony" },
          { type: "video", src: "assets/projects/sisyphus/demo.mp4", poster: "assets/projects/sisyphus/demo-poster.jpg", alt: "Accelerated demonstration of Sisyphus picking up and delivering letters" },
          { src: "assets/projects/sisyphus/robot.jpg", alt: "Sisyphus mobile robot in front of the mountains in Leukerbad" },
          { src: "assets/projects/sisyphus/team.jpg", alt: "The Sisyphus team and their robot in the Swiss Alps" },
        ],
        tags: ["Modular Hardware", "Robotic Manipulation", "Computer Vision", "Autonomous Navigation", "System Integration", "Team Work"],
      },
      {
        title: "Deep Reinforcement Learning for Quadruped Locomotion | EPFL",
        category: "Legged Robots course project",
        date: "2026",
        description:
          "Trained PPO policies in MuJoCo to make a simulated Unitree Go2 track velocity commands on flat ground and climb stairs. The stair policy used terrain height scans and a curriculum to complete all nine difficulty levels.",
        gallery: [
          { src: "assets/projects/legged/stairs.gif", alt: "Simulated Unitree Go2 climbing stairs using a terrain-aware locomotion policy" },
          { src: "assets/projects/legged/flat-terrain.gif", alt: "Simulated Unitree Go2 walking on flat ground using the baseline velocity-tracking policy" },
        ],
        tags: ["Quadruped Locomotion", "Deep Reinforcement Learning", "PPO", "MuJoCo", "Reward Design", "Curriculum Learning", "Domain Randomization"],
      },
      {
        title: "Vision-Guided Robotic Manipulation for the European Rover Challenge | EPFL Xplore",
        category: "MAKE project",
        date: "September 2026 – Present",
        description:
          "Developing an autonomous routine for a rover-mounted arm to detect a metal bar and an electromagnet, pick up the bar, and place it reliably on the magnet while avoiding collisions with the control panel.",
        gallery: [
          { src: "assets/projects/xplore-hds/polaris.jpg", alt: "Black-and-white photo of EPFL Xplore’s Polaris rover on rocky terrain" },
          { type: "comparison", view: "front", label: "Front view" },
          { type: "comparison", view: "angled", label: "Angled view" },
          { type: "comparison", view: "wide", label: "Wide view" },
        ],
        tags: ["Robotic Manipulation", "RGB-D Vision", "Segmentation", "Pick and Place", "Motion Planning", "Collision Avoidance"],
      },
      {
        title: "Material classification and segmentation in images | DISAL, EPFL",
        category: "Semester project",
        date: "September 2026 – Present",
        description:
          "Developing a model to recognize and segment materials from a drone’s camera feed in real time. Quantization is being considered for onboard deployment.",
        gallery: [
          { src: "assets/projects/material-recognition/midterm-predictions.png", alt: "Commercial kitchen RGB photo beside its predicted material segmentation map" },
          { src: "assets/projects/material-recognition/report-pipeline.png", alt: "Report diagram showing how a ConvNeXt encoder and FPN decoder turn an RGB image into a material map" },
        ],
        tags: ["PyTorch", "ConvNeXt", "FPN", "Semantic Segmentation", "Sparse Supervision", "Structured Pruning"],
      },
      {
        title: "1st Place — Camera-Only Autonomous Robot at Robopoly Competition | EPFL",
        category: "Robotics competition",
        date: "October 2025 – June 2026",
        description:
          "Winner of the EPFL Robopoly robotics competition with an autonomous robot relying only on camera vision. The robot handled line tracking, corridor tracking, and target shooting autonomously.",
        image: "assets/projects/valobot/img2.jpg",
        gallery: [
          "assets/projects/valobot/img2.jpg",
          "assets/projects/valobot/img3.jpg",
          "assets/projects/valobot/img4.jpg",
        ],
        tags: ["Computer Vision", "Electronics", "Motor Control", "CAD", "Mechanics", "Python", "Team Work"],
      },
      {
        title: "MPPT & Power Electronics PCB for a Solar Aircraft | Sola Project, EPFL",
        category: "MAKE project",
        date: "March 2024 – Present",
        description:
          "Power electronics work for a solar aircraft: design and assembly of the power circuit PCB, with a focus on the maximum power point tracker.",
        image: "assets/projects/sola/IMG1.JPEG",
        gallery: ["assets/projects/sola/IMG1.JPEG", "assets/projects/sola/IMG2.JPEG"],
        tags: ["PCB Design", "MPPT", "Embedded Electronics", "Team Work"],
      },
      {
        title: "Autonomous Thymio Navigation with Vision & Sensor Fusion | EPFL",
        category: "Mobile Robotics course project",
        grade: "6/6",
        description:
          "Mobile robotics class project graded 6/6, where a Thymio robot navigates from start to goal using A* path planning, ArUco-based computer vision localization, EKF sensor fusion, ToF obstacle avoidance, kidnapping recovery, and automatic replanning.",
        image: "assets/thymio/video1-poster.jpg",
        gallery: [
          {
            type: "video",
            src: "assets/thymio/video1.MP4",
            poster: "assets/thymio/video1-poster.jpg",
          },
          {
            type: "video",
            src: "assets/thymio/video2.MP4",
            poster: "assets/thymio/video2-poster.jpg",
          },
        ],
        tags: ["Mobile Robotics", "A*", "Computer Vision", "EKF", "ArUco", "Obstacle Avoidance", "Python", "Team Work"],
      },
      {
        title: "2nd Place — Deep Learning for the UNO Vision Challenge: Card Recognition & Player Attribution | EPFL",
        category: "Image Analysis and Pattern Recognition course project",
        grade: "5.75/6",
        description:
          "Detected UNO cards on a table, classified each card and attributed the detected cards to the correct player.",
        websiteUrl: "assets/projects/image-analysis/UNO Vision Challenge.pdf",
        websiteLabel: "Open presentation",
        image: "assets/projects/image-analysis/img1.png",
        gallery: [
          "assets/projects/image-analysis/img1.png",
          "assets/projects/image-analysis/img2.png",
          "assets/projects/image-analysis/img3.png",
          "assets/projects/image-analysis/img4.png",
        ],
        tags: ["Image Analysis", "Pattern Recognition", "Computer Vision", "Feature Extraction", "Classification", "CNN", "Deep Learning", "Segmentation", "Data Augmentation", "Team Work"],
      },
      {
        title: "Statistical Data Analysis of Political Trading — Copycat Portfolios | EPFL",
        category: "Applied Data Analysis course project",
        date: "September 2025 – December 2025",
        grade: "6/6",
        description:
          "EPFL statistical analysis project on financial data, investment strategy selection, and political trading performance, delivered with a demonstration website.",
        websiteUrl: "https://ada-2025-project-adaptateurusbversu.vercel.app/",
        websiteLabel: "Open project website",
        image: "assets/projects/copycat/img1.png",
        gallery: [
          "assets/projects/copycat/img1.png",
          "assets/projects/copycat/img2.png",
          "assets/projects/copycat/img3.png",
        ],
        tags: ["Data Analysis", "Python", "Web Demo", "Finance", "Statistics & Probability", "Team Work"],
      },
      {
        title: "High-Speed Autonomous Drone Gate Navigation | EPFL",
        category: "Aerial Robotics course project",
        grade: "5.25/6",
        description:
          "Aerial robotics course project graded 5.25/6, focused on fast autonomous gate navigation. I first developed a Webots simulation controller to detect gates and fly through them as quickly as possible, then worked in a team to transfer the approach to a real drone flying through physical gates.",
        image: "assets/projects/aerial/video1.mp4",
        gallery: [
          {
            type: "video",
            src: "assets/projects/aerial/video1.mp4",
          },
          {
            type: "video",
            src: "assets/projects/aerial/video2.mp4",
          },
        ],
        tags: ["Aerial Robotics", "Drone Control", "Computer Vision", "Webots", "Autonomous Navigation", "Team Work"],
      },
    ],
    skillsList: [
      {
        title: "Robotics and control",
        items: ["Mobile robotics", "Aerial robotics", "Quadruped locomotion", "Autonomous navigation", "Path planning", "Motor control"],
      },
      {
        title: "Computer vision and AI",
        items: ["Computer vision", "Image analysis", "Pattern recognition", "CNNs", "Segmentation", "Deep learning", "Reinforcement learning (PPO)"],
      },
      {
        title: "Electronics and design",
        items: ["PCB design", "Embedded electronics", "MPPT", "Sensors", "CAD", "Mechanics"],
      },
      {
        title: "Programming and tools",
        items: ["Python", "C/C++", "OpenCV", "NumPy", "Pandas", "Git", "Webots", "MuJoCo", "KiCad"],
      },
    ],
    academics: [
      {
        date: "2025 - current",
        title: "EPFL - Master of Science in Robotics",
        description: "Minor in Data Science.",
      },
      {
        date: "2022 - 2025",
        title: "EPFL - Bachelor in Microengineering",
        description: "Final result: 5.00/6.",
      },
      {
        date: "2023 - 2024",
        title: "Aalto University - Exchange year",
        description: "Exchange year in Helsinki, Finland.",
      },
      {
        date: "2019 - 2022",
        title: "Lycee Fenelon Notre Dame, La Rochelle",
        description:
          "Baccalaureate with Mathematics, Physics-Chemistry, and Digital & Computer Science specialities. European section, highest honors, average: 17.03/20.",
      },
    ],
    highlights: [
      {
        date: "2025 - 2026",
        title: "Robopoly robotics competition winner",
        description:
          "Built a camera-only autonomous robot for line tracking, corridor navigation, and target shooting.",
      },
      {
        date: "2024 - current",
        title: "Sola Project electronics",
        description:
          "Designed and assembled the power circuit PCB and MPPT for a solar aircraft project.",
      },
      {
        date: "2023 - current",
        title: "Tutoring and TA experience",
        description:
          "Tutoring in mathematics, physics, and electronics; EPFL teaching assistant work in electrical and electronic systems, mechanical physics, and mobile robotics.",
      },
    ],
    education: [
      {
        date: "September 2025 - current",
        title: "Master of Science in Robotics - EPFL",
        description: "Minor in Data Science.",
      },
      {
        date: "August 2023 - July 2024",
        title: "Exchange year - Aalto University",
        description: "Academic exchange in Helsinki, Finland.",
      },
      {
        date: "September 2022 - July 2025",
        title: "Bachelor's Degree in Microengineering - EPFL",
        description: "Graduated with a result of 5.00/6.",
      },
      {
        date: "September 2019 - July 2022",
        title: "Baccalaureate - Lycee Fenelon Notre Dame",
        description:
          "Mathematics, Physics-Chemistry, Digital and Computer Science. European section, highest honors, 17.03/20 average.",
      },
    ],
    experience: [
      {
        date: "September 2023 - current",
        title: "Teaching Assistant and Mathematics/Physics Tutor | EPFL & Apprenons Ensemble",
        description:
          "Tutor students in mathematics, physics and electronics across secondary, gymnasium and university levels. Serve as a teaching assistant for Electrical and Electronic Systems, Mechanical Physics and Mobile Robotics courses.",
      },
      {
        date: "April 2022",
        title: "Robotics Internship in R&D for mobile robotics | Shark Robotics",
        description:
          "Observation internship exploring the R&D work, engineering environment, and organization of a robotics company.",
      },
      {
        date: "September 2020 - July 2022",
        title: "Programming and Mathematics Instructor | Lycée Fénelon Notre-Dame, La Rochelle",
        description:
          "Introduced high school students to programming, especially Python, and to practical applications of mathematics in code.",
      },
    ],
    cvProjects: [
      {
        date: "November 2026",
        title: "Overall & Autonomous Urban Services Track Winner — Leukerbad Robotics Hackathon",
        description: "Co-developed Sisyphus in a six-person team: a low-cost, modular mobile robot that identifies recipient names on envelopes and delivers them to matching mailboxes using manipulation, vision and autonomous navigation.",
      },
      {
        date: "October 2025 - June 2026",
        title: "Robopoly Robotics Competition - EPFL",
        description:
          "Winner of the competition with an autonomous camera-vision robot for line tracking, corridor tracking, and target shooting.",
      },
      {
        date: "March 2024 - current",
        title: "Sola Project - MPPT and Power Circuit",
        description:
          "Responsible for the design and assembly of the power circuit PCB, especially the maximum power point tracker for a solar aircraft as part of the Sola Project association.",
      },
      {
        date: "September 2025 - December 2025",
        title: "Copycat Portfolios - EPFL",
        description:
          "Financial data analysis, investment strategy selection, and demonstration website for the question: do political trades pay off?",
      },
      {
        date: "2022",
        title: "Competitions",
        description:
          "Participant in the General Mathematics Competition and winner of the Lions Club Physics Competition.",
      },
    ],
    activities: [
      {
        date: "September 2021 - current",
        title: "Chief Scout",
        description: "Leadership and youth supervision experience as a scout leader.",
      },
      {
        date: "2017 - current",
        title: "Lyric evening association of Sanxay",
        description: "Member of the association supporting lyrical evening events in Sanxay.",
      },
      {
        date: "Sports and music",
        title: "Personal interests",
        description: "Handball, sailing, trumpet, guitar, and judo with a brown belt.",
      },
    ],
  };

function getNestedValue(source, path) {
  return path.split(".").reduce((value, key) => value?.[key], source);
}

function setStaticText() {
  document.documentElement.lang = "en";

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const value = getNestedValue(content, node.dataset.i18n);
    if (typeof value === "string") {
      node.textContent = value;
    }
  });

  document.querySelectorAll("[data-doc='cv-en']").forEach((node) => {
    node.textContent = content.documents.cvEn;
  });

  document.querySelectorAll("[data-doc='cv-fr']").forEach((node) => {
    node.textContent = content.documents.cvFr;
  });
}

function timelineItem(item) {
  return `
    <article class="timeline-item">
      <time>${item.date}</time>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    </article>
  `;
}

function renderProjects() {
  const grid = document.querySelector("#projectsGrid");
  if (!grid) return;

  grid.innerHTML = content.projects
    .map((project, projectIndex) => {
      const media = projectMedia(project);
      return `
        <article class="project-card">
          ${media.length ? `
          <div class="project-carousel" data-carousel-project="${projectIndex}" aria-label="${project.title} photos">
            <button class="carousel-nav previous" type="button" data-carousel-step="-1" aria-label="Previous ${project.title} photo">‹</button>
            <div class="carousel-stage" data-image-index="0">
              ${mediaMarkup(media[0], project.title, 0)}
            </div>
            <button class="carousel-open" type="button" aria-label="Open ${project.title} media 1">Open larger</button>
            <button class="carousel-nav next" type="button" data-carousel-step="1" aria-label="Next ${project.title} photo">›</button>
            <div class="carousel-count" aria-live="polite">1/${media.length}</div>
          </div>
          ` : `<div class="project-carousel project-placeholder"><span>Photos coming soon</span></div>`}
          <div class="project-body">
            <p class="project-meta">${[project.category, project.date, project.grade && `Grade: ${project.grade}`].filter(Boolean).join(" | ")}</p>
            <h3>${project.title}</h3>
            <p>
              ${project.description}
              ${
                project.websiteUrl
                  ? `<a class="project-inline-link" href="${project.websiteUrl}" target="_blank" rel="noreferrer">${project.websiteLabel}</a>.`
                  : ""
              }
            </p>
            ${project.credits ? `<p class="project-credits">${project.credits}</p>` : ""}
            <div class="tags" aria-label="Technologies used">
              ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  bindProjectCarousels();
}

function projectMedia(project) {
  return (project.gallery || [project.image]).map(normalizeMedia);
}

function normalizeMedia(item) {
  if (typeof item === "string") {
    return {
      type: item.toLowerCase().endsWith(".mp4") ? "video" : "image",
      src: item,
    };
  }

  return item;
}

function mediaMarkup(media, title, index) {
  if (media.type === "comparison") {
    const base = `assets/projects/xplore-hds/metal-bar/${media.view}-view`;
    return `
      <div class="media-comparison" role="group" aria-label="${media.label} of the metal bar">
        <div class="media-comparison-panel">
          <span>Segmentation mask</span>
          <img src="${base}-mask-overlay.png" alt="Cyan mask highlighting the detected metal bar" width="512" height="288" loading="lazy" />
        </div>
        <div class="media-comparison-panel">
          <span>RGB camera</span>
          <img src="${base}-rgb.png" alt="Original camera image of the metal bar and control panel" width="512" height="288" loading="lazy" />
        </div>
        <div class="media-comparison-panel">
          <span>Depth overlay</span>
          <img src="${base}-depth-overlay.png" alt="Color-coded camera depth on the control panel, with a scale in meters" width="512" height="288" loading="lazy" />
        </div>
      </div>`;
  }

  if (media.type === "video") {
    return `<video src="${media.src}" ${media.poster ? `poster="${media.poster}"` : ""} controls muted preload="metadata" playsinline aria-label="${media.alt || `${title} video ${index + 1}`}"></video>`;
  }

  return `<img src="${media.src}" alt="${media.alt || `${title} photo ${index + 1}`}" loading="lazy" />`;
}

function ensureLightbox() {
  let lightbox = document.querySelector("#imageLightbox");
  if (lightbox) return lightbox;

  document.body.insertAdjacentHTML(
    "beforeend",
    `
      <div class="image-lightbox" id="imageLightbox" hidden>
        <button class="lightbox-close" type="button" aria-label="Close image viewer">×</button>
        <button class="lightbox-nav previous" type="button" aria-label="Previous image">‹</button>
        <figure>
          <div class="lightbox-media"></div>
          <figcaption></figcaption>
        </figure>
        <button class="lightbox-nav next" type="button" aria-label="Next image">›</button>
      </div>
    `
  );

  lightbox = document.querySelector("#imageLightbox");
  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  lightbox.querySelector(".previous").addEventListener("click", () => stepLightbox(-1));
  lightbox.querySelector(".next").addEventListener("click", () => stepLightbox(1));
  document.addEventListener("keydown", handleLightboxKeys);
  return lightbox;
}

const lightboxState = {
  projectIndex: 0,
  imageIndex: 0,
};

function bindProjectCarousels() {
  document.querySelectorAll("[data-carousel-project]").forEach((carousel) => {
    const projectIndex = Number(carousel.dataset.carouselProject);
    const project = content.projects[projectIndex];
    const media = projectMedia(project);
    const stage = carousel.querySelector(".carousel-stage");
    const openButton = carousel.querySelector(".carousel-open");
    const count = carousel.querySelector(".carousel-count");

    carousel.querySelectorAll("[data-carousel-step]").forEach((button) => {
      button.hidden = media.length < 2;
      button.addEventListener("click", () => {
        const nextIndex = (Number(stage.dataset.imageIndex) + Number(button.dataset.carouselStep) + media.length) % media.length;
        stage.dataset.imageIndex = String(nextIndex);
        stage.innerHTML = mediaMarkup(media[nextIndex], project.title, nextIndex);
        openButton.setAttribute("aria-label", `Open ${project.title} media ${nextIndex + 1}`);
        count.textContent = `${nextIndex + 1}/${media.length}`;
      });
    });

    count.hidden = media.length < 2;
    openButton.addEventListener("click", () => {
      openLightbox(projectIndex, Number(stage.dataset.imageIndex));
    });
  });
}

function openLightbox(projectIndex, imageIndex) {
  lightboxState.projectIndex = projectIndex;
  lightboxState.imageIndex = imageIndex;
  ensureLightbox().hidden = false;
  document.body.classList.add("lightbox-open");
  updateLightbox();
}

function closeLightbox() {
  const lightbox = document.querySelector("#imageLightbox");
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  document.body.classList.remove("lightbox-open");
}

function stepLightbox(direction) {
  const project = content.projects[lightboxState.projectIndex];
  const media = projectMedia(project);
  lightboxState.imageIndex = (lightboxState.imageIndex + direction + media.length) % media.length;
  updateLightbox();
}

function updateLightbox() {
  const project = content.projects[lightboxState.projectIndex];
  const media = projectMedia(project);
  const lightbox = ensureLightbox();
  lightbox.querySelector(".lightbox-media").innerHTML = mediaMarkup(media[lightboxState.imageIndex], project.title, lightboxState.imageIndex);
  lightbox.querySelector("figcaption").textContent = `${project.title} · ${lightboxState.imageIndex + 1}/${media.length}`;
}

function handleLightboxKeys(event) {
  const lightbox = document.querySelector("#imageLightbox");
  if (!lightbox || lightbox.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") stepLightbox(-1);
  if (event.key === "ArrowRight") stepLightbox(1);
}

function renderSkills() {
  const grid = document.querySelector("#skillsGrid");
  if (!grid) return;

  grid.innerHTML = content.skillsList
    .map(
      (group) => `
        <article class="skill-card">
          <h3>${group.title}</h3>
          <div class="tags">
            ${group.items.map((item) => `<span class="tag">${item}</span>`).join("")}
          </div>
        </article>
      `
    )
    .join("");
}

function renderTimeline(selector, items) {
  const timeline = document.querySelector(selector);
  if (!timeline) return;
  timeline.innerHTML = items.map(timelineItem).join("");
}

function renderPage() {
  setStaticText();
  renderProjects();
  renderSkills();
  renderTimeline("#academicResults", content.academics);
  renderTimeline("#cvHighlights", content.highlights);
  renderTimeline("#educationList", content.education);
  renderTimeline("#experienceList", content.experience);
  renderTimeline("#cvProjectsList", content.cvProjects);
  renderTimeline("#activitiesList", content.activities);
}

renderPage();
