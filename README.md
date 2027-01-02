# Sjakknøtter ♞

**Adresse:** https://enurpriv.github.io/sjakknotter/  
**Delekopi (uten GitHub):** https://sjakknotter.enurr.workers.dev, oppdateres av seg selv ved hver fletting

## Hva programmet gjør
Du får en sjakkstilling og skal finne det beste trekket. Passer både for barn som aldri har spilt og for gode amatører.

- **Seks kategorier:** Første gang (lær brikkene ved å samle stjerner), Nybegynner, Lett øvet, Øvet, God amatør og Veldig god amatør.
- **12 000 nøtter:** 1000 nye kommer fram hver måned, 200 i hver kategori fra Nybegynner og oppover. Løser du alle, kan du hente neste bunke med en gang.
- **6 temaer:** standard, gammelt trebrett, vikingtid, riddertid, eventyrriket og vinter/jul. Temaet skifter fra nøtt til nøtt, eller kan låses. «Vanlige brikker» gir standardbrikker i alle temaer.
- **Liv på brettet:** springeren hopper, tårnet ruller, løperen glir, dronningen feier og bonden tripper. Fire slags feiringer.
- **Brikker som truer og angriper:** korte, komiske scener etter brikketype og tema, uten vold. Kan slås av. Inspirert av sjakkspill fra slutten av 1980-tallet.
- **Norsk og svensk:** flaggene bytter språk, også midt i en nøtt, og valget huskes. Adressen med `#sv` eller `#no` bakerst åpner rett på språket.
- **Hint og løsning:** hintet gir først et råd, så selve ruten.
- **💬 Gi tilbakemelding** nederst i «?»-vinduet: feil, forslag, ros eller annet, med valgfri e-post. Sendes til en egen mottaker og blir en sak i et privat repo. Ingenting fra spillet følger med.
- **Logger, bare på enheten:** løste nøtter, dager på rad, beste tider, nøtter å prøve igjen og siste nøtter. Hver logg kan nullstilles for seg, eller alle samtidig.

## Filer
| Fil | Hva den er |
| --- | --- |
| `index.html` | Siden: utseende, knapper og hjelpetekster |
| `spill.js` | Selve spillet: nøtter, trekk, feiring, hint og logger |
| `sprak.js` | Den svenske teksten og språkvalget. Ny norsk tekst må også inn her |
| `verktoy/sprak-test.js` | Prøver begge språk i en nettleser |
| `verktoy/enfil.py` | Samler spillet i én fil til den private prøvesiden |
| `sjakk.js` | Sjakkreglene |
| `brikker.js` | Tegningene av brikkene i alle temaer |
| `scener.js` | Farger, bakgrunner og feiringer |
| `kamp.js` | Scenene når en brikke truer eller tar en annen |
| `notter.js` | De 12 000 nøttene |
| `.github/workflows/del-cloudflare.yml` | Lager delekopien og laster den opp til Cloudflare ved hver fletting |
| `velg_notter.py` | Hjelpeprogrammet som valgte ut nøttene (trengs ikke for å spille) |
| `manifest.json`, `sw.js`, `icon-*.png` | Gjør at spillet kan installeres som app og spilles uten internett |
| `fredoka.woff2`, `nunito.woff2` | Skrifttypene Fredoka og Nunito, se `skrifttyper-lisens.txt` |

## Kilde
Nøttene kommer fra den åpne nøttesamlingen til Lichess, https://database.lichess.org, som er gitt fri (CC0).

## Status
Versjon 2.0 (2.1.2027): hele spillet på norsk og svensk.

Versjon 1.9 (1.1.2027): ny hjelpefane «Vis på TV», som forklarer hvordan skjermen vises på TV fra telefon og nettbrett.

Versjon 1.8 (30.12.2026): ny hjelpefane «Hvem står bak?», med lenke til Enurs verksted.

Versjon 1.7 (30.12.2026): «Hvem har laget dette?» nederst i hjelpefanen «Personvern».

Versjon 1.6 (29.12.2026): 👍 tommel opp ved siden av tilbakemeldingsknappen under «?». Bare programnavnet sendes, og nettleseren husker at den er gitt.

**Versjon 1.5** – 28.12.2026: skrifttypene ligger nå sammen med spillet, så ingenting hentes fra Google.

Versjon 1.4 – 27.12.2026: ny hjelpefane «Personvern», og tydeligere om at e-post er frivillig.

Versjon 1.3 – 27.12.2026: knapp for tilbakemelding nederst i «?»-vinduet, med skjema og takk.

Versjon 1.2 – 27.12.2026: besøkstelling i delekopien.

Versjon 1.1 – 25.12.2026: delekopien oppdateres av seg selv, og hjelpen dekker flere knapper og vanlige feil.

Versjon 1.0 – laget 25.12.2026.

Nummeret står nederst i «?»-vinduet og økes ved hver endring.

Mulige utvidelser: flere temaer (norrøn mytologi, romferden, vår, påske, sommer, høst, Egypt, pirater, havbunnen, dinosaurer, godteri, troll, 17. mai, Halloween) og berømte nøtter fra 1800-tallet.

Del av Runes programsamling – se startsiden https://enurpriv.github.io

## Besøkstelling (fra versjon 1.2)
Bare delekopien teller besøk, med Cloudflare Web Analytics (sidevisninger, land og type enhet, ikke hvem).
Jobben `.github/workflows/del-cloudflare.yml` setter inn kodelinjen og et avsnitt under «Personvern» i hjelpen der `index.html` har merkene `telling-hjelp` og `telling-kode`.
Adressen på GitHub teller ingenting. Tom `TELLEKODE` i jobben slår tellingen av.
