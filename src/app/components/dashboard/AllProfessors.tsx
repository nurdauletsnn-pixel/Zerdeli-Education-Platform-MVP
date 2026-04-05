import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Search, Eye, Edit, UserPlus } from 'lucide-react';
import { Avatar, AvatarFallback } from '../ui/avatar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { mockProfessors } from '../../data/mockData';

export function AllProfessors() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const filteredProfessors = mockProfessors.filter((prof) =>
    `${prof.firstName} ${prof.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
    prof.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const colorVariants = [
    'bg-blue-500',
    'bg-red-500',
    'bg-purple-500',
    'bg-teal-500',
    'bg-orange-500',
  ];

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">All Professors</h1>
          <p className="text-gray-500 mt-1">Manage and view all professors in the system</p>
        </div>
        <Button onClick={() => navigate('/professors/add')}>
          <UserPlus className="w-4 h-4 mr-2" />
          Add Professor
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search professors by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Professors Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Professor</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Subjects</TableHead>
                <TableHead>Groups</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProfessors.map((prof, index) => (
                <TableRow key={prof.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className={`${colorVariants[index % colorVariants.length]} text-white`}>
                          {getInitials(`${prof.firstName} ${prof.lastName}`)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-gray-900">{`${prof.firstName} ${prof.lastName}`}</p>
                        <p className="text-sm text-gray-500">{prof.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{prof.role}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {(prof.subjects || prof.profileSubjects || []).slice(0, 2).map((subject) => (
                        <Badge key={subject} variant="secondary" className="text-xs">
                          {subject}
                        </Badge>
                      ))}
                      {(prof.subjects || prof.profileSubjects || []).length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{(prof.subjects || prof.profileSubjects || []).length - 2}
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {prof.groups.slice(0, 2).map((group) => (
                        <Badge key={group} variant="outline" className="text-xs">
                          {group}
                        </Badge>
                      ))}
                      {prof.groups.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{prof.groups.length - 2}
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={prof.status === 'active' ? 'default' : 'secondary'}>
                      {prof.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigate(`/professors/${prof.id}`)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigate(`/professors/edit/${prof.id}`)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}