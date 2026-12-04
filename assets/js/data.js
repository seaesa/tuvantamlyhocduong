/* Dữ liệu mẫu + lưu trữ localStorage.
   MỌI thông tin liên hệ, chuyên gia, số liệu dưới đây là DỮ LIỆU MẪU — thay bằng thông tin thật trước khi dùng. */
window.SITE = {
  name: "Góc Lắng Nghe",
  tagline: "Tư vấn tâm lý học đường",
  hotline: "0900 000 000",
  hotlineTel: "0900000000",
  zalo: "https://zalo.me/0900000000",
  messenger: "https://m.me/goclangnghe.mau",
  facebook: "https://facebook.com/goclangnghe.mau",
  email: "lienhe@goclangnghe.example",
  address: "Địa chỉ phòng tư vấn (mẫu), Quận 3, TP.HCM",
  hours: { days: [1, 2, 3, 4, 5, 6], open: 8, close: 20, label: "T2–T7, 8:00–20:00" },
  adminPassword: "admin123"
};

window.CATEGORIES = [
  { id: "phu-huynh", name: "Dành cho phụ huynh" },
  { id: "hoc-sinh", name: "Dành cho học sinh" },
  { id: "ap-luc-thi-cu", name: "Áp lực thi cử" },
  { id: "huong-nghiep", name: "Hướng nghiệp" }
];

window.AUDIENCES = ["Học sinh THCS", "Học sinh THPT", "Phụ huynh", "Giáo viên", "Cả gia đình"];

