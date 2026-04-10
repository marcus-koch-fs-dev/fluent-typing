export type TrainingModeId = 'dictation' | 'motorik'

export type TrainingMode = {
  id: TrainingModeId
  label: string
  description: string
  available: boolean
}

export const trainingModes: TrainingMode[] = [
  {
    id: 'dictation',
    label: 'Dictation',
    description: 'Chunked playback with final evaluation after the full session.',
    available: true,
  },
  {
    id: 'motorik',
    label: 'Motorik',
    description: 'Letters and short groups for finger-memory drills.',
    available: false,
  },
]
