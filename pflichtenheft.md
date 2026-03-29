# Pflichtenheft: TutHor rettet OOPoria
## Gamifizierter Java-OOP-Kurs für Moodle

**Version**: 1.0  
**Datum**: März 2026  
**Basis**: Lastenheft v2.0 vom 28.03.2026  
**Plattform**: Moodle 4.4+  
**Status**: Zur Abnahme freigegeben

---

## 1. Einleitung und Bezug zum Lastenheft

Dieses Pflichtenheft beschreibt **wie** die im Lastenheft v2.0 formulierten Anforderungen an den gamifizierten Java-OOP-Kurs *TutHor rettet OOPoria* technisch und didaktisch umgesetzt werden. Es konkretisiert alle Vorgaben in verbindliche Realisierungsmaßnahmen und bildet damit die vertragliche Grundlage zwischen Auftraggeber und Umsetzungsteam.

Jede Produktfunktion (PF) ist einer Anforderung aus dem Lastenheft zugeordnet. Die Bezeichnungen folgen dem Schema **LH-xx** (Lastenheft-Kapitel).

### Abgrenzung Lasten- / Pflichtenheft

| Lastenheft (Was) | Pflichtenheft (Wie) |
|---|---|
| Gamifizierter Kurs mit XP und Badges | Plugin „Level Up! XP" + Moodle-Badge-Modul |
| 11 Lektionen + Abschlussprojekt | 15 Moodle-Sections mit definierten Aktivitäten |
| Fachliche Korrektheit Java OOP | Redaktionelle QS + Codereviews |
| Freischaltlogik nach 80 % XP | Moodle Completion Tracking + Restrict Access |
| Kursseiten als Lernmaterial | HTML-Dateien mit embedded CSS und JS für Moodle |

---

## 2. Zielbestimmungen

### 2.1 Musskriterien

- Der Kurs umfasst genau 11 Lektionen und ein Abschlussprojekt (12 inhaltliche Sections).
- Jede Lektion folgt dem vorgeschriebenen 14-Punkte-Aufbau (→ Abschnitt 6).
- Alle 15 fachlichen OOP-Themen aus dem Lastenheft werden vollständig behandelt.
- Das Gamification-System (XP, Level, Badges, Zertifikat) ist in Moodle funktionsfähig.
- Der Kurs ist auf Moodle 4.4 oder neuer lauffähig.
- Java-Codebeispiele sind syntaktisch korrekt und kompilierbar (JDK ≥ 11).
- Quizinhalte liegen als Moodle-XML vor und sind importierbar.
- Das Abschlussprojekt wird über ein Moodle-Assignment eingereicht.
- Die didaktische Reihenfolge aus Lastenheft Kap. 7 wird eingehalten.
- **Jede Kursseite (Lektion, Willkommen-Seite, Dashboard) wird als eigenständige HTML-Datei mit embedded CSS und JS erstellt und in Moodle hochgeladen.**

### 2.2 Wunschkriterien

- H5P-Interaktionen für ausgewählte Lernaufgaben (Drag & Drop, Lückentexte)
- Zwischenbosse / Diagnose-Checkpoints nach Lektion 4, 7 und 11
- Differenzierungshinweise für Lehrkräfte in jeder Lektion
- BigBlueButton-Sessions für optionale Live-Codereviews
- Exportierbare XP-Übersicht als CSV
- GitHub-Repository mit vollständiger Dateistruktur

### 2.3 Abgrenzungskriterien

- Keine automatische Code-Bewertung (kein Compile-on-Server) im ersten Release
- Kein Multiplayer-Modus oder Echtzeit-Zusammenarbeit
- Keine Unterstützung für Moodle-Versionen vor 4.4
- Kein Operator Overloading – nicht Teil von Java; wird im Kurs korrekt als Methoden-Überladen behandelt
- Keine formale Prüfungsleistung

---

## 3. Produkteinsatz

### 3.1 Anwendungsbereich

Der Kurs wird als eigenständiger Moodle-Kurs bereitgestellt und richtet sich an schulische und berufliche Bildungseinrichtungen, die Java-OOP auf der Sekundarstufe II, in der Berufsschule oder im Hochschuleinstieg vermitteln möchten.

### 3.2 Zielgruppe

