/* === ĐỢT AD (v13.5.5): 24 TIẾT KHÍ VIỆT NAM & BẢN ĐỒ DI SẢN UNESCO 2.0 === */
(function () {
  'use strict';

  const SEASON_META = {
    xuan: { id: 'xuan', label: 'Mùa Xuân', color: '#0D6E55', bg: 'rgba(13,110,85,0.12)' },
    ha:   { id: 'ha',   label: 'Mùa Hạ',   color: '#9B2226', bg: 'rgba(155,34,38,0.12)' },
    thu:  { id: 'thu',  label: 'Mùa Thu',  color: '#B45309', bg: 'rgba(180,83,9,0.12)' },
    dong: { id: 'dong', label: 'Mùa Đông', color: '#1E40AF', bg: 'rgba(30,64,175,0.12)' }
  };

  /* 24 Tiết khí chuẩn nông lịch Việt Nam (kinh độ Mặt Trời 315° -> 300°, theo thứ tự năm Dương/Nông lịch từ Lập Xuân) */
  const SOLAR_TERMS_24 = [
    {
      id: 'lap-xuan', idx: 0, name: 'Lập Xuân', han: '立春', season: 'xuan', month: 2, day: 4, deg: 315,
      climate: 'Mở đầu mùa xuân; miền Bắc ấm dần xen mưa bụi, Nam Bộ nắng hanh khô ráo đón Tết.',
      living: 'Khai xuân, đi lễ đầu năm, trồng cây ăn quả, dưỡng can khí bằng rau xanh tươi và trà hoa.',
      proverb: '“Lập Xuân ăn một miếng gừng, cả năm ấm bụng vui mừng hanh thông.”',
      customId: 'tet-nguyen-dan'
    },
    {
      id: 'vu-thuy', idx: 1, name: 'Vũ Thủy', han: '雨水', season: 'xuan', month: 2, day: 19, deg: 330,
      climate: 'Mưa xuân lất phất thấm đất, độ ẩm tăng cao ở Bắc Bộ giúp cây cối đâm chồi nảy lộc.',
      living: 'Giữ ấm bàn chân, tránh ẩm lạnh; ăn cháo nóng, đậu đỏ, ý dĩ để kiện tỳ trừ thấp.',
      proverb: '“Mưa xuân phơi phới bay, lúa chiêm đương thì con gái.”',
      customId: 'le-hoi-chua-huong'
    },
    {
      id: 'kinh-trap', idx: 2, name: 'Kinh Trập', han: '驚蟄', season: 'xuan', month: 3, day: 5, deg: 345,
      climate: 'Tiếng sấm đầu xuân vang lên đánh thức sâu bọ ngủ đông; Bắc Bộ bắt đầu đợt nồm ẩm.',
      living: 'Chăm sóc đồng ruộng vụ chiêm xuân, ăn lê chưng đường phèn, rau cải non thanh nhiệt.',
      proverb: '“Tháng Hai sấm động Kinh Trập, nhà nông ra đồng đắp bờ.”',
      customId: 'tin-nguong-hung-vuong'
    },
    {
      id: 'xuan-phan', idx: 3, name: 'Xuân Phân', han: '春分', season: 'xuan', month: 3, day: 20, deg: 0,
      climate: 'Ngày và đêm dài bằng nhau; tiết trời ôn hòa, trăm hoa đua nở khắp Bắc – Trung – Nam.',
      living: 'Cân bằng âm dương, ngủ dậy sớm vận động nhẹ; dùng món thanh đạm từ măng xuân, rau đắng.',
      proverb: '“Xuân Phân ngày đêm đôi phần, nắng mưa thuận hòa mùa màng tươi tốt.”',
      customId: 'quan-ho-bac-ninh'
    },
    {
      id: 'thanh-minh', idx: 4, name: 'Thanh Minh', han: '清明', season: 'xuan', month: 4, day: 4, deg: 15,
      climate: 'Trời trong sáng, không khí quang đãng, cây cỏ xanh mướt khắp đồng nội.',
      living: 'Tảo mộ gia tiên, sửa sang phần mộ, làm bánh trôi bánh chay (Tết Hàn Thực 3/3 Âm lịch).',
      proverb: '“Thanh Minh trong tiết tháng Ba, lễ là tảo mộ hội là đạp thanh.” (Nguyễn Du — Truyện Kiều)',
      customId: 'tet-thanh-minh'
    },
    {
      id: 'coc-vu', idx: 5, name: 'Cốc Vũ', han: '穀雨', season: 'xuan', month: 4, day: 20, deg: 30,
      climate: 'Mưa rào cuối xuân tưới mát trăm thứ lúa; Nam Bộ sắp chuyển từ mùa khô sang mùa mưa.',
      living: 'Hái trà xuân (trà Cốc Vũ thơm đậm nhất năm), ăn mướp đắng, đậu xanh giải ẩm.',
      proverb: '“Cốc Vũ mưa rào, lúa đồng trổ bông.”',
      customId: 'nghe-thuat-uong-tra-viet'
    },
    {
      id: 'lap-ha', idx: 6, name: 'Lập Hạ', han: '立夏', season: 'ha', month: 5, day: 5, deg: 45,
      climate: 'Bước vào mùa hạ, nắng gắt dần ở Bắc – Trung Bộ, Nam Bộ xuất hiện mưa chuyển mùa.',
      living: 'Dưỡng tâm, uống trà sen, ăn chè đậu đen, canh rau đay mồng tơi giải nhiệt.',
      proverb: '“Lập Hạ nắng sớm trải sân, lúa chiêm uốn câu đón mùa gặt.”',
      customId: 'tet-doan-ngo'
    },
    {
      id: 'tieu-man', idx: 7, name: 'Tiểu Mãn', han: '小滿', season: 'ha', month: 5, day: 21, deg: 60,
      climate: 'Hạt lúa chiêm bắt đầu chắc mẩy, sông suối đầy nước nhờ những trận mưa rào đầu hạ.',
      living: 'Thu hoạch trái cây mùa hạ (vải, mận, dưa hấu), ăn thực phẩm vị đắng nhẹ thanh lọc.',
      proverb: '“Tiểu Mãn lúa vào mẩy, nhà nông sắm liềm hái.”',
      customId: 'tet-doan-ngo'
    },
    {
      id: 'mang-chung', idx: 8, name: 'Mang Chủng', han: '芒種', season: 'ha', month: 6, day: 5, deg: 75,
      climate: 'Lúa chín rộ có râu (mang), trùng dịp Tết Đoan Ngọ (5/5 Âm lịch); nắng nóng cao điểm.',
      living: 'Gặt vụ chiêm, gieo mạ vụ mùa; ăn cơm rượu nếp, bánh tro, trái cây chua diệt sâu bọ.',
      proverb: '“Mùng Năm tháng Năm, ăn cơm rượu nếp giết sâu bọ.”',
      customId: 'tet-doan-ngo'
    },
    {
      id: 'ha-chi', idx: 9, name: 'Hạ Chí', han: '夏至', season: 'ha', month: 6, day: 21, deg: 90,
      climate: 'Ngày dài nhất và đêm ngắn nhất trong năm; miền Trung chịu gió Lào khô nóng.',
      living: 'Nghỉ trưa ngắn dưỡng tim, uống nước mía, nước sắn dây, ăn canh chua cá giải thử.',
      proverb: '“Đêm tháng Năm chưa nằm đã sáng, ngày tháng Mười chưa cười đã tối.”',
      customId: 'le-hoi-ba-chua-xu-nui-sam'
    },
    {
      id: 'tieu-thu', idx: 10, name: 'Tiểu Thử', han: '小暑', season: 'ha', month: 7, day: 7, deg: 105,
      climate: 'Nắng nóng oi ả, thường có mưa dông bất chợt buổi chiều.',
      living: 'Hạn chế đồ cay nóng, tăng cường canh bí đao, chè hạt sen long nhãn bổ mát.',
      proverb: '“Tiểu Thử nắng gắt, chiều về dễ có dông.”',
      customId: 'le-hoi-cau-ngu-ca-ong'
    },
    {
      id: 'dai-thu', idx: 11, name: 'Đại Thử', han: '大暑', season: 'ha', month: 7, day: 22, deg: 120,
      climate: 'Đỉnh điểm nắng nóng mùa hạ, độ ẩm cao, thường xuất hiện áp thấp và bão sớm.',
      living: 'Bổ sung điện giải tự nhiên (nước dừa, chanh muối), ăn canh cua rau đay thanh mát.',
      proverb: '“Đại Thử trời oi nồng, giữ sức chờ thu sang.”',
      customId: 'le-vu-lan-ram-thang-bay'
    },
    {
      id: 'lap-thu', idx: 12, name: 'Lập Thu', han: '立秋', season: 'thu', month: 8, day: 7, deg: 135,
      climate: 'Khởi đầu mùa thu; ban ngày còn nắng nhưng sáng sớm và tối bắt đầu dịu mát.',
      living: 'Chuẩn bị mùa Vu Lan báo hiếu (Rằm tháng Bảy); dưỡng phổi bằng cháo hạt sen, lê hấp.',
      proverb: '“Gió heo may đã về, mùa thu gõ cửa hiên nhà.”',
      customId: 'le-vu-lan-ram-thang-bay'
    },
    {
      id: 'xu-thu', idx: 13, name: 'Xử Thử', han: '處暑', season: 'thu', month: 8, day: 23, deg: 150,
      climate: 'Cái nóng mùa hè chấm dứt (xử là dừng lại), tiết trời hanh dịu dễ chịu.',
      living: 'Thưởng thức cốm đầu mùa, vịt om sấu/vịt luộc mùa thu; uống trà hoa cúc thanh tâm.',
      proverb: '“Xử Thử hết nắng gắt, cốm xanh thơm ngõ thu.”',
      customId: 'com-lang-vong-ha-noi'
    },
    {
      id: 'bach-lo', idx: 14, name: 'Bạch Lộ', han: '白露', season: 'thu', month: 9, day: 7, deg: 165,
      climate: 'Sương trắng đọng trên ngọn cỏ lúc rạng đông; chênh lệch nhiệt độ ngày – đêm tăng.',
      living: 'Giữ ấm cổ họng sáng sớm, ăn khoai lang mật, nhãn lồng, long nhãn dưỡng huyết.',
      proverb: '“Bạch Lộ sương đọng cành, đêm se lạnh giữ ấm mình.”',
      customId: 'tet-trung-thu'
    },
    {
      id: 'thu-phan', idx: 15, name: 'Thu Phân', han: '秋分', season: 'thu', month: 9, day: 22, deg: 180,
      climate: 'Ngày đêm dài bằng nhau lần hai trong năm; trùng dịp Tết Trung Thu trăng tròn sáng nhất.',
      living: 'Phá cỗ trông trăng, thưởng trà sen bánh nướng, giữ cân bằng giấc ngủ khi đêm dài dần.',
      proverb: '“Trăng Rằm tháng Tám sáng soi, Thu Phân trời đất giao hòa.”',
      customId: 'tet-trung-thu'
    },
    {
      id: 'han-lo', idx: 16, name: 'Hàn Lộ', han: '寒露', season: 'thu', month: 10, day: 8, deg: 195,
      climate: 'Sương lạnh rõ rệt ở Bắc Bộ, miền Trung bước vào cao điểm mùa mưa bão.',
      living: 'Ăn vừng đen, mật ong, hồng chín, canh củ sen ninh sườn dưỡng nhuận chống khô hanh.',
      proverb: '“Hàn Lộ gió bấc về, miền Trung lo phòng mưa lũ.”',
      customId: 'tet-ha-nguyen-com-moi'
    },
    {
      id: 'suong-giang', idx: 17, name: 'Sương Giáng', han: '霜降', season: 'thu', month: 10, day: 23, deg: 210,
      climate: 'Tiết cuối thu, sương muối bắt đầu xuất hiện ở vùng núi cao phía Bắc; lúa mùa chín rộ.',
      living: 'Ăn mừng Tết Cơm Mới (10/10 Âm lịch), bồi bổ cơ thể bằng canh gà hầm, củ cải trắng.',
      proverb: '“Mùng Mười tháng Mười, ăn cơm mới nhớ ơn trời đất.”',
      customId: 'tet-ha-nguyen-com-moi'
    },
    {
      id: 'lap-dong', idx: 18, name: 'Lập Đông', han: '立冬', season: 'dong', month: 11, day: 7, deg: 225,
      climate: 'Khởi đầu mùa đông; gió mùa Đông Bắc tràn về Bắc Bộ, Nam Bộ bắt đầu dịu nắng mùa khô.',
      living: 'Chuyển sang món ấm nóng (thịt kho gừng, lẩu gà lá é, cháo nóng), giữ ấm lưng và chân.',
      proverb: '“Lập Đông gió bấc thổi về, áo ấm sẵn sàng đón đông.”',
      customId: 'mam-co-truyen-thong'
    },
    {
      id: 'tieu-tuyet', idx: 19, name: 'Tiểu Tuyết', han: '小雪', season: 'dong', month: 11, day: 22, deg: 240,
      climate: 'Trời rét khô ở Bắc Bộ, mưa lạnh rả rích ở Huế – Trung Bộ; vùng núi cao rét đậm.',
      living: 'Ăn đậu đen, khoai nướng, canh măng hầm nóng; ngủ sớm dậy muộn hơn một chút để dưỡng thận.',
      proverb: '“Tiểu Tuyết trời se sắt, bếp hồng ấm nghĩa gia đình.”',
      customId: 'van-hoa-trau-cau-giao-tiep'
    },
    {
      id: 'dai-tuyet', idx: 20, name: 'Đại Tuyết', han: '大雪', season: 'dong', month: 12, day: 7, deg: 255,
      climate: 'Rét sâu ở miền Bắc, sương mù dày đặc trên Tây Bắc; Nam Bộ se lạnh sáng sớm rất dễ chịu.',
      living: 'Tăng cường thực phẩm giàu năng lượng ấm (gừng, quế, thịt bò hầm, xôi nóng).',
      proverb: '“Đại Tuyết gió mùa về, giữ ấm nhà trên dưới.”',
      customId: 'tho-cung-to-tien'
    },
    {
      id: 'dong-chi', idx: 21, name: 'Đông Chí', han: '冬至', season: 'dong', month: 12, day: 21, deg: 270,
      climate: 'Đêm dài nhất và ngày ngắn nhất trong năm; từ sau Đông Chí dương khí bắt đầu sinh sôi trở lại.',
      living: 'Cúng lễ Đông Chí, ăn chè trôi nước (thang viên) ấm nóng cầu đoàn viên, chuẩn bị bước sang tháng Chạp.',
      proverb: '“Đông Chí ăn chè trôi nước, cả nhà ấm áp thêm tuổi mới.”',
      customId: 'tho-cung-to-tien'
    },
    {
      id: 'tieu-han', idx: 22, name: 'Tiểu Hàn', han: '小寒', season: 'dong', month: 1, day: 5, deg: 285,
      climate: 'Rét đậm đầu năm Dương lịch; hoa đào, hoa mai bắt đầu chúm chím nụ chuẩn bị cho Tết.',
      living: 'Rửa lá dong, muối dưa hành, dọn dẹp nhà cửa chuẩn bị đón Ông Công Ông Táo và Tết Nguyên Đán.',
      proverb: '“Tiểu Hàn rét ngọt, đào mai ủ nụ đón xuân.”',
      customId: 'ong-cong-ong-tao'
    },
    {
      id: 'dai-han', idx: 23, name: 'Đại Hàn', han: '大寒', season: 'dong', month: 1, day: 20, deg: 300,
      climate: 'Tiết khí cuối cùng trong vòng 24 tiết khí, thường là đợt rét nhất trước khi lập xuân.',
      living: 'Tất niên, gói bánh chưng bánh tét, sắm sửa bàn thờ gia tiên đón giao thừa.',
      proverb: '“Qua hết Đại Hàn là xuân về, mai đào nở rộ khắp quê nhà.”',
      customId: 'tet-nguyen-dan'
    }
  ];

  /* 18 Di sản Văn hóa Phi vật thể UNESCO của Việt Nam (cập nhật đến 12/2026) */
  const UNESCO_HERITAGE_VN = [
    {
      "id": "u1",
      "year": 2003,
      "name": "Nhã nhạc Cung đình Huế",
      "region": "trung",
      "province": "TP. Huế",
      "customId": "nha-nhac-cung-dinh-hue"
    },
    {
      "id": "u2",
      "year": 2005,
      "name": "Không gian văn hóa Cồng chiêng Tây Nguyên",
      "region": "trung",
      "province": "Gia Lai · Đắk Lắk · Lâm Đồng · Quảng Ngãi (gồm Kon Tum cũ)",
      "customId": "cong-chieng-tay-nguyen"
    },
    {
      "id": "u3",
      "year": 2009,
      "name": "Dân ca Quan họ Bắc Ninh",
      "region": "bac",
      "province": "Bắc Ninh (gồm cả Bắc Giang cũ)",
      "customId": "quan-ho-bac-ninh"
    },
    {
      "id": "u4",
      "year": 2009,
      "name": "Ca trù Việt Nam",
      "region": "bac",
      "province": "Hà Nội & các tỉnh Bắc – Trung Bộ (14 tỉnh thành cũ)",
      "customId": "ca-tru-hat-a-dao"
    },
    {
      "id": "u5",
      "year": 2010,
      "name": "Hội Gióng ở đền Phù Đổng và đền Sóc",
      "region": "bac",
      "province": "Hà Nội",
      "customId": "le-hoi-giong-phu-dong"
    },
    {
      "id": "u7",
      "year": 2012,
      "name": "Tín ngưỡng thờ cúng Hùng Vương",
      "region": "bac",
      "province": "Phú Thọ",
      "customId": "tin-nguong-hung-vuong"
    },
    {
      "id": "u8",
      "year": 2013,
      "name": "Nghệ thuật Đờn ca tài tử Nam Bộ",
      "region": "nam",
      "province": "Các tỉnh thành Nam Bộ (21 tỉnh thành cũ)",
      "customId": "don-ca-tai-tu-nam-bo"
    },
    {
      "id": "u9",
      "year": 2014,
      "name": "Dân ca Ví, Giặm Nghệ Tĩnh",
      "region": "trung",
      "province": "Nghệ An · Hà Tĩnh",
      "customId": "hat-vi-giam-nghe-tinh"
    },
    {
      "id": "u10",
      "year": 2015,
      "name": "Nghi lễ và trò chơi Kéo co",
      "region": "bac",
      "province": "Hà Nội · Bắc Ninh · Lào Cai · Phú Thọ (gồm Vĩnh Phúc cũ)",
      "customId": "keo-co-truyen-thong"
    },
    {
      "id": "u11",
      "year": 2016,
      "name": "Thực hành Tín ngưỡng thờ Mẫu Tam phủ",
      "region": "bac",
      "province": "Ninh Bình (gồm Nam Định cũ) · Hà Nội & cả nước",
      "customId": "tin-nguong-tho-mau"
    },
    {
      "id": "u6",
      "year": 2017,
      "name": "Hát Xoan Phú Thọ (2011 → Đại diện 2017)",
      "region": "bac",
      "province": "Phú Thọ",
      "customId": "hat-xoan-phu-tho"
    },
    {
      "id": "u12",
      "year": 2017,
      "name": "Nghệ thuật Bài Chòi Trung Bộ",
      "region": "trung",
      "province": "Quảng Trị (gồm Quảng Bình cũ) đến Khánh Hòa",
      "customId": "hoi-bai-choi-trung-bo"
    },
    {
      "id": "u13",
      "year": 2019,
      "name": "Thực hành Then của người Tày, Nùng, Thái",
      "region": "bac",
      "province": "Cao Bằng · Lạng Sơn · Tuyên Quang · Thái Nguyên (gồm Bắc Kạn cũ) & Tây Bắc",
      "customId": "thuc-hanh-then-tay-nung-thai"
    },
    {
      "id": "u14",
      "year": 2021,
      "name": "Nghệ thuật Xòe Thái",
      "region": "bac",
      "province": "Sơn La · Điện Biên · Lai Châu · Lào Cai (gồm Yên Bái cũ)",
      "customId": "nghe-thuat-xoe-thai"
    },
    {
      "id": "u15",
      "year": 2022,
      "name": "Nghệ thuật làm gốm của người Chăm",
      "region": "trung",
      "province": "Khánh Hòa (gồm Ninh Thuận cũ) · Lâm Đồng (gồm Bình Thuận cũ)",
      "customId": "nghe-gom-bau-truc-cham"
    },
    {
      "id": "u16",
      "year": 2024,
      "name": "Lễ hội Vía Bà Chúa Xứ núi Sam",
      "region": "nam",
      "province": "An Giang",
      "customId": "le-hoi-ba-chua-xu-nui-sam"
    },
    {
      "id": "u17",
      "year": 2025,
      "name": "Nghề làm tranh dân gian Đông Hồ",
      "region": "bac",
      "province": "Bắc Ninh",
      "customId": "tranh-dan-gian-dong-ho"
    },
    {
      "id": "u18",
      "year": 2026,
      "name": "Mo Mường",
      "region": "bac",
      "province": "Phú Thọ (gồm Hòa Bình cũ) · Thanh Hóa · Sơn La",
      "customId": ""
    }
  ];

  function getDayOfYear(m, d) {
    const md = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
    return md[m - 1] + d;
  }

  function detectCurrentSolarTerm(dateObj) {
    const dt = dateObj || new Date();
    const curDoy = getDayOfYear(dt.getMonth() + 1, dt.getDate());
    const sorted = SOLAR_TERMS_24.map(t => ({ term: t, doy: getDayOfYear(t.month, t.day) })).sort((a, b) => a.doy - b.doy);
    let current = sorted[sorted.length - 1];
    let next = sorted[0];
    for (let i = 0; i < sorted.length; i++) {
      if (sorted[i].doy <= curDoy) {
        current = sorted[i];
        next = sorted[(i + 1) % sorted.length];
      }
    }
    let daysUntilNext = next.doy - curDoy;
    if (daysUntilNext <= 0) daysUntilNext += 365;
    return { current: current.term, next: next.term, daysUntilNext };
  }

  const liveInfo = detectCurrentSolarTerm();
  let activeTermId = liveInfo.current.id;
  let activeSeasonFilter = 'all';
  let atlasRegFilter = 'all';
  let atlasQuery = '';

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function injectStyles() {
    if (document.getElementById('nepviet-solar-styles')) return;
    const st = document.createElement('style');
    st.id = 'nepviet-solar-styles';
    st.textContent = `
      .st-wheel-wrap { display:flex; flex-direction:column; align-items:center; justify-content:center; padding:10px 6px; border-radius:16px; border:0.5px solid var(--ios-separator); background:linear-gradient(180deg, rgba(13,110,85,0.04) 0%, rgba(180,83,9,0.04) 100%); }
      .st-wheel-svg { width:100%; max-width:340px; height:auto; user-select:none; }
      .st-spoke { cursor:pointer; transition:opacity .15s ease; }
      .st-spoke:hover { opacity:0.85; }
      .st-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(145px, 1fr)); gap:7px; }
      .st-pill-card { text-align:left; border-radius:12px; padding:8px 10px; background:var(--ios-bg-elevated, #fff); border:1px solid var(--ios-separator); cursor:pointer; transition:all .15s ease; }
      .st-pill-card.active { border-color:var(--ios-tint); background:rgba(155,34,38,0.07); }
      .unesco-card { border-radius:14px; padding:12px 13px; background:var(--ios-bg-elevated, #fff); border:0.5px solid var(--ios-separator); }
    `;
    document.head.appendChild(st);
  }

  function buildSolarWheelSvg() {
    const cx = 180, cy = 180, rOuter = 152, rLabel = 124, rInner = 64;
    const sel = SOLAR_TERMS_24.find(t => t.id === activeTermId) || liveInfo.current;

    const slices = SOLAR_TERMS_24.map((t, i) => {
      const a0 = ((i * 15) - 97.5) * Math.PI / 180;
      const a1 = (((i + 1) * 15) - 97.5) * Math.PI / 180;
      const am = (a0 + a1) / 2;
      const x1 = cx + rOuter * Math.cos(a0), y1 = cy + rOuter * Math.sin(a0);
      const x2 = cx + rOuter * Math.cos(a1), y2 = cy + rOuter * Math.sin(a1);
      const x3 = cx + rInner * Math.cos(a1), y3 = cy + rInner * Math.sin(a1);
      const x4 = cx + rInner * Math.cos(a0), y4 = cy + rInner * Math.sin(a0);

      const sm = SEASON_META[t.season];
      const isSel = t.id === sel.id;
      const isToday = t.id === liveInfo.current.id;
      const fill = isSel ? sm.color : (isToday ? 'rgba(217,119,6,0.22)' : sm.bg);
      const lx = cx + rLabel * Math.cos(am), ly = cy + rLabel * Math.sin(am);
      const dx = cx + (rOuter - 8) * Math.cos(am), dy = cy + (rOuter - 8) * Math.sin(am);

      const isDark = document.documentElement.classList.contains('dark');
      const spokeStroke = isDark ? '#0F172A' : '#FFFFFF';
      const lblColor = isSel ? '#FFFFFF' : (isDark ? '#E2E8F0' : '#1E293B');
      return `
        <g class="st-spoke" data-st-select="${t.id}" role="button" tabindex="0" aria-label="${esc(t.name)} (${t.day}/${t.month})">
          <path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rOuter} ${rOuter} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} A ${rInner} ${rInner} 0 0 0 ${x4.toFixed(1)} ${y4.toFixed(1)} Z"
            fill="${fill}" stroke="${spokeStroke}" stroke-width="1.2" />
          ${isToday ? `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="3.6" fill="#F59E0B" stroke="${spokeStroke}" stroke-width="1" />` : ''}
          <text x="${lx.toFixed(1)}" y="${(ly + 2.5).toFixed(1)}" text-anchor="middle" font-size="7.4" font-weight="700" fill="${lblColor}">${esc(t.name.split(' ')[0])}</text>
        </g>
      `;
    }).join('');

    const isDarkDial = document.documentElement.classList.contains('dark');
    const smSel = SEASON_META[sel.season];
    return `
      <svg class="st-wheel-svg" viewBox="0 0 360 360" xmlns="http://www.w3.org/2000/svg" aria-label="Vòng tròn 24 Tiết khí Việt Nam">
        ${slices}
        <circle cx="${cx}" cy="${cy}" r="${rInner - 2}" fill="${isDarkDial ? '#1C1917' : '#FBF7F0'}" stroke="${smSel.color}" stroke-width="2" />
        <text x="${cx}" y="${cy - 18}" text-anchor="middle" font-size="10" font-weight="700" fill="${isDarkDial ? '#F59E0B' : smSel.color}">${esc(smSel.label.toUpperCase())}</text>
        <text x="${cx}" y="${cy + 3}" text-anchor="middle" font-size="16" font-weight="700" fill="${isDarkDial ? '#F8FAFC' : '#1E293B'}">${esc(sel.name)}</text>
        <text x="${cx}" y="${cy + 20}" text-anchor="middle" font-size="10.5" fill="${isDarkDial ? '#94A3B8' : '#64748B'}">${esc(sel.han)} · ~${sel.day}/${sel.month}</text>
        <text x="${cx}" y="${cy + 35}" text-anchor="middle" font-size="9" fill="#D97706">Kinh độ ${sel.deg}°</text>
      </svg>
    `;
  }

  function ensureModalDom() {
    if (document.getElementById('solar-terms-backdrop')) return;
    const div = document.createElement('div');
    div.id = 'solar-terms-backdrop';
    div.className = 'ios-sheet-backdrop';
    div.setAttribute('role', 'dialog');
    div.setAttribute('aria-modal', 'true');
    div.setAttribute('aria-labelledby', 'solar-terms-title');
    div.innerHTML = `
      <div class="ios-sheet w-full max-w-[760px] flex flex-col" style="max-height: 89dvh;">
        <div class="px-5 py-3.5 flex items-center justify-between gap-3 shrink-0" style="border-bottom: 0.5px solid var(--ios-separator);">
          <div class="min-w-0">
            <div class="text-[11px] font-semibold uppercase tracking-wide" style="color: var(--ios-jade);">Nông lịch &amp; Dưỡng sinh · 24 Tiết khí</div>
            <h2 id="solar-terms-title" class="editorial-serif text-[20px] font-semibold leading-tight truncate">Vòng tròn 24 Tiết khí Việt Nam</h2>
          </div>
          <button type="button" id="btn-close-solar-terms" class="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style="background: var(--ios-fill); color: var(--ios-label);" aria-label="Đóng 24 Tiết khí">
            <i data-lucide="x" class="w-4 h-4"></i>
          </button>
        </div>
        <div id="solar-terms-body" class="scroll-area flex-1 px-5 py-4 space-y-3.5"></div>
      </div>
    `;
    document.body.appendChild(div);
    div.addEventListener('click', (e) => {
      if (e.target === div || e.target.closest('#btn-close-solar-terms')) closeSolarTermsModal();
    });
  }

  function renderSolarTermsModal() {
    injectStyles();
    ensureModalDom();
    const body = document.getElementById('solar-terms-body');
    if (!body) return;

    const sel = SOLAR_TERMS_24.find(t => t.id === activeTermId) || liveInfo.current;
    const sm = SEASON_META[sel.season];
    const filtered = activeSeasonFilter === 'all' ? SOLAR_TERMS_24 : SOLAR_TERMS_24.filter(t => t.season === activeSeasonFilter);

    body.innerHTML = `
      <div class="rounded-2xl p-3 flex items-center justify-between gap-2 flex-wrap" style="background:rgba(217,119,6,0.1); border:0.5px solid rgba(217,119,6,0.28);">
        <div class="text-[12.5px]">
          <span class="font-bold" style="color:#B45309;">Tiết khí hiện tại: ${esc(liveInfo.current.name)} (${esc(liveInfo.current.han)})</span>
          <span class="block text-[11.5px]" style="color:var(--ios-secondary);">Còn khoảng ${liveInfo.daysUntilNext} ngày tới tiết <strong>${esc(liveInfo.next.name)}</strong> (~${liveInfo.next.day}/${liveInfo.next.month})</span>
        </div>
        <div class="flex items-center gap-1.5">
          <button type="button" data-st-select="${liveInfo.current.id}" class="px-2.5 py-1 rounded-full text-[11.5px] font-semibold text-white" style="background:#B45309;">Về hôm nay</button>
          <button type="button" data-st-export-png="1" class="px-2.5 py-1 rounded-full text-[11.5px] font-semibold" style="background:var(--ios-bg-elevated, #fff); color:var(--ios-label);">Lưu ảnh PNG</button>
        </div>
      </div>

      <div class="st-wheel-wrap">
        ${buildSolarWheelSvg()}
        <div class="text-[11px] mt-1" style="color:var(--ios-secondary);">Chạm bất kỳ nan quạt nào trên vòng tròn để tra cứu khí hậu &amp; nếp dưỡng sinh</div>
      </div>

      <div class="rounded-2xl p-4 space-y-2" id="st-detail-card" style="background:var(--ios-bg-elevated, #fff); border:0.5px solid var(--ios-separator);">
        <div class="flex items-start justify-between gap-2 flex-wrap">
          <div>
            <span class="text-[11px] font-bold uppercase tracking-wide" style="color:${sm.color};">${esc(sm.label)} · Tiết thứ ${sel.idx + 1}/24 · Kinh độ ${sel.deg}°</span>
            <h3 class="editorial-serif text-[20px] font-bold mt-0.5" style="color:var(--ios-label);">${esc(sel.name)} <span class="text-[15px] font-normal" style="color:var(--ios-secondary);">(${esc(sel.han)} · ~${sel.day}/${sel.month} DL)</span></h3>
          </div>
          ${sel.customId && typeof openCustom === 'function' ? `
            <button type="button" data-st-open-custom="${esc(sel.customId)}" class="px-3 py-1.5 rounded-full text-[12px] font-semibold text-white" style="background:var(--ios-tint);">Xem phong tục liên quan →</button>
          ` : ''}
        </div>
        <div class="text-[12.5px] leading-relaxed" style="color:var(--ios-label);"><strong style="color:var(--ios-jade);">Khí hậu 3 miền: </strong>${esc(sel.climate)}</div>
        <div class="text-[12.5px] leading-relaxed" style="color:var(--ios-label);"><strong style="color:var(--ios-tint);">Nếp sống &amp; Dưỡng sinh: </strong>${esc(sel.living)}</div>
        <div class="text-[12.5px] italic rounded-xl px-3 py-2" style="background:var(--ios-fill-secondary); color:var(--ios-secondary);">${esc(sel.proverb)}</div>
      </div>

      <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        <button type="button" data-st-season="all" class="shrink-0 px-3 py-1.5 rounded-full text-[12px] font-semibold" style="background:${activeSeasonFilter === 'all' ? 'var(--ios-tint)' : 'var(--ios-fill)'}; color:${activeSeasonFilter === 'all' ? '#fff' : 'var(--ios-label)'};">Tất cả 24 tiết</button>
        ${Object.values(SEASON_META).map(s => `
          <button type="button" data-st-season="${s.id}" class="shrink-0 px-3 py-1.5 rounded-full text-[12px] font-semibold" style="background:${activeSeasonFilter === s.id ? s.color : 'var(--ios-fill)'}; color:${activeSeasonFilter === s.id ? '#fff' : 'var(--ios-label)'};">${esc(s.label)} (6)</button>
        `).join('')}
      </div>

      <div class="st-grid">
        ${filtered.map(t => {
          const s = SEASON_META[t.season];
          const isCur = t.id === sel.id;
          return `
            <button type="button" class="st-pill-card ${isCur ? 'active' : ''}" data-st-select="${t.id}">
              <div class="flex items-center justify-between gap-1 text-[10.5px] font-bold" style="color:${s.color};">
                <span>~${t.day}/${t.month}</span>
                <span>${esc(t.han)}</span>
              </div>
              <div class="text-[13px] font-bold mt-0.5" style="color:var(--ios-label);">${esc(t.name)}</div>
            </button>
          `;
        }).join('')}
      </div>
    `;
    if (typeof safeCreateIcons === 'function') safeCreateIcons();
  }

  function exportSolarTermsPng() {
    const sel = SOLAR_TERMS_24.find(t => t.id === activeTermId) || liveInfo.current;
    const sm = SEASON_META[sel.season];
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FBF7F0';
    ctx.fillRect(0, 0, 1080, 1350);
    ctx.strokeStyle = sm.color;
    ctx.lineWidth = 4;
    ctx.strokeRect(28, 28, 1024, 1294);

    ctx.fillStyle = sm.color;
    ctx.font = 'bold 22px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`24 TIẾT KHÍ VIỆT NAM · ${sm.label.toUpperCase()}`, 540, 102);

    ctx.fillStyle = '#1E293B';
    ctx.font = 'bold 54px Georgia, serif';
    ctx.fillText(`${sel.name} (${sel.han})`, 540, 180);

    ctx.fillStyle = '#64748B';
    ctx.font = '600 22px system-ui, -apple-system, sans-serif';
    ctx.fillText(`Khởi tiết ước lệ: ${sel.day}/${sel.month} Dương lịch · Kinh độ Mặt Trời ${sel.deg}°`, 540, 224);

    // Mini 24-term ring
    const cx = 540, cy = 500, r = 200;
    SOLAR_TERMS_24.forEach((t, i) => {
      const a = ((i * 15) - 90) * Math.PI / 180;
      const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      ctx.beginPath();
      ctx.arc(x, y, t.id === sel.id ? 12 : 6, 0, Math.PI * 2);
      ctx.fillStyle = t.id === sel.id ? sm.color : SEASON_META[t.season].color;
      ctx.fill();
    });
    ctx.fillStyle = sm.color;
    ctx.font = 'bold 34px Georgia, serif';
    ctx.fillText(sel.han, cx, cy + 12);

    const drawWrapped = (label, text, startY, color) => {
      ctx.textAlign = 'left';
      ctx.fillStyle = color;
      ctx.font = 'bold 22px system-ui, -apple-system, sans-serif';
      ctx.fillText(label, 84, startY);
      ctx.fillStyle = '#1E293B';
      ctx.font = '24px system-ui, -apple-system, sans-serif';
      const words = text.split(' ');
      let line = '', y = startY + 38;
      for (const w of words) {
        const test = line ? line + ' ' + w : w;
        if (ctx.measureText(test).width > 912) {
          ctx.fillText(line, 84, y);
          line = w;
          y += 36;
        } else line = test;
      }
      if (line) ctx.fillText(line, 84, y);
      return y + 48;
    };

    let y = 780;
    y = drawWrapped('KHÍ HẬU 3 MIỀN', sel.climate, y, '#0D6E55');
    y = drawWrapped('NẾP SỐNG & DƯỠNG SINH', sel.living, y, '#9B2226');
    drawWrapped('TỤC NGỮ NÔNG LỊCH', sel.proverb, y, '#B45309');

    ctx.fillStyle = '#78716C';
    ctx.font = '16px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Nếp Việt v13.5.5 · Bách khoa Phong tục Tập quán Việt Nam', 540, 1280);

    try {
      const a = document.createElement('a');
      a.download = `nep-viet-tiet-khi-${sel.id}.png`;
      a.href = canvas.toDataURL('image/png');
      a.click();
      if (typeof showToast === 'function') showToast('Đã xuất thẻ Tiết khí (PNG)');
    } catch {}
  }

  function openSolarTermsModal(termId) {
    if (termId && SOLAR_TERMS_24.some(t => t.id === termId)) activeTermId = termId;
    renderSolarTermsModal();
    const bd = document.getElementById('solar-terms-backdrop');
    if (bd) bd.classList.add('open');
  }

  function closeSolarTermsModal() {
    const bd = document.getElementById('solar-terms-backdrop');
    if (bd) bd.classList.remove('open');
  }

  /* === BẢN ĐỒ DI SẢN 2.0: 18 DI SẢN UNESCO PHI VẬT THỂ TÍCH HỢP VÀO MÀN HÌNH BẢN ĐỒ === */
  const CRAFT_VILLAGES_VN = [
  {
    "name": "Tranh dân gian Đông Hồ",
    "province": "Bắc Ninh",
    "region": "bac",
    "customId": "tranh-dan-gian-dong-ho"
  },
  {
    "name": "Gốm cổ truyền Bát Tràng",
    "province": "Hà Nội",
    "region": "bac",
    "customId": "nghe-gom-bat-trang"
  },
  {
    "name": "Dệt lụa Vạn Phúc",
    "province": "Hà Nội",
    "region": "bac",
    "customId": "nghe-det-lua-van-phuc"
  },
  {
    "name": "Đúc đồng Đại Bái & Ngũ Xã",
    "province": "Bắc Ninh · Hà Nội",
    "region": "bac",
    "customId": "nghe-duc-dong-dai-bai"
  },
  {
    "name": "Giấy dó vùng Bưởi & Dương Ổ",
    "province": "Hà Nội · Bắc Ninh",
    "region": "bac",
    "customId": "nghe-giay-do-buoi"
  },
  {
    "name": "Sơn mài Hạ Thái & Cát Đằng",
    "province": "Hà Nội · Nam Định (nay thuộc Ninh Bình)",
    "region": "bac",
    "customId": "nghe-son-mai-ha-thai"
  },
  {
    "name": "Đan mây tre Phú Vinh",
    "province": "Hà Nội",
    "region": "bac",
    "customId": "nghe-dan-may-tre-phu-vinh"
  },
  {
    "name": "Gốm hoa lam Chu Đậu",
    "province": "Hải Dương (nay thuộc TP. Hải Phòng)",
    "region": "bac",
    "customId": "gom-chu-dau-hai-duong"
  },
  {
    "name": "Cốm Làng Vòng",
    "province": "Hà Nội",
    "region": "bac",
    "customId": "com-lang-vong-ha-noi"
  },
  {
    "name": "Tương Bần cổ truyền",
    "province": "Hưng Yên",
    "region": "bac",
    "customId": "nghe-lam-tuong-ban-hung-yen"
  },
  {
    "name": "Chạm bạc Đồng Xâm",
    "province": "Thái Bình (nay thuộc Hưng Yên)",
    "region": "bac",
    "customId": "nghe-cham-bac-dong-xam"
  },
  {
    "name": "Nhà gỗ ba gian & Nhà rường",
    "province": "Bắc – Trung Bộ",
    "region": "bac",
    "customId": "nha-go-ba-gian-nha-ruong"
  },
  {
    "name": "Nón lá bài thơ xứ Huế",
    "province": "TP. Huế",
    "region": "trung",
    "customId": "nghe-non-la-bai-tho-hue"
  },
  {
    "name": "Hương trầm Thủy Xuân",
    "province": "TP. Huế",
    "region": "trung",
    "customId": "lang-huong-thuy-xuan-hue"
  },
  {
    "name": "Làm muối cổ truyền Sa Huỳnh",
    "province": "Quảng Ngãi",
    "region": "trung",
    "customId": "nghe-lam-muoi-sa-huynh"
  },
  {
    "name": "Nón ngựa Phú Gia",
    "province": "Bình Định (nay thuộc Gia Lai)",
    "region": "trung",
    "customId": "nghe-non-ngua-phu-gia"
  },
  {
    "name": "Gốm Chăm Bàu Trúc (UNESCO)",
    "province": "Ninh Thuận (nay thuộc Khánh Hòa)",
    "region": "trung",
    "customId": "nghe-gom-bau-truc-cham"
  },
  {
    "name": "Nước mắm Phú Quốc & Phan Thiết",
    "province": "Phú Quốc (An Giang) · Phan Thiết (Lâm Đồng)",
    "region": "nam",
    "customId": "nghe-nuoc-mam-phu-quoc"
  },
  {
    "name": "Dệt chiếu cói Định Yên",
    "province": "Đồng Tháp",
    "region": "nam",
    "customId": "nghe-det-chieu-coi-dinh-yen"
  },
  {
    "name": "Đóng xuồng ghe Long Hậu",
    "province": "Đồng Tháp",
    "region": "nam",
    "customId": "nghe-dong-xuong-ghe-long-hau"
  },
  {
    "name": "Gói Bánh tét Trà Cuôn",
    "province": "Trà Vinh (nay thuộc Vĩnh Long)",
    "region": "nam",
    "customId": "nghe-banh-tet-tra-cuon"
  }
];

  const LUNAR_FESTIVALS_BY_MONTH = [
  {
    "month": 1,
    "date": "1–3/1 ÂL",
    "name": "Tết Nguyên Đán & Mừng tuổi đầu xuân",
    "province": "Toàn quốc",
    "region": "all",
    "customId": "tet-nguyen-dan"
  },
  {
    "month": 1,
    "date": "4–15/1 ÂL",
    "name": "Lễ hội Lồng Tồng (Xuống đồng Tày – Nùng)",
    "province": "Cao Bằng · Tuyên Quang · Thái Nguyên (gồm Bắc Kạn cũ)",
    "region": "bac",
    "customId": "le-hoi-long-tong-tay-nung"
  },
  {
    "month": 1,
    "date": "6/1 – hết tháng 3",
    "name": "Lễ hội Chùa Hương (Hương Sơn)",
    "province": "Hà Nội",
    "region": "bac",
    "customId": "le-hoi-chua-huong"
  },
  {
    "month": 1,
    "date": "10/1 – hết tháng 3",
    "name": "Lễ hội Xuân Yên Tử (Trúc Lâm)",
    "province": "Quảng Ninh",
    "region": "bac",
    "customId": "le-hoi-yen-tu-quang-ninh"
  },
  {
    "month": 1,
    "date": "14–15/1 ÂL",
    "name": "Lễ hội Đền Trần & Khai ấn đầu xuân",
    "province": "Ninh Bình (Nam Định cũ)",
    "region": "bac",
    "customId": "le-hoi-den-tran-khai-an"
  },
  {
    "month": 1,
    "date": "15/1 ÂL",
    "name": "Tết Nguyên Tiêu (Rằm tháng Giêng)",
    "province": "Toàn quốc",
    "region": "all",
    "customId": "tet-nguyen-tieu"
  },
  {
    "month": 1,
    "date": "Tháng Giêng",
    "name": "Lễ hội Gầu Tào của người Mông",
    "province": "Tuyên Quang (Hà Giang cũ) · Lào Cai (gồm Yên Bái cũ)",
    "region": "bac",
    "customId": "le-hoi-gau-tao-nguoi-mong"
  },
  {
    "month": 1,
    "date": "12–13/1 ÂL",
    "name": "Hội Lim & Hát Quan họ Bắc Ninh",
    "province": "Bắc Ninh (gồm Bắc Giang cũ)",
    "region": "bac",
    "customId": "quan-ho-bac-ninh"
  },
  {
    "month": 1,
    "date": "Đầu tháng Giêng ÂL",
    "name": "Hội Hát Xoan cửa đình Phú Thọ",
    "province": "Phú Thọ · Bắc Bộ",
    "region": "bac",
    "customId": "hat-xoan-phu-tho"
  },
  {
    "month": 2,
    "date": "Tháng 2 ÂL",
    "name": "Lễ hội Cầu Ngư & Hát Bả Trạo",
    "province": "Duyên hải Miền Trung",
    "region": "trung",
    "customId": "le-hoi-cau-ngu-ca-ong"
  },
  {
    "month": 2,
    "date": "Tháng 2 ÂL",
    "name": "Lễ cúng Bến nước người Ê Đê",
    "province": "Đắk Lắk (Tây Nguyên)",
    "region": "trung",
    "customId": "le-cung-ben-nuoc-e-de"
  },
  {
    "month": 2,
    "date": "Tháng 3 DL (~Tháng 2 ÂL)",
    "name": "Lễ cúng sức khỏe voi & Hội Buôn Đôn",
    "province": "Đắk Lắk (Tây Nguyên)",
    "region": "trung",
    "customId": "le-hoi-dua-voi-buon-don"
  },
  {
    "month": 2,
    "date": "Tháng Giêng – Tháng Hai ÂL",
    "name": "Lễ hội Đình làng & Đấu vật xuân",
    "province": "Bắc Bộ (Hà Nội, Bắc Ninh, Ninh Bình…)",
    "region": "bac",
    "customId": "le-hoi-dinh-lang"
  },
  {
    "month": 3,
    "date": "18–20/3 ÂL",
    "name": "Lễ Khao lề thế lính Hoàng Sa",
    "province": "Lý Sơn (Quảng Ngãi)",
    "region": "trung",
    "customId": "le-khao-le-the-linh-hoang-sa"
  },
  {
    "month": 3,
    "date": "3/3 ÂL",
    "name": "Tết Hàn Thực (Bánh trôi – Bánh chay)",
    "province": "Bắc Bộ & Toàn quốc",
    "region": "all",
    "customId": "tet-han-thuc"
  },
  {
    "month": 3,
    "date": "3–8/3 ÂL",
    "name": "Lễ hội Phủ Dầy (Quốc Mẫu Liễu Hạnh)",
    "province": "Ninh Bình (Nam Định cũ)",
    "region": "bac",
    "customId": "le-hoi-phu-day-nam-dinh"
  },
  {
    "month": 3,
    "date": "10/3 ÂL",
    "name": "Giỗ Tổ Hùng Vương (Đền Hùng)",
    "province": "Phú Thọ & Toàn quốc",
    "region": "all",
    "customId": "tin-nguong-hung-vuong"
  },
  {
    "month": 3,
    "date": "Đầu tháng 3 ÂL",
    "name": "Tết Thanh Minh & Tục Tảo mộ",
    "province": "Toàn quốc",
    "region": "all",
    "customId": "tet-thanh-minh"
  },
  {
    "month": 3,
    "date": "27/3 ÂL",
    "name": "Lễ hội Chợ tình Khâu Vai",
    "province": "Tuyên Quang (Hà Giang cũ)",
    "region": "bac",
    "customId": "le-hoi-cho-tinh-khau-vai"
  },
  {
    "month": 3,
    "date": "Giữa tháng 4 DL",
    "name": "Tết Chôl Chnăm Thmây (Khmer)",
    "province": "Đồng bằng Sông Cửu Long",
    "region": "nam",
    "customId": "chol-chnam-thmay-khmer"
  },
  {
    "month": 4,
    "date": "6–12/4 ÂL",
    "name": "Hội Gióng đền Phù Đổng (UNESCO)",
    "province": "Hà Nội",
    "region": "bac",
    "customId": "le-hoi-giong-phu-dong"
  },
  {
    "month": 4,
    "date": "23–27/4 ÂL",
    "name": "Lễ hội Vía Bà Chúa Xứ núi Sam",
    "province": "Châu Đốc (An Giang)",
    "region": "nam",
    "customId": "le-hoi-ba-chua-xu-nui-sam"
  },
  {
    "month": 5,
    "date": "5/5 ÂL",
    "name": "Tết Đoan Ngọ (Giết sâu bọ)",
    "province": "Toàn quốc",
    "region": "all",
    "customId": "tet-doan-ngo"
  },
  {
    "month": 6,
    "date": "Tháng 6 ÂL",
    "name": "Tết Khu Cù Tê (Lễ hội mùa mưa Hà Nhì)",
    "province": "Lai Châu · Lào Cai",
    "region": "bac",
    "customId": "tet-khu-cu-te-ha-nhi"
  },
  {
    "month": 7,
    "date": "15/7 ÂL",
    "name": "Đại lễ Vu Lan báo hiếu & Rằm tháng Bảy",
    "province": "Toàn quốc",
    "region": "all",
    "customId": "le-vu-lan-ram-thang-bay"
  },
  {
    "month": 7,
    "date": "Tháng 7 ÂL",
    "name": "Lễ cầu siêu & Ẩm thực chay xứ Huế",
    "province": "Thừa Thiên Huế",
    "region": "trung",
    "customId": "ca-hue-song-huong"
  },
  {
    "month": 8,
    "date": "15/8 ÂL",
    "name": "Tết Trung Thu (Rước đèn & Trông trăng)",
    "province": "Toàn quốc",
    "region": "all",
    "customId": "tet-trung-thu"
  },
  {
    "month": 8,
    "date": "15–17/8 ÂL",
    "name": "Lễ hội Nghinh Ông Cần Giờ",
    "province": "TP. Hồ Chí Minh",
    "region": "nam",
    "customId": "le-hoi-nghinh-ong-can-gio"
  },
  {
    "month": 8,
    "date": "Tháng 8 ÂL",
    "name": "Hội Múa Lân – Sư – Rồng & Mùa Cốm Vòng",
    "province": "Hà Nội · TP.HCM",
    "region": "bac",
    "customId": "mua-lan-su-rong"
  },
  {
    "month": 9,
    "date": "Đầu tháng 7 Chăm (~tháng 9 ÂL)",
    "name": "Lễ hội Katê của người Chăm",
    "province": "Khánh Hòa (Ninh Thuận cũ) · Lâm Đồng (Bình Thuận cũ)",
    "region": "trung",
    "customId": "le-hoi-kate-nguoi-cham"
  },
  {
    "month": 9,
    "date": "Tháng 9 ÂL",
    "name": "Mùa Hò khoan Lệ Thủy & Đua thuyền Kiến Giang",
    "province": "Quảng Trị (Quảng Bình cũ)",
    "region": "trung",
    "customId": "ho-khoan-le-thuy"
  },
  {
    "month": 10,
    "date": "10/10 & 15/10 ÂL",
    "name": "Tết Hạ Nguyên & Lễ Cơm mới",
    "province": "Toàn quốc",
    "region": "all",
    "customId": "tet-ha-nguyen-com-moi"
  },
  {
    "month": 10,
    "date": "14–15/10 ÂL",
    "name": "Lễ hội Ok Om Bok (Cúng Trăng & Đua ghe Ngo)",
    "province": "Cần Thơ (Sóc Trăng cũ) · Vĩnh Long (Trà Vinh cũ)",
    "region": "nam",
    "customId": "le-hoi-ok-om-bok-khmer"
  },
  {
    "month": 10,
    "date": "Tháng 10 ÂL",
    "name": "Mùa Lễ hội Đua ghe Ngo Khmer Nam Bộ",
    "province": "Cần Thơ (Sóc Trăng cũ) · Cà Mau (Bạc Liêu cũ)",
    "region": "nam",
    "customId": "le-hoi-dua-ghe-ngo-khmer"
  },
  {
    "month": 11,
    "date": "Tháng 11 ÂL",
    "name": "Lễ Mừng lúa mới (Káp Ka) người Xơ Đăng",
    "province": "Quảng Ngãi (Kon Tum cũ) · Đà Nẵng (Quảng Nam cũ)",
    "region": "trung",
    "customId": "le-mung-lua-moi-xo-dang"
  },
  {
    "month": 11,
    "date": "Tháng 11–Chạp",
    "name": "Lễ Bỏ mả (Pơ thi) Gia Rai – Ba Na",
    "province": "Gia Lai · Quảng Ngãi (Kon Tum cũ)",
    "region": "trung",
    "customId": "le-bo-ma-po-thi-gia-rai-ba-na"
  },
  {
    "month": 12,
    "date": "Tháng 11 – Chạp ÂL",
    "name": "Lễ Cấp sắc của người Dao",
    "province": "Tuyên Quang (gồm Hà Giang cũ) · Quảng Ninh",
    "region": "bac",
    "customId": "le-cap-sac-nguoi-dao"
  },
  {
    "month": 12,
    "date": "15–25/12 ÂL",
    "name": "Lễ Tạ đất cuối năm & Chạp mộ",
    "province": "Toàn quốc",
    "region": "all",
    "customId": "le-ta-dat-cuoi-nam"
  },
  {
    "month": 12,
    "date": "23/12 ÂL",
    "name": "Lễ cúng Ông Công Ông Táo",
    "province": "Toàn quốc",
    "region": "all",
    "customId": "ong-cong-ong-tao"
  },
  {
    "month": 12,
    "date": "25–30/12 ÂL",
    "name": "Chợ Tết cổ truyền & Lễ cúng Giao thừa",
    "province": "Toàn quốc",
    "region": "all",
    "customId": "le-cung-giao-thua"
  }
];

  function detectCurrentLunarMonth() {
    try {
      if (typeof VNLunar !== 'undefined' && typeof VNLunar.convertSolar2Lunar === 'function') {
        const now = new Date();
        const l = VNLunar.convertSolar2Lunar(now.getDate(), now.getMonth() + 1, now.getFullYear(), 7);
        if (l && l.month >= 1 && l.month <= 12) return l.month;
      }
    } catch {}
    return 1;
  }
  const currentLunarMonthNow = detectCurrentLunarMonth();
  let atlasLayer = 'unesco'; // 'unesco' | 'festivals' | 'crafts'
  let atlasLunarMonth = currentLunarMonthNow;

  const LUNAR_MONTH_LABELS = ['Tháng Giêng','Tháng 2','Tháng 3','Tháng 4','Tháng 5','Tháng 6','Tháng 7','Tháng 8','Tháng 9','Tháng 10','Tháng 11','Tháng Chạp'];

  function renderHeritageAtlasPanel() {
    injectStyles();
    const anchor = document.getElementById('vn-map-province-panel');
    if (!anchor) return;
    let host = document.getElementById('heritage-atlas-v2-box');
    if (!host) {
      host = document.createElement('div');
      host.id = 'heritage-atlas-v2-box';
      host.className = 'mt-4 space-y-2.5';
      anchor.insertAdjacentElement('afterend', host);
    }

    const q = atlasQuery.trim().toLowerCase();
    const unescoItems = UNESCO_HERITAGE_VN.filter(u => {
      if (atlasRegFilter !== 'all' && u.region !== atlasRegFilter) return false;
      if (q && !(u.name.toLowerCase().includes(q) || u.province.toLowerCase().includes(q) || String(u.year).includes(q))) return false;
      return true;
    });
    const craftItems = CRAFT_VILLAGES_VN.filter(c => {
      if (atlasRegFilter !== 'all' && c.region !== atlasRegFilter) return false;
      if (q && !(c.name.toLowerCase().includes(q) || c.province.toLowerCase().includes(q))) return false;
      return true;
    });
    const festItems = LUNAR_FESTIVALS_BY_MONTH.filter(f => {
      if (atlasLunarMonth !== 0 && f.month !== atlasLunarMonth) return false;
      if (atlasRegFilter !== 'all' && f.region !== 'all' && f.region !== atlasRegFilter) return false;
      if (q && !(f.name.toLowerCase().includes(q) || f.province.toLowerCase().includes(q) || f.date.toLowerCase().includes(q))) return false;
      return true;
    });

    const layerTabs = [
      { id: 'unesco', label: `Di sản UNESCO (${UNESCO_HERITAGE_VN.length})` },
      { id: 'festivals', label: 'Hội theo Tháng Âm' },
      { id: 'crafts', label: `Làng nghề (${CRAFT_VILLAGES_VN.length})` }
    ];

    const headerTitle = atlasLayer === 'unesco'
      ? '18 Di sản Văn hóa Phi vật thể Việt Nam'
      : (atlasLayer === 'festivals'
        ? `Lễ hội ${atlasLunarMonth === 0 ? 'cả 12 tháng Âm lịch' : LUNAR_MONTH_LABELS[atlasLunarMonth - 1]}`
        : '21 Làng nghề Cổ truyền & Di sản Quốc gia');

    const countBadge = atlasLayer === 'unesco'
      ? `${unescoItems.length}/${UNESCO_HERITAGE_VN.length} di sản`
      : (atlasLayer === 'festivals'
        ? `${festItems.length} lễ hội`
        : `${craftItems.length}/${CRAFT_VILLAGES_VN.length} làng nghề`);

    const regFilterHtml = `
      <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        ${[
          { id: 'all', label: 'Cả nước' },
          { id: 'bac', label: 'Bắc Bộ' },
          { id: 'trung', label: 'Trung Bộ & Tây Nguyên' },
          { id: 'nam', label: 'Nam Bộ' }
        ].map(f => `
          <button type="button" data-atlas-reg="${f.id}" class="shrink-0 px-2.5 py-1 rounded-full text-[11.5px] font-semibold"
            style="background:${atlasRegFilter === f.id ? 'var(--ios-jade)' : 'var(--ios-fill)'}; color:${atlasRegFilter === f.id ? '#fff' : 'var(--ios-label)'};">${f.label}</button>
        `).join('')}
      </div>
    `;

    const monthPickerHtml = atlasLayer === 'festivals' ? `
      <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5" aria-label="Chọn tháng Âm lịch">
        <button type="button" data-atlas-month="0" class="shrink-0 px-2.5 py-1 rounded-full text-[11.5px] font-semibold"
          style="background:${atlasLunarMonth === 0 ? 'var(--ios-tint)' : 'var(--ios-fill)'}; color:${atlasLunarMonth === 0 ? '#fff' : 'var(--ios-label)'};">Cả năm (${LUNAR_FESTIVALS_BY_MONTH.length})</button>
        ${LUNAR_MONTH_LABELS.map((lbl, idx) => {
          const m = idx + 1;
          const isCur = m === currentLunarMonthNow;
          const active = atlasLunarMonth === m;
          return `
            <button type="button" data-atlas-month="${m}" class="shrink-0 px-2.5 py-1 rounded-full text-[11.5px] font-semibold"
              style="background:${active ? 'var(--ios-tint)' : 'var(--ios-fill)'}; color:${active ? '#fff' : 'var(--ios-label)'};">
              ${lbl}${isCur ? ' · Nay' : ''}
            </button>
          `;
        }).join('')}
      </div>
    ` : '';

    let gridHtml = '';
    if (atlasLayer === 'unesco') {
      gridHtml = unescoItems.map(u => `
        <button type="button" ${u.customId ? `data-atlas-open-custom="${esc(u.customId)}"` : `data-atlas-unesco-info="${esc(u.name)} — UNESCO ${u.year} (${esc(u.province)}): ${esc(u.summary || 'Di sản văn hóa phi vật thể cần bảo vệ khẩn cấp của UNESCO')}. Bài chuyên khảo riêng đang được biên soạn."` } class="text-left rounded-xl p-2.5 transition" style="background:var(--ios-fill-secondary); border:0.5px solid var(--ios-separator);">
          <div class="flex items-center justify-between gap-1 text-[11px] font-semibold">
            <span style="color:var(--ios-tint);">UNESCO ${u.year}</span>
            <span style="color:var(--ios-secondary);">${esc(u.province)}</span>
          </div>
          <div class="text-[12.5px] font-semibold mt-0.5 leading-snug" style="color:var(--ios-label);">${esc(u.name)}</div>
          ${!u.customId ? '<div class="text-[10.5px] mt-0.5" style="color:var(--ios-secondary);">Hồ sơ UNESCO mới ghi danh · Chạm xem tóm tắt</div>' : ''}
        </button>
      `).join('');
    } else if (atlasLayer === 'festivals') {
      gridHtml = festItems.map(f => `
        <button type="button" data-atlas-open-custom="${esc(f.customId)}" class="text-left rounded-xl p-2.5 transition" style="background:var(--ios-fill-secondary); border:0.5px solid var(--ios-separator);">
          <div class="flex items-center justify-between gap-1 text-[11px] font-semibold">
            <span style="color:var(--ios-tint);">${esc(f.date)}</span>
            <span style="color:var(--ios-secondary);">${esc(f.province)}</span>
          </div>
          <div class="text-[12.5px] font-semibold mt-0.5 leading-snug" style="color:var(--ios-label);">${esc(f.name)}</div>
        </button>
      `).join('');
    } else {
      gridHtml = craftItems.map(c => `
        <button type="button" data-atlas-open-custom="${esc(c.customId)}" class="text-left rounded-xl p-2.5 transition" style="background:var(--ios-fill-secondary); border:0.5px solid var(--ios-separator);">
          <div class="flex items-center justify-between gap-1 text-[11px] font-semibold">
            <span style="color:var(--ios-jade);">Làng nghề</span>
            <span style="color:var(--ios-secondary);">${esc(c.province)}</span>
          </div>
          <div class="text-[12.5px] font-semibold mt-0.5 leading-snug" style="color:var(--ios-label);">${esc(c.name)}</div>
        </button>
      `).join('');
    }

    host.innerHTML = `
      <div class="unesco-card space-y-2.5">
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <div class="text-[12px] font-semibold" style="color:var(--ios-jade);">Atlas Di sản · Lễ hội · Làng nghề</div>
            <h3 class="editorial-serif text-[17.5px] font-bold" style="color:var(--ios-label);">${esc(headerTitle)}</h3>
          </div>
          <span class="text-[11.5px] font-semibold px-2.5 py-0.5 rounded-full" style="background:rgba(13,110,85,0.1); color:var(--ios-jade);">${esc(countBadge)}</span>
        </div>

        <div class="grid grid-cols-3 gap-1 p-1 rounded-xl" style="background:var(--ios-fill);" role="tablist" aria-label="Chọn lớp Bản đồ Di sản">
          ${layerTabs.map(t => `
            <button type="button" data-atlas-layer="${t.id}" class="px-2 py-1.5 rounded-lg text-[11.5px] font-semibold transition truncate"
              style="background:${atlasLayer === t.id ? 'var(--ios-bg-elevated, var(--ios-card, #fff))' : 'transparent'}; color:${atlasLayer === t.id ? 'var(--ios-tint)' : 'var(--ios-secondary)'};">${esc(t.label)}</button>
          `).join('')}
        </div>

        ${monthPickerHtml}
        ${regFilterHtml}

        <input id="atlas-unesco-search" type="search" value="${esc(atlasQuery)}" placeholder="${atlasLayer === 'festivals' ? 'Tìm tên lễ hội, tỉnh thành, ngày Âm lịch...' : 'Lọc theo tên di sản, làng nghề, tỉnh thành...'}" class="w-full px-3 py-1.5 rounded-xl text-[12.5px]" style="background:var(--ios-fill); color:var(--ios-label); border:0.5px solid var(--ios-separator);" />

        ${gridHtml ? `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${gridHtml}</div>` : `
          <div class="p-3 rounded-xl text-center text-[12.5px]" style="background:var(--ios-fill-secondary); color:var(--ios-secondary);">
            Chưa có mục phù hợp bộ lọc hiện tại. Thử chuyển sang “Cả nước” hoặc tháng khác.
          </div>
        `}
      </div>
    `;

    const inp = document.getElementById('atlas-unesco-search');
    if (inp) {
      inp.addEventListener('input', () => {
        atlasQuery = inp.value;
        renderHeritageAtlasPanel();
        const fresh = document.getElementById('atlas-unesco-search');
        if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
      });
    }
  }

  // Theo dõi khi chuyển sang tab Bản đồ để gắn Bản đồ Di sản 2.0
  const mapObserver = new MutationObserver(() => {
    if (document.getElementById('vn-map-province-panel') && !document.getElementById('heritage-atlas-v2-box')) {
      renderHeritageAtlasPanel();
    }
  });
  mapObserver.observe(document.body, { childList: true, subtree: true });
  new MutationObserver(() => { const bd = document.getElementById('solar-terms-backdrop'); if (bd && bd.classList.contains('open')) renderSolarTermsModal(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

  window.openSolarTermsModal = openSolarTermsModal;
  window.closeSolarTermsModal = closeSolarTermsModal;
  window.exportSolarTermsPng = exportSolarTermsPng;
  window.NEPVIET_SOLAR_TERMS = { SOLAR_TERMS_24, UNESCO_HERITAGE_VN, CRAFT_VILLAGES_VN, LUNAR_FESTIVALS_BY_MONTH, liveInfo };

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-solar-terms]')) {
      e.preventDefault();
      openSolarTermsModal();
      return;
    }
    const selBtn = e.target.closest('[data-st-select]');
    if (selBtn) {
      activeTermId = selBtn.getAttribute('data-st-select') || liveInfo.current.id;
      renderSolarTermsModal();
      return;
    }
    const seasBtn = e.target.closest('[data-st-season]');
    if (seasBtn) {
      activeSeasonFilter = seasBtn.getAttribute('data-st-season') || 'all';
      renderSolarTermsModal();
      return;
    }
    if (e.target.closest('[data-st-export-png]')) {
      exportSolarTermsPng();
      return;
    }
    const openCust = e.target.closest('[data-st-open-custom]');
    if (openCust && typeof openCustom === 'function') {
      const cid = openCust.getAttribute('data-st-open-custom');
      closeSolarTermsModal();
      openCustom(cid);
      return;
    }
    const layerBtn = e.target.closest('[data-atlas-layer]');
    if (layerBtn) {
      atlasLayer = layerBtn.getAttribute('data-atlas-layer') || 'unesco';
      atlasQuery = '';
      renderHeritageAtlasPanel();
      return;
    }
    const monthBtn = e.target.closest('[data-atlas-month]');
    if (monthBtn) {
      atlasLunarMonth = parseInt(monthBtn.getAttribute('data-atlas-month') || '0', 10) || 0;
      renderHeritageAtlasPanel();
      return;
    }
    const regBtn = e.target.closest('[data-atlas-reg]');
    if (regBtn) {
      atlasRegFilter = regBtn.getAttribute('data-atlas-reg') || 'all';
      renderHeritageAtlasPanel();
      return;
    }
    const unescoBtn = e.target.closest('[data-atlas-open-custom]');
    if (unescoBtn && typeof openCustom === 'function') {
      const cid = unescoBtn.getAttribute('data-atlas-open-custom');
      if (typeof CUSTOMS !== 'undefined' && CUSTOMS.some(c => c.id === cid)) {
        openCustom(cid);
      } else if (typeof showToast === 'function') {
        showToast('Đang mở hồ sơ Di sản UNESCO');
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    const bd = document.getElementById('solar-terms-backdrop');
    if (e.key === 'Escape' && bd && bd.classList.contains('open')) {
      closeSolarTermsModal();
    }
  });
})();
