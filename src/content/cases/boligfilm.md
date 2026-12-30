---
order: 10
title: Produktion af boligfilm på samlebånd
product: Produktionssystem
client: Fliva
audience: Ejendomsmæglere og det team, der producerede deres boligfilm
period: 2014–2019
role: Operatør, siden teknisk ansvarlig og udvikler
summary: Fliva lavede boligfilm ud fra billeder, plantegning og salgstekst. Jeg begyndte som operatør og endte med at have ansvaret for systemet.
highlights:
  - Sager fordelt efter vagtplan, tempo og pauser
  - Filmen viser på plantegningen, hvilket rum man er i
  - Mægleren kan selv bestille en ny version med sommerbilleder
tech: [PHP, MySQL, Backbone.js, Redis, AWS]
---

## Udfordringen

For at lave en boligfilm skal man hente mæglerens sag, sortere billederne, tilpasse teksten, få den indtalt og klippe det hele sammen. Skal man nå mange film på en dag, må der ikke være for meget ventetid mellem trinnene. Mangler der et billede, går sagen i stå.

## Løsningen

I Flivas system kom sagerne automatisk ind fra mæglerens eget system. En operatør satte scenerne op, rettede teksten til og markerede rummene på plantegningen. Speaken blev bestilt hos søsterselskabet VoiceArchive, og den færdige film blev sendt retur til mægleren.

Var der et problem med en sag, blev den sat på hold med en årsag, så man kunne tage den næste.

## Et par detaljer

- Systemet fordelte sagerne efter vagtplan, pauser og den enkeltes tempo. Det gav kun folk arbejde til cirka en time ad gangen.
- En oversigt viste, hvor mange film teamet stadig kunne nå den dag.
- Hele sagen kunne klares med tastaturet. Det gør en forskel, når man er nået til nummer 40.
- Mægleren kunne selv bestille rettelser eller skifte årstid på billederne og vælge, om filmen skulle tages ned imens.
- Systemet fandt selv ordrer, der var gået i stå, og prøvede at genstarte dem, før det sendte en alarm.

## Min rolle

Jeg var begyndt som operatør nogle år før, mens jeg gik på HTX, så jeg vidste, hvad der var besværligt. I 2014 skiftede jeg til udviklingen og stod i spidsen for et lille team. Vi lavede blandt andet fordelingen af sager, leveringsoverblikket, statistikken, overvågningen og et live dashboard.
