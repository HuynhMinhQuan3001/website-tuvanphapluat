const LegalDocument = require('../models/LegalDocument');
const ragService = require('../services/ragService');

const seedDocuments = [
  {
    title: "Đơn khởi kiện ly hôn không thuận tình",
    category: "don-khoi-kien",
    type: "ly-hon",
    content: `ĐƠN KHỞI KIỆN

Kính gửi: Tòa án nhân dân [Quận/Huyện]

Tôi tên là: [Họ và tên nguyên đơn]
Ngày sinh: [Ngày/tháng/năm]
CMND/CCCD: [Số]
Nơi cấp: [Nơi cấp]
Ngày cấp: [Ngày cấp]
Địa chỉ: [Địa chỉ thường trú]
Số điện thoại: [Số điện thoại]
Email: [Email]

Tôi tên là: [Họ và tên bị đơn]
Ngày sinh: [Ngày/tháng/năm]
CMND/CCCD: [Số]
Nơi cấp: [Nơi cấp]
Ngày cấp: [Ngày cấp]
Địa chỉ: [Địa chỉ thường trú]
Số điện thoại: [Số điện thoại]

1. Về việc đăng ký kết hôn:
- Ngày đăng ký kết hôn: [Ngày/tháng/năm]
- Nơi đăng ký kết hôn: [Nơi đăng ký]
- Số giấy chứng nhận kết hôn: [Số]

2. Về con chung:
- Chúng tôi có [số] con chung:
  + Con thứ nhất: [Họ và tên], sinh ngày [Ngày/tháng/năm]
  + Con thứ hai: [Họ và tên], sinh ngày [Ngày/tháng/năm]

3. Về tài sản chung:
- Nhà ở tại địa chỉ: [Địa chỉ]
- Các tài sản khác: [Liệt kê]

4. Các khoản nợ (nếu có):
[Liệt kê các khoản nợ]

Tôi yêu cầu Tòa án:
1. Giải quyết cho chúng tôi được ly hôn
2. Giải quyết về con chung: [Quy định người trực tiếp nuôi con]
3. Giải quyết về cấp dưỡng: [Số tiền/tháng]
4. Phân chia tài sản chung: [Hướng phân chia]

Tôi xin cam đoan những nội dung tôi đã trình bày là đúng sự thật.

Tôi xin chịu trách nhiệm trước pháp luật về những nội dung đã khai.

[Địa danh], ngày [ ] tháng [ ] năm 20[ ]
NGUYÊN ĐƠN
(Ký và ghi rõ họ tên)`,
    summary: "Mẫu đơn khởi kiện ly hôn không thuận tình, bao đầy đủ các thông tin cá nhân, thông tin kết hôn, con cái, tài sản và yêu cầu với Tòa án.",
    tags: ["đ đơn khởi kiện", "ly hôn", "không thuận tình", "tòa án", "hôn nhân gia đình"],
    metadata: {
      steps: [
        {
          step: 1,
          title: "Chuẩn bị hồ sơ",
          description: "Chuẩn bị đầy đủ các giấy tờ cần thiết cho việc khởi kiện ly hôn",
          documents: ["Đơn khởi kiện ly hôn", "Giấy chứng nhận kết hôn", "CMND/CCCD hai bên", "Giấy khai sinh con", "Giấy tờ tài sản"],
          timeline: "1-2 ngày"
        },
        {
          step: 2,
          title: "Nộp đơn tại Tòa án",
          description: "Nộp hồ sơ tại Tòa án nhân dân cấp quận/huyện nơi một trong hai bên cư trú",
          documents: ["Bản đơn và hồ sơ đã chuẩn bị"],
          timeline: "Ngày nộp đơn"
        },
        {
          step: 3,
          title: "Tòa án thụ lý và hòa giải",
          description: "Tòa án xem xét đơn và tiến hành hòa giải hai bên",
          documents: ["Giấy triệu tập hòa giải"],
          timeline: "1-2 tháng"
        },
        {
          step: 4,
          title: "Xét xử và ra phán quyết",
          description: "Nếu hòa giải thất bại, Tòa án sẽ mở phiên tòa xét xử",
          documents: ["Quyết định đưa vụ án ra xét xử", "Bản án"],
          timeline: "4-6 tháng"
        }
      ],
      requirements: [
        "CMND/CCCD của hai bên",
        "Giấy chứng nhận kết hôn",
        "Giấy khai sinh con (nếu có con)",
        "Giấy tờ chứng minh tài sản chung (nếu có)",
        "Đơn khởi kiện theo mẫu"
      ],
      fees: {
        court: 300000,
        lawyer: 5000000,
        other: 500000
      },
      timeline: "4-6 tháng",
      jurisdiction: "Tòa án nhân dân cấp quận/huyện nơi một trong hai bên cư trú"
    }
  },
  {
    title: "Hồ sơ ly hôn thuận tình đầy đủ",
    category: "ho-so",
    type: "ly-hon",
    content: `HỒ SƠ LY HÔN THUẬN TÌNH

A. CÁC GIẤY TỜ CẦN CHUẨN BỊ:

1. Đơn xin ly hôn thuận tình (có chữ ký cả hai bên)
2. Giấy chứng nhận kết hôn (bản chính)
3. CMND/CCCD của cả hai bên (bản sao có công chứng)
4. Sổ hộ khẩu của cả hai bên (bản sao có công chứng)
5. Giấy khai sinh của con (nếu có con chung)
6. Văn bản thỏa thuận về việc ly hôn (nếu có)
   - Thỏa thuận về con chung
   - Thỏa thuận về phân chia tài sản
   - Thỏa thuận về cấp dưỡng

B. THỦ TỤC THỰC HIỆN:

Bước 1: Hai bên cùng nhau viết đơn xin ly hôn thuận tình
Bước 2: Chuẩn bị đầy đủ hồ sơ nêu trên
Bước 3: Nộp hồ sơ tại UBND quận/huyện nơi đã đăng ký kết hôn
Bước 4: Chờ UBND xem xét và ra quyết định

C. THỜI GIAN GIẢI QUYẾT:
- 21 ngày làm việc kể từ ngày nhận đủ hồ sơ hợp lệ

D. LƯU Ý:
- Cả hai bên phải có mặt khi nộp hồ sơ
- Nếu một bên không có mặt thì phải có ủy quyền hợp lệ
- Ly hôn thuận tình chỉ giải quyết tại cơ quan đã đăng ký kết hôn`,
    summary: "Hướng dẫn đầy đủ về hồ sơ và thủ tục ly hôn thuận tình, bao gồm các giấy tờ cần chuẩn bị và quy trình thực hiện.",
    tags: ["hồ sơ ly hôn", "thuận tình", "UBND", "giấy tờ", "thủ tục"],
    metadata: {
      steps: [
        {
          step: 1,
          title: "Viết đơn xin ly hôn",
          description: "Hai bên cùng nhau soạn đơn xin ly hôn thuận tình",
          documents: ["Đơn xin ly hôn thuận tình"],
          timeline: "1 ngày"
        },
        {
          step: 2,
          title: "Chuẩn bị giấy tờ",
          description: "Chuẩn bị đầy đủ các giấy tờ cần thiết",
          documents: ["Giấy chứng nhận kết hôn", "CMND/CCCD", "Sổ hộ khẩu", "Giấy khai sinh con"],
          timeline: "2-3 ngày"
        },
        {
          step: 3,
          title: "Nộp hồ sơ tại UBND",
          description: "Cả hai bên có mặt nộp hồ sơ tại nơi đã đăng ký kết hôn",
          documents: ["Toàn bộ hồ sơ đã chuẩn bị"],
          timeline: "Ngày nộp hồ sơ"
        },
        {
          step: 4,
          title: "Nhận kết quả",
          description: "UBND ra quyết định công nhận việc ly hôn",
          documents: ["Quyết định công nhận ly hôn"],
          timeline: "21 ngày làm việc"
        }
      ],
      requirements: [
        "Đơn xin ly hôn có chữ ký cả hai bên",
        "Giấy chứng nhận kết hôn gốc",
        "CMND/CCCD hai bên",
        "Sổ hộ khẩu hai bên",
        "Giấy khai sinh con (nếu có)"
      ],
      fees: {
        court: 0,
        lawyer: 2000000,
        other: 200000
      },
      timeline: "3-4 tuần",
      jurisdiction: "UBND quận/huyện nơi đã đăng ký kết hôn"
    }
  },
  {
    title: "Quy trình khởi kiện đòi cấp dưỡng con",
    category: "quy-trinh",
    type: "quyen-con",
    content: `QUY TRÌNH KHỞI KIỆN ĐÒI CẤP DƯỠNG CON

I. ĐIỀU KIỆN ĐƯỢC YÊU CẦU CẤP DƯỠNG:
1. Con chưa thành niên (dưới 18 tuổi)
2. Con đã thành niên nhưng không có khả năng lao động
3. Con đang đi học nhưng chưa có thu nhập

II. HỒ SƠ CẦN CHUẨN BỊ:
1. Đơn khởi kiện yêu cầu cấp dưỡng
2. Giấy khai sinh của con
3. CMND/CCCD của người yêu cầu và người có nghĩa vụ
4. Các chứng minh về khả năng tài chính của người có nghĩa vụ:
   - Hợp đồng lao động
   - Bảng lương
   - Sao kê tài khoản ngân hàng
5. Các chứng minh về nhu cầu thực tế của con:
   - Học phí
   - Chi phí y tế
   - Chi phí sinh hoạt

III. THỦ TỤC THỰC HIỆN:

Bước 1: Xác định mức cấp dưỡng phù hợp
- Dựa vào nhu cầu của con và khả năng của người có nghĩa vụ
- Mức cấp dưỡng thường từ 15-30% thu nhập của người có nghĩa vụ

Bước 2: Thương lượng thỏa thuận
- Ưu tiên thỏa thuận giữa các bên
- Lập văn bản thỏa thuận rõ ràng

Bước 3: Nộp đơn khởi kiện (nếu không thỏa thuận được)
- Nộp tại Tòa án nơi con cư trú
- Nộp kèm theo hồ sơ chứng minh

Bước 4: Tòa án thụ lý và giải quyết
- Tòa án sẽ hòa giải các bên
- Nếu không hòa giải được sẽ xét xử

IV. CƠ SỞ PHÁP LÝ:
- Luật Hôn nhân và Gia đình 2014
- Nghị định 99/2015/NĐ-CP

V. MỨC CẤP DƯỠNG TỐI THIỂU:
- Theo quy định, mức cấp dưỡng tối thiểu bằng 100% mức lương cơ sở`,
    summary: "Hướng dẫn chi tiết quy trình khởi kiện đòi cấp dưỡng con, bao gồm điều kiện, hồ sơ, thủ tục và cơ sở pháp lý.",
    tags: ["cấp dưỡng", "con cái", "khởi kiện", "tòa án", "hỗ trợ con"],
    metadata: {
      steps: [
        {
          step: 1,
          title: "Chuẩn bị hồ sơ",
          description: "Thu thập các giấy tờ chứng minh nhu cầu và khả năng tài chính",
          documents: ["Giấy khai sinh con", "CMND/CCCD", "Chứng minh thu nhập", "Hóa đơn chi phí"],
          timeline: "3-5 ngày"
        },
        {
          step: 2,
          title: "Thương lượng thỏa thuận",
          description: "Cố gắng thỏa thuận với bên kia về mức cấp dưỡng",
          documents: ["Văn bản thỏa thuận (nếu có)"],
          timeline: "1-2 tuần"
        },
        {
          step: 3,
          title: "Nộp đơn khởi kiện",
          description: "Nộp đơn tại Tòa án nơi con đang cư trú",
          documents: ["Đơn khởi kiện", "Hồ sơ chứng minh"],
          timeline: "Ngày nộp đơn"
        },
        {
          step: 4,
          title: "Tòa án giải quyết",
          description: "Tòa án thụ lý, hòa giải và xét xử",
          documents: ["Giấy triệu tập", "Quyết định của Tòa án"],
          timeline: "2-4 tháng"
        }
      ],
      requirements: [
        "Giấy khai sinh của con",
        "CMND/CCCD hai bên",
        "Chứng minh thu nhập của bên phải cấp dưỡng",
        "Chứng minh chi phí thực tế của con",
        "Đơn khởi kiện"
      ],
      fees: {
        court: 200000,
        lawyer: 3000000,
        other: 300000
      },
      timeline: "2-4 tháng",
      jurisdiction: "Tòa án nhân dân cấp quận/huyện nơi con cư trú"
    }
  },
  {
    title: "Thủ tục đăng ký kết hôn tại Việt Nam",
    category: "thu-tuc",
    type: "honnhan",
    content: `THỦ TỤC ĐĂNG KÝ KẾT HÔN TẠI VIỆT NAM

I. ĐIỀU KIỆN KẾT HÔN:
1. Đủ tuổi kết hôn (từ đủ 18 tuổi trở lên)
2. Không thuộc trường hợp cấm kết hôn:
   - Đồng nam, đồng nữ
   - Có dòng họ trong 3 đời
   - Đang có vợ, có chồng
   - Người mất năng lực hành vi dân sự

II. HỒ SƠ CẦN CHUẨN BỊ:
1. Tờ khai đăng ký kết hôn (theo mẫu)
2. CMND/CCCD gốc của cả hai bên
3. Sổ hộ khẩu gốc của cả hai bên
4. Giấy xác nhận tình trạng hôn nhân (nếu người nước ngoài)
5. Giấy khám sức khỏe (không bắt buộc)

III. CƠ QUAN CÓ THẨM QUYỀN:
- UBND xã/phường nơi một trong hai bên cư trú
- Nếu cả hai bên cùng là quân nhân thì tại cơ quan quân đội

IV. THỜI GIAN GIẢI QUYẾT:
- 3-5 ngày làm việc kể từ ngày nhận đủ hồ sơ hợp lệ

V. THỦ TỤC CHI TIẾT:

Bước 1: Chuẩn bị hồ sơ
- Download mẫu đơn tại website của UBND
- Điền đầy đủ thông tin vào đơn
- Chuẩn bị các giấy tờ kèm theo

Bước 2: Nộp hồ sơ
- Cả hai bên có mặt nộp hồ sơ
- Xuất trình giấy tờ gốc để đối chiếu
- Nộp lệ phí đăng ký kết hôn

Bước 3: UBND xem xét
- Kiểm tra điều kiện kết hôn
- Xác minh thông tin nếu cần thiết
- Hẹn ngày trả kết quả

Bước 4: Nhận kết quả
- Cả hai bên có mặt ký vào giấy chứng nhận
- Nhận Giấy chứng nhận kết hôn

VI. LỆ PHÍ:
- Lệ phí đăng ký kết hôn: 50.000 VNĐ
Nguồn: Nghị định 140/2016/NĐ-CP

VII. LƯU Ý QUAN TRỌNG:
1. Cả hai bên phải có mặt khi đăng ký
2. Trường hợp không thể có mặt phải có ủy quyền công chứng
3. Giấy chứng nhận kết hôn có giá trị pháp lý ngay khi được cấp
4. Cần đăng ký thay đổi tình trạng cư trú sau khi kết hôn`,
    summary: "Hướng dẫn chi tiết thủ tục đăng ký kết hôn tại Việt Nam, bao gồm điều kiện, hồ sơ, quy trình và các lưu ý quan trọng.",
    tags: ["kết hôn", "đăng ký kết hôn", "UBND", "hôn nhân", "giấy tờ"],
    metadata: {
      steps: [
        {
          step: 1,
          title: "Kiểm tra điều kiện kết hôn",
          description: "Đảm bảo đủ tuổi và không thuộc trường hợp cấm kết hôn",
          documents: [],
          timeline: "Kiểm tra trước"
        },
        {
          step: 2,
          title: "Chuẩn bị hồ sơ",
          description: "Chuẩn bị tờ khai và các giấy tờ cần thiết",
          documents: ["Tờ khai đăng ký kết hôn", "CMND/CCCD", "Sổ hộ khẩu"],
          timeline: "1-2 ngày"
        },
        {
          step: 3,
          title: "Nộp hồ sơ tại UBND",
          description: "Cả hai bên có mặt nộp hồ sơ và nộp lệ phí",
          documents: ["Hồ sơ đã chuẩn bị", "Lệ phí 50.000 VNĐ"],
          timeline: "Ngày nộp hồ sơ"
        },
        {
          step: 4,
          title: "Nhận giấy chứng nhận kết hôn",
          description: "Cả hai bên có mặt ký và nhận kết quả",
          documents: ["Giấy chứng nhận kết hôn"],
          timeline: "3-5 ngày làm việc"
        }
      ],
      requirements: [
        "Cả hai bên phải từ đủ 18 tuổi",
        "CMND/CCCD gốc của hai bên",
        "Sổ hộ khẩu gốc của hai bên",
        "Tờ khai đăng ký kết hôn theo mẫu",
        "Lệ phí: 50.000 VNĐ"
      ],
      fees: {
        court: 0,
        lawyer: 0,
        other: 50000
      },
      timeline: "3-5 ngày làm việc",
      jurisdiction: "UBND xã/phường nơi một trong hai bên cư trú"
    }
  }
];

async function seedLegalDocuments() {
  try {
    console.log('🌱 Starting to seed legal documents...');

    for (const doc of seedDocuments) {
      try {
        await ragService.addDocument(doc);
        console.log(`✅ Added: ${doc.title}`);
      } catch (error) {
        console.error(`❌ Error adding ${doc.title}:`, error.message);
      }
    }

    console.log('🎉 Seeding completed!');

    // Display summary
    const totalDocs = await LegalDocument.countDocuments();
    console.log(`📊 Total documents in database: ${totalDocs}`);

  } catch (error) {
    console.error('❌ Seeding failed:', error);
  }
}

module.exports = seedLegalDocuments;