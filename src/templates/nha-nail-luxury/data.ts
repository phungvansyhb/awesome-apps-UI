export type NailShapeId =
  | "almond"
  | "squoval"
  | "stiletto"
  | "coffin"
  | "short-round";

export type NailFinishId = "pearl" | "cateye" | "shimmer" | "matte";

export type FrenchTipOptionId = "none" | "gold" | "ivory";

export type NailServiceCategoryId =
  | "tat-ca"
  | "duong-nen"
  | "son-ve"
  | "noi-mong"
  | "spa-tri-lieu";

export interface NailShape {
  id: NailShapeId;
  name: string;
  shortDesc: string;
  handMatch: string;
}

export interface NailFinishMeta {
  id: NailFinishId;
  name: string;
  subtitle: string;
}

export interface NailShade {
  id: string;
  name: string;
  collection: string;
  finish: NailFinishId;
  hex: string;
  secondaryHex: string;
  highlightHex: string;
  description: string;
}

export interface SkinTone {
  id: string;
  name: string;
  baseHex: string;
  shadowHex: string;
  strokeHex: string;
  knuckleHex: string;
}

export interface TryOnPreset {
  shapeId: NailShapeId;
  shapeLabel: string;
  shadeId: string;
  shadeName: string;
  finishId: NailFinishId;
  finishLabel: string;
  hex: string;
  frenchTipId: FrenchTipOptionId;
  frenchTipLabel: string;
}

export interface NailServiceItem {
  id: string;
  name: string;
  category: Exclude<NailServiceCategoryId, "tat-ca">;
  categoryLabel: string;
  durationMinutes: number;
  price: number;
  steps: string[];
  badge?: string;
  description: string;
}

export interface NailAddOn {
  id: string;
  name: string;
  price: number;
  durationMinutes: number;
  description: string;
}

export interface LookbookSet {
  id: string;
  title: string;
  subtitle: string;
  collection: string;
  image: string;
  preset: {
    shapeId: NailShapeId;
    shadeId: string;
    frenchTip: FrenchTipOptionId;
  };
}

export interface CompletedNailWork {
  id: string;
  code: string;
  title: string;
  category: "mat-meo" | "ngoc-trai" | "toi-gian";
  categoryLabel: string;
  price: number;
  durationMinutes: number;
  shapeLabel: string;
  shadeHex: string;
  image: string;
  artistName: string;
  clientQuote: string;
  clientName: string;
  preset: {
    shapeId: NailShapeId;
    shadeId: string;
    frenchTip: FrenchTipOptionId;
  };
  recommendedServiceId: string;
}

export interface SalonTestimonial {
  id: string;
  clientName: string;
  branchName: string;
  serviceSummary: string;
  amountSpent: number;
  rating: string;
  dateLabel: string;
  quote: string;
  workCode: string;
}

export interface SalonBranch {
  id: string;
  name: string;
  district: string;
  address: string;
  hours: string;
  phone: string;
  busySlots: string[];
}

export interface MasterArtist {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experienceYears: number;
  branchId: string;
  rating: number;
  avatar: string;
}

export const NAIL_NAV_ITEMS = [
  { label: "Mẫu đã làm", href: "#san-pham-mau" },
  { label: "Bảng giá", href: "#bang-dich-vu" },
  { label: "Thử màu", href: "#thu-mau" },
  { label: "Đặt lịch", href: "#dat-lich" },
];

