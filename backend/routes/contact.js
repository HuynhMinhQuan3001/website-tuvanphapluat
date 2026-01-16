const express = require('express');
const router = express.Router();
const notificationService = require('../services/notificationService');
const realtimeNotificationService = require('../services/realtimeNotificationService');

// Mock storage for contact requests (in production, you'd save to database)
let contactRequests = [];
let consultationSchedules = []; // Lưu lịch tư vấn đã duyệt

// Add some sample data for testing
const sampleContactRequests = [
  {
    id: '1',
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@email.com',
    phone: '0901234567',
    service: 'Tư vấn ly hôn',
    urgency: 'normal',
    preferredTime: 'Sáng thứ 2',
    message: 'Tôi cần tư vấn về thủ tục ly hôn',
    submittedAt: new Date('2025-12-01T10:00:00'),
    status: 'pending'
  },
  {
    id: '2',
    name: 'Trần Thị B',
    email: 'tranthib@email.com',
    phone: '0912345678',
    service: 'Tư vấn đất đai',
    urgency: 'urgent',
    preferredTime: 'Chiều thứ 3',
    message: 'Vấn đề tranh chấp đất đai với hàng xóm',
    submittedAt: new Date('2025-12-02T14:30:00'),
    status: 'pending'
  }
];

const sampleConsultationSchedules = [
  {
    id: '101',
    contactRequestId: '1',
    customerInfo: {
      name: 'Nguyễn Văn A',
      email: 'nguyenvana@email.com',
      phone: '0901234567',
      service: 'Tư vấn ly hôn'
    },
    scheduledDate: '2025-12-10',
    scheduledTime: '09:00',
    lawyerName: 'Luật sư Nguyễn Văn C',
    location: 'Văn phòng 123, Nguyễn Huệ, Q.1',
    meetingLink: 'https://meet.google.com/abc123',
    notes: 'Khách hàng cần chuẩn bị giấy tờ liên quan',
    status: 'scheduled',
    createdAt: new Date('2025-12-05T10:00:00'),
    updatedAt: new Date('2025-12-05T10:00:00')
  },
  {
    id: '102',
    contactRequestId: '2',
    customerInfo: {
      name: 'Trần Thị B',
      email: 'tranthib@email.com',
      phone: '0912345678',
      service: 'Tư vấn đất đai'
    },
    scheduledDate: '2025-12-11',
    scheduledTime: '14:00',
    lawyerName: 'Luật sư Lê Thị D',
    location: 'Văn phòng 456, Lê Lợi, Q.3',
    meetingLink: 'https://meet.google.com/def456',
    notes: 'Cần mang theo giấy tờ sở hữu',
    status: 'scheduled',
    createdAt: new Date('2025-12-06T09:00:00'),
    updatedAt: new Date('2025-12-06T09:00:00')
  }
];

// Initialize with sample data if empty
if (contactRequests.length === 0) {
  contactRequests = [...sampleContactRequests];
}

if (consultationSchedules.length === 0) {
  consultationSchedules = [...sampleConsultationSchedules];
}

// POST /api/contact - Handle contact form submission
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, service, urgency, preferredTime, message, userId, username, isAuthenticated } = req.body;

    // Validate required fields
    if (!name || !email || !phone || !message) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng điền đầy đủ các trường bắt buộc'
      });
    }

    // Create contact request object
    const contactRequest = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      service,
      urgency: urgency || 'normal',
      preferredTime,
      message,
      submittedAt: new Date(),
      status: 'pending',
      // Add user information if authenticated
      userId: userId || email, // Use email as userId if no userId provided
      username: username || name, // Use name as username if no username provided
      isAuthenticated: isAuthenticated || false
    };

    // Store contact request
    contactRequests.push(contactRequest);

    // Log the request
    console.log('📞 New contact request received:');
    console.log(`   Name: ${name}`);
    console.log(`   Email: ${email}`);
    console.log(`   Phone: ${phone}`);
    console.log(`   Service: ${service || 'Not specified'}`);
    console.log(`   Urgency: ${urgency || 'normal'}`);
    console.log(`   Preferred Time: ${preferredTime || 'Not specified'}`);
    console.log(`   Message: ${message.substring(0, 100)}${message.length > 100 ? '...' : ''}`);

    // Send email notification (mock)
    console.log('📧 Email notification sent to admin');

    // Auto-response based on urgency
    let responseTime;
    switch (urgency) {
      case 'emergency':
        responseTime = 'trong 2 giờ';
        break;
      case 'urgent':
        responseTime = 'trong 24 giờ';
        break;
      default:
        responseTime = 'trong 24-48 giờ';
    }

    res.status(200).json({
      success: true,
      message: `Yêu cầu tư vấn của bạn đã được gửi thành công! Chúng tôi sẽ liên hệ lại ${responseTime}.`,
      requestId: contactRequest.id,
      expectedResponseTime: responseTime
    });

  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({
      success: false,
      message: 'Có lỗi xảy ra khi xử lý yêu cầu. Vui lòng thử lại sau.'
    });
  }
});

