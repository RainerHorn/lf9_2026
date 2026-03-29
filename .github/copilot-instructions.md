# Copilot Instructions – TutHor rettet OOPoria

## Projektkontext

Dieses Repository enthält einen gamifizierten Java-OOP-Kurs für Moodle 4.4+.
Die Spielwelt heißt **OOPoria**, der Held ist **TutHor**, der Antagonist ist ein **Bug-Drache**.
Jede Lektion ist eine Quest. Lernende sammeln XP, steigen in Levels auf und erhalten Badges.

## Technische Vorgaben

### HTML-Kursseiten (`lektionen/`)
- Jede Datei ist **self-contained**: CSS in `<style>`, JS in `<script>` – **keine externen Abhängigkeiten**
- Basis ist `template/Template.html`; CSS aus `template/styles.css`, JS aus `template/default.js`
- Java-Code in `<pre class="code-content" data-lang="java">` schreiben – **kein manuelles HTML-Escaping**,  
  das Syntax-Highlighting übernimmt `default.js` (Single-Pass-Tokenizer)
- Alle 14 Pflichtbausteine pro Lektion einhalten (→ `pflichtenheft.md` Abschnitt 7)

### Java-Quellcode (`src/`)
- JDK ≥ 11, kompiliert fehlerfrei
- Dateien liegen in `src/LXX/Dateiname.java`
- Kommentare auf Deutsch

### Quiz-XML (`quizzes/`)
- Moodle-XML-Format, Kategorie `TutHor/LXX`
- Fragetypen: `multichoice`, `matching`, `shortanswer`, `essay`

## Sprachliche und didaktische Vorgaben

- Sprache: **Deutsch**
- Formale Anrede: „Sie“ (Höflichkeitsform)
- Ton: klar, präzise, motivierend – **nicht kindlich**; geeignet für Berufsschule und Hochschuleinstieg
- Story-Texte: immer Bezug zu OOPoria, TutHor und der aktuellen Quest herstellen
- Fachbegriffe: korrekt (kein „Operator Overloading" in Java – heißt **Methoden überladen**)
- Didaktische Reihenfolge strikt einhalten:  
  Klassen → Methoden → Beziehungen → Vererbung → Abstrakte Klassen → **dann erst** Interfaces

## Dateistruktur

```
lektionen/   HTML-Kursseiten (L00–L13)
quizzes/     Moodle-XML (L01–L11)
src/         Java-Beispiele (L01–L12)
tests/       JUnit-Tests (optional)
docs/        Leitfäden
moodle-backup/
template/    styles.css · default.js · Template.html
```

## Gamification-Werte

| Level | Titel | XP-Grenze |
|---|---|---|
| 1 | Klassenmeister | 100 XP |
| 2 | Methodenmagier | 300 XP |
| 3 | Vererbungsvater | 500 XP |
| 4 | Interface-Imperator | 800 XP |
| 5 | OOPoria-König | 890 XP |

Freischaltlogik: Lektion N+1 erst nach **≥ 80 % XP** der Lektion N sichtbar.

## Lektions-XP

| L | Thema | XP |
|---|---|---|
| 1 | Klassen & Objekte | 50 |
| 2 | Attribute, Konstruktoren, Methoden | 60 |
| 3 | Parameter & Rückgabewerte | 60 |
| 4 | Methoden überladen | 40 |
| 5 | Assoziation | 50 |
| 6 | Aggregation | 60 |
| 7 | Komposition | 70 |
| 8 | Vererbung | 70 |
| 9 | Methoden überschreiben | 70 |
| 10 | Abstrakte Klassen & Methoden | 90 |
| 11 | Interfaces | 80 |
| 12 | Abschlussprojekt | 200 |