| Merkmal | Konkretisierung |
|---|---|
| Vorwissen | Variablen, Datentypen, Bedingungen, Schleifen – grundlegend vorhanden |
| Java-Kenntnisse | Nicht zwingend erforderlich, aber hilfreich |
| OOP-Kenntnisse | Nicht vorhanden oder nur ansatzweise vorhanden |
| Altersgruppe | Ab ca. 16 Jahre (Sek. II, Berufsschule, Studienanfang) |

### 3.3 Betriebsbedingungen

- Browser-basierter Zugriff über Moodle (kein separater Client)
- Lernende benötigen einen Moodle-Account mit Kurseinschreibung
- Für Code-Aufgaben wird eine lokale Java-Entwicklungsumgebung (JDK ≥ 11 + IDE) empfohlen
- Kursdauer: 12 Wochen à ca. 2–4 Stunden Lernzeit pro Woche

---

## 4. Produktfunktionen

| Nr. | Funktion | LH-Ref. | Prio |
|---|---|---|---|
| PF-01 | 11 vollständige OOP-Lektionen sowie ein Abschlussprojekt werden bereitgestellt. | LH-7 | MUSS |
| PF-02 | Jede Lektion enthält Story, Lernziele, Fachinhalt, Codebeispiel, 3 Aufgaben, Bonusquest und Reflexion. | LH-11 | MUSS |
| PF-03 | **Jede Kursseite wird als HTML-Datei mit embedded CSS und JS erstellt** und in Moodle als Seiten-Ressource eingebunden. | LH-10, LH-9 | MUSS |
| PF-04 | Das XP-System vergibt Punkte automatisch nach Bestehen von Quizzes und Aktivitäten (via Level Up! XP). | LH-8 | MUSS |
| PF-05 | Das Level-System schaltet bei Erreichen definierter XP-Grenzen neue Titel frei (5 Level). | LH-8 | MUSS |
| PF-06 | Das Badge-System vergibt Auszeichnungen bei Erreichen neuer Level sowie nach Kursabschluss. | LH-8 | MUSS |
| PF-07 | Quizfragen liegen als Moodle-XML vor und sind über den Moodle-Fragen-Import ladbar. | LH-18 | MUSS |
| PF-08 | Das Abschlussprojekt wird als Moodle-Assignment mit definierten Bewertungskriterien bereitgestellt. | LH-17 | MUSS |
| PF-09 | Freischaltlogik: Lektion N+1 wird erst nach ≥ 80 % XP der Lektion N freigeschaltet. | LH-16 | MUSS |
| PF-10 | Ein Abschlusszertifikat wird automatisch nach Gesamtabschluss und bestandenem Projekt ausgestellt. | LH-8, LH-16 | MUSS |
| PF-11 | H5P-Interaktionen (Drag & Drop, Lückentext) für mindestens drei Lektionen. | LH-23 | WUNSCH |
| PF-12 | Diagnose-Checkpoints nach Lektion 4, 7 und 11. | LH-23 | WUNSCH |
| PF-13 | GitHub-Repository mit vollständiger Dateistruktur gemäß LH-19. | LH-19 | WUNSCH |

---

## 5. Moodle-Kursstruktur

### 5.1 Sections-Übersicht

| Section | Name | Inhalt | XP |
|---|---|---|---|
| 0 | Willkommen in OOPoria | Begrüßung, Story-Intro, XP-Erklärung, Hinweise | – |
| 1 | L1: TutHor wird geboren | Klassen & Objekte | 50 |
| 2 | L2: TutHors erste Fähigkeiten | Attribute, Konstruktoren, Methoden | 60 |
| 3 | L3: Der Zauber der Aktionen | Parameter & Rückgabewerte | 60 |
| 4 | L4: Die Kunst der Varianten | Methoden überladen | 40 |
| 5 | L5: Verbündete in OOPoria | Assoziation | 50 |
| 6 | L6: Das Inventar des Helden | Aggregation | 60 |
| 7 | L7: Die geschmiedete Waffe | Komposition | 70 |
| 8 | L8: Die Linie der Kreaturen | Vererbung | 70 |
| 9 | L9: Die Spezialisierung der Helden | Methoden überschreiben | 70 |
| 10 | L10: Die Akademie der Formen | Abstrakte Klassen & Methoden | 90 |
| 11 | L11: Die heiligen Verträge | Interfaces | 80 |
| 12 | Finale: TutHor rettet OOPoria | Abschlussprojekt | 200 |
| 13 | XP-Dashboard | Fortschrittsanzeige, Level-Übersicht | – |
| 14 | Badges & Zertifikat | Auszeichnungen, Zertifikat-Download | – |

