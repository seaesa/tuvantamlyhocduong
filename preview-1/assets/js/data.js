/* Dữ liệu cấu hình và lưu trữ (localStorage). Mọi thông tin liên hệ dưới đây là DỮ LIỆU MẪU – thay bằng thông tin thật trước khi dùng. */
window.SITE = {
  name: "Góc Lắng Nghe",
  hotline: "0900 000 000",          // MẪU
  hotlineTel: "0900000000",         // MẪU
  zalo: "https://zalo.me/0900000000", // MẪU
  messenger: "https://m.me/goclangnghe.mau", // MẪU
  email: "lienhe@goclangnghe.example", // MẪU
  address: "Địa chỉ phòng tư vấn (mẫu)",
  // Giờ tư vấn mẫu: Thứ 2 – Thứ 7, 8:00 – 20:00
  hours: { days: [1, 2, 3, 4, 5, 6], open: 8, close: 20, label: "T2–T7, 8:00–20:00" },
  adminPassword: "admin123" // CHỈ DÙNG DEMO – không phải bảo mật thật
};

window.CATEGORIES = ["Phụ huynh", "Học sinh", "Áp lực thi cử", "Kỹ năng sống"];
window.AUDIENCES = ["Học sinh THCS", "Học sinh THPT", "Phụ huynh", "Giáo viên", "Cả gia đình"];

