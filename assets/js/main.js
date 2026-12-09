/* ===== CONFIGURAÇÃO: troque aqui ===== */
const WHATSAPP = "55SEUNUMERO"; // ex.: 5551999999999
const MSG = "Olá! Vim pelo site e gostaria de conversar sobre um projeto.";
/* Fotos: edite o src das tags <img> no index.html (assets/img/). Se o arquivo nao existir, aparece a imagem provisoria. */
/* Galerias por categoria: liste os arquivos reais de cada projeto */
const GAL = {
  "Arquitetura residencial": [],
  Interiores: [],
  "Quartos infantis": [],
  Banheiros: [],
  "Ambientes planejados": [],
};
/* ====================================== */
const $ = (s, c = document) => c.querySelector(s),
  $$ = (s, c = document) => [...c.querySelectorAll(s)];
document.documentElement.classList.add("js");
$("#yr").textContent = new Date().getFullYear();
const wa = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(MSG);
$("#wa").href = wa;
$("#wa2").href = wa;
$$(".ph > img").forEach((im) => {
  const ok = () => im.parentElement.classList.add("real"),
    bad = () => {
      console.warn("Imagem NAO carregou: " + im.src);
      im.remove();
    };
  if (im.complete) {
    im.naturalWidth ? ok() : bad();
  } else {
    im.addEventListener("load", ok);
    im.addEventListener("error", bad);
  }
});

/* menu muda ao rolar */
const hd = $("#top");
const onS = () =>
  hd.classList.toggle("solid", scrollY > window.innerHeight * 0.9);
addEventListener("scroll", onS, { passive: true });
onS();

/* galeria */
const lb = $("#lb");
let cat = "",
  idx = 0,
  last = null;
const scenes = ["s1", "s2", "s3", "s5", "s6"];
function show() {
  const files = GAL[cat] || [];
  const n = Math.max(files.length, 3);
  const el = $("#lb-img"),
    im = $("img", el);
  el.className = "ph " + scenes[(idx + cat.length) % scenes.length];
  if (files[idx]) {
    im.hidden = false;
    im.onload = () => el.classList.add("real");
    im.onerror = () => {
      im.hidden = true;
    };
    im.src = files[idx];
  } else {
    im.hidden = true;
    im.removeAttribute("src");
  }
  $("#lb-n").textContent = idx + 1 + " / " + n;
}
function open(c, btn) {
  cat = c;
  idx = 0;
  last = btn;
  $("#lb-t").textContent = c;
  lb.classList.add("open");
  document.body.style.overflow = "hidden";
  show();
  $("#lb-x").focus();
}
function close() {
  lb.classList.remove("open");
  document.body.style.overflow = "";
  last && last.focus();
}
function step(d) {
  const n = Math.max((GAL[cat] || []).length, 3);
  idx = (idx + d + n) % n;
  show();
}
$$(".card").forEach((b) =>
  b.addEventListener("click", () => open(b.dataset.cat, b)),
);
$("#lb-x").onclick = close;
$("#lb-p").onclick = () => step(-1);
$("#lb-nx").onclick = () => step(1);
addEventListener("keydown", (e) => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") close();
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});

/* palavras do título "sobre" */
const h = $("#sobre-h");
h.innerHTML = h.textContent
  .split(" ")
  .map((w) => `<span class="w">${w}</span>`)
  .join(" ");

