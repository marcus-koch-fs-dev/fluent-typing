export type SourceType = 'standard' | 'user';

export type SourceText = {
  id: string;
  title: string;
  content: string;
  sourceType: SourceType;
};

export const standardSources: SourceText[] = [
  {
    id: 'standard-clear-ideas',
    title: 'Clear Ideas',
    content: 'The clearest ideas arrive when your hands can keep up with your hearing.',
    sourceType: 'standard',
  },
  {
    id: 'standard-steady-rhythm',
    title: 'Steady Rhythm',
    content:
      'Consistency beats intensity when practice becomes part of your daily rhythm and focus.',
    sourceType: 'standard',
  },
  {
    id: 'standard-quiet-focus',
    title: 'Quiet Focus',
    content: 'A quiet room and a patient pace often create the best conditions for typing flow.',
    sourceType: 'standard',
  },
];
