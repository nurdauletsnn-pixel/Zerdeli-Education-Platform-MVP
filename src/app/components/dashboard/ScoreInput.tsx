import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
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
import { Calendar, Save, Download, Plus, History } from 'lucide-react';
import { mockStudents } from '../../data/mockData';
import { Badge } from '../ui/badge';

interface ScoreInput {
  studentId: string;
  score: string;
}

export function ScoreInput() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedGroup, setSelectedGroup] = useState('all');
  const [selectedSubject, setSelectedSubject] = useState('Mathematics');
  const [assessmentType, setAssessmentType] = useState<'quiz' | 'homework' | 'exam' | 'project'>(
    'quiz'
  );
  const [maxScore, setMaxScore] = useState('100');
  const [scores, setScores] = useState<Record<string, string>>({});
  const [hasChanges, setHasChanges] = useState(false);

  const groups = Array.from(new Set(mockStudents.map((s) => s.group)));
  const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'];

  const filteredStudents = mockStudents.filter(
    (student) => selectedGroup === 'all' || student.group === selectedGroup
  );

  const handleScoreChange = (studentId: string, value: string) => {
    // Only allow numbers
    if (value === '' || /^\d+$/.test(value)) {
      setScores((prev) => ({ ...prev, [studentId]: value }));
      setHasChanges(true);
    }
  };

  const handleSave = () => {
    // In a real app, this would save to the backend
    const filledScores = Object.entries(scores).filter(([_, score]) => score !== '');
    if (filledScores.length === 0) {
      alert('Please enter at least one score before saving.');
      return;
    }
    alert(`Saved ${filledScores.length} scores successfully!`);
    setHasChanges(false);
  };

  const getScoreColor = (score: string, max: string) => {
    if (!score || !max) return 'text-gray-900';
    const percentage = (parseInt(score) / parseInt(max)) * 100;
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const calculateStats = () => {
    const validScores = Object.values(scores)
      .filter((s) => s !== '')
      .map((s) => parseInt(s));

    if (validScores.length === 0) {
      return { entered: 0, average: 0, highest: 0, lowest: 0 };
    }

    return {
      entered: validScores.length,
      average: Math.round(validScores.reduce((a, b) => a + b, 0) / validScores.length),
      highest: Math.max(...validScores),
      lowest: Math.min(...validScores),
    };
  };

  const stats = calculateStats();

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Score Input</h1>
          <p className="text-gray-500 mt-1">Enter and manage student assessment scores</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <History className="w-4 h-4 mr-2" />
            View History
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          {hasChanges && (
            <Button onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              Save Scores
            </Button>
          )}
        </div>
      </div>

      {/* Assessment Configuration */}
      <Card>
        <CardHeader>
          <CardTitle>Assessment Details</CardTitle>
          <CardDescription>Configure the assessment information</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {/* Date */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Group */}
            <div>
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

            {/* Subject */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Subject</label>
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger>
                  <SelectValue placeholder="Select subject" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((subject) => (
                    <SelectItem key={subject} value={subject}>
                      {subject}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Assessment Type */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Type</label>
              <Select
                value={assessmentType}
                onValueChange={(value) =>
                  setAssessmentType(value as 'quiz' | 'homework' | 'exam' | 'project')
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="quiz">Quiz</SelectItem>
                  <SelectItem value="homework">Homework</SelectItem>
                  <SelectItem value="exam">Exam</SelectItem>
                  <SelectItem value="project">Project</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Max Score */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Max Score</label>
              <Input
                type="number"
                value={maxScore}
                onChange={(e) => setMaxScore(e.target.value)}
                placeholder="100"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Scores Entered</p>
            <p className="text-2xl font-semibold mt-1">
              {stats.entered} / {filteredStudents.length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Average</p>
            <p className="text-2xl font-semibold mt-1">
              {stats.entered > 0 ? stats.average : '-'}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Highest</p>
            <p className="text-2xl font-semibold mt-1 text-green-600">
              {stats.entered > 0 ? stats.highest : '-'}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Lowest</p>
            <p className="text-2xl font-semibold mt-1 text-red-600">
              {stats.entered > 0 ? stats.lowest : '-'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Score Input Table */}
      <Card>
        <CardHeader>
          <CardTitle>Enter Scores</CardTitle>
          <CardDescription>
            Enter scores for {selectedSubject} - {assessmentType} (Max: {maxScore})
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Group</TableHead>
                  <TableHead>Score (out of {maxScore})</TableHead>
                  <TableHead>Percentage</TableHead>
                  <TableHead>Recent Average</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student) => {
                  const currentScore = scores[student.id] || '';
                  const percentage =
                    currentScore && maxScore
                      ? Math.round((parseInt(currentScore) / parseInt(maxScore)) * 100)
                      : null;

                  return (
                    <TableRow key={student.id} className="hover:bg-gray-50">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-blue-600">
                              {student.name
                                .split(' ')
                                .map((n) => n[0])
                                .join('')}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{student.name}</p>
                            <p className="text-sm text-gray-500">{student.id}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="font-medium">{student.group}</span>
                      </TableCell>
                      <TableCell>
                        <Input
                          type="text"
                          value={currentScore}
                          onChange={(e) => handleScoreChange(student.id, e.target.value)}
                          placeholder="0"
                          className={`w-24 ${getScoreColor(currentScore, maxScore)}`}
                        />
                      </TableCell>
                      <TableCell>
                        {percentage !== null ? (
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-2 w-24">
                              <div
                                className={`h-2 rounded-full ${
                                  percentage >= 80
                                    ? 'bg-green-500'
                                    : percentage >= 60
                                    ? 'bg-yellow-500'
                                    : 'bg-red-500'
                                }`}
                                style={{ width: `${Math.min(percentage, 100)}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium">{percentage}%</span>
                          </div>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <span className="font-medium">{student.averageScore}</span>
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
                You have unsaved scores. Click "Save Scores" to record these assessments.
              </p>
              <Button onClick={handleSave}>Save Scores</Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Tips */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Tips</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-0.5">•</span>
              <span>Enter scores directly in the table. Only numeric values are accepted.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-0.5">•</span>
              <span>
                Scores are automatically color-coded: Green (≥80%), Yellow (60-79%), Red (&lt;60%)
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-0.5">•</span>
              <span>You can leave scores blank for absent students or incomplete assessments.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-0.5">•</span>
              <span>Recent average shows the student's overall performance for comparison.</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