(function () {
  const POSTS_KEY = "gln3_posts";
  const REQ_KEY = "gln3_requests";

  const seedPosts = [
    {
      id: "con-bong-it-noi", title: "Khi con bỗng ít nói sau giờ học: cha mẹ nên bắt đầu từ đâu?",
      category: "phu-huynh", date: "2026-11-20", readMin: 6, published: true,
      excerpt: "Sự im lặng của tuổi mới lớn không phải lúc nào cũng là dấu hiệu xấu. Điều quan trọng là cách ta mở lời.",
      content: "Nhiều phụ huynh kể rằng con về nhà là vào phòng đóng cửa, hỏi gì cũng \"bình thường\". Ở tuổi 12–17, nhu cầu có không gian riêng là một phần tự nhiên của quá trình trưởng thành.\n\n## Phân biệt im lặng bình thường và dấu hiệu cần chú ý\n\n- Con vẫn ăn ngủ, học tập, gặp bạn bè như cũ: thường là nhu cầu riêng tư.\n- Con bỏ ăn, mất ngủ, bỏ các hoạt động từng yêu thích kéo dài hơn hai tuần: nên tìm hiểu thêm.\n- Con nói những câu như \"chẳng có gì ý nghĩa\": cần lắng nghe ngay và tìm hỗ trợ chuyên môn.\n\n## Mở lời mà không tra hỏi\n\nThay vì \"Hôm nay ở trường thế nào?\", hãy thử những câu cụ thể và nhẹ hơn: \"Hôm nay có chuyện gì làm con buồn cười không?\". Những cuộc trò chuyện tốt thường diễn ra khi cùng làm việc gì đó: nấu ăn, đi xe, dắt chó đi dạo.\n\n> Con không cần cha mẹ có câu trả lời cho mọi chuyện. Con cần biết cha mẹ sẵn sàng nghe mà không vội phán xét.\n\nNếu đã thử nhiều cách mà khoảng cách vẫn lớn dần, một buổi tư vấn có thể giúp cả nhà tìm lại nhịp trò chuyện."
    },
    {
      id: "ap-luc-thi-lop-10", title: "Áp lực thi vào lớp 10: giúp con giữ nhịp trong những tháng cuối",
      category: "ap-luc-thi-cu", date: "2026-11-08", readMin: 7, published: true,
      excerpt: "Một chút lo âu giúp con tập trung. Quá nhiều lo âu khiến con học mãi không vào. Ranh giới nằm ở đâu?",
      content: "Kỳ thi vào lớp 10 là mốc áp lực lớn đầu tiên với nhiều học sinh. Lo lắng ở mức vừa phải giúp con tỉnh táo; vượt ngưỡng, nó làm giảm trí nhớ và khả năng tập trung.\n\n## Dấu hiệu lo âu vượt ngưỡng\n\n- Đau bụng, đau đầu trước giờ học thêm hoặc trước bài kiểm tra.\n- Ngồi vào bàn rất lâu nhưng không học được.\n- Ngủ muộn, dậy mệt, cáu gắt khi nhắc tới điểm số.\n\n## Cha mẹ có thể làm gì\n\n- Giữ lịch ngủ ổn định, ưu tiên ngủ đủ hơn học thêm một giờ.\n- Nói về nỗ lực thay vì so sánh điểm với bạn khác.\n- Cùng con lập kế hoạch dự phòng, để kỳ thi không còn là \"tất cả hoặc không có gì\".\n\n> Một đứa trẻ cảm thấy an toàn sẽ học tốt hơn một đứa trẻ sợ làm cha mẹ thất vọng."
    },
    {
      id: "nhan-dien-bat-nat", title: "Nhận diện bắt nạt học đường, kể cả khi con không kể",
      category: "hoc-sinh", date: "2026-10-25", readMin: 5, published: true,
      excerpt: "Bắt nạt không chỉ là đánh nhau. Tẩy chay, chế giễu trên mạng cũng để lại vết thương sâu.",
      content: "Bắt nạt học đường có nhiều dạng: thể chất, lời nói, tẩy chay khỏi nhóm và bắt nạt trên mạng. Nhiều em không kể vì sợ bị trả đũa hoặc sợ người lớn làm to chuyện.\n\n## Những thay đổi nên để ý\n\n- Đồ dùng hay bị mất, hỏng mà con không giải thích rõ.\n- Con tìm lý do nghỉ học, đổi đường đi học.\n- Con giật mình khi điện thoại báo tin nhắn.\n\n## Khi con mở lời\n\nHãy cảm ơn con vì đã kể. Đừng hứa giữ bí mật tuyệt đối nếu con có nguy cơ bị tổn hại, nhưng hãy cùng con quyết định bước tiếp theo."
    },
    {
      id: "chon-khoi-thi", title: "Chọn khối thi, chọn ngành: khi con chưa biết mình thích gì",
      category: "huong-nghiep", date: "2026-10-12", readMin: 8, published: true,
      excerpt: "Không biết mình thích gì ở tuổi 16 là chuyện rất bình thường. Có những cách để con khám phá dần.",
      content: "Câu hỏi \"Con muốn làm nghề gì?\" có thể khiến nhiều học sinh bối rối. Hướng nghiệp tốt không bắt đầu từ danh sách ngành hot, mà từ việc hiểu chính mình.\n\n## Ba câu hỏi để bắt đầu\n\n- Con thấy thời gian trôi nhanh khi làm việc gì?\n- Môn học nào con thấy dễ chịu dù điểm chưa cao?\n- Con thích làm việc với con người, dữ liệu, đồ vật hay ý tưởng?\n\nCác trắc nghiệm sở thích nghề nghiệp có thể là điểm khởi đầu, nhưng nên được trao đổi cùng chuyên gia để hiểu đúng kết quả."
    },
    {
      id: "giac-ngu-tuoi-teen", title: "Giấc ngủ tuổi teen: vì sao con thức khuya và dậy không nổi",
      category: "phu-huynh", date: "2026-09-30", readMin: 5, published: true,
      excerpt: "Đồng hồ sinh học của tuổi dậy thì thật sự lệch muộn. Hiểu điều đó giúp cha mẹ bớt căng thẳng.",
      content: "Ở tuổi dậy thì, cơ thể tiết hormone gây buồn ngủ muộn hơn khoảng 1–2 giờ so với trẻ nhỏ. Vì vậy, việc con khó ngủ trước 23 giờ không hoàn toàn do lười biếng.\n\n## Gợi ý nhỏ\n\n- Tắt màn hình 45 phút trước giờ ngủ.\n- Giữ giờ thức dậy ổn định cả cuối tuần.\n- Ánh sáng tự nhiên buổi sáng giúp điều chỉnh đồng hồ sinh học."
    },
    {
      id: "ky-nang-tu-cham-soc", title: "5 kỹ năng tự chăm sóc cảm xúc học sinh nên biết",
      category: "hoc-sinh", date: "2026-09-15", readMin: 4, published: true,
      excerpt: "Hít thở sâu, gọi tên cảm xúc, viết nhật ký... những kỹ năng nhỏ giúp em bình tĩnh hơn mỗi ngày.",
      content: "Cảm xúc không có đúng hay sai. Điều quan trọng là em biết mình đang cảm thấy gì và có cách để bình tĩnh lại.\n\n## Năm kỹ năng\n\n- Hít thở 4-4-4: hít vào 4 giây, giữ 4 giây, thở ra 4 giây.\n- Gọi tên cảm xúc: \"Mình đang lo lắng\" thay vì \"Mình tệ quá\".\n- Viết ra giấy những điều đang nghĩ.\n- Vận động nhẹ 10 phút.\n- Nói chuyện với một người em tin tưởng."
    }
  ];

  const seedRequests = [
    { id: "YC-1001", name: "Nguyễn Thị Hoa", phone: "0901 234 567", email: "hoa.mau@example.com", audience: "Phụ huynh",
      message: "Con tôi học lớp 9, dạo này hay cáu gắt và ít nói chuyện với bố mẹ. Tôi muốn được tư vấn cách trò chuyện với con.",
      createdAt: "2026-12-02T09:15", status: "contacted", note: "Đã gọi, hẹn thứ Bảy 9:00." },
    { id: "YC-1002", name: "Trần Minh Khang", phone: "0912 345 678", email: "", audience: "Học sinh THPT",
      message: "Em sắp thi đại học và rất hay mất ngủ, học không vào.", createdAt: "2026-12-03T20:40", status: "new", note: "" }
  ];

  const read = (k, seed) => {
    try { const v = JSON.parse(localStorage.getItem(k)); if (Array.isArray(v)) return v; } catch (e) {}
    localStorage.setItem(k, JSON.stringify(seed)); return seed.slice();
  };
  const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const pad = n => String(n).padStart(2, "0");
  window.localStamp = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`; };

  window.Store = {
    posts: () => read(POSTS_KEY, seedPosts).sort((a, b) => b.date.localeCompare(a.date)),
    publishedPosts() { return this.posts().filter(p => p.published); },
    post(id) { return this.posts().find(p => p.id === id); },
    savePost(p) { const all = this.posts(); const i = all.findIndex(x => x.id === p.id); if (i >= 0) all[i] = p; else all.push(p); write(POSTS_KEY, all); },
    deletePost(id) { write(POSTS_KEY, this.posts().filter(p => p.id !== id)); },
    requests: () => read(REQ_KEY, seedRequests).sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    addRequest(r) {
      const all = this.requests();
      const max = all.reduce((m, x) => Math.max(m, parseInt(String(x.id).replace(/\D/g, ""), 10) || 1000), 1000);
      const rec = { ...r, id: "YC-" + (max + 1), createdAt: localStamp(), status: "new", note: "" };
      all.push(rec); write(REQ_KEY, all); return rec;
    },
    updateRequest(id, patch) { const all = this.requests(); const i = all.findIndex(x => x.id === id); if (i >= 0) { all[i] = { ...all[i], ...patch }; write(REQ_KEY, all); } },
    deleteRequest(id) { write(REQ_KEY, this.requests().filter(x => x.id !== id)); }
  };
})();
