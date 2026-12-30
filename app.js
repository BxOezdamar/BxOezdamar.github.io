/* ==========================================================================
   Burak Özdamar – Portfolio Logik (v4, ohne externe Abhängigkeiten)
   - Seitenleisten-Navigation + URL-Hash-Routing
   - Interaktives Architektur-Diagramm & Code-Tabs
   - Profilfoto-Fallback auf BÖ-Monogramm
   - Lokales Mini-RAG über wissen.json + simulierte Denkpause (<= 1,35 s)
   ========================================================================== */

(function () {
  "use strict";

  // Dynamische Altersberechnung nach aktuellem Datum
  function calcAge(isoDate) {
    const today = new Date();
    const parts = isoDate.split("-").map(Number);
    const birthYear = parts[0], birthMonth = parts[1], birthDay = parts[2];
    let age = today.getFullYear() - birthYear;
    const beforeBirthday =
      today.getMonth() + 1 < birthMonth ||
      (today.getMonth() + 1 === birthMonth && today.getDate() < birthDay);
    if (beforeBirthday) age--;
    return age;
  }

  const PERSONAL_DATA = {
    name: "Burak Özdamar",
    street: "Vereinsstraße 5",
    city: "58256 Ennepetal",
    birthDate: "1993-06-25",
    maritalStatus: "verheiratet"
  };

  function getPersonalAge() {
    return calcAge(PERSONAL_DATA.birthDate);
  }

  function buildAgeAnswer() {
    return `Burak ist ${getPersonalAge()} Jahre alt.`;
  }


  const FALLBACK_KNOWLEDGE = {
  "meta": {
    "owner": "Burak Özdamar",
    "role": "Angehender Fachinformatiker für Anwendungsentwicklung",
    "internship_period": "05.05.2027 – 31.10.2027",
    "location": "Ennepetal / NRW",
    "email": "Burak-Oezdamar@hotmail.com",
    "github": "https://github.com/BxOezdamar",
    "note": "Statische, faktengeprüfte Wissensbasis ohne externe API-Aufrufe."
  },
  "entries": [
    {
      "id": "it_skills_overview",
      "title": "IT-Skills & Kompetenzen",
      "category": "Kompetenzen",
      "keywords": [
        "it-skills",
        "it skills",
        "it-kenntnisse",
        "it kenntnisse",
        "it-fähigkeiten",
        "it fähigkeiten",
        "it-wissen",
        "it",
        "skills",
        "skill",
        "fähigkeiten",
        "fähigkeit",
        "kompetenzen",
        "kompetenz",
        "fertigkeiten",
        "tech-stack",
        "tech stack",
        "stack",
        "technologien",
        "technologie",
        "programmiersprachen",
        "programmiersprache",
        "programmierkenntnisse",
        "coding",
        "tools",
        "werkzeuge",
        "qualifikationen",
        "qualifikation",
        "was kann",
        "was beherrscht",
        "was gelernt",
        "erlernt",
        "handwerkszeug",
        "alle skills",
        "skills überblick",
        "überblick skills",
        "kenntnisse"
      ],
      "answer": "Schwerpunkt meiner FIAE-Umschulung sind C# / .NET (OOP, Interfaces, EF Core, LINQ), SQL (Joins, Views, Stored Procedures) und Web-Grundlagen (HTML5, CSS3, JavaScript). Dazu kommen das Windows-Umfeld (Visual Studio, AD, GPO, Git/GitHub), kompakte Linux-/Docker-Grundlagen samt LPIC-1 (06/2026) sowie eigene RAG-Tests mit Ollama (bge-m3, phi4).",
      "previewType": "skill_pills",
      "pills": [
        "C# / .NET & EF Core",
        "SQL & Views",
        "HTML5 / CSS3 / JS",
        "Ollama (RAG)",
        "Windows / AD",
        "Git / GitHub",
        "LPIC-1 (06/2026)"
      ],
      "targetView": "kompetenzen",
      "targetFilter": "all",
      "actions": [
        {
          "label": "Kompetenzen öffnen",
          "view": "kompetenzen",
          "filter": "all"
        },
        {
          "label": "Architektur ansehen",
          "view": "architektur"
        }
      ]
    },
    {
      "id": "ollama_rag",
      "title": "Lokale KI & RAG (Ollama)",
      "category": "Lokale KI",
      "keywords": [
        "ki",
        "ai",
        "llm",
        "ollama",
        "rag",
        "sprachmodell",
        "chatbot",
        "lokal",
        "bge",
        "bge-m3",
        "phi",
        "phi4",
        "embedding",
        "embeddings",
        "vektor",
        "vektoren",
        "chunk",
        "chunking",
        "dokument",
        "dokumente",
        "datenschutz",
        "halluzination",
        "on-premise",
        "onpremise",
        "souverän",
        "prompt"
      ],
      "answer": "Ich teste lokal betriebene Sprachmodelle über Ollama (bge-m3 für Embeddings, phi4 für Antworten). Dokumente werden lokal in Chunks zerlegt und per Ähnlichkeitssuche durchsucht – ganz ohne Cloud-Abfluss. Strukturierte Tabellendaten bleiben bewusst über SQL getrennt.",
      "previewType": "rag_flow",
      "targetView": "architektur",
      "targetSubtab": "ollama",
      "targetNode": "ollama",
      "actions": [
        {
          "label": "Diagramm öffnen",
          "view": "architektur",
          "node": "ollama"
        },
        {
          "label": "RAG-Beispielcode",
          "view": "architektur",
          "subtab": "ollama"
        }
      ]
    },
    {
      "id": "sql_db",
      "title": "Relationale Datenbanken & SQL",
      "category": "Datenbanken",
      "keywords": [
        "sql",
        "datenbank",
        "datenbanken",
        "db",
        "relational",
        "tabelle",
        "tabellen",
        "join",
        "joins",
        "view",
        "views",
        "stored",
        "procedure",
        "procedures",
        "subselect",
        "abfrage",
        "abfragen",
        "datenmodell",
        "modellierung",
        "schema",
        "normalisierung",
        "read-only",
        "parameter",
        "sicherheit"
      ],
      "answer": "Mein SQL-Schwerpunkt umfasst Datenmodellierung, Joins, Subselects, Views und Stored Procedures. Im KI-Kontext gilt: Kein blinder Direktzugriff durch ein LLM – dazwischen liegt immer eine kontrollierte C#/.NET-Schicht mit Read-Only-Views und parametrisierten Abfragen.",
      "previewType": "sql_stats",
      "targetView": "architektur",
      "targetSubtab": "sql",
      "targetNode": "sql",
      "actions": [
        {
          "label": "SQL-Beispielcode",
          "view": "architektur",
          "subtab": "sql"
        },
        {
          "label": "Im Diagramm zeigen",
          "view": "architektur",
          "node": "sql"
        }
      ]
    },
    {
      "id": "csharp_dotnet",
      "title": "C#, .NET, OOP & EF Core",
      "category": "Backend & OOP",
      "keywords": [
        "c#",
        "csharp",
        "dotnet",
        ".net",
        "ef",
        "entity",
        "framework",
        "core",
        "oop",
        "objektorientiert",
        "backend",
        "schnittstelle",
        "schnittstellen",
        "api",
        "interface",
        "linq",
        "klassen",
        "software",
        "programmieren",
        "entwicklung",
        "anwendungsentwicklung",
        "visual studio"
      ],
      "answer": "Im Backend arbeite ich vor allem mit C#/.NET: saubere OOP-Strukturen, Interfaces, Entity Framework Core und LINQ. Im Praktikum möchte ich genau das bei echten APIs, Tests und Code-Reviews vertiefen.",
      "previewType": "skill_pills",
      "pills": [
        "C# / .NET",
        "OOP & Interfaces",
        "EF Core",
        "LINQ",
        "Visual Studio",
        "Git / GitHub"
      ],
      "targetView": "architektur",
      "targetSubtab": "csharp",
      "targetNode": "backend",
      "actions": [
        {
          "label": "C#-Beispielcode",
          "view": "architektur",
          "subtab": "csharp"
        },
        {
          "label": "Backend-Kompetenzen",
          "view": "kompetenzen",
          "filter": "backend"
        }
      ]
    },
    {
      "id": "frontend_web",
      "title": "Frontend & Web-Grundlagen",
      "category": "Frontend",
      "keywords": [
        "frontend",
        "html",
        "html5",
        "css",
        "css3",
        "js",
        "javascript",
        "java",
        "web",
        "webseite",
        "browser",
        "ui",
        "ux",
        "oberfläche",
        "responsive",
        "design",
        "github pages",
        "portfolio",
        "layout",
        "seitenleiste"
      ],
      "answer": "Für Oberflächen nutze ich HTML5, CSS3 und JavaScript (plus Java-Grundlagen). Diese Seite selbst zeigt saubere Trennung von Struktur, Design, Logik und JSON-Daten – ohne Framework-Ballast oder Tracker.",
      "previewType": "skill_pills",
      "pills": [
        "HTML5",
        "CSS3 / Responsive",
        "JavaScript (ES6+)",
        "JSON",
        "Java-Basics"
      ],
      "targetView": "architektur",
      "targetSubtab": "frontend",
      "targetNode": "frontend",
      "actions": [
        {
          "label": "JS-Adapter-Code",
          "view": "architektur",
          "subtab": "frontend"
        },
        {
          "label": "Seiten-Architektur",
          "view": "kontakt"
        }
      ]
    },
    {
      "id": "windows_environment",
      "title": "Windows-Umfeld & Tools",
      "category": "Systemumfeld",
      "keywords": [
        "windows",
        "ad",
        "active directory",
        "gpo",
        "gruppenrichtlinien",
        "firewall",
        "client",
        "arbeitsplatz",
        "office",
        "word",
        "excel",
        "powerpoint",
        "behörde",
        "unternehmen",
        "netzwerk",
        "system",
        "git",
        "github"
      ],
      "answer": "Ich arbeite im klassischen Windows-Unternehmensumfeld: Visual Studio, Active Directory, Gruppenrichtlinien (GPO), Firewall-Grundlagen, Git/GitHub und MS Office – praxisnah für reale Arbeitsplätze.",
      "previewType": "skill_pills",
      "pills": [
        "Windows Client/Server",
        "Active Directory",
        "GPO & Firewall",
        "Visual Studio",
        "Git / GitHub"
      ],
      "targetView": "kompetenzen",
      "targetFilter": "system",
      "actions": [
        {
          "label": "Systemumfeld öffnen",
          "view": "kompetenzen",
          "filter": "system"
        }
      ]
    },
    {
      "id": "linux_lpic",
      "title": "LPIC-1 Zertifikat & Betrieb",
      "category": "Systemumfeld",
      "keywords": [
        "linux",
        "lpi",
        "lpic",
        "lpic-1",
        "zertifikat",
        "zertifizierung",
        "debian",
        "bash",
        "docker",
        "container",
        "server",
        "betrieb",
        "shell"
      ],
      "answer": "Fokus bleibt Anwendungsentwicklung. Ergänzend habe ich im Juni 2026 den LPIC-1 (Linux Professional Institute) bestanden und bringe kompakte Bash-/Docker-Grundlagen für den Backend-Betrieb mit.",
      "previewType": "certificate",
      "targetView": "kompetenzen",
      "targetFilter": "system",
      "actions": [
        {
          "label": "Zertifikat ansehen",
          "view": "kompetenzen",
          "filter": "system"
        },
        {
          "label": "Zum Werdegang",
          "view": "werdegang"
        }
      ]
    },
    {
      "id": "career_compass",
      "title": "Karriere-Kompass",
      "category": "Karriere-Kompass",
      "keywords": [
        "ziel",
        "zukunft",
        "karriere",
        "plan",
        "masterplan",
        "kompass",
        "fahrplan",
        "roadmap",
        "entwicklung",
        "perspektive",
        "architekt",
        "architect",
        "data engineer",
        "devops",
        "cloud",
        "mlops",
        "python",
        "warum",
        "wohin",
        "langfristig"
      ],
      "answer": "Realistischer 5-Stufen-Plan: 1. Fundament (Umschulung, aktiv) → 2. Praktikum & Software Engineering → 3. DevOps & Cloud → 4. Data Engineering → 5. Langfristig AI & Data Architect für sichere, DSGVO-konforme Plattformen.",
      "previewType": "roadmap_mini",
      "targetView": "kompass",
      "actions": [
        {
          "label": "5-Stufen-Kompass öffnen",
          "view": "kompass"
        }
      ]
    },
    {
      "id": "work_experience",
      "title": "Industrie- & Praxiserfahrung",
      "category": "Werdegang",
      "keywords": [
        "beruf",
        "erfahrung",
        "berufserfahrung",
        "thyssen",
        "thyssenkrupp",
        "kuka",
        "roboter",
        "maschine",
        "anlage",
        "anlagenführer",
        "licatec",
        "vorher",
        "quereinstieg",
        "quereinsteiger",
        "störung",
        "wartung",
        "instandhaltung",
        "praxis"
      ],
      "answer": "Fast 9 Jahre bei Thyssenkrupp (07/2016–05/2025) als Maschinen- und Anlagenführer inkl. Störungsanalyse und Wartung von Kuka-Robotern, davor bei Licatec (2015–2016). Das prägt meine ruhige, systematische Fehlersuche.",
      "previewType": "experience_mini",
      "targetView": "werdegang",
      "actions": [
        {
          "label": "Werdegang öffnen",
          "view": "werdegang"
        }
      ]
    },
    {
      "id": "education",
      "title": "Umschulung & Schulbildung",
      "category": "Werdegang",
      "keywords": [
        "ausbildung",
        "umschulung",
        "heuer",
        "akademie",
        "schule",
        "abschluss",
        "fachhochschulreife",
        "fachabi",
        "kaufmannsschule",
        "hohenlimburg",
        "note",
        "vorkurs",
        "bildung",
        "studium",
        "kaufmannsschule hagen",
        "dr heuer bochum",
        "it akademie"
      ],
      "answer": "Seit 02/2026 in der verkürzten FIAE-Umschulung bei der IT Akademie Dr. Heuer (Bochum; Vorkurs 11/2025–02/2026). Fachhochschulreife (Höhere Handelsschule, BWL, Note 2,6) 2011 an der Kaufmannsschule II in Hagen.",
      "previewType": "experience_mini",
      "targetView": "werdegang",
      "actions": [
        {
          "label": "Stationen ansehen",
          "view": "werdegang"
        }
      ]
    },
    {
      "id": "languages",
      "title": "Sprachkenntnisse",
      "category": "Profil",
      "keywords": [
        "sprache",
        "sprachen",
        "deutsch",
        "englisch",
        "türkisch",
        "fremdsprache",
        "fremdsprachen",
        "sprachkenntnisse"
      ],
      "answer": "Ich spreche Deutsch, Türkisch und Englisch in Wort und Schrift.",
      "previewType": "skill_pills",
      "pills": [
        "Deutsch",
        "Türkisch",
        "Englisch"
      ],
      "targetView": "kompetenzen",
      "actions": [
        {
          "label": "Kompetenzen öffnen",
          "view": "kompetenzen"
        }
      ]
    },
    {
      "id": "internship_contact",
      "title": "Praktikumszeitraum & Kontakt",
      "category": "Kontakt",
      "keywords": [
        "praktikum",
        "zeitraum",
        "wann",
        "datum",
        "beginn",
        "ende",
        "dauer",
        "kontakt",
        "email",
        "e-mail",
        "mail",
        "erreichen",
        "telefon",
        "nummer",
        "adresse",
        "ort",
        "wohnort",
        "ennepetal",
        "nrw",
        "github",
        "bewerbung",
        "frei",
        "verfügbar"
      ],
      "answer": "Das 6-monatige Pflichtpraktikum läuft vom 05.05.2027 bis 31.10.2027. Kontakt per E-Mail (Burak-Oezdamar@hotmail.com) oder GitHub (github.com/BxOezdamar). Telefonnummer und Unterlagen sende ich direkt in der Bewerbung.",
      "previewType": "contact_card",
      "targetView": "kontakt",
      "actions": [
        {
          "label": "Kontakt öffnen",
          "view": "kontakt"
        }
      ]
    },
    {
      "id": "site_architecture",
      "title": "Sicherheit & Seiten-Architektur",
      "category": "Transparenz",
      "keywords": [
        "seite",
        "portfolio",
        "sicherheit",
        "api-key",
        "apikey",
        "key",
        "token",
        "tracker",
        "cookie",
        "cookies",
        "dsgvo",
        "github pages",
        "statisch",
        "architektur",
        "wie funktioniert",
        "echte ki",
        "echtes modell",
        "adapter",
        "proxy",
        "code"
      ],
      "answer": "Statisches Hosting auf GitHub Pages (HTTPS) – bewusst ohne API-Key im Browser, ohne Cookies und ohne Tracker. Der Assistent sucht lokal in wissen.json; über AssistantAdapter in app.js ließe sich später ein sicherer Server-Proxy ergänzen.",
      "previewType": "transparency",
      "targetView": "kontakt",
      "actions": [
        {
          "label": "Details ansehen",
          "view": "kontakt"
        },
        {
          "label": "JS-Adapter-Code",
          "view": "architektur",
          "subtab": "frontend"
        }
      ]
    },
    {
      "id": "strengths_profile",
      "title": "Kurzprofil & Arbeitsweise",
      "category": "Profil",
      "keywords": [
        "wer ist",
        "wer",
        "über dich",
        "über burak",
        "ueber dich",
        "ueber burak",
        "vorstellung",
        "zusammenfassung",
        "kurzprofil",
        "profil",
        "arbeitsweise",
        "softskills",
        "soft skills",
        "charakter",
        "team",
        "zuverlässig",
        "sorgfalt",
        "warum dich",
        "einstellen",
        "warum praktikum",
        "persönlichkeit",
        "stärken"
      ],
      "answer": "Burak Özdamar aus Ennepetal (NRW): Umschulung zum Fachinformatiker für Anwendungsentwicklung, Fokus auf C#/.NET, SQL, Web und Windows (plus LPIC-1), verbunden mit neun Jahren Industrie- und Störungsanalyse-Erfahrung.",
      "previewType": "skill_pills",
      "pills": [
        "Analytisch",
        "Zuverlässig",
        "Strukturiert",
        "Lernbereit",
        "Praxiserfahren"
      ],
      "targetView": "werdegang",
      "actions": [
        {
          "label": "Werdegang ansehen",
          "view": "werdegang"
        },
        {
          "label": "Karriere-Kompass",
          "view": "kompass"
        }
      ]
    },
    {
      "id": "personal_age",
      "title": "Alter",
      "category": "Profil",
      "keywords": [
        "wie alt",
        "alter",
        "alt",
        "wie alt ist burak",
        "geburtsdatum",
        "geburtstag",
        "geboren",
        "jahrgang"
      ],
      "answer": buildAgeAnswer(),
      "previewType": "skill_pills",
      "pills": [
        `${getPersonalAge()} Jahre`
      ],
      "targetView": "werdegang",
      "actions": [
        {
          "label": "Werdegang ansehen",
          "view": "werdegang"
        }
      ]
    },
    {
      "id": "personal_address",
      "title": "Wohnort & Anschrift",
      "category": "Kontakt",
      "keywords": [
        "wo wohnt",
        "wo wohnt burak",
        "wohnort",
        "adresse",
        "anschrift",
        "straße",
        "strasse",
        "vereinsstraße",
        "vereinsstrasse",
        "ennepetal",
        "ort"
      ],
      "answer": "Burak wohnt in der Vereinsstraße 5 in Ennepetal.",
      "previewType": "contact_card",
      "targetView": "kontakt",
      "actions": [
        {
          "label": "Kontakt öffnen",
          "view": "kontakt"
        }
      ]
    },
    {
      "id": "personal_family",
      "title": "Familienstand",
      "category": "Profil",
      "keywords": [
        "verheiratet",
        "ist burak verheiratet",
        "familienstand",
        "familie",
        "kinder",
        "kind",
        "hat er kinder",
        "hat burak kinder",
        "söhne",
        "sohn"
      ],
      "answer": "Burak ist verheiratet und hat 3 Kinder.",
      "previewType": "skill_pills",
      "pills": [
        "Verheiratet",
        "3 Kinder"
      ],
      "targetView": "werdegang",
      "actions": [
        {
          "label": "Werdegang ansehen",
          "view": "werdegang"
        }
      ]
    }
  ]
};

  const ARCH_NODES = {
    frontend: {
      title: "Schicht 1: Frontend / UI",
      desc: "Eingabe, übersichtliche Darstellung und dauerhafte Navigation – im Alltag meist im Browser oder auf Windows-Clients.",
      tech: "HTML5, CSS3, JavaScript (ES6+)",
      sec: "Keine API-Keys und keine direkte DB-Logik im Client."
    },
    backend: {
      title: "Schicht 2: C# / .NET Schicht",
      desc: "Verbindet UI, Datenbank und KI-Dienst über OOP-Interfaces, Validierung und EF Core.",
      tech: "C#, .NET, OOP, EF Core, LINQ",
      sec: "Zentraler Kontrollpunkt für Parameter, Rechte (RBAC), Timeouts und Logging."
    },
    sql: {
      title: "Pfad A: SQL-Datenbank (Fakten)",
      desc: "Exakte Daten wie Status, Fristen oder Zuständigkeiten über Joins und Read-Only-Views.",
      tech: "SQL, Joins, Read-Only-Views, Stored Procedures",
      sec: "Kein direkter blinder LLM-Zugriff; parametrisierte Abfragen."
    },
    ollama: {
      title: "Pfad B: Ollama RAG (Texte)",
      desc: "Lokales Chunking, bge-m3 Embeddings und kontextgebundene Antworten über phi4.",
      tech: "Ollama, bge-m3, phi4, Chunking",
      sec: "Verarbeitung bleibt lokal – kein Cloud-Abfluss."
    },
    output: {
      title: "Ausgabe: Geprüfte Antwort",
      desc: "Klare Antwort mit Quellenbezug und ehrlichem Fallback bei Lücken.",
      tech: "Quellen-Tags & Direktlinks",
      sec: "Lernbeispiele klar markiert; Mensch behält Kontrolle."
    }
  };

  const VALID_VIEWS = ["start", "architektur", "kompetenzen", "kompass", "werdegang", "kontakt"];
  const VIEW_LABELS = {
    start: "Start & Assistent",
    architektur: "Lokale KI & SQL",
    kompetenzen: "Kompetenzen",
    kompass: "Karriere-Kompass",
    werdegang: "Werdegang",
    kontakt: "Kontakt & Architektur"
  };

  let knowledgeBase = null;
  let thinkingTimer = null;
  let activeThinkingRow = null;
  let queryToken = 0;

  // ------------------------------------------------------------------------
  // 1. Profilfoto-Fallback (BÖ bei Offline- oder Ladefehler)
  // ------------------------------------------------------------------------
  function initAvatar() {
    const frame = document.getElementById("brandAvatar");
    const img = document.getElementById("brandPhoto");
    if (!frame || !img) return;

    img.addEventListener("error", () => {
      frame.classList.add("is-fallback");
    });
    if (img.complete && img.naturalWidth === 0) {
      frame.classList.add("is-fallback");
    }
  }

  // ------------------------------------------------------------------------
  // 2. Theme (Hell-Standard + Dark Mode)
  // ------------------------------------------------------------------------
  function applyTheme(theme) {
    const isDark = theme === "dark";
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    document.querySelectorAll("[data-theme-label]").forEach((el) => {
      el.textContent = isDark ? "Hell" : "Dunkel";
    });
    try {
      localStorage.setItem("bo_portfolio_theme", isDark ? "dark" : "light");
    } catch (_) {}
  }

  function initTheme() {
    let saved = "light";
    try {
      saved = localStorage.getItem("bo_portfolio_theme") || "light";
    } catch (_) {}
    applyTheme(saved);

    document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        applyTheme(current === "dark" ? "light" : "dark");
      });
    });
  }

  // ------------------------------------------------------------------------
  // 3. Navigation
  // ------------------------------------------------------------------------
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebarBackdrop");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");

  function closeMobileMenu() {
    sidebar.classList.remove("open");
    backdrop.classList.remove("open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  }

  function openMobileMenu() {
    sidebar.classList.add("open");
    backdrop.classList.add("open");
    mobileMenuBtn.setAttribute("aria-expanded", "true");
  }

  function pulseElement(el) {
    if (!el) return;
    el.classList.remove("highlight-pulse");
    void el.offsetWidth;
    el.classList.add("highlight-pulse");
  }

  function switchView(viewId, options) {
    const opts = options || {};
    const target = VALID_VIEWS.includes(viewId) ? viewId : "start";

    document.querySelectorAll(".view").forEach((section) => {
      section.classList.toggle("active", section.id === "view-" + target);
    });

    document.querySelectorAll(".nav-item").forEach((btn) => {
      const active = btn.dataset.view === target;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-current", active ? "page" : "false");
    });

    const mobileTitle = document.querySelector(".mobile-title");
    if (mobileTitle) {
      mobileTitle.textContent = "Burak Özdamar · " + VIEW_LABELS[target];
    }

    if (window.location.hash !== "#" + target) {
      try {
        history.replaceState(null, "", "#" + target);
      } catch (_) {
        window.location.hash = target;
      }
    }

    closeMobileMenu();

    if (target === "architektur" && opts.node) selectArchNode(opts.node);
    if (target === "architektur" && opts.subtab) {
      selectCodeTab(opts.subtab);
      const codeCard = document.getElementById("codeCard");
      if (codeCard) {
        setTimeout(() => {
          codeCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
          pulseElement(codeCard);
        }, 80);
        return;
      }
    }
    if (target === "kompetenzen" && opts.filter) applySkillFilter(opts.filter);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function initNavigation() {
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });
    document.querySelectorAll("[data-jump]").forEach((card) => {
      card.addEventListener("click", () => switchView(card.dataset.jump));
    });
    mobileMenuBtn.addEventListener("click", () => {
      if (sidebar.classList.contains("open")) closeMobileMenu();
      else openMobileMenu();
    });
    backdrop.addEventListener("click", closeMobileMenu);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMobileMenu();
    });

    const initialHash = window.location.hash.replace("#", "").toLowerCase();
    if (VALID_VIEWS.includes(initialHash)) switchView(initialHash);
  }

  // ------------------------------------------------------------------------
  // 4. Interaktives Architektur-Diagramm
  // ------------------------------------------------------------------------
  function selectArchNode(nodeId) {
    const data = ARCH_NODES[nodeId];
    if (!data) return;
    document.querySelectorAll(".arch-node").forEach((node) => {
      node.classList.toggle("selected", node.dataset.node === nodeId);
    });
    document.getElementById("inspectorTitle").textContent = data.title;
    document.getElementById("inspectorDesc").textContent = data.desc;
    document.getElementById("inspectorTech").textContent = data.tech;
    document.getElementById("inspectorSec").textContent = data.sec;
  }

  function initArchDiagram() {
    document.querySelectorAll(".arch-node").forEach((node) => {
      node.addEventListener("click", () => selectArchNode(node.dataset.node));
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectArchNode(node.dataset.node);
        }
      });
    });
  }

  // ------------------------------------------------------------------------
  // 5. Code-Tabs & Kopieren
  // ------------------------------------------------------------------------
  function selectCodeTab(tabId) {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const isActive = btn.dataset.subtab === tabId;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    document.querySelectorAll(".code-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === "panel-" + tabId);
    });
  }

  function initCodeTabsAndCopy() {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => selectCodeTab(btn.dataset.subtab));
    });
    document.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const target = document.getElementById(btn.dataset.copy);
        if (!target) return;
        const ok = await copyText(target.textContent);
        if (ok) {
          const prev = btn.textContent;
          btn.textContent = "Kopiert";
          setTimeout(() => { btn.textContent = prev; }, 1400);
        }
      });
    });
    const copyEmailBtn = document.getElementById("copyEmailBtn");
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener("click", async () => {
        const ok = await copyText("Burak-Oezdamar@hotmail.com");
        if (ok) {
          copyEmailBtn.textContent = "Kopiert";
          setTimeout(() => { copyEmailBtn.textContent = "E-Mail kopieren"; }, 1600);
        }
      });
    }
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    let success = false;
    try { success = document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    return success;
  }

  // ------------------------------------------------------------------------
  // 6. Kompetenz-Filter
  // ------------------------------------------------------------------------
  function applySkillFilter(filter) {
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === filter);
    });
    document.querySelectorAll(".skill-card").forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  }

  function initSkillFilter() {
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => applySkillFilter(btn.dataset.filter));
    });
  }

  // ------------------------------------------------------------------------
  // 7. Lokales Mini-RAG + Denkpause (maximal ~1,35 s)
  // ------------------------------------------------------------------------
  const STOPWORDS = new Set([
    "und", "oder", "aber", "der", "die", "das", "ein", "eine", "einen", "einem", "einer",
    "ist", "sind", "war", "wie", "was", "wo", "wann", "mit", "bei", "von", "vom",
    "fuer", "ich", "mir", "mich", "sich", "auf", "dem", "den", "des", "als", "hat",
    "haben", "kann", "gibt", "er", "sie", "es", "du", "im", "in", "zu", "zum", "zur",
    "bezogen", "welche", "welcher", "welches", "alle", "noch", "auch", "schon", "so",
    "seine", "seinen", "seiner", "burak", "buraks", "oezdamar"
  ]);

  const GENERIC_KEYWORDS = new Set([
    "kenntnisse", "it", "profil", "system", "code", "sprachen", "wissen", "tools"
  ]);

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/ä/g, "ae")
      .replace(/ö/g, "oe")
      .replace(/ü/g, "ue")
      .replace(/ß/g, "ss")
      .replace(/[^a-z0-9#+.\s-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function tokenize(str) {
    return normalizeText(str)
      .replace(/-/g, " ")
      .split(" ")
      .filter((w) => w.length >= 2 && !STOPWORDS.has(w));
  }

  function localRetrieve(userQuery, kb) {
    const normQuery = normalizeText(userQuery).replace(/-/g, " ");
    const paddedQuery = " " + normQuery + " ";
    const tokens = tokenize(userQuery);

    if (!normQuery || !kb || !Array.isArray(kb.entries)) return null;

    if (tokens.length === 0 && (paddedQuery.includes(" burak ") || paddedQuery.includes(" oezdamar "))) {
      const profile = kb.entries.find((e) => e.id === "strengths_profile");
      if (profile) return { matched: true, score: 5, ...profile };
    }

    const scored = kb.entries.map((entry) => {
      let score = 0;
      const normTitle = normalizeText(entry.title).replace(/-/g, " ");
      const normAnswer = normalizeText(entry.answer).replace(/-/g, " ");

      (entry.keywords || []).forEach((kw) => {
        const normKw = normalizeText(kw).replace(/-/g, " ");
        if (!normKw) return;
        const isGeneric = GENERIC_KEYWORDS.has(normKw);

        if (normQuery === normKw) {
          score += 14;
        } else if (paddedQuery.includes(" " + normKw + " ")) {
          if (normKw.includes(" ")) score += 9.5;
          else if (isGeneric) score += 3.0;
          else if (normKw.length >= 4) score += 7.5;
          else score += 5.5;
        } else {
          tokens.forEach((tok) => {
            if (tok === normKw) {
              score += isGeneric ? 3.0 : 6.0;
            } else if (
              !isGeneric &&
              !normKw.includes(" ") &&
              tok.length >= 5 &&
              normKw.length >= 5 &&
              (normKw.includes(tok) || tok.includes(normKw))
            ) {
              score += 3.2;
            }
          });
        }
      });

      tokens.forEach((tok) => {
        if (tok.length >= 3 && (" " + normTitle + " ").includes(" " + tok + " ")) score += 2.2;
        else if (tok.length >= 5 && normTitle.includes(tok)) score += 1.5;
        if (tok.length >= 4 && (" " + normAnswer + " ").includes(" " + tok + " ")) score += 0.9;
      });

      return { entry, score };
    }).sort((a, b) => b.score - a.score);

    const best = scored[0];
    if (!best || best.score < 2.5) {
      return {
        matched: false,
        title: "Kein direkter Treffer",
        category: "Hinweis",
        answer: "Dazu habe ich keinen passenden Eintrag in wissen.json. Wähle gern eines der Themen unten oder navigiere links direkt.",
        actions: [
          { label: "Architektur", view: "architektur" },
          { label: "Kompetenzen", view: "kompetenzen" },
          { label: "Kontakt", view: "kontakt" }
        ]
      };
    }

    return { matched: true, score: best.score, ...best.entry };
  }

  const AssistantAdapter = {
    async query(userText, kb) {
      return localRetrieve(userText, kb);
    }
  };

  async function loadKnowledge() {
    const noteEl = document.getElementById("dataSourceNote");
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      try {
        const response = await fetch("./wissen.json", { cache: "no-store" });
        if (!response.ok) throw new Error("HTTP " + response.status);
        knowledgeBase = await response.json();

        // Dynamisches Alter sowie getrennte Einträge (Alter, Anschrift, Familienstand) immer aktuell einbinden
        const dynamicIds = ["personal_age", "personal_address", "personal_family"];
        if (Array.isArray(knowledgeBase.entries)) {
          knowledgeBase.entries = knowledgeBase.entries.filter(
            (e) => !dynamicIds.includes(e.id) && e.id !== "personal_data" && e.id !== "age_personal"
          );
          dynamicIds.forEach((id) => {
            const found = FALLBACK_KNOWLEDGE.entries.find((e) => e.id === id);
            if (found) knowledgeBase.entries.push(found);
          });
        }

        if (noteEl) {
          noteEl.querySelector("span").textContent = "Quelle: wissen.json (live geladen) · keine API-Keys, keine Cookies, keine Tracker";
        }
        return;
      } catch (_) {}
    }
    knowledgeBase = FALLBACK_KNOWLEDGE;
    if (noteEl) {
      noteEl.querySelector("span").textContent = "Offline-Vorschau · auf GitHub Pages wird wissen.json live geladen";
    }
  }

  function scrollFeedToBottom() {
    const feed = document.getElementById("chatFeed");
    feed.scrollTo({ top: feed.scrollHeight, behavior: "smooth" });
  }

  function appendUserMessage(text) {
    const feed = document.getElementById("chatFeed");
    const row = document.createElement("div");
    row.className = "chat-msg user";
    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";
    bubble.textContent = text;
    row.appendChild(bubble);
    feed.appendChild(row);
    scrollFeedToBottom();
  }

  function appendThinkingBubble() {
    removeThinkingBubble();
    const feed = document.getElementById("chatFeed");
    const row = document.createElement("div");
    row.className = "chat-msg bot";
    row.setAttribute("aria-label", "Assistent denkt nach");

    const avatar = document.createElement("div");
    avatar.className = "chat-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = "KI";

    const bubble = document.createElement("div");
    bubble.className = "chat-bubble thinking-bubble";

    const label = document.createElement("span");
    label.textContent = "Sucht in wissen.json";

    const dots = document.createElement("span");
    dots.className = "typing-dots";
    dots.innerHTML = "<span></span><span></span><span></span>";

    bubble.appendChild(label);
    bubble.appendChild(dots);
    row.appendChild(avatar);
    row.appendChild(bubble);
    feed.appendChild(row);
    activeThinkingRow = row;
    scrollFeedToBottom();
  }

  function removeThinkingBubble() {
    if (activeThinkingRow && activeThinkingRow.parentNode) {
      activeThinkingRow.parentNode.removeChild(activeThinkingRow);
    }
    activeThinkingRow = null;
  }

  function appendBotMessage(result) {
    const feed = document.getElementById("chatFeed");
    const row = document.createElement("div");
    row.className = "chat-msg bot";

    const avatar = document.createElement("div");
    avatar.className = "chat-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = "KI";

    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";

    const meta = document.createElement("div");
    meta.className = "msg-meta reveal-item";
    const sourceTag = document.createElement("span");
    sourceTag.className = "msg-source-tag";
    sourceTag.textContent = result.matched ? "wissen.json" : "Fallback";
    const titleSpan = document.createElement("span");
    titleSpan.textContent = result.title || "";
    meta.appendChild(sourceTag);
    meta.appendChild(titleSpan);
    bubble.appendChild(meta);

    const answerP = document.createElement("div");
    answerP.className = "reveal-item reveal-delay-1";
    answerP.textContent = result.answer;
    bubble.appendChild(answerP);

    row.appendChild(avatar);
    row.appendChild(bubble);
    feed.appendChild(row);
    scrollFeedToBottom();
  }

  function initAssistant() {
    const form = document.getElementById("chatForm");
    const input = document.getElementById("chatInput");
    const sendBtn = document.getElementById("sendBtn");
    const resetBtn = document.getElementById("resetChatBtn");
    const feed = document.getElementById("chatFeed");
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    async function handlePrompt(text, isChip) {
      const cleaned = String(text || "").trim();
      if (!cleaned) return;
      if (!knowledgeBase) await loadKnowledge();

      // Vorherige laufende Denkpause sauber abbrechen, falls schnell erneut geklickt wird
      if (thinkingTimer) {
        clearTimeout(thinkingTimer);
        thinkingTimer = null;
      }
      removeThinkingBubble();

      const myToken = ++queryToken;
      appendUserMessage(cleaned);
      resetBtn.hidden = false;

      const result = await AssistantAdapter.query(cleaned, knowledgeBase);
      if (!result || myToken !== queryToken) return;

      // Dezente simulierte Denkpause: Chips ~950 ms, freie Fragen ~1250 ms (immer < 2 s)
      const pauseMs = prefersReduced ? 0 : (isChip ? 950 : 1250);
      if (pauseMs === 0) {
        appendBotMessage(result);
        return;
      }

      sendBtn.disabled = true;
      appendThinkingBubble();
      thinkingTimer = setTimeout(() => {
        if (myToken !== queryToken) return;
        thinkingTimer = null;
        removeThinkingBubble();
        appendBotMessage(result);
        sendBtn.disabled = false;
      }, pauseMs);
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const val = input.value;
      input.value = "";
      await handlePrompt(val, false);
    });

    document.querySelectorAll(".chip[data-prompt]").forEach((chip) => {
      chip.addEventListener("click", () => handlePrompt(chip.dataset.prompt, true));
    });

    resetBtn.addEventListener("click", () => {
      queryToken++;
      if (thinkingTimer) {
        clearTimeout(thinkingTimer);
        thinkingTimer = null;
      }
      removeThinkingBubble();
      sendBtn.disabled = false;
      feed.innerHTML = "";
      resetBtn.hidden = true;
      input.focus();
    });
  }

  // ------------------------------------------------------------------------
  // Bootstrap
  // ------------------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", async () => {
    initAvatar();
    initTheme();
    initNavigation();
    initArchDiagram();
    initCodeTabsAndCopy();
    initSkillFilter();
    initAssistant();
    await loadKnowledge();
  });
})();
