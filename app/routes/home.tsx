
import { useState } from "react";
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
const LOGO = "/starlymc-logo.webp";

const modes = [
    {
        name: "Survival",
        icon: "⚔️",
        theme: "survival",
        image: "/starlymc-survival1263-foto1.webp",
        subtitle: "Construye tu propia historia",
        description:
            "Explora un mundo lleno de posibilidades, construye tu hogar, consigue recursos y disfruta de una experiencia Survival junto a nuestra comunidad.",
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
                    <a href="#inicio" className="nav-brand">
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
                        <a href="#inicio" onClick={() => setMenuOpen(false)}>
                            Inicio
                        </a>
                        <a href="#modalidades" onClick={() => setMenuOpen(false)}>
                            Modalidades
                        </a>
                        <a href="#como-entrar" onClick={() => setMenuOpen(false)}>
                            Cómo entrar
                        </a>
                        <a href="#comunidad" onClick={() => setMenuOpen(false)}>
                            Comunidad
                        </a>
                        <a href={STORE_URL} className="game-button gold small">
                            Tienda
                        </a>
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

                        <h1>¡UNETE A LA COMUNIDAD!</h1>

                        <p>
                            Un universo de posibilidades.
                            Una historia. Tu nueva aventura.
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
                                className="game-button gold"
                            >
                                Tienda oficial
                            </a>
                        </div>

                        <button
                            className="server-address"
                            onClick={copyIP}
                        >
                            <span className="server-indicator" />
                            <span className="server-info">
                                <small>Dirección del servidor</small>
                                <strong>{SERVER_IP}</strong>
                            </span>
                            <span className="copy-label">
                                {copied ? "✓ Copiado" : "Copiar IP"}
                            </span>
                        </button>

                    </div>

                    <a href="#modalidades" className="hero-scroll">
                        ↓
                    </a>

                </section>

                <section id="modalidades" className="modes-section">
                    <div className="container">

                        <div className="section-heading">
                            <span className="eyebrow">ELIGE TU AVENTURA</span>
                            <h2>Nuestras modalidades</h2>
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
                                    backgroundImage:
                                        `url("${mode.image}")`,
                                }}
                            >
                                <span className="mode-art-icon">
                                    {mode.icon}
                                </span>
                                <div className="mode-art-name">
                                    {mode.name}
                                </div>
                            </div>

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

                <section id="como-entrar" className="join-section">
                    <div className="container">

                        <div className="section-heading">
                            <span className="eyebrow">
                                TU AVENTURA EMPIEZA AQUÍ
                            </span>
                            <h2>Cómo entrar</h2>
                            <p>
                                Conéctate a StarlyMC en tres sencillos pasos.
                            </p>
                        </div>

                        <div className="join-address">
                            <div>
                                <span>Minecraft Java Edition</span>
                                <strong>{SERVER_IP}</strong>
                            </div>

                            <button
                                className="game-button blue"
                                onClick={copyIP}
                            >
                                {copied ? "¡Copiado!" : "Copiar IP"}
                            </button>
                        </div>

                        <div className="join-steps">
                            {steps.map((step) => (
                                <article
                                    key={step.number}
                                    className="step-card"
                                >
                                    <span className="step-number">
                                        {step.number}
                                    </span>
                                    <h3>{step.title}</h3>
                                    <p>{step.description}</p>
                                </article>
                            ))}
                        </div>

                    </div>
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

                <section id="comunidad" className="community-section">
                    <div className="container">

                        <div className="section-heading">
                            <span className="eyebrow">
                                FORMA PARTE DE STARLYMC
                            </span>
                            <h2>Nuestra comunidad</h2>
                            <p>
                                Tu aventura continúa más allá del servidor.
                            </p>
                        </div>

                        <div className="community-grid">

                            <article className="community-card discord-card">
                                <span className="community-icon">☏</span>
                                <h3>Discord</h3>
                                <p>
                                    Conoce a otros jugadores, descubre
                                    novedades y comparte tus aventuras
                                    con nuestra comunidad.
                                </p>
                                <span className="coming-label">
                                    Enlace disponible próximamente
                                </span>
                            </article>

                            <article className="community-card store-card">
                                <span className="community-icon">★</span>
                                <h3>Tienda oficial</h3>
                                <p>
                                    Descubre nuestros rangos y productos
                                    y apoya el desarrollo de StarlyMC.
                                </p>
                                <a
                                    href={STORE_URL}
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
                        <span className="final-star">✦</span>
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
                            <button onClick={copyIP} className="footer-ip">
                                {copied ? "¡Copiado!" : SERVER_IP}
                            </button>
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
                            <a href={STORE_URL}>Tienda oficial</a>
                            <a href="https://starlymc.net/directrices">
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
