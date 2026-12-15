---
order: 9
title: Én skabelon, ét regneark, én video pr. række
product: Selvbetjening og API
client: Fliva
audience: Virksomheder med mange produkter og brug for mange videoer
period: 2016–2018
role: Projektleder og udvikler
summary: Flivas videomotor var bygget til boligfilm. Her blev den åbnet for alle andre, så kunderne selv kunne bestille videoer i bundter.
highlights:
  - Hver række i regnearket bliver til sin egen video
  - Fejl i én række stopper ikke resten
  - Videoen kan sendes direkte til kundens egen kanal
tech: [Ruby on Rails, PostgreSQL, Redis, YouTube, Facebook, AWS]
---

## Udfordringen

Fliva kunne lave boligfilm på samlebånd, men hver ny kunde krævede sin egen tilpasning. Maskineriet bagved var jo ligeglad med, om videoen handlede om et rækkehus eller et kamera. Så hvorfor ikke lade andre bruge det?

## Løsningen

Vi byggede en selvbetjent indgang til videomotoren. Kunden lægger en skabelon op, tilføjer et regneark med data og får én video for hver række. Udviklere kunne springe skærmene over og koble deres eget system direkte på.

Platformen åbnede i 2016 som en lukket beta med invitationer.

## Detaljerne, der gør forskellen

- **Én dårlig række vælter ikke læsset.** Fejl bliver meldt tilbage for sig, mens resten går i produktion.
- **Direkte til kanalen.** Kunden forbinder sin egen YouTube- eller Facebook-konto uden at udlevere sit kodeord.
- **Flere sider, samme kunde.** Man kan forbinde flere konti og give dem navne, så man ikke kommer til at lægge videoen det forkerte sted.
- **Samme motor til det hele.** Boligfilm og nye typer video kunne bruge det samme fundament.

## Min rolle

Jeg ledede projektet og udviklede selv centrale dele: forbindelsen til kundernes kanaler, bestilling fra regneark og koblingen til den motor, der laver selve videoen.
