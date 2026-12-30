---
order: 2
title: Fra SMS'er og Post-its til én fælles platform
product: MitOmsorg
client: Omsorg A/S
audience: Husalfer, kontor, ledelse og kunder
period: "2025–"
role: Teknisk ansvarlig og udvikler
summary: Omsorg A/S gør rent og hjælper til i private hjem og virksomheder. MitOmsorg samler planlægning, besøg, beskeder, løn og fakturering i en webportal og en app til iPhone og Android.
highlights:
  - Husalfen har adresse, adgang og opgaver klar på telefonen
  - Kunden kan se, hvem der kommer, og følge besøget live
  - Godkendte timer bliver brugt til både løn og faktura
tech: [Ruby on Rails, PostgreSQL, Hotwire, React Native, Expo, e-conomic, DataLøn, Google Maps, Hetzner]
---

## Udfordringen

Hos Omsorg hedder medarbejderne husalfer, og mange af dem kommer fast hos de samme kunder. Det fungerede godt ude hos kunden, men alt det rundt om besøget lå spredt: beskeder på SMS, aftaler over telefonen, noter på Post-its og et overblik på tavlen på kontoret. Timerne blev ofte skrevet på bagefter efter hukommelsen.

Det kan godt lade sig gøre, så længe de rigtige mennesker tager telefonen. Det bliver sværere, når der kommer flere kunder og kolleger til.

## Løsningen

Jeg begyndte med at se, hvordan de arbejdede. Vi holdt tre workshops, og jeg var med en husalf på arbejde en hel dag. Det var dér, jeg så, hvor meget de klarede med en telefon og en god hukommelse.

Derefter byggede jeg MitOmsorg, som består af to dele:

- **Webportalen** er til kontoret og ledelsen. Her ligger kunder, aftaler, vagtplan, godkendelse af timer, løn og fakturering.
- **Appen** er til husalfer og kunder. Husalfen ser dagens besøg og ruten, starter og stopper tiden og krydser opgaver af. Kunden kan booke, flytte og aflyse sine besøg.

Regnskabet bliver i e-conomic, og lønnen bliver kørt i lønsystemet. MitOmsorg sørger for, at de får de rigtige tal.

## Et par detaljer

- Husalfen kan skrive en kort præsentation og optage en videohilsen, så kunden ved, hvem der kommer.
- Man kan tage før- og efterbilleder under besøget, og kunden kan se dem bagefter.
- Har husalfen en rettelse til noterne om et hjem, sender de et forslag. Kontoret godkender det, før noterne bliver ændret.
- Melder en husalf sig syg i appen, får planlæggerne besked, og besøgene kan gives videre til en kollega.
- Kørslen mellem to besøg bliver foreslået ud fra ruten, så den ikke skal tastes ind.
- Beskeder kan skrives direkte på et besøg. Så er man ikke i tvivl om, hvilken kunde det handler om.

## Min rolle

Jeg har ansvaret for MitOmsorg og har udviklet både webportalen og appen, fra de første workshops til drift og udgivelse i App Store og Google Play. Jeg har også stået for at introducere appen for medarbejderne, og det er mig, de ringer til, hvis der er noget, der driller.
