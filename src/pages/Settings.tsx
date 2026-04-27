import { useState } from 'react';
import { useStore } from '@/src/store/useStore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Moon, Sun, Download, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

export function Settings() {
  const user = useStore(state => state.user);
  const login = useStore(state => state.login);
  const logout = useStore(state => state.logout);
  const theme = useStore(state => state.theme);
  const setTheme = useStore(state => state.setTheme);
  const currency = useStore(state => state.currency);
  const setCurrency = useStore(state => state.setCurrency);
  const transactions = useStore(state => state.transactions);
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || '');

  const handleExportCSV = () => {
    if (transactions.length === 0) {
      toast.error('No transactions to export');
      return;
    }

    const headers = ['ID', 'Title', 'Amount', 'Category', 'Date', 'Type'];
    const csvContent = [
      headers.join(','),
      ...transactions.map(t => 
        `${t.id},"${t.title}",${t.amount},"${t.category}",${t.date},${t.type}`
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'transactions.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Data exported successfully');
  };

  const handleSaveChanges = () => {
    if (!name.trim()) {
      toast.error('Name cannot be empty');
      return;
    }
    if (user) {
      login({ ...user, name });
      toast.success('Profile updated successfully');
    }
  };

  const handleChangeAvatar = () => {
    toast.info('Avatar upload functionality coming soon!');
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      logout();
      toast.success('Account deleted successfully');
      navigate('/login');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400">Manage your account settings and preferences.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
          <CardDescription>Update your account details.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-700 dark:text-blue-300 text-2xl font-medium">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <Button variant="outline" onClick={handleChangeAvatar}>Change Avatar</Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
              <Input defaultValue={user?.email} disabled />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
          <CardDescription>Customize your dashboard experience.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-gray-100">Appearance</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">Toggle between light and dark mode.</p>
            </div>
            <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
              <button
                onClick={() => setTheme('light')}
                className={`p-2 rounded-md flex items-center gap-2 text-sm font-medium transition-colors ${
                  theme === 'light' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <Sun className="w-4 h-4" />
                Light
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={`p-2 rounded-md flex items-center gap-2 text-sm font-medium transition-colors ${
                  theme === 'dark' ? 'bg-gray-900 text-white shadow-sm' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Moon className="w-4 h-4" />
                Dark
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-800">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-gray-100">Currency</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">Set your default currency.</p>
            </div>
            <select 
              className="h-10 rounded-md border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-800 dark:bg-gray-950"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="JPY">JPY (¥)</option>
            </select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Data Management</CardTitle>
          <CardDescription>Export your data or delete your account.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-gray-100">Export Data</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">Download all your transactions as CSV.</p>
            </div>
            <Button variant="outline" className="gap-2" onClick={handleExportCSV}>
              <Download className="w-4 h-4" />
              Export CSV
            </Button>
          </div>
          <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-800">
            <div>
              <h4 className="font-medium text-red-600 dark:text-red-500">Danger Zone</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">Permanently delete your account and data.</p>
            </div>
            <Button variant="destructive" className="gap-2" onClick={handleDeleteAccount}>
              <Trash2 className="w-4 h-4" />
              Delete Account
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end pt-6 border-t border-gray-200 dark:border-gray-800">
        <Button onClick={handleSaveChanges} size="lg">Save All Changes</Button>
      </div>
    </div>
  );
}
