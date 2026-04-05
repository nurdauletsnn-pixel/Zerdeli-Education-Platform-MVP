import { useState } from 'react';
import { useParams } from 'react-router';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { BookOpen, Calendar, Users, CreditCard } from 'lucide-react';
import { mockProfessors } from '../../data/mockData';

export function ProfessorProfile() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');

  const professor = mockProfessors.find(p => p.id === id);

  if (!professor) {
    return <div>Professor not found</div>;
  }

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="p-6 space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="w-20 h-20 bg-blue-500 text-white text-2xl font-semibold">
                <AvatarFallback className="bg-blue-500 text-white text-2xl">
                  {getInitials(`${professor.firstName} ${professor.lastName}`)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">{`${professor.firstName} ${professor.lastName}`}</h1>
                <p className="text-gray-500">{professor.specialization}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge className="bg-blue-100 text-blue-700">{professor.role}</Badge>
                  <Badge className="bg-green-100 text-green-700">{professor.status}</Badge>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">Edit Profile</Button>
              <Button variant="outline">Download Report</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Enrolled Courses</p>
                <p className="text-2xl font-semibold text-gray-900">6</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">GPA</p>
                <p className="text-2xl font-semibold text-gray-900">3.85</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Attendance</p>
                <p className="text-2xl font-semibold text-gray-900">92%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-cyan-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Credits Earned</p>
                <p className="text-2xl font-semibold text-gray-900">72/120</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="bg-white border-b border-gray-200 w-full justify-start rounded-none h-auto p-0">
          <TabsTrigger
            value="overview"
            className="px-6 py-3 rounded-none border-b-2 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 data-[state=inactive]:border-transparent"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="courses"
            className="px-6 py-3 rounded-none border-b-2 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 data-[state=inactive]:border-transparent"
          >
            Courses
          </TabsTrigger>
          <TabsTrigger
            value="grades"
            className="px-6 py-3 rounded-none border-b-2 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 data-[state=inactive]:border-transparent"
          >
            Grades
          </TabsTrigger>
          <TabsTrigger
            value="attendance"
            className="px-6 py-3 rounded-none border-b-2 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 data-[state=inactive]:border-transparent"
          >
            Attendance
          </TabsTrigger>
          <TabsTrigger
            value="activities"
            className="px-6 py-3 rounded-none border-b-2 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 data-[state=inactive]:border-transparent"
          >
            Activities
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Personal Information */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Full Name:</span>
                    <span className="font-medium text-gray-900">Alex Johnson</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Student ID:</span>
                    <span className="font-medium text-gray-900">ST0234001</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Date of Birth:</span>
                    <span className="font-medium text-gray-900">March 15, 2000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Gender:</span>
                    <span className="font-medium text-gray-900">Male</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Email:</span>
                    <span className="font-medium text-blue-600">alex.johnson@zerdeli.kz</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Phone:</span>
                    <span className="font-medium text-gray-900">+1 234-567-8900</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Address:</span>
                    <span className="font-medium text-gray-900 text-right">
                      123 Main St, Apt 4B, Building B, Room 205<br />
                      New York, NY 10001
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Academic Information */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Academic Information</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Program:</span>
                    <span className="font-medium text-gray-900">Bachelor of Computer Science</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Major:</span>
                    <span className="font-medium text-gray-900">BSc (Hons)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Enrollment Date:</span>
                    <span className="font-medium text-gray-900">September 1, 2021</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Expected Graduation:</span>
                    <span className="font-medium text-gray-900">May 2025</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Academic Advisor:</span>
                    <span className="font-medium text-gray-900">Dr. Sarah Williams</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Status:</span>
                    <Badge className="bg-green-100 text-green-700">Active</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Emergency Contact</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Contact Name:</span>
                    <span className="font-medium text-gray-900">Robert Johnson (Father)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Relationship:</span>
                    <span className="font-medium text-gray-900">Parent</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Phone:</span>
                    <span className="font-medium text-gray-900">+1 234-567-8901</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Other Tabs - Placeholder */}
        <TabsContent value="courses" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <p className="text-gray-500">Courses content will be displayed here...</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="grades" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <p className="text-gray-500">Grades content will be displayed here...</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attendance" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <p className="text-gray-500">Attendance content will be displayed here...</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activities" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <p className="text-gray-500">Activities content will be displayed here...</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
