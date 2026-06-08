import { Brain, TrendingUp, AlertTriangle, Target, Sparkles, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const predictionData = [
  { week: 'Week 1', actual: 82, predicted: 81, confidence: 88 },
  { week: 'Week 2', actual: 85, predicted: 84, confidence: 90 },
  { week: 'Week 3', actual: 84, predicted: 85, confidence: 87 },
  { week: 'Week 4', actual: 87, predicted: 87, confidence: 92 },
  { week: 'Week 5', actual: null, predicted: 89, confidence: 91 },
  { week: 'Week 6', actual: null, predicted: 91, confidence: 89 },
];

const studentRiskAnalysis = [
  {
    id: 1,
    name: 'Sarah Williams',
    risk: 'high',
    score: 28,
    factors: ['Low attendance', 'Declining grades', 'Missed assignments'],
    recommendation: 'Schedule immediate one-on-one meeting',
  },
  {
    id: 2,
    name: 'Michael Chen',
    risk: 'medium',
    score: 52,
    factors: ['Inconsistent performance', 'Recent absences'],
    recommendation: 'Monitor progress closely, offer tutoring',
  },
  {
    id: 3,
    name: 'Emma Johnson',
    risk: 'low',
    score: 15,
    factors: ['Slight grade dip in Math'],
    recommendation: 'Optional: Provide additional study materials',
  },
];

const aiRecommendations = [
  {
    id: 1,
    title: 'Optimize Class Schedule',
    description: 'AI suggests moving advanced math classes to morning slots for 12% better performance',
    impact: 'high',
    confidence: 94,
    status: 'pending',
  },
  {
    id: 2,
    title: 'Early Intervention Program',
    description: 'Identify and support 23 at-risk students before mid-term',
    impact: 'high',
    confidence: 91,
    status: 'in-progress',
  },
  {
    id: 3,
    title: 'Personalized Learning Paths',
    description: 'Create custom study plans for 156 students based on learning patterns',
    impact: 'medium',
    confidence: 87,
    status: 'completed',
  },
  {
    id: 4,
    title: 'Resource Allocation',
    description: 'Increase tutoring hours for Computer Science by 15%',
    impact: 'medium',
    confidence: 89,
    status: 'pending',
  },
];

const performanceMetrics = [
  { category: 'Attendance Prediction', accuracy: 94, improvement: '+5%' },
  { category: 'Grade Forecasting', accuracy: 91, improvement: '+8%' },
  { category: 'Risk Assessment', accuracy: 88, improvement: '+12%' },
  { category: 'Course Completion', accuracy: 96, improvement: '+3%' },
];

export function AIInsights() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 dark:from-blue-400 dark:via-purple-400 dark:to-cyan-400 bg-clip-text text-transparent mb-2">
            AI Insights & Predictions
          </h1>
          <p className="text-muted-foreground flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-500" />
            Machine learning powered analytics and forecasting
          </p>
        </div>
        <Badge className="bg-gradient-to-r from-purple-500 to-blue-500 text-white">
          <Brain className="w-3 h-3 mr-1" />
          AI Model v3.2
        </Badge>
      </div>

      {/* Prediction Accuracy Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics.map((metric, index) => (
          <Card
            key={index}
            className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-lg hover:shadow-xl transition-all"
          >
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground">{metric.category}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between mb-2">
                <span className="text-3xl font-bold text-foreground">{metric.accuracy}%</span>
                <Badge variant="outline" className="border-green-500 text-green-600 dark:text-green-400">
                  {metric.improvement}
                </Badge>
              </div>
              <Progress value={metric.accuracy} className="h-2" />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="predictions" className="space-y-6">
        <TabsList className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-white/10 p-1">
          <TabsTrigger value="predictions">Performance Predictions</TabsTrigger>
          <TabsTrigger value="risk">Risk Analysis</TabsTrigger>
          <TabsTrigger value="recommendations">AI Recommendations</TabsTrigger>
        </TabsList>

        {/* Performance Predictions Tab */}
        <TabsContent value="predictions" className="space-y-6">
          <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                Student Performance Forecast
              </CardTitle>
              <CardDescription>
                AI-powered predictions with confidence intervals
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={predictionData}>
                  <defs>
                    <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                  <XAxis dataKey="week" />
                  <YAxis domain={[75, 95]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: 'none',
                      borderRadius: '0.75rem',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="actual"
                    stroke="#3b82f6"
                    fillOpacity={1}
                    fill="url(#colorActual)"
                    strokeWidth={3}
                    name="Actual Score"
                  />
                  <Area
                    type="monotone"
                    dataKey="predicted"
                    stroke="#8b5cf6"
                    strokeDasharray="5 5"
                    fillOpacity={1}
                    fill="url(#colorPredicted)"
                    strokeWidth={3}
                    name="Predicted Score"
                  />
                </AreaChart>
              </ResponsiveContainer>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                  <p className="text-sm text-muted-foreground mb-1">Current Average</p>
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">87%</p>
                </div>
                <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800">
                  <p className="text-sm text-muted-foreground mb-1">6-Week Prediction</p>
                  <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">91%</p>
                </div>
                <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                  <p className="text-sm text-muted-foreground mb-1">Confidence Level</p>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">89%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Risk Analysis Tab */}
        <TabsContent value="risk" className="space-y-6">
          <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                Student Risk Assessment
              </CardTitle>
              <CardDescription>
                AI-identified students requiring intervention
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {studentRiskAnalysis.map((student) => (
                  <div
                    key={student.id}
                    className={`p-5 rounded-xl border-2 ${
                      student.risk === 'high'
                        ? 'bg-red-50 dark:bg-red-900/20 border-red-300 dark:border-red-800'
                        : student.risk === 'medium'
                        ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-300 dark:border-amber-800'
                        : 'bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-800'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-foreground text-lg">{student.name}</h4>
                        <p className="text-sm text-muted-foreground">Risk Score: {student.score}/100</p>
                      </div>
                      <Badge
                        className={
                          student.risk === 'high'
                            ? 'bg-red-500 text-white'
                            : student.risk === 'medium'
                            ? 'bg-amber-500 text-white'
                            : 'bg-green-500 text-white'
                        }
                      >
                        {student.risk.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="mb-3">
                      <Progress
                        value={student.score}
                        className={`h-2 ${
                          student.risk === 'high'
                            ? '[&>div]:bg-red-500'
                            : student.risk === 'medium'
                            ? '[&>div]:bg-amber-500'
                            : '[&>div]:bg-green-500'
                        }`}
                      />
                    </div>
                    <div className="mb-3">
                      <p className="text-sm font-medium text-foreground mb-2">Risk Factors:</p>
                      <div className="flex flex-wrap gap-2">
                        {student.factors.map((factor, index) => (
                          <Badge
                            key={index}
                            variant="outline"
                            className="text-xs"
                          >
                            {factor}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-white/50 dark:bg-gray-800/50">
                      <p className="text-sm font-medium text-foreground mb-1">AI Recommendation:</p>
                      <p className="text-sm text-muted-foreground">{student.recommendation}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI Recommendations Tab */}
        <TabsContent value="recommendations" className="space-y-6">
          <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-purple-600" />
                Strategic Recommendations
              </CardTitle>
              <CardDescription>
                Data-driven suggestions to improve outcomes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {aiRecommendations.map((rec) => (
                  <div
                    key={rec.id}
                    className="p-5 rounded-xl bg-white/50 dark:bg-gray-800/50 border border-gray-200/50 dark:border-gray-700/50 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold text-foreground">{rec.title}</h4>
                          {rec.status === 'completed' ? (
                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                          ) : rec.status === 'in-progress' ? (
                            <Clock className="w-4 h-4 text-blue-500" />
                          ) : (
                            <XCircle className="w-4 h-4 text-gray-400" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{rec.description}</p>
                        <div className="flex items-center gap-3">
                          <Badge
                            variant="outline"
                            className={
                              rec.impact === 'high'
                                ? 'border-purple-500 text-purple-600 dark:text-purple-400'
                                : 'border-blue-500 text-blue-600 dark:text-blue-400'
                            }
                          >
                            {rec.impact.toUpperCase()} IMPACT
                          </Badge>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Brain className="w-3 h-3" />
                            {rec.confidence}% confidence
                          </div>
                          <Badge
                            className={
                              rec.status === 'completed'
                                ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                                : rec.status === 'in-progress'
                                ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400'
                            }
                          >
                            {rec.status.replace('-', ' ').toUpperCase()}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
