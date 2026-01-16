const WebSocket = require('ws');

// Store connected users
const connectedUsers = new Map();

// Function to send notification to specific user
function sendNotificationToUser(userId, notification) {
  console.log(`Attempting to send notification to user ${userId}:`, notification.type);
  console.log('Connected users:', Array.from(connectedUsers.keys()));
  
  // Try to find user by direct userId first
  let userSocket = connectedUsers.get(userId);
  let foundUserId = userId;
  
  // If not found, try to find by email (since we might be using email as userId)
  if (!userSocket) {
    for (const [connectedUserId, socket] of connectedUsers.entries()) {
      if (connectedUserId === userId || connectedUserId.includes(userId)) {
        userSocket = socket;
        foundUserId = connectedUserId;
        break;
      }
    }
  }
  
  if (userSocket) {
    console.log(`User socket state for ${foundUserId}: ${userSocket.readyState}`);
    if (userSocket.readyState === WebSocket.OPEN) {
      const notificationData = {
        type: 'notification',
        ...notification
      };
      
      userSocket.send(JSON.stringify(notificationData));
      console.log(`✅ Notification sent to user ${foundUserId}:`, notification.type);
      console.log('Notification data:', JSON.stringify(notificationData, null, 2));
      return true;
    } else {
      console.log(`❌ User socket not ready (state: ${userSocket.readyState})`);
    }
  } else {
    console.log(`❌ No socket found for user ${userId}`);
    console.log('Available user IDs:', Array.from(connectedUsers.keys()));
  }
  return false;
}

// Function to broadcast notification to all authenticated users
function broadcastNotification(notification, excludeUserId = null) {
  connectedUsers.forEach((socket, userId) => {
    if (userId !== excludeUserId && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({
        type: 'notification',
        ...notification
      }));
    }
  });
  console.log(`📢 Broadcast notification sent to ${connectedUsers.size - (excludeUserId ? 1 : 0)} users`);
}

// Function to handle user connection
function handleUserConnection(userId, socket) {
  connectedUsers.set(userId, socket);
  console.log(`👤 User connected: ${userId}. Total connected users: ${connectedUsers.size}`);
  
  // Send a test notification to verify connection
  setTimeout(() => {
    const testNotification = {
      type: 'connection_test',
      title: 'Kết nối thành công',
      message: 'Bạn đã kết nối thành công với hệ thống thông báo.',
      timestamp: new Date()
    };
    
    if (socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify(testNotification));
      console.log(`📢 Test notification sent to user ${userId}`);
    }
  }, 1000);
}

// Function to handle user disconnection
function handleUserDisconnection(userId) {
  connectedUsers.delete(userId);
  console.log(`👋 User disconnected: ${userId}. Total connected users: ${connectedUsers.size}`);
}

// Function to get connected users count
function getConnectedUsersCount() {
  return connectedUsers.size;
}

// Function to check if user is connected
function isUserConnected(userId) {
  return connectedUsers.has(userId);
}

// Function to send consultation scheduled notification
function sendConsultationScheduledNotification(userId, consultationData) {
  const notification = {
    type: 'consultation_scheduled',
    title: 'Lịch tư vấn đã được duyệt!',
    message: `Lịch tư vấn của bạn đã được lên lịch thành công.`,
    data: {
      consultation: consultationData,
      scheduledDate: consultationData.scheduledDate,
      scheduledTime: consultationData.scheduledTime,
      lawyerName: consultationData.lawyerName,
      location: consultationData.location,
      meetingLink: consultationData.meetingLink
    },
    timestamp: new Date()
  };
  
  return sendNotificationToUser(userId, notification);
}

// Function to send consultation status change notification
function sendConsultationStatusChangeNotification(userId, consultationData, statusChange) {
  const statusMessages = {
    'completed': {
      title: 'Lịch tư vấn đã hoàn thành!',
      message: 'Buổi tư vấn của bạn đã được hoàn thành. Cảm ơn đã sử dụng dịch vụ.'
    },
    'cancelled': {
      title: 'Lịch tư vấn đã bị hủy!',
      message: 'Lịch tư vấn của bạn đã bị hủy. Vui lòng liên hệ để đặt lịch mới.'
    },
    'rescheduled': {
      title: 'Lịch tư vấn đã được dời lại!',
      message: 'Lịch tư vấn của bạn đã được dời lại. Vui lòng kiểm tra thông tin mới.'
    }
  };
  
  const statusInfo = statusMessages[statusChange] || {
    title: 'Lịch tư vấn có thay đổi!',
    message: 'Lịch tư vấn của bạn có thay đổi. Vui lòng kiểm tra thông tin mới.'
  };
  
  const notification = {
    type: 'consultation_status_change',
    title: statusInfo.title,
    message: statusInfo.message,
    data: {
      consultation: consultationData,
      statusChange,
      previousStatus: consultationData.previousStatus,
      newStatus: statusChange
    },
    timestamp: new Date()
  };
  
  return sendNotificationToUser(userId, notification);
}

module.exports = {
  sendNotificationToUser,
  broadcastNotification,
  handleUserConnection,
  handleUserDisconnection,
  getConnectedUsersCount,
  isUserConnected,
  sendConsultationScheduledNotification,
  sendConsultationStatusChangeNotification
};