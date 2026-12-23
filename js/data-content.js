/* Dữ liệu Blog, Đánh giá, Giao dịch xuất từ Công cụ Quản trị Hải BĐS */
const BLOG_INTRO_NOTE = "“Với nhiều năm kinh nghiệm trong lĩnh vực môi giới bất động sản tại Ninh Bình – Hoa Lư, tôi thường xuyên nhận được rất nhiều câu hỏi từ khách hàng. Vì vậy, tôi đã tổng hợp những kiến thức thực tế vào bài viết dưới đây để chia sẻ cho mọi người.”";

const BLOG_POSTS = [
  {
    "id": "b1",
    "category": "Kinh nghiệm mua",
    "title": "Lưu ý quan trọng khi mua nhà lần đầu",
    "seoTitle": "Kinh nghiệm mua nhà lần đầu – Những điều bạn tuyệt đối không nên bỏ lỡ",
    "date": "15/12/2026",
    "readTime": "5 phút đọc",
    "image": "images/townhouse.jpg",
    "excerpt": "Mua nhà lần đầu là một sự kiện trọng đại. Kiểm tra pháp lý, tính đủ ngân sách và khảo sát khu vực sẽ giúp bạn tránh rắc rối về sau.",
    "htmlContent": "\n          <p>Mua nhà lần đầu là một sự kiện trọng đại trong đời mỗi người. Tuy nhiên, nhiều người vì háo hức mà bỏ sót những chi tiết quan trọng, dẫn đến những rắc rối về sau.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Kiểm tra pháp lý thật kỹ</h3>\n          <p>Đây là yếu tố quan trọng nhất. Bạn cần xem sổ đỏ, giấy chứng nhận quyền sử dụng đất, kiểm tra xem tài sản có bị tranh chấp, thế chấp hay không. Tuyệt đối không nên giao dịch khi giấy tờ chưa rõ ràng.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Tính toán ngân sách toàn bộ</h3>\n          <p>Đừng chỉ tính tiền mua nhà. Bạn còn phải cộng thêm thuế, phí công chứng, phí sang tên, chi phí sửa chữa, trang trí nội thất sau khi nhận nhà.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Khảo sát khu vực xung quanh</h3>\n          <p>Hãy đến xem nhà nhiều lần vào các khung giờ khác nhau: buổi sáng, buổi tối, ngày thường và cuối tuần. Kiểm tra an ninh, tiếng ồn, giao thông, tiện ích xung quanh như chợ, trường học, bệnh viện.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Kiểm tra chất lượng công trình</h3>\n          <p>Kiểm tra tường có nứt không, trần có thấm nước không, hệ thống điện, nước có hoạt động ổn định không.</p>\n          <div class=\"p-4 rounded-xl bg-wood-light border border-wood/30 text-sm\"><strong class=\"text-wood-dark\">Lời khuyên:</strong> Hãy nhờ một môi giới uy tín đi cùng để được tư vấn chi tiết trước khi đưa ra quyết định cuối cùng.</div>\n        "
  },
  {
    "id": "b2",
    "category": "Định giá",
    "title": "Cách định giá nhà đất đơn giản mà chính xác",
    "seoTitle": "Cách định giá nhà đất – Yếu tố quyết định giá trị bất động sản bạn nên biết",
    "date": "12/12/2026",
    "readTime": "5 phút đọc",
    "image": "images/blog.jpg",
    "excerpt": "Việc định giá đúng sẽ giúp bạn tránh bị mua đắt hoặc bán rẻ. Cùng nắm 4 yếu tố cốt lõi quyết định giá trị bất động sản.",
    "htmlContent": "\n          <p>Bạn đang muốn bán nhà hoặc muốn mua một căn nhà nhưng không biết giá có hợp lý hay không? Việc định giá đúng sẽ giúp bạn tránh bị mua đắt hoặc bán rẻ.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Vị trí là yếu tố số 1</h3>\n          <p>Nhà ở gần trung tâm, gần trường học, bệnh viện, chợ, đường lớn luôn có giá cao hơn những căn ở khu vực hẻo lánh.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Diện tích &amp; kích thước thửa đất</h3>\n          <p>Cùng một khu vực, thửa đất mặt tiền thường đắt hơn đất trong hẻm. Hình dạng thửa đất cũng ảnh hưởng đến giá – thửa vuông, chữ nhật dễ xây dựng sẽ có giá tốt hơn.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Chất lượng công trình &amp; tuổi nhà</h3>\n          <p>Nhà mới xây sẽ có giá cao hơn nhà cũ. Kết cấu, vật liệu xây dựng cũng là yếu tố đáng cân nhắc.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Pháp lý hoàn chỉnh</h3>\n          <p>Bất động sản có sổ đỏ rõ ràng luôn có giá cao hơn những tài sản đang chờ giấy tờ.</p>\n          <div class=\"p-4 rounded-xl bg-wood-light border border-wood/30 text-sm\"><strong class=\"text-wood-dark\">Mẹo:</strong> Bạn có thể tham khảo các giao dịch thực tế đã diễn ra ở cùng khu vực hoặc nhờ môi giới chuyên nghiệp đến khảo sát trực tiếp để có mức giá sát thị trường nhất.</div>\n        "
  },
  {
    "id": "b3",
    "category": "Pháp lý",
    "title": "Thủ tục công chứng & sang tên nhà đất cần chuẩn bị những gì?",
    "seoTitle": "Thủ tục công chứng, sang tên nhà đất – Danh sách giấy tờ bạn cần chuẩn bị",
    "date": "09/12/2026",
    "readTime": "4 phút đọc",
    "image": "images/office.jpg",
    "excerpt": "Danh sách đầy đủ giấy tờ cơ bản và 4 bước quy trình công chứng sang tên để giao dịch bất động sản được công nhận hợp pháp.",
    "htmlContent": "\n          <p>Việc công chứng hợp đồng chuyển nhượng và làm thủ tục sang tên là bước bắt buộc để giao dịch bất động sản được công nhận hợp pháp.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Bộ giấy tờ cơ bản:</h3>\n          <ul class=\"list-disc pl-5 space-y-1.5\">\n            <li>Giấy chứng nhận quyền sử dụng đất (sổ đỏ) bản gốc</li>\n            <li>Chứng minh nhân dân / Căn cước công dân của bên bán và bên mua</li>\n            <li>Sổ hộ khẩu (hoặc thông tin cư trú theo quy định)</li>\n            <li>Hợp đồng chuyển nhượng (được soạn thảo rõ ràng)</li>\n          </ul>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Quy trình cơ bản:</h3>\n          <ol class=\"list-decimal pl-5 space-y-1.5\">\n            <li>Hai bên đến văn phòng công chứng để ký hợp đồng chuyển nhượng</li>\n            <li>Nộp thuế thu nhập cá nhân, thuế/lệ phí theo quy định</li>\n            <li>Đến chi nhánh Văn phòng đăng ký đất đai để làm thủ tục sang tên</li>\n            <li>Nhận sổ mới mang tên người mua</li>\n          </ol>\n          <div class=\"p-4 rounded-xl bg-wood-light border border-wood/30 text-sm\"><strong class=\"text-wood-dark\">Lưu ý:</strong> Quá trình này khá phức tạp, nếu bạn chưa có kinh nghiệm, hãy nhờ môi giới hoặc luật sư hỗ trợ để tránh sai sót.</div>\n        "
  },
  {
    "id": "b4",
    "category": "Thuê nhà",
    "title": "Kinh nghiệm thuê nhà – Cách chọn nhà thuê tốt, tránh bẫy",
    "seoTitle": "Kinh nghiệm thuê nhà – Những điều cần thỏa thuận kỹ với chủ nhà",
    "date": "06/12/2026",
    "readTime": "4 phút đọc",
    "image": "images/apartment.jpg",
    "excerpt": "Thuê nhà là giải pháp phổ biến cho cặp đôi trẻ, sinh viên, người đi làm. Kiểm tra kỹ hợp đồng, điện nước và an ninh để tránh tranh chấp.",
    "htmlContent": "\n          <p>Thuê nhà là giải pháp phổ biến cho nhiều người, đặc biệt là các cặp vợ chồng trẻ, sinh viên, người đi làm xa nhà. Tuy nhiên, nếu không cẩn thận, bạn rất dễ rơi vào những tranh chấp không đáng có.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Kiểm tra hợp đồng thuê thật kỹ</h3>\n          <p>Hợp đồng phải ghi rõ tiền thuê hàng tháng, thời hạn thuê, tiền cọc, trách nhiệm sửa chữa hư hỏng, điều kiện trả lại nhà khi hết hợp đồng.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Kiểm tra điện, nước, internet</h3>\n          <p>Hãy kiểm tra tất cả thiết bị trước khi nhận nhà: ổ cắm, bóng đèn, vòi nước, bồn cầu, điều hòa, tủ lạnh... Ghi chép lại những hư hỏng sẵn có để tránh bị chủ nhà bắt đền sau này.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">An ninh khu vực</h3>\n          <p>Quan sát xem khu nhà có an ninh tốt không, hẻm có tối, khó đi vào buổi tối không.</p>\n          <div class=\"p-4 rounded-xl bg-wood-light border border-wood/30 text-sm\"><strong class=\"text-wood-dark\">Mẹo:</strong> Nên chụp ảnh toàn bộ căn nhà trước khi nhận để làm bằng chứng nếu có tranh chấp sau này.</div>\n        "
  },
  {
    "id": "b5",
    "category": "Thị trường",
    "title": "Thị trường bất động sản hiện tại – Cơ hội nào cho người đầu tư?",
    "seoTitle": "Thị trường bất động sản hiện nay – Phân tích cơ hội đầu tư cho năm nay",
    "date": "02/12/2026",
    "readTime": "5 phút đọc",
    "image": "images/land.jpg",
    "excerpt": "Phân tích xu hướng dòng tiền, phân khúc giàu tiềm năng và các rủi ro cần lưu ý trước khi bỏ vốn đầu tư bất động sản.",
    "htmlContent": "\n          <p>Thị trường bất động sản luôn biến động theo từng giai đoạn. Việc nắm bắt được tình hình thị trường sẽ giúp nhà đầu tư ra quyết định đúng đắn.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Xu hướng hiện nay:</h3>\n          <ul class=\"list-disc pl-5 space-y-1.5\">\n            <li>Đất nền ở các khu vực đang được quy hoạch phát triển có tiềm năng tăng giá trong dài hạn</li>\n            <li>Căn hộ giá bình dân vẫn luôn có nhu cầu thuê rất lớn</li>\n            <li>Nhà phố mặt tiền vẫn được các nhà đầu tư săn đón để kinh doanh</li>\n          </ul>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Rủi ro cần lưu ý:</h3>\n          <ul class=\"list-disc pl-5 space-y-1.5\">\n            <li>Tránh đầu tư vào những dự án pháp lý chưa hoàn chỉnh</li>\n            <li>Không nên vay quá nhiều nếu dòng tiền của bạn chưa vững chắc</li>\n          </ul>\n          <div class=\"p-4 rounded-xl bg-wood-light border border-wood/30 text-sm\"><strong class=\"text-wood-dark\">Lời khuyên:</strong> Hãy tìm hiểu kỹ hoặc nhờ chuyên gia tư vấn trước khi bỏ vốn đầu tư bất kỳ sản phẩm bất động sản nào.</div>\n        "
  },
  {
    "id": "b6",
    "category": "Ninh Bình – Hoa Lư",
    "title": "Mua nhà, đất tại Hoa Lư – Ninh Bình: Tại sao đây là vùng đất có nhiều tiềm năng?",
    "seoTitle": "Mua nhà đất tại Hoa Lư Ninh Bình – Tiềm năng phát triển bạn không nên bỏ lỡ",
    "date": "28/11/2026",
    "readTime": "5 phút đọc",
    "image": "images/villa.jpg",
    "excerpt": "Lợi thế du lịch di tích, hạ tầng giao thông kết nối mạnh mẽ và mức giá hợp lý khiến Hoa Lư – Ninh Bình trở thành điểm sáng an cư và đầu tư.",
    "htmlContent": "\n          <p>Ninh Bình nói chung và khu vực Hoa Lư nói riêng đang ngày càng phát triển mạnh trong những năm gần đây. Nhiều dự án giao thông, du lịch, khu đô thị được triển khai, kéo theo nhu cầu tìm mua nhà, thuê nhà và đầu tư đất ngày càng tăng.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Lợi thế về du lịch &amp; di tích</h3>\n          <p>Hoa Lư là cố đô của Việt Nam, sở hữu nhiều di tích lịch sử, danh thắng nổi tiếng. Du lịch phát triển kéo theo các dịch vụ lưu trú, homestay, nhà hàng, khiến nhiều người muốn sở hữu bất động sản tại đây để kinh doanh.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Giao thông ngày càng thuận lợi</h3>\n          <p>Các tuyến đường lớn được nâng cấp, kết nối Hoa Lư với thành phố Ninh Bình và các tỉnh lân cận. Giao thông thuận lợi là yếu tố quan trọng làm tăng giá trị nhà đất theo thời gian.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Phù hợp để an cư</h3>\n          <p>So với các thành phố lớn, nhà đất tại Hoa Lư vẫn có mức giá hợp lý, không khí trong lành, môi trường sống yên bình, rất phù hợp cho những gia đình muốn tìm một nơi để an cư, sinh sống lâu dài.</p>\n          <div class=\"p-4 rounded-xl bg-wood-light border border-wood/30 text-sm\"><strong class=\"text-wood-dark\">Lời khuyên:</strong> Nếu bạn đang có ý định mua nhà hoặc đầu tư đất tại Hoa Lư, hãy khảo sát kỹ pháp lý, vị trí và tiềm năng quy hoạch trong tương lai trước khi ra quyết định.</div>\n        "
  },
  {
    "id": "b7",
    "category": "Ninh Bình – Hoa Lư",
    "title": "Kinh nghiệm tìm thuê nhà tại Ninh Bình – Hoa Lư cho người đi làm, sinh viên",
    "seoTitle": "Kinh nghiệm thuê nhà tại Ninh Bình, Hoa Lư – Cách chọn nhà thuê phù hợp với ngân sách",
    "date": "24/11/2026",
    "readTime": "4 phút đọc",
    "image": "images/bedroom.jpg",
    "excerpt": "Cách xác định ngân sách thuê, chọn vị trí gần trường/nơi làm việc hoặc gần điểm du lịch và ký hợp đồng thuê rõ ràng tại Ninh Bình.",
    "htmlContent": "\n          <p>Nhu cầu thuê nhà tại Ninh Bình, đặc biệt là khu vực trung tâm và Hoa Lư ngày càng tăng, chủ yếu là người đi làm, sinh viên và những người đến đây kinh doanh, du lịch dài ngày.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Xác định ngân sách trước</h3>\n          <p>Hãy tính kỹ số tiền bạn có thể chi trả mỗi tháng cho tiền thuê nhà, nhớ cộng thêm chi phí điện, nước, internet, gửi xe. Không nên thuê nhà vượt quá khả năng tài chính của mình.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Chọn vị trí phù hợp</h3>\n          <ul class=\"list-disc pl-5 space-y-1.5\">\n            <li>Nếu bạn là sinh viên, người đi làm: Nên chọn nhà gần trường, nơi làm việc để tiết kiệm thời gian di chuyển</li>\n            <li>Nếu bạn kinh doanh, mở homestay: Nên ưu tiên những vị trí gần điểm du lịch, đường lớn</li>\n          </ul>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Kiểm tra nhà thật kỹ trước khi nhận</h3>\n          <p>Hãy kiểm tra tường, trần, hệ thống điện, nước, toilet... Chụp ảnh toàn bộ căn nhà ngay từ đầu để làm bằng chứng, tránh bị chủ nhà bắt đền những hư hỏng đã có sẵn.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Hợp đồng thuê phải rõ ràng</h3>\n          <p>Tiền thuê, tiền cọc, thời hạn thuê, trách nhiệm sửa chữa hư hỏng phải được ghi rõ trong hợp đồng.</p>\n        "
  },
  {
    "id": "b8",
    "category": "Ninh Bình – Hoa Lư",
    "title": "Đầu tư đất nền tại Ninh Bình – Những điều cần biết trước khi xuống tiền",
    "seoTitle": "Đầu tư đất nền tại Ninh Bình – Lưu ý quan trọng trước khi xuống tiền",
    "date": "19/11/2026",
    "readTime": "5 phút đọc",
    "image": "images/land.jpg",
    "excerpt": "3 tiêu chí then chốt khi đầu tư đất nền tại Ninh Bình: kiểm tra pháp lý sổ đỏ, quy hoạch khu vực và hệ thống hạ tầng xung quanh.",
    "htmlContent": "\n          <p>Nhiều nhà đầu tư đang quan tâm đến đất nền tại Ninh Bình vì tiềm năng tăng giá trong dài hạn. Tuy nhiên, đầu tư đất không đơn giản, nếu không cẩn thận bạn có thể gặp rất nhiều rủi ro.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Pháp lý là yếu tố số 1</h3>\n          <p>Tuyệt đối không nên mua đất khi giấy tờ chưa rõ ràng. Hãy kiểm tra xem thửa đất đã có sổ đỏ chưa, có bị tranh chấp, quy hoạch hay không. Đây là bước quan trọng nhất, không được bỏ qua.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Tìm hiểu quy hoạch khu vực</h3>\n          <p>Hãy tìm hiểu xem khu đất bạn định mua có nằm trong quy hoạch đường, khu đô thị, khu du lịch hay không. Nếu được quy hoạch tốt, giá đất sẽ tăng mạnh trong tương lai. Ngược lại, nếu bị quy hoạch thu hồi mà bạn không biết, bạn sẽ gặp rất nhiều rắc rối.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Hệ thống hạ tầng xung quanh</h3>\n          <p>Đường điện, đường nước, đường giao thông đến thửa đất đã hoàn thiện chưa? Hạ tầng càng hoàn thiện thì giá trị đất càng cao và dễ thanh khoản hơn.</p>\n          <div class=\"p-4 rounded-xl bg-wood-light border border-wood/30 text-sm\"><strong class=\"text-wood-dark\">Lời khuyên:</strong> Nếu bạn chưa có nhiều kinh nghiệm, hãy nhờ môi giới hoặc chuyên gia khảo sát trực tiếp và kiểm tra giấy tờ thật kỹ trước khi quyết định đầu tư.</div>\n        "
  },
  {
    "id": "b9",
    "category": "Ninh Bình – Hoa Lư",
    "title": "Nhà phố, biệt thự tại Ninh Bình – Ai nên mua?",
    "seoTitle": "Nhà phố, biệt thự tại Ninh Bình – Phù hợp với ai?",
    "date": "14/11/2026",
    "readTime": "4 phút đọc",
    "image": "images/hero.jpg",
    "excerpt": "Phân tích nhóm khách hàng phù hợp sở hữu nhà phố, biệt thự tại Ninh Bình cùng những điều cần cân nhắc về chi phí ban đầu.",
    "htmlContent": "\n          <p>Nhu cầu sở hữu nhà phố, biệt thự tại Ninh Bình đang tăng dần, đặc biệt ở những gia đình có điều kiện muốn tìm một không gian sống rộng rãi, thoáng đãng.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Phù hợp với:</h3>\n          <ul class=\"list-disc pl-5 space-y-1.5\">\n            <li>Gia đình nhiều thế hệ muốn ở chung một nhà</li>\n            <li>Những người muốn kinh doanh tại nhà (cửa hàng, văn phòng, homestay...)</li>\n            <li>Những người muốn tìm nơi nghỉ dưỡng cuối tuần, tránh sự ồn ào của thành phố lớn</li>\n          </ul>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Điều cần cân nhắc:</h3>\n          <ul class=\"list-disc pl-5 space-y-1.5\">\n            <li>Chi phí xây dựng, sửa chữa ban đầu thường khá lớn</li>\n            <li>Thời gian chờ hạ tầng hoàn thiện ở một số khu vực mới</li>\n          </ul>\n          <div class=\"p-4 rounded-xl bg-wood-light border border-wood/30 text-sm\"><strong class=\"text-wood-dark\">Mẹo:</strong> Hãy cân nhắc kỹ giữa nhu cầu thực tế và khả năng tài chính của gia đình trước khi quyết định mua nhà phố hay biệt thự.</div>\n        "
  },
  {
    "id": "b10",
    "category": "Ninh Bình – Hoa Lư",
    "title": "Cách chọn vị trí nhà đẹp tại Hoa Lư – Ninh Bình",
    "seoTitle": "Cách chọn vị trí nhà đẹp tại Hoa Lư Ninh Bình – Yếu tố làm tăng giá trị bất động sản",
    "date": "10/11/2026",
    "readTime": "4 phút đọc",
    "image": "images/townhouse.jpg",
    "excerpt": "Gần đường lớn, đầy đủ tiện ích, môi trường sống yên bình và không nằm trong vùng quy hoạch tranh chấp là 4 tiêu chí vàng.",
    "htmlContent": "\n          <p>Vị trí luôn là yếu tố quan trọng nhất quyết định giá trị của một căn nhà hay thửa đất. Khi tìm mua nhà tại Hoa Lư, bạn nên chú ý những điều sau:</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Gần đường giao thông lớn</h3>\n          <p>Nhà ở gần đường lớn, đường nhựa rộng luôn thuận lợi cho việc di chuyển và có giá trị cao hơn.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Gần các tiện ích</h3>\n          <p>Trường học, bệnh viện, chợ, siêu thị là những tiện ích không thể thiếu cho cuộc sống hàng ngày. Những căn nhà gần các tiện ích này luôn được săn đón.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Môi trường xung quanh</h3>\n          <p>Không khí trong lành, an ninh tốt, ít tiếng ồn là những yếu tố giúp cuộc sống của gia đình bạn thoải mái hơn.</p>\n          <h3 class=\"font-bold text-brand text-base pt-2\">Không nằm trong vùng quy hoạch tranh chấp</h3>\n          <p>Hãy tìm hiểu kỹ quy hoạch của khu vực trước khi mua để tránh những rủi ro không đáng có sau này.</p>\n        "
  }
];

