---
order: 7
title: Fra ordre til faktura uden at taste det hele igen
product: Regnskabsintegration
client: VoiceArchive
audience: Økonomi og projektledere i tre selskaber
period: 2015–2020
role: Arkitekt og hovedudvikler
summary: Tre selskaber og to regnskabssystemer, men kun ét ordresystem. Integrationen sørgede for, at fakturagrundlaget lå klar i det rigtige regnskab.
highlights:
  - Kunde, linjer, valuta, moms og betalingsfrist følger med ordren
  - Fakturanummeret bliver skrevet tilbage på ordren
  - Spærrer for, at den samme ordre bliver sendt to gange på én gang
tech: [Ruby on Rails, PostgreSQL, Redis]
---

## Udfordringen

VoiceArchive fakturerede fra tre selskaber i forskellige lande, med hver deres valuta og betalingsbetingelser og med to forskellige regnskabssystemer. Ordrerne kom til gengæld ét sted fra.

Det er den slags opgave, der let ender som copy-paste mellem to skærme. Og hvor en tastefejl først bliver opdaget, når kunden ringer.

## Løsningen

En lille tjeneste, der står midt imellem og taler alle sprogene. Når en ordre er klar til at blive faktureret, opretter eller opdaterer den kunden, samler linjerne, vælger den rigtige momskode og valuta og lægger det hele klar i regnskabet. Bagefter får ordren sit fakturanummer retur, så de to systemer er enige.

Der er næsten ingen brugerflade. Den bedste integration er den, ingen lægger mærke til.

## Detaljerne, der gør forskellen

- **Fakturaer, man kan læse.** Linjerne fortæller, hvad der er lavet: ydelse, sprog, stemme og kundens egen reference. Genindtalinger er tydeligt markeret.
- **"Gik den igennem?"** Ryger forbindelsen midt i det hele, tjekker systemet, om ordren alligevel nåede frem, før det prøver igen.
- **Første ting først.** Kunden skal findes i regnskabet, før fakturaen bliver lavet.
- **Et lighus til de døde.** Overførsler, der var gået i stå, landede på en side med adressen "/morgue". Så var ingen i tvivl om, hvor man skulle kigge.

## Min rolle

Jeg havde ansvaret for løsningen, tegnede den og skrev næsten det hele, fra første linje i november 2015. Den kom i drift i foråret 2016 og blev passet og forbedret frem til 2020, hvor jeg byggede regnskabskoblingen direkte ind i selve platformen. Det var ét system mindre at holde øje med.
