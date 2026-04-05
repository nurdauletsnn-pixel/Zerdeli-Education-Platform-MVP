import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { Calendar, Save, Download, CheckCircle, XCircle, Clock } from 'lucide-react';
import { mockStudents } from '../../data/mockData';

export function Attendance() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedGroup, setSelectedGroup] = useState('all');
  const [attendance, setAttendance] = useState<Record<string, 'present' | 'absent' | 'late'>>(
    () => {
      const initial: Record<string, 'present' | 'absent' | 'late'> = {};
      mockStudents.forEach((student) => {
        initial[student.id] = 'present';
      });
      return initial;
    }
  );
  const [hasChanges, setHasChanges] = useState(false);

  const groups = Array.from(new Set(mockStudents.map((s) => s.group)));

  const filteredStudents = mockStudents.filter(
    (student) => selectedGroup === 'all' || student.group === selectedGroup
  );

  const toggleAttendance = (studentId: string) => {
    setAttendance((prev) => {
      const current = prev[studentId];
      const next = current === 'present' ? 'absent' : current === 'absent' ? 'late' : 'present';
      setHasChanges(true);
      return { ...prev, [studentId]: next };
    });
  };

  const handleSave = () => {
    // In a real app, this would save to the backend
    alert('Attendance saved successfully!');
    setHasChanges(false);
  };

  const getAttendanceIcon = (status: 'present' | 'absent' | 'late') => {
    switch (status) {
      case 'present':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'absent':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'late':
        return <Clock className="w-5 h-5 text-yellow-500" />;
    }
  };

  const stats = {
    total: filteredStudents.length,
    present: Object.values(attendance).filter(
      (status, index) => status === 'present' && filteredStudents[index]
    ).length,
    absent: Object.values(attendance).filter(
      (status, index) => status === 'absent' && filteredStudents[index]
    ).length,
    late: Object.values(attendance).filter(
      (status, index) => status === 'late' && filteredStudents[index]
    ).length,
  };

  const attendanceRate = filteredStudents.length > 0
    ? Math.round(
        ((stats.present + stats.late) / filteredStudents.length) * 100
      )
    : 0;

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Attendance</h1>
          <p className="text-gray-500 mt-1">Track student attendance with one-click marking</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          {hasChanges && (
            <Button onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          )}
        </div>
      </div>

      {/* Controls */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Date Selector */}
            <div className="flex-1">
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                <Calendar className="w-4 h-4 inline mr-2" />
                Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Group Filter */}
            <div className="flex-1">
              <label className="text-sm font-medium text-gray-700 mb-2 block">Group</label>
              <Select value={selectedGroup} onValueChange={setSelectedGroup}>
                <SelectTrigger>
                  <SelectValue placeholder="Select group" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Groups</SelectItem>
                  {groups.map((group) => (
                    <SelectItem key={group} value={group}>
                      {group}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Total Students</p>
            <p className="text-2xl font-semibold mt-1">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Present</p>
            <p className="text-2xl font-semibold mt-1 text-green-600">{stats.present}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Absent</p>
            <p className="text-2xl font-semibold mt-1 text-red-600">{stats.absent}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Late</p>
            <p className="text-2xl font-semibold mt-1 text-yellow-600">{stats.late}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Attendance Rate</p>
            <p className="text-2xl font-semibold mt-1">{attendanceRate}%</p>
          </CardContent>
        </Card>
      </div>

      {/* Attendance Table */}
      <Card>
        <CardHeader>
          <CardTitle>Mark Attendance</CardTitle>
          <CardDescription>
            Click on a student's status to cycle between Present → Absent → Late
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Group</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Quick Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student) => {
                  const status = attendance[student.id];
                  const studentName = `${student.firstName} ${student.lastName}`;
                  return (
                    <TableRow key={student.id} className="hover:bg-gray-50">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-blue-600">
                              {studentName
                                .split(' ')
                                .map((n) => n[0])
                                .join('')}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{studentName}</p>
                            <p className="text-sm text-gray-500">{student.id}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="font-medium">{student.group}</span>
                      </TableCell>
                      <TableCell>
                        <button
                          onClick={() => toggleAttendance(student.id)}
                          className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          {getAttendanceIcon(status)}
                          <span className="font-medium capitalize">{status}</span>
                        </button>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setAttendance((prev) => ({ ...prev, [student.id]: 'present' }));
                              setHasChanges(true);
                            }}
                            className="text-green-600 hover:text-green-700 hover:bg-green-50"
                          >
                            Present
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setAttendance((prev) => ({ ...prev, [student.id]: 'absent' }));
                              setHasChanges(true);
                            }}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            Absent
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setAttendance((prev) => ({ ...prev, [student.id]: 'late' }));
                              setHasChanges(true);
                            }}
                            className="text-yellow-600 hover:text-yellow-700 hover:bg-yellow-50"
                          >
                            Late
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          {hasChanges && (
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-between">
              <p className="text-sm text-blue-700">
                You have unsaved changes. Click "Save Changes" to record this attendance.
              </p>
              <Button onClick={handleSave}>Save Changes</Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
