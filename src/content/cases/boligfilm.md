---
order: 8
title: Fra boligannonce til færdig film
product: Produktionssystem
client: Fliva
audience: Ejendomsmæglere og det team, der producerede deres boligfilm
period: 2014–2019
role: Operatør, siden teknisk ansvarlig og udvikler
summary: Billeder, plantegning og salgstekst ind. Boligfilm med speak ud. Først sad jeg selv ved skærmen og lavede filmene. Så byggede jeg værktøjet bedre.
highlights:
  - Opgaverne blev fordelt efter vagtplan, tempo og pauser
  - En prik på plantegningen viser, hvilket rum man er i
  - Byt vinterbilleder ud med sommerbilleder, og der bliver lavet en ny film
tech: [PHP, MySQL, Backbone.js, Redis, AWS]
---

## Udfordringen

En boligfilm lyder enkel, til man skal lave dem på stribe. Mæglerens sag skal hentes, billederne sættes i rækkefølge, teksten tilpasses, speaken indtales og det hele klippes sammen, inden boligen er solgt. Hvert led afhænger af det forrige, og mangler der ét billede, går det hele i stå.

## Løsningen

Flivas system fungerede som et samlebånd. Sagen kom automatisk ind fra mæglerens eget system. En operatør satte scenerne op, rettede teksten til og markerede rummene på plantegningen. Speaken blev bestilt hos søsterselskabet VoiceArchive, og den færdige film blev sendt retur til mægleren.

Drillede en sag, blev den sat til side med en årsag, så resten kunne køre videre.

## Detaljerne, der gør forskellen

- **En arbejdsplan, der kender virkeligheden.** Systemet fordelte sagerne ud fra vagtplanen, den enkeltes tempo, pauser og frokost, og delte kun ud til cirka en time ad gangen.
- **"Når vi det i dag?"** En oversigt viste, hvor mange film holdet stadig kunne nå at gøre færdige.
- **Bygget til hænderne.** Man kunne flyve gennem en sag med tastaturet. Det er den slags, man sætter pris på ved sag nummer 40.
- **Mægleren kunne selv.** Skift af årstid, spørgsmål og rettelser gik gennem en kort formular, også med valget om at tage filmen ned imens.
- **Systemet råbte op.** Ordrer, der var gået i stå, blev fundet og forsøgt genstartet, før nogen fik en alarm.

## Min rolle

Jeg begyndte som operatør, mens jeg gik på HTX, og kendte derfor systemet fra den side, hvor det gør ondt. Siden skiftede jeg til udviklingen og stod i spidsen for at gøre det bedre, sammen med et lille hold udviklere: arbejdsfordelingen, leveringsoverblikket, statistikken, overvågningen og et dashboard, der opdaterede sig selv.
