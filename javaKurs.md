# Lastenheft: TutHor rettet OOPoria
## Vollstaendiger Java-OOP-Rollenspielkurs fuer Moodle

**Version**: 2.0  
**Datum**: 28. Maerz 2026  
**Status**: produktionsreif

---

## 1. Projektbeschreibung

Dieses Lastenheft beschreibt die Anforderungen an eine LLM, die einen vollstaendigen, gamifizierten Java-OOP-Kurs fuer Moodle erzeugen soll.

Der Kurs soll objektorientierte Programmierung in Java vermitteln und dabei in eine zusammenhaengende Rollenspiel-Story eingebettet sein. Die Lernenden bewegen sich durch die Spielwelt OOPoria, loesen Quests, sammeln Erfahrungspunkte und entwickeln mit jeder Lektion sowohl ihre Programmierkenntnisse als auch die Spielfigur TutHor weiter.

Das Ergebnis der LLM soll kein grober Themenentwurf sein, sondern ein fachlich belastbares, didaktisch strukturiertes und technisch umsetzbares Gesamtkonzept fuer Moodle.

---

## 2. Ziel des Projekts

Ziel ist die Erstellung eines kompletten Lernkurses, der folgende Eigenschaften besitzt:

- Vermittlung zentraler Konzepte der objektorientierten Programmierung in Java
- Einbettung aller Inhalte in eine motivierende Fantasy- bzw. Rollenspielwelt
- Umsetzung als strukturierter Moodle-Kurs
- Verwendung eines XP-, Level-, Badge- und Zertifikatssystems
- Bereitstellung von Lernmaterialien, Aufgaben, Quizzes, Codebeispielen und Abschlussprojekt
- Direkte Verwendbarkeit als Grundlage fuer die spaetere technische Umsetzung in Moodle

---

## 3. Zielgruppe

Der Kurs richtet sich an Lernende, die bereits erste Erfahrungen mit grundlegender Programmierung gesammelt haben, jedoch noch kein gefestigtes Verstaendnis von objektorientierter Programmierung besitzen.

### Merkmale der Zielgruppe

- Grundkenntnisse zu Variablen, Datentypen, Bedingungen und Schleifen sind teilweise vorhanden
- Java kann bekannt sein, muss aber nicht sicher beherrscht werden
- Objektorientierte Konzepte wie Klassen, Vererbung oder Interfaces sind neu oder nur ansatzweise bekannt
- Die Lernenden sollen durch motivierende Kontexte und klare Progression begleitet werden

### Didaktische Konsequenzen

- Neue Inhalte muessen schrittweise eingefuehrt werden
- Fachbegriffe muessen korrekt, aber verstaendlich verwendet werden
- Jedes Konzept muss durch erklaerende Beispiele und praktische Aufgaben gesichert werden
- Die Story darf motivieren, aber den fachlichen Kern nicht ueberlagern

---

## 4. Projektparameter

| Parameter | Wert |
|-----------|------|
| Kursname | TutHor rettet OOPoria |
| Plattform | Moodle 4.4 oder neuer |
| Fachbereich | Java, objektorientierte Programmierung |
| Kursformat | Gamifizierter Rollenspielkurs |
| Kursdauer | 12 Wochen |
| Struktur | 11 Lektionen plus Abschlussprojekt |
| Gesamtpunkte | 890 XP |
| Abschluss | Badge-System plus Zertifikat |

---

## 5. Gesamtidee des Kurses

Die Lernwelt OOPoria ist von einem Bug-Drache, Chaos-Magiern und fehlerhaften Konstrukten bedroht. Die Figur TutHor wird im Laufe des Kurses erschaffen, weiterentwickelt und durch die verschiedenen Regionen von OOPoria gefuehrt.

Jede Lektion ist als Quest aufgebaut. Jedes fachliche Konzept entspricht einer spielerischen Herausforderung:

