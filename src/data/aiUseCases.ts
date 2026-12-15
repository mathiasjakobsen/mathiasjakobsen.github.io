export interface AiUseCase {
  title: string;
  before: string;
  after: string;
  human: string;
}

// The first three are also shown on the front page.
export const aiUseCases: AiUseCase[] = [
  {
    title: 'Bogføring af bilag',
    before: 'Kvitteringer og fakturaer bliver samlet sammen og tastet ind op til momsfristen.',
    after: 'AI læser bilaget og foreslår konto og moms ud fra, hvordan I har bogført tidligere.',
    human: 'I godkender forslagene og tager selv stilling til de bilag, AI er usikker på.',
  },
  {
    title: 'Fælles indbakke',
    before: 'Nogen læser alle mails i info@ igennem hver morgen og sender dem videre.',
    after: 'Mails bliver sorteret efter emne og hast, og der ligger et udkast til svar med de rigtige kundeoplysninger.',
    human: 'I retter svaret til og sender det.',
  },
  {
    title: 'Søgning i egne dokumenter',
    before: 'Svaret står i en manual på fællesdrevet, hvis man ved, hvor man skal lede.',
    after: 'Man stiller et spørgsmål og får et svar med link til det dokument, det kommer fra.',
    human: 'I holder dokumenterne opdateret. Findes svaret ikke, får man det at vide.',
  },
  {
    title: 'Ordrer på mail og PDF',
    before: 'Kunden skriver "samme som sidst, men ti mere", og I taster ordren ind.',
    after: 'Mailen bliver til en ordrekladde, hvor varenumre og antal er slået op i jeres system.',
    human: 'I tjekker kladden, før den bliver til en ordre.',
  },
  {
    title: 'Noter fra kundebesøg',
    before: 'Montøren skriver rapporten færdig hjemme ved spisebordet.',
    after: 'Montøren indtaler sine noter i bilen, og felterne på sagen bliver udfyldt.',
    human: 'Montøren læser det igennem og gemmer.',
  },
  {
    title: 'Gennemgang af kontrakter',
    before: 'Nogen skal læse 40 sider for at finde opsigelsesvarslet.',
    after: 'Frister, priser og usædvanlige vilkår bliver trukket ud med henvisning til siden.',
    human: 'I eller jeres advokat vurderer, hvad det betyder.',
  },
];
