import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../layouts/DashboardLayout';
import {
  CheckCircle,
  Clock,
  Calendar,
  AlertCircle,
  BookOpen,
  FileText,
  Target,
  Filter,
  Plus,
  ChevronUp,
  Search,
  Star,
  XCircle,
  MoreVertical,
  Edit,
  Trash2,
  Download,
  Brain,
  ArrowRight
} from 'lucide-react';

interface Task {
  id: string;
  title: string;
  type: 'assignment' | 'test' | 'reading' | 'practice';
  subject: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'in_progress' | 'completed' | 'overdue';
  description: string;
  attachments?: {
    name: string;
    size: string;
    type: string;
  }[];
  progress?: number;
  score?: number;
  learningPath?: string;
}

const metrics = [
  {
    title: 'Total Tasks',
    value: '15',
    icon: FileText,
    color: 'indigo',
    trend: 'Updated just now'
  },
  {
    title: 'Completed',
    value: '8',
    icon: CheckCircle,
    color: 'green',
    trend: '+3 this week'
  },
  {
    title: 'In Progress',
    value: '5',
    icon: Clock,
    color: 'yellow',
    trend: '2 due today'
  },
  {
    title: 'Overdue',
    value: '2',
    icon: AlertCircle,
    color: 'red',
    trend: 'Action needed'
  }
];