- Klassen und Objekte entsprechen dem Erschaffen von Figuren und Gegenstaenden
- Methoden entsprechen Faehigkeiten und Aktionen
- Assoziation, Aggregation und Komposition beschreiben Beziehungen in der Welt
- Vererbung bildet Abstammung, Typen oder Kreaturenlinien ab
- Abstrakte Klassen und Interfaces stehen fuer Grundordnungen, Regeln und Vertraege

Die Lernenden erleben den Aufbau von OOP nicht als isolierte Theorie, sondern als Werkzeug, um in einer Spielwelt Probleme zu loesen.

---

## 6. Fachliche Kernanforderungen

Die LLM muss einen fachlich korrekten Kurs erzeugen, der mindestens die folgenden Themen behandelt.

### Verbindliche Themenliste

1. Klassen und Objekte
2. Attribute
3. Konstruktoren
4. Methoden
5. Parameter und Rueckgabewerte
6. Methoden ueberladen
7. Assoziation
8. Aggregation
9. Komposition
10. Vererbung
11. Methoden ueberschreiben
12. Abstrakte Klassen
13. Abstrakte Methoden
14. Interfaces
15. Abschlussprojekt mit Integration aller Kernkonzepte

### Fachliche Praezisierung

Wenn im Auftrag von "Operatoren laden" oder "Operator Overloading" die Rede ist, ist dies fuer Java fachlich korrekt als **Methoden ueberladen** zu interpretieren. Java unterstuetzt keine frei definierbare Operatorueberladung im allgemeinen Sinn.

---

## 7. Didaktische Reihenfolge

Die Reihenfolge der Inhalte ist verbindlich, weil spaetere Konzepte auf frueheren aufbauen.

| Lektion | Thema | Questname | XP |
|---------|-------|-----------|----|
| 1 | Klassen und Objekte | TutHor wird geboren | 50 |
| 2 | Attribute, Konstruktoren, Methoden | TutHors erste Faehigkeiten | 60 |
| 3 | Parameter und Rueckgaben | Der Zauber der Aktionen | 60 |
| 4 | Methoden ueberladen | Die Kunst der Varianten | 40 |
| 5 | Assoziation | Verbuendete in OOPoria | 50 |
| 6 | Aggregation | Das Inventar des Helden | 60 |
| 7 | Komposition | Die geschmiedete Waffe | 70 |
| 8 | Vererbung | Die Linie der Kreaturen | 70 |
| 9 | Ueberschreiben | Die Spezialisierung der Helden | 70 |
| 10 | Abstrakte Klassen und abstrakte Methoden | Die Akademie der Formen | 90 |
| 11 | Interfaces | Die heiligen Vertraege | 80 |
| 12 | Abschlussprojekt | TutHor rettet OOPoria | 200 |

### Didaktische Begruendung

- Klassen und Objekte bilden das Fundament
- Methoden und Attribute muessen vor Beziehungen verstanden werden
- Beziehungen zwischen Objekten muessen vor Vererbung eingefuehrt werden
- Vererbung und Ueberschreiben muessen vor abstrakten Klassen verstanden werden
- Abstrakte Klassen sollen vor Interfaces eingefuehrt werden, damit der Abstraktionsgrad nachvollziehbar steigt
- Das Abschlussprojekt integriert alle wesentlichen Inhalte

---

## 8. Gamification-System

Gamification ist ein zentrales Merkmal des Kurses und kein optionales Zusatzmodul.

### Ziele des Gamification-Systems

- Motivation durch sichtbaren Fortschritt
- Belohnung regelmaessiger Mitarbeit
- Freischaltung neuer Inhalte durch Aktivitaet
- Starke Verknuepfung von Story und Lernerfolg

### XP-System