export const NAIL_SHAPES: NailShape[] = [
  {
    id: "almond",
    name: "Hạnh nhân",
    shortDesc: "Thuôn gọn mềm mại ở đầu móng, tạo cảm giác thanh thoát.",
    handMatch: "Phù hợp mọi dáng tay, đặc biệt giúp ngón tay thon dài.",
  },
  {
    id: "squoval",
    name: "Vuông bo góc",
    shortDesc: "Cân bằng giữa nét hiện đại của dáng vuông và độ êm của dáng tròn.",
    handMatch: "Lý tưởng cho nền móng vừa, ít gãy khi sinh hoạt hàng ngày.",
  },
  {
    id: "stiletto",
    name: "Nhọn nhẹ",
    shortDesc: "Đỉnh móng vót thanh lịch, tôn vẻ sắc sảo cho thiết kế dạ tiệc.",
    handMatch: "Hợp tay nhỏ nhắn hoặc khi kết hợp nối móng gel lụa.",
  },
  {
    id: "coffin",
    name: "Coffin",
    shortDesc: "Hai cạnh thuôn thẳng với đầu cắt ngang kiêu kỳ chuẩn editorial.",
    handMatch: "Tôn bật các gam mắt mèo chiều sâu và vẽ French mảnh.",
  },
  {
    id: "short-round",
    name: "Tròn ngắn tự nhiên",
    shortDesc: "Ôm sát đầu ngón gọn gàng, tối giản theo tinh thần Quiet Luxury.",
    handMatch: "Hoàn hảo cho người chơi nhạc cụ, đánh máy hoặc ưa sạch sẽ.",
  },
];

export const NAIL_FINISHES: Record<NailFinishId, NailFinishMeta> = {
  pearl: {
    id: "pearl",
    name: "Ngọc trai ánh lụa",
    subtitle: "Ánh xà cừ mịn trong suốt, bắt sáng dịu dưới nắng tự nhiên",
  },
  cateye: {
    id: "cateye",
    name: "Mắt mèo từ tính",
    subtitle: "Dải từ trường 3D chuyển sắc đa chiều khi xoay nhẹ cổ tay",
  },
  shimmer: {
    id: "shimmer",
    name: "Nhũ vàng kim sa",
    subtitle: "Hạt nhũ khoáng siêu mịn phản chiếu sắc vàng champagne ấm",
  },
  matte: {
    id: "matte",
    name: "Sơn lì nhung mịn",
    subtitle: "Bề mặt phủ lì mịn tựa lụa nhung, tôn chiều sâu sắc tố sơn",
  },
};

export const NAIL_SHADES: NailShade[] = [
  {
    id: "ngoc-trai-suong-mai",
    name: "Ngọc Trai Sương Mai",
    collection: "BST Ánh Sớm",
    finish: "pearl",
    hex: "#F4ECE4",
    secondaryHex: "#E7D5C8",
    highlightHex: "#FFFFFF",
    description: "Tông trắng ngà phủ lớp bột ngọc trai Nhật mỏng nhẹ tựa sương mai.",
  },
  {
    id: "hong-thach-anh-sua",
    name: "Hồng Thạch Ánh Sữa",
    collection: "BST Ánh Sớm",
    finish: "pearl",
    hex: "#E8C7C4",
    secondaryHex: "#D5A7A3",
    highlightHex: "#FFF4F2",
    description: "Sắc hồng phấn trong trẻo nâng tông da tay tự nhiên, dịu mắt.",
  },
  {
    id: "mat-meo-ho-phach",
    name: "Mắt Mèo Hổ Phách",
    collection: "BST Thu – Đông",
    finish: "cateye",
    hex: "#7F5330",
    secondaryHex: "#C79758",
    highlightHex: "#FBE6B8",
    description: "Nền nâu hổ phách trầm ấm cùng dải sáng từ tính vàng mật ong.",
  },
  {
    id: "mat-meo-reu-tram",
    name: "Mắt Mèo Rêu Trầm",
    collection: "BST Thu – Đông",
    finish: "cateye",
    hex: "#39483B",
    secondaryHex: "#879E82",
    highlightHex: "#DDEBD6",
    description: "Sắc xanh rêu cổ điển ẩn ánh kim lục bảo sang trọng và khác biệt.",
  },
  {
    id: "kim-sa-vang-champagne",
    name: "Kim Sa Vàng Champagne",
    collection: "BST Tiệc Tối",
    finish: "shimmer",
    hex: "#D5B582",
    secondaryHex: "#9F7A42",
    highlightHex: "#FFF5DB",
    description: "Nhũ khoáng vàng sâm-panh tán nhuyễn lấp lánh tinh tế dưới ánh nến.",
  },
  {
    id: "ruou-man-nhung-li",
    name: "Rượu Mận Nhung Lì",
    collection: "BST Thu – Đông",
    finish: "matte",
    hex: "#58222C",
    secondaryHex: "#3C151D",
    highlightHex: "#8F4A56",
    description: "Đỏ rượu vang chín sẫm kết hợp lớp phủ lì nhung đầy khí chất.",
  },
  {
    id: "nau-espresso-sua",
    name: "Nâu Espresso Sữa",
    collection: "BST Quiet Luxury",
    finish: "matte",
    hex: "#6B4F41",
    secondaryHex: "#49342A",
    highlightHex: "#9E7E6E",
    description: "Nâu cà phê pha kem sữa mượt mà, hài hòa với trang sức vàng.",
  },
  {
    id: "trang-su-phap",
    name: "Trắng Sứ Pháp",
    collection: "BST Quiet Luxury",
    finish: "shimmer",
    hex: "#F2EDE6",
    secondaryHex: "#D8CFC2",
    highlightHex: "#FFFFFF",
    description: "Trắng gốm sứ thanh khiết ánh nhũ mịn siêu nhỏ đầy trang nhã.",
  },
];

