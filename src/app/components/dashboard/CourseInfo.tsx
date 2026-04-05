import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';
import { mockCourses, mockStudents } from '../../data/mockData';

export function CourseInfo() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('overview');

  const course = useMemo(
    () => mockCourses.find((item) => item.id === id),
    [id]
  );

  const enrolledStudents = useMemo(
    () =>
      course
        ? mockStudents.filter((student) => student.courses.includes(course.id))
        : [],
    [course]
  );

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && ['overview', 'students', 'schedule', 'materials', 'analytics'].includes(tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  if (!course) {
    return (
      <div className="p-6">
        <Card>
          <CardContent className="p-6 text-center">
            <h2 className="text-xl font-semibold text-gray-900">Course not found</h2>
            <p className="text-gray-500 mt-2">
              The requested course does not exist or has been removed.
            </p>
            <div className="mt-4">
              <Button onClick={() => navigate('/courses')}>Back to Courses</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const enrollmentPercent =
    course.maxStudents > 0
      ? Math.round((course.enrolledStudents / course.maxStudents) * 100)
      : 0;

  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-start gap-6">
            <div className="flex items-center justify-center w-full lg:w-32 h-32 rounded-3xl bg-slate-100 text-slate-700 text-lg font-semibold">
              {course.code}
            </div>

            <div className="flex-1">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h1 className="text-3xl font-semibold text-gray-900">
                    {course.code} - {course.name}
                  </h1>
                  <p className="text-sm text-gray-500 mt-1">
                    {course.department} Department
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-emerald-100 text-emerald-700">Active</Badge>
                  <Badge className="bg-slate-100 text-slate-700">{course.credits} Credits</Badge>
                  <Badge className="bg-blue-100 text-blue-700">{course.semester}</Badge>
                  <Badge className="bg-cyan-100 text-cyan-700">{course.type}</Badge>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span>{course.professorName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span>{course.enrolledStudents}/{course.maxStudents} Students</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span>{course.schedule}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => navigate(`/courses/edit/${course.id}`)}>
                Edit Course
              </Button>
              <Button onClick={() => navigate('/courses')}>Back</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="bg-white border-b border-gray-200 w-full justify-start rounded-none h-auto p-0">
          <TabsTrigger
            value="overview"
            className="px-6 py-3 rounded-none border-b-2 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 data-[state=inactive]:border-transparent"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="students"
            className="px-6 py-3 rounded-none border-b-2 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 data-[state=inactive]:border-transparent"
          >
            Students
          </TabsTrigger>
          <TabsTrigger
            value="schedule"
            className="px-6 py-3 rounded-none border-b-2 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 data-[state=inactive]:border-transparent"
          >
            Schedule
          </TabsTrigger>
          <TabsTrigger
            value="materials"
            className="px-6 py-3 rounded-none border-b-2 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 data-[state=inactive]:border-transparent"
          >
            Materials
          </TabsTrigger>
          <TabsTrigger
            value="analytics"
            className="px-6 py-3 rounded-none border-b-2 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 data-[state=inactive]:border-transparent"
          >
            Analytics
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Course Description</h3>
                  <p className="text-gray-600 leading-relaxed">{course.description}</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning Objectives</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Understand fundamental programming concepts</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Learn problem-solving techniques</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Master basic data structures</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Develop algorithmic thinking</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Prerequisites</h3>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-800 flex items-center gap-2">
                      <span className="text-blue-600">📋</span>
                      <span>
                        <strong>Required:</strong> MATH101 - College Algebra
                      </span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-1 text-sm text-gray-600">
                        <span>Enrollment</span>
                        <span className="font-semibold">{course.enrolledStudents}/{course.maxStudents}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${enrollmentPercent}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1 text-sm text-gray-600">
                        <span>Avg. Attendance</span>
                        <span className="font-semibold">89%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-cyan-500 h-2 rounded-full" style={{ width: '89%' }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1 text-sm text-gray-600">
                        <span>Course Progress</span>
                        <span className="font-semibold">35%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '35%' }} />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Course Info</h3>
                  <div className="space-y-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span>Created: Sept 15, 2025</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span>Duration: {course.duration} weeks</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span>Location: Building A, Room 101</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="students" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
            <Card>
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Enrolled Students</h3>
                    <p className="text-sm text-gray-500">{enrolledStudents.length} students currently enrolled</p>
                  </div>
                  <Button variant="outline" onClick={() => navigate('/students')}>
                    View All Students
                  </Button>
                </div>

                <div className="grid gap-4">
                  {enrolledStudents.map((student) => (
                    <div key={student.id} className="rounded-3xl border border-gray-200 p-4">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-gray-900">
                            {student.firstName} {student.lastName}
                          </p>
                          <p className="text-xs text-gray-500">
                            {student.group} • {student.curator}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-gray-900">{student.averageScore}%</p>
                          <p className="text-xs text-gray-500">Avg score</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Student Summary</h3>
                  <p className="text-sm text-gray-500">Monitor active progress and attendance for this course.</p>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Average attendance</span>
                    <span>89%</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>On-track students</span>
                    <span>78%</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>At-risk students</span>
                    <span>3</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="schedule" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Schedule</h3>
              <p className="text-gray-600">{course.schedule}</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="materials" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Materials</h3>
              <p className="text-gray-600">No materials have been uploaded for this course yet.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Analytics</h3>
              <p className="text-gray-600">Attendance, engagement and grade analytics will appear here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
