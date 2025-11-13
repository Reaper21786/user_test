import { useState } from 'react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { useGetStudentAnalyticsQuery, useGetStudentPerformanceLineChartQuery } from '../redux/apiService/analyticsApisService';
import {
  TrendingUp,
  Clock,
  Target,
  Award,
  Brain,
  BookOpen,
  Calendar,
  ChevronUp,
  Users,
  BarChart2,
  PieChart,
  LineChart,
  CheckCircle,
  XCircle,
  Medal,
  Star,
  Trophy,
  Filter
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar, Pie } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export function PerformancePage() {
  const [activeTimeframe, setActiveTimeframe] = useState<'all' | 'month' | 'week'>('month');
  const [showSubjectModal, setShowSubjectModal] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState<'daily' | 'weekly' | 'monthly'>('monthly');

  // Period configuration
  const periodConfig = {
    daily: { days_back: 30, label: 'Daily' },
    weekly: { days_back: 70, label: 'Weekly' },
    monthly: { days_back: 300, label: 'Monthly' }
  };

  // Fetch analytics data
  const { data: analyticsData, isLoading: isAnalyticsLoading, error: analyticsError } = useGetStudentAnalyticsQuery({});

  // Fetch performance line chart data with period parameters
  const { data: performanceLineChartData, isLoading: isLineChartLoading, error: lineChartError } = useGetStudentPerformanceLineChartQuery({
    p_period_type: selectedPeriod,
    p_days_back: periodConfig[selectedPeriod].days_back
  });

  // Performance Metrics based on analytics data
  const metrics = [
    {
      title: 'Overall Score',
      value: analyticsData ? `${analyticsData.avg_percentage}%` : '0%',
      trend: analyticsData ? `${analyticsData.improvement_trend}%` : '0%',
      icon: TrendingUp,
      color: 'indigo'
    },
    {
      title: 'Accuracy Rate',
      value: analyticsData ? `${analyticsData.accuracy_percentage}%` : '0%',
      trend: analyticsData ? `${analyticsData.total_correct_answers}/${analyticsData.total_attempted_questions}` : '0/0',
      icon: Target,
      color: 'green'
    },
    {
      title: 'Tests Taken',
      value: analyticsData ? `${analyticsData.total_exams}` : '0',
      trend: analyticsData ? `${analyticsData.performance_category}` : 'No data',
      icon: BookOpen,
      color: 'blue'
    },
    {
      title: 'Batch Rank',
      value: analyticsData ? `#${analyticsData.batch_rank}` : '#0',
      trend: analyticsData ? `${analyticsData.batch_percentile}% percentile` : '0%',
      icon: Medal,
      color: 'purple'
    }
  ];

  // Subject Performance Data based on analytics
  const subjectPerformance = [
    {
      subject: analyticsData?.strongest_subject || 'Top Subject',
      score: parseFloat(analyticsData?.best_percentage || '0'),
      hours: Math.floor(parseFloat(analyticsData?.avg_percentage || '0') / 2),
      trend: '+Strong'
    },
    {
      subject: analyticsData?.weakest_subject || 'Weak Subject',
      score: parseFloat(analyticsData?.worst_percentage || '0'),
      hours: Math.floor(parseFloat(analyticsData?.worst_percentage || '0') / 3),
      trend: 'Needs Focus'
    }
  ];

  // Chart Data based on performance line chart API
  // Handle multiple response formats: array, single object, or object with numbered keys
  const chartData = performanceLineChartData?.data || performanceLineChartData;
  let dataArray = [];

  if (Array.isArray(chartData)) {
    dataArray = chartData;
  } else if (chartData && typeof chartData === 'object') {
    // Check if it's an object with numbered keys (like "0", "1", etc.)
    const keys = Object.keys(chartData);
    if (keys.length > 0 && keys.every(key => /^\d+$/.test(key))) {
      // Convert numbered object to array
      dataArray = keys.map(key => chartData[key]).filter(item => item !== null && item !== undefined);
    } else {
      // Single object response
      dataArray = [chartData];
    }
  }

  // Generate date range based on selected period
  const generateDateRange = () => {
    const dates = [];
    const today = new Date();
    let daysBack;

    switch (selectedPeriod) {
      case 'daily':
        daysBack = 30;
        break;
      case 'weekly':
        daysBack = 7; // Show last 7 days for weekly
        break;
      case 'monthly':
        daysBack = 30; // Show last 30 days for monthly
        break;
      default:
        daysBack = 7;
    }

    for (let i = daysBack - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      dates.push(date.toISOString().split('T')[0]); // YYYY-MM-DD format
    }

    return dates;
  };

  const dateRange = generateDateRange();

  // Create a map of existing data by date
  const dataMap = new Map();
  dataArray.forEach((item: any) => {
    dataMap.set(item.test_date, item);
  });

  // Map data to full date range
  const mappedAccuracy = dateRange.map(date => {
    const item = dataMap.get(date);
    return item ? parseFloat(item.avg_accuracy || '0') : null;
  });

  const mappedTestCount = dateRange.map(date => {
    const item = dataMap.get(date);
    return item ? parseInt(item.test_count) || 0 : null;
  });

  const performanceData = {
    labels: dateRange.map(date => {
      const dateObj = new Date(date);
      return dateObj.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        ...(selectedPeriod === 'monthly' && { year: 'numeric' })
      });
    }),
    datasets: [
      {
        label: 'Test Count',
        data: mappedTestCount,
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#10b981',
        pointBorderColor: '#fff',
        pointBorderWidth: 3,
        pointRadius: 8,
        pointHoverRadius: 10,
        yAxisID: 'y',
        spanGaps: false, // Don't connect lines across null values
        borderWidth: 3
      }
    ]
  };

  const studyHoursData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Study Hours',
        data: [4, 6, 5, 8, 7, 3, 2],
        backgroundColor: 'rgb(9, 77, 136)',
        borderRadius: 8
      }
    ]
  };

  const subjectDistributionData = {
    labels: subjectPerformance.map(s => s.subject),
    datasets: [
      {
        data: subjectPerformance.map(s => s.hours),
        backgroundColor: [
          'rgb(9, 77, 136)',
          'rgb(16, 172, 139)',
          'rgb(10, 125, 100)',
          'rgb(6, 52, 86)'
        ]
      }
    ]
  };

  // Achievements Data
  const achievements = [
    {
      title: 'Perfect Attendance',
      description: 'Attended all classes this month',
      icon: Medal,
      date: 'Jan 2025'
    },
    {
      title: 'Top Performer',
      description: 'Ranked #1 in Economics',
      icon: Trophy,
      date: 'Jan 2025'
    },
    {
      title: 'Study Streak',
      description: '15 days consecutive study',
      icon: Star,
      date: 'Feb 2025'
    }
  ];

  // Recent Activities
  const recentActivities = [
    {
      type: 'test',
      title: 'Economics Mock Test',
      score: '85/100',
      date: '2 days ago'
    },
    {
      type: 'class',
      title: 'Indian Polity Lecture',
      score: 'Present',
      date: '3 days ago'
    },
    {
      type: 'assignment',
      title: 'Geography Project',
      score: '92/100',
      date: '5 days ago'
    }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Performance Tracking</h1>
          <div className="flex gap-4">
            <select
              className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-[#094d88] focus:ring focus:ring-[#094d88]/20 focus:ring-opacity-50"
              value={activeTimeframe}
              onChange={(e) => setActiveTimeframe(e.target.value as 'all' | 'month' | 'week')}
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="all">All Time</option>
            </select>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#094d88] text-white rounded-lg hover:bg-[#10ac8b] transition-colors">
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>
        </div>

        {/* Loading State */}
        {isAnalyticsLoading && (
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#094d88]"></div>
              <span className="ml-2 text-gray-600">Loading analytics data...</span>
            </div>
          </div>
        )}

        {/* Error State */}
        {analyticsError && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 text-red-600 rounded-lg flex items-center justify-center">
                <XCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-medium text-red-900">Error Loading Analytics</h3>
                <p className="text-sm text-red-700">Failed to load performance data. Please try again later.</p>
              </div>
            </div>
          </div>
        )}

        {/* Student Info Overview */}
        {analyticsData && (
          <div className="bg-gradient-to-r from-[#094d88] to-[#10ac8b] rounded-xl p-6 text-white">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h3 className="text-xl font-bold mb-2">{analyticsData.student_name}</h3>
                <p className="opacity-90">{analyticsData.email}</p>
                <p className="opacity-90">{analyticsData.target_exam_name} • {analyticsData.exam_year}</p>
              </div>
              <div>
                <p className="text-sm opacity-80">Institution</p>
                <p className="font-semibold">{analyticsData.institute_name}</p>
                <p className="text-sm opacity-90">{analyticsData.branch_name}</p>
              </div>
              <div>
                <p className="text-sm opacity-80">Batch Information</p>
                <p className="font-semibold">{analyticsData.batch_name}</p>
                <p className="text-sm opacity-90">{analyticsData.batch_timing} • {analyticsData.batch_capacity} students</p>
              </div>
            </div>
          </div>
        )}

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#094d88]/10 text-[#094d88] rounded-lg flex items-center justify-center">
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

        {/* Charts Grid - Full Width Performance Trends */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Performance Trends</h3>
              <div className="flex items-center gap-4">
                {/* Period Type Dropdown */}
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-gray-500" />
                  <select
                    value={selectedPeriod}
                    onChange={(e) => setSelectedPeriod(e.target.value as 'daily' | 'weekly' | 'monthly')}
                    className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-transparent bg-white"
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>
                {isLineChartLoading && (
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-brand-primary border-t-transparent"></div>
                )}
              </div>
            </div>
            <div className="h-80">
              {isLineChartLoading ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-primary border-t-transparent mx-auto mb-2"></div>
                    <p className="text-gray-600">Loading performance trends...</p>
                  </div>
                </div>
              ) : lineChartError ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center text-red-600">
                    <XCircle className="h-12 w-12 mx-auto mb-2" />
                    <p>Failed to load performance trends</p>
                    <p className="text-sm text-gray-500">Please try again later</p>
                  </div>
                </div>
              ) : !performanceLineChartData || dataArray.length === 0 ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center text-gray-500">
                    <LineChart className="h-12 w-12 mx-auto mb-2" />
                    <p>No performance data available</p>
                    <p className="text-sm">Complete more tests to see trends</p>
                  </div>
                </div>
              ) : (
                <Line
                  data={performanceData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        display: true,
                        position: 'top' as const,
                        labels: {
                          boxWidth: 12,
                          padding: 20
                        }
                      },
                      tooltip: {
                        mode: 'index' as const,
                        intersect: false,
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        borderColor: 'rgb(9, 77, 136)',
                        borderWidth: 1,
                        callbacks: {
                          title: function (context) {
                            const dataIndex = context[0].dataIndex;
                            const date = dateRange[dataIndex];
                            if (date) {
                              const dateObj = new Date(date);
                              return dateObj.toLocaleDateString('en-US', {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              });
                            }
                            return context[0].label;
                          },
                          afterBody: function (context) {
                            const dataIndex = context[0].dataIndex;
                            const date = dateRange[dataIndex];
                            const item = dataMap.get(date);

                            if (item) {
                              return [
                                `Test Date: ${item.test_date}`,
                                `Period Group: ${item.period_group}`,
                                `Test Count: ${item.test_count}`
                              ];
                            } else {
                              return [
                                `Test Date: ${date}`,
                                `No tests taken on this date`
                              ];
                            }
                          }
                        }
                      }
                    },
                    scales: {
                      y: {
                        type: 'linear' as const,
                        position: 'left' as const,
                        beginAtZero: true,
                        grid: {
                          color: '#f3f4f6'
                        },
                        ticks: {
                          stepSize: 1,
                          precision: 0,
                          callback: function (value) {
                            // Only show integer values
                            if (Number.isInteger(value)) {
                              return value + ' tests';
                            }
                            return '';
                          }
                        },
                        title: {
                          display: true,
                          text: 'Test Count',
                          color: '#10b981',
                          font: {
                            size: 14,
                            weight: 'bold'
                          }
                        }
                      },
                      x: {
                        grid: {
                          color: '#f3f4f6'
                        },
                        title: {
                          display: true,
                          text: 'Test Date',
                          color: '#374151',
                          font: {
                            size: 14,
                            weight: 'bold'
                          }
                        }
                      }
                    },
                    interaction: {
                      mode: 'nearest' as const,
                      axis: 'x' as const,
                      intersect: false
                    }
                  }}
                />
              )}
            </div>
            {performanceLineChartData && (
              <div className="mt-4 space-y-3">
                {/* Period Info */}
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span><strong>Period:</strong> {periodConfig[selectedPeriod].label}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span><strong>Data Points:</strong> {dataArray.length} of {dateRange.length} days</span>
                    </div>
                  </div>
                </div>



                {/* Performance Summary */}
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 text-sm text-blue-800">
                    <TrendingUp className="w-4 h-4" />
                    <span>
                      <strong>Latest Score:</strong> {dataArray.length > 0
                        ? `${parseFloat(dataArray[dataArray.length - 1]?.avg_accuracy || 0).toFixed(3)}%`
                        : '0%'}
                      {dataArray.length > 1 && (
                        (() => {
                          const latest = parseFloat(dataArray[dataArray.length - 1]?.avg_accuracy || 0);
                          const previous = parseFloat(dataArray[dataArray.length - 2]?.avg_accuracy || 0);
                          const diff = latest - previous;
                          return (
                            <span className={`ml-2 ${diff >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {diff >= 0 ? '↗' : '↘'}
                              {' '}
                              {Math.abs(diff).toFixed(3)}%
                            </span>
                          );
                        })()
                      )}
                    </span>
                  </div>
                </div>

                {/* Test Count by Date - Only show dates with data */}
                <div className="p-4 bg-white border border-gray-200 rounded-lg">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <BarChart2 className="w-4 h-4" />
                    Test Count by Date ({dataArray.length} {dataArray.length === 1 ? 'day' : 'days'} with data)
                  </h4>
                  {dataArray.length > 0 ? (
                    <div className="space-y-2">
                      {dataArray.map((item: any, index: number) => {
                        const date = new Date(item.test_date);
                        const formattedDate = date.toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          ...(selectedPeriod === 'monthly' && { year: 'numeric' })
                        });
                        const testCount = item.test_count;

                        return (
                          <div key={index} className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-green-100 text-green-700 rounded-lg flex items-center justify-center font-bold text-sm">
                                {testCount}
                              </div>
                              <span className="text-sm font-medium text-gray-700">{formattedDate}</span>
                              <span className="text-xs text-gray-500">({item.test_date})</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm">
                              <span className="text-gray-600">
                                <strong>Tests:</strong> {testCount}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <Calendar className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p>No test data available for this period</p>
                      <p className="text-sm">Complete some tests to see data here</p>
                    </div>
                  )}

                  {/* Summary Stats */}
                  {dataArray.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-gray-200">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Total Tests:</span>
                          <span className="font-semibold text-gray-900">
                            {dataArray.reduce((sum: number, item: any) => sum + parseInt(item.test_count), 0)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Avg Tests/Day:</span>
                          <span className="font-semibold text-gray-900">
                            {(dataArray.reduce((sum: number, item: any) => sum + parseInt(item.test_count), 0) / dataArray.length).toFixed(1)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold mb-6">Weekly Study Hours</h3>
            <div className="h-80">
              <Bar
                data={studyHoursData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    y: {
                      beginAtZero: true
                    }
                  }
                }}
              />
            </div>
          </div> */}
        </div>

        {/* Subject Performance */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-semibold mb-6">Subject Performance</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              {subjectPerformance.map((subject, index) => (
                <div
                  key={index}
                  className="p-4 bg-gray-50 rounded-lg hover:bg-indigo-50 transition-colors cursor-pointer"
                // onClick={() => {
                //   setSelectedSubject(subject.subject);
                //   setShowSubjectModal(true);
                // }}
                >
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-medium">{subject.subject}</h4>
                    <span className="text-sm text-green-600">{subject.trend}</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full">
                    <div
                      className="h-full bg-[#094d88] rounded-full"
                      style={{ width: `${subject.score}%` }}
                    />
                  </div>
                  <div className="flex justify-between items-center mt-2 text-sm text-gray-600">
                    <span>{subject.score}% Score</span>
                    <span>{subject.hours} hours</span>
                  </div>
                </div>
              ))}
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-4">Study Time Distribution</h4>
              <div className="h-80">
                <Pie
                  data={subjectDistributionData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false
                  }}
                />
              </div>
            </div>
          </div>
        </div>



        {/* Performance Insights */}
        {analyticsData && (
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold mb-6">Performance Insights</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                    <BarChart2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-blue-600 font-medium">Performance Category</p>
                    <p className="text-xl font-bold text-blue-900">{analyticsData.performance_category}</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-green-600 font-medium">Strongest Subject</p>
                    <p className="text-xl font-bold text-green-900">{analyticsData.strongest_subject}</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-lg border border-orange-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-orange-600 font-medium">Focus Area</p>
                    <p className="text-xl font-bold text-orange-900">{analyticsData.weakest_subject}</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center">
                    <Medal className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-purple-600 font-medium">Top 10% Status</p>
                    <p className="text-xl font-bold text-purple-900">{analyticsData.in_top_10_percent}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3">Academic Performance</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Best Performance:</span>
                    <span className="font-medium">{analyticsData.best_percentage}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Worst Performance:</span>
                    <span className="font-medium">{analyticsData.worst_percentage}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Improvement Trend:</span>
                    <span className={`font-medium ${parseFloat(analyticsData.improvement_trend) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {analyticsData.improvement_trend}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3">Batch Standing</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Batch Rank:</span>
                    <span className="font-medium">#{analyticsData.batch_rank}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Percentile:</span>
                    <span className="font-medium">{analyticsData.batch_percentile}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Top 10% Cutoff:</span>
                    <span className="font-medium">{parseFloat(analyticsData.top_10_cutoff).toFixed(1)}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Achievements */}
        {/* <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-semibold mb-6">Recent Achievements</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg text-center">
                <div className="w-12 h-12 bg-[#094d88]/10 text-[#094d88] rounded-full flex items-center justify-center mx-auto mb-4">
                  <achievement.icon className="w-6 h-6" />
                </div>
                <h4 className="font-medium mb-1">{achievement.title}</h4>
                <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
                <p className="text-xs text-gray-500">{achievement.date}</p>
              </div>
            ))}
          </div>
        </div> */}

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-semibold mb-6">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${activity.type === 'test' ? 'bg-[#094d88]/10 text-[#094d88]' :
                  activity.type === 'class' ? 'bg-[#10ac8b]/10 text-[#10ac8b]' :
                    'bg-[#094d88]/10 text-[#094d88]'
                  }`}>
                  {activity.type === 'test' ? <Target className="w-5 h-5" /> :
                    activity.type === 'class' ? <Users className="w-5 h-5" /> :
                      <BookOpen className="w-5 h-5" />}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium">{activity.title}</h4>
                  <p className="text-sm text-gray-600">{activity.date}</p>
                </div>
                <div className="flex items-center gap-2">
                  {typeof activity.score === 'string' && activity.score.includes('/') ? (
                    <span className="text-[#094d88] font-medium">{activity.score}</span>
                  ) : activity.score === 'Present' ? (
                    <span className="flex items-center gap-1 text-[#10ac8b]">
                      <CheckCircle className="w-4 h-4" />
                      Present
                    </span>
                  ) : activity.score === 'Absent' ? (
                    <span className="flex items-center gap-1 text-[#094d88]">
                      <XCircle className="w-4 h-4" />
                      Absent
                    </span>
                  ) : (
                    <span className="text-[#094d88] font-medium">{activity.score}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subject Detail Modal */}
      {showSubjectModal && selectedSubject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl">
            <h3 className="text-xl font-semibold mb-6">{selectedSubject} Performance</h3>
            {/* Add detailed subject performance content here */}
            <button
              onClick={() => setShowSubjectModal(false)}
              className="mt-6 w-full px-4 py-2 bg-[#094d88] text-white rounded-lg hover:bg-[#10ac8b] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}