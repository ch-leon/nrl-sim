// src/data/sponsorCopy.ts — each named sponsor's lines (Stage 3b, #1023,
// docs/specs/club-loop-stage-3b-sponsors.md, On screen): the one-line gag on its
// row of Office ▸ Sponsors, and what News says when its sign goes up. Voice per
// docs/hub/tone.md. Every business is made up.
import type { SponsorId } from './sponsors';

export const SPONSOR_GAGS: Readonly<Record<SponsorId, string>> = {
  dazzasUtes: 'Every ute a bargain. Some of them start.',
  wanderingDimSim: 'Never parked in the same spot twice. Council\'s still looking.',
  dummyHalfPizza: 'Gets it out quick. Not always to the right bloke.',
  shedsFm: 'Three listeners and one of them\'s the coach\'s mum.',
  crackinBacks: 'You\'ll walk out. Eventually.',
  studsAndDuds: 'Half the shop\'s boots. The other half\'s regret.',
  boltsAndAll: 'If they don\'t stock it, you didn\'t need it.',
  bigRegs: 'Nobody asked for worms on the jumper. Reg paid anyway.',
};

export const SPONSOR_SIGNED_LINES: Readonly<Record<SponsorId, string>> = {
  dazzasUtes: 'Dazza\'s sign is up on the hill. He\'s put the phone number on it twice.',
  wanderingDimSim: 'The Dim Sim\'s sign is up by the gate. The truck has already moved.',
  dummyHalfPizza: 'The pizza sign is up by the sheds. The boys have stopped listening to the dietitian.',
  shedsFm: 'The radio\'s sign is up. They read the frequency out wrong on air.',
  crackinBacks: 'The physio\'s sign is up. It\'s on a bit of a lean, which seems right.',
  studsAndDuds: 'The sports store\'s sign is up. Half of it is a boot.',
  boltsAndAll: 'The hardware sign is up. They brought their own bolts. And all.',
  bigRegs: 'Worms on the front of the jumper. Reg teared up at the unveiling.',
};
