import { ReactNode, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  FileText,
  Brain,
  Shield,
  ClipboardList,
  Settings,
  BarChart2,
  FileBarChart,
  LogOut
} from 'lucide-react';

interface AdminLayoutProps {
  children: ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const menuSections = [
    {
      title: 'Dashboard',
      items: [
        { path: '/admin', icon: LayoutDashboard, label: 'Overview' },
        { path: '/admin/analytics', icon: BarChart2, label: 'Analytics' }
      ]
    },
    {
      title: 'Management',
      items: [
        { path: '/admin/students', icon: Users, label: 'Students' },
        { path: '/admin/courses', icon: BookOpen, label: 'Courses' },
        { path: '/admin/tests', icon: FileText, label: 'Tests' },
        { 
          path: '/admin/questions', 
          icon: ClipboardList, 
          label: 'Questions',
          subItems: [
            { path: '/admin/question-papers', label: 'Question Papers' },
            { path: '/admin/question-bank', label: 'Question Bank' },
            { path: '/admin/question-types', label: 'Question Types' }
          ]
        },
        { path: '/admin/reports', icon: FileBarChart, label: 'Reports' }
      ]
    },
    {
      title: 'System',
      items: [
        { path: '/admin/ai-settings', icon: Brain, label: 'AI Settings' },
        { path: '/admin/roles', icon: Shield, label: 'Roles & Permissions' },
        { path: '/admin/settings', icon: Settings, label: 'Settings' }
      ]
    }
  ];

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out transform ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0`}>
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-3 text-xl font-semibold text-[#094d88]">
              <Shield className="w-8 h-8" />
              <span>Admin Panel</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            {menuSections.map((section, index) => (
              <div key={index} className="mb-6">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-4 mb-2">
                  {section.title}
                </h3>
                <div className="space-y-1">
                  {section.items.map((item) => (
                    <div key={item.path} className="relative group">
                      <button
                        onClick={() => navigate(item.path)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                          ${location.pathname === item.path 
                            ? 'bg-[#094d88] text-white' 
                            : 'text-gray-700 hover:bg-[#094d88]/5 hover:text-[#094d88]'}`}
                      >
                        <item.icon className="w-5 h-5" />
                        <span>{item.label}</span>
                      </button>
                      
                      {/* Hover Menu for Questions */}
                      {item.subItems && (
                        <div className="absolute left-full top-0 ml-2 hidden group-hover:block">
                          <div className="py-2 bg-white rounded-lg shadow-lg border border-gray-200 w-48">
                            {item.subItems.map((subItem) => (
                              <button
                                key={subItem.path}
                                onClick={() => navigate(subItem.path)}
                                className="w-full px-4 py-2 text-left hover:bg-[#094d88]/5 text-gray-700 hover:text-[#094d88]"
                              >
                                {subItem.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </nav>

          {/* Logout Button */}
          <div className="p-4 border-t border-gray-200">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-[#10ac8b]/10 hover:text-[#10ac8b] transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`transition-all duration-300 ${
        isSidebarOpen ? 'lg:ml-64' : ''
      }`}>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}