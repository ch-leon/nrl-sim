// A named Card Week play as the sim resolved it. Names and keys are copied when
// the players take part, because interchange replaces the occupant of a slot.
export interface PlayParticipant {
  key: string;
  name: string;
  slot: number;
}

export interface CardWeekPlay {
  play: 'cut-out-winger' | 'offload';
  edge?: 'left' | 'right';
  passer: PlayParticipant;
  target?: PlayParticipant;
  receiver?: PlayParticipant;
  spilledBy?: PlayParticipant;
  matched: boolean;
  noReleaseReason?: 'out-of-range' | 'unavailable' | 'tackled' | 'interrupted';
  outcome: 'carry' | 'no-release' | 'breakdown' | 'incomplete' | 'spill' | 'intercept' | 'recalled';
  metres?: number;
  turnover: boolean;
}

export function cardWeekPlayLine(p: CardWeekPlay): string {
  const name = p.passer.name;
  const target = p.target?.name;
  const play = p.play === 'offload' ? 'offload' : 'cut-out';
  switch (p.outcome) {
    case 'carry': {
      const metres = p.metres!;
      const gain = metres === 0 ? 'is contained at the catch' : metres < 0
        ? `is driven back ${-metres} m` : `makes ${metres} m`;
      return `${name} finds ${p.receiver!.name} with the ${play}. ${p.receiver!.name} ${gain}.${p.turnover ? ' Possession lost.' : ''}`;
    }
    case 'intercept': return `${p.receiver!.name} intercepts ${name}’s ${play} intended for ${target}.`;
    case 'recalled': return `Play comes back for the penalty during ${name}’s ${play}.`;
    case 'spill': return `${p.spilledBy?.name ?? target} spills ${name}’s ${play}. ${p.turnover ? 'Opposition ball.' : 'Possession retained.'}`;
    case 'incomplete': return `${name}’s ${play} to ${target} goes loose. ${p.turnover ? 'Opposition ball.' : 'Possession retained.'}`;
    case 'breakdown': return `${name} cannot complete the cut-out to ${target}.`;
    case 'no-release':
      if (p.play === 'offload') return `${name} carries without getting an offload away.`;
      switch (p.noReleaseReason) {
        case 'out-of-range': return `${target} is out of range for ${name}’s cut-out.`;
        case 'unavailable': return `${target} is unavailable when ${name} looks for the cut-out.`;
        case 'tackled': return `${name} is tackled before he can pass to ${target}.`;
        default: return `The cut-out ends before ${name} can pass to ${target}.`;
      }
  }
}
