# Level Up Life – Game Design

## Leitidee
Level Up Life ist im Kern eine Fitness- und Gesundheits-App. Anime-RPG-Mechaniken motivieren und visualisieren echte Fortschritte, ersetzen aber niemals Training, Ernährung, Schlaf, Erholung und persönliche Ziele.

## Grundprinzipien
- Kostenloses persönliches Projekt ohne Werbung, In-App-Käufe oder kostenpflichtige KI-API.
- Mobile-first, für iPhone und Safari optimiert.
- Fitnessdaten bleiben lokal auf dem Gerät; GitHub enthält nur Quellcode und öffentliche Assets.
- Backup- und Wiederherstellungsfunktion vor größeren Erweiterungen.
- Ruhetage werden nicht bestraft. Keine Belohnungssysteme, die Übertraining oder ungesunde Gewichtsabnahme fördern.
- Körpergewicht ist nur ein Messwert; Kraft, Ausdauer, Wohlbefinden und Muskelentwicklung zählen ebenfalls.

## Fitness
- Frei konfigurierbare Trainingstage pro Woche.
- Trainingsprotokoll mit Muskelgruppen, Übungen, Sätzen, Wiederholungen, Gewichten und Dauer.
- Schlaf, Schritte, Körpergewicht, optionale Maße und Fortschrittsfotos.
- Langfristige Statistiken, Trends und persönliche Meilensteine.
- Ernährung mit Lebensmitteln, eigenen Mahlzeiten, Kalorien, Makros und Wassertracking.

## Mentor Merlin
Universeller Mentor für Fitness und Spielwelt: weise, motivierend, streng aber fair. Er analysiert Ziele und Einträge und macht Vorschläge; er ändert den Trainingsplan nicht eigenmächtig. Erste Version regelbasiert und lokal, keine kostenpflichtige KI-API.

## Charakter und RPG
- Level, XP, Gold, Attribute und Erfolge als motivierende Darstellung.
- Avatar entwickelt sich anhand echter Fitnessfortschritte und optionaler Selbsteinschätzungen. Fantasieeffekte sind klar vom realen Körper zu unterscheiden.
- Ausrüstung, Fähigkeiten, kosmetische Entwicklung und Ränge.

## 3D-Welt
- Detailreicher Anime-3D-Stil, frei dreh- und zoombare Kamera, virtueller Joystick.
- Regionen werden schrittweise freigeschaltet: Startdorf, Handelsstadt, Zauberwald, Nordgebirge, Hauptstadt, Ruinen, Vulkanland und verfluchte Gebiete.
- NPCs mit Routinen, Dialogen, Beziehungen und Quests.
- Drei gleichzeitig aktive Begleiter; Sammlung kann wachsen.
- Action-Kampfsystem mit Kombos, Ausweichen, Parieren, Luftangriffen, Finishern und Waffenwechsel.
- Gilde, Häuser, Stadtentwicklung, Handwerk, Materialien, Quests und Erfolge.
- Die 3D-Welt wird nach dem Fitness-Grundsystem schrittweise entwickelt und für iPhone-Leistung optimiert.

## Technische Richtung
- Statische Website auf GitHub Pages.
- HTML, CSS, JavaScript; später Three.js für 3D.
- IndexedDB als bevorzugte langfristige lokale Datenbank, mit Migrationen und Backup. Der frühe Prototyp nutzt zunächst localStorage.
- Keine Cloud-Synchronisierung im ersten Umfang.
- PWA-Funktionen und iOS-Benachrichtigungen werden realistisch und geräteabhängig getestet; zuverlässige Hintergrundbenachrichtigungen werden nicht vorausgesetzt.

## Ausbauphasen
1. Zuverlässiges mobiles Grundgerüst und lokale Speicherung.
2. Fitness- und Trainingsfunktionen vervollständigen.
3. Ernährung, Auswertungen und Merlin.
4. Avatar, Ausrüstung, Erfolge und Haustier-Grundsystem.
5. Erste 3D-Region und Bewegung.
6. NPCs, Quests, Kampf, Gilde, Haus und Stadt.
7. Optimierung, Backups, Barrierefreiheit und iPhone-Tests.
