import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Input } from './ui/input';
import {
  Calendar,
  Search,
  Eye,
  Edit,
  Trash2,
  Clock,
  MapPin,
  User,
  Video,
  Phone,
  Mail,
  CheckCircle,
  XCircle,
  AlertCircle,
  RefreshCw,
  MessageCircle
} from 'lucide-react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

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
  status: 'pending' | 'in-progress' | 'scheduled' | 'completed' | 'cancelled';
  scheduledAt?: string;
  userId?: string;
  username?: string;
  isAuthenticated?: boolean;
}

interface ConsultationSchedule {
  id: string;
  contactRequestId: string;
  customerInfo: {
    name: string;
    email: string;
    phone: string;
    service: string;
  };
  scheduledDate: string;
  scheduledTime: string;
  lawyerName: string;
  location: string;
  meetingLink?: string;
  notes?: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}

interface ConsultationStats {
  total: number;
  pending: number;
  scheduled: number;
  completed: number;
  cancelled: number;
  today: number;
  thisWeek: number;
  thisMonth: number;
}

export function AdminConsultationManager() {
  const navigate = useNavigate();
  const [contactRequests, setContactRequests] = useState<ContactRequest[]>([]);
  const [schedules, setSchedules] = useState<ConsultationSchedule[]>([]);
  const [filteredRequests, setFilteredRequests] = useState<ContactRequest[]>([]);
  const [filteredSchedules, setFilteredSchedules] = useState<ConsultationSchedule[]>([]);
  const [stats, setStats] = useState<ConsultationStats>({
    total: 0,
    pending: 0,
    scheduled: 0,
    completed: 0,
    cancelled: 0,
    today: 0,
    thisWeek: 0,
    thisMonth: 0
  });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'requests' | 'schedules'>('requests');
  const [selectedRequest, setSelectedRequest] = useState<ContactRequest | null>(null);
  const [selectedSchedule, setSelectedSchedule] = useState<ConsultationSchedule | null>(null);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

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

    setFilteredRequests(filtered);
  }, [contactRequests, searchTerm, statusFilter]);

  useEffect(() => {
    // Filter schedules based on search
    let filtered = schedules;

    if (searchTerm) {
      filtered = filtered.filter(schedule =>
        schedule.customerInfo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        schedule.customerInfo.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        schedule.lawyerName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredSchedules(filtered);
  }, [schedules, searchTerm]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [requestsRes, schedulesRes] = await Promise.all([
        axios.get('/api/contact'),
        axios.get('/api/contact/schedules')
      ]);

      setContactRequests(requestsRes.data.requests || []);
      setSchedules(schedulesRes.data.schedules || []);
      calculateStats(requestsRes.data.requests || [], schedulesRes.data.schedules || []);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (requests: ContactRequest[], scheduleList: ConsultationSchedule[]) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const thisWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const consultationStats: ConsultationStats = {
      total: requests.length,
      pending: requests.filter(r => r.status === 'pending').length,
      scheduled: scheduleList.filter(s => s.status === 'scheduled').length,
      completed: scheduleList.filter(s => s.status === 'completed').length,
      cancelled: scheduleList.filter(s => s.status === 'cancelled').length,
      today: scheduleList.filter(s => {
        const scheduleDate = new Date(s.scheduledDate);
        return scheduleDate >= today && scheduleDate < new Date(today.getTime() + 24 * 60 * 60 * 1000);
      }).length,
      thisWeek: scheduleList.filter(s => {
        const scheduleDate = new Date(s.scheduledDate);
        return scheduleDate >= thisWeek && scheduleDate <= now;
      }).length,
      thisMonth: scheduleList.filter(s => {
        const scheduleDate = new Date(s.scheduledDate);
        return scheduleDate >= thisMonth && scheduleDate <= now;
      }).length
    };

    setStats(consultationStats);
  };

  const handleViewRequest = (request: ContactRequest) => {
    setSelectedRequest(request);
    setShowDetailModal(true);
  };

  const handleViewSchedule = (schedule: ConsultationSchedule) => {
    setSelectedSchedule(schedule);
    setShowDetailModal(true);
  };

  const handleScheduleConsultation = (request: ContactRequest) => {
    setSelectedRequest(request);
    setShowScheduleModal(true);
  };

  const handleCreateSchedule = async (scheduleData: any) => {
    try {
      const response = await axios.post(`/api/contact/${selectedRequest?.id}/schedule`, {
        ...scheduleData,
        // Include user ID for notification purposes
        userId: selectedRequest?.userId || selectedRequest?.email
      });
      
      // Refresh data
      loadData();
      setShowScheduleModal(false);
      setSelectedRequest(null);
      
      alert('Đã lên lịch tư vấn thành công!');
      console.log('Schedule created successfully:', response.data);
    } catch (error) {
      console.error('Error creating schedule:', error);
      alert('Không thể lên lịch tư vấn. Vui lòng thử lại.');
    }
  };

  const handleUpdateScheduleStatus = async (scheduleId: string, status: string, notes?: string) => {
    try {
      await axios.put(`/api/contact/schedule/${scheduleId}/status`, { status, notes });
      
      // Refresh data
      loadData();
      
      alert('Cập nhật trạng thái thành công!');
    } catch (error) {
      console.error('Error updating schedule status:', error);
      alert('Không thể cập nhật trạng thái. Vui lòng thử lại.');
    }
  };

  const handleStartChat = async (schedule: ConsultationSchedule) => {
    try {
      // Get admin token for this consultation
      const response = await axios.post('/api/consultation-chat/admin-token', {
        consultationId: schedule.id
      });
      
      const { conversationId, token } = response.data.data;
      
      // Navigate to admin chat with consultation context
      navigate('/admin/chat-enhanced', {
        state: {
          consultationId: schedule.id,
          conversationId,
          token,
          customerInfo: schedule.customerInfo,
          lawyerName: schedule.lawyerName
        }
      });
    } catch (error) {
      console.error('Error starting chat:', error);
      alert('Không thể bắt đầu cuộc trò chuyện. Vui lòng thử lại.');
    }
  };

  const formatDate = (dateString: string) => {
    return format(new Date(dateString), 'dd/MM/yyyy HH:mm', { locale: vi });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'scheduled': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'in-progress': return <AlertCircle className="h-4 w-4" />;
      case 'scheduled': return <Calendar className="h-4 w-4" />;
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'cancelled': return <XCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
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
              <Calendar className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-xl font-bold text-gray-900">Quản lý Lịch Tư Vấn</h1>
            </div>
            <Button
              onClick={loadData}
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
                <p className="text-sm text-gray-600">Tổng yêu cầu</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Chờ xử lý</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Đã lên lịch</p>
                <p className="text-2xl font-bold text-green-600">{stats.scheduled}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Hoàn thành</p>
                <p className="text-2xl font-bold text-gray-600">{stats.completed}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-gray-500" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('requests')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'requests'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Yêu cầu ({stats.pending})
              </button>
              <button
                onClick={() => setActiveTab('schedules')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'schedules'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Lịch ({stats.scheduled})
              </button>
            </nav>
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tìm kiếm</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Tên, email, SĐT..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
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
                  <option value="scheduled">Đã lên lịch</option>
                  <option value="completed">Hoàn thành</option>
                  <option value="cancelled">Đã hủy</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Content based on active tab */}
        {activeTab === 'requests' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Danh sách yêu cầu ({filteredRequests.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px]">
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
                            <div className="flex items-center">
                              <User className="h-4 w-4 text-gray-400 mr-2" />
                              <div>
                                <div className="text-sm font-medium text-gray-900">{request.name}</div>
                                <div className="text-sm text-gray-500">{request.email}</div>
                                <div className="text-sm text-gray-500">{request.phone}</div>
                                {request.isAuthenticated && (
                                  <div className="flex items-center mt-1">
                                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                                      Đã đăng nhập
                                    </span>
                                    {request.username && (
                                      <span className="ml-2 text-xs text-gray-500">
                                        (@{request.username})
                                      </span>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="text-sm text-gray-900">{request.service}</span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Badge variant={request.urgency === 'emergency' ? 'destructive' : request.urgency === 'urgent' ? 'default' : 'secondary'}>
                              {request.urgency === 'normal' ? 'Bình thường' :
                               request.urgency === 'urgent' ? 'Khẩn cấp' : 'Đặc biệt khẩn cấp'}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Badge className={getStatusColor(request.status)}>
                              {getStatusIcon(request.status)}
                              <span className="ml-1">
                                {request.status === 'pending' ? 'Chờ xử lý' :
                                 request.status === 'in-progress' ? 'Đang xử lý' :
                                 request.status === 'scheduled' ? 'Đã lên lịch' :
                                 request.status === 'completed' ? 'Hoàn thành' : 'Đã hủy'}
                              </span>
                            </Badge>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {formatDate(request.submittedAt)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleViewRequest(request)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleScheduleConsultation(request)}
                                disabled={request.status === 'scheduled'}
                              >
                                <Calendar className="h-4 w-4" />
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
        )}

        {activeTab === 'schedules' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Danh sách lịch ({filteredSchedules.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px]">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Khách hàng
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Luật sư
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Thời gian
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Địa điểm
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Trạng thái
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Thao tác
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredSchedules.map((schedule) => (
                        <tr key={schedule.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <User className="h-4 w-4 text-gray-400 mr-2" />
                              <div>
                                <div className="text-sm font-medium text-gray-900">{schedule.customerInfo.name}</div>
                                <div className="text-sm text-gray-500">{schedule.customerInfo.email}</div>
                                <div className="text-sm text-gray-500">{schedule.customerInfo.phone}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{schedule.lawyerName}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{schedule.scheduledDate}</div>
                            <div className="text-sm text-gray-500">{schedule.scheduledTime}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <MapPin className="h-4 w-4 text-gray-400 mr-1" />
                              <span className="text-sm text-gray-900">{schedule.location}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Badge className={getStatusColor(schedule.status)}>
                              {getStatusIcon(schedule.status)}
                              <span className="ml-1">
                                {schedule.status === 'scheduled' ? 'Đã lên lịch' :
                                 schedule.status === 'completed' ? 'Hoàn thành' : 'Đã hủy'}
                              </span>
                            </Badge>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleViewSchedule(schedule)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              {schedule.status === 'scheduled' && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleStartChat(schedule)}
                                  className="text-blue-600 hover:text-blue-900"
                                  title="Bắt đầu chat"
                                >
                                  <MessageCircle className="h-4 w-4" />
                                </Button>
                              )}
                              {schedule.status === 'scheduled' && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleUpdateScheduleStatus(schedule.id, 'completed')}
                                >
                                  <CheckCircle className="h-4 w-4" />
                                </Button>
                              )}
                              {schedule.status === 'scheduled' && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleUpdateScheduleStatus(schedule.id, 'cancelled')}
                                  className="text-red-600 hover:text-red-900"
                                >
                                  <XCircle className="h-4 w-4" />
                                </Button>
                              )}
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
        )}
      </div>

      {/* Schedule Modal */}
      {showScheduleModal && selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium text-gray-900">
                  Lên lịch tư vấn - {selectedRequest.name}
                </h3>
                <Button
                  variant="ghost"
                  onClick={() => setShowScheduleModal(false)}
                >
                  ×
                </Button>
              </div>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              handleCreateSchedule({
                scheduledDate: formData.get('scheduledDate'),
                scheduledTime: formData.get('scheduledTime'),
                lawyerName: formData.get('lawyerName'),
                location: formData.get('location'),
                meetingLink: formData.get('meetingLink'),
                notes: formData.get('notes')
              });
            }}>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Ngày hẹn *</label>
                    <input
                      type="date"
                      name="scheduledDate"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Giờ hẹn *</label>
                    <input
                      type="time"
                      name="scheduledTime"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Luật sư phụ trách *</label>
                  <input
                    type="text"
                    name="lawyerName"
                    required
                    placeholder="Nhập tên luật sư"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Địa điểm tư vấn *</label>
                  <input
                    type="text"
                    name="location"
                    required
                    placeholder="VD: Văn phòng 123, Nguyễn Huệ, Q.1"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Link họp trực (nếu có)</label>
                  <input
                    type="url"
                    name="meetingLink"
                    placeholder="https://meet.google.com/..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Ghi chú</label>
                  <textarea
                    name="notes"
                    rows={3}
                    placeholder="Ghi chú thêm về buổi tư vấn..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  ></textarea>
                </div>
              </div>

              <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowScheduleModal(false)}
                >
                  Hủy
                </Button>
                <Button
                  type="submit"
                >
                  Lên lịch
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {showDetailModal && (selectedRequest || selectedSchedule) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium text-gray-900">
                  {selectedRequest ? 'Chi tiết yêu cầu' : 'Chi tiết lịch tư vấn'}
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
              {selectedRequest && (
                <div className="space-y-4">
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
                    <h4 className="font-medium text-gray-900 mb-2">Nội dung yêu cầu</h4>
                    <div className="space-y-2">
                      <div>
                        <span className="text-gray-600">Dịch vụ: </span>
                        <span className="text-gray-700">{selectedRequest.service}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Mức độ ưu tiên: </span>
                        <Badge variant={selectedRequest.urgency === 'emergency' ? 'destructive' : selectedRequest.urgency === 'urgent' ? 'default' : 'secondary'}>
                          {selectedRequest.urgency === 'normal' ? 'Bình thường' :
                           selectedRequest.urgency === 'urgent' ? 'Khẩn cấp' : 'Đặc biệt khẩn cấp'}
                        </Badge>
                      </div>
                      <div>
                        <span className="text-gray-600">Thời gian mong muốn: </span>
                        <span className="text-gray-700">{selectedRequest.preferredTime || 'Chưa chỉ định'}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Nội dung: </span>
                        <p className="text-gray-700 mt-1">{selectedRequest.message}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {selectedSchedule && (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Thông tin khách hàng</h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-700">{selectedSchedule.customerInfo.name}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Mail className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-700">{selectedSchedule.customerInfo.email}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-700">{selectedSchedule.customerInfo.phone}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Thông tin lịch hẹn</h4>
                    <div className="space-y-2">
                      <div>
                        <span className="text-gray-600">Luật sư: </span>
                        <span className="text-gray-700">{selectedSchedule.lawyerName}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Ngày: </span>
                        <span className="text-gray-700">{selectedSchedule.scheduledDate}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Giờ: </span>
                        <span className="text-gray-700">{selectedSchedule.scheduledTime}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-700">{selectedSchedule.location}</span>
                      </div>
                      {selectedSchedule.meetingLink && (
                        <div className="flex items-center space-x-2">
                          <Video className="h-4 w-4 text-gray-400" />
                          <a href={selectedSchedule.meetingLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                            Tham gia họp trực tuyến
                          </a>
                        </div>
                      )}
                      {selectedSchedule.notes && (
                        <div>
                          <span className="text-gray-600">Ghi chú: </span>
                          <p className="text-gray-700 mt-1">{selectedSchedule.notes}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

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
        </div>
      )}
    </div>
  );
}