/* animações */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce || !window.gsap) {
  $$(".rv").forEach((e) => (e.style.opacity = 1));
  $$(".about h2 .w").forEach((e) => (e.style.opacity = 1));
  $$(".step").forEach((s) => s.classList.add("on"));
  $("#line").style.transform = "none";
  $$("#detalhes .layer").forEach((l, i) => {
    if (i) l.style.display = "none";
  });
} else {
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();

  /* hero: entrada única + zoom controlado pelo scroll */
  gsap.fromTo(
    ".hero-txt .rv",
    { y: 40, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 1.4,
      ease: "power3.out",
      stagger: 0.18,
      delay: 0.2,
    },
  );

  /* processo: linha progressiva (todas as telas) */
  const steps = $$(".step");
  ScrollTrigger.create({
    trigger: ".steps",
    start: "top 70%",
    end: "bottom 70%",
    onUpdate: (s) => {
      gsap.set("#line", { scaleY: s.progress });
      steps.forEach((el, i) =>
        el.classList.toggle("on", s.progress >= i / steps.length - 0.02),
      );
    },
  });

  mm.add("(min-width: 900px)", () => {
    const hp = $("#hero");
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: hp,
        start: "top top",
        end: "+=170%",
        scrub: 0.8,
        pin: true,
      },
    });
    tl.fromTo(
      ".hero-a",
      { scale: 1 },
      { scale: 1.5, ease: "none", duration: 1 },
      0,
    )
      .to(".hero-a", { opacity: 0, ease: "none", duration: 0.4 }, 0.45)
      .fromTo(
        ".hero-b",
        { opacity: 0 },
        { opacity: 1, ease: "none", duration: 0.4 },
        0.45,
      )
      .fromTo(
        ".hero-b",
        { scale: 1.3 },
        { scale: 1.04, ease: "none", duration: 0.55 },
        0.45,
      )
      .to(
        ".hero-txt",
        { yPercent: -18, opacity: 0, ease: "none", duration: 0.4 },
        0.2,
      );

    /* sobre: palavras surgem + máscara na foto */
    gsap.to(".about h2 .w", {
      opacity: 1,
      stagger: 0.12,
      ease: "none",
      scrollTrigger: {
        trigger: ".about",
        start: "top 70%",
        end: "center 40%",
        scrub: true,
      },
    });
    gsap.fromTo(
      ".portrait",
      { clipPath: "inset(30% 20% 30% 20%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "none",
        scrollTrigger: {
          trigger: ".portrait",
          start: "top 90%",
          end: "top 25%",
          scrub: true,
        },
      },
    );
    gsap.fromTo(
      ".portrait",
      { scale: 1.2 },
      {
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".portrait",
          start: "top 90%",
          end: "bottom 20%",
          scrub: true,
        },
      },
    );

    /* projetos: revelação por máscara + velocidades diferentes */
    $$(".card").forEach((c, i) => {
      gsap.fromTo(
        c.querySelector(".frame"),
        { clipPath: "inset(100% 0 0 0)" },
        {
          clipPath: "inset(0% 0 0 0)",
          duration: 1.3,
          ease: "power3.inOut",
          scrollTrigger: { trigger: c, start: "top 85%" },
        },
      );
      gsap.fromTo(
        c.querySelector(".ph"),
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: c,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
      gsap.to(c, {
        y: [-30, 40, -30, 20, 0][i],
        ease: "none",
        scrollTrigger: {
          trigger: "#projetos",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    /* detalhes: pin com transições entre imagens */
    const L = $$("#detalhes .layer"),
      keys = [
        ["Iluminação", "Luz"],
        ["Materiais", "Madeira"],
        ["Marcenaria", "Texturas"],
        ["Acabamentos", "Linhas"],
      ];
    const dt = gsap.timeline({
      scrollTrigger: {
        trigger: "#detalhes",
        start: "top top",
        end: "+=320%",
        scrub: 0.7,
        pin: true,
        onUpdate: (s) => {
          const k = keys[Math.min(3, Math.floor(s.progress * 4))];
          $("#dl-k").textContent = k[0];
          $("#dl-t").textContent = k[1];
        },
      },
    });
    L.forEach((l, i) => {
      gsap.set(l, { zIndex: i + 1 });
      if (i) gsap.set(l, { clipPath: "inset(100% 0 0 0)" });
      dt.fromTo(
        l.querySelector(".ph"),
        { scale: 1.25 },
        { scale: 1, ease: "none", duration: 1 },
        i,
      );
      if (i)
        dt.to(
          l,
          { clipPath: "inset(0% 0 0 0)", ease: "power2.inOut", duration: 0.8 },
          i - 0.8,
        );
    });

    /* arquiteta e contato: parallax */
    gsap.fromTo(
      ".arq .ph",
      { yPercent: 6 },
      {
        yPercent: -6,
        ease: "none",
        scrollTrigger: {
          trigger: "#arquiteta",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
    gsap.fromTo(
      "#contato .bg",
      { yPercent: -8 },
      {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: "#contato",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
    gsap.from("#contato h2", {
      y: 60,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: { trigger: "#contato", start: "top 55%" },
    });
  });

  /* tablet e celular: movimento leve, sem pin */
  mm.add("(max-width: 899px)", () => {
    gsap.to(".hero-a", {
      scale: 1.15,
      ease: "none",
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
    gsap.to(".hero-b", {
      opacity: 1,
      ease: "none",
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "75% top",
        scrub: true,
      },
    });
    gsap.to(".about h2 .w", {
      opacity: 1,
      stagger: 0.06,
      ease: "none",
      scrollTrigger: {
        trigger: ".about",
        start: "top 80%",
        end: "center 50%",
        scrub: true,
      },
    });
    $$(".card .frame, .portrait, .arq .ph").forEach((el) =>
      gsap.from(el, {
        clipPath: "inset(12% 6% 12% 6%)",
        opacity: 0.4,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 88%" },
      }),
    );
    /* detalhes: sequência simples sem pin */
    const sec = $("#detalhes");
    sec.style.height = "auto";
    sec.style.overflow = "visible";
    $$("#detalhes .layer").forEach((l) => {
      l.style.position = "relative";
      l.style.height = "62vh";
      l.style.overflow = "hidden";
    });
    const t = $(".d-txt");
    t.style.position = "relative";
    t.style.transform = "none";
    t.style.padding = "3rem 0";
    t.style.background = "var(--ink)";
    sec.prepend(t);
    $(".d-lab").style.display = "none";
  });
}
