---
id: WE-11
type: world-event
name: "Thú triều"
category: disaster
trigger: "Nền: luôn kiểm ở vùng biên, kể cả pha 'bình thường'; tăng theo bốn pha Hồn Triều, HOẶC Mạch Triều ở vùng mạch (§2.1), HOẶC danh vọng chung của loài người với Thú Đình < −30, HOẶC săn trái phép làm mật độ hồn thú một vùng giảm > 40% (hồn thú đầu đàn nổi giận), HOẶC FAC-02 kích động (trước Tân Ước)"
frequency: "Cơ bản 2%/tick ở vùng biên (Bắc Cương, Mãng Hoang Lâm, Hồn Hải, rìa Cốt Sơn), nhân hệ số Hồn Triều (×1,5 / ×2,5 / ×3 / ×1,5); thú triều lớn (đầu đàn ≥ 10 vạn năm) chỉ ở pha chí cực hoặc khi phong ấn rò rỉ"
factions: [FAC-03, SEC-03, SEC-05, SEC-06, FAC-01, FAC-02]
locations: [LOC-01, LOC-03, LOC-16, LOC-19, LOC-25, LOC-29, LOC-23]
related_events: [EVT-020, EVT-114, EVT-115]
chapters: [CH-05, CH-06, CH-07]
---

# WE-11 · Thú triều

## 1. Mô tả
Hồn thú tràn khỏi lãnh địa thành từng làn, tấn công khu dân cư và ải. Gốc rễ là Hồn Triều làm hồn mảnh của hồn thú bất ổn ([world-rules §1.2](../../world/world-rules.md)), cộng với oán hận vì bị săn hoàn. Đây không phải chiến tranh với FAC-03: Thú Đình thường cũng cố trấn an thú triều. Thú triều băng ở Bắc Cương có nguồn ngoài Huyền Châu: hồn thú từ [Bắc Minh Châu](../../world/world-map.md) (LOC-23) tràn qua eo Hàn Khẩu, nơi Thú Đình không có tiếng nói.

## 2. Cấp độ
| Cấp | Quy mô | Đầu đàn | Phạm vi |
|---|---|---|---|
| Tiểu triều | 200–1 000 hồn thú, đa số < 1 000 năm | 1 vạn năm (≈R6) | 1 làng/trấn |
| Trung triều | 2 000–8 000 | 3–5 vạn năm (≈R7) | 1 vùng (ải + 3–5 làng) |
| Đại triều | > 10 000 | ≥ 10 vạn năm (≈R9) | Liên vùng; chỉ ở pha chí cực, hoặc khi phong ấn rò rỉ giữa hai kỳ triều như Băng Kiếp 1720 ([world-rules §3.4](../../world/world-rules.md)) |

### 2.1. Mạch Triều (tiểu triều cục bộ)
Giữa hai kỳ Hồn Triều lớn, từng mạch của Cốt Mạch ([world-map – Cốt Mạch](../../world/world-map.md)) dâng cục bộ theo nhịp ngắn. Đây là nhịp tự nhiên của mạch, khác với phong ấn rò rỉ như năm 1720 hay 1983 ([world-rules §1.2](../../world/world-rules.md), [timeline](../../world/timeline.md)). Tên gọi "Mạch Triều" để tránh nhầm với cấp "Tiểu triều" của thú triều ở bảng trên.

| Tham số | Giá trị |
|---|---|
| Chu kỳ | Mỗi mạch khoảng 40–60 năm một lần; bốn mạch lệch pha nên trên toàn đại lục khoảng 10–15 năm có một Mạch Triều. Không có Mạch Triều trong HL 1998–2003 (đang trong kỳ Hồn Triều lớn) |
| Thời lượng | 6–12 tháng, có tiền triệu 1 tick (Thiên Cơ Lâu cảnh báo) |
| Phạm vi | Các vùng mạch đi qua (ví dụ Nam Mạch: Mãng Hoang; Đông Mạch: Vân Trạch → Hồn Hải) |
| Hệ quả | Hệ số Hồn Triều ×1,5 trong vùng mạch (như tiền triệu); WE-11 cấp Tiểu/Trung triều và WE-01 bí cảnh Tiểu/Trung tăng tần suất; 1–2 điểm Triều Tinh lộ ra ngoài Cốt Sơn ([WE-02](WE-02-than-binh-co-binh-phat-hien.md)) |
| Triều Tinh | Thuộc người tìm thấy, nhưng được tính vào sản lượng năm của Cốt Mạch: Thập Nhị Hội trừ số đó khỏi phần đấu giá năm ấy, nên tổng lượng ở [divine-weapons §6](../../systems/divine-weapons.md) không đổi |

