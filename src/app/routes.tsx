import { createBrowserRouter, Navigate } from 'react-router';
import { Layout } from './components/Layout';
import { Login } from './components/Login';
import { Dashboard } from './components/dashboard/Dashboard';
import { StudentList } from './components/dashboard/StudentList';
import { StudentProfile } from './components/dashboard/StudentProfile';
import { AddStudent } from './components/dashboard/AddStudent';
import { EditStudent } from './components/dashboard/EditStudent';
import { AllProfessors } from './components/dashboard/AllProfessors';
import { AddProfessor } from './components/dashboard/AddProfessor';
import { EditProfessor } from './components/dashboard/EditProfessor';
import { ProfessorProfile } from './components/dashboard/ProfessorProfile';
import { AllCourses } from './components/dashboard/AllCourses';
import { AddCourse } from './components/dashboard/AddCourse';
import { EditCourse } from './components/dashboard/EditCourse';
import { CourseInfo } from './components/dashboard/CourseInfo';
import { Attendance } from './components/dashboard/Attendance';
import { ScoreInput } from './components/dashboard/ScoreInput';
import { CuratorDashboard } from './components/dashboard/CuratorDashboard';
import { UserProfile } from './components/dashboard/UserProfile';
import { NotFound } from './components/dashboard/NotFound';

// Protected Route Component
function ProtectedRoute({ children, requiredRoles }: { children: React.ReactNode; requiredRoles?: string[] }) {
  const isAuthenticated = !!localStorage.getItem('zerdeli_user');
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (requiredRoles) {
    const user = JSON.parse(localStorage.getItem('zerdeli_user') || '{}');
    if (!requiredRoles.includes(user.role)) {
      return <Navigate to="/" replace />;
    }
  }
  
  return <>{children}</>;
}

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: 'students',
        element: <StudentList />,
      },
      {
        path: 'students/add',
        element: (
          <ProtectedRoute requiredRoles={['admin']}>
            <AddStudent />
          </ProtectedRoute>
        ),
      },
      {
        path: 'students/edit/:id',
        element: (
          <ProtectedRoute requiredRoles={['admin']}>
            <EditStudent />
          </ProtectedRoute>
        ),
      },
      {
        path: 'students/:id',
        element: <StudentProfile />,
      },
      {
        path: 'professors',
        element: <AllProfessors />,
      },
      {
        path: 'professors/add',
        element: (
          <ProtectedRoute requiredRoles={['admin']}>
            <AddProfessor />
          </ProtectedRoute>
        ),
      },
      {
        path: 'professors/edit/:id',
        element: (
          <ProtectedRoute requiredRoles={['admin']}>
            <EditProfessor />
          </ProtectedRoute>
        ),
      },
      {
        path: 'professors/:id',
        element: <ProfessorProfile />,
      },
      {
        path: 'courses',
        element: <AllCourses />,
      },
      {
        path: 'courses/add',
        element: (
          <ProtectedRoute requiredRoles={['admin']}>
            <AddCourse />
          </ProtectedRoute>
        ),
      },
      {
        path: 'courses/edit/:id',
        element: (
          <ProtectedRoute requiredRoles={['admin']}>
            <EditCourse />
          </ProtectedRoute>
        ),
      },
      {
        path: 'courses/:id',
        element: <CourseInfo />,
      },
      {
        path: 'attendance',
        element: (
          <ProtectedRoute requiredRoles={['teacher', 'curator', 'admin']}>
            <Attendance />
          </ProtectedRoute>
        ),
      },
      {
        path: 'scores',
        element: (
          <ProtectedRoute requiredRoles={['teacher', 'curator', 'admin']}>
            <ScoreInput />
          </ProtectedRoute>
        ),
      },
      {
        path: 'curator',
        element: (
          <ProtectedRoute requiredRoles={['curator', 'admin']}>
            <CuratorDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: 'profile',
        element: <UserProfile />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);
