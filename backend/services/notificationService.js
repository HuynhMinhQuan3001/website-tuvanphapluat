const nodemailer = require('nodemailer');

// Configure email transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

class NotificationService {
  // Send appointment confirmation email
  async sendAppointmentConfirmation(appointment) {
    try {
      const calendarLink = this.generateGoogleCalendarLink(appointment);
      
      const mailOptions = {
        from: process.env.SMTP_FROM || '"LawMarriage" <info@lawmarriage.vn>',
        to: appointment.customerInfo.email,
        subject: 'Xác nhận lịch tư vấn - LawMarriage',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
            <div style="text-align: center; margin-bottom: 20px;">
              <h1 style="color: #2563eb; margin-bottom: 10px;">LawMarriage</h1>
              <h2 style="color: #333; margin-bottom: 5px;">Xác Nhận Lịch Tư Vấn</h2>
            </div>
            
            <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
              <p style="margin: 0; color: #555;">Kính gửi <strong>${appointment.customerInfo.name}</strong>,</p>
              <p style="margin: 10px 0; color: #555;">Lịch tư vấn của bạn đã được xác nhận với thông tin chi tiết:</p>
            </div>
            
            <div style="margin-bottom: 20px;">
              <h3 style="color: #333; margin-bottom: 10px;">Thông tin lịch hẹn:</h3>
              <ul style="list-style: none; padding: 0; margin: 0;">
                <li style="margin-bottom: 8px;">
                  <strong>Ngày:</strong> ${appointment.scheduledDate}
                </li>
                <li style="margin-bottom: 8px;">
                  <strong>Giờ:</strong> ${appointment.scheduledTime}
                </li>
                <li style="margin-bottom: 8px;">
                  <strong>Luật sư:</strong> ${appointment.lawyerName}
                </li>
                <li style="margin-bottom: 8px;">
                  <strong>Địa điểm:</strong> ${appointment.location}
                </li>
                ${appointment.meetingLink ? `
                <li style="margin-bottom: 8px;">
                  <strong>Link họp trực tuyến:</strong> <a href="${appointment.meetingLink}" style="color: #2563eb;">Tham gia họp</a>
                </li>
                ` : ''}
                ${appointment.notes ? `
                <li style="margin-bottom: 8px;">
                  <strong>Ghi chú:</strong> ${appointment.notes}
                </li>
                ` : ''}
              </ul>
            </div>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${calendarLink}" style="background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block; margin-bottom: 10px;">
                Thêm vào Google Calendar
              </a>
            </div>
            
            <div style="border-top: 1px solid #e0e0e0; padding-top: 20px; margin-top: 20px; text-align: center; color: #666; font-size: 14px;">
              <p style="margin: 0;">Vui lòng đến trước 10 phút để chuẩn bị. Nếu cần thay đổi lịch, vui lòng liên hệ trước 24 giờ.</p>
              <p style="margin: 10px 0;">Hotline: 1900.6199 | Email: info@lawmarriage.vn</p>
            </div>
          </div>
        `
      };

      await transporter.sendMail(mailOptions);
      console.log(`Appointment confirmation sent to ${appointment.customerInfo.email}`);
      return true;
    } catch (error) {
      console.error('Error sending appointment confirmation:', error);
      return false;
    }
  }

  // Send appointment change notification
  async sendAppointmentChangeNotification(appointment, changes) {
    try {
      const mailOptions = {
        from: process.env.SMTP_FROM || '"LawMarriage" <info@lawmarriage.vn>',
        to: appointment.customerInfo.email,
        subject: 'Thay đổi lịch tư vấn - LawMarriage',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
            <div style="text-align: center; margin-bottom: 20px;">
              <h1 style="color: #2563eb; margin-bottom: 10px;">LawMarriage</h1>
              <h2 style="color: #333; margin-bottom: 5px;">Thông Báo Thay Đổi Lịch Tư Vấn</h2>
            </div>
            
            <div style="background-color: #fff3cd; padding: 15px; border-radius: 5px; margin-bottom: 20px; border-left: 4px solid #ffc107;">
              <p style="margin: 0; color: #856404;">Lịch tư vấn của bạn đã được thay đổi. Vui lòng xem thông tin mới bên dưới.</p>
            </div>
            
            <div style="margin-bottom: 20px;">
              <h3 style="color: #333; margin-bottom: 10px;">Thông tin lịch hẹn mới:</h3>
              <ul style="list-style: none; padding: 0; margin: 0;">
                <li style="margin-bottom: 8px;">
                  <strong>Ngày:</strong> ${appointment.scheduledDate}
                </li>
                <li style="margin-bottom: 8px;">
                  <strong>Giờ:</strong> ${appointment.scheduledTime}
                </li>
                <li style="margin-bottom: 8px;">
                  <strong>Luật sư:</strong> ${appointment.lawyerName}
                </li>
                <li style="margin-bottom: 8px;">
                  <strong>Địa điểm:</strong> ${appointment.location}
                </li>
                ${appointment.meetingLink ? `
                <li style="margin-bottom: 8px;">
                  <strong>Link họp trực tuyến:</strong> <a href="${appointment.meetingLink}" style="color: #2563eb;">Tham gia họp</a>
                </li>
                ` : ''}
              </ul>
            </div>
            
            ${changes.length > 0 ? `
            <div style="margin-bottom: 20px;">
              <h3 style="color: #333; margin-bottom: 10px;">Các thay đổi:</h3>
              <ul style="padding-left: 20px; margin: 0;">
                ${changes.map(change => `<li style="margin-bottom: 5px; color: #666;">${change}</li>`).join('')}
              </ul>
            </div>
            ` : ''}
            
            <div style="border-top: 1px solid #e0e0e0; padding-top: 20px; margin-top: 20px; text-align: center; color: #666; font-size: 14px;">
              <p style="margin: 0;">Nếu bạn có câu hỏi nào, vui lòng liên hệ với chúng tôi.</p>
              <p style="margin: 10px 0;">Hotline: 1900.6199 | Email: info@lawmarriage.vn</p>
            </div>
          </div>
        `
      };

      await transporter.sendMail(mailOptions);
      console.log(`Appointment change notification sent to ${appointment.customerInfo.email}`);
      return true;
    } catch (error) {
      console.error('Error sending appointment change notification:', error);
      return false;
    }
  }