### 5.2 Aktivitäten pro Lektion (Moodle-Typen)

| Element | Moodle-Aktivität | Pflicht |
|---|---|---|
| Story-Einstieg + Fachinhalt | **HTML-Seite** (Page-Ressource, embedded CSS + JS) | JA |
| Lernziele | Label oder Checklist-Plugin | JA |
| Codebeispiel | Eingebettet in HTML-Seite oder Download-Datei | JA |
| Aufgabe 1 (Multiple Choice) | Quiz | JA |
| Aufgabe 2 (Code-Aufgabe) | Assignment | JA |
| Aufgabe 3 (Fehlersuche) | Quiz oder Assignment | JA |
| Bonusquest | Assignment (optional) | EMPFOHLEN |
| Reflexion / Zusammenfassung | **HTML-Seite** oder Forum | JA |
| Completion Tracking | Activity Completion (Moodle-Core) | JA |

---

## 6. Format der Kursseiten: HTML mit embedded CSS und JS

### 6.1 Anforderung

Alle inhaltlichen Kursseiten – Lektions-Erklärungsseiten, die Willkommen-Seite und das XP-Dashboard – werden als **eigenständige HTML-Dateien** erstellt. CSS und JavaScript sind vollständig **eingebettet** (`<style>`- und `<script>`-Tags im `<head>` bzw. vor `</body>`). Es werden keine externen Stylesheets oder externe JavaScript-Bibliotheken eingebunden.

### 6.2 Begründung

- Moodle-Seiten-Ressourcen (Page) unterstützen HTML zuverlässig, laden aber keine externen Ressourcen sicher nach.
- Self-contained HTML-Dateien funktionieren unabhängig von CDNs, Netzwerkverbindungen oder Moodle-Konfigurationen.
- Lehrende können die Dateien ohne Abhängigkeiten lokal bearbeiten und in beliebige Moodle-Instanzen hochladen.

### 6.3 Technische Vorgaben pro HTML-Datei

| Eigenschaft | Vorgabe |
|---|---|
| Doctype | `<!DOCTYPE html>` |
| Zeichenkodierung | `<meta charset="UTF-8">` |
| Viewport | `<meta name="viewport" content="width=device-width, initial-scale=1.0">` |
| CSS | Vollständig in `<style>`-Block im `<head>` |
| JavaScript | Vollständig in `<script>`-Block vor `</body>` |
| Externe Ressourcen | Keine (kein CDN, kein externes CSS, kein externes JS) |
| Bilder | Entweder als Base64-Data-URI eingebettet oder als separate Dateien im gleichen Verzeichnis |
| Moodle-Upload | Als Page-Ressource (Inhalt direkt einfügen) oder als Datei-Ressource |

### 6.4 JavaScript-Funktionen (Mindestanforderungen)

Jede Lektions-HTML-Seite soll folgende interaktive Elemente über eingebettetes JavaScript realisieren:

- **Code-Highlighting**: Syntaxhervorhebung für Java-Codeblöcke (leichtgewichtige eigene Implementierung, kein externes Highlighter-Plugin)
- **Copy-Button**: Schaltfläche zum Kopieren von Codebeispielen in die Zwischenablage
- **Aufklappbare Abschnitte (Accordion)**: Häufige Fehler und Reflexion als ein-/ausklappbare Bereiche
- **XP-Fortschrittsanzeige**: Lokale Darstellung der erreichbaren XP der Lektion (rein visuell, keine Server-Kommunikation)

### 6.5 CSS-Vorgaben (Mindestanforderungen)

- Konsistentes visuelles Design über alle Lektionsseiten (gemeinsame Farbpalette, Typografie)
- Responsive Layout (lesbar auf Desktop und Tablet)
- Optisch unterschiedliche Blöcke für Story, Fachinhalt, Codebeispiele und Aufgaben
- Dark-styled Codeblöcke für gute Lesbarkeit von Java-Code

### 6.6 Dateistruktur der HTML-Kursseiten

