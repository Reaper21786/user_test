import { DashboardLayout } from '../layouts/DashboardLayout';
import { 
  UserCog, 
  Video, 
  MessageSquare, 
  Calendar, 
  Star, 
  Clock, 
  GraduationCap, 
  Award, 
  Target, 
  Book, 
  FileText,
  Download,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  ChevronRight
} from 'lucide-react';

export function MentorPage() {
  const mentor = {
    name: 'Dr. Sarah Williams',
    role: 'Primary Academic Mentor',
    expertise: ['Indian Polity', 'International Relations', 'Economics'],
    experience: '15+ years',
    rating: 4.9,
    reviews: 245,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    availability: 'Available Now',
    nextSession: '2024-02-15T10:00:00'
  };

  const assignments = [
    {
      id: 1,
      title: 'Indian Economy Analysis',
      dueDate: '2024-02-20',
      status: 'pending',
      type: 'Research Paper',
      feedback: null
    },
    {
      id: 2,
      title: 'Constitutional Framework Study',
      dueDate: '2024-02-15',
      status: 'completed',
      type: 'Case Study',
      feedback: 'Excellent analysis of fundamental rights. Consider adding more recent Supreme Court judgments.'
    },
    {
      id: 3,
      title: 'Current Affairs Weekly Review',
      dueDate: '2024-02-18',
      status: 'in_progress',
      type: 'Report',
      feedback: null
    }
  ];

  const studyMaterials = [
    {
      id: 1,
      title: 'Advanced Constitutional Law Notes',
      type: 'PDF',
      size: '2.5 MB',
      date: '2024-02-10'
    },
    {
      id: 2,
      title: 'Economic Reforms Case Studies',
      type: 'DOCX',
      size: '1.8 MB',
      date: '2024-02-12'
    },
    {
      id: 3,
      title: 'International Relations Framework',
      type: 'PDF',
      size: '3.2 MB',
      date: '2024-02-14'
    }
  ];

  const progressMetrics = [
    {
      subject: 'Indian Polity',
      progress: 85,
      trend: '+5%',
      lastTest: 92
    },
    {
      subject: 'Economics',
      progress: 78,
      trend: '+3%',
      lastTest: 85
    },
    {
      subject: 'International Relations',
      progress: 72,
      trend: '+7%',
      lastTest: 88
    }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Mentor Header */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-start gap-6">
            <img
              src={mentor.image}
              alt={mentor.name}
              className="w-24 h-24 rounded-full object-cover"
            />
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{mentor.name}</h1>
                  <p className="text-[#094d88] font-medium">{mentor.role}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Star className="w-4 h-4 text-[#10ac8b]" />
                    <span className="text-sm text-gray-600">
                      {mentor.rating} ({mentor.reviews} reviews)
                    </span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-[#094d88] text-white rounded-lg hover:bg-[#10ac8b] transition-colors">
                    <Video className="w-4 h-4" />
                    <span>Start Session</span>
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <MessageSquare className="w-4 h-4" />
                    <span>Message</span>
                  </button>
                </div>
              </div>
              
              <div className="mt-4 flex gap-4">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{mentor.experience} Experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{mentor.availability}</span>
                </div>
              </div>

              <div className="mt-4">
                <div className="text-sm font-medium text-gray-700 mb-2">Expertise</div>
                <div className="flex flex-wrap gap-2">
                  {mentor.expertise.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-[#094d88]/10 text-[#094d88] rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {progressMetrics.map((metric, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-semibold text-gray-900">{metric.subject}</h3>
                <span className="text-[#10ac8b] text-sm flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  {metric.trend}
                </span>
              </div>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Overall Progress</span>
                  <span className="font-medium">{metric.progress}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#094d88] rounded-full"
                    style={{ width: `${metric.progress}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Target className="w-4 h-4" />
                <span>Last Test Score: {metric.lastTest}%</span>
              </div>
            </div>
          ))}
        </div>

        {/* Assignments & Materials */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Assignments */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">Current Assignments</h2>
              <button className="text-sm text-[#094d88] hover:text-[#10ac8b]">View All</button>
            </div>
            <div className="space-y-4">
              {assignments.map(assignment => (
                <div key={assignment.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    assignment.status === 'completed' 
                      ? 'bg-[#10ac8b]/10 text-[#10ac8b]'
                      : assignment.status === 'in_progress' ? 'bg-[#094d88]/10 text-[#094d88]'
                      : 'bg-[#094d88]/10 text-[#094d88]'
                  }`}>
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <h3 className="font-medium text-gray-900">{assignment.title}</h3>
                      <span className="text-sm text-gray-600">Due {assignment.dueDate}</span>
                    </div>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-sm text-gray-600">{assignment.type}</span>
                      <span className={`inline-flex items-center gap-1 text-sm ${
                        assignment.status === 'completed' ? 'text-[#10ac8b]'
                        : assignment.status === 'in_progress' ? 'text-[#094d88]'
                        : 'text-gray-600'
                      }`}>
                        {assignment.status === 'completed' ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : assignment.status === 'in_progress' ? (
                          <Clock className="w-4 h-4" />
                        ) : (
                          <AlertCircle className="w-4 h-4" />
                        )}
                        {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
                      </span>
                    </div>
                    {assignment.feedback && (
                      <p className="text-sm text-gray-600 mt-2">{assignment.feedback}</p>
                    )}
                  </div>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Study Materials */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">Study Materials</h2>
              <button className="text-sm text-[#094d88] hover:text-[#10ac8b]">View All</button>
            </div>
            <div className="space-y-4">
              {studyMaterials.map(material => (
                <div key={material.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-[#094d88]/10 text-[#094d88] rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{material.title}</h3>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-sm text-gray-600">{material.type}</span>
                      <span className="text-sm text-gray-600">{material.size}</span>
                      <span className="text-sm text-gray-600">Added {material.date}</span>
                    </div>
                  </div>
                  <button className="flex items-center gap-2 px-3 py-1 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <Download className="w-4 h-4" />
                    <span className="text-sm">Download</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Next Session */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-4">Next Session</h2>
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-[#094d88]/10 text-[#094d88] rounded-lg flex items-center justify-center">
              <Calendar className="w-8 h-8" />
            </div>
            <div>
              <div className="font-medium text-gray-900">
                {new Date(mentor.nextSession).toLocaleDateString(undefined, { 
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
              <div className="text-gray-600">
                {new Date(mentor.nextSession).toLocaleTimeString([], { 
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
              <div className="text-sm text-gray-600 mt-1">Topic: Advanced Constitutional Framework</div>
            </div>
            <div className="ml-auto">
              <button className="px-4 py-2 bg-[#094d88] text-white rounded-lg hover:bg-[#10ac8b] transition-colors">
                Join Session
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}