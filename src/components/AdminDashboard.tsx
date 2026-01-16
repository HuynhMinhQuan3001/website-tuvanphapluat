import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  Users,
  MessageSquare,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  TrendingUp,
  Filter,
  Search,
  Calendar,
  Mail,
  Phone,
  User,
  ChevronRight,
  BarChart3,
  Activity,
  Eye,
  Edit,
  Trash2,
  RefreshCw,
  LogOut,
  Menu,
  X,
  Shield,
  Settings,
  Bell,
  Download,
  FileText,
  MessageCircle,
  FileText as FileIcon,
  UserCheck,
  MessageSquare as ChatIcon
} from 'lucide-react';

// Import các component admin mới
import { AdminDocumentManager } from './AdminDocumentManager';
import { AdminUserManager } from './AdminUserManager';
import AdminChatEnhanced from './AdminChatEnhanced';
import { AdminConsultationManager } from './AdminConsultationManager';

interface ContactRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  urgency: 'normal' | 'urgent' | 'emergency';
  preferredTime?: string;
  message: string;
  submittedAt: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  assignedTo?: string;
  notes?: string;
}

interface DashboardStats {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
  cancelled: number;
  today: number;
  thisWeek: number;
  thisMonth: number;
}

export function AdminDashboard() {
  const [user, setUser] = useState<{ username: string } | null>(null);
  const [contactRequests, setContactRequests] = useState<ContactRequest[]>([]);
  const [filteredRequests, setFilteredRequests] = useState<ContactRequest[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
    cancelled: 0,
    today: 0,
    thisWeek: 0,
    thisMonth: 0
  });
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState<ContactRequest | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [urgencyFilter, setUrgencyFilter] = useState<string>('all');
  const [serviceFilter, setServiceFilter] = useState<string>('all');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'requests' | 'analytics' | 'documents' | 'users' | 'chat' | 'consultations'>('dashboard');
  const navigate = useNavigate();

  // Services mapping
  const services = {
    marriage: 'Tư vấn kết hôn',
    divorce: 'Ly hôn & phân chia tài sản',
    child: 'Quyền nuôi con & cấp dưỡng',
    property: 'Tài sản hôn nhân',
    contract: 'Hợp đồng tiền hôn nhân',
    inheritance: 'Thừa kế & di sản'
  };

  const urgencyColors = {
    normal: 'bg-blue-100 text-blue-800',
    urgent: 'bg-orange-100 text-orange-800',
    emergency: 'bg-red-100 text-red-800'
  };

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    'in-progress': 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-gray-100 text-gray-800'
  };

  const statusIcons = {
    pending: <Clock className="h-4 w-4" />,
    'in-progress': <Activity className="h-4 w-4" />,
    completed: <CheckCircle className="h-4 w-4" />,
    cancelled: <XCircle className="h-4 w-4" />
  };

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      navigate('/login');
    }

    fetchContactRequests();
  }, [navigate]);

  useEffect(() => {
    // Filter requests based on search and filters
    let filtered = contactRequests;

    if (searchTerm) {
      filtered = filtered.filter(request =>
        request.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.phone.includes(searchTerm)
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(request => request.status === statusFilter);
    }

    if (urgencyFilter !== 'all') {
      filtered = filtered.filter(request => request.urgency === urgencyFilter);
    }

    if (serviceFilter !== 'all') {
      filtered = filtered.filter(request => request.service === serviceFilter);
    }

    setFilteredRequests(filtered);
  }, [contactRequests, searchTerm, statusFilter, urgencyFilter, serviceFilter]);

  const fetchContactRequests = async () => {
    try {
      const response = await axios.get('/api/contact');
      const requests = response.data.requests.map((request: any) => ({
        ...request,
        submittedAt: new Date(request.submittedAt).toLocaleString('vi-VN')
      }));

      setContactRequests(requests);
      calculateStats(requests);
    } catch (error) {
      console.error('Error fetching contact requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (requests: ContactRequest[]) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const thisWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const stats: DashboardStats = {
      total: requests.length,
      pending: requests.filter(r => r.status === 'pending').length,
      inProgress: requests.filter(r => r.status === 'in-progress').length,
      completed: requests.filter(r => r.status === 'completed').length,
      cancelled: requests.filter(r => r.status === 'cancelled').length,
      today: requests.filter(r => new Date(r.submittedAt) >= today).length,
      thisWeek: requests.filter(r => new Date(r.submittedAt) >= thisWeek).length,
      thisMonth: requests.filter(r => new Date(r.submittedAt) >= thisMonth).length
    };

    setStats(stats);
  };

  const updateRequestStatus = async (requestId: string, newStatus: string) => {
    try {
      await axios.put(`/api/contact/${requestId}/status`, { status: newStatus });

      setContactRequests(prev => prev.map(request =>
        request.id === requestId ? { ...request, status: newStatus as any } : request
      ));

      if (selectedRequest && selectedRequest.id === requestId) {
        setSelectedRequest(prev => prev ? { ...prev, status: newStatus as any } : null);
      }

      calculateStats(contactRequests);
    } catch (error) {
      console.error('Error updating request status:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/login');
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
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="md:hidden p-2 rounded-md text-gray-500 hover:bg-gray-100"
              >
                {isSidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
              <Shield className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Bell className="h-6 w-6 text-gray-500 cursor-pointer hover:text-gray-700" />
                {stats.pending > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {stats.pending}
                  </span>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5 text-gray-500" />
                <span className="text-gray-700">{user?.username}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${isSidebarOpen ? 'block' : 'hidden'} md:block w-64 bg-white shadow-sm h-screen sticky top-0`}>
          <nav className="mt-8">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center px-6 py-3 text-left hover:bg-gray-50 ${
                activeTab === 'dashboard' ? 'bg-blue-50 border-l-4 border-blue-600 text-blue-600' : 'text-gray-700'
              }`}
            >
              <BarChart3 className="h-5 w-5 mr-3" />
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('requests')}
              className={`w-full flex items-center px-6 py-3 text-left hover:bg-gray-50 ${
                activeTab === 'requests' ? 'bg-blue-50 border-l-4 border-blue-600 text-blue-600' : 'text-gray-700'
              }`}
            >
              <MessageSquare className="h-5 w-5 mr-3" />
              Yêu cầu tư vấn
              {stats.pending > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {stats.pending}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`w-full flex items-center px-6 py-3 text-left hover:bg-gray-50 ${
                activeTab === 'analytics' ? 'bg-blue-50 border-l-4 border-blue-600 text-blue-600' : 'text-gray-700'
              }`}
            >
              <TrendingUp className="h-5 w-5 mr-3" />
              Phân tích
            </button>
            <button
              onClick={() => setActiveTab('documents')}
              className={`w-full flex items-center px-6 py-3 text-left hover:bg-gray-50 ${
                activeTab === 'documents' ? 'bg-blue-50 border-l-4 border-blue-600 text-blue-600' : 'text-gray-700'
              }`}
            >
              <FileIcon className="h-5 w-5 mr-3" />
              Quản lý đơn
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center px-6 py-3 text-left hover:bg-gray-50 ${
                activeTab === 'users' ? 'bg-blue-50 border-l-4 border-blue-600 text-blue-600' : 'text-gray-700'
              }`}
            >
              <UserCheck className="h-5 w-5 mr-3" />
              Quản lý người dùng
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`w-full flex items-center px-6 py-3 text-left hover:bg-gray-50 ${
                activeTab === 'chat' ? 'bg-blue-50 border-l-4 border-blue-600 text-blue-600' : 'text-gray-700'
              }`}
            >
              <ChatIcon className="h-5 w-5 mr-3" />
              Chat nâng cao
            </button>
            <button
              onClick={() => setActiveTab('consultations')}
              className={`w-full flex items-center px-6 py-3 text-left hover:bg-gray-50 ${
                activeTab === 'consultations' ? 'bg-blue-50 border-l-4 border-blue-600 text-blue-600' : 'text-gray-700'
              }`}
            >
              <Calendar className="h-5 w-5 mr-3" />
              Quản lý Lịch Tư vấn
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {activeTab === 'dashboard' && (
            <div>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Tổng yêu cầu</p>
                      <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                    </div>
                    <MessageSquare className="h-8 w-8 text-blue-500" />
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Chờ xử lý</p>
                      <p className="text-2xl font-bold text-orange-600">{stats.pending}</p>
                    </div>
                    <Clock className="h-8 w-8 text-orange-500" />
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Đang xử lý</p>
                      <p className="text-2xl font-bold text-blue-600">{stats.inProgress}</p>
                    </div>
                    <Activity className="h-8 w-8 text-blue-500" />
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Hoàn thành</p>
                      <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-green-500" />
                  </div>
                </div>
              </div>

              {/* Recent Requests */}
              <div className="bg-white rounded-lg shadow">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h3 className="text-lg font-medium text-gray-900">Yêu cầu gần đây</h3>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {filteredRequests.slice(0, 5).map((request) => (
                      <div key={request.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                           onClick={() => setSelectedRequest(request)}>
                        <div className="flex items-center space-x-4">
                          <div className="bg-blue-100 p-2 rounded-full">
                            <User className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{request.name}</p>
                            <p className="text-sm text-gray-500">{request.email}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 text-xs rounded-full ${urgencyColors[request.urgency]}`}>
                            {request.urgency === 'normal' ? 'Bình thường' :
                             request.urgency === 'urgent' ? 'Khẩn cấp' : 'Đặc biệt khẩn cấp'}
                          </span>
                          <span className={`px-2 py-1 text-xs rounded-full ${statusColors[request.status]}`}>
                            {statusIcons[request.status]}
                            <span className="ml-1">
                              {request.status === 'pending' ? 'Chờ xử lý' :
                               request.status === 'in-progress' ? 'Đang xử lý' :
                               request.status === 'completed' ? 'Hoàn thành' : 'Đã hủy'}
                            </span>
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'requests' && (
            <div>
              {/* Filters */}
              <div className="bg-white rounded-lg shadow p-6 mb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Bộ lọc</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tìm kiếm</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Tên, email, SĐT..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Trạng thái</label>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">Tất cả</option>
                      <option value="pending">Chờ xử lý</option>
                      <option value="in-progress">Đang xử lý</option>
                      <option value="completed">Hoàn thành</option>
                      <option value="cancelled">Đã hủy</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mức độ ưu tiên</label>
                    <select
                      value={urgencyFilter}
                      onChange={(e) => setUrgencyFilter(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">Tất cả</option>
                      <option value="normal">Bình thường</option>
                      <option value="urgent">Khẩn cấp</option>
                      <option value="emergency">Đặc biệt khẩn cấp</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Dịch vụ</label>
                    <select
                      value={serviceFilter}
                      onChange={(e) => setServiceFilter(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">Tất cả</option>
                      {Object.entries(services).map(([key, value]) => (
                        <option key={key} value={key}>{value}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Requests Table */}
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                  <h3 className="text-lg font-medium text-gray-900">
                    Yêu cầu tư vấn ({filteredRequests.length})
                  </h3>
                  <button
                    onClick={fetchContactRequests}
                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-800"
                  >
                    <RefreshCw className="h-4 w-4" />
                    <span>Làm mới</span>
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Khách hàng
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Dịch vụ
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Ưu tiên
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Trạng thái
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Ngày gửi
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Thao tác
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredRequests.map((request) => (
                        <tr key={request.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-gray-900">{request.name}</div>
                              <div className="text-sm text-gray-500">{request.email}</div>
                              <div className="text-sm text-gray-500">{request.phone}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{services[request.service as keyof typeof services]}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 text-xs rounded-full ${urgencyColors[request.urgency]}`}>
                              {request.urgency === 'normal' ? 'Bình thường' :
                               request.urgency === 'urgent' ? 'Khẩn cấp' : 'Đặc biệt khẩn cấp'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 text-xs rounded-full ${statusColors[request.status]}`}>
                              {statusIcons[request.status]}
                              <span className="ml-1">
                                {request.status === 'pending' ? 'Chờ xử lý' :
                                 request.status === 'in-progress' ? 'Đang xử lý' :
                                 request.status === 'completed' ? 'Hoàn thành' : 'Đã hủy'}
                              </span>
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {request.submittedAt}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <button
                                onClick={() => setSelectedRequest(request)}
                                className="text-blue-600 hover:text-blue-900"
                              >
                                <Eye className="h-4 w-4" />
                              </button>
                              <select
                                value={request.status}
                                onChange={(e) => updateRequestStatus(request.id, e.target.value)}
                                className="text-xs border border-gray-300 rounded px-2 py-1"
                              >
                                <option value="pending">Chờ xử lý</option>
                                <option value="in-progress">Đang xử lý</option>
                                <option value="completed">Hoàn thành</option>
                                <option value="cancelled">Đã hủy</option>
                              </select>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Thống kê theo thời gian</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Hôm nay</span>
                    <span className="font-semibold">{stats.today}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Tuần này</span>
                    <span className="font-semibold">{stats.thisWeek}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Tháng này</span>
                    <span className="font-semibold">{stats.thisMonth}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Phân bổ theo dịch vụ</h3>
                <div className="space-y-3">
                  {Object.entries(services).map(([key, value]) => {
                    const count = contactRequests.filter(r => r.service === key).length;
                    const percentage = stats.total > 0 ? (count / stats.total * 100).toFixed(1) : '0';
                    return (
                      <div key={key}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm text-gray-600">{value}</span>
                          <span className="text-sm font-semibold">{count} ({percentage}%)</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'documents' && <AdminDocumentManager />}

          {activeTab === 'users' && <AdminUserManager />}

          {activeTab === 'chat' && <AdminChatEnhanced selectedConversation={null} onBack={() => setActiveTab('dashboard')} />}
          
          {activeTab === 'consultations' && <AdminConsultationManager />}
        </main>
      </div>

      {/* Request Detail Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium text-gray-900">Chi tiết yêu cầu #{selectedRequest.id}</h3>
                <button
                  onClick={() => setSelectedRequest(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Thông tin khách hàng</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-700">{selectedRequest.name}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-700">{selectedRequest.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-700">{selectedRequest.phone}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Chi tiết yêu cầu</h4>
                  <div className="space-y-2">
                    <div>
                      <span className="text-gray-600">Dịch vụ: </span>
                      <span className="text-gray-700">{services[selectedRequest.service as keyof typeof services]}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Mức độ ưu tiên: </span>
                      <span className={`px-2 py-1 text-xs rounded-full ${urgencyColors[selectedRequest.urgency]}`}>
                        {selectedRequest.urgency === 'normal' ? 'Bình thường' :
                         selectedRequest.urgency === 'urgent' ? 'Khẩn cấp' : 'Đặc biệt khẩn cấp'}
                      </span>
                    </div>
                    {selectedRequest.preferredTime && (
                      <div>
                        <span className="text-gray-600">Thời gian mong muốn: </span>
                        <span className="text-gray-700">{new Date(selectedRequest.preferredTime).toLocaleString('vi-VN')}</span>
                      </div>
                    )}
                    <div>
                      <span className="text-gray-600">Trạng thái: </span>
                      <span className={`px-2 py-1 text-xs rounded-full ${statusColors[selectedRequest.status]}`}>
                        {statusIcons[selectedRequest.status]}
                        <span className="ml-1">
                          {selectedRequest.status === 'pending' ? 'Chờ xử lý' :
                           selectedRequest.status === 'in-progress' ? 'Đang xử lý' :
                           selectedRequest.status === 'completed' ? 'Hoàn thành' : 'Đã hủy'}
                        </span>
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">Ngày gửi: </span>
                      <span className="text-gray-700">{selectedRequest.submittedAt}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="font-medium text-gray-900 mb-2">Nội dung cần tư vấn</h4>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-700 whitespace-pre-wrap">{selectedRequest.message}</p>
                </div>
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <select
                  value={selectedRequest.status}
                  onChange={(e) => updateRequestStatus(selectedRequest.id, e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="pending">Chờ xử lý</option>
                  <option value="in-progress">Đang xử lý</option>
                  <option value="completed">Hoàn thành</option>
                  <option value="cancelled">Đã hủy</option>
                </select>
                <button
                  onClick={() => setSelectedRequest(null)}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}