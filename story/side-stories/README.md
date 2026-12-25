# CỐT TRUYỆN PHỤ – CHỈ MỤC

> Đặc tả §7.1 và §8.3 yêu cầu mỗi nhân vật và mỗi tông môn có tuyến truyện riêng liên kết với cốt truyện chính.

## 0. Vì sao không tách file riêng

Tuyến truyện riêng của nhân vật nằm trong mục **"Tuyến truyện riêng"** của file nhân vật. Tuyến truyện riêng của tông môn nằm trong mục **"Tuyến truyện tông môn"** của file tông môn. Lý do:
- **Một nguồn gốc duy nhất** ([README §1](../README.md)): quá khứ, động cơ, lựa chọn, kết cục của nhân vật đã có trong file nhân vật. Viết lại ở `side-stories/` sẽ tạo bản sao, dễ mâu thuẫn khi sửa một bên.
- Script [build-map](../tools/build-map.mjs) đọc `events` và `chapters` trong frontmatter để vẽ tuyến theo dõi nhân vật/tông môn trên sơ đồ. Giữ tuyến ở file gốc giúp sơ đồ luôn khớp tài liệu.

Thư mục `side-stories/` chỉ chứa:
- File chỉ mục này (bản đồ giao điểm giữa các tuyến và cốt truyện chính).
- [world-events/](world-events/README.md): các **mẫu sự kiện thế giới động**, là phần duy nhất không thuộc về một nhân vật hay tông môn cụ thể.

## 1. Tuyến truyện tông môn

Nguồn: [story-overview §4, §11](../main-story/story-overview.md). Bảng này không chép danh sách chương và sự kiện. Chương giao và sự kiện của mỗi tông lấy từ frontmatter `chapters` và `events` của file tông, và [sơ đồ](../visualization/story-map.html) do [build-map](../tools/build-map.mjs) sinh tự động từ dữ liệu đó. Muốn biết tuyến của một tông giao với chương nào, xem file tông hoặc sơ đồ.

| Tông môn | File (mục "Tuyến truyện tông môn") | Vết nứt / chủ đề tuyến | Cơ chế giao (§8.3) |
|---|---|---|---|
| SEC-01 Thiên Phong Kiếm Các | [SEC-01](../factions/SEC-01-thien-phong-kiem-cac.md) | Nội gián Lạc Kinh Hồng; vết nhơ Huyết Sa | Thù truyền kiếp, bí mật lịch sử, phản bội, hôn ước |
| SEC-02 Huyết Nham Đao Môn | [SEC-02](../factions/SEC-02-huyet-nham-dao-mon.md) | Lưu đày oan; Hạ Hầu Tranh phản môn | Thù truyền kiếp, phản bội |
| SEC-03 Phá Quân Thương Tông | [SEC-03](../factions/SEC-03-pha-quan-thuong-tong.md) | Bổn phận với hoàng triều khi hoàng triều bị tiếm quyền | Liên minh, chiến tranh |
| SEC-04 Thiên Công Lô Phủ | [SEC-04](../factions/SEC-04-thien-cong-lo-phu.md) | Trung lập và bản ghi rèn cốt | Bí mật lịch sử, nơi hội nghị |
| SEC-05 Vạn Linh Ngự Thú Cốc | [SEC-05](../factions/SEC-05-van-linh-ngu-thu-coc.md) | Che giấu công chúa; Ước Mãng Hoang | Liên minh, tranh tài nguyên |
| SEC-06 Huyền Thuẫn Tông | [SEC-06](../factions/SEC-06-huyen-thuan-tong.md) | Nỗi nhục mất Vô Danh Cốt | Tranh đoạt thần binh, bí mật lịch sử, hôn ước |
| SEC-07 Thanh Hà Dược Cốc | [SEC-07](../factions/SEC-07-thanh-ha-duoc-coc.md) | Nội gián Trình Dĩ; Bách Thảo Nguyên | Phản bội, tranh tài nguyên |
| SEC-08 Thiên Cơ Lâu | [SEC-08](../factions/SEC-08-thien-co-lau.md) | Gốc Thái Hằng; gián điệp hai mang | Bí mật lịch sử, phản bội |
| SEC-09 Huyền Âm Các | [SEC-09](../factions/SEC-09-huyen-am-cac.md) | Âm Quyển | Bí mật lịch sử |
| FAC-01 Đại Chiêu Hoàng Triều | [FAC-01](../factions/FAC-01-dai-chieu-hoang-trieu.md) | Tể tướng phản quốc; chính danh | Chiến tranh, phản bội, hôn ước (ép hôn Chiêu Nguyệt) |
| FAC-02 Hoàn Nguyên Giáo | [FAC-02](../factions/FAC-02-hoan-nguyen-giao.md) | Lý tưởng Hoàn Nguyên | Phản diện |
| FAC-03 Mãng Hoang Thú Đình | [FAC-03](../factions/FAC-03-mang-hoang-thu-dinh.md) | Chia rẽ chủ chiến – chủ hòa | Liên minh, chiến tranh |

