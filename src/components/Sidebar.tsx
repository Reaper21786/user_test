import { resetStore } from "@/redux/Store";
import {
  BookOpen,
  Brain,
  Calendar,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Cpu,
  Dumbbell,
  FileText,
  GraduationCap,
  Laptop,
  LayoutDashboard,
  Lightbulb,
  LogOut,
  Map,
  Search,
  Target,
  TrendingUp,
  X
} from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useLogoutApiMutation } from "../redux/apiService/onBoardingApisService";
import { useBatchesQuery, useProfileGetQuery } from "../redux/apiService/userProfileApisService";
import { useAppDispatch } from "../redux/hooks";
import { resetUserData } from "../redux/Slices/userData";
import { resetUser } from "../redux/Slices/userPersist";

export function Sidebar() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const location = useLocation();
  const { data: userData } = useProfileGetQuery({});
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const { data: batchesData } = useBatchesQuery({
    page: currentPage,
    limit: itemsPerPage
  });
  const [logoutApi] = useLogoutApiMutation();
  const [showBatchesModal, setShowBatchesModal] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const menuSections = [
    {
      title: "Dashboard",
      items: [
        { path: "/dashboard", icon: LayoutDashboard, label: "Overview" },
        // { path: "/ai-lesson-plan", icon: Brain, label: "AI Lesson Plan" },
        {
          path: "/exam-live",
          icon: FileText,
          label: "Live Exam",
          disabled: false,
          children: ["/mcq-exam", "/results2"]
        }
        // { path: "/lms-dashboard", icon: GraduationCap, label: "LMS Dashboard" }
        // { path: "/ai-chat-assistant", icon: Laptop, label: "AI Chat Assistant" }
      ]
    },
    {
      title: "Study",
      items: [
        { path: "/calendar", icon: Calendar, label: "Calendar" },
        {
          path: "/classes",
          icon: BookOpen,
          label: "Classes",
          disabled: false
        },
        // {
        //   path: "/performance",
        //   icon: TrendingUp,
        //   label: "Performance",
        //   disabled: false
        // },
        // { path: "/tasks", icon: CheckSquare, label: "Tasks", disabled: false },
        // {
        //   path: "/resources",
        //   icon: BookOpen,
        //   label: "Study Resources",
        //   disabled: false
        // },
        { path: "/syllabus", icon: Map, label: "Syllabus", disabled: false }
      ]
    },
    {
      title: "Development",
      items: [
        // { path: "/skills", icon: Target, label: "Skills", disabled: false },
        {
          path: "/question-generation",
          icon: FileText,
          label: "Practice Test"
        },
        {
          path: "/discriptive-exam",
          icon: ClipboardCheck,
          label: "Discriptive Exam"
        }
      ]
    }
    // {
    //   title: "Personal",
    //   items: [
    //     {
    //       path: "/learning-style",
    //       icon: Lightbulb,
    //       label: "Learning Style",
    //       disabled: false
    //     },
    //     {
    //       path: "/mentor",
    //       icon: GraduationCap,
    //       label: "Mentor",
    //       disabled: false
    //     },
    //     {
    //       path: "/diet-fitness",
    //       icon: Dumbbell,
    //       label: "Diet & Fitness",
    //       disabled: false
    //     },
    //     {
    //       path: "/smart-gadgets",
    //       icon: Laptop,
    //       label: "Smart Gadgets",
    //       disabled: false
    //     }
    //   ]
    // }
  ];

  const totalPages = Math.ceil((batchesData?.total || 0) / itemsPerPage);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleLogout = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = async () => {
    setIsLoggingOut(true);
    try {
      dispatch(resetUser());
      dispatch(resetUserData());
      await logoutApi({});
      dispatch(resetStore());
      localStorage.clear();
      navigate("/login");
    } catch (error) {
      localStorage.clear();
      navigate("/login");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <>
      <aside className="fixed left-0 top-0 flex h-screen w-72 min-w-72 flex-col border-r border-gray-200 bg-white">
        <motion.div
          className="flex items-center justify-center border-b border-gray-200 p-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <img src="/Logo.png" alt="Edgeup Logo" className="h-12 object-contain" />
        </motion.div>

        {/* User Profile */}
        <motion.div
          className="mx-4 mb-6 mt-4 rounded-xl bg-brand-primary/5 p-6 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {false && (
            <div className="relative">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-white shadow-md">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-16 w-16 text-brand-primary/30">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M12 12c-4 0-8 2-8 6v2h16v-2c0-4-4-6-8-6z" />
                </svg>
              </div>
            </div>
          )}
          <h3 className="font-semibold text-gray-900">{userData?.name || "Student"}</h3>
          <h3 className="font-semibold text-gray-900">{userData?.email || "Email"}</h3>
          <p className="text-sm font-medium text-brand-primary">{userData?.examTarget?.name || "Target Exam"}</p>
          <p className="text-sm text-gray-500">Expected: {userData?.examYear || "Target Exam Date"}</p>

          <div className="mx-auto mt-4 flex items-center justify-center gap-2">
            <motion.div
              className="rounded-full bg-white px-3 py-1 text-sm font-medium text-brand-primary shadow-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {batchesData?.data?.length || 0} Batches
            </motion.div>
            <motion.button
              onClick={() => setShowBatchesModal(true)}
              className="rounded-full bg-brand-primary px-3 py-1 text-sm font-medium text-white shadow-sm hover:bg-brand-primary/90"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 4px 12px rgba(16, 172, 139, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              View All
            </motion.button>
          </div>
        </motion.div>

        {/* Search */}
        {false && (
          <div className="mb-6 px-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full rounded-lg border-2 border-gray-200 py-2 pl-10 pr-4 focus:border-brand-primary focus:ring focus:ring-brand-primary/20 focus:ring-opacity-50"
              />
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4">
          {menuSections.map((section, index) => (
            <motion.div
              key={index}
              className="mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3 className="mb-2 px-4 text-xs font-semibold uppercase tracking-wider text-gray-400">{section.title}</h3>
              <div className="space-y-1">
                {section.items.map((item: any, itemIndex: number) => (
                  <motion.div key={item.path} className="group relative">
                    <motion.button
                      onClick={() => {
                        if (!item?.disabled) {
                          navigate(item.path);
                        }
                      }}
                      disabled={false}
                      className={`group relative flex w-full items-center gap-3 overflow-hidden rounded-lg px-4 py-3 transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${
                        location.pathname.includes(item.path) ||
                        (item?.children && item?.children?.some((child: string) => location.pathname.includes(child)))
                          ? "bg-brand-primary text-white"
                          : "text-gray-700 hover:bg-brand-primary/5 hover:text-brand-primary"
                      }`}
                      whileHover={{
                        scale: 1.02,
                        boxShadow: "0 4px 12px rgba(16, 172, 139, 0.15)",
                        transition: { duration: 0.2, ease: "easeOut" }
                      }}
                      whileTap={{
                        scale: 0.98,
                        transition: { duration: 0.1 }
                      }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: itemIndex * 0.05 }}
                    >
                      {location.pathname !== item.path && (
                        <motion.span
                          className="absolute left-0 top-0 -z-10 h-full w-0 bg-brand-primary/10"
                          whileHover={{ width: "100%" }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                      <motion.div whileHover={{ rotate: 5 }} transition={{ duration: 0.2 }}>
                        <item.icon className="h-5 w-5" />
                      </motion.div>
                      <span>{item.label}</span>
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}

          {/* AI Digital Twin - Special Styling */}
          {false && (
            <motion.button
              onClick={() => navigate("/ai-twin")}
              className="mt-4 flex w-full items-center gap-3 rounded-lg bg-gradient-to-r from-brand-primary to-brand-secondary px-4 py-3 text-white shadow-md transition-all hover:from-brand-secondary hover:to-brand-accent hover:shadow-lg"
              whileHover={{
                scale: 1.02,
                boxShadow: "0 8px 25px rgba(16, 172, 139, 0.3)"
              }}
              whileTap={{ scale: 0.98 }}
            >
              <Cpu className="h-5 w-5" />
              <span className="font-semibold">AI Digital Twin</span>
            </motion.button>
          )}
        </nav>

        {/* Monthly Progress */}
        {false && (
          <div className="p-4">
            <div className="rounded-lg bg-white p-4 shadow-sm">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-medium">Monthly Progress</h3>
                <span className="font-semibold text-brand-primary">75%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-brand-primary/10">
                <div className="h-full rounded-full bg-brand-primary" style={{ width: "75%" }} />
              </div>
            </div>
          </div>
        )}

        {/* Logout */}
        <div className="border-t border-gray-200 p-4">
          <motion.button
            onClick={handleLogout}
            className="group relative flex w-full items-center gap-3 overflow-hidden rounded-lg px-4 py-3 text-gray-700 transition-colors hover:bg-red-50 hover:text-red-600"
            whileHover={{
              scale: 1.02,
              boxShadow: "0 4px 12px rgba(239, 68, 68, 0.15)",
              transition: { duration: 0.2, ease: "easeOut" }
            }}
            whileTap={{
              scale: 0.98,
              transition: { duration: 0.1 }
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <motion.span
              className="absolute left-0 top-0 -z-10 h-full w-0 bg-red-50"
              whileHover={{ width: "100%" }}
              transition={{ duration: 0.3 }}
            />
            <motion.div whileHover={{ rotate: 5 }} transition={{ duration: 0.2 }}>
              <LogOut className="h-5 w-5" />
            </motion.div>
            <span>Logout</span>
          </motion.button>
        </div>
      </aside>

      {/* Batches Modal */}
      {showBatchesModal && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="w-[600px] rounded-lg bg-white p-6 shadow-xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Your Batches</h3>
              <motion.button
                onClick={() => setShowBatchesModal(false)}
                className="rounded-full p-1 hover:bg-gray-100"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className="h-5 w-5 text-gray-500" />
              </motion.button>
            </div>

            {/* Table View */}
            <div className="mb-4 overflow-hidden rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Batch Name</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Description</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {batchesData?.data?.map((batch: any, index: number) => (
                    <motion.tr
                      key={batch.userId}
                      className="hover:bg-gray-50"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-brand-primary">{batch?.batch?.name}</td>
                      <td className="px-4 py-3 text-sm text-gray-500">
                        <div className="max-w-xs truncate">{batch?.batch?.description || "No description available"}</div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm">
                        <span className="inline-flex rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800">Active</span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {false && (
              <div className="flex items-center justify-between border-t border-gray-200 px-4 py-3">
                <div className="flex items-center gap-2">
                  <motion.button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="rounded-md p-1 text-gray-500 hover:bg-gray-100 disabled:opacity-50"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </motion.button>
                  <span className="text-sm text-gray-700">
                    Page {currentPage} of {totalPages}
                  </span>
                  <motion.button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="rounded-md p-1 text-gray-500 hover:bg-gray-100 disabled:opacity-50"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </motion.button>
                </div>
                <div className="text-sm text-gray-700">
                  Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, batchesData?.total || 0)} of{" "}
                  {batchesData?.total || 0} batches
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg"
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-6 flex items-center justify-center">
              <h2 className="text-center text-2xl font-semibold text-gray-900">Confirm Logout</h2>
            </div>
            <p className="mb-6 text-center text-gray-600">Are you sure you want to logout?</p>
            <div className="flex justify-end space-x-4">
              <motion.button
                onClick={() => setShowLogoutModal(false)}
                className="btn-secondary w-full rounded-lg px-4 py-2"
                disabled={isLoggingOut}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Cancel
              </motion.button>
              <motion.button
                onClick={async () => {
                  await confirmLogout();
                  setShowLogoutModal(false);
                }}
                className="w-full rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:cursor-not-allowed disabled:bg-red-300"
                disabled={isLoggingOut}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isLoggingOut ? "Logging out..." : "Logout"}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
