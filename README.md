# Blaue Stunde – Weihnachten 2026 & Neujahr 2027

Eine interaktive digitale Grußkarte für unser Team: Ein winterlicher Bergsee bildet die Kulisse für einen leuchtenden Weihnachtsbaum aus blauen Kacheln der Projektwelle. Die Kacheln verwandeln sich zum Jahreswechsel in die Zahl **2027**. Ein integrierter Kurzfilm verbindet beide Motive, begleitet von optionaler, im Browser synthetisierter Musik.

Die Anwendung ist eine **Self-contained Single-File Web Application** mit eigener Canvas-2D-Rendering-Engine, prozeduralen Animationen und Web-Audio-Synthese. Sämtliche für die Karte benötigten Ressourcen sind in `index.html` eingebettet. Es gibt keine externen Bibliotheken, keinen Build-Prozess und kein Backend.

## Funktionsumfang

- Bis zum Jahreswechsel startet die Karte mit Weihnachten. Beim Öffnen ab dem 1. Januar 2027 erscheint zuerst die Jahreszahl. Maßgeblich ist die lokale Uhr des Geräts. Eine bereits geöffnete Karte läutet das neue Jahr automatisch ein. Beide Motive bleiben auswählbar.
- Feine Wolkenschleier ziehen durch das Mondlicht. Ein dünner Nebelstreifen liegt am fernen Ufer. Die Lämpchen am Baum pulsieren in unterschiedlichen Goldtönen. Das Projektlogo erscheint als Sternbild an wechselnden Stellen am Himmel.
- Baumstern, Lichterkette, Kachelkanten, Sternschnuppen, Feuerwerk und einzelne Wasserreflexe leuchten auf geeigneten HDR-Displays heller als normales Weiß. Auf anderen Displays geben farbige Lichthöfe und kontrastreiche Kanten den Lichtpunkten mehr Tiefe.
- Vor dem Jahreswechsel verlangsamt sich der Schnee, der Himmel wird dunkler und die Musik leiser. Zum Feuerwerk lichtet sich der Nebel. Der Himmel bleibt nachtblau, am Horizont schimmert etwas Gold. Die Feuerwerksblitze erhellen den Schnee auf Tannen und Berghängen.
- Über das Bergsymbol oder die Taste **K** lässt sich ein bildschirmfüllendes Winterpanorama ohne Schrift und Bedienelemente öffnen. Ein Klick, ein Tipp oder **Esc** führt zur Karte zurück.
- Die Anrede lässt sich über einen Link wie `#name=Thomas` personalisieren. Sie erscheint auch im PNG.
- Beim ersten Start mit Weihnachten schimmert das Logo kurz auf. Die Kacheln leuchten am Baum innerhalb von zwei Sekunden von unten nach oben auf. Die goldene Spirale folgt ihnen bis zur Baumspitze. Danach erscheint der Gruß. Bei reduzierter Bewegung ist die Karte sofort vollständig sichtbar. Ohne verfügbaren Sitzungsspeicher kann der Aufbau beim Neuladen erneut erscheinen.
- Beim Antippen des Logos zeichnen kleine blaue Kacheln eine feine Herzkontur. Ein goldener Lichtpunkt läuft auf beiden Seiten zur Spitze. Das Herz schimmert zum Abschied kurz in warmem Gold. Anschließend kehren die Kacheln zum vorherigen Motiv zurück.
- Wer das Logo länger gedrückt hält, sieht das Wort „Danke“ aus blauen Kacheln. Ein langer Druck auf den Weihnachtsstern schickt eine goldene Sternschnuppe über den See. Bei aktiviertem Ton erklingt dazu ein einzelner Glockenton.
- Die Fenster der Hütte flackern leicht. Ab und zu wird es in einem der Zimmer für einige Sekunden dunkler. Große Schneeflocken im Vordergrund fallen schneller als kleine in der Ferne. Einzelne Kristalle fangen kurz das Licht des Sterns und der Feuerwerke ein.
- Ein Tipp auf den See bewegt kurz die Spiegelung. Bei eingeschaltetem Ton erklingt dazu ein leises Ping.
- Nach acht Sekunden ohne Eingabe verschwinden die Bedienelemente. Eine Mausbewegung, ein Antippen oder eine Taste holt sie zurück. Das offene Downloadmenü und der sichtbare Tastaturfokus verhindern das Ausblenden.
- Der Stern an der Baumspitze löst einen Sternenregen aus. Bei reduzierter Bewegung leuchtet er kurz auf.
- Drei goldene Lichtimpulse begleiten den Wechsel ins neue Jahr. Eisblaues Feuerwerk öffnet sich in Blüten, goldene Funken fallen wie Weidenzweige oder rieseln in Kaskaden herab. Zur letzten großen Weide im Film erklingt ein Klavierakkord.
- Animierter Weihnachtsbaum mit räumlich projizierten Kacheln, goldener Lichterspirale, Stern und Schneefall
- Fließender, umkehrbarer Motivwechsel zwischen Weihnachten und Neujahr durch Particle Morphing
- Dynamische blaue Projektwelle, Wasserspiegelungen und prozedurales Feuerwerk
- Interaktion mit dem Motiv über Mausbewegungen und Klicks bzw. Antippen
- 20-sekündiger Echtzeit-Kurzfilm mit Pause, Zeitleiste und Abbruch
- Optionaler synthetischer Soundtrack und interaktive Klangakzente
- Beide Motive lassen sich als PNG in Full HD oder in 4K im Quer- und Hochformat speichern.
- Vollbildmodus, sofern vom Browser unterstützt
- Responsive Darstellung, Tastatursteuerung und Unterstützung reduzierter Bewegung
- Offline nutzbar durch direktes Öffnen der vollständigen HTML-Datei