| Aufgabentyp | XP |
|-------------|----|
| Leichte Aufgabe | 20 XP |
| Mittlere Aufgabe | 30 XP |
| Fehlersuche | 25 XP |
| Bonusquest | 20 XP |
| Sauberer Code | +10 XP |
| Fehlerfrei im ersten Versuch | +5 XP |
| Kreative Loesung | +15 XP |

### Level-System

| Level | XP-Grenze | Titel |
|-------|-----------|-------|
| 1 | 100 XP | Klassenmeister |
| 2 | 300 XP | Methodenmagier |
| 3 | 500 XP | Vererbungsvater |
| 4 | 800 XP | Interface-Imperator |
| 5 | 890 XP | OOPoria-Koenig |

### Belohnungen

- Badges bei Erreichen neuer Level
- Sichtbare Titel im Kurs
- Freischaltung zusaetzlicher Inhalte oder Bonusquests
- Zertifikat bei erfolgreichem Abschluss

---

## 9. Kursstruktur in Moodle

Der Kurs muss so konzipiert sein, dass er direkt in Moodle uebertragen werden kann.

### Vorgesehene Kurs-Sections

- Section 0: Willkommen in OOPoria
- Section 1 bis 11: Lektionen
- Section 12: Finale Schlacht / Abschlussprojekt
- Section 13: XP-Dashboard
- Section 14: Badges und Zertifikat

### Funktion der einzelnen Bereiche

#### Section 0: Willkommen in OOPoria

- Begruessung
- Einfuehrung in die Storywelt
- Erklaerung des XP-Systems
- Hinweise zur Bearbeitung
- Noch keine XP-Vergabe

#### Section 1 bis 11: Lektionen

- Jede Sektion repraesentiert genau eine Quest bzw. ein OOP-Thema
- Freischaltung idealerweise woechentlich oder nach Completion
- Jede Lektion muss denselben strukturellen Aufbau haben

#### Section 12: Abschlussprojekt

- Finale Herausforderung
- Anwendung aller OOP-Konzepte in einem groesseren Java-Projekt
- Abgabe ueber Moodle Assignment

#### Section 13: XP-Dashboard

- Uebersicht ueber XP
- Level-Anzeige
- Fortschrittsvisualisierung

#### Section 14: Badges und Zertifikat

- Uebersicht aller moeglichen Auszeichnungen
- Anzeigen freigeschalteter Badges
- Zertifikat nach Abschluss
## 10. Moodle-Aktivitaeten pro Lektion

Jede Lektion soll in Moodle aus mehreren wiederkehrenden Aktivitaetsformen bestehen.

### Verbindliche Bestandteile pro Lektion

1. Story-Einstieg als Label oder Seite
2. Lernziele als Checkliste oder Textblock
3. Fachliche Erklaerung
4. Codevorlage als Datei oder eingebetteter Text
5. Aufgabe 1 als Quiz
6. Aufgabe 2 als Assignment oder Quiz
7. Aufgabe 3 als Fehlersuche
8. Bonusquest
9. Fortschrittstracking
10. Belohnungs- oder Abschlussblock

### Beispielhafte Reihenfolge in Moodle

- Story
- Lernziele
- Code-Vorlage
- Aufgabe 1
- Aufgabe 2
- Aufgabe 3
- Bonusquest
- Belohnung / Zusammenfassung
- Completion Tracking

---

## 11. Pflichtstruktur jeder Lektion

Jede Lektion muss als vollstaendiger didaktischer Lernbaustein aufgebaut sein.

### Verbindlicher Aufbau

1. Titel der Lektion
2. Questname
3. Story-Einstieg
4. Lernziele
5. Vorkenntnisse
6. Fachliche Erklaerung
7. Java-Codebeispiel
8. Aufgabe 1
9. Aufgabe 2
10. Aufgabe 3
11. Bonusquest
12. Haeufige Fehler
13. Reflexion oder Zusammenfassung
14. Ausblick auf die naechste Lektion

### Anforderungen an die Aufgaben

