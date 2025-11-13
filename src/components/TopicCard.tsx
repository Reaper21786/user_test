import React from "react";
import { Brain } from "lucide-react";

interface TopicCardProps {
  topic: {
    id: string;
    name: string;
    description: string;
    difficultyLevel: "EASY" | "MEDIUM" | "HARD";
  };
  onClick: (topic: any) => void;
  onStartLearning?: (topicId: string) => void;
}

export const TopicCard: React.FC<TopicCardProps> = ({ topic, onClick, onStartLearning }) => {
  const gradientColors = {
    EASY: "from-emerald-500/20 via-emerald-500/30 to-emerald-500/40",
    MEDIUM: "from-amber-500/20 via-amber-500/30 to-amber-500/40",
    HARD: "from-rose-500/20 via-rose-500/30 to-rose-500/40"
  };
  const textColors = {
    EASY: "text-emerald-600",
    MEDIUM: "text-amber-600",
    HARD: "text-rose-600"
  };
  const difficulty = topic.difficultyLevel;
  return (
    <div className="perspective-1000 group relative h-48 cursor-pointer" onClick={() => onClick(topic)} tabIndex={0}>
      <div className="card-flip absolute inset-0 h-full w-full transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus:[transform:rotateY(180deg)]">
        {/* Front of card */}
        <div
          className={`card-front card-hover-effect rounded-xl bg-gradient-to-br ${gradientColors[difficulty]} backface-hidden absolute h-full w-full p-4 transition-all duration-300 hover:shadow-lg`}
        >
          <div className="flex h-full flex-col justify-between">
            <div>
              <h3 className="mb-2 font-medium text-gray-900">{topic.name}</h3>
              <div className="flex items-center gap-2 text-sm">
                <Brain className={`h-4 w-4 ${textColors[difficulty]}`} />
                <span className={textColors[difficulty]}>{topic.difficultyLevel}</span>
              </div>
            </div>
            <div>
              <p className="line-clamp-2 text-sm text-gray-600">{topic.description}</p>
            </div>
          </div>
        </div>
        {/* Back of card */}
        <div className="card-back backface-hidden absolute flex h-full w-full flex-col justify-between rounded-xl bg-white p-4 shadow-lg [transform:rotateY(180deg)]">
          <div>
            <h3 className="mb-2 font-medium text-gray-900">{topic.name}</h3>
            <p className="line-clamp-3 text-sm text-gray-600">{topic.description}</p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onStartLearning(topic.id);
            }}
            className="w-full rounded-lg bg-indigo-600 px-3 py-1.5 text-sm text-white transition-colors hover:bg-indigo-700"
          >
            Start Learning
          </button>
        </div>
      </div>
    </div>
  );
};