## 2. Tuyến truyện nhân vật

Danh sách đầy đủ ID ở [registry §3](../registry.md). Bảng dưới liệt kê các tuyến và giao điểm chính. Chi tiết theo chương nằm trong mục "Theo dõi theo chương" của từng file.

### 2.1. Nhân vật chính
| Nhân vật | Tuyến | Bắt đầu độc lập tại | Tác động lên sự kiện lớn |
|---|---|---|---|
| [CHR-001 Tần Mặc](../characters/protagonists/CHR-001-tan-mac.md) | Phế hồn → chìa khóa → người dẫn | CH-01 Sương Khẩu | EVT-112 bia cộng minh, EVT-129 người dẫn nghi thức |
| [CHR-002 Lạc Thanh Y](../characters/protagonists/CHR-002-lac-thanh-y.md) | Danh dự và sự thật | CH-01 Thiên Phong Sơn | EVT-117 công bố bức thư, EVT-119 đình chiến |
| [CHR-003 Hạ Hầu Liệt](../characters/protagonists/CHR-003-ha-hau-liet.md) | Huynh đệ và thù hận | CH-01 Huyết Nham Hiệp | EVT-126 quyết chiến với huynh trưởng |
| [CHR-004 Tiêu Chiêu Nguyệt](../characters/protagonists/CHR-004-tieu-chieu-nguyet.md) | Chính danh và cộng sinh | CH-01 Vạn Linh Cốc | EVT-116 Ước tái lập, EVT-123 phục quốc, EVT-130 Tân Ước |

### 2.2. Nhân vật có tuyến độc lập, về sau tác động thế giới
(Đặc tả §7.1: "không bắt buộc gặp nhân vật chính ngay từ đầu".)