- Aufgaben muessen in aufsteigender Schwierigkeit gestaltet sein
- Aufgaben sollen Fachinhalte aktiv anwenden lassen
- Aufgaben duerfen nicht nur Reproduktion von Definitionen sein
- Mindestens eine Aufgabe pro Lektion soll Codebezug haben
- Fehlersuche soll gezielt typische Missverstaendnisse aufgreifen

---

## 12. Beispiel fuer Lektion 1

## Lektion 1: Klassen und Objekte
### Questname: TutHor wird geboren

### Story

Ein Bug-Drache bedroht OOPoria. Doch es gibt ein Problem: Der Held TutHor existiert noch gar nicht. Die Lernenden muessen ihn erschaffen. Dazu muss zunaechst verstanden werden, was eine Klasse ist und wie aus ihr ein Objekt entsteht.

### Lernziele

Nach dieser Lektion sollen die Lernenden:

- erklaeren koennen, was eine Klasse ist
- erklaeren koennen, was ein Objekt ist
- einfache Attribute definieren
- einen Konstruktor verstehen und anwenden
- ein erstes Objekt in Java erzeugen

### Vorkenntnisse

- Variablen
- Datentypen
- Grundaufbau eines einfachen Java-Programms

### Fachliche Erklaerung

Eine Klasse ist ein Bauplan fuer Objekte. Sie beschreibt, welche Eigenschaften und welches Verhalten ein Objekt besitzen kann. Eigenschaften werden in Form von Attributen modelliert. Verhalten wird spaeter ueber Methoden beschrieben.

Ein Objekt ist eine konkrete Instanz einer Klasse. Wenn beispielsweise eine Klasse `TutHor` definiert wird, kann spaeter ein konkretes Objekt `meinHeld` erzeugt werden.

In Java besteht eine Klasse aus einem Klassennamen, Attributen, Konstruktoren und Methoden. Der Konstruktor wird beim Erzeugen eines Objekts aufgerufen. Er kann Startwerte setzen und das Objekt initialisieren.

### Codebeispiel

    public class TutHor {
        private String name;
        private int hp;

        public TutHor(String name) {
            this.name = name;
            this.hp = 100;
        }

        public String getName() {
            return name;
        }

        public int getHP() {
            return hp;
        }

        @Override
        public String toString() {
            return name + " (HP: " + hp + ")";
        }
    }

### Aufgaben

**Aufgabe 1: Die Grundbausteine (20 XP)**  
Format: Multiple Choice Quiz

Die Lernenden sollen erkennen, welche Attribute zur Klasse gehoeren und mit welchem Zugriffsmodifikator sie ausgestattet sein sollten.

Leitfrage:  
Welche Attribute braucht die Figur TutHor mindestens, um in der Spielwelt zu existieren?

Erwartung:
- `name`
- `hp`

Fachliche Zielsetzung:
- Unterschied zwischen Attribut und lokaler Variable verstehen
- Sinn von `private` als Kapselung erkennen

**Aufgabe 2: Der Erschaffungszauber (30 XP)**  
Format: Code Assignment

Die Lernenden implementieren den Konstruktor der Klasse TutHor. Der Name wird als Parameter uebergeben, die Lebenspunkte werden mit 100 vorbelegt.

Fachliche Zielsetzung:
- Konstruktor-Syntax verstehen
- Verwendung von `this`
- Initialisierung von Attributen

**Aufgabe 3: Der Fehler-Kobold (25 XP)**  
Format: Fehlersuche

Gegeben ist fehlerhafter Code:

    public TutHor(String name) {
        name = name;
        hp = 100;
    }

Die Lernenden sollen den Fehler erkennen und korrigieren.

Loesungsidee:
`this.name = name;`

Fachliche Zielsetzung:
- Unterschied zwischen Attribut und Parameter erkennen
- Zweck von `this` verstehen

**Bonusquest: Ein Gegner entsteht (20 XP)**  
Format: Erweiterungsaufgabe

