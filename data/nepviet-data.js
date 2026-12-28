/* Nếp Việt v6.3.1 — Modular Local Data Bundle (100% Offline PWA) */
(function () {
  const SOURCES = {
      'pkb-1915': {
        id: 'pkb-1915',
        shortTitle: 'Việt Nam phong tục (Phan Kế Bính, 1915)',
        author: 'Phan Kế Bính (1875–1921)',
        title: 'Việt Nam phong tục',
        publication: 'Đăng từng kỳ trên Đông Dương tạp chí (1913–1914), in thành sách năm 1915; NXB Khai Trí (Sài Gòn) tái bản.',
        type: 'Khảo cứu kinh điển',
        sourceGroup: 'khao-cuu',
        summary: 'Công trình biên khảo có hệ thống và tinh thần phản biện khoa học đầu tiên bằng chữ Quốc ngữ về thuần phong mỹ tục, gia lễ, hương đảng và đời sống xã hội Việt Nam.'
      },
      'nt-1970': {
        id: 'nt-1970',
        shortTitle: 'Đất lề quê thói (Nhất Thanh, 1970)',
        author: 'Nhất Thanh (Vũ Văn Khiếu)',
        title: 'Đất lề quê thói: Phong tục Việt Nam',
        publication: 'Xuất bản lần đầu năm 1970; tái bản tại NXB Văn học (2023).',
        type: 'Khảo cứu kinh điển',
        sourceGroup: 'khao-cuu',
        summary: 'Tác phẩm khảo cứu công phu ghi chép tỉ mỉ các lễ tiết trong năm, nghi thức gia tộc, ẩm thực mùa vụ và phong tục dân gian Việt Nam.'
      },
      'ta-1997': {
        id: 'ta-1997',
        shortTitle: 'Bộ Nếp cũ (Toan Ánh, 1997 / 2005)',
        author: 'Toan Ánh',
        title: 'Bộ Nếp cũ: Tín ngưỡng Việt Nam, Con người Việt Nam, Làng xóm Việt Nam',
        publication: 'NXB Thành phố Hồ Chí Minh (1997); NXB Trẻ tái bản (2005).',
        type: 'Khảo cứu kinh điển',
        sourceGroup: 'khao-cuu',
        summary: 'Hệ thống tư liệu đồ sộ về tín ngưỡng dân gian, sinh hoạt đình làng, hội hè đình đám và lễ nghi truyền thống của người Việt.'
      },
      'tnt-1997': {
        id: 'tnt-1997',
        shortTitle: 'Cơ sở văn hóa Việt Nam (Trần Ngọc Thêm, 1997)',
        author: 'GS.TSKH. Trần Ngọc Thêm',
        title: 'Cơ sở văn hóa Việt Nam',
        publication: 'NXB Giáo dục (1997); tái bản lần thứ 9 tại NXB Đại học Quốc gia Hà Nội (2023–2024).',
        type: 'Giáo trình đại học',
        sourceGroup: 'khao-cuu',
        summary: 'Giáo trình chuẩn mực phân tích cấu trúc văn hóa Việt Nam từ nền văn minh lúa nước, tính cộng đồng, triết lý âm dương đến văn hóa ứng xử.'
      },
      'unesco-2005': {
        id: 'unesco-2005',
        shortTitle: 'Hồ sơ Di sản UNESCO (25/11/2005)',
        author: 'UNESCO & Bộ VHTTDL',
        title: 'Không gian văn hóa Cồng chiêng Tây Nguyên',
        publication: 'UNESCO công nhận Kiệt tác truyền khẩu và phi vật thể ngày 25/11/2005 (Danh sách đại diện 2008); QĐ 5079/QĐ-BVHTTDL (27/12/2012).',
        type: 'Hồ sơ Di sản Quốc tế',
        sourceGroup: 'di-san',
        summary: 'Hồ sơ di sản công nhận nghệ thuật trình diễn và không gian tín ngưỡng cồng chiêng của 17 cộng đồng các dân tộc Tây Nguyên.'
      },
      'unesco-2012': {
        id: 'unesco-2012',
        shortTitle: 'Hồ sơ Di sản UNESCO (06/12/2012)',
        author: 'UNESCO — Công ước 2003',
        title: 'Tín ngưỡng thờ cúng Hùng Vương ở Phú Thọ',
        publication: 'Ghi danh vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại ngày 06/12/2012.',
        type: 'Hồ sơ Di sản Quốc tế',
        sourceGroup: 'di-san',
        summary: 'Văn kiện quốc tế công nhận giá trị tinh thần và biểu tượng cội nguồn dân tộc của Tín ngưỡng thờ cúng Hùng Vương.'
      },
      'unesco-2016': {
        id: 'unesco-2016',
        shortTitle: 'Hồ sơ Di sản UNESCO (01/12/2016)',
        author: 'UNESCO — Công ước 2003',
        title: 'Thực hành Tín ngưỡng thờ Mẫu Tam phủ của người Việt',
        publication: 'Ghi danh vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại ngày 01/12/2016.',
        type: 'Hồ sơ Di sản Quốc tế',
        sourceGroup: 'di-san',
        summary: 'Văn kiện công nhận thực hành tín ngưỡng thờ Mẫu Tam phủ, kết hợp âm nhạc Chầu văn, trang phục và nghi lễ Hầu đồng.'
      },
      'bvhttdl-capsac': {
        id: 'bvhttdl-capsac',
        shortTitle: 'Cục Di sản văn hóa — Lễ Cấp sắc người Dao',
        author: 'Cục Di sản văn hóa (Bộ VHTTDL)',
        title: 'Hồ sơ Di sản văn hóa phi vật thể quốc gia: Nghi lễ Cấp sắc của người Dao',
        publication: 'Cổng thông tin Cục Di sản văn hóa (dsvh.gov.vn) & Danh mục Di sản văn hóa phi vật thể quốc gia.',
        type: 'Di sản Quốc gia',
        sourceGroup: 'di-san',
        summary: 'Tư liệu chuẩn hóa về trình tự nghi lễ, vai trò thầy cúng, bậc đèn (3, 7, 12 đèn) và ý nghĩa đạo đức trong lễ trưởng thành của người Dao.'
      },
      'bvhttdl-caungu': {
        id: 'bvhttdl-caungu',
        shortTitle: 'Bộ VHTTDL — Di sản Lễ hội Cầu Ngư',
        author: 'Bộ Văn hóa, Thể thao và Du lịch',
        title: 'Danh mục Di sản văn hóa phi vật thể quốc gia: Lễ hội Cầu Ngư',
        publication: 'Quyết định 829/QĐ-BVHTTDL (Đà Nẵng, 2016), Phan Thiết (2019), QĐ 3994/QĐ-BVHTTDL (vạn đầm Xương Lý, 2024).',
        type: 'Di sản Quốc gia',
        sourceGroup: 'di-san',
        summary: 'Hồ sơ ghi danh hệ thống lễ hội cầu ngư, tục thờ Nam Hải Tướng quân (Cá Ông) và diễn xướng hò bả trạo của cư dân ven biển Trung – Nam Bộ.'
      },
      'ubdt-khmer': {
        id: 'ubdt-khmer',
        shortTitle: 'Tư liệu Văn hóa Khmer Nam Bộ',
        author: 'Tư liệu Văn hóa Dân tộc Việt Nam',
        title: 'Tết Chôl Chnăm Thmây của đồng bào Khmer Nam Bộ',
        publication: 'Tổng hợp từ tư liệu nghiên cứu văn hóa Khmer Nam Bộ và Báo Dân tộc & Phát triển.',
        type: 'Tư liệu dân tộc học',
        sourceGroup: 'di-san',
        summary: 'Ghi chép về lịch pháp đón năm mới, nghi lễ đắp núi cát tại chùa Khmer, lễ tắm Phật và giá trị nhân văn cộng đồng.'
      },
      'dvsktt': {
        id: 'dvsktt',
        shortTitle: 'Đại Việt Sử Ký Toàn Thư & Luật triều Lê',
        author: 'Sử quán triều Lê',
        title: 'Đại Việt Sử Ký Toàn Thư (Quyển III) & Quy định Hôn nhân thời Lê Thánh Tông',
        publication: 'Thư tịch lịch sử cổ đại ghi nhận tiến trình tiếp biến và định chế hóa mô hình Lục lễ tại Việt Nam.',
        type: 'Thư tịch lịch sử',
        sourceGroup: 'thu-tich',
        summary: 'Ghi chép lịch sử về sự hình thành nghi thức hôn nhân và việc đưa các quy chuẩn Lục lễ vào luật lệ Hôn nhân và Giá thú.'
      },
      'pdh-vttb': {
        id: 'pdh-vttb',
        shortTitle: 'Vũ trung tùy bút (Phạm Đình Hổ)',
        author: 'Phạm Đình Hổ (1768–1839)',
        title: 'Vũ trung tùy bút — Mục Tế lễ',
        publication: 'Biên soạn đầu thế kỷ XIX; tư liệu quan trọng về lễ nghi, tế tự và nếp sinh hoạt Thăng Long – Bắc Bộ.',
        type: 'Thư tịch cổ điển',
        sourceGroup: 'thu-tich',
        summary: 'Ghi chép chân thực và phê bình sâu sắc các biến đổi trong tục tế lễ, giỗ chạp của người Việt giai đoạn cuối Lê – đầu Nguyễn.'
      },
      'dt-anpts': {
        id: 'dt-anpts',
        shortTitle: 'An Nam phong tục sách & Thọ Mai Gia lễ',
        author: 'Mai Viên Đoàn Triển (1854–1919)',
        title: 'An Nam phong tục sách (tham chiếu Thọ Mai Gia lễ)',
        publication: 'Biên soạn cuối thế kỷ XIX – đầu thế kỷ XX; hệ thống hóa gia lễ và tang lễ cổ truyền.',
        type: 'Thư tịch gia lễ',
        sourceGroup: 'thu-tich',
        summary: 'Tư liệu đối chiếu quan trọng về các nghi thức quan, hôn, tang, tế cổ truyền của người Việt.'
      },
      'phc-lthclc': {
        id: 'phc-lthclc',
        shortTitle: 'Lịch triều hiến chương loại chí — Lễ nghi chí (Phan Huy Chú)',
        author: 'Phan Huy Chú (1782–1840)',
        title: 'Lịch triều hiến chương loại chí — Lễ nghi chí (Quyển 20–25)',
        publication: 'Dâng vua Minh Mạng năm 1821; NXB Khoa học Xã hội (1992) và NXB Trẻ tái bản.',
        type: 'Thư tịch lịch sử',
        sourceGroup: 'thu-tich',
        summary: 'Bộ bách khoa thư cổ điển của Việt Nam; phần Lễ nghi chí chép có hệ thống về điển lễ triều đình, tế tự, hôn lễ, tang lễ và tập tục lễ nghi qua các triều đại.'
      },
      'thd-gdttc': {
        id: 'thd-gdttc',
        shortTitle: 'Gia Định thành thông chí — Phong tục chí (Trịnh Hoài Đức)',
        author: 'Trịnh Hoài Đức (1765–1825)',
        title: 'Gia Định thành thông chí — Quyển IV: Phong tục chí',
        publication: 'Biên soạn khoảng năm 1820; bản dịch Lý Việt Dũng, Huỳnh Văn Tới hiệu đính, NXB Tổng hợp Đồng Nai (2004).',
        type: 'Thư tịch địa chí',
        sourceGroup: 'thu-tich',
        summary: 'Tư liệu địa chí sớm và quan trọng bậc nhất về phong tục, lễ Tết, cưới hỏi, tín ngưỡng và sinh hoạt cộng đồng của cư dân Nam Bộ đầu thế kỷ XIX.'
      },
      'bxd-llpn': {
        id: 'bxd-llpn',
        shortTitle: 'Lệ làng phép nước (Bùi Xuân Đính, 1985)',
        author: 'PGS.TS. Bùi Xuân Đính',
        title: 'Lệ làng phép nước & Hương ước và quản lý làng xã',
        publication: 'NXB Pháp lý (1985); NXB Khoa học Xã hội (1998).',
        type: 'Khảo cứu chuyên ngành',
        sourceGroup: 'khao-cuu',
        summary: 'Công trình nghiên cứu chuẩn mực về cơ chế tự quản làng xã cổ truyền, hương ước, đình làng, thứ bậc hương ẩm và quan hệ giữa lệ làng với luật nước.'
      },
      'hnt-sthh': {
        id: 'hnt-sthh',
        shortTitle: 'Sổ tay hành hương đất phương Nam (Huỳnh Ngọc Trảng)',
        author: 'Huỳnh Ngọc Trảng (chủ biên)',
        title: 'Sổ tay hành hương đất phương Nam',
        publication: 'NXB Thành phố Hồ Chí Minh; tư liệu điền dã về tín ngưỡng, đình miếu và lễ hội Nam Bộ.',
        type: 'Khảo cứu điền dã',
        sourceGroup: 'khao-cuu',
        summary: 'Hệ thống tư liệu điền dã sâu rộng về nghi thức cúng đình, lễ Kỳ Yên, tín ngưỡng thờ Cá Ông, nhạc lễ và tập tục hành hương ở Nam Bộ.'
      },
      'nxk-kttnv': {
        id: 'nxk-kttnv',
        shortTitle: 'Kho tàng tục ngữ người Việt (Nguyễn Xuân Kính, 2002)',
        author: 'GS.TS. Nguyễn Xuân Kính (chủ biên)',
        title: 'Kho tàng tục ngữ người Việt (Bộ 2 tập)',
        publication: 'Viện Nghiên cứu Văn hóa dân gian; NXB Văn hóa – Thông tin (2002), tập hợp 16.098 đơn vị tục ngữ.',
        type: 'Tuyển tập dân gian',
        sourceGroup: 'khao-cuu',
        summary: 'Công trình sưu tầm và đối chiếu quy mô lớn nhất về tục ngữ Việt Nam, lưu giữ tri thức dân gian về phong tục, mùa vụ, gia lễ và chuẩn mực ứng xử.'
      },
      'unesco-2019-then': {
        id: 'unesco-2019-then',
        shortTitle: 'Hồ sơ Di sản UNESCO — Thực hành Then (12/12/2019)',
        author: 'UNESCO — Công ước 2003 & Bộ VHTTDL',
        title: 'Thực hành Then của người Tày, Nùng, Thái ở Việt Nam',
        publication: 'Ghi danh vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại ngày 12/12/2019 (Kỳ họp lần thứ 14 Ủy ban Liên Chính phủ).',
        type: 'Hồ sơ Di sản Quốc tế',
        sourceGroup: 'di-san',
        summary: 'Hồ sơ di sản công nhận nghi lễ hát Then, đàn Tính (tính tẩu) và diễn xướng tâm linh của đồng bào Tày, Nùng, Thái tại 11 tỉnh Đông Bắc và Tây Bắc Việt Nam.'
      },
      'unesco-2021-xoe': {
        id: 'unesco-2021-xoe',
        shortTitle: 'Hồ sơ Di sản UNESCO — Nghệ thuật Xòe Thái (15/12/2021)',
        author: 'UNESCO — Công ước 2003 & Bộ VHTTDL',
        title: 'Nghệ thuật Xòe Thái của Việt Nam',
        publication: 'Ghi danh vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại ngày 15/12/2021.',
        type: 'Hồ sơ Di sản Quốc tế',
        sourceGroup: 'di-san',
        summary: 'Văn kiện ghi nhận nghệ thuật múa Xòe (xòe nghi lễ, xòe vòng, xòe trình diễn) gắn với đời sống bản mường Tây Bắc tại Yên Bái, Lai Châu, Sơn La và Điện Biên.'
      },
      'bvhttdl-kate': {
        id: 'bvhttdl-kate',
        shortTitle: 'Bộ VHTTDL — Di sản Lễ hội Katê của người Chăm',
        author: 'Bộ Văn hóa, Thể thao và Du lịch',
        title: 'Danh mục Di sản văn hóa phi vật thể quốc gia: Lễ hội Katê của người Chăm',
        publication: 'Quyết định công bố Di sản văn hóa phi vật thể quốc gia (Ninh Thuận; và QĐ 776/QĐ-BVHTTDL tại Bình Thuận năm 2022).',
        type: 'Di sản Quốc gia',
        sourceGroup: 'di-san',
        summary: 'Hồ sơ di sản ghi nhận nghi lễ rước y trang, mở cửa tháp cổ, tưởng nhớ thần linh, các vị vua anh hùng và tổ tiên trong lễ hội lớn nhất năm của người Chăm Bàlamôn.'
      },
      'bvhttdl-gautao': {
        id: 'bvhttdl-gautao',
        shortTitle: 'Bộ VHTTDL — Di sản Lễ hội Gầu Tào người Mông',
        author: 'Bộ Văn hóa, Thể thao và Du lịch',
        title: 'Danh mục Di sản văn hóa phi vật thể quốc gia: Lễ hội Gầu Tào của người Mông',
        publication: 'Công nhận Di sản văn hóa phi vật thể quốc gia tại các tỉnh vùng cao Tây Bắc (Lào Cai, Yên Bái — Mù Cang Chải, Trạm Tấu, Văn Chấn).',
        type: 'Di sản Quốc gia',
        sourceGroup: 'di-san',
        summary: 'Tư liệu di sản về nghi thức dựng cây nêu, lễ cầu phúc – cầu mệnh đầu xuân và sinh hoạt khèn Mông, hát giao duyên của cộng đồng người Mông.'
      },
      "unesco-quanho-2009": {
      "id": "unesco-quanho-2009",
      "shortTitle": "Hồ sơ UNESCO Quan họ Bắc Ninh (2009)",
      "author": "UNESCO — Ủy ban Liên Chính phủ Công ước 2003",
      "title": "Quan Họ Bắc Ninh folk songs (Representative List of the Intangible Cultural Heritage of Humanity)",
      "publication": "Ghi danh ngày 30/09/2009 tại Kỳ họp lần thứ 4 (Abu Dhabi, UAE).",
      "type": "Hồ sơ di sản UNESCO",
      "sourceGroup": "di-san",
      "summary": "Hồ sơ quốc tế xác lập giá trị âm nhạc, lề lối hát đối đáp, tục kết chạ và hệ thống 49 làng Quan họ gốc vùng Kinh Bắc."
},
      "unesco-dcatt-2013": {
      "id": "unesco-dcatt-2013",
      "shortTitle": "Hồ sơ UNESCO Đờn ca tài tử Nam Bộ (2013)",
      "author": "UNESCO — Ủy ban Liên Chính phủ Công ước 2003",
      "title": "Art of Đờn ca tài tử music and song in southern Viet Nam",
      "publication": "Ghi danh ngày 05/12/2013 tại Kỳ họp lần thứ 8 (Baku, Azerbaijan).",
      "type": "Hồ sơ di sản UNESCO",
      "sourceGroup": "di-san",
      "summary": "Hồ sơ ghi danh nghệ thuật nhạc thính phòng dân gian Nam Bộ với 20 bài bản tổ, hệ thống điệu thức Bắc – Hạ – Nam – Oán và tinh thần tri âm cộng đồng."
},
      "unesco-hatxoan-2017": {
      "id": "unesco-hatxoan-2017",
      "shortTitle": "Hồ sơ UNESCO Hát Xoan Phú Thọ (2011 / 2017)",
      "author": "UNESCO — Ủy ban Liên Chính phủ Công ước 2003",
      "title": "Xoan singing of Phú Thọ province, Viet Nam",
      "publication": "Ghi danh Bảo vệ khẩn cấp ngày 24/11/2011; chuyển sang Danh sách Đại diện nhân loại ngày 08/12/2017.",
      "type": "Hồ sơ di sản UNESCO",
      "sourceGroup": "di-san",
      "summary": "Ghi nhận lối hát nghi lễ cửa đình (Khúc môn đình) gắn với 4 phường Xoan gốc Phú Thọ và tín ngưỡng thờ cúng Hùng Vương."
},
      "bvh-okombok-2014": {
      "id": "bvh-okombok-2014",
      "shortTitle": "Bộ VHTTDL — Lễ hội Ok Om Bok (QĐ 2684, 2014)",
      "author": "Bộ Văn hóa, Thể thao và Du lịch",
      "title": "Quyết định số 2684/QĐ-BVHTTDL công nhận Lễ hội Ok Om Bok là Di sản văn hóa phi vật thể quốc gia",
      "publication": "Ban hành tháng 08/2014; ghi nhận lễ cúng Trăng, nghi thức đút cốm dẹp và đua ghe Ngo của đồng bào Khmer Nam Bộ.",
      "type": "Hồ sơ di sản quốc gia",
      "sourceGroup": "di-san",
      "summary": "Tài liệu quản lý di sản ghi nhận cấu trúc lễ cúng Trăng Rằm tháng Mười âm lịch, nghi thức thả đèn gió – đèn nước và đua ghe Ngo truyền thống."
},
      "bvh-longtong": {
      "id": "bvh-longtong",
      "shortTitle": "Bộ VHTTDL — Lễ hội Lồng Tồng người Tày, Nùng",
      "author": "Bộ Văn hóa, Thể thao và Du lịch",
      "title": "Hồ sơ Di sản văn hóa phi vật thể quốc gia: Lễ hội Lồng Tồng (Xuống đồng) của người Tày, Nùng",
      "publication": "Ghi danh tại Tuyên Quang (2013), Bắc Kạn, Lạng Sơn và nhiều tỉnh miền núi phía Bắc.",
      "type": "Hồ sơ di sản quốc gia",
      "sourceGroup": "di-san",
      "summary": "Ghi nhận nghi lễ cầu mùa đầu xuân, nghi thức cày tịch điền, dâng mâm tồng và hội tung còn truyền thống của cư dân nông nghiệp thung lũng Tày – Nùng."
},
      "bvh-pothi": {
      "id": "bvh-pothi",
      "shortTitle": "Bộ VHTTDL — Lễ Bỏ mả (Pơ thi) Tây Nguyên",
      "author": "Bộ Văn hóa, Thể thao và Du lịch",
      "title": "Hồ sơ Di sản văn hóa phi vật thể quốc gia: Lễ Bỏ mả (Pơ thi) của người Gia Rai, Ba Na",
      "publication": "Cục Di sản văn hóa — Bộ VHTTDL; khảo sát thực địa tại Gia Lai và Kon Tum.",
      "type": "Hồ sơ di sản quốc gia",
      "sourceGroup": "di-san",
      "summary": "Tư liệu dân tộc học chuẩn mực về kiến trúc nhà mồ, điêu khắc tượng gỗ dân gian và nghi thức tiễn biệt linh hồn của cư dân Trường Sơn – Tây Nguyên."
},
      "sn-1973": {
      "id": "sn-1973",
      "shortTitle": "Đất Gia Định xưa & Phong tục Nam Bộ (Sơn Nam)",
      "author": "Sơn Nam (1926–2008)",
      "title": "Đất Gia Định xưa & Nghi thức lễ bái của người Việt Nam Bộ",
      "publication": "NXB Trẻ / NXB Tổng hợp TP.HCM tái bản nhiều lần.",
      "type": "Khảo cứu vùng miền",
      "sourceGroup": "khao-cuu",
      "summary": "Công trình khảo cứu kinh điển về nếp sống khẩn hoang, tín ngưỡng thờ Thành hoàng Bổn cảnh, Ông Địa – Thần Tài và sinh hoạt đình làng Nam Bộ."
},
      "hnt-1993": {
      "id": "hnt-1993",
      "shortTitle": "Ông Địa & Tín ngưỡng dân gian Nam Bộ (Huỳnh Ngọc Trảng)",
      "author": "Huỳnh Ngọc Trảng",
      "title": "Ông Địa — Tín ngưỡng dân gian Nam Bộ",
      "publication": "NXB TP. Hồ Chí Minh (1993) và các bản bổ sung khảo cứu văn hóa Nam Bộ.",
      "type": "Khảo cứu vùng miền",
      "sourceGroup": "khao-cuu",
      "summary": "Nghiên cứu chuyên sâu về hình tượng Ông Địa, Thần Tài, tục cúng đất đai và các lễ hội đình miếu vùng Nam Bộ."
},
      "ndt-2004": {
      "id": "ndt-2004",
      "shortTitle": "Văn hóa vùng & Luật tục Tây Nguyên (Ngô Đức Thịnh)",
      "author": "GS.TS. Ngô Đức Thịnh (1944–2020)",
      "title": "Văn hóa vùng và phân vùng văn hóa ở Việt Nam · Luật tục Ê Đê & M'nông",
      "publication": "NXB Khoa học Xã hội & NXB Văn hóa Dân tộc, Hà Nội.",
      "type": "Khảo cứu dân tộc học",
      "sourceGroup": "khao-cuu",
      "summary": "Hệ thống hóa đặc trưng văn hóa các tiểu vùng Việt Nam, luật tục mẫu hệ Ê Đê, lễ cúng Bến nước và nghi lễ vòng đời cư dân Tây Nguyên."
},
      "vdln-1773": {
      "id": "vdln-1773",
      "shortTitle": "Vân Đài Loại Ngữ (Lê Quý Đôn, 1773)",
      "author": "Lê Quý Đôn (1726–1784)",
      "title": "Vân Đài Loại Ngữ",
      "publication": "Biên soạn năm 1773 (thời Lê Trung Hưng); NXB Văn hóa Thông tin dịch và chú giải.",
      "type": "Thư tịch cổ",
      "sourceGroup": "thu-tich",
      "summary": "Bộ bách khoa thư cổ Đại Việt ghi chép tỉ mỉ về phong thổ, trà đạo, tục ăn trầu, nghề thủ công, chợ phiên và lễ tục dân gian thế kỷ XVIII."
}
    ,
      "unesco-baichoi-2017": {"id": "unesco-baichoi-2017", "shortTitle": "UNESCO (2017) — Nghệ thuật Bài Chòi Trung Bộ", "author": "UNESCO Intergovernmental Committee (12.COM)", "title": "The art of Bài Chòi in Central Viet Nam", "publication": "Ghi danh vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại, ngày 07/12/2017 tại Jeju, Hàn Quốc.", "type": "Hồ sơ Di sản UNESCO", "sourceGroup": "di-san", "summary": "Hồ sơ quốc tế ghi nhận nghệ thuật diễn xướng dân gian kết hợp âm nhạc, thơ ca, diễn xuất, hội họa và trò chơi dân gian tại 9 tỉnh, thành miền Trung Việt Nam."},
      "unesco-bachuaxu-2024": {"id": "unesco-bachuaxu-2024", "shortTitle": "UNESCO (2024) — Lễ hội Vía Bà Chúa Xứ núi Sam", "author": "UNESCO Intergovernmental Committee (19.COM)", "title": "Festival of Bà Chúa Xứ Goddess at Sam Mountain", "publication": "Ghi danh vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại, ngày 04/12/2024 tại Asunción, Paraguay.", "type": "Hồ sơ Di sản UNESCO", "sourceGroup": "di-san", "summary": "Ghi nhận giá trị cộng đồng, tinh thần hòa hợp văn hóa Việt – Khmer – Chăm – Hoa và tín ngưỡng thờ Mẫu vùng Tây Nam Bộ qua lễ hội thường niên tại Châu Đốc, An Giang."},
      "bvhttdl-hoangsa-cahue": {"id": "bvhttdl-hoangsa-cahue", "shortTitle": "Bộ VHTTDL (2013 & 2015) — Di sản Quốc gia Hoàng Sa & Ca Huế", "author": "Bộ Văn hóa, Thể thao và Du lịch", "title": "Danh mục Di sản văn hóa phi vật thể quốc gia: Lễ Khao lề thế lính Hoàng Sa (2013) & Nghệ thuật Ca Huế (2015)", "publication": "Quyết định số 1465/QĐ-BVHTTDL (2013) và Quyết định số 1877/QĐ-BVHTTDL (2015), Hà Nội.", "type": "Hồ sơ Di sản Quốc gia", "sourceGroup": "di-san", "summary": "Tư liệu chính thức xác lập giá trị lịch sử – chủ quyền biển đảo của Lễ Khao lề thế lính Hoàng Sa tại Lý Sơn và giá trị âm nhạc thính phòng cổ điển của Ca Huế."},
      "vdt-hanhi-xodang": {"id": "vdt-hanhi-xodang", "shortTitle": "Viện Dân tộc học — Văn hóa Hà Nhì & Xơ Đăng", "author": "Viện Dân tộc học (Viện Hàn lâm KHXH Việt Nam)", "title": "Các dân tộc ít người ở Việt Nam — Chuyên khảo tín ngưỡng nông nghiệp Hà Nhì & Xơ Đăng", "publication": "NXB Khoa học Xã hội, Hà Nội (nhiều lần tái bản).", "type": "Chuyên khảo dân tộc học", "sourceGroup": "dan-toc", "summary": "Khảo cứu điền dã về lịch nông nghiệp, Tết Khu Cù Tê tháng 6 Âm lịch của người Hà Nhì và chu kỳ lễ hội nhà rông, Lễ Mừng lúa mới (Káp Ka) của người Xơ Đăng."}
    ,
      "unesco-nhanhac-2003": {"id": "unesco-nhanhac-2003", "shortTitle": "UNESCO (2003/2008) — Nhã nhạc cung đình Huế", "author": "UNESCO Intergovernmental Committee", "title": "Nha Nhac, Vietnamese court music", "publication": "Tuyên bố Kiệt tác Di sản truyền khẩu và phi vật thể của nhân loại (2003), ghi danh chính thức năm 2008.", "type": "Hồ sơ Di sản UNESCO", "sourceGroup": "di-san", "summary": "Hồ sơ UNESCO đầu tiên của Việt Nam về âm nhạc bác học cung đình Huế với hệ thống Đại nhạc, Tiểu nhạc gắn với các đại lễ triều Nguyễn."},
      "unesco-catru-2009": {"id": "unesco-catru-2009", "shortTitle": "UNESCO (2009) — Nghệ thuật Ca trù", "author": "UNESCO Intergovernmental Committee (4.COM)", "title": "Ca trù singing", "publication": "Ghi danh vào Danh sách Di sản văn hóa phi vật thể cần bảo vệ khẩn cấp, ngày 01/10/2009 tại Abu Dhabi.", "type": "Hồ sơ Di sản UNESCO", "sourceGroup": "di-san", "summary": "Ghi nhận loại hình âm nhạc thính phòng và hát cửa đình độc đáo của người Việt với sự kết hợp tinh tế giữa ca nương, kép đàn đáy và quan viên đánh trống chầu."},
      "unesco-hoigiong-2010": {"id": "unesco-hoigiong-2010", "shortTitle": "UNESCO (2010) — Hội Gióng đền Phù Đổng & đền Sóc", "author": "UNESCO Intergovernmental Committee (5.COM)", "title": "Gióng festival of Phù Đổng and Sóc temples", "publication": "Ghi danh vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại, ngày 16/11/2010 tại Nairobi.", "type": "Hồ sơ Di sản UNESCO", "sourceGroup": "di-san", "summary": "Tư liệu quốc tế về lễ hội tái hiện huyền tích Thánh Gióng đánh giặc Ân bằng hệ thống biểu tượng cờ lệnh, ngựa bạch, hoa tre và trận đồ dân gian."},
      "unesco-gombautruc-2022": {"id": "unesco-gombautruc-2022", "shortTitle": "UNESCO (2022) — Nghệ thuật làm gốm của người Chăm", "author": "UNESCO Intergovernmental Committee (17.COM)", "title": "Art of pottery-making of Chăm people", "publication": "Ghi danh vào Danh sách Di sản văn hóa phi vật thể cần bảo vệ khẩn cấp, ngày 29/11/2022 tại Rabat, Maroc.", "type": "Hồ sơ Di sản UNESCO", "sourceGroup": "di-san", "summary": "Ghi nhận kỹ thuật chế tác gốm cổ nhất Đông Nam Á còn bảo lưu tại làng Bàu Trúc (Ninh Thuận) và Bình Đức (Bình Thuận): nặn tay đi giật lùi không bàn xoay, nung lộ thiên."},
      "bvhttdl-dongho-battrang-roinuoc": {"id": "bvhttdl-dongho-battrang-roinuoc", "shortTitle": "Bộ VHTTDL — Di sản Quốc gia Đông Hồ, Bát Tràng & Rối nước", "author": "Bộ Văn hóa, Thể thao và Du lịch", "title": "Danh mục Di sản văn hóa phi vật thể quốc gia: Nghề làm tranh dân gian Đông Hồ (2012), Nghệ thuật Múa rối nước (2012) & Nghề gốm Bát Tràng (2019)", "publication": "Các Quyết định công nhận Di sản văn hóa phi vật thể quốc gia của Bộ VHTTDL, Hà Nội.", "type": "Hồ sơ Di sản Quốc gia", "sourceGroup": "di-san", "summary": "Hệ thống hồ sơ quốc gia về quy trình thủ công truyền thống, tín ngưỡng thờ Tổ nghề và không gian diễn xướng của các làng nghề, phường rối tiêu biểu vùng đồng bằng Bắc Bộ."},
      "vien-vanhoa-taynguyen-hagiang": {"id": "vien-vanhoa-taynguyen-hagiang", "shortTitle": "Viện Văn hóa Nghệ thuật Quốc gia — Di sản Tây Nguyên & Đông Bắc", "author": "Viện Văn hóa Nghệ thuật Quốc gia Việt Nam (VICAS)", "title": "Tri thức săn bắt – thuần dưỡng voi Buôn Đôn, Lễ hội Chợ tình Khâu Vai & Phong tục tập quán cổ truyền Việt Nam", "publication": "NXB Văn hóa Dân tộc & Hồ sơ Di sản văn hóa phi vật thể quốc gia (Chợ tình Khâu Vai 2021), Hà Nội.", "type": "Công trình Dân tộc học", "sourceGroup": "dan-toc", "summary": "Nghiên cứu điền dã về mối quan hệ gắn bó giữa cộng đồng M'nông – Ê Đê với đàn voi nhà, giá trị nhân văn của phiên chợ Khâu Vai (Hà Giang) và các tập quán cổ truyền Việt."}
    };
  const CUSTOM_PHOTOS = {
  "tho-cung-to-tien": {
    "src": "./photos/tho-cung-to-tien.webp",
    "caption": "Bàn thờ gia tiên truyền thống trong nếp nhà gỗ cổ truyền Việt Nam",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "tin-nguong-hung-vuong": {
    "src": "./photos/tin-nguong-hung-vuong.webp",
    "caption": "Khu di tích lịch sử Đền Hùng trên núi Nghĩa Lĩnh, Phú Thọ",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "tin-nguong-tho-mau": {
    "src": "./photos/tin-nguong-tho-mau.webp",
    "caption": "Không gian điện thờ, khăn áo lễ phục và đàn nguyệt trong Thực hành Tín ngưỡng thờ Mẫu",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "le-hoi-cau-ngu-ca-ong": {
    "src": "./photos/le-hoi-cau-ngu-ca-ong.webp",
    "caption": "Thuyền ngư dân treo cờ ngũ sắc trước Lăng Ông trong mùa Lễ hội Cầu Ngư miền Trung",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "tet-nguyen-dan": {
    "src": "./photos/tet-nguyen-dan.webp",
    "caption": "Bánh chưng xanh, giò lụa, dưa hành và hoa đào hoa mai ngày Tết Nguyên Đán",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "ong-cong-ong-tao": {
    "src": "./photos/ong-cong-ong-tao.webp",
    "caption": "Mâm lễ tiễn Ông Công Ông Táo ngày 23 tháng Chạp với cá chép vàng, xôi gấc và mũ áo lễ",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "tet-han-thuc": {
    "src": "./photos/tet-han-thuc.webp",
    "caption": "Bánh trôi nước và bánh chay đậu xanh thơm hương hoa bưởi dịp Tết Hàn Thực (mồng 3/3)",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "tet-doan-ngo": {
    "src": "./photos/tet-doan-ngo.webp",
    "caption": "Cơm rượu nếp cẩm, vải thiều, mận Bắc và bánh ú tro sáng Tết Đoan Ngọ (mồng 5/5)",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "tet-trung-thu": {
    "src": "./photos/tet-trung-thu.webp",
    "caption": "Mâm cỗ trông trăng ngày Tết Trung Thu với đèn ông sao, bánh nướng bánh dẻo và hoa quả mùa thu",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "tet-ha-nguyen-com-moi": {
    "src": "./photos/tet-ha-nguyen-com-moi.webp",
    "caption": "Cốm nếp mới gói lá sen buộc rơm vàng cùng bát cơm gạo mới mùa Tết Hạ Nguyên",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "cuoi-hoi-truyen-thong": {
    "src": "./photos/cuoi-hoi-truyen-thong.webp",
    "caption": "Bộ tráp sơn son thếp vàng đựng trầu cau, bánh cốm, bánh phu thê trong lễ ăn hỏi cổ truyền",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "sinh-con-day-thang-thoi-noi": {
    "src": "./photos/sinh-con-day-thang-thoi-noi.webp",
    "caption": "Mâm cúng Mụ dịp Đầy tháng – Thôi nôi với 12 chén chè trôi nước và 12 đĩa xôi gấc",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "tuc-mung-tho": {
    "src": "./photos/tuc-mung-tho.webp",
    "caption": "Không gian lễ Mừng thọ ấm cúng với trà sen, bánh đào tiên và bức trướng tùng hạc",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "nghi-le-tang-ma": {
    "src": "./photos/nghi-le-tang-ma.webp",
    "caption": "Không gian tưởng niệm trang nghiêm với hoa cúc trắng, lư hương đồng và khăn tang cổ truyền",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "van-hoa-trau-cau-giao-tiep": {
    "src": "./photos/van-hoa-trau-cau-giao-tiep.webp",
    "caption": "Hộp trầu khảm trai, trầu têm cánh phượng, bình vôi cổ và ấm trà trong nếp giao tiếp Việt",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "le-hoi-dinh-lang": {
    "src": "./photos/le-hoi-dinh-lang.webp",
    "caption": "Kiến trúc đình làng Bắc Bộ mái đao cong cùng cờ ngũ sắc sân đình mùa lễ hội",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "khai-but-xin-chu": {
    "src": "./photos/khai-but-xin-chu.webp",
    "caption": "Bút lông, nghiên mực, giấy điều và cành đào thắm trong tục khai bút – xin chữ đầu xuân",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "cong-chieng-tay-nguyen": {
    "src": "./photos/cong-chieng-tay-nguyen.webp",
    "caption": "Dàn cồng chiêng đồng bên mái nhà rông Tây Nguyên — Di sản văn hóa phi vật thể UNESCO",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "le-cap-sac-nguoi-dao": {
    "src": "./photos/le-cap-sac-nguoi-dao.webp",
    "caption": "Áo lễ thêu thổ cẩm chàm đỏ, trống và chuông đồng trong nghi lễ Cấp sắc của người Dao",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "chol-chnam-thmay-khmer": {
    "src": "./photos/chol-chnam-thmay-khmer.webp",
    "caption": "Không gian chùa Phật giáo Nam tông Khmer rực rỡ hoa sen, đắp núi cát dịp Tết Chôl Chnăm Thmây",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "tet-thanh-minh": {
    "src": "./photos/tet-thanh-minh.webp",
    "caption": "Khu mộ cổ rêu phong được tảo mộ, dâng hoa cúc vàng và hương khói thanh tịnh dịp Thanh Minh",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "le-vu-lan-ram-thang-bay": {
    "src": "./photos/le-vu-lan-ram-thang-bay.webp",
    "caption": "Chùa Thiên Mụ bên sông Hương lung linh hoa đăng mùa lễ Vu Lan báo hiếu Rằm tháng Bảy",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "tet-nguyen-tieu": {
    "src": "./photos/tet-nguyen-tieu.webp",
    "caption": "Không gian nhang vòng và đèn lồng đỏ rực nắng sớm trong mùa Tết Nguyên Tiêu Rằm tháng Giêng",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "dong-tho-nhap-trach": {
    "src": "./photos/dong-tho-nhap-trach.webp",
    "caption": "Nếp nhà gỗ ba gian cổ truyền với mâm lễ an cư bên hiên nhà dịp Động thổ – Nhập trạch",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "mam-co-truyen-thong": {
    "src": "./photos/mam-co-truyen-thong.webp",
    "caption": "Mâm cỗ truyền thống Việt Nam bày trên mâm đồng theo lối bốn bát sáu đĩa hài hòa âm dương",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "le-hoi-kate-nguoi-cham": {
    "src": "./photos/le-hoi-kate-nguoi-cham.webp",
    "caption": "Tháp Pô Klong Garai cùng trống Paranưng, kèn Saranai và thổ cẩm Chăm trong đại lễ Katê",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "thuc-hanh-then-tay-nung-thai": {
    "src": "./photos/thuc-hanh-then-tay-nung-thai.webp",
    "caption": "Đàn Tính, chùm xóc nhạc và áo chàm trên hiên nhà sàn trong Thực hành Then Tày – Nùng – Thái",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "nghe-thuat-xoe-thai": {
    "src": "./photos/nghe-thuat-xoe-thai.webp",
    "caption": "Vòng múa Xòe Thái rộn ràng trong áo cóm, khăn piêu giữa thung lũng Tây Bắc buổi hoàng hôn",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "le-hoi-gau-tao-nguoi-mong": {
    "src": "./photos/le-hoi-gau-tao-nguoi-mong.webp",
    "caption": "Cây nêu, tiếng khèn Mông và sắc váy thổ cẩm giữa mùa hoa mận trắng trong Lễ hội Gầu Tào",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "gio-to-nghe-truyen-thong": {
    "src": "./photos/gio-to-nghe-truyen-thong.webp",
    "caption": "Nghệ nhân dâng hương trước ban thờ Tổ nghề bên các sản phẩm gốm và dụng cụ mộc cổ truyền",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "tuc-ket-cha-lang-xa": {
    "src": "./photos/tuc-ket-cha-lang-xa.webp",
    "caption": "Các cụ cao niên hai làng trao trầu cau kết nghĩa trên sân đình rợp cờ ngũ sắc vùng Kinh Bắc",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "nghe-thuat-uong-tra-viet": {
    "src": "./photos/nghe-thuat-uong-tra-viet.webp",
    "caption": "Nếp pha trà sen bằng ấm gốm cổ cùng chén quân và bánh đậu xanh bên hiên nhà truyền thống",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "quan-ho-bac-ninh": {
    "src": "./photos/quan-ho-bac-ninh.webp",
    "caption": "Liền anh liền chị trong áo tứ thân, nón quai thao hát Quan họ trên thuyền rồng ao làng Kinh Bắc",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "don-ca-tai-tu-nam-bo": {
    "src": "./photos/don-ca-tai-tu-nam-bo.webp",
    "caption": "Buổi hòa tấu Đờn ca tài tử Nam Bộ với đàn tranh, đàn kìm, đàn tỳ bà và đàn cò bên hiên nhà vườn",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "hat-xoan-phu-tho": {
    "src": "./photos/hat-xoan-phu-tho.webp",
    "caption": "Phường Xoan Phú Thọ trình diễn lối hát cửa đình đầu xuân trước sân đình cổ",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "cho-phien-cho-tet": {
    "src": "./photos/cho-phien-cho-tet.webp",
    "caption": "Chợ Tết làng quê bên cổng làng rêu phong với lá dong xanh, cành đào thắm và gốm sứ mộc mạc",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "tho-thanh-hoang-ong-dia-than-tai": {
    "src": "./photos/tho-thanh-hoang-ong-dia-than-tai.webp",
    "caption": "Ban thờ Ông Địa – Thần Tài chạm gỗ cùng cúc vạn thọ và mâm ngũ quả trong nếp nhà Nam Bộ",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "le-bo-ma-po-thi-gia-rai-ba-na": {
    "src": "./photos/le-bo-ma-po-thi-gia-rai-ba-na.webp",
    "caption": "Kiến trúc nhà mồ và tượng gỗ dân gian Tây Nguyên trong không gian Lễ Bỏ mả (Pơ thi)",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "le-cung-ben-nuoc-e-de": {
    "src": "./photos/le-cung-ben-nuoc-e-de.webp",
    "caption": "Nghi thức Cúng Bến nước của đồng bào Ê Đê bên máng tre, ché rượu cần và quả bầu lấy nước",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "le-hoi-ok-om-bok-khmer": {
    "src": "./photos/le-hoi-ok-om-bok-khmer.webp",
    "caption": "Đua ghe Ngo sôi động trên dòng sông Nam Bộ trong mùa Lễ hội Ok Om Bok của người Khmer",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  },
  "le-hoi-long-tong-tay-nung": {
    "src": "./photos/le-hoi-long-tong-tay-nung.webp",
    "caption": "Hội tung còn đầu xuân trên cánh đồng thung lũng trong Lễ hội Lồng Tồng người Tày – Nùng",
    "credit": "Ảnh minh họa biên tập Nếp Việt"
  }
,
      "le-khao-le-the-linh-hoang-sa": {"src": "./photos/le-khao-le-the-linh-hoang-sa.webp", "caption": "Lễ thả thuyền mô hình trong Lễ Khao lề thế lính Hoàng Sa tại đảo Lý Sơn", "credit": "Ảnh minh họa biên tập Nếp Việt"},
      "hoi-bai-choi-trung-bo": {"src": "./photos/hoi-bai-choi-trung-bo.webp", "caption": "Chòi tre và nghệ nhân hô hát Bài Chòi dân gian ngày Xuân miền Trung", "credit": "Ảnh minh họa biên tập Nếp Việt"},
      "ca-hue-song-huong": {"src": "./photos/ca-hue-song-huong.webp", "caption": "Nhã nhạc thính phòng Ca Huế trên thuyền rồng sông Hương lúc hoàng hôn", "credit": "Ảnh minh họa biên tập Nếp Việt"},
      "le-hoi-ba-chua-xu-nui-sam": {"src": "./photos/le-hoi-ba-chua-xu-nui-sam.webp", "caption": "Miếu Bà Chúa Xứ núi Sam (Châu Đốc, An Giang) trong mùa Lễ hội Vía Bà", "credit": "Ảnh minh họa biên tập Nếp Việt"},
      "le-cung-ong-ba-nam-bo": {"src": "./photos/le-cung-ong-ba-nam-bo.webp", "caption": "Mâm cúng đám giỗ truyền thống với thịt kho hột vịt, canh khổ qua và bánh tét Nam Bộ", "credit": "Ảnh minh họa biên tập Nếp Việt"},
      "tet-khu-cu-te-ha-nhi": {"src": "./photos/tet-khu-cu-te-ha-nhi.webp", "caption": "Đánh đu dây trong Tết Khu Cù Tê của người Hà Nhì giữa ruộng bậc thang Y Tý", "credit": "Ảnh minh họa biên tập Nếp Việt"},
      "le-mung-lua-moi-xo-dang": {"src": "./photos/le-mung-lua-moi-xo-dang.webp", "caption": "Lễ Mừng lúa mới (Káp Ka) của người Xơ Đăng bên nhà rông và ghè rượu cần", "credit": "Ảnh minh họa biên tập Nếp Việt"}
    ,
      "tranh-dan-gian-dong-ho": {"src": "./photos/tranh-dan-gian-dong-ho.webp", "caption": "Nghệ nhân làng Đông Hồ (Bắc Ninh) in ván khắc gỗ trên nền giấy điệp truyền thống", "credit": "Minh họa tư liệu Nếp Việt"},
      "nghe-gom-bat-trang": {"src": "./photos/nghe-gom-bat-trang.webp", "caption": "Nghệ nhân Bát Tràng vuốt tay tạo hình bình gốm hoa sen men lam trên bàn xoay cổ truyền", "credit": "Minh họa tư liệu Nếp Việt"},
      "mua-roi-nuoc-bac-bo": {"src": "./photos/mua-roi-nuoc-bac-bo.webp", "caption": "Sân khấu thủy đình múa rối nước Bắc Bộ với nhân vật chú Tễu và đôi rồng phun nước", "credit": "Minh họa tư liệu Nếp Việt"},
      "nha-nhac-cung-dinh-hue": {"src": "./photos/nha-nhac-cung-dinh-hue.webp", "caption": "Dàn Nhã nhạc cung đình Huế trình tấu trong không gian Đại Nội cổ kính", "credit": "Minh họa tư liệu Nếp Việt"},
      "ca-tru-hat-a-dao": {"src": "./photos/ca-tru-hat-a-dao.webp", "caption": "Canh hát Ca trù trong không gian đình cổ với ca nương gõ phách, kép đàn đáy và quan viên đánh trống chầu", "credit": "Minh họa tư liệu Nếp Việt"},
      "le-hoi-giong-phu-dong": {"src": "./photos/le-hoi-giong-phu-dong.webp", "caption": "Đám rước kiệu, ngựa bạch, cờ ngũ sắc và hoa tre trong Hội Gióng đền Phù Đổng", "credit": "Minh họa tư liệu Nếp Việt"},
      "tuc-nhuom-rang-den": {"src": "./photos/tuc-nhuom-rang-den.webp", "caption": "Khay hiện vật thẩm mỹ cổ truyền Bắc Bộ với nhựa cánh kiến, bình vôi gốm, trầu têm cánh phượng và gương đồng", "credit": "Minh họa tư liệu Nếp Việt"},
      "tuc-xong-dat-mung-tuoi": {"src": "./photos/tuc-xong-dat-mung-tuoi.webp", "caption": "Ông bà trao phong bao lì xì đỏ mừng tuổi con cháu sáng mùng Một Tết bên cành đào phai", "credit": "Minh họa tư liệu Nếp Việt"},
      "tet-thuong-nguyen-cung-sao": {"src": "./photos/tet-thuong-nguyen-cung-sao.webp", "caption": "Mâm lễ Tạ đất cuối năm và Rằm tháng Mười với gà trống luộc, xôi gấc, trầu cau và hoa cúc vàng", "credit": "Minh họa tư liệu Nếp Việt"},
      "nghe-gom-bau-truc-cham": {"src": "./photos/nghe-gom-bau-truc-cham.webp", "caption": "Nghệ nhân nữ người Chăm làng Bàu Trúc (Ninh Thuận) đi giật lùi nặn chum gốm bằng tay không bàn xoay", "credit": "Minh họa tư liệu Nếp Việt"},
      "le-hoi-dua-voi-buon-don": {"src": "./photos/le-hoi-dua-voi-buon-don.webp", "caption": "Nghi lễ cúng sức khỏe cho voi tại Buôn Đôn (Đắk Lắk) với rượu cần, chuối rừng và trang phục thổ cẩm M'nông", "credit": "Minh họa tư liệu Nếp Việt"},
      "le-hoi-cho-tinh-khau-vai": {"src": "./photos/le-hoi-cho-tinh-khau-vai.webp", "caption": "Đồng bào Nùng, Giáy, Mông trong trang phục thổ cẩm rực rỡ trẩy hội Chợ tình Khâu Vai giữa sương sớm cao nguyên đá", "credit": "Minh họa tư liệu Nếp Việt"}
    };
  const IMAGES = {
      hero: CUSTOM_PHOTOS['van-hoa-trau-cau-giao-tiep'].src,
      tet: CUSTOM_PHOTOS['tet-nguyen-dan'].src,
      dinh: CUSTOM_PHOTOS['le-hoi-dinh-lang'].src,
      cuoi: CUSTOM_PHOTOS['cuoi-hoi-truyen-thong'].src,
      taynguyen: CUSTOM_PHOTOS['cong-chieng-tay-nguyen'].src,
      kate: CUSTOM_PHOTOS['le-hoi-kate-nguoi-cham'].src,
      vulan: CUSTOM_PHOTOS['le-vu-lan-ram-thang-bay'].src
    };
  const CUSTOMS = [
      {
        id: 'tho-cung-to-tien',
        title: 'Thờ cúng Tổ tiên & Ngày Giỗ',
        subtitle: 'Đạo lý uống nước nhớ nguồn trong mỗi gia đình Việt',
        category: 'tin-nguong',
        lunarTime: 'Quanh năm · Ngày mất',
        image: IMAGES.dinh,
        icon: 'flame',
        summary: 'Phong tục cốt lõi nhất của người Việt, biểu hiện qua bàn thờ gia tiên tại gian giữa ngôi nhà và các kỳ cúng giỗ tưởng nhớ người đã khuất.',
        sections: [
          {
            heading: 'Ý nghĩa và vị trí trong gia đình',
            paragraphs: [
              {
                text: 'Thờ cúng tổ tiên là nét văn hóa tâm linh phổ quát, phản ánh đạo lý "uống nước nhớ nguồn" và sự gắn kết giữa các thế hệ trong gia tộc. Trong nếp nhà truyền thống, dù gia cảnh giàu hay nghèo, mỗi gia đình đều lập một bàn thờ trang trọng.',
                cites: ['pkb-1915', 'tnt-1997']
              },
              {
                text: 'Theo ghi chép cổ truyền, những nhà có điều kiện lập gia từ hoặc bản chi từ đường sẽ phụng thờ cao, tằng, tổ, khảo tại chính ban giữa; còn các ban phụ bên cạnh thờ Thổ công, Táo quân, Nghệ sư hay Bà Cô, Ông Mãnh.',
                cites: ['pkb-1915']
              }
            ]
          },
          {
            heading: 'Nghi lễ ngày Giỗ (Tiên thường & Chính kỵ)',
            paragraphs: [
              {
                text: 'Người Việt tổ chức giỗ đúng vào ngày mất (kỵ nhật) của người quá cố, chia thành hai buổi chính: lễ Tiên thường tổ chức vào chiều hôm trước để cáo yết và mời hương linh về dự, và lễ Chính kỵ diễn ra vào đúng ngày mất hôm sau.',
                cites: ['pkb-1915']
              },
              {
                text: 'Trong chu kỳ tưởng niệm, năm đầu tiên sau khi mất gọi là giỗ đầu (Tiểu tường), sang năm thứ hai làm giỗ hết (Đại tường), sau đó khoảng hai tháng chọn ngày làm lễ trừ phục để xả tang. Từ đó trở đi là giỗ thường hằng năm — cũng là dịp con cháu, họ hàng tề tựu sum vầy.',
                cites: ['pkb-1915', 'ta-1997']
              },
              {
                text: 'Các học giả xưa đều nhấn mạnh lòng thành hơn hình thức phô trương: từ đầu thế kỷ XIX, Phạm Đình Hổ đã phê bình thói vay mượn làm cỗ quá sức; Phan Kế Bính cũng đúc kết rằng có điều kiện thì mâm cao cỗ đầy, không có thì lưng cơm quả trứng cũng đủ tỏ lòng hiếu kính.',
                cites: ['pdh-vttb', 'pkb-1915']
              }
            ]
          }
        ],
        ritualSteps: [
          'Bao sái, dọn dẹp bàn thờ sạch sẽ, chuẩn bị hoa tươi, trầu cau, trà và rượu.',
          'Chiều hôm trước ngày mất làm lễ Tiên thường để mời tổ tiên về thụ hưởng.',
          'Sáng ngày Chính kỵ dâng mâm cỗ cúng gia tiên, thắp hương khấn vái và đọc tên người được giỗ.',
          'Con cháu, họ hàng quây quần thụ lộc và ôn lại kỷ niệm về người đã khuất.'
        ],
        regional: {
          bac: 'Đề cao chuẩn mực gia lễ, bàn thờ thường đặt ở gian chính giữa nhà ba gian; mâm cỗ giỗ truyền thống chú trọng sự cân đối bát đĩa (canh bóng, nem rán, gà luộc, xôi gấc).',
          trung: 'Giữ nét trang nghiêm, chịu ảnh hưởng rõ của lễ nghi cung đình Huế; lễ vật bày biện tinh tế, chỉn chu và coi trọng thứ bậc trong dòng họ.',
          nam: 'Không khí ấm cúng, phóng khoáng; chiều Tiên thường con cháu xa gần và hàng xóm thường sang phụ làm cỗ, mâm cúng hay có thịt kho hột vịt, khổ qua dồn thịt và bánh ít.'
        },
        pastVsPresent: {
          past: 'Nhà phú quý lập bản chi từ đường riêng, cúng đủ cả hai buổi Tiên thường và Chính kỵ, tổ chức cỗ bàn kéo dài để đãi họ hàng xa gần.',
          present: 'Nhiều gia đình đô thị gộp lễ gọn trong ngày cuối tuần gần ngày giỗ để con cháu đông đủ, giản lược vàng mã và chú trọng sự ấm cúng.'
        },
        myth: {
          claim: 'Làm giỗ bắt buộc phải mâm cao cỗ đầy mới thể hiện lòng hiếu thảo.',
          reality: 'Các sách phong tục kinh điển từ Phạm Đình Hổ đến Phan Kế Bính đều phản đối việc vay mượn làm cỗ phô trương, khẳng định cốt lõi của ngày giỗ là lòng thành kính và sự đoàn tụ gia đình.',
          cites: ['pdh-vttb', 'pkb-1915']
        },
        references: [
          { sourceId: 'pkb-1915', chapter: 'Chương Gia tộc — Mục Phụng sự tổ tôn & Kỵ nhật', detail: 'Trình bày cách bố trí bàn thờ, lễ Tiên thường, Chính kỵ và tinh thần tiết kiệm trong giỗ chạp.', quote: '“Nhà thường dân không có nhà thờ riêng thì thờ tại nhà mình ở. Dẫu nghèo thế nào cũng có một bàn thờ.”' },
          { sourceId: 'pdh-vttb', chapter: 'Mục Tế lễ', detail: 'Nhận xét về phong tục cúng giỗ đầu thế kỷ XIX và phê bình thói vay mượn làm cỗ đãi khách.' },
          { sourceId: 'ta-1997', chapter: 'Nếp cũ: Tín ngưỡng Việt Nam', detail: 'Phân tích vai trò của ngày giỗ họ như dịp hội tụ lớn nhất trong năm của dòng tộc.' },
          { sourceId: 'tnt-1997', chapter: 'Chương Văn hóa tổ chức đời sống tập thể', detail: 'Phân tích đạo lý uống nước nhớ nguồn và cấu trúc cộng đồng gia tộc.' }
        ]
      },
      {
        id: 'tin-nguong-hung-vuong',
        title: 'Tín ngưỡng thờ cúng Hùng Vương',
        subtitle: 'Biểu tượng cội nguồn dân tộc và Di sản nhân loại UNESCO',
        category: 'tin-nguong',
        lunarTime: 'Mùng 10 tháng 3 Âm lịch',
        image: IMAGES.dinh,
        icon: 'landmark',
        summary: 'Sự thăng hoa từ tục thờ cúng tổ tiên trong gia đình thành tín ngưỡng thờ Quốc Tổ chung của cả dân tộc Việt Nam.',
        sections: [
          {
            heading: 'Giá trị biểu tượng và sự công nhận quốc tế',
            paragraphs: [
              {
                text: 'Tín ngưỡng thờ cúng Hùng Vương tôn vinh các vị Vua Hùng — những người có công dựng nước Văn Lang, biểu tượng cho cội nguồn chung "đồng bào" của cộng đồng các dân tộc Việt Nam. Đây là minh chứng tiêu biểu cho việc mở rộng đạo lý hiếu kính từ phạm vi gia đình lên tầm quốc gia.',
                cites: ['unesco-2012', 'tnt-1997']
              },
              {
                text: 'Ngày 06/12/2012, UNESCO chính thức ghi danh "Tín ngưỡng thờ cúng Hùng Vương ở Phú Thọ" vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại, khẳng định sức sống bền bỉ của di sản trong đời sống tinh thần đương đại.',
                cites: ['unesco-2012']
              }
            ]
          },
          {
            heading: 'Thực hành nghi lễ Giỗ Tổ (10/3 Âm lịch)',
            paragraphs: [
              {
                text: 'Vì sử sách không ghi chép ngày mất cụ thể của từng vị Vua Hùng, ngày mùng 10 tháng 3 Âm lịch hằng năm được chọn làm ngày Giỗ Tổ chung để toàn dân hướng về Đất Tổ (Khu di tích lịch sử Đền Hùng, núi Nghĩa Lĩnh, Phú Thọ).',
                cites: ['unesco-2012']
              },
              {
                text: 'Lễ hội gồm hai phần gắn kết: Phần Lễ trang nghiêm với lễ rước kiệu của các làng xã quanh vùng, lễ dâng hương, lễ vật truyền thống (bánh chưng, bánh giầy); Phần Hội sôi nổi với hát Xoan Phú Thọ, thi gói bánh và các trò chơi dân gian.',
                cites: ['unesco-2012']
              }
            ]
          }
        ],
        ritualSteps: [
          'Các xã, phường vùng ven Đền Hùng tổ chức rước kiệu truyền thống về sân Trung tâm Lễ hội.',
          'Nghi thức dâng hương, hoa và lễ vật bánh chưng, bánh giầy tại Đền Thượng trên đỉnh núi Nghĩa Lĩnh.',
          'Đọc Chúc văn tưởng niệm công đức các Vua Hùng đã có công dựng nước.',
          'Trình diễn hát Xoan và sinh hoạt văn hóa cộng đồng tại các đền, miếu địa phương.'
        ],
        regional: {
          bac: 'Tâm điểm là Khu di tích lịch sử Đền Hùng (Phú Thọ) với hàng triệu lượt người hành hương mỗi dịp tháng Ba Âm lịch.',
          trung: 'Nhiều địa phương tổ chức lễ dâng hương tại các đền thờ Vua Hùng và nhà văn hóa cộng đồng, kết hợp sinh hoạt giáo dục lịch sử.',
          nam: 'Các đền thờ Vua Hùng tại TP. Hồ Chí Minh, Cần Thơ và Đồng Nai tổ chức lễ Giỗ Tổ long trọng với mâm ngũ quả và lễ vật đặc sản phương Nam.'
        },
        pastVsPresent: {
          past: 'Các làng xã vùng Đất Tổ luân phiên đảm nhiệm nghi lễ rước kiệu, tế tự và trình diễn hát Xoan theo hương ước cổ.',
          present: 'Trở thành ngày Quốc lễ toàn dân, thu hút hàng triệu lượt đồng bào trong nước và kiều bào hành hương về Phú Thọ.'
        },
        myth: {
          claim: 'Ngày mùng 10 tháng 3 là ngày mất lịch sử của Vua Hùng và UNESCO công nhận khu di tích Đền Hùng.',
          reality: 'Sử sách không ghi ngày mất của các Vua Hùng nên 10/3 là ngày Giỗ Tổ quy ước chung; đồng thời UNESCO ghi danh phần Tín ngưỡng (di sản phi vật thể), không phải riêng công trình kiến trúc Đền Hùng.',
          cites: ['unesco-2012']
        },
        references: [
          { sourceId: 'unesco-2012', chapter: 'Hồ sơ ghi danh Công ước 2003 (06/12/2012)', detail: 'Phân biệt rõ giá trị phi vật thể của tín ngưỡng thờ cúng Hùng Vương với di tích vật thể Đền Hùng.' },
          { sourceId: 'tnt-1997', chapter: 'Cơ sở văn hóa Việt Nam', detail: 'Phân tích sự mở rộng từ tín ngưỡng thờ cúng tổ tiên gia đình đến ý thức cộng đồng quốc gia – dân tộc.' }
        ]
      },
      {
        id: 'tin-nguong-tho-mau',
        title: 'Thực hành Tín ngưỡng thờ Mẫu Tam phủ',
        subtitle: 'Tín ngưỡng bản địa tôn vinh Thánh Mẫu và nghệ thuật Chầu văn',
        category: 'tin-nguong',
        lunarTime: 'Tháng 3 & Tháng 8 Âm lịch',
        image: IMAGES.dinh,
        icon: 'sun',
        summary: 'Tín ngưỡng dân gian bản địa của người Việt gắn với thiên nhiên, lòng biết ơn các vị Thánh Mẫu và hệ thống nghệ thuật tổng hợp Hầu đồng – Chầu văn.',
        sections: [
          {
            heading: 'Bản chất tín ngưỡng bản địa',
            paragraphs: [
              {
                text: 'Tín ngưỡng thờ Mẫu Tam phủ của người Việt tôn thờ các vị Thánh Mẫu cai quản ba miền vũ trụ: Thiên phủ (miền Trời), Địa phủ (miền Đất/Rừng núi) và Thoải phủ (miền Sông nước), cùng các vị anh hùng lịch sử có công với dân với nước được thần thánh hóa.',
                cites: ['unesco-2016', 'ta-1997']
              },
              {
                text: 'Ngày 01/12/2016, UNESCO chính thức ghi danh "Thực hành Tín ngưỡng thờ Mẫu Tam phủ của người Việt" vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại, ghi nhận giá trị nhân văn, sự gắn kết cộng đồng và đóng góp nghệ thuật đặc sắc.',
                cites: ['unesco-2016']
              }
            ]
          },
          {
            heading: 'Nghệ thuật tổng hợp Hầu đồng & Chầu văn',
            paragraphs: [
              {
                text: 'Thực hành cốt lõi của tín ngưỡng là nghi lễ Hầu đồng (lên đồng) diễn ra tại các đền, phủ linh thiêng (tiêu biểu như quần thể Phủ Dầy, Nam Định), kết hợp hài hòa giữa âm nhạc Chầu văn (hát văn), trang phục truyền thống, vũ đạo và lễ vật.',
                cites: ['unesco-2016']
              },
              {
                text: 'Trước khi được UNESCO ghi danh, năm 2012 "Nghi lễ Chầu văn của người Việt tỉnh Nam Định" đã được công nhận là Di sản văn hóa phi vật thể quốc gia. Từ năm 2018, Bộ VHTTDL chỉ đạo chỉ tổ chức hầu đồng tại cơ sở tín ngưỡng đủ điều kiện, tránh thương mại hóa hay sân khấu hóa sai lệch.',
                cites: ['unesco-2016']
              }
            ]
          }
        ],
        ritualSteps: [
          'Chuẩn bị lễ vật thanh tịnh (hoa quả, oản, trà, trầu cau) dâng tại các ban thờ trong đền, phủ.',
          'Cung văn tấu nhạc (đàn nguyệt, phách, trống, sáo) và hát các bản văn ca ngợi công đức từng giá Thánh.',
          'Thanh đồng thực hiện các giá hầu với trang phục sắc màu tương ứng từng phủ (đỏ, xanh, trắng, vàng).',
          'Phát lộc cuối giá hầu như biểu tượng của sự sẻ chia phúc lành và gắn kết cộng đồng.'
        ],
        regional: {
          bac: 'Cái nôi phát triển mạnh mẽ nhất, tập trung tại đồng bằng Bắc Bộ (Nam Định, Hà Nội, Hưng Yên, Hải Dương) với hệ thống đền, phủ dày đặc.',
          trung: 'Tiếp biến với văn hóa địa phương tại Huế (điện Hòn Chén) và duyên hải miền Trung, hòa quyện giữa thờ Mẫu Việt và tín ngưỡng Thiên Y A Na.',
          nam: 'Giao thoa hài hòa với tục thờ Bà Chúa Xứ, Linh Sơn Thánh Mẫu và Bà Ngũ Hành, mang sắc thái cởi mở và gần gũi.'
        },
        pastVsPresent: {
          past: 'Truyền thừa chủ yếu trong không gian đền phủ dân gian, có giai đoạn bị nhìn nhận khắt khe và thu hẹp thực hành.',
          present: 'Được UNESCO vinh danh, bảo tồn bài bản về âm nhạc Chầu văn và trang phục, song cần giữ nghiêm ranh giới tránh mê tín và trục lợi.'
        },
        myth: {
          claim: 'Hầu đồng là hoạt động bói toán mê tín hoặc có thể trình diễn tự do trên mọi sân khấu thương mại.',
          reality: 'Trong hồ sơ UNESCO, Hầu đồng là thực hành tín ngưỡng dân gian mang tính nghệ thuật – tâm linh nhân văn (cầu sức khỏe, bình an, tưởng nhớ anh hùng dân tộc) và phải được thực hành đúng không gian thiêng tại đền, phủ.',
          cites: ['unesco-2016']
        },
        references: [
          { sourceId: 'unesco-2016', chapter: 'Hồ sơ UNESCO (01/12/2016) & Chỉ đạo Bộ VHTTDL (2018)', detail: 'Ghi nhận giá trị nghệ thuật Chầu văn, trang phục, vũ đạo và định hướng bảo tồn tại cơ sở thờ tự.' },
          { sourceId: 'ta-1997', chapter: 'Nếp cũ: Tín ngưỡng Việt Nam', detail: 'Khảo cứu hệ thống điện thần Tam phủ – Tứ phủ và các lễ hội đền phủ dân gian.' }
        ]
      },
      {
        id: 'le-hoi-cau-ngu-ca-ong',
        title: 'Lễ hội Cầu Ngư & Tín ngưỡng thờ Cá Ông',
        subtitle: 'Tín ngưỡng biển thiêng liêng của ngư dân duyên hải Trung – Nam Bộ',
        category: 'tin-nguong',
        lunarTime: 'Đầu mùa vụ đánh bắt (Tháng Giêng – Tháng Tư Âm lịch)',
        image: IMAGES.dinh,
        icon: 'waves',
        summary: 'Lễ trọng lớn nhất trong năm của cư dân làng chài ven biển, tri ân Nam Hải Tướng quân (Cá Ông) và cầu mong trời yên bể lặng, tôm cá đầy khoang.',
        sections: [
          {
            heading: 'Nguồn gốc tục thờ Cá Ông và vị thế Di sản',
            paragraphs: [
              {
                text: 'Lễ hội Cầu Ngư bắt nguồn từ tín ngưỡng thờ cúng Cá Ông (cá voi — được ngư dân tôn xưng là Nam Hải Tướng quân), vị thần linh thiêng thường cứu giúp tàu thuyền vượt qua sóng gió. Khi có Cá Ông lụy (dạt bờ), dân làng chài tổ chức tang lễ trọng thể, an táng và sau này đưa di cốt vào lăng vạn thờ phụng.',
                cites: ['bvhttdl-caungu']
              },
              {
                text: 'Lễ hội Cầu Ngư tại nhiều địa phương đã được Bộ Văn hóa, Thể thao và Du lịch đưa vào Danh mục Di sản văn hóa phi vật thể quốc gia, tiêu biểu như Đà Nẵng (Quyết định 829/QĐ-BVHTTDL năm 2016), Phan Thiết (2019) và vạn đầm Xương Lý (Quyết định 3994/QĐ-BVHTTDL năm 2024).',
                cites: ['bvhttdl-caungu']
              }
            ]
          },
          {
            heading: 'Phần Lễ Nghinh Ông và diễn xướng Hò Bả trạo',
            paragraphs: [
              {
                text: 'Phần Lễ gồm lễ cúng trần thiết bài vị, lễ Nghinh Ông (có nơi thực hiện cả trên biển lẫn trên bờ gọi là nghinh thủy lục) với đoàn thuyền rước kiệu ra khơi và đại lễ tế thần tại lăng Ông.',
                cites: ['bvhttdl-caungu']
              },
              {
                text: 'Nét đặc sắc nhất của Phần Hội là loại hình múa hát Bả trạo — hoạt cảnh diễn xướng mô phỏng con thuyền và nhịp chèo của ngư dân lao động trên biển hoặc tiễn đưa linh hồn, kết hợp cùng hát bội xây chầu và đua thuyền truyền thống.',
                cites: ['bvhttdl-caungu']
              }
            ]
          }
        ],
        ritualSteps: [
          'Lễ cúng trần thiết bài vị và chuẩn bị nghi trượng tại lăng Ông (dinh vạn).',
          'Lễ Nghinh Ông: Rước kiệu Nam Hải Tướng quân xuống thuyền lớn ra khơi cùng đoàn ghe tháp tùng, sau đó rước về lăng.',
          'Đại lễ tế thần cầu "trời yên bể lặng, mưa thuận gió hòa" cho vụ cá mới.',
          'Phần Hội với diễn xướng Hò Bả trạo, hát bội và các môn thể thao biển.'
        ],
        regional: {
          bac: 'Cư dân ven biển Bắc Bộ chủ yếu gắn với tục thờ Tứ vị Thánh Nương và lễ hội đua thuyền đầu xuân.',
          trung: 'Trung tâm rực rỡ nhất của Lễ hội Cầu Ngư (Đà Nẵng, Quảng Nam, Bình Định, Khánh Hòa, Phan Thiết) với nghệ thuật Hò Bả trạo đặc trưng.',
          nam: 'Phổ biến dưới tên gọi Lễ hội Nghinh Ông (Cần Giờ, Vũng Tàu, Bến Tre, Kiên Giang) quy mô lớn, rực rỡ cờ hoa trên biển.'
        },
        pastVsPresent: {
          past: 'Hoàn toàn gắn với thiết chế vạn chài truyền thống, quy định chặt chẽ việc để tang khi Cá Ông lụy và giữ hương ước biển.',
          present: 'Kết hợp hài hòa giữa bảo tồn di sản văn hóa phi vật thể với bảo vệ đa dạng sinh học biển, hạn chế rác thải nhựa và không thả túi nilon xuống biển.'
        },
        myth: {
          claim: 'Lễ hội Cầu Ngư chỉ là hoạt động cầu may mang tính địa phương nhỏ lẻ.',
          reality: 'Đây là lễ trọng lớn nhất năm của cả cộng đồng cư dân biển Trung – Nam Bộ, được ghi danh Di sản văn hóa phi vật thể quốc gia tại nhiều tỉnh thành và đóng vai trò gắn kết cộng đồng trước rủi ro nghề biển.',
          cites: ['bvhttdl-caungu']
        },
        references: [
          { sourceId: 'bvhttdl-caungu', chapter: 'QĐ 829/QĐ-BVHTTDL (2016) & QĐ 3994/QĐ-BVHTTDL (2024)', detail: 'Ghi danh Lễ hội Cầu Ngư Đà Nẵng, Phan Thiết, vạn đầm Xương Lý; mô tả lễ Nghinh Ông và diễn xướng Hò Bả trạo.' }
        ]
      },
      {
        id: 'tet-nguyen-dan',
        title: 'Tết Nguyên Đán cổ truyền',
        subtitle: 'Lễ tiết lớn nhất trong năm của nền văn minh lúa nước',
        category: 'le-tet',
        lunarTime: '23 tháng Chạp – Mùng 7 tháng Giêng',
        image: IMAGES.tet,
        icon: 'sparkles',
        summary: 'Dịp đoàn tụ thiêng liêng nhất của người Việt, đánh dấu sự giao hòa giữa năm cũ và năm mới với hệ thống phong tục phong phú từ cúng Ông Táo đến hạ nêu.',
        sections: [
          {
            heading: 'Ý nghĩa giao thời và đoàn viên',
            paragraphs: [
              {
                text: 'Tết Nguyên Đán gắn chặt với chu kỳ canh tác của nền văn minh lúa nước, là thời điểm đất trời giao hòa, con người tạm gác công việc đồng áng để tưởng nhớ tổ tiên, sum họp gia đình và gửi gắm ước vọng về một năm mới mưa thuận gió hòa, an khang thịnh vượng.',
                cites: ['tnt-1997', 'nt-1970']
              },
              {
                text: 'Không khí Tết khởi đầu từ lễ tiễn Ông Công Ông Táo (23 tháng Chạp), nối tiếp bằng lễ tảo mộ, gói bánh chưng (hoặc bánh tét), dọn dẹp trang hoàng bàn thờ và bữa cơm Tất niên chiều 30 Tết.',
                cites: ['pkb-1915', 'nt-1970']
              }
            ]
          },
          {
            heading: 'Những phong tục tiêu biểu đầu năm mới',
            paragraphs: [
              {
                text: 'Vào thời khắc Giao thừa, các gia đình làm lễ Trừ tịch ngoài trời và trong nhà để tiễn năm cũ, đón năm mới. Sáng mùng 1, người Việt coi trọng tục xông đất (chọn người hợp tuổi, tính tình xởi lởi đến chúc Tết đầu tiên), xuất hành hái lộc và chúc Tết ông bà cha mẹ.',
                cites: ['pkb-1915', 'nt-1970']
              },
              {
                text: 'Tục mừng tuổi (lì xì) đầu năm bằng phong bao đỏ tượng trưng cho lời chúc sức khỏe, học hành tấn tới cho trẻ nhỏ và trường thọ cho người cao tuổi.',
                cites: ['nt-1970', 'tnt-1997']
              }
            ]
          }
        ],
        ritualSteps: [
          'Ngày 23 tháng Chạp: Cúng tiễn Táo quân về trời và dọn dẹp nhà cửa, bàn thờ.',
          'Ngày 28–30 Tết: Gói và luộc bánh chưng/bánh tét, bày mâm ngũ quả, cúng Tất niên đón tổ tiên.',
          'Đêm Giao thừa: Cúng Trừ tịch chuyển giao năm cũ – năm mới, đón khách xông đất.',
          'Mùng 1–3 Tết: Chúc Tết nội ngoại ("Mùng 1 Tết cha, mùng 2 Tết mẹ, mùng 3 Tết thầy"), mừng tuổi và lễ hóa vàng.'
        ],
        regional: {
          bac: 'Đặc trưng hoa đào phai, bánh chưng vuông, thịt đông, dưa hành, canh măng khô; mâm ngũ quả thường có chuối xanh ôm lấy bưởi hoặc phật thủ theo ngũ hành.',
          trung: 'Chịu ảnh hưởng tinh tế của ẩm thực cung đình: bánh tét, dưa món củ kiệu, thịt ngâm nước mắm; chuộng hoa mai vàng hoặc hoa cúc đại đóa.',
          nam: 'Rực rỡ hoa mai vàng, mâm ngũ quả "Cầu – Dừa – Đủ – Xoài" (kiêng chuối, cam, lê theo cách đọc chệch âm), mâm cỗ không thể thiếu thịt kho hột vịt và canh khổ qua.'
        },
        pastVsPresent: {
          past: 'Dựng cây nêu ngày 23 tháng Chạp, treo tranh Tết Đông Hồ/Hàng Trống, đốt pháo đêm Giao thừa và kiêng quét nhà suốt ba ngày Tết.',
          present: 'Thay pháo nổ bằng pháo hoa nghệ thuật, nhiều gia đình kết hợp thăm thân với du lịch đầu xuân nhưng vẫn giữ trọn bữa cơm Tất niên và lễ cúng gia tiên.'
        },
        myth: {
          claim: 'Phong bao lì xì càng nhiều tiền càng mang lại nhiều may mắn.',
          reality: 'Trong tập tục cổ truyền, tiền mừng tuổi đầu năm mang ý nghĩa tượng trưng cho lộc xuân và lời chúc bình an (xưa chỉ là vài đồng tiền mới buộc chỉ đỏ), không đặt nặng giá trị vật chất.',
          cites: ['nt-1970']
        },
        references: [
          { sourceId: 'pkb-1915', chapter: 'Chương Tứ thời — Mục Tết Nguyên Đán', detail: 'Ghi chép chi tiết lễ Trừ tịch, xông đất, chúc Tết và các lễ tiết tháng Giêng.' },
          { sourceId: 'nt-1970', chapter: 'Đất lề quê thói — Phần Lễ Tết', detail: 'Khảo cứu toàn diện phong tục chuẩn bị Tết, ẩm thực cổ truyền và tục mừng tuổi.' },
          { sourceId: 'tnt-1997', chapter: 'Cơ sở văn hóa Việt Nam', detail: 'Giải thích triết lý nông nghiệp, ngũ hành và tính cộng đồng trong Tết Nguyên Đán.' }
        ]
      },
      {
        id: 'ong-cong-ong-tao',
        title: 'Lễ cúng Ông Công Ông Táo',
        subtitle: 'Nghi lễ tiễn Táo Quân chầu trời mở đầu không khí Tết',
        category: 'le-tet',
        lunarTime: '23 tháng Chạp Âm lịch',
        image: IMAGES.tet,
        icon: 'flame-kindling',
        summary: 'Ngày 23 tháng Chạp hằng năm, các gia đình Việt làm lễ tiễn Táo Quân lên thiên đình báo cáo việc bếp núc, gia đạo trong năm, đánh dấu thời điểm bắt đầu dọn dẹp đón Tết.',
        sections: [
          {
            heading: 'Ý nghĩa tín ngưỡng bếp lửa và gia đạo',
            paragraphs: [
              {
                text: 'Trong tâm thức người Việt, Táo Quân (gồm hai ông một bà — Thổ Công, Thổ Địa, Thổ Kỳ) là vị thần trông coi bếp lửa, giữ gìn nếp nhà và chứng giám mọi việc thiện ác trong gia đình suốt cả năm.',
                cites: ['nt-1970', 'ta-1997']
              },
              {
                text: 'Vào ngày 23 tháng Chạp Âm lịch, các gia đình dọn dẹp nhà cửa, bao sái bàn thờ sạch sẽ và làm lễ tiễn Ông Công, Ông Táo cưỡi cá chép lên thiên đình tâu với Ngọc Hoàng, gửi gắm mong ước những điều tốt lành cho năm mới.',
                cites: ['nt-1970']
              }
            ]
          },
          {
            heading: 'Lễ vật và tục phóng sinh cá chép',
            paragraphs: [
              {
                text: 'Lễ vật truyền thống thường có bộ mũ áo, hia giấy Táo Quân, mâm cỗ mặn hoặc chay (xôi gấc, gà luộc, nem, giò) cùng cá chép sống (phổ biến ở miền Bắc) hoặc cá chép giấy, bánh kẹo ngọt như chè trôi nước, kẹo mè xửng để Táo Quân "nói lời ngọt ngào".',
                cites: ['nt-1970', 'ta-1997']
              }
            ]
          }
        ],
        ritualSteps: [
          'Dọn dẹp sạch sẽ khu vực bếp, nhà cửa và tỉa chân nhang trên bàn thờ.',
          'Bày mâm cúng và làm lễ tiễn Táo Quân trước giờ Ngọ (12 giờ trưa) ngày 23 tháng Chạp.',
          'Hóa bộ mũ áo giấy gọn gàng, an toàn.',
          'Mang cá chép sống ra ao, hồ, sông nước sạch để phóng sinh nhẹ nhàng (không vứt túi nilon xuống nước).'
        ],
        regional: {
          bac: 'Phổ biến nhất là cúng cá chép đỏ sống thả trong chậu nước rồi mang ra sông hồ phóng sinh, kèm mâm cỗ truyền thống và bộ mũ áo Táo Quân.',
          trung: 'Thường cúng ngựa giấy có yên cương đầy đủ thay vì cá chép sống, kèm mâm cỗ trang trọng và lễ vật địa phương.',
          nam: 'Chuộng cúng vào buổi tối ngày 23 tháng Chạp, lễ vật thường có đĩa "cò bay ngựa chạy" bằng giấy, chè trôi nước và bánh kẹo thèo lèo cứt chuột.'
        },
        pastVsPresent: {
          past: 'Gắn liền với lễ dựng cây nêu trước sân nhà để xua đuổi tà khí trong thời gian Táo Quân vắng nhà lên thiên đình.',
          present: 'Giữ nguyên nghi lễ cúng tiễn và phóng sinh cá chép, đồng thời chú trọng bảo vệ môi trường nước khi thả cá và hạn chế đốt nhiều vàng mã.'
        },
        myth: {
          claim: 'Phải cúng Ông Công Ông Táo thật to với thật nhiều vàng mã thì mới được báo cáo tốt.',
          reality: 'Sách phong tục nhấn mạnh lòng thành và sự gọn gàng, sạch sẽ của gian bếp – gia đạo mới là điều cốt lõi; lễ chay hay mặn đều tùy tâm gia chủ.',
          cites: ['nt-1970']
        },
        references: [
          { sourceId: 'nt-1970', chapter: 'Đất lề quê thói — Mục Tết Ông Táo', detail: 'Mô tả nghi thức tiễn Táo Quân ngày 23 tháng Chạp, lễ vật ba miền và ý nghĩa bếp lửa gia đình.' },
          { sourceId: 'ta-1997', chapter: 'Nếp cũ: Tín ngưỡng Việt Nam', detail: 'Phân tích tích truyện và vai trò của bộ ba Thổ Công – Táo Quân trong tín ngưỡng dân gian.' }
        ]
      },
      {
        id: 'tet-han-thuc',
        title: 'Tết Hàn Thực (Mùng 3 tháng 3)',
        subtitle: 'Tết bánh trôi bánh chay mang đậm dấu ấn bản địa Việt Nam',
        category: 'le-tet',
        lunarTime: 'Mùng 3 tháng 3 Âm lịch',
        image: IMAGES.tet,
        icon: 'circle-dot',
        summary: 'Diễn ra vào mùng 3 tháng 3 Âm lịch, người Việt sáng tạo nét riêng với tục làm bánh trôi, bánh chay dâng cúng tổ tiên, biến lễ cổ thành ngày Tết hướng về cội nguồn.',
        sections: [
          {
            heading: 'Sự bản địa hóa độc đáo của người Việt',
            paragraphs: [
              {
                text: 'Dù tên gọi "Hàn thực" (ăn đồ nguội) bắt nguồn từ điển tích Giới Tử Thôi thời Xuân Thu ở Trung Hoa, người Việt không giữ tục kiêng đốt lửa ba ngày mà chỉ giữ ý nghĩa tưởng nhớ tiền nhân, đồng thời sáng tạo ra món bánh trôi, bánh chay bằng bột gạo nếp đặc trưng của nền văn minh lúa nước.',
                cites: ['nt-1970', 'tnt-1997']
              },
              {
                text: 'Mỗi dịp mùng 3 tháng 3, các gia đình quây quần nặn những viên bánh trôi trắng tròn nhân đường phên và bánh chay nhân đậu xanh ăn cùng nước đường sánh thơm mùi hoa bưởi để dâng lên bàn thờ gia tiên.',
                cites: ['nt-1970']
              }
            ]
          }
        ],
        ritualSteps: [
          'Chuẩn bị bột gạo nếp xay mịn, đường phên cắt hạt lựu, đậu xanh đồ chín và vừng rang.',
          'Nặn bánh trôi luộc nổi trên nước sôi rồi vớt ra nước nguội; nấu bánh chay chan nước đường bột sắn.',
          'Dâng 3 hoặc 5 bát bánh trôi, bánh chay cùng hương hoa, trà nước lên bàn thờ gia tiên.',
          'Cả gia đình cùng quây quần thưởng thức hương vị thanh mát của mùa xuân.'
        ],
        regional: {
          bac: 'Phổ biến sâu rộng nhất tại đồng bằng Bắc Bộ với cặp đôi bánh trôi (không nước, rắc vừng) và bánh chay (chan nước đường hoa bưởi).',
          trung: 'Nhiều gia đình kết hợp cúng bánh trôi hoặc chè trôi nước cùng dịp đi tảo mộ tiết Thanh Minh gần kề.',
          nam: 'Ít gọi là Tết Hàn Thực hơn miền Bắc nhưng vẫn giữ truyền thống nấu chè trôi nước gừng ấm trong các dịp cúng lễ gia tiên.'
        },
        pastVsPresent: {
          past: 'Các gia đình tự ngâm gạo nếp, xay bột nước bằng cối đá và ép ráo từ hôm trước để kịp làm bánh cúng sáng mùng 3.',
          present: 'Giữ nguyên tục cúng bánh trôi, bánh chay; nhiều gia đình trẻ và trường học biến việc nặn bánh ngũ sắc thành hoạt động giáo dục văn hóa cho trẻ nhỏ.'
        },
        myth: {
          claim: 'Ngày Tết Hàn Thực ở Việt Nam phải kiêng hoàn toàn việc nhóm lửa nấu ăn.',
          reality: 'Người Việt từ lâu đã bản địa hóa lễ này: vẫn đun nấu bình thường, chỉ dâng cúng đồ nguội đặc trưng là bánh trôi, bánh chay để tưởng nhớ ông bà tổ tiên.',
          cites: ['nt-1970', 'tnt-1997']
        },
        references: [
          { sourceId: 'nt-1970', chapter: 'Đất lề quê thói — Mục Tết Hàn Thực', detail: 'Ghi chép cách làm bánh trôi, bánh chay và sự khác biệt giữa tục Hàn Thực Việt Nam với điển tích cổ.' },
          { sourceId: 'tnt-1997', chapter: 'Cơ sở văn hóa Việt Nam', detail: 'Minh họa cơ chế tiếp biến văn hóa chọn lọc của người Việt qua lễ Tết Hàn Thực.' }
        ]
      },
      {
        id: 'tet-doan-ngo',
        title: 'Tết Đoan Ngọ (Mùng 5 tháng 5)',
        subtitle: 'Lễ tiết giữa hè kết hợp tín ngưỡng và y học dân gian',
        category: 'le-tet',
        lunarTime: 'Mùng 5 tháng 5 Âm lịch',
        image: IMAGES.tet,
        icon: 'sun-medium',
        summary: 'Lễ tiết quan trọng thứ hai sau Tết Nguyên Đán, nổi bật với tục ăn cơm rượu nếp "giết sâu bọ", cúng hoa quả mùa hè và hái lá thuốc mồng 5.',
        sections: [
          {
            heading: 'Nguồn gốc tên gọi và ý nghĩa tiết khí',
            paragraphs: [
              {
                text: 'Tết Đoan Ngọ (còn gọi là Tết Đoan Dương) diễn ra vào mùng 5 tháng 5 Âm lịch. "Đoan" nghĩa là mở đầu, "Ngọ" là giữa trưa hay "Dương" là mặt trời — chỉ thời điểm dương khí thịnh nhất trong năm, khi thời tiết chuyển sang nắng nóng dễ phát sinh dịch bệnh.',
                cites: ['nt-1970']
              },
              {
                text: 'Thay vì chỉ mang màu sắc điển tích phương Bắc, người Việt đã bản địa hóa Tết Đoan Ngọ thành ngày lễ chăm sóc sức khỏe, gắn chặt với nhịp điệu nông nghiệp, mùa quả chín và tri thức y học dân gian.',
                cites: ['nt-1970', 'pkb-1915']
              }
            ]
          },
          {
            heading: 'Tục "giết sâu bọ" và hái lá mồng 5',
            paragraphs: [
              {
                text: 'Theo ghi chép trong Đất lề quê thói của Nhất Thanh, từ sáng sớm khi mới ngủ dậy, người dân ăn cơm rượu nếp, mận, đào, trứng luộc, kê và uống chút rượu hòa thuốc dân gian để "giết sâu bọ" (kích thích tiêu hóa, trừ ký sinh trùng đường ruột). Phan Kế Bính còn liệt kê thêm quả muỗm và nước dừa.',
                cites: ['nt-1970', 'pkb-1915']
              },
              {
                text: 'Đến giờ Ngọ (chính trưa), các gia đình bày cỗ cúng gia tiên — tháng 5 đúng mùa dưa hấu nên thường có dưa hấu ăn cùng đường cát giải nhiệt. Sau lễ cúng, nhiều vùng quê rủ nhau đi hái lá mồng 5 (ngải cứu, ích mẫu, lá cối xay, lá muỗm, lá vối...) đem phơi khô để nấu nước uống hoặc xông phòng bệnh.',
                cites: ['nt-1970']
              }
            ]
          }
        ],
        ritualSteps: [
          'Sáng sớm: Ăn cơm rượu nếp, mận, vải hoặc bánh gio (bánh ú tro) khi bụng đói để "giết sâu bọ".',
          'Giờ Ngọ (12 giờ trưa): Dâng mâm cúng gia tiên với hoa quả mùa hè, dưa hấu và món ăn đặc trưng từng miền.',
          'Buổi trưa – chiều: Hái các loại lá thảo mộc phơi nắng lấy dược tính tốt nhất để dùng quanh năm.'
        ],
        regional: {
          bac: 'Ưa chuộng cơm rượu nếp cái hoa vàng, nếp cẩm, bánh gio chấm mật mía, mận hậu và vải thiều đầu mùa.',
          trung: 'Ngoài cơm rượu và bánh tro, nhiều gia đình miền Trung (đặc biệt tại Huế, Nghệ An, Đà Nẵng) có tục ăn thịt vịt luộc hoặc xáo vịt, chè kê để giải nhiệt.',
          nam: 'Mâm cúng trù phú với bánh ú bá trạng, bánh ú nước tro, cơm rượu viên tròn, chè trôi nước và trái cây miệt vườn (xoài, chôm chôm, măng cụt).'
        },
        pastVsPresent: {
          past: 'Nổi bật với tục nhuộm móng tay bằng lá móng cho trẻ nhỏ, treo bó lá ngải cứu trước cửa và đi hái lá thuốc đúng giờ Ngọ.',
          present: 'Tục nhuộm lá móng đã ít dần ở đô thị nhưng ăn cơm rượu nếp, bánh gio, trái cây đầu mùa và mâm cúng giờ Ngọ vẫn được duy trì rộng rãi.'
        },
        myth: {
          claim: 'Tết Đoan Ngọ ở Việt Nam chủ yếu để tưởng niệm Khuất Nguyên.',
          reality: 'Trong đời sống người Việt, Tết Đoan Ngọ là ngày lễ chăm sóc sức khỏe giữa hè ("giết sâu bọ"), thưởng thức hoa quả mùa vụ và thu hái thảo dược theo tri thức bản địa.',
          cites: ['nt-1970', 'pkb-1915']
        },
        references: [
          { sourceId: 'nt-1970', chapter: 'Đất lề quê thói — Mục Tết Đoan Ngọ', detail: 'Mô tả chi tiết các món ăn sáng sớm diệt sâu bọ, dưa hấu đường cát và tục hái lá mồng 5.' },
          { sourceId: 'pkb-1915', chapter: 'Việt Nam phong tục — Chương Tứ thời', detail: 'Ghi nhận các thức quả mùa hè (mận, muỗm, nước dừa) và nếp cúng lễ ngày mùng 5 tháng 5.' }
        ]
      },
      {
        id: 'tet-trung-thu',
        title: 'Tết Trung Thu (Rằm tháng 8)',
        subtitle: 'Tết Đoàn viên, trông trăng và lễ hội dành cho thiếu nhi',
        category: 'le-tet',
        lunarTime: 'Ngày 15 tháng 8 Âm lịch',
        image: IMAGES.tet,
        icon: 'moon-star',
        summary: 'Dịp lễ giữa mùa thu khi trăng tròn và sáng nhất trong năm, kết hợp giữa nghi lễ tạ ơn mùa màng, sum họp gia đình và đêm hội rước đèn phá cỗ của trẻ nhỏ.',
        sections: [
          {
            heading: 'Ý nghĩa nông nghiệp và Tết Đoàn viên',
            paragraphs: [
              {
                text: 'Diễn ra vào rằm tháng 8 Âm lịch — giữa tiết thu mát mẻ khi công việc đồng áng tạm ngơi, Tết Trung Thu là dịp người dân ngắm trăng dự đoán mùa màng và thời tiết, đồng thời bày mâm cỗ tạ ơn trời đất, tổ tiên và sum họp gia đình.',
                cites: ['nt-1970', 'tnt-1997']
              },
              {
                text: 'Mâm cỗ trông trăng cổ truyền gồm bánh nướng, bánh dẻo hình tròn (tượng trưng cho mặt trăng viên mãn), cốm xanh mùa thu, bưởi, hồng đỏ, na, chuối tiêu và tiến sĩ giấy (biểu tượng khuyến học xưa).',
                cites: ['nt-1970']
              }
            ]
          },
          {
            heading: 'Đêm hội rước đèn và múa lân của thiếu nhi',
            paragraphs: [
              {
                text: 'Khác với nhiều nước đồng văn, Tết Trung Thu Việt Nam đặc biệt gắn bó với thiếu nhi qua hình ảnh rước đèn ông sao, đèn kéo quân, mặt nạ giấy bồi, trống ếch và múa lân sư rồng rộn ràng khắp phố phường, thôn xóm.',
                cites: ['nt-1970', 'ta-1997']
              }
            ]
          }
        ],
        ritualSteps: [
          'Chiều rằm tháng 8: Cúng gia tiên bằng bánh Trung thu, trà sen và hoa quả mùa thu.',
          'Tối rằm: Bày mâm cỗ trông trăng ngoài sân (bưởi tỉa hình chó bông, hồng, na, cốm, bánh nướng, bánh dẻo).',
          'Trẻ em rước đèn ông sao, xem múa lân và cùng cả nhà phá cỗ khi trăng lên cao.'
        ],
        regional: {
          bac: 'Gắn liền với hương vị cốm làng Vòng, bánh nướng bánh dẻo cổ truyền, phố đèn lồng Hàng Mã (Hà Nội) và tục làm tiến sĩ giấy.',
          trung: 'Rực rỡ đêm rằm phố cổ Hội An với đèn lồng thủ công, thả hoa đăng trên sông Hoài và múa lân truyền thống.',
          nam: 'Náo nhiệt các đoàn lân sư rồng tại khu vực Chợ Lớn (TP.HCM) và khắp miền Tây, mâm cỗ thêm bánh pía và trái cây miệt vườn.'
        },
        pastVsPresent: {
          past: 'Trẻ em tự chẻ tre dán giấy bóng kính làm đèn ông sao, chơi hạt bưởi xâu dây đốt sáng và nghe hát trống quân đêm trăng.',
          present: 'Đa dạng mẫu bánh và đèn lồng hiện đại; nhiều cộng đồng, bảo tàng đang khôi phục đồ chơi Trung Thu thủ công (đèn kéo quân, mặt nạ giấy bồi).'
        },
        myth: {
          claim: 'Tết Trung Thu xưa chỉ dành riêng cho trẻ em vui chơi.',
          reality: 'Trong truyền thống, đây vừa là Tết thiếu nhi vừa là Tết Đoàn viên và lễ tạ ơn mùa màng của người lớn, nơi các bậc cha mẹ bày mâm cỗ cúng gia tiên và ngắm trăng thưởng trà.',
          cites: ['nt-1970']
        },
        references: [
          { sourceId: 'nt-1970', chapter: 'Đất lề quê thói — Mục Tết Trung Thu', detail: 'Mô tả mâm cỗ trông trăng, tiến sĩ giấy, đèn kéo quân và tập quán ngắm trăng đoán mùa.' },
          { sourceId: 'ta-1997', chapter: 'Nếp cũ: Hội hè đình đám', detail: 'Ghi nhận không khí rước đèn, múa lân và hát trống quân đêm rằm tháng Tám.' },
          { sourceId: 'tnt-1997', chapter: 'Cơ sở văn hóa Việt Nam', detail: 'Phân tích mối liên hệ giữa lễ tiết Trung Thu với chu kỳ canh tác lúa nước.' }
        ]
      },
      {
        id: 'tet-ha-nguyen-com-moi',
        title: 'Tết Hạ Nguyên & Lễ Cơm mới',
        subtitle: 'Nghi lễ tạ ơn mùa gặt và thưởng thức hạt gạo đầu mùa',
        category: 'le-tet',
        lunarTime: 'Mùng 10 hoặc Rằm tháng 10 Âm lịch',
        image: IMAGES.tet,
        icon: 'wheat',
        summary: 'Còn gọi là Tết Cơm mới (Thường tân), diễn ra vào tháng 10 Âm lịch sau vụ thu hoạch lúa mùa để dâng hạt gạo nếp mới lên tổ tiên và thần nông.',
        sections: [
          {
            heading: 'Ý nghĩa tri ân đất trời và hạt gạo mới',
            paragraphs: [
              {
                text: 'Trong nền văn minh nông nghiệp lúa nước, sau khi gặt hái xong vụ lúa mùa (tháng 10 Âm lịch), người Việt tổ chức Tết Cơm mới (Tết Thường tân hay Tết Hạ Nguyên) vào ngày mùng 10 hoặc rằm tháng 10 để dâng những bát cơm gạo mới thơm dẻo, xôi mới, bánh giầy lên tổ tiên trước khi cả nhà cùng thưởng thức.',
                cites: ['nt-1970', 'tnt-1997']
              },
              {
                text: 'Nghi lễ thể hiện lòng biết ơn đối với thiên nhiên, tổ tiên và công sức lao động suốt một vụ mùa, đồng thời cầu mong vụ sau tiếp tục được mùa no ấm.',
                cites: ['tnt-1997']
              }
            ]
          }
        ],
        ritualSteps: [
          'Chọn lúa nếp và lúa tẻ mới thu hoạch ngon nhất đem xát gạo.',
          'Nấu cơm gạo mới, đồ xôi mới hoặc làm bánh giầy, bánh dày gấc.',
          'Dâng mâm lễ lên bàn thờ gia tiên và thần linh để báo công mùa gặt.',
          'Cả gia đình quây quần thưởng thức bữa cơm mới đầu mùa.'
        ],
        regional: {
          bac: 'Thường cúng vào mùng 10 tháng 10 (Tết Song thập) hoặc rằm tháng 10 với cơm gạo tám mới, bánh dày và chè kho.',
          trung: 'Các gia đình nông thôn vẫn giữ nếp nấu nồi cơm lúa mới dâng lên bàn thờ ông bà ngay sau ngày gặt đầu tiên.',
          nam: 'Gắn liền với lễ cúng thần Nông, lễ cúng lúa mới ở miệt vườn và lễ Ok Om Bok (cúng trăng, đút cốm dẹp) của đồng bào Khmer Nam Bộ.'
        },
        pastVsPresent: {
          past: 'Là mốc lễ trọng của nhà nông sau vụ gặt lớn nhất trong năm, gắn với các lễ tế thần Nông tại đình làng.',
          present: 'Ở nông thôn và cộng đồng các dân tộc miền núi vẫn giữ đậm nét; tại đô thị thường được thực hiện giản dị qua mâm cơm rằm tháng 10.'
        },
        myth: {
          claim: 'Tết Cơm mới chỉ là tập tục riêng của các dân tộc miền núi.',
          reality: 'Cả người Việt (Kinh) lẫn hầu hết các dân tộc anh em trên dải đất Việt Nam đều có lễ Tết Cơm mới (Thường tân / Hạ Nguyên) như nét chung sâu sắc của văn minh lúa nước.',
          cites: ['nt-1970', 'tnt-1997']
        },
        references: [
          { sourceId: 'nt-1970', chapter: 'Đất lề quê thói — Mục Tết Cơm mới (Hạ Nguyên)', detail: 'Ghi chép nghi thức dâng cơm gạo mới, xôi, bánh giầy vào tháng 10 Âm lịch.' },
          { sourceId: 'tnt-1997', chapter: 'Cơ sở văn hóa Việt Nam', detail: 'Phân tích hệ thống lễ tiết nông nghiệp và tín ngưỡng phồn thực, tạ ơn mùa màng.' }
        ]
      },
      {
        id: 'cuoi-hoi-truyen-thong',
        title: 'Nghi lễ Cưới hỏi truyền thống',
        subtitle: 'Từ mô hình Lục lễ cổ truyền đến Dạm ngõ – Ăn hỏi – Rước dâu',
        category: 'vong-doi',
        lunarTime: 'Theo ngày lành tháng tốt',
        image: IMAGES.cuoi,
        icon: 'heart-handshake',
        summary: 'Hôn nhân trong văn hóa Việt không chỉ là chuyện của đôi trẻ mà là sự kết giao trọng đại giữa hai dòng tộc, thể hiện qua hệ thống lễ nghi trang trọng và biểu tượng âm dương hài hòa.',
        sections: [
          {
            heading: 'Cội nguồn Lục lễ trong lịch sử',
            paragraphs: [
              {
                text: 'Trong xã hội Việt Nam cổ truyền, hôn lễ được xây dựng theo mô hình Lục lễ (6 lễ): Nạp thái (chọn người, mang lễ ngỏ lời), Vấn danh (hỏi tên tuổi để xem hợp khắc), Nạp cát (báo tin tốt lành), Nạp trưng (đem sính lễ chính thức), Thỉnh kỳ (xin định ngày cưới) và Thân nghênh (đón dâu).',
                cites: ['dvsktt', 'pkb-1915']
              },
              {
                text: 'Đại Việt Sử Ký Toàn Thư (Quyển III) ghi nhận các nghi thức hôn lễ bắt đầu du nhập từ đầu Công nguyên, và đến triều vua Lê Thánh Tông đã được điển chế hóa chặt chẽ trong luật lệ Hôn nhân và Giá thú.',
                cites: ['dvsktt']
              }
            ]
          },
          {
            heading: 'Lễ Dạm ngõ, Ăn hỏi và Lễ Cưới hiện nay',
            paragraphs: [
              {
                text: 'Qua thời gian, Lục lễ được giản lược tinh gọn thành ba chặng chính: Lễ Dạm ngõ (hai gia đình gặp mặt, xin phép cho đôi trẻ đi lại), Lễ Ăn hỏi (nhà trai mang tráp sính lễ sang nhà gái báo hỷ với tổ tiên) và Lễ Thành hôn / Rước dâu.',
                cites: ['pkb-1915', 'nt-1970']
              },
              {
                text: 'Mâm quả ăn hỏi chứa đựng triết lý sâu sắc: lễ vật bên trong đi theo số chẵn (có đôi có cặp), trong khi số tráp thường là số lẻ (biểu thị sự sinh sôi phát triển). Cặp bánh truyền thống như bánh phu thê (Dương) – bánh cốm (Âm), hay bánh chưng – bánh giầy biểu trưng cho sự hài hòa vợ chồng. Sau khi thắp hương gia tiên, nhà gái thực hiện tục Lại quả — chia lại một phần lễ vật cho nhà trai bằng tay để cảm ơn và chúc phúc.',
                cites: ['pkb-1915', 'nt-1970']
              }
            ]
          }
        ],
        ritualSteps: [
          'Lễ Dạm ngõ: Đại diện nhà trai mang trầu cau, trà rượu sang thưa chuyện và thống nhất kế hoạch hôn lễ.',
          'Lễ Ăn hỏi: Đoàn nhà trai trao mâm quả (trầu cau, trà rượu, bánh cặp, xôi gấc, hoa quả), làm lễ gia tiên và nhận Lại quả từ nhà gái.',
          'Lễ Rước dâu (Vu quy & Thành hôn): Đón cô dâu về nhà chồng đúng giờ hoàng đạo, thực hiện lễ bái gia tiên và ra mắt hai họ.',
          'Lễ Lại mặt (Nhị hỷ): Sau ngày cưới 1–3 ngày, đôi vợ chồng mới về thăm bố mẹ vợ tỏ lòng hiếu kính.'
        ],
        regional: {
          bac: 'Số lượng tráp ăn hỏi thường là số lẻ (5, 7, 9 hoặc 11 tráp) gồm bánh cốm, bánh phu thê, mứt sen, chè, rượu và trầu cau têm cánh phượng.',
          trung: 'Giữ nét chuẩn mực, lễ vật thường có cặp nến tơ hồng, trà rượu, bánh phu thê và trầu cau; nhiều gia đình ở Huế vẫn giữ lễ Nạp tài trang trọng.',
          nam: 'Số mâm quả thường là số chẵn (6 hoặc 8 mâm) tượng trưng cho song hỷ, nổi bật với cặp đèn cầy long phụng thắp trên bàn thờ gia tiên, bánh pía và heo quay.'
        },
        pastVsPresent: {
          past: 'Trải qua đủ 6 lễ kéo dài nhiều tháng, có thêm lệ đi Tiết sêu vào các dịp lễ Tết trong năm và lệ thách cưới nặng ở nhiều địa phương.',
          present: 'Tinh gọn còn 3 lễ (thậm chí gộp Ăn hỏi và Rước dâu trong một ngày khi hai nhà ở xa), giữ trọn nghi thức gia tiên và bỏ hủ tục thách cưới.'
        },
        myth: {
          claim: 'Bắt buộc phải chọn số tráp lẻ trên toàn quốc mới hợp phong tục.',
          reality: 'Quy tắc số tráp khác nhau theo tập quán vùng miền: miền Bắc chuộng tráp lẻ (5, 7, 9) – lễ vật chẵn, trong khi miền Nam chuộng mâm quả số chẵn (6, 8) tượng trưng cho song hỷ.',
          cites: ['nt-1970']
        },
        references: [
          { sourceId: 'dvsktt', chapter: 'Quyển III & Luật Hôn nhân thời Lê Thánh Tông', detail: 'Ghi nhận nguồn gốc và sự định chế hóa mô hình Lục lễ trong lịch sử Việt Nam.' },
          { sourceId: 'pkb-1915', chapter: 'Chương Gia tộc — Mục Giá thú', detail: 'Mô tả chi tiết lễ Dạm, lễ Hỏi, tiết Sêu, lễ Đưa dâu và nghi thức bái yết gia tiên.' },
          { sourceId: 'nt-1970', chapter: 'Đất lề quê thói — Phần Hôn lễ', detail: 'Phân tích biểu tượng lễ vật cưới hỏi, ý nghĩa bánh cặp âm dương và tục Lại quả.' }
        ]
      },
      {
        id: 'sinh-con-day-thang-thoi-noi',
        title: 'Tục Sinh con, Đầy tháng & Thôi nôi',
        subtitle: 'Nghi lễ chào đón sinh linh mới và gửi gắm ước vọng tương lai',
        category: 'vong-doi',
        lunarTime: 'Tròn 1 tháng & 1 tuổi',
        image: IMAGES.cuoi,
        icon: 'baby',
        summary: 'Hệ thống phong tục chăm sóc mẹ tròn con vuông, lễ cúng Mụ tạ ơn khi trẻ đầy tháng và nghi lễ "bốc đồ thử nghề" đầy ý nghĩa trong ngày thôi nôi.',
        sections: [
          {
            heading: 'Chăm sóc sản phụ và tục cúng Mụ',
            paragraphs: [
              {
                text: 'Trong văn hóa truyền thống, việc sinh nở được cả gia đình và họ hàng quan tâm đặc biệt ("nâng như nâng trứng, hứng như hứng hoa"). Sau khi sinh, người mẹ được kiêng gió, chăm sóc cẩn thận trong thời gian ở cữ.',
                cites: ['pkb-1915']
              },
              {
                text: 'Khi trẻ tròn một tháng tuổi (lễ Đầy tháng) và tròn một năm tuổi (lễ Thôi nôi — không còn nằm nôi nữa), gia đình làm lễ cúng 12 Bà Mụ và 3 Đức Ông để tạ ơn các vị thần đã nặn ra và che chở cho đứa trẻ khỏe mạnh, bình an.',
                cites: ['nt-1970', 'pkb-1915']
              }
            ]
          },
          {
            heading: 'Nghi lễ thử nghề và tục bán khoán xưa',
            paragraphs: [
              {
                text: 'Một nét đẹp độc đáo trong dịp thôi nôi là nghi thức thử nghề (chọn đồ vật): gia đình bày trên mâm các vật tượng trưng như ấn triện, bút mực, sách vở, cung tên, cày bừa (trong bốn nhóm văn, vũ, canh, độc xưa — nay mở rộng thêm ống nghe, máy tính, gương lược...) để trẻ tự chọn, gửi gắm niềm vui dự đoán sở thích và nghề nghiệp tương lai.',
                cites: ['pkb-1915']
              },
              {
                text: 'Trong Việt Nam phong tục, Phan Kế Bính cũng ghi nhận tục "bán khoán" của người xưa: nhà nào hiếm muộn hoặc sợ con khó nuôi thường làm lễ gửi con vào cửa chùa (làm con Phật) hoặc cửa đền thờ Đức Thánh Trần, đến năm 12 tuổi mới làm lễ chuộc về — thể hiện tâm lý cầu mong sự chở che cho con trẻ.',
                cites: ['pkb-1915', 'nt-1970']
              }
            ]
          }
        ],
        ritualSteps: [
          'Tính ngày cúng Đầy tháng theo lệ cổ "gái lùi hai, trai lùi một" (theo lịch Âm) hoặc đúng ngày sinh Dương lịch tùy gia đình.',
          'Bày mâm cúng 12 Bà Mụ gồm 12 phần lễ nhỏ giống nhau (xôi, chè, trầu têm) và 1 phần lớn hơn cho Bà Chúa Thiên Thai.',
          'Thực hiện nghi thức khai hoa (bắt miếng): người lớn bế bé, cầm nhánh hoa quơ qua miệng bé và đọc lời chúc tốt lành.',
          'Trong lễ Thôi nôi (1 tuổi): đặt mâm đồ vật thử nghề trước mặt bé để bé tự chọn trong không khí sum vầy.'
        ],
        regional: {
          bac: 'Mâm cúng Mụ thường có chè hoa cau (chè đỗ xanh đánh), xôi gấc, gà luộc và trầu cau têm cánh phượng.',
          trung: 'Chú trọng sự trang nghiêm trong bài văn khấn cúng Mụ, lễ vật thường có chè đậu ván hoặc chè trôi nước và bánh ít.',
          nam: 'Phân biệt rõ chè cúng theo giới tính: bé trai cúng chè đậu trắng, bé gái cúng chè trôi nước (xôi chè 12 chén nhỏ và 1 tô lớn).'
        },
        pastVsPresent: {
          past: 'Người mẹ nằm than kiêng gió nghiêm ngặt; trẻ hay khóc đêm hoặc khó nuôi thường áp dụng nhiều mẹo dân gian và làm lễ bán khoán.',
          present: 'Chăm sóc mẹ và bé theo y học hiện đại, bỏ tục nằm than gây hại sức khỏe nhưng vẫn gìn giữ lễ cúng Mụ và nghi thức bốc đồ thôi nôi ấm áp.'
        },
        myth: {
          claim: 'Đồ vật trẻ chọn trong lễ thôi nôi quyết định số mệnh nghề nghiệp cả đời.',
          reality: 'Phan Kế Bính ghi rõ đây là phong tục vui vầy mang tính biểu trưng để cha mẹ gửi gắm ước vọng và quan sát sự hiếu kỳ đầu đời của trẻ, không phải sự định đoạt cố định.',
          cites: ['pkb-1915']
        },
        references: [
          { sourceId: 'pkb-1915', chapter: 'Chương Gia tộc — Mục Sinh con & Thuật kiêng giữ', detail: 'Ghi chép tục chăm sóc mẹ con, bày bốn món văn–vũ–canh–độc thử nghề và tục bán khoán đến 12 tuổi.', quote: '“Các nhà đại gia ở ta cũng theo dùng tục ấy, nhưng chỉ bày ít món để ấn triện, cung tên, bút mực, cày bừa, gọi là trong bốn món văn, vũ, canh, độc...”' },
          { sourceId: 'nt-1970', chapter: 'Đất lề quê thói — Phần Sinh nở', detail: 'Khảo cứu chi tiết lễ cúng Mụ, đầy tháng, thôi nôi và các kiêng kỵ dân gian nuôi trẻ.' }
        ]
      },
      {
        id: 'tuc-mung-tho',
        title: 'Tục Mừng thọ & Lên lão',
        subtitle: 'Tôn vinh đạo hiếu và truyền thống kính lão đắc thọ',
        category: 'vong-doi',
        lunarTime: 'Đầu xuân Tết Nguyên Đán hoặc ngày sinh nhật',
        image: IMAGES.cuoi,
        icon: 'award',
        summary: 'Phong tục giàu tính nhân văn chúc mừng các bậc cao niên sống lâu, con cháu đề huề — thể hiện đạo lý "kính lão trọng thọ" của gia đình và làng xã Việt Nam.',
        sections: [
          {
            heading: 'Từ lễ Lên lão nơi đình làng đến mừng Thượng thọ',
            paragraphs: [
              {
                text: 'Trong tâm thức dân gian, gia đình có người cao tuổi là hưởng đại hồng phúc ("nhà có người già như có báu vật"). Xưa kia trong làng xã Bắc Bộ, người đến tuổi 50 đã làm lễ lên lão, được trọng vọng ngồi riêng chiếu cạp điều nơi đình trung mỗi dịp hội hè đình đám.',
                cites: ['pkb-1915', 'nt-1970']
              },
              {
                text: 'Ở phạm vi gia đình, khi ông bà cha mẹ bước vào các mốc tuổi tròn (70 tuổi — Thất tuần cổ lai hy, 80 tuổi — Bát tuần, 90 tuổi — Cửu tuần, 100 tuổi — Bách tuế), con cháu tổ chức lễ mừng thọ trang trọng để báo hiếu và bày tỏ niềm tự hào.',
                cites: ['pkb-1915']
              }
            ]
          }
        ],
        ritualSteps: [
          'Chọn ngày mừng thọ (thường vào mùng 4–6 Tết đầu xuân hoặc đúng ngày sinh nhật của các cụ).',
          'Chuẩn bị trang phục truyền thống (áo dài gấm đỏ hoặc vàng), trướng chúc thọ và hoa tươi.',
          'Con cháu quây quần dâng rượu, tặng quà, đọc lời chúc thọ và chụp ảnh lưu niệm đại gia đình.',
          'Phối hợp với Hội Người cao tuổi địa phương tổ chức lễ chúc thọ chung tại nhà văn hóa thôn/phường.'
        ],
        regional: {
          bac: 'Phổ biến tổ chức đồng loạt vào dịp đầu xuân (mùng 4–6 Tết) gắn với Hội Người cao tuổi và dòng họ, trao bằng chúc thọ và mặc áo dài đỏ.',
          trung: 'Giữ nét trang nghiêm trong dòng tộc, con cháu xa quê thường thu xếp về đông đủ trong dịp Tết để dâng trà, chúc thọ ông bà.',
          nam: 'Thường tổ chức ấm cúng ngay trong ngày sinh nhật hoặc dịp sum họp gia đình đầu năm với tiệc mừng nhẹ nhàng, thân mật.'
        },
        pastVsPresent: {
          past: 'Tuổi 50 đã khao lão lên chiếu trên ở đình làng; nhà giàu có thể làm lễ tế sống, treo câu đối, trướng lụa khắp nhà.',
          present: 'Các mốc mừng thọ phổ biến từ 70 tuổi trở lên (theo tuổi thọ trung bình tăng cao), chú trọng sự đầm ấm và tôn vinh từ cộng đồng.'
        },
        myth: {
          claim: 'Lễ mừng thọ phải tổ chức tiệc lớn linh đình mới tỏ lòng hiếu kính.',
          reality: 'Sách phong tục nhấn mạnh quy mô lễ tùy hoàn cảnh gia đình; điều quý nhất là sự có mặt đông đủ và tấm lòng quan tâm chân thành của con cháu để các cụ vui khỏe.',
          cites: ['pkb-1915']
        },
        references: [
          { sourceId: 'pkb-1915', chapter: 'Chương Gia tộc & Hương đảng — Tục Lên lão, Mừng thọ', detail: 'Ghi chép về tục trọng lão chốn đình trung và lễ mừng sinh nhật, thượng thọ trong gia đình.' },
          { sourceId: 'nt-1970', chapter: 'Đất lề quê thói', detail: 'Khảo cứu nếp kính lão đắc thọ và nghi thức khao lão truyền thống.' }
        ]
      },
      {
        id: 'nghi-le-tang-ma',
        title: 'Nghi lễ Tang ma truyền thống',
        subtitle: 'Sự tiễn biệt trang nghiêm theo đạo hiếu và nếp gia lễ cổ',
        category: 'vong-doi',
        lunarTime: 'Từ lúc lâm chung đến 2 năm xả tang',
        image: IMAGES.dinh,
        icon: 'flower-2',
        summary: 'Nghi thức quan trọng cuối cùng trong vòng đời con người ("nghĩa tử là nghĩa tận"), kết hợp giữa quy chuẩn gia lễ cổ truyền và lòng thương tiếc thành kính của con cháu.',
        sections: [
          {
            heading: 'Nghi thức khi mới lâm chung và nhập quan',
            paragraphs: [
              {
                text: 'Theo Việt Nam phong tục (Phan Kế Bính) và các sách gia lễ cổ (An Nam phong tục sách, Thọ Mai Gia lễ), khi người cao tuổi gần mất, con cháu túc trực nghe lời trăn trối, đặt tên hiệu (tên thụy), tắm gội sạch sẽ bằng nước trầm hương (lễ mộc dục) và thay y phục chỉnh tề.',
                cites: ['pkb-1915', 'dt-anpts']
              },
              {
                text: 'Sau khi tắt hơi, gia đình thực hiện lễ phạn hàm (bỏ một nhúm gạo và ba đồng tiền vào miệng người mất) và tục hạ tịch — đặt người mất xuống chiếu trải dưới đất trong chốc lát theo quan niệm "nhân sinh ư thổ, diệc hoàn ư thổ" (người sinh từ đất lại trở về với đất). Tiếp đó là nghi thức khâm liệm, nhập quan và thiết lập linh sàng, linh tọa đặt di ảnh hoặc bài vị.',
                cites: ['pkb-1915', 'dt-anpts']
              }
            ]
          },
          {
            heading: 'Lễ Thành phục, Di quan và các tuần cúng sau tang',
            paragraphs: [
              {
                text: 'Sau lễ Thành phục (con cháu phát tang, mặc tang phục trắng theo thứ bậc), gia đình cúng cơm sáng chiều (chiêu tịch diện). Trước khi đưa tang có lễ Bái quan, lễ Cáo đạo lộ và Chuyển cữu (xoay quan tài) rồi tiến hành Di quan đưa về nơi an nghỉ.',
                cites: ['pkb-1915', 'nt-1970']
              },
              {
                text: 'Sau khi an táng là chuỗi nghi lễ tưởng niệm theo từng mốc thời gian: lễ mở cửa mả (tam chiêu — 3 ngày), lễ cúng 7 tuần thất đến 49 ngày (chung thất — thôi cúng cơm hằng ngày), lễ 100 ngày (tốt khốc), giỗ đầu 1 năm (Tiểu tường), giỗ hết 2 năm (Đại tường) và lễ trừ phục xả tang.',
                cites: ['pkb-1915', 'nt-1970']
              }
            ]
          }
        ],
        ritualSteps: [
          'Lâm chung & Khâm liệm: Mộc dục, lễ phạn hàm, hạ tịch, khâm liệm, nhập quan và lập bàn thờ linh tọa.',
          'Phát tang & Phúng viếng: Lễ Thành phục, đón họ hàng, làng xóm đến chia buồn và tiễn biệt.',
          'Di quan & An táng: Lễ Cáo đạo lộ, động quan đưa linh cữu đến nơi an táng hoặc hỏa táng.',
          'Cúng tuần & Giỗ xả tang: Cúng 3 ngày, 49 ngày (chung thất), 100 ngày (tốt khốc), Tiểu tường (1 năm) và Đại tường (2 năm).'
        ],
        regional: {
          bac: 'Giữ nhiều quy chuẩn gia lễ truyền thống; trước đây phổ biến tục cải táng (sang cát) sau 3 năm, ngày nay hình thức hỏa táng văn minh ngày càng phổ biến.',
          trung: 'Rất coi trọng sự trang nghiêm, thứ bậc khăn tang; nhạc lễ truyền thống mang âm hưởng trầm buồn, sâu lắng.',
          nam: 'Thường an táng một lần (không cải táng) hoặc hỏa táng; hàng xóm láng giềng có tinh thần tương trợ cao, cùng thức đêm phụ giúp tang gia.'
        },
        pastVsPresent: {
          past: 'Gồm tới khoảng 20 khâu nghi thức chặt chẽ, quàn linh cữu dài ngày, làm hồn bạch, thổi kèn giải và để tang đủ 3 năm theo cổ lệ.',
          present: 'Tổ chức trang nghiêm, gọn gàng tại nhà tang lễ hoặc tư gia, giảm rải vàng mã trên đường và phổ biến hỏa táng văn minh.'
        },
        myth: {
          claim: 'Tục hạ tịch (đặt người vừa mất xuống chiếu dưới đất) là hành động thiếu tôn trọng.',
          reality: 'Đây là nghi thức cổ mang triết lý sâu sắc ("nhân sinh ư thổ, diệc hoàn ư thổ" — sinh ra từ đất lại trở về với đất) và xưa còn gửi gắm hy vọng hoàn sinh khí cho người vừa tắt hơi.',
          cites: ['pkb-1915']
        },
        references: [
          { sourceId: 'pkb-1915', chapter: 'Chương Gia tộc — Mục Tang ma', detail: 'Ghi chép chi tiết 20 khâu tang lễ truyền thống từ khi mới mất, phạn hàm, hạ tịch, khâm liệm, thành phục đến chiêu tịch diện và chuyển cữu.', quote: '“Đoạn giải chiếu xuống đất, đưa người xuống một lát (lấy nghĩa người ta bởi đất sinh ra thì khi chết lại về với đất), rồi lại đem lên giường.”' },
          { sourceId: 'dt-anpts', chapter: 'An Nam phong tục sách & Thọ Mai Gia lễ', detail: 'Hệ thống chuẩn mực nghi lễ tang chế cổ truyền của các nhà nho.' },
          { sourceId: 'nt-1970', chapter: 'Đất lề quê thói — Phần Tang lễ', detail: 'Phân tích các mốc cúng 3 ngày, 49 ngày, 100 ngày, Tiểu tường và Đại tường.' }
        ]
      },
      {
        id: 'van-hoa-trau-cau-giao-tiep',
        title: 'Văn hóa Trầu cau & Phép ứng xử',
        subtitle: 'Miếng trầu là đầu câu chuyện và chuẩn mực giao tiếp người Việt',
        category: 'giao-tiep',
        lunarTime: 'Đời sống hằng ngày & Nghi lễ',
        image: IMAGES.hero,
        icon: 'leaf',
        summary: 'Trầu cau không chỉ là lễ vật không thể thiếu trong cưới hỏi, giỗ chạp mà còn là biểu tượng triết lý giao tiếp trọng tình, hiếu khách và kính trên nhường dưới.',
        sections: [
          {
            heading: 'Triết lý hài hòa trong miếng trầu têm',
            paragraphs: [
              {
                text: 'Trong văn hóa Việt Nam, "miếng trầu là đầu câu chuyện". Sự kết hợp của ba yếu tố — lá trầu xanh (tính ấm), quả cau tươi (vị chát) và vôi trắng (tính kiềm), thêm miếng vỏ rễ đỏ — khi nhai hòa quyện tạo thành sắc đỏ thắm, biểu trưng cho sự gắn kết âm dương, tình nghĩa vợ chồng và lòng hiếu khách.',
                cites: ['tnt-1997', 'pkb-1915']
              },
              {
                text: 'Dù thói quen ăn trầu ngày nay chủ yếu còn ở các bậc cao niên vùng quê, nhưng trầu cau cùng trà và rượu vẫn là bộ ba lễ vật bất di bất dịch trong mọi nghi lễ lớn từ đám giỗ, tế đình đến lễ dạm ngõ, ăn hỏi.',
                cites: ['ta-1997', 'pkb-1915']
              }
            ]
          },
          {
            heading: 'Chuẩn mực giao tiếp và phép lịch sự truyền thống',
            paragraphs: [
              {
                text: 'Văn hóa ứng xử của người Việt đề cao tinh thần trọng tình, hiếu hòa và thứ bậc gia đình ("kính lão đắc thọ", "kính trên nhường dưới"). Hệ thống đại từ nhân xưng phong phú theo quan hệ thân tộc (ông, bà, bác, chú, cô, anh, chị, em) giúp thể hiện sự tôn trọng và gần gũi ngay từ lời chào.',
                cites: ['tnt-1997']
              },
              {
                text: 'Trong sinh hoạt và tham quan nơi tôn nghiêm (đền, chùa, nhà thờ họ), phép lịch sự truyền thống yêu cầu chào hỏi người lớn tuổi trước, tháo giày dép trước khi vào nhà riêng hoặc chính điện, mặc trang phục kín đáo, đưa nhận đồ bằng hai tay với người lớn tuổi và tránh chỉ tay trực tiếp vào người khác.',
                cites: ['tnt-1997', 'ta-1997']
              }
            ]
          }
        ],
        ritualSteps: [
          'Gặp gỡ: Chào hỏi người cao tuổi nhất trước, sử dụng xưng hô phù hợp theo vai vế và tuổi tác.',
          'Tiếp khách: Mời trà nóng (xưa là mời trầu nước), dùng hai tay khi rót và trao chén trà cho bậc trưởng thượng.',
          'Tại nơi thờ tự: Ăn mặc trang nhã, đi nhẹ nói khẽ, tháo giày dép trước khi bước vào khu vực chính điện.'
        ],
        regional: {
          bac: 'Coi trọng sự tế nhị, chuẩn mực trong lời ăn tiếng nói và danh xưng; nghệ thuật têm trầu cánh phượng đặc biệt cầu kỳ ở vùng Kinh Bắc.',
          trung: 'Mang nét điềm đạm, nhã nhặn và giàu tình nghĩa gia tộc; văn hóa thưa gửi chịu ảnh hưởng sâu sắc của nề nếp lễ giáo truyền thống.',
          nam: 'Cởi mở, chân chất và hiếu khách nồng hậu; cách xưng hô thân mật, coi trọng sự thẳng thắn và nghĩa tình hàng xóm.'
        },
        pastVsPresent: {
          past: 'Cơi trầu, ống vôi hiện diện thường trực trên bàn tiếp khách mọi gia đình; tục nhuộm răng đen đi liền với thói quen ăn trầu.',
          present: 'Trà xanh, cà phê thay thế trầu cau trong tiếp khách thường ngày, nhưng đĩa trầu cau vẫn giữ vị trí biểu tượng tối quan trọng trong hiếu hỷ.'
        },
        myth: {
          claim: 'Văn hóa trầu cau nay đã biến mất hoàn toàn trong đời sống hiện đại.',
          reality: 'Dù ít người ăn trầu hằng ngày, trầu cau vẫn hiện diện xuyên suốt trong mọi nghi lễ trọng đại (dạm ngõ, ăn hỏi, lễ giỗ, lễ đình) như biểu tượng giao kết thiêng liêng.',
          cites: ['ta-1997', 'tnt-1997']
        },
        references: [
          { sourceId: 'tnt-1997', chapter: 'Cơ sở văn hóa Việt Nam — Văn hóa giao tiếp', detail: 'Phân tích tính cộng đồng, tính trọng tình, hệ thống xưng hô và triết lý âm dương trong văn hóa trầu cau.' },
          { sourceId: 'pkb-1915', chapter: 'Việt Nam phong tục', detail: 'Ghi nhận vai trò của trầu cau, trà rượu trong giao tiếp và mọi nghi lễ gia tộc.' },
          { sourceId: 'ta-1997', chapter: 'Nếp cũ: Con người Việt Nam', detail: 'Khảo cứu lễ giáo gia phong và phép ứng xử trong giao tiếp cộng đồng.' }
        ]
      },
      {
        id: 'le-hoi-dinh-lang',
        title: 'Lễ hội Đình làng & Sinh hoạt Cộng đồng',
        subtitle: 'Không gian hội tụ tâm linh và gắn kết tình làng nghĩa xóm',
        category: 'giao-tiep',
        lunarTime: 'Tháng Giêng – Tháng Ba Âm lịch',
        image: IMAGES.dinh,
        icon: 'users',
        summary: 'Đình làng là trái tim của cộng đồng nông thôn Việt Nam — nơi thờ Thành hoàng làng và tổ chức lễ hội mùa xuân cầu quốc thái dân an, mùa màng bội thu.',
        sections: [
          {
            heading: 'Vai trò của ngôi Đình và Thành hoàng làng',
            paragraphs: [
              {
                text: 'Trong cấu trúc làng xã truyền thống, ngôi đình vừa là trung tâm hành chính (nơi họp bàn việc làng), vừa là không gian tâm linh thờ Thành hoàng — vị thần bảo hộ làng, thường là người có công khai khẩn đất đai, dạy nghề hoặc anh hùng dân tộc.',
                cites: ['ta-1997', 'tnt-1997']
              },
              {
                text: 'Từ tháng Giêng đến tháng Ba Âm lịch hằng năm là mùa lễ hội sôi động nhất trên cả nước (tiêu biểu như Lễ hội Chùa Hương, Hội Lim Bắc Ninh, Lễ hội Đền Hùng), thể hiện ước vọng cộng đồng về mưa thuận gió hòa và sự cố kết bền chặt giữa các thế hệ.',
                cites: ['ta-1997']
              }
            ]
          },
          {
            heading: 'Cấu trúc Lễ và Hội hài hòa',
            paragraphs: [
              {
                text: 'Mọi lễ hội truyền thống Việt Nam đều cân đối hai thành tố: Phần Lễ mang tính thiêng liêng (lễ mộc dục, rước kiệu Thành hoàng, đọc tế văn, dâng hương) để tri ân tiền nhân; Phần Hội mang tính dân gian sôi nổi (hát Quan họ, đấu vật, kéo co, cờ người, đua thuyền) giúp người dân thư giãn sau mùa vụ và thắt chặt tình làng nghĩa xóm.',
                cites: ['ta-1997', 'nt-1970']
              }
            ]
          }
        ],
        ritualSteps: [
          'Lễ Mộc dục (tắm tượng) và bao sái đồ thờ tự trước ngày chính hội.',
          'Lễ rước kiệu Thành hoàng đi quanh làng với cờ hội, phường bát âm và đội tế nam quan – nữ quan.',
          'Lễ tế chính thức tại sân đình cầu cho dân làng bình an, mùa màng tươi tốt.',
          'Tổ chức trò chơi dân gian và diễn xướng nghệ thuật truyền thống mở rộng cho mọi người dân tham dự.'
        ],
        regional: {
          bac: 'Đậm nét văn hóa đồng bằng sông Hồng với hàng nghìn lễ hội đình làng mùa xuân: Hội Lim (hát Quan họ), Hội Gióng, Lễ hội Chùa Hương.',
          trung: 'Nổi bật các lễ hội gắn với văn hóa biển và di sản: Lễ hội Cầu Ngư (thờ Cá Ông) của ngư dân ven biển và lễ thả hoa đăng rằm tại phố cổ Hội An.',
          nam: 'Tiêu biểu là lễ Kỳ Yên cúng đình làng miệt vườn (cầu quốc thái dân an), kết hợp trình diễn Hát Bội và Đờn ca tài tử Nam Bộ.'
        },
        pastVsPresent: {
          past: 'Gắn với lệ chia phần biếu, ngôi thứ chặt chẽ chốn đình trung và hương ước riêng của từng làng.',
          present: 'Trở thành ngày hội văn hóa cởi mở đón con em xa quê và du khách, bảo tồn diễn xướng dân gian theo nếp sống văn minh.'
        },
        myth: {
          claim: 'Đình làng và Chùa là hai nơi thờ tự giống nhau.',
          reality: 'Chùa là cơ sở thờ Phật mang tính tôn giáo phổ quát, còn Đình là thiết chế tín ngưỡng – hành chính của làng xã để thờ Thành hoàng (thần bảo hộ làng).',
          cites: ['ta-1997', 'tnt-1997']
        },
        references: [
          { sourceId: 'ta-1997', chapter: 'Nếp cũ: Làng xóm Việt Nam & Hội hè đình đám', detail: 'Khảo cứu hệ thống đình làng, tục thờ Thành hoàng và cấu trúc lễ hội cổ truyền.' },
          { sourceId: 'tnt-1997', chapter: 'Cơ sở văn hóa Việt Nam', detail: 'Phân tích tính cộng đồng, tính tự trị làng xã và đặc trưng lễ hội nông nghiệp Việt Nam.' },
          { sourceId: 'nt-1970', chapter: 'Đất lề quê thói', detail: 'Mô tả nghi thức tế đình, rước kiệu và các trò chơi dân gian ngày hội.' }
        ]
      },
      {
        id: 'khai-but-xin-chu',
        title: 'Tục Khai bút & Xin chữ đầu xuân',
        subtitle: 'Biểu tượng truyền thống hiếu học và tôn sư trọng đạo',
        category: 'giao-tiep',
        lunarTime: 'Mùng 1 – Mùng 6 tháng Giêng',
        image: IMAGES.hero,
        icon: 'pen-tool',
        summary: 'Nét đẹp văn hóa đề cao tri thức của người Việt: viết những nét chữ đầu tiên của năm mới và xin chữ thư pháp tại Văn Miếu, đền chùa để cầu học hành tấn tới, tâm trí sáng suốt.',
        sections: [
          {
            heading: 'Tinh thần hiếu học qua nét bút đầu năm',
            paragraphs: [
              {
                text: 'Từ xa xưa, người Việt coi việc học là con đường lập thân, lập nghiệp và đề cao đạo lý tôn sư trọng đạo. Tục khai bút đầu xuân (thường thực hiện từ sau Giao thừa đến những ngày đầu tháng Giêng) là nghi thức viết những dòng thơ, câu chúc hoặc mục tiêu học tập đầu tiên trong năm mới để khai mở trí tuệ.',
                cites: ['nt-1970', 'tnt-1997']
              },
              {
                text: 'Song hành với khai bút là tục xin chữ ông đồ đầu năm (các chữ Tâm, Đức, Trí, Nhẫn, Phúc, An, Đạt...) và lễ "Mùng 3 Tết thầy", nhắc nhở mỗi người giữ gìn đạo học và lòng biết ơn người truyền trao tri thức.',
                cites: ['pkb-1915', 'nt-1970']
              }
            ]
          }
        ],
        ritualSteps: [
          'Chọn thời điểm tĩnh tại trong những ngày đầu xuân, sắp xếp bàn học ngay ngắn.',
          'Viết nắn nót những lời chúc tốt đẹp, câu thơ ý nghĩa hoặc dự định học tập, công việc cho năm mới.',
          'Du xuân xin chữ thư pháp phù hợp với ước nguyện gia đình tại các không gian văn hóa (như Văn Miếu – Quốc Tử Giám).'
        ],
        regional: {
          bac: 'Rất thịnh hành tại Hà Nội (Hội chữ Xuân Văn Miếu – Quốc Tử Giám) và vùng đất học Kinh Bắc, Nghệ Tĩnh.',
          trung: 'Đề cao truyền thống khoa bảng xứ Nghệ và đất kinh kỳ Huế, nhiều dòng họ tổ chức lễ khuyến học ngay dịp đầu năm.',
          nam: 'Phố ông đồ tại TP. Hồ Chí Minh mỗi dịp giáp Tết và đầu xuân thu hút đông đảo gia đình, bạn trẻ xin chữ thư pháp Việt.'
        },
        pastVsPresent: {
          past: 'Các sĩ tử, nho sĩ xưa mài mực tàu viết chữ Hán – Nôm lên giấy điều, đặt trên án thư ngay sáng mùng 1.',
          present: 'Phát triển rực rỡ với thư pháp chữ Quốc ngữ bên cạnh chữ Hán – Nôm; học sinh, người đi làm đều hào hứng giữ nếp khai bút đầu năm.'
        },
        myth: {
          claim: 'Chỉ học sinh, sinh viên mới làm lễ khai bút đầu xuân.',
          reality: 'Khai bút dành cho mọi lứa tuổi — từ trí thức, nghệ sĩ đến người lao động — như một cách tự nhắc mình khởi đầu năm mới bằng suy nghĩ sáng suốt và thiện lành.',
          cites: ['nt-1970']
        },
        references: [
          { sourceId: 'nt-1970', chapter: 'Đất lề quê thói — Phần Lễ Tết đầu năm', detail: 'Ghi chép tục khai bút, xin chữ ông đồ và lệ Mùng 3 Tết thầy.' },
          { sourceId: 'pkb-1915', chapter: 'Việt Nam phong tục — Mục Thầy trò', detail: 'Trình bày truyền thống tôn sư trọng đạo và nghĩa thầy trò trong xã hội Việt Nam xưa.' },
          { sourceId: 'tnt-1997', chapter: 'Cơ sở văn hóa Việt Nam', detail: 'Phân tích tinh thần hiếu học trong hệ giá trị truyền thống Việt Nam.' }
        ]
      },
      {
        id: 'cong-chieng-tay-nguyen',
        title: 'Không gian văn hóa Cồng chiêng Tây Nguyên',
        subtitle: 'Tiếng nói tâm linh của đại ngàn — Di sản nhân loại UNESCO',
        category: 'dan-toc',
        lunarTime: 'Gắn với vòng đời & chu kỳ mùa rẫy',
        image: IMAGES.taynguyen,
        icon: 'music',
        summary: 'Di sản văn hóa phi vật thể đại diện của nhân loại trải rộng trên 17 cộng đồng dân tộc Tây Nguyên, nơi tiếng cồng chiêng kết nối con người với thần linh và thiên nhiên.',
        sections: [
          {
            heading: 'Di sản sống của 17 cộng đồng dân tộc Tây Nguyên',
            paragraphs: [
              {
                text: 'Không gian văn hóa Cồng chiêng Tây Nguyên bao trùm các tỉnh vùng Tây Nguyên, gắn liền với đời sống tinh thần của 17 cộng đồng các dân tộc anh em (như Ba Na, Ê Đê, Gia Rai, M’Nông, Xơ Đăng, Cơ Ho...). Với đồng bào, mỗi chiếc cồng chiêng đều có vị thần trú ngụ, là tài sản quý giá và tiếng nói giao cảm với Giàng (trời đất, thần linh).',
                cites: ['unesco-2005']
              },
              {
                text: 'Ngày 25/11/2005, UNESCO công nhận Không gian văn hóa Cồng chiêng Tây Nguyên là Kiệt tác truyền khẩu và phi vật thể của nhân loại (chuyển sang Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại năm 2008). Tại Việt Nam, di sản này cũng được đưa vào Danh mục Di sản văn hóa phi vật thể quốc gia theo Quyết định 5079/QĐ-BVHTTDL ngày 27/12/2012.',
                cites: ['unesco-2005']
              }
            ]
          },
          {
            heading: 'Cồng chiêng trong vòng đời và lễ hội mùa vụ',
            paragraphs: [
              {
                text: 'Tiếng cồng chiêng hiện diện trong hầu hết các nghi lễ trọng đại của buôn làng: lễ thổi tai cho trẻ sơ sinh, lễ trưởng thành, đám cưới, lễ mừng nhà rông mới, lễ mừng lúa mới (ăn cơm mới), lễ cầu mưa cho đến lễ bỏ mả (Pơ thi) tiễn người quá cố.',
                cites: ['unesco-2005']
              }
            ]
          }
        ],
        ritualSteps: [
          'Nghệ nhân chỉnh âm chiêng cẩn thận trước khi vào lễ (mỗi dàn chiêng có vai trò âm thanh riêng như chiêng mẹ, chiêng con).',
          'Chủ lễ cúng Giàng (thần linh) bằng rượu cần và lễ vật trước khi nổi hồi chiêng đầu tiên.',
          'Đội chiêng vừa đánh vừa di chuyển theo vòng tròn ngược chiều kim đồng hồ quanh cây nêu và đống lửa.',
          'Cả buôn làng cùng hòa vào vòng múa xoang và thưởng thức rượu cần.'
        ],
        regional: {
          bac: 'Tương đồng về mặt nhạc khí đồng với văn hóa cồng chiêng của người Mường (Hòa Bình, Thanh Hóa) trong các dịp Tết và lễ hội.',
          trung: 'Tập trung đậm đặc tại vùng Tây Nguyên (Kon Tum, Gia Lai, Đắk Lắk, Đắk Nông, Lâm Đồng) với sự đa dạng cao nhất về biên chế dàn chiêng.',
          nam: 'Giao lưu nghệ thuật cồng chiêng với các cộng đồng dân tộc bản địa vùng Đông Nam Bộ (S’tiêng, Chơ Ro, Mạ).'
        },
        pastVsPresent: {
          past: 'Mỗi buôn làng đều có nhiều bộ chiêng cổ quý giá, trẻ em lớn lên nghe tiếng chiêng và học đánh qua truyền khẩu tự nhiên.',
          present: 'Được UNESCO vinh danh, các địa phương mở lớp truyền dạy cồng chiêng cho thế hệ trẻ và tổ chức Festival Cồng chiêng định kỳ để giữ sức sống trong cộng đồng.'
        },
        myth: {
          claim: 'Di sản UNESCO chỉ công nhận riêng nhạc cụ cồng chiêng.',
          reality: 'UNESCO ghi danh toàn bộ "Không gian văn hóa" — bao gồm cả nghệ nhân diễn tấu, bài chiêng, nghi lễ buôn làng, nhà rông, nhà dài và môi trường rừng núi gắn với tiếng chiêng.',
          cites: ['unesco-2005']
        },
        references: [
          { sourceId: 'unesco-2005', chapter: 'Hồ sơ UNESCO (RL/00120, 2005/2008) & QĐ 5079/QĐ-BVHTTDL (2012)', detail: 'Ghi nhận phạm vi 17 cộng đồng dân tộc Tây Nguyên, tính thiêng của không gian diễn tấu và giá trị di sản đại diện của nhân loại.' }
        ]
      },
      {
        id: 'le-cap-sac-nguoi-dao',
        title: 'Lễ Cấp sắc của người Dao',
        subtitle: 'Nghi lễ trưởng thành và giáo dục đạo đức — Di sản Quốc gia',
        category: 'dan-toc',
        lunarTime: 'Tháng Chạp, Tháng Giêng hoặc Tháng Hai Âm lịch',
        image: IMAGES.taynguyen,
        icon: 'shield-check',
        summary: 'Nghi lễ vòng đời quan trọng bậc nhất của nam giới dân tộc Dao, công nhận sự trưởng thành cả về thể chất lẫn tâm linh và trao truyền chuẩn mực đạo đức sống thiện.',
        sections: [
          {
            heading: 'Ý nghĩa trưởng thành và giáo dục nhân cách',
            paragraphs: [
              {
                text: 'Trong cộng đồng người Dao, Lễ Cấp sắc là nghi lễ bắt buộc đối với nam giới (thường tổ chức vào mùa nông nhàn tháng 2, tháng 12 hoặc tháng Giêng Âm lịch theo thứ tự bố trước con sau, anh trước em sau). Chỉ khi đã qua lễ cấp sắc, người đàn ông Dao mới được cộng đồng công nhận là người trưởng thành, có đủ tư cách gánh vác việc gia đình, dòng họ.',
                cites: ['bvhttdl-capsac']
              },
              {
                text: 'Lễ cấp sắc có các bậc 3 đèn, 7 đèn và 12 đèn. Người thụ lễ được trao bản sắc bằng chữ Nôm ghi lai lịch, tên âm (pháp danh), tên thầy cúng và những điều giáo huấn đạo đức — khuyên răn biết tôn sư trọng đạo, hiếu kính cha mẹ, làm điều thiện và tránh điều ác.',
                cites: ['bvhttdl-capsac']
              }
            ]
          },
          {
            heading: 'Nghệ thuật diễn xướng và tính cộng đồng',
            paragraphs: [
              {
                text: 'Nghi lễ có sự tham gia của thầy cúng chính (thầy cả, thầy hai), họ hàng nội ngoại và dân bản, hòa quyện giữa nghi thức tâm linh với kho tàng văn hóa dân gian đặc sắc: hát đối đáp Páo dung, nghệ thuật tranh thờ, hình cắt giấy và các điệu múa truyền thống.',
                cites: ['bvhttdl-capsac']
              }
            ]
          }
        ],
        ritualSteps: [
          'Lễ nhận thầy: Trước ngày lễ chính khoảng 7 ngày, người thụ lễ cùng cha mang lễ vật (như gói muối lá dong ở người Dao Tiền) đến bái thầy cả và thầy hai.',
          'Kiêng kỵ trước lễ: Người thụ lễ thực hiện ăn chay thanh tịnh và giữ gìn lời ăn tiếng nói theo quy định từng ngành Dao.',
          'Nghi thức thụ lễ & Cấp đèn: Thực hiện các bài cúng, điệu múa, lên đàn cấp dấu và trao bản sắc chữ Nôm kèm lời giáo huấn đạo đức.',
          'Lễ tạ ơn thầy cúng và chung vui hát Páo dung cùng họ hàng, dân bản.'
        ],
        regional: {
          bac: 'Phổ biến sâu rộng tại các tỉnh miền núi phía Bắc (Lào Cai, Hà Giang, Tuyên Quang, Yên Bái, Sơn La, Quảng Ninh) với nhiều ngành như Dao Đỏ, Dao Tiền, Dao Quần trắng, Dao Thanh y.',
          trung: 'Các cộng đồng người Dao di cư vào khu vực Bắc Trung Bộ và Tây Nguyên vẫn duy trì chặt chẽ nghi lễ cấp sắc theo nếp dòng họ.',
          nam: 'Một số cộng đồng người Dao sinh sống tại Đông Nam Bộ vẫn giữ bản sắc và tổ chức lễ cấp sắc theo truyền thống dòng tộc.'
        },
        pastVsPresent: {
          past: 'Nghi lễ có thể kéo dài nhiều ngày đêm, đòi hỏi chuẩn bị công phu hàng năm trời (như thêu áo lễ, chuẩn bị lễ vật lớn).',
          present: 'Được Bộ VHTTDL ghi danh Di sản văn hóa phi vật thể quốc gia tại nhiều tỉnh; cộng đồng tổ chức gọn gàng, tiết kiệm hơn nhưng vẫn giữ nghiêm giá trị giáo dục đạo đức.'
        },
        myth: {
          claim: 'Lễ Cấp sắc chỉ là lễ phong chức làm thầy cúng.',
          reality: 'Đây là lễ trưởng thành phổ quát dành cho mọi nam giới người Dao nhằm xác lập trách nhiệm công dân trong cộng đồng và trao truyền các quy chuẩn đạo đức sống thiện.',
          cites: ['bvhttdl-capsac']
        },
        references: [
          { sourceId: 'bvhttdl-capsac', chapter: 'Cục Di sản văn hóa — Hồ sơ Nghi lễ Cấp sắc của người Dao', detail: 'Mô tả chi tiết lễ nhận thầy, các bậc 3–7–12 đèn, bản sắc chữ Nôm, hát Páo dung và giá trị giáo dục nhân cách.' }
        ]
      },
      {
        id: 'chol-chnam-thmay-khmer',
        title: 'Tết Chôl Chnăm Thmây (Dân tộc Khmer)',
        subtitle: 'Tết chịu tuổi, đắp núi cát và lễ tắm Phật đầu năm mới',
        category: 'dan-toc',
        lunarTime: 'Giữa tháng 4 Dương lịch (3–4 ngày)',
        image: IMAGES.taynguyen,
        icon: 'sun',
        summary: 'Lễ Tết cổ truyền lớn nhất năm của đồng bào Khmer Nam Bộ đánh dấu sự chuyển giao giữa mùa khô và mùa mưa, nổi bật với nghi lễ đắp núi cát hướng thiện và tắm Phật.',
        sections: [
          {
            heading: 'Ý nghĩa đón năm mới và chuyển mùa',
            paragraphs: [
              {
                text: 'Tết Chôl Chnăm Thmây (nghĩa là "vào năm mới" hay "lễ chịu tuổi") của đồng bào Khmer Nam Bộ thường diễn ra trong 3 ngày vào giữa tháng 4 Dương lịch (4 ngày nếu rơi vào năm nhuận), đánh dấu sự kết thúc mùa khô nắng gắt để đón mùa mưa mới cho mùa màng tốt tươi.',
                cites: ['ubdt-khmer']
              },
              {
                text: 'Trung tâm sinh hoạt của ngày Tết là ngôi chùa Khmer — nơi cộng đồng tụ họp dâng cơm cho chư tăng, nghe thuyết pháp và cùng nhau chia sẻ niềm vui năm mới.',
                cites: ['ubdt-khmer']
              }
            ]
          },
          {
            heading: 'Nghi lễ Đắp núi cát và Tắm Phật giàu tính nhân văn',
            paragraphs: [
              {
                text: 'Một trong những nghi lễ đặc sắc nhất của Tết Chôl Chnăm Thmây là tục đắp núi cát (Pun Phnum Khsach) trong khuôn viên chùa. Đồng bào tự mang cát đến đắp thành các ngọn núi nhỏ, trang trí cờ hoa và rào lại cẩn thận với ước nguyện tích phúc, giải trừ điều xấu và nhắc nhở con người sống nhân ái, kính Phật, trọng tăng.',
                cites: ['ubdt-khmer']
              },
              {
                text: 'Vào ngày cuối Tết, đồng bào thực hiện lễ tắm Phật bằng nước thơm hoa nhài để tỏ lòng tôn kính, sau đó chúc thọ, vẩy nước thơm báo hiếu ông bà cha mẹ và cầu chúc bình an cho mọi người.',
                cites: ['ubdt-khmer']
              }
            ]
          }
        ],
        ritualSteps: [
          'Ngày thứ nhất (Chôl Sangkran Thmây): Lễ rước Đại lịch (Maha Sangkran) và đón thời khắc giao thừa tại chùa.',
          'Ngày thứ hai (Wonbof): Dâng cơm sáng – trưa cho chư tăng và thực hiện lễ đắp núi cát cầu phúc trong sân chùa.',
          'Ngày thứ ba (Lơm Săk): Nghi lễ tắm tượng Phật bằng nước thơm, lễ cầu siêu cho tổ tiên và lễ chúc thọ, báo hiếu ông bà cha mẹ.'
        ],
        regional: {
          bac: 'Được giới thiệu rộng rãi trong các sự kiện giao lưu văn hóa 54 dân tộc (như Làng Văn hóa – Du lịch các dân tộc Việt Nam tại Hà Nội).',
          trung: 'Có nét tương đồng về thời điểm chuyển mùa tháng Tư với Tết Bunpimay và Tết té nước của các nước Đông Nam Á lục địa.',
          nam: 'Tổ chức rực rỡ khắp các phum sóc và chùa Khmer tại Trà Vinh, Sóc Trăng, An Giang, Kiên Giang, Bạc Liêu, Cà Mau với múa Lâm Thôn và nhạc ngũ âm.'
        },
        pastVsPresent: {
          past: 'Gắn chặt với chu kỳ nông nghiệp truyền thống của từng phum sóc, kéo dài nhiều ngày hội dân gian trong sân chùa.',
          present: 'Trở thành lễ hội văn hóa lớn của vùng Đồng bằng sông Cửu Long, vừa bảo tồn nguyên vẹn nghi lễ Phật giáo Nam tông vừa lan tỏa giao lưu cộng đồng.'
        },
        myth: {
          claim: 'Nghi lễ đắp núi cát trong chùa Khmer chỉ là trò chơi dân gian của trẻ nhỏ.',
          reality: 'Đắp núi cát là nghi lễ tín ngưỡng quan trọng mang giá trị giáo dục sâu sắc, nhắc nhở mọi thế hệ hướng thiện, sống nhân ái và giữ gìn đạo hiếu.',
          cites: ['ubdt-khmer']
        },
        references: [
          { sourceId: 'ubdt-khmer', chapter: 'Tư liệu Văn hóa Khmer Nam Bộ', detail: 'Ghi chép lịch 3–4 ngày Tết Chôl Chnăm Thmây, ý nghĩa nhân văn của nghi lễ đắp núi cát tại chùa Khmer và lễ tắm Phật.' }
        ]
      }
    ,
{
    "id": "tet-thanh-minh",
    "title": "Tết Thanh Minh & Tục Tảo mộ",
    "subtitle": "Tiết trời trong sáng cuối xuân và đạo lý chăm sóc phần mộ tổ tiên",
    "category": "le-tet",
    "lunarTime": "Đầu tháng 3 âm lịch (khoảng 4–5/4 dương lịch)",
    "image": null,
    "icon": "sprout",
    "summary": "Thanh Minh là một trong 24 tiết khí nông lịch, rơi vào khoảng đầu tháng Ba âm lịch. Người Việt chọn dịp này để cả gia đình, dòng họ cùng đi Tảo mộ (phát quang cỏ dại, đắp thêm đất lên mộ phần tổ tiên) và du xuân đạp thanh.",
    "sections": [
      {
        "heading": "Ý nghĩa tiết khí và đạo lý Tảo mộ",
        "paragraphs": [
          {
            "text": "Chữ 'Thanh' nghĩa là trong lành, 'Minh' nghĩa là sáng sủa — chỉ thời điểm mưa bụi mùa xuân vừa dứt, khí trời quang đãng thuận lợi cho việc thăm viếng nghĩa trang và tu sửa phần mộ gia tiên.",
            "cites": [
              "pkb-1915",
              "nt-1970"
            ]
          },
          {
            "text": "Theo ghi chép trong Việt Nam phong tục, các gia đình thường đem theo cuốc xẻng để phát cỏ, đắp đất mới cho mộ phần khỏi sụt lở sau mùa mưa, rồi bày hương hoa, trà quả khấn mời tổ tiên về chứng giám lòng thành của con cháu.",
            "cites": [
              "pkb-1915"
            ]
          }
        ]
      },
      {
        "heading": "Tảo mộ gắn với Đạp thanh du xuân",
        "paragraphs": [
          {
            "text": "Bên cạnh chiều sâu tưởng niệm người đã khuất, Thanh Minh xưa còn gắn với tục 'Đạp thanh' (giẫm lên cỏ xanh) — dịp nam nữ, gia đình dạo chơi đồng nội trong tiết xuân ấm áp, từng được Nguyễn Du khắc họa sống động trong Truyện Kiều.",
            "cites": [
              "nt-1970",
              "tnt-1997"
            ]
          }
        ]
      }
    ],
    "ritualSteps": [
      "Chọn ngày đẹp trong tiết Thanh Minh (không bắt buộc đúng duy nhất ngày đầu tiết), chuẩn bị hương hoa, trầu cau, nước sạch và dụng cụ dọn cỏ.",
      "Thắp hương xin phép Thổ địa tại khu nghĩa trang, sau đó làm sạch cỏ dại, lau dọn bia đá và đắp thêm đất mới quanh phần mộ.",
      "Bày lễ nhỏ gọn, thắp hương khấn vái tưởng niệm tổ tiên và kể cho con cháu nghe về thế hệ tiền nhân trong dòng họ.",
      "Về nhà làm mâm cơm cúng gia tiên hoặc tụ họp dòng họ (nhiều họ lớn ở miền Bắc và miền Trung kết hợp họp họ vào dịp Thanh Minh)."
    ],
    "regional": {
      "bac": "Nhiều gia đình kết hợp cúng Tết Hàn Thực (3/3 âm lịch) với đi tảo mộ tiết Thanh Minh; các dòng họ lớn thường tổ chức chạp họ tập trung.",
      "trung": "Ở Huế và nhiều tỉnh miền Trung, tảo mộ Thanh Minh diễn ra rất trang trọng, nhiều gia tộc chọn dịp này để tu sửa lăng mộ và đọc gia phả.",
      "nam": "Người Nam Bộ đi tảo mộ phổ biến nhất vào dịp cận Tết (tháng Chạp), nhưng nhiều gia đình gốc Hoa và gốc Bắc – Trung vẫn duy trì tảo mộ tiết Thanh Minh."
    },
    "pastVsPresent": {
      "past": "Cả họ mang cuốc xẻng, quang gánh đi bộ ra đồng sửa mộ đất, ăn uống ngay gần khu mộ sau khi hành lễ.",
      "present": "Phần lớn mộ đã xây kiên cố hoặc đặt tro cốt tại nghĩa trang công viên/chùa; gia đình ưu tiên dọn vệ sinh, dâng hoa tươi và tụ họp bữa cơm tưởng niệm."
    },
    "myth": {
      "claim": "Tết Thanh Minh cố định vào ngày mồng 3 tháng 3 âm lịch hằng năm.",
      "reality": "Thanh Minh tính theo tiết khí dương lịch (thường rơi vào ngày 4 hoặc 5/4 dương lịch), không cố định trùng ngày 3/3 âm lịch (Tết Hàn Thực), dù hai dịp thường ở rất gần nhau.",
      "cites": [
        "nt-1970"
      ]
    },
    "references": [
      {
        "sourceId": "pkb-1915",
        "chapter": "Mục Tiết Thanh Minh",
        "detail": "Mô tả chi tiết tục tảo mộ, đắp đất, lễ vật đơn giản và đạo lý hướng về tổ tiên của người Việt."
      },
      {
        "sourceId": "nt-1970",
        "chapter": "Mục Thanh Minh — Hàn Thực",
        "detail": "Phân biệt rõ cách tính lịch tiết khí Thanh Minh với ngày 3/3 âm lịch của Tết Hàn Thực."
      }
    ]
  },
  {
    "id": "le-vu-lan-ram-thang-bay",
    "title": "Lễ Vu Lan & Rằm tháng Bảy",
    "subtitle": "Mùa báo hiếu sinh thành và lễ Xá tội vong nhân giàu lòng nhân ái",
    "category": "tin-nguong",
    "lunarTime": "Rằm tháng Bảy (15/7 âm lịch)",
    "image": IMAGES.vulan,
    "icon": "flame",
    "summary": "Rằm tháng Bảy âm lịch là sự giao thoa sâu sắc giữa Lễ Vu Lan báo hiếu của Phật giáo (gắn với tích Mục Kiền Liên cứu mẹ) và tín ngưỡng Trung Nguyên – Xá tội vong nhân của dân gian Việt Nam.",
    "sections": [
      {
        "heading": "Đạo hiếu Vu Lan và nghi thức Bông hồng cài áo",
        "paragraphs": [
          {
            "text": "Bắt nguồn từ Kinh Vu Lan Bồn kể về Tôn giả Mục Kiền Liên nhờ hợp lực chư tăng cầu nguyện cứu mẹ thoát cảnh ngạ quỷ, Lễ Vu Lan đã hòa quyện tự nhiên vào truyền thống trọng chữ Hiếu của người Việt.",
            "cites": [
              "ta-1997",
              "tnt-1997"
            ]
          },
          {
            "text": "Từ thập niên 1960, nghi thức Bông hồng cài áo do Thiền sư Thích Nhất Hạnh khởi xướng đã trở thành biểu tượng văn hóa xúc động: hoa hồng đỏ cho người còn mẹ, hoa trắng cho người đã mất mẹ.",
            "cites": [
              "tnt-1997"
            ]
          }
        ]
      },
      {
        "heading": "Lễ cúng cô hồn và tinh thần bác ái cộng đồng",
        "paragraphs": [
          {
            "text": "Song song với lễ cúng Phật và cúng gia tiên trong nhà, dân gian có lệ cúng thí thực (cúng chúng sinh) ngoài sân vào buổi chiều để bố thí cho những linh hồn không nơi nương tựa — thể hiện lòng từ bi rộng mở của người Việt.",
            "cites": [
              "pkb-1915",
              "thd-gdttc"
            ]
          }
        ]
      }
    ],
    "ritualSteps": [
      "Cúng Phật (nếu gia đình thờ Phật) bằng lễ chay thanh tịnh, hương hoa và trái cây tươi.",
      "Cúng gia tiên trên bàn thờ tổ tiên (cỗ chay hoặc mặn tùy gia phong) để tưởng nhớ công ơn sinh thành.",
      "Cúng thí thực (chúng sinh) ngoài sân hoặc trước cửa nhà vào chiều tối với cháo loãng, bỏng gạo, muối gạo và hoa quả giản dị.",
      "Thăm hỏi, chăm sóc cha mẹ còn sống, đi chùa cầu an hoặc thả hoa đăng tưởng niệm."
    ],
    "regional": {
      "bac": "Coi trọng mâm cúng gia tiên và đi lễ chùa cầu siêu; nhiều gia đình làm lễ Vu Lan từ khoảng mồng 10 đến 15 tháng Bảy.",
      "trung": "Không khí trang nghiêm, đặc biệt tại Huế và Hội An nổi tiếng với nghi thức thả hoa đăng trên sông Hương, sông Hoài cầu quốc thái dân an.",
      "nam": "Cúng cô hồn rất phổ biến tại gia đình và cửa hiệu; nhiều chùa lớn tổ chức lễ Bông hồng cài áo và trao quà từ thiện cho người nghèo."
    },
    "pastVsPresent": {
      "past": "Nặng về lễ cúng cô hồn ngoài ngõ và đốt nhiều vàng mã hình nhân, quần áo giấy.",
      "present": "Giáo hội và cộng đồng khuyến khích hạn chế đốt vàng mã, chuyển sang ăn chay, làm từ thiện và bày tỏ lòng hiếu thảo thiết thực với cha mẹ."
    },
    "myth": {
      "claim": "Tháng Bảy âm lịch là 'tháng cô hồn' toàn điều xui xẻo, tuyệt đối không được làm việc quan trọng.",
      "reality": "Trong tinh thần Phật giáo và văn hóa Việt cổ truyền, tháng Bảy là mùa Báo hiếu và mùa An cư kết hạ của chư tăng — là tháng thiện lành hướng về lòng biết ơn và bố thí, không phải tháng kiêng kỵ cực đoan.",
      "cites": [
        "ta-1997"
      ]
    },
    "references": [
      {
        "sourceId": "pkb-1915",
        "chapter": "Mục Tết Trung Nguyên",
        "detail": "Ghi chép về tục cúng gia tiên, cúng chúng sinh ngày Rằm tháng Bảy và tinh thần tiết kiệm, tránh mê tín."
      },
      {
        "sourceId": "ta-1997",
        "chapter": "Tín ngưỡng Việt Nam — Lễ Vu Lan",
        "detail": "Phân tích sự kết hợp giữa lễ Vu Lan Phật giáo và tín ngưỡng dân gian Rằm tháng Bảy."
      },
      {
        "sourceId": "thd-gdttc",
        "chapter": "Quyển IV: Phong tục chí",
        "detail": "Ghi nhận tục cúng Trung Nguyên và làm lễ cầu siêu tại Nam Bộ đầu thế kỷ XIX."
      }
    ]
  },
  {
    "id": "tet-nguyen-tieu",
    "title": "Tết Nguyên Tiêu (Rằm tháng Giêng)",
    "subtitle": "Đêm trăng tròn đầu tiên của năm mới — lễ Thượng Nguyên cầu an",
    "category": "le-tet",
    "lunarTime": "Rằm tháng Giêng (15/1 âm lịch)",
    "image": null,
    "icon": "moon",
    "summary": "Tết Nguyên Tiêu (còn gọi là Tết Thượng Nguyên) là đêm rằm đầu tiên của năm âm lịch. Người Việt có câu 'Cúng quanh năm không bằng Rằm tháng Giêng', coi đây là dịp tổng kết mùa Tết và cầu bình an cho suốt cả năm.",
    "sections": [
      {
        "heading": "Vị trí đặc biệt của Rằm tháng Giêng trong tâm thức Việt",
        "paragraphs": [
          {
            "text": "Theo lịch pháp cổ, 'Nguyên' là thứ nhất, 'Tiêu' là đêm — Nguyên Tiêu là đêm trăng tròn đầu tiên khởi đầu chu kỳ một năm mới, gắn với lễ Thượng Nguyên trong hệ thống Tam Nguyên (Thượng – Trung – Hạ Nguyên).",
            "cites": [
              "nt-1970",
              "pkb-1915"
            ]
          },
          {
            "text": "Các gia đình thường làm lễ cúng gia tiên tại nhà và đi chùa lễ Phật cầu an, cầu sức khỏe; nhiều địa phương còn tổ chức đêm thơ Nguyên Tiêu và hội hoa đăng.",
            "cites": [
              "ta-1997"
            ]
          }
        ]
      }
    ],
    "ritualSteps": [
      "Dọn dẹp sạch sẽ bàn thờ gia tiên sau những ngày Tết Nguyên Đán.",
      "Chuẩn bị mâm cúng chay (dâng Phật) và mâm cúng mặn hoặc chay (dâng gia tiên) tùy nếp nhà, thường có chè trôi nước hoặc bánh trôi cầu tròn đầy.",
      "Thắp hương cầu bình an, thuận hòa cho cả gia đình trong năm mới.",
      "Đi chùa vãn cảnh, cầu an hoặc tham dự lễ hội hoa đăng, đêm thơ Nguyên Tiêu."
    ],
    "regional": {
      "bac": "Chuộng mâm cỗ cúng gia tiên tươm tất (xôi gấc, gà luộc, canh măng) và đi lễ chùa cầu an đầu năm.",
      "trung": "Chú trọng cúng chay nhẹ nhàng tại nhà và lễ Phật tại các chùa cổ ở Huế, Hội An (nổi bật với hội đèn lồng Nguyên Tiêu Hội An).",
      "nam": "Sôi động đặc biệt tại khu vực Chợ Lớn (TP.HCM) với lễ hội Nguyên Tiêu diễu hành nghệ thuật và cúng chè trôi nước cầu viên mãn."
    },
    "pastVsPresent": {
      "past": "Thường gắn với nghi thức cầu phúc tại đình chùa và hạ cây nêu ở một số vùng.",
      "present": "Kết hợp hài hòa giữa cúng gia tiên ấm cúng, đi lễ chùa cầu an và sinh hoạt Ngày Thơ Việt Nam (tổ chức đúng Rằm tháng Giêng hằng năm)."
    },
    "myth": {
      "claim": "Phải cúng sao giải hạn thật lớn vào Rằm tháng Giêng mới tránh được tai ương cả năm.",
      "reality": "Cốt lõi của Rằm tháng Giêng là hướng thiện, tưởng nhớ tổ tiên và khởi tâm bình an; giáo lý Phật giáo chính thống không khuyến khích nghi thức dâng sao giải hạn tốn kém, mê tín.",
      "cites": [
        "ta-1997"
      ]
    },
    "references": [
      {
        "sourceId": "pkb-1915",
        "chapter": "Mục Tết Thượng Nguyên",
        "detail": "Ghi chép về tục cúng Rằm tháng Giêng và đi lễ chùa đầu xuân của người Việt."
      },
      {
        "sourceId": "nt-1970",
        "chapter": "Mục Rằm tháng Giêng",
        "detail": "Giải thích ý nghĩa tên gọi Nguyên Tiêu, lễ vật truyền thống và câu tục ngữ dân gian."
      }
    ]
  },
  {
    "id": "dong-tho-nhap-trach",
    "title": "Tục Động thổ, Dựng nhà & Nhập trạch",
    "subtitle": "Chuỗi nghi lễ an cư lập nghiệp và tôn trọng đất đai nơi sinh sống",
    "category": "vong-doi",
    "lunarTime": "Theo dịp xây dựng & về nhà mới",
    "image": null,
    "icon": "home",
    "summary": "Với quan niệm 'An cư lạc nghiệp', việc làm nhà được xem là một trong những việc trọng đại nhất đời người Việt. Ba mốc nghi lễ chính gồm Động thổ (khởi công), Cất nóc (Thượng lương) và Nhập trạch (về nhà mới).",
    "sections": [
      {
        "heading": "Từ Động thổ đến Thượng lương (Cất nóc)",
        "paragraphs": [
          {
            "text": "Trước khi đào móng xây nhà, gia chủ làm lễ Động thổ kính cáo Thổ Công — vị thần cai quản mảnh đất theo tín ngưỡng dân gian — thể hiện thái độ tôn trọng tự nhiên trước khi cải tạo đất đai.",
            "cites": [
              "pkb-1915",
              "ta-1997"
            ]
          },
          {
            "text": "Khi dựng khung nhà gỗ truyền thống (hoặc đổ mái tầng trên cùng ngày nay), gia đình làm lễ Thượng lương (cất nóc) để tạ ơn đội thợ mộc, thợ xây và cầu ngôi nhà vững chãi bền lâu.",
            "cites": [
              "nt-1970"
            ]
          }
        ]
      },
      {
        "heading": "Lễ Nhập trạch — rước lửa ấm vào nhà mới",
        "paragraphs": [
          {
            "text": "Ngày dọn về nhà mới, gia chủ tự tay mang bài vị/bát hương gia tiên, bếp lửa (hoặc ấm nước đun sôi), gạo muối vào nhà trước để khơi nguồn sinh khí và sự ấm cúng cho tổ ấm mới.",
            "cites": [
              "ta-1997"
            ]
          }
        ]
      }
    ],
    "ritualSteps": [
      "Lễ Động thổ: Bày lễ vật giản dị tại khu đất, thắp hương khấn cáo Thổ Công rồi gia chủ cuốc những nhát đầu tiên khởi công.",
      "Lễ Cất nóc (Thượng lương): Cảm ơn thợ thuyền, đánh dấu mốc hoàn thiện phần khung mái an toàn.",
      "Lễ Nhập trạch: Gia chủ mang bát hương, gạo, muối, nước sạch vào nhà, bật đèn sáng và đun sôi ấm nước pha trà.",
      "Khấn cáo Thổ Công và rước gia tiên an vị trên bàn thờ mới, sau đó mời người thân chung vui bữa cơm tân gia."
    ],
    "regional": {
      "bac": "Coi trọng trình tự cả ba mốc Động thổ – Cất nóc – Nhập trạch, thường chuẩn bị xôi gà, trầu cau và ngũ quả đầy đủ.",
      "trung": "Chú trọng lễ tạ đất và lễ cúng Thần Tài – Thổ Địa gọn gàng, thành kính, coi trọng sự hài hòa hướng nhà đón gió tránh bão.",
      "nam": "Rất coi trọng ngày Tân gia mời họ hàng láng giềng chung vui; lễ cúng nhập trạch có thêm cặp đèn cầy, trà rượu và trái cây tươi."
    },
    "pastVsPresent": {
      "past": "Dựng nhà gỗ nhờ cả xóm đến giúp công, lễ cất nóc treo dải lụa đỏ lên đòn nóc chính.",
      "present": "Áp dụng linh hoạt cho cả nhà phố lẫn căn hộ chung cư (tập trung vào lễ Nhập trạch giản dị, an toàn phòng cháy thay vì đốt than củi trong phòng kín)."
    },
    "myth": {
      "claim": "Nhập trạch chung cư bắt buộc phải đốt bếp than tổ ong bước qua cửa mới có lộc.",
      "reality": "Tục đốt lửa xưa nhằm làm ấm và khử ẩm nhà đất mới xây; ở căn hộ chung cư hiện đại, chỉ cần bật bếp đun ấm nước sôi pha trà dâng lễ vừa đúng ý nghĩa giữ lửa vừa đảm bảo an toàn cháy nổ.",
      "cites": [
        "ta-1997"
      ]
    },
    "references": [
      {
        "sourceId": "pkb-1915",
        "chapter": "Mục Làm nhà — Động thổ",
        "detail": "Ghi chép nghi lễ khởi công, thượng lương và quan niệm an cư của người Việt xưa."
      },
      {
        "sourceId": "ta-1997",
        "chapter": "Nếp cũ — Con người Việt Nam",
        "detail": "Trình bày chi tiết lễ Nhập trạch và ý nghĩa của nước, gạo, lửa trong ngày về nhà mới."
      }
    ]
  },
  {
    "id": "mam-co-truyen-thong",
    "title": "Văn hóa Mâm cỗ Truyền thống",
    "subtitle": "Cấu trúc '4 bát 6 đĩa', triết lý âm dương và phép ứng xử trên mâm cơm",
    "category": "giao-tiep",
    "lunarTime": "Lễ Tết, Giỗ chạp & Cưới hỏi",
    "image": null,
    "icon": "utensils",
    "summary": "Mâm cỗ Việt Nam không chỉ là ẩm thực mà là bức tranh thu nhỏ về thẩm mỹ, triết lý hài hòa âm dương – ngũ vị và nếp ứng xử 'ăn trông nồi, ngồi trông hướng' trong gia đình, dòng họ.",
    "sections": [
      {
        "heading": "Cấu trúc mâm cỗ '4 bát 6 đĩa' và tính cộng đồng",
        "paragraphs": [
          {
            "text": "Trong lễ Tết và giỗ chạp truyền thống ở Bắc Bộ, mâm cỗ chuẩn mực thường theo lối '4 bát 6 đĩa' (cỗ lớn hơn có 6 bát 8 đĩa hoặc 8 bát 8 đĩa), cân bằng giữa món nước (canh bóng, canh măng, miến, mọc) và món khô (gà luộc, giò chả, nem rán, xôi, nộm).",
            "cites": [
              "nt-1970",
              "tnt-1997"
            ]
          },
          {
            "text": "Theo GS. Trần Ngọc Thêm, đặc trưng nổi bật của bữa ăn Việt là tính tổng hợp và tính cộng đồng: mọi món ăn bày chung trên một mâm tròn quanh bát nước chấm ở giữa, thể hiện sự gắn kết mọi thành viên.",
            "cites": [
              "tnt-1997"
            ]
          }
        ]
      },
      {
        "heading": "Phép lịch sự và thứ bậc trên mâm cỗ",
        "paragraphs": [
          {
            "text": "Trước khi dùng bữa, con cháu mời người lớn tuổi theo thứ bậc từ trên xuống dưới; khi gắp thức ăn giữ sự ý tứ, nhường phần ngon cho bậc cao niên và trẻ nhỏ.",
            "cites": [
              "pkb-1915",
              "nxk-kttnv"
            ]
          }
        ]
      }
    ],
    "ritualSteps": [
      "Bày biện mâm cỗ cân đối màu sắc (đỏ xôi gấc, vàng da gà, xanh rau thơm, trắng giò lụa) và hài hòa vị chua – cay – mặn – ngọt.",
      "Dâng mâm cỗ sạch sẽ lên bàn thờ gia tiên trước, sau khi tuần hương tàn mới hạ cỗ thụ lộc.",
      "Mời người cao tuổi nhất trong nhà ngồi vị trí trang trọng và cầm đũa trước khi cả mâm cùng dùng bữa.",
      "Giữ lời trò chuyện ôn hòa, gắp thức ăn gọn gàng, tránh gõ đũa hay lựa chọn thức ăn quá kỹ trên đĩa chung."
    ],
    "regional": {
      "bac": "Chuẩn mực cỗ 4 bát 6 đĩa hoặc 6 bát 8 đĩa, vị thanh hài hòa, không thể thiếu gà luộc lá chanh, nem rán, canh bóng thả hoặc măng khô.",
      "trung": "Cầu kỳ về hình thức và gia vị đậm đà, nổi bật với các món chả Huế, nem lụi, thịt luộc tôm chua, bánh bèo – bánh nậm.",
      "nam": "Phóng khoáng và giàu sản vật sông nước: thịt kho hột vịt, khổ qua nhồi thịt, gỏi ngó sen, chả giò, lẩu mắm hoặc canh chua."
    },
    "pastVsPresent": {
      "past": "Phân định chặt chẽ mâm trên (bậc trưởng thượng) và mâm dưới; ở đình làng xưa còn có tục chia phần cỗ mang về.",
      "present": "Cả gia đình quây quần chung mâm ấm cúng không còn phân biệt nặng nề; thực đơn giảm dầu mỡ, tăng rau xanh và ưu tiên ăn vừa đủ tránh lãng phí."
    },
    "myth": {
      "claim": "Cỗ cúng gia tiên bắt buộc phải đủ 4 bát 6 đĩa thật lớn mới thể hiện trọn vẹn lòng hiếu kính.",
      "reality": "Quy cách 4 bát 6 đĩa chỉ là khuôn mẫu phổ biến trong đại lễ ở Bắc Bộ xưa; truyền thống Việt luôn đề cao sự tươm tất vừa sức và lòng thành, kể cả với mâm cơm gia đình giản dị.",
      "cites": [
        "nt-1970",
        "pkb-1915"
      ]
    },
    "references": [
      {
        "sourceId": "tnt-1997",
        "chapter": "Chương Văn hóa ẩm thực",
        "detail": "Phân tích tính tổng hợp, tính cộng đồng và triết lý âm dương trong bữa ăn và mâm cỗ người Việt."
      },
      {
        "sourceId": "nt-1970",
        "chapter": "Mục Ẩm thực — Cỗ bàn",
        "detail": "Mô tả quy cách mâm cỗ 4 bát 6 đĩa, 6 bát 8 đĩa và nghệ thuật nấu cỗ truyền thống."
      }
    ]
  },
  {
    "id": "le-hoi-kate-nguoi-cham",
    "title": "Lễ hội Katê của người Chăm",
    "subtitle": "Đại lễ mùa thu bên tháp cổ tưởng nhớ thần linh, anh hùng và tổ tiên",
    "category": "dan-toc",
    "lunarTime": "Ngày 1 tháng 7 lịch Chăm (khoảng tháng 9–10 dương lịch)",
    "image": IMAGES.kate,
    "icon": "sun",
    "summary": "Lễ hội Katê là lễ hội dân gian lớn và thiêng liêng nhất trong năm của cộng đồng người Chăm theo đạo Bàlamôn tại Ninh Thuận và Bình Thuận, đã được Bộ VHTTDL công nhận là Di sản văn hóa phi vật thể quốc gia.",
    "sections": [
      {
        "heading": "Không gian nghi lễ từ đền tháp đến làng và gia đình",
        "paragraphs": [
          {
            "text": "Katê diễn ra theo ba không gian liên hoàn: đầu tiên là đại lễ tại các cụm tháp cổ (Pô Klong Garai, Pô Rômê, Pô Sah Inư), tiếp đến là lễ cúng tại làng (palei) và sau cùng là sum họp tưởng nhớ ông bà tại từng gia đình.",
            "cites": [
              "bvhttdl-kate"
            ]
          },
          {
            "text": "Nghi thức mở đầu đầy ý nghĩa là lễ rước y trang (trang phục các vị vua, thần) do đồng bào Raglai gìn giữ suốt cả năm trao lại cho người Chăm, phản ánh tình đoàn kết anh em gắn bó lâu đời giữa hai dân tộc.",
            "cites": [
              "bvhttdl-kate"
            ]
          }
        ]
      },
      {
        "heading": "Âm nhạc Ginăng – Saranai và vũ điệu truyền thống",
        "paragraphs": [
          {
            "text": "Trong lễ mở cửa tháp, lễ tắm tượng thần và mặc y trang, tiếng trống Ginăng, trống Paranưng, kèn Saranai và đàn Kanhi hòa cùng điệu múa quạt, múa đội nước tạo nên không gian nghệ thuật cổ kính đặc sắc.",
            "cites": [
              "bvhttdl-kate"
            ]
          }
        ]
      }
    ],
    "ritualSteps": [
      "Lễ đón và rước y trang từ cộng đồng người Raglai lên các cụm tháp cổ trong tiếng trống Ginăng và kèn Saranai.",
      "Lễ mở cửa tháp (Pơh Băng Yang), lễ tắm tượng thần bằng nước thơm nấu từ thảo mộc và mặc y trang mới.",
      "Đại lễ cúng tế trang nghiêm do các chức sắc Bàlamôn (Po Adhia, ông Kadhar, bà bóng Muk Pajau) chủ trì.",
      "Phần hội với múa Chăm, dệt thổ cẩm, làm gốm Bàu Trúc và lễ cúng gia tiên ấm cúng tại mỗi ngôi nhà."
    ],
    "regional": {
      "bac": "Được giới thiệu trong các chương trình giao lưu di sản tại Hà Nội và Làng Văn hóa các dân tộc Việt Nam.",
      "trung": "Trung tâm lớn nhất tại Ninh Thuận (Tháp Pô Klong Garai, Tháp Pô Rômê, Đền Pô Inư Nưgar) và Bình Thuận (Tháp Pô Sah Inư).",
      "nam": "Cộng đồng người Chăm tại TP.HCM và các tỉnh phía Nam thường trở về quê hương Ninh Thuận – Bình Thuận dự lễ hoặc tổ chức gặp mặt văn hóa."
    },
    "pastVsPresent": {
      "past": "Tổ chức hoàn toàn trong phạm vi cộng đồng làng Chăm và các đền tháp cổ theo lịch Saka truyền thống.",
      "present": "Vẫn giữ nguyên vẹn cốt lõi nghi lễ do Hội đồng chức sắc Bàlamôn chủ trì, đồng thời trở thành điểm hẹn văn hóa thu hút đông đảo công chúng đến tìm hiểu di sản Chăm."
    },
    "myth": {
      "claim": "Lễ hội Katê chỉ là lễ hội vui chơi giải trí trên tháp Chăm dành cho du khách.",
      "reality": "Katê trước hết là đại lễ tôn giáo – tín ngưỡng thiêng liêng tưởng nhớ các vị thần, vị vua có công (như Vua Pô Klong Garai dẫn thủy nhập điền) và tổ tiên dòng tộc; phần hội chỉ diễn ra sau khi hoàn tất các nghi thức trang nghiêm.",
      "cites": [
        "bvhttdl-kate"
      ]
    },
    "references": [
      {
        "sourceId": "bvhttdl-kate",
        "chapter": "Hồ sơ Di sản văn hóa phi vật thể quốc gia",
        "detail": "Ghi nhận trình tự nghi lễ rước y trang, mở cửa tháp, vai trò chức sắc và mối giao lưu văn hóa Chăm – Raglai."
      }
    ]
  },
  {
    "id": "thuc-hanh-then-tay-nung-thai",
    "title": "Thực hành Then của người Tày, Nùng, Thái",
    "subtitle": "Hành trình âm nhạc đàn Tính – hát Then kết nối con người với vũ trụ",
    "category": "dan-toc",
    "lunarTime": "Quanh năm (lễ cầu an, cầu mùa, mừng năm mới)",
    "image": null,
    "icon": "music",
    "summary": "Thực hành Then là nghi lễ tâm linh không thể thiếu của đồng bào Tày, Nùng, Thái tại 11 tỉnh miền núi phía Bắc Việt Nam, được UNESCO ghi danh là Di sản văn hóa phi vật thể đại diện của nhân loại ngày 12/12/2019.",
    "sections": [
      {
        "heading": "Hành trình từ Mường Đất lên Mường Trời",
        "paragraphs": [
          {
            "text": "Theo hồ sơ UNESCO (2019), lễ Then diễn tả hành trình Thầy Then (Ông Then, Bà Then) dẫn đoàn âm binh vượt qua nhiều cửa ải từ Mường Đất lên Mường Trời để dâng lễ vật và thỉnh cầu cho gia chủ bình an, khỏi bệnh, mùa màng tốt tươi hoặc chúc mừng năm mới.",
            "cites": [
              "unesco-2019-then"
            ]
          },
          {
            "text": "Khi Thầy Then cất tiếng hát bằng ngôn ngữ dân tộc mình, tay gảy đàn Tính (tính tẩu), chân rung chùm xóc nhạc, tay phất quạt là lúc cuộc hành trình tâm linh chính thức bắt đầu.",
            "cites": [
              "unesco-2019-then"
            ]
          }
        ]
      },
      {
        "heading": "Truyền khẩu qua nhiều thế hệ và giá trị nhân văn",
        "paragraphs": [
          {
            "text": "Then không chỉ là nghi lễ tín ngưỡng mà còn là kho tàng nghệ thuật tổng hợp gồm văn học, âm nhạc, múa và mỹ thuật dân gian, góp phần giáo dục đạo đức, lối sống nhân đạo và gắn kết tình đoàn kết giữa các cộng đồng dân tộc.",
            "cites": [
              "unesco-2019-then"
            ]
          }
        ]
      }
    ],
    "ritualSteps": [
      "Gia chủ bày mâm lễ vật phù hợp mục đích (cầu an, giải hạn, mừng thọ, cầu mùa) trước bàn thờ Then.",
      "Thầy Then mặc lễ phục truyền thống, chuẩn bị đàn Tính, chùm xóc nhạc, quạt và thanh âm dương.",
      "Cất tiếng hát Then kết hợp gảy đàn Tính dẫn dắt các chặng đường tâm linh dâng lễ lên Mường Trời.",
      "Kết thúc lễ bằng lời chúc phúc bình an, chia sẻ niềm vui và bữa cơm sum họp cùng họ hàng, bản làng."
    ],
    "regional": {
      "bac": "Tập trung sâu rộng nhất tại Đông Bắc (Cao Bằng, Lạng Sơn, Bắc Kạn, Tuyên Quang, Hà Giang, Thái Nguyên, Quảng Ninh, Bắc Giang) và Tây Bắc (Lào Cai, Lai Châu, Điện Biên).",
      "trung": "Chủ yếu hiện diện qua các hoạt động giao lưu di sản văn hóa các dân tộc Việt Nam.",
      "nam": "Được cộng đồng người Tày, Nùng di cư vào Tây Nguyên và Đông Nam Bộ bảo lưu qua các câu lạc bộ hát Then – đàn Tính."
    },
    "pastVsPresent": {
      "past": "Trao truyền khép kín qua hình thức truyền khẩu giữa các Thầy Then trong nghi lễ gia đình và bản làng.",
      "present": "Vừa duy trì thực hành nghi lễ truyền thống trong cộng đồng, vừa mở rộng các câu lạc bộ hát Then – đàn Tính giúp thế hệ trẻ học nhạc cụ và làn điệu dân tộc."
    },
    "myth": {
      "claim": "Hát Then chỉ là một thể loại ca hát giải trí trên sân khấu.",
      "reality": "UNESCO ghi danh 'Thực hành Then' (không chỉ 'Hát Then') bởi bản chất gốc của Then là một hệ thống thực hành nghi lễ tâm linh hoàn chỉnh gắn với vũ trụ quan, đạo đức và đời sống cộng đồng Tày, Nùng, Thái.",
      "cites": [
        "unesco-2019-then"
      ]
    },
    "references": [
      {
        "sourceId": "unesco-2019-then",
        "chapter": "Hồ sơ ghi danh Công ước 2003 (12/12/2019)",
        "detail": "Mô tả vai trò Thầy Then, nhạc cụ đàn Tính, chùm xóc nhạc, 11 tỉnh phân bố và giá trị giáo dục đạo đức cộng đồng."
      }
    ]
  },
  {
    "id": "nghe-thuat-xoe-thai",
    "title": "Nghệ thuật Xòe Thái & Lễ hội Xên Bản",
    "subtitle": "Vòng tay gắn kết bản mường Tây Bắc — Di sản văn hóa phi vật thể nhân loại",
    "category": "dan-toc",
    "lunarTime": "Mùa xuân, lễ hội bản mường & ngày vui gia đình",
    "image": null,
    "icon": "users",
    "summary": "Nghệ thuật Xòe Thái là loại hình múa dân gian đặc sắc biểu trưng cho tinh thần đoàn kết, cởi mở và hiếu khách của đồng bào Thái vùng Tây Bắc, được UNESCO ghi danh là Di sản văn hóa phi vật thể đại diện của nhân loại ngày 15/12/2021.",
    "sections": [
      {
        "heading": "Ba loại hình Xòe và 6 điệu Xòe cổ nền tảng",
        "paragraphs": [
          {
            "text": "Xòe Thái gồm ba hình thức chính: Xòe nghi lễ (trong lễ cúng bản mường Xên Bản, Xên Mường), Xòe vòng (mọi người nắm tay nhau thành vòng tròn quanh đống lửa hoặc ché rượu cần) và Xòe trình diễn (dùng khăn, nón, quạt, sạp tre).",
            "cites": [
              "unesco-2021-xoe"
            ]
          },
          {
            "text": "Từ 6 điệu Xòe cổ gốc — nổi bật là Khắm khen (nắm tay nhau), Nhôm khăn (tung khăn), Đổn hôn (bước tiến lùi) — người Thái gửi gắm triết lý bình đẳng: không phân biệt già trẻ, giàu nghèo, chủ hay khách đều hòa chung một vòng tròn.",
            "cites": [
              "unesco-2021-xoe"
            ]
          }
        ]
      }
    ],
    "ritualSteps": [
      "Mở đầu lễ hội bản mường (Xên Bản, Xên Mường) bằng nghi thức cúng thần linh cầu mưa thuận gió hòa, mùa màng tươi tốt.",
      "Đội nhạc công nổi tiếng trống, chiêng, khèn bè và đàn tính tẩu báo hiệu bắt đầu cuộc Xòe.",
      "Các nghệ nhân và người dân nắm tay nhau bước vào vòng Xòe cổ, dần mở rộng nhiều vòng tròn đồng tâm đón cả khách phương xa.",
      "Kết thúc trong không khí ấm áp bên ché rượu cần và lời hát chúc phúc cho bản mường yên vui."
    ],
    "regional": {
      "bac": "Cái nôi của Xòe Thái tại 4 tỉnh Tây Bắc: Yên Bái (Mường Lò – Nghĩa Lộ), Sơn La, Điện Biên và Lai Châu.",
      "trung": "Đồng bào Thái miền Tây Nghệ An, Thanh Hóa cũng có truyền thống múa lâm vông, khắc luống và sinh hoạt cộng đồng giàu bản sắc.",
      "nam": "Thường được trình diễn trong các ngày hội đại đoàn kết và tuần văn hóa Tây Bắc."
    },
    "pastVsPresent": {
      "past": "Chủ yếu diễn ra bên bếp lửa, sân nhà sàn trong các dịp cúng bản, mừng nhà mới, cưới hỏi và Tết cổ truyền.",
      "present": "Vẫn giữ sức sống tự nhiên trong sinh hoạt bản mường, đồng thời lan tỏa thành biểu tượng văn hóa tiêu biểu của du lịch cộng đồng Tây Bắc."
    },
    "myth": {
      "claim": "Xòe Thái chỉ dành riêng cho các thiếu nữ múa biểu diễn trên sân khấu.",
      "reality": "Xòe Thái là nghệ thuật cộng đồng đích thực: người già, trẻ nhỏ, đàn ông, phụ nữ và du khách đều có thể nắm tay nhau bước vào vòng Xòe bình đẳng.",
      "cites": [
        "unesco-2021-xoe"
      ]
    },
    "references": [
      {
        "sourceId": "unesco-2021-xoe",
        "chapter": "Hồ sơ ghi danh UNESCO (15/12/2021)",
        "detail": "Ghi nhận ba loại hình Xòe Thái, giá trị cố kết cộng đồng tại bốn tỉnh Tây Bắc (Yên Bái, Lai Châu, Sơn La, Điện Biên)."
      }
    ]
  },
  {
    "id": "le-hoi-gau-tao-nguoi-mong",
    "title": "Lễ hội Gầu Tào của người Mông",
    "subtitle": "Lễ dựng cây nêu cầu phúc đầu xuân giữa núi rừng Tây Bắc",
    "category": "dan-toc",
    "lunarTime": "Mùng 1 – Mùng 15 tháng Giêng âm lịch",
    "image": null,
    "icon": "mountain",
    "summary": "Gầu Tào (theo tiếng Mông nghĩa là 'chơi ngoài trời' hay 'hội chơi đồi') là lễ hội mùa xuân lớn và tiêu biểu nhất của đồng bào Mông vùng cao phía Bắc, đã được công nhận là Di sản văn hóa phi vật thể quốc gia.",
    "sections": [
      {
        "heading": "Nguồn gốc cầu phúc, cầu mệnh và nghi thức dựng cây nêu",
        "paragraphs": [
          {
            "text": "Theo truyền thống, lễ hội Gầu Tào ban đầu do một gia đình hoặc dòng họ tổ chức để tạ ơn trời đất khi cầu tự (cầu con), cầu sức khỏe hay mùa màng bội thu đã linh ứng, về sau phát triển thành ngày hội chung của cả bản mường.",
            "cites": [
              "bvhttdl-gautao"
            ]
          },
          {
            "text": "Tâm điểm của bãi hội (thường là một quả đồi bằng phẳng) là cây nêu làm từ cây tre cao thẳng, ngọn treo dải vải đỏ/đen, bầu rượu và bó lúa biểu trưng cho ước vọng no ấm, sinh sôi.",
            "cites": [
              "bvhttdl-gautao"
            ]
          }
        ]
      },
      {
        "heading": "Tiếng khèn Mông và không gian giao duyên mùa xuân",
        "paragraphs": [
          {
            "text": "Sau phần lễ trang nghiêm do thầy cúng chủ trì dưới gốc nêu, phần hội bùng nổ với múa khèn Mông, hát giao duyên (gầu plềnh), ném pao, đánh yến, bắn nỏ và thi giã bánh dày.",
            "cites": [
              "bvhttdl-gautao"
            ]
          }
        ]
      }
    ],
    "ritualSteps": [
      "Chọn bãi đồi rộng thoáng, chặt cây tre đẹp còn nguyên ngọn để dựng cây nêu làm trung tâm không gian lễ.",
      "Thầy cúng tiến hành lễ cúng trời đất, thần núi, tổ tiên dưới gốc cây nêu cầu phúc lành, bình an và mùa màng bội thu cho cả bản.",
      "Mở hội múa khèn Mông, ném pao, hát giao duyên và các môn thể thao truyền thống vùng cao.",
      "Làm lễ hạ cây nêu kết thúc mùa hội, chia sẻ niềm vui và lời hẹn gặp lại mùa xuân năm sau."
    ],
    "regional": {
      "bac": "Nổi bật nhất tại các huyện vùng cao Lào Cai (Bắc Hà, Si Ma Cai, Mường Khương), Yên Bái (Mù Cang Chải, Trạm Tấu, Văn Chấn) và Hà Giang.",
      "trung": "Cộng đồng người Mông vùng Tây Nghệ An tổ chức vui xuân ném pao, thổi khèn gần gũi về tinh thần.",
      "nam": "Các cộng đồng người Mông di cư tại Tây Nguyên vẫn giữ nhiều nét sinh hoạt vui xuân, múa khèn và ném pao đầu năm."
    },
    "pastVsPresent": {
      "past": "Do một gia đình đứng ra làm chủ lễ (thường tổ chức 3 năm liên tiếp để tạ lễ cầu phúc).",
      "present": "Được cộng đồng địa phương phối hợp tổ chức quy mô liên xã/huyện, góp phần bảo tồn tiếng khèn, trang phục thổ cẩm và tri thức dân gian người Mông."
    },
    "myth": {
      "claim": "Gầu Tào chỉ là hội chợ tình của thanh niên vùng cao.",
      "reality": "Gầu Tào trước hết là nghi lễ tâm linh cầu phúc – cầu mệnh – cầu mùa trang trọng gắn với cây nêu thiêng; giao duyên ném pao và múa khèn là một phần sinh hoạt văn hóa tươi vui trong phần hội.",
      "cites": [
        "bvhttdl-gautao"
      ]
    },
    "references": [
      {
        "sourceId": "bvhttdl-gautao",
        "chapter": "Hồ sơ Di sản văn hóa phi vật thể quốc gia",
        "detail": "Ghi nhận nghi thức dựng cây nêu, lễ cầu phúc đầu xuân và các diễn xướng khèn Mông, ném pao của đồng bào Mông."
      }
    ]
  },
      {
        "id": "gio-to-nghe-truyen-thong",
        "icon": "hammer",
        "category": "giao-tiep",
        "title": "Giỗ Tổ nghề truyền thống",
        "subtitle": "Đạo lý nhớ ơn người khai sáng và gìn giữ bí quyết làng nghề Việt",
        "lunarTime": "Theo ngày kỵ riêng từng nghề (như 12/8 sân khấu, 20/12 mộc)",
        "regionScope": "Khắp các làng nghề Bắc – Trung – Nam",
        "summary": "Nghi lễ tri ân các vị Tiên sư, Tổ nghề đã truyền dạy kỹ nghệ thủ công và nghệ thuật, củng cố phường hội và đạo đức nghề nghiệp qua nhiều thế hệ.",
        "sections": [
          {
            "heading": "Nguồn gốc và tinh thần 'Nhất nghệ tinh'",
            "paragraphs": [
              {
                "text": "Trong xã hội Việt Nam cổ truyền, bên cạnh huyết thống gia tộc còn tồn tại mối liên kết bền chặt của phường nghề và làng nghề. Mỗi nghề thủ công như gốm sứ, chạm khắc gỗ, đúc đồng, dệt lụa, kim hoàn hay sân khấu cổ truyền đều tôn thờ một vị Tổ nghề — người có công khai sáng, du nhập hoặc hoàn thiện kỹ thuật cho cộng đồng.",
                "cites": [
                  "pkb-1915",
                  "vdln-1773"
                ]
              },
              {
                "text": "Lễ Giỗ Tổ nghề thường tổ chức tại đình tổ, từ đường phường nghề hoặc ngay tại xưởng thợ. Dịp này không chỉ để tưởng niệm công đức tiền nhân mà còn là ngày hội tụ của các thế hệ thợ cả, thợ bạn và học trò, cùng nhắc nhớ chuẩn mực trung thực và tinh xảo trong lao động.",
                "cites": [
                  "nt-1970"
                ]
              }
            ]
          },
          {
            "heading": "Nghi thức tế Tổ và truyền nghề",
            "paragraphs": [
              {
                "text": "Trước ngày giỗ, các gia đình làm nghề lau dọn bàn thờ Tổ, bày biện sản phẩm tinh hoa mới chế tác cùng dụng cụ nghề sạch sẽ như lời báo công dâng lên Tiên sư. Nhiều làng nghề còn kết hợp nghi thức bái sư, công nhận thợ lành nghề hoặc thi tay nghề đầu xuân.",
                "cites": [
                  "nt-1970",
                  "vdln-1773"
                ]
              }
            ]
          }
        ],
        "pastVsPresent": {
          "past": "Tổ chức chặt chẽ theo quy ước phường nghề; bí quyết kỹ thuật thường chỉ truyền trong dòng họ hoặc nội bộ làng xã.",
          "present": "Mở rộng thành lễ hội tôn vinh nghệ nhân, kết hợp triển lãm sản phẩm thủ công mỹ nghệ và giao lưu du lịch văn hóa."
        },
        "myth": {
          "claim": "Tổ nghề chỉ là những nhân vật huyền thoại do dân gian tưởng tượng ra.",
          "reality": "Đa số các vị Tổ nghề Việt Nam là nhân vật lịch sử có thật được sử sách ghi danh rõ ràng như Lê Công Hành (nghề thêu), Nguyễn Minh Không (đúc đồng), Trần Lư (sơn mài).",
          "cites": [
            "vdln-1773",
            "pkb-1915"
          ]
        },
        "image": "",
        "ritualSteps": [
          "Dọn dẹp nhà thờ Tổ nghề, xưởng thợ hoặc gian thờ gia tiên; bày sản phẩm tinh hoa của nghề làm lễ vật dâng cúng.",
          "Chuẩn bị mâm lễ (hương, hoa, trầu cau, rượu, xôi gà hoặc lễ chay tùy phường hội) đúng ngày kỵ nhật Tổ nghề.",
          "Cử bô lão hoặc nghệ nhân cao niên dâng hương, đọc văn tế tưởng nhớ công đức vị Tổ khai sáng nghề.",
          "Họp mặt phường hội, thụ lộc và trao truyền kinh nghiệm, đạo đức nghề nghiệp cho thế hệ thợ trẻ."
        ],
        "regional": {
          "bac": "Đậm tính phường hội làng nghề lâu đời như gốm Bát Tràng, đúc đồng Ngũ Xã, mộc Chàng Sơn – Đồng Kỵ, tế Tổ theo nghi thức cổ ở đình làng.",
          "trung": "Gắn chặt với các làng nghề thủ công cung đình và thương cảng cổ như mộc Kim Bồng (Hội An), gốm Thanh Hà, đúc đồng Phường Đúc (Huế).",
          "nam": "Nổi bật với lễ Giỗ Tổ ngành Sân khấu (12/8 âm lịch) và Giỗ Tổ nghề mộc, kim hoàn tại các hội quán, đình miếu Gia Định – Chợ Lớn."
        },
        "references": [
          {
            "sourceId": "pkb-1915",
            "chapter": "Mục Thờ Nghệ sư",
            "detail": "Ghi chép về tục thờ Tổ sư các nghề thủ công trong gia đình và phường hội cổ truyền."
          },
          {
            "sourceId": "vdln-1773",
            "chapter": "Mục Phẩm vật & Công nghệ",
            "detail": "Ghi nhận lịch sử hình thành các nghề thủ công truyền thống và công trạng của các vị khai sáng nghề."
          },
          {
            "sourceId": "nt-1970",
            "chapter": "Hội hè đình đám & Phường hội",
            "detail": "Phân tích tổ chức phường nghề, lễ tế Tổ và vai trò giữ gìn bí quyết nghề của làng xã."
          }
        ]
      },
      {
        "id": "tuc-ket-cha-lang-xa",
        "icon": "handshake",
        "category": "giao-tiep",
        "title": "Tục kết chạ – kết nghĩa giữa các làng",
        "subtitle": "Giao ước tình nghĩa bền vững vượt qua ranh giới lũy tre làng",
        "lunarTime": "Dịp lễ hội mùa xuân & khi hai làng có việc hiếu hỉ trọng đại",
        "regionScope": "Đậm nét tại Kinh Bắc (Bắc Ninh – Bắc Giang) và đồng bằng Bắc Bộ",
        "summary": "Phong tục liên kết cộng đồng độc đáo giữa hai hay nhiều làng xã dựa trên giao ước tôn trọng, tương trợ khi hoạn nạn và cùng dự hội lễ như anh em một nhà.",
        "sections": [
          {
            "heading": "Bản chất xã hội và giao ước 'chạ anh – chạ em'",
            "paragraphs": [
              {
                "text": "Trái với định kiến cho rằng làng xã Việt xưa khép kín, tục kết chạ (còn gọi là kết nước nghĩa) cho thấy nhu cầu mở rộng giao lưu, hỗ trợ nhau chống thiên tai, chia sẻ nguồn nước và bảo vệ an ninh giữa các cộng đồng lân cận.",
                "cites": [
                  "nt-1970",
                  "unesco-quanho-2009"
                ]
              },
              {
                "text": "Hai làng kết chạ thường cùng thờ chung một vị Thành hoàng, có chung nguồn gốc cư dân hoặc từng giúp đỡ nhau trong biến cố lịch sử. Khi đã ăn thề kết chạ trước đình làng, dân hai làng đối xử với nhau theo lễ nghĩa 'chạ anh – chạ em', đặc biệt tại vùng Quan họ còn có lệ kiêng kết hôn giữa trai gái hai làng kết chạ để giữ trọn tình nghĩa trong sáng.",
                "cites": [
                  "unesco-quanho-2009",
                  "ndt-2004"
                ]
              }
            ]
          },
          {
            "heading": "Nghi lễ đón chạ trong ngày hội làng",
            "paragraphs": [
              {
                "text": "Mỗi khi một làng mở hội đình, làng kết chạ cử đoàn đại biểu gồm các cụ cao niên mặc áo dài khăn xếp mang lễ vật (trầu cau, hương hoa, oản quả) sang dự lễ. Làng chủ cử đoàn ra tận cổng làng nghênh đón trọng thể, mời ngồi chiếu trên và tổ chức canh hát giao lưu thâu đêm.",
                "cites": [
                  "unesco-quanho-2009"
                ]
              }
            ]
          }
        ],
        "pastVsPresent": {
          "past": "Ràng buộc chặt chẽ bằng văn bản giao ước lưu giữ tại đình làng, có quy định cụ thể về thứ bậc đón tiếp và lệ kiêng kết hôn.",
          "present": "Lệ kiêng kết hôn đã nới lỏng theo đời sống mới, nhưng nghi thức đón bạn chạ ngày hội xuân và giao lưu văn nghệ vẫn được trân trọng duy trì."
        },
        "myth": {
          "claim": "Tục kết chạ là hình thức chia phe phái địa phương mang màu sắc mê tín.",
          "reality": "Đây là thiết chế ngoại giao dân gian tinh tế, giúp hóa giải tranh chấp đất đai, tương trợ mùa màng và gắn kết cộng đồng nông thôn Việt Nam bền vững qua nhiều thế kỷ.",
          "cites": [
            "nt-1970",
            "ndt-2004"
          ]
        },
        "image": "",
        "ritualSteps": [
          "Đại diện chức sắc và bô lão hai làng bàn bạc giao ước, chọn ngày lành làm lễ kết nghĩa (kết chạ) tại đình làng.",
          "Hai làng cùng làm lễ cáo yết Thành hoàng, lập văn ước ghi rõ nghĩa vụ tương trợ và phép ứng xử anh – em.",
          "Vào dịp hội xuân hoặc kỳ tế lễ, làng em cử đoàn mang lễ vật sang chúc mừng, làng anh ra tận cổng làng nghênh đón.",
          "Duy trì quan hệ bền chặt qua nhiều đời: không tranh chấp địa giới, giúp nhau lúc thiên tai, và mở canh hát giao lưu."
        ],
        "regional": {
          "bac": "Phát triển rực rỡ nhất ở Kinh Bắc (Bắc Ninh – Bắc Giang), gắn chặt với 49 làng Quan họ gốc cùng lề lối mời trầu, đón bạn và hát canh qua đêm; vùng Trung du Đất Tổ gắn với kết nghĩa giữa các phường Xoan.",
          "trung": "Thể hiện qua mối giao hảo liên xã, liên giáp giữa các làng ven sông, ven phá khi cùng rước sắc phong hoặc phối hợp tế lễ chung.",
          "nam": "Không gọi là kết chạ nhưng thể hiện rõ qua tinh thần liên đình, tương trợ giữa các ban quý tế đình làng khi tổ chức lễ Kỳ Yên."
        },
        "references": [
          {
            "sourceId": "nt-1970",
            "chapter": "Tục kết chạ làng xã",
            "detail": "Khảo cứu chi tiết quy ước kết chạ, vai anh – vai em và nghi lễ giao hiếu giữa các làng cổ Bắc Bộ."
          },
          {
            "sourceId": "unesco-quanho-2009",
            "chapter": "Hồ sơ Quan họ Bắc Ninh",
            "detail": "Ghi nhận vai trò cốt lõi của tục kết chạ trong việc nuôi dưỡng và trao truyền lề lối chơi Quan họ."
          },
          {
            "sourceId": "ndt-2004",
            "chapter": "Văn hóa làng & Tín ngưỡng cộng đồng",
            "detail": "Phân tích cấu trúc liên kết liên làng trong không gian văn hóa truyền thống Việt Nam."
          }
        ]
      },
      {
        "id": "nghe-thuat-uong-tra-viet",
        "icon": "coffee",
        "category": "giao-tiep",
        "title": "Nghệ thuật uống trà & nếp tiếp khách Việt",
        "subtitle": "Từ bát chè xanh mộc mạc đến chén trà ướp hương sen thanh tao",
        "lunarTime": "Quanh năm · Lễ Tết · Tiếp khách gia đình",
        "regionScope": "Toàn quốc (nổi bật Thái Nguyên, Hà Nội, Huế, Bảo Lộc)",
        "summary": "Thú thưởng trà và nghi thức mời trà phản ánh tâm hồn tinh tế, hiếu khách và triết lý sống thanh đạm, khoan hòa của người Việt từ cung đình đến thôn dã.",
        "sections": [
          {
            "heading": "Từ trà tươi dân dã đến nghệ thuật ướp hương hoa",
            "paragraphs": [
              {
                "text": "Việt Nam nằm trong cái nôi cổ xưa của cây chè tự nhiên vùng Đông Nam Á. Từ thời Lê Quý Đôn ghi chép trong Vân Đài Loại Ngữ, người Việt đã sáng tạo hai mạch thưởng trà song hành: bát nước chè tươi đậm đà ở thôn quê và chén trà mạn ướp hương hoa sen, hoa nhài, hoa ngâu tinh tế nơi thị thành và phủ đệ.",
                "cites": [
                  "vdln-1773",
                  "nt-1970"
                ]
              },
              {
                "text": "Trà ướp sen Tây Hồ được xem là đỉnh cao cầu kỳ khi phải dùng gạo sen hái lúc tinh sương, ướp lặp lại nhiều lượt với trà mạn hảo hạng để hương hoa thấm sâu mà không làm át vị chát dịu hậu ngọt của lá trà.",
                "cites": [
                  "nt-1970"
                ]
              }
            ]
          },
          {
            "heading": "Phép pha trà và lễ nghĩa mời khách",
            "paragraphs": [
              {
                "text": "Người xưa coi trọng 'nhất thủy, nhì trà, tam pha, tứ ấm, ngũ quần anh'. Khi tiếp khách, chủ nhà tráng ấm chén bằng nước sôi, rót trà đều qua các chén quân (chuyên trà) để vị đậm nhạt đồng nhất, rồi dâng mời bằng hai tay kèm lời hỏi thăm ấm áp. Chén trà đi cùng miếng trầu là khởi đầu cho mọi câu chuyện hiếu hỉ.",
                "cites": [
                  "pkb-1915",
                  "nt-1970"
                ]
              }
            ]
          }
        ],
        "pastVsPresent": {
          "past": "Uống trà gắn liền với chõng tre, sập gụ và nhịp sống chậm rãi; giới nho sĩ phân định rõ độc ẩm, đối ẩm và quần ẩm.",
          "present": "Văn hóa trà cổ thụ Shan Tuyết vùng cao và không gian thưởng trà truyền thống đang hồi sinh mạnh mẽ trong giới trẻ đô thị."
        },
        "myth": {
          "claim": "Uống trà Việt phải tuân theo bộ quy tắc lễ nghi khắt khe, cầu kỳ như trà đạo Nhật Bản.",
          "reality": "Trà Việt không rập khuôn lễ nghi cứng nhắc mà đề cao sự tự nhiên, ấm áp tình người, tinh thần mến khách và sự hòa quyện với hương hoa bản địa (sen, nhài, ngâu).",
          "cites": [
            "vdln-1773",
            "nt-1970"
          ]
        },
        "image": "",
        "ritualSteps": [
          "Đun nước sạch tới độ sôi vừa tầm (khoảng 80–90°C với trà xanh), tráng nóng ấm và chén tống, chén quân.",
          "Đánh thức trà bằng một lượt nước nóng ngắn rồi rót bỏ để lá trà nở đều và dậy hương thanh.",
          "Hãm trà trong 30–60 giây, rót đều qua chén tống rồi chia sang các chén quân (nước nhất, nước nhì) để vị đồng đều.",
          "Dâng trà bằng hai tay, kính mời người lớn tuổi trước và thưởng trà chậm rãi cùng bánh mứt truyền thống."
        ],
        "regional": {
          "bac": "Ưa trà móc câu Thái Nguyên, trà sen Hà Nội pha đặc trong ấm tử sa hoặc gốm Bát Tràng, thưởng thức cùng bánh đậu xanh hay chè lam.",
          "trung": "Nổi bật nước chè xanh nấu đặc ở xứ Nghệ – Quảng và phong cách trà cung đình Huế dùng kèm bánh in, mứt gừng thanh nhã.",
          "nam": "Phổ biến trà đá giải nhiệt trong đời sống thường nhật, bên cạnh trà lài, trà sen nóng trong các buổi đờn ca tài tử và tiếp khách ngày Tết."
        },
        "references": [
          {
            "sourceId": "vdln-1773",
            "chapter": "Phẩm vật loại — Mục Trà",
            "detail": "Ghi chép sớm của Lê Quý Đôn về giống chè, cách sao chế và phong vị uống trà của người Việt thế kỷ XVIII."
          },
          {
            "sourceId": "nt-1970",
            "chapter": "Thú uống trà của người xưa",
            "detail": "Miêu tả nghệ thuật chọn nước, ướp trà sen và phong thái thưởng trà thanh lịch trong nếp nhà Việt."
          },
          {
            "sourceId": "pkb-1915",
            "chapter": "Phong tục tiếp khách",
            "detail": "Nêu vai trò của tuần trà và miếng trầu mở đầu câu chuyện trong giao tiếp truyền thống."
          }
        ]
      },
      {
        "id": "quan-ho-bac-ninh",
        "icon": "music",
        "category": "tin-nguong",
        "title": "Dân ca Quan họ Bắc Ninh & lề lối hát canh",
        "subtitle": "Di sản văn hóa phi vật thể đại diện của nhân loại (UNESCO 2009)",
        "lunarTime": "Mùa xuân (từ mùng 4 Giêng, cao điểm Hội Lim 13 tháng Giêng)",
        "regionScope": "49 làng Quan họ gốc vùng Kinh Bắc (Bắc Ninh – Bắc Giang)",
        "summary": "Hình thức sinh hoạt văn hóa – âm nhạc giao duyên bác học trong dân gian, kết tinh bởi kỹ thuật hát vang – rền – nền – nảy, tục kết bạn và ứng xử hào hoa vùng Kinh Bắc.",
        "sections": [
          {
            "heading": "Lề lối hát canh và nghệ thuật 'chơi Quan họ'",
            "paragraphs": [
              {
                "text": "Người Kinh Bắc không chỉ nói 'hát Quan họ' mà gọi là 'chơi Quan họ', nhấn mạnh đây là cả một hệ thống chuẩn mực văn hóa từ trang phục (áo tứ thân, nón quai thao, áo the khăn xếp), cách mời trầu cánh phượng đến lời ăn tiếng nói nhũn nhặn, tinh tế.",
                "cites": [
                  "unesco-quanho-2009",
                  "ndt-2004"
                ]
              },
              {
                "text": "Một canh hát Quan họ truyền thống trong nhà diễn ra thâu đêm theo trình tự chặt chẽ: mở đầu bằng các giọng lề lối (Hừ la, La rằng, Tình tang), chuyển sang giọng vặt phong phú đối đáp từng cặp câu, và khép lại bằng giọng giã bạn đầy lưu luyến như 'Người ơi người ở đừng về'.",
                "cites": [
                  "unesco-quanho-2009"
                ]
              }
            ]
          },
          {
            "heading": "Giá trị di sản nhân loại",
            "paragraphs": [
              {
                "text": "Ngày 30/09/2009, Dân ca Quan họ Bắc Ninh được UNESCO ghi danh vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại. Điểm đặc sắc của Quan họ truyền thống là hát không cần nhạc đệm, phô diễn trọn vẹn kỹ thuật thanh nhạc 'vang, rền, nền, nảy' qua lối hát đôi giọng dẫn và giọng luồn.",
                "cites": [
                  "unesco-quanho-2009"
                ]
              }
            ]
          }
        ],
        "pastVsPresent": {
          "past": "Hát mộc không nhạc đệm trong không gian gia đình (nhà chứa) hoặc ngoài trời dịp hội xuân; nghiêm ngặt lề lối đối đáp từng cặp.",
          "present": "Kết hợp bảo tồn hát canh truyền thống ở các làng gốc với biểu diễn trên thuyền rồng, sân khấu lễ hội và giảng dạy trong trường học."
        },
        "myth": {
          "claim": "Hát Quan họ luôn cần dàn nhạc đệm rộn ràng trên sân khấu lớn mới đúng điệu.",
          "reality": "Quan họ cổ truyền hát mộc hoàn toàn không nhạc đệm; nét tinh hoa nhất nằm ở kỹ thuật thanh nhạc 'vang, rền, nền, nảy' khi song ca và phong thái ứng xử hào hoa, nhũn nhặn.",
          "cites": [
            "unesco-quanho-2009"
          ]
        },
        "image": "",
        "ritualSteps": [
          "Chuẩn bị trang phục truyền thống (áo tứ thân, nón quai thao, áo the khăn xếp) và khay trầu têm cánh phượng đón bạn Quan họ.",
          "Mở đầu canh hát tại nhà chứa bằng các giọng lề lối trang trọng (Hừ la, La rằng, Tình tang) để kính tổ và chào bạn.",
          "Chuyển sang chặng giọng vặt với hàng trăm làn điệu đối đáp từng cặp câu, thi tài ứng đối tinh tế giữa liền anh và liền chị.",
          "Khép lại canh hát bằng các bài giọng giã bạn đầy lưu luyến ('Người ơi người ở đừng về') và tiễn bạn ra đầu làng."
        ],
        "regional": {
          "bac": "Tập trung tại 49 làng Quan họ gốc vùng Kinh Bắc: bờ Nam sông Cầu (Bắc Ninh: Viêm Xá, Bồ Sơn, Thị Cầu, Lim) và bờ Bắc sông Cầu (Việt Yên, Bắc Giang) với lề lối hát canh cổ truyền chặt chẽ.",
          "trung": "Lan tỏa qua các đoàn nghệ thuật, giao lưu di sản liên vùng và sinh hoạt câu lạc bộ yêu dân ca cổ truyền.",
          "nam": "Được cộng đồng người Việt khắp phương Nam đón nhận trong các lễ hội văn hóa và chương trình giao lưu di sản UNESCO ba miền."
        },
        "references": [
          {
            "sourceId": "unesco-quanho-2009",
            "chapter": "Hồ sơ ghi danh 30/09/2009",
            "detail": "Công nhận Dân ca Quan họ Bắc Ninh là Di sản văn hóa phi vật thể đại diện của nhân loại, nêu rõ lề lối hát canh và kỹ thuật vang – rền – nền – nảy."
          },
          {
            "sourceId": "ndt-2004",
            "chapter": "Di sản diễn xướng dân gian Bắc Bộ",
            "detail": "Phân tích không gian văn hóa 49 làng Quan họ gốc và chuẩn mực ứng xử 'chơi Quan họ'."
          }
        ]
      },
      {
        "id": "don-ca-tai-tu-nam-bo",
        "icon": "music-2",
        "category": "tin-nguong",
        "title": "Đờn ca tài tử Nam Bộ",
        "subtitle": "Nhạc thính phòng dân gian tri âm — Di sản UNESCO (2013)",
        "lunarTime": "Quanh năm · Lễ Kỳ Yên · Tiệc gia đình & đêm trăng miệt vườn",
        "regionScope": "21 tỉnh, thành phố khu vực Nam Bộ",
        "summary": "Loại hình nghệ thuật đờn và ca mang tính ngẫu hứng cao trên nền 20 bài bản tổ, kết tinh từ nhạc lễ – nhã nhạc cung đình hòa quyện cùng tâm hồn phóng khoáng đất phương Nam.",
        "sections": [
          {
            "heading": "Nguồn cội và tinh thần 'tài tử' tri âm",
            "paragraphs": [
              {
                "text": "Hình thành cuối thế kỷ XIX từ dòng nhạc lễ và nhã nhạc cung đình Huế theo bước chân lưu dân vào phương Nam, Đờn ca tài tử nhanh chóng hấp thụ hơi thở dân ca, hò lý sông nước để tạo nên một nghệ thuật thính phòng bình dị mà sâu lắng.",
                "cites": [
                  "unesco-dcatt-2013",
                  "sn-1973"
                ]
              },
              {
                "text": "Chữ 'tài tử' ở đây không có nghĩa là nghiệp dư theo nghĩa xoàng xĩnh, mà chỉ những người có tài hoa về âm nhạc, tụ họp ca đờn để chia sẻ nỗi lòng tri âm chứ không đặt nặng mục đích thương mại. Ngày 05/12/2013, UNESCO chính thức ghi danh Đờn ca tài tử Nam Bộ là Di sản văn hóa phi vật thể đại diện của nhân loại.",
                "cites": [
                  "unesco-dcatt-2013"
                ]
              }
            ]
          },
          {
            "heading": "Biên chế nhạc cụ và hệ thống 20 bài bản tổ",
            "paragraphs": [
              {
                "text": "Dàn nhạc tài tử truyền thống gồm các nhạc cụ chủ lực: đàn kìm (nguyệt), đàn tranh, đàn tỳ bà, đàn cò (nhị), sáo trúc, song lang giữ nhịp và về sau có thêm đàn ghi-ta phím lõm độc đáo. Nghệ nhân trình diễn ứng tác trên khung 20 bài bản tổ chia thành 4 điệu thức chính: Bắc (vui tươi), Hạ (trang nghiêm), Nam (man mác) và Oán (sâu lắng, bi ai).",
                "cites": [
                  "unesco-dcatt-2013",
                  "sn-1973"
                ]
              }
            ]
          }
        ],
        "pastVsPresent": {
          "past": "Sinh hoạt tự phát trong các gia đình yêu nhạc bên ấm trà đêm trăng; truyền dạy theo lối truyền khẩu 'nhấn nhá' từ thầy sang trò.",
          "present": "Phát triển hàng nghìn câu lạc bộ Đờn ca tài tử tại 21 tỉnh thành Nam Bộ, kết hợp liên hoan di sản quốc gia và trải nghiệm văn hóa miệt vườn."
        },
        "myth": {
          "claim": "Đờn ca tài tử và cải lương thực chất là một thể loại nghệ thuật giống hệt nhau.",
          "reality": "Đờn ca tài tử là nghệ thuật âm nhạc thính phòng dân gian không hóa trang, không diễn xuất kịch; còn cải lương là nghệ thuật sân khấu ra đời sau đó trên nền nhạc tài tử.",
          "cites": [
            "unesco-dcatt-2013",
            "sn-1973"
          ]
        },
        "image": "",
        "ritualSteps": [
          "Quy tụ nhóm tri âm (tài tử đờn và tài tử ca) trong không gian thân mật bên hiên nhà vườn, trên ghe xuồng hoặc tại đình làng.",
          "So dây, hòa điệu các nhạc cụ chủ lực (đàn kìm, đàn cò, đàn tranh, đàn bầu, guitar phím lõm, song loan giữ nhịp).",
          "Trình diễn xoay quanh 20 bài bản Tổ (Bắc, Hạ, Nam, Oán) với tinh thần ngẫu hứng, biến hóa trên khung nhịp chuẩn mực.",
          "Thưởng trà, đàm đạo nghệ thuật và truyền nghề trực tiếp theo lối truyền khẩu, không đặt nặng trình diễn thương mại."
        ],
        "regional": {
          "bac": "Giao lưu rộng rãi trong các liên hoan âm nhạc dân tộc và chương trình kết nối di sản ca trù – quan họ – tài tử.",
          "trung": "Kế thừa sâu sắc mạch nhạc lễ cung đình và ca Huế (nhạc Huế), tạo nên chiếc cầu nối âm nhạc bác học giữa miền Trung và phương Nam.",
          "nam": "Cái nôi phát triển rực rỡ khắp 21 tỉnh thành Nam Bộ: từ Gia Định – Biên Hòa đến Bạc Liêu – Cần Thơ – Mỹ Tho, nơi khai sinh bản Dạ cổ hoài lang."
        },
        "references": [
          {
            "sourceId": "unesco-dcatt-2013",
            "chapter": "Hồ sơ ghi danh 05/12/2013",
            "detail": "Công nhận Nghệ thuật Đờn ca tài tử Nam Bộ là Di sản văn hóa phi vật thể đại diện của nhân loại tại Baku."
          },
          {
            "sourceId": "sn-1973",
            "chapter": "Sinh hoạt văn hóa miệt vườn",
            "detail": "Khắc họa không gian chơi đờn ca tài tử phóng khoáng, trọng tình tri âm của cư dân Nam Bộ."
          }
        ]
      },
      {
        "id": "hat-xoan-phu-tho",
        "icon": "landmark",
        "category": "tin-nguong",
        "title": "Hát Xoan Phú Thọ (Hát cửa đình)",
        "subtitle": "Dân ca nghi lễ vùng Đất Tổ — Di sản văn hóa nhân loại (UNESCO 2017)",
        "lunarTime": "Từ Mùng 1 đến Mùng 5 Tết & dịp Giỗ Tổ Hùng Vương (10/3 âm lịch)",
        "regionScope": "4 phường Xoan gốc tại TP. Việt Trì, Phú Thọ và vùng ven sông Lô",
        "summary": "Lối hát thờ thần cổ xưa nhất vùng châu thổ sông Hồng (còn gọi là Khúc môn đình), gắn liền với tín ngưỡng thờ cúng Hùng Vương và khát vọng cầu mùa phồn thực đầu xuân.",
        "sections": [
          {
            "heading": "Khúc môn đình và 3 chặng hát nghi lễ",
            "paragraphs": [
              {
                "text": "Hát Xoan (tên gốc là hát Xuân) là loại hình dân ca lễ nghi phong tục gắn với 4 phường Xoan gốc: An Thái, Phù Đức, Kim Đới và Thét (Phú Thọ). Ngay từ mùng 1 Tết, các phường Xoan khai xuân tại đình, miếu cổ rồi lần lượt đi hát giao lưu kết nghĩa với các làng ven sông Lô.",
                "cites": [
                  "unesco-hatxoan-2017",
                  "ndt-2004"
                ]
              },
              {
                "text": "Một buổi Hát Xoan đầy đủ đi qua 3 chặng liên hoàn: Hát thờ (chúc tụng vua Hùng, Thành hoàng), Hát quả cách (14 quả cách ngợi ca thiên nhiên, bốn mùa và nghề nông), và Hát hội (giao duyên đối đáp sôi nổi giữa đào, kép và trai gái bản làng).",
                "cites": [
                  "unesco-hatxoan-2017"
                ]
              }
            ]
          },
          {
            "heading": "Hành trình bảo tồn kỳ diệu được UNESCO ghi nhận",
            "paragraphs": [
              {
                "text": "Được UNESCO ghi danh vào Danh sách Di sản cần bảo vệ khẩn cấp ngày 24/11/2011, nhờ nỗ lực phục hồi mạnh mẽ của các nghệ nhân cao tuổi và cộng đồng địa phương, ngày 08/12/2017 Hát Xoan Phú Thọ đã trở thành di sản đầu tiên trên thế giới được UNESCO chuyển thành công sang Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại.",
                "cites": [
                  "unesco-hatxoan-2017"
                ]
              }
            ]
          }
        ],
        "pastVsPresent": {
          "past": "Chỉ trình diễn trong không gian thiêng của cửa đình dịp đầu xuân; nghệ nhân truyền nghề khép kín trong phạm vi 4 phường gốc.",
          "present": "Mở rộng truyền dạy cho thế hệ trẻ và du khách tại các di tích gốc (như Miếu Lãi Lèn) nhưng vẫn giữ nguyên bản 3 chặng hát thờ – quả cách – hội."
        },
        "myth": {
          "claim": "Hát Xoan chỉ là một điệu dân ca giải trí thông thường giống các điệu hát hội khác.",
          "reality": "Yếu tố cốt lõi làm nên giá trị cổ xưa của Hát Xoan chính là tính nghi lễ thờ thần cửa đình gắn với tín ngưỡng thờ cúng Hùng Vương, có cấu trúc 3 chặng chặt chẽ.",
          "cites": [
            "unesco-hatxoan-2017"
          ]
        },
        "image": "",
        "ritualSteps": [
          "Phường Xoan gốc chuẩn bị trang phục, trống nhỏ, phách tre và hành hương đến cửa đình, miếu cổ vào dịp đầu xuân.",
          "Thực hiện chặng 1 (Hát thờ): dâng các làn điệu nghi lễ kính cáo Vua Hùng và Thành hoàng làng cầu quốc thái dân an.",
          "Thực hiện chặng 2 (Hát quả cách): trình diễn 14 quả cách ca ngợi thiên nhiên, mùa màng, đạo hiếu và cảnh sinh hoạt nông tang.",
          "Thực hiện chặng 3 (Hát hội): các đào xoan, kép xoan hát giao duyên, múa tập thể cùng dân làng trong không khí hội xuân."
        ],
        "regional": {
          "bac": "Phát tích và lưu giữ cốt lõi tại 4 phường Xoan gốc ở Việt Trì, Phú Thọ (An Thái, Phù Đức, Kim Đới, Thét) và các làng kết nghĩa ven sông Lô, sông Hồng.",
          "trung": "Được giới thiệu rộng rãi trong các chương trình bảo tồn di sản liên vùng và giáo dục âm nhạc dân tộc.",
          "nam": "Hiện diện trong các dịp lễ Giỗ Tổ Hùng Vương tại Đền tưởng niệm các Vua Hùng ở TP. Hồ Chí Minh và các tỉnh phía Nam."
        },
        "references": [
          {
            "sourceId": "unesco-hatxoan-2017",
            "chapter": "Quyết định 24/11/2011 & 08/12/2017",
            "detail": "Ghi nhận Hát Xoan Phú Thọ là di sản đầu tiên trên thế giới được UNESCO chuyển từ Danh sách cần bảo vệ khẩn cấp sang Danh sách đại diện của nhân loại."
          },
          {
            "sourceId": "ndt-2004",
            "chapter": "Hát cửa đình vùng Đất Tổ",
            "detail": "Phân tích lớp văn hóa cổ trong 31 bài bản Xoan và mối gắn kết giữa phường Xoan với đình làng."
          }
        ]
      },
      {
        "id": "cho-phien-cho-tet",
        "icon": "store",
        "category": "giao-tiep",
        "title": "Chợ phiên & Chợ Tết cổ truyền",
        "subtitle": "Không gian giao thương, gặp gỡ và gửi gắm phong vị quê hương",
        "lunarTime": "Theo phiên cố định (2–7, 3–8...) & cao điểm 23–30 tháng Chạp",
        "regionScope": "Khắp nông thôn đồng bằng, chợ nổi Nam Bộ và vùng cao phía Bắc",
        "summary": "Chợ phiên và chợ Tết không chỉ là nơi trao đổi sản vật địa phương mà còn là sinh hoạt văn hóa cộng đồng, nơi gìn giữ ký ức làng quê và tinh thần du xuân đón Tết.",
        "sections": [
          {
            "heading": "Nhịp sống chợ phiên trong xã hội nông nghiệp",
            "paragraphs": [
              {
                "text": "Ở nông thôn Việt Nam xưa, các làng trong cùng một tổng thường luân phiên họp chợ theo ngày âm lịch (như phiên 1–6, 2–7, 3–8) để người dân vừa sản xuất nông nghiệp vừa trao đổi nông sản, nông cụ và đồ thủ công. Lê Quý Đôn từng ghi nhận mạng lưới chợ quê dày đặc là mạch máu kinh tế – xã hội của làng Việt.",
                "cites": [
                  "vdln-1773",
                  "pkb-1915"
                ]
              },
              {
                "text": "Đặc biệt ở vùng cao phía Bắc (như chợ phiên Bắc Hà, Đồng Văn, Cán Cấu), chợ phiên cuối tuần còn là ngày hội văn hóa để đồng bào các dân tộc mặc trang phục thổ cẩm đẹp nhất xuống chợ gặp gỡ, giao lưu, thưởng thức thắng cố và thổi khèn.",
                "cites": [
                  "ndt-2004"
                ]
              }
            ]
          },
          {
            "heading": "Phong vị Chợ Tết những ngày áp Tết",
            "paragraphs": [
              {
                "text": "Từ sau ngày 23 tháng Chạp, chợ quê bước vào những phiên chợ Tết đông vui nhất năm. Người đi chợ không chỉ mua lá dong, gạo nếp, cành đào, chậu cúc, tranh Tết hay bộ bát đĩa mới, mà còn để cảm nhận không khí sum vầy, hỏi thăm mùa màng và chúc nhau một năm mới thuận lợi.",
                "cites": [
                  "nt-1970"
                ]
              }
            ]
          }
        ],
        "pastVsPresent": {
          "past": "Chợ là trung tâm thông tin, giao duyên và trao đổi sản vật gần như duy nhất của cộng đồng nông thôn.",
          "present": "Dù siêu thị và thương mại điện tử phát triển, chợ phiên vùng cao, chợ nổi và chợ hoa Tết vẫn là điểm hẹn văn hóa không thể thay thế mỗi độ xuân về."
        },
        "myth": {
          "claim": "Người xưa đi chợ Tết chỉ thuần túy để mua sắm hàng hóa vật chất.",
          "reality": "Cách nói 'đi chơi chợ Tết' cho thấy chợ quê còn là không gian giao lưu văn hóa, gặp gỡ tình làng nghĩa xóm và hưởng không khí cầu may đầu xuân.",
          "cites": [
            "pkb-1915",
            "nt-1970"
          ]
        },
        "image": "",
        "ritualSteps": [
          "Theo lịch phiên âm lịch (thường họp 5 ngày một phiên hoặc từ 23 đến 30 tháng Chạp với chợ Tết), người dân sửa soạn gánh hàng từ tinh mơ.",
          "Trao đổi nông sản, lá dong, gạo nếp, trầu cau, hoa đào, hoa mai, tranh Tết và đồ thủ công làng nghề.",
          "Gặp gỡ họ hàng, láng giềng, thưởng thức quà chợ quê (bánh đúc, bún riêu, chè nóng) và thăm hỏi chuyện mùa màng năm cũ.",
          "Mua một cành hoa, bao muối hoặc tờ lịch mới mang về nhà lấy vía may mắn cho năm mới."
        ],
        "regional": {
          "bac": "Chợ phiên họp theo ngày âm lịch bên cổng làng, gốc đa; nổi bật chợ hoa Hàng Lược (Hà Nội) và các chợ phiên vùng cao giàu sắc màu thổ cẩm.",
          "trung": "Gắn với các chợ bến sông, chợ phiên miền biển – miền nguồn trao đổi mắm muối, thổ sản và gốm mộc trước Tết.",
          "nam": "Độc đáo với chợ nổi trên sông (Cái Răng, Ngã Năm) và bến hoa xuân 'trên bến dưới thuyền' rực rỡ mai vàng, vạn thọ."
        },
        "references": [
          {
            "sourceId": "vdln-1773",
            "chapter": "Khu vũ & Phong tục chợ phiên",
            "detail": "Ghi chép lịch sử về mạng lưới chợ phiên và lịch họp chợ theo ngày âm lịch ở nông thôn Việt Nam."
          },
          {
            "sourceId": "pkb-1915",
            "chapter": "Tục đi chợ Tết",
            "detail": "Mô tả không khí sắm sửa hoa quả, tranh Tết và sinh hoạt cộng đồng tại chợ phiên cuối năm."
          },
          {
            "sourceId": "ndt-2004",
            "chapter": "Không gian văn hóa chợ quê",
            "detail": "Phân tích chợ phiên như thiết chế kinh tế – văn hóa gắn kết miền xuôi và miền ngược."
          },
          {
            "sourceId": "nt-1970",
            "chapter": "Chợ quê & Chợ Tết cổ truyền",
            "detail": "Ghi lại phong vị quà quê, cách giao tiếp và nét đẹp nhân tình trong phiên chợ Tết."
          }
        ]
      },
      {
        "id": "tho-thanh-hoang-ong-dia-than-tai",
        "icon": "shield",
        "category": "tin-nguong",
        "title": "Thờ Thành hoàng làng & Ông Địa – Thần Tài",
        "subtitle": "Tín ngưỡng bảo hộ đất đai, cộng đồng làng xã và mưu sinh an lành",
        "lunarTime": "Lễ Kỳ Yên (mùa xuân/thu) · Ngày vía Thần Tài (Mùng 10 Giêng)",
        "regionScope": "Thành hoàng toàn quốc · Ông Địa – Thần Tài đậm nét tại Nam Bộ",
        "summary": "Hai lớp tín ngưỡng gắn bó mật thiết với đất đai và sinh kế: Thành hoàng che chở chung cho cả làng xã tại đình làng, còn Ông Địa – Thần Tài gần gũi trong từng mái nhà và cửa hiệu.",
        "sections": [
          {
            "heading": "Thành hoàng làng — vị thần bảo hộ cộng đồng",
            "paragraphs": [
              {
                "text": "Mỗi làng Việt truyền thống đều thờ một hoặc nhiều vị Thành hoàng tại ngôi đình chung. Thành hoàng có thể là nhiên thần (thần núi, thần sông), nhân thần có công khai hoang lập ấp, đánh giặc cứu nước hoặc truyền dạy nghề cho dân, được các triều đại phong kiến ban sắc phong tôn kính.",
                "cites": [
                  "pkb-1915",
                  "sn-1973"
                ]
              },
              {
                "text": "Khi người Việt vào khẩn hoang phương Nam, tín ngưỡng Thành hoàng Bổn cảnh trở thành điểm tựa tinh thần quy tụ lưu dân, thể hiện tập trung trong lễ cúng đình Kỳ Yên cầu quốc thái dân an, mưa thuận gió hòa.",
                "cites": [
                  "sn-1973"
                ]
              }
            ]
          },
          {
            "heading": "Ông Địa – Thần Tài trong nếp nhà và đời sống mưu sinh",
            "paragraphs": [
              {
                "text": "Khác với bàn thờ tổ tiên đặt ở vị trí cao trang trọng, ban thờ Ông Địa – Thần Tài đặt sát mặt đất hướng ra cửa chính để trông coi thổ địa và đón tài lộc. Theo khảo cứu của Huỳnh Ngọc Trảng, hình tượng Ông Địa bụng phệ, tay cầm quạt, miệng cười hiền hậu phản ánh tâm thức lạc quan, bao dung và gắn bó với đất đai của cư dân Nam Bộ.",
                "cites": [
                  "hnt-1993",
                  "sn-1973"
                ]
              }
            ]
          }
        ],
        "pastVsPresent": {
          "past": "Thờ Thổ Địa cầu đất đai màu mỡ, xua đuổi thú dữ khi khẩn hoang; việc cúng lễ giản dị bằng sản vật trong vườn nhà.",
          "present": "Ngày vía Thần Tài (mùng 10 tháng Giêng) trở thành dịp cầu công việc hanh thông, nhưng giới nghiên cứu khuyến nghị giữ tâm thế giản dị, tránh phô trương hay mê tín cầu lợi."
        },
        "myth": {
          "claim": "Ông Địa là vị thần xa lạ, cầu kỳ, chỉ dành riêng cho giới thương nhân buôn bán lớn.",
          "reality": "Trong dân gian Nam Bộ, Ông Địa là hiện thân gần gũi, hiền hòa của thần Đất khai hoang, biểu tượng cho sự thật thà, bình an và tinh thần làm ăn chân chính của mọi nhà.",
          "cites": [
            "sn-1973",
            "hnt-1993"
          ]
        },
        "image": "",
        "ritualSteps": [
          "Tại cộng đồng: dân làng sửa soạn đình miếu, tổ chức lễ tế Thành hoàng (lễ Kỳ Yên, lễ cầu phúc) theo nghi thức cổ truyền.",
          "Tại gia đình: đặt ban thờ Ông Địa – Thần Tài ở vị trí sạch sẽ sát mặt đất gần cửa chính, quay ra hướng đón sinh khí.",
          "Thường nhật và ngày mùng 1, ngày rằm, vía Thần Tài (mùng 10 tháng Giêng) thay nước sạch, dâng hoa tươi, trái cây, tách trà hoặc cà phê.",
          "Giữ nếp làm ăn chân chính, hòa thuận với láng giềng — coi đó là gốc rễ để giữ phúc lộc lâu bền."
        ],
        "regional": {
          "bac": "Chú trọng thờ Thành hoàng tại đình làng và Thổ Công trên bàn thờ gia đình; tục lập ban thờ Thần Tài sát đất lan tỏa mạnh từ cuối thế kỷ XX.",
          "trung": "Kết hợp thờ Thành hoàng, Tiền hiền – Hậu hiền khai canh lập làng tại đình và tục thờ Đất đai trong các gia đình buôn bán phố cổ.",
          "nam": "Gắn liền hai lớp tín ngưỡng: lễ Kỳ Yên đình làng quy mô lớn và ban thờ Ông Địa – Thần Tài phổ biến trong hầu hết gia đình, cúng bông vạn thọ, trái cây và tách cà phê sáng."
        },
        "references": [
          {
            "sourceId": "pkb-1915",
            "chapter": "Mục Thờ Thành hoàng & Thổ công",
            "detail": "Giải thích nguồn gốc sắc phong Thành hoàng làng và vai trò vị thần bảo hộ cộng đồng."
          },
          {
            "sourceId": "sn-1973",
            "chapter": "Đình thần & Tín ngưỡng khai hoang Nam Bộ",
            "detail": "Phân tích hình tượng Ông Địa bình dị và lễ Kỳ Yên gắn với lịch sử mở cõi phương Nam."
          },
          {
            "sourceId": "hnt-1993",
            "chapter": "Ông Địa & Tín ngưỡng dân gian Nam Bộ",
            "detail": "Khảo cứu nhân học về sự hòa quyện giữa tín ngưỡng Thổ Địa bản địa và Thần Tài trong đời sống đô thị – miệt vườn."
          }
        ]
      },
      {
        "id": "le-bo-ma-po-thi-gia-rai-ba-na",
        "icon": "trees",
        "category": "dan-toc",
        "title": "Lễ Bỏ mả (Pơ thi) người Gia Rai – Ba Na",
        "subtitle": "Nghi lễ tiễn biệt linh hồn và đỉnh cao nghệ thuật nhà mồ Tây Nguyên",
        "lunarTime": "Mùa khô (khoảng tháng 11 đến tháng 3 dương lịch, sau vụ thu hoạch)",
        "regionScope": "Các buôn làng Gia Rai, Ba Na tại Gia Lai, Kon Tum (Tây Nguyên)",
        "summary": "Nghi lễ vòng đời lớn nhất và giàu tính nghệ thuật tổng hợp nhất của cư dân Tây Nguyên, kết thúc giai đoạn tang chế để giải phóng linh hồn người mất và đưa người sống trở lại nhịp đời mới.",
        "sections": [
          {
            "heading": "Quan niệm nhân sinh về sự chia tay trọn vẹn",
            "paragraphs": [
              {
                "text": "Theo tín ngưỡng truyền thống của người Gia Rai và Ba Na, sau khi chôn cất, gia đình vẫn mang cơm nước ra phần mộ chăm nom trong nhiều năm. Chỉ khi đủ điều kiện tổ chức Lễ Bỏ mả (Pơ thi), mối ràng buộc giữa người sống và linh hồn người đã khuất mới chính thức khép lại để linh hồn bước sang vòng tuần hoàn tái sinh mới.",
                "cites": [
                  "bvh-pothi",
                  "ndt-2004"
                ]
              },
              {
                "text": "Vì ý nghĩa giải thoát và tái sinh đó, Pơ thi không mang không khí u ám mà là một lễ hội cộng đồng rộn rã tiếng cồng chiêng, vòng múa xoang và rượu cần kéo dài nhiều ngày với sự chung tay của cả buôn làng.",
                "cites": [
                  "bvh-pothi"
                ]
              }
            ]
          },
          {
            "heading": "Kiến trúc nhà mồ và điêu khắc tượng gỗ dân gian",
            "paragraphs": [
              {
                "text": "Trước ngày lễ nhiều tuần, các nghệ nhân trong buôn cùng nhau dựng nhà mồ mái cao vẽ hoa văn truyền thống và đẽo hàng loạt tượng gỗ dân gian đặt quanh hàng rào mộ (tượng người ôm mặt suy tư, tượng mẹ bồng con, tượng chim thú). Đây được đánh giá là đỉnh cao của nghệ thuật điêu khắc dân gian mộc mạc mà giàu sức biểu cảm ở Việt Nam.",
                "cites": [
                  "bvh-pothi",
                  "ndt-2004"
                ]
              }
            ]
          }
        ],
        "pastVsPresent": {
          "past": "Kéo dài nhiều ngày, tiêu tốn nhiều trâu bò lễ vật nên nhiều gia đình phải tích góp từ 5 đến 10 năm mới làm lễ được.",
          "present": "Được ghi danh Di sản văn hóa phi vật thể quốc gia; nhiều buôn làng tổ chức gọn nhẹ, tiết kiệm hơn nhưng vẫn bảo tồn nghệ thuật đẽo tượng nhà mồ và diễn tấu cồng chiêng."
        },
        "myth": {
          "claim": "Lễ Bỏ mả là sự ruồng bỏ, vô tình hay quên lãng người đã khuất.",
          "reality": "Ngược lại, Pơ thi là lễ tiễn biệt lớn nhất, tốn kém công sức và trọn vẹn nghĩa tình nhất của gia đình – buôn làng để linh hồn người mất được siêu thoát trọn vẹn.",
          "cites": [
            "bvh-pothi",
            "ndt-2004"
          ]
        },
        "image": "",
        "ritualSteps": [
          "Sau nhiều năm chăm sóc mộ phần, gia đình và dòng họ chuẩn bị lúa gạo, rượu cần, gỗ quý và mời nghệ nhân dựng nhà mồ, tạc tượng gỗ.",
          "Cả buôn làng tụ hội thổi tù và, đánh cồng chiêng, múa xoang quanh nhà mồ để tiễn đưa linh hồn người đã khuất.",
          "Thực hiện nghi thức chia của (bày vật dụng sinh hoạt quanh nhà mồ) và trình diễn hóa trang (như ma bùn Pram ở người Gia Rai).",
          "Khép lại lễ Pơ thi: chính thức chấm dứt tang chế, trả lại sự tự do cho người còn sống và để linh hồn người mất an yên về thế giới tổ tiên."
        ],
        "regional": {
          "bac": "Không có tục bỏ mả Pơ thi nhưng chia sẻ điểm tương đồng về quan niệm hoàn tất chu kỳ tang lễ (lễ cải táng, hết tang) trong văn hóa tang ma Việt.",
          "trung": "Tập trung đậm đặc tại vùng cao nguyên Gia Lai – Kon Tum – Đắk Lắk: người Gia Rai nổi bật với nhà mồ lớn, tượng gỗ và điệu múa Pram; người Ba Na chú trọng hoa văn mái nhà mồ và nhịp chiêng cộng đồng; người Ê Đê có nghi thức thả gà trên mộ và đẩy cầu thang giả.",
          "nam": "Được giới thiệu trong các không gian bảo tàng dân tộc học và lễ hội văn hóa các dân tộc Việt Nam để lan tỏa hiểu biết về mỹ thuật tượng nhà mồ Tây Nguyên."
        },
        "references": [
          {
            "sourceId": "bvh-pothi",
            "chapter": "Hồ sơ Di sản văn hóa phi vật thể quốc gia",
            "detail": "Ghi nhận giá trị nghệ thuật điêu khắc tượng nhà mồ, âm nhạc cồng chiêng và nhân sinh quan của lễ Pơ thi."
          },
          {
            "sourceId": "ndt-2004",
            "chapter": "Tín ngưỡng vòng đời các dân tộc Tây Nguyên",
            "detail": "Phân tích ý nghĩa xã hội và tâm linh của lễ bỏ mả trong cộng đồng Gia Rai, Ba Na và Ê Đê."
          }
        ]
      },
      {
        "id": "le-cung-ben-nuoc-e-de",
        "icon": "droplets",
        "category": "dan-toc",
        "title": "Lễ Cúng Bến nước của người Ê Đê",
        "subtitle": "Nghi lễ tri ân nguồn nước rừng và ý thức bảo vệ sinh thái buôn làng",
        "lunarTime": "Đầu năm mới hoặc sau vụ thu hoạch mùa khô (tháng 2–3 dương lịch)",
        "regionScope": "Các buôn làng người Ê Đê tại Đắk Lắk và Tây Nguyên",
        "summary": "Nghi lễ cộng đồng quan trọng bậc nhất gắn với tín ngưỡng đa thần của người Ê Đê, tạ ơn Thần Nước (Yang Ea) đã ban nguồn sống trong lành và nhắc nhở cả buôn giữ gìn rừng đầu nguồn.",
        "sections": [
          {
            "heading": "Bến nước — trái tim sinh thái và tâm linh của buôn làng",
            "paragraphs": [
              {
                "text": "Khi lập buôn mới, người Ê Đê bao giờ cũng chọn nơi có mạch nước ngầm trong vắt chảy ra từ chân rừng già để dựng bến nước chung. Theo luật tục Ê Đê (Klei Kpa), nguồn nước do Thần Nước (Yang Ea) cai quản; bất kỳ ai làm ô uế bến nước hoặc chặt phá cây cổ thụ che bóng đầu nguồn đều bị cộng đồng nghiêm phạt.",
                "cites": [
                  "ndt-2004"
                ]
              },
              {
                "text": "Hằng năm sau vụ mùa, già làng và chủ bến nước (Pô Pin Ea — theo chế độ mẫu hệ thường do người phụ nữ có uy tín trong dòng họ khai lập buôn đảm nhiệm) chọn ngày lành tổ chức Lễ Cúng Bến nước để tạ ơn thần linh và cầu mưa thuận gió hòa cho mùa rẫy sắp tới.",
                "cites": [
                  "ndt-2004"
                ]
              }
            ]
          },
          {
            "heading": "Trình tự dọn bến, cúng thần và rước nước về nhà dài",
            "paragraphs": [
              {
                "text": "Sáng sớm, thanh niên trong buôn phát quang bụi rậm, thay mới các máng dẫn nước bằng tre nứa. Thầy cúng bày lễ vật gồm ché rượu cần, gà, heo, vòng đồng bên dòng nước, đọc lời khấn trang trọng giữa tiếng cồng chiêng vang vọng. Sau lễ, phụ nữ dùng quả bầu khô múc những giọt nước mới trong lành nhất mang về nhà dài, mở đầu ngày hội uống rượu cần chung vui toàn buôn.",
                "cites": [
                  "ndt-2004"
                ]
              }
            ]
          }
        ],
        "pastVsPresent": {
          "past": "Gắn trực tiếp với đời sống sinh hoạt hằng ngày khi cả buôn lấy nước ăn uống và tắm giặt tại bến nước đầu nguồn.",
          "present": "Dù nhiều buôn đã có nước máy, Lễ Cúng Bến nước vẫn được phục dựng và duy trì như biểu tượng giáo dục bảo vệ rừng đầu nguồn và gắn kết cộng đồng."
        },
        "myth": {
          "claim": "Chủ bến nước (Pô Pin Ea) là người sở hữu riêng nguồn nước và có đặc quyền thu lợi từ buôn làng.",
          "reality": "Trong xã hội mẫu hệ Ê Đê, chủ bến nước không sở hữu tư nhân nguồn nước mà là người gánh vác trách nhiệm trông nom, tổ chức lễ cúng và nhắc nhở cộng đồng bảo vệ tài sản chung.",
          "cites": [
            "ndt-2004"
          ]
        },
        "image": "",
        "ritualSteps": [
          "Trước lễ (thường sau vụ thu hoạch), thanh niên trai tráng trong buôn cùng dọn sạch bến nước, phát quang lối đi và sửa ống dẫn nước tre.",
          "Chủ bến nước (Pô Pin Ea) cùng thầy cúng bày lễ vật (rượu cần, gà hoặc heo) bên giọt nước đầu nguồn để cảm tạ thần Nước (Yang Ea).",
          "Nghi thức rước nước đầu năm bằng quả bầu khô về nhà dài, kết hợp tiếng cồng chiêng vang vọng khắp buôn làng.",
          "Cộng đồng quây quần uống rượu cần tại nhà chủ bến nước, nhắc nhở nhau luật tục bảo vệ rừng đầu nguồn và giữ sạch nguồn nước chung."
        ],
        "regional": {
          "bac": "Tương đồng về triết lý tôn trọng nguồn nước với lễ rước nước đầu xuân ở các lễ hội đình làng ven sông Hồng.",
          "trung": "Đậm nét nhất tại Đắk Lắk và Tây Nguyên: người Ê Đê Kpă giữ vai trò chủ bến nước Pô Pin Ea, người Ê Đê Bih – M'dhur kết hợp hát sử thi Khan; người Gia Rai, Ba Na, M'nông cùng có lễ cúng giọt nước bảo vệ rừng nguồn.",
          "nam": "Chia sẻ chung tinh thần tri ân thủy thần của cư dân vùng sông nước Nam Bộ trong các lễ cúng cầu an bến sông."
        },
        "references": [
          {
            "sourceId": "ndt-2004",
            "chapter": "Luật tục & Lễ cúng bến nước Tây Nguyên",
            "detail": "Phân tích vai trò của Pô Pin Ea và giá trị sinh thái bền vững trong tín ngưỡng cúng thần Nước của người Ê Đê."
          }
        ]
      },
      {
        "id": "le-hoi-ok-om-bok-khmer",
        "icon": "waves",
        "category": "dan-toc",
        "title": "Lễ hội Ok Om Bok (Cúng Trăng & Đua ghe Ngo)",
        "subtitle": "Di sản văn hóa phi vật thể quốc gia của đồng bào Khmer Nam Bộ",
        "lunarTime": "Rằm tháng Mười âm lịch hằng năm",
        "regionScope": "Trà Vinh, Sóc Trăng và các tỉnh đồng bằng sông Cửu Long",
        "summary": "Một trong ba lễ hội lớn nhất trong năm của người Khmer Nam Bộ, bày tỏ lòng biết ơn Thần Mặt Trăng đã bảo hộ mùa màng, nổi bật với nghi thức đút cốm dẹp và giải đua ghe Ngo sôi động.",
        "sections": [
          {
            "heading": "Lễ Cúng Trăng và nghi thức đút cốm dẹp",
            "paragraphs": [
              {
                "text": "Tổ chức vào đêm Rằm tháng Mười âm lịch — thời điểm kết thúc mùa mưa và bước vào vụ thu hoạch lúa mới — Ok Om Bok (còn gọi là Lễ Cúng Trăng) là dịp người Khmer dâng sản vật nông nghiệp mới thu hoạch như cốm dẹp (làm từ nếp non rang giã dẹt), khoai, chuối, dừa tươi để tạ ơn Thần Mặt Trăng.",
                "cites": [
                  "bvh-okombok-2014",
                  "sn-1973"
                ]
              },
              {
                "text": "Khi trăng lên đỉnh đầu, vị Achar hoặc bậc cao niên làm lễ khấn tạ, sau đó thực hiện nghi thức đút cốm dẹp cho trẻ nhỏ, vừa đút vừa vỗ nhẹ lưng hỏi ước nguyện năm tới — gửi gắm niềm tin vào một mùa vụ bội thu và tương lai tốt đẹp.",
                "cites": [
                  "bvh-okombok-2014"
                ]
              }
            ]
          },
          {
            "heading": "Đua ghe Ngo và thả đèn nước Lôiprotip",
            "paragraphs": [
              {
                "text": "Gắn liền với lễ Cúng Trăng là hội thả đèn nước (Lôiprotip) lung linh trên sông và giải Đua ghe Ngo quy tụ hàng chục đội ghe dài gần 30 mét của các ngôi chùa Khmer. Chiếc ghe Ngo được xem như vật thiêng của cả phum sóc, thể hiện sức mạnh đoàn kết và tinh thần thượng võ của cư dân vùng sông nước. Năm 2014, Bộ VHTTDL đã công nhận Lễ hội Ok Om Bok là Di sản văn hóa phi vật thể quốc gia.",
                "cites": [
                  "bvh-okombok-2014"
                ]
              }
            ]
          }
        ],
        "pastVsPresent": {
          "past": "Chủ yếu là nghi lễ nông nghiệp trong phạm vi phum sóc và giao hữu ghe Ngo giữa các ngôi chùa lân cận.",
          "present": "Trở thành Tuần lễ Văn hóa – Thể thao – Du lịch lớn của cả vùng Tây Nam Bộ, tăng cường giao lưu gắn bó giữa các dân tộc Khmer – Kinh – Hoa."
        },
        "myth": {
          "claim": "Lễ hội Ok Om Bok chỉ là một giải đua thuyền thể thao sôi động trên sông.",
          "reality": "Cốt lõi tâm linh của Ok Om Bok là nghi thức Cúng Trăng và đút cốm dẹp tri ân thiên nhiên sau một năm lao động; đua ghe Ngo là phần hội tiễn nước giàu tinh thần đoàn kết phum sóc.",
          "cites": [
            "bvh-okombok-2014",
            "sn-1973"
          ]
        },
        "image": "",
        "ritualSteps": [
          "Chuẩn bị lễ vật Cúng Trăng vào tối rằm tháng 10 âm lịch: cốm dẹp mới giã, dừa tươi, chuối, khoai, bánh kẹo bày trước sân chùa hoặc sân nhà.",
          "Khi trăng lên cao, vị Achar hoặc người lớn tuổi thắp hương đọc lời khấn cảm tạ thần Mặt Trăng đã phù hộ mùa màng bội thu.",
          "Thực hiện nghi thức đút cốm dẹp cho trẻ em và hỏi ước nguyện năm mới, gửi gắm mong ước no ấm và bình an.",
          "Thả đèn nước (Loy Pratip), đèn gió và tổ chức giải Đua ghe Ngo sôi động trên sông để tiễn nước, kết thúc mùa mưa."
        ],
        "regional": {
          "bac": "Được giới thiệu rộng rãi trong Tuần lễ Đại đoàn kết các dân tộc Việt Nam tại Làng Văn hóa – Du lịch các dân tộc (Đồng Mô, Hà Nội).",
          "trung": "Lan tỏa như một di sản văn hóa tiêu biểu trong chương trình giao lưu văn hóa các dân tộc anh em cả nước.",
          "nam": "Tâm điểm tại Đồng bằng sông Cửu Long: Trà Vinh trọng thể quanh Ao Bà Om với lễ rước kiệu và nghệ thuật Dù kê; Sóc Trăng rực rỡ giải Đua ghe Ngo trên sông Maspéro; Bạc Liêu – Kiên Giang – An Giang ấm cúng lễ Cúng Trăng tại phum sóc."
        },
        "references": [
          {
            "sourceId": "bvh-okombok-2014",
            "chapter": "Quyết định 2684/QĐ-BVHTTDL (08/2014)",
            "detail": "Công nhận Lễ hội Ok Om Bok của đồng bào Khmer là Di sản văn hóa phi vật thể quốc gia."
          },
          {
            "sourceId": "sn-1973",
            "chapter": "Lễ hội cộng đồng Đồng bằng sông Cửu Long",
            "detail": "Miêu tả không khí Cúng Trăng, thả đèn nước và đua ghe Ngo gắn kết các dân tộc anh em vùng châu thổ."
          }
        ]
      },
      {
        "id": "le-hoi-long-tong-tay-nung",
        "icon": "sprout",
        "category": "dan-toc",
        "title": "Lễ hội Lồng Tồng (Xuống đồng) Tày – Nùng",
        "subtitle": "Nghi lễ cầu mùa đầu xuân và hội tung còn vùng thung lũng Việt Bắc",
        "lunarTime": "Từ Mùng 4 đến Rằm tháng Giêng âm lịch",
        "regionScope": "Tuyên Quang, Bắc Kạn, Lạng Sơn, Cao Bằng, Thái Nguyên",
        "summary": "Lễ hội nông nghiệp đầu xuân tiêu biểu của đồng bào Tày – Nùng, kết hợp nghi thức cày tịch điền mở đất, dâng mâm tồng tạ ơn Thần Nông và trò chơi tung còn giao duyên rộn ràng.",
        "sections": [
          {
            "heading": "Ý nghĩa 'Xuống đồng' và nghi thức cày đường cày đầu xuân",
            "paragraphs": [
              {
                "text": "Trong tiếng Tày – Nùng, 'Lồng Tồng' có nghĩa là 'Xuống đồng'. Lễ hội được tổ chức trên thửa ruộng đẹp và rộng nhất của bản làng vào đầu tháng Giêng để cầu Thần Nông, Thành hoàng ban cho mưa thuận gió hòa, mùa màng tươi tốt, bản mường bình yên.",
                "cites": [
                  "bvh-longtong",
                  "ndt-2004"
                ]
              },
              {
                "text": "Mở đầu phần lễ, các gia đình rước mâm tồng (gồm xôi ngũ sắc, bánh chưng gù, gà luộc, rượu men lá) ra bãi hội. Sau khi thầy Tào hoặc thầy Then dâng hương khấn cầu mùa, vị trưởng bản uy tín trực tiếp điều khiển trâu cày những đường cày đầu tiên tượng trưng cho khởi đầu vụ mùa mới hanh thông.",
                "cites": [
                  "bvh-longtong"
                ]
              }
            ]
          },
          {
            "heading": "Hội tung còn và hát Sli, hát Lượn giao duyên",
            "paragraphs": [
              {
                "text": "Ngay sau phần lễ là không gian hội xuân náo nhiệt với tâm điểm là trò chơi tung còn. Quả còn làm bằng vải nhiều màu nhồi hạt bông, hạt lúa tượng trưng cho sinh sôi, được trai gái tung qua vòng tròn giấy đỏ treo trên ngọn tre cao. Khi quả còn xuyên thủng hồng tâm, cả bản hò reo tin rằng năm mới sẽ vạn sự tốt lành, tiếp nối bằng những làn điệu hát Then, hát Lượn, hát Sli mượt mà.",
                "cites": [
                  "bvh-longtong"
                ]
              }
            ]
          }
        ],
        "pastVsPresent": {
          "past": "Tổ chức gọn trong từng bản làng thung lũng trước khi nhà nhà chính thức bước vào vụ cấy chiêm xuân.",
          "present": "Được ghi danh Di sản văn hóa phi vật thể quốc gia tại nhiều tỉnh Việt Bắc, trở thành ngày hội văn hóa du xuân giàu bản sắc vùng cao."
        },
        "myth": {
          "claim": "Trò tung còn trong lễ hội Lồng Tồng chỉ là trò chơi vận động giải trí đơn thuần.",
          "reality": "Hạt giống bên trong quả còn và vòng tròn hồng tâm trên cây nêu mang biểu tượng cầu mùa phồn thực cổ xưa, gửi gắm khát vọng trời đất giao hòa và mùa màng sinh sôi.",
          "cites": [
            "bvh-longtong",
            "ndt-2004"
          ]
        },
        "image": "",
        "ritualSteps": [
          "Mỗi gia đình chuẩn bị mâm tồng gồm xôi ngũ sắc, bánh chưng gù, gà luộc, hoa quả và quả còn nhồi hạt giống dâng ra bãi hội đầu xuân.",
          "Thầy Tào hoặc thầy Mo làm lễ cúng Thần Nông, Thành hoàng cầu mưa thuận gió hòa, mùa màng tươi tốt.",
          "Thực hiện nghi thức cày tịch điền (đường cày đầu xuân) do người có uy tín trong bản đảm nhiệm để mở đầu vụ lúa mới.",
          "Mở phần hội với trò tung còn xuyên vòng tròn hồng tâm, múa sư tử mèo, kéo co và hát Then, hát Sli, hát Lượn đối đáp."
        ],
        "regional": {
          "bac": "Phổ biến khắp vùng Việt Bắc và Đông Bắc: Tuyên Quang (Chiêm Hóa – Na Hang) nổi bật rước mâm tồng và tung còn mùng 8 Giêng; Bắc Kạn (Ba Bể) kết hợp đua thuyền độc mộc – hát Then; Lạng Sơn – Cao Bằng đặc sắc múa sư tử mèo và hát Sli, hát Lượn.",
          "trung": "Gặp gỡ tinh thần cầu mùa tương đồng với lễ hội xuống đồng, lễ tịch điền đầu năm ở các vùng nông nghiệp Bắc Trung Bộ.",
          "nam": "Được cộng đồng người Tày – Nùng định cư tại Tây Nguyên và Đông Nam Bộ gìn giữ, tổ chức mỗi độ xuân về để nối dài ký ức quê hương."
        },
        "references": [
          {
            "sourceId": "bvh-longtong",
            "chapter": "Hồ sơ Di sản văn hóa phi vật thể quốc gia",
            "detail": "Ghi nhận Lễ hội Lồng Tồng của người Tày là di sản văn hóa tiêu biểu gắn với tín ngưỡng nông nghiệp lúa nước miền núi."
          },
          {
            "sourceId": "ndt-2004",
            "chapter": "Lễ hội nông nghiệp các dân tộc Việt Bắc",
            "detail": "Phân tích biểu tượng quả còn, mâm tồng và vai trò của hát Then – đàn Tính trong đời sống tinh thần Tày – Nùng."
          }
        ]
      }
    ,
      {"id": "le-khao-le-the-linh-hoang-sa", "title": "Lễ Khao lề thế lính Hoàng Sa (Lý Sơn)", "subtitle": "Nghi lễ biển đảo tri ân đội hùng binh Hoàng Sa kiêm quản Bắc Hải", "category": "tin-nguong", "lunarTime": "Tháng 2 – Tháng 3 Âm lịch", "icon": "waves", "summary": "Nghi lễ truyền thống hàng trăm năm của các tộc họ trên đảo Lý Sơn (Quảng Ngãi) nhằm tế sống, cầu bình an và tưởng niệm những tráng đinh xưa đi làm nhiệm vụ đo đạc, cắm mốc và khai thác hải sản tại Hoàng Sa – Trường Sa.", "sections": [{"heading": "Nguồn gốc lịch sử & ý nghĩa chủ quyền", "paragraphs": [{"text": "Từ đầu thế kỷ XVII dưới thời các chúa Nguyễn, triều đình lập đội Hoàng Sa và đội Bắc Hải, tuyển chọn tráng đinh các làng An Vĩnh, An Hải trên đảo Lý Sơn mỗi năm đi thuyền câu vượt biển ra quần đảo Hoàng Sa thực thi chủ quyền và thu lượm sản vật.", "cites": ["bvhttdl-hoangsa-cahue"]}, {"text": "Do hành trình vượt sóng gió đầy hiểm nguy (\"Hoàng Sa đi có về không\"), các dòng họ lập nghi lễ \"khao lề thế lính\" — dùng hình nhân đất sét hoặc giấy nặn thế mạng cho người đi lính, thả thuyền mô hình ra biển để cầu tai qua nạn khỏi và tưởng nhớ người không trở về.", "cites": ["bvhttdl-hoangsa-cahue"]}]}, {"heading": "Biểu tượng thuyền câu & hình nhân thế mạng", "paragraphs": [{"text": "Chiếc thuyền mô hình làm bằng thân chuối hoặc gỗ nhẹ, cắm cờ thần, trang bị đầy đủ buồm, mái chèo, gạo, muối, củi, nước ngọt và các hình nhân thế lính mang tên từng dòng họ. Trước khi hạ thủy, thầy pháp đọc văn tế chiêu hồn và làm lễ rước dọc bờ biển trong tiếng ốc u trầm hùng.", "cites": ["bvhttdl-hoangsa-cahue"]}]}], "offerings": ["Thuyền câu mô hình có buồm, mái chèo, cờ lệnh và hình nhân thế lính", "Gạo, muối, nước ngọt, củi đốt và lương khô đặt trong khoang thuyền", "Mâm lễ mặn tại đình làng An Vĩnh / Âm Linh Tự (gà luộc, xôi, rượu, trầu cau)", "Văn tế chiến sĩ Hoàng Sa và bài vị các vị tiền hiền khai khẩn đảo"], "ritualSteps": ["Lễ yết cáo tại nhà thờ các tộc họ (Phạm, Võ, Nguyễn, Đặng...) và Âm Linh Tự.", "Chế tác thuyền câu mô hình, nặn hình nhân thế lính và chuẩn bị đầy đủ lương thực tượng trưng.", "Lễ tế chính thức tại đình An Vĩnh với tiếng trống, chiêng và hiệu lệnh ốc u cổ truyền.", "Rước thuyền mô hình ra bãi biển và nghi thức thả thuyền trôi theo con nước ra khơi Đông."], "regional": {"bac": "Được giới thiệu trang trọng tại các bảo tàng lịch sử và triển lãm chủ quyền biển đảo quốc gia.", "trung": "Tâm điểm tại đảo Lý Sơn (Quảng Ngãi) vào trung tuần tháng 3 Âm lịch, kết hợp hội đua thuyền Tứ Linh (Long – Lân – Quy – Phụng).", "nam": "Được cộng đồng người Quảng Ngãi và các bảo tàng biển đảo phía Nam tái hiện, tưởng niệm mỗi dịp tháng Ba."}, "etiquette": ["Giữ thái độ trang nghiêm khi tham dự lễ tế tại Âm Linh Tự và nhà thờ tộc họ.", "Không chắn lối đoàn rước thuyền mô hình và không chụp ảnh flash sát mặt người hành lễ.", "Tôn trọng quy định bảo vệ di tích và môi trường biển khi dự lễ thả thuyền."], "myth": {"claim": "Lễ Khao lề thế lính Hoàng Sa là một lễ hội mới được dựng lại gần đây.", "reality": "Nghi lễ đã được các tộc họ đảo Lý Sơn duy trì liên tục hàng trăm năm từ thời chúa Nguyễn và được Bộ VHTTDL công nhận là Di sản văn hóa phi vật thể quốc gia năm 2013.", "cites": ["bvhttdl-hoangsa-cahue"]}, "references": [{"sourceId": "bvhttdl-hoangsa-cahue", "chapter": "Hồ sơ Di sản Quốc gia 2013", "detail": "Lịch sử đội Hoàng Sa kiêm quản Bắc Hải và nghi thức khao lề thế lính tại Lý Sơn."}]},
      {"id": "hoi-bai-choi-trung-bo", "title": "Nghệ thuật Bài Chòi Trung Bộ", "subtitle": "Diễn xướng dân gian và trò chơi ngày Xuân từ Quảng Bình đến Bình Thuận", "category": "dan-toc", "lunarTime": "Tết Nguyên Đán & Lễ hội mùa Xuân", "icon": "music", "summary": "Loại hình nghệ thuật tổng hợp độc đáo kết hợp âm nhạc, thơ ca lục bát, ứng tác hài hước và trò chơi đánh bài trên các chòi tre dựng giữa sân đình, được UNESCO ghi danh Di sản văn hóa phi vật thể đại diện của nhân loại năm 2017.", "sections": [{"heading": "Từ chòi canh nương rẫy đến sân khấu dân gian", "paragraphs": [{"text": "Tương truyền Bài Chòi bắt nguồn từ tập quán dựng chòi cao canh thú rừng phá rẫy của cư dân miền Trung; để xua tan đêm vắng, người canh chòi hô hát đối đáp và chế ra bộ bài tới bằng thẻ tre vẽ hình minh họa dân gian.", "cites": ["unesco-baichoi-2017"]}, {"text": "Trong mỗi hội chơi, người ta dựng 9 đến 11 chòi tre quây quanh một chòi trung tâm của ban nhạc và \"anh Hiệu\" (người hô thai). Bộ bài gồm 30–33 quân chia làm 3 pho (Văn, Vạn, Sách), mỗi quân gắn với câu thai dí dỏm giàu tính giáo dục.", "cites": ["unesco-baichoi-2017"]}]}, {"heading": "Nghệ thuật hô thai & bốn làn điệu chủ đạo", "paragraphs": [{"text": "Linh hồn của Bài Chòi là tài ứng biến của anh Hiệu qua bốn làn điệu chính: Xuân nữ, Cổ bản, Xàng xê và Hò Quảng. Khi chòi nào có đủ 3 quân bài trùng khớp với lời hô, người chơi gõ mõ báo \"tới\" và nhận cờ thưởng cùng tiếng pháo tay rộn ràng.", "cites": ["unesco-baichoi-2017"]}]}], "offerings": ["Hệ thống 9–11 chòi tre lợp tranh, treo đèn lồng và cờ ngũ sắc", "Ống thẻ tre đựng bộ bài tới (30–33 quân bài vẽ tay hoặc khắc gỗ)", "Nhạc cụ dân tộc: đàn nhị (đàn cò), sanh tiền, trống chiến và kèn bóp", "Cờ hội, rượu thưởng hoặc lì xì đầu xuân cho chòi thắng cuộc"], "ritualSteps": ["Dựng chòi tre tại sân đình hoặc phố cổ và dâng hương khai hội đầu xuân.", "Người chơi mua thẻ bài và ngồi lên các chòi; ban nhạc dạo trống khai cuộc.", "Anh Hiệu rút từng thẻ trong ống tre và hô câu thai theo làn điệu Xuân nữ, Xàng xê, Cổ bản.", "Chòi có quân bài trùng khớp gõ mõ nhận cờ; chòi đủ 3 cờ hô \"tới\" và nhận thưởng chung cuộc."], "regional": {"bac": "Được trình diễn giao lưu trong các tuần lễ di sản văn hóa tại Hà Nội và Bắc Bộ.", "trung": "Phổ biến sâu rộng khắp 9 tỉnh thành miền Trung, rực rỡ nhất tại Bình Định (đất tổ Bài Chòi cổ), Quảng Nam (Hội An), Phú Yên và Khánh Hòa.", "nam": "Ảnh hưởng sâu sắc tới nghệ thuật ca kịch và các câu lạc bộ dân ca miền Trung sinh sống tại TP. Hồ Chí Minh."}, "etiquette": ["Lắng nghe trọn câu hô thai của anh Hiệu trước khi gõ mõ nhận bài để giữ nhịp diễn xướng.", "Hòa mình cổ vũ văn minh, giữ gìn không khí vui tươi, dí dỏm đúng tinh thần hội Xuân."], "myth": {"claim": "Bài Chòi chỉ là một trò đánh bạc ăn tiền ngày Tết.", "reality": "Bài Chòi là nghệ thuật diễn xướng dân gian tổng hợp ca ngợi đạo lý, tình làng nghĩa xóm và trí tuệ ứng tác, được UNESCO vinh danh năm 2017.", "cites": ["unesco-baichoi-2017"]}, "references": [{"sourceId": "unesco-baichoi-2017", "chapter": "Hồ sơ UNESCO 12.COM (2017)", "detail": "Cấu trúc trò chơi chòi tre, bốn làn điệu chủ đạo và vai trò cố kết cộng đồng miền Trung."}]},
      {"id": "ca-hue-song-huong", "title": "Ca Huế trên sông Hương", "subtitle": "Âm nhạc thính phòng cổ điển Cố đô kết nối cung đình và dân gian", "category": "dan-toc", "lunarTime": "Quanh năm · Đêm trăng & Lễ hội Huế", "icon": "music-2", "summary": "Dòng âm nhạc thính phòng bác học hình thành từ thế kỷ XVII tại Phú Xuân – Huế, hòa quyện chuẩn mực nghiêm cẩn của Nhã nhạc cung đình với chất trữ tình sâu lắng của dân ca xứ Huế.", "sections": [{"heading": "Hai hệ thống điệu thức Bắc – Nam", "paragraphs": [{"text": "Ca Huế sở hữu khoảng 60 bài bản thanh nhạc và khí nhạc, phân chia rõ thành hai hơi điệu: điệu Bắc (như Lưu thủy, Kim tiền, Xuân phong, Long hổ) mang sắc thái trang trọng, tươi sáng và điệu Nam (như Nam ai, Nam bình, Tứ đại cảnh) mang âm hưởng sâu lắng, man mác.", "cites": ["bvhttdl-hoangsa-cahue"]}, {"text": "Dàn nhạc Ngũ tuyệt truyền thống gồm đàn tranh, đàn tỳ bà, đàn nhị, đàn nguyệt, đàn tam (có khi thêm sáo trúc, đàn bầu và cặp sanh tiền gõ nhịp) tạo nên không gian hòa tấu tinh tế ở cự ly gần.", "cites": ["bvhttdl-hoangsa-cahue"]}]}, {"heading": "Không gian thưởng thức thính phòng & thuyền rồng", "paragraphs": [{"text": "Xưa kia Ca Huế là sinh hoạt tao nhã của giới tao nhân mặc khách trong phủ đệ hoặc trên thuyền thả trôi giữa sông Hương đêm trăng thanh. Người nghe thưởng trà, thả hoa đăng và đối ẩm cùng nghệ nhân trong không gian tĩnh tại.", "cites": ["bvhttdl-hoangsa-cahue"]}]}], "offerings": ["Dàn nhạc Ngũ tuyệt: đàn tranh, tỳ bà, nhị, nguyệt, tam cùng cặp sanh tiền", "Trang phục áo dài truyền thống xứ Huế trang nhã cho ca nương và nhạc công", "Không gian thính phòng yên tĩnh hoặc thuyền rồng cổ trên sông Hương", "Trà sen cung đình và hoa đăng thả sông trong các đêm hội truyền thống"], "ritualSteps": ["Khởi đầu bằng khúc hòa tấu khí nhạc điệu Bắc (Lưu thủy – Kim tiền) để định âm và mở không gian.", "Trình diễn các bài ca cổ điển điệu Bắc rồi chuyển dần sang điệu Nam (Nam ai, Nam bình) đầy nội lực.", "Xen kẽ các làn điệu hò mái nhì, lý Mười thương, lý Con sáo để tạo sự gần gũi với thính giả.", "Kết thúc bằng khúc tấu tươi vui và nghi thức thả hoa đăng cầu bình an trên dòng Hương Giang."], "regional": {"bac": "Có mối giao lưu mật thiết về cấu trúc thính phòng cổ điển với Ca trù ngoài Bắc.", "trung": "Cái nôi tại Thừa Thiên Huế (Phú Xuân), được ghi danh Di sản văn hóa phi vật thể quốc gia năm 2015.", "nam": "Là nguồn cội trực tiếp góp phần hình thành nhạc tài tử và Đờn ca tài tử Nam Bộ cuối thế kỷ XIX."}, "etiquette": ["Giữ yên lặng khi nghệ nhân đang nhả chữ, nhấn nhá hơi Nam để tôn trọng không gian thính phòng.", "Vỗ tay tán thưởng sau khi dứt câu hoặc hết bài bản, tránh nói chuyện lớn tiếng trên thuyền."], "myth": {"claim": "Ca Huế chỉ là loại hình ca hát giải trí phục vụ khách du lịch trên sông.", "reality": "Ca Huế là di sản âm nhạc thính phòng cổ điển có hệ thống bài bản, hơi điệu bác học hơn 300 năm tuổi, là cầu nối giữa Nhã nhạc cung đình và Đờn ca tài tử Nam Bộ.", "cites": ["bvhttdl-hoangsa-cahue"]}, "references": [{"sourceId": "bvhttdl-hoangsa-cahue", "chapter": "Hồ sơ Di sản Quốc gia 2015", "detail": "Hệ thống 60 bài bản điệu Bắc – điệu Nam, dàn nhạc Ngũ tuyệt và không gian diễn xướng Ca Huế."}]},
      {"id": "le-hoi-ba-chua-xu-nui-sam", "title": "Lễ hội Vía Bà Chúa Xứ núi Sam (An Giang)", "subtitle": "Di sản văn hóa phi vật thể nhân loại của vùng đất Tây Nam Bộ", "category": "tin-nguong", "lunarTime": "22 – 27 tháng 4 Âm lịch", "icon": "landmark", "summary": "Lễ hội tín ngưỡng lớn bậc nhất miền Tây Nam Bộ tổ chức hằng năm tại Miếu Bà Chúa Xứ chân núi Sam (Châu Đốc, An Giang), tôn vinh Thánh Mẫu che chở cho cư dân vùng biên viễn và được UNESCO ghi danh tháng 12/2024.", "sections": [{"heading": "Huyền tích tượng Bà & giao thoa văn hóa đa tộc người", "paragraphs": [{"text": "Theo truyền thuyết dân gian đầu thế kỷ XIX, pho tượng đá cổ trên đỉnh núi Sam được 9 cô gái đồng trinh khiêng xuống chân núi lập miếu thờ trong buổi đầu khẩn hoang vùng biên giới Tây Nam gắn với công lao của danh tướng Thoại Ngọc Hầu.", "cites": ["unesco-bachuaxu-2024"]}, {"text": "Lễ hội là biểu tượng sống động của sự giao thoa văn hóa hài hòa giữa cộng đồng người Việt, Khmer, Chăm và Hoa tại vùng Bảy Núi, cùng chung lòng cầu quốc thái dân an, mưa thuận gió hòa và sức khỏe cho gia đình.", "cites": ["unesco-bachuaxu-2024"]}]}, {"heading": "Chuỗi 5 nghi lễ cổ truyền đặc sắc", "paragraphs": [{"text": "Mùa Vía Bà diễn ra trang trọng qua 5 nghi thức chính: Lễ Phục hiện rước tượng Bà từ đỉnh núi Sam xuống miếu, Lễ Tắm Bà (nửa đêm 23 rạng 24/4 Âm lịch), Lễ Thỉnh sắc thần Thoại Ngọc Hầu, Lễ Túc yết – Xây chầu và Lễ Chánh tế – Hồi sắc.", "cites": ["unesco-bachuaxu-2024"]}]}], "offerings": ["Hoa tươi (sen, cúc), mâm ngũ quả miệt vườn, trầu cau và đèn nến", "Áo mão, khăn lụa dâng cúng trong nghi thức Lễ Tắm Bà", "Lễ vật truyền thống của khách hành hương (heo quay, bánh bò, xôi chè tùy tâm)", "Nước thơm nấu từ hoa lài và lá thảo mộc dùng trong lễ Mộc dục (Tắm Bà)"], "ritualSteps": ["Lễ Phục hiện rước tượng Bà từ bệ đá cổ trên đỉnh núi Sam xuống chánh điện (chiều 22/4 Âm lịch).", "Lễ Tắm Bà và thay áo mão mới vào giờ Tý (0 giờ đêm 23 rạng 24/4 Âm lịch) trong không khí linh thiêng.", "Lễ Thỉnh sắc thần Thoại Ngọc Hầu và nhị vị phu nhân từ Sơn Lăng về Miếu Bà.", "Lễ Túc yết, hát bội Xây chầu (25/4) và Lễ Chánh tế, Hồi sắc khép lại mùa lễ hội (27/4 Âm lịch)."], "regional": {"bac": "Có sự tương đồng về tinh thần tôn vinh Mẹ Đất – Thánh Mẫu với Tín ngưỡng thờ Mẫu Tam phủ.", "trung": "Kết nối với truyền thống thờ Nữ thần Thiên Y A Na (Pô Inư Nagar) dọc duyên hải miền Trung.", "nam": "Tâm điểm hành hương lớn nhất Đồng bằng sông Cửu Long tại Châu Đốc (An Giang), thu hút hàng triệu lượt người mỗi năm."}, "etiquette": ["Ăn mặc kín đáo, lịch sự khi vào chánh điện Miếu Bà; giữ trật tự khi dâng hương giờ cao điểm.", "Hạn chế đốt nhiều vàng mã, ưu tiên dâng hoa tươi và sản vật địa phương thanh khiết."], "myth": {"claim": "Đi Vía Bà Chúa Xứ chủ yếu để \"vay tiền Bà\" cầu làm ăn phát tài.", "reality": "Cốt lõi của Lễ hội Vía Bà là tri ân tiền nhân mở cõi, tôn vinh hình tượng Người Mẹ bảo hộ cộng đồng và gắn kết 4 dân tộc Việt – Khmer – Chăm – Hoa, được UNESCO ghi danh năm 2024.", "cites": ["unesco-bachuaxu-2024"]}, "references": [{"sourceId": "unesco-bachuaxu-2024", "chapter": "Hồ sơ UNESCO 19.COM (12/2024)", "detail": "Giá trị đa văn hóa, chuỗi 5 nghi lễ chính và vai trò tín ngưỡng Thánh Mẫu vùng Tây Nam Bộ."}]},
      {"id": "le-cung-ong-ba-nam-bo", "title": "Lễ Đám giỗ & Cúng Đất đai Nam Bộ", "subtitle": "Nếp nhà hào sảng \"nhóm họ – cúng đất – đãi khách\" vùng miệt vườn", "category": "giao-tiep", "lunarTime": "Ngày giỗ gia tiên & Mùng 2 Tết / Khai hạ", "icon": "utensils", "summary": "Nét văn hóa ứng xử đậm chất phóng khoáng của cư dân khẩn hoang Nam Bộ, nơi mỗi dịp đám giỗ không chỉ tưởng nhớ tiền nhân mà còn là ngày hội tụ dòng họ, xóm giềng qua tiệc \"nhóm họ\" chiều hôm trước và mâm cúng đất đai miệt vườn.", "sections": [{"heading": "Tục \"Nhóm họ\" & tình làng nghĩa xóm miệt vườn", "paragraphs": [{"text": "Khác với sự trang nghiêm khép kín ở nhiều vùng cổ, đám giỗ Nam Bộ luôn bắt đầu từ chiều hôm trước bằng buổi \"nhóm họ\" (tương đương Tiên thường): bà con, lối xóm tự nguyện sang phụ gói bánh ít, bánh tét, làm vịt, kho nồi thịt lớn và trò chuyện rôm rả tới tối.", "cites": ["pkb-1915", "nt-1970"]}, {"text": "Tinh thần hào sảng \"đám giỗ không cần mời thiệp, cứ nhớ ngày là tới\" thể hiện lối sống trọng nghĩa tình, đùm bọc nhau giữa vùng đất mới lắm sông rạch của lưu dân Nam Bộ xưa.", "cites": ["nt-1970"]}]}, {"heading": "Mâm cúng Gia tiên & Mâm cúng Đất đai", "paragraphs": [{"text": "Bên cạnh bàn thờ tổ tiên trong nhà với các món đặc trưng như thịt kho tàu (thịt kho hột vịt), canh khổ qua nhồi thịt, gỏi ngó sen, bánh tét và trái cây miệt vườn, nhiều gia đình còn đặt thêm một mâm cúng ngoài sân để tạ ơn Ông Địa, Thần Đất và các bậc tiền hiền khai phá mảnh vườn.", "cites": ["nt-1970"]}]}], "offerings": ["Nồi thịt kho hột vịt nước dừa, canh khổ qua hầm thịt và đĩa bánh tét cắt khoanh", "Bánh ít trần, bánh ít lá gai, xôi gấc hoặc chè trôi nước cúng tổ tiên", "Mâm trái cây miệt vườn (xoài, mãng cầu, dừa, thanh long, chuối xiêm)", "Bình trà nóng, rượu nếp và mâm cúng ngoài sân tri ân Đất đai – Tiền hiền"], "ritualSteps": ["Chiều hôm trước (ngày Nhóm họ): họ hàng, hàng xóm tụ họp gói bánh, chuẩn bị nguyên liệu và cúng Tiên thường.", "Sáng ngày Chính kỵ: bày mâm cơm truyền thống lên bàn thờ cửu huyền thất tổ và mâm cúng đất ngoài sân.", "Gia chủ thắp nhang khấn mời ông bà tổ tiên về thụ hưởng, con cháu lần lượt vái lạy tưởng niệm.", "Hạ lễ đãi tiệc thân mật, chia lộc bánh tét, bánh ít cho khách mang về làm quà."], "regional": {"bac": "Tương ứng với lễ Tiên thường – Chính kỵ và mâm cỗ bát đĩa chuẩn mực miền Bắc.", "trung": "Gần gũi với nếp kỵ giỗ dòng tộc miền Trung nhưng có phần phóng khoáng, cởi mở hơn về khách mời.", "nam": "Đặc trưng rõ nét khắp các tỉnh Tây Nam Bộ và Đông Nam Bộ với không khí \"nhóm họ\" ấm áp và món ăn miệt vườn."}, "etiquette": ["Khi được mời dự đám giỗ, nên tới sớm phụ gia chủ hoặc mang theo ít trái cây, trà bánh làm lễ thắp hương.", "Thắp nhang bái tổ tiên trước khi nhập tiệc để tỏ lòng kính trọng với người đã khuất."], "myth": {"claim": "Đám giỗ Nam Bộ tổ chức linh đình chỉ để ăn nhậu tốn kém.", "reality": "Tục \"nhóm họ\" và mở rộng vòng tay đón láng giềng trong đám giỗ Nam Bộ là cơ chế gắn kết cộng đồng sâu sắc, nhắc nhớ đạo lý uống nước nhớ nguồn và tình nghĩa tắt lửa tối đèn.", "cites": ["nt-1970"]}, "references": [{"sourceId": "nt-1970", "chapter": "Phong tục gia lễ & Đời sống Nam Bộ", "detail": "So sánh nghi thức giỗ chạp, tục nhóm họ và tập quán cúng đất đai của cư dân miền Nam."}, {"sourceId": "pkb-1915", "chapter": "Gia lễ — Giỗ chạp", "detail": "Nền tảng lễ Tiên thường và Chính kỵ trong truyền thống Việt Nam."}]},
      {"id": "tet-khu-cu-te-ha-nhi", "title": "Tết Khu Cù Tê (Lễ hội mùa mưa) người Hà Nhì", "subtitle": "Ngày hội đánh đu dây và cầu mùa tháng 6 Âm lịch giữa mây ngàn Y Tý", "category": "dan-toc", "lunarTime": "Ngày Thìn đầu tháng 6 Âm lịch (4 ngày)", "icon": "mountain", "summary": "Lễ hội lớn bậc nhất trong năm của đồng bào Hà Nhì vùng cao Tây Bắc (Y Tý – Bát Xát, Lào Cai; Mường Tè, Lai Châu), diễn ra khi ruộng bậc thang vừa cấy xong để tạ ơn thần nông nghiệp, cầu mưa thuận gió hòa và vui hội đánh đu.", "sections": [{"heading": "Ý nghĩa cầu mùa & tín ngưỡng rừng thiêng", "paragraphs": [{"text": "Tết Khu Cù Tê (hay Khô Già Già) tổ chức vào ngày Thìn đầu tiên của tháng 6 Âm lịch, kéo dài 4 ngày ngay sau vụ cấy lúa nương và ruộng bậc thang. Đây là dịp bản làng tạ ơn tổ tiên và các vị thần rừng, thần nước đã che chở cho mùa màng.", "cites": ["vdt-hanhi-xodang"]}, {"text": "Trước ngày hội, đàn ông trong bản vào rừng chọn cây gỗ chắc làm trụ đu dây và cầu bập bênh chung cho cả bản, đồng thời góp công dọn dẹp nguồn nước đầu bản.", "cites": ["vdt-hanhi-xodang"]}]}, {"heading": "Giã bánh dày & hội đánh đu dây trên sườn núi", "paragraphs": [{"text": "Mỗi gia đình người Hà Nhì đồ xôi nếp nương thơm dẻo, giã bánh dày tròn trắng tượng trưng cho mặt trời và mặt trăng để dâng cúng tổ tiên. Sau phần lễ, thanh niên nam nữ trong trang phục chàm thêu hoa văn rực rỡ tụ hội quanh cây đu dây cao vút giữa biển mây.", "cites": ["vdt-hanhi-xodang"]}]}], "offerings": ["Bánh dày nếp nương giã tay (tượng trưng cho mặt trăng, mặt trời)", "Thịt trâu hoặc thịt lợn chia đều cho các hộ trong bản sau lễ tế chung", "Rượu ngô truyền thống, trứng luộc nhuộm màu và gừng tươi", "Cây đu dây bằng bốn cột gỗ chắc và cầu bập bênh dựng tại bãi đất cao của bản"], "ritualSteps": ["Ngày thứ nhất: Dựng cây đu dây chung của bản và làm lễ cúng thần đất, thần rừng tại bãi cúng thiêng.", "Ngày thứ hai: Các gia đình giã bánh dày, nấu mâm cơm cúng tổ tiên tại nhà và mời họ hàng chúc tụng.", "Ngày thứ ba & thứ tư: Khai hội đánh đu dây, chơi bập bênh, ném còn và hát dân ca giao duyên.", "Kết thúc lễ hội: Tháo dây đu cất giữ trang trọng và quay lại chăm sóc đồng ruộng bậc thang."], "regional": {"bac": "Đặc sắc nhất tại các xã vùng cao Y Tý, A Lù, Ngải Thầu (Bát Xát, Lào Cai) và huyện Mường Tè (Lai Châu).", "trung": "Được giới thiệu trong các không gian bảo tồn văn hóa 54 dân tộc Việt Nam.", "nam": "Là tư liệu quý về tín ngưỡng nông nghiệp vùng cao biên giới phía Bắc."}, "etiquette": ["Không tự ý bước vào khu rừng cấm hoặc bãi cúng thiêng khi chưa có sự đồng ý của già làng.", "Xin phép chủ nhà trước khi chụp ảnh cận cảnh bàn thờ tổ tiên hoặc nghi thức cúng trong nhà trình tường."], "myth": {"claim": "Người Hà Nhì chỉ ăn Tết vào dịp Tết Nguyên Đán tháng Giêng.", "reality": "Ngoài Tết tháng 10 Âm lịch (Hồ Sự Chà), Tết Khu Cù Tê tháng 6 Âm lịch mới là lễ hội cộng đồng rộn ràng và giàu bản sắc nông nghiệp nhất của người Hà Nhì.", "cites": ["vdt-hanhi-xodang"]}, "references": [{"sourceId": "vdt-hanhi-xodang", "chapter": "Tín ngưỡng nông nghiệp người Hà Nhì", "detail": "Lịch trình 4 ngày Tết Khu Cù Tê, nghi thức giã bánh dày và dựng cây đu dây truyền thống."}]},
      {"id": "le-mung-lua-moi-xo-dang", "title": "Lễ Mừng lúa mới (Káp Ka) người Xơ Đăng", "subtitle": "Đại lễ tạ ơn thần lúa và sum họp cộng đồng bên mái nhà rông Tây Nguyên", "category": "dan-toc", "lunarTime": "Tháng 10 – Tháng 11 Dương lịch (Sau vụ thu hoạch)", "icon": "wheat", "summary": "Lễ hội nông nghiệp thiêng liêng nhất trong năm của đồng bào Xơ Đăng tại Kon Tum và miền núi Quảng Nam, tổ chức sau khi tuốt xong lúa rẫy để tạ ơn Giàng (thần linh), mừng hạt thóc về đầy kho và gắn kết buôn làng quanh nhà rông.", "sections": [{"heading": "Tín ngưỡng Hồn Lúa & nghi lễ rước lúa về kho", "paragraphs": [{"text": "Người Xơ Đăng tin rằng cây lúa có linh hồn (Mẹ Lúa). Khi lúa trên rẫy chín vàng, già làng chọn ngày lành tổ chức lễ cúng rước hồn lúa đầu mùa về kho thóc gia đình rồi mới mở đại lễ Káp Ka chung của cả buôn tại sân nhà rông.", "cites": ["vdt-hanhi-xodang"]}, {"text": "Những bó lúa nếp nặng trĩu hạt được buộc trang trọng bên cột nêu và bên các ghè rượu cần ủ từ men lá rừng, biểu trưng cho sự no ấm và lòng biết ơn đất trời.", "cites": ["vdt-hanhi-xodang"]}]}, {"heading": "Cơm lam gạo mới, rượu cần & nhịp cồng chiêng", "paragraphs": [{"text": "Sau lời khấn tạ ơn Giàng của già làng, toàn buôn cùng thưởng thức cơm lam nấu từ gạo mới thơm lừng, thịt nướng ống tre và uống rượu cần xoay vòng theo thứ bậc kính lão. Tiếng cồng chiêng và vòng múa xoang rộn rã thâu đêm bên ánh lửa nhà rông.", "cites": ["vdt-hanhi-xodang"]}]}], "offerings": ["Bó lúa nếp rẫy mới thu hoạch còn nguyên bông vàng óng", "Các ghè rượu cần ủ men lá rừng buộc dọc hàng rào tre trước nhà rông", "Cơm lam gạo mới nấu trong ống nứa tươi, gà nướng và thịt heo cúng Giàng", "Cây nêu chạm khắc hình chim, mặt trời và bộ cồng chiêng truyền thống"], "ritualSteps": ["Lễ cúng rước hồn lúa tại rẫy và đưa những gùi thóc đầu tiên về kho của từng gia đình.", "Dựng cây nêu trước sân nhà rông, buộc hàng ghè rượu cần và tập trung lễ vật của cả buôn.", "Già làng khấn tạ ơn Giàng, cầu sức khỏe cho buôn làng và mời vị trưởng lão uống cần rượu đầu tiên.", "Đánh cồng chiêng, múa xoang quanh bếp lửa và mời khách phương xa chung vui cơm mới."], "regional": {"bac": "Tương đồng về ý nghĩa tạ ơn mùa màng với Tết Cơm mới của các dân tộc miền núi phía Bắc.", "trung": "Gắn bó mật thiết với cộng đồng Xơ Đăng (nhánh Ca Dong) tại huyện Nam Trà My, Bắc Trà My (Quảng Nam).", "nam": "Tâm điểm rực rỡ nhất tại các huyện Tu Mơ Rông, Đăk Tô, Đăk Hà và Kon Plông (Kon Tum, Bắc Tây Nguyên)."}, "etiquette": ["Nhận cần rượu bằng hai tay khi già làng mời, thể hiện sự tôn trọng tập quán buôn làng.", "Không chạm vào cây nêu lễ hay dụng cụ thiêng trên nhà rông khi chưa được chủ lễ cho phép."], "myth": {"claim": "Lễ Mừng lúa mới chỉ là bữa tiệc ăn uống sau mùa gặt.", "reality": "Đây là nghi lễ tâm linh cốt lõi đánh dấu sự khép lại một chu kỳ nông lịch, nhắc nhở con người biết ơn thiên nhiên, giữ gìn giống lúa quý và củng cố tinh thần đoàn kết quanh nhà rông.", "cites": ["vdt-hanhi-xodang"]}, "references": [{"sourceId": "vdt-hanhi-xodang", "chapter": "Lễ hội nông nghiệp người Xơ Đăng", "detail": "Nghi thức rước hồn lúa, vai trò nhà rông, rượu cần và cồng chiêng trong lễ Káp Ka."}]}
    ,
      {"id": "tranh-dan-gian-dong-ho", "title": "Nghề làm tranh dân gian Đông Hồ (Bắc Ninh)", "subtitle": "Tranh khắc gỗ trên nền giấy điệp và tục treo tranh Tết vùng Kinh Bắc", "category": "giao-tiep", "lunarTime": "Tháng Chạp (Chợ tranh Tết) & Quanh năm", "icon": "palette", "summary": "Dòng tranh khắc gỗ dân gian lâu đời tại làng Đông Hồ (Thuận Thành, Bắc Ninh), nổi tiếng với giấy dó quét điệp óng ánh, màu tự nhiên từ khoáng thực vật và tập quán mua tranh treo đón Tết cầu vinh hoa, sung túc.", "sections": [{"heading": "Giấy điệp, màu tự nhiên & ván khắc gỗ", "paragraphs": [{"text": "Nét độc đáo làm nên thương hiệu tranh Đông Hồ là nền giấy dó được quét hồ nếp trộn bột vỏ sò điệp nghiền mịn, tạo ánh lấp lánh tự nhiên và độ bền hàng trăm năm. Toàn bộ sắc màu đều chiết xuất từ thiên nhiên: đen từ than lá tre đốt, xanh từ lá chàm, vàng từ hoa hòe, đỏ từ sỏi son và trắng từ vỏ điệp.", "cites": ["bvhttdl-dongho-battrang-roinuoc"]}, {"text": "Mỗi bức tranh cần từ 4 đến 6 bản khắc gỗ thị hoặc gỗ mít riêng biệt cho từng lớp màu, in chồng thủ công lần lượt từ mảng màu lớn trước rồi mới đóng bản nét đen sau cùng để đường viền sắc nét.", "cites": ["bvhttdl-dongho-battrang-roinuoc"]}]}, {"heading": "Tục chơi tranh Tết & thông điệp nhân sinh", "paragraphs": [{"text": "Xưa kia, cứ vào các ngày 6, 11, 16, 21 và 26 tháng Chạp, đình làng Đông Hồ mở chợ tranh náo nhiệt. Các gia đình mua tranh Vinh hoa – Phú quý, Gà đại cát, Lợn đàn hay Đám cưới chuột dán lên tường nhà đón xuân, gửi gắm ước vọng con đàn cháu đống, mùa màng bội thu và bài học trào phúng sâu cay.", "cites": ["bvhttdl-dongho-battrang-roinuoc", "pkb-1915"]}]}], "offerings": ["Bộ tranh Tết phổ biến: Vinh hoa – Phú quý, Gà đàn, Lợn âm dương, Lý ngư vọng nguyệt", "Lễ cúng Tổ nghề làm tranh tại đình làng Đông Hồ vào dịp đầu xuân", "Hồ nếp mới nấu dùng để bồi và dán tranh lên vách nhà ngày cuối năm"], "ritualSteps": ["Nghiền vỏ sò điệp trộn hồ nếp, dùng chổi lá thông quét đều lên từng tờ giấy dó rồi phơi khô.", "Chuẩn bị ván khắc gỗ đã tẩm màu tự nhiên đặt trên bìa tẩm màu (bìa màu làm từ lá chuối khô).", "Ấn ván khắc lên giấy theo thứ tự từng màu, xoa đều bằng xơ mướp và phơi khô giữa các lượt in.", "Đóng ván nét đen hoàn thiện bức tranh và trưng bày đón khách tại chợ tranh tháng Chạp."], "regional": {"bac": "Tâm điểm là làng Đông Hồ (Bắc Ninh) cùng dòng tranh Hàng Trống (Hà Nội) và Kim Hoàng (Hoài Đức), gắn chặt với nếp dán tranh ngày Tết ở đồng bằng Bắc Bộ.", "trung": "Miền Trung có dòng tranh làng Sình (Huế) mang sắc thái tín ngưỡng thờ cúng và hóa vàng đầu năm, tạo đối sánh thú vị với tranh trang trí Đông Hồ.", "nam": "Tranh Đông Hồ được giới sưu tầm, nhà hàng cổ truyền và nhiều gia đình gốc Bắc tại Nam Bộ trân trọng trưng bày mỗi dịp Tết Nguyên Đán."}, "etiquette": ["Cầm tranh giấy điệp bằng hai tay ở mép giấy, tránh gấp nếp làm bong lớp bột điệp óng ánh.", "Khi tham quan xưởng nghệ nhân Đông Hồ, không tự ý chạm tay ướt vào các bản khắc gỗ cổ có tuổi đời hàng trăm năm."], "myth": {"claim": "Tranh Đông Hồ chỉ là tranh vẽ tay bằng cọ như tranh sơn dầu hiện đại.", "reality": "Tranh Đông Hồ là nghệ thuật in khắc gỗ (mộc bản) truyền thống: mỗi màu là một bản khắc gỗ riêng, in chồng thủ công trên giấy dó quét điệp.", "cites": ["bvhttdl-dongho-battrang-roinuoc"]}, "references": [{"sourceId": "bvhttdl-dongho-battrang-roinuoc", "chapter": "Hồ sơ Di sản Quốc gia 2012", "detail": "Quy trình làm giấy điệp, pha màu tự nhiên và tập quán chợ tranh Tết Đông Hồ."}]},
      {"id": "nghe-gom-bat-trang", "title": "Nghề gốm cổ truyền Bát Tràng & Tục cúng Tổ lò", "subtitle": "Làng gốm hơn 500 năm ven sông Hồng với men lam, men rạn và lễ hội đình làng", "category": "giao-tiep", "lunarTime": "14 – 16 tháng 2 Âm lịch (Hội làng Bát Tràng)", "icon": "flame", "summary": "Một trong những làng gốm lâu đời và danh tiếng bậc nhất Việt Nam bên tả ngạn sông Hồng (Gia Lâm, Hà Nội), nổi tiếng với kỹ thuật vuốt tay, bài men cổ (men lam, men ngọc, men rạn) và tín ngưỡng cúng Tổ lò nghiêm cẩn.", "sections": [{"heading": "Bạch Thổ Phường & tinh hoa men cổ", "paragraphs": [{"text": "Theo sử sách và gia phả các dòng họ, từ thế kỷ XIV–XV các thợ gốm tài hoa từ Bồ Bát (Ninh Bình) đã di cư về vùng đất sét trắng ven sông Hồng lập nên Bạch Thổ Phường — tiền thân của làng Bát Tràng ngày nay.", "cites": ["bvhttdl-dongho-battrang-roinuoc"]}, {"text": "Gốm Bát Tràng kết tinh qua bốn công đoạn cốt lõi \"nhất xương, nhì da, thứ ba dạc lò\": chọn lọc đất sét cao lanh, tạo hình trên bàn xoay, vẽ hoa văn lam hoặc phủ men rạn rồi nung ở nhiệt độ trên 1.200°C.", "cites": ["bvhttdl-dongho-battrang-roinuoc"]}]}, {"heading": "Tục cúng Tổ lò & Hội làng rằm tháng Hai", "paragraphs": [{"text": "Với người thợ gốm, ngọn lửa lò quyết định thành bại của cả mẻ hàng nên trước khi châm lửa lò bầu xưa đều có lễ cúng thần Lửa và Tổ nghề (Hứa Vĩnh Kiều, Đào Trí Tiến, Lưu Phương Tú) cầu mẻ gốm chín đều, men sáng bóng.", "cites": ["bvhttdl-dongho-battrang-roinuoc"]}, {"text": "Hội làng Bát Tràng vào rằm tháng Hai Âm lịch tại đình làng ven sông Hồng có lễ rước nước sông Hồng, tế Thành hoàng, hát ca trù thờ thần và lễ cấp sắc cho các dòng họ khoa bảng, nghệ nhân.", "cites": ["bvhttdl-dongho-battrang-roinuoc"]}]}], "offerings": ["Bộ đồ thờ gốm men rạn cổ (lư hương, bát hương, chân đèn, chóe nước) dâng đình", "Mâm cỗ Bát Tràng trứ danh (canh măng mực, xào su hào mực khô, xôi vò, chè đường)", "Hương hoa, rượu trắng và trầu cau tạ ơn Tổ lò trước khi ra mẻ gốm mới"], "ritualSteps": ["Lọc đất sét trắng, đánh hồ và ủ đất đạt độ dẻo mịn tiêu chuẩn.", "Vuốt tay trên bàn xoay hoặc đổ khuôn, phơi mộc rồi tiện gọt sắc nét.", "Vẽ họa tiết rồng, hoa sen, tùng cúc trúc mai bằng bút lông và nhúng men tro cổ truyền.", "Xếp bao nung, làm lễ khấn Tổ lò và canh lửa liên tục cho đến khi gốm chín già."], "regional": {"bac": "Bát Tràng (Hà Nội) cùng Chu Đậu (Hải Dương), Phù Lãng (Bắc Ninh) tạo thành vành đai gốm sứ cổ truyền lớn nhất châu thổ sông Hồng.", "trung": "Miền Trung tiêu biểu với gốm Phước Tích (Huế) chuyên om đất nung giữ nhiệt và gốm Thanh Hà (Hội An) phục vụ sinh hoạt vùng sông nước.", "nam": "Nam Bộ nổi danh với gốm Biên Hòa (Đồng Nai) men trổ đồng xanh và gốm Lái Thiêu (Bình Dương) mang đậm sắc thái giao lưu Việt – Hoa."}, "etiquette": ["Khi vào xưởng gốm, tránh chạm vào sản phẩm phơi mộc chưa nung vì rất giòn và dễ vỡ.", "Giữ trang phục lịch sự khi dự lễ rước nước và tế đình Bát Tràng dịp rằm tháng Hai."], "myth": {"claim": "Gốm Bát Tràng ngày nay chỉ toàn làm bằng máy công nghiệp, không còn kỹ thuật thủ công.", "reality": "Nhiều dòng sản phẩm cao cấp, đồ thờ men rạn đắp nổi và bình vuốt tay tại Bát Tràng vẫn được nghệ nhân thực hiện hoàn toàn thủ công và được công nhận Di sản văn hóa phi vật thể quốc gia năm 2019.", "cites": ["bvhttdl-dongho-battrang-roinuoc"]}, "references": [{"sourceId": "bvhttdl-dongho-battrang-roinuoc", "chapter": "Hồ sơ Di sản Quốc gia 2019", "detail": "Lịch sử hình thành làng gốm Bát Tràng, bí quyết men cổ và lễ hội đình làng."}]},
      {"id": "mua-roi-nuoc-bac-bo", "title": "Nghệ thuật Múa rối nước đồng bằng Bắc Bộ", "subtitle": "Sân khấu thủy đình có từ thời Lý với chú Tễu hóm hỉnh và bí quyết điều khiển dưới nước", "category": "giao-tiep", "lunarTime": "Các kỳ lễ hội đình làng mùa Xuân & Mùa Thu", "icon": "sparkles", "summary": "Loại hình sân khấu dân gian độc nhất vô nhị trên thế giới của cư dân lúa nước đồng bằng sông Hồng, sử dụng mặt ao làng làm sân khấu, buồng trò thủy đình làm hậu trường và con rối gỗ sung sơn ta sống động.", "sections": [{"heading": "Dấu tích từ thời Lý & không gian thủy đình", "paragraphs": [{"text": "Văn bia Sùng Thiện Diên Linh (năm 1121, chùa Đọi, Hà Nam) đã ghi nhận rõ cảnh diễn múa rối nước chúc thọ vua Lý Nhân Tông với hình tượng rùa vàng, tiên nữ và đàn nhạc trên mặt nước.", "cites": ["bvhttdl-dongho-battrang-roinuoc"]}, {"text": "Sân khấu rối nước dựng ngay giữa ao đình gọi là thủy đình, mái cong lợp ngói mũi hài, treo cờ ngũ sắc và bức mành tre che kín các nghệ nhân đứng ngâm mình trong nước điều khiển rối bằng hệ thống sào và dây ngầm.", "cites": ["bvhttdl-dongho-battrang-roinuoc"]}]}, {"heading": "Chú Tễu & kho tàng tích trò đồng quê", "paragraphs": [{"text": "Mở màn mọi buổi diễn luôn là Chú Tễu — chàng trai nông thôn mặt tròn, nụ cười tươi tắn, ăn nói hóm hỉnh vừa giới thiệu tích trò vừa phê phán thói hư tật xấu một cách duyên dáng. Các tích trò kinh điển như Bật cờ hội, Múa rồng phun lửa, Đánh cáo bắt vịt, Cày cấy, Đua thuyền phản ánh trọn vẹn nhịp sống nông nghiệp Bắc Bộ.", "cites": ["bvhttdl-dongho-battrang-roinuoc"]}]}], "offerings": ["Lễ cúng Tổ nghề rối nước (Thiền sư Từ Đạo Hạnh) tại thủy đình trước giờ mở màn", "Pháo bông, cờ hội ngũ sắc và dàn nhạc chèo (trống đế, nhị, sáo, mõ) đệm tích trò", "Con rối điêu khắc từ gỗ sung nhẹ, phủ nhiều lớp sơn ta chống thấm nước"], "ritualSteps": ["Phường rối làm lễ dâng hương Tổ nghề trong buồng trò thủy đình trước buổi biểu diễn.", "Dàn nhạc nổi trống mở màn, nhân vật Chú Tễu tiến ra mặt nước chào khán giả và dẫn chuyện.", "Trình diễn chuỗi 12–17 tích trò dân gian kết hợp hiệu ứng khói, nước và âm thanh sống động.", "Hạ màn với tích Múa Tứ Linh (Long – Lân – Quy – Phụng) chúc phúc bình an cho dân làng."], "regional": {"bac": "Cái nôi của hơn 14 phường rối cổ truyền như Đào Thục (Hà Nội), Nguyên Xá (Thái Bình), Hồng Phong (Hải Dương), Nam Chấn (Nam Định).", "trung": "Được đưa vào biểu diễn giao lưu tại các kỳ Festival Huế và nhà hát nghệ thuật truyền thống phục vụ du khách.", "nam": "Sân khấu rối nước Rồng Vàng tại TP. Hồ Chí Minh và các liên hoan sân khấu phương Nam góp phần lan tỏa nghệ thuật Bắc Bộ tới công chúng miền Nam."}, "etiquette": ["Không ném vật lạ xuống mặt ao thủy đình vì dễ vướng hệ thống dây kéo ngầm dưới nước.", "Giữ trật tự trong lúc nghệ nhân hát chèo dẫn tích để cảm nhận trọn vẹn lời thoại trào phúng."], "myth": {"claim": "Nghệ nhân múa rối nước đứng trên bờ dùng cần câu điều khiển rối từ trên cao.", "reality": "Nghệ nhân đứng trực tiếp dưới mặt nước sau bức mành tre thủy đình, dùng sào tre và hệ thống dây lái ẩn dưới mặt nước để tạo chuyển động kỳ ảo cho con rối.", "cites": ["bvhttdl-dongho-battrang-roinuoc"]}, "references": [{"sourceId": "bvhttdl-dongho-battrang-roinuoc", "chapter": "Hồ sơ Di sản Quốc gia 2012", "detail": "Lịch sử múa rối nước từ thời Lý, kỹ thuật chế tác rối gỗ sung và các phường rối cổ."}]},
      {"id": "nha-nhac-cung-dinh-hue", "title": "Nhã nhạc cung đình Huế", "subtitle": "Âm nhạc bác học triều Nguyễn và Di sản văn hóa phi vật thể UNESCO đầu tiên của Việt Nam", "category": "tin-nguong", "lunarTime": "Đại lễ Tế Nam Giao, Tế Xã Tắc & Festival Huế", "icon": "music", "summary": "Hệ thống âm nhạc lễ nghi chính thống của triều đình phong kiến Việt Nam, đạt đến đỉnh cao quy củ dưới triều Nguyễn tại kinh đô Huế và được UNESCO vinh danh Kiệt tác Di sản phi vật thể nhân loại năm 2003.", "sections": [{"heading": "Vị thế quốc nhạc & hệ thống Đại nhạc – Tiểu nhạc", "paragraphs": [{"text": "Trong quan niệm Nho giáo, \"lễ\" và \"nhạc\" là hai trụ cột trị quốc an dân. Nhã nhạc (\"âm nhạc tao nhã\") giữ vai trò phương tiện giao cảm giữa triều đình với trời đất, thần linh và tổ tiên trong các đại lễ như Tế Nam Giao, Tế Xã Tắc, Lễ Vạn Thọ hay thiết đại triều tại Điện Thái Hòa.", "cites": ["unesco-nhanhac-2003"]}, {"text": "Biên chế Nhã nhạc được chuẩn hóa chặt chẽ thành hai dàn chính: Đại nhạc (dùng kèn bầu, trống lớn, thanh la, chũm chọe tạo khí thế uy nghiêm ngoài sân đại triều) và Tiểu nhạc (dùng đàn tỳ bà, đàn nguyệt, đàn tam, nhị, sáo, phách tiền mang âm sắc tinh tế trong cung điện).", "cites": ["unesco-nhanhac-2003"]}]}, {"heading": "Mười bản ngự kinh điển & sứ mệnh bảo tồn", "paragraphs": [{"text": "Kho tàng Nhã nhạc còn lưu truyền \"Thập thủ liên hoàn\" (mười bản nhạc nối tiếp nhau: Phẩm tuyết, Nguyên tiêu, Hồ quảng, Liên hoàn, Bình bán, Tây mai, Kim tiền, Xuân phong, Long hổ, Tẩu mã) cùng nhiều vũ khúc cung đình như Lục cúng hoa đăng, Bát dật.", "cites": ["unesco-nhanhac-2003"]}]}], "offerings": ["Lễ phục áo tấc gấm đỏ, chàm, khăn đóng chỉnh tề của nhạc công cung đình", "Hệ thống nhạc cụ cổ truyền: kèn bầu, tỳ bà, nguyệt, tam, nhị, sáo, trống chiến, biên chung", "Nghi trượng lễ tế tại đàn Nam Giao, Thế Miếu và Duyệt Thị Đường"], "ritualSteps": ["Ban nhạc sắp xếp đội hình đúng điển lệ trước điện Thái Hòa hoặc nhà hát Duyệt Thị Đường.", "Cử hồi Đại nhạc khai lễ (kèn bầu và trống lệnh) báo hiệu sự trang nghiêm của nghi thức.", "Trình tấu tổ khúc Tiểu nhạc (Thập thủ liên hoàn) theo trình tự đón thần, dâng lễ và tiễn thần.", "Kết hợp vũ khúc cung đình (Lục cúng hoa đăng, Lân mẫu xuất lân nhi) trong các dịp đại lễ."], "regional": {"bac": "Gợi nhắc nguồn cội lễ nhạc cung đình Thăng Long thời Lý – Trần – Lê sơ với các điệu Giao nhạc, Miếu nhạc cổ.", "trung": "Kinh đô Huế (Thừa Thiên Huế) là trung tâm bảo lưu nguyên vẹn nhất hệ thống bài bản, nhạc cụ và nghệ nhân Nhã nhạc.", "nam": "Một số nhạc sư cung đình Huế khi vào Nam cuối thế kỷ XIX đã góp phần quan trọng hình thành nên hệ thống bài bản Tổ của Đờn ca tài tử Nam Bộ."}, "etiquette": ["Ăn mặc lịch sự, giữ im lặng tuyệt đối trong suốt thời gian trình tấu tại Duyệt Thị Đường và khu di sản Đại Nội.", "Không sử dụng đèn flash hoặc đi lại chắn tầm nhìn của dàn nhạc công."], "myth": {"claim": "Nhã nhạc cung đình Huế và Ca Huế trên sông Hương là cùng một loại hình âm nhạc.", "reality": "Nhã nhạc là âm nhạc lễ nghi chính thống của triều đình mang tính trang nghiêm, bác học; còn Ca Huế là âm nhạc thính phòng giao thoa giữa cung đình và dân gian, thiên về trữ tình thưởng ngoạn.", "cites": ["unesco-nhanhac-2003", "bvhttdl-hoangsa-cahue"]}, "references": [{"sourceId": "unesco-nhanhac-2003", "chapter": "Hồ sơ UNESCO 2003/2008", "detail": "Cấu trúc Đại nhạc – Tiểu nhạc, Thập thủ liên hoàn và vai trò lễ nghi của Nhã nhạc Huế."}]},
      {"id": "ca-tru-hat-a-dao", "title": "Nghệ thuật Ca trù (Hát ả đào / Hát cửa đình)", "subtitle": "Tinh hoa âm nhạc thính phòng và hát thờ thần với bộ ba phách – đàn đáy – trống chầu", "category": "tin-nguong", "lunarTime": "Lễ hội đình làng mùa Xuân & Canh hát thính phòng", "icon": "music", "summary": "Loại hình nghệ thuật bác học kết hợp thi ca cổ điển (thể hát nói) với âm nhạc tinh tế của Bắc Bộ và Bắc Trung Bộ, được UNESCO ghi danh Di sản văn hóa phi vật thể cần bảo vệ khẩn cấp năm 2009.", "sections": [{"heading": "Bộ ba hòa quyện: Ca nương, Kép đàn & Quan viên", "paragraphs": [{"text": "Một canh Ca trù chuẩn mực chỉ gồm ba thành phần nhưng đòi hỏi trình độ điêu luyện bậc thầy: ca nương (đào nương) vừa hát kỹ thuật ém hơi, đổ hột vừa gõ cỗ phách tre; kép đàn (nhạc công nam) gảy cây đàn đáy ba dây độc đáo chỉ có ở Việt Nam; và quan viên (người thưởng thức am tường) cầm roi đánh trống chầu chấm câu, khen chê từng chữ hát.", "cites": ["unesco-catru-2009"]}, {"text": "Khác với nhiều loại hình khác, người nghe Ca trù trực tiếp trở thành một nhạc công thông qua tiếng trống chầu: tiếng \"chát\" lên tang trống hay \"tùng\" giữa mặt trống thể hiện sự đồng điệu tri âm với ca nương và thi sĩ.", "cites": ["unesco-catru-2009"]}]}, {"heading": "Từ Hát cửa đình đến Hát nói của giới tao nhân", "paragraphs": [{"text": "Ca trù tồn tại ở nhiều không gian: hát cửa đình (hát thờ Thành hoàng làng rất trang trọng), hát cửa quyền (trong phủ chúa, dinh quan) và hát ca quán. Thể thơ \"hát nói\" của các danh nhân như Nguyễn Công Trứ, Cao Bá Quát, Chu Mạnh Trinh đã đưa Ca trù lên đỉnh cao văn chương dân tộc.", "cites": ["unesco-catru-2009"]}]}], "offerings": ["Bộ nhạc khí đặc trưng: cỗ phách tre (bàn phách, lá phách), đàn đáy ba dây, trống chầu", "Lễ hương hoa tế Tổ nghề Ca trù (Đinh Dự và Đường Hoa công chúa) tại giáo phường", "Chén trà sen nóng và chiếu hoa trải giữa gian đình cổ trong đêm canh hát"], "ritualSteps": ["Giáo phường dâng hương Tổ nghề và Thành hoàng trước khi khai trống mở canh hát cửa đình.", "Ca nương mở đầu bằng khổ phách dạo và thể cách Giáo hương, Giáo trống trang trọng.", "Trình diễn các thể cách kinh điển như Hát nói, Tỳ bà hành, Gửi thư, Bắc phản cùng tiếng trống chầu đối đáp.", "Khép lại canh hát bằng thể cách Tẩu mã rộn ràng chúc phúc cộng đồng."], "regional": {"bac": "Phát triển rực rỡ tại Hà Nội (Lỗ Khê, Khâm Thiên xưa), Hải Phòng, Bắc Ninh, Hưng Yên, Phú Thọ với nhiều giáo phường cổ.", "trung": "Bắc Trung Bộ (Thanh Hóa, Nghệ An, Hà Tĩnh — đặc biệt làng Cổ Đạm) nổi tiếng với lối hát cửa đình cổ kính và hát nhà trò.", "nam": "Được các câu lạc bộ nghệ thuật truyền thống tại TP. Hồ Chí Minh tổ chức trình diễn giới thiệu cho công chúng yêu nhạc cổ điển."}, "etiquette": ["Giữ không gian yên tĩnh, lắng nghe tinh tế từng nhịp phách và độ ngân \"đổ hột\" của ca nương.", "Chỉ đánh trống chầu khi thực sự hiểu quy tắc khổ đàn, khổ phách để tránh làm lệch nhịp canh hát."], "myth": {"claim": "Ca trù chỉ là thú vui giải trí ở tửu lầu chốn thị thành thời xưa.", "reality": "Gốc rễ lâu đời và trang trọng nhất của Ca trù là Hát cửa đình thờ Thành hoàng làng và nghệ thuật thi ca bác học của các bậc danh nho Việt Nam.", "cites": ["unesco-catru-2009"]}, "references": [{"sourceId": "unesco-catru-2009", "chapter": "Hồ sơ UNESCO 2009", "detail": "Cấu trúc giáo phường, 56 thể cách Ca trù và kỹ thuật đàn đáy, phách, trống chầu."}]},
      {"id": "le-hoi-giong-phu-dong", "title": "Hội Gióng ở đền Phù Đổng & đền Sóc", "subtitle": "Lễ hội tái hiện huyền tích Thánh Gióng đánh giặc Ân — Di sản văn hóa nhân loại UNESCO", "category": "tin-nguong", "lunarTime": "6 – 8 tháng Giêng (Đền Sóc) & 7 – 9 tháng 4 Âm lịch (Đền Phù Đổng)", "icon": "flag", "summary": "Một trong những lễ hội cổ xưa, quy mô và giàu tính biểu tượng nhất vùng châu thổ sông Hồng, tôn vinh Phù Đổng Thiên Vương — vị thánh đứng đầu Tứ Bất Tử trong tín ngưỡng dân gian Việt Nam, được UNESCO ghi danh năm 2010.", "sections": [{"heading": "Kịch trường dân gian tái hiện chiến trận đánh giặc Ân", "paragraphs": [{"text": "Hội Gióng Phù Đổng (Gia Lâm, Hà Nội) vào tháng Tư Âm lịch được ví như một vở kịch trường dân gian khổng lồ với hàng trăm vai diễn tuân thủ nghi thức chặt chẽ: ông Hiệu Cờ, ông Hiệu Trống, ông Hiệu Chiêng, 28 cô tướng (tượng trưng 28 đạo quân giặc Ân), đội Phù Giá và đoàn quân áo đỏ.", "cites": ["unesco-hoigiong-2010"]}, {"text": "Cao trào của lễ hội là nghi thức \"đánh trận\" bằng ngôn ngữ biểu tượng: ông Hiệu Cờ múa cờ lệnh theo điệu trống chiêng vang dậy trên 3 chiếc chiếu trải giữa bãi Đống Đàm; hễ cờ phất thuận chiều, quân giặc tan vỡ, người dân ùa vào xin chiếu lấy lộc bình an.", "cites": ["unesco-hoigiong-2010"]}]}, {"heading": "Lễ dâng Hoa tre & Kiệu tướng tại Đền Sóc đầu xuân", "paragraphs": [{"text": "Tại Đền Sóc (Sóc Sơn, Hà Nội — nơi Thánh Gióng bay về trời) vào mùng 6–8 tháng Giêng, tám làng rước tám lễ vật truyền thống gồm: giò hoa tre, ngựa sắt, voi chiến, trầu cau, ngà voi, cỏ voi, kiệu tướng và cầu húc. Trong đó, giò hoa tre nhuộm sắc rực rỡ gợi nhớ bó tre đằng ngà Thánh Gióng nhổ đánh giặc.", "cites": ["unesco-hoigiong-2010"]}]}], "offerings": ["Lễ vật Đền Sóc: giò hoa tre, ngựa chiến, voi chiến, trầu cau, cỏ voi và oản phẩm", "Lễ vật Đền Phù Đổng: cơm cà (món ăn dân dã nuôi Gióng lớn nhanh), cờ lệnh ngũ sắc, chiếu hoa", "Kiệu rước nước giếng đền Mẫu và nghi trượng bát bửu cổ truyền"], "ritualSteps": ["Lễ rước nước (rước nước giếng đền Mẫu về đền Thượng lau rửa binh khí).", "Lễ rước cờ lệnh, kiệu Thánh và mâm cơm cà từ đền Mẫu ra đền Thượng.", "Diễn xướng trận đánh Đống Đàm và Soi Bia với các màn múa cờ lệnh, đánh trống, múa gươm.", "Lễ khao quân, hát Ải Lao chúc mừng chiến thắng và lễ tạ khép lại mùa hội."], "regional": {"bac": "Tâm điểm tại hai di tích quốc gia đặc biệt là Đền Phù Đổng (Gia Lâm) và Đền Sóc (Sóc Sơn, Hà Nội), lan tỏa ra nhiều làng ven sông Đuống.", "trung": "Hình tượng Thánh Gióng – tre đằng ngà được đưa vào giáo dục lịch sử, lễ hội trường học và sân khấu tuồng cổ miền Trung.", "nam": "Nhiều ngôi đền thờ Quốc Tổ và lễ hội văn hóa tại Nam Bộ phối thờ Phù Đổng Thiên Vương như biểu tượng tinh thần chống ngoại xâm."}, "etiquette": ["Tuân thủ hướng dẫn của ban tổ chức trong lễ rước kiệu và màn diễn trận, tuyệt đối không chen lấn tranh cướp lộc hoa tre.", "Giữ gìn vệ sinh cảnh quan di tích cổ và tôn trọng vai diễn của các ông Hiệu, cô Tướng."], "myth": {"claim": "Hội Gióng chỉ diễn ra một lần duy nhất trong năm vào mùng 6 tháng Giêng.", "reality": "Hội Gióng gồm hai đại lễ lớn nối tiếp nhau: Hội Gióng Đền Sóc vào mùng 6–8 tháng Giêng và Hội Gióng Đền Phù Đổng vào mùng 7–9 tháng Tư Âm lịch.", "cites": ["unesco-hoigiong-2010"]}, "references": [{"sourceId": "unesco-hoigiong-2010", "chapter": "Hồ sơ UNESCO 2010", "detail": "Cấu trúc lễ hội, hệ thống vai diễn và ý nghĩa biểu tượng của Hội Gióng Phù Đổng & Sóc Sơn."}]},
      {"id": "tuc-nhuom-rang-den", "title": "Tục Nhuộm răng đen & Quan niệm thẩm mỹ xưa", "subtitle": "Nghi thức trưởng thành cổ truyền gắn với văn hóa ăn trầu và chuẩn mực \"răng đen hạt na\"", "category": "vong-doi", "lunarTime": "Tuổi trưởng thành (15–17 tuổi xưa) & Dịp cuối năm", "icon": "sparkles", "summary": "Một trong những tập quán văn hóa lâu đời bậc nhất của người Việt và nhiều dân tộc Đông Nam Á, vừa đánh dấu bước ngoặt trưởng thành, vừa phản ánh chuẩn mực thẩm mỹ cổ điển (\"một thương tóc bỏ đuôi gà / năm thương cổ yếm đeo bùa / sáu thương nón thượng quai tua dịu dàng / bảy thương nết ở khôn ngoan / tám thương ăn nói lại càng thêm duyên / chín thương cô ở một mình / mười thương con mắt có tình với ai\" và \"những cô hàng xén răng đen\").", "sections": [{"heading": "Dấu ấn trưởng thành & chuẩn mực đẹp của ông bà xưa", "paragraphs": [{"text": "Các di cốt khảo cổ học thuộc văn hóa Đông Sơn đã ghi nhận dấu vết tập quán ăn trầu và nhuộm răng đen của cư dân Việt cổ từ hàng nghìn năm trước. Trong xã hội cổ truyền, con gái đến tuổi cập kê (khoảng 15–17 tuổi) thường làm lễ nhuộm răng để chính thức bước vào tuổi trưởng thành và sẵn sàng lập gia đình.", "cites": ["pkb-1915", "vien-vanhoa-taynguyen-hagiang"]}, {"text": "Hàm răng đen nhánh, đều tăm tắp như hạt na kết hợp với đôi môi đỏ thắm từ miếng trầu têm cánh phượng được xem là biểu tượng của sự duyên dáng, nết na và bản sắc riêng biệt của người Việt.", "cites": ["pkb-1915"]}]}, {"heading": "Kỹ thuật nhuộm răng công phu bằng thảo mộc", "paragraphs": [{"text": "Quy trình nhuộm răng kéo dài nhiều ngày rất công phu: trước hết súc miệng bằng nước chanh hoặc rượu trắng cho sạch men, sau đó đắp hỗn hợp bột cánh kiến (nhựa cây) trộn nước chanh vài đêm cho răng chuyển màu đỏ nâu (\"nhuộm đỏ\"), tiếp đến mới phết hỗn hợp phèn đen và nhựa gáo dừa đốt (\"nhuộm đen\") để răng đen bóng bền màu suốt đời.", "cites": ["pkb-1915", "vien-vanhoa-taynguyen-hagiang"]}]}], "offerings": ["Nhựa cánh kiến tán mịn, phèn đen, vỏ cau khô và nhựa gáo dừa đốt", "Lá cau non hoặc lá dứa cắt mảnh để đắp thuốc lên hàm răng ban đêm", "Khay trầu cau têm sẵn giúp giữ sắc răng đen bóng bền màu"], "ritualSteps": ["Làm sạch răng bằng vỏ cau khô, than củi mịn và súc miệng nước chanh pha loãng trong 2–3 ngày.", "Đắp thuốc cánh kiến vào mỗi tối liên tục 4–5 đêm cho răng bám lớp nền đỏ sậm.", "Phết lớp thuốc phèn đen kết hợp nhựa gáo dừa đốt trong 2 đêm để chuyển sang sắc đen nhánh.", "Kiêng nhai thức ăn cứng, nóng trong những ngày đầu để lớp màu bám chắc vào men răng."], "regional": {"bac": "Phổ biến sâu rộng ở đồng bằng Bắc Bộ cho đến giữa thế kỷ XX; ngày nay vẫn còn thấy ở một số cụ bà cao tuổi và cộng đồng người Thái, Mường, Dao vùng cao.", "trung": "Từng hiện diện rộng rãi từ Thanh – Nghệ – Tĩnh đến Huế, gắn liền với thói quen ăn trầu và ca dao xứ Huế.", "nam": "Thịnh hành vào thế kỷ XVIII–XIX ở lớp cư dân khẩn hoang đầu tiên, sau đó dần mai một sớm hơn do giao lưu đô thị phương Tây từ đầu thế kỷ XX."}, "etiquette": ["Khi gặp gỡ các cụ bà cao tuổi hoặc đồng bào dân tộc còn giữ tục nhuộm răng đen, luôn bày tỏ sự trân trọng di sản văn hóa sống của thế hệ trước.", "Nhìn nhận tập quán này trong bối cảnh lịch sử – thẩm mỹ – vệ sinh răng miệng cổ truyền, không so sánh phiến diện theo tiêu chuẩn hiện đại."], "myth": {"claim": "Nhuộm răng đen chỉ để che giấu răng sâu và làm hại men răng.", "reality": "Theo các nghiên cứu dân tộc học và nha khoa lịch sử, lớp nhựa cánh kiến kết hợp tannin từ trầu cau tạo màng bảo vệ cơ học chống sâu răng, đồng thời là biểu tượng thẩm mỹ và dấu ấn trưởng thành sâu sắc của người Việt xưa.", "cites": ["vien-vanhoa-taynguyen-hagiang"]}, "references": [{"sourceId": "pkb-1915", "chapter": "Phong tục trong gia tộc & xã hội", "detail": "Ghi chép chi tiết về cách thức nhuộm răng bằng cánh kiến, phèn đen và quan niệm thẩm mỹ đầu thế kỷ XX."}, {"sourceId": "vien-vanhoa-taynguyen-hagiang", "chapter": "Phong tục cổ truyền Việt Nam", "detail": "Ý nghĩa nhân học và bảo lưu tục nhuộm răng trong cộng đồng các dân tộc Việt Nam."}]},
      {"id": "tuc-xong-dat-mung-tuoi", "title": "Tục Xông đất, Xuất hành & Mừng tuổi đầu năm", "subtitle": "Nghi lễ khai vận sáng Mùng Một gửi gắm lời chúc phúc, tài lộc và hiếu kính", "category": "le-tet", "lunarTime": "Đêm Giao thừa & Mùng 1 – Mùng 3 Tết Nguyên Đán", "icon": "gift", "summary": "Chuỗi tập quán mở đầu năm mới giàu ý nghĩa tâm lý và nhân văn của người Việt: đón vị khách đầu tiên mang sinh khí tốt vào nhà (xông đất), chọn hướng đẹp bước ra ngõ (xuất hành) và trao phong bao đỏ chúc thọ, mừng tuổi.", "sections": [{"heading": "Tục Xông đất (Đạp đất) & Xuất hành đầu xuân", "paragraphs": [{"text": "Người Việt tin rằng vị khách đầu tiên bước qua bậc cửa sau thời khắc Giao thừa sẽ mang lại vận khí cho cả gia đình suốt năm mới. Người được nhờ xông đất thường có tính tình xởi lởi, gia đạo êm ấm, làm ăn hanh thông và hợp tuổi với gia chủ; họ chỉ ghé thăm ngắn gọn khoảng 10–15 phút, chúc những lời tốt lành và lì xì cho trẻ nhỏ.", "cites": ["pkb-1915", "ta-1997"]}, {"text": "Cùng với xông đất là tục xuất hành sáng mùng Một: gia chủ mặc trang phục tươm tất, đi lễ chùa hoặc chúc Tết họ hàng theo phương hướng cát lành (Hỷ thần, Tài thần), gửi gắm tâm thế chủ động và lạc quan ngay ngày đầu năm.", "cites": ["ta-1997"]}]}, {"heading": "Tục Mừng tuổi (Lì xì) & đạo lý \"kính lão đắc thọ\"", "paragraphs": [{"text": "Phong bao đỏ (\"lì xì\" bắt nguồn từ chữ \"lợi thị\" — điều tốt lành, may mắn) mang ý nghĩa chúc phúc hơn là giá trị vật chất. Trong nếp nhà Việt, con cháu chúc thọ và mừng tuổi ông bà cha mẹ trước để tỏ lòng hiếu kính, sau đó người lớn mới mừng tuổi trẻ nhỏ kèm lời dặn hay ăn chóng lớn, chăm ngoan học giỏi.", "cites": ["ta-1997"]}]}], "offerings": ["Khay mứt Tết, hạt dưa, ấm trà sen nóng và đĩa trầu cau đón khách xông đất", "Phong bao lì xì đỏ đựng tiền mới phẳng phiu mang ý nghĩa khởi đầu tinh khôi", "Lễ hương hoa dâng bàn thờ gia tiên trước khi xuất hành chúc Tết họ hàng"], "ritualSteps": ["Sau lễ Giao thừa, gia đình thắp hương gia tiên và quây quần chúc Tết, mừng tuổi người lớn tuổi nhất trong nhà trước.", "Đón người xông đất vào nhà với trà nóng, bánh mứt và những câu chúc cát tường.", "Gia đình xuất hành sáng mùng Một đi lễ chùa cầu an và thăm hỏi nội ngoại (\"Mùng Một Tết cha, Mùng Hai Tết mẹ, Mùng Ba Tết thầy\").", "Trao và nhận bao lì xì bằng hai tay kèm lời chúc trân trọng."], "regional": {"bac": "Rất coi trọng việc mời người xông đất hợp tuổi, gia đạo thuận hòa; thường đi lễ chùa hái lộc đầu xuân và chúc Tết trọn ba ngày đầu năm.", "trung": "Nếp chúc Tết trang trọng, đề cao thứ bậc họ hàng, giữ lời ăn tiếng nói chừng mực và chuộng phong bao đỏ có câu đối chữ thư pháp.", "nam": "Không khí xông đất phóng khoáng, vui vẻ; nhiều gia đình tự xông đất cho nhà mình sau khi đi lễ chùa Giao thừa và lì xì hào phóng cho cả khách ghé chơi."}, "etiquette": ["Khi nhận bao lì xì, trẻ nhỏ và người nhận nên đỡ bằng hai tay, nói lời cảm ơn và không mở phong bao kiểm tiền ngay trước mặt người tặng.", "Người đang có tang chế theo lệ xưa thường kiêng đi xông đất nhà người khác vào sáng mùng Một để giữ sự tế nhị cho đôi bên."], "myth": {"claim": "Tiền lì xì càng nhiều thì mới càng mang lại nhiều may mắn cho người nhận.", "reality": "Ý nghĩa cốt lõi của phong tục mừng tuổi nằm ở màu đỏ cát tường của phong bao và lời chúc bình an, sức khỏe; đồng tiền mới bên trong chỉ mang tính tượng trưng khai lộc đầu năm.", "cites": ["ta-1997"]}, "references": [{"sourceId": "pkb-1915", "chapter": "Tết Nguyên Đán", "detail": "Ghi chép về tục xông đất, xuất hành và chúc mừng năm mới đầu thế kỷ XX."}, {"sourceId": "ta-1997", "chapter": "Hội hè đình đám & Lễ Tết", "detail": "Ý nghĩa đạo lý của tục mừng tuổi và nếp chúc Tết ba ngày đầu xuân."}]},
      {"id": "tet-thuong-nguyen-cung-sao", "title": "Tục Cúng Rằm tháng Mười & Lễ Tạ đất cuối năm", "subtitle": "Nghi lễ tạ ơn mùa màng vụ Mười và tri ân Thổ Công – gia tiên trước thềm năm mới", "category": "le-tet", "lunarTime": "15 tháng 10 Âm lịch & Trung tuần tháng Chạp", "icon": "sun", "summary": "Hai tiết lễ tạ ơn giàu tính nhân văn vào cuối chu kỳ nông lịch: Rằm tháng Mười (Tết Hạ Nguyên / Mừng cơm mới) tạ ơn trời đất sau vụ thu hoạch lớn nhất năm, và Lễ Tạ đất tháng Chạp tri ân Thổ Công, Long Mạch đã che chở gia đình suốt một năm.", "sections": [{"heading": "Rằm tháng Mười — Tiết Hạ Nguyên & lễ tạ vụ mùa", "paragraphs": [{"text": "Trong hệ thống Tam Nguyên (Thượng Nguyên rằm tháng Giêng, Trung Nguyên rằm tháng Bảy, Hạ Nguyên rằm tháng Mười), Rằm tháng Mười đánh dấu thời điểm thu hoạch xong vụ lúa mùa chín rộ. Nhà nông dùng gạo nếp mới gặt nấu xôi, làm bánh dày, bánh trôi dâng cúng tổ tiên và thần Nông để tạ ơn mưa thuận gió hòa.", "cites": ["pkb-1915", "ta-1997"]}, {"text": "Ở nhiều vùng, Rằm tháng Mười còn gắn với tinh thần tri ân thầy thuốc (Tết Trùng Thập 10/10) và lễ phóng sinh, làm việc thiện cuối năm.", "cites": ["ta-1997"]}]}, {"heading": "Lễ Tạ đất (Tạ Thổ Công) tháng Chạp", "paragraphs": [{"text": "Trước khi bước vào cao điểm chuẩn bị Tết Nguyên Đán (thường từ sau mùng 10 đến trước ngày 23 tháng Chạp), nhiều gia đình Việt làm Lễ Tạ đất (Hoàn long mạch) để cảm tạ chư vị Thổ Công, Thổ Địa đã bảo hộ mảnh đất cư trú suốt một năm, nhất là những nhà trong năm có sửa sang, xây dựng.", "cites": ["ta-1997"]}]}], "offerings": ["Mâm cúng Rằm tháng Mười: xôi gấc hoặc xôi gạo mới, bánh dày, chè kho, hoa cúc vàng", "Mâm cúng Tạ đất: gà trống luộc ngậm hoa hồng, đĩa xôi, rượu trắng, trầu cau, mâm ngũ quả", "Nước trà sen, muối gạo và nén hương trầm thanh sạch dâng bàn thờ Thổ Công – Gia tiên"], "ritualSteps": ["Dọn dẹp sạch sẽ bàn thờ, lau tỉa chân nhang gọn gàng và bày mâm lễ trang trọng.", "Thắp hương khấn tạ ơn trời đất, Thổ Công và gia tiên đã phù hộ mùa màng, sức khỏe suốt năm qua.", "Đọc văn khấn ngắn gọn, thành tâm cầu bình an cho gia đạo trước khi khép lại năm cũ.", "Chờ hương tàn hai phần ba thì xin hạ lễ, gia đình quây quần thụ lộc cơm mới ấm cúng."], "regional": {"bac": "Cả Rằm tháng Mười (Tết Cơm mới) và Lễ Tạ đất tháng Chạp đều được duy trì đậm nét tại các làng quê và gia đình truyền thống Bắc Bộ.", "trung": "Người miền Trung coi trọng mâm cơm cúng mùa mới dâng tổ tiên và lễ chạp mả (tảo mộ cuối năm) kết hợp tạ đất vào tháng Chạp.", "nam": "Tại Nam Bộ, Rằm tháng Mười là một trong ba ngày rằm lớn trong năm đi lễ chùa, cúng cơm mới, bánh ít, chè trôi nước rất đông vui."}, "etiquette": ["Lễ vật nên chuẩn bị vừa đủ, sạch sẽ theo điều kiện gia đình, tránh đốt quá nhiều vàng mã gây lãng phí và khói bụi.", "Nên hoàn tất lễ Tạ đất trước ngày 23 tháng Chạp (Ông Công Ông Táo) để nối tiếp nhịp chuẩn bị Tết thong thả."], "myth": {"claim": "Lễ Tạ đất cuối năm bắt buộc phải mời thầy cúng bày mâm lễ lớn và đốt nhiều hình nhân ngựa giấy.", "reality": "Theo phong tục truyền thống, gia chủ hoàn toàn có thể tự hành lễ Tạ đất ngay tại nhà với mâm cơm tươm tất và lòng thành kính tri ân đất đai, gia tiên.", "cites": ["ta-1997"]}, "references": [{"sourceId": "pkb-1915", "chapter": "Các tiết lễ trong năm", "detail": "Ghi chép về tiết Hạ Nguyên Rằm tháng Mười và lễ cúng cơm mới."}, {"sourceId": "ta-1997", "chapter": "Nếp cũ — Tín ngưỡng Việt Nam", "detail": "Tục thờ Thổ Công và nghi lễ tạ đất cuối năm trong gia đình Việt."}]},
      {"id": "nghe-gom-bau-truc-cham", "title": "Nghệ thuật làm gốm của người Chăm (Bàu Trúc)", "subtitle": "Kỹ thuật nặn tay đi giật lùi không bàn xoay cổ nhất Đông Nam Á — Di sản UNESCO 2022", "category": "dan-toc", "lunarTime": "Quanh năm & Lễ cúng Tổ nghề Pô Klông Chank", "icon": "compass", "summary": "Nghề gốm thủ công truyền thống mẫu hệ của phụ nữ người Chăm tại làng Bàu Trúc (Ninh Thuận) và Bình Đức (Bình Thuận), nổi danh với kỹ thuật \"tay làm, chân xoay\" đi giật lùi không dùng bàn xoay và nung lộ thiên bằng rơm củi.", "sections": [{"heading": "Kỹ thuật \"tay làm, chân xoay\" & truyền thừa mẫu hệ", "paragraphs": [{"text": "Khác với hầu hết làng gốm dùng bàn xoay cơ học, phụ nữ Chăm đặt khối đất sét sông Quao pha cát mịn lên một chiếc bàn cố định (hoặc lu úp), rồi đi giật lùi vòng quanh khối đất, dùng đôi tay khéo léo vuốt thành bình, chum, nồi đất cân đối lạ kỳ.", "cites": ["unesco-gombautruc-2022"]}, {"text": "Nghề gốm Bàu Trúc tuân theo chế độ mẫu hệ: mẹ truyền cho con gái từ nhỏ, còn đàn ông đảm nhận việc lấy đất sét, chở củi rơm và hỗ trợ khâu nung gốm.", "cites": ["unesco-gombautruc-2022"]}]}, {"heading": "Hoa văn vỏ sò, nung lộ thiên & sắc hỏa biến tự nhiên", "paragraphs": [{"text": "Sau khi tạo dáng, nghệ nhân dùng vòng tre, vỏ sò hoặc đá cuội chải láng và khắc họa tiết sóng nước, hình tháp Chăm, hoa văn chữ S lên thân gốm. Sản phẩm không tráng men mà xếp chồng ngoài trời, phủ rơm rạ và củi đốt lộ thiên trong 4–6 giờ; lúc gốm còn nóng đỏ sẽ được vẩy nước chiết xuất từ trái thị rừng hoặc vỏ hạt điều tạo nên sắc nâu đỏ, đen loang hỏa biến độc bản.", "cites": ["unesco-gombautruc-2022"]}]}], "offerings": ["Lễ cúng Tổ nghề gốm Pô Klông Chank tại đền làng Bàu Trúc dịp lễ hội Katê", "Đất sét dẻo bãi sông Quao pha cát mịn tự nhiên theo tỷ lệ bí truyền", "Dụng cụ thô mộc: vòng tre uốn, miếng vải ướt, vỏ sò biển và đá cuội đánh bóng"], "ritualSteps": ["Khai thác đất sét bên bờ sông Quao, phơi, giã nhỏ, ngâm ủ rồi nhào trộn với cát mịn.", "Đặt khối đất lên đế cố định, nghệ nhân nữ đi giật lùi vòng quanh nặn hình sản phẩm bằng tay.", "Chuốt láng bằng vải ướt và đá cuội, khắc hoa văn truyền thống rồi phơi nắng cho khô kiệt.", "Xếp gốm ngoài bãi trống, phủ củi và rơm rạ nung lộ thiên rồi vẩy nước thảo mộc tạo màu tự nhiên."], "regional": {"bac": "Được trưng bày tại Bảo tàng Dân tộc học Việt Nam (Hà Nội) như minh chứng sống động cho kỹ thuật làm gốm tiền sử còn tồn tại đến ngày nay.", "trung": "Tâm điểm là làng gốm Bàu Trúc (thị trấn Phước Dân, Ninh Phước, Ninh Thuận) và làng Bình Đức (Bắc Bình, Bình Thuận).", "nam": "Gốm nghệ thuật Bàu Trúc (đèn gốm, phù điêu vũ nữ Apsara, bình gốm hỏa biến) rất được ưa chuộng trong kiến trúc cảnh quan và không gian văn hóa phương Nam."}, "etiquette": ["Tôn trọng quy ước truyền thống của làng nghề và không bước qua các bãi phơi gốm mộc hoặc đống rơm chuẩn bị nung.", "Xin phép nghệ nhân trước khi quay phim cận cảnh quá trình tạo hình đi giật lùi."], "myth": {"claim": "Gốm Bàu Trúc không tráng men hóa học nên dễ thấm nước và chỉ dùng làm đồ trang trí.", "reality": "Nhờ độ xốp vi mô tự nhiên và kỹ thuật miết đá cuội, nồi đất và chum nước Bàu Trúc giữ nước mát lành và nấu ăn thơm ngon, từng là vật dụng thiết yếu khắp Nam Trung Bộ hàng trăm năm.", "cites": ["unesco-gombautruc-2022"]}, "references": [{"sourceId": "unesco-gombautruc-2022", "chapter": "Hồ sơ UNESCO 2022", "detail": "Quy trình nặn tay không bàn xoay, truyền thừa mẫu hệ và kỹ thuật nung lộ thiên gốm Chăm."}]},
      {"id": "le-hoi-dua-voi-buon-don", "title": "Lễ cúng sức khỏe voi & Hội đua voi Buôn Đôn", "subtitle": "Tri thức thuần dưỡng voi và nghi lễ coi voi như thành viên gia đình của người M'nông – Ê Đê", "category": "dan-toc", "lunarTime": "Tháng 3 Dương lịch (Mùa hoa cà phê nở, Đắk Lắk)", "icon": "heart", "summary": "Tập quán văn hóa đặc sắc của đồng bào M'nông và Ê Đê vùng Buôn Đôn (Đắk Lắk), nơi voi nhà không chỉ là bạn đồng hành mà được tổ chức lễ cúng sức khỏe, lễ đặt tên và lễ mừng thọ trang trọng như một thành viên trong gia đình.", "sections": [{"heading": "Voi nhà trong đời sống tâm linh người M'nông – Ê Đê", "paragraphs": [{"text": "Vùng đất Bản Đôn (Buôn Đôn) bên dòng sông Sêrêpốk từ thế kỷ XIX đã nổi danh với nghề săn bắt và thuần dưỡng voi rừng (từng gắn với danh hiệu \"Vua săn voi\" Khun Yu Nốp). Với người M'nông, voi là loài vật có linh hồn (Yang): khi voi mới về buôn có lễ nhập buôn, khi ốm có lễ cúng sức khỏe, và khi voi qua đời cũng được làm lễ tiễn biệt.", "cites": ["vien-vanhoa-taynguyen-hagiang"]}, {"text": "Trong Lễ cúng sức khỏe cho voi, thầy cúng (người có uy tín am hiểu luật tục) đọc lời khấn cầu thần linh ban cho voi sức khỏe, tránh bệnh tật, rồi bôi tiết lễ nhẹ lên đỉnh đầu voi và chúc rượu cần cho cả chủ voi lẫn nài voi.", "cites": ["vien-vanhoa-taynguyen-hagiang"]}]}, {"heading": "Chuyển đổi nhân văn: Từ hội đua sang lễ hội thân thiện với voi", "paragraphs": [{"text": "Trước đây, Hội voi Buôn Đôn vào tháng Ba thường có các màn đua voi chạy nước rút, đá bóng, vượt sông Sêrêpốk trong tiếng chiêng rộn rã. Những năm gần đây, cộng đồng Đắk Lắk đang tích cực chuyển đổi sang mô hình bảo tồn nhân văn: thay các hoạt động nặng nhọc bằng lễ cúng sức khỏe, tiệc buffet hoa quả (mía, chuối, dưa hấu) và hội thi trang điểm thổ cẩm cho voi.", "cites": ["vien-vanhoa-taynguyen-hagiang"]}]}], "offerings": ["Ba ché rượu cần ngon, chuối rừng, mía cây, dưa hấu và lúa gạo mới", "Tấm thổ cẩm dệt tay rực rỡ khoác trên lưng voi trong ngày hội", "Dàn chiêng đồng Tây Nguyên ngân vang chúc phúc suốt buổi lễ"], "ritualSteps": ["Chủ voi tắm rửa sạch sẽ cho voi bên bến sông Sêrêpốk và khoác tấm thổ cẩm lễ hội.", "Bày mâm lễ gồm rượu cần, trái cây và lễ vật trước mặt voi trên bãi đất rộng đầu buôn.", "Thầy cúng đọc bài khấn bằng tiếng M'nông cầu thần linh che chở cho voi luôn khỏe mạnh, hiền hòa.", "Trao phần ăn yêu thích (chuối, mía, dưa) cho voi và cả buôn cùng uống rượu cần, đánh chiêng chung vui."], "regional": {"bac": "Được giới thiệu rộng rãi trong các chương trình bảo tồn đa dạng sinh học và triển lãm văn hóa các dân tộc Việt Nam tại Hà Nội.", "trung": "Gắn liền với vùng biên viễn Tây Nguyên (Buôn Đôn, huyện Lắk — tỉnh Đắk Lắk), nối tiếp không gian văn hóa Cồng chiêng.", "nam": "Là điểm đến văn hóa sinh thái đặc trưng thu hút du khách từ TP. Hồ Chí Minh và Đông Nam Bộ mỗi dịp tháng Ba mùa hoa cà phê."}, "etiquette": ["Ưu tiên trải nghiệm quan sát, cho voi ăn và tham dự lễ cúng sức khỏe thân thiện thay vì cưỡi voi.", "Giữ khoảng cách an toàn, không la hét hoặc giơ đèn flash làm voi giật mình."], "myth": {"claim": "Lễ hội voi Buôn Đôn ngày nay vẫn chủ yếu xoay quanh việc ép voi chạy đua tốc độ.", "reality": "Đắk Lắk đã và đang chuyển mạnh sang mô hình lễ hội thân thiện với voi, đặt trọng tâm vào nghi lễ cúng sức khỏe truyền thống, tiệc trái cây và bảo tồn đàn voi nhà quý hiếm.", "cites": ["vien-vanhoa-taynguyen-hagiang"]}, "references": [{"sourceId": "vien-vanhoa-taynguyen-hagiang", "chapter": "Tri thức thuần dưỡng voi Buôn Đôn", "detail": "Luật tục M'nông – Ê Đê về voi nhà, nghi lễ cúng sức khỏe và hướng bảo tồn nhân văn."}]},
      {"id": "le-hoi-cho-tinh-khau-vai", "title": "Lễ hội Chợ tình Khâu Vai (Hà Giang)", "subtitle": "Phiên chợ nhân văn trăm năm họp một lần mỗi năm ngày 27 tháng 3 Âm lịch nơi cao nguyên đá", "category": "dan-toc", "lunarTime": "26 – 27 tháng 3 Âm lịch hằng năm", "icon": "heart-handshake", "summary": "Phiên chợ phong lưu độc đáo có lịch sử hơn 100 năm tại xã Khâu Vai (Mèo Vạc, Hà Giang) của đồng bào Nùng, Giáy, Mông, Lô Lô — nơi những người từng yêu nhau nhưng không nên duyên được gặp lại trò chuyện trong sự tôn trọng của cả cộng đồng, được công nhận Di sản Quốc gia năm 2021.", "sections": [{"heading": "Huyền tích chàng Ba – nàng Út & thông điệp nhân văn", "paragraphs": [{"text": "Tương truyền hơn một thế kỷ trước, chàng trai người Nùng (chàng Ba) và cô gái người Giáy (nàng Út) yêu nhau tha thiết nhưng bị hai dòng họ ngăn cấm vì khác phong tục. Để tránh xung đột đổ máu giữa hai tộc người, đôi trẻ đành chia tay và hẹn mỗi năm đúng ngày 27 tháng 3 Âm lịch lại gặp nhau bên sườn đá Khâu Vai trò chuyện tâm tình.", "cites": ["vien-vanhoa-taynguyen-hagiang"]}, {"text": "Từ câu chuyện cảm động ấy, dân bản lập miếu Ông – miếu Bà thờ đôi uyên ương và hình thành phiên chợ phong lưu mỗi năm chỉ họp một lần. Điều đáng quý nhất là vợ chồng cùng nhau đi chợ: đến nơi, mỗi người có thể tìm gặp người xưa hỏi thăm sức khỏe, cuộc sống mà không hề ghen tuông, rồi hết chợ lại cùng nhau trở về chăm lo gia đình.", "cites": ["vien-vanhoa-taynguyen-hagiang"]}]}, {"heading": "Không gian giao duyên & lễ dâng hương Miếu Ông – Miếu Bà", "paragraphs": [{"text": "Từ chiều 26 tháng 3 Âm lịch, từng đoàn đồng bào mặc váy áo thổ cẩm đẹp nhất vượt dốc đá tai mèo đổ về Khâu Vai. Trong đêm chợ, tiếng khèn Mông, sáo trúc, hát đối giao duyên của người Nùng, người Giáy ngân vang giữa sương núi, xen lẫn lễ dâng hương cầu duyên và cầu hạnh phúc gia đình tại Miếu Ông – Miếu Bà.", "cites": ["vien-vanhoa-taynguyen-hagiang"]}]}], "offerings": ["Lễ hương hoa, rượu ngô men lá và bánh dày dâng Miếu Ông – Miếu Bà cầu duyên lành", "Trang phục thổ cẩm truyền thống của các dân tộc Nùng, Giáy, Mông, Lô Lô, Tày", "Khèn Mông, đàn tính và những làn điệu hát đối đáp giao duyên vùng cao"], "ritualSteps": ["Chiều 26/3 Âm lịch: Đồng bào các xã vùng cao tụ hội về thung lũng Khâu Vai trong trang phục đẹp nhất.", "Lễ dâng hương tại Miếu Ông và Miếu Bà tưởng nhớ mối tình thủy chung và cầu hạnh phúc.", "Đêm 26 và sáng 27/3: Không gian trò chuyện tri kỷ, thổi khèn, hát giao duyên và thưởng thức thắng cố, mèn mén, rượu ngô.", "Chiều 27/3: Chia tay bịn rịn, hẹn mùa hoa gạo sang năm và trở về với nhịp sống thường nhật."], "regional": {"bac": "Diễn ra duy nhất tại xã Khâu Vai (huyện Mèo Vạc, tỉnh Hà Giang) giữa Công viên địa chất toàn cầu Cao nguyên đá Đồng Văn.", "trung": "Được so sánh với nét văn hóa giao duyên giàu chất thơ trong các lễ hội mùa xuân vùng Trường Sơn và miền Trung.", "nam": "Là điểm hẹn du lịch văn hóa – nhiếp ảnh vùng cao được đông đảo du khách phương Nam mong chờ mỗi dịp cuối xuân."}, "etiquette": ["Tôn trọng tuyệt đối sự riêng tư của đồng bào khi họ trò chuyện tâm tình; không chụp ảnh dí sát mặt hoặc trêu đùa khiếm nhã.", "Hiểu đúng giá trị nhân văn, thủy chung và vị tha của phiên chợ phong lưu, không gán ghép cách nhìn thương mại hóa."], "myth": {"claim": "Chợ tình Khâu Vai là nơi mua bán tình cảm hoặc tụ điểm thiếu chuẩn mực gia đình.", "reality": "Đây là một sinh hoạt văn hóa cộng đồng giàu tính nhân văn và độ lượng, đề cao tình người và sự tôn trọng quá khứ; sau phiên chợ 27/3, ai nấy đều trở về vun vén hạnh phúc gia đình hiện tại.", "cites": ["vien-vanhoa-taynguyen-hagiang"]}, "references": [{"sourceId": "vien-vanhoa-taynguyen-hagiang", "chapter": "Hồ sơ Di sản Quốc gia 2021 — Chợ tình Khâu Vai", "detail": "Huyền tích Miếu Ông – Miếu Bà, giá trị nhân văn và nghi lễ phiên chợ 27/3 Âm lịch."}]}
    ];
  const CUSTOM_PRAYERS = {
  "tho-cung-to-tien": {
    "title": "Văn khấn ngày Giỗ (lối cổ giản dị)",
    "structure": "Kính cáo ngày tháng & địa chỉ → Trần tình danh vị hương linh và con cháu → Kính mời tổ tiên, hương linh về thụ hưởng lễ bạc lòng thành.",
    "text": "Kính lạy tiên tổ nội ngoại họ ... cùng hương linh cụ (ông/bà) ... Hôm nay là ngày ... tháng ... năm ... âm lịch, đúng ngày chính kỵ của cụ. Con cháu trong nhà thành tâm sửa biện hương hoa, trà quả, cơm canh đạm bạc kính dâng trước án. Cúi xin hương linh cùng chư vị gia tiên chứng giám lòng hiếu thảo, phù hộ cho gia đạo thuận hòa, con cháu giữ trọn nếp nhà.",
        "hanVietNotes": [{"term": "Tiên thường / Chính kỵ", "meaning": "Lễ cáo giỗ chiều hôm trước (Tiên thường) và ngày giỗ chính đúng ngày mất (Chính kỵ)."}, {"term": "Phù hộ độ trì", "meaning": "Che chở, nâng đỡ và ban bình an cho con cháu trong gia tộc."}],
    "sourceId": "pkb-1915"
  },
  "tet-nguyen-dan": {
    "title": "Văn khấn Giao thừa & Mùng Một Tết",
    "structure": "Kính cáo thời khắc chuyển giao năm cũ sang năm mới → Tạ ơn trời đất, thần linh và gia tiên năm qua → Cầu nguyện năm mới an khang, hiếu thuận.",
    "text": "Kính lạy Hoàng Thiên Hậu Thổ, chư vị tôn thần cùng liệt tổ liệt tông nội ngoại họ ... Nay phút giao thừa (hoặc sáng Mùng Một) xuân mới năm ..., tiết trời đổi mới, vạn vật sinh sôi. Gia đình chúng con thành tâm sắm sửa hương đăng, bánh chưng, trà quả dâng lên trước án. Kính cảm tạ ơn che chở năm cũ đã qua, cúi xin tổ tiên chứng giám, phù trì cho toàn gia năm mới bình an, sức khỏe dồi dào, giữ vững gia phong.",
        "hanVietNotes": [{"term": "Tống cựu nghênh tân", "meaning": "Tiễn biệt năm cũ đã qua, đón chào năm mới cát tường sắp tới."}, {"term": "Giao thừa (Trừ tịch)", "meaning": "Thời khắc chuyển giao thiêng liêng giữa đêm cuối năm cũ và rạng sáng mùng Một Tết."}],
    "sourceId": "nt-1970"
  },
  "ong-cong-ong-tao": {
    "title": "Văn khấn tiễn Ông Công Ông Táo (23 tháng Chạp)",
    "structure": "Kính cáo Đông Trù Tư Mệnh Táo Phủ Thần Quân → Sám hối thiếu sót trong năm cũ → Kính tiễn Táo Quân chầu trời, cầu bếp lửa ấm êm.",
    "text": "Kính lạy Đông Trù Tư Mệnh Táo Phủ Thần Quân. Hôm nay là ngày 23 tháng Chạp năm ..., tín chủ con là ... cùng toàn gia kính sửa hương hoa, phẩm oản, xôi chè và cá chép tiễn đưa tôn thần về chầu Thiên đình. Một năm qua trong nhà có điều sơ suất cúi xin lượng thứ; cầu mong tôn thần tấu trình điều lành, giáng phúc bình an để bếp lửa gia đình sang năm mới luôn ấm cúng, thuận hòa.",
        "hanVietNotes": [{"term": "Đông Trù Tư Mệnh Táo Phủ Thần Quân", "meaning": "Danh hiệu trang trọng của Táo Quân — vị thần trông coi bếp lửa và ghi chép việc thiện ác trong nhà."}, {"term": "Thiên đình", "meaning": "Cõi trời theo quan niệm dân gian, nơi Táo Quân cưỡi cá chép lên chầu ngày 23 tháng Chạp."}],
    "sourceId": "nt-1970"
  },
  "sinh-con-day-thang-thoi-noi": {
    "title": "Văn khấn cúng Mụ (Đầy tháng – Thôi nôi)",
    "structure": "Kính cáo Thập nhị Tiên Nương (12 Bà Mụ) & Đức Ông → Tạ ơn đã nặn hình, che chở mẹ tròn con vuông → Cầu cho trẻ hay ăn chóng lớn, bình an.",
    "text": "Kính lạy Đệ nhất Thiên tỷ đại tiên chúa cùng Thập nhị Tiên Nương và Tam Đức Ông. Hôm nay ngày ... tháng ... năm ..., nhân dịp cháu ... tròn đầy tháng (hoặc tròn một năm thôi nôi), gia đình chúng con thành tâm bày biện hương hoa, 12 chén chè, 12 đĩa xôi cùng lễ vật kính dâng. Xin đa tạ công đức các vị đã phù hộ cho mẹ tròn con vuông; cúi xin tiếp tục chở che cho cháu khỏe mạnh, ngoan hiền, thông tuệ.",
    "sourceId": "pkb-1915"
  },
  "tet-thanh-minh": {
    "title": "Văn khấn tảo mộ tiết Thanh Minh",
    "structure": "Kính cáo Thổ Công, Sơn Thần cai quản khu mộ → Kính mời hương linh tổ tiên → Trình báo việc tu sửa, phát quang phần mộ và dâng lễ.",
    "text": "Kính lạy Bản xứ Thổ Công, Sơn Thần cùng hương linh tiên tổ an nghỉ tại đây. Hôm nay nhân tiết Thanh Minh tháng Ba, trời đất thanh quang, con cháu họ ... trở về sửa sang cỏ cây, bồi đắp phần mộ cho thêm phần sạch đẹp, trang nghiêm. Thành tâm dâng nén tâm hương, hoa tươi, trầu rượu kính mời hương linh chứng giám, phù hộ cho dòng họ hưng thịnh, con cháu luôn nhớ về cội nguồn.",
    "sourceId": "nt-1970"
  },
  "le-vu-lan-ram-thang-bay": {
    "title": "Văn khấn Rằm tháng Bảy mùa Vu Lan báo hiếu",
    "structure": "Hướng tâm quy kính Tam Bảo & gia tiên → Tưởng niệm công ơn sinh thành dưỡng dục → Hồi hướng phước lành cho cha mẹ hiện tiền và tổ tiên quá vãng.",
    "text": "Nam mô A Di Đà Phật. Hôm nay là ngày Rằm tháng Bảy năm ..., mùa Vu Lan báo hiếu, tín chủ con là ... cùng gia đình thành tâm sắm lễ hương hoa, trà quả, mâm cơm thanh tịnh dâng lên bàn thờ gia tiên. Con xin tưởng nhớ công ơn trời biển của cha mẹ và cửu huyền thất tổ; nguyện sống hiếu nghĩa, làm việc thiện lành để hồi hướng công đức cho ông bà quá vãng được siêu thoát và song thân hiện tiền tăng phúc tăng thọ.",
    "sourceId": "ta-1997"
  },
  "dong-tho-nhap-trach": {
    "title": "Văn khấn lễ Nhập trạch (về nhà mới)",
    "structure": "Kính cáo Thổ Công, Long Mạch bản xứ → Kính rước gia tiên an vị tại tư gia mới → Cầu an cư lạc nghiệp, gia đạo yên vui.",
    "text": "Kính lạy Bản gia Thổ Công, Táo Quân, Long Mạch tôn thần cùng chư vị gia tiên nội ngoại họ ... Hôm nay ngày lành tháng tốt ..., gia đình chúng con chuyển về an cư tại địa chỉ ... Thành tâm dâng lễ hương hoa, trà quả, trầu cau xin phép chư vị tôn thần cho phép gia đình được nhập trạch và cung thỉnh gia tiên về an vị trên bàn thờ mới. Cúi xin phù hộ cho ngôi nhà luôn bình yên, trên dưới thuận hòa.",
    "sourceId": "pkb-1915"
  },
  "tuc-mung-tho": {
    "title": "Lời chúc thọ đầu xuân (nếp gia phong)",
    "structure": "Kính cáo tổ tiên về niềm vui thượng thọ → Con cháu dâng trà, kính chúc phúc lộc thọ khang ninh.",
    "text": "Kính lạy gia tiên họ ..., hôm nay đầu xuân năm mới, gia đình con cháu tụ họp đông đủ mừng ông/bà ... tròn ... tuổi thọ. Công ơn dưỡng dục của ông bà như núi Thái Sơn, như nước trong nguồn; con cháu xin kính dâng chén trà xuân, chúc ông bà thân tâm an lạc, trường thọ bách niên, làm bóng cả che chở và nêu gương sáng cho các thế hệ sau.",
        "hanVietNotes": [{"term": "Thượng thọ / Bách niên", "meaning": "Tuổi thọ cao quý (thường từ 80 tuổi trở lên) và lời chúc sống lâu trăm tuổi."}, {"term": "Bóng cả", "meaning": "Hình ảnh ẩn dụ chỉ bậc ông bà, cha mẹ lớn tuổi làm chỗ dựa tinh thần vững chãi cho con cháu."}],
    "sourceId": "nt-1970"
  }
,
      "tet-thanh-minh": {"title": "Văn khấn Tảo mộ Tiết Thanh Minh (Tóm lược cổ truyền)", "structure": "Kính cáo Thổ công cai quản nghĩa trang → Nêu ngày tháng Tiết Thanh Minh, tên con cháu → Sửa sang phần mộ, dâng hương hoa trà quả → Khấn mời hương linh tiền nhân về thụ hưởng và phù hộ gia đạo.", "text": "Nam mô A Di Đà Phật! Hôm nay là ngày... tháng... năm..., nhân Tiết Thanh Minh, tín chủ con là... cùng toàn thể con cháu thành tâm sắm sửa hương hoa, đăng trà, quả thực, kính dâng trước án chư vị Tôn thần Thổ địa và phần mộ của cụ/ông/bà... Cúi xin chư vị Tôn thần chứng giám, cho phép con cháu sửa sang phần mộ cho được khang trang sạch sẽ; kính mời hương linh tiên tổ về thụ hưởng lễ bạc lòng thành, phù hộ độ trì cho con cháu mạnh khỏe, bình an, gia đạo hưng thịnh. Phục duy cẩn cáo!", "hanVietNotes": [{"term": "Hương hoa đăng trà quả thực", "meaning": "Nhang thơm, hoa tươi, đèn nến, nước trà và trái cây — năm lễ vật thanh khiết cơ bản."}, {"term": "Phục duy cẩn cáo", "meaning": "Cúi đầu suy nghĩ và kính cẩn trình bày lời thưa trước thần linh, tổ tiên."}], "sourceId": "pkb-1915"},
      "le-vu-lan-ram-thang-bay": {"title": "Văn khấn Lễ Vu Lan – Rằm tháng Bảy (Cúng Gia tiên)", "structure": "Niệm Phật → Nêu ngày Rằm tháng Bảy mùa Vu Lan báo hiếu → Bày tỏ lòng tri ân công đức sinh thành → Dâng lễ chay/mặn thanh khiết mời Gia tiên thụ hưởng.", "text": "Nam mô A Di Đà Phật! Hôm nay là ngày Rằm tháng Bảy năm..., nhân mùa Vu Lan thắng hội, ngày xá tội vong nhân và báo hiếu sinh thành, tín chủ con là... ngụ tại... thành tâm thiết lễ hương hoa, trà quả, cơm canh thanh khiết kính dâng lên Gia tiên tiền tổ nội ngoại hai bên. Nhớ ơn chín chữ cù lao, công cha nghĩa mẹ tựa biển trời, nay con cháu xin dâng nén tâm hương cầu nguyện hương linh tổ tiên siêu sinh tịnh độ, đồng thời phù hộ cho gia trung trên thuận dưới hòa, vạn sự an lành. Cẩn cáo!", "hanVietNotes": [{"term": "Chín chữ cù lao", "meaning": "Chín công lao khó nhọc của cha mẹ khi sinh thành và dưỡng dục con cái (theo Kinh Thi)."}, {"term": "Thắng hội", "meaning": "Ngày lễ lớn, cát tường và trang trọng trong Phật giáo."}], "sourceId": "pkb-1915"},
      "tet-nguyen-tieu": {"title": "Văn khấn Rằm tháng Giêng – Tết Nguyên Tiêu", "structure": "Kính lạy Hoàng Thiên Hậu Thổ, Thổ công và Gia tiên → Nêu ngày Rằm tháng Giêng đầu năm → Dâng hương đăng lễ vật → Cầu một năm mới bình an, thuận hòa.", "text": "Nam mô A Di Đà Phật! Hôm nay là ngày Rằm tháng Giêng năm..., nhân tiết Nguyên Tiêu đầu xuân, tín chủ con là... cùng toàn gia thành tâm sửa biện hương hoa, lễ vật, chè xôi tinh khiết, kính dâng trước án chư vị Tôn thần và Gia tiên tiền tổ. Cúi xin chư vị giáng lâm trước án, chứng giám lòng thành, thụ hưởng lễ vật và ban phúc lành cho gia đình một năm mới an khang, công việc hanh thông, con cháu hiếu thảo thuận hòa. Phục duy cẩn cáo!", "hanVietNotes": [{"term": "Nguyên Tiêu", "meaning": "Đêm rằm đầu tiên của năm mới (\"Nguyên\" là thứ nhất, \"Tiêu\" là đêm)."}, {"term": "Giáng lâm trước án", "meaning": "Kính mời thần linh, tổ tiên giáng xuống trước bàn thờ để chứng giám."}], "sourceId": "nt-1970"},
      "dong-tho-nhap-trach": {"title": "Văn khấn Lễ Nhập trạch về nhà mới", "structure": "Kính lạy Thổ địa Long mạch và Táo quân nơi ở mới → Nêu ngày lành tháng tốt dọn về tân gia → Xin phép an vị bàn thờ Gia tiên → Cầu gia cư yên ổn, làm ăn tấn tới.", "text": "Nam mô A Di Đà Phật! Hôm nay là ngày lành tháng tốt... năm..., tín chủ con là... nay chọn được ngày đẹp xin làm lễ Nhập trạch, rước bát hương Gia tiên về an vị tại ngôi nhà mới ở địa chỉ... Thành tâm sắm sửa trầu cau, hương hoa, ngũ quả, lễ vật kính dâng chư vị Thần linh Thổ địa bản xứ và Táo quân. Kính xin chư vị cho phép gia đình con được nhập trạch an cư, phù hộ độ trì cho trong ấm ngoài êm, sức khỏe dồi dào, tài lộc vượng tiến. Cẩn cáo!", "hanVietNotes": [{"term": "Nhập trạch", "meaning": "Nghi lễ chính thức bước vào cư trú tại ngôi nhà mới."}, {"term": "An vị", "meaning": "Đặt bát hương và bài vị ổn định, trang nghiêm trên bàn thờ mới."}], "sourceId": "nt-1970"},
      "tho-thanh-hoang-ong-dia-than-tai": {"title": "Văn khấn Thần Tài – Thổ Địa (Mùng 10 & Mùng Một)", "structure": "Kính lạy Ngài Bản gia Thổ Địa và Ngài Tiền chủ Thần Tài → Nêu ngày tháng và tên gia chủ → Dâng hương hoa, nước sạch, trái cây → Cầu buôn may bán đắt, giữ chữ tín, gia đạo bình an.", "text": "Nam mô A Di Đà Phật! Hôm nay là ngày... tháng... năm..., tín chủ con là... ngụ tại... thành tâm sắm sửa hương hoa, trà quả, nước thanh khiết dâng lên trước án Ngài Bản gia Thổ Địa và Ngài Tài Thần. Kính xin nhị vị Tôn thần thương xót tín chủ, giáng lâm chứng giám lòng thành, thụ hưởng lễ vật, phù hộ cho gia đình mạnh khỏe bình an, công việc buôn bán hanh thông, gặp nhiều quý nhân, giữ trọn chữ tín, tài lộc bền vững. Cẩn cáo!", "hanVietNotes": [{"term": "Bản gia Thổ Địa", "meaning": "Vị thần cai quản đất đai, giữ gìn bình yên cho ngôi nhà."}, {"term": "Nhị vị Tôn thần", "meaning": "Hai vị thần tôn kính (chỉ Ông Địa và Thần Tài đặt cùng khám thờ)."}], "sourceId": "nt-1970"},
      "sinh-con-day-thang-thoi-noi": {"title": "Văn khấn Cúng 12 Bà Mụ lễ Đầy tháng / Thôi nôi", "structure": "Kính lạy Đệ nhất Thiên tỷ đại tiên chúa & Thập nhị Tiên Nương (12 Bà Mụ) cùng 3 Đức Ông → Nêu tên bé và ngày tròn tháng/tròn năm → Tạ ơn nặn hình dưỡng dục → Cầu bé hay ăn chóng lớn, ngoan hiền.", "text": "Nam mô A Di Đà Phật! Hôm nay là ngày... tháng... năm..., nhân dịp cháu bé... (con của...) tròn đầy tháng / tròn một năm tuổi, vợ chồng con thành tâm sắm sửa xôi chè, hương hoa, trà quả, lễ vật kính dâng lên Thập nhị Tiên Nương (12 Bà Mụ) và Tam vị Đức Ông. Cúi đầu tạ ơn chư vị đã dày công nặn hình, che chở cho mẹ tròn con vuông; kính xin chư vị tiếp tục phù hộ cho cháu bé mạnh khỏe, hay ăn chóng lớn, thông minh hiếu thảo, bình an suốt đời. Phục duy cẩn cáo!", "hanVietNotes": [{"term": "Thập nhị Tiên Nương", "meaning": "Mười hai Bà Mụ trong tín ngưỡng dân gian, mỗi vị chăm lo một phần hình hài và nết ăn ngủ của trẻ nhỏ."}, {"term": "Mẹ tròn con vuông", "meaning": "Lời chúc cổ truyền chỉ sự sinh nở bình an, mẹ khỏe con lành lặn."}], "sourceId": "pkb-1915"},
      "le-hoi-dinh-lang": {"title": "Văn khấn Thành Hoàng tại Đình làng", "structure": "Kính lạy Bản cảnh Thành Hoàng Đại vương cùng chư vị Tiền hiền khai khẩn → Nêu tên người hành lễ và dịp lễ hội → Tri ân công đức mở đất lập làng → Cầu quốc thái dân an, xóm làng thịnh vượng.", "text": "Cung duy Bản cảnh Thành Hoàng Đại vương cùng chư vị Tiền hiền khai khẩn, Hậu hiền khai cơ! Hôm nay là ngày... tháng... năm..., nhân dịp lễ hội truyền thống đình làng, chúng con là dân làng / khách thập phương thành tâm dâng nén hương thơm, hoa quả tinh khiết trước điện thờ. Kính cẩn tri ân công đức tiền nhân đã dày công mở đất lập ấp, bảo hộ dân sinh; cúi xin Ngài chứng giám lòng thành, phù hộ cho mưa thuận gió hòa, xóm làng yên vui, gia đình bình an thịnh vượng. Cẩn cáo!", "hanVietNotes": [{"term": "Bản cảnh Thành Hoàng", "meaning": "Vị thần phúc thần bảo hộ cho toàn thể cư dân và ranh giới một ngôi làng."}, {"term": "Tiền hiền khai khẩn", "meaning": "Các bậc tiền bối có công đầu tiên đến khai phá đất hoang lập nên làng xã."}], "sourceId": "pkb-1915"},
      "gio-to-nghe-truyen-thong": {"title": "Văn khấn Giỗ Tổ nghề truyền thống", "structure": "Kính lạy Tiên sư Tổ nghề cùng chư vị nghệ nhân tiền bối → Nêu ngày giỗ Tổ và tên cơ sở/người làm nghề → Tri ân công ơn truyền dạy nghề nghiệp → Nguyện giữ đạo nghề và cầu công việc bền vững.", "text": "Kính lạy Tiên sư Tổ nghề cùng chư vị tiền bối hữu công truyền dạy nghề nghiệp! Hôm nay là ngày... tháng... năm..., nhân ngày Giỗ Tổ nghề, đệ tử chúng con là... thành tâm sắm sửa hương hoa, lễ vật, trầu rượu kính dâng trước án. Chúng con xin khắc ghi công đức khai sáng và truyền nghề của Tổ sư, nguyện giữ gìn đạo đức nghề nghiệp, không ngừng trau dồi tay nghề tinh xảo; cúi xin Tổ sư chứng giám, phù hộ cho công việc thuận lợi, nghề truyền thống ngày càng hưng thịnh. Phục duy cẩn cáo!", "hanVietNotes": [{"term": "Tiên sư Tổ nghề", "meaning": "Bậc thầy đầu tiên sáng lập hoặc mang nghề thủ công, nghệ thuật về truyền dạy cho dân."}, {"term": "Đạo nghề", "meaning": "Chuẩn mực đạo đức, lòng trung thực và tinh thần tôn sư trọng đạo của người làm nghề."}], "sourceId": "pkb-1915"}
    ,
      "tet-doan-ngo": {"title": "Văn khấn Tết Đoan Ngọ (Mùng 5 tháng 5 Âm lịch)", "structure": "Kính lạy Hoàng Thiên Hậu Thổ & Gia tiên tiền tổ → Nêu ngày Đoan Ngọ giữa năm → Dâng rượu nếp, hoa quả mùa hạ, bánh tro → Cầu trừ sâu bệnh, tiêu tai giải hạn, gia đạo an lành.", "text": "Nam mô A Di Đà Phật! Hôm nay là ngày mùng 5 tháng 5 năm..., nhân Tiết Đoan Ngọ giữa năm, tín chủ con là... cùng toàn thể gia đình thành tâm sắm sửa hương hoa, cơm rượu nếp, bánh tro và hoa quả mùa hạ kính dâng lên chư vị Tôn thần và Gia tiên tiền tổ. Kính xin chư vị chứng giám lòng thành, thụ hưởng lễ vật, phù hộ cho gia trung bình an mạnh khỏe, tiêu trừ bệnh tật, mùa màng công việc nửa cuối năm được hanh thông thuận lợi. Phục duy cẩn cáo!", "hanVietNotes": [{"term": "Đoan Ngọ", "meaning": "\"Đoan\" là mở đầu, \"Ngọ\" là giờ chính Ngọ (giữa trưa) — thời điểm dương khí thịnh nhất trong năm."}, {"term": "Gia trung", "meaning": "Trong nội bộ gia đình, chỉ mọi thành viên trong nhà."}], "sourceId": "pkb-1915"},
      "tet-trung-thu": {"title": "Văn khấn Rằm tháng Tám – Tết Trung Thu", "structure": "Kính lạy Gia tiên tiền tổ → Nêu ngày Rằm tháng Tám mùa thu đoàn viên → Dâng bánh nướng, bánh dẻo, cốm, trà và ngũ quả → Cầu gia đình đoàn tụ, con cháu chăm ngoan học giỏi.", "text": "Nam mô A Di Đà Phật! Hôm nay là ngày Rằm tháng Tám năm..., nhân tiết Trung Thu trăng tròn đoàn viên, tín chủ con là... thành tâm sửa biện hương hoa, trà sen, bánh nướng, bánh dẻo, cốm mới và mâm ngũ quả kính dâng lên Gia tiên tiền tổ nội ngoại hai bên. Kính mời tiên tổ về chứng giám lòng thành, thụ hưởng lễ vật và phù hộ cho gia đình luôn sum vầy ấm áp, con cháu mạnh khỏe, sáng dạ chăm ngoan, trên dưới thuận hòa. Cẩn cáo!", "hanVietNotes": [{"term": "Đoàn viên", "meaning": "Sum họp, tụ hội đông đủ mọi thành viên trong gia đình dưới ánh trăng tròn."}, {"term": "Sửa biện", "meaning": "Chuẩn bị, bày biện lễ vật chu đáo và sạch sẽ."}], "sourceId": "nt-1970"},
      "tet-han-thuc": {"title": "Văn khấn Tết Hàn Thực (Mùng 3 tháng 3 Âm lịch)", "structure": "Kính lạy Gia tiên tiền tổ → Nêu ngày mùng 3 tháng 3 Tiết Hàn Thực → Dâng bánh trôi, bánh chay tinh khiết → Tưởng nhớ cội nguồn, cầu gia đạo thanh bình.", "text": "Nam mô A Di Đà Phật! Hôm nay là ngày mùng 3 tháng 3 năm..., nhân Tiết Hàn Thực cổ truyền, tín chủ con là... cùng con cháu thành tâm tự tay sửa biện bánh trôi, bánh chay, hương hoa, trà quả kính dâng trước bàn thờ Gia tiên tiền tổ. Kính mời hương linh tổ tiên về chứng giám tấm lòng hiếu kính hướng về nguồn cội, phù hộ cho gia đạo thanh bình, con cháu bình an mạnh khỏe, vạn sự cát tường. Cẩn cáo!", "hanVietNotes": [{"term": "Hàn Thực", "meaning": "Nghĩa gốc là \"đồ ăn nguội\", người Việt Việt hóa thành tục làm bánh trôi, bánh chay dâng cúng tổ tiên."}, {"term": "Vạn sự cát tường", "meaning": "Mọi việc đều gặp điều lành, may mắn và tốt đẹp."}], "sourceId": "pkb-1915"},
      "le-cung-ong-ba-nam-bo": {"title": "Văn khấn Đám giỗ & Cúng Đất đai (Phong vị Nam Bộ)", "structure": "Kính mời Cửu huyền thất tổ & Hương linh người quá cố → Trình bày ngày giỗ, họ hàng xóm giềng về nhóm họ đông đủ → Dâng mâm cơm miệt vườn & tạ ơn Đất đai tiền hiền.", "text": "Kính lạy Cửu huyền thất tổ nội ngoại hai bên, kính thưa hương linh ông/bà... Hôm nay là ngày Chính kỵ của ông/bà, con cháu trong nhà cùng bà con lối xóm tụ họp đông đủ về nhóm họ, thành tâm nấu mâm cơm miệt vườn, trà bánh, hoa trái kính dâng lên bàn thờ tổ tiên và mâm lễ tạ ơn Đất đai tiền hiền. Kính mời ông bà về chứng giám lòng hiếu thảo, thụ hưởng lễ vật và phù hộ cho con cháu xa gần mạnh khỏe, thương yêu đùm bọc nhau, làm ăn tấn tới. Cẩn cáo!", "hanVietNotes": [{"term": "Cửu huyền thất tổ", "meaning": "Chín đời tổ tiên và bảy vị tổ trực hệ — câu liễn và danh xưng thờ phụng phổ biến ở Nam Bộ."}, {"term": "Chính kỵ", "meaning": "Ngày giỗ chính thức, đúng ngày mất hằng năm của người đã khuất."}], "sourceId": "nt-1970"}
    };
  const CULTURAL_HUBS = [
      { id: 'phu-tho', name: 'Phú Thọ', label: 'Đất Tổ Đền Hùng', region: 'bac', coords: [105.3947, 21.3136], desc: 'Cội nguồn Tín ngưỡng thờ cúng Hùng Vương (UNESCO 2012) và lễ hội mùa xuân Bắc Bộ.', customIds: ['tin-nguong-hung-vuong', 'tho-cung-to-tien', 'le-hoi-dinh-lang'] },
      { id: 'ha-noi', name: 'Hà Nội & Kinh Bắc', label: 'Thăng Long – Bắc Ninh', region: 'bac', coords: [105.8412, 21.0245], desc: 'Trung tâm lễ giáo gia phong, Hội chữ Xuân Văn Miếu, cốm Trung Thu và nghệ thuật têm trầu.', customIds: ['tet-nguyen-dan', 'khai-but-xin-chu', 'tet-han-thuc', 'tet-trung-thu', 'van-hoa-trau-cau-giao-tiep', 'tet-nguyen-tieu', 'tet-thanh-minh', 'mam-co-truyen-thong', 'dong-tho-nhap-trach'] },
      { id: 'nam-dinh', name: 'Nam Định', label: 'Phủ Dầy', region: 'bac', coords: [106.1683, 20.4200], desc: 'Cái nôi của Thực hành Tín ngưỡng thờ Mẫu Tam phủ và nghệ thuật Chầu văn (UNESCO 2016).', customIds: ['tin-nguong-tho-mau', 'tho-cung-to-tien', 'tuc-mung-tho'] },
      { id: 'hue', name: 'Huế', label: 'Cố đô Huế', region: 'trung', coords: [107.5764, 16.4561], desc: 'Nơi hội tụ lễ nghi cung đình nhã nhặn, gia lễ trang nghiêm và ẩm thực lễ Tết tinh tế.', customIds: ['cuoi-hoi-truyen-thong', 'nghi-le-tang-ma', 'tet-doan-ngo', 'ong-cong-ong-tao'] },
      { id: 'da-nang', name: 'Đà Nẵng & Duyên hải', label: 'Duyên hải Miền Trung', region: 'trung', coords: [108.2167, 16.0667], desc: 'Không gian Lễ hội Cầu Ngư, tín ngưỡng thờ Nam Hải Tướng quân (Cá Ông) và diễn xướng Hò Bả trạo.', customIds: ['le-hoi-cau-ngu-ca-ong', 'tet-trung-thu', 'tet-doan-ngo'] },
      { id: 'tay-nguyen', name: 'Buôn Ma Thuột', label: 'Tây Nguyên', region: 'tay-nguyen', coords: [108.0500, 12.6667], desc: 'Không gian văn hóa Cồng chiêng Tây Nguyên của 17 cộng đồng dân tộc (UNESCO 2005) và lễ mừng lúa mới.', customIds: ['cong-chieng-tay-nguyen', 'tet-ha-nguyen-com-moi'] },
      { id: 'tp-hcm', name: 'TP. Hồ Chí Minh', label: 'Đông Nam Bộ', region: 'nam', coords: [106.7019, 10.7756], desc: 'Giao thoa văn hóa hào sảng phương Nam với Tết mai vàng, mâm quả cưới chẵn và lễ cúng đình Kỳ Yên.', customIds: ['tet-nguyen-dan', 'sinh-con-day-thang-thoi-noi', 'cuoi-hoi-truyen-thong', 'le-hoi-dinh-lang'] },
      { id: 'tra-vinh', name: 'Trà Vinh & Tây Nam Bộ', label: 'Đồng bằng Sông Cửu Long', region: 'nam', coords: [106.3411, 9.9369], desc: 'Không gian chùa Khmer với Tết Chôl Chnăm Thmây, lễ đắp núi cát và văn hóa miệt vườn nghĩa tình.', customIds: ['chol-chnam-thmay-khmer', 'tet-ha-nguyen-com-moi', 'van-hoa-trau-cau-giao-tiep'] }
    ,
      { id: 'cao-bang', name: 'Cao Bằng – Đông Bắc', label: 'Đông Bắc (Then Tày–Nùng)', region: 'bac', coords: [106.2607, 22.6656], desc: 'Không gian trung tâm của Thực hành Then – đàn Tính (UNESCO 2019) và lễ Cấp sắc người Dao.', customIds: ['thuc-hanh-then-tay-nung-thai', 'le-cap-sac-nguoi-dao'] },
      { id: 'tay-bac', name: 'Mường Lò – Tây Bắc', label: 'Nghĩa Lộ – Tây Bắc', region: 'bac', coords: [104.5190, 21.5758], desc: 'Cái nôi Nghệ thuật Xòe Thái (UNESCO 2021) và Lễ hội Gầu Tào mùa xuân của người Mông.', customIds: ['nghe-thuat-xoe-thai', 'le-hoi-gau-tao-nguoi-mong', 'thuc-hanh-then-tay-nung-thai'] },
      { id: 'ninh-thuan', name: 'Ninh Thuận – Tháp Chăm', label: 'Phan Rang – Pô Klong Garai', region: 'trung', coords: [108.9886, 11.5643], desc: 'Trung tâm Lễ hội Katê của người Chăm (Di sản Quốc gia) bên cụm tháp cổ Pô Klong Garai và Pô Rômê.', customIds: ['le-hoi-kate-nguoi-cham', 'le-hoi-cau-ngu-ca-ong', 'le-vu-lan-ram-thang-bay'] },
      {"id": "bac-ninh-kinh-bac", "name": "Bắc Ninh – Kinh Bắc", "label": "49 làng Quan họ & Tục kết chạ", "region": "bac", "coords": [106.0763, 21.1861], "desc": "Cái nôi Dân ca Quan họ Bắc Ninh (UNESCO 2009), đình Đình Bảng và tục kết chạ giữa các làng cổ ven sông Cầu.", "customIds": ["quan-ho-bac-ninh", "tuc-ket-cha-lang-xa", "le-hoi-dinh-lang"]},
      {"id": "bat-trang-thai-nguyen", "name": "Bát Tràng – Thái Nguyên", "label": "Làng nghề & Nghệ thuật trà Việt", "region": "bac", "coords": [105.9158, 20.9765], "desc": "Vùng gốm cổ Bát Tràng, các làng nghề truyền thống Bắc Bộ và danh trà Thái Nguyên gắn với nếp tiếp khách thanh tao.", "customIds": ["gio-to-nghe-truyen-thong", "nghe-thuat-uong-tra-viet", "cho-phien-cho-tet"]},
      {"id": "tuyen-quang-bac-kan", "name": "Tuyên Quang – Bắc Kạn", "label": "Lễ hội Lồng Tồng & Hát Then", "region": "bac", "coords": [105.218, 21.8236], "desc": "Trung tâm Lễ hội Lồng Tồng (Xuống đồng) mùa xuân, hội tung còn và Thực hành Then Tày – Nùng vùng Việt Bắc.", "customIds": ["le-hoi-long-tong-tay-nung", "thuc-hanh-then-tay-nung-thai"]},
      {"id": "gia-lai-kon-tum", "name": "Gia Lai – Kon Tum", "label": "Nhà mồ Pơ thi & Cồng chiêng", "region": "tay-nguyen", "coords": [108.0005, 13.9833], "desc": "Không gian Lễ Bỏ mả (Pơ thi), nghệ thuật điêu khắc tượng gỗ nhà mồ Gia Rai – Ba Na và Không gian văn hóa Cồng chiêng.", "customIds": ["le-bo-ma-po-thi-gia-rai-ba-na", "cong-chieng-tay-nguyen"]},
      {"id": "soc-trang-tra-vinh", "name": "Sóc Trăng – Trà Vinh", "label": "Lễ hội Ok Om Bok & Đua ghe Ngo", "region": "nam", "coords": [105.9739, 9.6025], "desc": "Trung tâm văn hóa Khmer Nam Bộ với Lễ hội Ok Om Bok cúng Trăng, Ao Bà Om và giải Đua ghe Ngo trên sông Maspéro.", "customIds": ["le-hoi-ok-om-bok-khmer", "chol-chnam-thmay-khmer"]},
      {"id": "bac-lieu-can-tho", "name": "Bạc Liêu – Cần Thơ", "label": "Đờn ca tài tử & Chợ nổi", "region": "nam", "coords": [105.7244, 9.294], "desc": "Cái nôi Đờn ca tài tử Nam Bộ (UNESCO 2013), bản Dạ cổ hoài lang và không gian chợ nổi trên sông miệt vườn.", "customIds": ["don-ca-tai-tu-nam-bo", "cho-phien-cho-tet"]}
    ,
      {"id": "ly-son", "name": "Lý Sơn", "label": "Đất Tổ đội Hoàng Sa", "region": "trung", "coords": [109.12, 15.38], "desc": "Huyện đảo tiền tiêu của Quảng Ngãi, nơi lưu giữ Lễ Khao lề thế lính Hoàng Sa (Di sản Quốc gia 2013) và hội đua thuyền Tứ Linh.", "customIds": ["le-khao-le-the-linh-hoang-sa", "le-hoi-cau-ngu-ca-ong"]},
      {"id": "chau-doc", "name": "Châu Đốc", "label": "Vía Bà Chúa Xứ UNESCO", "region": "nam", "coords": [105.08, 10.7], "desc": "Vùng đất Bảy Núi (An Giang), tâm điểm Lễ hội Vía Bà Chúa Xứ núi Sam (UNESCO 2024) và không gian giao thoa Việt – Khmer – Chăm – Hoa.", "customIds": ["le-hoi-ba-chua-xu-nui-sam", "le-cung-ong-ba-nam-bo"]},
      {"id": "y-ty", "name": "Y Tý", "label": "Tết Khu Cù Tê Hà Nhì", "region": "bac", "coords": [103.62, 22.65], "desc": "Vùng cao Bát Xát (Lào Cai) nổi tiếng với nhà trình tường, ruộng bậc thang và Tết Khu Cù Tê tháng 6 Âm lịch của người Hà Nhì.", "customIds": ["tet-khu-cu-te-ha-nhi", "le-cap-sac-nguoi-dao"]}
    ,
      {"id": "phu-dong", "name": "Phù Đổng – Sóc Sơn", "label": "Hội Gióng UNESCO", "region": "bac", "coords": [105.96, 21.03], "desc": "Vùng đất linh thiêng phía đông bắc Hà Nội, nơi diễn ra Hội Gióng đền Phù Đổng (tháng 4 Âm lịch) và đền Sóc (tháng Giêng) — Di sản nhân loại UNESCO 2010.", "customIds": ["le-hoi-giong-phu-dong", "mua-roi-nuoc-bac-bo"]},
      {"id": "buon-don", "name": "Buôn Đôn", "label": "Lễ cúng sức khỏe voi", "region": "tay-nguyen", "coords": [107.78, 12.88], "desc": "Vùng đất huyền thoại bên sông Sêrêpốk (Đắk Lắk) lưu giữ tri thức thuần dưỡng voi và lễ cúng sức khỏe voi nhân văn của người M'nông – Ê Đê.", "customIds": ["le-hoi-dua-voi-buon-don", "le-cung-ben-nuoc-e-de"]},
      {"id": "meo-vac", "name": "Khâu Vai (Mèo Vạc)", "label": "Chợ tình Khâu Vai", "region": "bac", "coords": [105.41, 23.16], "desc": "Cao nguyên đá Đồng Văn (Hà Giang), nơi họp phiên Chợ tình Khâu Vai trăm năm vào ngày 27/3 Âm lịch — Di sản văn hóa phi vật thể quốc gia 2021.", "customIds": ["le-hoi-cho-tinh-khau-vai", "le-hoi-gau-tao-nguoi-mong"]}
    ];
  const GLOSSARY = {
      'Tiên thường': {
        tag: 'Gia lễ · Giỗ chạp',
        def: 'Lễ cúng tổ chức vào chiều hôm trước ngày giỗ chính để cáo yết và mời hương linh người đã khuất cùng tổ tiên về thụ hưởng.',
        sourceId: 'pkb-1915'
      },
      'Chính kỵ': {
        tag: 'Gia lễ · Giỗ chạp',
        def: 'Ngày giỗ chính thức, tổ chức đúng vào ngày mất hằng năm của người quá cố.',
        sourceId: 'pkb-1915'
      },
      'Tiểu tường': {
        tag: 'Tang lễ',
        def: 'Lễ giỗ đầu sau tròn 1 năm ngày mất, vẫn nằm trong thời gian chịu tang của con cháu.',
        sourceId: 'pkb-1915'
      },
      'Đại tường': {
        tag: 'Tang lễ',
        def: 'Lễ giỗ hết sau tròn 2 năm ngày mất, đánh dấu thời điểm chuẩn bị kết thúc thời kỳ để tang.',
        sourceId: 'pkb-1915'
      },
      'Trừ phục': {
        tag: 'Tang lễ',
        def: 'Nghi lễ xả tang, cởi bỏ tang phục được thực hiện sau lễ Đại tường khoảng hai tháng.',
        sourceId: 'pkb-1915'
      },
      'Phạn hàm': {
        tag: 'Tang lễ cổ',
        def: 'Nghi thức bỏ một nhúm gạo và ba đồng tiền vào miệng người vừa tắt hơi theo cổ lệ, cầu mong người quá cố no đủ và giúp hút ẩm.',
        sourceId: 'pkb-1915'
      },
      'Hạ tịch': {
        tag: 'Tang lễ cổ',
        def: 'Tục đặt người vừa mất xuống chiếu trải dưới đất trong chốc lát theo quan niệm “nhân sinh ư thổ, diệc hoàn ư thổ” (sinh từ đất lại về với đất).',
        sourceId: 'pkb-1915'
      },
      'Thành phục': {
        tag: 'Tang lễ',
        def: 'Lễ phát tang chính thức sau khi nhập quan; con cháu mặc tang phục trắng theo đúng thứ bậc thân tộc.',
        sourceId: 'pkb-1915'
      },
      'Chiêu tịch diện': {
        tag: 'Tang lễ cổ',
        def: 'Tục cúng cơm buổi sáng (chiêu) và buổi chiều (tịch) cho người mới mất như khi còn sống, duy trì đến lễ chung thất (49 ngày).',
        sourceId: 'pkb-1915'
      },
      'Lục lễ': {
        tag: 'Hôn lễ cổ',
        def: 'Sáu nghi lễ hôn nhân truyền thống: Nạp thái, Vấn danh, Nạp cát, Nạp trưng, Thỉnh kỳ và Thân nghênh — từng được quy định trong luật triều Lê Thánh Tông.',
        sourceId: 'dvsktt'
      },
      'Lại quả': {
        tag: 'Hôn lễ',
        def: 'Tục nhà gái chia lại một phần lễ vật trong mâm ăn hỏi gửi về nhà trai bằng tay để cảm ơn và chúc phúc cho đôi uyên ương.',
        sourceId: 'nt-1970'
      },
      'bán khoán': {
        tag: 'Tục nuôi trẻ xưa',
        def: 'Tục gửi trẻ khó nuôi hoặc hiếm muộn vào cửa chùa (làm con Phật) hay cửa đền Đức Thánh Trần, đến năm 12 tuổi mới làm lễ chuộc về.',
        sourceId: 'pkb-1915'
      },
      'Hầu đồng': {
        tag: 'Tín ngưỡng thờ Mẫu',
        def: 'Nghi lễ thực hành cốt lõi trong Tín ngưỡng thờ Mẫu Tam phủ, kết hợp âm nhạc Chầu văn, trang phục và vũ đạo tại đền, phủ.',
        sourceId: 'unesco-2016'
      },
      'Chầu văn': {
        tag: 'Nghệ thuật diễn xướng',
        def: 'Loại hình ca hát nghi lễ (hát văn) sử dụng đàn nguyệt, phách, trống, sáo để ca ngợi công đức các vị Thánh trong tín ngưỡng thờ Mẫu.',
        sourceId: 'unesco-2016'
      },
      'Nghinh Ông': {
        tag: 'Tín ngưỡng biển',
        def: 'Nghi thức rước kiệu Nam Hải Tướng quân (Cá Ông) ra biển rồi rước về lăng trong Lễ hội Cầu Ngư của ngư dân Trung – Nam Bộ.',
        sourceId: 'bvhttdl-caungu'
      },
      'Bả trạo': {
        tag: 'Nghệ thuật dân gian',
        def: 'Loại hình hò múa diễn xướng mô phỏng nhịp chèo thuyền, kéo lưới của ngư dân miền Trung trong phần hội Lễ Cầu Ngư.',
        sourceId: 'bvhttdl-caungu'
      },
      'Trừ tịch': {
        tag: 'Tết Nguyên Đán',
        def: 'Lễ cúng vào thời khắc Giao thừa (ngoài trời và trong nhà) nhằm tiễn năm cũ, đón năm mới và quan Hành khiển mới.',
        sourceId: 'pkb-1915'
      },
      'Đoan Dương': {
        tag: 'Lễ tiết',
        def: 'Tên gọi khác của Tết Đoan Ngọ (mùng 5/5 Âm lịch), chỉ thời điểm chính trưa khi dương khí đạt mức thịnh nhất trong năm.',
        sourceId: 'nt-1970'
      },
      'Páo dung': {
        tag: 'Văn hóa dân tộc Dao',
        def: 'Làn điệu dân ca hát đối đáp truyền thống của đồng bào Dao, gắn liền với sinh hoạt cộng đồng và Lễ Cấp sắc.',
        sourceId: 'bvhttdl-capsac'
      }
    ,
      'Tảo mộ': {
        tag: 'Gia lễ · Thanh Minh',
        def: 'Tục thăm viếng, phát quang cỏ dại, đắp thêm đất mới và dâng hương tưởng niệm phần mộ tổ tiên, phổ biến vào tiết Thanh Minh và dịp cận Tết.',
        sourceId: 'pkb-1915'
      },
      'Bông hồng cài áo': {
        tag: 'Lễ Vu Lan',
        def: 'Nghi thức mang tính biểu tượng trong mùa Vu Lan do Thiền sư Thích Nhất Hạnh khởi xướng thập niên 1960: hoa đỏ cho người còn mẹ, hoa trắng cho người đã mất mẹ.',
        sourceId: 'tnt-1997'
      },
      'Thượng lương': {
        tag: 'Nghi lễ làm nhà',
        def: 'Lễ cất nóc (đặt thanh đòn dông trên cùng của mái nhà) đánh dấu mốc hoàn thiện phần khung mái an toàn và cảm ơn thợ xây dựng.',
        sourceId: 'nt-1970'
      },
      'Đàn Tính': {
        tag: 'Di sản UNESCO · Then',
        def: 'Còn gọi là tính tẩu — nhạc cụ dây đặc trưng của đồng bào Tày, Nùng, Thái với bầu làm từ quả bầu khô, giữ vai trò dẫn nhịp trong Thực hành Then.',
        sourceId: 'unesco-2019-then'
      },
      'Xòe vòng': {
        tag: 'Di sản UNESCO · Tây Bắc',
        def: 'Hình thức múa tập thể cốt lõi của Nghệ thuật Xòe Thái, mọi người nắm tay nhau nối thành vòng tròn đồng tâm biểu trưng cho tinh thần đoàn kết và bình đẳng.',
        sourceId: 'unesco-2021-xoe'
      },
      'Pơh Băng Yang': {
        tag: 'Di sản Quốc gia · Katê',
        def: 'Nghi thức mở cửa tháp cổ trang nghiêm do các chức sắc Bàlamôn chủ trì trong đại lễ Katê của người Chăm trước khi tắm tượng và mặc y trang.',
        sourceId: 'bvhttdl-kate'
      },
      "Tiên sư": {"tag": "Làng nghề · Tín ngưỡng", "def": "Vị Tổ nghề đầu tiên có công khai sáng hoặc truyền dạy kỹ nghệ thủ công, nghệ thuật cho cộng đồng.", "sourceId": "pkb-1915"},
      "Phường nghề": {"tag": "Xã hội cổ truyền", "def": "Tổ chức liên kết tự nguyện của những người cùng làm một nghề thủ công để tương trợ, giữ bí quyết và tế Tổ nghề.", "sourceId": "vdln-1773"},
      "Kết chạ": {"tag": "Cộng đồng · Kinh Bắc", "def": "Tục kết nghĩa anh em giữa hai hay nhiều làng xã dựa trên giao ước tương trợ lâu dài và cùng dự hội đình.", "sourceId": "unesco-quanho-2009"},
      "Chạ anh – Chạ em": {"tag": "Cộng đồng · Kinh Bắc", "def": "Cách xưng hô theo thứ bậc lễ nghĩa giữa hai làng kết nghĩa, thể hiện sự tôn trọng và gắn bó keo sơn.", "sourceId": "unesco-quanho-2009"},
      "Giọng lề lối": {"tag": "Quan họ Bắc Ninh", "def": "Những bài bản cổ mở đầu bắt buộc trong một canh hát Quan họ truyền thống như Hừ la, La rằng, Tình tang.", "sourceId": "unesco-quanho-2009"},
      "Vang – Rền – Nền – Nảy": {"tag": "Âm nhạc · Quan họ", "def": "Bốn tiêu chuẩn vàng về kỹ thuật thanh nhạc của nghệ nhân hát Quan họ cổ truyền: giọng vang xa, rền ấm, chắc nền và nảy hạt tinh tế.", "sourceId": "unesco-quanho-2009"},
      "Chén tống – Chén quân": {"tag": "Trà đạo Việt", "def": "Chén lớn dùng để rót đều nước trà từ ấm (chén tống) trước khi chia sang các chén nhỏ mời khách (chén quân) giúp vị trà đồng nhất.", "sourceId": "nt-1970"},
      "Độc ẩm – Đối ẩm – Quần ẩm": {"tag": "Trà đạo Việt", "def": "Ba lối thưởng trà cổ truyền: uống một mình để tĩnh tâm, uống hai người tri kỷ và uống chung nhóm bạn hiền.", "sourceId": "nt-1970"},
      "Tài tử": {"tag": "Đờn ca tài tử", "def": "Cách gọi tôn trọng những người có tài hoa âm nhạc, đàn hát để sẻ chia tâm tình tri âm thay vì chạy theo mục đích thương mại.", "sourceId": "unesco-dcatt-2013"},
      "20 bài bản tổ": {"tag": "Đờn ca tài tử", "def": "Hệ thống 20 bài nhạc khung nền tảng chia theo 4 điệu thức Bắc, Hạ, Nam, Oán làm cơ sở ngẫu hứng của Đờn ca tài tử Nam Bộ.", "sourceId": "unesco-dcatt-2013"},
      "Song lang": {"tag": "Nhạc cụ dân tộc", "def": "Nhạc cụ gõ nhỏ bằng gỗ cứng gắn thanh thép đàn hồi, dùng chân bấm giữ nhịp phách chuẩn xác trong Đờn ca tài tử và cải lương.", "sourceId": "unesco-dcatt-2013"},
      "Khúc môn đình": {"tag": "Hát Xoan Phú Thọ", "def": "Tên gọi cổ bằng chữ Hán của Hát Xoan, nghĩa là lối hát nghi lễ trình diễn ngay trước cửa đình thờ thần đầu xuân.", "sourceId": "unesco-hatxoan-2017"},
      "Quả cách": {"tag": "Hát Xoan Phú Thọ", "def": "14 làn điệu thuộc chặng thứ hai của Hát Xoan, ca ngợi cảnh đẹp bốn mùa, nghề nông và đời sống lao động.", "sourceId": "unesco-hatxoan-2017"},
      "Đào – Kép": {"tag": "Nghệ thuật cổ truyền", "def": "Cách gọi truyền thống chỉ nữ ca nương (đào) và nam nghệ nhân hát/đệm nhạc (kép) trong Hát Xoan, Ca trù và sân khấu cổ.", "sourceId": "unesco-hatxoan-2017"},
      "Chợ phiên": {"tag": "Kinh tế – Văn hóa", "def": "Hình thức chợ họp định kỳ theo những ngày âm lịch cố định trong tháng hoặc cuối tuần vùng cao, luân phiên giữa các làng.", "sourceId": "vdln-1773"},
      "Thành hoàng Bổn cảnh": {"tag": "Tín ngưỡng Nam Bộ", "def": "Danh xưng vị thần bảo hộ đất đai và cư dân một làng xã ở Nam Bộ, được triều Nguyễn ban sắc phong thờ tại đình làng.", "sourceId": "sn-1973"},
      "Lễ Kỳ Yên": {"tag": "Lễ hội Nam Bộ", "def": "Lễ cúng đình lớn nhất trong năm ở Nam Bộ (nghĩa là cầu yên), cầu quốc thái dân an, mưa thuận gió hòa và tưởng nhớ tiền hiền.", "sourceId": "sn-1973"},
      "Ông Địa": {"tag": "Tín ngưỡng Nam Bộ", "def": "Vị thần Đất dân gian thân thiện, bụng phệ, tay cầm quạt, miệng cười hiền hậu, gắn bó với nếp nhà và đất đai khẩn hoang Nam Bộ.", "sourceId": "hnt-1993"},
      "Pơ thi": {"tag": "Dân tộc · Tây Nguyên", "def": "Tên gọi Lễ Bỏ mả trong tiếng Gia Rai và Ba Na — nghi lễ tiễn biệt linh hồn lớn nhất khép lại thời gian tang chế.", "sourceId": "bvh-pothi"},
      "Nhà mồ": {"tag": "Kiến trúc · Tây Nguyên", "def": "Công trình gỗ mái cao trang trí hoa văn truyền thống dựng lên trong Lễ Bỏ mả để tiễn đưa người quá cố.", "sourceId": "bvh-pothi"},
      "Tượng nhà mồ": {"tag": "Điêu khắc · Tây Nguyên", "def": "Những pho tượng gỗ đẽo mộc bằng rìu đặt quanh hàng rào nhà mồ Gia Rai – Ba Na, phản ánh sinh động đời sống và cảm xúc con người.", "sourceId": "bvh-pothi"},
      "Yang Ea": {"tag": "Tín ngưỡng · Ê Đê", "def": "Thần Nước trong tín ngưỡng đa thần của người Ê Đê, vị thần cai quản mạch nước rừng đầu nguồn nuôi sống buôn làng.", "sourceId": "ndt-2004"},
      "Pô Pin Ea": {"tag": "Luật tục · Ê Đê", "def": "Chủ bến nước — người có uy tín (thường là phụ nữ theo chế độ mẫu hệ) chịu trách nhiệm trông nom và chủ trì Lễ Cúng Bến nước.", "sourceId": "ndt-2004"},
      "Klei Kpa": {"tag": "Luật tục · Ê Đê", "def": "Bộ luật tục truyền miệng bằng lời nói vần của người Ê Đê, quy định chuẩn mực ứng xử cộng đồng và bảo vệ rừng, nguồn nước.", "sourceId": "ndt-2004"},
      "Ok Om Bok": {"tag": "Lễ hội · Khmer", "def": "Lễ Cúng Trăng Rằm tháng Mười âm lịch của đồng bào Khmer Nam Bộ, tạ ơn Thần Mặt Trăng bảo hộ mùa màng.", "sourceId": "bvh-okombok-2014"},
      "Cốm dẹp": {"tag": "Ẩm thực · Khmer", "def": "Món nếp non rang nổ rồi giã dẹt trộn dừa nạo, là lễ vật thiêng chủ đạo trong nghi thức đút cốm đêm Ok Om Bok.", "sourceId": "bvh-okombok-2014"},
      "Ghe Ngo": {"tag": "Di sản · Khmer", "def": "Chiếc thuyền gỗ dài gần 30m chạm vẽ rực rỡ của từng ngôi chùa Khmer, dùng thi đấu trong giải đua ghe mùa Ok Om Bok.", "sourceId": "bvh-okombok-2014"},
      "Lôiprotip": {"tag": "Nghi lễ · Khmer", "def": "Đèn nước kết bằng thân chuối thắp nến thả trôi sông đêm Rằm tháng Mười nhằm tạ ơn đất nước và tiễn điều không may.", "sourceId": "bvh-okombok-2014"},
      "Lồng Tồng": {"tag": "Lễ hội · Tày – Nùng", "def": "Nghĩa là 'Xuống đồng', lễ hội cầu mùa đầu xuân tiêu biểu của người Tày – Nùng với nghi thức cày tịch điền và tung còn.", "sourceId": "bvh-longtong"},
      "Quả còn": {"tag": "Trò chơi · Việt Bắc", "def": "Quả cầu vải ngũ sắc nhồi hạt giống có tua dài dùng tung qua vòng tròn trên cột tre cao trong hội Lồng Tồng cầu sinh sôi.", "sourceId": "bvh-longtong"},
      "Mâm tồng": {"tag": "Lễ vật · Tày – Nùng", "def": "Mâm lễ dâng Thần Nông gồm xôi ngũ sắc, bánh chưng gù, gà luộc và rượu men lá do mỗi gia đình chuẩn bị mang ra bãi hội.", "sourceId": "bvh-longtong"},
      "Hát Sli – Hát Lượn": {"tag": "Dân ca · Tày – Nùng", "def": "Lối hát giao duyên đối đáp trữ tình của thanh niên Nùng (Sli) và Tày (Lượn) trong các dịp chợ phiên và hội Lồng Tồng.", "sourceId": "bvh-longtong"},
      "Nhang án": {"tag": "Gia lễ · Kiến trúc", "def": "Bàn thờ gỗ chạm khắc trang trọng đặt ở gian giữa nhà cổ hoặc đình chùa để bày lư hương, bài vị và lễ vật.", "sourceId": "pkb-1915"},
      "Hương hỏa": {"tag": "Gia lễ · Pháp chế cổ", "def": "Phần tài sản hoặc ruộng đất dành riêng cho người trưởng tộc quản lý để lấy hoa lợi lo việc cúng giỗ tổ tiên lâu dài.", "sourceId": "pkb-1915"},
      "Cờ ngũ sắc": {"tag": "Lễ hội cổ truyền", "def": "Loại cờ vuông viền răng cưa gồm năm màu tượng trưng Ngũ hành (Kim – Mộc – Thủy – Hỏa – Thổ) treo trước sân đình ngày hội.", "sourceId": "nt-1970"},
      "Thọ Mai Gia Lễ": {"tag": "Thư tịch cổ", "def": "Bộ sách quy chuẩn nghi thức gia lễ (quan, hôn, tang, tế) lưu hành rộng rãi trong đời sống người Việt thời Lê – Nguyễn.", "sourceId": "pkb-1915"},
      "Bát biểu": {"tag": "Nghi lễ cổ truyền", "def": "Tám món đồ thờ nghi trượng đặt hai bên bàn thờ tại đình, đền thể hiện sự uy nghiêm của không gian thờ tự.", "sourceId": "nt-1970"}
    ,
      "Khao lề thế lính": {"tag": "Biển đảo · Lý Sơn", "def": "Nghi lễ tế sống và thả hình nhân thế mạng trên thuyền câu mô hình nhằm cầu bình an và tưởng niệm các tráng đinh đội Hoàng Sa xưa.", "sourceId": "bvhttdl-hoangsa-cahue"},
      "Ốc u": {"tag": "Nhạc khí · Lý Sơn", "def": "Loại vỏ ốc biển lớn được thổi làm hiệu lệnh trầm hùng trong lễ rước thuyền Khao lề thế lính Hoàng Sa.", "sourceId": "bvhttdl-hoangsa-cahue"},
      "Anh Hiệu": {"tag": "Nghệ thuật · Bài Chòi", "def": "Người nghệ nhân đứng ở chòi trung tâm, rút thẻ bài tre và hô ứng tác các câu thai dí dỏm dẫn dắt toàn bộ hội Bài Chòi.", "sourceId": "unesco-baichoi-2017"},
      "Câu thai": {"tag": "Văn học dân gian · Bài Chòi", "def": "Những câu thơ lục bát, song thất lục bát có tính ẩn dụ, đố vui gắn với từng quân bài trong trò chơi Bài Chòi.", "sourceId": "unesco-baichoi-2017"},
      "Ngũ tuyệt": {"tag": "Âm nhạc · Ca Huế", "def": "Dàn nhạc thính phòng chuẩn mực của Ca Huế gồm năm nhạc cụ dây: đàn tranh, đàn tỳ bà, đàn nhị, đàn nguyệt và đàn tam.", "sourceId": "bvhttdl-hoangsa-cahue"},
      "Điệu Bắc – Điệu Nam": {"tag": "Âm nhạc · Ca Huế", "def": "Hai hệ thống hơi điệu nền tảng của Ca Huế: điệu Bắc trang trọng tươi sáng, điệu Nam sâu lắng man mác.", "sourceId": "bvhttdl-hoangsa-cahue"},
      "Lễ Mộc dục": {"tag": "Tín ngưỡng · Lễ hội", "def": "Nghi thức tắm tượng thần bằng nước thơm nấu từ hoa lá thảo mộc trước ngày đại lễ (như Lễ Tắm Bà Chúa Xứ núi Sam).", "sourceId": "unesco-bachuaxu-2024"},
      "Lễ Túc yết": {"tag": "Nghi lễ đình miếu", "def": "Nghi thức tế đêm trang trọng diễn ra trước ngày Chánh tế tại các đình làng và Miếu Bà Nam Bộ.", "sourceId": "unesco-bachuaxu-2024"},
      "Hát Xây chầu": {"tag": "Diễn xướng · Nam Bộ", "def": "Nghi thức đánh trống chầu mở màn cho các vở hát bội cúng thần trong lễ hội Kỳ Yên và Vía Bà Nam Bộ.", "sourceId": "unesco-bachuaxu-2024"},
      "Nhóm họ": {"tag": "Gia lễ · Nam Bộ", "def": "Buổi tụ họp chiều hôm trước ngày đám giỗ ở Nam Bộ, khi bà con xóm giềng cùng sang phụ gói bánh, nấu nướng và chuyện trò thân mật.", "sourceId": "nt-1970"},
      "Cửu huyền thất tổ": {"tag": "Thờ cúng tổ tiên", "def": "Chín đời tổ tiên và bảy vị tổ trực hệ — danh xưng trang trọng thường thờ trên bàn thờ gia tiên người Việt, đặc biệt phổ biến ở Nam Bộ.", "sourceId": "nt-1970"},
      "Khu Cù Tê": {"tag": "Lễ hội · Người Hà Nhì", "def": "Tết mùa mưa tổ chức vào ngày Thìn đầu tháng 6 Âm lịch của người Hà Nhì với nghi thức giã bánh dày và hội đánh đu dây.", "sourceId": "vdt-hanhi-xodang"},
      "Nhà trình tường": {"tag": "Kiến trúc · Tây Bắc", "def": "Kiểu nhà đất đắp dày truyền thống của người Hà Nhì vùng cao, giữ ấm mùa đông và mát mẻ mùa hè.", "sourceId": "vdt-hanhi-xodang"},
      "Káp Ka": {"tag": "Lễ hội · Người Xơ Đăng", "def": "Tên gọi truyền thống của Lễ Mừng lúa mới sau vụ thu hoạch của đồng bào Xơ Đăng tại Bắc Tây Nguyên.", "sourceId": "vdt-hanhi-xodang"},
      "Hồn Lúa": {"tag": "Tín ngưỡng nông nghiệp", "def": "Quan niệm cổ truyền của nhiều dân tộc Tây Nguyên tin rằng cây lúa có linh hồn (Mẹ Lúa) cần được rước trang trọng về kho.", "sourceId": "vdt-hanhi-xodang"},
      "Thập nhị Tiên Nương": {"tag": "Vòng đời · Đầy tháng", "def": "Mười hai Bà Mụ trong tín ngưỡng dân gian, được thờ cúng tạ ơn vào dịp Đầy tháng và Thôi nôi của trẻ nhỏ.", "sourceId": "pkb-1915"},
      "Bản cảnh Thành Hoàng": {"tag": "Tín ngưỡng làng xã", "def": "Vị phúc thần được triều đình sắc phong hoặc dân làng suy tôn làm đấng bảo hộ cho toàn thể cư dân trong làng.", "sourceId": "pkb-1915"},
      "Tiên sư Tổ nghề": {"tag": "Làng nghề truyền thống", "def": "Bậc tiền nhân sáng lập hoặc truyền dạy nghề thủ công, nghệ thuật cho một làng nghề hay ngành nghề.", "sourceId": "pkb-1915"}
    ,
      "Giấy điệp": "Loại giấy dó thủ công của làng Đông Hồ được quét hồ nếp trộn bột vỏ sò điệp nghiền mịn, tạo ánh lấp lánh tự nhiên và độ bền hàng trăm năm.",
      "Men rạn": "Dòng men gốm cổ truyền trứ danh của Bát Tràng có các đường rạn nhỏ như mạng nhện nhờ sự chênh lệch độ co giữa xương đất và lớp men khi nung.",
      "Thủy đình": "Ngôi nhà mái cong dựng giữa ao làng làm sân khấu và buồng trò cho các nghệ nhân múa rối nước đứng dưới nước điều khiển con rối.",
      "Chú Tễu": "Nhân vật biểu tượng mở màn sân khấu múa rối nước Bắc Bộ, dáng vẻ hóm hỉnh, đại diện cho tiếng nói lạc quan và trào phúng của người nông dân.",
      "Đàn đáy": "Nhạc cụ dây gảy ba dây, cần rất dài, thùng hình thang và mặt sau khoét lỗ đặc trưng duy nhất của nghệ thuật Ca trù Việt Nam.",
      "Trống chầu": "Chiếc trống nhỏ do người nghe am hiểu (quan viên) trực tiếp đánh trong canh Ca trù để chấm câu, dẫn nhịp và khen thưởng ca nương.",
      "Thập thủ liên hoàn": "Tổ khúc gồm 10 bản nhạc cung đình nối tiếp nhau tiêu biểu nhất của dàn Tiểu nhạc trong Nhã nhạc cung đình Huế.",
      "Hoa tre Hội Gióng": "Lễ vật biểu tượng tại Hội Gióng Đền Sóc làm từ tre vót bông nhuộm sắc rực rỡ, gợi nhớ bó tre đằng ngà Thánh Gióng nhổ đánh giặc Ân.",
      "Cánh kiến": "Loại nhựa tự nhiên do rệp cánh kiến tiết ra trên cành cây, được ông bà xưa tán mịn làm lớp thuốc nền trong tục nhuộm răng đen.",
      "Xông đất": "Tục đón vị khách đầu tiên bước vào nhà sau thời khắc Giao thừa với niềm tin mang lại sinh khí tốt lành cho gia đình suốt năm mới.",
      "Nung lộ thiên": "Kỹ thuật nung gốm cổ sơ của người Chăm Bàu Trúc: xếp gốm ngoài trời, phủ củi và rơm đốt trực tiếp không cần lò xây, tạo sắc hỏa biến độc bản.",
      "Chợ phong lưu": "Tên gọi dân gian trang trọng của Chợ tình Khâu Vai (Hà Giang), nhấn mạnh nét đẹp tri kỷ, thủy chung và nhân văn mỗi năm họp một lần ngày 27/3 Âm lịch."
    };
  const QUIZ_QUESTIONS = [
      {
        tier: 'co-ban',
        q: 'Trong phong tục giỗ chạp cổ truyền của người Việt, lễ cúng diễn ra vào chiều hôm trước ngày mất gọi là gì?',
        options: ['Lễ Chính kỵ', 'Lễ Tiên thường', 'Lễ Tiểu tường', 'Lễ Trừ phục'],
        answer: 1,
        explain: 'Lễ Tiên thường tổ chức vào chiều hôm trước ngày mất để cáo yết và mời hương linh về dự; hôm sau đúng ngày mất mới là Chính kỵ.',
        sourceId: 'pkb-1915'
      },
      {
        tier: 'di-san',
        q: 'Tín ngưỡng thờ cúng Hùng Vương ở Phú Thọ được UNESCO ghi danh là Di sản văn hóa phi vật thể đại diện của nhân loại vào ngày nào?',
        options: ['Ngày 25/11/2005', 'Ngày 06/12/2012', 'Ngày 01/12/2016', 'Ngày 10/03/2014'],
        answer: 1,
        explain: 'UNESCO chính thức ghi danh Tín ngưỡng thờ cúng Hùng Vương vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại ngày 06/12/2012.',
        sourceId: 'unesco-2012'
      },
      {
        tier: 'di-san',
        q: 'Thực hành Tín ngưỡng thờ Mẫu Tam phủ của người Việt được UNESCO ghi danh vào năm nào?',
        options: ['Năm 2008', 'Năm 2012', 'Năm 2016', 'Năm 2019'],
        answer: 2,
        explain: 'Ngày 01/12/2016, UNESCO chính thức ghi danh Thực hành Tín ngưỡng thờ Mẫu Tam phủ của người Việt.',
        sourceId: 'unesco-2016'
      },
      {
        tier: 'co-ban',
        q: 'Theo “Đất lề quê thói” của Nhất Thanh, Tết Đoan Ngọ (mùng 5/5 Âm lịch) còn có tên gọi là gì?',
        options: ['Tết Hạ Nguyên', 'Tết Đoan Dương', 'Tết Hàn Thực', 'Tết Thường tân'],
        answer: 1,
        explain: '“Đoan” là mở đầu, “Ngọ” là giữa trưa hay “Dương” là mặt trời — chỉ thời điểm khí dương thịnh nhất trong năm.',
        sourceId: 'nt-1970'
      },
      {
        tier: 'ba-mien',
        q: 'Trong nghi lễ tang ma cổ truyền do Phan Kế Bính ghi chép, tục đặt người vừa mất xuống chiếu dưới đất trong chốc lát gọi là gì?',
        options: ['Lễ Phạn hàm', 'Tục Hạ tịch', 'Lễ Thành phục', 'Lễ Cáo đạo lộ'],
        answer: 1,
        explain: 'Tục Hạ tịch mang ý nghĩa “nhân sinh ư thổ, diệc hoàn ư thổ” (người sinh ra từ đất thì khi mất lại trở về với đất).',
        sourceId: 'pkb-1915'
      },
      {
        tier: 'co-ban',
        q: 'Trong lễ ăn hỏi truyền thống miền Bắc, quy tắc phổ biến về số lượng tráp và lễ vật bên trong là gì?',
        options: ['Tráp chẵn, lễ vật lẻ', 'Tráp lẻ, lễ vật chẵn', 'Cả tráp và lễ vật đều lẻ', 'Không phân biệt chẵn lẻ'],
        answer: 1,
        explain: 'Miền Bắc chuộng số tráp lẻ (5, 7, 9 — biểu thị sự phát triển sinh sôi) và lễ vật bên trong số chẵn (có đôi có cặp), còn miền Nam chuộng mâm quả số chẵn (6, 8).',
        sourceId: 'nt-1970'
      },
      {
        tier: 'ba-mien',
        q: 'Không gian văn hóa Cồng chiêng Tây Nguyên (UNESCO công nhận năm 2005) gắn với bao nhiêu cộng đồng dân tộc?',
        options: ['5 cộng đồng dân tộc', '10 cộng đồng dân tộc', '17 cộng đồng dân tộc', '24 cộng đồng dân tộc'],
        answer: 2,
        explain: 'Di sản trải rộng trên vùng Tây Nguyên và gắn liền với đời sống tâm linh của 17 cộng đồng các dân tộc anh em.',
        sourceId: 'unesco-2005'
      },
      {
        tier: 'co-ban',
        q: 'Lễ Cấp sắc của người Dao có ý nghĩa cốt lõi là gì?',
        options: ['Nghi lễ cầu mưa đầu vụ', 'Nghi lễ trưởng thành bắt buộc của nam giới người Dao', 'Lễ mừng nhà mới của dòng họ', 'Lễ hội đua thuyền mùa xuân'],
        answer: 1,
        explain: 'Chỉ khi qua Lễ Cấp sắc (các bậc 3, 7, 12 đèn), người đàn ông Dao mới được cộng đồng công nhận trưởng thành cả về thể chất lẫn tâm linh.',
        sourceId: 'bvhttdl-capsac'
      },
      {
        tier: 'ba-mien',
        q: 'Nghi lễ nào sau đây là nét đặc sắc giàu tính nhân văn trong Tết Chôl Chnăm Thmây của đồng bào Khmer Nam Bộ?',
        options: ['Hò Bả trạo trên biển', 'Đắp núi cát trong sân chùa và lễ tắm Phật', 'Ném còn đầu xuân', 'Múa xòe vòng quanh đống lửa'],
        answer: 1,
        explain: 'Đồng bào Khmer mang cát đắp núi tại khuôn viên chùa để tích phúc, hướng thiện và thực hiện lễ tắm Phật, báo hiếu ông bà cha mẹ.',
        sourceId: 'ubdt-khmer'
      },
      {
        tier: 'co-ban',
        q: 'Loại hình diễn xướng dân gian đặc sắc gắn liền với Phần Hội của Lễ hội Cầu Ngư ven biển miền Trung là gì?',
        options: ['Hát Xoan', 'Hát Quan họ', 'Hò múa Bả trạo', 'Hát Páo dung'],
        answer: 2,
        explain: 'Hò múa Bả trạo mô phỏng động tác chèo thuyền, kéo lưới và sinh hoạt trên biển của ngư dân làng chài trong Lễ hội Cầu Ngư.',
        sourceId: 'bvhttdl-caungu'
      },
      {"tier": "di-san", "q": "Dân ca Quan họ Bắc Ninh được UNESCO ghi danh là Di sản văn hóa phi vật thể đại diện của nhân loại vào ngày nào?", "options": ["30/09/2009", "05/12/2013", "08/12/2017", "12/12/2019"], "answer": 0, "explain": "Ngày 30/09/2009, tại Abu Dhabi, UNESCO chính thức ghi danh Dân ca Quan họ Bắc Ninh là Di sản văn hóa phi vật thể đại diện của nhân loại.", "sourceId": "unesco-quanho-2009"},
      {"tier": "co-ban", "q": "Trong kỹ thuật hát Quan họ cổ truyền, bốn tiêu chuẩn thanh nhạc cốt lõi được các nghệ nhân đúc kết là gì?", "options": ["Thanh – Trong – Cao – Vút", "Vang – Rền – Nền – Nảy", "Nhanh – Nhịp – Mượt – Êm", "Trầm – Bổng – Khoan – Nhặt"], "answer": 1, "explain": "Nghệ nhân Quan họ cổ truyền lấy 4 tiêu chuẩn 'vang, rền, nền, nảy' làm thước đo tinh hoa của giọng hát mộc không nhạc đệm.", "sourceId": "unesco-quanho-2009"},
      {"tier": "di-san", "q": "Di sản nào của Việt Nam là di sản đầu tiên trên thế giới được UNESCO chuyển thành công từ Danh sách Cần bảo vệ khẩn cấp sang Danh sách Đại diện nhân loại (năm 2017)?", "options": ["Ca trù", "Hát Xoan Phú Thọ", "Nghệ thuật Bài chòi", "Thực hành Then"], "answer": 1, "explain": "Hát Xoan Phú Thọ được ghi danh khẩn cấp năm 2011 và nhờ nỗ lực bảo tồn xuất sắc đã được chuyển sang Danh sách Đại diện ngày 08/12/2017.", "sourceId": "unesco-hatxoan-2017"},
      {"tier": "co-ban", "q": "Hệ thống bài bản khung nền tảng của Đờn ca tài tử Nam Bộ gồm bao nhiêu bài bản tổ?", "options": ["12 bài bản tổ", "16 bài bản tổ", "20 bài bản tổ", "36 bài bản tổ"], "answer": 2, "explain": "Đờn ca tài tử Nam Bộ phát triển ngẫu hứng dựa trên 20 bài bản tổ chia thành 4 điệu thức chính: Bắc, Hạ, Nam và Oán.", "sourceId": "unesco-dcatt-2013"},
      {"tier": "di-san", "q": "Đờn ca tài tử Nam Bộ được UNESCO ghi danh là Di sản văn hóa phi vật thể đại diện của nhân loại vào ngày nào?", "options": ["05/12/2013", "30/09/2009", "01/12/2016", "15/12/2021"], "answer": 0, "explain": "Ngày 05/12/2013 tại Baku (Azerbaijan), UNESCO chính thức ghi danh nghệ thuật Đờn ca tài tử Nam Bộ.", "sourceId": "unesco-dcatt-2013"},
      {"tier": "co-ban", "q": "Trong tục kết chạ giữa các làng Quan họ cổ vùng Kinh Bắc, hai làng đã ăn thề kết nghĩa đối xử với nhau theo lễ nghĩa nào?", "options": ["Chạ anh – Chạ em, tương trợ như một nhà", "Chỉ gặp nhau khi có tranh chấp ruộng đất", "Cấm sang dự lễ hội đình làng của nhau", "Tách riêng hoàn toàn nguồn nước"], "answer": 0, "explain": "Hai làng kết chạ đối xử theo nghĩa 'chạ anh – chạ em', đón bạn trọng thể ngày hội đình và tương trợ khi hoạn nạn.", "sourceId": "unesco-quanho-2009"},
      {"tier": "co-ban", "q": "Trong nghệ thuật pha trà cổ truyền của người Việt, 'chén tống' dùng để làm gì?", "options": ["Để đựng bã trà sau khi uống", "Để rót đều nước trà từ ấm rồi chia sang các chén quân cho đồng vị", "Để tráng lá trà bằng nước lạnh", "Để đo nhiệt độ nước sôi"], "answer": 1, "explain": "Rót trà qua chén tống rồi mới chia đều ra các chén quân giúp mọi chén trà mời khách có độ đậm nhạt hài hòa như nhau.", "sourceId": "nt-1970"},
      {"tier": "ba-mien", "q": "Tại Nam Bộ, ban thờ Ông Địa – Thần Tài có đặc điểm bài trí nào khác biệt rõ so với bàn thờ gia tiên?", "options": ["Đặt trên gác cao nhất trong nhà", "Đặt sát mặt đất, hướng ra cửa chính để trông coi thổ địa và đón lộc", "Chỉ lập vào dịp Rằm tháng Bảy", "Đặt hoàn toàn ngoài vườn sau"], "answer": 1, "explain": "Theo khảo cứu của Huỳnh Ngọc Trảng, ban thờ Ông Địa – Thần Tài luôn đặt sát mặt đất hướng ra cửa, gắn liền với đất đai và sinh kế.", "sourceId": "hnt-1993"},
      {"tier": "ba-mien", "q": "Nghi lễ Lễ Bỏ mả (Pơ thi) của người Gia Rai và Ba Na ở Tây Nguyên mang ý nghĩa nhân sinh cốt lõi nào?", "options": ["Ruồng bỏ phần mộ vì bất hòa", "Tiễn biệt trọn vẹn để kết thúc tang chế, giải phóng linh hồn sang kiếp mới", "Nghi thức cưới hỏi mùa khô", "Lễ mừng nhà rông mới dựng"], "answer": 1, "explain": "Lễ Pơ thi là lễ tiễn biệt lớn nhất, trọn vẹn nghĩa tình nhất giúp linh hồn siêu thoát và người sống bước sang nhịp đời mới.", "sourceId": "bvh-pothi"},
      {"tier": "ba-mien", "q": "Trong xã hội mẫu hệ người Ê Đê, nhân vật 'Pô Pin Ea' (chủ bến nước) giữ vai trò gì trong Lễ Cúng Bến nước?", "options": ["Sở hữu riêng nguồn nước để thu phí", "Trông nom nguồn nước chung và chủ trì nghi lễ tri ân Thần Nước (Yang Ea)", "Chỉ tham gia đánh cồng chiêng", "Người chế tác tượng nhà mồ"], "answer": 1, "explain": "Theo luật tục Ê Đê (Klei Kpa), Pô Pin Ea đại diện cộng đồng trông nom, bảo vệ rừng đầu nguồn và chủ trì Lễ Cúng Bến nước.", "sourceId": "ndt-2004"},
      {"tier": "ba-mien", "q": "Lễ vật đặc trưng không thể thiếu trong nghi thức đêm Cúng Trăng của Lễ hội Ok Om Bok (người Khmer Nam Bộ) là gì?", "options": ["Bánh chưng xanh", "Cốm dẹp (Om bok) làm từ nếp non rang giã dẹt", "Bánh trôi nước", "Xôi ngũ sắc"], "answer": 1, "explain": "Đêm Rằm tháng Mười, người Khmer dâng cốm dẹp tạ ơn Thần Mặt Trăng và thực hiện nghi thức đút cốm dẹp cầu ước nguyện cho trẻ nhỏ.", "sourceId": "bvh-okombok-2014"},
      {"tier": "di-san", "q": "Lễ hội Ok Om Bok của đồng bào Khmer Nam Bộ được Bộ VHTTDL công nhận là Di sản văn hóa phi vật thể quốc gia vào năm nào?", "options": ["Năm 2010", "Năm 2014", "Năm 2018", "Năm 2022"], "answer": 1, "explain": "Tháng 08/2014, Bộ VHTTDL ban hành Quyết định số 2684/QĐ-BVHTTDL công nhận Lễ hội Ok Om Bok là Di sản văn hóa phi vật thể quốc gia.", "sourceId": "bvh-okombok-2014"},
      {"tier": "ba-mien", "q": "Trong tiếng Tày – Nùng, tên gọi 'Lễ hội Lồng Tồng' có nghĩa là gì?", "options": ["Lễ Mừng cơm mới", "Lễ Xuống đồng", "Lễ Rước nước", "Lễ Cấp sắc"], "answer": 1, "explain": "'Lồng Tồng' nghĩa là 'Xuống đồng', lễ hội cầu mùa đầu xuân tiêu biểu với nghi thức cày tịch điền và hội tung còn.", "sourceId": "bvh-longtong"},
      {"tier": "co-ban", "q": "Tác phẩm thư tịch cổ nào của nhà bác học Lê Quý Đôn (1773) ghi chép tỉ mỉ về trà đạo, tục ăn trầu, nghề thủ công và chợ phiên Đại Việt?", "options": ["Đại Việt Sử Ký Toàn Thư", "Vân Đài Loại Ngữ", "Lĩnh Nam Chích Quái", "Việt Điện U Linh Tập"], "answer": 1, "explain": "Vân Đài Loại Ngữ (1773) là bộ bách khoa thư cổ tiêu biểu của Lê Quý Đôn khảo cứu sâu về phong thổ, sản vật và lễ tục Đại Việt.", "sourceId": "vdln-1773"},
      {"tier": "co-ban", "q": "Theo truyền thống làng nghề Việt Nam, ngày 12 tháng 8 âm lịch hằng năm là ngày Giỗ Tổ nổi tiếng của ngành nghề nào?", "options": ["Nghề gốm sứ", "Ngành Sân khấu cổ truyền", "Nghề đúc đồng", "Nghề dệt lụa"], "answer": 1, "explain": "Ngày 12 tháng 8 âm lịch hằng năm là ngày Giỗ Tổ ngành Sân khấu (Ngày Sân khấu Việt Nam), được tổ chức trang trọng trên cả nước.", "sourceId": "sn-1973"},
      {"tier": "ba-mien", "q": "Bộ ba chặng hát chuẩn mực trong một buổi Hát Xoan Phú Thọ cửa đình theo đúng trình tự là gì?", "options": ["Hát hội → Hát thờ → Hát giã bạn", "Hát thờ → Hát quả cách → Hát hội", "Hát đối → Hát ví → Hát thờ", "Hát lề lối → Hát vặt → Hát giã bạn"], "answer": 1, "explain": "Một buổi Hát Xoan Phú Thọ chuẩn đi qua 3 chặng liên hoàn: Hát thờ (chúc tụng thần linh), 14 Quả cách và Hát hội giao duyên.", "sourceId": "unesco-hatxoan-2017"},
      {"tier": "co-ban", "q": "Trong bài văn khấn cổ truyền của người Việt (theo tinh thần Thọ Mai Gia Lễ), bố cục ba phần chuẩn mực gồm những nội dung nào?", "options": ["Kính cáo → Trần tình → Cầu nguyện", "Kể công → Xin lộc → Hóa vàng", "Đọc sớ → Rút quẻ → Xin xăm", "Mời rượu → Hát chầu → Tạ lễ"], "answer": 0, "explain": "Lời khấn cổ truyền luôn đề cao sự thành kính, giản dị với ba lớp ý rõ ràng: Kính cáo thời gian/danh vị, Trần tình lòng thành và Cầu nguyện bình an.", "sourceId": "pkb-1915"},
      {"tier": "ba-mien", "q": "Hình thái chợ Tết 'trên bến dưới thuyền' gắn liền với sắc vàng rực rỡ của hoa mai và bông vạn thọ là nét đặc trưng của vùng nào?", "options": ["Vùng cao Tây Bắc", "Đồng bằng Bắc Bộ", "Nam Bộ (TP.HCM và Đồng bằng sông Cửu Long)", "Duyên hải Bắc Trung Bộ"], "answer": 2, "explain": "Chợ nổi và bến hoa xuân 'trên bến dưới thuyền' (như Bến Bình Đông, chợ nổi Cái Răng) là dấu ấn văn hóa sông nước đặc sắc của Nam Bộ.", "sourceId": "sn-1973"}
    ,
      {"tier": "di-san", "q": "Lễ hội nào của Việt Nam được UNESCO ghi danh là Di sản văn hóa phi vật thể đại diện của nhân loại vào tháng 12/2024?", "options": ["Lễ hội Đền Hùng", "Lễ hội Vía Bà Chúa Xứ núi Sam", "Lễ hội Gióng", "Lễ hội Katê"], "answer": 1, "explain": "Ngày 04/12/2024, UNESCO chính thức ghi danh Lễ hội Vía Bà Chúa Xứ núi Sam (Châu Đốc, An Giang) vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại.", "sourceId": "unesco-bachuaxu-2024"},
      {"tier": "di-san", "q": "Trong Nghệ thuật Bài Chòi Trung Bộ (UNESCO 2017), người rút thẻ tre và hô ứng tác câu thai dẫn dắt hội chơi gọi là gì?", "options": ["Ông Chầu", "Anh Hiệu", "Kép đàn", "Chủ tế"], "answer": 1, "explain": "Anh Hiệu là linh hồn của hội Bài Chòi, đảm nhiệm việc rút thẻ bài và hô câu thai theo bốn làn điệu Xuân nữ, Cổ bản, Xàng xê và Hò Quảng.", "sourceId": "unesco-baichoi-2017"},
      {"tier": "di-san", "q": "Lễ Khao lề thế lính Hoàng Sa (Di sản Quốc gia 2013) được các tộc họ duy trì hằng năm tại địa phương nào?", "options": ["Đảo Phú Quốc (Kiên Giang)", "Đảo Lý Sơn (Quảng Ngãi)", "Đảo Cát Bà (Hải Phòng)", "Côn Đảo (Bà Rịa – Vũng Tàu)"], "answer": 1, "explain": "Lễ Khao lề thế lính Hoàng Sa là nghi lễ truyền thống hàng trăm năm của các tộc họ trên đảo Lý Sơn (Quảng Ngãi) tri ân đội hùng binh Hoàng Sa xưa.", "sourceId": "bvhttdl-hoangsa-cahue"},
      {"tier": "ba-mien", "q": "Trong phong tục đám giỗ truyền thống Nam Bộ, buổi bà con xóm giềng tụ họp chiều hôm trước để cùng gói bánh, nấu nướng gọi là gì?", "options": ["Lễ Nhóm họ", "Lễ Túc yết", "Lễ Hồi sắc", "Lễ Khai hạ"], "answer": 0, "explain": "Buổi \"Nhóm họ\" chiều hôm trước ngày giỗ chính là nét sinh hoạt cộng đồng đặc trưng, đầm ấm và hào sảng của người dân miệt vườn Nam Bộ.", "sourceId": "nt-1970"},
      {"tier": "ba-mien", "q": "Dàn nhạc thính phòng \"Ngũ tuyệt\" chuẩn mực của nghệ thuật Ca Huế gồm năm loại nhạc cụ nào?", "options": ["Tranh, tỳ bà, nhị, nguyệt, tam", "Trống, chiêng, kèn, sáo, mõ", "Đàn bầu, đàn đá, đàn t’rưng, sáo, nhị", "Guitar phím lõm, sến, kìm, cò, tranh"], "answer": 0, "explain": "Dàn Ngũ tuyệt cổ điển của Ca Huế gồm năm nhạc cụ dây: đàn tranh, đàn tỳ bà, đàn nhị, đàn nguyệt và đàn tam (kết hợp sanh tiền gõ nhịp).", "sourceId": "bvhttdl-hoangsa-cahue"},
      {"tier": "ba-mien", "q": "Tết Khu Cù Tê (tháng 6 Âm lịch) với nghi thức giã bánh dày và hội đánh đu dây là lễ hội nông nghiệp tiêu biểu của dân tộc nào?", "options": ["Người Thái", "Người Hà Nhì", "Người Chăm", "Người Khmer"], "answer": 1, "explain": "Tết Khu Cù Tê (Khô Già Già) diễn ra vào ngày Thìn đầu tháng 6 Âm lịch là lễ hội lớn bậc nhất của người Hà Nhì vùng cao Y Tý (Lào Cai) và Mường Tè (Lai Châu).", "sourceId": "vdt-hanhi-xodang"},
      {"tier": "co-ban", "q": "Cụm từ Hán–Việt \"Thập nhị Tiên Nương\" trong bài văn khấn lễ Đầy tháng / Thôi nôi dùng để chỉ ai?", "options": ["Mười hai vị Thành Hoàng", "Mười hai Bà Mụ chăm lo cho trẻ nhỏ", "Mười hai vị tiên triều Nguyễn", "Mười hai con giáp trong năm"], "answer": 1, "explain": "Thập nhị Tiên Nương chỉ 12 Bà Mụ trong tín ngưỡng dân gian, được gia đình cúng tạ ơn khi em bé tròn đầy tháng hoặc thôi nôi.", "sourceId": "pkb-1915"},
      {"tier": "co-ban", "q": "Lễ Mừng lúa mới (Káp Ka) của đồng bào Xơ Đăng tại Bắc Tây Nguyên thường diễn ra tại không gian cộng đồng nào?", "options": ["Đình làng", "Sân nhà rông", "Chợ phiên", "Bến đò"], "answer": 1, "explain": "Sau khi rước hồn lúa về kho gia đình, buôn làng Xơ Đăng tụ họp quanh nhà rông để dựng cây nêu, uống rượu cần và đánh cồng chiêng mừng mùa mới.", "sourceId": "vdt-hanhi-xodang"}
    ,
      {"tier": "di-san", "photoId": "le-khao-le-the-linh-hoang-sa", "q": "Nhìn ảnh nghi lễ thả thuyền mô hình ra biển dưới đây, đây là di sản văn hóa phi vật thể nào?", "options": ["Lễ hội Cầu Ngư Nam Bộ", "Lễ Khao lề thế lính Hoàng Sa (Lý Sơn)", "Lễ cúng Bến nước Ê Đê", "Lễ hội Ok Om Bok"], "answer": 1, "explain": "Nghi thức thả thuyền câu mô hình có hình nhân thế lính và lương thực là biểu tượng thiêng liêng của Lễ Khao lề thế lính Hoàng Sa tại đảo Lý Sơn (Quảng Ngãi).", "sourceId": "bvhttdl-hoangsa-cahue"},
      {"tier": "di-san", "photoId": "hoi-bai-choi-trung-bo", "q": "Không gian chòi tre treo đèn lồng và nghệ nhân cầm thẻ bài tre trong ảnh là loại hình di sản UNESCO nào?", "options": ["Hát Xoan Phú Thọ", "Nghệ thuật Bài Chòi Trung Bộ", "Dân ca Quan họ Bắc Ninh", "Thực hành Then Tày – Nùng"], "answer": 1, "explain": "Hệ thống 9–11 chòi tre cùng anh Hiệu cầm thẻ tre hô câu thai là đặc trưng không thể nhầm lẫn của Nghệ thuật Bài Chòi Trung Bộ (UNESCO 2017).", "sourceId": "unesco-baichoi-2017"},
      {"tier": "di-san", "photoId": "le-hoi-ba-chua-xu-nui-sam", "q": "Ngôi miếu mái ngói lưu ly xanh dưới chân núi trong ảnh là trung tâm của lễ hội nào vừa được UNESCO ghi danh tháng 12/2024?", "options": ["Lễ hội Đền Hùng", "Lễ hội Vía Bà Chúa Xứ núi Sam (An Giang)", "Lễ hội Katê người Chăm", "Lễ hội Lồng Tồng"], "answer": 1, "explain": "Miếu Bà Chúa Xứ núi Sam (Châu Đốc, An Giang) là nơi diễn ra Lễ hội Vía Bà Chúa Xứ được UNESCO ghi danh Di sản văn hóa phi vật thể nhân loại tháng 12/2024.", "sourceId": "unesco-bachuaxu-2024"},
      {"tier": "di-san", "photoId": "nghe-thuat-xoe-thai", "q": "Vòng múa nắm tay cộng đồng trong trang phục áo cóm vùng Tây Bắc ở ảnh là di sản UNESCO nào?", "options": ["Nghệ thuật Xòe Thái", "Hát Quan họ Bắc Ninh", "Không gian Cồng chiêng Tây Nguyên", "Đờn ca tài tử Nam Bộ"], "answer": 0, "explain": "Nghệ thuật Xòe Thái (UNESCO 2021) biểu trưng cho tình đoàn kết cộng đồng qua 6 điệu xòe cổ của đồng bào Thái vùng Tây Bắc.", "sourceId": "vdt-hanhi-xodang"},
      {"tier": "ba-mien", "photoId": "ca-hue-song-huong", "q": "Buổi hòa tấu đàn tranh, đàn nguyệt, sáo trúc trên thuyền rồng sông Hương trong ảnh thuộc dòng nghệ thuật nào?", "options": ["Đờn ca tài tử Nam Bộ", "Ca Huế trên sông Hương", "Hát Chầu văn", "Hát Xoan"], "answer": 1, "explain": "Ca Huế là âm nhạc thính phòng cổ điển Cố đô kết hợp dàn nhạc Ngũ tuyệt với không gian thuyền rồng sông Hương đầy chất thơ.", "sourceId": "bvhttdl-hoangsa-cahue"},
      {"tier": "ba-mien", "photoId": "le-cung-ong-ba-nam-bo", "q": "Mâm cơm cúng với thịt kho hột vịt, canh khổ qua và bánh tét cắt khoanh trong ảnh là đặc trưng đám giỗ của vùng miền nào?", "options": ["Đồng bằng Bắc Bộ", "Tây Bắc", "Nam Bộ (miệt vườn)", "Bắc Trung Bộ"], "answer": 2, "explain": "Thịt kho hột vịt, canh khổ qua hầm thịt và bánh tét là những món đặc trưng không thể thiếu trong mâm đám giỗ và buổi \"nhóm họ\" Nam Bộ.", "sourceId": "nt-1970"},
      {"tier": "ba-mien", "photoId": "tet-khu-cu-te-ha-nhi", "q": "Hoạt động đánh đu dây giữa ruộng bậc thang mây mù trong ảnh diễn ra vào dịp lễ hội nào của người Hà Nhì?", "options": ["Tết Khu Cù Tê (tháng 6 Âm lịch)", "Tết Chôl Chnăm Thmây", "Lễ hội Gầu Tào", "Lễ hội Lồng Tồng"], "answer": 0, "explain": "Tết Khu Cù Tê (ngày Thìn đầu tháng 6 Âm lịch) là lễ hội mùa mưa lớn nhất của người Hà Nhì vùng cao Y Tý với trò đánh đu dây và giã bánh dày.", "sourceId": "vdt-hanhi-xodang"},
      {"tier": "ba-mien", "photoId": "le-mung-lua-moi-xo-dang", "q": "Nghi lễ rước bó lúa nếp mới bên mái nhà rông và hàng ghè rượu cần trong ảnh là lễ hội nào của người Xơ Đăng?", "options": ["Lễ Bỏ mả (Pơ Thi)", "Lễ Mừng lúa mới (Káp Ka)", "Lễ Cấp sắc", "Lễ hội Katê"], "answer": 1, "explain": "Lễ Mừng lúa mới (Káp Ka) tổ chức sau vụ thu hoạch tại sân nhà rông để tạ ơn Giàng và mừng hạt thóc mới về kho của người Xơ Đăng.", "sourceId": "vdt-hanhi-xodang"},
      {"tier": "co-ban", "photoId": "van-hoa-trau-cau-giao-tiep", "q": "Hình ảnh hộp trầu và những miếng trầu têm cánh phượng trong ảnh gắn liền với câu tục ngữ quen thuộc nào của người Việt?", "options": ["Uống nước nhớ nguồn", "Miếng trầu là đầu câu chuyện", "Tôn sư trọng đạo", "Lá lành đùm lá rách"], "answer": 1, "explain": "\"Miếng trầu là đầu câu chuyện\" phản ánh vai trò mở đầu giao tiếp, kết nối tình cảm và nghi lễ cưới hỏi, thờ cúng cổ truyền của người Việt.", "sourceId": "pkb-1915"},
      {"tier": "co-ban", "photoId": "quan-ho-bac-ninh", "q": "Hình ảnh liền anh áo the khăn xếp và liền chị nón quai thao hát đối đáp trong ảnh thuộc loại hình dân ca nào?", "options": ["Dân ca Quan họ Bắc Ninh", "Hát Ví, Giặm Nghệ Tĩnh", "Hát Then Tày – Nùng", "Ca Huế"], "answer": 0, "explain": "Trang phục áo tứ thân, nón quai thao và lối hát đối đáp giao duyên tinh tế là dấu ấn đặc trưng của Dân ca Quan họ Bắc Ninh (UNESCO 2009).", "sourceId": "pkb-1915"},
      {"tier": "co-ban", "photoId": "cong-chieng-tay-nguyen", "q": "Nhạc khí đồng được diễn tấu theo vòng tròn bên ánh lửa buôn làng trong ảnh là biểu tượng văn hóa của vùng nào?", "options": ["Đồng bằng sông Hồng", "Tây Nguyên", "Đồng bằng sông Cửu Long", "Duyên hải Bắc Bộ"], "answer": 1, "explain": "Không gian văn hóa Cồng chiêng Tây Nguyên (UNESCO 2005) là sợi dây tâm linh kết nối con người với thần linh và cộng đồng các dân tộc Tây Nguyên.", "sourceId": "vdt-hanhi-xodang"},
      {"tier": "co-ban", "photoId": "le-hoi-kate-nguoi-cham", "q": "Lễ hội rước y trang bên tháp gạch cổ Chămpa trong ảnh là ngày lễ lớn nhất trong năm của dân tộc nào?", "options": ["Người Khmer", "Người Chăm", "Người Dao", "Người Mông"], "answer": 1, "explain": "Lễ hội Katê tổ chức vào tháng 7 lịch Chăm tại các đền tháp Pô Klong Garai, Pô Rômê là dịp tưởng nhớ các vị thần và tổ tiên của đồng bào Chăm.", "sourceId": "vdt-hanhi-xodang"}
    ,
      {"tier": "di-san", "q": "Loại hình âm nhạc nào là Di sản văn hóa phi vật thể đầu tiên của Việt Nam được UNESCO vinh danh (năm 2003)?", "options": ["Quan họ Bắc Ninh", "Nhã nhạc cung đình Huế", "Nghệ thuật Ca trù", "Đờn ca tài tử Nam Bộ"], "answer": 1, "explain": "Nhã nhạc cung đình Huế được UNESCO tuyên bố là Kiệt tác Di sản truyền khẩu và phi vật thể của nhân loại năm 2003 và ghi danh chính thức năm 2008.", "sourceId": "unesco-nhanhac-2003", "photoId": "nha-nhac-cung-dinh-hue"},
      {"tier": "di-san", "q": "Nhìn hình ảnh nghệ nhân đi giật lùi nặn chum bằng tay không dùng bàn xoay, đây là kỹ thuật làm gốm cổ truyền của làng nghề nào?", "options": ["Gốm Bát Tràng (Hà Nội)", "Gốm Chu Đậu (Hải Dương)", "Gốm Bàu Trúc của người Chăm (Ninh Thuận)", "Gốm Phù Lãng (Bắc Ninh)"], "answer": 2, "explain": "Nghệ thuật làm gốm Bàu Trúc của người Chăm (UNESCO 2022) nổi tiếng với kỹ thuật \"tay làm, chân xoay\" đi giật lùi không bàn xoay và nung lộ thiên.", "sourceId": "unesco-gombautruc-2022", "photoId": "nghe-gom-bau-truc-cham"},
      {"tier": "ba-mien", "q": "Trong một canh hát Ca trù chuẩn mực (như ảnh minh họa), cây đàn ba dây cần dài đặc trưng của Việt Nam gọi là gì?", "options": ["Đàn tỳ bà", "Đàn nguyệt", "Đàn đáy", "Đàn tính"], "answer": 2, "explain": "Đàn đáy là nhạc cụ độc đáo chỉ có trong nghệ thuật Ca trù Việt Nam, hòa quyện cùng cỗ phách của ca nương và tiếng trống chầu của quan viên.", "sourceId": "unesco-catru-2009", "photoId": "ca-tru-hat-a-dao"},
      {"tier": "co-ban", "q": "Quan sát bức ảnh sân khấu thủy đình trên mặt ao, nhân vật nông thôn hóm hỉnh luôn xuất hiện mở màn các tích trò rối nước là ai?", "options": ["Ông Địa", "Chú Tễu", "Anh Hiệu", "Ông Phỗng"], "answer": 1, "explain": "Chú Tễu là nhân vật biểu tượng mở màn sân khấu múa rối nước đồng bằng Bắc Bộ, đại diện cho sự dí dỏm, lạc quan của cư dân lúa nước.", "sourceId": "bvhttdl-dongho-battrang-roinuoc", "photoId": "mua-roi-nuoc-bac-bo"},
      {"tier": "ba-mien", "q": "Bột óng ánh quét lên nền giấy dó làm nên vẻ đẹp đặc trưng của tranh dân gian Đông Hồ (Bắc Ninh) được nghiền từ nguyên liệu nào?", "options": ["Bột đá vôi", "Vỏ sò điệp biển", "Bột gạo nếp rang", "Vỏ trai sông"], "answer": 1, "explain": "Giấy điệp Đông Hồ được quét hồ nếp trộn bột vỏ sò điệp nghiền mịn, tạo ánh lấp lánh tự nhiên và độ bền hàng trăm năm.", "sourceId": "bvhttdl-dongho-battrang-roinuoc"},
      {"tier": "di-san", "q": "Hội Gióng (UNESCO 2010) diễn ra tại hai địa điểm chính nào ở Hà Nội?", "options": ["Đền Ngọc Sơn và Đền Quán Thánh", "Đền Phù Đổng (Gia Lâm) và Đền Sóc (Sóc Sơn)", "Đền Cổ Loa và Đền Hai Bà Trưng", "Đền Và và Chùa Hương"], "answer": 1, "explain": "Hội Gióng gồm hai đại lễ lớn là Hội Gióng Đền Sóc (mùng 6–8 tháng Giêng) và Hội Gióng Đền Phù Đổng (mùng 7–9 tháng Tư Âm lịch).", "sourceId": "unesco-hoigiong-2010"},
      {"tier": "ba-mien", "q": "Phiên Chợ tình Khâu Vai (Mèo Vạc, Hà Giang) mỗi năm chỉ họp đúng một lần vào ngày nào theo Âm lịch?", "options": ["Rằm tháng Giêng (15/1)", "Ngày 27 tháng 3 Âm lịch", "Ngày 5 tháng 5 Âm lịch", "Rằm tháng Tám (15/8)"], "answer": 1, "explain": "Chợ tình Khâu Vai họp hằng năm vào đêm 26 và ngày 27 tháng 3 Âm lịch, gắn với huyền tích thủy chung của chàng Ba – nàng Út.", "sourceId": "vien-vanhoa-taynguyen-hagiang"},
      {"tier": "co-ban", "q": "Trong tục nhuộm răng đen cổ truyền của người Việt xưa, nguyên liệu tự nhiên nào được dùng làm lớp thuốc nền đầu tiên cho răng?", "options": ["Nhựa cánh kiến", "Bột nghệ vàng", "Lá trầu không tươi", "Than củi xoan"], "answer": 0, "explain": "Ông bà xưa dùng bột nhựa cánh kiến trộn nước chanh đắp nhiều đêm để tạo lớp nền đỏ nâu trước khi phủ hỗn hợp phèn đen tạo sắc đen nhánh bền màu.", "sourceId": "pkb-1915"}
    ];
  window.NEPVIET_DATA = { IMAGES, SOURCES, CUSTOM_PHOTOS, CUSTOMS, CUSTOM_PRAYERS, CULTURAL_HUBS, GLOSSARY, QUIZ_QUESTIONS };
})();
