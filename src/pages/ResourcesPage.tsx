import { useState } from 'react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { PDFViewer } from '../components/PDFViewer';
import { VideoPlayer } from '../components/VideoPlayer';
import {
  BookOpen,
  Headphones,
  Video,
  FileText,
  Download,
  Search,
  Filter,
  ShoppingCart,
  Star,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Lock,
  ChevronRight,
  Clock,
  BarChart2,
  ExternalLink
} from 'lucide-react';

interface Resource {
  id: string;
  title: string;
  type: 'document' | 'audio' | 'video' | 'notes';
  subject: string;
  description: string;
  author: string;
  duration?: string;
  size?: string;
  thumbnail?: string;
  price?: number;
  rating: number;
  reviews: number;
  isPremium: boolean;
  isOwned: boolean;
  image: string;
  pdfUrl?: string;
}

interface Category {
  id: string;
  name: string;
  icon: any;
  count: number;
}

export function ResourcesPage() {
  const [activeTab, setActiveTab] = useState<'my-library' | 'catalog'>('my-library');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [showResourceModal, setShowResourceModal] = useState(false);
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [showPDFViewer, setShowPDFViewer] = useState(false);
  const [showVideoPlayer, setShowVideoPlayer] = useState(false);

  const categories: Category[] = [
    { id: 'documents', name: 'Study Materials', icon: FileText, count: 125 },
    { id: 'audio', name: 'Audio Books & Lectures', icon: Headphones, count: 75 },
    { id: 'video', name: 'Video Lectures', icon: Video, count: 50 },
    { id: 'notes', name: 'Notes & Summaries', icon: BookOpen, count: 200 }
  ];

  const subjects = [
    'Indian Polity',
    'Economics',
    'Geography',
    'History',
    'Science',
    'Current Affairs'
  ];

  const resources: Resource[] = [
    {
      id: '1',
      title: 'Indian Constitution Complete Study Material',
      type: 'document',
      subject: 'Indian Polity',
      description: 'Comprehensive study material covering all aspects of Indian Constitution.',
      author: 'Dr. Rajesh Kumar',
      size: '25 MB',
      rating: 4.8,
      reviews: 245,
      isPremium: true,
      isOwned: true,
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
      pdfUrl: 'https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2023/05/2023050195.pdf'
    },
    {
      id: '2',
      title: 'Economic Reforms in India (Audio Series)',
      type: 'audio',
      subject: 'Economics',
      description: 'Detailed audio lectures on economic reforms and their impact.',
      author: 'Prof. Sarah Williams',
      duration: '8h 45m',
      rating: 4.6,
      reviews: 180,
      isPremium: true,
      isOwned: false,
      price: 499,
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: '3',
      title: 'Geography of India Video Series',
      type: 'video',
      subject: 'Geography',
      description: 'Visual learning series covering physical and political geography.',
      author: 'Dr. Priya Sharma',
      duration: '12h 30m',
      thumbnail: 'https://img.youtube.com/vi/dHDQ8ZOeP-Q/maxresdefault.jpg',
      rating: 4.9,
      reviews: 320,
      isPremium: true,
      isOwned: true,
      image: 'https://img.youtube.com/vi/dHDQ8ZOeP-Q/maxresdefault.jpg',
      videoUrl: 'https://www.youtube.com/watch?v=dHDQ8ZOeP-Q'
    },
    {
      id: '4',
      title: 'Modern Indian History Masterclass',
      type: 'video',
      subject: 'History',
      description: 'Comprehensive video series covering Indian history from 1857 to Independence.',
      author: 'Prof. Arun Joshi',
      duration: '15h 30m',
      thumbnail: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1920&q=80',
      rating: 4.7,
      reviews: 290,
      isPremium: true,
      isOwned: false,
      price: 699,
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: '5',
      title: 'Current Affairs Monthly Digest',
      type: 'document',
      subject: 'Current Affairs',
      description: 'Monthly compilation of important current events and their analysis.',
      author: 'EDGEUP Research Team',
      size: '18 MB',
      rating: 4.5,
      reviews: 156,
      isPremium: false,
      isOwned: true,
      image: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=800&q=80',
      pdfUrl: 'https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2023/05/2023050195.pdf'
    },
    {
      id: '6',
      title: 'Science & Technology Policy Notes',
      type: 'notes',
      subject: 'Science',
      description: 'Detailed notes on Indian science policy and technological developments.',
      author: 'Dr. Vikram Seth',
      size: '12 MB',
      rating: 4.4,
      reviews: 178,
      isPremium: false,
      isOwned: true,
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80',
      videoUrl: 'https://www.youtube.com/watch?v=okZ3h3jsTuE'
    },
    {
      id: '7',
      title: 'International Relations Audio Course',
      type: 'audio',
      subject: 'Indian Polity',
      description: 'Comprehensive audio lectures on India\'s foreign relations and policies.',
      author: 'Dr. Meera Singhania',
      duration: '10h 15m',
      rating: 4.7,
      reviews: 225,
      isPremium: true,
      isOwned: false,
      price: 599,
      image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: '8',
      title: 'Environmental Studies Complete Notes',
      type: 'notes',
      subject: 'Geography',
      description: 'Detailed study notes covering ecology, climate change, and conservation.',
      author: 'Prof. Rahul Verma',
      size: '15 MB',
      rating: 4.6,
      reviews: 198,
      isPremium: true,
      isOwned: true,
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: '9',
      title: 'Indian Economy Case Studies',
      type: 'document',
      subject: 'Economics',
      description: 'Collection of important economic case studies and their analysis.',
      author: 'Dr. Anjali Sharma',
      size: '22 MB',
      rating: 4.8,
      reviews: 267,
      isPremium: true,
      isOwned: false,
      price: 399,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: '10',
      title: 'Medieval India Video Lectures',
      type: 'video',
      subject: 'History',
      description: 'Comprehensive coverage of medieval Indian history and culture.',
      author: 'Prof. Rajendra Prasad',
      duration: '14h 20m',
      thumbnail: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1920&q=80',
      rating: 4.9,
      reviews: 312,
      isPremium: true,
      isOwned: true,
      image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80',
      videoUrl: 'https://www.youtube.com/watch?v=Ry9trAKckNY'
    },
    {
      id: '11',
      title: 'UPSC Interview Preparation Guide',
      type: 'document',
      subject: 'Current Affairs',
      description: 'Complete guide for civil services interview preparation with mock questions.',
      author: 'EDGEUP Expert Panel',
      size: '28 MB',
      rating: 4.9,
      reviews: 425,
      isPremium: true,
      isOwned: false,
      price: 799,
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: '12',
      title: 'Indian Art & Culture Audio Series',
      type: 'audio',
      subject: 'History',
      description: 'Comprehensive audio course on Indian art, architecture, and cultural heritage.',
      author: 'Dr. Smita Patel',
      duration: '9h 30m',
      rating: 4.7,
      reviews: 234,
      isPremium: true,
      isOwned: true,
      image: 'https://images.unsplash.com/photo-1593697821252-0c9137d9fc45?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: '13',
      title: 'Ethics Case Studies Collection',
      type: 'notes',
      subject: 'Indian Polity',
      description: 'Extensive collection of ethics case studies with detailed analysis.',
      author: 'Prof. Deepak Gupta',
      size: '20 MB',
      rating: 4.8,
      reviews: 289,
      isPremium: true,
      isOwned: false,
      price: 549,
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=800&q=80'
    }
  ];

  const handleResourceClick = (resource: Resource) => {
    if (resource.type === 'document' && resource.pdfUrl) {
      setSelectedResource(resource);
      setShowPDFViewer(true);
    } else if (resource.type === 'video') {
      setSelectedResource(resource);
      setShowVideoPlayer(true);
    } else {
      setSelectedResource(resource);
      setShowResourceModal(true);
    }
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Study Resources</h1>
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab('my-library')}
              className={`px-4 py-2 rounded-lg transition-colors border ${
                activeTab === 'my-library'
                  ? 'bg-[#094d88] text-white border-transparent'
                  : 'bg-white border-gray-200 hover:bg-gray-50'
              }`}
            >
              My Library
            </button>
            <button
              onClick={() => setActiveTab('catalog')}
              className={`px-4 py-2 rounded-lg transition-colors border ${
                activeTab === 'catalog'
                  ? 'bg-[#094d88] text-white border-transparent'
                  : 'bg-white border-gray-200 hover:bg-gray-50'
              }`}
            >
              Browse Catalog
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex gap-4 flex-wrap">
          <div className="flex-1 min-w-[300px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search resources..."
                className="w-full pl-10 pr-4 py-2 border-2 border-gray-200 rounded-lg focus:border-[#094d88] focus:ring focus:ring-[#094d88]/20 focus:ring-opacity-50"
              />
            </div>
          </div>
          <div className="flex gap-4">
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-[#094d88] focus:ring focus:ring-[#094d88]/20 focus:ring-opacity-50"
            >
              <option value="all">All Subjects</option>
              {subjects.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
            <button className="flex items-center gap-2 px-4 py-2 border-2 border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`p-6 rounded-xl border-2 transition-all ${
                selectedCategory === category.id
                  ? 'border-indigo-600 bg-indigo-50'
                  : 'border-gray-200 hover:border-indigo-200'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600">
                  <category.icon className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <h3 className="font-medium">{category.name}</h3>
                  <p className="text-sm text-gray-600">{category.count} items</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {resources.map(resource => (
            <div
              key={resource.id}
              className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="relative h-48">
                <img
                  src={resource.image}
                  alt={resource.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2 text-white mb-2">
                    {resource.type === 'document' && <FileText className="w-4 h-4" />}
                    {resource.type === 'audio' && <Headphones className="w-4 h-4" />}
                    {resource.type === 'video' && <Video className="w-4 h-4" />}
                    {resource.type === 'notes' && <BookOpen className="w-4 h-4" />}
                    <span className="text-sm font-medium">{resource.type.charAt(0).toUpperCase() + resource.type.slice(1)}</span>
                  </div>
                  <h3 className="text-white font-medium line-clamp-2">{resource.title}</h3>
                </div>
                {resource.type === 'video' && (
                  <button className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 hover:opacity-100 transition-opacity">
                    <Play className="w-12 h-12 text-[#10ac8b]" />
                  </button>
                )}
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-600">{resource.author}</p>
                  </div>
                  {resource.isPremium && !resource.isOwned && (
                    <div className="flex items-center gap-1 text-yellow-600">
                      <Lock className="w-4 h-4" />
                      <span className="text-sm font-medium">Premium</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                  {resource.duration && (
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {resource.duration}
                    </div>
                  )}
                  {resource.size && (
                    <div className="flex items-center gap-1">
                      <FileText className="w-4 h-4" />
                      {resource.size}
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400" />
                    {resource.rating} ({resource.reviews})
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  {resource.isOwned ? (
                    <button
                      onClick={() => handleResourceClick(resource)}
                      className="flex items-center gap-2 px-4 py-2 bg-[#094d88] text-white rounded-lg hover:bg-[#10ac8b] transition-colors"
                    >
                      {resource.type === 'document' && (
                        <>
                          <ExternalLink className="w-4 h-4" />
                          <span>Open PDF</span>
                        </>
                      )}
                      {resource.type === 'audio' && <Play className="w-4 h-4" />}
                      {resource.type === 'video' && <Play className="w-4 h-4" />}
                      {!['document', 'audio', 'video'].includes(resource.type) && <Play className="w-4 h-4" />}
                    </button>
                  ) : (
                    <button
                      onClick={() => handleResourceClick(resource)}
                      className="flex items-center gap-2 px-4 py-2 bg-[#094d88] text-white rounded-lg hover:bg-[#10ac8b] transition-colors"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>₹{resource.price}</span>
                    </button>
                  )}
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <BarChart2 className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Resource Modal */}
      {showResourceModal && selectedResource && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-xl p-6 w-full max-w-4xl">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-semibold">{selectedResource.title}</h3>
                <p className="text-gray-600">{selectedResource.author}</p>
              </div>
              <button
                onClick={() => setShowResourceModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {selectedResource.type === 'audio' && (
              <div className="bg-gray-50 p-6 rounded-xl mb-6">
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                    <Headphones className="w-8 h-8" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="h-2 bg-gray-200 rounded-full">
                    <div
                      className="h-full bg-[#094d88] rounded-full"
                      style={{ width: `${(currentTime / 100) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>{formatDuration(currentTime)}</span>
                    <span>{selectedResource.duration}</span>
                  </div>
                  <div className="flex items-center justify-center gap-4">
                    <button className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                      <SkipBack className="w-6 h-6" />
                    </button>
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-4 bg-[#094d88] text-white rounded-full hover:bg-[#10ac8b] transition-colors"
                    >
                      {isPlaying ? (
                        <Pause className="w-6 h-6" />
                      ) : (
                        <Play className="w-6 h-6" />
                      )}
                    </button>
                    <button className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                      <SkipForward className="w-6 h-6" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-gray-600" />
                    <input
                      type="range"
                      className="w-full h-2 bg-gray-200 rounded-full appearance-none"
                      min="0"
                      max="100"
                      value="100"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-4">
              <h4 className="font-medium">Description</h4>
              <p className="text-gray-600">{selectedResource.description}</p>
            </div>
          </div>
        </div>
      )}

      {/* PDF Viewer Modal */}
      {showPDFViewer && selectedResource?.pdfUrl && (
        <PDFViewer
          url={selectedResource.pdfUrl}
          onClose={() => setShowPDFViewer(false)}
        />
      )}

      {/* Video Player Modal */}
      {showVideoPlayer && selectedResource && (
        <VideoPlayer
          url={selectedResource.videoUrl || ''}
          title={selectedResource.title}
          onClose={() => setShowVideoPlayer(false)}
        />
      )}
    </DashboardLayout>
  );
}