| Nhân vật | Tuyến độc lập | Gặp nhân vật chính | Tác động lớn |
|---|---|---|---|
| [CHR-101 Tô Vấn](../characters/supporting/CHR-101-to-van.md) | Gián điệp hai mang, dòng máu Mặc | CH-02 | EVT-120 (vô tình), EVT-121, cầm D08 |
| [CHR-102 Thạch Kiên](../characters/supporting/CHR-102-thach-kien.md) | Chuộc lỗi của Huyền Thuẫn | CH-06 | EVT-122 công khai sự thật, cầm D06 |
| [CHR-103 Ôn Dư](../characters/supporting/CHR-103-on-du.md) | Thầy thuốc và kẻ phản bội đồng môn | CH-05 | EVT-124 bắt Trình Dĩ |
| [CHR-104 Cầm Vân Khanh](../characters/supporting/CHR-104-cam-van-khanh.md) | Âm Quyển | CH-05 | EVT-122, EVT-125 |
| [CHR-105 Phó Viêm](../characters/supporting/CHR-105-pho-viem.md) | Thợ rèn thường dân | CH-08 | Cầm D04; bản thiết kế Ngụy Thần Binh |
| [CHR-106 Bạch Uyên](../characters/supporting/CHR-106-bach-uyen.md) | Sứ giả Thú Đình | CH-01 | EVT-105, EVT-116, cầm D05 |
| [CHR-107 Mạnh Kình](../characters/supporting/CHR-107-manh-kinh.md) | Bổn phận quân nhân | CH-01 | EVT-123, cầm D03 |
| [CHR-201 Mặc Thanh Hằng](../characters/antagonists/CHR-201-mac-thanh-hang.md) | 140 năm chuẩn bị Hoàn Nguyên | CH-07 (lộ mặt) | EVT-120, EVT-128, EVT-129 |
| [CHR-202 Lệ Thừa Chu](../characters/antagonists/CHR-202-le-thua-chu.md) | Tham vọng ngai vàng | CH-04 | EVT-111, EVT-113 |
| [CHR-203 Lạc Kinh Hồng](../characters/antagonists/CHR-203-lac-kinh-hong.md) | Kẻ bị loại khỏi kế vị | CH-01 | EVT-118 |
| [CHR-204 Hạ Hầu Tranh](../characters/antagonists/CHR-204-ha-hau-tranh.md) | Kẻ phản môn biết sự thật lưu đày | CH-03 | EVT-126 |
| [CHR-205 Xích Vẫn](../characters/antagonists/CHR-205-xich-van.md) | Ký ức Thú Kỷ | CH-05 | EVT-115 |
| [CHR-504 Trình Dĩ](../characters/disciples/CHR-504-trinh-di.md) | Đệ tử phản bội | CH-04 (ẩn) | EVT-113, EVT-124 |
| [CHR-505 Nhạc Linh](../characters/disciples/CHR-505-nhac-linh.md) | "Tâm Âm" nghe tiếng hát dưới đất | CH-05 (gợi) | EVT-125, hát Âm Quyển ở EVT-129 |
| [CHR-501 Lâm Tiểu Mãn](../characters/disciples/CHR-501-lam-tieu-man.md) | Đệ tử ngoại môn võ hồn Hạ phẩm | CH-01 | EVT-117 (tìm bức thư), EVT-118 |

Các nhân vật còn lại (tông chủ, trưởng lão, NPC, nhân vật lịch sử): xem mục Tuyến truyện riêng trong file tương ứng ([registry §3](../registry.md)).

## 3. Ma trận giao điểm tuyến × chương

Ma trận dưới đây chỉ là tóm tắt để đọc nhanh. Khi lệch với frontmatter (`chapters`, `events`) thì frontmatter đúng; dữ liệu đầy đủ xem ở sơ đồ sinh tự động.

`●` = tuyến dẫn chương · `○` = tuyến xuất hiện / giao

| Tuyến | CH-01 | CH-02 | CH-03 | CH-04 | CH-05 | CH-06 | CH-07 | CH-08 | CH-09 | CH-10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Tần Mặc | ● | ● | ● | ● | ● | ○ | ● | ● | ● | ● |
| Lạc Thanh Y / SEC-01 | ● | ● | ● | ○ | ○ | ● | ○ | ● | ○ | ● |
| Hạ Hầu Liệt / SEC-02 | ● | ● | ● | ○ | ○ | ● | ○ | ● | ● | ● |
| Chiêu Nguyệt / FAC-01 | ● | ● | ○ | ● | ● | ○ | ○ | ● | ○ | ● |
| SEC-03 | ○ | ○ | | ○ | | | | ● | ○ | ○ |
| SEC-04 | | | | ○ | | | | ● | | ○ |
| SEC-05 / FAC-03 | ○ | | | ○ | ● | | ○ | ○ | ○ | ● |
| SEC-06 | | | | ○ | | ○ | ● | ● | | ○ |
| SEC-07 | | | | ○ | ● | | | ● | | ○ |
| SEC-08 | | ● | ● | ○ | | | ● | ○ | ● | ○ |
| SEC-09 | | | | | ○ | | | ● | ● | ○ |
| FAC-02 | ● | ○ | ● | ● | ● | ● | ● | ○ | ● | ● |

## 4. Sự kiện thế giới động
Xem [world-events/README.md](world-events/README.md). Mười hai mẫu WE-01 … WE-12 là phiên bản "tự sinh" của các loại sự kiện mà cốt truyện chính dùng ở dạng kịch bản (ví dụ EVT-106 là một thể hiện của WE-01, EVT-115 là một thể hiện của WE-09).
