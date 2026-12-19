import { describe, expect, it } from "vitest";
import { CONTACT, PRODUCTS, CATEGORIES, ROASTING_STEPS, BREW } from "@/lib/site-data";

describe("Preserved H&P COFFEE data", () => {
  it("keeps the exact contact details", () => {
    expect(CONTACT).toMatchObject({ phone: "0357702394", zalo: "https://zalo.me/0357702394", email: "haibotay@gmail.com", address: "132/07 Phạm Văn Đồng, Phường Bắc Nha Trang, Tỉnh Khánh Hòa, Việt Nam" });
  });
  it("keeps three official per-kilogram prices in 500g bags", () => {
    expect(PRODUCTS.map(({ name, price, weight }) => ({ name, price, weight }))).toEqual([
      { name: "Robusta Rang Mộc", price: "215.000đ", weight: "500g" },
      { name: "Arabica Thượng Hạng", price: "285.000đ", weight: "500g" },
      { name: "Robusta Honey", price: "235.000đ", weight: "500g" },
    ]);
  });
  it("keeps the four coffee categories", () => {
    expect(CATEGORIES.map(({name}) => name)).toEqual(["ROBUSTA", "ARABICA", "CULI", "COFFEE BLEND"]);
  });
  it("keeps the four roasting steps", () => {
    expect(ROASTING_STEPS.map(({t}) => t)).toEqual(["Chọn hạt", "Rang", "Ủ & làm nguội", "Xay & đóng gói"]);
  });
  it("keeps all three brewing guides", () => {
    expect(BREW.map(({t}) => t)).toEqual(["Pha phin truyền thống", "Cà phê sữa đá", "Pha máy & pour-over"]);
  });
});