Mạch Triều là trục nội dung theo thời gian gần cho Tân Ước Kỷ, trong khi Hồn Triều lớn kế tiếp (chí cực ≈ HL 2999) quá xa với một đời nhân vật.

## 3. Diễn biến mặc định
1. **Báo động (1 tick trước):** Thiên Cơ Lâu và Thú Đình (nếu quan hệ ≥ 20) cảnh báo; hồn thú nhỏ di cư bất thường.
2. **Tràn:** mô phỏng phòng thủ theo sức mạnh trận ([sect-development §7.4](../../player-progression/sect-development.md)) của các tông/quân đồn trong vùng. Định luật Hồn Áp áp dụng: đầu đàn Trung triều (≈R7-T1) chỉ bị đội hình ≥ 5 người hoặc hồn sư từ R5-T2 trở lên (UL > 25%) gây sát thương đáng kể; đầu đàn Đại triều (≈R9-T1) cần từ R7-T2 trở lên.
3. **Kết quả:** giữ được → thiệt hại nhẹ; vỡ phòng tuyến → làng bị phá (có thể sinh WE-05 cho Dã Tông/tông nhỏ trong vùng), −30% sản lượng vùng 1 năm.
4. **Sau triều:** xác hồn thú → hồn hoàn tự do số lượng lớn (giá hồn hoàn vùng −30% trong 2 tick). Thú Đình −10 với loài người nếu tàn sát quá mức (> 70% thú triều bị giết thay vì đuổi về; Cốt Ma không tính).

## 4. Người chơi can thiệp
| Hành động | Kết quả |
|---|---|
| Giữ ải/làng | Cống hiến, Quân Công (SEC-03), danh vọng vùng; có thể đáp ứng quan ải **Hồn Danh** ("đánh lui thú triều", [cultivation-realms](../../systems/cultivation-realms.md)) nếu là người chủ chốt của một Trung triều hoặc Đại triều |
| Trấn an thay vì giết (cần Ngự thú, Hồn Ngữ, hoặc danh vọng Thú Đình ≥ 50) | Thú triều rút sớm; Thú Đình +15; ít hồn hoàn hơn |
| Tìm nguyên nhân (đầu đàn nổi giận vì săn trái phép, kích động) | Nhiệm vụ điều tra; diệt nguồn → giảm tần suất vùng ½ trong 1 năm |
| Săn hoàn trong hỗn loạn | Hồn hoàn dễ kiếm; Thú Đình −5 mỗi hoàn ≥ 1 000 năm (trừ Cốt Ma); nếu là "săn đầu đàn" thì −30 |
| Bỏ chạy / không tham gia | Không phạt, trừ tông có nghĩa vụ phòng thủ |

## 5. Nghĩa vụ phòng thủ Bắc Cương
Tông lập ở Bắc Cương hoang dã ([sect-founding §2.2](../../player-progression/sect-founding.md)) **phải gửi ≥ 30% thành viên chiến đấu** khi có thú triều trong vùng LOC-01/LOC-03, theo lệnh điều phối của SEC-03. Vi phạm: SEC-03 −30, Đại Chiêu −20, mất quyền dùng Linh Mạch Bắc Cương sau 2 lần. Đổi lại: được nhận phần chia hồn hoàn sau triều theo đóng góp và, trước Tân Ước, miễn thuế Sắc Phong.

