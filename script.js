(function () {
        "use strict";
        var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById("year").textContent = new Date().getFullYear();

        /* ---------- capçalera ---------- */
        var head = document.getElementById("site-head");
        function onScroll() { head.classList.toggle("scrolled", window.scrollY > 24); }
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();

        /* ---------- menú mòbil ---------- */
        var burger = document.getElementById("burger");
        var menu = document.getElementById("mobile-menu");
        function setMenu(open) {
          document.body.classList.toggle("menu-open", open);
          burger.setAttribute("aria-expanded", String(open));
          burger.setAttribute("aria-label", open ? "Tanca el menú" : "Obre el menú");
          menu.setAttribute("aria-hidden", String(!open));
        }
        burger.addEventListener("click", function () {
          setMenu(!document.body.classList.contains("menu-open"));
        });
        menu.querySelectorAll("a").forEach(function (a) {
          a.addEventListener("click", function () { setMenu(false); });
        });
        document.addEventListener("keydown", function (e) {
          if (e.key === "Escape" && document.body.classList.contains("menu-open")) setMenu(false);
        });

        /* ---------- desplegables (serveis i preguntes) ---------- */
        function setupAccordion(itemSelector, btnSelector, bodySelector, single) {
          var items = document.querySelectorAll(itemSelector);
          items.forEach(function (item) {
            var btn = item.querySelector(btnSelector);
            var body = item.querySelector(bodySelector);
            if (item.classList.contains("open")) body.style.height = "auto";
            btn.addEventListener("click", function () {
              var willOpen = !item.classList.contains("open");
              if (single) {
                items.forEach(function (o) {
                  if (o !== item && o.classList.contains("open")) toggle(o, false);
                });
              }
              toggle(item, willOpen);
            });
            function toggle(it, open) {
              var b = it.querySelector(bodySelector);
              var bt = it.querySelector(btnSelector);
              it.classList.toggle("open", open);
              bt.setAttribute("aria-expanded", String(open));
              if (window.gsap && !reduced) {
                gsap.to(b, {
                  height: open ? b.scrollHeight : 0,
                  duration: 0.6, ease: "power3.inOut",
                  onComplete: function () { if (open) b.style.height = "auto"; }
                });
              } else {
                b.style.height = open ? "auto" : "0px";
              }
            }
          });
        }
        setupAccordion(".svc", ".svc-btn", ".svc-body", true);
        setupAccordion(".faq-item", ".faq-q", ".faq-a", true);

        /* ---------- configurador ---------- */
        var GOALS = {
          vendes: { label: "Vendre més", title: 'Objectiu: <span class="serif-i">vendre més.</span>', lines: ["Web orientada a conversió, amb el camí de compra el més curt possible.", "Google Ads per captar qui ja està buscant el que vens, i Meta Ads per crear demanda a la teva zona.", "Mesura de vendes i contactes des del primer dia."] },
          reserves: { label: "Rebre reserves", title: 'Objectiu: <span class="serif-i">rebre reserves.</span>', lines: ["Web amb sistema de reserves o enllaç directe al teu calendari.", "Fitxa de Google, SEO local i anuncis locals perquè et trobin a prop.", "Xarxes que ensenyin l'experiència abans de reservar."] },
          trucades: { label: "Trucades i WhatsApps", title: 'Objectiu: <span class="serif-i">trucades i WhatsApps.</span>', lines: ["Web amb botó de trucada i WhatsApp sempre a un toc.", "Google Ads local per aparèixer quan et necessiten, ara.", "Missatges clars: què fas, on ets i per què tu."] },
          visibilitat: { label: "Donar-me a conèixer", title: 'Objectiu: <span class="serif-i">donar-te a conèixer.</span>', lines: ["Xarxes amb una línia editorial reconeixible i contingut amb estratègia.", "Meta Ads per arribar a la gent de la teva zona amb el missatge correcte.", "Web senzilla i ràpida com a punt de referència, amb base SEO."] }
        };
        var STATES = {
          "sense-web": { label: "No tinc web", line: "Primer pas: una web pròpia, ràpida i a mida. Sense això, tot el trànsit que generis no té on aterrar." },
          "web-fluixa": { label: "Tinc web, però no em porta clients", line: "Auditem la web actual: velocitat, missatge i camí fins al contacte. Sovint no cal refer-la sencera, cal arreglar el que bloqueja." },
          "xarxes-parades": { label: "Xarxes parades o sense rumb", line: "Reactivem les xarxes amb estratègia: què publicar, quan i amb quin objectiu. Res de publicar per publicar." },
          "ads": { label: "Ja faig publicitat", line: "Revisem les campanyes actuals i on va cada euro abans de demanar-te que n'inverteixis més." },
          "zero": { label: "Començo de zero", line: "Comencem per la base: imatge, web i primer canal. Pas a pas, sense gastar en tot alhora." }
        };
        var currentGoal = "vendes";
        var currentStates = [];
        var planBody = document.getElementById("plan-body");
        var waLink = document.getElementById("send-whatsapp");
        var mailLink = document.getElementById("send-email");
        var copyStatus = document.getElementById("copy-status");

        function planLines() {
          var lines = GOALS[currentGoal].lines.slice();
          currentStates.forEach(function (s) { lines.push(STATES[s].line); });
          return lines;
        }
        function planText() {
          var text = "Hola Virexo! He configurat el meu pla a la vostra web.\n\n";
          text += "Objectiu principal: " + GOALS[currentGoal].label + "\n";
          if (currentStates.length) {
            text += "La meva situació: " + currentStates.map(function (s) { return STATES[s].label; }).join("; ") + "\n";
          }
          text += "\nEl pla que m'ha sortit:\n";
          text += planLines().map(function (l, i) { return (i + 1) + ". " + l; }).join("\n");
          text += "\n\nEm podeu dir com ho aterraríeu al meu negoci? Gràcies!";
          return text;
        }
        function renderPlan(animate) {
          var html = "<h3>" + GOALS[currentGoal].title + "</h3><ol>";
          planLines().forEach(function (l) { html += "<li>" + l + "</li>"; });
          html += "</ol>";
          html += '<p class="next">Següent pas: envia\'ns aquest pla i ho aterrem al teu cas, sense compromís.</p>';
          planBody.innerHTML = html;
          var text = planText();
          waLink.href = "https://wa.me/34660187649?text=" + encodeURIComponent(text);
          mailLink.href = "mailto:info@virexodigital.es?subject=" +
            encodeURIComponent("El meu pla — " + GOALS[currentGoal].label) +
            "&body=" + encodeURIComponent(text);
          copyStatus.textContent = "";
          copyStatus.classList.remove("error");
          if (animate && window.gsap && !reduced) {
            gsap.from(planBody.querySelectorAll("h3, li, .next"), {
              opacity: 0, y: 14, duration: 0.45, stagger: 0.05, ease: "power2.out", clearProps: "all"
            });
          }
        }
        renderPlan(false);

        document.getElementById("goal-options").addEventListener("click", function (e) {
          var btn = e.target.closest(".option"); if (!btn) return;
          this.querySelectorAll(".option").forEach(function (c) {
            c.classList.remove("on"); c.setAttribute("aria-pressed", "false");
          });
          btn.classList.add("on"); btn.setAttribute("aria-pressed", "true");
          currentGoal = btn.dataset.goal;
          renderPlan(true);
        });
        document.getElementById("state-options").addEventListener("click", function (e) {
          var btn = e.target.closest(".option"); if (!btn) return;
          btn.classList.toggle("on");
          btn.setAttribute("aria-pressed", String(btn.classList.contains("on")));
          currentStates = Array.prototype.map.call(this.querySelectorAll(".option.on"), function (c) { return c.dataset.state; });
          renderPlan(true);
        });

        document.getElementById("copy-plan").addEventListener("click", function () {
          var text = planText();
          function ok() {
            copyStatus.textContent = "Text copiat. Enganxa'l on vulguis: WhatsApp, correu o Instagram.";
            copyStatus.classList.remove("error");
          }
          function fail() {
            copyStatus.textContent = "No s'ha pogut copiar automàticament. Fes servir el botó de WhatsApp o el de correu: el missatge ja hi va escrit.";
            copyStatus.classList.add("error");
          }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(ok, function () { fallback(); });
          } else {
            fallback();
          }
          function fallback() {
            var ta = document.createElement("textarea");
            ta.value = text;
            ta.setAttribute("readonly", "");
            ta.style.position = "fixed"; ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            var done = false;
            try { done = document.execCommand("copy"); } catch (err) { done = false; }
            document.body.removeChild(ta);
            if (done) ok(); else fail();
          }
        });

        /* ---------- moviment GSAP ---------- */
        if (!window.gsap || reduced) {
          var prog = document.getElementById("steps-progress");
          if (prog) prog.style.transform = "scaleY(1)";
          return;
        }
        gsap.registerPlugin(ScrollTrigger);

        var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".site-head", { y: -12, opacity: 0, duration: 0.65 }, 0)
          .from(".hero h1 .line > span", {
            yPercent: 100, duration: 0.9, stagger: 0.1, ease: "power4.out"
          }, 0.08)
          .from("[data-hero]", { opacity: 0, y: 14, duration: 0.7, stagger: 0.08 }, 0.52);

        /* la V es dibuixa i després acompanya el scroll */
        
        

        /* manifest: les paraules s'encenen amb el scroll */
        var manifesto = document.getElementById("manifesto-text");
        if (manifesto) {
          var words = manifesto.textContent.trim().split(/\s+/);
          manifesto.innerHTML = words.map(function (w) {
            var hl = (w === "trobi" || w === "contactar") ? " hl" : "";
            return '<span class="w' + hl + '">' + w + "</span>";
          }).join(" ");
          gsap.fromTo(manifesto.querySelectorAll(".w"),
            { opacity: 0.16 },
            {
              opacity: 1, stagger: 0.06, ease: "none",
              scrollTrigger: { trigger: manifesto, start: "top 82%", end: "bottom 45%", scrub: 0.5 }
            });
        }

        /* franja tipogràfica en moviment */
        gsap.fromTo("#strip-inner", { xPercent: 0 }, {
          xPercent: -28, ease: "none",
          scrollTrigger: { trigger: ".strip", start: "top bottom", end: "bottom top", scrub: 0.6 }
        });

        /* aparicions suaus en fer scroll */
        gsap.utils.toArray("[data-reveal]").forEach(function (el) {
          gsap.from(el, {
            opacity: 0, y: 34, duration: 0.95, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%" }
          });
        });

        /* línia de progrés del procés */
        gsap.to("#steps-progress", {
          scaleY: 1, ease: "none",
          scrollTrigger: { trigger: "#steps", start: "top 72%", end: "bottom 55%", scrub: 0.6 }
        });
      })();
    