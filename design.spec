# DESIGN SPEC: "Cuộn để kể chuyện" (bản 2, cập nhật 24/12/2026)

Cách dùng:
1. Sao chép PHẦN 1, điền các chỗ trong [ngoặc vuông], xóa dòng không cần.
2. Gửi cho AI kèm cả file này. PHẦN 2 là thông số, PHẦN 3 là danh sách nghiệm thu.
3. Muốn giống bản mẫu nhất thì cho AI đọc thêm các file nêu ở PHẦN 4.


================================================================
PHẦN 1. PROMPT (sao chép từ đây)
================================================================

Hãy thiết kế và lập trình hoàn chỉnh trang web cho [TÊN THƯƠNG HIỆU / NGƯỜI].

THÔNG TIN
- Trang này về: [mô tả 1-2 câu]
- Người xem chính: [nhà tuyển dụng / khách hàng / học sinh...]
- Việc quan trọng nhất họ cần làm: [tải CV / đặt lịch / mua hàng...]
- Các phần nội dung: [mở đầu, sản phẩm, kỹ năng, giới thiệu, hành trình, sở thích, liên hệ...]
- Sản phẩm hoặc dự án: [tên, thư mục mã nguồn hoặc repo, đường dẫn trang thật]
- Tài nguyên có sẵn: [ảnh, logo, mô hình 3D, video]
- Màu nhấn: [mã màu, hoặc "lấy từ logo/ảnh"]
- Ngôn ngữ: [tiếng Việt và tiếng Anh / chỉ tiếng Việt]
- Tính năng thêm: [trợ lý AI / nút phát nhạc + đường dẫn / biểu mẫu liên hệ / không]
- Công nghệ: [mặc định: React + Vite + Tailwind CSS + framer-motion, đưa lên Vercel]

PHONG CÁCH
Hiện đại, táo bạo, cuộn trang để kể chuyện, giàu chi tiết thật. Không sơ sài, không vuông vức.
Làm theo PHẦN 2 của file design.spec.

YÊU CẦU BẮT BUỘC
1. Trang chủ là một chuỗi cảnh nối nhau, không phải các khối xếp hàng. Mỗi phần có bố cục và
   một chuyển động cuộn riêng; không dùng lại cùng một hiệu ứng cho mọi phần.
2. Có MỘT khoảnh khắc gây ấn tượng nhất, lấy từ chính chủ đề của trang, và dồn công sức vào đó.
3. Chữ tiêu đề cỡ rất lớn, là một phần của hình ảnh. Chữ thường vẫn phải dễ đọc.
4. Một màu nhấn duy nhất, dùng thành mảng lớn trên nền trung tính. Có chế độ sáng và tối.
5. Hình khối mềm: vòng tròn, viên thuốc, vòm, góc bo lớn. Tránh lưới thẻ giống hệt nhau.
6. Chi tiết phải là thông tin thật: tính năng, công nghệ, thời gian, vai trò, ảnh giao diện.
   Không lấp chỗ trống bằng hình trang trí vô nghĩa.
7. Đọc mã nguồn và mở trang thật của từng sản phẩm trước khi viết về nó. Không bịa số liệu,
   ngày tháng, đánh giá, khách hàng. Không chắc thì hỏi tôi.
8. Chuyển động bám theo tay cuộn, đảo ngược được khi cuộn lên, không chặn thao tác cuộn.
9. Đổi ngôn ngữ phải dịch toàn bộ: nội dung, nút, cửa sổ, nhãn cho trình đọc màn hình, tiêu đề tab.
10. Khóa API chỉ nằm ở máy chủ. Tính năng nào chưa chạy thật thì phải nói rõ, không giả vờ.
11. Tối ưu ảnh, tải trễ phần nặng, hỗ trợ điện thoại, bàn phím và "giảm chuyển động".