export function TasksPage() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  // Get test data from localStorage
  const testData = localStorage.getItem('testData');
  const parsedTestData = testData ? JSON.parse(testData) : null;
  const testScore = parsedTestData ? 
    (parsedTestData.answers.filter((answer: number, index: number) => 
      answer === parsedTestData.questions[index].correct
    ).length / parsedTestData.questions.length) * 100 : 0;

  // If test score is below 80%, add a test retake task
  const failedTestTask = testScore < 80 && parsedTestData?.questions?.[0]?.subject ? {
    id: 'test-retake',
    title: `Retake ${parsedTestData.questions[0].subject} Test`,
    type: 'test',
    subject: parsedTestData.questions[0].subject,
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    priority: 'high',
    status: 'in_progress',
    description: `Previous score: ${Math.round(testScore)}%. Required score: 80%`,
    progress: 0,
    learningPath: parsedTestData.questions[0].subject
  } : null;

  // Sample tasks data
  const tasks: Task[] = [
    {
      id: '1',
      title: 'Indian Economy Analysis',
      type: 'assignment',
      subject: 'Economics',
      dueDate: '2025-02-15',
      priority: 'high',
      status: 'in_progress',
      description: 'Analyze the current state of Indian economy and its future prospects.',
      progress: 65,
      attachments: [
        { name: 'Guidelines.pdf', size: '2.4 MB', type: 'pdf' },
        { name: 'Reference Material.docx', size: '1.8 MB', type: 'doc' }
      ]
    },
    {
      id: '2',
      title: 'Geography Mock Test',
      type: 'test',
      subject: 'Geography',
      dueDate: '2025-02-16',
      priority: 'high',
      status: 'pending',
      description: 'Complete mock test covering Indian physical geography.',
      progress: 0
    },
    {
      id: '3',
      title: 'Constitutional Framework Study',
      type: 'reading',
      subject: 'Indian Polity',
      dueDate: '2025-02-14',
      priority: 'medium',
      status: 'completed',
      description: 'Study the fundamental rights and duties sections.',
      progress: 100,
      score: 92
    }
  ];

  // Add failed test task if it exists
  const allTasks = failedTestTask ? [failedTestTask, ...tasks] : tasks;

  const handleRetakeTest = (subject: string) => {
    // Store the subject in localStorage for the learning page
    localStorage.setItem('currentLearningTopic', JSON.stringify({
      subject,
      topic: 'Test Preparation',
      description: 'Preparing for test retake'
    }));

    // Navigate to the appropriate learning page
    navigate(`/ai-lesson-plan-2`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-50';
      case 'in_progress':
        return 'text-yellow-600 bg-yellow-50';
      case 'overdue':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'in_progress':
        return <Clock className="w-4 h-4" />;
      case 'overdue':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Tasks</h1>
          <button
            onClick={() => setShowTaskModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-[#094d88] text-white rounded-lg hover:bg-[#10ac8b] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add New Task
          </button>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 ${
                  metric.color === 'indigo' ? 'bg-[#094d88]/10 text-[#094d88]' :
                  metric.color === 'green' ? 'bg-[#10ac8b]/10 text-[#10ac8b]' :
                  metric.color === 'yellow' ? 'bg-[#094d88]/10 text-[#094d88]' :
                  'bg-[#094d88]/10 text-[#094d88]'
                } rounded-lg flex items-center justify-center`}>
                  <metric.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{metric.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                  <p className="text-sm text-[#10ac8b] flex items-center gap-1">
                    <ChevronUp className="w-4 h-4" />
                    {metric.trend}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tasks List */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">Current Tasks</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveFilter('all')}
                  className={`px-3 py-1 rounded-lg ${
                    activeFilter === 'all'
                      ? 'bg-[#094d88]/10 text-white'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setActiveFilter('pending')}
                  className={`px-3 py-1 rounded-lg ${
                    activeFilter === 'pending'
                      ? 'bg-[#094d88]/10 text-white'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  Pending
                </button>
                <button
                  onClick={() => setActiveFilter('completed')}
                  className={`px-3 py-1 rounded-lg ${
                    activeFilter === 'completed'
                      ? 'bg-[#094d88]/10 text-white'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  Completed
                </button>
              </div>
            </div>
          </div>

          <div className="divide-y divide-gray-200">
            {allTasks.map(task => (
              <div key={task.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      task.type === 'assignment' ? 'bg-[#094d88]/10 text-[#094d88]' :
                      task.type === 'test' ? 'bg-[#10ac8b]/10 text-[#10ac8b]' :
                      'bg-[#094d88]/10 text-[#094d88]'
                    }`}>
                      {task.type === 'assignment' && <FileText className="w-5 h-5" />}
                      {task.type === 'test' && <Target className="w-5 h-5" />}
                      {task.type === 'reading' && <BookOpen className="w-5 h-5" />}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{task.title}</h3>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-sm text-gray-600">{task.subject}</span>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          task.status === 'completed' ? 'bg-[#10ac8b]/10 text-[#10ac8b]' :
                          task.status === 'in_progress' ? 'bg-[#094d88]/10 text-[#094d88]' :
                          'bg-[#094d88]/10 text-[#094d88]'
                        }`}>
                          {task.status === 'completed' ? (
                            <CheckCircle className="w-4 h-4 mr-1" />
                          ) : task.status === 'in_progress' ? (
                            <Clock className="w-4 h-4 mr-1" />
                          ) : (
                            <AlertCircle className="w-4 h-4 mr-1" />
                          )}
                          {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                        </span>
                        {task.priority === 'high' && (
                          <span className="inline-flex items-center gap-1 text-yellow-600">
                            <Star className="w-4 h-4" />
                            High Priority
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mt-2">{task.description}</p>
                      
                      {task.progress !== undefined && (
                        <div className="mt-4">
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-600">Progress</span>
                            <span className="font-medium">{task.progress}%</span>
                          </div>
                          <div className="h-2 bg-gray-100 rounded-full">
                            <div
                              className="h-full bg-gradient-to-r from-[#094d88] to-[#10ac8b] rounded-full"
                              style={{ width: `${task.progress}%` }}
                            />
                          </div>
                        </div>
                      )}

                      {task.id === 'test-retake' && (
                        <button
                          onClick={() => handleRetakeTest(task.subject)}
                          className="mt-4 flex items-center gap-2 px-4 py-2 bg-[#094d88] text-white rounded-lg hover:bg-[#10ac8b] transition-colors text-sm"
                        >
                          <Brain className="w-4 h-4" />
                          <span>Start Learning</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        Due {new Date(task.dueDate).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="relative">
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Task Modal */}
      {showTaskModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full shadow-xl">
            <h3 className="text-xl font-semibold mb-6">Add New Task</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Task Title
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-[#094d88] focus:ring focus:ring-[#094d88]/20 focus:ring-opacity-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Subject
                  </label>
                  <select
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-[#094d88] focus:ring focus:ring-[#094d88]/20 focus:ring-opacity-50"
                  >
                    <option value="">Select Subject</option>
                    <option value="polity">Indian Polity</option>
                    <option value="economics">Economics</option>
                    <option value="geography">Geography</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Due Date
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-[#094d88] focus:ring focus:ring-[#094d88]/20 focus:ring-opacity-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Priority
                  </label>
                  <select
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-[#094d88] focus:ring focus:ring-[#094d88]/20 focus:ring-opacity-50"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-[#094d88] focus:ring focus:ring-[#094d88]/20 focus:ring-opacity-50"
                />
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setShowTaskModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-100 rounded-lg hover:bg-[#094d88]/10 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-[#094d88] text-white rounded-lg hover:bg-[#10ac8b] transition-colors"
                >
                  Add Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}