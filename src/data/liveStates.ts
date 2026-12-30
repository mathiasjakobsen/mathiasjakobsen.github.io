export type Tone = 'green' | 'amber' | 'red' | 'indigo' | 'grey';

interface LiveState {
  text: string;
  tone: Tone;
  /** Shown in the legend */
  meaning: string;
}

/** The states status.notrs.dk can send. The rules behind them are in the nrs repo, services/status/app/resolve.js. */
export const liveStates: Record<string, LiveState> = {
  office: { text: 'På kontoret', tone: 'green', meaning: 'I Klostergade' },
  remote: { text: 'Arbejder remote', tone: 'green', meaning: 'Skriver et andet sted' },
  keyboard: { text: 'Ved tastaturet', tone: 'green', meaning: 'Skriver uden for arbejdstid' },
  away: { text: 'Væk fra tastaturet', tone: 'amber', meaning: 'Arbejdstid, men skriver ikke' },
  moving: { text: 'På farten', tone: 'amber', meaning: 'På vej et sted hen' },
  ooo: { text: 'Out of office', tone: 'red', meaning: 'Fri eller ikke på kontoret' },
  off: { text: 'Holder fri', tone: 'grey', meaning: 'Uden for arbejdstid' },
  sleeping: { text: 'Sover', tone: 'indigo', meaning: 'iPhone er sat på søvn' },
};
