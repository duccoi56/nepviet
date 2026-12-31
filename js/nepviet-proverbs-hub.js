/* ==========================================================================
   Nếp Việt v13.5.5 — Đợt AJ: Kho Ca dao Tục ngữ 2.0 & Mini-game Ghép câu
   - Mở rộng FOLK_PROVERBS từ 240 -> 360 câu (thêm 120 câu đặc sắc có giải nghĩa)
   - Chuẩn hóa 12 chủ đề, thể loại & vùng miền cho toàn bộ 360 câu
   - Thẻ "Mỗi ngày 1 câu tục ngữ" có xuất ảnh PNG 1080x1350 & lưu yêu thích
   - Mini-game "Ghép câu Ca dao" (Chơi đơn & Đấu trí Gia đình 2-4 người)
   ========================================================================== */
(function () {
  'use strict';

  const FAV_KEY = 'nepviet_fav_proverbs_v1';
  const PAGE_SIZE = 24;

  const PROVERB_THEMES = [
    { id: 'hieu-nghia', label: 'Hiếu nghĩa', color: '#9B2226' },
    { id: 'gia-dinh', label: 'Gia đình', color: '#B45309' },
    { id: 'doi-nhan', label: 'Đối nhân', color: '#0D6E55' },
    { id: 'hoc-hanh', label: 'Học hành', color: '#4338CA' },
    { id: 'lao-dong', label: 'Lao động', color: '#15803D' },
    { id: 'thoi-tiet', label: 'Thời tiết', color: '#0369A1' },
    { id: 'am-thuc', label: 'Ẩm thực', color: '#C2410C' },
    { id: 'tinh-yeu', label: 'Giao duyên', color: '#BE185D' },
    { id: 'le-tet', label: 'Lễ Tết', color: '#B91C1C' },
    { id: 'que-huong', label: 'Quê hương', color: '#0F766E' },
    { id: 'lang-nghe', label: 'Làng nghề', color: '#6D28D9' },
    { id: 'trao-phung', label: 'Kinh nghiệm', color: '#475569' }
  ];

  // 120 câu Ca dao - Tục ngữ chọn lọc bổ sung (10 câu x 12 chủ đề -> 240 + 120 = 360 câu)
  const EXTRA_PROVERBS_120 = [
  {
    "id": "cd-241",
    "theme": "hieu-nghia",
    "type": "Ca dao",
    "region": "Toàn quốc",
    "customId": "tho-cung-to-tien",
    "verse": "Chim có tổ, người có tông.",
    "meaning": "Khẳng định mỗi con người đều có cội nguồn dòng tộc, nhắc nhở giữ gìn đạo hiếu và lòng biết ơn tổ tiên."
  },
  {
    "id": "cd-242",
    "theme": "hieu-nghia",
    "type": "Ca dao",
    "region": "Toàn quốc",
    "customId": "le-vu-lan-ram-thang-bay",
    "verse": "Một lòng thờ mẹ kính cha,\nCho tròn chữ hiếu mới là đạo con.",
    "meaning": "Chữ hiếu là gốc rễ của đạo làm người; sự kính trọng và phụng dưỡng cha mẹ phải xuất phát từ tấm lòng chân thành."
  },
  {
    "id": "cd-243",
    "theme": "hieu-nghia",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "customId": "tho-cung-to-tien",
    "verse": "Uống nước nhớ nguồn,\nĂn quả nhớ kẻ trồng cây.",
    "meaning": "Lời răn dạy truyền thống về lòng biết ơn đối với tổ tiên và những người đi trước đã tạo dựng thành quả."
  },
  {
    "id": "cd-244",
    "theme": "hieu-nghia",
    "type": "Ca dao",
    "region": "Toàn quốc",
    "customId": "le-vu-lan-ram-thang-bay",
    "verse": "Đêm đêm con thắp đèn trời,\nCầu cho cha mẹ sống đời với con.",
    "meaning": "Tình cảm tha thiết, lòng hiếu thảo mộc mạc của người con luôn mong cha mẹ bình an, trường thọ."
  },
  {
    "id": "cd-245",
    "theme": "hieu-nghia",
    "type": "Ca dao",
    "region": "Bắc Bộ",
    "customId": "le-vu-lan-ram-thang-bay",
    "verse": "Chiều chiều ra đứng ngõ sau,\nTrông về quê mẹ ruột đau chín chiều.",
    "meaning": "Nỗi nhớ thương da diết của người con gái lấy chồng xa mỗi khi hướng lòng về cha mẹ và quê nhà."
  },
  {
    "id": "cd-246",
    "theme": "hieu-nghia",
    "type": "Ca dao",
    "region": "Toàn quốc",
    "customId": "tho-cung-to-tien",
    "verse": "Cây có cội mới trổ cành xanh ngọn,\nNước có nguồn mới bể rộng sông sâu.",
    "meaning": "Nhấn mạnh giá trị nền tảng của cội nguồn dòng tộc; có gốc rễ vững bền thì hậu thế mới hưng thịnh."
  },
  {
    "id": "cd-247",
    "theme": "hieu-nghia",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "customId": "tho-cung-to-tien",
    "verse": "Đói cho sạch, rách cho thơm,\nGiữ gìn gia đạo chớ sờn lòng son.",
    "meaning": "Lời răn về khí tiết và gia phong: dù hoàn cảnh khó khăn vẫn giữ trọn phẩm giá, thanh bạch để xứng với nếp nhà tổ tiên."
  },
  {
    "id": "cd-248",
    "theme": "hieu-nghia",
    "type": "Ca dao",
    "region": "Trung Bộ",
    "customId": "le-vu-lan-ram-thang-bay",
    "verse": "Mẹ già như chuối ba hương,\nNhư xôi nếp một, như đường mía lau.",
    "meaning": "Hình ảnh ví von ngọt ngào, trân quý sự dịu hiền, thơm thảo và ấm áp của người mẹ trong gia đình."
  },
  {
    "id": "cd-249",
    "theme": "hieu-nghia",
    "type": "Ca dao",
    "region": "Nam Bộ",
    "customId": "le-vu-lan-ram-thang-bay",
    "verse": "Còn cha gót đỏ như son,\nĐến khi cha mất gót con đen sì.",
    "meaning": "Nỗi lòng xót xa khi mất đi điểm tựa của đấng sinh thành, nhắc con cháu trân trọng và báo hiếu cha mẹ khi còn sống."
  },
  {
    "id": "cd-250",
    "theme": "hieu-nghia",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "customId": "tho-cung-to-tien",
    "verse": "Đói lòng ăn hạt chà là,\nĐể cơm nuôi mẹ, mẹ già yếu răng.",
    "meaning": "Đề cao tấm lòng nhường nhịn, chăm lo miếng ăn giấc ngủ cho cha mẹ khi tuổi cao sức yếu."
  },
  {
    "id": "cd-251",
    "theme": "gia-dinh",
    "type": "Ca dao",
    "region": "Toàn quốc",
    "customId": "cuoi-hoi-truyen-thong",
    "verse": "Của chồng công vợ,\nĐồng lòng dựng xây nên cửa nên nhà.",
    "meaning": "Tôn vinh sự chung sức đồng lòng của vợ chồng trong việc gây dựng kinh tế và giữ gìn hạnh phúc gia đình."
  },
  {
    "id": "cd-252",
    "theme": "gia-dinh",
    "type": "Ca dao",
    "region": "Toàn quốc",
    "verse": "Anh em như thể tay chân,\nRách lành đùm bọc, dở hay đỡ đần.",
    "meaning": "Khuyên anh chị em ruột thịt phải thương yêu, nâng đỡ nhau lúc hoạn nạn cũng như khi sung túc."
  },
  {
    "id": "cd-253",
    "theme": "gia-dinh",
    "type": "Ca dao",
    "region": "Toàn quốc",
    "verse": "Khôn ngoan đối đáp người ngoài,\nGà cùng một mẹ chớ hoài đá nhau.",
    "meaning": "Nhắc nhở người trong cùng một nhà, cùng cộng đồng không nên chia rẽ, hơn thua mà hãy đoàn kết."
  },
  {
    "id": "cd-254",
    "theme": "gia-dinh",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Chị ngã em nâng,\nMáu chảy ruột mềm.",
    "meaning": "Tình thân ruột thịt luôn gắn bó mật thiết; khi một người gặp trắc trở, người thân sẽ lập tức chở che."
  },
  {
    "id": "cd-255",
    "theme": "gia-dinh",
    "type": "Ca dao",
    "region": "Bắc Bộ",
    "customId": "cuoi-hoi-truyen-thong",
    "verse": "Râu tôm nấu với ruột bầu,\nChồng chan vợ húp gật đầu khen ngon.",
    "meaning": "Hạnh phúc gia đình không nằm ở mâm cao cỗ đầy mà ở sự hòa thuận, trân trọng nhau trong bữa cơm giản dị."
  },
  {
    "id": "cd-256",
    "theme": "gia-dinh",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Chồng giận thì vợ bớt lời,\nCơm sôi nhỏ lửa một đời không khê.",
    "meaning": "Bí quyết giữ lửa hôn nhân: biết nhường nhịn, hạ giọng đúng lúc để tránh xung đột leo thang."
  },
  {
    "id": "cd-257",
    "theme": "gia-dinh",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Chị ngã em nâng, anh em thuận hòa.",
    "meaning": "Đề cao tình ruột thịt đùm bọc, nâng đỡ nhau vượt qua hoạn nạn trong gia đình Việt."
  },
  {
    "id": "cd-258",
    "theme": "gia-dinh",
    "type": "Ca dao",
    "region": "Nam Bộ",
    "verse": "Tay bưng chén muối đĩa gừng,\nGừng cay muối mặn xin đừng quên nhau.",
    "meaning": "Lời nhắn nhủ thủy chung son sắt giữa vợ chồng, cùng nhau đi qua những ngày gian khó."
  },
  {
    "id": "cd-259",
    "theme": "gia-dinh",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Một giọt máu đào,\nHơn ao nước lã.",
    "meaning": "Đề cao tình nghĩa huyết thống bền chặt trong gia tộc so với những mối quan hệ xã giao thoáng qua."
  },
  {
    "id": "cd-260",
    "theme": "gia-dinh",
    "type": "Ca dao",
    "region": "Trung Bộ",
    "verse": "Khéo ăn thì no,\nKhéo co thì ấm.",
    "meaning": "Khuyên nếp sống vun vén, biết liệu cơm gắp mắm và tiết kiệm hợp lý để giữ gia đình luôn đủ đầy, bình an."
  },
  {
    "id": "cd-261",
    "theme": "doi-nhan",
    "type": "Ca dao",
    "region": "Toàn quốc",
    "verse": "Bầu ơi thương lấy bí cùng,\nTuy rằng khác giống nhưng chung một giàn.",
    "meaning": "Biểu tượng của tinh thần tương thân tương ái, đoàn kết giữa mọi người dân Việt Nam."
  },
  {
    "id": "cd-262",
    "theme": "doi-nhan",
    "type": "Ca dao",
    "region": "Toàn quốc",
    "verse": "Nhiễu điều phủ lấy giá gương,\nNgười trong một nước phải thương nhau cùng.",
    "meaning": "Khẳng định tình đồng bào sâu nặng, gắn kết và đùm bọc lẫn nhau trong cộng đồng dân tộc."
  },
  {
    "id": "cd-263",
    "theme": "doi-nhan",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Lời nói chẳng mất tiền mua,\nLựa lời mà nói cho vừa lòng nhau.",
    "meaning": "Khuyên con người biết giữ phép lịch sự, chọn cách diễn đạt tinh tế, ôn hòa trong giao tiếp."
  },
  {
    "id": "cd-264",
    "theme": "doi-nhan",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Ở hiền gặp lành,\nÁc giả ác báo.",
    "meaning": "Triết lý nhân quả dân gian khuyến khích sống lương thiện, chân thành để gặt hái điều tốt đẹp."
  },
  {
    "id": "cd-265",
    "theme": "doi-nhan",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Một miếng khi đói,\nBằng một gói khi no.",
    "meaning": "Sự giúp đỡ đúng lúc khó khăn, hoạn nạn tuy nhỏ nhưng quý giá gấp bội lần lúc dư dả."
  },
  {
    "id": "cd-266",
    "theme": "doi-nhan",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Hàng xóm tối lửa tắt đèn có nhau.",
    "meaning": "Đề cao tình làng nghĩa xóm gắn bó, sẵn lòng tương trợ nhau lúc hoạn nạn, khó khăn."
  },
  {
    "id": "cd-267",
    "theme": "doi-nhan",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Lá lành đùm lá rách,\nLá rách ít đùm lá rách nhiều.",
    "meaning": "Truyền thống sẻ chia, tương trợ những mảnh đời kém may mắn hơn mình trong xã hội."
  },
  {
    "id": "cd-268",
    "theme": "doi-nhan",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Thương người như thể thương thân,\nMình vì mọi người, mọi người vì mình.",
    "meaning": "Lấy lòng trắc ẩn và sự đồng cảm làm chuẩn mực ứng xử giữa người với người."
  },
  {
    "id": "cd-269",
    "theme": "doi-nhan",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Ở hiền thì lại gặp lành,\nNhững người nhân đức trời dành phúc cho.",
    "meaning": "Đúc kết triết lý nhân quả và sống thiện lương của người Việt: sống ngay thẳng, nhân hậu tất sẽ đón nhận bình an, phúc đức."
  },
  {
    "id": "cd-270",
    "theme": "doi-nhan",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Giấy rách phải giữ lấy lề,\nĐói cho sạch, rách cho thơm.",
    "meaning": "Dù hoàn cảnh nghèo khó hay túng thiếu vẫn phải giữ trọn phẩm giá, liêm chính và nề nếp."
  },
  {
    "id": "cd-271",
    "theme": "hoc-hanh",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Không thầy đố mày làm nên,\nHọc thầy không tày học bạn.",
    "meaning": "Vừa khẳng định vai trò dẫn dắt không thể thiếu của người thầy, vừa đề cao tinh thần học hỏi bạn bè."
  },
  {
    "id": "cd-272",
    "theme": "hoc-hanh",
    "type": "Ca dao",
    "region": "Toàn quốc",
    "verse": "Dốt đến đâu học lâu cũng biết.",
    "meaning": "Khích lệ tinh thần kiên trì học tập suốt đời: bất kỳ ai chăm chỉ rèn luyện cũng sẽ thông suốt."
  },
  {
    "id": "cd-273",
    "theme": "hoc-hanh",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Đi một ngày đàng,\nHọc một sàng khôn.",
    "meaning": "Khuyến khích đi đây đi đó, trải nghiệm thực tế để mở mang tri thức và vốn sống."
  },
  {
    "id": "cd-274",
    "theme": "hoc-hanh",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Ngọc không mài không sáng,\nNgười không học không biết lý.",
    "meaning": "Đề cao việc tự rèn luyện và học hỏi suốt đời để trau dồi trí tuệ, phẩm hạnh và hiểu rõ đạo lý làm người."
  },
  {
    "id": "cd-275",
    "theme": "hoc-hanh",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Học ăn, học nói,\nHọc gói, học mở.",
    "meaning": "Việc học diễn ra suốt đời từ những kỹ năng ứng xử, sinh hoạt tinh tế nhất hằng ngày."
  },
  {
    "id": "cd-276",
    "theme": "hoc-hanh",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Một chữ cũng là thầy,\nNửa chữ cũng là thầy.",
    "meaning": "Bất cứ ai truyền dạy cho ta dù chỉ một điều nhỏ bé có ích đều xứng đáng được kính trọng."
  },
  {
    "id": "cd-277",
    "theme": "hoc-hanh",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Có công mài sắt,\nCó ngày nên kim.",
    "meaning": "Sự kiên trì, bền bỉ rèn luyện từng ngày chắc chắn sẽ dẫn tới thành công."
  },
  {
    "id": "cd-278",
    "theme": "hoc-hanh",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Học đi đôi với hành,\nVăn ôn võ luyện.",
    "meaning": "Tri thức chỉ thật sự vững chắc khi được thường xuyên ôn luyện và áp dụng vào thực tiễn."
  },
  {
    "id": "cd-279",
    "theme": "hoc-hanh",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Lửa thử vàng, gian nan thử sức.",
    "meaning": "Nhấn mạnh giá trị của rèn luyện và thử thách trong hành trình học tập, trưởng thành."
  },
  {
    "id": "cd-280",
    "theme": "hoc-hanh",
    "type": "Ca dao",
    "region": "Bắc Bộ",
    "verse": "Chẳng tham ruộng cả ao liền,\nTham vì cái bút cái nghiên anh đồ.",
    "meaning": "Trọng chữ nghĩa, tri thức và nhân cách người học trò hơn của cải vật chất."
  },
  {
    "id": "cd-281",
    "theme": "lao-dong",
    "type": "Ca dao",
    "region": "Toàn quốc",
    "verse": "Ai ơi bưng bát cơm đầy,\nDẻo thơm một hạt, đắng cay muôn phần.",
    "meaning": "Nhắc nhở trân trọng hạt gạo và công sức vất vả một nắng hai sương của người nông dân."
  },
  {
    "id": "cd-282",
    "theme": "lao-dong",
    "type": "Ca dao",
    "region": "Bắc Bộ",
    "verse": "Cày đồng đang buổi ban trưa,\nMồ hôi thánh thót như mưa ruộng cày.",
    "meaning": "Khắc họa chân thực nỗi nhọc nhằn giữa trưa hè của nhà nông để làm ra mùa màng no ấm."
  },
  {
    "id": "cd-283",
    "theme": "lao-dong",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Có làm thì mới có ăn,\nKhông dưng ai dễ đem phần đến cho.",
    "meaning": "Đề cao tinh thần tự lực cánh sinh, lao động chân chính để tạo dựng cuộc sống ấm no."
  },
  {
    "id": "cd-284",
    "theme": "lao-dong",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Tấc đất tấc vàng,\nNgười sống đống vàng.",
    "meaning": "Khẳng định giá trị vô giá của đất đai canh tác và sức lao động sáng tạo của con người."
  },
  {
    "id": "cd-285",
    "theme": "lao-dong",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Tay làm hàm nhai,\nTay quai miệng trễ.",
    "meaning": "Siêng năng làm việc thì có cuộc sống đủ đầy; lười biếng ỷ lại ắt sẽ lâm vào thiếu thốn."
  },
  {
    "id": "cd-286",
    "theme": "lao-dong",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Kiến tha lâu cũng đầy tổ,\nTích tiểu thành đại.",
    "meaning": "Biết chắt chiu, cần mẫn tích lũy từ những việc nhỏ sẽ tạo nên cơ nghiệp vững bền."
  },
  {
    "id": "cd-287",
    "theme": "lao-dong",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Nước chảy đá mòn.",
    "meaning": "Sức mạnh của sự kiên trì bền bỉ: việc khó đến đâu, làm đều đặn lâu ngày cũng sẽ thành công."
  },
  {
    "id": "cd-288",
    "theme": "lao-dong",
    "type": "Ca dao",
    "region": "Bắc Bộ",
    "verse": "Trên đồng cạn, dưới đồng sâu,\nChồng cày vợ cấy, con trâu đi bừa.",
    "meaning": "Bức tranh lao động đồng quê yên bình, đầm ấm và nhịp nhàng của gia đình nông dân Việt."
  },
  {
    "id": "cd-289",
    "theme": "lao-dong",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Năng nhặt chặt bị.",
    "meaning": "Khuyên biết cần kiệm, tích lũy từng chút nhỏ bé mỗi ngày để xây dựng cơ nghiệp vững bền."
  },
  {
    "id": "cd-290",
    "theme": "lao-dong",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Nhất nước, nhì phân,\nTam cần, tứ giống.",
    "meaning": "Đúc kết bốn yếu tố cốt lõi quyết định năng suất lúa nước của nền nông nghiệp truyền thống Việt Nam."
  },
  {
    "id": "cd-291",
    "theme": "thoi-tiet",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Đêm tháng Năm chưa nằm đã sáng,\nNgày tháng Mười chưa cười đã tối.",
    "meaning": "Quan sát thiên văn chính xác về hiện tượng ngày dài đêm ngắn mùa hạ và ngày ngắn đêm dài mùa đông."
  },
  {
    "id": "cd-292",
    "theme": "thoi-tiet",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Chuồn chuồn bay thấp thì mưa,\nBay cao thì nắng, bay vừa thì râm.",
    "meaning": "Kinh nghiệm dự báo thời tiết tài tình qua độ cao bay của chuồn chuồn theo độ ẩm không khí."
  },
  {
    "id": "cd-293",
    "theme": "thoi-tiet",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Mau sao thì nắng,\nVắng sao thì mưa.",
    "meaning": "Nhìn bầu trời đêm nhiều sao hay ít sao mây phủ để đoán thời tiết nắng mưa ngày hôm sau."
  },
  {
    "id": "cd-294",
    "theme": "thoi-tiet",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Ráng mỡ gà,\nCó nhà thì giữ.",
    "meaning": "Khi chân trời xuất hiện sắc ráng vàng đục như mỡ gà là dấu hiệu sắp có gió bão lớn cần phòng bị."
  },
  {
    "id": "cd-295",
    "theme": "thoi-tiet",
    "type": "Tục ngữ",
    "region": "Bắc Bộ",
    "verse": "Tháng Bảy kiến bò,\nChỉ lo lại lụt.",
    "meaning": "Đàn kiến di chuyển lên cao vào tháng 7 âm lịch là tín hiệu thiên nhiên báo trước mưa lớn, ngập lụt."
  },
  {
    "id": "cd-296",
    "theme": "thoi-tiet",
    "type": "Tục ngữ",
    "region": "Bắc Bộ",
    "verse": "Trăng quầng thì hạn,\nTrăng tán thì mưa.",
    "meaning": "Quan sát quầng sáng quanh mặt trăng để dự đoán thời tiết khô hanh hay sắp đổ mưa."
  },
  {
    "id": "cd-297",
    "theme": "thoi-tiet",
    "type": "Tục ngữ",
    "region": "Bắc Bộ",
    "verse": "Én bay thấp mưa ngập bờ ao,\nÉn bay cao mưa rào lại tạnh.",
    "meaning": "Dựa vào tầm bay săn côn trùng của chim én để đoán trời sắp mưa lớn hay sắp quang đãng."
  },
  {
    "id": "cd-298",
    "theme": "thoi-tiet",
    "type": "Tục ngữ",
    "region": "Bắc Bộ",
    "verse": "Bao giờ cho đến tháng Ba,\nẾch cắn cổ rắn tha ra ngoài đồng.",
    "meaning": "Mùa xuân ấm áp tháng 3 âm lịch khi muôn loài hồi sinh sau kỳ ngủ đông, bắt đầu mùa mưa rào."
  },
  {
    "id": "cd-299",
    "theme": "thoi-tiet",
    "type": "Tục ngữ",
    "region": "Bắc Bộ",
    "verse": "Cơn đằng Đông vừa trông vừa chạy,\nCơn đằng Nam vừa làm vừa chơi.",
    "meaning": "Kinh nghiệm dự báo mưa bão sắc bén của cư dân nông nghiệp Việt Nam qua hướng mây kéo đến."
  },
  {
    "id": "cd-300",
    "theme": "thoi-tiet",
    "type": "Tục ngữ",
    "region": "Bắc Bộ",
    "verse": "Tháng Giêng rét đài,\nTháng Hai rét lộc, tháng Ba rét nàng Bân.",
    "meaning": "Tổng kết ba đợt rét muộn đặc trưng của mùa xuân miền Bắc gắn với mùa hoa nở và truyền thuyết nàng Bân."
  },
  {
    "id": "cd-301",
    "theme": "am-thuc",
    "type": "Ca dao",
    "region": "Bắc Bộ",
    "verse": "Thịt gà cơm nếp đàn bà,\nCả ba thứ ấy thật là khó tiêu.",
    "meaning": "Lời nhắc hóm hỉnh trong dân gian về việc ăn uống điều độ, biết giữ gìn sức khỏe và tiết chế trong tiệc tùng."
  },
  {
    "id": "cd-302",
    "theme": "am-thuc",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Con gà cục tác lá chanh,\nCon lợn ủn ỉn mua hành cho tôi.",
    "meaning": "Quy tắc phối hợp gia vị kinh điển trong ẩm thực Việt: thịt gà đi với lá chanh, thịt lợn hợp với hành."
  },
  {
    "id": "cd-303",
    "theme": "am-thuc",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Con chó khóc đứng khóc ngồi,\nBà ơi đi chợ mua tôi đồng riềng.",
    "meaning": "Vế tiếp nối bài đồng dao ẩm thực dân gian về cách phối hợp gia vị đặc trưng theo từng nguyên liệu."
  },
  {
    "id": "cd-304",
    "theme": "am-thuc",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Miếng ngon nhớ lâu,\nLời đau nhớ đời.",
    "meaning": "Khuyên giữ lời ăn tiếng nói cẩn trọng, ôn hòa vì sự tử tế hay lời nói tổn thương đều in sâu trong lòng người."
  },
  {
    "id": "cd-305",
    "theme": "am-thuc",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Cơm tẻ mẹ ruột,\nĐói ăn rau, đau uống thuốc.",
    "meaning": "Cơm gạo tẻ là nguồn sống bền bỉ hằng ngày không gì thay thế được, nhấn mạnh lối ăn uống thuận tự nhiên."
  },
  {
    "id": "cd-306",
    "theme": "am-thuc",
    "type": "Ca dao",
    "region": "Bắc Bộ",
    "verse": "Dưa La, húng Láng, ngổ Đầm,\nCá rô Đầm Sét, sâm cầm Hồ Tây.",
    "meaning": "Ghi nhớ những sản vật trứ danh gắn liền với địa danh kinh kỳ Thăng Long – Hà Nội xưa."
  },
  {
    "id": "cd-307",
    "theme": "am-thuc",
    "type": "Ca dao",
    "region": "Nam Bộ",
    "verse": "Muốn ăn bông súng mắm kho,\nThì vô Đồng Tháp ăn cho đã thèm.",
    "meaning": "Nhắc đến món ngon dân dã đậm đà hương vị mùa nước nổi của vùng đất Đồng Tháp Mười."
  },
  {
    "id": "cd-308",
    "theme": "am-thuc",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Thứ nhất canh cua,\nThứ nhì cà pháo.",
    "meaning": "Cặp đôi món ăn giải nhiệt bình dị mà khó cưỡng của mùa hè đồng quê Việt Nam."
  },
  {
    "id": "cd-309",
    "theme": "am-thuc",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Mùa nào thức nấy,\nĂn kỹ no lâu, cày sâu tốt lúa.",
    "meaning": "Kinh nghiệm ẩm thực dưỡng sinh: dùng thực phẩm đúng mùa vụ và ăn chậm nhai kỹ tốt cho sức khỏe."
  },
  {
    "id": "cd-310",
    "theme": "am-thuc",
    "type": "Ca dao",
    "region": "Trung Bộ",
    "verse": "Đêm khuya ăn bát cháo hành,\nGặp cơn gió lạnh ấm lòng người thương.",
    "meaning": "Gợi nhớ bát cháo giải cảm dân gian mộc mạc chứa đựng sự quan tâm, chăm sóc ân cần."
  },
  {
    "id": "cd-311",
    "theme": "tinh-yeu",
    "type": "Ca dao",
    "region": "Toàn quốc",
    "verse": "Yêu nhau mấy núi cũng trèo,\nMấy sông cũng lội, mấy đèo cũng qua.",
    "meaning": "Tình yêu chân thành và mãnh liệt giúp con người vượt qua mọi cách trở địa lý và thử thách."
  },
  {
    "id": "cd-312",
    "theme": "tinh-yeu",
    "type": "Ca dao",
    "region": "Toàn quốc",
    "verse": "Khăn thương nhớ ai,\nKhăn rơi xuống đất, khăn thương nhớ ai.",
    "meaning": "Bài ca dao nỗi nhớ kinh điển mượn chiếc khăn, ngọn đèn, đôi mắt để giãi bày tâm trạng tương tư."
  },
  {
    "id": "cd-313",
    "theme": "tinh-yeu",
    "type": "Ca dao",
    "region": "Toàn quốc",
    "verse": "Trèo lên cây bưởi hái hoa,\nBước xuống vườn cà hái nụ tầm xuân.",
    "meaning": "Lời tỏ tình duyên dáng, kín đáo xen lẫn chút tiếc nuối trong ca dao giao duyên xưa."
  },
  {
    "id": "cd-314",
    "theme": "tinh-yeu",
    "type": "Ca dao",
    "region": "Bắc Bộ",
    "verse": "Hôm qua tát nước đầu đình,\nBỏ quên chiếc áo trên cành hoa sen.",
    "meaning": "Cách mở lời làm quen khéo léo, hóm hỉnh và đầy thi vị của chàng trai làng quê Bắc Bộ."
  },
  {
    "id": "cd-315",
    "theme": "tinh-yeu",
    "type": "Ca dao",
    "region": "Toàn quốc",
    "verse": "Thuyền về có nhớ bến chăng,\nBến thì một dạ khăng khăng đợi thuyền.",
    "meaning": "Hình ảnh ẩn dụ thuyền – bến thể hiện lòng chung thủy sắt son, kiên nhẫn chờ đợi người thương."
  },
  {
    "id": "cd-316",
    "theme": "tinh-yeu",
    "type": "Ca dao",
    "region": "Bắc Bộ",
    "customId": "van-hoa-trau-cau-giao-tiep",
    "verse": "Trầu xanh, cau trắng, chay hồng,\nVôi pha với nghĩa, thuốc nồng với duyên.",
    "meaning": "Hình ảnh miếng trầu đầy đủ vị cay nồng biểu trưng cho tình nghĩa son sắt, gắn bó của đôi lứa."
  },
  {
    "id": "cd-317",
    "theme": "tinh-yeu",
    "type": "Ca dao",
    "region": "Trung Bộ",
    "verse": "Đêm trăng thanh anh mới hỏi nàng,\nTre non đủ lá đan sàng nên chăng.",
    "meaning": "Lời ướm hỏi chuyện trăm năm tế nhị qua hình ảnh nghề đan lát quen thuộc ở làng quê."
  },
  {
    "id": "cd-318",
    "theme": "tinh-yeu",
    "type": "Ca dao",
    "region": "Nam Bộ",
    "verse": "Đèn Sài Gòn ngọn xanh ngọn đỏ,\nĐèn Mỹ Tho ngọn tỏ ngọn lu.",
    "meaning": "Mượn ánh đèn sông nước Nam Bộ để bày tỏ nỗi nhớ thương và sự băn khoăn trong tình yêu."
  },
  {
    "id": "cd-319",
    "theme": "tinh-yeu",
    "type": "Ca dao",
    "region": "Bắc Bộ",
    "verse": "Nhớ ai bổi hổi bồi hồi,\nNhư đứng đống lửa như ngồi đống than.",
    "meaning": "Diễn tả nỗi nhớ thương da diết, bồn chồn không yên trong ca dao tình yêu truyền thống."
  },
  {
    "id": "cd-320",
    "theme": "tinh-yeu",
    "type": "Ca dao",
    "region": "Toàn quốc",
    "verse": "Đôi ta như thể con tằm,\nCùng ăn một lá, cùng nằm một nong.",
    "meaning": "Ví sự gắn bó keo sơn, đồng cam cộng khổ của đôi lứa như tằm ăn chung lá dâu."
  },
  {
    "id": "cd-321",
    "theme": "le-tet",
    "type": "Ca dao",
    "region": "Bắc Bộ",
    "customId": "tet-nguyen-dan",
    "verse": "Tháng Chạp là tháng trồng khoai,\nTháng Giêng trồng đậu, tháng Hai trồng cà.",
    "meaning": "Ghi nhớ nhịp thời vụ gieo trồng nối tiếp nhau từ cuối đông sang mùa xuân của nhà nông đồng bằng Bắc Bộ."
  },
  {
    "id": "cd-322",
    "theme": "le-tet",
    "type": "Ca dao",
    "region": "Toàn quốc",
    "customId": "tin-nguong-hung-vuong",
    "verse": "Tháng Tư đong đậu nấu chè,\nĂn Tết Đoan Ngọ trở về tháng Năm.",
    "meaning": "Nhắc nhịp lễ tiết nối tiếp trong năm Âm lịch từ vụ thu hoạch đậu tháng Tư đến Tết Đoan Ngọ mùng 5 tháng 5."
  },
  {
      "id": "cd-323",
      "type": "Tục ngữ",
      "region": "Bắc Bộ",
      "theme": "le-tet",
      "verse": "Tháng Tám nắng rám trái bưởi.",
      "meaning": "Kinh nghiệm nông lịch cổ truyền: nắng hanh tháng Tám Âm lịch làm vỏ bưởi rám vàng, ruột chín ngọt đúng dịp chuẩn bị mâm cỗ Trung Thu."
  },
  {
      "id": "cd-324",
      "type": "Ca dao",
      "region": "Bắc Bộ",
      "theme": "le-tet",
      "verse": "Bao giờ cho đến tháng Mười,\nThổi nồi cơm nếp vừa cười vừa ăn.",
      "meaning": "Ca dao nông lịch thể hiện niềm vui được mùa gặt hái vụ mùa tháng Mười Âm lịch, gắn với Tết Cơm mới (Tết Hạ Nguyên)."
  },
  {
      "id": "cd-325",
      "type": "Tục ngữ",
      "region": "Toàn quốc",
      "theme": "le-tet",
      "verse": "Một nghề cho chín, còn hơn chín nghề.",
      "meaning": "Tục ngữ khuyên người làm nghề và học trò phải chuyên tâm, rèn luyện sâu sắc một nghề đến độ tinh thông thay vì làm qua loa nhiều thứ."
  },
  {
    "id": "cd-326",
    "theme": "le-tet",
    "type": "Ca dao",
    "region": "Toàn quốc",
    "customId": "tet-doan-ngo",
    "verse": "Tháng Tám gió mát trăng thanh,\nĐêm rằm phá cỗ quây quần vui vầy.",
    "meaning": "Gợi không khí ấm áp, đoàn viên của đêm rằm Trung thu tháng Tám Âm lịch."
  },
  {
    "id": "cd-327",
    "theme": "le-tet",
    "type": "Ca dao",
    "region": "Toàn quốc",
    "customId": "tet-trung-thu",
    "verse": "Tết Trung thu rước đèn đi chơi,\nEm rước đèn đi khắp phố phường.",
    "meaning": "Không khí rộn ràng, trong trẻo của đêm hội trăng rằm tháng Tám dành cho thiếu nhi và đoàn viên."
  },
  {
      "id": "cd-328",
      "type": "Tục ngữ",
      "region": "Toàn quốc",
      "theme": "le-tet",
      "verse": "Ăn cơm mới, nói chuyện cũ.",
      "meaning": "Tục ngữ phản ánh nếp sinh hoạt ấm cúng dịp mùa vụ mới và lễ Tết: quây quần bên mâm cơm để ôn lại kỷ niệm và đạo lý gia đình."
  },
  {
    "id": "cd-329",
    "theme": "le-tet",
    "type": "Ca dao",
    "region": "Bắc Bộ",
    "verse": "Bơi Đăm, rước Giá, hội Thầy,\nVui thì vui vậy chẳng tày Giã La.",
    "meaning": "Kể tên những hội làng lớn nổi tiếng vùng xứ Đoài – Hà Nội xưa với nghi thức đặc sắc."
  },
  {
    "id": "cd-330",
    "theme": "le-tet",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "customId": "tet-nguyen-dan",
    "verse": "Đói ngày giỗ cha,\nNo ba ngày Tết.",
    "meaning": "Dù quanh năm tằn tiện, người Việt vẫn chăm chút mâm cỗ ngày Tết tươm tất để cầu một năm mới đủ đầy."
  },
  {
    "id": "cd-331",
    "theme": "que-huong",
    "type": "Ca dao",
    "region": "Trung Bộ",
    "verse": "Ai về Gia Định thì về,\nNước trong gạo trắng dễ bề làm ăn.",
    "meaning": "Ca ngợi vùng đất Gia Định – Nam Bộ trù phú, hiền hòa và cởi mở chào đón lưu dân lập nghiệp."
  },
  {
    "id": "cd-332",
    "theme": "que-huong",
    "type": "Ca dao",
    "region": "Bắc Bộ",
    "verse": "Đồng Đăng có phố Kỳ Lừa,\nCó nàng Tô Thị, có chùa Tam Thanh.",
    "meaning": "Giới thiệu những thắng cảnh và di tích nổi tiếng vùng biên cương xứ Lạng."
  },
  {
    "id": "cd-333",
    "theme": "que-huong",
    "type": "Ca dao",
    "region": "Nam Bộ",
    "verse": "Đồng Tháp Mười cò bay thẳng cánh,\nNước Tháp Mười lóng lánh cá tôm.",
    "meaning": "Khắc họa vẻ đẹp bao la, trù phú của vùng đất ngập nước Đồng Tháp Mười phương Nam."
  },
  {
    "id": "cd-334",
    "theme": "que-huong",
    "type": "Ca dao",
    "region": "Bắc Bộ",
    "verse": "Rủ nhau xem cảnh Kiếm Hồ,\nXem cầu Thê Húc, xem chùa Ngọc Sơn.",
    "meaning": "Gợi nhắc biểu tượng văn hóa – lịch sử trái tim của Thủ đô Hà Nội ngàn năm văn hiến."
  },
  {
    "id": "cd-335",
    "theme": "que-huong",
    "type": "Ca dao",
    "region": "Trung Bộ",
    "verse": "Đất Quảng Nam chưa mưa đã thấm,\nRượu Hồng Đào chưa nhấm đã say.",
    "meaning": "Ca ngợi tấm lòng nồng hậu, chân tình và đặc sản rượu Hồng Đào xứ Quảng."
  },
  {
    "id": "cd-336",
    "theme": "que-huong",
    "type": "Ca dao",
    "region": "Nam Bộ",
    "verse": "Nhà Bè nước chảy chia hai,\nAi về Gia Định, Đồng Nai thì về.",
    "meaning": "Dấu ấn địa danh sông nước gắn liền với hành trình mở cõi phương Nam của cha ông."
  },
  {
    "id": "cd-337",
    "theme": "que-huong",
    "type": "Ca dao",
    "region": "Nam Bộ",
    "verse": "Tháp Mười đẹp nhất bông sen,\nViệt Nam đẹp nhất có tên Bác Hồ.",
    "meaning": "Câu ca dao hiện đại quen thuộc ca ngợi vẻ đẹp thanh cao của sen Đồng Tháp và lòng kính yêu Bác Hồ."
  },
  {
    "id": "cd-338",
    "theme": "que-huong",
    "type": "Ca dao",
    "region": "Bắc Bộ",
    "verse": "Đứng bên ni đồng, ngó bên tê đồng mênh mông bát ngát,\nĐứng bên tê đồng, ngó bên ni đồng bát ngát mênh mông.",
    "meaning": "Vẻ đẹp trù phú, rộng lớn của cánh đồng lúa quê hương tràn đầy sức sống."
  },
  {
    "id": "cd-339",
    "theme": "que-huong",
    "type": "Ca dao",
    "region": "Trung Bộ",
    "verse": "Chiều chiều mây phủ Hải Vân,\nChim kêu ghềnh đá gẫm thân thêm buồn.",
    "meaning": "Khung cảnh hùng vĩ mà trầm lắng của đèo Hải Vân – ranh giới khí hậu và địa lý miền Trung."
  },
  {
      "id": "cd-340",
      "type": "Ca dao",
      "region": "Toàn quốc",
      "theme": "que-huong",
      "verse": "Chim khôn kêu tiếng rảnh rang,\nNgười khôn nói tiếng dịu dàng dễ nghe.",
      "meaning": "Ca dao đề cao vẻ đẹp lời ăn tiếng nói ôn hòa, lịch thiệp — cốt cách ứng xử truyền thống của người Việt ở mọi miền quê hương."
  },
  {
    "id": "cd-341",
    "theme": "lang-nghe",
    "type": "Ca dao",
    "region": "Bắc Bộ",
    "customId": "tranh-dan-gian-dong-ho",
    "verse": "Chẳng thơm cũng thể hoa nhài,\nDẫu không thanh lịch cũng người Tràng An.",
    "meaning": "Niềm tự hào về cốt cách thanh tao, tinh tế gắn liền với các làng nghề và nếp sống đất kinh kỳ."
  },
  {
    "id": "cd-342",
    "theme": "lang-nghe",
    "type": "Ca dao",
    "region": "Bắc Bộ",
    "customId": "nghe-gom-bat-trang",
    "verse": "Lụa làng Vạn Phúc mượt mà,\nGốm làng Bát Tràng đậm đà men lam.",
    "meaning": "Tôn vinh hai làng nghề thủ công tiêu biểu hàng trăm năm tuổi của vùng đất kinh kỳ Hà Nội."
  },
  {
    "id": "cd-343",
    "theme": "lang-nghe",
    "type": "Ca dao",
    "region": "Bắc Bộ",
    "verse": "Nón Chuông che nắng đường xa,\nTranh Đông Hồ thắm sắc hoa quê mình.",
    "meaning": "Ngợi ca bàn tay tài hoa của nghệ nhân làng nón Chuông và làng tranh dân gian Đông Hồ."
  },
  {
    "id": "cd-344",
    "theme": "lang-nghe",
    "type": "Ca dao",
    "region": "Trung Bộ",
    "verse": "Ai về Phú Lộc, Phước Tích,\nMua nồi đất nung nấu cơm thơm lừng.",
    "meaning": "Tôn vinh nghề gốm cổ Phước Tích (Huế) từng nổi danh tiến vua với độ bền và giữ nhiệt tuyệt vời."
  },
  {
    "id": "cd-345",
    "theme": "lang-nghe",
    "type": "Ca dao",
    "region": "Bắc Bộ",
    "verse": "Bán buôn giữ lấy chữ tín,\nKhéo tay hay làm, trăm nghề đều vinh.",
    "meaning": "Đạo đức nghề nghiệp của nghệ nhân xưa: coi trọng chữ tín và sự tinh xảo trong từng sản phẩm."
  },
  {
    "id": "cd-346",
    "theme": "lang-nghe",
    "type": "Ca dao",
    "region": "Bắc Bộ",
    "verse": "Tiếng chày giã cốm đêm trăng,\nHương đồng gió nội gói bằng lá sen.",
    "meaning": "Gợi vẻ đẹp thi vị của nghề làm cốm cổ truyền mỗi độ thu về đất Bắc."
  },
  {
    "id": "cd-347",
    "theme": "lang-nghe",
    "type": "Ca dao",
    "region": "Trung Bộ",
    "verse": "Nón bài thơ gửi người thương,\nSoi lên ánh nắng vấn vương câu hò.",
    "meaning": "Nghề chằm nón bài thơ xứ Huế kết tinh sự khéo léo thủ công với hồn thơ sông Hương."
  },
  {
    "id": "cd-348",
    "theme": "lang-nghe",
    "type": "Ca dao",
    "region": "Nam Bộ",
    "verse": "Đờn kìm, đờn cò hòa nhịp,\nTài tử Nam Bộ đêm trăng giao tình.",
    "meaning": "Khắc họa không gian sinh hoạt văn hóa Đờn ca tài tử tao nhã của cư dân miệt vườn Nam Bộ."
  },
  {
    "id": "cd-349",
    "theme": "lang-nghe",
    "type": "Ca dao",
    "region": "Bắc Bộ",
    "verse": "Người ơi người ở đừng về,\nCâu quan họ đọng tình quê Kinh Bắc.",
    "meaning": "Giai điệu lưu luyến đặc trưng của Dân ca Quan họ Bắc Ninh trong những canh hát giao duyên."
  },
  {
    "id": "cd-350",
    "theme": "lang-nghe",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Sinh nghề tử nghiệp,\nĂn cây nào rào cây ấy.",
    "meaning": "Lòng thủy chung, tận tâm gắn bó và bảo vệ nghề truyền thống của cha ông."
  },
  {
    "id": "cd-351",
    "theme": "trao-phung",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Cái khó ló cái khôn,\nTrong cái rủi có cái may.",
    "meaning": "Khích lệ tinh thần lạc quan và óc sáng tạo vượt nghịch cảnh khi gặp khó khăn."
  },
  {
    "id": "cd-352",
    "theme": "trao-phung",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Chớ thấy sóng cả mà ngã tay chèo,\nThua keo này ta bày keo khác.",
    "meaning": "Khuyên giữ bản lĩnh vững vàng, không bỏ cuộc trước thất bại tạm thời."
  },
  {
    "id": "cd-353",
    "theme": "trao-phung",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Đi hỏi già,\nVề nhà hỏi trẻ.",
    "meaning": "Người cao tuổi giàu kinh nghiệm từng trải, còn trẻ nhỏ lại hồn nhiên trung thực — biết lắng nghe đúng đối tượng."
  },
  {
    "id": "cd-354",
    "theme": "trao-phung",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Gần mực thì đen,\nGần đèn thì rạng.",
    "meaning": "Môi trường sống và bạn bè có sức ảnh hưởng rất lớn tới nhân cách và sự tiến bộ của mỗi người."
  },
  {
    "id": "cd-355",
    "theme": "trao-phung",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Tốt gỗ hơn tốt nước sơn,\nXấu người đẹp nết còn hơn đẹp người.",
    "meaning": "Đề cao phẩm chất, giá trị cốt lõi bên trong hơn vẻ hào nhoáng bề ngoài."
  },
  {
    "id": "cd-356",
    "theme": "trao-phung",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Uốn cây từ thuở còn non,\nDạy con từ thuở còn thơ mới nên.",
    "meaning": "Nhấn mạnh tầm quan trọng của việc giáo dục, rèn nếp sống tốt ngay từ lứa tuổi nhỏ."
  },
  {
    "id": "cd-357",
    "theme": "trao-phung",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Trăm nghe không bằng một thấy,\nTrăm thấy không bằng một làm.",
    "meaning": "Đề cao sự kiểm chứng trực tiếp và thực hành trải nghiệm hơn lời đồn đoán."
  },
  {
    "id": "cd-358",
    "theme": "trao-phung",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Thất bại là mẹ thành công,\nĐường đi khó không khó vì ngăn sông cách núi.",
    "meaning": "Mỗi lần vấp ngã là một bài học quý để rút kinh nghiệm và vươn tới thành quả bền vững."
  },
  {
    "id": "cd-359",
    "theme": "trao-phung",
    "type": "Ca dao",
    "region": "Toàn quốc",
    "verse": "Con mèo mà trèo cây cau,\nHỏi thăm chú chuột đi đâu vắng nhà.",
    "meaning": "Câu ca dao trào phúng hóm hỉnh chế giễu sự giả vờ ân cần nhưng ẩn giấu ý đồ."
  },
  {
    "id": "cd-360",
    "theme": "trao-phung",
    "type": "Tục ngữ",
    "region": "Toàn quốc",
    "verse": "Một nụ cười bằng mười thang thuốc bổ,\nSống vui sống khỏe trẻ mãi không già.",
    "meaning": "Khẳng định giá trị kỳ diệu của tinh thần lạc quan, vui vẻ đối với sức khỏe thể chất và tâm hồn."
  }
];

  // ---- 1. Enrich & Expand window.NEPVIET_DATA.FOLK_PROVERBS (240 -> 360) ----
  function inferTheme(p) {
    if (p.theme && PROVERB_THEMES.some(t => t.id === p.theme)) return p.theme;
    const blob = ((p.verse || '') + ' ' + (p.meaning || '') + ' ' + (p.customId || '')).toLowerCase();
    if (/tổ tiên|hiếu|vu lan|cội nguồn|cha mẹ|giỗ|mộ|ông bà/.test(blob)) return 'hieu-nghia';
    if (/cưới|vợ|chồng|anh em|gia đình|con cái|đầy tháng|thôi nôi|họ hàng/.test(blob)) return 'gia-dinh';
    if (/tết|hội|rằm|trung thu|đoan ngọ|hàn thực|ông công|giao thừa|lễ hội|xông đất/.test(blob)) return 'le-tet';
    if (/làng nghề|gốm|tranh|lụa|dệt|nón|đàn|hát|quan họ|chèo|tuồng|cải lương|nhã nhạc|ca trù|cồng chiêng/.test(blob)) return 'lang-nghe';
    if (/mưa|nắng|gió|sấm|trăng|mùa|tiết|lụt|rét|tháng năm|tháng mười|chuồn chuồn/.test(blob)) return 'thoi-tiet';
    if (/cơm|bánh|trà|rượu|canh|mắm|cốm|ẩm thực|ăn uống|trầu cau/.test(blob)) return 'am-thuc';
    if (/thầy|học|chữ|sách|bút|nghiên|khoa bảng|đỗ đạt/.test(blob)) return 'hoc-hanh';
    if (/cày|cấy|ruộng|lúa|đồng|làm ăn|cần cù|nghề|mồ hôi|nông dân/.test(blob)) return 'lao-dong';
    if (/yêu|thương nhớ|duyên|chàng|nàng|tình|thuyền|bến/.test(blob)) return 'tinh-yeu';
    if (/sông|núi|quê|xứ|đất|biển|đảo|hoàng sa|huế|hà nội|sài gòn|cần thơ|quảng/.test(blob)) return 'que-huong';
    if (/láng giềng|đồng bào|lời nói|ở hiền|nhường|bầu ơi|lá lành|nghĩa tình|đoàn kết/.test(blob)) return 'doi-nhan';
    return 'trao-phung';
  }

  function inferType(p) {
    if (p.type && p.type.trim()) return p.type.trim();
    const v = p.verse || '';
    return v.includes('\n') || v.length > 52 ? 'Ca dao' : 'Tục ngữ';
  }

  function inferRegion(p) {
    if (p.region && p.region.trim()) return p.region.trim();
    const blob = ((p.verse || '') + ' ' + (p.meaning || '') + ' ' + (p.customId || '')).toLowerCase();
    if (/bắc bộ|hà nội|kinh bắc|bắc ninh|bát tràng|đông hồ|hải dương|nam định|thái bình|xứ đoài/.test(blob)) return 'Bắc Bộ';
    if (/huế|quảng|nghệ|hà tĩnh|thanh hóa|trung bộ|lý sơn|lệ thủy|bình định/.test(blob)) return 'Trung Bộ';
    if (/nam bộ|sài gòn|cần thơ|đồng tháp|an giang|miệt vườn|bến tre|tây nam/.test(blob)) return 'Nam Bộ';
    if (/tây nguyên|cồng chiêng|ê đê|ba na|gia lai|đắk lắk/.test(blob)) return 'Tây Nguyên';
    if (/tây bắc|điện biên|sơn la|lào cai|h'mông|thái/.test(blob)) return 'Tây Bắc';
    if (/đông bắc|tày|nùng|lạng sơn|cao bằng|hà giang/.test(blob)) return 'Đông Bắc';
    return 'Toàn quốc';
  }

  function bootstrapProverbsData() {
    const d = window.NEPVIET_DATA;
    if (!d || !Array.isArray(d.FOLK_PROVERBS)) return;
    const normVerse = (s) => String(s || '').toLowerCase().replace(/[^a-zà-ỹ0-9]/gi, '');
    const existingIds = new Set(d.FOLK_PROVERBS.map(p => p && p.id).filter(Boolean));
    const existingVerses = new Set(d.FOLK_PROVERBS.map(p => p && normVerse(p.verse)).filter(Boolean));
    for (const item of EXTRA_PROVERBS_120) {
      const nv = normVerse(item.verse);
      if (!existingIds.has(item.id) && (!nv || !existingVerses.has(nv))) {
        d.FOLK_PROVERBS.push(Object.assign({}, item));
        existingIds.add(item.id);
        if (nv) existingVerses.add(nv);
      }
    }
    for (const p of d.FOLK_PROVERBS) {
      if (!p) continue;
      p.theme = inferTheme(p);
      p.type = inferType(p);
      p.region = inferRegion(p);
    }
  }
  bootstrapProverbsData();

  // ---- Helpers ----
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function norm(s) {
    return String(s || '').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }
  function getProverbs() {
    return (window.NEPVIET_DATA && window.NEPVIET_DATA.FOLK_PROVERBS) || [];
  }
  function getThemeMeta(id) {
    return PROVERB_THEMES.find(t => t.id === id) || PROVERB_THEMES[PROVERB_THEMES.length - 1];
  }
  function loadFavs() {
    try {
      const arr = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch { return []; }
  }
  function saveFavs(arr) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(arr)); } catch {}
  }
  function getTodayKey() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return { iso: `${y}-${m}-${d}`, display: `${d}/${m}/${y}` };
  }
  function getDailyProverb(offset) {
    const list = getProverbs();
    if (!list.length) return null;
    const { iso } = getTodayKey();
    let h = 2166136261;
    for (let i = 0; i < iso.length; i++) {
      h ^= iso.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const idx = ((Math.abs(h) + (offset || 0)) % list.length + list.length) % list.length;
    return list[idx];
  }

  // ---- Daily Proverb PNG Exporter (1080x1350) ----
  function exportDailyProverbPng(proverb) {
    if (!proverb) return;
    const { display } = getTodayKey();
    const themeMeta = getThemeMeta(proverb.theme);
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 0, 1350);
    grad.addColorStop(0, '#FCF8EE');
    grad.addColorStop(1, '#F2E4C8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1350);

    // Traditional double frame
    ctx.strokeStyle = '#9B2226';
    ctx.lineWidth = 7;
    ctx.strokeRect(46, 46, 988, 1258);
    ctx.strokeStyle = 'rgba(155, 34, 38, 0.32)';
    ctx.lineWidth = 2;
    ctx.strokeRect(64, 64, 952, 1222);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#9B2226';
    ctx.font = '700 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(`MỖI NGÀY 1 CÂU TỤC NGỮ · ${display}`, 540, 142);

    // Theme pill
    ctx.fillStyle = 'rgba(155, 34, 38, 0.10)';
    ctx.beginPath();
    ctx.roundRect(350, 174, 380, 48, 24);
    ctx.fill();
    ctx.fillStyle = '#9B2226';
    ctx.font = '600 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(`${proverb.type || 'Ca dao'} · ${themeMeta.label}`, 540, 206);

    // Decorative quote mark
    ctx.fillStyle = 'rgba(155, 34, 38, 0.16)';
    ctx.font = '700 130px Georgia, "Times New Roman", serif';
    ctx.fillText('“', 540, 365);

    // Wrap verse lines
    function wrapText(text, maxW, font) {
      ctx.font = font;
      const lines = [];
      for (const para of String(text).split('\n')) {
        const words = para.trim().split(/\s+/);
        let cur = '';
        for (const w of words) {
          const test = cur ? cur + ' ' + w : w;
          if (ctx.measureText(test).width > maxW && cur) {
            lines.push(cur);
            cur = w;
          } else {
            cur = test;
          }
        }
        if (cur) lines.push(cur);
      }
      return lines;
    }

    const verseFont = 'italic 700 46px Georgia, "Times New Roman", serif';
    const verseLines = wrapText(proverb.verse, 840, verseFont);
    ctx.fillStyle = '#1E1610';
    ctx.font = verseFont;
    let y = Math.max(410, 560 - (verseLines.length * 32));
    for (const ln of verseLines) {
      ctx.fillText(ln, 540, y);
      y += 66;
    }

    // Divider line
    y += 28;
    ctx.strokeStyle = 'rgba(155, 34, 38, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(410, y);
    ctx.lineTo(670, y);
    ctx.stroke();

    // Meaning block
    y += 64;
    const meanFont = '400 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    const meanLines = wrapText(proverb.meaning || '', 820, meanFont);
    ctx.fillStyle = '#4A3C31';
    ctx.font = meanFont;
    for (const ln of meanLines.slice(0, 6)) {
      ctx.fillText(ln, 540, y);
      y += 44;
    }

    // Footer
    ctx.fillStyle = '#9B2226';
    ctx.font = '700 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText('NẾP VIỆT · KHO CA DAO TỤC NGỮ 2.0', 540, 1185);
    ctx.fillStyle = '#6E5F52';
    ctx.font = '400 20px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(`Vùng miền: ${proverb.region || 'Toàn quốc'} · 360 câu chọn lọc ngoại tuyến`, 540, 1222);

    const a = document.createElement('a');
    a.download = `nepviet-tuc-ngu-moi-ngay-${proverb.id || 'hom-nay'}.png`;
    a.href = canvas.toDataURL('image/png');
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.__lastDailyProverbPng = a.download;
    if (typeof showToast === 'function') showToast('Đã tải thẻ Mỗi ngày 1 câu tục ngữ (PNG)!');
  }

  // ---- 2. Inject Scoped Styles ----
  function injectStyles() {
    if (document.getElementById('nepviet-proverbs-hub-css')) return;
    const st = document.createElement('style');
    st.id = 'nepviet-proverbs-hub-css';
    st.textContent = `
      .ph-backdrop {
        position: fixed; inset: 0; z-index: 1200;
        background: rgba(20, 16, 13, 0.56);
        backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
        display: none; align-items: center; justify-content: center; padding: 12px;
      }
      .ph-backdrop.open { display: flex; }
      .ph-dialog {
        width: 100%; max-width: 780px; max-height: 90vh;
        background: var(--ios-bg, #F8F5EE); color: var(--ios-label, #1E1814);
        border-radius: 20px; overflow: hidden; display: flex; flex-direction: column;
        box-shadow: 0 24px 60px rgba(0,0,0,0.26);
        border: 1px solid var(--ios-separator, rgba(44,34,24,0.12));
      }
      .ph-head {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        padding: 14px 18px; background: var(--ios-card, #FFFFFF);
        border-bottom: 1px solid var(--ios-separator, rgba(44,34,24,0.12));
        flex-shrink: 0;
      }
      .ph-body {
        padding: 16px 18px 22px; overflow-y: auto; flex: 1;
        display: flex; flex-direction: column; gap: 14px;
      }
      .ph-daily-card {
        flex-shrink: 0;
        background: var(--ios-card, #FFFFFF);
        border: 1px solid var(--ios-separator, rgba(44,34,24,0.12));
        border-left: 3.5px solid var(--ios-tint, #8E1F22);
        border-radius: 14px; padding: 16px 18px;
        display: flex; flex-direction: column; gap: 8px;
      }
      .ph-daily-verse {
        font-family: 'Newsreader', Georgia, "Times New Roman", serif;
        font-style: italic; font-size: 19px; line-height: 1.5; font-weight: 600;
        color: var(--ios-label); white-space: pre-line; margin: 2px 0;
      }
      .ph-daily-mean {
        font-size: 13px; line-height: 1.58; color: var(--ios-secondary); margin: 0;
      }
      .ph-chip-bar {
        flex-shrink: 0;
        display: flex; align-items: center; gap: 6px;
        overflow-x: auto; padding: 2px 0 4px; min-height: 38px;
        scrollbar-width: none; -webkit-overflow-scrolling: touch;
      }
      .ph-chip-bar::-webkit-scrollbar { display: none; }
      .ph-chip {
        flex: 0 0 auto; border-radius: 999px; padding: 6px 13px;
        font-size: 12px; font-weight: 600; cursor: pointer; line-height: 1.25;
        border: 1px solid var(--ios-separator); background: var(--ios-card);
        color: var(--ios-label); transition: background 0.15s ease, color 0.15s ease;
      }
      .ph-chip.active {
        background: var(--ios-tint, #8E1F22); color: #FFFFFF; border-color: transparent;
      }
      .ph-search-row {
        flex-shrink: 0;
        display: flex; gap: 8px; align-items: center; flex-wrap: wrap;
      }
      .ph-search-box {
        flex: 1; min-width: 190px; position: relative;
      }
      .ph-search-box input {
        width: 100%; padding: 9px 12px 9px 34px; border-radius: 11px;
        border: 1px solid var(--ios-separator); background: var(--ios-card);
        color: var(--ios-label); font-size: 13.5px; outline: none;
      }
      .ph-search-box input:focus { border-color: var(--ios-tint, #8E1F22); }
      .ph-list {
        display: grid; grid-template-columns: 1fr; gap: 10px;
      }
      @media (min-width: 640px) {
        .ph-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      }
      .ph-item {
        background: var(--ios-card); border: 1px solid var(--ios-separator);
        border-radius: 14px; padding: 14px 15px 11px; display: flex; flex-direction: column; gap: 7px;
      }
      .ph-item-verse {
        font-family: 'Newsreader', Georgia, "Times New Roman", serif;
        font-style: italic; font-size: 16px; line-height: 1.48; font-weight: 600;
        color: var(--ios-label); white-space: pre-line; margin: 0;
      }
      .ph-item-mean {
        font-size: 12.5px; line-height: 1.55; color: var(--ios-secondary); margin: 0; flex: 1;
      }
      .ph-item-foot {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        flex-wrap: wrap; padding-top: 8px; margin-top: 2px;
        border-top: 0.5px solid var(--ios-separator);
      }
      .ph-ghost {
        display: inline-flex; align-items: center; gap: 4px; padding: 4px 7px;
        border-radius: 8px; font-size: 11.5px; font-weight: 600; cursor: pointer;
        border: none; background: transparent; color: var(--ios-secondary);
        transition: background 0.14s ease, color 0.14s ease;
      }
      .ph-ghost:hover { background: var(--ios-fill); color: var(--ios-label); }
      .ph-btn {
        display: inline-flex; align-items: center; gap: 5px; border-radius: 10px;
        padding: 6px 11px; font-size: 12px; font-weight: 600; cursor: pointer;
        border: 1px solid var(--ios-separator); background: var(--ios-card);
        color: var(--ios-label); transition: opacity 0.15s;
      }
      .ph-btn:hover { opacity: 0.88; }
      .ph-btn-primary {
        background: var(--ios-tint, #8E1F22); color: #FFFFFF; border-color: transparent;
      }
      .ph-btn-jade {
        background: var(--ios-jade, #145C49); color: #FFFFFF; border-color: transparent;
      }
      .ph-fav-active { color: #B91C1C !important; background: rgba(185,28,28,0.08) !important; }
      .pm-option-btn {
        width: 100%; text-align: left; padding: 11px 13px; border-radius: 12px;
        border: 1px solid var(--ios-separator); background: var(--ios-card);
        color: var(--ios-label); font-size: 13.5px; line-height: 1.45; font-weight: 500;
        cursor: pointer; transition: border-color 0.15s ease;
      }
      .pm-option-btn:hover:not(:disabled) { border-color: var(--ios-tint); }
      .pm-option-btn.correct { background: rgba(13,110,85,0.12); border-color: #145C49; color: #145C49; font-weight: 700; }
      .pm-option-btn.wrong { background: rgba(185,28,28,0.10); border-color: #B91C1C; color: #B91C1C; }
      .pm-mode-card {
        flex: 1; min-width: 130px; padding: 10px 12px; border-radius: 12px;
        border: 1px solid var(--ios-separator); background: var(--ios-card);
        color: var(--ios-label); text-align: left; cursor: pointer;
      }
      .pm-mode-card.active {
        border-color: var(--ios-tint, #8E1F22);
        box-shadow: inset 0 0 0 1px var(--ios-tint, #8E1F22);
      }
    `;
    document.head.appendChild(st);
  }

  // ---- 3. Kho Ca dao Tục ngữ 2.0 State & Modal ----
  const hubState = {
    theme: 'all',
    query: '',
    favOnly: false,
    page: 1,
    dailyOffset: 0
  };

  function ensureModalDom() {
    let bd = document.getElementById('proverbs-hub-backdrop');
    if (bd) return bd;
    bd = document.createElement('div');
    bd.id = 'proverbs-hub-backdrop';
    bd.className = 'ph-backdrop';
    bd.setAttribute('role', 'dialog');
    bd.setAttribute('aria-modal', 'true');
    bd.setAttribute('aria-label', 'Kho Ca dao Tục ngữ 2.0');
    bd.innerHTML = `
      <div class="ph-dialog">
        <div class="ph-head">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="ios-squircle shrink-0" style="background: rgba(155,34,38,0.12); color: var(--ios-tint);">
              <i data-lucide="quote" class="w-4 h-4"></i>
            </span>
            <div class="min-w-0">
              <div class="editorial-serif text-[18px] font-bold truncate" style="color: var(--ios-label);">Kho Ca dao &amp; Tục ngữ</div>
              <div class="text-[12px] truncate" style="color: var(--ios-secondary);">360 câu chọn lọc theo 12 chủ đề</div>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" id="btn-ph-play-match" class="ph-btn ph-btn-jade">
              <i data-lucide="sparkles" class="w-3.5 h-3.5"></i><span>Ghép câu</span>
            </button>
            <button type="button" id="btn-close-ph" class="ph-btn" aria-label="Đóng Kho Ca dao">
              <i data-lucide="x" class="w-4 h-4"></i>
            </button>
          </div>
        </div>
        <div id="proverbs-hub-body" class="ph-body"></div>
      </div>
    `;
    document.body.appendChild(bd);

    bd.addEventListener('click', (e) => {
      if (e.target === bd || e.target.closest('#btn-close-ph')) {
        closeProverbsHub();
        return;
      }
      if (e.target.closest('#btn-ph-play-match')) {
        closeProverbsHub();
        openProverbMatchGame();
        return;
      }
      const themeBtn = e.target.closest('[data-ph-theme]');
      if (themeBtn) {
        hubState.theme = themeBtn.dataset.phTheme;
        hubState.favOnly = false;
        hubState.page = 1;
        renderProverbsHub();
        return;
      }
      if (e.target.closest('#btn-ph-fav-only')) {
        hubState.favOnly = !hubState.favOnly;
        hubState.page = 1;
        renderProverbsHub();
        return;
      }
      if (e.target.closest('#btn-ph-daily-shuffle')) {
        hubState.dailyOffset += 1;
        renderProverbsHub();
        return;
      }
      if (e.target.closest('#btn-ph-daily-png')) {
        const dp = getDailyProverb(hubState.dailyOffset);
        exportDailyProverbPng(dp);
        return;
      }
      const favBtn = e.target.closest('[data-ph-fav]');
      if (favBtn) {
        const id = favBtn.dataset.phFav;
        const favs = loadFavs();
        const idx = favs.indexOf(id);
        if (idx >= 0) favs.splice(idx, 1);
        else favs.push(id);
        saveFavs(favs);
        renderProverbsHub();
        if (typeof showToast === 'function') showToast(idx >= 0 ? 'Đã bỏ lưu câu ca dao' : 'Đã lưu vào Ca dao yêu thích');
        return;
      }
      const copyBtn = e.target.closest('[data-ph-copy]');
      if (copyBtn) {
        const prov = getProverbs().find(p => p.id === copyBtn.dataset.phCopy);
        if (prov) {
          const txt = `“${prov.verse}”\n— ${prov.meaning} (Nếp Việt)`;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(txt).catch(() => {});
          }
          if (typeof showToast === 'function') showToast('Đã sao chép câu ca dao – tục ngữ');
        }
        return;
      }
      const openCustomBtn = e.target.closest('[data-ph-custom]');
      if (openCustomBtn) {
        const cid = openCustomBtn.dataset.phCustom;
        closeProverbsHub();
        if (typeof selectCustom === 'function') selectCustom(cid);
        return;
      }
      if (e.target.closest('#btn-ph-more')) {
        hubState.page += 1;
        renderProverbsHub();
        return;
      }
    });

    bd.addEventListener('input', (e) => {
      if (e.target && e.target.id === 'ph-search-input') {
        hubState.query = e.target.value || '';
        hubState.page = 1;
        renderProverbsListOnly();
      }
    });

    return bd;
  }

  function getFilteredProverbs() {
    const all = getProverbs();
    const favs = new Set(loadFavs());
    const q = norm(hubState.query).trim();
    return all.filter(p => {
      if (hubState.favOnly && !favs.has(p.id)) return false;
      if (hubState.theme !== 'all' && p.theme !== hubState.theme) return false;
      if (q) {
        const blob = norm((p.verse || '') + ' ' + (p.meaning || '') + ' ' + (p.region || '') + ' ' + getThemeMeta(p.theme).label);
        if (!blob.includes(q)) return false;
      }
      return true;
    });
  }

  function buildListHtml() {
    const filtered = getFilteredProverbs();
    const favs = new Set(loadFavs());
    const shown = filtered.slice(0, hubState.page * PAGE_SIZE);
    const hasMore = filtered.length > shown.length;
    const customsMap = new Map(((window.NEPVIET_DATA && window.NEPVIET_DATA.CUSTOMS) || []).map(c => [c.id, c.title]));

    if (!shown.length) {
      return `<div class="text-center py-8 text-sm" style="color: var(--ios-secondary);">Không tìm thấy câu ca dao – tục ngữ phù hợp.</div>`;
    }

    return `
      <div class="flex items-center justify-between text-xs px-0.5" style="color: var(--ios-secondary);">
        <span>Hiển thị <strong>${shown.length}</strong> / <strong>${filtered.length}</strong> câu</span>
        <span>${hubState.favOnly ? 'Đang lọc mục yêu thích' : (hubState.theme === 'all' ? '12 chủ đề' : getThemeMeta(hubState.theme).label)}</span>
      </div>
      <div class="ph-list">
        ${shown.map(p => {
          const tm = getThemeMeta(p.theme);
          const isFav = favs.has(p.id);
          const cTitle = p.customId && customsMap.get(p.customId);
          return `
            <article class="ph-item">
              <div class="flex items-center justify-between gap-2 text-[11.5px]">
                <span class="font-semibold" style="color: var(--ios-tint);">${esc(tm.label)}</span>
                <span style="color: var(--ios-secondary);">${esc(p.type || 'Ca dao')} · ${esc(p.region || 'Toàn quốc')}</span>
              </div>
              <blockquote class="ph-item-verse">“${esc(p.verse)}”</blockquote>
              <p class="ph-item-mean">${esc(p.meaning)}</p>
              <div class="ph-item-foot">
                <div class="flex items-center gap-0.5">
                  <button type="button" class="ph-ghost ${isFav ? 'ph-fav-active' : ''}" data-ph-fav="${esc(p.id)}" title="Lưu yêu thích">
                    <i data-lucide="heart" class="w-3.5 h-3.5"></i><span>${isFav ? 'Đã lưu' : 'Lưu'}</span>
                  </button>
                  <button type="button" class="ph-ghost" data-ph-copy="${esc(p.id)}" title="Sao chép">
                    <i data-lucide="copy" class="w-3.5 h-3.5"></i><span>Chép</span>
                  </button>
                  <button type="button" class="ph-ghost" data-open-proverb-card="${esc(p.id)}" title="Tạo ảnh PNG">
                    <i data-lucide="image-down" class="w-3.5 h-3.5"></i><span>Ảnh</span>
                  </button>
                </div>
                ${cTitle ? `<button type="button" class="ph-ghost" style="color: var(--ios-jade);" data-ph-custom="${esc(p.customId)}" title="Xem phong tục liên quan"><i data-lucide="book-open" class="w-3.5 h-3.5"></i><span class="truncate max-w-[115px]">${esc(cTitle)}</span></button>` : ''}
              </div>
            </article>
          `;
        }).join('')}
      </div>
      ${hasMore ? `
        <div class="text-center pt-1">
          <button type="button" id="btn-ph-more" class="ph-btn ph-btn-primary">
            <span>Xem thêm (${filtered.length - shown.length} câu còn lại)</span>
          </button>
        </div>
      ` : ''}
    `;
  }

  function renderProverbsListOnly() {
    const wrap = document.getElementById('ph-list-container');
    if (!wrap) return;
    wrap.innerHTML = buildListHtml();
    if (typeof safeCreateIcons === 'function') safeCreateIcons();
  }

  function renderProverbsHub() {
    const body = document.getElementById('proverbs-hub-body');
    if (!body) return;
    const all = getProverbs();
    const favs = loadFavs();
    const daily = getDailyProverb(hubState.dailyOffset);
    const dailyTheme = daily ? getThemeMeta(daily.theme) : PROVERB_THEMES[0];
    const { display } = getTodayKey();

    const themeCounts = {};
    for (const p of all) themeCounts[p.theme] = (themeCounts[p.theme] || 0) + 1;

    body.innerHTML = `
      ${daily ? `
        <section class="ph-daily-card" aria-label="Mỗi ngày 1 câu tục ngữ">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <span class="text-[12px] font-semibold" style="color: var(--ios-tint);">Câu tục ngữ hôm nay, ${esc(display)}</span>
            <span class="text-[11.5px] font-medium" style="color: var(--ios-secondary);">${esc(dailyTheme.label)} · ${esc(daily.region)}</span>
          </div>
          <blockquote class="ph-daily-verse">“${esc(daily.verse)}”</blockquote>
          <p class="ph-daily-mean">${esc(daily.meaning)}</p>
          <div class="flex flex-wrap items-center gap-2 pt-1">
            <button type="button" id="btn-ph-daily-png" class="ph-btn ph-btn-primary">
              <i data-lucide="download" class="w-3.5 h-3.5"></i><span>Xuất thẻ ngày PNG</span>
            </button>
            <button type="button" class="ph-btn" data-open-proverb-card="${esc(daily.id)}">
              <i data-lucide="palette" class="w-3.5 h-3.5"></i><span>Đổi màu giấy</span>
            </button>
            <button type="button" id="btn-ph-daily-shuffle" class="ph-btn">
              <i data-lucide="rotate-cw" class="w-3.5 h-3.5"></i><span>Câu khác</span>
            </button>
            <button type="button" class="ph-btn ${favs.includes(daily.id) ? 'ph-fav-active' : ''}" data-ph-fav="${esc(daily.id)}">
              <i data-lucide="heart" class="w-3.5 h-3.5"></i><span>${favs.includes(daily.id) ? 'Đã lưu' : 'Lưu'}</span>
            </button>
          </div>
        </section>
      ` : ''}

      <div class="ph-search-row">
        <div class="ph-search-box">
          <i data-lucide="search" class="w-4 h-4" style="position:absolute; left:10px; top:50%; transform:translateY(-50%); color: var(--ios-secondary); pointer-events:none;"></i>
          <input id="ph-search-input" type="search" value="${esc(hubState.query)}" placeholder="Tìm trong ${all.length} câu ca dao, tục ngữ, giải nghĩa..." />
        </div>
        <button type="button" id="btn-ph-fav-only" class="ph-btn ${hubState.favOnly ? 'ph-fav-active' : ''}">
          <i data-lucide="heart" class="w-3.5 h-3.5"></i><span>Yêu thích (${favs.length})</span>
        </button>
      </div>

      <div class="ph-chip-bar" role="tablist" aria-label="12 chủ đề ca dao tục ngữ">
        <button type="button" class="ph-chip ${hubState.theme === 'all' && !hubState.favOnly ? 'active' : ''}" data-ph-theme="all">Tất cả (${all.length})</button>
        ${PROVERB_THEMES.map(t => `
          <button type="button" class="ph-chip ${hubState.theme === t.id && !hubState.favOnly ? 'active' : ''}" data-ph-theme="${t.id}">${esc(t.label)} (${themeCounts[t.id] || 0})</button>
        `).join('')}
      </div>

      <div id="ph-list-container" class="flex flex-col gap-3">
        ${buildListHtml()}
      </div>
    `;

    if (typeof safeCreateIcons === 'function') safeCreateIcons();
  }

  function openProverbsHub(initialTheme) {
    injectStyles();
    const bd = ensureModalDom();
    if (initialTheme && (initialTheme === 'all' || PROVERB_THEMES.some(t => t.id === initialTheme))) {
      hubState.theme = initialTheme;
      hubState.favOnly = false;
    }
    hubState.page = 1;
    renderProverbsHub();
    bd.classList.add('open');
  }

  function closeProverbsHub() {
    const bd = document.getElementById('proverbs-hub-backdrop');
    if (bd) bd.classList.remove('open');
  }

  window.openProverbsHub = openProverbsHub;
  window.closeProverbsHub = closeProverbsHub;

  // ---- 4. Mini-game "Ghép câu Ca dao" (Solo & Đấu trí Gia đình 2-4 người) ----
  const pmState = {
    active: false, // true when playing Ghép câu inside party tab
    phase: 'setup', // setup | playing | finish
    playerCount: 2, // 1 = Solo, 2-4 = Gia đình
    roundsPerPlayer: 4,
    theme: 'all',
    names: ['Ông / Bà', 'Bố / Mẹ', 'Anh / Chị', 'Em út'],
    players: [],
    questions: [],
    turnIdx: 0,
    picked: -1
  };
  window.__nepvietProverbMatchState = pmState;

  function splitProverbClauses(p) {
    const v = String(p.verse || '').trim();
    if (v.includes('\n')) {
      const parts = v.split('\n').map(x => x.trim()).filter(Boolean);
      if (parts.length >= 2) {
        return { first: parts[0], second: parts.slice(1).join(' / ') };
      }
    }
    const commaIdx = v.indexOf(',');
    if (commaIdx > 6 && commaIdx < v.length - 6) {
      return { first: v.slice(0, commaIdx + 1).trim(), second: v.slice(commaIdx + 1).trim() };
    }
    return null;
  }

  function buildProverbMatchPool(themeId) {
    const all = getProverbs();
    const parsed = [];
    for (const p of all) {
      const sp = splitProverbClauses(p);
      if (sp && sp.first.length >= 8 && sp.second.length >= 8) {
        parsed.push({ proverb: p, first: sp.first, second: sp.second });
      }
    }
    if (themeId && themeId !== 'all') {
      const sub = parsed.filter(x => x.proverb.theme === themeId);
      if (sub.length >= 6) return { filtered: sub, all: parsed };
    }
    return { filtered: parsed, all: parsed };
  }

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startProverbMatch() {
    const { filtered, all } = buildProverbMatchPool(pmState.theme);
    const totalTurns = Math.min(filtered.length, pmState.playerCount * pmState.roundsPerPlayer);
    const pickedPool = shuffleArr(filtered).slice(0, totalTurns);

    pmState.questions = pickedPool.map(item => {
      const sameTheme = all.filter(x => x.proverb.id !== item.proverb.id && x.proverb.theme === item.proverb.theme && x.second !== item.second);
      const others = all.filter(x => x.proverb.id !== item.proverb.id && x.second !== item.second);
      const distractorSrc = sameTheme.length >= 3 ? sameTheme : others;
      const distractors = shuffleArr(distractorSrc).slice(0, 3).map(x => x.second);
      const options = shuffleArr([item.second, ...distractors]);
      return {
        id: item.proverb.id,
        first: item.first,
        second: item.second,
        verse: item.proverb.verse,
        meaning: item.proverb.meaning,
        theme: item.proverb.theme,
        region: item.proverb.region,
        options,
        answer: options.indexOf(item.second)
      };
    });

    pmState.players = Array.from({ length: pmState.playerCount }, (_, i) => ({
      name: pmState.playerCount === 1 ? 'Người chơi' : ((pmState.names[i] || `Người chơi ${i + 1}`).trim() || `Người chơi ${i + 1}`),
      score: 0,
      correct: 0,
      streak: 0,
      maxStreak: 0
    }));
    pmState.turnIdx = 0;
    pmState.picked = -1;
    pmState.phase = 'playing';
    pmState.active = true;
    renderProverbMatchMode();
  }

  function exportProverbMatchPng() {
    if (!pmState.players.length) return;
    const ranked = pmState.players.slice().sort((a, b) => b.score - a.score || b.correct - a.correct);
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 0, 1350);
    grad.addColorStop(0, '#FBF6EC');
    grad.addColorStop(1, '#F1E2C6');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1350);

    ctx.strokeStyle = '#0D6E55';
    ctx.lineWidth = 8;
    ctx.strokeRect(42, 42, 996, 1266);
    ctx.strokeStyle = 'rgba(13,110,85,0.32)';
    ctx.lineWidth = 2;
    ctx.strokeRect(58, 58, 964, 1234);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#0D6E55';
    ctx.font = '700 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText('NẾP VIỆT · MINI-GAME GHÉP CÂU CA DAO', 540, 135);

    ctx.fillStyle = '#1E1610';
    ctx.font = '700 54px Georgia, "Times New Roman", serif';
    ctx.fillText('BẢNG VÀNG CA DAO', 540, 222);

    ctx.fillStyle = '#6E5F52';
    ctx.font = '500 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(`Chủ đề: ${pmState.theme === 'all' ? 'Tổng hợp 12 chủ đề' : getThemeMeta(pmState.theme).label} · ${pmState.questions.length} câu`, 540, 272);

    let y = 370;
    ranked.forEach((pl, idx) => {
      ctx.fillStyle = idx === 0 ? 'rgba(13,110,85,0.12)' : 'rgba(255,255,255,0.72)';
      ctx.beginPath();
      ctx.roundRect(110, y, 860, 130, 22);
      ctx.fill();
      ctx.strokeStyle = idx === 0 ? '#0D6E55' : 'rgba(13,110,85,0.22)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = idx === 0 ? '#0D6E55' : '#1E1610';
      ctx.font = '700 34px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(`#${idx + 1}  ${pl.name}`, 150, y + 60);
      ctx.fillStyle = '#5C4D42';
      ctx.font = '400 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(`Đúng ${pl.correct}/${pmState.roundsPerPlayer} câu · Chuỗi cao nhất: ${pl.maxStreak}`, 150, y + 102);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#9B2226';
      ctx.font = '700 42px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(`${pl.score} đ`, 930, y + 78);
      y += 156;
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = '#6E5F52';
    ctx.font = '400 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText('Nếp Việt v13.5.5 · Bách khoa Phong tục & Di sản Việt Nam', 540, 1225);

    const a = document.createElement('a');
    a.download = 'nepviet-bang-vang-ghep-ca-dao.png';
    a.href = canvas.toDataURL('image/png');
    document.body.appendChild(a);
    a.click();
    a.remove();
    if (typeof showToast === 'function') showToast('Đã tải Bảng Vàng Ghép câu Ca dao (PNG)!');
  }

  function renderProverbMatchMode() {
    const qBody = document.getElementById('quiz-body');
    if (!qBody) return;
    const modeBar = typeof window.buildStudyModeBarHtml === 'function' ? window.buildStudyModeBarHtml() : '';

    if (pmState.phase === 'setup') {
      qBody.innerHTML = `
        ${modeBar}
        <div class="flex gap-2 mb-3">
          <button type="button" class="pm-mode-card" data-party-submode="quiz">
            <div class="text-[12.5px] font-bold">Trắc nghiệm Di sản</div>
            <div class="text-[11px]" style="color: var(--ios-secondary);">200 câu hỏi văn hóa & tình huống</div>
          </button>
          <button type="button" class="pm-mode-card active" data-party-submode="proverb-match">
            <div class="text-[12.5px] font-bold" style="color: var(--ios-tint);">Ghép câu Ca dao</div>
            <div class="text-[11px]" style="color: var(--ios-secondary);">Nối vế 360 câu · 1–4 người</div>
          </button>
        </div>

        <div class="p-3.5 rounded-2xl mb-3" style="background: var(--ios-card); border: 1px solid var(--ios-separator);">
          <div class="text-xs font-bold mb-2" style="color: var(--ios-label);">Số người chơi</div>
          <div class="flex gap-1.5 mb-3">
            ${[1, 2, 3, 4].map(n => `
              <button type="button" data-pm-count="${n}" class="flex-1 py-2 rounded-xl text-xs font-semibold" style="background: ${pmState.playerCount === n ? 'var(--ios-tint)' : 'var(--ios-fill)'}; color: ${pmState.playerCount === n ? '#fff' : 'var(--ios-label)'};">${n === 1 ? 'Chơi đơn' : `${n} người`}</button>
            `).join('')}
          </div>

          ${pmState.playerCount > 1 ? `
            <div class="text-xs font-bold mb-1.5" style="color: var(--ios-label);">Tên thành viên</div>
            <div class="grid grid-cols-2 gap-2 mb-3">
              ${Array.from({ length: pmState.playerCount }, (_, i) => `
                <input type="text" data-pm-name="${i}" value="${esc(pmState.names[i] || `Người chơi ${i + 1}`)}" class="px-2.5 py-2 rounded-xl text-xs" style="background: var(--ios-bg); border: 1px solid var(--ios-separator); color: var(--ios-label);" />
              `).join('')}
            </div>
          ` : ''}

          <div class="text-xs font-bold mb-1.5" style="color: var(--ios-label);">Chủ đề Ca dao – Tục ngữ</div>
          <select id="pm-theme-select" class="w-full px-3 py-2 rounded-xl text-xs mb-3" style="background: var(--ios-bg); border: 1px solid var(--ios-separator); color: var(--ios-label);">
            <option value="all" ${pmState.theme === 'all' ? 'selected' : ''}>Tổng hợp tất cả 12 chủ đề</option>
            ${PROVERB_THEMES.map(t => `<option value="${t.id}" ${pmState.theme === t.id ? 'selected' : ''}>${esc(t.label)}</option>`).join('')}
          </select>

          <button type="button" id="btn-pm-start" class="w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5" style="background: var(--ios-jade); color: #fff;">
            <i data-lucide="play" class="w-3.5 h-3.5"></i><span>Bắt đầu Ghép câu Ca dao (${pmState.playerCount * pmState.roundsPerPlayer} lượt)</span>
          </button>
        </div>
      `;
      if (typeof safeCreateIcons === 'function') safeCreateIcons();
      return;
    }

    if (pmState.phase === 'playing') {
      const q = pmState.questions[pmState.turnIdx];
      const plIdx = pmState.turnIdx % pmState.players.length;
      const pl = pmState.players[plIdx];
      const tm = getThemeMeta(q.theme);
      const answered = pmState.picked >= 0;

      qBody.innerHTML = `
        ${modeBar}
        <div class="flex items-center justify-between gap-2 mb-2 px-1">
          <div class="text-xs font-bold" style="color: var(--ios-tint);">Lượt ${pmState.turnIdx + 1}/${pmState.questions.length} · ${esc(pl.name)}</div>
          <div class="text-xs font-semibold" style="color: var(--ios-jade);">${pl.score} điểm${pl.streak >= 2 ? ` · 🔥${pl.streak}` : ''}</div>
        </div>

        <div class="p-4 rounded-2xl mb-3" style="background: var(--ios-card); border: 1px solid var(--ios-separator);">
          <div class="flex items-center justify-between mb-2">
            <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full" style="background: ${tm.color}18; color: ${tm.color};">${esc(tm.label)} · ${esc(q.region || 'Toàn quốc')}</span>
            <span class="text-[11px]" style="color: var(--ios-secondary);">Chọn vế tiếp theo</span>
          </div>
          <div class="text-[16px] font-bold italic leading-relaxed" style="font-family: 'Newsreader', Georgia, serif; color: var(--ios-label);">
            “${esc(q.first)} …”
          </div>
        </div>

        <div class="flex flex-col gap-2 mb-3">
          ${q.options.map((opt, idx) => {
            let cls = 'pm-option-btn';
            if (answered) {
              if (idx === q.answer) cls += ' correct';
              else if (idx === pmState.picked) cls += ' wrong';
            }
            return `
              <button type="button" class="${cls}" data-pm-pick="${idx}" ${answered ? 'disabled' : ''}>
                <span class="font-bold mr-1.5">${String.fromCharCode(65 + idx)}.</span>${esc(opt)}
              </button>
            `;
          }).join('')}
        </div>

        ${answered ? `
          <div class="p-3 rounded-xl mb-3 text-xs leading-relaxed" style="background: rgba(13,110,85,0.08); border: 1px solid rgba(13,110,85,0.22); color: var(--ios-label);">
            <div class="font-bold mb-1" style="color: ${pmState.picked === q.answer ? '#0D6E55' : '#DC2626'};">
              ${pmState.picked === q.answer ? 'Chính xác! +10 điểm' : 'Chưa đúng — Câu trọn vẹn:'}
            </div>
            <div class="italic font-semibold mb-1" style="white-space: pre-line;">“${esc(q.verse)}”</div>
            <div style="color: var(--ios-secondary);">${esc(q.meaning)}</div>
          </div>
          <button type="button" id="btn-pm-next" class="w-full py-2.5 rounded-xl text-xs font-bold" style="background: var(--ios-tint); color: #fff;">
            ${pmState.turnIdx + 1 >= pmState.questions.length ? 'Xem Bảng Vàng Ca dao' : 'Câu tiếp theo'}
          </button>
        ` : ''}
      `;
      if (typeof safeCreateIcons === 'function') safeCreateIcons();
      return;
    }

    // Finish phase
    const ranked = pmState.players.slice().sort((a, b) => b.score - a.score || b.correct - a.correct);
    qBody.innerHTML = `
      ${modeBar}
      <div class="p-4 rounded-2xl text-center mb-3" style="background: var(--ios-card); border: 1px solid var(--ios-separator);">
        <div class="text-xs font-bold uppercase tracking-wide mb-1" style="color: var(--ios-jade);">Hoàn thành Ghép câu Ca dao</div>
        <div class="text-lg font-bold mb-3" style="color: var(--ios-label);">🏆 ${esc(ranked[0].name)} dẫn đầu (${ranked[0].score} điểm)</div>
        <div class="flex flex-col gap-2 text-left mb-3">
          ${ranked.map((pl, idx) => `
            <div class="flex items-center justify-between px-3 py-2 rounded-xl" style="background: var(--ios-bg);">
              <div>
                <div class="text-xs font-bold" style="color: var(--ios-label);">#${idx + 1} ${esc(pl.name)}</div>
                <div class="text-[11px]" style="color: var(--ios-secondary);">Đúng ${pl.correct}/${pmState.roundsPerPlayer} câu · Chuỗi: ${pl.maxStreak}</div>
              </div>
              <div class="text-sm font-bold" style="color: var(--ios-tint);">${pl.score} đ</div>
            </div>
          `).join('')}
        </div>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" id="btn-pm-export-png" class="py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5" style="background: var(--ios-jade); color: #fff;">
            <i data-lucide="download" class="w-3.5 h-3.5"></i><span>Tải Bảng Vàng PNG</span>
          </button>
          <button type="button" id="btn-pm-restart" class="py-2.5 rounded-xl text-xs font-semibold" style="background: var(--ios-fill); color: var(--ios-label);">Chơi ván mới</button>
        </div>
      </div>
    `;
    if (typeof safeCreateIcons === 'function') safeCreateIcons();
  }

  function openProverbMatchGame() {
    injectStyles();
    pmState.active = true;
    pmState.phase = 'setup';
    if (typeof studyState !== 'undefined') studyState.mode = 'party';
    if (typeof setQuizOpen === 'function') setQuizOpen(true);
    else if (typeof window.renderQuiz === 'function') window.renderQuiz();
  }
  window.openProverbMatchGame = openProverbMatchGame;

  // ---- 5. Hook into Study/Party Mode & Global Clicks ----
  function wirePartyIntegration() {
    injectStyles();
    const prevRenderQuiz = window.renderQuiz;
    if (typeof prevRenderQuiz === 'function' && !window.__proverbMatchWrapped) {
      window.__proverbMatchWrapped = true;
      window.renderQuiz = function () {
        if (typeof studyState !== 'undefined' && studyState.mode === 'party' && pmState.active) {
          renderProverbMatchMode();
          return;
        }
        const res = prevRenderQuiz.apply(this, arguments);
        // Inject mode switcher banner into Party setup screen when in classic party quiz
        if (typeof studyState !== 'undefined' && studyState.mode === 'party' && !pmState.active) {
          const qBody = document.getElementById('quiz-body');
          const seg = qBody && qBody.querySelector('.ios-segmented');
          if (seg && !qBody.querySelector('[data-party-submode]')) {
            const switcher = document.createElement('div');
            switcher.className = 'flex gap-2 mb-3';
            switcher.innerHTML = `
              <button type="button" class="pm-mode-card active" data-party-submode="quiz">
                <div class="text-[12.5px] font-bold" style="color: var(--ios-tint);">Trắc nghiệm Di sản</div>
                <div class="text-[11px]" style="color: var(--ios-secondary);">200 câu hỏi văn hóa & tình huống</div>
              </button>
              <button type="button" class="pm-mode-card" data-party-submode="proverb-match">
                <div class="text-[12.5px] font-bold">Ghép câu Ca dao</div>
                <div class="text-[11px]" style="color: var(--ios-secondary);">Nối vế 360 câu · 1–4 người</div>
              </button>
            `;
            seg.insertAdjacentElement('afterend', switcher);
          }
        }
        return res;
      };
    }

    const qBody = document.getElementById('quiz-body');
    if (qBody && !qBody.__pmBound) {
      qBody.__pmBound = true;
      qBody.addEventListener('click', (e) => {
        const subBtn = e.target.closest('[data-party-submode]');
        if (subBtn) {
          pmState.active = subBtn.dataset.partySubmode === 'proverb-match';
          pmState.phase = 'setup';
          if (typeof window.renderQuiz === 'function') window.renderQuiz();
          return;
        }
        if (!pmState.active) return;

        const cntBtn = e.target.closest('[data-pm-count]');
        if (cntBtn) {
          pmState.playerCount = Number(cntBtn.dataset.pmCount) || 2;
          renderProverbMatchMode();
          return;
        }
        if (e.target.closest('#btn-pm-start')) {
          startProverbMatch();
          return;
        }
        const pickBtn = e.target.closest('[data-pm-pick]');
        if (pickBtn && pmState.phase === 'playing' && pmState.picked < 0) {
          const idx = Number(pickBtn.dataset.pmPick);
          pmState.picked = idx;
          const q = pmState.questions[pmState.turnIdx];
          const pl = pmState.players[pmState.turnIdx % pmState.players.length];
          if (idx === q.answer) {
            pl.correct += 1;
            pl.streak += 1;
            if (pl.streak > pl.maxStreak) pl.maxStreak = pl.streak;
            pl.score += 10 + (pl.streak >= 2 ? 5 : 0);
          } else {
            pl.streak = 0;
          }
          renderProverbMatchMode();
          return;
        }
        if (e.target.closest('#btn-pm-next')) {
          if (pmState.turnIdx + 1 >= pmState.questions.length) {
            pmState.phase = 'finish';
          } else {
            pmState.turnIdx += 1;
            pmState.picked = -1;
          }
          renderProverbMatchMode();
          return;
        }
        if (e.target.closest('#btn-pm-export-png')) {
          exportProverbMatchPng();
          return;
        }
        if (e.target.closest('#btn-pm-restart')) {
          pmState.phase = 'setup';
          renderProverbMatchMode();
          return;
        }
      });

      qBody.addEventListener('input', (e) => {
        if (!pmState.active) return;
        const nameInp = e.target.closest('[data-pm-name]');
        if (nameInp) {
          const i = Number(nameInp.dataset.pmName);
          pmState.names[i] = nameInp.value;
        }
      });

      qBody.addEventListener('change', (e) => {
        if (e.target && e.target.id === 'pm-theme-select') {
          pmState.theme = e.target.value || 'all';
        }
      });
    }
  }

  document.addEventListener('click', (e) => {
    const hubBtn = e.target.closest('[data-open-proverbs-hub]');
    if (hubBtn) {
      openProverbsHub(hubBtn.dataset.openProverbsHub || 'all');
      return;
    }
    if (e.target.closest('[data-open-proverb-match]')) {
      openProverbMatchGame();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const bd = document.getElementById('proverbs-hub-backdrop');
      if (bd && bd.classList.contains('open')) closeProverbsHub();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wirePartyIntegration);
  } else {
    wirePartyIntegration();
  }
})();
