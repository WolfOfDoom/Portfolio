import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Button, Card, Chip } from "@heroui/react";
import {
  Check,
  Clock,
  Copy,
  Cpu,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Languages,
  Mail,
  MapPin,
  Maximize2,
  Server,
  ShieldCheck,
  Smartphone,
  Star,
  TerminalSquare,
  X,
} from "lucide-react";
import { DecodeText } from "./components/DecodeText";
import { MermaidDiagramModal } from "./components/MermaidDiagram";
import { Reveal } from "./components/Reveal";

type Lang = "es" | "en";

interface Project {
  id: string;
  title: string;
  subtitle?: Record<Lang, string>;
  image?: string;
  description: Record<Lang, string>;
  tags: string[];
  github: string;
  demo?: string;
}

interface InfraItem {
  id: string;
  icon: "server" | "shield" | "terminal";
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  tags: string[];
}

interface LatestRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  topics?: string[];
}

const CONTACT_EMAIL = "contacto@jahircrz.space";

function Github({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

const FALLBACK_REPO: LatestRepo = {
  name: "RusTTS-discord",
  description:
    "Bot nativo en Rust (Poise, Songbird, Tokio) de ultra bajo consumo para síntesis y streaming de audio Opus en Discord.",
  html_url: "https://github.com/WolfOfDoom/RusTTS-discord",
  homepage: null,
  language: "Rust",
  stargazers_count: 1,
  pushed_at: new Date().toISOString(),
  topics: ["rust", "discord-bot", "tokio", "systemd"],
};

const HOMELAB_DIAGRAM: Record<Lang, string> = {
  es: `flowchart TB
    subgraph clientes["Clientes"]
        PC["PC principal<br/>CachyOS"]
        MOVIL["iPhone / Tablet"]
    end

    TS{{"Tailscale (WireGuard)<br/>red privada, sin puertos abiertos"}}

    subgraph casa["Homelab"]
        subgraph sinnoh["Sinnoh · Raspberry Pi 4 · 24/7"]
            PIHOLE["Pi-hole<br/>DNS + bloqueo de rastreadores"]
            OLED["Telemetría OLED I2C<br/>Python + systemd"]
            WOL["Wake-on-LAN<br/>enciende WannaCry 8:00"]
        end

        subgraph wannacry["WannaCry · NAS Debian · 8:00-22:00"]
            subgraph nativo["Pila nativa"]
                RUSTTS["RusTTS<br/>bot de voz Opus"]
                LYCHEE["Lychee<br/>fotos familiares"]
                SAMBA["Samba vfs_fruit<br/>mergerfs"]
                CUPS["CUPS<br/>impresora USB"]
                FRESHRSS["FreshRSS"]
                FORGEJO["Forgejo<br/>Git propio"]
            end
            subgraph docker["Docker"]
                VAULT["Vaultwarden<br/>HTTPS vía Tailscale Serve"]
                LINKDING["Linkding"]
                YGG["Yggdrasil<br/>panel de inicio"]
                RSSB["RSS-Bridge"]
            end
        end

        LICUADORA["Licuadora · Arch Linux<br/>laboratorio / pentesting defensivo"]
    end

    GH["GitHub<br/>espejo de repos"]
    RENDER["Render<br/>bots Discord"]

    PC --> TS
    MOVIL --> TS
    TS --> sinnoh
    TS --> wannacry
    TS --> LICUADORA
    WOL -.-> wannacry
    FORGEJO -->|"push mirror"| GH
    GH --> RENDER`,
  en: `flowchart TB
    subgraph clientes["Clients"]
        PC["Main Workstation<br/>CachyOS"]
        MOVIL["iPhone / Tablet"]
    end

    TS{{"Tailscale (WireGuard)<br/>private mesh, zero exposed ports"}}

    subgraph casa["Homelab"]
        subgraph sinnoh["Sinnoh · Raspberry Pi 4 · 24/7"]
            PIHOLE["Pi-hole<br/>DNS + tracker blocking"]
            OLED["I2C OLED Telemetry<br/>Python + systemd"]
            WOL["Wake-on-LAN<br/>wakes WannaCry 8:00"]
        end

        subgraph wannacry["WannaCry · Debian NAS · 8:00-22:00"]
            subgraph nativo["Native stack"]
                RUSTTS["RusTTS<br/>Opus voice bot"]
                LYCHEE["Lychee<br/>family photos"]
                SAMBA["Samba vfs_fruit<br/>mergerfs"]
                CUPS["CUPS<br/>USB printer"]
                FRESHRSS["FreshRSS"]
                FORGEJO["Forgejo<br/>self-hosted Git"]
            end
            subgraph docker["Docker"]
                VAULT["Vaultwarden<br/>HTTPS via Tailscale Serve"]
                LINKDING["Linkding"]
                YGG["Yggdrasil<br/>startpage dashboard"]
                RSSB["RSS-Bridge"]
            end
        end

        LICUADORA["Licuadora · Arch Linux<br/>lab / defensive pentesting"]
    end

    GH["GitHub<br/>repo mirror"]
    RENDER["Render<br/>Discord bots"]

    PC --> TS
    MOVIL --> TS
    TS --> sinnoh
    TS --> wannacry
    TS --> LICUADORA
    WOL -.-> wannacry
    FORGEJO -->|"push mirror"| GH
    GH --> RENDER`,
};

const INFRASTRUCTURE_PILLARS: InfraItem[] = [
  {
    id: "homelab-arch",
    icon: "server",
    title: {
      es: "Arquitectura Homelab Híbrida y Automatizada",
      en: "Automated Hybrid Homelab Architecture",
    },
    description: {
      es: "Infraestructura distribuida entre un servidor NAS legacy (Debian, Pentium, 2 GB RAM DDR2) y una Raspberry Pi 4 arrancando desde HDD con Pi-hole y telemetría I2C OLED en Python (systemd). El NAS combina una pila nativa ligera (Nginx, PHP-FPM, SQLite/Lychee, Samba con vfs_fruit, CUPS) con contenedores aislados en Docker (Vaultwarden, Linkding, Yggdrasil, RSS-Bridge), almacenamiento unificado mediante mergerfs y Forgejo como servidor Git propio con espejo automático hacia GitHub. Ambos nodos operan bajo un ciclo energético automatizado de encendido por Wake-on-LAN y apagado programado, apoyado por timers de systemd para sincronización de repositorios, generación de feeds y vigilancia preventiva de salud de discos (SMART).",
      en: "Distributed infrastructure bridging a legacy NAS server (Debian, Pentium, 2 GB DDR2 RAM) and an HDD-booted Raspberry Pi 4 running Pi-hole and Python I2C OLED telemetry (systemd). The NAS combines a lightweight native stack (Nginx, PHP-FPM, SQLite/Lychee, Samba with vfs_fruit, CUPS) with isolated Docker containers (Vaultwarden, Linkding, Yggdrasil, RSS-Bridge), unified storage via mergerfs, and self-hosted Forgejo Git with automated GitHub mirroring. Both nodes follow an automated power lifecycle using Wake-on-LAN and scheduled shutdowns, backed by systemd timers for repo sync, feed generation, and proactive SMART disk health monitoring.",
    },
    tags: [
      "Debian / RPi 4",
      "Docker",
      "Nginx & PHP-FPM",
      "mergerfs",
      "Forgejo",
      "Wake-on-LAN",
      "systemd Timers",
    ],
  },
  {
    id: "zero-trust-net",
    icon: "shield",
    title: {
      es: "Redes Zero-Trust y Acceso Remoto",
      en: "Zero-Trust Networking & Remote Access",
    },
    description: {
      es: "Interconexión privada multi-dispositivo sobre Tailscale (WireGuard) sin exposición de puertos en el router, implementando cifrado HTTPS interno mediante Tailscale Serve para proteger servicios sensibles como el gestor de contraseñas. Incluye pruebas con redes superpuestas en ZeroTier para atravesar redes con CGNAT y acceso remoto de baja latencia al escritorio mediante Sunshine y Moonlight.",
      en: "Private multi-device mesh networking over Tailscale (WireGuard) with zero router port exposure, enforcing internal HTTPS encryption via Tailscale Serve to protect sensitive services like the password manager. Includes ZeroTier overlay networking for CGNAT traversal and ultra-low latency remote desktop streaming through Sunshine and Moonlight.",
    },
    tags: [
      "Tailscale / WireGuard",
      "Tailscale Serve (HTTPS)",
      "ZeroTier",
      "CGNAT Traversal",
      "Sunshine & Moonlight",
    ],
  },
  {
    id: "sysadmin-sec",
    icon: "terminal",
    title: {
      es: "Administración Multi-Distro, Contenedores y Diagnóstico de Sistemas",
      en: "Multi-Distro Administration, Containers & System Diagnostics",
    },
    description: {
      es: "Operación cotidiana de entornos Linux heterogéneos (Debian, CachyOS con UEFI/Limine y Arch Linux), incluyendo un laboratorio local de contenedores con Docker y clústeres de Kubernetes (Minikube / kubectl). Complementado con diagnóstico de fallos a nivel de bus físico y almacenamiento (smartctl, e2fsck), análisis de registros con journalctl, endurecimiento de servicios (Samba autenticado con permisos por grupo, registros cerrados en Vaultwarden) y auditoría de seguridad defensiva con herramientas de BlackArch (nmap, Lynis, rkhunter, gobuster).",
      en: "Daily operation across heterogeneous Linux environments (Debian, CachyOS with UEFI/Limine, and Arch Linux), including a local container lab with Docker and Kubernetes clusters (Minikube / kubectl). Complemented by physical bus and storage diagnostics (smartctl, e2fsck), log analysis with journalctl, service hardening (group-authenticated Samba, closed Vaultwarden signups), and defensive security auditing with BlackArch tools (nmap, Lynis, rkhunter, gobuster).",
    },
    tags: [
      "Arch / CachyOS / Debian",
      "Kubernetes (Minikube)",
      "smartctl & e2fsck",
      "journalctl",
      "Hardening",
      "nmap • Lynis • rkhunter",
    ],
  },
];

const RUSTTS_PROJECT: Project = {
  id: "rustts-discord",
  title: "RusTTS",
  subtitle: {
    es: "Bot de Voz (TTS) de Ultra Bajo Consumo para Discord",
    en: "Ultra-Low Footprint Discord Voice (TTS) Bot",
  },
  image: "/rustts-status.png",
  description: {
    es: "Bot nativo en Rust (Poise, Songbird, Tokio) diseñado para sintetizar y transmitir audio Opus en tiempo real mediante streaming directo en memoria (zero-disk I/O), consumiendo apenas ~11–20 MB de RAM en un servidor legacy con Debian. Compilado de forma cruzada desde CachyOS hacia glibc 2.36 con cargo-zigbuild y desplegado de manera automatizada como servicio nativo de systemd.",
    en: "Native Rust bot (Poise, Songbird, Tokio) engineered to synthesize and stream real-time Opus audio via in-memory streaming (zero-disk I/O), consuming just ~11–20 MB of RAM on a legacy Debian server. Cross-compiled from CachyOS targeting glibc 2.36 with cargo-zigbuild and automatically deployed as a native systemd service.",
  },
  tags: [
    "Rust",
    "Tokio / Poise",
    "Songbird (Opus)",
    "Zero-Disk I/O",
    "cargo-zigbuild",
    "systemd • Debian",
  ],
  github: "https://github.com/WolfOfDoom/RusTTS-discord",
};

const SAMBARA_PROJECT: Project = {
  id: "sambara",
  title: "Sambara",
  subtitle: {
    es: "Cliente Android Nativo para Galería SMB en WannaCry",
    en: "Native Android SMB Photo Gallery Client for WannaCry",
  },
  description: {
    es: "Aplicación nativa de Android desarrollada en Kotlin con Jetpack Compose y Material 3 (minSdk 26, targetSdk 35). Se conecta por red local/VPN mediante SMB (smbj 0.14.0) para leer y explorar fotos almacenadas en el NAS WannaCry de forma asíncrona con Kotlin Coroutines. Compilada con Gradle y JDK 21 en Arch Linux.",
    en: "Native Android application built in Kotlin with Jetpack Compose and Material 3 (minSdk 26, targetSdk 35). Connects over LAN/VPN via SMB (smbj 0.14.0) to browse and read photos stored on the WannaCry NAS asynchronously using Kotlin Coroutines. Built with Gradle and JDK 21 on Arch Linux.",
  },
  tags: [
    "Kotlin",
    "Jetpack Compose",
    "Material 3",
    "SMB (smbj)",
    "Coroutines",
    "Android • Gradle",
  ],
  github: "https://github.com/WolfOfDoom/Sambara",
};

const WEB_PROJECTS: Project[] = [
  {
    id: "saiko-fulbito",
    title: "Saiko Fulbito",
    image: "/screenshots/saiko-fulbito.png",
    description: {
      es: "Plataforma temática para streaming principalmente de deportes.",
      en: "Themed platform primarily for streaming sports.",
    },
    tags: ["HTML5", "CSS3", "JavaScript", "Streaming UI"],
    github: "https://github.com/WolfOfDoom/Saiko-Fulbito",
    demo: "https://wolfofdoom.github.io/Saiko-Fulbito/",
  },
  {
    id: "yonebayashi",
    title: "Yonebayashi",
    image: "/screenshots/yonebayashi.png",
    description: {
      es: "Website de bot de Discord.",
      en: "Website for a Discord bot.",
    },
    tags: ["Web Design", "Discord Bot", "Frontend"],
    github: "https://github.com/WolfOfDoom/Yonebayashi",
    demo: "https://wolfofdoom.github.io/Yonebayashi/",
  },
  {
    id: "everclean",
    title: "EverClean",
    image: "/screenshots/everclean.png",
    description: {
      es: "Aplicación e-commerce full-stack para una zapatería.",
      en: "Full-stack e-commerce web application for a shoe store.",
    },
    tags: ["Full-Stack", "E-Commerce", "Vercel"],
    github: "https://github.com/WolfOfDoom/EverCleanFullStack",
    demo: "https://evercleanfullstack.vercel.app",
  },
];

const COPY = {
  es: {
    navInfra: "Infraestructura",
    navWeb: "Proyectos Web",
    navContact: "Contáctame",
    bio: "Especializado en construir interfaces web rápidas, responsivas y con un toque único, complementado con administración de servidores Linux, redes Zero-Trust y desarrollo de software.",
    viewGithub: "GitHub",
    exploreInfra: "Ver Infraestructura",
    latestKicker: "GITHUB",
    latestHeading: "PROYECTO MÁS RECIENTE",
    latestUpdated: "Actualizado",
    latestNoDesc: "Repositorio público reciente en GitHub.",
    infraKicker: "HOMELAB & SYSADMIN",
    infraHeading: "INFRAESTRUCTURA Y REDES",
    infraSub: "Servidores self-hosted, redes privadas cifradas y diagnóstico a bajo nivel.",
    diagramBtn: "Ver diagrama de arquitectura",
    diagramTitle: "Arquitectura Homelab y Redes",
    systemsKicker: "SISTEMAS & MOBILE",
    systemsHeading: "DESARROLLO DE SOFTWARE",
    mobileKicker: "ANDROID APP",
    repoBtn: "Ver Repositorio",
    webKicker: "FRONTEND & UI",
    webHeading: "PROYECTOS WEB",
    webSub: "Interfaces responsivas y aplicaciones web desarrolladas.",
    codeBtn: "Código",
    demoBtn: "Demo en vivo",
    zoomHint: "Ampliar captura",
    contactKicker: "CONTACTO",
    contactHeading: "¿Trabajamos juntos?",
    contactSub:
      "Disponible para proyectos web, administración de servidores Linux o colaboraciones técnicas. Escríbeme y revisamos los detalles.",
    contactSendBtn: "Enviar correo",
    contactCopyLabel: "Copiar correo",
    contactCopiedLabel: "¡Copiado!",
    footerTagline: "Construido con React, TypeScript y HeroUI.",
  },
  en: {
    navInfra: "Infrastructure",
    navWeb: "Web Projects",
    navContact: "Contact",
    bio: "Specialized in building fast, responsive web interfaces with a unique touch, backed by Linux server administration, Zero-Trust networking, and software development.",
    viewGithub: "GitHub",
    exploreInfra: "Explore Infrastructure",
    latestKicker: "GITHUB",
    latestHeading: "LATEST PROJECT",
    latestUpdated: "Updated",
    latestNoDesc: "Recent public repository on GitHub.",
    infraKicker: "HOMELAB & SYSADMIN",
    infraHeading: "INFRASTRUCTURE & NETWORKING",
    infraSub: "Self-hosted servers, encrypted overlay networks, and low-level diagnostics.",
    diagramBtn: "View architecture diagram",
    diagramTitle: "Homelab & Network Architecture",
    systemsKicker: "SYSTEMS & MOBILE",
    systemsHeading: "SOFTWARE DEVELOPMENT",
    mobileKicker: "ANDROID APP",
    repoBtn: "View Repository",
    webKicker: "FRONTEND & UI",
    webHeading: "WEB PROJECTS",
    webSub: "Responsive interfaces and web applications.",
    codeBtn: "Code",
    demoBtn: "Live Demo",
    zoomHint: "Expand screenshot",
    contactKicker: "CONTACT",
    contactHeading: "Let's work together?",
    contactSub:
      "Available for web projects, Linux server administration, or technical collaborations. Reach out and let's talk details.",
    contactSendBtn: "Send email",
    contactCopyLabel: "Copy email",
    contactCopiedLabel: "Copied!",
    footerTagline: "Built with React, TypeScript & HeroUI.",
  },
} as const;

export function App() {
  const [lang, setLang] = useState<Lang>("es");
  const [zoomedImage, setZoomedImage] = useState<{ src: string; title: string } | null>(null);
  const [latestRepo, setLatestRepo] = useState<LatestRepo>(FALLBACK_REPO);
  const [copied, setCopied] = useState(false);

  const t = COPY[lang];

  useEffect(() => {
    let active = true;

    async function fetchLatestRepo() {
      try {
        const res = await fetch(
          "https://api.github.com/users/WolfOfDoom/repos?sort=pushed&per_page=10"
        );
        if (!res.ok) return;
        const repos: (LatestRepo & { fork?: boolean })[] = await res.json();
        const ownLatest = repos.find((r) => !r.fork);
        if (active && ownLatest) {
          setLatestRepo(ownLatest);
        }
      } catch {
        // Mantiene FALLBACK_REPO silenciosamente si no hay red
      }
    }

    fetchLatestRepo();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomedImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencioso si el navegador bloquea clipboard
    }
  };

  const formatDate = (isoDate: string) => {
    try {
      return new Intl.DateTimeFormat(lang === "es" ? "es-MX" : "en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(new Date(isoDate));
    } catch {
      return "";
    }
  };

  const renderInfraIcon = (type: InfraItem["icon"]) => {
    switch (type) {
      case "server":
        return <Server className="h-5 w-5 text-[#ff2a2a]" />;
      case "shield":
        return <ShieldCheck className="h-5 w-5 text-[#ff2a2a]" />;
      case "terminal":
        return <TerminalSquare className="h-5 w-5 text-[#ff2a2a]" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#07070a] text-white/90 flex flex-col selection:bg-[#ff2a2a] selection:text-white">
      {/* Resplandor ambiental sutil rojo neón */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[480px] bg-[radial-gradient(ellipse_60%_45%_at_50%_-10%,rgba(255,42,42,0.16),transparent)]"
      />

      {/* Header sin contenedores en los enlaces de navegación */}
      <header className="sticky top-0 z-40 w-full border-b border-white/[0.06] bg-[#07070a]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <a
            href="#"
            aria-label="Inicio"
            className="flex items-center p-1 transition-transform duration-200 hover:scale-105"
          >
            <img
              src="https://files.catbox.moe/ra8xqq.ico"
              alt="Inicio"
              className="h-7 w-7 rounded-lg object-contain"
            />
          </a>

          <nav className="flex items-center gap-5 sm:gap-7">
            <a
              href="#infrastructure"
              className="hidden items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/85 transition-colors hover:text-[#ff2a2a] sm:inline-flex"
            >
              <Server className="h-3.5 w-3.5 text-[#ff2a2a]" />
              {t.navInfra}
            </a>

            <a
              href="#web-projects"
              className="hidden items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/85 transition-colors hover:text-[#ff2a2a] sm:inline-flex"
            >
              <FolderGit2 className="h-3.5 w-3.5 text-[#ff2a2a]" />
              {t.navWeb}
            </a>

            <a
              href="#contact"
              className="hidden items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/85 transition-colors hover:text-[#ff2a2a] sm:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 text-[#ff2a2a]" />
              {t.navContact}
            </a>

            <div className="hidden h-4 w-px bg-white/10 sm:block" />

            <a
              href="https://github.com/WolfOfDoom"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-1 text-white/80 transition-colors hover:text-[#ff2a2a]"
            >
              <Github className="h-5 w-5" />
            </a>

            <Button
              size="sm"
              variant="outline"
              onPress={() => setLang((prev) => (prev === "es" ? "en" : "es"))}
              className="border-[#ff2a2a]/60 bg-[#111116] px-3 font-bold tracking-wider text-[#ff2a2a] hover:border-[#ff2a2a] hover:bg-[#ff2a2a] hover:text-white"
            >
              <Languages className="h-3.5 w-3.5" />
              {lang.toUpperCase()}
            </Button>
          </nav>
        </div>

        {/* Enlaces en móvil sin contenedor y en una sola línea */}
        <div className="flex items-center justify-between gap-2 border-t border-white/[0.05] px-4 py-2.5 sm:hidden">
          <a
            href="#infrastructure"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[10px] font-bold uppercase tracking-wide text-white/85 hover:text-[#ff2a2a]"
          >
            <Server className="h-3 w-3 shrink-0 text-[#ff2a2a]" />
            {t.navInfra}
          </a>
          <a
            href="#web-projects"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[10px] font-bold uppercase tracking-wide text-white/85 hover:text-[#ff2a2a]"
          >
            <FolderGit2 className="h-3 w-3 shrink-0 text-[#ff2a2a]" />
            {t.navWeb}
          </a>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[10px] font-bold uppercase tracking-wide text-white/85 hover:text-[#ff2a2a]"
          >
            <Mail className="h-3 w-3 shrink-0 text-[#ff2a2a]" />
            {t.navContact}
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-6">
        {/* Hero Section */}
        <section className="py-16 sm:py-24">
          <Reveal>
            <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-16">
              {/* Avatar del Zorrito sin zoom pero con aura roja en hover */}
              <div className="group relative flex shrink-0 items-center justify-center p-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 scale-75 rounded-full bg-[radial-gradient(circle,rgba(255,42,42,0.55)_0%,rgba(255,42,42,0.18)_45%,transparent_70%)] opacity-0 blur-2xl transition-all duration-300 ease-out group-hover:scale-110 group-hover:opacity-100"
                />

                <img
                  src="/zorrociegohd.png"
                  alt="Jahir Cruz"
                  className="h-[270px] w-auto object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.9)] transition-all duration-300 ease-out group-hover:-translate-y-2 group-hover:scale-105 group-hover:drop-shadow-[0_0_26px_rgba(255,42,42,0.65)] sm:h-[320px]"
                />
              </div>

              {/* Hero Info */}
              <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                <div className="mb-3 flex flex-wrap items-center justify-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-white/75 sm:text-sm lg:justify-start">
                  <span className="h-3.5 w-1 bg-[#ff2a2a]" />
                  <span>Web Dev &amp; Linux Infra</span>
                  <span className="text-[#ff2a2a]">/</span>
                  <span className="inline-flex items-center gap-1 text-white/55">
                    <MapPin className="h-3.5 w-3.5 text-[#ff2a2a]" />
                    MTY, MX
                  </span>
                </div>

                <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                  <DecodeText
                    text="Jahir Cruz"
                    className="drop-shadow-[0_0_24px_rgba(255,42,42,0.45)]"
                  />
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                  {t.bio}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                  <a
                    href="https://github.com/WolfOfDoom"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Button
                      size="lg"
                      className="bg-[#ff2a2a] font-semibold text-white shadow-[0_0_25px_rgba(255,42,42,0.35)] transition-all hover:bg-[#e02020] hover:shadow-[0_0_32px_rgba(255,42,42,0.55)]"
                    >
                      <Github className="h-4 w-4" />
                      {t.viewGithub}
                    </Button>
                  </a>

                  <a href="#infrastructure">
                    <Button
                      size="lg"
                      variant="secondary"
                      className="border border-white/10 bg-white/[0.04] font-semibold text-white hover:border-white/25 hover:bg-white/[0.08]"
                    >
                      <Server className="h-4 w-4 text-[#ff2a2a]" />
                      {t.exploreInfra}
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Proyecto Más Reciente */}
        <section className="border-t border-white/[0.06] py-12">
          <Reveal>
            <div className="mb-6">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#ff2a2a]">
                <GitBranch className="h-3.5 w-3.5" />
                <span>{t.latestKicker}</span>
              </div>
              <h2 className="mt-1 text-xl font-bold tracking-wide text-white sm:text-2xl">
                {t.latestHeading}
              </h2>
            </div>

            <Card className="group border border-white/[0.08] bg-[#0c0c12]/95 p-6 sm:p-7 transition-all duration-300 hover:border-[#ff2a2a]/60 hover:shadow-[0_12px_35px_rgba(255,42,42,0.12)]">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    <span className="font-mono text-lg font-extrabold text-white transition-colors group-hover:text-[#ff2a2a]">
                      {latestRepo.name}
                    </span>

                    {latestRepo.language && (
                      <span className="font-mono text-xs font-bold tracking-wider text-[#ff2a2a]">
                        // {latestRepo.language}
                      </span>
                    )}

                    {latestRepo.stargazers_count > 0 && (
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-white/55">
                        <Star className="h-3.5 w-3.5 text-[#ff2a2a]" />
                        {latestRepo.stargazers_count}
                      </span>
                    )}

                    {latestRepo.pushed_at && (
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-white/45">
                        <Clock className="h-3.5 w-3.5" />
                        {t.latestUpdated}: {formatDate(latestRepo.pushed_at)}
                      </span>
                    )}
                  </div>

                  <p className="max-w-2xl text-sm leading-relaxed text-white/65">
                    {latestRepo.description || t.latestNoDesc}
                  </p>

                  {latestRepo.topics && latestRepo.topics.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {latestRepo.topics.slice(0, 5).map((topic) => (
                        <Chip
                          key={topic}
                          size="sm"
                          variant="soft"
                          className="border border-white/[0.07] bg-white/[0.03] text-[11px] font-medium text-white/70"
                        >
                          {topic}
                        </Chip>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  <a
                    href={latestRepo.html_url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Button
                      size="sm"
                      className="bg-[#ff2a2a] px-4 font-semibold text-white shadow-[0_0_20px_rgba(255,42,42,0.25)] transition-all hover:bg-[#e02020] hover:shadow-[0_0_28px_rgba(255,42,42,0.45)]"
                    >
                      <Github className="h-4 w-4" />
                      {t.repoBtn}
                    </Button>
                  </a>

                  {latestRepo.homepage && (
                    <a
                      href={latestRepo.homepage}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Button
                        size="sm"
                        variant="secondary"
                        className="border border-white/10 bg-white/[0.04] font-semibold text-white hover:border-white/25 hover:bg-white/[0.08]"
                      >
                        <ExternalLink className="h-4 w-4" />
                        {t.demoBtn}
                      </Button>
                    </a>
                  )}
                </div>
              </div>
            </Card>
          </Reveal>
        </section>

        {/* Sección 1: Infraestructura & Homelab */}
        <section
          id="infrastructure"
          className="scroll-mt-24 border-t border-white/[0.06] py-16"
        >
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#ff2a2a]">
                  <Server className="h-4 w-4" />
                  <span>{t.infraKicker}</span>
                </div>
                <h2 className="mt-1 text-2xl font-bold tracking-wide text-white sm:text-3xl">
                  {t.infraHeading}
                </h2>
                <p className="mt-1.5 text-sm text-white/55">{t.infraSub}</p>
              </div>

              <div className="shrink-0">
                <MermaidDiagramModal
                  chart={HOMELAB_DIAGRAM[lang]}
                  buttonLabel={t.diagramBtn}
                  title={t.diagramTitle}
                />
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {INFRASTRUCTURE_PILLARS.map((pillar, index) => (
              <Reveal key={pillar.id} delay={index * 110} className="flex">
                <Card className="group flex w-full flex-col border border-white/[0.08] bg-[#0c0c12]/90 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#ff2a2a]/50 hover:shadow-[0_12px_35px_rgba(255,42,42,0.1)]">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#ff2a2a]/25 bg-[#ff2a2a]/10">
                    {renderInfraIcon(pillar.icon)}
                  </div>

                  <h3 className="text-lg font-bold leading-snug text-white transition-colors group-hover:text-[#ff2a2a]">
                    {pillar.title[lang]}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-white/65">
                    {pillar.description[lang]}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.05] pt-4">
                    {pillar.tags.map((tag) => (
                      <Chip
                        key={tag}
                        size="sm"
                        variant="soft"
                        className="border border-white/[0.07] bg-white/[0.03] text-[11px] font-medium text-white/70"
                      >
                        {tag}
                      </Chip>
                    ))}
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Sección 2: Desarrollo de Software (RusTTS + Sambara) */}
        <section
          id="rustts"
          className="scroll-mt-24 border-t border-white/[0.06] py-16"
        >
          <Reveal>
            <div className="mb-8">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#ff2a2a]">
                <Cpu className="h-4 w-4" />
                <span>{t.systemsKicker}</span>
              </div>
              <h2 className="mt-1 text-2xl font-bold tracking-wide text-white sm:text-3xl">
                {t.systemsHeading}
              </h2>
            </div>

            <div className="space-y-6">
              {/* RusTTS */}
              <Card className="group overflow-hidden border border-white/[0.08] bg-[#0c0c12]/95 transition-all duration-300 hover:border-[#ff2a2a]/60 hover:shadow-[0_14px_40px_rgba(255,42,42,0.12)]">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                    <div>
                      <h3 className="text-2xl font-extrabold text-white transition-colors group-hover:text-[#ff2a2a]">
                        {RUSTTS_PROJECT.title}
                      </h3>
                      {RUSTTS_PROJECT.subtitle && (
                        <p className="mt-1 text-sm font-semibold text-white/80">
                          {RUSTTS_PROJECT.subtitle[lang]}
                        </p>
                      )}

                      <p className="mt-4 text-sm leading-relaxed text-white/65">
                        {RUSTTS_PROJECT.description[lang]}
                      </p>
                    </div>

                    <div className="mt-6">
                      <div className="mb-5 flex flex-wrap gap-1.5">
                        {RUSTTS_PROJECT.tags.map((tag) => (
                          <Chip
                            key={tag}
                            size="sm"
                            variant="soft"
                            className="border border-white/[0.08] bg-white/[0.03] text-[11px] font-medium text-white/75"
                          >
                            {tag}
                          </Chip>
                        ))}
                      </div>

                      <a
                        href={RUSTTS_PROJECT.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block"
                      >
                        <Button
                          size="sm"
                          className="bg-[#ff2a2a] px-4 font-semibold text-white shadow-[0_0_20px_rgba(255,42,42,0.25)] transition-all hover:bg-[#e02020] hover:shadow-[0_0_28px_rgba(255,42,42,0.45)]"
                        >
                          <Github className="h-4 w-4" />
                          {t.repoBtn}
                        </Button>
                      </a>
                    </div>
                  </div>

                  {/* Captura real del servicio systemd */}
                  <div className="flex flex-col justify-center gap-3 border-t border-white/[0.06] bg-[#050507] p-5 sm:p-6 lg:col-span-7 lg:border-t-0 lg:border-l">
                    <div className="flex items-center justify-between font-mono text-xs text-white/60">
                      <span>saiko@WannaCry:~$ systemctl status rustts.service</span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        11.3M RAM
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setZoomedImage({
                          src: "/rustts-status.png",
                          title: "RusTTS — systemctl status rustts.service (WannaCry)",
                        })
                      }
                      className="group/img relative w-full cursor-zoom-in overflow-hidden rounded-xl border border-white/10 bg-black focus:outline-none"
                      aria-label={t.zoomHint}
                    >
                      <img
                        src="/rustts-status.png"
                        alt="systemctl status rustts.service mostrando 11.3M de RAM"
                        className="h-auto w-full object-contain transition-transform duration-300 group-hover/img:scale-[1.015]"
                      />
                      <div className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-black/85 px-2.5 py-1 text-xs font-medium text-white/90 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover/img:opacity-100">
                        <Maximize2 className="h-3.5 w-3.5 text-[#ff2a2a]" />
                        {t.zoomHint}
                      </div>
                    </button>
                  </div>
                </div>
              </Card>

              {/* Sambara (Android App) */}
              <Card className="group border border-white/[0.08] bg-[#0c0c12]/95 p-6 sm:p-8 transition-all duration-300 hover:border-[#ff2a2a]/60 hover:shadow-[0_14px_40px_rgba(255,42,42,0.12)]">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                  <div className="max-w-2xl">
                    <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#ff2a2a]">
                      <Smartphone className="h-4 w-4" />
                      <span>{t.mobileKicker}</span>
                    </div>

                    <h3 className="text-2xl font-extrabold text-white transition-colors group-hover:text-[#ff2a2a]">
                      {SAMBARA_PROJECT.title}
                    </h3>
                    {SAMBARA_PROJECT.subtitle && (
                      <p className="mt-1 text-sm font-semibold text-white/80">
                        {SAMBARA_PROJECT.subtitle[lang]}
                      </p>
                    )}

                    <p className="mt-3 text-sm leading-relaxed text-white/65">
                      {SAMBARA_PROJECT.description[lang]}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {SAMBARA_PROJECT.tags.map((tag) => (
                        <Chip
                          key={tag}
                          size="sm"
                          variant="soft"
                          className="border border-white/[0.08] bg-white/[0.03] text-[11px] font-medium text-white/75"
                        >
                          {tag}
                        </Chip>
                      ))}
                    </div>
                  </div>

                  <div className="shrink-0">
                    <a
                      href={SAMBARA_PROJECT.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Button
                        size="sm"
                        className="bg-[#ff2a2a] px-4 font-semibold text-white shadow-[0_0_20px_rgba(255,42,42,0.25)] transition-all hover:bg-[#e02020] hover:shadow-[0_0_28px_rgba(255,42,42,0.45)]"
                      >
                        <Github className="h-4 w-4" />
                        {t.repoBtn}
                      </Button>
                    </a>
                  </div>
                </div>
              </Card>
            </div>
          </Reveal>
        </section>

        {/* Sección 3: Proyectos Web */}
        <section
          id="web-projects"
          className="scroll-mt-24 border-t border-white/[0.06] py-16"
        >
          <Reveal>
            <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#ff2a2a]">
                  <FolderGit2 className="h-4 w-4" />
                  <span>{t.webKicker}</span>
                </div>
                <h2 className="mt-1 text-2xl font-bold tracking-wide text-white sm:text-3xl">
                  {t.webHeading}
                </h2>
              </div>
              <p className="text-sm text-white/55">{t.webSub}</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {WEB_PROJECTS.map((project, index) => (
              <Reveal key={project.id} delay={index * 110} className="flex">
                <Card className="group flex w-full flex-col overflow-hidden border border-white/[0.08] bg-[#0e0e14]/90 transition-all duration-300 hover:-translate-y-1 hover:border-[#ff2a2a]/60 hover:shadow-[0_12px_35px_rgba(255,42,42,0.12)]">
                  {project.image && (
                    <button
                      type="button"
                      onClick={() =>
                        setZoomedImage({ src: project.image!, title: project.title })
                      }
                      className="relative aspect-video w-full cursor-zoom-in overflow-hidden border-b border-white/[0.06] bg-black focus:outline-none"
                      aria-label={`${t.zoomHint}: ${project.title}`}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover grayscale-[40%] transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                      />
                      <div className="absolute right-2.5 top-2.5 rounded-lg bg-black/75 p-1.5 text-white/80 opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                        <Maximize2 className="h-3.5 w-3.5 text-[#ff2a2a]" />
                      </div>
                    </button>
                  )}

                  <Card.Header className="px-5 pt-5 pb-1">
                    <Card.Title className="text-xl font-bold text-white transition-colors group-hover:text-[#ff2a2a]">
                      {project.title}
                    </Card.Title>
                    <Card.Description className="mt-1.5 min-h-[42px] text-sm leading-relaxed text-white/65">
                      {project.description[lang]}
                    </Card.Description>
                  </Card.Header>

                  <Card.Content className="flex-1 px-5 py-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <Chip
                          key={tag}
                          size="sm"
                          variant="soft"
                          className="border border-white/[0.07] bg-white/[0.03] text-[11px] font-medium text-white/70"
                        >
                          {tag}
                        </Chip>
                      ))}
                    </div>
                  </Card.Content>

                  <Card.Footer className="flex items-center gap-2.5 border-t border-white/[0.05] px-5 py-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1"
                    >
                      <Button
                        size="sm"
                        variant="secondary"
                        className="w-full border border-white/10 bg-white/[0.04] text-xs font-semibold text-white hover:border-white/25 hover:bg-white/[0.09]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        {t.codeBtn}
                      </Button>
                    </a>

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1"
                      >
                        <Button
                          size="sm"
                          className="w-full bg-[#ff2a2a]/90 text-xs font-semibold text-white hover:bg-[#ff2a2a]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          {t.demoBtn}
                        </Button>
                      </a>
                    )}
                  </Card.Footer>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Sección 4: Contáctame */}
        <section
          id="contact"
          className="scroll-mt-24 border-t border-white/[0.06] py-16"
        >
          <Reveal>
            <Card className="group border border-white/[0.08] bg-[#0c0c12]/95 p-8 text-center transition-all duration-300 hover:border-[#ff2a2a]/60 hover:shadow-[0_14px_40px_rgba(255,42,42,0.12)] sm:p-10">
              <div className="mx-auto flex max-w-xl flex-col items-center">
                <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#ff2a2a]">
                  <Mail className="h-4 w-4" />
                  <span>{t.contactKicker}</span>
                </div>

                <h2 className="mt-2 text-2xl font-extrabold tracking-wide text-white sm:text-4xl">
                  {t.contactHeading}
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-white/65 sm:text-base">
                  {t.contactSub}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <a href={`mailto:${CONTACT_EMAIL}`}>
                    <Button
                      size="lg"
                      className="bg-[#ff2a2a] px-6 font-semibold text-white shadow-[0_0_25px_rgba(255,42,42,0.3)] transition-all hover:bg-[#e02020] hover:shadow-[0_0_32px_rgba(255,42,42,0.5)]"
                    >
                      <Mail className="h-4 w-4" />
                      {t.contactSendBtn}
                    </Button>
                  </a>

                  <Button
                    isIconOnly
                    size="lg"
                    variant="secondary"
                    onPress={handleCopyEmail}
                    aria-label={copied ? t.contactCopiedLabel : t.contactCopyLabel}
                    className="border border-white/10 bg-white/[0.04] text-white hover:border-white/25 hover:bg-white/[0.08]"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4 text-[#ff2a2a]" />
                    )}
                  </Button>
                </div>

                <span className="mt-5 font-mono text-xs text-white/40">
                  {CONTACT_EMAIL}
                </span>
              </div>
            </Card>
          </Reveal>
        </section>
      </main>

      {/* Footer minimalista */}
      <footer className="border-t border-white/[0.06] py-8">
        <div className="mx-auto flex max-w-5xl items-center justify-center px-6 text-center text-xs text-white/50">
          <span>{t.footerTagline}</span>
        </div>
      </footer>

      {/* Modal de Zoom para Imágenes (montado en document.body) */}
      {zoomedImage &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={zoomedImage.title}
            onClick={() => setZoomedImage(null)}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl border border-[#ff2a2a]/60 bg-[#0a0a0f] shadow-[0_0_50px_rgba(255,42,42,0.25)]"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <span className="text-sm font-bold tracking-wide text-white">
                  {zoomedImage.title}
                </span>
                <button
                  type="button"
                  onClick={() => setZoomedImage(null)}
                  className="rounded-lg p-1.5 text-white/70 transition-colors hover:bg-white/10 hover:text-[#ff2a2a]"
                  aria-label="Cerrar"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <img
                src={zoomedImage.src}
                alt={zoomedImage.title}
                className="max-h-[80vh] w-auto object-contain p-2"
              />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

export default App;