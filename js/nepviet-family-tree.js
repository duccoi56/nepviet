/* === ĐỢT AB (v13.5.5): SƠ ĐỒ CÂY GIA PHẢ TƯƠNG TÁC & XƯNG HÔ TRỰC QUAN 3 MIỀN === */
(function () {
  'use strict';

  const TREE_REGIONS = [
    { id: 'bac', label: 'Miền Bắc' },
    { id: 'trung', label: 'Miền Trung' },
    { id: 'nam', label: 'Miền Nam' }
  ];

  const TREE_BRANCHES = [
    { id: 'noi', label: 'Bên Nội (Họ Cha)', desc: '5 đời trực hệ & bàng hệ bên nhà cha' },
    { id: 'ngoai', label: 'Bên Ngoại (Họ Mẹ)', desc: '5 đời bên nhà mẹ, cậu mợ & dì dượng' },
    { id: 'thonggia', label: 'Thông gia & Hôn nhân', desc: 'Quan hệ nhà vợ, nhà chồng & thông gia' }
  ];

  /* Tọa độ chuẩn hóa trên viewBox 0 0 700 470 (5 tầng thế hệ: y=46, 136, 232, 330, 418) */
  const BRANCH_DATA = {
    noi: {
      generations: [
        { y: 46, tag: 'Đời +3', name: 'Cụ' },
        { y: 136, tag: 'Đời +2', name: 'Ông Bà' },
        { y: 232, tag: 'Đời +1', name: 'Cha & Cô Chú Bác' },
        { y: 330, tag: 'Đời 0', name: 'Thế hệ Tôi' },
        { y: 418, tag: 'Đời -1/-2', name: 'Con Cháu' }
      ],
      nodes: [
        {
          id: 'cu-noi', x: 350, y: 46, gen: '+3', kind: 'ancestor',
          relation: 'Cha mẹ của ông nội',
          bac: 'Cụ ông / Cụ bà', trung: 'Ông cố / Bà cố', nam: 'Ông cố / Bà cố',
          callThem: 'Cụ (Bắc) · Ông cố / Bà cố (Trung, Nam)',
          theyCallMe: 'Chắt (Bắc) · Cháu cố (Nam)',
          note: 'Bậc cao nhất thường gặp trong ngũ đại đồng đường; ngày Tết con cháu lễ chúc thọ đầu tiên.',
          path: ['toi', 'bo', 'ong-noi', 'cu-noi']
        },
        {
          id: 'ong-noi', x: 268, y: 136, gen: '+2', kind: 'direct',
          relation: 'Cha của bố',
          bac: 'Ông nội', trung: 'Ông nội', nam: 'Ông nội',
          callThem: 'Ông nội',
          theyCallMe: 'Cháu nội',
          note: 'Giữ vai trò trưởng bối chủ đạo trong giỗ chạp và lễ tết bên nội.',
          path: ['toi', 'bo', 'ong-noi']
        },
        {
          id: 'ba-noi', x: 432, y: 136, gen: '+2', kind: 'direct',
          relation: 'Mẹ của bố',
          bac: 'Bà nội', trung: 'Bà nội / Mệ nội', nam: 'Bà nội',
          callThem: 'Bà nội',
          theyCallMe: 'Cháu nội',
          note: 'Ở một số vùng Bắc Bộ xưa có thể gọi thân mật là “đẻ” hoặc “bà”, nay thống nhất gọi Bà nội.',
          path: ['toi', 'bo', 'ba-noi']
        },
        {
          id: 'bac-trai', x: 112, y: 232, gen: '+1', kind: 'branch',
          relation: 'Anh trai của bố',
          bac: 'Bác trai', trung: 'Bác trai', nam: 'Bác (Bác Hai/Ba)',
          callThem: 'Bác',
          theyCallMe: 'Cháu',
          note: 'Miền Bắc gọi cả vợ chồng anh trai bố là Bác; miền Nam gọi kèm thứ tự (Bác Hai, Bác Ba…).',
          path: ['toi', 'bo', 'ong-noi', 'bac-trai']
        },
        {
          id: 'bac-gai', x: 212, y: 232, gen: '+1', kind: 'marriage',
          relation: 'Vợ của anh trai bố',
          bac: 'Bác gái', trung: 'Bác gái', nam: 'Bác gái',
          callThem: 'Bác gái',
          theyCallMe: 'Cháu',
          note: 'Chị dâu của bố, ngang hàng tôn kính với bác trai trong mọi dịp lễ gia tộc.',
          path: ['toi', 'bo', 'ong-noi', 'bac-trai', 'bac-gai']
        },
        {
          id: 'bo', x: 350, y: 232, gen: '+1', kind: 'direct',
          relation: 'Cha ruột',
          bac: 'Bố / Thầy', trung: 'Ba / Cha / Bọ', nam: 'Ba / Tía',
          callThem: 'Bố (Bắc) · Ba / Cha (Trung) · Ba / Tía (Nam)',
          theyCallMe: 'Con',
          note: 'Từ “Thầy” phổ biến ở Bắc Bộ xưa; “Tía” là nét thân thương đặc trưng của Nam Bộ.',
          path: ['toi', 'bo']
        },
        {
          id: 'chu', x: 472, y: 232, gen: '+1', kind: 'branch',
          relation: 'Em trai của bố',
          bac: 'Chú', trung: 'Chú', nam: 'Chú (Chú Tư/Năm)',
          callThem: 'Chú',
          theyCallMe: 'Cháu',
          note: 'Cả 3 miền đều gọi là Chú; miền Nam hay gắn thêm thứ bậc sau danh xưng.',
          path: ['toi', 'bo', 'ong-noi', 'chu']
        },
        {
          id: 'thim', x: 562, y: 232, gen: '+1', kind: 'marriage',
          relation: 'Vợ của em trai bố',
          bac: 'Thím', trung: 'Thím', nam: 'Thím',
          callThem: 'Thím',
          theyCallMe: 'Cháu',
          note: 'Vợ của chú ruột; trong lễ Tết, cháu nhỏ thường chúc Tết Chú – Thím liền một cặp.',
          path: ['toi', 'bo', 'ong-noi', 'chu', 'thim']
        },
        {
          id: 'co', x: 644, y: 232, gen: '+1', kind: 'branch',
          relation: 'Em gái (hoặc chị gái) của bố',
          bac: 'Cô (em) / Bác gái (chị)', trung: 'O / Cô', nam: 'Cô',
          callThem: 'Cô (Bắc gọi chị bố là Bác gái)',
          theyCallMe: 'Cháu',
          note: 'Điểm khác biệt quan trọng: miền Bắc phân biệt chị gái bố là Bác, còn Trung – Nam gọi chung là Cô.',
          path: ['toi', 'bo', 'ong-noi', 'co']
        },
        {
          id: 'anh-ho-noi', x: 112, y: 330, gen: '0', kind: 'branch',
          relation: 'Con của bác trai (anh bố)',
          bac: 'Anh / Chị họ (theo vai)', trung: 'Anh / Chị họ', nam: 'Anh / Chị (hoặc Em theo tuổi)',
          callThem: 'Anh / Chị (Bắc theo vai cha mẹ)',
          theyCallMe: 'Em',
          note: 'Quy tắc vàng miền Bắc: “Con nhà bác luôn là anh/chị dù nhỏ tuổi hơn”; miền Nam thường gọi theo tuổi thực.',
          path: ['toi', 'bo', 'ong-noi', 'bac-trai', 'anh-ho-noi']
        },
        {
          id: 'anh-ruot', x: 228, y: 330, gen: '0', kind: 'direct',
          relation: 'Anh/chị cùng cha mẹ',
          bac: 'Anh cả / Chị cả', trung: 'Anh cả / Anh hai', nam: 'Anh Hai / Chị Hai',
          callThem: 'Anh / Chị',
          theyCallMe: 'Em',
          note: 'Miền Nam gọi con đầu lòng là Hai (kiêng gọi Một/Cả theo tục khai hoang phương Nam).',
          path: ['toi', 'bo', 'anh-ruot']
        },
        {
          id: 'toi', x: 350, y: 330, gen: '0', kind: 'self',
          relation: 'Gốc tham chiếu (Bản thân)',
          bac: 'Tôi / Con / Cháu', trung: 'Tôi / Con / Cháu', nam: 'Tôi / Con / Cháu',
          callThem: 'Điểm gốc để tính toàn bộ vai vế',
          theyCallMe: 'Tùy bậc trên gọi Con/Cháu, bậc dưới gọi Anh/Chị/Cô/Chú',
          note: 'Chọn bất kỳ ô họ hàng nào xung quanh để xem ngay đường nối huyết thống và cách xưng hô 3 miền.',
          path: ['toi']
        },
        {
          id: 'vo-chong', x: 468, y: 330, gen: '0', kind: 'marriage',
          relation: 'Bạn đời (Vợ / Chồng)',
          bac: 'Vợ / Chồng (Anh – Em)', trung: 'Vợ / Chồng (Anh – Em)', nam: 'Vợ / Chồng (Anh – Em)',
          callThem: 'Anh – Em (hoặc Mình – Ta)',
          theyCallMe: 'Em – Anh',
          note: 'Khi có con nhỏ, nhiều gia đình Việt quen gọi nhau theo tên con (Bố nó / Mẹ nó / Ba bé…).',
          path: ['toi', 'vo-chong']
        },
        {
          id: 'em-ho-noi', x: 590, y: 330, gen: '0', kind: 'branch',
          relation: 'Con của chú hoặc cô',
          bac: 'Em họ (theo vai)', trung: 'Em họ', nam: 'Em / Anh Chị (theo tuổi)',
          callThem: 'Em họ (Bắc theo vai chú/cô)',
          theyCallMe: 'Anh / Chị',
          note: 'Chồng của cô ở miền Bắc gọi là Chú, còn miền Trung và Nam gọi là Dượng.',
          path: ['toi', 'bo', 'ong-noi', 'chu', 'em-ho-noi']
        },
        {
          id: 'con-ruot', x: 350, y: 418, gen: '-1', kind: 'direct',
          relation: 'Con trai / Con gái ruột',
          bac: 'Con', trung: 'Con', nam: 'Con',
          callThem: 'Con (xưng Bố/Mẹ hoặc Ba/Má)',
          theyCallMe: 'Bố / Mẹ · Ba / Má',
          note: 'Trong giao tiếp với họ hàng, con cháu luôn xưng “cháu” (Bắc) hoặc “con” (Nam) với bậc cô chú bác.',
          path: ['toi', 'con-ruot']
        },
        {
          id: 'chau-noi', x: 510, y: 418, gen: '-2', kind: 'direct',
          relation: 'Con của con trai',
          bac: 'Cháu nội', trung: 'Cháu nội', nam: 'Cháu nội',
          callThem: 'Cháu nội',
          theyCallMe: 'Ông nội / Bà nội',
          note: 'Thế hệ nối dõi trực hệ bên nội; lễ đầy tháng và thôi nôi thường do hai bên nội ngoại cùng chuẩn bị.',
          path: ['toi', 'con-ruot', 'chau-noi']
        },
        {
          id: 'chau-ruot', x: 200, y: 418, gen: '-1', kind: 'branch',
          relation: 'Con của anh/chị/em ruột',
          bac: 'Cháu', trung: 'Cháu', nam: 'Cháu (xưng Con)',
          callThem: 'Cháu',
          theyCallMe: 'Bác / Chú / Cô (Bắc) · Cô / Chú / Cậu / Dì',
          note: 'Miền Nam cháu thường xưng “con” với cô chú bác cậu dì để thể hiện sự gần gũi ruột thịt.',
          path: ['toi', 'bo', 'anh-ruot', 'chau-ruot']
        }
      ],
      edges: [
        { from: 'cu-noi', to: 'ong-noi', type: 'blood' },
        { from: 'ong-noi', to: 'ba-noi', type: 'marriage' },
        { from: 'ong-noi', to: 'bac-trai', type: 'blood' },
        { from: 'bac-trai', to: 'bac-gai', type: 'marriage' },
        { from: 'ong-noi', to: 'bo', type: 'blood' },
        { from: 'ong-noi', to: 'chu', type: 'blood' },
        { from: 'chu', to: 'thim', type: 'marriage' },
        { from: 'ong-noi', to: 'co', type: 'blood' },
        { from: 'bac-trai', to: 'anh-ho-noi', type: 'blood' },
        { from: 'bo', to: 'anh-ruot', type: 'blood' },
        { from: 'bo', to: 'toi', type: 'blood' },
        { from: 'toi', to: 'vo-chong', type: 'marriage' },
        { from: 'chu', to: 'em-ho-noi', type: 'blood' },
        { from: 'anh-ruot', to: 'chau-ruot', type: 'blood' },
        { from: 'toi', to: 'con-ruot', type: 'blood' },
        { from: 'con-ruot', to: 'chau-noi', type: 'blood' }
      ]
    },

    ngoai: {
      generations: [
        { y: 46, tag: 'Đời +3', name: 'Cụ Ngoại' },
        { y: 136, tag: 'Đời +2', name: 'Ông Bà Ngoại' },
        { y: 232, tag: 'Đời +1', name: 'Mẹ & Cậu Mợ Dì Dượng' },
        { y: 330, tag: 'Đời 0', name: 'Thế hệ Tôi' },
        { y: 418, tag: 'Đời -1', name: 'Con Cháu Ngoại' }
      ],
      nodes: [
        {
          id: 'cu-ngoai', x: 350, y: 46, gen: '+3', kind: 'ancestor',
          relation: 'Cha mẹ của ông/bà ngoại',
          bac: 'Cụ ngoại', trung: 'Ông cố / Bà cố ngoại', nam: 'Ông cố / Bà cố ngoại',
          callThem: 'Cụ ngoại (Bắc) · Ông bà cố ngoại (Trung, Nam)',
          theyCallMe: 'Chắt ngoại (Bắc) · Cháu cố ngoại (Nam)',
          note: 'Tôn xưng kính trọng bậc cao nhất bên họ mẹ.',
          path: ['toi', 'me', 'ong-ngoai', 'cu-ngoai']
        },
        {
          id: 'ong-ngoai', x: 268, y: 136, gen: '+2', kind: 'direct',
          relation: 'Cha của mẹ',
          bac: 'Ông ngoại', trung: 'Ông ngoại', nam: 'Ông ngoại',
          callThem: 'Ông ngoại',
          theyCallMe: 'Cháu ngoại',
          note: 'Trong tục Việt “Mùng Một Tết cha, Mùng Hai Tết mẹ”, Mùng Hai là dịp về chúc Tết Ông Bà ngoại.',
          path: ['toi', 'me', 'ong-ngoai']
        },
        {
          id: 'ba-ngoai', x: 432, y: 136, gen: '+2', kind: 'direct',
          relation: 'Mẹ của mẹ',
          bac: 'Bà ngoại', trung: 'Bà ngoại / Mệ ngoại', nam: 'Bà ngoại',
          callThem: 'Bà ngoại',
          theyCallMe: 'Cháu ngoại',
          note: 'Người gắn bó đặc biệt gần gũi với tuổi thơ nhiều thế hệ người Việt.',
          path: ['toi', 'me', 'ba-ngoai']
        },
        {
          id: 'bac-ngoai', x: 112, y: 232, gen: '+1', kind: 'branch',
          relation: 'Chị gái của mẹ',
          bac: 'Bác gái', trung: 'Bác / Dì', nam: 'Dì (Dì Hai/Ba)',
          callThem: 'Bác gái (Bắc) · Dì (Nam)',
          theyCallMe: 'Cháu (Bắc) · Con (Nam)',
          note: 'Miền Bắc gọi chị của mẹ là Bác gái; miền Nam gọi chung cả chị lẫn em gái của mẹ là Dì.',
          path: ['toi', 'me', 'ong-ngoai', 'bac-ngoai']
        },
        {
          id: 'cau', x: 222, y: 232, gen: '+1', kind: 'branch',
          relation: 'Anh hoặc em trai của mẹ',
          bac: 'Cậu (em) / Bác (anh)', trung: 'Cậu', nam: 'Cậu (Cậu Hai/Ba…)',
          callThem: 'Cậu (Bắc gọi anh mẹ là Bác)',
          theyCallMe: 'Cháu',
          note: 'Miền Bắc phân biệt anh trai mẹ là Bác, em trai mẹ là Cậu; Trung – Nam gọi chung là Cậu.',
          path: ['toi', 'me', 'ong-ngoai', 'cau']
        },
        {
          id: 'mo', x: 312, y: 232, gen: '+1', kind: 'marriage',
          relation: 'Vợ của cậu ruột',
          bac: 'Mợ', trung: 'Mợ', nam: 'Mợ',
          callThem: 'Mợ',
          theyCallMe: 'Cháu',
          note: 'Cặp danh xưng “Cậu – Mợ” thống nhất gần như tuyệt đối trên cả ba miền Việt Nam.',
          path: ['toi', 'me', 'ong-ngoai', 'cau', 'mo']
        },
        {
          id: 'me', x: 422, y: 232, gen: '+1', kind: 'direct',
          relation: 'Mẹ ruột',
          bac: 'Mẹ / U / Bu', trung: 'Mạ / Mẹ', nam: 'Má',
          callThem: 'Mẹ (Bắc) · Mạ (Trung) · Má (Nam)',
          theyCallMe: 'Con',
          note: 'Xưa Bắc Bộ còn gọi là U, Bu, Bầm; Huế gọi là Mạ; Nam Bộ thân thương gọi là Má.',
          path: ['toi', 'me']
        },
        {
          id: 'di', x: 534, y: 232, gen: '+1', kind: 'branch',
          relation: 'Em gái của mẹ',
          bac: 'Dì', trung: 'Dì', nam: 'Dì',
          callThem: 'Dì',
          theyCallMe: 'Cháu',
          note: '“Sẩy cha ăn cơm với cá, sẩy mẹ liếm lá đầu đường” — Dì luôn là chỗ dựa tình cảm lớn bên ngoại.',
          path: ['toi', 'me', 'ong-ngoai', 'di']
        },
        {
          id: 'duong', x: 634, y: 232, gen: '+1', kind: 'marriage',
          relation: 'Chồng của dì ruột',
          bac: 'Chú / Dượng', trung: 'Dượng', nam: 'Dượng',
          callThem: 'Chú hoặc Dượng (Bắc) · Dượng (Trung, Nam)',
          theyCallMe: 'Cháu',
          note: 'Miền Bắc thường gọi thân mật chồng dì là Chú; miền Trung và Nam gọi chuẩn là Dượng.',
          path: ['toi', 'me', 'ong-ngoai', 'di', 'duong']
        },
        {
          id: 'con-cau', x: 222, y: 330, gen: '0', kind: 'branch',
          relation: 'Con của cậu mợ (anh chị em họ ngoại)',
          bac: 'Anh/Chị/Em họ (theo vai)', trung: 'Anh/Chị/Em họ', nam: 'Anh/Chị/Em họ (theo tuổi)',
          callThem: 'Gọi theo vai mẹ–cậu (Bắc) hoặc tuổi thực (Nam)',
          theyCallMe: 'Em / Anh / Chị',
          note: 'Dân gian có câu “Con cô con cậu” chỉ mối quan hệ anh chị em họ giữa nhà nội và nhà ngoại.',
          path: ['toi', 'me', 'ong-ngoai', 'cau', 'con-cau']
        },
        {
          id: 'toi', x: 422, y: 330, gen: '0', kind: 'self',
          relation: 'Gốc tham chiếu (Bản thân)',
          bac: 'Tôi / Cháu ngoại', trung: 'Tôi / Cháu ngoại', nam: 'Tôi / Cháu ngoại',
          callThem: 'Điểm gốc tham chiếu bên họ mẹ',
          theyCallMe: 'Cháu / Con',
          note: 'Chạm vào Cậu, Mợ, Dì, Dượng để thấy ngay sự khác biệt thú vị giữa Bắc – Trung – Nam.',
          path: ['toi']
        },
        {
          id: 'con-di', x: 560, y: 330, gen: '0', kind: 'branch',
          relation: 'Con của dì và dượng',
          bac: 'Em họ (nếu dì là em mẹ)', trung: 'Anh/Chị/Em họ', nam: 'Anh/Chị/Em họ (theo tuổi)',
          callThem: 'Anh / Chị / Em họ',
          theyCallMe: 'Anh / Chị / Em họ',
          note: 'Anh chị em con dì thường rất thân thiết vì hai chị em gái (mẹ và dì) hay qua lại.',
          path: ['toi', 'me', 'ong-ngoai', 'di', 'con-di']
        },
        {
          id: 'chau-ngoai', x: 422, y: 418, gen: '-1', kind: 'direct',
          relation: 'Con của con gái',
          bac: 'Cháu ngoại', trung: 'Cháu ngoại', nam: 'Cháu ngoại',
          callThem: 'Cháu ngoại',
          theyCallMe: 'Ông ngoại / Bà ngoại',
          note: 'Dân gian có câu “Cháu bà nội, tội bà ngoại” thể hiện sự yêu thương chăm bẵm của bà ngoại.',
          path: ['toi', 'chau-ngoai']
        }
      ],
      edges: [
        { from: 'cu-ngoai', to: 'ong-ngoai', type: 'blood' },
        { from: 'ong-ngoai', to: 'ba-ngoai', type: 'marriage' },
        { from: 'ong-ngoai', to: 'bac-ngoai', type: 'blood' },
        { from: 'ong-ngoai', to: 'cau', type: 'blood' },
        { from: 'cau', to: 'mo', type: 'marriage' },
        { from: 'ong-ngoai', to: 'me', type: 'blood' },
        { from: 'ong-ngoai', to: 'di', type: 'blood' },
        { from: 'di', to: 'duong', type: 'marriage' },
        { from: 'cau', to: 'con-cau', type: 'blood' },
        { from: 'me', to: 'toi', type: 'blood' },
        { from: 'di', to: 'con-di', type: 'blood' },
        { from: 'toi', to: 'chau-ngoai', type: 'blood' }
      ]
    },

    thonggia: {
      generations: [
        { y: 76, tag: 'Đời +1', name: 'Song thân & Thông gia' },
        { y: 218, tag: 'Đời 0', name: 'Vợ Chồng · Anh Em Rể Dâu' },
        { y: 370, tag: 'Đời -1', name: 'Con Dâu & Con Rể' }
      ],
      nodes: [
        {
          id: 'bo-me-minh', x: 195, y: 76, gen: '+1', kind: 'direct',
          relation: 'Cha mẹ ruột của tôi',
          bac: 'Bố mẹ (Ông bà thông gia)', trung: 'Ba mạ (Ông bà xui)', nam: 'Ba má (Ông bà sui)',
          callThem: 'Bố mẹ / Ba má',
          theyCallMe: 'Con',
          note: 'Hai nhà thông gia ở miền Bắc gọi nhau là “Ông/Bà thông gia”, còn miền Nam gọi thân mật là “Anh/Chị sui” hoặc “Ông/Bà sui”.',
          path: ['toi', 'bo-me-minh']
        },
        {
          id: 'bo-me-vc', x: 505, y: 76, gen: '+1', kind: 'marriage',
          relation: 'Cha mẹ của vợ / chồng',
          bac: 'Bố mẹ vợ / chồng', trung: 'Ba mạ vợ / chồng', nam: 'Ba má vợ / chồng',
          callThem: 'Bố mẹ (Bắc) · Ba má (Nam)',
          theyCallMe: 'Con rể / Con dâu',
          note: 'Theo nếp lễ Việt, sau ngày cưới con dâu/con rể gọi cha mẹ bạn đời là Bố Mẹ (Ba Má) như cha mẹ ruột.',
          path: ['toi', 'vo-chong-tg', 'bo-me-vc']
        },
        {
          id: 'anh-re-chi-dau', x: 112, y: 218, gen: '0', kind: 'marriage',
          relation: 'Chồng của chị gái / Vợ của anh trai',
          bac: 'Anh rể / Chị dâu', trung: 'Anh rể / Chị dâu', nam: 'Anh rể / Chị dâu',
          callThem: 'Anh / Chị',
          theyCallMe: 'Em',
          note: 'Dù lớn hay nhỏ tuổi hơn anh/chị ruột mình, vẫn gọi theo vai là Anh rể hoặc Chị dâu.',
          path: ['toi', 'bo-me-minh', 'anh-re-chi-dau']
        },
        {
          id: 'toi', x: 268, y: 218, gen: '0', kind: 'self',
          relation: 'Gốc tham chiếu (Bản thân)',
          bac: 'Tôi', trung: 'Tôi', nam: 'Tôi',
          callThem: 'Điểm gốc tham chiếu quan hệ hôn nhân',
          theyCallMe: 'Tùy vai vế nhà vợ / nhà chồng',
          note: 'Quan hệ hôn nhân giúp gắn kết hai dòng họ thành đại gia đình thông gia.',
          path: ['toi']
        },
        {
          id: 'vo-chong-tg', x: 432, y: 218, gen: '0', kind: 'marriage',
          relation: 'Vợ hoặc Chồng của tôi',
          bac: 'Vợ / Chồng', trung: 'Vợ / Chồng', nam: 'Vợ / Chồng',
          callThem: 'Anh – Em',
          theyCallMe: 'Em – Anh',
          note: 'Cầu nối trực tiếp giữa hai bên gia đình nội và ngoại.',
          path: ['toi', 'vo-chong-tg']
        },
        {
          id: 'anh-chi-vc', x: 588, y: 218, gen: '0', kind: 'branch',
          relation: 'Anh/chị hoặc em của vợ/chồng',
          bac: 'Anh/Chị/Em vợ · chồng', trung: 'Anh/Chị/Em vợ · chồng', nam: 'Anh/Chị/Em vợ · chồng',
          callThem: 'Gọi theo vai của vợ/chồng',
          theyCallMe: 'Em rể / Em dâu · Anh rể / Chị dâu',
          note: 'Quy tắc chuẩn: luôn xưng hô theo vai của vợ hoặc chồng mình đối với gia đình họ.',
          path: ['toi', 'vo-chong-tg', 'anh-chi-vc']
        },
        {
          id: 'dong-hao', x: 588, y: 370, gen: '0', kind: 'marriage',
          relation: 'Chồng của chị/em vợ (hoặc vợ anh/em chồng)',
          bac: 'Anh em cột chèo / Chị em dâu', trung: 'Bạn đồng hao / Chị em dâu', nam: 'Anh em cột chèo / Bạn dâu',
          callThem: 'Anh – Em (theo vai chị em gái/anh em trai)',
          theyCallMe: 'Em – Anh',
          note: 'Miền Bắc và Nam hay gọi vui hai anh rể cùng nhà vợ là “anh em cột chèo” hoặc “đồng hao”.',
          path: ['toi', 'vo-chong-tg', 'anh-chi-vc', 'dong-hao']
        },
        {
          id: 'con-dau-re', x: 350, y: 370, gen: '-1', kind: 'marriage',
          relation: 'Vợ của con trai / Chồng của con gái',
          bac: 'Con dâu / Con rể', trung: 'Con dâu / Con rể', nam: 'Con dâu / Con rể',
          callThem: 'Con',
          theyCallMe: 'Bố mẹ / Ba má',
          note: '“Dâu là con, rể là khách” xưa nay đã dần chuyển sang nếp ứng xử bình đẳng, đều xem như con trong nhà.',
          path: ['toi', 'con-dau-re']
        }
      ],
      edges: [
        { from: 'bo-me-minh', to: 'bo-me-vc', type: 'marriage' },
        { from: 'bo-me-minh', to: 'anh-re-chi-dau', type: 'blood' },
        { from: 'bo-me-minh', to: 'toi', type: 'blood' },
        { from: 'toi', to: 'vo-chong-tg', type: 'marriage' },
        { from: 'bo-me-vc', to: 'vo-chong-tg', type: 'blood' },
        { from: 'bo-me-vc', to: 'anh-chi-vc', type: 'blood' },
        { from: 'anh-chi-vc', to: 'dong-hao', type: 'marriage' },
        { from: 'toi', to: 'con-dau-re', type: 'blood' },
        { from: 'vo-chong-tg', to: 'con-dau-re', type: 'blood' }
      ]
    }
  };

  const TREE_QUIZ_BANK = [
    { branch: 'noi', region: 'bac', prompt: 'Bấm vào người mà miền Bắc gọi là "Bác gái" (vợ của anh trai bố)', answerId: 'bac-gai' },
    { branch: 'noi', region: 'nam', prompt: 'Bấm vào người mà miền Nam gọi con đầu lòng là "Anh Hai / Chị Hai"', answerId: 'anh-ruot' },
    { branch: 'noi', region: 'bac', prompt: 'Bấm vào người luôn được miền Bắc gọi là "Anh/Chị họ" dù nhỏ tuổi hơn', answerId: 'anh-ho-noi' },
    { branch: 'ngoai', region: 'nam', prompt: 'Bấm vào người mà miền Trung & Nam gọi chuẩn là "Dượng" (chồng em gái mẹ)', answerId: 'duong' },
    { branch: 'ngoai', region: 'bac', prompt: 'Bấm vào người vợ của em trai mẹ (cả 3 miền đều gọi là "Mợ")', answerId: 'mo' },
    { branch: 'thonggia', region: 'nam', prompt: 'Bấm vào người mà hai anh rể cùng nhà vợ gọi là "Anh em cột chèo / Đồng hao"', answerId: 'dong-hao' },
    { branch: 'noi', region: 'trung', prompt: 'Bấm vào bậc cao nhất 5 đời mà miền Trung & Nam gọi là "Ông cố / Bà cố"', answerId: 'cu-noi' }
  ];

  let activeKinTab = 'list'; // 'tree' | 'list'
  let activeBranch = 'noi';
  let activeRegion = 'bac';
  let selectedNodeId = 'bo';
  let zoomed = false;
  let quizState = { active: false, idx: 0, score: 0, items: [], lastPick: null, finished: false };
  const STORAGE_FT_PROFILES = 'nepviet_family_tree_profiles_v1';
  let ftProfiles = { clanName: '', members: {} };
  let editFormOpen = false;

  function loadFtProfiles() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_FT_PROFILES) || 'null');
      if (raw && typeof raw === 'object') {
        ftProfiles = {
          clanName: typeof raw.clanName === 'string' ? raw.clanName : '',
          members: (raw.members && typeof raw.members === 'object') ? raw.members : {}
        };
      }
    } catch {}
  }
  loadFtProfiles();

  function saveFtProfiles() {
    try { localStorage.setItem(STORAGE_FT_PROFILES, JSON.stringify(ftProfiles)); } catch {}
  }

  function getMemberProfile(nodeId) {
    return (ftProfiles.members && ftProfiles.members[nodeId]) || null;
  }

  function countPersonalizedMembers() {
    return Object.values(ftProfiles.members || {}).filter(m => m && m.fullName && m.fullName.trim()).length;
  }

  function syncMemberToFamilyNotebook(node, prof) {
    if (!prof || !prof.lunarDate) {
      if (typeof showToast === 'function') showToast('Hãy nhập ngày Âm lịch (vd: 15/7) trước khi ghim');
      return;
    }
    const m = String(prof.lunarDate).trim().match(/^(\d{1,2})\s*[\/\-.]\s*(\d{1,2})/);
    if (!m) {
      if (typeof showToast === 'function') showToast('Định dạng ngày Âm lịch chưa đúng (vd: 15/7)');
      return;
    }
    const lunarDay = Math.max(1, Math.min(30, parseInt(m[1], 10)));
    const lunarMonth = Math.max(1, Math.min(12, parseInt(m[2], 10)));
    const kindLabel = prof.eventKind === 'sinhnhat' ? 'Sinh nhật ÂL' : 'Ngày giỗ';
    const title = `${kindLabel}: ${prof.fullName || node.bac} (${node.bac})`;
    try {
      const evObj = {
        id: 'ft_' + Date.now(),
        title,
        lunarDay,
        lunarMonth,
        category: prof.eventKind === 'sinhnhat' ? 'sinhnhat' : 'gio',
        note: prof.bio || `Ghim từ Cây Gia phả (${node.relation})`
      };
      for (const key of ['nepviet_family_events_v1', 'nepviet_family_events']) {
        const arr = JSON.parse(localStorage.getItem(key) || '[]');
        const list = Array.isArray(arr) ? arr : [];
        const exists = list.some(ev => ev && ev.title === title && Number(ev.lunarDay) === lunarDay && Number(ev.lunarMonth) === lunarMonth);
        if (!exists) {
          list.push(Object.assign({}, evObj));
          localStorage.setItem(key, JSON.stringify(list));
        }
      }
      if (typeof showToast === 'function') showToast(`Đã ghim ${title} (${lunarDay}/${lunarMonth} ÂL) vào Sổ tay Gia đình`);
    } catch {}
  }

  function loadRegionPref() {
    try {
      const saved = localStorage.getItem('nepviet_kinship_region_v1');
      if (saved === 'bac' || saved === 'trung' || saved === 'nam') activeRegion = saved;
    } catch {}
  }
  loadRegionPref();

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function injectTreeStyles() {
    if (document.getElementById('nepviet-ft-styles')) return;
    const st = document.createElement('style');
    st.id = 'nepviet-ft-styles';
    st.textContent = `
      .ft-seg-bar { display:grid; grid-template-columns:1fr 1fr; gap:4px; padding:4px; border-radius:12px; background:var(--ios-fill); margin-bottom:12px; }
      .ft-seg-btn { padding:7px 10px; border-radius:9px; font-size:12.5px; font-weight:600; color:var(--ios-secondary); transition:all .18s ease; text-align:center; }
      .ft-seg-btn.active { background:var(--ios-bg-elevated, #fff); color:var(--ios-tint); box-shadow:0 1px 3px rgba(0,0,0,.09); }
      .ft-canvas-wrap { position:relative; border-radius:16px; border:0.5px solid var(--ios-separator); background:linear-gradient(180deg, rgba(180,83,9,0.045) 0%, rgba(13,110,85,0.035) 100%); overflow-x:auto; -webkit-overflow-scrolling:touch; padding:8px 6px; }
      .ft-svg { display:block; width:100%; height:auto; min-width:340px; transition:width .2s ease; user-select:none; }
      .ft-svg.zoomed { width:680px; min-width:680px; }
      .ft-node { cursor:pointer; transition:transform .14s ease; }
      .ft-node:hover .ft-node-box { stroke-width:2.2; }
      .ft-node-box { rx:10; ry:10; stroke-width:1.4; transition:all .16s ease; }
      .ft-inspector { border-radius:16px; border:0.5px solid var(--ios-separator); background:var(--ios-bg-elevated, #fff); padding:14px; box-shadow:0 2px 10px rgba(0,0,0,.04); }
      .ft-reg-grid { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:8px; margin:10px 0; }
      .ft-reg-card { border-radius:10px; padding:8px 9px; background:var(--ios-fill-secondary); border:1px solid transparent; }
      .ft-reg-card.active { border-color:var(--ios-tint); background:rgba(155,34,38,0.07); }
      .ft-quiz-bar { border-radius:14px; padding:11px 13px; background:rgba(13,110,85,0.09); border:0.5px solid rgba(13,110,85,0.28); }
    `;
    document.head.appendChild(st);
  }

  function getNodeLabel(node, reg) {
    const raw = node[reg] || node.bac;
    return raw.length > 18 ? raw.split('/')[0].trim() : raw;
  }

  function buildTreeSvg() {
    const br = BRANCH_DATA[activeBranch] || BRANCH_DATA.noi;
    const nodeMap = {};
    br.nodes.forEach(n => { nodeMap[n.id] = n; });
    const sel = nodeMap[selectedNodeId] || br.nodes.find(n => n.id === 'toi') || br.nodes[0];
    const activePathSet = new Set(sel.path || ['toi']);

    const edgeLines = br.edges.map(e => {
      const a = nodeMap[e.from], b = nodeMap[e.to];
      if (!a || !b) return '';
      const onPath = !quizState.active && activePathSet.has(e.from) && activePathSet.has(e.to);
      const isMar = e.type === 'marriage';
      const stroke = onPath ? '#9B2226' : (isMar ? '#C97A40' : '#94A3B8');
      const sw = onPath ? 2.8 : 1.4;
      const dash = isMar ? 'stroke-dasharray="5 4"' : '';
      let d;
      if (Math.abs(a.y - b.y) < 10) {
        d = `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
      } else {
        const midY = Math.round((a.y + b.y) / 2);
        d = `M ${a.x} ${a.y + 18} L ${a.x} ${midY} L ${b.x} ${midY} L ${b.x} ${b.y - 18}`;
      }
      return `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${sw}" ${dash} stroke-linecap="round" stroke-linejoin="round" opacity="${onPath ? 1 : 0.72}" />`;
    }).join('');

    const genBands = br.generations.map(g => `
      <g>
        <line x1="58" y1="${g.y}" x2="688" y2="${g.y}" stroke="rgba(148,163,184,0.18)" stroke-dasharray="3 4" />
        <text x="10" y="${g.y - 2}" font-size="9.5" font-weight="700" fill="#B45309">${esc(g.tag)}</text>
        <text x="10" y="${g.y + 10}" font-size="8.5" fill="#64748B">${esc(g.name)}</text>
      </g>
    `).join('');

    const nodeEls = br.nodes.map(n => {
      const w = 98, h = 40;
      const x0 = n.x - w / 2, y0 = n.y - h / 2;
      const isSelf = n.kind === 'self';
      const isSelected = !quizState.active && sel.id === n.id;
      const onPath = !quizState.active && activePathSet.has(n.id);
      const isDark = document.documentElement.classList.contains('dark');
      let fill = isDark ? '#1E293B' : '#FFFFFF';
      let stroke = isDark ? '#475569' : '#CBD5E1';
      let textColor = isDark ? '#F8FAFC' : '#1E293B';
      let subColor = isDark ? '#94A3B8' : '#64748B';

      if (isSelf) { fill = '#9B2226'; stroke = '#F59E0B'; textColor = '#FFFFFF'; subColor = '#FDE68A'; }
      else if (n.kind === 'ancestor') { fill = isDark ? '#451A03' : '#FEF3C7'; stroke = '#D97706'; textColor = isDark ? '#FEF3C7' : '#78350F'; }
      else if (n.kind === 'marriage') { fill = isDark ? '#4C0519' : '#FFF1F2'; stroke = '#FB7185'; textColor = isDark ? '#FFE4E6' : '#881337'; }
      else if (n.kind === 'direct') { fill = isDark ? '#064E3B' : '#ECFDF5'; stroke = '#10B981'; textColor = isDark ? '#D1FAE5' : '#064E3B'; }

      if (isSelected && !isSelf) { stroke = '#EF4444'; fill = isDark ? '#450A0A' : '#FEF2F2'; }
      if (quizState.active && quizState.lastPick) {
        if (n.id === quizState.lastPick.answerId) { fill = '#DCFCE7'; stroke = '#16A34A'; textColor = '#14532D'; }
        else if (n.id === quizState.lastPick.pickedId && !quizState.lastPick.correct) { fill = '#FEE2E2'; stroke = '#DC2626'; textColor = '#7F1D1D'; }
      }

      const mainLbl = quizState.active && !isSelf ? (quizState.lastPick && n.id === quizState.lastPick.answerId ? getNodeLabel(n, activeRegion) : '?') : getNodeLabel(n, activeRegion);
      const prof = getMemberProfile(n.id);
      const hasCustomName = !!(prof && prof.fullName && prof.fullName.trim());
      const rawSub = hasCustomName ? prof.fullName.trim() : (isSelf ? 'Gốc (Đời 0)' : n.relation);
      const subLbl = rawSub.length > 17 ? rawSub.slice(0, 16) + '…' : rawSub;

      return `
        <g class="ft-node" data-ft-node="${esc(n.id)}" role="button" tabindex="0" aria-label="${esc(mainLbl + ' — ' + n.relation)}">
          ${isSelected ? `<rect x="${x0 - 3}" y="${y0 - 3}" width="${w + 6}" height="${h + 6}" rx="12" ry="12" fill="none" stroke="#9B2226" stroke-width="2" opacity="0.45" />` : ''}
          <rect class="ft-node-box" x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" ${onPath && !isSelf ? 'stroke-width="2"' : ''} />
          <text x="${n.x}" y="${n.y - 3}" text-anchor="middle" font-size="10.8" font-weight="700" fill="${textColor}">${esc(mainLbl)}</text>
          <text x="${n.x}" y="${n.y + 11}" text-anchor="middle" font-size="8.2" font-weight="${hasCustomName ? 700 : 400}" fill="${hasCustomName && !isSelf ? '#D97706' : subColor}">${esc(subLbl)}</text>${hasCustomName ? `<circle cx="${x0 + w - 7}" cy="${y0 + 7}" r="3.4" fill="#F59E0B" />` : ''}
        </g>
      `;
    }).join('');

    return `
      <svg class="ft-svg ${zoomed ? 'zoomed' : ''}" viewBox="0 0 700 460" xmlns="http://www.w3.org/2000/svg" aria-label="Sơ đồ Cây Gia phả Tương tác">
        ${genBands}
        ${edgeLines}
        ${nodeEls}
      </svg>
    `;
  }

  function renderFamilyTreeView(container) {
    const br = BRANCH_DATA[activeBranch] || BRANCH_DATA.noi;
    const sel = br.nodes.find(n => n.id === selectedNodeId) || br.nodes.find(n => n.id === 'toi') || br.nodes[0];
    selectedNodeId = sel.id;

    let quizHtml = '';
    if (quizState.active) {
      if (quizState.finished) {
        quizHtml = `
          <div class="ft-quiz-bar flex items-center justify-between gap-2 flex-wrap">
            <div class="text-[13px] font-semibold" style="color:var(--ios-jade);">Hoàn thành Thử thách Gia phả: ${quizState.score}/${quizState.items.length} câu đúng!</div>
            <div class="flex items-center gap-1.5">
              <button type="button" data-ft-quiz-start="1" class="px-3 py-1 rounded-full text-[12px] font-semibold text-white" style="background:var(--ios-jade);">Chơi lại</button>
              <button type="button" data-ft-quiz-exit="1" class="px-3 py-1 rounded-full text-[12px] font-semibold" style="background:var(--ios-fill); color:var(--ios-label);">Thoát</button>
            </div>
          </div>
        `;
      } else {
        const q = quizState.items[quizState.idx];
        quizHtml = `
          <div class="ft-quiz-bar space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-bold uppercase tracking-wide" style="color:var(--ios-jade);">Thử thách Xưng hô · Câu ${quizState.idx + 1}/${quizState.items.length} · Điểm: ${quizState.score}</span>
              <button type="button" data-ft-quiz-exit="1" class="text-[11.5px] font-semibold" style="color:var(--ios-secondary);">Dừng</button>
            </div>
            <div class="text-[13px] font-semibold leading-snug" style="color:var(--ios-label);">${esc(q.prompt)}</div>
            ${quizState.lastPick ? `
              <div class="flex items-center justify-between gap-2 pt-1">
                <span class="text-[12px] font-semibold" style="color:${quizState.lastPick.correct ? '#15803D' : '#B91C1C'};">
                  ${quizState.lastPick.correct ? 'Chính xác!' : 'Chưa đúng — ô màu xanh lá là đáp án chuẩn.'}
                </span>
                <button type="button" data-ft-quiz-next="1" class="px-3 py-1 rounded-full text-[12px] font-semibold text-white" style="background:var(--ios-tint);">Câu tiếp →</button>
              </div>
            ` : `<div class="text-[11.5px]" style="color:var(--ios-secondary);">Chạm trực tiếp vào ô dấu “?” tương ứng trên sơ đồ bên dưới.</div>`}
          </div>
        `;
      }
    }

    container.innerHTML = `
      <div class="space-y-3">
        <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5" role="tablist" aria-label="Nhánh gia phả">
          ${TREE_BRANCHES.map(b => `
            <button type="button" data-ft-branch="${b.id}" class="shrink-0 px-3 py-1.5 rounded-full text-[12px] font-semibold transition"
              style="background:${activeBranch === b.id ? 'var(--ios-jade)' : 'var(--ios-fill)'}; color:${activeBranch === b.id ? '#fff' : 'var(--ios-label)'};">${esc(b.label)}</button>
          `).join('')}
        </div>

        <div class="flex items-center justify-between gap-2 flex-wrap">
          <div class="flex items-center gap-1.5">
            ${TREE_REGIONS.map(r => `
              <button type="button" data-ft-region="${r.id}" class="cmp-pair-btn ${activeRegion === r.id ? 'active' : ''}">${esc(r.label)}</button>
            `).join('')}
          </div>
          <div class="flex items-center gap-1.5">
            <button type="button" data-ft-zoom="1" class="px-2.5 py-1 rounded-full text-[11.5px] font-semibold" style="background:var(--ios-fill); color:var(--ios-label);">${zoomed ? 'Thu gọn' : 'Phóng to'}</button>
            <button type="button" data-ft-quiz-start="1" class="px-2.5 py-1 rounded-full text-[11.5px] font-semibold" style="background:rgba(155,34,38,0.1); color:var(--ios-tint);">Thử thách 5 câu</button>
          </div>
        </div>

        ${quizHtml}

        <div class="rounded-xl px-3 py-2 flex items-center justify-between gap-2 flex-wrap" style="background:var(--ios-fill-secondary); border:0.5px solid var(--ios-separator);">
          <div class="flex items-center gap-2 flex-1 min-w-[180px]">
            <span class="text-[11px] font-bold uppercase shrink-0" style="color:var(--ios-tint);">Gia phả:</span>
            <input id="ft-clan-name-input" type="text" value="${esc(ftProfiles.clanName)}" placeholder="Đặt tên dòng họ (vd: Họ Nguyễn Văn)..." class="flex-1 min-w-0 bg-transparent text-[12.5px] font-semibold focus:outline-none" style="color:var(--ios-label);" />
          </div>
          <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full" style="background:rgba(217,119,6,0.14); color:#B45309;">Đã gắn tên: ${countPersonalizedMembers()}/38</span>
        </div>

        <div class="ft-canvas-wrap">
          ${buildTreeSvg()}
          <div class="flex items-center justify-between gap-2 px-2 pt-2 text-[11px]" style="color:var(--ios-secondary);">
            <span>Đường liền: Huyết thống · Đường đứt: Hôn nhân</span>
            <span>Đang hiển thị: <strong style="color:var(--ios-label);">${esc(TREE_REGIONS.find(r => r.id === activeRegion)?.label || 'Miền Bắc')}</strong></span>
          </div>
        </div>

        <div class="ft-inspector" id="ft-inspector-card">
          <div class="flex items-start justify-between gap-2 flex-wrap">
            <div>
              <div class="text-[11px] font-semibold uppercase tracking-wide" style="color:var(--ios-jade);">Đời ${esc(sel.gen)} · ${esc(sel.relation)}</div>
              <h3 class="editorial-serif text-[18px] font-bold mt-0.5" style="color:var(--ios-label);">${esc(sel[activeRegion] || sel.bac)}</h3>
            </div>
            <div class="flex items-center gap-1.5">
              <button type="button" data-ft-copy="1" class="px-2.5 py-1.5 rounded-full text-[11.5px] font-semibold" style="background:var(--ios-fill); color:var(--ios-label);">Sao chép</button>
              <button type="button" data-ft-export-png="1" class="px-2.5 py-1.5 rounded-full text-[11.5px] font-semibold text-white" style="background:var(--ios-tint);">Lưu ảnh PNG</button>
            </div>
          </div>

          <div class="ft-reg-grid">
            <div class="ft-reg-card ${activeRegion === 'bac' ? 'active' : ''}">
              <div class="text-[10px] font-bold uppercase" style="color:var(--ios-tint);">Miền Bắc</div>
              <div class="text-[12.5px] font-semibold mt-0.5" style="color:var(--ios-label);">${esc(sel.bac)}</div>
            </div>
            <div class="ft-reg-card ${activeRegion === 'trung' ? 'active' : ''}">
              <div class="text-[10px] font-bold uppercase" style="color:#B45309;">Miền Trung</div>
              <div class="text-[12.5px] font-semibold mt-0.5" style="color:var(--ios-label);">${esc(sel.trung)}</div>
            </div>
            <div class="ft-reg-card ${activeRegion === 'nam' ? 'active' : ''}">
              <div class="text-[10px] font-bold uppercase" style="color:var(--ios-jade);">Miền Nam</div>
              <div class="text-[12.5px] font-semibold mt-0.5" style="color:var(--ios-label);">${esc(sel.nam)}</div>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12px] mb-2">
            <div class="rounded-lg px-2.5 py-2" style="background:var(--ios-fill-secondary);">
              <span class="font-semibold" style="color:var(--ios-secondary);">Tôi gọi họ: </span>
              <span class="font-semibold" style="color:var(--ios-label);">${esc(sel.callThem)}</span>
            </div>
            <div class="rounded-lg px-2.5 py-2" style="background:var(--ios-fill-secondary);">
              <span class="font-semibold" style="color:var(--ios-secondary);">Họ gọi tôi: </span>
              <span class="font-semibold" style="color:var(--ios-label);">${esc(sel.theyCallMe)}</span>
            </div>
          </div>
          <p class="text-[12.5px] leading-relaxed m-0" style="color:var(--ios-secondary);">${esc(sel.note)}</p>

          ${(() => {
            const p = getMemberProfile(sel.id) || {};
            const hasP = !!(p.fullName || p.lunarDate || p.bio);
            return `
              <div class="mt-3 pt-3 space-y-2" style="border-top:0.5px solid var(--ios-separator);">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <div class="text-[12px] font-bold" style="color:var(--ios-jade);">
                    ${hasP ? `Người thân đã gắn: ${esc(p.fullName || 'Chưa đặt tên')}${p.lunarDate ? ` · ${p.eventKind === 'sinhnhat' ? 'SN' : 'Giỗ'} ${esc(p.lunarDate)} ÂL` : ''}` : 'Cá nhân hóa nút này (tên thật & ngày Âm lịch)'}
                  </div>
                  <div class="flex items-center gap-1.5">${p.lunarDate && !editFormOpen ? '<button type="button" data-ft-pin-notebook="1" class="px-2.5 py-1 rounded-full text-[11.5px] font-semibold" style="background:rgba(155,34,38,0.1); color:var(--ios-tint);">Ghim Sổ tay</button>' : ''}<button type="button" data-ft-toggle-edit="1" class="px-2.5 py-1 rounded-full text-[11.5px] font-semibold" style="background:var(--ios-fill); color:var(--ios-label);">${editFormOpen ? 'Thu gọn' : (hasP ? 'Chỉnh sửa' : '+ Gắn tên thật')}</button></div>
                </div>
                ${editFormOpen ? `
                  <form id="ft-member-form" class="space-y-2 pt-1">
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input id="ft-inp-name" type="text" value="${esc(p.fullName || '')}" placeholder="Họ tên thật (vd: Ông Nguyễn Văn An)" class="px-3 py-1.5 rounded-xl text-[12.5px]" style="background:var(--ios-fill); color:var(--ios-label); border:0.5px solid var(--ios-separator);" />
                      <div class="flex items-center gap-1.5">
                        <select id="ft-inp-kind" class="px-2 py-1.5 rounded-xl text-[12px] font-semibold" style="background:var(--ios-fill); color:var(--ios-label); border:0.5px solid var(--ios-separator);">
                          <option value="gio" ${p.eventKind !== 'sinhnhat' ? 'selected' : ''}>Ngày giỗ</option>
                          <option value="sinhnhat" ${p.eventKind === 'sinhnhat' ? 'selected' : ''}>Sinh nhật ÂL</option>
                        </select>
                        <input id="ft-inp-lunar" type="text" value="${esc(p.lunarDate || '')}" placeholder="Ngày/Tháng ÂL (vd: 15/7)" class="flex-1 min-w-0 px-2.5 py-1.5 rounded-xl text-[12.5px]" style="background:var(--ios-fill); color:var(--ios-label); border:0.5px solid var(--ios-separator);" />
                      </div>
                    </div>
                    <input id="ft-inp-bio" type="text" value="${esc(p.bio || '')}" placeholder="Năm sinh / Quê quán / Ghi chú ngắn (tùy chọn)" class="w-full px-3 py-1.5 rounded-xl text-[12.5px]" style="background:var(--ios-fill); color:var(--ios-label); border:0.5px solid var(--ios-separator);" />
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <button type="submit" class="px-3 py-1.5 rounded-full text-[12px] font-semibold text-white" style="background:var(--ios-jade);">Lưu thành viên</button>
                      ${p.lunarDate ? `<button type="button" data-ft-pin-notebook="1" class="px-3 py-1.5 rounded-full text-[12px] font-semibold" style="background:rgba(155,34,38,0.1); color:var(--ios-tint);">Ghim vào Sổ tay Gia đình</button>` : ''}
                      ${hasP ? `<button type="button" data-ft-clear-member="1" class="px-2.5 py-1.5 rounded-full text-[12px] font-semibold" style="background:var(--ios-fill); color:var(--ios-secondary);">Xóa tên</button>` : ''}
                    </div>
                  </form>
                ` : ''}
              </div>
            `;
          })()}
        </div>
      </div>
    `;

    const clanInp = document.getElementById('ft-clan-name-input');
    if (clanInp) {
      clanInp.addEventListener('change', () => {
        ftProfiles.clanName = clanInp.value.trim();
        saveFtProfiles();
      });
    }
    const mForm = document.getElementById('ft-member-form');
    if (mForm) {
      mForm.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const fullName = (document.getElementById('ft-inp-name')?.value || '').trim();
        const eventKind = document.getElementById('ft-inp-kind')?.value || 'gio';
        const lunarDate = (document.getElementById('ft-inp-lunar')?.value || '').trim();
        const bio = (document.getElementById('ft-inp-bio')?.value || '').trim();
        if (!fullName && !lunarDate && !bio) {
          delete ftProfiles.members[selectedNodeId];
        } else {
          ftProfiles.members[selectedNodeId] = { fullName, eventKind, lunarDate, bio };
        }
        saveFtProfiles();
        editFormOpen = false;
        if (typeof showToast === 'function') showToast('Đã lưu thông tin thành viên vào Cây Gia phả');
        syncKinTabs();
      });
    }
  }

  function exportFamilyTreePng() {
    const br = BRANCH_DATA[activeBranch] || BRANCH_DATA.noi;
    const regObj = TREE_REGIONS.find(r => r.id === activeRegion) || TREE_REGIONS[0];
    const brObj = TREE_BRANCHES.find(b => b.id === activeBranch) || TREE_BRANCHES[0];

    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 900;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Nền giấy dó cổ điển
    ctx.fillStyle = '#FBF7F0';
    ctx.fillRect(0, 0, 1200, 900);
    ctx.strokeStyle = '#9B2226';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, 1152, 852);
    ctx.strokeStyle = 'rgba(180,83,9,0.35)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(34, 34, 1132, 832);

    ctx.fillStyle = '#9B2226';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.textAlign = 'center';
    const clanTitle = ftProfiles.clanName ? `GIA PHẢ ${ftProfiles.clanName.toUpperCase()} · ${brObj.label.toUpperCase()}` : `SƠ ĐỒ CÂY GIA PHẢ · ${brObj.label.toUpperCase()}`; ctx.fillText(clanTitle, 600, 88);
    ctx.fillStyle = '#57534E';
    ctx.font = '600 18px system-ui, -apple-system, sans-serif';
    ctx.fillText(`Chuẩn xưng hô: ${regObj.label}  ·  Nếp Việt v13.5.5`, 600, 120);

    const sx = 1080 / 700, sy = 670 / 460;
    const ox = 60, oy = 148;
    const nodeMap = {};
    br.nodes.forEach(n => { nodeMap[n.id] = n; });

    // Edges
    br.edges.forEach(e => {
      const a = nodeMap[e.from], b = nodeMap[e.to];
      if (!a || !b) return;
      ctx.save();
      ctx.strokeStyle = e.type === 'marriage' ? '#C97A40' : '#64748B';
      ctx.lineWidth = 2.4;
      if (e.type === 'marriage') ctx.setLineDash([8, 6]);
      ctx.beginPath();
      const ax = ox + a.x * sx, ay = oy + a.y * sy;
      const bx = ox + b.x * sx, by = oy + b.y * sy;
      if (Math.abs(a.y - b.y) < 10) {
        ctx.moveTo(ax, ay); ctx.lineTo(bx, by);
      } else {
        const my = (ay + by) / 2;
        ctx.moveTo(ax, ay + 24); ctx.lineTo(ax, my); ctx.lineTo(bx, my); ctx.lineTo(bx, by - 24);
      }
      ctx.stroke();
      ctx.restore();
    });

    // Nodes
    br.nodes.forEach(n => {
      const cx = ox + n.x * sx, cy = oy + n.y * sy;
      const w = 148, h = 58;
      ctx.save();
      ctx.fillStyle = n.kind === 'self' ? '#9B2226' : (n.kind === 'ancestor' ? '#FEF3C7' : (n.kind === 'marriage' ? '#FFF1F2' : '#FFFFFF'));
      ctx.strokeStyle = n.kind === 'self' ? '#7F1D1D' : (n.kind === 'direct' ? '#059669' : '#B45309');
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cx - w / 2, cy - h / 2, w, h, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = n.kind === 'self' ? '#FFFFFF' : '#1E293B';
      ctx.font = 'bold 15px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(getNodeLabel(n, activeRegion), cx, cy - 3);
      ctx.fillStyle = n.kind === 'self' ? '#FDE68A' : '#64748B';
      ctx.font = '12px system-ui, -apple-system, sans-serif';
      const pM = getMemberProfile(n.id); const rawSubPng = (pM && pM.fullName) ? (pM.fullName + (pM.lunarDate ? ' (' + pM.lunarDate + ' ÂL)' : '')) : n.relation; const sub = rawSubPng.length > 22 ? rawSubPng.slice(0, 21) + '…' : rawSubPng;
      ctx.fillText(sub, cx, cy + 16);
      ctx.restore();
    });

    ctx.fillStyle = '#78716C';
    ctx.font = '14px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Đường liền: Huyết thống  ·  Đường nét đứt: Hôn nhân  ·  Lưu ngoại tuyến từ Nếp Việt', 600, 854);

    try {
      const a = document.createElement('a');
      a.download = `nep-viet-cay-gia-pha-${activeBranch}-${activeRegion}.png`;
      a.href = canvas.toDataURL('image/png');
      a.click();
      if (typeof showToast === 'function') showToast('Đã xuất ảnh Sơ đồ Cây Gia phả (PNG)');
    } catch {}
  }

  function enhanceKinshipModal() {
    injectTreeStyles();
    const body = document.getElementById('kinship-body');
    if (!body) return;
    if (body.querySelector('.ft-seg-bar')) return;

    const existingListWrap = document.createElement('div');
    existingListWrap.id = 'kinship-tab-list';
    existingListWrap.className = 'space-y-3.5';
    while (body.firstChild) existingListWrap.appendChild(body.firstChild);

    const seg = document.createElement('div');
    seg.className = 'ft-seg-bar';
    seg.setAttribute('role', 'tablist');
    seg.innerHTML = `
      <button type="button" class="ft-seg-btn ${activeKinTab === 'tree' ? 'active' : ''}" data-kin-tab="tree">Sơ đồ Cây Gia phả</button>
      <button type="button" class="ft-seg-btn ${activeKinTab === 'list' ? 'active' : ''}" data-kin-tab="list">Danh mục 42 quan hệ</button>
    `;

    const treeWrap = document.createElement('div');
    treeWrap.id = 'kinship-tab-tree';

    body.appendChild(seg);
    body.appendChild(treeWrap);
    body.appendChild(existingListWrap);

    syncKinTabs();
  }

  function syncKinTabs() {
    const body = document.getElementById('kinship-body');
    if (!body) return;
    const treeWrap = document.getElementById('kinship-tab-tree');
    const listWrap = document.getElementById('kinship-tab-list');
    if (!treeWrap || !listWrap) return;

    body.querySelectorAll('[data-kin-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-kin-tab') === activeKinTab);
    });

    if (activeKinTab === 'tree') {
      treeWrap.style.display = 'block';
      listWrap.style.display = 'none';
      renderFamilyTreeView(treeWrap);
    } else {
      treeWrap.style.display = 'none';
      listWrap.style.display = 'block';
    }
  }

  function openFamilyTreeModal(branchId) {
    if (branchId && BRANCH_DATA[branchId]) activeBranch = branchId;
    activeKinTab = 'tree';
    const trigger = document.querySelector('[data-open-kinship]');
    if (trigger) trigger.click();
    setTimeout(() => {
      enhanceKinshipModal();
      syncKinTabs();
    }, 30);
  }

  window.openFamilyTreeModal = openFamilyTreeModal;
  window.exportFamilyTreePng = exportFamilyTreePng;
  window.NEPVIET_FAMILY_TREE = { BRANCH_DATA, TREE_BRANCHES, TREE_REGIONS };

  // Theo dõi khi #kinship-body được render lại bởi nepviet-core.js
  const observer = new MutationObserver(() => {
    const body = document.getElementById('kinship-body');
    if (body && body.children.length > 0 && !body.querySelector('.ft-seg-bar')) {
      enhanceKinshipModal();
    }
  });
  const kinBody = document.getElementById('kinship-body');
  if (kinBody) observer.observe(kinBody, { childList: true });
  new MutationObserver(() => { const bd = document.getElementById('kinship-backdrop'); if (bd && bd.classList.contains('open') && activeKinTab === 'tree') syncKinTabs(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

  // Gắn sự kiện click thống nhất
  document.addEventListener('click', (e) => {
    const openTreeBtn = e.target.closest('[data-open-family-tree]');
    if (openTreeBtn) {
      e.preventDefault();
      openFamilyTreeModal();
      return;
    }

    const tabBtn = e.target.closest('[data-kin-tab]');
    if (tabBtn) {
      activeKinTab = tabBtn.getAttribute('data-kin-tab') || 'tree';
      syncKinTabs();
      return;
    }

    const brBtn = e.target.closest('[data-ft-branch]');
    if (brBtn) {
      activeBranch = brBtn.getAttribute('data-ft-branch') || 'noi';
      quizState.active = false;
      const br = BRANCH_DATA[activeBranch];
      selectedNodeId = br.nodes[1]?.id || 'toi';
      syncKinTabs();
      return;
    }

    const regBtn = e.target.closest('[data-ft-region]');
    if (regBtn) {
      activeRegion = regBtn.getAttribute('data-ft-region') || 'bac';
      try { localStorage.setItem('nepviet_kinship_region_v1', activeRegion); } catch {}
      syncKinTabs();
      return;
    }

    if (e.target.closest('[data-ft-zoom]')) {
      zoomed = !zoomed;
      syncKinTabs();
      return;
    }

    if (e.target.closest('[data-ft-quiz-start]')) {
      const picked = TREE_QUIZ_BANK.slice(0, 5);
      quizState = { active: true, idx: 0, score: 0, items: picked, lastPick: null, finished: false };
      activeBranch = picked[0].branch;
      activeRegion = picked[0].region;
      syncKinTabs();
      return;
    }

    if (e.target.closest('[data-ft-quiz-exit]')) {
      quizState.active = false;
      syncKinTabs();
      return;
    }

    if (e.target.closest('[data-ft-quiz-next]')) {
      quizState.idx += 1;
      quizState.lastPick = null;
      if (quizState.idx >= quizState.items.length) {
        quizState.finished = true;
      } else {
        activeBranch = quizState.items[quizState.idx].branch;
        activeRegion = quizState.items[quizState.idx].region;
      }
      syncKinTabs();
      return;
    }

    if (e.target.closest('[data-ft-copy]')) {
      const br = BRANCH_DATA[activeBranch] || BRANCH_DATA.noi;
      const sel = br.nodes.find(n => n.id === selectedNodeId);
      if (sel) {
        const txt = `${sel.relation} — Bắc: ${sel.bac} | Trung: ${sel.trung} | Nam: ${sel.nam}. (Tôi gọi: ${sel.callThem}; Họ gọi tôi: ${sel.theyCallMe})`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).catch(() => {});
        }
        if (typeof showToast === 'function') showToast('Đã sao chép cách xưng hô 3 miền');
      }
      return;
    }

    if (e.target.closest('[data-ft-export-png]')) {
      exportFamilyTreePng();
      return;
    }

    if (e.target.closest('[data-ft-toggle-edit]')) {
      editFormOpen = !editFormOpen;
      syncKinTabs();
      return;
    }

    if (e.target.closest('[data-ft-clear-member]')) {
      delete ftProfiles.members[selectedNodeId];
      saveFtProfiles();
      editFormOpen = false;
      syncKinTabs();
      return;
    }

    if (e.target.closest('[data-ft-pin-notebook]')) {
      const br = BRANCH_DATA[activeBranch] || BRANCH_DATA.noi;
      const sel = br.nodes.find(n => n.id === selectedNodeId);
      if (sel) syncMemberToFamilyNotebook(sel, getMemberProfile(selectedNodeId));
      return;
    }

    const nodeEl = e.target.closest('[data-ft-node]');
    if (nodeEl) {
      const nid = nodeEl.getAttribute('data-ft-node');
      if (quizState.active && !quizState.finished && !quizState.lastPick) {
        const q = quizState.items[quizState.idx];
        const correct = nid === q.answerId;
        if (correct) quizState.score += 1;
        quizState.lastPick = { pickedId: nid, answerId: q.answerId, correct };
        selectedNodeId = q.answerId;
        syncKinTabs();
      } else if (nid) {
        selectedNodeId = nid;
        syncKinTabs();
      }
    }
  });
})();
