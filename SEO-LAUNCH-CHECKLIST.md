# SEO / GEO – Umsetzungsstand

Stand: 1. Dezember 2026. Bewertungsdaten zuletzt am 30. November 2026 direkt auf den verlinkten Booking.com-Profilen geprüft.

## Website: umgesetzt

- Individuelle Seitentitel und Meta-Beschreibungen, ein H1 pro Inhaltsseite, Open Graph und Twitter Cards.
- Canonical-, Open-Graph- und hreflang-URLs sowie Sitemap auf die tatsächliche Hauptdomain `https://www.altstadtapartments-dinkelsbuehl.de/` vereinheitlicht.
- XML-Sitemap mit 15 indexierbaren Seiten; Buchungsbestätigungsseiten bleiben `noindex` und außerhalb der Sitemap.
- `robots.txt` erlaubt Crawling und verweist auf die Sitemap. Tatsächliche Indexierung bzw. Aufnahme in KI-Antworten ist damit nicht belegt.
- Bilder bereits lokal gehostet, responsive WebP-Dateien und Alt-Texte vorhanden; fehlende Maße des Stadtbildes ergänzt.
- CSS-Importkette durch direkte Stylesheet-Verweise in gleicher Reihenfolge ersetzt. Gestaltung und Buchungsablauf beibehalten.
- Zusammenhängende JSON-LD-Daten: Organization mit Anbieteranschrift aus dem Impressum, WebSite, WebPage, LodgingBusiness mit Unterkunftsadresse, vollständige Apartment-Datensätze mit Größe, Belegung, Ausstattung und Buchungsziel.
- Anbieteranschrift in Fichtenau und Unterkunftsadresse in Dinkelsbühl bleiben ausdrücklich getrennt.
- Beide Apartments mit ihren jeweiligen Booking.com-Profilen verknüpft; Smoobu-Buchungsziele aus den vorhandenen Links übernommen.
- BreadcrumbList auf allen 13 indexierbaren Unterseiten, passend zur sichtbaren Navigation; sichtbare Breadcrumbs bei Events ergänzt.
- FAQPage in Deutsch und Englisch mit je sechs Fragen, exakt passend zu den sichtbaren Antworten und zur Beschriftung „Verfügbarkeit prüfen“ / „Check availability“.
- Sichtbare Gästebewertungen auf Start- und Apartmentseiten in beiden Sprachen aktualisiert: AltstadtApartment 8,5/10 bei 67 Bewertungen, DesignApartment 8,7/10 bei 63 Bewertungen. Quelle, Datum und Links zum Nachlesen ergänzt. Manuelle Momentaufnahme, keine automatische Synchronisierung.
- Fremde Booking.com-Sammelbewertungen nicht als eigenes `aggregateRating` ausgezeichnet. Sichtbare Quellenangaben bleiben erhalten.
- Direktbuchungsinformationen, Kontakt zum Gastgeber, Standort/Ausstattung, lokale Informationen und Veranstalterlinks vorhanden.
- `llms.txt` vorhanden und auf die Hauptdomain aktualisiert. Experimentelle Zusatzdatei, kein Beleg oder Garant für KI-Sichtbarkeit.

## Extern noch zu prüfen / mit Kontoberechtigung

| Punkt | Status und erforderlicher Schritt |
| --- | --- |
| Google Search Console | Einrichtung und Verifizierung nicht bestätigt. Bestehende Property und Berechtigungen prüfen; Sitemap einreichen bzw. Einreichung und Indexierungsberichte kontrollieren. |
| Bing Webmaster Tools | Einrichtung und Verifizierung nicht bestätigt. Bestehende Website und Berechtigungen prüfen; Sitemap und Indexierungsberichte kontrollieren. |
| Tatsächliche Indexierung | Die Sitemap-Datei ist vorhanden. Eingereichte Sitemap und indexierte URLs müssen in den jeweiligen Webmaster-Konten nachgewiesen werden. |
| Externe Unterkunftsprofile | Verlinkungen sind vorhanden. Einheitliche Namen, Adressen und Kontaktdaten in Google Business, Booking.com, Tripadvisor usw. erfordern Prüfung der jeweiligen Profile. |
| Lokale Präsenz / Backlinks | Website verlinkt lokale Informationen. Neue Einträge und Rückverlinkungen bei Tourist-Info, FrankenTourismus oder Romantische Straße sind nicht als erledigt nachgewiesen; Abstimmung mit Betreiber und Portalen erforderlich. |

