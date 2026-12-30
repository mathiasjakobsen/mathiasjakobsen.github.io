---
order: 2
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
featured:
  logo: { src: /logos/color/Mors.svg, width: 1333, height: 371 }
  teaser: Vagter, oplæring, indkøb og bogføring i en lille forretning, hvor ingen har tid til administration.
screens:
  - device: desktop
    image: ../../assets/cases/mors-vagtplan.webp
    alt: Vagtplan for december med baristaernes vagter i hver sin farve
    caption: Vagtplanen på computeren. Navnene er opdigtede.
  - device: mobile
    image: ../../assets/cases/mors-dagsplan-mobil.webp
    alt: Dagens opgaver på telefonen med næste opgave øverst og færdige opgaver streget over
    caption: Dagens opgaver, som baristaen ser dem.
  - device: mobile
    image: ../../assets/cases/mors-vagtplan-mobil.webp
    alt: Ugens vagter på telefonen med navne, tider og vejrudsigt
    caption: Ugens vagter på telefonen med vejrudsigt.
  - device: desktop
    image: ../../assets/cases/mors-dagsplan.webp
    alt: Dagsplanen på en stor skærm med 10 af 14 opgaver klaret
    caption: Dagsplanen op til lukketid.
---

## Før

Vi åbnede kaffebaren morˢ i juni 2026. Selv en lille forretning skal have styr på vagter, løn, oplæring, egenkontrol, indkøb, gavekort og regnskab, og det skal passes af folk, der helst vil lave kaffe.

En måned før åbningen gik jeg i gang med at udvikle det system, vi selv gerne ville have.

## Nu

Baristaerne bruger systemet på telefonen og på en iPad bag disken, hvor de ser dagens opgaver og krydser dem af. Ejerne bruger det til vagtplan, ansættelser, indkøb og økonomi.

Kassen, regnskabet og lønnen er stadig SumUp, Billy og Salary.dk. Vores system flytter data mellem dem, så salget bliver bogført, og timerne bliver sendt til løn.

- Når nogen melder sig syg, får holdet besked. Finder de en afløser, får den syge et "God bedring! 🌿".
- Glemmer man at stemple ud, gør systemet det og skriver hvornår, så man kan bede om at få det rettet.
- AI foreslår, hvor meget vi skal bestille hjem. Har den for lidt at gå ud fra, står feltet tomt, og en af os godkender altid.
- Under overskriften "Kommer Fødevarestyrelsen forbi?" ligger egenkontrollen klar.

## Min del

Jeg er medejer og den eneste udvikler, så jeg står for det hele fra kode til drift. AI har hjulpet med en stor del af koden, og derfor har jeg kunnet nå så meget på kort tid.