Die Lernenden erstellen eine zweite Klasse `BugDrache` mit eigenen Attributen und einem Konstruktor.

### Haeufige Fehler

- Attribute werden nicht als Klassenattribute, sondern lokal definiert
- `this` wird vergessen
- Konstruktorname stimmt nicht mit Klassenname ueberein
- `private` und `public` werden verwechselt

### Ausblick

In der naechsten Lektion lernt TutHor seine ersten echten Faehigkeiten. Dazu werden Methoden eingefuehrt.

---

## 13. Beispielhafte Leitideen fuer weitere Lektionen

Die LLM soll fuer alle weiteren Lektionen analog ausformulierte Materialien erzeugen.

### Lektion 2: Attribute, Konstruktoren, Methoden

- TutHor lernt erste Faehigkeiten
- Methoden als Aktionen der Spielfigur
- Unterschied zwischen Zustand und Verhalten

### Lektion 3: Parameter und Rueckgaben

- Zauber oder Aktionen sollen Werte aufnehmen oder Ergebnisse liefern
- Methoden mit Parametern und Rueckgabewerten

### Lektion 4: Methoden ueberladen

- Unterschiedliche Varianten einer Faehigkeit
- Gleichnamige Methoden mit verschiedenen Parametern

### Lektion 5: Assoziation

- Figuren kennen andere Figuren
- Lose Beziehungen zwischen Objekten

### Lektion 6: Aggregation

- Ein Held besitzt ein Inventar, das auch unabhaengig bestehen kann

### Lektion 7: Komposition

- Eine Waffe ist untrennbar mit ihrer inneren Struktur verbunden

### Lektion 8: Vererbung

- Verschiedene Kreaturen leiten sich von einer gemeinsamen Oberklasse ab

### Lektion 9: Ueberschreiben

- Unterklassen veraendern geerbtes Verhalten

### Lektion 10: Abstrakte Klassen

- Allgemeine Basiskonzepte, die nicht direkt instanziiert werden

### Lektion 11: Interfaces

- Vertraege fuer Faehigkeiten und Rollen

---

## 14. Kapitel Fragen in Lektion 1

Der Aufgabenblock fuer Kapitel 7 soll in ausformulierter Form mindestens folgende Elemente enthalten:

### Aufgabenblock

**Aufgabe 1: Die Grundbausteine (20 XP)**  
Format: Multiple Choice Quiz

Fuege der Klasse `TutHor` die Attribute `name` und `hp` hinzu. Bestimme die passenden Zugriffsmodifikatoren.

**Aufgabe 2: Der Erschaffungszauber (30 XP)**  
Format: Code Assignment

Implementiere den Konstruktor so, dass `name` uebergeben und `hp` mit 100 initialisiert wird.

**Aufgabe 3: Der Fehler-Kobold (25 XP)**  
Format: Fehlersuche

Finde den Fehler im Konstruktor und korrigiere ihn:

    public TutHor(String name) {
        name = name;
        hp = 100;
    }

**Bonusquest (20 XP)**  
Format: Erweiterungsaufgabe

Erstelle eine zweite Klasse `BugDrache` mit passenden Attributen und Konstruktor.

## 15. Moodle-Plugins und technische Anforderungen

### Erforderliche Plugins

- Level Up! XP
- Custom Certificate
- Activity Completion

### Optionale Plugins

- H5P
- BigBlueButton
- Checklist

### Technische Anforderungen

- Der Kurs muss in Moodle 4.4 oder neuer realisierbar sein.
- Aktivitaeten muessen mit Standard-Moodle-Elementen umsetzbar sein.
- Quizfragen sollen exportierbar bzw. importierbar sein.
- Abschlussprojekt soll ueber Assignment abgegeben werden koennen.
- Completion Tracking muss auf Lektionsebene moeglich sein.

---