export const FRENCH_TIP_OPTIONS: {
  id: FrenchTipOptionId;
  label: string;
  hex: string;
}[] = [
  { id: "none", label: "Tắt", hex: "transparent" },
  { id: "gold", label: "Vàng kim 24K", hex: "#C89D54" },
  { id: "ivory", label: "Trắng ngà sữa", hex: "#FAF6EF" },
];

export const SKIN_TONES: SkinTone[] = [
  {
    id: "fair-rose",
    name: "Sáng hồng",
    baseHex: "#F3D3C1",
    shadowHex: "#DEC0AE",
    strokeHex: "#CCA693",
    knuckleHex: "#E3B8A4",
  },
  {
    id: "neutral-warm",
    name: "Trung tính",
    baseHex: "#E3BA9D",
    shadowHex: "#CDA082",
    strokeHex: "#B5896B",
    knuckleHex: "#D3A485",
  },
  {
    id: "amber-bronze",
    name: "Ngăm ấm",
    baseHex: "#BE8C6B",
    shadowHex: "#A47253",
    strokeHex: "#8B5E42",
    knuckleHex: "#AD7B5B",
  },
];

export const SERVICE_CATEGORIES: {
  id: NailServiceCategoryId;
  label: string;
}[] = [
  { id: "tat-ca", label: "Tất cả dịch vụ" },
  { id: "duong-nen", label: "Dưỡng nền & Cắt da" },
  { id: "son-ve", label: "Sơn Gel & Nghệ thuật" },
  { id: "noi-mong", label: "Nối móng & Phục hồi" },
  { id: "spa-tri-lieu", label: "Spa Dưỡng Tay Chân" },
];

