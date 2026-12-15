export interface AiUseCase {
  title: string;
  before: string;
  after: string;
  human: string;
}

// The first three are also shown on the front page.
export const aiUseCases: AiUseCase[] = [
  {
    title: 'Bilag, der næsten bogfører sig selv',
    before: 'Kvitteringer og fakturaer hober sig op, til momsen nærmer sig.',
    after: 'Bilaget bliver læst, og konto og moms bliver foreslået ud fra, hvordan I plejer at gøre.',
    human: 'Er den i tvivl, lægger den bilaget til side til jer.',
  },
  {
    title: 'En fællesindbakke, der er sorteret på forhånd',
    before: 'Nogen starter dagen med at læse 60 mails for at finde de fem vigtige.',
    after: 'Mails bliver fordelt efter emne og hast, kunden er slået op, og et udkast til svar ligger klar.',
    human: 'I læser, retter og trykker send.',
  },
  {
    title: 'Svar fra jeres egne dokumenter',
    before: 'Svaret står i en manual, en aftale eller i hovedet på en, der er på ferie.',
    after: 'Man spørger på almindeligt dansk og får svaret med et link til det sted, det står.',
    human: 'Findes svaret ikke, siger den det og peger på en kollega, der ved det.',
  },
  {
    title: 'Ordrer, der kommer som fritekst',
    before: 'Kunden skriver "det samme som sidst, men ti mere", og nogen taster det ind.',
    after: 'Mailen eller PDF\'en bliver til et ordreudkast, hvor varer og antal er tjekket mod jeres eget varekartotek.',
    human: 'Udkastet bliver først til en ordre, når en af jer siger god for det.',
  },
  {
    title: 'Fra snak til sag',
    before: 'Noterne fra kundebesøget bliver skrevet ind om aftenen. Eller aldrig.',
    after: 'Montøren eller sælgeren taler ind på telefonen, og de rigtige felter i sagen bliver udfyldt.',
    human: 'Man ser det igennem, før det bliver gemt.',
  },
  {
    title: 'Kontrakter og tilbud under lup',
    before: 'Nogen skal finde den ene frist på side 31.',
    after: 'Frister, priser og usædvanlige vilkår bliver trukket ud og stillet op side om side.',
    human: 'Den peger på stederne. Jeres egne folk eller advokaten vurderer dem.',
  },
];
