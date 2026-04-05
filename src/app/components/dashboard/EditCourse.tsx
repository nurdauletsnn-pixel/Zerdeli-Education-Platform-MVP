import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Checkbox } from '../ui/checkbox';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { Alert, AlertDescription } from '../ui/alert';
import { Save, X, RotateCcw, Trash2, AlertCircle, Calendar } from 'lucide-react';
import { mockCourses, mockProfessors, Course } from '../../data/mockData';

export function EditCourse() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    code: '',
    name: '',
    description: '',
    department: '',
    professor: '',
    credits: 0,
    duration: 0,
    maxStudents: 0,
    semester: '',
    type: '',
    schedule: '',
    status: 'active' as 'active' | 'inactive' | 'full',
    startDate: '',
    endDate: '',
  });

  useEffect(() => {
    if (id) {
      const foundCourse = mockCourses.find((c) => c.id === id);
      if (foundCourse) {
        setCourse(foundCourse);
        setFormData({
          code: foundCourse.code,
          name: foundCourse.name,
          description: foundCourse.description,
          department: foundCourse.department,
          professor: foundCourse.professor,
          credits: foundCourse.credits,
          duration: foundCourse.duration,
          maxStudents: foundCourse.maxStudents,
          semester: foundCourse.semester,
          type: foundCourse.type,
          schedule: foundCourse.schedule,
          status: foundCourse.status,
          startDate: foundCourse.startDate,
          endDate: foundCourse.endDate,
        });
      }
    }
    setLoading(false);
  }, [id]);

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSaving(false);
    navigate('/courses');
  };

  const handleReset = () => {
    if (course) {
      setFormData({
        code: course.code,
        name: course.name,
        description: course.description,
        department: course.department,
        professor: course.professor,
        credits: course.credits,
        duration: course.duration,
        maxStudents: course.maxStudents,
        semester: course.semester,
        type: course.type,
        schedule: course.schedule,
        status: course.status,
        startDate: course.startDate,
        endDate: course.endDate,
      });
    }
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this course? This action cannot be undone.')) {
      navigate('/courses');
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="h-72 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="p-6">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Course not found. <Button variant="link" onClick={() => navigate('/courses')}>Back to Courses</Button>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const enrollmentPercentage = course.maxStudents > 0 ? (course.enrolledStudents / course.maxStudents) * 100 : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900">Edit Course</h1>
            <p className="text-sm text-gray-500 mt-1">
              Modify course details for {course.code} - {course.name}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => navigate(`/courses/${course.id}?tab=overview`)}>
              Preview
            </Button>
            <Button variant="outline" onClick={() => navigate(`/courses/${course.id}`)}>
              View Course Info
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900">Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="code">Course Code <span className="text-red-500">*</span></Label>
                    <Input id="code" value={formData.code} onChange={(e) => handleInputChange('code', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="name">Course Name <span className="text-red-500">*</span></Label>
                    <Input id="name" value={formData.name} onChange={(e) => handleInputChange('name', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="department">Department <span className="text-red-500">*</span></Label>
                    <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Математика">Математика</SelectItem>
                        <SelectItem value="Физика">Физика</SelectItem>
                        <SelectItem value="Химия">Химия</SelectItem>
                        <SelectItem value="Биология">Биология</SelectItem>
                        <SelectItem value="История">История</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="professor">Professor <span className="text-red-500">*</span></Label>
                    <Select value={formData.professor} onValueChange={(value) => handleInputChange('professor', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {mockProfessors.filter((p) => p.role === 'teacher').map((prof) => (
                          <SelectItem key={prof.id} value={prof.id}>
                            {prof.firstName} {prof.lastName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="description">Course Description</Label>
                    <Textarea id="description" value={formData.description} onChange={(e) => handleInputChange('description', e.target.value)} rows={5} className="resize-none" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="credits">Credits <span className="text-red-500">*</span></Label>
                    <Input id="credits" type="number" value={formData.credits} onChange={(e) => handleInputChange('credits', Number(e.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration (weeks) <span className="text-red-500">*</span></Label>
                    <Input id="duration" type="number" value={formData.duration} onChange={(e) => handleInputChange('duration', Number(e.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maxStudents">Max Students</Label>
                    <Input id="maxStudents" type="number" value={formData.maxStudents} onChange={(e) => handleInputChange('maxStudents', Number(e.target.value))} />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="prerequisites">Prerequisites</Label>
                    <Input id="prerequisites" placeholder="MATH101, CS100" />
                    <p className="text-xs text-gray-500">Enter prerequisite course codes separated by commas</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900">Schedule Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="semester">Semester <span className="text-red-500">*</span></Label>
                    <Select value={formData.semester} onValueChange={(value) => handleInputChange('semester', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Весна 2025">Весна 2025</SelectItem>
                        <SelectItem value="Осень 2025">Осень 2025</SelectItem>
                        <SelectItem value="Лето 2025">Лето 2025</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type">Course Type <span className="text-red-500">*</span></Label>
                    <Select value={formData.type} onValueChange={(value) => handleInputChange('type', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Основной курс">Основной курс</SelectItem>
                        <SelectItem value="Электив">Электив</SelectItem>
                        <SelectItem value="Лабораторный">Лабораторный</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="startDate">Start Date</Label>
                    <Input id="startDate" type="date" value={formData.startDate} onChange={(e) => handleInputChange('startDate', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endDate">End Date</Label>
                    <Input id="endDate" type="date" value={formData.endDate} onChange={(e) => handleInputChange('endDate', e.target.value)} />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="schedule">Schedule</Label>
                    <Input id="schedule" value={formData.schedule} onChange={(e) => handleInputChange('schedule', e.target.value)} placeholder="Пн, Ср, Пт - 10:00 AM" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900">Current Enrollment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Enrolled Students</span>
                    <span className="text-sm font-semibold text-gray-900">{course.enrolledStudents} / {course.maxStudents}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-green-500 h-3 rounded-full" style={{ width: `${enrollmentPercentage}%` }} />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{course.enrolledStudents}</div>
                    <div className="text-sm text-blue-600">Enrolled</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{course.maxStudents - course.enrolledStudents}</div>
                    <div className="text-sm text-green-600">Available</div>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">{course.status === 'full' ? 'Full' : 'Open'}</div>
                    <div className="text-sm text-orange-600">Status</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900">Course Image</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="h-44 rounded-3xl overflow-hidden bg-slate-100">
                  <img src="https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=800&q=80" alt="Course" className="h-full w-full object-cover" />
                </div>
                <Button variant="outline" size="sm" className="w-full">Change Image</Button>
                <p className="text-xs text-gray-500">Recommended size: 800x500px</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900">Course Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="maxStudents">Maximum Students</Label>
                  <Input id="maxStudents" type="number" value={formData.maxStudents} onChange={(e) => handleInputChange('maxStudents', Number(e.target.value))} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Course Status</Label>
                  <Select value={formData.status} onValueChange={(value: 'active' | 'inactive' | 'full') => handleInputChange('status', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="full">Full</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Separator />
                <div className="space-y-2 text-sm text-gray-600">
                  <p className="font-medium text-gray-900">Enrollment Type</p>
                  <Badge variant="outline">Open Enrollment</Badge>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Checkbox id="availableOnline" defaultChecked />
                      <label htmlFor="availableOnline" className="text-sm text-gray-700">Available Online</label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="certificateOffered" defaultChecked />
                      <label htmlFor="certificateOffered" className="text-sm text-gray-700">Certificate Offered</label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="recordedLectures" />
                      <label htmlFor="recordedLectures" className="text-sm text-gray-700">Recorded Lectures Available</label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900">Fee Structure</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Course Fee</span>
                    <span className="font-semibold">$1,200</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Lab Fee</span>
                    <span className="font-semibold">$150</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Material Fee</span>
                    <span className="font-semibold">$50</span>
                  </div>
                </div>
                <div className="border-t border-gray-200 pt-3 flex justify-between font-semibold text-gray-900">
                  <span>Total</span>
                  <span>$1,400</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900">Course History</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-gray-600">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Last modified</p>
                    <p>3 days ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-600">
                    <span className="text-xs">DR</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Modified by</p>
                    <p>Dr. Robert Smith</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-600">
                    <span className="text-xs">ID</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Course ID</p>
                    <p>{course.id}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-8 bg-white border-t border-gray-200 px-6 py-4 rounded-lg">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <AlertCircle className="w-4 h-4" />
              <span>Changes will be saved to the course database</span>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" onClick={() => navigate('/courses')} className="flex items-center gap-2">
                <X className="w-4 h-4" />
                Cancel
              </Button>
              <Button variant="outline" onClick={handleReset} className="flex items-center gap-2">
                <RotateCcw className="w-4 h-4" />
                Reset
              </Button>
              <Button variant="destructive" onClick={handleDelete} className="flex items-center gap-2">
                <Trash2 className="w-4 h-4" />
                Delete
              </Button>
              <Button onClick={handleSave} disabled={saving} className="flex items-center gap-2">
                <Save className="w-4 h-4" />
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