## 16. Automatisierungsregeln

Das Lastenheft soll eine spaetere technische Umsetzung von Freischaltlogiken erlauben.

### Vorgesehene Regeln

- Quiz bestanden -> XP werden vergeben
- XP-Grenze erreicht -> Badge wird freigeschaltet
- Lektion N+1 wird erst sichtbar, wenn Lektion N ausreichend bearbeitet wurde
- Abschlusszertifikat wird erst nach Erreichen der Gesamt-XP und Bestehen des Abschlussprojekts vergeben

### Freischaltlogik

Empfohlene Bedingung:
- Mindestens 80 Prozent der XP einer Lektion muessen erreicht sein, bevor die naechste Lektion freigeschaltet wird

---

## 17. Abschlussprojekt

Das Abschlussprojekt ist die finale Integrationsleistung des gesamten Kurses.

### Titel

TutHor rettet OOPoria

### Ziel

Die Lernenden entwickeln ein eigenes Java-Projekt, das mehrere OOP-Konzepte in einem zusammenhaengenden Programm verwendet.

### Mindestanforderungen

- mindestens 5 Klassen
- mindestens 1 abstrakte Klasse
- mindestens 1 Interface
- Vererbungshierarchie
- mindestens eine ueberschriebene Methode
- Verwendung von Assoziation
- Verwendung von Aggregation
- Verwendung von Komposition
- spielerischer oder simulationsartiger Kontext
- dokumentierte Klassenstruktur

### Abgabeform

- ZIP-Datei in Moodle
- lauffaehiger Java-Code
- kurze Beschreibung der Struktur
- moeglichst README-Datei

### Bewertung

| Kriterium | Punkte |
|-----------|--------|
| Fachliche Korrektheit | 60 |
| Vollstaendigkeit | 40 |
| Codequalitaet | 30 |
| Kreativitaet | 20 |
| Dokumentation | 20 |
| Basisbewertung | 170 |
| Bonus | 30 |
| Gesamt | 200 |

---

## 18. Quiz-XML und Importfaehigkeit

Die LLM soll fuer Moodle geeignete Fragen erzeugen. Sie sollen so strukturiert sein, dass daraus XML-Dateien fuer den Import erstellt werden koennen.

### Beispiel fuer eine Frage

    <?xml version="1.0" encoding="UTF-8"?>
    <quiz>
      <question type="multichoice">
        <name>
          <text>L1-Q1 Was ist eine Klasse?</text>
        </name>
        <questiontext format="html">
          <text><![CDATA[<p>Was ist eine Klasse in Java?</p>]]></text>
        </questiontext>
        <answer fraction="100" format="html">
          <text><![CDATA[<p>Ein Bauplan fuer Objekte</p>]]></text>
        </answer>
        <answer fraction="0" format="html">
          <text><![CDATA[<p>Ein einzelnes Objekt</p>]]></text>
        </answer>
      </question>
    </quiz>

### Weitere gewuenschte Fragetypen

- Multiple Choice
- Zuordnung
- Lueckentext
- Kurzantwort
- Drag and Drop
- Fehlersuche im Code

---

## 19. GitHub- und Dateistruktur

Die LLM-Ausgabe soll so gestaltet sein, dass eine spaetere Ablage in einem Repository moeglich ist.

### Empfohlene Struktur

    TutHor-OOP-Moodle/
    ├── README.md
    ├── Lastenheft.md
    ├── moodle-backup/
    ├── lektionen/
    ├── quizzes/
    ├── src/
    ├── tests/
    └── docs/

### Inhaltliche Zuordnung

- `README.md`: Kursuebersicht
- `Lastenheft.md`: dieses Dokument
- `lektionen/`: einzelne Lektionen als Markdown
- `quizzes/`: Moodle-XML-Dateien
- `src/`: Java-Codebeispiele
- `tests/`: optionale Testfaelle
- `docs/`: Leitfaeden fuer Lehrkraft und Lernende

