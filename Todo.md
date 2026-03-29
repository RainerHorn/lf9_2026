# Todo – TutHor rettet OOPoria

Alle Aufgaben zur Erstellung des gamifizierten Java-OOP-Kurses.  
Basis: [Pflichtenheft](pflichtenheft.md) | [Lastenheft](javaKurs.md)

---

## Phase 1 – Fundament

- [ ] **Projektstruktur anlegen** ✅  
  Ordner und Platzhalter-Dateien gemäß Pflichtenheft Abschnitt 9.3 erstellt.

- [ ] **README.md erstellen**  
  Kurzbeschreibung, Plugin-Liste, Setup-Anleitung, Lizenz.

- [ ] **HTML-Template entwickeln**  
  Basis-Template mit embedded CSS + JS für alle Lektionsseiten:
  - Farbpalette und Typografie (konsistentes Design)
  - Dark-styled Codeblöcke mit Java-Syntax-Highlighting
  - Copy-Button für Codebeispiele
  - Accordion für „Häufige Fehler" und Reflexion
  - XP-Fortschrittsanzeige (rein visuell)
  - Responsive Layout (Desktop + Tablet)
  - **Keine externen Abhängigkeiten** (kein CDN, kein externes CSS/JS)

---

## Phase 2 – Kursseiten (HTML)

Jede Datei liegt in `lektionen/` und folgt dem HTML-Template.  
Pflichtbausteine pro Lektion: Story · Lernziele · Vorkenntnisse · Fachinhalt · Codebeispiel · 3 Aufgaben · Bonusquest · Häufige Fehler · Reflexion · Ausblick

- [ ] **L00** `L00-willkommen.html` – Willkommen in OOPoria  
  Begrüßung, Story-Intro, XP-System-Erklärung, Hinweise zur Bearbeitung

- [ ] **L01** `L01-klassen-objekte.html` – *TutHor wird geboren* (50 XP)  
  Klassen & Objekte

- [ ] **L02** `L02-attribute-konstruktoren-methoden.html` – *TutHors erste Fähigkeiten* (60 XP)  
  Attribute, Konstruktoren, Methoden

- [ ] **L03** `L03-parameter-rueckgabewerte.html` – *Der Zauber der Aktionen* (60 XP)  
  Parameter & Rückgabewerte

- [ ] **L04** `L04-methoden-ueberladen.html` – *Die Kunst der Varianten* (40 XP)  
  Methoden überladen (kein Operator-Overloading in Java!)

- [ ] **L05** `L05-assoziation.html` – *Verbündete in OOPoria* (50 XP)  
  Assoziation

- [ ] **L06** `L06-aggregation.html` – *Das Inventar des Helden* (60 XP)  
  Aggregation

- [ ] **L07** `L07-komposition.html` – *Die geschmiedete Waffe* (70 XP)  
  Komposition

- [ ] **L08** `L08-vererbung.html` – *Die Linie der Kreaturen* (70 XP)  
  Vererbung

- [ ] **L09** `L09-methoden-ueberschreiben.html` – *Die Spezialisierung der Helden* (70 XP)  
  Methoden überschreiben / `@Override`

- [ ] **L10** `L10-abstrakte-klassen.html` – *Die Akademie der Formen* (90 XP)  
  Abstrakte Klassen & abstrakte Methoden

- [ ] **L11** `L11-interfaces.html` – *Die heiligen Verträge* (80 XP)  
  Interfaces

- [ ] **L12** `L12-abschlussprojekt.html` – *TutHor rettet OOPoria* (200 XP)  
  Aufgabenstellung + Bewertungsraster

- [ ] **L13** `L13-xp-dashboard.html` – XP-Dashboard  
  Fortschrittsanzeige, Level-Tabelle, Badge-Übersicht

---

## Phase 3 – Quiz-Fragenkataloge (Moodle-XML)

Jede Datei liegt in `quizzes/` und ist direkt in Moodle importierbar.  
Kategorie-Schema: `TutHor/LXX`  
Fragetypen: Multiple Choice · Zuordnung · Kurzantwort · Fehlersuche (Essay)

