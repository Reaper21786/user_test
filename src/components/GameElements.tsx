import { useState } from "react";
import { useGameStore } from "../store/useGameStore";
import { Trophy, Star, Zap, Award, Target, Flame, Gift, Sparkles, Crown, Shield } from "lucide-react";

export function LevelProgress() {
  const { level, xp } = useGameStore();
  const xpForNextLevel = (level + 1) * (level + 1) * 100;
  const currentLevelXP = level * level * 100;
  const progress = ((xp - currentLevelXP) / (xpForNextLevel - currentLevelXP)) * 100;

  return (
    <div className="rounded-xl bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
          <Trophy className="h-5 w-5" />
        </div>
        <div>
          <div className="font-medium">Level {level}</div>
          <div className="text-sm text-gray-600">{xp} XP</div>
        </div>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-gray-100">
        <div className="h-full rounded-full bg-brand-primary transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>
      <div className="mt-1 text-right text-xs text-gray-600">
        {Math.round(xpForNextLevel - xp)} XP to Level {level + 1}
      </div>
    </div>
  );
}

export function DailyStreak() {
  const { dailyStreak } = useGameStore();

  return (
    <div className="rounded-xl bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-secondary/10 text-brand-secondary">
          <Flame className="h-5 w-5" />
        </div>
        <div>
          <div className="font-medium">{dailyStreak} Day Streak</div>
          <div className="text-sm text-gray-600">Keep it up!</div>
        </div>
      </div>
    </div>
  );
}

export function QuestLog() {
  const { currentQuests, completeQuest } = useGameStore();

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm">
      <div className="border-b border-gray-200 p-4">
        <h2 className="font-semibold">Active Quests</h2>
      </div>
      <div className="divide-y divide-gray-200">
        {currentQuests.map((quest) => (
          <div key={quest.id} className="p-4">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                    quest.type === "daily"
                      ? "bg-brand-primary/10 text-brand-primary"
                      : quest.type === "weekly"
                        ? "bg-brand-secondary/10 text-brand-secondary"
                        : "bg-brand-accent/10 text-brand-accent"
                  }`}
                >
                  <Target className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-medium">{quest.title}</div>
                  <div className="text-sm text-gray-600">{quest.description}</div>
                </div>
              </div>
              {!quest.completed && (
                <button
                  onClick={() => completeQuest(quest.id)}
                  className="rounded-lg bg-brand-primary px-3 py-1 text-sm text-white transition-colors hover:bg-brand-primary/90"
                >
                  Complete
                </button>
              )}
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1 text-brand-primary">
                <Star className="h-4 w-4" />
                {quest.reward.xp} XP
              </div>
              <div className="flex items-center gap-1 text-brand-secondary">
                <Gift className="h-4 w-4" />
                {quest.reward.coins} Coins
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Achievements() {
  // const { achievements } = useGameStore();

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm">
      <div className="border-b border-gray-200 p-4">
        <h2 className="font-semibold">Achievements</h2>
      </div>
      <div className="grid grid-cols-2 gap-4 p-4">
        {/* {achievements.map(achievement => ( */}
        <div key={1} className="rounded-lg bg-gray-50 p-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <div className="font-medium">Achievement 1</div>
              <div className="text-sm text-gray-600">Description 1</div>
            </div>
          </div>
        </div>
        {/* ))} */}
      </div>
    </div>
  );
}

export function RewardPopup({ reward, onClose }: { reward: { xp: number; coins: number; message: string }; onClose: () => void }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-sm rounded-xl bg-white p-6 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
          <Sparkles className="h-8 w-8" />
        </div>
        <h3 className="mb-2 text-xl font-bold">Congratulations!</h3>
        <p className="mb-4 text-gray-600">{reward.message}</p>
        <div className="mb-6 flex justify-center gap-4">
          <div className="flex items-center gap-2 text-brand-primary">
            <Star className="h-5 w-5" />
            <span className="font-bold">+{reward.xp} XP</span>
          </div>
          <div className="flex items-center gap-2 text-brand-secondary">
            <Gift className="h-5 w-5" />
            <span className="font-bold">+{reward.coins} Coins</span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-full rounded-lg bg-brand-primary px-4 py-2 text-white transition-colors hover:bg-brand-primary/90"
        >
          Claim Reward
        </button>
      </div>
    </div>
  );
}
