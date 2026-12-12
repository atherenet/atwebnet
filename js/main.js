document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.getElementById("sidebar");
  const openButton = document.getElementById("sidebar-open");
  const closeButton = document.getElementById("sidebar-close");
  const backdrop = document.getElementById("sidebar-backdrop");
  const content = document.getElementById("note-content");
  const tabTitle = document.getElementById("tab-title");
  const breadcrumb = document.getElementById("breadcrumb-current");

  const notes = {
    home: {
      title: "Home",
      file: "Home.md",
      html: `
        <div class="note-meta"><span class="meta-dot"></span> PERSONAL NOTE <span class="meta-divider">·</span> LAST UPDATED DEC 2026</div>
        <h1>Hey, I'm Logan<span class="title-period">.</span></h1>
        <p class="subtitle">A small corner of the internet for things I'm building, learning, and thinking about.</p>
        <div class="callout"><div class="callout-icon">✦</div><div><strong>Currently exploring</strong><p>Computer science, software development, Linux, and the occasional rabbit hole.</p></div></div>
        <h2>A little about this place</h2>
        <p>Think of this website as a public notebook. Part portfolio, part collection of interests, and part home base on the internet.</p>
        <p>I'm interested in how things work beneath the surface. I like taking an idea, pulling it apart, and slowly turning it into something useful. Sometimes that means writing code. Sometimes it means configuring a desktop environment. Sometimes it means spending far too long tracking down one tiny bug.</p>
        <h2>Currently</h2>
        <div class="info-grid">
          <div class="info-card"><span class="info-icon purple">⌘</span><div><small>LEARNING</small><strong>C# · Python · Computer science</strong></div></div>
          <div class="info-card"><span class="info-icon orange">⚒</span><div><small>BUILDING</small><strong>Godot projects · Small tools</strong></div></div>
          <div class="info-card"><span class="info-icon green">⌁</span><div><small>RUNNING</small><strong>Arch Linux · Hyprland</strong></div></div>
          <div class="info-card"><span class="info-icon blue">✧</span><div><small>INTERESTED IN</small><strong>Systems · Software · Design</strong></div></div>
        </div>
        <h2>Explore the vault</h2><p>Pick a note from the file explorer, or start with one of these:</p>
        <div class="link-list">
          <button class="note-link" data-note="spy-game"><span class="link-file">◇</span><span><strong>Spy deduction game</strong><small>A Godot project about strategy and pathfinding.</small></span><span class="link-arrow">↗</span></button>
          <button class="note-link" data-note="linux"><span class="link-file">◇</span><span><strong>Linux environment</strong><small>A keyboard-driven desktop shaped around my workflow.</small></span><span class="link-arrow">↗</span></button>
          <button class="note-link" data-note="learning"><span class="link-file">◇</span><span><strong>Learning log</strong><small>Things I've figured out, and things still in progress.</small></span><span class="link-arrow">↗</span></button>
        </div><div class="end-mark">✳</div>`
    },
    about: {
      title: "About me", file: "About me.md",
      html: `<div class="note-meta"><span class="meta-dot"></span> PROFILE</div><h1>About me<span class="title-period">.</span></h1><p class="subtitle">Student, developer-in-progress, and enthusiastic tinkerer.</p><h2>What I'm interested in</h2><p>I'm exploring computing through school work, personal projects, and experiments. I enjoy software development, understanding operating systems, and making digital tools feel thoughtful and useful.</p><h2>How I like to work</h2><p>I learn best by building something, testing it, finding the parts I don't understand, and working through them. This site is a place to keep a record of that process.</p><div class="callout"><div class="callout-icon">✦</div><div><strong>Current direction</strong><p>Computer science and software development, with a side interest in Linux and interface design.</p></div></div><div class="end-mark">✳</div>`
    },
    "spy-game": {
      title: "Spy deduction game", file: "Spy deduction game.md",
      html: `<div class="note-meta"><span class="meta-dot"></span> PROJECT NOTE <span class="meta-divider">·</span> GODOT</div><h1>Spy deduction game<span class="title-period">.</span></h1><p class="subtitle">A strategy and deduction game built with Godot 4.</p><div class="callout"><div class="callout-icon">⚒</div><div><strong>Project status</strong><p>School project · Core gameplay prototype</p></div></div><h2>Overview</h2><p>A turn-based game inspired by spy fiction. The player navigates a city, gathers information, and tries to complete objectives while avoiding an opposing agent.</p><h2>What it explores</h2><ul><li>Node-based maps and connected locations</li><li>Movement and turn-based game logic</li><li>Enemy pathfinding and decision-making</li><li>Clear feedback and readable game state</li></ul><h2>Built with</h2><div class="info-grid"><div class="info-card"><span class="info-icon purple">◇</span><div><small>ENGINE</small><strong>Godot 4.3</strong></div></div><div class="info-card"><span class="info-icon blue">⌘</span><div><small>LANGUAGE</small><strong>GDScript</strong></div></div></div><div class="end-mark">✳</div>`
    },
    linux: {
      title: "Linux environment", file: "Linux environment.md",
      html: `<div class="note-meta"><span class="meta-dot"></span> SYSTEM NOTE <span class="meta-divider">·</span> LINUX</div><h1>Linux environment<span class="title-period">.</span></h1><p class="subtitle">A desktop setup tuned for speed, simplicity, and keyboard-driven navigation.</p><h2>Desktop</h2><p>My main environment is built around Arch Linux, Hyprland, and Quickshell. I enjoy shaping the desktop to fit the way I work rather than accepting every default.</p><h2>Current toolkit</h2><div class="info-grid"><div class="info-card"><span class="info-icon purple">⌁</span><div><small>DISTRO</small><strong>Arch Linux</strong></div></div><div class="info-card"><span class="info-icon blue">▦</span><div><small>COMPOSITOR</small><strong>Hyprland</strong></div></div><div class="info-card"><span class="info-icon green">◈</span><div><small>SHELL</small><strong>Fish</strong></div></div><div class="info-card"><span class="info-icon orange">⚙</span><div><small>SHELL UI</small><strong>Quickshell</strong></div></div></div><h2>What matters to me</h2><p>Minimal visual noise, quick interactions, predictable behaviour, and understanding the tools I rely on.</p><div class="end-mark">✳</div>`
    },
    csharp: {
      title: "C# experiments", file: "C# experiments.md",
      html: `<div class="note-meta"><span class="meta-dot"></span> PROJECT NOTE <span class="meta-divider">·</span> DEVELOPMENT</div><h1>C# experiments<span class="title-period">.</span></h1><p class="subtitle">Small applications and exercises for learning software development.</p><h2>Focus areas</h2><p>I'm using C# to get more comfortable with programming fundamentals and building desktop interfaces.</p><ul><li>Event-driven programming</li><li>Windows Forms interfaces</li><li>Breaking problems into smaller methods</li><li>Keeping code readable and maintainable</li></ul><h2>Tools</h2><div class="info-grid"><div class="info-card"><span class="info-icon purple">C#</span><div><small>LANGUAGE</small><strong>C#</strong></div></div><div class="info-card"><span class="info-icon blue">▣</span><div><small>FRAMEWORK</small><strong>.NET · WinForms</strong></div></div></div><div class="end-mark">✳</div>`
    },
    learning: {
      title: "Learning log", file: "Learning log.md",
      html: `<div class="note-meta"><span class="meta-dot"></span> FIELD NOTES</div><h1>Learning log<span class="title-period">.</span></h1><p class="subtitle">A running record of things learned through projects, experiments, and debugging.</p><h2>What belongs here</h2><p>Useful explanations, problems I solved, mistakes worth remembering, and concepts I want to revisit.</p><div class="callout"><div class="callout-icon">✦</div><div><strong>Note to self</strong><p>Write down the reason something works, not just the command or code that fixed it.</p></div></div><h2>Topics to document</h2><ul><li>Linux configuration and troubleshooting</li><li>Game logic and pathfinding</li><li>C# and programming fundamentals</li><li>Maths and computer science concepts</li></ul><div class="end-mark">✳</div>`
    },
    ideas: {
      title: "Ideas & thoughts", file: "Ideas & thoughts.md",
      html: `<div class="note-meta"><span class="meta-dot"></span> FIELD NOTES</div><h1>Ideas & thoughts<span class="title-period">.</span></h1><p class="subtitle">An inbox for things that might become projects, experiments, or essays.</p><h2>Some starting points</h2><ul><li>What makes a desktop environment feel coherent?</li><li>Small utilities that solve one problem really well</li><li>What makes game opponents feel intelligent?</li><li>Learning in public without turning everything into a performance</li></ul><p>This note will grow as new ideas appear. Not every idea needs to become a project.</p><div class="end-mark">✳</div>`
    }
  };

  function setSidebar(open) {
    sidebar.classList.toggle("open", open);
    backdrop.classList.toggle("visible", open);
    document.body.classList.toggle("sidebar-open", open);
  }

  function showNote(key) {
    const note = notes[key] || notes.home;
    content.innerHTML = note.html;
    tabTitle.textContent = note.file;
    breadcrumb.textContent = note.title;
    document.querySelectorAll("[data-note]").forEach((button) => {
      button.classList.toggle("active", button.dataset.note === key);
    });
    setSidebar(false);
    document.querySelector(".content-scroll").scrollTo({ top: 0, behavior: "smooth" });
  }

  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-note]");
    if (target) showNote(target.dataset.note);
  });

  openButton?.addEventListener("click", () => setSidebar(true));
  closeButton?.addEventListener("click", () => setSidebar(false));
  backdrop?.addEventListener("click", () => setSidebar(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setSidebar(false);
  });
});
