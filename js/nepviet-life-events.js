/* === ĐỢT AN (v13.5.0): TRỢ LÝ SỰ KIỆN VÒNG ĐỜI TRỌN GÓI (8 NGHI LỄ TRỌNG ĐẠI · 3 MIỀN) === */
(function () {
  'use strict';

  const STORAGE_KEY = 'nepviet_life_events_v1';

  const REGIONS = [
    { id: 'bac', label: 'Miền Bắc' },
    { id: 'trung', label: 'Miền Trung' },
    { id: 'nam', label: 'Miền Nam' }
  ];

  const DEFAULT_STAGES = ['Trước 30 ngày', 'Trước 7 ngày', 'Trước 1 ngày', 'Ngày chính lễ'];

  const LIFE_EVENTS = [
    {
      id: 'cuoi-hoi',
      title: 'Cưới hỏi Truyền thống',
      subtitle: 'Dạm ngõ · Ăn hỏi · Đón dâu · Lại mặt',
      prayerId: 'cuoi-hoi-truyen-thong',
      feastId: 'cuoi-hoi',
      regionNotes: {
        bac: 'Miền Bắc chuộng số tráp lễ lẻ (5, 7, 9 tráp), lễ vật bên trong chẵn đôi; cô dâu chú rể làm lễ lại mặt sau 1–3 ngày.',
        trung: 'Miền Trung có thêm cặp nến tơ hồng (đèn cầy long phụng) và bánh phu thê Huế; nghi thức gọn trang trọng, coi trọng lời thưa của trưởng tộc.',
        nam: 'Miền Nam chuộng số mâm quả chẵn (6, 8 mâm), có cặp đèn cầy lớn lên đèn bàn thờ gia tiên và phong tục trao nữ trang ngay trong lễ gia tiên.'
      },
      tasks: [
        { id: 'c1', stage: 'Trước 30 ngày', text: 'Hai bên gia đình gặp mặt Dạm ngõ, thống nhất ngày giờ Ăn hỏi & Cưới', owner: 'Song thân 2 họ', cost: 2000000 },
        { id: 'c2', stage: 'Trước 30 ngày', text: 'Lên danh sách khách mời, đặt tiệc cỗ & rạp/hoa trang trí gia tiên', owner: 'Cô dâu · Chú rể', cost: 15000000 },
        { id: 'c3', stage: 'Trước 7 ngày', text: 'Đặt mâm tráp ăn hỏi (trầu cau, trà rượu, bánh cốm/phu thê, lợn quay/xôi gấc)', owner: 'Nhà trai', cost: 8500000 },
        { id: 'c4', stage: 'Trước 7 ngày', text: 'Chuẩn bị đội bê tráp, áo dài truyền thống & phân công trưởng đoàn phát biểu', owner: 'Hai gia đình', cost: 3000000 },
        { id: 'c5', stage: 'Trước 1 ngày', text: 'Bao sái bàn thờ gia tiên, cắm hoa tươi, bày mâm ngũ quả & chữ Song Hỷ', owner: 'Nhà gái · Nhà trai', cost: 1500000 },
        { id: 'c6', stage: 'Ngày chính lễ', text: 'Thực hiện lễ Gia tiên, dâng hương bái tổ, trao lễ vật & đón dâu đúng giờ Hoàng đạo', owner: 'Toàn gia đình', cost: 2000000 }
      ]
    },
    {
      id: 'day-thang',
      title: 'Đầy tháng & Thôi nôi',
      subtitle: 'Tạ ơn 12 Bà Mụ · Đức Ông · Bốc đồ nghề',
      prayerId: 'sinh-con-day-thang-thoi-noi',
      feastId: 'day-thang-thoi-noi',
      regionNotes: {
        bac: 'Miền Bắc tính ngày cúng theo lệ “gái lùi hai, trai lùi một” Âm lịch; cúng xôi gấc, chè hoa cau/đậu xanh và gà trống luộc cánh tiên.',
        trung: 'Miền Trung cúng 12 phần xôi đậu xanh, chè đậu ván/trôi nước, bánh hỏi thịt quay và 13 miếng trầu cau têm cẩn thận.',
        nam: 'Miền Nam phân biệt chè trôi nước (bé gái) và chè đậu trắng (bé trai), có thêm 12 đôi hài xanh giấy và nghi thức “bắt miếng” chúc bé mau ăn chóng lớn.'
      },
      tasks: [
        { id: 'd1', stage: 'Trước 7 ngày', text: 'Tính chuẩn ngày Đầy tháng/Thôi nôi theo Âm lịch & mời ông bà nội ngoại', owner: 'Bố mẹ bé', cost: 0 },
        { id: 'd2', stage: 'Trước 7 ngày', text: 'Đặt 12 phần xôi nhỏ + 1 đĩa lớn, 12 chén chè nhỏ + 1 tô lớn & gà luộc', owner: 'Mẹ · Bà nội/ngoại', cost: 1800000 },
        { id: 'd3', stage: 'Trước 1 ngày', text: 'Mua hoa cát tường/đồng tiền, ngũ quả, 13 miếng trầu cau têm cánh phượng', owner: 'Bố bé', cost: 650000 },
        { id: 'd4', stage: 'Trước 1 ngày', text: 'Chuẩn bị mâm đồ vật bốc chọn nghề (bút, sách, gương, xôi, máy tính… nếu Thôi nôi)', owner: 'Bố mẹ bé', cost: 300000 },
        { id: 'd5', stage: 'Ngày chính lễ', text: 'Bày bàn cúng 12 Bà Mụ (phía trên) & bàn Đức Ông (phía dưới), đọc văn khấn tạ ơn', owner: 'Trưởng bối / Bố', cost: 500000 },
        { id: 'd6', stage: 'Ngày chính lễ', text: 'Làm lễ khai hoa (“bắt miếng”), bốc đồ thôi nôi & mời họ hàng dùng tiệc mừng bé', owner: 'Cả gia đình', cost: 3500000 }
      ]
    },
    {
      id: 'tan-gia',
      title: 'Nhập trạch & Tân gia',
      subtitle: 'Khai bếp · An vị bát hương · Đãi tiệc nhà mới',
      prayerId: 'dong-tho-nhap-trach',
      feastId: 'tan-gia',
      regionNotes: {
        bac: 'Miền Bắc coi trọng lễ rước bát hương, mang chiếu mới, bếp lửa/ấm nước đun sôi và hũ gạo – muối – nước vào nhà đầu tiên.',
        trung: 'Miền Trung chuẩn bị bộ Tam sên kính Thổ Thần, heo quay bánh hỏi, xôi gấc và mở hết cửa sổ đèn điện tạo sinh khí.',
        nam: 'Miền Nam cúng Thổ Địa – Tài Thần trước sân/phòng khách với heo quay, bộ Tam sên, chè trôi nước và trái cây ngũ quả tươi.'
      },
      tasks: [
        { id: 't1', stage: 'Trước 30 ngày', text: 'Chọn ngày giờ tốt Nhập trạch hợp tuổi gia chủ & hoàn thiện vệ sinh nhà mới', owner: 'Gia chủ', cost: 1000000 },
        { id: 't2', stage: 'Trước 7 ngày', text: 'Sắm bộ đồ thờ mới, hũ gạo – muối – nước, chổi mới & ấm đun nước khai bếp', owner: 'Vợ chồng gia chủ', cost: 2500000 },
        { id: 't3', stage: 'Trước 1 ngày', text: 'Chuẩn bị lễ vật Tam sên (thịt luộc, tôm, trứng), gà luộc, xôi gấc, ngũ quả, hoa tươi', owner: 'Vợ gia chủ', cost: 1600000 },
        { id: 't4', stage: 'Ngày chính lễ', text: 'Gia chủ cầm bát hương/bài vị bước vào đầu tiên, người nhà mang gạo muối và chiếu vào sau', owner: 'Cả gia đình', cost: 0 },
        { id: 't5', stage: 'Ngày chính lễ', text: 'Đun sôi ấm nước pha trà dâng Thổ Công – Gia tiên, đọc văn khấn Nhập trạch', owner: 'Gia chủ', cost: 300000 },
        { id: 't6', stage: 'Ngày chính lễ', text: 'Tổ chức bữa cơm tân gia ấm cúng đón người thân, bạn bè xông nhà mừng gia chủ', owner: 'Cả gia đình', cost: 4500000 }
      ]
    },
    {
      id: 'gio-chap',
      title: 'Giỗ chạp Gia tiên',
      subtitle: 'Tiên thường · Chính kỵ · Gắn kết dòng tộc',
      prayerId: 'tho-cung-to-tien',
      feastId: 'gio-to-gia-tien',
      regionNotes: {
        bac: 'Miền Bắc thường làm lễ Tiên thường (cúng cáo yết trước 1 ngày) rồi ngày hôm sau làm Chính kỵ; mâm cỗ đầy đủ xôi, gà, canh măng, nem rán.',
        trung: 'Miền Trung giữ lệ mời đầy đủ nội ngoại, mâm cúng có cơm trắng, canh, món người quá cố thích khi sinh thời và bánh ít lá gai.',
        nam: 'Miền Nam làm đám giỗ rất đông vui ấm áp (thường nhóm họ từ chiều hôm trước gọi là Tiên thường), có thịt kho hột vịt, cà ri gà, gỏi ngó sen.'
      },
      tasks: [
        { id: 'g1', stage: 'Trước 7 ngày', text: 'Thông báo ngày Giỗ Âm lịch cho anh chị em, con cháu nội ngoại & ước lượng số mâm', owner: 'Trưởng nam / Chủ nhà', cost: 0 },
        { id: 'g2', stage: 'Trước 7 ngày', text: 'Chốt thực đơn (kèm 1–2 món người quá cố thích lúc sinh thời) & phân công đi chợ', owner: 'Các cô · Chị em dâu', cost: 0 },
        { id: 'g3', stage: 'Trước 1 ngày', text: 'Lau dọn bàn thờ, đánh bóng lư đồng, mua hoa huệ/cúc vàng, trái cây & đi chợ chính', owner: 'Cả gia đình', cost: 2800000 },
        { id: 'g4', stage: 'Trước 1 ngày', text: 'Làm lễ Tiên thường (chiều trước ngày giỗ) kính cáo Thổ Công và mời hương linh về', owner: 'Gia chủ', cost: 400000 },
        { id: 'g5', stage: 'Ngày chính lễ', text: 'Nấu cỗ Chính kỵ, bày mâm cơm cúng đủ bát đũa, rượu trà, muối trắng & đọc văn khấn', owner: 'Gia chủ & con cháu', cost: 1200000 },
        { id: 'g6', stage: 'Ngày chính lễ', text: 'Con cháu thụ lộc sum họp, gửi phần lộc giỗ mang về cho người già/ở xa không kịp dự', owner: 'Toàn dòng tộc', cost: 300000 }
      ]
    },
    {
      id: 'mung-tho',
      title: 'Lễ Mừng thọ & Lên lão',
      subtitle: 'Cáo Gia tiên · Dâng trà chúc thọ · Sum vầy tứ đại đồng đường',
      prayerId: 'cung-gia-tien-mung-tho',
      feastId: 'le-mung-tho',
      regionNotes: {
        bac: 'Miền Bắc thường tổ chức lễ lên lão vào đầu xuân (Mùng 4–Mùng 6 hoặc Rằm tháng Giêng) với áo gấm đỏ/vàng, trướng chúc thọ và lễ yết đình làng.',
        trung: 'Miền Trung coi trọng nghi lễ dâng trà sen, bánh đào tiên và lời chúc kính lão trang trọng trước bàn thờ gia tiên trong không khí ấm cúng họ hàng.',
        nam: 'Miền Nam thường tổ chức tiệc mừng thọ đại gia đình ngay dịp Tết hoặc đúng ngày sinh nhật, con cháu tặng bao lì xì đỏ, chụp ảnh gia đình nhiều thế hệ.'
      },
      tasks: [
        { id: 'm1', stage: 'Trước 30 ngày', text: 'Chọn ngày tốt đầu xuân hoặc đúng ngày sinh của ông bà, thống nhất quy mô tiệc gia đình', owner: 'Con trưởng · Các con', cost: 0 },
        { id: 'm2', stage: 'Trước 30 ngày', text: 'May/mua áo dài gấm mừng thọ (đỏ 70–80 tuổi, vàng 90 tuổi) & đặt chữ Thọ thư pháp', owner: 'Các con cháu', cost: 2500000 },
        { id: 'm3', stage: 'Trước 7 ngày', text: 'Đặt tiệc cỗ, bánh đào trường thọ và mời đầy đủ thông gia, họ hàng nội ngoại', owner: 'Con dâu · Con rể', cost: 6000000 },
        { id: 'm4', stage: 'Trước 1 ngày', text: 'Trang trí phòng khách chữ Thọ, cắm hoa tươi, chuẩn bị ấm trà sen & bao lì xì mừng thọ', owner: 'Cháu nội ngoại', cost: 1200000 },
        { id: 'm5', stage: 'Ngày chính lễ', text: 'Làm lễ Cáo Gia tiên buổi sáng, đọc văn khấn tri ân tổ tiên và cầu phúc thọ khang ninh', owner: 'Con trưởng', cost: 500000 },
        { id: 'm6', stage: 'Ngày chính lễ', text: 'Con cháu lần lượt dâng trà chúc thọ, chụp ảnh lưu niệm đại gia đình & dùng bữa sum vầy', owner: 'Toàn gia đình', cost: 800000 }
      ]
    },
    {
      id: 'tang-le',
      title: 'Tang lễ Nhân văn & Tinh giản',
      subtitle: 'Trang nghiêm · Tiết kiệm · Đúng hiếu đạo hiện đại',
      prayerId: 'cung-mo-cua-ma-ba-ngay',
      feastId: 'chay-ram',
      stages: ['Khi hữu sự & Khâm liệm', 'Phúng viếng & Truy điệu', 'An táng / Hỏa táng', 'Mở cửa mả & 49 ngày'],
      regionNotes: {
        bac: 'Miền Bắc coi trọng lễ cáo phó trang trọng, lễ phát tang – phúng viếng gọn trong 1–2 ngày; xu hướng hiện đại ưu tiên hỏa táng văn minh, giảm rải vàng mã.',
        trung: 'Miền Trung giữ lễ cầu siêu thanh tịnh, nhạc lễ vừa phải; con cháu túc trực bên linh cữu, đãi khách phúng viếng trà nước giản dị.',
        nam: 'Miền Nam gia đình thường mời Chư Tăng tụng kinh cầu siêu ấm áp, giữ không gian sạch sẽ yên tĩnh, chú trọng nghĩa tình láng giềng đến chia buồn.'
      },
      tasks: [
        { id: 'tl1', stage: 'Khi hữu sự & Khâm liệm', text: 'Thành lập Ban tang lễ gia đình, làm thủ tục giấy báo tử & chọn nhà tang lễ/hỏa táng', owner: 'Trưởng nam · Người đại diện', cost: 3000000 },
        { id: 'tl2', stage: 'Khi hữu sự & Khâm liệm', text: 'Chuẩn bị di ảnh, bàn thờ vong thanh tịnh, tang phục gọn gàng & cáo phó gửi họ hàng', owner: 'Các con cháu', cost: 4500000 },
        { id: 'tl3', stage: 'Phúng viếng & Truy điệu', text: 'Tổ chức lễ phát tang, đón tiếp khách phúng viếng trang nghiêm, ghi sổ tang chu đáo', owner: 'Gia quyến · Ban tang lễ', cost: 6000000 },
        { id: 'tl4', stage: 'Phúng viếng & Truy điệu', text: 'Chuẩn bị điếu văn tri ân cuộc đời người quá cố ngắn gọn, xúc động trước giờ di quan', owner: 'Đại diện gia tộc', cost: 500000 },
        { id: 'tl5', stage: 'An táng / Hỏa táng', text: 'Thực hiện lễ di quan, an táng hoặc hỏa táng văn minh (hạn chế rải vàng mã ra đường)', owner: 'Toàn gia quyến', cost: 18000000 },
        { id: 'tl6', stage: 'Mở cửa mả & 49 ngày', text: 'Làm lễ Mở cửa mả (3 ngày) và lễ Chung thất (49 ngày) bằng mâm cơm chay thanh tịnh', owner: 'Gia đình', cost: 2500000 }
      ]
    },
    {
      id: 'dong-tho-cat-noc',
      title: 'Động thổ & Cất nóc',
      subtitle: 'Khởi công chạm đất · Thượng lương · Bình an công trình',
      prayerId: 'cung-dong-tho-khoi-cong',
      feastId: 'tan-gia',
      regionNotes: {
        bac: 'Miền Bắc coi trọng lễ Động thổ chạm cuốc và lễ Cất nóc (Thượng lương) khi đổ mái; lễ vật gồm xôi gấc, gà trống luộc, bộ Tam sên và trầu cau.',
        trung: 'Miền Trung chuẩn bị mâm cúng ngoài trời quay về hướng tốt, chú trọng lễ tạ Thổ Công và đãi bữa cơm thân mật cảm ơn anh em thợ xây.',
        nam: 'Miền Nam lễ khởi công và đổ sàn mái thường cúng heo quay hoặc gà luộc, bộ Tam sên, hoa cúc vàng, trái cây ngũ quả và lì xì lấy lộc cho đội thợ.'
      },
      tasks: [
        { id: 'dt1', stage: 'Trước 30 ngày', text: 'Hoàn tất giấy phép xây dựng, bản vẽ thiết kế & thống nhất tiến độ với nhà thầu', owner: 'Gia chủ', cost: 5000000 },
        { id: 'dt2', stage: 'Trước 7 ngày', text: 'Chọn ngày giờ đẹp Động thổ (và dự kiến ngày Cất nóc), dọn dẹp sạch mặt bằng khu đất', owner: 'Gia chủ · Thầu xây dựng', cost: 1000000 },
        { id: 'dt3', stage: 'Trước 1 ngày', text: 'Mua lễ vật Động thổ (Tam sên, gà luộc, xôi gấc, ngũ quả, hoa cúc, gạo muối, cuốc mới)', owner: 'Vợ chồng gia chủ', cost: 1800000 },
        { id: 'dt4', stage: 'Ngày chính lễ', text: 'Bày mâm cúng giữa khu đất, đọc văn khấn Động thổ & cuốc 3–5 nhát tượng trưng khởi công', owner: 'Gia chủ', cost: 500000 },
        { id: 'dt5', stage: 'Ngày chính lễ', text: 'Lì xì khai công cho anh em thợ xây, nhắc nhở an toàn lao động & mời trà nước thân mật', owner: 'Gia chủ', cost: 1500000 },
        { id: 'dt6', stage: 'Ngày chính lễ', text: 'Khi xong phần thô: tổ chức lễ Thượng lương (Cất nóc) tạ ơn Thổ Địa & đội thợ thi công', owner: 'Gia chủ · Đội thợ', cost: 3500000 }
      ]
    },
    {
      id: 'tet-tron-goi',
      title: 'Tết Nguyên Đán trọn gói',
      subtitle: '23 tháng Chạp · Tất niên · Giao thừa · Hóa vàng Khai hạ',
      prayerId: 'cung-tat-nien-chieu-30',
      feastId: 'tat-nien',
      stages: ['23 – 28 tháng Chạp', '29 – 30 Tết & Giao thừa', 'Mùng 1 – Mùng 3 Tết', 'Mùng 4 – Mùng 7 (Hóa vàng · Khai hạ)'],
      regionNotes: {
        bac: 'Miền Bắc có hoa đào, bánh chưng vuông, canh bóng măng miến, thịt đông, dưa hành; coi trọng cúng Giao thừa ngoài trời – trong nhà và đi chúc Tết nội ngoại.',
        trung: 'Miền Trung có bánh tét, dưa món củ kiệu, thịt ngâm nước mắm, nem chua tré; mâm cúng Tết chia nhỏ nhiều đĩa trang trọng dâng lên bàn thờ tổ tiên.',
        nam: 'Miền Nam có hoa mai vàng, mâm ngũ quả “Cầu – Dừa – Đủ – Xoài – Sung”, nồi thịt kho hột vịt nước dừa và canh khổ qua nhồi thịt mong năm mới mọi khổ cực qua đi.'
      },
      tasks: [
        { id: 'tt1', stage: '23 – 28 tháng Chạp', text: 'Cúng tiễn Ông Công Ông Táo (23 Chạp), thả cá chép sạch & không thả túi nilon xuống sông', owner: 'Cả gia đình', cost: 800000 },
        { id: 'tt2', stage: '23 – 28 tháng Chạp', text: 'Đi Chạp mộ (tảo mộ cuối năm), dọn dẹp nhà cửa, bao sái bàn thờ & tỉa chân nhang', owner: 'Các thành viên', cost: 1200000 },
        { id: 'tt3', stage: '23 – 28 tháng Chạp', text: 'Sắm hoa đào/mai/quất, mâm ngũ quả, nguyên liệu gói bánh chưng/bánh tét & quà biếu nội ngoại', owner: 'Vợ chồng gia chủ', cost: 6500000 },
        { id: 'tt4', stage: '29 – 30 Tết & Giao thừa', text: 'Nấu mâm cơm Tất niên chiều 30 Tết rước ông bà tổ tiên về ăn Tết & quây quần bữa cơm cuối năm', owner: 'Toàn gia đình', cost: 2500000 },
        { id: 'tt5', stage: '29 – 30 Tết & Giao thừa', text: 'Cúng Giao thừa ngoài trời (tiễn Cựu niên – nghinh Tân niên) và cúng Giao thừa trong nhà đúng giờ Tý', owner: 'Gia chủ', cost: 1200000 },
        { id: 'tt6', stage: 'Mùng 1 – Mùng 3 Tết', text: 'Dâng lễ sáng Mùng 1, chúc Tết ông bà cha mẹ, mừng tuổi đầu năm (Mùng 1 cha, Mùng 2 mẹ, Mùng 3 thầy)', owner: 'Cả gia đình', cost: 5000000 },
        { id: 'tt7', stage: 'Mùng 4 – Mùng 7 (Hóa vàng · Khai hạ)', text: 'Làm lễ Hóa vàng tiễn Tổ tiên (Mùng 3–Mùng 5), thu gọn không gian thờ tự sạch sẽ', owner: 'Gia chủ', cost: 1000000 },
        { id: 'tt8', stage: 'Mùng 4 – Mùng 7 (Hóa vàng · Khai hạ)', text: 'Khai bút đầu xuân, khai trương mở hàng ngày đẹp & lễ Khai hạ (Mùng 7) khởi động năm mới', owner: 'Các thành viên', cost: 500000 }
      ]
    }
  ];

  let activeEventId = 'cuoi-hoi';
  let activeReg = 'bac';
  let savedState = { checks: {}, owners: {}, customTasks: {} };

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (raw && typeof raw === 'object') {
        savedState = {
          checks: raw.checks || {},
          owners: raw.owners || {},
          customTasks: raw.customTasks || {}
        };
      }
    } catch {}
  }
  loadState();

  function persistState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(savedState)); } catch {}
  }

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtVnd(n) {
    return (Number(n) || 0).toLocaleString('vi-VN') + 'đ';
  }

  function getActiveEvent() {
    return LIFE_EVENTS.find(e => e.id === activeEventId) || LIFE_EVENTS[0];
  }

  function getStagesForEvent(ev) {
    return Array.isArray(ev.stages) && ev.stages.length ? ev.stages : DEFAULT_STAGES;
  }

  function getAllTasksForEvent(ev) {
    const base = ev.tasks.map(t => ({
      ...t,
      owner: savedState.owners[t.id] || t.owner,
      custom: false
    }));
    const extras = (savedState.customTasks[ev.id] || []).map((t, i) => ({
      ...t,
      custom: true,
      customIdx: i
    }));
    return base.concat(extras);
  }

  function ensureModalDom() {
    if (document.getElementById('life-event-backdrop')) return;
    const div = document.createElement('div');
    div.id = 'life-event-backdrop';
    div.className = 'ios-sheet-backdrop';
    div.setAttribute('role', 'dialog');
    div.setAttribute('aria-modal', 'true');
    div.setAttribute('aria-labelledby', 'life-event-title');
    div.innerHTML = `
      <div class="ios-sheet w-full max-w-[780px] flex flex-col" style="max-height: 89dvh;">
        <div class="px-5 py-3.5 flex items-center justify-between gap-3 shrink-0" style="border-bottom: 0.5px solid var(--ios-separator);">
          <div class="min-w-0">
            <div class="text-[12px] font-medium" style="color:var(--ios-secondary);">8 nghi lễ trọng đại · Lộ trình &amp; dự trù 3 miền</div>
            <h2 id="life-event-title" class="editorial-serif text-[20px] font-semibold leading-tight truncate">Trợ lý Sự kiện Vòng đời</h2>
          </div>
          <button type="button" id="btn-close-life-events" class="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style="background: var(--ios-fill); color: var(--ios-label);" aria-label="Đóng Trợ lý Sự kiện Vòng đời">
            <i data-lucide="x" class="w-4 h-4"></i>
          </button>
        </div>
        <div id="life-event-body" class="scroll-area flex-1 px-5 py-4 space-y-3.5"></div>
      </div>
    `;
    document.body.appendChild(div);
    div.addEventListener('click', (e) => {
      if (e.target === div || e.target.closest('#btn-close-life-events')) closeLifeEventPlanner();
    });
  }

  function renderLifeEventModal() {
    ensureModalDom();
    const body = document.getElementById('life-event-body');
    if (!body) return;

    const ev = getActiveEvent();
    const stages = getStagesForEvent(ev);
    const allTasks = getAllTasksForEvent(ev);
    const doneTasks = allTasks.filter(t => !!savedState.checks[t.id]);
    const pct = allTasks.length ? Math.round((doneTasks.length / allTasks.length) * 100) : 0;
    const totalBudget = allTasks.reduce((s, t) => s + (Number(t.cost) || 0), 0);
    const spentBudget = doneTasks.reduce((s, t) => s + (Number(t.cost) || 0), 0);

    const groupedHtml = stages.map(st => {
      const list = allTasks.filter(t => t.stage === st);
      if (!list.length) return '';
      return `
        <div class="space-y-1.5">
          <div class="text-[12.5px] font-semibold px-1" style="color:var(--ios-jade);">${esc(st)}</div>
          <div class="rounded-2xl overflow-hidden" style="background:var(--ios-bg-elevated, var(--ios-card, #fff)); border:1px solid var(--ios-separator);">
          ${list.map((t, idx) => {
            const done = !!savedState.checks[t.id];
            return `
              <div class="px-3.5 py-2.5 flex items-start justify-between gap-2.5 transition" style="${idx > 0 ? 'border-top:0.5px solid var(--ios-separator);' : ''} opacity:${done ? 0.62 : 1};">
                <button type="button" data-le-toggle="${esc(t.id)}" class="flex items-start gap-2.5 text-left min-w-0 flex-1">
                  <span class="w-5 h-5 mt-0.5 rounded-md flex items-center justify-center shrink-0 text-[12px] font-bold"
                    style="border:1.5px solid ${done ? 'var(--ios-jade)' : 'var(--ios-separator)'}; background:${done ? 'var(--ios-jade)' : 'transparent'}; color:#fff;">
                    ${done ? '✓' : ''}
                  </span>
                  <div class="min-w-0">
                    <div class="text-[13.5px] font-medium leading-snug ${done ? 'line-through' : ''}" style="color:var(--ios-label);">${esc(t.text)}</div>
                    <div class="text-[11.5px] mt-0.5 flex items-center gap-2 flex-wrap" style="color:var(--ios-secondary);">
                      <span>Phụ trách: <strong style="color:var(--ios-label);">${esc(t.owner)}</strong></span>
                      ${t.cost > 0 ? `<span>· Dự trù ${fmtVnd(t.cost)}</span>` : ''}
                    </div>
                  </div>
                </button>
                ${t.custom ? `<button type="button" data-le-del="${t.customIdx}" class="px-1.5 py-0.5 rounded text-[11px] shrink-0" style="background:var(--ios-fill); color:var(--ios-secondary);" aria-label="Xóa đầu việc">×</button>` : ''}
              </div>
            `;
          }).join('')}
          </div>
        </div>
      `;
    }).join('');

    body.innerHTML = `
      <div class="flex items-center gap-4 overflow-x-auto no-scrollbar" style="border-bottom:1px solid var(--ios-separator);">
        ${LIFE_EVENTS.map(item => `
          <button type="button" data-le-event="${item.id}" class="shrink-0 pb-2 text-[13px] font-semibold transition"
            style="border-bottom:2px solid ${activeEventId === item.id ? 'var(--ios-tint)' : 'transparent'}; color:${activeEventId === item.id ? 'var(--ios-tint)' : 'var(--ios-secondary)'}; margin-bottom:-1px;">${esc(item.title)}</button>
        `).join('')}
      </div>

      <div class="flex items-center justify-between gap-2 flex-wrap">
        <div class="flex items-center gap-1 p-0.5 rounded-xl" style="background:var(--ios-fill);">
          ${REGIONS.map(r => `
            <button type="button" data-le-reg="${r.id}" class="px-2.5 py-1 rounded-lg text-[12px] font-semibold transition"
              style="background:${activeReg === r.id ? 'var(--ios-bg-elevated, var(--ios-card, #fff))' : 'transparent'}; color:${activeReg === r.id ? 'var(--ios-label)' : 'var(--ios-secondary)'};">${esc(r.label)}</button>
          `).join('')}
        </div>
        <button type="button" data-le-copy="1" class="px-2.5 py-1 rounded-lg text-[12px] font-medium" style="color:var(--ios-secondary); border:1px solid var(--ios-separator); background:transparent;">Sao chép kế hoạch</button>
      </div>

      <div class="rounded-2xl p-4 space-y-3" style="background:var(--ios-bg-elevated, var(--ios-card, #fff)); border:1px solid var(--ios-separator);">
        <div class="flex items-baseline justify-between gap-2 flex-wrap">
          <div>
            <h3 class="editorial-serif text-[20px] font-bold m-0" style="color:var(--ios-label);">${esc(ev.title)}</h3>
            <div class="text-[12px] mt-0.5" style="color:var(--ios-secondary);">${esc(ev.subtitle)}</div>
          </div>
          <div class="text-left sm:text-right">
            <div class="text-[12.5px] font-semibold" style="color:var(--ios-jade);">${doneTasks.length}/${allTasks.length} việc (${pct}%) · ${fmtVnd(spentBudget)} / ${fmtVnd(totalBudget)}</div>
          </div>
        </div>
        <div class="h-1.5 rounded-full overflow-hidden" style="background:var(--ios-fill);">
          <div style="height:100%; width:${pct}%; background:var(--ios-jade); transition:width .2s ease;"></div>
        </div>
        <div class="text-[12.5px] leading-relaxed py-0.5" style="border-left:2.5px solid var(--ios-tint); padding-left:12px; color:var(--ios-secondary);">
          <strong style="color:var(--ios-label);">Phong tục ${esc(REGIONS.find(r => r.id === activeReg)?.label)}: </strong>${esc(ev.regionNotes[activeReg] || ev.regionNotes.bac)}
        </div>
        <div class="flex items-center gap-2 flex-wrap pt-0.5">
          ${typeof window.setPrayerHubOpen === 'function' ? `<button type="button" data-le-open-prayer="${esc(ev.prayerId)}" class="px-3.5 py-1.5 rounded-xl text-[12px] font-semibold text-white" style="background:var(--ios-tint);">Mở Văn khấn chuẩn</button>` : ''}
          ${typeof window.openFeastPlanner === 'function' ? `<button type="button" data-le-open-feast="${esc(ev.feastId)}" class="px-3.5 py-1.5 rounded-xl text-[12px] font-semibold" style="background:var(--ios-fill); color:var(--ios-label);">Mở Mâm cỗ &amp; Đi chợ</button>` : ''}
        </div>
      </div>

      <div class="space-y-3">${groupedHtml}</div>

      <form id="le-add-task-form" class="rounded-2xl p-3 space-y-2" style="background:var(--ios-fill-secondary); border:0.5px solid var(--ios-separator);">
        <div class="text-[12px] font-semibold" style="color:var(--ios-secondary);">Thêm đầu việc riêng của gia đình</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <input id="le-inp-text" type="text" placeholder="Nội dung công việc (vd: Đặt hoa tươi bàn thờ)" class="px-3 py-1.5 rounded-xl text-[12.5px]" style="background:var(--ios-bg-elevated, #fff); color:var(--ios-label); border:0.5px solid var(--ios-separator);" />
          <div class="flex items-center gap-1.5">
            <select id="le-inp-stage" class="px-2 py-1.5 rounded-xl text-[12px] font-semibold" style="background:var(--ios-bg-elevated, #fff); color:var(--ios-label); border:0.5px solid var(--ios-separator);">
              ${stages.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join('')}
            </select>
            <input id="le-inp-owner" type="text" placeholder="Người phụ trách" class="flex-1 min-w-0 px-2.5 py-1.5 rounded-xl text-[12.5px]" style="background:var(--ios-bg-elevated, #fff); color:var(--ios-label); border:0.5px solid var(--ios-separator);" />
          </div>
        </div>
        <button type="submit" class="px-3.5 py-1.5 rounded-full text-[12px] font-semibold text-white" style="background:var(--ios-tint);">+ Thêm vào lộ trình</button>
      </form>
    `;

    const form = document.getElementById('le-add-task-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = (document.getElementById('le-inp-text')?.value || '').trim();
        const stage = document.getElementById('le-inp-stage')?.value || stages[0];
        const owner = (document.getElementById('le-inp-owner')?.value || '').trim() || 'Gia đình';
        if (!text) return;
        if (!savedState.customTasks[ev.id]) savedState.customTasks[ev.id] = [];
        savedState.customTasks[ev.id].push({ id: 'lec_' + Date.now(), stage, text, owner, cost: 0 });
        persistState();
        renderLifeEventModal();
      });
    }

    body.querySelectorAll('[data-le-event]').forEach(btn => {
      btn.addEventListener('click', () => { activeEventId = btn.dataset.leEvent; renderLifeEventModal(); });
    });
    body.querySelectorAll('[data-le-reg]').forEach(btn => {
      btn.addEventListener('click', () => { activeReg = btn.dataset.leReg; renderLifeEventModal(); });
    });
    body.querySelectorAll('[data-le-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tid = btn.dataset.leToggle;
        savedState.checks[tid] = !savedState.checks[tid];
        persistState();
        renderLifeEventModal();
      });
    });
    body.querySelectorAll('[data-le-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.leDel);
        if (Array.isArray(savedState.customTasks[ev.id])) {
          savedState.customTasks[ev.id].splice(idx, 1);
          persistState();
          renderLifeEventModal();
        }
      });
    });
    body.querySelectorAll('[data-le-open-prayer]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.leOpenPrayer;
        closeLifeEventPlanner();
        if (typeof window.setPrayerHubOpen === 'function') window.setPrayerHubOpen(true, pid);
      });
    });
    body.querySelectorAll('[data-le-open-feast]').forEach(btn => {
      btn.addEventListener('click', () => {
        const fid = btn.dataset.leOpenFeast;
        closeLifeEventPlanner();
        if (typeof window.openFeastPlanner === 'function') window.openFeastPlanner(fid);
      });
    });
    body.querySelectorAll('[data-le-copy]').forEach(btn => {
      btn.addEventListener('click', () => {
        const lines = [
          `KẾ HOẠCH ${ev.title.toUpperCase()} (${REGIONS.find(r => r.id === activeReg)?.label})`,
          `Tiến độ: ${doneTasks.length}/${allTasks.length} việc (${pct}%) | Dự trù: ${fmtVnd(totalBudget)}`,
          ''
        ];
        allTasks.forEach(t => {
          lines.push(`${savedState.checks[t.id] ? '[x]' : '[ ]'} [${t.stage}] ${t.text} — ${t.owner}${t.cost > 0 ? ' (' + fmtVnd(t.cost) + ')' : ''}`);
        });
        const textOut = lines.join('\n');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(textOut).then(() => {
            if (typeof window.showToast === 'function') window.showToast('Đã sao chép kế hoạch sự kiện.');
          }).catch(() => {});
        }
      });
    });

    if (typeof window.safeCreateIcons === 'function') window.safeCreateIcons();
  }

  function openLifeEventPlanner(eventId) {
    if (eventId && LIFE_EVENTS.some(e => e.id === eventId)) activeEventId = eventId;
    renderLifeEventModal();
    const bd = document.getElementById('life-event-backdrop');
    if (bd) bd.classList.add('open');
  }

  function closeLifeEventPlanner() {
    const bd = document.getElementById('life-event-backdrop');
    if (bd) bd.classList.remove('open');
  }

  window.openLifeEventPlanner = openLifeEventPlanner;
  window.closeLifeEventPlanner = closeLifeEventPlanner;
  window.NEPVIET_LIFE_EVENTS = LIFE_EVENTS;

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-life-events]');
    if (trigger) {
      e.preventDefault();
      openLifeEventPlanner(trigger.dataset.openLifeEvents || '');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const bd = document.getElementById('life-event-backdrop');
      if (bd && bd.classList.contains('open')) closeLifeEventPlanner();
    }
  });
})();
