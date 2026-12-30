---
order: 9
title: Bestilling af speak direkte fra Smartsheet
product: Smartsheet-integration
client: VoiceArchive
audience: Produktionsteams, der planlægger deres projekter i Smartsheet
period: 2016–2023
role: Projektleder og udvikler, siden CTO
summary: Kunden udfylder en række i sit eget ark. Så bliver ordren oprettet, speakeren booket, og den færdige lydfil ender i samme række.
highlights:
  - Kunden skal hverken lære et nyt system eller have et nyt login
  - Ordren bliver først oprettet, når kunden sætter et flueben
  - Funktioner slås fra ved at slette kolonnen
tech: [PHP, MongoDB, Redis, Smartsheet, AWS]
---

## Udfordringen

Nogle af VoiceArchives kunder bestilte mange indtalinger ad gangen, på flere sprog, i flere versioner og med korte deadlines. De planlagde det hele i Smartsheet og havde ikke lyst til at taste det ind igen hos en leverandør.

## Løsningen

Vi lod dem blive i Smartsheet. Hver række var en opgave. Når rækken var udfyldt, og kunden havde sat sit flueben, blev ordren oprettet, speakeren fik en briefing, og status i arket blev opdateret med *Hold*, *Yes* eller *No*. Når lydfilen var klar, kom der et link i samme række.

## Et par detaljer

- Kunden sætter et flueben, når rækken er klar. Så kommer vi ikke til at gå i gang med et halvt udfyldt ark.
- Er speakeren ikke ledig, får kunden besked i rækken, før ordren bliver oprettet.
- Man kan vælge flere stemmer i samme celle. Så får de hver især en casting-opgave.
- Vil man ikke bruge en funktion, sletter man kolonnen.
- Hvis systemet ikke kan tælle ordene i et manuskript, går ordren igennem alligevel.

## Min rolle

Jeg havde ansvaret fra den første kundeintegration i 2016 og ledede arbejdet, ofte i pair programming med udvikleren. I 2019 samlede vi de kundespecifikke løsninger i ét produkt. Derefter udviklede jeg det selv videre med blandt andet casting, tjek af ledighed og fluebenet.
