import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { LevelProgress, DailyStreak, QuestLog, Achievements, RewardPopup } from '../components/GameElements';
import { useGameStore } from '../store/useGameStore';
import {
  TrendingUp,
  BookOpen,
  Target,
  Clock,
  Calendar,
  Brain,
  ChevronRight,
  Play,
  FileText,
  Video,
  Headphones,
  CheckCircle,
  AlertCircle,
  Star,
  GraduationCap,
  BarChart2,
  Book,
  Users
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export function DashboardPage() {
  const navigate = useNavigate();
  const [showReward, setShowReward] = useState<{ xp: number; coins: number; message: string } | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const userData = JSON.parse(localStorage.getItem('userData') || '{}');

  const subjects = ['Indian Polity', 'Economics', 'Geography', 'History'];
  
  const upcomingClasses = [
    {
      id: 1,
      subject: 'Indian Polity',
      topic: 'Constitutional Framework',
      time: '10:00 AM',
      duration: '2 hours',
      instructor: 'Dr. Rajesh Kumar'
    },
    {
      id: 2,
      subject: 'Economics',
      topic: 'Monetary Policy',
      time: '2:00 PM',
      duration: '1.5 hours',
      instructor: 'Prof. Sarah Williams'
    }
  ];

  const tasks = [
    {
      id: 1,
      title: 'Indian Economy Analysis',
      type: 'assignment',
      dueDate: '2025-02-15',
      priority: 'high',
      status: 'in_progress'
    },
    {
      id: 2,
      title: 'Geography Mock Test',
      type: 'test',
      dueDate: '2025-02-16',
      priority: 'high',
      status: 'pending'
    }
  ];

  const recommendedResources = [
    {
      id: 1,
      title: 'Constitutional Law Complete Guide',
      type: 'document',
      duration: '2 hours',
      rating: 4.8
    },
    {
      id: 2,
      title: 'Economic Reforms Lecture Series',
      type: 'video',
      duration: '1.5 hours',
      rating: 4.6
    },
    {
      id: 3,
      title: 'Geography Concepts Audio Course',
      type: 'audio',
      duration: '3 hours',
      rating: 4.7
    }
  ];

  const performanceData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Current'],
    datasets: [
      {
        label: 'Overall Progress',
        data: [65, 70, 75, 82, 85],
        borderColor: 'rgb(9, 77, 136)',
        backgroundColor: 'rgba(9, 77, 136, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  const subjectProgressData = {
    labels: subjects,
    datasets: [
      {
        label: 'Subject Progress',
        data: [85, 75, 80, 70],
        backgroundColor: 'rgba(9, 77, 136, 0.8)'
      }
    ]
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Gamification Elements */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <LevelProgress />
          <DailyStreak />
          <QuestLog />
        </div>

        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-brand-primary to-brand-secondary rounded-xl p-8 text-white">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold mb-2">Welcome back, {userData.name || 'Student'}!</h1>
              <p className="opacity-90">Here's your learning progress for today</p>
            </div>
            <button
              onClick={() => navigate('/test')}
              className="px-6 py-3 bg-white text-[#094d88] rounded-lg hover:bg-[#094d88]/5 transition-colors font-medium"
            >
              Take Assessment
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-5 h-5" />
                <span>Overall Progress</span>
              </div>
              <div className="text-2xl font-bold">85%</div>
              <div className="text-sm opacity-80">+5% this week</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5" />
                <span>Study Hours</span>
              </div>
              <div className="text-2xl font-bold">128h</div>
              <div className="text-sm opacity-80">12h this week</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5" />
                <span>Tasks Completed</span>
              </div>
              <div className="text-2xl font-bold">45/60</div>
              <div className="text-sm opacity-80">75% completion</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <BarChart2 className="w-5 h-5" />
                <span>Test Score Avg.</span>
              </div>
              <div className="text-2xl font-bold">82%</div>
              <div className="text-sm opacity-80">+3% improvement</div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <button
            onClick={() => navigate('/ai-lesson-plan')}
            className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all group border border-gray-200"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-primary/10 text-brand-primary rounded-lg flex items-center justify-center group-hover:bg-brand-primary/20 transition-colors">
                <Brain className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h3 className="font-medium">AI Lesson Plan</h3>
                <p className="text-sm text-gray-600">Get personalized study plan</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => navigate('/mentor')}
            className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all group border border-gray-200"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-secondary/10 text-brand-secondary rounded-lg flex items-center justify-center group-hover:bg-brand-secondary/20 transition-colors">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h3 className="font-medium">Connect Mentor</h3>
                <p className="text-sm text-gray-600">Get expert guidance</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => navigate('/resources')}
            className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all group border border-gray-200"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-primary/10 text-brand-primary rounded-lg flex items-center justify-center group-hover:bg-brand-primary/20 transition-colors">
                <Book className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h3 className="font-medium">Study Resources</h3>
                <p className="text-sm text-gray-600">Access learning materials</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => navigate('/classes')}
            className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all group border border-gray-200"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-secondary/10 text-brand-secondary rounded-lg flex items-center justify-center group-hover:bg-brand-secondary/20 transition-colors">
                <Users className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h3 className="font-medium">Join Classes</h3>
                <p className="text-sm text-gray-600">Attend live sessions</p>
              </div>
            </div>
          </button>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Performance Charts */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-lg font-semibold mb-6">Learning Progress</h2>
            <div className="h-80">
              <Line
                data={performanceData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    y: {
                      beginAtZero: true,
                      max: 100
                    }
                  }
                }}
              />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-lg font-semibold mb-6">Subject Performance</h2>
            <div className="h-80">
              <Bar
                data={subjectProgressData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    y: {
                      beginAtZero: true,
                      max: 100
                    }
                  }
                }}
              />
            </div>
          </div>

          {/* Upcoming Classes */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">Today's Classes</h2>
              <button
                onClick={() => navigate('/calendar')}
                className="text-sm text-[#094d88] hover:text-[#10ac8b]"
              >
                View Schedule
              </button>
            </div>
            <div className="space-y-4">
              {upcomingClasses.map(classItem => (
                <div key={classItem.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-[#094d88]/10 text-[#094d88] rounded-lg flex items-center justify-center">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium">{classItem.subject}</h3>
                    <p className="text-sm text-gray-600">{classItem.topic}</p>
                    <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                      <span>{classItem.time}</span>
                      <span>{classItem.duration}</span>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-brand-light rounded-lg transition-colors text-brand-primary">
                    <Play className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Tasks */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">Active Tasks</h2>
              <button
                onClick={() => navigate('/tasks')}
                className="text-sm text-[#094d88] hover:text-[#10ac8b]"
              >
                View All
              </button>
            </div>
            <div className="space-y-4">
              {tasks.map(task => (
                <div key={task.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    task.type === 'assignment' ? 'bg-brand-primary/10 text-brand-primary' : 'bg-brand-secondary/10 text-brand-secondary'
                  }`}>
                    {task.type === 'assignment' ? <FileText className="w-6 h-6" /> : <Target className="w-6 h-6" />}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium">{task.title}</h3>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-sm text-gray-600">Due {task.dueDate}</span>
                      <span className={`inline-flex items-center gap-1 text-sm ${
                        task.status === 'completed' ? 'text-[#10ac8b]' :
                        task.status === 'in_progress' ? 'text-yellow-600' :
                        'text-gray-600'
                      }`}>
                        {task.status === 'completed' ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : task.status === 'in_progress' ? (
                          <Clock className="w-4 h-4" />
                        ) : (
                          <AlertCircle className="w-4 h-4" />
                        )}
                        {task.status.replace('_', ' ').charAt(0).toUpperCase() + task.status.slice(1)}
                      </span>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-brand-light rounded-lg transition-colors text-brand-primary">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recommended Resources */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold">Recommended Resources</h2>
            <button
              onClick={() => navigate('/resources')}
              className="text-sm text-[#094d88] hover:text-[#10ac8b]"
            >
              Browse Library
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendedResources.map(resource => (
              <div key={resource.id} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    resource.type === 'document' ? 'bg-brand-primary/10 text-brand-primary' :
                    resource.type === 'video' ? 'bg-brand-secondary/10 text-brand-secondary' :
                    'bg-brand-primary/10 text-brand-primary'
                  }`}>
                    {resource.type === 'document' && <FileText className="w-6 h-6" />}
                    {resource.type === 'video' && <Video className="w-6 h-6" />}
                    {resource.type === 'audio' && <Headphones className="w-6 h-6" />}
                  </div>
                  <div>
                    <h3 className="font-medium line-clamp-1">{resource.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      {resource.duration}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1 text-yellow-600">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="font-medium">{resource.rating}</span>
                  </div>
                  <button className="p-2 hover:bg-brand-light rounded-lg transition-colors text-brand-primary">
                    <Play className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements Section */}
        <Achievements />

        {/* Reward Popup */}
        {showReward && (
          <RewardPopup
            reward={showReward}
            onClose={() => setShowReward(null)}
          />
        )}
      </div>
    </DashboardLayout>
  );
}