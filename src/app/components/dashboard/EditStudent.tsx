import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, Upload, User, Trash2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Checkbox } from '../ui/checkbox';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../ui/alert-dialog';

export function EditStudent() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(['Математика', 'Физика', 'Информатика']);
  const [selectedCourses, setSelectedCourses] = useState<string[]>(['Математика. Подготовка к ЕНТ', 'Физика. Углубленный курс']);

  const profileSubjects = [
    'Математика',
    'Физика',
    'Информатика',
    'Химия',
    'Биология',
    'История',
    'География',
    'Литература',
  ];

  const availableCourses = [
    'Математика. Подготовка к ЕНТ',
    'Физика. Углубленный курс',
    'Органическая химия',
    'Клеточная биология',
    'Английский язык для ЕНТ',
    'История Казахстана',
  ];

  const handleSubjectToggle = (subject: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(subject) ? prev.filter((s) => s !== subject) : [...prev, subject]
    );
  };

  const handleCourseToggle = (course: string) => {
    setSelectedCourses((prev) =>
      prev.includes(course) ? prev.filter((c) => c !== course) : [...prev, course]
    );
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Update student');
    navigate(`/students/${id}`);
  };

  const handleDelete = () => {
    console.log('Delete student');
    navigate('/students');
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/students')}
            className="text-gray-600"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Edit Student - Айгерім Бекова</h1>
            <p className="text-gray-600 mt-1">Student ID: STU001 | Computer Science Department</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => navigate(`/students/${id}`)}>
            View Profile
          </Button>
        </div>
      </div>

      <form onSubmit={handleUpdate}>
        {/* Personal Information */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Personal Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* First Name */}
              <div className="space-y-2">
                <Label htmlFor="firstName">
                  First Name <span className="text-red-500">*</span>
                </Label>
                <Input id="firstName" required defaultValue="Айгерім" />
              </div>

              {/* Last Name */}
              <div className="space-y-2">
                <Label htmlFor="lastName">
                  Last Name <span className="text-red-500">*</span>
                </Label>
                <Input id="lastName" required defaultValue="Бекова" />
              </div>

              {/* IIN */}
              <div className="space-y-2">
                <Label htmlFor="iin">
                  ИИН (12 цифр) <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="iin"
                  required
                  maxLength={12}
                  pattern="[0-9]{12}"
                  defaultValue="041205400123"
                />
              </div>

              {/* Date of Birth */}
              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">
                  Date of Birth <span className="text-red-500">*</span>
                </Label>
                <Input id="dateOfBirth" type="date" required defaultValue="2004-12-05" />
              </div>

              {/* Gender */}
              <div className="space-y-2">
                <Label>
                  Gender <span className="text-red-500">*</span>
                </Label>
                <RadioGroup defaultValue="female" className="flex gap-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="male" id="male" />
                    <Label htmlFor="male" className="font-normal cursor-pointer">
                      Male
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="female" id="female" />
                    <Label htmlFor="female" className="font-normal cursor-pointer">
                      Female
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <Label htmlFor="phone">
                  Phone <span className="text-red-500">*</span>
                </Label>
                <Input id="phone" type="tel" required defaultValue="+7 701 234 5678" />
              </div>

              {/* Address */}
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="address">
                  Address <span className="text-red-500">*</span>
                </Label>
                <Input id="address" required defaultValue="г. Алматы, мкр. Алатау, д. 12, кв. 45" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Parent Information */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Parent Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Parent Name */}
              <div className="space-y-2">
                <Label htmlFor="parentName">
                  Parent Full Name <span className="text-red-500">*</span>
                </Label>
                <Input id="parentName" required defaultValue="Бекова Гүлжан" />
              </div>

              {/* Parent Phone */}
              <div className="space-y-2">
                <Label htmlFor="parentPhone">
                  Parent Phone <span className="text-red-500">*</span>
                </Label>
                <Input id="parentPhone" type="tel" required defaultValue="+7 701 234 5679" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Academic Information */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Academic Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Profile Subjects */}
              <div className="space-y-2">
                <Label>
                  Profile Subjects (for UNT) <span className="text-red-500">*</span>
                </Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 bg-gray-50 rounded-lg">
                  {profileSubjects.map((subject) => (
                    <div key={subject} className="flex items-center space-x-2">
                      <Checkbox
                        id={`subject-${subject}`}
                        checked={selectedSubjects.includes(subject)}
                        onCheckedChange={() => handleSubjectToggle(subject)}
                      />
                      <Label
                        htmlFor={`subject-${subject}`}
                        className="font-normal cursor-pointer"
                      >
                        {subject}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Courses */}
              <div className="space-y-2">
                <Label>
                  Courses <span className="text-red-500">*</span>
                </Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-4 bg-gray-50 rounded-lg">
                  {availableCourses.map((course) => (
                    <div key={course} className="flex items-center space-x-2">
                      <Checkbox
                        id={`course-${course}`}
                        checked={selectedCourses.includes(course)}
                        onCheckedChange={() => handleCourseToggle(course)}
                      />
                      <Label htmlFor={`course-${course}`} className="font-normal cursor-pointer">
                        {course}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Group, Curator, Status */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="group">Group</Label>
                  <Select defaultValue="math-a1">
                    <SelectTrigger id="group">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="math-a1">Math-A1</SelectItem>
                      <SelectItem value="math-a2">Math-A2</SelectItem>
                      <SelectItem value="physics-b2">Physics-B2</SelectItem>
                      <SelectItem value="physics-b3">Physics-B3</SelectItem>
                      <SelectItem value="chemistry-c1">Chemistry-C1</SelectItem>
                      <SelectItem value="biology-d1">Biology-D1</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="curator">Curator</Label>
                  <Select defaultValue="cur001">
                    <SelectTrigger id="curator">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cur001">Сауле Әміров</SelectItem>
                      <SelectItem value="cur002">Алмас Сейітов</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select defaultValue="active">
                    <SelectTrigger id="status">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="frozen">Frozen</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Account Information */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Account Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="email">
                  Email <span className="text-red-500">*</span>
                </Label>
                <Input id="email" type="email" required defaultValue="aigerim.bekova@example.kz" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password (leave blank to keep current)</Label>
                <Input id="password" type="password" placeholder="••••••••" />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="photo">Upload Photo</Label>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                    <User className="w-8 h-8 text-gray-400" />
                  </div>
                  <div className="flex-1">
                    <Button type="button" variant="outline" className="w-full md:w-auto">
                      <Upload className="w-4 h-4 mr-2" />
                      Change Photo
                    </Button>
                    <p className="text-xs text-gray-500 mt-2">
                      Accepted formats: JPG, PNG, GIF (Max 5MB)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button type="button" variant="destructive">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Account
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the student account
                  and remove all data from our servers.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={() => navigate('/students')}>
              Cancel
            </Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
              Update Information
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
