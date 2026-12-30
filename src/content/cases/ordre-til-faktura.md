---
order: 10
title: Fra ordre til faktura i tre selskaber
product: Regnskabsintegration
client: VoiceArchive
audience: Økonomi og projektledere i tre selskaber
period: 2015–2020
role: Arkitekt og hovedudvikler
summary: VoiceArchive havde ét ordresystem, men fakturerede fra tre selskaber i to regnskabssystemer. Integrationen oprettede fakturakladden det rigtige sted.
highlights:
  - Kunde, linjer, valuta, moms og betalingsfrist følger med ordren
  - Fakturanummeret bliver sendt tilbage til ordren
  - Beskyttelse mod, at den samme ordre bliver sendt to gange
tech: [Ruby on Rails, PostgreSQL, Redis]
---

## Udfordringen

VoiceArchive fakturerede fra tre selskaber i forskellige lande. De havde hver deres valuta og betalingsbetingelser, og regnskabet lå i to forskellige systemer. Alle ordrerne kom fra det samme ordresystem.

Uden en integration ville nogen skulle kopiere hver eneste ordre fra den ene skærm til den anden.

## Løsningen

Jeg byggede en service, der ligger mellem systemerne. Når en ordre er klar til fakturering, opretter eller opdaterer den kunden, samler linjerne, vælger momskode og valuta og opretter kladden i det rigtige regnskab. Derefter får ordren sit fakturanummer.

Der er næsten ingen brugerflade. Det meste af tiden er der ikke noget at se på.

## Et par detaljer

- Fakturalinjerne er til at forstå for kunden. De viser ydelse, sprog, stemme og kundens egen reference, og genindtalinger er markeret.
- Hvis forbindelsen ryger, tjekker systemet, om ordren nåede frem, før det prøver igen.
- Kunden bliver altid oprettet i regnskabet før fakturaen.
- Overførsler, der var gået i stå, kunne man finde på en side med adressen "/morgue".

## Min rolle

Jeg havde ansvaret for løsningen, designede arkitekturen og skrev næsten al koden. Jeg begyndte i november 2015, og den gik live i foråret 2016. I 2020 byggede jeg integrationen ind i selve platformen, så vi havde ét system mindre at vedligeholde.
