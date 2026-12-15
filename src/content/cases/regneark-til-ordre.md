---
order: 5
title: Kunden bliver i sit regneark. Resten sker af sig selv
product: Smartsheet-integration
client: VoiceArchive
audience: Produktionsteams, der planlægger alt i et regneark
period: 2016–2023
role: Projektleder og udvikler, siden CTO
summary: Kunden udfylder en række i sit eget ark. Så bliver speakeren booket, opgaven bestilt, og den færdige fil lander i samme række.
highlights:
  - Intet nyt system at lære og intet nyt login
  - Intet går i gang, før kunden sætter sit flueben
  - Fjern en kolonne, og funktionen er slået fra
tech: [PHP, MongoDB, Redis, Smartsheet, AWS]
---

## Udfordringen

Nogle kunder bestiller ikke én indtaling, men rækker af dem: mange sprog, mange versioner, stramme deadlines. De har allerede styr på det hele i et ark i Smartsheet. Det sidste, de har lyst til, er at taste det samme ind en gang til hos en leverandør.

## Løsningen

I stedet for at flytte kunden flyttede vi systemet. Hver række i arket er en opgave. Når sprog, manuskript og deadline er på plads, bliver ordren oprettet, speakeren får sin briefing, og status dukker op i arket efterhånden: *Hold*, *Yes* eller *No*. Til sidst ligger linket til den færdige fil samme sted.

## Detaljerne, der gør forskellen

- **Kunden har fingeren på knappen.** Et flueben afgør, hvornår rækken er klar, så et halvfærdigt ark ikke sætter noget i gang.
- **Ledig eller ej?** Er speakeren ikke til rådighed, får kunden besked i rækken, før ordren bliver oprettet.
- **Casting i én celle.** Vælg flere stemmer i samme felt, og de får hver en lydprøve at lave.
- **Kolonnerne er indstillingerne.** Vil man ikke bruge en funktion, sletter man kolonnen. Det er hele manualen.
- **En lille fejl vælter ikke læsset.** Kan systemet ikke tælle ordene i et manuskript, går ordren igennem alligevel.

## Min rolle

Jeg havde ansvaret for løsningen fra den første kundeintegration i 2016 og ledede arbejdet, ofte skulder ved skulder med udvikleren ved den samme skærm. I 2019 gjorde vi den til ét fælles produkt i stedet for specialkode til hver kunde. Derefter udviklede jeg den selv videre med blandt andet casting, tjek af ledighed og det flueben, der giver kunden kontrollen.
