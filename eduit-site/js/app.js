(function () {
  "use strict";

  var STORAGE_KEY = "eduit-progress-v1";
  var sections = window.EDUIT_DATA || [];

  /* ---------- Progress storage ---------- */
  function loadProgress() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      /* storage unavailable: progress lasts for this page view only */
    }
  }

  var progress = loadProgress();

  function isDone(id) {
    return progress[id] === true;
  }

  function setDone(id, value) {
    if (value) progress[id] = true;
    else delete progress[id];
    saveProgress();
  }

  function resetProgress() {
    progress = {};
    saveProgress();
  }

  function countDone(lessons) {
    return lessons.filter(function (l) { return isDone(l.id); }).length;
  }

  function allLessons() {
    var out = [];
    sections.forEach(function (s) { out = out.concat(s.lessons); });
    return out;
  }

  /* ---------- Helpers ---------- */
  function el(tag, opts, kids) {
    var node = document.createElement(tag);
    opts = opts || {};
    if (opts.cls) node.className = opts.cls;
    if (opts.text != null) node.textContent = opts.text;
    if (opts.accent) node.style.setProperty("--accent", opts.accent);
    if (opts.attrs) {
      Object.keys(opts.attrs).forEach(function (k) { node.setAttribute(k, opts.attrs[k]); });
    }
    (kids || []).forEach(function (kid) {
      if (kid) node.appendChild(typeof kid === "string" ? document.createTextNode(kid) : kid);
    });
    return node;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function getParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function findSection(slug) {
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].slug === slug) return sections[i];
    }
    return null;
  }

  function progressBar(done, total, label, color) {
    var percent = total === 0 ? 0 : Math.round((done / total) * 100);
    var fill = el("div", { cls: "progress-fill" });
    fill.style.width = percent + "%";
    fill.style.background = color || "var(--brand)";
    return el("div", { cls: "progress" }, [
      el("div", { cls: "progress-meta" }, [
        el("span", { text: label }),
        el("span", { text: done + "/" + total + " lessons · " + percent + "%" })
      ]),
      el("div", {
        cls: "progress-track",
        attrs: {
          role: "progressbar",
          "aria-label": label,
          "aria-valuemin": "0",
          "aria-valuemax": "100",
          "aria-valuenow": String(percent)
        }
      }, [fill])
    ]);
  }

  function markCurrentNav(slug) {
    var links = document.querySelectorAll("nav a");
    Array.prototype.forEach.call(links, function (a) {
      if (slug && a.getAttribute("href") === "section.html?s=" + slug) {
        a.setAttribute("aria-current", "page");
      }
    });
  }

  function notFound(root, message) {
    clear(root);
    root.appendChild(el("div", { cls: "notice" }, [
      el("h1", { text: "Oops, we can't find that" }),
      el("p", { cls: "muted", text: message }),
      el("a", { cls: "button", text: "Back to EduIT", attrs: { href: "index.html" } })
    ]));
  }

  /* ---------- Home page ---------- */
  function renderHome() {
    var overall = document.getElementById("overall");
    var grid = document.getElementById("path-grid");
    if (!overall || !grid) return;

    var lessons = allLessons();
    var done = countDone(lessons);

    clear(overall);
    overall.appendChild(progressBar(done, lessons.length, "Your overall progress"));
    if (done > 0) {
      var reset = el("button", { cls: "link-button", text: "Reset my progress", attrs: { type: "button" } });
      reset.addEventListener("click", function () {
        if (window.confirm("Clear all your saved progress?")) {
          resetProgress();
          renderHome();
        }
      });
      overall.appendChild(reset);
    }

    clear(grid);
    sections.forEach(function (s) {
      var d = countDone(s.lessons);
      var label = d === 0 ? "Start learning" : d === s.lessons.length ? "Review section" : "Continue";
      grid.appendChild(el("article", { cls: "card path-card", accent: s.color }, [
        el("div", { cls: "icon", text: s.icon, attrs: { "aria-hidden": "true" } }),
        el("h3", { text: s.title }),
        el("p", { text: s.tagline }),
        progressBar(d, s.lessons.length, s.title + " progress", s.color),
        el("a", { cls: "button", text: label, attrs: { href: "section.html?s=" + s.slug } })
      ]));
    });
  }

  /* ---------- Section page ---------- */
  function renderSection() {
    var root = document.getElementById("section-root");
    if (!root) return;
    var section = findSection(getParam("s"));
    if (!section) {
      notFound(root, "That learning section doesn't exist.");
      return;
    }

    document.title = section.title + " - EduIT";
    markCurrentNav(section.slug);

    var done = countDone(section.lessons);
    clear(root);

    root.appendChild(el("section", { cls: "section-hero", accent: section.color }, [
      el("div", { cls: "icon", text: section.icon, attrs: { "aria-hidden": "true" } }),
      el("h1", { text: section.title }),
      el("p", { text: section.description })
    ]));

    var panel = el("div", { cls: "panel" }, [
      progressBar(done, section.lessons.length, section.title + " progress", section.color)
    ]);
    if (done === section.lessons.length) {
      panel.appendChild(el("p", { cls: "congrats", text: "🎉 Section complete. Great work!" }));
    }
    root.appendChild(panel);

    var list = el("ol", { cls: "lesson-grid" });
    section.lessons.forEach(function (lesson, index) {
      var finished = isDone(lesson.id);
      var toggle = el("button", {
        cls: finished ? "button secondary" : "button",
        text: finished ? "✓ Completed" : "Mark as complete",
        attrs: { type: "button", "aria-pressed": String(finished) }
      });
      toggle.addEventListener("click", function () {
        setDone(lesson.id, !isDone(lesson.id));
        renderSection();
      });

      list.appendChild(el("li", { cls: "card lesson-card" + (finished ? " is-done" : ""), accent: section.color }, [
        el("div", { cls: "lesson-top" }, [
          el("span", { cls: "lesson-number", text: "Lesson " + (index + 1) }),
          el("span", { cls: "badge", text: lesson.level })
        ]),
        el("h3", { text: lesson.title }),
        el("p", { text: lesson.description }),
        el("div", { cls: "lesson-bottom" }, [
          el("span", { cls: "muted", text: "⏱ " + lesson.minutes + " min" }),
          el("div", { cls: "actions" }, [
            el("a", {
              cls: "button secondary",
              text: "Read lesson",
              attrs: { href: "lesson.html?s=" + section.slug + "&l=" + lesson.id }
            }),
            toggle
          ])
        ])
      ]));
    });
    root.appendChild(list);
  }

  /* ---------- Lesson page ---------- */
  function renderLesson() {
    var root = document.getElementById("lesson-root");
    if (!root) return;
    var section = findSection(getParam("s"));
    var lessonId = getParam("l");
    var index = -1;
    if (section) {
      for (var i = 0; i < section.lessons.length; i++) {
        if (section.lessons[i].id === lessonId) index = i;
      }
    }
    if (!section || index === -1) {
      notFound(root, "That lesson doesn't exist.");
      return;
    }

    var lesson = section.lessons[index];
    document.title = lesson.title + " - EduIT";
    markCurrentNav(section.slug);
    clear(root);

    root.style.setProperty("--accent", section.color);

    root.appendChild(el("a", {
      cls: "back-link",
      text: "← " + section.title,
      attrs: { href: "section.html?s=" + section.slug }
    }));

    root.appendChild(el("header", { cls: "lesson-header" }, [
      el("span", { cls: "lesson-number", text: "Lesson " + (index + 1) + " of " + section.lessons.length }),
      el("h1", { text: lesson.title }),
      el("div", { cls: "lesson-meta" }, [
        el("span", { cls: "badge", text: lesson.level }),
        el("span", { text: "⏱ " + lesson.minutes + " min" })
      ])
    ]));

    var body = el("div", { cls: "lesson-body" });
    lesson.content.forEach(function (para) {
      body.appendChild(el("p", { text: para }));
    });
    root.appendChild(body);

    var list = el("ul");
    lesson.points.forEach(function (p) { list.appendChild(el("li", { text: p })); });
    root.appendChild(el("section", { cls: "key-points" }, [
      el("h2", { text: "Key points" }),
      list
    ]));

    root.appendChild(buildQuiz(lesson.quiz));

    var finished = isDone(lesson.id);
    var complete = el("button", {
      cls: finished ? "button secondary" : "button",
      text: finished ? "✓ Completed" : "Mark as complete",
      attrs: { type: "button", "aria-pressed": String(finished) }
    });
    complete.addEventListener("click", function () {
      setDone(lesson.id, !isDone(lesson.id));
      renderLesson();
    });

    var prev = index > 0 ? section.lessons[index - 1] : null;
    var next = index < section.lessons.length - 1 ? section.lessons[index + 1] : null;

    var footer = el("div", { cls: "lesson-footer" });
    footer.appendChild(prev
      ? el("a", { cls: "button secondary", text: "← Previous", attrs: { href: "lesson.html?s=" + section.slug + "&l=" + prev.id } })
      : el("span"));
    footer.appendChild(complete);
    footer.appendChild(next
      ? el("a", { cls: "button secondary", text: "Next →", attrs: { href: "lesson.html?s=" + section.slug + "&l=" + next.id } })
      : el("a", { cls: "button secondary", text: "Back to section", attrs: { href: "section.html?s=" + section.slug } }));
    root.appendChild(footer);
  }

  function buildQuiz(quiz) {
    var feedback = el("p", { cls: "feedback", attrs: { "aria-live": "polite" } });
    var optionsWrap = el("div", { cls: "options" });
    var buttons = [];

    quiz.options.forEach(function (text, i) {
      var b = el("button", { cls: "option", text: text, attrs: { type: "button" } });
      b.addEventListener("click", function () {
        if (i === quiz.answer) {
          buttons.forEach(function (btn) { btn.disabled = true; });
          b.classList.add("correct");
          feedback.className = "feedback good";
          feedback.textContent = "✓ Correct! " + quiz.explanation;
        } else {
          b.classList.add("wrong");
          b.disabled = true;
          feedback.className = "feedback bad";
          feedback.textContent = "Not quite. Have another go.";
        }
      });
      buttons.push(b);
      optionsWrap.appendChild(b);
    });

    return el("section", { cls: "quiz" }, [
      el("h2", { text: "Quick check" }),
      el("p", { cls: "question", text: quiz.question }),
      optionsWrap,
      feedback
    ]);
  }

  /* ---------- Init ---------- */
  var page = document.body.getAttribute("data-page");
  if (page === "home") renderHome();
  else if (page === "section") renderSection();
  else if (page === "lesson") renderLesson();
})();
