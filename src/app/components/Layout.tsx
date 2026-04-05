import { Link, Outlet, useLocation, useNavigate } from 'react-router';
import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  FileText,
  AlertCircle,
  Search,
  Bell,
  Settings,
  LogOut,
  User,
  Menu,
  Plus,
  ChevronDown,
  UserPlus,
  BookOpen,
  UserCog,
  Calendar,
  X,
  HelpCircle,
  GraduationCap,
  BookMarked,
  Library,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Badge } from './ui/badge';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from './ui/breadcrumb';
import { Avatar, AvatarFallback } from './ui/avatar';
import { useAuth } from '../contexts/AuthContext';

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [professorsOpen, setProfessorsOpen] = useState(false);
  const [studentsOpen, setStudentsOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Check user permissions
  const isAdmin = user?.role === 'admin';
  const isDirector = user?.role === 'director';
  const isTeacher = user?.role === 'teacher';
  const isCurator = user?.role === 'curator';
  const isStudent = user?.role === 'student';

  // Roles that can see full management
  const canManage = isAdmin || isDirector;

  // Main Navigation - available to all
  const mainNavigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'My Profile', href: '/profile', icon: User },
  ];

  // Curator Dashboard - only for curators and admins
  const curatorNavigation = (isCurator || isAdmin) ? [
    { name: 'Curator Dashboard', href: '/curator', icon: ClipboardCheck },
  ] : [];

  // Academic Navigation - role-based
  const academicNavigation = [];

  if (canManage) {
    // Students section
    academicNavigation.push({
      name: 'Students',
      href: '/students',
      icon: Users,
      submenu: [
        { name: 'All Students', href: '/students' },
        { name: 'Add Student', href: '/students/add' },
      ]
    });

    // Staff/Professors section
    academicNavigation.push({
      name: 'Staff',
      href: '/professors',
      icon: GraduationCap,
      submenu: [
        { name: 'All Professors', href: '/professors' },
        { name: 'Add Professor', href: '/professors/add' },
      ]
    });

    // Courses section
    academicNavigation.push({
      name: 'Courses',
      href: '/courses',
      icon: BookMarked,
      submenu: [
        { name: 'All Courses', href: '/courses' },
        { name: 'Add Course', href: '/courses/add' },
      ]
    });
  } else if (isTeacher) {
    // Teachers can only see their courses
    academicNavigation.push({
      name: 'My Courses',
      href: '/courses',
      icon: BookMarked,
    });
    academicNavigation.push({
      name: 'Attendance',
      href: '/attendance',
      icon: ClipboardCheck,
    });
  } else if (isCurator) {
    // Curators can see their groups
    academicNavigation.push({
      name: 'My Students',
      href: '/students',
      icon: Users,
    });
  }

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const isSubmenuOpen = (href: string) => {
    if (href === '/professors') return professorsOpen;
    if (href === '/students') return studentsOpen;
    if (href === '/courses') return coursesOpen;
    return false;
  };

  const toggleSubmenu = (href: string) => {
    if (href === '/professors') {
      setProfessorsOpen(!professorsOpen);
    } else if (href === '/students') {
      setStudentsOpen(!studentsOpen);
    } else if (href === '/courses') {
      setCoursesOpen(!coursesOpen);
    }
  };

  // Generate breadcrumbs based on current path
  const getBreadcrumbs = () => {
    const path = location.pathname;
    const segments = path.split('/').filter(Boolean);

    if (path === '/') {
      return [{ label: 'Home', href: '/' }];
    }

    const breadcrumbs = [{ label: 'Home', href: '/' }];

    const routeMap: Record<string, string> = {
      students: 'Students',
      professors: 'Professors',
      attendance: 'Attendance',
      scores: 'Scores',
      curator: 'Curator Dashboard',
      profile: 'Profile',
      courses: 'Courses',
      library: 'Library',
      events: 'Events',
      add: 'Add',
      edit: 'Edit',
    };

    segments.forEach((segment, index) => {
      const href = '/' + segments.slice(0, index + 1).join('/');
      const label = routeMap[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);
      breadcrumbs.push({ label, href });
    });

    return breadcrumbs;
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Dark Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-[#1e293b] flex flex-col transition-all duration-300`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-gray-700">
          {sidebarOpen ? (
            <Link to="/" className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">Z</span>
              </div>
              <span className="font-semibold text-white">Zerdeli EDUCATION</span>
            </Link>
          ) : (
            <Link to="/" className="mx-auto">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">Z</span>
              </div>
            </Link>
          )}
        </div>

        {/* Main Navigation */}
        <div className="flex-1 px-3 py-4 overflow-y-auto">
          {/* MAIN Section */}
          {sidebarOpen && (
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">
              Main
            </div>
          )}
          <nav className="space-y-1 mb-6">
            {mainNavigation.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    active
                      ? 'bg-white/10 text-white'
                      : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {sidebarOpen && <span className="text-sm">{item.name}</span>}
                </Link>
              );
            })}
            
            {/* Curator Dashboard Button */}
            {curatorNavigation.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    active
                      ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30'
                      : 'text-orange-400 hover:bg-orange-500/10 hover:text-orange-300 border border-orange-500/20'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {sidebarOpen && <span className="text-sm font-medium">{item.name}</span>}
                </Link>
              );
            })}
          </nav>

          {/* ACADEMIC Section */}
          {academicNavigation.length > 0 && (
            <>
              {sidebarOpen && (
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">
                  Academic
                </div>
              )}
              <nav className="space-y-1">
                {academicNavigation.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  const hasSubmenu = item.submenu && item.submenu.length > 0;
                  const submenuOpen = isSubmenuOpen(item.href);

                  return (
                    <div key={item.name}>
                      <button
                        onClick={() => {
                          if (hasSubmenu) {
                            toggleSubmenu(item.href);
                          } else {
                            navigate(item.href);
                          }
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                          active
                            ? 'bg-white/10 text-white'
                            : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
                        }`}
                      >
                        <Icon className="w-5 h-5 flex-shrink-0" />
                        {sidebarOpen && (
                          <>
                            <span className="text-sm flex-1 text-left">{item.name}</span>
                            {hasSubmenu && (
                              <ChevronDown
                                className={`w-4 h-4 transition-transform ${
                                  submenuOpen ? 'rotate-180' : ''
                                }`}
                              />
                            )}
                          </>
                        )}
                      </button>

                      {/* Submenu */}
                      {sidebarOpen && hasSubmenu && submenuOpen && (
                        <div className="ml-8 mt-1 space-y-1">
                          {item.submenu?.map((subitem) => {
                            const subActive = location.pathname === subitem.href;
                            return (
                              <Link
                                key={subitem.name}
                                to={subitem.href}
                                className={`block px-3 py-2 text-sm rounded-lg transition-colors ${
                                  subActive
                                    ? 'text-white bg-white/10'
                                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                                }`}
                              >
                                {subitem.name}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>
            </>
          )}
        </div>

        {/* Sidebar Toggle at bottom */}
        {sidebarOpen && (
          <div className="p-3 border-t border-gray-700">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="w-full justify-start text-gray-400 hover:text-white hover:bg-white/5"
            >
              <Menu className="w-5 h-5" />
              <span className="ml-3">Collapse</span>
            </Button>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          {/* Left side: Menu button and Breadcrumbs */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-gray-600"
            >
              <Menu className="w-5 h-5" />
            </Button>

            <Breadcrumb>
              <BreadcrumbList>
                {breadcrumbs.map((crumb, index) => (
                  <span key={`${crumb.href}-${index}`} className="flex items-center">
                    {index > 0 && <BreadcrumbSeparator />}
                    <BreadcrumbItem>
                      {index === breadcrumbs.length - 1 ? (
                        <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                      ) : (
                        <BreadcrumbLink asChild>
                          <Link to={crumb.href}>{crumb.label}</Link>
                        </BreadcrumbLink>
                      )}
                    </BreadcrumbItem>
                  </span>
                ))}
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          {/* Right side: Search, Notifications, Add button, and User menu */}
          <div className="flex items-center gap-2">
            {/* Search - Show input or icon based on state */}
            {searchOpen ? (
              <div className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg bg-white">
                <Search className="w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="outline-none text-sm bg-transparent w-64"
                  autoFocus
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-600"
                onClick={() => setSearchOpen(true)}
              >
                <Search className="w-5 h-5" />
              </Button>
            )}

            {/* Notifications */}
            <Button variant="ghost" size="icon" className="relative text-gray-600">
              <Bell className="w-5 h-5" />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-red-500 text-[10px] text-white border-2 border-white">
                1
              </Badge>
            </Button>

            {/* Add Button - Only for admins and directors */}
            {canManage && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="inline-flex items-center justify-center w-10 h-10 rounded-md text-gray-600 hover:bg-gray-100 transition-colors">
                    <Plus className="w-5 h-5" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem onClick={() => navigate('/students/add')}>
                    <UserPlus className="mr-2 h-4 w-4" />
                    <span>Add Student</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/courses/add')}>
                    <BookOpen className="mr-2 h-4 w-4" />
                    <span>Add Course</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/professors/add')}>
                    <UserCog className="mr-2 h-4 w-4" />
                    <span>Add Professor</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-gray-50 transition-colors border-0 bg-transparent cursor-pointer ml-2">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-blue-500 text-white text-sm font-medium">
                      {user?.name.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium text-gray-900">{user?.name || 'User'}</span>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col">
                    <span>{user?.name}</span>
                    <span className="text-xs font-normal text-gray-500 capitalize">{user?.role}</span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate('/profile')}>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}