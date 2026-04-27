import { Bell, Menu, Search } from 'lucide-react';
import { Input } from '../ui/Input';
import { useStore } from '@/src/store/useStore';

export function Header() {
  const user = useStore(state => state.user);

  return (
    <header className="h-16 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex items-center justify-between px-4 sm:px-6 lg:px-8 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <button className="md:hidden text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
          <Menu className="w-6 h-6" />
        </button>
        <div className="hidden sm:flex items-center relative w-64">
          <Search className="w-4 h-4 absolute left-3 text-gray-400" />
          <Input 
            placeholder="Search transactions..." 
            className="pl-9 bg-gray-50 dark:bg-gray-800 border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-gray-900"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-900"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-gray-200 dark:border-gray-800">
          <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-700 dark:text-blue-300 font-medium">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div className="hidden sm:block text-sm">
            <p className="font-medium text-gray-700 dark:text-gray-200">{user?.name || 'User'}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