```
lektionen/
├── L00-willkommen.html
├── L01-klassen-objekte.html
├── L02-attribute-konstruktoren-methoden.html
├── L03-parameter-rueckgabewerte.html
├── L04-methoden-ueberladen.html
├── L05-assoziation.html
├── L06-aggregation.html
├── L07-komposition.html
├── L08-vererbung.html
├── L09-methoden-ueberschreiben.html
├── L10-abstrakte-klassen.html
├── L11-interfaces.html
├── L12-abschlussprojekt.html
└── L13-xp-dashboard.html
```

---

## 7. Lektionsstruktur und Pflichtaufbau

Jede der 11 Lektionen muss exakt die folgende Struktur aufweisen. Der Inhalt wird in der zugehörigen HTML-Datei umgesetzt.

| # | Element | Beschreibung / Umsetzung |
|---|---|---|
| 1 | Titel der Lektion | Lektionsnummer + Thema |
| 2 | Questname | Fantasy-Name der Quest |
| 3 | Story-Einstieg | Narrativer Einstieg (3–5 Sätze, Bezug zu OOPoria) |
| 4 | Lernziele | 3–5 messbare Lernziele als Liste |
| 5 | Vorkenntnisse | Verweis auf Vorlektion(en) und benötigte Konzepte |
| 6 | Fachliche Erklärung | Fachtext (150–400 Wörter), klar und präzise |
| 7 | Java-Codebeispiel | ≥ 1 vollständig lauffähiges Beispiel mit Kommentaren, mit Copy-Button |
| 8 | Aufgabe 1 | Multiple Choice / Zuordnung (leicht, 20 XP) – via Moodle Quiz |
| 9 | Aufgabe 2 | Code-Assignment (mittel, 30 XP) – via Moodle Assignment |
| 10 | Aufgabe 3 | Fehlersuche im Code (mittel, 25 XP) |
| 11 | Bonusquest | Erweiterungsaufgabe (optional, 20 XP) |
| 12 | Häufige Fehler | 3–5 typische Fehler als Accordion-Element in der HTML-Seite |
| 13 | Reflexion / Zusammenfassung | Kurze Zusammenfassung der Kernkonzepte |
| 14 | Ausblick | Vorschau auf die nächste Lektion mit Story-Brücke |

---

## 8. Gamification-System

### 8.1 XP-Vergabe

| Aufgabentyp | Basis-XP | Bonus |
|---|---|---|
| Leichte Aufgabe (Multiple Choice) | 20 XP | – |
| Mittlere Aufgabe (Code Assignment) | 30 XP | +10 XP sauberer Code |
| Fehlersuche | 25 XP | +5 XP fehlerfrei im 1. Versuch |
| Bonusquest | 20 XP | +15 XP kreative Lösung |
| Abschlussprojekt | 170 XP | +30 XP Bonus |

### 8.2 Level-System

| Level | Titel | XP-Grenze |
|---|---|---|
| 1 | Klassenmeister | 100 XP |
| 2 | Methodenmagier | 300 XP |
| 3 | Vererbungsvater | 500 XP |
| 4 | Interface-Imperator | 800 XP |
| 5 | OOPoria-König | 890 XP |

Technische Umsetzung: Plugin **Level Up! XP** mit den o.g. Grenzen und Titeln konfiguriert.

### 8.3 Badges

| Badge | Voraussetzung |
|---|---|
| Klassenmeister | Level 1 erreicht (100 XP) |
| Methodenmagier | Level 2 erreicht (300 XP) |
| Vererbungsvater | Level 3 erreicht (500 XP) |
| Interface-Imperator | Level 4 erreicht (800 XP) |
| OOPoria-König | Kursabschluss (890 XP + Projekt bestanden) |

Die Badges werden über das native **Moodle-Badge-Modul** konfiguriert.

### 8.4 Zertifikat

Das Kursabschlusszertifikat wird über das Plugin **Custom Certificate** realisiert. Es enthält: Name der lernenden Person, Kursname, Gesamtpunktzahl und Ausstellungsdatum. Voraussetzung: Gesamtkurs-Completion und bestandenes Abschlussprojekt.

---

## 9. Technische Realisierung

### 9.1 Erforderliche Plugins

| Plugin | Zweck | Status |
|---|---|---|
| Level Up! XP | XP-Tracking, Level-Anzeige | PFLICHT |
| Custom Certificate | Automatisches Abschlusszertifikat | PFLICHT |
| Activity Completion | Freischaltlogik (Moodle-Core) | PFLICHT |
| H5P | Interaktive Aufgaben | OPTIONAL |
| BigBlueButton | Live-Codesessions | OPTIONAL |
| Checklist | Lernziel-Checklisten | OPTIONAL |

