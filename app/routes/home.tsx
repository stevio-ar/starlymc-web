import { useState, type MouseEvent } from "react";
import type { Route } from "./+types/home";
import "./home.css";

export function meta({}: Route.MetaArgs) {
    return [
        { title: "StarlyMC | Network de Minecraft Java" },
        {
            name: "description",
            content: "Descubre StarlyMC, una comunidad de Minecraft donde comienza tu próxima aventura.",
        },
    ];
}

const SERVER_IP = "play.starlymc.net";
const STORE_URL = "https://buy.starlymc.net";
const DISCORD_URL = "https://discord.starlymc.net";
const LOGO = "/starlymc-logo.webp";

const modes = [
    {
        name: "Survival Custom",
        icon: "⚔️",
        theme: "survival Custom",
        image: "/starlymc-survival1263-foto1.webp",
        subtitle: "Construye tu propia historia",
        description:
            "Explora un mundo lleno de posibilidades, construye tu propia historia en una modalidad personalizada y con aventuras increíbles.",
        features: [
            "Exploración",
            "Economía",
            "Construcción",
            "Comunidad",
        ],
    },
    {
        name: "SkyBlock",
        icon: "🏝️",
        theme: "skyblock",
        image: "/starlymc-skyblock1-foto1.webp",
        subtitle: "Una isla. Infinitas posibilidades.",
        description:
            "Comienza tu aventura en una pequeña isla suspendida en el vacío. Consigue recursos, amplía tu territorio y convierte tu isla en un auténtico imperio.",
        features: [
            "Islas personalizadas",
            "Economía",
            "Recompensas",
            "Progresión",
        ],
    },
];

const steps = [
    {
        number: "01",
        title: "Abre Minecraft",
        description:
            "Inicia Minecraft Java Edition desde tu launcher habitual.",
    },
    {
        number: "02",
        title: "Añade el servidor",
        description:
            "Accede al menú Multijugador, pulsa Añadir servidor e introduce nuestra dirección IP.",
    },
    {
        number: "03",
        title: "¡Empieza a jugar!",
        description:
            "Conéctate a StarlyMC, elige tu modalidad favorita y comienza tu aventura.",
    },
];

