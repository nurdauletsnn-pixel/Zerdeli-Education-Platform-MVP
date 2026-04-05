import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Search, Mail, Eye, Edit } from 'lucide-react';
import { mockStudents } from '../../data/mockData';
import { Avatar, AvatarFallback } from '../ui/avatar';

export function StudentList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [yearFilter, setYearFilter] = useState('all');
  const navigate = useNavigate();

  const filteredStudents = mockStudents.filter((student) => {
    const matchesSearch =
      `${student.firstName} ${student.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSearch;
  });

  // Create student cards with different colors
  const colorVariants = [
    'bg-purple-500',
    'bg-pink-500',
    'bg-teal-500',
    'bg-orange-500',
    'bg-blue-500',
    'bg-red-500',
    'bg-green-500',
    'bg-indigo-500',
  ];

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">All Students</h1>
        </div>
        <Button onClick={() => navigate('/students/add')}>
          Add New Student
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="search"
            placeholder="Search students..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Department Filter */}
        <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="All Departments" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Departments</SelectItem>
            <SelectItem value="cs">Computer Science</SelectItem>
            <SelectItem value="math">Mathematics</SelectItem>
            <SelectItem value="physics">Physics</SelectItem>
          </SelectContent>
        </Select>

        {/* Year Filter */}
        <Select value={yearFilter} onValueChange={setYearFilter}>
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="All Years" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Years</SelectItem>
            <SelectItem value="1">Year 1</SelectItem>
            <SelectItem value="2">Year 2</SelectItem>
            <SelectItem value="3">Year 3</SelectItem>
            <SelectItem value="4">Year 4</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Student Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredStudents.map((student, index) => {
          const colorClass = colorVariants[index % colorVariants.length];
          const initials = getInitials(`${student.firstName} ${student.lastName}`);

          return (
            <Card key={student.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                {/* Avatar Section */}
                <div className="flex flex-col items-center pt-8 pb-4">
                  <Avatar className={`w-24 h-24 ${colorClass} text-white text-2xl font-semibold`}>
                    <AvatarFallback className={`${colorClass} text-white text-2xl`}>
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="mt-4 font-semibold text-gray-900">{`${student.firstName} ${student.lastName}`}</h3>
                  <p className="text-sm text-gray-500">{student.group}</p>
                  <p className="text-xs text-gray-400 mt-1">Age {20 + (index % 8)} Years</p>
                </div>

                {/* Buttons */}
                <div className="flex border-t border-gray-200">
                  <button
                    onClick={() => navigate(`/students/${student.id}`)}
                    className="flex-1 flex items-center justify-center gap-2 py-3 text-sm text-blue-600 hover:bg-gray-50 transition-colors border-r border-gray-200"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View</span>
                  </button>
                  <button
                    onClick={() => navigate(`/students/edit/${student.id}`)}
                    className="flex-1 flex items-center justify-center gap-2 py-3 text-sm text-blue-600 hover:bg-gray-50 transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                    <span>Edit</span>
                  </button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-2 mt-8">
        <Button variant="ghost" size="sm" disabled>
          Previous
        </Button>
        <Button variant="default" size="sm">
          1
        </Button>
        <Button variant="ghost" size="sm">
          2
        </Button>
        <Button variant="ghost" size="sm">
          Next
        </Button>
      </div>
    </div>
  );
}