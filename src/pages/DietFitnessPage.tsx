import { useState } from 'react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import {
  Utensils,
  Droplet,
  Moon,
  Heart,
  Edit,
  Plus,
  ChevronRight,
  Activity,
  Clock,
  Calendar,
  Target,
  TrendingUp,
  Settings,
  Dumbbell,
  Flame
} from 'lucide-react';

export function DietFitnessPage() {
  const [selectedTab, setSelectedTab] = useState<'diet' | 'nutrition' | 'exercise' | 'sleep' | 'mental'>('diet');

  const metrics = {
    calories: 2450,
    water: '2.5L',
    sleep: '7.5h',
    stress: 'Low'
  };

  const mealPlan = [
    {
      time: '7:30 AM',
      type: 'Breakfast',
      meal: 'Oatmeal with fruits and nuts',
      calories: 450
    },
    {
      time: '10:30 AM',
      type: 'Snack',
      meal: 'Mixed nuts and green tea',
      calories: 200
    },
    {
      time: '1:00 PM',
      type: 'Lunch',
      meal: 'Quinoa bowl with vegetables',
      calories: 550
    }
  ];

  const nutritionBreakdown = {
    proteins: 75,
    carbs: 60,
    fats: 40
  };

  const workoutSchedule = [
    {
      time: 'Morning',
      activity: 'Yoga',
      duration: '30 mins',
      type: 'Focus & Flexibility'
    },
    {
      time: 'Evening',
      activity: 'Walking',
      duration: '45 mins',
      type: 'Light Cardio'
    }
  ];

  const sleepAnalysis = [
    {
      date: 'Yesterday',
      duration: '7.5 hours',
      quality: 'Good'
    },
    {
      date: 'March 25',
      duration: '8 hours',
      quality: 'Excellent'
    },
    {
      date: 'March 24',
      duration: '6.5 hours',
      quality: 'Fair'
    }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-[#094d88] to-[#10ac8b] rounded-xl p-6 text-white">
            <div className="flex items-center gap-3 mb-2">
              <Utensils className="w-5 h-5" />
              <span>Calories Today</span>
            </div>
            <div className="text-3xl font-bold">{metrics.calories}</div>
            <div className="text-sm opacity-80">Target: 2,800</div>
          </div>

          <div className="bg-gradient-to-br from-[#094d88] to-[#10ac8b] rounded-xl p-6 text-white">
            <div className="flex items-center gap-3 mb-2">
              <Droplet className="w-5 h-5" />
              <span>Water Intake</span>
            </div>
            <div className="text-3xl font-bold">{metrics.water}</div>
            <div className="text-sm opacity-80">Target: 3.0L</div>
          </div>

          <div className="bg-gradient-to-br from-[#094d88] to-[#10ac8b] rounded-xl p-6 text-white">
            <div className="flex items-center gap-3 mb-2">
              <Moon className="w-5 h-5" />
              <span>Sleep Duration</span>
            </div>
            <div className="text-3xl font-bold">{metrics.sleep}</div>
            <div className="text-sm opacity-80">Target: 8h</div>
          </div>

          <div className="bg-gradient-to-br from-[#094d88] to-[#10ac8b] rounded-xl p-6 text-white">
            <div className="flex items-center gap-3 mb-2">
              <Heart className="w-5 h-5" />
              <span>Stress Level</span>
            </div>
            <div className="text-3xl font-bold">{metrics.stress}</div>
            <div className="text-sm opacity-80">Based on HRV</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-4 border-b border-gray-200">
          <button
            onClick={() => setSelectedTab('diet')}
            className={`px-4 py-2 font-medium transition-colors ${
              selectedTab === 'diet'
                ? 'text-[#094d88] border-b-2 border-[#094d88]'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Diet Plan
          </button>
          <button
            onClick={() => setSelectedTab('nutrition')}
            className={`px-4 py-2 font-medium transition-colors ${
              selectedTab === 'nutrition'
                ? 'text-[#094d88] border-b-2 border-[#094d88]'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Nutrition
          </button>
          <button
            onClick={() => setSelectedTab('exercise')}
            className={`px-4 py-2 font-medium transition-colors ${
              selectedTab === 'exercise'
                ? 'text-[#094d88] border-b-2 border-[#094d88]'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Exercise
          </button>
          <button
            onClick={() => setSelectedTab('sleep')}
            className={`px-4 py-2 font-medium transition-colors ${
              selectedTab === 'sleep'
                ? 'text-[#094d88] border-b-2 border-[#094d88]'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Sleep
          </button>
          <button
            onClick={() => setSelectedTab('mental')}
            className={`px-4 py-2 font-medium transition-colors ${
              selectedTab === 'mental'
                ? 'text-[#094d88] border-b-2 border-[#094d88]'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Mental Fitness
          </button>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Today's Meal Plan */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">Today's Meal Plan</h2>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Edit className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="divide-y divide-gray-200">
              {mealPlan.map((meal, index) => (
                <div key={index} className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-600">{meal.time}</div>
                      <div className="font-medium">{meal.type}</div>
                      <div className="text-sm text-gray-600 mt-1">{meal.meal}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{meal.calories}</div>
                      <div className="text-sm text-gray-600">calories</div>
                    </div>
                  </div>
                </div>
              ))}
              <div className="p-4">
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2 border-2 border-dashed border-gray-200 rounded-lg hover:border-indigo-200 transition-colors text-gray-600 hover:text-indigo-600">
                  <Plus className="w-4 h-4" />
                  <span>Add Meal</span>
                </button>
              </div>
            </div>
          </div>

          {/* Nutrition Breakdown */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold">Nutrition Breakdown</h2>
            </div>
            <div className="p-6 space-y-6">
              {Object.entries(nutritionBreakdown).map(([nutrient, percentage]) => (
                <div key={nutrient}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium capitalize">{nutrient}</span>
                    <span>{percentage}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        nutrient === 'proteins'
                          ? 'bg-indigo-600'
                          : nutrient === 'carbs'
                          ? 'bg-yellow-500'
                          : 'bg-green-500'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Workout Schedule */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">Workout Schedule</h2>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="divide-y divide-gray-200">
              {workoutSchedule.map((workout, index) => (
                <div key={index} className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center">
                        <Activity className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-medium">{workout.activity}</div>
                        <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {workout.duration}
                          </div>
                          <span>{workout.type}</span>
                        </div>
                      </div>
                    </div>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sleep Analysis */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold">Sleep Analysis</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {sleepAnalysis.map((sleep, index) => (
                <div key={index} className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{sleep.date}</div>
                      <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Moon className="w-4 h-4" />
                          {sleep.duration}
                        </div>
                        <span className={`${
                          sleep.quality === 'Excellent'
                            ? 'text-green-600'
                            : sleep.quality === 'Good'
                            ? 'text-blue-600'
                            : 'text-yellow-600'
                        }`}>
                          {sleep.quality}
                        </span>
                      </div>
                    </div>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}