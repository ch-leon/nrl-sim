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
  /** The named support option at the prop carry; release may go to another teammate. */
  support?: PlayParticipant;
  /** The player the passer aimed at. A different player may actually catch the ball. */
  target?: PlayParticipant;
  receiver?: PlayParticipant;
  spilledBy?: PlayParticipant;
  matched: boolean;
  noReleaseReason?: 'out-of-range' | 'unavailable' | 'tackled' | 'interrupted';
  outcome: 'carry' | 'no-release' | 'breakdown' | 'incomplete' | 'spill' | 'intercept' | 'recalled';
  metres?: number;
  turnover: boolean;
}

export function showCardWeekPlay(p: CardWeekPlay): boolean {
  return p.play === 'cut-out-winger' || !!p.support || p.matched;
}

export function cardWeekPlayLine(p: CardWeekPlay): string {
  const line = outcomeLine(p);
  if (p.play === 'cut-out-winger' && p.edge) {
    const edge = p.edge === 'left' ? 'Left edge' : 'Right edge';
    return `${edge} · ${p.matched ? 'Paired' : 'Unpaired'} cut-out. ${line}`;
  }
  if (p.play === 'offload' && p.matched) return `Paired offload. ${line}`;
  return p.support ? `${p.support.name} is the support option. ${line}` : line;
}

function outcomeLine(p: CardWeekPlay): string {
  const name = p.passer.name;
  const target = p.target?.name;
  const play = p.play === 'offload' ? 'offload' : 'cut-out';
  switch (p.outcome) {
    case 'carry': {
      const metres = p.metres!;
      const gain = metres === 0 ? 'is contained at the catch' : metres < 0
        ? `is driven back ${-metres} m` : `makes ${metres} m`;
      const receiver = p.receiver!;
      const pass = p.target && p.target.key !== receiver.key
        ? `${name} aims the ${play} at ${target}. ${receiver.name} gathers it and ${gain}.`
        : `${name} finds ${receiver.name} with the ${play}. ${receiver.name} ${gain}.`;
      return p.turnover ? `${pass} Possession lost.` : pass;
    }
    case 'intercept': return `${p.receiver!.name} intercepts ${name}’s ${play} intended for ${target}.`;
    case 'recalled': return `Play comes back for the penalty during ${name}’s ${play}.`;
    case 'spill': {
      const aimed = p.spilledBy && p.target && p.spilledBy.key !== p.target.key ? ` intended for ${target}` : '';
      return `${p.spilledBy?.name ?? target} spills ${name}’s ${play}${aimed}. ${p.turnover ? 'Opposition ball.' : 'Possession retained.'}`;
    }
    case 'incomplete': return `${name}’s ${play} to ${target} goes loose.${p.turnover ? ' Opposition ball.' : ''}`;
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
