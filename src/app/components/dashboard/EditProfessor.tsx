import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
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
import { Card, CardContent } from '../ui/card';
import { Avatar, AvatarFallback } from '../ui/avatar';

export function EditProfessor() {
  const [personalOpen, setPersonalOpen] = useState(true);
  const [academicOpen, setAcademicOpen] = useState(false);
  const [educationalOpen, setEducationalOpen] = useState(false);

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Edit Professor</h1>
          <p className="text-sm text-gray-500 mt-1">Update faculty member information</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">View Profile</Button>
          <Button variant="outline">Back to Professors</Button>
        </div>
      </div>

      {/* Professor Info Card */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <Avatar className="w-16 h-16 bg-blue-500 text-white text-xl font-semibold">
              <AvatarFallback className="bg-blue-500 text-white text-xl">
                SJ
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Dr. Sarah Johnson</h2>
              <p className="text-sm text-gray-500">Employee ID: 256907 • Computer Science</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {/* Personal Information */}
        <Card>
          <CardContent className="p-6">
            <button
              onClick={() => setPersonalOpen(!personalOpen)}
              className="flex items-center justify-between w-full mb-4"
            >
              <h2 className="text-lg font-semibold text-blue-600 flex items-center gap-2">
                <span className="text-blue-600">👤</span>
                Personal Information
              </h2>
              <ChevronDown
                className={`w-5 h-5 text-gray-500 transition-transform ${
                  personalOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {personalOpen && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="title">
                    Title <span className="text-red-500">*</span>
                  </Label>
                  <Select defaultValue="dr">
                    <SelectTrigger id="title">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dr">Dr.</SelectItem>
                      <SelectItem value="prof">Prof.</SelectItem>
                      <SelectItem value="mr">Mr.</SelectItem>
                      <SelectItem value="ms">Ms.</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="firstName">
                    First Name <span className="text-red-500">*</span>
                  </Label>
                  <Input id="firstName" defaultValue="Sarah" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lastName">
                    Last Name <span className="text-red-500">*</span>
                  </Label>
                  <Input id="lastName" defaultValue="Johnson" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="emailAddress">
                    Email Address <span className="text-red-500">*</span>
                  </Label>
                  <Input id="emailAddress" type="email" defaultValue="sjohnson@zerdeli.kz" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phoneNumber">
                    Phone Number <span className="text-red-500">*</span>
                  </Label>
                  <Input id="phoneNumber" defaultValue="+1 (555) 123-4567" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dob">Date of Birth</Label>
                  <Input id="dob" type="date" defaultValue="1985-03-15" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gender">
                    Gender <span className="text-red-500">*</span>
                  </Label>
                  <Select defaultValue="female">
                    <SelectTrigger id="gender">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Textarea
                    id="address"
                    defaultValue="123 University Ave, College Town, CT 06007"
                    className="resize-none"
                    rows={3}
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Academic Information */}
        <Card>
          <CardContent className="p-6">
            <button
              onClick={() => setAcademicOpen(!academicOpen)}
              className="flex items-center justify-between w-full mb-4"
            >
              <h2 className="text-lg font-semibold text-blue-600 flex items-center gap-2">
                <span className="text-blue-600">🎓</span>
                Academic Information
              </h2>
              <ChevronDown
                className={`w-5 h-5 text-gray-500 transition-transform ${
                  academicOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {academicOpen && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="employeeId">
                    Employee ID <span className="text-red-500">*</span>
                  </Label>
                  <Input id="employeeId" defaultValue="256907" />
                  <p className="text-xs text-gray-500">Employee ID cannot be changed</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department">
                    Department <span className="text-red-500">*</span>
                  </Label>
                  <Select defaultValue="cs">
                    <SelectTrigger id="department">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cs">Computer Science</SelectItem>
                      <SelectItem value="math">Mathematics</SelectItem>
                      <SelectItem value="physics">Physics</SelectItem>
                      <SelectItem value="chemistry">Chemistry</SelectItem>
                      <SelectItem value="biology">Biology</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="position">
                    Position <span className="text-red-500">*</span>
                  </Label>
                  <Select defaultValue="professor">
                    <SelectTrigger id="position">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="professor">Professor</SelectItem>
                      <SelectItem value="associate">Associate Professor</SelectItem>
                      <SelectItem value="assistant">Assistant Professor</SelectItem>
                      <SelectItem value="lecturer">Lecturer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="employmentType">
                    Employment Type <span className="text-red-500">*</span>
                  </Label>
                  <Select defaultValue="fulltime">
                    <SelectTrigger id="employmentType">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fulltime">Full-time</SelectItem>
                      <SelectItem value="parttime">Part-time</SelectItem>
                      <SelectItem value="contract">Contract</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="joiningDate">Joining Date</Label>
                  <Input id="joiningDate" type="date" defaultValue="2018-09-01" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="monthlySalary">Monthly Salary</Label>
                  <div className="flex gap-2">
                    <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 rounded-l-md bg-gray-50 text-gray-500">
                      $
                    </span>
                    <Input id="monthlySalary" defaultValue="8850.00" className="rounded-l-none" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="employmentStatus">Employment Status</Label>
                  <Select defaultValue="active">
                    <SelectTrigger id="employmentStatus">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="onleave">On Leave</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="officeHours">Office Hours</Label>
                  <Input id="officeHours" defaultValue="Mon-Wed 2-4 PM, Fri 10-12 PM" />
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Educational Background */}
        <Card>
          <CardContent className="p-6">
            <button
              onClick={() => setEducationalOpen(!educationalOpen)}
              className="flex items-center justify-between w-full mb-4"
            >
              <h2 className="text-lg font-semibold text-blue-600 flex items-center gap-2">
                <span className="text-blue-600">📚</span>
                Educational Background
              </h2>
              <ChevronDown
                className={`w-5 h-5 text-gray-500 transition-transform ${
                  educationalOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {educationalOpen && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="highestDegree">
                    Highest Degree <span className="text-red-500">*</span>
                  </Label>
                  <Select defaultValue="phd">
                    <SelectTrigger id="highestDegree">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="phd">PhD</SelectItem>
                      <SelectItem value="masters">Masters</SelectItem>
                      <SelectItem value="bachelors">Bachelors</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="specialization">Specialization/Field</Label>
                  <Input id="specialization" defaultValue="Artificial Intelligence & Machine Learning" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="university">University/Institution</Label>
                  <Input id="university" defaultValue="Name of university" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="graduationYear">Graduation Year</Label>
                  <Input id="graduationYear" defaultValue="YYYY" />
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-start gap-3">
          <Button>Update Professor</Button>
          <Button variant="outline">Cancel</Button>
        </div>
      </div>
    </div>
  );
}