## 6. Hệ quả lên thế giới
- Vùng bị phá: dân tị nạn tới thành lân cận (nhiệm vụ cứu trợ, SEC-07 tăng hoạt động).
- Thú Đình và loài người: quan hệ ±10 tùy cách xử lý.
- Hồn hoàn tràn thị trường; tông giữ ải mạnh lên.
- FAC-03 danh vọng 80 "Bạn Của Rừng": thú triều (trừ thú triều băng từ Bắc Minh và Cốt Ma) không tấn công lãnh địa tông người chơi ([FAC-03](../../factions/FAC-03-mang-hoang-thu-dinh.md)).

## 7. Ví dụ kịch bản
**Canon:** Bắc Cương Băng Kiếp ([EVT-020](../../world/timeline.md)) là Đại triều HL 1720 (do phong ấn rò rỉ, không phải chí cực), dẫn tới việc lập Phá Quân Thương Tông. CH-05 – CH-07: thú triều băng nhỏ do Hồn Triều dâng giữ chân SEC-03 ở Thiết Bích Quan. Xích Vẫn kích động hồn thú ở Thanh Khê ([EVT-114](../../world/timeline.md), [EVT-115](../../world/timeline.md)).
**Động (Hồn Triều kỳ sau, chí cực ≈ HL 2999, tức ≈ 1 000 ± 5 năm sau HL 2001.03, [world-rules §1.2](../../world/world-rules.md)):** Đại triều ở Hồn Hải (LOC-25), đầu đàn là một hải thú 12 vạn năm. Thập Nhị Hội phân công các tông; tông người chơi Thượng Tông được giao giữ một đoạn bờ. Cùng lúc ấy, mười hai người giữ cốt đứng ở rìa Vực Khởi Nguyên để ngân lại Thập Nhị Cộng Minh Trận, lần đầu tiên không còn Diêu Quang. Giữ được bờ thì thú triều không tràn tới Cốt Sơn trước khi vòng ngân trọn. Đây là lúc câu hỏi [CH-10](../../main-story/chapter-10.md) để lại được trả lời: trận này đứng được bao lâu là tùy mười hai bên sau một nghìn năm còn chịu đứng cùng nhau hay không.

## 8. Ràng buộc
- Hồn hoàn từ thú triều vẫn tuân giới hạn hấp thụ ([soul-rings §2](../../systems/soul-rings.md)); không có hồn hoàn "đặc biệt" vượt mức.
- Đầu đàn mọi cấp (từ 10 000 năm tu trở lên) có Hồn Ngữ, trừ Cốt Ma, nên có thể thương lượng; giết đầu đàn ≥ 10 vạn năm: Thú Đình −30 với loài người.
- **Khóa kịch bản:** HL 1998–2001 chỉ có tiểu/trung triều quanh Bắc Cương (bối cảnh CH-05 – CH-07) và cuộc tấn công Thanh Khê ([EVT-114](../../world/timeline.md); hơn 200 hồn thú, quy mô Tiểu triều dù đầu đàn là Xích Vẫn). Không Đại triều nào trước CH-10. Trận Vực Khởi Nguyên ([EVT-128](../../world/timeline.md)) là chiến tranh, không phải WE-11.

## 9. Chống khai thác
Theo [README §8.1](README.md).
- **Cooldown theo vùng:** sau một thú triều, vùng đó không kích hoạt lại trigger "săn làm mật độ giảm > 40%" trong 3 năm thế giới (mật độ hồn thú hồi dần).
- **Trần lợi ích:** mỗi nhân vật nhận tối đa 2 hồn hoàn ≥ 1 000 năm từ chiến lợi phẩm thú triều mỗi năm thế giới, ngoài giới hạn hấp thụ thông thường.
- **Cờ `player_caused`:** thú triều kích hoạt do người chơi săn trái phép: người đó không được chia hồn hoàn sau triều, không nhận Quân Công/danh vọng giữ ải từ đợt đó, và chịu riêng Thú Đình −20.
- **Không kéo cả máy chủ:** trigger "danh vọng chung với Thú Đình < −30" dùng giá trị trung vị của người chơi trong vùng ([README §8.1](README.md)). Một người có danh vọng cá nhân với Thú Đình < −30 chỉ khiến hồn thú truy đuổi quanh vị trí của chính người đó, không sinh thú triều cấp vùng.
