---
order: 10
title: Bestilling af videoer fra et regneark
product: Self-service og API
client: Fliva
audience: Virksomheder med mange produkter og brug for mange videoer
period: 2016–2018
role: Projektleder og udvikler
summary: Flivas videomotor var lavet til boligfilm. Vi byggede en platform, hvor andre virksomheder selv kunne bruge den til at lave videoer i stort antal.
highlights:
  - Hver række i regnearket bliver til en video
  - Fejl i én række stopper ikke resten
  - Videoen kan publiceres direkte til YouTube eller Facebook
tech: [Ruby on Rails, PostgreSQL, Redis, YouTube, Facebook, AWS]
---

## Udfordringen

Fliva kunne producere boligfilm i stort antal, men hver ny type kunde krævede specialudvikling. Motoren bag kunne lige så godt lave video om et kamera som om et rækkehus, så vi ville gøre den tilgængelig for andre.

## Løsningen

Vi byggede en self-service-platform. Kunden oprettede en template, uploadede et regneark og fik en video for hver række. Udviklere kunne bruge API'et og integrere direkte fra deres eget system.

Platformen åbnede i 2016 som en lukket beta.

## Et par detaljer

- Er der fejl i en række, får man besked om netop den, og resten bliver produceret.
- Kunden forbinder selv sin YouTube- eller Facebook-konto uden at give os adgangskoden.
- Man kan forbinde flere konti og give dem navne, så videoen ikke ender på den forkerte.
- Boligfilm og de nye videotyper kørte på den samme motor.

## Min rolle

Jeg ledede projektet og udviklede selv integrationen til YouTube og Facebook, bestilling fra regneark og forbindelsen til videomotoren.