CÁCH LÀM
- Trước khi viết code, nêu ngắn gọn: ý tưởng chủ đạo, màu, font, chuyển động của từng phần.
- Làm xong, tự chụp màn hình ở nhiều vị trí cuộn (máy tính, laptop thấp, điện thoại; sáng và
  tối; từng ngôn ngữ), xem lại ảnh và sửa lỗi.
- Báo hoàn thành theo danh sách ở PHẦN 3, ghi rõ mục nào chưa kiểm tra được.
- Không commit hay deploy khi tôi chưa yêu cầu.

(hết phần sao chép)


================================================================
PHẦN 2. THÔNG SỐ THIẾT KẾ
================================================================

## 2.1 Màu (RGB, khai báo bằng biến CSS)

| Biến        | Sáng          | Tối           | Dùng cho                       |
|-------------|---------------|---------------|--------------------------------|
| --canvas    | 250 251 252   | 17 20 24      | Nền trang                      |
| --surface   | 255 255 255   | 25 29 35      | Khung, menu, cửa sổ            |
| --subtle    | 240 242 245   | 34 39 46      | Nền phụ, bong bóng chat        |
| --ink       | 21 25 31      | 238 241 244   | Chữ chính, nút chính           |
| --muted     | 84 92 103     | 160 169 180   | Chữ phụ                        |
| --line      | 221 225 231   | 50 56 65      | Đường kẻ                       |
| --accent    | 240 188 46    | (giữ nguyên)  | Màu nhấn, lấy từ ảnh chân dung |
| --on-accent | 21 25 31      | (giữ nguyên)  | Chữ trên màu nhấn              |

