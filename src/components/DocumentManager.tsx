import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { LocalComplaintService, type SavedComplaint } from "../services/localComplaintService";
import { documentTypeLabels, type DocumentType } from "../shared/document-schema";
import { useToast } from "./ui/use-toast";
import { 
  FileText, 
  Calendar, 
  User, 
  Eye, 
  Edit, 
  Trash2, 
  Plus,
  Search,
  Filter,
  Download
} from "lucide-react";
import { Input } from "./ui/input";

interface DocumentManagerProps {
  onEditComplaint?: (complaint: SavedComplaint) => void;
  onViewComplaint?: (complaint: SavedComplaint) => void;
}

export function DocumentManager({ onEditComplaint, onViewComplaint }: DocumentManagerProps) {
  // Get user from localStorage
  const [user, setUser] = useState<{ username: string } | null>(null);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    const username = localStorage.getItem('username');
    
    if (userStr) {
      try {
        const userData = JSON.parse(userStr);
        setUser(userData);
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    } else if (username) {
      setUser({ username });
    }
  }, []);
  const [complaints, setComplaints] = useState<SavedComplaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    loadComplaints();
  }, []);

  const loadComplaints = () => {
    if (!user) {
      setError("Bạn cần đăng nhập để xem các đơn đã tạo");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const savedComplaints = LocalComplaintService.getComplaints();
      setComplaints(savedComplaints);
      setError(null);
    } catch (err) {
      setError("Đã xảy ra lỗi khi tải danh sách đơn");
      console.error('Error loading complaints:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bạn có chắc chắn muốn xóa đơn này?")) {
      return;
    }

    try {
      const success = LocalComplaintService.deleteComplaint(id);
      
      if (success) {
        toast({
          title: "Thành công",
          description: "Đơn đã được xóa thành công",
        });
        loadComplaints(); // Refresh list
      } else {
        toast({
          title: "Lỗi",
          description: "Không tìm thấy đơn để xóa",
          variant: "destructive",
        });
      }
    } catch (err) {
      toast({
        title: "Lỗi",
        description: "Đã xảy ra lỗi khi xóa đơn",
        variant: "destructive",
      });
      console.error('Error deleting complaint:', err);
    }
  };

  const handleView = (complaint: SavedComplaint) => {
    if (onViewComplaint) {
      onViewComplaint(complaint);
    }
  };

  const handleEdit = (complaint: SavedComplaint) => {
    if (onEditComplaint) {
      onEditComplaint(complaint);
    }
  };

  const handleDownload = (complaint: SavedComplaint) => {
    // Import generateDocx dynamically to avoid circular imports
    import("../utils/generateDocx").then(({ generateDocx }) => {
      generateDocx(complaint);
    });
  };

  const filteredComplaints = complaints.filter(complaint => {
    const title = `Đơn tố cáo - ${documentTypeLabels[complaint.documentType] || complaint.documentType}`;
    const summary = `Đơn tố cáo của ${complaint.complainantName} đối với ${complaint.accusedName}`;
    return title.toLowerCase().includes(searchTerm.toLowerCase()) ||
           summary.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="p-8 text-center">
            <FileText className="h-16 w-16 mx-auto mb-4 text-gray-400" />
            <h2 className="text-2xl font-semibold mb-2">Yêu cầu đăng nhập</h2>
            <p className="text-gray-600 mb-4">Bạn cần đăng nhập để xem và quản lý các đơn đã tạo</p>
            <Button onClick={() => window.location.href = '/login'}>
              Đăng nhập
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Các đơn đã tạo</h1>
        <Button 
          onClick={() => window.location.href = '/tao-don'}
          className="flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Tạo đơn mới
        </Button>
      </div>

      {/* Search and Filter */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Tìm kiếm theo tiêu đề hoặc nội dung..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {loading ? (
        <Card>
          <CardContent className="p-8 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Đang tải danh sách đơn...</p>
          </CardContent>
        </Card>
      ) : error ? (
        <Card>
          <CardContent className="p-8 text-center">
            <FileText className="h-16 w-16 mx-auto mb-4 text-red-400" />
            <h2 className="text-xl font-semibold mb-2 text-red-600">Đã xảy ra lỗi</h2>
            <p className="text-gray-600 mb-4">{error}</p>
            <Button onClick={loadComplaints}>Thử lại</Button>
          </CardContent>
        </Card>
      ) : filteredComplaints.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <FileText className="h-16 w-16 mx-auto mb-4 text-gray-400" />
            <h2 className="text-xl font-semibold mb-2">Chưa có đơn nào</h2>
            <p className="text-gray-600 mb-4">
              {searchTerm ? "Không tìm thấy đơn nào phù hợp với tìm kiếm của bạn" : "Bạn chưa tạo đơn nào"}
            </p>
            <Button onClick={() => window.location.href = '/tao-don'}>
              Tạo đơn đầu tiên
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredComplaints.map((complaint) => (
            <Card key={complaint.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2">
                      Đơn tố cáo - {documentTypeLabels[complaint.documentType] || complaint.documentType}
                    </CardTitle>
                    <div className="flex flex-wrap gap-2 mb-2">
                      <Badge variant="secondary">
                        {documentTypeLabels[complaint.documentType]}
                      </Badge>
                      <Badge variant="outline">
                        {complaint.evidenceFiles?.length || 0} file đính kèm
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleView(complaint)}
                      className="flex items-center gap-1"
                    >
                      <Eye className="h-4 w-4" />
                      Xem
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(complaint)}
                      className="flex items-center gap-1"
                    >
                      <Edit className="h-4 w-4" />
                      Sửa
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDownload(complaint)}
                      className="flex items-center gap-1"
                    >
                      <Download className="h-4 w-4" />
                      Tải
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(complaint.id)}
                      className="flex items-center gap-1"
                    >
                      <Trash2 className="h-4 w-4" />
                      Xóa
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-3 line-clamp-2">
                  Đơn tố cáo của {complaint.complainantName} đối với {complaint.accusedName}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>Tạo: {formatDate(complaint.createdAt)}</span>
                    </div>
                    {complaint.updatedAt !== complaint.createdAt && (
                      <div className="flex items-center gap-1">
                        <Edit className="h-4 w-4" />
                        <span>Cập nhật: {formatDate(complaint.updatedAt)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}