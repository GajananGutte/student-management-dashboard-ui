import { Users, UserCheck, UserX, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const stats = [
  {
    title: 'Total Students',
    value: '2,847',
    change: '+12.5%',
    trend: 'up',
    icon: Users,
    color: 'from-blue-500 to-blue-600',
  },
  {
    title: 'Active Students',
    value: '2,654',
    change: '+8.2%',
    trend: 'up',
    icon: UserCheck,
    color: 'from-green-500 to-green-600',
  },
  {
    title: 'Inactive Students',
    value: '193',
    change: '-4.3%',
    trend: 'down',
    icon: UserX,
    color: 'from-orange-500 to-orange-600',
  },
  {
    title: 'Enrollment Rate',
    value: '94.2%',
    change: '+2.1%',
    trend: 'up',
    icon: TrendingUp,
    color: 'from-purple-500 to-purple-600',
  },
];

const recentStudents = [
  {
    id: 1,
    name: 'Emma Johnson',
    email: 'emma.j@student.edu',
    course: 'Computer Science',
    status: 'Active',
    enrollDate: '2026-06-01',
  },
  {
    id: 2,
    name: 'Michael Chen',
    email: 'michael.c@student.edu',
    course: 'Business Administration',
    status: 'Active',
    enrollDate: '2026-06-02',
  },
  {
    id: 3,
    name: 'Sarah Williams',
    email: 'sarah.w@student.edu',
    course: 'Engineering',
    status: 'Active',
    enrollDate: '2026-06-03',
  },
  {
    id: 4,
    name: 'James Brown',
    email: 'james.b@student.edu',
    course: 'Medicine',
    status: 'Active',
    enrollDate: '2026-06-04',
  },
  {
    id: 5,
    name: 'Olivia Davis',
    email: 'olivia.d@student.edu',
    course: 'Law',
    status: 'Active',
    enrollDate: '2026-06-05',
  },
];

const courseDistribution = [
  { name: 'Computer Science', count: 842, percentage: 30 },
  { name: 'Business Admin', count: 654, percentage: 23 },
  { name: 'Engineering', count: 512, percentage: 18 },
  { name: 'Medicine', count: 425, percentage: 15 },
  { name: 'Law', count: 414, percentage: 14 },
];

export function DashboardHome() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard Overview</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your students today.</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div
                className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium ${
                  stat.trend === 'up'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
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
            <h3 className="text-sm text-gray-600 mb-1">{stat.title}</h3>
            <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Students */}
        <Card className="lg:col-span-2 bg-white/70 backdrop-blur-xl border-white/20 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Recent Enrollments</span>
              <a href="/students" className="text-sm text-blue-600 hover:text-blue-700 font-normal">
                View all
              </a>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentStudents.map((student) => (
                <div
                  key={student.id}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/50 hover:bg-white/70 transition-colors"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold shadow-md">
                    {student.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-800 truncate">{student.name}</p>
                    <p className="text-sm text-gray-500 truncate">{student.email}</p>
                  </div>
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-medium text-gray-800">{student.course}</p>
                    <p className="text-xs text-gray-500">{student.enrollDate}</p>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                    {student.status}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Course Distribution */}
        <Card className="bg-white/70 backdrop-blur-xl border-white/20 shadow-lg">
          <CardHeader>
            <CardTitle>Course Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {courseDistribution.map((course, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-gray-700">{course.name}</span>
                    <span className="text-gray-600">{course.count}</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500"
                      style={{ width: `${course.percentage}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500">{course.percentage}% of total</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <a
          href="/add-student"
          className="group p-6 bg-white/70 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg group-hover:shadow-blue-500/50 transition-shadow">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-1">Add New Student</h3>
              <p className="text-sm text-gray-600">Register a new student</p>
            </div>
          </div>
        </a>

        <a
          href="/students"
          className="group p-6 bg-white/70 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-green-500 to-green-600 shadow-lg group-hover:shadow-green-500/50 transition-shadow">
              <UserCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-1">View All Students</h3>
              <p className="text-sm text-gray-600">Browse student records</p>
            </div>
          </div>
        </a>

        <a
          href="#"
          className="group p-6 bg-white/70 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 shadow-lg group-hover:shadow-purple-500/50 transition-shadow">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-1">View Reports</h3>
              <p className="text-sm text-gray-600">Analytics & insights</p>
            </div>
          </div>
        </a>
      </div>
    </div>
  );
}
