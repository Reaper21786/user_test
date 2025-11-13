import BackButton from "@/components/BackButton";
import { Search } from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { TopicCard } from "../../components/TopicCard";
import { TopicDetailModal } from "../../components/TopicDetailModal";
import { useDebounce } from "../../hooks/useDebounce";
import { DashboardLayout } from "../../layouts/DashboardLayout";
import { useGetTopicsBySubjectIdQuery } from "../../redux/apiService/syllabusService";

const itemsPerPage = 10;
export function SubjectTopics() {
  const navigate = useNavigate();
  const { subjectId } = useParams<{ subjectId: string }>();
  const [selectedTopic, setSelectedTopic] = useState<any>(null);
  const [showTopicModal, setShowTopicModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery, 500);

  const { data, isLoading, error } = useGetTopicsBySubjectIdQuery({
    subjectId: subjectId!,
    page: currentPage,
    limit: itemsPerPage,
    search: debouncedSearch
  });

  const handleStartLearning = (topicId: string) => {
    navigate(`/module/${subjectId}/topic/${topicId}`);
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex h-64 items-center justify-center">
          <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-indigo-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="flex h-64 items-center justify-center">
          <div className="text-red-600">Failed to fetch topics. Please try again later.</div>
        </div>
      </DashboardLayout>
    );
  }

  const totalPages = data ? Math.ceil(data.count / itemsPerPage) : 1;

  // Fallback for subject name/description if not present in data
  const subjectName = data?.subject?.name || "Subject";
  const subjectDescription = data?.subject?.description || "";

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-start">
          <BackButton />
          <div className="ml-6">
            <h1 className="text-2xl font-bold text-gray-900">{subjectName}</h1>
            <p className="mt-1 text-gray-600">{subjectDescription}</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search topics..."
            className="block w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-3 leading-5 placeholder-gray-500 focus:border-indigo-500 focus:placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
          />
        </div>

        {/* Topics Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {data?.rows?.map((topic: any) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              onClick={() => {
                setSelectedTopic(topic);
                setShowTopicModal(true);
              }}
            />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 flex justify-center gap-2">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="rounded-lg bg-gray-100 px-4 py-2 transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>
            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`rounded-lg px-4 py-2 ${
                    currentPage === page ? "bg-indigo-600 text-white" : "bg-gray-100 hover:bg-gray-200"
                  } transition-colors`}
                >
                  {page}
                </button>
              ))}
            </div>
            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="rounded-lg bg-gray-100 px-4 py-2 transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}

        {/* Topic Detail Modal */}
        {showTopicModal && selectedTopic && (
          <TopicDetailModal
            topic={selectedTopic}
            subjectName={subjectName}
            onClose={() => setShowTopicModal(false)}
            onStartLearning={(topicId) => {
              setShowTopicModal(false);
              handleStartLearning(topicId);
            }}
            subtopics={data?.subtopics?.map((t: any) => ({ id: t.id, name: t.name }))}
          />
        )}
      </div>
    </DashboardLayout>
  );
}
