import { useState } from 'react';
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
import { Checkbox } from '../ui/checkbox';

export function AddCourse() {
  const [courseClosing, setCourseClosing] = useState('online');

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Add New Course</h1>
          <p className="text-sm text-gray-500 mt-1">
            Create a new course for the academic curriculum
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Help</Button>
          <Button variant="outline">Back to Courses</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Basic Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="courseCode">
                    Course Code <span className="text-red-500">*</span>
                  </Label>
                  <Input id="courseCode" placeholder="e.g. CS101" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="courseName">
                    Course Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="courseName"
                    placeholder="e.g. Introduction to Computer Science"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department">
                    Department <span className="text-red-500">*</span>
                  </Label>
                  <Select>
                    <SelectTrigger id="department">
                      <SelectValue placeholder="Select Department" />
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
                  <Label htmlFor="professor">
                    Professor <span className="text-red-500">*</span>
                  </Label>
                  <Select>
                    <SelectTrigger id="professor">
                      <SelectValue placeholder="Select Professor" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="prof1">Dr. John Smith</SelectItem>
                      <SelectItem value="prof2">Dr. Sarah Johnson</SelectItem>
                      <SelectItem value="prof3">Dr. Emily Chen</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="description">Course Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Enter detailed course description..."
                    className="resize-none"
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="credits">
                    Credits <span className="text-red-500">*</span>
                  </Label>
                  <Input id="credits" type="number" placeholder="3" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duration">
                    Duration (weeks) <span className="text-red-500">*</span>
                  </Label>
                  <Input id="duration" type="number" placeholder="16" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="maxStudents">Max Students</Label>
                  <Input id="maxStudents" type="number" placeholder="30" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="prerequisites">Prerequisites</Label>
                  <Input
                    id="prerequisites"
                    placeholder="e.g. MATH101, CS100 (comma separated)"
                  />
                  <p className="text-xs text-gray-500">
                    Enter prerequisite course codes separated by commas
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Schedule Information */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Schedule Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="semester">
                    Semester <span className="text-red-500">*</span>
                  </Label>
                  <Select>
                    <SelectTrigger id="semester">
                      <SelectValue placeholder="Select Semester" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fall2025">Fall 2025</SelectItem>
                      <SelectItem value="spring2026">Spring 2026</SelectItem>
                      <SelectItem value="summer2026">Summer 2026</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="courseType">
                    Course Type <span className="text-red-500">*</span>
                  </Label>
                  <Select>
                    <SelectTrigger id="courseType">
                      <SelectValue placeholder="Select Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="core">Core Course</SelectItem>
                      <SelectItem value="elective">Elective</SelectItem>
                      <SelectItem value="lab">Lab</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label>Class Days</Label>
                  <div className="flex gap-4 mt-2">
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(
                      (day) => (
                        <div key={day} className="flex items-center space-x-2">
                          <Checkbox id={day.toLowerCase()} />
                          <label
                            htmlFor={day.toLowerCase()}
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            {day}
                          </label>
                        </div>
                      )
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="startTime">
                    Start Time <span className="text-red-500">*</span>
                  </Label>
                  <Input id="startTime" type="time" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="endTime">
                    End Time <span className="text-red-500">*</span>
                  </Label>
                  <Input id="endTime" type="time" />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="classroom">Classroom/Location</Label>
                  <Input id="classroom" placeholder="e.g. Building A, Room 101" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-start gap-3">
            <Button>Create Course</Button>
            <Button variant="outline">Cancel</Button>
            <Button variant="outline" className="text-yellow-600 border-yellow-600">
              Reset Form
            </Button>
            <Button variant="outline">Save as Draft</Button>
          </div>
        </div>

        {/* Right Column - Image and Settings */}
        <div className="space-y-6">
          {/* Course Image */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Course Image
              </h2>

              <div className="space-y-4">
                <div className="w-full h-32 bg-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-2xl font-semibold">Upload</span>
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    Surface default
                  </Button>
                  <span className="text-xs text-gray-500">
                    No file chosen, not open option
                  </span>
                </div>
                <p className="text-xs text-gray-500">
                  Recommended size 1536 (Recommended) 350x250px
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Course Settings */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Course Settings
              </h2>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select defaultValue="active">
                    <SelectTrigger id="status">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="enrollmentType">Enrollment Type</Label>
                  <Select defaultValue="open">
                    <SelectTrigger id="enrollmentType">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="open">Open Enrollment</SelectItem>
                      <SelectItem value="restricted">Restricted</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Course Closing</Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <input
                        type="radio"
                        id="online"
                        name="courseClosing"
                        checked={courseClosing === 'online'}
                        onChange={() => setCourseClosing('online')}
                        className="w-4 h-4"
                      />
                      <label htmlFor="online" className="text-sm">
                        Available Online
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="radio"
                        id="offline"
                        name="courseClosing"
                        checked={courseClosing === 'offline'}
                        onChange={() => setCourseClosing('offline')}
                        className="w-4 h-4"
                      />
                      <label htmlFor="offline" className="text-sm">
                        On-Campus Offline
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="radio"
                        id="recorded"
                        name="courseClosing"
                        checked={courseClosing === 'recorded'}
                        onChange={() => setCourseClosing('recorded')}
                        className="w-4 h-4"
                      />
                      <label htmlFor="recorded" className="text-sm">
                        Recorded Lectures Available
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Fee Structure */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Fee Structure
              </h2>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="courseFee">Course Fee ($)</Label>
                  <Input id="courseFee" placeholder="0.00" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="labFee">Lab Fee ($)</Label>
                  <Input id="labFee" placeholder="0.00" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="materialFee">Material Fee ($)</Label>
                  <Input id="materialFee" placeholder="0.00" />
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">
                      Total Course Fee
                    </span>
                    <span className="text-2xl font-semibold text-blue-600">$0.00</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    This fee will not be charged
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
