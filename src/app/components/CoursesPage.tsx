import { BookOpen, Users, Clock, Award, TrendingUp, Calendar, GraduationCap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';

const courseStats = [
  { label: 'Total Courses', value: '48', icon: BookOpen, color: 'from-blue-500 to-cyan-500' },
  { label: 'Active Students', value: '2,847', icon: Users, color: 'from-purple-500 to-pink-500' },
  { label: 'Completion Rate', value: '87%', icon: Award, color: 'from-green-500 to-emerald-500' },
  { label: 'Avg. Duration', value: '4.2 mo', icon: Clock, color: 'from-orange-500 to-amber-500' },
];

const courses = [
  {
    id: 1,
    name: 'Computer Science',
    code: 'CS-101',
    students: 842,
    capacity: 900,
    instructor: 'Dr. Sarah Johnson',
    duration: '4 years',
    status: 'Active',
    completion: 93,
    avgScore: 87,
  },
  {
    id: 2,
    name: 'Business Administration',
    code: 'BA-201',
    students: 654,
    capacity: 700,
    instructor: 'Prof. Michael Chen',
    duration: '3 years',
    status: 'Active',
    completion: 88,
    avgScore: 85,
  },
  {
    id: 3,
    name: 'Engineering',
    code: 'ENG-301',
    students: 512,
    capacity: 600,
    instructor: 'Dr. James Williams',
    duration: '4 years',
    status: 'Active',
    completion: 91,
    avgScore: 89,
  },
  {
    id: 4,
    name: 'Medicine',
    code: 'MED-401',
    students: 425,
    capacity: 450,
    instructor: 'Dr. Emma Davis',
    duration: '6 years',
    status: 'Active',
    completion: 96,
    avgScore: 92,
  },
  {
    id: 5,
    name: 'Law',
    code: 'LAW-501',
    students: 414,
    capacity: 500,
    instructor: 'Prof. Robert Brown',
    duration: '3 years',
    status: 'Active',
    completion: 89,
    avgScore: 84,
  },
];

const upcomingCourses = [
  {
    id: 1,
    name: 'Data Science & AI',
    code: 'DS-101',
    startDate: 'July 15, 2026',
    capacity: 500,
    enrolled: 0,
    status: 'Enrollment Open',
  },
  {
    id: 2,
    name: 'Cybersecurity',
    code: 'CYB-201',
    startDate: 'August 1, 2026',
    capacity: 400,
    enrolled: 0,
    status: 'Coming Soon',
  },
  {
    id: 3,
    name: 'Digital Marketing',
    code: 'DM-301',
    startDate: 'September 1, 2026',
    capacity: 300,
    enrolled: 0,
    status: 'Coming Soon',
  },
];

export function CoursesPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 dark:from-blue-400 dark:via-purple-400 dark:to-cyan-400 bg-clip-text text-transparent mb-2">
          Course Management
        </h1>
        <p className="text-muted-foreground">
          Manage courses, enrollment, and academic programs
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {courseStats.map((stat, index) => (
          <Card
            key={index}
            className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-lg hover:shadow-xl transition-all"
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-foreground">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Active Courses */}
      <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-blue-600" />
                Active Courses
              </CardTitle>
              <CardDescription>
                Currently running academic programs
              </CardDescription>
            </div>
            <Button className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white">
              Add New Course
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {courses.map((course) => (
              <div
                key={course.id}
                className="p-5 rounded-xl bg-white/50 dark:bg-gray-800/50 hover:bg-white/70 dark:hover:bg-gray-800/70 transition-all border border-gray-200/50 dark:border-gray-700/50"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="md:col-span-2">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">
                        {course.code.split('-')[0]}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-1">{course.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {course.code} • {course.instructor}
                        </p>
                        <div className="flex items-center gap-3">
                          <Badge variant="outline" className="border-green-500 text-green-600 dark:text-green-400">
                            {course.status}
                          </Badge>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {course.duration}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground mb-2">Enrollment</p>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-xl font-bold text-foreground">{course.students}</span>
                      <span className="text-sm text-muted-foreground">/ {course.capacity}</span>
                    </div>
                    <Progress value={(course.students / course.capacity) * 100} className="h-2" />
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Completion</p>
                      <p className="text-lg font-semibold text-foreground">{course.completion}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Avg Score</p>
                      <p className="text-lg font-semibold text-foreground">{course.avgScore}%</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Courses */}
      <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-purple-600" />
            Upcoming Courses
          </CardTitle>
          <CardDescription>
            New programs starting soon
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {upcomingCourses.map((course) => (
              <div
                key={course.id}
                className="p-5 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border border-blue-200/50 dark:border-blue-800/50 hover:shadow-lg transition-all"
              >
                <div className="mb-4">
                  <Badge
                    className={
                      course.status === 'Enrollment Open'
                        ? 'bg-green-500 text-white mb-3'
                        : 'bg-blue-500 text-white mb-3'
                    }
                  >
                    {course.status}
                  </Badge>
                  <h4 className="font-semibold text-foreground mb-1">{course.name}</h4>
                  <p className="text-sm text-muted-foreground">{course.code}</p>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Start Date:</span>
                    <span className="font-medium text-foreground">{course.startDate}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Capacity:</span>
                    <span className="font-medium text-foreground">{course.capacity} seats</span>
                  </div>
                </div>
                <Button
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
                  disabled={course.status === 'Coming Soon'}
                >
                  {course.status === 'Enrollment Open' ? 'Enroll Now' : 'Coming Soon'}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