export const NAIL_SERVICES: NailServiceItem[] = [
  {
    id: "russian-manicure",
    name: "Chăm sóc nền Nga (Russian Dry Manicure)",
    category: "duong-nen",
    categoryLabel: "Dưỡng nền & Cắt da",
    durationMinutes: 45,
    price: 290000,
    badge: "Nền tảng chuẩn Nhật",
    description:
      "Làm sạch biểu bì bằng đầu mài kim cương siêu mịn không ngâm nước, giúp sát chân sơn và giữ form tới 4 tuần.",
    steps: [
      "Khử khuẩn tay bằng tinh dầu tràm trà hữu cơ",
      "Đẩy nhẹ & làm sạch da chết bằng đầu mài vi hạt",
      "Tạo form móng chuẩn theo tỷ lệ bàn tay",
      "Khóa ẩm biểu bì với serum hoa trà Nhật Bản",
    ],
  },
  {
    id: "duong-cung-mong-biab",
    name: "Phủ cứng móng Keratin & BIAB phục hồi",
    category: "duong-nen",
    categoryLabel: "Dưỡng nền & Cắt da",
    durationMinutes: 50,
    price: 380000,
    description:
      "Tăng độ dày tự nhiên cho móng mỏng yếu, dễ gãy bằng lớp gel sinh học không HEMA giàu dưỡng chất.",
    steps: [
      "Làm sạch bề mặt móng nhẹ dịu không bào mòn",
      "Cân bằng pH & phủ lớp lót Keratin tái tạo",
      "Đắp cấu trúc BIAB tạo độ cong C-curve tự nhiên",
      "Ủ đèn LED ánh sáng lạnh bảo vệ da tay",
    ],
  },
  {
    id: "son-gel-nhat-hema-free",
    name: "Sơn Gel Nhật cao cấp không HEMA",
    category: "son-ve",
    categoryLabel: "Sơn Gel & Nghệ thuật",
    durationMinutes: 60,
    price: 420000,
    badge: "Được chọn nhiều nhất",
    description:
      "Sơn gel tinh khiết nhập khẩu từ Tokyo với bảng màu Quiet Luxury bền bóng suốt 28 ngày, an toàn cho mẹ bầu.",
    steps: [
      "Chuẩn bị bề mặt & tạo dáng móng theo yêu cầu",
      "Phủ 01 lớp Base khóa bám sinh học không axit",
      "Sơn 02 lớp màu sắc chuẩn mịn đều sát chân móng",
      "Khóa bóng kính cường lực chống trầy xước",
    ],
  },
  {
    id: "son-mat-meo-ngoc-trai",
    name: "Nghệ thuật Mắt Mèo 3D & Ngọc Trai Ánh Lụa",
    category: "son-ve",
    categoryLabel: "Sơn Gel & Nghệ thuật",
    durationMinutes: 75,
    price: 590000,
    badge: "Đặc trưng của Nhã",
    description:
      "Hiệu ứng nam châm 3D đa chiều hoặc tráng gương bột ngọc trai Nhật Bản tạo chiều sâu lấp lánh tinh tế.",
    steps: [
      "Sơn nền thạch hoặc trầm sâu định hình chiều ánh sáng",
      "Tạo dải sáng từ tính thủ công từng ngón bằng nam châm đôi",
      "Chà bột ngọc trai siêu mịn hoặc phủ hiệu ứng sương mờ",
      "Phủ lớp Top Coat thủy tinh giữ ánh sắc lâu bền",
    ],
  },
  {
    id: "ve-nghe-thuat-bespoke",
    name: "Thiết kế Bespoke Tối Giản (10 ngón)",
    category: "son-ve",
    categoryLabel: "Sơn Gel & Nghệ thuật",
    durationMinutes: 90,
    price: 780000,
    description:
      "Phác họa họa tiết đá vân mây, nhũ vàng lá 24K hoặc đường viền mảnh nghệ thuật riêng theo phong cách trang phục.",
    steps: [
      "Tư vấn phối màu & bố cục 1:1 cùng Master Artist",
      "Dựng nền màu chuyển sắc hoặc nền thạch trong suốt",
      "Vẽ tay chi tiết bằng cọ lông chồn siêu mảnh & dát vàng",
      "Bọc khóa lớp hoàn thiện mượt tay không cộm",
    ],
  },
  {
    id: "noi-mong-gel-x-lua",
    name: "Nối móng Gel-X Lụa Siêu Nhẹ",
    category: "noi-mong",
    categoryLabel: "Nối móng & Phục hồi",
    durationMinutes: 90,
    price: 750000,
    badge: "Không mùi · Nhẹ như thật",
    description:
      "Nối dài tạo dáng Hạnh nhân, Coffin hoặc Vuông bo góc bằng khuôn gel mềm toàn phần, không giũa làm mỏng móng thật.",
    steps: [
      "Đo chuẩn size 10 đầu móng vừa khít từng ngón",
      "Gắn tip Gel-X bằng keo gel thực vật không sinh nhiệt",
      "Chỉnh dáng thanh mảnh tự nhiên không lộ gờ nối",
      "Hoàn thiện bề mặt sẵn sàng cho mọi mẫu sơn",
    ],
  },
  {
    id: "thao-gel-phuc-hoi",
    name: "Tháo Gel êm dịu & Tái tạo móng hư tổn",
    category: "noi-mong",
    categoryLabel: "Nối móng & Phục hồi",
    durationMinutes: 40,
    price: 250000,
    description:
      "Ủ tháo sơn bằng tinh chất dưỡng ẩm không acetone gắt, kết hợp đắp tinh dầu phục hồi móng sau thời gian dài làm nail.",
    steps: [
      "Mài phá nhẹ lớp phủ bóng phía trên",
      "Ủ bông bọc tinh dầu bơ & hoa oải hương trong 12 phút",
      "Gạt bỏ lớp sơn cũ nhẹ nhàng không cạy xước bề mặt",
      "Đánh bóng sinh học & thoa serum dưỡng protein móng",
    ],
  },
  {
    id: "spa-chan-hoa-tra",
    name: "Liệu trình Spa Tay & Chân Hoa Trà Nhật Bản",
    category: "spa-tri-lieu",
    categoryLabel: "Spa Dưỡng Tay Chân",
    durationMinutes: 60,
    price: 540000,
    badge: "Thư giãn chuyên sâu",
    description:
      "Tẩy tế bào chết muối biển hồng Himalaya, massage huyệt đạo cổ tay – bắp chân và ủ sáp nến hoa trà ấm mịn.",
    steps: [
      "Ngâm chân muối thảo mộc ấm pha tinh dầu cam bergamot",
      "Tẩy da chết đường nâu hữu cơ & dầu hạnh nhân",
      "Massage đá nóng thư giãn huyệt đạo lòng bàn tay/chân",
      "Ủ mặt nạ kem hoa trà cấp ẩm sâu suốt 48 giờ",
    ],
  },
];

