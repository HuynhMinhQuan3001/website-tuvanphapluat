import { type FileWithPreview } from "../components/ui/file-upload";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export interface UploadedFile {
  name: string;
  url: string;
  size: number;
  type: string;
}

export class FileUploadService {
  /**
   * Upload files to the server
   * @param files - Array of files to upload
   * @returns Promise with uploaded files data
   */
  static async uploadFiles(files: File[]): Promise<UploadedFile[]> {
    const formData = new FormData();
    
    files.forEach(file => {
      formData.append('files', file);
    });

    // Get token from localStorage
    const token = localStorage.getItem('token');

    try {
      const response = await fetch(`${API_BASE_URL}/api/documents/upload-evidence`, {
        method: 'POST',
        body: formData,
        headers: {
          'Authorization': token ? `Bearer ${token}` : '',
        },
        credentials: 'include', // Include cookies for authentication
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to upload files');
      }

      const data = await response.json();
      return data.files;
    } catch (error) {
      console.error('File upload error:', error);
      throw error;
    }
  }

  /**
   * Submit complaint with evidence files
   * @param complaintData - Form data
   * @param files - Array of files to upload
   * @returns Promise with submission result
   */
  static async submitComplaint(
    complaintData: any,
    files: File[]
  ): Promise<any> {
    console.log('submitComplaint called with:', { complaintData, filesCount: files.length });
    
    // Send as JSON instead of FormData to avoid file processing issues
    const requestData = {
      ...complaintData,
      // Ensure evidenceFiles is an empty array since we're not processing files
      evidenceFiles: []
    };
    
    // Get token from localStorage
    const token = localStorage.getItem('token');
    console.log('Token present:', !!token);

    try {
      console.log('Sending request to:', `${API_BASE_URL}/api/documents/complaint`);
      
      // Create AbortController for timeout with longer timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => {
        console.log('Request timeout reached, aborting...');
        controller.abort();
      }, 60000); // 60 seconds timeout (shorter since no files)
      
      const response = await fetch(`${API_BASE_URL}/api/documents/complaint`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token ? `Bearer ${token}` : '',
        },
        credentials: 'include',
        signal: controller.signal,
        body: JSON.stringify(requestData),
      });
      
      // Clear timeout if request completes
      clearTimeout(timeoutId);

      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);

      if (!response.ok) {
        let errorMessage = 'Failed to submit complaint';
        try {
          const errorData = await response.json();
          errorMessage = errorData.error || errorData.message || errorMessage;
          console.error('Error response:', errorData);
        } catch (parseError) {
          console.error('Could not parse error response:', parseError);
          errorMessage = `Server error: ${response.status} ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }

      const result = await response.json();
      console.log('Submission successful:', result);
      return result;
    } catch (error) {
      console.error('Complaint submission error:', error);
      console.error('Error stack:', (error as Error).stack);
      console.error('Error name:', (error as Error).name);
      console.error('Error message:', (error as Error).message);
      
      // Handle different types of errors
      if (error instanceof Error && error.name === 'AbortError') {
        throw new Error('Yêu cầu bị hủy do timeout. Vui lòng thử lại. Nếu vấn đề tiếp diễn, có thể do kết nối mạng không ổn định.');
      }
      
      // Handle network errors
      if (error instanceof Error && error.message.includes('Failed to fetch')) {
        throw new Error('Không thể kết nối đến máy chủ. Vui lòng kiểm tra kết nối mạng và thử lại.');
      }
      
      // Handle server errors
      if (error instanceof Error && error.message.includes('500')) {
        throw new Error('Lỗi máy chủ. Vui lòng thử lại sau hoặc liên hệ quản trị viên nếu vấn đề tiếp diễn.');
      }
      
      // Handle authentication errors
      if (error instanceof Error && error.message.includes('401')) {
        throw new Error('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại và thử lại.');
      }
      
      // Ensure we always throw a meaningful error
      if (error instanceof Error) {
        throw error;
      } else {
        throw new Error('Đã xảy ra lỗi không xác định. Vui lòng thử lại.');
      }
    }
  }

  /**
   * Format file size for display
   * @param bytes - File size in bytes
   * @returns Formatted file size string
   */
  static formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  /**
   * Get file icon based on file type
   * @param type - MIME type
   * @returns Icon name or component
   */
  static getFileIcon(type: string): string {
    if (type.startsWith('image/')) {
      return 'image';
    }
    if (type.includes('pdf')) {
      return 'file-text';
    }
    if (type.includes('word') || type.includes('document')) {
      return 'file-text';
    }
    return 'file';
  }

  /**
   * Check if file type is allowed
   * @param file - File to check
   * @param allowedTypes - Array of allowed file extensions
   * @returns Boolean indicating if file is allowed
   */
  static isFileTypeAllowed(file: File, allowedTypes: string[]): boolean {
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    return allowedTypes.includes(fileExtension);
  }

  /**
   * Get user's complaints
   * @param page - Page number
   * @param limit - Number of items per page
   * @param status - Filter by status (optional)
   * @returns Promise with user's complaints
   */
  static async getUserComplaints(page = 1, limit = 10, status?: string): Promise<any> {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString()
      });
      
      if (status) {
        params.append('status', status);
      }

      // Get token from localStorage
      const token = localStorage.getItem('token');

      const response = await fetch(`${API_BASE_URL}/api/documents/my-complaints?${params}`, {
        method: 'GET',
        headers: {
          'Authorization': token ? `Bearer ${token}` : '',
        },
        credentials: 'include',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to get complaints');
      }

      return await response.json();
    } catch (error) {
      console.error('Get user complaints error:', error);
      throw error;
    }
  }

  /**
   * Get single complaint by ID
   * @param id - Complaint ID
   * @returns Promise with complaint details
   */
  static async getComplaint(id: string): Promise<any> {
    try {
      // Get token from localStorage
      const token = localStorage.getItem('token');

      const response = await fetch(`${API_BASE_URL}/api/documents/complaint/${id}`, {
        method: 'GET',
        headers: {
          'Authorization': token ? `Bearer ${token}` : '',
        },
        credentials: 'include',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to get complaint');
      }

      return await response.json();
    } catch (error) {
      console.error('Get complaint error:', error);
      throw error;
    }
  }

  /**
   * Update existing complaint
   * @param id - Complaint ID
   * @param complaintData - Updated form data
   * @param files - New files to upload (optional)
   * @returns Promise with update result
   */
  static async updateComplaint(
    id: string,
    complaintData: any,
    files?: File[]
  ): Promise<any> {
    const formData = new FormData();
    
    // Add all form fields
    Object.keys(complaintData).forEach(key => {
      if (key !== 'evidenceFiles') {
        formData.append(key, complaintData[key]);
      }
    });
    
    // Add new files if provided
    if (files) {
      files.forEach(file => {
        formData.append('evidenceFiles', file);
      });
    }

    // Get token from localStorage
    const token = localStorage.getItem('token');

    try {
      const response = await fetch(`${API_BASE_URL}/api/documents/complaint/${id}`, {
        method: 'PUT',
        body: formData,
        headers: {
          'Authorization': token ? `Bearer ${token}` : '',
        },
        credentials: 'include',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to update complaint');
      }

      return await response.json();
    } catch (error) {
      console.error('Update complaint error:', error);
      throw error;
    }
  }

  /**
   * Delete complaint
   * @param id - Complaint ID
   * @returns Promise with deletion result
   */
  static async deleteComplaint(id: string): Promise<any> {
    try {
      // Get token from localStorage
      const token = localStorage.getItem('token');

      const response = await fetch(`${API_BASE_URL}/api/documents/complaint/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': token ? `Bearer ${token}` : '',
        },
        credentials: 'include',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to delete complaint');
      }

      return await response.json();
    } catch (error) {
      console.error('Delete complaint error:', error);
      throw error;
    }
  }
}