### 9.2 Quiz-Format (Moodle-XML)

Alle Quizfragen werden im Moodle-XML-Format erstellt und in der Kategorie `TutHor/LX` (X = Lektionsnummer) organisiert.

Verwendete Fragetypen:
- Multiple Choice (`multichoice`)
- Zuordnung (`matching`)
- Lückentext / Kurzantwort (`shortanswer`)
- Fehlersuche-Aufgaben (`essay` oder Assignment)

**Beispiel Moodle-XML:**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<quiz>
  <question type="multichoice">
    <name><text>L1-Q1 Was ist eine Klasse?</text></name>
    <questiontext format="html">
      <text><![CDATA[<p>Was ist eine Klasse in Java?</p>]]></text>
    </questiontext>
    <answer fraction="100" format="html">
      <text><![CDATA[<p>Ein Bauplan für Objekte</p>]]></text>
    </answer>
    <answer fraction="0" format="html">
      <text><![CDATA[<p>Ein einzelnes Objekt</p>]]></text>
    </answer>
  </question>
</quiz>
```

### 9.3 GitHub-Dateistruktur (Wunschkriterium)

```
TutHor-OOP-Moodle/
├── README.md
├── Lastenheft.md
├── Pflichtenheft.md
├── moodle-backup/          ← .mbz-Sicherungsdateien
├── lektionen/              ← HTML-Kursseiten (embedded CSS + JS)
│   ├── L00-willkommen.html
│   ├── L01-klassen-objekte.html
│   └── ...
├── quizzes/                ← Moodle-XML-Fragenkataloge
│   ├── L01-quiz.xml
│   └── ...
├── src/                    ← Java-Codebeispiele
│   ├── L01/TutHor.java
│   └── ...
├── tests/                  ← optionale JUnit-Tests
└── docs/
    ├── lehrkraft-leitfaden.md
    └── lernende-leitfaden.md
