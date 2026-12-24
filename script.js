
// THE VZN — site interactions
(() => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const projects = [
    {
      title: "MILLWALL V BURNLEY",
      image: "images/IMG_2139.jpg",
      alt: "Millwall versus Burnley matchday photograph"
    },
    {
      title: "PUNJAB UNITED V CROWBOROUGH",
      image: "images/IMG_3648.jpg",
      alt: "Punjab United versus Crowborough matchday photograph"
    },
    {
      title: "MILLWALL U21 V CHARLTON",
      image: "images/IMG_4792.jpg",
      alt: "Millwall under 21 versus Charlton matchday photograph"
    }
  ];

  // Featured photograph viewer
  const viewer = document.getElementById("viewer");
  const viewerImage = document.getElementById("viewer-image");
  const viewerTitle = document.getElementById("viewer-title");
  const closeViewerButton = document.getElementById("viewer-close");

  let previousFocus = null;

  if (viewer && viewerImage && viewerTitle && closeViewerButton) {
    document.querySelectorAll(".game").forEach(card => {
      card.addEventListener("click", event => {
        const index = Number(card.dataset.game);
        const project = projects[index];

        if (!project) return;

        event.preventDefault();

        previousFocus = document.activeElement;

        viewerImage.src = project.image;
        viewerImage.alt = project.alt;
        viewerTitle.textContent = project.title;

        viewer.classList.add("open");
        viewer.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        closeViewerButton.focus();
      });
    });

    const closeViewer = () => {
      viewer.classList.remove("open");
      viewer.setAttribute("aria-hidden", "true");

      viewerImage.removeAttribute("src");

      document.body.style.overflow = "";

      if (previousFocus && typeof previousFocus.focus === "function") {
        previousFocus.focus();
      }
    };

    closeViewerButton.addEventListener("click", closeViewer);

    viewer.addEventListener("click", event => {
      if (event.target === viewer) {
        closeViewer();
      }
    });

    document.addEventListener("keydown", event => {
      if (!viewer.classList.contains("open")) return;

      if (event.key === "Escape") {
        closeViewer();
      }

      // Keep keyboard focus inside the modal.
      if (event.key === "Tab") {
        event.preventDefault();
        closeViewerButton.focus();
      }
    });
  }

  // Responsive navigation
  const menuButton = document.getElementById("menu-button");
  const nav = document.getElementById("nav");

  if (menuButton && nav) {
    const setMenu = open => {
      nav.classList.toggle("open", open);

      menuButton.setAttribute(
        "aria-expanded",
        String(open)
      );

      menuButton.setAttribute(
        "aria-label",
        open ? "Close menu" : "Open menu"
      );
    };

    menuButton.addEventListener("click", () => {
      setMenu(!nav.classList.contains("open"));
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        setMenu(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 600) {
        setMenu(false);
      }
    });
  }

  // Horizontal club badge rail
  // Supports arrows, keyboard, trackpad and touch.
  const badgeTrack = document.getElementById("badge-track");
  const badgePrev = document.getElementById("badge-prev");
  const badgeNext = document.getElementById("badge-next");

  if (badgeTrack && badgePrev && badgeNext) {
    const scrollBadges = direction => {
      badgeTrack.scrollBy({
        left: direction * Math.max(
          220,
          badgeTrack.clientWidth * 0.65
        ),
        behavior: "smooth"
      });
    };

    badgePrev.addEventListener("click", () => {
      scrollBadges(-1);
    });

    badgeNext.addEventListener("click", () => {
      scrollBadges(1);
    });

    badgeTrack.addEventListener("keydown", event => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollBadges(-1);
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollBadges(1);
      }
    });

    badgeTrack.addEventListener("wheel", event => {
      if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
        event.preventDefault();
        badgeTrack.scrollLeft += event.deltaY;
      }
    }, { passive: false });
  }
})();