(function () {
  const SEED_POSTS = [
    {
      id: "con-it-noi-sau-gio-hoc",
      title: "Khi con bỗng ít nói sau giờ học: cha mẹ nên bắt đầu từ đâu?",
      category: "Phụ huynh",
      excerpt: "Sự im lặng của tuổi mới lớn không phải lúc nào cũng là dấu hiệu xấu. Điều quan trọng là cách ta mở lời.",
      date: "2026-11-20",
      readMin: 6,
      published: true,
      content: "Nhiều phụ huynh kể rằng con từng hay kể chuyện lớp, giờ về nhà chỉ chào một câu rồi đóng cửa phòng. Ở tuổi 12–17, nhu cầu có không gian riêng là một phần bình thường của quá trình trưởng thành. Nhưng nếu sự thay đổi đến đột ngột, kéo dài và đi cùng những dấu hiệu khác, đó là lúc cha mẹ nên để tâm hơn.\n\n## Phân biệt \"cần riêng tư\" và \"đang có chuyện\"\n\n- Con vẫn ăn ngủ, vẫn gặp bạn bè, chỉ ít chia sẻ với bố mẹ: thường là nhu cầu riêng tư.\n- Con mất hứng thú với những thứ từng thích, ngủ quá nhiều hoặc quá ít, né tránh đến trường: cần quan sát kỹ hơn.\n- Con nói những câu như \"chẳng có gì quan trọng nữa\": hãy tìm sự hỗ trợ chuyên môn ngay.\n\n## Mở lời mà không tra hỏi\n\nThay vì hỏi \"Hôm nay ở lớp thế nào?\", hãy thử những câu cụ thể và nhẹ hơn: \"Giờ ra chơi hôm nay con ngồi với ai?\" hoặc kể trước một chuyện nhỏ của chính mình. Những cuộc trò chuyện tốt thường diễn ra khi cùng làm việc gì đó, như khi đi xe, nấu ăn, chứ không phải khi ngồi đối diện.\n\n> Con không cần một người hỏi đúng câu. Con cần một người ở đó đủ lâu.\n\n## Khi nào nên tìm chuyên gia\n\nNếu những thay đổi kéo dài hơn hai tuần và ảnh hưởng đến học tập, giấc ngủ hay các mối quan hệ, một buổi tư vấn có thể giúp cả gia đình hiểu chuyện gì đang diễn ra. Cha mẹ có thể đến trước một mình để được hướng dẫn cách đồng hành."
    },
    {
      id: "ap-luc-thi-vao-10",
      title: "Áp lực thi vào lớp 10: giúp con giữ nhịp trong những tháng cuối",
      category: "Áp lực thi cử",
      excerpt: "Một chút lo âu giúp con tập trung. Quá nhiều lo âu khiến con học mãi không vào. Ranh giới nằm ở đâu?",
      date: "2026-11-08",
      readMin: 7,
      published: true,
      content: "Kỳ thi vào lớp 10 là một trong những áp lực lớn đầu tiên mà nhiều học sinh trải qua. Lo lắng ở mức vừa phải là bình thường và thậm chí hữu ích. Vấn đề bắt đầu khi lo âu chiếm chỗ của việc học.\n\n## Dấu hiệu lo âu vượt ngưỡng\n\n- Đau đầu, đau bụng lặp lại vào buổi sáng trước giờ học hoặc trước bài kiểm tra.\n- Ngồi vào bàn rất lâu nhưng không làm được gì.\n- Cáu gắt, khóc khi bị nhắc đến điểm số.\n\n## Điều cha mẹ có thể làm ngay\n\nGiữ nhịp sinh hoạt ổn định: ngủ đủ, ăn đúng bữa, có thời gian vận động. Nói về nỗ lực của con nhiều hơn là về kết quả. Tránh so sánh với bạn bè hay anh chị em.\n\n> \"Bố mẹ tự hào vì con đã cố gắng\" có sức nặng hơn mọi lời nhắc nhở.\n\nNếu con đã có những dấu hiệu trên trong thời gian dài, một vài buổi tư vấn về kỹ năng quản lý lo âu có thể giúp con bước vào phòng thi bình tĩnh hơn."
    },
    {
      id: "bat-nat-hoc-duong",
      title: "Nhận diện bắt nạt học đường, kể cả khi con không kể",
      category: "Học sinh",
      excerpt: "Bắt nạt không chỉ là đánh nhau. Tẩy chay, chế giễu trên mạng cũng để lại vết thương sâu.",
      date: "2026-10-25",
      readMin: 5,
      published: true,
      content: "Rất nhiều học sinh bị bắt nạt không kể với ai, vì xấu hổ, vì sợ bị trả thù, hoặc vì nghĩ người lớn sẽ làm mọi chuyện tệ hơn.\n\n## Những dạng bắt nạt thường bị bỏ qua\n\n- Cô lập: không cho tham gia nhóm, cố ý phớt lờ.\n- Bắt nạt qua mạng: lập nhóm chat nói xấu, đăng ảnh chế.\n- Trêu chọc lặp lại về ngoại hình, hoàn cảnh gia đình.\n\n## Khi con kể với bạn\n\nHãy cảm ơn con vì đã nói. Đừng vội trách con \"sao không đánh lại\" hay \"sao để yên\". Cùng con ghi lại sự việc, sau đó phối hợp với giáo viên chủ nhiệm. Chuyên gia tư vấn có thể giúp con lấy lại sự tự tin và học cách tìm kiếm hỗ trợ."
    },
    {
      id: "thoi-gian-man-hinh",
      title: "Điện thoại, mạng xã hội và giấc ngủ của tuổi teen",
      category: "Kỹ năng sống",
      excerpt: "Cấm đoán hiếm khi hiệu quả. Thỏa thuận cùng con thường đi xa hơn.",
      date: "2026-10-10",
      readMin: 5,
      published: true,
      content: "Thời gian dùng điện thoại là nguồn mâu thuẫn phổ biến trong nhiều gia đình có con tuổi teen. Thay vì đặt ra luật từ một phía, cha mẹ có thể cùng con xây dựng thỏa thuận.\n\n## Một thỏa thuận tốt thường có\n\n- Giờ cất điện thoại buổi tối, áp dụng cho cả bố mẹ.\n- Không dùng điện thoại trong bữa ăn.\n- Một khoảng thời gian không màn hình vào cuối tuần cho cả nhà.\n\nKhi con thấy người lớn cũng giữ lời, thỏa thuận có ý nghĩa hơn nhiều so với mệnh lệnh."
    },
    {
      id: "dinh-huong-nghe-nghiep",
      title: "Con chưa biết mình thích gì: định hướng nghề nghiệp không vội vàng",
      category: "Học sinh",
      excerpt: "Chưa biết mình muốn gì ở tuổi 16 là chuyện rất bình thường. Đây là cách để con bắt đầu khám phá.",
      date: "2026-09-28",
      readMin: 6,
      published: true,
      content: "Câu hỏi \"Con muốn làm nghề gì?\" có thể khiến nhiều học sinh lo lắng, nhất là khi xung quanh ai cũng có vẻ đã biết hướng đi của mình.\n\n## Bắt đầu từ việc hiểu bản thân\n\nĐịnh hướng nghề nghiệp tốt bắt đầu từ sở thích, điểm mạnh và giá trị của con, không phải từ danh sách ngành \"hot\". Các hoạt động trải nghiệm, câu lạc bộ, công việc tình nguyện đều là cách để con thử và hiểu mình hơn.\n\n> Không có lựa chọn nào là cuối cùng ở tuổi mười sáu.\n\nBuổi tư vấn định hướng giúp con sắp xếp những gì mình biết về bản thân thành các lựa chọn cụ thể để cùng gia đình bàn bạc."
    },
    {
      id: "noi-chuyen-voi-thay-co",
      title: "Phối hợp với giáo viên chủ nhiệm khi con gặp khó khăn",
      category: "Phụ huynh",
      excerpt: "Nhà trường và gia đình cùng một phía. Một cuộc trao đổi tốt bắt đầu bằng sự lắng nghe từ cả hai bên.",
      date: "2026-09-12",
      readMin: 4,
      published: true,
      content: "Khi con gặp khó khăn ở trường, cha mẹ thường lo lắng và đôi khi đến gặp giáo viên trong tâm thế phòng thủ. Cuộc trao đổi sẽ hiệu quả hơn khi cả hai bên cùng hướng về đứa trẻ.\n\n## Chuẩn bị trước buổi gặp\n\n- Ghi lại những thay đổi bạn quan sát được ở nhà.\n- Chuẩn bị câu hỏi: con thường thế nào ở lớp, con chơi với ai.\n- Thống nhất cùng một hướng hỗ trợ và hẹn thời điểm trao đổi lại.\n\nNếu cần, chuyên gia tư vấn học đường có thể tham gia làm cầu nối giữa gia đình và nhà trường."
    }
  ];

  const K_POSTS = "gln_posts_v1";
  const K_REQ = "gln_requests_v1";

  function read(key, fallback) {
    try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch (e) { return fallback; }
  }
  function localStamp() { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 19); }
  function write(key, val) { localStorage.setItem(key, JSON.stringify(val)); }

  if (!localStorage.getItem(K_POSTS)) write(K_POSTS, SEED_POSTS);
  if (!localStorage.getItem(K_REQ)) {
    write(K_REQ, [
      { id: "YC-1042", name: "Trần Thu Hà (mẫu)", phone: "0912 345 678", email: "", audience: "Phụ huynh", message: "Con gái lớp 8 dạo này hay khóc, không muốn đi học. Tôi muốn được tư vấn cách nói chuyện với con.", status: "new", note: "", createdAt: "2026-12-03T09:12:00" },
      { id: "YC-1039", name: "Lê Minh Khoa (mẫu)", phone: "0987 654 321", email: "khoa.mau@example.com", audience: "Học sinh THPT", message: "Em sắp thi đại học và rất áp lực, đêm khó ngủ.", status: "contacted", note: "Đã gọi, hẹn buổi online thứ 6.", createdAt: "2026-12-01T20:41:00" }
    ]);
  }

  window.Store = {
    posts() { return read(K_POSTS, []).slice().sort((a, b) => b.date.localeCompare(a.date)); },
    publishedPosts() { return this.posts().filter(p => p.published); },
    post(id) { return read(K_POSTS, []).find(p => p.id === id); },
    savePost(post) {
      const all = read(K_POSTS, []);
      const i = all.findIndex(p => p.id === post.id);
      if (i >= 0) all[i] = post; else all.push(post);
      write(K_POSTS, all);
    },
    deletePost(id) { write(K_POSTS, read(K_POSTS, []).filter(p => p.id !== id)); },
    requests() { return read(K_REQ, []).slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt)); },
    addRequest(r) {
      const all = read(K_REQ, []);
      const max = all.reduce((m, x) => Math.max(m, parseInt(String(x.id).replace(/\D/g, ""), 10) || 0), 1000);
      const rec = { ...r, id: "YC-" + (max + 1), status: "new", note: "", createdAt: localStamp() };
      all.push(rec); write(K_REQ, all); return rec;
    },
    updateRequest(id, patch) {
      const all = read(K_REQ, []);
      const i = all.findIndex(r => r.id === id);
      if (i >= 0) { all[i] = { ...all[i], ...patch }; write(K_REQ, all); }
    },
    deleteRequest(id) { write(K_REQ, read(K_REQ, []).filter(r => r.id !== id)); }
  };
})();
