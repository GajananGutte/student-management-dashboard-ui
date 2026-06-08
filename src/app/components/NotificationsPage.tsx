import { Bell, CheckCircle2, AlertCircle, Info, UserPlus, Award, Calendar, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

const notifications = [
  {
    id: 1,
    type: 'success',
    title: 'New Student Enrollment',
    message: 'Emma Johnson has successfully enrolled in Computer Science program',
    time: '2 hours ago',
    read: false,
    icon: UserPlus,
  },
  {
    id: 2,
    type: 'warning',
    title: 'Attendance Alert',
    message: 'Sarah Williams has been absent for 3 consecutive days',
    time: '4 hours ago',
    read: false,
    icon: AlertCircle,
  },
  {
    id: 3,
    type: 'info',
    title: 'Performance Update',
    message: 'AI predictions show expected 8% improvement in Math scores next month',
    time: '6 hours ago',
    read: false,
    icon: TrendingUp,
  },
  {
    id: 4,
    type: 'success',
    title: 'Achievement Unlocked',
    message: 'Michael Chen achieved 95% in Mathematics final exam',
    time: '8 hours ago',
    read: true,
    icon: Award,
  },
  {
    id: 5,
    type: 'info',
    title: 'Upcoming Event',
    message: 'Parent-teacher conference scheduled for June 15, 2026',
    time: '1 day ago',
    read: true,
    icon: Calendar,
  },
  {
    id: 6,
    type: 'success',
    title: 'Course Completion',
    message: '45 students successfully completed Engineering course this semester',
    time: '2 days ago',
    read: true,
    icon: CheckCircle2,
  },
];

const aiAlerts = [
  {
    id: 1,
    title: 'Risk Detection',
    message: '5 students identified as at-risk based on recent performance patterns',
    confidence: 92,
    priority: 'high',
  },
  {
    id: 2,
    title: 'Optimization Suggestion',
    message: 'Consider moving advanced math classes to morning slots for better performance',
    confidence: 94,
    priority: 'medium',
  },
  {
    id: 3,
    title: 'Trend Analysis',
    message: 'Overall attendance showing positive trend with 2.3% improvement this week',
    confidence: 89,
    priority: 'low',
  },
];

export function NotificationsPage() {
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 dark:from-blue-400 dark:via-purple-400 dark:to-cyan-400 bg-clip-text text-transparent mb-2">
            Notifications Center
          </h1>
          <p className="text-muted-foreground">
            Stay updated with important alerts and system notifications
          </p>
        </div>
        <div className="flex items-center gap-3">
          {unreadCount > 0 && (
            <Badge className="bg-red-500 text-white px-3 py-1">
              {unreadCount} Unread
            </Badge>
          )}
          <Button variant="outline">
            Mark All as Read
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-white/10 p-1">
          <TabsTrigger value="all">
            All Notifications
            {unreadCount > 0 && (
              <Badge className="ml-2 bg-red-500 text-white text-xs px-1.5 py-0.5">
                {unreadCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="ai">AI Alerts</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
        </TabsList>

        {/* All Notifications Tab */}
        <TabsContent value="all" className="space-y-4">
          {notifications.map((notification) => (
            <Card
              key={notification.id}
              className={`bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-lg hover:shadow-xl transition-all ${
                !notification.read ? 'border-l-4 border-l-blue-500' : ''
              }`}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div
                    className={`p-3 rounded-xl ${
                      notification.type === 'success'
                        ? 'bg-green-100 dark:bg-green-900/30'
                        : notification.type === 'warning'
                        ? 'bg-amber-100 dark:bg-amber-900/30'
                        : 'bg-blue-100 dark:bg-blue-900/30'
                    }`}
                  >
                    <notification.icon
                      className={`w-6 h-6 ${
                        notification.type === 'success'
                          ? 'text-green-600 dark:text-green-400'
                          : notification.type === 'warning'
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-blue-600 dark:text-blue-400'
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">
                          {notification.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {notification.message}
                        </p>
                      </div>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {notification.time}
                      </span>
                      <Button variant="ghost" size="sm">
                        Mark as Read
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* AI Alerts Tab */}
        <TabsContent value="ai" className="space-y-4">
          <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-purple-600" />
                AI-Powered Alerts
              </CardTitle>
              <CardDescription>
                Intelligent notifications based on predictive analytics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {aiAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`p-5 rounded-xl border-2 ${
                      alert.priority === 'high'
                        ? 'bg-red-50 dark:bg-red-900/20 border-red-300 dark:border-red-800'
                        : alert.priority === 'medium'
                        ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-300 dark:border-amber-800'
                        : 'bg-blue-50 dark:bg-blue-900/20 border-blue-300 dark:border-blue-800'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground mb-2">{alert.title}</h4>
                        <p className="text-sm text-muted-foreground mb-3">{alert.message}</p>
                        <div className="flex items-center gap-3">
                          <Badge
                            className={
                              alert.priority === 'high'
                                ? 'bg-red-500 text-white'
                                : alert.priority === 'medium'
                                ? 'bg-amber-500 text-white'
                                : 'bg-blue-500 text-white'
                            }
                          >
                            {alert.priority.toUpperCase()} PRIORITY
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {alert.confidence}% confidence
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
                      >
                        View Details
                      </Button>
                      <Button size="sm" variant="outline">
                        Dismiss
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* System Tab */}
        <TabsContent value="system" className="space-y-4">
          <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-lg">
            <CardContent className="p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Info className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">No System Notifications</h3>
              <p className="text-sm text-muted-foreground">
                All systems are running smoothly. You'll be notified here if any issues arise.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
