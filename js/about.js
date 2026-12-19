(() => {
  const skillTabs = Array.from(document.querySelectorAll(".skills-tab"));
  const skillTags = Array.from(document.querySelectorAll(".skill-tag"));
  const revealItems = Array.from(document.querySelectorAll(".reveal"));

  /* Category-Only Skill Switcher (shows only selected category) */
  function showSkillCategory(category) {
    skillTabs.forEach((btn) => {
      const isActive = btn.getAttribute("data-skill-cat") === category;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    skillTags.forEach((tag) => {
      const match = tag.getAttribute("data-cat") === category;
      tag.hidden = !match;
    });
  }

  if (skillTabs.length && skillTags.length) {
    const initialTab =
      skillTabs.find((btn) => btn.classList.contains("is-active")) ||
      skillTabs[0];
    showSkillCategory(initialTab.getAttribute("data-skill-cat"));

    skillTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const selected = tab.getAttribute("data-skill-cat");
        if (selected) showSkillCategory(selected);
      });
    });
  }

  /* Interactive Horizontal Chronological Career Path */
  const careerPath = document.getElementById("career-path");
  const careerNodes = Array.from(document.querySelectorAll(".career-node"));
  const careerPanels = Array.from(document.querySelectorAll(".career-panel"));
  const drawerWrap = document.getElementById("career-drawer-wrap");
  const railFill = document.getElementById("career-rail-fill");
  const drawerPointer = document.getElementById("career-drawer-pointer");
  const prevBtn = document.getElementById("career-prev-btn");
  const nextBtn = document.getElementById("career-next-btn");
  const counterEl = document.getElementById("career-step-counter");
  const closeBtns = Array.from(document.querySelectorAll("[data-career-close]"));

  let activeExpIndex = -1;

  function syncPointerAndRail(index) {
    if (!careerPath || !railFill || !drawerPointer) return;

    if (index < 0 || !careerNodes[index]) {
      railFill.style.width = "0%";
      careerPath.classList.remove("is-end-reached");
      return;
    }

    const total = careerNodes.length;
    const node = careerNodes[index];
    const nodesContainer = node.parentElement;

    if (nodesContainer && nodesContainer.offsetWidth > 0) {
      const nodeCenter = node.offsetLeft + node.offsetWidth / 2;
      const pct = (nodeCenter / nodesContainer.offsetWidth) * 100;
      const fillPct = index === total - 1 ? 100 : pct;
      railFill.style.width = `${fillPct}%`;
      drawerPointer.style.left = `${pct}%`;
    } else {
      const fallbackPct = ((index + 0.5) / total) * 100;
      railFill.style.width = index === total - 1 ? "100%" : `${fallbackPct}%`;
      drawerPointer.style.left = `${fallbackPct}%`;
    }

    careerPath.classList.toggle("is-end-reached", index === total - 1);
  }

  function openCareerNode(index) {
    if (index < 0 || index >= careerNodes.length) {
      closeCareerDrawer();
      return;
    }

    activeExpIndex = index;
    const activeKey = careerNodes[index].getAttribute("data-exp");

    careerNodes.forEach((node, idx) => {
      const isActive = idx === index;
      const isPassed = idx <= index;
      node.classList.toggle("is-active", isActive);
      node.classList.toggle("is-passed", isPassed);
      node.setAttribute("aria-selected", String(isActive));
      node.setAttribute("aria-expanded", String(isActive));
    });

    careerPanels.forEach((panel) => {
      const match = panel.getAttribute("data-panel") === activeKey;
      panel.hidden = !match;
    });

    if (drawerWrap) {
      drawerWrap.classList.add("is-open");
      drawerWrap.setAttribute("aria-hidden", "false");
    }

    if (counterEl) {
      counterEl.textContent = `0${index + 1} / 0${careerNodes.length}`;
    }

    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index === careerNodes.length - 1;

    syncPointerAndRail(index);
  }

  function closeCareerDrawer() {
    activeExpIndex = -1;

    careerNodes.forEach((node) => {
      node.classList.remove("is-active", "is-passed");
      node.setAttribute("aria-selected", "false");
      node.setAttribute("aria-expanded", "false");
    });

    if (drawerWrap) {
      drawerWrap.classList.remove("is-open");
      drawerWrap.setAttribute("aria-hidden", "true");
    }

    syncPointerAndRail(-1);
  }

  if (careerNodes.length && drawerWrap) {
    careerNodes.forEach((node, index) => {
      node.addEventListener("click", () => {
        if (activeExpIndex === index) {
          closeCareerDrawer();
        } else {
          openCareerNode(index);
        }
      });
    });

    closeBtns.forEach((btn) => {
      btn.addEventListener("click", closeCareerDrawer);
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (activeExpIndex > 0) openCareerNode(activeExpIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (activeExpIndex >= 0 && activeExpIndex < careerNodes.length - 1) {
          openCareerNode(activeExpIndex + 1);
        }
      });
    }

    window.addEventListener("resize", () => {
      if (activeExpIndex >= 0) {
        syncPointerAndRail(activeExpIndex);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (activeExpIndex < 0) return;
      if (e.key === "Escape") {
        closeCareerDrawer();
      }
    });
  }

  /* Scroll Reveal Observer */
  if (revealItems.length) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      revealItems.forEach((el) => el.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
      );

      revealItems.forEach((el) => observer.observe(el));
    }
  }
})();
