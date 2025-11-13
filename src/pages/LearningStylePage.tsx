import { useState, useEffect } from 'react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { 
  Brain, 
  Eye, 
  Headphones, 
  HandMetal, 
  BookOpen,
  Clock,
  Calendar,
  Target,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Play,
  FileText,
  Download,
  Video,
  Mic,
  PenTool,
  Book,
  Lightbulb,
  Sparkles,
  Zap,
  BarChart2,
  Star,
  Trophy,
  Medal,
  Rocket,
  Cpu,
  Layers,
  Activity,
  Settings,
  LineChart,
  PieChart,
  BarChart
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar, Pie, Radar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface LearningStyle {
  type: 'visual' | 'auditory' | 'reading' | 'kinesthetic';
  percentage: number;
  color: string;
  description: string;
  icon: any;
  recommendations: string[];
  tools: {
    name: string;
    type: string;
    description: string;
  }[];
}

interface StudyPreference {
  title: string;
  value: string;
  percentage: number;
  icon: any;
  description: string;
}

interface Recommendation {
  title: string;
  description: string;
  icon: any;
  color: string;
}

interface LearningMetrics {
  retentionRate: number;
  comprehensionScore: number;
  engagementLevel: number;
  adaptabilityIndex: number;
  weeklyProgress: number[];
  styleEffectiveness: {
    visual: number;
    auditory: number;
    reading: number;
    kinesthetic: number;
  };
}

