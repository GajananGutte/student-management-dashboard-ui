import { Users, UserCheck, UserX, TrendingUp, ArrowUpRight, ArrowDownRight, Brain, Sparkles, Target, Award, BookOpen, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const stats = [
  {
    title: 'Total Students',
    value: '2,847',
    change: '+12.5%',
    trend: 'up',
    icon: Users,
    color: 'from-blue-500 via-blue-600 to-cyan-500',
    aiInsight: '8% above target',
  },
  {
    title: 'Active Students',
    value: '2,654',
    change: '+8.2%',
    trend: 'up',
    icon: UserCheck,
    color: 'from-green-500 via-emerald-500 to-teal-500',
    aiInsight: 'Strong retention',
  },
  {
    title: 'Avg Performance',
    value: '87.3%',
    change: '+5.4%',
    trend: 'up',
    icon: Award,
    color: 'from-purple-500 via-violet-500 to-indigo-500',
    aiInsight: 'Trending up',
  },
  {
    title: 'AI Predictions',
    value: '94.2%',
    change: '+2.1%',
    trend: 'up',
    icon: Brain,
    color: 'from-cyan-500 via-blue-500 to-purple-500',
    aiInsight: 'High accuracy',
  },
];

const enrollmentData = [
  { month: 'Jan', students: 2200, predicted: 2150 },
  { month: 'Feb', students: 2400, predicted: 2380 },
  { month: 'Mar', students: 2500, predicted: 2520 },
  { month: 'Apr', students: 2650, predicted: 2640 },
  { month: 'May', students: 2750, predicted: 2760 },
  { month: 'Jun', students: 2847, predicted: 2850 },
];

const performanceData = [
  { subject: 'Math', current: 85, previous: 82 },
  { subject: 'Science', current: 88, previous: 85 },
  { subject: 'English', current: 90, previous: 88 },
  { subject: 'History', current: 84, previous: 86 },
  { subject: 'Arts', current: 92, previous: 90 },
];

const courseDistribution = [
  { name: 'Computer Science', value: 842, color: '#3b82f6' },
  { name: 'Business Admin', value: 654, color: '#8b5cf6' },
  { name: 'Engineering', value: 512, color: '#06b6d4' },
  { name: 'Medicine', value: 425, color: '#10b981' },
  { name: 'Law', value: 414, color: '#f59e0b' },
];

const aiInsights = [
  {
    id: 1,
    type: 'success',
    title: 'Excellent Retention Rate',
    description: 'Student retention improved by 12% compared to last quarter',
    confidence: 94,
  },
  {
    id: 2,
    type: 'warning',
    title: 'Attendance Alert',
    description: '23 students showing declining attendance patterns',
    confidence: 87,
  },
  {
    id: 3,
    type: 'info',
    title: 'Performance Prediction',
    description: 'Math scores projected to increase by 8% next month',
    confidence: 91,
  },
];

const recentActivities = [
  {
    id: 1,
    type: 'enrollment',
    student: 'Emma Johnson',
    action: 'enrolled in Computer Science',
    time: '2 hours ago',
    avatar: 'EJ',
  },
  {
    id: 2,
    type: 'achievement',
    student: 'Michael Chen',
    action: 'achieved 95% in Mathematics',
    time: '4 hours ago',
    avatar: 'MC',
  },
  {
    id: 3,
    type: 'alert',
    student: 'Sarah Williams',
    action: 'missed 3 consecutive classes',
    time: '6 hours ago',
    avatar: 'SW',
  },
  {
    id: 4,
    type: 'enrollment',
    student: 'James Brown',
    action: 'completed Engineering course',
    time: '8 hours ago',
    avatar: 'JB',
  },
];

export function EnhancedDashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 dark:from-blue-400 dark:via-purple-400 dark:to-cyan-400 bg-clip-text text-transparent mb-2">
            AI-Powered Dashboard
          </h1>
          <p className="text-muted-foreground flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-500" />
            Real-time insights and predictions powered by AI
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="border-purple-500 text-purple-600 dark:text-purple-400">
            <Brain className="w-3 h-3 mr-1" />
            AI Active
          </Badge>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="group bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 dark:border-white/10 p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div
                className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium ${
                  stat.trend === 'up'
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                    : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                }`}
              >
                {stat.trend === 'up' ? (
                  <ArrowUpRight className="w-3 h-3" />
                ) : (
                  <ArrowDownRight className="w-3 h-3" />
                )}
                {stat.change}
              </div>
            </div>
            <h3 className="text-sm text-muted-foreground mb-1">{stat.title}</h3>
            <p className="text-3xl font-bold text-foreground mb-2">{stat.value}</p>
            <p className="text-xs text-purple-600 dark:text-purple-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              {stat.aiInsight}
            </p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Enrollment Trends */}
        <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              Enrollment Trends
            </CardTitle>
            <CardDescription>
              Student enrollment with AI predictions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={enrollmentData}>
                <defs>
                  <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    border: 'none',
                    borderRadius: '0.5rem',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="students"
                  stroke="#3b82f6"
                  fillOpacity={1}
                  fill="url(#colorStudents)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="predicted"
                  stroke="#8b5cf6"
                  strokeDasharray="5 5"
                  fillOpacity={1}
                  fill="url(#colorPredicted)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Performance Comparison */}
        <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-purple-600" />
              Performance by Subject
            </CardTitle>
            <CardDescription>
              Current vs previous quarter comparison
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="subject" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    border: 'none',
                    borderRadius: '0.5rem',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  }}
                />
                <Legend />
                <Bar dataKey="previous" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="current" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* AI Insights */}
        <Card className="lg:col-span-2 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-600" />
              AI Insights & Predictions
            </CardTitle>
            <CardDescription>
              Intelligent analysis of student data
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {aiInsights.map((insight) => (
                <div
                  key={insight.id}
                  className={`p-4 rounded-xl border ${
                    insight.type === 'success'
                      ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                      : insight.type === 'warning'
                      ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800'
                      : 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-foreground">{insight.title}</h4>
                    <Badge
                      variant="outline"
                      className={
                        insight.type === 'success'
                          ? 'border-green-500 text-green-600 dark:text-green-400'
                          : insight.type === 'warning'
                          ? 'border-amber-500 text-amber-600 dark:text-amber-400'
                          : 'border-blue-500 text-blue-600 dark:text-blue-400'
                      }
                    >
                      {insight.confidence}% confidence
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{insight.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Course Distribution */}
        <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-cyan-600" />
              Distribution
            </CardTitle>
            <CardDescription>
              Students by course
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={courseDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {courseDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    border: 'none',
                    borderRadius: '0.5rem',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {courseDistribution.map((course, index) => (
                <div key={index} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: course.color }}
                    />
                    <span className="text-muted-foreground">{course.name}</span>
                  </div>
                  <span className="font-medium text-foreground">{course.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            Recent Activities
          </CardTitle>
          <CardDescription>
            Latest student updates and events
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/50 dark:bg-gray-800/50 hover:bg-white/70 dark:hover:bg-gray-800/70 transition-colors"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-blue-400 via-purple-400 to-cyan-400 rounded-full flex items-center justify-center text-white text-sm font-semibold shadow-md">
                  {activity.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground">
                    {activity.student}
                    <span className="font-normal text-muted-foreground ml-1">
                      {activity.action}
                    </span>
                  </p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
                <Badge
                  variant="outline"
                  className={
                    activity.type === 'enrollment'
                      ? 'border-green-500 text-green-600 dark:text-green-400'
                      : activity.type === 'achievement'
                      ? 'border-purple-500 text-purple-600 dark:text-purple-400'
                      : 'border-amber-500 text-amber-600 dark:text-amber-400'
                  }
                >
                  {activity.type}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