export const NAIL_ADD_ONS: NailAddOn[] = [
  {
    id: "addon-remove-gel",
    name: "Tháo sơn gel nhẹ dịu",
    price: 90000,
    durationMinutes: 15,
    description: "Ủ tháo sơn gel cũ không làm khô rát hay xước mặt móng.",
  },
  {
    id: "addon-gold-leaf",
    name: "Đính vàng lá 24K (2 ngón)",
    price: 120000,
    durationMinutes: 15,
    description: "Điểm xuyết vàng lá mỏng sang trọng trên hai ngón nhấn.",
  },
  {
    id: "addon-micro-french",
    name: "Vẽ French Tip siêu mảnh",
    price: 150000,
    durationMinutes: 20,
    description: "Viền đầu móng đường mảnh 0.8mm chuẩn xác bằng cọ Nhật.",
  },
  {
    id: "addon-parafin",
    name: "Ủ sáp Parafin hoa trà",
    price: 180000,
    durationMinutes: 20,
    description: "Làm mềm tức thì vùng da tay khô và khớp ngón tay.",
  },
];

export const LOOKBOOK_SETS: LookbookSet[] = [
  {
    id: "lookbook-amber-cateye",
    title: "Hổ Phách Ánh Nến",
    subtitle:
      "Dải sáng mắt mèo 3D chuyển sắc trên dáng móng Hạnh nhân thuôn dài, kết hợp viền vàng kim 24K tối giản.",
    collection: "BST Thu – Đông",
    image: "/images/nha-nail-luxury/lookbook-cateye.webp",
    preset: {
      shapeId: "almond",
      shadeId: "mat-meo-ho-phach",
      frenchTip: "gold",
    },
  },
  {
    id: "lookbook-morning-pearl",
    title: "Sương Mai Ngọc Trai",
    subtitle:
      "Hiệu ứng xà cừ ánh lụa trên sắc trắng ngà sương mai, ôm gọn đầu ngón vuông bo góc đầy trang nhã.",
    collection: "BST Ánh Sớm",
    image: "/images/nha-nail-luxury/lookbook-pearl.webp",
    preset: {
      shapeId: "squoval",
      shadeId: "ngoc-trai-suong-mai",
      frenchTip: "ivory",
    },
  },
  {
    id: "lookbook-camellia-ritual",
    title: "Hồng Thạch & Nghi Thức Hoa Trà",
    subtitle:
      "Móng tròn ngắn tự nhiên phủ hồng thạch ánh sữa thanh khiết, dành cho buổi chiều thư giãn tĩnh tại.",
    collection: "BST Quiet Luxury",
    image: "/images/nha-nail-luxury/spa-ritual.webp",
    preset: {
      shapeId: "short-round",
      shadeId: "hong-thach-anh-sua",
      frenchTip: "none",
    },
  },
];