- Dự án mới: đổi --accent và --on-accent trước, chỉnh sắc xám cho hợp, giữ cấu trúc biến.
- Màu nhấn dùng làm mảng nền lớn hoặc trạng thái đang chọn, không làm màu chữ trên nền sáng.
- Không viết mã màu rời trong component. Ngoại lệ: thẻ sản phẩm lấy màu thương hiệu của chính
  sản phẩm đó, chữ trắng (mẫu: #1b2f7d, #a81f45, #05603f, #b63a0a). Thẻ kề nhau khác màu rõ.
- Tương phản tối thiểu: chữ thường 4.5:1, chữ lớn 3:1.

## 2.2 Chữ

Font: Be Vietnam Pro (400, 500, 600, 700, 800), tự lưu trong dự án qua @fontsource.
Đổi font thì phải thử đủ dấu tiếng Việt: "Phạm Hữu Thương, Thiết kế, Kỹ năng".

| Kiểu            | Cỡ                             | Dòng | Giãn chữ | Độ đậm |
|-----------------|--------------------------------|------|----------|--------|
| Tên mở đầu      | min(9.9vw, 24svh)              | 1.12 | -0.045em | 800    |
|  (điện thoại)   | min(14.2vw, 9.5svh)            | 1.12 | -0.045em | 800    |
| display         | clamp(2.9rem, 7.5vw, 8rem)     | 1.15 | -0.035em | 800    |
| statement       | clamp(1.9rem, 4.6vw, 4.75rem)  | 1.22 | -0.025em | 700    |
| Mốc thời gian   | 2.25rem, từ 768px là 3.75rem   | 1.25 | -0.025em | 800    |
| Nội dung        | 16px, phần dẫn từ 768px là 18px| 1.625| 0        | 400    |
| Chú thích       | 14px                           | 1.625| 0        | 400    |

- Dòng của chữ lớn không thấp hơn 1.1, nếu không dấu tiếng Việt sẽ chạm nhau.
- Tiêu đề viết hoa chữ đầu câu, không VIẾT HOA TOÀN BỘ.
- Câu ngắn, nói thẳng. Tiêu đề phải khớp với thứ nằm bên dưới nó.

## 2.3 Hình khối và khoảng cách

- Nút, nhãn, menu: bo tròn hoàn toàn. Nút chính cao tối thiểu 44px, nút phụ nhỏ tối thiểu 36px.
- Khung và cửa sổ: bo 2rem. Thẻ lớn: 2rem, từ 768px là 3rem. Ô nhập: 1rem.
- Mép trên của phần mới bo clamp(2rem, 5vw, 4.5rem) và phủ lên phần trước.
- Ảnh xen kẽ 4 dạng: ngang bo 2.5rem, bầu dục đứng 3:4, vòm (tròn một phía), hình tròn.
- Ảnh chụp từ điện thoại đặt trong khung viền đen dày 6px, bo 2.25rem.
- Lề ngang trang chủ: 1.25rem trên điện thoại, 4vw từ 640px. Trang phụ: khung tối đa 72rem.
- Khoảng cách dọc giữa các phần: khoảng 6rem trên điện thoại, 9rem trên máy tính.

## 2.4 Menu nổi

- Viên thuốc cách mép trên 0.75rem, rộng tối đa 64rem, nền surface 85% và làm mờ phía sau.
- Mục đang xem có nền màu nhấn, tự đổi theo phần nằm giữa màn hình.
- Vạch mảnh 2px màu nhấn ở đáy cho biết đã cuộn đến đâu.
- Thứ tự bên phải: liên kết, nút nhạc (nếu có), nút ngôn ngữ, nút sáng/tối.
- Nút ngôn ngữ là công tắc hai nấc VI | EN có nút trượt, không dùng cờ quốc gia.
- Dưới 1024px: liên kết gom vào menu. Dưới 640px: nút sáng/tối cũng vào menu.
- Phải vừa ở bề ngang 360px và 1024px với ngôn ngữ dài nhất.

## 2.5 Kịch bản cuộn

A. MỞ ĐẦU (khung cao 360vh, nội dung ghim 100svh). Đây là khoảnh khắc chính.
   Các mốc % bên dưới tính trên 160vh đầu; 100vh cuối dành cho phần B trượt lên phủ kín.
   - Tên cỡ khổng lồ bên trái, vòng tròn màu nhấn bên phải, đầu nhân vật nhô khỏi vòng tròn.
   - Máy tính: 3 nhãn viên thuốc nghiêng nhẹ quanh chân dung, ghi thế mạnh thật, không che mặt.
   - Hàng dưới: giới thiệu một câu, cụm "đang phát triển" (từ 1280px), các nút hành động.
   - 0 đến 40%: hai dòng tên trượt ra hai phía (-110vw và 110vw).
   - 0 đến 50%: vòng tròn phóng từ 1 lên 11 lần, phủ kín màn hình.
   - 45 đến 82%: một câu tuyên bố hiện dần từng chữ trên nền màu nhấn.
   - Làm mượt bằng spring: stiffness 140, damping 28.
   - Điện thoại thấp dưới 760px: thu nhỏ chân dung để tên không đè lên phần giới thiệu.

B. SẢN PHẨM (thẻ xếp chồng)
   - 3 đến 4 sản phẩm mạnh nhất, mỗi thẻ gần kín màn hình, thẻ sau trượt lên che thẻ trước.
   - Mỗi thẻ có: thời gian, vai trò hoặc số người, tên lớn, một câu mô tả, 3 tính năng, nhãn
     công nghệ, nút xem trang, nút chi tiết, nút mã nguồn.
   - Hai lớp ảnh giao diện: ảnh trước xoay từ 14 về -5 độ và trồi lên 35%, ảnh sau trồi lên 70%.
     Ứng dụng di động dùng hai khung điện thoại thay cho ảnh ngang.
   - Chừa 45vh giữa các thẻ (điện thoại 14vh). Thẻ bị che lùi còn 0.88 và tối dần 55%.
   - Điện thoại cũng xếp chồng: thẻ cao hơn màn hình nên cuộn hết nội dung rồi mới ghim đáy,
     top = min(5.5rem, 100svh - chiều cao thẻ - 0.75rem), đo chiều cao bằng ResizeObserver.
     Màn hình ghim thấp dưới 820px thì ẩn 3 tính năng, để trong cửa sổ chi tiết.
   - Sản phẩm còn lại là danh sách dòng lớn, rê chuột thì màu nhấn dâng lên phủ dòng.

C. KỸ NĂNG / TÍNH NĂNG (3D, khung cao 580vh, 100vh cuối để phần D phủ lên, ghim 100svh, luôn nền tối)
   - Cuộn điều khiển camera qua 5 chặng, mỗi chặng dừng một nhịp rồi mới bay tiếp.
   - Mỗi chặng có tiêu đề lớn, một câu, các nhãn kèm biểu tượng và dòng "đã dùng trong ...".
   - Máy tính: chữ trái, cảnh phải. Điện thoại: cảnh trên, chữ dưới. Chữ không nằm đè lên vật thể.
   - Mép cảnh 3D tan dần vào nền, có thanh tiến độ mảnh dưới đáy.
   - Không có mô hình 3D: thay bằng chuỗi ảnh sản phẩm hoặc video chạy theo cuộn.

D. GIỚI THIỆU
   - Đoạn văn cỡ statement, từng chữ sáng dần từ 15% lên 100%.
   - Bên dưới: đoạn kể ngắn bên trái, điểm mạnh dạng nhãn viên thuốc bên phải.
   - Thông tin chính nằm trong các khối bo tròn, chỉ khối quan trọng nhất dùng màu nhấn.
   - Hai dải ảnh trôi ngược chiều nhau khoảng 50% bề rộng dải. Bấm vào để phóng to.

E. HÀNH TRÌNH
   - Đường uốn lượn chạy dọc qua các mốc, nét màu nhấn tự vẽ theo tay cuộn trên nét xám.
   - Mỗi mốc: thời gian cỡ lớn, tiêu đề, một câu, một ảnh thật. Chữ và ảnh đổi bên xen kẽ.
   - Ảnh lần lượt đổi hình dạng và trôi nhẹ 12% trong khung.
   - Điện thoại: đường nằm sát trái, ảnh nằm dưới chữ.
   - Mốc xếp theo thời gian, ngày tháng lấy từ nguồn thật.

F. DANH SÁCH PHỤ (sở thích, hoạt động)
   - Các dòng chữ lớn trượt vào xen kẽ từ trái và phải (18vw), kèm thời gian và địa điểm.
   - Rê chuột: ảnh tròn nở thành viên thuốc, các dòng khác mờ còn 25%.

G. CUỐI TRANG
   - Mảng màu nhấn bo cong, câu hỏi mời gọi cỡ display, một nút lớn.
   - Các cột: liên hệ, khám phá, mạng xã hội, giờ địa phương. Cuối cùng là nút lên đầu trang.

CHUYỂN CẢNH GIỮA CÁC PHẦN (bắt buộc có trên điện thoại, mỗi chỗ một kiểu)
   - A sang B, C sang D: phần trước đứng yên, phần sau trượt lên như tờ giấy bo góc phủ kín.
   - B sang C: khung tối đi vào như tấm thẻ hẹp 82% rồi nở ra hết bề ngang.
   - D sang E: mép trên là mái vòm (bo 50vw) phẳng dần còn 8vw, nền đổi sang --subtle.
   - E sang F: tờ giấy bo góc nền --canvas. F sang G: mảng màu nhấn, nội dung trồi lên chậm hơn.
   - Riêng điện thoại: ô thông tin ở D trượt vào từ hai bên, ảnh ở E mở rộng từ khung nhỏ,
     dòng nằm giữa màn hình ở F sáng rõ còn các dòng khác mờ (thay cho rê chuột).

Đổi nhịp nền giữa các phần: sáng, màu nhấn, sáng, tối, sáng, màu nhấn.
Trang phụ (liên hệ, chat, biểu mẫu) giữ yên tĩnh: cùng màu, font, bo góc nhưng không ghim cuộn.

## 2.6 Quy tắc chuyển động

- Khi cuộn chỉ đổi transform, opacity và clip-path; không đổi width, height, top, left.
- Không chiếm quyền cuộn, không tự nhảy phần. Kéo thanh cuộn vẫn hoạt động bình thường.
- Hiệu ứng rê chuột: 300 đến 500ms, ease-out. Hiệu ứng vào trang: 0.9s, chỉ chạy một lần.
- Phần tử bay ra ngoài phải đi hẳn khỏi màn hình ở mọi kích thước, không để sót mép chữ.
- Trang dùng sticky thì chặn tràn ngang bằng overflow-x: clip, không dùng hidden.
  Khung cha của phần tử sticky phải cao bằng cả đoạn cuộn, nếu không phần ghim sẽ trống.
- prefers-reduced-motion: bỏ phóng to, trượt, chữ hiện dần; mọi nội dung hiển thị sẵn.
- Cảm ứng không có rê chuột: nội dung quan trọng phải thấy được mà không cần hover.

## 2.7 Hai ngôn ngữ

- Chữ cần dịch viết dạng { vi: "...", en: "..." } ngay cạnh nhau trong file dữ liệu.
- Mặc định tiếng Việt, nhớ lựa chọn, đổi cả thuộc tính lang, tiêu đề tab và mô tả trang.
- Dịch theo ý, không dịch từng chữ. Tên riêng và tên sản phẩm giữ nguyên.
- Đổi ngôn ngữ không làm mất vị trí cuộn, cửa sổ đang mở hay cuộc trò chuyện.

## 2.8 Tính năng thêm

Trợ lý AI
- Gọi AI qua hàm phía máy chủ. Không đặt khóa trong biến VITE_ vì sẽ lộ ra trình duyệt.
- Dùng chung dữ liệu với giao diện, gửi kèm các lượt trước để hiểu câu hỏi nối tiếp.
- Chỉ trả lời theo hồ sơ, không có thì nói chưa có thông tin.
- Giới hạn độ dài, số lượt mỗi phút; đặt hạn mức chi tiêu ở nhà cung cấp.
- AI lỗi thì dùng câu soạn sẵn và ghi rõ đó là câu soạn sẵn.

Nút phát nhạc
- Tam giác khi dừng, hai vạch trên nền màu nhấn khi phát. Không bao giờ tự phát.
- Chỉ tải trình phát khi bấm lần đầu, âm lượng ban đầu 50%, chuyển trang nhạc vẫn chạy.
- Nguồn YouTube: phải hiện khung video tối thiểu 200x200px khi phát (mẫu 256x200px, bo tròn),
  đặt ở góc dưới phải và không che nút hành động chính ở màn hình mở đầu.
- Nguồn MP3: chỉ dùng file có quyền sử dụng, khi đó không cần khung video.

Triển khai
- Ứng dụng một trang trên Vercel cần vercel.json chuyển mọi đường dẫn về index.html (trừ /api),
  nếu không mở thẳng trang con sẽ báo lỗi 404.

## 2.9 Hiệu năng

- Dung lượng lúc mở trang: mục tiêu dưới 0,6 MB (bản mẫu khoảng 0,55 MB).
- Ảnh: WebP, cạnh dài tối đa 1400px, bản xem trước 800px, loading="lazy" ngoài màn hình đầu.
- Mô hình 3D: nén bằng gltf-transform (meshopt + WebP, texture tối đa 1024px).
  Mẫu: 10,3 MB còn 1,2 MB. Sau khi nén phải so ảnh với bản gốc.
- Three.js tách file riêng, tải khi còn cách 900px, ngừng vẽ khi ra khỏi màn hình,
  devicePixelRatio tối đa 1.5.
- Có thông báo thay thế khi thiết bị không chạy được 3D.

## 2.10 Tránh

- Lưới thẻ vuông giống nhau, bóng đổ khắp nơi, viền trên mọi khối.
- Chuyển màu tím xanh, chữ tô gradient, đốm sáng mờ trang trí, emoji làm biểu tượng.
- Mọi phần đều "mờ rồi hiện lên" giống nhau.
- Tối giản đến mức trống trải, hoặc thêm chi tiết không mang thông tin.
- Ảnh minh họa không đúng sản phẩm, liên kết "#", nội dung lặp lại ở hai nơi.


================================================================
PHẦN 3. DANH SÁCH NGHIỆM THU
================================================================

Giao diện
[ ] Chụp 15 đến 20 vị trí cuộn ở 1440x900, 1366x660, 390x844 và đã xem lại từng ảnh
[ ] Đã xem thêm màn hình mở đầu ở 1024x768, 375x667 và 360px
[ ] Cả chế độ sáng và tối đều đọc được
[ ] Không tràn ngang, chữ không bị ảnh che, dấu tiếng Việt không bị cắt
[ ] Điện thoại có đủ chuyển cảnh giữa các phần, không chỉ máy tính
[ ] Phần ghim giữ đúng chỗ, không có đoạn màn hình trống, nút không rớt dòng lẻ

Tương tác
[ ] Menu nhảy đúng phần, kể cả khi bấm từ trang khác; mục đang xem sáng đúng
[ ] Đổi ngôn ngữ không sót chữ, tải lại trang vẫn giữ lựa chọn
[ ] Cửa sổ chi tiết đóng được bằng Esc, dùng được bằng bàn phím, thấy rõ viền focus
[ ] Bật "giảm chuyển động" vẫn đọc được toàn bộ nội dung
[ ] Trợ lý AI: câu hỏi nối tiếp đúng, mất kết nối có thông báo, đã thử với khóa thật
[ ] Nhạc: phát, dừng, phát tiếp, chuyển trang; nguồn bị chặn có thông báo

Kỹ thuật
[ ] Không có lỗi console, build và lint sạch
[ ] Không có khóa API trong mã nguồn, lịch sử git hay file gửi ra trình duyệt
[ ] Mở thẳng và tải lại từng trang con không lỗi 404
[ ] Đã thử trên điện thoại thật, nhất là phần 3D và nhạc

Nội dung
[ ] Mọi thông tin, ngày tháng, số liệu, liên kết đều là thật và đã đối chiếu nguồn


================================================================
PHẦN 4. FILE MẪU TRONG DỰ ÁN NÀY
================================================================

src/index.css                          Biến màu, kiểu chữ, nút, khung
tailwind.config.js                     Nối biến màu, điều kiện màn hình "stack" và "tall"
                                       (có hai điều kiện này thì lớp max-sm:, max-md: của
                                       Tailwind 3 không chạy, hãy viết px-4 sm:px-6)
src/components/Header.jsx              Menu nổi, mục đang xem, vạch tiến độ
src/components/LanguageSwitch.jsx      Công tắc VI | EN
src/components/MusicButton.jsx         Nút phát nhạc và khung YouTube
src/components/HeroSection.jsx         A. Mở đầu
src/components/ProductSection.jsx      B. Thẻ xếp chồng
src/components/ProjectDialog.jsx       B. Cửa sổ chi tiết
src/components/Workspace3DSection.jsx  C. Các chặng kỹ năng
src/components/WorkspaceScene.jsx      C. Cảnh 3D và đường bay camera (mảng SHOTS)
src/components/AboutSection.jsx        D. Giới thiệu và dải ảnh
src/components/ScrollWords.jsx         Chữ hiện dần theo cuộn (A và D)
src/components/JourneySection.jsx      E. Hành trình và đường tự vẽ
src/components/ActivitySection.jsx     F. Danh sách phụ
src/components/Footer.jsx              G. Cuối trang
src/components/SmartChatbot.jsx        Khung trò chuyện
api/chat.js                            Trợ lý AI phía máy chủ
src/i18n/                              Chữ giao diện và cơ chế đổi ngôn ngữ
src/data/                              Nội dung, tách riêng khỏi giao diện
