import { useState } from 'react';
import {
  Search,
  Filter,
  Download,
  MoreVertical,
  Mail,
  Phone,
  Edit,
  Trash2,
  Eye,
  Brain,
  TrendingUp,
  AlertTriangle,
  Sparkles,
  SlidersHorizontal,
  BookOpen,
} from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from './ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

const students = [
  {
    id: 'STU001',
    name: 'Emma Johnson',
    email: 'emma.j@student.edu',
    phone: '+1 (555) 123-4567',
    course: 'Computer Science',
    year: '3rd Year',
    gpa: '3.8',
    status: 'Active',
    enrollDate: '2024-09-01',
    aiRisk: 'low',
    aiPrediction: '+5%',
    attendance: 94,
  },
  {
    id: 'STU002',
    name: 'Michael Chen',
    email: 'michael.c@student.edu',
    phone: '+1 (555) 234-5678',
    course: 'Business Administration',
    year: '2nd Year',
    gpa: '3.6',
    status: 'Active',
    enrollDate: '2025-09-01',
    aiRisk: 'medium',
    aiPrediction: '+2%',
    attendance: 88,
  },
  {
    id: 'STU003',
    name: 'Sarah Williams',
    email: 'sarah.w@student.edu',
    phone: '+1 (555) 345-6789',
    course: 'Engineering',
    year: '4th Year',
    gpa: '3.9',
    status: 'Active',
    enrollDate: '2023-09-01',
    aiRisk: 'high',
    aiPrediction: '-8%',
    attendance: 75,
  },
  {
    id: 'STU004',
    name: 'James Brown',
    email: 'james.b@student.edu',
    phone: '+1 (555) 456-7890',
    course: 'Medicine',
    year: '1st Year',
    gpa: '3.7',
    status: 'Active',
    enrollDate: '2026-09-01',
    aiRisk: 'low',
    aiPrediction: '+7%',
    attendance: 96,
  },
  {
    id: 'STU005',
    name: 'Olivia Davis',
    email: 'olivia.d@student.edu',
    phone: '+1 (555) 567-8901',
    course: 'Law',
    year: '2nd Year',
    gpa: '3.5',
    status: 'Active',
    enrollDate: '2025-09-01',
    aiRisk: 'low',
    aiPrediction: '+3%',
    attendance: 92,
  },
  {
    id: 'STU006',
    name: 'William Martinez',
    email: 'william.m@student.edu',
    phone: '+1 (555) 678-9012',
    course: 'Computer Science',
    year: '3rd Year',
    gpa: '3.4',
    status: 'Inactive',
    enrollDate: '2024-09-01',
    aiRisk: 'medium',
    aiPrediction: '-2%',
    attendance: 82,
  },
  {
    id: 'STU007',
    name: 'Sophia Garcia',
    email: 'sophia.g@student.edu',
    phone: '+1 (555) 789-0123',
    course: 'Psychology',
    year: '1st Year',
    gpa: '3.8',
    status: 'Active',
    enrollDate: '2026-09-01',
    aiRisk: 'low',
    aiPrediction: '+6%',
    attendance: 95,
  },
  {
    id: 'STU008',
    name: 'Liam Rodriguez',
    email: 'liam.r@student.edu',
    phone: '+1 (555) 890-1234',
    course: 'Engineering',
    year: '4th Year',
    gpa: '3.6',
    status: 'Active',
    enrollDate: '2023-09-01',
    aiRisk: 'low',
    aiPrediction: '+4%',
    attendance: 91,
  },
];

