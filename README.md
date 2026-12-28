# Burak Özdamar – Bewerbungs-Portfolio

Statische Portfolio-Webseite für mein **6-monatiges betriebliches Pflichtpraktikum (05.05.2027 – 31.10.2027)** im Rahmen meiner verkürzten Umschulung zum **Fachinformatiker für Anwendungsentwicklung**.

**Live-Seite:** [https://bxoezdamar.github.io](https://bxoezdamar.github.io)

## Inhalt & Konzept

Die Seite verbindet eine klassische, manuell bedienbare Seitenleisten-Navigation mit einem lokalen Frage- und Navigations-Assistenten:

- **Start & Assistent:** Einstieg mit Schnellfragen, direkter Themennavigation und kompakten Vorschaukarten auf alle Bereiche.
- **Lokale KI & SQL:** Interaktives Architektur-Schaubild (*Frontend -> C#/.NET -> EF Core & SQL / Ollama RAG*), Abgrenzung zwischen strukturierten SQL-Daten und unstrukturiertem RAG sowie kommentierte Beispiel-Snippets.
- **Kompetenzen:** Ehrliche Einordnung ohne künstliche Prozentbalken (Schwerpunkt Anwendung, Datenbanken und Windows-Umfeld; LPIC-1 und Backend-Grundlagen bewusst kompakt).
- **Karriere-Kompass:** Realistischer 5-Stufen-Fahrplan vom aktuellen Ausbildungsstand bis zum langfristigen Ziel **AI & Data Architect**.
- **Werdegang:** Kompakter Überblick über Umschulung, Berufserfahrung bei Thyssenkrupp und übertragbare Stärken.
- **Kontakt & Architektur:** Kontaktdaten ohne unnötige Veröffentlichung sensibler Unterlagen sowie transparente Beschreibung der Seiten-Architektur.

## Dateistruktur

```text
BxOezdamar.github.io/
├── index.html     # Semantische Struktur, Seitenleiste, Ansichten & SVG-Diagramme
├── style.css      # Responsive Gestaltung (Hell-Standard + optionaler Dark Mode)
├── app.js         # Navigation, Code-Tabs, Filter & lokaler Retrieval-Assistent
├── wissen.json    # Strukturierte, gepflegte Wissensbasis für den Assistenten
├── .gitignore     # Ignoriert Editor- und Systemdateien (.vs, .vscode, Thumbs.db)
└── README.md      # Diese Projektbeschreibung
```

## Bewusste Architekturentscheidung

- **Reines statisches Hosting (GitHub Pages / HTTPS):** Es läuft bewusst kein Backend und es liegen **keine API-Keys im Client-Code**.
- **Datenschutz & Zuverlässigkeit:** Keine Cookies, keine externen Tracker, keine externen Font-CDNs – die Seite funktioniert auch in restriktiven Unternehmens- und Behördennetzwerken sofort.
- **Erweiterbarkeit:** Der lokale Retrieval-Assistent arbeitet über ein gekapseltes Adapter-Objekt (`AssistantAdapter`). Dadurch lässt sich bei Bedarf später sauber ein serverseitiger LLM-Proxy anbinden, ohne die Oberfläche umbauen zu müssen.

## Hinweis zu den Code-Beispielen

Die dargestellten SQL-, C#/.NET- und Ollama-Ausschnitte sind bewusst vereinfachte, kommentierte **Architektur-Beispiele** zur Veranschaulichung meiner Lerninhalte und enthalten keine Produktiv- oder Personendaten.
