export type Search =
  | { kind: 'trainer'; location: string; specialty: string | null }
  | { kind: 'gym'; location: string; openLate: boolean }

export type Change =
  | { type: 'switch'; kind: Search['kind'] }
  | { type: 'move'; location: string }
  | { type: 'specialty'; specialty: string | null }
  | { type: 'hours'; openLate: boolean }

export const initial: Search = {
  kind: 'trainer', location: 'London', specialty: 'Strength'
}

export function update(state: Search, action: Change): Search {
  switch (action.type) {
    case 'switch':
      if (action.kind === state.kind) return state
      return action.kind === 'gym'
        ? { kind: 'gym', location: state.location, openLate: false }
        : { kind: 'trainer', location: state.location, specialty: null }
    case 'move':
      return { ...state, location: action.location }
    case 'specialty':
      return state.kind === 'trainer'
        ? { ...state, specialty: action.specialty }
        : state
    case 'hours':
      return state.kind === 'gym'
        ? { ...state, openLate: action.openLate }
        : state
  }
}
