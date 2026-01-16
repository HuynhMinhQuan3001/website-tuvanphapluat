// Enhanced AI responses with better keyword matching and contextual understanding
function getQuickResponse(query) {
    const responses = {
        greetings: [
            "Chào bạn! Tôi là trợ lý AI của LawMarriage chuyên về luật hôn nhân và gia đình. Truy cập lawmarriage.vn để được tư vấn miễn phí!",
            "Xin chào! Rất vui được hỗ trợ bạn. Vui lòng truy cập lawmarriage.vn để sử dụng form liên hệ và được luật sư tư vấn trực tiếp.",
            "Chào mừng đến LawMarriage! Tôi có thể giúp bạn về luật hôn nhân, ly hôn, nuôi con. Truy cập website của chúng tôi để được hỗ trợ chuyên sâu."
        ],
        marriage: [
            "Để kết hôn hợp pháp tại Việt Nam, bạn cần đủ 18 tuổi trở lên, không thuộc trường hợp cấm kết hôn, và làm thủ tục tại UBND nơi một trong hai người cư trú. Bạn cần chuẩn bị CCCD/CMND, sổ hộ khẩu và giấy xác nhận tình trạng độc thân. Để được tư vấn chi tiết hơn về thủ tục này, hãy truy cập lawmarriage.vn nhé.",
            "Thủ tục kết hôn khá đơn giản, hai bạn chỉ cần đến UBND xã/phường nơi đăng ký hộ khẩu thường trú để nộp hồ sơ. Thời gian giải quyết khoảng 5 ngày làm việc kể từ khi nhận đủ hồ sơ. LawMarriage có thể hỗ trợ bạn trong suốt quá trình này, hãy liên hệ qua website chúng tôi.",
            "Việc kết hôn cần tuân thủ các điều kiện theo pháp luật và đăng ký tại cơ quan có thẩm quyền. Để đảm bảo thủ tục diễn ra thuận lợi, bạn có thể liên hệ LawMarriage qua lawmarriage.vn để được hỗ trợ soạn thảo hồ sơ và tư vấn chi tiết."
        ],
        divorce: [
            "Thủ tục ly hôn có hai hình thức chính là ly hôn thuận tình và ly hôn không thuận tình. Nếu thuận tình, hai bên tự thỏa thuận và nộp đơn tại TAND cấp huyện, thời gian giải quyết khoảng 1-2 tháng. Nếu không thuận tình, tòa án sẽ xét xử và mất khoảng 4-6 tháng. LawMarriage có thể đại diện và hỗ trợ bạn trong cả hai trường hợp qua website lawmarriage.vn.",
            "Việc ly hôn cần dựa trên căn cứ vợ chồng không còn sống chung và không thể cải thiện được tình trạng. Tùy vào trường hợp thuận tình hay không thuận tình mà thời gian và thủ tục sẽ khác nhau. Để được tư vấn và hỗ trợ tốt nhất, bạn nên liên hệ LawMarriage qua form liên hệ trên website.",
            "Ly hôn là quyết định quan trọng cần có sự tư vấn kỹ lưỡng. LawMarriage chuyên hỗ trợ các vấn đề ly hôn từ tư vấn, soạn thảo hồ sơ đến đại diện tại tòa án. Hãy truy cập lawmarriage.vn để được đội ngũ luật sư của chúng tôi tư vấn miễn phí về trường hợp cụ thể của bạn."
        ],
        child: [
            "Khi quyết định quyền nuôi con, tòa án sẽ xem xét nhiều yếu tố như nguyện vọng của con từ 8 tuổi trở lên, điều kiện chăm sóc của mỗi bên, và lợi ích tốt nhất cho sự phát triển của con. Đây là vấn đề phức tạp cần có luật sư tư vấn. LawMarriage có thể hỗ trợ bạn qua website lawmarriage.vn để đảm bảo quyền lợi tốt nhất cho con.",
            "Theo pháp luật, con từ đủ 7 tuổi có quyền lựa chọn cha hoặc mẹ trực tiếp nuôi dưỡng, và từ đủ 14 tuổi phải được hỏi ý kiến. Người không trực tiếp nuôi con có nghĩa vụ cấp dưỡng đến khi con thành niên. Để được tư vấn chi tiết về trường hợp của bạn, hãy liên hệ LawMarriage qua form liên hệ trên website.",
            "Quyền nuôi con là một trong những vấn đề quan trọng nhất khi ly hôn. LawMarriage chuyên tư vấn các vấn đề về quyền con, cấp dưỡng và giám hộ. Hãy truy cập lawmarriage.vn để được đội ngũ luật sư của chúng tôi tư vấn miễn phí và bảo vệ quyền lợi hợp pháp cho con bạn."
        ],
        property: [
            "Về phân chia tài sản khi ly hôn, tài sản chung của vợ chồng thường được chia đôi, còn tài sản riêng thuộc về sở hữu riêng của mỗi bên. Công sức đóng góp cũng được xem xét trong việc phân chia. Các bên có thể thỏa thuận với nhau hoặc để tòa án quyết định. LawMarriage có thể tư vấn và giúp bạn bảo vệ quyền lợi tài sản qua website lawmarriage.vn.",
            "Tài sản chung bao gồm tất cả tài sản do vợ chồng tạo lập, thu nhập từ lao động và các hoạt động hợp pháp trong thời kỳ hôn nhân. Việc phân chia tài sản có thể phức tạp, đặc biệt khi có tranh chấp. Để được tư vấn chi tiết và đảm bảo quyền lợi, hãy liên hệ LawMarriage qua form liên hệ trên website.",
            "Phân chia tài sản là vấn đề nhạy cảm trong ly hôn và cần có sự tư vấn kỹ lưỡng. LawMarriage chuyên hỗ trợ các vấn đề tài sản chung, riêng, và xác định công sức đóng góp. Hãy truy cập lawmarriage.vn để được luật sư của chúng tôi tư vấn miễn phí về trường hợp tài sản cụ thể của bạn."
        ],
        labor: [
            "Quyền lợi của lao động nữ trong hôn nhân:\n1. Được nghỉ thai sản 6 tháng\n2. Được tạm giữ chức vụ, không bị sa thải\n3. Được trở lại làm việc cũ sau nghỉ thai sản\n4. Chủ động sử dụng biện pháp tránh thai.",
            "Người lao động nữ đang mang thai được giảm 1 giờ làm việc mỗi ngày, được nghỉ làm việc để khám thai, được nghỉ hưởng lương khi nuôi con dưới 12 tháng tuổi."
        ],
        legal_aid: [
            "LawMarriage cung cấp dịch vụ tư vấn pháp lý chuyên nghiệp về các vấn đề hôn nhân và gia đình. Chúng tôi hỗ trợ tư vấn thủ tục kết hôn ly hôn, soạn thảo hồ sơ pháp lý, và đại diện giải quyết các tranh chấp. Để được tư vấn miễn phí, bạn hãy truy cập website lawmarriage.vn và sử dụng form liên hệ của chúng tôi nhé.",
            "Để được tư vấn chi tiết và nhanh nhất, bạn có thể truy cập website lawmarriage.vn để sử dụng form liên hệ và được luật sư gọi lại. Ngoài ra, đội ngũ LawMarriage luôn sẵn sàng hỗ trợ qua hotline 1900.6199 khi bạn cần."
        ],
        default: [
            "Tôi hiểu câu hỏi của bạn. Để được tư vấn chính xác nhất, vui lòng truy cập website lawmarriage.vn để sử dụng form liên hệ và được luật sư chuyên nghiệp tư vấn miễn phí.",
            "Đây là một vấn đề pháp lý quan trọng. Hãy truy cập lawmarriage.vn để tìm hiểu thông tin chi tiết và liên hệ với đội ngũ luật sư của LawMarriage.",
            "Cảm ơn câu hỏi của bạn. Để được tư vấn sâu hơn, mời bạn truy cập website lawmarriage.vn và điền form liên hệ để được hỗ trợ trực tiếp từ luật sư."
        ]
    };

    // Normalize query for better matching
    query = query.toLowerCase().trim();

    // Check for greetings
    if (query.match(/^(chào|xin chào|hello|hi|hey)/)) {
        return responses.greetings[Math.floor(Math.random() * responses.greetings.length)];
    }

    // Check for marriage-related keywords
    if (query.match(/kết hôn|cưới|đăng ký kết hôn|làm đám cưới|đám cưới|vợ chồng|thủ tục kết hôn/)) {
        return responses.marriage[Math.floor(Math.random() * responses.marriage.length)];
    }

    // Check for divorce-related keywords
    if (query.match(/ly hôn|ly dị|ly thân|chia tay|kết thúc hôn nhân|đơn ly hôn/)) {
        return responses.divorce[Math.floor(Math.random() * responses.divorce.length)];
    }

    // Check for child-related keywords
    if (query.match(/con cái|con cái|nuôi con|quyền nuôi con|trẻ em|đứa con|con nhỏ/)) {
        return responses.child[Math.floor(Math.random() * responses.child.length)];
    }

    // Check for property-related keywords
    if (query.match(/tài sản|chia tài sản|nhà cửa|đất đai|tiền bạc|của cải|tài sản chung|tài sản riêng/)) {
        return responses.property[Math.floor(Math.random() * responses.property.length)];
    }

    // Check for labor-related keywords
    if (query.match(/lao động|việc làm|nghề nghiệp|thu nhập|quyền lợi lao động|nữ lao động|phụ nữ/)) {
        return responses.labor[Math.floor(Math.random() * responses.labor.length)];
    }

    // Check for legal aid keywords
    if (query.match(/tư vấn|hỗ trợ|luật sư|dịch vụ|phí tư vấn|liên hệ|giúp đỡ/)) {
        return responses.legal_aid[Math.floor(Math.random() * responses.legal_aid.length)];
    }

    // Return default response
    return responses.default[Math.floor(Math.random() * responses.default.length)];
}

async function generateResponse(query) {
    try {
        // Trả về câu trả lời nhanh
        return getQuickResponse(query);
    } catch (error) {
        console.error('Error:', error);
        return "Xin lỗi, tôi đang gặp sự cố. Vui lòng thử lại sau.";
    }
}

module.exports = { generateResponse };