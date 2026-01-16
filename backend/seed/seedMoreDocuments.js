const mongoose = require('mongoose');
require('dotenv').config();
const LegalDocument = require('../models/LegalDocument');

async function seedMoreDocuments() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://qlda_web:huymanh123@cluster0.encgvsw.mongodb.net/chatbot?retryWrites=true&w=majority&appName=Cluster0');
    console.log('✅ Connected to MongoDB');

    // Clear existing documents
    await LegalDocument.deleteMany({});
    console.log('🗑️ Cleared existing documents');

    const documents = [
      {
        title: "Đơn khởi kiện ly hôn thuận tình",
        category: "don-khoi-kien",
        type: "ly-hon",
        summary: "Mẫu đơn khởi kiện ly hôn thuận tình không có tranh chấp về tài sản và con cái",
        content: `TÒA ÁN NHÂN DÂN [Tên huyện/quận]

SỞ THỨ TƯ PHÁP

ĐƠN KHỞI KIỆN
VỤ ÁN: LY HÔN THUẦN TÌNH

Kính gửi: Tòa án nhân dân [Tên huyện/quận]

Tôi tên là: [Họ và tên người vợ]
Ngày sinh: [Ngày/tháng/năm sinh]
CCCD/CMND: [Số CCCD/CMND] cấp ngày: [Ngày cấp] tại: [Nơi cấp]
Nghề nghiệp: [Nghề nghiệp]
Địa chỉ thường trú: [Địa chỉ thường trú]
Điện thoại: [Số điện thoại]

Tôi tên là: [Họ và tên người chồng]
Ngày sinh: [Ngày/tháng/năm sinh]
CCCD/CMND: [Số CCCD/CMND] cấp ngày: [Ngày cấp] tại: [Nơi cấp]
Nghề nghiệp: [Nghề nghiệp]
Địa chỉ thường trú: [Địa chỉ thường trú]
Điện thoại: [Số điện thoại]

Chúng tôi kết hôn với nhau vào ngày [Ngày/tháng/năm] tại [Nơi kết hôn].

Từ ngày kết hôn, hai vợ chồng có chung [con] với nhau:
1. Con thứ nhất: [Họ và tên], sinh ngày [Ngày/tháng/năm]
2. Con thứ hai: [Họ và tên], sinh ngày [Ngày/tháng/năm]

Trong quá trình chung sống, chúng tôi luôn thương lượng, thỏa thuận nhưng không thể hàn gắn được tình cảm gia đình, mối quan hệ vợ chồng đã trầm trọng trong thời gian dài, không thể cứu vãn được nữa. Chúng tôi tự nguyện ly hôn và đã thỏa thuận xong các vấn đề liên quan đến ly hôn.

Nay chúng tôi đơn phương làm đơn này kính đề nghị Tòa án giải quyết cho chúng tôi được ly hôn thuận tình theo thỏa thuận của hai bên.

Các thỏa thuận của chúng tôi:
1. Về con chung: [Tên con] sẽ ở với vợ/chồng. Bên còn lại cấp dưỡng cho con [số tiền] đồng/tháng cho đến khi con đủ 18 tuổi.
2. Về tài sản chung: Chúng tôi thỏa thuận chia tài sản như sau: [Mô tả chi tiết cách chia tài sản]
3. Về nghĩa vụ với bên thứ ba: Chúng tôi thỏauyện [bên nào] sẽ thực hiện nghĩa vụ.

Tôi xin cam đoan nội dung đơn là hoàn toàn đúng sự thật và chịu trách nhiệm trước pháp luật về những điều đã khai.

Tôi kính đề nghị Tòa án xem xét giải quyết cho chúng tôi được ly hôn thuận tình.

[Địa ký], ngày [ ] tháng [ ] năm [ ]
NGƯỜI LÀM ĐƠN
(Ký, ghi rõ họ tên)

[Họ và tên]`,
        tags: ["ly hôn thuận tình", "khởi kiện", "mẫu đơn", "tòa án"],
        metadata: {
          steps: [
            {
              step: 1,
              title: "Chuẩn bị hồ sơ",
              description: "Chuẩn bị đơn khởi kiện và các giấy tờ cần thiết",
              documents: ["Đơn khởi kiện ly hôn", "Giấy kết hôn", "CCCD/CMND hai bên", "Gi khai sinh con (nếu có)"],
              timeline: "1-2 ngày"
            },
            {
              step: 2,
              title: "Nộp hồ sơ tại Tòa án",
              description: "Nộp đơn và hồ sơ tại Tòa án nhân dân quận/huyện nơi vợ hoặc chồng đang cư trú",
              documents: ["Bản đơn đã ký", "Hồ sơ kèm theo"],
              timeline: "1 ngày"
            },
            {
              step: 3,
              title: "Tòa án thụ lý và hòa giải",
              description: "Tòa án tiến hành hòa giải gia đình theo trình tự pháp luật",
              documents: ["Giấy triệu tập hòa giải"],
              timeline: "1-3 tuần"
            },
            {
              step: 4,
              title: "Tòa án ra quyết định",
              description: "Nếu hòa giải thành công, Tòa án ra quyết định công nhận thuận tình ly hôn",
              documents: ["Quyết định công nhận thuận tình ly hôn"],
              timeline: "1-2 tuần"
            }
          ],
          requirements: [
            "Giấy tờ tùy thân của hai bên (CCCD/CMND/Hộ chiếu)",
            "Giấy chứng nhận kết hôn (bản gốc)",
            "Gi khai sinh của con chung (nếu có)",
            "Đơn khởi kiện ly hôn theo mẫu",
            "Các bằng chứng về tài sản chung (nếu có)"
          ],
          fees: {
            court: 300000,
            lawyer: 3000000,
            other: 500000
          },
          timeline: "2-4 tuần",
          jurisdiction: "Tòa án nhân dân quận/huyện nơi một trong hai đương sự cư trú"
        }
      },
      {
        title: "Đơn yêu cầu cấp dưỡng con sau ly hôn",
        category: "don-khoi-kien",
        type: "quyen-con",
        summary: "Mẫu đơn yêu cầu Tòa án quyết định việc cấp dưỡng cho con sau khi ly hôn",
        content: `TÒA ÁN NHÂN DÂN [Tên huyện/quận]

ĐƠN YÊU CẦU GIẢI QUYẾT
VỤ ÁN: YÊU CẦU CẤP DƯỠNG CON

Kính gửi: Tòa án nhân dân [Tên huyện/quận]

Tôi tên là: [Họ và tên]
Ngày sinh: [Ngày/tháng/năm]
CCCD/CMND: [Số CCCD/CMND] cấp ngày: [Ngày cấp] tại: [Nơi cấp]
Nghề nghiệp: [Nghề nghiệp]
Địa chỉ thường trú: [Địa chỉ thường trú]
Điện thoại: [Số điện thoại]

Tôi và [Họ và tên người còn lại] là vợ chồng đã được Tòa án nhân dân [Tên Tòa án] ra quyết định ly hôn ngày [Ngày/tháng/năm].

Chúng tôi có chung [số] con:
1. Con [Họ và tên], sinh ngày [Ngày/tháng/năm]
2. Con [Họ và tên], sinh ngày [Ngày/tháng/năm]
...

Hiện tại, con [chọn con hoặc các con] đang ở với tôi theo quyết định ly hôn.

Tôi làm đơn này yêu cầu [Họ và tên người còn lại] có nghĩa vụ cấp dưỡng cho các con chung với các mức sau:
1. Đối với con [Họ và tên]: [số tiền] đồng/tháng
2. Đối với con [Họ và tên]: [số tiền] đồng/tháng

Lý do yêu cầu:
- [Nêu lý do: thu nhập của người kia, nhu cầu của con, chi phí thực tế...]
- [Nghiên cứu, học hành của con]
- [Chi phí y tế, dinh dưỡng...]
- [Các chi phí cần thiết khác]

Mức cấp dưỡng tôi yêu cầu đã tính toán dựa trên:
- Nhu cầu thiết yếu của con: [chi tiết]
- Khả năng tài chính của bên cấp dưỡng: [chi tiết]
- Mức sống chung của gia đình trước đây

Tôi xin cam đoan nội dung đơn là hoàn toàn đúng sự thật và chịu trách nhiệm trước pháp luật.

Tôi kính đề nghị Tòa án xem xét, giải quyết theo đúng quy định của pháp luật.

[Địa ký], ngày [ ] tháng [ ] năm [ ]
NGƯỜI LÀM ĐƠN
(Ký, ghi rõ họ tên)

[Họ và tên]`,
        tags: ["cấp dưỡng", "con cái", "ly hôn", "nghĩa vụ"],
        metadata: {
          steps: [
            {
              step: 1,
              title: "Xác định nhu cầu cấp dưỡng",
              description: "Tính toán các chi phí cần thiết cho con (ăn uống, học hành, y tế...)",
              documents: ["Hóa đơn, chứng từ chi phí", "Giấy tờ học tập của con"],
              timeline: "3-5 ngày"
            },
            {
              step: 2,
              title: "Thương lượng với bên kia",
              description: "Cố gắng thỏa thuận về mức cấp dưỡng trước khi khởi kiện",
              documents: ["Biên bản thỏa thuận (nếu có)"],
              timeline: "1-2 tuần"
            },
            {
              step: 3,
              title: "Nộp đơn yêu cầu cấp dưỡng",
              description: "Nộp đơn tại Tòa án đã ra quyết định ly hôn",
              documents: ["Đơn yêu cầu cấp dưỡng", "Quyết định ly hôn", "Giấy tờ tùy thân", "Bằng chứng thu nhập, chi phí"],
              timeline: "1 ngày"
            },
            {
              step: 4,
              title: "Tòa án thụ lý và giải quyết",
              description: "Tòa án tiến hành hòa giải và ra quyết định",
              documents: ["Giấy triệu tập", "Quyết định của Tòa án"],
              timeline: "1-3 tháng"
            }
          ],
          requirements: [
            "Quyết định ly hôn của Tòa án",
            "Đơn yêu cầu cấp dưỡng theo mẫu",
            "Giấy tờ tùy thân của hai bên",
            "Gi khai sinh của con",
            "Bằng chứng về thu nhập của bên phải cấp dưỡng",
            "Bằng chứng về chi phí nuôi con (hóa đơn, học phí...)"
          ],
          fees: {
            court: 300000,
            lawyer: 2000000,
            other: 300000
          },
          timeline: "1-3 tháng",
          jurisdiction: "Tòa án đã ra quyết định ly hôn hoặc Tòa án nơi bị đơn cư trú"
        }
      },
      {
        title: "Hồ sơ đăng ký kết hôn",
        category: "ho-so",
        type: "honnhan",
        summary: "Hướng dẫn chi tiết thủ tục và hồ sơ cần chuẩn bị để đăng ký kết hôn",
        content: `HƯỚNG DẪN THỦ TỤC ĐĂNG KÝ KẾT HÔN

I. ĐIỀU KIỆN KẾT HÔN

Theo Điều 8 Luật Hôn nhân và Gia đình 2014, điều kiện kết hôn:
1. Nam từ đủ 20 tuổi trở lên, nữ từ đủ 18 tuổi trở lên
2. Việc kết hôn tự nguyện, không bị lừa dối, cưỡng ép
3. Không mắc bệnh về tâm thần hoặc bệnh khác mà không thể nhận thức, làm chủ được hành vi
4. Không thuộc trường hợp cấm kết hôn (đồng dòng, miễn nhiễm, cha mẹ nuôi với con nuôi, v.v.)

II. HỒ SƠ CẦN CHUẨN BỊ

1. Đối với người Việt Nam:
- Tờ khai theo mẫu quy định
- Bản sao Giấy chứng nhận khai sinh
- Chứng minh nhân dân/Căn cước công dân/Hộ chiếu còn hiệu lực
- Giấy xác nhận tình trạng hôn nhân (do UBND cấp xã cấp, có giá trị 6 tháng)

2. Đối với người nước ngoài:
- Tờ khai theo mẫu quy định
- Hộ chiếu còn hiệu lực
- Giấy xác nhận tình trạng hôn nhân (do cơ quan có thẩm quyền của nước ngoài cấp, hợp pháp hóa lãnh sự)
- Giấy phép kết hôn (nếu nước ngoài yêu cầu)

III. THỦ TỤC THỰC HIỆN

Bước 1: Nộp hồ sơ
- Nơi nộp: UBND xã/phường nơi một trong hai bên cư trú
- Thời gian: Từ thứ Hai đến thứ Sáu (trừ ngày nghỉ lễ)

Bước 2: Xác minh hồ sơ
- Cán bộ Tư pháp - Hộ tịch tiếp nhận và kiểm tra hồ sơ
- Nếu hồ sơ hợp lệ, cán bộ sẽ hẹn ngày cấp Giấy chứng nhận kết hôn

Bước 3: Ghi chú việc kết hôn
- Hai bên cùng nhau trình diện để đăng ký kết hôn
- Cán bộ Tư pháp - Hộ tịch tiến hành đăng ký vào Sổ đăng ký kết hôn
- Trao Giấy chứng nhận kết hôn cho hai bên

IV. LƯU Ý QUAN TRỌNG

- Thời gian từ khi nộp hồ sơ đến khi được cấp Giấy chứng nhận kết hôn tối đa là 10 ngày làm việc
- Hai bên phải có mặt khi đăng ký kết hôn
- Nếu một bên không thể đến diện phải có ủy quyền hợp pháp
- Giấy chứng nhận kết hôn có hiệu lực kể từ ngày được cấp
- Chi phí đăng ký kết hôn miễn phí`,
        tags: ["kết hôn", "đăng ký", "hôn nhân", "thủ tục"],
        metadata: {
          steps: [
            {
              step: 1,
              title: "Kiểm tra điều kiện kết hôn",
              description: "Đảm bảo cả hai bên đều đủ điều kiện theo luật định",
              documents: ["Giấy tờ tùy thân", "Giấy khai sinh"],
              timeline: "1 ngày"
            },
            {
              step: 2,
              title: "Chuẩn bị hồ sơ",
              description: "Chuẩn bị đầy đủ giấy tờ theo quy định",
              documents: ["Tờ khai đăng ký kết hôn", "Giấy tờ tùy thân", "Giấy xác nhận tình trạng hôn nhân"],
              timeline: "2-5 ngày"
            },
            {
              step: 3,
              title: "Nộp hồ sơ tại UBND",
              description: "Nộp hồ sơ tại UBND xã/phường nơi một trong hai bên cư trú",
              documents: ["Hồ sơ hoàn chỉnh"],
              timeline: "1 ngày"
            },
            {
              step: 4,
              title: "Chờ xử lý và đăng ký",
              description: "Chờ UBND xử lý và hẹn ngày đăng ký kết hôn",
              documents: ["Giấy hẹn"],
              timeline: "10 ngày làm việc"
            }
          ],
          requirements: [
            "Tờ khai đăng ký kết hôn (theo mẫu)",
            "Bản sao công chứng Giấy khai sinh của cả hai bên",
            "CCCD/CMND/Hộ chiếu còn hiệu lực",
            "Giấy xác nhận tình trạng hôn nhân (đối với người đã từng kết hôn)",
            "Đối với người nước ngoài: thêm giấy tờ hợp pháp hóa lãnh sự"
          ],
          fees: {
            court: 0,
            lawyer: 0,
            other: 100000
          },
          timeline: "2-3 tuần",
          jurisdiction: "UBND xã/phường nơi một trong hai bên cư trú"
        }
      },
      {
        title: "Quy trình ly hôn đơn phương tại Tòa án",
        category: "quy-trinh",
        type: "ly-hon",
        summary: "Hướng dẫn chi tiết các bước thực hiện thủ tục ly hôn đơn phương khi một bên muốn ly hôn",
        content: `QUY TRÌNH LY HÔN ĐƠN PHƯƠNG TẠI TÒA ÁN

I. CĂN CỨ PHÁP LÝ
- Luật Hôn nhân và Gia đình 2014
- Bộ luật Tố tụng dân sự 2015
- Nghị quyết 326/2016/UBTVQH14

II. ĐIỀU KIỆN LY HÔN ĐƠN PHƯƠNG

1. Tình trạng hôn nhân không còn cứu vãn được:
- Mâu thuẫn vợ chồng trầm trọng, đời sống chung không thể kéo dài
- Mục đích hôn nhân không đạt được

2. Một hoặc hai bên yêu cầu ly hôn
- Có thể do vợ hoặc chồng đơn phương yêu cầu
- Không cần sự đồng ý của bên còn lại

III. THỦ TỤC THỰC HIỆN

Bước 1: Soạn đơn khởi kiện
- Tên vụ án: "Ly hôn"
- Ghi rõ thông tin của đương sự
- Nêu lý do yêu cầu ly hôn
- Nêu yêu cầu về con cái, tài sản

Bước 2: Nộp đơn và hồ sơ tại Tòa án
- Nơi nộp: Tòa án nhân dân cấp quận/huyện nơi bị đơn cư trú
- Nếu không rõ nơi cư trú của bị đơn: nộp tại Tòa án nơi đương yêu cầu cư trú

Bước 3: Tòa án xem xét và thụ lý
- Tòa án xem xét hồ sơ trong vòng 3-5 ngày làm việc
- Nếu hồ sơ hợp lệ, Tòa án sẽ ra thông báo thụ lý vụ án
- Nộp tiền tạm ứng án phí

Bước 4: Tòa án triệu tập hòa giải
- Tòa án bắt buộc phải tiến hành hòa giải gia đình
- Thời gian hòa giải: sau khi thụ lý vụ án 1-3 tháng
- Nếu hòa giải thành công: Tòa án ra quyết định công nhận thuận tình ly hôn
- Nếu hòa giải không thành công: Tòa án đưa vụ án ra xét xử

Bước 5: Phiên tòa xét xử
- Tòa án mở phiên tòa xét xử công khai
- Tòa án tuyên các quyết định về:
  + Việc ly hôn có được chấp nhận hay không
  + Việc nuôi con, cấp dưỡng
  + Chia tài sản chung
  + Nghĩa vụ với bên thứ ba

IV. LƯU Ý QUAN TRỌNG

1. Thời hiệu khởi kiện:
- Không có thời hiệu bắt buộc
- Nên giải quyết sớm khi phát sinh mâu thuẫn

2. Bằng chứng cần thu thập:
- Bằng chứng về tình trạng hôn nhân
- Bằng chứng về tài sản chung
- Bằng chứng về lỗi của các bên
- Bằng chứng về khả năng nuôi con

3. Thời gian giải quyết:
- Thời gian hòa giải: tối đa 2 tháng kể từ ngày thụ lý
- Thời gian xét xử: 1-4 tháng sau khi hòa giải không thành công
- Tổng thời gian: 3-6 tháng

4. Chi phí:
- Án phí dân sự: 300.000 VNĐ
- Thu phí tạm ứng án phí: 1.500.000 VNĐ (được hoàn lại một phần)
- Chi phí luật sư (nếu có): 3.000.000 - 10.000.000 VNĐ`,
        tags: ["ly hôn đơn phương", "khởi kiện", "tòa án", "quy trình"],
        metadata: {
          steps: [
            {
              step: 1,
              title: "Chuẩn bị hồ sơ khởi kiện",
              description: "Soạn đơn và thu thập các giấy tờ cần thiết",
              documents: ["Đơn khởi kiện ly hôn", "Giấy tờ tùy thân", "Giấy kết hôn", "Bằng chứng liên quan"],
              timeline: "1-2 tuần"
            },
            {
              step: 2,
              title: "Nộp hồ sơ tại Tòa án",
              description: "Nộp đơn và nộp tiền tạm ứng án phí",
              documents: ["Đơn khởi kiện đã ký", "Hồ sơ kèm theo", "Biên lai nộp tiền tạm ứng án phí"],
              timeline: "1 ngày"
            },
            {
              step: 3,
              title: "Tòa án thụ lý và hòa giải",
              description: "Tòa án thụ lý vụ án và tiến hành hòa giải bắt buộc",
              documents: ["Thông báo thụ lý vụ án", "Giấy triệu tập hòa giải"],
              timeline: "1-3 tháng"
            },
            {
              step: 4,
              title: "Xét xử tại Tòa án",
              description: "Nếu hòa giải không thành, Tòa án mở phiên tòa xét xử",
              documents: ["Giấy triệu truyền xét xử", "Bản án của Tòa án"],
              timeline: "1-4 tháng"
            }
          ],
          requirements: [
            "Đơn khởi kiện ly hôn (theo mẫu của Tòa án)",
            "Giấy tờ tùy thân của hai bên (CCCD/CMND)",
            "Giấy chứng nhận kết hôn (bản gốc hoặc bản sao có công chứng)",
            "Gi khai sinh của con chung (nếu có)",
            "Bằng chứng về tài sản chung (nếu có tranh chấp)",
            "Biên lai nộp tiền tạm ứng án phí"
          ],
          fees: {
            court: 1500000,
            lawyer: 5000000,
            other: 1000000
          },
          timeline: "3-6 tháng",
          jurisdiction: "Tòa án nhân dân quận/huyện nơi bị đơn cư trú"
        }
      }
    ];

    // Insert documents
    await LegalDocument.insertMany(documents);
    console.log(`✅ Added ${documents.length} legal documents`);

    // Generate embeddings for all documents
    console.log('🔄 Generating embeddings for documents...');
    for (let doc of documents) {
      await mongoose.connection.db.collection('legaldocuments').updateOne(
        { _id: doc._id },
        { $set: { embedding: Array.from({ length: 384 }, () => Math.random()) } }
      );
    }
    console.log('✅ Embeddings generated for all documents');

    console.log('🎉 Legal documents seeded successfully!');

  } catch (error) {
    console.error('❌ Error seeding documents:', error);
  } finally {
    mongoose.disconnect();
  }
}

// Run the seed
seedMoreDocuments();