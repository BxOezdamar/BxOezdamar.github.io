# Burak Özdamar – Bewerbungs-Portfolio

Statische Portfolio-Webseite für mein **6-monatiges betriebliches Pflichtpraktikum (05.05.2027 – 31.10.2027)** im Rahmen meiner verkürzten Umschulung zum **Fachinformatiker für Anwendungsentwicklung**.

**Live-Seite:** [https://bxoezdamar.github.io](https://bxoezdamar.github.io)

## Inhalt & Konzept

- **Start & Assistent:** Ruhiges Chat-Interface mit dezenten Übergängen, kurzer Denkpause (~1,2 s) samt Tipp-Indikator, Schnellfragen und Vorschaukarten auf alle Bereiche.
- **Lokale KI & SQL:** Interaktives Architektur-Schaubild (*Frontend -> C#/.NET -> SQL / Ollama RAG*) sowie kommentierte Beispiel-Snippets.
- **Kompetenzen:** Ehrliche Einordnung ohne künstliche Prozentbalken (Schwerpunkt C#/.NET, SQL, Windows-Umfeld; LPIC-1 kompakt ergänzt).
- **Karriere-Kompass:** 5-Stufen-Fahrplan bis zum langfristigen Ziel **AI & Data Architect**.
- **Werdegang & Kontakt:** Kompakter Überblick ohne öffentliche Telefonnummer oder Zeugnisse.

## Dateistruktur

```text
BxOezdamar.github.io/
├── index.html     # Struktur, Seitenleiste (inkl. Profilfoto-Einbindung) & SVG-Diagramme
├── style.css      # Responsive Gestaltung, sanftes Avatar-Framing & dezente Animationen
├── app.js         # Navigation, Code-Tabs, Denkpause & lokaler Retrieval-Assistent
├── wissen.json    # Gepflegte Wissensbasis für den Assistenten
├── profil.jpg     # Profilfoto für die Seitenleiste (lokal im Repo)
├── .gitignore     # Ignoriert Editor- und Systemdateien (.vs, .vscode, Thumbs.db)
└── README.md      # Diese Projektbeschreibung
```

## Bewusste Architekturentscheidung

- **Statisches Hosting (GitHub Pages / HTTPS):** Keine API-Keys im Client-Code, keine Cookies, keine externen Tracker oder Font-CDNs.
- **Erweiterbar:** Gekapselter `AssistantAdapter` in `app.js` erlaubt später eine saubere Server-Proxy-Anbindung ohne UI-Umbau.
- **Profilfoto:** Bindet die lokale Datei `profil.jpg` mit weichem Randübergang und automatischem `BÖ`-Fallback ein.
