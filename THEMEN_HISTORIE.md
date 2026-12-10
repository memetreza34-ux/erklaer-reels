# Themen-Historie

Diese Datei ist die verbindliche Themenliste für **alle Erklärformate in diesem Repository** — Reels und YouTube-Langvideos.

**Regel:** Vor jeder neuen Themenwahl diese Liste prüfen. Ein bereits verwendetes oder inhaltlich nahezu identisches Thema darf nicht erneut geplant werden. Geplante Themen sind ebenfalls reserviert, bis sie verworfen oder veröffentlicht werden.

Für YouTube ist diese Markdown-Datei **nicht mehr der einzige Schutz**. Vor dem Anlegen eines neuen Projekts muss zusätzlich der technische Themen-Editor laufen:

```bash
npm run topic:youtube -- --topic "NEUES THEMA"
```

Nur `THEMEN-EDITOR: FREI` / `APPROVED_NEW` erlaubt die Projekterstellung. `ÄHNLICH` und `DOPPELT` blockieren die automatische Erstellung. Der Editor prüft zusätzlich `config/youtube-topic-registry.json` und alle vorhandenen `youtube/**/99-technik/video.json`-Dateien. Dadurch bleibt ein vorhandenes Thema gesperrt, selbst wenn diese Historie versehentlich nicht aktualisiert wurde.

Für **neue Reels** und **YouTube-Langvideos** gilt ab 13.10.2026: Politik steht an erster Stelle. Aktuelle politische Themen, politische Bildung, Begriffe und ihr Ursprung, Ideologien, Staatssysteme, Geografie und Geopolitik sind zugelassen. Historische Ursprünge dürfen zur politischen Erklärung gehören; reine Geschichte ohne Politik-/Geografiebezug wird nicht autonom ausgewählt. Alte Projekte bleiben als Archiv und zum Duplikatschutz bestehen.

## Bereits verwendet

### Reels

- Warum haben Länder Grenzen?
- Sozialismus einfach erklärt
- Gruppendruck einfach erklärt
- Warum schließen Länder Bündnisse?
- Warum verfolgen dich peinliche Erinnerungen?
- Warum kann keine Weltkarte die Erde richtig zeigen?
- Warum folgen Menschen der Gruppe, obwohl sie falsch liegt?
- Warum bleibt negative Kritik länger hängen?
- USA-China-Taiwan-Konflikt einfach erklärt
- Hitzewellen in Europa: Warum werden sie immer schlimmer?
- Warum riecht Regen so besonders?
- Warum sehen wir den Mond am Tag?

## Geplant / reserviert

### Reels

- Donnerstag: Warum schieben wir Aufgaben auf?
- Freitag: Warum bekommen wir Gänsehaut?
- Montag, 07.09.2026: Warum werden Finger im Wasser runzlig?
- Dienstag, 08.09.2026: Warum ist Gähnen ansteckend?
- Mittwoch, 09.09.2026: Was ist Föderalismus?
- KW47 (16.11.–22.11.2026): Warum darf die Schweiz keine Waffen liefern? — Themen-Editor FREI, neues 9:16 Short fertiggestellt
- KW47 (16.11.–22.11.2026): Warum gehört die Antarktis keinem Land? — Themen-Editor FREI, neues 9:16 Short fertiggestellt
- KW50 (07.12.–13.12.2026): Warum hat die Türkei die Kontrolle über den Bosporus? — Themen-Editor FREI, neues 9:16 Short fertiggestellt

### YouTube

- KW36 (31.08.–06.09.2026): Warum hat ein Tag 24 Stunden – und nicht 10?
- KW39 (21.09.–27.09.2026): Warum ging das Römische Reich wirklich unter? — Golden-V2-Test, Phase 1 komplett
- KW39 (21.09.–27.09.2026): Warum gibt es Zeitzonen? — bestehendes 2-Minuten-V2-Projekt; bleibt für Duplicate-Schutz reserviert
- KW39 (21.09.–27.09.2026): Warum gibt es zwei Koreas? — Phase 1 komplett; bleibt für Duplicate-Schutz reserviert
- KW39 (21.09.–27.09.2026): Warum ist Kaliningrad von Russland getrennt? — Themen-Editor FREI, neues 2,5-Minuten-Projekt reserviert
- KW39 (21.09.–27.09.2026): Nationalismus: Wie funktioniert diese Ideologie? — Themen-Editor FREI, V5-Premium-Countryball-Projekt reserviert
- KW39 (21.09.–27.09.2026): Liberalismus: Freiheit, Rechte und Staat einfach erklärt — Themen-Editor FREI, Schema-11-Projekt mit Script Opening V1 reserviert
- KW39 (21.09.–27.09.2026): Konservatismus: Bewahren statt radikal verändern? — Themen-Editor FREI, neues 2-Minuten-Schema-12-Projekt reserviert
- KW39 (21.09.–27.09.2026): Anarchismus: Kann eine Gesellschaft ohne Staat funktionieren? — Themen-Editor FREI, neues 2-Minuten-Schema-13-Projekt mit Visual Flexibility V1 reserviert
- KW40 (28.09.–04.10.2026): Kalter Krieg: Wie aus Verbündeten Feinde wurden — Themen-Editor FREI, 6–7-Minuten-Schema-13-Projekt mit 74 Bildmomenten reserviert

- KW41 (05.10.–11.10.2026): Suezkanal: Wie ein Schiff den Welthandel ausbremste — neue reguläre 6–7-Minuten-Produktion, 67 Bilder, Script Quality V1

- KW42 (12.10.–18.10.2026): Straße von Hormus: Warum die Meerenge die Welt unter Druck setzt — neues Politik-/Geografie-Langvideo, Phase 1, 64 Bilder, Quellenstand 12.10.2026

- KW43 (19.10.–25.10.2026): UN-Veto: Wie ein Land einen Beschluss stoppen kann — Politik/Institutionen-Langvideo, Phase 1, 60 Bilder, Quellenstand 21.10.2026

- KW45 (02.11.–08.11.2026): Was bedeutet Souveränität? Wann ein Staat wirklich frei ist — Politik/Völkerrecht-Langvideo, Phase 1 mit vollautomatischer Stimmerstellung (stickman-user-clone)

## Duplicate-Regel

Nicht nur exakte Titel zählen als doppelt. Auch dieselbe Kernfrage mit anderer Formulierung ist gesperrt.

Beispiele:
- `Warum riecht Regen gut?` ist ein Duplikat von `Warum riecht Regen so besonders?`.
- `Wieso sieht man den Mond tagsüber?` ist ein Duplikat von `Warum sehen wir den Mond am Tag?`.
- `Wie wurde Korea geteilt?` ist ein Duplikat von `Warum gibt es zwei Koreas?`.

Die Sperre gilt formatübergreifend: Ein bereits verwendetes Reel-Thema wird nicht einfach als YouTube-Langvideo wiederholt und umgekehrt, außer der Nutzer hebt diese Regel ausdrücklich für ein konkretes Thema auf.

Für YouTube wird zusätzlich die Wochenzuordnung dokumentiert; die Produktionsordner liegen nach `youtube/<Woche>/<Thema>/`.
