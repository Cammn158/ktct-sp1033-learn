// Tuyển tập bài tập tính toán Chương 3 (18 bài)
// Có thể tự thêm/sửa/xóa câu hỏi trực tiếp trong mảng questions bên dưới.
// Với câu trắc nghiệm: answer là chỉ số đáp án đúng (0 = A, 1 = B, 2 = C, 3 = D).
window.KTCT_SETS = window.KTCT_SETS || [];
window.KTCT_SETS.push({
  "id": "baitap_c3",
  "title": "Bài tập tính toán Chương 3 (5 dạng)",
  "shortTitle": "Bài tập Chương 3",
  "group": "Bài tập tính toán",
  "type": "essay",
  "questions": [
    {
      "id": "bt3_01",
      "tag": "Dạng 1: Cơ cấu giá trị $c, v, m$, khối lượng GTTD năm và giá trị mới / 1 công nhân",
      "question": "Một xí nghiệp đầu tư $100.000$ USD/tháng để sản xuất $2.000$ sản phẩm. Biết cấu tạo hữu cơ của tư bản $c/v = 3/2$ và tổng giá trị mới do công nhân tạo ra là $70.000$ USD/tháng.\na) Xác định cơ cấu giá trị của một đơn vị hàng hóa và tỷ suất giá trị thặng dư $m'$.\nb) Tính khối lượng giá trị thặng dư trong $1$ năm của xí nghiệp.\nc) Tính lợi nhuận và tỷ suất lợi nhuận năm, biết giá cả thị trường là $75$ USD/SP và thời gian chu chuyển tư bản là $3$ tháng.",
      "solution": "**a)** Từ $C + V = 100.000$ và $C/V = 3/2 \\Rightarrow C = 60.000$ USD, $V = 40.000$ USD.\nDo tổng giá trị mới $V + M = 70.000 \\Rightarrow M = 70.000 - 40.000 = 30.000$ USD.\nCơ cấu giá trị 1 SP ($Q = 2.000$): $w = \\frac{60.000}{2.000}c + \\frac{40.000}{2.000}v + \\frac{30.000}{2.000}m = \\mathbf{30c + 20v + 15m}$ (tức $65$ USD/SP).\nTỷ suất GTTD: $m' = \\frac{M}{V}\\cdot 100\\% = \\frac{30.000}{40.000}\\cdot 100\\% = \\mathbf{75\\%}$.\n**b)** Khối lượng GTTD năm: $M_{\\text{năm}} = 12 \\times 30.000 = \\mathbf{360.000}$ USD.\n**c)** Chi phí 1 SP: $k = c + v = 30 + 20 = 50$ USD/SP; lợi nhuận 1 SP: $p = g - k = 75 - 50 = 25$ USD/SP. $P_{\\text{năm}} = 12 \\times 2.000 \\times 25 = \\mathbf{600.000}$ USD; $P'_{\\text{năm}} = \\frac{12}{3} \\times \\frac{25}{50} \\times 100\\% = \\mathbf{200\\%}/\\text{năm}$."
    },
    {
      "id": "bt3_02",
      "tag": "Dạng 1: Cơ cấu giá trị $c, v, m$, khối lượng GTTD năm và giá trị mới / 1 công nhân",
      "question": "Một xí nghiệp đầu tư $700.000$ USD/tháng để sản xuất $10.000$ SP, sử dụng $150$ công nhân với mức lương $2.000$ USD/CN/tháng. Tổng giá trị mới tạo ra trong tháng là $500.000$ USD. Hãy tính: (a) cơ cấu giá trị 1 SP; (b) giá trị mới do $1$ công nhân tạo ra trong $1$ tháng và trong $1$ năm; (c) đơn giá tiền công nếu trả lương theo sản phẩm.",
      "solution": "**a)** $V = 150 \\times 2.000 = 300.000$ USD $\\Rightarrow C = 700.000 - 300.000 = 400.000$ USD; $M = 500.000 - 300.000 = 200.000$ USD.\nCơ cấu giá trị 1 SP: $w = \\mathbf{40c + 30v + 20m}$ ($90$ USD/SP).\n**b)** Giá trị mới/1 CN/tháng: $\\frac{500.000}{150} \\approx \\mathbf{3.333{,}33}$ USD; Giá trị mới/1 CN/năm: $12 \\times \\frac{500.000}{150} = \\mathbf{40.000}$ USD.\n**c)** Đơn giá tiền công/SP: $v = \\frac{V}{Q} = \\frac{300.000}{10.000} = \\mathbf{30}$ USD/SP."
    },
    {
      "id": "bt3_03",
      "tag": "Dạng 1: Cơ cấu giá trị $c, v, m$, khối lượng GTTD năm và giá trị mới / 1 công nhân",
      "question": "Một xí nghiệp đầu tư $900.000$ USD/tháng, trong đó tư liệu sản xuất chiếm $780.000$ USD, thuê $400$ công nhân, $m' = 200\\%$, sản lượng $10.000$ SP/tháng. Giá cả thị trường là $117$ USD/SP, thời gian chu chuyển tư bản là $3$ tháng. Tính: (a) giá trị mới 1 công nhân tạo ra/tháng; (b) cơ cấu giá trị 1 SP; (c) lợi nhuận và tỷ suất lợi nhuận năm.",
      "solution": "**a)** $V = 900.000 - 780.000 = 120.000$ USD; $M = 200\\% \\times 120.000 = 240.000$ USD.\nGiá trị mới/1 CN/tháng: $\\frac{V + M}{N_{\\text{CN}}} = \\frac{120.000 + 240.000}{400} = \\mathbf{900}$ USD/người.\n**b)** Cơ cấu giá trị 1 SP: $w = \\mathbf{78c + 12v + 24m}$ ($114$ USD/SP).\n**c)** $k = 78 + 12 = 90$ USD/SP; $p = 117 - 90 = 27$ USD/SP. $P_{\\text{năm}} = 12 \\times 10.000 \\times 27 = \\mathbf{3.240.000}$ USD; $P'_{\\text{năm}} = \\frac{12}{3} \\times \\frac{27}{90} \\times 100\\% = \\mathbf{120\\%}/\\text{năm}$."
    },
    {
      "id": "bt3_04",
      "tag": "Dạng 1: Cơ cấu giá trị $c, v, m$, khối lượng GTTD năm và giá trị mới / 1 công nhân",
      "question": "Một xí nghiệp có cơ cấu giá trị 1 đơn vị hàng hóa là $120c + 60v + 40m$, công suất $2.500$ SP/tháng và sử dụng $150$ công nhân. Tính tỷ suất GTTD $m'$ và giá trị mới do $1$ công nhân tạo ra trong $1$ năm.",
      "solution": "Tỷ suất GTTD: $m' = \\frac{m}{v}\\cdot 100\\% = \\frac{40}{60}\\cdot 100\\% \\approx \\mathbf{66{,}67\\%}$.\nTổng giá trị mới/tháng: $V + M = (60 + 40) \\times 2.500 = 250.000$ USD.\nGiá trị mới/1 CN/năm: $12 \\times \\frac{250.000}{150} = \\mathbf{20.000}$ USD/người/năm."
    },
    {
      "id": "bt3_05",
      "tag": "Dạng 2: Chu chuyển tư bản, công suất công nghệ và tỷ suất lợi nhuận năm",
      "question": "Một xí nghiệp vận hành công nghệ công suất $5.000$ SP/tháng, thời gian chu chuyển tư bản là $3$ tháng. Biết chi phí tư bản lưu động là $30$ USD/SP; giá trị 1 hàng hóa là $360$ USD; $c/v = 3/2$; $m' = 200\\%$.\na) Tính lượng tư bản lưu động cần thiết để vận hành công nghệ.\nb) Tính khối lượng GTTD trong $1$ năm của xí nghiệp.\nc) Nếu giá cả thị trường là $400$ USD/SP, tính lợi nhuận và tỷ suất lợi nhuận năm.",
      "solution": "**a)** $K_{\\text{LĐ}} = Q \\times ch \\times k_{\\text{LĐ/sp}} = 5.000 \\times 3 \\times 30 = \\mathbf{450.000}$ USD.\n**b)** Ta có $c = 1{,}5v$, $m = 2v$ và $c + v + m = 360 \\Rightarrow 4{,}5v = 360 \\Rightarrow v = 80$, $c = 120$, $m = 160$ USD/SP. $M_{\\text{tháng}} = 160 \\times 5.000 = 800.000$ USD $\\Rightarrow M_{\\text{năm}} = 12 \\times 800.000 = \\mathbf{9.600.000}$ USD.\n**c)** $k = 120 + 80 = 200$ USD/SP; $p = 400 - 200 = 200$ USD/SP. $P_{\\text{năm}} = 12 \\times 5.000 \\times 200 = \\mathbf{12.000.000}$ USD; $P'_{\\text{năm}} = \\frac{12}{3} \\times \\frac{200}{200} \\times 100\\% = \\mathbf{400\\%}/\\text{năm}$."
    },
    {
      "id": "bt3_06",
      "tag": "Dạng 2: Chu chuyển tư bản, công suất công nghệ và tỷ suất lợi nhuận năm",
      "question": "Hãng A vận hành công nghệ công suất $5.000$ SP/tháng, chi phí tư bản lưu động $15$ USD/SP. Mỗi tháng hãng đầu tư $150.000$ USD, $c/v = 2/1$, tổng giá trị mới $110.000$ USD, giá cả thị trường $45$ USD/SP.\na) Tính lượng tư bản lưu động cần thiết khi thời gian chu chuyển là $4$ tháng và khi rút ngắn xuống $3$ tháng.\nb) Tính cơ cấu giá trị 1 SP, lợi nhuận năm và mức thay đổi tỷ suất lợi nhuận năm khi $ch$ giảm từ $4$ xuống $3$ tháng.",
      "solution": "**a)** Với $ch = 4$ tháng: $K_{\\text{LĐ}} = 5.000 \\times 4 \\times 15 = \\mathbf{300.000}$ USD. Với $ch = 3$ tháng: $K_{\\text{LĐ}} = 5.000 \\times 3 \\times 15 = \\mathbf{225.000}$ USD (tiết kiệm $75.000$ USD).\n**b)** $C = 100.000$, $V = 50.000$, $M = 110.000 - 50.000 = 60.000$ USD $\\Rightarrow w = \\mathbf{20c + 10v + 12m}$ ($42$ USD/SP). $k = 30$ USD/SP; $p = 45 - 30 = 15$ USD/SP; $P_{\\text{năm}} = 12 \\times 5.000 \\times 15 = \\mathbf{900.000}$ USD. $P'_{4\\text{th}} = \\frac{12}{4} \\times \\frac{15}{30} \\times 100\\% = \\mathbf{150\\%}$; $P'_{3\\text{th}} = \\frac{12}{3} \\times \\frac{15}{30} \\times 100\\% = \\mathbf{200\\%}$ $\\Rightarrow$ tăng $\\mathbf{50}$ điểm phần trăm."
    },
    {
      "id": "bt3_07",
      "tag": "Dạng 2: Chu chuyển tư bản, công suất công nghệ và tỷ suất lợi nhuận năm",
      "question": "Một hãng đầu tư $180.000$ USD tư bản lưu động để vận hành công nghệ, chi phí lưu động $20$ USD/SP, thời gian chu chuyển $3$ tháng. Mỗi tháng hãng đầu tư $120.000$ USD, $c/v = 3/1$, tổng giá trị mới $75.000$ USD, giá cả thị trường $60$ USD/SP. Tính: (a) công suất tháng; (b) cơ cấu giá trị 1 SP; (c) lợi nhuận và tỷ suất lợi nhuận năm.",
      "solution": "**a)** $Q_{\\text{tháng}} = \\frac{180.000}{3 \\times 20} = \\mathbf{3.000}$ SP/tháng.\n**b)** $C = 90.000$, $V = 30.000$, $M = 75.000 - 30.000 = 45.000$ USD $\\Rightarrow w = \\mathbf{30c + 10v + 15m}$ ($55$ USD/SP).\n**c)** $k = 40$ USD/SP; $p = 60 - 40 = 20$ USD/SP. $P_{\\text{năm}} = 12 \\times 3.000 \\times 20 = \\mathbf{720.000}$ USD; $P'_{\\text{năm}} = \\frac{12}{3} \\times \\frac{20}{40} \\times 100\\% = \\mathbf{200\\%}/\\text{năm}$."
    },
    {
      "id": "bt3_08",
      "tag": "Dạng 2: Chu chuyển tư bản, công suất công nghệ và tỷ suất lợi nhuận năm",
      "question": "Một xí nghiệp đầu tư $240.000$ USD tư bản lưu động, chi phí lưu động $15$ USD/SP, thời gian chu chuyển $4$ tháng. Mỗi tháng xí nghiệp đầu tư $160.000$ USD với $C = 120.000$ USD, $m' = 150\\%$. Biết giá cả thị trường bằng giá trị hàng hóa ($g = w$). Tính công suất tháng, lợi nhuận năm và tỷ suất lợi nhuận năm.",
      "solution": "$Q_{\\text{tháng}} = \\frac{240.000}{4 \\times 15} = \\mathbf{4.000}$ SP/tháng. $V = 160.000 - 120.000 = 40.000$ USD; $M = 1{,}5 \\times 40.000 = 60.000$ USD.\nCơ cấu 1 SP: $w = 30c + 10v + 15m = 55$ USD/SP; $k = 40$ USD/SP. Vì $g = w \\Rightarrow p = m = 15$ USD/SP. $P_{\\text{năm}} = 12 \\times 4.000 \\times 15 = \\mathbf{720.000}$ USD; $P'_{\\text{năm}} = \\frac{12}{4} \\times \\frac{15}{40} \\times 100\\% = \\mathbf{112{,}5\\%/năm}$."
    },
    {
      "id": "bt3_09",
      "tag": "Dạng 3: Tích lũy tư bản qua 2 quá trình sản xuất (QTSX 1 $\\rightarrow$ QTSX 2)",
      "question": "Một xí nghiệp tư bản đầu tư $16.000$ USD để sản xuất $1.000$ SP, cấu tạo hữu cơ $c/v = 5/3$, tổng giá trị mới $24.000$ USD. Biết tỷ lệ tích lũy/tiêu dùng là $4/1$, $c/v$ và $m'$ không đổi, giá cả thị trường bằng giá trị hàng hóa.\na) Xác định cơ cấu giá trị của QTSX 1 và của 1 SP.\nb) Xác định cơ cấu giá trị và số lượng sản phẩm của QTSX 2.\nc) Tính tổng lợi nhuận và tỷ suất lợi nhuận của cả 2 quá trình sản xuất.",
      "solution": "**a)** $C_1 = 10.000$, $V_1 = 6.000$, $M_1 = 24.000 - 6.000 = 18.000$ USD. $\\Rightarrow W_1 = \\mathbf{10.000C + 6.000V + 18.000M}$ ($m' = 300\\%$).\nCơ cấu 1 SP: $w_1 = \\mathbf{10c + 6v + 18m}$ ($34$ USD/SP; $k = 16$ USD/SP).\n**b)** $M_{\\text{TL}} = \\frac{4}{5} \\times 18.000 = 14.400$ USD; $M_{\\text{TD}} = 3.600$ USD.\nChia theo $c/v = 5/3$: $\\Delta C = \\frac{5}{8}\\times 14.400 = 9.000$ USD; $\\Delta V = 5.400$ USD. $C_2 = 19.000$ USD; $V_2 = 11.400$ USD; $M_2 = 300\\% \\times 11.400 = 34.200$ USD. $\\Rightarrow W_2 = \\mathbf{19.000C + 11.400V + 34.200M}$.\nSố lượng SP QTSX 2: $Q_2 = \\frac{C_2 + V_2}{k} = \\frac{30.400}{16} = \\mathbf{1.900}$ SP.\n**c)** Theo chuẩn Bách Khoa (chia vốn đầu tư ban đầu $K_1$): $P_{2\\text{QTSX}} = M_1 + M_2 = 18.000 + 34.200 = \\mathbf{52.200}$ USD; $P'_{2\\text{QTSX}} = \\frac{52.200}{16.000}\\times 100\\% = \\mathbf{326{,}25\\%}$."
    },
    {
      "id": "bt3_10",
      "tag": "Dạng 3: Tích lũy tư bản qua 2 quá trình sản xuất (QTSX 1 $\\rightarrow$ QTSX 2)",
      "question": "Một xí nghiệp đầu tư $50.000$ USD sản xuất $2.000$ SP, cấu tạo hữu cơ $c/v = 3/2$, $m' = 200\\%$, tỷ lệ tích lũy/tiêu dùng là $5/3$, giá cả bằng giá trị. Tính cơ cấu giá trị QTSX 2, sản lượng QTSX 2, tổng lợi nhuận và tỷ suất lợi nhuận cả 2 QTSX.",
      "solution": "QTSX 1: $C_1 = 30.000$, $V_1 = 20.000$, $M_1 = 40.000$ USD; $k = \\frac{50.000}{2.000} = 25$ USD/SP. $M_{\\text{TL}} = \\frac{5}{8}\\times 40.000 = 25.000$ USD ($M_{\\text{TD}} = 15.000$ USD). Chia theo $3/2$: $\\Delta C = 15.000$, $\\Delta V = 10.000$ USD.\nQTSX 2: $C_2 = \\mathbf{45.000}$, $V_2 = \\mathbf{30.000}$, $M_2 = 200\\% \\times 30.000 = \\mathbf{60.000}$ USD; $Q_2 = \\frac{75.000}{25} = \\mathbf{3.000}$ SP. $P_{2\\text{QTSX}} = 40.000 + 60.000 = \\mathbf{100.000}$ USD; $P'_{2\\text{QTSX}} = \\frac{100.000}{50.000}\\times 100\\% = \\mathbf{200\\%}$."
    },
    {
      "id": "bt3_11",
      "tag": "Dạng 3: Tích lũy tư bản qua 2 quá trình sản xuất (QTSX 1 $\\rightarrow$ QTSX 2)",
      "question": "(Trích Đề mẫu SP1033) Một xí nghiệp đầu tư $90.000$ USD để sản xuất $3.000$ SP, $c/v = 3/2$, tổng giá trị mới $48.000$ USD, tỷ lệ tích lũy/tiêu dùng là $3/1$ (giá cả bằng giá trị, $c/v$ và $m'$ không đổi). Tính: (a) $c, v, m, w$ của 1 SP và $M_{\\text{TD}}$ của QTSX 1; (b) $\\Delta C, V_2, Q_2$; (c) $P_{2\\text{QTSX}}$ và $P'_{2\\text{QTSX}}$.",
      "solution": "**a)** $C_1 = 54.000$, $V_1 = 36.000$, $M_1 = 48.000 - 36.000 = 12.000$ USD ($m' = \\frac{1}{3}$).\n1 SP: $c = \\mathbf{18}$, $v = \\mathbf{12}$, $m = \\mathbf{4}$, $w = \\mathbf{34}$ USD/SP ($k = 30$ USD/SP). $M_{\\text{TL}} = \\frac{3}{4}\\times 12.000 = 9.000$ USD; $M_{\\text{TD}} = \\mathbf{3.000}$ USD.\n**b)** $\\Delta C = \\frac{3}{5}\\times 9.000 = \\mathbf{5.400}$ USD; $\\Delta V = 3.600$ USD $\\Rightarrow V_2 = 36.000 + 3.600 = \\mathbf{39.600}$ USD; $C_2 = 59.400$ USD. $Q_2 = \\frac{59.400 + 39.600}{30} = \\mathbf{3.300}$ SP; $M_2 = \\frac{1}{3}\\times 39.600 = 13.200$ USD.\n**c)** $P_{2\\text{QTSX}} = 12.000 + 13.200 = \\mathbf{25.200}$ USD; $P'_{2\\text{QTSX}} = \\frac{25.200}{90.000}\\times 100\\% = \\mathbf{28{,}0\\%}$."
    },
    {
      "id": "bt3_12",
      "tag": "Dạng 4: PPSX GTTD tuyệt đối, GTTD tương đối và sa thải công nhân",
      "question": "Công nhân tạo ra khối lượng giá trị mới $12.000$ USD/ngày, $m' = 300\\%$, làm việc $8$h/ngày. Sau đó nhà tư bản kéo dài ngày lao động lên $9$h/ngày mà không trả thêm lương. Xác định sự thay đổi của $m'$ và $M$, và cho biết đây là phương pháp SX GTTD nào?",
      "solution": "Ban đầu: $V_1 = \\frac{12.000}{1+3} = 3.000$ USD, $M_1 = 9.000$ USD; $t_1 = \\frac{8}{1+3} = 2$h, $t'_1 = 6$h.\nSau đó (không tăng lương): $t_2 = t_1 = 2$h, $t'_2 = 9 - 2 = 7$h $\\Rightarrow m'_2 = \\frac{7}{2}\\cdot 100\\% = \\mathbf{350\\%}$ (tăng $50\\%$). $V_2 = V_1 = 3.000$ USD $\\Rightarrow M_2 = 350\\% \\times 3.000 = \\mathbf{10.500}$ USD (tăng $1.500$ USD).\nĐây là **phương pháp sản xuất giá trị thặng dư tuyệt đối**."
    },
    {
      "id": "bt3_13",
      "tag": "Dạng 4: PPSX GTTD tuyệt đối, GTTD tương đối và sa thải công nhân",
      "question": "Ban đầu $m' = 200\\%$, ngày lao động $7{,}5$h. Sau đó kéo dài lên $8{,}5$h/ngày không trả thêm lương và thu được khối lượng giá trị mới $340.000$ USD/ngày. Tính $m'$ và $M$ trước và sau khi kéo dài ngày lao động.",
      "solution": "Ban đầu: $t_1 = \\frac{7{,}5}{3} = 2{,}5$h, $t'_1 = 5$h. Sau đó: $t_2 = 2{,}5$h, $t'_2 = 6$h $\\Rightarrow m'_2 = \\frac{6}{2{,}5}\\cdot 100\\% = \\mathbf{240\\%}$. $V_2 = \\frac{340.000}{1 + 2{,}4} = 100.000$ USD, $M_2 = \\mathbf{240.000}$ USD.\nDo $V_1 = V_2 = 100.000$ USD $\\Rightarrow M_1 = 200\\% \\times 100.000 = \\mathbf{200.000}$ USD.\nKết luận: $m'$ tăng $200\\% \\rightarrow 240\\%$; $M$ tăng $200.000 \\rightarrow 240.000$ USD."
    },
    {
      "id": "bt3_14",
      "tag": "Dạng 4: PPSX GTTD tuyệt đối, GTTD tương đối và sa thải công nhân",
      "question": "Năm trước nhà tư bản ứng ra $2.000.000$ USD với $c/v = 4/1$, $m' = 200\\%$. Năm sau giá trị hàng tiêu dùng xã hội giảm $20\\%$ nên nhà tư bản giảm lương tương ứng (thu nhập thực tế, NSLĐ và quy mô SX không đổi). Tính sự thay đổi của $m'$, $M$ và $P'$; nêu tên phương pháp SX GTTD.",
      "solution": "Năm trước: $C_1 = 1.600.000$, $V_1 = 400.000$, $M_1 = 800.000$ USD $\\Rightarrow P'_1 = \\frac{800.000}{2.000.000}\\cdot 100\\% = \\mathbf{40\\%}$.\nNăm sau: $C_2 = C_1 = 1.600.000$; $V_2 = 80\\% \\times 400.000 = 320.000$ USD.\nDo tổng giá trị không đổi: $M_2 = 800.000 + (400.000 - 320.000) = \\mathbf{880.000}$ USD. $m'_2 = \\frac{880.000}{320.000}\\cdot 100\\% = \\mathbf{275\\%}$; $P'_2 = \\frac{880.000}{1.920.000}\\cdot 100\\% \\approx \\mathbf{45{,}83\\%}$.\nĐây là **phương pháp sản xuất giá trị thặng dư tương đối** (tăng NSLĐ xã hội làm hạ giá trị SLĐ)."
    },
    {
      "id": "bt3_15",
      "tag": "Dạng 4: PPSX GTTD tuyệt đối, GTTD tương đối và sa thải công nhân",
      "question": "Ban đầu nhà tư bản có $m' = 200\\%$, thuê $500$ công nhân, mỗi công nhân tạo giá trị mới $900$ USD, cấu tạo hữu cơ $c/v = 5/1$. Sau đó $80\\%$ GTTD được tích lũy tư bản làm $c/v$ tăng lên $17/2$ (tiền lương/CN giữ nguyên), kết quả tỷ suất lợi nhuận không đổi. Tính $m'$, $M$ sau tích lũy và tỷ lệ (số lượng) công nhân bị sa thải.",
      "solution": "Ban đầu: $V_1 + M_1 = 500 \\times 900 = 450.000 \\Rightarrow V_1 = 150.000$, $M_1 = 300.000$, $C_1 = 750.000$ USD; $K_1 = 900.000$ USD; $P'_1 = \\frac{300.000}{900.000} = \\frac{1}{3}$.\nSau tích lũy: $K_2 = 900.000 + 80\\% \\times 300.000 = 1.140.000$ USD. Với $C_2/V_2 = 17/2 \\Rightarrow C_2 = 1.020.000$, $V_2 = 120.000$ USD.\nDo $P'_2 = P'_1 = \\frac{1}{3} \\Rightarrow M_2 = \\frac{1}{3}\\times 1.140.000 = \\mathbf{380.000}$ USD; $m'_2 = \\frac{380.000}{120.000}\\cdot 100\\% \\approx \\mathbf{316{,}67\\%}$.\nTỷ lệ công nhân còn lại: $\\frac{V_2}{V_1} = \\frac{120.000}{150.000} = 80\\% \\Rightarrow$ Tỷ lệ bị sa thải: $\\mathbf{20\\%}$ (tức $\\mathbf{100}$ công nhân)."
    },
    {
      "id": "bt3_16",
      "tag": "Dạng 4: PPSX GTTD tuyệt đối, GTTD tương đối và sa thải công nhân",
      "question": "Ban đầu $m' = 300\\%$, $c/v = 7/1$, ngày làm việc $8$h, tổng giá trị mới $800.000$ USD. Sau đó nhà tư bản tích lũy một phần $m$ để đầu tư thêm $30\\%$ TLSX, đồng thời kéo dài ngày làm việc thêm $30\\%$ không tăng lương, quy mô sản lượng tăng $30\\%$ (NSLĐ không đổi). Tính $m'$, $M$, $P'$ về sau và tỷ lệ tích lũy tư bản.",
      "solution": "Ban đầu: $V_1 = 200.000$, $M_1 = 600.000$, $C_1 = 1.400.000$ USD; $P'_1 = \\frac{600.000}{1.600.000}\\cdot 100\\% = 37{,}5\\%$; $t_1 = 2$h, $t'_1 = 6$h.\nVề sau: $C_2 = 1{,}3 \\times 1.400.000 = 1.820.000$ USD; $T_2 = 1{,}3 \\times 8 = 10{,}4$h $\\Rightarrow t'_2 = 8{,}4$h $\\Rightarrow m'_2 = \\frac{8{,}4}{2}\\cdot 100\\% = \\mathbf{420\\%}$.\nTổng giá trị mới sau: $W_2 = 1{,}3 \\times 2.200.000 = 2.860.000 \\Rightarrow V_2 + M_2 = 2.860.000 - 1.820.000 = 1.040.000$ USD.\nVới $M_2/V_2 = 4{,}2 \\Rightarrow V_2 = 200.000$, $M_2 = \\mathbf{840.000}$ USD; $P'_2 = \\frac{840.000}{2.020.000}\\cdot 100\\% \\approx \\mathbf{41{,}58\\%}$.\nTỷ lệ tích lũy: $\\frac{C_2 - C_1}{M_1}\\cdot 100\\% = \\frac{420.000}{600.000}\\cdot 100\\% = \\mathbf{70\\%}$."
    },
    {
      "id": "bt3_17",
      "tag": "Dạng 5: Bài tập ngắn tăng NSLĐ / CĐLĐ (Chương 2) và Giá cả đất đai",
      "question": "Trong $8$ giờ lao động, công nhân sản xuất được $16$ sản phẩm với tổng giá trị là $80$ USD (giá trị 1 SP là $5$ USD). Xác định số lượng SP, tổng giá trị và giá trị 1 SP trong $8$ giờ nếu: (a) NSLĐ tăng $2$ lần; (b) CĐLĐ tăng $2$ lần; (c) đồng thời NSLĐ tăng $2$ lần và CĐLĐ tăng $1{,}5$ lần.",
      "solution": "**a) NSLĐ tăng $2$ lần:** $Q = 16 \\times 2 = \\mathbf{32}$ SP; tổng GT giữ nguyên $\\mathbf{80}$ USD; GT 1 SP $= 80/32 = \\mathbf{2{,}5}$ USD.\n**b) CĐLĐ tăng $2$ lần:** $Q = 16 \\times 2 = \\mathbf{32}$ SP; tổng GT $= 80 \\times 2 = \\mathbf{160}$ USD; GT 1 SP giữ nguyên $\\mathbf{5}$ USD.\n**c) NSLĐ $\\times 2$ và CĐLĐ $\\times 1{,}5$:** $Q = 16 \\times 2 \\times 1{,}5 = \\mathbf{48}$ SP; tổng GT $= 80 \\times 1{,}5 = \\mathbf{120}$ USD; GT 1 SP $= 120/48 = \\mathbf{2{,}5}$ USD."
    },
    {
      "id": "bt3_18",
      "tag": "Dạng 5: Bài tập ngắn tăng NSLĐ / CĐLĐ (Chương 2) và Giá cả đất đai",
      "question": "Một mảnh đất mang lại địa tô hàng năm là $R = 500$ USD/năm. Tính giá cả của mảnh đất đó khi lãi suất tiền gửi ngân hàng là: (a) $z' = 5\\%/\\text{năm}$; (b) $z'$ giảm xuống còn $4\\%/\\text{năm}$. Nhận xét quy luật biến động.",
      "solution": "Áp dụng $G_{\\text{đất}} = \\frac{R}{z'}$:\n**a)** $z' = 5\\%$: $G_{\\text{đất}} = \\frac{500}{0{,}05} = \\mathbf{10.000}$ USD.\n**b)** $z' = 4\\%$: $G_{\\text{đất}} = \\frac{500}{0{,}04} = \\mathbf{12.500}$ USD.\n**Nhận xét:** Giá cả đất đai tỷ lệ thuận với địa tô $R$ và tỷ lệ nghịch với lãi suất gửi ngân hàng $z'$."
    }
  ]
});
