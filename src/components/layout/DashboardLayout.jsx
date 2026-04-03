import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  FolderKanban, 
  User, 
  Briefcase, 
  Mail,
  Settings,
  LogOut,
  Menu,
  X,
  Code2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Avatar } from '../common/UI';
import { logout } from '../../firebase/auth';

const adminLinks = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/projects', icon: FolderKanban, label: 'Projects' },
  { to: '/admin/skills', icon: Code2, label: 'Skills' },
  { to: '/admin/experience', icon: Briefcase, label: 'Experience' },
  { to: '/admin/messages', icon: Mail, label: 'Messages' },
  { to: '/admin/settings', icon: Settings, label: 'Settings' },
];

const userLinks = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Overview' },
  { to: '/dashboard/projects', icon: FolderKanban, label: 'Projects' },
  { to: '/dashboard/skills', icon: Code2, label: 'Skills' },
  { to: '/dashboard/experience', icon: Briefcase, label: 'Experience' },
  { to: '/dashboard/contact', icon: Mail, label: 'Contact' },
];

export const Sidebar = ({ isOpen, onClose, isAdmin = false }) => {
  const { user, userData } = useAuth();
  const { success } = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const links = isAdmin ? adminLinks : userLinks;

  const handleLogout = async () => {
    await logout();
    success('Logged out successfully');
    navigate('/login');
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: isOpen ? 0 : -280 }}
        className="fixed left-0 top-0 h-full w-[280px] glass border-r border-white/10 z-50 lg:translate-x-0"
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-xl font-bold text-white">P</span>
              </div>
              <div>
                <h1 className="font-bold text-lg">Portfolio</h1>
                <p className="text-xs text-text-secondary capitalize">
                  {isAdmin ? 'Admin Dashboard' : 'User Dashboard'}
                </p>
              </div>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {links.map(link => {
              const Icon = link.icon;
              const isActive = location.pathname === link.to;
              
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={onClose}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                    ${isActive
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{link.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute left-0 w-1 h-8 bg-primary rounded-r-full"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="p-4 border-t border-white/10">
            <div className="flex items-center gap-3 px-4 py-3">
              <Avatar 
                src={userData?.profile?.avatar} 
                name={userData?.profile?.name || user?.displayName} 
                size="md"
              />
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">
                  {userData?.profile?.name || user?.displayName || 'User'}
                </p>
                <p className="text-xs text-text-secondary truncate">
                  {user?.email}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-4 py-3 mt-2 rounded-lg text-text-secondary hover:text-error hover:bg-error/10 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </motion.aside>
    </>
  );
};

export const Header = ({ onMenuClick, title, isAdmin = false }) => {
  const { user, userData } = useAuth();

  return (
    <header className="sticky top-0 z-30 glass border-b border-white/10">
      <div className="flex items-center justify-between px-4 lg:px-6 h-16">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors lg:hidden"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-semibold">{title}</h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-3">
            <Avatar 
              src={userData?.profile?.avatar} 
              name={userData?.profile?.name || user?.displayName} 
              size="sm"
            />
            <div className="hidden md:block">
              <p className="text-sm font-medium">
                {userData?.profile?.name || user?.displayName || 'User'}
              </p>
              <p className="text-xs text-text-secondary">
                {isAdmin ? 'Administrator' : 'Visitor'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export const DashboardLayout = ({ children, title, isAdmin = false }) => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        isAdmin={isAdmin}
      />
      
      <div className="lg:pl-[280px]">
        <Header 
          onMenuClick={() => setSidebarOpen(true)} 
          title={title}
          isAdmin={isAdmin}
        />
        <main className="p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
};
