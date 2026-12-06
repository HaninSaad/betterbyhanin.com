# Better by Hanin

Nieuwe website voor [Better by Hanin](https://www.betterbyhanin.com/), HR advies en coaching door Hanin Saad.

Eerste opzet: statische HTML/CSS/JS, geen build-stap. Opbouw als een "hub" (zwevende zijbalk, hero met zoekbalk, filterchips en een kaartengrid), met de kleuren en lettertypes van de huidige site.

## Pagina's

| Bestand | Inhoud |
| --- | --- |
| `index.html` | Home: begroeting, zoeken en filteren op onderwerp, kaarten met diensten en ervaringen, klanten, contact |
| `hr-advies.html` | HR advies |
| `coaching.html` | Coaching |
| `over-mij.html` | Over Hanin, waarom Hanin, alle ervaringen (`#ervaringen`) |
| `actualiteiten.html` | Actualiteiten: nieuwsberichten als kaarten (nu nog voorbeeldinhoud) |
| `algemene-voorwaarden.html` | Algemene voorwaarden (concept) |
| `privacy.html` | Privacyverklaring (concept) |
| `404.html` | Pagina niet gevonden, met LinkedIn-kaart van Hanin. Zet zelf de juiste basis-URL, zodat hij op elke diepte werkt (ook na overstap naar een eigen domein). |

## Stijl

- **Kleuren** (van betterbyhanin.com): petrol `#22495A`, leisteen `#486573`, mist `#B6C8D0`, zand `#D8C7BD`, linnen `#E8DCD5`, crème `#F4EFEB`
- **Letters**: Caudex (koppen) en Forum (tekst), via Google Fonts
- Alle tokens staan bovenaan `assets/css/style.css`
- Iconen: `assets/icons.svg` (SVG-sprite)

## Deelvoorbeeld (WhatsApp, LinkedIn, enz.)

Elke pagina heeft Open Graph-tags met `assets/img/og-image.jpg` (1200×630). WhatsApp bewaart een voorbeeld een tijd in de cache; test een nieuwe versie met een link als `.../betterbyhanin/?v=2`.

## Lokaal bekijken

De iconen worden als externe SVG-sprite geladen, dus open de site via een lokale server (niet via `file://`):

```bash
python3 -m http.server 4321
```

Ga daarna naar http://localhost:4321.

## Publiceren met GitHub Pages

Settings → Pages → Deploy from a branch → `main` / root.

## Nog te doen

- [ ] Afbeeldingen staan nog op de Wix-server van de huidige site (`static.wixstatic.com`). Voor livegang downloaden naar `assets/img/`.
- [ ] Contactformulier: nu `mailto:`-links. Kies een formulierdienst (bijv. Formspree).
- [ ] Nieuwsbrief: het formulier staat op elke pagina, maar opent nu nog een e-mail. Kies een nieuwsbriefdienst (bijv. MailerLite, Brevo of Mailchimp), zet het aanmeldadres in `NEWSLETTER_ENDPOINT` in `assets/js/main.js` en zet de bestaande abonnees uit Wix over.
- [ ] E-book "9 tips": link naar het echte bestand of aanmeldformulier (op de huidige site is de link leeg).
- [ ] Klantlogo's: echte namen als alt-tekst.
- [ ] Favicon.
- [ ] Bij een eigen domein: de absolute URL's in `og:url`, `og:image` en `canonical` (in de `<head>` van elke pagina) aanpassen.
- [ ] Teksten laten nalezen door Hanin.
- [ ] Actualiteiten: de drie [Voorbeeld]-berichten in `actualiteiten.html` vervangen door echte berichten.
- [ ] Algemene voorwaarden en privacyverklaring: termijnen tussen [haken] bevestigen, laten controleren, daarna de conceptmelding bovenaan verwijderen.
- [ ] Btw-identificatienummer in de footer (wettelijk verplicht als BetterbyHanin btw-plichtig is).
- [ ] Google Fonts en Wix-afbeeldingen zelf hosten, zodat er geen IP-adressen naar derden gaan (privacyverklaring daarna aanpassen).
