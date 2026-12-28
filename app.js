/* ==========================================================================
   Burak Özdamar – Portfolio Logik (ohne externe Abhängigkeiten)
   - Seitenleisten-Navigation + URL-Hash-Routing
   - Interaktives Architektur-Diagramm (SVG-Schichten)
   - Code-Tabs + Zwischenablage-Kopie
   - Kompetenz-Filter & Theme-Toggle
   - Lokales Mini-RAG über wissen.json via austauschbarem AssistantAdapter
   ========================================================================== */

(function () {
  "use strict";

  // Fallback-Daten ausschließlich für lokale file://-Vorschau ohne Webserver.
  // Auf GitHub Pages (http/https) wird live ./wissen.json geladen.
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
      "title": "IT-Skills & Kompetenz-Überblick",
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
      "answer": "Mein Schwerpunkt in der Umschulung zum Fachinformatiker für Anwendungsentwicklung liegt auf C# / .NET (OOP, Interfaces, Entity Framework Core, LINQ), relationalen Datenbanken und SQL (Joins, Subselects, Views, Stored Procedures) sowie Web-Grundlagen (HTML5, CSS3, JavaScript). Ergänzend arbeite ich im Windows-Umfeld (Visual Studio, Active Directory, GPO, Firewall-Basics, Git/GitHub), bringe die Zertifizierung LPIC-1 (06/2026) mit kompakten Linux-/Docker-Grundlagen mit und sammle Praxis in eigenen lokalen KI-/RAG-Projekten mit Ollama (bge-m3, phi4).",
      "previewType": "skill_pills",
      "pills": [
        "C# / .NET & EF Core",
        "SQL (Views, Joins)",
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
          "label": "Alle Kompetenzen öffnen",
          "view": "kompetenzen",
          "filter": "all"
        },
        {
          "label": "Lokale KI & SQL Architektur",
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
      "answer": "In eigenen Lernprojekten beschäftige ich mich mit lokal betriebenen Sprachmodellen über Ollama (u. a. bge-m3 für Embeddings und phi4 als Sprachmodell). Der Fokus liegt auf sauberem Dokumenten-Chunking, Ähnlichkeitssuche und datensouveränen RAG-Abläufen, bei denen Dokumente lokal verarbeitet werden. Dabei trenne ich unstrukturierte Texte (RAG) bewusst von strukturierten SQL-Tabellendaten.",
      "previewType": "rag_flow",
      "targetView": "architektur",
      "targetSubtab": "ollama",
      "targetNode": "ollama",
      "actions": [
        {
          "label": "Architektur & Diagramm öffnen",
          "view": "architektur",
          "node": "ollama"
        },
        {
          "label": "RAG-Beispielcode ansehen",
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
      "answer": "SQL gehört zu den Schwerpunkten meiner Umschulung: relationale Datenmodellierung, komplexe Abfragen, Joins, Subselects, Views und Stored Procedures. Im Zusammenspiel mit KI gilt für mich ein klares Prinzip: Ein Sprachmodell greift niemals blind direkt auf produktive Tabellen zu. Dazwischen liegt immer eine kontrollierte C#/.NET-Schicht mit Read-Only-Views, parametrisierten Abfragen und klarer Berechtigungsprüfung.",
      "previewType": "sql_stats",
      "targetView": "architektur",
      "targetSubtab": "sql",
      "targetNode": "sql",
      "actions": [
        {
          "label": "SQL-Beispielcode öffnen",
          "view": "architektur",
          "subtab": "sql"
        },
        {
          "label": "Datenfluss im Diagramm",
          "view": "architektur",
          "node": "sql"
        }
      ]
    },
    {
      "id": "csharp_dotnet",
      "title": "C#, .NET, OOP & Entity Framework Core",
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
      "answer": "Mein Schwerpunkt in der Backend-Entwicklung liegt auf C# mit .NET: objektorientierte Programmierung (Klassen, Interfaces, klare Zuständigkeiten), Datenanbindung mit Entity Framework Core und LINQ sowie strukturierte Fehlerbehandlung. Im Praktikum möchte ich diese Grundlagen bei realen Fachanwendungen, APIs, Tests und Code-Reviews vertiefen.",
      "previewType": "skill_pills",
      "pills": [
        "C# / .NET",
        "OOP & Interfaces",
        "Entity Framework Core",
        "LINQ",
        "Visual Studio",
        "Git / GitHub"
      ],
      "targetView": "architektur",
      "targetSubtab": "csharp",
      "targetNode": "backend",
      "actions": [
        {
          "label": "C# / EF Core Beispiel ansehen",
          "view": "architektur",
          "subtab": "csharp"
        },
        {
          "label": "Alle Kompetenzen öffnen",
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
      "answer": "Auch das Frontend decke ich mit HTML5, CSS3 und JavaScript (sowie Grundlagen in Java) ab. Diese Portfolio-Seite selbst zeigt bewusst, wie eine ruhige, responsive Weboberfläche ohne schwere Frameworks, Cookies oder externe CDNs funktioniert – inklusive sauberer Trennung von Struktur (HTML), Darstellung (CSS), Logik (JS) und Daten (JSON).",
      "previewType": "skill_pills",
      "pills": [
        "HTML5 (semantisch)",
        "CSS3 / Responsive",
        "JavaScript (ES6+)",
        "JSON-Datenmodell",
        "Java-Grundlagen"
      ],
      "targetView": "architektur",
      "targetSubtab": "frontend",
      "targetNode": "frontend",
      "actions": [
        {
          "label": "JS-Adapter-Snippet ansehen",
          "view": "architektur",
          "subtab": "frontend"
        },
        {
          "label": "Seiten-Architektur erklären",
          "view": "kontakt"
        }
      ]
    },
    {
      "id": "windows_environment",
      "title": "Windows-Umfeld & IT-Grundlagen",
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
      "answer": "Für Unternehmens- und Behördenarbeitsplätze arbeite ich vertraut im Windows-Umfeld: Visual Studio, Active Directory (AD), Gruppenrichtlinien (GPO), Firewall-Grundlagen, Git/GitHub sowie MS Office. Da die meisten Fachanwender an Windows-Arbeitsplätzen sitzen, achte ich bei Software auf klare Abläufe und einfache Bedienbarkeit.",
      "previewType": "skill_pills",
      "pills": [
        "Windows Client & Server",
        "Active Directory",
        "GPO & Firewall-Basics",
        "Visual Studio",
        "Git / GitHub"
      ],
      "targetView": "kompetenzen",
      "targetFilter": "system",
      "actions": [
        {
          "label": "Systemumfeld in Kompetenzen",
          "view": "kompetenzen",
          "filter": "system"
        }
      ]
    },
    {
      "id": "linux_lpic",
      "title": "LPIC-1 Zertifikat & Backend-Betrieb",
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
      "answer": "Mein Fokus liegt klar auf der Anwendungsentwicklung (nicht auf reiner Systemadministration). Ergänzend habe ich im Juni 2026 die Zertifizierung LPIC-1 (Linux Professional Institute) bestanden und bringe Grundlagen in Linux/Bash und Docker mit – hilfreich, um zu verstehen, wie Backend-Dienste, Datenbanken und Container im Betrieb stabil laufen.",
      "previewType": "certificate",
      "targetView": "kompetenzen",
      "targetFilter": "system",
      "actions": [
        {
          "label": "Zertifikat & Umfeld ansehen",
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
      "title": "Karriere-Kompass: Weg zum AI & Data Architect",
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
      "answer": "Ich denke langfristig, bleibe aber realistisch beim aktuellen Stand. Mein 5-Stufen-Fahrplan startet jetzt beim Fundament (FIAE-Umschulung: C#/.NET, SQL, Web, Windows/AD, LPIC-1), geht über das Praktikum und Software Engineering (Clean Code, APIs, Tests, Python) weiter zu DevOps/Cloud (Docker, CI/CD) und Data Engineering (ETL/ELT, Datenqualität, Governance). Das langfristige Ziel ist AI & Data Architect für sichere, datenschutzkonforme Daten- und KI-Plattformen.",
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
      "title": "Berufserfahrung vor der IT (Thyssenkrupp & Licatec)",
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
        "praxis",
        "stärke",
        "stärken"
      ],
      "answer": "Vor meiner Umschulung habe ich fast neun Jahre bei Thyssenkrupp Federn und Stabilisatoren GmbH (07/2016 – 05/2025) gearbeitet – unter anderem als Maschinen- und Anlagenführer mit Verantwortung für Störungsanalysen sowie Bedienung und Wartung von Kuka-Robotern. Davor war ich Produktionsmitarbeiter bei Licatec (04/2015 – 07/2016). Daraus bringe ich ruhige, systematische Fehlersuche, Zuverlässigkeit und Denken in stabilen Prozessen mit in die IT.",
      "previewType": "experience_mini",
      "targetView": "werdegang",
      "actions": [
        {
          "label": "Vollständigen Werdegang ansehen",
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
      "answer": "Seit Februar 2026 absolviere ich die verkürzte Umschulung zum Fachinformatiker für Anwendungsentwicklung bei der IT Akademie Dr. Heuer in Bochum (vorab Vorkurs von November 2025 bis Februar 2026). Meinen schulischen Abschluss – die Fachhochschulreife (Höhere Handelsschule, Schwerpunkt Betriebswirtschaft, Note 2,6) – habe ich 2011 an der Kaufmannsschule II in Hagen-Hohenlimburg erworben.",
      "previewType": "experience_mini",
      "targetView": "werdegang",
      "actions": [
        {
          "label": "Werdegang & Stationen öffnen",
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
        "spanisch",
        "türkisch",
        "fremdsprache",
        "fremdsprachen",
        "sprachkenntnisse"
      ],
      "answer": "Ich spreche Deutsch, Türkisch, Spanisch und Englisch in Wort und Schrift (im Abschlusszeugnis der Höheren Handelsschule z. B. Spanisch „sehr gut“).",
      "previewType": "skill_pills",
      "pills": [
        "Deutsch",
        "Türkisch",
        "Spanisch",
        "Englisch"
      ],
      "targetView": "kompetenzen",
      "actions": [
        {
          "label": "Zu den Kompetenzen",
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
      "answer": "Mein 6-monatiges betriebliches Pflichtpraktikum findet vom 05.05.2027 bis zum 31.10.2027 statt. Du erreichst mich per E-Mail unter Burak-Oezdamar@hotmail.com oder über GitHub (github.com/BxOezdamar). Aus Datenschutzgründen stehen Telefonnummer, Wohnanschrift und Zeugnisse nicht öffentlich hier, sondern direkt in den Bewerbungsunterlagen.",
      "previewType": "contact_card",
      "targetView": "kontakt",
      "actions": [
        {
          "label": "Kontaktbereich öffnen",
          "view": "kontakt"
        }
      ]
    },
    {
      "id": "site_architecture",
      "title": "Warum kein externes LLM im Browser?",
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
      "answer": "Diese Seite läuft bewusst als reines statisches Projekt auf GitHub Pages (HTTPS). Ein API-Key im Browser-JavaScript wäre in Sekunden auslesbar und ein echtes Sicherheitsrisiko. Deshalb sucht dieser Assistent lokal in einer geprüften wissen.json – schnell, datenschutzfreundlich, ohne Cookies/Tracker und ohne Halluzinationsrisiko. Über das gekapselte Adapter-Interface in app.js ließe sich später sauber ein serverseitiger LLM-Proxy ergänzen.",
      "previewType": "transparency",
      "targetView": "kontakt",
      "actions": [
        {
          "label": "Architekturentscheidung lesen",
          "view": "kontakt"
        },
        {
          "label": "JS-Adapter-Code ansehen",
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
      "answer": "Ich bin Burak Özdamar aus Ennepetal (NRW), aktuell in der verkürzten Umschulung zum Fachinformatiker für Anwendungsentwicklung. Ich kombiniere solide Grundlagen in C#/.NET, SQL, Web und Windows-Umfeld (plus LPIC-1) mit neun Jahren Industrie- und Störungsanalyse-Erfahrung. Mein Anspruch: zuerst die Mechanismen sauber verstehen, dann pragmatisch und zuverlässig umsetzen.",
      "previewType": "skill_pills",
      "pills": [
        "Analytische Fehlersuche",
        "Zuverlässig & ruhig",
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
          "label": "Karriere-Kompass öffnen",
          "view": "kompass"
        }
      ]
    }
  ]
};

  // Architektur-Details pro Diagramm-Knoten
  const ARCH_NODES = {
    frontend: {
      title: "Schicht 1: Frontend / Benutzeroberfläche",
      desc: "Nimmt die Nutzerfrage entgegen, zeigt Ergebnisse klar gegliedert an und hält manuelle Navigation immer sichtbar. Im Unternehmens- und Behördenalltag läuft das meist im Browser oder auf Windows-Arbeitsplätzen.",
      tech: "HTML5, CSS3, JavaScript (ES6+), barrierearme Navigation",
      sec: "Keine API-Keys und keine direkte Datenbanklogik im Client; alle Nutzereingaben werden sicher als Text gerendert."
    },
    backend: {
      title: "Schicht 2: Kontrollierte C# / .NET Schicht",
      desc: "Verbindet Benutzeroberfläche, Datenbank und KI-Dienst. Hier liegen Geschäftslogik, OOP-Strukturen, Interfaces, Eingabeprüfung und die Entscheidung, ob strukturierte SQL-Daten, RAG-Texte oder beides benötigt werden.",
      tech: "C#, .NET, OOP, Interfaces, Entity Framework Core, LINQ",
      sec: "Zentraler Kontrollpunkt für Parametrisierung, Berechtigungsprüfung (RBAC), Timeouts und Logging."
    },
    sql: {
      title: "Pfad A: Relationale SQL-Datenbank (strukturierte Fakten)",
      desc: "Liefert exakte, verlässliche Daten wie Statuswerte, Zuständigkeiten, Fristen oder Dokument-Metadaten über Joins und definierte Views. Das Sprachmodell erhält nur den freigegebenen DTO-Auszug.",
      tech: "SQL, relationale Schemata, Joins, Read-Only-Views, Stored Procedures",
      sec: "Kein direkter blinder LLM-Schreib- oder Vollzugriff; parametrisierte Abfragen gegen SQL-Injection."
    },
    ollama: {
      title: "Pfad B: Lokales Sprachmodell über Ollama (RAG)",
      desc: "Unstrukturierte Dokumente werden in Chunks zerlegt, lokal über bge-m3 in Vektoren umgewandelt und per Ähnlichkeitssuche abgefragt. Das lokale Modell phi4 formuliert die Antwort strikt auf Basis der gefundenen Textstellen.",
      tech: "Ollama, bge-m3 (Embeddings), phi4 (lokales Modell), Chunking",
      sec: "Daten bleiben lokal im Haus (kein Cloud-Abfluss); Prompt-Bindung an Kontext reduziert Halluzinationen."
    },
    output: {
      title: "Ausgabe: Geprüfte Antwort mit Quellenbezug",
      desc: "Stellt Fakten verständlich dar, verweist transparent auf die Datenquelle bzw. den Bereich und meldet ehrlich, wenn keine passende Information vorliegt – statt Antworten zu erfinden.",
      tech: "Strukturierte Anzeige, Quellen-Badges, gezielte Navigationslinks",
      sec: "Klare Kennzeichnung von Beispiel-/Lerninhalten; Mensch bleibt Kontrollinstanz bei kritischen Entscheidungen."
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
  let knowledgeMode = "loading";

  // ------------------------------------------------------------------------
  // 1. Theme (Hell-Standard + optionaler Dark Mode)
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
    } catch (_) { /* ignore storage errors */ }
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
  // 2. Navigation (Seitenleiste, Hash-Routing, Mobile Drawer)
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

    // Optionale Ziel-Untersteuerung aus dem Assistenten heraus
    if (target === "architektur" && opts.node) {
      selectArchNode(opts.node);
    }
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
    if (target === "kompetenzen" && opts.filter) {
      applySkillFilter(opts.filter);
    }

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
    if (VALID_VIEWS.includes(initialHash)) {
      switchView(initialHash);
    }
  }

  // ------------------------------------------------------------------------
  // 3. Interaktives Architektur-Diagramm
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
  // 4. Code-Tabs & Kopier-Funktion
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
          copyEmailBtn.textContent = "E-Mail kopiert";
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
    } catch (_) { /* fallback below */ }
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
  // 5. Kompetenz-Filter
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
  // 6. Lokales Mini-RAG (wissen.json) + AssistantAdapter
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

    if (!normQuery || !kb || !Array.isArray(kb.entries)) {
      return null;
    }

    // Reine Namenssuche ("Burak" / "Burak Özdamar") -> Kurzprofil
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
          // Ganze Wort-/Phrasengrenze verhindert z. B. "ki" in "skills"
          if (normKw.includes(" ")) {
            score += 9.5;
          } else if (isGeneric) {
            score += 3.0;
          } else if (normKw.length >= 4) {
            score += 7.5;
          } else {
            score += 5.5;
          }
        } else {
          // Teilwort-Treffer nur für längere deutsche Komposita (>= 5 Zeichen)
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
        if (tok.length >= 3 && (" " + normTitle + " ").includes(" " + tok + " ")) {
          score += 2.2;
        } else if (tok.length >= 5 && normTitle.includes(tok)) {
          score += 1.5;
        }
        if (tok.length >= 4 && (" " + normAnswer + " ").includes(" " + tok + " ")) {
          score += 0.9;
        }
      });

      return { entry, score };
    }).sort((a, b) => b.score - a.score);

    const best = scored[0];
    if (!best || best.score < 2.5) {
      return {
        matched: false,
        title: "Kein direkter Treffer in wissen.json",
        category: "Hinweis",
        answer: "Dazu habe ich in meiner gepflegten Wissensbasis keinen eindeutigen Eintrag. Statt etwas zu erfinden, wähle gern eines der Themen unten oder nutze links die manuelle Navigation.",
        actions: [
          { label: "Architektur ansehen", view: "architektur" },
          { label: "Kompetenzen öffnen", view: "kompetenzen" },
          { label: "Kontakt", view: "kontakt" }
        ]
      };
    }

    return {
      matched: true,
      score: best.score,
      ...best.entry
    };
  }

    // Austauschbare Schnittstelle (Adapter-Muster)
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
        knowledgeMode = "live";
        if (noteEl) {
          noteEl.querySelector("span").textContent = "Quelle: wissen.json (live geladen) · keine API-Keys, keine Cookies, keine externen Tracker";
        }
        return;
      } catch (_) { /* fall back below */ }
    }
    knowledgeBase = FALLBACK_KNOWLEDGE;
    knowledgeMode = "local";
    if (noteEl) {
      noteEl.querySelector("span").textContent = "Lokal im Offline-Modus (eingebetteter Spiegel) · auf GitHub Pages wird wissen.json live geladen";
    }
  }

  // Sichere DOM-Helfer ohne rohes innerHTML für Nutzereingaben
  function buildPreviewElement(result) {
    if (!result.previewType) return null;

    const wrap = document.createElement("div");
    wrap.className = "msg-preview";

    if (result.previewType === "skill_pills" && Array.isArray(result.pills)) {
      const row = document.createElement("div");
      row.className = "pill-row";
      result.pills.forEach((p, idx) => {
        const span = document.createElement("span");
        span.className = idx < 2 ? "pill accent" : "pill";
        span.textContent = p;
        row.appendChild(span);
      });
      wrap.appendChild(row);
      return wrap;
    }

    if (result.previewType === "rag_flow") {
      const line = document.createElement("div");
      line.style.fontSize = "12.5px";
      line.style.color = "var(--text-muted)";
      line.textContent = "Ablauf: Dokument → Chunking → bge-m3 Embeddings → relevante Treffer + ggf. SQL-DTOs → Antwort (phi4)";
      wrap.appendChild(line);
      return wrap;
    }

    if (result.previewType === "sql_stats") {
      const line = document.createElement("div");
      line.style.fontSize = "12.5px";
      line.style.color = "var(--text-muted)";
      line.textContent = "Sicherheitsprinzip: Frontend → C#/.NET (EF Core / Parameter) → Read-Only SQL-View (kein blinder Direktzugriff durch das LLM).";
      wrap.appendChild(line);
      return wrap;
    }

    if (result.previewType === "certificate") {
      const line = document.createElement("div");
      line.style.fontSize = "12.5px";
      line.style.color = "var(--text-muted)";
      line.textContent = "Zertifikat: LPIC-1 · Linux Professional Institute · Juni 2026 (Nachweis direkt in den Bewerbungsunterlagen).";
      wrap.appendChild(line);
      return wrap;
    }

    if (result.previewType === "roadmap_mini") {
      const line = document.createElement("div");
      line.style.fontSize = "12.5px";
      line.style.color = "var(--text-muted)";
      line.textContent = "1. Fundament (aktiv) → 2. Praktikum / Software Eng. → 3. DevOps & Cloud → 4. Data Engineering → 5. AI & Data Architect";
      wrap.appendChild(line);
      return wrap;
    }

    if (result.previewType === "experience_mini") {
      const line = document.createElement("div");
      line.style.fontSize = "12.5px";
      line.style.color = "var(--text-muted)";
      line.textContent = "Stationen: IT Akademie Dr. Heuer (seit 02/2026) · Thyssenkrupp (07/2016–05/2025) · Licatec (2015–2016) · FHR (2011)";
      wrap.appendChild(line);
      return wrap;
    }

    if (result.previewType === "contact_card") {
      const line = document.createElement("div");
      line.style.fontSize = "12.5px";
      line.style.color = "var(--text-muted)";
      line.textContent = "Zeitraum: 05.05.2027 – 31.10.2027 · Region: Ennepetal / NRW · E-Mail: Burak-Oezdamar@hotmail.com";
      wrap.appendChild(line);
      return wrap;
    }

    if (result.previewType === "transparency") {
      const line = document.createElement("div");
      line.style.fontSize = "12.5px";
      line.style.color = "var(--text-muted)";
      line.textContent = "Bewusst ohne Client-API-Key, ohne Cookies und ohne externe Tracker – vorbereitet für spätere Server-Proxy-Anbindung.";
      wrap.appendChild(line);
      return wrap;
    }

    return null;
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
    feed.scrollTop = feed.scrollHeight;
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
    meta.className = "msg-meta";

    const sourceTag = document.createElement("span");
    sourceTag.className = "msg-source-tag";
    sourceTag.textContent = result.matched ? "Quelle: wissen.json" : "Ehrlicher Fallback";

    const titleSpan = document.createElement("span");
    titleSpan.textContent = result.title || "";

    meta.appendChild(sourceTag);
    meta.appendChild(titleSpan);
    bubble.appendChild(meta);

    const answerP = document.createElement("div");
    answerP.textContent = result.answer;
    bubble.appendChild(answerP);

    const previewEl = buildPreviewElement(result);
    if (previewEl) bubble.appendChild(previewEl);

    if (Array.isArray(result.actions) && result.actions.length > 0) {
      const actionsRow = document.createElement("div");
      actionsRow.className = "msg-actions";
      result.actions.forEach((act) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "inline-action-btn";
        btn.textContent = act.label + " →";
        btn.addEventListener("click", () => {
          switchView(act.view, {
            node: act.node,
            subtab: act.subtab,
            filter: act.filter
          });
        });
        actionsRow.appendChild(btn);
      });
      bubble.appendChild(actionsRow);
    }

    row.appendChild(avatar);
    row.appendChild(bubble);
    feed.appendChild(row);
    feed.scrollTop = feed.scrollHeight;
  }

  function initAssistant() {
    const form = document.getElementById("chatForm");
    const input = document.getElementById("chatInput");
    const resetBtn = document.getElementById("resetChatBtn");
    const feed = document.getElementById("chatFeed");

    async function handlePrompt(text) {
      const cleaned = String(text || "").trim();
      if (!cleaned) return;
      if (!knowledgeBase) await loadKnowledge();

      appendUserMessage(cleaned);
      resetBtn.hidden = false;

      const result = await AssistantAdapter.query(cleaned, knowledgeBase);
      if (result) {
        appendBotMessage(result);
      }
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const val = input.value;
      input.value = "";
      await handlePrompt(val);
    });

    document.querySelectorAll(".chip[data-prompt]").forEach((chip) => {
      chip.addEventListener("click", () => handlePrompt(chip.dataset.prompt));
    });

    resetBtn.addEventListener("click", () => {
      feed.innerHTML = "";
      resetBtn.hidden = true;
      input.focus();
    });
  }

  // ------------------------------------------------------------------------
  // Bootstrap
  // ------------------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", async () => {
    initTheme();
    initNavigation();
    initArchDiagram();
    initCodeTabsAndCopy();
    initSkillFilter();
    initAssistant();
    await loadKnowledge();
  });
})();
