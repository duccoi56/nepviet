/* === ĐỢT AO (v13.5.5): TRỢ LÝ MÂM CỖ 3 MIỀN (18 DỊP · MẶN/CHAY · NGŨ QUẢ 3 MIỀN) === */
(function () {
  'use strict';

  const STORAGE_CHECKS = 'nepviet_feast_checks_v1';
  const STORAGE_CUSTOM = 'nepviet_feast_custom_items_v1';
  const STORAGE_PREF = 'nepviet_feast_pref_v1';

  const REGIONS = [
    { id: 'bac', label: 'Miền Bắc' },
    { id: 'trung', label: 'Miền Trung' },
    { id: 'nam', label: 'Miền Nam' }
  ];

  const TRAY_COUNTS = [
    { n: 1, label: '1 mâm (6 người)' },
    { n: 2, label: '2 mâm (12 người)' },
    { n: 3, label: '3 mâm (18 người)' },
    { n: 4, label: '4 mâm (24 người)' }
  ];

  /* Danh mục 18 dịp lễ chuẩn 3 miền — định lượng tính cho 1 mâm (6 người) */
  const FEAST_OCCASIONS = [
    {
      id: 'tat-nien',
      title: 'Cỗ Tất niên (30 Tết)',
      badge: 'Tết Nguyên Đán',
      prayerId: 'cung-tat-nien-chieu-30',
      meaning: 'Bữa cơm đoàn viên khép lại năm cũ, kính mời gia tiên về ăn Tết cùng con cháu.',
      etiquette: 'Bày đủ bát đũa, mâm ngũ quả, chén rượu trắng và đĩa trầu cau; cúng vào chiều 30 (hoặc 29 tháng thiếu).',
      budgetPerTray: 750000,
      regions: {
        bac: {
          dishes: [
            { name: 'Bánh chưng xanh', role: 'Món chủ đạo' },
            { name: 'Gà trống luộc ngậm hoa hồng', role: 'Món chính' },
            { name: 'Canh măng khô hầm móng giò', role: 'Món canh' },
            { name: 'Nem rán (chả giò) nhân thịt mộc nhĩ', role: 'Món chiên' },
            { name: 'Giò lụa & Thịt nấu đông', role: 'Món nguội' },
            { name: 'Xôi gấc đỏ & Dưa hành muối', role: 'Kèm lễ' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Gà trống ta nguyên con', qty: 1, unit: 'con (~1,8kg)' },
            { group: 'Thịt cá & Trứng', name: 'Móng giò heo + thịt vai xay', qty: 1.2, unit: 'kg' },
            { group: 'Thịt cá & Trứng', name: 'Giò lụa ngon', qty: 0.5, unit: 'kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Bánh chưng + gạo nếp gấc', qty: 2, unit: 'chiếc/kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Măng khô, miến dong, mộc nhĩ, bánh đa nem', qty: 1, unit: 'bộ' },
            { group: 'Rau củ & Gia vị', name: 'Dưa hành muối, lá chanh, hành mùi, gừng', qty: 1, unit: 'phần' },
            { group: 'Hoa quả & Lễ vật', name: 'Mâm ngũ quả, hoa đào/cúc, trầu cau, rượu trắng', qty: 1, unit: 'lễ' }
          ]
        },
        trung: {
          dishes: [
            { name: 'Bánh tét nhân đậu xanh thịt mỡ', role: 'Món chủ đạo' },
            { name: 'Thịt heo ngâm nước mắm', role: 'Món nguội' },
            { name: 'Gà bóp rau răm hành tây', role: 'Món chính' },
            { name: 'Nem chua & Tré Huế', role: 'Đặc sản' },
            { name: 'Canh miến lòng gà / Măng hầm', role: 'Món canh' },
            { name: 'Dưa món củ cải cà rốt', role: 'Kèm lễ' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Gà ta thả vườn', qty: 1, unit: 'con (~1,6kg)' },
            { group: 'Thịt cá & Trứng', name: 'Thịt ba chỉ heo (ngâm mắm)', qty: 0.8, unit: 'kg' },
            { group: 'Thịt cá & Trứng', name: 'Nem chua & Tré đặc sản', qty: 1, unit: 'phần' },
            { group: 'Đồ khô & Gạo nếp', name: 'Bánh tét đòn lớn', qty: 2, unit: 'đòn' },
            { group: 'Rau củ & Gia vị', name: 'Rau răm, hành tây, dưa món (củ cải, đu đủ, kiệu)', qty: 1, unit: 'phần' },
            { group: 'Hoa quả & Lễ vật', name: 'Hoa vạn thọ/cúc, trái cây tươi, trầu cau, trà rượu', qty: 1, unit: 'lễ' }
          ]
        },
        nam: {
          dishes: [
            { name: 'Bánh tét lá cẩm / nhân đậu thịt', role: 'Món chủ đạo' },
            { name: 'Thịt kho hột vịt nước dừa', role: 'Món chính' },
            { name: 'Canh khổ qua nhồi thịt', role: 'Món canh' },
            { name: 'Chả giò rế & Lạp xưởng chiên', role: 'Món chiên' },
            { name: 'Gỏi ngó sen tôm thịt', role: 'Món gỏi' },
            { name: 'Củ kiệu tôm khô', role: 'Kèm lễ' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Thịt ba rọi + trứng vịt (kho tàu)', qty: 1, unit: 'kg + 8 trứng' },
            { group: 'Thịt cá & Trứng', name: 'Thịt nạc xay + tôm tươi + lạp xưởng', qty: 0.8, unit: 'kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Bánh tét + tôm khô + bánh tráng rế', qty: 2, unit: 'đòn/gói' },
            { group: 'Rau củ & Gia vị', name: 'Khổ qua (mướp đắng), ngó sen, củ kiệu, dừa tươi', qty: 1, unit: 'phần' },
            { group: 'Hoa quả & Lễ vật', name: 'Mâm Cầu – Dừa – Đủ – Xoài, hoa mai/cúc, trà rượu', qty: 1, unit: 'lễ' }
          ]
        }
      }
    },
    {
      id: 'mung-1-tet',
      title: 'Cỗ Mùng 1 Tết Nguyên Đán',
      badge: 'Tết Nguyên Đán',
      prayerId: 'tet-nguyen-dan',
      meaning: 'Dâng lễ sáng đầu năm mới cầu bình an, tài lộc, gia đạo thuận hòa.',
      etiquette: 'Thường cúng trước giờ Ngọ (11h trưa); ưu tiên món sắc đỏ – vàng cát tường như xôi gấc, gà luộc.',
      budgetPerTray: 680000,
      regions: {
        bac: {
          dishes: [
            { name: 'Xôi gấc đỏ đậu xanh', role: 'Cát tường' },
            { name: 'Gà luộc chặt lá chanh', role: 'Món chính' },
            { name: 'Canh bóng thả thập cẩm', role: 'Món canh' },
            { name: 'Bánh chưng rán / luộc', role: 'Món chủ đạo' },
            { name: 'Chả quế & Giò thủ (giò xào)', role: 'Món nguội' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Gà ta luộc + giò xào + chả quế', qty: 1, unit: 'bộ' },
            { group: 'Đồ khô & Gạo nếp', name: 'Gạo nếp cái hoa vàng, quả gấc, bóng bì, nấm hương', qty: 1, unit: 'bộ' },
            { group: 'Rau củ & Gia vị', name: 'Su hào, cà rốt, đậu Hà Lan, hành lá, lá chanh', qty: 1, unit: 'phần' },
            { group: 'Hoa quả & Lễ vật', name: 'Trầu cau, rượu nếp, bánh mứt Tết, hương hoa', qty: 1, unit: 'lễ' }
          ]
        },
        trung: {
          dishes: [
            { name: 'Bánh tét & Dưa món', role: 'Món chủ đạo' },
            { name: 'Gà luộc muối tiêu chanh', role: 'Món chính' },
            { name: 'Ram cuốn chiên giòn', role: 'Món chiên' },
            { name: 'Canh măng tươi nấu sườn', role: 'Món canh' },
            { name: 'Chả bò Đà Nẵng / Huế', role: 'Món nguội' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Gà ta + sườn non + chả bò', qty: 1.5, unit: 'kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Bánh tét, bánh tráng cuốn ram, miến', qty: 1, unit: 'bộ' },
            { group: 'Rau củ & Gia vị', name: 'Măng tươi, rau thơm, chanh ớt, dưa món', qty: 1, unit: 'phần' },
            { group: 'Hoa quả & Lễ vật', name: 'Trà sen, bánh in, mứt gừng, hoa tươi', qty: 1, unit: 'lễ' }
          ]
        },
        nam: {
          dishes: [
            { name: 'Thịt kho tàu hột vịt', role: 'Món chính' },
            { name: 'Canh khổ qua nhồi thịt', role: 'Món canh' },
            { name: 'Bánh tét chiên & Củ kiệu', role: 'Món chủ đạo' },
            { name: 'Chả lụa & Nem nướng', role: 'Món nguội' },
            { name: 'Dưa giá hẹ chua ngọt', role: 'Kèm lễ' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Thịt ba rọi, trứng vịt, chả lụa, thịt xay', qty: 1.4, unit: 'kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Bánh tét, bún tàu, nấm mèo', qty: 1, unit: 'bộ' },
            { group: 'Rau củ & Gia vị', name: 'Khổ qua, giá đỗ, hẹ, cà rốt, củ kiệu', qty: 1, unit: 'phần' },
            { group: 'Hoa quả & Lễ vật', name: 'Dưa hấu đỏ, mứt dừa, trà rượu, hoa mai', qty: 1, unit: 'lễ' }
          ]
        }
      }
    },
    {
      id: 'ong-cong-ong-tao',
      title: 'Cỗ Ông Công Ông Táo (23 Chạp)',
      badge: 'Tháng Chạp',
      prayerId: 'ong-cong-ong-tao',
      meaning: 'Tiễn Táo Quân về trời tấu trình việc gia đạo trong năm, cầu năm mới ấm no.',
      etiquette: 'Cúng trước 12h trưa ngày 23 tháng Chạp; miền Bắc chuẩn bị 3 con cá chép sống để phóng sinh.',
      budgetPerTray: 520000,
      regions: {
        bac: {
          dishes: [
            { name: 'Xôi gấc / Xôi vò', role: 'Lễ chính' },
            { name: 'Gà luộc cánh tiên', role: 'Món chính' },
            { name: 'Canh mọc nấm hương', role: 'Món canh' },
            { name: 'Nem rán & Giò lụa', role: 'Món mặn' },
            { name: '3 con cá chép đỏ sống (phóng sinh)', role: 'Lễ vật đặc trưng' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Gà ta + giò sống + giò lụa', qty: 1.8, unit: 'kg' },
            { group: 'Thịt cá & Trứng', name: 'Cá chép đỏ sống khỏe (để phóng sinh)', qty: 3, unit: 'con' },
            { group: 'Đồ khô & Gạo nếp', name: 'Gạo nếp, gấc, nấm hương, miến', qty: 1, unit: 'bộ' },
            { group: 'Hoa quả & Lễ vật', name: 'Bộ mũ áo hia Táo Quân, trầu cau, hoa cúc vàng', qty: 1, unit: 'bộ' }
          ]
        },
        trung: {
          dishes: [
            { name: 'Cá thu / Cá ngừ kho đậm đà', role: 'Món chính' },
            { name: 'Gà luộc hoặc Thịt heo luộc', role: 'Món mặn' },
            { name: 'Xôi đậu xanh', role: 'Lễ chính' },
            { name: 'Canh rau củ nấu tôm', role: 'Món canh' },
            { name: 'Chè trôi nước (chè xôi nước)', role: 'Lễ ngọt' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Cá thu cắt lát + thịt ba chỉ + tôm tươi', qty: 1.2, unit: 'kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Gạo nếp, đậu xanh, bột nếp làm chè trôi nước', qty: 1, unit: 'bộ' },
            { group: 'Hoa quả & Lễ vật', name: 'Ngựa giấy có yên cương, hoa tươi, trái cây, trầu cau', qty: 1, unit: 'bộ' }
          ]
        },
        nam: {
          dishes: [
            { name: 'Thịt heo quay / Luộc', role: 'Món chính' },
            { name: 'Xôi vò hoặc Xôi gấc', role: 'Lễ chính' },
            { name: 'Chè trôi nước gừng nóng', role: 'Lễ ngọt' },
            { name: 'Thèo lèo cứt chuột (kẹo mè xửng đậu phộng)', role: 'Lễ vật đặc trưng' },
            { name: 'Bộ “Cò bay ngựa chạy” giấy', role: 'Lễ vật' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Thịt heo quay giòn bì', qty: 0.8, unit: 'kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Bột nếp, đậu xanh, đường thốt nốt, thèo lèo', qty: 1, unit: 'bộ' },
            { group: 'Hoa quả & Lễ vật', name: 'Bộ giấy cúng Táo Quân (cò bay ngựa chạy), hoa cúc, trái cây', qty: 1, unit: 'bộ' }
          ]
        }
      }
    },
    {
      id: 'tet-nguyen-tieu',
      title: 'Cỗ Rằm tháng Giêng (Nguyên Tiêu)',
      badge: 'Lễ Rằm lớn',
      prayerId: 'tet-nguyen-tieu',
      meaning: '“Cúng cả năm không bằng Rằm tháng Giêng” — cầu phúc lành, giải hạn và khởi đầu hanh thông.',
      etiquette: 'Thường làm 1 mâm lễ chay cúng Phật và 1 mâm lễ mặn cúng gia tiên vào trưa 14 hoặc 15 tháng Giêng.',
      budgetPerTray: 550000,
      regions: {
        bac: {
          dishes: [
            { name: 'Bánh trôi nước (chè trôi)', role: 'Lễ ngọt' },
            { name: 'Gà trống luộc & Xôi gấc', role: 'Món chính' },
            { name: 'Canh măng miến gà', role: 'Món canh' },
            { name: 'Nem rán & Nộm su hào cà rốt', role: 'Món kèm' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Gà ta + thịt vai xay', qty: 1.8, unit: 'kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Gạo nếp, gấc, bột nếp bánh trôi, miến dong', qty: 1, unit: 'bộ' },
            { group: 'Rau củ & Gia vị', name: 'Su hào, cà rốt, lạc rang, rau mùi', qty: 1, unit: 'phần' },
            { group: 'Hoa quả & Lễ vật', name: 'Hoa tươi, ngũ quả, chè khô, rượu trắng', qty: 1, unit: 'lễ' }
          ]
        },
        trung: {
          dishes: [
            { name: 'Xôi đậu phộng / Xôi gấc', role: 'Lễ chính' },
            { name: 'Gà luộc bóp rau răm', role: 'Món chính' },
            { name: 'Chè đậu ván / Chè trôi nước', role: 'Lễ ngọt' },
            { name: 'Canh nấm thập cẩm', role: 'Món canh' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Gà ta nguyên con', qty: 1, unit: 'con' },
            { group: 'Đồ khô & Gạo nếp', name: 'Nếp, đậu ván, đường phèn, nấm hương', qty: 1, unit: 'bộ' },
            { group: 'Hoa quả & Lễ vật', name: 'Trầu cau, hoa cúc, trái cây theo mùa', qty: 1, unit: 'lễ' }
          ]
        },
        nam: {
          dishes: [
            { name: 'Chè trôi nước (viên tròn viên mãn)', role: 'Lễ ngọt' },
            { name: 'Thịt kho trứng / Heo quay', role: 'Món chính' },
            { name: 'Canh khổ qua / Canh kiểm chay', role: 'Món canh' },
            { name: 'Xôi gấc hoặc Xôi vị lá dứa', role: 'Lễ chính' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Thịt heo quay hoặc ba rọi', qty: 1, unit: 'kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Bột nếp, đậu xanh, nước cốt dừa, nếp lá dứa', qty: 1, unit: 'bộ' },
            { group: 'Hoa quả & Lễ vật', name: 'Trái cây 5 loại, bông vạn thọ/cúc, trà thơm', qty: 1, unit: 'lễ' }
          ]
        }
      }
    },
    {
      id: 'gio-to-gia-tien',
      title: 'Cỗ Giỗ Gia tiên truyền thống',
      badge: 'Gia lễ',
      prayerId: 'tho-cung-to-tien',
      meaning: 'Tưởng nhớ công đức người đã khuất, gắn kết anh em con cháu trong dòng tộc.',
      etiquette: 'Ưu tiên nấu thêm 1–2 món lúc sinh thời người quá cố yêu thích; có cả cơm trắng, canh và muối trắng.',
      budgetPerTray: 720000,
      regions: {
        bac: {
          dishes: [
            { name: 'Xôi trắng hành phi / Xôi vò', role: 'Cơm xôi' },
            { name: 'Gà luộc lá chanh', role: 'Món chính' },
            { name: 'Giò lụa & Nem rán', role: 'Món mặn' },
            { name: 'Canh măng sườn / Canh bóng thả', role: 'Món canh' },
            { name: 'Bò xào cần tỏi & Nộm ngó sen', role: 'Món xào/gỏi' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Gà ta + sườn non + thịt bò thăn + giò lụa', qty: 2.2, unit: 'kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Gạo nếp, đậu xanh, măng khô, bánh đa nem', qty: 1, unit: 'bộ' },
            { group: 'Rau củ & Gia vị', name: 'Cần tây, tỏi tây, ngó sen, hành phi, rau thơm', qty: 1, unit: 'phần' },
            { group: 'Hoa quả & Lễ vật', name: 'Hoa huệ trắng/cúc vàng, trầu cau, rượu trắng, trà', qty: 1, unit: 'lễ' }
          ]
        },
        trung: {
          dishes: [
            { name: 'Gà luộc xé phay bóp hành răm', role: 'Món chính' },
            { name: 'Heo quay bánh hỏi', role: 'Món chính' },
            { name: 'Bò kho / Bò nấu đậu', role: 'Món hầm' },
            { name: 'Ram cuốn & Gỏi mít non tôm thịt', role: 'Món khai vị' },
            { name: 'Xôi đậu xanh & Cơm trắng', role: 'Cơm xôi' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Gà ta + heo quay + thịt bò nạm + tôm tươi', qty: 2.2, unit: 'kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Bánh hỏi, gạo nếp, đậu xanh, bánh tráng', qty: 1, unit: 'bộ' },
            { group: 'Rau củ & Gia vị', name: 'Mít non, rau răm, cà rốt, gia vị bò kho', qty: 1, unit: 'phần' },
            { group: 'Hoa quả & Lễ vật', name: 'Hoa tươi, trái cây, trầu cau, trà rượu', qty: 1, unit: 'lễ' }
          ]
        },
        nam: {
          dishes: [
            { name: 'Thịt kho hột vịt / Phá lấu tai heo', role: 'Món chính' },
            { name: 'Cà ri gà nấu khoai lang bánh mì', role: 'Món hầm' },
            { name: 'Gỏi ngó sen tôm thịt bánh phồng', role: 'Món gỏi' },
            { name: 'Cá lóc nướng trui / Hấp bầu', role: 'Món cá' },
            { name: 'Bánh ít trần / Bánh ít lá gai tráng miệng', role: 'Tráng miệng' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Gà ta + cá lóc đồng + thịt ba rọi + tôm sú', qty: 2.4, unit: 'kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Bánh mì, bánh phồng tôm, bột cà ri, nước cốt dừa', qty: 1, unit: 'bộ' },
            { group: 'Rau củ & Gia vị', name: 'Khoai lang, sả, ngó sen, bầu non, rau sống', qty: 1, unit: 'phần' },
            { group: 'Hoa quả & Lễ vật', name: 'Bánh ít, trái cây tươi, hoa vạn thọ/cúc, trà rượu', qty: 1, unit: 'lễ' }
          ]
        }
      }
    },
    {
      id: 'le-vu-lan-ram-thang-bay',
      title: 'Cỗ Rằm tháng Bảy (Vu Lan)',
      badge: 'Lễ Rằm lớn',
      prayerId: 'le-vu-lan-ram-thang-bay',
      meaning: 'Mùa báo hiếu cha mẹ (Vu Lan) và cúng bố thí chúng sinh ngày Xá tội vong nhân.',
      etiquette: 'Mâm cúng Phật làm đồ chay; mâm cúng gia tiên làm trong nhà; mâm cúng chúng sinh bày ngoài sân vào chiều tối.',
      budgetPerTray: 500000,
      regions: {
        bac: {
          dishes: [
            { name: 'Xôi vò chè hoa cau', role: 'Lễ chay/mặn' },
            { name: 'Gà luộc / Nem rán chay hoặc mặn', role: 'Món chính' },
            { name: 'Canh nấm hạt sen thanh đạm', role: 'Món canh' },
            { name: 'Cháo loãng, bỏng ngô, khoai luộc (cúng chúng sinh)', role: 'Ngoài sân' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Gà ta hoặc đậu phụ, chả chay', qty: 1.4, unit: 'kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Gạo nếp, đậu xanh, hạt sen, bột sắn dây, bỏng ngô', qty: 1, unit: 'bộ' },
            { group: 'Rau củ & Gia vị', name: 'Nấm hương tươi, khoai lang, ngô luộc', qty: 1, unit: 'phần' },
            { group: 'Hoa quả & Lễ vật', name: 'Muối gạo, bánh kẹo, hoa sen/cúc, trái cây', qty: 1, unit: 'lễ' }
          ]
        },
        trung: {
          dishes: [
            { name: 'Mâm chay: Mít kho, Đậu khuôn chiên sả', role: 'Món chay' },
            { name: 'Gỏi hoa chuối đậu phộng', role: 'Món gỏi' },
            { name: 'Canh chua nấm chay / Canh bí đỏ', role: 'Món canh' },
            { name: 'Cháo trắng lá đa & Khoai sắn luộc', role: 'Ngoài sân' }
          ],
          items: [
            { group: 'Đồ khô & Gạo nếp', name: 'Đậu khuôn, gạo nấu cháo, đậu phộng, nước tương', qty: 1, unit: 'bộ' },
            { group: 'Rau củ & Gia vị', name: 'Mít non, hoa chuối, bí đỏ, nấm rơm, khoai lang', qty: 1.5, unit: 'kg' },
            { group: 'Hoa quả & Lễ vật', name: 'Muối gạo, bánh tráng nướng, hoa tươi, trái cây', qty: 1, unit: 'lễ' }
          ]
        },
        nam: {
          dishes: [
            { name: 'Lẩu nấm chay / Canh kiểm nước dừa', role: 'Món canh' },
            { name: 'Chả giò chay & Đậu hũ kho nấm rơm', role: 'Món chính' },
            { name: 'Xôi đậu phộng / Chè đậu trắng', role: 'Lễ ngọt' },
            { name: 'Cháo trắng, mía chặt khúc, bánh kẹo (cúng cô hồn)', role: 'Ngoài sân' }
          ],
          items: [
            { group: 'Đồ khô & Gạo nếp', name: 'Đậu hũ, tàu hũ ky, đậu trắng, gạo nếp, bánh tráng', qty: 1, unit: 'bộ' },
            { group: 'Rau củ & Gia vị', name: 'Nấm rơm, bí đỏ, khoai lang, mía cây chặt khúc', qty: 1.5, unit: 'kg' },
            { group: 'Hoa quả & Lễ vật', name: 'Muối gạo, bánh kẹo, hoa cúc, trái cây', qty: 1, unit: 'lễ' }
          ]
        }
      }
    },
    {
      id: 'doan-ngo',
      title: 'Cỗ Tết Đoan Ngọ (Mùng 5/5)',
      badge: 'Lễ theo mùa',
      prayerId: 'tet-doan-ngo',
      meaning: '“Tết giết sâu bọ” giữa mùa hạ, cầu mùa màng bội thu và sức khỏe tiêu trừ bệnh tật.',
      etiquette: 'Cúng vào chính giờ Ngọ (11h–13h trưa mùng 5/5 Âm lịch); sáng sớm ăn rượu nếp và hoa quả chua.',
      budgetPerTray: 360000,
      regions: {
        bac: {
          dishes: [
            { name: 'Cơm rượu nếp cẩm & nếp cái hoa vàng', role: 'Đặc trưng' },
            { name: 'Mận hậu, vải thiều, đào tươi', role: 'Hoa quả mùa hạ' },
            { name: 'Bánh gio (bánh tro) chấm mật mía', role: 'Lễ ngọt' },
            { name: 'Vịt luộc / Canh măng vịt (một số vùng)', role: 'Món mặn' }
          ],
          items: [
            { group: 'Đồ khô & Gạo nếp', name: 'Cơm rượu nếp cẩm + nếp trắng', qty: 1, unit: 'kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Bánh gio + mật mía', qty: 10, unit: 'chiếc' },
            { group: 'Hoa quả & Lễ vật', name: 'Vải thiều, mận hậu Bắc Hà, hoa sen/huệ', qty: 2, unit: 'kg' }
          ]
        },
        trung: {
          dishes: [
            { name: 'Thịt vịt luộc chấm mắm gừng / Cháo vịt', role: 'Đặc trưng' },
            { name: 'Cơm rượu nếp', role: 'Lễ chính' },
            { name: 'Bánh ú tro chấm đường cát', role: 'Lễ ngọt' },
            { name: 'Chè kê / Chè đậu xanh', role: 'Tráng miệng' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Vịt cỏ làm sạch', qty: 1, unit: 'con (~1,6kg)' },
            { group: 'Đồ khô & Gạo nếp', name: 'Cơm rượu, bánh ú tro, kê vàng', qty: 1, unit: 'bộ' },
            { group: 'Rau củ & Gia vị', name: 'Gừng tươi, tỏi ớt, rau sống, bắp chuối', qty: 1, unit: 'phần' },
            { group: 'Hoa quả & Lễ vật', name: 'Trái cây mùa hè, hoa tươi, trà thơm', qty: 1, unit: 'lễ' }
          ]
        },
        nam: {
          dishes: [
            { name: 'Cơm rượu viên tròn nước đường', role: 'Đặc trưng' },
            { name: 'Bánh ú nước tro nhân đậu xanh', role: 'Lễ ngọt' },
            { name: 'Vịt xiêm quay hoặc Nấu chao', role: 'Món chính' },
            { name: 'Chè trôi nước & Trái cây miệt vườn', role: 'Tráng miệng' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Vịt xiêm (hoặc vịt quay sẵn)', qty: 1, unit: 'con' },
            { group: 'Đồ khô & Gạo nếp', name: 'Cơm rượu viên, bánh ú nước tro, chao môn', qty: 1, unit: 'bộ' },
            { group: 'Hoa quả & Lễ vật', name: 'Chôm chôm, măng cụt, sầu riêng/xoài, hoa tươi', qty: 2, unit: 'kg' }
          ]
        }
      }
    },
    {
      id: 'trung-thu',
      title: 'Mâm cỗ Trông Trăng Trung Thu',
      badge: 'Lễ theo mùa',
      prayerId: 'tet-trung-thu',
      meaning: 'Tết Đoàn viên giữa mùa thu, bày mâm ngũ quả tỉa hình thú cho trẻ nhỏ phá cỗ dưới ánh trăng.',
      etiquette: 'Bày mâm cúng gia tiên ban ngày, tối 15/8 bày mâm trông trăng ngoài sân với đèn ông sao và trà sen.',
      budgetPerTray: 420000,
      regions: {
        bac: {
          dishes: [
            { name: 'Bánh nướng & Bánh dẻo thập cẩm', role: 'Chủ đạo' },
            { name: 'Cốm làng Vòng & Chuối tiêu trứng cuốc', role: 'Đặc sản thu' },
            { name: 'Bưởi diễn/bưởi đào tỉa chó bưởi', role: 'Nghệ thuật bày mâm' },
            { name: 'Hồng ngâm, na dai, nhãn lồng & Trà sen', role: 'Thưởng trà' }
          ],
          items: [
            { group: 'Đồ khô & Gạo nếp', name: 'Hộp bánh nướng + bánh dẻo (4 chiếc) + cốm tươi', qty: 1, unit: 'bộ' },
            { group: 'Hoa quả & Lễ vật', name: 'Bưởi chín, hồng ngâm, na dai, chuối tiêu, trà sen', qty: 1, unit: 'mâm' },
            { group: 'Hoa quả & Lễ vật', name: 'Đèn ông sao, nến nhỏ, hoa cúc vàng', qty: 1, unit: 'bộ' }
          ]
        },
        trung: {
          dishes: [
            { name: 'Bánh Trung thu nướng nhân thập cẩm / hạt sen', role: 'Chủ đạo' },
            { name: 'Thanh trà Huế / Bưởi da xanh', role: 'Hoa quả' },
            { name: 'Mè xửng & Trà cung đình', role: 'Thưởng trà' },
            { name: 'Hồng giòn, thanh long, mía tím', role: 'Bày mâm' }
          ],
          items: [
            { group: 'Đồ khô & Gạo nếp', name: 'Bánh Trung thu + mè xửng + trà cung đình', qty: 1, unit: 'bộ' },
            { group: 'Hoa quả & Lễ vật', name: 'Thanh trà/bưởi, thanh long, hồng giòn, đèn lồng', qty: 1, unit: 'mâm' }
          ]
        },
        nam: {
          dishes: [
            { name: 'Bánh Trung thu thập cẩm trứng muối & Bánh pía', role: 'Chủ đạo' },
            { name: 'Bưởi năm roi, mãng cầu, thanh long ruột đỏ', role: 'Hoa quả' },
            { name: 'Trà lài nóng & Hạt dưa', role: 'Thưởng trà' }
          ],
          items: [
            { group: 'Đồ khô & Gạo nếp', name: 'Bánh Trung thu trứng muối + bánh pía + trà lài', qty: 1, unit: 'bộ' },
            { group: 'Hoa quả & Lễ vật', name: 'Bưởi năm roi, thanh long, nhãn, đèn lồng giấy kiếng', qty: 1, unit: 'mâm' }
          ]
        }
      }
    },
    {
      id: 'day-thang-thoi-noi',
      title: 'Mâm cúng Đầy tháng / Thôi nôi',
      badge: 'Vòng đời',
      prayerId: 'sinh-con-day-thang-thoi-noi',
      meaning: 'Tạ ơn 12 Bà Mụ và Đức Ông đã nặn ra và che chở cho bé tròn tháng / tròn năm đầu đời.',
      etiquette: 'Bày 12 chén chè nhỏ + 1 tô chè lớn, 12 đĩa xôi nhỏ + 1 đĩa lớn; bé trai cúng chè đậu trắng, bé gái cúng chè trôi nước (Nam Bộ).',
      budgetPerTray: 620000,
      regions: {
        bac: {
          dishes: [
            { name: '12 đĩa xôi gấc nhỏ + 1 đĩa lớn', role: 'Kính 12 Bà Mụ' },
            { name: '12 chén chè hoa cau / chè đậu xanh + 1 tô lớn', role: 'Kính 12 Bà Mụ' },
            { name: 'Gà trống luộc chéo cánh', role: 'Lễ Đức Ông' },
            { name: '12 miếng trầu têm cánh phượng + 1 miếng lớn', role: 'Lễ vật' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Gà trống ta luộc đẹp dáng', qty: 1, unit: 'con' },
            { group: 'Đồ khô & Gạo nếp', name: 'Gạo nếp, quả gấc, đậu xanh không vỏ, bột sắn', qty: 1.5, unit: 'kg' },
            { group: 'Hoa quả & Lễ vật', name: 'Trầu cau têm cánh phượng, hoa đồng tiền/cát tường, ngũ quả', qty: 1, unit: 'lễ' }
          ]
        },
        trung: {
          dishes: [
            { name: '12 phần xôi đậu xanh + 1 đĩa lớn', role: 'Kính 12 Bà Mụ' },
            { name: '12 chén chè đậu ván / chè trôi nước', role: 'Kính 12 Bà Mụ' },
            { name: 'Gà luộc hoặc Heo quay miếng', role: 'Lễ Đức Ông' },
            { name: 'Bánh hỏi thịt quay & Hoa quả', role: 'Bày mâm' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Gà ta hoặc thịt heo quay', qty: 1.5, unit: 'kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Nếp, đậu xanh, đậu ván, bánh hỏi', qty: 1.5, unit: 'kg' },
            { group: 'Hoa quả & Lễ vật', name: '13 miếng trầu cau, hoa tươi, trái cây, nến', qty: 1, unit: 'lễ' }
          ]
        },
        nam: {
          dishes: [
            { name: '12 chén chè trôi nước (bé gái) / chè đậu trắng (bé trai)', role: 'Đặc trưng Nam Bộ' },
            { name: '12 đĩa xôi gấc / xôi lá cẩm + 1 đĩa lớn', role: 'Kính 12 Bà Mụ' },
            { name: 'Gà luộc hoặc Vịt luộc + Bánh hỏi heo quay', role: 'Lễ Đức Ông' },
            { name: 'Mâm đồ chơi bốc chọn nghề (nếu là Thôi nôi)', role: 'Nghi thức vui' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Gà ta + heo quay bánh hỏi', qty: 1.8, unit: 'kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Bột nếp/đậu trắng, nước cốt dừa, nếp gấc', qty: 1.5, unit: 'kg' },
            { group: 'Hoa quả & Lễ vật', name: 'Trầu têm, 12 đôi hài xanh (giấy), hoa cát tường, ngũ quả', qty: 1, unit: 'lễ' }
          ]
        }
      }
    },
    {
      id: 'tan-gia',
      title: 'Cỗ Nhập trạch / Tân gia',
      badge: 'Gia lễ',
      prayerId: 'dong-tho-nhap-trach',
      meaning: 'Kính báo Thổ Công, Thổ Địa và rước gia tiên về an vị tại ngôi nhà mới.',
      etiquette: 'Chuẩn bị thêm bộ Tam sên (thịt luộc, tôm, trứng), hũ gạo – muối – nước và đun ấm nước sôi khai bếp.',
      budgetPerTray: 780000,
      regions: {
        bac: {
          dishes: [
            { name: 'Xôi gấc đỏ (cầu may mắn)', role: 'Lễ chính' },
            { name: 'Gà trống luộc & Giò lụa', role: 'Món mặn' },
            { name: 'Bộ Tam sên (thịt ba chỉ, tôm luộc, trứng vịt)', role: 'Kính Thổ Công' },
            { name: 'Canh mọc nấm hương & Nem rán', role: 'Đãi khách' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Gà ta + ba chỉ + tôm sú + trứng vịt + giò lụa', qty: 2.2, unit: 'kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Gạo nếp, gấc, hũ gạo + muối + nước mới', qty: 1, unit: 'bộ' },
            { group: 'Hoa quả & Lễ vật', name: 'Ngũ quả, hoa hồng/cúc, trầu cau, trà rượu, bếp ga/ấm đun', qty: 1, unit: 'lễ' }
          ]
        },
        trung: {
          dishes: [
            { name: 'Heo quay bánh hỏi & Gà luộc', role: 'Món chính' },
            { name: 'Xôi gấc / Xôi đậu xanh', role: 'Lễ chính' },
            { name: 'Bộ Tam sên kính Thổ Thần', role: 'Lễ vật' },
            { name: 'Gỏi tôm thịt & Canh chua cá lóc', role: 'Đãi khách' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Heo quay + gà ta + tôm + trứng vịt', qty: 2.2, unit: 'kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Bánh hỏi, gạo nếp, hũ gạo muối nước', qty: 1, unit: 'bộ' },
            { group: 'Hoa quả & Lễ vật', name: 'Ngũ quả, hoa tươi, trầu cau, trà rượu', qty: 1, unit: 'lễ' }
          ]
        },
        nam: {
          dishes: [
            { name: 'Heo sữa quay / Heo quay miếng bánh hỏi', role: 'Món chính' },
            { name: 'Bộ Tam sên (thịt luộc, cua/tôm, trứng vịt)', role: 'Kính Thổ Địa' },
            { name: 'Xôi gấc & Chè trôi nước', role: 'Lễ ngọt' },
            { name: 'Lẩu thái hải sản đãi khách tân gia', role: 'Đãi khách' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Heo quay + tôm cua + thịt ba rọi + trứng vịt', qty: 2.5, unit: 'kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Bánh hỏi, nếp gấc, chè trôi nước, hũ gạo muối', qty: 1, unit: 'bộ' },
            { group: 'Hoa quả & Lễ vật', name: 'Mâm ngũ quả, hoa đồng tiền/ly, trà rượu', qty: 1, unit: 'lễ' }
          ]
        }
      }
    },
    {
      id: 'cuoi-hoi',
      title: 'Mâm cỗ Cưới hỏi truyền thống',
      badge: 'Hỷ sự',
      prayerId: 'cuoi-hoi-truyen-thong',
      meaning: 'Mâm tiệc hỷ chúc phúc đôi uyên ương trăm năm hạnh phúc, kết tình thông gia bền chặt.',
      etiquette: 'Ưu tiên món sắc đỏ son, vàng óng; số lượng món chẵn (6 hoặc 8 món) tượng trưng song hỷ viên mãn.',
      budgetPerTray: 950000,
      regions: {
        bac: {
          dishes: [
            { name: 'Xôi gấc đơm khuôn chữ Hỷ', role: 'Cát tường' },
            { name: 'Gà ta hấp lá chanh & Giò lụa', role: 'Món chính' },
            { name: 'Tôm sú chiên hoàng bào', role: 'Món sang' },
            { name: 'Bò sốt tiêu đen bánh bao chiên', role: 'Món chính' },
            { name: 'Canh bóng thả thập cẩm & Nộm sứa', role: 'Món canh/gỏi' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Gà ta + tôm sú + bò thăn + giò lụa + sứa', qty: 2.6, unit: 'kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Gạo nếp gấc, bánh bao mini, bóng bì, nấm hương', qty: 1, unit: 'bộ' },
            { group: 'Hoa quả & Lễ vật', name: 'Trầu cau têm phượng, bánh cốm/phu thê, rượu vang/trà', qty: 1, unit: 'lễ' }
          ]
        },
        trung: {
          dishes: [
            { name: 'Gỏi tiến vua tôm thịt', role: 'Khai vị' },
            { name: 'Gà quay mật ong xôi chiên phồng', role: 'Món chính' },
            { name: 'Bò nấu lagu bánh mì', role: 'Món hầm' },
            { name: 'Cá chẽm hấp Hồng Kông', role: 'Món cá' },
            { name: 'Bánh phu thê Huế tráng miệng', role: 'Hỷ sự' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Gà ta + cá chẽm + bò bắp + tôm sú', qty: 2.8, unit: 'kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Rau tiến vua, bánh mì, xôi phồng, bánh phu thê', qty: 1, unit: 'bộ' },
            { group: 'Hoa quả & Lễ vật', name: 'Trầu cau, trà sen, rượu lễ, hoa tươi', qty: 1, unit: 'lễ' }
          ]
        },
        nam: {
          dishes: [
            { name: 'Gỏi ngó sen tôm thịt & Chả giò hải sản', role: 'Khai vị' },
            { name: 'Gà hấp hành xôi chiên', role: 'Món chính' },
            { name: 'Heo sữa quay bánh bao', role: 'Món sang' },
            { name: 'Lẩu hải sản bún tươi', role: 'Món lẩu' },
            { name: 'Chè hạt sen nhãn nhục / Bánh xu xê', role: 'Tráng miệng' }
          ],
          items: [
            { group: 'Thịt cá & Trứng', name: 'Gà ta + thịt heo quay + tôm mực hải sản', qty: 2.8, unit: 'kg' },
            { group: 'Đồ khô & Gạo nếp', name: 'Bún tươi, bánh bao, hạt sen, nhãn nhục, bánh xu xê', qty: 1, unit: 'bộ' },
            { group: 'Hoa quả & Lễ vật', name: 'Trầu cau, rượu cặp, trái cây, hoa tươi', qty: 1, unit: 'lễ' }
          ]
        }
      }
    },
    {
      id: 'chay-ram',
      title: 'Mâm cỗ Chay thanh tịnh (Mùng 1 / Rằm)',
      badge: 'Lễ Chay',
      prayerId: 'tuc-cung-ram-mung-mot',
      meaning: 'Dâng lễ thanh khiết cúng Phật và gia tiên, nuôi dưỡng tâm an lành và lòng từ bi.',
      etiquette: 'Dùng hoàn toàn nguyên liệu thực vật, không ngũ vị tân (hành, tỏi, hẹ, kiệu, nén) khi cúng Phật.',
      budgetPerTray: 340000,
      regions: {
        bac: {
          dishes: [
            { name: 'Xôi đỗ xanh vừng dừa', role: 'Món chính' },
            { name: 'Nem chay nấm hương củ đậu', role: 'Món chiên' },
            { name: 'Đậu phụ sốt nấm đông cô', role: 'Món mặn chay' },
            { name: 'Canh nấm hạt sen táo đỏ', role: 'Món canh' },
            { name: 'Nộm hoa chuối lạc rang', role: 'Món gỏi' }
          ],
          items: [
            { group: 'Đồ khô & Gạo nếp', name: 'Gạo nếp, đậu xanh, đậu phụ, hạt sen, táo đỏ, bánh đa nem', qty: 1, unit: 'bộ' },
            { group: 'Rau củ & Gia vị', name: 'Nấm hương, củ đậu, cà rốt, hoa chuối, lạc rang, boa-rô', qty: 1.5, unit: 'kg' },
            { group: 'Hoa quả & Lễ vật', name: 'Hoa sen/cúc vàng, ngũ quả tươi, trà sen', qty: 1, unit: 'lễ' }
          ]
        },
        trung: {
          dishes: [
            { name: 'Mít non kho tộ nước tương', role: 'Đặc trưng' },
            { name: 'Đậu khuôn chiên sả nghệ', role: 'Món chính' },
            { name: 'Ram nấm chay giòn rụm', role: 'Món chiên' },
            { name: 'Canh bí đỏ đậu phộng', role: 'Món canh' },
            { name: 'Chè hạt sen long nhãn', role: 'Tráng miệng' }
          ],
          items: [
            { group: 'Đồ khô & Gạo nếp', name: 'Đậu khuôn, đậu phộng, hạt sen, long nhãn, bánh tráng', qty: 1, unit: 'bộ' },
            { group: 'Rau củ & Gia vị', name: 'Mít non, bí đỏ, nấm rơm, sả, nghệ tươi', qty: 1.5, unit: 'kg' },
            { group: 'Hoa quả & Lễ vật', name: 'Hoa tươi, trái cây, trà thơm', qty: 1, unit: 'lễ' }
          ]
        },
        nam: {
          dishes: [
            { name: 'Canh kiểm nước cốt dừa Nam Bộ', role: 'Đặc trưng' },
            { name: 'Đậu hũ kho nấm rơm tiêu xanh', role: 'Món kho' },
            { name: 'Gỏi củ hũ dừa chay đậu phộng', role: 'Món gỏi' },
            { name: 'Chả giò chay khoai môn', role: 'Món chiên' },
            { name: 'Xôi lá dứa đậu xanh', role: 'Cơm xôi' }
          ],
          items: [
            { group: 'Đồ khô & Gạo nếp', name: 'Đậu hũ, tàu hũ ky, nước cốt dừa, nếp, đậu xanh', qty: 1, unit: 'bộ' },
            { group: 'Rau củ & Gia vị', name: 'Nấm rơm, củ hũ dừa, khoai môn, bí đỏ, lá dứa', qty: 1.8, unit: 'kg' },
            { group: 'Hoa quả & Lễ vật', name: 'Trái cây tươi, bông cúc/huệ, trà lài', qty: 1, unit: 'lễ' }
          ]
        }
      }
    },
{
        "id": "hoa-vang-tet",
        "title": "Cỗ Hóa vàng tiễn Tổ tiên (Mùng 3 – Mùng 5)",
        "badge": "Tết Nguyên Đán",
        "prayerId": "cung-hoa-vang-tien-to-tien",
        "meaning": "Nghi lễ khép lại ba ngày Tết, kính tiễn gia tiên hồi giá và cầu một năm làm ăn hanh thông.",
        "etiquette": "Cúng sáng hoặc trưa từ Mùng 3 đến Mùng 5 Tết; bày thêm cặp mía nguyên ngọn (tùy vùng), hóa vàng gọn gàng an toàn.",
        "budgetPerTray": 650000,
        "regions": {
            "bac": {
                "dishes": [
                    {
                        "name": "Gà trống luộc chặt lá chanh",
                        "role": "Món chính"
                    },
                    {
                        "name": "Bánh chưng luộc / rán giòn",
                        "role": "Món chủ đạo"
                    },
                    {
                        "name": "Nem rán hải sản hoặc thịt mộc nhĩ",
                        "role": "Món chiên"
                    },
                    {
                        "name": "Canh măng miến gà",
                        "role": "Món canh"
                    },
                    {
                        "name": "Nộm su hào cà rốt giải ngấy",
                        "role": "Món nộm"
                    }
                ],
                "items": [
                    {
                        "group": "Thịt cá & Trứng",
                        "name": "Gà trống ta nguyên con",
                        "qty": 1,
                        "unit": "con (~1,7kg)"
                    },
                    {
                        "group": "Thịt cá & Trứng",
                        "name": "Thịt vai xay + tôm tươi (làm nem)",
                        "qty": 0.5,
                        "unit": "kg"
                    },
                    {
                        "group": "Đồ khô & Gạo nếp",
                        "name": "Bánh chưng + miến dong + măng khô",
                        "qty": 1,
                        "unit": "bộ"
                    },
                    {
                        "group": "Rau củ & Gia vị",
                        "name": "Su hào, cà rốt, lạc rang, rau mùi, lá chanh",
                        "qty": 1,
                        "unit": "phần"
                    },
                    {
                        "group": "Hoa quả & Lễ vật",
                        "name": "Cặp mía nguyên ngọn, trầu cau, hoa tươi, rượu trà",
                        "qty": 1,
                        "unit": "lễ"
                    }
                ]
            },
            "trung": {
                "dishes": [
                    {
                        "name": "Gà luộc xé phay rau răm",
                        "role": "Món chính"
                    },
                    {
                        "name": "Bánh tét chiên giòn ăn dưa món",
                        "role": "Món chủ đạo"
                    },
                    {
                        "name": "Chả ram tôm đất",
                        "role": "Món chiên"
                    },
                    {
                        "name": "Thịt bò kho mật mía / quế",
                        "role": "Món mặn"
                    },
                    {
                        "name": "Canh chua cá bóp / nấm rau củ",
                        "role": "Món canh"
                    }
                ],
                "items": [
                    {
                        "group": "Thịt cá & Trứng",
                        "name": "Gà ta + thịt bò nạm + tôm đất",
                        "qty": 1.6,
                        "unit": "kg"
                    },
                    {
                        "group": "Đồ khô & Gạo nếp",
                        "name": "Bánh tét + bánh tráng cuốn ram",
                        "qty": 1,
                        "unit": "bộ"
                    },
                    {
                        "group": "Rau củ & Gia vị",
                        "name": "Rau răm, hành tây, dưa món, mật mía, quế",
                        "qty": 1,
                        "unit": "phần"
                    },
                    {
                        "group": "Hoa quả & Lễ vật",
                        "name": "Trái cây tươi, hoa cúc, trầu cau, trà rượu",
                        "qty": 1,
                        "unit": "lễ"
                    }
                ]
            },
            "nam": {
                "dishes": [
                    {
                        "name": "Gà luộc / Vịt quay chặt đĩa",
                        "role": "Món chính"
                    },
                    {
                        "name": "Thịt kho hột vịt & dưa giá",
                        "role": "Món mặn"
                    },
                    {
                        "name": "Canh khổ qua nhồi thịt",
                        "role": "Món canh"
                    },
                    {
                        "name": "Gỏi bưởi tôm thịt thanh mát",
                        "role": "Món gỏi"
                    },
                    {
                        "name": "Bánh tét củ kiệu tôm khô",
                        "role": "Món chủ đạo"
                    }
                ],
                "items": [
                    {
                        "group": "Thịt cá & Trứng",
                        "name": "Gà ta + thịt ba rọi + tôm tươi",
                        "qty": 1.8,
                        "unit": "kg"
                    },
                    {
                        "group": "Đồ khô & Gạo nếp",
                        "name": "Bánh tét + tôm khô + củ kiệu",
                        "qty": 1,
                        "unit": "bộ"
                    },
                    {
                        "group": "Rau củ & Gia vị",
                        "name": "Bưởi năm roi, khổ qua, dưa giá, rau răm",
                        "qty": 1,
                        "unit": "phần"
                    },
                    {
                        "group": "Hoa quả & Lễ vật",
                        "name": "Cặp mía, trái cây ngũ quả, hoa cúc/mai, trà rượu",
                        "qty": 1,
                        "unit": "lễ"
                    }
                ]
            }
        }
    },
    {
        "id": "le-mung-tho",
        "title": "Cỗ Mừng thọ & Lên lão đầu xuân",
        "badge": "Đời người",
        "prayerId": "cung-gia-tien-mung-tho",
        "meaning": "Tiệc hiếu kính mừng ông bà cha mẹ đạt mốc đại thọ (70, 80, 90 tuổi), gắn kết con cháu tứ đại đồng đường.",
        "etiquette": "Ưu tiên món mềm dễ tiêu, sắc đỏ – vàng cát tường (xôi gấc, bánh đào tiên, súp/canh bổ dưỡng) phù hợp người cao tuổi.",
        "budgetPerTray": 820000,
        "regions": {
            "bac": {
                "dishes": [
                    {
                        "name": "Xôi gấc đỏ khuôn chữ Thọ",
                        "role": "Cát tường"
                    },
                    {
                        "name": "Gà trống luộc da vàng óng",
                        "role": "Món chính"
                    },
                    {
                        "name": "Súp gà nấm hương hạt sen",
                        "role": "Khai vị mềm"
                    },
                    {
                        "name": "Cá quả hấp xì dầu gừng hành",
                        "role": "Món hấp"
                    },
                    {
                        "name": "Canh bóng thả thập cẩm",
                        "role": "Món canh"
                    },
                    {
                        "name": "Bánh đào tiên & Chè hoa cau",
                        "role": "Tráng miệng"
                    }
                ],
                "items": [
                    {
                        "group": "Thịt cá & Trứng",
                        "name": "Gà ta + cá quả tươi (~1,2kg)",
                        "qty": 2.6,
                        "unit": "kg"
                    },
                    {
                        "group": "Đồ khô & Gạo nếp",
                        "name": "Gạo nếp cái, gấc tươi, hạt sen, nấm hương, bóng bì",
                        "qty": 1,
                        "unit": "bộ"
                    },
                    {
                        "group": "Rau củ & Gia vị",
                        "name": "Gừng, hành lá, cà rốt, su hào, thì là",
                        "qty": 1,
                        "unit": "phần"
                    },
                    {
                        "group": "Hoa quả & Lễ vật",
                        "name": "Bánh đào trường thọ, trà sen, hoa tươi, trầu cau",
                        "qty": 1,
                        "unit": "lễ"
                    }
                ]
            },
            "trung": {
                "dishes": [
                    {
                        "name": "Xôi đậu xanh / xôi gấc chữ Thọ",
                        "role": "Cát tường"
                    },
                    {
                        "name": "Cháo bồ câu hoặc gà hầm hạt sen",
                        "role": "Bổ dưỡng"
                    },
                    {
                        "name": "Tôm hấp nước dừa tươi",
                        "role": "Món hấp"
                    },
                    {
                        "name": "Nem công chả phượng (chả Huế)",
                        "role": "Món nguội"
                    },
                    {
                        "name": "Mì trường thọ xào nấm rau củ",
                        "role": "Trường thọ"
                    },
                    {
                        "name": "Chè hạt sen nhãn nhục",
                        "role": "Tráng miệng"
                    }
                ],
                "items": [
                    {
                        "group": "Thịt cá & Trứng",
                        "name": "Gà ta + tôm sú tươi + chả Huế",
                        "qty": 2,
                        "unit": "kg"
                    },
                    {
                        "group": "Đồ khô & Gạo nếp",
                        "name": "Mì trường thọ, hạt sen Huế, nhãn nhục, gạo nếp",
                        "qty": 1,
                        "unit": "bộ"
                    },
                    {
                        "group": "Rau củ & Gia vị",
                        "name": "Nấm đông cô, cải ngọt, cà rốt, dừa tươi",
                        "qty": 1,
                        "unit": "phần"
                    },
                    {
                        "group": "Hoa quả & Lễ vật",
                        "name": "Trà cung đình, bánh đào tiên, hoa tươi, ngũ quả",
                        "qty": 1,
                        "unit": "lễ"
                    }
                ]
            },
            "nam": {
                "dishes": [
                    {
                        "name": "Súp cua nấm tuyết hạt sen",
                        "role": "Khai vị mềm"
                    },
                    {
                        "name": "Gà tiềm thuốc bắc / hạt sen",
                        "role": "Bổ dưỡng"
                    },
                    {
                        "name": "Cá điêu hồng hấp Hồng Kông",
                        "role": "Món hấp"
                    },
                    {
                        "name": "Mì xào giòn hải sản trường thọ",
                        "role": "Trường thọ"
                    },
                    {
                        "name": "Gỏi ngó sen tôm thịt",
                        "role": "Món gỏi"
                    },
                    {
                        "name": "Bánh bao đào tiên & Chè dưỡng nhan",
                        "role": "Tráng miệng"
                    }
                ],
                "items": [
                    {
                        "group": "Thịt cá & Trứng",
                        "name": "Gà ác/gà ta + cá điêu hồng + thịt cua + tôm",
                        "qty": 2.2,
                        "unit": "kg"
                    },
                    {
                        "group": "Đồ khô & Gạo nếp",
                        "name": "Mì trứng sợi dài, thuốc bắc nhẹ, nấm tuyết, hạt sen",
                        "qty": 1,
                        "unit": "bộ"
                    },
                    {
                        "group": "Rau củ & Gia vị",
                        "name": "Ngó sen, cải thìa, nấm đông cô, hành gừng",
                        "qty": 1,
                        "unit": "phần"
                    },
                    {
                        "group": "Hoa quả & Lễ vật",
                        "name": "Bánh đào tiên, trà lài, hoa tươi, trái cây ngũ quả",
                        "qty": 1,
                        "unit": "lễ"
                    }
                ]
            }
        }
    },
    {
        "id": "thanh-minh-tao-mo",
        "title": "Mâm cúng Tiết Thanh Minh & Tảo mộ",
        "badge": "Tiết khí · Hiếu đạo",
        "prayerId": "tet-thanh-minh",
        "meaning": "Cúng Thổ Thần nghĩa trang và tưởng nhớ tổ tiên khi con cháu về thăm, dọn cỏ đắp mộ dịp tháng Ba.",
        "etiquette": "Chuẩn bị gọn nhẹ, sạch sẽ dễ mang ra khu mộ; thắp hương trình Thổ Thần trước rồi mới cúng phần mộ gia tộc.",
        "budgetPerTray": 480000,
        "regions": {
            "bac": {
                "dishes": [
                    {
                        "name": "Xôi trắng hoặc xôi đỗ xanh",
                        "role": "Món chủ đạo"
                    },
                    {
                        "name": "Gà luộc nguyên con / chân giò luộc",
                        "role": "Món mặn"
                    },
                    {
                        "name": "Giò lụa khoanh gọn",
                        "role": "Món nguội"
                    },
                    {
                        "name": "Bánh trôi – Bánh chay (nếu gần 3/3)",
                        "role": "Theo mùa"
                    },
                    {
                        "name": "Trái cây tươi & Trầu cau têm",
                        "role": "Lễ vật"
                    }
                ],
                "items": [
                    {
                        "group": "Thịt cá & Trứng",
                        "name": "Gà ta luộc (hoặc chân giò) + giò lụa",
                        "qty": 1.6,
                        "unit": "kg"
                    },
                    {
                        "group": "Đồ khô & Gạo nếp",
                        "name": "Gạo nếp + đậu xanh + bánh trôi chay",
                        "qty": 1,
                        "unit": "bộ"
                    },
                    {
                        "group": "Hoa quả & Lễ vật",
                        "name": "Hoa cúc vàng, ngũ quả, trầu cau, rượu trắng, trà khô, nước suối",
                        "qty": 1,
                        "unit": "lễ"
                    }
                ]
            },
            "trung": {
                "dishes": [
                    {
                        "name": "Thịt heo quay bánh hỏi gọn nhẹ",
                        "role": "Món chính"
                    },
                    {
                        "name": "Xôi gấc / xôi đậu xanh",
                        "role": "Món chủ đạo"
                    },
                    {
                        "name": "Chả lụa & Nem chua",
                        "role": "Món nguội"
                    },
                    {
                        "name": "Bánh ít lá gai / bánh nậm",
                        "role": "Đặc sản"
                    },
                    {
                        "name": "Trái cây theo mùa & Trà rượu",
                        "role": "Lễ vật"
                    }
                ],
                "items": [
                    {
                        "group": "Thịt cá & Trứng",
                        "name": "Thịt heo quay + chả lụa",
                        "qty": 1.2,
                        "unit": "kg"
                    },
                    {
                        "group": "Đồ khô & Gạo nếp",
                        "name": "Bánh hỏi + xôi + bánh ít lá gai",
                        "qty": 1,
                        "unit": "bộ"
                    },
                    {
                        "group": "Hoa quả & Lễ vật",
                        "name": "Hoa cúc, trái cây tươi, trầu cau, rượu trắng, nước sạch",
                        "qty": 1,
                        "unit": "lễ"
                    }
                ]
            },
            "nam": {
                "dishes": [
                    {
                        "name": "Vịt quay hoặc heo quay chặt sẵn",
                        "role": "Món chính"
                    },
                    {
                        "name": "Xôi vò / Xôi đậu phộng",
                        "role": "Món chủ đạo"
                    },
                    {
                        "name": "Bánh bò – Bánh tiêu – Bánh ít",
                        "role": "Lễ ngọt"
                    },
                    {
                        "name": "Chả lụa & Trứng luộc",
                        "role": "Món nguội"
                    },
                    {
                        "name": "Trái cây tươi & Trà đá/rượu",
                        "role": "Lễ vật"
                    }
                ],
                "items": [
                    {
                        "group": "Thịt cá & Trứng",
                        "name": "Heo quay/vịt quay + chả lụa + trứng gà",
                        "qty": 1.5,
                        "unit": "kg"
                    },
                    {
                        "group": "Đồ khô & Gạo nếp",
                        "name": "Xôi + bánh bò bánh ít gói sẵn",
                        "qty": 1,
                        "unit": "bộ"
                    },
                    {
                        "group": "Hoa quả & Lễ vật",
                        "name": "Hoa cúc vàng, trái cây tươi, trầu cau, trà rượu, nước lọc",
                        "qty": 1,
                        "unit": "lễ"
                    }
                ]
            }
        }
    },
    {
        "id": "ha-nguyen-com-moi",
        "title": "Cỗ Tết Hạ Nguyên & Lễ Cơm mới (10/10 ÂL)",
        "badge": "Lễ Tết cổ truyền",
        "prayerId": "tet-ha-nguyen-com-moi",
        "meaning": "Tạ ơn Trời Đất, Thần Nông và Gia tiên sau vụ mùa thu hoạch, dâng hương lúa mới thơm dẻo đầu vụ.",
        "etiquette": "Điểm nhấn không thể thiếu là bát cơm gạo mới (hoặc xôi cốm, bánh dày) nấu thật dẻo thơm dâng lên bàn thờ đầu tiên.",
        "budgetPerTray": 550000,
        "regions": {
            "bac": {
                "dishes": [
                    {
                        "name": "Cơm gạo mới dẻo thơm & Xôi cốm",
                        "role": "Chủ đạo lúa mới"
                    },
                    {
                        "name": "Gà mái tơ luộc lá chanh",
                        "role": "Món chính"
                    },
                    {
                        "name": "Chả rươi hoặc Chả cốm rán",
                        "role": "Đặc sản mùa thu"
                    },
                    {
                        "name": "Canh bí đỏ nấu sườn / nấm",
                        "role": "Món canh"
                    },
                    {
                        "name": "Bánh giầy đậu xanh / Chè cốm",
                        "role": "Tráng miệng"
                    }
                ],
                "items": [
                    {
                        "group": "Thịt cá & Trứng",
                        "name": "Gà ta + sườn non + chả cốm",
                        "qty": 1.8,
                        "unit": "kg"
                    },
                    {
                        "group": "Đồ khô & Gạo nếp",
                        "name": "Gạo mới đầu vụ (tám thơm/ST25) + cốm tươi + bánh giầy",
                        "qty": 1.5,
                        "unit": "kg"
                    },
                    {
                        "group": "Rau củ & Gia vị",
                        "name": "Bí đỏ, hành lá, lá chanh, đậu xanh",
                        "qty": 1,
                        "unit": "phần"
                    },
                    {
                        "group": "Hoa quả & Lễ vật",
                        "name": "Hồng chín, bưởi thu, hoa cúc, trầu cau, trà mới",
                        "qty": 1,
                        "unit": "lễ"
                    }
                ]
            },
            "trung": {
                "dishes": [
                    {
                        "name": "Cơm gạo mới & Bánh tét nếp mới",
                        "role": "Chủ đạo lúa mới"
                    },
                    {
                        "name": "Cá lóc kho tộ tiêu xanh",
                        "role": "Món mặn"
                    },
                    {
                        "name": "Gà kho gừng sả",
                        "role": "Món chính"
                    },
                    {
                        "name": "Canh rau tập tàng nấu tôm",
                        "role": "Món canh"
                    },
                    {
                        "name": "Chè đậu ván / Chè bắp",
                        "role": "Tráng miệng"
                    }
                ],
                "items": [
                    {
                        "group": "Thịt cá & Trứng",
                        "name": "Gà ta + cá lóc tươi + tôm đất",
                        "qty": 1.7,
                        "unit": "kg"
                    },
                    {
                        "group": "Đồ khô & Gạo nếp",
                        "name": "Gạo mới + nếp mới + đậu ván",
                        "qty": 1.5,
                        "unit": "kg"
                    },
                    {
                        "group": "Rau củ & Gia vị",
                        "name": "Rau tập tàng, gừng, sả, tiêu xanh, hành tím",
                        "qty": 1,
                        "unit": "phần"
                    },
                    {
                        "group": "Hoa quả & Lễ vật",
                        "name": "Trái cây mùa thu, hoa tươi, trầu cau, trà rượu",
                        "qty": 1,
                        "unit": "lễ"
                    }
                ]
            },
            "nam": {
                "dishes": [
                    {
                        "name": "Cơm gạo mới thơm dẻo",
                        "role": "Chủ đạo lúa mới"
                    },
                    {
                        "name": "Cá lóc nướng trui cuốn bánh tráng",
                        "role": "Món chính"
                    },
                    {
                        "name": "Canh chua cá bông lau / bông điên điển",
                        "role": "Món canh mùa nước"
                    },
                    {
                        "name": "Thịt kho tiêu xanh",
                        "role": "Món mặn"
                    },
                    {
                        "name": "Bánh ít trần / Chè bà ba",
                        "role": "Tráng miệng"
                    }
                ],
                "items": [
                    {
                        "group": "Thịt cá & Trứng",
                        "name": "Cá lóc đồng + thịt ba rọi + cá bông lau",
                        "qty": 1.8,
                        "unit": "kg"
                    },
                    {
                        "group": "Đồ khô & Gạo nếp",
                        "name": "Gạo mới ST25 + bánh tráng + bột nếp",
                        "qty": 1.5,
                        "unit": "kg"
                    },
                    {
                        "group": "Rau củ & Gia vị",
                        "name": "Bông điên điển/bạc hà, me chua, rau sống, khoai lang",
                        "qty": 1,
                        "unit": "phần"
                    },
                    {
                        "group": "Hoa quả & Lễ vật",
                        "name": "Trái cây miệt vườn, hoa tươi, trà nóng, trầu cau",
                        "qty": 1,
                        "unit": "lễ"
                    }
                ]
            }
        }
    },
    {
        "id": "khai-truong-than-tai",
        "title": "Mâm cúng Khai trương & Vía Thần Tài (Mùng 10)",
        "badge": "Nhà cửa · Công việc",
        "prayerId": "tuc-khai-truong-mo-hang",
        "meaning": "Cầu Thổ Địa, Thần Tài phù hộ việc kinh doanh đầu năm hoặc mở cửa hàng thuận buồm xuôi gió, giữ chữ tín lâu bền.",
        "etiquette": "Bày mâm trang trọng trước cửa hàng hoặc tại bàn thờ Thần Tài vào giờ Hoàng đạo buổi sáng; giữ không gian sáng sủa, vui vẻ.",
        "budgetPerTray": 620000,
        "regions": {
            "bac": {
                "dishes": [
                    {
                        "name": "Gà trống luộc cánh tiên",
                        "role": "Món chính"
                    },
                    {
                        "name": "Xôi gấc đỏ cầu may",
                        "role": "Cát tường"
                    },
                    {
                        "name": "Bộ Tam sên (thịt luộc, tôm, trứng)",
                        "role": "Lễ Thần Tài"
                    },
                    {
                        "name": "Giò lụa / Bánh chưng",
                        "role": "Kèm lễ"
                    },
                    {
                        "name": "Chè trôi nước hoặc chè đậu xanh",
                        "role": "Tráng miệng"
                    }
                ],
                "items": [
                    {
                        "group": "Thịt cá & Trứng",
                        "name": "Gà trống ta + thịt ba chỉ + 3 tôm sú + 3 trứng vịt",
                        "qty": 2,
                        "unit": "kg/bộ"
                    },
                    {
                        "group": "Đồ khô & Gạo nếp",
                        "name": "Gạo nếp gấc + đậu xanh + chè ngọt",
                        "qty": 1,
                        "unit": "bộ"
                    },
                    {
                        "group": "Hoa quả & Lễ vật",
                        "name": "Hoa đồng tiền/cúc vàng, ngũ quả, trầu cau, rượu, trà, gạo muối",
                        "qty": 1,
                        "unit": "lễ"
                    }
                ]
            },
            "trung": {
                "dishes": [
                    {
                        "name": "Heo quay da giòn + Bánh hỏi",
                        "role": "Món chính"
                    },
                    {
                        "name": "Bộ Tam sên kính Thổ Địa",
                        "role": "Lễ Thần Tài"
                    },
                    {
                        "name": "Xôi gấc / Xôi đậu xanh",
                        "role": "Cát tường"
                    },
                    {
                        "name": "Chè đậu ván / Chè trôi nước",
                        "role": "Tráng miệng"
                    }
                ],
                "items": [
                    {
                        "group": "Thịt cá & Trứng",
                        "name": "Heo quay + thịt luộc + tôm + trứng (Tam sên)",
                        "qty": 1.8,
                        "unit": "kg/bộ"
                    },
                    {
                        "group": "Đồ khô & Gạo nếp",
                        "name": "Bánh hỏi + xôi gấc + chè ngọt",
                        "qty": 1,
                        "unit": "bộ"
                    },
                    {
                        "group": "Hoa quả & Lễ vật",
                        "name": "Hoa cúc/đồng tiền, trái cây 5 loại, trầu cau, trà rượu, gạo muối",
                        "qty": 1,
                        "unit": "lễ"
                    }
                ]
            },
            "nam": {
                "dishes": [
                    {
                        "name": "Cá lóc nướng trui nguyên con",
                        "role": "Đặc trưng Vía Thần Tài"
                    },
                    {
                        "name": "Heo quay bánh bao chiên",
                        "role": "Món chính"
                    },
                    {
                        "name": "Bộ Tam sên (ba rọi, tôm/cua, trứng)",
                        "role": "Lễ Thần Tài"
                    },
                    {
                        "name": "Xôi gấc & Chè trôi nước",
                        "role": "Cát tường"
                    }
                ],
                "items": [
                    {
                        "group": "Thịt cá & Trứng",
                        "name": "Cá lóc nướng nguyên vảy + heo quay + bộ Tam sên",
                        "qty": 2,
                        "unit": "bộ"
                    },
                    {
                        "group": "Đồ khô & Gạo nếp",
                        "name": "Xôi gấc + bánh bao + chè trôi nước",
                        "qty": 1,
                        "unit": "bộ"
                    },
                    {
                        "group": "Hoa quả & Lễ vật",
                        "name": "Hoa đồng tiền đỏ, ngũ quả, trà, rượu, nước lọc, gạo muối",
                        "qty": 1,
                        "unit": "lễ"
                    }
                ]
            }
        }
    },
    {
        "id": "gio-chay-vu-lan",
        "title": "Mâm cỗ Chay Giỗ & Đại lễ Vu Lan",
        "badge": "Chay thanh tịnh",
        "prayerId": "le-vu-lan-ram-thang-bay",
        "defaultDiet": "chay",
        "meaning": "Mâm cỗ thuần chay nuôi dưỡng lòng từ bi, báo hiếu song thân dịp Vu Lan hoặc ngày giỗ thanh tịnh của gia đình.",
        "etiquette": "Dùng hoàn toàn nguyên liệu thực vật tươi sạch, trình bày trang nhã; nhiều gia đình hiện đại ưu tiên cỗ chay để tăng trưởng phước lành.",
        "budgetPerTray": 460000,
        "regions": {
            "bac": {
                "dishes": [
                    {
                        "name": "Xôi vò hạt sen / Xôi gấc chay",
                        "role": "Món chủ đạo"
                    },
                    {
                        "name": "Nem rán chay nấm hương miến dong",
                        "role": "Món chiên"
                    },
                    {
                        "name": "Giò lụa chay & Nấm đùi gà kho tiêu",
                        "role": "Món mặn chay"
                    },
                    {
                        "name": "Canh nấm ngũ sắc hạt sen",
                        "role": "Món canh"
                    },
                    {
                        "name": "Nộm hoa chuối / ngó sen đậu phộng",
                        "role": "Món nộm"
                    },
                    {
                        "name": "Chè sen long nhãn",
                        "role": "Tráng miệng"
                    }
                ],
                "items": [
                    {
                        "group": "Đậu phụ & Đạm thực vật",
                        "name": "Giò lụa chay + đậu phụ mơ + váng đậu",
                        "qty": 1,
                        "unit": "bộ"
                    },
                    {
                        "group": "Rau củ & Nấm tươi",
                        "name": "Nấm đùi gà, nấm hương tươi, hạt sen, cà rốt, su hào, hoa chuối",
                        "qty": 1.4,
                        "unit": "kg"
                    },
                    {
                        "group": "Đồ khô & Gạo nếp",
                        "name": "Gạo nếp, đậu xanh, bánh đa nem, miến dong, long nhãn",
                        "qty": 1,
                        "unit": "bộ"
                    },
                    {
                        "group": "Hoa quả & Lễ vật",
                        "name": "Hoa sen/cúc vàng, trái cây tươi, trà sen, nước sạch",
                        "qty": 1,
                        "unit": "lễ"
                    }
                ]
            },
            "trung": {
                "dishes": [
                    {
                        "name": "Cơm sen gói lá sen xứ Huế",
                        "role": "Món chủ đạo"
                    },
                    {
                        "name": "Mít non trộn rau răm đậu phộng",
                        "role": "Đặc sản chay"
                    },
                    {
                        "name": "Chả ram bắp / nấm chiên giòn",
                        "role": "Món chiên"
                    },
                    {
                        "name": "Đậu hũ kho sả ớt nấm rơm",
                        "role": "Món kho"
                    },
                    {
                        "name": "Canh chua thơm đậu hũ dọc mùng",
                        "role": "Món canh"
                    },
                    {
                        "name": "Chè hạt sen bọc nhãn",
                        "role": "Tráng miệng"
                    }
                ],
                "items": [
                    {
                        "group": "Đậu phụ & Đạm thực vật",
                        "name": "Đậu hũ tươi + tàu hũ ky + chả chay Huế",
                        "qty": 1,
                        "unit": "bộ"
                    },
                    {
                        "group": "Rau củ & Nấm tươi",
                        "name": "Mít non, nấm rơm, bắp non, thơm, dọc mùng, hạt sen, lá sen",
                        "qty": 1.5,
                        "unit": "kg"
                    },
                    {
                        "group": "Đồ khô & Gạo nếp",
                        "name": "Gạo thơm, bánh tráng ram, đậu phộng rang",
                        "qty": 1,
                        "unit": "bộ"
                    },
                    {
                        "group": "Hoa quả & Lễ vật",
                        "name": "Hoa sen/huệ, ngũ quả, trà thơm, trầu cau",
                        "qty": 1,
                        "unit": "lễ"
                    }
                ]
            },
            "nam": {
                "dishes": [
                    {
                        "name": "Xôi đậu phộng nước cốt dừa",
                        "role": "Món chủ đạo"
                    },
                    {
                        "name": "Gỏi ngó sen nấm bào ngư đậu hũ",
                        "role": "Món gỏi"
                    },
                    {
                        "name": "Khổ qua hầm đậu hũ nấm mèo",
                        "role": "Món canh"
                    },
                    {
                        "name": "Cà ri chay khoai môn bánh mì",
                        "role": "Món chính"
                    },
                    {
                        "name": "Chả giò chay khoai môn đậu xanh",
                        "role": "Món chiên"
                    },
                    {
                        "name": "Chè trôi nước gừng ấm",
                        "role": "Tráng miệng"
                    }
                ],
                "items": [
                    {
                        "group": "Đậu phụ & Đạm thực vật",
                        "name": "Đậu hũ trắng + tàu hũ ky + chả lụa chay",
                        "qty": 1,
                        "unit": "bộ"
                    },
                    {
                        "group": "Rau củ & Nấm tươi",
                        "name": "Khổ qua, ngó sen, khoai môn, nấm bào ngư, nước cốt dừa",
                        "qty": 1.6,
                        "unit": "kg"
                    },
                    {
                        "group": "Đồ khô & Gạo nếp",
                        "name": "Gạo nếp, đậu phộng, bánh tráng rế, bột cà ri, bột nếp",
                        "qty": 1,
                        "unit": "bộ"
                    },
                    {
                        "group": "Hoa quả & Lễ vật",
                        "name": "Hoa cúc/sen, ngũ quả tươi, trà lài, nước lọc",
                        "qty": 1,
                        "unit": "lễ"
                    }
                ]
            }
        }
    }
  ];

  const VEG_MENUS_BY_REGION = {
  "bac": {
    "dishes": [
      {
        "name": "Xôi gấc đỏ hoặc Xôi vò hạt sen",
        "role": "Chủ đạo chay"
      },
      {
        "name": "Nem rán chay nấm hương miến dong",
        "role": "Món chiên"
      },
      {
        "name": "Giò lụa chay & Chả cốm chay",
        "role": "Món nguội"
      },
      {
        "name": "Nấm đùi gà kho tiêu xanh đậu hũ",
        "role": "Món mặn chay"
      },
      {
        "name": "Canh nấm ngũ sắc thả hạt sen",
        "role": "Món canh"
      },
      {
        "name": "Nộm ngó sen / su hào lạc rang",
        "role": "Món nộm"
      }
    ],
    "items": [
      {
        "group": "Đậu phụ & Đạm thực vật",
        "name": "Giò lụa chay + đậu phụ tươi + váng đậu",
        "qty": 1,
        "unit": "bộ"
      },
      {
        "group": "Rau củ & Nấm tươi",
        "name": "Nấm đùi gà, nấm hương, hạt sen, cà rốt, su hào, ngó sen",
        "qty": 1.4,
        "unit": "kg"
      },
      {
        "group": "Đồ khô & Gạo nếp",
        "name": "Gạo nếp + quả gấc/đậu xanh + bánh đa nem + miến dong",
        "qty": 1,
        "unit": "bộ"
      },
      {
        "group": "Gia vị chay",
        "name": "Nước tương ngon, hạt nêm nấm, dầu thực vật, tiêu, lạc rang",
        "qty": 1,
        "unit": "phần"
      },
      {
        "group": "Hoa quả & Lễ vật",
        "name": "Hoa tươi, đĩa ngũ quả, trà sen, nước sạch, trầu cau",
        "qty": 1,
        "unit": "lễ"
      }
    ]
  },
  "trung": {
    "dishes": [
      {
        "name": "Cơm sen / Xôi đậu xanh lá dứa",
        "role": "Chủ đạo chay"
      },
      {
        "name": "Mít non trộn rau răm đậu phộng",
        "role": "Đặc sản chay"
      },
      {
        "name": "Chả ram nấm bắp non chiên giòn",
        "role": "Món chiên"
      },
      {
        "name": "Đậu hũ & Nấm rơm kho sả ớt",
        "role": "Món kho"
      },
      {
        "name": "Canh chua thơm dọc mùng đậu hũ",
        "role": "Món canh"
      },
      {
        "name": "Chè hạt sen nhãn nhục thanh mát",
        "role": "Tráng miệng"
      }
    ],
    "items": [
      {
        "group": "Đậu phụ & Đạm thực vật",
        "name": "Đậu hũ trắng + tàu hũ ky + chả chay Huế",
        "qty": 1,
        "unit": "bộ"
      },
      {
        "group": "Rau củ & Nấm tươi",
        "name": "Mít non, nấm rơm, bắp non, thơm, dọc mùng, hạt sen",
        "qty": 1.5,
        "unit": "kg"
      },
      {
        "group": "Đồ khô & Gạo nếp",
        "name": "Gạo thơm/nếp, bánh tráng cuốn ram, nhãn nhục, đậu phộng",
        "qty": 1,
        "unit": "bộ"
      },
      {
        "group": "Gia vị chay",
        "name": "Nước tương, sả ớt, dầu phộng, hạt nêm chay",
        "qty": 1,
        "unit": "phần"
      },
      {
        "group": "Hoa quả & Lễ vật",
        "name": "Hoa cúc/sen, trái cây tươi, trà thơm, trầu cau",
        "qty": 1,
        "unit": "lễ"
      }
    ]
  },
  "nam": {
    "dishes": [
      {
        "name": "Bánh tét chay nhân chuối / đậu xanh",
        "role": "Chủ đạo chay"
      },
      {
        "name": "Gỏi ngó sen nấm bào ngư",
        "role": "Món gỏi"
      },
      {
        "name": "Khổ qua hầm đậu hũ nấm mèo",
        "role": "Món canh"
      },
      {
        "name": "Đậu hũ & Nấm đông cô kho nước dừa",
        "role": "Món kho"
      },
      {
        "name": "Chả giò rế chay khoai môn",
        "role": "Món chiên"
      },
      {
        "name": "Chè trôi nước hoặc Chè đậu trắng",
        "role": "Tráng miệng"
      }
    ],
    "items": [
      {
        "group": "Đậu phụ & Đạm thực vật",
        "name": "Đậu hũ tươi + tàu hũ ky + chả lụa chay",
        "qty": 1,
        "unit": "bộ"
      },
      {
        "group": "Rau củ & Nấm tươi",
        "name": "Khổ qua, ngó sen, khoai môn, nấm bào ngư, nấm đông cô, dừa tươi",
        "qty": 1.6,
        "unit": "kg"
      },
      {
        "group": "Đồ khô & Gạo nếp",
        "name": "Bánh tét chay + bánh tráng rế + đậu xanh + nấm mèo",
        "qty": 1,
        "unit": "bộ"
      },
      {
        "group": "Gia vị chay",
        "name": "Nước tương, dầu hào chay, nước cốt dừa, đường phèn",
        "qty": 1,
        "unit": "phần"
      },
      {
        "group": "Hoa quả & Lễ vật",
        "name": "Mâm ngũ quả tươi, hoa cúc/sen, trà lài, nước lọc",
        "qty": 1,
        "unit": "lễ"
      }
    ]
  }
};

  const NGU_QUA_GUIDE = {
  "bac": {
    "title": "Mâm ngũ quả Miền Bắc",
    "philosophy": "Bày theo thuyết Ngũ hành (Kim – Mộc – Thủy – Hỏa – Thổ) với năm sắc màu hài hòa; nải chuối xanh cong như bàn tay nâng đỡ bưởi hoặc phật thủ đặt trang trọng chính giữa.",
    "fruits": [
      {
        "name": "Chuối xanh (nải lẻ quả)",
        "meaning": "Hành Mộc — tượng trưng bàn tay hứng lấy phúc lộc, che chở gia đình sum vầy."
      },
      {
        "name": "Bưởi vàng hoặc Phật thủ",
        "meaning": "Hành Thổ — đặt ở trung tâm, cầu bình an, tài lộc tròn đầy và bàn tay Phật độ trì."
      },
      {
        "name": "Quất cảnh / Cam / Quýt đỏ",
        "meaning": "Hành Hỏa — sắc rực rỡ tượng trưng cho sự thịnh vượng, thành đạt rạng rỡ."
      },
      {
        "name": "Đào / Hồng đỏ / Táo đỏ",
        "meaning": "Hành Hỏa – Thổ — cầu may mắn, sức khỏe và sự viên mãn."
      },
      {
        "name": "Lê trắng hoặc Mận / Sung / Ớt đỏ",
        "meaning": "Hành Kim – Thủy — bổ sung ngũ sắc hài hòa, điểm xuyết cho mâm quả đầy đặn."
      }
    ],
    "tips": "Chọn nải chuối xanh già, quả đều số lẻ (13, 15, 17 quả) cong ôm lấy quả bưởi vàng. Chỉ lau nhẹ bằng khăn ẩm sạch, không rửa ướt nước vì quả dễ thâm héo nhanh trên bàn thờ."
  },
  "trung": {
    "title": "Mâm ngũ quả Miền Trung",
    "philosophy": "Trọng tấm lòng chân thành, không quá câu nệ kiêng kỵ tên gọi mà tận dụng sản vật tươi ngon nhất theo mùa của vùng đất nắng gió, bày tròn đầy cân đối.",
    "fruits": [
      {
        "name": "Thanh long ruột đỏ/trắng",
        "meaning": "Tượng trưng rồng mây hội tụ, mang lại vận khí cát tường và tài lộc."
      },
      {
        "name": "Chuối xanh hoặc Dưa hấu đỏ",
        "meaning": "Cầu sự chở che vững chãi và lòng son ngọt lành, may mắn quanh năm."
      },
      {
        "name": "Mãng cầu (Na) & Sung",
        "meaning": "Gửi gắm ước nguyện cầu sung túc, no đủ và con cháu đề huề."
      },
      {
        "name": "Cam / Quýt / Bưởi thanh trà",
        "meaning": "Hương thơm thanh khiết dâng tổ tiên, cầu sức khỏe và bình an."
      },
      {
        "name": "Dứa (Thơm) chín vàng",
        "meaning": "Tượng trưng nhiều mắt sáng, phúc lộc rạng ngời và gia đạo thơm danh."
      }
    ],
    "tips": "Chọn quả còn cuống lá xanh tươi, kích thước vừa tay để xếp hình tháp vững chắc; có thể đặt thêm cặp dưa hấu tròn hoặc bánh in, bánh tổ bên cạnh bàn thờ."
  },
  "nam": {
    "title": "Mâm ngũ quả Miền Nam",
    "philosophy": "Gửi gắm ước nguyện đầu năm qua lối chơi chữ đọc trại dân gian giàu lạc quan: “Cầu – Sung – Dừa – Đủ – Xoài” (cầu vừa đủ xài), bày kèm cặp dưa hấu đỏ bên cạnh.",
    "fruits": [
      {
        "name": "Mãng cầu xiêm / Mãng cầu ta",
        "meaning": "Chữ “Cầu” — lời cầu chúc tốt lành mở đầu cho năm mới."
      },
      {
        "name": "Quả Sung (chùm tròn tươi)",
        "meaning": "Chữ “Sung” — cầu sung mãn, sung túc về cả sức khỏe lẫn tài lộc."
      },
      {
        "name": "Quả Dừa xiêm (còn cuống)",
        "meaning": "Chữ “Vừa” (phát âm Nam Bộ) — cầu cuộc sống vừa vặn, êm ấm."
      },
      {
        "name": "Đu đủ xanh hườm",
        "meaning": "Chữ “Đủ” — cầu gia đình luôn đủ đầy, không thiếu thốn."
      },
      {
        "name": "Xoài cát chín vàng",
        "meaning": "Chữ “Xài” — cầu tiêu xài dư dả, công việc hanh thông (thường thêm cặp Dưa hấu đỏ bên cạnh)."
      }
    ],
    "tips": "Theo nếp Nam Bộ xưa, thường tránh bày chuối (đọc trại “chúi nhủi”), cam/quýt (“quýt làm cam chịu”) hoặc lê (“lê lết”). Chọn đu đủ và xoài vừa chín tới để trưng bền suốt 3–5 ngày Tết."
  }
};

  let activeOccId = 'tat-nien';
  let activeReg = 'bac';
  let activeTrays = 1;
  let activeDiet = 'man'; // 'man' | 'chay'
  let activeTab = 'menu'; // 'menu' | 'shop' | 'nguqua'
  let checksMap = {};
  let customItemsMap = {};

  function loadState() {
    try {
      const p = JSON.parse(localStorage.getItem(STORAGE_PREF) || '{}');
      if (p.occ && FEAST_OCCASIONS.some(o => o.id === p.occ)) activeOccId = p.occ;
      if (p.reg === 'bac' || p.reg === 'trung' || p.reg === 'nam') activeReg = p.reg;
      if (p.trays >= 1 && p.trays <= 4) activeTrays = p.trays;
      if (p.diet === 'man' || p.diet === 'chay') activeDiet = p.diet;
    } catch {}
    try { checksMap = JSON.parse(localStorage.getItem(STORAGE_CHECKS) || '{}') || {}; } catch { checksMap = {}; }
    try { customItemsMap = JSON.parse(localStorage.getItem(STORAGE_CUSTOM) || '{}') || {}; } catch { customItemsMap = {}; }
  }
  loadState();

  function savePrefs() {
    try { localStorage.setItem(STORAGE_PREF, JSON.stringify({ occ: activeOccId, reg: activeReg, trays: activeTrays, diet: activeDiet })); } catch {}
  }
  function saveChecks() {
    try { localStorage.setItem(STORAGE_CHECKS, JSON.stringify(checksMap)); } catch {}
  }
  function saveCustomItems() {
    try { localStorage.setItem(STORAGE_CUSTOM, JSON.stringify(customItemsMap)); } catch {}
  }

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtQty(q, mult) {
    const val = Math.round(q * mult * 10) / 10;
    return Number.isInteger(val) ? String(val) : String(val).replace('.', ',');
  }

  function fmtVnd(amount) {
    return amount.toLocaleString('vi-VN') + 'đ';
  }

  function getActiveOcc() {
    return FEAST_OCCASIONS.find(o => o.id === activeOccId) || FEAST_OCCASIONS[0];
  }

  function isInherentVeg(occ) {
    return occ.id === 'chay-ram' || occ.defaultDiet === 'chay';
  }

  function getEffectiveDiet(occ) {
    return isInherentVeg(occ) ? 'chay' : activeDiet;
  }

  function getActiveRegData(occ) {
    const diet = getEffectiveDiet(occ);
    if (diet === 'chay' && !isInherentVeg(occ)) {
      return VEG_MENUS_BY_REGION[activeReg] || VEG_MENUS_BY_REGION.bac;
    }
    return occ.regions[activeReg] || occ.regions.bac;
  }

  function getContextKey() {
    const occ = getActiveOcc();
    return `${activeOccId}__${activeReg}__${getEffectiveDiet(occ)}`;
  }

  function getAllShoppingItems() {
    const occ = getActiveOcc();
    const regData = getActiveRegData(occ);
    const base = regData.items.map((it, idx) => ({
      key: `${getContextKey()}__base_${idx}`,
      group: it.group,
      name: it.name,
      qtyText: `${fmtQty(it.qty, activeTrays)} ${it.unit}`,
      custom: false
    }));
    const customs = (customItemsMap[getContextKey()] || []).map((txt, idx) => ({
      key: `${getContextKey()}__cust_${idx}`,
      group: 'Món bạn tự thêm',
      name: txt,
      qtyText: 'Tùy chọn',
      custom: true,
      customIdx: idx
    }));
    return base.concat(customs);
  }

  function injectFeastStyles() {
    if (document.getElementById('nepviet-feast-styles')) return;
    const st = document.createElement('style');
    st.id = 'nepviet-feast-styles';
    st.textContent = `
      .feast-seg { display:grid; grid-template-columns:repeat(3, 1fr); gap:4px; padding:4px; border-radius:12px; background:var(--ios-fill); }
      .feast-seg-btn { padding:7px 10px; border-radius:9px; font-size:12.5px; font-weight:600; color:var(--ios-secondary); transition:all .16s ease; text-align:center; }
      .feast-seg-btn.active { background:var(--ios-bg-elevated, #fff); color:var(--ios-tint); box-shadow:0 1px 3px rgba(0,0,0,.09); }
      .feast-dish-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(220px, 1fr)); gap:9px; }
      .feast-dish-card { border-radius:12px; padding:10px 12px; background:var(--ios-bg-elevated, #fff); border:0.5px solid var(--ios-separator); }
      .feast-check-row { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:9px 11px; border-radius:11px; background:var(--ios-bg-elevated, #fff); border:0.5px solid var(--ios-separator); cursor:pointer; transition:opacity .15s ease; }
      .feast-check-row.done { opacity:0.62; background:var(--ios-fill-secondary); }
      .feast-check-row.done .feast-item-name { text-decoration:line-through; }
      .feast-progress-track { height:7px; border-radius:999px; background:var(--ios-fill); overflow:hidden; }
      .feast-progress-fill { height:100%; border-radius:999px; background:var(--ios-jade); transition:width .2s ease; }
    `;
    document.head.appendChild(st);
  }

  function ensureModalDom() {
    if (document.getElementById('feast-planner-backdrop')) return;
    const div = document.createElement('div');
    div.id = 'feast-planner-backdrop';
    div.className = 'ios-sheet-backdrop';
    div.setAttribute('role', 'dialog');
    div.setAttribute('aria-modal', 'true');
    div.setAttribute('aria-labelledby', 'feast-sheet-title');
    div.innerHTML = `
      <div class="ios-sheet w-full max-w-[760px] flex flex-col" style="max-height: 89dvh;">
        <div class="px-5 py-3.5 flex items-center justify-between gap-3 shrink-0" style="border-bottom: 0.5px solid var(--ios-separator);">
          <div class="min-w-0">
            <div class="text-[12px] font-medium" style="color: var(--ios-secondary);">18 dịp lễ · Cỗ Mặn/Chay · Mâm ngũ quả 3 miền</div>
            <h2 id="feast-sheet-title" class="editorial-serif text-[20px] font-semibold leading-tight truncate">Trợ lý Mâm cỗ 3 Miền</h2>
          </div>
          <button type="button" id="btn-close-feast" class="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style="background: var(--ios-fill); color: var(--ios-label);" aria-label="Đóng Trợ lý Mâm cỗ">
            <i data-lucide="x" class="w-4 h-4"></i>
          </button>
        </div>
        <div id="feast-planner-body" class="scroll-area flex-1 px-5 py-4 space-y-3.5"></div>
      </div>
    `;
    document.body.appendChild(div);

    div.addEventListener('click', (e) => {
      if (e.target === div || e.target.closest('#btn-close-feast')) {
        closeFeastPlanner();
      }
    });
  }

  function renderFeastModal() {
    injectFeastStyles();
    ensureModalDom();
    const body = document.getElementById('feast-planner-body');
    if (!body) return;

    const occ = getActiveOcc();
    const effDiet = getEffectiveDiet(occ);
    const regData = getActiveRegData(occ);
    const allItems = getAllShoppingItems();
    const doneCount = allItems.filter(it => !!checksMap[it.key]).length;
    const pct = allItems.length ? Math.round((doneCount / allItems.length) * 100) : 0;
    const dietFactor = (effDiet === 'chay' && !isInherentVeg(occ)) ? 0.72 : 1;
    const estLow = Math.round(occ.budgetPerTray * dietFactor * activeTrays * 0.9 / 10000) * 10000;
    const estHigh = Math.round(occ.budgetPerTray * dietFactor * activeTrays * 1.15 / 10000) * 10000;

    // Group shopping items by aisle
    const groups = {};
    allItems.forEach(it => {
      if (!groups[it.group]) groups[it.group] = [];
      groups[it.group].push(it);
    });

    const menuHtml = `
      <div class="rounded-2xl p-4 space-y-2.5" style="background:var(--ios-bg-elevated, var(--ios-card, #fff)); border:1px solid var(--ios-separator);">
        <div class="flex items-start justify-between gap-2 flex-wrap">
          <div>
            <span class="text-[12px] font-semibold" style="color:var(--ios-tint);">${esc(occ.badge)} · ${esc(REGIONS.find(r => r.id === activeReg)?.label)} · ${effDiet === 'chay' ? 'Thực đơn Chay' : 'Thực đơn Mặn'}</span>
            <h3 class="editorial-serif text-[19px] font-bold mt-0.5" style="color:var(--ios-label);">${esc(occ.title)}</h3>
          </div>
          <div class="text-left sm:text-right">
            <div class="text-[11.5px] font-medium" style="color:var(--ios-secondary);">Dự trù (${activeTrays} mâm)</div>
            <div class="text-[13.5px] font-bold" style="color:var(--ios-jade);">${fmtVnd(estLow)} – ${fmtVnd(estHigh)}</div>
          </div>
        </div>
        <p class="text-[12.5px] leading-relaxed m-0" style="color:var(--ios-secondary);">${esc(occ.meaning)}</p>
        <div class="text-[12px] leading-relaxed py-0.5" style="border-left:2.5px solid var(--ios-tint); padding-left:12px; color:var(--ios-label);">
          <strong style="color:var(--ios-tint);">Bày mâm chuẩn lễ: </strong>${esc(occ.etiquette)}
        </div>
      </div>

      <div class="feast-dish-grid">
        ${regData.dishes.map((d, i) => `
          <div class="feast-dish-card">
            <div class="text-[11.5px] font-semibold" style="color:var(--ios-jade);">Món ${i + 1} · ${esc(d.role)}</div>
            <div class="text-[13.5px] font-semibold mt-0.5" style="color:var(--ios-label);">${esc(d.name)}</div>
          </div>
        `).join('')}
      </div>

      <div class="flex items-center gap-2 flex-wrap pt-1">
        <button type="button" data-feast-tab="shop" class="px-3.5 py-2 rounded-full text-[12.5px] font-semibold text-white" style="background:var(--ios-jade);">Xem danh sách đi chợ (${allItems.length} món)</button>
        ${occ.prayerId && typeof window.setPrayerHubOpen === 'function' ? `
          <button type="button" data-feast-open-prayer="${esc(occ.prayerId)}" class="px-3.5 py-2 rounded-full text-[12.5px] font-semibold" style="background:rgba(155,34,38,0.1); color:var(--ios-tint);">Mở Văn khấn tương ứng</button>
        ` : ''}
        <button type="button" data-feast-export-png="1" class="px-3.5 py-2 rounded-full text-[12.5px] font-semibold" style="background:var(--ios-fill); color:var(--ios-label);">Lưu ảnh Thực đơn (PNG)</button>
      </div>
    `;

    const shopHtml = `
      <div class="rounded-2xl p-3.5 space-y-2" style="background:var(--ios-fill-secondary); border:0.5px solid var(--ios-separator);">
        <div class="flex items-center justify-between gap-2 text-[12.5px] font-semibold">
          <span style="color:var(--ios-label);">Tiến độ đi chợ · ${activeTrays} mâm (${activeTrays * 6} người)</span>
          <span style="color:var(--ios-jade);">${doneCount}/${allItems.length} món (${pct}%)</span>
        </div>
        <div class="feast-progress-track"><div class="feast-progress-fill" style="width:${pct}%;"></div></div>
        <div class="flex items-center gap-2 flex-wrap pt-1">
          <button type="button" data-feast-copy-shop="1" class="px-3 py-1.5 rounded-full text-[12px] font-semibold text-white" style="background:var(--ios-jade);">Sao chép danh sách</button>
          <button type="button" data-feast-export-png="1" class="px-3 py-1.5 rounded-full text-[12px] font-semibold" style="background:var(--ios-fill); color:var(--ios-label);">Xuất ảnh PNG</button>
          <button type="button" data-feast-reset-checks="1" class="px-3 py-1.5 rounded-full text-[12px] font-semibold" style="background:var(--ios-fill); color:var(--ios-secondary);">Bỏ chọn hết</button>
        </div>
      </div>

      <div class="space-y-3">
        ${Object.keys(groups).map(grp => `
          <div class="space-y-1.5">
            <div class="text-[12px] font-semibold px-1" style="color:var(--ios-secondary);">${esc(grp)}</div>
            ${groups[grp].map(it => {
              const checked = !!checksMap[it.key];
              return `
                <div class="feast-check-row ${checked ? 'done' : ''}" data-feast-toggle="${esc(it.key)}">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <span class="w-5 h-5 rounded-md flex items-center justify-center shrink-0 text-[12px] font-bold"
                      style="border:1.5px solid ${checked ? 'var(--ios-jade)' : 'var(--ios-separator)'}; background:${checked ? 'var(--ios-jade)' : 'transparent'}; color:#fff;">
                      ${checked ? '✓' : ''}
                    </span>
                    <span class="feast-item-name text-[13px] font-medium truncate" style="color:var(--ios-label);">${esc(it.name)}</span>
                  </div>
                  <div class="flex items-center gap-2 shrink-0">
                    <span class="text-[12px] font-semibold" style="color:var(--ios-tint);">${esc(it.qtyText)}</span>
                    ${it.custom ? `<button type="button" data-feast-del-custom="${it.customIdx}" class="text-[11px] px-1.5 py-0.5 rounded" style="background:var(--ios-fill); color:var(--ios-secondary);" aria-label="Xóa món tự thêm">×</button>` : ''}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `).join('')}
      </div>

      <form id="feast-add-item-form" class="flex items-center gap-2 pt-1">
        <input id="feast-custom-input" type="text" placeholder="Thêm món cần mua (vd: 2 bó hành lá, 1 chai nước mắm)..." class="flex-1 px-3 py-2 rounded-xl text-[13px]" style="background:var(--ios-fill); color:var(--ios-label); border:0.5px solid var(--ios-separator);" />
        <button type="submit" class="px-3.5 py-2 rounded-xl text-[12.5px] font-semibold text-white shrink-0" style="background:var(--ios-tint);">+ Thêm</button>
      </form>
    `;

    const nq = NGU_QUA_GUIDE[activeReg] || NGU_QUA_GUIDE.bac;
    const nguQuaHtml = `
      <div class="rounded-2xl p-4 space-y-2.5" style="background:var(--ios-bg-elevated, var(--ios-card, #fff)); border:1px solid var(--ios-separator);">
        <div class="flex items-start justify-between gap-2 flex-wrap">
          <div>
            <div class="text-[12px] font-semibold" style="color:var(--ios-jade);">Biểu tượng Mâm ngũ quả · ${esc(REGIONS.find(r => r.id === activeReg)?.label)}</div>
            <h3 class="editorial-serif text-[19px] font-bold mt-0.5" style="color:var(--ios-label);">${esc(nq.title)}</h3>
          </div>
          <button type="button" data-feast-add-nguqua="1" class="px-3 py-1.5 rounded-full text-[12px] font-semibold text-white shrink-0" style="background:var(--ios-jade);">+ Thêm vào Đi chợ</button>
        </div>
        <p class="text-[12.5px] leading-relaxed m-0" style="color:var(--ios-secondary);">${esc(nq.philosophy)}</p>
      </div>

      <div class="feast-dish-grid">
        ${nq.fruits.map((f, idx) => `
          <div class="feast-dish-card">
            <div class="text-[11.5px] font-semibold" style="color:var(--ios-tint);">Quả ${idx + 1} · ${esc(f.name)}</div>
            <div class="text-[12.5px] leading-snug mt-1" style="color:var(--ios-secondary);">${esc(f.meaning)}</div>
          </div>
        `).join('')}
      </div>

      <div class="rounded-2xl p-3.5 text-[12.5px] leading-relaxed" style="background:var(--ios-fill-secondary); border:0.5px solid var(--ios-separator); color:var(--ios-label);">
        <strong style="color:var(--ios-jade);">Mẹo chọn quả &amp; kiêng kỵ: </strong>${esc(nq.tips)}
      </div>
    `;

    body.innerHTML = `
      <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5" aria-label="Chọn dịp lễ">
        ${FEAST_OCCASIONS.map(o => `
          <button type="button" data-feast-occ="${o.id}" class="shrink-0 px-3 py-1.5 rounded-full text-[12px] font-semibold transition"
            style="background:${activeOccId === o.id ? 'var(--ios-tint)' : 'var(--ios-fill)'}; color:${activeOccId === o.id ? '#fff' : 'var(--ios-label)'};">${esc(o.title.split('(')[0].trim())}</button>
        `).join('')}
      </div>

      <div class="flex items-center justify-between gap-2 flex-wrap">
        <div class="flex items-center gap-1.5">
          ${REGIONS.map(r => `
            <button type="button" data-feast-reg="${r.id}" class="cmp-pair-btn ${activeReg === r.id ? 'active' : ''}">${esc(r.label)}</button>
          `).join('')}
        </div>
        <div class="flex items-center gap-1.5 flex-wrap">
          <div class="inline-flex items-center gap-0.5 p-0.5 rounded-full" style="background:var(--ios-fill);" role="group" aria-label="Chế độ cỗ Mặn hoặc Chay">
            <button type="button" data-feast-diet="man" class="px-2.5 py-1 rounded-full text-[11.5px] font-semibold transition"
              style="background:${effDiet === 'man' ? 'var(--ios-bg-elevated, #fff)' : 'transparent'}; color:${effDiet === 'man' ? 'var(--ios-tint)' : 'var(--ios-secondary)'};" ${isInherentVeg(occ) ? 'disabled title="Dịp này thuần chay"' : ''}>Cỗ Mặn</button>
            <button type="button" data-feast-diet="chay" class="px-2.5 py-1 rounded-full text-[11.5px] font-semibold transition"
              style="background:${effDiet === 'chay' ? 'var(--ios-bg-elevated, #fff)' : 'transparent'}; color:${effDiet === 'chay' ? 'var(--ios-jade)' : 'var(--ios-secondary)'};">Cỗ Chay</button>
          </div>
          <select id="feast-tray-select" aria-label="Số lượng mâm cỗ" class="px-2.5 py-1.5 rounded-full text-[12px] font-semibold" style="background:var(--ios-fill); color:var(--ios-label); border:0.5px solid var(--ios-separator);">
            ${TRAY_COUNTS.map(t => `<option value="${t.n}" ${activeTrays === t.n ? 'selected' : ''}>${esc(t.label)}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="feast-seg" role="tablist">
        <button type="button" class="feast-seg-btn ${activeTab === 'menu' ? 'active' : ''}" data-feast-tab="menu">Thực đơn</button>
        <button type="button" class="feast-seg-btn ${activeTab === 'shop' ? 'active' : ''}" data-feast-tab="shop">Đi chợ (${doneCount}/${allItems.length})</button>
        <button type="button" class="feast-seg-btn ${activeTab === 'nguqua' ? 'active' : ''}" data-feast-tab="nguqua">Mâm ngũ quả</button>
      </div>

      ${activeTab === 'menu' ? menuHtml : (activeTab === 'shop' ? shopHtml : nguQuaHtml)}
    `;

    const sel = document.getElementById('feast-tray-select');
    if (sel) {
      sel.addEventListener('change', () => {
        activeTrays = Math.max(1, Math.min(4, parseInt(sel.value, 10) || 1));
        savePrefs();
        renderFeastModal();
      });
    }
    const form = document.getElementById('feast-add-item-form');
    if (form) {
      form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const inp = document.getElementById('feast-custom-input');
        const val = (inp ? inp.value : '').trim();
        if (!val) return;
        const k = getContextKey();
        if (!customItemsMap[k]) customItemsMap[k] = [];
        customItemsMap[k].push(val);
        saveCustomItems();
        renderFeastModal();
      });
    }
    if (typeof safeCreateIcons === 'function') safeCreateIcons();
  }

  function exportFeastCardPng() {
    const occ = getActiveOcc();
    const regObj = REGIONS.find(r => r.id === activeReg) || REGIONS[0];
    const regData = getActiveRegData(occ);
    const allItems = getAllShoppingItems();

    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FBF7F0';
    ctx.fillRect(0, 0, 1080, 1350);
    ctx.strokeStyle = '#9B2226';
    ctx.lineWidth = 4;
    ctx.strokeRect(28, 28, 1024, 1294);
    ctx.strokeStyle = 'rgba(180,83,9,0.35)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(40, 40, 1000, 1270);

    ctx.fillStyle = '#0D6E55';
    ctx.font = 'bold 20px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`THỰC ĐƠN & ĐI CHỢ · ${regObj.label.toUpperCase()} · ${activeTrays} MÂM (${activeTrays * 6} NGƯỜI)`, 540, 96);

    ctx.fillStyle = '#9B2226';
    ctx.font = 'bold 38px Georgia, serif';
    ctx.fillText(occ.title, 540, 150);

    let y = 216;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#9B2226';
    ctx.font = 'bold 22px system-ui, -apple-system, sans-serif';
    ctx.fillText('I. THỰC ĐƠN CHUẨN VỊ', 74, y);
    y += 38;

    regData.dishes.forEach((d, idx) => {
      ctx.fillStyle = '#1E293B';
      ctx.font = '600 22px system-ui, -apple-system, sans-serif';
      ctx.fillText(`${idx + 1}. ${d.name}  (${d.role})`, 84, y);
      y += 40;
    });

    y += 24;
    ctx.fillStyle = '#0D6E55';
    ctx.font = 'bold 22px system-ui, -apple-system, sans-serif';
    ctx.fillText('II. DANH SÁCH ĐI CHỢ', 74, y);
    y += 38;

    allItems.slice(0, 14).forEach((it) => {
      const done = !!checksMap[it.key];
      ctx.fillStyle = done ? '#94A3B8' : '#1E293B';
      ctx.font = '500 20px system-ui, -apple-system, sans-serif';
      ctx.fillText(`${done ? '[✓]' : '[ ]'} ${it.name} — ${it.qtyText}`, 84, y);
      y += 38;
    });

    ctx.fillStyle = '#78716C';
    ctx.font = '16px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Nếp Việt v13.5.5 · Bách khoa Phong tục Tập quán Việt Nam (Ngoại tuyến)', 540, 1280);

    try {
      const a = document.createElement('a');
      a.download = `nep-viet-mam-co-${activeOccId}-${activeReg}.png`;
      a.href = canvas.toDataURL('image/png');
      a.click();
      if (typeof showToast === 'function') showToast('Đã xuất thẻ Thực đơn & Đi chợ (PNG)');
    } catch {}
  }

  function openFeastPlanner(occId, tabName) {
    if (occId && FEAST_OCCASIONS.some(o => o.id === occId)) activeOccId = occId;
    if (tabName === 'menu' || tabName === 'shop' || tabName === 'nguqua') activeTab = tabName;
    savePrefs();
    renderFeastModal();
    const bd = document.getElementById('feast-planner-backdrop');
    if (bd) bd.classList.add('open');
  }

  function closeFeastPlanner() {
    const bd = document.getElementById('feast-planner-backdrop');
    if (bd) bd.classList.remove('open');
  }

  window.openFeastPlanner = openFeastPlanner;
  window.closeFeastPlanner = closeFeastPlanner;
  window.exportFeastCardPng = exportFeastCardPng;
  window.NEPVIET_FEAST_PLANNER = { FEAST_OCCASIONS, REGIONS, NGU_QUA_GUIDE, open: openFeastPlanner };

  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open-feast-planner]');
    if (openBtn) {
      e.preventDefault();
      openFeastPlanner(openBtn.getAttribute('data-feast-occ-id') || undefined);
      return;
    }

    const occBtn = e.target.closest('[data-feast-occ]');
    if (occBtn) {
      activeOccId = occBtn.getAttribute('data-feast-occ') || 'tat-nien';
      savePrefs();
      renderFeastModal();
      return;
    }

    const regBtn = e.target.closest('[data-feast-reg]');
    if (regBtn) {
      activeReg = regBtn.getAttribute('data-feast-reg') || 'bac';
      savePrefs();
      renderFeastModal();
      return;
    }

    const dietBtn = e.target.closest('[data-feast-diet]');
    if (dietBtn && !dietBtn.disabled) {
      const nextDiet = dietBtn.getAttribute('data-feast-diet');
      if (nextDiet === 'man' || nextDiet === 'chay') {
        activeDiet = nextDiet;
        savePrefs();
        renderFeastModal();
      }
      return;
    }

    if (e.target.closest('[data-feast-add-nguqua]')) {
      const nq = NGU_QUA_GUIDE[activeReg] || NGU_QUA_GUIDE.bac;
      const k = getContextKey();
      if (!customItemsMap[k]) customItemsMap[k] = [];
      let added = 0;
      nq.fruits.forEach(f => {
        const label = 'Ngũ quả: ' + f.name;
        if (!customItemsMap[k].includes(label)) {
          customItemsMap[k].push(label);
          added++;
        }
      });
      saveCustomItems();
      activeTab = 'shop';
      renderFeastModal();
      if (typeof showToast === 'function') {
        showToast(added > 0 ? `Đã thêm ${added} loại quả (${nq.title}) vào danh sách đi chợ` : 'Bộ ngũ quả đã có sẵn trong danh sách đi chợ');
      }
      return;
    }

    const tabBtn = e.target.closest('[data-feast-tab]');
    if (tabBtn) {
      activeTab = tabBtn.getAttribute('data-feast-tab') || 'menu';
      renderFeastModal();
      return;
    }

    const delBtn = e.target.closest('[data-feast-del-custom]');
    if (delBtn) {
      e.stopPropagation();
      const idx = parseInt(delBtn.getAttribute('data-feast-del-custom'), 10);
      const k = getContextKey();
      if (Array.isArray(customItemsMap[k]) && idx >= 0 && idx < customItemsMap[k].length) {
        customItemsMap[k].splice(idx, 1);
        saveCustomItems();
        renderFeastModal();
      }
      return;
    }

    const toggleRow = e.target.closest('[data-feast-toggle]');
    if (toggleRow) {
      const k = toggleRow.getAttribute('data-feast-toggle');
      checksMap[k] = !checksMap[k];
      saveChecks();
      renderFeastModal();
      return;
    }

    if (e.target.closest('[data-feast-reset-checks]')) {
      const prefix = getContextKey() + '__';
      Object.keys(checksMap).forEach(k => { if (k.startsWith(prefix)) delete checksMap[k]; });
      saveChecks();
      renderFeastModal();
      return;
    }

    if (e.target.closest('[data-feast-copy-shop]')) {
      const occ = getActiveOcc();
      const regLbl = REGIONS.find(r => r.id === activeReg)?.label || 'Miền Bắc';
      const lines = [
        `DANH SÁCH ĐI CHỢ — ${occ.title} (${regLbl}, ${activeTrays} mâm):`,
        ...getAllShoppingItems().map(it => `${checksMap[it.key] ? '[x]' : '[ ]'} ${it.name} (${it.qtyText})`)
      ];
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lines.join('\n')).catch(() => {});
      }
      if (typeof showToast === 'function') showToast('Đã sao chép danh sách đi chợ');
      return;
    }

    if (e.target.closest('[data-feast-export-png]')) {
      exportFeastCardPng();
      return;
    }

    const prayerBtn = e.target.closest('[data-feast-open-prayer]');
    if (prayerBtn && typeof window.setPrayerHubOpen === 'function') {
      const pid = prayerBtn.getAttribute('data-feast-open-prayer');
      closeFeastPlanner();
      window.setPrayerHubOpen(true, pid);
    }
  });

  document.addEventListener('keydown', (e) => {
    const bd = document.getElementById('feast-planner-backdrop');
    if (e.key === 'Escape' && bd && bd.classList.contains('open')) {
      closeFeastPlanner();
    }
  });
})();