## Schnellstart

### GitHub Pages

Die Anwendung kann unverändert als statische Website auf GitHub Pages veröffentlicht werden. Der Einstiegspunkt ist `index.html` im Repository-Stammverzeichnis. Eine zusätzliche Build-Konfiguration oder ein Paketmanager ist nicht erforderlich.

Die Open-Graph-Angaben verweisen auf [GitHub Pages](https://whustedt.github.io/blaue-stunde/) und `vorschau.jpg` (1200 × 630 Pixel). Das Bild zeigt die Karte ohne Bedienelemente. Beim Umzug auf eine eigene Domain müssen `og:url` und `og:image` angepasst werden. Die Vorschau wird von den jeweiligen Diensten abgerufen und kann zwischengespeichert werden.

### Persönlicher Gruß

Ein Link wie [Für Thomas](https://whustedt.github.io/blaue-stunde/#name=Thomas) ersetzt „Für unser Team“ durch „Für Thomas“ und verwendet im Weihnachtsgruß die Einzahl. Für Leerzeichen kann man `%20` verwenden. Die Karte akzeptiert Namen mit bis zu 32 Zeichen, darunter Buchstaben mit Akzenten, Leerzeichen, Bindestriche, Punkte und Apostrophe. Bei fehlender oder ungültiger Angabe bleibt der Teamgruß erhalten. Zum Zurücksetzen den Teil ab `#` entfernen.

Der Browser sendet das URL-Fragment beim Seitenabruf nicht an GitHub Pages. Der Name bleibt im Link, im Browserverlauf und auf dem exportierten Bild sichtbar. Die Karte speichert ihn nicht separat. Die gemeinsame Linkvorschau bleibt unverändert.

### Winterpanorama

Das Bergsymbol oder **K** blendet zur Landschaft über. Der See füllt auch im Hochformat die verfügbare Fläche. Für eine Präsentation kann man vorher Vollbild und Ton einschalten. Das Panorama übernimmt die Toneinstellung. **M** schaltet den Ton im Panorama um. Mit einem Klick, einem Tipp, **K** oder **Esc** kehrt man zur Grußkarte zurück.

### Lokale Ausführung

Die Datei `index.html` herunterladen oder das Repository klonen und die Datei in einem aktuellen Browser öffnen. Eine Internetverbindung ist nach dem Herunterladen nicht notwendig. Alternativ lässt sich die Seite mit einem lokalen statischen Webserver ausliefern, z. B. über `python -m http.server 8000` und `http://localhost:8000/`.

Die Audiosynthese startet erst beim Einschalten des Tons. Verfügbarkeit von Vollbild und Download hängt von den Berechtigungen und Fähigkeiten des jeweiligen Browsers ab.

## Repository-Struktur

```text
.
├── index.html    # Vollständige Anwendung inklusive Medien und Schriftarten
├── vorschau.jpg  # Linkvorschau
├── tests/        # Chromium-Tests mit Playwright
├── .github/workflows/card.yml
└── README.md     # Projektbeschreibung und technische Dokumentation
```

Das Single-File-Konzept ist beabsichtigt: Die Karte lässt sich ohne zusätzliche Dateien archivieren, weitergeben und lokal ausführen. Die README ist für die Ausführung nicht erforderlich.

## Browserprüfungen

GitHub Actions prüft Pull Requests und Änderungen auf `main` in Chromium. Die Tests simulieren Desktop und Smartphone und prüfen unter anderem den Jahreswechsel, den PNG-Download, das Spulen im Film, die Sternschnuppen, die Herzkontur und die Spiegelung. Weitere Tests simulieren Mitternacht im geöffneten Tab und während der Filmpause, kontrollieren die Anrede im PNG, die Lichtreflexe auf Tannen, das Panorama und den musikalischen Ausklang. Am See prüfen sie die Reichweite und das Abklingen der Welle sowie Tonhöhe, Pegel und Stummschaltung des Pings.

Weitere Tests prüfen das Abbrechen und Auslösen der langen Gesten, beide 4K-Formate mit persönlicher Anrede, die stufenweise Rückkehr zur vollen Auflösung und die Reproduzierbarkeit der Feuerwerke beim Spulen. Ein Offline-Audiotest misst die Einsätze im Schlussakkord und den Pegel nach dem Film.

Der WebGPU-Test verwendet eine virtuelle GPU und zeichnet mit dem Shader der Karte in eine auslesbare 16-Bit-Textur. Er prüft Werte oberhalb von SDR-Weiß, transparente Bildbereiche, das Spulen und den Ausfall der GPU. Die tatsächliche Leuchtdichte lässt sich nur an einem HDR-Bildschirm beurteilen.

Das Artefakt `kartenvergleich` enthält die spielbare `index.html` sowie Screenshots unter `tests/screenshots/`. Bei Pull Requests kommen Vergleichsbilder der Ausgangsfassung dazu. Zum Ausprobieren das ZIP entpacken, die HTML-Datei im Browser öffnen, den Ton einschalten und auf den See tippen.

Für einen lokalen Test mit Node.js 22 die folgenden Befehle im Repository ausführen.

```sh
cd tests
npm ci --ignore-scripts
npx playwright install chromium
npm test
```

## Technologie-Stack

| Technologie | Einsatz |
| --- | --- |
| HTML5 | Semantische Struktur, Steuerelemente, Canvas-Zeichenflächen |
| CSS | Responsives Layout, Typografie, Farbverläufe, Glassmorphism, Übergänge |
| Vanilla JavaScript | Anwendungszustand, Rendering, Timeline, Interaktionen |
| Canvas 2D API | Prozedurale Grafik, Pseudo-3D, Partikel, Spiegelung, PNG-Export |
| WebGPU und WGSL | Optionale HDR-Lichtspitzen |
| Web Audio API | Additive Klangsynthese mit Oszillatoren und Gain-Hüllkurven |
| SVG | Favicon und skalierbare UI-Icons |
| Data-URLs / Base64 | Einbettung von Bildern und WOFF-Schriftarten |
| `requestAnimationFrame()` | Zeitbasierte Rendering-Schleife |
| `ResizeObserver`, `matchMedia()` | Layoutanpassung und Bewegungspräferenzen |
| Fullscreen API | Optionaler Vollbildmodus |
| Blob / Object URLs | Lokaler Bildexport ohne Server |
| ARIA / Content Security Policy | Zugänglichkeit und Einschränkung von Ressourcen |

Die räumliche Optik entsteht durch mathematische Projektion auf eine 2D-Zeichenfläche. Die Karte verwendet keine externen Frameworks.

## Architektur

```mermaid
flowchart TD
    A["index.html"] --> B["HTML und CSS: Benutzeroberfläche"]
    A --> C["Eingebettete Bilder und Fonts"]
    A --> D["JavaScript: card-engine"]
    B --> E["DOM-Ereignisse und Eingaben"]
    E --> F["Anwendungszustand und Film-Timeline"]
    D --> F
    C --> G["Canvas-2D-Renderer"]
    F --> G
    F --> H["Web Audio API"]
    G --> I["Hintergrund, Szene und Logo"]
    G --> J["PNG-Export"]
    G --> K["Optionale HDR-Lichtspitzen mit WebGPU"]
```

### Aufbau der `index.html`

Die JavaScript-Logik ist in einer Immediately Invoked Function Expression (IIFE) mit `'use strict'` gekapselt. Es gibt keine separaten JavaScript-Module; die Komponenten sind als Funktionen und Datenstrukturen innerhalb dieses Scripts organisiert.

| Bereich | Inhalt |
| --- | --- |
| Dokumentkopf | Metadaten, CSP, Favicon |
| Stylesheet | Fonts, Layout, UI, Media Queries |
| HTML-Oberfläche und Medien | Eingebettete Bilder, Canvas, Navigation, Text, Filmsteuerung |
| Lizenzhinweise | SIL Open Font License |
| Grafikgrundlagen | Mathematik, Zufall, Sprite-Caches |
| Logo, Stern, Layout | Bildaufbereitung, Projektion, Hintergrund |
| Geometrie und Partikeldaten | Ziffernraster, Kacheln, Partikel, Ausgangskoordinaten |
| Animationseffekte | Spirale, Schnee, Welle, Morphing, Feuerwerk, Reflexion |
| Rendering | Zentrale Zeichenfunktion `draw()` |
| Zustände und Interaktion | Animation, Texte, Film, Eingabeereignisse |
| Menü, Vollbild und Export | Download und Browserintegration |
| Audio | Notensequenz und Synthese |
| Initialisierung | Bilddekodierung, Observer und Animationsstart |

## Grafik-Engine

### Layered Rendering

Die Karte kombiniert eine HTML-Oberfläche mit drei Canvas-Elementen und einer optionalen HDR-Ebene.

| Ebene | Aufgabe |
| --- | --- |
| `#night` | Statischer Hintergrund: Bergsee, Farbstimmung und Leuchthöfe |
| `#scene` | Dynamische Szene: Baum, Welle, Zahl 2027, Schnee, Feuerwerk und Reflexion |
| `#hdr` | Optionale transparente WebGPU-Ebene für die hellsten Lichtpunkte |
| `#logo` | Aus der eingebetteten Logovorlage freigestelltes Projektlogo |
| HTML/CSS | Texte, Navigation, Aktionsbuttons und Filmsteuerung |

Der Hintergrund wird in `bg()` bei Initialisierung und Größenänderungen gezeichnet. `draw()` rendert die dynamische Szene anhand von Layout, Animationszeit und Motivfortschritt. Zusätzliche, nicht im DOM eingebundene Canvas-Flächen dienen als Sprite-Caches und Reflexionspuffer.

### Licht über dem Bergsee

`veil()` berechnet zwei transparente Texturen aus mehreren Schichten geglätteten Rauschens. `atmosphere()` versetzt diese Texturen langsam gegeneinander. Sie bilden hohe Wolkenschleier und flache Nebelbänke am Ufer. Für das Winterpanorama passt die Karte den Bildausschnitt an die Fenstergröße an und behält die Hütte im Blick.

`snowMask()` ermittelt beim Laden helle Schneeflächen aus dem eingebetteten Bergbild. Die Lichtimpulse und das Feuerwerk verwenden dieselben Startzeiten und Abstände. Auch ein goldener Klickblitz erhellt den Schnee. Beim Spulen bleiben Farbe, Licht und Schneefall an die Filmposition gebunden.

### Projektlogo als Sternbild

`readStars()` liest beim Laden die freigestellte Logovorlage aus. Die Mittelpunkte der farbigen Kacheln bestimmen die Positionen der Sterne. Am schmalen Ende der Welle liegen die Kacheln so dicht, dass die Karte dort die Mittellinie abtastet. Beim Zeichnen bleiben die Proportionen des Logos erhalten.

Auf der animierten Karte und im Winterpanorama erscheint das Sternbild nach 16 Sekunden und danach alle 49 Sekunden für jeweils neun Sekunden. Die erste Position ist zufällig. Bei jedem weiteren Auftritt wechselt das Sternbild die Himmelsseite. Im Film bleibt die Position beim Spulen erhalten und ändert sich beim nächsten Abspielen.

### Pseudo-3D-Weihnachtsbaum

Der Baum besteht aus Kacheln auf 30 horizontalen Ringen. Der Radius nimmt nach unten zu. Zylindrische Koordinaten, zeitabhängige Sinus- und Kosinusfunktionen sowie eine tiefenabhängige Skalierung und Zeichenreihenfolge simulieren die räumliche Rotation. Die Kacheln werden nicht durch eine 3D-Engine erzeugt, sondern als vorberechnete 2D-Sprites mit unterschiedlichen Farben, Transparenzen und Verzerrungen gerendert.

Für den Glaseffekt verschiebt `tileField()` einen schmalen diagonalen Lichtstreifen innerhalb der Kacheln. Am Baum hängt seine Position vom Drehwinkel ab, bei der Jahreszahl von der Lage der Kachel und der Filmzeit.

Die goldene Lichterspirale um den Baum umfasst ungefähr 4,34 Windungen. 146 Lämpchen haben feste Positionen auf der Spirale und eigene Helligkeitsverläufe. `lights()` wird sowohl vor als auch nach `tileField()` aufgerufen, sodass Lichtpunkte und Linien räumlich hinter bzw. vor den Kacheln erscheinen. `star()` ergänzt die Baumspitze um pulsierende Leuchthöfe und radiale Lichtstrahlen.

### Particle Morphing: Weihnachten → 2027

Die Ziffern 2, 0 und 7 sind in `glyphs` als 10 × 16 große binäre Raster definiert. Aus den gesetzten Rasterpunkten entstehen Zielkoordinaten für die Kacheln. `tileField()` interpoliert die Ausgangspositionen des Baums zu diesen Zielpositionen; individuelle Verzögerungen und bogenförmige Flugbahnen sorgen für einen organischen Übergang. Überschüssige Kacheln verblassen.

Die mathematischen Grundfunktionen lauten:

```js
const clamp = t => Math.max(0, Math.min(1, t));
const mix = (a, b, t) => a + (b - a) * t;
const sm = t => clamp(t)**2 * (3 - 2*clamp(t));
```

`mix()` übernimmt die lineare Interpolation, während `sm()` (Smoothstep) den zeitlichen Verlauf glättet. `ramp()` wendet diese Glättung auf beliebige Zeitintervalle an. Der interaktive Motivwechsel dauert regulär 2,65 Sekunden. Bei aktivierter Bewegungsreduktion erfolgt er unmittelbar.

Auch die Buchstaben in `lettering` bestehen aus Kacheln. Ein langer Druck auf das Logo lässt das aktuelle Motiv für vier Sekunden in den Schriftzug übergehen und wieder zurückkehren. Bei reduzierter Bewegung erscheint ein Standbild für 2,6 Sekunden. Dieselbe Zeit gilt für den Wunschstern.

### Partikelsysteme und prozedurale Effekte

Die Ausgangsverteilungen entstehen über einen Xorshift-Pseudozufallsgenerator mit dem festen Startwert `3523`. Dadurch ist die initiale Szenengeometrie bei erneutem Laden reproduzierbar. Für die Sternschnuppen wird bei jedem Seitenaufruf ein eigener Zufallswert gewählt. `shootingStar()` berechnet daraus und aus der Zeit die Richtung, Höhe, Länge und Dauer jeder Bahn. Beim Spulen im Kurzfilm bleibt ihre Position zum selben Zeitpunkt erhalten.

| Datenstruktur | Anzahl | Zweck |
| --- | ---: | --- |
| `specks` | 1.720 | Lichtstaub und Glitzern am Baum |
| `glitter` | 1.160 | Goldene Lichtpartikel entlang der Spirale |
| `snow` | 295 | Schneefall |
| `dashes` | 690 | Wiederverwendete Licht-, Wellen- und Übergangspartikel |
| `sparks` | 156 | Partikelvorlage für Feuerwerk |

Die 4.021 Einträge sind vorberechnete Partikelgruppen, nicht die Zahl gleichzeitig sichtbarer Objekte. Baumkacheln und weitere Lichtpunkte kommen hinzu.

- `flurry()`: zeitabhängige Schneepositionen mit unterschiedlichen Geschwindigkeiten, Größen und Helligkeiten.
- `wave()`: mehrschichtige Lichtwelle aus mathematischen Kurven, Partikeln und verzerrten Kacheln.
- `firework()` berechnet die Flugbahnen aus gebremster Ausbreitung und Schwerkraft. Weiden, Sternblüten und Kaskaden haben jeweils eigene Richtungen, Leuchtzeiten und Fallgeschwindigkeiten. Die Lichtpunkte gehen beim Sinken in orangefarbene Glut über.
- `fest()`: zeitversetzte Feuerwerkseffekte für das Neujahrsmotiv. Jeder Feuerwerkskörper hat seinen eigenen Rhythmus und klingt vollständig aus, bevor er wieder erscheint.
- Klicks in den Himmel erzeugen bis zu sechs zusätzliche, kurzlebige Feuerwerksereignisse. Mausbewegungen beeinflussen die Kacheln lokal.

### Licht und Compositing

Für häufig genutzte Effekte werden jeweils acht Farbvarianten vorberechnet:

| Cache | Größe | Funktion |
| --- | --- | --- |
| `fog` | 112 × 112 px | Radiale Leuchthöfe |
| `lamps` | 72 × 72 px | Lichtpunkte |
| `radiance` | 96 × 96 px | Heller Kern mit farbigem innerem und weichem äußerem Leuchthof |
| `tiles` | 80 × 80 px | Kacheln mit Farbverläufen und Konturen |

Über `drawImage()` werden die Sprites wiederverwendet. `globalCompositeOperation = 'lighter'` ermöglicht additive Lichtüberlagerung und eine Bloom-ähnliche Optik ohne Shader. `globalAlpha` steuert die Transparenz.

### HDR-Lichtspitzen

Die Karte zeichnet das vollständige Motiv einschließlich der Lichthöfe mit Canvas 2D. Meldet der Browser `(dynamic-range: high)`, prüft `updateHDR()` zusätzlich die Verfügbarkeit von WebGPU und erweitertem Tone Mapping. Bei Erfolg zeichnet ein WGSL-Shader die hellsten Lichtkerne in eine transparente `rgba16float`-Ebene mit `toneMapping.mode` auf `extended`. Die Positionen stammen aus denselben Koordinaten und Transformationen wie die normalen Lichtquellen. Die Ebene übernimmt auch die Kamerafahrt im Film. Schrift, Hintergrund und Steuerelemente bleiben unverändert.

Beim Wechsel des Displays prüft die Karte den Dynamikumfang erneut. Bei fehlender Unterstützung, Geräteverlust oder anhaltend niedriger Bildrate bleibt die normale Darstellung aktiv. PNG-Dateien und die Vergleichsbilder der Tests zeigen die SDR-Version.

Zum Prüfen auf einem HDR-Gerät die Karte über GitHub Pages öffnen und HDR im Betriebssystem aktivieren. Baumstern und Feuerwerk bei etwa 13,35 Sekunden im Film eignen sich für den Vergleich mit der weißen Schrift. In den Entwicklertools zeigt ein zusätzliches Canvas mit der ID `hdr` die aktive HDR-Ausgabe an. Wie hell die Lichtspitzen tatsächlich erscheinen, hängt vom Display, der Helligkeitseinstellung und dem Browser ab.

### Dynamische Wasserspiegelung

`reflect()` kopiert den Bereich oberhalb der Wasserlinie einschließlich der per Klick ausgelösten Blitze in den 620 × 140 Pixel großen Puffer `mirror`. Die Bildinformation wird anschließend in horizontalen, vertikal gespiegelten bzw. neu abgetasteten Streifen unterhalb der Wasserlinie gerendert. Zeitabhängige horizontale Verschiebungen und eine abnehmende Deckkraft simulieren Wasserbewegungen (Scanline Distortion). Direkt unter einem Klickblitz verstärken kurze Lichtstreifen in der Farbe des Blitzes den Reflex auf den Wellen.

`lightSources()` liefert Position, Reichweite, Farbe und Helligkeit der aktiven Lichtquellen für Schnee und Wasser. `waterTrail()` verteilt schmale horizontale Reflexe entlang einer senkrechten Spur. Die Wellen unterbrechen die Spur und verschieben sie seitlich.

Beim Antippen des Sees liest `ripple()` einen Ausschnitt von Hintergrund und Spiegelung in einen Puffer von 192 × 68 Pixeln. Ein flacher Wellenkamm verschiebt die Spiegelung leicht. Der Effekt klingt nach 1,2 Sekunden ab. Bei mehreren Tipps sind höchstens zwei Wellen gleichzeitig sichtbar.

## Film und Zustandsverwaltung

Für den Jahreswechsel prüft `checkMidnight()` die lokale Gerätezeit bis zum 1. Januar 2027. Bei sichtbarer Karte beginnt der Wechsel um Mitternacht. War der Tab im Hintergrund oder das Gerät im Ruhezustand, wird der Wechsel bei der Rückkehr nachgeholt. Ein laufender oder pausierter Film behält Vorrang. Nach Filmende oder Abbruch wird der Wechsel nachgeholt. Im Winterpanorama wechseln die Farben und das Feuerwerk leuchtet einmal auf. Bei reduzierter Bewegung erfolgt der Motivwechsel direkt.

Im Kurzfilm fährt die Kamera langsam auf das Motiv zu und wieder zurück. Vordergrund und Hintergrund bewegen sich unterschiedlich stark um einen gemeinsamen Punkt an der Wasserlinie. Die Bedienelemente und der Text bleiben stehen. Bei reduzierter Bewegung entfällt die Kamerafahrt. Die zentrale Funktion `showFrame()` berechnet aus der aktuellen Filmposition die Parameter `opening` und `phase` sowie die Deckkraft der Texte und des Logos.

| Zeit | Phase |
| --- | --- |
| 0–1,38 s | Titelfolie |
| 1,38–5,64 s | Aufbau des Weihnachtsbaums aus der Titelfolie |
| 4,22–5,60 s | Einblendung von Logo und Grußtext |
| 5,64–9,30 s | Weihnachtsmotiv |
| 9,30–10,30 s | Licht und Musik werden gedämpft, der Schnee fällt langsamer |
| 10,30–13,55 s | Die Zahl 2027 entsteht. Bei 10,86, 11,68 und 12,52 Sekunden treffen die Lichtimpulse auf die Klaviernoten. |
| 13,55–16,65 s | Neujahrsmotiv mit Feuerwerk |
| 16,65–20 s | Die letzte goldene Weide öffnet sich zum Schlussakkord. Die Musik klingt aus, Wind und See bleiben hörbar. |
| Filmende | Rückkehr zur interaktiven Neujahrskarte |

Die erste Transformation verwendet feste Ausgangspunkte (`anchors`) aus der Titelfolie. Die Timeline kann pausiert und per Schieberegler in Schritten von 0,05 Sekunden angesteuert werden.

| Zustandsvariable | Bedeutung |
| --- | --- |
| `phase` | Motivfortschritt von 0 (Weihnachten) bis 1 (Neujahr) |
| `destination`, `from` | Ziel- und Ausgangszustand des Motivwechsels |
| `opening` | Fortschritt der Eröffnungsanimation |
| `film`, `position`, `paused` | Film-Modus, Zeitposition und Pause |
| `time` | Laufende Animationszeit |
| `hasSound` | Audio aktiviert/deaktiviert |
| `pointer`, `clicks` | Mausposition und interaktive Feuerwerksereignisse |

`advance()` verwaltet die Zeit, `showFrame()` übersetzt den Zustand in Rendering-Parameter und DOM-Updates, `draw()` zeichnet die dynamische Szene. `textFor()` wechselt die sichtbaren Texte und die zugängliche Beschreibung des Motivs.

## Audio-Engine

Die Musik wird über die native Web Audio API erzeugt. Eine Notenliste (`notes`) enthält 28 Einträge im Format `[Startzeit, MIDI-Note, Spitzenlautstärke, Dauer]`. Die MIDI-Notennummer wird in Hertz umgerechnet:

```js
const hz = 440 * Math.pow(2, (note - 69) / 12);
```

`ping()` erzeugt pro Note vier Sinus-Oszillatoren mit Frequenzmultiplikatoren von 1, 2,001, 3,013 und 5,020. Unterschiedliche Lautstärken und exponentielle Gain-Hüllkurven erzeugen einen weichen, spieluhrartigen Klang. Die Tonfolge ist im Quellcode als eigenes Musikmotiv beschrieben. Eine externe Audioaufnahme ist nicht nötig.

`score()` plant die Noten relativ zur Filmposition oder wiederholt das Motiv im Kartenmodus alle 20 Sekunden. `accent()` erzeugt zusätzliche kurze Tonfolgen beim Motivwechsel. `silence()` blendet die Audioausgabe aus und entfernt den alten Master-Gain-Knoten.

Die Musik läuft über einen eigenen Gain-Knoten. `filmMix()` berechnet beim Start und nach dem Spulen den passenden Pegel und plant die Übergänge. Beim regulären Filmende bleiben Wind und Wasser hörbar. Ein neuer Motivwechsel, das Öffnen des Panoramas oder das erneute Einschalten des Tons startet die Musik wieder. Beim manuellen Filmabbruch kehrt die Karte sofort zur normalen Musik zurück.

Bei eingeschaltetem Ton gibt der AudioContext den Takt vor. Der interaktive Motivwechsel endet nach 2,65 Sekunden, die Verwandlung im Film bei 13,55 Sekunden. Ab 16,65 Sekunden erklingt ein gebrochener D-Dur-Akkord mit zusätzlicher None. Beim Spulen in den Ausklang berücksichtigt `ping()` die bereits verstrichene Zeit jeder Stimme.

`landscape()` erzeugt leisen Wind und Wasserrauschen aus zwei unterschiedlich gefilterten und modulierten Frequenzbändern. Für entfernte Glocken verwendet `ping()` fünf leicht unharmonische Teiltöne. Die Karte startet stumm.

`ping()` spielt beim Tippen auf den See einen einzelnen leisen Sinuston bei 880 Hz. Er klingt weich aus. Zwischen zwei Tönen liegen mindestens 180 Millisekunden, damit sich bei schnellen Tipps keine lauten Klänge aufbauen.

## Responsive Design und Performance

Die Oberfläche verwendet CSS Custom Properties, Flexbox, Grid, `clamp()`, Viewport-Einheiten, Media Queries und Safe-Area-Inset-Werte. Im breiten Layout steht der Grußtext links und das Motiv rechts; im Hochformat wird das Motiv oberhalb des zentrierten Textes positioniert. `layout()` berechnet den grafischen Mittelpunkt, die Wasserlinie, den Skalierungsfaktor und die Canvas-Auflösung passend zur Ansicht.

Wesentliche Optimierungen:

- Statische und dynamische Canvas-Ebenen werden getrennt gezeichnet.
- Vorberechnete Sprites und Partikeldaten reduzieren die pro Frame erforderliche Arbeit.
- Sehr schwach sichtbare Elemente werden teilweise übersprungen (Alpha-Culling).
- `requestAnimationFrame()` steuert den Renderzyklus. Im ruhigen Betrieb gilt ein Mindestintervall von 29 ms. Bei bewegungsreichen Effekten wie dem Aufbau, dem Motivwechsel oder Wasserwellen sinkt es auf 15 ms.
- Bei anhaltend langsamen Bildfolgen senkt `adaptQuality()` das Zielbudget nach zwölf langsamen Frames auf 1,5 Millionen Pixel. Schnellere Frames reduzieren den Zähler. Die Mindestintervalle steigen auf 45 bzw. 29 ms. Spirale, Glitzer, Staub und Spiegelung werden gröber abgetastet. HDR und die beweglichen Glasreflexe pausieren.
- Nach jeweils drei stabilen Sekunden steigt das Zielbudget zunächst auf 2,25 und dann auf 3,3 Millionen Pixel. Schon beim ersten Schritt kehren die Details zurück und die Karte prüft die HDR-Unterstützung erneut. Der PNG-Export verwendet immer die volle Detailstufe.
- Bei pausiertem Film, verborgenem Tab und im statischen Kartenmodus ruht die Animationsschleife.
- Die Canvas-Skalierung berücksichtigt `devicePixelRatio`, eine Obergrenze von 2,1 und ein Pixelbudget von ungefähr 3,3 Millionen Pixeln pro Haupt-Canvas. Die Mindestskalierung von 0,76 kann bei sehr großen Ansichten zu einer Überschreitung dieses Zielbudgets führen.
- Ein kleiner Reflexionspuffer reduziert den Rechenaufwand für die Spiegelung.
- Bei ausgeblendetem Browser-Tab wird ein laufender Film pausiert und aktiviertes Audio suspendiert.

Die genannten Werte sind Implementierungsparameter, keine gemessenen Performance-Benchmarks.

## Eingebettete Ressourcen

Die dokumentierte `index.html` umfasst rund 2,97 MB (dezimal). Der überwiegende Teil besteht aus Base64-kodierten Medien und Schriftarten. Die Base64-Darstellung erhöht den Platzbedarf binärer Ressourcen um ungefähr ein Drittel.

| Ressource | Format | Auflösung | Binärgröße vor Base64 |
| --- | --- | --- | ---: |
| `lake` | PNG | 1672 × 941 | 1.696 KB |
| `slide` | WebP | 1536 × 864 | 34 KB |
| `original` | WebP | 1536 × 1024 | 26 KB |
| Noscript-Ersatzbild | WebP | 1920 × 1080 | 289 KB |
| Vier eingebettete Fonts | WOFF | – | 128 KB |

Das Hintergrundbild allein beansprucht kodiert rund 2,26 MB bzw. 76 % der HTML-Datei. HTML, CSS, JavaScript und sonstige Inhalte belegen ohne die Base64-Daten rund 70 KB.

Typografie: **Cormorant Garamond** (Regular, Italic) für die Überschriften und **DM Sans** (Regular, Bold) für Fließtext und Bedienelemente. Das Logo wird in `logo()` aus der eingebetteten Vorlage ausgeschnitten, per Pixelverarbeitung farblich angepasst und freigestellt.

## PNG-Export

Unter **Karte speichern** stehen für beide Motive drei Größen zur Wahl. Die persönliche Anrede bleibt erhalten.

| Auswahl | Pixel | Beispiel |
| --- | --- | --- |
| Aktuelles Motiv · Full HD | 1920 × 1080 | `Weihnachten-2026.png` |
| 4K · Querformat | 3840 × 2160 | `Neujahr-2027-4K.png` |
| 4K · Hochformat | 2160 × 3840 | `Weihnachten-2026-4K-Hochformat.png` |

`exportCard()` zeichnet das gewählte Motiv direkt in der Zielauflösung. Im Hochformat stehen Logo, Motiv, persönliche Anrede und Gruß untereinander. Die Höhen und Größen richten sich nach dem Ausgabeformat. Der Export verwendet einen festen Zeitpunkt je Motiv und blendet Bedienelemente sowie interaktive Effekte aus. Der Hintergrund stammt in allen Größen aus dem eingebetteten Bergfoto mit 1672 × 941 Pixeln.

`canvas.toBlob()` erzeugt die PNG-Datei lokal. Ein temporärer Download-Link speichert sie auf dem Gerät.

## Bedienung und Zugänglichkeit

| Eingabe | Funktion |
| --- | --- |
| Motivwechsel-Button | Zwischen Weihnachten und 2027 wechseln |
| Pfeiltaste links / rechts | Weihnachts- bzw. Neujahrsmotiv auswählen (außerhalb des Films) |
| Film abspielen | 20-Sekunden-Timeline starten |
| Leertaste | Im Film pausieren oder fortsetzen, sofern der Fokus dies zulässt |
| Bergsymbol oder K | Zwischen Winterpanorama und Karte wechseln |
| M im Winterpanorama | Ton ein- oder ausschalten |
| Escape | Download-Menü, Film oder Winterpanorama schließen |
| Ton an / aus | Musik und Klangakzente aktivieren/deaktivieren |
| Stern anklicken, antippen oder per Enter/Leertaste aktivieren | Sternenregen oder einen ruhigen Lichtschein auslösen |
| Projektlogo anklicken, antippen oder per Enter/Leertaste aktivieren | Herz aus Kacheln zeigen, bei reduzierter Bewegung als Standbild |
| Stern mindestens 720 ms gedrückt halten | Goldene Wunschsternschnuppe mit optionalem Glockenton |
| Projektlogo mindestens 720 ms gedrückt halten | „Danke“ aus Kacheln |
| Maus über die Projektwelle bewegen oder die Welle antippen | Goldenen Lichtimpuls entlang der Welle auslösen |
| See antippen | Die Spiegelung kurz bewegen und bei aktiviertem Ton ein leises Ping auslösen. Bei reduzierter Bewegung bleibt das Wasser ruhig. |
| Himmel antippen | Zusätzliches Feuerwerk im normalen Kartenmodus |

Beide langen Gesten funktionieren mit der Maus, per Touch oder mit gedrückter Leertaste bei fokussiertem Element. Vor dem Auslösen bricht eine Bewegung um mehr als zwölf Pixel die Geste ab.

Weitere Maßnahmen: semantische HTML-Elemente, ARIA-Labels, Live-Regionen, sichtbarer Tastaturfokus und eine statische Ersatzgrafik bei deaktiviertem JavaScript. `prefers-reduced-motion` unterbindet CSS-Animationen und reduziert die fortlaufenden Bewegungen im Kartenmodus; ein bewusst gestarteter Film bleibt animiert.

## Sicherheit und Datenschutz

Die Content Security Policy schränkt das Laden von Ressourcen ein:

```text
default-src 'none'; img-src data: blob:; style-src 'unsafe-inline';
font-src data:; script-src 'unsafe-inline'; base-uri 'none'
```

Inline-CSS und Inline-JavaScript bleiben aufgrund der Single-File-Architektur erlaubt. Für den einmaligen Aufbau speichert die Karte im Tab nur die Markierung `blaue-stunde-2026` in `sessionStorage`. Die Anwendung selbst enthält keine Tracking-Skripte, Cookies, Datenbankverbindungen oder Netzwerk-API-Aufrufe. Bei einem Aufruf über GitHub Pages gelten zusätzlich die üblichen Datenschutz- und Protokollierungsbedingungen des Hosting-Anbieters. Die lokale Ausführung benötigt keinen Netzwerkzugriff.

## Wartung und Erweiterungsmöglichkeiten

| Gewünschte Änderung | Ansatzpunkt in `index.html` |
| --- | --- |
| Grußtexte und Datumsangaben | HTML-Startzustand, `messages`, `textFor()`, Exportbeschriftung |
| Farben und Typografie | CSS `:root`, `@font-face`, `rgb`, Sprite-Farbverläufe |
| Baumform und Kacheln | `facets`, `tileField()`, Ringgeometrie |
| Jahreszahl | `glyphs`, `numerals`, Zielkoordinaten und zugehörige Texte |
| Filmlänge und Dramaturgie | `DURATION`, `showFrame()`, Zeitleiste, Audio-Timing |
| Musik | `notes`, `ping()`, `score()`, `accent()` |
| Hintergrund und Logo | Eingebettete Bilder, `bg()`, `logo()` |

Mögliche Weiterentwicklungen sind die Komprimierung des Hintergrundbildes, eine modulare Entwicklungsstruktur mit anschließendem Single-File-Bundling, robustere Fehlerbehandlung bei der Bilddekodierung oder ein echter Videoexport mittels `captureStream()` und MediaRecorder. Der bereits vorbereitete Menüpunkt für den HTML-Download ist im aktuellen Stand deaktiviert (`sourcePage` ist leer; kein Download-Handler implementiert). Die Datei kann dennoch direkt aus dem Repository heruntergeladen werden.

## Lizenzen und Hinweise

Die eingebetteten Schriftarten Cormorant Garamond und DM Sans stehen unter der SIL Open Font License 1.1. Die entsprechenden Copyright- und Lizenztexte sind bereits vollständig in `index.html` enthalten und sollten bei Weitergabe erhalten bleiben.

Für den Anwendungscode, die Bildressourcen und das Projektlogo wird durch diese Dokumentation keine zusätzliche Lizenz oder Nutzungsfreigabe erteilt. Eine separate Projektlizenz sollte nur nach Klärung der jeweiligen Rechte hinzugefügt werden.

---

Technischer Stand für Weihnachten 2026 und Neujahr 2027. Die Chromium-Tests decken weder andere Browser-Engines noch eine formale Prüfung der Barrierefreiheit ab.