export const WORK_CATEGORIES: {
  id: "tat-ca" | CompletedNailWork["category"];
  label: string;
}[] = [
  { id: "tat-ca", label: "Tất cả mẫu (05)" },
  { id: "mat-meo", label: "Mắt mèo 3D" },
  { id: "ngoc-trai", label: "Ngọc trai & Sơn thạch" },
  { id: "toi-gian", label: "Tối giản & French 24K" },
];

export const COMPLETED_NAIL_WORKS: CompletedNailWork[] = [
  {
    id: "work-01",
    code: "#NHA-01",
    title: "Mắt Mèo Hổ Phách & Viền Vàng 24K",
    category: "mat-meo",
    categoryLabel: "Mắt mèo 3D",
    price: 740000,
    durationMinutes: 85,
    shapeLabel: "Hạnh nhân",
    shadeHex: "#7F5330",
    image: "/images/nha-nail-luxury/lookbook-cateye.webp",
    artistName: "Nguyễn Minh Anh",
    clientQuote:
      "Dải ánh sáng nam châm bắt nắng rất sâu, giữ form 4 tuần không bong chân móng.",
    clientName: "Chị Minh Thư · Thảo Điền",
    preset: {
      shapeId: "almond",
      shadeId: "mat-meo-ho-phach",
      frenchTip: "gold",
    },
    recommendedServiceId: "son-mat-meo-ngoc-trai",
  },
  {
    id: "work-02",
    code: "#NHA-02",
    title: "Ngọc Trai Sương Mai & Đầu Ngà Sữa",
    category: "ngoc-trai",
    categoryLabel: "Ngọc trai ánh lụa",
    price: 680000,
    durationMinutes: 75,
    shapeLabel: "Vuông bo góc",
    shadeHex: "#F4ECE4",
    image: "/images/nha-nail-luxury/lookbook-pearl.webp",
    artistName: "Trần Thảo Vy",
    clientQuote:
      "Làm bộ cô dâu nhẹ nhàng, lên tay sáng hẳn và biểu bì cắt kiểu Nga cực sạch.",
    clientName: "Chị Khánh Ngọc · Quận 1",
    preset: {
      shapeId: "squoval",
      shadeId: "ngoc-trai-suong-mai",
      frenchTip: "ivory",
    },
    recommendedServiceId: "son-mat-meo-ngoc-trai",
  },
  {
    id: "work-03",
    code: "#NHA-03",
    title: "Hồng Thạch Ánh Sữa Tự Nhiên",
    category: "ngoc-trai",
    categoryLabel: "Sơn thạch Nhật",
    price: 520000,
    durationMinutes: 60,
    shapeLabel: "Tròn ngắn",
    shadeHex: "#E8C7C4",
    image: "/images/nha-nail-luxury/hero-manicure.webp",
    artistName: "Nguyễn Minh Anh",
    clientQuote:
      "Màu thạch trong trẻo, sơn không mùi HEMA nên rất yên tâm suốt thai kỳ.",
    clientName: "Chị Bảo Châu · Tây Hồ",
    preset: {
      shapeId: "short-round",
      shadeId: "hong-thach-anh-sua",
      frenchTip: "none",
    },
    recommendedServiceId: "son-gel-nhat-hema-free",
  },
  {
    id: "work-04",
    code: "#NHA-04",
    title: "Trắng Sứ Pháp & French Siêu Mảnh",
    category: "toi-gian",
    categoryLabel: "Tối giản & French",
    price: 640000,
    durationMinutes: 75,
    shapeLabel: "Coffin",
    shadeHex: "#F2EDE6",
    image: "/images/nha-nail-luxury/spa-ritual.webp",
    artistName: "Lê Khánh Linh",
    clientQuote:
      "Đường French vẽ tay mảnh đều tăm tắp, kết hợp ủ sáp hoa trà da tay mềm mịn.",
    clientName: "Chị Thanh Hà · Quận 1",
    preset: {
      shapeId: "coffin",
      shadeId: "trang-su-phap",
      frenchTip: "gold",
    },
    recommendedServiceId: "ve-nghe-thuat-bespoke",
  },
  {
    id: "work-05",
    code: "#NHA-05",
    title: "Rêu Trầm Nam Châm & Nối Gel-X",
    category: "mat-meo",
    categoryLabel: "Mắt mèo & Gel-X",
    price: 920000,
    durationMinutes: 105,
    shapeLabel: "Nhọn nhẹ",
    shadeHex: "#39483B",
    image: "/images/nha-nail-luxury/atelier-interior.webp",
    artistName: "Trần Thảo Vy",
    clientQuote:
      "Nối Gel-X nhẹ như móng thật, tháo ra sau 1 tháng nền móng vẫn dày khỏe.",
    clientName: "Chị Gia Hân · Thảo Điền",
    preset: {
      shapeId: "stiletto",
      shadeId: "mat-meo-reu-tram",
      frenchTip: "none",
    },
    recommendedServiceId: "noi-mong-gel-x-lua",
  },
];