// GET /api/contact - Get all contact requests (admin only)
router.get('/', async (req, res) => {
  try {
    // In production, add admin authentication here
    res.status(200).json({
      success: true,
      requests: contactRequests,
      total: contactRequests.length
    });
  } catch (error) {
    console.error('Error fetching contact requests:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi lấy danh sách yêu cầu liên hệ'
    });
  }
});

// GET /api/contact/all - Get all contact requests for admin chat (admin only)
router.get('/all', async (req, res) => {
  try {
    // Combine contact requests and consultation schedules for admin chat
    const allUsers = [...contactRequests];
    
    // Add consultation schedule information to contact requests
    const enrichedUsers = allUsers.map(request => {
      const consultation = consultationSchedules.find(schedule => schedule.contactRequestId === request.id);
      return {
        ...request,
        consultationDate: consultation ? consultation.scheduledDate : null,
        consultationTime: consultation ? consultation.scheduledTime : null,
        consultationLocation: consultation ? consultation.location : null,
        lawyer: consultation ? consultation.lawyerName : null,
        consultationId: consultation ? consultation.id : null
      };
    });
    
    res.status(200).json(enrichedUsers);
  } catch (error) {
    console.error('Error fetching all contact requests:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi lấy danh sách tất cả yêu cầu liên hệ'
    });
  }
});

// GET /api/contact/schedules - Get all consultation schedules (admin only)
router.get('/schedules', async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      schedules: consultationSchedules,
      total: consultationSchedules.length
    });
  } catch (error) {
    console.error('Error fetching consultation schedules:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi lấy danh sách lịch tư vấn'
    });
  }
});

// PUT /api/contact/schedule/:id/status - Update consultation status (admin only)
router.put('/schedule/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;
    
    const scheduleIndex = consultationSchedules.findIndex(schedule => schedule.id === id);
    
    if (scheduleIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy lịch tư vấn'
      });
    }
    
    const previousStatus = consultationSchedules[scheduleIndex].status;
    consultationSchedules[scheduleIndex].status = status;
    consultationSchedules[scheduleIndex].updatedAt = new Date();
    if (notes) {
      consultationSchedules[scheduleIndex].notes = notes;
    }
    
    // Cập nhật trạng thái yêu cầu liên hệ tương ứng
    const contactRequestIndex = contactRequests.findIndex(req => req.id === consultationSchedules[scheduleIndex].contactRequestId);
    if (contactRequestIndex !== -1) {
      if (status === 'completed') {
        contactRequests[contactRequestIndex].status = 'completed';
      } else if (status === 'cancelled') {
        contactRequests[contactRequestIndex].status = 'pending';
      }
    }
    
    // Gửi thông báo khi có thay đổi
    try {
      const consultation = consultationSchedules[scheduleIndex];
      
      if (status === 'cancelled' && previousStatus !== 'cancelled') {
        // Gửi thông báo hủy lịch
        await notificationService.sendAppointmentCancellationNotification(consultation, notes);
        console.log('✅ Appointment cancellation notification sent');
        
        // Gửi thông báo realtime cho user
        const contactRequest = contactRequests.find(req => req.id === consultation.contactRequestId);
        if (contactRequest && contactRequest.userId) {
          realtimeNotificationService.sendConsultationStatusChangeNotification(
            contactRequest.userId,
            consultation,
            'cancelled'
          );
          console.log('✅ Realtime cancellation notification sent to user');
        }
      } else if (status !== previousStatus && status !== 'cancelled') {
        // Gửi thông báo thay đổi lịch
        const changes = [];
        if (consultation.scheduledDate) changes.push(`Ngày: ${consultation.scheduledDate}`);
        if (consultation.scheduledTime) changes.push(`Giờ: ${consultation.scheduledTime}`);
        if (consultation.lawyerName) changes.push(`Luật sư: ${consultation.lawyerName}`);
        if (consultation.location) changes.push(`Địa điểm: ${consultation.location}`);
        
        await notificationService.sendAppointmentChangeNotification(consultation, changes);
        console.log('✅ Appointment change notification sent');
        
        // Gửi thông báo realtime cho user
        const contactRequest = contactRequests.find(req => req.id === consultation.contactRequestId);
        if (contactRequest && contactRequest.userId) {
          realtimeNotificationService.sendConsultationStatusChangeNotification(
            contactRequest.userId,
            consultation,
            status === 'completed' ? 'completed' : 'rescheduled'
          );
          console.log('✅ Realtime status change notification sent to user');
        }
      }
    } catch (error) {
      console.error('❌ Error sending appointment notification:', error);
    }
    
    res.status(200).json({
      success: true,
      message: 'Cập nhật trạng thái lịch tư vấn thành công',
      schedule: consultationSchedules[scheduleIndex]
    });
  } catch (error) {
    console.error('Error updating consultation status:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi cập nhật trạng thái lịch tư vấn'
    });
  }
});

