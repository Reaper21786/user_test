import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { DashboardLayout } from "../../layouts/DashboardLayout";
import { stripMarkdown, formatDisplayText } from "../../utils/markdownStripper";
import {
  Brain,
  Target,
  RefreshCw,
  HelpCircle,
  Bot,
  Send,
  User,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Mic,
  Volume2,
  VolumeX,
  Lightbulb,
  BookOpen,
  Clock,
  MessageSquare,
  ArrowRight,
  Zap,
  TrendingUp,
  Award,
  Maximize2,
  Minimize2,
  X,
  Plus,
  Layers,
  Activity,
  BarChart3,
  FileText,
  Headphones,
  MicOff,
  PauseCircle,
  PlayCircle,
  Settings,
  Flame,
  BookmarkPlus,
  History,
  StickyNote,
  Download,
  Share2,
  Calculator,
  Globe,
  Link,
  ClipboardList,
  Search,
  Globe2,
  Book,
  Play,
  ExternalLink,
  Loader2,
  GraduationCap,
  Medal,
  Users2,
  MapPin,
  Briefcase,
  Trophy,
  Star,
  ChevronLeft,
  Upload,
  FilePlus,
  Network,
  Calendar,
  GitBranch,
  Brain as BrainIcon,
  Scan,
  TreePine,
  FileVideo,
  FileAudio,
  Image,
  Trash2,
  Eye,
  CheckCircle2,
  AlertCircle,
  Wand2,
  Zap as ZapIcon,
  Quote,
  Bookmark,
  TrendingUp as TrendingUpIcon
} from "lucide-react";

// Import from existing utils/openai.ts instead of missing claude.ts
import {
  generateFAQs as generateClaudeFAQs,
  getChatResponse as getClaudeChatResponse,
  speechToText,
  textToSpeech
} from "../../utils/openai";

// Placeholder implementations for missing modules
const stopCurrentAudio = () => {
  // Placeholder implementation
  console.log("Stopping current audio...");
};

const getClaudeChatResponseStream = async (
  messages: Array<{ role: "user" | "assistant"; content: string }>,
  subject: string,
  topic: string,
  language: string,
  onChunk: (chunk: string) => void,
  signal?: AbortSignal
): Promise<string> => {
  // Placeholder implementation
  const response = await getClaudeChatResponse(messages, subject, topic, language);
  onChunk(response);
  return response;
};

const preloadVoices = () => {
  // Placeholder implementation
  console.log("Preloading voices...");
};

const testTTS = async () => {
  // Placeholder implementation
  await textToSpeech("Testing text to speech functionality.", "en");
};

// Add missing interfaces
interface ChatMessage {
  id: string;
  type: "user" | "bot";
  content: string;
  timestamp: Date;
}

interface FAQ {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
}

// Placeholder for deep search
interface DeepSearchResult {
  books: Array<{ title: string; domain: string; description: string; url: string; icon: string }>;
  videos: Array<{ title: string; domain: string; description: string; url: string; icon: string }>;
  podcasts: Array<{ title: string; domain: string; description: string; url: string; icon: string }>;
  articles: Array<{ title: string; domain: string; description: string; url: string; icon: string }>;
  summary: string;
}

const performDeepSearch = async (topic: string, subject: string): Promise<DeepSearchResult> => {
  // Placeholder implementation
  return {
    books: [],
    videos: [],
    podcasts: [],
    articles: [],
    summary: `Deep search results for ${topic} in ${subject} would appear here.`
  };
};

// Placeholder component for DeepSearchResults
const DeepSearchResults = ({ searchResults, topic }: { searchResults: DeepSearchResult; topic: string }) => {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold">Deep Search Results for {topic}</h3>
      <p className="text-gray-600">{searchResults.summary}</p>
    </div>
  );
};

// Import from existing store
import { useGameStore } from "../../store/useGameStore";

// Import from existing components
import { RewardPopup } from "../../components/GameElements";

// Placeholder components for missing modules
const DocumentSourcesPanel = ({
  uploadedDocuments,
  onUpload,
  onRemove,
  isProcessing
}: {
  uploadedDocuments: any[];
  onUpload: (files: FileList) => void;
  onRemove: (id: string) => void;
  isProcessing: boolean;
}) => {
  return (
    <div className="p-6">
      <h3 className="mb-4 text-lg font-semibold">Document Sources</h3>
      <p className="text-gray-600">Document sources panel would appear here.</p>
    </div>
  );
};

const DocumentSummary = ({ document, onClose, variant }: { document: any; onClose: () => void; variant: string }) => {
  return (
    <div className="p-6">
      <h3 className="mb-4 text-lg font-semibold">Document Summary</h3>
      <p className="text-gray-600">Document summary would appear here.</p>
      <button onClick={onClose} className="mt-4 rounded-lg bg-blue-500 px-4 py-2 text-white">
        Close
      </button>
    </div>
  );
};

// Placeholder for RecordRTC
const RecordRTC = {
  StereoAudioRecorder: "StereoAudioRecorder"
} as any;

// Placeholder for WaveSurfer
const WaveSurfer = {
  create: (config: any) => ({
    destroy: () => {},
    ...config
  })
} as any;

// Placeholder for document processor
interface ProcessedDocument {
  id: string;
  name: string;
  type: string;
  size: number;
  status: string;
  content: string;
  summary: string;
  keyPoints: string[];
  topics: string[];
  entities: string[];
  errorMessage?: string;
}

interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  category: string;
  importance: string;
  source: string;
}

interface MindMapNode {
  central: string;
  branches: Array<{
    id: string;
    title: string;
    color: string;
    subbranches: Array<{
      id: string;
      title: string;
      details: string[];
    }>;
  }>;
}

interface StudyGuide {
  title: string;
  sections: Array<{
    id: string;
    title: string;
    content: string;
    keyPoints: string[];
    examples: string[];
    definitions: string[];
    formulas?: string[];
  }>;
  totalReadTime: string;
  difficulty: string;
}

interface QuizQuestion {
  id: string;
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  difficulty: string;
  type: string;
  topic: string;
  bloomsLevel: string;
  source: string;
}

// Placeholder functions for document processor
const extractTextFromFile = async (file: File): Promise<string> => {
  return "Extracted text from file";
};

const processDocumentWithAI = async (text: string): Promise<any> => {
  return {
    summary: "Document summary",
    keyPoints: ["Key point 1", "Key point 2"],
    topics: ["Topic 1", "Topic 2"],
    entities: ["Entity 1", "Entity 2"]
  };
};

const processAndStoreDocument = async (file: File): Promise<ProcessedDocument> => {
  const text = await extractTextFromFile(file);
  const aiResult = await processDocumentWithAI(text);

  return {
    id: Date.now().toString(),
    name: file.name,
    type: file.type.startsWith("image/") ? "image" : file.type === "application/pdf" ? "pdf" : "docx",
    size: file.size,
    status: "ready",
    content: text,
    summary: aiResult.summary,
    keyPoints: aiResult.keyPoints,
    topics: aiResult.topics,
    entities: aiResult.entities
  };
};

const generateTimelineFromDocuments = async (documents: ProcessedDocument[]): Promise<TimelineEvent[]> => {
  return [];
};

const generateMindMapFromDocuments = async (documents: ProcessedDocument[]): Promise<MindMapNode | null> => {
  return null;
};

const generateStudyGuideFromDocuments = async (documents: ProcessedDocument[]): Promise<StudyGuide | null> => {
  return null;
};

const generateQuizFromDocuments = async (documents: ProcessedDocument[]): Promise<QuizQuestion[]> => {
  return [];
};

const getFileType = (file: File): string => {
  return file.type;
};

const validateFile = (file: File): { valid: boolean; error?: string } => {
  return { valid: true };
};

const searchDocuments = (query: string): any[] => {
  return [];
};

const getRelatedDocuments = (docId: string): ProcessedDocument[] => {
  return [];
};

const getDocumentsByTopic = (topic: string): ProcessedDocument[] => {
  return [];
};

const getAllEntities = (): string[] => {
  return [];
};

const getKnowledgeTimeline = (): TimelineEvent[] => {
  return [];
};