```

---

## 10. Freischalt- und Automatisierungslogik

> **Verbindliche Regel:** Lektion N+1 wird erst dann sichtbar und zugänglich, wenn eine lernende Person in Lektion N mindestens **80 % der möglichen XP** erreicht hat.

Technische Umsetzung:
1. Für jede Section wird **Restrict Access** konfiguriert.
2. Bedingung: Completion aller Pflichtaktivitäten der Vorlektion (Quiz bestanden + Assignment eingereicht).
3. Level Up! XP liefert die XP-Prüfung; Moodle-Completion bestätigt die Aktivität.

### Automatisierungsregeln

| Ereignis | Automatische Aktion |
|---|---|
| Quiz bestanden (≥ 80 %) | XP werden über Level Up! XP gutgeschrieben |
| Assignment bewertet | XP entsprechend Beurteilung gutgeschrieben |
| XP-Grenze für Level X erreicht | Badge für Level X automatisch verliehen |
| Lektion N abgeschlossen | Section N+1 wird freigeschaltet |
| Gesamtkurs abgeschlossen | Zertifikat wird generiert |

---

## 11. Abschlussprojekt

**Titel:** TutHor rettet OOPoria – Finale Integrationsleistung

### Mindestanforderungen

- Mindestens 5 Klassen (davon ≥ 1 abstrakte Klasse und ≥ 1 Interface)
- Eine vollständige Vererbungshierarchie
- Mindestens eine überschriebene Methode
- Verwendung von Assoziation, Aggregation und Komposition
- Spielerischer oder simulationsartiger Kontext
- Lauffähiger Java-Code (kompiliert ohne Fehler mit JDK ≥ 11)
- README-Datei mit Kurzbeschreibung der Klassenstruktur
- Abgabe als ZIP-Datei über Moodle Assignment

### Bewertungsraster

| Kriterium | Max. Punkte |
|---|---|
| Fachliche Korrektheit | 60 |
| Vollständigkeit | 40 |
| Codequalität | 30 |
| Kreativität | 20 |
| Dokumentation | 20 |
| **Basisbewertung** | **170** |
| Bonus | +30 |
| **Maximum** | **200 XP** |

---

## 12. Qualitätssicherung und Abnahmekriterien

### 12.1 Qualitätsanforderungen

- **Fachlich:** Alle Java-Codebeispiele kompilieren fehlerfrei mit JDK ≥ 11.
- **Didaktisch:** Reihenfolge strikt einhalten; Abstrakte Klassen vor Interfaces.
- **HTML-Ausgabe:** Alle Kursseiten sind self-contained (kein externes CSS/JS); valides HTML5.
- **Sprachlich:** Klare, präzise Sprache; geeignet für Berufsschule und Hochschuleinstieg.
- **Konsistenz:** Story-Elemente (Orte, Figuren, Gegner) sind über alle Lektionen widerspruchsfrei.
- **Technisch:** Alle Moodle-Aktivitäten funktionieren mit Standard-Moodle 4.4 + Pflicht-Plugins.

### 12.2 Abnahmekriterien

| # | Kriterium | Prüfmethode |
|---|---|---|
| AK-01 | 11 vollständige Lektionen + Abschlussprojekt vorhanden | Sichtprüfung Moodle-Kurs |
| AK-02 | Jede Lektion enthält alle 14 Pflichtbausteine | Review anhand Abschnitt 7 |
| AK-03 | Fachliche Reihenfolge (LH-7) eingehalten | Reihenfolgeprüfung |
| AK-04 | Abstrakte Klassen (L10) vor Interfaces (L11) | Reihenfolgeprüfung |
| AK-05 | Methoden überladen korrekt als Java-Konzept dargestellt | Fachreview L4 |
| AK-06 | Alle Kursseiten als HTML mit embedded CSS und JS vorhanden | Datei- und Code-Inspektion |
| AK-07 | HTML-Dateien enthalten keine externen Abhängigkeiten | Automatisierter Link-Check |
| AK-08 | Moodle-Aktivitäten vollständig konfiguriert (Completion, Restrict Access, XP) | Funktionstest im Moodle-Testsystem |
| AK-09 | XP, Level, Badges und Zertifikat sind funktionsfähig | End-to-End-Test mit Testnutzer |
| AK-10 | Java-Codebeispiele kompilieren fehlerfrei | Automatisierter Compile-Test |
| AK-11 | Quiz-XML lässt sich fehlerfrei in Moodle importieren | Import-Test |
| AK-12 | Story ist über alle Lektionen konsistent | Redaktionelles Review |

---

## 13. Anhang: Lektionsübersicht

| L# | Thema | Questname | Kern-Lernziele | XP |
|---|---|---|---|---|
| 1 | Klassen & Objekte | TutHor wird geboren | Klasse definieren, Objekt erzeugen, Konstruktor anwenden | 50 |
| 2 | Attribute, Konstruktoren, Methoden | TutHors erste Fähigkeiten | Getter/Setter, Zustand vs. Verhalten, Methodenaufruf | 60 |
| 3 | Parameter & Rückgabewerte | Der Zauber der Aktionen | Methoden mit Parametern, Rückgabetypen, void vs. Rückgabe | 60 |
| 4 | Methoden überladen | Die Kunst der Varianten | Overloading-Konzept, Signatur, kein Operator-Overloading in Java | 40 |
| 5 | Assoziation | Verbündete in OOPoria | Lose Beziehungen, Objektreferenzen | 50 |
| 6 | Aggregation | Das Inventar des Helden | Hat-ein-Beziehung mit eigenständiger Lebensdauer | 60 |
| 7 | Komposition | Die geschmiedete Waffe | Teil-Ganzes-Beziehung, abhängige Lebensdauer | 70 |
| 8 | Vererbung | Die Linie der Kreaturen | `extends`, Superklasse, Subklasse, `super` | 70 |
| 9 | Methoden überschreiben | Die Spezialisierung der Helden | `@Override`, Polymorphismus, Laufzeit-Dispatch | 70 |
| 10 | Abstrakte Klassen & Methoden | Die Akademie der Formen | `abstract class`, abstrakte Methoden, keine direkte Instanziierung | 90 |
| 11 | Interfaces | Die heiligen Verträge | `interface`, `implements`, Mehrfachimplementierung | 80 |
| 12 | Abschlussprojekt | TutHor rettet OOPoria | Integration aller OOP-Konzepte in eigenem Java-Projekt | 200 |

---

*Pflichtenheft – TutHor rettet OOPoria | Version 1.0 | März 2026 | Basis: Lastenheft v2.0 vom 28.03.2026*