---

## 20. Anforderungen an die Ausgabe der LLM

Die LLM soll auf Basis dieses Lastenhefts nicht nur ueberschriftenartige Kapitel erzeugen, sondern ein vollstaendiges, weiterverwendbares Materialpaket.

### Erwartete Artefakte

- komplettes Kurskonzept
- einzelne Lektionen als Markdown-Dateien
- Aufgaben mit Loesungshinweisen
- Moodle-kompatible Quizzes
- Java-Codebeispiele
- Storytexte
- Abschlussprojekt
- XP- und Badge-System
- Hinweise fuer Lehrkraefte
- Hinweise fuer Lernende

### Qualitaetsanforderungen

- fachlich korrekt in Bezug auf Java
- didaktisch schluessig
- motivierend, aber nicht kindlich
- technisch in Moodle umsetzbar
- konsistent in der Story
- gut formatiert in Markdown
- direkt uebertragbar in ein Produktionsprojekt

---

## 21. Story- und Stilvorgaben

### Storyvorgaben

- TutHor ist die Hauptfigur.
- Jede Lektion ist eine Quest.
- Jede Quest loest ein Problem in OOPoria.
- Wiederkehrende Elemente wie Orte, Gegner und Gegenstaende sollen die Welt zusammenhalten.
- Die Story soll motivieren und Orientierung geben.

### Stilvorgaben

- klare Sprache
- fachlich praezise Begriffe
- motivierender Ton
- keine uebertrieben kindliche Erzaehlweise
- gute Lesbarkeit fuer Sekundarstufe II, Berufsschule und Hochschuleinstieg

---

## 22. Abnahmekriterien

Das Ergebnis der LLM gilt als erfolgreich, wenn folgende Bedingungen erfuellt sind:

- 11 vollstaendige Lektionen plus Abschlussprojekt sind vorhanden.
- Jede Lektion enthaelt Story, Lernziele, Erklaerung, Code, Aufgaben und Reflexion.
- Die fachliche Reihenfolge ist korrekt.
- Abstrakte Klassen stehen vor Interfaces.
- Methoden ueberladen wird korrekt dargestellt.
- Moodle-Aktivitaeten sind sauber spezifiziert.
- XP, Level, Badges und Zertifikat sind definiert.
- Das Abschlussprojekt integriert alle Kernkonzepte.
- Java-Codebeispiele sind verstaendlich und lauffaehig.
- Quizinhalte sind fuer Moodle weiterverarbeitbar.
- Die Story ist ueber den gesamten Kurs hinweg konsistent.
- Das Dokument liegt als sauberes Markdown vor.

---

## 23. Optionale Erweiterungen

Die LLM darf zusaetzlich folgende Erweiterungen vorsehen:

- Zwischenbosse oder Bosskaempfe nach mehreren Lektionen
- H5P-Interaktionen
- Sammelobjekte oder Inventarsysteme
- Zusatzquests fuer schnelle Lernende
- Diagnose-Checkpoints nach jeweils mehreren Lektionen
- Lehrerhinweise zur Differenzierung
- Exportierbare Uebersichten fuer XP und Fortschritt

---

## 24. Schlussfestlegung

Dieses Lastenheft definiert die Anforderungen an eine LLM zur Erstellung eines vollstaendigen, gamifizierten Java-OOP-Kurses fuer Moodle.

Der Kurs muss fachlich korrekt, didaktisch sinnvoll, motivierend gestaltet und technisch realistisch umsetzbar sein. Er soll Lernende Schritt fuer Schritt in die objektorientierte Programmierung einfuehren und dabei die Spielwelt OOPoria als motivierenden roten Faden nutzen.

**Leitidee:**  
TutHor rettet OOPoria, und die Lernenden lernen dabei objektorientiertes Denken in Java Schritt fuer Schritt, motivierend und praxisnah.
