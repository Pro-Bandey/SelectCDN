"use strict";
(() => {
  // src/plugin.json
  var plugin_default = {
    $schema: "https://acode.app/schema/plugin/v0.1.0.json",
    id: "acode.plugin.selectcdn",
    name: "SelectCDN",
    version: "1.3.0",
    description: "A minimal, clean utility to manage and directly insert popular CDN dependencies into your project.",
    main: "main.js",
    icon: "icon.png",
    readme: "readme.md",
    files: [],
    minVersionCode: 290,
    price: 0,
    license: "Apache-2.0",
    repository: "https://github.com/Pro-Bandey/SelectCDN",
    keywords: ["selectcdn", "select", "library", "cdn", "cdnjs"],
    author: {
      name: "Pro Bandey",
      github: "Pro-Bandey",
      url: "https://Pro-Bandey.github.io"
    }
  };

  // src/main.js
  var SelectCDNPlugin = class {
    constructor() {
      this.cdnData = [
        { name: "Bulma", logoUrl: "https://cdn.simpleicons.org/bulma/00D1B2", category: "CSS", size: "207KB", versions: ["1.0.4", "0.9.4"], npm: "npm install bulma", docs: "https://bulma.io/documentation/", url: "https://cdn.jsdelivr.net/npm/bulma@{version}/css/bulma.min.css", script: '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bulma@{version}/css/bulma.min.css">', desc: "Modern CSS framework.", peers: [] },
        { name: "Foundation", logoUrl: "https://cdn.simpleicons.org/foundation/2199E8", category: "CSS", size: "288KB", versions: ["6.8.1", "6.7.5"], npm: "npm install foundation-sites", docs: "https://get.foundation/", url: "https://cdn.jsdelivr.net/npm/foundation-sites@{version}/dist/css/foundation.min.css", script: '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/foundation-sites@{version}/dist/css/foundation.min.css">', desc: "Responsive front-end framework.", peers: ["jQuery"] },
        { name: "Animate.css", logoUrl: "https://cdn.simpleicons.org/animate/FF6B6B", category: "Animation", size: "75KB", versions: ["4.1.1"], npm: "npm install animate.css", docs: "https://animate.style/", url: "https://cdnjs.cloudflare.com/ajax/libs/animate.css/{version}/animate.min.css", script: '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/{version}/animate.min.css">', desc: "Ready-to-use CSS animations.", peers: [] },
        { name: "AOS", logoUrl: "https://cdn.simpleicons.org/aurelia/ED2B88", category: "Animation", size: "21KB", versions: ["2.3.4"], npm: "npm install aos", docs: "https://michalsnik.github.io/aos/", url: "https://cdnjs.cloudflare.com/ajax/libs/aos/{version}/aos.js", script: '<script src="https://cdnjs.cloudflare.com/ajax/libs/aos/{version}/aos.js"><\/script>', desc: "Animate on scroll library.", peers: [] },
        { name: "Swiper", logoUrl: "https://cdn.simpleicons.org/swiper/6332F6", category: "Slider", size: "143KB", versions: ["11.2.10", "10.3.1"], npm: "npm install swiper", docs: "https://swiperjs.com/", url: "https://cdn.jsdelivr.net/npm/swiper@{version}/swiper-bundle.min.js", script: '<script src="https://cdn.jsdelivr.net/npm/swiper@{version}/swiper-bundle.min.js"><\/script>', desc: "Modern touch slider.", peers: [] },
        { name: "Slick Carousel", logoUrl: "https://cdn.simpleicons.org/slickpic/FF8800", category: "Slider", size: "43KB", versions: ["1.8.1"], npm: "npm install slick-carousel", docs: "https://kenwheeler.github.io/slick/", url: "https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/{version}/slick.min.js", script: '<script src="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/{version}/slick.min.js"><\/script>', desc: "Responsive carousel plugin.", peers: ["jQuery"] },
        { name: "Lodash", logoUrl: "https://cdn.simpleicons.org/lodash/3492FF", category: "JS", size: "72KB", versions: ["4.17.21"], npm: "npm install lodash", docs: "https://lodash.com/", url: "https://cdnjs.cloudflare.com/ajax/libs/lodash.js/{version}/lodash.min.js", script: '<script src="https://cdnjs.cloudflare.com/ajax/libs/lodash.js/{version}/lodash.min.js"><\/script>', desc: "JavaScript utility library.", peers: [] },
        { name: "Moment.js", logoUrl: "https://cdn.simpleicons.org/moment/000000", category: "JS", size: "58KB", versions: ["2.30.1", "2.29.4"], npm: "npm install moment", docs: "https://momentjs.com/", url: "https://cdnjs.cloudflare.com/ajax/libs/moment.js/{version}/moment.min.js", script: '<script src="https://cdnjs.cloudflare.com/ajax/libs/moment.js/{version}/moment.min.js"><\/script>', desc: "Date and time library.", peers: [] },
        { name: "Day.js", logoUrl: "https://cdn.simpleicons.org/dayjs/FF5F5F", category: "JS", size: "7KB", versions: ["1.11.13"], npm: "npm install dayjs", docs: "https://day.js.org/", url: "https://cdn.jsdelivr.net/npm/dayjs@{version}/dayjs.min.js", script: '<script src="https://cdn.jsdelivr.net/npm/dayjs@{version}/dayjs.min.js"><\/script>', desc: "Lightweight date library.", peers: [] },
        { name: "D3.js", logoUrl: "https://cdn.simpleicons.org/d3dotjs/F9A03C", category: "Visualization", size: "279KB", versions: ["7.9.0"], npm: "npm install d3", docs: "https://d3js.org/", url: "https://cdn.jsdelivr.net/npm/d3@{version}/dist/d3.min.js", script: '<script src="https://cdn.jsdelivr.net/npm/d3@{version}/dist/d3.min.js"><\/script>', desc: "Data-driven visualization library.", peers: [] },
        { name: "ECharts", logoUrl: "https://cdn.simpleicons.org/apacheecharts/AA344D", category: "Visualization", size: "1MB", versions: ["5.6.0"], npm: "npm install echarts", docs: "https://echarts.apache.org/", url: "https://cdn.jsdelivr.net/npm/echarts@{version}/dist/echarts.min.js", script: '<script src="https://cdn.jsdelivr.net/npm/echarts@{version}/dist/echarts.min.js"><\/script>', desc: "Interactive charting library.", peers: [] },
        { name: "Anime.js", logoUrl: "https://cdn.simpleicons.org/anilist/02A9FF", category: "Animation", size: "17KB", versions: ["3.2.2"], npm: "npm install animejs", docs: "https://animejs.com/", url: "https://cdnjs.cloudflare.com/ajax/libs/animejs/{version}/anime.min.js", script: '<script src="https://cdnjs.cloudflare.com/ajax/libs/animejs/{version}/anime.min.js"><\/script>', desc: "Lightweight animation engine.", peers: [] },
        { name: "Particles.js", logoUrl: "https://cdn.simpleicons.org/openverse/00ADEF", category: "Animation", size: "29KB", versions: ["2.0.0"], npm: "npm install particles.js", docs: "https://vincentgarreau.com/particles.js/", url: "https://cdnjs.cloudflare.com/ajax/libs/particles.js/{version}/particles.min.js", script: '<script src="https://cdnjs.cloudflare.com/ajax/libs/particles.js/{version}/particles.min.js"><\/script>', desc: "Particle background effects.", peers: [] },
        { name: "Typed.js", logoUrl: "https://cdn.simpleicons.org/typescript/3178C6", category: "Animation", size: "13KB", versions: ["2.1.0"], npm: "npm install typed.js", docs: "https://mattboldt.github.io/typed.js/", url: "https://cdn.jsdelivr.net/npm/typed.js@{version}/dist/typed.umd.js", script: '<script src="https://cdn.jsdelivr.net/npm/typed.js@{version}/dist/typed.umd.js"><\/script>', desc: "Typing animation library.", peers: [] },
        { name: "Highlight.js", logoUrl: "https://cdn.simpleicons.org/highlightdotjs/FF6C37", category: "Syntax Highlighting", size: "122KB", versions: ["11.11.1"], npm: "npm install highlight.js", docs: "https://highlightjs.org/", url: "https://cdnjs.cloudflare.com/ajax/libs/highlight.js/{version}/highlight.min.js", script: '<script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/{version}/highlight.min.js"><\/script>', desc: "Code syntax highlighting.", peers: [] },
        { name: "Prism.js", logoUrl: "https://cdn.simpleicons.org/prisma/2D3748", category: "Syntax Highlighting", size: "56KB", versions: ["1.30.0"], npm: "npm install prismjs", docs: "https://prismjs.com/", url: "https://cdnjs.cloudflare.com/ajax/libs/prism/{version}/prism.min.js", script: '<script src="https://cdnjs.cloudflare.com/ajax/libs/prism/{version}/prism.min.js"><\/script>', desc: "Lightweight syntax highlighter.", peers: [] },
        { name: "SweetAlert2", logoUrl: "https://cdn.simpleicons.org/sweetalert/FF4B4B", category: "UI", size: "76KB", versions: ["11.22.4"], npm: "npm install sweetalert2", docs: "https://sweetalert2.github.io/", url: "https://cdn.jsdelivr.net/npm/sweetalert2@{version}/dist/sweetalert2.all.min.js", script: '<script src="https://cdn.jsdelivr.net/npm/sweetalert2@{version}/dist/sweetalert2.all.min.js"><\/script>', desc: "Beautiful alert dialogs.", peers: [] },
        { name: "Notyf", logoUrl: "https://cdn.simpleicons.org/notion/000000", category: "UI", size: "9KB", versions: ["3.10.0"], npm: "npm install notyf", docs: "https://github.com/caroso1222/notyf", url: "https://cdn.jsdelivr.net/npm/notyf@{version}/notyf.min.js", script: '<script src="https://cdn.jsdelivr.net/npm/notyf@{version}/notyf.min.js"><\/script>', desc: "Toast notification library.", peers: [] },
        { name: "SortableJS", logoUrl: "https://cdn.simpleicons.org/javascript/F7DF1E", category: "JS", size: "45KB", versions: ["1.15.6"], npm: "npm install sortablejs", docs: "https://sortablejs.github.io/Sortable/", url: "https://cdn.jsdelivr.net/npm/sortablejs@{version}/Sortable.min.js", script: '<script src="https://cdn.jsdelivr.net/npm/sortablejs@{version}/Sortable.min.js"><\/script>', desc: "Drag and drop sorting.", peers: [] },
        { name: "PapaParse", logoUrl: "https://cdn.simpleicons.org/files/4A90E2", category: "JS", size: "51KB", versions: ["5.5.3"], npm: "npm install papaparse", docs: "https://www.papaparse.com/", url: "https://cdnjs.cloudflare.com/ajax/libs/PapaParse/{version}/papaparse.min.js", script: '<script src="https://cdnjs.cloudflare.com/ajax/libs/PapaParse/{version}/papaparse.min.js"><\/script>', desc: "CSV parser for JavaScript.", peers: [] },
        { name: "Luxon", logoUrl: "https://cdn.simpleicons.org/luxon/FF6600", category: "JS", size: "78KB", versions: ["3.7.2"], npm: "npm install luxon", docs: "https://moment.github.io/luxon/", url: "https://cdn.jsdelivr.net/npm/luxon@{version}/build/global/luxon.min.js", script: '<script src="https://cdn.jsdelivr.net/npm/luxon@{version}/build/global/luxon.min.js"><\/script>', desc: "Modern date and time library.", peers: [] }
      ];
      this.icons = {
        close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>`,
        star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01L12 2z"/></svg>`,
        starF: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01L12 2z"/></svg>`,
        plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>`,
        check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>`,
        copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>`,
        link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 00 7.07 7.07l1.71-1.71"/></svg>`,
        box: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
        download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>`,
        scdbLoader: '<svg class="scdn-loader" viewBox="0 0 24 24"><rect x="11" y="1" width="2" height="5" opacity=".14"/><rect x="11" y="1" width="2" height="5" transform="rotate(30 12 12)" opacity=".29"/><rect x="11" y="1" width="2" height="5" transform="rotate(60 12 12)" opacity=".43"/><rect x="11" y="1" width="2" height="5" transform="rotate(90 12 12)" opacity=".57"/><rect x="11" y="1" width="2" height="5" transform="rotate(120 12 12)" opacity=".71"/><rect x="11" y="1" width="2" height="5" transform="rotate(150 12 12)" opacity=".86"/><rect x="11" y="1" width="2" height="5" transform="rotate(180 12 12)"/></svg>'
      };
      this.selected = [];
      this.favorites = JSON.parse(localStorage.getItem("cdn_favs") || "[]");
      this.currentCat = "All";
      this.cdnVersions = {};
      this.onlineResults = [];
      this.baseUrl = "";
      this.$page = null;
    }
    async init($page, baseUrl) {
      this.$page = $page;
      this.baseUrl = baseUrl;
      const commandConfig = {
        name: "SCDN",
        description: "Open SelectCDN Palette",
        bindKey: { win: "Ctrl-Shift-C", mac: "Command-Shift-C" },
        exec: () => this.show()
      };
      let commands;
      try {
        commands = acode.require("commands");
      } catch (e) {
      }
      if (commands && typeof commands.addCommand === "function") {
        commands.addCommand(commandConfig);
        commands.addCommand({ ...commandConfig, name: "cdn-library" });
      } else if (editorManager.editor && editorManager.editor.commands) {
        editorManager.editor.commands.addCommand(commandConfig);
        editorManager.editor.commands.addCommand({ ...commandConfig, name: "cdn-library" });
      }
    }
    show() {
      this.currentCat = this.detectFileContext();
      this.render();
      this.$page.show();
    }
    detectFileContext() {
      const file = editorManager.activeFile;
      if (!file || !file.filename) return "All";
      const ext = file.filename.split(".").pop().toLowerCase();
      if (["css", "scss", "sass", "less"].includes(ext)) return "CSS";
      if (["js", "jsx", "ts", "tsx", "mjs"].includes(ext)) return "JS";
      return "All";
    }
    getCustomLibraries() {
      return JSON.parse(localStorage.getItem("cdn_custom") || "[]");
    }
    addToRecents(cdn) {
      let recents = JSON.parse(localStorage.getItem("cdn_recents") || "[]");
      recents = recents.filter((item) => item.name !== cdn.name);
      const recentItem = {
        name: cdn.name,
        category: "Recents",
        versions: cdn.versions,
        url: cdn.url,
        script: cdn.script,
        docs: cdn.docs || "#",
        logoUrl: cdn.logoUrl || "",
        size: cdn.size || "N/A",
        npm: cdn.npm || "N/A",
        desc: cdn.desc || "",
        peers: cdn.peers || []
      };
      recents.unshift(recentItem);
      if (recents.length > 10) recents.pop();
      localStorage.setItem("cdn_recents", JSON.stringify(recents));
    }
    findCDNByName(name) {
      let found = this.cdnData.find((c) => c.name === name);
      if (found) return found;
      found = this.getCustomLibraries().find((c) => c.name === name);
      if (found) return found;
      const recents = JSON.parse(localStorage.getItem("cdn_recents") || "[]");
      found = recents.find((c) => c.name === name);
      if (found) return found;
      found = this.onlineResults.find((c) => c.name === name);
      if (found) return found;
      return null;
    }
    isCssFile(url) {
      try {
        const urlObj = new URL(url);
        return /\.css(?:\?.*)?$/i.test(urlObj.pathname);
      } catch (e) {
        return /\.css(?:\?.*)?$/i.test(url);
      }
    }
    render() {
      this.$page.innerHTML = `
      <style>
        :root{ --primaryColor:var(--primary-color); --activeColor:var(--active-color); --textColor:var(--text-color); --backgroundColor:var(--background-color); --borderColor:var(--border-color);}
        
        .scdn-wrap { display: flex; flex-direction: column; height: 100%; background:var(--backgroundColor, #242424); color: var(--textColor, #f4f4f4); font-family: sans-serif; }
        .scdn-header { padding: 12px; background: var(--backgroundColor, #242424); border-bottom: 1px solid var(--borderColor, #444444); }
        .scdn-top-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
        .scdn-brand { display: flex; align-items: center; gap: 5px; font-weight: bold; font-size: 1.1rem; }
        .scdn-logo-img { width: 25px; height: 25px; }
        .scdn-brand-2 { display: flex; align-items: center; gap: 5px; font-weight: bold; font-size: 1rem; }
        .scdn-count-badge {font-size: 0.8rem;background: var(--activeColor, #00ddaa);color: var(--textColor, #f4f4f4);padding: 2px 10px;border-radius: 10px;}
        .scdn-brand-2 .scdn-btn-action.scdn-active:hover { transform: rotate(30deg) scale(1.1)}

        .scdn-search-container { position: relative; margin-bottom: 10px; }
        .scdn-search-input { width: 100%; padding: 10px; border-radius: 15px; border: 1px solid var(--borderColor, #444444); background: var(--backgroundColor, #242424); color: var(--textColor, #f4f4f4); outline: none; }
        .scdn-search-input:focus, .scdn-search-input:hover {border-color: var(--activeColor, #00ddaa); outline: none;}
        .scdn-cat-row { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; padding-bottom: 4px; }
        .scdn-cat-row::-webkit-scrollbar { display: none; }
        .scdn-cat-chip {padding: 5px 12px;border-radius: 10px; font-weight: bold; background: var(--backgroundColor, #242424);font-size: 0.75rem;border: 1px solid var(--borderColor, #444444);white-space: nowrap;cursor: pointer;color: var(--textColor, #f4f4f4);}
        .scdn-cat-chip.scdn-active, .scdn-cat-chip:hover { background: var(--activeColor, #00ddaa);}

        .scdn-content { flex: 1; overflow-y: auto; padding: 12px; }
        .scdn-section-title { font-size: 0.7rem; color: var(--activeColor, #00ddaa); text-transform: uppercase; margin: 15px 0 8px 0; letter-spacing: 1px; font-weight: bold; }

        .scdn-loader-div { display: flex; justify-content: center; align-items: center; margin: 15px 0; }
        .scdn-loader {fill: var(--activeColor, #00ddaa); width: 32px; height: 32px; transform-origin:center;animation:cdn_loading .75s step-end infinite;}
        @keyframes cdn_loading{8.3%{transform:rotate(30deg)}16.6%{transform:rotate(60deg)}25%{transform:rotate(90deg)}33.3%{transform:rotate(120deg)}41.6%{transform:rotate(150deg)}50%{transform:rotate(180deg)}58.3%{transform:rotate(210deg)}66.6%{transform:rotate(240deg)}75%{transform:rotate(270deg)}83.3%{transform:rotate(300deg)}91.6%{transform:rotate(330deg)}100%{transform:rotate(360deg)}}

        .scdn-card { background: var(--backgroundColor, #242424); border-radius: 20px; padding: 12px; margin-bottom: 10px; border: 1px solid var(--borderColor, #444444); transition: 0.2s; }
        .scdn-card:hover { border-color: var(--activeColor, #00ddaa); }
        .scdn-card-main { display: flex; justify-content: space-between; align-items: flex-start; }
        .scdn-card-lib { display: flex; align-items: flex-start; gap: 12px; }
        .scdn-card-icon-box { width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; overflow: hidden; position: relative; border: 1px solid var(--borderColor, #444444); }
        .scdn-card-img { width: 24px; height: 24px; object-fit: contain; z-index: 2; }
        .scdn-card-fallback { position: absolute; font-weight: bold; font-size: 1.5rem; color: var(--activeColor, #00ddaa); z-index: 1; }
        
        .scdn-card-name-wrapper { display: flex; align-items: center; gap: 6px; }
        .scdn-card-name { font-weight: 600; font-size: 0.95rem; }
        .scdn-card-size-badge { font-size: 0.65rem; background: var(--backgroundColor, #242424); padding: 1px 4px; border-radius: 3px; border: 1px solid var(--borderColor, #444444); color: var(--textColor, #f4f4f4); }
        .scdn-card-sub { font-size: 0.7rem; opacity: 0.6; margin-top: 2px; }
        
        .scdn-card-actions { display: flex; align-items: center; justify-content:flex-enf; gap: 4px;width: 120px; }
        .scdn-btn-action { background: none; border: none; color: var(--textColor, #f4f4f4); padding: 3px; cursor: pointer; opacity: 0.4; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; }
        .scdn-btn-action.scdn-active { opacity: 1; color: var(--activeColor, #00ddaa); }
        .scdn-card-actions .scdn-btn-action:hover {scale: 1.1;}
        .scdn-card-actions .scdn-btn-action svg { width: 16px; height: 16px; }
        .scdn-ver-select {-webkit-appearance: none; appearance: none ; width:100%; background: var(--backgroundColor, #242424); color: var(--textColor, #f4f4f4); height: fit-content; border: 1px solid var(--borderColor, #444444); font-size: 0.7rem; padding: 3px 8px; border-radius: 5px; }
        .scdn-ver-select:focus, .scdn-ver-select:active {border-color: var(--activeColor, #00ddaa);}
        
        .scdn-card-footer { display: flex; flex-wrap: wrap; justify-content: space-evenly; margin-top: 10px; border-top: 1px solid var(--borderColor, #444444); padding-top: 10px; }
        .scdn-badge { padding: 4px 8px; font-size: 0.7rem; border-radius: 10px; background: var(--backgroundColor, #242424); border: 1px solid var(--borderColor, #444444); color: var(--textColor, #f4f4f4); text-decoration: none; display: flex; align-items: center; gap: 4px; cursor: pointer; }
        .scdn-badge.scdn-primary { border-color: var(--activeColor, #00ddaa); color: var(--activeColor, #00ddaa); font-weight: bold; }
        .scdn-card-footer .scdn-badge:hover {scale: 1.1;}
        #scdn-save-custom-btn.scdn-badge:hover {scale: 1.05;}
        .scdn-badge svg { width: 12px; height: 12px; }

        .scdn-peer-tip { font-size: 0.7rem; color: var(--activeColor, #00ddaa); opacity: 0.8; margin-top: 5px; display: flex; align-items: center; gap: 4px; }

        .scdn-custom-input { background: var(--backgroundColor, #242424); border: 1px solid var(--borderColor, #444444); color: var(--textColor, #f4f4f4); padding: 8px; border-radius: 10px; font-size: 0.8rem; width: 100%; outline: none; }
        .scdn-custom-input:focus { border-color: var(--activeColor, #00ddaa); }

        .scdn-bundle-fab { position: fixed; bottom: 20px; right: 20px; background: var(--activeColor, #00ddaa); color:var(--textColor, #f4f4f4); width: 55px; height: 55px; border-radius: 20px; display: none; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(0,0,0,0.4); border: none; z-index: 99; cursor: pointer; }
        .scdn-bundle-fab.scdn-show { display: flex; }
        .scdn-bundle-fab svg { width: 35px; height: 35px; }

        .scdn-modal { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.8); z-index: 1000; align-items: center; justify-content: center; padding: 20px; }
        .scdn-modal.scdn-show { display: flex; }
        .scdn-modal-box { background: var(--backgroundColor, #242424); width: 100%; max-width: 400px; padding: 20px; border-radius: 20px; border: 1px solid var(--borderColor, #444444); }
        .scdn-modal-code { background: var(--backgroundColor, #242424); padding: 12px; border-radius: 10px; font-family: monospace; font-size: 0.75rem; color:var(--activeColor, #00ddaa); overflow: auto; margin: 15px 0; white-space: pre-wrap; word-break: break-all; max-height: 250px; border: 1px solid var(--activeColor, #00ddaa); }
      </style>

      <div class="scdn-wrap">
        <div class="scdn-header">
          <div class="scdn-top-bar">
            <div class="scdn-brand">
              <img src="${this.baseUrl}icon.png" class="scdn-logo-img" onerror="this.style.display='none'"> SelectCDN
            </div>
            <div class="scdn-brand-2">CDNs <span class="scdn-count-badge" id="scdn-count">${this.cdnData.length}</span>
              <button class="scdn-btn-action scdn-active" id="scdn-close">${this.icons.close}</button>
            </div>
          </div>
          <div class="scdn-search-container">
            <input type="search" class="scdn-search-input" id="scdn-search" placeholder="Search curated, custom or cdnjs..." autocomplete="off">
          </div>
          <div class="scdn-cat-row" id="scdn-cat-row"></div>
        </div>

        <div class="scdn-content">
          <div id="scdn-curated-section">
            <div class="scdn-section-title">Curated Packages</div>
            <div id="scdn-curated-list"></div>
          </div>
          
          <div class="scdn-loader-div" id="scdn-loader-div" style="display:none;">${this.icons.scdbLoader}</div>

          <div id="scdn-online-section" style="display:none">
            <div class="scdn-section-title">Global results (cdnjs)</div>
            <div id="scdn-online-list"></div>
          </div>
        </div>

        <button class="scdn-bundle-fab" id="scdn-bundle-btn">${this.icons.box}</button>

        <div class="scdn-modal" id="scdn-modal">
          <div class="scdn-modal-box">
            <div class="scdn-brand">HTML Bundle</div>
            <div class="scdn-modal-code" id="scdn-modal-code"></div>
            <div style="display:flex; gap:10px; justify-content: flex-end;">
              <button class="scdn-badge" id="scdn-modal-close">Close</button>
              <button class="scdn-badge scdn-primary" id="scdn-modal-copy">Copy Code</button>
            </div>
          </div>
        </div>
      </div>
    `;
      this.setupEvents();
      this.renderCats();
      this.updateGrid();
    }
    setupEvents() {
      let debounceTimeout;
      this.$page.querySelector("#scdn-search").oninput = (e) => {
        const val = e.target.value;
        this.updateGrid(val);
        clearTimeout(debounceTimeout);
        debounceTimeout = setTimeout(() => {
          if (val.length > 2) {
            this.fetchOnline(val);
          } else {
            this.$page.querySelector("#scdn-online-section").style.display = "none";
            this.$page.querySelector("#scdn-loader-div").style.display = "none";
          }
        }, 450);
      };
      this.$page.querySelector("#scdn-close").onclick = () => this.$page.hide();
      this.$page.querySelector("#scdn-bundle-btn").onclick = () => this.showBundle();
      this.$page.querySelector("#scdn-modal-close").onclick = () => this.$page.querySelector("#scdn-modal").classList.remove("scdn-show");
      this.$page.querySelector("#scdn-modal-copy").onclick = () => {
        this.copy(this.$page.querySelector("#scdn-modal-code").textContent);
        this.$page.querySelector("#scdn-modal").classList.remove("scdn-show");
      };
    }
    async fetchOnline(q) {
      const loader = this.$page.querySelector("#scdn-loader-div");
      if (loader) loader.style.display = "block";
      if (!navigator.onLine) {
        if (loader) loader.style.display = "none";
        window.toast("You are currently offline. Online search is disabled.");
        return;
      }
      try {
        const res = await fetch(`https://api.cdnjs.com/libraries?search=${encodeURIComponent(q)}&fields=version,description`);
        const data = await res.json();
        this.onlineResults = (data.results || []).slice(0, 10).map((item) => {
          return {
            name: item.name,
            category: "cdnjs",
            versions: ["latest"],
            url: item.latest,
            script: item.latest.endsWith(".css") ? `<link rel="stylesheet" href="${item.latest}">` : `<script src="${item.latest}"><\/script>`,
            docs: `https://cdnjs.com/libraries/${item.name}`,
            logoUrl: "",
            size: "Dynamic",
            npm: `npm install ${item.name}`,
            desc: item.description || "External library from cdnjs index.",
            peers: []
          };
        });
        this.updateOnlineGrid();
      } catch (e) {
        console.error("API Fetch Error: ", e);
      } finally {
        if (loader) loader.style.display = "none";
      }
    }
    async loadCdnjsVersions(name, selectEl) {
      if (selectEl.dataset.loaded === "true") return;
      selectEl.disabled = true;
      const fallbackHTML = selectEl.innerHTML;
      selectEl.innerHTML = "<option>Loading...</option>";
      try {
        const res = await fetch(`https://api.cdnjs.com/libraries/${encodeURIComponent(name)}?fields=versions`);
        const data = await res.json();
        if (data && data.versions && data.versions.length) {
          selectEl.innerHTML = data.versions.slice(0, 15).map((v) => `<option value="${v}">${v}</option>`).join("");
          selectEl.dataset.loaded = "true";
          this.cdnVersions[name] = selectEl.value;
        } else {
          selectEl.innerHTML = fallbackHTML;
        }
      } catch (e) {
        console.error("Failed to fetch library versions: ", e);
        selectEl.innerHTML = fallbackHTML;
      } finally {
        selectEl.disabled = false;
      }
    }
    renderCats() {
      const defaultCats = ["All", "Favorites", "Recents", "Custom"];
      const curatedCats = [...new Set(this.cdnData.map((c) => c.category))];
      const cats = [...defaultCats, ...curatedCats];
      const row = this.$page.querySelector("#scdn-cat-row");
      row.innerHTML = cats.map((c) => `<div class="scdn-cat-chip ${this.currentCat === c ? "scdn-active" : ""}" data-cat="${c}">${c}</div>`).join("");
      row.querySelectorAll(".scdn-cat-chip").forEach((c) => c.onclick = () => {
        this.currentCat = c.dataset.cat;
        this.renderCats();
        this.updateGrid(this.$page.querySelector("#scdn-search").value);
      });
    }
    createCard(cdn, isOnline = false) {
      const isF = this.favorites.includes(cdn.name);
      const isS = this.selected.includes(cdn.name);
      const ver = this.cdnVersions[cdn.name] || cdn.versions[0];
      let deleteBtn = "";
      if (cdn.category === "Custom") {
        deleteBtn = `
        <button class="scdn-btn-action scdn-del-custom-trigger" data-name="${cdn.name}" style="color: #ef4444; opacity: 1;" title="Delete Custom CDN">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:14px;height:14px;"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
        </button>
      `;
      }
      const sizeBadge = cdn.size ? `<span class="scdn-card-size-badge">${cdn.size}</span>` : "";
      let companionTip = "";
      if (cdn.peers && cdn.peers.length > 0) {
        companionTip = `<div class="scdn-peer-tip">\u{1F4A1} Recommended companion: ${cdn.peers.join(", ")}</div>`;
      }
      return `
      <div class="scdn-card">
        <div class="scdn-card-main">
          <div class="scdn-card-lib">
            <div class="scdn-card-icon-box">
              <img src="${isOnline ? "https://cdn.simpleicons.org/cdnjs/333" : cdn.logoUrl}" class="scdn-card-img" onerror="this.style.display='none'">
              <span class="scdn-card-fallback">${cdn.name[0]}</span>
            </div>
            <div>
              <div class="scdn-card-name-wrapper">
                <span class="scdn-card-name">${cdn.name}</span>
                ${sizeBadge}
              </div>
              <div class="scdn-card-sub">${cdn.category} ${cdn.npm && cdn.npm !== "N/A" ? "\u2022 " + cdn.npm : ""}</div>
              <p style="font-size: 0.72rem; margin: 4px 0 0 0; opacity: 0.7; max-width: 250px;">${cdn.desc || ""}</p>
              ${companionTip}
            </div>
          </div>
          <div class="scdn-card-actions">
            <select class="scdn-ver-select" data-name="${cdn.name}" ${isOnline ? 'data-online="true"' : ""}>
              ${cdn.versions.map((v) => `<option ${v === ver ? "selected" : ""}>${v}</option>`).join("")}
            </select>
            <button class="scdn-btn-action scdn-fav-trigger ${isF ? "scdn-active" : ""}" data-name="${cdn.name}">${isF ? this.icons.starF : this.icons.star}</button>
            <button class="scdn-btn-action scdn-sel-trigger ${isS ? "scdn-active" : ""}" data-name="${cdn.name}">${isS ? this.icons.check : this.icons.plus}</button>
            ${deleteBtn}
          </div>
        </div>
        <div class="scdn-card-footer">
          <button class="scdn-badge scdn-primary scdn-ins-trigger" data-name="${cdn.name}">Insert</button>
          <button class="scdn-badge scdn-copy-url-trigger" data-name="${cdn.name}">${this.icons.link} URL</button>
          <button class="scdn-badge scdn-copy-tag-trigger" data-name="${cdn.name}">${this.icons.copy} Tag</button>
          <button class="scdn-badge scdn-download-trigger" data-name="${cdn.name}" title="Download local file">${this.icons.download} Save</button>
          <a href="${cdn.docs}" target="_blank" class="scdn-badge">Docs</a>
        </div>
      </div>
    `;
    }
    updateGrid(q = "") {
      let data = [];
      if (this.currentCat === "Favorites") {
        data = this.cdnData.filter((c) => this.favorites.includes(c.name));
        const customFavs = this.getCustomLibraries().filter((c) => this.favorites.includes(c.name));
        data = [...data, ...customFavs];
      } else if (this.currentCat === "Recents") {
        data = JSON.parse(localStorage.getItem("cdn_recents") || "[]");
      } else if (this.currentCat === "Custom") {
        data = this.getCustomLibraries();
      } else if (this.currentCat === "All") {
        data = [...this.cdnData, ...this.getCustomLibraries()];
      } else {
        data = this.cdnData.filter((c) => c.category === this.currentCat);
      }
      if (q) {
        data = data.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()));
      }
      const list = this.$page.querySelector("#scdn-curated-list");
      let customFormHTML = "";
      if (this.currentCat === "Custom") {
        customFormHTML = `
        <div class="scdn-card" style="border-color: var(--active-color, #10b981);">
          <div style="font-weight: bold; font-size: 0.85rem; color: var(--active-color, #10b981); margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;">
            <span>Add Custom CDN</span>
            <div style="display: flex; gap: 8px;">
              <button class="scdn-badge" id="scdn-custom-export" style="font-size:0.65rem; padding: 2px 6px;">Export All</button>
              <button class="scdn-badge" id="scdn-custom-import" style="font-size:0.65rem; padding: 2px 6px;">Import</button>
            </div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <input type="text" id="scdn-cust-name" placeholder="Library Name (e.g., Lodash)" value="ColorPickUp" class="scdn-custom-input" autocomplete="off">
            <input type="text" id="scdn-cust-icon" placeholder="https://cdn.simpleicons.org/lodash/3492FF" value="https://mainroute-core.github.io/ColorPickUp/src/512.png" class="scdn-custom-input" autocomplete="off">
            <input type="text" id="scdn-cust-url" placeholder="CDN Link/URL" value="https://cdn.jsdelivr.net/gh/MainRoute-Core/ColorPickUp@latest/dist/colorpickup.min.js" class="scdn-custom-input" autocomplete="off">
            <input type="text" id="scdn-cust-script" placeholder="HTML script/link tag (or leave blank to auto-generate)" value="<script src='https://cdn.jsdelivr.net/gh/MainRoute-Core/ColorPickUp@latest/dist/colorpickup.min.js'><\/script><link href='https://cdn.jsdelivr.net/gh/MainRoute-Core/ColorPickUp@latest/dist/colorpickup.min.css' rel='stylesheet'>" class="scdn-custom-input" autocomplete="off">
            <input type="text" id="scdn-cust-docs" placeholder="Documentation URL (Optional)" value="https://mainroute-core.github.io/ColorPickUp/" class="scdn-custom-input" autocomplete="off">
            <button class="scdn-badge scdn-primary" id="scdn-save-custom-btn" style="width: 100%; border: none; padding: 10px; display: block; text-align: center;border:0.2px solid var(--primary-color);">Save Library</button>
          </div>
        </div>
      `;
      }
      list.innerHTML = customFormHTML + data.map((c) => this.createCard(c)).join("");
      const totalCount = this.cdnData.length + this.getCustomLibraries().length;
      this.$page.querySelector("#scdn-count").textContent = totalCount;
      this.bindEvents(list);
      if (this.currentCat === "Custom") {
        this.bindCustomFormEvents();
      }
      this.updateFab();
    }
    bindCustomFormEvents() {
      const btn = this.$page.querySelector("#scdn-save-custom-btn");
      if (!btn) return;
      btn.onclick = () => {
        const name = this.$page.querySelector("#scdn-cust-name").value.trim();
        const logoUrl = this.$page.querySelector("#scdn-cust-icon").value.trim();
        const url = this.$page.querySelector("#scdn-cust-url").value.trim();
        let script = this.$page.querySelector("#scdn-cust-script").value.trim();
        const docs = this.$page.querySelector("#scdn-cust-docs").value.trim() || "#";
        if (!name || !url) {
          window.toast("Name and URL fields are required.");
          return;
        }
        if (!script) {
          if (this.isCssFile(url)) {
            script = `<link href="${url}" rel="stylesheet">`;
          } else {
            script = `<script src="${url}"><\/script>`;
          }
        }
        const newCDN = {
          name,
          category: "Custom",
          versions: ["latest"],
          url,
          script,
          docs,
          logoUrl,
          size: "Custom",
          npm: "N/A",
          desc: "User saved CDN link.",
          peers: []
        };
        const customList = this.getCustomLibraries();
        if (customList.some((item) => item.name.toLowerCase() === name.toLowerCase())) {
          window.toast("A configuration with this name is already registered.");
          return;
        }
        customList.push(newCDN);
        localStorage.setItem("cdn_custom", JSON.stringify(customList));
        window.toast("Custom CDN saved.");
        this.updateGrid();
      };
      this.$page.querySelector("#scdn-custom-export").onclick = () => {
        const dataString = JSON.stringify(this.getCustomLibraries());
        this.copy(dataString);
        window.toast("Configuration catalog copied to clipboard.");
      };
      this.$page.querySelector("#scdn-custom-import").onclick = async () => {
        let importedStr;
        if (window.acode && typeof acode.prompt === "function") {
          importedStr = await acode.prompt("Paste imported JSON database structure:", "", "text");
        } else {
          importedStr = prompt("Paste imported JSON database structure:");
        }
        if (!importedStr) return;
        try {
          const parsed = JSON.parse(importedStr);
          if (Array.isArray(parsed)) {
            const merged = [...this.getCustomLibraries(), ...parsed].filter(
              (v, i, a) => a.findIndex((t) => t.name.toLowerCase() === v.name.toLowerCase()) === i
            );
            localStorage.setItem("cdn_custom", JSON.stringify(merged));
            window.toast("Databases synced successfully.");
            this.updateGrid();
          } else {
            window.toast("Invalid database configuration structure.");
          }
        } catch (e) {
          window.toast("JSON compilation format error.");
        }
      };
    }
    updateOnlineGrid() {
      const list = this.$page.querySelector("#scdn-online-list");
      this.$page.querySelector("#scdn-online-section").style.display = "block";
      list.innerHTML = this.onlineResults.map((i) => this.createCard(i, true)).join("");
      this.bindEvents(list);
    }
    bindEvents(container) {
      container.querySelectorAll(".scdn-ins-trigger").forEach((b) => b.onclick = () => {
        const name = b.dataset.name;
        const cdnObj = this.findCDNByName(name);
        if (cdnObj) {
          const ver = this.cdnVersions[name] || cdnObj.versions[0];
          const url = cdnObj.url.replace("{version}", ver);
          const tag = cdnObj.script.replace("{version}", ver);
          this.insert(url, tag, cdnObj);
        }
      });
      container.querySelectorAll(".scdn-copy-url-trigger").forEach((b) => b.onclick = () => {
        const name = b.dataset.name;
        const cdnObj = this.findCDNByName(name);
        if (cdnObj) {
          const ver = this.cdnVersions[name] || cdnObj.versions[0];
          const url = cdnObj.url.replace("{version}", ver);
          this.copy(url, cdnObj);
        }
      });
      container.querySelectorAll(".scdn-copy-tag-trigger").forEach((b) => b.onclick = () => {
        const name = b.dataset.name;
        const cdnObj = this.findCDNByName(name);
        if (cdnObj) {
          const ver = this.cdnVersions[name] || cdnObj.versions[0];
          const tag = cdnObj.script.replace("{version}", ver);
          this.copy(tag, cdnObj);
        }
      });
      container.querySelectorAll(".scdn-download-trigger").forEach((b) => b.onclick = () => {
        const name = b.dataset.name;
        const cdnObj = this.findCDNByName(name);
        if (cdnObj) {
          const ver = this.cdnVersions[name] || cdnObj.versions[0];
          const url = cdnObj.url.replace("{version}", ver);
          this.downloadLocally(cdnObj, url);
        }
      });
      container.querySelectorAll(".scdn-fav-trigger").forEach((b) => b.onclick = () => {
        const n = b.dataset.name;
        const i = this.favorites.indexOf(n);
        i > -1 ? this.favorites.splice(i, 1) : this.favorites.push(n);
        localStorage.setItem("cdn_favs", JSON.stringify(this.favorites));
        this.updateGrid(this.$page.querySelector("#scdn-search").value);
      });
      container.querySelectorAll(".scdn-sel-trigger").forEach((b) => b.onclick = () => {
        const n = b.dataset.name;
        const i = this.selected.indexOf(n);
        i > -1 ? this.selected.splice(i, 1) : this.selected.push(n);
        this.updateGrid(this.$page.querySelector("#scdn-search").value);
      });
      container.querySelectorAll(".scdn-ver-select").forEach((s) => {
        s.onchange = (e) => {
          this.cdnVersions[s.dataset.name] = e.target.value;
          this.updateGrid(this.$page.querySelector("#scdn-search").value);
        };
        if (s.dataset.online === "true") {
          s.onfocus = () => {
            this.loadCdnjsVersions(s.dataset.name, s);
          };
          s.onclick = () => {
            this.loadCdnjsVersions(s.dataset.name, s);
          };
        }
      });
      container.querySelectorAll(".scdn-del-custom-trigger").forEach((b) => b.onclick = () => {
        const name = b.dataset.name;
        let customList = this.getCustomLibraries();
        customList = customList.filter((item) => item.name !== name);
        localStorage.setItem("cdn_custom", JSON.stringify(customList));
        window.toast("Custom CDN config removed.");
        this.updateGrid();
      });
    }
    updateFab() {
      this.$page.querySelector("#scdn-bundle-btn").classList.toggle("scdn-show", this.selected.length > 0);
    }
    insert(url, tag, cdnObject) {
      const ed = editorManager.editor;
      const file = editorManager.activeFile;
      let insertionValue = tag;
      if (file && file.filename) {
        const ext = file.filename.split(".").pop().toLowerCase();
        if (["js", "jsx", "ts", "tsx", "mjs"].includes(ext)) {
          insertionValue = `import "${url}";`;
        } else if (["css", "scss", "sass", "less"].includes(ext)) {
          insertionValue = `@import url("${url}");`;
        }
      }
      ed.insert(insertionValue);
      window.toast("CDN template injected.");
      if (cdnObject) {
        this.addToRecents(cdnObject);
      }
    }
    async downloadLocally(cdnObj, url) {
      const activeFile = editorManager.activeFile;
      if (!activeFile || !activeFile.filename) {
        window.toast("No active file open to host local storage file.");
        return;
      }
      const currentUri = activeFile.uri;
      if (!currentUri) {
        window.toast("Please save the current editor file first.");
        return;
      }
      const directory = currentUri.substring(0, currentUri.lastIndexOf("/"));
      const targetFilename = url.split("/").pop().split("?")[0] || `${cdnObj.name.toLowerCase().replace(/\s+/g, "-")}.js`;
      try {
        window.toast(`Fetching asset: ${targetFilename}...`);
        const response = await fetch(url);
        if (!response.ok) throw new Error("Network communication issue.");
        const text = await response.text();
        let fs = null;
        if (window.acode && typeof acode.fsOperation === "function") {
          fs = acode.fsOperation(directory);
        } else if (window.acode && typeof acode.require === "function") {
          const fsOp = acode.require("fsOperation") || acode.require("fs");
          fs = typeof fsOp === "function" ? await fsOp(directory) : null;
        }
        if (fs) {
          await fs.createFile(targetFilename, text);
          const isCss = targetFilename.endsWith(".css");
          const localTag = isCss ? `<link rel="stylesheet" href="./${targetFilename}">` : `<script src="./${targetFilename}"><\/script>`;
          editorManager.editor.insert(localTag);
          window.toast(`Dependency saved to: ./${targetFilename}`);
        } else {
          console.log(`[Offline Simulator] Saved File to current workspace directory: ./${targetFilename}
Content size: ${text.length} chars.`);
          window.toast(`Simulated Local Download: ./${targetFilename}`);
        }
        this.addToRecents(cdnObj);
      } catch (err) {
        console.error(err);
        window.toast(`Download failed: ${err.message}`);
      }
    }
    copy(text, cdnObject) {
      navigator.clipboard.writeText(text).then(() => {
        window.toast("Copied!");
        if (cdnObject) {
          this.addToRecents(cdnObject);
        }
      }).catch(() => {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        window.toast("Copied to clipboard.");
        if (cdnObject) {
          this.addToRecents(cdnObject);
        }
      });
    }
    showBundle() {
      const allLibs = [...this.cdnData, ...this.getCustomLibraries()];
      const sel = allLibs.filter((c) => this.selected.includes(c.name));
      const css = sel.filter((c) => c.script.includes("<link") || this.isCssFile(c.url)).map((c) => `  ${c.script.replace("{version}", this.cdnVersions[c.name] || c.versions[0])}`).join("\n");
      const js = sel.filter((c) => !c.script.includes("<link") && !this.isCssFile(c.url)).map((c) => `  ${c.script.replace("{version}", this.cdnVersions[c.name] || c.versions[0])}`).join("\n");
      const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CDN Bundle</title>
${css}
</head>
<body>

${js}
</body>
</html>`;
      this.$page.querySelector("#scdn-modal-code").textContent = html;
      this.$page.querySelector("#scdn-modal").classList.add("scdn-show");
    }
  };
  if (window.acode) {
    const acodePlugin = new SelectCDNPlugin();
    acode.setPluginInit(plugin_default.id, (baseUrl, $page) => acodePlugin.init($page, baseUrl));
    acode.setPluginUnmount(plugin_default.id, () => {
      let commands;
      try {
        commands = acode.require("commands");
      } catch (e) {
      }
      if (commands && typeof commands.removeCommand === "function") {
        commands.removeCommand("SCDN");
        commands.removeCommand("cdn-library");
      } else if (editorManager.editor && editorManager.editor.commands) {
        editorManager.editor.commands.removeCommand("SCDN");
        editorManager.editor.commands.removeCommand("cdn-library");
      }
    });
  }
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vc3JjL3BsdWdpbi5qc29uIiwgIi4uL3NyYy9tYWluLmpzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJ7XHJcbiAgXCIkc2NoZW1hXCI6IFwiaHR0cHM6Ly9hY29kZS5hcHAvc2NoZW1hL3BsdWdpbi92MC4xLjAuanNvblwiLFxyXG4gIFwiaWRcIjogXCJhY29kZS5wbHVnaW4uc2VsZWN0Y2RuXCIsXHJcbiAgXCJuYW1lXCI6IFwiU2VsZWN0Q0ROXCIsXHJcbiAgXCJ2ZXJzaW9uXCI6IFwiMS4zLjBcIixcclxuICBcImRlc2NyaXB0aW9uXCI6IFwiQSBtaW5pbWFsLCBjbGVhbiB1dGlsaXR5IHRvIG1hbmFnZSBhbmQgZGlyZWN0bHkgaW5zZXJ0IHBvcHVsYXIgQ0ROIGRlcGVuZGVuY2llcyBpbnRvIHlvdXIgcHJvamVjdC5cIixcclxuICBcIm1haW5cIjogXCJtYWluLmpzXCIsXHJcbiAgXCJpY29uXCI6IFwiaWNvbi5wbmdcIixcclxuICBcInJlYWRtZVwiOiBcInJlYWRtZS5tZFwiLFxyXG4gIFwiZmlsZXNcIjogW10sXHJcbiAgXCJtaW5WZXJzaW9uQ29kZVwiOiAyOTAsXHJcbiAgXCJwcmljZVwiOiAwLFxyXG4gIFwibGljZW5zZVwiOiBcIkFwYWNoZS0yLjBcIixcclxuICBcInJlcG9zaXRvcnlcIjogXCJodHRwczovL2dpdGh1Yi5jb20vUHJvLUJhbmRleS9TZWxlY3RDRE5cIixcclxuICBcImtleXdvcmRzXCI6IFtcInNlbGVjdGNkblwiLCBcInNlbGVjdFwiLCBcImxpYnJhcnlcIiwgXCJjZG5cIiwgXCJjZG5qc1wiXSxcclxuICBcImF1dGhvclwiOiB7XHJcbiAgICBcIm5hbWVcIjogXCJQcm8gQmFuZGV5XCIsXHJcbiAgICBcImdpdGh1YlwiOiBcIlByby1CYW5kZXlcIixcclxuICAgIFwidXJsXCI6IFwiaHR0cHM6Ly9Qcm8tQmFuZGV5LmdpdGh1Yi5pb1wiXHJcbiAgfVxyXG59XHJcbiIsICJpbXBvcnQgcGx1Z2luIGZyb20gJy4vcGx1Z2luLmpzb24nO1xyXG5cclxuY2xhc3MgU2VsZWN0Q0ROUGx1Z2luIHtcclxuICBjb25zdHJ1Y3RvcigpIHtcclxuICAgIHRoaXMuY2RuRGF0YSA9IFtcclxuICAgICAgeyBuYW1lOiBcIkJ1bG1hXCIsIGxvZ29Vcmw6IFwiaHR0cHM6Ly9jZG4uc2ltcGxlaWNvbnMub3JnL2J1bG1hLzAwRDFCMlwiLCBjYXRlZ29yeTogXCJDU1NcIiwgc2l6ZTogXCIyMDdLQlwiLCB2ZXJzaW9uczogW1wiMS4wLjRcIiwgXCIwLjkuNFwiXSwgbnBtOiBcIm5wbSBpbnN0YWxsIGJ1bG1hXCIsIGRvY3M6IFwiaHR0cHM6Ly9idWxtYS5pby9kb2N1bWVudGF0aW9uL1wiLCB1cmw6IFwiaHR0cHM6Ly9jZG4uanNkZWxpdnIubmV0L25wbS9idWxtYUB7dmVyc2lvbn0vY3NzL2J1bG1hLm1pbi5jc3NcIiwgc2NyaXB0OiAnPGxpbmsgcmVsPVwic3R5bGVzaGVldFwiIGhyZWY9XCJodHRwczovL2Nkbi5qc2RlbGl2ci5uZXQvbnBtL2J1bG1hQHt2ZXJzaW9ufS9jc3MvYnVsbWEubWluLmNzc1wiPicsIGRlc2M6IFwiTW9kZXJuIENTUyBmcmFtZXdvcmsuXCIsIHBlZXJzOiBbXSB9LFxyXG4gICAgICB7IG5hbWU6IFwiRm91bmRhdGlvblwiLCBsb2dvVXJsOiBcImh0dHBzOi8vY2RuLnNpbXBsZWljb25zLm9yZy9mb3VuZGF0aW9uLzIxOTlFOFwiLCBjYXRlZ29yeTogXCJDU1NcIiwgc2l6ZTogXCIyODhLQlwiLCB2ZXJzaW9uczogW1wiNi44LjFcIiwgXCI2LjcuNVwiXSwgbnBtOiBcIm5wbSBpbnN0YWxsIGZvdW5kYXRpb24tc2l0ZXNcIiwgZG9jczogXCJodHRwczovL2dldC5mb3VuZGF0aW9uL1wiLCB1cmw6IFwiaHR0cHM6Ly9jZG4uanNkZWxpdnIubmV0L25wbS9mb3VuZGF0aW9uLXNpdGVzQHt2ZXJzaW9ufS9kaXN0L2Nzcy9mb3VuZGF0aW9uLm1pbi5jc3NcIiwgc2NyaXB0OiAnPGxpbmsgcmVsPVwic3R5bGVzaGVldFwiIGhyZWY9XCJodHRwczovL2Nkbi5qc2RlbGl2ci5uZXQvbnBtL2ZvdW5kYXRpb24tc2l0ZXNAe3ZlcnNpb259L2Rpc3QvY3NzL2ZvdW5kYXRpb24ubWluLmNzc1wiPicsIGRlc2M6IFwiUmVzcG9uc2l2ZSBmcm9udC1lbmQgZnJhbWV3b3JrLlwiLCBwZWVyczogW1wialF1ZXJ5XCJdIH0sXHJcbiAgICAgIHsgbmFtZTogXCJBbmltYXRlLmNzc1wiLCBsb2dvVXJsOiBcImh0dHBzOi8vY2RuLnNpbXBsZWljb25zLm9yZy9hbmltYXRlL0ZGNkI2QlwiLCBjYXRlZ29yeTogXCJBbmltYXRpb25cIiwgc2l6ZTogXCI3NUtCXCIsIHZlcnNpb25zOiBbXCI0LjEuMVwiXSwgbnBtOiBcIm5wbSBpbnN0YWxsIGFuaW1hdGUuY3NzXCIsIGRvY3M6IFwiaHR0cHM6Ly9hbmltYXRlLnN0eWxlL1wiLCB1cmw6IFwiaHR0cHM6Ly9jZG5qcy5jbG91ZGZsYXJlLmNvbS9hamF4L2xpYnMvYW5pbWF0ZS5jc3Mve3ZlcnNpb259L2FuaW1hdGUubWluLmNzc1wiLCBzY3JpcHQ6ICc8bGluayByZWw9XCJzdHlsZXNoZWV0XCIgaHJlZj1cImh0dHBzOi8vY2RuanMuY2xvdWRmbGFyZS5jb20vYWpheC9saWJzL2FuaW1hdGUuY3NzL3t2ZXJzaW9ufS9hbmltYXRlLm1pbi5jc3NcIj4nLCBkZXNjOiBcIlJlYWR5LXRvLXVzZSBDU1MgYW5pbWF0aW9ucy5cIiwgcGVlcnM6IFtdIH0sXHJcbiAgICAgIHsgbmFtZTogXCJBT1NcIiwgbG9nb1VybDogXCJodHRwczovL2Nkbi5zaW1wbGVpY29ucy5vcmcvYXVyZWxpYS9FRDJCODhcIiwgY2F0ZWdvcnk6IFwiQW5pbWF0aW9uXCIsIHNpemU6IFwiMjFLQlwiLCB2ZXJzaW9uczogW1wiMi4zLjRcIl0sIG5wbTogXCJucG0gaW5zdGFsbCBhb3NcIiwgZG9jczogXCJodHRwczovL21pY2hhbHNuaWsuZ2l0aHViLmlvL2Fvcy9cIiwgdXJsOiBcImh0dHBzOi8vY2RuanMuY2xvdWRmbGFyZS5jb20vYWpheC9saWJzL2Fvcy97dmVyc2lvbn0vYW9zLmpzXCIsIHNjcmlwdDogJzxzY3JpcHQgc3JjPVwiaHR0cHM6Ly9jZG5qcy5jbG91ZGZsYXJlLmNvbS9hamF4L2xpYnMvYW9zL3t2ZXJzaW9ufS9hb3MuanNcIj48L3NjcmlwdD4nLCBkZXNjOiBcIkFuaW1hdGUgb24gc2Nyb2xsIGxpYnJhcnkuXCIsIHBlZXJzOiBbXSB9LFxyXG4gICAgICB7IG5hbWU6IFwiU3dpcGVyXCIsIGxvZ29Vcmw6IFwiaHR0cHM6Ly9jZG4uc2ltcGxlaWNvbnMub3JnL3N3aXBlci82MzMyRjZcIiwgY2F0ZWdvcnk6IFwiU2xpZGVyXCIsIHNpemU6IFwiMTQzS0JcIiwgdmVyc2lvbnM6IFtcIjExLjIuMTBcIiwgXCIxMC4zLjFcIl0sIG5wbTogXCJucG0gaW5zdGFsbCBzd2lwZXJcIiwgZG9jczogXCJodHRwczovL3N3aXBlcmpzLmNvbS9cIiwgdXJsOiBcImh0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9ucG0vc3dpcGVyQHt2ZXJzaW9ufS9zd2lwZXItYnVuZGxlLm1pbi5qc1wiLCBzY3JpcHQ6ICc8c2NyaXB0IHNyYz1cImh0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9ucG0vc3dpcGVyQHt2ZXJzaW9ufS9zd2lwZXItYnVuZGxlLm1pbi5qc1wiPjwvc2NyaXB0PicsIGRlc2M6IFwiTW9kZXJuIHRvdWNoIHNsaWRlci5cIiwgcGVlcnM6IFtdIH0sXHJcbiAgICAgIHsgbmFtZTogXCJTbGljayBDYXJvdXNlbFwiLCBsb2dvVXJsOiBcImh0dHBzOi8vY2RuLnNpbXBsZWljb25zLm9yZy9zbGlja3BpYy9GRjg4MDBcIiwgY2F0ZWdvcnk6IFwiU2xpZGVyXCIsIHNpemU6IFwiNDNLQlwiLCB2ZXJzaW9uczogW1wiMS44LjFcIl0sIG5wbTogXCJucG0gaW5zdGFsbCBzbGljay1jYXJvdXNlbFwiLCBkb2NzOiBcImh0dHBzOi8va2Vud2hlZWxlci5naXRodWIuaW8vc2xpY2svXCIsIHVybDogXCJodHRwczovL2NkbmpzLmNsb3VkZmxhcmUuY29tL2FqYXgvbGlicy9zbGljay1jYXJvdXNlbC97dmVyc2lvbn0vc2xpY2subWluLmpzXCIsIHNjcmlwdDogJzxzY3JpcHQgc3JjPVwiaHR0cHM6Ly9jZG5qcy5jbG91ZGZsYXJlLmNvbS9hamF4L2xpYnMvc2xpY2stY2Fyb3VzZWwve3ZlcnNpb259L3NsaWNrLm1pbi5qc1wiPjwvc2NyaXB0PicsIGRlc2M6IFwiUmVzcG9uc2l2ZSBjYXJvdXNlbCBwbHVnaW4uXCIsIHBlZXJzOiBbXCJqUXVlcnlcIl0gfSxcclxuICAgICAgeyBuYW1lOiBcIkxvZGFzaFwiLCBsb2dvVXJsOiBcImh0dHBzOi8vY2RuLnNpbXBsZWljb25zLm9yZy9sb2Rhc2gvMzQ5MkZGXCIsIGNhdGVnb3J5OiBcIkpTXCIsIHNpemU6IFwiNzJLQlwiLCB2ZXJzaW9uczogW1wiNC4xNy4yMVwiXSwgbnBtOiBcIm5wbSBpbnN0YWxsIGxvZGFzaFwiLCBkb2NzOiBcImh0dHBzOi8vbG9kYXNoLmNvbS9cIiwgdXJsOiBcImh0dHBzOi8vY2RuanMuY2xvdWRmbGFyZS5jb20vYWpheC9saWJzL2xvZGFzaC5qcy97dmVyc2lvbn0vbG9kYXNoLm1pbi5qc1wiLCBzY3JpcHQ6ICc8c2NyaXB0IHNyYz1cImh0dHBzOi8vY2RuanMuY2xvdWRmbGFyZS5jb20vYWpheC9saWJzL2xvZGFzaC5qcy97dmVyc2lvbn0vbG9kYXNoLm1pbi5qc1wiPjwvc2NyaXB0PicsIGRlc2M6IFwiSmF2YVNjcmlwdCB1dGlsaXR5IGxpYnJhcnkuXCIsIHBlZXJzOiBbXSB9LFxyXG4gICAgICB7IG5hbWU6IFwiTW9tZW50LmpzXCIsIGxvZ29Vcmw6IFwiaHR0cHM6Ly9jZG4uc2ltcGxlaWNvbnMub3JnL21vbWVudC8wMDAwMDBcIiwgY2F0ZWdvcnk6IFwiSlNcIiwgc2l6ZTogXCI1OEtCXCIsIHZlcnNpb25zOiBbXCIyLjMwLjFcIiwgXCIyLjI5LjRcIl0sIG5wbTogXCJucG0gaW5zdGFsbCBtb21lbnRcIiwgZG9jczogXCJodHRwczovL21vbWVudGpzLmNvbS9cIiwgdXJsOiBcImh0dHBzOi8vY2RuanMuY2xvdWRmbGFyZS5jb20vYWpheC9saWJzL21vbWVudC5qcy97dmVyc2lvbn0vbW9tZW50Lm1pbi5qc1wiLCBzY3JpcHQ6ICc8c2NyaXB0IHNyYz1cImh0dHBzOi8vY2RuanMuY2xvdWRmbGFyZS5jb20vYWpheC9saWJzL21vbWVudC5qcy97dmVyc2lvbn0vbW9tZW50Lm1pbi5qc1wiPjwvc2NyaXB0PicsIGRlc2M6IFwiRGF0ZSBhbmQgdGltZSBsaWJyYXJ5LlwiLCBwZWVyczogW10gfSxcclxuICAgICAgeyBuYW1lOiBcIkRheS5qc1wiLCBsb2dvVXJsOiBcImh0dHBzOi8vY2RuLnNpbXBsZWljb25zLm9yZy9kYXlqcy9GRjVGNUZcIiwgY2F0ZWdvcnk6IFwiSlNcIiwgc2l6ZTogXCI3S0JcIiwgdmVyc2lvbnM6IFtcIjEuMTEuMTNcIl0sIG5wbTogXCJucG0gaW5zdGFsbCBkYXlqc1wiLCBkb2NzOiBcImh0dHBzOi8vZGF5LmpzLm9yZy9cIiwgdXJsOiBcImh0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9ucG0vZGF5anNAe3ZlcnNpb259L2RheWpzLm1pbi5qc1wiLCBzY3JpcHQ6ICc8c2NyaXB0IHNyYz1cImh0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9ucG0vZGF5anNAe3ZlcnNpb259L2RheWpzLm1pbi5qc1wiPjwvc2NyaXB0PicsIGRlc2M6IFwiTGlnaHR3ZWlnaHQgZGF0ZSBsaWJyYXJ5LlwiLCBwZWVyczogW10gfSxcclxuICAgICAgeyBuYW1lOiBcIkQzLmpzXCIsIGxvZ29Vcmw6IFwiaHR0cHM6Ly9jZG4uc2ltcGxlaWNvbnMub3JnL2QzZG90anMvRjlBMDNDXCIsIGNhdGVnb3J5OiBcIlZpc3VhbGl6YXRpb25cIiwgc2l6ZTogXCIyNzlLQlwiLCB2ZXJzaW9uczogW1wiNy45LjBcIl0sIG5wbTogXCJucG0gaW5zdGFsbCBkM1wiLCBkb2NzOiBcImh0dHBzOi8vZDNqcy5vcmcvXCIsIHVybDogXCJodHRwczovL2Nkbi5qc2RlbGl2ci5uZXQvbnBtL2QzQHt2ZXJzaW9ufS9kaXN0L2QzLm1pbi5qc1wiLCBzY3JpcHQ6ICc8c2NyaXB0IHNyYz1cImh0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9ucG0vZDNAe3ZlcnNpb259L2Rpc3QvZDMubWluLmpzXCI+PC9zY3JpcHQ+JywgZGVzYzogXCJEYXRhLWRyaXZlbiB2aXN1YWxpemF0aW9uIGxpYnJhcnkuXCIsIHBlZXJzOiBbXSB9LFxyXG4gICAgICB7IG5hbWU6IFwiRUNoYXJ0c1wiLCBsb2dvVXJsOiBcImh0dHBzOi8vY2RuLnNpbXBsZWljb25zLm9yZy9hcGFjaGVlY2hhcnRzL0FBMzQ0RFwiLCBjYXRlZ29yeTogXCJWaXN1YWxpemF0aW9uXCIsIHNpemU6IFwiMU1CXCIsIHZlcnNpb25zOiBbXCI1LjYuMFwiXSwgbnBtOiBcIm5wbSBpbnN0YWxsIGVjaGFydHNcIiwgZG9jczogXCJodHRwczovL2VjaGFydHMuYXBhY2hlLm9yZy9cIiwgdXJsOiBcImh0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9ucG0vZWNoYXJ0c0B7dmVyc2lvbn0vZGlzdC9lY2hhcnRzLm1pbi5qc1wiLCBzY3JpcHQ6ICc8c2NyaXB0IHNyYz1cImh0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9ucG0vZWNoYXJ0c0B7dmVyc2lvbn0vZGlzdC9lY2hhcnRzLm1pbi5qc1wiPjwvc2NyaXB0PicsIGRlc2M6IFwiSW50ZXJhY3RpdmUgY2hhcnRpbmcgbGlicmFyeS5cIiwgcGVlcnM6IFtdIH0sXHJcbiAgICAgIHsgbmFtZTogXCJBbmltZS5qc1wiLCBsb2dvVXJsOiBcImh0dHBzOi8vY2RuLnNpbXBsZWljb25zLm9yZy9hbmlsaXN0LzAyQTlGRlwiLCBjYXRlZ29yeTogXCJBbmltYXRpb25cIiwgc2l6ZTogXCIxN0tCXCIsIHZlcnNpb25zOiBbXCIzLjIuMlwiXSwgbnBtOiBcIm5wbSBpbnN0YWxsIGFuaW1lanNcIiwgZG9jczogXCJodHRwczovL2FuaW1lanMuY29tL1wiLCB1cmw6IFwiaHR0cHM6Ly9jZG5qcy5jbG91ZGZsYXJlLmNvbS9hamF4L2xpYnMvYW5pbWVqcy97dmVyc2lvbn0vYW5pbWUubWluLmpzXCIsIHNjcmlwdDogJzxzY3JpcHQgc3JjPVwiaHR0cHM6Ly9jZG5qcy5jbG91ZGZsYXJlLmNvbS9hamF4L2xpYnMvYW5pbWVqcy97dmVyc2lvbn0vYW5pbWUubWluLmpzXCI+PC9zY3JpcHQ+JywgZGVzYzogXCJMaWdodHdlaWdodCBhbmltYXRpb24gZW5naW5lLlwiLCBwZWVyczogW10gfSxcclxuICAgICAgeyBuYW1lOiBcIlBhcnRpY2xlcy5qc1wiLCBsb2dvVXJsOiBcImh0dHBzOi8vY2RuLnNpbXBsZWljb25zLm9yZy9vcGVudmVyc2UvMDBBREVGXCIsIGNhdGVnb3J5OiBcIkFuaW1hdGlvblwiLCBzaXplOiBcIjI5S0JcIiwgdmVyc2lvbnM6IFtcIjIuMC4wXCJdLCBucG06IFwibnBtIGluc3RhbGwgcGFydGljbGVzLmpzXCIsIGRvY3M6IFwiaHR0cHM6Ly92aW5jZW50Z2FycmVhdS5jb20vcGFydGljbGVzLmpzL1wiLCB1cmw6IFwiaHR0cHM6Ly9jZG5qcy5jbG91ZGZsYXJlLmNvbS9hamF4L2xpYnMvcGFydGljbGVzLmpzL3t2ZXJzaW9ufS9wYXJ0aWNsZXMubWluLmpzXCIsIHNjcmlwdDogJzxzY3JpcHQgc3JjPVwiaHR0cHM6Ly9jZG5qcy5jbG91ZGZsYXJlLmNvbS9hamF4L2xpYnMvcGFydGljbGVzLmpzL3t2ZXJzaW9ufS9wYXJ0aWNsZXMubWluLmpzXCI+PC9zY3JpcHQ+JywgZGVzYzogXCJQYXJ0aWNsZSBiYWNrZ3JvdW5kIGVmZmVjdHMuXCIsIHBlZXJzOiBbXSB9LFxyXG4gICAgICB7IG5hbWU6IFwiVHlwZWQuanNcIiwgbG9nb1VybDogXCJodHRwczovL2Nkbi5zaW1wbGVpY29ucy5vcmcvdHlwZXNjcmlwdC8zMTc4QzZcIiwgY2F0ZWdvcnk6IFwiQW5pbWF0aW9uXCIsIHNpemU6IFwiMTNLQlwiLCB2ZXJzaW9uczogW1wiMi4xLjBcIl0sIG5wbTogXCJucG0gaW5zdGFsbCB0eXBlZC5qc1wiLCBkb2NzOiBcImh0dHBzOi8vbWF0dGJvbGR0LmdpdGh1Yi5pby90eXBlZC5qcy9cIiwgdXJsOiBcImh0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9ucG0vdHlwZWQuanNAe3ZlcnNpb259L2Rpc3QvdHlwZWQudW1kLmpzXCIsIHNjcmlwdDogJzxzY3JpcHQgc3JjPVwiaHR0cHM6Ly9jZG4uanNkZWxpdnIubmV0L25wbS90eXBlZC5qc0B7dmVyc2lvbn0vZGlzdC90eXBlZC51bWQuanNcIj48L3NjcmlwdD4nLCBkZXNjOiBcIlR5cGluZyBhbmltYXRpb24gbGlicmFyeS5cIiwgcGVlcnM6IFtdIH0sXHJcbiAgICAgIHsgbmFtZTogXCJIaWdobGlnaHQuanNcIiwgbG9nb1VybDogXCJodHRwczovL2Nkbi5zaW1wbGVpY29ucy5vcmcvaGlnaGxpZ2h0ZG90anMvRkY2QzM3XCIsIGNhdGVnb3J5OiBcIlN5bnRheCBIaWdobGlnaHRpbmdcIiwgc2l6ZTogXCIxMjJLQlwiLCB2ZXJzaW9uczogW1wiMTEuMTEuMVwiXSwgbnBtOiBcIm5wbSBpbnN0YWxsIGhpZ2hsaWdodC5qc1wiLCBkb2NzOiBcImh0dHBzOi8vaGlnaGxpZ2h0anMub3JnL1wiLCB1cmw6IFwiaHR0cHM6Ly9jZG5qcy5jbG91ZGZsYXJlLmNvbS9hamF4L2xpYnMvaGlnaGxpZ2h0LmpzL3t2ZXJzaW9ufS9oaWdobGlnaHQubWluLmpzXCIsIHNjcmlwdDogJzxzY3JpcHQgc3JjPVwiaHR0cHM6Ly9jZG5qcy5jbG91ZGZsYXJlLmNvbS9hamF4L2xpYnMvaGlnaGxpZ2h0LmpzL3t2ZXJzaW9ufS9oaWdobGlnaHQubWluLmpzXCI+PC9zY3JpcHQ+JywgZGVzYzogXCJDb2RlIHN5bnRheCBoaWdobGlnaHRpbmcuXCIsIHBlZXJzOiBbXSB9LFxyXG4gICAgICB7IG5hbWU6IFwiUHJpc20uanNcIiwgbG9nb1VybDogXCJodHRwczovL2Nkbi5zaW1wbGVpY29ucy5vcmcvcHJpc21hLzJEMzc0OFwiLCBjYXRlZ29yeTogXCJTeW50YXggSGlnaGxpZ2h0aW5nXCIsIHNpemU6IFwiNTZLQlwiLCB2ZXJzaW9uczogW1wiMS4zMC4wXCJdLCBucG06IFwibnBtIGluc3RhbGwgcHJpc21qc1wiLCBkb2NzOiBcImh0dHBzOi8vcHJpc21qcy5jb20vXCIsIHVybDogXCJodHRwczovL2NkbmpzLmNsb3VkZmxhcmUuY29tL2FqYXgvbGlicy9wcmlzbS97dmVyc2lvbn0vcHJpc20ubWluLmpzXCIsIHNjcmlwdDogJzxzY3JpcHQgc3JjPVwiaHR0cHM6Ly9jZG5qcy5jbG91ZGZsYXJlLmNvbS9hamF4L2xpYnMvcHJpc20ve3ZlcnNpb259L3ByaXNtLm1pbi5qc1wiPjwvc2NyaXB0PicsIGRlc2M6IFwiTGlnaHR3ZWlnaHQgc3ludGF4IGhpZ2hsaWdodGVyLlwiLCBwZWVyczogW10gfSxcclxuICAgICAgeyBuYW1lOiBcIlN3ZWV0QWxlcnQyXCIsIGxvZ29Vcmw6IFwiaHR0cHM6Ly9jZG4uc2ltcGxlaWNvbnMub3JnL3N3ZWV0YWxlcnQvRkY0QjRCXCIsIGNhdGVnb3J5OiBcIlVJXCIsIHNpemU6IFwiNzZLQlwiLCB2ZXJzaW9uczogW1wiMTEuMjIuNFwiXSwgbnBtOiBcIm5wbSBpbnN0YWxsIHN3ZWV0YWxlcnQyXCIsIGRvY3M6IFwiaHR0cHM6Ly9zd2VldGFsZXJ0Mi5naXRodWIuaW8vXCIsIHVybDogXCJodHRwczovL2Nkbi5qc2RlbGl2ci5uZXQvbnBtL3N3ZWV0YWxlcnQyQHt2ZXJzaW9ufS9kaXN0L3N3ZWV0YWxlcnQyLmFsbC5taW4uanNcIiwgc2NyaXB0OiAnPHNjcmlwdCBzcmM9XCJodHRwczovL2Nkbi5qc2RlbGl2ci5uZXQvbnBtL3N3ZWV0YWxlcnQyQHt2ZXJzaW9ufS9kaXN0L3N3ZWV0YWxlcnQyLmFsbC5taW4uanNcIj48L3NjcmlwdD4nLCBkZXNjOiBcIkJlYXV0aWZ1bCBhbGVydCBkaWFsb2dzLlwiLCBwZWVyczogW10gfSxcclxuICAgICAgeyBuYW1lOiBcIk5vdHlmXCIsIGxvZ29Vcmw6IFwiaHR0cHM6Ly9jZG4uc2ltcGxlaWNvbnMub3JnL25vdGlvbi8wMDAwMDBcIiwgY2F0ZWdvcnk6IFwiVUlcIiwgc2l6ZTogXCI5S0JcIiwgdmVyc2lvbnM6IFtcIjMuMTAuMFwiXSwgbnBtOiBcIm5wbSBpbnN0YWxsIG5vdHlmXCIsIGRvY3M6IFwiaHR0cHM6Ly9naXRodWIuY29tL2Nhcm9zbzEyMjIvbm90eWZcIiwgdXJsOiBcImh0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9ucG0vbm90eWZAe3ZlcnNpb259L25vdHlmLm1pbi5qc1wiLCBzY3JpcHQ6ICc8c2NyaXB0IHNyYz1cImh0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9ucG0vbm90eWZAe3ZlcnNpb259L25vdHlmLm1pbi5qc1wiPjwvc2NyaXB0PicsIGRlc2M6IFwiVG9hc3Qgbm90aWZpY2F0aW9uIGxpYnJhcnkuXCIsIHBlZXJzOiBbXSB9LFxyXG4gICAgICB7IG5hbWU6IFwiU29ydGFibGVKU1wiLCBsb2dvVXJsOiBcImh0dHBzOi8vY2RuLnNpbXBsZWljb25zLm9yZy9qYXZhc2NyaXB0L0Y3REYxRVwiLCBjYXRlZ29yeTogXCJKU1wiLCBzaXplOiBcIjQ1S0JcIiwgdmVyc2lvbnM6IFtcIjEuMTUuNlwiXSwgbnBtOiBcIm5wbSBpbnN0YWxsIHNvcnRhYmxlanNcIiwgZG9jczogXCJodHRwczovL3NvcnRhYmxlanMuZ2l0aHViLmlvL1NvcnRhYmxlL1wiLCB1cmw6IFwiaHR0cHM6Ly9jZG4uanNkZWxpdnIubmV0L25wbS9zb3J0YWJsZWpzQHt2ZXJzaW9ufS9Tb3J0YWJsZS5taW4uanNcIiwgc2NyaXB0OiAnPHNjcmlwdCBzcmM9XCJodHRwczovL2Nkbi5qc2RlbGl2ci5uZXQvbnBtL3NvcnRhYmxlanNAe3ZlcnNpb259L1NvcnRhYmxlLm1pbi5qc1wiPjwvc2NyaXB0PicsIGRlc2M6IFwiRHJhZyBhbmQgZHJvcCBzb3J0aW5nLlwiLCBwZWVyczogW10gfSxcclxuICAgICAgeyBuYW1lOiBcIlBhcGFQYXJzZVwiLCBsb2dvVXJsOiBcImh0dHBzOi8vY2RuLnNpbXBsZWljb25zLm9yZy9maWxlcy80QTkwRTJcIiwgY2F0ZWdvcnk6IFwiSlNcIiwgc2l6ZTogXCI1MUtCXCIsIHZlcnNpb25zOiBbXCI1LjUuM1wiXSwgbnBtOiBcIm5wbSBpbnN0YWxsIHBhcGFwYXJzZVwiLCBkb2NzOiBcImh0dHBzOi8vd3d3LnBhcGFwYXJzZS5jb20vXCIsIHVybDogXCJodHRwczovL2NkbmpzLmNsb3VkZmxhcmUuY29tL2FqYXgvbGlicy9QYXBhUGFyc2Uve3ZlcnNpb259L3BhcGFwYXJzZS5taW4uanNcIiwgc2NyaXB0OiAnPHNjcmlwdCBzcmM9XCJodHRwczovL2NkbmpzLmNsb3VkZmxhcmUuY29tL2FqYXgvbGlicy9QYXBhUGFyc2Uve3ZlcnNpb259L3BhcGFwYXJzZS5taW4uanNcIj48L3NjcmlwdD4nLCBkZXNjOiBcIkNTViBwYXJzZXIgZm9yIEphdmFTY3JpcHQuXCIsIHBlZXJzOiBbXSB9LFxyXG4gICAgICB7IG5hbWU6IFwiTHV4b25cIiwgbG9nb1VybDogXCJodHRwczovL2Nkbi5zaW1wbGVpY29ucy5vcmcvbHV4b24vRkY2NjAwXCIsIGNhdGVnb3J5OiBcIkpTXCIsIHNpemU6IFwiNzhLQlwiLCB2ZXJzaW9uczogW1wiMy43LjJcIl0sIG5wbTogXCJucG0gaW5zdGFsbCBsdXhvblwiLCBkb2NzOiBcImh0dHBzOi8vbW9tZW50LmdpdGh1Yi5pby9sdXhvbi9cIiwgdXJsOiBcImh0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9ucG0vbHV4b25Ae3ZlcnNpb259L2J1aWxkL2dsb2JhbC9sdXhvbi5taW4uanNcIiwgc2NyaXB0OiAnPHNjcmlwdCBzcmM9XCJodHRwczovL2Nkbi5qc2RlbGl2ci5uZXQvbnBtL2x1eG9uQHt2ZXJzaW9ufS9idWlsZC9nbG9iYWwvbHV4b24ubWluLmpzXCI+PC9zY3JpcHQ+JywgZGVzYzogXCJNb2Rlcm4gZGF0ZSBhbmQgdGltZSBsaWJyYXJ5LlwiLCBwZWVyczogW10gfVxyXG4gICAgXTtcclxuXHJcbiAgICB0aGlzLmljb25zID0ge1xyXG4gICAgICBjbG9zZTogYDxzdmcgdmlld0JveD1cIjAgMCAyNCAyNFwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMlwiPjxwYXRoIGQ9XCJNMTggNkw2IDE4TTYgNmwxMiAxMlwiLz48L3N2Zz5gLFxyXG4gICAgICBzdGFyOiBgPHN2ZyB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyXCI+PHBhdGggZD1cIk0xMiAybDMuMDkgNi4yNkwyMiA5LjI3bC01IDQuODcgMS4xOCA2Ljg4TDEyIDE3Ljc3bC02LjE4IDMuMjVMNyAxNC4xNGwtNS00Ljg3IDYuOTEtMS4wMUwxMiAyelwiLz48L3N2Zz5gLFxyXG4gICAgICBzdGFyRjogYDxzdmcgdmlld0JveD1cIjAgMCAyNCAyNFwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIj48cGF0aCBkPVwiTTEyIDJsMy4wOSA2LjI2TDIyIDkuMjdsLTUgNC44NyAxLjE4IDYuODhMMTIgMTcuNzdsLTYuMTggMy4yNUw3IDE0LjE0bC01LTQuODcgNi45MS0xLjAxTDEyIDJ6XCIvPjwvc3ZnPmAsXHJcbiAgICAgIHBsdXM6IGA8c3ZnIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjIuNVwiPjxwYXRoIGQ9XCJNMTIgNXYxNE01IDEyaDE0XCIvPjwvc3ZnPmAsXHJcbiAgICAgIGNoZWNrOiBgPHN2ZyB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIzXCI+PHBhdGggZD1cIk0yMCA2TDkgMTdsLTUtNVwiLz48L3N2Zz5gLFxyXG4gICAgICBjb3B5OiBgPHN2ZyB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyXCI+PHJlY3QgeD1cIjlcIiB5PVwiOVwiIHdpZHRoPVwiMTNcIiBoZWlnaHQ9XCIxM1wiIHJ4PVwiMlwiIHJ5PVwiMlwiLz48cGF0aCBkPVwiTTUgMTVINGEyIDIgMCAwMS0yLTJWNGEyIDIgMCAwMTItMmg5YTIgMiAwIDAxMiAydjFcIi8+PC9zdmc+YCxcclxuICAgICAgbGluazogYDxzdmcgdmlld0JveD1cIjAgMCAyNCAyNFwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMlwiPjxwYXRoIGQ9XCJNMTAgMTNhNSA1IDAgMDA3LjU0LjU0bDMtM2E1IDUgMCAwMC03LjA3LTcuMDdsLTEuNzIgMS43MU0xNCAxMWE1IDUgMCAwMC03LjU0LS41NGwtMyAzYTUgNSAwIDAwIDcuMDcgNy4wN2wxLjcxLTEuNzFcIi8+PC9zdmc+YCxcclxuICAgICAgYm94OiBgPHN2ZyB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyXCI+PHBhdGggZD1cIk0yMSAxNlY4YTIgMiAwIDAwLTEtMS43M2wtNy00YTIgMiAwIDAwLTIgMGwtNyA0QTIgMiAwIDAwMyA4djhhMiAyIDAgMDAxIDEuNzNsNyA0YTIgMiAwIDAwMiAwbDctNEEyIDIgMCAwMDIxIDE2elwiLz48cG9seWxpbmUgcG9pbnRzPVwiMy4yNyA2Ljk2IDEyIDEyLjAxIDIwLjczIDYuOTZcIi8+PGxpbmUgeDE9XCIxMlwiIHkxPVwiMjIuMDhcIiB4Mj1cIjEyXCIgeTI9XCIxMlwiLz48L3N2Zz5gLFxyXG4gICAgICBkb3dubG9hZDogYDxzdmcgdmlld0JveD1cIjAgMCAyNCAyNFwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMlwiPjxwYXRoIGQ9XCJNMjEgMTV2NGEyIDIgMCAwMS0yIDJINWEyIDIgMCAwMS0yLTJ2LTRNNyAxMGw1IDUgNS01TTEyIDE1VjNcIi8+PC9zdmc+YCxcclxuICAgICAgc2NkYkxvYWRlcjogJzxzdmcgY2xhc3M9XCJzY2RuLWxvYWRlclwiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIj48cmVjdCB4PVwiMTFcIiB5PVwiMVwiIHdpZHRoPVwiMlwiIGhlaWdodD1cIjVcIiBvcGFjaXR5PVwiLjE0XCIvPjxyZWN0IHg9XCIxMVwiIHk9XCIxXCIgd2lkdGg9XCIyXCIgaGVpZ2h0PVwiNVwiIHRyYW5zZm9ybT1cInJvdGF0ZSgzMCAxMiAxMilcIiBvcGFjaXR5PVwiLjI5XCIvPjxyZWN0IHg9XCIxMVwiIHk9XCIxXCIgd2lkdGg9XCIyXCIgaGVpZ2h0PVwiNVwiIHRyYW5zZm9ybT1cInJvdGF0ZSg2MCAxMiAxMilcIiBvcGFjaXR5PVwiLjQzXCIvPjxyZWN0IHg9XCIxMVwiIHk9XCIxXCIgd2lkdGg9XCIyXCIgaGVpZ2h0PVwiNVwiIHRyYW5zZm9ybT1cInJvdGF0ZSg5MCAxMiAxMilcIiBvcGFjaXR5PVwiLjU3XCIvPjxyZWN0IHg9XCIxMVwiIHk9XCIxXCIgd2lkdGg9XCIyXCIgaGVpZ2h0PVwiNVwiIHRyYW5zZm9ybT1cInJvdGF0ZSgxMjAgMTIgMTIpXCIgb3BhY2l0eT1cIi43MVwiLz48cmVjdCB4PVwiMTFcIiB5PVwiMVwiIHdpZHRoPVwiMlwiIGhlaWdodD1cIjVcIiB0cmFuc2Zvcm09XCJyb3RhdGUoMTUwIDEyIDEyKVwiIG9wYWNpdHk9XCIuODZcIi8+PHJlY3QgeD1cIjExXCIgeT1cIjFcIiB3aWR0aD1cIjJcIiBoZWlnaHQ9XCI1XCIgdHJhbnNmb3JtPVwicm90YXRlKDE4MCAxMiAxMilcIi8+PC9zdmc+J1xyXG4gICAgfTtcclxuXHJcbiAgICB0aGlzLnNlbGVjdGVkID0gW107XHJcbiAgICB0aGlzLmZhdm9yaXRlcyA9IEpTT04ucGFyc2UobG9jYWxTdG9yYWdlLmdldEl0ZW0oJ2Nkbl9mYXZzJykgfHwgJ1tdJyk7XHJcbiAgICB0aGlzLmN1cnJlbnRDYXQgPSAnQWxsJztcclxuICAgIHRoaXMuY2RuVmVyc2lvbnMgPSB7fTtcclxuICAgIHRoaXMub25saW5lUmVzdWx0cyA9IFtdO1xyXG4gICAgdGhpcy5iYXNlVXJsID0gXCJcIjtcclxuICAgIHRoaXMuJHBhZ2UgPSBudWxsO1xyXG4gIH1cclxuXHJcbiAgYXN5bmMgaW5pdCgkcGFnZSwgYmFzZVVybCkge1xyXG4gICAgdGhpcy4kcGFnZSA9ICRwYWdlO1xyXG4gICAgdGhpcy5iYXNlVXJsID0gYmFzZVVybDtcclxuXHJcbiAgICBjb25zdCBjb21tYW5kQ29uZmlnID0ge1xyXG4gICAgICBuYW1lOiAnU0NETicsXHJcbiAgICAgIGRlc2NyaXB0aW9uOiAnT3BlbiBTZWxlY3RDRE4gUGFsZXR0ZScsXHJcbiAgICAgIGJpbmRLZXk6IHsgd2luOiAnQ3RybC1TaGlmdC1DJywgbWFjOiAnQ29tbWFuZC1TaGlmdC1DJyB9LFxyXG4gICAgICBleGVjOiAoKSA9PiB0aGlzLnNob3coKVxyXG4gICAgfTtcclxuXHJcbiAgICBsZXQgY29tbWFuZHM7XHJcbiAgICB0cnkge1xyXG4gICAgICBjb21tYW5kcyA9IGFjb2RlLnJlcXVpcmUoXCJjb21tYW5kc1wiKTtcclxuICAgIH0gY2F0Y2ggKGUpIHtcclxuICAgICAgLy8gR3JhY2VmdWwgZXJyb3IgY2FwdHVyZSBpZiByZXF1aXJpbmcgdGhlIEFQSSBmYWlsc1xyXG4gICAgfVxyXG5cclxuICAgIGlmIChjb21tYW5kcyAmJiB0eXBlb2YgY29tbWFuZHMuYWRkQ29tbWFuZCA9PT0gJ2Z1bmN0aW9uJykge1xyXG4gICAgICBjb21tYW5kcy5hZGRDb21tYW5kKGNvbW1hbmRDb25maWcpO1xyXG4gICAgICBjb21tYW5kcy5hZGRDb21tYW5kKHsgLi4uY29tbWFuZENvbmZpZywgbmFtZTogJ2Nkbi1saWJyYXJ5JyB9KTtcclxuICAgIH0gZWxzZSBpZiAoZWRpdG9yTWFuYWdlci5lZGl0b3IgJiYgZWRpdG9yTWFuYWdlci5lZGl0b3IuY29tbWFuZHMpIHtcclxuICAgICAgZWRpdG9yTWFuYWdlci5lZGl0b3IuY29tbWFuZHMuYWRkQ29tbWFuZChjb21tYW5kQ29uZmlnKTtcclxuICAgICAgZWRpdG9yTWFuYWdlci5lZGl0b3IuY29tbWFuZHMuYWRkQ29tbWFuZCh7IC4uLmNvbW1hbmRDb25maWcsIG5hbWU6ICdjZG4tbGlicmFyeScgfSk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICBzaG93KCkge1xyXG4gICAgdGhpcy5jdXJyZW50Q2F0ID0gdGhpcy5kZXRlY3RGaWxlQ29udGV4dCgpO1xyXG4gICAgdGhpcy5yZW5kZXIoKTtcclxuICAgIHRoaXMuJHBhZ2Uuc2hvdygpO1xyXG4gIH1cclxuXHJcbiAgZGV0ZWN0RmlsZUNvbnRleHQoKSB7XHJcbiAgICBjb25zdCBmaWxlID0gZWRpdG9yTWFuYWdlci5hY3RpdmVGaWxlO1xyXG4gICAgaWYgKCFmaWxlIHx8ICFmaWxlLmZpbGVuYW1lKSByZXR1cm4gJ0FsbCc7XHJcbiAgICBjb25zdCBleHQgPSBmaWxlLmZpbGVuYW1lLnNwbGl0KCcuJykucG9wKCkudG9Mb3dlckNhc2UoKTtcclxuICAgIGlmIChbJ2NzcycsICdzY3NzJywgJ3Nhc3MnLCAnbGVzcyddLmluY2x1ZGVzKGV4dCkpIHJldHVybiAnQ1NTJztcclxuICAgIGlmIChbJ2pzJywgJ2pzeCcsICd0cycsICd0c3gnLCAnbWpzJ10uaW5jbHVkZXMoZXh0KSkgcmV0dXJuICdKUyc7XHJcbiAgICByZXR1cm4gJ0FsbCc7XHJcbiAgfVxyXG5cclxuICBnZXRDdXN0b21MaWJyYXJpZXMoKSB7XHJcbiAgICByZXR1cm4gSlNPTi5wYXJzZShsb2NhbFN0b3JhZ2UuZ2V0SXRlbSgnY2RuX2N1c3RvbScpIHx8ICdbXScpO1xyXG4gIH1cclxuXHJcbiAgYWRkVG9SZWNlbnRzKGNkbikge1xyXG4gICAgbGV0IHJlY2VudHMgPSBKU09OLnBhcnNlKGxvY2FsU3RvcmFnZS5nZXRJdGVtKCdjZG5fcmVjZW50cycpIHx8ICdbXScpO1xyXG4gICAgcmVjZW50cyA9IHJlY2VudHMuZmlsdGVyKGl0ZW0gPT4gaXRlbS5uYW1lICE9PSBjZG4ubmFtZSk7XHJcblxyXG4gICAgY29uc3QgcmVjZW50SXRlbSA9IHtcclxuICAgICAgbmFtZTogY2RuLm5hbWUsXHJcbiAgICAgIGNhdGVnb3J5OiBcIlJlY2VudHNcIixcclxuICAgICAgdmVyc2lvbnM6IGNkbi52ZXJzaW9ucyxcclxuICAgICAgdXJsOiBjZG4udXJsLFxyXG4gICAgICBzY3JpcHQ6IGNkbi5zY3JpcHQsXHJcbiAgICAgIGRvY3M6IGNkbi5kb2NzIHx8ICcjJyxcclxuICAgICAgbG9nb1VybDogY2RuLmxvZ29VcmwgfHwgJycsXHJcbiAgICAgIHNpemU6IGNkbi5zaXplIHx8ICdOL0EnLFxyXG4gICAgICBucG06IGNkbi5ucG0gfHwgJ04vQScsXHJcbiAgICAgIGRlc2M6IGNkbi5kZXNjIHx8ICcnLFxyXG4gICAgICBwZWVyczogY2RuLnBlZXJzIHx8IFtdXHJcbiAgICB9O1xyXG5cclxuICAgIHJlY2VudHMudW5zaGlmdChyZWNlbnRJdGVtKTtcclxuICAgIGlmIChyZWNlbnRzLmxlbmd0aCA+IDEwKSByZWNlbnRzLnBvcCgpO1xyXG4gICAgbG9jYWxTdG9yYWdlLnNldEl0ZW0oJ2Nkbl9yZWNlbnRzJywgSlNPTi5zdHJpbmdpZnkocmVjZW50cykpO1xyXG4gIH1cclxuXHJcbiAgZmluZENETkJ5TmFtZShuYW1lKSB7XHJcbiAgICBsZXQgZm91bmQgPSB0aGlzLmNkbkRhdGEuZmluZChjID0+IGMubmFtZSA9PT0gbmFtZSk7XHJcbiAgICBpZiAoZm91bmQpIHJldHVybiBmb3VuZDtcclxuXHJcbiAgICBmb3VuZCA9IHRoaXMuZ2V0Q3VzdG9tTGlicmFyaWVzKCkuZmluZChjID0+IGMubmFtZSA9PT0gbmFtZSk7XHJcbiAgICBpZiAoZm91bmQpIHJldHVybiBmb3VuZDtcclxuXHJcbiAgICBjb25zdCByZWNlbnRzID0gSlNPTi5wYXJzZShsb2NhbFN0b3JhZ2UuZ2V0SXRlbSgnY2RuX3JlY2VudHMnKSB8fCAnW10nKTtcclxuICAgIGZvdW5kID0gcmVjZW50cy5maW5kKGMgPT4gYy5uYW1lID09PSBuYW1lKTtcclxuICAgIGlmIChmb3VuZCkgcmV0dXJuIGZvdW5kO1xyXG5cclxuICAgIGZvdW5kID0gdGhpcy5vbmxpbmVSZXN1bHRzLmZpbmQoYyA9PiBjLm5hbWUgPT09IG5hbWUpO1xyXG4gICAgaWYgKGZvdW5kKSByZXR1cm4gZm91bmQ7XHJcblxyXG4gICAgcmV0dXJuIG51bGw7XHJcbiAgfVxyXG5cclxuICBpc0Nzc0ZpbGUodXJsKSB7XHJcbiAgICB0cnkge1xyXG4gICAgICBjb25zdCB1cmxPYmogPSBuZXcgVVJMKHVybCk7XHJcbiAgICAgIHJldHVybiAvXFwuY3NzKD86XFw/LiopPyQvaS50ZXN0KHVybE9iai5wYXRobmFtZSk7XHJcbiAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgIHJldHVybiAvXFwuY3NzKD86XFw/LiopPyQvaS50ZXN0KHVybCk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICByZW5kZXIoKSB7XHJcbiAgICB0aGlzLiRwYWdlLmlubmVySFRNTCA9IGBcclxuICAgICAgPHN0eWxlPlxyXG4gICAgICAgIDpyb290eyAtLXByaW1hcnlDb2xvcjp2YXIoLS1wcmltYXJ5LWNvbG9yKTsgLS1hY3RpdmVDb2xvcjp2YXIoLS1hY3RpdmUtY29sb3IpOyAtLXRleHRDb2xvcjp2YXIoLS10ZXh0LWNvbG9yKTsgLS1iYWNrZ3JvdW5kQ29sb3I6dmFyKC0tYmFja2dyb3VuZC1jb2xvcik7IC0tYm9yZGVyQ29sb3I6dmFyKC0tYm9yZGVyLWNvbG9yKTt9XHJcbiAgICAgICAgXHJcbiAgICAgICAgLnNjZG4td3JhcCB7IGRpc3BsYXk6IGZsZXg7IGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47IGhlaWdodDogMTAwJTsgYmFja2dyb3VuZDp2YXIoLS1iYWNrZ3JvdW5kQ29sb3IsICMyNDI0MjQpOyBjb2xvcjogdmFyKC0tdGV4dENvbG9yLCAjZjRmNGY0KTsgZm9udC1mYW1pbHk6IHNhbnMtc2VyaWY7IH1cclxuICAgICAgICAuc2Nkbi1oZWFkZXIgeyBwYWRkaW5nOiAxMnB4OyBiYWNrZ3JvdW5kOiB2YXIoLS1iYWNrZ3JvdW5kQ29sb3IsICMyNDI0MjQpOyBib3JkZXItYm90dG9tOiAxcHggc29saWQgdmFyKC0tYm9yZGVyQ29sb3IsICM0NDQ0NDQpOyB9XHJcbiAgICAgICAgLnNjZG4tdG9wLWJhciB7IGRpc3BsYXk6IGZsZXg7IGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjsgYWxpZ24taXRlbXM6IGNlbnRlcjsgbWFyZ2luLWJvdHRvbTogMTBweDsgfVxyXG4gICAgICAgIC5zY2RuLWJyYW5kIHsgZGlzcGxheTogZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZ2FwOiA1cHg7IGZvbnQtd2VpZ2h0OiBib2xkOyBmb250LXNpemU6IDEuMXJlbTsgfVxyXG4gICAgICAgIC5zY2RuLWxvZ28taW1nIHsgd2lkdGg6IDI1cHg7IGhlaWdodDogMjVweDsgfVxyXG4gICAgICAgIC5zY2RuLWJyYW5kLTIgeyBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDVweDsgZm9udC13ZWlnaHQ6IGJvbGQ7IGZvbnQtc2l6ZTogMXJlbTsgfVxyXG4gICAgICAgIC5zY2RuLWNvdW50LWJhZGdlIHtmb250LXNpemU6IDAuOHJlbTtiYWNrZ3JvdW5kOiB2YXIoLS1hY3RpdmVDb2xvciwgIzAwZGRhYSk7Y29sb3I6IHZhcigtLXRleHRDb2xvciwgI2Y0ZjRmNCk7cGFkZGluZzogMnB4IDEwcHg7Ym9yZGVyLXJhZGl1czogMTBweDt9XHJcbiAgICAgICAgLnNjZG4tYnJhbmQtMiAuc2Nkbi1idG4tYWN0aW9uLnNjZG4tYWN0aXZlOmhvdmVyIHsgdHJhbnNmb3JtOiByb3RhdGUoMzBkZWcpIHNjYWxlKDEuMSl9XHJcblxyXG4gICAgICAgIC5zY2RuLXNlYXJjaC1jb250YWluZXIgeyBwb3NpdGlvbjogcmVsYXRpdmU7IG1hcmdpbi1ib3R0b206IDEwcHg7IH1cclxuICAgICAgICAuc2Nkbi1zZWFyY2gtaW5wdXQgeyB3aWR0aDogMTAwJTsgcGFkZGluZzogMTBweDsgYm9yZGVyLXJhZGl1czogMTVweDsgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyQ29sb3IsICM0NDQ0NDQpOyBiYWNrZ3JvdW5kOiB2YXIoLS1iYWNrZ3JvdW5kQ29sb3IsICMyNDI0MjQpOyBjb2xvcjogdmFyKC0tdGV4dENvbG9yLCAjZjRmNGY0KTsgb3V0bGluZTogbm9uZTsgfVxyXG4gICAgICAgIC5zY2RuLXNlYXJjaC1pbnB1dDpmb2N1cywgLnNjZG4tc2VhcmNoLWlucHV0OmhvdmVyIHtib3JkZXItY29sb3I6IHZhcigtLWFjdGl2ZUNvbG9yLCAjMDBkZGFhKTsgb3V0bGluZTogbm9uZTt9XHJcbiAgICAgICAgLnNjZG4tY2F0LXJvdyB7IGRpc3BsYXk6IGZsZXg7IGdhcDogNnB4OyBvdmVyZmxvdy14OiBhdXRvOyBzY3JvbGxiYXItd2lkdGg6IG5vbmU7IHBhZGRpbmctYm90dG9tOiA0cHg7IH1cclxuICAgICAgICAuc2Nkbi1jYXQtcm93Ojotd2Via2l0LXNjcm9sbGJhciB7IGRpc3BsYXk6IG5vbmU7IH1cclxuICAgICAgICAuc2Nkbi1jYXQtY2hpcCB7cGFkZGluZzogNXB4IDEycHg7Ym9yZGVyLXJhZGl1czogMTBweDsgZm9udC13ZWlnaHQ6IGJvbGQ7IGJhY2tncm91bmQ6IHZhcigtLWJhY2tncm91bmRDb2xvciwgIzI0MjQyNCk7Zm9udC1zaXplOiAwLjc1cmVtO2JvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlckNvbG9yLCAjNDQ0NDQ0KTt3aGl0ZS1zcGFjZTogbm93cmFwO2N1cnNvcjogcG9pbnRlcjtjb2xvcjogdmFyKC0tdGV4dENvbG9yLCAjZjRmNGY0KTt9XHJcbiAgICAgICAgLnNjZG4tY2F0LWNoaXAuc2Nkbi1hY3RpdmUsIC5zY2RuLWNhdC1jaGlwOmhvdmVyIHsgYmFja2dyb3VuZDogdmFyKC0tYWN0aXZlQ29sb3IsICMwMGRkYWEpO31cclxuXHJcbiAgICAgICAgLnNjZG4tY29udGVudCB7IGZsZXg6IDE7IG92ZXJmbG93LXk6IGF1dG87IHBhZGRpbmc6IDEycHg7IH1cclxuICAgICAgICAuc2Nkbi1zZWN0aW9uLXRpdGxlIHsgZm9udC1zaXplOiAwLjdyZW07IGNvbG9yOiB2YXIoLS1hY3RpdmVDb2xvciwgIzAwZGRhYSk7IHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7IG1hcmdpbjogMTVweCAwIDhweCAwOyBsZXR0ZXItc3BhY2luZzogMXB4OyBmb250LXdlaWdodDogYm9sZDsgfVxyXG5cclxuICAgICAgICAuc2Nkbi1sb2FkZXItZGl2IHsgZGlzcGxheTogZmxleDsganVzdGlmeS1jb250ZW50OiBjZW50ZXI7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IG1hcmdpbjogMTVweCAwOyB9XHJcbiAgICAgICAgLnNjZG4tbG9hZGVyIHtmaWxsOiB2YXIoLS1hY3RpdmVDb2xvciwgIzAwZGRhYSk7IHdpZHRoOiAzMnB4OyBoZWlnaHQ6IDMycHg7IHRyYW5zZm9ybS1vcmlnaW46Y2VudGVyO2FuaW1hdGlvbjpjZG5fbG9hZGluZyAuNzVzIHN0ZXAtZW5kIGluZmluaXRlO31cclxuICAgICAgICBAa2V5ZnJhbWVzIGNkbl9sb2FkaW5nezguMyV7dHJhbnNmb3JtOnJvdGF0ZSgzMGRlZyl9MTYuNiV7dHJhbnNmb3JtOnJvdGF0ZSg2MGRlZyl9MjUle3RyYW5zZm9ybTpyb3RhdGUoOTBkZWcpfTMzLjMle3RyYW5zZm9ybTpyb3RhdGUoMTIwZGVnKX00MS42JXt0cmFuc2Zvcm06cm90YXRlKDE1MGRlZyl9NTAle3RyYW5zZm9ybTpyb3RhdGUoMTgwZGVnKX01OC4zJXt0cmFuc2Zvcm06cm90YXRlKDIxMGRlZyl9NjYuNiV7dHJhbnNmb3JtOnJvdGF0ZSgyNDBkZWcpfTc1JXt0cmFuc2Zvcm06cm90YXRlKDI3MGRlZyl9ODMuMyV7dHJhbnNmb3JtOnJvdGF0ZSgzMDBkZWcpfTkxLjYle3RyYW5zZm9ybTpyb3RhdGUoMzMwZGVnKX0xMDAle3RyYW5zZm9ybTpyb3RhdGUoMzYwZGVnKX19XHJcblxyXG4gICAgICAgIC5zY2RuLWNhcmQgeyBiYWNrZ3JvdW5kOiB2YXIoLS1iYWNrZ3JvdW5kQ29sb3IsICMyNDI0MjQpOyBib3JkZXItcmFkaXVzOiAyMHB4OyBwYWRkaW5nOiAxMnB4OyBtYXJnaW4tYm90dG9tOiAxMHB4OyBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXJDb2xvciwgIzQ0NDQ0NCk7IHRyYW5zaXRpb246IDAuMnM7IH1cclxuICAgICAgICAuc2Nkbi1jYXJkOmhvdmVyIHsgYm9yZGVyLWNvbG9yOiB2YXIoLS1hY3RpdmVDb2xvciwgIzAwZGRhYSk7IH1cclxuICAgICAgICAuc2Nkbi1jYXJkLW1haW4geyBkaXNwbGF5OiBmbGV4OyBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47IGFsaWduLWl0ZW1zOiBmbGV4LXN0YXJ0OyB9XHJcbiAgICAgICAgLnNjZG4tY2FyZC1saWIgeyBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogZmxleC1zdGFydDsgZ2FwOiAxMnB4OyB9XHJcbiAgICAgICAgLnNjZG4tY2FyZC1pY29uLWJveCB7IHdpZHRoOiA0MHB4OyBoZWlnaHQ6IDQwcHg7IGJvcmRlci1yYWRpdXM6IDEwcHg7IGRpc3BsYXk6IGZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGp1c3RpZnktY29udGVudDogY2VudGVyOyBvdmVyZmxvdzogaGlkZGVuOyBwb3NpdGlvbjogcmVsYXRpdmU7IGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlckNvbG9yLCAjNDQ0NDQ0KTsgfVxyXG4gICAgICAgIC5zY2RuLWNhcmQtaW1nIHsgd2lkdGg6IDI0cHg7IGhlaWdodDogMjRweDsgb2JqZWN0LWZpdDogY29udGFpbjsgei1pbmRleDogMjsgfVxyXG4gICAgICAgIC5zY2RuLWNhcmQtZmFsbGJhY2sgeyBwb3NpdGlvbjogYWJzb2x1dGU7IGZvbnQtd2VpZ2h0OiBib2xkOyBmb250LXNpemU6IDEuNXJlbTsgY29sb3I6IHZhcigtLWFjdGl2ZUNvbG9yLCAjMDBkZGFhKTsgei1pbmRleDogMTsgfVxyXG4gICAgICAgIFxyXG4gICAgICAgIC5zY2RuLWNhcmQtbmFtZS13cmFwcGVyIHsgZGlzcGxheTogZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZ2FwOiA2cHg7IH1cclxuICAgICAgICAuc2Nkbi1jYXJkLW5hbWUgeyBmb250LXdlaWdodDogNjAwOyBmb250LXNpemU6IDAuOTVyZW07IH1cclxuICAgICAgICAuc2Nkbi1jYXJkLXNpemUtYmFkZ2UgeyBmb250LXNpemU6IDAuNjVyZW07IGJhY2tncm91bmQ6IHZhcigtLWJhY2tncm91bmRDb2xvciwgIzI0MjQyNCk7IHBhZGRpbmc6IDFweCA0cHg7IGJvcmRlci1yYWRpdXM6IDNweDsgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyQ29sb3IsICM0NDQ0NDQpOyBjb2xvcjogdmFyKC0tdGV4dENvbG9yLCAjZjRmNGY0KTsgfVxyXG4gICAgICAgIC5zY2RuLWNhcmQtc3ViIHsgZm9udC1zaXplOiAwLjdyZW07IG9wYWNpdHk6IDAuNjsgbWFyZ2luLXRvcDogMnB4OyB9XHJcbiAgICAgICAgXHJcbiAgICAgICAgLnNjZG4tY2FyZC1hY3Rpb25zIHsgZGlzcGxheTogZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsganVzdGlmeS1jb250ZW50OmZsZXgtZW5mOyBnYXA6IDRweDt3aWR0aDogMTIwcHg7IH1cclxuICAgICAgICAuc2Nkbi1idG4tYWN0aW9uIHsgYmFja2dyb3VuZDogbm9uZTsgYm9yZGVyOiBub25lOyBjb2xvcjogdmFyKC0tdGV4dENvbG9yLCAjZjRmNGY0KTsgcGFkZGluZzogM3B4OyBjdXJzb3I6IHBvaW50ZXI7IG9wYWNpdHk6IDAuNDsgd2lkdGg6IDI4cHg7IGhlaWdodDogMjhweDsgZGlzcGxheTogZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsganVzdGlmeS1jb250ZW50OiBjZW50ZXI7IH1cclxuICAgICAgICAuc2Nkbi1idG4tYWN0aW9uLnNjZG4tYWN0aXZlIHsgb3BhY2l0eTogMTsgY29sb3I6IHZhcigtLWFjdGl2ZUNvbG9yLCAjMDBkZGFhKTsgfVxyXG4gICAgICAgIC5zY2RuLWNhcmQtYWN0aW9ucyAuc2Nkbi1idG4tYWN0aW9uOmhvdmVyIHtzY2FsZTogMS4xO31cclxuICAgICAgICAuc2Nkbi1jYXJkLWFjdGlvbnMgLnNjZG4tYnRuLWFjdGlvbiBzdmcgeyB3aWR0aDogMTZweDsgaGVpZ2h0OiAxNnB4OyB9XHJcbiAgICAgICAgLnNjZG4tdmVyLXNlbGVjdCB7LXdlYmtpdC1hcHBlYXJhbmNlOiBub25lOyBhcHBlYXJhbmNlOiBub25lIDsgd2lkdGg6MTAwJTsgYmFja2dyb3VuZDogdmFyKC0tYmFja2dyb3VuZENvbG9yLCAjMjQyNDI0KTsgY29sb3I6IHZhcigtLXRleHRDb2xvciwgI2Y0ZjRmNCk7IGhlaWdodDogZml0LWNvbnRlbnQ7IGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlckNvbG9yLCAjNDQ0NDQ0KTsgZm9udC1zaXplOiAwLjdyZW07IHBhZGRpbmc6IDNweCA4cHg7IGJvcmRlci1yYWRpdXM6IDVweDsgfVxyXG4gICAgICAgIC5zY2RuLXZlci1zZWxlY3Q6Zm9jdXMsIC5zY2RuLXZlci1zZWxlY3Q6YWN0aXZlIHtib3JkZXItY29sb3I6IHZhcigtLWFjdGl2ZUNvbG9yLCAjMDBkZGFhKTt9XHJcbiAgICAgICAgXHJcbiAgICAgICAgLnNjZG4tY2FyZC1mb290ZXIgeyBkaXNwbGF5OiBmbGV4OyBmbGV4LXdyYXA6IHdyYXA7IGp1c3RpZnktY29udGVudDogc3BhY2UtZXZlbmx5OyBtYXJnaW4tdG9wOiAxMHB4OyBib3JkZXItdG9wOiAxcHggc29saWQgdmFyKC0tYm9yZGVyQ29sb3IsICM0NDQ0NDQpOyBwYWRkaW5nLXRvcDogMTBweDsgfVxyXG4gICAgICAgIC5zY2RuLWJhZGdlIHsgcGFkZGluZzogNHB4IDhweDsgZm9udC1zaXplOiAwLjdyZW07IGJvcmRlci1yYWRpdXM6IDEwcHg7IGJhY2tncm91bmQ6IHZhcigtLWJhY2tncm91bmRDb2xvciwgIzI0MjQyNCk7IGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlckNvbG9yLCAjNDQ0NDQ0KTsgY29sb3I6IHZhcigtLXRleHRDb2xvciwgI2Y0ZjRmNCk7IHRleHQtZGVjb3JhdGlvbjogbm9uZTsgZGlzcGxheTogZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZ2FwOiA0cHg7IGN1cnNvcjogcG9pbnRlcjsgfVxyXG4gICAgICAgIC5zY2RuLWJhZGdlLnNjZG4tcHJpbWFyeSB7IGJvcmRlci1jb2xvcjogdmFyKC0tYWN0aXZlQ29sb3IsICMwMGRkYWEpOyBjb2xvcjogdmFyKC0tYWN0aXZlQ29sb3IsICMwMGRkYWEpOyBmb250LXdlaWdodDogYm9sZDsgfVxyXG4gICAgICAgIC5zY2RuLWNhcmQtZm9vdGVyIC5zY2RuLWJhZGdlOmhvdmVyIHtzY2FsZTogMS4xO31cclxuICAgICAgICAjc2Nkbi1zYXZlLWN1c3RvbS1idG4uc2Nkbi1iYWRnZTpob3ZlciB7c2NhbGU6IDEuMDU7fVxyXG4gICAgICAgIC5zY2RuLWJhZGdlIHN2ZyB7IHdpZHRoOiAxMnB4OyBoZWlnaHQ6IDEycHg7IH1cclxuXHJcbiAgICAgICAgLnNjZG4tcGVlci10aXAgeyBmb250LXNpemU6IDAuN3JlbTsgY29sb3I6IHZhcigtLWFjdGl2ZUNvbG9yLCAjMDBkZGFhKTsgb3BhY2l0eTogMC44OyBtYXJnaW4tdG9wOiA1cHg7IGRpc3BsYXk6IGZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGdhcDogNHB4OyB9XHJcblxyXG4gICAgICAgIC5zY2RuLWN1c3RvbS1pbnB1dCB7IGJhY2tncm91bmQ6IHZhcigtLWJhY2tncm91bmRDb2xvciwgIzI0MjQyNCk7IGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlckNvbG9yLCAjNDQ0NDQ0KTsgY29sb3I6IHZhcigtLXRleHRDb2xvciwgI2Y0ZjRmNCk7IHBhZGRpbmc6IDhweDsgYm9yZGVyLXJhZGl1czogMTBweDsgZm9udC1zaXplOiAwLjhyZW07IHdpZHRoOiAxMDAlOyBvdXRsaW5lOiBub25lOyB9XHJcbiAgICAgICAgLnNjZG4tY3VzdG9tLWlucHV0OmZvY3VzIHsgYm9yZGVyLWNvbG9yOiB2YXIoLS1hY3RpdmVDb2xvciwgIzAwZGRhYSk7IH1cclxuXHJcbiAgICAgICAgLnNjZG4tYnVuZGxlLWZhYiB7IHBvc2l0aW9uOiBmaXhlZDsgYm90dG9tOiAyMHB4OyByaWdodDogMjBweDsgYmFja2dyb3VuZDogdmFyKC0tYWN0aXZlQ29sb3IsICMwMGRkYWEpOyBjb2xvcjp2YXIoLS10ZXh0Q29sb3IsICNmNGY0ZjQpOyB3aWR0aDogNTVweDsgaGVpZ2h0OiA1NXB4OyBib3JkZXItcmFkaXVzOiAyMHB4OyBkaXNwbGF5OiBub25lOyBhbGlnbi1pdGVtczogY2VudGVyOyBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjsgYm94LXNoYWRvdzogMCA0cHggMTJweCByZ2JhKDAsMCwwLDAuNCk7IGJvcmRlcjogbm9uZTsgei1pbmRleDogOTk7IGN1cnNvcjogcG9pbnRlcjsgfVxyXG4gICAgICAgIC5zY2RuLWJ1bmRsZS1mYWIuc2Nkbi1zaG93IHsgZGlzcGxheTogZmxleDsgfVxyXG4gICAgICAgIC5zY2RuLWJ1bmRsZS1mYWIgc3ZnIHsgd2lkdGg6IDM1cHg7IGhlaWdodDogMzVweDsgfVxyXG5cclxuICAgICAgICAuc2Nkbi1tb2RhbCB7IGRpc3BsYXk6IG5vbmU7IHBvc2l0aW9uOiBmaXhlZDsgaW5zZXQ6IDA7IGJhY2tncm91bmQ6IHJnYmEoMCwwLDAsMC44KTsgei1pbmRleDogMTAwMDsgYWxpZ24taXRlbXM6IGNlbnRlcjsganVzdGlmeS1jb250ZW50OiBjZW50ZXI7IHBhZGRpbmc6IDIwcHg7IH1cclxuICAgICAgICAuc2Nkbi1tb2RhbC5zY2RuLXNob3cgeyBkaXNwbGF5OiBmbGV4OyB9XHJcbiAgICAgICAgLnNjZG4tbW9kYWwtYm94IHsgYmFja2dyb3VuZDogdmFyKC0tYmFja2dyb3VuZENvbG9yLCAjMjQyNDI0KTsgd2lkdGg6IDEwMCU7IG1heC13aWR0aDogNDAwcHg7IHBhZGRpbmc6IDIwcHg7IGJvcmRlci1yYWRpdXM6IDIwcHg7IGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlckNvbG9yLCAjNDQ0NDQ0KTsgfVxyXG4gICAgICAgIC5zY2RuLW1vZGFsLWNvZGUgeyBiYWNrZ3JvdW5kOiB2YXIoLS1iYWNrZ3JvdW5kQ29sb3IsICMyNDI0MjQpOyBwYWRkaW5nOiAxMnB4OyBib3JkZXItcmFkaXVzOiAxMHB4OyBmb250LWZhbWlseTogbW9ub3NwYWNlOyBmb250LXNpemU6IDAuNzVyZW07IGNvbG9yOnZhcigtLWFjdGl2ZUNvbG9yLCAjMDBkZGFhKTsgb3ZlcmZsb3c6IGF1dG87IG1hcmdpbjogMTVweCAwOyB3aGl0ZS1zcGFjZTogcHJlLXdyYXA7IHdvcmQtYnJlYWs6IGJyZWFrLWFsbDsgbWF4LWhlaWdodDogMjUwcHg7IGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWFjdGl2ZUNvbG9yLCAjMDBkZGFhKTsgfVxyXG4gICAgICA8L3N0eWxlPlxyXG5cclxuICAgICAgPGRpdiBjbGFzcz1cInNjZG4td3JhcFwiPlxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJzY2RuLWhlYWRlclwiPlxyXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNjZG4tdG9wLWJhclwiPlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic2Nkbi1icmFuZFwiPlxyXG4gICAgICAgICAgICAgIDxpbWcgc3JjPVwiJHt0aGlzLmJhc2VVcmx9aWNvbi5wbmdcIiBjbGFzcz1cInNjZG4tbG9nby1pbWdcIiBvbmVycm9yPVwidGhpcy5zdHlsZS5kaXNwbGF5PSdub25lJ1wiPiBTZWxlY3RDRE5cclxuICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzY2RuLWJyYW5kLTJcIj5DRE5zIDxzcGFuIGNsYXNzPVwic2Nkbi1jb3VudC1iYWRnZVwiIGlkPVwic2Nkbi1jb3VudFwiPiR7dGhpcy5jZG5EYXRhLmxlbmd0aH08L3NwYW4+XHJcbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInNjZG4tYnRuLWFjdGlvbiBzY2RuLWFjdGl2ZVwiIGlkPVwic2Nkbi1jbG9zZVwiPiR7dGhpcy5pY29ucy5jbG9zZX08L2J1dHRvbj5cclxuICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzY2RuLXNlYXJjaC1jb250YWluZXJcIj5cclxuICAgICAgICAgICAgPGlucHV0IHR5cGU9XCJzZWFyY2hcIiBjbGFzcz1cInNjZG4tc2VhcmNoLWlucHV0XCIgaWQ9XCJzY2RuLXNlYXJjaFwiIHBsYWNlaG9sZGVyPVwiU2VhcmNoIGN1cmF0ZWQsIGN1c3RvbSBvciBjZG5qcy4uLlwiIGF1dG9jb21wbGV0ZT1cIm9mZlwiPlxyXG4gICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2Nkbi1jYXQtcm93XCIgaWQ9XCJzY2RuLWNhdC1yb3dcIj48L2Rpdj5cclxuICAgICAgICA8L2Rpdj5cclxuXHJcbiAgICAgICAgPGRpdiBjbGFzcz1cInNjZG4tY29udGVudFwiPlxyXG4gICAgICAgICAgPGRpdiBpZD1cInNjZG4tY3VyYXRlZC1zZWN0aW9uXCI+XHJcbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzY2RuLXNlY3Rpb24tdGl0bGVcIj5DdXJhdGVkIFBhY2thZ2VzPC9kaXY+XHJcbiAgICAgICAgICAgIDxkaXYgaWQ9XCJzY2RuLWN1cmF0ZWQtbGlzdFwiPjwvZGl2PlxyXG4gICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICBcclxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzY2RuLWxvYWRlci1kaXZcIiBpZD1cInNjZG4tbG9hZGVyLWRpdlwiIHN0eWxlPVwiZGlzcGxheTpub25lO1wiPiR7dGhpcy5pY29ucy5zY2RiTG9hZGVyfTwvZGl2PlxyXG5cclxuICAgICAgICAgIDxkaXYgaWQ9XCJzY2RuLW9ubGluZS1zZWN0aW9uXCIgc3R5bGU9XCJkaXNwbGF5Om5vbmVcIj5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInNjZG4tc2VjdGlvbi10aXRsZVwiPkdsb2JhbCByZXN1bHRzIChjZG5qcyk8L2Rpdj5cclxuICAgICAgICAgICAgPGRpdiBpZD1cInNjZG4tb25saW5lLWxpc3RcIj48L2Rpdj5cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgICA8YnV0dG9uIGNsYXNzPVwic2Nkbi1idW5kbGUtZmFiXCIgaWQ9XCJzY2RuLWJ1bmRsZS1idG5cIj4ke3RoaXMuaWNvbnMuYm94fTwvYnV0dG9uPlxyXG5cclxuICAgICAgICA8ZGl2IGNsYXNzPVwic2Nkbi1tb2RhbFwiIGlkPVwic2Nkbi1tb2RhbFwiPlxyXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNjZG4tbW9kYWwtYm94XCI+XHJcbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzY2RuLWJyYW5kXCI+SFRNTCBCdW5kbGU8L2Rpdj5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInNjZG4tbW9kYWwtY29kZVwiIGlkPVwic2Nkbi1tb2RhbC1jb2RlXCI+PC9kaXY+XHJcbiAgICAgICAgICAgIDxkaXYgc3R5bGU9XCJkaXNwbGF5OmZsZXg7IGdhcDoxMHB4OyBqdXN0aWZ5LWNvbnRlbnQ6IGZsZXgtZW5kO1wiPlxyXG4gICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJzY2RuLWJhZGdlXCIgaWQ9XCJzY2RuLW1vZGFsLWNsb3NlXCI+Q2xvc2U8L2J1dHRvbj5cclxuICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwic2Nkbi1iYWRnZSBzY2RuLXByaW1hcnlcIiBpZD1cInNjZG4tbW9kYWwtY29weVwiPkNvcHkgQ29kZTwvYnV0dG9uPlxyXG4gICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDwvZGl2PlxyXG4gICAgICA8L2Rpdj5cclxuICAgIGA7XHJcblxyXG4gICAgdGhpcy5zZXR1cEV2ZW50cygpO1xyXG4gICAgdGhpcy5yZW5kZXJDYXRzKCk7XHJcbiAgICB0aGlzLnVwZGF0ZUdyaWQoKTtcclxuICB9XHJcblxyXG4gIHNldHVwRXZlbnRzKCkge1xyXG4gICAgbGV0IGRlYm91bmNlVGltZW91dDtcclxuICAgIHRoaXMuJHBhZ2UucXVlcnlTZWxlY3RvcignI3NjZG4tc2VhcmNoJykub25pbnB1dCA9IChlKSA9PiB7XHJcbiAgICAgIGNvbnN0IHZhbCA9IGUudGFyZ2V0LnZhbHVlO1xyXG4gICAgICB0aGlzLnVwZGF0ZUdyaWQodmFsKTtcclxuXHJcbiAgICAgIGNsZWFyVGltZW91dChkZWJvdW5jZVRpbWVvdXQpO1xyXG4gICAgICBkZWJvdW5jZVRpbWVvdXQgPSBzZXRUaW1lb3V0KCgpID0+IHtcclxuICAgICAgICBpZiAodmFsLmxlbmd0aCA+IDIpIHtcclxuICAgICAgICAgIHRoaXMuZmV0Y2hPbmxpbmUodmFsKTtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgdGhpcy4kcGFnZS5xdWVyeVNlbGVjdG9yKCcjc2Nkbi1vbmxpbmUtc2VjdGlvbicpLnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XHJcbiAgICAgICAgICB0aGlzLiRwYWdlLnF1ZXJ5U2VsZWN0b3IoJyNzY2RuLWxvYWRlci1kaXYnKS5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xyXG4gICAgICAgIH1cclxuICAgICAgfSwgNDUwKTtcclxuICAgIH07XHJcblxyXG4gICAgdGhpcy4kcGFnZS5xdWVyeVNlbGVjdG9yKCcjc2Nkbi1jbG9zZScpLm9uY2xpY2sgPSAoKSA9PiB0aGlzLiRwYWdlLmhpZGUoKTtcclxuICAgIHRoaXMuJHBhZ2UucXVlcnlTZWxlY3RvcignI3NjZG4tYnVuZGxlLWJ0bicpLm9uY2xpY2sgPSAoKSA9PiB0aGlzLnNob3dCdW5kbGUoKTtcclxuICAgIHRoaXMuJHBhZ2UucXVlcnlTZWxlY3RvcignI3NjZG4tbW9kYWwtY2xvc2UnKS5vbmNsaWNrID0gKCkgPT4gdGhpcy4kcGFnZS5xdWVyeVNlbGVjdG9yKCcjc2Nkbi1tb2RhbCcpLmNsYXNzTGlzdC5yZW1vdmUoJ3NjZG4tc2hvdycpO1xyXG4gICAgdGhpcy4kcGFnZS5xdWVyeVNlbGVjdG9yKCcjc2Nkbi1tb2RhbC1jb3B5Jykub25jbGljayA9ICgpID0+IHtcclxuICAgICAgdGhpcy5jb3B5KHRoaXMuJHBhZ2UucXVlcnlTZWxlY3RvcignI3NjZG4tbW9kYWwtY29kZScpLnRleHRDb250ZW50KTtcclxuICAgICAgdGhpcy4kcGFnZS5xdWVyeVNlbGVjdG9yKCcjc2Nkbi1tb2RhbCcpLmNsYXNzTGlzdC5yZW1vdmUoJ3NjZG4tc2hvdycpO1xyXG4gICAgfTtcclxuICB9XHJcblxyXG4gIGFzeW5jIGZldGNoT25saW5lKHEpIHtcclxuICAgIGNvbnN0IGxvYWRlciA9IHRoaXMuJHBhZ2UucXVlcnlTZWxlY3RvcignI3NjZG4tbG9hZGVyLWRpdicpO1xyXG4gICAgaWYgKGxvYWRlcikgbG9hZGVyLnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snO1xyXG5cclxuICAgIGlmICghbmF2aWdhdG9yLm9uTGluZSkge1xyXG4gICAgICBpZiAobG9hZGVyKSBsb2FkZXIuc3R5bGUuZGlzcGxheSA9ICdub25lJztcclxuICAgICAgd2luZG93LnRvYXN0KFwiWW91IGFyZSBjdXJyZW50bHkgb2ZmbGluZS4gT25saW5lIHNlYXJjaCBpcyBkaXNhYmxlZC5cIik7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuXHJcbiAgICB0cnkge1xyXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChgaHR0cHM6Ly9hcGkuY2RuanMuY29tL2xpYnJhcmllcz9zZWFyY2g9JHtlbmNvZGVVUklDb21wb25lbnQocSl9JmZpZWxkcz12ZXJzaW9uLGRlc2NyaXB0aW9uYCk7XHJcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCByZXMuanNvbigpO1xyXG5cclxuICAgICAgdGhpcy5vbmxpbmVSZXN1bHRzID0gKGRhdGEucmVzdWx0cyB8fCBbXSkuc2xpY2UoMCwgMTApLm1hcChpdGVtID0+IHtcclxuICAgICAgICByZXR1cm4ge1xyXG4gICAgICAgICAgbmFtZTogaXRlbS5uYW1lLFxyXG4gICAgICAgICAgY2F0ZWdvcnk6IFwiY2RuanNcIixcclxuICAgICAgICAgIHZlcnNpb25zOiBbXCJsYXRlc3RcIl0sXHJcbiAgICAgICAgICB1cmw6IGl0ZW0ubGF0ZXN0LFxyXG4gICAgICAgICAgc2NyaXB0OiBpdGVtLmxhdGVzdC5lbmRzV2l0aCgnLmNzcycpXHJcbiAgICAgICAgICAgID8gYDxsaW5rIHJlbD1cInN0eWxlc2hlZXRcIiBocmVmPVwiJHtpdGVtLmxhdGVzdH1cIj5gXHJcbiAgICAgICAgICAgIDogYDxzY3JpcHQgc3JjPVwiJHtpdGVtLmxhdGVzdH1cIj48L3NjcmlwdD5gLFxyXG4gICAgICAgICAgZG9jczogYGh0dHBzOi8vY2RuanMuY29tL2xpYnJhcmllcy8ke2l0ZW0ubmFtZX1gLFxyXG4gICAgICAgICAgbG9nb1VybDogXCJcIixcclxuICAgICAgICAgIHNpemU6IFwiRHluYW1pY1wiLFxyXG4gICAgICAgICAgbnBtOiBgbnBtIGluc3RhbGwgJHtpdGVtLm5hbWV9YCxcclxuICAgICAgICAgIGRlc2M6IGl0ZW0uZGVzY3JpcHRpb24gfHwgXCJFeHRlcm5hbCBsaWJyYXJ5IGZyb20gY2RuanMgaW5kZXguXCIsXHJcbiAgICAgICAgICBwZWVyczogW11cclxuICAgICAgICB9O1xyXG4gICAgICB9KTtcclxuXHJcbiAgICAgIHRoaXMudXBkYXRlT25saW5lR3JpZCgpO1xyXG4gICAgfSBjYXRjaCAoZSkge1xyXG4gICAgICBjb25zb2xlLmVycm9yKFwiQVBJIEZldGNoIEVycm9yOiBcIiwgZSk7XHJcbiAgICB9IGZpbmFsbHkge1xyXG4gICAgICBpZiAobG9hZGVyKSBsb2FkZXIuc3R5bGUuZGlzcGxheSA9ICdub25lJztcclxuICAgIH1cclxuICB9XHJcblxyXG4gIGFzeW5jIGxvYWRDZG5qc1ZlcnNpb25zKG5hbWUsIHNlbGVjdEVsKSB7XHJcbiAgICBpZiAoc2VsZWN0RWwuZGF0YXNldC5sb2FkZWQgPT09ICd0cnVlJykgcmV0dXJuO1xyXG4gICAgc2VsZWN0RWwuZGlzYWJsZWQgPSB0cnVlO1xyXG4gICAgY29uc3QgZmFsbGJhY2tIVE1MID0gc2VsZWN0RWwuaW5uZXJIVE1MO1xyXG4gICAgc2VsZWN0RWwuaW5uZXJIVE1MID0gJzxvcHRpb24+TG9hZGluZy4uLjwvb3B0aW9uPic7XHJcblxyXG4gICAgdHJ5IHtcclxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goYGh0dHBzOi8vYXBpLmNkbmpzLmNvbS9saWJyYXJpZXMvJHtlbmNvZGVVUklDb21wb25lbnQobmFtZSl9P2ZpZWxkcz12ZXJzaW9uc2ApO1xyXG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgcmVzLmpzb24oKTtcclxuICAgICAgaWYgKGRhdGEgJiYgZGF0YS52ZXJzaW9ucyAmJiBkYXRhLnZlcnNpb25zLmxlbmd0aCkge1xyXG4gICAgICAgIHNlbGVjdEVsLmlubmVySFRNTCA9IGRhdGEudmVyc2lvbnMuc2xpY2UoMCwgMTUpLm1hcCh2ID0+IGA8b3B0aW9uIHZhbHVlPVwiJHt2fVwiPiR7dn08L29wdGlvbj5gKS5qb2luKCcnKTtcclxuICAgICAgICBzZWxlY3RFbC5kYXRhc2V0LmxvYWRlZCA9ICd0cnVlJztcclxuICAgICAgICB0aGlzLmNkblZlcnNpb25zW25hbWVdID0gc2VsZWN0RWwudmFsdWU7XHJcbiAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgc2VsZWN0RWwuaW5uZXJIVE1MID0gZmFsbGJhY2tIVE1MO1xyXG4gICAgICB9XHJcbiAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgIGNvbnNvbGUuZXJyb3IoXCJGYWlsZWQgdG8gZmV0Y2ggbGlicmFyeSB2ZXJzaW9uczogXCIsIGUpO1xyXG4gICAgICBzZWxlY3RFbC5pbm5lckhUTUwgPSBmYWxsYmFja0hUTUw7XHJcbiAgICB9IGZpbmFsbHkge1xyXG4gICAgICBzZWxlY3RFbC5kaXNhYmxlZCA9IGZhbHNlO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgcmVuZGVyQ2F0cygpIHtcclxuICAgIGNvbnN0IGRlZmF1bHRDYXRzID0gWydBbGwnLCAnRmF2b3JpdGVzJywgJ1JlY2VudHMnLCAnQ3VzdG9tJ107XHJcbiAgICBjb25zdCBjdXJhdGVkQ2F0cyA9IFsuLi5uZXcgU2V0KHRoaXMuY2RuRGF0YS5tYXAoYyA9PiBjLmNhdGVnb3J5KSldO1xyXG4gICAgY29uc3QgY2F0cyA9IFsuLi5kZWZhdWx0Q2F0cywgLi4uY3VyYXRlZENhdHNdO1xyXG5cclxuICAgIGNvbnN0IHJvdyA9IHRoaXMuJHBhZ2UucXVlcnlTZWxlY3RvcignI3NjZG4tY2F0LXJvdycpO1xyXG4gICAgcm93LmlubmVySFRNTCA9IGNhdHMubWFwKGMgPT4gYDxkaXYgY2xhc3M9XCJzY2RuLWNhdC1jaGlwICR7dGhpcy5jdXJyZW50Q2F0ID09PSBjID8gJ3NjZG4tYWN0aXZlJyA6ICcnfVwiIGRhdGEtY2F0PVwiJHtjfVwiPiR7Y308L2Rpdj5gKS5qb2luKCcnKTtcclxuXHJcbiAgICByb3cucXVlcnlTZWxlY3RvckFsbCgnLnNjZG4tY2F0LWNoaXAnKS5mb3JFYWNoKGMgPT4gYy5vbmNsaWNrID0gKCkgPT4ge1xyXG4gICAgICB0aGlzLmN1cnJlbnRDYXQgPSBjLmRhdGFzZXQuY2F0O1xyXG4gICAgICB0aGlzLnJlbmRlckNhdHMoKTtcclxuICAgICAgdGhpcy51cGRhdGVHcmlkKHRoaXMuJHBhZ2UucXVlcnlTZWxlY3RvcignI3NjZG4tc2VhcmNoJykudmFsdWUpO1xyXG4gICAgfSk7XHJcbiAgfVxyXG5cclxuICBjcmVhdGVDYXJkKGNkbiwgaXNPbmxpbmUgPSBmYWxzZSkge1xyXG4gICAgY29uc3QgaXNGID0gdGhpcy5mYXZvcml0ZXMuaW5jbHVkZXMoY2RuLm5hbWUpO1xyXG4gICAgY29uc3QgaXNTID0gdGhpcy5zZWxlY3RlZC5pbmNsdWRlcyhjZG4ubmFtZSk7XHJcbiAgICBjb25zdCB2ZXIgPSB0aGlzLmNkblZlcnNpb25zW2Nkbi5uYW1lXSB8fCBjZG4udmVyc2lvbnNbMF07XHJcblxyXG4gICAgbGV0IGRlbGV0ZUJ0biA9ICcnO1xyXG4gICAgaWYgKGNkbi5jYXRlZ29yeSA9PT0gJ0N1c3RvbScpIHtcclxuICAgICAgZGVsZXRlQnRuID0gYFxyXG4gICAgICAgIDxidXR0b24gY2xhc3M9XCJzY2RuLWJ0bi1hY3Rpb24gc2Nkbi1kZWwtY3VzdG9tLXRyaWdnZXJcIiBkYXRhLW5hbWU9XCIke2Nkbi5uYW1lfVwiIHN0eWxlPVwiY29sb3I6ICNlZjQ0NDQ7IG9wYWNpdHk6IDE7XCIgdGl0bGU9XCJEZWxldGUgQ3VzdG9tIENETlwiPlxyXG4gICAgICAgICAgPHN2ZyB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3R5bGU9XCJ3aWR0aDoxNHB4O2hlaWdodDoxNHB4O1wiPjxwb2x5bGluZSBwb2ludHM9XCIzIDYgNSA2IDIxIDZcIj48L3BvbHlsaW5lPjxwYXRoIGQ9XCJNMTkgNnYxNGEyIDIgMCAwIDEtMiAySDdhMiAyIDAgMCAxLTItMlY2bTMgMFY0YTIgMiAwIDAgMSAyLTJoNGEyIDIgMCAwIDEgMiAydjJcIj48L3BhdGg+PC9zdmc+XHJcbiAgICAgICAgPC9idXR0b24+XHJcbiAgICAgIGA7XHJcbiAgICB9XHJcblxyXG4gICAgY29uc3Qgc2l6ZUJhZGdlID0gY2RuLnNpemUgPyBgPHNwYW4gY2xhc3M9XCJzY2RuLWNhcmQtc2l6ZS1iYWRnZVwiPiR7Y2RuLnNpemV9PC9zcGFuPmAgOiAnJztcclxuXHJcbiAgICBsZXQgY29tcGFuaW9uVGlwID0gJyc7XHJcbiAgICBpZiAoY2RuLnBlZXJzICYmIGNkbi5wZWVycy5sZW5ndGggPiAwKSB7XHJcbiAgICAgIGNvbXBhbmlvblRpcCA9IGA8ZGl2IGNsYXNzPVwic2Nkbi1wZWVyLXRpcFwiPlx1RDgzRFx1RENBMSBSZWNvbW1lbmRlZCBjb21wYW5pb246ICR7Y2RuLnBlZXJzLmpvaW4oJywgJyl9PC9kaXY+YDtcclxuICAgIH1cclxuXHJcbiAgICByZXR1cm4gYFxyXG4gICAgICA8ZGl2IGNsYXNzPVwic2Nkbi1jYXJkXCI+XHJcbiAgICAgICAgPGRpdiBjbGFzcz1cInNjZG4tY2FyZC1tYWluXCI+XHJcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2Nkbi1jYXJkLWxpYlwiPlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic2Nkbi1jYXJkLWljb24tYm94XCI+XHJcbiAgICAgICAgICAgICAgPGltZyBzcmM9XCIke2lzT25saW5lID8gJ2h0dHBzOi8vY2RuLnNpbXBsZWljb25zLm9yZy9jZG5qcy8zMzMnIDogY2RuLmxvZ29Vcmx9XCIgY2xhc3M9XCJzY2RuLWNhcmQtaW1nXCIgb25lcnJvcj1cInRoaXMuc3R5bGUuZGlzcGxheT0nbm9uZSdcIj5cclxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInNjZG4tY2FyZC1mYWxsYmFja1wiPiR7Y2RuLm5hbWVbMF19PC9zcGFuPlxyXG4gICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgPGRpdj5cclxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwic2Nkbi1jYXJkLW5hbWUtd3JhcHBlclwiPlxyXG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzY2RuLWNhcmQtbmFtZVwiPiR7Y2RuLm5hbWV9PC9zcGFuPlxyXG4gICAgICAgICAgICAgICAgJHtzaXplQmFkZ2V9XHJcbiAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInNjZG4tY2FyZC1zdWJcIj4ke2Nkbi5jYXRlZ29yeX0gJHtjZG4ubnBtICYmIGNkbi5ucG0gIT09ICdOL0EnID8gJ1x1MjAyMiAnICsgY2RuLm5wbSA6ICcnfTwvZGl2PlxyXG4gICAgICAgICAgICAgIDxwIHN0eWxlPVwiZm9udC1zaXplOiAwLjcycmVtOyBtYXJnaW46IDRweCAwIDAgMDsgb3BhY2l0eTogMC43OyBtYXgtd2lkdGg6IDI1MHB4O1wiPiR7Y2RuLmRlc2MgfHwgJyd9PC9wPlxyXG4gICAgICAgICAgICAgICR7Y29tcGFuaW9uVGlwfVxyXG4gICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNjZG4tY2FyZC1hY3Rpb25zXCI+XHJcbiAgICAgICAgICAgIDxzZWxlY3QgY2xhc3M9XCJzY2RuLXZlci1zZWxlY3RcIiBkYXRhLW5hbWU9XCIke2Nkbi5uYW1lfVwiICR7aXNPbmxpbmUgPyAnZGF0YS1vbmxpbmU9XCJ0cnVlXCInIDogJyd9PlxyXG4gICAgICAgICAgICAgICR7Y2RuLnZlcnNpb25zLm1hcCh2ID0+IGA8b3B0aW9uICR7diA9PT0gdmVyID8gJ3NlbGVjdGVkJyA6ICcnfT4ke3Z9PC9vcHRpb24+YCkuam9pbignJyl9XHJcbiAgICAgICAgICAgIDwvc2VsZWN0PlxyXG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwic2Nkbi1idG4tYWN0aW9uIHNjZG4tZmF2LXRyaWdnZXIgJHtpc0YgPyAnc2Nkbi1hY3RpdmUnIDogJyd9XCIgZGF0YS1uYW1lPVwiJHtjZG4ubmFtZX1cIj4ke2lzRiA/IHRoaXMuaWNvbnMuc3RhckYgOiB0aGlzLmljb25zLnN0YXJ9PC9idXR0b24+XHJcbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJzY2RuLWJ0bi1hY3Rpb24gc2Nkbi1zZWwtdHJpZ2dlciAke2lzUyA/ICdzY2RuLWFjdGl2ZScgOiAnJ31cIiBkYXRhLW5hbWU9XCIke2Nkbi5uYW1lfVwiPiR7aXNTID8gdGhpcy5pY29ucy5jaGVjayA6IHRoaXMuaWNvbnMucGx1c308L2J1dHRvbj5cclxuICAgICAgICAgICAgJHtkZWxldGVCdG59XHJcbiAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgICA8ZGl2IGNsYXNzPVwic2Nkbi1jYXJkLWZvb3RlclwiPlxyXG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInNjZG4tYmFkZ2Ugc2Nkbi1wcmltYXJ5IHNjZG4taW5zLXRyaWdnZXJcIiBkYXRhLW5hbWU9XCIke2Nkbi5uYW1lfVwiPkluc2VydDwvYnV0dG9uPlxyXG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInNjZG4tYmFkZ2Ugc2Nkbi1jb3B5LXVybC10cmlnZ2VyXCIgZGF0YS1uYW1lPVwiJHtjZG4ubmFtZX1cIj4ke3RoaXMuaWNvbnMubGlua30gVVJMPC9idXR0b24+XHJcbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwic2Nkbi1iYWRnZSBzY2RuLWNvcHktdGFnLXRyaWdnZXJcIiBkYXRhLW5hbWU9XCIke2Nkbi5uYW1lfVwiPiR7dGhpcy5pY29ucy5jb3B5fSBUYWc8L2J1dHRvbj5cclxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJzY2RuLWJhZGdlIHNjZG4tZG93bmxvYWQtdHJpZ2dlclwiIGRhdGEtbmFtZT1cIiR7Y2RuLm5hbWV9XCIgdGl0bGU9XCJEb3dubG9hZCBsb2NhbCBmaWxlXCI+JHt0aGlzLmljb25zLmRvd25sb2FkfSBTYXZlPC9idXR0b24+XHJcbiAgICAgICAgICA8YSBocmVmPVwiJHtjZG4uZG9jc31cIiB0YXJnZXQ9XCJfYmxhbmtcIiBjbGFzcz1cInNjZG4tYmFkZ2VcIj5Eb2NzPC9hPlxyXG4gICAgICAgIDwvZGl2PlxyXG4gICAgICA8L2Rpdj5cclxuICAgIGA7XHJcbiAgfVxyXG5cclxuICB1cGRhdGVHcmlkKHEgPSBcIlwiKSB7XHJcbiAgICBsZXQgZGF0YSA9IFtdO1xyXG4gICAgaWYgKHRoaXMuY3VycmVudENhdCA9PT0gJ0Zhdm9yaXRlcycpIHtcclxuICAgICAgZGF0YSA9IHRoaXMuY2RuRGF0YS5maWx0ZXIoYyA9PiB0aGlzLmZhdm9yaXRlcy5pbmNsdWRlcyhjLm5hbWUpKTtcclxuICAgICAgY29uc3QgY3VzdG9tRmF2cyA9IHRoaXMuZ2V0Q3VzdG9tTGlicmFyaWVzKCkuZmlsdGVyKGMgPT4gdGhpcy5mYXZvcml0ZXMuaW5jbHVkZXMoYy5uYW1lKSk7XHJcbiAgICAgIGRhdGEgPSBbLi4uZGF0YSwgLi4uY3VzdG9tRmF2c107XHJcbiAgICB9IGVsc2UgaWYgKHRoaXMuY3VycmVudENhdCA9PT0gJ1JlY2VudHMnKSB7XHJcbiAgICAgIGRhdGEgPSBKU09OLnBhcnNlKGxvY2FsU3RvcmFnZS5nZXRJdGVtKCdjZG5fcmVjZW50cycpIHx8ICdbXScpO1xyXG4gICAgfSBlbHNlIGlmICh0aGlzLmN1cnJlbnRDYXQgPT09ICdDdXN0b20nKSB7XHJcbiAgICAgIGRhdGEgPSB0aGlzLmdldEN1c3RvbUxpYnJhcmllcygpO1xyXG4gICAgfSBlbHNlIGlmICh0aGlzLmN1cnJlbnRDYXQgPT09ICdBbGwnKSB7XHJcbiAgICAgIGRhdGEgPSBbLi4udGhpcy5jZG5EYXRhLCAuLi50aGlzLmdldEN1c3RvbUxpYnJhcmllcygpXTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgIGRhdGEgPSB0aGlzLmNkbkRhdGEuZmlsdGVyKGMgPT4gYy5jYXRlZ29yeSA9PT0gdGhpcy5jdXJyZW50Q2F0KTtcclxuICAgIH1cclxuXHJcbiAgICBpZiAocSkge1xyXG4gICAgICBkYXRhID0gZGF0YS5maWx0ZXIoYyA9PiBjLm5hbWUudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhxLnRvTG93ZXJDYXNlKCkpKTtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBsaXN0ID0gdGhpcy4kcGFnZS5xdWVyeVNlbGVjdG9yKCcjc2Nkbi1jdXJhdGVkLWxpc3QnKTtcclxuXHJcbiAgICBsZXQgY3VzdG9tRm9ybUhUTUwgPSAnJztcclxuICAgIGlmICh0aGlzLmN1cnJlbnRDYXQgPT09ICdDdXN0b20nKSB7XHJcbiAgICAgIGN1c3RvbUZvcm1IVE1MID0gYFxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJzY2RuLWNhcmRcIiBzdHlsZT1cImJvcmRlci1jb2xvcjogdmFyKC0tYWN0aXZlLWNvbG9yLCAjMTBiOTgxKTtcIj5cclxuICAgICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXdlaWdodDogYm9sZDsgZm9udC1zaXplOiAwLjg1cmVtOyBjb2xvcjogdmFyKC0tYWN0aXZlLWNvbG9yLCAjMTBiOTgxKTsgbWFyZ2luLWJvdHRvbTogOHB4OyBkaXNwbGF5OiBmbGV4OyBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47IGFsaWduLWl0ZW1zOiBjZW50ZXI7XCI+XHJcbiAgICAgICAgICAgIDxzcGFuPkFkZCBDdXN0b20gQ0ROPC9zcGFuPlxyXG4gICAgICAgICAgICA8ZGl2IHN0eWxlPVwiZGlzcGxheTogZmxleDsgZ2FwOiA4cHg7XCI+XHJcbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInNjZG4tYmFkZ2VcIiBpZD1cInNjZG4tY3VzdG9tLWV4cG9ydFwiIHN0eWxlPVwiZm9udC1zaXplOjAuNjVyZW07IHBhZGRpbmc6IDJweCA2cHg7XCI+RXhwb3J0IEFsbDwvYnV0dG9uPlxyXG4gICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJzY2RuLWJhZGdlXCIgaWQ9XCJzY2RuLWN1c3RvbS1pbXBvcnRcIiBzdHlsZT1cImZvbnQtc2l6ZTowLjY1cmVtOyBwYWRkaW5nOiAycHggNnB4O1wiPkltcG9ydDwvYnV0dG9uPlxyXG4gICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgPGRpdiBzdHlsZT1cImRpc3BsYXk6IGZsZXg7IGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47IGdhcDogOHB4O1wiPlxyXG4gICAgICAgICAgICA8aW5wdXQgdHlwZT1cInRleHRcIiBpZD1cInNjZG4tY3VzdC1uYW1lXCIgcGxhY2Vob2xkZXI9XCJMaWJyYXJ5IE5hbWUgKGUuZy4sIExvZGFzaClcIiB2YWx1ZT1cIkNvbG9yUGlja1VwXCIgY2xhc3M9XCJzY2RuLWN1c3RvbS1pbnB1dFwiIGF1dG9jb21wbGV0ZT1cIm9mZlwiPlxyXG4gICAgICAgICAgICA8aW5wdXQgdHlwZT1cInRleHRcIiBpZD1cInNjZG4tY3VzdC1pY29uXCIgcGxhY2Vob2xkZXI9XCJodHRwczovL2Nkbi5zaW1wbGVpY29ucy5vcmcvbG9kYXNoLzM0OTJGRlwiIHZhbHVlPVwiaHR0cHM6Ly9tYWlucm91dGUtY29yZS5naXRodWIuaW8vQ29sb3JQaWNrVXAvc3JjLzUxMi5wbmdcIiBjbGFzcz1cInNjZG4tY3VzdG9tLWlucHV0XCIgYXV0b2NvbXBsZXRlPVwib2ZmXCI+XHJcbiAgICAgICAgICAgIDxpbnB1dCB0eXBlPVwidGV4dFwiIGlkPVwic2Nkbi1jdXN0LXVybFwiIHBsYWNlaG9sZGVyPVwiQ0ROIExpbmsvVVJMXCIgdmFsdWU9XCJodHRwczovL2Nkbi5qc2RlbGl2ci5uZXQvZ2gvTWFpblJvdXRlLUNvcmUvQ29sb3JQaWNrVXBAbGF0ZXN0L2Rpc3QvY29sb3JwaWNrdXAubWluLmpzXCIgY2xhc3M9XCJzY2RuLWN1c3RvbS1pbnB1dFwiIGF1dG9jb21wbGV0ZT1cIm9mZlwiPlxyXG4gICAgICAgICAgICA8aW5wdXQgdHlwZT1cInRleHRcIiBpZD1cInNjZG4tY3VzdC1zY3JpcHRcIiBwbGFjZWhvbGRlcj1cIkhUTUwgc2NyaXB0L2xpbmsgdGFnIChvciBsZWF2ZSBibGFuayB0byBhdXRvLWdlbmVyYXRlKVwiIHZhbHVlPVwiPHNjcmlwdCBzcmM9J2h0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9naC9NYWluUm91dGUtQ29yZS9Db2xvclBpY2tVcEBsYXRlc3QvZGlzdC9jb2xvcnBpY2t1cC5taW4uanMnPjwvc2NyaXB0PjxsaW5rIGhyZWY9J2h0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9naC9NYWluUm91dGUtQ29yZS9Db2xvclBpY2tVcEBsYXRlc3QvZGlzdC9jb2xvcnBpY2t1cC5taW4uY3NzJyByZWw9J3N0eWxlc2hlZXQnPlwiIGNsYXNzPVwic2Nkbi1jdXN0b20taW5wdXRcIiBhdXRvY29tcGxldGU9XCJvZmZcIj5cclxuICAgICAgICAgICAgPGlucHV0IHR5cGU9XCJ0ZXh0XCIgaWQ9XCJzY2RuLWN1c3QtZG9jc1wiIHBsYWNlaG9sZGVyPVwiRG9jdW1lbnRhdGlvbiBVUkwgKE9wdGlvbmFsKVwiIHZhbHVlPVwiaHR0cHM6Ly9tYWlucm91dGUtY29yZS5naXRodWIuaW8vQ29sb3JQaWNrVXAvXCIgY2xhc3M9XCJzY2RuLWN1c3RvbS1pbnB1dFwiIGF1dG9jb21wbGV0ZT1cIm9mZlwiPlxyXG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwic2Nkbi1iYWRnZSBzY2RuLXByaW1hcnlcIiBpZD1cInNjZG4tc2F2ZS1jdXN0b20tYnRuXCIgc3R5bGU9XCJ3aWR0aDogMTAwJTsgYm9yZGVyOiBub25lOyBwYWRkaW5nOiAxMHB4OyBkaXNwbGF5OiBibG9jazsgdGV4dC1hbGlnbjogY2VudGVyO2JvcmRlcjowLjJweCBzb2xpZCB2YXIoLS1wcmltYXJ5LWNvbG9yKTtcIj5TYXZlIExpYnJhcnk8L2J1dHRvbj5cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDwvZGl2PlxyXG4gICAgICBgO1xyXG4gICAgfVxyXG5cclxuICAgIGxpc3QuaW5uZXJIVE1MID0gY3VzdG9tRm9ybUhUTUwgKyBkYXRhLm1hcChjID0+IHRoaXMuY3JlYXRlQ2FyZChjKSkuam9pbignJyk7XHJcblxyXG4gICAgY29uc3QgdG90YWxDb3VudCA9IHRoaXMuY2RuRGF0YS5sZW5ndGggKyB0aGlzLmdldEN1c3RvbUxpYnJhcmllcygpLmxlbmd0aDtcclxuICAgIHRoaXMuJHBhZ2UucXVlcnlTZWxlY3RvcignI3NjZG4tY291bnQnKS50ZXh0Q29udGVudCA9IHRvdGFsQ291bnQ7XHJcblxyXG4gICAgdGhpcy5iaW5kRXZlbnRzKGxpc3QpO1xyXG5cclxuICAgIGlmICh0aGlzLmN1cnJlbnRDYXQgPT09ICdDdXN0b20nKSB7XHJcbiAgICAgIHRoaXMuYmluZEN1c3RvbUZvcm1FdmVudHMoKTtcclxuICAgIH1cclxuXHJcbiAgICB0aGlzLnVwZGF0ZUZhYigpO1xyXG4gIH1cclxuXHJcbiAgYmluZEN1c3RvbUZvcm1FdmVudHMoKSB7XHJcbiAgICBjb25zdCBidG4gPSB0aGlzLiRwYWdlLnF1ZXJ5U2VsZWN0b3IoJyNzY2RuLXNhdmUtY3VzdG9tLWJ0bicpO1xyXG4gICAgaWYgKCFidG4pIHJldHVybjtcclxuICAgIGJ0bi5vbmNsaWNrID0gKCkgPT4ge1xyXG4gICAgICBjb25zdCBuYW1lID0gdGhpcy4kcGFnZS5xdWVyeVNlbGVjdG9yKCcjc2Nkbi1jdXN0LW5hbWUnKS52YWx1ZS50cmltKCk7XHJcbiAgICAgIGNvbnN0IGxvZ29VcmwgPSB0aGlzLiRwYWdlLnF1ZXJ5U2VsZWN0b3IoJyNzY2RuLWN1c3QtaWNvbicpLnZhbHVlLnRyaW0oKTtcclxuICAgICAgY29uc3QgdXJsID0gdGhpcy4kcGFnZS5xdWVyeVNlbGVjdG9yKCcjc2Nkbi1jdXN0LXVybCcpLnZhbHVlLnRyaW0oKTtcclxuICAgICAgbGV0IHNjcmlwdCA9IHRoaXMuJHBhZ2UucXVlcnlTZWxlY3RvcignI3NjZG4tY3VzdC1zY3JpcHQnKS52YWx1ZS50cmltKCk7XHJcbiAgICAgIGNvbnN0IGRvY3MgPSB0aGlzLiRwYWdlLnF1ZXJ5U2VsZWN0b3IoJyNzY2RuLWN1c3QtZG9jcycpLnZhbHVlLnRyaW0oKSB8fCAnIyc7XHJcblxyXG4gICAgICBpZiAoIW5hbWUgfHwgIXVybCkge1xyXG4gICAgICAgIHdpbmRvdy50b2FzdChcIk5hbWUgYW5kIFVSTCBmaWVsZHMgYXJlIHJlcXVpcmVkLlwiKTtcclxuICAgICAgICByZXR1cm47XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGlmICghc2NyaXB0KSB7XHJcbiAgICAgICAgaWYgKHRoaXMuaXNDc3NGaWxlKHVybCkpIHtcclxuICAgICAgICAgIHNjcmlwdCA9IGA8bGluayBocmVmPVwiJHt1cmx9XCIgcmVsPVwic3R5bGVzaGVldFwiPmA7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgIHNjcmlwdCA9IGA8c2NyaXB0IHNyYz1cIiR7dXJsfVwiPjwvc2NyaXB0PmA7XHJcbiAgICAgICAgfVxyXG4gICAgICB9XHJcblxyXG4gICAgICBjb25zdCBuZXdDRE4gPSB7XHJcbiAgICAgICAgbmFtZSxcclxuICAgICAgICBjYXRlZ29yeTogXCJDdXN0b21cIixcclxuICAgICAgICB2ZXJzaW9uczogW1wibGF0ZXN0XCJdLFxyXG4gICAgICAgIHVybCxcclxuICAgICAgICBzY3JpcHQsXHJcbiAgICAgICAgZG9jcyxcclxuICAgICAgICBsb2dvVXJsLFxyXG4gICAgICAgIHNpemU6IFwiQ3VzdG9tXCIsXHJcbiAgICAgICAgbnBtOiBcIk4vQVwiLFxyXG4gICAgICAgIGRlc2M6IFwiVXNlciBzYXZlZCBDRE4gbGluay5cIixcclxuICAgICAgICBwZWVyczogW11cclxuICAgICAgfTtcclxuXHJcbiAgICAgIGNvbnN0IGN1c3RvbUxpc3QgPSB0aGlzLmdldEN1c3RvbUxpYnJhcmllcygpO1xyXG4gICAgICBpZiAoY3VzdG9tTGlzdC5zb21lKGl0ZW0gPT4gaXRlbS5uYW1lLnRvTG93ZXJDYXNlKCkgPT09IG5hbWUudG9Mb3dlckNhc2UoKSkpIHtcclxuICAgICAgICB3aW5kb3cudG9hc3QoXCJBIGNvbmZpZ3VyYXRpb24gd2l0aCB0aGlzIG5hbWUgaXMgYWxyZWFkeSByZWdpc3RlcmVkLlwiKTtcclxuICAgICAgICByZXR1cm47XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGN1c3RvbUxpc3QucHVzaChuZXdDRE4pO1xyXG4gICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbSgnY2RuX2N1c3RvbScsIEpTT04uc3RyaW5naWZ5KGN1c3RvbUxpc3QpKTtcclxuICAgICAgd2luZG93LnRvYXN0KFwiQ3VzdG9tIENETiBzYXZlZC5cIik7XHJcbiAgICAgIHRoaXMudXBkYXRlR3JpZCgpO1xyXG4gICAgfTtcclxuXHJcbiAgICB0aGlzLiRwYWdlLnF1ZXJ5U2VsZWN0b3IoJyNzY2RuLWN1c3RvbS1leHBvcnQnKS5vbmNsaWNrID0gKCkgPT4ge1xyXG4gICAgICBjb25zdCBkYXRhU3RyaW5nID0gSlNPTi5zdHJpbmdpZnkodGhpcy5nZXRDdXN0b21MaWJyYXJpZXMoKSk7XHJcbiAgICAgIHRoaXMuY29weShkYXRhU3RyaW5nKTtcclxuICAgICAgd2luZG93LnRvYXN0KFwiQ29uZmlndXJhdGlvbiBjYXRhbG9nIGNvcGllZCB0byBjbGlwYm9hcmQuXCIpO1xyXG4gICAgfTtcclxuXHJcbiAgICB0aGlzLiRwYWdlLnF1ZXJ5U2VsZWN0b3IoJyNzY2RuLWN1c3RvbS1pbXBvcnQnKS5vbmNsaWNrID0gYXN5bmMgKCkgPT4ge1xyXG4gICAgICBsZXQgaW1wb3J0ZWRTdHI7XHJcbiAgICAgIGlmICh3aW5kb3cuYWNvZGUgJiYgdHlwZW9mIGFjb2RlLnByb21wdCA9PT0gJ2Z1bmN0aW9uJykge1xyXG4gICAgICAgIGltcG9ydGVkU3RyID0gYXdhaXQgYWNvZGUucHJvbXB0KFwiUGFzdGUgaW1wb3J0ZWQgSlNPTiBkYXRhYmFzZSBzdHJ1Y3R1cmU6XCIsIFwiXCIsIFwidGV4dFwiKTtcclxuICAgICAgfSBlbHNlIHtcclxuICAgICAgICBpbXBvcnRlZFN0ciA9IHByb21wdChcIlBhc3RlIGltcG9ydGVkIEpTT04gZGF0YWJhc2Ugc3RydWN0dXJlOlwiKTtcclxuICAgICAgfVxyXG5cclxuICAgICAgaWYgKCFpbXBvcnRlZFN0cikgcmV0dXJuO1xyXG5cclxuICAgICAgdHJ5IHtcclxuICAgICAgICBjb25zdCBwYXJzZWQgPSBKU09OLnBhcnNlKGltcG9ydGVkU3RyKTtcclxuICAgICAgICBpZiAoQXJyYXkuaXNBcnJheShwYXJzZWQpKSB7XHJcbiAgICAgICAgICBjb25zdCBtZXJnZWQgPSBbLi4udGhpcy5nZXRDdXN0b21MaWJyYXJpZXMoKSwgLi4ucGFyc2VkXS5maWx0ZXIoXHJcbiAgICAgICAgICAgICh2LCBpLCBhKSA9PiBhLmZpbmRJbmRleCh0ID0+IHQubmFtZS50b0xvd2VyQ2FzZSgpID09PSB2Lm5hbWUudG9Mb3dlckNhc2UoKSkgPT09IGlcclxuICAgICAgICAgICk7XHJcbiAgICAgICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbSgnY2RuX2N1c3RvbScsIEpTT04uc3RyaW5naWZ5KG1lcmdlZCkpO1xyXG4gICAgICAgICAgd2luZG93LnRvYXN0KFwiRGF0YWJhc2VzIHN5bmNlZCBzdWNjZXNzZnVsbHkuXCIpO1xyXG4gICAgICAgICAgdGhpcy51cGRhdGVHcmlkKCk7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgIHdpbmRvdy50b2FzdChcIkludmFsaWQgZGF0YWJhc2UgY29uZmlndXJhdGlvbiBzdHJ1Y3R1cmUuXCIpO1xyXG4gICAgICAgIH1cclxuICAgICAgfSBjYXRjaCAoZSkge1xyXG4gICAgICAgIHdpbmRvdy50b2FzdChcIkpTT04gY29tcGlsYXRpb24gZm9ybWF0IGVycm9yLlwiKTtcclxuICAgICAgfVxyXG4gICAgfTtcclxuICB9XHJcblxyXG4gIHVwZGF0ZU9ubGluZUdyaWQoKSB7XHJcbiAgICBjb25zdCBsaXN0ID0gdGhpcy4kcGFnZS5xdWVyeVNlbGVjdG9yKCcjc2Nkbi1vbmxpbmUtbGlzdCcpO1xyXG4gICAgdGhpcy4kcGFnZS5xdWVyeVNlbGVjdG9yKCcjc2Nkbi1vbmxpbmUtc2VjdGlvbicpLnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snO1xyXG4gICAgbGlzdC5pbm5lckhUTUwgPSB0aGlzLm9ubGluZVJlc3VsdHMubWFwKGkgPT4gdGhpcy5jcmVhdGVDYXJkKGksIHRydWUpKS5qb2luKCcnKTtcclxuICAgIHRoaXMuYmluZEV2ZW50cyhsaXN0KTtcclxuICB9XHJcblxyXG4gIGJpbmRFdmVudHMoY29udGFpbmVyKSB7XHJcbiAgICBjb250YWluZXIucXVlcnlTZWxlY3RvckFsbCgnLnNjZG4taW5zLXRyaWdnZXInKS5mb3JFYWNoKGIgPT4gYi5vbmNsaWNrID0gKCkgPT4ge1xyXG4gICAgICBjb25zdCBuYW1lID0gYi5kYXRhc2V0Lm5hbWU7XHJcbiAgICAgIGNvbnN0IGNkbk9iaiA9IHRoaXMuZmluZENETkJ5TmFtZShuYW1lKTtcclxuICAgICAgaWYgKGNkbk9iaikge1xyXG4gICAgICAgIGNvbnN0IHZlciA9IHRoaXMuY2RuVmVyc2lvbnNbbmFtZV0gfHwgY2RuT2JqLnZlcnNpb25zWzBdO1xyXG4gICAgICAgIGNvbnN0IHVybCA9IGNkbk9iai51cmwucmVwbGFjZSgne3ZlcnNpb259JywgdmVyKTtcclxuICAgICAgICBjb25zdCB0YWcgPSBjZG5PYmouc2NyaXB0LnJlcGxhY2UoJ3t2ZXJzaW9ufScsIHZlcik7XHJcbiAgICAgICAgdGhpcy5pbnNlcnQodXJsLCB0YWcsIGNkbk9iaik7XHJcbiAgICAgIH1cclxuICAgIH0pO1xyXG5cclxuICAgIGNvbnRhaW5lci5xdWVyeVNlbGVjdG9yQWxsKCcuc2Nkbi1jb3B5LXVybC10cmlnZ2VyJykuZm9yRWFjaChiID0+IGIub25jbGljayA9ICgpID0+IHtcclxuICAgICAgY29uc3QgbmFtZSA9IGIuZGF0YXNldC5uYW1lO1xyXG4gICAgICBjb25zdCBjZG5PYmogPSB0aGlzLmZpbmRDRE5CeU5hbWUobmFtZSk7XHJcbiAgICAgIGlmIChjZG5PYmopIHtcclxuICAgICAgICBjb25zdCB2ZXIgPSB0aGlzLmNkblZlcnNpb25zW25hbWVdIHx8IGNkbk9iai52ZXJzaW9uc1swXTtcclxuICAgICAgICBjb25zdCB1cmwgPSBjZG5PYmoudXJsLnJlcGxhY2UoJ3t2ZXJzaW9ufScsIHZlcik7XHJcbiAgICAgICAgdGhpcy5jb3B5KHVybCwgY2RuT2JqKTtcclxuICAgICAgfVxyXG4gICAgfSk7XHJcblxyXG4gICAgY29udGFpbmVyLnF1ZXJ5U2VsZWN0b3JBbGwoJy5zY2RuLWNvcHktdGFnLXRyaWdnZXInKS5mb3JFYWNoKGIgPT4gYi5vbmNsaWNrID0gKCkgPT4ge1xyXG4gICAgICBjb25zdCBuYW1lID0gYi5kYXRhc2V0Lm5hbWU7XHJcbiAgICAgIGNvbnN0IGNkbk9iaiA9IHRoaXMuZmluZENETkJ5TmFtZShuYW1lKTtcclxuICAgICAgaWYgKGNkbk9iaikge1xyXG4gICAgICAgIGNvbnN0IHZlciA9IHRoaXMuY2RuVmVyc2lvbnNbbmFtZV0gfHwgY2RuT2JqLnZlcnNpb25zWzBdO1xyXG4gICAgICAgIGNvbnN0IHRhZyA9IGNkbk9iai5zY3JpcHQucmVwbGFjZSgne3ZlcnNpb259JywgdmVyKTtcclxuICAgICAgICB0aGlzLmNvcHkodGFnLCBjZG5PYmopO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuXHJcbiAgICBjb250YWluZXIucXVlcnlTZWxlY3RvckFsbCgnLnNjZG4tZG93bmxvYWQtdHJpZ2dlcicpLmZvckVhY2goYiA9PiBiLm9uY2xpY2sgPSAoKSA9PiB7XHJcbiAgICAgIGNvbnN0IG5hbWUgPSBiLmRhdGFzZXQubmFtZTtcclxuICAgICAgY29uc3QgY2RuT2JqID0gdGhpcy5maW5kQ0ROQnlOYW1lKG5hbWUpO1xyXG4gICAgICBpZiAoY2RuT2JqKSB7XHJcbiAgICAgICAgY29uc3QgdmVyID0gdGhpcy5jZG5WZXJzaW9uc1tuYW1lXSB8fCBjZG5PYmoudmVyc2lvbnNbMF07XHJcbiAgICAgICAgY29uc3QgdXJsID0gY2RuT2JqLnVybC5yZXBsYWNlKCd7dmVyc2lvbn0nLCB2ZXIpO1xyXG4gICAgICAgIHRoaXMuZG93bmxvYWRMb2NhbGx5KGNkbk9iaiwgdXJsKTtcclxuICAgICAgfVxyXG4gICAgfSk7XHJcblxyXG4gICAgY29udGFpbmVyLnF1ZXJ5U2VsZWN0b3JBbGwoJy5zY2RuLWZhdi10cmlnZ2VyJykuZm9yRWFjaChiID0+IGIub25jbGljayA9ICgpID0+IHtcclxuICAgICAgY29uc3QgbiA9IGIuZGF0YXNldC5uYW1lO1xyXG4gICAgICBjb25zdCBpID0gdGhpcy5mYXZvcml0ZXMuaW5kZXhPZihuKTtcclxuICAgICAgaSA+IC0xID8gdGhpcy5mYXZvcml0ZXMuc3BsaWNlKGksIDEpIDogdGhpcy5mYXZvcml0ZXMucHVzaChuKTtcclxuICAgICAgbG9jYWxTdG9yYWdlLnNldEl0ZW0oJ2Nkbl9mYXZzJywgSlNPTi5zdHJpbmdpZnkodGhpcy5mYXZvcml0ZXMpKTtcclxuICAgICAgdGhpcy51cGRhdGVHcmlkKHRoaXMuJHBhZ2UucXVlcnlTZWxlY3RvcignI3NjZG4tc2VhcmNoJykudmFsdWUpO1xyXG4gICAgfSk7XHJcblxyXG4gICAgY29udGFpbmVyLnF1ZXJ5U2VsZWN0b3JBbGwoJy5zY2RuLXNlbC10cmlnZ2VyJykuZm9yRWFjaChiID0+IGIub25jbGljayA9ICgpID0+IHtcclxuICAgICAgY29uc3QgbiA9IGIuZGF0YXNldC5uYW1lO1xyXG4gICAgICBjb25zdCBpID0gdGhpcy5zZWxlY3RlZC5pbmRleE9mKG4pO1xyXG4gICAgICBpID4gLTEgPyB0aGlzLnNlbGVjdGVkLnNwbGljZShpLCAxKSA6IHRoaXMuc2VsZWN0ZWQucHVzaChuKTtcclxuICAgICAgdGhpcy51cGRhdGVHcmlkKHRoaXMuJHBhZ2UucXVlcnlTZWxlY3RvcignI3NjZG4tc2VhcmNoJykudmFsdWUpO1xyXG4gICAgfSk7XHJcblxyXG4gICAgY29udGFpbmVyLnF1ZXJ5U2VsZWN0b3JBbGwoJy5zY2RuLXZlci1zZWxlY3QnKS5mb3JFYWNoKHMgPT4ge1xyXG4gICAgICBzLm9uY2hhbmdlID0gKGUpID0+IHtcclxuICAgICAgICB0aGlzLmNkblZlcnNpb25zW3MuZGF0YXNldC5uYW1lXSA9IGUudGFyZ2V0LnZhbHVlO1xyXG4gICAgICAgIHRoaXMudXBkYXRlR3JpZCh0aGlzLiRwYWdlLnF1ZXJ5U2VsZWN0b3IoJyNzY2RuLXNlYXJjaCcpLnZhbHVlKTtcclxuICAgICAgfTtcclxuXHJcbiAgICAgIGlmIChzLmRhdGFzZXQub25saW5lID09PSAndHJ1ZScpIHtcclxuICAgICAgICBzLm9uZm9jdXMgPSAoKSA9PiB7XHJcbiAgICAgICAgICB0aGlzLmxvYWRDZG5qc1ZlcnNpb25zKHMuZGF0YXNldC5uYW1lLCBzKTtcclxuICAgICAgICB9O1xyXG4gICAgICAgIHMub25jbGljayA9ICgpID0+IHtcclxuICAgICAgICAgIHRoaXMubG9hZENkbmpzVmVyc2lvbnMocy5kYXRhc2V0Lm5hbWUsIHMpO1xyXG4gICAgICAgIH07XHJcbiAgICAgIH1cclxuICAgIH0pO1xyXG5cclxuICAgIGNvbnRhaW5lci5xdWVyeVNlbGVjdG9yQWxsKCcuc2Nkbi1kZWwtY3VzdG9tLXRyaWdnZXInKS5mb3JFYWNoKGIgPT4gYi5vbmNsaWNrID0gKCkgPT4ge1xyXG4gICAgICBjb25zdCBuYW1lID0gYi5kYXRhc2V0Lm5hbWU7XHJcbiAgICAgIGxldCBjdXN0b21MaXN0ID0gdGhpcy5nZXRDdXN0b21MaWJyYXJpZXMoKTtcclxuICAgICAgY3VzdG9tTGlzdCA9IGN1c3RvbUxpc3QuZmlsdGVyKGl0ZW0gPT4gaXRlbS5uYW1lICE9PSBuYW1lKTtcclxuICAgICAgbG9jYWxTdG9yYWdlLnNldEl0ZW0oJ2Nkbl9jdXN0b20nLCBKU09OLnN0cmluZ2lmeShjdXN0b21MaXN0KSk7XHJcbiAgICAgIHdpbmRvdy50b2FzdChcIkN1c3RvbSBDRE4gY29uZmlnIHJlbW92ZWQuXCIpO1xyXG4gICAgICB0aGlzLnVwZGF0ZUdyaWQoKTtcclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgdXBkYXRlRmFiKCkge1xyXG4gICAgdGhpcy4kcGFnZS5xdWVyeVNlbGVjdG9yKCcjc2Nkbi1idW5kbGUtYnRuJykuY2xhc3NMaXN0LnRvZ2dsZSgnc2Nkbi1zaG93JywgdGhpcy5zZWxlY3RlZC5sZW5ndGggPiAwKTtcclxuICB9XHJcblxyXG4gIGluc2VydCh1cmwsIHRhZywgY2RuT2JqZWN0KSB7XHJcbiAgICBjb25zdCBlZCA9IGVkaXRvck1hbmFnZXIuZWRpdG9yO1xyXG4gICAgY29uc3QgZmlsZSA9IGVkaXRvck1hbmFnZXIuYWN0aXZlRmlsZTtcclxuICAgIGxldCBpbnNlcnRpb25WYWx1ZSA9IHRhZztcclxuXHJcbiAgICBpZiAoZmlsZSAmJiBmaWxlLmZpbGVuYW1lKSB7XHJcbiAgICAgIGNvbnN0IGV4dCA9IGZpbGUuZmlsZW5hbWUuc3BsaXQoJy4nKS5wb3AoKS50b0xvd2VyQ2FzZSgpO1xyXG4gICAgICBpZiAoWydqcycsICdqc3gnLCAndHMnLCAndHN4JywgJ21qcyddLmluY2x1ZGVzKGV4dCkpIHtcclxuICAgICAgICBpbnNlcnRpb25WYWx1ZSA9IGBpbXBvcnQgXCIke3VybH1cIjtgO1xyXG4gICAgICB9IGVsc2UgaWYgKFsnY3NzJywgJ3Njc3MnLCAnc2FzcycsICdsZXNzJ10uaW5jbHVkZXMoZXh0KSkge1xyXG4gICAgICAgIGluc2VydGlvblZhbHVlID0gYEBpbXBvcnQgdXJsKFwiJHt1cmx9XCIpO2A7XHJcbiAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBlZC5pbnNlcnQoaW5zZXJ0aW9uVmFsdWUpO1xyXG4gICAgd2luZG93LnRvYXN0KFwiQ0ROIHRlbXBsYXRlIGluamVjdGVkLlwiKTtcclxuXHJcbiAgICBpZiAoY2RuT2JqZWN0KSB7XHJcbiAgICAgIHRoaXMuYWRkVG9SZWNlbnRzKGNkbk9iamVjdCk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICBhc3luYyBkb3dubG9hZExvY2FsbHkoY2RuT2JqLCB1cmwpIHtcclxuICAgIGNvbnN0IGFjdGl2ZUZpbGUgPSBlZGl0b3JNYW5hZ2VyLmFjdGl2ZUZpbGU7XHJcbiAgICBpZiAoIWFjdGl2ZUZpbGUgfHwgIWFjdGl2ZUZpbGUuZmlsZW5hbWUpIHtcclxuICAgICAgd2luZG93LnRvYXN0KFwiTm8gYWN0aXZlIGZpbGUgb3BlbiB0byBob3N0IGxvY2FsIHN0b3JhZ2UgZmlsZS5cIik7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBjdXJyZW50VXJpID0gYWN0aXZlRmlsZS51cmk7XHJcbiAgICBpZiAoIWN1cnJlbnRVcmkpIHtcclxuICAgICAgd2luZG93LnRvYXN0KFwiUGxlYXNlIHNhdmUgdGhlIGN1cnJlbnQgZWRpdG9yIGZpbGUgZmlyc3QuXCIpO1xyXG4gICAgICByZXR1cm47XHJcbiAgICB9XHJcblxyXG4gICAgY29uc3QgZGlyZWN0b3J5ID0gY3VycmVudFVyaS5zdWJzdHJpbmcoMCwgY3VycmVudFVyaS5sYXN0SW5kZXhPZignLycpKTtcclxuICAgIGNvbnN0IHRhcmdldEZpbGVuYW1lID0gdXJsLnNwbGl0KCcvJykucG9wKCkuc3BsaXQoJz8nKVswXSB8fCBgJHtjZG5PYmoubmFtZS50b0xvd2VyQ2FzZSgpLnJlcGxhY2UoL1xccysvZywgJy0nKX0uanNgO1xyXG5cclxuICAgIHRyeSB7XHJcbiAgICAgIHdpbmRvdy50b2FzdChgRmV0Y2hpbmcgYXNzZXQ6ICR7dGFyZ2V0RmlsZW5hbWV9Li4uYCk7XHJcbiAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2godXJsKTtcclxuICAgICAgaWYgKCFyZXNwb25zZS5vaykgdGhyb3cgbmV3IEVycm9yKFwiTmV0d29yayBjb21tdW5pY2F0aW9uIGlzc3VlLlwiKTtcclxuICAgICAgY29uc3QgdGV4dCA9IGF3YWl0IHJlc3BvbnNlLnRleHQoKTtcclxuXHJcbiAgICAgIGxldCBmcyA9IG51bGw7XHJcbiAgICAgIGlmICh3aW5kb3cuYWNvZGUgJiYgdHlwZW9mIGFjb2RlLmZzT3BlcmF0aW9uID09PSAnZnVuY3Rpb24nKSB7XHJcbiAgICAgICAgZnMgPSBhY29kZS5mc09wZXJhdGlvbihkaXJlY3RvcnkpO1xyXG4gICAgICB9IGVsc2UgaWYgKHdpbmRvdy5hY29kZSAmJiB0eXBlb2YgYWNvZGUucmVxdWlyZSA9PT0gJ2Z1bmN0aW9uJykge1xyXG4gICAgICAgIGNvbnN0IGZzT3AgPSBhY29kZS5yZXF1aXJlKCdmc09wZXJhdGlvbicpIHx8IGFjb2RlLnJlcXVpcmUoJ2ZzJyk7XHJcbiAgICAgICAgZnMgPSB0eXBlb2YgZnNPcCA9PT0gJ2Z1bmN0aW9uJyA/IGF3YWl0IGZzT3AoZGlyZWN0b3J5KSA6IG51bGw7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGlmIChmcykge1xyXG4gICAgICAgIGF3YWl0IGZzLmNyZWF0ZUZpbGUodGFyZ2V0RmlsZW5hbWUsIHRleHQpO1xyXG4gICAgICAgIGNvbnN0IGlzQ3NzID0gdGFyZ2V0RmlsZW5hbWUuZW5kc1dpdGgoJy5jc3MnKTtcclxuICAgICAgICBjb25zdCBsb2NhbFRhZyA9IGlzQ3NzXHJcbiAgICAgICAgICA/IGA8bGluayByZWw9XCJzdHlsZXNoZWV0XCIgaHJlZj1cIi4vJHt0YXJnZXRGaWxlbmFtZX1cIj5gXHJcbiAgICAgICAgICA6IGA8c2NyaXB0IHNyYz1cIi4vJHt0YXJnZXRGaWxlbmFtZX1cIj48L3NjcmlwdD5gO1xyXG5cclxuICAgICAgICBlZGl0b3JNYW5hZ2VyLmVkaXRvci5pbnNlcnQobG9jYWxUYWcpO1xyXG4gICAgICAgIHdpbmRvdy50b2FzdChgRGVwZW5kZW5jeSBzYXZlZCB0bzogLi8ke3RhcmdldEZpbGVuYW1lfWApO1xyXG4gICAgICB9IGVsc2Uge1xyXG4gICAgICAgIGNvbnNvbGUubG9nKGBbT2ZmbGluZSBTaW11bGF0b3JdIFNhdmVkIEZpbGUgdG8gY3VycmVudCB3b3Jrc3BhY2UgZGlyZWN0b3J5OiAuLyR7dGFyZ2V0RmlsZW5hbWV9XFxuQ29udGVudCBzaXplOiAke3RleHQubGVuZ3RofSBjaGFycy5gKTtcclxuICAgICAgICB3aW5kb3cudG9hc3QoYFNpbXVsYXRlZCBMb2NhbCBEb3dubG9hZDogLi8ke3RhcmdldEZpbGVuYW1lfWApO1xyXG4gICAgICB9XHJcblxyXG4gICAgICB0aGlzLmFkZFRvUmVjZW50cyhjZG5PYmopO1xyXG4gICAgfSBjYXRjaCAoZXJyKSB7XHJcbiAgICAgIGNvbnNvbGUuZXJyb3IoZXJyKTtcclxuICAgICAgd2luZG93LnRvYXN0KGBEb3dubG9hZCBmYWlsZWQ6ICR7ZXJyLm1lc3NhZ2V9YCk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICBjb3B5KHRleHQsIGNkbk9iamVjdCkge1xyXG4gICAgbmF2aWdhdG9yLmNsaXBib2FyZC53cml0ZVRleHQodGV4dCkudGhlbigoKSA9PiB7XHJcbiAgICAgIHdpbmRvdy50b2FzdChcIkNvcGllZCFcIik7XHJcbiAgICAgIGlmIChjZG5PYmplY3QpIHtcclxuICAgICAgICB0aGlzLmFkZFRvUmVjZW50cyhjZG5PYmplY3QpO1xyXG4gICAgICB9XHJcbiAgICB9KS5jYXRjaCgoKSA9PiB7XHJcbiAgICAgIGNvbnN0IHRleHRhcmVhID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgndGV4dGFyZWEnKTtcclxuICAgICAgdGV4dGFyZWEudmFsdWUgPSB0ZXh0O1xyXG4gICAgICBkb2N1bWVudC5ib2R5LmFwcGVuZENoaWxkKHRleHRhcmVhKTtcclxuICAgICAgdGV4dGFyZWEuc2VsZWN0KCk7XHJcbiAgICAgIGRvY3VtZW50LmV4ZWNDb21tYW5kKCdjb3B5Jyk7XHJcbiAgICAgIGRvY3VtZW50LmJvZHkucmVtb3ZlQ2hpbGQodGV4dGFyZWEpO1xyXG4gICAgICB3aW5kb3cudG9hc3QoXCJDb3BpZWQgdG8gY2xpcGJvYXJkLlwiKTtcclxuICAgICAgaWYgKGNkbk9iamVjdCkge1xyXG4gICAgICAgIHRoaXMuYWRkVG9SZWNlbnRzKGNkbk9iamVjdCk7XHJcbiAgICAgIH1cclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgc2hvd0J1bmRsZSgpIHtcclxuICAgIGNvbnN0IGFsbExpYnMgPSBbLi4udGhpcy5jZG5EYXRhLCAuLi50aGlzLmdldEN1c3RvbUxpYnJhcmllcygpXTtcclxuICAgIGNvbnN0IHNlbCA9IGFsbExpYnMuZmlsdGVyKGMgPT4gdGhpcy5zZWxlY3RlZC5pbmNsdWRlcyhjLm5hbWUpKTtcclxuXHJcbiAgICBjb25zdCBjc3MgPSBzZWxcclxuICAgICAgLmZpbHRlcihjID0+IGMuc2NyaXB0LmluY2x1ZGVzKCc8bGluaycpIHx8IHRoaXMuaXNDc3NGaWxlKGMudXJsKSlcclxuICAgICAgLm1hcChjID0+IGAgICR7Yy5zY3JpcHQucmVwbGFjZSgne3ZlcnNpb259JywgdGhpcy5jZG5WZXJzaW9uc1tjLm5hbWVdIHx8IGMudmVyc2lvbnNbMF0pfWApXHJcbiAgICAgIC5qb2luKCdcXG4nKTtcclxuXHJcbiAgICBjb25zdCBqcyA9IHNlbFxyXG4gICAgICAuZmlsdGVyKGMgPT4gIWMuc2NyaXB0LmluY2x1ZGVzKCc8bGluaycpICYmICF0aGlzLmlzQ3NzRmlsZShjLnVybCkpXHJcbiAgICAgIC5tYXAoYyA9PiBgICAke2Muc2NyaXB0LnJlcGxhY2UoJ3t2ZXJzaW9ufScsIHRoaXMuY2RuVmVyc2lvbnNbYy5uYW1lXSB8fCBjLnZlcnNpb25zWzBdKX1gKVxyXG4gICAgICAuam9pbignXFxuJyk7XHJcblxyXG4gICAgY29uc3QgaHRtbCA9IGA8IURPQ1RZUEUgaHRtbD5cXG48aHRtbCBsYW5nPVwiZW5cIj5cXG48aGVhZD5cXG4gIDxtZXRhIGNoYXJzZXQ9XCJVVEYtOFwiPlxcbiAgPG1ldGEgbmFtZT1cInZpZXdwb3J0XCIgY29udGVudD1cIndpZHRoPWRldmljZS13aWR0aCwgaW5pdGlhbC1zY2FsZT0xLjBcIj5cXG4gIDx0aXRsZT5DRE4gQnVuZGxlPC90aXRsZT5cXG4ke2Nzc31cXG48L2hlYWQ+XFxuPGJvZHk+XFxuXFxuJHtqc31cXG48L2JvZHk+XFxuPC9odG1sPmA7XHJcblxyXG4gICAgdGhpcy4kcGFnZS5xdWVyeVNlbGVjdG9yKCcjc2Nkbi1tb2RhbC1jb2RlJykudGV4dENvbnRlbnQgPSBodG1sO1xyXG4gICAgdGhpcy4kcGFnZS5xdWVyeVNlbGVjdG9yKCcjc2Nkbi1tb2RhbCcpLmNsYXNzTGlzdC5hZGQoJ3NjZG4tc2hvdycpO1xyXG4gIH1cclxufVxyXG5cclxuaWYgKHdpbmRvdy5hY29kZSkge1xyXG4gIGNvbnN0IGFjb2RlUGx1Z2luID0gbmV3IFNlbGVjdENETlBsdWdpbigpO1xyXG4gIGFjb2RlLnNldFBsdWdpbkluaXQocGx1Z2luLmlkLCAoYmFzZVVybCwgJHBhZ2UpID0+IGFjb2RlUGx1Z2luLmluaXQoJHBhZ2UsIGJhc2VVcmwpKTtcclxuICBhY29kZS5zZXRQbHVnaW5Vbm1vdW50KHBsdWdpbi5pZCwgKCkgPT4ge1xyXG4gICAgbGV0IGNvbW1hbmRzO1xyXG4gICAgdHJ5IHtcclxuICAgICAgY29tbWFuZHMgPSBhY29kZS5yZXF1aXJlKFwiY29tbWFuZHNcIik7XHJcbiAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgIC8vIEdyYWNlZnVsIGVycm9yIGNhcHR1cmUgaWYgbW9kdWxlIG1pc3NpbmdcclxuICAgIH1cclxuXHJcbiAgICBpZiAoY29tbWFuZHMgJiYgdHlwZW9mIGNvbW1hbmRzLnJlbW92ZUNvbW1hbmQgPT09ICdmdW5jdGlvbicpIHtcclxuICAgICAgY29tbWFuZHMucmVtb3ZlQ29tbWFuZCgnU0NETicpO1xyXG4gICAgICBjb21tYW5kcy5yZW1vdmVDb21tYW5kKCdjZG4tbGlicmFyeScpO1xyXG4gICAgfSBlbHNlIGlmIChlZGl0b3JNYW5hZ2VyLmVkaXRvciAmJiBlZGl0b3JNYW5hZ2VyLmVkaXRvci5jb21tYW5kcykge1xyXG4gICAgICBlZGl0b3JNYW5hZ2VyLmVkaXRvci5jb21tYW5kcy5yZW1vdmVDb21tYW5kKCdTQ0ROJyk7XHJcbiAgICAgIGVkaXRvck1hbmFnZXIuZWRpdG9yLmNvbW1hbmRzLnJlbW92ZUNvbW1hbmQoJ2Nkbi1saWJyYXJ5Jyk7XHJcbiAgICB9XHJcbiAgfSk7XHJcbn0iXSwKICAibWFwcGluZ3MiOiAiOzs7QUFBQTtBQUFBLElBQ0UsU0FBVztBQUFBLElBQ1gsSUFBTTtBQUFBLElBQ04sTUFBUTtBQUFBLElBQ1IsU0FBVztBQUFBLElBQ1gsYUFBZTtBQUFBLElBQ2YsTUFBUTtBQUFBLElBQ1IsTUFBUTtBQUFBLElBQ1IsUUFBVTtBQUFBLElBQ1YsT0FBUyxDQUFDO0FBQUEsSUFDVixnQkFBa0I7QUFBQSxJQUNsQixPQUFTO0FBQUEsSUFDVCxTQUFXO0FBQUEsSUFDWCxZQUFjO0FBQUEsSUFDZCxVQUFZLENBQUMsYUFBYSxVQUFVLFdBQVcsT0FBTyxPQUFPO0FBQUEsSUFDN0QsUUFBVTtBQUFBLE1BQ1IsTUFBUTtBQUFBLE1BQ1IsUUFBVTtBQUFBLE1BQ1YsS0FBTztBQUFBLElBQ1Q7QUFBQSxFQUNGOzs7QUNsQkEsTUFBTSxrQkFBTixNQUFzQjtBQUFBLElBQ3BCLGNBQWM7QUFDWixXQUFLLFVBQVU7QUFBQSxRQUNiLEVBQUUsTUFBTSxTQUFTLFNBQVMsNENBQTRDLFVBQVUsT0FBTyxNQUFNLFNBQVMsVUFBVSxDQUFDLFNBQVMsT0FBTyxHQUFHLEtBQUsscUJBQXFCLE1BQU0sbUNBQW1DLEtBQUssa0VBQWtFLFFBQVEsaUdBQWlHLE1BQU0seUJBQXlCLE9BQU8sQ0FBQyxFQUFFO0FBQUEsUUFDaGEsRUFBRSxNQUFNLGNBQWMsU0FBUyxpREFBaUQsVUFBVSxPQUFPLE1BQU0sU0FBUyxVQUFVLENBQUMsU0FBUyxPQUFPLEdBQUcsS0FBSyxnQ0FBZ0MsTUFBTSwyQkFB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
