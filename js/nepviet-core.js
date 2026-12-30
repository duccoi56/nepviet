// =========================================================================
    // 1. GROUNDED DATA: AUTHORITATIVE SOURCES REGISTRY (13 VERIFIED SOURCES)
    // =========================================================================
    const SOURCES = window.NEPVIET_DATA.SOURCES;

    const SOURCE_GROUPS = [
      { id: 'all', name: 'Tất cả' },
      { id: 'khao-cuu', name: 'Khảo cứu' },
      { id: 'di-san', name: 'Di sản' },
      { id: 'thu-tich', name: 'Thư tịch' }
    ];

    // =========================================================================
    // 2. CATEGORIES & VISUAL ASSETS
    // =========================================================================
    const CATEGORIES = [
      { id: 'all', name: 'Tất cả', icon: 'layout-grid', color: 'var(--ios-tint)', bg: 'var(--ios-tint-soft)' },
      { id: 'tin-nguong', name: 'Tín ngưỡng', icon: 'flame', color: 'var(--ios-tint)', bg: 'var(--ios-tint-soft)' },
      { id: 'le-tet', name: 'Lễ Tết', icon: 'sparkles', color: 'var(--ios-amber)', bg: 'var(--ios-amber-soft)' },
      { id: 'vong-doi', name: 'Vòng đời', icon: 'heart-handshake', color: 'var(--ios-jade)', bg: 'var(--ios-jade-soft)' },
      { id: 'giao-tiep', name: 'Cộng đồng', icon: 'users', color: 'var(--ios-indigo)', bg: 'var(--ios-indigo-soft)' },
      { id: 'nghe-thuat', name: 'Diễn xướng', icon: 'music', color: 'var(--ios-tint)', bg: 'var(--ios-tint-soft)' },
      { id: 'lang-nghe', name: 'Làng nghề', icon: 'palette', color: 'var(--ios-amber)', bg: 'var(--ios-amber-soft)' },
      { id: 'dan-toc', name: 'Các dân tộc', icon: 'mountain', color: 'var(--ios-jade)', bg: 'var(--ios-jade-soft)' }
    ];

        function escapeHtml(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    const CUSTOM_PHOTOS = window.NEPVIET_DATA.CUSTOM_PHOTOS;
    const IMAGES = window.NEPVIET_DATA.IMAGES;

    // =========================================================================
    // 3. CUSTOMS DATASET (20 SCHOLARLY ENTRIES WITH XƯA-NAY & FACT-CHECKS)
    // =========================================================================
    const CUSTOMS = window.NEPVIET_DATA.CUSTOMS;

    // Tool-verified Geographic Cultural Hubs for D3 Vector Map of Vietnam
    const CUSTOM_MONOGRAPH_EXTRAS = {
  "tho-cung-to-tien": {
    "offerings": [
      {
        "item": "Hương (nhang) & đèn nến",
        "meaning": "Biểu trưng cho sợi dây giao cảm giữa dương thế và cõi linh; ánh đèn giữ sự ấm cúng và trang nghiêm trên bàn thờ gia tiên."
      },
      {
        "item": "Nước sạch (hoặc trà nóng) & trầu cau",
        "meaning": "Nước thanh khiết tượng trưng cho lòng thành trong sạch; trầu cau là lễ mở đầu giao tiếp cổ truyền mời ông bà về chứng giám."
      },
      {
        "item": "Mâm cỗ mặn (hoặc cỗ chay)",
        "meaning": "Thể hiện sự hiếu kính bằng sản vật mùa vụ và món ăn quen thuộc lúc sinh thời của người đã khuất, không câu nệ mâm cao cỗ đầy."
      }
    ],
    "folkQuote": {
      "verse": "Con người có tổ có tông, như cây có cội, như sông có nguồn.",
      "context": "Tục ngữ — ca dao phổ biến về đạo hiếu và ý thức cội nguồn dòng họ",
      "note": "Khẳng định thờ cúng tổ tiên của người Việt đặt trọng tâm ở đạo lý tri ân huyết thống, không phải sự sợ hãi thần linh.",
      "sourceId": "nxk-kttnv",
      "chapter": "Mục Gia đình — Đạo hiếu"
    },
    "etiquette": {
      "shouldDo": "Giữ bàn thờ sạch sẽ, thắp hương số lẻ (1 hoặc 3 nén), ăn mặc chỉnh tề khi hành lễ và mời họ hàng sum họp để nhắc nhớ gia phong.",
      "avoid": "Tránh để bàn thờ bụi bặm, đặt đồ dùng sinh hoạt lộn xộn lên hương án hoặc cãi vã, to tiếng trong ngày giỗ.",
      "superstitionNote": "Việc đốt hàng mã quá nhiều, bày cỗ linh đình vượt quá khả năng tài chính là biến tướng hình thức; thư tịch cổ như Phan Kế Bính và Phạm Đình Hổ đều nhấn mạnh lễ cốt ở lòng thành."
    },
    "regionalTable": [
      {
        "label": "Mâm cỗ đặc trưng",
        "bac": "Cỗ bát đĩa cân đối (xôi, gà luộc, nem, canh măng hoặc bóng bì)",
        "trung": "Chú trọng vị đậm đà, có bánh ít lá gai, chả Huế, nem chua",
        "nam": "Thịt kho hột vịt, khổ qua dồn thịt, gỏi cuốn, bánh tét hoặc chè"
      },
      {
        "label": "Không khí ngày giỗ",
        "bac": "Nghiêm trang, đề cao vai trò trưởng tộc và thứ bậc trong họ",
        "trung": "Cẩn trọng trong khấn vái, thường kết hợp cúng Tiên thường chu đáo",
        "nam": "Cởi mở, mến khách (đám giỗ mời cả láng giềng thân thiết)"
      }
    ],
    "historyTimeline": [
      {
        "era": "Lý – Trần (TK XI–XIV)",
        "detail": "Thờ cúng tổ tiên hòa quyện với tinh thần Tam giáo đồng nguyên; triều đình lập Thái Miếu thờ liệt tổ song hành với bàn thờ gia tiên trong dân gian."
      },
      {
        "era": "Lê – Nguyễn (TK XV–XIX)",
        "detail": "Quy chuẩn hóa qua Hồng Đức Thiện Chính Thư và Thọ Mai Gia Lễ với đầy đủ lễ Tiên thường, Chính kỵ, ruộng hương hỏa và gia phả dòng họ."
      },
      {
        "era": "Đương đại",
        "detail": "Linh hoạt trong không gian căn hộ đô thị, giản lược thủ tục đốt vàng mã nhưng vẫn giữ trọn nén tâm hương và bữa cơm đoàn tụ ngày giỗ."
      }
    ]
  },
  "tin-nguong-hung-vuong": {
    "offerings": [
      {
        "item": "Bánh chưng (hình vuông) & bánh giầy (hình tròn)",
        "meaning": "Biểu trưng cho quan niệm Trời tròn – Đất vuông và nền văn minh lúa nước gắn với truyền thuyết Lang Liêu."
      },
      {
        "item": "Hương hoa, nước trong & ngũ quả",
        "meaning": "Lễ vật thanh khiết dâng lên các Vua Hùng tại Đền Thượng (Nghĩa Lĩnh) thể hiện lòng thành kính của toàn dân."
      },
      {
        "item": "Xôi ngũ sắc & lễ vật địa phương",
        "meaning": "Phản ánh sự hội tụ của cộng đồng các dân tộc vùng đất Tổ Phú Thọ và các địa phương cùng về giỗ Tổ."
      }
    ],
    "folkQuote": {
      "verse": "Dù ai đi ngược về xuôi, nhớ ngày Giỗ Tổ mồng Mười tháng Ba.",
      "context": "Ca dao truyền tụng về ngày Quốc giỗ Đền Hùng",
      "note": "Từ năm 1917 (niên hiệu Khải Định thứ 2), ngày 10/3 âm lịch được định lệ chính thức làm ngày Quốc tế Giỗ Tổ Hùng Vương.",
      "sourceId": "unesco-2012",
      "chapter": "Hồ sơ ghi danh Di sản văn hóa phi vật thể đại diện của nhân loại"
    },
    "etiquette": {
      "shouldDo": "Hành lễ trang nghiêm, giữ gìn cảnh quan di tích, tìm hiểu tích sử Hùng Vương và giáo dục con cháu ý thức nguồn cội.",
      "avoid": "Tránh chen lấn xô đẩy, đặt tiền lẻ tràn lan lên ban thờ hay gốc cây cổ thụ tại khu di tích.",
      "superstitionNote": "Tín ngưỡng thờ cúng Hùng Vương là tín ngưỡng tri ân tiền nhân dựng nước, không phải nơi cầu tài lộc hay bói toán mê tín."
    },
    "regionalTable": [
      {
        "label": "Không gian hành lễ",
        "bac": "Trọng tâm tại Khu di tích Đền Hùng (Phú Thọ) và các đình làng thờ Hùng Vương",
        "trung": "Tổ chức lễ dâng hương tại các đền tưởng niệm và địa phương",
        "nam": "Lễ giỗ Tổ trang trọng tại Đền tưởng niệm các Vua Hùng (TP.HCM, Cần Thơ...)"
      },
      {
        "label": "Sinh hoạt cộng đồng",
        "bac": "Rước kiệu các xã vùng ven, hát Xoan, thi gói bánh chưng",
        "trung": "Dâng hương kết hợp sinh hoạt văn hóa truyền thống địa phương",
        "nam": "Dâng bánh tét, trái cây đặc sản Nam Bộ cùng lễ tế cổ truyền"
      }
    ]
  },
  "tin-nguong-tho-mau": {
    "offerings": [
      {
        "item": "Hoa tươi, quả ngọt, trầu cau & nước sạch",
        "meaning": "Biểu trưng cho tinh túy thiên nhiên dâng lên các vị Thánh Mẫu cai quản ba miền Trời – Rừng núi – Sông nước."
      },
      {
        "item": "Bộ trang phục, khăn chầu áo ngự theo màu phủ",
        "meaning": "Màu sắc quy định rõ miền cai quản: Đỏ (Thiên phủ), Xanh (Nhạc phủ), Trắng (Thoải phủ), Vàng (Địa phủ)."
      },
      {
        "item": "Âm nhạc Chầu văn (đàn nguyệt, phách, trống)",
        "meaning": "Dẫn dắt nhịp điệu nghi lễ Hầu đồng và ca ngợi công đức các nhân vật lịch sử, anh hùng dân tộc được thờ phụng."
      }
    ],
    "folkQuote": {
      "verse": "Tháng Tám giỗ Cha, tháng Ba giỗ Mẹ.",
      "context": "Câu truyền khẩu dân gian về hai kỳ đại lễ lớn của tín ngưỡng bản địa",
      "note": "'Cha' chỉ Đức Thánh Trần (Trần Hưng Đạo, 20/8 âm lịch); 'Mẹ' chỉ Thánh Mẫu Liễu Hạnh (3/3 âm lịch tại Phủ Dầy).",
      "sourceId": "unesco-2016",
      "chapter": "Hồ sơ Thực hành Tín ngưỡng thờ Mẫu Tam phủ"
    },
    "etiquette": {
      "shouldDo": "Tôn trọng không gian phủ, đền; hiểu đúng giá trị nghệ thuật tổng hợp (Chầu văn, trang phục, diễn xướng) và lòng biết ơn tiền nhân.",
      "avoid": "Tránh ăn mặc phản cảm, quay phim chụp ảnh gây mất trật tự khi cộng đồng đang thực hành nghi lễ.",
      "superstitionNote": "UNESCO và giới nghiên cứu nhấn mạnh cần phân biệt thực hành tín ngưỡng lành mạnh với hành vi lợi dụng hầu đồng để trục lợi, phán truyền mê tín hoặc đốt vàng mã xa hoa."
    },
    "regionalTable": [
      {
        "label": "Trung tâm tiêu biểu",
        "bac": "Phủ Dầy (Nam Định), Phủ Tây Hồ (Hà Nội), Đền Sòng (Thanh Hóa)",
        "trung": "Điện Hòn Chén (Huế) — giao thoa thờ Mẫu với Thiên Y A Na",
        "nam": "Miếu Bà Chúa Xứ núi Sam, Linh Sơn Thánh Mẫu (gần gũi tinh thần thờ Nữ thần)"
      },
      {
        "label": "Hình thức diễn xướng",
        "bac": "Hầu đồng chuẩn mực cùng hát Chầu văn Bắc Bộ",
        "trung": "Hầu văn Huế kết hợp ca Huế và nghi lễ cung đình hóa",
        "nam": "Múa bóng rỗi, hát địa nàng đặc trưng văn hóa phương Nam"
      }
    ]
  },
  "le-hoi-cau-ngu-ca-ong": {
    "offerings": [
      {
        "item": "Lễ vật chay/mặn dâng Lăng Ông (không dùng hải sản làm lễ chính ở nhiều vạn)",
        "meaning": "Tỏ lòng tôn kính Đức Ngài Nam Hải Tướng quân — vị thần hộ mệnh cứu ngư dân qua sóng gió."
      },
      {
        "item": "Sắc phong & long vị Nam Hải Tướng quân",
        "meaning": "Khẳng định vị thế chính danh của tục thờ Cá Ông trong lịch sử triều Nguyễn và đời sống vạn chài."
      },
      {
        "item": "Mái chèo & đạo cụ Hò Bả Trạo",
        "meaning": "Tái hiện cảnh vượt sóng ra khơi, cầu cho một mùa đánh bắt bình an, khoang thuyền đầy cá."
      }
    ],
    "folkQuote": {
      "verse": "Sông sâu sóng cả chớ lo, có Ông Nam Hải hộ cho thuyền về.",
      "context": "Câu hát dân gian của ngư dân vùng biển duyên hải Trung – Nam Bộ",
      "note": "Thể hiện tâm lý nương tựa tinh thần của cư dân đánh bắt xa bờ trước thiên nhiên khắc nghiệt.",
      "sourceId": "hnt-sthh",
      "chapter": "Mục Tín ngưỡng thờ Cá Ông & Lễ Nghinh Ông"
    },
    "etiquette": {
      "shouldDo": "Giữ sự tôn kính khi vào Lăng Ông, tuân thủ hướng dẫn an toàn đường thủy khi tham dự đoàn thuyền Nghinh Ông trên biển.",
      "avoid": "Tránh gọi tên suồng sã hay thiếu tôn trọng trước ngọc cốt Cá Ông được lưu giữ tại lăng.",
      "superstitionNote": "Tục thờ Cá Ông bắt nguồn từ kinh nghiệm thực tế cá voi thường dìu thuyền gặp nạn và đạo lý 'uống nước nhớ nguồn' của ngư dân, không nên gán ghép các lời đồn thổi kỳ bí."
    },
    "regionalTable": [
      {
        "label": "Tên gọi lễ hội",
        "bac": "Một số vùng ven biển có lễ cầu ngư gắn với thờ Thành hoàng biển",
        "trung": "Lễ hội Cầu Ngư (Đà Nẵng, Bình Định, Khánh Hòa, Bình Thuận)",
        "nam": "Lễ hội Nghinh Ông (Cần Giờ, Vũng Tàu, Bến Tre, Kiên Giang)"
      },
      {
        "label": "Diễn xướng đặc trưng",
        "bac": "Hát chèo, bơi chải truyền thống",
        "trung": "Hò Bả Trạo và hát Tuồng (hát Bội) chầu thần",
        "nam": "Nghinh Ông trên biển, hát Bội và nhạc lễ Nam Bộ"
      }
    ]
  },
  "tet-nguyen-dan": {
    "offerings": [
      {
        "item": "Mâm ngũ quả",
        "meaning": "Tượng trưng cho ngũ hành và ước vọng năm mới đủ đầy (Phúc – Lộc – Thọ – Khang – Ninh), biến hóa linh hoạt theo thổ sản từng miền."
      },
      {
        "item": "Bánh chưng / bánh tét & dưa hành / củ kiệu",
        "meaning": "Kết tinh của hạt gạo nếp, đậu xanh, thịt lợn cùng vị chua thanh cân bằng âm dương trong bữa ăn ngày Tết."
      },
      {
        "item": "Hoa đào / hoa mai & câu đối đỏ",
        "meaning": "Sắc xuân xua tan giá lạnh mùa đông, cầu mong bình an, thuận hòa và khởi đầu tốt lành cho cả gia đình."
      }
    ],
    "folkQuote": {
      "verse": "Thịt mỡ, dưa hành, câu đối đỏ; Cây nêu, tràng pháo, bánh chưng xanh.",
      "context": "Câu đối dân gian khái quát những biểu tượng kinh điển của Tết cổ truyền",
      "note": "Phản ánh đầy đủ cả lớp vật chất (ẩm thực), không gian trang trí (câu đối, cây nêu) lẫn sinh hoạt tinh thần ngày xuân.",
      "sourceId": "nxk-kttnv",
      "chapter": "Mục Lễ Tết — Mùa xuân"
    },
    "etiquette": {
      "shouldDo": "Dọn dẹp nhà cửa trước Giao thừa, chúc Tết họ hàng theo thứ bậc, giữ lời ăn tiếng nói hòa nhã và mừng tuổi người già, trẻ nhỏ.",
      "avoid": "Tránh tranh cãi, làm vỡ đồ đạc hoặc đòi nợ trong ba ngày đầu năm để giữ không khí đầm ấm.",
      "superstitionNote": "Tục kiêng quét nhà mồng Một hay chọn tuổi xông đất mang ý nghĩa tâm lý giữ gìn hòa khí đầu xuân; không nên quá cực đoan gây căng thẳng cho người thân hoặc khách đến chơi."
    },
    "regionalTable": [
      {
        "label": "Hoa & bánh chính",
        "bac": "Hoa đào, quất cảnh; bánh chưng vuông, dưa hành muối",
        "trung": "Hoa mai hoặc đào nhạt; bánh tét, dưa món (củ cải, cà rốt phơi nắng)",
        "nam": "Hoa mai vàng; bánh tét nhân đậu/chuối, củ kiệu tôm khô"
      },
      {
        "label": "Mâm ngũ quả",
        "bac": "Chuối xanh, bưởi (hoặc phật thủ), đào, hồng, quýt",
        "trung": "Linh hoạt theo mùa vụ địa phương, không quá câu nệ tên gọi",
        "nam": "Mãng cầu, dừa, đu đủ, xoài (cầu vừa đủ xài), tránh chuối và cam"
      }
    ],
    "historyTimeline": [
      {
        "era": "Lý – Trần",
        "detail": "Sử sách ghi nhận tục gói bánh chưng, dựng cây nêu, lễ Tiến xuân ngưu và chúc thọ vua cha đầu năm mới."
      },
      {
        "era": "Lê – Nguyễn",
        "detail": "Định hình trọn vẹn chuỗi lễ từ 23 tháng Chạp đến lễ Hạ nêu mùng 7, phổ biến câu đối đỏ, tranh Đông Hồ – Hàng Trống và hội xuân làng xã."
      },
      {
        "era": "Đương đại",
        "detail": "Trở thành kỳ nghỉ đoàn viên lớn nhất năm; kết hợp giữa nếp cúng gia tiên truyền thống với du xuân và kết nối gia đình xa quê."
      }
    ]
  },
  "ong-cong-ong-tao": {
    "offerings": [
      {
        "item": "Ba chiếc mũ (2 mũ đàn ông có cánh chuồn, 1 mũ đàn bà)",
        "meaning": "Tượng trưng cho bộ ba Thổ Công – Thổ Địa – Thổ Kỳ (hai ông một bà) cai quản bếp núc và đất đai trong nhà."
      },
      {
        "item": "Cá chép sống thả phóng sinh",
        "meaning": "Phương tiện đưa Táo quân về chầu trời theo quan niệm 'cá vượt Vũ Môn', đồng thời mang ý nghĩa phóng sinh hướng thiện."
      },
      {
        "item": "Mâm cỗ mặn hoặc lễ ngọt (xôi, chè trôi nước/chè kho)",
        "meaning": "Cảm tạ thần bếp đã giữ lửa ấm cho gia đình suốt một năm, cầu mong lời tâu báo tốt đẹp."
      }
    ],
    "folkQuote": {
      "verse": "Tháng Chạp hai mươi ba, đưa ông Táo về chầu Ngọc Hoàng.",
      "context": "Lệ dân gian mở đầu chuỗi nghi lễ đón Tết Nguyên Đán",
      "note": "Theo Gia Định thành thông chí (Trịnh Hoài Đức), người Nam Bộ xưa cúng Táo quân vào đêm 23 tháng Chạp với lễ vật giản dị gồm kẹo thèo lèo, bánh in.",
      "sourceId": "thd-gdttc",
      "chapter": "Quyển IV: Phong tục chí"
    },
    "etiquette": {
      "shouldDo": "Cúng trước giờ Ngọ (12h trưa) ngày 23 tháng Chạp (hoặc tối 23 tùy tập quán địa phương), thả cá nhẹ tay tại nguồn nước sạch, không vứt túi nilon xuống sông hồ.",
      "avoid": "Tránh thả cá từ trên cầu cao làm cá chết hoặc đổ tro vàng mã trực tiếp xuống nguồn nước gây ô nhiễm.",
      "superstitionNote": "Không cần đốt đồ vàng mã cồng kềnh; tinh thần cốt lõi của lễ tiễn Táo quân là nhìn lại nếp ăn ở trong năm và dọn dẹp bếp núc sạch sẽ đón Tết."
    },
    "regionalTable": [
      {
        "label": "Thời điểm cúng",
        "bac": "Thường cúng trước 12h trưa ngày 23 tháng Chạp",
        "trung": "Cúng vào sáng hoặc chiều ngày 23 tháng Chạp",
        "nam": "Thường cúng vào buổi tối ngày 23 sau khi cả nhà dùng cơm xong"
      },
      {
        "label": "Lễ vật nổi bật",
        "bac": "Cá chép sống thả sông hồ, mâm cỗ mặn có xôi gấc, gà luộc",
        "trung": "Ngựa giấy có yên cương, lễ vật gọn nhẹ",
        "nam": "Kẹo thèo lèo (mè xửng/kẹo đậu phộng), bộ 'cò bay ngựa chạy'"
      }
    ]
  },
  "tet-han-thuc": {
    "offerings": [
      {
        "item": "Bánh trôi (nhân đường phên, thả nước sôi nổi lên)",
        "meaning": "Gợi hình ảnh viên mãn, trong trắng; tên gọi dân dã gắn với triết lý 'bảy nổi ba chìm' của người phụ nữ Việt."
      },
      {
        "item": "Bánh chay (nhân đậu xanh, chan nước đường bột sắn hoa bưởi)",
        "meaning": "Hương vị thanh mát phù hợp tiết cuối xuân chớm hạ, thể hiện lòng thành thanh khiết dâng tổ tiên."
      },
      {
        "item": "Hương hoa & nước sạch (không cần mâm cao cỗ đầy)",
        "meaning": "Giữ tinh thần lễ tiết nhẹ nhàng hướng về cội nguồn mà không phô trương."
      }
    ],
    "folkQuote": {
      "verse": "Thân em vừa trắng lại vừa tròn, bảy nổi ba chìm với nước non.",
      "context": "Thơ Nôm 'Bánh trôi nước' — Hồ Xuân Hương",
      "note": "Cho thấy bánh trôi đã Việt hóa sâu sắc vào tâm thức dân gian, tách hẳn khỏi tích Giới Tử Thôi kiêng lửa của Trung Hoa cổ đại.",
      "sourceId": "nt-1970",
      "chapter": "Mục Tiết mồng 3 tháng 3"
    },
    "etiquette": {
      "shouldDo": "Cùng các thành viên trong gia đình (nhất là trẻ nhỏ) tự nặn bánh trôi, bánh chay rồi dâng cúng tổ tiên vào buổi sáng mồng 3/3.",
      "avoid": "Không cần kiêng nấu ăn hay kiêng nhóm lửa cả ngày vì người Việt không theo lệ 'hàn thực' tuyệt đối.",
      "superstitionNote": "Một số nơi gọi nhầm lễ này là 'Tết Bánh Trôi' rồi kiêng dùng bếp lửa; thực tế khảo cứu cho thấy người Việt vẫn đun nấu bình thường và coi trọng ý nghĩa đoàn viên gia đình."
    },
    "regionalTable": [
      {
        "label": "Mức độ phổ biến",
        "bac": "Rất phổ biến ở đồng bằng Bắc Bộ, hầu như nhà nào cũng làm bánh trôi",
        "trung": "Ít phổ biến hơn, nhiều nơi gắn với tiết Thanh Minh tảo mộ",
        "nam": "Chủ yếu duy trì trong các gia đình gốc Bắc và cộng đồng người Hoa"
      },
      {
        "label": "Hương vị bánh",
        "bac": "Bánh trôi đường phên, bánh chay chan nước đường ướp hoa bưởi",
        "trung": "Có nơi thay bằng chè trôi nước gừng ấm",
        "nam": "Gần gũi với chè trôi nước nhân đậu xanh nước cốt dừa"
      }
    ]
  },
  "tet-doan-ngo": {
    "offerings": [
      {
        "item": "Cơm rượu nếp (nếp cẩm hoặc nếp cái hoa vàng)",
        "meaning": "Vị cay nồng nhẹ của men gạo được dân gian dùng vào sáng sớm lúc bụng đói để 'diệt sâu bọ', kích thích tiêu hóa mùa nóng."
      },
      {
        "item": "Hoa quả đầu mùa (mận, vải, đào, dưa hấu)",
        "meaning": "Tạ ơn đất trời cho mùa quả ngọt giữa năm và bổ sung thanh nhiệt trong tiết trời chính hạ."
      },
      {
        "item": "Bánh tro (bánh ú nước tro) & thịt vịt (miền Trung – Nam)",
        "meaning": "Bánh tro tính mát dễ tiêu; thịt vịt có tính hàn giúp giải nhiệt giữa mùa hè oi bức."
      }
    ],
    "folkQuote": {
      "verse": "Tháng Năm ngày tết Đoan Dương, là ngày sâu bọ tìm đường mà đi.",
      "context": "Ca dao dân gian về lệ 'giết sâu bọ' sáng mồng 5 tháng 5",
      "note": "Ở Việt Nam, Tết Đoan Ngọ gắn chặt với tri thức dưỡng sinh nông nghiệp mùa hè hơn là tích Khuất Nguyên.",
      "sourceId": "pkb-1915",
      "chapter": "Mục Tết Đoan Ngọ"
    },
    "etiquette": {
      "shouldDo": "Dùng cơm rượu và trái cây tươi điều độ vào buổi sáng, hái hoặc dùng các loại lá thuốc dân gian đúng kiến thức y học, cúng tổ tiên vào chính Ngọ.",
      "avoid": "Tránh ăn quá nhiều rượu nếp khi đau dạ dày hoặc trẻ nhỏ dùng đồ uống lên men quá mức.",
      "superstitionNote": "Quan niệm hái lá thuốc đúng 12h trưa mồng 5 mới 'linh nghiệm' thực chất phản ánh kinh nghiệm thu hái thảo dược khi nắng ráo, tinh dầu đậm đặc nhất."
    },
    "regionalTable": [
      {
        "label": "Món đặc trưng",
        "bac": "Rượu nếp cái/nếp cẩm, mận hậu, vải thiều, bánh gio mật mía",
        "trung": "Thịt vịt luộc/cháo vịt, bánh ú tro, chè kê",
        "nam": "Bánh ú bá trạng/bánh ú nước tro, cơm rượu viên tròn, chè trôi nước, thịt vịt"
      },
      {
        "label": "Tập quán đi kèm",
        "bac": "Khảo cây ăn quả (nhắc cây ra nhiều trái), hái lá thuốc Nam",
        "trung": "Tắm biển/tắm lá giải nhiệt giữa trưa mồng 5",
        "nam": "Gói bánh ú tro biếu họ hàng, ăn vịt giải nhiệt"
      }
    ]
  },
  "tet-trung-thu": {
    "offerings": [
      {
        "item": "Bánh nướng & bánh dẻo (hình tròn, hình vuông)",
        "meaning": "Biểu trưng cho trăng rằm viên mãn, sự đoàn tụ gia đình và lòng biết ơn vụ mùa thu hoạch."
      },
      {
        "item": "Mâm cỗ trông trăng (bưởi, hồng, cốm, chuối tiêu)",
        "meaning": "Hội tụ sản vật đặc trưng của mùa thu Việt Nam, được bày biện tỉ mỉ để trẻ nhỏ phá cỗ dưới ánh trăng."
      },
      {
        "item": "Đèn ông sao, đèn kéo quân & đầu lân",
        "meaning": "Đồ chơi thủ công truyền thống nuôi dưỡng trí tưởng tượng và gắn kết trẻ em trong xóm làng."
      }
    ],
    "folkQuote": {
      "verse": "Tết Trung Thu rước đèn đi chơi, em rước đèn đi khắp phố phường.",
      "context": "Bài đồng dao – thiếu nhi quen thuộc về đêm hội rằm tháng Tám",
      "note": "Trong Lịch triều hiến chương loại chí và văn bia thời Lý, hội Trung Thu đã có mặt sớm trong sinh hoạt cung đình lẫn dân gian Đại Việt.",
      "sourceId": "phc-lthclc",
      "chapter": "Lễ nghi chí — Tiết lễ trong năm"
    },
    "etiquette": {
      "shouldDo": "Tổ chức mâm cỗ gia đình ấm cúng, kể chuyện sự tích chú Cuội – chị Hằng, khuyến khích trẻ em tự làm đèn lồng thủ công.",
      "avoid": "Tránh biến Trung Thu thành cuộc đua tặng quà xa xỉ làm mất đi ý nghĩa Tết đoàn viên và Tết thiếu nhi.",
      "superstitionNote": "Tục ngắm trăng đoán mùa màng (trăng vàng trúng tằm, trăng xanh có thiên tai) là kinh nghiệm quan sát khí tượng dân gian, không phải bói toán."
    },
    "regionalTable": [
      {
        "label": "Sản vật mâm cỗ",
        "bac": "Cốm làng Vòng, hồng đỏ, bưởi Diễn/Đoan Hùng, chó bưởi",
        "trung": "Thanh trà Huế, bánh in, mâm quả mộc mạc",
        "nam": "Bánh pía, bánh trung thu nhân thập cẩm/đậu xanh, trái cây miệt vườn"
      },
      {
        "label": "Sinh hoạt đêm rằm",
        "bac": "Rước đèn ông sao, phá cỗ tập thể, múa sư tử",
        "trung": "Múa lân trên phố cổ Hội An, thả hoa đăng sông Hoài",
        "nam": "Múa lân sư rồng sôi động tại các khu phố và xóm ấp"
      }
    ]
  },
  "tet-ha-nguyen-com-moi": {
    "offerings": [
      {
        "item": "Cơm gạo nếp mới (hoặc xôi cốm, bánh dày lúa mới)",
        "meaning": "Dâng hạt ngọc đầu mùa lên tổ tiên và Thần Nông trước khi con cháu thụ hưởng, thể hiện đạo lý tri ân."
      },
      {
        "item": "Canh hoặc món đồng quê mùa gặt (rươi, cá đồng, gà mái tơ)",
        "meaning": "Phản ánh sản vật đặc trưng tháng Mười âm lịch khi vụ lúa mùa vừa khép lại."
      },
      {
        "item": "Hương hoa & rượu nếp mới",
        "meaning": "Tạ ơn mưa thuận gió hòa trong năm cũ, cầu mong vụ chiêm sắp tới bội thu."
      }
    ],
    "folkQuote": {
      "verse": "Tháng Mười chưa cười đã tối; Cơm mới cá kho, tạ ơn ông bà.",
      "context": "Tục ngữ nông nghiệp gắn với tiết Hạ Nguyên (Rằm tháng 10)",
      "note": "Nhấn mạnh nhịp thời gian ngắn ngày của mùa đông và niềm vui thu hoạch sau vụ lúa chính trong năm.",
      "sourceId": "nxk-kttnv",
      "chapter": "Mục Thời tiết — Nông nghiệp"
    },
    "etiquette": {
      "shouldDo": "Dâng bát cơm gạo mới đầu tiên lên bàn thờ gia tiên rồi cả nhà sum họp thưởng thức bữa cơm đầm ấm.",
      "avoid": "Tránh phung phí lúa gạo hoặc xem nhẹ ý nghĩa biết ơn công sức người nông dân.",
      "superstitionNote": "Lễ Cơm mới hoàn toàn là nghi lễ tạ ơn nông nghiệp và tưởng nhớ tổ tiên, không gắn với các nghi thức giải hạn tốn kém."
    },
    "regionalTable": [
      {
        "label": "Thời điểm tổ chức",
        "bac": "Rằm tháng 10 âm lịch (Tết Hạ Nguyên / Tết Cơm mới)",
        "trung": "Tùy lịch thu hoạch lúa vụ mùa từng địa phương, thường trong tháng 10",
        "nam": "Nhiều vùng làm lễ Cúng Thần Nông và ăn cơm mới sau mùa gặt"
      },
      {
        "label": "Món ăn tiêu biểu",
        "bac": "Cơm nếp mới, chả rươi (ở vùng ven sông), bánh dày",
        "trung": "Xôi nếp mới, gà luộc, cá đồng kho nghệ",
        "nam": "Cơm lúa mới, cá lóc nướng trui hoặc canh chua đồng quê"
      }
    ]
  },
  "cuoi-hoi-truyen-thong": {
    "offerings": [
      {
        "item": "Trầu cau tươi (buồng cau đẹp, lá trầu không)",
        "meaning": "Lễ vật bất biến mở đầu lời thưa chuyện thông gia, tượng trưng cho nghĩa tình son sắt thủy chung."
      },
      {
        "item": "Bánh chưng – bánh dày hoặc bánh phu thê (xu xê)",
        "meaning": "Thể hiện sự hòa hợp âm dương, gắn bó vuông tròn giữa vợ và chồng."
      },
      {
        "item": "Trà, rượu cặp & cặp đèn cầy long phụng (đặc trưng Trung – Nam)",
        "meaning": "Thắp sáng bàn thờ gia tiên nhà gái trong lễ gia tiên, cầu chúc đôi lứa sum vầy hạnh phúc."
      }
    ],
    "folkQuote": {
      "verse": "Thuận vợ thuận chồng, tát biển Đông cũng cạn.",
      "context": "Tục ngữ Việt Nam về nền tảng hạnh phúc hôn nhân",
      "note": "Trong Lịch triều hiến chương loại chí (Lễ nghi chí), Phan Huy Chú ghi nhận hôn lễ Việt Nam tiếp thu khung Lục lễ nhưng luôn đề cao lễ trầu cau bản địa và sự thuận hòa hai họ.",
      "sourceId": "phc-lthclc",
      "chapter": "Lễ nghi chí — Mục Hôn lễ"
    },
    "etiquette": {
      "shouldDo": "Tôn trọng gia lễ hai bên, thống nhất rõ ràng số mâm quả và nghi thức trước ngày cưới, ưu tiên sự trang trọng và ấm cúng.",
      "avoid": "Tránh thách cưới nặng nề về vật chất hoặc áp đặt tập quán vùng này lên vùng kia gây bất hòa hai gia đình.",
      "superstitionNote": "Nhiều quy tắc kiêng kỵ khắt khe (như cấm mẹ cô dâu đi đưa dâu hay quá nặng nề chuyện 'kỵ tuổi') là tập quán cũ cần được nhìn nhận linh hoạt, nhân văn theo đời sống hiện đại."
    },
    "regionalTable": [
      {
        "label": "Số lượng mâm quả",
        "bac": "Số lẻ (5, 7, 9 tráp), lễ vật bên trong thường đi theo cặp chẵn",
        "trung": "Gọn gàng, tinh tế (thường 4–6 mâm), có bánh phu thê và nến tơ hồng",
        "nam": "Số chẵn (4, 6, 8 mâm), có cặp đèn cầy long phụng và cặp trà rượu"
      },
      {
        "label": "Nghi lễ nổi bật",
        "bac": "Lễ dạm ngõ, ăn hỏi, xin dâu và rước dâu chuẩn mực",
        "trung": "Rất coi trọng lễ gia tiên và lời phát biểu trang trọng của hai họ",
        "nam": "Lễ lên đèn (thắp cặp đèn long phụng trên bàn thờ) và tục đãi tiệc thân tình"
      }
    ],
    "historyTimeline": [
      {
        "era": "Lý – Trần",
        "detail": "Phản ánh rõ tính trọng nữ và vai trò trầu cau trong lễ hỏi; hôn lễ dân gian giản dị, đề cao sự ưng thuận của hai họ."
      },
      {
        "era": "Lê – Nguyễn",
        "detail": "Chuẩn hóa theo Lục lễ (Nạp thái, Vấn danh, Nạp cát, Nạp tệ, Thỉnh kỳ, Thân nghênh), được Phan Kế Bính ghi chép chi tiết đầu thế kỷ XX."
      },
      {
        "era": "Đương đại",
        "detail": "Rút gọn thành 3 nghi thức cốt lõi (Dạm ngõ – Ăn hỏi – Vu quy/Thành hôn), giữ trọn lễ gia tiên và mâm tráp trầu cau."
      }
    ]
  },
  "sinh-con-day-thang-thoi-noi": {
    "offerings": [
      {
        "item": "12 chén chè nhỏ + 1 tô chè lớn & 12 đĩa xôi nhỏ + 1 đĩa lớn",
        "meaning": "Dâng 12 Bà Mụ (thập nhị Mụ bà) đã nặn hình hài đứa trẻ và 1 Bà Chúa (Đức Ông / Tiên Sư) trông nom tổng thể."
      },
      {
        "item": "Gà luộc chéo cánh (hoặc vịt luộc tùy vùng) & bộ hài giấy",
        "meaning": "Tạ ơn các vị thần hộ sinh đã che chở cho hai mẹ con vượt cạn bình an trong tháng đầu đời."
      },
      {
        "item": "Mâm đồ vật bốc thử trong lễ Thôi nôi (bút, sách, lược, gương...)",
        "meaning": "Nghi thức vui mang tính chúc phúc cho tương lai của bé khi tròn 1 tuổi, không phải tiên tri số mệnh."
      }
    ],
    "folkQuote": {
      "verse": "Gái lùi hai, trai lùi một.",
      "context": "Kinh nghiệm tính ngày cúng Đầy tháng và Thôi nôi theo lịch âm cổ truyền",
      "note": "Ví dụ bé trai sinh ngày 10 âm lịch thì cúng vào ngày 9; bé gái sinh ngày 10 thì cúng vào ngày 8 (một số gia đình hiện đại cúng đúng ngày sinh dương lịch).",
      "sourceId": "nt-1970",
      "chapter": "Mục Sinh đẻ — Đầy tháng, Thôi nôi"
    },
    "etiquette": {
      "shouldDo": "Chuẩn bị lễ vật sạch sẽ, vừa phải; tổ chức gọn nhẹ để đảm bảo sức khỏe và giấc ngủ cho sản phụ cùng em bé.",
      "avoid": "Tránh tụ tập quá ồn ào, bế chuyền tay em bé khi khách đang có dấu hiệu cảm cúm hoặc khói hương quá dày đặc.",
      "superstitionNote": "Mâm bốc đồ Thôi nôi chỉ là trò chơi chúc lành đầu đời; phụ huynh không nên gán ghép cứng nhắc món bé cầm với định mệnh hay nghề nghiệp tương lai."
    },
    "regionalTable": [
      {
        "label": "Món chè đặc trưng",
        "bac": "Chè hoa cau (đậu xanh), xôi gấc hoặc xôi đỗ xanh",
        "trung": "Chè đậu ván, chè trôi nước hoặc xôi chè truyền thống",
        "nam": "Bé gái cúng chè trôi nước, bé trai cúng chè đậu trắng"
      },
      {
        "label": "Lễ vật đi kèm",
        "bac": "Cánh hoa, trầu têm cánh phượng, gà luộc",
        "trung": "Gà luộc, bánh hỏi thịt quay, trầu cau",
        "nam": "Gà/vịt luộc, bộ đồ thế, lễ cúng Đức Ông riêng biệt"
      }
    ]
  },
  "tuc-mung-tho": {
    "offerings": [
      {
        "item": "Bức trướng chúc thọ (chữ Thọ, Phúc Lộc Thọ) & áo lụa đỏ/vàng",
        "meaning": "Tôn vinh bậc cao niên là 'cây cao bóng cả', mang lại niềm vui tinh thần và sự kính trọng của con cháu."
      },
      {
        "item": "Hoa tươi, bánh trái & mâm cơm sum họp gia đình",
        "meaning": "Tạo dịp đại gia đình nhiều thế hệ quây quần, tri ân công sinh thành dưỡng dục."
      },
      {
        "item": "Lễ vật yết cáo tổ tiên (hương hoa, trầu rượu)",
        "meaning": "Kính báo lên gia tiên việc con cháu trong nhà được hưởng tuổi thọ bình an."
      }
    ],
    "folkQuote": {
      "verse": "Kính lão đắc thọ.",
      "context": "Thành ngữ Hán–Việt đề cao đạo lý kính trọng người cao tuổi",
      "note": "Theo lệ làng xưa (Bùi Xuân Đính), người đến tuổi 50–60 được lên lão, dự ngồi chiếu trên nơi đình làng và được miễn tạp dịch.",
      "sourceId": "bxd-llpn",
      "chapter": "Mục Lệ lên lão & Thứ bậc hương ẩm"
    },
    "etiquette": {
      "shouldDo": "Tổ chức mừng thọ ấm áp vào dịp đầu xuân (thường mồng 4–mồng 6 Tết hoặc ngày sinh), chú ý sức khỏe và sở thích của các cụ.",
      "avoid": "Tránh tổ chức rình rang kéo dài gây mệt mỏi cho người cao tuổi hoặc biến lễ mừng thọ thành dịp phô trương.",
      "superstitionNote": "Không nên xem nặng chuyện tuổi chẵn hay tuổi lẻ một cách cực đoan; điều quý giá nhất của lễ thượng thọ là sự hiện diện và hiếu thuận thường ngày của con cháu."
    },
    "regionalTable": [
      {
        "label": "Thời điểm tổ chức",
        "bac": "Thường tổ chức đầu xuân (mồng 4–10 tháng Giêng) gắn với lễ chúc thọ của thôn/xã",
        "trung": "Kết hợp dịp Tết Nguyên Đán hoặc đúng ngày sinh nhật các cụ",
        "nam": "Thường tổ chức linh hoạt vào ngày sinh hoặc dịp gia đình họp mặt đông đủ"
      },
      {
        "label": "Hình thức",
        "bac": "Có lễ rước bằng mừng thọ của Hội Người cao tuổi, mặc áo đỏ/vàng",
        "trung": "Trang trọng trong phạm vi gia tộc, đề cao lời chúc lễ nghĩa",
        "nam": "Tiệc gia đình đầm ấm, con cháu quây quần chúc rượu trà"
      }
    ]
  },
  "nghi-le-tang-ma": {
    "offerings": [
      {
        "item": "Bát cơm quả trứng & đôi đũa bông (lúc mới mất)",
        "meaning": "Biểu trưng cho bữa cơm cuối cùng tiễn biệt người thân, gửi gắm tình thương lưu luyến của gia quyến."
      },
      {
        "item": "Tang phục vải xô trắng, khăn tang & gậy tang",
        "meaning": "Thể hiện nỗi đau thương, phân định rõ vai vế thân sơ trong gia tộc theo quy chuẩn Thọ Mai Gia lễ."
      },
      {
        "item": "Vòng hoa, hương đèn & điếu văn tiễn biệt",
        "meaning": "Bày tỏ lòng tiếc thương, ghi nhận công đức của người quá cố và an ủi gia đình."
      }
    ],
    "folkQuote": {
      "verse": "Nghĩa tử là nghĩa tận.",
      "context": "Tục ngữ Việt Nam về tấm lòng bao dung và sự chu đáo trong tang lễ",
      "note": "Trong Vũ trung tùy bút và Lịch triều hiến chương loại chí, các học giả đều nhấn mạnh tang lễ cốt ở lòng thương xót chân thành, tránh xa hoa hình thức.",
      "sourceId": "phc-lthclc",
      "chapter": "Lễ nghi chí — Mục Tang lễ"
    },
    "etiquette": {
      "shouldDo": "Đi viếng ăn mặc trang nhã (đen, trắng hoặc sẫm màu), giữ trật tự, chia buồn chân thành và tuân thủ quy ước tang lễ văn minh.",
      "avoid": "Tránh ăn mặc sặc sỡ, nói cười ồn ào, quay phim phát trực tiếp hoặc bàn tán chuyện riêng trong đám tang.",
      "superstitionNote": "Các hủ tục như khóc mướn, rải quá nhiều vàng mã ra đường hay kiêng cữ khắc nghiệt gây hại sức khỏe gia quyến đang được giản lược theo nếp sống văn minh."
    },
    "regionalTable": [
      {
        "label": "Âm nhạc tang lễ",
        "bac": "Phường bát âm, kèn đám ma truyền thống (đang được tiết chế âm lượng)",
        "trung": "Nhạc lễ Huế trang nghiêm, có lễ phát tang và lễ tế cẩn trọng",
        "nam": "Nhạc lễ Nam Bộ, một số nơi có hát tài tử chia buồn cùng gia quyến"
      },
      {
        "label": "Hình thức an táng",
        "bac": "Đang chuyển mạnh sang hỏa táng văn minh thay cho cải táng truyền thống",
        "trung": "Giữ nhiều nghi thức gia tộc chặt chẽ, dần kết hợp hỏa táng",
        "nam": "Chú trọng xây mộ hoặc hỏa táng, cúng thất (7 tuần 49 ngày) chu đáo"
      }
    ]
  },
  "van-hoa-trau-cau-giao-tiep": {
    "offerings": [
      {
        "item": "Quả cau tươi, lá trầu không, vôi tôi & vỏ chay",
        "meaning": "Bốn yếu tố hòa quyện tạo sắc đỏ nồng ấm — biểu tượng của sự giao hòa Âm – Dương và Ngũ hành trong văn hóa Việt."
      },
      {
        "item": "Bình vôi (ông bình vôi) & cơi trầu",
        "meaning": "Vật dụng gắn bó với nếp nhà xưa, thể hiện sự hiếu khách và tài khéo léo của người phụ nữ qua cách têm trầu cánh phượng."
      },
      {
        "item": "Chén trà nóng đi kèm miếng trầu",
        "meaning": "Mở đầu câu chuyện thân tình, xóa tan khoảng cách giữa chủ và khách."
      }
    ],
    "folkQuote": {
      "verse": "Miếng trầu là đầu câu chuyện.",
      "context": "Tục ngữ kinh điển về vai trò mở lời của trầu cau trong giao tiếp Việt",
      "note": "Học giả ghi nhận tục ăn trầu vừa gắn với truyền thuyết Tân – Lang, vừa có cơ sở thực tiễn vùng nhiệt đới ẩm giúp ấm bụng và bảo vệ răng miệng.",
      "sourceId": "nxk-kttnv",
      "chapter": "Mục Ứng xử — Giao tiếp"
    },
    "etiquette": {
      "shouldDo": "Dâng trầu bằng hai tay kèm lời mời lễ phép (chú ý thứ bậc tuổi tác), giữ gìn trầu cau trong các nghi lễ cưới hỏi và tế tự.",
      "avoid": "Tránh đưa trầu hoặc rót trà một tay thiếu trang trọng khi tiếp đón người lớn tuổi.",
      "superstitionNote": "Không nên gán ghép thần bí cho 'ông bình vôi'; thực chất việc đặt bình vôi cũ dưới gốc đa là cách ứng xử trân trọng với vật dụng đã gắn bó lâu năm cùng gia đình."
    },
    "regionalTable": [
      {
        "label": "Cách têm trầu",
        "bac": "Têm trầu cánh phượng công phu trong lễ cưới hỏi, ăn kèm vỏ chay",
        "trung": "Têm gọn gàng, chú trọng hình thức dâng lễ trong cung đình và dân gian",
        "nam": "Trầu cau đi kèm trong lễ cưới và cúng đình, cách têm phóng khoáng hơn"
      },
      {
        "label": "Vai trò hiện nay",
        "bac": "Vẫn phổ biến trong cưới hỏi, hội làng và ở một bộ phận người cao tuổi",
        "trung": "Giữ vai trò lễ vật cốt lõi trong cưới hỏi và giỗ chạp",
        "nam": "Chủ yếu hiện diện như biểu tượng lễ nghi trong mâm quả cưới và cúng giỗ"
      }
    ],
    "historyTimeline": [
      {
        "era": "Thời Hùng Vương – Bắc thuộc",
        "detail": "Gắn với sự tích Trầu Cau và các hiện vật bình vôi, ống nhổ cổ tìm thấy trong di chỉ khảo cổ văn hóa Đông Sơn – Đại Việt."
      },
      {
        "era": "Lê – Nguyễn",
        "detail": "Lê Quý Đôn trong Vân Đài Loại Ngữ ghi nhận trầu cau là vật phẩm thiết yếu từ cung đình đến dân dã, phát triển nghệ thuật têm trầu cánh phượng và hộp trầu khảm trai."
      },
      {
        "era": "Đương đại",
        "detail": "Ít dùng trong sinh hoạt hằng ngày ở giới trẻ nhưng vẫn là biểu tượng nghi lễ không thể thiếu trong cưới hỏi, giỗ chạp và hát Quan họ."
      }
    ]
  },
  "le-hoi-dinh-lang": {
    "offerings": [
      {
        "item": "Lễ vật tế Thành hoàng (xôi, thủ lợn/gà, hương hoa, rượu)",
        "meaning": "Tạ ơn vị thần bảo hộ làng xã — thường là bậc anh hùng dân tộc, tổ nghề hoặc người có công khai phá lập làng."
      },
      {
        "item": "Kiệu rước, cờ ngũ sắc & đội tế nam/nữ quan",
        "meaning": "Tái hiện sự gắn kết cộng đồng và kỷ cương hương ước của làng Việt cổ truyền."
      },
      {
        "item": "Các trò chơi dân gian (đấu vật, kéo co, chọi gà, hát giao duyên)",
        "meaning": "Phần 'Hội' tạo sinh khí vui tươi, rèn luyện thể chất và gắn kết tình làng nghĩa xóm."
      }
    ],
    "folkQuote": {
      "verse": "Phép vua thua lệ làng.",
      "context": "Tục ngữ phản ánh tính tự quản mạnh mẽ của cộng đồng làng xã cổ truyền",
      "note": "Theo PGS.TS. Bùi Xuân Đính, câu tục ngữ không có nghĩa làng đứng trên luật nước, mà phản ánh hương ước làng cụ thể hóa pháp luật vào đời sống sở tại.",
      "sourceId": "bxd-llpn",
      "chapter": "Chương I: Làng xã cổ truyền và hương ước"
    },
    "etiquette": {
      "shouldDo": "Trang phục lịch sự khi vào sân đình và hậu cung, tham gia trò chơi dân gian văn minh, bảo vệ di tích cổ.",
      "avoid": "Tránh xả rác, chen lấn cướp lộc phản cảm hoặc viết vẽ lên cột gỗ, bia đá trong đình.",
      "superstitionNote": "Lễ hội đình làng vốn là dịp tưởng niệm tiền nhân và cố kết cộng đồng; các hành vi xô xát 'cướp lộc' để cầu may là sự lệch chuẩn so với tinh thần lễ hội cổ truyền."
    },
    "regionalTable": [
      {
        "label": "Tên gọi lễ chính",
        "bac": "Hội làng / Lễ tế Thành hoàng (xuân tế – thu tế)",
        "trung": "Lễ tế Xuân – Thu, lễ Cầu an tại đình làng",
        "nam": "Lễ Kỳ Yên (cầu quốc thái dân an) tại đình thần Nam Bộ"
      },
      {
        "label": "Diễn xướng gắn liền",
        "bac": "Hát Quan họ, Chèo, Ca trù, hát Xoan tùy vùng",
        "trung": "Hát Bội (Tuồng), bài chòi dân gian",
        "nam": "Hát Bội chầu thần (chầu lễ) và nhạc lễ Nam Bộ"
      }
    ],
    "historyTimeline": [
      {
        "era": "Lý – Trần",
        "detail": "Tiền thân là các trạm nghỉ chân (đình trạm) và miếu thờ Thành hoàng làng, bước đầu gắn sinh hoạt cộng đồng với tín ngưỡng bảo hộ."
      },
      {
        "era": "Lê Trung Hưng – Nguyễn",
        "detail": "Thời kỳ hoàng kim của kiến trúc đình gỗ quy mô lớn (như đình Đình Bảng, Tây Đằng) kết hợp hương ước làng xã và hội xuân rước kiệu."
      },
      {
        "era": "Đương đại",
        "detail": "Nhiều lễ hội đình làng được công nhận Di sản văn hóa phi vật thể quốc gia, giữ vai trò gắn kết cộng đồng và giáo dục lịch sử địa phương."
      }
    ]
  },
  "khai-but-xin-chu": {
    "offerings": [
      {
        "item": "Giấy điều (giấy đỏ) hoặc giấy dó, nghiên mực tàu & bút lông",
        "meaning": "Tứ bảo văn phòng truyền thống biểu trưng cho đạo học, sự kiên nhẫn và nết chữ nết người."
      },
      {
        "item": "Chữ thư pháp chọn lọc (Phúc, Đức, Tâm, Trí, An, Nhẫn...)",
        "meaning": "Gửi gắm mục tiêu tu dưỡng bản thân và ước nguyện học hành, công việc hanh thông trong năm mới."
      },
      {
        "item": "Lễ nhỏ tạ ơn thầy đồ (trầu cau hoặc phong bao tùy tâm)",
        "meaning": "Giữ gìn truyền thống 'tôn sư trọng đạo' của người Việt từ bao đời."
      }
    ],
    "folkQuote": {
      "verse": "Nét chữ nết người.",
      "context": "Tục ngữ Việt Nam đề cao sự rèn luyện tâm tính qua việc học và viết chữ",
      "note": "Tục khai bút đầu xuân vốn dành cho sĩ tử và người học hành tự nhắc mình khởi đầu năm mới bằng tri thức và kỷ luật.",
      "sourceId": "nxk-kttnv",
      "chapter": "Mục Học hành — Đạo thầy trò"
    },
    "etiquette": {
      "shouldDo": "Chọn chữ phù hợp với hoàn cảnh và mục tiêu rèn luyện của bản thân, hiểu rõ nghĩa chữ trước khi treo, giữ thái độ trân trọng với người cho chữ.",
      "avoid": "Tránh xin chữ theo phong trào mà không hiểu nghĩa hoặc treo chữ ở nơi ẩm thấp, thiếu trang trọng.",
      "superstitionNote": "Chữ thư pháp không có phép màu tự mang lại giàu sang; giá trị đích thực nằm ở lời tự răn mình mỗi ngày khi nhìn lên bức chữ treo trong nhà."
    },
    "regionalTable": [
      {
        "label": "Không gian tiêu biểu",
        "bac": "Hội chữ Xuân Văn Miếu – Quốc Tử Giám (Hà Nội) và các đền thờ danh nhân",
        "trung": "Phố ông đồ Huế, Hội An và các đình chùa đầu năm",
        "nam": "Phố ông đồ Nhà Văn hóa Thanh Niên TP.HCM rất sôi động dịp giáp Tết"
      },
      {
        "label": "Thể loại chữ",
        "bac": "Cả chữ Hán–Nôm cổ điển và thư pháp chữ Quốc ngữ",
        "trung": "Ưa chuộng lối chữ thanh tao, kết hợp thơ chúc xuân",
        "nam": "Thư pháp chữ Quốc ngữ phát triển mạnh, gần gũi với giới trẻ"
      }
    ],
    "historyTimeline": [
      {
        "era": "Lý – Trần",
        "detail": "Văn Miếu (1070) và Quốc Tử Giám (1076) mở đầu truyền thống tôn sư trọng đạo và khoa cử Nho học Đại Việt."
      },
      {
        "era": "Lê – Nguyễn",
        "detail": "Nếp khai bút đầu xuân và xin chữ thầy đồ ngày Tết trở thành phong tục phổ biến khắp Bắc – Trung – Nam, tôn vinh chữ Hiếu, Tâm, Đức, Nhẫn."
      },
      {
        "era": "Đương đại",
        "detail": "Hội chữ Xuân Văn Miếu – Quốc Tử Giám mở rộng sang thư pháp Quốc ngữ, lan tỏa tinh thần hiếu học tới học sinh và gia đình trẻ."
      }
    ]
  },
  "cong-chieng-tay-nguyen": {
    "offerings": [
      {
        "item": "Bộ cồng (có núm) và chiêng (bằng) đúc bằng đồng pha",
        "meaning": "Mỗi chiếc chiêng được quan niệm có vị thần trú ngụ; cả dàn chiêng hòa âm như tiếng nói giao tiếp với Yàng (thần linh)."
      },
      {
        "item": "Ché rượu cần ủ men lá rừng",
        "meaning": "Thức uống gắn kết cộng đồng bên bếp lửa nhà Rông/nhà dài trong mọi lễ hội vòng đời và nông nghiệp."
      },
      {
        "item": "Cây nêu chạm khắc & lễ vật cúng Yàng",
        "meaning": "Trục nối giữa mặt đất và bầu trời, đánh dấu không gian thiêng của buôn làng trong ngày hội."
      }
    ],
    "folkQuote": {
      "verse": "Tiếng chiêng vang núi rừng, gọi Yàng về chứng giám, gọi buôn làng sum vầy.",
      "context": "Tinh thần diễn xướng cồng chiêng trong đời sống các dân tộc Tây Nguyên",
      "note": "Theo hồ sơ UNESCO (2005), cồng chiêng hiện diện xuyên suốt từ lễ thổi tai mừng trẻ sơ sinh, lễ bỏ mả cho đến lễ mừng lúa mới.",
      "sourceId": "unesco-2005",
      "chapter": "Hồ sơ Không gian văn hóa Cồng chiêng Tây Nguyên"
    },
    "etiquette": {
      "shouldDo": "Lắng nghe với sự tôn trọng, xin phép nghệ nhân trước khi chạm vào chiêng, tuân thủ thứ tự mời rượu cần của chủ nhà.",
      "avoid": "Tránh tự ý gõ thử cồng chiêng khi chưa được phép hoặc xem nghi lễ thiêng như tiết mục giải trí thuần túy.",
      "superstitionNote": "Không gian văn hóa Cồng chiêng là di sản cộng đồng gắn với sinh thái rừng núi; việc bảo tồn cần gắn với nghệ nhân bản địa thay vì sân khấu hóa tách rời buôn làng."
    },
    "regionalTable": [
      {
        "label": "Kiến trúc cộng đồng",
        "bac": "Tây Nguyên (Bắc Tây Nguyên: Gia Lai, Kon Tum) nổi bật với Nhà Rông mái cao",
        "trung": "Trung Tây Nguyên (Đắk Lắk, Đắk Nông) gắn với Nhà Dài của người Ê-đê, M'nông",
        "nam": "Nam Tây Nguyên (Lâm Đồng) có nếp sinh hoạt của người K'Ho, Mạ, Chu Ru"
      },
      {
        "label": "Biên chế dàn chiêng",
        "bac": "Dàn chiêng Ba Na, Gia Rai đông người, kết hợp múa xoang vòng tròn",
        "trung": "Bộ chiêng K'nah của người Ê-đê đánh theo lối hòa tấu tiết tấu mạnh",
        "nam": "Bộ 6 chiếc chiêng bằng của người K'Ho, Mạ âm sắc trầm ấm"
      }
    ]
  },
  "le-cap-sac-nguoi-dao": {
    "offerings": [
      {
        "item": "Hệ thống đèn (3 đèn, 7 đèn hoặc 12 đèn)",
        "meaning": "Biểu trưng cho bậc trưởng thành, tri thức đạo lý và trách nhiệm tâm linh của người đàn ông Dao trước tổ tiên và cộng đồng."
      },
      {
        "item": "Bộ tranh thờ, sắc phong & tên âm (pháp danh)",
        "meaning": "Chứng nhận chính thức người thụ lễ đã được công nhận trưởng thành, đủ tư cách tham gia việc lớn của dòng họ."
      },
      {
        "item": "Bản giới luật đạo đức (mười điều cấm & mười điều nguyện)",
        "meaning": "Răn dạy người thụ lễ sống hiếu thảo, trung thực, không trộm cắp, không làm điều ác, biết giúp đỡ cộng đồng."
      }
    ],
    "folkQuote": {
      "verse": "Chưa qua Cấp sắc chưa thành người lớn, qua lễ đèn sáng giữ trọn đạo làm người.",
      "context": "Quan niệm giáo dục truyền thống của đồng bào Dao qua lễ Cấp sắc",
      "note": "Hồ sơ Di sản quốc gia của Cục Di sản văn hóa nhấn mạnh cốt lõi của lễ Cấp sắc là giáo dục đạo đức và trách nhiệm công dân trong cộng đồng.",
      "sourceId": "bvhttdl-capsac",
      "chapter": "Giá trị giáo dục đạo đức trong nghi lễ Cấp sắc"
    },
    "etiquette": {
      "shouldDo": "Giữ trang nghiêm khi dự lễ, tôn trọng quy định ăn chay/tịnh tâm của gia chủ và người thụ lễ trong những ngày hành lễ.",
      "avoid": "Tránh bước ngang qua bàn lễ, tự ý chạm vào tranh thờ hay làm gián đoạn nghi thức truyền đèn của các thầy cúng.",
      "superstitionNote": "Dù có nhiều nghi thức tâm linh cổ truyền, mục tiêu sâu xa nhất của Cấp sắc là lễ trưởng thành và cam kết sống thiện lương, không phải phép thuật huyền bí."
    },
    "regionalTable": [
      {
        "label": "Phân bố địa lý",
        "bac": "Phổ biến tại các tỉnh miền núi phía Bắc (Lào Cai, Hà Giang, Tuyên Quang, Quảng Ninh...)",
        "trung": "Một số nhóm Dao di cư vẫn gìn giữ cốt lõi nghi lễ",
        "nam": "Các cộng đồng người Dao sinh sống tại Tây Nguyên – Nam Bộ vẫn duy trì lễ Cấp sắc"
      },
      {
        "label": "Đặc trưng nhánh Dao",
        "bac": "Dao Đỏ, Dao Tiền, Dao Quần Chẹt có chi tiết tranh thờ và điệu múa chuông riêng",
        "trung": "Bảo lưu chặt chẽ hệ thống chữ Nôm Dao trong sách cúng",
        "nam": "Gắn kết dòng họ từ nhiều nơi về tụ họp trong dịp đại lễ"
      }
    ]
  },
  "chol-chnam-thmay-khmer": {
    "offerings": [
      {
        "item": "Núi cát đắp trong sân chùa (Văl Pôl Khsăch)",
        "meaning": "Biểu trưng cho vũ trụ và ước nguyện tích đức, gột rửa điều chưa trọn vẹn trong năm cũ, cầu mưa thuận gió hòa."
      },
      {
        "item": "Nước thơm hoa nhài dùng trong lễ Tắm Phật & Tắm cho ông bà",
        "meaning": "Thể hiện lòng tôn kính Tam Bảo, tri ân bậc sinh thành và cầu chúc sức khỏe, thanh mát cho năm mới."
      },
      {
        "item": "Cơm dâng sư (đặt bát) & bánh tét, bánh gừng truyền thống",
        "meaning": "Hồi hướng công đức cho tổ tiên và chia sẻ niềm vui đoàn tụ giữa gia đình với nhà chùa."
      }
    ],
    "folkQuote": {
      "verse": "Mừng năm mới Chôl Chnăm Thmây — đắp núi cát tích phước, tắm Phật cầu an.",
      "context": "Tinh thần ba ngày lễ chính của Tết cổ truyền Khmer Nam Bộ",
      "note": "Ba ngày Tết gồm: Chôl Sangkran Thmây (rước Đại lịch), Wonbơf (dâng cơm & đắp núi cát) và Lơng Săk (tắm Phật & chúc thọ người già).",
      "sourceId": "ubdt-khmer",
      "chapter": "Nghi lễ ba ngày Tết Chôl Chnăm Thmây"
    },
    "etiquette": {
      "shouldDo": "Mặc trang phục lịch sự khi vào chùa Khmer, tham gia nghi thức té nước/chúc phúc nhẹ nhàng văn minh, tôn trọng không gian chánh điện.",
      "avoid": "Tránh ăn mặc quá ngắn khi vào chùa, cười đùa lớn tiếng trong lúc chư tăng tụng kinh cầu an.",
      "superstitionNote": "Lễ đắp núi cát và cầu siêu mang ý nghĩa nhân văn hướng thiện, tưởng nhớ tổ tiên và gắn kết phum sóc, không phải nghi thức mê tín."
    },
    "regionalTable": [
      {
        "label": "Địa bàn tiêu biểu",
        "bac": "Giao lưu văn hóa tại Làng Văn hóa – Du lịch các dân tộc Việt Nam (Hà Nội)",
        "trung": "Ít cộng đồng cư trú tập trung",
        "nam": "Rộn ràng nhất tại Trà Vinh, Sóc Trăng, An Giang, Kiên Giang, Bạc Liêu, Cà Mau"
      },
      {
        "label": "Hoạt động cộng đồng",
        "bac": "Trình diễn tái hiện lễ hội và nghệ thuật Rô-băm, Dù kê",
        "trung": "Hoạt động giao lưu văn hóa khu vực",
        "nam": "Rước Đại lịch tại chùa, múa Lâm Thôn (Rom Vong), thả đèn gió và trò chơi dân gian"
      }
    ]
  },
  "tet-thanh-minh": {
    "offerings": [
      {
        "item": "Hương, hoa tươi (cúc vàng/trắng) & nước sạch",
        "meaning": "Lễ vật thanh khiết dâng lên mộ phần tổ tiên và ban thờ Thổ địa nghĩa trang."
      },
      {
        "item": "Trầu cau, xôi hoặc hoa quả mùa xuân",
        "meaning": "Gọn nhẹ để dễ mang theo ra đồng, thể hiện lòng thành kính tưởng nhớ người đã khuất."
      },
      {
        "item": "Dụng cụ phát cỏ & đắp đất",
        "meaning": "Ý nghĩa thiết thực nhất của Tảo mộ — chăm sóc nơi yên nghỉ của ông bà sạch sẽ, ấm cúng."
      }
    ],
    "folkQuote": {
      "verse": "Thanh Minh trong tiết tháng Ba, lễ là Tảo mộ, hội là Đạp thanh.",
      "context": "Truyện Kiều — Đại thi hào Nguyễn Du",
      "note": "Hai câu lục bát kinh điển tóm gọn trọn vẹn hai vế 'Lễ' (hướng về tổ tiên) và 'Hội' (hòa mình vào thiên nhiên mùa xuân) của tiết Thanh Minh.",
      "sourceId": "nt-1970",
      "chapter": "Mục Tiết Thanh Minh"
    },
    "etiquette": {
      "shouldDo": "Mặc trang phục kín đáo, gọn gàng thuận tiện dọn cỏ; đi đứng nhẹ nhàng, tránh giẫm đạp lên mộ phần nhà khác; dọn sạch rác sau khi hành lễ.",
      "avoid": "Tránh đùa giỡn lớn tiếng, chỉ trỏ bình phẩm mộ người khác hoặc đốt nhiều giấy tiền dễ gây cháy cỏ khô.",
      "superstitionNote": "Không cần quá lo sợ chuyện 'phạm giờ' hay kiêng phụ nữ đi tảo mộ một cách cứng nhắc; quan trọng nhất là lòng thành và đảm bảo sức khỏe cho người đi."
    },
    "regionalTable": [
      {
        "label": "Thời điểm tảo mộ",
        "bac": "Tập trung vào tiết Thanh Minh (đầu tháng 3 âm lịch) và cận Tết",
        "trung": "Rất coi trọng tiết Thanh Minh kết hợp chạp họ",
        "nam": "Phổ biến nhất vào tháng Chạp trước Tết, một số gia đình đi thêm Thanh Minh"
      },
      {
        "label": "Hoạt động sau lễ",
        "bac": "Về nhà làm cơm cúng gia tiên hoặc ăn bánh trôi – bánh chay",
        "trung": "Họp họ tại nhà thờ tộc, đọc gia phả",
        "nam": "Sum họp bữa cơm gia đình tưởng nhớ ông bà"
      }
    ]
  },
  "le-vu-lan-ram-thang-bay": {
    "offerings": [
      {
        "item": "Mâm lễ chay thanh tịnh (xôi, chè, hoa quả)",
        "meaning": "Nuôi dưỡng tâm từ bi, hạn chế sát sinh trong mùa báo hiếu và lễ cầu siêu."
      },
      {
        "item": "Cháo loãng, bỏng gạo, muối gạo & khoai luộc (cúng thí thực)",
        "meaning": "Thức ăn mềm, giản dị bố thí cho chúng sinh không nơi nương tựa theo tinh thần nhân ái."
      },
      {
        "item": "Hoa hồng cài áo (đỏ và trắng)",
        "meaning": "Nhắc nhớ mỗi người biết trân quý khi còn cha mẹ và tưởng niệm sâu sắc khi đấng sinh thành đã đi xa."
      }
    ],
    "folkQuote": {
      "verse": "Công cha như núi Thái Sơn, nghĩa mẹ như nước trong nguồn chảy ra.",
      "context": "Ca dao Việt Nam về ân nghĩa sinh thành trong mùa Vu Lan",
      "note": "Tư tưởng báo hiếu của lễ Vu Lan Phật giáo hòa quyện sâu sắc với đạo lý uống nước nhớ nguồn bản địa của người Việt.",
      "sourceId": "nxk-kttnv",
      "chapter": "Mục Gia đình — Đạo hiếu"
    },
    "etiquette": {
      "shouldDo": "Dành thời gian thăm hỏi, chăm sóc cha mẹ; ưu tiên lễ cúng giản dị, hạn chế đốt vàng mã và chuyển ngân sách đó sang việc thiện lành.",
      "avoid": "Tránh chen lấn giật đồ cúng cô hồn gây mất trật tự, hoặc đốt hàng mã tràn lan gây ô nhiễm và nguy cơ cháy nổ.",
      "superstitionNote": "Không nên hoang mang trước tin đồn mê tín về 'tháng cô hồn' cấm mua bán hay đi lại; cốt lõi Rằm tháng Bảy là lòng hiếu thảo và tình thương cộng đồng."
    },
    "regionalTable": [
      {
        "label": "Điểm nhấn nghi lễ",
        "bac": "Cúng gia tiên, đi chùa cầu siêu, cúng chúng sinh ngoài sân",
        "trung": "Thả hoa đăng cầu an trên sông, lễ Vu Lan trang nghiêm tại chùa",
        "nam": "Nghi thức Bông hồng cài áo rộng khắp, cúng cô hồn và phát quà từ thiện"
      },
      {
        "label": "Lễ vật đặc trưng",
        "bac": "Cháo hoa, bỏng ngô, xôi chè, hoa sen/hoa cúc",
        "trung": "Mâm chay Huế tinh tế, chè hạt sen, hoa đăng giấy",
        "nam": "Cháo trắng, bánh kẹo, mía chặt khúc, trái cây miệt vườn"
      }
    ],
    "historyTimeline": [
      {
        "era": "Lý – Trần",
        "detail": "Phật giáo phát triển rực rỡ, lễ Vu Lan gắn liền với nghi thức cầu siêu và đạo hiếu trong hoàng tộc lẫn dân gian."
      },
      {
        "era": "Lê – Nguyễn",
        "detail": "Hòa quyện sâu sắc giữa lễ Vu Lan nhà Phật và Tết Trung Nguyên cúng gia tiên, xá tội vong nhân trong đời sống làng xã."
      },
      {
        "era": "Đương đại",
        "detail": "Nghi thức Bông hồng cài áo (phổ biến từ thập niên 1960) cùng hoạt động thả hoa đăng, ăn chay báo hiếu trở thành nét đẹp nhân văn rộng khắp."
      }
    ]
  },
  "tet-nguyen-tieu": {
    "offerings": [
      {
        "item": "Chè trôi nước / bánh trôi (viên tròn)",
        "meaning": "Biểu trưng cho sự tròn đầy, hanh thông và đoàn tụ gia đình trong năm mới."
      },
      {
        "item": "Hương hoa, trầu cau & mâm cỗ chay hoặc mặn",
        "meaning": "Tỏ lòng thành kính với tổ tiên và cầu bình an cho suốt 12 tháng phía trước."
      },
      {
        "item": "Đèn lồng hoa đăng (ở nhiều địa phương)",
        "meaning": "Thắp sáng ước nguyện trí tuệ, bình an trong đêm trăng tròn đầu tiên của năm."
      }
    ],
    "folkQuote": {
      "verse": "Cúng quanh năm không bằng Rằm tháng Giêng.",
      "context": "Tục ngữ Việt Nam khẳng định vị thế trọng đại của Tết Thượng Nguyên",
      "note": "Thể hiện quan niệm 'đầu xuôi đuôi lọt': khởi đầu năm mới bằng lòng thành kính và tâm an lành thì cả năm thuận hòa.",
      "sourceId": "nxk-kttnv",
      "chapter": "Mục Lễ Tết — Tháng Giêng"
    },
    "etiquette": {
      "shouldDo": "Cúng gia tiên gọn gàng ấm cúng vào ngày 14 hoặc 15 tháng Giêng, đi chùa giữ trật tự và không đặt tiền lẻ lên tượng Phật.",
      "avoid": "Tránh chen lấn xin ấn, đốt vàng mã quá mức hay tin vào dịch vụ cúng sao giải hạn tốn kém.",
      "superstitionNote": "Đi chùa đầu năm cốt ở sự thanh tịnh trong tâm và phát nguyện sống thiện lành, không phải 'mua bán' phúc lộc với thần linh."
    },
    "regionalTable": [
      {
        "label": "Món cúng phổ biến",
        "bac": "Xôi gấc, gà luộc, canh măng, bánh chưng hoặc mâm chay",
        "trung": "Mâm chay thanh tịnh, chè trôi nước, bánh ít",
        "nam": "Chè trôi nước, xôi chè, trái cây tươi cầu viên mãn"
      },
      {
        "label": "Sinh hoạt văn hóa",
        "bac": "Ngày Thơ Việt Nam tại Văn Miếu, đi lễ chùa cầu an",
        "trung": "Hội đèn lồng Nguyên Tiêu phố cổ Hội An",
        "nam": "Lễ hội Nguyên Tiêu sôi động tại Chợ Lớn (TP.HCM)"
      }
    ]
  },
  "dong-tho-nhap-trach": {
    "offerings": [
      {
        "item": "Ngũ quả, hương hoa, trầu cau & muối gạo",
        "meaning": "Kính cáo Thổ Công cai quản đất đai, cầu sự no đủ và thuận hòa cho ngôi nhà mới."
      },
      {
        "item": "Ấm nước đun sôi & chén trà nóng (khi Nhập trạch)",
        "meaning": "Biểu trưng cho việc khơi nguồn sinh khí, giữ lửa ấm và nếp sinh hoạt gia đình ngay từ ngày đầu."
      },
      {
        "item": "Mâm cơm tân gia (mặn hoặc chay)",
        "meaning": "Rước tổ tiên về an vị và chia sẻ niềm vui an cư cùng người thân, hàng xóm."
      }
    ],
    "folkQuote": {
      "verse": "An cư lạc nghiệp.",
      "context": "Thành ngữ truyền thống về nền tảng ổn định đời sống của gia đình Việt",
      "note": "Nghi lễ làm nhà và về nhà mới nhắc nhớ sự cẩn trọng, lòng biết ơn công sức thợ xây và tinh thần gắn bó với xóm giềng mới.",
      "sourceId": "pkb-1915",
      "chapter": "Mục Làm nhà"
    },
    "etiquette": {
      "shouldDo": "Chuẩn bị lễ vật sạch sẽ, an toàn cháy nổ; chào hỏi hàng xóm xung quanh khi dọn về nơi ở mới để tạo tình làng nghĩa xóm.",
      "avoid": "Tránh đốt bếp than trong phòng kín chung cư hoặc tổ chức tiệc tân gia quá ồn ào ảnh hưởng hàng xóm.",
      "superstitionNote": "Việc 'mượn tuổi làm nhà' hay kiêng kỵ quá phức tạp là tập quán truyền miệng về sau; điều cốt lõi vẫn là chất lượng xây dựng an toàn và sự đồng thuận của gia đình."
    },
    "regionalTable": [
      {
        "label": "Nghi lễ trọng tâm",
        "bac": "Đủ 3 mốc Động thổ – Cất nóc – Nhập trạch",
        "trung": "Coi trọng lễ tạ đất và lễ an vị bàn thờ gia tiên",
        "nam": "Chú trọng lễ Nhập trạch và tiệc Tân gia mời họ hàng, láng giềng"
      },
      {
        "label": "Vật phẩm mở đầu",
        "bac": "Bát hương, gạo muối, bếp lửa/ấm nước, chổi mới",
        "trung": "Trầu cau, trà rượu, nước sạch, hoa tươi",
        "nam": "Cặp đèn cầy, trà rượu, trái cây tươi và đồ dùng thiết yếu"
      }
    ]
  },
  "mam-co-truyen-thong": {
    "offerings": [
      {
        "item": "Bát nước chấm đặt giữa mâm",
        "meaning": "Biểu trưng cho tính cộng đồng đặc trưng của ẩm thực Việt: mọi người cùng chia sẻ chung một nguồn vị hài hòa."
      },
      {
        "item": "Sự cân bằng món nước (bát) và món khô (đĩa)",
        "meaning": "Phản ánh triết lý âm dương – ngũ hành (nóng/mát, béo/chua thanh) giúp bữa ăn ngon miệng và dễ tiêu hóa."
      },
      {
        "item": "Xôi gấc / gà luộc hoa hồng (món trung tâm)",
        "meaning": "Sắc đỏ – vàng tươi tắn mang ý nghĩa may mắn, trang trọng trong mọi kỳ đại lễ."
      }
    ],
    "folkQuote": {
      "verse": "Ăn trông nồi, ngồi trông hướng.",
      "context": "Tục ngữ Việt Nam về phép ứng xử tinh tế trên mâm cơm gia đình",
      "note": "Nhắc mỗi người biết quan sát chung, nhường nhịn và giữ hòa khí trong bữa ăn tập thể.",
      "sourceId": "nxk-kttnv",
      "chapter": "Mục Ẩm thực — Ứng xử"
    },
    "etiquette": {
      "shouldDo": "Mời người lớn tuổi trước khi ăn, dùng đũa sạch gọn gàng, gắp thức ăn vừa đủ tránh bỏ thừa lãng phí.",
      "avoid": "Tránh cắm thẳng đôi đũa vào bát cơm (gợi liên tưởng bát cơm cúng tang lễ), gõ đũa vào bát hay nói chuyện ồn ào khi đang nhai.",
      "superstitionNote": "Phép tắc trên mâm cơm thực chất là giáo dục sự lịch sự, sạch sẽ và biết nghĩ cho người xung quanh, không phải điều cấm kỵ mê tín."
    },
    "regionalTable": [
      {
        "label": "Quy cách bày cỗ",
        "bac": "4 bát 6 đĩa (hoặc 6 bát 8 đĩa) cân đối theo cặp",
        "trung": "Đĩa nhỏ tinh tế, đa dạng món bánh và gia vị đậm",
        "nam": "Món đầy đặn, phóng khoáng, đậm vị ngọt thanh và nước dừa"
      },
      {
        "label": "Món khó thiếu",
        "bac": "Gà luộc lá chanh, nem rán, canh bóng/măng, giò lụa",
        "trung": "Tôm chua thịt luộc, chả Huế, bánh nậm/bánh ít",
        "nam": "Thịt kho hột vịt, khổ qua nhồi thịt, gỏi cuốn, chả giò"
      }
    ],
    "historyTimeline": [
      {
        "era": "Lý – Trần",
        "detail": "Ẩm thực lễ nghi hình thành từ nền nông nghiệp lúa nước, kết hợp gạo nếp, gà luộc, xôi và sản vật sông nước bản địa."
      },
      {
        "era": "Lê – Nguyễn",
        "detail": "Định hình quy chuẩn mâm cỗ bốn bát sáu đĩa (Bắc Bộ), cỗ ngũ sắc cung đình (Huế) và cỗ miệt vườn (Nam Bộ) hài hòa âm dương."
      },
      {
        "era": "Đương đại",
        "detail": "Cân bằng dinh dưỡng hơn, giảm mỡ ngọt nhưng vẫn giữ các món cốt lõi như bánh chưng/bánh tét, nem rán, canh măng, thịt kho tàu."
      }
    ]
  },
  "le-hoi-kate-nguoi-cham": {
    "offerings": [
      {
        "item": "Y trang các vị vua, thần Chăm (do người Raglai giữ)",
        "meaning": "Biểu tượng thiêng liêng của truyền thống lịch sử và tình đoàn kết bền chặt giữa hai dân tộc Chăm – Raglai."
      },
      {
        "item": "Nước thơm nấu từ thảo mộc & hoa tươi (lễ tắm tượng)",
        "meaning": "Thanh tẩy và tỏ lòng tôn kính trước các bậc tiền nhân, thần linh tại đền tháp cổ."
      },
      {
        "item": "Bánh gừng (Ginaong), chuối, trầu cau & gà luộc trên mâm gốm Bàu Trúc",
        "meaning": "Sản vật thủ công và nông nghiệp bản địa dâng cúng thần linh và tổ tiên."
      }
    ],
    "folkQuote": {
      "verse": "Tiếng trống Ginăng gọi hội Katê, tháp cổ rực nắng đón con cháu trở về.",
      "context": "Tinh thần đoàn tụ thiêng liêng trong mùa lễ hội Katê của người Chăm",
      "note": "Bộ VHTTDL ghi danh Lễ hội Katê là Di sản văn hóa phi vật thể quốc gia nhờ bảo lưu nguyên vẹn nghi lễ đền tháp, âm nhạc và lịch pháp cổ.",
      "sourceId": "bvhttdl-kate",
      "chapter": "Giá trị di sản Lễ hội Katê"
    },
    "etiquette": {
      "shouldDo": "Ăn mặc lịch sự khi lên khu vực tháp cổ, giữ yên lặng trong lúc các chức sắc Bàlamôn hành lễ mở cửa tháp và tắm tượng.",
      "avoid": "Tránh đứng chắn lối đoàn rước y trang, leo trèo lên gạch tháp cổ hay chụp ảnh quá sát khu vực tế lễ khi chưa được phép.",
      "superstitionNote": "Katê là lễ hội tôn giáo – tưởng niệm có quy chuẩn chặt chẽ do cộng đồng Chăm tự quản; du khách cần tôn trọng không gian thiêng như khi vào đình chùa."
    },
    "regionalTable": [
      {
        "label": "Di tích trọng tâm",
        "bac": "Giao lưu trưng bày tại Hà Nội",
        "trung": "Tháp Pô Klong Garai, Pô Rômê (Ninh Thuận) và Tháp Pô Sah Inư (Bình Thuận)",
        "nam": "Cộng đồng Chăm sinh sống tại TP.HCM và các tỉnh lân cận hướng về quê hương dự lễ"
      },
      {
        "label": "Nhạc cụ & diễn xướng",
        "bac": "Trình diễn giới thiệu di sản",
        "trung": "Trống Ginăng, trống Paranưng, kèn Saranai, đàn Kanhi, múa quạt Chăm",
        "nam": "Gặp mặt văn hóa, trình diễn trang phục thổ cẩm Mỹ Nghiệp"
      }
    ]
  },
  "thuc-hanh-then-tay-nung-thai": {
    "offerings": [
      {
        "item": "Đàn Tính (Tính tẩu — bầu quả bầu khô, cần gỗ, 2 hoặc 3 dây)",
        "meaning": "Nhạc cụ linh hồn của lễ Then; tiếng đàn dẫn dắt nhịp điệu hành trình tâm linh từ Mường Đất lên Mường Trời."
      },
      {
        "item": "Chùm xóc nhạc (quả nhạc đồng) & quạt giấy",
        "meaning": "Tạo tiết tấu rộn ràng như tiếng bước chân đoàn âm binh vượt núi đèo trong lời hát Then."
      },
      {
        "item": "Mâm lễ vật địa phương (xôi, gà, rượu men lá)",
        "meaning": "Bày trước bàn thờ Then thể hiện lòng thành của gia chủ trong lễ cầu an, cầu mùa, mừng thọ."
      }
    ],
    "folkQuote": {
      "verse": "Tiếng đàn Tính vang bản mường, lời Then dẫn lối bình an tới mọi nhà.",
      "context": "Tinh thần văn hóa của Thực hành Then trong đời sống đồng bào Tày, Nùng, Thái",
      "note": "UNESCO (12/12/2019) đánh giá Thực hành Then góp phần giáo dục đạo đức, lối sống nhân đạo và gắn kết cộng đồng 11 tỉnh miền núi phía Bắc.",
      "sourceId": "unesco-2019-then",
      "chapter": "Tiêu chí R.1 & R.2 — Hồ sơ UNESCO 2019"
    },
    "etiquette": {
      "shouldDo": "Lắng nghe trang nghiêm khi Thầy Then hành lễ, tôn trọng bàn thờ Then và tìm hiểu nghĩa lời hát qua nghệ nhân bản địa.",
      "avoid": "Tránh tự ý cầm đàn Tính hoặc chùm xóc nhạc hành lễ của Thầy Then khi chưa xin phép.",
      "superstitionNote": "Hồ sơ UNESCO nhấn mạnh Thực hành Then mang giá trị nghệ thuật, tâm linh và giáo dục cộng đồng sâu sắc, cần phân biệt với hành vi mê tín trục lợi."
    },
    "regionalTable": [
      {
        "label": "Vùng phân bố chính",
        "bac": "11 tỉnh Đông Bắc (Cao Bằng, Lạng Sơn, Tuyên Quang, Bắc Kạn...) & Tây Bắc (Lào Cai, Điện Biên, Lai Châu)",
        "trung": "Xuất hiện trong các liên hoan di sản văn hóa toàn quốc",
        "nam": "Cộng đồng người Tày, Nùng tại Tây Nguyên và Đông Nam Bộ duy trì câu lạc bộ hát Then"
      },
      {
        "label": "Sắc thái làn điệu",
        "bac": "Then Cao Bằng – Lạng Sơn mượt mà trữ tình; Then Tuyên Quang – Hà Giang giàu nhịp kể chuyện",
        "trung": "Giao lưu nghệ thuật vùng miền",
        "nam": "Biểu diễn bảo tồn gắn kết cộng đồng xa quê"
      }
    ]
  },
  "nghe-thuat-xoe-thai": {
    "offerings": [
      {
        "item": "Khăn piêu, quạt tre & nón lá (đạo cụ Xòe)",
        "meaning": "Tôn vinh vẻ đẹp khéo léo của người phụ nữ Thái và tạo nhịp điệu uyển chuyển trong các điệu Xòe cổ."
      },
      {
        "item": "Trống, chiêng, khèn bè & tính tẩu",
        "meaning": "Giữ nhịp điệu rộn ràng gắn kết hàng chục, hàng trăm người bước đều trong vòng Xòe."
      },
      {
        "item": "Ché rượu cần & mâm cỗ bản mường",
        "meaning": "Đặt ở trung tâm vòng Xòe hoặc nhà sàn để đón khách quý, biểu trưng cho sự nồng hậu hiếu khách."
      }
    ],
    "folkQuote": {
      "verse": "Không xòe không tốt lúa, không xòe thóc cạn bồ, không xòe trai gái không thành đôi.",
      "context": "Câu truyền khẩu nổi tiếng của đồng bào Thái vùng Tây Bắc",
      "note": "Khẳng định múa Xòe gắn liền với đời sống nông nghiệp, tình yêu đôi lứa và sự gắn kết cộng đồng bản mường.",
      "sourceId": "unesco-2021-xoe",
      "chapter": "Hồ sơ Nghệ thuật Xòe Thái (UNESCO 15/12/2021)"
    },
    "etiquette": {
      "shouldDo": "Mạnh dạn nắm tay hòa vào vòng Xòe khi được chủ nhà mời, bước đều theo nhịp trống chiêng và giữ thái độ cởi mở, thân thiện.",
      "avoid": "Tránh phá vỡ vòng tròn đang nối liền hoặc đứng giữa vòng làm cản trở nhịp múa tập thể.",
      "superstitionNote": "Xòe nghi lễ mang ý nghĩa cầu mùa, cầu bình an cho bản mường, hoàn toàn là sinh hoạt văn hóa – tín ngưỡng lành mạnh."
    },
    "regionalTable": [
      {
        "label": "Địa bàn trọng điểm",
        "bac": "4 tỉnh Tây Bắc: Yên Bái (Mường Lò), Sơn La, Điện Biên, Lai Châu",
        "trung": "Người Thái ở Nghệ An, Thanh Hóa có múa lâm vông và khắc luống đặc trưng",
        "nam": "Biểu diễn giao lưu văn hóa Tây Bắc tại các thành phố lớn"
      },
      {
        "label": "Quy mô vòng Xòe",
        "bac": "Từ vòng Xòe gia đình vài chục người đến đại Xòe cộng đồng hàng nghìn người ở Mường Lò",
        "trung": "Sinh hoạt bản mường gắn với lễ hội Hang Bua, lễ Xên Bản",
        "nam": "Trình diễn kết nối văn hóa các vùng miền"
      }
    ]
  },
  "le-hoi-gau-tao-nguoi-mong": {
    "offerings": [
      {
        "item": "Cây nêu tre nguyên ngọn treo vải đỏ/đen & bầu rượu",
        "meaning": "Biểu tượng trung tâm kết nối trời đất, đánh dấu không gian thiêng cầu phúc và mùa màng no ấm."
      },
      {
        "item": "Bánh dày giã tay & rượu ngô men lá",
        "meaning": "Sản vật nương rẫy tinh túy dâng cúng trời đất, tổ tiên và thết đãi khách quý đầu xuân."
      },
      {
        "item": "Cây khèn Mông & quả pao thổ cẩm",
        "meaning": "Linh hồn phần hội: tiếng khèn thể hiện bản lĩnh chàng trai Mông, quả pao gửi gắm tình cảm giao duyên trong sáng."
      }
    ],
    "folkQuote": {
      "verse": "Nghe tiếng khèn gọi bạn trên đồi Gầu Tào, biết mùa xuân đã về trên bản Mông.",
      "context": "Sắc xuân vùng cao Tây Bắc trong ngày hội Gầu Tào",
      "note": "Lễ hội Gầu Tào được Bộ VHTTDL công nhận Di sản văn hóa phi vật thể quốc gia, bảo lưu nguyên vẹn nghi thức cầu phúc đầu năm.",
      "sourceId": "bvhttdl-gautao",
      "chapter": "Giá trị văn hóa Lễ hội Gầu Tào"
    },
    "etiquette": {
      "shouldDo": "Giữ trật tự khi thầy cúng làm lễ dưới gốc cây nêu, tôn trọng trang phục thổ cẩm và tham gia ném pao, múa khèn một cách lịch sự.",
      "avoid": "Tránh tự ý chạm vào đồ lễ treo trên cây nêu hoặc ép uống rượu quá mức trong ngày hội.",
      "superstitionNote": "Cây nêu Gầu Tào biểu trưng cho lời cầu chúc sức khỏe và mùa màng; mọi hoạt động lễ hội đều hướng tới sự sum vầy và bảo tồn bản sắc."
    },
    "regionalTable": [
      {
        "label": "Địa bàn nổi bật",
        "bac": "Lào Cai (Bắc Hà, Si Ma Cai), Yên Bái (Mù Cang Chải, Trạm Tấu, Văn Chấn), Hà Giang",
        "trung": "Vùng cao miền Tây Nghệ An có các ngày hội xuân người Mông",
        "nam": "Cộng đồng người Mông tại Tây Nguyên tổ chức hội xuân gìn giữ bản sắc"
      },
      {
        "label": "Trò chơi đặc trưng",
        "bac": "Múa khèn Mông, ném pao, bắn nỏ, đánh quay (tu lu), giã bánh dày",
        "trung": "Thổi khèn, ném pao, hát dân ca Mông",
        "nam": "Ném pao, múa khèn và giao lưu văn nghệ đầu xuân"
      }
    ]
  },
  "gio-to-nghe-truyen-thong": {
    "offerings": [
      {
        "item": "Sản phẩm tinh hoa của nghề",
        "meaning": "Bày trang trọng bên ban thờ như lời báo công, tri ân bí quyết do Tổ nghề truyền lại."
      },
      {
        "item": "Hương hoa, trầu cau & xôi gà",
        "meaning": "Lễ vật truyền thống thể hiện lòng thành kính và sự gắn kết của anh em phường thợ."
      }
    ],
    "regionalTable": [
      {
        "bac": "Đình Tổ nghề, từ đường làng nghề",
        "trung": "Đình làng nghề cổ (Kim Bồng, Thanh Hà)",
        "nam": "Hội quán, đình miếu & sân khấu",
        "label": "Không gian hành lễ"
      },
      {
        "bac": "Tế Tổ cổ truyền, thi tay nghề",
        "trung": "Tri ân tiền hiền khai nghề",
        "nam": "Giỗ Tổ Sân khấu 12/8 sôi nổi",
        "label": "Nét tiêu biểu"
      }
    ],
    "etiquette": {
      "shouldDo": "Giữ xưởng thợ và dụng cụ nghề gọn gàng, sạch sẽ ngày giỗ Tổ; trân trọng truyền dạy nghề cho lớp trẻ.",
      "avoid": "Tránh gian dối chất lượng sản phẩm hoặc tranh chấp mất đoàn kết trong ngày họp mặt phường nghề.",
      "superstitionNote": "Cúng Tổ nghề để nhắc nhớ đạo đức và tay nghề chứ không phải cầu may bằng lễ vật xa hoa."
    },
    "historyTimeline": [
      {
        "era": "Lý – Trần",
        "detail": "Nhiều làng nghề thủ công lớn quanh kinh thành Thăng Long bắt đầu định hình và tôn thờ vị khai sáng nghề."
      },
      {
        "era": "Lê – Nguyễn",
        "detail": "Hệ thống phường hội phát triển mạnh ở 36 phố phường Hà Nội, Hội An, Huế; triều đình ban sắc phong cho nhiều vị Tổ nghề."
      },
      {
        "era": "Đương đại",
        "detail": "Lễ Giỗ Tổ nghề gắn với vinh danh nghệ nhân ưu tú và bảo tồn di sản làng nghề truyền thống."
      }
    ],
    "folkQuote": {
      "verse": "Nhất nghệ tinh, nhất thân vinh.",
      "context": "Ca dao — tục ngữ dân gian truyền thống",
      "note": "Đề cao sự tinh thông nghề nghiệp và lòng yêu nghề bền bỉ. (Không thầy đố mày làm nên. — Nhắc nhở đạo lý tôn sư trọng đạo trong mọi ngành nghề thủ công và nghệ thuật.)"
    }
  },
  "tuc-ket-cha-lang-xa": {
    "offerings": [
      {
        "item": "Cơi trầu têm cánh phượng",
        "meaning": "Lễ mở đầu giao tiếp không thể thiếu khi hai làng kết chạ gặp mặt ngày hội."
      },
      {
        "item": "Hương hoa, oản quả dâng đình",
        "meaning": "Làng bạn dâng lễ kính cáo Thành hoàng làng chủ, khẳng định tình nghĩa bền lâu."
      }
    ],
    "regionalTable": [
      {
        "bac": "Kết chạ, kết nước nghĩa (Kinh Bắc)",
        "trung": "Kết nghĩa làng xã vùng ven",
        "nam": "Liên đình, giao hảo ban quý tế",
        "label": "Tên gọi phổ biến"
      },
      {
        "bac": "Đón bạn, hát canh Quan họ",
        "trung": "Giao lưu lễ hội đình làng",
        "nam": "Cùng dự lễ Kỳ Yên, hát bội",
        "label": "Hoạt động chính"
      }
    ],
    "etiquette": {
      "shouldDo": "Đón tiếp đoàn đại biểu làng bạn trọng thể từ cổng làng, ứng xử nhũn nhặn và giữ lời hứa tương trợ.",
      "avoid": "Tránh phân biệt hơn thua giàu nghèo giữa hai làng kết nghĩa.",
      "superstitionNote": "Lệ kiêng kết hôn giữa hai làng kết chạ xưa nhằm giữ tình anh em trong sáng, nay được hiểu linh hoạt theo tinh thần văn hóa chứ không còn là cấm kỵ cứng nhắc."
    },
    "historyTimeline": [
      {
        "era": "Lý – Trần",
        "detail": "Hình thành các mối liên kết sớm giữa những cụm làng ven sông Cầu, sông Đuống cùng đắp đê và thờ chung thần bảo hộ."
      },
      {
        "era": "Lê – Nguyễn",
        "detail": "Quy ước kết chạ được ghi chép thành văn bản hương ước lưu tại đình làng, gắn chặt với sinh hoạt Quan họ Kinh Bắc."
      },
      {
        "era": "Đương đại",
        "detail": "Trở thành nét đẹp ngoại giao dân gian đặc sắc mỗi mùa hội xuân ở Bắc Ninh – Bắc Giang."
      }
    ],
    "folkQuote": {
      "verse": "Bán anh em xa, mua láng giềng gần.",
      "context": "Ca dao — tục ngữ dân gian truyền thống",
      "note": "Triết lý tương trợ cộng đồng làm nền tảng cho tục kết chạ giữa các làng. (Khách đến nhà không trà thì rượu. — Tinh thần hiếu khách, trọng nghĩa khi đón bạn chạ về dự hội.)"
    }
  },
  "nghe-thuat-uong-tra-viet": {
    "offerings": [
      {
        "item": "Trà mạn hoặc trà ướp hương hoa",
        "meaning": "Hương sen, hương nhài hòa vị chát dịu tượng trưng cho tâm hồn thanh cao, tinh tế."
      },
      {
        "item": "Bánh đậu xanh, mứt sen hoặc chè lam",
        "meaning": "Vị ngọt thanh cân bằng vị chát của trà, tạo sự hài hòa khi đàm đạo."
      }
    ],
    "regionalTable": [
      {
        "bac": "Trà Thái Nguyên, trà sen Tây Hồ",
        "trung": "Chè xanh xứ Nghệ, trà cung đình Huế",
        "nam": "Trà lài, trà đá và trà nóng tiếp khách",
        "label": "Loại trà tiêu biểu"
      },
      {
        "bac": "Ấm nhỏ, chén quân tinh tế",
        "trung": "Đậm vị chè tươi hoặc tao nhã cung đình",
        "nam": "Phóng khoáng, gần gũi miệt vườn",
        "label": "Phong cách thưởng thức"
      }
    ],
    "etiquette": {
      "shouldDo": "Tráng ấm chén nóng trước khi pha; rót trà qua chén tống hoặc xoay vòng để các chén đều vị; mời bậc cao niên trước bằng hai tay.",
      "avoid": "Tránh rót nước quá đầy tràn chén hoặc để ấm trà nguội lạnh khi tiếp khách quý.",
      "superstitionNote": "Uống trà Việt trọng sự chân thành và thoải mái, không cần cầu kỳ hình thức quá mức làm mất đi không khí thân mật."
    },
    "historyTimeline": [
      {
        "era": "Lý – Trần",
        "detail": "Chè xanh xuất hiện phổ biến trong thiền viện và đời sống dân gian, gắn với tinh thần thiền vị nhẹ nhàng."
      },
      {
        "era": "Lê – Nguyễn",
        "detail": "Vân Đài Loại Ngữ (1773) mô tả kỹ các vùng chè ngon Đại Việt; nghệ thuật ướp trà sen Hà Nội và trà cung đình Huế đạt độ tinh xảo."
      },
      {
        "era": "Đương đại",
        "detail": "Phát triển dòng trà cổ thụ Shan Tuyết Tây Bắc và không gian thưởng trà truyền thống kết hợp giao lưu văn hóa."
      }
    ],
    "folkQuote": {
      "verse": "Làm trai biết đánh tổ tôm, uống chè Mạn Hảo, xem Nôm Thúy Kiều.",
      "context": "Ca dao — tục ngữ dân gian truyền thống",
      "note": "Phản ánh thú thưởng trà tao nhã trong đời sống văn hóa xưa. (Chè ngon nước chát xin mời, nước non non nước nghĩa người chớ quên. — Chén trà là cầu nối tình cảm và sự tri kỷ.)"
    }
  },
  "quan-ho-bac-ninh": {
    "offerings": [
      {
        "item": "Trầu têm cánh phượng",
        "meaning": "Món quà mở lời đặc trưng của liền chị mời khách quý trước và trong canh hát."
      },
      {
        "item": "Nón quai thao & áo tứ thân",
        "meaning": "Trang phục chuẩn mực tạo nên vẻ đẹp duyên dáng, lịch thiệp của người chơi Quan họ."
      }
    ],
    "regionalTable": [
      {
        "bac": "Hát canh tại gia (nhà chứa) & thuyền rồng",
        "trung": "Giao lưu sân khấu lễ hội",
        "nam": "Các câu lạc bộ yêu dân ca Quan họ",
        "label": "Không gian hát"
      },
      {
        "bac": "Hát mộc không nhạc đệm (vang–rền–nền–nảy)",
        "trung": "Trình diễn kết hợp giới thiệu di sản",
        "nam": "Giao lưu văn nghệ liên vùng",
        "label": "Kỹ thuật cốt lõi"
      }
    ],
    "etiquette": {
      "shouldDo": "Lắng nghe trọn vẹn cặp câu hát đối đáp, giữ thái độ nhũn nhặn và trân trọng nghệ nhân lớn tuổi.",
      "avoid": "Tránh làm ồn hoặc thương mại hóa việc mời trầu, thưởng tiền thiếu tế nhị trong không gian hội lễ.",
      "superstitionNote": "Quan họ là sinh hoạt văn hóa nghệ thuật thuần khiết, giá trị nhất ở giọng hát mộc và nếp ứng xử thanh lịch."
    },
    "historyTimeline": [
      {
        "era": "Lý – Trần",
        "detail": "Manh nha từ các làn điệu dân ca giao duyên và tục hát lễ vùng Kinh Bắc cổ."
      },
      {
        "era": "Lê – Nguyễn",
        "detail": "Định hình hệ thống 49 làng Quan họ gốc, lề lối hát canh ba chặng và hơn 200 làn điệu cổ."
      },
      {
        "era": "Đương đại",
        "detail": "Được UNESCO ghi danh ngày 30/09/2009; bảo tồn song song giữa các nghệ nhân làng gốc và thế hệ trẻ."
      }
    ],
    "folkQuote": {
      "verse": "Người ơi người ở đừng về.",
      "context": "Ca dao — tục ngữ dân gian truyền thống",
      "note": "Câu hát giã bạn nổi tiếng thể hiện tình cảm sâu nặng, lưu luyến của người Quan họ. (Đến hẹn lại lên. — Lời ước hẹn thủy chung gặp lại nhau mỗi mùa hội xuân Kinh Bắc.)"
    }
  },
  "don-ca-tai-tu-nam-bo": {
    "offerings": [
      {
        "item": "Bộ nhạc cụ truyền thống (kìm, tranh, tỳ bà, cò, song lang)",
        "meaning": "Tạo nên hòa âm uyển chuyển giữa tiếng tơ, tiếng trúc và nhịp phách chuẩn mực."
      },
      {
        "item": "Ấm trà nóng & trái cây miệt vườn",
        "meaning": "Thể hiện tinh thần giao lưu tri âm ấm cúng, bình dị của người Nam Bộ."
      }
    ],
    "regionalTable": [
      {
        "bac": "Giao lưu tại các liên hoan toàn quốc",
        "trung": "Mạch nguồn từ Nhã nhạc & Ca Huế",
        "nam": "21 tỉnh thành Nam Bộ (Bạc Liêu, Cần Thơ, Mỹ Tho, Gia Định)",
        "label": "Trung tâm tiêu biểu"
      },
      {
        "bac": "Tiếp nhận qua sân khấu biểu diễn",
        "trung": "Cầu nối âm nhạc cung đình – dân gian",
        "nam": "Ngẫu hứng trên 20 bài bản tổ & 4 điệu thức",
        "label": "Đặc trưng nổi bật"
      }
    ],
    "etiquette": {
      "shouldDo": "Lắng nghe chăm chú, tán thưởng đúng nhịp bằng tiếng vỗ tay nhẹ nhàng và tôn trọng trật tự vào nhịp của dàn đờn.",
      "avoid": "Tránh chen ngang lời ca hoặc biến buổi đờn ca tài tử thành tiệc ồn ào làm mất chất thính phòng.",
      "superstitionNote": "Đờn ca tài tử tôn vinh nghệ thuật và tình tri âm, luôn giữ thái độ kính trọng Tổ nghiệp trong mỗi dịp lễ lớn."
    },
    "historyTimeline": [
      {
        "era": "Cuối thế kỷ XIX",
        "detail": "Hình thành từ nhạc lễ và nhã nhạc cung đình Huế kết hợp dân ca Nam Bộ trong cộng đồng lưu dân."
      },
      {
        "era": "Đầu thế kỷ XX",
        "detail": "Bản Dạ cổ hoài lang (1919) ra đời tại Bạc Liêu, mở đường phát triển vọng cổ và sân khấu cải lương."
      },
      {
        "era": "Đương đại",
        "detail": "UNESCO ghi danh ngày 05/12/2013; phát triển rộng khắp qua các câu lạc bộ tài tử cộng đồng."
      }
    ],
    "folkQuote": {
      "verse": "Đờn kêu tích tịch tình tang, ai đem con sáo sang ngang mà đờn.",
      "context": "Ca dao — tục ngữ dân gian truyền thống",
      "note": "Gợi không gian sông nước và tiếng đàn sâu lắng miền Tây Nam Bộ. (Tri âm tri kỷ gặp nhau bên chén trà câu vọng cổ. — Tinh thần cốt lõi của nghệ thuật tài tử là sự đồng điệu tâm hồn.)"
    }
  },
  "hat-xoan-phu-tho": {
    "offerings": [
      {
        "item": "Lễ vật dâng cửa đình (hương hoa, trầu cau, bánh chưng)",
        "meaning": "Kính cáo vua Hùng và Thành hoàng trước khi phường Xoan cất tiếng hát khai xuân."
      },
      {
        "item": "Trống cái, phách tre & quạt giấy",
        "meaning": "Nhạc cụ mộc mạc tạo tiết tấu rõ ràng cho các điệu hát thờ và múa quả cách."
      }
    ],
    "regionalTable": [
      {
        "bac": "4 phường Xoan gốc Phú Thọ & làng ven sông Lô",
        "trung": "Giao lưu di sản vùng miền",
        "nam": "Giới thiệu trong các tuần lễ văn hóa Đất Tổ",
        "label": "Phạm vi thực hành"
      },
      {
        "bac": "3 chặng: Hát thờ – 14 Quả cách – Hát hội",
        "trung": "Trình diễn trích đoạn tiêu biểu",
        "nam": "Trình diễn giao lưu cộng đồng",
        "label": "Cấu trúc bài bản"
      }
    ],
    "etiquette": {
      "shouldDo": "Giữ sự trang nghiêm trong chặng Hát thờ cửa đình và cổ vũ nhiệt tình ở phần Hát hội giao duyên.",
      "avoid": "Tránh ăn mặc thiếu chỉnh tề khi tham dự lễ hát thờ tại đình, miếu cổ.",
      "superstitionNote": "Hát Xoan mang ý nghĩa cầu mùa, chúc phúc cộng đồng và tri ân tổ tiên, không hàm chứa yếu tố mê tín dị đoan."
    },
    "historyTimeline": [
      {
        "era": "Thời Hùng Vương (truyền thuyết)",
        "detail": "Gắn với huyền tích các nàng tiên và dân làng hát múa đón xuân mừng vua Hùng dựng nước."
      },
      {
        "era": "Lê – Nguyễn",
        "detail": "Định hình vững chắc 4 phường Xoan gốc tại Phú Thọ cùng lệ kết nghĩa hát cửa đình dọc sông Lô."
      },
      {
        "era": "Đương đại",
        "detail": "UNESCO ghi danh khẩn cấp (2011) và chuyển sang Danh sách Đại diện nhân loại (08/12/2017)."
      }
    ],
    "folkQuote": {
      "verse": "Mùng một chơi đình, mùng hai chơi miếu, mùng ba hát Xoan.",
      "context": "Ca dao — tục ngữ dân gian truyền thống",
      "note": "Phản ánh lịch trình hát thờ cửa đình đầu xuân của các phường Xoan Phú Thọ. (Hát Xoan cầu phúc, cầu tài, cầu cho trăm họ lâu dài bình an. — Ý nghĩa chúc tụng tốt lành của lối hát cửa đình.)"
    }
  },
  "cho-phien-cho-tet": {
    "offerings": [
      {
        "item": "Lá dong, gạo nếp & cành hoa xuân",
        "meaning": "Những mặt hàng đầu tiên báo hiệu không khí Tết cổ truyền đã về khắp ngõ xóm."
      },
      {
        "item": "Sản vật thủ công địa phương",
        "meaning": "Rổ rá mây tre, gốm mộc, thổ cẩm phản ánh sự khéo léo của bàn tay cư dân từng vùng."
      }
    ],
    "regionalTable": [
      {
        "bac": "Chợ phiên cổng làng, chợ phiên vùng cao",
        "trung": "Chợ bến sông, chợ phiên miền nguồn",
        "nam": "Chợ nổi trên sông, bến hoa xuân",
        "label": "Hình thái chợ"
      },
      {
        "bac": "Hoa đào phai, quất cảnh",
        "trung": "Hoa mai, hoa cúc vàng",
        "nam": "Mai vàng, bông vạn thọ, hoa giấy",
        "label": "Hoa Tết chủ đạo"
      }
    ],
    "etiquette": {
      "shouldDo": "Mua bán niềm nở, nói lời tốt lành trong những phiên chợ cuối năm và đầu xuân.",
      "avoid": "Tránh mặc cả gay gắt hay to tiếng gây mất hòa khí ngày Tết.",
      "superstitionNote": "Quan niệm mua muối đầu năm hay chọn người mở hàng vui vẻ chủ yếu để tạo tâm lý phấn khởi, không nên biến thành thái độ kỳ thị khách hàng."
    },
    "historyTimeline": [
      {
        "era": "Lý – Trần",
        "detail": "Chợ làng và chợ kinh đô (chợ Đông, chợ Tây Thăng Long) phát triển thành mạng lưới trao đổi định kỳ."
      },
      {
        "era": "Lê – Nguyễn",
        "detail": "Vân Đài Loại Ngữ ghi nhận quy ước họp chợ theo phiên luân chuyển giữa các tổng, tránh trùng lặp."
      },
      {
        "era": "Đương đại",
        "detail": "Chợ phiên vùng cao, chợ nổi và chợ hoa Tết được bảo tồn như di sản sinh hoạt văn hóa đặc sắc."
      }
    ],
    "folkQuote": {
      "verse": "Chợ chưa họp đã lo bán, Tết chưa đến đã lo ăn.",
      "context": "Ca dao — tục ngữ dân gian truyền thống",
      "note": "Gợi không khí rộn ràng chuẩn bị những phiên chợ cuối năm. (Mồng một chơi nhà, mồng hai chơi ngõ, mồng ba chơi đình. — Nối tiếp nhịp vui sau những phiên chợ áp Tết.)"
    }
  },
  "tho-thanh-hoang-ong-dia-than-tai": {
    "offerings": [
      {
        "item": "Hoa cúc vạn thọ, trái cây tươi & 5 chén nước",
        "meaning": "Biểu trưng cho sự thanh sạch, sung túc và lòng biết ơn đất đai che chở."
      },
      {
        "item": "Lễ vật lễ Kỳ Yên đình làng",
        "meaning": "Hương hoa, xôi thịt, trầu rượu do toàn dân đóng góp kính dâng Thành hoàng Bổn cảnh."
      }
    ],
    "regionalTable": [
      {
        "bac": "Thờ Thành hoàng tại đình làng",
        "trung": "Thành hoàng & Tiền hiền khai canh",
        "nam": "Thành hoàng Bổn cảnh (lễ Kỳ Yên)",
        "label": "Cấp cộng đồng"
      },
      {
        "bac": "Thổ Công trên bàn thờ chính",
        "trung": "Thổ Địa & bàn thờ gia tiên",
        "nam": "Ban thờ Ông Địa – Thần Tài sát đất",
        "label": "Cấp gia đình"
      }
    ],
    "etiquette": {
      "shouldDo": "Giữ ban thờ gọn gàng, thay nước sạch và hoa tươi thường xuyên; làm ăn chân chính, giữ chữ tín.",
      "avoid": "Tránh bày biện lễ vật xa hoa lãng phí hoặc tin vào lời hứa hẹn cầu tài bất chính.",
      "superstitionNote": "Tín ngưỡng Thần Tài – Ông Địa gửi gắm ước mong công việc thuận lợi, nhưng thành quả bền vững luôn đến từ lao động chăm chỉ và uy tín."
    },
    "historyTimeline": [
      {
        "era": "Lý – Trần",
        "detail": "Tín ngưỡng Thành hoàng du nhập và Việt hóa sâu sắc, gắn với các vị anh hùng bảo quốc hộ dân."
      },
      {
        "era": "Lê – Nguyễn",
        "detail": "Triều Nguyễn hệ thống hóa sắc phong Thành hoàng Bổn cảnh khắp Nam Kỳ lục tỉnh; hình tượng Ông Địa Nam Bộ định hình rõ nét."
      },
      {
        "era": "Đương đại",
        "detail": "Lễ Kỳ Yên đình làng và nếp thờ Ông Địa – Thần Tài vẫn hiện diện sinh động trong đời sống dân gian."
      }
    ],
    "folkQuote": {
      "verse": "Đất có Thổ Công, sông có Hà Bá.",
      "context": "Ca dao — tục ngữ dân gian truyền thống",
      "note": "Ý thức tôn trọng không gian cư trú và môi trường tự nhiên của người Việt. (Có thờ có thiêng, có kiêng có lành. — Nhắc nhở sự cẩn trọng, giữ tâm an lành trong đời sống.)"
    }
  },
  "le-bo-ma-po-thi-gia-rai-ba-na": {
    "offerings": [
      {
        "item": "Nhà mồ & tượng gỗ dân gian",
        "meaning": "Không gian tiễn biệt cuối cùng và tác phẩm nghệ thuật gửi gắm tình cảm người sống dành cho người mất."
      },
      {
        "item": "Ché rượu cần, lễ vật cộng đồng & cồng chiêng",
        "meaning": "Gắn kết cả buôn làng cùng chung tay chia sẻ, tiễn đưa linh hồn về thế giới bên kia."
      }
    ],
    "regionalTable": [
      {
        "bac": "—",
        "trung": "Gia Rai – Ba Na: Nhà mồ, tượng gỗ, múa xoang",
        "nam": "Ê Đê: Tục giữ mả, thả gà & đẩy cầu thang",
        "label": "Điểm nhấn nghi lễ"
      }
    ],
    "etiquette": {
      "shouldDo": "Giữ thái độ tôn trọng tuyệt đối với không gian nhà mồ, tượng gỗ và nghi thức của thầy cúng.",
      "avoid": "Tránh tự ý chạm vào hoặc di dời tượng nhà mồ, đồ tùy táng khi tham quan tìm hiểu văn hóa.",
      "superstitionNote": "Nhà mồ và tượng gỗ Tây Nguyên là di sản điêu khắc dân gian độc đáo, cần nhìn nhận bằng lăng kính nhân học và tôn trọng bản sắc."
    },
    "historyTimeline": [
      {
        "era": "Truyền thống cổ xưa",
        "detail": "Hình thành từ vũ trụ quan vạn vật hữu linh và vòng tuần hoàn sinh tử của cư dân Trường Sơn – Tây Nguyên."
      },
      {
        "era": "Thế kỷ XX",
        "detail": "Các nhà dân tộc học ghi nhận tượng nhà mồ Gia Rai – Ba Na là một trong những dòng điêu khắc dân gian giàu biểu cảm nhất khu vực."
      },
      {
        "era": "Đương đại",
        "detail": "Được công nhận Di sản văn hóa phi vật thể quốc gia; tổ chức tiết kiệm hơn nhưng vẫn giữ trọn hồn cốt nghệ thuật."
      }
    ],
    "folkQuote": {
      "verse": "Sống cùng một buôn, mất đi có cả buôn tiễn biệt.",
      "context": "Ca dao — tục ngữ dân gian truyền thống",
      "note": "Thể hiện tinh thần cộng đồng gắn bó sâu sắc của cư dân Tây Nguyên."
    }
  },
  "le-cung-ben-nuoc-e-de": {
    "offerings": [
      {
        "item": "Ché rượu cần & quả bầu khô lấy nước",
        "meaning": "Rượu cần tạ ơn Thần Nước (Yang Ea); quả bầu rước dòng nước tinh khiết đầu năm về nhà dài."
      },
      {
        "item": "Máng tre mới & vòng đồng",
        "meaning": "Thay máng tre làm sạch nguồn nước; vòng đồng tượng trưng cho lời cầu chúc sức khỏe bền lâu."
      }
    ],
    "regionalTable": [
      {
        "bac": "—",
        "trung": "Tây Nguyên (Ê Đê, M'nông, Gia Rai): Cúng Bến nước – Giọt nước",
        "nam": "—",
        "label": "Thực hành vùng"
      }
    ],
    "etiquette": {
      "shouldDo": "Giữ gìn vệ sinh tuyệt đối quanh khu vực bến nước và tôn trọng luật tục bảo vệ cây cổ thụ đầu nguồn.",
      "avoid": "Tránh xả rác, gây ồn ào hoặc cản trở nghi thức múc nước đầu tiên của chủ bến nước.",
      "superstitionNote": "Lễ Cúng Bến nước là bài học quý giá về bảo vệ môi trường và quản trị tài nguyên chung bằng văn hóa cộng đồng."
    },
    "historyTimeline": [
      {
        "era": "Truyền thống cổ xưa",
        "detail": "Ra đời song hành với quá trình lập buôn và hệ thống luật tục mẫu hệ Ê Đê (Klei Kpa)."
      },
      {
        "era": "Thế kỷ XX",
        "detail": "Được GS. Ngô Đức Thịnh và nhiều nhà dân tộc học khảo sát, ghi chép đầy đủ lời khấn và nghi trình."
      },
      {
        "era": "Đương đại",
        "detail": "Duy trì thường niên tại Đắk Lắk như một lễ hội bảo tồn văn hóa cồng chiêng và giáo dục sinh thái rừng."
      }
    ],
    "folkQuote": {
      "verse": "Mất rừng là mất nước, mất nước là mất buôn.",
      "context": "Ca dao — tục ngữ dân gian truyền thống",
      "note": "Triết lý sinh thái sâu sắc trong luật tục cổ truyền của người Ê Đê."
    }
  },
  "le-hoi-ok-om-bok-khmer": {
    "offerings": [
      {
        "item": "Cốm dẹp (Om bok) trộn dừa nạo",
        "meaning": "Lễ vật chủ đạo làm từ lúa nếp non đầu mùa để tạ ơn Thần Mặt Trăng và thực hiện nghi thức đút cốm cầu phúc."
      },
      {
        "item": "Đèn nước (Lôiprotip) & ghe Ngo",
        "meaning": "Thả đèn nước tiễn điều không may, đua ghe Ngo biểu dương sức mạnh đoàn kết phum sóc."
      }
    ],
    "regionalTable": [
      {
        "bac": "—",
        "trung": "—",
        "nam": "Trà Vinh (Ao Bà Om), Sóc Trăng (Đua ghe Ngo sông Maspéro), Bạc Liêu – Kiên Giang",
        "label": "Hoạt động nổi bật"
      }
    ],
    "etiquette": {
      "shouldDo": "Tôn trọng không gian thiêng tại chùa Khmer và cổ vũ văn minh dọc hai bờ sông khi xem đua ghe Ngo.",
      "avoid": "Tránh tự ý bước lên ghe Ngo khi chưa được sự đồng ý của ban quản trị chùa.",
      "superstitionNote": "Nghi thức đút cốm dẹp và thả đèn nước là phong tục cầu mùa mang đậm tinh thần lạc quan, gắn kết gia đình và cộng đồng."
    },
    "historyTimeline": [
      {
        "era": "Truyền thống cổ xưa",
        "detail": "Gắn với tín ngưỡng nông nghiệp tôn thờ Mặt Trăng điều tiết thủy triều và mùa vụ của người Khmer."
      },
      {
        "era": "Thế kỷ XIX–XX",
        "detail": "Hình thành quy mô lễ hội lớn quanh các ngôi chùa Khmer và Ao Bà Om (Trà Vinh), sông Maspéro (Sóc Trăng)."
      },
      {
        "era": "Đương đại",
        "detail": "Bộ VHTTDL công nhận Di sản văn hóa phi vật thể quốc gia (QĐ 2684/QĐ-BVHTTDL, 2014)."
      }
    ],
    "folkQuote": {
      "verse": "Trăng tròn Rằm tháng Mười, cốm dẹp thơm lừng tạ ơn đất trời.",
      "context": "Ca dao — tục ngữ dân gian truyền thống",
      "note": "Không khí thanh bình đêm cúng Trăng vùng phum sóc Khmer Nam Bộ."
    }
  },
  "le-hoi-long-tong-tay-nung": {
    "offerings": [
      {
        "item": "Mâm tồng (xôi ngũ sắc, bánh chưng gù, gà luộc)",
        "meaning": "Dâng lên Thần Nông và Thành hoàng cầu mùa màng bội thu, ngũ cốc phong đăng."
      },
      {
        "item": "Quả còn nhiều màu & vòng hồng tâm",
        "meaning": "Biểu tượng âm dương giao hòa và ước vọng sinh sôi, may mắn đầu xuân."
      }
    ],
    "regionalTable": [
      {
        "bac": "Tuyên Quang, Bắc Kạn (Ba Bể), Lạng Sơn, Cao Bằng",
        "trung": "—",
        "nam": "—",
        "label": "Điểm hội tiêu biểu"
      }
    ],
    "etiquette": {
      "shouldDo": "Hòa nhập tôn trọng trong phần lễ cày tịch điền, tham gia tung còn và thưởng thức hát Then – Sli – Lượn văn minh.",
      "avoid": "Tránh giẫm đạp lên mâm lễ hoặc khu vực ruộng đang hành lễ cầu mùa.",
      "superstitionNote": "Lễ hội Lồng Tồng là nghi thức khuyến nông cổ truyền, cổ vũ tinh thần hăng say lao động ngay từ những ngày đầu năm."
    },
    "historyTimeline": [
      {
        "era": "Truyền thống cổ xưa",
        "detail": "Khởi nguồn từ đời sống nông nghiệp lúa nước thung lũng của cư dân Tày – Nùng vùng Việt Bắc."
      },
      {
        "era": "Lê – Nguyễn",
        "detail": "Kết hợp chặt chẽ giữa nghi lễ cầu mùa bản địa với hình thức cày tịch điền khuyến nông đầu xuân."
      },
      {
        "era": "Đương đại",
        "detail": "Được công nhận Di sản văn hóa phi vật thể quốc gia tại nhiều địa phương (như Tuyên Quang 2013), thu hút đông đảo du khách."
      }
    ],
    "folkQuote": {
      "verse": "Tháng Giêng hội Lồng Tồng, tung còn bay vút cầu mùa ấm no.",
      "context": "Ca dao — tục ngữ dân gian truyền thống",
      "note": "Khí thế rộn ràng mở đầu một năm canh tác mới của đồng bào Tày – Nùng."
    }
  }
,
      "le-khao-le-the-linh-hoang-sa": {"history": [{"period": "Thế kỷ XVII – XVIII (Chúa Nguyễn)", "detail": "Thiết lập đội Hoàng Sa tại xã An Vĩnh (Quảng Ngãi) với 70 suất đinh hằng năm ra quần đảo Hoàng Sa thực thi chủ quyền và thu lượm sản vật."}, {"period": "Thế kỷ XIX (Triều Nguyễn)", "detail": "Vua Gia Long và Minh Mạng tái lập đội Hoàng Sa kiêm quản Bắc Hải, cử thủy quân đo đạc thủy trình, dựng miếu và cắm cột mốc chủ quyền."}, {"period": "Năm 2013 – Nay", "detail": "Bộ VHTTDL ghi danh Lễ Khao lề thế lính Hoàng Sa là Di sản văn hóa phi vật thể quốc gia, tổ chức trang trọng hằng năm tại Lý Sơn."}], "folkQuote": {"verse": "Hoàng Sa trời nước mênh mông / Người đi thì có mà không thấy về / Hoàng Sa mây nước bốn bề / Tháng Hai khao lề thế lính Hoàng Sa.", "context": "Ca dao cổ đảo Lý Sơn (Quảng Ngãi)", "note": "Lời ca bi tráng khắc ghi sự hy sinh của các hùng binh Hoàng Sa xưa và nhắc nhở hậu thế về lịch sử giữ biển của cha ông."}, "regionalTable": [{"label": "Nghi lễ chính", "bac": "Triển lãm & tưởng niệm", "trung": "Tế Âm Linh Tự & thả thuyền câu Lý Sơn", "nam": "Lễ tưởng niệm tại bảo tàng biển đảo"}, {"label": "Hội đi kèm", "bac": "Hội thảo lịch sử", "trung": "Đua thuyền Tứ Linh trên biển Lý Sơn", "nam": "Giao lưu cộng đồng đồng hương Quảng Ngãi"}], "pastPresent": {"past": "Tổ chức riêng lẻ tại từng tộc họ trên đảo để cầu an cho người sắp lên đường đi lính Hoàng Sa.", "present": "Trở thành đại lễ cộng đồng chung của toàn đảo Lý Sơn và cả nước, gắn kết giáo dục chủ quyền biển đảo cho thế hệ trẻ."}},
      "hoi-bai-choi-trung-bo": {"history": [{"period": "Thế kỷ XVI – XVII", "detail": "Hình thành từ tập quán dựng chòi canh thú rừng bảo vệ nương rẫy của cư dân vùng Thuận – Quảng và Bình Định."}, {"period": "Thế kỷ XIX – XX", "detail": "Phát triển từ trò chơi dân gian ngày Xuân thành sân khấu ca kịch Bài Chòi chuyên nghiệp."}, {"period": "Tháng 12/2017", "detail": "UNESCO chính thức ghi danh Nghệ thuật Bài Chòi Trung Bộ Việt Nam là Di sản văn hóa phi vật thể đại diện của nhân loại."}], "folkQuote": {"verse": "Đi đâu mà bỏ bài chòi / Để cho anh Hiệu đứng ngoài ngóng trông.", "context": "Câu hô dân gian Bài Chòi miền Trung", "note": "Thể hiện sức hút rộn ràng của hội Bài Chòi trong đời sống tinh thần người dân duyên hải miền Trung mỗi độ Xuân về."}, "regionalTable": [{"label": "Không gian tổ chức", "bac": "Sân khấu giao lưu di sản", "trung": "9–11 chòi tre tại Bình Định, Hội An, Phú Yên", "nam": "Câu lạc bộ dân ca miền Trung"}, {"label": "Làn điệu tiêu biểu", "bac": "Trích đoạn giới thiệu", "trung": "Xuân nữ, Cổ bản, Xàng xê, Hò Quảng", "nam": "Biểu diễn giao lưu cuối tuần"}], "pastPresent": {"past": "Chỉ dựng chòi chơi vào dịp Tết Nguyên Đán và các kỳ lễ hội đình làng mùa Xuân.", "present": "Duy trì hằng đêm tại phố cổ Hội An, Quy Nhơn và đưa vào chương trình giáo dục di sản học đường tại miền Trung."}},
      "ca-hue-song-huong": {"history": [{"period": "Thế kỷ XVII – XVIII", "detail": "Hình thành tại phủ chúa Nguyễn ở Phú Xuân (Huế), giao thoa giữa nhạc lễ cung đình và dân ca Thuận Hóa."}, {"period": "Thế kỷ XIX (Triều Nguyễn)", "detail": "Đạt đỉnh cao bác học với khoảng 60 bài bản điệu Bắc – điệu Nam, được các hoàng thân và danh sĩ đặt lời mới."}, {"period": "Năm 2015 – Nay", "detail": "Được ghi danh Di sản văn hóa phi vật thể quốc gia, hướng tới bảo tồn không gian thính phòng chuẩn mực."}], "folkQuote": {"verse": "Gió đưa cành trúc la đà / Tiếng chuông Thiên Mụ, canh gà Thọ Xương.", "context": "Ca dao xứ Huế gắn với không gian sông Hương", "note": "Gợi lên cảnh sắc tĩnh lặng, sâu lắng — nền tảng thẩm mỹ làm nên hồn cốt của Ca Huế thính phòng."}, "regionalTable": [{"label": "Dòng nhạc tương đồng", "bac": "Ca trù (hát ả đào)", "trung": "Ca Huế (Ngũ tuyệt & 60 bài bản)", "nam": "Đờn ca tài tử Nam Bộ"}, {"label": "Không gian thưởng thức", "bac": "Thính phòng cổ", "trung": "Phủ đệ & thuyền rồng sông Hương", "nam": "Nhà vườn & sân đình miệt vườn"}], "pastPresent": {"past": "Chủ yếu trình diễn trong phủ đệ, tư gia giới trí thức và trên thuyền đêm trăng của người sành nhạc.", "present": "Kết hợp biểu diễn trên sông Hương với các câu lạc bộ Ca Huế thính phòng chuẩn mực nhằm gìn giữ lề lối cổ."}},
      "le-hoi-ba-chua-xu-nui-sam": {"history": [{"period": "Đầu thế kỷ XIX (khoảng 1820–1825)", "detail": "Cư dân vùng Vĩnh Tế – Châu Đốc rước pho tượng cổ trên đỉnh núi Sam xuống lập Miếu Bà Chúa Xứ gắn với dấu ấn Thoại Ngọc Hầu."}, {"period": "Thế kỷ XX", "detail": "Miếu Bà được trùng tu khang trang, trở thành trung tâm hành hương lớn nhất Đồng bằng sông Cửu Long."}, {"period": "Tháng 12/2024", "detail": "UNESCO ghi danh Lễ hội Vía Bà Chúa Xứ núi Sam là Di sản văn hóa phi vật thể đại diện của nhân loại."}], "folkQuote": {"verse": "Ai về Châu Đốc núi Sam / Viếng Miếu Bà Chúa, nhớ công Thoại Hầu.", "context": "Ca dao vùng Bảy Núi (An Giang)", "note": "Gắn kết tín ngưỡng thờ Thánh Mẫu với lòng biết ơn các bậc tiền nhân đào kênh Vĩnh Tế và mở mang bờ cõi Tây Nam."}, "regionalTable": [{"label": "Hình tượng tôn thờ", "bac": "Thánh Mẫu Liễu Hạnh (Tam phủ)", "trung": "Thiên Y A Na (Pô Inư Nagar)", "nam": "Bà Chúa Xứ núi Sam (Châu Đốc)"}, {"label": "Nghi lễ tiêu biểu", "bac": "Hầu đồng & Chầu văn", "trung": "Lễ hội Điện Hòn Chén", "nam": "Lễ Tắm Bà, Thỉnh sắc thần & Xây chầu"}], "pastPresent": {"past": "Lễ hội quy mô địa phương của cư dân khẩn hoang vùng biên giới Châu Đốc – Hà Tiên.", "present": "Trở thành di sản nhân loại UNESCO (2024), thu hút hàng triệu khách hành hương với trọng tâm giữ gìn văn minh lễ hội."}},
      "le-cung-ong-ba-nam-bo": {"history": [{"period": "Thế kỷ XVII – XVIII", "detail": "Lưu dân Việt mang theo nếp giỗ chạp từ Bắc – Trung vào khai khẩn vùng Gia Định – Đồng bằng sông Cửu Long."}, {"period": "Thế kỷ XIX – XX", "detail": "Hình thành phong cách \"nhóm họ\" đặc trưng Nam Bộ cùng các món cúng mang đậm sản vật miệt vườn."}, {"period": "Đương đại", "detail": "Vẫn là dịp sum họp gia tộc quan trọng nhất trong năm tại miền Tây, kết nối con cháu đi làm ăn xa trở về."}], "folkQuote": {"verse": "Muốn ăn bông súng mắm kho / Thì vô Đồng Tháp ăn cho đã thèm / Đám giỗ miệt vườn vui thay / Nhóm họ từ sớm, sum vầy xóm giềng.", "context": "Dân ca & lời truyền miệng Nam Bộ", "note": "Phản ánh tinh thần cởi mở, hào sảng và tình làng nghĩa xóm nồng hậu trong mỗi dịp đám giỗ miền Tây."}, "regionalTable": [{"label": "Chiều hôm trước", "bac": "Lễ Tiên thường (nội bộ gia đình)", "trung": "Lễ Cáo giỗ (họ tộc)", "nam": "Buổi \"Nhóm họ\" đông vui cả xóm"}, {"label": "Món cúng đặc trưng", "bac": "Gà luộc, nem rán, canh măng miến", "trung": "Bánh ít, nem chả, thịt luộc mắm nêm", "nam": "Thịt kho hột vịt, canh khổ qua, bánh tét"}], "pastPresent": {"past": "Cả xóm tự tay gói hàng trăm đòn bánh tét, nấu nướng trên bếp củi suốt đêm trước ngày giỗ.", "present": "Nhiều gia đình đô thị đặt tiệc gọn nhẹ nhưng vùng miệt vườn vẫn giữ trọn nếp \"nhóm họ\" đầm ấm và mâm cúng đất đai."}},
      "tet-khu-cu-te-ha-nhi": {"history": [{"period": "Truyền thống lâu đời", "detail": "Gắn liền với kỹ nghệ canh tác ruộng bậc thang và hệ thống lịch nông nghiệp cổ của người Hà Nhì vùng cao Tây Bắc."}, {"period": "Thế kỷ XX – Nay", "detail": "Được bảo tồn nguyên vẹn tại Y Tý (Lào Cai) và Mường Tè (Lai Châu), trở thành nét son văn hóa vùng biên giới."}], "folkQuote": {"verse": "Tháng Sáu cấy xong nương lúa xanh / Cả bản dựng đu đón gió lành.", "context": "Lời hát dân ca mừng Tết Khu Cù Tê người Hà Nhì", "note": "Diễn tả niềm hân hoan sau những ngày lao động vất vả trên ruộng bậc thang và ước vọng mùa màng bội thu."}, "regionalTable": [{"label": "Thời điểm tổ chức", "bac": "Tháng 6 Âm lịch (Y Tý, Mường Tè)", "trung": "Không phổ biến", "nam": "Không phổ biến"}, {"label": "Trò chơi & ẩm thực", "bac": "Đánh đu dây, bập bênh, bánh dày nếp nương", "trung": "—", "nam": "—"}], "pastPresent": {"past": "Tổ chức thuần túy trong phạm vi từng bản người Hà Nhì sau khi hoàn tất vụ cấy tháng Sáu.", "present": "Mở rộng giao lưu văn hóa cộng đồng vùng cao Y Tý nhưng vẫn giữ nghiêm các nghi thức cúng rừng và giã bánh dày truyền thống."}},
      "le-mung-lua-moi-xo-dang": {"history": [{"period": "Truyền thống cổ truyền", "detail": "Hình thành cùng nghề trồng lúa rẫy trên dãy Trường Sơn – Bắc Tây Nguyên, gắn với tín ngưỡng vạn vật hữu linh."}, {"period": "Đương đại", "detail": "Được các buôn làng Xơ Đăng tại Kon Tum và Quảng Nam phục dựng, duy trì như biểu tượng bản sắc cộng đồng."}], "folkQuote": {"verse": "Lúa chín vàng nương đầy gùi mới / Ghè rượu cần thơm gọi buôn làng.", "context": "Lời khấn & dân ca mừng mùa người Xơ Đăng", "note": "Khẳng định niềm vui cộng đồng khi hạt thóc mới về kho và tinh thần sẻ chia no ấm của cư dân Tây Nguyên."}, "regionalTable": [{"label": "Không gian trung tâm", "bac": "Nhà sàn bản làng (Tết Cơm mới)", "trung": "Nhà rông nhánh Ca Dong (Quảng Nam)", "nam": "Nhà rông Xơ Đăng (Kon Tum)"}, {"label": "Lễ vật cốt lõi", "bac": "Cốm, xôi gạo mới", "trung": "Lúa rẫy, gà cúng, rượu cần", "nam": "Bó lúa nếp, cơm lam, ghè rượu cần & cồng chiêng"}], "pastPresent": {"past": "Diễn ra riêng lẻ ở từng gia đình rồi mới gộp thành lễ chung kéo dài nhiều ngày tại nhà rông.", "present": "Tổ chức tập trung gọn gàng, tiết kiệm hơn nhưng vẫn giữ nguyên hồn cốt rước lúa mới, uống rượu cần và múa xoang."}}
    ,
      "tranh-dan-gian-dong-ho": {"offerings":[{"item":"Giấy dó quét điệp","meaning":"Chất liệu giấy vỏ cây dó dẻo dai phủ bột vỏ sò điệp óng ánh — nền tảng tạo chiều sâu và độ bền trăm năm cho bản in."},{"item":"Bảng màu thảo mộc tự nhiên","meaning":"Màu vàng hoa hòe, đen than lá tre, đỏ sỏi son, xanh lá chàm — an toàn, hài hòa với tinh thần mộc mạc đồng bằng Bắc Bộ."},{"item":"Mâm lễ cúng Tổ nghề khắc ván","meaning":"Xôi gấc, gà luộc, trầu cau dâng tại đình làng Song Hồ tri ân các bậc tiền nhân giữ nghề in tranh dân gian."}],"folkQuote":{"verse":"Hỡi cô thắt lưng bao xanh / Có về làng Mái với anh thì về / Làng Mái có lịch có lề / Có sông tắm mát, có nghề làm tranh.","context":"Ca dao vùng Thuận Thành (Bắc Ninh) nhắc tên cổ làng Mái — Đông Hồ","note":"Cho thấy nghề khắc ván in tranh Tết từng là niềm tự hào đời sống và sinh kế tinh thần của cả cộng đồng làng cổ Kinh Bắc.","sourceId":"bvhttdl-dongho-battrang-roinuoc","chapter":"Hồ sơ Di sản Quốc gia — Tranh Đông Hồ"},"etiquette":{"shouldDo":"Chọn mua tranh từ nghệ nhân truyền thống, bảo quản nơi khô ráo tránh ẩm mốc và trân trọng giá trị tri thức khắc bản gỗ.","avoid":"Tránh đánh đồng tranh in công nghiệp trên giấy thường với tranh khắc gỗ ván điệp thủ công cổ truyền.","superstitionNote":"Tranh Tết Đông Hồ như Đám cưới chuột, Lợn đàn, Gà đại cát là ước vọng bình dị về no ấm, hòa thuận và trào phúng dân gian, không phải bùa chú mê tín."},"regionalTable":[{"label":"Dòng tranh đối chiếu","bac":"Đông Hồ (Bắc Ninh), Hàng Trống (Hà Nội), Kim Hoàng","trung":"Tranh làng Sình (Huế) gắn với lễ tế dân gian","nam":"Tranh kiếng (kính) Nam Bộ trang trí bàn thờ & nhà cổ"},{"label":"Chất liệu & kỹ thuật","bac":"Giấy dó điệp, ván khắc gỗ thị, màu thiên nhiên","trung":"Giấy dó mộc, quét màu tay theo lối vẽ nhanh","nam":"Vẽ ngược trên mặt kính kết hợp thếp kim tuyến rực rỡ"}],"historyTimeline":[{"era":"Thế kỷ XVI – XVII","detail":"Hình thành và phát triển mạnh tại làng Đông Hồ (làng Mái) bên bờ nam sông Đuống."},{"era":"Thế kỷ XIX – đầu XX","detail":"Thời kỳ cực thịnh với hàng trăm gia đình làm tranh phục vụ chợ Tết khắp đồng bằng Bắc Bộ."},{"era":"Đương đại (từ 2012)","detail":"Được công nhận Di sản Quốc gia (2012) và lập hồ sơ đề nghị UNESCO bảo vệ khẩn cấp."}]},
      "nghe-gom-bat-trang": {"offerings":[{"item":"Bình men lam & đồ thờ gốm","meaning":"Sản phẩm tiêu biểu dâng đình và miếu Tổ lò, biểu thị lòng thành kính và tay nghề chuẩn mực của gia tộc làm gốm."},{"item":"Đất sét trắng Đông Triều & phù sa sông Hồng","meaning":"Hai nguồn đất cốt lõi kết hợp cùng tro trấu, vôi đá tạo cốt gốm bền chắc và sắc men ngọc, men rạn cổ kính."},{"item":"Mâm lễ cúng Tổ nghề lò gốm","meaning":"Xôi gấc, gà luộc, rượu trắng, trầu cau bày trước lò mới hoặc dịp hội làng mùng 15/2 Âm lịch."}],"folkQuote":{"verse":"Ước gì anh lấy được nàng / Để anh mua gạch Bát Tràng về xây.","context":"Ca dao cổ ca ngợi độ bền nổi tiếng của gạch và gốm Bát Tràng","note":"Gạch Bát Tràng từng lát sân đình, cung điện và đường làng khắp Bắc Bộ suốt nhiều thế kỷ nhờ nung già lửa.","sourceId":"bvhttdl-dongho-battrang-roinuoc","chapter":"Hồ sơ Di sản Quốc gia — Gốm Bát Tràng"},"etiquette":{"shouldDo":"Tôn trọng khu vực nung lò, giữ an toàn cho trẻ nhỏ quanh sản phẩm dễ vỡ và tìm hiểu câu chuyện từng dòng men cổ.","avoid":"Không chạm tay hoặc xô đẩy giá phơi gốm mộc chưa nung vì sản phẩm rất dễ nứt hỏng.","superstitionNote":"Tục cúng Tổ lò trước khi nổi lửa phản ánh tinh thần cẩn trọng, mong mẻ gốm thuận lợi và gắn kết thợ gốm — không nên hiểu theo hướng kiêng kỵ cực đoan."},"regionalTable":[{"label":"Trung tâm gốm tiêu biểu","bac":"Bát Tràng (Hà Nội), Chu Đậu (Hải Dương), Phù Lãng","trung":"Thanh Hà (Quảng Nam), Phước Tích (Huế), Bàu Trúc","nam":"Lái Thiêu (Bình Dương), Biên Hòa (Đồng Nai), Vĩnh Long"},{"label":"Đặc trưng men & dáng","bac":"Men lam, men rạn, men ngọc nung nhiệt độ cao","trung":"Gốm đất nung mộc, da lươn và hỏa biến tự nhiên","nam":"Gốm men xanh đồng Biên Hòa, chén đĩa hoa văn dân dã"}],"historyTimeline":[{"era":"Thế kỷ XIV – XV","detail":"Các dòng họ thợ gốm từ Thanh Hóa di cư ven sông Hồng, lập nên làng Bát Tràng trù phú."},{"era":"Thế kỷ XVI – XVIII","detail":"Gốm Bát Tràng vươn ra thương cảng Phố Hiến, Hội An và xuất khẩu sang Nhật Bản, Đông Nam Á."},{"era":"Đương đại","detail":"Chuyển sang lò gas sạch thân thiện môi trường, được vinh danh Di sản Quốc gia và điểm du lịch làng nghề tiêu biểu."}]},
      "mua-roi-nuoc-bac-bo": {"offerings":[{"item":"Tượng gỗ sung phủ sơn ta","meaning":"Gỗ sung nhẹ, dễ nổi trên mặt nước và dễ đục đẽo; lớp sơn ta bảo vệ con rối bền màu sau hàng nghìn buổi diễn."},{"item":"Hệ thống sào, dây điều khiển ngầm","meaning":"Bí quyết cơ khí dân gian ẩn dưới mặt nước ao đình, tạo chuyển động sinh động cho rồng, phượng, cá chép."},{"item":"Mâm lễ khai thủy đình","meaning":"Hương hoa, trầu cau dâng Thành hoàng làng trước mùa diễn hội xuân để cầu biểu diễn thuận lợi."}],"folkQuote":{"verse":"Rối bơi giữa chốn thủy đình / Chú Tễu cười giòn kể chuyện quê mình.","context":"Câu hát dân gian mở màn không gian rối nước đồng bằng Bắc Bộ","note":"Chú Tễu là nhân vật người kể chuyện bình dân giàu óc hài hước, tượng trưng cho tiếng nói hóm hỉnh và tinh thần lạc quan của nhà nông.","sourceId":"bvhttdl-dongho-battrang-roinuoc","chapter":"Hồ sơ Di sản Quốc gia — Múa rối nước"},"etiquette":{"shouldDo":"Vỗ tay cổ vũ theo nhịp trống chầu, giữ trật tự và không chiếu đèn flash trực diện vào mặt nước gây chói mắt nghệ nhân sau buồng trò.","avoid":"Tránh tò mò rọi đèn hoặc bước xuống khu vực điều khiển ngầm sau mành tre.","superstitionNote":"Múa rối nước vốn là sân khấu dân gian tái hiện lao động nông nghiệp và truyền thuyết lịch sử, không gắn với yếu tố huyền bí hay bói toán."},"regionalTable":[{"label":"Không gian biểu diễn","bac":"Thủy đình giữa ao làng Bắc Bộ & nhà hát chuyên nghiệp Hà Nội","trung":"Giao lưu lưu diễn tại các kỳ Festival Huế & Đà Nẵng","nam":"Nhà hát múa rối nước TP. Hồ Chí Minh & không gian văn hóa Nam Bộ"},{"label":"Phường rối tiêu biểu","bac":"Đào Thục (Đông Anh), Nguyên Xá, Nam Chấn, Thăng Long","trung":"Tích hợp tích trò tuồng, ca dân gian khi trình diễn","nam":"Đổi mới kịch bản sinh thái sông nước, phục vụ thiếu nhi & du khách"}],"historyTimeline":[{"era":"Thời Lý (thế kỷ XI – XII)","detail":"Bia Sùng Thiện Diên Linh (1121) ghi nhận rõ các tích múa rối nước mừng thọ nhà vua."},{"era":"Thời Lê – Nguyễn","detail":"Lan rộng thành các phường rối làng xã gắn chặt với lễ hội đình làng đồng bằng sông Hồng."},{"era":"Đương đại","detail":"Được công nhận Di sản Quốc gia (2012) và trở thành nghệ thuật đối ngoại văn hóa đặc sắc của Việt Nam."}]},
      "nha-nhac-cung-dinh-hue": {"offerings":[{"item":"Biên chế Đại nhạc & Tiểu nhạc","meaning":"Hệ thống nhạc khí bác học gồm kèn bầu, trống, đàn tỳ bà, đàn nhị, đàn tranh tạo âm hưởng trang nghiêm lễ nghi triều đình."},{"item":"Trang phục lễ nhạc đỏ – vàng","meaning":"Áo dài lễ truyền thống của nhạc công thể hiện sự chuẩn mực và tính tôn nghiêm nơi cung điện."},{"item":"Lễ tế giao & miếu điện","meaning":"Không gian hành lễ gắn với Đại nội Huế, đàn Nam Giao và lễ tế tổ tiên hoàng triều xưa."}],"folkQuote":{"verse":"Nghe chuông Thiên Mụ, canh gà Thọ Xương / Khúc Nhã nhạc vọng bên dòng Hương.","context":"Cảm hứng văn hóa về âm thanh lễ nhạc bác học xứ Cố đô","note":"Nhã nhạc nghĩa là “âm nhạc tao nhã”, từng giữ vai trò nhạc lễ quốc gia suốt nhiều triều đại phong kiến Việt Nam.","sourceId":"unesco-nhanhac-2003","chapter":"Hồ sơ UNESCO 2003 — Nhã nhạc Huế"},"etiquette":{"shouldDo":"Giữ im lặng, ăn mặc lịch sự khi dự buổi diễn tại Nhà hát Duyệt Thị Đường và lắng nghe trọn vẹn từng bài bản cổ.","avoid":"Tránh nói chuyện riêng hoặc quay phim bật đèn sáng trong không gian diễn xướng cung đình.","superstitionNote":"Âm nhạc cung đình đề cao trật tự lễ nghi và sự hài hòa âm dương trong nghệ thuật, không hàm chứa thực hành mê tín."},"regionalTable":[{"label":"Vai trò & sắc thái","bac":"Nhạc lễ đình đền, tế Giao & Chèo cổ Bắc Bộ","trung":"Nhã nhạc cung đình Huế đạt đỉnh cao chuẩn mực bác học","nam":"Ảnh hưởng sâu đậm sang Nhạc lễ Nam Bộ và Đờn ca tài tử"},{"label":"Không gian bảo tồn","bac":"Viện Âm nhạc & các đoàn nghệ thuật dân tộc Hà Nội","trung":"Nhà hát Duyệt Thị Đường (Đại nội Huế), Festival Huế","nam":"Các ban nhạc lễ đình thần và giới nghiên cứu cổ nhạc phương Nam"}],"historyTimeline":[{"era":"Thế kỷ XV (thời Lê sơ)","detail":"Chuẩn hóa quy chế nhạc lễ quốc gia (Đại nhạc, Tiểu nhạc) tại kinh thành Thăng Long."},{"era":"Thế kỷ XIX (triều Nguyễn)","detail":"Đạt độ hoàn chỉnh rực rỡ nhất tại kinh đô Huế với hàng trăm bài bản và vũ khúc cung đình."},{"era":"Năm 2003 – nay","detail":"Di sản văn hóa phi vật thể ĐẦU TIÊN của Việt Nam được UNESCO ghi danh (Kiệt tác 2003, Đại diện 2008)."}]},
      "ca-tru-hat-a-dao": {"offerings":[{"item":"Đàn đáy ba dây cần dài","meaning":"Nhạc cụ độc đáo chỉ có ở Việt Nam với thùng đàn hình thang không đáy, đệm giọng trầm sâu cho đào nương."},{"item":"Phách tre & trống chầu","meaning":"Bộ gõ chuẩn nhịp do đào nương gõ phách và quan viên cầm chầu đánh giá tài nghệ câu hát."},{"item":"Lễ dâng hương Tổ nghề Giáo phường","meaning":"Tưởng nhớ Đinh Dự – Bạch Hoa công chúa tại các giáo phường Ca trù trước khi mở canh hát cửa đình."}],"folkQuote":{"verse":"Nghe hát ả đào mà biết phép / Gõ trống chầu mới thấu lòng thơ.","context":"Quan niệm thưởng thức bác học của giới tao nhân mặc khách khi nghe Ca trù","note":"Trong Ca trù, người nghe cầm trống chầu không chỉ giữ nhịp mà còn trực tiếp đối thoại nghệ thuật với ca nương qua từng tiếng “tom, chát”.","sourceId":"unesco-catru-2009","chapter":"Hồ sơ UNESCO 2009 — Ca trù"},"etiquette":{"shouldDo":"Lắng nghe tinh tế kỹ thuật ém hơi, nhả chữ, nảy hạt và tôn trọng nghệ nhân lớn tuổi đang truyền nghề.","avoid":"Tránh hiểu sai Ca trù thành hình thức giải trí xô bồ hay đánh giá vội vàng khi chưa nghe đúng thể cách cổ.","superstitionNote":"Hát cửa đình là nghi thức nghệ thuật – tín ngưỡng trang trọng chúc tụng Thành hoàng làng, không có yếu tố mê tín."},"regionalTable":[{"label":"Không gian trình diễn","bac":"Cửa đình, nhà thờ tổ & phòng trà cổ phố cổ Hà Nội, Bắc Ninh, Hải Phòng","trung":"Ca trù Cổ Đạm (Hà Tĩnh) & giao thoa thính phòng Nghệ Tĩnh","nam":"Các câu lạc bộ giao lưu di sản tại TP. Hồ Chí Minh"},{"label":"Đặc trưng nghệ thuật","bac":"Chuẩn mực hát nói, mưỡu, thét nhạc & phép gõ trống chầu","trung":"Đậm chất trữ tình, hào sảng miền gió Lào cát trắng","nam":"Lan tỏa qua giảng dạy âm nhạc dân tộc và đêm diễn chuyên đề"}],"historyTimeline":[{"era":"Thế kỷ XV","detail":"Hình thành rõ hệ thống Giáo phường chuyên nghiệp với lối hát cửa đình và hát chúc hỗ."},{"era":"Thế kỷ XVIII – XIX","detail":"Hưng thịnh đỉnh cao nhờ thể thơ hát nói của các danh sĩ như Nguyễn Công Trứ, Cao Bá Quát, Dương Khuê."},{"era":"Năm 2009 – nay","detail":"UNESCO ghi danh Danh sách Di sản cần bảo vệ khẩn cấp; hàng chục câu lạc bộ trẻ đang nỗ lực truyền dạy."}]},
      "le-hoi-giong-phu-dong": {"offerings":[{"item":"Giò hoa tre & ngựa sắt mô hình (Đền Sóc)","meaning":"Tám lễ vật dâng Thánh Gióng, gợi nhớ bó tre đằng ngà nhổ đánh giặc Ân và chí khí tuổi trẻ bảo vệ non sông."},{"item":"Mâm cơm cà đạm bạc (Đền Phù Đổng)","meaning":"Món ăn dân dã nuôi Gióng lớn nhanh như thổi, nhắc lại gốc gác bình dị của người anh hùng làng quê."},{"item":"Chiếu hoa & cờ lệnh ngũ sắc","meaning":"Đạo cụ trung tâm trong kịch trường dân gian bãi Đống Đàm và Soi Bia tái hiện thế trận cổ."}],"folkQuote":{"verse":"Ai ơi mùng chín tháng tư / Không đi hội Gióng cũng hư mất đời.","context":"Câu ca cổ vùng Kinh Bắc – Gia Lâm nhắc nhớ đại lễ hội mùa hạ","note":"Khẳng định vị thế hàng đầu của Hội Gióng trong ký ức lịch sử và đời sống tinh thần vùng châu thổ sông Hồng.","sourceId":"unesco-hoigiong-2010","chapter":"Hồ sơ UNESCO 2010 — Hội Gióng"},"etiquette":{"shouldDo":"Giữ trật tự, tuân theo phân luồng lễ rước kiệu và tôn trọng nghi thức trang nghiêm của các vai diễn cộng đồng.","avoid":"Tuyệt đối không chen lấn, giằng xé hoặc tranh cướp lộc hoa tre, chiếu hoa gây mất an toàn.","superstitionNote":"Xin lộc hoa tre hay mảnh chiếu là mong chia sẻ khí phách dũng cảm và bình an, không phải vật đảm bảo phát tài nếu thiếu nỗ lực lao động."},"regionalTable":[{"label":"Thời điểm chính hội","bac":"Đền Sóc (6–8/1 ÂL) & Đền Phù Đổng (7–9/4 ÂL) — Hà Nội","trung":"Không tổ chức đại lễ chính; phổ biến qua giáo dục & sân khấu tuồng","nam":"Tưởng niệm biểu tượng Thánh Gióng tại một số đền thờ Quốc Tổ & lễ văn hóa"},{"label":"Hình thức thể hiện","bac":"Diễn trận quy mô lớn với 28 cô tướng, ông Hiệu cờ, Hiệu trống","trung":"Sân khấu hóa huyền tích trong trường học và lễ hội lịch sử","nam":"Tái hiện qua triển lãm, văn học dân gian và nhạc kịch học đường"}],"historyTimeline":[{"era":"Thời Hùng Vương (huyền tích)","detail":"Khởi nguồn từ huyền tích cậu bé làng Gióng vươn vai thành tráng sĩ đánh tan giặc Ân."},{"era":"Thế kỷ XI (thời Lý Thái Tổ)","detail":"Triều đình phong tước Phù Đổng Thiên Vương, xây dựng quy mô kiến trúc đền Phù Đổng và chuẩn hóa đại lễ."},{"era":"Năm 2010 – nay","detail":"UNESCO ghi danh Di sản văn hóa phi vật thể đại diện của nhân loại, thu hút đông đảo khách hành hương."}]},
      "tuc-nhuom-rang-den": {"offerings":[{"item":"Nhựa cánh kiến đỏ tán mịn","meaning":"Nguyên liệu tạo lớp nền đỏ nâu bền chắc bám men răng trong công đoạn đầu (“nhuộm đỏ”)."},{"item":"Phèn đen & nhựa gáo dừa đốt","meaning":"Lớp thuốc hoàn thiện giúp hàm răng chuyển sắc đen bóng đều như hạt na và bền màu nhiều năm."},{"item":"Khay trầu cau têm cánh phượng","meaning":"Gắn bó mật thiết với thẩm mỹ răng đen môi hồng của phụ nữ Việt cổ truyền trong lễ nghi và giao tiếp."}],"folkQuote":{"verse":"Răng đen hạt na, nụ cười duyên dáng / Nhai miếng trầu thơm thấm tình quê hương.","context":"Quan niệm thẩm mỹ cổ truyền đồng bằng Bắc Bộ xưa","note":"Đối chiếu cùng câu thơ nổi tiếng của Hoàng Cầm (“Những cô hàng xén răng đen / Cười như mùa thu tỏa nắng”) cho thấy vẻ đẹp chuẩn mực của một thời lịch sử.","sourceId":"pkb-1915","chapter":"Phong tục trong gia tộc & xã hội"},"etiquette":{"shouldDo":"Bày tỏ thái độ trân trọng, lễ phép khi gặp các cụ bà hoặc đồng bào dân tộc thiểu số còn giữ tục nhuộm răng đen.","avoid":"Không bình luận chê bai hoặc chụp ảnh cận mặt người lớn tuổi mà chưa xin phép.","superstitionNote":"Đây là tập quán thẩm mỹ và bảo vệ răng miệng tự nhiên của tiền nhân, hoàn toàn không gắn với yếu tố ma thuật hay bùa ngải."},"regionalTable":[{"label":"Mức độ bảo lưu","bac":"Còn ở một số cụ bà cao tuổi nông thôn & người Thái, Mường, Dao","trung":"Từng phổ biến rộng thế kỷ XIX–XX; nay chủ yếu lưu trong tư liệu & ảnh cổ","nam":"Chuyển đổi sang thẩm mỹ răng trắng sớm từ đầu thế kỷ XX do giao lưu đô thị"},{"label":"Ý nghĩa xã hội","bac":"Gắn với lễ trưởng thành tuổi cập kê và nếp trầu cau","trung":"Gắn với lễ cưới hỏi, giao tế xóm làng xứ Thanh – Nghệ – Huế","nam":"Ký ức văn hóa lớp cư dân khẩn hoang Nam Bộ thế kỷ XVIII"}],"historyTimeline":[{"era":"Thời Đông Sơn (2.000+ năm trước)","detail":"Khảo cổ học phát hiện di cốt cư dân Việt cổ mang dấu vết nhuộm răng và ăn trầu sớm."},{"era":"Thế kỷ XIX – đầu XX","detail":"Phan Kế Bính ghi chép tỉ mỉ quy trình nhuộm bằng cánh kiến và phèn đen như một chuẩn mực toàn dân."},{"era":"Giữa thế kỷ XX – nay","detail":"Dần mai một trong đời sống đô thị, nhưng vẫn được nghiên cứu và tôn vinh như di sản nhân học quý báu."}]},
      "tuc-xong-dat-mung-tuoi": {"offerings":[{"item":"Khay mứt Tết & ấm trà sen nóng","meaning":"Đón vị khách đầu năm bằng hơi ấm, vị ngọt thanh biểu trưng cho khởi đầu thuận hòa, hiếu khách."},{"item":"Phong bao lì xì đỏ đựng tiền mới","meaning":"Sắc đỏ cát tường tượng trưng cho phúc lành và lời chúc bình an gửi trao ông bà, cha mẹ và trẻ nhỏ."},{"item":"Đĩa trầu cau & hương hoa gia tiên","meaning":"Thắp nén hương kính báo tổ tiên trước khi xuất hành chúc Tết họ hàng ngày Mùng Một."}],"folkQuote":{"verse":"Mùng Một Tết cha, Mùng Hai Tết mẹ, Mùng Ba Tết thầy.","context":"Tục ngữ Việt Nam định hình đạo lý chúc Tết ba ngày đầu năm","note":"Nhấn mạnh trật tự tri ân cội nguồn (nội tộc, ngoại tộc và thầy cô dạy dỗ) làm trọng tâm của văn hóa xuất hành đầu xuân.","sourceId":"ta-1997","chapter":"Hội hè đình đám & Lễ Tết"},"etiquette":{"shouldDo":"Mừng tuổi ông bà cha mẹ trước rồi mới đến trẻ nhỏ; nhận bao lì xì bằng hai tay kèm lời chúc trân trọng.","avoid":"Không mở bao lì xì kiểm tiền ngay trước mặt người trao, không so bì mệnh giá.","superstitionNote":"Việc chọn người xông đất hợp tuổi chỉ nhằm tạo tâm lý an yên và lạc quan đầu năm; sự thịnh vượng thực sự đến từ lao động chăm chỉ và hòa khí gia đình."},"regionalTable":[{"label":"Nếp xông đất","bac":"Rất kỹ chọn người hợp tuổi, gia đạo êm ấm đến xông nhà ngắn gọn","trung":"Chuộng không khí trang trọng, lời chúc mực thước, đi lễ chùa sớm","nam":"Phóng khoáng, nhiều nhà tự xông đất sau lễ chùa Giao thừa"},{"label":"Tục lì xì đầu xuân","bac":"Mừng tuổi kèm câu chúc chữ Hán–Nôm hoặc thơ xuân ngắn","trung":"Chuộng phong bao thư pháp trang nhã, kín đáo tình cảm","nam":"Lì xì rộn ràng cho cả con cháu và khách ghé thăm ngày Tết"}],"historyTimeline":[{"era":"Thời phong kiến (Lê – Nguyễn)","detail":"Hình thành nếp mừng tuổi (khai tuế) bằng tiền kẽm mới buộc chỉ đỏ và lễ bái gia tiên sáng Mùng Một."},{"era":"Đầu thế kỷ XX","detail":"Phan Kế Bính ghi lại đầy đủ lệ xông đất, chọn hướng xuất hành (Hỷ thần, Tài thần) trong gia phong Việt."},{"era":"Đương đại","detail":"Gìn giữ rộng rãi khắp ba miền và cộng đồng người Việt hải ngoại như nét đẹp gắn kết thế hệ."}]},
      "le-ta-dat-cuoi-nam": {"offerings":[{"item":"Gà trống luộc ngậm hoa hồng","meaning":"Lễ vật trang trọng dâng trước án Thổ Công, biểu tượng cho sinh khí mạnh mẽ và khởi đầu trọn vẹn."},{"item":"Đĩa xôi gấc, trầu cau & rượu trắng","meaning":"Tạo sự đủ đầy âm dương, màu đỏ của gấc tượng trưng cho phúc lộc và lời cảm tạ bình an cả năm."},{"item":"Gạo muối, trà sen & hoa cúc vàng","meaning":"Vật phẩm thanh sạch dâng Long Mạch – Thổ Địa, thể hiện lòng biết ơn đất đai đã nuôi dưỡng gia đình."}],"folkQuote":{"verse":"Đất có Thổ Công, sông có Hà Bá.","context":"Tục ngữ Việt Nam về ý thức kính trọng không gian cư trú và thiên nhiên","note":"Cho thấy Lễ Tạ đất cuối năm không chỉ là nghi thức tôn giáo mà là cách con người nhìn lại và tri ân mảnh đất, mái nhà mình gắn bó.","sourceId":"ta-1997","chapter":"Nếp cũ — Tín ngưỡng Việt Nam"},"etiquette":{"shouldDo":"Hoàn tất lễ Tạ đất từ sau mùng 10 đến trước 23 tháng Chạp; dọn nhà sạch sẽ và tự hành lễ với lòng thành kính.","avoid":"Không đốt quá nhiều hình nhân, vàng mã gây lãng phí, ô nhiễm khói bụi và nguy cơ hỏa hoạn.","superstitionNote":"Gia chủ hoàn toàn có thể tự khấn lễ Tạ đất tại nhà một cách giản dị, không bắt buộc phải thuê thầy cúng hay bày mâm lễ quá tốn kém."},"regionalTable":[{"label":"Thời điểm hành lễ","bac":"Trung tuần tháng Chạp (trước ngày 23 Ông Công Ông Táo)","trung":"Tháng Chạp kết hợp dịp chạp mả (tảo mộ cuối năm)","nam":"Tháng Chạp hoặc mùng 9–10 tháng Giêng cúng Đất đai – Thổ Địa"},{"label":"Lễ vật phổ biến","bac":"Gà luộc, xôi gấc, trầu cau, gạo muối, hoa cúc vàng","trung":"Mâm cơm mặn tươm tất, bánh ít/bánh chưng, trà rượu","nam":"Gà luộc hoặc heo quay, xôi chè, bông vạn thọ, hoa cúc"}],"historyTimeline":[{"era":"Nền tảng nông nghiệp cổ","detail":"Khởi nguồn từ tín ngưỡng thờ thần Đất (Thổ Công, Thổ Địa) gắn với định canh định cư làng xã."},{"era":"Thời Lê – Nguyễn","detail":"Chuẩn hóa nghi lễ Hoàn long mạch, Tạ đất cuối năm đặc biệt với nhà có xây sửa, động thổ trong năm."},{"era":"Đương đại","detail":"Được duy trì gọn nhẹ, tiết độ tại cả gia đình thành thị lẫn nông thôn như bước khép lại năm cũ an hòa."}]},
      "nghe-gom-bau-truc-cham": {"offerings":[{"item":"Đất sét sông Quao pha cát mịn","meaning":"Chất liệu nguyên bản chỉ có tại vùng hạ lưu sông Quao (Ninh Thuận), giúp sản phẩm chịu nhiệt và giữ độ bền cao."},{"item":"Vòng tre, vỏ sò & đá cuội","meaning":"Dụng cụ tạo hình, khắc hoa văn sóng nước – chữ S và miết láng thân gốm thay cho máy móc công nghiệp."},{"item":"Lễ cúng Tổ nghề Pô Klông Chank","meaning":"Nghi lễ tri ân vị thần dạy nghề gốm trong cộng đồng người Chăm làng Bàu Trúc mỗi dịp Katê."}],"folkQuote":{"verse":"Tay làm chân xoay quanh khối đất / Lửa trời nhuộm sắc gốm Bàu Trúc xưa.","context":"Mô tả dân gian về kỹ thuật nặn tay đi giật lùi và nung lộ thiên không bàn xoay","note":"Đây là một trong số ít làng gốm tiền sử còn sống sót ở Đông Nam Á, truyền nghề nghiêm ngặt theo dòng mẫu hệ từ mẹ sang con gái.","sourceId":"unesco-gombautruc-2022","chapter":"Hồ sơ UNESCO 2022 — Gốm Chăm"},"etiquette":{"shouldDo":"Xin phép nghệ nhân trước khi quay phim cận cảnh và tìm hiểu quy ước cộng đồng trước khi tham quan bãi nung gốm.","avoid":"Không giẫm đạp lên khu vực phơi gốm mộc hoặc tự ý sờ vào sản phẩm vừa nung còn nóng.","superstitionNote":"Phân công lao động nam lấy đất – nữ nặn gốm bắt nguồn từ truyền thống mẫu hệ Chăm, mang giá trị gìn giữ ký ức gia tộc hơn là điều cấm kỵ."},"regionalTable":[{"label":"Kỹ thuật tạo hình","bac":"Bàn xoay tay hoặc khuôn đổ tại Bát Tràng, Chu Đậu","trung":"Không bàn xoay — nghệ nhân nữ đi giật lùi tại Bàu Trúc","nam":"Bàn xoay cơ và đổ khuôn tại Lái Thiêu, Biên Hòa"},{"label":"Kỹ thuật nung & màu","bac":"Lò nung kín tráng men lam, men rạn, men ngọc","trung":"Nung lộ thiên bằng rơm củi, vẩy nước vỏ hạt điều hỏa biến","nam":"Lò bầu, lò gas tráng men xanh đồng và màu tươi sáng"}],"historyTimeline":[{"era":"Thế kỷ XII (làng cổ Hamu Crok)","detail":"Kỹ thuật nặn tay không bàn xoay hình thành gắn với vương triều Chămpa cổ đại."},{"era":"Thế kỷ XIX – XX","detail":"Bảo lưu liên tục trong các gia đình mẫu hệ tại Bàu Trúc (Ninh Thuận) và Bình Đức (Bình Thuận)."},{"era":"Năm 2022 – nay","detail":"UNESCO ghi danh Danh sách Di sản văn hóa phi vật thể cần bảo vệ khẩn cấp của nhân loại."}]},
      "le-hoi-dua-voi-buon-don": {"offerings":[{"item":"Ba ché rượu cần & trái cây rừng","meaning":"Chuối, mía, dưa hấu đặt trước mặt voi như lời chúc sức khỏe và sự sẻ chia của gia đình chủ voi."},{"item":"Tấm thổ cẩm M'nông – Ê Đê","meaning":"Khoác trang trọng lên lưng voi trong ngày lễ, tôn vinh voi như thành viên chính thức trong buôn làng."},{"item":"Dàn chiêng đồng Tây Nguyên","meaning":"Âm thanh kết nối thần linh (Yang) cầu cho đàn voi luôn hiền hòa, tránh bệnh tật và trường thọ."}],"folkQuote":{"verse":"Voi là bạn lớn của nhà / Uống chung ché rượu, hát ca dưới trời.","context":"Quan niệm ứng xử nhân hậu của đồng bào M'nông bên dòng Sêrêpốk","note":"Luật tục Tây Nguyên xem voi nhà là tài sản tinh thần quý giá: có lễ nhập buôn, lễ cúng sức khỏe và cả lễ tiễn biệt trang nghiêm khi voi mất.","sourceId":"vien-vanhoa-taynguyen-hagiang","chapter":"Tri thức thuần dưỡng voi Buôn Đôn"},"etiquette":{"shouldDo":"Ưu tiên các hoạt động quan sát, dự lễ cúng sức khỏe và tiệc hoa quả thân thiện với voi thay vì dịch vụ cưỡi voi.","avoid":"Không la hét, chạy lại gần bất ngờ hoặc bật đèn flash khi chụp ảnh khiến voi hoảng sợ.","superstitionNote":"Lễ cúng sức khỏe cho voi thực chất là nghi thức chăm sóc tinh thần gắn kết chủ – nài – buôn làng với công tác bảo tồn voi nhà, không phải mê tín."},"regionalTable":[{"label":"Không gian văn hóa voi","bac":"Lưu giữ qua sử liệu, bảo tàng và triển lãm di sản tại Hà Nội","trung":"Tâm điểm tại Buôn Đôn & huyện Lắk (Đắk Lắk) mùa hoa cà phê tháng 3","nam":"Du lịch sinh thái – văn hóa kết nối từ TP. Hồ Chí Minh lên Tây Nguyên"},{"label":"Hình thức lễ hội hiện đại","bac":"Truyền thông giáo dục bảo tồn động vật hoang dã","trung":"Chuyển từ đua voi chạy sức sang lễ cúng sức khỏe & buffet trái cây","nam":"Đẩy mạnh trải nghiệm quan sát tự nhiên và bảo vệ phúc lợi động vật"}],"historyTimeline":[{"era":"Thế kỷ XIX","detail":"Buôn Đôn nổi tiếng khắp vùng với tri thức thuần dưỡng voi rừng và nhân vật Khun Yu Nốp."},{"era":"Cuối thế kỷ XX","detail":"Hội đua voi Buôn Đôn trở thành lễ hội văn hóa lớn nhất mùa xuân của tỉnh Đắk Lắk."},{"era":"Thập niên 2020 – nay","detail":"Chuyển đổi mạnh mẽ sang mô hình lễ hội thân thiện với voi, đặt bảo tồn và nhân đạo lên hàng đầu."}]},
      "le-hoi-cho-tinh-khau-vai": {"offerings":[{"item":"Hương hoa, bánh dày & rượu ngô men lá","meaning":"Lễ vật mộc mạc dâng Miếu Ông – Miếu Bà tưởng nhớ tình yêu thủy chung của chàng Ba và nàng Út."},{"item":"Trang phục thổ cẩm ngày hội","meaning":"Người Nùng, Giáy, Mông, Lô Lô mặc bộ váy áo đẹp nhất vượt núi trẩy hội như dịp tôn vinh bản sắc cộng đồng."},{"item":"Khèn Mông & làn điệu hát giao duyên","meaning":"Ngôn ngữ tâm tình tự nhiên giữa núi đá tai mèo thay cho lời nói trực tiếp."}],"folkQuote":{"verse":"Mùa hoa gạo nở đỏ sườn đèo / Hai bảy tháng Ba lại hẹn nhau về.","context":"Hẹn ước năm một lần của phiên chợ phong lưu trăm năm tại Khâu Vai","note":"Thể hiện tinh thần vị tha, trân trọng ký ức cũ mà vẫn giữ trọn vẹn trách nhiệm và hạnh phúc gia đình hiện tại.","sourceId":"vien-vanhoa-taynguyen-hagiang","chapter":"Hồ sơ Di sản Quốc gia 2021 — Chợ tình Khâu Vai"},"etiquette":{"shouldDo":"Giữ thái độ tôn trọng, giữ khoảng cách lịch sự khi đồng bào đang trò chuyện riêng tư và tìm hiểu kỹ giá trị nhân văn phiên chợ.","avoid":"Không trêu đùa khiếm nhã, không gán ghép góc nhìn ghen tuông hoặc thương mại hóa câu chuyện tình cảm của đồng bào.","superstitionNote":"Thắp hương tại Miếu Ông – Miếu Bà mang ý nghĩa tưởng nhớ chuyện tình đẹp và gửi gắm lời chúc thuận hòa, không phải phép bùa ép duyên."},"regionalTable":[{"label":"Không gian giao duyên tương đồng","bac":"Chợ tình Khâu Vai (Hà Giang), Chợ tình Sa Pa, hát canh Quan họ Bắc Ninh","trung":"Hội Bài Chòi & lễ hội mùa xuân hát đối đáp vùng Trường Sơn","nam":"Hát đối giao duyên miệt vườn & sinh hoạt Đờn ca tài tử đêm trăng"},{"label":"Thời điểm tổ chức","bac":"Duy nhất 26–27 tháng 3 Âm lịch hằng năm tại Mèo Vạc","trung":"Phổ biến từ mùng 1 đến hết tháng Giêng Âm lịch","nam":"Linh hoạt theo mùa lễ Kỳ Yên và đêm rằm nông nhàn"}],"historyTimeline":[{"era":"Năm 1919 (hơn 100 năm trước)","detail":"Hình thành phiên chợ phong lưu 27/3 Âm lịch gắn với truyền thuyết chàng Ba (Nùng) và nàng Út (Giáy)."},{"era":"Cuối thế kỷ XX","detail":"Được phục dựng, giữ gìn cùng lễ dâng hương Miếu Ông – Miếu Bà giữa cao nguyên đá Đồng Văn."},{"era":"Năm 2021 – nay","detail":"Bộ VHTTDL ghi danh Di sản văn hóa phi vật thể quốc gia — biểu tượng nhân văn vùng Đông Bắc."}]}
    };

    const CUSTOM_PRAYERS = window.NEPVIET_DATA.CUSTOM_PRAYERS;

    const CULTURAL_HUBS = window.NEPVIET_DATA.CULTURAL_HUBS;

    const MAP_REGIONS = [
      { id: 'all', name: 'Toàn quốc' },
      { id: 'bac', name: 'Bắc Bộ' },
      { id: 'trung', name: 'Trung Bộ' },
      { id: 'tay-nguyen', name: 'Tây Nguyên' },
      { id: 'nam', name: 'Nam Bộ' }
    ];

    const SEASON_FILTERS = [
      { id: 'all', name: 'Tất cả' },
      { id: 'xuan', name: 'Xuân' },
      { id: 'ha', name: 'Hạ' },
      { id: 'thu', name: 'Thu' },
      { id: 'dong', name: 'Đông' },
      { id: 'vong-doi', name: 'Vòng đời' }
    ];

    // Seasonal Lunar & Lifecycle Timeline Data (linked directly to CUSTOMS)
    const LUNAR_EVENTS = [
      { month: '30 Chạp – Mùng 7 Giêng', season: 'xuan', title: 'Tết Nguyên Đán cổ truyền', customId: 'tet-nguyen-dan', desc: 'Tất niên, Giao thừa, xông đất, chúc Tết, mừng tuổi đầu xuân.' },
      { month: 'Mùng 1 – Mùng 6 Giêng', season: 'xuan', title: 'Khai bút, Xin chữ & Mừng thọ', customId: 'khai-but-xin-chu', desc: 'Xin chữ thư pháp đầu xuân, lễ Mùng 3 Tết thầy và mừng thọ cao niên.' },
      { month: 'Tháng Giêng – Tháng Ba', season: 'xuan', title: 'Mùa Lễ hội Đình làng & Cầu Ngư', customId: 'le-hoi-dinh-lang', desc: 'Hội Lim, Chùa Hương, cúng đình Kỳ Yên và Lễ hội Cầu Ngư miền biển.' },
      { month: 'Mùng 3 Tháng Ba', season: 'xuan', title: 'Tết Hàn Thực', customId: 'tet-han-thuc', desc: 'Làm bánh trôi, bánh chay dâng cúng tổ tiên theo nếp bản địa Việt.' },
      { month: 'Mùng 10 Tháng Ba', season: 'xuan', title: 'Giỗ Tổ Hùng Vương', customId: 'tin-nguong-hung-vuong', desc: 'Hành hương Đền Hùng (Phú Thọ) — Di sản UNESCO ghi danh 06/12/2012.' },
      { month: 'Giữa Tháng 4 Dương lịch', season: 'ha', title: 'Tết Chôl Chnăm Thmây (Khmer)', customId: 'chol-chnam-thmay-khmer', desc: 'Đón năm mới Nam Bộ với nghi lễ đắp núi cát và tắm Phật tại chùa Khmer.' },
      { month: 'Mùng 5 Tháng Năm', season: 'ha', title: 'Tết Đoan Ngọ (Đoan Dương)', customId: 'tet-doan-ngo', desc: 'Ăn cơm rượu nếp, bánh gio "giết sâu bọ", cúng dưa hấu và hái lá mồng 5.' },
      { month: 'Rằm Tháng Tám', season: 'thu', title: 'Tết Trung Thu', customId: 'tet-trung-thu', desc: 'Tết Đoàn viên, bày mâm cỗ trông trăng, rước đèn ông sao và múa lân.' },
      { month: 'Rằm Tháng Mười', season: 'dong', title: 'Tết Hạ Nguyên & Lễ Cơm mới', customId: 'tet-ha-nguyen-com-moi', desc: 'Dâng cơm gạo nếp mới thu hoạch tạ ơn đất trời và tổ tiên.' },
      { month: '23 Tháng Chạp', season: 'dong', title: 'Lễ cúng Ông Công Ông Táo', customId: 'ong-cong-ong-tao', desc: 'Tiễn Táo Quân về trời, dọn dẹp bếp núc và phóng sinh cá chép.' },
      { month: 'Tháng Chạp – Tháng Hai', season: 'dong', title: 'Lễ Cấp sắc (Người Dao)', customId: 'le-cap-sac-nguoi-dao', desc: 'Nghi lễ trưởng thành 3–7–12 đèn vào mùa nông nhàn — Di sản Quốc gia.' },
      { month: '1 tháng & 1 tuổi', season: 'vong-doi', title: 'Lễ Đầy tháng & Thôi nôi', customId: 'sinh-con-day-thang-thoi-noi', desc: 'Cúng 12 Bà Mụ, lễ khai hoa và nghi thức bốc đồ thử nghề đầu đời.' },
      { month: 'Ngày lành tháng tốt', season: 'vong-doi', title: 'Dạm ngõ – Ăn hỏi – Rước dâu', customId: 'cuoi-hoi-truyen-thong', desc: 'Từ mô hình Lục lễ đến nghi thức hôn nhân hiện đại hài hòa âm dương.' },
      { month: '70 – 80 – 90 – 100 tuổi', season: 'vong-doi', title: 'Lễ Mừng thọ & Lên lão', customId: 'tuc-mung-tho', desc: 'Tôn vinh đạo hiếu và truyền thống kính lão đắc thọ.' },
      { month: 'Kỵ nhật hằng năm', season: 'vong-doi', title: 'Tang lễ & Ngày Giỗ', customId: 'nghi-le-tang-ma', desc: 'Nghi lễ tiễn biệt trang nghiêm, cúng tuần 49–100 ngày, Tiểu tường và Đại tường.' }
    ,
      { month: 'Mùng 1 – 15 Tháng Giêng', season: 'xuan', title: 'Lễ hội Gầu Tào (Người Mông)', customId: 'le-hoi-gau-tao-nguoi-mong', desc: 'Dựng cây nêu cầu phúc đầu xuân, múa khèn Mông và ném pao vùng cao Tây Bắc.' },
      { month: 'Rằm Tháng Giêng (15/1)', season: 'xuan', title: 'Tết Nguyên Tiêu (Thượng Nguyên)', customId: 'tet-nguyen-tieu', desc: 'Đêm trăng tròn đầu năm, cúng gia tiên, đi chùa cầu an và hội hoa đăng.' },
      { month: 'Đầu Tháng Ba (4–5/4 DL)', season: 'xuan', title: 'Tết Thanh Minh & Tảo mộ', customId: 'tet-thanh-minh', desc: 'Chăm sóc, đắp đất phần mộ tổ tiên và du xuân đạp thanh cuối xuân.' },
      { month: 'Mùa Xuân & Lễ Bản Mường', season: 'xuan', title: 'Nghệ thuật Xòe Thái & Xên Bản', customId: 'nghe-thuat-xoe-thai', desc: 'Nghi lễ cúng bản mường và vòng Xòe đoàn kết (UNESCO 2021) vùng Tây Bắc.' },
      { month: 'Rằm Tháng Bảy (15/7)', season: 'thu', title: 'Lễ Vu Lan & Xá tội vong nhân', customId: 'le-vu-lan-ram-thang-bay', desc: 'Mùa báo hiếu sinh thành, nghi thức Bông hồng cài áo và lễ cúng thí thực.' },
      { month: '1/7 Lịch Chăm (Tháng 9–10 DL)', season: 'thu', title: 'Lễ hội Katê (Người Chăm)', customId: 'le-hoi-kate-nguoi-cham', desc: 'Rước y trang, mở cửa tháp cổ Pô Klong Garai – Pô Sah Inư tưởng nhớ thần linh và tổ tiên.' },
      {"month": "Mùng 1 – Mùng 5 Giêng", "season": "xuan", "title": "Hát Xoan Phú Thọ khai xuân cửa đình", "customId": "hat-xoan-phu-tho", "desc": "4 phường Xoan gốc hát thờ cầu phúc tại đình, miếu vùng Đất Tổ.", "quickPrep": "Hương hoa, trầu cau, bánh chưng dâng đình"},
      {"month": "Mùng 4 – Rằm tháng Giêng", "season": "xuan", "title": "Lễ hội Lồng Tồng (Xuống đồng)", "customId": "le-hoi-long-tong-tay-nung", "desc": "Nghi thức cày tịch điền, dâng mâm tồng và hội tung còn của người Tày – Nùng.", "quickPrep": "Mâm tồng xôi ngũ sắc, bánh chưng gù, quả còn"},
      {"month": "Mùng 10 Tháng Giêng", "season": "xuan", "title": "Ngày vía Thần Tài & lễ Kỳ Yên đầu năm", "customId": "tho-thanh-hoang-ong-dia-than-tai", "desc": "Cúng Thần Tài – Ông Địa cầu mưu sinh hanh thông và lễ Kỳ Yên đình làng.", "quickPrep": "Hoa cúc vạn thọ, trái cây tươi, 5 chén nước sạch"},
      {"month": "13 Tháng Giêng", "season": "xuan", "title": "Hội Lim & hát canh Quan họ Bắc Ninh", "customId": "quan-ho-bac-ninh", "desc": "Giao lưu hát đối đáp giữa các làng Quan họ kết chạ vùng Kinh Bắc.", "quickPrep": "Trầu têm cánh phượng, trà sen mời bạn chạ"},
      {"month": "Tháng 2 – Tháng 3 Dương lịch", "season": "xuan", "title": "Lễ Cúng Bến nước Ê Đê & Lễ Bỏ mả Pơ thi", "customId": "le-cung-ben-nuoc-e-de", "desc": "Mùa lễ hội nông nhàn Tây Nguyên tri ân nguồn nước và tiễn biệt linh hồn.", "quickPrep": "Máng tre mới, ché rượu cần, quả bầu lấy nước"},
      {"month": "12 Tháng Tám (và theo từng nghề)", "season": "thu", "title": "Giỗ Tổ nghề truyền thống & Sân khấu", "customId": "gio-to-nghe-truyen-thong", "desc": "Tri ân các vị Tiên sư khai sáng làng nghề thủ công và nghệ thuật dân tộc.", "quickPrep": "Sản phẩm tiêu biểu của nghề, hương hoa, trầu cau"},
      {"month": "Rằm Tháng Mười", "season": "dong", "title": "Lễ hội Ok Om Bok (Cúng Trăng & Đua ghe Ngo)", "customId": "le-hoi-ok-om-bok-khmer", "desc": "Đêm cúng Trăng, nghi thức đút cốm dẹp và giải đua ghe Ngo của người Khmer Nam Bộ.", "quickPrep": "Cốm dẹp trộn dừa, chuối, khoai, đèn nước Lôiprotip"},
      {"month": "Trung tuần Tháng Chạp (trước 23/12)", "season": "dong", "title": "Lễ Tạ đất cuối năm (Tạ Thổ Công)", "customId": "le-ta-dat-cuoi-nam", "desc": "Tri ân Thổ Công, Long Mạch đã che chở gia đạo suốt một năm trước khi tiễn Ông Táo.", "quickPrep": "Gà trống luộc, xôi gấc, trầu cau, gạo muối, hoa cúc vàng"},
      {"month": "23 – 30 Tháng Chạp", "season": "dong", "title": "Chợ phiên & Chợ Tết cổ truyền", "customId": "cho-phien-cho-tet", "desc": "Không gian mua sắm lá dong, hoa đào, mai vàng và gặp gỡ cuối năm.", "quickPrep": "Lá dong, gạo nếp, cành đào/mai, mâm ngũ quả"}
    ];

    const EVENT_QUICK_PREP = {
  "tet-nguyen-dan": "Bánh chưng/bánh tét, mâm ngũ quả, hoa đào/mai, trầu cau, hương đèn",
  "khai-but-xin-chu": "Giấy điều, bút mực, tâm thế trang nghiêm cầu hiếu học",
  "le-hoi-dinh-lang": "Hương hoa, trầu cau, oản quả dâng Thành hoàng làng",
  "tet-han-thuc": "Bánh trôi nước, bánh chay đậu xanh, hương hoa bưởi",
  "tet-thanh-minh": "Hương đèn, hoa cúc vàng, trầu rượu, dụng cụ phát quang phần mộ",
  "tin-nguong-hung-vuong": "Bánh chưng, bánh giầy, hương hoa hướng về cội nguồn",
  "tet-doan-ngo": "Cơm rượu nếp cẩm, vải thiều, mận, bánh ú tro",
  "le-vu-lan-ram-thang-bay": "Mâm cơm thanh tịnh, hoa tươi, đèn hoa đăng báo hiếu",
  "tet-trung-thu": "Bánh nướng, bánh dẻo, bưởi, hồng, cốm, đèn ông sao",
  "tet-ha-nguyen-com-moi": "Cốm mới gói lá sen, bát cơm gạo mới, chuối tiêu",
  "ong-cong-ong-tao": "3 cá chép vàng phóng sinh, xôi gấc, mũ áo lễ, trầu cau",
  "tet-nguyen-tieu": "Hương hoa, chè trôi nước (bánh trôi), mâm lễ chay thanh tịnh",
  "tho-cung-to-tien": "Hương đèn, trà nóng, trầu cau, mâm cơm giản dị đúng sở thích người mất",
  "sinh-con-day-thang-thoi-noi": "12 chén chè, 12 đĩa xôi gấc, 1 tô chè lớn, hoa tươi",
  "cuoi-hoi-truyen-thong": "Tráp trầu cau, bánh cốm/phu thê, chè sen, rượu lễ",
  "dong-tho-nhap-trach": "Hương hoa, ngũ quả, trầu cau, bếp lửa hoặc ấm nước đun sôi",
  "le-ta-dat-cuoi-nam": "Gà trống luộc ngậm hoa hồng, xôi gấc, trầu cau, gạo muối, hoa cúc vàng"
};

    // =========================================================================
    // 4. APP STATE (Citations DEFAULT HIDDEN = false)
    // =========================================================================

    const HISTORICAL_ERAS = [
      {
        id: 'van-lang',
        title: 'Văn Lang – Âu Lạc & Cội nguồn Đông Sơn',
        period: 'Trước Công nguyên – Thế kỷ X',
        badge: 'Cội nguồn',
        color: '#9E3A2A',
        summary: 'Tầng văn hóa bản địa sâu nhất của cư dân lúa nước sông Hồng và các tộc người cổ: thờ cúng Tổ tiên, Hùng Vương, trống đồng Đông Sơn, bánh chưng bánh giầy, tục ăn trầu – nhuộm răng đen và huyền tích Thánh Gióng.'
      },
      {
        id: 'ly-tran',
        title: 'Đại Việt thời Lý – Trần',
        period: 'Thế kỷ XI – XIV',
        badge: 'Lý – Trần',
        color: '#2D6A4F',
        summary: 'Thời kỳ phục hưng văn hóa dân tộc rực rỡ: định hình đình làng, lễ hội Đền Trần khai ấn, Chèo cổ, múa rối nước (bia Sùng Thiện Diên Linh 1121), hát cửa đình (Hát Xoan, Ca trù) và các hội vật – kéo co đầu xuân.'
      },
      {
        id: 'le-nguyen',
        title: 'Lê Sơ – Trịnh Nguyễn & Mở cõi phương Nam',
        period: 'Thế kỷ XV – XIX',
        badge: 'Lê – Nguyễn',
        color: '#B07D2B',
        summary: 'Giai đoạn chuẩn hóa lễ nghi gia tộc (cưới hỏi, tang ma, mừng thọ), hưng thịnh các làng nghề (Bát Tràng, Đông Hồ, Gốm Chu Đậu, Tương Bần, Mây tre Phú Vinh, Nón Huế), Nhã nhạc cung đình, Hát Tuồng, Bài Chòi, Lễ hội Chùa Hương và văn hóa mở cõi phương Nam.'
      },
      {
        id: 'can-dai',
        title: 'Giao thoa Cận đại & Đô thị mới',
        period: 'Cuối thế kỷ XIX – Thế kỷ XX',
        badge: 'Cận đại',
        color: '#6B4E71',
        summary: 'Lớp cắt văn hóa giao thoa Đông – Tây và đời sống đô thị – thương hồ: sân khấu Cải lương Nam Bộ (1919), Hát Xẩm phố cổ, Văn hóa Phở, Bún bò Huế, Cà phê vợt Sài Gòn, Áo dài ngũ thân – cách tân và Chợ nổi miền Tây.'
      },
      {
        id: 'duong-dai',
        title: 'Di sản UNESCO & Sắc màu 54 Dân tộc',
        period: 'Thế kỷ XX – Nay',
        badge: 'Di sản & 54 Dân tộc',
        color: '#3B6E8C',
        summary: 'Sự hội tụ bản sắc 54 dân tộc anh em (Tây Nguyên, Tây Bắc, Khmer, Chăm, Hà Nhì, Xơ Đăng, Dao, Mông) cùng hành trình bảo tồn, ghi danh Di sản văn hóa phi vật thể quốc gia và UNESCO trong đời sống đương đại.'
      }
    ];

    const CUSTOM_ERA_MAP = {
      'nghe-det-lua-van-phuc': 'ly-tran',
      'nghe-duc-dong-dai-bai': 'ly-tran',
      'nghe-giay-do-buoi': 'ly-tran',
      'nghe-son-mai-ha-thai': 'le-nguyen',
      'nghe-non-la-bai-tho-hue': 'can-dai',
      'nghe-nuoc-mam-phu-quoc': 'le-nguyen',
      'nghe-det-chieu-coi-dinh-yen': 'le-nguyen',
      'tuc-khai-truong-mo-hang': 'can-dai',
      'tuc-cai-tang-sang-cat': 'le-nguyen',
      'tuc-le-truong-thanh-nhap-lang': 'le-nguyen',
      'tuc-dat-ten-tranh-huy': 'le-nguyen',
      'tuc-giai-han-cau-an-dau-nam': 'ly-tran',
      // Văn Lang – Âu Lạc (13)
      'tho-cung-to-tien': 'van-lang',
      'tin-nguong-hung-vuong': 'van-lang',
      'tet-nguyen-dan': 'van-lang',
      'tet-ha-nguyen-com-moi': 'van-lang',
      'van-hoa-trau-cau-giao-tiep': 'van-lang',
      'tuc-nhuom-rang-den': 'van-lang',
      'hat-xoan-phu-tho': 'van-lang',
      'le-hoi-giong-phu-dong': 'van-lang',
      'cong-chieng-tay-nguyen': 'van-lang',
      'nghe-gom-bau-truc-cham': 'van-lang',
      'le-cung-ben-nuoc-e-de': 'van-lang',
      'le-bo-ma-po-thi-gia-rai-ba-na': 'van-lang',
      'le-mung-lua-moi-xo-dang': 'van-lang',
      // Lý – Trần (13)
      'mua-roi-nuoc-bac-bo': 'ly-tran',
      'ca-tru-hat-a-dao': 'ly-tran',
      'le-hoi-dinh-lang': 'ly-tran',
      'tho-thanh-hoang-ong-dia-than-tai': 'ly-tran',
      'tet-nguyen-tieu': 'ly-tran',
      'tet-han-thuc': 'ly-tran',
      'tet-doan-ngo': 'ly-tran',
      'le-vu-lan-ram-thang-bay': 'ly-tran',
      'tet-trung-thu': 'ly-tran',
      'tet-thanh-minh': 'ly-tran',
      'tuc-ket-cha-lang-xa': 'ly-tran',
      'quan-ho-bac-ninh': 'ly-tran',
      'thuc-hanh-then-tay-nung-thai': 'ly-tran',
      // Lê Sơ – Nguyễn (22)
      'tin-nguong-tho-mau': 'le-nguyen',
      'ong-cong-ong-tao': 'le-nguyen',
      'tuc-xong-dat-mung-tuoi': 'le-nguyen',
      'le-ta-dat-cuoi-nam': 'le-nguyen',
      'cuoi-hoi-truyen-thong': 'le-nguyen',
      'sinh-con-day-thang-thoi-noi': 'le-nguyen',
      'tuc-mung-tho': 'le-nguyen',
      'nghi-le-tang-ma': 'le-nguyen',
      'dong-tho-nhap-trach': 'le-nguyen',
      'khai-but-xin-chu': 'le-nguyen',
      'mam-co-truyen-thong': 'le-nguyen',
      'gio-to-nghe-truyen-thong': 'le-nguyen',
      'nghe-thuat-uong-tra-viet': 'le-nguyen',
      'cho-phien-cho-tet': 'le-nguyen',
      'tranh-dan-gian-dong-ho': 'le-nguyen',
      'nghe-gom-bat-trang': 'le-nguyen',
      'nha-nhac-cung-dinh-hue': 'le-nguyen',
      'ca-hue-song-huong': 'le-nguyen',
      'hoi-bai-choi-trung-bo': 'le-nguyen',
      'le-hoi-cau-ngu-ca-ong': 'le-nguyen',
      'le-khao-le-the-linh-hoang-sa': 'le-nguyen',
      'le-hoi-ba-chua-xu-nui-sam': 'le-nguyen',
      // Cận – Hiện đại & Di sản 54 dân tộc (12)
      'don-ca-tai-tu-nam-bo': 'duong-dai',
      'le-cung-ong-ba-nam-bo': 'duong-dai',
      'le-cap-sac-nguoi-dao': 'duong-dai',
      'chol-chnam-thmay-khmer': 'duong-dai',
      'le-hoi-ok-om-bok-khmer': 'duong-dai',
      'le-hoi-kate-nguoi-cham': 'duong-dai',
      'nghe-thuat-xoe-thai': 'duong-dai',
      'le-hoi-gau-tao-nguoi-mong': 'duong-dai',
      'le-hoi-long-tong-tay-nung': 'duong-dai',
      'tet-khu-cu-te-ha-nhi': 'duong-dai',
      'le-hoi-dua-voi-buon-don': 'duong-dai',
      'le-hoi-cho-tinh-khau-vai': 'duong-dai',
      'trong-dong-dong-son': 'van-lang',
      'banh-chung-banh-day-truyen-thuyet': 'van-lang',
      'keo-co-truyen-thong': 'ly-tran',
      'dau-vat-hoi-xuan': 'ly-tran',
      'danh-du-hoi-xuan': 'ly-tran',
      'nha-go-ba-gian-nha-ruong': 'le-nguyen',
      'dan-bau-nhac-cu-dan-toc': 'le-nguyen',
      'mua-lan-su-rong': 'le-nguyen',
      'o-an-quan-tro-choi': 'le-nguyen',
      'ao-dai-ngu-than-trang-phuc': 'can-dai',
      'cho-noi-mien-tay': 'can-dai',
      'ruou-can-tay-nguyen': 'duong-dai',
      'cheo-co-dong-bang-bac-bo': 'ly-tran',
      'gom-chu-dau-hai-duong': 'le-nguyen',
      'nghe-dan-may-tre-phu-vinh': 'le-nguyen',
      'lang-huong-thuy-xuan-hue': 'le-nguyen',
      'nghe-lam-muoi-sa-huynh': 'le-nguyen',
      'com-lang-vong-ha-noi': 'le-nguyen',
      'nghe-dong-xuong-ghe-long-hau': 'can-dai',
      'van-hoa-pho-viet-nam': 'can-dai',
      'ca-phe-vot-sai-gon': 'can-dai',
      'mua-sap-tay-bac': 'duong-dai',
      'hat-vi-giam-nghe-tinh': 'duong-dai',
      'det-tho-cam-vung-cao': 'duong-dai',
      'le-hoi-den-tran-khai-an': 'ly-tran',
      'hat-tuong-co-truyen': 'le-nguyen',
      'nghe-lam-tuong-ban-hung-yen': 'le-nguyen',
      'le-hoi-chua-huong': 'le-nguyen',
      'hat-xam-pho-co': 'can-dai',
      'nghe-thuat-cai-luong-nam-bo': 'can-dai',
      'van-hoa-bun-bo-hue': 'can-dai',
      'le-hoi-dua-ghe-ngo-khmer': 'duong-dai',
      'le-cung-giao-thua': 'van-lang',
      'tuc-cung-ram-mung-mot': 'van-lang',
      'tuc-hai-loc-dau-xuan': 'ly-tran',
      'le-hoi-yen-tu-quang-ninh': 'ly-tran',
      'mua-roi-can-dan-gian': 'ly-tran',
      'le-hoi-phu-day-nam-dinh': 'le-nguyen',
      'tuc-lai-mat-sau-cuoi': 'le-nguyen',
      'tuc-nhap-hoc-le-khai-tam': 'le-nguyen',
      'tuc-thuong-luong-mung-nha-moi': 'le-nguyen',
      'nghe-cham-bac-dong-xam': 'le-nguyen',
      'nghe-non-ngua-phu-gia': 'le-nguyen',
      'ho-khoan-le-thuy': 'le-nguyen',
      'le-hoi-nghinh-ong-can-gio': 'can-dai',
      'van-hoa-banh-mi-viet-nam': 'can-dai',
      'van-hoa-com-tam-sai-gon': 'can-dai',
      'nghe-banh-tet-tra-cuon': 'can-dai'
    };

    const state = {
      activeTab: 'explore',
      selectedCustomId: 'tho-cung-to-tien',
      searchQuery: '',
      selectedCategory: 'all',
      quickFilter: 'all',
      mapExpanded: false,
      selectedRegionTab: 'bac',
      compareRegions: false,
      selectedEraFilter: 'all',
      selectedSourceGroup: 'all',
      selectedMapRegion: 'all',
      selectedMapHeritage: 'all',
      mapAdminMode: 'compare',
      zenMode: false,
      ttsAutoPlay: false,
      ttsProvider: (function(){ try { const p = localStorage.getItem('nepviet_tts_provider') || 'auto'; return p === 'azure' ? 'google-chirp3' : p; } catch(_) { return 'auto'; } })(),
      ttsSleepMins: 0,
      prayerProfile: (function(){ try { return JSON.parse(localStorage.getItem('nepviet_prayer_profile') || '{}'); } catch(_) { return {}; } })(),
      selectedHubId: 'phu-tho',
      selectedSeason: 'all',
      actionSheetOpen: false,
      showCitations: false, // STRICTLY DEFAULT HIDDEN per user request
      darkMode: false,
      sepiaMode: false,
      savedSubTab: 'bookmarks',
      lunarLookupIso: '',
      lunarConvDir: 's2l',
      lunarConvOpen: false,
      blocOffsetDays: 0,
      lunarRevDay: (new Date()).getDate(),
      lunarRevMonth: (new Date()).getMonth() + 1,
      lunarRevYear: (new Date()).getFullYear(),
      lunarRevLeap: false,
      calYear: (new Date()).getFullYear(),
      calMonth: (new Date()).getMonth() + 1,
      calSelectedIso: '',
      familyEvents: (function(){ try { return JSON.parse(localStorage.getItem('nepviet_family_events') || '[]'); } catch(_) { return []; } })(),
      readIds: (function(){ try { const raw = localStorage.getItem('nepviet_read_ids'); if (!raw) return []; const a = JSON.parse(raw); return Array.isArray(a) ? a : []; } catch(_) { return []; } })(),
      showThumbnails: (function(){ try { const v = localStorage.getItem('nepviet_thumbs'); return v === null ? true : v === '1'; } catch(_) { return true; } })(),
      fontFamily: 'sans',
      ttsEngine: 'vieneu',
      vieneuEndpoint: 'https://vieneu-proxy.lolwildriftthail.workers.dev',
      vieneuVoice: 'vi-VN-Chirp3-HD-Achernar',
      vieneuApiKey: '',
      fontSize: 'md',
      readWidth: 'md',
      lineHeight: 'md',
      savedIds: [],
      settingsOpen: false
    };

    // Safely load saved bookmarks & appearance (keeping showCitations default false on first load)
    try {
      const savedRaw = localStorage.getItem('nepviet_saved');
      if (savedRaw) {
        const parsed = JSON.parse(savedRaw);
        if (Array.isArray(parsed)) state.savedIds = parsed;
      }
      const themeRaw = localStorage.getItem('nepviet_dark');
      if (themeRaw === 'true') state.darkMode = true;
      const sepiaRaw = localStorage.getItem('nepviet_sepia');
      if (sepiaRaw === 'true' && !state.darkMode) state.sepiaMode = true;
      const famRaw = localStorage.getItem('nepviet_font_family');
      if (['sans', 'serif'].includes(famRaw)) state.fontFamily = famRaw;
      const engRaw = localStorage.getItem('nepviet_tts_engine');
      if (['vieneu', 'browser'].includes(engRaw)) state.ttsEngine = engRaw;
      const epRaw = localStorage.getItem('nepviet_vieneu_endpoint');
      if (epRaw && epRaw.startsWith('https://') && epRaw !== 'https://api.vieneu.io/api/v1/free/audio/speech' && !epRaw.includes('<your-subdomain>')) state.vieneuEndpoint = epRaw;
      const vRaw = localStorage.getItem('nepviet_vieneu_voice');
      if (vRaw) state.vieneuVoice = vRaw;
      const keyRaw = localStorage.getItem('nepviet_vieneu_key');
      if (keyRaw) state.vieneuApiKey = keyRaw;
      const fontRaw = localStorage.getItem('nepviet_font');
      if (['sm', 'md', 'lg'].includes(fontRaw)) state.fontSize = fontRaw;
      const wRaw = localStorage.getItem('nepviet_read_width');
      if (['sm', 'md', 'lg'].includes(wRaw)) state.readWidth = wRaw;
      const lhRaw = localStorage.getItem('nepviet_line_height');
      if (['sm', 'md', 'lg'].includes(lhRaw)) state.lineHeight = lhRaw;
    } catch (e) {
      // Sandbox storage fallback
    }

    // Migrate legacy custom IDs so returning users keep bookmarks, read progress, and family notes
    const LEGACY_CUSTOM_ID_MAP = {
      'tet-thuong-nguyen-cung-sao': 'le-ta-dat-cuoi-nam'
    };
    const migrateCustomId = (id) => LEGACY_CUSTOM_ID_MAP[id] || id;
    state.readIds = Array.from(new Set(state.readIds.map(migrateCustomId)));
    state.savedIds = Array.from(new Set(state.savedIds.map(migrateCustomId)));
    if (Array.isArray(state.familyEvents)) {
      state.familyEvents = state.familyEvents.map(ev =>
        ev && ev.customId && LEGACY_CUSTOM_ID_MAP[ev.customId]
          ? { ...ev, customId: LEGACY_CUSTOM_ID_MAP[ev.customId] }
          : ev
      );
    }

    function persistState() {
      try {
        localStorage.setItem('nepviet_saved', JSON.stringify(state.savedIds));
        localStorage.setItem('nepviet_dark', String(state.darkMode));
        localStorage.setItem('nepviet_sepia', String(state.sepiaMode));
        localStorage.setItem('nepviet_font_family', state.fontFamily);
        localStorage.setItem('nepviet_tts_engine', state.ttsEngine);
        localStorage.setItem('nepviet_vieneu_endpoint', state.vieneuEndpoint);
        localStorage.setItem('nepviet_vieneu_voice', state.vieneuVoice);
        localStorage.setItem('nepviet_vieneu_key', state.vieneuApiKey);
        localStorage.setItem('nepviet_font', state.fontSize);
        localStorage.setItem('nepviet_read_width', state.readWidth);
        localStorage.setItem('nepviet_line_height', state.lineHeight);
      } catch (e) {}
    }

    // =========================================================================
    // 5. DOM REFERENCES & HELPERS
    // =========================================================================
    const sidebarTitleEl = document.getElementById('sidebar-title');
    const sidebarCountEl = document.getElementById('sidebar-count');
    const searchWrapEl = document.getElementById('search-wrap');
    const searchInputEl = document.getElementById('search-input');
    const searchClearEl = document.getElementById('search-clear');
    const categoryPillsEl = document.getElementById('category-pills');
    const sidebarContentEl = document.getElementById('sidebar-content');
    const detailNavTitleEl = document.getElementById('detail-nav-title');
    const detailBodyEl = document.getElementById('detail-body');
    const toggleCitationsNavEl = document.getElementById('toggle-citations-nav');
    const toggleCitationsSheetEl = document.getElementById('toggle-citations-sheet');
    const toggleDarkSheetEl = document.getElementById('toggle-dark-sheet');
    const btnBookmarkEl = document.getElementById('btn-bookmark');
    const savedBadgeEl = document.getElementById('saved-badge');
    const settingsBackdropEl = document.getElementById('settings-backdrop');
    const toastEl = document.getElementById('ios-toast');

    let toastTimer = null;
    function showToast(msg) {
      toastEl.textContent = msg;
      toastEl.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
    }

    function getCategoryMeta(catId) {
      return CATEGORIES.find(c => c.id === catId) || CATEGORIES[0];
    }

    function safeCreateIcons() {
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        try { window.lucide.createIcons(); } catch (_) {}
      }
    }

    // P1: Accent-insensitive Vietnamese search, ranking, highlight & quick filters
    function normalizeVi(str) {
      return String(str || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[đĐ]/g, 'd')
        .toLowerCase();
    }

    function isUnescoCustom(item) {
      if (!item) return false;
      if (/unesco/i.test(item.subtitle || '') || /unesco/i.test(item.summary || '')) return true;
      return (item.references || []).some(r => String(r.sourceId || '').startsWith('unesco-'));
    }

    function buildNormalizedWithMap(text) {
      const raw = String(text || '');
      let norm = '';
      const rawIndices = [];
      for (let i = 0; i < raw.length; i++) {
        const ch = raw[i];
        const piece = normalizeVi(ch);
        for (let k = 0; k < piece.length; k++) {
          norm += piece[k];
          rawIndices.push(i);
        }
      }
      return { raw, norm, rawIndices };
    }

    function highlightMatchText(text, query) {
      const raw = String(text || '');
      const tokens = normalizeVi(query).trim().split(/\s+/).filter(t => t.length >= 2);
      if (!tokens.length) return escapeHtml(raw);
      const { norm, rawIndices } = buildNormalizedWithMap(raw);
      const ranges = [];
      for (const tok of tokens) {
        let from = 0;
        while (from < norm.length) {
          const hit = norm.indexOf(tok, from);
          if (hit === -1) break;
          const start = rawIndices[hit];
          const end = rawIndices[Math.min(rawIndices.length - 1, hit + tok.length - 1)] + 1;
          ranges.push([start, end]);
          from = hit + tok.length;
        }
      }
      if (!ranges.length) return escapeHtml(raw);
      ranges.sort((a, b) => a[0] - b[0]);
      const merged = [ranges[0]];
      for (let i = 1; i < ranges.length; i++) {
        const prev = merged[merged.length - 1];
        if (ranges[i][0] <= prev[1]) prev[1] = Math.max(prev[1], ranges[i][1]);
        else merged.push(ranges[i]);
      }
      let out = '';
      let cursor = 0;
      for (const [s, e] of merged) {
        out += escapeHtml(raw.slice(cursor, s));
        out += '<mark class="search-hl">' + escapeHtml(raw.slice(s, e)) + '</mark>';
        cursor = e;
      }
      out += escapeHtml(raw.slice(cursor));
      return out;
    }

    let _searchIndexCache = null;
    function getSearchIndex() {
      if (_searchIndexCache) return _searchIndexCache;
      _searchIndexCache = new Map();
      for (const item of CUSTOMS) {
        const extra = (typeof CUSTOM_MONOGRAPH_EXTRAS !== 'undefined' && CUSTOM_MONOGRAPH_EXTRAS[item.id]) || null;
        const prayer = (typeof CUSTOM_PRAYERS !== 'undefined' && CUSTOM_PRAYERS[item.id]) || null;
        const secTexts = (item.sections || []).flatMap(s => [s.heading, ...(s.paragraphs || []).map(p => p.text)]);
        const offeringTexts = [
          ...(item.offerings || []),
          ...((extra && extra.offerings) || []).map(o => (o.item || '') + ' ' + (o.meaning || ''))
        ];
        const etiqTexts = [
          ...(Array.isArray(item.etiquette) ? item.etiquette : []),
          extra && extra.etiquette ? [extra.etiquette.shouldDo, extra.etiquette.avoid, extra.etiquette.superstitionNote].join(' ') : ''
        ];
        const refTexts = (item.references || []).map(r => (SOURCES[r.sourceId] ? SOURCES[r.sourceId].shortTitle + ' ' + SOURCES[r.sourceId].author : '') + ' ' + (r.detail || ''));
        const metaText = [item.lunarTime || '', ...(item.tags || []), ...offeringTexts].join(' ');
        const bodyPassages = [
          item.summary || '',
          ...offeringTexts,
          ...etiqTexts,
          item.regional ? item.regional.bac : '',
          item.regional ? item.regional.trung : '',
          item.regional ? item.regional.nam : '',
          item.pastVsPresent ? item.pastVsPresent.past + ' ' + item.pastVsPresent.present : '',
          item.myth ? (typeof item.myth === 'string' ? item.myth : (item.myth.claim + ' ' + item.myth.reality)) : '',
          ...secTexts,
          prayer ? (prayer.title + ' ' + prayer.text) : '',
          extra && extra.folkQuote ? extra.folkQuote.verse + ' ' + extra.folkQuote.note : '',
          ...((typeof FOLK_PROVERBS !== 'undefined' ? FOLK_PROVERBS : []).filter(p => p.customId === item.id).map(p => p.verse + ' ' + p.meaning))
        ].filter(Boolean);
        const bodyText = bodyPassages.concat(refTexts).join(' ');
        const entry = {
          title: normalizeVi(item.title),
          subtitle: normalizeVi(item.subtitle),
          meta: normalizeVi(metaText),
          body: normalizeVi(bodyText),
          passages: bodyPassages
        };
        entry.all = entry.title + ' ' + entry.subtitle + ' ' + entry.meta + ' ' + entry.body;
        _searchIndexCache.set(item.id, entry);
      }
      return _searchIndexCache;
    }

    function buildSearchSnippet(item, query) {
      const qNorm = normalizeVi(query).trim();
      const tokens = qNorm.split(/\s+/).filter(t => t.length >= 2);
      if (!tokens.length) return '';
      const entry = getSearchIndex().get(item.id);
      if (!entry) return '';
      // Skip snippet if every token already appears in title
      if (tokens.every(t => entry.title.includes(t))) return '';
      for (const passage of entry.passages) {
        const pNorm = normalizeVi(passage);
        const firstIdx = pNorm.indexOf(tokens[0]);
        if (firstIdx !== -1) {
          const start = Math.max(0, firstIdx - 28);
          const end = Math.min(passage.length, firstIdx + 76);
          const prefix = start > 0 ? '…' : '';
          const suffix = end < passage.length ? '…' : '';
          return prefix + highlightMatchText(passage.slice(start, end).trim(), query) + suffix;
        }
      }
      return '';
    }

    function matchesQuickFilter(item) {
      const qf = state.quickFilter || 'all';
      if (qf === 'all') return true;
      if (qf === 'unesco') return isUnescoCustom(item);
      if (qf === 'prayer') return Boolean(typeof CUSTOM_PRAYERS !== 'undefined' && CUSTOM_PRAYERS[item.id]);
      if (qf === 'checklist') return Boolean(typeof RITUAL_CHECKLISTS !== 'undefined' && RITUAL_CHECKLISTS[item.id]);
      if (qf === 'unread') return !state.readIds.includes(item.id);
      return true;
    }

    function getFilteredCustoms() {
      const qNorm = normalizeVi(state.searchQuery).trim();
      const tokens = qNorm ? qNorm.split(/\s+/).filter(Boolean) : [];
      const idxMap = tokens.length ? getSearchIndex() : null;
      const scored = [];
      for (const item of CUSTOMS) {
        if (state.activeTab === 'saved' && !state.savedIds.includes(item.id)) continue;
        if (state.activeTab === 'explore' && state.selectedCategory !== 'all' && item.category !== state.selectedCategory) continue;
        if (state.activeTab === 'explore' && !matchesQuickFilter(item)) continue;
        if (!tokens.length) {
          scored.push({ item, score: 0 });
          continue;
        }
        const entry = idxMap.get(item.id);
        if (!entry || !tokens.every(tok => entry.all.includes(tok))) continue;
        let score = 0;
        if (entry.title.includes(qNorm)) score += 100;
        for (const tok of tokens) {
          if (entry.title.includes(tok)) score += 30;
          else if (entry.subtitle.includes(tok)) score += 15;
          else if (entry.meta.includes(tok)) score += 8;
          else score += 3;
        }
        scored.push({ item, score });
      }
      if (tokens.length) scored.sort((a, b) => b.score - a.score);
      return scored.map(x => x.item);
    }


    // =========================================================================
    // ĐỢT 11: LỊCH ÂM-DƯƠNG VIỆT NAM (HỒ NGỌC ĐỨC, UTC+7), SỔ TAY GIA ĐÌNH & HỘ CHIẾU DI SẢN
    // =========================================================================
    const VNLunar = (function () {
      const PI = Math.PI;
      const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
      const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
      const INT = (d) => Math.floor(d);

      function jdFromDate(dd, mm, yy) {
        const a = INT((14 - mm) / 12);
        const y = yy + 4800 - a;
        const m = mm + 12 * a - 3;
        let jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
        if (jd < 2299161) {
          jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
        }
        return jd;
      }

      function jdToDate(jd) {
        let a, b, c;
        if (jd > 2299160) {
          a = jd + 32044;
          b = INT((4 * a + 3) / 146097);
          c = a - INT((b * 146097) / 4);
        } else {
          b = 0;
          c = jd + 32082;
        }
        const d = INT((4 * c + 3) / 1461);
        const e = c - INT((1461 * d) / 4);
        const m = INT((5 * e + 2) / 153);
        const day = e - INT((153 * m + 2) / 5) + 1;
        const month = m + 3 - 12 * INT(m / 10);
        const year = b * 100 + d - 4800 + INT(m / 10);
        return [day, month, year];
      }

      function newMoon(k) {
        const T = k / 1236.85;
        const T2 = T * T;
        const T3 = T2 * T;
        const dr = PI / 180;
        let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
        Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
        const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
        const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
        const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
        let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
        C1 -= 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
        C1 -= 0.0004 * Math.sin(dr * 3 * Mpr);
        C1 += 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
        C1 -= 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
        C1 -= 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
        C1 += 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
        let deltat;
        if (T < -11) deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
        else deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
        return Jd1 + C1 - deltat;
      }

      function getNewMoonDay(k, tz) {
        return INT(newMoon(k) + 0.5 + tz / 24);
      }

      function sunLongitude(jdn) {
        const T = (jdn - 2451545.0) / 36525;
        const T2 = T * T;
        const dr = PI / 180;
        const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
        const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
        let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
        DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
        let L = (L0 + DL) * dr;
        L = L - PI * 2 * INT(L / (PI * 2));
        return L;
      }

      function getSunLongitude(dayNumber, tz) {
        return INT((sunLongitude(dayNumber - 0.5 - tz / 24) / PI) * 6);
      }

      function getLunarMonth11(yy, tz) {
        const off = jdFromDate(31, 12, yy) - 2415021;
        const k = INT(off / 29.530588853);
        let nm = getNewMoonDay(k, tz);
        if (getSunLongitude(nm, tz) >= 9) nm = getNewMoonDay(k - 1, tz);
        return nm;
      }

      function getLeapMonthOffset(a11, tz) {
        const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
        let last = 0, i = 1;
        let arc = getSunLongitude(getNewMoonDay(k + i, tz), tz);
        do {
          last = arc;
          i++;
          arc = getSunLongitude(getNewMoonDay(k + i, tz), tz);
        } while (arc !== last && i < 14);
        return i - 1;
      }

      function convertSolar2Lunar(dd, mm, yy, tz = 7) {
        const dayNumber = jdFromDate(dd, mm, yy);
        const k = INT((dayNumber - 2415021.076998695) / 29.530588853);
        let monthStart = getNewMoonDay(k + 1, tz);
        if (monthStart > dayNumber) monthStart = getNewMoonDay(k, tz);
        let a11 = getLunarMonth11(yy, tz);
        let b11 = a11;
        let lunarYear;
        if (a11 >= monthStart) {
          lunarYear = yy;
          a11 = getLunarMonth11(yy - 1, tz);
        } else {
          lunarYear = yy + 1;
          b11 = getLunarMonth11(yy + 1, tz);
        }
        const lunarDay = dayNumber - monthStart + 1;
        const diff = INT((monthStart - a11) / 29);
        let lunarLeap = 0;
        let lunarMonth = diff + 11;
        if (b11 - a11 > 365) {
          const leapMonthDiff = getLeapMonthOffset(a11, tz);
          if (diff >= leapMonthDiff) {
            lunarMonth = diff + 10;
            if (diff === leapMonthDiff) lunarLeap = 1;
          }
        }
        if (lunarMonth > 12) lunarMonth -= 12;
        if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
        return { day: lunarDay, month: lunarMonth, year: lunarYear, leap: Boolean(lunarLeap), jd: dayNumber };
      }

      function convertLunar2Solar(lunarDay, lunarMonth, lunarYear, lunarLeap = 0, tz = 7) {
        let a11, b11;
        if (lunarMonth < 11) {
          a11 = getLunarMonth11(lunarYear - 1, tz);
          b11 = getLunarMonth11(lunarYear, tz);
        } else {
          a11 = getLunarMonth11(lunarYear, tz);
          b11 = getLunarMonth11(lunarYear + 1, tz);
        }
        const k = INT(0.5 + (a11 - 2415021.076998695) / 29.530588853);
        let off = lunarMonth - 11;
        if (off < 0) off += 12;
        if (b11 - a11 > 365) {
          const leapOff = getLeapMonthOffset(a11, tz);
          let leapMonth = leapOff - 2;
          if (leapMonth < 0) leapMonth += 12;
          if (lunarLeap && lunarMonth !== leapMonth) return null;
          if (lunarLeap || off >= leapOff) off += 1;
        }
        const monthStart = getNewMoonDay(k + off, tz);
        const [d, m, y] = jdToDate(monthStart + lunarDay - 1);
        return { day: d, month: m, year: y, jd: monthStart + lunarDay - 1 };
      }

      function getCanChiYear(yy) {
        return CAN[(yy + 6) % 10] + ' ' + CHI[(yy + 8) % 12];
      }

      function getCanChiDay(jd) {
        return CAN[(jd + 9) % 10] + ' ' + CHI[(jd + 1) % 12];
      }

      function nextOccurrenceOfLunar(lDay, lMonth, refDate = new Date()) {
        const tD = refDate.getDate(), tM = refDate.getMonth() + 1, tY = refDate.getFullYear();
        const todayJd = jdFromDate(tD, tM, tY);
        const curLunar = convertSolar2Lunar(tD, tM, tY, 7);
        for (const yr of [curLunar.year, curLunar.year + 1]) {
          const sol = convertLunar2Solar(lDay, lMonth, yr, 0, 7);
          if (sol && sol.jd >= todayJd) {
            return { solar: sol, daysLeft: sol.jd - todayJd, lunarYear: yr };
          }
        }
        return null;
      }

      const FIXED_FESTIVALS = [
        { name: 'Tết Nguyên Đán (Mùng 1)', lDay: 1, lMonth: 1, customId: 'tet-nguyen-dan' },
        { name: 'Hội Gióng Đền Sóc (6/1 ÂL)', lDay: 6, lMonth: 1, customId: 'le-hoi-giong-phu-dong' },
        { name: 'Ngày vía Thần Tài (10/1 ÂL)', lDay: 10, lMonth: 1, customId: 'tho-thanh-hoang-ong-dia-than-tai' },
        { name: 'Hội Lim Quan họ (13/1 ÂL)', lDay: 13, lMonth: 1, customId: 'quan-ho-bac-ninh' },
        { name: 'Tết Nguyên Tiêu (Rằm tháng Giêng)', lDay: 15, lMonth: 1, customId: 'tet-nguyen-tieu' },
        { name: 'Tết Hàn Thực (Mùng 3/3)', lDay: 3, lMonth: 3, customId: 'tet-han-thuc' },
        { name: 'Giỗ Tổ Hùng Vương (10/3 ÂL)', lDay: 10, lMonth: 3, customId: 'tin-nguong-hung-vuong' },
        { name: 'Chợ tình Khâu Vai (27/3 ÂL)', lDay: 27, lMonth: 3, customId: 'le-hoi-cho-tinh-khau-vai' },
        { name: 'Hội Gióng Phù Đổng (7/4 ÂL)', lDay: 7, lMonth: 4, customId: 'le-hoi-giong-phu-dong' },
        { name: 'Vía Bà Chúa Xứ núi Sam (24/4 ÂL)', lDay: 24, lMonth: 4, customId: 'le-hoi-ba-chua-xu-nui-sam' },
        { name: 'Tết Đoan Ngọ (Mùng 5/5)', lDay: 5, lMonth: 5, customId: 'tet-doan-ngo' },
        { name: 'Lễ Vu Lan (Rằm tháng Bảy)', lDay: 15, lMonth: 7, customId: 'le-vu-lan-ram-thang-bay' },
        { name: 'Giỗ Tổ nghề Sân khấu (12/8 ÂL)', lDay: 12, lMonth: 8, customId: 'gio-to-nghe-truyen-thong' },
        { name: 'Tết Trung Thu (Rằm tháng Tám)', lDay: 15, lMonth: 8, customId: 'tet-trung-thu' },
        { name: 'Tết Cơm mới (Mùng 10/10)', lDay: 10, lMonth: 10, customId: 'tet-ha-nguyen-com-moi' },
        { name: 'Lễ hội Ok Om Bok (Rằm tháng Mười)', lDay: 15, lMonth: 10, customId: 'le-hoi-ok-om-bok-khmer' },
        { name: 'Lễ Tạ đất cuối năm (16 Chạp)', lDay: 16, lMonth: 12, customId: 'le-ta-dat-cuoi-nam' },
        { name: 'Tiễn Ông Công Ông Táo (23 Chạp)', lDay: 23, lMonth: 12, customId: 'ong-cong-ong-tao' }
      ];

      function getFestivalsForLunarDate(lDay, lMonth, isLeap = false) {
        if (isLeap) return [];
        return FIXED_FESTIVALS.filter(f => f.lDay === lDay && f.lMonth === lMonth);
      }

      function getNextUpcomingFestivals(refDate = new Date(), limit = 3) {
        const list = [];
        for (const f of FIXED_FESTIVALS) {
          const occ = nextOccurrenceOfLunar(f.lDay, f.lMonth, refDate);
          if (occ) list.push({ ...f, ...occ });
        }
        list.sort((a, b) => a.daysLeft - b.daysLeft);
        return list.slice(0, limit);
      }

      function getNextUpcomingFestival(refDate = new Date()) {
        return getNextUpcomingFestivals(refDate, 1)[0] || null;
      }

      const SOLAR_TERMS_24 = [
        { name: 'Xuân phân', note: 'Ngày đêm dài bằng nhau, giữa mùa xuân', proverb: 'Xuân phân mưa bụi bay, cấy mạ kịp mùa ngay.' },
        { name: 'Thanh minh', note: 'Trời trong sáng, tiết tảo mộ tổ tiên', proverb: 'Thanh minh trong tiết tháng ba, lễ là tảo mộ hội là đạp thanh.' },
        { name: 'Cốc vũ', note: 'Mưa rào nuôi dưỡng hạt giống', proverb: 'Tháng Ba mưa cốc vũ, đồng ruộng xanh mướt lúa.' },
        { name: 'Lập hạ', note: 'Bắt đầu mùa hè, dương khí vượng', proverb: 'Lập hạ nắng trải sân, ve ngân đón mùa gặt.' },
        { name: 'Tiểu mãn', note: 'Hạt lúa bắt đầu mẩy căng', proverb: 'Tiểu mãn mưa đầy đồng, nông gia mừng bội thu.' },
        { name: 'Mang chủng', note: 'Mùa gieo hạt lúa mới', proverb: 'Mang chủng gió đưa hương, đồng vàng chờ tay gặt.' },
        { name: 'Hạ chí', note: 'Ngày dài nhất trong năm', proverb: 'Đêm tháng năm chưa nằm đã sáng.' },
        { name: 'Tiểu thử', note: 'Nắng nóng bắt đầu tăng mạnh', proverb: 'Tiểu thử gió nồm lên, ao sen tỏa hương thơm.' },
        { name: 'Đại thử', note: 'Đỉnh điểm nắng nóng mùa hè', proverb: 'Đại thử nắng cháy đồng, chiều về mưa rào mát.' },
        { name: 'Lập thu', note: 'Khởi đầu mùa thu dịu mát', proverb: 'Lập thu gió heo may, hương cốm mới bay xa.' },
        { name: 'Xử thử', note: 'Nắng hè dịu dần, sương sớm xuất hiện', proverb: 'Xử thử nắng nhạt màu, đêm thu gió mát sâu.' },
        { name: 'Bạch lộ', note: 'Sương trắng đọng trên lá cỏ sớm mai', proverb: 'Bạch lộ sương rơi trắng, mùa thu sang se lạnh.' },
        { name: 'Thu phân', note: 'Ngày đêm cân bằng giữa mùa thu', proverb: 'Thu phân trăng sáng ngời, đèn ông sao rước hội.' },
        { name: 'Hàn lộ', note: 'Sương lạnh dần, tiết trời thanh cao', proverb: 'Hàn lộ gió bấc về, hoa cúc nở vàng hiên.' },
        { name: 'Sương giáng', note: 'Sương muối bắt đầu xuống vùng cao', proverb: 'Sương giáng lá ngả vàng, ấm nồng chén trà nóng.' },
        { name: 'Lập đông', note: 'Bắt đầu mùa đông, khí lạnh về', proverb: 'Đêm tháng mười chưa cười đã tối.' },
        { name: 'Tiểu tuyết', note: 'Trời rét nhẹ, mây lạnh phủ cao', proverb: 'Tiểu tuyết gió se lạnh, quây quần bên bếp hồng.' },
        { name: 'Đại tuyết', note: 'Rét đậm dần ở miền Bắc và vùng cao', proverb: 'Đại tuyết sương phủ núi, giữ ấm cho trâu cày.' },
        { name: 'Đông chí', note: 'Đêm dài nhất năm, dương khí nhen nhóm', proverb: 'Đông chí qua, xuân sắp về.' },
        { name: 'Tiểu hàn', note: 'Tiết trời rét nhẹ giáp Tết', proverb: 'Tiểu hàn đào hé nụ, gió xuân khe khẽ lay.' },
        { name: 'Đại hàn', note: 'Rét nhất năm, chuẩn bị đón Tết', proverb: 'Đại hàn rét buốt tay, nồi bánh chưng ấm lửa.' },
        { name: 'Lập xuân', note: 'Mở đầu năm mới, vạn vật sinh sôi', proverb: 'Lập xuân trăm hoa nở, đất trời giao hòa vui.' },
        { name: 'Vũ thủy', note: 'Mưa xuân ấm áp tưới mát đồng quê', proverb: 'Mưa xuân lất phất bay, lộc non đầy cành biếc.' },
        { name: 'Kinh trập', note: 'Sấm xuân đầu mùa đánh thức vạn vật', proverb: 'Kinh trập sấm rền vang, mầm xanh vươn khỏi đất.' }
      ];

      function getSolarTerm(jd, tz = 7) {
        const deg = ((sunLongitude(jd - 0.5 - tz / 24) * 180 / PI) % 360 + 360) % 360;
        const idx = Math.floor(deg / 15) % 24;
        return { index: idx, deg: Math.round(deg), ...SOLAR_TERMS_24[idx] };
      }

      function getCanChiMonth(lunarMonth, lunarYear) {
        const yearCanIdx = (lunarYear + 6) % 10;
        const firstMonthCanIdx = (yearCanIdx * 2 + 2) % 10;
        const can = CAN[(firstMonthCanIdx + lunarMonth - 1) % 10];
        const chi = CHI[(lunarMonth + 1) % 12];
        return `${can} ${chi}`;
      }

      function getDayOfWeekLabel(dateObj) {
        const names = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
        return names[dateObj.getDay()];
      }

      const HOUR_LABELS = [
        'Tý (23–1h)', 'Sửu (1–3h)', 'Dần (3–5h)', 'Mão (5–7h)',
        'Thìn (7–9h)', 'Tỵ (9–11h)', 'Ngọ (11–13h)', 'Mùi (13–15h)',
        'Thân (15–17h)', 'Dậu (17–19h)', 'Tuất (19–21h)', 'Hợi (21–23h)'
      ];
      // Truyền thống Ngọc Hạp Thông Thư: 6 nhóm Chi ngày (Tý-Ngọ, Sửu-Mùi, Dần-Thân, Mão-Dậu, Thìn-Tuất, Tỵ-Hợi)
      const AUSPICIOUS_BY_CHI_MOD6 = [
        [0, 1, 3, 6, 8, 9],    // Tý, Ngọ
        [2, 3, 5, 8, 10, 11],  // Sửu, Mùi
        [0, 1, 4, 5, 7, 10],   // Dần, Thân
        [0, 2, 3, 6, 7, 9],    // Mão, Dậu
        [2, 4, 5, 8, 9, 11],   // Thìn, Tuất
        [1, 4, 6, 7, 10, 11]   // Tỵ, Hợi
      ];
      // Hướng Hỷ Thần & Tài Thần theo Thiên Can ngày (Giáp..Quý)
      const TRAVEL_DIRS_BY_CAN = [
        { hyThan: 'Đông Bắc', taiThan: 'Đông Nam' }, // Giáp
        { hyThan: 'Tây Bắc', taiThan: 'Đông Nam' },  // Ất
        { hyThan: 'Tây Nam', taiThan: 'Chính Đông' },// Bính
        { hyThan: 'Chính Nam', taiThan: 'Chính Đông' }, // Đinh
        { hyThan: 'Đông Nam', taiThan: 'Chính Bắc' }, // Mậu
        { hyThan: 'Đông Bắc', taiThan: 'Chính Nam' }, // Kỷ
        { hyThan: 'Tây Bắc', taiThan: 'Tây Nam' },    // Canh
        { hyThan: 'Tây Nam', taiThan: 'Tây Nam' },    // Tân
        { hyThan: 'Chính Nam', taiThan: 'Chính Tây' },// Nhâm
        { hyThan: 'Đông Nam', taiThan: 'Tây Bắc' }    // Quý
      ];

      function getAuspiciousHours(jd) {
        const chiIdx = (jd + 1) % 12;
        const idxs = AUSPICIOUS_BY_CHI_MOD6[chiIdx % 6] || AUSPICIOUS_BY_CHI_MOD6[0];
        return idxs.map(i => HOUR_LABELS[i]);
      }

      function getTravelDirections(jd) {
        const canIdx = (jd + 9) % 10;
        return TRAVEL_DIRS_BY_CAN[canIdx] || TRAVEL_DIRS_BY_CAN[0];
      }

      return {
        FIXED_FESTIVALS, SOLAR_TERMS_24, jdFromDate, convertSolar2Lunar, convertLunar2Solar,
        getCanChiYear, getCanChiMonth, getCanChiDay, getSolarTerm, getDayOfWeekLabel,
        getAuspiciousHours, getTravelDirections,
        nextOccurrenceOfLunar, getNextUpcomingFestival, getNextUpcomingFestivals, getFestivalsForLunarDate
      };
    })();


    window.NEPVIET_LUNAR_EXPORT_FN = function (title, lDay, lMonth, note, yearsCount) {
      const yrs = Number(yearsCount) || 3;
      const nowYear = new Date().getFullYear();
      const pad2 = n => String(n).padStart(2, '0');
      const esc = s => String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
      const lines = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Nep Viet//Lich Am Viet Nam//VI',
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH'
      ];
      let added = 0;
      for (let y = nowYear; y < nowYear + yrs; y++) {
        const s = VNLunar.convertLunar2Solar(Number(lDay), Number(lMonth), y, 0, 7);
        if (!s || !s.day) continue;
        const dtStart = `${s.year}${pad2(s.month)}${pad2(s.day)}`;
        const nextDt = new Date(s.year, s.month - 1, s.day + 1);
        const dtEnd = `${nextDt.getFullYear()}${pad2(nextDt.getMonth() + 1)}${pad2(nextDt.getDate())}`;
        lines.push(
          'BEGIN:VEVENT',
          `UID:nepviet-${Date.now()}-${y}-${lMonth}-${lDay}@nepviet.local`,
          `DTSTART;VALUE=DATE:${dtStart}`,
          `DTEND;VALUE=DATE:${dtEnd}`,
          `SUMMARY:${esc(title)} (${lDay}/${lMonth} ÂL)`,
          `DESCRIPTION:${esc(note || '')}`,
          'BEGIN:VALARM',
          'TRIGGER:-P1D',
          'ACTION:DISPLAY',
          `DESCRIPTION:Nhắc trước 1 ngày: ${esc(title)}`,
          'END:VALARM',
          'END:VEVENT'
        );
        added++;
      }
      lines.push('END:VCALENDAR');
      if (!added) { showToast('Không thể quy đổi ngày âm lịch này'); return; }
      const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `nep-viet-${String(title || 'su-kien').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 30)}-${yrs}nam.ics`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      showToast(`Đã xuất lịch .ics (${added} năm) cho “${title}”`);
    };

    function exportLunarBlocPng() {
      const now = new Date();
      const offset = Number(state.blocOffsetDays) || 0;
      const dObj = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
      const dd = dObj.getDate(), mm = dObj.getMonth() + 1, yy = dObj.getFullYear();
      const lun = VNLunar.convertSolar2Lunar(dd, mm, yy, 7);
      const ccDay = VNLunar.getCanChiDay(lun.jd);
      const ccMonth = VNLunar.getCanChiMonth(lun.month, lun.year);
      const ccYear = VNLunar.getCanChiYear(lun.year);
      const term = VNLunar.getSolarTerm(lun.jd, 7);
      const dow = VNLunar.getDayOfWeekLabel(dObj);
      const isDark = Boolean(state.darkMode);

      const W = 1080, H = 1350;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      function drawRR(c, x, y, w, h, r) {
        c.beginPath();
        c.moveTo(x + r, y);
        c.lineTo(x + w - r, y);
        c.quadraticCurveTo(x + w, y, x + w, y + r);
        c.lineTo(x + w, y + h - r);
        c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        c.lineTo(x + r, y + h);
        c.quadraticCurveTo(x, y + h, x, y + h - r);
        c.lineTo(x, y + r);
        c.quadraticCurveTo(x, y, x + r, y);
        c.closePath();
      }

      // Background archival paper
      ctx.fillStyle = isDark ? '#141110' : '#FAF6EE';
      ctx.fillRect(0, 0, W, H);

      // Outer border frame
      ctx.strokeStyle = isDark ? 'rgba(217, 119, 87, 0.45)' : 'rgba(158, 42, 43, 0.35)';
      ctx.lineWidth = 4;
      drawRR(ctx, 48, 48, W - 96, H - 96, 36);
      ctx.stroke();

      // Vermilion header banner
      ctx.fillStyle = '#9E2A2B';
      drawRR(ctx, 48, 48, W - 96, 150, 36);
      ctx.fill();
      ctx.fillRect(48, 130, W - 96, 68);

      ctx.fillStyle = '#FFFDF8';
      ctx.textAlign = 'center';
      ctx.font = '700 30px "Be Vietnam Pro", system-ui, sans-serif';
      ctx.fillText(`THÁNG ${mm} · NĂM ${yy}`, W / 2, 114);
      ctx.font = '600 22px "Be Vietnam Pro", system-ui, sans-serif';
      ctx.fillStyle = 'rgba(255, 253, 248, 0.90)';
      ctx.fillText('NẾP VIỆT · LỊCH VẠN NIÊN', W / 2, 160);

      // Day of week
      ctx.fillStyle = dObj.getDay() === 0 ? '#9E2A2B' : (isDark ? '#D6CFC7' : '#5C504A');
      ctx.font = '700 36px "Be Vietnam Pro", system-ui, sans-serif';
      ctx.fillText(dow.toUpperCase(), W / 2, 290);

      // Giant Solar Day Number
      ctx.fillStyle = (dObj.getDay() === 0 || lun.day === 1 || lun.day === 15) ? '#9E2A2B' : (isDark ? '#FAF6EE' : '#261C18');
      ctx.font = '700 320px "Newsreader", Georgia, serif';
      ctx.fillText(String(dd).padStart(2, '0'), W / 2, 600);

      // Dashed divider
      ctx.save();
      ctx.setLineDash([12, 10]);
      ctx.strokeStyle = isDark ? 'rgba(217, 119, 87, 0.35)' : 'rgba(158, 42, 43, 0.28)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(140, 675);
      ctx.lineTo(W - 140, 675);
      ctx.stroke();
      ctx.restore();

      // Lunar date block
      ctx.fillStyle = isDark ? '#FAF6EE' : '#261C18';
      ctx.font = '700 54px "Newsreader", Georgia, serif';
      ctx.fillText(`Ngày ${lun.day} tháng ${lun.month}${lun.leap ? ' (nhuận)' : ''} Âm lịch`, W / 2, 765);

      ctx.fillStyle = isDark ? '#C9BFA9' : '#5E514A';
      ctx.font = '600 28px "Be Vietnam Pro", system-ui, sans-serif';
      ctx.fillText(`Ngày ${ccDay}  ·  Tháng ${ccMonth}  ·  Năm ${ccYear}`, W / 2, 828);

      // Solar term box
      ctx.fillStyle = isDark ? 'rgba(45, 180, 160, 0.14)' : 'rgba(20, 122, 108, 0.09)';
      drawRR(ctx, 110, 895, W - 220, 215, 24);
      ctx.fill();
      ctx.strokeStyle = isDark ? 'rgba(45, 180, 160, 0.35)' : 'rgba(20, 122, 108, 0.28)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = isDark ? '#5EEAD4' : '#0F766E';
      ctx.font = '700 26px "Be Vietnam Pro", system-ui, sans-serif';
      ctx.fillText(`TIẾT ${term.name.toUpperCase()}`, W / 2, 950);

      ctx.fillStyle = isDark ? '#E7E0D6' : '#3C322D';
      ctx.font = 'italic 30px "Newsreader", Georgia, serif';
      const words = `“${term.proverb}”`.split(' ');
      let line = '', yLine = 1012;
      for (const word of words) {
        const test = line ? line + ' ' + word : word;
        if (ctx.measureText(test).width > W - 290) {
          ctx.fillText(line, W / 2, yLine);
          line = word;
          yLine += 42;
        } else {
          line = test;
        }
      }
      if (line) ctx.fillText(line, W / 2, yLine);

      // Auspicious hours & travel directions line
      const pngDirs = VNLunar.getTravelDirections(lun.jd);
      const pngHours = VNLunar.getAuspiciousHours(lun.jd).slice(0, 4).join(' · ');
      ctx.fillStyle = isDark ? '#F59E0B' : '#B45309';
      ctx.font = '600 22px "Be Vietnam Pro", system-ui, sans-serif';
      ctx.fillText(`Giờ Hoàng Đạo: ${pngHours}  |  Hỷ Thần: ${pngDirs.hyThan} · Tài Thần: ${pngDirs.taiThan}`, W / 2, H - 190);

      // Footer seal
      ctx.fillStyle = '#9E2A2B';
      drawRR(ctx, W / 2 - 90, H - 155, 180, 54, 14);
      ctx.fill();
      ctx.fillStyle = '#FFFDF8';
      ctx.font = '700 24px "Be Vietnam Pro", system-ui, sans-serif';
      ctx.fillText('NẾP VIỆT', W / 2, H - 120);

      try {
        const a = document.createElement('a');
        a.href = canvas.toDataURL('image/png');
        a.download = `nep-viet-lich-${yy}-${String(mm).padStart(2, '0')}-${String(dd).padStart(2, '0')}.png`;
        a.click();
        showToast('Đã xuất Tờ Lịch Bloc PNG (' + dd + '/' + mm + '/' + yy + ')');
      } catch (_) {
        showToast('Không thể xuất ảnh PNG trên trình duyệt này');
      }
    }

    function buildLunarTodayCardHtml() {
      const now = new Date();
      const offset = Number(state.blocOffsetDays) || 0;
      const viewDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
      const dd = viewDate.getDate(), mm = viewDate.getMonth() + 1, yy = viewDate.getFullYear();
      const lun = VNLunar.convertSolar2Lunar(dd, mm, yy, 7);
      const canChiYear = VNLunar.getCanChiYear(lun.year);
      const canChiMonth = VNLunar.getCanChiMonth(lun.month, lun.year);
      const canChiDay = VNLunar.getCanChiDay(lun.jd);
      const solarTerm = VNLunar.getSolarTerm(lun.jd, 7);
      const dowLabel = VNLunar.getDayOfWeekLabel(viewDate);
      const isSunday = viewDate.getDay() === 0;
      const dayFests = VNLunar.getFestivalsForLunarDate(lun.day, lun.month, lun.leap);
      const isSpecialDay = isSunday || lun.day === 1 || lun.day === 15 || dayFests.length > 0;
      const famToday = (state.familyEvents || []).filter(ev => !lun.leap && Number(ev.lDay) === lun.day && Number(ev.lMonth) === lun.month);

      const upcomingFests = VNLunar.getNextUpcomingFestivals(now, 3);
      const nextFest = upcomingFests[0] || null;
      const moreFests = upcomingFests.slice(1);
      const isoToday = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      const lookupIso = state.lunarLookupIso || isoToday;
      const [ly, lm, ld] = lookupIso.split('-').map(Number);
      const looked = (ly && lm && ld) ? VNLunar.convertSolar2Lunar(ld, lm, ly, 7) : lun;
      const offsetLabel = offset === 0 ? 'Hôm nay' : (offset === -1 ? 'Hôm qua' : (offset === 1 ? 'Ngày mai' : (offset > 0 ? `+${offset} ngày` : `${offset} ngày`)));

      return `
        <div id="lunar-today-card" class="bloc-card">
          <div class="bloc-ribbon">
            <span class="bloc-ribbon-title">Lịch Bloc · ${offsetLabel}</span>
            <div class="bloc-nav-row">
              <button type="button" id="btn-bloc-prev" class="bloc-nav-btn" aria-label="Ngày trước" title="Ngày trước">
                <i data-lucide="chevron-left" class="w-3.5 h-3.5"></i>
              </button>
              ${offset !== 0 ? `<button type="button" id="btn-bloc-today" class="bloc-today-pill">Hôm nay</button>` : ''}
              <button type="button" id="btn-bloc-next" class="bloc-nav-btn" aria-label="Ngày sau" title="Ngày sau">
                <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </div>

          <div class="bloc-hero">
            <div class="bloc-day-wrap">
              <div class="bloc-dow ${isSunday ? 'is-sunday' : ''}">${dowLabel}</div>
              <div class="bloc-day-num ${isSpecialDay ? 'is-vermilion' : ''}">${String(dd).padStart(2, '0')}</div>
              <div class="bloc-month-year">Tháng ${mm}/${yy}</div>
            </div>
            <div class="bloc-meta">
              <div class="bloc-lunar-title">
                ${lun.day} tháng ${lun.month}${lun.leap ? ' (nhuận)' : ''} Âm lịch
              </div>
              <div class="bloc-canchi-grid">
                <span class="bloc-chip bloc-chip-tint">Ngày ${canChiDay}</span>
                <span class="bloc-chip">Tháng ${canChiMonth}</span>
                <span class="bloc-chip">Năm ${canChiYear}</span>
                ${lun.day === 1 ? '<span class="bloc-chip bloc-chip-tint">Mùng Một</span>' : (lun.day === 15 ? '<span class="bloc-chip bloc-chip-tint">Ngày Rằm</span>' : '')}
              </div>
              ${dayFests.map(f => `
                <button type="button" data-open-custom="${f.customId}" class="text-left text-[11.5px] font-semibold truncate" style="color: var(--ios-tint);">
                  • ${escapeHtml(f.name)} →
                </button>
              `).join('')}
              ${famToday.map(ev => `
                <button type="button" data-open-custom="${escapeHtml(ev.customId || 'tho-cung-to-tien')}" class="text-left text-[11.5px] font-semibold truncate" style="color: var(--ios-jade);">
                  ★ Giỗ: ${escapeHtml(ev.title)} →
                </button>
              `).join('')}
            </div>
          </div>

          <div class="bloc-term-box">
            <div class="bloc-term-head">
              <span class="flex items-center gap-1"><i data-lucide="sun" class="w-3.5 h-3.5"></i> Tiết ${solarTerm.name}</span>
              <span class="text-[10.5px] font-medium opacity-80">${solarTerm.note}</span>
            </div>
            <p class="bloc-term-proverb">“${solarTerm.proverb}”</p>
          </div>

          <div id="bloc-auspicious-box" class="bloc-auspicious-box">
            <div class="bloc-auspicious-head">
              <span class="flex items-center gap-1"><i data-lucide="clock" class="w-3.5 h-3.5"></i> Giờ Hoàng Đạo</span>
              <span class="text-[10px] font-medium opacity-80">Tham khảo dân gian</span>
            </div>
            <div class="bloc-hours-wrap">
              ${VNLunar.getAuspiciousHours(lun.jd).map(h => `<span class="bloc-hour-pill">${h}</span>`).join('')}
            </div>
            ${(() => {
              const dirs = VNLunar.getTravelDirections(lun.jd);
              return `<div class="bloc-dir-row">
                <span>Hỷ Thần: <strong>${dirs.hyThan}</strong></span>
                <span>Tài Thần: <strong>${dirs.taiThan}</strong></span>
              </div>`;
            })()}
          </div>

          ${nextFest ? `
            <div class="bloc-fest-section">
              <button type="button" data-open-custom="${nextFest.customId}" class="w-full p-2.5 rounded-xl flex items-center justify-between gap-2 text-left transition" style="background: var(--ios-tint-soft);">
                <div class="min-w-0">
                  <div class="text-[10.5px] font-medium" style="color: var(--ios-secondary);">Tiết lễ lớn sắp tới</div>
                  <div class="text-[13px] font-semibold truncate" style="color: var(--ios-label);">${nextFest.name}</div>
                  <div class="text-[11px]" style="color: var(--ios-secondary);">Dương lịch: ${nextFest.solar.day}/${nextFest.solar.month}/${nextFest.solar.year}</div>
                </div>
                <span class="px-2.5 py-1 rounded-full text-xs font-bold shrink-0 text-white tabular-nums" style="background: var(--ios-tint);">
                  ${nextFest.daysLeft === 0 ? 'Hôm nay' : `Còn ${nextFest.daysLeft} ngày`}
                </span>
              </button>
              <div class="flex items-center justify-end">
                <button type="button" id="btn-export-next-fest-ics" class="ics-mini-btn" data-fest-ics-name="${escapeHtml(nextFest.name)}" data-fest-ics-day="${nextFest.lDay}" data-fest-ics-month="${nextFest.lMonth}">
                  <i data-lucide="download" class="w-3 h-3"></i>
                  <span>Thêm “${escapeHtml(nextFest.name)}” vào Lịch (.ics · 3 năm)</span>
                </button>
              </div>
              ${moreFests.length ? `
                <div class="lunar-upcoming-strip">
                  ${moreFests.map(mf => `
                    <button type="button" class="lunar-upcoming-mini" data-open-custom="${mf.customId}">
                      <span class="text-[11.5px] font-semibold truncate" style="color: var(--ios-label);">${mf.name}</span>
                      <span class="text-[10.5px] tabular-nums" style="color: var(--ios-secondary);">${mf.solar.day}/${mf.solar.month} DL · Còn ${mf.daysLeft} ngày</span>
                    </button>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          ` : ''}

          <div class="bloc-actions">
            <button type="button" id="btn-toggle-conv" class="bloc-action-btn">
              <i data-lucide="chevron-down" class="w-3.5 h-3.5 transition-transform" style="transform: rotate(${state.lunarConvOpen ? '180deg' : '0deg'});"></i>
              <span>Đổi Dương ↔ Âm</span>
            </button>
            <button type="button" id="btn-export-bloc-png" class="bloc-action-btn bloc-action-btn-primary">
              <i data-lucide="download" class="w-3.5 h-3.5"></i>
              <span>Xuất Lịch PNG</span>
            </button>
          </div>

          ${state.lunarConvOpen ? `
            <div class="bloc-conv-panel space-y-2">
              <div class="ios-segmented w-full" id="lunar-conv-seg">
                <button type="button" class="ios-seg-btn ${state.lunarConvDir === 's2l' ? 'active' : ''}" data-lunar-dir="s2l">Dương → Âm</button>
                <button type="button" class="ios-seg-btn ${state.lunarConvDir === 'l2s' ? 'active' : ''}" data-lunar-dir="l2s">Âm → Dương</button>
              </div>
              ${state.lunarConvDir === 's2l' ? `
                <div class="flex items-center justify-between gap-2">
                  <label for="lunar-lookup-input" class="text-[11.5px] font-medium" style="color: var(--ios-secondary);">Chọn ngày Dương:</label>
                  <input id="lunar-lookup-input" type="date" value="${lookupIso}" class="text-xs px-2 py-1 rounded-lg border-0" style="background: var(--ios-fill); color: var(--ios-label);" />
                </div>
                <div id="lunar-lookup-result" class="text-xs font-medium" style="color: var(--ios-jade);">
                  → ${ld}/${lm}/${ly} DL = Ngày ${looked.day}/${looked.month}${looked.leap ? ' nhuận' : ''} ÂL (Năm ${VNLunar.getCanChiYear(looked.year)})
                </div>
              ` : `
                <div class="lunar-rev-grid">
                  <div class="lunar-rev-field">
                    <label for="lunar-rev-day">Ngày (ÂL)</label>
                    <input id="lunar-rev-day" type="number" min="1" max="30" value="${state.lunarRevDay}" class="w-full text-xs px-2 py-1.5 rounded-lg border-0" style="background: var(--ios-fill); color: var(--ios-label);" />
                  </div>
                  <div class="lunar-rev-field">
                    <label for="lunar-rev-month">Tháng (ÂL)</label>
                    <input id="lunar-rev-month" type="number" min="1" max="12" value="${state.lunarRevMonth}" class="w-full text-xs px-2 py-1.5 rounded-lg border-0" style="background: var(--ios-fill); color: var(--ios-label);" />
                  </div>
                  <div class="lunar-rev-field">
                    <label for="lunar-rev-year">Năm (ÂL)</label>
                    <input id="lunar-rev-year" type="number" min="1900" max="2100" value="${state.lunarRevYear}" class="w-full text-xs px-2 py-1.5 rounded-lg border-0" style="background: var(--ios-fill); color: var(--ios-label);" />
                  </div>
                </div>
                <label class="flex items-center gap-1.5 text-[11.5px] cursor-pointer" style="color: var(--ios-secondary);">
                  <input id="lunar-rev-leap" type="checkbox" ${state.lunarRevLeap ? 'checked' : ''} />
                  <span>Tháng nhuận</span>
                </label>
                <div id="lunar-rev-result" class="text-xs font-medium" style="color: var(--ios-jade);">
                  ${(() => {
                    const s = VNLunar.convertLunar2Solar(Number(state.lunarRevDay), Number(state.lunarRevMonth), Number(state.lunarRevYear), state.lunarRevLeap ? 1 : 0, 7);
                    if (!s || !s.day) return 'Không có tháng nhuận này trong năm ' + state.lunarRevYear;
                    return '→ ' + state.lunarRevDay + '/' + state.lunarRevMonth + (state.lunarRevLeap ? ' nhuận' : '') + '/' + state.lunarRevYear + ' ÂL = Ngày ' + s.day + '/' + s.month + '/' + s.year + ' DL (' + VNLunar.getCanChiDay(s.jd) + ')';
                  })()}
                </div>
              `}
            </div>
          ` : ''}
        </div>
      `;
    }

    function buildLunarMonthGridHtml() {
      const now = new Date();
      const todayIso = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
      const year = state.calYear || now.getFullYear();
      const month = state.calMonth || (now.getMonth() + 1);
      const selectedIso = state.calSelectedIso || todayIso;

      const firstOfMonth = new Date(year, month - 1, 1);
      const daysInMonth = new Date(year, month, 0).getDate();
      // Monday = 0 .. Sunday = 6
      const startDow = (firstOfMonth.getDay() + 6) % 7;
      const totalCells = Math.ceil((startDow + daysInMonth) / 7) * 7;

      const cells = [];
      let selectedInfo = null;
      for (let i = 0; i < totalCells; i++) {
        const dt = new Date(year, month - 1, 1 - startDow + i);
        const d = dt.getDate(), m = dt.getMonth() + 1, y = dt.getFullYear();
        const iso = y + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0');
        const inCurrent = m === month && y === year;
        const lun = VNLunar.convertSolar2Lunar(d, m, y, 7);
        const fests = VNLunar.getFestivalsForLunarDate(lun.day, lun.month, lun.leap);
        const famMatches = (state.familyEvents || []).filter(ev => !lun.leap && Number(ev.lDay) === lun.day && Number(ev.lMonth) === lun.month);
        const isToday = iso === todayIso;
        const isSel = iso === selectedIso;
        if (isSel) selectedInfo = { d, m, y, lun, fests, famMatches };

        const lunarLbl = lun.day === 1 ? (lun.day + '/' + lun.month + (lun.leap ? 'n' : '')) : String(lun.day);
        const isSpecial = lun.day === 1 || lun.day === 15;
        cells.push(`
          <button type="button" data-cal-iso="${iso}" class="lunar-cal-cell ${inCurrent ? '' : 'is-muted'} ${isToday ? 'is-today' : ''} ${isSel ? 'is-selected' : ''}" aria-label="Ngày ${d}/${m}/${y} Dương, ${lun.day}/${lun.month} Âm">
            <span class="lc-solar">${d}</span>
            <span class="lc-lunar ${isSpecial ? 'lc-lunar-special' : ''}">${lunarLbl}</span>
            <span class="lc-dots">
              ${fests.length ? '<span class="lc-dot" style="background:' + (isSel ? '#FFFFFF' : 'var(--ios-tint)') + ';"></span>' : ''}
              ${famMatches.length ? '<span class="lc-dot" style="background:' + (isSel ? '#FDE68A' : 'var(--ios-jade)') + ';"></span>' : ''}
            </span>
          </button>
        `);
      }

      const dows = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
      const detailHtml = selectedInfo ? `
        <div class="pt-2.5 mt-2 space-y-1.5" style="border-top: 0.5px solid var(--ios-separator);">
          <div class="flex items-center justify-between gap-2 text-xs">
            <strong style="color: var(--ios-label);">${selectedInfo.d}/${selectedInfo.m}/${selectedInfo.y} DL</strong>
            <span style="color: var(--ios-tint); font-weight: 600;">${selectedInfo.lun.day}/${selectedInfo.lun.month}${selectedInfo.lun.leap ? ' nhuận' : ''} ÂL · Ngày ${VNLunar.getCanChiDay(selectedInfo.lun.jd)}</span>
          </div>
          <div class="flex items-center justify-between gap-2 text-[11px]" style="color: var(--ios-secondary);">
            <span>Tháng ${VNLunar.getCanChiMonth(selectedInfo.lun.month, selectedInfo.lun.year)}</span>
            <span style="color: var(--ios-jade); font-weight: 600;">Tiết ${VNLunar.getSolarTerm(selectedInfo.lun.jd, 7).name}</span>
          </div>
          <div class="text-[11px] leading-snug" style="color: var(--ios-secondary);">
            <strong style="color: #B45309;">Giờ đẹp:</strong> ${VNLunar.getAuspiciousHours(selectedInfo.lun.jd).slice(0, 4).join(', ')} · <strong>Hỷ:</strong> ${VNLunar.getTravelDirections(selectedInfo.lun.jd).hyThan} · <strong>Tài:</strong> ${VNLunar.getTravelDirections(selectedInfo.lun.jd).taiThan}
          </div>
          ${selectedInfo.fests.map(f => `
            <button type="button" data-open-custom="${f.customId}" class="w-full text-left px-2.5 py-1.5 rounded-lg text-[11.5px] font-semibold flex items-center justify-between" style="background: var(--ios-tint-soft); color: var(--ios-tint);">
              <span class="truncate">• ${escapeHtml(f.name)}</span>
              <span>Xem →</span>
            </button>
          `).join('')}
          ${selectedInfo.famMatches.map(ev => `
            <button type="button" data-open-prayer-date="${selectedIso}" data-open-prayer-id="${escapeHtml(ev.customId || 'tho-cung-to-tien')}" class="w-full text-left px-2.5 py-1.5 rounded-lg text-[11.5px] font-semibold flex items-center justify-between" style="background: var(--ios-jade-soft); color: var(--ios-jade);">
              <span class="truncate">★ ${escapeHtml(ev.title)}</span>
              <span>Văn khấn →</span>
            </button>
          `).join('')}
          ${(!selectedInfo.fests.length && !selectedInfo.famMatches.length) ? '<div class="text-[11px]" style="color: var(--ios-secondary);">Không có tiết lễ lớn hoặc ngày giỗ gia đình trùng ngày này.</div>' : ''}
          <div class="flex flex-wrap items-center gap-1.5 pt-1.5" style="border-top: 0.5px solid var(--ios-separator);">
            ${(() => {
              let recPrayer = 'tho-cung-to-tien';
              if (selectedInfo.famMatches.length && selectedInfo.famMatches[0].customId && CUSTOM_PRAYERS[selectedInfo.famMatches[0].customId]) {
                recPrayer = selectedInfo.famMatches[0].customId;
              } else if (selectedInfo.fests.length && CUSTOM_PRAYERS[selectedInfo.fests[0].customId]) {
                recPrayer = selectedInfo.fests[0].customId;
              } else if (selectedInfo.lun.day === 1 || selectedInfo.lun.day === 15) {
                recPrayer = 'tuc-cung-ram-mung-mot';
              }
              return `
                <button type="button" data-open-prayer-date="${selectedIso}" data-open-prayer-id="${recPrayer}" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-white" style="background: var(--ios-tint);">
                  <i data-lucide="scroll-text" class="w-3 h-3"></i><span>Văn khấn ngày này</span>
                </button>
                <button type="button" data-quick-add-fam-day="${selectedInfo.lun.day}" data-quick-add-fam-month="${selectedInfo.lun.month}" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold" style="background: var(--ios-jade-soft); color: var(--ios-jade);">
                  <i data-lucide="calendar-days" class="w-3 h-3"></i><span>+ Lưu ngày Âm ${selectedInfo.lun.day}/${selectedInfo.lun.month}</span>
                </button>
              `;
            })()}
          </div>
        </div>
      ` : '';

      const calFilter = state.calFilter || 'all';
      const filteredCells = cells.map(cHtml => {
        if (calFilter === 'all') return cHtml;
        let keep = false;
        if (calFilter === 'soc-vong') keep = cHtml.includes('is-soc-vong') || cHtml.includes('>1/') || cHtml.includes('>15<');
        else if (calFilter === 'fest') keep = cHtml.includes('var(--ios-tint)');
        else if (calFilter === 'family') keep = cHtml.includes('var(--ios-jade)');
        return keep ? cHtml : cHtml.replace('class="lunar-cal-cell', 'class="lunar-cal-cell cal-dimmed');
      });

      const calFilterOpts = [
        { id: 'all', label: 'Tất cả' },
        { id: 'soc-vong', label: 'Mùng 1 – Rằm' },
        { id: 'fest', label: 'Lễ Tết' },
        { id: 'family', label: 'Giỗ gia đình' }
      ];
      const monthOptions = Array.from({ length: 12 }, (_, idx) => `<option value="${idx + 1}" ${month === idx + 1 ? 'selected' : ''}>Tháng ${idx + 1}</option>`).join('');
      const yearOptions = Array.from({ length: 9 }, (_, idx) => 2023 + idx).map(yr => `<option value="${yr}" ${year === yr ? 'selected' : ''}>${yr}</option>`).join('');

      return `
        <div class="ios-group p-3.5" style="border: 0.5px solid var(--ios-separator);">
          <div class="flex items-center justify-between gap-1.5 mb-2">
            <button type="button" id="btn-cal-prev" class="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style="background: var(--ios-fill); color: var(--ios-label);" aria-label="Tháng trước">
              <i data-lucide="chevron-left" class="w-4 h-4"></i>
            </button>
            <div class="flex flex-col items-center gap-1 min-w-0">
              <div class="flex items-center gap-1">
                <select id="cal-jump-month" class="cal-jump-select" aria-label="Chọn tháng">${monthOptions}</select>
                <select id="cal-jump-year" class="cal-jump-select" aria-label="Chọn năm">${yearOptions}</select>
              </div>
              <button type="button" id="btn-cal-today" class="text-[11px] font-semibold" style="color: var(--ios-tint);">Về hôm nay</button>
            </div>
            <button type="button" id="btn-cal-next" class="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style="background: var(--ios-fill); color: var(--ios-label);" aria-label="Tháng sau">
              <i data-lucide="chevron-right" class="w-4 h-4"></i>
            </button>
          </div>
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2">
            ${calFilterOpts.map(fo => `
              <button type="button" data-cal-filter="${fo.id}" class="cal-filter-pill ${calFilter === fo.id ? 'active' : ''}">${fo.label}</button>
            `).join('')}
          </div>
          <div class="lunar-cal-grid">
            ${dows.map(d => '<div class="lunar-cal-dow">' + d + '</div>').join('')}
            ${filteredCells.join('')}
          </div>
          <div class="cal-legend-row">
            <span class="cal-legend-item"><span class="cal-legend-dot" style="background: var(--ios-tint);"></span>Lễ Tết</span>
            <span class="cal-legend-item"><span class="cal-legend-dot" style="background: var(--ios-jade);"></span>Giỗ gia đình</span>
            <span class="cal-legend-item"><span class="cal-legend-dot" style="background: #B45309;"></span>Mùng 1 / Rằm</span>
          </div>
          ${detailHtml}
        </div>
      `;
    }

    function saveFamilyEvents() {
      try { localStorage.setItem('nepviet_family_events', JSON.stringify(state.familyEvents)); } catch (_) {}
    }

    function markCustomRead(customId) {
      if (!customId) return;
      if (!state.readIds.includes(customId)) {
        state.readIds.push(customId);
        try { localStorage.setItem('nepviet_read_ids', JSON.stringify(state.readIds)); } catch (_) {}
      }
    }

    function buildFamilyNotebookHtml() {
      const FAM_CATS = [
        { id: 'all', label: 'Tất cả' },
        { id: 'gio', label: 'Ngày Giỗ', bg: 'var(--ios-tint-soft)', color: 'var(--ios-tint)' },
        { id: 'mung-tho', label: 'Mừng thọ / Sinh nhật', bg: 'rgba(180, 83, 9, 0.12)', color: '#B45309' },
        { id: 'le-nha', label: 'Lễ gia đình', bg: 'var(--ios-jade-soft)', color: 'var(--ios-jade)' },
        { id: 'khac', label: 'Khác', bg: 'var(--ios-fill)', color: 'var(--ios-secondary)' }
      ];
      const FAM_PRESETS = [
        { label: 'Giỗ Ông/Bà', title: 'Giỗ Ông / Bà', cat: 'gio', prayer: 'tho-cung-to-tien' },
        { label: 'Đầy tháng / Thôi nôi', title: 'Lễ Đầy tháng / Thôi nôi bé', cat: 'le-nha', prayer: 'sinh-con-day-thang-thoi-noi' },
        { label: 'Mừng thọ đầu xuân', title: 'Lễ Mừng thọ Ông / Bà', cat: 'mung-tho', prayer: 'tuc-mung-tho' },
        { label: 'Tạ đất cuối năm', title: 'Lễ Tạ đất cuối năm', cat: 'le-nha', prayer: 'le-ta-dat-cuoi-nam' },
        { label: 'Nhập trạch / Nhà mới', title: 'Kỷ niệm Nhập trạch nhà mới', cat: 'le-nha', prayer: 'dong-tho-nhap-trach' }
      ];

      const famFilter = state.famCatFilter || 'all';
      const editId = state.famEditingId || '';
      const draft = state.famDraft || {};
      const enrichedAll = (state.familyEvents || []).map(ev => {
        const occ = VNLunar.nextOccurrenceOfLunar(ev.lDay, ev.lMonth);
        return { ...ev, category: ev.category || 'gio', occ };
      }).sort((a, b) => (a.occ ? a.occ.daysLeft : 999) - (b.occ ? b.occ.daysLeft : 999));

      const upcoming30 = enrichedAll.filter(ev => ev.occ && ev.occ.daysLeft <= 30);
      const enriched = famFilter === 'all' ? enrichedAll : enrichedAll.filter(ev => ev.category === famFilter);

      const prayerOptions = Object.entries(CUSTOM_PRAYERS).map(([cid, p]) => {
        const c = CUSTOMS.find(x => x.id === cid);
        const sel = (draft.customId || 'tho-cung-to-tien') === cid ? 'selected' : '';
        return `<option value="${cid}" ${sel}>${escapeHtml(c ? c.title : p.title)}</option>`;
      }).join('');

      const getCatMeta = cid => FAM_CATS.find(c => c.id === cid) || FAM_CATS[1];

      return `
        ${upcoming30.length ? `
          <div class="ios-group p-3.5 space-y-2" style="background: var(--ios-tint-soft); border: 0.5px solid var(--ios-separator);">
            <div class="flex items-center justify-between gap-2">
              <div class="text-[12px] font-bold uppercase tracking-wide" style="color: var(--ios-tint);">Sắp đến trong 30 ngày (${upcoming30.length})</div>
              <span class="text-[11px] font-medium" style="color: var(--ios-secondary);">Tự đổi Dương lịch</span>
            </div>
            ${upcoming30.slice(0, 3).map(ev => {
              const iso = ev.occ ? `${ev.occ.solar.year}-${String(ev.occ.solar.month).padStart(2, '0')}-${String(ev.occ.solar.day).padStart(2, '0')}` : '';
              return `
                <div class="p-2.5 rounded-xl flex items-center justify-between gap-2" style="background: var(--ios-surface);">
                  <div class="min-w-0">
                    <div class="text-[13px] font-semibold truncate" style="color: var(--ios-label);">${escapeHtml(ev.title)}</div>
                    <div class="text-[11px]" style="color: var(--ios-secondary);">
                      ${ev.occ.daysLeft === 0 ? 'Hôm nay' : `Còn ${ev.occ.daysLeft} ngày`} · ${ev.lDay}/${ev.lMonth} ÂL (${ev.occ.solar.day}/${ev.occ.solar.month} DL)
                    </div>
                  </div>
                  <button type="button" data-open-prayer-date="${iso}" data-open-prayer-id="${escapeHtml(ev.customId || 'tho-cung-to-tien')}" class="shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-white" style="background: var(--ios-tint);">Văn khấn &amp; Mâm lễ</button>
                </div>
              `;
            }).join('')}
          </div>
        ` : ''}

        <div class="ios-group p-3.5 space-y-2.5">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <div class="text-[14px] font-semibold">${editId ? 'Chỉnh sửa ngày lễ gia đình' : 'Thêm ngày giỗ / lễ gia đình'}</div>
            <div class="flex items-center gap-1.5">
              <button type="button" id="btn-export-family-ics" class="px-2 py-1 rounded-lg text-[11px] font-semibold text-white" style="background: var(--ios-tint);" title="Xuất nhắc lịch Âm 5 năm vào Apple/Google Calendar">Xuất .ics (5 năm)</button>
              <button type="button" id="btn-export-family" class="px-2 py-1 rounded-lg text-[11px] font-medium" style="background: var(--ios-fill); color: var(--ios-label);">JSON</button>
              <label class="px-2 py-1 rounded-lg text-[11px] font-medium cursor-pointer" style="background: var(--ios-fill); color: var(--ios-label);">
                Nhập
                <input type="file" id="input-import-family" accept=".json" class="hidden" />
              </label>
            </div>
          </div>
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5" aria-label="Mẫu thêm nhanh">
            ${FAM_PRESETS.map((pr, idx) => `<button type="button" class="fam-preset-chip" data-fam-preset="${idx}">${escapeHtml(pr.label)}</button>`).join('')}
          </div>
          <input id="fam-title" type="text" value="${escapeHtml(draft.title || '')}" placeholder="VD: Giỗ Ông Nội, Cúng Đầy tháng..." class="w-full px-3 py-2 rounded-xl text-xs border-0" style="background: var(--ios-fill); color: var(--ios-label);" />
          <div class="grid grid-cols-3 gap-2">
            <input id="fam-day" type="number" min="1" max="30" value="${escapeHtml(draft.lDay || '')}" placeholder="Ngày Âm" class="px-2.5 py-2 rounded-xl text-xs border-0" style="background: var(--ios-fill); color: var(--ios-label);" />
            <input id="fam-month" type="number" min="1" max="12" value="${escapeHtml(draft.lMonth || '')}" placeholder="Tháng Âm" class="px-2.5 py-2 rounded-xl text-xs border-0" style="background: var(--ios-fill); color: var(--ios-label);" />
            <select id="fam-category" class="px-2 py-2 rounded-xl text-xs border-0" style="background: var(--ios-fill); color: var(--ios-label);">
              <option value="gio" ${(draft.category || 'gio') === 'gio' ? 'selected' : ''}>Ngày Giỗ</option>
              <option value="mung-tho" ${draft.category === 'mung-tho' ? 'selected' : ''}>Mừng thọ</option>
              <option value="le-nha" ${draft.category === 'le-nha' ? 'selected' : ''}>Lễ gia đình</option>
              <option value="khac" ${draft.category === 'khac' ? 'selected' : ''}>Khác</option>
            </select>
          </div>
          <select id="fam-prayer" class="w-full px-3 py-2 rounded-xl text-xs border-0" style="background: var(--ios-fill); color: var(--ios-label);">
            ${prayerOptions}
          </select>
          <input id="fam-note" type="text" value="${escapeHtml(draft.note || '')}" placeholder="Ghi chú mâm cúng, người phụ trách (tùy chọn)..." class="w-full px-3 py-2 rounded-xl text-xs border-0" style="background: var(--ios-fill); color: var(--ios-label);" />
          <div class="flex items-center gap-2">
            <button type="button" id="btn-add-family-ev" class="flex-1 py-2 rounded-xl text-xs font-semibold text-white" style="background: var(--ios-tint);">${editId ? 'Cập nhật mục này' : 'Lưu vào Sổ tay Gia đình'}</button>
            ${editId ? `<button type="button" id="btn-cancel-fam-edit" class="px-3 py-2 rounded-xl text-xs font-semibold" style="background: var(--ios-fill); color: var(--ios-label);">Hủy</button>` : ''}
          </div>
        </div>

        ${enrichedAll.length > 0 ? `
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            ${FAM_CATS.map(fc => {
              const cnt = fc.id === 'all' ? enrichedAll.length : enrichedAll.filter(x => x.category === fc.id).length;
              return `<button type="button" data-fam-cat-filter="${fc.id}" class="cal-filter-pill ${famFilter === fc.id ? 'active' : ''}">${fc.label} (${cnt})</button>`;
            }).join('')}
          </div>
        ` : ''}

        ${enriched.length === 0 ? `
          <div class="ios-group p-6 text-center">
            <div class="text-[14px] font-semibold mb-1">${enrichedAll.length === 0 ? 'Chưa có ngày giỗ nào được lưu' : 'Không có mục nào thuộc nhóm này'}</div>
            <p class="text-xs leading-relaxed m-0" style="color: var(--ios-secondary);">Lưu ngày Âm lịch gia đình để ứng dụng tự đổi sang Dương lịch, đếm ngược ngày chuẩn bị và mở sẵn bài văn khấn + mâm lễ.</p>
          </div>
        ` : `
          <div class="ios-group">
            ${enriched.map(ev => {
              const cm = getCatMeta(ev.category);
              const iso = ev.occ ? `${ev.occ.solar.year}-${String(ev.occ.solar.month).padStart(2, '0')}-${String(ev.occ.solar.day).padStart(2, '0')}` : '';
              return `
                <div class="ios-row ios-row-plain items-start justify-between gap-2">
                  <div class="min-w-0 flex-1">
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <span class="fam-cat-badge" style="background: ${cm.bg}; color: ${cm.color};">${cm.label}</span>
                      <span class="text-[14.5px] font-semibold">${escapeHtml(ev.title)}</span>
                      ${ev.occ ? `<span class="px-2 py-0.5 rounded-full text-[10.5px] font-bold text-white" style="background: var(--ios-tint);">${ev.occ.daysLeft === 0 ? 'Hôm nay' : `Còn ${ev.occ.daysLeft} ngày`}</span>` : ''}
                    </div>
                    <div class="text-xs mt-0.5" style="color: var(--ios-secondary);">
                      Âm lịch: ${ev.lDay}/${ev.lMonth}${ev.occ ? ` · Dương lịch tới: ${ev.occ.solar.day}/${ev.occ.solar.month}/${ev.occ.solar.year}` : ''}
                    </div>
                    ${ev.note ? `<div class="text-[11.5px] mt-1" style="color: var(--ios-secondary);">Ghi chú: ${escapeHtml(ev.note)}</div>` : ''}
                    <div class="mt-2 flex flex-wrap items-center gap-2">
                      <button type="button" data-open-prayer-date="${iso}" data-open-prayer-id="${escapeHtml(ev.customId || 'tho-cung-to-tien')}" class="text-[11.5px] font-semibold" style="color: var(--ios-jade);">Văn khấn &amp; Mâm lễ →</button>
                      <button type="button" data-edit-family="${ev.id}" class="text-[11px] font-semibold px-2 py-0.5 rounded-md" style="background: var(--ios-fill); color: var(--ios-label);">Sửa</button>
                      <button type="button" data-export-single-ics="${ev.id}" class="ics-mini-btn" title="Xuất riêng ngày này ra tệp Lịch .ics (3 năm)">
                        <i data-lucide="download" class="w-3 h-3"></i><span>.ics</span>
                      </button>
                    </div>
                  </div>
                  <button type="button" data-del-family="${ev.id}" class="p-1.5 rounded-lg shrink-0" style="color: var(--ios-secondary);" aria-label="Xóa ngày giỗ">
                    <i data-lucide="x" class="w-4 h-4"></i>
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        `}
      `;
    }

    function buildHeritagePassportHtml() {
      const total = CUSTOMS.length;
      const readCount = state.readIds.filter(id => CUSTOMS.some(c => c.id === id)).length;
      const pct = Math.round((readCount / Math.max(1, total)) * 100);
      const rank = readCount >= total ? 'Đại sư Khảo cứu Nếp Việt'
        : readCount >= 45 ? 'Nhà khảo cứu Nếp Việt'
        : readCount >= 25 ? 'Người giữ nếp cổ truyền'
        : readCount >= 10 ? 'Khách du ngoạn Di sản'
        : 'Người mới nhập môn';

      const catStats = CATEGORIES.filter(c => c.id !== 'all').map(cat => {
        const inCat = CUSTOMS.filter(x => x.category === cat.id);
        const done = inCat.filter(x => state.readIds.includes(x.id)).length;
        const cpct = Math.round((done / Math.max(1, inCat.length)) * 100);
        return { ...cat, total: inCat.length, done, cpct };
      });

      const nextUnread = CUSTOMS.find(c => !state.readIds.includes(c.id));

      const REGION_GROUPS = [
        { id: 'Bắc Bộ', label: 'Bắc Bộ' },
        { id: 'Trung Bộ', label: 'Trung Bộ' },
        { id: 'Nam Bộ', label: 'Nam Bộ' },
        { id: 'Tây Nguyên', label: 'Tây Nguyên' },
        { id: 'Toàn quốc', label: 'Toàn quốc' }
      ];
      const regStats = REGION_GROUPS.map(rg => {
        const inReg = CUSTOMS.filter(x => (x.tags || []).some(t => t.includes(rg.id)));
        const done = inReg.filter(x => state.readIds.includes(x.id)).length;
        const rpct = Math.round((done / Math.max(1, inReg.length)) * 100);
        return { ...rg, total: inReg.length, done, rpct };
      });

      const unescoRead = CUSTOMS.filter(x => isUnescoCustom(x) && state.readIds.includes(x.id)).length;
      const hasBac = CUSTOMS.some(x => (x.tags || []).some(t => t.includes('Bắc Bộ')) && state.readIds.includes(x.id));
      const hasTrung = CUSTOMS.some(x => (x.tags || []).some(t => t.includes('Trung Bộ')) && state.readIds.includes(x.id));
      const hasNam = CUSTOMS.some(x => (x.tags || []).some(t => t.includes('Nam Bộ')) && state.readIds.includes(x.id));
      const trailsArr = (window.NEPVIET_DATA && window.NEPVIET_DATA.HERITAGE_TRAILS) || [];
      const trailsCompleted = trailsArr.filter(tr => (tr.customIds || []).length > 0 && tr.customIds.every(cid => state.readIds.includes(cid))).length;
      let notesCount = 0;
      try { notesCount = Object.keys(JSON.parse(localStorage.getItem('nepviet_custom_notes_v1') || '{}')).length; } catch (_) {}

      const badges = [
        { id: 'first-step', title: 'Khai tâm Nếp Việt', desc: 'Đọc bài phong tục đầu tiên', icon: 'sparkles', unlocked: readCount >= 1 },
        { id: 'unesco-envoy', title: 'Sứ giả UNESCO', desc: `Đọc ${Math.min(unescoRead, 3)}/3 di sản UNESCO`, icon: 'award', unlocked: unescoRead >= 3 },
        { id: 'three-regions', title: 'Hành giả 3 Miền', desc: 'Đọc đủ Bắc – Trung – Nam', icon: 'compass', unlocked: hasBac && hasTrung && hasNam },
        { id: 'trail-finisher', title: 'Trọn vẹn Hành trình', desc: `Hoàn tất ${trailsCompleted}/1 Hành trình`, icon: 'map-pin', unlocked: trailsCompleted >= 1 },
        { id: 'archivist', title: 'Nhà Lưu trữ', desc: 'Lưu ≥ 3 bài hoặc ghi chú/giỗ', icon: 'bookmark', unlocked: state.savedIds.length >= 3 || (state.familyEvents || []).length >= 1 || notesCount >= 1 },
        { id: 'master-scholar', title: 'Bách khoa Sống', desc: `Khám phá ${Math.min(readCount, 30)}/30 phong tục`, icon: 'book-open', unlocked: readCount >= 30 }
      ];
      const unlockedCount = badges.filter(b => b.unlocked).length;

      const badgesAndRegionsHtml = `
        <div id="passport-badges-section" class="ios-group p-4 space-y-3" style="border: 0.5px solid var(--ios-separator);">
          <div class="flex items-center justify-between gap-2">
            <div>
              <div class="text-[11px] font-semibold uppercase tracking-wider" style="color: var(--ios-tint);">Bộ sưu tập thành tựu</div>
              <div class="editorial-serif text-[17px] font-bold">Huy hiệu Di sản</div>
            </div>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold" style="background: var(--ios-tint-soft); color: var(--ios-tint);">${unlockedCount}/${badges.length}</span>
          </div>
          <div class="passport-badge-grid">
            ${badges.map(b => `
              <div class="passport-badge-card ${b.unlocked ? 'is-unlocked' : 'is-locked'}" data-badge-id="${b.id}">
                <span class="passport-badge-icon" style="background: ${b.unlocked ? 'var(--ios-tint-soft)' : 'var(--ios-fill)'}; color: ${b.unlocked ? 'var(--ios-tint)' : 'var(--ios-secondary)'};">
                  <i data-lucide="${b.icon}" class="w-4 h-4"></i>
                </span>
                <div class="min-w-0">
                  <div class="text-[12px] font-semibold leading-snug" style="color: var(--ios-label);">${b.title}</div>
                  <div class="text-[10.5px] leading-snug mt-0.5" style="color: var(--ios-secondary);">${b.desc}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div id="passport-regions-section" class="ios-group p-4 space-y-2.5" style="border: 0.5px solid var(--ios-separator);">
          <div class="text-[12px] font-semibold" style="color: var(--ios-secondary);">Tiến độ đọc theo Vùng miền</div>
          <div class="space-y-2">
            ${regStats.map(rs => `
              <div class="passport-region-row">
                <div class="flex items-center justify-between text-[12px]">
                  <span class="font-medium" style="color: var(--ios-label);">${rs.label}</span>
                  <span class="tabular-nums font-semibold" style="color: var(--ios-jade);">${rs.done}/${rs.total} (${rs.rpct}%)</span>
                </div>
                <div class="w-full h-1.5 rounded-full overflow-hidden" style="background: var(--ios-fill);">
                  <div class="h-full rounded-full transition-all" style="width: ${rs.rpct}%; background: var(--ios-jade);"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      return `
        <div class="ios-group p-4 space-y-3" style="border: 1px solid var(--ios-separator);">
          <div class="flex items-center justify-between gap-2">
            <div>
              <div class="text-[11px] font-semibold uppercase tracking-wider" style="color: var(--ios-amber);">Hộ chiếu Di sản Việt Nam</div>
              <div class="editorial-serif text-[19px] font-bold mt-0.5">${rank}</div>
            </div>
            <div class="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0" style="background: var(--ios-amber-soft); color: var(--ios-amber);">
              <i data-lucide="award" class="w-5 h-5"></i>
            </div>
          </div>
          <div>
            <div class="flex items-center justify-between text-xs mb-1">
              <span style="color: var(--ios-secondary);">Tiến độ khám phá</span>
              <span class="font-bold" style="color: var(--ios-tint);">${readCount}/${total} phong tục (${pct}%)</span>
            </div>
            <div class="w-full h-2 rounded-full overflow-hidden" style="background: var(--ios-fill);">
              <div class="h-full rounded-full transition-all" style="width: ${pct}%; background: linear-gradient(90deg, var(--ios-tint), var(--ios-amber));"></div>
            </div>
          </div>
          ${nextUnread ? `
            <button type="button" data-open-custom="${nextUnread.id}" class="w-full py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-between" style="background: var(--ios-tint-soft); color: var(--ios-tint);">
              <span class="truncate">Đọc tiếp chưa khám phá: ${nextUnread.title}</span>
              <i data-lucide="chevron-right" class="w-4 h-4 shrink-0"></i>
            </button>
          ` : `
            <div class="text-xs font-semibold text-center py-1.5 rounded-xl" style="background: var(--ios-jade-soft); color: var(--ios-jade);">Chúc mừng! Bạn đã khám phá trọn bộ ${total} phong tục Việt Nam.</div>
          `}
        </div>

        <div class="ios-group p-3.5 space-y-3">
          <div class="text-xs font-semibold uppercase tracking-wider" style="color: var(--ios-secondary);">Huy hiệu 7 mảng di sản</div>
          ${catStats.map(cs => `
            <div>
              <div class="flex items-center justify-between text-xs mb-1">
                <span class="font-medium">${cs.name}</span>
                <span style="color: ${cs.done === cs.total ? 'var(--ios-jade)' : 'var(--ios-secondary)'}; font-weight: 600;">
                  ${cs.done}/${cs.total} ${cs.done === cs.total ? '★ Hoàn thành' : ''}
                </span>
              </div>
              <div class="w-full h-1.5 rounded-full overflow-hidden" style="background: var(--ios-fill);">
                <div class="h-full rounded-full" style="width: ${cs.cpct}%; background: ${cs.color};"></div>
              </div>
            </div>
          `).join('')}
        </div>
      
        ${badgesAndRegionsHtml}
      `;
    }

    // =========================================================================
    // 6. SYNC GLOBAL UI ATTRIBUTES
    // =========================================================================
    function syncGlobalPreferences() {
      document.body.setAttribute('data-citations', String(state.showCitations));
      document.documentElement.classList.toggle('dark', state.darkMode);
      document.documentElement.classList.toggle('sepia', !state.darkMode && state.sepiaMode);
      document.documentElement.setAttribute('data-font', state.fontSize);
      document.documentElement.setAttribute('data-font-family', state.fontFamily);
      document.documentElement.setAttribute('data-read-width', state.readWidth || 'md');
      document.documentElement.setAttribute('data-lh', state.lineHeight || 'md');

      toggleCitationsNavEl.setAttribute('aria-checked', String(state.showCitations));
      toggleCitationsSheetEl.setAttribute('aria-checked', String(state.showCitations));
      toggleDarkSheetEl.setAttribute('aria-checked', String(state.darkMode));
      const sepiaSwitchEl = document.getElementById('toggle-sepia-sheet');
      if (sepiaSwitchEl) sepiaSwitchEl.setAttribute('aria-checked', String(!state.darkMode && state.sepiaMode));

      document.querySelectorAll('#font-family-seg .ios-seg-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.family === state.fontFamily);
      });
      document.querySelectorAll('#font-size-seg .ios-seg-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.size === state.fontSize);
      });
      document.querySelectorAll('#tts-engine-seg .ios-seg-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.engine === state.ttsEngine);
      });
      const activeTheme = state.darkMode ? 'dark' : (state.sepiaMode ? 'sepia' : 'light');
      document.querySelectorAll('[data-qr-theme]').forEach(btn => btn.classList.toggle('active', btn.dataset.qrTheme === activeTheme));
      document.querySelectorAll('[data-qr-size]').forEach(btn => btn.classList.toggle('active', btn.dataset.qrSize === state.fontSize));
      document.querySelectorAll('[data-qr-family]').forEach(btn => btn.classList.toggle('active', btn.dataset.qrFamily === state.fontFamily));
      document.querySelectorAll('[data-qr-width]').forEach(btn => btn.classList.toggle('active', btn.dataset.qrWidth === (state.readWidth || 'md')));
      document.querySelectorAll('[data-qr-lh]').forEach(btn => btn.classList.toggle('active', btn.dataset.qrLh === (state.lineHeight || 'md')));
      const qrCiteBtn = document.getElementById('toggle-citations-qr');
      if (qrCiteBtn) qrCiteBtn.setAttribute('aria-checked', String(state.showCitations));
      const cfgFields = document.getElementById('vieneu-config-fields');
      if (cfgFields) cfgFields.classList.toggle('hidden', state.ttsEngine !== 'vieneu');
      const epInput = document.getElementById('vieneu-endpoint-input');
      if (epInput && document.activeElement !== epInput) epInput.value = state.vieneuEndpoint;
      const voiceSel = document.getElementById('vieneu-voice-select');
      if (voiceSel) voiceSel.value = state.vieneuVoice;
      const quickVoiceSel = document.getElementById('tts-voice-quick');
      if (quickVoiceSel) quickVoiceSel.value = state.vieneuVoice;
      const provSel = document.getElementById('tts-provider-select');
      if (provSel) provSel.value = state.ttsProvider || 'auto';
      const thSwitch = document.getElementById('toggle-thumbs-sheet');
      if (thSwitch) {
        thSwitch.classList.toggle('on', Boolean(state.showThumbnails));
        thSwitch.setAttribute('aria-checked', String(Boolean(state.showThumbnails)));
      }
      const keyInput = document.getElementById('vieneu-apikey-input');
      if (keyInput && document.activeElement !== keyInput) keyInput.value = state.vieneuApiKey;

      // Update saved badge
      if (state.savedIds.length > 0) {
        savedBadgeEl.textContent = String(state.savedIds.length);
        savedBadgeEl.classList.remove('hidden');
      } else {
        savedBadgeEl.classList.add('hidden');
      }
    }

    // =========================================================================
    // 7. RENDER SIDEBAR (MASTER VIEW)
    // =========================================================================
    function renderTabs() {
      document.querySelectorAll('.tab-btn').forEach(btn => {
        const active = btn.dataset.tab === state.activeTab;
        btn.style.color = active ? 'var(--ios-tint)' : 'var(--ios-secondary)';
      });
    }

    function renderCategoryPills() {
      if (state.activeTab !== 'explore') {
        categoryPillsEl.classList.add('hidden');
        return;
      }
      categoryPillsEl.classList.remove('hidden');
      categoryPillsEl.innerHTML = CATEGORIES.map(cat => {
        const isActive = state.selectedCategory === cat.id;
        return `
          <button type="button" data-cat="${cat.id}"
            class="cat-pill shrink-0 px-3 py-1.5 rounded-full text-[13px] font-medium transition"
            style="background: ${isActive ? 'var(--ios-tint)' : 'var(--ios-fill)'}; color: ${isActive ? '#FFFFFF' : 'var(--ios-label)'};">
            ${cat.name}
          </button>
        `;
      }).join('');
    }

    function renderSidebar() {
      renderTabs();
      renderCategoryPills();

      const showSearch = state.activeTab === 'explore' || (state.activeTab === 'saved' && state.savedSubTab === 'bookmarks');
      searchWrapEl.classList.toggle('hidden', !showSearch);
      searchClearEl.classList.toggle('hidden', !state.searchQuery);

      if (state.activeTab === 'explore') {
        sidebarTitleEl.textContent = 'Khám phá';
        const items = getFilteredCustoms();
        sidebarCountEl.textContent = `${items.length} phong tục`;

        let html = '';

        // P1: Quick Filter Chips
        const qfDefs = [
          { id: 'all', label: 'Tất cả' },
          { id: 'unesco', label: 'UNESCO' },
          { id: 'prayer', label: 'Có văn khấn' },
          { id: 'checklist', label: 'Có checklist' },
          { id: 'unread', label: 'Chưa đọc' }
        ];
        html += `
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            ${qfDefs.map(qf => `<button type="button" class="quick-filter-chip ${state.quickFilter === qf.id ? 'active' : ''}" data-quick-filter="${qf.id}">${qf.label}</button>`).join('')}
          </div>
        `;

        // Gói C: Dynamic Daily Featured Card ("Phong tục hôm nay") rotating deterministically by day-of-year
        if (!state.searchQuery && state.selectedCategory === 'all' && state.quickFilter === 'all' && CUSTOMS.length) {
          const _now = new Date();
          const _start = new Date(_now.getFullYear(), 0, 0);
          const _doy = Math.floor((_now - _start) / 86400000);
          const dailyPick = CUSTOMS[_doy % CUSTOMS.length];
          const dailyPhoto = CUSTOM_PHOTOS[dailyPick.id] && CUSTOM_PHOTOS[dailyPick.id].src ? CUSTOM_PHOTOS[dailyPick.id].src : IMAGES.hero;
          const dailyCat = getCategoryMeta(dailyPick.category);
          html += `
            <article class="ios-group overflow-hidden cursor-pointer" style="border: 0.5px solid var(--ios-separator);" data-open-custom="${dailyPick.id}">
              <div class="h-36 w-full overflow-hidden relative">
                <img src="${dailyPhoto}" alt="${escapeHtml(dailyPick.title)}" class="w-full h-full object-cover" />
              </div>
              <div class="p-3.5">
                <div class="flex items-center justify-between gap-2 mb-1.5">
                  <span class="featured-daily-badge">Phong tục hôm nay</span>
                  <span class="text-[11px] font-medium tabular-nums" style="color: var(--ios-secondary);">~${estimateReadingMinutes(dailyPick)} phút đọc</span>
                </div>
                <div class="editorial-serif text-[19px] font-semibold leading-snug">${escapeHtml(dailyPick.title)}</div>
                <p class="text-xs leading-relaxed mt-1 mb-2.5 line-clamp-2" style="color: var(--ios-secondary);">${escapeHtml(dailyPick.subtitle || dailyPick.summary)}</p>
                <div class="flex items-center justify-between pt-2 text-xs" style="border-top: 0.5px solid var(--ios-separator); color: var(--ios-secondary);">
                  <span style="color: ${dailyCat.color}; font-weight: 600;">${dailyCat.name}</span>
                  <span class="font-semibold" style="color: var(--ios-tint);">Đọc bài</span>
                </div>
              </div>
            </article>
          `;
        }

        if (items.length === 0) {
          html += `
            <div class="ios-group p-8 text-center">
              <div class="w-11 h-11 rounded-2xl mx-auto mb-3 flex items-center justify-center" style="background: var(--ios-fill); color: var(--ios-secondary);">
                <i data-lucide="search-x" class="w-5 h-5"></i>
              </div>
              <div class="text-[15px] font-semibold mb-1">Không tìm thấy phong tục phù hợp</div>
              <p class="text-xs mb-3" style="color: var(--ios-secondary);">Thử từ khóa khác như "Tết", "cưới hỏi", "Hùng Vương" hoặc "Đoan Ngọ".</p>
              <button type="button" id="btn-reset-filter" class="px-4 py-1.5 rounded-full text-xs font-semibold text-white" style="background: var(--ios-tint);">Xem tất cả</button>
            </div>
          `;
        } else {
          if (!state.searchQuery.trim() && window.NEPVIET_DATA && Array.isArray(window.NEPVIET_DATA.HERITAGE_TRAILS)) {
            const readCountNow = state.readIds.length;
            const totalCustomsNow = CUSTOMS.length;
            const firstProverbId = (window.NEPVIET_DATA.FOLK_PROVERBS && window.NEPVIET_DATA.FOLK_PROVERBS[0])
              ? window.NEPVIET_DATA.FOLK_PROVERBS[0].id
              : 'pv-001';
            const smartPrepHtml = (typeof window.__buildSmartLunarPrepHtml === 'function')
              ? window.__buildSmartLunarPrepHtml()
              : '';
            html += `
              ${smartPrepHtml}
              <div class="explore-quick-grid" aria-label="Công cụ khám phá nhanh">
                <button type="button" class="explore-quick-tile" data-open-trails="1">
                  <div class="explore-tile-head">
                    <span class="nv-tool-ico"><i data-lucide="compass" class="w-4 h-4"></i></span>
                    <span class="nv-tool-meta">${readCountNow}/${totalCustomsNow}</span>
                  </div>
                  <div class="explore-tile-title">Hành trình di sản</div>
                  <div class="explore-tile-sub">8 lộ trình dẫn đọc</div>
                </button>
                <button type="button" class="explore-quick-tile" data-open-compare="1">
                  <div class="explore-tile-head">
                    <span class="nv-tool-ico"><i data-lucide="columns-3" class="w-4 h-4"></i></span>
                    <span class="nv-tool-meta">14 mục</span>
                  </div>
                  <div class="explore-tile-title">Đối chiếu 3 miền</div>
                  <div class="explore-tile-sub">So sánh Bắc – Trung – Nam</div>
                </button>
                <button type="button" class="explore-quick-tile" data-open-life-events="1">
                  <div class="explore-tile-head">
                    <span class="nv-tool-ico"><i data-lucide="calendar-days" class="w-4 h-4"></i></span>
                    <span class="nv-tool-meta">8 nghi lễ</span>
                  </div>
                  <div class="explore-tile-title">Sự kiện vòng đời</div>
                  <div class="explore-tile-sub">Cưới hỏi, đầy tháng, giỗ</div>
                </button>
                <button type="button" class="explore-quick-tile" data-open-audio-studio="1">
                  <div class="explore-tile-head">
                    <span class="nv-tool-ico"><i data-lucide="headphones" class="w-4 h-4"></i></span>
                    <span class="nv-tool-meta">8 kênh</span>
                  </div>
                  <div class="explore-tile-title">Podcast &amp; Thư mục</div>
                  <div class="explore-tile-sub">Nghe đọc và bộ sưu tập</div>
                </button>
                <button type="button" class="explore-quick-tile" data-open-solar-terms="1">
                  <div class="explore-tile-head">
                    <span class="nv-tool-ico"><i data-lucide="sun" class="w-4 h-4"></i></span>
                    <span class="nv-tool-meta">4 mùa</span>
                  </div>
                  <div class="explore-tile-title">24 Tiết khí</div>
                  <div class="explore-tile-sub">Vòng tròn nông lịch cổ</div>
                </button>
                <button type="button" class="explore-quick-tile" data-open-feast-planner="1">
                  <div class="explore-tile-head">
                    <span class="nv-tool-ico"><i data-lucide="utensils" class="w-4 h-4"></i></span>
                    <span class="nv-tool-meta">18 dịp</span>
                  </div>
                  <div class="explore-tile-title">Mâm cỗ 3 miền</div>
                  <div class="explore-tile-sub">Thực đơn và danh sách chợ</div>
                </button>
                <button type="button" class="explore-quick-tile" data-open-family-tree="1">
                  <div class="explore-tile-head">
                    <span class="nv-tool-ico"><i data-lucide="git-branch" class="w-4 h-4"></i></span>
                    <span class="nv-tool-meta">5 đời</span>
                  </div>
                  <div class="explore-tile-title">Cây Gia phả</div>
                  <div class="explore-tile-sub">Sơ đồ họ hàng cá nhân</div>
                </button>
                <button type="button" class="explore-quick-tile" data-open-kinship="1">
                  <div class="explore-tile-head">
                    <span class="nv-tool-ico"><i data-lucide="users" class="w-4 h-4"></i></span>
                    <span class="nv-tool-meta">42 vai</span>
                  </div>
                  <div class="explore-tile-title">Xưng hô họ hàng</div>
                  <div class="explore-tile-sub">Tra nhanh nội và ngoại</div>
                </button>
                <button type="button" class="explore-quick-tile" data-open-proverbs-hub="all" style="grid-column: span 2 / span 2;">
                  <div class="explore-tile-head">
                    <span class="nv-tool-ico" style="color: var(--ios-tint);"><i data-lucide="quote" class="w-4 h-4"></i></span>
                    <span class="nv-tool-meta" style="color: var(--ios-tint);">360 câu · 12 chủ đề</span>
                  </div>
                  <div class="explore-tile-title">Kho Ca dao &amp; Tục ngữ</div>
                  <div class="explore-tile-sub">Câu tục ngữ mỗi ngày, xuất ảnh PNG và mini-game ghép câu</div>
                </button>
              </div>
              <button type="button" id="open-gallery-bar" class="gallery-trigger-bar" data-open-gallery="1">
                <div class="flex items-center gap-2.5 min-w-0">
                  <span class="ios-squircle shrink-0" style="background: var(--ios-tint-soft); color: var(--ios-tint);">
                    <i data-lucide="image" class="w-4 h-4"></i>
                  </span>
                  <div class="min-w-0">
                    <div class="text-[13.5px] font-semibold truncate" style="color: var(--ios-label);">Thư viện Ảnh Di sản</div>
                    <div class="text-[11px] truncate" style="color: var(--ios-secondary);">Duyệt 140 ảnh biên tập &amp; 20 bộ ảnh cận cảnh</div>
                  </div>
                </div>
                <span class="explore-tile-badge shrink-0" style="background: var(--ios-tint-soft); color: var(--ios-tint);">140 ảnh</span>
              </button>
              <button type="button" id="open-prayer-hub-bar" class="gallery-trigger-bar" data-open-prayer-hub="1">
                <div class="flex items-center gap-2.5 min-w-0">
                  <span class="ios-squircle shrink-0" style="background: var(--ios-jade-soft); color: var(--ios-jade);">
                    <i data-lucide="scroll-text" class="w-4 h-4"></i>
                  </span>
                  <div class="min-w-0">
                    <div class="text-[13.5px] font-semibold truncate" style="color: var(--ios-label);">Trợ lý Văn khấn 2.0</div>
                    <div class="text-[11px] truncate" style="color: var(--ios-secondary);">65 bài khấn cổ truyền · Tự điền Âm lịch &amp; Mâm lễ</div>
                  </div>
                </div>
                <span class="explore-tile-badge shrink-0" style="background: var(--ios-jade-soft); color: var(--ios-jade);">65 bài</span>
              </button>
            `;
          }
          html += `
            <div>
              <div class="text-xs font-medium px-2 pb-1.5" style="color: var(--ios-secondary);">Danh sách phong tục</div>
              <div class="ios-group">
                ${items.map(item => {
                  const cat = getCategoryMeta(item.category);
                  const selected = item.id === state.selectedCustomId;
                  const saved = state.savedIds.includes(item.id);
                  const isRead = state.readIds.includes(item.id);
                  return `
                    <div class="ios-row ios-row-clickable ${selected ? 'ios-row-selected' : ''}" data-open-custom="${item.id}">
                      ${state.showThumbnails && CUSTOM_PHOTOS[item.id] && CUSTOM_PHOTOS[item.id].src
                        ? `<span class="sidebar-thumb-wrap"><img src="${CUSTOM_PHOTOS[item.id].src}" alt="${escapeHtml(item.title)}" class="sidebar-thumb" loading="lazy" decoding="async" />${isRead ? '<span class="sidebar-read-dot" title="Đã đọc"></span>' : ''}</span>`
                        : `<span class="sidebar-thumb-wrap"><span class="ios-squircle" style="background: ${cat.bg}; color: ${cat.color};"><i data-lucide="${item.icon}" class="w-4 h-4"></i></span>${isRead ? '<span class="sidebar-read-dot" title="Đã đọc"></span>' : ''}</span>`
                      }
                      <div class="min-w-0 flex-1">
                        <div class="flex items-center gap-1.5">
                          <span class="text-[15px] font-semibold truncate">${state.searchQuery.trim() ? highlightMatchText(item.title, state.searchQuery) : escapeHtml(item.title)}</span>
                          ${saved ? '<i data-lucide="bookmark" class="w-3.5 h-3.5 shrink-0 fill-current" style="color: var(--ios-tint);"></i>' : ''}
                        </div>
                        ${(() => {
                          const snip = state.searchQuery.trim() ? buildSearchSnippet(item, state.searchQuery) : '';
                          return snip
                            ? `<div class="text-xs line-clamp-2 mt-0.5 leading-snug" style="color: var(--ios-secondary);">${snip}</div>`
                            : `<div class="text-xs truncate mt-0.5" style="color: var(--ios-secondary);">${state.searchQuery.trim() ? highlightMatchText(item.subtitle, state.searchQuery) : escapeHtml(item.subtitle)}</div>`;
                        })()}
                      </div>
                      <i data-lucide="chevron-right" class="w-4 h-4 shrink-0" style="color: var(--ios-tertiary);"></i>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }

        sidebarContentEl.innerHTML = html;
      } else if (state.activeTab === 'map') {
        sidebarTitleEl.textContent = 'Bản đồ Văn hóa';
        const regionHubs = state.selectedMapRegion === 'all'
          ? CULTURAL_HUBS
          : CULTURAL_HUBS.filter(h => h.region === state.selectedMapRegion);
        const visibleHubs = (!state.selectedMapHeritage || state.selectedMapHeritage === 'all')
          ? regionHubs
          : regionHubs.filter(h => (HUB_HERITAGE_MAP[h.id] || 'quoc-gia') === state.selectedMapHeritage);
        const activeHub = visibleHubs.find(h => h.id === state.selectedHubId) || visibleHubs[0];
        if (activeHub) state.selectedHubId = activeHub.id;
        sidebarCountEl.textContent = `${visibleHubs.length} điểm di sản`;

        const hubCustoms = activeHub
          ? CUSTOMS.filter(c => activeHub.customIds.includes(c.id))
          : [];

        sidebarContentEl.innerHTML = `
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            ${MAP_REGIONS.map(r => {
              const active = state.selectedMapRegion === r.id;
              return `<button type="button" data-map-region="${r.id}" class="shrink-0 px-3 py-1.5 rounded-full text-[12.5px] font-medium transition" style="background: ${active ? 'var(--ios-tint)' : 'var(--ios-fill)'}; color: ${active ? '#FFFFFF' : 'var(--ios-label)'};">${r.name}</button>`;
            }).join('')}
          </div>

          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            ${MAP_HERITAGE_FILTERS.map(f => {
              const active = (state.selectedMapHeritage || 'all') === f.id;
              return `<button type="button" data-map-heritage="${f.id}" class="shrink-0 px-2.5 py-1 rounded-full text-[11.5px] font-medium transition" style="background: ${active ? 'var(--ios-jade)' : 'var(--ios-fill)'}; color: ${active ? '#FFFFFF' : 'var(--ios-label-2)'};">${f.name}</button>`;
            }).join('')}
          </div>

          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5" aria-label="Chế độ ranh giới hành chính">
            ${[
              { id: 'compare', name: 'Song song (34 + 63)' },
              { id: 'new', name: 'Sau sáp nhập (34)' },
              { id: 'old', name: 'Trước sáp nhập (63)' }
            ].map(m => {
              const active = (state.mapAdminMode || 'compare') === m.id;
              return `<button type="button" data-map-admin="${m.id}" class="shrink-0 px-2.5 py-1 rounded-full text-[11.5px] font-medium transition" style="background: ${active ? 'var(--ios-label)' : 'var(--ios-fill)'}; color: ${active ? 'var(--ios-surface)' : 'var(--ios-secondary)'};">${m.name}</button>`;
            }).join('')}
          </div>

          <div class="vn-map-search-wrap">
            <i data-lucide="search" class="w-4 h-4" style="position:absolute; left:11px; top:50%; transform:translateY(-50%); color:var(--ios-secondary); pointer-events:none;"></i>
            <input id="vn-map-search-input" type="search" class="vn-map-search-input" placeholder="Tìm tỉnh cũ hoặc mới (vd: Hà Giang, Bắc Ninh, Phú Quốc...)" autocomplete="off" />
            <div id="vn-map-search-results" class="vn-map-search-results" role="listbox" aria-label="Kết quả tìm tỉnh thành"></div>
          </div>

          <div class="ios-group p-2">
            <div class="vn-map-frame">
              <div class="vn-map-controls" aria-label="Điều khiển bản đồ">
                <div class="vn-map-ctrl-group">
                  <button type="button" id="btn-map-zoom-in" class="vn-map-ctrl-btn" title="Phóng to trong khung" aria-label="Phóng to">+</button>
                  <button type="button" id="btn-map-zoom-out" class="vn-map-ctrl-btn" title="Thu nhỏ trong khung" aria-label="Thu nhỏ">−</button>
                  <button type="button" id="btn-map-zoom-reset" class="vn-map-ctrl-btn" title="Đặt lại tỷ lệ 1:1" aria-label="Đặt lại khung nhìn">
                    <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
                  </button>
                </div>
                <div class="vn-map-ctrl-group">
                  <button type="button" id="btn-toggle-map-zoom" class="vn-map-ctrl-btn" title="${state.mapExpanded ? 'Thu gọn chiều cao khung' : 'Mở rộng chiều cao khung'}" aria-label="${state.mapExpanded ? 'Thu gọn khung bản đồ' : 'Mở rộng khung bản đồ'}">
                    <i data-lucide="${state.mapExpanded ? 'minimize-2' : 'maximize-2'}" class="w-3.5 h-3.5"></i>
                  </button>
                </div>
              </div>
              <div id="vn-map-prov-pill" class="vn-map-prov-pill" role="status" aria-live="polite"></div>
              <div id="vn-map-scale" class="vn-map-scale-bar">
                <span id="vn-map-scale-label" class="vn-map-scale-label">200 km</span>
                <div id="vn-map-scale-line" class="vn-map-scale-line" style="width: 48px;"></div>
              </div>
              <span id="vn-map-zoom-pill" class="vn-map-zoom-pill">1.0×</span>
              <div id="vn-vector-map" class="vn-map-box ${state.mapExpanded ? 'expanded' : ''} mode-${state.mapAdminMode || 'compare'} ${state.selectedMapRegion !== 'all' ? 'is-region-view' : ''}">
                <div class="absolute inset-0 flex items-center justify-center text-xs" style="color: var(--ios-secondary);">Đang tải bản đồ Việt Nam...</div>
              </div>
            </div>
            <div class="vn-map-legend" style="flex-direction: column; align-items: stretch; gap: 4px;">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="vn-map-legend-items">
                  <span><span class="vn-map-legend-dot" style="background: #B45309; box-shadow: 0 0 0 1.5px rgba(212,175,55,0.45);"></span>UNESCO</span>
                  <span><span class="vn-map-legend-dot" style="background: #1B5E58;"></span>Quốc gia</span>
                  <span><span class="vn-map-legend-dot" style="background: var(--ios-tint);"></span>Đang chọn</span>
                </div>
                <span class="text-[10.5px] opacity-80">Phóng to để hiện tên tỉnh</span>
              </div>
              <div class="vn-map-legend-items" style="font-size: 10.5px; opacity: 0.9;">
                <span><span class="vn-map-legend-line solid"></span>Ranh giới mới (34 tỉnh)</span>
                <span><span class="vn-map-legend-line dashed"></span>Ranh giới cũ trước sáp nhập (63)</span>
              </div>
            </div>
          </div>

          <div id="vn-map-province-panel"></div>

          ${activeHub ? `
            <div class="ios-group p-3.5">
              <div class="flex items-center gap-2 mb-1">
                <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background: var(--ios-tint);"></span>
                <span class="text-[15px] font-bold">${activeHub.name}</span>
                <span class="text-xs px-2 py-0.5 rounded-md font-medium" style="background: var(--ios-tint-soft); color: var(--ios-tint);">${activeHub.label}</span>
              </div>
              <p class="text-xs leading-relaxed m-0" style="color: var(--ios-secondary);">${activeHub.desc}</p>
            </div>
            <div>
              <div class="text-xs font-medium px-2 pb-1.5" style="color: var(--ios-secondary);">Phong tục gắn với ${activeHub.name} (${hubCustoms.length})</div>
              <div class="ios-group">
                ${hubCustoms.map(item => {
                  const cat = getCategoryMeta(item.category);
                  const selected = item.id === state.selectedCustomId;
                  return `
                    <div class="ios-row ios-row-clickable ${selected ? 'ios-row-selected' : ''}" data-open-custom="${item.id}">
                      <span class="ios-squircle" style="background: ${cat.bg}; color: ${cat.color};">
                        <i data-lucide="${item.icon}" class="w-4 h-4"></i>
                      </span>
                      <div class="min-w-0 flex-1">
                        <div class="text-[14.5px] font-semibold truncate">${item.title}</div>
                        <div class="text-xs truncate mt-0.5" style="color: var(--ios-secondary);">${item.lunarTime}</div>
                      </div>
                      <i data-lucide="chevron-right" class="w-4 h-4 shrink-0" style="color: var(--ios-tertiary);"></i>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}
        `;

        renderVietnamMap(visibleHubs, activeHub ? activeHub.id : null);
      } else if (state.activeTab === 'calendar') {
        sidebarTitleEl.textContent = 'Tiết lễ & Mùa vụ';
        const filteredEvents = state.selectedSeason === 'all'
          ? LUNAR_EVENTS
          : LUNAR_EVENTS.filter(ev => ev.season === state.selectedSeason);
        sidebarCountEl.textContent = `${filteredEvents.length} mốc lễ`;

        sidebarContentEl.innerHTML = `
          ${buildLunarTodayCardHtml()}
          ${buildLunarMonthGridHtml()}
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            ${SEASON_FILTERS.map(sf => {
              const active = state.selectedSeason === sf.id;
              return `<button type="button" data-season="${sf.id}" class="shrink-0 px-3 py-1.5 rounded-full text-[12.5px] font-medium transition" style="background: ${active ? 'var(--ios-tint)' : 'var(--ios-fill)'}; color: ${active ? '#FFFFFF' : 'var(--ios-label)'};">${sf.name}</button>`;
            }).join('')}
          </div>
          <div class="feast-trigger-card" data-open-feast="tet-nguyen-dan" role="button" tabindex="0">
            <span class="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style="background: var(--ios-tint-soft); color: var(--ios-tint);">
              <i data-lucide="utensils" class="w-5 h-5"></i>
            </span>
            <div class="min-w-0 flex-1">
              <div class="text-[14.5px] font-semibold leading-snug">Mâm cỗ &amp; Lễ vật 3 miền</div>
              <div class="text-[12px] mt-0.5 leading-snug" style="color: var(--ios-secondary);">Đối chiếu 10 mâm lễ tiêu biểu Bắc – Trung – Nam &amp; checklist đi chợ</div>
            </div>
            <i data-lucide="chevron-right" class="w-4 h-4 shrink-0" style="color: var(--ios-tertiary);"></i>
          </div>
          <div class="feast-trigger-card" data-open-family-lunar="1" role="button" tabindex="0">
            <span class="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style="background: var(--ios-jade-soft); color: var(--ios-jade);">
              <i data-lucide="calendar-days" class="w-5 h-5"></i>
            </span>
            <div class="min-w-0 flex-1">
              <div class="text-[14.5px] font-semibold leading-snug">Sổ tay Ngày Giỗ &amp; Lễ gia đình</div>
              <div id="family-lunar-card-sub" class="text-[12px] mt-0.5 leading-snug" style="color: var(--ios-secondary);">${typeof getFamilyLunarSummaryText === 'function' ? getFamilyLunarSummaryText() : 'Lưu ngày giỗ Âm lịch, tự quy đổi Dương lịch & xuất .ics'}</div>
            </div>
            <i data-lucide="chevron-right" class="w-4 h-4 shrink-0" style="color: var(--ios-tertiary);"></i>
          </div>
          <div class="ios-group p-3.5 flex items-center gap-3">
            <img src="${IMAGES.tet}" alt="Bánh chưng xanh và giò lụa ngày Tết cổ truyền" class="w-16 h-16 rounded-xl object-cover shrink-0" />
            <div>
              <div class="text-[15px] font-semibold">Chu kỳ lễ tiết & Vòng đời</div>
              <div class="text-xs mt-0.5 leading-relaxed" style="color: var(--ios-secondary);">
                Lọc theo bốn mùa Xuân – Hạ – Thu – Đông hoặc các mốc vòng đời con người.
              </div>
            </div>
          </div>
          <div class="ios-group">
            ${filteredEvents.map((ev, idx) => `
              <div class="ios-row ios-row-clickable ios-row-plain items-start" data-open-custom="${ev.customId}">
                <div class="w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5" style="background: var(--ios-tint-soft); color: var(--ios-tint);">${idx + 1}</div>
                <div class="min-w-0 flex-1">
                  <div class="text-xs font-semibold" style="color: var(--ios-tint);">${ev.month}</div>
                  <div class="text-[15px] font-semibold mt-0.5">${ev.title}</div>
                  <div class="text-xs mt-0.5 leading-relaxed" style="color: var(--ios-secondary);">${ev.desc}</div>
                  ${(ev.quickPrep || EVENT_QUICK_PREP[ev.customId]) ? `<div class="text-[11.5px] mt-1 leading-snug" style="color: var(--ios-jade);"><strong>Chuẩn bị nhanh:</strong> ${escapeHtml(ev.quickPrep || EVENT_QUICK_PREP[ev.customId])}</div>` : ''}
                </div>
                <i data-lucide="chevron-right" class="w-4 h-4 shrink-0 mt-1" style="color: var(--ios-tertiary);"></i>
              </div>
            `).join('')}
          </div>
        `;
      } else if (state.activeTab === 'sources') {
        sidebarTitleEl.textContent = 'Nguồn tài liệu';
        const allSources = Object.values(SOURCES);
        const sourceList = state.selectedSourceGroup === 'all'
          ? allSources
          : allSources.filter(s => s.sourceGroup === state.selectedSourceGroup);
        sidebarCountEl.textContent = `${sourceList.length}/${allSources.length} nguồn`;

        sidebarContentEl.innerHTML = `
          <div class="ios-group p-3.5 flex items-center justify-between gap-3">
            <div>
              <div class="text-[14px] font-semibold">Trích dẫn trong bài viết</div>
              <div class="text-xs mt-0.5" style="color: var(--ios-secondary);">
                ${state.showCitations ? 'Đang hiển thị số trích dẫn và mục tài liệu' : 'Đang ẩn theo thiết lập mặc định'}
              </div>
            </div>
            <button type="button" id="toggle-citations-sources" role="switch" aria-checked="${state.showCitations}" aria-label="Bật hoặc tắt trích dẫn trong bài viết" class="ios-switch">
              <span class="ios-switch-thumb"></span>
            </button>
          </div>
          <div class="ios-segmented w-full" id="source-group-seg">
            ${SOURCE_GROUPS.map(g => `
              <button type="button" class="ios-seg-btn ${state.selectedSourceGroup === g.id ? 'active' : ''}" data-source-group="${g.id}">${g.name}</button>
            `).join('')}
          </div>
          <div class="space-y-2.5">
            ${sourceList.map(src => {
              const citingCustoms = CUSTOMS.filter(c => (c.references || []).some(r => r.sourceId === src.id));
              return `
                <div class="ios-group p-3.5">
                  <div class="flex items-start justify-between gap-2">
                    <div class="text-[15px] font-semibold leading-snug">${src.title}</div>
                    <span class="shrink-0 text-[11px] font-medium px-2 py-0.5 rounded-md" style="background: var(--ios-fill); color: var(--ios-secondary);">${src.type}</span>
                  </div>
                  <div class="text-xs font-medium mt-1" style="color: var(--ios-tint);">${src.author}</div>
                  <div class="text-xs mt-1 leading-relaxed" style="color: var(--ios-secondary);">${src.publication}</div>
                  <div class="text-xs mt-2 leading-relaxed" style="color: var(--ios-label); opacity: 0.85;">${src.summary}</div>
                  ${citingCustoms.length > 0 ? `
                    <div class="flex flex-wrap gap-1.5 mt-2.5 pt-2.5" style="border-top: 0.5px solid var(--ios-separator);">
                      ${citingCustoms.map(c => `
                        <button type="button" data-open-custom="${c.id}" class="text-[11.5px] font-medium px-2.5 py-1 rounded-full transition" style="background: var(--ios-tint-soft); color: var(--ios-tint);">
                          ${c.title}
                        </button>
                      `).join('')}
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
        `;
      } else if (state.activeTab === 'saved') {
        sidebarTitleEl.textContent = state.savedSubTab === 'family' ? 'Sổ tay Gia đình' : (state.savedSubTab === 'passport' ? 'Hộ chiếu Di sản' : 'Đã lưu');
        const items = getFilteredCustoms();
        const validSavedCount = state.savedIds.filter(id => CUSTOMS.some(c => c.id === id)).length;
        const validReadCount = state.readIds.filter(id => CUSTOMS.some(c => c.id === id)).length;
        sidebarCountEl.textContent = state.savedSubTab === 'family'
          ? `${state.familyEvents.length} ngày lễ`
          : (state.savedSubTab === 'passport' ? `${validReadCount}/${CUSTOMS.length}` : `${items.length} mục`);

        const savedSubNav = `
          <div class="ios-segmented w-full mb-1">
            <button type="button" data-saved-sub="bookmarks" class="ios-seg-btn ${state.savedSubTab === 'bookmarks' ? 'active' : ''}">Bài lưu (${validSavedCount})</button>
            <button type="button" data-saved-sub="family" class="ios-seg-btn ${state.savedSubTab === 'family' ? 'active' : ''}">Ngày giỗ (${state.familyEvents.length})</button>
            <button type="button" data-saved-sub="passport" class="ios-seg-btn ${state.savedSubTab === 'passport' ? 'active' : ''}">Hộ chiếu</button>
          </div>
        `;

        if (state.savedSubTab === 'family') {
          sidebarContentEl.innerHTML = savedSubNav + buildFamilyNotebookHtml();
        } else if (state.savedSubTab === 'passport') {
          sidebarContentEl.innerHTML = savedSubNav + buildHeritagePassportHtml();
        } else

        if (items.length === 0) {
          sidebarContentEl.innerHTML = savedSubNav + `
            <div class="ios-group p-8 text-center">
              <div class="w-11 h-11 rounded-2xl mx-auto mb-3 flex items-center justify-center" style="background: var(--ios-tint-soft); color: var(--ios-tint);">
                <i data-lucide="bookmark" class="w-5 h-5"></i>
              </div>
              <div class="text-[15px] font-semibold mb-1">Chưa có phong tục nào được lưu</div>
              <p class="text-xs leading-relaxed mb-4" style="color: var(--ios-secondary);">Nhấn biểu tượng dấu trang ở góc phải bài đọc để lưu lại các phong tục bạn muốn tra cứu nhanh.</p>
              <button type="button" id="btn-go-explore" class="px-4 py-1.5 rounded-full text-xs font-semibold text-white" style="background: var(--ios-tint);">Khám phá ngay</button>
            </div>
          `;
        } else {
          sidebarContentEl.innerHTML = savedSubNav + `
            <div class="ios-group">
              ${items.map(item => {
                const cat = getCategoryMeta(item.category);
                const selected = item.id === state.selectedCustomId;
                return `
                  <div class="ios-row ios-row-clickable ${selected ? 'ios-row-selected' : ''}" data-open-custom="${item.id}">
                    <span class="ios-squircle" style="background: ${cat.bg}; color: ${cat.color};">
                      <i data-lucide="${item.icon}" class="w-4 h-4"></i>
                    </span>
                    <div class="min-w-0 flex-1">
                      <div class="text-[15px] font-semibold truncate">${item.title}</div>
                      <div class="text-xs truncate mt-0.5" style="color: var(--ios-secondary);">${item.lunarTime}</div>
                    </div>
                    <i data-lucide="chevron-right" class="w-4 h-4 shrink-0" style="color: var(--ios-tertiary);"></i>
                  </div>
                `;
              }).join('')}
            </div>
          `;
        }
      }

      safeCreateIcons();
    }

    // =========================================================================
    // 8. RENDER DETAIL READING PANE
    // =========================================================================
    let _readDwellTimer = null;
    function estimateReadingMinutes(custom) {
      const parts = [
        custom.summary || '',
        ...(custom.sections || []).flatMap(s => [s.heading, ...(s.paragraphs || []).map(p => p.text)]),
        ...(custom.ritualSteps || []),
        custom.regional ? (custom.regional.bac + ' ' + custom.regional.trung + ' ' + custom.regional.nam) : ''
      ];
      const words = parts.join(' ').trim().split(/\s+/).filter(Boolean).length;
      return Math.max(2, Math.round(words / 220));
    }

    let _customHubMapsCache = null;
    function getCustomHubMaps() {
      if (_customHubMapsCache) return _customHubMapsCache;
      const hubsByCustom = {};
      const regionsByCustom = {};
      for (const h of CULTURAL_HUBS) {
        for (const cid of (h.customIds || [])) {
          if (!hubsByCustom[cid]) hubsByCustom[cid] = new Set();
          if (!regionsByCustom[cid]) regionsByCustom[cid] = new Set();
          hubsByCustom[cid].add(h.id);
          regionsByCustom[cid].add(h.region);
        }
      }
      _customHubMapsCache = { hubsByCustom, regionsByCustom };
      return _customHubMapsCache;
    }

    function getRelatedCustoms(custom, limit = 3) {
      const { hubsByCustom, regionsByCustom } = getCustomHubMaps();
      const myHubs = hubsByCustom[custom.id] || new Set();
      const myRegions = regionsByCustom[custom.id] || new Set();
      const myEra = (typeof CUSTOM_ERA_MAP !== 'undefined' && CUSTOM_ERA_MAP[custom.id]) || '';
      const mySrcs = new Set((custom.references || []).map(r => r.sourceId));
      const seedOffset = custom.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

      const candidates = CUSTOMS.filter(c => c.id !== custom.id).map((c, idx) => {
        let score = 0;
        let reason = 'Gợi ý khám phá';
        let bestWeight = 0;
        const cHubs = hubsByCustom[c.id] || new Set();
        const cRegions = regionsByCustom[c.id] || new Set();
        const shareHub = [...myHubs].some(h => cHubs.has(h));
        const shareRegion = [...myRegions].some(r => cRegions.has(r));
        if (shareHub) {
          score += 3;
          if (3 > bestWeight) { bestWeight = 3; reason = 'Cùng vùng di sản'; }
        } else if (shareRegion) {
          score += 1.5;
          if (1.5 > bestWeight) { bestWeight = 1.5; reason = 'Cùng miền văn hóa'; }
        }
        const cEra = (typeof CUSTOM_ERA_MAP !== 'undefined' && CUSTOM_ERA_MAP[c.id]) || '';
        if (myEra && cEra === myEra) {
          score += 2.5;
          if (2.5 > bestWeight) { bestWeight = 2.5; reason = 'Cùng thời kỳ'; }
        }
        if (c.category === custom.category) {
          score += 2;
          if (2 > bestWeight) { bestWeight = 2; reason = 'Cùng chuyên mục'; }
        }
        let sharedSrc = 0;
        for (const r of (c.references || [])) {
          if (mySrcs.has(r.sourceId)) sharedSrc += 1;
        }
        if (sharedSrc > 0) score += Math.min(2, sharedSrc);
        if (!state.readIds.includes(c.id)) score += 1.5;
        // Small deterministic tie-breaker per article so suggestions vary naturally
        score += ((idx + seedOffset) % 13) * 0.01;
        return { item: c, score, reason };
      });
      candidates.sort((a, b) => b.score - a.score);
      return candidates.slice(0, limit);
    }

    function renderDetail() {
      const custom = CUSTOMS.find(c => c.id === state.selectedCustomId) || CUSTOMS[0];
      if (!custom) return;
      if (_readDwellTimer) { clearTimeout(_readDwellTimer); _readDwellTimer = null; }

      const cat = getCategoryMeta(custom.category);
      const isSaved = state.savedIds.includes(custom.id);
      detailNavTitleEl.textContent = custom.title;

      btnBookmarkEl.innerHTML = `<i data-lucide="bookmark" class="w-5 h-5 ${isSaved ? 'fill-current' : ''}"></i>`;
      btnBookmarkEl.title = isSaved ? 'Bỏ lưu phong tục này' : 'Lưu phong tục này';

      // Merge monograph extra source (if any) into effective references for this custom
      const extra = CUSTOM_MONOGRAPH_EXTRAS[custom.id] || null;
      const effectiveRefs = [...custom.references];
      if (extra && extra.folkQuote && extra.folkQuote.sourceId && SOURCES[extra.folkQuote.sourceId]) {
        const exists = effectiveRefs.some(r => r.sourceId === extra.folkQuote.sourceId);
        if (!exists) {
          effectiveRefs.push({
            sourceId: extra.folkQuote.sourceId,
            chapter: extra.folkQuote.chapter || '',
            detail: extra.folkQuote.note || 'Tư liệu đối chiếu bổ sung cho chuyên khảo.',
            quote: extra.folkQuote.verse || ''
          });
        }
      }

      // Build reference index map (1-based) for this custom
      const refIndexMap = {};
      effectiveRefs.forEach((ref, i) => {
        refIndexMap[ref.sourceId] = i + 1;
      });

      const usedGlossaryTerms = new Set();
      const photoMeta = CUSTOM_PHOTOS[custom.id] || null;
      const hasAuthenticPhoto = Boolean(photoMeta && photoMeta.src);

      let ttsDomIdx = 1; // 0 is reserved for editorial lead (title + subtitle + summary)
      const sectionsHtml = custom.sections.map((sec, idx) => {
        const secStartIdx = ttsDomIdx;
        const parasHtml = sec.paragraphs.map(p => {
          const curIdx = ttsDomIdx++;
          const badges = (p.cites || []).map(cid => {
            const num = refIndexMap[cid];
            if (!num) return '';
            const src = SOURCES[cid];
            return `<button type="button" class="cite-badge" data-jump-ref="${cid}" title="${src ? src.shortTitle : ''}">[${num}]</button>`;
          }).join('');
          return `<p class="tts-readable" data-tts-idx="${curIdx}" title="Chạm để nghe từ đoạn này">${annotateGlossaryTerms(p.text, usedGlossaryTerms)}${badges}</p>`;
        }).join('');
        return `
        <section ${idx === 0 ? 'id="sec-overview"' : ''} class="${idx > 0 ? 'editorial-section-divider' : 'mb-6'}">
          <div class="flex items-center justify-between gap-2 mb-3">
            <h2 class="editorial-serif text-[22px] font-semibold tracking-tight m-0">${sec.heading}</h2>
            <button type="button" class="section-listen-btn" data-tts-start-idx="${secStartIdx}" title="Nghe từ mục này">
              <i data-lucide="volume-2" class="w-3 h-3"></i>
              <span>Nghe</span>
            </button>
          </div>
          <div class="article-prose">
            ${parasHtml}
          </div>
        </section>
      `;
      }).join('');

      const ritualHtml = `
        <section id="sec-ritual" class="editorial-section-divider">
          <h2 class="editorial-serif text-[22px] font-semibold tracking-tight mb-3">Trình tự thực hành tiêu biểu</h2>
          <div class="ios-group" style="border: 0.5px solid var(--ios-separator);">
            ${custom.ritualSteps.map((step, i) => `
              <div class="ios-row ios-row-plain items-start">
                <span class="editorial-serif text-[15px] font-semibold w-5 shrink-0 mt-0.5" style="color: var(--ios-tint);">${i + 1}.</span>
                <p class="text-[15px] leading-relaxed m-0">${step}</p>
              </div>
            `).join('')}
          </div>
        </section>
      `;

      // Đợt 2 + v13.5.0: Giải mã lễ vật & vật phẩm cốt lõi (hỗ trợ cả extra.offerings lẫn custom.offerings)
      const hasExtraOfferings = Boolean(extra && extra.offerings && extra.offerings.length);
      const hasCustomOfferings = Boolean(!hasExtraOfferings && Array.isArray(custom.offerings) && custom.offerings.length);
      const offeringsHtml = hasExtraOfferings ? `
        <section id="sec-offerings" class="editorial-section-divider">
          <h2 class="editorial-serif text-[22px] font-semibold tracking-tight mb-3">Giải mã lễ vật & vật phẩm cốt lõi</h2>
          <div class="ios-group" style="border: 0.5px solid var(--ios-separator);">
            ${extra.offerings.map(o => `
              <div class="ios-row ios-row-plain flex-col items-start gap-1">
                <div class="text-[14.5px] font-semibold" style="color: var(--ios-label);">${o.item}</div>
                <p class="text-[14px] leading-relaxed m-0" style="color: var(--ios-secondary);">${o.meaning}</p>
              </div>
            `).join('')}
          </div>
        </section>
      ` : (hasCustomOfferings ? `
        <section id="sec-offerings" class="editorial-section-divider">
          <h2 class="editorial-serif text-[22px] font-semibold tracking-tight mb-3">Lễ vật & vật phẩm cốt lõi</h2>
          <div class="ios-group" style="border: 0.5px solid var(--ios-separator);">
            ${custom.offerings.map((itemText, idx) => `
              <div class="ios-row ios-row-plain items-start">
                <span class="editorial-serif text-[14.5px] font-semibold w-5 shrink-0 mt-0.5" style="color: var(--ios-tint);">${idx + 1}.</span>
                <p class="text-[14.5px] leading-relaxed m-0" style="color: var(--ios-label);">${escapeHtml(itemText)}</p>
              </div>
            `).join('')}
          </div>
        </section>
      ` : '');

      // Đợt 2: Ca dao, tục ngữ & lời cổ truyền
      const folkQuoteBadge = (extra && extra.folkQuote && extra.folkQuote.sourceId && refIndexMap[extra.folkQuote.sourceId])
        ? `<button type="button" class="cite-badge" data-jump-ref="${extra.folkQuote.sourceId}" title="${SOURCES[extra.folkQuote.sourceId] ? SOURCES[extra.folkQuote.sourceId].shortTitle : ''}">[${refIndexMap[extra.folkQuote.sourceId]}]</button>`
        : '';

      const customProverbs = FOLK_PROVERBS.filter(p => p.customId === custom.id);
      const normVerse = s => String(s || '').toLowerCase().replace(/[\s.,;:!?“”"'-]+/g, '');
      const hasDupExtraQuote = Boolean(
        extra && extra.folkQuote && extra.folkQuote.verse &&
        customProverbs.some(p => normVerse(p.verse) === normVerse(extra.folkQuote.verse))
      );
      const showExtraQuote = Boolean(extra && extra.folkQuote && extra.folkQuote.verse && !hasDupExtraQuote);
      const folkQuoteHtml = (customProverbs.length || showExtraQuote) ? `
        <section id="sec-proverbs" class="editorial-section-divider">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 class="editorial-serif text-[22px] font-semibold tracking-tight m-0">Ca dao, tục ngữ & lời cổ truyền</h2>
            ${customProverbs.length ? `
              <button type="button" class="proverb-study-btn" data-open-proverb-deck="${custom.id}" title="Luyện nhớ ca dao – tục ngữ bằng thẻ lật">
                <i data-lucide="book-open" class="w-3.5 h-3.5"></i>
                <span>Luyện thẻ Ca dao</span>
              </button>
            ` : ''}
          </div>
          <div class="proverb-stack">
            ${customProverbs.map(p => `
              <article class="proverb-card">
                <div class="proverb-meta">
                  <span class="proverb-badge">${escapeHtml(p.type || 'Ca dao')} · ${escapeHtml(p.region || 'Toàn quốc')}</span>
                  <div class="proverb-actions-row">
                    <button type="button" class="proverb-copy-btn" data-open-proverb-card="${p.id}" title="Tạo thẻ ảnh PNG chia sẻ câu ca dao này">
                      <i data-lucide="image-down" class="w-3 h-3"></i>
                      <span>Thẻ ảnh</span>
                    </button>
                    <button type="button" class="proverb-copy-btn" data-copy-proverb="${p.id}" title="Sao chép câu ca dao – tục ngữ">
                      <i data-lucide="copy" class="w-3 h-3"></i>
                      <span>Sao chép</span>
                    </button>
                  </div>
                </div>
                <blockquote class="proverb-verse">“${escapeHtml(p.verse)}”</blockquote>
                <p class="proverb-meaning">${escapeHtml(p.meaning)}</p>
              </article>
            `).join('')}
            ${showExtraQuote ? `
              <article class="proverb-card" style="border-left-color: var(--ios-jade);">
                <div class="proverb-meta">
                  <span class="proverb-badge" style="color: var(--ios-jade);">Tư liệu cổ truyền</span>
                </div>
                <blockquote class="proverb-verse">“${extra.folkQuote.verse}”${folkQuoteBadge}</blockquote>
                ${extra.folkQuote.context ? `<div class="text-xs font-medium mt-2" style="color: var(--ios-tint);">${extra.folkQuote.context}</div>` : ''}
                ${extra.folkQuote.note ? `<p class="proverb-meaning">${extra.folkQuote.note}</p>` : ''}
              </article>
            ` : ''}
          </div>
        </section>
      ` : '';

      const regionalTableHtml = (extra && extra.regionalTable && extra.regionalTable.length) ? `
        <div class="mt-3 overflow-x-auto ios-group" style="border: 0.5px solid var(--ios-separator);">
          <table class="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr style="background: var(--ios-fill-secondary); border-bottom: 0.5px solid var(--ios-separator);">
                <th class="py-2.5 px-3 font-semibold" style="color: var(--ios-secondary); width: 22%;">Tiêu chí</th>
                <th class="py-2.5 px-3 font-semibold" style="color: var(--ios-label); width: 26%;">Miền Bắc</th>
                <th class="py-2.5 px-3 font-semibold" style="color: var(--ios-label); width: 26%;">Miền Trung</th>
                <th class="py-2.5 px-3 font-semibold" style="color: var(--ios-label); width: 26%;">Miền Nam</th>
              </tr>
            </thead>
            <tbody>
              ${extra.regionalTable.map((row, idx) => `
                <tr style="${idx > 0 ? 'border-top: 0.5px solid var(--ios-separator);' : ''}">
                  <td class="py-2.5 px-3 font-medium align-top" style="color: var(--ios-tint);">${row.label || row.aspect || ""}</td>
                  <td class="py-2.5 px-3 align-top leading-relaxed" style="color: var(--ios-secondary);">${row.bac}</td>
                  <td class="py-2.5 px-3 align-top leading-relaxed" style="color: var(--ios-secondary);">${row.trung}</td>
                  <td class="py-2.5 px-3 align-top leading-relaxed" style="color: var(--ios-secondary);">${row.nam}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : '';

      const regionalBodyHtml = state.compareRegions ? `
        <div class="region-compare-grid" id="region-compare-grid">
          <div class="region-compare-card">
            <span class="region-compare-badge" style="background: rgba(158, 58, 42, 0.12); color: var(--ios-tint);">Miền Bắc</span>
            <p class="text-[14.5px] leading-relaxed m-0" style="color: var(--ios-label);">${custom.regional.bac}</p>
          </div>
          <div class="region-compare-card">
            <span class="region-compare-badge" style="background: rgba(176, 125, 43, 0.14); color: #A6721F;">Miền Trung</span>
            <p class="text-[14.5px] leading-relaxed m-0" style="color: var(--ios-label);">${custom.regional.trung}</p>
          </div>
          <div class="region-compare-card">
            <span class="region-compare-badge" style="background: rgba(45, 106, 79, 0.13); color: var(--ios-jade);">Miền Nam</span>
            <p class="text-[14.5px] leading-relaxed m-0" style="color: var(--ios-label);">${custom.regional.nam}</p>
          </div>
        </div>
      ` : `
        <div class="ios-group p-4" style="border: 0.5px solid var(--ios-separator);">
          <p id="region-text" class="text-[15.5px] leading-relaxed m-0">${custom.regional[state.selectedRegionTab]}</p>
        </div>
      `;

      const regionalHtml = `
        <section id="sec-regional" class="editorial-section-divider">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 class="editorial-serif text-[22px] font-semibold tracking-tight">Sắc thái ba miền</h2>
            <div class="flex flex-wrap items-center gap-2">
              ${!state.compareRegions ? `
              <div class="ios-segmented" id="region-seg">
                <button type="button" class="ios-seg-btn ${state.selectedRegionTab === 'bac' ? 'active' : ''}" data-region="bac">Miền Bắc</button>
                <button type="button" class="ios-seg-btn ${state.selectedRegionTab === 'trung' ? 'active' : ''}" data-region="trung">Miền Trung</button>
                <button type="button" class="ios-seg-btn ${state.selectedRegionTab === 'nam' ? 'active' : ''}" data-region="nam">Miền Nam</button>
              </div>` : ''}
              <button type="button" id="btn-toggle-region-compare"
                class="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-semibold transition"
                style="${state.compareRegions
                  ? 'background: var(--ios-tint); color: #fff;'
                  : 'background: var(--ios-tint-soft); color: var(--ios-tint);'}">
                <i data-lucide="columns-3" class="w-3.5 h-3.5"></i>
                <span>${state.compareRegions ? 'Xem từng miền' : 'So sánh 3 miền'}</span>
              </button>
            </div>
          </div>
          ${regionalBodyHtml}
          ${regionalTableHtml}
        </section>
      `;

      // Đợt 2: Kiêng kỵ & Chuẩn mực ứng xử
      const hasExtraEtiquette = Boolean(extra && extra.etiquette);
      const hasCustomEtiquette = Boolean(!hasExtraEtiquette && Array.isArray(custom.etiquette) && custom.etiquette.length);
      let customDoList = [], customAvoidList = [];
      if (hasCustomEtiquette) {
        custom.etiquette.forEach(line => {
          if (/^(Không|Tránh|Chớ|Kiêng|Đừng)/i.test(String(line).trim())) customAvoidList.push(line);
          else customDoList.push(line);
        });
      }
      const etiquetteHtml = hasExtraEtiquette ? `
        <section id="sec-etiquette" class="editorial-section-divider">
          <h2 class="editorial-serif text-[22px] font-semibold tracking-tight mb-3">Kiêng kỵ & chuẩn mực ứng xử</h2>
          <div class="ios-group" style="border: 0.5px solid var(--ios-separator);">
            <div class="p-4">
              <div class="text-[13px] font-semibold mb-1" style="color: var(--ios-jade);">Nên thực hành</div>
              <p class="text-[14.5px] leading-relaxed m-0">${extra.etiquette.shouldDo}</p>
            </div>
            <div class="p-4" style="border-top: 0.5px solid var(--ios-separator);">
              <div class="text-[13px] font-semibold mb-1" style="color: var(--ios-amber);">Điều cần tránh</div>
              <p class="text-[14.5px] leading-relaxed m-0">${extra.etiquette.avoid}</p>
            </div>
            <div class="p-4" style="border-top: 0.5px solid var(--ios-separator); background: var(--ios-fill-secondary);">
              <div class="text-[13px] font-semibold mb-1" style="color: var(--ios-tint);">Phân biệt tập tục và biến tướng mê tín</div>
              <p class="text-[14px] leading-relaxed m-0" style="color: var(--ios-secondary);">${extra.etiquette.superstitionNote}</p>
            </div>
          </div>
        </section>
      ` : (hasCustomEtiquette ? `
        <section id="sec-etiquette" class="editorial-section-divider">
          <h2 class="editorial-serif text-[22px] font-semibold tracking-tight mb-3">Kiêng kỵ & chuẩn mực ứng xử</h2>
          <div class="ios-group" style="border: 0.5px solid var(--ios-separator);">
            ${customDoList.length ? `
              <div class="p-4">
                <div class="text-[13px] font-semibold mb-1.5" style="color: var(--ios-jade);">Nên thực hành</div>
                <ul class="text-[14.5px] leading-relaxed space-y-1.5 pl-4 m-0 list-disc" style="color: var(--ios-label);">
                  ${customDoList.map(t => `<li>${escapeHtml(t)}</li>`).join('')}
                </ul>
              </div>
            ` : ''}
            ${customAvoidList.length ? `
              <div class="p-4" style="${customDoList.length ? 'border-top: 0.5px solid var(--ios-separator);' : ''}">
                <div class="text-[13px] font-semibold mb-1.5" style="color: var(--ios-amber);">Điều cần tránh</div>
                <ul class="text-[14.5px] leading-relaxed space-y-1.5 pl-4 m-0 list-disc" style="color: var(--ios-label);">
                  ${customAvoidList.map(t => `<li>${escapeHtml(t)}</li>`).join('')}
                </ul>
              </div>
            ` : ''}
          </div>
        </section>
      ` : '');

      // Đợt 5: Diễn tiến lịch sử (hỗ trợ cả historyTimeline và history cho mọi chuyên khảo)
      const historySteps = (extra && (extra.historyTimeline || extra.history)) || [];
      const historyHtml = historySteps.length ? `
        <section id="sec-history" class="editorial-section-divider">
          <h2 class="editorial-serif text-[22px] font-semibold tracking-tight mb-3">Diễn tiến lịch sử</h2>
          <div class="ios-group p-4" style="border: 0.5px solid var(--ios-separator);">
            <div class="timeline-rail space-y-4">
              ${historySteps.map(step => `
                <div class="relative">
                  <span class="timeline-dot"></span>
                  <div class="text-[12.5px] font-semibold mb-0.5" style="color: var(--ios-tint);">${escapeHtml(step.era || step.period || '')}</div>
                  <p class="text-[14.5px] leading-relaxed m-0" style="color: var(--ios-label);">${escapeHtml(step.detail)}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </section>
      ` : '';

      // Đợt 5: Văn khấn cổ truyền chọn lọc (thu gọn mặc định, tuân thủ ẩn trích dẫn)
      const prayerObj = CUSTOM_PRAYERS[custom.id] || null;
      const prayerSrc = prayerObj && SOURCES[prayerObj.sourceId];
      const prayerHtml = prayerObj ? `
        <section id="sec-prayer" class="editorial-section-divider">
          <details class="prayer-box ios-group" style="border: 0.5px solid var(--ios-separator);">
            <summary class="p-4 flex items-center justify-between gap-3">
              <div>
                <div class="text-[11.5px] font-semibold uppercase tracking-wide" style="color: var(--ios-tint);">Tư liệu thực hành</div>
                <div class="editorial-serif text-[18px] font-semibold mt-0.5">${escapeHtml(prayerObj.title)}</div>
              </div>
              <span class="text-xs font-semibold shrink-0 px-2.5 py-1 rounded-full" style="background: var(--ios-fill); color: var(--ios-secondary);"><span class="prayer-open-lbl">Mở xem</span><span class="prayer-close-lbl">Thu gọn</span></span>
            </summary>
            <div class="px-4 pb-4 pt-3 space-y-3" style="border-top: 0.5px solid var(--ios-separator);">
              <div class="text-[13px] leading-relaxed" style="color: var(--ios-secondary);">
                <strong style="color: var(--ios-label);">Bố cục cổ truyền:</strong> ${escapeHtml(prayerObj.structure)}
              </div>
              <div class="p-3 rounded-xl space-y-2" style="background: var(--ios-fill-secondary);">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="text-[11.5px] font-semibold uppercase tracking-wide" style="color: var(--ios-tint);">Điền nhanh thông tin gia chủ (lưu trên máy)</span>
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <button type="button" id="btn-open-prayer-reader" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11.5px] font-semibold transition" style="background: var(--ios-jade-soft); color: var(--ios-jade); border: 0.5px solid var(--ios-separator);" title="Mở chế độ đọc toàn màn hình khi hành lễ"><i data-lucide="maximize-2" class="w-3 h-3"></i><span>Đọc hành lễ</span></button>
                    <button type="button" id="btn-copy-personalized-prayer" class="px-2.5 py-1 rounded-lg text-[11.5px] font-semibold transition" style="background: var(--ios-surface); color: var(--ios-label); border: 0.5px solid var(--ios-separator);">Sao chép</button>
                    <button type="button" id="btn-print-prayer" class="px-2.5 py-1 rounded-lg text-[11.5px] font-semibold text-white transition" style="background: var(--ios-tint);">In / Lưu PDF</button>
                    <button type="button" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11.5px] font-semibold transition" style="background: var(--ios-tint-soft); color: var(--ios-tint);" data-open-prayer-hub="${custom.id}"><i data-lucide="scroll-text" class="w-3 h-3"></i><span>Mâm lễ &amp; 65 bài</span></button>
                  </div>
                </div>
                <div class="prayer-personalizer-grid">
                  <input id="prayer-host-name" class="prayer-input" type="text" placeholder="Họ tên tín chủ" value="${escapeHtml((state.prayerProfile && state.prayerProfile.hostName) || '')}" />
                  <input id="prayer-host-addr" class="prayer-input" type="text" placeholder="Địa chỉ cư ngụ" value="${escapeHtml((state.prayerProfile && state.prayerProfile.address) || '')}" />
                  <input id="prayer-honoree" class="prayer-input" type="text" placeholder="Tên gia tiên (tùy chọn)" value="${escapeHtml((state.prayerProfile && state.prayerProfile.honoree) || '')}" />
                </div>
              </div>
              <div id="prayer-live-text" class="p-3.5 rounded-xl text-[14.5px] leading-relaxed italic whitespace-pre-line" style="background: var(--ios-fill-secondary); color: var(--ios-label); border-left: 2.5px solid var(--ios-tint);">
                “${escapeHtml(buildPersonalizedPrayerText(prayerObj.text))}”
              </div>
              ${Array.isArray(prayerObj.hanVietNotes) && prayerObj.hanVietNotes.length ? `
                <div class="p-3 rounded-xl space-y-1.5" style="background: var(--ios-fill-secondary);">
                  <div class="text-[11px] font-semibold uppercase tracking-wider" style="color: var(--ios-jade);">Chú giải từ Hán–Việt cổ</div>
                  ${prayerObj.hanVietNotes.map(n => `<div class="text-xs leading-relaxed" style="color: var(--ios-secondary);"><strong style="color: var(--ios-label);">${escapeHtml(n.term)}:</strong> ${escapeHtml(n.meaning)}</div>`).join('')}
                </div>
              ` : ''}
              ${prayerSrc ? `
                <div class="cite-inline text-xs leading-relaxed" style="color: var(--ios-secondary);">
                  Tham khảo tinh thần biên soạn: ${escapeHtml(prayerSrc.shortTitle)}
                </div>
              ` : ''}
            </div>
          </details>
        </section>
      ` : '';

      // Gói 1: Đối chiếu Xưa & Nay (clean typographic split, no decorative icon boxes)
      const pastPresentObj = custom.pastVsPresent || (extra && extra.pastPresent) || null;
      const pastPresentHtml = pastPresentObj ? `
        <section id="sec-compare" class="editorial-section-divider">
          <h2 class="editorial-serif text-[22px] font-semibold tracking-tight mb-3">Đối chiếu Xưa & Nay</h2>
          <div class="compare-grid">
            <div class="compare-card-past">
              <div class="text-[11px] font-semibold uppercase tracking-wider mb-1" style="color: var(--ios-amber);">Truyền thống xưa</div>
              <p class="text-[14.5px] leading-relaxed m-0" style="color: var(--ios-label);">${pastPresentObj.past}</p>
            </div>
            <div class="compare-card-present">
              <div class="text-[11px] font-semibold uppercase tracking-wider mb-1" style="color: var(--ios-jade);">Thực hành hôm nay</div>
              <p class="text-[14.5px] leading-relaxed m-0" style="color: var(--ios-label);">${pastPresentObj.present}</p>
            </div>
          </div>
        </section>
      ` : '';

      // Gói 1: Hiểu lầm thường gặp & Đính chính (clean editorial contrast, no decorative icon badges)
      const mythBadges = (custom.myth && custom.myth.cites ? custom.myth.cites : []).map(cid => {
        const num = refIndexMap[cid];
        if (!num) return '';
        const src = SOURCES[cid];
        return `<button type="button" class="cite-badge" data-jump-ref="${cid}" title="${src ? src.shortTitle : ''}">[${num}]</button>`;
      }).join('');

      const mythHtml = custom.myth ? `
        <section class="editorial-section-divider">
          <h2 class="editorial-serif text-[22px] font-semibold tracking-tight mb-3">Hiểu lầm thường gặp</h2>
          <div class="ios-group" style="border: 0.5px solid var(--ios-separator);">
            <div class="p-4">
              <div class="text-[13px] font-semibold mb-1" style="color: var(--ios-tint);">Quan niệm chưa chính xác</div>
              <p class="text-[14.5px] leading-relaxed m-0">${custom.myth.claim}</p>
            </div>
            <div class="p-4" style="border-top: 0.5px solid var(--ios-separator);">
              <div class="text-[13px] font-semibold mb-1" style="color: var(--ios-jade);">Đính chính từ tư liệu</div>
              <p class="text-[14.5px] leading-relaxed m-0">${custom.myth.reality}${mythBadges}</p>
            </div>
          </div>
        </section>
      ` : '';

      // Đợt H (v13.5.0): Ghi chú cá nhân / gia đình cho từng phong tục (lưu riêng trên máy)
      const personalNoteText = (typeof window.__getCustomPersonalNote === 'function')
        ? window.__getCustomPersonalNote(custom.id)
        : '';
      const personalNoteHtml = `
        <details class="personal-note-box" ${personalNoteText ? 'open' : ''}>
          <summary>
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="ios-squircle shrink-0" style="background: var(--ios-jade-soft); color: var(--ios-jade);">
                <i data-lucide="pen-tool" class="w-4 h-4"></i>
              </span>
              <div class="min-w-0">
                <div class="text-[14.5px] font-semibold truncate">Ghi chú riêng của gia đình</div>
                <div id="personal-note-sub" class="text-[11.5px] truncate" style="color: var(--ios-secondary);">
                  ${personalNoteText ? 'Đã có ghi chú riêng · Lưu trên máy & sao lưu JSON' : 'Ghi lại món cúng, tên cụ tổ hoặc lưu ý riêng của nhà mình…'}
                </div>
              </div>
            </div>
            <i data-lucide="chevron-right" class="w-4 h-4 shrink-0" style="color: var(--ios-tertiary);"></i>
          </summary>
          <div class="personal-note-body">
            <textarea id="personal-note-input" data-note-custom-id="${custom.id}" class="personal-note-textarea" placeholder="Ví dụ: Ngày giỗ ông nội thích món canh măng vịt, thắp 3 nén hương, ghi tên cụ tổ cần đọc khi khấn...">${escapeHtml(personalNoteText)}</textarea>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span id="personal-note-status" class="text-[11.5px]" style="color: var(--ios-jade);">
                ${personalNoteText ? 'Đã lưu riêng trên thiết bị' : 'Tự động lưu khi bạn gõ'}
              </span>
              <button type="button" id="btn-clear-personal-note" data-clear-note-id="${custom.id}" class="text-[11.5px] font-semibold px-2.5 py-1 rounded-lg" style="background: var(--ios-fill); color: var(--ios-secondary); ${personalNoteText ? '' : 'display:none;'}">Xóa ghi chú</button>
            </div>
          </div>
        </details>
      `;

      // Citations Block — Hidden by default, toggleable right inline or from top bar
      const citationsBlockHtml = personalNoteHtml + `
        <section id="citations-section" class="mt-7 pt-5" style="border-top: 0.5px solid var(--ios-separator);">
          <div class="ios-group">
            <div class="ios-row ios-row-plain justify-between">
              <div class="flex items-center gap-3 min-w-0">
                <span class="ios-squircle" style="background: var(--ios-tint-soft); color: var(--ios-tint);">
                  <i data-lucide="book-marked" class="w-4 h-4"></i>
                </span>
                <div class="min-w-0">
                  <div class="text-[15px] font-semibold">Trích dẫn & Tài liệu tham khảo</div>
                  <div class="text-xs" style="color: var(--ios-secondary);">
                    ${state.showCitations
                      ? `Đang hiển thị ${effectiveRefs.length} nguồn uy tín`
                      : `Đang ẩn (${effectiveRefs.length} nguồn) · Gạt nút để xem`}
                  </div>
                </div>
              </div>
              <button type="button" id="toggle-citations-inline" role="switch" aria-checked="${state.showCitations}" aria-label="Ẩn hoặc hiện trích dẫn" class="ios-switch">
                <span class="ios-switch-thumb"></span>
              </button>
            </div>

            ${state.showCitations ? effectiveRefs.map((ref, idx) => {
              const src = SOURCES[ref.sourceId];
              return `
                <div id="ref-card-${ref.sourceId}" class="ios-row ios-row-plain items-start transition-colors">
                  <span class="px-1.5 py-0.5 rounded text-xs font-bold shrink-0 mt-0.5" style="background: var(--ios-tint-soft); color: var(--ios-tint);">[${idx + 1}]</span>
                  <div class="min-w-0 flex-1">
                    <div class="text-[14.5px] font-semibold leading-snug">${src.title}</div>
                    <div class="text-xs font-medium mt-0.5" style="color: var(--ios-tint);">${src.author}${ref.chapter ? ' · ' + ref.chapter : ''}</div>
                    <div class="text-xs mt-0.5" style="color: var(--ios-secondary);">${src.publication}</div>
                    <div class="text-[13px] mt-1.5 leading-relaxed">${ref.detail}</div>
                    ${ref.quote ? `<blockquote class="academic-quote">${ref.quote}</blockquote>` : ''}
                  </div>
                </div>
              `;
            }).join('') : ''}
          </div>
        </section>
      `;

      const heroHeaderHtml = `
        <header class="editorial-header">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-2.5">
            <span class="font-semibold" style="color: var(--ios-tint);">${cat.name}</span>
            <span class="inline-flex items-center flex-wrap gap-1.5" style="color: var(--ios-secondary);"><span>${custom.lunarTime}</span><span class="inline-flex items-center gap-1 whitespace-nowrap" style="color: var(--ios-secondary);"><i data-lucide="clock" class="w-3 h-3 shrink-0"></i><span>~${estimateReadingMinutes(custom)} phút đọc</span></span></span>
          </div>
          <h1 class="editorial-serif text-[28px] sm:text-[34px] font-semibold tracking-tight leading-tight m-0">${custom.title}</h1>
          <p class="text-[15px] leading-relaxed mt-2 mb-0" style="color: var(--ios-secondary);">${custom.subtitle}</p>
          ${(custom.tags && custom.tags.length) ? `
            <div class="flex flex-wrap items-center gap-1.5 mt-3">
              ${custom.tags.map(tg => `<button type="button" class="custom-tag-pill ${tg === 'UNESCO' ? 'tag-unesco' : ''}" data-search-tag="${escapeHtml(tg)}" title="Tìm phong tục cùng nhãn">${escapeHtml(tg)}</button>`).join('')}
            </div>
          ` : ''}
        </header>
        ${hasAuthenticPhoto ? `
          <figure class="editorial-figure editorial-figure-zoom" data-lightbox-src="${photoMeta.src}" data-lightbox-caption="${escapeHtml(photoMeta.caption || custom.title)}" data-lightbox-credit="${escapeHtml(photoMeta.credit || '')}" title="Chạm để phóng to ảnh">
            <span class="lightbox-hint-pill"><i data-lucide="maximize-2" class="w-3 h-3"></i> Phóng to</span>
            <img src="${photoMeta.src}" alt="${escapeHtml(photoMeta.caption || custom.title)}" class="w-full h-56 sm:h-72 object-cover block photo-reveal" loading="eager" />
            <figcaption class="editorial-figcaption">
              <span class="editorial-figcaption-title">${escapeHtml(photoMeta.caption)}</span>
              <span class="editorial-figcaption-credit">${escapeHtml(photoMeta.credit)}</span>
            </figcaption>
          </figure>
        ` : ''}
      `;

      const jumpItems = [
        { id: 'sec-overview', label: 'Tổng quan' },
        ...(hasExtraOfferings || hasCustomOfferings ? [{ id: 'sec-offerings', label: 'Lễ vật' }] : []),
        ...(customProverbs.length || showExtraQuote ? [{ id: 'sec-proverbs', label: 'Ca dao' }] : []),
        { id: 'sec-ritual', label: 'Trình tự' },
        { id: 'sec-regional', label: 'Ba miền' },
        ...(historySteps.length ? [{ id: 'sec-history', label: 'Lịch sử' }] : []),
        ...(prayerObj ? [{ id: 'sec-prayer', label: 'Văn khấn' }] : []),
        ...(hasExtraEtiquette || hasCustomEtiquette ? [{ id: 'sec-etiquette', label: 'Kiêng kỵ' }] : []),
        ...(pastPresentObj ? [{ id: 'sec-compare', label: 'Xưa & Nay' }] : []),
        { id: 'citations-section', label: 'Nguồn' }
      ];
      const jumpBarHtml = `
        <nav class="jump-bar no-scrollbar" aria-label="Mục lục nhanh bài viết">
          <div class="jump-bar-inner">
            ${jumpItems.map((j, idx) => `<button type="button" class="jump-pill ${idx === 0 ? 'active' : ''}" data-jump-sec="${j.id}">${j.label}</button>`).join('')}
            <span class="jump-indicator" aria-hidden="true"></span>
          </div>
        </nav>
      `;

      // P1: Dynamic Related Customs + Inline Quiz Launcher + Prev / Next navigation
      const curIdx = CUSTOMS.findIndex(c => c.id === custom.id);
      const prevCustom = CUSTOMS[(curIdx - 1 + CUSTOMS.length) % CUSTOMS.length];
      const nextCustom = CUSTOMS[(curIdx + 1) % CUSTOMS.length];
      const relatedPicks = getRelatedCustoms(custom, 3);
      const customQuizzes = (typeof QUIZ_QUESTIONS !== 'undefined' ? QUIZ_QUESTIONS : []).filter(q => q.customId === custom.id);
      const inlineQuizCardHtml = customQuizzes.length ? `
        <section class="mt-8 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3" style="background: var(--ios-jade-soft); border: 0.5px solid var(--ios-separator);">
          <div class="min-w-0 flex-1">
            <div class="text-[11px] font-semibold uppercase tracking-wider" style="color: var(--ios-jade);">Kiểm tra nhanh kiến thức</div>
            <div class="text-[15px] font-semibold mt-0.5" style="color: var(--ios-label);">Ôn nhanh bài này (${customQuizzes.length} câu trắc nghiệm)</div>
          </div>
          <button type="button" data-launch-custom-quiz="${custom.id}" class="px-4 py-2 rounded-xl text-xs font-semibold text-white shrink-0 transition" style="background: var(--ios-jade);">
            Bắt đầu ôn tập
          </button>
        </section>
      ` : '';

      const relatedAndNavHtml = `
        ${inlineQuizCardHtml}
        <section class="mt-8 pt-6" style="border-top: 1px solid var(--ios-separator);">
          <div class="text-xs font-semibold uppercase tracking-wider mb-3" style="color: var(--ios-secondary);">Khám phá tiếp</div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            ${relatedPicks.map(({ item: rc, reason }) => {
              const rcPhoto = CUSTOM_PHOTOS[rc.id];
              const rcCat = getCategoryMeta(rc.category);
              return `
                <button type="button" class="related-card text-left w-full" data-open-custom="${rc.id}">
                  ${rcPhoto && rcPhoto.src ? `<img src="${rcPhoto.src}" alt="${escapeHtml(rc.title)}" class="w-full h-24 object-cover block" loading="lazy" />` : ''}
                  <div class="p-3">
                    <span class="related-reason-pill">${reason}</span>
                    <div class="text-[11px] font-medium mb-0.5" style="color: ${rcCat.color};">${rcCat.name}</div>
                    <div class="text-[13.5px] font-semibold leading-snug line-clamp-2">${rc.title}</div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button type="button" class="prevnext-btn flex items-center gap-2.5" data-open-custom="${prevCustom.id}">
              <i data-lucide="chevron-left" class="w-4 h-4 shrink-0" style="color: var(--ios-tint);"></i>
              <div class="min-w-0">
                <div class="text-[11px]" style="color: var(--ios-secondary);">Bài trước</div>
                <div class="text-[13.5px] font-semibold truncate">${prevCustom.title}</div>
              </div>
            </button>
            <button type="button" class="prevnext-btn flex items-center justify-end gap-2.5 text-right" data-open-custom="${nextCustom.id}">
              <div class="min-w-0">
                <div class="text-[11px]" style="color: var(--ios-secondary);">Bài tiếp theo</div>
                <div class="text-[13.5px] font-semibold truncate">${nextCustom.title}</div>
              </div>
              <i data-lucide="chevron-right" class="w-4 h-4 shrink-0" style="color: var(--ios-tint);"></i>
            </button>
          </div>
        </section>
      `;

      detailBodyEl.innerHTML = `
        <div class="article-shell article-enter">
          ${heroHeaderHtml}
          ${jumpBarHtml}
          <div id="detail-utility-bar" class="detail-utility-bar" aria-label="Tiện ích in và xuất thẻ phong tục">
            <button type="button" id="btn-export-custom-card" class="detail-util-btn detail-util-btn-accent" data-export-card-id="${custom.id}">
              <i data-lucide="image-down" class="w-3.5 h-3.5"></i>
              <span>Xuất Thẻ Phong tục PNG</span>
            </button>
            <button type="button" id="btn-print-article" class="detail-util-btn" data-print-article="1">
              <i data-lucide="printer" class="w-3.5 h-3.5"></i>
              <span>In / Lưu PDF sạch</span>
            </button>
          </div>

          <!-- Editorial Lead directly on archival paper (TTS chunk 0) -->
          <div class="editorial-lead tts-readable" data-tts-idx="0" title="Chạm để nghe từ đầu bài">
            <p class="text-[15.5px] leading-relaxed m-0" style="color: var(--ios-secondary);">${custom.summary}</p>
          </div>

          ${sectionsHtml}
          ${offeringsHtml}
          ${folkQuoteHtml}
          ${ritualHtml}
          ${regionalHtml}
          ${buildChecklistHtml(custom.id)}
          ${etiquetteHtml}
          ${historyHtml}
          ${prayerHtml}
          ${pastPresentHtml}
          ${mythHtml}
          ${relatedAndNavHtml}
          ${citationsBlockHtml}
        </div>
      `;
      const _pf = document.getElementById('reading-progress-fill'); if (_pf) _pf.style.width = '0%';
      window.__nvCurrentRefsMap = Object.fromEntries(effectiveRefs.map((r, i) => [r.sourceId, { ref: r, num: i + 1 }]));
      if (typeof closeCitePreview === 'function') closeCitePreview();
      if (typeof updateJumpIndicator === 'function') requestAnimationFrame(updateJumpIndicator);
      const _btt = document.getElementById('btn-back-to-top'); if (_btt) _btt.classList.remove('show');
      detailNavTitleEl.textContent = custom.title;
      if (typeof indexFullArticleTtsBlocks === 'function') indexFullArticleTtsBlocks(custom);

      safeCreateIcons();
      const shortCheckId = custom.id;
      _readDwellTimer = setTimeout(() => {
        if (state.selectedCustomId !== shortCheckId) return;
        const scrollable = detailBodyEl.scrollHeight - detailBodyEl.clientHeight;
        if (scrollable <= 120) markCustomRead(shortCheckId);
      }, 3000);
    }

    // =========================================================================
    // 9. STATE MUTATION HANDLERS
    // =========================================================================
    function toggleCitations(explicitVal) {
      state.showCitations = typeof explicitVal === 'boolean' ? explicitVal : !state.showCitations;
      syncGlobalPreferences();
      renderDetail();
      if (state.activeTab === 'sources') renderSidebar();
      showToast(state.showCitations ? 'Đã hiện trích dẫn nguồn tài liệu' : 'Đã ẩn trích dẫn');
    }

    const TAB_HASH_MAP = {
      explore: '#/kham-pha',
      map: '#/ban-do',
      calendar: '#/tiet-le',
      sources: '#/nguon',
      saved: '#/da-luu'
    };

    function syncUrlHash(routeHash, mode = 'replace') {
      if (!routeHash || window.location.hash === routeHash) return;
      try {
        if (mode === 'push') history.pushState(history.state || null, '', routeHash);
        else history.replaceState(history.state || null, '', routeHash);
      } catch (_) {
        try { window.location.hash = routeHash; } catch (__) {}
      }
    }

    function closeMobileDetail() {
      if (history.state && history.state.view === 'detail') {
        history.back();
        return;
      }
      document.body.classList.remove('mobile-detail-open');
      syncUrlHash(TAB_HASH_MAP[state.activeTab] || '#/kham-pha', 'replace');
    }

    function applyRouteFromHash(rawHash) {
      const h = String(rawHash || '').trim();
      if (!h || h === '#' || h === '#/' || h === '#/kham-pha') {
        state.activeTab = 'explore';
        document.body.classList.remove('mobile-detail-open');
        return false;
      }
      if (h.startsWith('#/phong-tuc/')) {
        const rawId = decodeURIComponent(h.slice('#/phong-tuc/'.length).split('?')[0]);
        const cid = migrateCustomId(rawId);
        if (CUSTOMS.some(c => c.id === cid)) {
          openCustom(cid, { fromHistory: true });
          return true;
        }
      }
      if (h.startsWith('#/ban-do/')) {
        const hubId = decodeURIComponent(h.slice('#/ban-do/'.length).split('?')[0]);
        state.activeTab = 'map';
        if (CULTURAL_HUBS.some(hb => hb.id === hubId)) state.selectedHubId = hubId;
        document.body.classList.remove('mobile-detail-open');
        return false;
      }
      const tabEntry = Object.entries(TAB_HASH_MAP).find(([, val]) => val === h);
      if (tabEntry) {
        state.activeTab = tabEntry[0];
        document.body.classList.remove('mobile-detail-open');
        return false;
      }
      return false;
    }

    function openCustom(id, opts = {}) {
      const resolvedId = migrateCustomId(id);
      if (!CUSTOMS.some(c => c.id === resolvedId)) return;
      if (typeof stopTTS === 'function') stopTTS(true);
      state.selectedCustomId = resolvedId;
      try { localStorage.setItem('nepviet_last_custom', resolvedId); } catch (_) {}
      renderSidebar();
      renderDetail();
      detailBodyEl.scrollTop = 0;
      detailNavTitleEl.classList.add('collapsed-hidden');
      const targetHash = '#/phong-tuc/' + encodeURIComponent(resolvedId);
      if (window.innerWidth < 900) {
        document.body.classList.add('mobile-detail-open');
        if (!opts.fromHistory) {
          try {
            if (window.location.hash !== targetHash) {
              history.pushState({ view: 'detail', customId: resolvedId }, '', targetHash);
            }
          } catch (_) {}
        }
      } else if (!opts.fromHistory) {
        syncUrlHash(targetHash, 'replace');
      }
    }

    function toggleBookmark() {
      const id = state.selectedCustomId;
      const idx = state.savedIds.indexOf(id);
      if (idx >= 0) {
        state.savedIds.splice(idx, 1);
        showToast('Đã bỏ khỏi mục Đã lưu');
      } else {
        state.savedIds.push(id);
        showToast('Đã lưu vào mục Đã lưu');
      }
      persistState();
      syncGlobalPreferences();
      renderSidebar();
      renderDetail();
    }

    // =========================================================================
    // 10. EVENT LISTENERS (DELEGATED & DIRECT)
    // =========================================================================
    // Bottom Tab Bar
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeTab = btn.dataset.tab;
        const hash = state.activeTab === 'map' && state.selectedHubId
          ? '#/ban-do/' + encodeURIComponent(state.selectedHubId)
          : (TAB_HASH_MAP[state.activeTab] || '#/kham-pha');
        syncUrlHash(hash, 'replace');
        renderSidebar();
      });
    });

    // Category Pills (Delegated)
    categoryPillsEl.addEventListener('click', e => {
      const btn = e.target.closest('.cat-pill');
      if (!btn) return;
      state.selectedCategory = btn.dataset.cat;
      renderSidebar();
    });

    // Search Input
    searchInputEl.addEventListener('input', e => {
      state.searchQuery = e.target.value;
      renderSidebar();
    });

    searchClearEl.addEventListener('click', () => {
      state.searchQuery = '';
      searchInputEl.value = '';
      renderSidebar();
      searchInputEl.focus();
    });

    // Sidebar Clicks (Delegated)
    sidebarContentEl.addEventListener('click', e => {
      const customEl = e.target.closest('[data-open-custom]');
      if (customEl) {
        openCustom(customEl.dataset.openCustom);
        return;
      }
      const qfBtn = e.target.closest('[data-quick-filter]');
      if (qfBtn) {
        state.quickFilter = qfBtn.dataset.quickFilter;
        renderSidebar();
        return;
      }
      if (e.target.closest('#btn-toggle-map-zoom')) {
        state.mapExpanded = !state.mapExpanded;
        renderSidebar();
        return;
      }
      if (e.target.closest('#btn-reset-filter')) {
        state.searchQuery = '';
        state.selectedCategory = 'all';
        state.quickFilter = 'all';
        searchInputEl.value = '';
        renderSidebar();
        return;
      }
      if (e.target.closest('#btn-go-explore')) {
        state.activeTab = 'explore';
        renderSidebar();
        return;
      }
      if (e.target.closest('#toggle-citations-sources')) {
        toggleCitations();
        return;
      }
      const srcGroupBtn = e.target.closest('[data-source-group]');
      if (srcGroupBtn) {
        state.selectedSourceGroup = srcGroupBtn.dataset.sourceGroup;
        renderSidebar();
        return;
      }
      const mapRegBtn = e.target.closest('[data-map-region]');
      if (mapRegBtn) {
        state.selectedMapRegion = mapRegBtn.dataset.mapRegion;
        renderSidebar();
        return;
      }
      const hubBtn = e.target.closest('[data-select-hub]');
      if (hubBtn) {
        state.selectedHubId = hubBtn.dataset.selectHub;
        syncUrlHash('#/ban-do/' + encodeURIComponent(state.selectedHubId), 'replace');
        renderSidebar();
        return;
      }
      const seasonBtn = e.target.closest('[data-season]');
      if (seasonBtn) {
        state.selectedSeason = seasonBtn.dataset.season;
        renderSidebar();
      }
    });

    // Detail Pane Clicks (Delegated: Region Segmented Control, Inline Citation Switch, Jump to Citation)
    detailBodyEl.addEventListener('click', e => {
      const compareBtn = e.target.closest('#btn-toggle-region-compare');
      if (compareBtn) {
        state.compareRegions = !state.compareRegions;
        const prevScroll = detailBodyEl.scrollTop;
        renderDetail();
        detailBodyEl.scrollTop = prevScroll;
        return;
      }

      const eraBtn = e.target.closest('[data-open-era]');
      if (eraBtn && eraBtn.dataset.openEra) {
        openTimeline(eraBtn.dataset.openEra);
        return;
      }

      const tagBtn = e.target.closest('[data-search-tag]');
      if (tagBtn && tagBtn.dataset.searchTag) {
        state.activeTab = 'explore';
        state.selectedCategory = 'all';
        state.quickFilter = 'all';
        state.searchQuery = tagBtn.dataset.searchTag;
        searchInputEl.value = state.searchQuery;
        closeMobileDetail();
        renderSidebar();
        showToast('Đang lọc theo nhãn: ' + state.searchQuery);
        return;
      }
      const launchQuizBtn = e.target.closest('[data-launch-custom-quiz]');
      if (launchQuizBtn && typeof openQuizForCustom === 'function') {
        openQuizForCustom(launchQuizBtn.dataset.launchCustomQuiz);
        return;
      }
      const copyProvBtn = e.target.closest('[data-copy-proverb]');
      if (copyProvBtn) {
        const prov = FOLK_PROVERBS.find(p => p.id === copyProvBtn.dataset.copyProverb);
        if (prov) {
          const textToCopy = `“${prov.verse}”\n— ${prov.meaning} (Nếp Việt)`;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(textToCopy).then(() => showToast('Đã sao chép câu ca dao – tục ngữ')).catch(() => showToast('Đã sao chép'));
          } else {
            const ta = document.createElement('textarea');
            ta.value = textToCopy;
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); } catch (_) {}
            document.body.removeChild(ta);
            showToast('Đã sao chép câu ca dao – tục ngữ');
          }
        }
        return;
      }
      const openProvDeckBtn = e.target.closest('[data-open-proverb-deck]');
      if (openProvDeckBtn && typeof openProverbsDeckForCustom === 'function') {
        openProverbsDeckForCustom(openProvDeckBtn.dataset.openProverbDeck);
        return;
      }
      const openCustomBtn = e.target.closest('[data-open-custom]');
      if (openCustomBtn && openCustomBtn.dataset.openCustom) {
        openCustom(openCustomBtn.dataset.openCustom);
        return;
      }

      const regBtn = e.target.closest('#region-seg .ios-seg-btn');
      if (regBtn) {
        state.selectedRegionTab = regBtn.dataset.region;
        document.querySelectorAll('#region-seg .ios-seg-btn').forEach(b => {
          b.classList.toggle('active', b.dataset.region === state.selectedRegionTab);
        });
        const custom = CUSTOMS.find(c => c.id === state.selectedCustomId);
        const regionTextEl = document.getElementById('region-text');
        if (custom && regionTextEl) {
          regionTextEl.textContent = custom.regional[state.selectedRegionTab];
          const oldCk = document.getElementById('checklist-section');
          if (oldCk) {
            const temp = document.createElement('div');
            temp.innerHTML = buildChecklistHtml(custom.id);
            if (temp.firstElementChild) {
              oldCk.replaceWith(temp.firstElementChild);
              safeCreateIcons();
            }
          }
        }
        return;
      }

      const glossaryBtn = e.target.closest('[data-glossary-term]');
      if (glossaryBtn) {
        openGlossaryTerm(glossaryBtn.dataset.glossaryTerm);
        return;
      }

      const checkRow = e.target.closest('[data-toggle-check]');
      if (checkRow) {
        const key = checkRow.dataset.toggleCheck;
        const idx = Number(checkRow.dataset.checkIdx);
        if (!checklistState[key]) checklistState[key] = {};
        checklistState[key][idx] = !checklistState[key][idx];
        saveChecklistState();
        const oldCk = document.getElementById('checklist-section');
        if (oldCk) {
          const temp = document.createElement('div');
          temp.innerHTML = buildChecklistHtml(state.selectedCustomId);
          if (temp.firstElementChild) {
            oldCk.replaceWith(temp.firstElementChild);
            safeCreateIcons();
          }
        }
        return;
      }

      const resetCkBtn = e.target.closest('[data-reset-checklist]');
      if (resetCkBtn) {
        const key = resetCkBtn.dataset.resetChecklist;
        checklistState[key] = {};
        saveChecklistState();
        const oldCk = document.getElementById('checklist-section');
        if (oldCk) {
          const temp = document.createElement('div');
          temp.innerHTML = buildChecklistHtml(state.selectedCustomId);
          if (temp.firstElementChild) {
            oldCk.replaceWith(temp.firstElementChild);
            safeCreateIcons();
          }
        }
        showToast('Đã đặt lại danh sách chuẩn bị');
        return;
      }

      if (e.target.closest('#toggle-citations-inline')) {
        toggleCitations();
        return;
      }

      const citeBtn = e.target.closest('[data-jump-ref]');
      if (citeBtn) {
        e.stopPropagation();
        openCitePreview(citeBtn, citeBtn.dataset.jumpRef);
        return;
      }

      if (e.target.closest('#btn-open-prayer-reader')) {
        openPrayerReader();
        return;
      }
    });

    // Top Nav Controls
    toggleCitationsNavEl.addEventListener('click', () => toggleCitations());
    toggleCitationsSheetEl.addEventListener('click', () => toggleCitations());
    btnBookmarkEl.addEventListener('click', toggleBookmark);

    document.getElementById('btn-mobile-back').addEventListener('click', () => {
      closeMobileDetail();
    });

    window.addEventListener('popstate', () => {
      const openedDetail = applyRouteFromHash(window.location.hash);
      if (!openedDetail) renderSidebar();
    });
    window.addEventListener('hashchange', () => {
      const openedDetail = applyRouteFromHash(window.location.hash);
      if (!openedDetail) renderSidebar();
    });

    // P1: Quick Reader Popover (Aa)
    const qrPopoverEl = document.getElementById('quick-reader-popover');
    const btnQuickReaderEl = document.getElementById('btn-quick-reader');
    function setQuickReaderOpen(open) {
      if (!qrPopoverEl || !btnQuickReaderEl) return;
      qrPopoverEl.classList.toggle('open', open);
      btnQuickReaderEl.setAttribute('aria-expanded', String(open));
    }
    if (btnQuickReaderEl) {
      btnQuickReaderEl.addEventListener('click', e => {
        e.stopPropagation();
        setQuickReaderOpen(!qrPopoverEl.classList.contains('open'));
      });
    }
    const btnCloseQr = document.getElementById('btn-close-qr');
    if (btnCloseQr) btnCloseQr.addEventListener('click', () => setQuickReaderOpen(false));
    if (qrPopoverEl) {
      qrPopoverEl.addEventListener('click', e => {
        e.stopPropagation();
        const tBtn = e.target.closest('[data-qr-theme]');
        if (tBtn) {
          const t = tBtn.dataset.qrTheme;
          state.darkMode = t === 'dark';
          state.sepiaMode = t === 'sepia';
          persistState();
          syncGlobalPreferences();
          if (state.activeTab === 'map') renderSidebar();
          return;
        }
        const sBtn = e.target.closest('[data-qr-size]');
        if (sBtn) {
          state.fontSize = sBtn.dataset.qrSize;
          persistState();
          syncGlobalPreferences();
          return;
        }
        const fBtn = e.target.closest('[data-qr-family]');
        if (fBtn) {
          state.fontFamily = fBtn.dataset.qrFamily;
          persistState();
          syncGlobalPreferences();
          return;
        }
        const wBtn = e.target.closest('[data-qr-width]');
        if (wBtn) {
          state.readWidth = wBtn.dataset.qrWidth;
          persistState();
          syncGlobalPreferences();
          if (typeof updateJumpIndicator === 'function') requestAnimationFrame(updateJumpIndicator);
          return;
        }
        const lhBtn = e.target.closest('[data-qr-lh]');
        if (lhBtn) {
          state.lineHeight = lhBtn.dataset.qrLh;
          persistState();
          syncGlobalPreferences();
          return;
        }
        if (e.target.closest('#toggle-citations-qr')) {
          toggleCitations();
        }
      });
    }
    document.addEventListener('click', e => {
      if (qrPopoverEl && qrPopoverEl.classList.contains('open') && !qrPopoverEl.contains(e.target) && e.target !== btnQuickReaderEl) {
        setQuickReaderOpen(false);
      }
    });

    // Settings Sheet
    function setSettingsOpen(open) {
      state.settingsOpen = open;
      settingsBackdropEl.classList.toggle('open', open);
    }

    document.getElementById('btn-open-settings').addEventListener('click', () => setSettingsOpen(true));
    document.getElementById('btn-close-settings').addEventListener('click', () => setSettingsOpen(false));
    settingsBackdropEl.addEventListener('click', e => {
      if (e.target === settingsBackdropEl) setSettingsOpen(false);
    });

    toggleDarkSheetEl.addEventListener('click', () => {
      state.darkMode = !state.darkMode;
      if (state.darkMode) state.sepiaMode = false;
      persistState();
      syncGlobalPreferences();
      if (state.activeTab === 'map') renderSidebar();
      showToast(state.darkMode ? 'Đã bật giao diện tối' : 'Đã chuyển sang giao diện sáng');
    });

    document.getElementById('font-size-seg').addEventListener('click', e => {
      const btn = e.target.closest('.ios-seg-btn');
      if (!btn) return;
      state.fontSize = btn.dataset.size;
      persistState();
      syncGlobalPreferences();
    });

    // Keyboard Escape to close sheet or mobile detail
    document.addEventListener('keydown', e => {
      const cmdkOpen = typeof cmdkBackdropEl !== 'undefined' && cmdkBackdropEl && cmdkBackdropEl.classList.contains('open');
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        if (typeof openCmdk === 'function') {
          if (cmdkOpen) closeCmdk();
          else openCmdk();
        }
        return;
      }
      if (e.key === 'Escape') {
        const pr = document.getElementById('prayer-reader-backdrop');
        const cp = document.getElementById('cite-preview-popover');
        const lb = document.getElementById('lightbox-backdrop');
        const sc = document.getElementById('sharecard-backdrop');
        const tl = document.getElementById('timeline-backdrop');
        if (cmdkOpen) closeCmdk();
        else if (pr && pr.classList.contains('open')) closePrayerReader();
        else if (cp && cp.classList.contains('open')) closeCitePreview();
        else if (lb && lb.classList.contains('open')) lb.classList.remove('open');
        else if (sc && sc.classList.contains('open')) sc.classList.remove('open');
        else if (tl && tl.classList.contains('open')) tl.classList.remove('open');
        else if (qrPopoverEl && qrPopoverEl.classList.contains('open')) setQuickReaderOpen(false);
        else if (printBackdropEl.classList.contains('open')) setPrintOpen(false);
        else if (glossaryBackdropEl.classList.contains('open')) closeGlossary();
        else if (quizState.open) setQuizOpen(false);
        else if (state.actionSheetOpen) setActionSheetOpen(false);
        else if (state.settingsOpen) setSettingsOpen(false);
        else if (state.zenMode && typeof setZenMode === 'function') setZenMode(false);
        else closeMobileDetail();
        return;
      }
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (e.key === '/' && !cmdkOpen && tag !== 'input' && tag !== 'textarea' && tag !== 'select' && !quizState.open) {
        e.preventDefault();
        if (typeof openCmdk === 'function') openCmdk();
        return;
      }
      // Flashcard keyboard shortcuts (when Flashcard modal is active & not typing in an input)
      if (quizState.open && studyState.mode === 'flashcard' && tag !== 'input' && tag !== 'textarea' && tag !== 'select') {
        if (e.code === 'Space') {
          e.preventDefault();
          studyState.fcFlipped = !studyState.fcFlipped;
          const card = quizBodyEl.querySelector('.fc-card');
          if (card) card.classList.toggle('flipped', studyState.fcFlipped);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          studyState.fcIndex = (studyState.fcIndex + 1) % studyState.fcKeys.length;
          studyState.fcFlipped = false;
          renderFlashcardMode();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          studyState.fcIndex = (studyState.fcIndex - 1 + studyState.fcKeys.length) % studyState.fcKeys.length;
          studyState.fcFlipped = false;
          renderFlashcardMode();
        } else if (e.key === 'k' || e.key === 'K') {
          e.preventDefault();
          const btn = document.getElementById('btn-fc-mark-known');
          if (btn) btn.click();
        }
      }
    });


    // =========================================================================
    // GÓI 2: D3 VECTOR MAP OF VIETNAM (Natural Earth TopoJSON via jsDelivr)
    // =========================================================================
        // Persistent per-region pan/zoom transform state for Vietnam Heritage Atlas
    const vnMapViewState = { region: null, k: 1, tx: 0, ty: 0, baseKmPerPx: 4 };

    function renderVietnamMap(visibleHubs, activeHubId) {
      const el = document.getElementById('vn-vector-map');
      if (!el) return;

      const data = window.VN_MAP_DATA;
      if (!data || !data.vietnam) {
        el.innerHTML = `<div class="p-4 h-full flex flex-col items-center justify-center text-center text-xs" style="color: var(--ios-secondary);">
          <div class="font-semibold mb-1" style="color: var(--ios-label);">Chọn điểm di sản bên dưới</div>
          <div class="flex flex-wrap justify-center gap-1.5 mt-2">
            ${visibleHubs.map(h => `<button type="button" data-select-hub="${h.id}" class="px-2.5 py-1 rounded-full text-xs font-medium" style="background: ${h.id === activeHubId ? 'var(--ios-tint)' : 'var(--ios-fill)'}; color: ${h.id === activeHubId ? '#fff' : 'var(--ios-label)'};">${h.name}</button>`).join('')}
          </div>
        </div>`;
        return;
      }

      // Reset zoom/pan cleanly when user switches region tab
      if (vnMapViewState.region !== state.selectedMapRegion) {
        vnMapViewState.region = state.selectedMapRegion;
        vnMapViewState.k = 1;
        vnMapViewState.tx = 0;
        vnMapViewState.ty = 0;
      }

      const width = el.clientWidth || 350;
      const height = el.clientHeight || (state.mapExpanded ? 490 : 340);
      const MAP_REGION_BOUNDS = {
        all: { minLon: 101.4, maxLon: 116.0, minLat: 7.8, maxLat: 23.8 },
        bac: { minLon: 101.5, maxLon: 110.2, minLat: 19.2, maxLat: 23.85 },
        trung: { minLon: 105.2, maxLon: 113.8, minLat: 10.6, maxLat: 19.6 },
        'tay-nguyen': { minLon: 106.4, maxLon: 109.6, minLat: 11.2, maxLat: 15.6 },
        nam: { minLon: 103.4, maxLon: 112.4, minLat: 8.1, maxLat: 12.2 }
      };
      const bounds = MAP_REGION_BOUNDS[state.selectedMapRegion] || MAP_REGION_BOUNDS.all;
      const padX = 20, padY = 16;
      const { minLon, maxLon, minLat, maxLat } = bounds;

      const mercX = (lon) => (lon * Math.PI) / 180;
      const mercY = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI / 180) / 2));
      const xMinM = mercX(minLon), xMaxM = mercX(maxLon);
      const yMinM = mercY(minLat), yMaxM = mercY(maxLat);
      const xSpan = xMaxM - xMinM;
      const ySpan = yMaxM - yMinM;
      const scale = Math.min((width - padX * 2) / xSpan, (height - padY * 2) / ySpan);
      const offsetX = (width - xSpan * scale) / 2;
      const offsetY = (height - ySpan * scale) / 2;

      const project = ([lon, lat]) => [
        offsetX + (mercX(lon) - xMinM) * scale,
        offsetY + (yMaxM - mercY(lat)) * scale
      ];
      vnMapViewState.project = project;
      vnMapViewState.width = width;
      vnMapViewState.height = height;

      // Real-world km per CSS pixel at k=1 for dynamic scale bar
      const midLatRad = ((minLat + maxLat) / 2) * Math.PI / 180;
      const earthRadiusKm = 6371;
      vnMapViewState.baseKmPerPx = (earthRadiusKm * Math.cos(midLatRad)) / scale;

      const geomToPath = (geom) => {
        const ringsToD = (rings) => rings.map(ring =>
          ring.map((pt, i) => {
            const [x, y] = project(pt);
            return (i === 0 ? 'M' : 'L') + x.toFixed(1) + ',' + y.toFixed(1);
          }).join('') + 'Z'
        ).join('');
        if (geom.type === 'Polygon') return ringsToD(geom.coordinates);
        if (geom.type === 'MultiPolygon') return geom.coordinates.map(ringsToD).join('');
        return '';
      };

      const lineToPath = (coords) => coords.map((pt, i) => {
        const [x, y] = project(pt);
        return (i === 0 ? 'M' : 'L') + x.toFixed(1) + ',' + y.toFixed(1);
      }).join('');

      const isDark = !!state.darkMode;
      const gridColor = isDark ? 'rgba(200, 164, 93, 0.11)' : 'rgba(27, 94, 88, 0.11)';
      const coordTextColor = isDark ? 'rgba(239, 232, 220, 0.36)' : 'rgba(27, 94, 88, 0.48)';
      const neighborFill = isDark ? 'rgba(239, 232, 220, 0.04)' : 'rgba(120, 113, 108, 0.08)';
      const neighborStroke = isDark ? 'rgba(239, 232, 220, 0.10)' : 'rgba(120, 113, 108, 0.18)';
      const vnStroke = isDark ? '#4FD1C5' : '#1B5E58';
      const coastHalo = isDark ? 'rgba(79, 209, 197, 0.14)' : 'rgba(27, 94, 88, 0.13)';
      const riverColor = isDark ? 'rgba(125, 211, 252, 0.45)' : 'rgba(2, 132, 199, 0.42)';
      const seaLabelColor = isDark ? 'rgba(203, 213, 225, 0.34)' : 'rgba(27, 94, 88, 0.42)';
      const unescoColor = isDark ? '#F59E0B' : '#B45309';

      // 1. Cartographic Graticule (2-degree lat/lon grid)
      let graticuleSvg = '';
      for (let lon = 102; lon <= 116; lon += 2) {
        const [gx] = project([lon, minLat]);
        if (gx > 12 && gx < width - 12) {
          graticuleSvg += `<line x1="${gx.toFixed(1)}" y1="0" x2="${gx.toFixed(1)}" y2="${height}" stroke="${gridColor}" stroke-width="0.6" stroke-dasharray="2.5,3" />`;
          graticuleSvg += `<text x="${(gx + 2).toFixed(1)}" y="11" font-size="7.5" font-family="var(--font-serif)" fill="${coordTextColor}">${lon}°Đ</text>`;
        }
      }
      for (let lat = 8; lat <= 24; lat += 2) {
        const [, gy] = project([minLon, lat]);
        if (gy > 16 && gy < height - 16) {
          graticuleSvg += `<line x1="0" y1="${gy.toFixed(1)}" x2="${width}" y2="${gy.toFixed(1)}" stroke="${gridColor}" stroke-width="0.6" stroke-dasharray="2.5,3" />`;
          graticuleSvg += `<text x="5" y="${(gy - 2.5).toFixed(1)}" font-size="7.5" font-family="var(--font-serif)" fill="${coordTextColor}">${lat}°B</text>`;
        }
      }

      // 2. Neighbors + Bathymetric Halo + Vietnam Landmass
      const neighborsSvg = (data.neighbors || []).map(g =>
        `<path d="${geomToPath(g)}" fill="${neighborFill}" stroke="${neighborStroke}" stroke-width="0.55" />`
      ).join('');

      const adminMode = state.mapAdminMode || 'compare';
      const provPalette = isDark
        ? ['#1F4742', '#26423A', '#1D3C46', '#2E3E37']
        : ['#D6E6DF', '#E5E8D8', '#DCE4E7', '#EAE2D4'];
      const newBorderStroke = isDark ? 'rgba(92, 214, 201, 0.85)' : 'rgba(24, 78, 73, 0.78)';
      const oldBorderStroke = isDark ? 'rgba(226, 168, 107, 0.82)' : 'rgba(166, 93, 59, 0.76)';

      const vnPathD = geomToPath(data.vietnam);
      const provsNew = data.provincesNew || [];
      const provsOld = data.provincesOld || [];
      const dissolved = data.dissolvedBorders || [];

      let adminPolysSvg = '';
      let dissolvedBordersSvg = '';
      let provLabelsSvg = '';

      if (provsNew.length) {
        if (adminMode === 'old' && provsOld.length) {
          // Pre-merger 63 provinces mode
          adminPolysSvg = provsOld.map((p, idx) => {
            const dStr = p.geom ? geomToPath(p.geom) : '';
            if (!dStr) return '';
            const fill = provPalette[idx % provPalette.length];
            const info = p.changed
              ? `${p.name} (trước 2025) → Nay thuộc ${p.newName}`
              : `${p.name} · Giữ nguyên sau sáp nhập 2025`;
            return `<path class="vn-prov-path" d="${dStr}" fill="${fill}" stroke="${oldBorderStroke}" stroke-width="0.85" stroke-dasharray="2.4,1.6" stroke-linejoin="round" vector-effect="non-scaling-stroke" data-prov-id="${escapeHtml(p.newId || '')}" data-prov-old="${escapeHtml(p.name || '')}" data-prov-info="${escapeHtml(info)}"><title>${escapeHtml(info)}</title></path>`;
          }).join('');
        } else {
          // 'compare' (34 solid + 63 dashed interior) or 'new' (34 solid only)
          adminPolysSvg = provsNew.map(p => {
            const dStr = p.geom ? geomToPath(p.geom) : '';
            if (!dStr) return '';
            const fill = provPalette[(p.c || 0) % provPalette.length];
            const info = p.merged
              ? `${p.name} (sau 2025) · Hợp nhất: ${p.members.join(' + ')}`
              : `${p.name} · Giữ nguyên đơn vị hành chính`;
            return `<path class="vn-prov-path" d="${dStr}" fill="${fill}" stroke="${newBorderStroke}" stroke-width="1.05" stroke-linejoin="round" vector-effect="non-scaling-stroke" data-prov-id="${escapeHtml(p.id || '')}" data-prov-info="${escapeHtml(info)}"><title>${escapeHtml(info)}</title></path>`;
          }).join('');

          if (adminMode === 'compare' && dissolved.length) {
            dissolvedBordersSvg = dissolved.map(seg =>
              `<path d="${lineToPath(seg.coords)}" fill="none" stroke="${oldBorderStroke}" stroke-width="1.05" stroke-dasharray="3.2,2.4" stroke-linecap="round" vector-effect="non-scaling-stroke" pointer-events="none" />`
            ).join('');
          }
        }

        // Scale-invariant Province Name Labels (revealed smoothly on zoom)
        if (adminMode !== 'old') {
          provLabelsSvg += provsNew.map(p => {
            if (!p.label) return '';
            const [lx, ly] = project(p.label);
            if (lx < -20 || lx > width + 20 || ly < -20 || ly > height + 20) return '';
            const shortLbl = p.name.replace(/^TP\.\s*/, '');
            return `<g class="vn-prov-anchor" transform="translate(${lx.toFixed(1)}, ${ly.toFixed(1)})"><g class="vn-prov-scaler"><text class="vn-prov-label-new" text-anchor="middle" dy="2.5">${escapeHtml(shortLbl)}</text></g></g>`;
          }).join('');
        }
        if (adminMode === 'compare' || adminMode === 'old') {
          provLabelsSvg += provsOld.filter(p => adminMode === 'old' || p.changed).map(p => {
            if (!p.label) return '';
            const [lx, ly] = project(p.label);
            if (lx < -20 || lx > width + 20 || ly < -20 || ly > height + 20) return '';
            const lbl = adminMode === 'old' ? p.shortName : (p.shortName + ' (cũ)');
            // Offset slightly downward in compare mode so it never sits directly on top of the new province name
            const dy = adminMode === 'compare' ? '9.5' : '2.5';
            return `<g class="vn-prov-anchor" transform="translate(${lx.toFixed(1)}, ${ly.toFixed(1)})"><g class="vn-prov-scaler"><text class="vn-prov-label-old" text-anchor="middle" dy="${dy}">${escapeHtml(lbl)}</text></g></g>`;
          }).join('');
        }
      }

      const vnSvg = `
        <path d="${vnPathD}" fill="none" stroke="${coastHalo}" stroke-width="6" stroke-linejoin="round" />
        ${adminPolysSvg || `<path d="${vnPathD}" fill="url(#vn-land-grad)" stroke="${vnStroke}" stroke-width="1.25" stroke-linejoin="round" />`}
        <g class="vn-dissolved-layer">${dissolvedBordersSvg}</g>
        <path d="${vnPathD}" fill="none" stroke="${vnStroke}" stroke-width="1.35" stroke-linejoin="round" vector-effect="non-scaling-stroke" pointer-events="none" />
      `;

      // 3. Major Cultural Rivers (real WGS84 coordinates)
      const VN_RIVERS = [
        // Sông Hồng
        [[103.96, 22.50], [104.55, 22.02], [104.90, 21.70], [105.40, 21.30], [105.86, 21.04], [106.10, 20.65], [106.56, 20.28]],
        // Sông Đà (nhánh Tây Bắc)
        [[103.16, 22.06], [103.85, 21.52], [104.65, 21.15], [105.35, 21.25]],
        // Sông Cầu / Kinh Bắc
        [[105.84, 21.58], [106.08, 21.20], [106.32, 21.12], [106.55, 20.92]],
        // Sông Mã (Thanh Hóa)
        [[104.80, 20.42], [105.45, 20.02], [105.90, 19.80]],
        // Sông Hương (Huế)
        [[107.38, 16.32], [107.58, 16.46], [107.65, 16.56]],
        // Sông Thu Bồn (Quảng Nam - Hội An)
        [[107.92, 15.72], [108.16, 15.84], [108.38, 15.88]],
        // Sông Tiền (Cửu Long)
        [[105.12, 10.90], [105.62, 10.45], [106.15, 10.28], [106.72, 10.02]],
        // Sông Hậu (Cửu Long)
        [[105.08, 10.72], [105.44, 10.38], [105.78, 10.04], [106.22, 9.54]]
      ];
      const riversSvg = VN_RIVERS.map(r =>
        `<path d="${lineToPath(r)}" fill="none" stroke="${riverColor}" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round" />`
      ).join('');

      // 4. Water Bodies & Archipelagos (Hoàng Sa, Trường Sa)
      let seaLabelsSvg = '';
      const seaEntries = [
        { name: 'BIỂN ĐÔNG', coords: [112.2, 13.6], size: 10, spacing: 2.8 },
        { name: 'Vịnh Bắc Bộ', coords: [107.9, 19.6], size: 7.8, spacing: 0.8 },
        { name: 'Vịnh Thái Lan', coords: [102.9, 9.5], size: 7.5, spacing: 0.6 }
      ];
      for (const s of seaEntries) {
        const [sx, sy] = project(s.coords);
        if (sx > 18 && sx < width - 18 && sy > 18 && sy < height - 18) {
          seaLabelsSvg += `<text x="${sx.toFixed(1)}" y="${sy.toFixed(1)}" text-anchor="middle" font-family="var(--font-serif)" font-style="italic" font-size="${s.size}" letter-spacing="${s.spacing}" fill="${seaLabelColor}">${s.name}</text>`;
        }
      }

      const archSvg = (data.archipelagos || []).filter(a => {
        const [lon, lat] = a.coords || [0, 0];
        return lon >= minLon - 0.5 && lon <= maxLon + 0.5 && lat >= minLat - 0.5 && lat <= maxLat + 0.5;
      }).map(a => {
        const [lx, ly] = project(a.coords);
        const dots = (a.dots || []).map(d => {
          const [dx, dy] = project(d);
          return `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="1.5" fill="${vnStroke}" opacity="0.88" />`;
        }).join('');
        const subTitle = a.name.includes('Hoàng Sa') ? 'QĐ. Hoàng Sa (Đà Nẵng)' : (a.name.includes('Trường Sa') ? 'QĐ. Trường Sa (Khánh Hòa)' : a.name);
        return `<g>
          <rect x="${(lx - 26).toFixed(1)}" y="${(ly - 13).toFixed(1)}" width="52" height="28" rx="4" fill="none" stroke="${vnStroke}" stroke-width="0.6" stroke-dasharray="2.5,2.5" opacity="0.45" />
          ${dots}
          <text x="${lx.toFixed(1)}" y="${(ly + 11.5).toFixed(1)}" text-anchor="middle" font-family="var(--font-serif)" font-size="7.5" font-style="italic" fill="${seaLabelColor}">${subTitle}</text>
        </g>`;
      }).join('');

      // Subtle Côn Đảo island silhouette (offshore South Vietnam)
      const [cdx, cdy] = project([106.605, 8.683]);
      const conDaoSvg = (106.605 >= minLon && 106.605 <= maxLon && 8.683 >= minLat && 8.683 <= maxLat)
        ? `<circle cx="${cdx.toFixed(1)}" cy="${cdy.toFixed(1)}" r="2.6" fill="url(#vn-land-grad)" stroke="${vnStroke}" stroke-width="0.9" />`
        : '';

      // 5. Smart 12-slot Collision Solver + Zoom-Reveal Hidden Labels
      const dotBoxes = visibleHubs.map(h => {
        const [hx, hy] = project(h.coords);
        const r = h.id === activeHubId ? 8 : 5.5;
        return { id: h.id, x0: hx - r, y0: hy - r, x1: hx + r, y1: hy + r };
      });
      const placedBoxes = [];
      const overlaps = (b, ownerId) => {
        if (b.x0 < 5 || b.x1 > width - 5 || b.y0 < 12 || b.y1 > height - 6) return true;
        for (const d of dotBoxes) {
          if (d.id === ownerId) continue;
          if (!(b.x1 + 2 < d.x0 || b.x0 - 2 > d.x1 || b.y1 + 1.5 < d.y0 || b.y0 - 1.5 > d.y1)) return true;
        }
        for (const p of placedBoxes) {
          if (!(b.x1 + 3 < p.x0 || b.x0 - 3 > p.x1 || b.y1 + 2 < p.y0 || b.y0 - 2 > p.y1)) return true;
        }
        return false;
      };

      const orderedHubs = [...visibleHubs].sort((a, b) => (b.id === activeHubId ? 1 : 0) - (a.id === activeHubId ? 1 : 0));
      const labelPlan = {};
      for (const hub of orderedHubs) {
        const [px, py] = project(hub.coords);
        const estW = Math.max(40, hub.name.length * 5.5);
        const mkBox = (dx, dy, anchor) => {
          const x0 = anchor === 'start' ? px + dx : (anchor === 'end' ? px + dx - estW : px + dx - estW / 2);
          return { x0, y0: py + dy - 9.5, x1: x0 + estW, y1: py + dy + 2.5 };
        };
        const candidates = [
          { dx: 8.5, dy: 3.5, anchor: 'start', leader: false },
          { dx: -8.5, dy: 3.5, anchor: 'end', leader: false },
          { dx: 0, dy: -9.5, anchor: 'middle', leader: false },
          { dx: 0, dy: 15.5, anchor: 'middle', leader: false },
          { dx: 8, dy: -8, anchor: 'start', leader: false },
          { dx: -8, dy: 14, anchor: 'end', leader: false },
          { dx: 22, dy: 13, anchor: 'start', leader: true },
          { dx: -22, dy: 13, anchor: 'end', leader: true },
          { dx: 22, dy: -15, anchor: 'start', leader: true },
          { dx: -22, dy: -15, anchor: 'end', leader: true },
          { dx: 26, dy: 3, anchor: 'start', leader: true },
          { dx: -26, dy: 3, anchor: 'end', leader: true }
        ].map(c => ({ ...c, box: mkBox(c.dx, c.dy, c.anchor) }));
        let chosen = null;
        for (const c of candidates) {
          if (!overlaps(c.box, hub.id)) {
            chosen = c;
            placedBoxes.push(c.box);
            break;
          }
        }
        if (!chosen) {
          // Hidden at 1x to keep map clean, automatically revealed when zoomed in >= 1.45x
          chosen = { dx: 8.5, dy: 3.5, anchor: 'start', leader: false, zoomReveal: hub.id !== activeHubId };
          if (hub.id === activeHubId) placedBoxes.push(candidates[0].box);
        }
        labelPlan[hub.id] = chosen;
      }

      // 6. Heritage-Tiered Cartographic Pins (scale-invariant inner group)
      const pinsSvg = visibleHubs.map(hub => {
        const [px, py] = project(hub.coords);
        const isActive = hub.id === activeHubId;
        const isUnesco = (HUB_HERITAGE_MAP[hub.id] || '') === 'unesco';
        const baseFill = isActive ? (isDark ? '#FF453A' : '#9B2226') : (isUnesco ? unescoColor : vnStroke);
        const ring = isActive
          ? `<circle class="map-active-pulse" r="8.5" fill="${isDark ? 'rgba(255,69,58,0.38)' : 'rgba(155,34,38,0.32)'}" />
             <circle r="9.5" fill="none" stroke="${baseFill}" stroke-width="1" opacity="0.55" />`
          : (isUnesco ? `<circle r="6.8" fill="none" stroke="${unescoColor}" stroke-width="1" stroke-dasharray="1.8,1.2" opacity="0.85" />` : '');
        const plan = labelPlan[hub.id];
        const leaderSvg = (plan && plan.leader)
          ? `<line class="map-leader-line" x1="0" y1="0" x2="${plan.dx + (plan.anchor === 'start' ? -2 : 2)}" y2="${plan.dy - 3}" />`
          : '';
        const labelCls = `map-pin-label${plan && plan.zoomReveal ? ' zoom-reveal' : ''}`;
        const labelSvg = plan
          ? `${leaderSvg}<text class="${labelCls}" x="${plan.dx}" y="${plan.dy}" text-anchor="${plan.anchor}" style="${isActive ? 'font-weight:700;font-size:10.8px;' : ''}">${hub.name}</text>`
          : '';
        return `<g class="vn-pin-anchor" transform="translate(${px.toFixed(1)}, ${py.toFixed(1)})" data-select-hub="${hub.id}" style="cursor:pointer;">
          <g class="vn-pin-scaler">
            <title>${hub.name} — ${hub.label} (${hub.customIds.length} phong tục)</title>
            <circle r="11" fill="transparent" />
            ${ring}
            <circle class="map-pin-circle" r="${isActive ? 5.8 : (isUnesco ? 4.4 : 3.9)}" fill="${baseFill}" stroke="#FAF8F4" stroke-width="1.5" />
            ${labelSvg}
          </g>
        </g>`;
      }).join('');

      // 7. Minimalist Cartographic Compass Rose (top-left, static overlay)
      const compassColor = isDark ? 'rgba(239,232,220,0.48)' : 'rgba(27,94,88,0.58)';
      const compassSvg = `
        <g transform="translate(26, 28)" pointer-events="none" opacity="0.9">
          <circle r="12" fill="${isDark ? 'rgba(18,24,26,0.55)' : 'rgba(250,248,244,0.65)'}" stroke="${compassColor}" stroke-width="0.6" />
          <path d="M0,-10 L2.3,-2.3 L0,-3.6 L-2.3,-2.3 Z" fill="${isDark ? '#D9534F' : '#9B2226'}" />
          <path d="M0,10 L2.3,2.3 L0,3.6 L-2.3,2.3 Z" fill="${compassColor}" />
          <path d="M-9,0 L-2.3,-1.8 L-3.2,0 L-2.3,1.8 Z M9,0 L2.3,-1.8 L3.2,0 L2.3,1.8 Z" fill="${compassColor}" opacity="0.7" />
          <text x="0" y="-13.5" text-anchor="middle" font-family="var(--font-serif)" font-size="7.5" font-weight="700" fill="${isDark ? '#D9534F' : '#9B2226'}">B</text>
        </g>
      `;

      el.innerHTML = `<svg id="vn-map-svg" width="100%" height="100%" viewBox="0 0 ${width} ${height}" role="img" aria-label="Bản đồ di sản văn hóa Việt Nam">
        <defs>
          <linearGradient id="vn-land-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${isDark ? '#1D4D4A' : '#D2E5E1'}" />
            <stop offset="55%" stop-color="${isDark ? '#183F3D' : '#C5DDD8'}" />
            <stop offset="100%" stop-color="${isDark ? '#1F3A36' : '#DCE7DE'}" />
          </linearGradient>
        </defs>
        <g id="vn-map-viewport">
          <g>${graticuleSvg}</g>
          <g>${neighborsSvg}</g>
          ${vnSvg}
          ${conDaoSvg}
          <g>${riversSvg}</g>
          <g>${seaLabelsSvg}</g>
          <g>${archSvg}</g>
          <g class="vn-prov-labels-layer">${provLabelsSvg}</g>
          <g>${pinsSvg}</g>
        </g>
        ${compassSvg}
      </svg>`;

      attachVietnamMapPanZoom(el, width, height);
    }

    function attachVietnamMapPanZoom(containerEl, width, height) {
      const svg = containerEl.querySelector('#vn-map-svg');
      const vp = containerEl.querySelector('#vn-map-viewport');
      if (!svg || !vp) return;

      const MIN_K = 1;
      const MAX_K = 6;
      const zoomPill = document.getElementById('vn-map-zoom-pill');
      const scaleLabel = document.getElementById('vn-map-scale-label');
      const scaleLine = document.getElementById('vn-map-scale-line');
      const pinScalers = vp.querySelectorAll('.vn-pin-scaler');
      const provScalers = vp.querySelectorAll('.vn-prov-scaler');

      const clampView = () => {
        const k = Math.max(MIN_K, Math.min(MAX_K, vnMapViewState.k));
        vnMapViewState.k = k;
        const minTx = width * (1 - k) - width * 0.15;
        const maxTx = width * 0.15;
        const minTy = height * (1 - k) - height * 0.15;
        const maxTy = height * 0.15;
        if (k <= 1.001) {
          vnMapViewState.tx = 0;
          vnMapViewState.ty = 0;
        } else {
          vnMapViewState.tx = Math.max(minTx, Math.min(maxTx, vnMapViewState.tx));
          vnMapViewState.ty = Math.max(minTy, Math.min(maxTy, vnMapViewState.ty));
        }
      };

      const applyTransform = () => {
        clampView();
        const { k, tx, ty } = vnMapViewState;
        vp.setAttribute('transform', `translate(${tx.toFixed(2)}, ${ty.toFixed(2)}) scale(${k.toFixed(4)})`);
        const inv = (1 / Math.pow(k, 0.88)).toFixed(4);
        const provInv = (1 / Math.pow(k, 0.82)).toFixed(4);
        pinScalers.forEach(g => g.setAttribute('transform', `scale(${inv})`));
        provScalers.forEach(g => g.setAttribute('transform', `scale(${provInv})`));
        containerEl.classList.toggle('is-zoomed', k >= 1.45);
        containerEl.classList.toggle('zoom-t1', k >= 1.35);
        containerEl.classList.toggle('zoom-t2', k >= 2.20);
        if (zoomPill) zoomPill.textContent = `${k.toFixed(1)}×`;
        if (scaleLabel && scaleLine) {
          const kmPerPx = (vnMapViewState.baseKmPerPx || 4) / k;
          const niceSteps = [10, 20, 50, 100, 200, 300, 500];
          let chosenKm = 200;
          for (const s of niceSteps) {
            const px = s / kmPerPx;
            if (px >= 34 && px <= 82) { chosenKm = s; break; }
          }
          const barPx = Math.max(28, Math.min(86, Math.round(chosenKm / kmPerPx)));
          scaleLabel.textContent = `${chosenKm} km`;
          scaleLine.style.width = `${barPx}px`;
        }
      };

      const zoomAt = (factor, cx, cy) => {
        const oldK = vnMapViewState.k;
        const newK = Math.max(MIN_K, Math.min(MAX_K, oldK * factor));
        if (Math.abs(newK - oldK) < 0.001) return;
        const ratio = newK / oldK;
        vnMapViewState.tx = cx - (cx - vnMapViewState.tx) * ratio;
        vnMapViewState.ty = cy - (cy - vnMapViewState.ty) * ratio;
        vnMapViewState.k = newK;
        applyTransform();
      };

      applyTransform();

      // Đợt I (v13.5.0): Focus & zoom directly to a searched province (34 new or 63 old)
      window.__focusMapProvince = (provId, oldName, lonLat, infoText) => {
        if (lonLat && typeof vnMapViewState.project === 'function') {
          const [px, py] = vnMapViewState.project(lonLat);
          const targetK = 2.85;
          vnMapViewState.k = targetK;
          vnMapViewState.tx = width / 2 - px * targetK;
          vnMapViewState.ty = height / 2 - py * targetK;
          applyTransform();
        }
        svg.querySelectorAll('.vn-prov-path.active-prov').forEach(p => p.classList.remove('active-prov'));
        const targetPath = svg.querySelector(`.vn-prov-path[data-prov-id="${provId}"]`);
        if (targetPath) targetPath.classList.add('active-prov');
        const pill = document.getElementById('vn-map-prov-pill');
        if (pill && infoText) {
          pill.textContent = infoText;
          pill.classList.add('show');
        }
        if (typeof window.__renderSelectedProvincePanel === 'function' && provId) {
          window.__renderSelectedProvincePanel(provId, oldName || '');
        }
      };

      // Toolbar buttons (+, -, reset)
      const btnIn = document.getElementById('btn-map-zoom-in');
      const btnOut = document.getElementById('btn-map-zoom-out');
      const btnReset = document.getElementById('btn-map-zoom-reset');
      if (btnIn) btnIn.onclick = (e) => { e.stopPropagation(); zoomAt(1.45, width / 2, height / 2); };
      if (btnOut) btnOut.onclick = (e) => { e.stopPropagation(); zoomAt(1 / 1.45, width / 2, height / 2); };
      if (btnReset) btnReset.onclick = (e) => {
        e.stopPropagation();
        vnMapViewState.k = 1; vnMapViewState.tx = 0; vnMapViewState.ty = 0;
        applyTransform();
      };

      // Province tap/click info badge & local customs panel (in-place, preserves zoom/pan)
      const provPill = document.getElementById('vn-map-prov-pill');
      svg.addEventListener('click', (e) => {
        if (e.target.closest('[data-select-hub]')) return;
        const provEl = e.target.closest('.vn-prov-path');
        svg.querySelectorAll('.vn-prov-path.active-prov').forEach(p => p.classList.remove('active-prov'));
        if (provEl) {
          provEl.classList.add('active-prov');
          const info = provEl.getAttribute('data-prov-info') || '';
          const provId = provEl.getAttribute('data-prov-id') || '';
          const oldName = provEl.getAttribute('data-prov-old') || '';
          if (provPill && info) {
            provPill.textContent = info;
            provPill.classList.add('show');
          }
          if (typeof window.__renderSelectedProvincePanel === 'function' && provId) {
            window.__renderSelectedProvincePanel(provId, oldName);
          }
        } else {
          if (provPill) provPill.classList.remove('show');
          if (typeof window.__clearSelectedProvincePanel === 'function') {
            window.__clearSelectedProvincePanel();
          }
        }
      });

      // Mouse wheel zoom centered at cursor
      containerEl.addEventListener('wheel', (e) => {
        e.preventDefault();
        const rect = svg.getBoundingClientRect();
        const cx = ((e.clientX - rect.left) / rect.width) * width;
        const cy = ((e.clientY - rect.top) / rect.height) * height;
        const factor = e.deltaY < 0 ? 1.22 : (1 / 1.22);
        zoomAt(factor, cx, cy);
      }, { passive: false });

      // Double-click to zoom in smoothly
      containerEl.addEventListener('dblclick', (e) => {
        if (e.target.closest('[data-select-hub]')) return;
        const rect = svg.getBoundingClientRect();
        const cx = ((e.clientX - rect.left) / rect.width) * width;
        const cy = ((e.clientY - rect.top) / rect.height) * height;
        zoomAt(vnMapViewState.k > 3.5 ? (1 / vnMapViewState.k) : 1.75, cx, cy);
      });

      // Pointer drag (desktop + single-finger touch) & 2-finger pinch zoom
      const activePointers = new Map();
      let lastPinchDist = null;
      let dragStart = null;
      let movedDist = 0;

      containerEl.addEventListener('pointerdown', (e) => {
        if (e.button && e.button !== 0) return;
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (activePointers.size === 1) {
          dragStart = { x: e.clientX, y: e.clientY, tx: vnMapViewState.tx, ty: vnMapViewState.ty };
          movedDist = 0;
        } else if (activePointers.size === 2) {
          const pts = Array.from(activePointers.values());
          lastPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
          dragStart = null;
        }
      });

      containerEl.addEventListener('pointermove', (e) => {
        if (!activePointers.has(e.pointerId)) return;
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        const rect = svg.getBoundingClientRect();
        const sx = width / (rect.width || width);
        const sy = height / (rect.height || height);

        if (activePointers.size === 2) {
          const pts = Array.from(activePointers.values());
          const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
          if (lastPinchDist && dist > 10) {
            const mx = (((pts[0].x + pts[1].x) / 2) - rect.left) * sx;
            const my = (((pts[0].y + pts[1].y) / 2) - rect.top) * sy;
            zoomAt(dist / lastPinchDist, mx, my);
          }
          lastPinchDist = dist;
          movedDist = 99;
        } else if (activePointers.size === 1 && dragStart) {
          const dx = e.clientX - dragStart.x;
          const dy = e.clientY - dragStart.y;
          movedDist = Math.max(movedDist, Math.hypot(dx, dy));
          if (movedDist > 4 && vnMapViewState.k > 1.01) {
            containerEl.classList.add('is-panning');
            vnMapViewState.tx = dragStart.tx + dx * sx;
            vnMapViewState.ty = dragStart.ty + dy * sy;
            applyTransform();
          }
        }
      });

      const endPointer = (e) => {
        activePointers.delete(e.pointerId);
        if (activePointers.size < 2) lastPinchDist = null;
        if (activePointers.size === 0) {
          containerEl.classList.remove('is-panning');
          dragStart = null;
          if (movedDist > 6) {
            // Suppress accidental hub click right after panning
            containerEl.dataset.justDragged = '1';
            setTimeout(() => { delete containerEl.dataset.justDragged; }, 80);
          }
        }
      };
      containerEl.addEventListener('pointerup', endPointer);
      containerEl.addEventListener('pointercancel', endPointer);
      containerEl.addEventListener('pointerleave', endPointer);

      // Guard hub click if user just dragged
      containerEl.addEventListener('click', (e) => {
        if (containerEl.dataset.justDragged === '1') {
          e.stopPropagation();
          e.preventDefault();
        }
      }, true);
    }

    // Clipboard helper with sandbox-safe fallback
    function copyTextSafe(text, successMsg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
      } else {
        fallbackCopy(text, successMsg);
      }
    }

    function fallbackCopy(text, successMsg) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(successMsg);
      } catch (e) {
        showToast('Không thể sao chép tự động');
      }
      document.body.removeChild(ta);
    }

    // Action Sheet Controls
    const actionSheetBackdropEl = document.getElementById('action-sheet-backdrop');
    const actionSheetTitleEl = document.getElementById('action-sheet-title');
    const actToggleCiteLabelEl = document.getElementById('act-toggle-cite-label');
    const actToggleBookmarkLabelEl = document.getElementById('act-toggle-bookmark-label');

    function setActionSheetOpen(open) {
      state.actionSheetOpen = open;
      if (open) {
        const custom = CUSTOMS.find(c => c.id === state.selectedCustomId) || CUSTOMS[0];
        if (custom) {
          actionSheetTitleEl.textContent = custom.title;
          actToggleCiteLabelEl.textContent = state.showCitations ? 'Ẩn trích dẫn trong bài' : 'Hiện trích dẫn trong bài';
          actToggleBookmarkLabelEl.textContent = state.savedIds.includes(custom.id) ? 'Bỏ lưu phong tục này' : 'Lưu phong tục này';
          const zenLbl = document.getElementById('act-toggle-zen-label');
          if (zenLbl) zenLbl.textContent = state.zenMode ? 'Thoát chế độ đọc tập trung' : 'Chế độ đọc tập trung (Zen)';
        }
      }
      actionSheetBackdropEl.classList.toggle('open', open);
    }

    document.getElementById('btn-action-sheet').addEventListener('click', () => setActionSheetOpen(true));
    document.getElementById('btn-close-action-sheet').addEventListener('click', () => setActionSheetOpen(false));
    actionSheetBackdropEl.addEventListener('click', e => {
      if (e.target === actionSheetBackdropEl) setActionSheetOpen(false);
    });

    document.getElementById('act-copy-citation').addEventListener('click', () => {
      const custom = CUSTOMS.find(c => c.id === state.selectedCustomId) || CUSTOMS[0];
      if (!custom) return;
      const lines = [
        `Tài liệu tham khảo — ${custom.title} (Nếp Việt):`,
        ...custom.references.map((r, i) => {
          const s = SOURCES[r.sourceId];
          return `[${i + 1}] ${s.author}. ${s.title}. ${s.publication}${r.chapter ? ' (' + r.chapter + ')' : ''}.`;
        })
      ];
      copyTextSafe(lines.join('\n'), 'Đã sao chép danh mục trích dẫn');
      setActionSheetOpen(false);
    });

    const actCopyLinkEl = document.getElementById('act-copy-link');
    if (actCopyLinkEl) {
      actCopyLinkEl.addEventListener('click', () => {
        const custom = CUSTOMS.find(c => c.id === state.selectedCustomId) || CUSTOMS[0];
        if (!custom) return;
        const shareUrl = window.location.origin + window.location.pathname + '#/phong-tuc/' + encodeURIComponent(custom.id);
        copyTextSafe(shareUrl, 'Đã sao chép liên kết bài viết');
        setActionSheetOpen(false);
      });
    }
    const actShareCardEl = document.getElementById('act-open-sharecard');
    if (actShareCardEl) {
      actShareCardEl.addEventListener('click', () => {
        setActionSheetOpen(false);
        if (typeof openShareCardModal === 'function') openShareCardModal();
      });
    }
    const actZenEl = document.getElementById('act-toggle-zen');
    if (actZenEl) {
      actZenEl.addEventListener('click', () => {
        setActionSheetOpen(false);
        if (typeof setZenMode === 'function') setZenMode(!state.zenMode);
      });
    }

    document.getElementById('act-copy-summary').addEventListener('click', () => {
      const custom = CUSTOMS.find(c => c.id === state.selectedCustomId) || CUSTOMS[0];
      if (!custom) return;
      const text = `${custom.title} (${custom.lunarTime})\n${custom.summary}\n• Miền Bắc: ${custom.regional.bac}\n• Miền Trung: ${custom.regional.trung}\n• Miền Nam: ${custom.regional.nam}`;
      copyTextSafe(text, 'Đã sao chép tóm tắt phong tục');
      setActionSheetOpen(false);
    });

    document.getElementById('act-toggle-cite').addEventListener('click', () => {
      toggleCitations();
      setActionSheetOpen(false);
    });

    document.getElementById('act-toggle-bookmark').addEventListener('click', () => {
      toggleBookmark();
      setActionSheetOpen(false);
    });

    // Collapsing Large Title Scroll Listeners (Apple HIG)
    const sidebarHeaderEl = document.getElementById('sidebar-header');
    sidebarContentEl.addEventListener('scroll', () => {
      sidebarHeaderEl.classList.toggle('sidebar-scrolled', sidebarContentEl.scrollTop > 18);
    });

    detailBodyEl.addEventListener('scroll', () => {
      detailNavTitleEl.classList.toggle('collapsed-hidden', detailBodyEl.scrollTop < 140);
    });




    // =========================================================================
    // GÓI C (v13.5.0): Global Command Palette (Cmd/Ctrl+K or /) & Mobile Swipes
    // =========================================================================
    const cmdkBackdropEl = document.getElementById('cmdk-backdrop');
    const cmdkInputEl = document.getElementById('cmdk-input');
    const cmdkResultsEl = document.getElementById('cmdk-results');
    const cmdkCountEl = document.getElementById('cmdk-count');
    let cmdkItems = [];
    let cmdkActiveIdx = 0;

    function openCmdk() {
      if (!cmdkBackdropEl || !cmdkInputEl) return;
      cmdkBackdropEl.classList.add('open');
      cmdkInputEl.value = '';
      renderCmdkResults('');
      setTimeout(() => { cmdkInputEl.focus(); }, 30);
      safeCreateIcons();
    }
    function closeCmdk() {
      if (!cmdkBackdropEl) return;
      cmdkBackdropEl.classList.remove('open');
    }
    function renderCmdkResults(rawQ) {
      if (!cmdkResultsEl) return;
      const q = normalizeVi(rawQ || '');
      const groups = [];

      // 1. Customs
      const matchedCustoms = CUSTOMS.filter(c => {
        if (!q) return true;
        return normalizeVi(c.title + ' ' + c.subtitle + ' ' + (c.lunarTime || '') + ' ' + (c.tags || []).join(' ')).includes(q);
      }).slice(0, q ? 8 : 6);
      if (matchedCustoms.length) {
        groups.push({ label: 'Phong tục', items: matchedCustoms.map(c => ({
          type: 'custom', id: c.id, title: c.title, sub: c.lunarTime || c.subtitle, badge: getCategoryMeta(c.category).name, icon: c.icon || 'book-open'
        })) });
      }

      // 2. Prayers (only when searching or 2 quick suggestions)
      const prayerKeys = typeof CUSTOM_PRAYERS !== 'undefined' ? Object.keys(CUSTOM_PRAYERS) : [];
      const matchedPrayers = prayerKeys.map(cid => {
        const p = CUSTOM_PRAYERS[cid];
        const c = CUSTOMS.find(x => x.id === (p && p.customId ? p.customId : cid));
        return { cid, p, c };
      }).filter(({ p, c }) => {
        if (!p) return false;
        if (!q) return false;
        return normalizeVi(p.title + ' ' + (c ? c.title : '') + ' van khan').includes(q);
      }).slice(0, 5);
      if (matchedPrayers.length) {
        groups.push({ label: 'Văn khấn cổ truyền', items: matchedPrayers.map(({ cid, p, c }) => ({
          type: 'prayer', id: cid, title: p.title, sub: c ? c.title : 'Nghi lễ cổ truyền', badge: 'Văn khấn', icon: 'scroll-text'
        })) });
      }

      // 3. Glossary terms
      const gKeys = typeof GLOSSARY !== 'undefined' ? Object.keys(GLOSSARY) : [];
      const matchedGloss = gKeys.filter(k => {
        if (!q) return false;
        const entry = GLOSSARY[k];
        const def = typeof entry === 'string' ? entry : ((entry && entry.def) || '');
        return normalizeVi(k + ' ' + def).includes(q);
      }).slice(0, 5);
      if (matchedGloss.length) {
        groups.push({ label: 'Thuật ngữ cổ', items: matchedGloss.map(term => {
          const entry = GLOSSARY[term];
          const tag = (entry && typeof entry === 'object' && entry.tag) ? entry.tag : 'Thuật ngữ';
          return { type: 'glossary', id: term, title: term, sub: (entry && entry.def) || '', badge: tag, icon: 'book-marked' };
        }) });
      }

      // 4. Sources
      const matchedSources = Object.values(SOURCES || {}).filter(s => {
        if (!q) return false;
        return normalizeVi((s.title || '') + ' ' + (s.author || '') + ' ' + (s.shortTitle || '')).includes(q);
      }).slice(0, 4);
      if (matchedSources.length) {
        groups.push({ label: 'Nguồn học thuật', items: matchedSources.map(s => ({
          type: 'source', id: s.id, title: s.title, sub: s.author || s.publication || '', badge: 'Nguồn', icon: 'book-open-check'
        })) });
      }

      cmdkItems = [];
      let html = '';
      if (!groups.length) {
        html = '<div class="p-8 text-center text-xs" style="color: var(--ios-secondary);">Không tìm thấy kết quả phù hợp. Thử từ khóa khác như “Tết”, “giỗ”, “trầu cau” hoặc “Hùng Vương”.</div>';
      } else {
        for (const g of groups) {
          html += '<div class="cmdk-group-lbl">' + escapeHtml(g.label) + '</div>';
          for (const it of g.items) {
            const idx = cmdkItems.length;
            cmdkItems.push(it);
            html += '<button type="button" class="cmdk-item' + (idx === 0 ? ' active' : '') + '" data-cmdk-idx="' + idx + '" role="option">' +
              '<span class="ios-squircle shrink-0" style="width: 30px; height: 30px; background: var(--ios-fill); color: var(--ios-tint);"><i data-lucide="' + escapeHtml(it.icon) + '" class="w-3.5 h-3.5"></i></span>' +
              '<div class="min-w-0 flex-1">' +
                '<div class="text-[13.5px] font-semibold truncate">' + escapeHtml(it.title) + '</div>' +
                '<div class="text-[11.5px] truncate" style="color: var(--ios-secondary);">' + escapeHtml(it.sub) + '</div>' +
              '</div>' +
              '<span class="cmdk-item-badge">' + escapeHtml(it.badge) + '</span>' +
            '</button>';
          }
        }
      }
      cmdkActiveIdx = 0;
      cmdkResultsEl.innerHTML = html;
      if (cmdkCountEl) cmdkCountEl.textContent = cmdkItems.length + ' kết quả';
      safeCreateIcons();
    }
    function activateCmdkItem(idx) {
      const it = cmdkItems[idx];
      if (!it) return;
      closeCmdk();
      if (it.type === 'custom') {
        openCustom(it.id);
      } else if (it.type === 'prayer') {
        openCustom(it.id);
        setTimeout(() => {
          const sec = document.getElementById('sec-prayer');
          if (sec) {
            const det = sec.querySelector('details');
            if (det) det.open = true;
            sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 80);
      } else if (it.type === 'glossary') {
        openGlossaryTerm(it.id);
      } else if (it.type === 'source') {
        state.activeTab = 'sources';
        renderSidebar();
        closeMobileDetail();
      }
    }
    const btnOpenCmdk = document.getElementById('btn-open-cmdk');
    if (btnOpenCmdk) btnOpenCmdk.addEventListener('click', openCmdk);
    const btnCloseCmdk = document.getElementById('btn-close-cmdk');
    if (btnCloseCmdk) btnCloseCmdk.addEventListener('click', closeCmdk);
    if (cmdkBackdropEl) {
      cmdkBackdropEl.addEventListener('click', e => {
        if (e.target === cmdkBackdropEl) { closeCmdk(); return; }
        const itemBtn = e.target.closest('[data-cmdk-idx]');
        if (itemBtn) activateCmdkItem(parseInt(itemBtn.dataset.cmdkIdx, 10));
      });
    }
    if (cmdkInputEl) {
      cmdkInputEl.addEventListener('input', e => renderCmdkResults(e.target.value));
      cmdkInputEl.addEventListener('keydown', e => {
        if (!cmdkItems.length) return;
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          cmdkActiveIdx = (cmdkActiveIdx + 1) % cmdkItems.length;
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          cmdkActiveIdx = (cmdkActiveIdx - 1 + cmdkItems.length) % cmdkItems.length;
        } else if (e.key === 'Enter') {
          e.preventDefault();
          activateCmdkItem(cmdkActiveIdx);
          return;
        } else {
          return;
        }
        cmdkResultsEl.querySelectorAll('.cmdk-item').forEach((el, i) => {
          el.classList.toggle('active', i === cmdkActiveIdx);
          if (i === cmdkActiveIdx) el.scrollIntoView({ block: 'nearest' });
        });
      });
    }

    // Mobile Swipe Gestures: Flashcard horizontal swipe + Lightbox vertical swipe-down
    (function initMobileSwipes() {
      let fcStartX = 0, fcStartY = 0, fcTracking = false;
      const _qbEl = document.getElementById('quiz-body');
      if (_qbEl) {
        _qbEl.addEventListener('touchstart', e => {
          if (typeof studyState === 'undefined' || studyState.mode !== 'flashcard' || e.touches.length !== 1) return;
          if (!e.target.closest('.fc-scene')) return;
          fcStartX = e.touches[0].clientX;
          fcStartY = e.touches[0].clientY;
          fcTracking = true;
        }, { passive: true });
        _qbEl.addEventListener('touchend', e => {
          if (!fcTracking || e.changedTouches.length !== 1) return;
          fcTracking = false;
          const dx = e.changedTouches[0].clientX - fcStartX;
          const dy = Math.abs(e.changedTouches[0].clientY - fcStartY);
          if (Math.abs(dx) > 52 && dy < 44 && typeof studyState !== 'undefined' && studyState.fcKeys.length) {
            studyState.fcIndex = dx < 0
              ? (studyState.fcIndex + 1) % studyState.fcKeys.length
              : (studyState.fcIndex - 1 + studyState.fcKeys.length) % studyState.fcKeys.length;
            studyState.fcFlipped = false;
            renderFlashcardMode();
          }
        }, { passive: true });
      }

      const lbEl = document.getElementById('lightbox-backdrop');
      if (lbEl) {
        let lbStartY = 0, lbStartX = 0, lbTracking = false;
        lbEl.addEventListener('touchstart', e => {
          if (e.touches.length !== 1) return;
          lbStartY = e.touches[0].clientY;
          lbStartX = e.touches[0].clientX;
          lbTracking = true;
        }, { passive: true });
        lbEl.addEventListener('touchend', e => {
          if (!lbTracking || e.changedTouches.length !== 1) return;
          lbTracking = false;
          const dy = e.changedTouches[0].clientY - lbStartY;
          const dx = Math.abs(e.changedTouches[0].clientX - lbStartX);
          if (dy > 75 && dx < 60) {
            lbEl.classList.remove('open');
          }
        }, { passive: true });
      }
    })();

    // =========================================================================
    // GÓI A + B (v6.7.0): Footnote Preview, Jump Indicator, Back-to-Top & Prayer Reader
    // =========================================================================
    function updateJumpIndicator() {
      const inner = detailBodyEl.querySelector('.jump-bar-inner');
      const active = detailBodyEl.querySelector('.jump-pill.active');
      const ind = detailBodyEl.querySelector('.jump-indicator');
      if (!inner || !active || !ind) return;
      ind.style.width = active.offsetWidth + 'px';
      ind.style.transform = 'translateX(' + active.offsetLeft + 'px)';
    }
    window.addEventListener('resize', () => {
      requestAnimationFrame(updateJumpIndicator);
    }, { passive: true });

    const btnBackToTop = document.getElementById('btn-back-to-top');
    if (btnBackToTop) {
      btnBackToTop.addEventListener('click', () => {
        detailBodyEl.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Inline Footnote Preview Popover
    const citePreviewEl = document.getElementById('cite-preview-popover');
    function closeCitePreview() {
      if (citePreviewEl) citePreviewEl.classList.remove('open');
    }
    function openCitePreview(anchorEl, refId) {
      if (!citePreviewEl || !refId) return;
      const src = SOURCES[refId];
      const entry = (window.__nvCurrentRefsMap && window.__nvCurrentRefsMap[refId]) || null;
      if (!src) return;
      const numLabel = entry ? '[' + entry.num + ']' : '';
      const refDetail = entry && entry.ref ? entry.ref : {};
      citePreviewEl.innerHTML =
        '<div class="flex items-start justify-between gap-2 mb-1.5">' +
          '<span class="text-[11px] font-bold px-1.5 py-0.5 rounded" style="background: var(--ios-tint-soft); color: var(--ios-tint);">Nguồn ' + escapeHtml(numLabel) + '</span>' +
          '<button type="button" id="btn-close-cite-preview" class="text-xs font-semibold" style="color: var(--ios-secondary);">Đóng</button>' +
        '</div>' +
        '<div class="text-[13.5px] font-semibold leading-snug">' + escapeHtml(src.title) + '</div>' +
        '<div class="text-[11.5px] font-medium mt-0.5" style="color: var(--ios-tint);">' + escapeHtml(src.author || '') + (refDetail.chapter ? ' · ' + escapeHtml(refDetail.chapter) : '') + '</div>' +
        '<div class="text-[11.5px] mt-0.5" style="color: var(--ios-secondary);">' + escapeHtml(src.publication || '') + '</div>' +
        (refDetail.detail ? '<p class="text-[12.5px] leading-relaxed mt-2 mb-0" style="color: var(--ios-label);">' + escapeHtml(refDetail.detail) + '</p>' : '') +
        (refDetail.quote ? '<blockquote>“' + escapeHtml(refDetail.quote) + '”</blockquote>' : '') +
        '<div class="mt-2.5 pt-2 flex justify-end" style="border-top: 0.5px solid var(--ios-separator);">' +
          '<button type="button" id="btn-cite-goto-full" data-goto-ref="' + escapeHtml(refId) + '" class="text-[12px] font-semibold" style="color: var(--ios-jade);">Xem đầy đủ ở cuối bài →</button>' +
        '</div>';
      citePreviewEl.classList.add('open');

      // Position near anchor cleanly within viewport
      const rect = anchorEl.getBoundingClientRect();
      const pw = Math.min(320, window.innerWidth - 24);
      const ph = citePreviewEl.offsetHeight || 200;
      let left = rect.left + rect.width / 2 - pw / 2;
      left = Math.max(12, Math.min(window.innerWidth - pw - 12, left));
      let top = rect.bottom + 8;
      if (top + ph > window.innerHeight - 16) {
        top = Math.max(12, rect.top - ph - 8);
      }
      citePreviewEl.style.left = left + 'px';
      citePreviewEl.style.top = top + 'px';
    }
    if (citePreviewEl) {
      citePreviewEl.addEventListener('click', e => {
        e.stopPropagation();
        if (e.target.closest('#btn-close-cite-preview')) {
          closeCitePreview();
          return;
        }
        const goBtn = e.target.closest('[data-goto-ref]');
        if (goBtn) {
          const refId = goBtn.dataset.gotoRef;
          closeCitePreview();
          if (!state.showCitations) {
            toggleCitations();
          }
          requestAnimationFrame(() => {
            const target = document.getElementById('ref-card-' + refId);
            if (target) {
              target.scrollIntoView({ behavior: 'smooth', block: 'center' });
              target.classList.remove('cite-card-highlight');
              void target.offsetWidth;
              target.classList.add('cite-card-highlight');
            }
          });
        }
      });
    }
    document.addEventListener('click', e => {
      if (citePreviewEl && citePreviewEl.classList.contains('open') && !citePreviewEl.contains(e.target) && !e.target.closest('[data-jump-ref]')) {
        closeCitePreview();
      }
    });

    // Fullscreen Ritual Prayer Reader with Wake Lock API
    const prayerReaderBackdrop = document.getElementById('prayer-reader-backdrop');
    const prayerReaderTitle = document.getElementById('prayer-reader-title');
    const prayerReaderText = document.getElementById('prayer-reader-text');
    const prWakeBtn = document.getElementById('pr-wakelock-btn');
    let prFontSize = 22;
    let prWakeLock = null;
    let prWantWake = false;

    async function requestPrayerWakeLock() {
      if (!('wakeLock' in navigator) || !navigator.wakeLock) {
        showToast('Trình duyệt này chưa hỗ trợ giữ sáng màn hình tự động');
        return false;
      }
      try {
        prWakeLock = await navigator.wakeLock.request('screen');
        prWakeLock.addEventListener('release', () => {
          prWakeLock = null;
          if (prWakeBtn && !prWantWake) {
            prWakeBtn.classList.remove('active');
            prWakeBtn.setAttribute('aria-pressed', 'false');
          }
        });
        return true;
      } catch (_) {
        showToast('Không thể kích hoạt giữ sáng màn hình');
        return false;
      }
    }
    function releasePrayerWakeLock() {
      if (prWakeLock) {
        try { prWakeLock.release(); } catch (_) {}
        prWakeLock = null;
      }
      if (prWakeBtn) {
        prWakeBtn.classList.remove('active');
        prWakeBtn.setAttribute('aria-pressed', 'false');
      }
    }
    function openPrayerReader(overrideId) {
      const targetId = overrideId || state.selectedCustomId;
      const prayerObj = typeof CUSTOM_PRAYERS !== 'undefined' ? CUSTOM_PRAYERS[targetId] : null;
      if (!prayerReaderBackdrop || !prayerObj) return;
      const defaultTheme = state.darkMode ? 'dark' : 'sepia';
      prayerReaderBackdrop.setAttribute('data-pr-theme', defaultTheme);
      document.querySelectorAll('[data-pr-theme-btn]').forEach(b => b.classList.toggle('active', b.dataset.prThemeBtn === defaultTheme));
      prayerReaderTitle.textContent = prayerObj.title || 'Văn khấn cổ truyền';
      prayerReaderText.textContent = buildPersonalizedPrayerText(prayerObj.text || '');
      prayerReaderText.style.fontSize = prFontSize + 'px';
      prayerReaderBackdrop.classList.add('open');
      safeCreateIcons();
    }
    function closePrayerReader() {
      prWantWake = false;
      releasePrayerWakeLock();
      if (prayerReaderBackdrop) prayerReaderBackdrop.classList.remove('open');
    }
    if (prayerReaderBackdrop) {
      prayerReaderBackdrop.addEventListener('click', async e => {
        if (e.target.closest('#btn-close-prayer-reader')) {
          closePrayerReader();
          return;
        }
        if (e.target.closest('#pr-font-dec')) {
          prFontSize = Math.max(16, prFontSize - 2);
          prayerReaderText.style.fontSize = prFontSize + 'px';
          return;
        }
        if (e.target.closest('#pr-font-inc')) {
          prFontSize = Math.min(34, prFontSize + 2);
          prayerReaderText.style.fontSize = prFontSize + 'px';
          return;
        }
        const thBtn = e.target.closest('[data-pr-theme-btn]');
        if (thBtn) {
          const t = thBtn.dataset.prThemeBtn;
          prayerReaderBackdrop.setAttribute('data-pr-theme', t);
          document.querySelectorAll('[data-pr-theme-btn]').forEach(b => b.classList.toggle('active', b === thBtn));
          return;
        }
        if (e.target.closest('#pr-wakelock-btn')) {
          if (prWantWake) {
            prWantWake = false;
            releasePrayerWakeLock();
            showToast('Đã tắt giữ sáng màn hình');
          } else {
            const ok = await requestPrayerWakeLock();
            if (ok) {
              prWantWake = true;
              prWakeBtn.classList.add('active');
              prWakeBtn.setAttribute('aria-pressed', 'true');
              showToast('Đang giữ sáng màn hình khi đọc văn khấn');
            }
          }
        }
      });
    }
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && prWantWake && prayerReaderBackdrop && prayerReaderBackdrop.classList.contains('open')) {
        requestPrayerWakeLock();
      }
    });

    // =========================================================================
    // GÓI 3: GLOSSARY (TỪ ĐIỂN THUẬT NGỮ CỔ), REGIONAL CHECKLISTS & QUIZ
    // =========================================================================
    const GLOSSARY = window.NEPVIET_DATA.GLOSSARY;

    const RITUAL_CHECKLISTS = {
      'tho-cung-to-tien': {
        title: 'Sổ tay chuẩn bị mâm cúng Ngày Giỗ',
        bac: ['Bao sái bàn thờ, thay nước và hoa tươi (hoa cúc, hoa huệ)', 'Trầu cau têm, trà sen, rượu trắng và hương nén', 'Xôi gấc hoặc xôi đỗ xanh, gà luộc nguyên con', 'Canh bóng thả hoặc canh măng, nem rán, giò lụa'],
        trung: ['Dọn dẹp bàn thờ trang nghiêm, bày bộ tam sự sạch sẽ', 'Trầu cau, trà rượu, hoa tươi và nến đèn', 'Gà luộc, nem chả Huế, bánh ít hoặc bánh nậm', 'Mâm cỗ mặn trình bày cân đối theo nếp dòng họ'],
        nam: ['Lau dọn bàn thờ, chưng bình hoa tươi và trái cây theo mùa', 'Trầu cau, trà nóng, rượu đế', 'Thịt kho hột vịt, canh khổ qua dồn thịt', 'Gỏi gà hoặc chả giò, bánh ít lá gai tráng miệng']
      },
      'tet-nguyen-dan': {
        title: 'Sổ tay chuẩn bị Tết Nguyên Đán',
        bac: ['Cành đào phai hoặc cây quất cảnh, câu đối đỏ', 'Mâm ngũ quả (chuối xanh, bưởi/phật thủ, quýt, hồng, lê)', 'Bánh chưng vuông, dưa hành muối, giò lụa, thịt đông', 'Canh măng khô chân giò, gà trống luộc cúng Giao thừa'],
        trung: ['Hoa mai vàng hoặc cúc đại đóa trang hoàng bàn thờ', 'Bánh tét, dưa món củ kiệu, thịt heo ngâm nước mắm', 'Nem chua, tré, giò bò và mứt gừng Huế', 'Mâm cúng Tất niên và lễ Trừ tịch Giao thừa'],
        nam: ['Nhành mai vàng rực rỡ và cặp dưa hấu đỏ chưng bàn thờ', 'Mâm ngũ quả Cầu – Dừa – Đủ – Xoài (+ Sung)', 'Bánh tét nhân đậu thịt hoặc chuối, củ kiệu tôm khô', 'Nồi thịt kho tàu nước dừa và canh khổ qua nhồi thịt']
      },
      'ong-cong-ong-tao': {
        title: 'Sổ tay lễ tiễn Ông Công Ông Táo (23 tháng Chạp)',
        bac: ['Dọn dẹp sạch gian bếp, tỉa chân nhang gọn gàng', '3 bộ mũ áo, hia giấy Táo Quân (2 ông 1 bà)', '3 con cá chép đỏ sống (để phóng sinh ra sông/hồ sạch)', 'Mâm cúng (xôi gấc, gà luộc hoặc mâm chay thanh tịnh)'],
        trung: ['Lau dọn bếp núc và bàn thờ gia tiên sạch sẽ', 'Ngựa giấy có yên cương đầy đủ, hương hoa, trầu cau', 'Mâm lễ cúng tiễn Táo Quân trước giờ Ngọ', 'Hóa vàng gọn gàng, an toàn phòng cháy'],
        nam: ['Dọn dẹp nhà bếp và chuẩn bị lễ cúng buổi tối 23 tháng Chạp', 'Bộ giấy “cò bay ngựa chạy”, hương đèn, hoa tươi', 'Chè trôi nước, kẹo mè xửng / thèo lèo cứt chuột', 'Mâm cơm chay hoặc mặn tùy tâm gia chủ']
      },
      'tet-doan-ngo': {
        title: 'Sổ tay chuẩn bị Tết Đoan Ngọ (5/5 Âm lịch)',
        bac: ['Cơm rượu nếp cái hoa vàng hoặc nếp cẩm ăn sáng sớm', 'Bánh gio (bánh tro) chấm mật mía', 'Hoa quả đầu mùa: mận hậu, vải thiều, dưa hấu đường cát', 'Lá thảo mộc mồng 5 (ngải cứu, lá vối) phơi nắng'],
        trung: ['Cơm rượu nếp, bánh ú tro và chè kê', 'Thịt vịt luộc hoặc xáo vịt giải nhiệt ngày hè', 'Trái cây mùa hè (dưa hấu, măng cụt, xoài)', 'Hương hoa dâng cúng gia tiên vào chính giờ Ngọ'],
        nam: ['Cơm rượu viên tròn ăn sáng diệt sâu bọ', 'Bánh ú nước tro, bánh ú bá trạng và chè trôi nước', 'Trái cây miệt vườn: xoài, chôm chôm, măng cụt, dưa hấu', 'Mâm cúng gia tiên giờ Ngọ trang trọng']
      },
      'cuoi-hoi-truyen-thong': {
        title: 'Sổ tay chuẩn bị Lễ Ăn hỏi theo vùng miền',
        bac: ['Chọn số tráp lẻ (5, 7 hoặc 9 tráp), lễ vật bên trong số chẵn', 'Tráp trầu cau têm cánh phượng & tráp trà, rượu, thuốc', 'Cặp bánh phu thê (Dương) – bánh cốm (Âm), mứt sen', 'Đội hình nam nữ bê tráp và phần Lại quả chia bằng tay'],
        trung: ['Cặp nến tơ hồng, trầu cau và trà rượu', 'Bánh phu thê, bánh cốm, trái cây ngũ quả', 'Lễ vật Nạp tài theo thỏa thuận trang trọng hai gia đình', 'Chuẩn bị bàn thờ gia tiên nhà gái đón đoàn nhà trai'],
        nam: ['Chọn số mâm quả chẵn (6 hoặc 8 mâm tượng trưng song hỷ)', 'Cặp đèn cầy long phụng thắp trên bàn thờ gia tiên', 'Trầu cau, trà rượu, bánh pía / bánh phu thê, trái cây', 'Heo quay nguyên con (tùy gia đình) và lễ Lại quả']
      },
      'sinh-con-day-thang-thoi-noi': {
        title: 'Sổ tay chuẩn bị Lễ Đầy tháng & Thôi nôi',
        bac: ['12 phần xôi gấc, chè hoa cau nhỏ + 1 phần lớn cho Bà Chúa', 'Trầu cau têm cánh phượng, gà luộc, hoa tươi và nến', 'Nhánh hoa tươi thực hiện nghi thức khai hoa (bắt miếng)', 'Mâm đồ vật thử nghề (bút, sách, gương, máy tính...) cho lễ Thôi nôi'],
        trung: ['12 chén chè đậu ván/trôi nước nhỏ + 1 tô lớn và xôi', 'Trầu cau, trà rượu, bánh ít và hoa quả tươi', 'Chuẩn bị bài văn khấn tạ ơn 12 Bà Mụ và 3 Đức Ông', 'Mâm đồ vật bốc thử nghề trong ngày tròn 1 tuổi'],
        nam: ['Bé trai cúng 12 chén chè đậu trắng; bé gái cúng chè trôi nước', '12 đĩa xôi nhỏ + 1 đĩa lớn, gà luộc hoặc vịt luộc', 'Hoa tươi, trầu cau têm, trà rượu và đèn cầy', 'Mâm bốc đồ thôi nôi đặt giữa nhà trong không khí sum vầy']
      }
    ,
      "tet-nguyen-tieu": {"title":"Sổ tay chuẩn bị Tết Nguyên Tiêu (Rằm tháng Giêng)","bac":["Hương hoa tươi (cúc vàng, huệ trắng), trầu cau têm và nước sạch","Đĩa chè trôi nước (bánh trôi) hoặc xôi gấc thanh tịnh","Mâm lễ mặn hoặc chay giản dị dâng gia tiên và Thổ Công","Tắt nến, hương an toàn trước khi ra ngoài đi lễ chùa cầu an"],"trung":["Lau dọn bàn thờ, châm đèn dầu hoặc nến thanh sạch","Bánh ít, chè trôi nước, trái cây ngũ quả và hoa tươi","Mâm cơm cúng rằm đầu năm dâng tổ tiên trước giờ Ngọ","Viết sớ cầu an đơn giản, thành tâm không phô trương"],"nam":["Mâm cúng chay thanh đạm (chè trôi nước, trái cây tươi, bánh in)","Hoa vạn thọ hoặc hoa cúc, bình trà nóng và đèn cầy","Cúng rằm trưa hoặc chiều sớm rồi đi lễ chùa, ngắm trăng","Hạn chế đốt vàng mã, giữ tâm thế an hòa mở đầu năm mới"]},
      "tet-han-thuc": {"title":"Sổ tay chuẩn bị Tết Hàn Thực (Mùng 3 tháng 3)","bac":["Bột gạo nếp cái hoa vàng nhào vừa độ dẻo mịn","Đường phên cắt vuông làm nhân bánh trôi; đậu xanh đồ chín làm bánh chay","Vừng trắng rang thơm và bát nước hoa bưởi thanh mát","Nén hương trầm, hoa tươi dâng bàn thờ gia tiên trước khi thụ lộc"],"trung":["Chuẩn bị bánh trôi nước và chè đậu xanh đánh dịu mát","Hoa tươi theo mùa, trà nóng và đĩa trái cây thanh sạch","Thắp hương tưởng nhớ tổ tiên vào buổi sáng mùng 3","Quây quần nặn bánh cùng con trẻ lưu giữ nếp nhà"],"nam":["Bánh trôi nước (chè ỷ) nấu nước đường gừng ấm dịu","Hoa tươi, đĩa trái cây nhỏ và nước trà thanh khiết","Hương đăng giản dị dâng bàn thờ ông bà buổi sáng","Chia sẻ ý nghĩa câu chuyện tiết Hàn Thực với gia đình"]},
      "tet-thanh-minh": {"title":"Sổ tay Tết Thanh Minh & Tảo mộ","bac":["Dụng cụ dọn dẹp: kéo tỉa, chổi tre, xẻng nhỏ đắp đất mộ","Hương đèn, hoa cúc vàng, trầu cau, rượu trắng và xôi gà (hoặc hoa quả)","Áo quần gọn gàng, giày dép chắc chắn khi di chuyển nghĩa trang","Thu gom rác, kiểm tra tàn hương tắt hẳn trước khi ra về"],"trung":["Dọn cỏ, đắp lại nấm mộ tổ tiên và lau sạch bia đá","Mâm lễ gọn gàng: hương hoa, trầu rượu, bánh trái theo mùa","Thắp hương trình báo lễ Chạp/Thanh Minh đầy đủ từ mộ tổ","Tổ chức bữa cơm sum họp họ hàng sau khi viếng mộ"],"nam":["Phát quang cỏ dại, sơn sửa/lau chùi bia mộ ông bà sạch sẽ","Hoa vạn thọ, trái cây tươi, bánh tét hoặc bánh ít và trà rượu","Mang theo nón, nước uống đủ khi đi tảo mộ sớm buổi sáng","Dọn gọn vỏ hoa, không xả rác nhựa tại khu nghĩa trang"]},
      "le-vu-lan-ram-thang-bay": {"title":"Sổ tay Lễ Vu Lan & Rằm tháng Bảy","bac":["Mâm cúng Phật & gia tiên (ưu tiên mâm chay thanh tịnh, hoa sen hoặc cúc)","Bông hồng đỏ / trắng cài áo tưởng nhớ ân đức sinh thành","Mâm cúng chúng sinh (cháo loãng, bỏng ngô, gạo muối, bánh kẹo) đặt ngoài trời","Hạn chế tối đa đốt vàng mã; rắc gạo muối gọn gàng sau lễ"],"trung":["Chuẩn bị mâm cúng chay hoặc mặn trang nghiêm dâng cửu huyền thất tổ","Bánh nậm, chè đậu, trái cây theo mùa và bình hoa tươi","Lễ cúng cô hồn (thí thực) buổi chiều tối với cháo trắng và bánh trái","Dành thời gian thăm hỏi, tri ân cha mẹ hoặc làm việc thiện"],"nam":["Mâm cúng chay (xôi chè, rau củ kho, canh nấm) dâng bàn thờ gia tiên","Mâm cúng thí thực ngoài sân với muối gạo, cháo loãng, khoai bắp, mía","Hoa tươi, đèn nến và tham dự lễ cài hoa hồng tại chùa","Giữ vệ sinh đường phố, chia sẻ đồ lễ cho người khó khăn"]},
      "tet-trung-thu": {"title":"Sổ tay chuẩn bị Tết Trung Thu (Rằm tháng Tám)","bac":["Bánh nướng, bánh dẻo cổ truyền (nhân thập cẩm hoặc đậu xanh)","Mâm ngũ quả trông trăng: bưởi diễn/bưởi đào, hồng đỏ, chuối, na, cốm làng Vòng","Đèn ông sao, đèn kéo quân giấy kiếng và mặt nạ giấy bồi","Thắp hương gia tiên trước rồi cả nhà quây quần phá cỗ đêm trăng"],"trung":["Bánh Trung Thu, chè bưởi/chè sen và trái cây theo mùa","Đèn lồng giấy Hội An và mâm trà nóng ngắm trăng sân nhà","Hương hoa dâng tổ tiên buổi chiều tối rằm tháng Tám","Kể chuyện chú Cuội – chị Hằng và chơi rước đèn cùng trẻ nhỏ"],"nam":["Bánh Trung Thu, bưởi năm roi, thanh long, nhãn và trà nóng","Lồng đèn ông sao, đèn giấy xếp và trống lân vui nhộn","Mâm cúng nhỏ dâng ông bà buổi tối trước giờ phá cỗ","Giữ an toàn nến trong lồng đèn giấy, ưu tiên đèn LED an toàn"]},
      "tuc-xong-dat-mung-tuoi": {"title":"Sổ tay Xông đất, Xuất hành & Mừng tuổi đầu năm","bac":["Chuẩn bị khay mứt Tết, hạt dưa, ấm trà sen nóng và đĩa trầu cau","Đổi sẵn tiền mới phẳng phiu, cho vào phong bao lì xì đỏ từ trước Giao thừa","Sắp sẵn trang phục tươm tất đi lễ chùa và chúc Tết nội ngoại","Chuẩn bị câu chúc thọ trang trọng dành cho ông bà, cha mẹ trước tiên"],"trung":["Dọn gọn phòng khách, châm hương bàn thờ gia tiên sáng Mùng Một","Bánh mứt, hạt dưa, trà gừng/trà sen và phong bao đỏ có câu đối","Sắp xếp lịch thăm hỏi Mùng Một (nội), Mùng Hai (ngoại), Mùng Ba (thầy)","Dặn trẻ nhỏ nhận lì xì bằng hai tay, không mở bao trước mặt khách"],"nam":["Bày khay mứt dừa, kẹo, bánh tét và trà nóng đón khách xông nhà","Phong bao lì xì đỏ tươi, số lượng dư dả mừng cả con cháu lẫn khách","Khởi hành sáng Mùng Một nhẹ nhàng, vui vẻ theo tinh thần du xuân","Gửi lời chúc bình an, sức khỏe đầu năm tới hàng xóm láng giềng"]},
      "le-ta-dat-cuoi-nam": {"title":"Sổ tay chuẩn bị Lễ Tạ đất cuối năm","bac":["Dọn dẹp ban thờ Thổ Công, lau tỉa chân nhang (giữ lại số lẻ) trước khi bày lễ","Gà trống luộc ngậm hoa hồng, đĩa xôi gấc, trầu cau têm và rượu trắng","Gạo muối sạch, ấm trà sen và bình hoa cúc vàng tươi","Hoàn tất lễ Tạ đất từ sau mùng 10 đến trước 23 tháng Chạp"],"trung":["Sắp xếp kết hợp dịp chạp mả và dọn dẹp nhà cửa cuối năm","Mâm lễ mặn gọn gàng, trà rượu, trầu cau và hoa tươi","Bài khấn ngắn gọn tri ân Thổ Công, Long Mạch đã che chở cả năm","Giữ lễ tiết độ, tránh đốt vàng mã tràn lan gây khói bụi"],"nam":["Dọn sạch bàn thờ Ông Địa – Thần Tài và gia tiên trong tháng Chạp","Gà luộc (hoặc heo quay tùy điều kiện), xôi chè, bông vạn thọ, hoa cúc","Nước trà, 3–5 chén nước sạch và đĩa trái cây tươi theo mùa","Hạ lễ, gia đình sum vầy dùng bữa cơm tất niên ấm áp"]},
      "dong-tho-nhap-trach": {"title":"Sổ tay Lễ Động thổ & Nhập trạch","bac":["Mâm ngũ quả, hương hoa cúc, trầu cau, gạo muối và nước sạch","Xôi gấc, gà luộc nguyên con và chén rượu trắng dâng Thổ Công","Khi nhập trạch: mang theo bếp lửa/ấm nước đun sôi, chiếu mới và bài vị gia tiên","Đun sôi một ấm nước trà và mở đèn, quạt tạo sinh khí ấm áp cho nhà mới"],"trung":["Chọn ngày giờ thuận tiện cho gia đình, vệ sinh nhà mới sạch tinh tươm","Mâm lễ hương hoa, trầu cau, bộ tam sinh hoặc xôi gà vừa đủ","Đặt bàn thờ gia tiên quay đúng vị trí thoáng sáng, trang nghiêm","Mời người thân ghé chia vui, giữ không khí đầm ấm ngày về nhà mới"],"nam":["Hương đèn, hoa vạn thọ, mâm trái cây Cầu – Dừa – Đủ – Xoài và trầu cau","Bánh ít, xôi chè hoặc mâm cơm mặn cúng Thổ Thần – Ông Địa","Đem gạo, muối, nước sạch, bếp nấu vào nhà khi bắt đầu lễ nhập trạch","Hoàn thiện thủ tục an toàn điện nước trước khi gia đình chuyển vào ở"]},
      "tuc-mung-tho": {"title":"Sổ tay tổ chức Lễ Mừng thọ & Lên lão","bac":["Áo dài lụa đỏ hoặc vàng trang trọng dành cho các cụ thượng thọ","Quà kính biếu thiết thực (trà quý, sách ảnh gia đình, vật dụng chăm sóc sức khỏe)","Trướng mừng thọ, câu đối chúc phúc và mâm cỗ sum vầy họ hàng","Bố trí ghế ngồi êm ái, chụp ảnh lưu niệm nhiều thế hệ"],"trung":["Chuẩn bị bánh trái, mâm cỗ thanh đạm hợp khẩu vị người lớn tuổi","Áo lễ trang nghiêm, hoa tươi và thư chúc thọ từ con cháu","Mời các cụ ngồi vị trí trung tâm khi con cháu lần lượt dâng trà chúc thọ","Chú ý thời lượng buổi lễ gọn gàng để các cụ giữ gìn sức khỏe"],"nam":["Trang trí phông nền ấm cúng với hoa mai/cúc vàng và ảnh kỷ niệm gia đình","Đặt bánh mừng thọ, trái cây tươi và món ăn mềm dễ dùng cho ông bà","Con cháu mặc trang phục lịch sự cùng dâng lời chúc và lắng nghe chuyện xưa","Ghi hình lại lời dặn dò của ông bà làm kỷ vật gia đình"]},
      "nghi-le-tang-ma": {"title":"Sổ tay nghi thức Tang lễ & Giỗ tuần","bac":["Phối hợp gia tộc lập ban tang lễ rõ ràng, phân công tiếp khách và hậu cần","Lập bàn thờ vong trang nghiêm (di ảnh, bát hương, đèn nến, hoa cúc trắng)","Theo dõi các mốc tuần quan trọng: 3 ngày (mở cửa mả), 49 ngày, 100 ngày, Tiểu tường, Đại tường","Giữ không khí trang nghiêm, tối giản rải vàng mã và hạn chế kèn trống khuya"],"trung":["Bố trí linh đường gọn gàng, chu đáo việc tiếp đón bà con nội ngoại","Chuẩn bị lễ vật mộc mạc (hương đèn, hoa trắng, mâm cơm chay hoặc mặn)","Ghi chép sổ phúng điếu cẩn thận để thuận tiện cảm tạ sau tang lễ","Thực hiện các tuần cúng thất và giỗ đầu đúng ngày Âm lịch"],"nam":["Chuẩn bị bàn thờ vong thanh tịnh với hoa huệ trắng, nhang đèn và trà nước","Sắp xếp rạp tiếp khách gọn gàng, đảm bảo vệ sinh và an toàn giao thông","Tổ chức lễ cúng cơm sáng chiều và lễ cầu siêu theo truyền thống gia đình","Lưu ngày mất Âm lịch vào Sổ tay Gia đình Nếp Việt để nhớ ngày giỗ"]}
    };

    const QUIZ_QUESTIONS = window.NEPVIET_DATA.QUIZ_QUESTIONS;
    const FOLK_PROVERBS = (window.NEPVIET_DATA && window.NEPVIET_DATA.FOLK_PROVERBS) || [];

    // Checklist state persisted safely
    let checklistState = {};
    try {
      const ckRaw = localStorage.getItem('nepviet_checklists');
      if (ckRaw) checklistState = JSON.parse(ckRaw) || {};
    } catch (e) {}

    function saveChecklistState() {
      try {
        localStorage.setItem('nepviet_checklists', JSON.stringify(checklistState));
      } catch (e) {}
    }

    // Highlight first occurrence of glossary terms in a text string
    function annotateGlossaryTerms(text, usedSet) {
      let out = text;
      const tokens = [];
      const keys = Object.keys(GLOSSARY).sort((a, b) => b.length - a.length);
      for (const term of keys) {
        if (usedSet.has(term)) continue;
        const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        let re;
        try {
          re = new RegExp(`(?<![\\p{L}])(${escaped})(?![\\p{L}])`, 'iu');
        } catch (e) {
          re = new RegExp(`(${escaped})`, 'i');
        }
        if (re.test(out)) {
          usedSet.add(term);
          const idx = tokens.length;
          out = out.replace(re, (match) => {
            tokens.push(`<button type="button" class="glossary-term" data-glossary-term="${escapeHtml(term)}" title="Chạm để xem giải nghĩa thuật ngữ">${match}</button>`);
            return `\u0000GLOSS_${idx}\u0000`;
          });
        }
      }
      for (let i = 0; i < tokens.length; i++) {
        out = out.replace(`\u0000GLOSS_${i}\u0000`, tokens[i]);
      }
      return out;
    }

    // Build Regional Checklist HTML for current custom
    function buildChecklistHtml(customId) {
      const data = RITUAL_CHECKLISTS[customId];
      if (!data) return '';
      const regionKey = state.selectedRegionTab || 'bac';
      const regionName = regionKey === 'bac' ? 'Miền Bắc' : (regionKey === 'trung' ? 'Miền Trung' : 'Miền Nam');
      const items = data[regionKey] || [];
      const storeKey = `${customId}_${regionKey}`;
      const checkedMap = checklistState[storeKey] || {};
      const doneCount = items.filter((_, i) => checkedMap[i]).length;

      return `
        <section id="checklist-section" class="mb-6">
          <div class="flex items-center justify-between gap-2 mb-2.5">
            <div>
              <h2 class="text-[19px] font-bold tracking-tight">${data.title}</h2>
              <div class="text-xs mt-0.5" style="color: var(--ios-secondary);">Tự động thích ứng theo vùng đang chọn: <strong style="color: var(--ios-jade);">${regionName}</strong></div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <span class="text-xs font-semibold px-2.5 py-1 rounded-full" style="background: var(--ios-jade-soft); color: var(--ios-jade);">${doneCount}/${items.length}</span>
              ${doneCount > 0 ? `<button type="button" data-reset-checklist="${storeKey}" class="text-xs font-medium" style="color: var(--ios-tint);">Đặt lại</button>` : ''}
            </div>
          </div>
          <div class="ios-group">
            ${items.map((item, idx) => {
              const isDone = Boolean(checkedMap[idx]);
              return `
                <div class="ios-row ios-row-clickable ios-row-plain" data-toggle-check="${storeKey}" data-check-idx="${idx}">
                  <span class="ios-check-btn ${isDone ? 'checked' : ''}">
                    ${isDone ? '<i data-lucide="check" class="w-3.5 h-3.5"></i>' : ''}
                  </span>
                  <span class="text-[14.5px] leading-snug ${isDone ? 'checklist-done' : ''}">${item}</span>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }

    // Glossary Popover Controls
    const glossaryBackdropEl = document.getElementById('glossary-backdrop');
    const glossaryTitleEl = document.getElementById('glossary-term-title');
    const glossaryTagEl = document.getElementById('glossary-term-tag');
    const glossaryDefEl = document.getElementById('glossary-term-def');
    const glossarySrcEl = document.getElementById('glossary-term-src');
    const btnToggleGlossarySrcEl = document.getElementById('btn-toggle-glossary-src');

    let glossarySrcVisible = false;

    function openGlossaryTerm(term) {
      const entry = GLOSSARY[term];
      if (!entry) return;
      const src = SOURCES[entry.sourceId];
      glossaryTitleEl.textContent = term;
      glossaryTagEl.textContent = entry.tag;
      glossaryDefEl.textContent = entry.def;
      glossarySrcEl.textContent = src ? `${src.title} — ${src.author} (${src.publication})` : '';
      // Respect global showCitations default (hidden by default!)
      glossarySrcVisible = state.showCitations;
      glossarySrcEl.classList.toggle('hidden', !glossarySrcVisible);
      btnToggleGlossarySrcEl.textContent = glossarySrcVisible ? 'Ẩn nguồn' : 'Hiện nguồn';
      glossaryBackdropEl.classList.add('open');
    }

    function closeGlossary() {
      glossaryBackdropEl.classList.remove('open');
    }

    document.getElementById('btn-close-glossary').addEventListener('click', closeGlossary);
    glossaryBackdropEl.addEventListener('click', e => {
      if (e.target === glossaryBackdropEl) closeGlossary();
    });
    btnToggleGlossarySrcEl.addEventListener('click', () => {
      glossarySrcVisible = !glossarySrcVisible;
      glossarySrcEl.classList.toggle('hidden', !glossarySrcVisible);
      btnToggleGlossarySrcEl.textContent = glossarySrcVisible ? 'Ẩn nguồn' : 'Hiện nguồn';
    });

    // Interactive Quiz Controls
    const quizBackdropEl = document.getElementById('quiz-backdrop');
    const quizProgressLabelEl = document.getElementById('quiz-progress-label');
    const quizBodyEl = document.getElementById('quiz-body');

    const QUIZ_TIERS = [
      { id: 'all', label: 'Tất cả' },
      { id: 'co-ban', label: 'Nền tảng' },
      { id: 'ba-mien', label: '3 miền' },
      { id: 'di-san', label: 'Di sản & Thư tịch' }
    ];

    const quizState = {
      open: false,
      tier: 'all',
      index: 0,
      score: 0,
      selectedOpt: null,
      showQuizSource: false,
      finished: false,
      customFilterId: null
    };

    function openQuizForCustom(customId) {
      if (typeof studyState !== 'undefined') studyState.mode = 'quiz';
      quizState.customFilterId = customId;
      quizState.tier = 'all';
      quizState.index = 0;
      quizState.score = 0;
      quizState.selectedOpt = null;
      quizState.finished = false;
      setQuizOpen(true);
    }

    function getActiveQuizList() {
      if (quizState.customFilterId) {
        const subset = QUIZ_QUESTIONS.filter(q => q.customId === quizState.customFilterId);
        if (subset.length) return subset;
      }
      return quizState.tier === 'all'
        ? QUIZ_QUESTIONS
        : QUIZ_QUESTIONS.filter(q => q.tier === quizState.tier);
    }

    function renderQuiz() {
      if (typeof studyState !== 'undefined') {
        if (studyState.mode === 'flashcard') { renderFlashcardMode(); return; }
        if (studyState.mode === 'daily') { renderDailyChallengeMode(); return; }
      }
      const activeList = getActiveQuizList();
      const tierBarHtml = `
        <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          ${QUIZ_TIERS.map(t => {
            const active = quizState.tier === t.id;
            const cnt = t.id === 'all' ? QUIZ_QUESTIONS.length : QUIZ_QUESTIONS.filter(q => q.tier === t.id).length;
            return `<button type="button" data-quiz-tier="${t.id}" class="shrink-0 px-3 py-1 rounded-full text-xs font-medium transition" style="background: ${active ? 'var(--ios-tint)' : 'var(--ios-fill)'}; color: ${active ? '#FFFFFF' : 'var(--ios-label)'};">${t.label} (${cnt})</button>`;
          }).join('')}
        </div>
      `;

      if (quizState.finished) {
        quizProgressLabelEl.textContent = 'Hoàn thành';
        const pct = activeList.length ? Math.round((quizState.score / activeList.length) * 100) : 0;
        quizBodyEl.innerHTML = `
          ${typeof buildStudyModeBarHtml === "function" ? buildStudyModeBarHtml() : ""}${tierBarHtml}
          <div class="ios-group p-6 text-center space-y-3">
            <div class="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center" style="background: var(--ios-jade-soft); color: var(--ios-jade);">
              <i data-lucide="trophy" class="w-7 h-7"></i>
            </div>
            <div class="text-[22px] font-bold">Bạn đạt ${quizState.score}/${activeList.length} câu (${pct}%)</div>
            <p class="text-sm m-0" style="color: var(--ios-secondary);">
              ${pct >= 80 ? 'Am hiểu sâu sắc về phong tục tập quán và di sản Việt Nam!' : 'Bạn đã nắm được nhiều kiến thức hay — hãy đọc thêm các bài trong Nếp Việt để khám phá trọn vẹn hơn.'}
            </p>
            <button type="button" id="btn-quiz-restart" class="px-5 py-2 rounded-full text-sm font-semibold text-white mt-2" style="background: var(--ios-tint);">Làm lại trắc nghiệm</button>
          </div>
        `;
        safeCreateIcons();
        return;
      }

      const item = activeList[quizState.index] || activeList[0];
      const src = SOURCES[item.sourceId];
      const linkedCustom = item && item.customId ? CUSTOMS.find(c => c.id === item.customId) : null;
      const filterCustom = quizState.customFilterId ? CUSTOMS.find(c => c.id === quizState.customFilterId) : null;
      const filterBannerHtml = filterCustom ? `
        <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs" style="background: var(--ios-tint-soft); color: var(--ios-tint);">
          <span class="truncate font-semibold">Đang ôn riêng: ${escapeHtml(filterCustom.title)}</span>
          <button type="button" id="btn-quiz-clear-custom" class="shrink-0 font-bold underline">Xem đủ ${QUIZ_QUESTIONS.length} câu</button>
        </div>
      ` : '';
      const answered = quizState.selectedOpt !== null;
      quizProgressLabelEl.textContent = `Câu ${quizState.index + 1}/${activeList.length}`;

      quizBodyEl.innerHTML = `
        ${typeof buildStudyModeBarHtml === "function" ? buildStudyModeBarHtml() : ""}${filterBannerHtml || tierBarHtml}
        <div class="w-full h-1.5 rounded-full overflow-hidden" style="background: var(--ios-fill);">
          <div class="h-full rounded-full transition-all" style="width: ${((quizState.index + (answered ? 1 : 0)) / activeList.length) * 100}%; background: var(--ios-jade);"></div>
        </div>
        ${item.photoId && CUSTOM_PHOTOS[item.photoId] && CUSTOM_PHOTOS[item.photoId].src ? `
          <div class="rounded-xl overflow-hidden" style="border: 1px solid var(--ios-separator);">
            <img src="${CUSTOM_PHOTOS[item.photoId].src}" alt="Ảnh nhận diện di sản" class="w-full h-44 object-cover block" />
          </div>
        ` : ''}
        <div class="text-[16.5px] font-semibold leading-snug">${item.q}</div>
        <div class="space-y-2">
          ${item.options.map((opt, i) => {
            let cls = 'quiz-opt';
            if (answered) {
              if (i === item.answer) cls += ' correct';
              else if (i === quizState.selectedOpt) cls += ' wrong';
            }
            return `
              <button type="button" class="${cls}" data-quiz-opt="${i}" ${answered ? 'disabled' : ''}>
                <span class="w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0" style="background: var(--ios-fill);">${String.fromCharCode(65 + i)}</span>
                <span class="flex-1">${opt}</span>
              </button>
            `;
          }).join('')}
        </div>
        ${answered ? `
          <div class="ios-group p-3.5 space-y-2">
            <div class="text-xs font-semibold" style="color: ${quizState.selectedOpt === item.answer ? 'var(--ios-jade)' : 'var(--ios-tint)'};">
              ${quizState.selectedOpt === item.answer ? 'Chính xác!' : 'Chưa đúng — Đáp án đúng là ' + String.fromCharCode(65 + item.answer)}
            </div>
            <p class="text-[13.5px] leading-relaxed m-0">${item.explain}</p>
            ${linkedCustom ? `<div class="pt-1"><button type="button" class="quiz-link-btn" data-quiz-open-custom="${linkedCustom.id}"><i data-lucide="book-open" class="w-3.5 h-3.5"></i><span>Đọc bài liên quan: ${escapeHtml(linkedCustom.title)} →</span></button></div>` : ''}
            <div class="pt-2 flex items-center justify-between" style="border-top: 0.5px solid var(--ios-separator);">
              <span class="text-xs" style="color: var(--ios-secondary);">Trích dẫn nguồn đáp án</span>
              <button type="button" id="btn-quiz-toggle-src" class="text-xs font-semibold" style="color: var(--ios-tint);">${quizState.showQuizSource ? 'Ẩn nguồn' : 'Hiện nguồn'}</button>
            </div>
            ${quizState.showQuizSource && src ? `<div class="text-xs leading-relaxed" style="color: var(--ios-secondary);">${src.title} — ${src.author}. ${src.publication}</div>` : ''}
          </div>
          <button type="button" id="btn-quiz-next" class="w-full py-2.5 rounded-xl text-[15px] font-semibold text-white" style="background: var(--ios-tint);">
            ${quizState.index < activeList.length - 1 ? 'Câu tiếp theo' : 'Xem kết quả'}
          </button>
        ` : ''}
      `;
      safeCreateIcons();
    }

    function setQuizOpen(open) {
      quizState.open = open;
      if (open) {
        quizState.showQuizSource = state.showCitations; // Default hidden when showCitations is false
        renderQuiz();
      }
      quizBackdropEl.classList.toggle('open', open);
    }

    document.getElementById('btn-open-quiz').addEventListener('click', () => { quizState.customFilterId = null; setQuizOpen(true); });
    document.getElementById('btn-close-quiz').addEventListener('click', () => setQuizOpen(false));
    quizBackdropEl.addEventListener('click', e => {
      if (e.target === quizBackdropEl) setQuizOpen(false);
    });

    quizBodyEl.addEventListener('click', e => {
      const openLinkedBtn = e.target.closest('[data-quiz-open-custom]');
      if (openLinkedBtn) {
        const cid = openLinkedBtn.dataset.quizOpenCustom;
        setQuizOpen(false);
        openCustom(cid);
        return;
      }
      if (e.target.closest('#btn-quiz-clear-custom')) {
        quizState.customFilterId = null;
        quizState.index = 0;
        quizState.score = 0;
        quizState.selectedOpt = null;
        quizState.finished = false;
        renderQuiz();
        return;
      }
      const tierBtn = e.target.closest('[data-quiz-tier]');
      if (tierBtn) {
        quizState.tier = tierBtn.dataset.quizTier;
        quizState.index = 0;
        quizState.score = 0;
        quizState.selectedOpt = null;
        quizState.finished = false;
        quizState.showQuizSource = state.showCitations;
        renderQuiz();
        return;
      }
      const activeList = getActiveQuizList();
      const optBtn = e.target.closest('[data-quiz-opt]');
      if (optBtn && quizState.selectedOpt === null) {
        const chosen = Number(optBtn.dataset.quizOpt);
        quizState.selectedOpt = chosen;
        if (chosen === activeList[quizState.index].answer) quizState.score += 1;
        quizState.showQuizSource = state.showCitations; // obey global default-hidden citations
        renderQuiz();
        return;
      }
      if (e.target.closest('#btn-quiz-toggle-src')) {
        quizState.showQuizSource = !quizState.showQuizSource;
        renderQuiz();
        return;
      }
      if (e.target.closest('#btn-quiz-next')) {
        if (quizState.index < activeList.length - 1) {
          quizState.index += 1;
          quizState.selectedOpt = null;
          quizState.showQuizSource = state.showCitations;
        } else {
          quizState.finished = true;
        }
        renderQuiz();
        return;
      }
      if (e.target.closest('#btn-quiz-restart')) {
        quizState.index = 0;
        quizState.score = 0;
        quizState.selectedOpt = null;
        quizState.finished = false;
        quizState.showQuizSource = state.showCitations;
        renderQuiz();
      }
    });


    // =========================================================================
    // GÓI 4: APPLE BOOKS READING MODES, TEXT-TO-SPEECH & PRINT SUMMARY CARD
    // =========================================================================
    document.getElementById('toggle-sepia-sheet').addEventListener('click', () => {
      state.sepiaMode = !state.sepiaMode;
      if (state.sepiaMode) state.darkMode = false;
      persistState();
      syncGlobalPreferences();
      if (state.activeTab === 'map') renderSidebar();
      showToast(state.sepiaMode ? 'Đã bật chế độ giấy ấm Sepia' : 'Đã trở về giao diện sáng');
    });

    document.getElementById('font-family-seg').addEventListener('click', e => {
      const btn = e.target.closest('.ios-seg-btn');
      if (!btn) return;
      state.fontFamily = btn.dataset.family;
      persistState();
      syncGlobalPreferences();
      showToast(state.fontFamily === 'serif' ? 'Đã chuyển phông chữ Serif sách' : 'Đã chuyển phông chữ SF Sans');
    });

    // Text-to-Speech (VieNeu-TTS OpenAI-compatible API + Browser Fallback Mini Player)
    const ttsMiniBarEl = document.getElementById('tts-mini-bar');
    const ttsTitleEl = document.getElementById('tts-title');
    const ttsStatusEl = document.getElementById('tts-status');
    const btnTtsToggleEl = document.getElementById('btn-tts-toggle');
    const btnTtsRateEl = document.getElementById('btn-tts-rate');

    const DEFAULT_WORKER_URL = 'https://vieneu-proxy.lolwildriftthail.workers.dev';
    const ttsRates = [0.85, 1.0, 1.25, 1.5];
    const ttsState = {
      active: false,
      paused: false,
      rateIdx: 1,
      mode: 'vieneu',
      runId: 0,
      audioEl: null,
      objectUrl: null,
      abortCtrl: null,
      prefetchAbort: null,
      prefetchMap: new Map(),
      chunks: [],
      chunkIdx: 0
    };

    function getPersistentAudioEl() {
      if (!ttsState.audioEl) {
        const el = new Audio();
        el.setAttribute('playsinline', '');
        el.preload = 'auto';
        ttsState.audioEl = el;
      }
      return ttsState.audioEl;
    }

    function clearTtsHighlight() {
      document.querySelectorAll('.tts-reading-active').forEach(el => el.classList.remove('tts-reading-active'));
    }

    function highlightTtsChunk(idx) {
      if (typeof window._syncDot12TtsUi === 'function') window._syncDot12TtsUi(idx, ttsState.chunks.length);
      clearTtsHighlight();
      const target = detailBodyEl.querySelector(`[data-tts-idx="${idx}"]`);
      if (target) {
        const parentDetails = target.closest('details');
        if (parentDetails && !parentDetails.open) parentDetails.open = true;
        target.classList.add('tts-reading-active');
        try {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } catch (e) {}
      }
    }

    function clearPrefetchCache() {
      if (ttsState.prefetchAbort) {
        try { ttsState.prefetchAbort.abort(); } catch (e) {}
        ttsState.prefetchAbort = null;
      }
      ttsState.prefetchMap.forEach(url => {
        try { URL.revokeObjectURL(url); } catch (e) {}
      });
      ttsState.prefetchMap.clear();
    }

    // Settings controls for VieNeu-TTS
    document.getElementById('tts-engine-seg').addEventListener('click', e => {
      const btn = e.target.closest('.ios-seg-btn');
      if (!btn) return;
      state.ttsEngine = btn.dataset.engine;
      persistState();
      syncGlobalPreferences();
      showToast(state.ttsEngine === 'vieneu' ? 'Đã chọn Giọng AI (VieNeu)' : 'Đã chọn giọng đọc trình duyệt');
    });

    document.getElementById('vieneu-config-fields').addEventListener('click', e => {
      const presetBtn = e.target.closest('[data-vieneu-preset]');
      if (!presetBtn) return;
      if (presetBtn.dataset.vieneuPreset === 'worker') {
        const epInput = document.getElementById('vieneu-endpoint-input');
        state.vieneuEndpoint = DEFAULT_WORKER_URL;
        state.vieneuVoice = 'duyen-ha-my';
        persistState();
        syncGlobalPreferences();
        if (epInput) { epInput.focus(); epInput.select(); }
        showToast('Đã chọn Cloudflare Worker của bạn');
        return;
      } else if (presetBtn.dataset.vieneuPreset === 'free') {
        state.vieneuEndpoint = 'https://api.vieneu.io/api/v1/free/audio/speech';
        state.vieneuVoice = 'duyen-ha-my';
        showToast('Đã chọn endpoint miễn phí của VieNeu');
      } else {
        state.vieneuEndpoint = 'https://api.vieneu.io/api/v1/audio/speech';
        state.vieneuVoice = 'Ngọc Lan';
        showToast('Đã chọn endpoint VieNeu Cloud (cần API Key)');
      }
      persistState();
      syncGlobalPreferences();
    });

    document.getElementById('vieneu-endpoint-input').addEventListener('change', e => {
      const val = e.target.value.trim();
      if (val && !val.startsWith('https://')) {
        showToast('Endpoint cần bắt đầu bằng https://');
      }
      state.vieneuEndpoint = val || DEFAULT_WORKER_URL;
      persistState();
    });

    document.getElementById('vieneu-voice-select').addEventListener('change', e => {
      state.vieneuVoice = e.target.value;
      persistState();
    });

    document.getElementById('vieneu-apikey-input').addEventListener('change', e => {
      state.vieneuApiKey = e.target.value.trim();
      persistState();
    });

    function buildVieneuRequestPayload(text) {
      const hasKey = !!(state.vieneuApiKey && state.vieneuApiKey.trim());
      const provider = state.ttsProvider || 'auto';
      return hasKey
        ? { model: 'tts-1', input: text, voice: state.vieneuVoice, provider }
        : { input: text, voice: state.vieneuVoice, provider };
    }

    // Tiny valid 1-sample silent WAV to synchronously unlock Audio playback inside iOS Safari user gesture
    const SILENT_WAV_URI = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

    function unlockAudioForMobile() {
      const el = getPersistentAudioEl();
      if (ttsState._audioUnlocked) return el;
      try {
        el.src = SILENT_WAV_URI;
        el.muted = true;
        const p = el.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            try { el.pause(); el.muted = false; ttsState._audioUnlocked = true; } catch (_) {}
          }).catch(() => { try { el.muted = false; } catch (_) {} });
        } else {
          el.muted = false;
        }
      } catch (_) {
        try { el.muted = false; } catch (_) {}
      }
      return el;
    }

    async function fetchVieneuAudioUrl(text, signal) {
      const _cacheKey = await computeTtsCacheKey(state.ttsProvider || 'auto', state.vieneuVoice || 'duyen-ha-my', text);
      const _cachedBlob = await getCachedTtsBlob(_cacheKey);
      if (_cachedBlob) {
        return URL.createObjectURL(_cachedBlob);
      }
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        const err = new Error('Offline');
        err.code = 'OFFLINE';
        throw err;
      }
      const endpoint = (state.vieneuEndpoint || DEFAULT_WORKER_URL).trim();
      const headers = { 'Content-Type': 'application/json' };
      if (state.vieneuApiKey && state.vieneuApiKey.trim()) {
        headers['Authorization'] = `Bearer ${state.vieneuApiKey.trim()}`;
      }
      // 10-second timeout linked to caller AbortSignal
      const timeoutCtrl = new AbortController();
      const timer = setTimeout(() => timeoutCtrl.abort(), 10000);
      const onOuterAbort = () => timeoutCtrl.abort();
      if (signal) {
        if (signal.aborted) { clearTimeout(timer); throw new DOMException('Aborted', 'AbortError'); }
        signal.addEventListener('abort', onOuterAbort, { once: true });
      }
      try {
        const resp = await fetch(endpoint, {
          method: 'POST',
          headers,
          body: JSON.stringify(buildVieneuRequestPayload(text)),
          signal: timeoutCtrl.signal
        });
        if (!resp.ok) {
          const err = new Error(`HTTP ${resp.status}`);
          err.status = resp.status;
          throw err;
        }
        const ctype = (resp.headers.get('Content-Type') || '').toLowerCase();
        if (ctype && (ctype.includes('application/json') || ctype.includes('text/html') || ctype.includes('text/plain'))) {
          throw new Error('Invalid audio content-type: ' + ctype);
        }
        const blob = await resp.blob();
        if (!blob || blob.size < 200) throw new Error('Empty audio');
        putCachedTtsBlob(_cacheKey, blob);
        return URL.createObjectURL(blob);
      } finally {
        clearTimeout(timer);
        if (signal) signal.removeEventListener('abort', onOuterAbort);
      }
    }

    document.getElementById('btn-test-vieneu').addEventListener('click', async () => {
      const statusEl = document.getElementById('vieneu-test-status');
      const epInput = document.getElementById('vieneu-endpoint-input');
      const endpoint = (epInput ? epInput.value.trim() : state.vieneuEndpoint).trim() || DEFAULT_WORKER_URL;
      state.vieneuEndpoint = endpoint;
      persistState();

      if (!endpoint.startsWith('https://') || endpoint.includes('<your-subdomain>')) {
        statusEl.textContent = 'Nhập URL https:// hợp lệ trước';
        statusEl.style.color = 'var(--ios-tint)';
        return;
      }

      statusEl.textContent = 'Đang tạo giọng mẫu...';
      statusEl.style.color = 'var(--ios-secondary)';
      const audio = getPersistentAudioEl();
      try {
        const url = await fetchVieneuAudioUrl('Xin chào, giọng đọc Nếp Việt đã kết nối thành công.');
        audio.onended = () => {
          try { URL.revokeObjectURL(url); } catch (e) {}
        };
        audio.onerror = null;
        audio.src = url;
        audio.playbackRate = ttsRates[ttsState.rateIdx];
        await audio.play();
        statusEl.textContent = 'Kết nối thành công!';
        statusEl.style.color = 'var(--ios-jade)';
        showToast('VieNeu-TTS hoạt động tốt!');
      } catch (err) {
        statusEl.textContent = err && err.status === 429
          ? 'HTTP 429 (Hết lượt miễn phí giờ này)'
          : 'Không kết nối được (kiểm tra URL)';
        statusEl.style.color = 'var(--ios-tint)';
      }
    });

    function cleanupAudioObject() {
      if (ttsState.abortCtrl) {
        try { ttsState.abortCtrl.abort(); } catch (e) {}
        ttsState.abortCtrl = null;
      }
      if (ttsState.audioEl) {
        try {
          ttsState.audioEl.onended = null;
          ttsState.audioEl.onerror = null;
          ttsState.audioEl.pause();
          ttsState.audioEl.removeAttribute('src');
          ttsState.audioEl.load();
        } catch (e) {}
      }
      if (ttsState.objectUrl) {
        try { URL.revokeObjectURL(ttsState.objectUrl); } catch (e) {}
        ttsState.objectUrl = null;
      }
    }

    function stopTTS(hideBar = true) {
      ttsState.runId += 1;
      cleanupAudioObject();
      clearPrefetchCache();
      clearTtsHighlight();
      if ('speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch (e) {}
      }
      ttsState.active = false;
      ttsState.paused = false;
      ttsState.chunks = [];
      ttsState.chunkIdx = 0;
      if (hideBar) ttsMiniBarEl.classList.remove('active');
    }


    // === v6.4.1: Đồng bộ đọc TTS toàn bộ mọi đoạn & chuyên mục trong bài viết ===
    function cleanTtsText(str) {
      return String(str || '').replace(/\[\d+\]/g, '').replace(/\s+/g, ' ').trim();
    }

    function indexFullArticleTtsBlocks(custom) {
      const chunks = [];
      if (!custom || !detailBodyEl) {
        window._articleTtsChunks = chunks;
        return chunks;
      }

      // 0. Editorial Lead
      const leadEl = detailBodyEl.querySelector('.editorial-lead[data-tts-idx="0"]');
      chunks.push(cleanTtsText(`${custom.title}. ${custom.subtitle || ''}. ${custom.summary || ''}`));

      // 1..N. Existing body section paragraphs (already carry data-tts-idx from 1..N)
      const bodyParas = Array.from(detailBodyEl.querySelectorAll('.article-prose p[data-tts-idx]'));
      bodyParas.forEach(p => {
        const idx = chunks.length;
        p.dataset.ttsIdx = String(idx);
        const sec = p.closest('section');
        const headingEl = sec ? sec.querySelector('h2') : null;
        const isFirstInSec = sec && sec.querySelector('.article-prose p[data-tts-idx]') === p;
        const rawText = cleanTtsText(p.textContent);
        const headingText = headingEl ? cleanTtsText(headingEl.textContent) : '';
        chunks.push(isFirstInSec && headingText ? `${headingText}. ${rawText}` : rawText);
        if (isFirstInSec && sec) {
          const btn = sec.querySelector('[data-tts-start-idx]');
          if (btn) btn.dataset.ttsStartIdx = String(idx);
        }
      });

      const addSectionListenBtn = (secEl, startIdx) => {
        if (!secEl || secEl.querySelector('[data-tts-start-idx]')) return;
        const h2 = secEl.querySelector('h2');
        if (!h2) return;
        const wrap = document.createElement('div');
        wrap.className = 'flex items-center justify-between gap-2 mb-3';
        h2.classList.remove('mb-3');
        h2.classList.add('m-0');
        h2.parentNode.insertBefore(wrap, h2);
        wrap.appendChild(h2);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'section-listen-btn';
        btn.dataset.ttsStartIdx = String(startIdx);
        btn.title = 'Nghe từ mục này';
        btn.innerHTML = '<i data-lucide="volume-2" class="w-3 h-3"></i><span>Nghe</span>';
        wrap.appendChild(btn);
      };

      const registerBlock = (el, text, secForBtn) => {
        const cleaned = cleanTtsText(text);
        if (!el || !cleaned) return;
        const idx = chunks.length;
        el.dataset.ttsIdx = String(idx);
        el.classList.add('tts-readable');
        if (!el.getAttribute('title')) el.setAttribute('title', 'Chạm để nghe từ đoạn này');
        chunks.push(cleaned);
        if (secForBtn) addSectionListenBtn(secForBtn, idx);
      };

      // Walk all remaining sections in exact visual DOM order (skip citations & related/prevnext)
      const allSections = Array.from(detailBodyEl.querySelectorAll('section'));
      for (const sec of allSections) {
        if (sec.querySelector('.article-prose p[data-tts-idx]')) continue;
        if (sec.id === 'sec-citations' || sec.id === 'sec-checklist' || sec.classList.contains('cite-inline') || sec.querySelector('.prevnext-btn') || sec.querySelector('.related-card')) continue;

        const secId = sec.id || '';
        const h2 = sec.querySelector('h2');
        const heading = h2 ? cleanTtsText(h2.textContent) : '';

        // Special handling for 3-Region section: always read ALL 3 regions (Bắc, Trung, Nam)
        if (secId === 'sec-regional' && custom.regional) {
          const regStart = chunks.length;
          const regTarget = sec.querySelector('#region-compare-grid, .ios-group') || sec;
          const regions = [
            { label: 'Miền Bắc', text: custom.regional.bac },
            { label: 'Miền Trung', text: custom.regional.trung },
            { label: 'Miền Nam', text: custom.regional.nam }
          ].filter(r => r.text);
          if (state.compareRegions) {
            const cards = Array.from(sec.querySelectorAll('.region-compare-card'));
            regions.forEach((r, i) => {
              const prefix = i === 0 ? `${heading || 'Sắc thái ba miền'}. ${r.label}: ` : `${r.label}: `;
              registerBlock(cards[i] || regTarget, prefix + r.text, i === 0 ? sec : null);
            });
          } else {
            const combined = regions.map(r => `${r.label}: ${r.text}`).join(' ');
            registerBlock(regTarget, `${heading || 'Sắc thái ba miền'}. ${combined}`, sec);
          }
          // Also read regional comparison table rows if present
          const rows = Array.from(sec.querySelectorAll('tbody tr'));
          rows.forEach(tr => {
            const cells = Array.from(tr.querySelectorAll('td')).map(td => cleanTtsText(td.textContent));
            if (cells.length >= 4) {
              registerBlock(tr, `${cells[0]}. Miền Bắc: ${cells[1]}. Miền Trung: ${cells[2]}. Miền Nam: ${cells[3]}.`, null);
            }
          });
          if (chunks.length > regStart) addSectionListenBtn(sec, regStart);
          continue;
        }

        // Special handling for Prayer Box: read live personalized prayer text
        if (secId === 'sec-prayer') {
          const prayerObj = CUSTOM_PRAYERS[custom.id];
          const liveEl = sec.querySelector('#prayer-live-text');
          if (prayerObj && liveEl) {
            const fullPrayer = typeof buildPersonalizedPrayerText === 'function'
              ? buildPersonalizedPrayerText(prayerObj.text)
              : prayerObj.text;
            registerBlock(liveEl, `${prayerObj.title}. ${fullPrayer}`, null);
          }
          continue;
        }

        // Offerings / Ritual Steps / History Timeline / Etiquette rows
        const rows = Array.from(sec.querySelectorAll('.ios-row, .timeline-rail > div, .ios-group > div.p-4'));
        if (rows.length > 0) {
          rows.forEach((row, i) => {
            const rowText = cleanTtsText(row.textContent);
            if (!rowText) return;
            const prefix = (i === 0 && heading) ? `${heading}. ` : '';
            registerBlock(row, prefix + rowText, i === 0 ? sec : null);
          });
          continue;
        }

        // Generic single-card sections (Folk Quote, Past & Present, Myth vs. Reality)
        const card = sec.querySelector('.ios-group, .rounded-xl') || sec;
        const cardText = cleanTtsText(card.textContent);
        if (cardText) {
          const prefix = heading && !cardText.startsWith(heading) ? `${heading}. ` : '';
          registerBlock(card, prefix + cardText, sec);
        }
      }

      window._articleTtsChunks = chunks;
      return chunks;
    }

    // 1-to-1 paragraph-aligned chunks so active highlight & tap-to-listen stay perfectly synced
    function buildSpeechChunks(custom) {
      if (custom && state.selectedCustomId === custom.id) {
        const indexed = indexFullArticleTtsBlocks(custom);
        if (indexed && indexed.length > 0) return indexed;
      }
      const chunks = [];
      chunks.push(cleanTtsText(`${custom.title}. ${custom.subtitle || ''}. ${custom.summary || ''}`));
      (custom.sections || []).forEach(s => {
        (s.paragraphs || []).forEach((p, pIdx) => {
          const ct = cleanTtsText(p.text);
          chunks.push(pIdx === 0 ? `${s.heading}. ${ct}` : ct);
        });
      });
      if (custom.ritualSteps && custom.ritualSteps.length) {
        custom.ritualSteps.forEach((st, i) => chunks.push(cleanTtsText(`${i === 0 ? 'Trình tự thực hành tiêu biểu. ' : ''}Bước ${i + 1}: ${st}`)));
      }
      if (custom.regional) {
        chunks.push(cleanTtsText(`Sắc thái ba miền. Miền Bắc: ${custom.regional.bac || ''}. Miền Trung: ${custom.regional.trung || ''}. Miền Nam: ${custom.regional.nam || ''}`));
      }
      if (custom.myth && custom.myth.claim) {
        chunks.push(cleanTtsText(`Hiểu đúng tránh nhầm. ${custom.myth.claim} Thực tế: ${custom.myth.reality || ''}`));
      }
      return chunks;
    }

    function prefetchVieneuChunk(nextIdx, runId) {
      if (nextIdx >= ttsState.chunks.length) return;
      if (ttsState.prefetchMap.has(nextIdx)) return;
      if (ttsState.prefetchAbort) {
        try { ttsState.prefetchAbort.abort(); } catch (e) {}
      }
      const ctrl = new AbortController();
      ttsState.prefetchAbort = ctrl;
      fetchVieneuAudioUrl(ttsState.chunks[nextIdx], ctrl.signal)
        .then(url => {
          if (ttsState.runId !== runId) {
            try { URL.revokeObjectURL(url); } catch (e) {}
            return;
          }
          ttsState.prefetchMap.set(nextIdx, url);
        })
        .catch(() => {});
    }

    async function playVieneuChunk(idx, runId) {
      if (runId !== ttsState.runId) return;
      if (idx >= ttsState.chunks.length) {
        ttsState.active = false;
        ttsState.paused = false;
        clearTtsHighlight();
        if (handlePodcastAutoAdvance()) return;
        ttsStatusEl.textContent = 'VieNeu-TTS · Đã đọc xong bài viết';
        btnTtsToggleEl.innerHTML = '<i data-lucide="rotate-ccw" class="w-4 h-4"></i>';
        safeCreateIcons();
        return;
      }

      const endpoint = (state.vieneuEndpoint || DEFAULT_WORKER_URL).trim();
      if (!endpoint.startsWith('https://')) {
        showToast('Chỉ hỗ trợ endpoint HTTPS · Chuyển sang giọng trình duyệt');
        startBrowserTTS(idx);
        return;
      }

      ttsState.chunkIdx = idx;
      highlightTtsChunk(idx);
      if (ttsState.chunks.length > 0 && idx >= Math.floor(ttsState.chunks.length * 0.5) && state.selectedCustomId) {
        markCustomRead(state.selectedCustomId);
      }
      ttsStatusEl.textContent = `Đang tạo giọng VieNeu (${idx + 1}/${ttsState.chunks.length})...`;
      btnTtsToggleEl.innerHTML = '<i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i>';
      safeCreateIcons();

      cleanupAudioObject();
      ttsState.abortCtrl = new AbortController();

      try {
        let audioUrl = null;
        if (ttsState.prefetchMap.has(idx)) {
          audioUrl = ttsState.prefetchMap.get(idx);
          ttsState.prefetchMap.delete(idx);
        } else {
          audioUrl = await fetchVieneuAudioUrl(ttsState.chunks[idx], ttsState.abortCtrl.signal);
        }

        if (runId !== ttsState.runId) {
          try { URL.revokeObjectURL(audioUrl); } catch (e) {}
          return;
        }
        if (ttsState.paused) {
          ttsState.objectUrl = audioUrl;
          const a = getPersistentAudioEl();
          a.src = audioUrl;
          a.playbackRate = ttsRates[ttsState.rateIdx];
          return;
        }

        const audio = getPersistentAudioEl();
        ttsState.objectUrl = audioUrl;
        audio.src = audioUrl;
        audio.playbackRate = ttsRates[ttsState.rateIdx];

        audio.onended = () => {
          if (runId === ttsState.runId && ttsState.active) {
            playVieneuChunk(idx + 1, runId);
          }
        };
        audio.onerror = () => {
          if (runId !== ttsState.runId || !ttsState.active) return;
          showToast('Lỗi phát âm thanh VieNeu · Tiếp tục bằng giọng trình duyệt');
          startBrowserTTS(idx);
        };

        await audio.play();
        if (runId !== ttsState.runId) return;

        ttsState.active = true;
        ttsState.paused = false;
        ttsStatusEl.textContent = `VieNeu (${state.vieneuVoice}) · Đoạn ${idx + 1}/${ttsState.chunks.length} · ${ttsRates[ttsState.rateIdx]}x`;
        btnTtsToggleEl.innerHTML = '<i data-lucide="pause" class="w-4 h-4"></i>';
        safeCreateIcons();

        // Prefetch next paragraph in background for seamless playback
        prefetchVieneuChunk(idx + 1, runId);
      } catch (err) {
        if (runId !== ttsState.runId) return;
        if (err && err.name === 'AbortError') return;
        if (err && err.name === 'NotAllowedError') {
          ttsState.paused = true;
          ttsStatusEl.textContent = 'Chạm nút Phát để bắt đầu nghe';
          btnTtsToggleEl.innerHTML = '<i data-lucide="play" class="w-4 h-4"></i>';
          safeCreateIcons();
          showToast('Trình duyệt yêu cầu chạm nút Phát để mở tiếng');
          return;
        }
        const msg = err && err.code === 'OFFLINE'
          ? 'Đang ngoại tuyến · Tiếp tục bằng giọng trình duyệt'
          : (err && err.status === 429
            ? 'VieNeu miễn phí tạm hết lượt giờ này · Tiếp tục bằng giọng trình duyệt'
            : 'VieNeu phản hồi chậm hoặc mất kết nối · Tiếp tục bằng giọng trình duyệt');
        showToast(msg);
        startBrowserTTS(idx);
      }
    }

    function splitBrowserSentences(text) {
      const clean = String(text || '').replace(/\s+/g, ' ').trim();
      if (clean.length <= 180) return clean ? [clean] : [];
      const parts = clean.match(/[^.!?;]+[.!?;]*\s*/g) || [clean];
      const out = [];
      let buf = '';
      for (const p of parts) {
        const piece = p.trim();
        if (!piece) continue;
        if ((buf + ' ' + piece).trim().length <= 180) {
          buf = (buf + ' ' + piece).trim();
        } else {
          if (buf) out.push(buf);
          buf = piece;
        }
      }
      if (buf) out.push(buf);
      return out.length ? out : [clean];
    }

    function playBrowserChunk(idx, runId) {
      if (runId !== ttsState.runId) return;
      if (idx >= ttsState.chunks.length) {
        ttsState.active = false;
        ttsState.paused = false;
        ttsState.currentUtter = null;
        clearTtsHighlight();
        if (handlePodcastAutoAdvance()) return;
        ttsStatusEl.textContent = 'Giọng trình duyệt · Đã đọc xong';
        btnTtsToggleEl.innerHTML = '<i data-lucide="rotate-ccw" class="w-4 h-4"></i>';
        safeCreateIcons();
        return;
      }

      ttsState.chunkIdx = idx;
      highlightTtsChunk(idx);
      if (ttsState.chunks.length > 0 && idx >= Math.floor(ttsState.chunks.length * 0.5) && state.selectedCustomId) {
        markCustomRead(state.selectedCustomId);
      }

      const subParts = splitBrowserSentences(ttsState.chunks[idx]);
      let subIdx = 0;

      const speakNextSub = () => {
        if (runId !== ttsState.runId || !ttsState.active) return;
        if (subIdx >= subParts.length) {
          playBrowserChunk(idx + 1, runId);
          return;
        }
        const utter = new SpeechSynthesisUtterance(subParts[subIdx]);
        ttsState.currentUtter = utter; // Pin to prevent Chrome/Safari GC killing onend
        utter.lang = 'vi-VN';
        utter.rate = ttsRates[ttsState.rateIdx];
        const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        const viVoices = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith('vi'));
        const viVoice = viVoices.find(v => /hoaimy|namminh|neural|linh/i.test(v.name)) || viVoices[0];
        if (viVoice) utter.voice = viVoice;

        utter.onend = () => {
          if (runId === ttsState.runId && ttsState.active) {
            subIdx += 1;
            speakNextSub();
          }
        };
        utter.onerror = (ev) => {
          if (runId !== ttsState.runId) return;
          const code = ev && ev.error;
          // Ignore benign cancel/interrupt signals fired during chunk switching or pausing
          if (code === 'canceled' || code === 'interrupted') return;
          ttsState.active = false;
          ttsState.paused = false;
          clearTtsHighlight();
          ttsStatusEl.textContent = 'Giọng trình duyệt không khả dụng trên thiết bị này';
          btnTtsToggleEl.innerHTML = '<i data-lucide="play" class="w-4 h-4"></i>';
          safeCreateIcons();
        };

        try {
          if (subIdx === 0) window.speechSynthesis.cancel();
          window.speechSynthesis.speak(utter);
        } catch (e) {
          showToast('Không thể khởi chạy giọng đọc trên thiết bị này');
        }
      };

      ttsStatusEl.textContent = `Giọng trình duyệt · Đoạn ${idx + 1}/${ttsState.chunks.length} · ${ttsRates[ttsState.rateIdx]}x`;
      btnTtsToggleEl.innerHTML = '<i data-lucide="pause" class="w-4 h-4"></i>';
      safeCreateIcons();
      speakNextSub();
    }

    function startBrowserTTS(startIdx = 0) {
      if (!('speechSynthesis' in window)) {
        ttsStatusEl.textContent = 'Trình duyệt không hỗ trợ đọc thành tiếng';
        showToast('Trình duyệt hiện tại không hỗ trợ đọc thành tiếng');
        return;
      }
      const custom = CUSTOMS.find(c => c.id === state.selectedCustomId) || CUSTOMS[0];
      if (!custom) return;

      stopTTS(false);
      const runId = ttsState.runId;
      ttsState.mode = 'browser';
      ttsState.chunks = buildSpeechChunks(custom);
      ttsState.active = true;
      ttsState.paused = false;
      ttsTitleEl.textContent = custom.title;
      ttsMiniBarEl.classList.add('active');
      playBrowserChunk(Math.max(0, Math.min(startIdx, ttsState.chunks.length - 1)), runId);
    }

    function startTTS(startIdx = 0) {
      const _curCustom = CUSTOMS.find(c => c.id === state.selectedCustomId); if (_curCustom) syncMediaSession(_curCustom);
      const custom = CUSTOMS.find(c => c.id === state.selectedCustomId) || CUSTOMS[0];
      if (!custom) return;

      if (state.ttsEngine === 'browser') {
        startBrowserTTS(startIdx);
        return;
      }

      stopTTS(false);
      const runId = ttsState.runId;
      ttsState.mode = 'vieneu';
      ttsState.chunks = buildSpeechChunks(custom);
      ttsState.active = true;
      ttsTitleEl.textContent = custom.title;
      ttsMiniBarEl.classList.add('active');

      // Unlock persistent Audio element synchronously within user gesture for iOS Safari
      unlockAudioForMobile();
      const safeIdx = Math.max(0, Math.min(startIdx, ttsState.chunks.length - 1));
      playVieneuChunk(safeIdx, runId);
    }

    document.getElementById('btn-tts-start').addEventListener('click', () => {
      const savedIdx = typeof window._getSavedTtsResumeIdx === 'function' ? window._getSavedTtsResumeIdx(state.selectedCustomId) : 0;
      if (savedIdx > 0) showToast(`Tiếp tục nghe từ đoạn ${savedIdx + 1}`);
      startTTS(savedIdx);
    });
    document.getElementById('act-start-tts').addEventListener('click', () => {
      setActionSheetOpen(false);
      startTTS(0);
    });

    // Sticky Jump Bar & Tap-to-Listen delegation inside detailBodyEl
    detailBodyEl.addEventListener('click', e => {
      const jumpBtn = e.target.closest('[data-jump-sec]');
      if (jumpBtn) {
        const targetId = jumpBtn.dataset.jumpSec;
        const secEl = document.getElementById(targetId);
        if (secEl) {
          detailBodyEl.querySelectorAll('.jump-pill').forEach(p => p.classList.remove('active'));
          jumpBtn.classList.add('active');
          if (typeof updateJumpIndicator === 'function') updateJumpIndicator();
          secEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }

      const secListenBtn = e.target.closest('[data-tts-start-idx]');
      if (secListenBtn) {
        const idx = parseInt(secListenBtn.dataset.ttsStartIdx, 10) || 0;
        startTTS(idx);
        return;
      }

      // Tap any readable paragraph directly (ignore clicks on glossary terms or citation badges)
      if (!e.target.closest('.glossary-term, .cite-badge, button, a, input, select, textarea, label, summary')) {
        const readable = e.target.closest('[data-tts-idx]');
        if (readable) {
          const idx = parseInt(readable.dataset.ttsIdx, 10) || 0;
          startTTS(idx);
        }
      }
    });

    document.getElementById('btn-tts-prev').addEventListener('click', () => {
      if (!ttsState.chunks.length) return;
      const prevIdx = Math.max(0, ttsState.chunkIdx - 1);
      startTTS(prevIdx);
    });

    document.getElementById('btn-tts-next').addEventListener('click', () => {
      if (!ttsState.chunks.length) return;
      const nextIdx = Math.min(ttsState.chunks.length - 1, ttsState.chunkIdx + 1);
      startTTS(nextIdx);
    });

    function toggleTtsPause() {
      if (!ttsState.active) {
        startTTS(ttsState.chunkIdx || 0);
        return;
      }
      if (ttsState.mode === 'vieneu') {
        if (ttsState.paused) {
          ttsState.paused = false;
          if (ttsState.audioEl && ttsState.audioEl.src) {
            ttsState.audioEl.play().catch(() => startTTS(ttsState.chunkIdx || 0));
            ttsStatusEl.textContent = `VieNeu (${state.vieneuVoice}) · Đoạn ${ttsState.chunkIdx + 1}/${ttsState.chunks.length} · ${ttsRates[ttsState.rateIdx]}x`;
            btnTtsToggleEl.innerHTML = '<i data-lucide="pause" class="w-4 h-4"></i>';
            safeCreateIcons();
          } else {
            startTTS(ttsState.chunkIdx || 0);
          }
        } else {
          if (ttsState.audioEl) {
            try { ttsState.audioEl.pause(); } catch (_) {}
          }
          ttsState.paused = true;
          ttsStatusEl.textContent = 'VieNeu-TTS · Đã tạm dừng';
          btnTtsToggleEl.innerHTML = '<i data-lucide="play" class="w-4 h-4"></i>';
          safeCreateIcons();
        }
        return;
      }
      if ('speechSynthesis' in window) {
        if (ttsState.paused) {
          window.speechSynthesis.resume();
          ttsState.paused = false;
          ttsStatusEl.textContent = `Giọng trình duyệt · Đoạn ${ttsState.chunkIdx + 1}/${ttsState.chunks.length} · ${ttsRates[ttsState.rateIdx]}x`;
          btnTtsToggleEl.innerHTML = '<i data-lucide="pause" class="w-4 h-4"></i>';
        } else {
          window.speechSynthesis.pause();
          ttsState.paused = true;
          ttsStatusEl.textContent = 'Đã tạm dừng';
          btnTtsToggleEl.innerHTML = '<i data-lucide="play" class="w-4 h-4"></i>';
        }
        safeCreateIcons();
      }
    }

    btnTtsToggleEl.addEventListener('click', toggleTtsPause);

    btnTtsRateEl.addEventListener('click', () => {
      ttsState.rateIdx = (ttsState.rateIdx + 1) % ttsRates.length;
      const r = ttsRates[ttsState.rateIdx];
      btnTtsRateEl.textContent = `${r}x`;
      if (ttsState.active && ttsState.mode === 'vieneu' && ttsState.audioEl) {
        ttsState.audioEl.playbackRate = r;
        if (!ttsState.paused) {
          ttsStatusEl.textContent = `VieNeu (${state.vieneuVoice}) · Đoạn ${ttsState.chunkIdx + 1}/${ttsState.chunks.length} · ${r}x`;
        }
      } else if (ttsState.active && ttsState.mode === 'browser') {
        startBrowserTTS(ttsState.chunkIdx);
      }
    });

    document.getElementById('btn-tts-stop').addEventListener('click', () => stopTTS(true));

    // Print & Summary Card Preview Sheet
    const printBackdropEl = document.getElementById('print-backdrop');
    const printPreviewBodyEl = document.getElementById('print-preview-body');
    const togglePrintCitationsEl = document.getElementById('toggle-print-citations');
    let printIncludeCitations = false;

    function renderPrintPreview() {
      const custom = CUSTOMS.find(c => c.id === state.selectedCustomId) || CUSTOMS[0];
      if (!custom) return;
      togglePrintCitationsEl.setAttribute('aria-checked', String(printIncludeCitations));

      printPreviewBodyEl.innerHTML = `
        <div class="ios-group p-5 space-y-4">
          <div style="border-bottom: 1px solid var(--ios-separator); padding-bottom: 12px;">
            <div class="text-xs font-semibold" style="color: var(--ios-tint);">NẾP VIỆT · ${custom.lunarTime}</div>
            <h3 class="text-[22px] font-bold tracking-tight mt-1">${custom.title}</h3>
            <p class="text-sm mt-1 m-0" style="color: var(--ios-secondary);">${custom.subtitle}</p>
          </div>
          <p class="text-[14.5px] leading-relaxed m-0">${custom.summary}</p>
          <div>
            <div class="text-xs font-bold uppercase tracking-wide mb-1.5" style="color: var(--ios-secondary);">Trình tự thực hành</div>
            <ol class="list-decimal pl-5 space-y-1 text-[14px] leading-relaxed m-0">
              ${(custom.ritualSteps || []).map(s => `<li>${s}</li>`).join('')}
            </ol>
          </div>
          <div class="space-y-1.5 text-[13.5px] leading-relaxed">
            <div class="text-xs font-bold uppercase tracking-wide" style="color: var(--ios-secondary);">Sắc thái ba miền</div>
            <div><strong>Miền Bắc:</strong> ${custom.regional ? custom.regional.bac : ''}</div>
            <div><strong>Miền Trung:</strong> ${custom.regional ? custom.regional.trung : ''}</div>
            <div><strong>Miền Nam:</strong> ${custom.regional ? custom.regional.nam : ''}</div>
          </div>
          ${printIncludeCitations ? `
            <div class="pt-3 space-y-1.5" style="border-top: 0.5px solid var(--ios-separator);">
              <div class="text-xs font-bold uppercase tracking-wide" style="color: var(--ios-tint);">Tài liệu & Trích dẫn tham khảo</div>
              ${(custom.references || []).map((r, i) => {
                const s = SOURCES[r.sourceId];
                return `<div class="text-xs leading-relaxed"><strong>[${i + 1}]</strong> ${s.author}. <em>${s.title}</em>. ${s.publication}${r.chapter ? ' (' + r.chapter + ')' : ''}.</div>`;
              }).join('')}
            </div>
          ` : ''}
        </div>
      `;
    }

    function setPrintOpen(open) {
      if (open) {
        printIncludeCitations = state.showCitations; // Respects default-hidden citations
        renderPrintPreview();
      }
      printBackdropEl.classList.toggle('open', open);
    }

    document.getElementById('act-open-print').addEventListener('click', () => {
      setActionSheetOpen(false);
      setPrintOpen(true);
    });
    document.getElementById('btn-close-print').addEventListener('click', () => setPrintOpen(false));
    printBackdropEl.addEventListener('click', e => {
      if (e.target === printBackdropEl) setPrintOpen(false);
    });
    togglePrintCitationsEl.addEventListener('click', () => {
      printIncludeCitations = !printIncludeCitations;
      renderPrintPreview();
    });

    function triggerPrint() {
      try {
        window.print();
      } catch (e) {
        showToast('Hãy dùng nút Sao chép nội dung để lưu bản tóm tắt');
      }
    }
    document.getElementById('btn-trigger-print').addEventListener('click', triggerPrint);
    document.getElementById('btn-print-now').addEventListener('click', triggerPrint);

    document.getElementById('btn-copy-print-card').addEventListener('click', () => {
      const custom = CUSTOMS.find(c => c.id === state.selectedCustomId) || CUSTOMS[0];
      if (!custom) return;
      const lines = [
        `${custom.title} (${custom.lunarTime})`,
        custom.summary,
        '',
        'Trình tự thực hành:',
        ...custom.ritualSteps.map((s, i) => `${i + 1}. ${s}`),
        '',
        `Miền Bắc: ${custom.regional.bac}`,
        `Miền Trung: ${custom.regional.trung}`,
        `Miền Nam: ${custom.regional.nam}`
      ];
      if (printIncludeCitations) {
        lines.push('', 'Tài liệu tham khảo:');
        custom.references.forEach((r, i) => {
          const s = SOURCES[r.sourceId,
      {
        q: 'Di sản “Thực hành Then của người Tày, Nùng, Thái ở Việt Nam” được UNESCO ghi danh vào năm nào?',
        options: ['Năm 2012', 'Năm 2016', 'Năm 2019', 'Năm 2021'],
        answer: 2,
        explain: 'Ngày 12/12/2019, UNESCO chính thức ghi danh Thực hành Then của người Tày, Nùng, Thái ở Việt Nam vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại.',
        sourceId: 'unesco-2019-then'
      },
      {
        q: '“Nghệ thuật Xòe Thái” của Việt Nam được UNESCO ghi danh vào ngày nào?',
        options: ['Ngày 25/11/2005', 'Ngày 12/12/2019', 'Ngày 15/12/2021', 'Ngày 01/12/2016'],
        answer: 2,
        explain: 'Ngày 15/12/2021, Nghệ thuật Xòe Thái tại 4 tỉnh Tây Bắc (Yên Bái, Lai Châu, Sơn La, Điện Biên) được UNESCO ghi danh là Di sản văn hóa phi vật thể đại diện của nhân loại.',
        sourceId: 'unesco-2021-xoe'
      },
      {
        q: 'Trong Lễ hội Katê của người Chăm, cộng đồng dân tộc anh em nào giữ gìn y trang các vị vua, thần suốt năm và trao lại trong lễ rước?',
        options: ['Người Raglai', 'Người Khmer', 'Người Dao', 'Người Mông'],
        answer: 0,
        explain: 'Đồng bào Raglai giữ gìn y trang các vị vua, thần Chăm và rước trao lại cho người Chăm trong lễ hội Katê, thể hiện tình đoàn kết lâu đời giữa hai dân tộc.',
        sourceId: 'bvhttdl-kate'
      },
      {
        q: 'Tết Thanh Minh được xác định theo cách tính lịch nào?',
        options: ['Cố định vào ngày mồng 3 tháng 3 âm lịch', 'Theo tiết khí dương lịch (thường rơi vào ngày 4–5/4 dương lịch)', 'Cố định vào Rằm tháng Giêng', 'Vào ngày cuối cùng của tháng Chạp'],
        answer: 1,
        explain: 'Thanh Minh là một trong 24 tiết khí tính theo dương lịch (thường vào 4–5/4 dương lịch), không cố định trùng ngày 3/3 âm lịch của Tết Hàn Thực.',
        sourceId: 'nt-1970'
      }
    ];
          lines.push(`[${i + 1}] ${s.author}. ${s.title}. ${s.publication}`);
        });
      }
      copyTextSafe(lines.join('\n'), printIncludeCitations ? 'Đã sao chép bản tóm tắt (kèm trích dẫn)' : 'Đã sao chép bản tóm tắt');
    });

    // P2: Monthly Lunar Grid, 2-Way Converter & Full 1-Click JSON Backup/Restore
    (function initP2Features() {
      const sb = document.getElementById('sidebar-content');
      if (sb) {
        sb.addEventListener('click', (e) => {
          const dirBtn = e.target.closest('[data-lunar-dir]');
          if (dirBtn) {
            state.lunarConvDir = dirBtn.dataset.lunarDir;
            renderSidebar();
            return;
          }
          if (e.target.closest('#btn-bloc-prev')) {
            state.blocOffsetDays = (Number(state.blocOffsetDays) || 0) - 1;
            renderSidebar();
            return;
          }
          if (e.target.closest('#btn-bloc-next')) {
            state.blocOffsetDays = (Number(state.blocOffsetDays) || 0) + 1;
            renderSidebar();
            return;
          }
          if (e.target.closest('#btn-bloc-today')) {
            state.blocOffsetDays = 0;
            renderSidebar();
            return;
          }
          if (e.target.closest('#btn-toggle-conv')) {
            state.lunarConvOpen = !state.lunarConvOpen;
            renderSidebar();
            return;
          }
          if (e.target.closest('#btn-export-bloc-png')) {
            exportLunarBlocPng();
            return;
          }
          if (e.target.closest('#btn-cal-prev')) {
            if (state.calMonth === 1) { state.calMonth = 12; state.calYear -= 1; }
            else state.calMonth -= 1;
            renderSidebar();
            return;
          }
          if (e.target.closest('#btn-cal-next')) {
            if (state.calMonth === 12) { state.calMonth = 1; state.calYear += 1; }
            else state.calMonth += 1;
            renderSidebar();
            return;
          }
          if (e.target.closest('#btn-cal-today')) {
            const now = new Date();
            state.calYear = now.getFullYear();
            state.calMonth = now.getMonth() + 1;
            state.calSelectedIso = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
            renderSidebar();
            return;
          }
          const cell = e.target.closest('[data-cal-iso]');
          if (cell) {
            const iso = cell.dataset.calIso;
            state.calSelectedIso = iso;
            const [y, m] = iso.split('-').map(Number);
            if (y && m) { state.calYear = y; state.calMonth = m; }
            renderSidebar();
          }
        });

        const updateReverseResult = () => {
          const dEl = document.getElementById('lunar-rev-day');
          const mEl = document.getElementById('lunar-rev-month');
          const yEl = document.getElementById('lunar-rev-year');
          const lEl = document.getElementById('lunar-rev-leap');
          const out = document.getElementById('lunar-rev-result');
          if (!dEl || !mEl || !yEl || !out) return;
          const d = Math.max(1, Math.min(30, parseInt(dEl.value, 10) || 1));
          const m = Math.max(1, Math.min(12, parseInt(mEl.value, 10) || 1));
          const y = Math.max(1900, Math.min(2100, parseInt(yEl.value, 10) || new Date().getFullYear()));
          const leap = Boolean(lEl && lEl.checked);
          state.lunarRevDay = d; state.lunarRevMonth = m; state.lunarRevYear = y; state.lunarRevLeap = leap;
          const s = VNLunar.convertLunar2Solar(d, m, y, leap ? 1 : 0, 7);
          if (!s || !s.day) {
            out.textContent = 'Không có tháng nhuận này trong năm ' + y;
          } else {
            out.textContent = '→ ' + d + '/' + m + (leap ? ' nhuận' : '') + '/' + y + ' ÂL = Ngày ' + s.day + '/' + s.month + '/' + s.year + ' DL (' + VNLunar.getCanChiDay(s.jd) + ')';
          }
        };
        sb.addEventListener('input', (e) => {
          if (['lunar-rev-day', 'lunar-rev-month', 'lunar-rev-year'].includes(e.target && e.target.id)) {
            updateReverseResult();
          }
        });
        sb.addEventListener('change', (e) => {
          if (e.target && e.target.id === 'lunar-rev-leap') updateReverseResult();
        });
      }

      // Full Backup allowlist (intentionally excludes nepviet_vieneu_key so personal API keys are never exported)
      const BACKUP_KEYS = [
        'nepviet_saved', 'nepviet_read_ids', 'nepviet_family_events',
        'nepviet_prayer_profile', 'nepviet_checklists', 'nepviet_flashcards_known', 'nepviet_proverbs_known', 'nepviet_family_lunar_events', 'nepviet_family_events_v1', 'nepviet_custom_notes_v1', 'nepviet_quiz_records_v1', 'nepviet_cert_name_v1', 'nepviet_fc_custom_known_v1', 'nepviet_recent_searches_v1', 'nepviet_offering_checks_v1', 'nepviet_feast_checks', 'nepviet_feast_checks_v1', 'nepviet_feast_custom_items_v1', 'nepviet_feast_pref_v1', 'nepviet_collections_v1', 'nepviet_family_tree_profiles_v1', 'nepviet_life_events_v1', 'nepviet_fav_proverbs_v1', 'nepviet_perf_mode_v1', 'nepviet_audio_pref_v1', 'nepviet_kinship_region_v1', 'nepviet_party_names_v1',
        'nepviet_daily_streak', 'nepviet_dark', 'nepviet_sepia',
        'nepviet_font', 'nepviet_font_family', 'nepviet_read_width', 'nepviet_line_height', 'nepviet_thumbs',
        'nepviet_tts_engine', 'nepviet_tts_provider', 'nepviet_vieneu_voice',
        'nepviet_vieneu_endpoint', 'nepviet_tts_resume', 'nepviet_last_custom'
      ];

      const btnBackup = document.getElementById('btn-backup-all');
      if (btnBackup) {
        btnBackup.addEventListener('click', () => {
          const data = {};
          let count = 0;
          try {
            for (const key of BACKUP_KEYS) {
              const val = localStorage.getItem(key);
              if (val !== null) { data[key] = val; count += 1; }
            }
          } catch (_) {}
          const payload = {
            app: 'nepviet',
            version: 2,
            exportedAt: new Date().toISOString(),
            data
          };
          const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'nepviet-backup-' + new Date().toISOString().slice(0, 10) + '.json';
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          showToast('Đã xuất bản sao lưu (' + count + ' mục dữ liệu)');
        });
      }

      const inputRestore = document.getElementById('input-restore-all');
      if (inputRestore) {
        inputRestore.addEventListener('change', (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            try {
              const parsed = JSON.parse(String(reader.result || '{}'));
              if (!parsed || typeof parsed !== 'object' || parsed.app !== 'nepviet' || !parsed.data || typeof parsed.data !== 'object') {
                throw new Error('Invalid backup format');
              }
              const allowed = new Set(BACKUP_KEYS);
              let restored = 0;
              for (const [k, v] of Object.entries(parsed.data)) {
                if (!allowed.has(k) || typeof v !== 'string') continue;
                localStorage.setItem(k, v);
                restored += 1;
              }
              if (restored === 0) throw new Error('No restorable keys');
              // Hydrate in-memory state cleanly
              const safeJson = (k, fallback) => { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fallback; } catch (_) { return fallback; } };
              state.savedIds = Array.from(new Set((safeJson('nepviet_saved', []) || []).map(migrateCustomId)));
              state.readIds = Array.from(new Set((safeJson('nepviet_read_ids', []) || []).map(migrateCustomId)));
              state.familyEvents = (safeJson('nepviet_family_events', []) || []).map(ev =>
                ev && ev.customId ? { ...ev, customId: migrateCustomId(ev.customId) } : ev
              );
              state.prayerProfile = safeJson('nepviet_prayer_profile', {}) || {};
              state.darkMode = localStorage.getItem('nepviet_dark') === 'true';
              state.sepiaMode = !state.darkMode && localStorage.getItem('nepviet_sepia') === 'true';
              const fSz = localStorage.getItem('nepviet_font');
              if (['sm', 'md', 'lg'].includes(fSz)) state.fontSize = fSz;
              const fFam = localStorage.getItem('nepviet_font_family');
              if (['sans', 'serif'].includes(fFam)) state.fontFamily = fFam;
              const rW = localStorage.getItem('nepviet_read_width');
              if (['sm', 'md', 'lg'].includes(rW)) state.readWidth = rW;
              const rLh = localStorage.getItem('nepviet_line_height');
              if (['sm', 'md', 'lg'].includes(rLh)) state.lineHeight = rLh;
              const th = localStorage.getItem('nepviet_thumbs');
              if (th !== null) state.showThumbnails = th === '1';
              const eng = localStorage.getItem('nepviet_tts_engine');
              if (['vieneu', 'browser'].includes(eng)) state.ttsEngine = eng;
              const prv = localStorage.getItem('nepviet_tts_provider');
              if (prv) state.ttsProvider = prv === 'azure' ? 'google-chirp3' : prv;
              const vSel = localStorage.getItem('nepviet_vieneu_voice');
              if (vSel) state.vieneuVoice = vSel;
              try {
                const pm = JSON.parse(localStorage.getItem('nepviet_perf_mode_v1') || '{}');
                document.body.setAttribute('data-lite-mode', pm && pm.liteMode ? 'true' : 'false');
              } catch (_) {}
              if (typeof window.refreshNepVietCachePanel === 'function') window.refreshNepVietCachePanel();
              const ep = localStorage.getItem('nepviet_vieneu_endpoint');
              if (ep && ep.startsWith('https://')) state.vieneuEndpoint = ep;
              if (typeof checklistState === 'object') {
                const nextCk = safeJson('nepviet_checklists', {});
                Object.keys(checklistState).forEach(k => delete checklistState[k]);
                Object.assign(checklistState, nextCk);
              }
              if (typeof studyState === 'object') {
                studyState.fcKnown = safeJson('nepviet_flashcards_known', []);
          studyState.fcProverbKnown = safeJson('nepviet_proverbs_known', []);
                studyState.dailyData = safeJson('nepviet_daily_streak', studyState.dailyData);
              }
              syncGlobalPreferences();
              renderSidebar();
              renderDetail();
              setSettingsOpen(false);
              showToast('Đã khôi phục thành công ' + restored + ' mục dữ liệu!');
            } catch (_) {
              showToast('Tệp sao lưu Nếp Việt không hợp lệ');
            } finally {
              e.target.value = '';
            }
          };
          reader.readAsText(file);
        });
      }
    })();

    // Initial Boot (deep-link hash first, otherwise last-read custom)
    detailNavTitleEl.classList.add('collapsed-hidden');
    syncGlobalPreferences();
    let _bootedFromHashDetail = false;
    if (window.location.hash) {
      _bootedFromHashDetail = applyRouteFromHash(window.location.hash);
    } else {
      try {
        const lastRaw = localStorage.getItem('nepviet_last_custom');
        const lastId = lastRaw ? migrateCustomId(lastRaw) : '';
        if (lastId && CUSTOMS.some(c => c.id === lastId)) state.selectedCustomId = lastId;
      } catch (_) {}
    }
    if (!_bootedFromHashDetail) {
      renderSidebar();
      renderDetail();
    }

    // =========================================================================
    // PWA SERVICE WORKER: AUTO-UPDATE DETECTION & USER NOTIFICATION
    // =========================================================================
    (function initPwaServiceWorker() {
      const bannerEl = document.getElementById('sw-update-banner');
      const btnReloadEl = document.getElementById('btn-sw-reload');
      const btnDismissEl = document.getElementById('btn-sw-dismiss');
      let waitingWorker = null;
      let refreshing = false;

      function showUpdateBanner(worker) {
        waitingWorker = worker;
        if (bannerEl) bannerEl.classList.add('show');
      }

      if (btnDismissEl) {
        btnDismissEl.addEventListener('click', () => {
          if (bannerEl) bannerEl.classList.remove('show');
        });
      }

      if (btnReloadEl) {
        btnReloadEl.addEventListener('click', () => {
          if (bannerEl) bannerEl.classList.remove('show');
          try { sessionStorage.setItem('nepviet_just_updated', '1'); } catch (e) {}
          if (waitingWorker) {
            waitingWorker.postMessage({ type: 'SKIP_WAITING' });
          } else {
            window.location.reload();
          }
        });
      }

      // Show confirmation toast right after an applied update
      try {
        if (sessionStorage.getItem('nepviet_just_updated') === '1') {
          sessionStorage.removeItem('nepviet_just_updated');
          setTimeout(() => showToast('Đã cập nhật Nếp Việt lên phiên bản mới nhất'), 600);
        }
      } catch (e) {}

      if (!('serviceWorker' in navigator) || !/^https?:$/.test(window.location.protocol)) {
        return;
      }

      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(reg => {
          // If an updated worker is already waiting
          if (reg.waiting && navigator.serviceWorker.controller) {
            showUpdateBanner(reg.waiting);
          }

          // Detect newly installing worker
          reg.addEventListener('updatefound', () => {
            const newWorker = reg.installing;
            if (!newWorker) return;
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                showUpdateBanner(newWorker);
              }
            });
          });

          // Periodically check for updates (every 60 minutes) and when returning to app
          setInterval(() => { reg.update().catch(() => {}); }, 60 * 60 * 1000);
          document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') {
              reg.update().catch(() => {});
            }
          });
        }).catch(() => {});

        // Reload once the new Service Worker takes control
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (refreshing) return;
          refreshing = true;
          window.location.reload();
        });
      });
    })();
  

    // =========================================================================
    // ĐỢT 9: LIGHTBOX, READING PROGRESS, SCROLLSPY, THUMBNAILS & SWIPE-BACK
    // =========================================================================
    (function initDot9Enhancements() {
      const lightboxEl = document.getElementById('lightbox-backdrop');
      const lightboxImgEl = document.getElementById('lightbox-img');
      const lightboxCapEl = document.getElementById('lightbox-caption');
      const lightboxCredEl = document.getElementById('lightbox-credit');
      const btnCloseLightbox = document.getElementById('btn-close-lightbox');
      const progressFillEl = document.getElementById('reading-progress-fill');
      const toggleThumbsEl = document.getElementById('toggle-thumbs-sheet');
      const detailScrollEl = document.getElementById('detail-body');

      // Sync thumbnail switch state
      if (toggleThumbsEl) {
        const syncThumbSwitch = () => {
          toggleThumbsEl.classList.toggle('on', Boolean(state.showThumbnails));
          toggleThumbsEl.setAttribute('aria-checked', String(Boolean(state.showThumbnails)));
        };
        syncThumbSwitch();
        toggleThumbsEl.addEventListener('click', () => {
          state.showThumbnails = !state.showThumbnails;
          try { localStorage.setItem('nepviet_thumbs', state.showThumbnails ? '1' : '0'); } catch (_) {}
          syncThumbSwitch();
          renderSidebar();
          showToast(state.showThumbnails ? 'Đã bật ảnh thu nhỏ danh sách' : 'Đã chuyển sang biểu tượng tối giản');
        });
      }

      // Upgraded Lightbox with Prev/Next navigation, counter & jump-to-article
      let lbQueue = [];
      let lbIndex = -1;
      const btnLbPrev = document.getElementById('btn-lb-prev');
      const btnLbNext = document.getElementById('btn-lb-next');
      const lbCounterEl = document.getElementById('lightbox-counter');
      const btnLbJump = document.getElementById('btn-lb-jump');

      function applyLightboxItem(item, idx, total) {
        if (!lightboxEl || !item || !item.src) return;
        lightboxImgEl.src = item.src;
        lightboxImgEl.alt = item.caption || '';
        lightboxCapEl.textContent = item.caption || '';
        lightboxCredEl.textContent = item.credit || '';
        if (lbCounterEl) lbCounterEl.textContent = total > 1 ? `${idx + 1} / ${total}` : '';
        if (btnLbPrev) btnLbPrev.style.display = total > 1 ? 'flex' : 'none';
        if (btnLbNext) btnLbNext.style.display = total > 1 ? 'flex' : 'none';
        if (btnLbJump) {
          if (item.customId) {
            btnLbJump.style.display = 'inline-flex';
            btnLbJump.dataset.jumpCustomId = item.customId;
          } else {
            btnLbJump.style.display = 'none';
          }
        }
        lightboxEl.classList.add('open');
        safeCreateIcons();
      }

      function openLightbox(src, caption, credit, queue, startIdx) {
        if (!lightboxEl || !src) return;
        if (Array.isArray(queue) && queue.length) {
          lbQueue = queue;
          lbIndex = Number(startIdx) || 0;
          applyLightboxItem(lbQueue[lbIndex], lbIndex, lbQueue.length);
        } else {
          lbQueue = [{ src, caption, credit }];
          lbIndex = 0;
          applyLightboxItem(lbQueue[0], 0, 1);
        }
      }
      window.openNepVietLightbox = openLightbox;
      function stepLightbox(delta) {
        if (lbQueue.length <= 1) return;
        lbIndex = (lbIndex + delta + lbQueue.length) % lbQueue.length;
        applyLightboxItem(lbQueue[lbIndex], lbIndex, lbQueue.length);
      }
      if (btnLbPrev) btnLbPrev.addEventListener('click', (e) => { e.stopPropagation(); stepLightbox(-1); });
      if (btnLbNext) btnLbNext.addEventListener('click', (e) => { e.stopPropagation(); stepLightbox(1); });
      if (btnLbJump) btnLbJump.addEventListener('click', (e) => {
        e.stopPropagation();
        const cid = btnLbJump.dataset.jumpCustomId;
        closeLightbox();
        const gEl = document.getElementById('gallery-backdrop');
        if (gEl) gEl.classList.remove('open');
        if (cid) openCustom(cid);
      });
      function closeLightbox() {
        if (!lightboxEl) return;
        lightboxEl.classList.remove('open');
      }
      if (btnCloseLightbox) btnCloseLightbox.addEventListener('click', closeLightbox);
      if (lightboxEl) {
        lightboxEl.addEventListener('click', (e) => {
          if (e.target === lightboxEl) closeLightbox();
        });
      }
      // Escape handled centrally by top-down Escape listener

      // Delegated click for lightbox figures inside detail body
      if (detailScrollEl) {
        detailScrollEl.addEventListener('click', (e) => {
          const fig = e.target.closest('[data-lightbox-src]');
          if (fig) {
            openLightbox(fig.dataset.lightboxSrc, fig.dataset.lightboxCaption, fig.dataset.lightboxCredit);
          }
        });

        // Reading Progress Bar + Jump Bar ScrollSpy
        let scrollRaf = null;
        detailScrollEl.addEventListener('scroll', () => {
          if (scrollRaf) return;
          scrollRaf = requestAnimationFrame(() => {
            scrollRaf = null;
            const maxScroll = Math.max(1, detailScrollEl.scrollHeight - detailScrollEl.clientHeight);
            const pct = Math.min(100, Math.max(0, (detailScrollEl.scrollTop / maxScroll) * 100));
            if (progressFillEl) progressFillEl.style.width = pct.toFixed(1) + '%';
            if (pct >= 65 && state.selectedCustomId) markCustomRead(state.selectedCustomId);

            const bttBtn = document.getElementById('btn-back-to-top');
            if (bttBtn) bttBtn.classList.toggle('show', detailScrollEl.scrollTop > 520);
            if (typeof closeCitePreview === 'function') closeCitePreview();

            // ScrollSpy for jump-bar pills + sliding indicator + contextual sticky title
            const pills = [...detailScrollEl.querySelectorAll('.jump-pill[data-jump-sec]')];
            if (pills.length) {
              const containerTop = detailScrollEl.getBoundingClientRect().top + 104;
              let activeTarget = pills[0].dataset.jumpSec;
              let activeLabel = pills[0].textContent.trim();
              for (const p of pills) {
                const sec = document.getElementById(p.dataset.jumpSec);
                if (sec && sec.getBoundingClientRect().top <= containerTop) {
                  activeTarget = p.dataset.jumpSec;
                  activeLabel = p.textContent.trim();
                }
              }
              let changed = false;
              pills.forEach(p => {
                const isAct = p.dataset.jumpSec === activeTarget;
                if (isAct && !p.classList.contains('active')) {
                  changed = true;
                  try { p.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' }); } catch (_) {}
                }
                p.classList.toggle('active', isAct);
              });
              if (changed && typeof updateJumpIndicator === 'function') updateJumpIndicator();
              const curCustom = CUSTOMS.find(c => c.id === state.selectedCustomId);
              if (curCustom && detailNavTitleEl) {
                detailNavTitleEl.textContent = detailScrollEl.scrollTop > 220 && activeLabel
                  ? curCustom.title + ' · ' + activeLabel
                  : curCustom.title;
              }
            }
          });
        }, { passive: true });

        // iOS Edge Swipe-Back gesture on mobile
        let swipeStartX = 0, swipeStartY = 0, swipeTracking = false;
        detailScrollEl.addEventListener('touchstart', (e) => {
          if (window.innerWidth >= 1024 || e.touches.length !== 1) return;
          const t = e.touches[0];
          if (t.clientX <= 36) {
            swipeStartX = t.clientX;
            swipeStartY = t.clientY;
            swipeTracking = true;
          } else {
            swipeTracking = false;
          }
        }, { passive: true });
        detailScrollEl.addEventListener('touchend', (e) => {
          if (!swipeTracking || e.changedTouches.length !== 1) return;
          swipeTracking = false;
          const t = e.changedTouches[0];
          const dx = t.clientX - swipeStartX;
          const dy = Math.abs(t.clientY - swipeStartY);
          if (dx > 75 && dy < 60) {
            closeMobileDetail();
          }
        }, { passive: true });
      }
    })();

  

    // Đợt 11: Event delegation for Lunar Lookup, Saved Sub-tabs & Family Notebook
    (function initDot11Listeners() {
      const sb = document.getElementById('sidebar-content');
      if (!sb) return;

      sb.addEventListener('change', (e) => {
        if (e.target && e.target.id === 'lunar-lookup-input') {
          state.lunarLookupIso = e.target.value;
          const [ly, lm, ld] = (e.target.value || '').split('-').map(Number);
          const out = document.getElementById('lunar-lookup-result');
          if (ly && lm && ld && out) {
            const l = VNLunar.convertSolar2Lunar(ld, lm, ly, 7);
            out.textContent = `→ ${ld}/${lm}/${ly} DL = Ngày ${l.day}/${l.month}${l.leap ? ' nhuận' : ''} ÂL (Năm ${VNLunar.getCanChiYear(l.year)})`;
          }
        }
        if (e.target && e.target.id === 'input-import-family' && e.target.files && e.target.files[0]) {
          const reader = new FileReader();
          reader.onload = () => {
            try {
              const arr = JSON.parse(String(reader.result || '[]'));
              if (!Array.isArray(arr)) throw new Error('Invalid');
              state.familyEvents = arr.filter(x => x && x.title && x.lDay && x.lMonth);
              saveFamilyEvents();
              renderSidebar();
              showToast(`Đã nhập ${state.familyEvents.length} ngày giỗ gia đình`);
            } catch (_) {
              showToast('Tệp JSON không hợp lệ');
            }
          };
          reader.readAsText(e.target.files[0]);
        }
      });

      sb.addEventListener('click', (e) => {
        const subBtn = e.target.closest('[data-saved-sub]');
        if (subBtn) {
          state.savedSubTab = subBtn.dataset.savedSub;
          renderSidebar();
          return;
        }
        if (e.target.closest('#btn-add-family-ev')) {
          const titleEl = document.getElementById('fam-title');
          const dayEl = document.getElementById('fam-day');
          const monthEl = document.getElementById('fam-month');
          const catEl = document.getElementById('fam-category');
          const prayerEl = document.getElementById('fam-prayer');
          const noteEl = document.getElementById('fam-note');
          const title = (titleEl?.value || '').trim();
          const lDay = parseInt(dayEl?.value || '', 10);
          const lMonth = parseInt(monthEl?.value || '', 10);
          if (!title || !(lDay >= 1 && lDay <= 30) || !(lMonth >= 1 && lMonth <= 12)) {
            showToast('Vui lòng nhập tên lễ, ngày Âm (1–30) và tháng Âm (1–12)');
            return;
          }
          const category = catEl?.value || 'gio';
          const customId = prayerEl?.value || 'tho-cung-to-tien';
          const note = (noteEl?.value || '').trim();
          if (state.famEditingId) {
            state.familyEvents = state.familyEvents.map(ev =>
              ev.id === state.famEditingId ? { ...ev, title, lDay, lMonth, category, customId, note } : ev
            );
            state.famEditingId = '';
            state.famDraft = {};
            saveFamilyEvents();
            renderSidebar();
            showToast('Đã cập nhật mục trong Sổ tay Gia đình');
            return;
          }
          state.familyEvents.push({
            id: 'fam_' + Date.now(),
            title, lDay, lMonth, category, customId, note
          });
          state.famDraft = {};
          saveFamilyEvents();
          renderSidebar();
          showToast('Đã lưu vào Sổ tay Gia đình');
          return;
        }
        if (e.target.closest('#btn-cancel-fam-edit')) {
          state.famEditingId = '';
          state.famDraft = {};
          renderSidebar();
          return;
        }
        const editFamBtn = e.target.closest('[data-edit-family]');
        if (editFamBtn) {
          const ev = (state.familyEvents || []).find(x => x.id === editFamBtn.dataset.editFamily);
          if (ev) {
            state.famEditingId = ev.id;
            state.famDraft = { title: ev.title, lDay: ev.lDay, lMonth: ev.lMonth, category: ev.category || 'gio', customId: ev.customId || 'tho-cung-to-tien', note: ev.note || '' };
            renderSidebar();
          }
          return;
        }
        const famCatBtn = e.target.closest('[data-fam-cat-filter]');
        if (famCatBtn) {
          state.famCatFilter = famCatBtn.dataset.famCatFilter || 'all';
          renderSidebar();
          return;
        }
        const presetBtn = e.target.closest('[data-fam-preset]');
        if (presetBtn) {
          const PRESETS = [
            { title: 'Giỗ Ông / Bà', category: 'gio', customId: 'tho-cung-to-tien' },
            { title: 'Lễ Đầy tháng / Thôi nôi bé', category: 'le-nha', customId: 'sinh-con-day-thang-thoi-noi' },
            { title: 'Lễ Mừng thọ Ông / Bà', category: 'mung-tho', customId: 'tuc-mung-tho' },
            { title: 'Lễ Tạ đất cuối năm', category: 'le-nha', customId: 'le-ta-dat-cuoi-nam' },
            { title: 'Kỷ niệm Nhập trạch nhà mới', category: 'le-nha', customId: 'dong-tho-nhap-trach' }
          ];
          const pr = PRESETS[Number(presetBtn.dataset.famPreset)];
          if (pr) {
            state.famEditingId = '';
            state.famDraft = Object.assign({}, state.famDraft || {}, pr);
            renderSidebar();
          }
          return;
        }
        const delBtn = e.target.closest('[data-del-family]');
        if (delBtn) {
          state.familyEvents = state.familyEvents.filter(x => x.id !== delBtn.dataset.delFamily);
          saveFamilyEvents();
          renderSidebar();
          showToast('Đã xóa mục khỏi Sổ tay');
          return;
        }
        if (e.target.closest('#btn-export-family')) {
          const blob = new Blob([JSON.stringify(state.familyEvents, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'nep-viet-so-tay-gia-dinh.json';
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          showToast('Đã xuất tệp sao lưu JSON');
          return;
        }
      });
    })();

  

    // =========================================================================
    // ĐỢT 12: TTS SCRUBBER, RESUME POSITION & QUICK REGIONAL VOICE SWITCHER
    // =========================================================================
    (function initDot12TtsUpgrades() {
      const seekEl = document.getElementById('tts-seek-slider');
      const badgeEl = document.getElementById('tts-chunk-badge');
      const quickVoiceEl = document.getElementById('tts-voice-quick');
      const settingsVoiceEl = document.getElementById('vieneu-voice-select');

      function getTtsResumeMap() {
        try { return JSON.parse(localStorage.getItem('nepviet_tts_resume') || '{}'); } catch (_) { return {}; }
      }
      function saveTtsResume(customId, idx) {
        if (!customId) return;
        try {
          const map = getTtsResumeMap();
          if (idx <= 0) delete map[customId];
          else map[customId] = idx;
          localStorage.setItem('nepviet_tts_resume', JSON.stringify(map));
        } catch (_) {}
      }

      window._syncDot12TtsUi = function (idx, total) {
        if (seekEl) {
          seekEl.max = Math.max(0, total - 1);
          seekEl.value = Math.min(Math.max(0, idx), Math.max(0, total - 1));
        }
        if (badgeEl) badgeEl.textContent = total > 0 ? `${idx + 1}/${total}` : '0/0';
        if (quickVoiceEl && state.vieneuVoice) quickVoiceEl.value = state.vieneuVoice;
        if (state.selectedCustomId && total > 0) {
          saveTtsResume(state.selectedCustomId, idx >= total - 1 ? 0 : idx);
        }
      };

      window._getSavedTtsResumeIdx = function (customId) {
        const map = getTtsResumeMap();
        return Number(map[customId] || 0);
      };

      if (quickVoiceEl) {
        quickVoiceEl.value = state.vieneuVoice || 'duyen-ha-my';
        quickVoiceEl.addEventListener('change', () => {
          state.vieneuVoice = quickVoiceEl.value;
          if (settingsVoiceEl) settingsVoiceEl.value = state.vieneuVoice;
          persistState(); clearPrefetchCache();
          showToast('Đã chuyển giọng đọc: ' + quickVoiceEl.options[quickVoiceEl.selectedIndex].text);
          if (ttsState.active && ttsState.chunks.length) {
            const cur = ttsState.chunkIdx || 0;
            startTTS(cur);
          }
        });
      }

      if (seekEl) {
        seekEl.addEventListener('change', () => {
          const targetIdx = parseInt(seekEl.value, 10) || 0;
          if (ttsState.chunks.length) {
            startTTS(targetIdx);
          }
        });
      }
    })();

  
    // === Đợt 13 (v6.4.1): Dòng thời gian Lịch sử Văn hóa ===
    const timelineBackdropEl = document.getElementById('timeline-backdrop');
    const timelineBodyEl = document.getElementById('timeline-body');
    const btnOpenTimeline = document.getElementById('btn-open-timeline');
    const btnCloseTimeline = document.getElementById('btn-close-timeline');

    function getCustomEraObj(customId) {
      const eraId = CUSTOM_ERA_MAP[customId] || 'le-nguyen';
      return HISTORICAL_ERAS.find(e => e.id === eraId) || HISTORICAL_ERAS[2];
    }

    function renderTimelineModal() {
      if (!timelineBodyEl) return;
      const activeEra = state.selectedEraFilter || 'all';
      const erasToShow = activeEra === 'all'
        ? HISTORICAL_ERAS
        : HISTORICAL_ERAS.filter(e => e.id === activeEra);

      const filterPills = [
        { id: 'all', label: `Tất cả (${CUSTOMS.length})` },
        ...HISTORICAL_ERAS.map(e => ({
          id: e.id,
          label: `${e.badge} (${CUSTOMS.filter(c => (CUSTOM_ERA_MAP[c.id] || 'le-nguyen') === e.id).length})`
        }))
      ].map(f => `
        <button type="button" data-era-filter="${f.id}"
          class="px-2.5 py-1 rounded-full text-[12px] font-medium transition"
          style="${activeEra === f.id
            ? 'background: var(--ios-tint); color: #fff;'
            : 'background: var(--ios-fill); color: var(--ios-label);'}">
          ${f.label}
        </button>
      `).join('');

      const nodesHtml = erasToShow.map(era => {
        const eraCustoms = CUSTOMS.filter(c => (CUSTOM_ERA_MAP[c.id] || 'le-nguyen') === era.id);
        const chipsHtml = eraCustoms.map(c => `
          <button type="button" data-timeline-open="${c.id}"
            class="text-left px-2.5 py-1.5 rounded-lg text-[12.5px] font-medium transition hover:opacity-90 flex items-center gap-1.5"
            style="background: var(--ios-bg); border: 0.5px solid var(--ios-separator); color: var(--ios-label);">
            <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${era.color};"></span>
            <span class="truncate">${c.title}</span>
          </button>
        `).join('');

        return `
          <div class="timeline-node">
            <span class="timeline-dot" style="background: ${era.color};"></span>
            <div class="ios-group p-3.5" style="border: 0.5px solid var(--ios-separator);">
              <div class="flex flex-wrap items-center justify-between gap-1.5 mb-1">
                <h3 class="editorial-serif text-[17px] font-semibold" style="color: var(--ios-label);">${era.title}</h3>
                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full" style="background: ${era.color}18; color: ${era.color};">${era.period}</span>
              </div>
              <p class="text-[13px] leading-relaxed mb-3" style="color: var(--ios-label-2);">${era.summary}</p>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                ${chipsHtml}
              </div>
            </div>
          </div>
        `;
      }).join('');

      timelineBodyEl.innerHTML = `
        <div class="flex flex-wrap gap-1.5">${filterPills}</div>
        <div class="timeline-spine pt-1">${nodesHtml}</div>
      `;
      safeCreateIcons();
    }

    function openTimeline(eraFilter) {
      if (eraFilter) state.selectedEraFilter = eraFilter;
      renderTimelineModal();
      if (timelineBackdropEl) timelineBackdropEl.classList.add('open');
    }

    function closeTimeline() {
      if (timelineBackdropEl) timelineBackdropEl.classList.remove('open');
    }

    if (btnOpenTimeline) btnOpenTimeline.addEventListener('click', () => openTimeline('all'));
    if (btnCloseTimeline) btnCloseTimeline.addEventListener('click', closeTimeline);
    if (timelineBackdropEl) {
      timelineBackdropEl.addEventListener('click', e => {
        if (e.target === timelineBackdropEl) { closeTimeline(); return; }
        const filterBtn = e.target.closest('[data-era-filter]');
        if (filterBtn) {
          state.selectedEraFilter = filterBtn.dataset.eraFilter;
          renderTimelineModal();
          return;
        }
        const openBtn = e.target.closest('[data-timeline-open]');
        if (openBtn) {
          const cid = openBtn.dataset.timelineOpen;
          closeTimeline();
          openCustom(cid);
        }
      });
    }

  
    // === Đợt 14 (v6.4.1): Bản đồ lọc loại Di sản, Chế độ Đọc tập trung (Zen) & Thẻ Trích dẫn PNG ===
    const MAP_HERITAGE_FILTERS = [
      { id: 'all', name: 'Tất cả' },
      { id: 'unesco', name: 'Di sản UNESCO' },
      { id: 'quoc-gia', name: 'Di sản Quốc gia' },
      { id: 'dan-toc', name: 'Bản sắc Dân tộc' }
    ];

    const HUB_HERITAGE_MAP = {
      'phu-tho': 'unesco',
      'ha-noi': 'unesco',
      'nam-dinh': 'unesco',
      'hue': 'unesco',
      'da-nang': 'unesco',
      'tay-nguyen': 'unesco',
      'tp-hcm': 'quoc-gia',
      'tra-vinh': 'dan-toc',
      'cao-bang': 'unesco',
      'tay-bac': 'unesco',
      'ninh-thuan': 'unesco',
      'bac-ninh-kinh-bac': 'unesco',
      'bat-trang-thai-nguyen': 'quoc-gia',
      'tuyen-quang-bac-kan': 'unesco',
      'gia-lai-kon-tum': 'dan-toc',
      'soc-trang-tra-vinh': 'dan-toc',
      'bac-lieu-can-tho': 'unesco',
      'ly-son': 'quoc-gia',
      'chau-doc': 'unesco',
      'y-ty': 'dan-toc',
      'phu-dong': 'unesco',
      'buon-don': 'dan-toc',
      'meo-vac': 'quoc-gia',
      'lang-son': 'unesco',
      'hai-phong-cat-ba': 'quoc-gia',
      'thanh-hoa-lam-kinh': 'quoc-gia',
      'nghe-an-ha-tinh': 'unesco',
      'quang-binh-le-thuy': 'quoc-gia',
      'hoi-an-my-son': 'unesco',
      'binh-dinh': 'quoc-gia',
      'nha-trang-khanh-hoa': 'quoc-gia',
      'dong-thap-dinh-yen': 'quoc-gia',
      'phu-quoc': 'quoc-gia',
      'con-dao': 'quoc-gia'
    };

    // 1. Zen Reading Mode
    const btnZenMode = document.getElementById('btn-zen-mode');
    const btnZenExit = document.getElementById('zen-exit-pill');

    function setZenMode(enabled) {
      state.zenMode = !!enabled;
      document.body.setAttribute('data-zen', state.zenMode ? 'true' : 'false');
      if (btnZenMode) {
        btnZenMode.setAttribute('aria-pressed', state.zenMode ? 'true' : 'false');
        btnZenMode.style.background = state.zenMode ? 'var(--ios-tint-soft)' : 'transparent';
      }
      if (state.zenMode && window.innerWidth < 900) {
        document.body.classList.add('mobile-detail-open');
      }
      showToast(state.zenMode ? 'Đã bật Chế độ Đọc tập trung (nhấn Esc để thoát)' : 'Đã thoát Chế độ Đọc tập trung');
    }

    if (btnZenMode) btnZenMode.addEventListener('click', () => setZenMode(!state.zenMode));
    if (btnZenExit) btnZenExit.addEventListener('click', () => setZenMode(false));
    // Escape handled centrally by top-down Escape listener

    // 2. Map Heritage Filter click delegation
    sidebarContentEl.addEventListener('click', e => {
      const hBtn = e.target.closest('[data-map-heritage]');
      if (hBtn) {
        state.selectedMapHeritage = hBtn.dataset.mapHeritage;
        renderSidebar();
      }
      const adminBtn = e.target.closest('[data-map-admin]');
      if (adminBtn) {
        state.mapAdminMode = adminBtn.dataset.mapAdmin || 'compare';
        renderSidebar();
        return;
      }
    });

    // 3. Offline Share Quote Card Generator (Canvas 1080x1350 PNG)
    const sharecardBackdropEl = document.getElementById('sharecard-backdrop');
    const sharecardCanvas = document.getElementById('sharecard-canvas');
    const sharecardQuotesEl = document.getElementById('sharecard-quotes');
    const btnOpenSharecard = document.getElementById('btn-share-card');
    const btnCloseSharecard = document.getElementById('btn-close-sharecard');
    const btnDownloadSharecard = document.getElementById('btn-download-sharecard');
    const btnNativeSharecard = document.getElementById('btn-native-sharecard');

    const SC_THEMES = {
      'giay-do': {
        bg: '#FBF6EC',
        frame: '#C8A15A',
        accent: '#9E3A2A',
        title: '#2C1B12',
        body: '#3D2A1E',
        muted: '#7A6352',
        sealBg: '#9E3A2A',
        sealText: '#FBF6EC'
      },
      'son-mai': {
        bg: '#181412',
        frame: '#D4AF37',
        accent: '#D9534F',
        title: '#F5EFE6',
        body: '#EFE8DC',
        muted: '#B5A898',
        sealBg: '#D9534F',
        sealText: '#F5EFE6'
      },
      'ngoc-bich': {
        bg: '#16302B',
        frame: '#D4AF37',
        accent: '#E0B85C',
        title: '#F7F2E7',
        body: '#EAE3D2',
        muted: '#A3BCB5',
        sealBg: '#9E3A2A',
        sealText: '#F7F2E7'
      },
      'toi-gian': {
        bg: '#FFFFFF',
        frame: '#265955',
        accent: '#265955',
        title: '#1C1917',
        body: '#292524',
        muted: '#78716C',
        sealBg: '#265955',
        sealText: '#FFFFFF'
      }
    };

    let scActiveTheme = 'giay-do';
    let scSelectedQuote = '';
    let scQuoteList = [];

    function buildQuotesForCustom(custom) {
      const list = [];
      const extra = typeof CUSTOM_MONOGRAPH_EXTRAS !== 'undefined' ? CUSTOM_MONOGRAPH_EXTRAS[custom.id] : null;
      if (extra && extra.folkQuote && extra.folkQuote.verse) list.push(extra.folkQuote.verse);
      if (custom.subtitle) list.push(custom.subtitle);
      if (custom.summary) list.push(custom.summary);
      if (custom.myth && custom.myth.reality) list.push(custom.myth.reality);
      if (custom.sections && custom.sections[0] && custom.sections[0].paragraphs && custom.sections[0].paragraphs[0]) {
        const p0 = custom.sections[0].paragraphs[0].text;
        const firstSent = p0.split(/(?<=[.!?])\s+/)[0];
        if (firstSent && firstSent.length > 35 && !list.includes(firstSent)) list.push(firstSent);
      }
      return list.slice(0, 3);
    }

    function wrapCanvasLines(ctx, text, maxWidth) {
      const words = String(text || '').split(/\s+/);
      const lines = [];
      let line = '';
      for (const w of words) {
        const test = line ? line + ' ' + w : w;
        if (ctx.measureText(test).width > maxWidth && line) {
          lines.push(line);
          line = w;
        } else {
          line = test;
        }
      }
      if (line) lines.push(line);
      return lines;
    }

    function drawShareCard() {
      if (!sharecardCanvas) return;
      const custom = CUSTOMS.find(c => c.id === state.selectedCustomId) || CUSTOMS[0];
      const theme = SC_THEMES[scActiveTheme] || SC_THEMES['giay-do'];
      const ctx = sharecardCanvas.getContext('2d');
      const W = 1080, H = 1350;

      // Background
      ctx.fillStyle = theme.bg;
      ctx.fillRect(0, 0, W, H);

      // Subtle archival double border
      ctx.strokeStyle = theme.frame;
      ctx.lineWidth = 4;
      ctx.strokeRect(48, 48, W - 96, H - 96);
      ctx.lineWidth = 1.5;
      ctx.strokeRect(64, 64, W - 128, H - 128);

      // Decorative corner flourishes
      const corners = [[64, 64, 1, 1], [W - 64, 64, -1, 1], [64, H - 64, 1, -1], [W - 64, H - 64, -1, -1]];
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 4;
      for (const [cx, cy, sx, sy] of corners) {
        ctx.beginPath();
        ctx.moveTo(cx, cy + sy * 34);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx + sx * 34, cy);
        ctx.stroke();
      }

      // Top Brand Header
      ctx.fillStyle = theme.accent;
      ctx.font = '600 28px "Be Vietnam Pro", -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('NẾP VIỆT  •  CẨM NANG PHONG TỤC VIỆT NAM', W / 2, 148);

      // Subtle divider
      ctx.strokeStyle = theme.frame;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(W / 2 - 140, 178);
      ctx.lineTo(W / 2 + 140, 178);
      ctx.stroke();

      // Custom Title
      ctx.fillStyle = theme.title;
      ctx.font = '700 54px "Newsreader", Georgia, serif';
      const titleLines = wrapCanvasLines(ctx, custom.title, W - 210);
      let y = 278;
      for (const tl of titleLines.slice(0, 3)) {
        ctx.fillText(tl, W / 2, y);
        y += 68;
      }

      // Lunar Time subtitle
      ctx.fillStyle = theme.muted;
      ctx.font = '500 28px "Be Vietnam Pro", -apple-system, sans-serif';
      ctx.fillText(custom.lunarTime || '', W / 2, y + 14);

      // Giant decorative opening quote mark
      ctx.fillStyle = theme.accent;
      ctx.font = '700 130px "Newsreader", Georgia, serif';
      ctx.fillText('“', W / 2, y + 145);

      // Quote body
      ctx.fillStyle = theme.body;
      const quoteText = scSelectedQuote || custom.summary || '';
      const fontSize = quoteText.length > 200 ? 38 : (quoteText.length > 120 ? 44 : 50);
      ctx.font = `500 ${fontSize}px "Newsreader", Georgia, serif`;
      const qLines = wrapCanvasLines(ctx, quoteText, W - 220);
      const lineH = Math.round(fontSize * 1.48);
      let qy = y + 200;
      for (const ql of qLines.slice(0, 9)) {
        ctx.fillText(ql, W / 2, qy);
        qy += lineH;
      }

      // Red archival seal stamp at bottom
      const sealSize = 86;
      const sx = W / 2 - sealSize / 2;
      const sy = H - 245;
      ctx.fillStyle = theme.sealBg;
      ctx.fillRect(sx, sy, sealSize, sealSize);
      ctx.strokeStyle = theme.frame;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(sx + 5, sy + 5, sealSize - 10, sealSize - 10);
      ctx.fillStyle = theme.sealText;
      ctx.font = '700 26px "Newsreader", Georgia, serif';
      ctx.fillText('NẾP', W / 2, sy + 39);
      ctx.fillText('VIỆT', W / 2, sy + 69);

      // Footer note
      ctx.fillStyle = theme.muted;
      ctx.font = '500 24px "Be Vietnam Pro", -apple-system, sans-serif';
      ctx.fillText('Lưu giữ hồn Việt qua từng nếp nhà', W / 2, H - 108);
    }

    function openShareCardModal() {
      const custom = CUSTOMS.find(c => c.id === state.selectedCustomId) || CUSTOMS[0];
      scQuoteList = buildQuotesForCustom(custom);
      scSelectedQuote = scQuoteList[0] || custom.summary;
      scActiveTheme = state.darkMode ? 'son-mai' : 'giay-do';

      if (sharecardQuotesEl) {
        sharecardQuotesEl.innerHTML = scQuoteList.map((q, idx) => `
          <button type="button" data-sc-quote-idx="${idx}"
            class="w-full text-left p-2.5 rounded-xl text-[12.5px] leading-snug transition"
            style="background: ${idx === 0 ? 'var(--ios-tint-soft)' : 'var(--ios-fill)'}; border: 1px solid ${idx === 0 ? 'var(--ios-tint)' : 'transparent'}; color: var(--ios-label);">
            ${q.length > 140 ? q.slice(0, 140) + '…' : q}
          </button>
        `).join('');
      }
      drawShareCard();
      if (sharecardBackdropEl) sharecardBackdropEl.classList.add('open');
      safeCreateIcons();
    }

    function closeShareCardModal() {
      if (sharecardBackdropEl) sharecardBackdropEl.classList.remove('open');
    }

    if (btnOpenSharecard) btnOpenSharecard.addEventListener('click', openShareCardModal);
    if (btnCloseSharecard) btnCloseSharecard.addEventListener('click', closeShareCardModal);
    if (sharecardBackdropEl) {
      sharecardBackdropEl.addEventListener('click', e => {
        if (e.target === sharecardBackdropEl) { closeShareCardModal(); return; }
        const qBtn = e.target.closest('[data-sc-quote-idx]');
        if (qBtn) {
          const idx = parseInt(qBtn.dataset.scQuoteIdx, 10);
          scSelectedQuote = scQuoteList[idx] || scSelectedQuote;
          sharecardQuotesEl.querySelectorAll('[data-sc-quote-idx]').forEach((b, i) => {
            b.style.background = i === idx ? 'var(--ios-tint-soft)' : 'var(--ios-fill)';
            b.style.borderColor = i === idx ? 'var(--ios-tint)' : 'transparent';
          });
          drawShareCard();
          return;
        }
        const tBtn = e.target.closest('[data-sc-theme]');
        if (tBtn) {
          scActiveTheme = tBtn.dataset.scTheme;
          sharecardBackdropEl.querySelectorAll('.sc-theme-btn').forEach(b => b.classList.toggle('active', b === tBtn));
          drawShareCard();
        }
      });
    }

    if (btnDownloadSharecard) {
      btnDownloadSharecard.addEventListener('click', () => {
        if (!sharecardCanvas) return;
        const custom = CUSTOMS.find(c => c.id === state.selectedCustomId) || CUSTOMS[0];
        const a = document.createElement('a');
        a.href = sharecardCanvas.toDataURL('image/png');
        a.download = `nep-viet-${custom.id}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        showToast('Đã tải xuống thẻ trích dẫn PNG');
      });
    }

    if (btnNativeSharecard) {
      btnNativeSharecard.addEventListener('click', async () => {
        if (!sharecardCanvas) return;
        const custom = CUSTOMS.find(c => c.id === state.selectedCustomId) || CUSTOMS[0];
        try {
          const blob = await new Promise(res => sharecardCanvas.toBlob(res, 'image/png'));
          const file = new File([blob], `nep-viet-${custom.id}.png`, { type: 'image/png' });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({ title: custom.title, text: scSelectedQuote, files: [file] });
            return;
          }
        } catch (_) {}
        if (btnDownloadSharecard) btnDownloadSharecard.click();
      });
    }

  
    // === Đợt 15 (v6.4.1): Văn khấn cá nhân hóa, Xuất lịch .ics 5 năm & Chế độ Podcast ===

    // 1. Personalized Prayer Builder helpers
    function loadPrayerProfile() {
      try {
        const raw = JSON.parse(localStorage.getItem('nepviet_prayer_profile') || '{}');
        return {
          hostName: raw.hostName || '',
          familyMembers: raw.familyMembers || '',
          address: raw.address || '',
          honoree: raw.honoree || '',
          wish: raw.wish || '',
          ceremonyDate: raw.ceremonyDate || ''
        };
      } catch (_) {
        return { hostName: '', familyMembers: '', address: '', honoree: '', wish: '', ceremonyDate: '' };
      }
    }

    function savePrayerProfile(profile) {
      state.prayerProfile = profile;
      try { localStorage.setItem('nepviet_prayer_profile', JSON.stringify(profile)); } catch (_) {}
    }

    function buildPersonalizedPrayerText(baseText) {
      const p = state.prayerProfile || loadPrayerProfile();
      let header = '';
      if (p.hostName || p.familyMembers || p.address || p.honoree || p.ceremonyDate) {
        let lunarLine = '';
        try {
          let dt = new Date();
          if (p.ceremonyDate && /^\d{4}-\d{2}-\d{2}$/.test(p.ceremonyDate)) {
            const pts = p.ceremonyDate.split('-').map(Number);
            dt = new Date(pts[0], pts[1] - 1, pts[2]);
          }
          const lun = VNLunar.convertSolar2Lunar(dt.getDate(), dt.getMonth() + 1, dt.getFullYear(), 7);
          if (lun && lun.day) {
            const ccYear = VNLunar.getCanChiYear(lun.year);
            lunarLine = `Hôm nay là ngày ${lun.day} tháng ${lun.month}${lun.leap ? ' (nhuận)' : ''} năm ${ccYear} (Âm lịch).`;
          }
        } catch (_) {}
        const parts = [];
        if (lunarLine) parts.push(lunarLine);
        if (p.hostName) parts.push(`Tín chủ con là: ${p.hostName}.`);
        if (p.familyMembers) parts.push(`Cùng toàn thể gia quyến: ${p.familyMembers}.`);
        if (p.address) parts.push(`Ngụ tại: ${p.address}.`);
        if (p.honoree) parts.push(`Thành tâm kính mời chân linh / gia tiên: ${p.honoree}.`);
        header = parts.join(' ') + '\n\n';
      }
      const footer = p.wish ? `\n\nCúi xin chứng giám tâm nguyện: ${p.wish}.` : '';
      return header + (baseText || '') + footer;
    }

    function printPersonalizedPrayer(title, text) {
      const w = window.open('', '_blank', 'width=760,height=920');
      if (!w) {
        showToast('Trình duyệt đang chặn cửa sổ in — hãy dùng nút Sao chép bài khấn');
        return;
      }
      const safeTitle = escapeHtml(title || 'Văn khấn cổ truyền');
      const safeBody = escapeHtml(text || '').replace(/\n/g, '<br/>');
      w.document.write(`<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><title>${safeTitle} — Nếp Việt</title>
        <style>
          @page { size: A4; margin: 22mm; }
          body { font-family: Georgia, "Times New Roman", serif; color: #241812; background: #fff; line-height: 1.85; padding: 20px; max-width: 680px; margin: 0 auto; }
          h1 { font-size: 24px; text-align: center; color: #8B261D; margin-bottom: 6px; }
          .sub { text-align: center; font-size: 13px; color: #6B5B50; margin-bottom: 24px; border-bottom: 1px solid #D9CBB8; padding-bottom: 12px; }
          .body { font-size: 16.5px; white-space: pre-wrap; text-align: justify; }
          .foot { margin-top: 32px; text-align: right; font-size: 12px; color: #7A6A5E; font-style: italic; }
        </style></head><body>
        <h1>${safeTitle}</h1>
        <div class="sub">Nếp Việt — Cẩm nang Phong tục & Gia lễ Việt Nam</div>
        <div class="body">${safeBody}</div>
        <div class="foot">Biên soạn từ kho tư liệu Nếp Việt (v13.5.0)</div>
        </body></html>`);
      w.document.close();
      setTimeout(() => { try { w.focus(); w.print(); } catch (_) {} }, 250);
    }

    // Delegate input & button events inside detailBodyEl for Prayer Personalizer
    detailBodyEl.addEventListener('input', e => {
      if (e.target.matches('#prayer-host-name, #prayer-host-addr, #prayer-honoree')) {
        const profile = {
          hostName: (document.getElementById('prayer-host-name')?.value || '').trim(),
          address: (document.getElementById('prayer-host-addr')?.value || '').trim(),
          honoree: (document.getElementById('prayer-honoree')?.value || '').trim()
        };
        savePrayerProfile(profile);
        const prayerObj = CUSTOM_PRAYERS[state.selectedCustomId];
        const liveEl = document.getElementById('prayer-live-text');
        if (prayerObj && liveEl) {
          liveEl.textContent = '“' + buildPersonalizedPrayerText(prayerObj.text) + '”';
        }
      }
    });

    detailBodyEl.addEventListener('click', e => {
      const copyBtn = e.target.closest('#btn-copy-personalized-prayer');
      if (copyBtn) {
        const prayerObj = CUSTOM_PRAYERS[state.selectedCustomId];
        if (prayerObj) {
          copyTextSafe(buildPersonalizedPrayerText(prayerObj.text), 'Đã sao chép bài văn khấn cá nhân hóa');
        }
        return;
      }
      const printBtn = e.target.closest('#btn-print-prayer');
      if (printBtn) {
        const prayerObj = CUSTOM_PRAYERS[state.selectedCustomId];
        if (prayerObj) {
          printPersonalizedPrayer(prayerObj.title, buildPersonalizedPrayerText(prayerObj.text));
        }
      }
    });

    // 2. Family Lunar Calendar .ics Exporter (5 consecutive years via VNLunar)
    function findSolarDateForLunarInYear(lDay, lMonth, lunarYear) {
      try {
        const res = VNLunar.convertLunar2Solar(lDay, lMonth, lunarYear, 0, 7);
        if (res && typeof res === 'object' && !Array.isArray(res) && res.day) {
          return new Date(res.year, res.month - 1, res.day);
        }
        if (Array.isArray(res) && res[0]) {
          return new Date(res[2], res[1] - 1, res[0]);
        }
      } catch (_) {}
      return null;
    }

    function formatIcsDate(dt) {
      const y = dt.getFullYear();
      const m = String(dt.getMonth() + 1).padStart(2, '0');
      const d = String(dt.getDate()).padStart(2, '0');
      return `${y}${m}${d}`;
    }

    function escapeIcsText(str) {
      return String(str || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
    }

    function buildIcsForFamilyEvents(events, yearsCount) {
      const startYear = new Date().getFullYear();
      const lines = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Nep Viet//So Tay Gia Dinh v13.4//VI',
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH',
        'X-WR-CALNAME:Nếp Việt — Ngày Giỗ & Gia Lễ'
      ];
      const stamp = formatIcsDate(new Date()) + 'T000000Z';

      for (const ev of events) {
        for (let offset = 0; offset < yearsCount; offset++) {
          const yr = startYear + offset;
          const solarDt = findSolarDateForLunarInYear(Number(ev.lDay), Number(ev.lMonth), yr);
          if (!solarDt) continue;
          const nextDt = new Date(solarDt.getFullYear(), solarDt.getMonth(), solarDt.getDate() + 1);
          const uid = `nepviet-${ev.id || 'ev'}-${yr}@nepviet.local`;
          lines.push('BEGIN:VEVENT');
          lines.push(`UID:${uid}`);
          lines.push(`DTSTAMP:${stamp}`);
          lines.push(`DTSTART;VALUE=DATE:${formatIcsDate(solarDt)}`);
          lines.push(`DTEND;VALUE=DATE:${formatIcsDate(nextDt)}`);
          lines.push(`SUMMARY:${escapeIcsText(ev.title)} (${ev.lDay}/${ev.lMonth} ÂL)`);
          lines.push(`DESCRIPTION:${escapeIcsText('Nhắc lịch Âm từ Nếp Việt — Ngày ' + ev.lDay + '/' + ev.lMonth + ' Âm lịch.' + (ev.note ? ' Ghi chú: ' + ev.note : ''))}`);
          lines.push('BEGIN:VALARM');
          lines.push('TRIGGER:-P3D');
          lines.push('ACTION:DISPLAY');
          lines.push(`DESCRIPTION:${escapeIcsText('Còn 3 ngày tới: ' + ev.title)}`);
          lines.push('END:VALARM');
          lines.push('END:VEVENT');
        }
      }
      lines.push('END:VCALENDAR');
      return lines.join('\r\n');
    }

    function downloadIcsContent(icsText, filename) {
      const blob = new Blob([icsText], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    sidebarContentEl.addEventListener('click', e => {
      const exportAllIcsBtn = e.target.closest('#btn-export-family-ics');
      if (exportAllIcsBtn) {
        const list = state.familyEvents || [];
        if (list.length === 0) {
          showToast('Hãy thêm ít nhất 1 ngày giỗ trước khi xuất lịch .ics');
          return;
        }
        const ics = buildIcsForFamilyEvents(list, 5);
        downloadIcsContent(ics, 'nep-viet-ngay-gio-5-nam.ics');
        showToast(`Đã xuất lịch .ics (5 năm) cho ${list.length} ngày lễ gia đình`);
        return;
      }
      const singleIcsBtn = e.target.closest('[data-export-single-ics]');
      if (singleIcsBtn) {
        const evId = singleIcsBtn.dataset.exportSingleIcs;
        const ev = (state.familyEvents || []).find(x => String(x.id) === String(evId));
        if (ev) {
          const ics = buildIcsForFamilyEvents([ev], 5);
          downloadIcsContent(ics, `nep-viet-${ev.lDay}-${ev.lMonth}-5nam.ics`);
          showToast(`Đã xuất lịch .ics 5 năm cho "${ev.title}"`);
        }
      }
    });

    // 3. Podcast Continuous Play Mode + Sleep Timer + Media Session API
    const btnTtsAutoplay = document.getElementById('btn-tts-autoplay');
    const btnTtsSleep = document.getElementById('btn-tts-sleep');
    const ttsSleepBadge = document.getElementById('tts-sleep-badge');
    const SLEEP_STEPS = [0, 15, 30, 60];
    let ttsSleepTimerId = null;
    let ttsSleepEndsAt = 0;

    function updateSleepUi() {
      if (!btnTtsSleep || !ttsSleepBadge) return;
      const mins = state.ttsSleepMins || 0;
      if (mins > 0 && ttsSleepEndsAt > Date.now()) {
        const rem = Math.max(1, Math.ceil((ttsSleepEndsAt - Date.now()) / 60000));
        ttsSleepBadge.textContent = `${rem}p`;
        btnTtsSleep.classList.add('active');
      } else {
        ttsSleepBadge.textContent = 'Hẹn giờ';
        btnTtsSleep.classList.remove('active');
      }
    }

    function setTtsSleepTimer(mins) {
      if (ttsSleepTimerId) {
        clearInterval(ttsSleepTimerId);
        ttsSleepTimerId = null;
      }
      state.ttsSleepMins = mins;
      if (mins > 0) {
        ttsSleepEndsAt = Date.now() + mins * 60000;
        ttsSleepTimerId = setInterval(() => {
          if (Date.now() >= ttsSleepEndsAt) {
            clearInterval(ttsSleepTimerId);
            ttsSleepTimerId = null;
            state.ttsSleepMins = 0;
            ttsSleepEndsAt = 0;
            updateSleepUi();
            if (typeof stopTTS === 'function') stopTTS(true);
            showToast('Hết giờ hẹn ngủ — Đã tự động dừng đọc');
          } else {
            updateSleepUi();
          }
        }, 15000);
        showToast(`Hẹn giờ tắt đọc sau ${mins} phút`);
      } else {
        ttsSleepEndsAt = 0;
        showToast('Đã tắt hẹn giờ đọc');
      }
      updateSleepUi();
    }

    if (btnTtsAutoplay) {
      btnTtsAutoplay.addEventListener('click', () => {
        state.ttsAutoPlay = !state.ttsAutoPlay;
        btnTtsAutoplay.classList.toggle('active', state.ttsAutoPlay);
        btnTtsAutoplay.setAttribute('aria-pressed', state.ttsAutoPlay ? 'true' : 'false');
        showToast(state.ttsAutoPlay ? 'Đã bật Chế độ Podcast (tự chuyển bài tiếp theo)' : 'Đã tắt Chế độ Podcast');
      });
    }

    if (btnTtsSleep) {
      btnTtsSleep.addEventListener('click', () => {
        const idx = SLEEP_STEPS.indexOf(state.ttsSleepMins || 0);
        const nextMins = SLEEP_STEPS[(idx + 1) % SLEEP_STEPS.length];
        setTtsSleepTimer(nextMins);
      });
    }

    function syncMediaSession(custom) {
      if (!('mediaSession' in navigator) || !custom) return;
      try {
        const catObj = CATEGORIES.find(c => c.id === custom.category);
        navigator.mediaSession.metadata = new MediaMetadata({
          title: custom.title,
          artist: 'Nếp Việt — Cẩm nang Văn hóa',
          album: catObj ? catObj.name : 'Phong tục Việt Nam'
        });
        navigator.mediaSession.setActionHandler('play', () => { if (typeof toggleTtsPause === 'function') toggleTtsPause(); });
        navigator.mediaSession.setActionHandler('pause', () => { if (typeof toggleTtsPause === 'function') toggleTtsPause(); });
        navigator.mediaSession.setActionHandler('nexttrack', () => {
          const idx = CUSTOMS.findIndex(c => c.id === state.selectedCustomId);
          const next = CUSTOMS[(idx + 1) % CUSTOMS.length];
          if (next) { openCustom(next.id); if (typeof startTTS === 'function') setTimeout(() => startTTS(0), 250); }
        });
        navigator.mediaSession.setActionHandler('previoustrack', () => {
          const idx = CUSTOMS.findIndex(c => c.id === state.selectedCustomId);
          const prev = CUSTOMS[(idx - 1 + CUSTOMS.length) % CUSTOMS.length];
          if (prev) { openCustom(prev.id); if (typeof startTTS === 'function') setTimeout(() => startTTS(0), 250); }
        });
      } catch (_) {}
    }

    function handlePodcastAutoAdvance() {
      if (!state.ttsAutoPlay) return false;
      const curIdx = CUSTOMS.findIndex(c => c.id === state.selectedCustomId);
      if (curIdx < 0) return false;
      const nextCustom = CUSTOMS[(curIdx + 1) % CUSTOMS.length];
      if (!nextCustom) return false;
      showToast(`Podcast: Đang chuyển sang "${nextCustom.title}"`);
      openCustom(nextCustom.id);
      if (typeof startTTS === 'function') {
        setTimeout(() => startTTS(0), 300);
      }
      return true;
    }

  
    // === Đợt 16 (v6.4.1): Thẻ ghi nhớ 3D Flashcard (140 thuật ngữ) & Thử thách hằng ngày ===
    const studyState = {
      mode: 'quiz', // 'quiz' | 'flashcard' | 'daily'
      fcDeck: 'glossary', // 'glossary' | 'proverbs'
      fcKeys: [],
      fcIndex: 0,
      fcFlipped: false,
      fcOnlyUnknown: false,
      fcKnown: (function () {
        try {
          const arr = JSON.parse(localStorage.getItem('nepviet_flashcards_known') || '[]');
          return Array.isArray(arr) ? arr : [];
        } catch (_) { return []; }
      })(),
      fcProverbKnown: (function () {
        try {
          const arr = JSON.parse(localStorage.getItem('nepviet_proverbs_known') || '[]');
          return Array.isArray(arr) ? arr : [];
        } catch (_) { return []; }
      })(),
      dailyData: (function () {
        try {
          return JSON.parse(localStorage.getItem('nepviet_daily_streak') || '{"streak":0,"lastDate":"","lastAnsweredDate":"","lastCorrect":false,"lastPicked":-1}');
        } catch (_) { return { streak: 0, lastDate: '', lastAnsweredDate: '', lastCorrect: false, lastPicked: -1 }; }
      })()
    };

    function saveStudyState() {
      try {
        localStorage.setItem('nepviet_flashcards_known', JSON.stringify(studyState.fcKnown));
        localStorage.setItem('nepviet_proverbs_known', JSON.stringify(studyState.fcProverbKnown));
        localStorage.setItem('nepviet_daily_streak', JSON.stringify(studyState.dailyData));
      } catch (_) {}
    }

    function openProverbsDeckForCustom(customId) {
      studyState.mode = 'flashcard';
      studyState.fcDeck = 'proverbs';
      studyState.fcOnlyUnknown = false;
      studyState.fcKeys = FOLK_PROVERBS.map(p => p.id);
      const startIdx = FOLK_PROVERBS.findIndex(p => p.customId === customId);
      studyState.fcIndex = startIdx >= 0 ? startIdx : 0;
      studyState.fcFlipped = false;
      quizState.open = true;
      quizBackdropEl.classList.add('open');
      renderQuiz();
    }

    function getTodayIsoKey() {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    function getDailyQuestion() {
      const key = getTodayIsoKey();
      let hash = 0;
      for (let i = 0; i < key.length; i++) hash = ((hash << 5) - hash + key.charCodeAt(i)) | 0;
      const idx = Math.abs(hash) % QUIZ_QUESTIONS.length;
      return { key, idx, item: QUIZ_QUESTIONS[idx] };
    }

    function ensureFcDeck() {
      const isProv = studyState.fcDeck === 'proverbs';
      const allKeys = isProv ? FOLK_PROVERBS.map(p => p.id) : Object.keys(GLOSSARY);
      const knownList = isProv ? studyState.fcProverbKnown : studyState.fcKnown;
      const pool = studyState.fcOnlyUnknown
        ? allKeys.filter(k => !knownList.includes(k))
        : allKeys;
      if (pool.length === 0) {
        studyState.fcKeys = [...allKeys];
        studyState.fcOnlyUnknown = false;
      } else {
        if (studyState.fcKeys.length !== pool.length || !studyState.fcKeys.every(k => pool.includes(k))) {
          studyState.fcKeys = [...pool];
          studyState.fcIndex = 0;
        }
      }
      if (studyState.fcIndex >= studyState.fcKeys.length) studyState.fcIndex = 0;
    }

    function buildStudyModeBarHtml() {
      const totalCards = Object.keys(GLOSSARY).length + FOLK_PROVERBS.length;
      const streak = studyState.dailyData.streak || 0;
      return `
        <div class="ios-segmented w-full mb-2">
          <button type="button" data-study-mode="quiz" class="ios-seg-btn ${studyState.mode === 'quiz' ? 'active' : ''}">Trắc nghiệm (${QUIZ_QUESTIONS.length})</button>
          <button type="button" data-study-mode="flashcard" class="ios-seg-btn ${studyState.mode === 'flashcard' ? 'active' : ''}">Thẻ nhớ (${totalCards})</button>
          <button type="button" data-study-mode="daily" class="ios-seg-btn ${studyState.mode === 'daily' ? 'active' : ''}">Hôm nay${streak > 0 ? ' 🔥' + streak : ''}</button>
        </div>
      `;
    }

    function renderFlashcardMode() {
      ensureFcDeck();
      const isProv = studyState.fcDeck === 'proverbs';
      const totalTerms = Object.keys(GLOSSARY).length;
      const totalProverbs = FOLK_PROVERBS.length;
      const totalInDeck = isProv ? totalProverbs : totalTerms;
      const knownList = isProv ? studyState.fcProverbKnown : studyState.fcKnown;
      const knownCount = isProv
        ? knownList.filter(id => FOLK_PROVERBS.some(p => p.id === id)).length
        : knownList.filter(k => GLOSSARY[k]).length;
      const knownPct = totalInDeck ? Math.round((knownCount / totalInDeck) * 100) : 0;
      const activeKey = studyState.fcKeys[studyState.fcIndex] || (isProv ? (FOLK_PROVERBS[0] && FOLK_PROVERBS[0].id) : Object.keys(GLOSSARY)[0]);
      const isKnown = knownList.includes(activeKey);

      let frontHtml = '';
      let backHtml = '';
      if (isProv) {
        const prov = FOLK_PROVERBS.find(p => p.id === activeKey) || FOLK_PROVERBS[0];
        const linkedCustom = prov && CUSTOMS.find(c => c.id === prov.customId);
        frontHtml = `
          <span class="text-[11px] font-semibold uppercase tracking-widest mb-2" style="color: var(--ios-tint);">${escapeHtml((prov && prov.type) || 'Ca dao')} · ${escapeHtml((prov && prov.region) || 'Toàn quốc')}</span>
          <div class="fc-proverb-verse">“${escapeHtml((prov && prov.verse) || '')}”</div>
          <span class="fc-flip-hint"><i data-lucide="rotate-cw" class="w-3.5 h-3.5"></i><span>Chạm để xem ý nghĩa & phong tục</span></span>
        `;
        backHtml = `
          <span class="text-[11px] font-semibold uppercase tracking-widest mb-1.5" style="color: var(--ios-jade);">${escapeHtml(linkedCustom ? linkedCustom.title : 'Ý nghĩa dân gian')}</span>
          <p class="text-[14.5px] leading-relaxed m-0" style="color: var(--ios-label);">${escapeHtml((prov && prov.meaning) || '')}</p>
          ${linkedCustom ? `<div class="mt-3"><button type="button" class="quiz-link-btn" data-quiz-open-custom="${linkedCustom.id}"><i data-lucide="book-open" class="w-3.5 h-3.5"></i><span>Đọc bài: ${escapeHtml(linkedCustom.title)} →</span></button></div>` : ''}
          <span class="fc-flip-hint"><i data-lucide="rotate-cw" class="w-3.5 h-3.5"></i><span>Chạm để quay lại câu ca dao</span></span>
        `;
      } else {
        const entry = GLOSSARY[activeKey];
        const def = typeof entry === 'string' ? entry : ((entry && entry.def) || '');
        const tag = (entry && typeof entry === 'object' && entry.tag) ? entry.tag : 'Thuật ngữ văn hóa Việt';
        frontHtml = `
          <span class="text-[11px] font-semibold uppercase tracking-widest mb-2" style="color: var(--ios-tint);">${escapeHtml(tag)}</span>
          <div class="editorial-serif text-[26px] font-bold leading-snug" style="color: var(--ios-label);">${escapeHtml(activeKey)}</div>
          <span class="fc-flip-hint"><i data-lucide="rotate-cw" class="w-3.5 h-3.5"></i><span>Chạm để xem giải nghĩa</span></span>
        `;
        backHtml = `
          <span class="text-[11px] font-semibold uppercase tracking-widest mb-2" style="color: var(--ios-jade);">${escapeHtml(activeKey)}</span>
          <p class="text-[15px] leading-relaxed m-0" style="color: var(--ios-label);">${escapeHtml(def)}</p>
          <span class="fc-flip-hint"><i data-lucide="rotate-cw" class="w-3.5 h-3.5"></i><span>Chạm để quay lại mặt trước</span></span>
        `;
      }

      quizProgressLabelEl.textContent = `Thẻ ${studyState.fcIndex + 1}/${studyState.fcKeys.length}`;
      quizBodyEl.innerHTML = `
        ${buildStudyModeBarHtml()}
        <div class="fc-deck-switch mb-2" role="tablist" aria-label="Chọn bộ thẻ ghi nhớ">
          <button type="button" data-fc-deck="glossary" class="fc-deck-btn ${!isProv ? 'active' : ''}">Thuật ngữ (${totalTerms})</button>
          <button type="button" data-fc-deck="proverbs" class="fc-deck-btn ${isProv ? 'active' : ''}">Ca dao – Tục ngữ (${totalProverbs})</button>
        </div>
        <div class="space-y-2">
          <div class="flex items-center justify-between gap-2 text-xs">
            <span class="font-semibold whitespace-nowrap tabular-nums" style="color: var(--ios-jade);">${knownCount}/${totalInDeck} đã thuộc</span>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" id="btn-fc-filter-unknown" class="px-2.5 py-1 rounded-full font-medium whitespace-nowrap transition"
                style="background: ${studyState.fcOnlyUnknown ? 'var(--ios-tint)' : 'var(--ios-fill)'}; color: ${studyState.fcOnlyUnknown ? '#fff' : 'var(--ios-label)'};">
                ${studyState.fcOnlyUnknown ? 'Đang lọc' : 'Chưa thuộc'}
              </button>
              <button type="button" id="btn-fc-shuffle" class="px-2.5 py-1 rounded-full font-medium whitespace-nowrap transition" style="background: var(--ios-fill); color: var(--ios-label);">Trộn thẻ</button>
            </div>
          </div>
          <div class="fc-progress-track" aria-hidden="true"><div class="fc-progress-fill" style="width: ${knownPct}%;"></div></div>
        </div>

        <div class="fc-deck-wrap">
          <div class="fc-scene" id="fc-flip-area" role="button" tabindex="0" aria-label="Chạm để lật thẻ ghi nhớ">
            <div class="fc-card ${studyState.fcFlipped ? 'flipped' : ''}">
              <div class="fc-face fc-front">${frontHtml}</div>
              <div class="fc-face fc-back">${backHtml}</div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-2 pt-1">
          <button type="button" id="btn-fc-prev" class="py-2 rounded-xl text-xs font-semibold whitespace-nowrap" style="background: var(--ios-fill); color: var(--ios-label);">← Trước</button>
          <button type="button" id="btn-fc-mark-known" class="py-2 rounded-xl text-xs font-semibold text-white whitespace-nowrap" style="background: ${isKnown ? 'var(--ios-jade)' : 'var(--ios-tint)'};">
            ${isKnown ? 'Đã thuộc ✓' : 'Đánh dấu thuộc'}
          </button>
          <button type="button" id="btn-fc-next" class="py-2 rounded-xl text-xs font-semibold whitespace-nowrap" style="background: var(--ios-fill); color: var(--ios-label);">Sau →</button>
        </div>
        <div class="fc-kbd-hint">
          <span><kbd>Space</kbd>Lật thẻ</span>
          <span><kbd>←</kbd><kbd>→</kbd>Đổi thẻ</span>
          <span><kbd>K</kbd>Đã thuộc</span>
        </div>
      `;
      safeCreateIcons();
    }

    function renderDailyChallengeMode() {
      const { key, item } = getDailyQuestion();
      const dd = studyState.dailyData;
      const alreadyDone = dd.lastAnsweredDate === key;
      const photoObj = item.photoId && CUSTOM_PHOTOS[item.photoId];
      const photoHtml = photoObj
        ? `<div class="rounded-xl overflow-hidden mb-3" style="border: 0.5px solid var(--ios-separator);"><img src="${photoObj.src}" alt="${escapeHtml(photoObj.caption || '')}" class="w-full h-40 object-cover" /></div>`
        : '';

      quizProgressLabelEl.textContent = `Chuỗi ${dd.streak || 0} ngày`;
      quizBodyEl.innerHTML = `
        ${buildStudyModeBarHtml()}
        <div class="ios-group p-4 space-y-3" style="border: 0.5px solid var(--ios-separator);">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[11.5px] font-semibold uppercase tracking-wide" style="color: var(--ios-tint);">Thử thách ngày ${key}</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold" style="background: var(--ios-jade-soft); color: var(--ios-jade);">Chuỗi học: ${dd.streak || 0} ngày</span>
          </div>
          ${photoHtml}
          <div class="editorial-serif text-[17.5px] font-semibold leading-snug" style="color: var(--ios-label);">${escapeHtml(item.q)}</div>
          <div class="space-y-2">
            ${item.options.map((opt, idx) => {
              let style = 'background: var(--ios-fill); color: var(--ios-label); border: 1px solid transparent;';
              if (alreadyDone) {
                if (idx === item.answer) style = 'background: var(--ios-jade-soft); color: var(--ios-jade); border: 1px solid var(--ios-jade); font-weight: 600;';
                else if (idx === dd.lastPicked) style = 'background: rgba(185,28,28,0.12); color: #B91C1C; border: 1px solid #B91C1C;';
              }
              return `<button type="button" data-daily-opt="${idx}" ${alreadyDone ? 'disabled' : ''} class="w-full text-left px-3.5 py-2.5 rounded-xl text-[13.5px] transition" style="${style}">${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}</button>`;
            }).join('')}
          </div>
          ${alreadyDone ? `
            <div class="p-3 rounded-xl text-[13px] leading-relaxed" style="background: var(--ios-fill-secondary); color: var(--ios-label);">
              <strong style="color: ${dd.lastCorrect ? 'var(--ios-jade)' : 'var(--ios-tint)'};">${dd.lastCorrect ? 'Chính xác! Chuỗi ngày học đã được ghi nhận.' : 'Chưa đúng rồi — cùng xem lời giải:'}</strong><br/>
              ${escapeHtml(item.explain)}
              ${(() => {
                const dc = item.customId && CUSTOMS.find(c => c.id === item.customId);
                return dc ? `<div class="mt-2"><button type="button" class="quiz-link-btn" data-quiz-open-custom="${dc.id}"><i data-lucide="book-open" class="w-3.5 h-3.5"></i><span>Đọc bài liên quan: ${escapeHtml(dc.title)} →</span></button></div>` : '';
              })()}
            </div>
          ` : ''}
        </div>
      `;
      safeCreateIcons();
    }

    // Event delegation inside #quiz-body for Study Mode Switcher, Flashcards & Daily Challenge
    quizBodyEl.addEventListener('click', e => {
      const modeBtn = e.target.closest('[data-study-mode]');
      if (modeBtn) {
        studyState.mode = modeBtn.dataset.studyMode;
        studyState.fcFlipped = false;
        renderQuiz();
        return;
      }

      if (studyState.mode === 'flashcard') {
        const deckBtn = e.target.closest('[data-fc-deck]');
        if (deckBtn) {
          const nextDeck = deckBtn.dataset.fcDeck === 'proverbs' ? 'proverbs' : 'glossary';
          if (studyState.fcDeck !== nextDeck) {
            studyState.fcDeck = nextDeck;
            studyState.fcOnlyUnknown = false;
            studyState.fcKeys = [];
            studyState.fcIndex = 0;
            studyState.fcFlipped = false;
            renderFlashcardMode();
          }
          return;
        }
        if (e.target.closest('[data-quiz-open-custom]')) return;
        if (e.target.closest('#fc-flip-area')) {
          studyState.fcFlipped = !studyState.fcFlipped;
          const card = quizBodyEl.querySelector('.fc-card');
          if (card) card.classList.toggle('flipped', studyState.fcFlipped);
          return;
        }
        if (e.target.closest('#btn-fc-next')) {
          studyState.fcIndex = (studyState.fcIndex + 1) % studyState.fcKeys.length;
          studyState.fcFlipped = false;
          renderFlashcardMode();
          return;
        }
        if (e.target.closest('#btn-fc-prev')) {
          studyState.fcIndex = (studyState.fcIndex - 1 + studyState.fcKeys.length) % studyState.fcKeys.length;
          studyState.fcFlipped = false;
          renderFlashcardMode();
          return;
        }
        if (e.target.closest('#btn-fc-mark-known')) {
          const activeKey = studyState.fcKeys[studyState.fcIndex];
          const list = studyState.fcDeck === 'proverbs' ? studyState.fcProverbKnown : studyState.fcKnown;
          const idx = list.indexOf(activeKey);
          if (idx >= 0) list.splice(idx, 1);
          else list.push(activeKey);
          saveStudyState();
          renderFlashcardMode();
          return;
        }
        if (e.target.closest('#btn-fc-shuffle')) {
          for (let i = studyState.fcKeys.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [studyState.fcKeys[i], studyState.fcKeys[j]] = [studyState.fcKeys[j], studyState.fcKeys[i]];
          }
          studyState.fcIndex = 0;
          studyState.fcFlipped = false;
          renderFlashcardMode();
          return;
        }
        if (e.target.closest('#btn-fc-filter-unknown')) {
          studyState.fcOnlyUnknown = !studyState.fcOnlyUnknown;
          studyState.fcIndex = 0;
          studyState.fcFlipped = false;
          renderFlashcardMode();
          return;
        }
      }

      const dailyOpt = e.target.closest('[data-daily-opt]');
      if (dailyOpt && studyState.mode === 'daily') {
        const { key, item } = getDailyQuestion();
        if (studyState.dailyData.lastAnsweredDate === key) return;
        const picked = parseInt(dailyOpt.dataset.dailyOpt, 10);
        const isCorrect = picked === item.answer;
        const prev = studyState.dailyData.lastAnsweredDate;
        const yesterday = new Date(Date.now() - 86400000);
        const yKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
        const nextStreak = prev === yKey ? (studyState.dailyData.streak || 0) + 1 : 1;
        studyState.dailyData = {
          streak: nextStreak,
          lastDate: key,
          lastAnsweredDate: key,
          lastCorrect: isCorrect,
          lastPicked: picked
        };
        saveStudyState();
        renderDailyChallengeMode();
      }
    });

  
    // === v6.4.1: Bộ nhớ đệm âm thanh AI ngoại tuyến (Cache API + SHA-256) & Đa nguồn Neural TTS ===
    const TTS_AUDIO_CACHE_NAME = 'nep-viet-tts-audio-v1';

    async function computeTtsCacheKey(provider, voice, text) {
      const raw = `${provider || 'auto'}|${voice || ''}|${text || ''}`;
      if (window.crypto && window.crypto.subtle) {
        try {
          const buf = new TextEncoder().encode(raw);
          const digest = await window.crypto.subtle.digest('SHA-256', buf);
          const hex = Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
          return `https://tts-local-cache.nepviet/${hex}.mp3`;
        } catch (_) {}
      }
      // Fallback hash when crypto.subtle is unavailable (e.g., non-HTTPS file://)
      let h1 = 0x811c9dc5;
      for (let i = 0; i < raw.length; i++) {
        h1 ^= raw.charCodeAt(i);
        h1 = Math.imul(h1, 0x01000193);
      }
      return `https://tts-local-cache.nepviet/h${(h1 >>> 0).toString(16)}_${raw.length}.mp3`;
    }

    async function getCachedTtsBlob(cacheKey) {
      if (!('caches' in window)) return null;
      try {
        const cache = await caches.open(TTS_AUDIO_CACHE_NAME);
        const hit = await cache.match(cacheKey);
        if (!hit) return null;
        const blob = await hit.blob();
        return blob && blob.size >= 200 ? blob : null;
      } catch (_) {
        return null;
      }
    }

    async function putCachedTtsBlob(cacheKey, blob) {
      if (!('caches' in window) || !blob || blob.size < 200) return;
      try {
        const cache = await caches.open(TTS_AUDIO_CACHE_NAME);
        await cache.put(cacheKey, new Response(blob, {
          status: 200,
          headers: { 'Content-Type': blob.type || 'audio/mpeg' }
        }));
        refreshTtsCacheCounter();
      } catch (_) {}
    }

    async function refreshTtsCacheCounter() {
      const statusEl = document.getElementById('tts-cache-status');
      if (!statusEl || !('caches' in window)) return;
      try {
        const cache = await caches.open(TTS_AUDIO_CACHE_NAME);
        const keys = await cache.keys();
        statusEl.textContent = `Bộ nhớ âm thanh ngoại tuyến: ${keys.length} đoạn`;
      } catch (_) {}
    }

    async function prefetchCurrentArticleOffline() {
      const btn = document.getElementById('btn-tts-save-offline');
      const custom = CUSTOMS.find(c => c.id === state.selectedCustomId);
      if (!custom) return;
      const chunks = buildSpeechChunks(custom);
      if (!chunks.length) return;
      if (btn) btn.disabled = true;
      let saved = 0;
      let failed = 0;
      for (let i = 0; i < chunks.length; i++) {
        if (btn) btn.innerHTML = `<i data-lucide="loader-2" class="w-3 h-3 animate-spin"></i><span>${i + 1}/${chunks.length}</span>`;
        try {
          const url = await fetchVieneuAudioUrl(chunks[i]);
          try { URL.revokeObjectURL(url); } catch (_) {}
          saved += 1;
        } catch (_) {
          failed += 1;
          if (failed >= 2) break;
        }
      }
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = '<i data-lucide="cloud-download" class="w-3 h-3"></i><span>Lưu offline</span>';
        safeCreateIcons();
      }
      refreshTtsCacheCounter();
      if (saved === chunks.length) {
        showToast(`Đã lưu đủ ${saved} đoạn âm thanh AI để nghe ngoại tuyến!`);
      } else if (saved > 0) {
        showToast(`Đã lưu ${saved}/${chunks.length} đoạn âm thanh (tạm dừng do giới hạn mạng)`);
      } else {
        showToast('Chưa kết nối được Worker TTS để tải âm thanh ngoại tuyến');
      }
    }

    const ttsProviderSelectEl = document.getElementById('tts-provider-select');
    if (state.vieneuVoice === 'vi-VN-HoaiMyNeural') state.vieneuVoice = 'vi-VN-Chirp3-HD-Achernar';
    if (state.vieneuVoice === 'vi-VN-NamMinhNeural') state.vieneuVoice = 'vi-VN-Chirp3-HD-Achird';
    if (state.ttsProvider === 'azure') state.ttsProvider = 'google-chirp3';
    if (ttsProviderSelectEl) {
      ttsProviderSelectEl.value = state.ttsProvider || 'auto';
      ttsProviderSelectEl.addEventListener('change', () => {
        state.ttsProvider = ttsProviderSelectEl.value;
        try { localStorage.setItem('nepviet_tts_provider', state.ttsProvider); } catch (_) {}
        clearPrefetchCache();
        showToast('Đã chọn nguồn giọng AI: ' + ttsProviderSelectEl.options[ttsProviderSelectEl.selectedIndex].text);
      });
    }

    const btnClearTtsCache = document.getElementById('btn-clear-tts-cache');
    if (btnClearTtsCache) {
      btnClearTtsCache.addEventListener('click', async () => {
        if ('caches' in window) {
          try { await caches.delete(TTS_AUDIO_CACHE_NAME); } catch (_) {}
        }
        refreshTtsCacheCounter();
        showToast('Đã xóa bộ nhớ đệm âm thanh ngoại tuyến');
      });
    }

    const btnTtsSaveOffline = document.getElementById('btn-tts-save-offline');
    if (btnTtsSaveOffline) {
      btnTtsSaveOffline.addEventListener('click', prefetchCurrentArticleOffline);
    }

    refreshTtsCacheCounter();

  
    // =========================================================================
    // ĐỢT C (v13.5.0): CHUYÊN MỤC MÂM CỖ & LỄ VẬT 3 MIỀN + CHECKLIST CHUẨN BỊ
    // =========================================================================
    const FEAST_GUIDES = [
      {
        id: 'tet-nguyen-dan',
        title: 'Mâm cỗ Tết',
        fullTitle: 'Mâm cỗ Tết Nguyên Đán truyền thống 3 miền',
        timing: 'Chiều 30 (Tất niên) & Sáng mùng 1 Tết',
        customId: 'tet-nguyen-dan',
        intro: 'Mâm cỗ Tết phản ánh sản vật địa phương và triết lý âm dương ngũ hành trong ẩm thực cổ truyền: Bắc cầu kỳ chuẩn mực (4 bát 4 đĩa), Trung tinh tế mặn mà, Nam phóng khoáng ngọt thanh.',
        regions: {
          bac: {
            label: 'Miền Bắc',
            tag: '4 bát · 4 đĩa (hoặc 6 bát 6 đĩa)',
            dishes: ['Bánh chưng xanh & dưa hành muối', 'Gà trống luộc lá chanh, xôi gấc đỏ', 'Giò lụa, giò thủ (giò xào), nem rán', 'Canh măng khô chân giò, canh bóng thả, miến nấu lòng gà, thịt đông'],
            meaning: 'Biểu trưng cho bốn mùa xuân – hạ – thu – đông và sự đủ đầy, chuẩn mực gia phong đất Bắc.'
          },
          trung: {
            label: 'Miền Trung',
            tag: 'Tinh tế · Đậm đà · Gìn giữ lâu',
            dishes: ['Bánh tét (hoặc bánh chưng), dưa món củ kiệu', 'Thịt heo ngâm nước mắm, nem chua, tré Huế', 'Gà bóp rau răm, chả bò, tôm chua thịt luộc', 'Canh khổ qua hoặc canh măng khô ninh xương'],
            meaning: 'Đề cao sự chắt chiu, hài hòa ngũ vị chua – cay – mặn – ngọt và tính thanh lịch cung đình.'
          },
          nam: {
            label: 'Miền Nam',
            tag: 'Phóng khoáng · Cầu bình an',
            dishes: ['Bánh tét nhân đậu thịt / chuối, củ kiệu tôm khô', 'Thịt kho hột vịt (thịt kho tàu nước dừa)', 'Canh khổ qua nhồi thịt, lạp xưởng, chả giò', 'Gỏi ngó sen tôm thịt, dưa giá hẹ'],
            meaning: 'Món thịt kho vuông – trứng tròn tượng trưng trời đất hòa hợp; canh khổ qua gửi ước mong "khổ qua, phúc tới".'
          }
        },
        taboos: [
          'Tránh bày đồ ăn sống, đồ đã dùng dở hoặc bát đũa sứt mẻ lên bàn thờ gia tiên.',
          'Không cần nấu quá nhiều gây lãng phí; cỗ vừa sức gia đình, nóng sốt và sạch sẽ mới là trọng lễ.'
        ],
        checklist: {
          bac: ['Bánh chưng xanh & dưa hành', 'Gà trống ta luộc & lá chanh', 'Gạo nếp, gấc tươi nấu xôi', 'Giò lụa, giò xào & nem rán', 'Măng khô, miến dong, mộc nhĩ, nấm hương', 'Hương thơm, trầu cau, rượu trắng, trà sen'],
          trung: ['Bánh tét & hũ dưa món củ kiệu', 'Thịt ba rọi ngâm mắm nhĩ', 'Nem chua, tré & chả bò', 'Gà luộc xé phay rau răm', 'Măng khô hoặc khổ qua nấu canh', 'Hương hoa cúc vàng, trầu cau têm sẵn'],
          nam: ['Bánh tét & củ kiệu tôm khô', 'Thịt ba rọi, trứng vịt & nước dừa xiêm', 'Khổ qua tươi & thịt băm nhồi canh', 'Lạp xưởng, chả lụa, dưa giá', 'Hoa mai vàng / hoa vạn thọ tươi', 'Nhang trầm, trà nóng, rượu gạo']
        }
      },
      {
        id: 'ngu-qua-tet',
        title: 'Mâm Ngũ quả',
        fullTitle: 'Mâm Ngũ quả ngày Tết 3 miền',
        timing: 'Bày trước giao thừa 30 Tết',
        customId: 'tet-nguyen-dan',
        intro: 'Năm loại quả tượng trưng cho Ngũ hành (Kim – Mộc – Thủy – Hỏa – Thổ) và năm điều phúc (Phú – Quý – Thọ – Khang – Ninh), biến hóa linh hoạt theo khí hậu và ngữ âm từng miền.',
        regions: {
          bac: {
            label: 'Miền Bắc',
            tag: 'Ngũ hành hài hòa sắc màu',
            dishes: ['Nải chuối xanh (Hành Mộc — nâng đỡ)', 'Quả bưởi vàng hoặc phật thủ (Hành Thổ — trung tâm)', 'Quả hồng đỏ / ớt / quýt (Hành Hỏa)', 'Quả đào / lê trắng (Hành Kim)', 'Quả mận hoặc nho đen (Hành Thủy)'],
            meaning: 'Nải chuối xanh xòe như bàn tay che chở bao bọc quả bưởi ở giữa, cầu sum vầy và che chở của tổ tiên.'
          },
          trung: {
            label: 'Miền Trung',
            tag: 'Thành tâm · Mộc mạc theo mùa',
            dishes: ['Thanh long, chuối, mãng cầu, dứa (thơm)', 'Cam, quýt, dưa hấu ruột đỏ', 'Không quá câu nệ âm đọc, chọn quả tươi đẹp nhất của vùng đất miền Trung'],
            meaning: 'Thể hiện tấm lòng chân chất, kính dâng những sản vật tinh túy nhất mà đất trời ban tặng.'
          },
          nam: {
            label: 'Miền Nam',
            tag: 'Cầu – Sung – Dừa – Đủ – Xoài',
            dishes: ['Mãng cầu (Cầu)', 'Trái dừa xiêm (Vừa)', 'Đu đủ (Đủ)', 'Xoài cát (Xài)', 'Trái sung (Sung túc) kèm cặp dưa hấu đỏ'],
            meaning: 'Đọc chệch theo phương ngữ Nam Bộ thành lời chúc "Cầu sung vừa đủ xài", mong năm mới no ấm.'
          }
        },
        taboos: [
          'Chọn quả còn tươi cuống, hơi ương để giữ đẹp suốt 3 ngày Tết; lau sạch bằng khăn ẩm thay vì rửa nước lã dễ úng.',
          'Miền Nam thường tránh chuối ("chúi"), cam ("cam chịu"), lê ("lê lết") theo âm đọc — đây là nét thú vị ngôn ngữ vùng miền, không phải điều cấm kỵ cứng nhắc.'
        ],
        checklist: {
          bac: ['1 nải chuối xanh quả đều, số lẻ', '1 quả bưởi vàng hoặc phật thủ thơm', 'Quýt / cam tươi còn lá', 'Táo đỏ / hồng chín tới', 'Khăn sạch lau khô vỏ quả'],
          trung: ['Thanh long đỏ tươi tai xanh', 'Dưa hấu tròn hoặc dứa (thơm)', 'Cam, quýt, mãng cầu tươi', 'Đĩa mâm bồng sạch bày bàn thờ'],
          nam: ['Mãng cầu xiêm / na', 'Dừa xiêm gọt gọn đẹp', 'Đu đủ mỏ vịt ương', 'Xoài cát vàng & chùm sung tươi', 'Cặp dưa hấu tròn chưng hai bên']
        }
      },
      {
        id: 'gia-tien-ngay-gio',
        title: 'Cỗ Giỗ & Gia tiên',
        fullTitle: 'Mâm cúng Gia tiên & Ngày Giỗ (Tiên thường – Chính kỵ)',
        timing: 'Chiều hôm trước (Tiên thường) & Đúng ngày mất (Chính kỵ)',
        customId: 'tho-cung-to-tien',
        intro: 'Cỗ giỗ cốt ở lòng hiếu kính và sự sum họp con cháu. Nét nhân văn nhất của tục cúng giỗ Việt là luôn kèm những món sinh thời ông bà yêu thích.',
        regions: {
          bac: {
            label: 'Miền Bắc',
            tag: 'Trang trọng · Đủ món nước – món khô',
            dishes: ['Xôi đỗ xanh hoặc xôi gấc, gà trống luộc', 'Nem rán, giò lụa, thịt đông hoặc thịt kho', 'Canh măng miến hoặc canh mọc nấm hương', 'Đĩa nộm/xào thập cẩm, cơm trắng và chén nước mắm cốt'],
            meaning: 'Tái hiện bữa cơm gia đình trang trọng mời tiên tổ về thụ hưởng cùng con cháu.'
          },
          trung: {
            label: 'Miền Trung',
            tag: 'Đậm vị quê · Bánh lá cổ truyền',
            dishes: ['Bánh ít lá gai, bánh chưng hoặc xôi đậu', 'Thịt heo luộc chấm mắm nêm / tôm chua', 'Ram cuốn, chả lụa, cá kho tộ đậm đà', 'Canh chua cá lóc hoặc canh mít non'],
            meaning: 'Gìn giữ hương vị quê nhà mộc mạc, đậm nghĩa tình họ tộc.'
          },
          nam: {
            label: 'Miền Nam',
            tag: 'Đầm ấm · Tứ món truyền thống',
            dishes: ['Thịt kho tàu hoặc cá lóc nướng trui', 'Gỏi ngó sen / gỏi gà xé phay, chả giò', 'Canh chua cá hoặc canh khổ qua hầm', 'Bánh tét, bánh ít trần và chè trôi nước'],
            meaning: 'Đủ 4 nhóm món "hầm – xào – kho – gỏi", thể hiện sự hào sảng và hiếu khách Nam Bộ.'
          }
        },
        taboos: [
          'Đặt bát cơm úp đũa ngay ngắn, nước chấm tinh sạch; không nếm thử đồ ăn trước khi dâng cúng.',
          'Ưu tiên các món thanh đạm, có thể làm cỗ chay hoàn toàn nếu gia đình hoặc người đã khuất theo nếp ăn chay.'
        ],
        checklist: {
          bac: ['Gà luộc & xôi đỗ xanh/gấc', 'Giò lụa & nem rán', 'Canh măng miến & món xào', 'Cơm trắng, chén nước mắm nguyên chất', 'Hoa cúc vàng/trắng, trầu cau, trà rượu'],
          trung: ['Bánh ít lá gai / xôi đậu', 'Thịt luộc & mắm nêm/tôm chua', 'Ram cuốn, cá kho & canh nóng', 'Trầu cau têm, hoa tươi, hương trầm'],
          nam: ['Thịt kho / cá kho tộ', 'Gỏi ngó sen & chả giò', 'Canh hầm & cơm trắng', 'Bánh ít / chè tráng miệng', 'Trà nóng, hoa tươi, nhang thơm']
        }
      },
      {
        id: 'day-thang-thoi-noi',
        title: 'Đầy tháng – Thôi nôi',
        fullTitle: 'Mâm cúng Đầy tháng & Thôi nôi (Tạ ơn 12 Bà Mụ)',
        timing: 'Đủ 1 tháng (Đầy tháng) & Đủ 1 năm âm lịch (Thôi nôi)',
        customId: 'sinh-con-day-thang-thoi-noi',
        intro: 'Nghi lễ tạ ơn 12 Bà Mụ (Thập nhị Mụ bà) và Đức Ông đã che chở mẹ tròn con vuông, đồng thời làm lễ "khai hoa" (bắt miếng) chúc phúc cho bé.',
        regions: {
          bac: {
            label: 'Miền Bắc',
            tag: '12 lễ nhỏ + 1 lễ lớn đồng bộ',
            dishes: ['12 đĩa xôi nhỏ + 1 đĩa xôi lớn (xôi vò hoặc xôi gấc)', '12 chén chè hoa cau / chè đậu xanh + 1 tô lớn', '1 con gà luộc chéo cánh (cúng Đức Ông)', '12 miếng trầu têm cánh phượng + 1 quả cau nguyên'],
            meaning: 'Con số 12 tương ứng 12 Bà Mụ chăm lo từng phần hình hài và nết ăn ngủ của trẻ.'
          },
          trung: {
            label: 'Miền Trung',
            tag: 'Gọn gàng · Trọng lễ khai hoa',
            dishes: ['12 chén chè đậu xanh / chè kê + 1 tô lớn', '12 đĩa xôi nhỏ + 1 đĩa xôi lớn', 'Gà luộc nguyên con, mâm ngũ quả và hoa cát tường', 'Bộ đồ chơi / vật dụng tượng trưng (dịp Thôi nôi)'],
            meaning: 'Cầu cho bé cứng cáp, sáng dạ và gửi gắm lời chúc tốt lành từ ông bà nội ngoại.'
          },
          nam: {
            label: 'Miền Nam',
            tag: 'Phân biệt chè bé trai / bé gái',
            dishes: ['Bé trai: 12 chén chè đậu trắng + 1 tô lớn', 'Bé gái: 12 chén chè trôi nước + 1 tô lớn', '12 đĩa xôi gấc/xôi vò nhỏ + 1 đĩa lớn, gà luộc hoặc vịt luộc', 'Mâm "bốc đồ chọn nghề" (bút, sách, gương, lược, xôi...) khi Thôi nôi'],
            meaning: 'Chè trôi nước chúc bé gái duyên dáng tròn đầy; chè đậu trắng chúc bé trai đỗ đạt, vững vàng.'
          }
        },
        taboos: [
          'Tính ngày cúng theo tục "gái lùi hai, trai lùi một" (âm lịch) hoặc đúng ngày sinh dương lịch tùy thuận tiện gia đình hiện đại.',
          'Không đốt quá nhiều giấy tiền vàng mã trong phòng kín có trẻ sơ sinh để tránh khói ảnh hưởng hô hấp của bé.'
        ],
        checklist: {
          bac: ['12 đĩa xôi nhỏ + 1 đĩa xôi lớn', '12 chén chè hoa cau + 1 tô lớn', '1 gà trống luộc chéo cánh', '12 miếng trầu têm cánh phượng', 'Hoa tươi, ngũ quả, 13 cây nến nhỏ'],
          trung: ['12 đĩa xôi + 12 chén chè + 1 bộ lớn', '1 con gà luộc nguyên con', 'Hoa tươi, trái cây ngũ quả', 'Mâm vật dụng bốc thử (nếu là Thôi nôi)'],
          nam: ['12 chén chè (đậu trắng/trôi nước) + 1 tô lớn', '12 đĩa xôi nhỏ + 1 đĩa lớn', 'Gà luộc chéo cánh & mâm ngũ quả', 'Trầu têm cánh phượng, hoa cát tường', 'Mâm đồ chọn nghề (nếu là Thôi nôi)']
        }
      },
      {
        id: 'ram-thang-bay',
        title: 'Rằm tháng Bảy',
        fullTitle: 'Mâm cúng Rằm tháng Bảy (Lễ Vu Lan & Xá tội vong nhân)',
        timing: 'Từ mùng 2 đến chính Rằm 15/7 âm lịch',
        customId: 'le-vu-lan-ram-thang-bay',
        intro: 'Dịp lễ kết hợp hài hòa hai tầng ý nghĩa: tri ân cha mẹ, tổ tiên (lễ Vu Lan báo hiếu trong nhà) và lòng từ bi sẻ chia với chúng sinh không nơi nương tựa (lễ thí thực ngoài trời).',
        regions: {
          bac: {
            label: 'Miền Bắc',
            tag: '3 mâm rõ rệt: Phật · Gia tiên · Chúng sinh',
            dishes: ['Mâm cúng Phật (chay): xôi trắng, chè sen, canh nấm, rau củ xào', 'Mâm Gia tiên (chay hoặc mặn): gà luộc, xôi, nem, canh măng', 'Mâm ngoài trời: cháo hoa loãng, bỏng ngô, khoai luộc, muối gạo'],
            meaning: 'Phân tách rõ không gian thờ tự trong nhà và lòng bố thí bên ngoài sân.'
          },
          trung: {
            label: 'Miền Trung',
            tag: 'Ưu tiên cỗ chay thanh tịnh',
            dishes: ['Các món chay Huế tinh tế: mít trộn chay, nem rán chay, canh nấm', 'Bánh nậm chay, bánh lọc chay, chè hạt sen', 'Cháo loãng, mía chặt khúc, bánh tráng cúng ngoài sân'],
            meaning: 'Đề cao tinh thần thanh tịnh mùa Vu Lan báo hiếu và hạn chế sát sinh.'
          },
          nam: {
            label: 'Miền Nam',
            tag: 'Bình dị · Sẻ chia cộng đồng',
            dishes: ['Mâm chay gia tiên: tàu hũ ky kho nấm, gỏi ngó sen chay, canh kiểm', 'Mâm cúng ngoài trời: cháo trắng loãng, muối gạo, mía, khoai lang luộc, bánh kẹo'],
            meaning: 'Nhấn mạnh tinh thần "lá lành đùm lá rách", nhiều gia đình kết hợp phát quà thiện nguyện.'
          }
        },
        taboos: [
          'Mâm cúng chúng sinh (cô hồn) luôn đặt ngoài sân hoặc trước cửa, không đặt lên bàn thờ gia tiên trong nhà.',
          'Khuyến khích cúng chay thanh tịnh và hạn chế tối đa đốt vàng mã cồng kềnh gây ô nhiễm.'
        ],
        checklist: {
          bac: ['Hoa sen / hoa cúc vàng & ngũ quả', 'Mâm chay cúng Phật (xôi, chè, canh nấm)', 'Mâm cúng Gia tiên (chay hoặc mặn)', 'Cháo hoa loãng, bỏng ngô, muối gạo (cúng ngoài sân)'],
          trung: ['Mâm cơm chay thanh đạm (mít trộn, canh nấm)', 'Chè hạt sen & hoa tươi', 'Cháo trắng, mía chặt khúc, muối gạo ngoài trời'],
          nam: ['Mâm chay gia tiên (canh kiểm, đồ kho chay)', 'Cháo trắng loãng, khoai lang, mía, bánh kẹo', 'Hoa tươi, trái cây, nhang thơm']
        }
      },
{
      "id": "ong-tao",
      "title": "Ông Công Ông Táo",
      "fullTitle": "Mâm cúng tiễn Ông Công Ông Táo 3 miền (23 tháng Chạp)",
      "timing": "Trước 12 giờ trưa ngày 23 tháng Chạp Âm lịch",
      "customId": "ong-cong-ong-tao",
      "intro": "Lễ tiễn Táo Quân về trời mang ý nghĩa tổng kết một năm giữ lửa gia đình. Dù mặn hay chay, điểm chung cả ba miền là sự ấm cúng, tươm tất và tránh phóng sinh gây ô nhiễm nguồn nước.",
      "regions": {
            "bac": {
                  "label": "Miền Bắc",
                  "tag": "Cá chép sống · Mũ hia · Xôi gấc",
                  "dishes": [
                        "3 con cá chép sống (phóng sinh sau lễ)",
                        "Gà trống luộc ngậm hoa hồng hoặc chân giò luộc",
                        "Xôi gấc đỏ, giò lụa, nem rán, canh mọc nấm hương",
                        "Trầu cau, rượu trắng, hoa cúc, mũ áo Táo Quân tượng trưng"
                  ],
                  "meaning": "Cá chép đỏ tượng trưng phương tiện vượt Vũ Môn đưa Táo Quân về chầu Ngọc Hoàng."
            },
            "trung": {
                  "label": "Miền Trung",
                  "tag": "Ngựa giấy yên cương · Chè trôi · Cá thu/cá ngừ",
                  "dishes": [
                        "Ngựa giấy có yên cương (hoặc cá chép giấy)",
                        "Mâm cơm mặn với thịt luộc, cá kho/rán, rau xào",
                        "Xôi đậu, chè ngọt, trầu cau têm cánh phượng",
                        "Hoa tươi, ngũ quả, nhang đèn đặt gọn tại bàn thờ"
                  ],
                  "meaning": "Người miền Trung chuộng ngựa giấy tượng trưng cho hành trình hanh thông, dâng lễ trang trọng."
            },
            "nam": {
                  "label": "Miền Nam",
                  "tag": "Cò bay ngựa chạy · Kẹo thèo lèo · Gọn nhẹ",
                  "dishes": [
                        "Đĩa kẹo mè xửng / thèo lèo (đậu phộng rang đường)",
                        "Chè trôi nước hoặc xôi chè ngọt",
                        "Bộ giấy 'cò bay ngựa chạy' tượng trưng",
                        "Trái cây tươi, trà nóng, trầu cau, bình hoa vạn thọ"
                  ],
                  "meaning": "Dâng kẹo ngọt với ước mong Táo Quân tấu trình những điều êm đẹp, hòa thuận của gia đình."
            }
      },
      "taboos": [
            "Không thả túi nilon, tro hương hay vàng mã xuống sông hồ khi phóng sinh cá chép.",
            "Cúng xong trước giờ Ngọ (12h trưa) ngày 23 tháng Chạp; không cần đốt quá nhiều vàng mã gây khói bụi."
      ],
      "checklist": {
            "bac": [
                  "3 con cá chép đỏ khỏe mạnh",
                  "Gà luộc / giò lụa / xôi gấc",
                  "Trầu cau, hoa cúc, trái cây tươi",
                  "Rượu trắng, trà sen, hương thơm"
            ],
            "trung": [
                  "Mâm cơm mặn hoặc xôi chè ngọt",
                  "Hoa cúc vàng, trái cây tươi",
                  "Trầu cau, rượu trà, hương đèn",
                  "Giấy lễ tượng trưng gọn nhẹ"
            ],
            "nam": [
                  "Đĩa kẹo thèo lèo (kẹo đậu phộng, mè)",
                  "Chè trôi nước hoặc xôi đậu",
                  "Hoa vạn thọ, trái cây tươi, trà nóng",
                  "Nhang trầm, đèn cầy, trầu cau"
            ]
      }
},
{
      "id": "giao-thua",
      "title": "Cúng Giao thừa",
      "fullTitle": "Mâm cúng Giao thừa Ngoài trời & Trong nhà 3 miền",
      "timing": "Giờ Tý (23h–1h) đêm 30 (hoặc 29) tháng Chạp",
      "customId": "tet-nguyen-dan",
      "intro": "Lễ Trừ Tịch (Giao thừa) gồm lễ ngoài trời tiễn quan Hành Khiển năm cũ – đón quan năm mới và lễ trong nhà kính cáo Thổ Công, Gia tiên thời khắc chuyển giao đất trời.",
      "regions": {
            "bac": {
                  "label": "Miền Bắc",
                  "tag": "Gà trống hoa · Xôi gấc · Bánh chưng",
                  "dishes": [
                        "Gà trống tơ luộc (mào cờ, chân vàng) đặt mâm ngoài trời",
                        "Bánh chưng xanh bóc sẵn, đĩa xôi gấc đỏ, giò lụa",
                        "Mũ cánh chuồn tượng trưng quan Hành Khiển",
                        "Rượu trắng, trà nóng, trầu cau, đĩa muối gạo"
                  ],
                  "meaning": "Tiếng gà gáy gọi bình minh đầu năm mới, xua tan điều cũ và đón sinh khí cát tường."
            },
            "trung": {
                  "label": "Miền Trung",
                  "tag": "Thủ lợn / Gà luộc · Bánh tét · Mứt gừng",
                  "dishes": [
                        "Gà luộc hoặc thủ lợn luộc chín, bánh tét cắt khoanh",
                        "Mứt gừng cay ấm, hạt dưa, trà Huế nóng",
                        "Mâm ngũ quả, hoa cúc vàng, trầu cau",
                        "Chén muối gạo và 3 chung rượu nhỏ"
                  ],
                  "meaning": "Hài hòa giữa lễ tiễn năm cũ ngoài sân và nén hương trầm ấm áp mời ông bà về đón Tết."
            },
            "nam": {
                  "label": "Miền Nam",
                  "tag": "Thịt kho · Bánh tét · Trái dừa tươi",
                  "dishes": [
                        "Gà luộc (hoặc đầu heo/thịt luộc) đặt bàn ngoài sân",
                        "Bánh tét, củ kiệu, mâm ngũ quả cầu – dừa – đủ – xài",
                        "Trái dừa tươi chặt sẵn, đĩa mứt dừa, trà nóng",
                        "Bình hoa mai / vạn thọ, cặp đèn cầy đỏ, muối gạo"
                  ],
                  "meaning": "Mời thần linh và tổ tiên chứng giám thời khắc năm mới tròn đầy, mát lành như nước dừa xiêm."
            }
      },
      "taboos": [
            "Đặt mâm cúng ngoài trời ở nơi sạch sẽ, vững chắc (sân, ban công), tránh nơi ẩm thấp hoặc chắn lối đi.",
            "Cẩn trọng an toàn lửa nến, hương thơm trong đêm khuya; không rải muối gạo gây trơn trượt hành lang chung cư."
      ],
      "checklist": {
            "bac": [
                  "Gà trống luộc & xôi gấc đỏ",
                  "Bánh chưng, giò lụa",
                  "Trầu cau, rượu trắng, trà sen",
                  "Đĩa muối gạo, hoa tươi, đèn nến"
            ],
            "trung": [
                  "Gà luộc / thịt luộc & bánh tét",
                  "Mứt gừng, trà nóng, rượu gạo",
                  "Hoa cúc vàng, trái cây ngũ quả",
                  "Trầu cau, hương trầm, muối gạo"
            ],
            "nam": [
                  "Gà luộc & bánh tét",
                  "Trái dừa tươi, mứt Tết, ngũ quả",
                  "Hoa mai / vạn thọ, cặp đèn cầy",
                  "Trà nóng, rượu, trầu cau, muối gạo"
            ]
      }
},
{
      "id": "cuoi-hoi",
      "title": "Tráp Ăn hỏi",
      "fullTitle": "Tráp Ăn hỏi & Mâm lễ Cưới hỏi truyền thống 3 miền",
      "timing": "Ngày lành lễ Đính hôn (Ăn hỏi) & Vu quy – Tân hôn",
      "customId": "cuoi-hoi-truyen-thong",
      "intro": "Sính lễ ăn hỏi là sự gửi gắm lòng trân trọng của nhà trai dành cho công ơn sinh thành của nhà gái. Miền Bắc chuộng số tráp lẻ (5–7–9), miền Nam chuộng số chẵn (6–8) tượng trưng có đôi có cặp.",
      "regions": {
            "bac": {
                  "label": "Miền Bắc",
                  "tag": "Số tráp lẻ (5, 7, 9) · Bánh cốm – Phu thê",
                  "dishes": [
                        "Tráp trầu cau tươi (buồng cau xanh đẹp, lá trầu)",
                        "Tráp rượu – thuốc lá & tráp chè Thái Nguyên – mứt hạt sen",
                        "Tráp bánh cốm (Hàng Than) & tráp bánh phu thê (Đình Bảng)",
                        "Tráp lợn sữa quay (hoặc xôi gấc đỗ xanh) & tráp hoa quả rồng phượng"
                  ],
                  "meaning": "Số tráp lẻ nhưng lễ vật bên trong luôn xếp đôi chẵn, gửi gắm mong ước sinh sôi phát triển."
            },
            "trung": {
                  "label": "Miền Trung",
                  "tag": "Gọn gàng chuẩn mực · Cặp đèn long phụng",
                  "dishes": [
                        "Mâm trầu cau têm cánh phượng & cặp đèn cầy long phụng",
                        "Mâm trà rượu truyền thống & bánh phu thê / bánh in",
                        "Mâm nem chả, xôi gấc hoặc heo quay nhỏ",
                        "Mâm ngũ quả tươi & lễ đen (tiền nạp tài) đặt trang trọng"
                  ],
                  "meaning": "Coi trọng lễ nghĩa chân thành, giản dị mà tươm tất, đặc biệt không thể thiếu cặp nến long phụng."
            },
            "nam": {
                  "label": "Miền Nam",
                  "tag": "Số mâm chẵn (6, 8) · Bánh kem – Đôi đèn lớn",
                  "dishes": [
                        "Mâm trầu cau & mâm trà rượu + cặp đèn cầy lớn",
                        "Mâm bánh phu thê / bánh pía & mâm xôi gấc hình tim",
                        "Mâm trái cây ngũ quả kết đẹp & mâm heo quay / gà luộc",
                        "Khay rượu trầu mở lời và hộp nữ trang sính lễ"
                  ],
                  "meaning": "Số mâm chẵn tượng trưng song hỷ lâm môn, đôi lứa xứng đôi hòa hợp trọn đời."
            }
      },
      "taboos": [
            "Tránh dùng hoa héo, trái cây dập nát hoặc chọn số lượng lễ vật bên trong tráp lẻ loi không cân xứng.",
            "Hai họ nên thống nhất trước số lượng tráp và phong tục lại quả để buổi lễ diễn ra vui vẻ, nhẹ nhàng."
      ],
      "checklist": {
            "bac": [
                  "Buồng cau tươi & lá trầu xanh",
                  "Bánh cốm & bánh phu thê",
                  "Chè sen, rượu vang/rượu nếp, mứt sen",
                  "Xôi gấc, hoa quả tươi & lễ nạp tài"
            ],
            "trung": [
                  "Trầu cau & cặp đèn cầy long phụng",
                  "Trà, rượu & bánh phu thê",
                  "Nem chả / xôi gấc & trái cây tươi",
                  "Phong bì lễ nạp tài trang trọng"
            ],
            "nam": [
                  "Trầu cau & cặp đèn cầy lớn",
                  "Trà rượu & bánh phu thê / bánh kem",
                  "Xôi gấc, gà luộc / heo quay",
                  "Mâm trái cây tươi & sính lễ nữ trang"
            ]
      }
},
{
      "id": "dong-tho-nhap-trach",
      "title": "Động thổ – Nhập trạch",
      "fullTitle": "Mâm cúng Động thổ & Nhập trạch (Về nhà mới) 3 miền",
      "timing": "Giờ hoàng đạo ngày khởi công hoặc ngày dọn vào nhà mới",
      "customId": "dong-tho-nhap-trach",
      "intro": "Nghi lễ kính cáo Thổ Công, Long Mạch khi dựng nhà và rước gia tiên vào tổ ấm mới, cầu cho công trình bình an và gia đạo an cư lạc nghiệp.",
      "regions": {
            "bac": {
                  "label": "Miền Bắc",
                  "tag": "Bộ tam sên · Gà luộc · Xôi đỗ xanh",
                  "dishes": [
                        "Gà trống luộc nguyên con, đĩa xôi đỗ xanh hoặc xôi gấc",
                        "Bộ tam sên (thịt luộc, trứng luộc, tôm/cua luộc) khi động thổ",
                        "Mâm ngũ quả, hoa cúc/hoa hồng đỏ, trầu cau 3 lá 3 quả",
                        "Đĩa muối gạo, 3 chén nước, 3 chén rượu, ấm trà nóng mới pha"
                  ],
                  "meaning": "Đun ấm nước sôi và bật bếp lửa đầu tiên khi nhập trạch tượng trưng cho sinh khí ấm áp lan tỏa."
            },
            "trung": {
                  "label": "Miền Trung",
                  "tag": "Xôi gà · Chè đậu · Trà rượu trang nghiêm",
                  "dishes": [
                        "Gà luộc, đĩa xôi trắng/xôi gấc, bát chè đậu xanh",
                        "Mâm ngũ quả, bình hoa tươi, trầu cau têm sẵn",
                        "Đĩa muối gạo, rượu trắng, trà nóng, 3 chén nước sạch",
                        "Bếp than hoặc bếp mới bật lửa nấu nước pha trà dâng lễ"
                  ],
                  "meaning": "Giữ nếp lễ nghi cẩn trọng, mong mảnh đất hiền hòa che chở cho gia đình nhiều thế hệ."
            },
            "nam": {
                  "label": "Miền Nam",
                  "tag": "Heo quay / Gà luộc · 3 hũ Muối – Gạo – Nước",
                  "dishes": [
                        "Gà luộc hoặc đĩa heo quay bánh hỏi, xôi đậu/xôi gấc",
                        "3 hũ nhỏ đựng muối, gạo, nước sạch mang vào nhà đầu tiên",
                        "Mâm ngũ quả tươi, bình hoa đồng tiền/cúc, trầu cau",
                        "Bếp nấu nước sôi pha trà, rượu trắng, nhang đèn"
                  ],
                  "meaning": "Ba hũ muối – gạo – nước tượng trưng cho cuộc sống đủ đầy, no ấm dài lâu trong ngôi nhà mới."
            }
      },
      "taboos": [
            "Tránh tranh cãi, làm vỡ đồ đạc hoặc để nhà tối om, lạnh lẽo trong ngày đầu nhập trạch.",
            "Cẩn thận an toàn điện và phòng cháy khi bật bếp, thắp hương tại công trình hoặc căn hộ chung cư."
      ],
      "checklist": {
            "bac": [
                  "Gà trống luộc & đĩa xôi gấc/đỗ xanh",
                  "Bộ tam sên (thịt, trứng, tôm luộc)",
                  "Ngũ quả, hoa tươi, trầu cau",
                  "Muối gạo, rượu, trà nóng, hương nến"
            ],
            "trung": [
                  "Gà luộc, xôi & chè đậu xanh",
                  "Hoa cúc tươi, mâm ngũ quả, trầu cau",
                  "Rượu trắng, trà nóng, muối gạo",
                  "Nhang trầm, đèn cầy, bật lửa bếp mới"
            ],
            "nam": [
                  "Gà luộc hoặc heo quay & xôi",
                  "3 hũ muối – gạo – nước sạch",
                  "Ngũ quả, hoa tươi, trầu cau",
                  "Ấm đun nước pha trà, rượu, nhang đèn"
            ]
      }
},
{
      "id": "khai-truong",
      "title": "Cúng Khai trương",
      "fullTitle": "Mâm cúng Khai trương & Mở hàng đầu năm 3 miền",
      "timing": "Buổi sáng giờ đẹp ngày mở cửa hàng hoặc đầu xuân (mùng 4–10)",
      "customId": "tuc-khai-truong-mo-hang",
      "intro": "Lễ kính cáo Thổ Địa, Thần Tài cai quản khu vực kinh doanh, gửi gắm mong ước buôn may bán đắt, gặp đối tác thiện lành và giữ trọn chữ tín suốt năm.",
      "regions": {
            "bac": {
                  "label": "Miền Bắc",
                  "tag": "Gà luộc · Xôi gấc đỏ · Hoa đồng tiền",
                  "dishes": [
                        "Gà trống luộc nguyên con, đĩa xôi gấc đỏ lấy may",
                        "Mâm ngũ quả tươi, lọ hoa đồng tiền hoặc hoa cúc vàng",
                        "3 đĩa chè/xôi nhỏ, trầu cau, đĩa muối gạo",
                        "3 chén nước, 3 chén trà, 3 chén rượu, cặp nến đỏ"
                  ],
                  "meaning": "Sắc đỏ của xôi gấc và hoa đồng tiền tượng trưng cho khởi đầu rực rỡ, hanh thông."
            },
            "trung": {
                  "label": "Miền Trung",
                  "tag": "Xôi chè · Gà luộc / Heo quay · Gọn gàng",
                  "dishes": [
                        "Gà luộc hoặc đĩa heo quay, bánh hỏi, xôi đậu",
                        "3 chén chè đậu ván / chè trôi nước ngọt lành",
                        "Mâm ngũ quả, hoa cúc tươi, trầu cau têm sẵn",
                        "Trà nóng, rượu trắng, muối gạo, hương đèn"
                  ],
                  "meaning": "Kết hợp vị ngọt chè truyền thống với mâm lễ tươm tất cầu công việc êm xuôi, bền vững."
            },
            "nam": {
                  "label": "Miền Nam",
                  "tag": "Heo quay · Bộ tam sên · Xôi chè",
                  "dishes": [
                        "Heo sữa quay (hoặc đĩa thịt heo quay bánh hỏi) & bộ tam sên",
                        "3 chén chè trôi nước, 3 đĩa xôi gấc/đậu xanh",
                        "Mâm ngũ quả (mãng cầu, dừa, đu đủ, xoài, sung), hoa đồng tiền",
                        "3 ly trà, 3 ly rượu, 3 ly nước, cặp đèn cầy đỏ, muối gạo"
                  ],
                  "meaning": "Chè trôi nước mang lời chúc mọi việc 'trôi chảy', bộ tam sên thể hiện sự chu toàn lễ nghĩa."
            }
      },
      "taboos": [
            "Không đốt vàng mã tràn lan trên vỉa hè gây mất mỹ quan và nguy cơ cháy nổ nơi phố thị.",
            "Giữ lời nói vui vẻ, niềm nở với khách mở hàng đầu tiên; không nặng nề chuyện trả giá gây căng thẳng."
      ],
      "checklist": {
            "bac": [
                  "Gà trống luộc & đĩa xôi gấc đỏ",
                  "Hoa đồng tiền / cúc vàng & ngũ quả",
                  "Trầu cau, đĩa muối gạo, nến đỏ",
                  "Trà, rượu, nước sạch, hương thơm"
            ],
            "trung": [
                  "Gà luộc / heo quay & đĩa xôi",
                  "3 chén chè ngọt truyền thống",
                  "Hoa tươi, trái cây ngũ quả, trầu cau",
                  "Trà nóng, rượu, muối gạo, nhang đèn"
            ],
            "nam": [
                  "Heo quay bánh hỏi & bộ tam sên",
                  "3 chén chè trôi nước & 3 đĩa xôi",
                  "Ngũ quả, hoa đồng tiền, trầu cau",
                  "Trà, rượu, đèn cầy đỏ, muối gạo"
            ]
      }
}
    ];

    const feastState = {
      activeId: 'tet-nguyen-dan',
      activeRegion: 'bac',
      checks: (function(){ try { return JSON.parse(localStorage.getItem('nepviet_feast_checks') || '{}'); } catch(_) { return {}; } })()
    };

    function saveFeastChecks() {
      try { localStorage.setItem('nepviet_feast_checks', JSON.stringify(feastState.checks)); } catch (_) {}
    }

    function openFeastModal(feastId) {
      if (feastId && FEAST_GUIDES.some(f => f.id === feastId)) {
        feastState.activeId = feastId;
      }
      const bd = document.getElementById('feast-backdrop');
      if (!bd) return;
      renderFeastModal();
      bd.classList.add('open');
      if (typeof lucide !== 'undefined' && lucide.createIcons) lucide.createIcons();
    }

    function closeFeastModal() {
      const bd = document.getElementById('feast-backdrop');
      if (bd) bd.classList.remove('open');
    }

    const FEAST_CUSTOM_KEY = 'nepviet_feast_custom_items_v1';
    function loadFeastCustomItems() {
      try {
        const raw = localStorage.getItem(FEAST_CUSTOM_KEY);
        const obj = raw ? JSON.parse(raw) : {};
        return (obj && typeof obj === 'object') ? obj : {};
      } catch (_) { return {}; }
    }
    function saveFeastCustomItems(map) {
      try { localStorage.setItem(FEAST_CUSTOM_KEY, JSON.stringify(map)); } catch (_) {}
    }

    function renderFeastModal() {
      const tabsEl = document.getElementById('feast-tabs');
      const bodyEl = document.getElementById('feast-body');
      if (!tabsEl || !bodyEl) return;

      const guide = FEAST_GUIDES.find(f => f.id === feastState.activeId) || FEAST_GUIDES[0];
      tabsEl.innerHTML = FEAST_GUIDES.map(f => `
        <button type="button" class="feast-tab-pill ${f.id === guide.id ? 'active' : ''}" data-feast-tab="${f.id}">${f.title}</button>
      `).join('');

      const regKeys = ['bac', 'trung', 'nam'];
      const activeItems = guide.checklist[feastState.activeRegion] || [];
      const customKey = `${guide.id}_${feastState.activeRegion}`;
      const customMap = loadFeastCustomItems();
      const customItems = Array.isArray(customMap[customKey]) ? customMap[customKey] : [];
      const baseDone = activeItems.filter((_, idx) => !!feastState.checks[`${guide.id}_${feastState.activeRegion}_${idx}`]).length;
      const customDone = customItems.filter((ci) => !!feastState.checks[`${customKey}_c_${ci.id}`]).length;
      const doneCount = baseDone + customDone;
      const totalItemsCount = activeItems.length + customItems.length;

      bodyEl.innerHTML = `
        <div>
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="editorial-serif text-[18px] font-semibold">${guide.fullTitle}</h3>
            <span class="text-[11.5px] px-2.5 py-0.5 rounded-full font-medium" style="background: var(--ios-tint-soft); color: var(--ios-tint);">${guide.timing}</span>
          </div>
          <p class="text-[13px] leading-relaxed mt-1.5" style="color: var(--ios-secondary);">${guide.intro}</p>
        </div>

        <div>
          <div class="text-[12px] font-semibold mb-2" style="color: var(--ios-secondary);">Đối chiếu 3 miền Bắc – Trung – Nam (chạm thẻ miền để lọc danh sách đi chợ)</div>
          <div class="feast-region-grid">
            ${regKeys.map(rk => {
              const r = guide.regions[rk];
              const isSel = feastState.activeRegion === rk;
              return `
                <div class="feast-region-card ${isSel ? 'is-selected' : ''}" data-feast-region="${rk}" style="cursor:pointer;">
                  <div class="flex items-center justify-between gap-1.5">
                    <span class="text-[14px] font-bold" style="color: ${isSel ? 'var(--ios-tint)' : 'var(--ios-label)'};">${r.label}</span>
                    <span class="text-[10.5px] font-medium" style="color: var(--ios-jade);">${r.tag}</span>
                  </div>
                  <ul class="text-[12.5px] leading-relaxed space-y-1 pl-4 m-0 list-disc" style="color: var(--ios-label);">
                    ${r.dishes.map(d => `<li>${d}</li>`).join('')}
                  </ul>
                  <div class="text-[11.5px] pt-2 mt-auto leading-snug" style="border-top: 0.5px solid var(--ios-separator); color: var(--ios-secondary);">${r.meaning}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="p-3.5 rounded-xl" style="background: var(--ios-amber-soft); border: 0.5px solid var(--ios-separator);">
          <div class="text-[12.5px] font-semibold mb-1.5" style="color: var(--ios-amber);">Lưu ý &amp; Kiêng kỵ thực tế</div>
          <ul class="text-[12.5px] leading-relaxed space-y-1 pl-4 m-0 list-disc" style="color: var(--ios-label);">
            ${guide.taboos.map(t => `<li>${t}</li>`).join('')}
          </ul>
        </div>

        <div>
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div>
              <div class="text-[13.5px] font-semibold">Checklist chuẩn bị (${guide.regions[feastState.activeRegion].label})</div>
              <div class="text-[11.5px]" style="color: var(--ios-secondary);">Đã chuẩn bị ${doneCount}/${totalItemsCount} mục</div>
            </div>
            <div class="flex items-center gap-1.5">
              <button type="button" id="btn-feast-copy" class="px-2.5 py-1.5 rounded-lg text-[11.5px] font-semibold flex items-center gap-1" style="background: var(--ios-fill); color: var(--ios-label);">
                <i data-lucide="copy" class="w-3.5 h-3.5"></i><span>Sao chép</span>
              </button>
              <button type="button" id="btn-feast-reset" class="px-2.5 py-1.5 rounded-lg text-[11.5px] font-semibold flex items-center gap-1" style="background: var(--ios-fill); color: var(--ios-secondary);">
                <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i><span>Đặt lại</span>
              </button>
              <button type="button" id="btn-feast-open-custom" data-open-custom="${guide.customId}" class="px-2.5 py-1.5 rounded-lg text-[11.5px] font-semibold text-white" style="background: var(--ios-tint);">
                Đọc bài gốc
              </button>
            </div>
          </div>
          <div class="space-y-1.5">
            ${activeItems.map((item, idx) => {
              const key = `${guide.id}_${feastState.activeRegion}_${idx}`;
              const checked = !!feastState.checks[key];
              return `
                <div class="feast-check-item ${checked ? 'is-done' : ''}" data-feast-check="${key}">
                  <span class="feast-check-box">${checked ? '<i data-lucide="check" class="w-3 h-3"></i>' : ''}</span>
                  <span class="flex-1">${item}</span>
                </div>
              `;
            }).join('')}
            ${customItems.map((ci) => {
              const cKey = `${customKey}_c_${ci.id}`;
              const checked = !!feastState.checks[cKey];
              return `
                <div class="feast-check-item ${checked ? 'is-done' : ''}" data-feast-check="${cKey}">
                  <span class="feast-check-box">${checked ? '<i data-lucide="check" class="w-3 h-3"></i>' : ''}</span>
                  <span class="flex-1">${escapeHtml(ci.text)} <span class="text-[10.5px] font-semibold" style="color: var(--ios-jade);">(Tự thêm)</span></span>
                  <button type="button" class="feast-custom-del-btn" data-feast-del-custom="${ci.id}" aria-label="Xóa mục tự thêm">
                    <i data-lucide="x" class="w-3.5 h-3.5"></i>
                  </button>
                </div>
              `;
            }).join('')}
          </div>
          <form id="feast-custom-add-form" class="feast-custom-add-row">
            <input id="feast-custom-input" type="text" maxlength="90" placeholder="Thêm món hoặc lễ vật riêng của gia đình..." class="feast-custom-input" />
            <button type="submit" id="btn-feast-add-custom" class="feast-custom-add-btn">Thêm món</button>
          </form>
        </div>
      `;
      if (typeof lucide !== 'undefined' && lucide.createIcons) lucide.createIcons();
    }

    (function initFeastEvents() {
      const bd = document.getElementById('feast-backdrop');
      if (!bd) return;
      bd.addEventListener('submit', (e) => {
        if (e.target && e.target.id === 'feast-custom-add-form') {
          e.preventDefault();
          const inp = document.getElementById('feast-custom-input');
          const txt = inp ? inp.value.trim() : '';
          if (!txt) return;
          const ck = `${feastState.activeId}_${feastState.activeRegion}`;
          const map = loadFeastCustomItems();
          const arr = Array.isArray(map[ck]) ? map[ck] : [];
          arr.push({ id: String(Date.now()), text: txt });
          map[ck] = arr;
          saveFeastCustomItems(map);
          renderFeastModal();
          showToast('Đã thêm món vào checklist mâm cỗ');
        }
      });
      bd.addEventListener('click', (e) => {
        if (e.target === bd || e.target.closest('#btn-close-feast')) {
          closeFeastModal();
          return;
        }
        const tabBtn = e.target.closest('[data-feast-tab]');
        if (tabBtn) {
          feastState.activeId = tabBtn.dataset.feastTab;
          renderFeastModal();
          return;
        }
        const regCard = e.target.closest('[data-feast-region]');
        if (regCard) {
          feastState.activeRegion = regCard.dataset.feastRegion;
          renderFeastModal();
          return;
        }
        const delBtn = e.target.closest('[data-feast-del-custom]');
        if (delBtn) {
          e.stopPropagation();
          const delId = delBtn.dataset.feastDelCustom;
          const ck = `${feastState.activeId}_${feastState.activeRegion}`;
          const map = loadFeastCustomItems();
          map[ck] = (map[ck] || []).filter(x => String(x.id) !== String(delId));
          saveFeastCustomItems(map);
          delete feastState.checks[`${ck}_c_${delId}`];
          saveFeastChecks();
          renderFeastModal();
          return;
        }
        const chk = e.target.closest('[data-feast-check]');
        if (chk) {
          const k = chk.dataset.feastCheck;
          feastState.checks[k] = !feastState.checks[k];
          saveFeastChecks();
          renderFeastModal();
          return;
        }
        if (e.target.closest('#btn-feast-copy')) {
          const g = FEAST_GUIDES.find(f => f.id === feastState.activeId) || FEAST_GUIDES[0];
          const items = g.checklist[feastState.activeRegion] || [];
          const ck = `${g.id}_${feastState.activeRegion}`;
          const customItems = (loadFeastCustomItems()[ck] || []);
          const lines = [
            ...items.map((it, i) => `${feastState.checks[`${ck}_${i}`] ? '[x]' : '[ ]'} ${it}`),
            ...customItems.map(ci => `${feastState.checks[`${ck}_c_${ci.id}`] ? '[x]' : '[ ]'} ${ci.text} (Tự thêm)`)
          ];
          const txt = `${g.fullTitle} (${g.regions[feastState.activeRegion].label})\n` + lines.join('\n');
          copyTextSafe(txt, 'Đã sao chép danh sách chuẩn bị mâm cỗ');
          return;
        }
        if (e.target.closest('#btn-feast-reset')) {
          const g = FEAST_GUIDES.find(f => f.id === feastState.activeId) || FEAST_GUIDES[0];
          const ck = `${g.id}_${feastState.activeRegion}`;
          (g.checklist[feastState.activeRegion] || []).forEach((_, i) => {
            delete feastState.checks[`${ck}_${i}`];
          });
          (loadFeastCustomItems()[ck] || []).forEach(ci => {
            delete feastState.checks[`${ck}_c_${ci.id}`];
          });
          saveFeastChecks();
          renderFeastModal();
          showToast('Đã đặt lại danh sách chuẩn bị');
          return;
        }
        const openBtn = e.target.closest('#btn-feast-open-custom');
        if (openBtn) {
          const cid = openBtn.dataset.openCustom;
          closeFeastModal();
          if (cid) openCustom(cid);
        }
      });

      // Global trigger delegation (from Calendar tab card or article buttons)
      document.addEventListener('click', (e) => {
        const trig = e.target.closest('[data-open-feast]');
        if (trig) {
          openFeastModal(trig.dataset.openFeast || 'tet-nguyen-dan');
        }
      });
    })();