export function AIChatAssistantPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [isGeneratingFAQs, setIsGeneratingFAQs] = useState(false);
  const [showFAQs, setShowFAQs] = useState(true);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [currentTopic, setCurrentTopic] = useState<{
    subject: string;
    topic: string;
    description: string;
    instructor?: {
      name: string;
      expertise: string;
      rating: number;
      experience: string;
    };
    schedule?: {
      date: string;
      time: string;
      duration: string;
    };
    difficulty?: string;
  } | null>(null);
  const [chatHistory, setChatHistory] = useState<Array<{ role: "user" | "assistant"; content: string }>>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [studyStartTime, setStudyStartTime] = useState<number | null>(null);
  const [showReward, setShowReward] = useState<{ xp: number; coins: number; message: string } | null>(null);
  // Remove unused destructuring
  const gameStore = useGameStore();

  // Voice chat states
  const [recordingState, setRecordingState] = useState<"idle" | "recording" | "processing">("idle");
  const [recorder, setRecorder] = useState<any>(null);
  const [recordingStartTime, setRecordingStartTime] = useState<number | null>(null);
  const [audioEnabled, setAudioEnabled] = useState(true); // Default to enabled for better UX
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [canStopAudio, setCanStopAudio] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const waveformRef = useRef<any>();
  const waveformContainerRef = useRef<HTMLDivElement>(null);
  const isTTSActiveRef = useRef<boolean>(false); // Guard against multiple TTS calls

  // UI states
  const [activePanel, setActivePanel] = useState<"chat" | "faq" | "tools">("chat");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showToolsPanel, setShowToolsPanel] = useState(true);
  const [voiceMode, setVoiceMode] = useState<"text" | "voice">("text");
  const [showTeacherProfile, setShowTeacherProfile] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState<string>(localStorage.getItem("preferredLanguage") || "en");

  // Learning tools states - Legacy (will be replaced)
  const [searchQuery, setSearchQuery] = useState("");
  const [isDeepSearching, setIsDeepSearching] = useState(false);
  const [lastSearchResults, setLastSearchResults] = useState<DeepSearchResult | null>(null);

  // NotebookLM-inspired features states
  const [uploadedDocuments, setUploadedDocuments] = useState<ProcessedDocument[]>([]);
  const [activeModal, setActiveModal] = useState<"sources" | "timeline" | "mindmap" | "study-guide" | "quiz-gen" | null>(null);
  const [isProcessingDocument, setIsProcessingDocument] = useState(false);
  const [selectedDocumentForSummary, setSelectedDocumentForSummary] = useState<ProcessedDocument | null>(null);
  const [generatedTimeline, setGeneratedTimeline] = useState<TimelineEvent[]>([]);
  const [generatedMindMap, setGeneratedMindMap] = useState<MindMapNode | null>(null);
  const [generatedStudyGuide, setGeneratedStudyGuide] = useState<StudyGuide | null>(null);
  const [generatedQuiz, setGeneratedQuiz] = useState<QuizQuestion[]>([]);
  const [isGenerating, setIsGenerating] = useState<{
    timeline: boolean;
    mindmap: boolean;
    studyGuide: boolean;
    quiz: boolean;
  }>({ timeline: false, mindmap: false, studyGuide: false, quiz: false });
  const [bookmarks, setBookmarks] = useState<
    Array<{
      id: string;
      message: ChatMessage;
      timestamp: Date;
    }>
  >([]);

  // Streaming state
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null);
  const streamAbortControllerRef = useRef<AbortController | null>(null);
  const accumulatedTextRef = useRef<string>("");
  const ttsQueueRef = useRef<string>("");
  const isTTSProcessingRef = useRef<boolean>(false);

  // Language configuration
  const languages = [
    { code: "en", name: "English", flag: "🇬🇧" },
    { code: "hi", name: "हिंदी (Hindi)", flag: "🇮🇳" },
    { code: "ta", name: "தமிழ் (Tamil)", flag: "🇮🇳" },
    { code: "te", name: "తెలుగు (Telugu)", flag: "🇮🇳" }
  ];

  // Voice settings state
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState(localStorage.getItem("preferredElevenLabsVoice") || "rachel");

  useEffect(() => {
    // Save language preference
    localStorage.setItem("preferredLanguage", selectedLanguage);
    localStorage.setItem("lastUsedLanguage", selectedLanguage);
  }, [selectedLanguage]);

  useEffect(() => {
    // Preload voices for instant TTS
    preloadVoices();

    // Check for topic from navigation state first, then localStorage
    let topicInfo = null;

    // Priority 1: Check location state (from navigation)
    if (location.state?.topic) {
      topicInfo = location.state.topic;
      // Save to localStorage for persistence
      localStorage.setItem("currentLearningTopic", JSON.stringify(topicInfo));
    }
    // Priority 2: Check localStorage
    else {
      const topicData = localStorage.getItem("currentLearningTopic");
      if (topicData) {
        topicInfo = JSON.parse(topicData);
      }
    }

    if (topicInfo) {
      setCurrentTopic(topicInfo);

      // Create initial welcome message
      const welcomeMessage = `Hi! 👋

I see you've just attended the ${topicInfo.subject} class on "${topicInfo.topic}" taught by ${topicInfo.instructor?.name || "your instructor"}${topicInfo.instructor?.expertise ? `, ${topicInfo.instructor.expertise}` : ""}.

${topicInfo.description || ""}

Would you like me to do deeper research on this topic and provide you with additional resources, study materials, and content to help you master this subject? I can help you with:

📚 Comprehensive study notes
🔗 Related reference materials
📊 Visual explanations and diagrams
💡 Practice questions and examples
🎯 Key concepts and takeaways

Just let me know what you'd like to explore!`;

      const initialMessage: ChatMessage = {
        id: "initial-" + Date.now(),
        type: "bot",
        content: welcomeMessage,
        timestamp: new Date()
      };

      setChatMessages([initialMessage]);
      setChatHistory([{ role: "assistant", content: welcomeMessage }]);
    }

    // Initialize WaveSurfer
    if (waveformContainerRef.current && !waveformRef.current) {
      waveformRef.current = WaveSurfer.create({
        container: waveformContainerRef.current,
        waveColor: "#4F46E5",
        progressColor: "#818CF8",
        cursorColor: "#4F46E5",
        barWidth: 2,
        barGap: 3,
        height: 50,
        cursorWidth: 0,
        interact: false,
        normalize: true,
        responsive: true
      });
    }

    return () => {
      if (waveformRef.current) {
        waveformRef.current.destroy();
        waveformRef.current = undefined;
      }
    };
  }, [location.state]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  useEffect(() => {
    // Set initial study start time
    if (!studyStartTime) {
      setStudyStartTime(Date.now());
    }
  }, []);

  // Cleanup effect for audio
  useEffect(() => {
    return () => {
      // Cleanup on unmount
      stopCurrentAudio();
      isTTSActiveRef.current = false;
    };
  }, []);

  // Preload voices on component mount for faster TTS
  useEffect(() => {
    preloadVoices();
    console.log("Preloading TTS voices for faster response");
  }, []);

  const startRecording = async () => {
    try {
      // Stop any ongoing audio playback immediately
      if (isPlayingAudio) {
        stopCurrentAudio();
        setIsPlayingAudio(false);
        setCanStopAudio(false);
      }

      // If already recording, stop it
      if (recordingState === "recording") {
        stopRecording();
        return;
      }

      // If processing, do nothing
      if (recordingState === "processing") {
        return;
      }

      // Request microphone access with optimized settings
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          sampleRate: 16000,
          channelCount: 1
        }
      });
      streamRef.current = stream;

      // Create recorder with optimized settings for speech recognition
      const newRecorder = new (RecordRTC as any)(stream, {
        type: "audio",
        mimeType: "audio/wav", // WAV format is more reliable for Whisper
        recorderType: RecordRTC.StereoAudioRecorder,
        numberOfAudioChannels: 1,
        desiredSampRate: 16000, // Optimal for Whisper
        timeSlice: 1000, // 1 second intervals
        bufferSize: 16384, // Larger buffer for better quality
        ondataavailable: (blob: any) => {
          console.log("Audio data chunk received:", blob.size, "bytes");
        }
      });

      newRecorder.startRecording();
      setRecorder(newRecorder);
      setRecordingState("recording");
      setRecordingStartTime(Date.now());

      // Simple audio level visualization instead of complex waveform
      if (waveformRef.current) {
        const audioContext = new AudioContext();
        const source = audioContext.createMediaStreamSource(stream);
        const analyser = audioContext.createAnalyser();
        analyser.fftSize = 256; // Smaller FFT for better performance
        source.connect(analyser);

        const dataArray = new Uint8Array(analyser.frequencyBinCount);
        const canvas = document.createElement("canvas");
        const canvasCtx = canvas.getContext("2d");

        if (waveformContainerRef.current && canvasCtx) {
          waveformContainerRef.current.innerHTML = "";
          canvas.width = waveformContainerRef.current.offsetWidth;
          canvas.height = 64;
          canvas.className = "w-full h-16 rounded-lg bg-gray-100";
          waveformContainerRef.current.appendChild(canvas);

          const draw = () => {
            if (recordingState === "recording") {
              analyser.getByteFrequencyData(dataArray);

              canvasCtx.fillStyle = "#f3f4f6";
              canvasCtx.fillRect(0, 0, canvas.width, canvas.height);

              const barWidth = (canvas.width / dataArray.length) * 2.5;
              let barHeight;
              let x = 0;

              for (let i = 0; i < dataArray.length; i++) {
                barHeight = (dataArray[i] / 255) * canvas.height;

                canvasCtx.fillStyle = `rgb(${20 + barHeight / 2}, ${77}, ${136})`;
                canvasCtx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);

                x += barWidth + 1;
              }

              if (recordingState === "recording") {
                requestAnimationFrame(draw);
              }
            }
          };
          draw();
        }
      }
    } catch (error) {
      console.error("Error starting recording:", error);
      setRecordingState("idle");
      setChatMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          type: "bot",
          content: "Failed to start recording. Please check your microphone permissions and try again.",
          timestamp: new Date()
        }
      ]);
    }
  };

  const stopRecording = async () => {
    if (!recorder) return;

    // Check minimum recording time (at least 1 second)
    const recordingDuration = recordingStartTime ? Date.now() - recordingStartTime : 0;
    if (recordingDuration < 1000) {
      setChatMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          type: "bot",
          content: "Please record for at least 1 second. Try holding the microphone button longer.",
          timestamp: new Date()
        }
      ]);
      setRecordingState("idle");
      setRecordingStartTime(null);
      return;
    }

    setRecordingState("processing");

    // Clean up visualization
    if (waveformContainerRef.current) {
      waveformContainerRef.current.innerHTML = "";
    }

    recorder.stopRecording(async () => {
      try {
        const blob = await recorder.getBlob();
        console.log("Audio blob created:", {
          size: blob.size,
          type: blob.type
        });

        if (blob.size === 0) {
          throw new Error("No audio data recorded. Please check your microphone permissions.");
        }

        const audioFile = new File([blob], "recording.wav", {
          type: "audio/wav"
        });

        // Process speech-to-text and AI response in parallel for speed
        const [transcription] = await Promise.all([
          speechToText(audioFile)
          // Preload any necessary resources here
        ]);

        if (transcription && transcription.trim()) {
          const newUserMessage: ChatMessage = {
            id: Date.now().toString(),
            type: "user",
            content: transcription,
            timestamp: new Date()
          };

          setChatMessages((prev) => [...prev, newUserMessage]);
          setRecordingState("idle"); // Set to idle immediately after processing speech
          setIsTyping(true);

          // Get AI response
          const response = await getClaudeChatResponse(
            [...chatHistory, { role: "user", content: transcription }],
            currentTopic?.subject || "",
            currentTopic?.topic || "",
            selectedLanguage
          );

          const botResponse: ChatMessage = {
            id: (Date.now() + 1).toString(),
            type: "bot",
            content: response,
            timestamp: new Date()
          };

          setChatMessages((prev) => [...prev, botResponse]);
          setChatHistory((prev) => [...prev, { role: "user", content: transcription }, { role: "assistant", content: response }]);

          setIsTyping(false);

          // Start audio immediately when response is ready - OPTIMIZED
          if (audioEnabled && !isTTSActiveRef.current) {
            console.log("Starting TTS immediately for voice response...");

            // Fire and forget for instant playback
            isTTSActiveRef.current = true;
            setIsPlayingAudio(true);
            setCanStopAudio(true);

            // Split into chunks for faster start
            const sentences = response.match(/[^.!?]+[.!?]+/g) || [response];
            const firstChunk = sentences.slice(0, 2).join(" ");
            const remainingChunks = sentences.slice(2).join(" ");

            // Start playing immediately
            textToSpeech(firstChunk, selectedLanguage)
              .then(() => {
                if (remainingChunks && isTTSActiveRef.current) {
                  return textToSpeech(remainingChunks, selectedLanguage);
                }
              })
              .then(() => {
                console.log("Voice TTS completed successfully");
                setIsPlayingAudio(false);
                setCanStopAudio(false);
                isTTSActiveRef.current = false;
              })
              .catch((error: any) => {
                console.error("Voice TTS error:", error);
                setIsPlayingAudio(false);
                setCanStopAudio(false);
                isTTSActiveRef.current = false;
              });
          }
        } else {
          setRecordingState("idle");
          setChatMessages((prev) => [
            ...prev,
            {
              id: Date.now().toString(),
              type: "bot",
              content: "I didn't catch that. Could you please try speaking again?",
              timestamp: new Date()
            }
          ]);
        }
      } catch (error: any) {
        console.error("Error processing voice:", error);
        setRecordingState("idle");
        setIsTyping(false);

        let errorMessage = "Sorry, I had trouble processing your voice. Please try again or type your message.";

        if (error.message) {
          // Use the specific error message from our enhanced error handling
          errorMessage = error.message;
        }

        setChatMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            type: "bot",
            content: errorMessage,
            timestamp: new Date()
          }
        ]);
      } finally {
        // Clean up media stream
        if (streamRef.current) {
          streamRef.current.getTracks().forEach((track) => track.stop());
          streamRef.current = null;
        }

        setRecorder(null);
      }
    });
  };

  const handleSendMessage = async (customMessage?: string) => {
    const messageText = customMessage || inputMessage;
    if (!messageText.trim()) return;

    // Abort any ongoing streaming response
    if (streamAbortControllerRef.current) {
      streamAbortControllerRef.current.abort();
      streamAbortControllerRef.current = null;
    }

    // Stop any ongoing audio playback immediately for better interactivity
    if (isPlayingAudio || isTTSActiveRef.current) {
      stopCurrentAudio();
      setIsPlayingAudio(false);
      setCanStopAudio(false);
      isTTSActiveRef.current = false; // Reset guard
    }

    const newUserMessage: ChatMessage = {
      id: Date.now().toString(),
      type: "user",
      content: messageText,
      timestamp: new Date()
    };

    setChatMessages((prev) => [...prev, newUserMessage]);
    setInputMessage("");
    setIsTyping(true);

    const updatedHistory = [...chatHistory, { role: "user" as const, content: messageText }];
    setChatHistory(updatedHistory);

    // Create bot message placeholder
    const botMessageId = (Date.now() + 1).toString();
    const botResponse: ChatMessage = {
      id: botMessageId,
      type: "bot",
      content: "",
      timestamp: new Date()
    };

    setChatMessages((prev) => [...prev, botResponse]);
    setStreamingMessageId(botMessageId);

    // Reset streaming state
    accumulatedTextRef.current = "";
    ttsQueueRef.current = "";
    isTTSProcessingRef.current = false;

    try {
      // Check if the message is asking about uploaded documents
      const isDocumentQuery =
        messageText.toLowerCase().includes("document") ||
        messageText.toLowerCase().includes("uploaded") ||
        messageText.toLowerCase().includes("file") ||
        messageText.toLowerCase().includes("search") ||
        messageText.toLowerCase().includes("find");

      let enhancedContext = "";

      // Search knowledge base if relevant
      if (uploadedDocuments.length > 0 && (isDocumentQuery || messageText.includes("?"))) {
        const searchResults = searchDocuments(messageText);
        if (searchResults.length > 0) {
          enhancedContext = "\n\nBased on your uploaded documents, here's relevant information:\n";
          searchResults.slice(0, 3).forEach((result) => {
            enhancedContext += `\nFrom "${result.document.name}":\n`;
            result.chunks.slice(0, 2).forEach((chunk) => {
              enhancedContext += `- ${chunk.content.substring(0, 200)}...\n`;
            });
          });
          enhancedContext += "\n---\n";
        }
      }

      // Get AI response with context from knowledge base
      const contextualHistory = [...updatedHistory];
      if (enhancedContext) {
        const lastMessage = contextualHistory[contextualHistory.length - 1];
        lastMessage.content = `${lastMessage.content}\n\n[Context from uploaded documents: ${enhancedContext}]`;
      }

      // Create abort controller for this request
      const abortController = new AbortController();
      streamAbortControllerRef.current = abortController;

      // TTS queue for progressive playback
      const ttsChunks: string[] = [];
      let isProcessingTTS = false;
      let sentenceBuffer = "";

      // Process TTS queue progressively
      const processTTSQueue = async () => {
        if (isProcessingTTS || ttsChunks.length === 0 || !audioEnabled) return;

        isProcessingTTS = true;
        const chunkToPlay = ttsChunks.shift()!;

        if (!isTTSActiveRef.current) {
          isTTSActiveRef.current = true;
          setIsPlayingAudio(true);
          setCanStopAudio(true);
        }

        try {
          // Use skipQueue parameter for progressive TTS to avoid delays
          await textToSpeech(chunkToPlay, selectedLanguage);
        } catch (error) {
          console.error("TTS chunk error:", error);
        }

        isProcessingTTS = false;

        // Process next chunk if available
        if (ttsChunks.length > 0) {
          processTTSQueue();
        } else if (!streamAbortControllerRef.current) {
          // No more chunks and streaming is done
          setIsPlayingAudio(false);
          setCanStopAudio(false);
          isTTSActiveRef.current = false;
        }
      };

      // Stream the response
      const fullResponse = await getClaudeChatResponseStream(
        contextualHistory,
        currentTopic?.subject || "",
        currentTopic?.topic || "",
        selectedLanguage,
        (chunk: string) => {
          // Update the message content as chunks arrive
          accumulatedTextRef.current += chunk;
          setChatMessages((prev) => prev.map((msg) => (msg.id === botMessageId ? { ...msg, content: accumulatedTextRef.current } : msg)));

          // Progressive TTS - accumulate text and play complete sentences
          if (audioEnabled && !abortController.signal.aborted) {
            sentenceBuffer += chunk;

            // More aggressive sentence detection for faster audio start
            // Check for sentence endings or natural pauses
            const sentenceEndings = /[.!?][\s]|[.!?]$/;
            const naturalPauses = /[:;,]\s/;

            // Also check for minimum length to avoid very short chunks
            const minChunkLength = 30;

            // Check if we have a complete sentence or a good pause point
            if (sentenceEndings.test(sentenceBuffer) || (sentenceBuffer.length > minChunkLength && naturalPauses.test(sentenceBuffer))) {
              // Split into sentences more intelligently
              const sentences = sentenceBuffer.match(/[^.!?]+[.!?]+/g) || [];

              if (sentences.length > 0) {
                // Process all complete sentences
                const lastChar = sentenceBuffer[sentenceBuffer.length - 1];
                if ([".", "!", "?"].includes(lastChar)) {
                  // All text ends with sentence terminator
                  ttsChunks.push(...sentences.map((s) => s.trim()));
                  sentenceBuffer = "";
                } else {
                  // Keep incomplete sentence in buffer
                  const completeSentences = sentences.slice(0, -1);
                  if (completeSentences.length > 0) {
                    ttsChunks.push(...completeSentences.map((s) => s.trim()));
                    // Reconstruct the remaining text
                    const processedLength = completeSentences.join("").length;
                    sentenceBuffer = sentenceBuffer.substring(processedLength).trim();
                  }
                }

                // Start processing immediately if not already running
                processTTSQueue();
              }
            } else if (sentenceBuffer.length > 100 && !isProcessingTTS) {
              // For very long sentences without punctuation, split at natural points
              const commaIndex = sentenceBuffer.lastIndexOf(",");
              if (commaIndex > minChunkLength) {
                const chunk = sentenceBuffer.substring(0, commaIndex + 1).trim();
                ttsChunks.push(chunk);
                sentenceBuffer = sentenceBuffer.substring(commaIndex + 1).trim();
                processTTSQueue();
              }
            }
          }
        },
        abortController.signal
      );

      // Update chat history with the full response
      setChatHistory((prev) => [...prev, { role: "assistant" as const, content: fullResponse }]);
      setIsTyping(false);
      setStreamingMessageId(null);
      streamAbortControllerRef.current = null;

      // Play any remaining text in the buffer
      if (audioEnabled && sentenceBuffer.trim()) {
        ttsChunks.push(sentenceBuffer.trim());
        processTTSQueue();
      }

      // Wait for all TTS to complete
      const waitForTTSCompletion = setInterval(() => {
        if (ttsChunks.length === 0 && !isProcessingTTS) {
          clearInterval(waitForTTSCompletion);
          setIsPlayingAudio(false);
          setCanStopAudio(false);
          isTTSActiveRef.current = false;
        }
      }, 100);
    } catch (error: any) {
      console.error("Error getting chat response:", error);
      setIsTyping(false);
      setStreamingMessageId(null);

      // Only show error if not aborted
      if (!error.name?.includes("Abort")) {
        setChatMessages((prev) =>
          prev.map((msg) =>
            msg.id === botMessageId
              ? { ...msg, content: "I apologize, but I'm having trouble connecting right now. Please try again in a moment." }
              : msg
          )
        );
      }
    }
  };

  const toggleAudio = () => {
    if (audioEnabled && (isPlayingAudio || isTTSActiveRef.current)) {
      // If audio is playing, stop it
      stopCurrentAudio();
      setIsPlayingAudio(false);
      setCanStopAudio(false);
      isTTSActiveRef.current = false; // Reset guard
    }
    setAudioEnabled(!audioEnabled);
  };

  const stopAudioPlayback = () => {
    console.log("Stop audio button clicked");

    // Force stop all audio playback methods
    try {
      // Stop streaming response if active
      if (streamAbortControllerRef.current) {
        streamAbortControllerRef.current.abort();
        streamAbortControllerRef.current = null;
        setStreamingMessageId(null);
        setIsTyping(false);
        console.log("Streaming response aborted");
      }

      // Stop browser speech synthesis first
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
        console.log("Browser speech synthesis cancelled");
      }

      // Then stop any other audio
      stopCurrentAudio();

      // Reset all states
      setIsPlayingAudio(false);
      setCanStopAudio(false);
      isTTSActiveRef.current = false; // Reset TTS guard
      ttsQueueRef.current = ""; // Clear TTS queue
      isTTSProcessingRef.current = false;

      console.log("All audio playback stopped and states reset");
    } catch (error) {
      console.error("Error stopping audio:", error);
      // Still reset states even if there's an error
      setIsPlayingAudio(false);
      setCanStopAudio(false);
      isTTSActiveRef.current = false;

      // Clear TTS queue and request queue
      ttsQueueRef.current = "";

      // Clear any pending TTS requests in claude.ts
      if ((window as any).ttsRequestQueue) {
        (window as any).ttsRequestQueue.length = 0;
      }
    }
  };

  const generateTopicSpecificFAQs = async (topic: { subject: string; topic: string }) => {
    setIsGeneratingFAQs(true);
    try {
      const newFAQs = await generateClaudeFAQs(topic.subject, topic.topic, selectedLanguage);
      setFaqs(newFAQs);
    } catch (error) {
      console.error("Error generating FAQs:", error);
    } finally {
      setIsGeneratingFAQs(false);
    }
  };

  const toggleFAQ = (id: string) => {
    setFaqs((prev) => prev.map((faq) => (faq.id === id ? { ...faq, isOpen: !faq.isOpen } : faq)));
  };

  const bookmarkMessage = (message: ChatMessage) => {
    const bookmark = {
      id: Date.now().toString(),
      message,
      timestamp: new Date()
    };
    setBookmarks((prev) => [...prev, bookmark]);
  };

  const exportChat = () => {
    const chatContent = chatMessages.map((msg) => `${msg.type === "user" ? "You" : "AI Assistant"}: ${msg.content}`).join("\n\n");

    const blob = new Blob([chatContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `chat-${currentTopic?.topic || "session"}-${new Date().toISOString().split("T")[0]}.txt`;
    a.click();
  };

  const shareChat = async () => {
    const shareText = `Check out this AI learning session on ${currentTopic?.topic || "topic"}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "AI Learning Session",
          text: shareText,
          url: window.location.href
        });
      } catch (err) {
        console.log("Error sharing:", err);
      }
    }
  };

  const performDeepResearch = async () => {
    if (!currentTopic || isDeepSearching) return;

    setIsDeepSearching(true);

    const searchMessage: ChatMessage = {
      id: Date.now().toString(),
      type: "bot",
      content: `🔍 Starting deep research on "${currentTopic.topic}" in ${currentTopic.subject}...\n\nI'm searching across multiple sources to find the best books, videos, podcasts, and articles for you. This may take a moment.`,
      timestamp: new Date()
    };

    setChatMessages((prev) => [...prev, searchMessage]);

    try {
      const searchResults = await performDeepSearch(currentTopic.topic, currentTopic.subject);
      setLastSearchResults(searchResults);

      // Create a special deep search results message
      const resultsMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: `DEEP_SEARCH_RESULTS:${currentTopic.topic}`, // Special marker for rendering
        timestamp: new Date()
      };

      setChatMessages((prev) => [...prev, resultsMessage]);
    } catch (error) {
      console.error("Deep search failed:", error);
      const errorContent =
        error instanceof Error
          ? `❌ Deep search failed: ${error.message}`
          : "❌ Sorry, the deep research failed. Please try again or let me know if you need help with specific aspects of the topic.";

      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: errorContent,
        timestamp: new Date()
      };
      setChatMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsDeepSearching(false);
    }
  };

  const formatDeepSearchResults = (results: DeepSearchResult): string => {
    let content = `# 📚 Deep Research Results for "${currentTopic?.topic}"\n\n`;

    content += `## 📖 Essential Books\n`;
    if (results.books.length > 0) {
      results.books.forEach((book, index) => {
        content += `**${index + 1}. ${book.title}**\n`;
        content += `${book.icon} ${book.domain}\n`;
        content += `${book.description}\n`;
        content += `🔗 [Read More](${book.url})\n\n`;
      });
    } else {
      content += `No specific books found. Try searching academic databases or library catalogs.\n\n`;
    }

    content += `## 🎥 Recommended Videos\n`;
    if (results.videos.length > 0) {
      results.videos.forEach((video, index) => {
        content += `**${index + 1}. ${video.title}**\n`;
        content += `${video.icon} ${video.domain}\n`;
        content += `${video.description}\n`;
        content += `🔗 [Watch Video](${video.url})\n\n`;
      });
    } else {
      content += `No specific videos found. Try searching YouTube or educational platforms.\n\n`;
    }

    content += `## 🎧 Podcasts & Audio\n`;
    if (results.podcasts.length > 0) {
      results.podcasts.forEach((podcast, index) => {
        content += `**${index + 1}. ${podcast.title}**\n`;
        content += `${podcast.icon} ${podcast.domain}\n`;
        content += `${podcast.description}\n`;
        content += `🔗 [Listen Here](${podcast.url})\n\n`;
      });
    } else {
      content += `No specific podcasts found. Try searching Spotify, Apple Podcasts, or Google Podcasts.\n\n`;
    }

    content += `## 📄 Research Articles\n`;
    if (results.articles.length > 0) {
      results.articles.forEach((article, index) => {
        content += `**${index + 1}. ${article.title}**\n`;
        content += `${article.icon} ${article.domain}\n`;
        content += `${article.description}\n`;
        content += `🔗 [Read Article](${article.url})\n\n`;
      });
    } else {
      content += `No specific articles found. Try searching Google Scholar or academic databases.\n\n`;
    }

    content += `## 💡 Research Summary\n`;
    content += `${results.summary}\n\n`;

    content += `---\n*Deep research completed. Click any link to explore these resources further.*`;

    return content;
  };

  const searchInChat = (query: string) => {
    if (!query) return chatMessages;
    return chatMessages.filter((msg) => msg.content.toLowerCase().includes(query.toLowerCase()));
  };

  // NotebookLM-inspired utility functions
  const handleDocumentUpload = async (files: FileList) => {
    const fileArray = Array.from(files);
    setIsProcessingDocument(true);

    for (const file of fileArray) {
      // Validate file before processing
      const validation = validateFile(file);
      if (!validation.valid) {
        // Add error message to chat
        const errorMessage: ChatMessage = {
          id: Date.now().toString(),
          type: "bot",
          content: `❌ Failed to upload "${file.name}": ${validation.error}`,
          timestamp: new Date()
        };
        setChatMessages((prev) => [...prev, errorMessage]);
        continue;
      }

      try {
        // Add specific message for PDF processing
        if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
          const pdfMessage: ChatMessage = {
            id: (Date.now() + 0.5).toString(),
            type: "bot",
            content: `📄 Processing PDF "${file.name}"...\n\nThis may take a moment as I extract text from ${file.type === "application/pdf" ? "the PDF pages" : "what appears to be a PDF file"}. If the PDF contains images or scanned text, I'll automatically use OCR to extract the content.`,
            timestamp: new Date()
          };
          setChatMessages((prev) => [...prev, pdfMessage]);
        } else if (file.type.startsWith("image/")) {
          const imageMessage: ChatMessage = {
            id: (Date.now() + 0.5).toString(),
            type: "bot",
            content: `🖼️ Processing image "${file.name}" with OCR...\n\nI'm analyzing the image to extract any text content. This process may take 10-30 seconds depending on image complexity.`,
            timestamp: new Date()
          };
          setChatMessages((prev) => [...prev, imageMessage]);
        }

        // Process and store document in knowledge base
        const processedDoc = await processAndStoreDocument(file);

        if (processedDoc.status === "ready") {
          setUploadedDocuments((prev) => [...prev, processedDoc]);

          // Add extraction success message for complex files
          if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf") || file.type.startsWith("image/")) {
            const successMessage: ChatMessage = {
              id: (Date.now() + 0.7).toString(),
              type: "bot",
              content: `✅ Successfully extracted ${processedDoc.content.length} characters from "${file.name}"${processedDoc.content.includes("[OCR Extracted") ? " using OCR technology" : ""}!`,
              timestamp: new Date()
            };
            setChatMessages((prev) => [...prev, successMessage]);
          }

          // Add comprehensive success message with detailed summary
          const successMessage: ChatMessage = {
            id: (Date.now() + 1).toString(),
            type: "bot",
            content: `✅ **Successfully processed "${file.name}"!**

📄 **Document Summary:**
${processedDoc.summary}

📚 **Key Points:**
${processedDoc.keyPoints.map((point) => `• ${point}`).join("\n")}

🏷️ **Main Topics:** ${processedDoc.topics.map((topic) => `\`${topic}\``).join(", ")}

👥 **Key Entities Found:** ${
              processedDoc.entities.length > 0
                ? processedDoc.entities
                    .slice(0, 8)
                    .map((entity) => `\`${entity}\``)
                    .join(", ") + (processedDoc.entities.length > 8 ? ` +${processedDoc.entities.length - 8} more` : "")
                : "None identified"
            }

📊 **Document Stats:**
• Total characters: ${processedDoc.content.length.toLocaleString()}
• Extraction method: ${processedDoc.content.includes("[OCR Extracted") ? "OCR (Optical Character Recognition)" : "Direct text extraction"}
• Processing status: Ready for analysis

💡 **What you can do now:**
• Ask questions about the content
• Generate study materials (timeline, mind map, study guide, quiz)
• Search for specific information
• Find connections with other documents

🔍 **Quick Actions:**
• Click the eye icon (👁️) next to the document name in the AI Notebook panel to view the full summary
• Type "summarize [document name]" to get a quick recap
• Ask "what are the key takeaways from [document name]?"

---
*💬 Try asking: "What are the main concepts in this document?" or "Can you explain [specific topic] from the document?"*`,
            timestamp: new Date()
          };
          setChatMessages((prev) => [...prev, successMessage]);

          // Check for related documents
          const relatedDocs = getRelatedDocuments(processedDoc.id);
          if (relatedDocs.length > 0) {
            const relatedMessage: ChatMessage = {
              id: (Date.now() + 2).toString(),
              type: "bot",
              content: `🔗 **Related Documents Found:** I found ${relatedDocs.length} document(s) related to "${file.name}":\n${relatedDocs.map((doc) => `• ${doc.name}`).join("\n")}\n\nThese documents share similar topics and might be useful for comprehensive study.`,
              timestamp: new Date()
            };
            setChatMessages((prev) => [...prev, relatedMessage]);
          }
        } else {
          // Handle error case
          setUploadedDocuments((prev) => [...prev, processedDoc]);

          // Provide helpful error message with suggestions
          let helpfulMessage = `❌ Failed to extract text from "${file.name}": ${processedDoc.errorMessage}`;

          if (processedDoc.errorMessage?.includes("image-based") || processedDoc.errorMessage?.includes("scanned")) {
            helpfulMessage += `\n\n💡 **Suggestions:**\n• This PDF appears to contain scanned images rather than selectable text\n• Try using a PDF with selectable text\n• Or convert the PDF to text format first\n• You can also try uploading individual pages as image files`;
          } else if (processedDoc.errorMessage?.includes("password")) {
            helpfulMessage += `\n\n💡 **Solution:** Please remove the password protection from the PDF and try again.`;
          } else if (processedDoc.errorMessage?.includes("corrupted") || processedDoc.errorMessage?.includes("Invalid PDF")) {
            helpfulMessage += `\n\n💡 **Solution:** The PDF file might be corrupted. Try re-downloading or using a different version of the file.`;
          } else if (processedDoc.errorMessage?.includes("text detected")) {
            helpfulMessage += `\n\n💡 **Suggestions:**\n• Ensure the image contains clear, readable text\n• Try using a higher resolution image\n• Make sure the text is in a supported language (English works best)`;
          }

          const errorMessage: ChatMessage = {
            id: (Date.now() + 1).toString(),
            type: "bot",
            content: helpfulMessage,
            timestamp: new Date()
          };
          setChatMessages((prev) => [...prev, errorMessage]);
        }
      } catch (error) {
        console.error("Document processing failed:", error);
        const errorMsg = error instanceof Error ? error.message : "Unknown error occurred";

        // Add error message to chat
        const errorMessage: ChatMessage = {
          id: (Date.now() + 2).toString(),
          type: "bot",
          content: `❌ Failed to process "${file.name}": ${errorMsg}`,
          timestamp: new Date()
        };
        setChatMessages((prev) => [...prev, errorMessage]);
      }
    }

    setIsProcessingDocument(false);
  };

  const removeDocument = (docId: string) => {
    setUploadedDocuments((prev) => prev.filter((doc) => doc.id !== docId));

    // Add removal message to chat
    const removedDoc = uploadedDocuments.find((doc) => doc.id === docId);
    if (removedDoc) {
      const removalMessage: ChatMessage = {
        id: Date.now().toString(),
        type: "bot",
        content: `🗑️ Removed "${removedDoc.name}" from your documents.`,
        timestamp: new Date()
      };
      setChatMessages((prev) => [...prev, removalMessage]);
    }
  };

  const generateTimeline = async () => {
    if (uploadedDocuments.length === 0) return;

    setIsGenerating((prev) => ({ ...prev, timeline: true }));

    try {
      // Add generation start message to chat
      const startMessage: ChatMessage = {
        id: Date.now().toString(),
        type: "bot",
        content: "🕒 Generating timeline from your documents... This may take a moment as I analyze the content for chronological events.",
        timestamp: new Date()
      };
      setChatMessages((prev) => [...prev, startMessage]);

      const timeline = await generateTimelineFromDocuments(uploadedDocuments);
      setGeneratedTimeline(timeline);

      // Add completion message to chat
      const completionMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: `✅ Timeline generated successfully! Found ${timeline.length} chronological events from your documents. You can view the detailed timeline in the AI Notebook panel.`,
        timestamp: new Date()
      };
      setChatMessages((prev) => [...prev, completionMessage]);
    } catch (error) {
      console.error("Timeline generation failed:", error);

      const errorMessage: ChatMessage = {
        id: (Date.now() + 2).toString(),
        type: "bot",
        content: "❌ Failed to generate timeline. Please ensure your documents contain chronological information and try again.",
        timestamp: new Date()
      };
      setChatMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsGenerating((prev) => ({ ...prev, timeline: false }));
    }
  };

  const generateMindMap = async () => {
    if (uploadedDocuments.length === 0) return;

    setIsGenerating((prev) => ({ ...prev, mindmap: true }));

    try {
      // Add generation start message to chat
      const startMessage: ChatMessage = {
        id: Date.now().toString(),
        type: "bot",
        content: "🧠 Creating mind map from your documents... I'm analyzing the content to identify key concepts and their relationships.",
        timestamp: new Date()
      };
      setChatMessages((prev) => [...prev, startMessage]);

      const mindMap = await generateMindMapFromDocuments(uploadedDocuments);
      setGeneratedMindMap(mindMap);

      // Add completion message to chat
      const completionMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: mindMap
          ? `✅ Mind map created successfully! Generated a visual concept map with ${mindMap.branches.length} main branches and their interconnected subtopics. View it in the AI Notebook panel.`
          : "⚠️ Mind map generation completed but no clear concept structure was found in the documents.",
        timestamp: new Date()
      };
      setChatMessages((prev) => [...prev, completionMessage]);
    } catch (error) {
      console.error("Mind map generation failed:", error);

      const errorMessage: ChatMessage = {
        id: (Date.now() + 2).toString(),
        type: "bot",
        content: "❌ Failed to generate mind map. Please ensure your documents contain structured content and try again.",
        timestamp: new Date()
      };
      setChatMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsGenerating((prev) => ({ ...prev, mindmap: false }));
    }
  };

  const generateStudyGuide = async () => {
    if (uploadedDocuments.length === 0) return;

    setIsGenerating((prev) => ({ ...prev, studyGuide: true }));

    try {
      // Add generation start message to chat
      const startMessage: ChatMessage = {
        id: Date.now().toString(),
        type: "bot",
        content:
          "📚 Creating comprehensive study guide from your documents... I'm organizing the content into structured learning sections with key points and examples.",
        timestamp: new Date()
      };
      setChatMessages((prev) => [...prev, startMessage]);

      const studyGuide = await generateStudyGuideFromDocuments(uploadedDocuments);
      setGeneratedStudyGuide(studyGuide);

      // Add completion message to chat
      const completionMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: studyGuide
          ? `✅ Study guide created successfully! Generated ${studyGuide.sections.length} comprehensive sections with key points, examples, and definitions. Estimated reading time: ${studyGuide.totalReadTime}. View the complete guide in the AI Notebook panel.`
          : "⚠️ Study guide generation completed but insufficient content structure was found.",
        timestamp: new Date()
      };
      setChatMessages((prev) => [...prev, completionMessage]);
    } catch (error) {
      console.error("Study guide generation failed:", error);

      const errorMessage: ChatMessage = {
        id: (Date.now() + 2).toString(),
        type: "bot",
        content: "❌ Failed to generate study guide. Please ensure your documents contain sufficient content and try again.",
        timestamp: new Date()
      };
      setChatMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsGenerating((prev) => ({ ...prev, studyGuide: false }));
    }
  };

  const generateQuiz = async () => {
    if (uploadedDocuments.length === 0) return;

    setIsGenerating((prev) => ({ ...prev, quiz: true }));

    try {
      // Add generation start message to chat
      const startMessage: ChatMessage = {
        id: Date.now().toString(),
        type: "bot",
        content:
          "🧩 Generating practice quiz from your documents... I'm creating questions across different difficulty levels and question types to test your understanding.",
        timestamp: new Date()
      };
      setChatMessages((prev) => [...prev, startMessage]);

      const quiz = await generateQuizFromDocuments(uploadedDocuments);
      setGeneratedQuiz(quiz);

      // Add completion message to chat
      const completionMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content:
          quiz.length > 0
            ? `✅ Quiz generated successfully! Created ${quiz.length} questions covering different topics and difficulty levels. The quiz includes MCQ, short answer, and essay questions based on your document content. View and practice in the AI Notebook panel.`
            : "⚠️ Quiz generation completed but insufficient content was found to create meaningful questions.",
        timestamp: new Date()
      };
      setChatMessages((prev) => [...prev, completionMessage]);
    } catch (error) {
      console.error("Quiz generation failed:", error);

      const errorMessage: ChatMessage = {
        id: (Date.now() + 2).toString(),
        type: "bot",
        content: "❌ Failed to generate quiz. Please ensure your documents contain sufficient content for question creation and try again.",
        timestamp: new Date()
      };
      setChatMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsGenerating((prev) => ({ ...prev, quiz: false }));
    }
  };

  return (
    <DashboardLayout>
      <div className={`min-h-screen bg-gray-50 ${isFullscreen ? "fixed inset-0 z-50" : ""}`}>
        {/* Subtle Background Pattern */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-0 top-0 h-full w-full opacity-5">
            <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-[#094d88] blur-3xl filter" />
            <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-[#10ac8b] blur-3xl filter" />
            <div className="absolute left-1/2 top-1/2 h-96 w-96 rounded-full bg-[#0a7d64] blur-3xl filter" />
          </div>
        </div>

        {/* Main Container */}
        <div className="relative flex h-screen flex-col">
          {/* Modern Header */}
          <header className="border-b border-gray-200 bg-white shadow-sm">
            <div className="px-6 py-4">
              <div className="flex items-center justify-between">
                {/* Left Section - Topic Info */}
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#094d88] to-[#10ac8b] shadow-lg">
                      <Brain className="h-7 w-7 text-white" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 h-4 w-4 animate-pulse rounded-full border-2 border-white bg-[#10ac8b]" />
                  </div>

                  <div>
                    <h1 className="text-xl font-bold text-gray-900">{currentTopic?.topic || "AI Learning Assistant"}</h1>
                    <p className="flex items-center gap-2 text-sm text-gray-600">
                      <Layers className="h-3 w-3" />
                      {currentTopic?.subject || "Advanced Learning Mode"}
                    </p>
                  </div>
                </div>

                {/* Center Section - Quick Actions */}
                <div className="hidden items-center gap-4 lg:flex">
                  <button
                    onClick={exportChat}
                    className="flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 text-sm text-gray-700 transition-all hover:bg-gray-200"
                  >
                    <Download className="h-4 w-4" />
                    <span>Export Chat</span>
                  </button>

                  <button
                    onClick={shareChat}
                    className="flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 text-sm text-gray-700 transition-all hover:bg-gray-200"
                  >
                    <Share2 className="h-4 w-4" />
                    <span>Share</span>
                  </button>

                  <div className="flex items-center gap-3">
                    <div
                      className={`h-2 w-2 rounded-full ${
                        isDeepSearching
                          ? "animate-spin bg-purple-500"
                          : isPlayingAudio
                            ? "animate-ping bg-green-500"
                            : recordingState === "recording"
                              ? "animate-pulse bg-red-500"
                              : recordingState === "processing"
                                ? "animate-bounce bg-blue-500"
                                : "animate-pulse bg-[#10ac8b]"
                      }`}
                    />
                    <span className="text-sm text-gray-600">
                      {isDeepSearching
                        ? "Deep Researching..."
                        : isPlayingAudio
                          ? "AI Speaking..."
                          : recordingState === "recording"
                            ? "Listening..."
                            : recordingState === "processing"
                              ? "Processing..."
                              : "Ready to Chat"}
                    </span>
                  </div>
                </div>

                {/* Right Section - Actions */}
                <div className="flex items-center gap-3">
                  {/* Voice Mode Toggle */}
                  <div className="rounded-xl bg-gray-100 p-1">
                    <div className="flex gap-1">
                      <button
                        onClick={() => setVoiceMode("text")}
                        className={`rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                          voiceMode === "text" ? "bg-[#094d88] text-white" : "text-gray-600 hover:text-gray-900"
                        }`}
                      >
                        <FileText className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setVoiceMode("voice")}
                        className={`rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                          voiceMode === "voice" ? "bg-[#094d88] text-white" : "text-gray-600 hover:text-gray-900"
                        }`}
                      >
                        <Headphones className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Audio Controls */}
                  <div className="flex items-center gap-2">
                    {canStopAudio && (
                      <button
                        onClick={stopAudioPlayback}
                        className="animate-pulse rounded-xl bg-red-500 p-3 text-white shadow-lg transition-all hover:bg-red-600"
                        title="Stop audio playback"
                      >
                        <PauseCircle className="h-5 w-5" />
                      </button>
                    )}
                    <button
                      onClick={toggleAudio}
                      className={`relative rounded-xl p-3 transition-all ${
                        audioEnabled ? "bg-[#094d88] text-white shadow-lg" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                      title={audioEnabled ? "Audio responses enabled" : "Audio responses disabled"}
                    >
                      {isPlayingAudio ? (
                        <>
                          <Volume2 className="h-5 w-5 animate-pulse" />
                          <div className="absolute -right-1 -top-1 h-3 w-3 animate-ping rounded-full bg-green-500" />
                        </>
                      ) : audioEnabled ? (
                        <Volume2 className="h-5 w-5" />
                      ) : (
                        <VolumeX className="h-5 w-5" />
                      )}
                    </button>
                    {/* Test Audio Button - for debugging */}
                    <button
                      onClick={() => {
                        console.log("Testing audio...");
                        testTTS();
                      }}
                      className="rounded-lg bg-purple-500 p-2 text-xs text-white transition-all hover:bg-purple-600"
                      title="Test audio"
                    >
                      Test
                    </button>
                  </div>

                  {/* TTS Provider Selector */}
                  <div className="relative">
                    <select
                      value={localStorage.getItem("preferredTTSProvider") || "elevenlabs"}
                      onChange={(e) => {
                        localStorage.setItem("preferredTTSProvider", e.target.value);
                        // Test the new provider
                        const testText = `Testing ${e.target.value} text to speech. This is how I sound with natural human-like quality.`;
                        textToSpeech(testText, selectedLanguage);
                      }}
                      className="cursor-pointer appearance-none rounded-xl bg-gray-100 px-4 py-2.5 pr-10 text-sm font-medium text-gray-700 transition-all hover:bg-gray-200"
                      title="Choose TTS Provider"
                    >
                      {import.meta.env.VITE_ELEVENLABS_API_KEY && <option value="elevenlabs">ElevenLabs v3 (Best)</option>}
                      {import.meta.env.VITE_OPENAI_API_KEY && <option value="openai">OpenAI</option>}
                      {import.meta.env.VITE_GOOGLE_CLOUD_API_KEY && <option value="google">Google Cloud</option>}
                      {import.meta.env.VITE_AZURE_SPEECH_KEY && <option value="azure">Azure</option>}
                    </select>
                    <Mic className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                  </div>

                  {/* Voice Selector - Show based on provider */}
                  {localStorage.getItem("preferredTTSProvider") === "openai" && import.meta.env.VITE_OPENAI_API_KEY && (
                    <div className="relative">
                      <select
                        value={localStorage.getItem("preferredVoice") || "nova"}
                        onChange={(e) => {
                          localStorage.setItem("preferredVoice", e.target.value);
                          // Test the new voice
                          const testText =
                            e.target.value === "alloy"
                              ? "Hi, I am Alloy, your AI assistant."
                              : e.target.value === "echo"
                                ? "Hello, I am Echo, ready to help you learn."
                                : e.target.value === "fable"
                                  ? "Greetings, I am Fable, here to guide your studies."
                                  : e.target.value === "onyx"
                                    ? "Hello, I am Onyx, your learning companion."
                                    : e.target.value === "nova"
                                      ? "Hi there, I am Nova, happy to assist you."
                                      : "Hello, I am Shimmer, let us learn together.";
                          textToSpeech(testText, selectedLanguage);
                        }}
                        className="cursor-pointer appearance-none rounded-xl bg-gray-100 px-4 py-2.5 pr-10 text-sm font-medium text-gray-700 transition-all hover:bg-gray-200"
                        title="Choose AI voice"
                      >
                        <option value="nova">Nova (Female)</option>
                        <option value="alloy">Alloy (Neutral)</option>
                        <option value="echo">Echo (Male)</option>
                        <option value="fable">Fable (British)</option>
                        <option value="onyx">Onyx (Deep)</option>
                        <option value="shimmer">Shimmer (Soft)</option>
                      </select>
                      <Volume2 className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                    </div>
                  )}

                  {/* ElevenLabs Voice Selector */}
                  {localStorage.getItem("preferredTTSProvider") === "elevenlabs" && import.meta.env.VITE_ELEVENLABS_API_KEY && (
                    <div className="relative">
                      <select
                        value={localStorage.getItem("preferredElevenLabsVoice") || "rachel"}
                        onChange={(e) => {
                          localStorage.setItem("preferredElevenLabsVoice", e.target.value);
                          const testText = "Hello! This is my voice. I can help you learn effectively with clear and natural speech.";
                          textToSpeech(testText, selectedLanguage);
                        }}
                        className="cursor-pointer appearance-none rounded-xl bg-gray-100 px-4 py-2.5 pr-10 text-sm font-medium text-gray-700 transition-all hover:bg-gray-200"
                        title="Choose ElevenLabs voice"
                      >
                        <option value="rachel">Rachel - Calm & Soothing</option>
                        <option value="bella">Bella - Warm & Natural</option>
                        <option value="matilda">Matilda - Friendly American</option>
                        <option value="emily">Emily - Young & Engaging</option>
                        <option value="elli">Elli - Clear Female Voice</option>
                        <option value="charlotte">Charlotte - Professional</option>
                        <option value="lily">Lily - British Narrative</option>
                        <option value="adam">Adam - Deep American Male</option>
                        <option value="antoni">Antoni - Natural Male</option>
                        <option value="josh">Josh - Casual & Deep</option>
                        <option value="daniel">Daniel - News Presenter</option>
                        <option value="alice">Alice - British News</option>
                      </select>
                      <Volume2 className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                    </div>
                  )}

                  {/* Language Selector */}
                  <div className="relative">
                    <select
                      value={selectedLanguage}
                      onChange={(e) => setSelectedLanguage(e.target.value)}
                      className="cursor-pointer appearance-none rounded-xl bg-gray-100 px-4 py-2.5 pr-10 font-medium text-gray-700 transition-all hover:bg-gray-200"
                    >
                      {languages.map((lang) => (
                        <option key={lang.code} value={lang.code}>
                          {lang.flag} {lang.name}
                        </option>
                      ))}
                    </select>
                    <Globe className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                  </div>

                  {/* Fullscreen Toggle */}
                  <button
                    onClick={() => setIsFullscreen(!isFullscreen)}
                    className="rounded-xl bg-gray-100 p-3 text-gray-600 transition-all hover:bg-gray-200"
                  >
                    {isFullscreen ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
                  </button>

                  {/* Take Test Button */}
                  <button
                    onClick={() => navigate("/test2")}
                    className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#094d88] to-[#10ac8b] px-5 py-2.5 font-medium text-white transition-all hover:shadow-lg"
                  >
                    <Target className="h-5 w-5" />
                    <span>Take Test</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          </header>

          {/* Main Content Area */}
          <div className="flex flex-1 overflow-hidden">
            {/* Left Sidebar - Learning Tools Panel */}
            <aside className={`transition-all duration-300 ${showToolsPanel ? "w-80" : "w-0"} overflow-hidden`}>
              <div className="flex h-full flex-col border-r border-gray-200 bg-white">
                <div className="border-b border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                      <BrainIcon className="h-5 w-5 text-[#094d88]" />
                      AI Notebook
                    </h3>
                    <button
                      onClick={() => setShowToolsPanel(false)}
                      className="rounded-lg p-1 text-gray-600 transition-colors hover:bg-gray-100"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-gray-500">
                    Upload documents and let AI create timelines, mind maps, study guides & quizzes
                  </p>
                </div>

                <div className="flex-1 overflow-y-auto p-0">
                  {/* NotebookLM-style Header */}
                  <div className="p-6 pb-4">
                    <div className="mb-6 flex items-center justify-between">
                      <div>
                        <h2 className="mb-1 text-lg font-semibold text-gray-900">Your Notebook</h2>
                        <p className="text-sm leading-relaxed text-gray-600">
                          Upload sources to generate AI-powered study materials, timelines, and quizzes
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div
                          className={`h-2 w-2 rounded-full ${uploadedDocuments.length > 0 ? "animate-pulse bg-[#10ac8b]" : "bg-gray-300"}`}
                        />
                        <span className="text-xs font-medium text-gray-500">
                          {uploadedDocuments.length} source{uploadedDocuments.length !== 1 ? "s" : ""}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Sources Section */}
                  <div className="px-6 pb-6">
                    <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-all duration-300 hover:shadow-md">
                      <div className="p-5">
                        <div className="mb-4 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#094d88] to-[#10ac8b] shadow-sm">
                              <Upload className="h-5 w-5 text-white" />
                            </div>
                            <div>
                              <h3 className="text-sm font-semibold text-gray-900">Sources</h3>
                              <p className="text-xs text-gray-500">Upload documents to get started</p>
                            </div>
                          </div>
                          <button
                            onClick={() => setActiveModal("sources")}
                            className="rounded-lg px-3 py-1.5 text-xs font-medium text-[#094d88] transition-colors hover:bg-gray-50 hover:text-[#10ac8b]"
                          >
                            {uploadedDocuments.length > 0 ? "Manage" : "Add sources"}
                          </button>
                        </div>

                        {uploadedDocuments.length > 0 ? (
                          <div className="space-y-2">
                            {uploadedDocuments.slice(0, 3).map((doc) => (
                              <div key={doc.id} className="group flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-gray-50">
                                <div
                                  className={`flex h-6 w-6 items-center justify-center rounded-lg text-xs ${
                                    doc.type === "pdf"
                                      ? "bg-red-50 text-red-600"
                                      : doc.type === "docx"
                                        ? "bg-blue-50 text-blue-600"
                                        : doc.type === "image"
                                          ? "bg-green-50 text-green-600"
                                          : "bg-gray-50 text-gray-600"
                                  }`}
                                >
                                  {doc.type === "pdf" ? "PDF" : doc.type === "docx" ? "DOC" : doc.type === "image" ? "IMG" : "TXT"}
                                </div>
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-sm font-medium text-gray-900">{doc.name}</p>
                                  <div className="flex items-center gap-2">
                                    <span className="text-xs text-gray-500">{(doc.size / 1024 / 1024).toFixed(1)} MB</span>
                                    <div
                                      className={`h-1.5 w-1.5 rounded-full ${
                                        doc.status === "ready"
                                          ? "bg-[#10ac8b]"
                                          : doc.status === "processing"
                                            ? "animate-pulse bg-amber-500"
                                            : doc.status === "uploading"
                                              ? "animate-pulse bg-blue-500"
                                              : "bg-red-500"
                                      }`}
                                    />
                                    <span className="text-xs capitalize text-gray-500">{doc.status}</span>
                                  </div>
                                </div>
                                {doc.status === "ready" && (
                                  <button
                                    onClick={() => setSelectedDocumentForSummary(doc)}
                                    className="rounded-lg p-1.5 opacity-0 transition-opacity hover:bg-gray-100 group-hover:opacity-100"
                                    title="View summary"
                                  >
                                    <Eye className="h-4 w-4 text-gray-600" />
                                  </button>
                                )}
                              </div>
                            ))}
                            {uploadedDocuments.length > 3 && (
                              <div className="pt-2 text-center">
                                <button
                                  onClick={() => setActiveModal("sources")}
                                  className="text-xs font-medium text-[#094d88] hover:text-[#10ac8b]"
                                >
                                  +{uploadedDocuments.length - 3} more sources
                                </button>
                              </div>
                            )}
                          </div>
                        ) : (
                          <button
                            onClick={() => setActiveModal("sources")}
                            className="group w-full rounded-xl border-2 border-dashed border-gray-200 p-4 transition-all duration-200 hover:border-[#094d88]/30 hover:bg-[#094d88]/5"
                          >
                            <div className="flex flex-col items-center gap-2">
                              <Plus className="h-6 w-6 text-gray-400 transition-colors group-hover:text-[#094d88]" />
                              <span className="text-sm font-medium text-gray-600 transition-colors group-hover:text-[#094d88]">
                                Add your first source
                              </span>
                            </div>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* AI Features Grid */}
                  <div className="px-6">
                    <div className="mb-4">
                      <h3 className="mb-2 text-sm font-semibold text-gray-900">AI-Generated Content</h3>
                      <p className="text-xs text-gray-600">Create study materials from your uploaded sources</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {/* Timeline Card */}
                      <button
                        onClick={() => setActiveModal("timeline")}
                        disabled={uploadedDocuments.length === 0}
                        className="group relative overflow-hidden rounded-xl border border-gray-200/80 bg-white p-4 text-left shadow-sm transition-all duration-300 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-[#10ac8b]/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        <div className="relative">
                          <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#10ac8b] to-[#0a7d64] shadow-sm transition-transform group-hover:scale-105">
                            <Calendar className="h-4 w-4 text-white" />
                          </div>
                          <h3 className="mb-1 text-sm font-semibold text-gray-900">Timeline</h3>
                          <p className="mb-2 text-xs leading-relaxed text-gray-600">Chronological events from your documents</p>
                          <div className="flex items-center gap-1">
                            <div className={`h-1.5 w-1.5 rounded-full ${generatedTimeline.length > 0 ? "bg-[#10ac8b]" : "bg-gray-300"}`} />
                            <span className="text-xs text-gray-500">
                              {generatedTimeline.length > 0 ? `${generatedTimeline.length} events` : "Not generated"}
                            </span>
                          </div>
                        </div>
                      </button>

                      {/* Mind Map Card */}
                      <button
                        onClick={() => setActiveModal("mindmap")}
                        disabled={uploadedDocuments.length === 0}
                        className="group relative overflow-hidden rounded-xl border border-gray-200/80 bg-white p-4 text-left shadow-sm transition-all duration-300 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-[#094d88]/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        <div className="relative">
                          <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#094d88] to-[#063456] shadow-sm transition-transform group-hover:scale-105">
                            <Network className="h-4 w-4 text-white" />
                          </div>
                          <h3 className="mb-1 text-sm font-semibold text-gray-900">Mind Map</h3>
                          <p className="mb-2 text-xs leading-relaxed text-gray-600">Visual concept relationships</p>
                          <div className="flex items-center gap-1">
                            <div className={`h-1.5 w-1.5 rounded-full ${generatedMindMap ? "bg-[#094d88]" : "bg-gray-300"}`} />
                            <span className="text-xs text-gray-500">{generatedMindMap ? "Generated" : "Not generated"}</span>
                          </div>
                        </div>
                      </button>

                      {/* Study Guide Card */}
                      <button
                        onClick={() => setActiveModal("study-guide")}
                        disabled={uploadedDocuments.length === 0}
                        className="group relative overflow-hidden rounded-xl border border-gray-200/80 bg-white p-4 text-left shadow-sm transition-all duration-300 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        <div className="relative">
                          <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 shadow-sm transition-transform group-hover:scale-105">
                            <BookOpen className="h-4 w-4 text-white" />
                          </div>
                          <h3 className="mb-1 text-sm font-semibold text-gray-900">Study Guide</h3>
                          <p className="mb-2 text-xs leading-relaxed text-gray-600">Structured learning notes</p>
                          <div className="flex items-center gap-1">
                            <div className={`h-1.5 w-1.5 rounded-full ${generatedStudyGuide ? "bg-amber-500" : "bg-gray-300"}`} />
                            <span className="text-xs text-gray-500">{generatedStudyGuide ? "Generated" : "Not generated"}</span>
                          </div>
                        </div>
                      </button>

                      {/* Quiz Generator Card */}
                      <button
                        onClick={() => setActiveModal("quiz-gen")}
                        disabled={uploadedDocuments.length === 0}
                        className="group relative overflow-hidden rounded-xl border border-gray-200/80 bg-white p-4 text-left shadow-sm transition-all duration-300 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        <div className="relative">
                          <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 shadow-sm transition-transform group-hover:scale-105">
                            <BrainIcon className="h-4 w-4 text-white" />
                          </div>
                          <h3 className="mb-1 text-sm font-semibold text-gray-900">Quiz</h3>
                          <p className="mb-2 text-xs leading-relaxed text-gray-600">Practice questions & tests</p>
                          <div className="flex items-center gap-1">
                            <div className={`h-1.5 w-1.5 rounded-full ${generatedQuiz.length > 0 ? "bg-purple-500" : "bg-gray-300"}`} />
                            <span className="text-xs text-gray-500">
                              {generatedQuiz.length > 0 ? `${generatedQuiz.length} questions` : "Not generated"}
                            </span>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  {uploadedDocuments.length > 0 && (
                    <div className="p-6 pt-4">
                      <div className="rounded-xl border border-[#094d88]/10 bg-gradient-to-r from-[#094d88]/5 to-[#10ac8b]/5 p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#094d88] to-[#10ac8b]">
                              <Sparkles className="h-4 w-4 text-white" />
                            </div>
                            <div>
                              <h3 className="text-sm font-semibold text-gray-900">Generate All</h3>
                              <p className="text-xs text-gray-600">Create timeline, mind map, study guide & quiz</p>
                            </div>
                          </div>
                          <button
                            onClick={async () => {
                              await Promise.all([generateTimeline(), generateMindMap(), generateStudyGuide(), generateQuiz()]);
                            }}
                            disabled={Object.values(isGenerating).some(Boolean)}
                            className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#094d88] to-[#10ac8b] px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:shadow-md disabled:opacity-50"
                          >
                            {Object.values(isGenerating).some(Boolean) ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Wand2 className="h-4 w-4" />
                            )}
                            Generate
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </aside>

            {/* Main Chat Area */}
            <main className="flex flex-1 flex-col overflow-hidden bg-gray-50">
              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-6">
                <div className="mx-auto max-w-4xl space-y-4">
                  {!showToolsPanel && (
                    <button
                      onClick={() => setShowToolsPanel(true)}
                      className="mb-4 rounded-lg bg-white p-2 text-gray-600 shadow-sm transition-all hover:bg-gray-100 hover:text-gray-900"
                    >
                      <Layers className="h-5 w-5" />
                    </button>
                  )}

                  {(searchQuery ? searchInChat(searchQuery) : chatMessages).map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.type === "user" ? "justify-end" : "justify-start"} animate-fadeIn group gap-3`}
                    >
                      {message.type === "bot" && (
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#094d88] to-[#10ac8b] shadow-md">
                          <Bot className="h-5 w-5 text-white" />
                        </div>
                      )}
                      <div
                        className={`relative ${
                          message.content.startsWith("DEEP_SEARCH_RESULTS:") ? "max-w-[95%] p-0" : "max-w-[70%] px-5 py-3"
                        } rounded-2xl ${
                          message.type === "user"
                            ? "bg-[#094d88] text-white"
                            : message.content.startsWith("DEEP_SEARCH_RESULTS:")
                              ? "border-0 bg-transparent shadow-none"
                              : "border border-gray-100 bg-white text-gray-900 shadow-sm"
                        }`}
                      >
                        {message.content.startsWith("DEEP_SEARCH_RESULTS:") ? (
                          <div className="w-full">
                            {lastSearchResults && (
                              <DeepSearchResults
                                searchResults={lastSearchResults}
                                topic={message.content.replace("DEEP_SEARCH_RESULTS:", "")}
                              />
                            )}
                          </div>
                        ) : (
                          <p className="whitespace-pre-wrap leading-relaxed">{formatDisplayText(message.content)}</p>
                        )}
                        {!message.content.startsWith("DEEP_SEARCH_RESULTS:") && (
                          <div className="mt-1 flex items-center justify-between">
                            <span className={`text-xs ${message.type === "user" ? "text-blue-100" : "text-gray-500"}`}>
                              {new Date(message.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                            </span>
                            {message.type === "bot" && (
                              <button
                                onClick={() => bookmarkMessage(message)}
                                className="rounded p-1 opacity-0 transition-opacity hover:bg-gray-100 group-hover:opacity-100"
                                title="Bookmark this message"
                              >
                                <BookmarkPlus className="h-3.5 w-3.5 text-gray-600" />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                      {message.type === "user" && (
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gray-200">
                          <User className="h-5 w-5 text-gray-700" />
                        </div>
                      )}
                    </div>
                  ))}

                  {isTyping && !streamingMessageId && (
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#094d88] to-[#10ac8b] shadow-md">
                        <Bot className="h-5 w-5 text-white" />
                      </div>
                      <div className="rounded-2xl border border-gray-100 bg-white px-5 py-3 shadow-sm">
                        <div className="flex gap-1.5">
                          <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: "0ms" }} />
                          <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: "150ms" }} />
                          <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: "300ms" }} />
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>
              </div>

              {/* Modern Input Area */}
              <div className="border-t border-gray-200 bg-white p-6">
                <div className="mx-auto max-w-4xl">
                  {/* Quick Response Buttons for Initial Message */}
                  {chatMessages.length === 1 && chatMessages[0].id.startsWith("initial-") && (
                    <div className="mb-4 flex flex-wrap gap-2">
                      <button
                        onClick={() => {
                          const msg = "Yes, please provide comprehensive study notes on this topic.";
                          handleSendMessage(msg);
                        }}
                        className="rounded-lg bg-[#094d88]/10 px-4 py-2 text-sm font-medium text-[#094d88] transition-all hover:bg-[#094d88]/20"
                      >
                        📚 Get Study Notes
                      </button>
                      <button
                        onClick={() => {
                          const msg = "Show me related reference materials and resources.";
                          handleSendMessage(msg);
                        }}
                        className="rounded-lg bg-[#094d88]/10 px-4 py-2 text-sm font-medium text-[#094d88] transition-all hover:bg-[#094d88]/20"
                      >
                        🔗 Reference Materials
                      </button>
                      <button
                        onClick={() => {
                          const msg = "I need practice questions and examples for this topic.";
                          handleSendMessage(msg);
                        }}
                        className="rounded-lg bg-[#094d88]/10 px-4 py-2 text-sm font-medium text-[#094d88] transition-all hover:bg-[#094d88]/20"
                      >
                        💡 Practice Questions
                      </button>
                      <button
                        onClick={() => {
                          const msg = "Explain the key concepts and important takeaways.";
                          handleSendMessage(msg);
                        }}
                        className="rounded-lg bg-[#094d88]/10 px-4 py-2 text-sm font-medium text-[#094d88] transition-all hover:bg-[#094d88]/20"
                      >
                        🎯 Key Concepts
                      </button>
                    </div>
                  )}
                  {/* Voice Visualization */}
                  {recordingState === "recording" && (
                    <div className="mb-4 rounded-2xl border border-red-200 bg-gradient-to-r from-red-50 to-pink-50 p-4">
                      <div ref={waveformContainerRef} className="mb-2 h-16 w-full" />
                      <div className="flex items-center justify-center gap-2 text-sm text-gray-700">
                        <div className="h-3 w-3 animate-pulse rounded-full bg-red-500" />
                        <span className="font-medium">🎙️ Recording... Click microphone to stop</span>
                      </div>
                    </div>
                  )}

                  {/* Processing Visualization */}
                  {recordingState === "processing" && (
                    <div className="mb-4 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 p-4">
                      <div className="flex items-center justify-center gap-3 text-sm text-gray-700">
                        <div className="flex gap-1">
                          <div className="h-2 w-2 animate-bounce rounded-full bg-blue-500" style={{ animationDelay: "0ms" }} />
                          <div className="h-2 w-2 animate-bounce rounded-full bg-blue-500" style={{ animationDelay: "150ms" }} />
                          <div className="h-2 w-2 animate-bounce rounded-full bg-blue-500" style={{ animationDelay: "300ms" }} />
                        </div>
                        <span className="font-medium">🤖 Processing your voice...</span>
                      </div>
                    </div>
                  )}

                  {/* AI Speaking/Streaming Visualization */}
                  {(isPlayingAudio || streamingMessageId) && (
                    <div className="mb-4 rounded-2xl border border-green-200 bg-gradient-to-r from-green-50 to-emerald-50 p-4">
                      <div className="flex items-center justify-between gap-3 text-sm text-gray-700">
                        <div className="flex items-center gap-3">
                          <div className="flex gap-1">
                            <div className="h-3 w-3 animate-pulse rounded-full bg-green-500" />
                            <div className="h-4 w-2 animate-bounce rounded-full bg-green-400" style={{ animationDelay: "100ms" }} />
                            <div className="h-2 w-3 animate-pulse rounded-full bg-green-500" style={{ animationDelay: "200ms" }} />
                            <div className="h-5 w-2 animate-bounce rounded-full bg-green-400" style={{ animationDelay: "300ms" }} />
                            <div className="h-3 w-3 animate-pulse rounded-full bg-green-500" style={{ animationDelay: "400ms" }} />
                          </div>
                          <span className="font-medium">{isPlayingAudio ? "🔊 AI is speaking..." : "✨ AI is responding..."}</span>
                        </div>
                        <button
                          onClick={stopAudioPlayback}
                          className="flex items-center gap-1 rounded-lg bg-red-500 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-red-600"
                        >
                          <PauseCircle className="h-3 w-3" />
                          Stop
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-4">
                    {/* Voice/Text Toggle */}
                    {voiceMode === "voice" ? (
                      <div className="flex gap-2">
                        <button
                          onClick={startRecording}
                          disabled={recordingState === "processing"}
                          className={`relative rounded-xl p-4 transition-all ${
                            recordingState === "recording"
                              ? "bg-red-500 text-white shadow-lg shadow-red-500/25"
                              : recordingState === "processing"
                                ? "cursor-not-allowed bg-blue-100 text-blue-600"
                                : "border-2 border-gray-300 bg-white text-gray-700 hover:border-[#094d88] hover:bg-gray-50 hover:shadow-md"
                          }`}
                          title={
                            recordingState === "recording"
                              ? "Click to stop recording"
                              : recordingState === "processing"
                                ? "Processing voice..."
                                : "Click to start voice recording"
                          }
                        >
                          {recordingState === "processing" ? (
                            <>
                              <RefreshCw className="h-5 w-5 animate-spin" />
                              <div className="absolute -right-1 -top-1 h-3 w-3 animate-ping rounded-full bg-blue-500" />
                            </>
                          ) : recordingState === "recording" ? (
                            <>
                              <MicOff className="h-5 w-5" />
                              <div className="absolute -right-1 -top-1 h-3 w-3 animate-pulse rounded-full bg-red-500" />
                            </>
                          ) : (
                            <Mic className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                    ) : null}

                    {/* Text Input */}
                    <div className="relative flex-1">
                      <input
                        type="text"
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                        placeholder={voiceMode === "voice" ? "Type or use voice input..." : "Ask anything about your studies..."}
                        className="w-full rounded-xl border-2 border-gray-300 bg-white px-6 py-4 text-gray-900 placeholder-gray-400 transition-all focus:border-[#094d88] focus:ring-2 focus:ring-[#094d88]/20"
                      />
                      <button
                        onClick={handleSendMessage}
                        disabled={!inputMessage.trim()}
                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-[#094d88] p-3 text-white transition-colors hover:bg-[#10ac8b] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <Send className="h-5 w-5" />
                      </button>
                    </div>

                    {/* Deep Search Button */}
                    <button
                      onClick={performDeepResearch}
                      disabled={isDeepSearching || !currentTopic}
                      className={`rounded-xl p-4 transition-all ${
                        isDeepSearching
                          ? "cursor-not-allowed bg-blue-500 text-white"
                          : "bg-gradient-to-r from-purple-500 to-blue-600 text-white shadow-lg hover:from-purple-600 hover:to-blue-700"
                      }`}
                      title="Deep Research - Find books, videos, podcasts, and articles"
                    >
                      {isDeepSearching ? <Loader2 className="h-5 w-5 animate-spin" /> : <Globe2 className="h-5 w-5" />}
                    </button>

                    {/* Quick Actions */}
                    <button
                      onClick={() => setActivePanel(activePanel === "faq" ? "chat" : "faq")}
                      className={`rounded-xl p-4 transition-all ${
                        activePanel === "faq" ? "bg-[#10ac8b] text-white shadow-lg" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      <HelpCircle className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </main>

            {/* Right Sidebar - FAQ Panel */}
            <aside className={`transition-all duration-300 ${activePanel === "faq" ? "w-96" : "w-0"} overflow-hidden`}>
              <div className="flex h-full flex-col border-l border-gray-200 bg-white">
                <div className="bg-gradient-to-r from-[#094d88] to-[#10ac8b] p-6 text-white">
                  <div className="flex items-center justify-between">
                    <h3 className="flex items-center gap-2 text-xl font-semibold">
                      <Sparkles className="h-6 w-6" />
                      Smart Questions
                    </h3>
                    <button onClick={() => setActivePanel("chat")} className="rounded-lg p-1 transition-colors hover:bg-white/20">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
                  <div className="space-y-3">
                    {faqs.length === 0 && !isGeneratingFAQs && (
                      <div className="py-12 text-center">
                        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-[#094d88]/10">
                          <HelpCircle className="h-10 w-10 text-[#094d88]" />
                        </div>
                        <p className="mb-4 text-gray-600">No questions generated yet</p>
                        <button
                          onClick={() => currentTopic && generateTopicSpecificFAQs(currentTopic)}
                          className="rounded-xl bg-[#094d88] px-6 py-3 font-medium text-white transition-all hover:bg-[#10ac8b]"
                        >
                          Generate Smart Questions
                        </button>
                      </div>
                    )}

                    {faqs.map((faq) => (
                      <div
                        key={faq.id}
                        className="overflow-hidden rounded-xl border border-gray-200 bg-white transition-all hover:shadow-md"
                      >
                        <button onClick={() => toggleFAQ(faq.id)} className="w-full p-4 text-left transition-colors hover:bg-gray-50">
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex flex-1 items-center gap-3">
                              <div
                                className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg transition-all ${
                                  faq.isOpen ? "bg-[#094d88] text-white" : "bg-[#094d88]/10 text-[#094d88]"
                                }`}
                              >
                                {faq.isOpen ? <Lightbulb className="h-4 w-4" /> : <HelpCircle className="h-4 w-4" />}
                              </div>
                              <span className="font-medium text-gray-900">{faq.question}</span>
                            </div>
                            <ChevronDown className={`h-5 w-5 text-gray-400 transition-transform ${faq.isOpen ? "rotate-180" : ""}`} />
                          </div>
                        </button>

                        {faq.isOpen && (
                          <div className="border-t border-gray-200 px-4 pb-4 pt-2">
                            <p className="pl-11 leading-relaxed text-gray-700">{faq.answer}</p>
                          </div>
                        )}
                      </div>
                    ))}

                    {isGeneratingFAQs && (
                      <div className="flex items-center justify-center py-12">
                        <div className="flex flex-col items-center gap-4">
                          <div className="relative h-16 w-16">
                            <div className="absolute inset-0 animate-ping rounded-full bg-[#094d88]/20" />
                            <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#094d88]/30">
                              <Sparkles className="h-8 w-8 animate-pulse text-[#094d88]" />
                            </div>
                          </div>
                          <p className="text-sm text-gray-600">Generating smart questions...</p>
                        </div>
                      </div>
                    )}

                    {faqs.length > 0 && !isGeneratingFAQs && (
                      <button
                        onClick={() => currentTopic && generateTopicSpecificFAQs(currentTopic)}
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 font-medium text-gray-700 transition-all hover:bg-gray-200"
                      >
                        <RefreshCw className="h-4 w-4" />
                        <span>Refresh Questions</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </aside>

            {/* Teacher Profile Section */}
            <aside className={`transition-all duration-300 ${showTeacherProfile ? "w-80" : "w-0"} overflow-hidden`}>
              <div className="flex h-full flex-col border-l border-gray-200 bg-white">
                {/* Header */}
                <div className="bg-gradient-to-br from-[#094d88] to-[#0a7d64] p-6 text-white">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="flex items-center gap-2 text-xl font-semibold">
                      <GraduationCap className="h-6 w-6" />
                      Your Instructor
                    </h3>
                    <button onClick={() => setShowTeacherProfile(false)} className="rounded-lg p-1 transition-colors hover:bg-white/20">
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {currentTopic?.instructor && (
                    <div className="space-y-4">
                      {/* Profile Image and Basic Info */}
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <div className="h-20 w-20 rounded-full bg-white p-1">
                            <img
                              src={currentTopic.instructor.image || "/Cheziyan.png"}
                              alt={currentTopic.instructor.name}
                              className="h-full w-full rounded-full object-cover"
                            />
                          </div>
                          <div className="absolute -bottom-1 -right-1 rounded-full bg-yellow-400 p-1">
                            <Star className="h-4 w-4 fill-current text-yellow-900" />
                          </div>
                        </div>
                        <div>
                          <h4 className="text-xl font-bold">{currentTopic.instructor.name}</h4>
                          <p className="text-sm text-white/90">{currentTopic.instructor.expertise}</p>
                          <div className="mt-1 flex items-center gap-2">
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-current" />
                              <span className="text-sm font-medium">{currentTopic.instructor.rating}</span>
                            </div>
                            <span className="text-xs text-white/70">•</span>
                            <span className="text-xs text-white/80">{currentTopic.instructor.experience}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
                  {/* Special Instructor Profile for Mr. ILAN CHEZHIAN */}
                  {currentTopic?.instructor?.name === "Mr. ILAN CHEZHIAN" ? (
                    <div className="space-y-6">
                      {/* Background */}
                      <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                        <h5 className="mb-3 flex items-center gap-2 font-semibold text-gray-900">
                          <Briefcase className="h-5 w-5 text-[#094d88]" />
                          Professional Background
                        </h5>
                        <div className="space-y-2 text-sm text-gray-600">
                          <p>• Former Assistant Commander, CRPF</p>
                          <p>• South India's leading Geography faculty</p>
                          <p>• Specialized in Regional Geography</p>
                          <p>• Expert in Map-based questions</p>
                        </div>
                      </div>

                      {/* Achievements */}
                      <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                        <h5 className="mb-3 flex items-center gap-2 font-semibold text-gray-900">
                          <Trophy className="h-5 w-5 text-[#094d88]" />
                          Remarkable Achievements
                        </h5>
                        <div className="space-y-4">
                          <div className="flex items-start gap-3">
                            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-purple-100">
                              <Users2 className="h-5 w-5 text-purple-600" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">5,000+</p>
                              <p className="text-sm text-gray-600">Candidates trained for competitive exams</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-green-100">
                              <Medal className="h-5 w-5 text-green-600" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">400+</p>
                              <p className="text-sm text-gray-600">Students in IAS, IPS, IRS, IFOS services</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-yellow-100">
                              <Award className="h-5 w-5 text-yellow-600" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">Top 100</p>
                              <p className="text-sm text-gray-600">Civil services aspirants among his students</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Teaching Methodology */}
                      <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                        <h5 className="mb-3 flex items-center gap-2 font-semibold text-gray-900">
                          <BookOpen className="h-5 w-5 text-[#094d88]" />
                          Teaching Methodology
                        </h5>
                        <div className="space-y-2 text-sm text-gray-600">
                          <p>• Concept-based learning approach</p>
                          <p>• Extensive use of maps and diagrams</p>
                          <p>• Real-world application focus</p>
                          <p>• Previous year question analysis</p>
                          <p>• Regular mock tests and assessments</p>
                        </div>
                      </div>

                      {/* Special Note */}
                      <div className="rounded-xl border border-purple-200 bg-gradient-to-r from-purple-50 to-blue-50 p-5">
                        <p className="text-sm italic text-gray-700">
                          "Geography is not just about memorizing facts, it's about understanding the earth's patterns and their impact on
                          human life. My mission is to make every student see the world through a geographer's lens."
                        </p>
                        <p className="mt-2 text-right text-xs text-gray-500">- Mr. ILAN CHEZHIAN</p>
                      </div>
                    </div>
                  ) : (
                    /* Default instructor profile */
                    <div className="space-y-6">
                      {/* Background */}
                      <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                        <h5 className="mb-3 flex items-center gap-2 font-semibold text-gray-900">
                          <Briefcase className="h-5 w-5 text-[#094d88]" />
                          Professional Background
                        </h5>
                        <div className="space-y-2 text-sm text-gray-600">
                          <p>{currentTopic?.instructor?.expertise || "Expert Faculty"}</p>
                          <p>{currentTopic?.instructor?.experience || "Experienced Educator"}</p>
                        </div>
                      </div>

                      {/* Teaching Focus */}
                      <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                        <h5 className="mb-3 flex items-center gap-2 font-semibold text-gray-900">
                          <Target className="h-5 w-5 text-[#094d88]" />
                          Teaching Focus
                        </h5>
                        <div className="space-y-2 text-sm text-gray-600">
                          <p>• Comprehensive subject coverage</p>
                          <p>• Interactive teaching methods</p>
                          <p>• Regular assessments</p>
                          <p>• Doubt clearing sessions</p>
                        </div>
                      </div>

                      {/* Class Info */}
                      <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                        <h5 className="mb-3 flex items-center gap-2 font-semibold text-gray-900">
                          <Clock className="h-5 w-5 text-[#094d88]" />
                          Today's Class
                        </h5>
                        <div className="space-y-2 text-sm text-gray-600">
                          <p>
                            <span className="font-medium">Subject:</span> {currentTopic?.subject}
                          </p>
                          <p>
                            <span className="font-medium">Topic:</span> {currentTopic?.topic}
                          </p>
                          <p>
                            <span className="font-medium">Duration:</span> {currentTopic?.schedule?.duration}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Contact/Connect Button */}
                  <div className="mt-6">
                    <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#094d88] px-4 py-3 font-medium text-white transition-all hover:bg-[#0a7d64]">
                      <MessageSquare className="h-5 w-5" />
                      Ask Instructor a Question
                    </button>
                  </div>
                </div>

                {/* Toggle Button when hidden */}
                {!showTeacherProfile && (
                  <button
                    onClick={() => setShowTeacherProfile(true)}
                    className="absolute -left-10 top-1/2 -translate-y-1/2 transform rounded-l-lg bg-white p-2 shadow-md transition-all hover:bg-gray-50"
                  >
                    <ChevronLeft className="h-5 w-5 text-gray-600" />
                  </button>
                )}
              </div>
            </aside>
          </div>
        </div>

        {/* Audio Element for TTS */}
        <audio ref={audioRef} className="hidden" />

        {/* Reward Popup */}
        {showReward && <RewardPopup reward={showReward} onClose={() => setShowReward(null)} />}

        {/* Modal Popups */}
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="max-h-[90vh] w-full max-w-6xl overflow-hidden rounded-2xl bg-white shadow-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-gray-200 p-6">
                <h2 className="flex items-center gap-3 text-2xl font-bold text-gray-900">
                  {activeModal === "sources" && (
                    <>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500">
                        <Upload className="h-5 w-5 text-white" />
                      </div>
                      Document Sources
                    </>
                  )}
                  {activeModal === "timeline" && (
                    <>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-500">
                        <Calendar className="h-5 w-5 text-white" />
                      </div>
                      Generated Timeline
                    </>
                  )}
                  {activeModal === "mindmap" && (
                    <>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500">
                        <Network className="h-5 w-5 text-white" />
                      </div>
                      Mind Map
                    </>
                  )}
                  {activeModal === "study-guide" && (
                    <>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500">
                        <BookOpen className="h-5 w-5 text-white" />
                      </div>
                      Study Guide
                    </>
                  )}
                  {activeModal === "quiz-gen" && (
                    <>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500">
                        <BrainIcon className="h-5 w-5 text-white" />
                      </div>
                      Quiz Generator
                    </>
                  )}
                </h2>
                <button onClick={() => setActiveModal(null)} className="rounded-lg p-2 transition-colors hover:bg-gray-100">
                  <X className="h-6 w-6 text-gray-400" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="max-h-[calc(90vh-80px)] overflow-y-auto p-6">
                {activeModal === "sources" && (
                  <DocumentSourcesPanel
                    uploadedDocuments={uploadedDocuments}
                    onUpload={handleDocumentUpload}
                    onRemove={removeDocument}
                    isProcessing={isProcessingDocument}
                  />
                )}

                {activeModal === "timeline" && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">Generated Timeline</h3>
                        <p className="text-gray-600">Chronological events extracted from your documents</p>
                      </div>
                      <button
                        onClick={generateTimeline}
                        disabled={uploadedDocuments.length === 0 || isGenerating.timeline}
                        className="flex items-center gap-2 rounded-xl bg-green-500 px-6 py-3 text-white transition-colors hover:bg-green-600 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isGenerating.timeline ? <Loader2 className="h-5 w-5 animate-spin" /> : <Wand2 className="h-5 w-5" />}
                        Generate Timeline
                      </button>
                    </div>

                    {generatedTimeline.length > 0 ? (
                      <div className="space-y-6">
                        {generatedTimeline.map((event, index) => (
                          <div key={event.id} className="flex gap-6">
                            <div className="flex flex-col items-center">
                              <div
                                className={`h-6 w-6 rounded-full ${
                                  event.importance === "high"
                                    ? "bg-red-500"
                                    : event.importance === "medium"
                                      ? "bg-yellow-500"
                                      : "bg-green-500"
                                }`}
                              />
                              {index < generatedTimeline.length - 1 && <div className="mt-3 h-20 w-0.5 bg-gray-200" />}
                            </div>
                            <div className="flex-1 pb-8">
                              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                                <div className="mb-3 flex items-start justify-between">
                                  <div className="flex-1">
                                    <h4 className="mb-1 text-lg font-semibold text-gray-900">{event.title}</h4>
                                    <div className="flex items-center gap-2">
                                      <span
                                        className={`rounded-full px-2 py-1 text-xs font-medium ${
                                          event.category === "Historical"
                                            ? "bg-blue-100 text-blue-800"
                                            : event.category === "Scientific"
                                              ? "bg-green-100 text-green-800"
                                              : event.category === "Personal"
                                                ? "bg-purple-100 text-purple-800"
                                                : "bg-gray-100 text-gray-800"
                                        }`}
                                      >
                                        {event.category}
                                      </span>
                                    </div>
                                  </div>
                                  <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-500">{event.date}</span>
                                </div>
                                <p className="mb-4 leading-relaxed text-gray-700">{event.description}</p>
                                <div className="flex items-center gap-2">
                                  <BookOpen className="h-4 w-4 text-gray-400" />
                                  <span className="text-sm text-gray-500">Source: {event.source}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="py-16 text-center">
                        <Calendar className="mx-auto mb-6 h-20 w-20 text-gray-300" />
                        <h3 className="mb-2 text-xl font-semibold text-gray-900">No timeline generated yet</h3>
                        <p className="mb-6 text-gray-600">
                          Upload documents and click "Generate Timeline" to create a chronological view of events
                        </p>
                        {uploadedDocuments.length === 0 && (
                          <button
                            onClick={() => setActiveModal("sources")}
                            className="rounded-xl bg-blue-500 px-6 py-3 text-white transition-colors hover:bg-blue-600"
                          >
                            Upload Documents First
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {activeModal === "mindmap" && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">Mind Map</h3>
                        <p className="text-gray-600">Visual concept mapping from your uploaded content</p>
                      </div>
                      <button
                        onClick={generateMindMap}
                        disabled={uploadedDocuments.length === 0 || isGenerating.mindmap}
                        className="flex items-center gap-2 rounded-xl bg-purple-500 px-6 py-3 text-white transition-colors hover:bg-purple-600 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isGenerating.mindmap ? <Loader2 className="h-5 w-5 animate-spin" /> : <Network className="h-5 w-5" />}
                        Generate Mind Map
                      </button>
                    </div>

                    {generatedMindMap ? (
                      <div className="rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50 to-indigo-50 p-8">
                        {/* Central Node */}
                        <div className="mb-12 text-center">
                          <div className="inline-block rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 px-8 py-4 text-xl font-bold text-white shadow-lg">
                            {generatedMindMap.central}
                          </div>
                        </div>

                        {/* Branches */}
                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                          {generatedMindMap.branches.map((branch) => (
                            <div key={branch.id} className="relative">
                              <div
                                className="mb-6 rounded-xl px-6 py-3 text-center font-semibold text-white shadow-md"
                                style={{ backgroundColor: branch.color }}
                              >
                                {branch.title}
                              </div>

                              <div className="space-y-4">
                                {branch.subbranches.map((sub) => (
                                  <div key={sub.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                                    <h5 className="mb-3 font-semibold text-gray-900">{sub.title}</h5>
                                    <ul className="space-y-2">
                                      {sub.details.map((detail, idx) => (
                                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                                          <div className="h-2 w-2 flex-shrink-0 rounded-full bg-gray-400" />
                                          {detail}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="py-16 text-center">
                        <Network className="mx-auto mb-6 h-20 w-20 text-gray-300" />
                        <h3 className="mb-2 text-xl font-semibold text-gray-900">No mind map generated yet</h3>
                        <p className="mb-6 text-gray-600">Upload documents and click "Generate Mind Map" to create a visual concept map</p>
                        {uploadedDocuments.length === 0 && (
                          <button
                            onClick={() => setActiveModal("sources")}
                            className="rounded-xl bg-blue-500 px-6 py-3 text-white transition-colors hover:bg-blue-600"
                          >
                            Upload Documents First
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {activeModal === "study-guide" && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">Study Guide</h3>
                        <p className="text-gray-600">Comprehensive study notes generated from your documents</p>
                      </div>
                      <button
                        onClick={generateStudyGuide}
                        disabled={uploadedDocuments.length === 0 || isGenerating.studyGuide}
                        className="flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-white transition-colors hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isGenerating.studyGuide ? <Loader2 className="h-5 w-5 animate-spin" /> : <BookOpen className="h-5 w-5" />}
                        Generate Study Guide
                      </button>
                    </div>

                    {generatedStudyGuide ? (
                      <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                        <div className="mb-8 text-center">
                          <h2 className="mb-4 text-2xl font-bold text-gray-900">{generatedStudyGuide.title}</h2>
                          <div className="flex items-center justify-center gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              <span>{generatedStudyGuide.totalReadTime}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <BarChart3 className="h-4 w-4" />
                              <span
                                className={`rounded-full px-2 py-1 text-xs font-medium ${
                                  generatedStudyGuide.difficulty === "beginner"
                                    ? "bg-green-100 text-green-800"
                                    : generatedStudyGuide.difficulty === "intermediate"
                                      ? "bg-yellow-100 text-yellow-800"
                                      : "bg-red-100 text-red-800"
                                }`}
                              >
                                {generatedStudyGuide.difficulty.toUpperCase()}
                              </span>
                            </div>
                          </div>
                        </div>

                        {generatedStudyGuide.sections.map((section, index) => (
                          <div key={section.id} className="mb-10 last:mb-0">
                            <h3 className="mb-4 flex items-center gap-3 text-xl font-bold text-gray-900">
                              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-sm font-bold text-white">
                                {index + 1}
                              </span>
                              {section.title}
                            </h3>

                            <p className="mb-6 text-lg leading-relaxed text-gray-700">{section.content}</p>

                            <div className="grid gap-6 md:grid-cols-2">
                              <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                                <h4 className="mb-4 flex items-center gap-2 font-bold text-green-900">
                                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                                  Key Points
                                </h4>
                                <ul className="space-y-2">
                                  {section.keyPoints.map((point, idx) => (
                                    <li key={idx} className="flex items-start gap-2 text-green-800">
                                      <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-green-600" />
                                      {point}
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-6">
                                <h4 className="mb-4 flex items-center gap-2 font-bold text-yellow-900">
                                  <Lightbulb className="h-5 w-5 text-yellow-600" />
                                  Examples
                                </h4>
                                <ul className="space-y-2">
                                  {section.examples.map((example, idx) => (
                                    <li key={idx} className="flex items-start gap-2 text-yellow-800">
                                      <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-yellow-600" />
                                      {example}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            {/* Additional sections for definitions and formulas */}
                            {(section.definitions.length > 0 || section.formulas?.length > 0) && (
                              <div className="mt-6 grid gap-6 md:grid-cols-2">
                                {section.definitions.length > 0 && (
                                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-6">
                                    <h4 className="mb-4 flex items-center gap-2 font-bold text-blue-900">
                                      <BookOpen className="h-5 w-5 text-blue-600" />
                                      Definitions
                                    </h4>
                                    <ul className="space-y-3">
                                      {section.definitions.map((definition, idx) => (
                                        <li key={idx} className="text-blue-800">
                                          <div className="mb-1 font-medium text-blue-900">{definition.split(":")[0]}</div>
                                          <div className="text-sm">{definition.split(":").slice(1).join(":").trim()}</div>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}

                                {section.formulas && section.formulas.length > 0 && (
                                  <div className="rounded-xl border border-purple-200 bg-purple-50 p-6">
                                    <h4 className="mb-4 flex items-center gap-2 font-bold text-purple-900">
                                      <Calculator className="h-5 w-5 text-purple-600" />
                                      Formulas
                                    </h4>
                                    <ul className="space-y-2">
                                      {section.formulas.map((formula, idx) => (
                                        <li
                                          key={idx}
                                          className="rounded border border-purple-200 bg-white p-3 font-mono text-sm text-purple-800"
                                        >
                                          {formula}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="py-16 text-center">
                        <BookOpen className="mx-auto mb-6 h-20 w-20 text-gray-300" />
                        <h3 className="mb-2 text-xl font-semibold text-gray-900">No study guide generated yet</h3>
                        <p className="mb-6 text-gray-600">
                          Upload documents and click "Generate Study Guide" to create comprehensive study notes
                        </p>
                        {uploadedDocuments.length === 0 && (
                          <button
                            onClick={() => setActiveModal("sources")}
                            className="rounded-xl bg-blue-500 px-6 py-3 text-white transition-colors hover:bg-blue-600"
                          >
                            Upload Documents First
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {activeModal === "quiz-gen" && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">Quiz Generator</h3>
                        <p className="text-gray-600">Auto-generated practice questions from your documents</p>
                      </div>
                      <button
                        onClick={generateQuiz}
                        disabled={uploadedDocuments.length === 0 || isGenerating.quiz}
                        className="flex items-center gap-2 rounded-xl bg-red-500 px-6 py-3 text-white transition-colors hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isGenerating.quiz ? <Loader2 className="h-5 w-5 animate-spin" /> : <BrainIcon className="h-5 w-5" />}
                        Generate Quiz
                      </button>
                    </div>

                    {generatedQuiz.length > 0 ? (
                      <div className="space-y-6">
                        {generatedQuiz.map((question, index) => (
                          <div key={question.id} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <div className="mb-4 flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="mb-2 text-lg font-semibold text-gray-900">Question {index + 1}</h4>
                                <div className="flex flex-wrap items-center gap-2">
                                  <span
                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                      question.difficulty === "easy"
                                        ? "bg-green-100 text-green-800"
                                        : question.difficulty === "medium"
                                          ? "bg-yellow-100 text-yellow-800"
                                          : "bg-red-100 text-red-800"
                                    }`}
                                  >
                                    {question.difficulty.toUpperCase()}
                                  </span>
                                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                                    {question.type.toUpperCase()}
                                  </span>
                                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">
                                    {question.topic}
                                  </span>
                                  <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-800">
                                    {question.bloomsLevel.charAt(0).toUpperCase() + question.bloomsLevel.slice(1)}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <p className="mb-6 text-lg leading-relaxed text-gray-800">{question.question}</p>

                            {question.options && (
                              <div className="mb-6 space-y-3">
                                {question.options.map((option, idx) => (
                                  <div
                                    key={idx}
                                    className={`rounded-lg border-2 p-4 transition-colors ${
                                      option === question.correctAnswer
                                        ? "border-green-300 bg-green-50"
                                        : "border-gray-200 bg-gray-50 hover:bg-gray-100"
                                    }`}
                                  >
                                    <div className="flex items-center justify-between">
                                      <span className="text-gray-800">{option}</span>
                                      {option === question.correctAnswer && <CheckCircle2 className="h-5 w-5 text-green-600" />}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}

                            {question.explanation && (
                              <div className="mb-4 rounded-lg border border-blue-200 bg-blue-50 p-4">
                                <h5 className="mb-2 font-semibold text-blue-900">Explanation</h5>
                                <p className="leading-relaxed text-blue-800">{question.explanation}</p>
                              </div>
                            )}

                            <div className="flex items-center gap-2 text-sm text-gray-500">
                              <BookOpen className="h-4 w-4" />
                              <span>Source: {question.source}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="py-16 text-center">
                        <BrainIcon className="mx-auto mb-6 h-20 w-20 text-gray-300" />
                        <h3 className="mb-2 text-xl font-semibold text-gray-900">No quiz generated yet</h3>
                        <p className="mb-6 text-gray-600">Upload documents and click "Generate Quiz" to create practice questions</p>
                        {uploadedDocuments.length === 0 && (
                          <button
                            onClick={() => setActiveModal("sources")}
                            className="rounded-xl bg-blue-500 px-6 py-3 text-white transition-colors hover:bg-blue-600"
                          >
                            Upload Documents First
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Document Summary Modal */}
        {selectedDocumentForSummary && (
          <DocumentSummary document={selectedDocumentForSummary} onClose={() => setSelectedDocumentForSummary(null)} variant="modal" />
        )}
      </div>
    </DashboardLayout>
  );
}
