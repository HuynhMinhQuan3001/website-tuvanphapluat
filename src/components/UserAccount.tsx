import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { User, Lock, Eye, EyeOff, Shield, Settings, ArrowLeft, Check, X, Key, Calendar, MessageCircle, Clock, MapPin, Bell, BellRing } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from './ui/use-toast';
// @ts-ignore
import realtimeNotificationService from '../services/realtimeNotificationService';

interface UserAccountProps {
  user: { username: string; _id?: string };
  onLogout: () => void;
}

export function UserAccount({ user, onLogout }: UserAccountProps) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'profile' | 'password' | 'appointments' | 'notifications'>('profile');
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [appointmentsLoading, setAppointmentsLoading] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const { toast } = useToast();

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setErrorMessage('Mật khẩu mới không khớp');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setErrorMessage('Mật khẩu mới phải có ít nhất 6 ký tự');
      return;
    }

    setIsLoading(true);

    try {
      await axios.put('/api/auth/change-password', {
        username: user.username,
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword
      });

      setSuccessMessage('Đổi mật khẩu thành công!');
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } catch (err: any) {
      setErrorMessage(err?.response?.data?.message || 'Lỗi đổi mật khẩu');
    } finally {
      setIsLoading(false);
    }
  };

  const togglePasswordVisibility = (field: 'current' | 'new' | 'confirm') => {
    setShowPasswords(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  // Load user appointments on component mount and setup real-time notifications
  useEffect(() => {
    const loadAppointments = async () => {
      try {
        setAppointmentsLoading(true);
        const userStr = localStorage.getItem('user');
        if (userStr) {
          const userData = JSON.parse(userStr);
          // Get schedules for this user
          const response = await axios.get('/api/contact/schedules');
          if (response.data.success) {
            // Filter schedules for this user
            const userSchedules = response.data.schedules.filter((schedule: any) =>
              schedule.customerInfo.email === userData.email
            );
            setAppointments(userSchedules);
          }
        }
      } catch (error) {
        console.error('Error loading appointments:', error);
      } finally {
        setAppointmentsLoading(false);
      }
    };

    const loadNotifications = async () => {
      try {
        const userStr = localStorage.getItem('user');
        if (userStr) {
          const userData = JSON.parse(userStr);
          // Get notifications for this user
          const response = await axios.get('/api/contact/schedules');
          if (response.data.success) {
            // Filter schedules for this user and create notifications
            const userSchedules = response.data.schedules.filter((schedule: any) =>
              schedule.customerInfo.email === userData.email
            );
            
            // Create notifications from schedules
            const scheduleNotifications = userSchedules.map((schedule: any) => ({
              id: `notification-${schedule.id}`,
              type: 'consultation_scheduled',
              title: 'Lịch tư vấn đã được duyệt!',
              message: `Lịch tư vấn của bạn vào ngày ${schedule.scheduledDate} lúc ${schedule.scheduledTime} đã được lên lịch thành công.`,
              timestamp: new Date(schedule.createdAt),
              read: false,
              consultationId: schedule.id
            }));
            
            setNotifications(scheduleNotifications);
          }
        }
      } catch (error) {
        console.error('Error loading notifications:', error);
      }
    };

    // Setup real-time notifications
    const setupRealtimeNotifications = () => {
      const userStr = localStorage.getItem('user');
      if (userStr) {
        const userData = JSON.parse(userStr);
        
        // Request notification permission
        realtimeNotificationService.requestNotificationPermission();
        
        // Connect to real-time notification service
        realtimeNotificationService.connect(userData._id || userData.email);
        
        // Listen for new notifications
        const unsubscribe = realtimeNotificationService.onNotification((notification: any) => {
          console.log('Received real-time notification:', notification);
          
          // Update notifications state
          setNotifications(prev => [notification, ...prev]);
          
          // Show toast notification
          toast({
            title: notification.title,
            description: notification.message,
            duration: 5000,
          });
          
          // Refresh appointments if it's a schedule-related notification
          if (notification.type === 'consultation_scheduled' || notification.type === 'consultation_status_change') {
            loadAppointments();
          }
        });
        
        // Load stored notifications
        const storedNotifications = realtimeNotificationService.getStoredNotifications();
        if (storedNotifications.length > 0) {
          setNotifications(storedNotifications);
        }
        
        // Cleanup on unmount
        return () => {
          unsubscribe();
          realtimeNotificationService.disconnect();
        };
      }
    };

    if (activeTab === 'appointments') {
      loadAppointments();
    }
    
    if (activeTab === 'notifications') {
      loadNotifications();
    }
    
    // Always setup real-time notifications when component mounts
    const cleanup = setupRealtimeNotifications();
    
    return cleanup;
  }, [activeTab, toast]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-8">
          <div className="mx-auto h-16 w-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mb-6">
            <User className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Tài khoản của tôi
          </h1>
          <p className="text-gray-300">
            Quản lý thông tin và cài đặt tài khoản
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-2xl overflow-hidden">
          {/* Tab Navigation */}
          <div className="flex border-b border-white/10">
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex-1 px-6 py-4 text-center font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
                activeTab === 'profile'
                  ? 'bg-white/10 text-white border-b-2 border-purple-500'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <User className="h-5 w-5" />
              <span>Thông tin tài khoản</span>
            </button>
            <button
              onClick={() => setActiveTab('appointments')}
              className={`flex-1 px-6 py-4 text-center font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
                activeTab === 'appointments'
                  ? 'bg-white/10 text-white border-b-2 border-purple-500'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Calendar className="h-5 w-5" />
              <span>Lịch hẹn</span>
            </button>
            <button
              onClick={() => setActiveTab('notifications')}
              className={`flex-1 px-6 py-4 text-center font-medium transition-all duration-200 flex items-center justify-center space-x-2 relative ${
                activeTab === 'notifications'
                  ? 'bg-white/10 text-white border-b-2 border-purple-500'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Bell className="h-5 w-5" />
              <span>Thông báo</span>
              {notifications.length > 0 && (
                <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  {notifications.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('password')}
              className={`flex-1 px-6 py-4 text-center font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
                activeTab === 'password'
                  ? 'bg-white/10 text-white border-b-2 border-purple-500'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Lock className="h-5 w-5" />
              <span>Đổi mật khẩu</span>
            </button>
          </div>

          <div className="p-8">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="space-y-6 animate-fade-in-up">
                <div className="text-center">
                  <div className="mx-auto h-24 w-24 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mb-4">
                    <User className="h-12 w-12 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    {user.username}
                  </h2>
                  <p className="text-gray-300">Thành viên</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                      <Shield className="h-5 w-5 mr-2 text-purple-400" />
                      Thông tin bảo mật
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-400">Tên đăng nhập</p>
                        <p className="text-white font-medium">{user.username}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Trạng thái</p>
                        <p className="text-green-400 font-medium">Đã xác thực</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                      <Settings className="h-5 w-5 mr-2 text-purple-400" />
                      Tùy chọn
                    </h3>
                    <div className="space-y-3">
                      <button
                        onClick={() => setActiveTab('password')}
                        className="w-full text-left px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-white transition-all duration-200 flex items-center justify-between group"
                      >
                        <span className="flex items-center">
                          <Key className="h-4 w-4 mr-2" />
                          Đổi mật khẩu
                        </span>
                        <ArrowLeft className="h-4 w-4 rotate-180 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <button
                    onClick={onLogout}
                    className="w-full md:w-auto px-6 py-3 bg-red-600/20 hover:bg-red-600/30 text-red-300 hover:text-red-200 rounded-lg font-medium transition-all duration-200 border border-red-500/30"
                  >
                    Đăng xuất
                  </button>
                </div>
              </div>
            )}

            {/* Password Change Tab */}
            {activeTab === 'password' && (
              <div className="max-w-md mx-auto space-y-6 animate-fade-in-up">
                <div className="text-center">
                  <div className="mx-auto h-16 w-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mb-4">
                    <Lock className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    Đổi mật khẩu
                  </h2>
                  <p className="text-gray-300">
                    Đảm bảo bảo mật cho tài khoản của bạn
                  </p>
                </div>

                {successMessage && (
                  <div className="bg-green-500/20 border border-green-500/50 rounded-lg p-4 flex items-center">
                    <Check className="h-5 w-5 text-green-400 mr-3 flex-shrink-0" />
                    <p className="text-sm text-green-300">{successMessage}</p>
                  </div>
                )}

                {errorMessage && (
                  <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 flex items-center">
                    <X className="h-5 w-5 text-red-400 mr-3 flex-shrink-0" />
                    <p className="text-sm text-red-300">{errorMessage}</p>
                  </div>
                )}

                <form onSubmit={handlePasswordChange} className="space-y-6">
                  <div>
                    <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-200 mb-2">
                      Mật khẩu hiện tại
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        id="currentPassword"
                        type={showPasswords.current ? 'text' : 'password'}
                        required
                        value={passwordData.currentPassword}
                        onChange={(e) => setPasswordData(prev => ({ ...prev, currentPassword: e.target.value }))}
                        className="appearance-none rounded-lg relative block w-full pl-10 pr-10 py-3 bg-white/10 border border-white/20 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm"
                        placeholder="Nhập mật khẩu hiện tại"
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                        onClick={() => togglePasswordVisibility('current')}
                      >
                        {showPasswords.current ? (
                          <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-300" />
                        ) : (
                          <Eye className="h-5 w-5 text-gray-400 hover:text-gray-300" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="newPassword" className="block text-sm font-medium text-gray-200 mb-2">
                      Mật khẩu mới
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Key className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        id="newPassword"
                        type={showPasswords.new ? 'text' : 'password'}
                        required
                        value={passwordData.newPassword}
                        onChange={(e) => setPasswordData(prev => ({ ...prev, newPassword: e.target.value }))}
                        className="appearance-none rounded-lg relative block w-full pl-10 pr-10 py-3 bg-white/10 border border-white/20 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm"
                        placeholder="Nhập mật khẩu mới"
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                        onClick={() => togglePasswordVisibility('new')}
                      >
                        {showPasswords.new ? (
                          <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-300" />
                        ) : (
                          <Eye className="h-5 w-5 text-gray-400 hover:text-gray-300" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-200 mb-2">
                      Xác nhận mật khẩu mới
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Key className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        id="confirmPassword"
                        type={showPasswords.confirm ? 'text' : 'password'}
                        required
                        value={passwordData.confirmPassword}
                        onChange={(e) => setPasswordData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                        className="appearance-none rounded-lg relative block w-full pl-10 pr-10 py-3 bg-white/10 border border-white/20 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm"
                        placeholder="Nhập lại mật khẩu mới"
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                        onClick={() => togglePasswordVisibility('confirm')}
                      >
                        {showPasswords.confirm ? (
                          <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-300" />
                        ) : (
                          <Eye className="h-5 w-5 text-gray-400 hover:text-gray-300" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <button
                      type="submit"
                      disabled={isLoading || !passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword}
                      className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02]"
                    >
                      {isLoading ? (
                        <div className="flex items-center">
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Đang xử lý...
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <Shield className="h-5 w-5 mr-2" />
                          Đổi mật khẩu
                        </div>
                      )}
                    </button>
                  </div>
                </form>

                <div className="text-center">
                  <button
                    onClick={() => setActiveTab('profile')}
                    className="text-gray-300 hover:text-white transition-colors flex items-center mx-auto"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Quay lại thông tin tài khoản
                  </button>
                </div>
              </div>
            )}

            {/* Appointments Tab */}
            {activeTab === 'appointments' && (
              <div className="space-y-6 animate-fade-in-up">
                <div className="text-center">
                  <div className="mx-auto h-16 w-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mb-4">
                    <Calendar className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    Lịch tư vấn của bạn
                  </h2>
                  <p className="text-gray-300">
                    Quản lý và truy cập các buổi tư vấn đã được lên lịch
                  </p>
                </div>

                {appointmentsLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto"></div>
                    <p className="text-gray-300 mt-4">Đang tải lịch hẹn...</p>
                  </div>
                ) : appointments.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-2">
                      Chưa có lịch hẹn
                    </h3>
                    <p className="text-gray-300 mb-4">
                      Bạn chưa có lịch tư vấn nào được lên lịch.
                    </p>
                    <button
                      onClick={() => navigate('/contact')}
                      className="btn-hover-glow inline-flex items-center bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-all interactive-scale"
                    >
                      Đặt lịch tư vấn
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {appointments.map((appointment: any, index: number) => (
                      <div key={appointment.id} className="bg-white/5 rounded-lg p-6 border border-white/10">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-white mb-2">
                              Buổi tư vấn #{index + 1}
                            </h3>
                            <div className="space-y-2">
                              <div className="flex items-center text-gray-300">
                                <Calendar className="h-4 w-4 mr-2 text-purple-400" />
                                <span>Ngày: {appointment.scheduledDate}</span>
                              </div>
                              <div className="flex items-center text-gray-300">
                                <Clock className="h-4 w-4 mr-2 text-purple-400" />
                                <span>Giờ: {appointment.scheduledTime}</span>
                              </div>
                              <div className="flex items-center text-gray-300">
                                <MapPin className="h-4 w-4 mr-2 text-purple-400" />
                                <span>Địa điểm: {appointment.location}</span>
                              </div>
                              <div className="flex items-center text-gray-300">
                                <User className="h-4 w-4 mr-2 text-purple-400" />
                                <span>Luật sư: {appointment.lawyerName}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              appointment.status === 'scheduled'
                                ? 'bg-green-100 text-green-800'
                                : appointment.status === 'completed'
                                ? 'bg-gray-100 text-gray-800'
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {appointment.status === 'scheduled' ? 'Đã lên lịch' :
                               appointment.status === 'completed' ? 'Đã hoàn thành' : 'Đã hủy'}
                            </span>
                          </div>
                        </div>
                        
                        {appointment.meetingLink && (
                          <div className="mb-4">
                            <a
                              href={appointment.meetingLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors"
                            >
                              <MessageCircle className="h-4 w-4 mr-2" />
                              Tham gia họp trực tuyến
                            </a>
                          </div>
                        )}
                        
                        {appointment.status === 'scheduled' && (
                          <div className="flex space-x-3">
                            <button
                              onClick={() => navigate('/user/consultation-chat', {
                                state: {
                                  consultationId: appointment.id,
                                  customerInfo: appointment.customerInfo,
                                  lawyerName: appointment.lawyerName,
                                  scheduledDate: appointment.scheduledDate,
                                  scheduledTime: appointment.scheduledTime,
                                  location: appointment.location
                                }
                              })}
                              className="btn-hover-glow flex-1 items-center justify-center bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-purple-700 transition-all interactive-scale"
                            >
                              <MessageCircle className="h-4 w-4 mr-2" />
                              Vào phòng chat
                            </button>
                          </div>
                        )}
                        
                        {appointment.notes && (
                          <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                            <p className="text-sm text-blue-800">
                              <span className="font-medium">Ghi chú:</span> {appointment.notes}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="space-y-6 animate-fade-in-up">
                <div className="text-center">
                  <div className="mx-auto h-16 w-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mb-4">
                    <Bell className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    Thông báo của bạn
                  </h2>
                  <p className="text-gray-300">
                    Xem các thông báo về lịch tư vấn
                  </p>
                </div>

                {notifications.length === 0 ? (
                  <div className="text-center py-8">
                    <BellRing className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-2">
                      Chưa có thông báo
                    </h3>
                    <p className="text-gray-300 mb-4">
                      Bạn chưa có thông báo nào.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {notifications.map((notification: any, index: number) => (
                      <div key={notification.id} className={`bg-white/5 rounded-lg p-6 border border-white/10 ${notification.read ? 'opacity-75' : ''}`}>
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-2">
                            <div className={`p-2 rounded-full ${
                              notification.type === 'consultation_scheduled' ? 'bg-green-100 text-green-800' :
                              notification.type === 'consultation_status_change' ? 'bg-blue-100 text-blue-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {notification.type === 'consultation_scheduled' ? (
                                <Check className="h-4 w-4 text-white" />
                              ) : notification.type === 'consultation_status_change' ? (
                                <Bell className="h-4 w-4 text-white" />
                              ) : (
                                <Bell className="h-4 w-4 text-white" />
                              )}
                            </div>
                            <div>
                              <h3 className="text-lg font-semibold text-white mb-1">
                                {notification.title}
                              </h3>
                              <p className="text-sm text-gray-300">
                                {notification.message}
                              </p>
                              <p className="text-xs text-gray-400 mt-2">
                                {new Date(notification.timestamp).toLocaleString('vi-VN')}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              // Mark as read
                              setNotifications(prev =>
                                prev.map(n =>
                                  n.id === notification.id ? { ...n, read: true } : n
                                )
                              );
                              toast({
                                title: "Đã đọc thông báo",
                                description: "Thông báo đã được đánh dấu là đã đọc"
                              });
                            }}
                            className="text-gray-400 hover:text-gray-300 transition-colors"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}