export function StudentList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'Active' | 'Inactive'>('all');
  const [filterCourse, setFilterCourse] = useState<string>('all');
  const [filterRisk, setFilterRisk] = useState<string>('all');
  const [showAIInsights, setShowAIInsights] = useState(true);

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.course.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter = filterStatus === 'all' || student.status === filterStatus;
    const matchesCourse = filterCourse === 'all' || student.course === filterCourse;
    const matchesRisk = filterRisk === 'all' || student.aiRisk === filterRisk;

    return matchesSearch && matchesFilter && matchesCourse && matchesRisk;
  });

  const uniqueCourses = Array.from(new Set(students.map(s => s.course)));

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 dark:from-blue-400 dark:via-purple-400 dark:to-cyan-400 bg-clip-text text-transparent mb-2">
            Student Directory
          </h1>
          <p className="text-muted-foreground flex items-center gap-2">
            {showAIInsights && <Brain className="w-4 h-4 text-purple-500" />}
            Manage and view all registered students ({students.length} total)
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setShowAIInsights(!showAIInsights)}
            className="border-purple-500 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            {showAIInsights ? 'Hide' : 'Show'} AI Insights
          </Button>
          <Button className="bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 hover:from-blue-600 hover:via-purple-600 hover:to-cyan-600 text-white shadow-lg shadow-blue-500/30 dark:shadow-blue-500/20">
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 dark:border-white/10 p-6">
        <div className="space-y-4">
          {/* Search */}
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search by name, email, ID, or course..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-11 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-gray-200/50 dark:border-gray-700/50 focus:border-blue-500 dark:focus:border-blue-400"
                />
              </div>
            </div>
            <Select value={filterCourse} onValueChange={setFilterCourse}>
              <SelectTrigger className="w-[200px] bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-gray-200/50 dark:border-gray-700/50">
                <BookOpen className="w-4 h-4 mr-2" />
                <SelectValue placeholder="All Courses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Courses</SelectItem>
                {uniqueCourses.map((course) => (
                  <SelectItem key={course} value={course}>
                    {course}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            <div className="flex gap-2">
              <Button
                variant={filterStatus === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterStatus('all')}
                className={
                  filterStatus === 'all'
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg shadow-blue-500/30 dark:shadow-blue-500/20'
                    : 'bg-white/50 dark:bg-gray-800/50'
                }
              >
                All Status
              </Button>
              <Button
                variant={filterStatus === 'Active' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterStatus('Active')}
                className={
                  filterStatus === 'Active'
                    ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg shadow-green-500/30 dark:shadow-green-500/20'
                    : 'bg-white/50 dark:bg-gray-800/50'
                }
              >
                Active
              </Button>
              <Button
                variant={filterStatus === 'Inactive' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterStatus('Inactive')}
                className={
                  filterStatus === 'Inactive'
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg shadow-orange-500/30 dark:shadow-orange-500/20'
                    : 'bg-white/50 dark:bg-gray-800/50'
                }
              >
                Inactive
              </Button>
            </div>

            {showAIInsights && (
              <>
                <div className="w-px bg-gray-300 dark:bg-gray-700" />
                <div className="flex gap-2">
                  <Button
                    variant={filterRisk === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterRisk('all')}
                    className={
                      filterRisk === 'all'
                        ? 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white shadow-lg shadow-purple-500/30 dark:shadow-purple-500/20'
                        : 'bg-white/50 dark:bg-gray-800/50'
                    }
                  >
                    <Brain className="w-3 h-3 mr-1" />
                    All Risk
                  </Button>
                  <Button
                    variant={filterRisk === 'high' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterRisk('high')}
                    className={
                      filterRisk === 'high'
                        ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shadow-lg shadow-red-500/30 dark:shadow-red-500/20'
                        : 'bg-white/50 dark:bg-gray-800/50'
                    }
                  >
                    High Risk
                  </Button>
                  <Button
                    variant={filterRisk === 'medium' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterRisk('medium')}
                    className={
                      filterRisk === 'medium'
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/30 dark:shadow-amber-500/20'
                        : 'bg-white/50 dark:bg-gray-800/50'
                    }
                  >
                    Medium Risk
                  </Button>
                  <Button
                    variant={filterRisk === 'low' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterRisk('low')}
                    className={
                      filterRisk === 'low'
                        ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg shadow-green-500/30 dark:shadow-green-500/20'
                        : 'bg-white/50 dark:bg-gray-800/50'
                    }
                  >
                    Low Risk
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 dark:border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-gray-200/50 dark:border-gray-700/50 hover:bg-transparent">
                <TableHead className="font-semibold text-foreground">Student</TableHead>
                <TableHead className="font-semibold text-foreground">Contact</TableHead>
                <TableHead className="font-semibold text-foreground">Course</TableHead>
                <TableHead className="font-semibold text-foreground">GPA</TableHead>
                {showAIInsights && (
                  <>
                    <TableHead className="font-semibold text-foreground">
                      <div className="flex items-center gap-1">
                        <Brain className="w-4 h-4 text-purple-500" />
                        AI Risk
                      </div>
                    </TableHead>
                    <TableHead className="font-semibold text-foreground">
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-4 h-4 text-blue-500" />
                        Prediction
                      </div>
                    </TableHead>
                  </>
                )}
                <TableHead className="font-semibold text-foreground">Status</TableHead>
                <TableHead className="font-semibold text-foreground">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.map((student) => (
                <TableRow
                  key={student.id}
                  className="border-b border-gray-200/50 dark:border-gray-700/50 hover:bg-white/50 dark:hover:bg-gray-800/50 transition-colors"
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-400 via-purple-400 to-cyan-400 rounded-full flex items-center justify-center text-white font-semibold shadow-md flex-shrink-0">
                        {student.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{student.name}</p>
                        <p className="text-sm text-muted-foreground">{student.id}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Mail className="w-4 h-4" />
                        <span className="truncate max-w-[200px]">{student.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="w-4 h-4" />
                        <span>{student.phone}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-foreground">{student.course}</p>
                      <p className="text-xs text-muted-foreground">{student.year}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-semibold text-foreground">{student.gpa}</span>
                  </TableCell>
                  {showAIInsights && (
                    <>
                      <TableCell>
                        <Badge
                          className={
                            student.aiRisk === 'high'
                              ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-300 dark:border-red-800'
                              : student.aiRisk === 'medium'
                              ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-300 dark:border-amber-800'
                              : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-300 dark:border-green-800'
                          }
                        >
                          {student.aiRisk === 'high' && <AlertTriangle className="w-3 h-3 mr-1" />}
                          {student.aiRisk.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <TrendingUp
                            className={`w-4 h-4 ${
                              student.aiPrediction.startsWith('+')
                                ? 'text-green-500'
                                : 'text-red-500'
                            }`}
                          />
                          <span
                            className={`font-medium ${
                              student.aiPrediction.startsWith('+')
                                ? 'text-green-600 dark:text-green-400'
                                : 'text-red-600 dark:text-red-400'
                            }`}
                          >
                            {student.aiPrediction}
                          </span>
                        </div>
                      </TableCell>
                    </>
                  )}
                  <TableCell>
                    <Badge
                      className={
                        student.status === 'Active'
                          ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-300 dark:border-green-800'
                          : 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-300 dark:border-orange-800'
                      }
                    >
                      {student.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-white/50 dark:hover:bg-gray-800/50">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-white/20 dark:border-white/10">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        {showAIInsights && (
                          <DropdownMenuItem>
                            <Brain className="w-4 h-4 mr-2" />
                            View AI Insights
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600 dark:text-red-400">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {filteredStudents.length === 0 && (
          <div className="p-8 text-center text-muted-foreground">
            <p>No students found matching your search criteria.</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {filteredStudents.length > 0 && (
        <div className="flex items-center justify-between bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 dark:border-white/10 p-4">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-medium text-foreground">{filteredStudents.length}</span> of{' '}
            <span className="font-medium text-foreground">{students.length}</span> students
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="bg-white/50 dark:bg-gray-800/50" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm" className="bg-white/50 dark:bg-gray-800/50" disabled>
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