export const SALON_TESTIMONIALS: SalonTestimonial[] = [
  {
    id: "review-01",
    clientName: "Nguyễn Minh Thư",
    branchName: "Nhã Thảo Điền · TP. Thủ Đức",
    serviceSummary: "Nền Nga + Mắt Mèo Hổ Phách 3D",
    amountSpent: 880000,
    rating: "5.0★",
    dateLabel: "Đã hoàn thành · 18/11/2026",
    quote:
      "Bảng giá niêm yết rõ từng bước trước khi làm, không phát sinh. Bộ mắt mèo #NHA-01 giữ bóng gần 4 tuần vẫn sát chân móng.",
    workCode: "#NHA-01",
  },
  {
    id: "review-02",
    clientName: "Trần Khánh Ngọc",
    branchName: "Nhã Đồng Khởi · Quận 1",
    serviceSummary: "Sơn Gel Nhật + Ngọc Trai + French Ngà",
    amountSpent: 680000,
    rating: "5.0★",
    dateLabel: "Đã hoàn thành · 22/11/2026",
    quote:
      "Không gian yên tĩnh đúng nghĩa, mở túi kềm hấp Autoclave niêm phong ngay trước mặt. Thử màu trên web sao ra tiệm lên tay chuẩn y vậy.",
    workCode: "#NHA-02",
  },
  {
    id: "review-03",
    clientName: "Phạm Bảo Châu",
    branchName: "Nhã Tây Hồ · Hà Nội",
    serviceSummary: "Sơn Gel Không HEMA + Spa Hoa Trà",
    amountSpent: 960000,
    rating: "5.0★",
    dateLabel: "Đã hoàn thành · 26/11/2026",
    quote:
      "Mình đặt khung 15:00 qua web có sẵn mã hẹn và chọn đúng Master Artist. Trà hoa cúc ấm và liệu trình ủ sáp tay chân rất đáng tiền.",
    workCode: "#NHA-03",
  },
];

export const SALON_BRANCHES: SalonBranch[] = [
  {
    id: "thao-dien",
    name: "Nhã Thảo Điền",
    district: "Thảo Điền · TP. Thủ Đức",
    address: "18 Xuân Thủy, P. Thảo Điền, TP. Thủ Đức, TP. HCM",
    hours: "09:30 – 21:00 mỗi ngày",
    phone: "028 3898 6168",
    busySlots: ["15:00"],
  },
  {
    id: "dong-khoi",
    name: "Nhã Đồng Khởi",
    district: "Đồng Khởi · Quận 1",
    address: "Lầu 2, 64 Đồng Khởi, P. Bến Nghé, Quận 1, TP. HCM",
    hours: "09:30 – 21:00 mỗi ngày",
    phone: "028 3822 9398",
    busySlots: ["18:00"],
  },
  {
    id: "tay-ho",
    name: "Nhã Tây Hồ",
    district: "Tây Hồ · Hà Nội",
    address: "29 Đặng Thai Mai, P. Quảng An, Q. Tây Hồ, Hà Nội",
    hours: "09:30 – 21:00 mỗi ngày",
    phone: "024 3718 5528",
    busySlots: ["13:30"],
  },
];