// GET /api/contact/:id - Get specific contact request (admin only)
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const request = contactRequests.find(req => req.id === id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy yêu cầu liên hệ'
      });
    }

    res.status(200).json({
      success: true,
      request
    });
  } catch (error) {
    console.error('Error fetching contact request:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi lấy thông tin yêu cầu liên hệ'
    });
  }
});

// PUT /api/contact/:id/status - Update request status (admin only)
router.put('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const requestIndex = contactRequests.findIndex(req => req.id === id);
    
    if (requestIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy yêu cầu liên hệ'
      });
    }
    
    contactRequests[requestIndex].status = status;
    contactRequests[requestIndex].updatedAt = new Date();
    
    res.status(200).json({
      success: true,
      message: 'Cập nhật trạng thái thành công',
      request: contactRequests[requestIndex]
    });
  } catch (error) {
    console.error('Error updating contact request status:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi cập nhật trạng thái yêu cầu'
    });
  }
});

// POST /api/contact/:id/schedule - Create consultation schedule (admin only)
router.post('/:id/schedule', async (req, res) => {
  try {
    const { id } = req.params;
    const { scheduledDate, scheduledTime, lawyerName, location, notes, meetingLink } = req.body;
    
    const requestIndex = contactRequests.findIndex(req => req.id === id);
    
    if (requestIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy yêu cầu liên hệ'
      });
    }
    
    // Tạo lịch tư vấn mới
    const consultation = {
      id: Date.now().toString(),
      contactRequestId: id,
      customerInfo: {
        name: contactRequests[requestIndex].name,
        email: contactRequests[requestIndex].email,
        phone: contactRequests[requestIndex].phone,
        service: contactRequests[requestIndex].service
      },
      scheduledDate,
      scheduledTime,
      lawyerName,
      location,
      meetingLink,
      notes,
      status: 'scheduled', // scheduled, completed, cancelled
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    consultationSchedules.push(consultation);
    
    // Cập nhật trạng thái yêu cầu liên hệ
    contactRequests[requestIndex].status = 'scheduled';
    contactRequests[requestIndex].scheduledAt = new Date();
    
    console.log('📅 New consultation scheduled:');
    console.log(`   Customer: ${contactRequests[requestIndex].name}`);
    console.log(`   Date: ${scheduledDate} at ${scheduledTime}`);
    console.log(`   Lawyer: ${lawyerName}`);
    console.log('💾 Updated contact request:', contactRequests[requestIndex]);
    console.log('💾 Added consultation schedule:', consultation);
    console.log('💾 Total schedules:', consultationSchedules.length);
    
    // Gửi email xác nhận lịch tư vấn
    try {
      await notificationService.sendAppointmentConfirmation(consultation);
      console.log('✅ Appointment confirmation email sent');
      
      // Gửi thông báo realtime cho user
      const contactRequest = contactRequests[requestIndex];
      console.log('Checking contact request for notification:', contactRequest);
      
      if (contactRequest) {
        const userId = contactRequest.userId || contactRequest.email; // Use email as fallback
        console.log(`Sending notification to userId: ${userId}`);
        
        if (userId) {
          const notificationResult = realtimeNotificationService.sendConsultationScheduledNotification(userId, consultation);
          console.log(`✅ Realtime notification result: ${notificationResult ? 'success' : 'failed'}`);
          
          // Also try to send direct notification if the first attempt failed
          if (!notificationResult && contactRequest.email) {
            console.log('Trying with email as userId:', contactRequest.email);
            const emailResult = realtimeNotificationService.sendConsultationScheduledNotification(contactRequest.email, consultation);
            console.log(`✅ Email notification result: ${emailResult ? 'success' : 'failed'}`);
          }
        } else {
          console.log('❌ No userId found for notification');
        }
      }
    } catch (error) {
      console.error('❌ Error sending appointment confirmation:', error);
    }
    
    res.status(201).json({
      success: true,
      message: 'Đã lên lịch tư vấn thành công',
      consultation
    });
  } catch (error) {
    console.error('Error scheduling consultation:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi lên lịch tư vấn'
    });
  }
});

