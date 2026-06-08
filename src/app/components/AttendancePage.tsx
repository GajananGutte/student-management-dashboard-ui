import { Calendar, Users, TrendingUp, Clock, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const attendanceStats = [
  { label: 'Overall Attendance', value: '92.4%', change: '+2.3%', trend: 'up' },
  { label: 'Present Today', value: '2,654', change: '+45', trend: 'up' },
  { label: 'Absent Today', value: '124', change: '-12', trend: 'down' },
  { label: 'On Leave', value: '69', change: '+5', trend: 'up' },
];

const weeklyData = [
  { day: 'Mon', present: 2620, absent: 150, leave: 77 },
  { day: 'Tue', present: 2645, absent: 135, leave: 67 },
  { day: 'Wed', present: 2680, absent: 120, leave: 47 },
  { day: 'Thu', present: 2695, absent: 110, leave: 42 },
  { day: 'Fri', present: 2654, absent: 124, leave: 69 },
];

const courseAttendance = [
  { course: 'Computer Science', attendance: 94, students: 842 },
  { course: 'Business Admin', attendance: 91, students: 654 },
  { course: 'Engineering', attendance: 93, students: 512 },
  { course: 'Medicine', attendance: 96, students: 425 },
  { course: 'Law', attendance: 89, students: 414 },
];

const recentAbsences = [
  {
    id: 1,
    name: 'Sarah Williams',
    course: 'Engineering',
    days: 3,
    consecutive: true,
    lastSeen: '3 days ago',
  },
  {
    id: 2,
    name: 'Michael Chen',
    course: 'Business Admin',
    days: 2,
    consecutive: true,
    lastSeen: '2 days ago',
  },
  {
    id: 3,
    name: 'James Brown',
    course: 'Medicine',
    days: 1,
    consecutive: false,
    lastSeen: 'Yesterday',
  },
  {
    id: 4,
    name: 'Emma Johnson',
    course: 'Computer Science',
    days: 1,
    consecutive: false,
    lastSeen: 'Yesterday',
  },
];

export function AttendancePage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 dark:from-blue-400 dark:via-purple-400 dark:to-cyan-400 bg-clip-text text-transparent mb-2">
          Attendance Tracking
        </h1>
        <p className="text-muted-foreground">
          Real-time attendance monitoring and analytics
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {attendanceStats.map((stat, index) => (
          <Card
            key={index}
            className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-lg"
          >
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground">{stat.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between">
                <span className="text-3xl font-bold text-foreground">{stat.value}</span>
                <Badge
                  variant="outline"
                  className={
                    stat.trend === 'up'
                      ? 'border-green-500 text-green-600 dark:text-green-400'
                      : 'border-red-500 text-red-600 dark:text-red-400'
                  }
                >
                  {stat.change}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Attendance */}
        <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              Weekly Attendance Overview
            </CardTitle>
            <CardDescription>
              Daily breakdown for the current week
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: 'none',
                    borderRadius: '0.75rem',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  }}
                />
                <Legend />
                <Bar dataKey="present" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
                <Bar dataKey="absent" stackId="a" fill="#ef4444" radius={[0, 0, 0, 0]} />
                <Bar dataKey="leave" stackId="a" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Course-wise Attendance */}
        <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-600" />
              Course-wise Attendance
            </CardTitle>
            <CardDescription>
              Attendance rates by department
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              {courseAttendance.map((course, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">{course.course}</p>
                      <p className="text-xs text-muted-foreground">{course.students} students</p>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        course.attendance >= 95
                          ? 'border-green-500 text-green-600 dark:text-green-400'
                          : course.attendance >= 90
                          ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                          : 'border-amber-500 text-amber-600 dark:text-amber-400'
                      }
                    >
                      {course.attendance}%
                    </Badge>
                  </div>
                  <Progress value={course.attendance} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Absences */}
      <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-600" />
            Recent Absences Requiring Attention
          </CardTitle>
          <CardDescription>
            Students with consecutive absences or concerning patterns
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentAbsences.map((student) => (
              <div
                key={student.id}
                className="flex items-center justify-between p-4 rounded-xl bg-white/50 dark:bg-gray-800/50 hover:bg-white/70 dark:hover:bg-gray-800/70 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-red-400 to-red-500 rounded-full flex items-center justify-center text-white font-semibold shadow-md">
                    {student.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{student.name}</p>
                    <p className="text-sm text-muted-foreground">{student.course}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">
                      {student.days} {student.days === 1 ? 'day' : 'days'} absent
                    </p>
                    <p className="text-xs text-muted-foreground">{student.lastSeen}</p>
                  </div>
                  {student.consecutive && (
                    <Badge variant="destructive" className="bg-red-500 text-white">
                      Consecutive
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
