
"use client";
import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Github, Linkedin, Mail, Gamepad2, Brush, Map, Sun, Moon, Languages, Accessibility } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const copy = {
  es: {
    role: "Game Developer",
    heroDesc:
      "Desarrollo videojuegos enfocados en el diseño de niveles, la jugabilidad y la inmersión visual. Mi objetivo es crear experiencias divertidas, fluidas y memorables, combinando creatividad, narrativa y técnica para dar vida a mundos interactivos.",
    aboutTitle: "Sobre mí",
    aboutSubtitle: "Creatividad, diseño y desarrollo para dar forma a experiencias jugables únicas.",
    aboutP1:
      "Soy un desarrollador de videojuegos en formación con un perfil versátil que combina la idealización, el diseño de niveles, la programación y la integración artística. Me motiva imaginar mundos, sistemas y dinámicas, y transformarlos en experiencias jugables.",
    aboutP2:
      "Lo que más disfruto es crear entornos y mecánicas que transmitan emoción y desafío. Me interesa cómo la narrativa ambiental y la jugabilidad se entrelazan para guiar al jugador y mantener su interés.",
    aboutP3:
      "Mi meta es siempre alcanzar un equilibrio entre lo visual, lo técnico y lo creativo, logrando juegos fluidos, inmersivos y memorables.",
    bullets: [
      "Diseño de niveles y balance de dificultad.",
      "Construcción de entornos 2D/3D inmersivos.",
      "Iteración constante para mejorar el game feel.",
      "Colaboración multidisciplinar y prototipado ágil.",
    ],
    cardLevel: "Diseño de Niveles",
    cardLevelText: "Planificación de espacios, ritmo de juego y narrativa ambiental.",
    cardGameplay: "Gameplay",
    cardGameplayText: "Diseño de mecánicas, interacción y pulido del game feel.",
    cardTechArt: "Arte Técnico",
    cardTechArtText: "Integración de assets 3D, materiales y entornos optimizados.",
    expTitle: "Experiencia",
    expSubtitle: "Experiencias prácticas en diseño de niveles, prototipado y desarrollo de videojuegos 2D/3D.",
    expItems: [
      {
        title: "Level Designer – Proyectos Académicos y Jams",
        period: "2023 – Actualidad",
        bullets: [
          "Diseño de mapas y progresión de niveles.",
          "Balance de dificultad y curva de aprendizaje.",
          "Narrativa ambiental y exploración guiada.",
        ],
        tags: ["Level Design", "Unity", "Godot"],
      },
      {
        title: "Game Developer – Mecánicas y Gameplay",
        period: "2023 – Actualidad",
        bullets: [
          "Prototipos en Unity y Godot.",
          "Cámara, input y UI.",
          "Iteración rápida y pruebas de usuario.",
        ],
        tags: ["C#", "Gameplay", "Prototyping"],
      },
      {
        title: "3D Artist – Modelado e Integración",
        period: "2023 – Actualidad",
        bullets: [
          "Modelado básico y materiales PBR.",
          "Integración de entornos optimizados.",
          "Soporte al gameplay con assets y VFX simples.",
        ],
        tags: ["Blender", "3D", "PBR"],
      },
    ],
    projectsTitle: "Proyectos",
    projectsSubtitle: "Algunos prototipos y proyectos destacados.",
    projectDesc:
      "Breve descripción de tu proyecto. (Ej: prototipo en Unity con game feel pulido y UI responsive)",
    contactTitle: "Contacto",
    contactSubtitle: "¿Quieres colaborar en un proyecto o revisar un prototipo? Escríbeme.",
    contactBtn: "Escríbeme",
    themeLabel: "Tema",
    light: "Claro",
    dark: "Oscuro",
    langLabel: "Idioma",
    motionLabel: "Animaciones",
    motionOn: "Activadas",
    motionOff: "Reducidas",
  },
  en: {
    role: "Game Developer",
    heroDesc:
      "I build games focused on level design, gameplay and visual immersion. My goal is to create fun, smooth and memorable experiences by combining creativity, narrative and solid craft.",
    aboutTitle: "About me",
    aboutSubtitle: "Creativity, design and development to shape unique gameplay experiences.",
    aboutP1:
      "I'm a game developer in training with a versatile profile that blends ideation, level design, programming and art integration. I love imagining worlds, systems and dynamics, then turning them into playable experiences.",
    aboutP2:
      "I especially enjoy crafting spaces and mechanics that deliver emotion and challenge. I care about how environmental storytelling and gameplay guide players and keep them engaged.",
    aboutP3:
      "My goal is to balance visuals, tech and creativity to deliver smooth, immersive and memorable games.",
    bullets: [
      "Level design and difficulty balance.",
      "Building immersive 2D/3D environments.",
      "Constant iteration to improve game feel.",
      "Cross‑disciplinary collaboration and rapid prototyping.",
    ],
    cardLevel: "Level Design",
    cardLevelText: "Space planning, pacing and environmental storytelling.",
    cardGameplay: "Gameplay",
    cardGameplayText: "Mechanics, interaction and polished game feel.",
    cardTechArt: "Technical Art",
    cardTechArtText: "3D asset integration, materials and optimized environments.",
    expTitle: "Experience",
    expSubtitle: "Hands‑on work in level design, prototyping and 2D/3D game development.",
    expItems: [
      {
        title: "Level Designer – Academic Projects & Jams",
        period: "2023 – Present",
        bullets: [
          "Map design and level progression.",
          "Difficulty balance and learning curve.",
          "Environmental storytelling and guided exploration.",
        ],
        tags: ["Level Design", "Unity", "Godot"],
      },
      {
        title: "Game Developer – Mechanics & Gameplay",
        period: "2023 – Present",
        bullets: ["Prototypes in Unity and Godot.", "Camera, input and UI.", "Fast iteration and user testing."],
        tags: ["C#", "Gameplay", "Prototyping"],
      },
      {
        title: "3D Artist – Modeling & Integration",
        period: "2023 – Present",
        bullets: [
          "Basic modeling and PBR materials.",
          "Optimized environment integration.",
          "Gameplay support with assets and simple VFX.",
        ],
        tags: ["Blender", "3D", "PBR"],
      },
    ],
    projectsTitle: "Projects",
    projectsSubtitle: "Some prototypes and highlights.",
    projectDesc: "Short description of your project. (e.g., Unity prototype with polished game feel and responsive UI)",
    contactTitle: "Contact",
    contactSubtitle: "Want to collaborate or review a prototype? Get in touch.",
    contactBtn: "Email me",
    themeLabel: "Theme",
    light: "Light",
    dark: "Dark",
    langLabel: "Language",
    motionLabel: "Motion",
    motionOn: "Enabled",
    motionOff: "Reduced",
  },
};