// POST /api/contact/seed-sample-data - Create sample data for testing
router.post('/seed-sample-data', async (req, res) => {
  try {
    // Add sample contact requests
    const sampleContactRequests = [
      {
        id: Date.now().toString(),
        name: 'Nguyễn Văn A',
        email: 'nguyenvana@email.com',
        phone: '0901234567',
        service: 'Tư vấn ly hôn',
        urgency: 'normal',
        preferredTime: 'Sáng thứ 2',
        message: 'Tôi cần tư vấn về thủ tục ly hôn',
        submittedAt: new Date(),
        status: 'pending'
      },
      {
        id: (Date.now() + 1).toString(),
        name: 'Trần Thị B',
        email: 'tranthib@email.com',
        phone: '0912345678',
        service: 'Tư vấn đất đai',
        urgency: 'urgent',
        preferredTime: 'Chiều thứ 3',
        message: 'Vấn đề tranh chấp đất đai với hàng xóm',
        submittedAt: new Date(),
        status: 'pending'
      }
    ];

    // Add sample consultation schedules
    const sampleConsultationSchedules = [
      {
        id: (Date.now() + 100).toString(),
        contactRequestId: sampleContactRequests[0].id,
        customerInfo: {
          name: sampleContactRequests[0].name,
          email: sampleContactRequests[0].email,
          phone: sampleContactRequests[0].phone,
          service: sampleContactRequests[0].service
        },
        scheduledDate: '2025-12-15',
        scheduledTime: '09:00',
        lawyerName: 'Luật sư Nguyễn Văn C',
        location: 'Văn phòng 123, Nguyễn Huệ, Q.1',
        meetingLink: 'https://meet.google.com/abc123',
        notes: 'Khách hàng cần chuẩn bị giấy tờ liên quan',
        status: 'scheduled',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: (Date.now() + 101).toString(),
        contactRequestId: sampleContactRequests[1].id,
        customerInfo: {
          name: sampleContactRequests[1].name,
          email: sampleContactRequests[1].email,
          phone: sampleContactRequests[1].phone,
          service: sampleContactRequests[1].service
        },
        scheduledDate: '2025-12-16',
        scheduledTime: '14:00',
        lawyerName: 'Luật sư Lê Thị D',
        location: 'Văn phòng 456, Lê Lợi, Q.3',
        meetingLink: 'https://meet.google.com/def456',
        notes: 'Cần mang theo giấy tờ sở hữu',
        status: 'scheduled',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    // Push to existing arrays
    contactRequests.push(...sampleContactRequests);
    consultationSchedules.push(...sampleConsultationSchedules);

    res.status(200).json({
      success: true,
      message: 'Đã tạo dữ liệu mẫu thành công',
      data: {
        contactRequests: sampleContactRequests.length,
        consultationSchedules: sampleConsultationSchedules.length
      }
    });
  } catch (error) {
    console.error('Error creating sample data:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi tạo dữ liệu mẫu'
    });
  }
});

module.exports = router;