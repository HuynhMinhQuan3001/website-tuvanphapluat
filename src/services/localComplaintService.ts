import { ComplaintFormData } from "../shared/document-schema";

const STORAGE_KEY = 'lawmarriage_complaints';

export interface SavedComplaint extends ComplaintFormData {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export class LocalComplaintService {
  /**
   * Lấy tất cả các đơn đã lưu
   */
  static getComplaints(): SavedComplaint[] {
    try {
      const complaintsJson = localStorage.getItem(STORAGE_KEY);
      if (!complaintsJson) {
        console.log('No complaints found in localStorage');
        return [];
      }
      const complaints = JSON.parse(complaintsJson);
      console.log('Loaded complaints from localStorage:', complaints.length);
      return complaints;
    } catch (error) {
      console.error('Error loading complaints from localStorage:', error);
      return [];
    }
  }

  /**
   * Lưu đơn mới vào localStorage
   */
  static saveComplaint(complaintData: ComplaintFormData): SavedComplaint {
    try {
      const complaints = this.getComplaints();
      const newComplaint: SavedComplaint = {
        ...complaintData,
        id: this.generateId(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      complaints.push(newComplaint);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints));
      console.log('Complaint saved to localStorage:', newComplaint.id);
      
      return newComplaint;
    } catch (error) {
      console.error('Error saving complaint to localStorage:', error);
      throw new Error('Không thể lưu đơn. Vui lòng thử lại.');
    }
  }

  /**
   * Cập nhật đơn đã có
   */
  static updateComplaint(id: string, complaintData: Partial<ComplaintFormData>): SavedComplaint | null {
    try {
      const complaints = this.getComplaints();
      const index = complaints.findIndex(c => c.id === id);
      
      if (index === -1) {
        console.error('Complaint not found for update:', id);
        throw new Error('Không tìm thấy đơn cần cập nhật');
      }

      const updatedComplaint: SavedComplaint = {
        ...complaints[index],
        ...complaintData,
        id, // Đảm bảo ID không bị thay đổi
        updatedAt: new Date().toISOString(),
      };

      complaints[index] = updatedComplaint;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints));
      console.log('Complaint updated in localStorage:', id);
      
      return updatedComplaint;
    } catch (error) {
      console.error('Error updating complaint in localStorage:', error);
      throw new Error('Không thể cập nhật đơn. Vui lòng thử lại.');
    }
  }

  /**
   * Xóa đơn
   */
  static deleteComplaint(id: string): boolean {
    try {
      const complaints = this.getComplaints();
      const filteredComplaints = complaints.filter(c => c.id !== id);
      
      if (filteredComplaints.length === complaints.length) {
        console.error('Complaint not found for deletion:', id);
        return false; // Không tìm thấy đơn để xóa
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredComplaints));
      console.log('Complaint deleted from localStorage:', id);
      return true;
    } catch (error) {
      console.error('Error deleting complaint from localStorage:', error);
      throw new Error('Không thể xóa đơn. Vui lòng thử lại.');
    }
  }

  /**
   * Lấy đơn theo ID
   */
  static getComplaint(id: string): SavedComplaint | null {
    try {
      const complaints = this.getComplaints();
      const complaint = complaints.find(c => c.id === id) || null;
      console.log('Getting complaint from localStorage:', id, complaint ? 'found' : 'not found');
      return complaint;
    } catch (error) {
      console.error('Error getting complaint from localStorage:', error);
      return null;
    }
  }

  /**
   * Tạo ID ngẫu nhiên
   */
  private static generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}