import { useGetSyllabusChaptersQuery, useSaveReadingContentMutation } from "@/redux/apiService/syllabusService";
import {
  Award,
  Brain,
  ChevronLeft,
  Copy,
  Download,
  FileText,
  Highlighter,
  Languages,
  List,
  Maximize2,
  Minimize2,
  Quote,
  RotateCw,
  Search,
  Settings,
  StickyNote,
  Trash2,
  Underline as UnderlineIcon,
  Volume2,
  X,
  ZoomIn,
  ZoomOut
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";

interface Annotation {
  id: string;
  type: "highlight" | "underline" | "note" | "drawing";
  pageNumber: number;
  position: { x: number; y: number; width?: number; height?: number };
  content: string;
  color: string;
  createdAt: Date;
  createdBy: string;
  text?: string;
}

interface Note {
  id: string;
  pageNumber: number;
  content: string;
  createdAt: Date;
  tags: string[];
}

interface ReadingSession {
  startTime: Date;
  endTime?: Date;
  pagesRead: number[];
  totalTime: number;
}

interface DocumentVersion {
  id: string;
  timestamp: Date;
  annotations: Annotation[];
  notes: Note[];
  description: string;
}

interface Content {
  id: string;
  title: string;
  description?: string;
  duration?: number;
  filePath?: string;
  thumbnail?: string;
  fileMimeType?: string;
  difficultyLevel?: string;
  fileName?: string;
  totalPages?: number;
  fileSizeMb?: string;
  instructor?: {
    avatar: string;
    name: string;
    title: string;
    rating: number;
  };
  tags?: string[];
  transcript?: string;
}

const DocumentLearningPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { syllabusContentMaterialId } = location.state;

  // Get content from location state
  const content: Content = location.state?.content;

  // Redirect if no content is passed
  useEffect(() => {
    if (!content) {
      navigate(-1);
    }
  }, [content, navigate]);

  // Return early if no content
  if (!content) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <FileText className="mx-auto mb-4 h-16 w-16 text-gray-400" />
          <h2 className="mb-2 text-xl font-semibold text-gray-900">No Document Found</h2>
          <p className="text-gray-600">Please go back and select a document to view.</p>
          <button onClick={() => navigate(-1)} className="mt-4 rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // Document state
  const [documentUrl, setDocumentUrl] = useState<string>("");
  const [documentTitle, setDocumentTitle] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(50);
  const [zoom, setZoom] = useState<number>(100);
  const [rotation, setRotation] = useState<number>(0);

  // UI state
  const [fontSize, setFontSize] = useState<number>(16);
  const [fontFamily, setFontFamily] = useState<string>("Inter");
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<"notes" | "annotations" | "toc" | "citations">("notes");
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isDistractionFree, setIsDistractionFree] = useState<boolean>(false);

  // Feature state
  const [annotations, setAnnotations] = useState<Annotation[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedTool, setSelectedTool] = useState<string>("cursor");
  const [highlightColor, setHighlightColor] = useState<string>("#FFEB3B");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string>("en");
  const [readingProgress, setReadingProgress] = useState<number>(0);
  const [readingTime, setReadingTime] = useState<number>(0);
  const [estimatedReadingTime, setEstimatedReadingTime] = useState<number>(0);
  const [versions, setVersions] = useState<DocumentVersion[]>([]);
  const [collaborators, setCollaborators] = useState<string[]>([]);
  const [tableOfContents, setTableOfContents] = useState<any[]>([]);
  const [flashcards, setFlashcards] = useState<any[]>([]);
  const [practiceQuestions, setPracticeQuestions] = useState<any[]>([]);
  const [summary, setSummary] = useState<string>("");

  // New note state
  const [newNote, setNewNote] = useState<string>("");
  const [selectedText, setSelectedText] = useState<string>("");
  const [showAnnotationMenu, setShowAnnotationMenu] = useState<boolean>(false);
  const [annotationMenuPosition, setAnnotationMenuPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // API integration for chapters
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingChapters, setLoadingChapters] = useState(false);
  const [chaptersList, setChaptersList] = useState<any[]>([]);

  const [saveReadingContent, { isLoading: isSavingCompletion }] = useSaveReadingContentMutation();
  const { data: chaptersData, isFetching } = useGetSyllabusChaptersQuery(
    {
      syllabusContentMaterialId: content?.id || "",
      page,
      limit: 10
    },
    {
      skip: !content?.id
    }
  );

  // Load document
  useEffect(() => {
    loadDocument();
    loadAnnotations();
    loadNotes();
    loadReadingProgress();
    loadVersionHistory();
    generateTableOfContents();
    estimateReadingTime();
  }, [content]);

  // Update document when content changes
  useEffect(() => {
    if (content) {
      setDocumentTitle(content.title || "Document");
      setDocumentUrl(content.filePath || "");
      // Estimate total pages based on content type and size
      const estimatedPages = content.fileSizeMb ? Math.ceil(parseFloat(content.fileSizeMb) * 2) : 50;
      setTotalPages(estimatedPages);
    }
  }, [content]);

  // Handle chapters data
  useEffect(() => {
    if (chaptersData?.data?.rows) {
      const newChapters = chaptersData.data.rows.map((chapter: any) => ({
        id: chapter.id,
        title: chapter.title,
        description: chapter.description,
        duration: parseInt(chapter.duration) || 0,
        timestamp: 0, // For documents, we'll use page numbers instead
        completed: false,
        videoUrl: chapter.filePath,
        thumbnail: chapter.thumbnail
      }));

      if (page === 1) {
        setChaptersList(newChapters);
      } else {
        setChaptersList((prev) => [...prev, ...newChapters]);
      }

      setHasMore(newChapters.length === 10);
      setLoadingChapters(false);
    }
  }, [chaptersData, page]);

  const loadDocument = async () => {
    // Load document from content state
    if (content) {
      setDocumentUrl(content.filePath || "/sample.pdf");
      setDocumentTitle(content.title || content.fileName || "Document");
      setTotalPages(content.totalPages || 250);
    }
  };

  const loadAnnotations = async () => {
    // For now, initialize with empty annotations
    // In a real app, this would load from a database
    setAnnotations([]);
  };

  const loadNotes = async () => {
    // For now, initialize with empty notes
    // In a real app, this would load from a database
    setNotes([]);
  };

  const loadReadingProgress = async () => {
    // For now, initialize with default progress
    // In a real app, this would load from a database
    setCurrentPage(1);
    setReadingProgress(0);
    setReadingTime(0);
  };

  const loadVersionHistory = async () => {
    // Simulate loading version history
    setVersions([
      {
        id: "1",
        timestamp: new Date("2024-01-15"),
        annotations: [],
        notes: [],
        description: "Initial reading session"
      },
      {
        id: "2",
        timestamp: new Date("2024-01-20"),
        annotations: [],
        notes: [],
        description: "Added chapter summaries"
      }
    ]);
  };

  const generateTableOfContents = async () => {
    // Simulate generating TOC
    setTableOfContents([
      { title: "Chapter 1: Introduction", page: 1 },
      { title: "Chapter 2: Main Content", page: 25 },
      { title: "Chapter 3: Advanced Topics", page: 75 },
      { title: "Chapter 4: Conclusion", page: 125 }
    ]);
  };

  const estimateReadingTime = async () => {
    // Estimate based on average reading speed (250 words per minute)
    const avgWordsPerPage = 300;
    const totalWords = totalPages * avgWordsPerPage;
    const readingTimeMinutes = totalWords / 250;
    setEstimatedReadingTime(Math.ceil(readingTimeMinutes));
  };

  // Annotation functions
  const addAnnotation = async (type: "highlight" | "underline" | "note", text?: string) => {
    const newAnnotation: Annotation = {
      id: Date.now().toString(),
      type,
      pageNumber: currentPage,
      position: { x: annotationMenuPosition.x, y: annotationMenuPosition.y },
      content: text || selectedText,
      color: highlightColor,
      createdAt: new Date(),
      createdBy: "current_user",
      text: selectedText
    };

    setAnnotations([...annotations, newAnnotation]);
    setShowAnnotationMenu(false);
    setSelectedText("");

    // Save to database
    // In a real app, this would save to a database
    console.log("Saving annotation:", newAnnotation);
  };

  const deleteAnnotation = async (id: string) => {
    setAnnotations(annotations.filter((a) => a.id !== id));

    // In a real app, this would delete from a database
    console.log("Deleting annotation:", id);
  };

  // Note functions
  const addNote = async () => {
    if (!newNote.trim()) return;

    const note: Note = {
      id: Date.now().toString(),
      pageNumber: currentPage,
      content: newNote,
      createdAt: new Date(),
      tags: []
    };

    setNotes([...notes, note]);
    setNewNote("");

    // In a real app, this would save to a database
    console.log("Saving note:", note);
  };

  // Text-to-speech
  const toggleTextToSpeech = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      const text = selectedText || content.title || "Document content";
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = selectedLanguage;
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  // Translation
  const translateText = async (text: string, targetLang: string) => {
    console.log("Translating:", text, "to", targetLang);
  };

  // Export annotations
  const exportAnnotations = () => {
    const data = {
      document: documentTitle,
      annotations: annotations,
      notes: notes,
      exportDate: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${documentTitle}_annotations.json`;
    a.click();
  };

  // Generate citation
  const generateCitation = (style: "APA" | "MLA" | "Chicago") => {
    const citation = {
      APA: `Author, A. (2024). ${documentTitle}. Publisher.`,
      MLA: `Author, First. "${documentTitle}." Publisher, 2024.`,
      Chicago: `Author, First. ${documentTitle}. City: Publisher, 2024.`
    };

    navigator.clipboard.writeText(citation[style]);
  };

  // AI summarization
  const generateSummary = async () => {
    setSummary(
      "This document explores important concepts and provides comprehensive information on the subject matter. It includes detailed explanations and practical examples to help readers understand the content thoroughly."
    );
  };

  // Generate flashcards
  const generateFlashcards = async () => {
    const cards = annotations
      .filter((a) => a.type === "highlight")
      .map((a) => ({
        id: a.id,
        front: a.text || "Question",
        back: `Review: ${a.content}`,
        pageRef: a.pageNumber
      }));

    setFlashcards(cards);
  };

  // Generate practice questions
  const generatePracticeQuestions = async () => {
    // Simulate AI-generated questions
    setPracticeQuestions([
      {
        id: "1",
        question: "What is the primary difference between supervised and unsupervised learning?",
        options: ["A", "B", "C", "D"],
        answer: "A",
        pageRef: 15
      }
    ]);
  };

  // Navigation functions
  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      const progress = (page / totalPages) * 100;
      setReadingProgress(progress);
    }
  };

  // Zoom functions
  const handleZoomIn = () => setZoom(Math.min(zoom + 25, 200));
  const handleZoomOut = () => setZoom(Math.max(zoom - 25, 50));
  const handleRotate = () => setRotation((rotation + 90) % 360);

  // Save version
  const saveVersion = async (description: string) => {
    const version: DocumentVersion = {
      id: Date.now().toString(),
      timestamp: new Date(),
      annotations: [...annotations],
      notes: [...notes],
      description
    };

    setVersions([...versions, version]);
  };

  // Toggle fullscreen
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Handle chapter click
  const handleChapterClick = (chapter: any) => {
    console.log("Chapter clicked:", chapter);
    // For documents, we might navigate to a specific section or page
    // This could be implemented based on the document structure
    goToPage(1); // Default to first page for now
  };
  const handleCompleteCourse = async () => {
    try {
      await saveReadingContent({
        contentId: syllabusContentMaterialId,
        syllabusContentMaterialId: content.id,
        partlyComplete: false
      });
      toast.success("Course completed successfully");
      navigate(-1);
    } catch (error) {
      console.error("Error saving course completion:", error);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      {!isDistractionFree && (
        <div className="fixed left-0 right-0 top-0 z-50 flex h-16 items-center border-b border-gray-200 bg-white px-4">
          <button onClick={() => navigate(-1)} className="rounded-lg p-2 hover:bg-gray-100">
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="ml-4 flex-1">
            <h1 className="truncate text-lg font-semibold">{documentTitle}</h1>
            {content?.description && <p className="truncate text-sm text-gray-500">{content.description}</p>}
          </div>

          {/* Toolbar */}
          <div className="flex items-center space-x-2">
            {/* Zoom controls */}
            <div className="flex items-center space-x-1 border-r pr-2">
              <button onClick={handleZoomOut} className="rounded p-2 hover:bg-gray-100">
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="w-12 text-center text-sm">{zoom}%</span>
              <button onClick={handleZoomIn} className="rounded p-2 hover:bg-gray-100">
                <ZoomIn className="h-4 w-4" />
              </button>
            </div>

            <button
              onClick={handleCompleteCourse}
              disabled={isSavingCompletion}
              className="flex items-center gap-2 rounded-lg bg-[#10ac8b] px-4 py-2 text-white transition-colors hover:bg-[#0a7d64] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Award className="h-4 w-4" />
              {isSavingCompletion ? "Saving..." : "Complete Course"}
            </button>
            {/* Rotate */}
            <button onClick={handleRotate} className="rounded p-2 hover:bg-gray-100">
              <RotateCw className="h-4 w-4" />
            </button>

            {/* Search */}
            <button onClick={() => setIsSearchOpen(!isSearchOpen)} className="rounded p-2 hover:bg-gray-100">
              <Search className="h-4 w-4" />
            </button>

            {/* Annotation tools */}
            {/* <div className="flex items-center space-x-1 border-l pl-2">
              <button onClick={() => setSelectedTool("highlight")} className={`rounded p-2 ${selectedTool === "highlight" ? "bg-yellow-200" : "hover:bg-gray-100"}`}>
                <Highlighter className="h-4 w-4" />
              </button>
              <button onClick={() => setSelectedTool("underline")} className={`rounded p-2 ${selectedTool === "underline" ? "bg-blue-200" : "hover:bg-gray-100"}`}>
                <UnderlineIcon className="h-4 w-4" />
              </button>
              <button onClick={() => setSelectedTool("note")} className={`rounded p-2 ${selectedTool === "note" ? "bg-green-200" : "hover:bg-gray-100"}`}>
                <StickyNote className="h-4 w-4" />
              </button>
            </div> */}

            {/* Color picker */}
            {/* <input
              type="color"
              value={highlightColor}
              onChange={(e) => setHighlightColor(e.target.value)}
              className="h-8 w-8 cursor-pointer rounded"
            /> */}

            {/* Additional tools */}
            <div className="flex items-center space-x-1 border-l pl-2">
              <button onClick={toggleTextToSpeech} className={`rounded p-2 ${isSpeaking ? "bg-blue-200" : "hover:bg-gray-100"}`}>
                <Volume2 className="h-4 w-4" />
              </button>
              {/* <button onClick={() => setIsDistractionFree(!isDistractionFree)} className="rounded p-2 hover:bg-gray-100">
                <Eye className="h-4 w-4" />
              </button> */}
              <button onClick={toggleFullscreen} className="rounded p-2 hover:bg-gray-100">
                {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </button>
            </div>

            {/* Settings */}
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="rounded p-2 hover:bg-gray-100">
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Search overlay */}
      {isSearchOpen && (
        <div className="fixed left-0 right-0 top-16 z-40 border-b border-gray-200 bg-white p-4">
          <div className="mx-auto flex max-w-2xl items-center space-x-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search in document..."
              className="flex-1 rounded-lg border border-gray-300 px-4 py-2"
              autoFocus
            />
            <button onClick={() => setIsSearchOpen(false)} className="rounded p-2 hover:bg-gray-100">
              <X className="h-4 w-4" />
            </button>
          </div>
          {searchResults.length > 0 && (
            <div className="mx-auto mt-2 max-w-2xl space-y-1">
              {searchResults.map((result, index) => (
                <div key={index} onClick={() => goToPage(result.page)} className="cursor-pointer rounded p-2 hover:bg-gray-100">
                  <p className="text-sm">
                    Page {result.page}: {result.snippet}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Main content area */}
      <div className={`flex flex-1 ${!isDistractionFree ? "mt-16" : ""}`}>
        {/* Document viewer */}
        <div className="flex flex-1">
          <div className="relative flex-1 overflow-hidden">
            {/* Document Viewer */}
            <div className="absolute inset-0 flex items-center justify-center bg-white">
              {content?.filePath ? (
                // If we have a file path, show the actual document
                <div className="h-full w-full">
                  {content.fileMimeType?.includes("pdf") ? (
                    <iframe
                      src={content.filePath}
                      className="h-full w-full"
                      title={content.title}
                      style={{
                        transform: `scale(${zoom / 100}) rotate(${rotation}deg)`
                      }}
                    />
                  ) : content.fileMimeType?.startsWith("image/") ? (
                    <div className="flex h-full w-full items-center justify-center bg-white">
                      <img
                        src={content.filePath}
                        alt={content.title}
                        className="max-h-full max-w-full object-contain"
                        style={{
                          transform: `scale(${zoom / 100}) rotate(${rotation}deg)`
                        }}
                      />
                    </div>
                  ) : (
                    <div
                      className="flex h-full w-full items-center justify-center bg-white p-8"
                      style={{
                        transform: `scale(${zoom / 100}) rotate(${rotation}deg)`,
                        fontSize: `${fontSize}px`,
                        fontFamily: fontFamily
                      }}
                    >
                      <div className="text-center">
                        <FileText className="mx-auto mb-4 h-16 w-16 text-gray-400" />
                        <h3 className="mb-2 text-lg font-semibold">{content.title}</h3>
                        <p className="mb-4 text-gray-600">{content.description}</p>
                        <p className="text-sm text-gray-500">
                          Page {currentPage} of {totalPages}
                        </p>
                        <p className="mt-2 text-sm text-gray-500">File: {content.fileName || content.title}</p>
                        {content.fileSizeMb && <p className="text-sm text-gray-500">Size: {content.fileSizeMb} MB</p>}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                // Fallback for when no file path is available
                <div
                  className="rounded-lg bg-white p-8 shadow-lg"
                  style={{
                    transform: `scale(${zoom / 100}) rotate(${rotation}deg)`,
                    fontSize: `${fontSize}px`,
                    fontFamily: fontFamily
                  }}
                >
                  <div className="text-center">
                    <FileText className="mx-auto mb-4 h-16 w-16 text-gray-400" />
                    <h3 className="mb-2 text-lg font-semibold">{content.title}</h3>
                    <p className="mb-4 text-gray-600">{content.description}</p>
                    <p className="text-sm text-gray-500">
                      Page {currentPage} of {totalPages}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Annotation menu */}
            {/* {showAnnotationMenu && (
              <div
                className="absolute z-50 rounded-lg bg-white p-2 shadow-lg"
                style={{ left: annotationMenuPosition.x, top: annotationMenuPosition.y }}
              >
                <button
                  onClick={() => addAnnotation("highlight")}
                  className="flex w-full items-center space-x-2 rounded p-2 hover:bg-gray-100"
                >
                  <Highlighter className="h-4 w-4" />
                  <span className="text-sm">Highlight</span>
                </button>
                <button
                  onClick={() => addAnnotation("underline")}
                  className="flex w-full items-center space-x-2 rounded p-2 hover:bg-gray-100"
                >
                  <UnderlineIcon className="h-4 w-4" />
                  <span className="text-sm">Underline</span>
                </button>
                <button onClick={() => addAnnotation("note")} className="flex w-full items-center space-x-2 rounded p-2 hover:bg-gray-100">
                  <StickyNote className="h-4 w-4" />
                  <span className="text-sm">Add Note</span>
                </button>
                <button
                  onClick={() => navigator.clipboard.writeText(selectedText)}
                  className="flex w-full items-center space-x-2 rounded p-2 hover:bg-gray-100"
                >
                  <Copy className="h-4 w-4" />
                  <span className="text-sm">Copy</span>
                </button>
                <button
                  onClick={() => translateText(selectedText, selectedLanguage)}
                  className="flex w-full items-center space-x-2 rounded p-2 hover:bg-gray-100"
                >
                  <Languages className="h-4 w-4" />
                  <span className="text-sm">Translate</span>
                </button>
              </div>
            )} */}

            {/* Page navigation */}
            {/* <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 transform items-center space-x-4 rounded-lg bg-white p-2 shadow-lg">
              <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1} className="rounded p-2 hover:bg-gray-100 disabled:opacity-50">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <input
                type="number"
                value={currentPage}
                onChange={(e) => goToPage(parseInt(e.target.value) || 1)}
                className="w-16 rounded border border-gray-300 px-2 py-1 text-center"
                min="1"
                max={totalPages}
              />
              <span className="text-sm">of {totalPages}</span>
              <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages} className="rounded p-2 hover:bg-gray-100 disabled:opacity-50">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div> */}

            {/* Reading progress bar */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200">
              <div className="h-full bg-blue-500 transition-all duration-300" style={{ width: `${readingProgress}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      {isSidebarOpen && !isDistractionFree && (
        <div className="flex w-96 flex-col border-l border-gray-200 bg-white">
          {/* Sidebar tabs */}
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab("notes")}
              className={`flex-1 px-4 py-3 text-sm font-medium ${activeTab === "notes" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500 hover:text-gray-700"}`}
            >
              <FileText className="mr-1 inline h-4 w-4" />
              Notes
            </button>
            <button
              onClick={() => setActiveTab("annotations")}
              className={`flex-1 px-4 py-3 text-sm font-medium ${activeTab === "annotations" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500 hover:text-gray-700"}`}
            >
              <Highlighter className="mr-1 inline h-4 w-4" />
              Annotations
            </button>
            <button
              onClick={() => setActiveTab("toc")}
              className={`flex-1 px-4 py-3 text-sm font-medium ${activeTab === "toc" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500 hover:text-gray-700"}`}
            >
              <List className="mr-1 inline h-4 w-4" />
              Contents
            </button>
            <button
              onClick={() => setActiveTab("citations")}
              className={`flex-1 px-4 py-3 text-sm font-medium ${activeTab === "citations" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500 hover:text-gray-700"}`}
            >
              <Quote className="mr-1 inline h-4 w-4" />
              Cite
            </button>
          </div>

          {/* Tab content */}
          <div className="flex-1 overflow-y-auto p-4">
            {/* Notes tab */}
            {activeTab === "notes" && (
              <div className="space-y-4">
                {/* Add note */}
                <div className="rounded-lg bg-gray-50 p-4">
                  <textarea
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    placeholder={`Add a note for page ${currentPage}...`}
                    className="h-24 w-full resize-none rounded-lg border border-gray-300 px-3 py-2"
                  />
                  <button onClick={addNote} className="mt-2 rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
                    Add Note
                  </button>
                </div>

                {/* Notes list */}
                {/* <div className="space-y-3">
                  {notes
                    .filter((note) => note.pageNumber === currentPage)
                    .map((note) => (
                      <div key={note.id} className="rounded-lg bg-gray-50 p-3">
                        <div className="flex items-start justify-between">
                          <p className="text-sm">{note.content}</p>
                          <button
                            onClick={() => setNotes(notes.filter((n) => n.id !== note.id))}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="mt-1 text-xs text-gray-500">
                          Page {note.pageNumber} • {new Date(note.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    ))}
                </div> */}
              </div>
            )}

            {/* Annotations tab */}
            {activeTab === "annotations" && (
              <div className="space-y-3">
                {annotations.map((annotation) => (
                  <div
                    key={annotation.id}
                    className="cursor-pointer rounded-lg bg-gray-50 p-3 hover:bg-gray-100"
                    onClick={() => goToPage(annotation.pageNumber)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="mb-1 flex items-center space-x-2">
                          {annotation.type === "highlight" && <Highlighter className="h-4 w-4" style={{ color: annotation.color }} />}
                          {annotation.type === "underline" && <UnderlineIcon className="h-4 w-4" />}
                          {annotation.type === "note" && <StickyNote className="h-4 w-4" />}
                          <span className="text-xs text-gray-500">Page {annotation.pageNumber}</span>
                        </div>
                        <p className="text-sm">{annotation.text || annotation.content}</p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteAnnotation(annotation.id);
                        }}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Table of Contents tab */}
            {activeTab === "toc" && (
              <div className="space-y-2">
                {tableOfContents.map((item, index) => (
                  <button key={index} onClick={() => goToPage(item.page)} className="w-full rounded-lg p-3 text-left hover:bg-gray-100">
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="text-xs text-gray-500">Page {item.page}</p>
                  </button>
                ))}
              </div>
            )}

            {/* Citations tab */}
            {activeTab === "citations" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <button onClick={() => generateCitation("APA")} className="w-full rounded-lg bg-gray-50 p-3 text-left hover:bg-gray-100">
                    <p className="font-medium">APA Style</p>
                    <p className="mt-1 text-xs text-gray-500">Click to copy</p>
                  </button>
                  <button onClick={() => generateCitation("MLA")} className="w-full rounded-lg bg-gray-50 p-3 text-left hover:bg-gray-100">
                    <p className="font-medium">MLA Style</p>
                    <p className="mt-1 text-xs text-gray-500">Click to copy</p>
                  </button>
                  <button
                    onClick={() => generateCitation("Chicago")}
                    className="w-full rounded-lg bg-gray-50 p-3 text-left hover:bg-gray-100"
                  >
                    <p className="font-medium">Chicago Style</p>
                    <p className="mt-1 text-xs text-gray-500">Click to copy</p>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Content Info */}
          <div className="border-t border-gray-200 p-4">
            <h3 className="mb-3 text-sm font-medium text-gray-700">Document Info</h3>
            <div className="space-y-2 text-xs text-gray-600">
              {content?.fileName && (
                <div className="flex justify-between">
                  <span>File:</span>
                  <span className="truncate">{content.fileName}</span>
                </div>
              )}
              {content?.fileSizeMb && (
                <div className="flex justify-between">
                  <span>Size:</span>
                  <span>{content.fileSizeMb} MB</span>
                </div>
              )}
              {content?.fileMimeType && (
                <div className="flex justify-between">
                  <span>Type:</span>
                  <span>{content.fileMimeType}</span>
                </div>
              )}
              {content?.duration && (
                <div className="flex justify-between">
                  <span>Duration:</span>
                  <span>{content.duration}</span>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar footer */}
          <div className="space-y-3 border-t border-gray-200 p-4">
            {/* Reading stats */}
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Reading time</span>
              <span>
                {Math.floor(readingTime / 60)}h {readingTime % 60}m
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Est. time remaining</span>
              <span>{Math.ceil((estimatedReadingTime * (100 - readingProgress)) / 100)} min</span>
            </div>

            {/* Action buttons */}
            <div className="grid grid-cols-2 gap-2">
              <button onClick={exportAnnotations} className="rounded-lg bg-gray-100 px-3 py-2 text-sm hover:bg-gray-200">
                <Download className="mr-1 inline h-4 w-4" />
                Export
              </button>
              <button onClick={generateSummary} className="rounded-lg bg-gray-100 px-3 py-2 text-sm hover:bg-gray-200">
                <Brain className="mr-1 inline h-4 w-4" />
                Summarize
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Summary modal */}
      {summary && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="mx-4 w-full max-w-2xl rounded-lg bg-white p-6">
            <h3 className="mb-4 text-lg font-semibold">AI Summary</h3>
            <p className="text-gray-600">{summary}</p>
            <button onClick={() => setSummary("")} className="mt-4 rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentLearningPage;
