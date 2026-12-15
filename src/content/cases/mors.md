---
order: 1
title: Ét system til hele kaffebaren
product: Internt system
client: morˢ
audience: Baristaer, ejere, jobansøgere og gæster på kaffebaren
period: "2026"
role: Medejer og udvikler
summary: Vagtplan, oplæring, egenkontrol, indkøb, gavekort og bogføring til kaffebaren morˢ i Aarhus. Jeg er selv medejer, så jeg er både udvikler, kunde og support.
highlights:
  - Baristaerne kan bytte vagter uden at gå gennem en leder
  - Dagens salg og udbetalinger bliver bogført automatisk
  - Gavekort og stempelkort ligger i Apple Wallet eller Google Wallet
tech: [Ruby on Rails, PostgreSQL, Hotwire, Swift, SumUp, Billy, Salary.dk, Claude API]
---

## Udfordringen

En kaffebar er en lille forretning med mange systemer. Der skal være styr på vagter, løn, oplæring, egenkontrol, indkøb, gavekort og regnskab, og det hele skal passes af folk, der helst vil lave kaffe.

Vi åbnede morˢ i juni 2026. En måned før gik jeg i gang med at udvikle det system, vi selv gerne ville have.

## Løsningen

Personale, drift og økonomi er samlet ét sted. Baristaerne bruger det på telefonen og på en iPad bag disken, hvor de kan se dagens opgaver og krydse dem af. Ejerne bruger det til vagtplan, ansættelser, indkøb og økonomi.

Vi har ikke bygget kassesystem, regnskab eller lønsystem selv. Det klarer SumUp, Billy og Salary.dk, og vores system flytter data mellem dem. Salget kommer ind fra kassen og bliver bogført, og medarbejdernes timer bliver sendt til løn.

Gæsterne møder systemet, når de får et stempelkort, køber et gavekort eller en billet på nettet eller søger job.

## Et par detaljer

- Når nogen melder sig syg, får holdet besked. Finder de en afløser, får den syge en besked om det og et "God bedring! 🌿".
- Den sidste, der stempler ud, får en liste over det, der mangler at blive gjort. Man kan godt stemple ud alligevel.
- Glemmer man at stemple ud, gør systemet det og skriver hvornår, så man kan bede om at få det rettet.
- AI kommer med forslag til, hvor meget vi skal bestille hjem. Har den ikke nok at gå ud fra, lader den feltet stå tomt, og der er altid en af os, der godkender.
- Nye medarbejdere udfylder selv deres oplysninger via et link og får forklaret, hvad vi skal bruge dem til.
- Der er en side med overskriften "Kommer Fødevarestyrelsen forbi?", hvor egenkontrollen ligger klar.
- Når alle opgaver er krydset af, skriver iPad'en for eksempel "Så er den ged barberet!".

## Min rolle

Jeg er den eneste udvikler på projektet og står for det hele fra kode til drift. AI har hjulpet med en stor del af koden, og derfor har jeg kunnet nå så meget på kort tid.
