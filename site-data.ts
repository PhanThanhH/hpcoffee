import robusta from "@/assets/robusta.jpg";
import arabica from "@/assets/arabica.jpg";
import culi from "@/assets/culi.jpg";
import blend from "@/assets/blend.jpg";

export const CONTACT = {
  phone: "0357702394",
  phoneDisplay: "0357 702 394",
  zalo: "https://zalo.me/0357702394",
  email: "haibotay@gmail.com",
  address: "132/07 Phạm Văn Đồng, Phường Bắc Nha Trang, Tỉnh Khánh Hòa, Việt Nam",
};

export const NAV = [
  { to: "/", label: "Trang chủ" },
  { to: "/gioi-thieu", label: "Giới thiệu" },
  { to: "/san-pham", label: "Sản phẩm" },
  { to: "/kien-thuc", label: "Kiến thức cà phê" },
  { to: "/lien-he", label: "Liên hệ" },
] as const;

export const CATEGORIES = [
  { name: "ROBUSTA", desc: "Đậm đà, đắng mạnh, hậu vị sâu – linh hồn của ly cà phê Việt.", img: robusta },
  { name: "ARABICA", desc: "Hương thơm thanh, chua nhẹ tinh tế, cân bằng.", img: arabica },
  { name: "CULI", desc: "Hạt tròn đặc biệt, vị đậm và hương thơm nồng.", img: culi },
  { name: "COFFEE BLEND", desc: "Phối trộn hài hòa nhiều loại hạt cho hương vị trọn vẹn.", img: blend },
];

export const BREW = [
  { t: "Pha phin truyền thống", d: "20–25g cà phê, ủ với một ít nước sôi khoảng 30 giây, sau đó rót thêm nước và chờ cà phê nhỏ giọt 4–5 phút." },
  { t: "Cà phê sữa đá", d: "Pha phin đậm, khuấy đều với sữa đặc rồi thêm đá. Robusta và Culi cho vị đậm, béo rõ nét." },
  { t: "Pha máy & pour-over", d: "Arabica xay mịn vừa, nước khoảng 90–96°C giúp giữ hương thơm thanh và vị chua nhẹ." },
];

export const ROASTING_STEPS = [
  { n: "01", t: "Chọn hạt", d: "Lựa chọn hạt cà phê nhân đều, chắc, loại bỏ hạt lỗi." },
  { n: "02", t: "Rang", d: "Rang ở nhiệt độ phù hợp từng loại hạt để giữ hương vị đặc trưng." },
  { n: "03", t: "Ủ & làm nguội", d: "Để hạt nghỉ giúp hương thơm ổn định và tròn vị." },
  { n: "04", t: "Xay & đóng gói", d: "Xay theo yêu cầu và đóng gói kín để giữ độ tươi." },
];

export const PRODUCTS = [
  { name: "Robusta Rang Mộc", weight: "500g", price: "215.000đ", desc: "Rang mộc vừa, vị đậm, hợp pha phin và cà phê sữa.", img: robusta, tag: "Đậm đà" },
  { name: "Arabica Thượng Hạng", weight: "500g", price: "285.000đ", desc: "Hương thơm thanh, chua nhẹ, phù hợp pha máy và pour-over.", img: arabica, tag: "Thanh tao" },
  { name: "Robusta Honey", weight: "500g", price: "235.000đ", desc: "Robusta sơ chế honey, vị ngọt hậu, đậm đà và tròn vị.", img: blend, tag: "Ngọt hậu" },
];
