export interface HeroCopy {
  title: string;
  subtitle: string;
}

// The first set is the one that ships. The rest can only be previewed with the button in `npm run dev`.
export const heroCopy: [HeroCopy, ...HeroCopy[]] = [
  {
    title: 'Teknisk partner til din ejerledede virksomhed uden egen IT‑afdeling.',
    subtitle:
      'Jeg hjælper med produkt- og softwareudvikling, AI, digitalisering og forandringsledelse på ryggen af 16 års erfaring som udvikler, CTO og CEO.',
  },
  {
    title: "Produkt- og softwareudvikling, digitalisering og tech rådgivning til SMV'er.",
    subtitle:
      'AI, automatisering, udvikling fra A-Z, implementering, forandringsledelse og på ryggen af 15 år erfarings some softwareudvikler, CTO og CEO.',
  },
  {
    title: 'Din virksomheds egen tech-chef og udvikler. Uden at ansætte nogen.',
    subtitle: 'Jeg hjælper ejerledede virksomheder med AI, automatisering og nye digitale løsninger. Du får én fast partner fra første idé, til løsningen er bygget og i brug hos dine medarbejdere og kunder.',
  },
  {
    title: 'Fra idé til færdig løsning. Med én partner hele vejen.',
    subtitle:
      'Rådgivning, udvikling og implementering af AI, automatisering og software til ejerledede virksomheder uden egen IT-afdeling.',
  },
  {
    title: 'I driver forretningen. Jeg står for det digitale.',
    subtitle:
      'Fra automatisering af interne processer til apps og kundeportaler: Jeg finder ud af, hvad der kan betale sig, bygger det og får det til at fungere i hverdagen.',
  },
  {
    title: 'Ekstern CTO til ejerledede virksomheder uden egen IT‑afdeling.',
    subtitle:
      'Produkt- og softwareudvikling, AI og digitalisering fra idé til implementeret løsning. 16 års erfaring som softwareudvikler, CTO og CEO.',
  },
];
