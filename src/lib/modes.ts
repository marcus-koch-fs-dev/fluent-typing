export type TrainingModeId = 'dictate' | 'motorik';

export type TrainingMode = {
  id: TrainingModeId;
  label: string;
  description: string;
  available: boolean;
};

export const trainingModes: TrainingMode[] = [
  {
    id: 'dictate',
    label: 'Dictate',
    description: 'Primary typing workspace with the rebuilt training surface.',
    available: true,
  },
  {
    id: 'motorik',
    label: 'Motorik',
    description: 'Letters and short groups for finger-memory drills.',
    available: false,
  },
];
