(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var language = (document.documentElement.lang || "ca").split("-")[0];
  var COPY = {
    ca: {
      menuOpen: "Obre el menú", menuClose: "Tanca el menú",
      greeting: "Hola, Virexo Digital! He provat el vostre configurador i m'agradaria parlar del meu negoci.",
      businessLine: "El meu negoci: ", goalLine: "M'agradaria aconseguir: ", channelsLine: "Actualment em troben per: ", projectLine: "Web o Instagram: ", thanks: "Em podeu orientar sobre què tindria més sentit prioritzar? Gràcies!",
      planTitle: "Una primera orientació", aboutBusiness: "Pel que ens expliques de ", aboutBusinessEnd: ", ", aboutBusinessGeneric: "Pel que ens expliques, ", goalSentence: "t’agradaria aconseguir ", planNext: "Això és una primera orientació amb la informació que ens has donat. Si ens envies el resum, parlarem del teu cas i veurem què tindria més sentit prioritzar.", mailSubject: "Consulta sobre el meu negoci — ", copied: "Text copiat. Enganxa'l on vulguis: WhatsApp, correu o Instagram.", copyFailed: "No s'ha pogut copiar automàticament. Fes servir el botó de WhatsApp o el de correu: el missatge ja hi va escrit."
    },
    es: {
      menuOpen: "Abrir menú", menuClose: "Cerrar menú",
      greeting: "Hola, Virexo Digital. He probado vuestro configurador y me gustaría hablar de mi negocio.",
      businessLine: "Mi negocio: ", goalLine: "Me gustaría conseguir: ", channelsLine: "Actualmente me encuentran por: ", projectLine: "Web o Instagram: ", thanks: "¿Podéis orientarme sobre qué tendría más sentido priorizar? ¡Gracias!",
      planTitle: "Una primera orientación", aboutBusiness: "Por lo que nos cuentas de ", aboutBusinessEnd: ", ", aboutBusinessGeneric: "Por lo que nos cuentas, ", goalSentence: "te gustaría conseguir ", planNext: "Esta es una primera orientación basada en la información que nos has dado. Si nos envías el resumen, hablaremos de tu caso y veremos qué tendría más sentido priorizar.", mailSubject: "Consulta sobre mi negocio — ", copied: "Texto copiado. Pégalo donde quieras: WhatsApp, correo o Instagram.", copyFailed: "No se ha podido copiar automáticamente. Usa el botón de WhatsApp o de correo: el mensaje ya está preparado."
    },
    en: {
      menuOpen: "Open menu", menuClose: "Close menu",
      greeting: "Hi, Virexo Digital. I tried your planner and would like to talk about my business.",
      businessLine: "My business: ", goalLine: "I’d like to achieve: ", channelsLine: "People currently find me through: ", projectLine: "Website or Instagram: ", thanks: "Could you help me figure out what to prioritize? Thanks!",
      planTitle: "A first recommendation", aboutBusiness: "From what you’ve told us about ", aboutBusinessEnd: ", ", aboutBusinessGeneric: "From what you’ve told us, ", goalSentence: "you’d like to achieve ", planNext: "This is a first recommendation based on the information you shared. Send us the summary and we can talk through your business and what to prioritize.", mailSubject: "Question about my business — ", copied: "Text copied. Paste it into WhatsApp, email or Instagram.", copyFailed: "Couldn’t copy automatically. Use the WhatsApp or email button; the message is already prepared."
    }
  };
  var T = COPY[language] || COPY.ca;
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- capçalera ---------- */
  var head = document.getElementById("site-head");

  function onScroll() {
    head.classList.toggle("scrolled", window.scrollY > 24);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- menú mòbil ---------- */
  var burger = document.getElementById("burger");
  var menu = document.getElementById("mobile-menu");

  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? T.menuClose : T.menuOpen);
    menu.setAttribute("aria-hidden", String(!open));
  }

  burger.addEventListener("click", function () {
    setMenu(!document.body.classList.contains("menu-open"));
  });

  menu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      setMenu(false);
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && document.body.classList.contains("menu-open")) {
      setMenu(false);
    }
  });

  /* ---------- desplegables (serveis i preguntes) ---------- */
  function setupAccordion(itemSelector, btnSelector, bodySelector, single) {
    var items = document.querySelectorAll(itemSelector);

    items.forEach(function (item) {
      var btn = item.querySelector(btnSelector);
      var body = item.querySelector(bodySelector);

      if (item.classList.contains("open")) {
        body.style.height = "auto";
      }

      btn.addEventListener("click", function () {
        var willOpen = !item.classList.contains("open");

        if (single) {
          items.forEach(function (other) {
            if (other !== item && other.classList.contains("open")) {
              toggle(other, false);
            }
          });
        }

        toggle(item, willOpen);
      });

      function toggle(target, open) {
        var targetBody = target.querySelector(bodySelector);
        var targetButton = target.querySelector(btnSelector);

        target.classList.toggle("open", open);
        targetButton.setAttribute("aria-expanded", String(open));

        if (window.gsap && !reduced) {
          gsap.to(targetBody, {
            height: open ? targetBody.scrollHeight : 0,
            duration: 0.6,
            ease: "power3.inOut",
            onComplete: function () {
              if (open) targetBody.style.height = "auto";
            }
          });
        } else {
          targetBody.style.height = open ? "auto" : "0px";
        }
      }
    });
  }

  setupAccordion(".svc", ".svc-btn", ".svc-body", true);
  setupAccordion(".faq-item", ".faq-q", ".faq-a", true);

  /* ---------- configurador ---------- */
  var GOAL_COPY = {
    ca: {
      vendes: { label: "Més vendes", insight: "Un primer pas podria ser revisar com presentes el que vens i com de fàcil és passar de l’interès a la compra o a una consulta." },
      clients: { label: "Més clients i consultes", insight: "Un primer pas podria ser mirar com et descobreixen les persones i què poden fer després per contactar amb tu." },
      reserves: { label: "Més reserves", insight: "Un primer pas podria ser fer més visible la teva oferta i facilitar que la gent consulti disponibilitat o reservi." },
      visibilitat: { label: "Més visibilitat", insight: "Un primer pas podria ser revisar com et troben a Google i com presentes el negoci a les xarxes." },
      incert: { label: "Trobar per on començar", insight: "Podem començar entenent el negoci i les teves prioritats per veure quines accions tindrien més sentit." }
    },
    es: {
      vendes: { label: "Más ventas", insight: "Un primer paso podría ser revisar cómo presentas lo que vendes y lo fácil que es pasar del interés a la compra o a una consulta." },
      clients: { label: "Más clientes y consultas", insight: "Un primer paso podría ser ver cómo te descubren las personas y qué pueden hacer después para contactar contigo." },
      reserves: { label: "Más reservas", insight: "Un primer paso podría ser dar más visibilidad a tu oferta y facilitar que la gente consulte disponibilidad o reserve." },
      visibilitat: { label: "Más visibilidad", insight: "Un primer paso podría ser revisar cómo te encuentran en Google y cómo presentas tu negocio en redes." },
      incert: { label: "Ver por dónde empezar", insight: "Podemos empezar entendiendo tu negocio y tus prioridades para ver qué acciones tendrían más sentido." }
    },
    en: {
      vendes: { label: "More sales", insight: "A good first step could be reviewing how you present what you sell and how easy it is for people to move from interest to a purchase or enquiry." },
      clients: { label: "More customers and enquiries", insight: "A good first step could be looking at how people discover you and what they can do next to get in touch." },
      reserves: { label: "More bookings", insight: "A good first step could be making your offer easier to find and helping people check availability or book." },
      visibilitat: { label: "More visibility", insight: "A good first step could be reviewing how people find you on Google and how your business appears on social media." },
      incert: { label: "Figure out where to start", insight: "We can start by learning about your business and priorities, then explore which actions make the most sense." }
    }
  };
  var GOALS = GOAL_COPY[language] || GOAL_COPY.ca;

  var CHANNEL_COPY = {
    ca: {
      web: { label: "Tinc web", insight: "Ja tens web. Pot ser útil mirar si explica clarament què ofereixes i facilita que et contactin." },
      xarxes: { label: "Em troben a les xarxes socials", insight: "Ja tens presència a les xarxes. Podem mirar com ajudar les persones que et descobreixen a fer el pas de contactar." },
      google: { label: "Em troben a Google", insight: "Ja et poden trobar a Google. Podem revisar com apareix el negoci i com de fàcil és contactar-hi." },
      anuncis: { label: "Faig anuncis", insight: "Ja fas anuncis. Abans de plantejar canvis, convé entendre què t’estan aportant i on arriben les persones interessades." },
      recomanacions: { label: "Principalment per recomanacions", insight: "Ara et troben sobretot per recomanacions. Podem parlar de com arribar també a persones que encara no et coneixen." },
      incert: { label: "No ho sé ben bé", insight: "No passa res si no ho tens clar. Podem començar parlant de com arriben avui els teus clients." }
    },
    es: {
      web: { label: "Tengo web", insight: "Ya tienes web. Puede ser útil revisar si explica claramente lo que ofreces y facilita que contacten contigo." },
      xarxes: { label: "Me encuentran en redes sociales", insight: "Ya tienes presencia en redes. Podemos ver cómo ayudar a quienes te descubren a dar el paso y contactar contigo." },
      google: { label: "Me encuentran en Google", insight: "Ya pueden encontrarte en Google. Podemos revisar cómo aparece tu negocio y lo fácil que es contactar." },
      anuncis: { label: "Hago anuncios", insight: "Ya haces anuncios. Antes de plantear cambios, conviene entender qué aportan y a quién están llegando." },
      recomanacions: { label: "Principalmente por recomendaciones", insight: "Ahora te encuentran sobre todo por recomendaciones. Podemos hablar de cómo llegar también a personas que aún no te conocen." },
      incert: { label: "No lo tengo muy claro", insight: "No pasa nada si no lo tienes claro. Podemos empezar hablando de cómo llegan hoy tus clientes." }
    },
    en: {
      web: { label: "I have a website", insight: "You already have a website. We can check whether it clearly explains what you offer and makes it easy to contact you." },
      xarxes: { label: "People find me on social media", insight: "You already have a social presence. We can look at how to help people who discover you take the next step and get in touch." },
      google: { label: "People find me on Google", insight: "People can already find you on Google. We can review how your business appears and how easy it is to contact you." },
      anuncis: { label: "I run ads", insight: "You already run ads. Before suggesting changes, it helps to understand what they’re bringing in and who they reach." },
      recomanacions: { label: "Mostly through referrals", insight: "People currently find you mostly through referrals. We can explore ways to reach people who don’t know you yet." },
      incert: { label: "I’m not quite sure", insight: "That’s fine. We can start by talking about how customers find you today." }
    }
  };
  var CHANNELS = CHANNEL_COPY[language] || CHANNEL_COPY.ca;

  var currentGoal = null;
  var currentChannels = [];

  var planBody = document.getElementById("plan-body");
  var waLink = document.getElementById("send-whatsapp");
  var mailLink = document.getElementById("send-email");
  var copyStatus = document.getElementById("copy-status");
  var businessInput = document.getElementById("business-type");
  var linkInput = document.getElementById("project-link");

  function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[char];
    });
  }

  function planText() {
    var lines = [T.greeting];

    var business = businessInput.value.trim();
    var projectLink = linkInput.value.trim();

    if (business) {
      lines.push(T.businessLine + business);
    }

    if (currentGoal){
      lines.push(T.goalLine + GOALS[currentGoal].label)
    };

    if (currentChannels.length) {
      lines.push(
        T.channelsLine +
        currentChannels.map(function (key) {
          return CHANNELS[key].label;
        }).join(", ")
      );
    }

    if (projectLink) {
      lines.push(T.projectLine + projectLink);
    }

    lines.push(
      "",
      T.thanks
    );

    return lines.join("\n");
  }

  function renderPlan(animate) {
    var business = businessInput.value.trim();

    var businessText = business
      ? T.aboutBusiness + "<strong>" + escapeHTML(business) + "</strong>" + T.aboutBusinessEnd
      : T.aboutBusinessGeneric;

    var html = "<h3>" + T.planTitle + "</h3>";

    if (currentGoal) {
  html +=
    '<p class="recommendation">' +
    businessText +
    T.goalSentence + "<strong>" +
    GOALS[currentGoal].label.toLowerCase() +
    ".</strong> " +
    GOALS[currentGoal].insight +
    "</p>";
} else {
  html +=
    '<p class="recommendation">' + businessText + T.goalSentence + "<strong>…</strong></p>";
}

    var channelInsights = currentChannels.map(function (key) {
      return CHANNELS[key].insight;
    });

    if (channelInsights.length) {
      html += '<p class="context">' + channelInsights.join(" ") + "</p>";
    }

    html +=
      '<p class="next">' + T.planNext + '</p>';

    planBody.innerHTML = html;

    var text = planText();

    waLink.href =
      "https://wa.me/34660187649?text=" + encodeURIComponent(text);

    mailLink.href =
      "mailto:info@virexodigital.es?subject=" +
      encodeURIComponent(
        T.mailSubject + (currentGoal ? GOALS[currentGoal].label : "")

        ) +
      "&body=" +
      encodeURIComponent(text);

    copyStatus.textContent = "";
    copyStatus.classList.remove("error");

    if (animate && window.gsap && !reduced) {
      gsap.from(
        planBody.querySelectorAll("h3, .recommendation, .context, .next"),
        {
          opacity: 0,
          y: 14,
          duration: 0.45,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "all"
        }
      );
    }
  }

  renderPlan(false);

  document
    .getElementById("goal-options")
    .addEventListener("click", function (e) {
      var btn = e.target.closest(".option");
      if (!btn) return;

      this.querySelectorAll(".option").forEach(function (option) {
        option.classList.remove("on");
        option.setAttribute("aria-pressed", "false");
      });

      btn.classList.add("on");
      btn.setAttribute("aria-pressed", "true");
      currentGoal = btn.dataset.goal;

      renderPlan(true);
    });

  document
    .getElementById("channel-options")
    .addEventListener("click", function (e) {
      var btn = e.target.closest(".option");
      if (!btn) return;

      var channel = btn.dataset.channel;

      if (channel === "incert") {
        this.querySelectorAll(".option").forEach(function (option) {
          option.classList.remove("on");
          option.setAttribute("aria-pressed", "false");
        });

        btn.classList.add("on");
        btn.setAttribute("aria-pressed", "true");
        currentChannels = ["incert"];
      } else {
        var unsureButton = this.querySelector('[data-channel="incert"]');

        unsureButton.classList.remove("on");
        unsureButton.setAttribute("aria-pressed", "false");
        currentChannels = currentChannels.filter(function (key) {
          return key !== "incert";
        });

        btn.classList.toggle("on");
        btn.setAttribute(
          "aria-pressed",
          String(btn.classList.contains("on"))
        );

        if (btn.classList.contains("on")) {
          currentChannels.push(channel);
        } else {
          currentChannels = currentChannels.filter(function (key) {
            return key !== channel;
          });
        }
      }

      renderPlan(true);
    });

  businessInput.addEventListener("input", function () {
    renderPlan(false);
  });

  linkInput.addEventListener("input", function () {
    renderPlan(false);
  });

  document
    .getElementById("copy-plan")
    .addEventListener("click", function () {
      var text = planText();

      function ok() {
        copyStatus.textContent = T.copied;
        copyStatus.classList.remove("error");
      }

      function fail() {
        copyStatus.textContent = T.copyFailed;
        copyStatus.classList.add("error");
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(ok, function () {
          fallback();
        });
      } else {
        fallback();
      }

      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();

        var done = false;
        try {
          done = document.execCommand("copy");
        } catch (err) {
          done = false;
        }

        document.body.removeChild(ta);

        if (done) {
          ok();
        } else {
          fail();
        }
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
    .from(
      ".hero h1 .line > span",
      {
        yPercent: 100,
        duration: 0.9,
        stagger: 0.1,
        ease: "power4.out"
      },
      0.08
    )
    .from(
      "[data-hero]",
      { opacity: 0, y: 14, duration: 0.7, stagger: 0.08 },
      0.52
    );

  /* la V es dibuixa i després acompanya el scroll */

  /* manifest: les paraules s'encenen amb el scroll */
  var manifesto = document.getElementById("manifesto-text");

  if (manifesto) {
    var words = manifesto.textContent.trim().split(/\s+/);

    manifesto.innerHTML = words
      .map(function (word) {
        var highlight =
          word === "trobi" || word === "contactar" ? " hl" : "";
        return '<span class="w' + highlight + '">' + word + "</span>";
      })
      .join(" ");

    gsap.fromTo(
      manifesto.querySelectorAll(".w"),
      { opacity: 0.16 },
      {
        opacity: 1,
        stagger: 0.06,
        ease: "none",
        scrollTrigger: {
          trigger: manifesto,
          start: "top 82%",
          end: "bottom 45%",
          scrub: 0.5
        }
      }
    );
  }

  /* franja tipogràfica en moviment */
  gsap.fromTo(
    "#strip-inner",
    { xPercent: 0 },
    {
      xPercent: -28,
      ease: "none",
      scrollTrigger: {
        trigger: ".strip",
        start: "top bottom",
        end: "bottom top",
        scrub: 0.6
      }
    }
  );

  /* aparicions suaus en fer scroll */
  gsap.utils.toArray("[data-reveal]").forEach(function (el) {
    gsap.from(el, {
      opacity: 0,
      y: 34,
      duration: 0.95,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 90%"
      }
    });
  });

  /* línia de progrés del procés */
  gsap.to("#steps-progress", {
    scaleY: 1,
    ease: "none",
    scrollTrigger: {
      trigger: "#steps",
      start: "top 72%",
      end: "bottom 55%",
      scrub: 0.6
    }
  });
})();