const TESTIMONIALS = [
  {
    "name": "Anh Trần Quốc Bảo",
    "role": "Khách mua nhà phố P. Đông Thành",
    "quote": "Hải làm việc rất thẳng thắn, lọc đúng 3 căn hợp ngân sách nên vợ chồng mình tiết kiệm được nhiều tuần đi xem. Khâu công chứng sang tên hỗ trợ tận tình từ A đến Z."
  },
  {
    "name": "Chị Nguyễn Thu Trang",
    "role": "Khách đầu tư đất nền Hoa Lư",
    "quote": "Tôi ấn tượng nhất là Hải phân tích rất rõ cả ưu và nhược điểm từng lô, kiểm tra quy hoạch kỹ trước khi tư vấn. Rất yên tâm khi đồng hành lâu dài."
  },
  {
    "name": "Anh Lê Hoàng Nam",
    "role": "Chủ doanh nghiệp thuê văn phòng",
    "quote": "Chỉ sau 2 ngày gửi nhu cầu qua Web-App, Hải đã gửi danh sách sàn văn phòng đẹp, thương lượng được giá thuê và thời gian miễn phí sửa chữa rất hợp lý."
  }
];

const COMPLETED_DEALS = [
  {
    "title": "Biệt thự Hoa Lư",
    "detail": "240m² • Chuyển nhượng 11,8 tỷ",
    "year": "2026"
  },
  {
    "title": "Nhà phố Đông Thành",
    "detail": "88m² • Giao dịch 4,6 tỷ",
    "year": "2026"
  },
  {
    "title": "Sàn văn phòng Trung tâm",
    "detail": "160m² • Hợp đồng thuê 3 năm",
    "year": "2026"
  },
  {
    "title": "Đất nền Bắc Sơn, Tam Điệp",
    "detail": "125m² • Giao dịch 1,75 tỷ",
    "year": "2025"
  }
];
