import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Input } from './ui/input';
import {
  Users,
  User,
  Search,
  Eye,
  Edit,
  Trash2,
  Shield,
  Lock,
  Unlock,
  Calendar,
  Mail,
  UserPlus,
  RefreshCw
} from 'lucide-react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import axios from 'axios';

interface AppUser {
  id?: string;
  _id?: string;
  username: string;
  email: string;
  role: 'admin' | 'user';
  createdAt: string;
  lastLogin?: string;
  isActive: boolean;
}

interface UserStats {
  total: number;
  active: number;
  inactive: number;
  admins: number;
  users: number;
  today: number;
  thisWeek: number;
  thisMonth: number;
}

export function AdminUserManager() {
  const [users, setUsers] = useState<AppUser[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<AppUser[]>([]);
  const [stats, setStats] = useState<UserStats>({
    total: 0,
    active: 0,
    inactive: 0,
    admins: 0,
    users: 0,
    today: 0,
    thisWeek: 0,
    thisMonth: 0
  });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedUser, setSelectedUser] = useState<AppUser | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    // Filter users based on search and filters
    let filtered = users;

    if (searchTerm) {
      filtered = filtered.filter(user =>
        user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (roleFilter !== 'all') {
      filtered = filtered.filter(user => user.role === roleFilter);
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(user => 
        statusFilter === 'active' ? user.isActive : !user.isActive
      );
    }

    setFilteredUsers(filtered);
  }, [users, searchTerm, roleFilter, statusFilter]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      // Gọi API để lấy danh sách người dùng
      const response = await axios.get('/api/auth/users');
      
      // Nếu API chưa có, sử dụng dữ liệu từ localStorage
      if (!response.data || response.data.length === 0) {
        // Lấy dữ liệu người dùng đã đăng ký từ localStorage
        const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        
        // Thêm admin mặc định nếu chưa có
        const allUsers = [
          {
            id: 'admin',
            username: 'admin',
            email: 'admin@legalsupport.vn',
            role: 'admin',
            createdAt: new Date().toISOString(),
            lastLogin: new Date().toISOString(),
            isActive: true
          },
          ...registeredUsers
        ];
        
        setUsers(allUsers);
        calculateStats(allUsers);
      } else {
        setUsers(response.data);
        calculateStats(response.data);
      }
    } catch (error) {
      console.error('Error loading users:', error);
      // Fallback: sử dụng dữ liệu mock nếu API lỗi
      const mockUsers: AppUser[] = [
        {
          id: '1',
          username: 'admin',
          email: 'admin@legalsupport.vn',
          role: 'admin',
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
          isActive: true
        },
        {
          id: '2',
          username: 'user1',
          email: 'user1@example.com',
          role: 'user',
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
          isActive: true
        }
      ];
      
      setUsers(mockUsers);
      calculateStats(mockUsers);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (userList: AppUser[]) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const thisWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const userStats: UserStats = {
      total: userList.length,
      active: userList.filter(u => u.isActive).length,
      inactive: userList.filter(u => !u.isActive).length,
      admins: userList.filter(u => u.role === 'admin').length,
      users: userList.filter(u => u.role === 'user').length,
      today: userList.filter(u => u.lastLogin && new Date(u.lastLogin) >= today).length,
      thisWeek: userList.filter(u => u.lastLogin && new Date(u.lastLogin) >= thisWeek).length,
      thisMonth: userList.filter(u => u.lastLogin && new Date(u.lastLogin) >= thisMonth).length
    };

    setStats(userStats);
  };

  const handleViewUser = (user: AppUser) => {
    setSelectedUser(user);
    setShowDetailModal(true);
  };

  const handleToggleUserStatus = async (userId: string) => {
    try {
      // Tìm user hiện tại để lấy trạng thái đúng
      const currentUser = users.find(user => (user.id || user._id) === userId);
      if (!currentUser) {
        console.error('User not found:', userId);
        return;
      }
      
      // Không cho phép thay đổi trạng thái admin
      if (currentUser.role === 'admin') {
        alert('Không thể thay đổi trạng thái tài khoản admin');
        return;
      }
      
      // Kiểm tra userId có hợp lệ không
      if (!userId || userId === 'undefined') {
        console.error('Invalid user ID:', userId);
        alert('ID người dùng không hợp lệ');
        return;
      }
      
      console.log('Toggling status for user ID:', userId);
      
      // Cập nhật trạng thái người dùng trên server
      const response = await axios.put(`/api/auth/users/${userId}/toggle-status`);
      
      // Lấy trạng thái mới từ response
      const newStatus = response.data.isActive;
      
      // Cập nhật state local với trạng thái mới từ server
      const updatedUsers = users.map(user =>
        (user.id || user._id) === userId ? { ...user, isActive: newStatus } : user
      );
      setUsers(updatedUsers);
      calculateStats(updatedUsers);
      
      // Cập nhật localStorage nếu cần
      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const updatedRegisteredUsers = registeredUsers.map((user: any) =>
        (user.id || user._id) === userId ? { ...user, isActive: newStatus } : user
      );
      localStorage.setItem('registeredUsers', JSON.stringify(updatedRegisteredUsers));
    } catch (error) {
      console.error('Error toggling user status:', error);
      alert('Không thể thay đổi trạng thái người dùng. Vui lòng thử lại.');
    }
  };

  const handleDeleteUser = async (userId: string) => {
    // Tìm user hiện tại
    const currentUser = users.find(user => (user.id || user._id) === userId);
    if (!currentUser) {
      console.error('User not found:', userId);
      return;
    }
    
    // Không cho phép xóa admin
    if (currentUser.role === 'admin') {
      alert('Không thể xóa tài khoản admin');
      return;
    }
    
    if (!confirm(`Bạn có chắc chắn muốn xóa người dùng "${currentUser.username}"?`)) {
      return;
    }

    try {
      // Kiểm tra userId có hợp lệ không
      if (!userId || userId === 'undefined') {
        console.error('Invalid user ID:', userId);
        alert('ID người dùng không hợp lệ');
        return;
      }
      
      // Xóa người dùng trên server
      await axios.delete(`/api/auth/users/${userId}`);
      
      // Cập nhật state local
      const updatedUsers = users.filter(user => (user.id || user._id) !== userId);
      setUsers(updatedUsers);
      calculateStats(updatedUsers);
      
      // Cập nhật localStorage
      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const updatedRegisteredUsers = registeredUsers.filter((user: any) => (user.id || user._id) !== userId);
      localStorage.setItem('registeredUsers', JSON.stringify(updatedRegisteredUsers));
      
      alert('Đã xóa người dùng thành công');
    } catch (error) {
      console.error('Error deleting user:', error);
      alert('Không thể xóa người dùng. Vui lòng thử lại.');
    }
  };

  const formatDate = (dateString: string) => {
    return format(new Date(dateString), 'dd/MM/yyyy HH:mm', { locale: vi });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-xl font-bold text-gray-900">Quản lý người dùng</h1>
            </div>
            <Button
              onClick={loadUsers}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Làm mới
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Tổng người dùng</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Đang hoạt động</p>
                <p className="text-2xl font-bold text-green-600">{stats.active}</p>
              </div>
              <Shield className="h-8 w-8 text-green-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Admin</p>
                <p className="text-2xl font-bold text-purple-600">{stats.admins}</p>
              </div>
              <Shield className="h-8 w-8 text-purple-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">User</p>
                <p className="text-2xl font-bold text-orange-600">{stats.users}</p>
              </div>
              <Users className="h-8 w-8 text-orange-500" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Bộ lọc
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tìm kiếm</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Tên người dùng, email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Vai trò</label>
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">Tất cả</option>
                  <option value="admin">Admin</option>
                  <option value="user">User</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Trạng thái</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">Tất cả</option>
                  <option value="active">Đang hoạt động</option>
                  <option value="inactive">Không hoạt động</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Users Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Danh sách người dùng ({filteredUsers.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[600px]">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Tên người dùng
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Vai trò
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Trạng thái
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Đăng nhập cuối
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Thao tác
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm font-medium text-gray-900">#{user.id}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <User className="h-4 w-4 text-gray-400 mr-2" />
                            <span className="text-sm text-gray-900">{user.username}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <Mail className="h-4 w-4 text-gray-400 mr-2" />
                            <span className="text-sm text-gray-900">{user.email}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                            {user.role === 'admin' ? (
                              <>
                                <Shield className="h-3 w-3 mr-1" />
                                Admin
                              </>
                            ) : (
                              <>
                                <Users className="h-3 w-3 mr-1" />
                                User
                              </>
                            )}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Badge variant={user.isActive ? 'default' : 'secondary'}>
                            {user.isActive ? (
                              <>
                                <Unlock className="h-3 w-3 mr-1" />
                                Hoạt động
                              </>
                            ) : (
                              <>
                                <Lock className="h-3 w-3 mr-1" />
                                Khóa
                              </>
                            )}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {user.lastLogin ? formatDate(user.lastLogin) : 'Chưa đăng nhập'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleViewUser(user)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleToggleUserStatus(user.id || user._id || '')}
                              className={user.isActive ? "text-red-600 hover:text-red-900" : "text-green-600 hover:text-green-900"}
                            >
                              {user.isActive ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteUser(user.id || user._id || '')}
                              className="text-red-600 hover:text-red-900"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* User Detail Modal */}
      {showDetailModal && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium text-gray-900">
                  Chi tiết người dùng #{selectedUser.id}
                </h3>
                <Button
                  variant="ghost"
                  onClick={() => setShowDetailModal(false)}
                >
                  ×
                </Button>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Thông tin cơ bản</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-700">{selectedUser.username}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-700">{selectedUser.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-700">Ngày tạo: {formatDate(selectedUser.createdAt)}</span>
                    </div>
                    {selectedUser.lastLogin && (
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-700">Đăng nhập cuối: {formatDate(selectedUser.lastLogin)}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Trạng thái tài khoản</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Shield className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-700">Vai trò: </span>
                      <Badge variant={selectedUser.role === 'admin' ? 'default' : 'secondary'}>
                        {selectedUser.role === 'admin' ? 'Admin' : 'User'}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-2">
                      {selectedUser.isActive ? (
                        <>
                          <Unlock className="h-4 w-4 text-green-500" />
                          <span className="text-gray-700">Trạng thái: Hoạt động</span>
                        </>
                      ) : (
                        <>
                          <Lock className="h-4 w-4 text-red-500" />
                          <span className="text-gray-700">Trạng thái: Đã khóa</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <Button
                variant="outline"
                onClick={() => setShowDetailModal(false)}
              >
                Đóng
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}