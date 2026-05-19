
export interface Coupon {
  code: string;
  prize: string;
  type: string;
}

// Manually defining a subset of special prizes first, then filling up to 100
const fixedCoupons: Coupon[] = [
  // 5 Premium Coffee Mugs
  { code: "1001", prize: "Premium Coffee Mug", type: "physical" },
  { code: "1002", prize: "Premium Coffee Mug", type: "physical" },
  { code: "1003", prize: "Premium Coffee Mug", type: "physical" },
  { code: "1004", prize: "Premium Coffee Mug", type: "physical" },
  { code: "1005", prize: "Premium Coffee Mug", type: "physical" },
  
  // 4 Eid Special T-Shirts
  { code: "2001", prize: "Eid Special T-Shirt", type: "physical" },
  { code: "2002", prize: "Eid Special T-Shirt", type: "physical" },
  { code: "2003", prize: "Eid Special T-Shirt", type: "physical" },
  { code: "2004", prize: "Eid Special T-Shirt", type: "physical" },

  // 10 Walton 10% Discount
  { code: "3001", prize: "Walton Products-এ ১০% Discount", type: "discount" },
  { code: "3002", prize: "Walton Products-এ ১০% Discount", type: "discount" },
  { code: "3003", prize: "Walton Products-এ ১০% Discount", type: "discount" },
  { code: "3004", prize: "Walton Products-এ ১০% Discount", type: "discount" },
  { code: "3005", prize: "Walton Products-এ ১০% Discount", type: "discount" },
  { code: "3006", prize: "Walton Products-এ ১০% Discount", type: "discount" },
  { code: "3007", prize: "Walton Products-এ ১০% Discount", type: "discount" },
  { code: "3008", prize: "Walton Products-এ ১০% Discount", type: "discount" },
  { code: "3009", prize: "Walton Products-এ ১০% Discount", type: "discount" },
  { code: "3010", prize: "Walton Products-এ ১০% Discount", type: "discount" },

  // 10 Walton 5% Discount
  { code: "4001", prize: "Walton Products-এ ৫% Discount", type: "discount" },
  { code: "4002", prize: "Walton Products-এ ৫% Discount", type: "discount" },
  { code: "4003", prize: "Walton Products-এ ৫% Discount", type: "discount" },
  { code: "4004", prize: "Walton Products-এ ৫% Discount", type: "discount" },
  { code: "4005", prize: "Walton Products-এ ৫% Discount", type: "discount" },
  { code: "4006", prize: "Walton Products-এ ৫% Discount", type: "discount" },
  { code: "4007", prize: "Walton Products-এ ৫% Discount", type: "discount" },
  { code: "4008", prize: "Walton Products-এ ৫% Discount", type: "discount" },
  { code: "4009", prize: "Walton Products-এ ৫% Discount", type: "discount" },
  { code: "4010", prize: "Walton Products-এ ৫% Discount", type: "discount" },

  // 20 x 4% Discount (5001-5020)
  ...Array.from({ length: 20 }, (_, i) => ({
    code: (5001 + i).toString(),
    prize: "৪% Discount",
    type: "discount"
  })),

  // 10 x 3% Discount (6001-6010)
  ...Array.from({ length: 10 }, (_, i) => ({
    code: (6001 + i).toString(),
    prize: "৩% Discount",
    type: "discount"
  })),

  // 5 x Special Surprise (7001-7005)
  ...Array.from({ length: 5 }, (_, i) => ({
    code: (7001 + i).toString(),
    prize: "Special Surprise Discount",
    type: "discount"
  })),

  // 1 x Dhonnoabad (8888)
  { code: "8888", prize: "ধন্যবাদ অফার", type: "other" },
];

// Fill the remaining 35 coupons up to 100 with "Visit Showroom" and unique codes
const generateRest = (): Coupon[] => {
  const rest: Coupon[] = [];
  const startCode = 9001;
  for (let i = 0; i < 35; i++) {
    rest.push({
      code: (startCode + i).toString(),
      prize: "বিশেষ অফার জানতে সরাসরি শোরুমে এসে যোগাযোগ করুন।",
      type: "info"
    });
  }
  return rest;
};

export const COUPON_DATA: Coupon[] = [...fixedCoupons, ...generateRest()];
