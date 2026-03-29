# TutHor rettet OOPoria 🐉

Ein gamifizierter Java-OOP-Kurs für Moodle 4.4+, eingebettet in die Fantasy-Welt **OOPoria**.  
Lernende erschaffen den Helden TutHor, durchqueren 11 Lektionen als Quests und retten OOPoria vor dem Bug-Drachen.

---

## Inhalt

| Ordner / Datei | Beschreibung |
|---|---|
| `lektionen/` | HTML-Kursseiten (embedded CSS + JS, Moodle-ready) |
| `quizzes/` | Moodle-XML-Fragenkataloge pro Lektion |
| `src/` | Java-Quellcode-Beispiele (JDK ≥ 11) |
| `tests/` | Optionale JUnit-Tests |
| `docs/` | Leitfäden für Lehrkräfte und Lernende |
| `moodle-backup/` | Moodle-Kurssicherungen (.mbz) |
| `template/` | Entwicklungs-Template (styles.css, default.js, Template.html) |
| `javaKurs.md` | Lastenheft v2.0 |
| `pflichtenheft.md` | Pflichtenheft v1.0 |

---

## Kursstruktur

| Lektion | Thema | Questname | XP |
|---|---|---|---|
| 0 | Willkommen | Willkommen in OOPoria | – |
| 1 | Klassen & Objekte | TutHor wird geboren | 50 |
| 2 | Attribute, Konstruktoren, Methoden | TutHors erste Fähigkeiten | 60 |
| 3 | Parameter & Rückgabewerte | Der Zauber der Aktionen | 60 |
| 4 | Methoden überladen | Die Kunst der Varianten | 40 |
| 5 | Assoziation | Verbündete in OOPoria | 50 |
| 6 | Aggregation | Das Inventar des Helden | 60 |
| 7 | Komposition | Die geschmiedete Waffe | 70 |
| 8 | Vererbung | Die Linie der Kreaturen | 70 |
| 9 | Methoden überschreiben | Die Spezialisierung der Helden | 70 |
| 10 | Abstrakte Klassen & Methoden | Die Akademie der Formen | 90 |
| 11 | Interfaces | Die heiligen Verträge | 80 |
| 12 | Abschlussprojekt | TutHor rettet OOPoria | 200 |

**Gesamt: 890 XP · 5 Level · 5 Badges · 1 Zertifikat**

---

## Voraussetzungen

### Moodle-Plugins (Pflicht)
- [Level Up! XP](https://moodle.org/plugins/block_xp) – XP-Tracking und Level-System
- [Custom Certificate](https://moodle.org/plugins/mod_customcert) – Automatisches Abschlusszertifikat
- Activity Completion – im Moodle-Core enthalten

### Moodle-Plugins (Optional)
- H5P – Interaktive Aufgaben
- BigBlueButton – Live-Codesessions
- Checklist – Lernziel-Checklisten

### Entwicklung
- Java JDK ≥ 11 (zum Testen der Codebeispiele)
- Browser (zum Prüfen der HTML-Seiten)

---

## HTML-Kursseiten

Alle Seiten in `lektionen/` sind **self-contained**:  
CSS und JavaScript sind vollständig eingebettet (`<style>` + `<script>`), keine externen Abhängigkeiten.

Für die Entwicklung neuer Seiten: `template/Template.html` als Ausgangspunkt verwenden.  
CSS → `template/styles.css`, JavaScript → `template/default.js`.

**Produktions-Checkliste** pro Lektionsdatei:
- [ ] `<style>` – Inhalt von `styles.css` eingebettet
- [ ] `<script>` – Inhalt von `default.js` eingebettet
- [ ] Keine externen Links oder CDN-Referenzen
- [ ] Alle 14 Pflichtbausteine vorhanden (→ `pflichtenheft.md` Abschnitt 7)
- [ ] Java-Codebeispiele kompilieren fehlerfrei

---

## Moodle-Setup

1. Moodle-Kurs anlegen (Format: Themenformat, 15 Sections)
2. Plugins installieren (siehe oben)
3. Level Up! XP konfigurieren (Grenzen und Titel laut `pflichtenheft.md` Abschnitt 8.2)
4. Badges anlegen (5 Badges laut `pflichtenheft.md` Abschnitt 8.3)
5. HTML-Seiten als **Seiten-Ressource** (Page) pro Section hochladen
6. Quiz-XML importieren: *Kurs → Fragen-Datenbank → Importieren*
7. Restrict Access pro Section einstellen (≥ 80 % XP der Vorlektion)
8. Activity Completion pro Aktivität aktivieren
9. Custom Certificate konfigurieren

---

## Java-Beispiele kompilieren

```bash
# Einzelne Datei
javac src/L01/TutHor.java

# Alle Beispiele
javac src/**/*.java
```

---

## Lizenz

Dieses Projekt steht unter der [MIT-Lizenz](LICENSE).