  // Send appointment cancellation notification
  async sendAppointmentCancellationNotification(appointment, reason) {
    try {
      const mailOptions = {
        from: process.env.SMTP_FROM || '"LawMarriage" <info@lawmarriage.vn>',
        to: appointment.customerInfo.email,
        subject: 'Hủy lịch tư vấn - LawMarriage',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
            <div style="text-align: center; margin-bottom: 20px;">
              <h1 style="color: #dc3545; margin-bottom: 10px;">LawMarriage</h1>
              <h2 style="color: #333; margin-bottom: 5px;">Thông Báo Hủy Lịch Tư Vấn</h2>
            </div>
            
            <div style="background-color: #f8d7da; padding: 15px; border-radius: 5px; margin-bottom: 20px; border-left: 4px solid #dc3545;">
              <p style="margin: 0; color: #721c24;">Lịch tư vấn của bạn đã bị hủy.</p>
            </div>
            
            <div style="margin-bottom: 20px;">
              <h3 style="color: #333; margin-bottom: 10px;">Thông tin lịch hẹn bị hủy:</h3>
              <ul style="list-style: none; padding: 0; margin: 0;">
                <li style="margin-bottom: 8px;">
                  <strong>Ngày:</strong> ${appointment.scheduledDate}
                </li>
                <li style="margin-bottom: 8px;">
                  <strong>Giờ:</strong> ${appointment.scheduledTime}
                </li>
                <li style="margin-bottom: 8px;">
                  <strong>Luật sư:</strong> ${appointment.lawyerName}
                </li>
                <li style="margin-bottom: 8px;">
                  <strong>Địa điểm:</strong> ${appointment.location}
                </li>
              </ul>
            </div>
            
            ${reason ? `
            <div style="margin-bottom: 20px;">
              <h3 style="color: #333; margin-bottom: 10px;">Lý do hủy:</h3>
              <p style="margin: 0; color: #666;">${reason}</p>
            </div>
            ` : ''}
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="https://lawmarriage.vn/contact" style="background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">
                Đặt lịch mới
              </a>
            </div>
            
            <div style="border-top: 1px solid #e0e0e0; padding-top: 20px; margin-top: 20px; text-align: center; color: #666; font-size: 14px;">
              <p style="margin: 0;">Chúng tôi rất tiếc vì sự bất tiện này. Vui lòng đặt lịch mới để được tư vấn.</p>
              <p style="margin: 10px 0;">Hotline: 1900.6199 | Email: info@lawmarriage.vn</p>
            </div>
          </div>
        `
      };

      await transporter.sendMail(mailOptions);
      console.log(`Appointment cancellation notification sent to ${appointment.customerInfo.email}`);
      return true;
    } catch (error) {
      console.error('Error sending appointment cancellation notification:', error);
      return false;
    }
  }

  // Generate Google Calendar link
  generateGoogleCalendarLink(appointment) {
    try {
      const startTime = new Date(`${appointment.scheduledDate} ${appointment.scheduledTime}`);
      const endTime = new Date(startTime.getTime() + 60 * 60 * 1000); // +1 hour
      
      const title = `Tư vấn pháp lý với ${appointment.lawyerName}`;
      const details = `Dịch vụ: ${appointment.customerInfo.service}\nLuật sư: ${appointment.lawyerName}\n${appointment.notes ? `Ghi chú: ${appointment.notes}` : ''}`;
      
      return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startTime.toISOString().replace(/-|:|\.\d\d\d/g, '')}/${endTime.toISOString().replace(/-|:|\.\d\d\d/g, '')}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(appointment.location)}`;
    } catch (error) {
      console.error('Error generating Google Calendar link:', error);
      return '#';
    }
  }

  // Send reminder email
  async sendReminderEmail(appointment, hoursBefore) {
    try {
      const timeText = hoursBefore >= 24 ? `${Math.floor(hoursBefore / 24)} ngày` : `${hoursBefore} giờ`;
      
      const mailOptions = {
        from: process.env.SMTP_FROM || '"LawMarriage" <info@lawmarriage.vn>',
        to: appointment.customerInfo.email,
        subject: `Nhắc lịch: Tư vấn sau ${timeText} - LawMarriage`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
            <div style="text-align: center; margin-bottom: 20px;">
              <h1 style="color: #2563eb; margin-bottom: 10px;">LawMarriage</h1>
              <h2 style="color: #333; margin-bottom: 5px;">Nhắc Lịch Tư Vấn</h2>
            </div>
            
            <div style="background-color: #d1ecf1; padding: 15px; border-radius: 5px; margin-bottom: 20px; border-left: 4px solid #17a2b8;">
              <p style="margin: 0; color: #0c5460;">Bạn có lịch tư vấn sau ${timeText}.</p>
            </div>
            
            <div style="margin-bottom: 20px;">
              <h3 style="color: #333; margin-bottom: 10px;">Thông tin lịch hẹn:</h3>
              <ul style="list-style: none; padding: 0; margin: 0;">
                <li style="margin-bottom: 8px;">
                  <strong>Ngày:</strong> ${appointment.scheduledDate}
                </li>
                <li style="margin-bottom: 8px;">
                  <strong>Giờ:</strong> ${appointment.scheduledTime}
                </li>
                <li style="margin-bottom: 8px;">
                  <strong>Luật sư:</strong> ${appointment.lawyerName}
                </li>
                <li style="margin-bottom: 8px;">
                  <strong>Địa điểm:</strong> ${appointment.location}
                </li>
                ${appointment.meetingLink ? `
                <li style="margin-bottom: 8px;">
                  <strong>Link họp trực tuyến:</strong> <a href="${appointment.meetingLink}" style="color: #2563eb;">Tham gia họp</a>
                </li>
                ` : ''}
              </ul>
            </div>
            
            <div style="border-top: 1px solid #e0e0e0; padding-top: 20px; margin-top: 20px; text-align: center; color: #666; font-size: 14px;">
              <p style="margin: 0;">Vui lòng chuẩn bị các giấy tờ cần thiết và đến trước 10 phút.</p>
              <p style="margin: 10px 0;">Hotline: 1900.6199 | Email: info@lawmarriage.vn</p>
            </div>
          </div>
        `
      };

      await transporter.sendMail(mailOptions);
      console.log(`Reminder email sent to ${appointment.customerInfo.email}`);
      return true;
    } catch (error) {
      console.error('Error sending reminder email:', error);
      return false;
    }
  }
}

module.exports = new NotificationService();