const FALLBACK_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#6366f1"/>
      <stop offset="1" stop-color="#06b6d4"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="black"/>
  <circle cx="128" cy="128" r="120" fill="url(#g)"/>
  <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="white" font-family="Arial" font-size="36" font-weight="700">AM</text>
</svg>`;

function ParallaxBlobs({ theme, reduced }: { theme: "dark" | "light"; reduced: boolean }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -150]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 120]);
  const opacity = theme === "dark" ? 0.4 : 0.25;
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div style={{ y: y1, opacity }} aria-hidden className="absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full blur-[150px] bg-gradient-to-tr from-indigo-500 via-fuchsia-400 to-sky-400" />
      <motion.div style={{ y: y2, opacity }} aria-hidden className="absolute top-1/2 -right-40 h-[30rem] w-[30rem] rounded-full blur-[150px] bg-gradient-to-tr from-fuchsia-400 via-sky-400 to-indigo-300" />
      <motion.div style={{ y: y3, opacity }} aria-hidden className="absolute -bottom-40 left-1/2 -translate-x-1/2 h-[26rem] w-[26rem] rounded-full blur-[140px] bg-gradient-to-tr from-sky-400 via-indigo-400 to-fuchsia-300" />
    </div>
  );
}

const fadeInUp = (reduced: boolean) => ({
  hidden: { opacity: 0, y: reduced ? 0 : 24 },
  show: { opacity: 1, y: 0, transition: { duration: reduced ? 0 : 0.6 } },
});

const staggerChildren = (reduced: boolean) => ({
  show: { transition: { staggerChildren: reduced ? 0 : 0.12 } },
});

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [lang, setLang] = useState<"es" | "en">("es");
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const savedLang = localStorage.getItem("lang");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
    if (savedLang === "es" || savedLang === "en") setLang(savedLang);
    setReduced(prefersReduced);
  }, []);
  useEffect(() => { localStorage.setItem("theme", theme); }, [theme]);
  useEffect(() => { localStorage.setItem("lang", lang); }, [lang]);

  useEffect(() => {
    if (reduced) return;
    const el = document.getElementById("neon-cursor");
    if (!el) return;
    const handler = (e: MouseEvent) => {
      (el as HTMLDivElement).style.background =
        `radial-gradient(120px circle at ${e.clientX}px ${e.clientY}px, rgba(99,102,241,0.15), transparent 40%), radial-gradient(160px circle at ${e.clientX}px ${e.clientY}px, rgba(236,72,153,0.10), transparent 45%)`;
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [reduced]);

  const t = copy[lang];

  const containerBg =
    theme === "dark"
      ? "text-gray-100 bg-gradient-to-b from-black via-indigo-950 to-fuchsia-950"
      : "text-gray-900 bg-gradient-to-b from-indigo-50 via-sky-50 to-fuchsia-50";

  const cardBase = theme === "dark" ? "bg-white/5 text-gray-300" : "bg-white/80 text-gray-700";
  const projectCard = theme === "dark" ? "bg-black/40" : "bg-white";

  return (
    <div className={`min-h-screen relative overflow-hidden ${containerBg}`}>
      <div className="fixed top-4 right-4 z-[60] flex gap-2">
        <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="px-3 py-2 rounded-2xl shadow-lg bg-white/10 backdrop-blur hover:scale-105 transition flex items-center gap-2" aria-label="Cambiar tema">
          {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          <span className="text-sm">{t.themeLabel}: {theme === "dark" ? t.light : t.dark}</span>
        </button>
        <button onClick={() => setLang(lang === "es" ? "en" : "es")} className="px-3 py-2 rounded-2xl shadow-lg bg-white/10 backdrop-blur hover:scale-105 transition flex items-center gap-2" aria-label="Cambiar idioma">
          <Languages className="w-5 h-5" />
          <span className="text-sm">{t.langLabel}: {lang.toUpperCase()}</span>
        </button>
        <button onClick={() => setReduced(!reduced)} className="px-3 py-2 rounded-2xl shadow-lg bg-white/10 backdrop-blur hover:scale-105 transition flex items-center gap-2" aria-label="Reducir animaciones">
          <Accessibility className="w-5 h-5" />
          <span className="text-sm">{t.motionLabel}: {reduced ? t.motionOff : t.motionOn}</span>
        </button>
      </div>

      {!reduced && (<div className="pointer-events-none fixed inset-0 z-[1]" id="neon-cursor" />)}

      <ParallaxBlobs theme={theme} reduced={reduced} />

      <section className="relative z-10 flex flex-col items-center justify-center h-[100vh] text-center px-6">
        <motion.img
          src={"/profile.jpg"}
          onError={(e) => {
            const target = e.currentTarget as HTMLImageElement;
            target.onerror = null;
            target.src = "data:image/svg+xml;utf8," + encodeURIComponent(FALLBACK_SVG);
          }}
          alt="Alonso Muñoz Córdoba"
          className={`w-44 h-44 rounded-full object-cover shadow-2xl mb-6 ${theme === "dark" ? "ring-4 ring-indigo-500/60" : "ring-4 ring-indigo-300/60"}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: reduced ? 0 : 0.8 }}
        />
        <motion.h1 className={`text-6xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-sky-400 drop-shadow-xl`} initial={{ opacity: 0, y: reduced ? 0 : 20 }} animate={{ opacity: 1, y: 0 }}>
          Alonso Muñoz Córdoba
        </motion.h1>
        <motion.h2 className={`mt-2 text-2xl md:text-3xl font-medium ${theme === "dark" ? "text-indigo-200" : "text-indigo-700"}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduced ? 0 : 0.2 }}>
          {t.role}
        </motion.h2>
        <motion.p className={`mt-6 max-w-2xl text-lg leading-relaxed ${theme === "dark" ? "text-gray-300" : "text-gray-700"}`} variants={fadeInUp(reduced)} initial="hidden" animate="show" transition={{ delay: reduced ? 0 : 0.35 }}>
          {t.heroDesc}
        </motion.p>
        <div className="flex gap-5 mt-8 z-10">
          {[{ C: Github, href: "https://github.com/Patoo49" }, { C: Linkedin, href: "https://linkedin.com/in/tuusuario" }, { C: Mail, href: "mailto:tuemail@gmail.com" }].map(({ C, href }, i) => (
            <motion.a key={i} href={href} target="_blank" className={`p-3 rounded-2xl shadow hover:shadow-2xl hover:-translate-y-0.5 transition ${theme === "dark" ? "bg-white/10" : "bg-white/80"}`} variants={fadeInUp(reduced)} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <C className="w-7 h-7" />
            </motion.a>
          ))}
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduced ? 0 : 0.5 }} className="mt-3">
          <a href="https://patoo49.itch.io" target="_blank" className="inline-flex items-center gap-2 px-3 py-2 rounded-xl shadow bg-white/10 hover:shadow-2xl hover:-translate-y-0.5 transition">
            <span className="text-sm">itch.io</span>
          </a>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section id="sobre-mi" className="px-6 py-32 max-w-7xl mx-auto z-10 relative">
        <motion.div className="mb-14 text-center" initial={{ opacity: 0, y: reduced ? 0 : 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: reduced ? 0 : 0.6 }}>
          <h2 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-sky-400 drop-shadow-lg">{t.aboutTitle}</h2>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed text-gray-300">{t.aboutSubtitle}</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-12 items-start">
          <motion.div className="md:col-span-2" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp(reduced)}>
            <Card className={`shadow-2xl border-0 backdrop-blur-xl rounded-3xl hover:shadow-3xl transition-all ${cardBase}`}>
              <CardContent className="p-10 leading-relaxed text-lg md:text-xl space-y-5">
                <p>{t.aboutP1}</p>
                <p>{t.aboutP2}</p>
                <p>{t.aboutP3}</p>
                <ul className="grid md:grid-cols-2 gap-y-2 mt-6 list-disc pl-6 text-base md:text-lg">
                  {t.bullets.map((b: string, i: number) => (<li key={i}>{b}</li>))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          <div className="grid gap-6">
            {[
              { title: t.cardLevel, text: t.cardLevelText, className: "from-indigo-600 via-fuchsia-600 to-sky-600", icon: Map },
              { title: t.cardGameplay, text: t.cardGameplayText, className: "from-emerald-500 to-cyan-500", icon: Gamepad2 },
              { title: t.cardTechArt, text: t.cardTechArtText, className: "from-amber-500 to-rose-500", icon: Brush },
            ].map(({ title, text, className, icon: Icon }, i) => (
              <motion.div key={i} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp(reduced)} whileHover={{ scale: reduced ? 1 : 1.03 }} className={`rounded-2xl p-6 text-white shadow-xl bg-gradient-to-r ${className}`}>
                <div className="flex items-center gap-3 text-xl font-semibold"><Icon /> {title}</div>
                <p className="mt-2 text-white/90">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experiencia" className="px-6 py-32 max-w-7xl mx-auto z-10 relative">
        <motion.div className="mb-14 text-center" initial={{ opacity: 0, y: reduced ? 0 : 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: reduced ? 0 : 0.6 }}>
          <h2 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-sky-400 drop-shadow-lg">{t.expTitle}</h2>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed text-gray-300">{t.expSubtitle}</p>
        </motion.div>
        <div className="relative pl-6 before:content-[''] before:absolute before:left-0 before:top-0 before:h-full before:w-1 before:rounded-full before:bg-gradient-to-b from-indigo-400 via-fuchsia-400 to-sky-400">
          {t.expItems.map((item: any, idx: number) => (
            <motion.div key={idx} className="mb-10 relative" initial={{ opacity: 0, x: reduced ? 0 : -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 0.6 }}>
              <div className="absolute -left-[1.125rem] top-2 h-5 w-5 rounded-full bg-indigo-400 ring-4 ring-fuchsia-300" />
              <div className="rounded-2xl p-[2px] bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-sky-400 shadow-lg">
                <Card className={`rounded-2xl border-0 ${projectCard}`}>
                  <CardContent className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl font-bold">{item.title}</h3>
                      <span className="text-sm opacity-80">{item.period}</span>
                    </div>
                    <ul className="mt-3 list-disc pl-5 opacity-90">
                      {item.bullets.map((b: string, i: number) => (<li key={i}>{b}</li>))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag: string, i: number) => (<span key={i} className="text-xs px-3 py-1 rounded-full bg-white/10 border border-white/20">{tag}</span>))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="proyectos" className="px-6 py-32 max-w-7xl mx-auto z-10 relative">
        <motion.div className="mb-14 text-center" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.6 }}>
          <h2 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-sky-400 drop-shadow-lg">{t.projectsTitle}</h2>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed text-gray-300">{t.projectsSubtitle}</p>
        </motion.div>
        <div className="grid gap-8 md:grid-cols-2">
          <motion.div variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} initial="hidden" whileInView="show" viewport={{ once: true }} className="rounded-2xl p-[2px] bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-sky-400 shadow-lg">
            <Card className={`rounded-2xl h-full ${projectCard}`}>
              <CardContent className="p-6 flex flex-col gap-4">
                <h3 className="text-xl font-bold">Super Soukoban</h3>
                <p className="opacity-90">Análisis y desarrollo de mecánicas tipo puzzle inspiradas en Sokoban: diseño de niveles, ritmo de progreso y evaluación de la curva de dificultad.</p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-3 py-1 rounded-full bg-white/10 border border-white/20">Puzzle</span>
                  <span className="text-xs px-3 py-1 rounded-full bg-white/10 border border-white/20">Level Design</span>
                </div>
                <a href="https://github.com/JanaPuig/Game-Analysis-Super-Soukoban" target="_blank" className="self-start px-4 py-2 rounded-xl text-white bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-sky-600 hover:opacity-90 transition">Ver repo →</a>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.1 } } }} initial="hidden" whileInView="show" viewport={{ once: true }} className="rounded-2xl p-[2px] bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-sky-400 shadow-lg">
            <Card className={`rounded-2xl h-full ${projectCard}`}>
              <CardContent className="p-6 flex flex-col gap-4">
                <h3 className="text-xl font-bold">Proyecto 2</h3>
                <p className="opacity-90">Breve descripción del proyecto (motor, objetivo, rol, resultados).</p>
                <a href="https://github.com/Patoo49" target="_blank" className="self-start px-4 py-2 rounded-xl text-white bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-sky-600 hover:opacity-90 transition">Ver en GitHub →</a>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contacto" className="px-6 py-32 text-center relative z-10">
        <motion.div className="mb-14 text-center" initial={{ opacity: 0, y: reduced ? 0 : 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: reduced ? 0 : 0.6 }}>
          <h2 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-sky-400 drop-shadow-lg">{t.contactTitle}</h2>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed text-gray-300">{t.contactSubtitle}</p>
        </motion.div>
        <motion.a whileHover={{ scale: reduced ? 1 : 1.03 }} href="mailto:tuemail@gmail.com" className="inline-block px-6 py-3 rounded-2xl text-white font-medium shadow-lg bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-sky-600 hover:opacity-90 transition">{t.contactBtn}</motion.a>
      </section>
    </div>
  );
}
