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
  const careerNodesWrap = careerPath?.querySelector(".career-nodes");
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
  let closeDockTimer = null;

  /* Place detail drawer right below the selected card on mobile / below active row on tablet */
  function positionCareerDrawer(index) {
    if (!careerPath || !drawerWrap) return;

    const width = window.innerWidth;
    if (index >= 0 && careerNodesWrap && width <= 600 && careerNodes[index]) {
      careerNodes[index].insertAdjacentElement("afterend", drawerWrap);
    } else if (index >= 0 && careerNodesWrap && width <= 960 && careerNodes.length) {
      const rowEndIdx = Math.min(
        careerNodes.length - 1,
        Math.floor(index / 2) * 2 + 1
      );
      careerNodes[rowEndIdx].insertAdjacentElement("afterend", drawerWrap);
    } else if (drawerWrap.parentElement !== careerPath) {
      careerPath.appendChild(drawerWrap);
    }
  }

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

    if (closeDockTimer) {
      clearTimeout(closeDockTimer);
      closeDockTimer = null;
    }

    const wasOpen = activeExpIndex >= 0;
    const prevParent = drawerWrap?.parentElement;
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

    positionCareerDrawer(index);

    if (drawerWrap) {
      if (!wasOpen || prevParent !== drawerWrap.parentElement) {
        drawerWrap.classList.remove("is-open");
        void drawerWrap.offsetHeight;
      }
      drawerWrap.classList.add("is-open");
      drawerWrap.setAttribute("aria-hidden", "false");
    }

    if (counterEl) {
      counterEl.textContent = `0${index + 1} / 0${careerNodes.length}`;
    }

    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index === careerNodes.length - 1;

    syncPointerAndRail(index);

    // Keep tapped card comfortably visible below sticky topbar on mobile accordion shifts
    if (window.innerWidth <= 960 && careerNodes[index]) {
      requestAnimationFrame(() => {
        const rect = careerNodes[index].getBoundingClientRect();
        const topbarHeight = 76;
        if (rect.top < topbarHeight || rect.top > window.innerHeight * 0.65) {
          const targetY = window.scrollY + rect.top - topbarHeight - 12;
          window.scrollTo({
            top: Math.max(0, targetY),
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth",
          });
        }
      });
    }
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
      if (closeDockTimer) clearTimeout(closeDockTimer);
      closeDockTimer = setTimeout(() => {
        if (activeExpIndex < 0 && careerPath && drawerWrap.parentElement !== careerPath) {
          careerPath.appendChild(drawerWrap);
        }
      }, 340);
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
        positionCareerDrawer(activeExpIndex);
        syncPointerAndRail(activeExpIndex);
      } else {
        positionCareerDrawer(-1);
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