export default function Home() {
    const [activeMode, setActiveMode] = useState(0);
    const [copied, setCopied] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const mode = modes[activeMode];

    function navigateSection(event: MouseEvent<HTMLAnchorElement>) {
        setMenuOpen(false);
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const hash = event.currentTarget.hash;
        const target = document.getElementById(hash.slice(1));
        if (!target) return;
        event.preventDefault();
        const header = document.querySelector(".starly-header");
        const start = window.scrollY;
        const end = Math.max(0, target.getBoundingClientRect().top + start - (header?.getBoundingClientRect().height ?? 0));
        window.history.replaceState(null, "", hash);
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            window.scrollTo({ top: end, behavior: "instant" });
            return;
        }
        const began = performance.now();
        function frame(now: number) {
            const progress = Math.min((now - began) / 350, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            window.scrollTo({ top: start + (end - start) * eased, behavior: "instant" });
            if (progress < 1) requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
    }

    async function copyIP() {
        try {
            await navigator.clipboard.writeText(SERVER_IP);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2200);
        } catch {
            window.prompt("Copia nuestra dirección IP:", SERVER_IP);
        }
    }

    return (
        <div className="starly-home">

            <header className="starly-header">
                <div className="starly-nav container">
                    <a href="#inicio" className="nav-brand" onClick={navigateSection}>
                        <img src={LOGO} alt="StarlyMC" />
                    </a>

                    <button
                        className="mobile-toggle"
                        aria-label="Abrir menú"
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? "✕" : "☰"}
                    </button>

                    <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
                        <a href="#inicio" onClick={navigateSection}>
                            Inicio
                        </a>
                        <a href="#como-entrar" onClick={navigateSection}>
                            Cómo entrar
                        </a>
                        <a href="#modalidades" onClick={navigateSection}>
                            Modalidades
                        </a>
                        <a href="#comunidad" onClick={navigateSection}>
                            Comunidad
                        </a>
                        <div className="nav-actions">
                            <a href="#como-entrar" onClick={navigateSection} className="game-button blue small nav-play">Jugar</a>
                            <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="game-button gold small">Tienda</a>
                            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="game-button purple small discord-button">Discord</a>
                        </div>
                    </nav>
                </div>
            </header>

            <main>

                <section id="inicio" className="starly-hero">

                    <div className="hero-stars" aria-hidden="true">
                        {Array.from({ length: 42 }, (_, i) => (
                            <span
                                key={i}
                                style={{
                                    left: `${(i * 37 + 13) % 100}%`,
                                    top: `${(i * 23 + 7) % 100}%`,
                                    width: `${3 + (i % 4) * 2}px`,
                                    height: `${3 + (i % 4) * 2}px`,
                                    animationDelay: `${(i % 9) * 0.6}s`,
                                }}
                            />
                        ))}
                    </div>

                    <div className="hero-planet planet-one" />
                    <div className="hero-planet planet-two" />

                    <div className="hero-content container">

                        <div className="hero-eyebrow">
                            ✦ &nbsp; NETWORK DE MINECRAFT JAVA &nbsp; ✦
                        </div>

                        <img
                            className="hero-logo"
                            src={LOGO}
                            alt="StarlyMC"
                        />

                        <h1>¡ÚNETE A LA COMUNIDAD!</h1>

                        <p>
                            Descubre la network que revolucionará
                            tu manera de jugar a Minecraft. Tu nueva aventura.
                        </p>

                        <div className="hero-actions">
                            <a
                                href="#como-entrar"
                                className="game-button blue"
                            >
                                Empezar a jugar
                            </a>

                            <a
                                href={STORE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="game-button gold"
                            >
                                Tienda oficial
                            </a>
                        </div>

                        <button
                            className={`server-address ip-card ${copied ? "is-copied" : ""}`}
                            aria-label={copied ? "IP copiada" : "Copiar " + SERVER_IP}
                            onClick={copyIP}
                        >
                            <span>{SERVER_IP}</span>
                        </button>

                    </div>

                    <a href="#modalidades" className="hero-scroll">
                        ↓
                    </a>

                </section>

                <section className="about-section">
                    <div className="container about-grid">

                        <div className="about-text">
                            <span className="eyebrow">
                                MUCHO MÁS QUE MINECRAFT
                            </span>

                            <h2>¿Qué es StarlyMC?</h2>

                            <p>
                                StarlyMC es un servidor de Minecraft creado
                                para ofrecer una experiencia de juego
                                entretenida, cuidada y diferente.
                            </p>

                            <p>
                                Queremos construir una comunidad en la que
                                cada jugador pueda disfrutar, conocer gente
                                y vivir nuevas aventuras.
                            </p>

                            <a
                                href="#modalidades"
                                className="game-button blue"
                            >
                                Descubre StarlyMC
                            </a>
                        </div>

                        <div className="about-art">
                            <span className="orbit orbit-one" />
                            <span className="orbit orbit-two" />
                            <span className="orbit-star">✦</span>
                            <img src={LOGO} alt="StarlyMC" />
                        </div>

                    </div>
                </section>

                <section id="como-entrar" className="join-section">
                    <div className="container">

                        <div className="section-heading">
                            <span className="eyebrow">
                                TU AVENTURA EMPIEZA AQUÍ
                            </span>
                            <h2>Cómo entrar</h2>
                            <p>
                                Conéctate a StarlyMC y empieza a jugar con estos sencillos pasos...
                            </p>
                        </div>

                        <button
                            className={`join-address ip-card ${copied ? "is-copied" : ""}`}
                            onClick={copyIP}
                            aria-label={copied ? "IP copiada" : "Copiar " + SERVER_IP}
                        >
                            <span>{SERVER_IP}</span>
                        </button>

                        <div className="join-steps">
                            {steps.map((step) => (
                                <article
                                    key={step.number}
                                    className={`step-card ${step.number === "02" ? "step-card-mascot" : ""}`}
                                >
                                    <span className="step-number">
                                        {step.number}
                                    </span>
                                    <h3>{step.title}</h3>
                                    <p>{step.description}</p>
                                    {step.number === "02" && (
                                        <img
                                            className="join-mascot"
                                            src="/starlymc-mascota-foto1.webp"
                                            alt=""
                                        />
                                    )}
                                </article>
                            ))}
                        </div>

                    </div>
                </section>

                <section id="modalidades" className="modes-section">
                    <div className="container">

                        <div className="section-heading">
                            <span className="eyebrow">ELIGE TU AVENTURA</span>
                            <h2 className="modes-title">
                                Nuestras modalidades
                            </h2>
                            <p>
                                Descubre diferentes formas de disfrutar Minecraft.
                            </p>
                        </div>

                        <div className="mode-selector">
                            {modes.map((item, index) => (
                                <button
                                    key={item.name}
                                    className={`mode-tab ${item.theme} ${
                                        activeMode === index ? "active" : ""
                                    }`}
                                    aria-pressed={activeMode === index}
                                    onClick={() => setActiveMode(index)}
                                >
                                    <span className="mode-icon">
                                        {item.icon}
                                    </span>
                                    <span>{item.name}</span>
                                </button>
                            ))}

                            <div className="mode-tab upcoming">
                                <span className="mode-icon">✦</span>
                                <span>Próximamente</span>
                            </div>
                        </div>

                        <article
                            key={mode.name}
                            className={`mode-showcase ${mode.theme}`}
                        >
                            <div
                                className="mode-art"
                                style={{
                                    backgroundImage: `url("${mode.image}")`,
                                }}
                            />

                            <div className="mode-details">
                                <span className="eyebrow">
                                    {mode.subtitle}
                                </span>

                                <h3>{mode.name}</h3>
                                <p>{mode.description}</p>

                                <div className="mode-features">
                                    {mode.features.map((feature) => (
                                        <span key={feature}>
                                            <b>✓</b> {feature}
                                        </span>
                                    ))}
                                </div>

                                <a
                                    href="#como-entrar"
                                    className="game-button blue"
                                >
                                    Jugar ahora
                                </a>
                            </div>
                        </article>

                    </div>
                </section>

                <section id="comunidad" className="community-section">
                    <div className="container">

                        <div className="section-heading">
                            <span className="eyebrow">
                                FORMA PARTE DE STARLYMC
                            </span>
                            <h2>Nuestra comunidad</h2>
                            <p>
                                Explora más allá del servidor.
                            </p>
                        </div>

                        <div className="community-grid">

                            <article className="community-card discord-card">
                                <svg className="community-icon discord-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.211.375-.445.864-.608 1.249a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.249.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.014.043.031.056a19.9 19.9 0 0 0 5.993 3.03.077.077 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.075.075 0 0 0-.041-.104 13.1 13.1 0 0 1-1.872-.892.075.075 0 0 1-.008-.125c.126-.094.252-.192.372-.291a.072.072 0 0 1 .075-.01c3.928 1.793 8.18 1.793 12.061 0a.072.072 0 0 1 .076.009c.12.099.246.198.373.292a.075.075 0 0 1-.006.125 12.3 12.3 0 0 1-1.873.891.075.075 0 0 0-.04.105c.36.698.772 1.363 1.225 1.993a.075.075 0 0 0 .084.028 19.84 19.84 0 0 0 6.003-3.03.075.075 0 0 0 .031-.055c.5-5.177-.838-9.674-3.548-13.66a.06.06 0 0 0-.028-.027ZM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419s.955-2.419 2.157-2.419c1.211 0 2.176 1.095 2.157 2.419 0 1.334-.955 2.419-2.157 2.419Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419s.955-2.419 2.157-2.419c1.211 0 2.176 1.095 2.157 2.419 0 1.334-.946 2.419-2.157 2.419Z" />
                                </svg>
                                <h3>Discord</h3>
                                <p>
                                    Conoce a otros jugadores, entérate el
                                    primero de las novedades y comparte tus
                                    aventuras con nuestra comunidad.
                                </p>
                                <a
                                    href={DISCORD_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="game-button purple discord-button"
                                >
                                    Discord
                                </a>
                            </article>

                            <article className="community-card store-card">
                                <svg className="community-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M5 7h14l2 14H3L5 7Z"/>
                                    <path d="M9 9V6a3 3 0 0 1 6 0v3"/>
                                </svg>
                                <h3>Tienda oficial</h3>
                                <p>
                                    Descubre nuestros rangos y productos y
                                    cómpranos algo para apoyar la mejora constante
                                    de StarlyMC.
                                </p>
                                <a
                                    href={STORE_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="game-button gold"
                                >
                                    Visitar tienda
                                </a>
                            </article>

                        </div>
                    </div>
                </section>

                <section className="final-section">
                    <div className="container">
                        <img
                            className="final-mascot"
                            src="/starlymc-mascota-foto1.webp"
                            alt="Mascota de StarlyMC"
                        />
                        <h2>Tu historia empieza aquí</h2>
                        <p>¿Estás preparado para tu próxima aventura?</p>
                        <button
                            className="game-button gold"
                            onClick={copyIP}
                        >
                            {copied ? "¡IP copiada!" : SERVER_IP}
                        </button>
                    </div>
                </section>

            </main>

            <footer className="starly-footer">
                <div className="container">

                    <div className="footer-grid">

                        <div className="footer-brand">
                            <img src={LOGO} alt="StarlyMC" />
                            <p>Un universo de posibilidades.</p>
                        </div>

                        <div className="footer-column">
                            <h3>Explora</h3>
                            <a href="#inicio">Inicio</a>
                            <a href="#modalidades">Modalidades</a>
                            <a href="#como-entrar">Cómo entrar</a>
                            <a href="#comunidad">Comunidad</a>
                        </div>

                        <div className="footer-column">
                            <h3>StarlyMC</h3>
                            <a href={STORE_URL} target="_blank" rel="noopener noreferrer">
                                Tienda oficial
                            </a>
                            <a href="https://www.starlymc.net/directrices" target="_blank" rel="noopener noreferrer">
                                Directrices
                            </a>
                        </div>

                    </div>

                    <div className="footer-bottom">
                        <span>
                            StarlyMC © {new Date().getFullYear()}
                        </span>
                        <p>
                            StarlyMC no es un producto oficial de Minecraft
                            ni está afiliado con Mojang o Microsoft.
                        </p>
                    </div>

                </div>
            </footer>

        </div>
    );
}