export function LearningStylePage() {
  const [showAnimation, setShowAnimation] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'overview' | 'analytics' | 'recommendations'>('overview');
  const [showStyleDetails, setShowStyleDetails] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<LearningMetrics>({
    retentionRate: 85,
    comprehensionScore: 78,
    engagementLevel: 92,
    adaptabilityIndex: 88,
    weeklyProgress: [65, 70, 75, 82, 85, 88, 92],
    styleEffectiveness: {
      visual: 85,
      auditory: 60,
      reading: 75,
      kinesthetic: 70
    }
  });

  useEffect(() => {
    setShowAnimation(true);
  }, []);

  const learningStyles: LearningStyle[] = [
    {
      type: 'visual',
      percentage: 85,
      color: 'indigo',
      description: 'You learn best through visual aids and demonstrations',
      icon: Eye,
      recommendations: [
        'Use mind maps and diagrams',
        'Watch video tutorials',
        'Create visual summaries',
        'Use color coding in notes'
      ],
      tools: [
        {
          name: 'Mind Mapping Software',
          type: 'Software',
          description: 'Create visual connections between concepts'
        },
        {
          name: 'Video Tutorials',
          type: 'Content',
          description: 'Visual explanations of complex topics'
        }
      ]
    },
    {
      type: 'auditory',
      percentage: 60,
      color: 'pink',
      description: 'You process information effectively through listening and discussion',
      icon: Headphones,
      recommendations: [
        'Record and listen to lectures',
        'Participate in group discussions',
        'Use verbal mnemonics',
        'Explain concepts aloud'
      ],
      tools: [
        {
          name: 'Audio Books',
          type: 'Content',
          description: 'Listen to educational content'
        },
        {
          name: 'Voice Notes',
          type: 'Tool',
          description: 'Record and review your thoughts'
        }
      ]
    },
    {
      type: 'reading',
      percentage: 75,
      color: 'amber',
      description: 'You learn effectively through reading and writing',
      icon: BookOpen,
      recommendations: [
        'Take detailed notes',
        'Read textbooks thoroughly',
        'Write summaries',
        'Create written outlines'
      ],
      tools: [
        {
          name: 'Digital Notes',
          type: 'Tool',
          description: 'Organize and review written content'
        },
        {
          name: 'Study Guides',
          type: 'Content',
          description: 'Comprehensive written materials'
        }
      ]
    },
    {
      type: 'kinesthetic',
      percentage: 70,
      color: 'teal',
      description: 'You learn through hands-on activities and practice',
      icon: HandMetal,
      recommendations: [
        'Use practical exercises',
        'Create physical models',
        'Take frequent study breaks',
        'Use role-playing'
      ],
      tools: [
        {
          name: 'Interactive Simulations',
          type: 'Software',
          description: 'Hands-on learning experiences'
        },
        {
          name: 'Practice Exercises',
          type: 'Activity',
          description: 'Physical engagement with concepts'
        }
      ]
    }
  ];

  const progressData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7'],
    datasets: [
      {
        label: 'Learning Progress',
        data: metrics.weeklyProgress,
        borderColor: 'rgb(79, 70, 229)',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const effectivenessData = {
    labels: ['Visual', 'Auditory', 'Reading', 'Kinesthetic'],
    datasets: [
      {
        label: 'Style Effectiveness',
        data: Object.values(metrics.styleEffectiveness),
        backgroundColor: 'rgba(79, 70, 229, 0.2)',
        borderColor: 'rgb(79, 70, 229)',
        borderWidth: 2,
        pointBackgroundColor: 'rgb(79, 70, 229)',
      }
    ]
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#094d88] to-[#10ac8b] rounded-xl p-8 text-white">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-bold mb-4">Your Learning Profile</h1>
            <p className="text-lg opacity-90">
              Understanding your learning style helps optimize your study approach and improves retention
            </p>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-4 gap-6 mt-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-sm opacity-80">Retention Rate</div>
                <div className="text-2xl font-bold">{metrics.retentionRate}%</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-sm opacity-80">Comprehension</div>
                <div className="text-2xl font-bold">{metrics.comprehensionScore}%</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-sm opacity-80">Engagement</div>
                <div className="text-2xl font-bold">{metrics.engagementLevel}%</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-sm opacity-80">Adaptability</div>
                <div className="text-2xl font-bold">{metrics.adaptabilityIndex}%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-4 border-b border-gray-200">
          <button
            onClick={() => setSelectedTab('overview')}
            className={`px-4 py-2 font-medium transition-colors ${
              selectedTab === 'overview'
                ? 'text-[#094d88] border-b-2 border-[#094d88]'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setSelectedTab('analytics')}
            className={`px-4 py-2 font-medium transition-colors ${
              selectedTab === 'analytics'
                ? 'text-[#094d88] border-b-2 border-[#094d88]'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Analytics
          </button>
          <button
            onClick={() => setSelectedTab('recommendations')}
            className={`px-4 py-2 font-medium transition-colors ${
              selectedTab === 'recommendations'
                ? 'text-[#094d88] border-b-2 border-[#094d88]'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Recommendations
          </button>
        </div>

        {selectedTab === 'overview' && (
          <div className="space-y-6">
            {/* Learning Style Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {learningStyles.map(style => (
                <div
                  key={style.type}
                  className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-all cursor-pointer"
                  onClick={() => setShowStyleDetails(style.type)}
                >
                  <div className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`w-12 h-12 bg-${style.color}-50 text-${style.color}-600 rounded-lg flex items-center justify-center`}>
                        <style.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-medium capitalize">{style.type}</h3>
                        <div className="text-sm text-gray-600">{style.percentage}% affinity</div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#094d88] rounded-full transition-all duration-1000"
                          style={{ width: showAnimation ? `${style.percentage}%` : '0%' }}
                        />
                      </div>
                      <p className="text-sm text-gray-600">{style.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Style Details Modal */}
            {showStyleDetails && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
                <div className="bg-white rounded-xl max-w-2xl w-full p-6">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 bg-${learningStyles.find(s => s.type === showStyleDetails)?.color}-50 text-${learningStyles.find(s => s.type === showStyleDetails)?.color}-600 rounded-lg flex items-center justify-center`}>
                        {React.createElement(learningStyles.find(s => s.type === showStyleDetails)?.icon as any, { className: 'w-6 h-6' })}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold capitalize">{showStyleDetails} Learner</h3>
                        <p className="text-gray-600">{learningStyles.find(s => s.type === showStyleDetails)?.percentage}% affinity</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowStyleDetails(null)}
                      className="p-2 hover:bg-gray-100 rounded-lg"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="font-medium mb-3">Recommendations</h4>
                      <div className="grid grid-cols-2 gap-4">
                        {learningStyles
                          .find(s => s.type === showStyleDetails)
                          ?.recommendations.map((rec, index) => (
                            <div key={index} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                              <ChevronRight className="w-4 h-4 text-[#094d88]" />
                              <span className="text-sm">{rec}</span>
                            </div>
                          ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-3">Recommended Tools</h4>
                      <div className="grid grid-cols-2 gap-4">
                        {learningStyles
                          .find(s => s.type === showStyleDetails)
                          ?.tools.map((tool, index) => (
                            <div key={index} className="p-4 bg-gray-50 rounded-lg">
                              <div className="font-medium mb-1">{tool.name}</div>
                              <div className="text-sm text-gray-600">{tool.description}</div>
                              <div className="text-xs text-[#094d88] mt-2">{tool.type}</div>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {selectedTab === 'analytics' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Progress Chart */}
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-semibold mb-6">Learning Progress</h3>
              <div className="h-80">
                <Line
                  data={progressData}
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

            {/* Style Effectiveness */}
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-semibold mb-6">Style Effectiveness</h3>
              <div className="h-80">
                <Radar
                  data={effectivenessData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                      r: {
                        beginAtZero: true,
                        max: 100
                      }
                    }
                  }}
                />
              </div>
            </div>

            {/* Detailed Metrics */}
            <div className="bg-white p-6 rounded-xl shadow-sm lg:col-span-2">
              <h3 className="text-lg font-semibold mb-6">Learning Metrics</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600">
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Retention</div>
                      <div className="text-xl font-bold">{metrics.retentionRate}%</div>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#094d88] rounded-full"
                      style={{ width: `${metrics.retentionRate}%` }}
                    />
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
                      <Target className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Comprehension</div>
                      <div className="text-xl font-bold">{metrics.comprehensionScore}%</div>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#10ac8b] rounded-full"
                      style={{ width: `${metrics.comprehensionScore}%` }}
                    />
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">
                      <Activity className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Engagement</div>
                      <div className="text-xl font-bold">{metrics.engagementLevel}%</div>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#094d88] rounded-full"
                      style={{ width: `${metrics.engagementLevel}%` }}
                    />
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center text-yellow-600">
                      <Settings className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Adaptability</div>
                      <div className="text-xl font-bold">{metrics.adaptabilityIndex}%</div>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#10ac8b] rounded-full"
                      style={{ width: `${metrics.adaptabilityIndex}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedTab === 'recommendations' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {learningStyles.map(style => (
              <div key={style.type} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-12 h-12 bg-${style.color}-50 text-${style.color}-600 rounded-lg flex items-center justify-center`}>
                    <style.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-medium capitalize">{style.type} Learning</h3>
                    <p className="text-sm text-gray-600">{style.percentage}% affinity</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {style.recommendations.map((rec, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <ChevronRight className="w-4 h-4 text-[#094d88] flex-shrink-0" />
                      <span className="text-sm">{rec}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <h4 className="font-medium text-sm text-gray-700 mb-3">Recommended Tools</h4>
                  <div className="space-y-3">
                    {style.tools.map((tool, index) => (
                      <div key={index} className="p-3 bg-gray-50 rounded-lg">
                        <div className="font-medium text-sm">{tool.name}</div>
                        <p className="text-sm text-gray-600 mt-1">{tool.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}