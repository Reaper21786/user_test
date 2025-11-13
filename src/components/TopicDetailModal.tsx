import { Brain, Clock, Target, X, Hexagon, Sparkles, GitBranch, ChevronRight, Award, Trophy, Rocket, Star, Calendar } from "lucide-react";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EmptyState } from "./ui/EmptyState";
import { useGetSubtopicsByTopicIdQuery } from "@/redux/apiService/syllabusService";

interface TopicDetailModalProps {
  topic: {
    id: string;
    title: string;
    description: string;
    difficultyLevel: "EASY" | "MEDIUM" | "HARD";
    duration: number;
  };
  subjectName: string;
  onClose: () => void;
  onStartLearning: (topicId: string) => void;
  subtopics?: { id: string; title: string }[];
}

const getDifficultyIcon = (difficulty: string) => {
  switch (difficulty?.toUpperCase()) {
    case "EASY":
      return <Brain className="h-4 w-4 text-green-500" />;
    case "MEDIUM":
      return <Brain className="h-4 w-4 text-yellow-500" />;
    case "HARD":
      return <Brain className="h-4 w-4 text-red-500" />;
    default:
      return <Brain className="h-4 w-4 text-gray-500" />;
  }
};

export const TopicDetailModal: React.FC<TopicDetailModalProps> = ({ topic, subjectName, onClose, onStartLearning }) => {
  console.log("🚀 ~ TopicDetailModal ~ subtopics:", topic);
  const { data: subtopicsResponse } = useGetSubtopicsByTopicIdQuery({
    topicId: topic?.id,
    limit: 10,
    page: 1
  });
  const subtopics: any[] = Array.isArray(subtopicsResponse?.data?.rows) ? subtopicsResponse.data.rows : [];
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-4xl rounded-3xl border border-gray-100 bg-white p-8 shadow-2xl"
        >
          {/* Modal Header */}
          <div className="mb-8 flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="rounded-xl border border-gray-200 bg-gradient-to-br from-blue-100 to-purple-100 p-3">
                <Hexagon className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <h3 className="mb-2 flex items-center gap-3 text-2xl font-bold text-gray-900">
                  {topic.title}
                  <span className="flex items-center gap-1 rounded-full bg-purple-100 px-3 py-1 text-sm text-purple-700">
                    <Sparkles className="h-4 w-4" />
                    AI Recommended
                  </span>
                </h3>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>{subjectName}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    {getDifficultyIcon(topic.difficultyLevel)}
                    {topic.difficultyLevel?.charAt(0).toUpperCase() + topic.difficultyLevel?.slice(1).toLowerCase()}
                  </span>
                </div>
              </div>
            </div>
            <button onClick={onClose} className="group rounded-xl p-2 transition-colors hover:bg-gray-100">
              <X className="h-6 w-6 text-gray-500 transition-colors group-hover:text-gray-700" />
            </button>
          </div>

          <div className="space-y-6">
            {/* Description */}
            <div className="rounded-2xl bg-gray-50 p-6">
              <p className="leading-relaxed text-gray-700">{topic.description}</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="rounded-xl border border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100 p-4"
              >
                <div className="mb-2 flex items-center gap-3">
                  <Clock className="h-5 w-5 text-blue-400" />
                  <span className="text-sm text-gray-600">Time Required</span>
                </div>
                <div className="text-xl font-bold text-gray-900">
                  {topic.duration
                    ? topic.duration <= 60
                      ? `${topic.duration} minutes`
                      : `${(topic.duration / 60).toFixed(1)} hours`
                    : "--"}
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="rounded-xl border border-green-200 bg-gradient-to-br from-green-50 to-green-100 p-4"
              >
                <div className="mb-2 flex items-center gap-3">
                  <Target className="h-5 w-5 text-green-400" />
                  <span className="text-sm text-gray-600">Progress</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-xl font-bold text-gray-900">0%</div>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-700">
                    <div className="h-full rounded-full bg-gradient-to-r from-green-400 to-green-600" style={{ width: "0%" }} />
                  </div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="rounded-xl border border-purple-200 bg-gradient-to-br from-purple-50 to-purple-100 p-4"
              >
                <div className="mb-2 flex items-center gap-3">
                  <Brain className="h-5 w-5 text-purple-400" />
                  <span className="text-sm text-gray-600">Difficulty</span>
                </div>
                <div className="text-xl font-bold text-gray-900">{topic?.difficultyLevel || "--"}</div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="rounded-xl border border-orange-200 bg-gradient-to-br from-orange-50 to-orange-100 p-4"
              >
                <div className="mb-2 flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-orange-400" />
                  <span className="text-sm text-gray-600">Est. Completion</span>
                </div>
                <div className="text-xl font-bold text-gray-900">Calculate</div>
              </motion.div>
            </div>

            {/* Subtopics Neural Map */}
            <div>
              <h4 className="mb-4 flex items-center gap-2 font-semibold text-gray-900">
                <GitBranch className="h-5 w-5 text-blue-600" />
                Learning Pathways
              </h4>
              {subtopics && subtopics.length ? (
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {subtopics.map((subtopic, index) => (
                    <motion.div
                      key={subtopic.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02, x: 5 }}
                      className="group flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 transition-all hover:border-blue-400 hover:bg-blue-50"
                    >
                      <div className="rounded-lg bg-blue-100 p-2 transition-colors group-hover:bg-blue-200">
                        <ChevronRight className="h-4 w-4 text-blue-600" />
                      </div>
                      <span className="text-gray-700 transition-colors group-hover:text-gray-900">{subtopic.subTopic.name}</span>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-center text-gray-600">
                  <EmptyState type="empty" title="No subtopics available for this topic" />
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex gap-4">
            <button
              onClick={onClose}
              className="rounded-xl border border-gray-200 bg-gray-100 px-6 py-3 text-gray-700 transition-all hover:bg-gray-200 hover:text-gray-900"
            >
              Close
            </button>
            <button
              onClick={() => onStartLearning(topic.id)}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 font-semibold text-white shadow-lg transition-all hover:from-blue-700 hover:to-purple-700"
            >
              <Rocket className="h-5 w-5" />
              Begin Journey
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
