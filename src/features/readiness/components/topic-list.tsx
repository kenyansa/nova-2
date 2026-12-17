import { ScoreBar } from '@/components/ui/score-bar';
import type { Tone } from '@/components/ui/tone';
import type { Topic } from '../types';

type TopicListProps = {
  topics: readonly Topic[];
  tone?: Tone;
};

export function TopicList({ topics, tone }: TopicListProps) {
  return (
    <ul className="space-y-4">
      {topics.map((topic) => (
        <li key={topic.id}>
          <p className="mb-1.5 flex justify-between gap-4 text-sm">
            <span className="font-medium">{topic.name}</span>
            <span className="font-bold tabular-nums">{topic.score}</span>
          </p>
          <ScoreBar score={topic.score} tone={tone} size="sm" />
        </li>
      ))}
    </ul>
  );
}
