import { useState } from 'react';
import { Camera, Mail, Phone, MapPin, Calendar, Edit, Save, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'Admin User',
    email: 'admin@college.edu',
    phone: '+1 (555) 987-6543',
    role: 'System Administrator',
    department: 'IT Department',
    joinDate: '2020-01-15',
    location: 'New York, USA',
  });

  const handleSave = () => {
    setIsEditing(false);
    // Mock save operation
    console.log('Profile saved:', profileData);
  };

  const handleChange = (field: string, value: string) => {
    setProfileData((prev) => ({ ...prev, [field]: value }));
  };

  const recentActivity = [
    { action: 'Added new student', student: 'Emma Johnson', time: '2 hours ago' },
    { action: 'Updated student record', student: 'Michael Chen', time: '5 hours ago' },
    { action: 'Exported student data', student: 'All students', time: '1 day ago' },
    { action: 'Modified course details', student: 'Computer Science', time: '2 days ago' },
    { action: 'Generated report', student: 'Monthly enrollment', time: '3 days ago' },
  ];

  const stats = [
    { label: 'Total Actions', value: '1,247' },
    { label: 'Students Managed', value: '2,847' },
    { label: 'Reports Generated', value: '156' },
    { label: 'Active Sessions', value: '24' },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Profile Settings</h1>
        <p className="text-gray-600">Manage your account information and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 p-6">
            {/* Profile Picture */}
            <div className="relative mb-6">
              <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                AD
              </div>
              <button className="absolute bottom-0 right-1/2 translate-x-16 translate-y-2 p-2 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow">
                <Camera className="w-4 h-4 text-gray-700" />
              </button>
            </div>

            {/* Profile Info */}
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-1">{profileData.name}</h2>
              <p className="text-blue-600 font-medium mb-2">{profileData.role}</p>
              <p className="text-sm text-gray-500">{profileData.department}</p>
            </div>

            {/* Quick Stats */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-gray-600">
                <Mail className="w-5 h-5 text-blue-500" />
                <span className="text-sm">{profileData.email}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Phone className="w-5 h-5 text-blue-500" />
                <span className="text-sm">{profileData.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <MapPin className="w-5 h-5 text-blue-500" />
                <span className="text-sm">{profileData.location}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Calendar className="w-5 h-5 text-blue-500" />
                <span className="text-sm">Joined {profileData.joinDate}</span>
              </div>
            </div>

            {/* Edit Button */}
            <Button
              onClick={() => setIsEditing(!isEditing)}
              variant={isEditing ? 'outline' : 'default'}
              className={
                isEditing
                  ? 'w-full bg-white/50'
                  : 'w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg shadow-blue-500/30'
              }
            >
              {isEditing ? (
                <>
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </>
              ) : (
                <>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="info" className="space-y-6">
            <TabsList className="bg-white/70 backdrop-blur-xl border border-white/20 p-1">
              <TabsTrigger value="info">Personal Info</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="stats">Statistics</TabsTrigger>
            </TabsList>

            {/* Personal Info Tab */}
            <TabsContent value="info" className="space-y-6">
              <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-6">Personal Information</h3>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={profileData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        disabled={!isEditing}
                        className="bg-white/50 backdrop-blur-sm border-gray-200 focus:border-blue-400 focus:ring-blue-400 disabled:opacity-100"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        disabled={!isEditing}
                        className="bg-white/50 backdrop-blur-sm border-gray-200 focus:border-blue-400 focus:ring-blue-400 disabled:opacity-100"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={profileData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        disabled={!isEditing}
                        className="bg-white/50 backdrop-blur-sm border-gray-200 focus:border-blue-400 focus:ring-blue-400 disabled:opacity-100"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={profileData.location}
                        onChange={(e) => handleChange('location', e.target.value)}
                        disabled={!isEditing}
                        className="bg-white/50 backdrop-blur-sm border-gray-200 focus:border-blue-400 focus:ring-blue-400 disabled:opacity-100"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="role">Role</Label>
                      <Input
                        id="role"
                        value={profileData.role}
                        onChange={(e) => handleChange('role', e.target.value)}
                        disabled={!isEditing}
                        className="bg-white/50 backdrop-blur-sm border-gray-200 focus:border-blue-400 focus:ring-blue-400 disabled:opacity-100"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="department">Department</Label>
                      <Input
                        id="department"
                        value={profileData.department}
                        onChange={(e) => handleChange('department', e.target.value)}
                        disabled={!isEditing}
                        className="bg-white/50 backdrop-blur-sm border-gray-200 focus:border-blue-400 focus:ring-blue-400 disabled:opacity-100"
                      />
                    </div>
                  </div>

                  {isEditing && (
                    <div className="flex justify-end gap-4 pt-4 border-t border-gray-200/50">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setIsEditing(false)}
                        className="bg-white/50"
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={handleSave}
                        className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg shadow-blue-500/30"
                      >
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* Activity Tab */}
            <TabsContent value="activity" className="space-y-6">
              <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-6">Recent Activity</h3>

                <div className="space-y-4">
                  {recentActivity.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-4 rounded-xl bg-white/50 hover:bg-white/70 transition-colors"
                    >
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-800">{item.action}</p>
                        <p className="text-sm text-gray-600 mt-1">{item.student}</p>
                      </div>
                      <span className="text-sm text-gray-500">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Statistics Tab */}
            <TabsContent value="stats" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <Card
                    key={index}
                    className="bg-white/70 backdrop-blur-xl border-white/20 shadow-lg"
                  >
                    <CardHeader>
                      <CardTitle className="text-sm text-gray-600">{stat.label}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Performance Chart Placeholder */}
              <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-6">Performance Overview</h3>
                <div className="h-64 flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                  <p className="text-gray-500">Chart visualization would go here</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
