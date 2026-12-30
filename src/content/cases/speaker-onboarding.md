---
order: 6
title: Onboarding af nye speakere
product: Speaker onboarding
client: VoiceArchive
audience: Professionelle speakere og det team, der udvælger dem
period: "2021"
role: CTO og hovedudvikler
summary: Et onboarding-flow fra ansøgning til underskrevet aftale. Systemet følger selv op, hvis en speaker går i stå undervejs.
highlights:
  - Lydprøverne bliver vurderet, før vi beder om priser og kontonummer
  - NDA'en bliver underskrevet digitalt i flowet
  - Automatiske påmindelser til dem, der mangler noget
tech: [React, Tailwind CSS, PHP, MySQL]
---

## Udfordringen

Før en ny speaker kan få sit første job, skal VoiceArchive bruge lydprøver, oplysninger om studiet, priser, en NDA, betalingsoplysninger og en kalender. Beder man om det hele på én gang, falder mange fra. Beder man om for lidt, kan man ikke give kunden en pris.

## Løsningen

Vi delte onboardingen op. Først sender speakeren en kort ansøgning med et par lydprøver, som teamet lytter til. Hvis det er et ja, går speakeren videre til priser, aftale og betaling.

Teamet fik et samlet overblik over ansøgerne med historik og chat.

## Et par detaljer

- Vi forklarer, hvorfor vi spørger om fødselsdatoen: Den bruges til at vurdere stemmens alder og til at sige tillykke.
- Speakeren kan vælge de anbefalede priser eller sætte sine egne og se, hvad det betyder.
- Mangler der priser eller betalingsoplysninger, sender systemet selv en påmindelse.
- Når man er godkendt, bliver man mødt af "One small step for mankind, one giant leap for a voice talent."

## Min rolle

Jeg ledede projektet og var hovedudvikler. Det nye flow gik live i januar 2021. I løbet af året kom de automatiske påmindelser til, og vi kunne slette det gamle.