Externe Zugänge ändern nicht automatisch den vereinbarten Leistungsumfang: Ob Einrichtung oder Pflege Bestandteil des Auftrags ist, richtet sich nach der ursprünglichen Vereinbarung. Für die Zusammenarbeit möglichst rollenbasierte Einladungen statt Passwortweitergabe verwenden.

## Inhaltlich mit dem Gastgeber abzustimmen

- Konkrete Preisbereiche nur mit freigegebenen, belastbaren Werten ergänzen. Aktuelle Preise und Verfügbarkeit bleiben im Smoobu-Buchungsprozess.
- Genauen Parkplatz bzw. Anfahrtsbeschreibung bestätigen; bisherige Angabe „ca. fünf Gehminuten“ bleibt bestehen.
- Laufende Aktualisierung der Bewertungen und Pflege externer Einträge gesondert organisatorisch abstimmen. Der einmalige Abgleich ersetzt keine laufende Betreuung.

## Ergänzende Besucher- und Conversion-Auswertung

GA4 oder ein vergleichbares Besucheranalysesystem ist auf der Website nicht eingebunden. Die ergänzende Besucher-/Conversion-Auswertung war im geprüften ursprünglichen Briefing nicht aufgeführt; sie wurde daher nicht ungefragt ergänzt.

Für ein zusätzliches Tracking-Konzept wären Umfang, Kontoinhaberschaft, Einwilligungssteuerung und Messung im externen Smoobu-Buchungsprozess abzustimmen. Buchungsbutton-Klicks und abgeschlossene Buchungen sind verschiedene Ereignisse. Eine neue Einrichtung erzeugt keine rückwirkenden Website-Messdaten. Eventuell schon vorhandene Search-Console-, Hosting- oder Smoobu-Berichte lassen sich erst mit den entsprechenden Zugängen prüfen.

## Prüfung und Grenzen

- Automatischer Quelltextcheck der 15 indexierbaren Seiten: Metadaten, JSON-LD, gleiche Unterkunftsdaten über mehrere Seiten, FAQ/Breadcrumb-Abgleich, lokale Links/Bilddateien, CSS-Reihenfolge, `noindex` und Sitemap.
- SVG-Grafiken im Vergleich zum vorherigen Stand unverändert.
- Darstellung von Startseite, Bewertungsbereich und Events zunächst in der Vorschau geprüft. Nach Veröffentlichung am 1. Dezember 2026 öffentliche Website kontrolliert: Desktop- und Mobilansicht (390 × 844), mobiles Menü, Events-Breadcrumbs, Sprachwechsel, englische Apartmentseite, aktualisierte Bewertungen, Canonical/JSON-LD und aufklappbare FAQ. Alle geprüften Abläufe funktionieren.
- GitHub-Pages-Veröffentlichung der Website-Änderungen erfolgreich (Commit 597c1c1a67a898c20d401180837d3c1955178145).
- Kein abgeschlossener Lighthouse-/Core-Web-Vitals-Nachweis für diese Änderung. Die CSS-Verbesserung allein ist kein Nachweis für bestimmte Ladezeitwerte.
- Gültiges JSON-LD garantiert keine Rich Results. Insbesondere keine Zusage von Bewertungssternen oder FAQ-Erweiterungen in Google und keine Garantie für Nennungen in KI-Antworten.

Den Quelltextcheck lokal mit `node scripts/check-seo.mjs` ausführen. Er benötigt keine zusätzlichen Pakete.

Referenz für den Umgang mit Drittanbieterbewertungen: https://developers.google.com/search/docs/appearance/structured-data/review-snippet
