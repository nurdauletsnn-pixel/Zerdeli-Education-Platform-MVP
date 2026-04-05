import { Link, useNavigate } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import {
  AlertTriangle,
  TrendingDown,
  UserPlus,
  Phone,
  MessageSquare,
  CheckCircle,
  Calendar,
  Target,
} from 'lucide-react';
import { mockStudents, mockProfessors } from '../../data/mockData';
import { useAuth } from '../../contexts/AuthContext';
import { useState } from 'react';

export function CuratorDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedCurator, setSelectedCurator] = useState(user?.role === 'curator' ? user?.name : 'all');

  // Get all curators
  const curators = mockProfessors.filter(p => p.role === 'curator');

  // Filter students based on selected curator
  const myStudents = selectedCurator === 'all' 
    ? mockStudents 
    : mockStudents.filter((s) => s.curator === selectedCurator);

  // Curator stats for admin view
  const curatorStats = curators.map(curator => {
    const curatorStudents = mockStudents.filter(s => s.curator === `${curator.firstName} ${curator.lastName}`);
    const avgAttendance = curatorStudents.reduce((sum, s) => sum + s.attendanceRate, 0) / curatorStudents.length || 0;
    const avgScore = curatorStudents.reduce((sum, s) => sum + s.averageScore, 0) / curatorStudents.length || 0;
    const reportsSent = Math.floor(curatorStudents.length * 0.9); // Mock data

    return {
      name: `${curator.firstName} ${curator.lastName}`,
      groups: curator.groups.length,
      students: curatorStudents.length,
      attendanceRate: Math.round(avgAttendance),
      avgScore: Math.round(avgScore),
      reportsSent: `${reportsSent}/${curatorStudents.length}`,
    };
  });

  // Categorize students by priority
  const highAbsenceStudents = myStudents.filter((s) => s.absenceCount >= 8);
  const fallingScoreStudents = myStudents.filter(
    (s) => s.averageScore < 70 && s.status !== 'new'
  );
  const newStudents = myStudents.filter((s) => s.status === 'new');
  const atRiskStudents = myStudents.filter((s) => s.status === 'risk');

  const PriorityCard = ({
    student,
    reason,
    priority,
  }: {
    student: any;
    reason: string;
    priority: 'high' | 'medium' | 'low';
  }) => {
    const priorityColors = {
      high: 'border-red-200 bg-red-50',
      medium: 'border-yellow-200 bg-yellow-50',
      low: 'border-blue-200 bg-blue-50',
    };

    const priorityBadges = {
      high: <Badge variant="destructive">High Priority</Badge>,
      medium: <Badge className="bg-yellow-500">Medium Priority</Badge>,
      low: <Badge className="bg-blue-500">Low Priority</Badge>,
    };

    return (
      <div className={`p-4 rounded-lg border ${priorityColors[priority]}`}>
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-start gap-3 flex-1">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
              <span className="text-sm font-medium text-gray-700">
                {`${student.firstName} ${student.lastName}`
                  .split(' ')
                  .map((n: string) => n[0])
                  .join('')}
              </span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Link
                  to={`/students/${student.id}`}
                  className="font-medium text-gray-900 hover:text-blue-600"
                >
                  {`${student.firstName} ${student.lastName}`}
                </Link>
                {priorityBadges[priority]}
              </div>
              <p className="text-sm text-gray-600 mb-2">{student.group}</p>
              <p className="text-sm font-medium text-gray-700">{reason}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="bg-white p-2 rounded text-center">
            <p className="text-xs text-gray-500">Attendance</p>
            <p
              className={`text-sm font-semibold ${
                student.attendanceRate >= 85 ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {student.attendanceRate}%
            </p>
          </div>
          <div className="bg-white p-2 rounded text-center">
            <p className="text-xs text-gray-500">Avg Score</p>
            <p
              className={`text-sm font-semibold ${
                student.averageScore >= 75 ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {student.averageScore}
            </p>
          </div>
          <div className="bg-white p-2 rounded text-center">
            <p className="text-xs text-gray-500">Absences</p>
            <p className="text-sm font-semibold text-gray-700">{student.absenceCount}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button size="sm" variant="outline" className="flex-1">
            <Phone className="w-3 h-3 mr-1" />
            Call
          </Button>
          <Button size="sm" variant="outline" className="flex-1">
            <MessageSquare className="w-3 h-3 mr-1" />
            Message
          </Button>
          <Link to={`/students/${student.id}`} className="flex-1">
            <Button size="sm" variant="default" className="w-full">
              View Profile
            </Button>
          </Link>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Curator Dashboard</h1>
          <p className="text-gray-500 mt-1">
            Priority alerts and student management for {selectedCurator === 'all' ? 'all curators' : selectedCurator}
          </p>
        </div>
        {(user?.role === 'admin' || user?.role === 'director') && (
          <div className="flex gap-4">
            <Select value={selectedCurator} onValueChange={setSelectedCurator}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Select Curator" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Curators</SelectItem>
                {curators.map((curator) => (
                  <SelectItem key={curator.id} value={`${curator.firstName} ${curator.lastName}`}>
                    {curator.firstName} {curator.lastName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      {/* Curator Stats Table for Admin/Director */}
      {(user?.role === 'admin' || user?.role === 'director') && selectedCurator === 'all' && (
        <Card>
          <CardHeader>
            <CardTitle>Curator Performance Overview</CardTitle>
            <CardDescription>Summary of all curators' performance metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">Curator</th>
                    <th className="text-center py-2">Groups</th>
                    <th className="text-center py-2">Students</th>
                    <th className="text-center py-2">% Attendance</th>
                    <th className="text-center py-2">Avg Score</th>
                    <th className="text-center py-2">Reports</th>
                  </tr>
                </thead>
                <tbody>
                  {curatorStats.map((stat, index) => (
                    <tr key={index} className="border-b">
                      <td className="py-2 font-medium">{stat.name}</td>
                      <td className="text-center py-2">{stat.groups}</td>
                      <td className="text-center py-2">{stat.students}</td>
                      <td className="text-center py-2">
                        <Badge variant={stat.attendanceRate >= 90 ? 'default' : 'destructive'}>
                          {stat.attendanceRate}%
                        </Badge>
                      </td>
                      <td className="text-center py-2">{stat.avgScore}</td>
                      <td className="text-center py-2">
                        <Badge variant={stat.reportsSent.includes('❌') ? 'destructive' : 'default'}>
                          {stat.reportsSent}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Students</p>
                <p className="text-3xl font-semibold mt-2">{myStudents.length}</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">At Risk</p>
                <p className="text-3xl font-semibold mt-2 text-red-600">
                  {atRiskStudents.length}
                </p>
              </div>
              <div className="p-3 bg-red-50 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">New Students</p>
                <p className="text-3xl font-semibold mt-2 text-blue-600">
                  {newStudents.length}
                </p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <UserPlus className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">Need Follow-up</p>
                <p className="text-3xl font-semibold mt-2 text-yellow-600">
                  {highAbsenceStudents.length + fallingScoreStudents.length}
                </p>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg">
                <CheckCircle className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Priority Tabs */}
      <Tabs defaultValue="high-priority" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="high-priority">
            High Priority ({atRiskStudents.length})
          </TabsTrigger>
          <TabsTrigger value="absences">
            High Absences ({highAbsenceStudents.length})
          </TabsTrigger>
          <TabsTrigger value="scores">
            Falling Scores ({fallingScoreStudents.length})
          </TabsTrigger>
          <TabsTrigger value="new">New Students ({newStudents.length})</TabsTrigger>
        </TabsList>

        {/* High Priority Students */}
        <TabsContent value="high-priority">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                Students at Risk - Immediate Attention Required
              </CardTitle>
              <CardDescription>
                Students with critical issues requiring immediate curator intervention
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {atRiskStudents.length > 0 ? (
                  atRiskStudents.map((student) => (
                    <PriorityCard
                      key={student.id}
                      student={student}
                      reason={`${student.absenceCount} absences, ${student.attendanceRate}% attendance, ${student.averageScore} avg score`}
                      priority="high"
                    />
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <CheckCircle className="w-12 h-12 mx-auto mb-3 text-green-500" />
                    <p>No students at high risk. Great work!</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* High Absences */}
        <TabsContent value="absences">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-yellow-500" />
                Students with High Absences
              </CardTitle>
              <CardDescription>
                Students with 8 or more absences requiring follow-up
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {highAbsenceStudents.length > 0 ? (
                  highAbsenceStudents.map((student) => (
                    <PriorityCard
                      key={student.id}
                      student={student}
                      reason={`${student.absenceCount} total absences - attendance pattern needs attention`}
                      priority={student.absenceCount >= 12 ? 'high' : 'medium'}
                    />
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <CheckCircle className="w-12 h-12 mx-auto mb-3 text-green-500" />
                    <p>No students with high absences. Excellent attendance!</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Falling Scores */}
        <TabsContent value="scores">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingDown className="w-5 h-5 text-orange-500" />
                Students with Falling Scores
              </CardTitle>
              <CardDescription>
                Students performing below 70% average requiring academic support
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {fallingScoreStudents.length > 0 ? (
                  fallingScoreStudents.map((student) => (
                    <PriorityCard
                      key={student.id}
                      student={student}
                      reason={`Average score of ${student.averageScore} - academic intervention needed`}
                      priority={student.averageScore < 60 ? 'high' : 'medium'}
                    />
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <CheckCircle className="w-12 h-12 mx-auto mb-3 text-green-500" />
                    <p>All students maintaining good academic performance!</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* New Students */}
        <TabsContent value="new">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-blue-500" />
                New Students - Onboarding
              </CardTitle>
              <CardDescription>
                Recently enrolled students requiring onboarding and orientation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {newStudents.length > 0 ? (
                  newStudents.map((student) => (
                    <PriorityCard
                      key={student.id}
                      student={student}
                      reason={`Enrolled ${new Date(student.enrollmentDate).toLocaleDateString()} - onboarding in progress`}
                      priority="low"
                    />
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <p>No new students at the moment.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Today's Tasks */}
      <Card>
        <CardHeader>
          <CardTitle>Today's Tasks</CardTitle>
          <CardDescription>Recommended actions for today</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <input type="checkbox" className="mt-1" />
              <div className="flex-1">
                <p className="font-medium">Follow up with students at risk</p>
                <p className="text-sm text-gray-500">
                  Contact {atRiskStudents.length} students with critical issues
                </p>
              </div>
              <Badge variant="destructive">High</Badge>
            </div>

            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <input type="checkbox" className="mt-1" />
              <div className="flex-1">
                <p className="font-medium">Check attendance patterns</p>
                <p className="text-sm text-gray-500">
                  Review {highAbsenceStudents.length} students with high absence rates
                </p>
              </div>
              <Badge className="bg-yellow-500">Medium</Badge>
            </div>

            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <input type="checkbox" className="mt-1" />
              <div className="flex-1">
                <p className="font-medium">Onboard new students</p>
                <p className="text-sm text-gray-500">
                  Complete orientation for {newStudents.length} new students
                </p>
              </div>
              <Badge className="bg-blue-500">Low</Badge>
            </div>

            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <input type="checkbox" className="mt-1" />
              <div className="flex-1">
                <p className="font-medium">Review weekly reports</p>
                <p className="text-sm text-gray-500">
                  Analyze performance trends for all {myStudents.length} students
                </p>
              </div>
              <Badge variant="outline">Low</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}