- [ ] `L01-quiz.xml` – Klassen & Objekte
- [ ] `L02-quiz.xml` – Attribute, Konstruktoren, Methoden
- [ ] `L03-quiz.xml` – Parameter & Rückgabewerte
- [ ] `L04-quiz.xml` – Methoden überladen
- [ ] `L05-quiz.xml` – Assoziation
- [ ] `L06-quiz.xml` – Aggregation
- [ ] `L07-quiz.xml` – Komposition
- [ ] `L08-quiz.xml` – Vererbung
- [ ] `L09-quiz.xml` – Methoden überschreiben
- [ ] `L10-quiz.xml` – Abstrakte Klassen & Methoden
- [ ] `L11-quiz.xml` – Interfaces

---

## Phase 4 – Java-Quellcode

Jede Datei liegt in `src/LXX/` und muss fehlerfrei mit **JDK ≥ 11** kompilieren.

- [ ] `src/L01/TutHor.java`
- [ ] `src/L02/TutHorFaehigkeiten.java`
- [ ] `src/L03/Aktionen.java`
- [ ] `src/L04/Varianten.java`
- [ ] `src/L05/Assoziation.java`
- [ ] `src/L06/Inventar.java`
- [ ] `src/L07/Waffe.java`
- [ ] `src/L08/Kreatur.java`
- [ ] `src/L09/Spezialisierung.java`
- [ ] `src/L10/AbstrakteKlassen.java`
- [ ] `src/L11/Interfaces.java`
- [ ] `src/L12/AbschlussprojektMain.java`

---

## Phase 5 – Moodle-Konfiguration

- [ ] **Sections anlegen** (S0–S14 gemäß Pflichtenheft Abschnitt 5.1)
- [ ] **Plugin Level Up! XP einrichten**  
  XP-Grenzen und Level-Titel konfigurieren
- [ ] **Badges anlegen** (5 Badges: Klassenmeister bis OOPoria-König)
- [ ] **Custom Certificate konfigurieren**
- [ ] **Restrict Access einrichten** (Freischaltlogik ≥ 80 % XP pro Lektion)
- [ ] **Activity Completion pro Aktivität aktivieren**

---

## Phase 6 – Dokumentation

- [ ] `README.md` – Projektübersicht, Setup, Plugin-Liste
- [ ] `docs/lehrkraft-leitfaden.md` – Hinweise zur Kursbetreuung, Differenzierung, Bewertung
- [ ] `docs/lernende-leitfaden.md` – Einstiegsanleitung, XP-Erklärung, Tipps

---

## Phase 7 – Qualitätssicherung

- [ ] Alle Java-Quelldateien kompilieren fehlerfrei (`javac src/**/*.java`)
- [ ] HTML-Dateien enthalten keine externen Abhängigkeiten (Link-Check)
- [ ] Alle Quiz-XML-Dateien erfolgreich in Moodle-Testsystem importiert
- [ ] End-to-End-Test: Testnutzer durchläuft Kurs, erhält XP, Badges und Zertifikat
- [ ] Redaktionelles Review: Story-Konsistenz über alle Lektionen
- [ ] Abnahmekriterien AK-01 bis AK-12 (siehe Pflichtenheft Abschnitt 12.2) vollständig erfüllt

---

## Projektstruktur

```
lf9/
├── javaKurs.md               ← Lastenheft
├── pflichtenheft.md          ← Pflichtenheft
├── Todo.md                   ← diese Datei
├── README.md
├── moodle-backup/            ← .mbz-Sicherungsdateien
├── lektionen/                ← HTML-Kursseiten (embedded CSS + JS)
│   ├── L00-willkommen.html
│   ├── L01-klassen-objekte.html
│   └── ...
├── quizzes/                  ← Moodle-XML-Fragenkataloge
│   ├── L01-quiz.xml
│   └── ...
├── src/                      ← Java-Quellcode
│   ├── L01/TutHor.java
│   └── ...
├── tests/                    ← optionale JUnit-Tests
└── docs/
    ├── lehrkraft-leitfaden.md
    └── lernende-leitfaden.md
```
