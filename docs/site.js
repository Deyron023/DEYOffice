(() => {
  "use strict";
  // Aucune collecte tant qu'une adresse officielle n'a pas été renseignée.
  const donationUrl = "";
  const $ = id => document.getElementById(id);
  const regular = event => !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;

  const platforms = [...document.querySelectorAll(".systems a")];
  const desktopLinux = /Linux/i.test(navigator.userAgentData?.platform || navigator.platform || "") &&
    !/Android|CrOS/i.test(navigator.userAgent);
  function choosePlatform() {
    const preference = new URLSearchParams(location.search).get("os");
    const hash = location.hash;
    const os = hash === "#linux" ? "linux" :
      ["#applications","#installation"].includes(hash) ? "windows" :
      ["windows","linux"].includes(preference) ? preference :
      (hash && document.documentElement.dataset.os) || (desktopLinux ? "linux" : "windows");
    document.documentElement.dataset.os = os;
    for (const link of platforms) {
      if (link.dataset.os === os) link.setAttribute("aria-current","true");
      else link.removeAttribute("aria-current");
    }
  }
  choosePlatform();
  for (const link of platforms) {
    link.addEventListener("click", event => {
      if (!regular(event)) return;
      event.preventDefault();
      if (location.protocol === "file:") {
        location.href = "?os=" + link.dataset.os;
        return;
      }
      history.pushState(null, "", "?os=" + link.dataset.os);
      choosePlatform();
    });
  }
  window.addEventListener("popstate", choosePlatform);
  window.addEventListener("hashchange", () => {
    const before = document.documentElement.dataset.os;
    choosePlatform();
    if (before !== document.documentElement.dataset.os && location.hash)
      $(location.hash.slice(1))?.scrollIntoView();
  });

  const menu = $("menu");
  menu.hidden = false;
  function showNav(open) {
    menu.setAttribute("aria-expanded", String(open));
  }
  menu.addEventListener("click", () => showNav(menu.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("click", event => {
    if (!menu.contains(event.target)) showNav(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      showNav(false);
      menu.focus();
    }
  });

  // Two families of contour lines behind the app window.
  const waves = $("waves");
  function curve(path, gradient, opacity) {
    const line = document.createElementNS("http://www.w3.org/2000/svg", "path");
    line.setAttribute("d", path);
    line.setAttribute("stroke", "url(#" + gradient + ")");
    line.setAttribute("opacity", opacity);
    waves.append(line);
  }
  for (let i = 0; i < 21; i++) {
    curve(`M-20 ${530+i*9} C${250+i*8} ${520+i*8} ${110+i*9} ${90+i*4} ${540+i*5} ${85-i*4} S${895+i*6} ${90+i*9} 1175 ${-96+i*10}`, "lilas", .18 + .19 * i/21);
    curve(`M${190+i*9} 808 C${380+i*8} ${545+i*7} ${665+i*5} ${720-i*4} ${907+i*3} ${497+i*5} S${1070+i*4} ${310+i*5} 1200 ${286+i*8}`, "menthe", .36 - .24*i/21);
  }

  const links = [...document.querySelectorAll("[data-view]")];
  const shots = links.map(a => ({ url: a.href, alt: a.dataset.alt, label: a.textContent.trim() }));
  shots.push({url: $("setup").href, alt: $("setup").querySelector("img").alt, label: "Installation"});
  if ($("prerequisite")) shots.push({url: $("prerequisite").href, alt: "Écran de téléchargement de LibreOffice avec les boutons Localiser et Vérifier à nouveau.", label: "LibreOffice"});
  shots.push({url: $("linux-shot").href, alt: $("linux-shot").querySelector("img").alt, label:"Accueil Linux"});
  const dialog = $("viewer");
  const full = $("full");
  let active = 0;
  let slide = 0;

  function select(index) {
    active = index;
    const shot = shots[index];
    links.forEach((link, i) => {
      if (i === index) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    $("shot").src = $("zoom").href = $("expand").href = shot.url;
    $("shot").alt = shot.alt;
    $("zoom").setAttribute("aria-label", "Agrandir la capture. " + shot.label);
  }
  links.forEach((link, i) => {
    link.addEventListener("click", event => {
      if (!regular(event)) return;
      event.preventDefault();
      select(i);
    });
    link.addEventListener("keydown", event => {
      if (!["ArrowLeft","ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      select((i + (event.key === "ArrowRight" ? 1 : -1) + links.length) % links.length);
      links[active].focus();
    });
  });
  function zoom(enabled) {
    const frame = full.parentElement;
    const size = Math.max(full.naturalWidth, 2 * full.getBoundingClientRect().width, 1.3 * frame.clientWidth);
    frame.style.setProperty("--zoom-width", size + "px");
    frame.classList.toggle("big", enabled);
    $("size").setAttribute("aria-pressed", String(enabled));
    $("size").title = enabled ? "Réduire" : "Zoomer";
    $("size").setAttribute("aria-label", $("size").title);
    frame.scrollTo(0, 0);
  }
  function show(index) {
    slide = (index + shots.length) % shots.length;
    zoom(false);
    full.alt = shots[slide].alt;
    full.src = shots[slide].url;
    $("caption").textContent = shots[slide].label;
  }
  if (typeof dialog.showModal === "function") {
    for (const link of [$("zoom"), $("expand"), $("setup"), $("prerequisite"), $("linux-shot")].filter(Boolean)) {
      link.addEventListener("click", event => {
        if (!regular(event)) return;
        event.preventDefault();
        show(shots.findIndex(shot => shot.url === link.href));
        dialog.showModal();
      });
    }
    $("prev").onclick = () => show(slide - 1);
    $("next").onclick = () => show(slide + 1);
    $("close").onclick = () => dialog.close();
    $("size").onclick = full.onclick = () => zoom(!full.parentElement.classList.contains("big"));
    dialog.addEventListener("keydown", event => {
      if (event.target === full.parentElement && full.parentElement.classList.contains("big")) return;
      if (event.key === "ArrowLeft") show(slide - 1);
      if (event.key === "ArrowRight") show(slide + 1);
    });
    dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    });
  }
  if (/^https:\/\//.test(donationUrl)) {
    $("don").href = donationUrl;
    $("don").hidden = false;
  }
  $("share").addEventListener("click", async event => {
    if (!regular(event)) return;
    event.preventDefault();
    const url = $("share").href;
    try {
      if (navigator.share) await navigator.share({title:"DEYOffice", url});
      else {
        await navigator.clipboard.writeText(url);
        $("feedback").textContent = "Lien copié.";
      }
    } catch (error) {
      if (error.name !== "AbortError") $("feedback").textContent = url;
    }
  });
})();