export const MASTER_ARTISTS: MasterArtist[] = [
  {
    id: "minh-anh",
    name: "Nguyễn Minh Anh",
    role: "Creative Nail Director",
    specialty: "Mắt mèo 3D · Sơn thạch Nhật · Dáng Hạnh nhân",
    experienceYears: 8,
    branchId: "thao-dien",
    rating: 4.98,
    avatar: "/images/nha-nail-luxury/artist-1.webp",
  },
  {
    id: "thao-vy",
    name: "Trần Thảo Vy",
    role: "Senior Cuticle & Gel-X Master",
    specialty: "Russian Manicure · Nối Gel-X · French siêu mảnh",
    experienceYears: 6,
    branchId: "dong-khoi",
    rating: 4.96,
    avatar: "/images/nha-nail-luxury/artist-2.webp",
  },
  {
    id: "khanh-linh",
    name: "Lê Khánh Linh",
    role: "Bespoke Art & Spa Specialist",
    specialty: "Vẽ đá vân mây · Dát vàng 24K · Spa Hoa Trà",
    experienceYears: 7,
    branchId: "tay-ho",
    rating: 4.97,
    avatar: "/images/nha-nail-luxury/artist-3.webp",
  },
];

export const TIME_SLOTS: string[] = [
  "09:30",
  "11:00",
  "13:30",
  "15:00",
  "16:30",
  "18:00",
  "19:30",
];

export const HYGIENE_STANDARDS = [
  {
    step: "01",
    title: "Ngâm dung dịch sát khuẩn chuyên dụng",
    desc: "Toàn bộ kềm và đầu mài kim cương được làm sạch siêu âm và ngâm dung dịch y khoa ngay sau mỗi lượt khách.",
  },
  {
    step: "02",
    title: "Hấp tiệt trùng nhiệt cao Autoclave",
    desc: "Khử trùng ở 134°C trong lò hấp áp suất chuẩn phòng khám, đóng gói riêng biệt từng bộ dụng cụ có tem chỉ thị.",
  },
  {
    step: "03",
    title: "Tủ tia UV & Sơn Gel Nhật không HEMA",
    desc: "Bảo quản dụng cụ trong tủ UV vô trùng trước khi mở niêm phong trực tiếp trước mặt khách, cam kết 100% sơn thuần chay.",
  },
];

function parseSlotToMinutes(slotTime: string): number | null {
  const parts = slotTime.split(":");
  if (parts.length !== 2) return null;
  const hours = Number(parts[0]);
  const mins = Number(parts[1]);
  if (
    !Number.isFinite(hours) ||
    !Number.isFinite(mins) ||
    hours < 0 ||
    hours > 23 ||
    mins < 0 ||
    mins > 59
  ) {
    return null;
  }
  return hours * 60 + mins;
}

export function computeDurationLabel(minutes: number): string {
  const safeMinutes = Math.max(0, Math.round(minutes));
  const hours = Math.floor(safeMinutes / 60);
  const remain = safeMinutes % 60;
  if (hours === 0) return `${remain} phút`;
  if (remain === 0) return `${hours} giờ`;
  return `${hours} giờ ${remain} phút`;
}

export function computeEndTimeLabel(
  slotTime: string,
  durationMinutes: number
): string {
  const startMinutes = parseSlotToMinutes(slotTime);
  if (startMinutes === null) return slotTime;
  const endMinutes = startMinutes + Math.max(0, Math.round(durationMinutes));
  const hours = Math.floor(endMinutes / 60) % 24;
  const mins = endMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

export function isSlotViable(
  slotTime: string,
  durationMinutes: number,
  closingHour = 21
): boolean {
  const startMinutes = parseSlotToMinutes(slotTime);
  if (startMinutes === null) return false;
  const endMinutes = startMinutes + Math.max(0, Math.round(durationMinutes));
  return endMinutes <= closingHour * 60;
}
