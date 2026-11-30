"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  Check,
  Clock,
  Copy,
  Hand,
  MapPin,
  Menu,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  UserCheck,
  X,
} from "lucide-react";
import { SafeImage } from "@/components/ui/SafeImage";
import { formatVnd, withBasePath } from "@/lib/paths";
import {
  computeDurationLabel,
  computeEndTimeLabel,
  FRENCH_TIP_OPTIONS,
  HYGIENE_STANDARDS,
  isSlotViable,
  LOOKBOOK_SETS,
  MASTER_ARTISTS,
  NAIL_ADD_ONS,
  NAIL_FINISHES,
  NAIL_NAV_ITEMS,
  NAIL_SERVICES,
  NAIL_SHADES,
  NAIL_SHAPES,
  SALON_BRANCHES,
  SERVICE_CATEGORIES,
  SKIN_TONES,
  TIME_SLOTS,
  type FrenchTipOptionId,
  type NailServiceCategoryId,
  type NailShade,
  type NailShapeId,
  type SkinTone,
  type TryOnPreset,
} from "./data";

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FingerSpec {
  id: string;
  label: string;
  cx: number;
  cy: number;
  width: number;
  height: number;
  rotate: number;
  fingerPath: string;
  knuckleY: number;
}

const FINGER_SPECS: FingerSpec[] = [
  {
    id: "thumb",
    label: "Ngón cái",
    cx: 86,
    cy: 238,
    width: 30,
    height: 44,
    rotate: -28,
    fingerPath:
      "M116 332 C98 308 70 278 65 246 C62 225 78 210 96 218 C115 227 132 266 146 300 Z",
    knuckleY: 274,
  },
  {
    id: "index",
    label: "Ngón trỏ",
    cx: 152,
    cy: 118,
    width: 26,
    height: 44,
    rotate: -6,
    fingerPath:
      "M136 276 L133 136 C133 108 143 96 155 96 C167 96 174 110 175 138 L178 268 Z",
    knuckleY: 186,
  },
  {
    id: "middle",
    label: "Ngón giữa",
    cx: 210,
    cy: 94,
    width: 28,
    height: 48,
    rotate: 0,
    fingerPath:
      "M190 264 L190 112 C190 82 200 70 210 70 C220 70 230 82 230 112 L230 264 Z",
    knuckleY: 168,
  },
  {
    id: "ring",
    label: "Ngón áp út",
    cx: 268,
    cy: 118,
    width: 26,
    height: 44,
    rotate: 6,
    fingerPath:
      "M244 268 L248 136 C249 108 258 96 270 96 C281 96 289 110 288 138 L283 276 Z",
    knuckleY: 186,
  },
  {
    id: "pinky",
    label: "Ngón út",
    cx: 322,
    cy: 162,
    width: 22,
    height: 38,
    rotate: 13,
    fingerPath:
      "M294 286 L304 176 C306 150 315 140 325 140 C335 140 342 152 339 178 L328 298 Z",
    knuckleY: 222,
  },
];

function buildNailPaths(
  shape: NailShapeId,
  width: number,
  height: number
): { bodyPath: string; tipPath: string; glossPath: string } {
  const hw = width / 2;
  const baseHalf = hw * 0.88;
  const bottomY = height * 0.48;
  const tipExtend =
    shape === "short-round"
      ? height * 0.34
      : shape === "squoval"
        ? height * 0.48
        : shape === "almond"
          ? height * 0.56
          : shape === "coffin"
            ? height * 0.58
            : height * 0.64;

  const topY = -tipExtend;

  if (shape === "almond") {
    const bodyPath = `
      M ${-baseHalf} ${bottomY * 0.45}
      C ${-hw} ${bottomY * 0.05}, ${-hw * 0.96} ${-height * 0.16}, ${-hw * 0.55} ${topY * 0.72}
      Q 0 ${topY * 1.12} ${hw * 0.55} ${topY * 0.72}
      C ${hw * 0.96} ${-height * 0.16}, ${hw} ${bottomY * 0.05}, ${baseHalf} ${bottomY * 0.45}
      Q ${baseHalf * 0.55} ${bottomY} 0 ${bottomY}
      Q ${-baseHalf * 0.55} ${bottomY} ${-baseHalf} ${bottomY * 0.45}
      Z
    `;
    const tipPath = `
      M ${-hw * 0.72} ${topY * 0.42}
      Q 0 ${topY * 0.64} ${hw * 0.72} ${topY * 0.42}
      L ${hw * 0.55} ${topY * 0.72}
      Q 0 ${topY * 1.12} ${-hw * 0.55} ${topY * 0.72}
      Z
    `;
    const glossPath = `M ${-hw * 0.42} ${bottomY * 0.2} C ${-hw * 0.46} ${-height * 0.15}, ${-hw * 0.25} ${topY * 0.65}, ${-hw * 0.08} ${topY * 0.78}`;
    return { bodyPath, tipPath, glossPath };
  }

  if (shape === "squoval") {
    const cornerY = topY + 4;
    const bodyPath = `
      M ${-baseHalf} ${bottomY * 0.45}
      C ${-hw} 0, ${-hw} ${-height * 0.25}, ${-hw * 0.94} ${cornerY}
      Q ${-hw * 0.9} ${topY} ${-hw * 0.52} ${topY}
      L ${hw * 0.52} ${topY}
      Q ${hw * 0.9} ${topY} ${hw * 0.94} ${cornerY}
      C ${hw} ${-height * 0.25}, ${hw} 0, ${baseHalf} ${bottomY * 0.45}
      Q ${baseHalf * 0.55} ${bottomY} 0 ${bottomY}
      Q ${-baseHalf * 0.55} ${bottomY} ${-baseHalf} ${bottomY * 0.45}
      Z
    `;
    const tipStartY = topY + 6.5;
    const tipPath = `
      M ${-hw * 0.94} ${tipStartY}
      Q 0 ${tipStartY + 2.5} ${hw * 0.94} ${tipStartY}
      L ${hw * 0.94} ${cornerY}
      Q ${hw * 0.9} ${topY} ${hw * 0.52} ${topY}
      L ${-hw * 0.52} ${topY}
      Q ${-hw * 0.9} ${topY} ${-hw * 0.94} ${cornerY}
      Z
    `;
    const glossPath = `M ${-hw * 0.45} ${bottomY * 0.22} L ${-hw * 0.42} ${topY + 6}`;
    return { bodyPath, tipPath, glossPath };
  }

  if (shape === "stiletto") {
    const bodyPath = `
      M ${-baseHalf} ${bottomY * 0.45}
      C ${-hw} ${bottomY * 0.05}, ${-hw * 0.85} ${-height * 0.14}, ${-hw * 0.34} ${topY * 0.72}
      Q 0 ${topY * 1.15} ${hw * 0.34} ${topY * 0.72}
      C ${hw * 0.85} ${-height * 0.14}, ${hw} ${bottomY * 0.05}, ${baseHalf} ${bottomY * 0.45}
      Q ${baseHalf * 0.55} ${bottomY} 0 ${bottomY}
      Q ${-baseHalf * 0.55} ${bottomY} ${-baseHalf} ${bottomY * 0.45}
      Z
    `;
    const tipPath = `
      M ${-hw * 0.54} ${topY * 0.46}
      Q 0 ${topY * 0.65} ${hw * 0.54} ${topY * 0.46}
      L ${hw * 0.34} ${topY * 0.72}
      Q 0 ${topY * 1.15} ${-hw * 0.34} ${topY * 0.72}
      Z
    `;
    const glossPath = `M ${-hw * 0.36} ${bottomY * 0.2} C ${-hw * 0.35} ${-height * 0.1}, ${-hw * 0.18} ${topY * 0.65}, ${-hw * 0.04} ${topY * 0.84}`;
    return { bodyPath, tipPath, glossPath };
  }

  if (shape === "coffin") {
    const flatHalf = hw * 0.46;
    const bodyPath = `
      M ${-baseHalf} ${bottomY * 0.45}
      C ${-hw} ${bottomY * 0.02}, ${-hw * 0.92} ${-height * 0.18}, ${-flatHalf} ${topY}
      L ${flatHalf} ${topY}
      C ${hw * 0.92} ${-height * 0.18}, ${hw} ${bottomY * 0.02}, ${baseHalf} ${bottomY * 0.45}
      Q ${baseHalf * 0.55} ${bottomY} 0 ${bottomY}
      Q ${-baseHalf * 0.55} ${bottomY} ${-baseHalf} ${bottomY * 0.45}
      Z
    `;
    const tipStartY = topY + 6.5;
    const tipPath = `
      M ${-flatHalf - 2.6} ${tipStartY}
      Q 0 ${tipStartY + 2} ${flatHalf + 2.6} ${tipStartY}
      L ${flatHalf} ${topY}
      L ${-flatHalf} ${topY}
      Z
    `;
    const glossPath = `M ${-hw * 0.42} ${bottomY * 0.22} L ${-flatHalf * 0.5} ${topY + 5}`;
    return { bodyPath, tipPath, glossPath };
  }

  // short-round
  const bodyPath = `
    M ${-baseHalf} ${bottomY * 0.45}
    C ${-hw} 0, ${-hw * 0.94} ${-height * 0.18}, ${-hw * 0.65} ${topY * 0.84}
    Q 0 ${topY * 1.18} ${hw * 0.65} ${topY * 0.84}
    C ${hw * 0.94} ${-height * 0.18}, ${hw} 0, ${baseHalf} ${bottomY * 0.45}
    Q ${baseHalf * 0.55} ${bottomY} 0 ${bottomY}
    Q ${-baseHalf * 0.55} ${bottomY} ${-baseHalf} ${bottomY * 0.45}
    Z
  `;
  const tipPath = `
    M ${-hw * 0.82} ${topY * 0.4}
    Q 0 ${topY * 0.62} ${hw * 0.82} ${topY * 0.4}
    L ${hw * 0.65} ${topY * 0.84}
    Q 0 ${topY * 1.18} ${-hw * 0.65} ${topY * 0.84}
    Z
  `;
  const glossPath = `M ${-hw * 0.44} ${bottomY * 0.2} C ${-hw * 0.45} 0, ${-hw * 0.3} ${topY * 0.6}, ${-hw * 0.1} ${topY * 0.72}`;
  return { bodyPath, tipPath, glossPath };
}

function ShapeMiniIcon({
  shape,
  active,
}: {
  shape: NailShapeId;
  active: boolean;
}) {
  const { bodyPath } = buildNailPaths(shape, 16, 26);
  return (
    <svg
      aria-hidden="true"
      viewBox="-12 -20 24 36"
      className="h-6 w-5 shrink-0"
    >
      <path
        d={bodyPath}
        fill={active ? "#B68D4C" : "#EDE4D8"}
        stroke={active ? "#8F6A2E" : "#C4B6A4"}
        strokeWidth="1.2"
      />
    </svg>
  );
}

function HandTryOnStage({
  shapeId,
  shade,
  frenchTipId,
  skinTone,
}: {
  shapeId: NailShapeId;
  shade: NailShade;
  frenchTipId: FrenchTipOptionId;
  skinTone: SkinTone;
}) {
  const frenchOption = FRENCH_TIP_OPTIONS.find((f) => f.id === frenchTipId);
  const isMatte = shade.finish === "matte";
  const isCatEye = shade.finish === "cateye";
  const isPearl = shade.finish === "pearl";
  const isShimmer = shade.finish === "shimmer";

  return (
    <div className="relative flex items-center justify-center overflow-hidden rounded-[26px] border border-[#E6DDD0] bg-gradient-to-b from-[#FBF8F3] via-[#F3ECE1] to-[#ECE2D4] px-4 py-6 sm:px-8 sm:py-8">
      {/* Warm luxury halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-3xl"
        style={{
          background: `radial-gradient(circle, ${shade.highlightHex} 0%, ${shade.secondaryHex}33 55%, transparent 75%)`,
        }}
      />

      <svg
        role="img"
        aria-label={`Mô phỏng bàn tay với dáng móng ${shapeId} và màu sơn ${shade.name}`}
        viewBox="0 0 420 450"
        className="relative z-10 h-auto w-full max-w-[350px] drop-shadow-[0_24px_38px_rgba(29,23,20,0.12)] sm:max-w-[385px]"
      >
        <defs>
          <linearGradient id="nha-palm-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={skinTone.baseHex} />
            <stop offset="65%" stopColor={skinTone.baseHex} />
            <stop offset="100%" stopColor={skinTone.shadowHex} />
          </linearGradient>

          <linearGradient id="nha-nail-base" x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor={shade.secondaryHex} />
            <stop offset="48%" stopColor={shade.hex} />
            <stop offset="100%" stopColor={shade.secondaryHex} />
          </linearGradient>

          <linearGradient
            id="nha-cateye-beam"
            x1="0"
            y1="0.15"
            x2="1"
            y2="0.85"
          >
            <stop offset="0%" stopColor={shade.hex} stopOpacity="0" />
            <stop offset="32%" stopColor={shade.secondaryHex} stopOpacity="0.45" />
            <stop offset="50%" stopColor={shade.highlightHex} stopOpacity="0.95" />
            <stop offset="68%" stopColor={shade.secondaryHex} stopOpacity="0.45" />
            <stop offset="100%" stopColor={shade.hex} stopOpacity="0" />
          </linearGradient>

          <radialGradient id="nha-pearl-sheen" cx="42%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
            <stop offset="48%" stopColor={shade.highlightHex} stopOpacity="0.34" />
            <stop offset="100%" stopColor={shade.secondaryHex} stopOpacity="0.18" />
          </radialGradient>

          <linearGradient id="nha-matte-velvet" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.12" />
            <stop offset="55%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.16" />
          </linearGradient>

          <linearGradient id="nha-gold-tip" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#A67C37" />
            <stop offset="45%" stopColor="#E6C57D" />
            <stop offset="100%" stopColor="#9A7130" />
          </linearGradient>
        </defs>

        {/* Subtle silk studio backdrop ring */}
        <circle
          cx="210"
          cy="228"
          r="178"
          fill="none"
          stroke="#D7C9B6"
          strokeWidth="0.9"
          strokeDasharray="3 5"
          opacity="0.7"
        />

        {/* Wrist & Palm */}
        <path
          d="M150 444 L145 344 C132 324 118 308 112 288 C108 265 128 250 144 252 L286 254 C306 254 328 268 328 294 C328 320 310 344 294 362 L288 444 Z"
          fill="url(#nha-palm-grad)"
          stroke={skinTone.strokeHex}
          strokeWidth="1.2"
        />

        {/* Subtle delicate gold bracelet on wrist */}
        <path
          d="M148 398 Q217 412 288 396"
          fill="none"
          stroke="#B68D4C"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.82"
        />
        <circle cx="218" cy="405" r="3.4" fill="#E8CE95" stroke="#9C7535" strokeWidth="1" />

        {/* Fingers + Layered Nails */}
        {FINGER_SPECS.map((finger) => {
          const { bodyPath, tipPath, glossPath } = buildNailPaths(
            shapeId,
            finger.width,
            finger.height
          );
          const clipId = `nail-clip-${finger.id}`;
          return (
            <g key={finger.id}>
              {/* Finger skin */}
              <path
                d={finger.fingerPath}
                fill="url(#nha-palm-grad)"
                stroke={skinTone.strokeHex}
                strokeWidth="1.15"
              />
              {/* Soft knuckle crease */}
              <path
                d={`M ${finger.cx - 8} ${finger.knuckleY} Q ${finger.cx} ${finger.knuckleY + 3} ${finger.cx + 8} ${finger.knuckleY}`}
                fill="none"
                stroke={skinTone.knuckleHex}
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.65"
              />

              {/* Nail Group positioned & rotated onto fingertip */}
              <g
                transform={`translate(${finger.cx}, ${finger.cy}) rotate(${finger.rotate})`}
              >
                <defs>
                  <clipPath id={clipId}>
                    <path d={bodyPath} />
                  </clipPath>
                </defs>

                {/* Soft shadow under nail tip */}
                <path
                  d={bodyPath}
                  transform="translate(0, 2)"
                  fill="rgba(29, 23, 20, 0.14)"
                />

                {/* Base Nail Polish */}
                <path d={bodyPath} fill="url(#nha-nail-base)" />

                {/* Clipped Finish Layers */}
                <g clipPath={`url(#${clipId})`}>
                  {isCatEye && (
                    <path d={bodyPath} fill="url(#nha-cateye-beam)" />
                  )}

                  {isPearl && (
                    <path d={bodyPath} fill="url(#nha-pearl-sheen)" />
                  )}

                  {isShimmer && (
                    <g opacity="0.88">
                      <circle cx="-4" cy="-12" r="1.1" fill={shade.highlightHex} />
                      <circle cx="5" cy="-6" r="0.9" fill={shade.highlightHex} />
                      <circle cx="-2" cy="4" r="1.2" fill="#FFFFFF" />
                      <circle cx="4" cy="10" r="0.85" fill={shade.highlightHex} />
                      <circle cx="-6" cy="-2" r="0.75" fill="#FFFFFF" />
                      <circle cx="2" cy="-16" r="1" fill="#FFFFFF" />
                    </g>
                  )}

                  {isMatte && (
                    <path d={bodyPath} fill="url(#nha-matte-velvet)" />
                  )}

                  {/* French Tip Overlay */}
                  {frenchTipId !== "none" && frenchOption && (
                    <path
                      d={tipPath}
                      fill={
                        frenchTipId === "gold"
                          ? "url(#nha-gold-tip)"
                          : frenchOption.hex
                      }
                      opacity={frenchTipId === "gold" ? 0.96 : 0.94}
                    />
                  )}

                  {/* Cuticle Lunula subtle depth */}
                  <ellipse
                    cx="0"
                    cy={finger.height * 0.44}
                    rx={finger.width * 0.32}
                    ry="4.2"
                    fill="rgba(255,255,255,0.16)"
                  />

                  {/* Specular Gloss Line (non-matte finishes) */}
                  {!isMatte && (
                    <path
                      d={glossPath}
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.68)"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                  )}
                </g>

                {/* Crisp nail contour & cuticle border */}
                <path
                  d={bodyPath}
                  fill="none"
                  stroke={
                    isMatte
                      ? "rgba(29, 23, 20, 0.18)"
                      : "rgba(255, 255, 255, 0.45)"
                  }
                  strokeWidth="0.9"
                />
              </g>
            </g>
          );
        })}
      </svg>

      {/* Bottom Floating Studio Status Chip */}
      <div className="absolute right-4 bottom-4 left-4 z-20 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E6DDD0]/90 bg-[#FAF6F0]/90 px-4 py-2.5 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <span
            className="h-4 w-4 rounded-full border border-[#1D1714]/15 shadow-xs"
            style={{ backgroundColor: shade.hex }}
          />
          <span className="text-xs font-semibold text-[#1D1714]">
            {shade.name}
          </span>
          <span className="text-[11px] text-[#5C5149]">
            · {NAIL_FINISHES[shade.finish].name}
          </span>
        </div>
        <span className="font-mono text-[11px] font-medium text-[#8F6A2E]">
          {NAIL_SHAPES.find((s) => s.id === shapeId)?.name}
        </span>
      </div>
    </div>
  );
}

export function NhaNailLuxuryTemplate() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Feature 1: Interactive Nail Try-On Studio State
  const [selectedShapeId, setSelectedShapeId] = useState<NailShapeId>("almond");
  const [selectedShadeId, setSelectedShadeId] = useState<string>(
    NAIL_SHADES[2].id
  );
  const [selectedFrenchId, setSelectedFrenchId] =
    useState<FrenchTipOptionId>("gold");
  const [selectedSkinId, setSelectedSkinId] = useState<string>(
    SKIN_TONES[0].id
  );

  const activeShape = useMemo(
    () => NAIL_SHAPES.find((s) => s.id === selectedShapeId) ?? NAIL_SHAPES[0],
    [selectedShapeId]
  );
  const activeShade = useMemo(
    () => NAIL_SHADES.find((s) => s.id === selectedShadeId) ?? NAIL_SHADES[0],
    [selectedShadeId]
  );
  const activeFrench = useMemo(
    () =>
      FRENCH_TIP_OPTIONS.find((f) => f.id === selectedFrenchId) ??
      FRENCH_TIP_OPTIONS[0],
    [selectedFrenchId]
  );
  const activeSkin = useMemo(
    () => SKIN_TONES.find((t) => t.id === selectedSkinId) ?? SKIN_TONES[0],
    [selectedSkinId]
  );

  // Synced preset saved into VIP Booking
  const [appliedPreset, setAppliedPreset] = useState<TryOnPreset>({
    shapeId: "almond",
    shapeLabel: "Hạnh nhân",
    shadeId: NAIL_SHADES[2].id,
    shadeName: NAIL_SHADES[2].name,
    finishId: NAIL_SHADES[2].finish,
    finishLabel: NAIL_FINISHES[NAIL_SHADES[2].finish].name,
    hex: NAIL_SHADES[2].hex,
    frenchTipId: "gold",
    frenchTipLabel: "Vàng kim 24K",
  });

  // Feature 2: Multi-Select Service Menu & Drawer State
  const [activeServiceCat, setActiveServiceCat] =
    useState<NailServiceCategoryId>("tat-ca");
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([
    "russian-manicure",
    "son-mat-meo-ngoc-trai",
  ]);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([
    "addon-micro-french",
  ]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Feature 3: VIP Booking State
  const [selectedBranchId, setSelectedBranchId] = useState<string>(
    SALON_BRANCHES[0].id
  );
  const [selectedArtistId, setSelectedArtistId] = useState<string>("auto");
  const [bookingDate, setBookingDate] = useState<string>("2026-12-05");
  const [bookingSlot, setBookingSlot] = useState<string>("13:30");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerNote, setCustomerNote] = useState<string>("");
  const [bookingCode, setBookingCode] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const visibleServices = useMemo(() => {
    if (activeServiceCat === "tat-ca") return NAIL_SERVICES;
    return NAIL_SERVICES.filter((srv) => srv.category === activeServiceCat);
  }, [activeServiceCat]);

  const selectedServices = useMemo(
    () => NAIL_SERVICES.filter((srv) => selectedServiceIds.includes(srv.id)),
    [selectedServiceIds]
  );

  const selectedAddOns = useMemo(
    () => NAIL_ADD_ONS.filter((ao) => selectedAddOnIds.includes(ao.id)),
    [selectedAddOnIds]
  );

  const totalDurationMinutes = useMemo(() => {
    const base = selectedServices.reduce(
      (sum, item) => sum + item.durationMinutes,
      0
    );
    const extras = selectedAddOns.reduce(
      (sum, item) => sum + item.durationMinutes,
      0
    );
    return base + extras;
  }, [selectedServices, selectedAddOns]);

  const totalAmountVnd = useMemo(() => {
    const base = selectedServices.reduce((sum, item) => sum + item.price, 0);
    const extras = selectedAddOns.reduce((sum, item) => sum + item.price, 0);
    return base + extras;
  }, [selectedServices, selectedAddOns]);

  const activeBranch = useMemo(
    () =>
      SALON_BRANCHES.find((b) => b.id === selectedBranchId) ??
      SALON_BRANCHES[0],
    [selectedBranchId]
  );

  const effectiveSlotDuration =
    totalDurationMinutes > 0 ? totalDurationMinutes : 60;

  const isSelectedSlotValid =
    isSlotViable(bookingSlot, effectiveSlotDuration, 21) &&
    !activeBranch.busySlots.includes(bookingSlot);

  const firstValidSlot = useMemo(
    () =>
      TIME_SLOTS.find(
        (slot) =>
          isSlotViable(slot, effectiveSlotDuration, 21) &&
          !activeBranch.busySlots.includes(slot)
      ) ?? TIME_SLOTS[0],
    [effectiveSlotDuration, activeBranch]
  );

  const effectiveBookingSlot = isSelectedSlotValid
    ? bookingSlot
    : firstValidSlot;

  const toggleService = (serviceId: string) => {
    setSelectedServiceIds((prev) => {
      const exists = prev.includes(serviceId);
      const next = exists
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId];
      const srv = NAIL_SERVICES.find((s) => s.id === serviceId);
      if (srv) {
        showToast(
          exists
            ? `Đã bỏ "${srv.name}" khỏi gói`
            : `Đã thêm "${srv.name}" vào gói`
        );
      }
      return next;
    });
  };

  const toggleAddOn = (addOnId: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(addOnId)
        ? prev.filter((id) => id !== addOnId)
        : [...prev, addOnId]
    );
  };

  const handleApplyStudioPreset = () => {
    const preset: TryOnPreset = {
      shapeId: activeShape.id,
      shapeLabel: activeShape.name,
      shadeId: activeShade.id,
      shadeName: activeShade.name,
      finishId: activeShade.finish,
      finishLabel: NAIL_FINISHES[activeShade.finish].name,
      hex: activeShade.hex,
      frenchTipId: activeFrench.id,
      frenchTipLabel: activeFrench.label,
    };
    setAppliedPreset(preset);
    showToast(`Đã đồng bộ mẫu "${activeShade.name}" (${activeShape.name}) vào lịch hẹn`);
    document.getElementById("dat-lich")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleApplyLookbookSet = (setItem: (typeof LOOKBOOK_SETS)[number]) => {
    setSelectedShapeId(setItem.preset.shapeId);
    setSelectedShadeId(setItem.preset.shadeId);
    setSelectedFrenchId(setItem.preset.frenchTip);
    const shadeObj = NAIL_SHADES.find((s) => s.id === setItem.preset.shadeId);
    const shapeObj = NAIL_SHAPES.find((s) => s.id === setItem.preset.shapeId);
    const frenchObj = FRENCH_TIP_OPTIONS.find(
      (f) => f.id === setItem.preset.frenchTip
    );
    if (shadeObj && shapeObj && frenchObj) {
      setAppliedPreset({
        shapeId: shapeObj.id,
        shapeLabel: shapeObj.name,
        shadeId: shadeObj.id,
        shadeName: shadeObj.name,
        finishId: shadeObj.finish,
        finishLabel: NAIL_FINISHES[shadeObj.finish].name,
        hex: shadeObj.hex,
        frenchTipId: frenchObj.id,
        frenchTipLabel: frenchObj.label,
      });
    }
    showToast(`Đang thử sắc thái "${setItem.title}" trên Studio`);
    document.getElementById("thu-mau")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleBookingSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) return;
    const dateParts = bookingDate.split("-");
    const ddmm =
      dateParts.length === 3 ? `${dateParts[2]}${dateParts[1]}` : "0512";
    const hhmm = effectiveBookingSlot.replace(":", "");
    const deterministicCode = `NHA-${ddmm}-${hhmm}`;
    setBookingCode(deterministicCode);
    setCopiedCode(false);
    showToast(`Đã xác nhận Thẻ Hẹn VIP ${deterministicCode}`);
  };

  const handleCopyCode = () => {
    if (!bookingCode) return;
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(bookingCode).catch(() => {});
    }
    setCopiedCode(true);
    showToast(`Đã sao chép mã hẹn ${bookingCode}`);
  };

  const selectedArtistObj =
    selectedArtistId === "auto"
      ? null
      : MASTER_ARTISTS.find((a) => a.id === selectedArtistId) ?? null;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAF6F0] font-sans text-[#1D1714] antialiased selection:bg-[#B68D4C] selection:text-white">
      {/* 1. STICKY MINIMAL QUIET LUXURY HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#E6DDD0] bg-[#FAF6F0]/92 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <a href="#trang-chu" className="group flex items-baseline gap-2.5">
            <span className="font-serif text-[28px] leading-none font-semibold tracking-tight text-[#1D1714] italic">
              Nhã.
            </span>
            <span className="hidden text-[10.5px] font-medium tracking-[0.2em] text-[#8F6A2E] uppercase sm:inline">
              Nail Atelier
            </span>
          </a>

          <nav
            aria-label="Điều hướng Nhã Nail Atelier"
            className="hidden items-center gap-7 text-[13px] font-medium text-[#5C5149] md:flex lg:gap-9"
          >
            {NAIL_NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[#1D1714]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[#D9CEBF] bg-white px-3.5 py-2 text-xs font-semibold text-[#1D1714] transition-colors hover:border-[#B68D4C] hover:text-[#8F6A2E]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#B68D4C]" />
              <span>Gói dịch vụ</span>
              <span className="flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[#1D1714] px-1.5 font-mono text-[10px] text-[#FAF6F0]">
                {selectedServices.length + selectedAddOns.length}
              </span>
            </button>

            <a
              href="#dat-lich"
              className="hidden rounded-full bg-[#1D1714] px-5 py-2.5 text-xs font-semibold text-[#FAF6F0] transition-colors hover:bg-[#3A2E28] sm:inline-flex"
            >
              Đặt lịch VIP
            </a>

            <button
              type="button"
              aria-label={mobileMenuOpen ? "Đóng menu" : "Mở menu"}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D9CEBF] bg-white text-[#1D1714] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[#E6DDD0] bg-[#FAF6F0] px-5 py-4 md:hidden">
            <nav className="flex flex-col gap-1.5 text-sm font-medium text-[#5C5149]">
              {NAIL_NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2.5 hover:bg-[#F3ECE1] hover:text-[#1D1714]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <a
              href="#dat-lich"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 flex w-full items-center justify-center rounded-full bg-[#1D1714] py-2.5 text-xs font-semibold text-[#FAF6F0]"
            >
              Đặt lịch VIP
            </a>
          </div>
        )}
      </header>

      {/* 2. EDITORIAL HERO */}
      <section
        id="trang-chu"
        className="relative overflow-hidden border-b border-[#E6DDD0] bg-[#FAF6F0]"
      >
        <div className="mx-auto max-w-[1320px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-20 lg:px-10 lg:pt-16 lg:pb-22">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE_LUXURY }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E6DDD0] bg-[#F3ECE1] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#8F6A2E] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B68D4C]" />
                <span>Quiet Luxury Nail & Hand Spa</span>
              </div>

              <h1 className="mt-5 font-serif text-[2.4rem] leading-[1.12] font-medium tracking-[-0.02em] text-[#1D1714] sm:text-5xl lg:text-[3.55rem]">
                Nghệ thuật chạm khắc trên{" "}
                <span className="text-[#8F6A2E] italic">
                  từng đầu ngón tay.
                </span>
              </h1>

              <p className="mt-5 max-w-[520px] text-[15.5px] leading-[1.75] text-[#5C5149] sm:text-base">
                Tại <strong className="font-semibold text-[#1D1714]">Nhã</strong>,
                mỗi bộ móng là một bản giao hưởng tĩnh tại giữa sơn gel Nhật
                tinh khiết không HEMA, kỹ thuật dưỡng nền Nga tỉ mỉ và nghi thức
                thư giãn hoa trà ấm dịu.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#thu-mau"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#1D1714] px-6 py-3 text-xs font-semibold text-[#FAF6F0] transition-all hover:bg-[#3A2E28]"
                >
                  <span>Thử dáng & màu móng</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#dat-lich"
                  className="inline-flex items-center rounded-full border border-[#D4C6B3] bg-[#F3ECE1] px-6 py-3 text-xs font-semibold text-[#1D1714] transition-colors hover:border-[#B68D4C] hover:bg-white"
                >
                  Đặt lịch ngay
                </a>
              </div>

              <div className="mt-9 grid gap-3 border-t border-[#E6DDD0] pt-6 sm:grid-cols-3">
                {[
                  "Sơn Gel Nhật không HEMA",
                  "Khử trùng hấp nhiệt 3 bước",
                  "Bảo hành bong tróc 10 ngày",
                ].map((pledge) => (
                  <div
                    key={pledge}
                    className="flex items-start gap-2 text-xs leading-snug text-[#5C5149]"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B68D4C]" />
                    <span>{pledge}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: Arch Editorial Manicure Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, ease: EASE_LUXURY }}
              className="relative flex justify-center lg:col-span-6 lg:justify-end"
            >
              <div className="relative w-full max-w-[460px]">
                <div className="overflow-hidden rounded-t-[220px] rounded-b-[28px] border border-[#E6DDD0] bg-[#F3ECE1] p-2.5 shadow-[0_28px_60px_rgba(29,23,20,0.1)]">
                  <SafeImage
                    src={withBasePath(
                      "/images/nha-nail-luxury/hero-manicure.webp"
                    )}
                    alt="Bàn tay nghệ thuật với sơn ngọc trai và vàng kim tại Nhã Nail Atelier"
                    priority
                    containerClassName="aspect-[4/4.6] w-full rounded-t-[208px] rounded-b-[20px]"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Floating Editorial Badge */}
                <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[#E6DDD0] bg-white/95 px-4 py-3 shadow-[0_14px_34px_rgba(29,23,20,0.08)] backdrop-blur-md sm:absolute sm:right-6 sm:bottom-6 sm:left-6 sm:mt-0">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.16em] text-[#8F6A2E] uppercase">
                      Bộ sưu tập mới
                    </p>
                    <p className="mt-0.5 font-serif text-sm font-medium text-[#1D1714]">
                      BST Thu – Đông · Sơn Thạch & Mắt Mèo
                    </p>
                  </div>
                  <a
                    href="#bo-suu-tap"
                    className="shrink-0 rounded-full bg-[#F3ECE1] px-3.5 py-1.5 text-[11px] font-semibold text-[#1D1714] transition-colors hover:bg-[#B68D4C] hover:text-white"
                  >
                    Khám phá
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. FEATURE 1: STUDIO THỬ DÁNG & MÀU SƠN TRỰC TIẾP (#thu-mau) */}
      <section
        id="thu-mau"
        className="mx-auto max-w-[1320px] scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24 lg:px-10"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8F6A2E] uppercase">
              Studio thử mẫu tương tác
            </p>
            <h2 className="mt-2 font-serif text-3xl leading-tight font-medium tracking-tight text-[#1D1714] sm:text-4xl">
              Ướm thử dáng móng & sắc sơn trước khi ghé tiệm.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5C5149]">
            Chọn dáng móng, sắc sơn, hiệu ứng viền French và tông da tay để xem
            trước độ hài hòa theo thời gian thực.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Left: SVG Hand Try-On Stage */}
          <div className="lg:col-span-6">
            <HandTryOnStage
              shapeId={selectedShapeId}
              shade={activeShade}
              frenchTipId={selectedFrenchId}
              skinTone={activeSkin}
            />
          </div>

          {/* Right: Interactive Studio Controls */}
          <div className="space-y-6 rounded-[26px] border border-[#E6DDD0] bg-white p-5 sm:p-7 lg:col-span-6">
            {/* Step 1: 5 Nail Shapes */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-[0.12em] text-[#8F6A2E] uppercase">
                  1. Chọn dáng móng (5 dáng)
                </span>
                <span className="text-xs font-medium text-[#5C5149]">
                  {activeShape.name}
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
                {NAIL_SHAPES.map((shape) => {
                  const active = shape.id === selectedShapeId;
                  return (
                    <button
                      key={shape.id}
                      type="button"
                      onClick={() => setSelectedShapeId(shape.id)}
                      aria-pressed={active}
                      className={`flex flex-col items-center gap-1.5 rounded-2xl border px-2.5 py-2.5 text-center transition-all ${
                        active
                          ? "border-[#B68D4C] bg-[#FAF6F0] text-[#1D1714] shadow-xs"
                          : "border-[#E6DDD0] bg-white text-[#5C5149] hover:border-[#C9B8A3]"
                      }`}
                    >
                      <ShapeMiniIcon shape={shape.id} active={active} />
                      <span className="text-[11px] leading-tight font-semibold">
                        {shape.name}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 rounded-xl bg-[#FAF6F0] px-3.5 py-2 text-xs leading-relaxed text-[#5C5149]">
                <strong className="font-semibold text-[#1D1714]">
                  {activeShape.name}:
                </strong>{" "}
                {activeShape.shortDesc} {activeShape.handMatch}
              </p>
            </div>

            {/* Step 2: 8 Nail Shades */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-[0.12em] text-[#8F6A2E] uppercase">
                  2. Bảng 8 sắc sơn & chất liệu
                </span>
                <span className="rounded-full bg-[#F3ECE1] px-2.5 py-0.5 text-[11px] font-medium text-[#8F6A2E]">
                  {activeShade.collection}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {NAIL_SHADES.map((shade) => {
                  const active = shade.id === selectedShadeId;
                  return (
                    <button
                      key={shade.id}
                      type="button"
                      onClick={() => setSelectedShadeId(shade.id)}
                      aria-pressed={active}
                      className={`group flex items-center gap-2.5 rounded-2xl border p-2.5 text-left transition-all ${
                        active
                          ? "border-[#B68D4C] bg-[#FAF6F0] ring-1 ring-[#B68D4C]"
                          : "border-[#E6DDD0] bg-white hover:border-[#C9B8A3]"
                      }`}
                    >
                      <span
                        className="h-7 w-7 shrink-0 rounded-full border border-[#1D1714]/15 shadow-inner"
                        style={{
                          background:
                            shade.finish === "cateye"
                              ? `linear-gradient(135deg, ${shade.hex} 20%, ${shade.highlightHex} 52%, ${shade.secondaryHex} 85%)`
                              : shade.finish === "pearl"
                                ? `radial-gradient(circle at 35% 30%, ${shade.highlightHex}, ${shade.hex} 65%, ${shade.secondaryHex})`
                                : shade.hex,
                        }}
                      />
                      <span className="min-w-0">
                        <span className="block truncate text-[11.5px] font-semibold text-[#1D1714]">
                          {shade.name}
                        </span>
                        <span className="block truncate text-[10px] text-[#5C5149]">
                          {NAIL_FINISHES[shade.finish].name}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-[#5C5149]">
                {activeShade.description}
              </p>
            </div>

            {/* Step 3 & 4: French Tip + Skin Tone */}
            <div className="grid gap-5 border-t border-[#F0E8DC] pt-5 sm:grid-cols-2">
              <div>
                <span className="text-xs font-semibold tracking-[0.12em] text-[#8F6A2E] uppercase">
                  3. Viền French Tip
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {FRENCH_TIP_OPTIONS.map((opt) => {
                    const active = opt.id === selectedFrenchId;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedFrenchId(opt.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? "border-[#1D1714] bg-[#1D1714] text-[#FAF6F0]"
                            : "border-[#E6DDD0] bg-[#FAF6F0] text-[#5C5149] hover:border-[#B68D4C]"
                        }`}
                      >
                        {opt.id !== "none" && (
                          <span
                            className="h-2.5 w-2.5 rounded-full border border-[#1D1714]/20"
                            style={{ backgroundColor: opt.hex }}
                          />
                        )}
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="text-xs font-semibold tracking-[0.12em] text-[#8F6A2E] uppercase">
                  4. Tông da tay
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {SKIN_TONES.map((tone) => {
                    const active = tone.id === selectedSkinId;
                    return (
                      <button
                        key={tone.id}
                        type="button"
                        onClick={() => setSelectedSkinId(tone.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? "border-[#1D1714] bg-[#1D1714] text-[#FAF6F0]"
                            : "border-[#E6DDD0] bg-[#FAF6F0] text-[#5C5149] hover:border-[#B68D4C]"
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-[#1D1714]/20"
                          style={{ backgroundColor: tone.baseHex }}
                        />
                        <span>{tone.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sync Preset CTA */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F0E8DC] pt-5">
              <div className="text-xs text-[#5C5149]">
                <span className="block font-semibold text-[#1D1714]">
                  {activeShape.name} · {activeShade.name}
                </span>
                <span>French Tip: {activeFrench.label}</span>
              </div>
              <button
                type="button"
                onClick={handleApplyStudioPreset}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#B68D4C] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#8F6A2E] sm:w-auto"
              >
                <Hand className="h-4 w-4" />
                <span>Áp dụng mẫu này vào lịch hẹn</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LOOKBOOK NGHỆ THUẬT & KHÔNG GIAN ATELIER (#bo-suu-tap) */}
      <section
        id="bo-suu-tap"
        className="scroll-mt-20 border-y border-[#E6DDD0] bg-[#F3ECE1]"
      >
        <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8F6A2E] uppercase">
                Lookbook nghệ thuật
              </p>
              <h2 className="mt-2 font-serif text-3xl leading-tight font-medium tracking-tight text-[#1D1714] sm:text-4xl">
                Ba sắc thái biểu tượng của mùa mới.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#5C5149]">
              Bấm <strong className="text-[#1D1714]">Thử sắc thái này</strong>{" "}
              trên từng ảnh để áp dụng ngay dáng móng và màu sơn lên bàn tay
              tương tác.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {LOOKBOOK_SETS.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#E6DDD0] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(29,23,20,0.08)]"
              >
                <div>
                  <div className="relative overflow-hidden">
                    <SafeImage
                      src={withBasePath(item.image)}
                      alt={item.title}
                      containerClassName="aspect-[4/3.2] w-full"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-[#FAF6F0]/92 px-3 py-1 text-[10.5px] font-semibold tracking-[0.12em] text-[#8F6A2E] uppercase backdrop-blur-sm">
                      {item.collection}
                    </span>
                  </div>

                  <div className="p-6 pb-4">
                    <h3 className="font-serif text-xl font-medium text-[#1D1714]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C5149]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => handleApplyLookbookSet(item)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D8CBB8] bg-[#FAF6F0] py-2.5 text-xs font-semibold text-[#1D1714] transition-colors hover:border-[#1D1714] hover:bg-[#1D1714] hover:text-[#FAF6F0]"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#B68D4C]" />
                    <span>Thử sắc thái này</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Atelier Interior Editorial Split */}
          <div className="mt-12 grid items-center gap-8 overflow-hidden rounded-[28px] border border-[#E6DDD0] bg-white p-5 sm:p-8 lg:grid-cols-12 lg:p-10">
            <div className="lg:col-span-6">
              <SafeImage
                src={withBasePath(
                  "/images/nha-nail-luxury/atelier-interior.webp"
                )}
                alt="Không gian Nhã Nail Atelier phong cách Quiet Luxury"
                containerClassName="aspect-[16/10] w-full rounded-[20px]"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 lg:pl-4">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8F6A2E] uppercase">
                Không gian tĩnh tại
              </p>
              <h3 className="mt-2 font-serif text-2xl leading-snug font-medium text-[#1D1714] sm:text-3xl">
                Chốn dừng chân êm dịu tách biệt khỏi ồn ào phố thị.
              </h3>
              <p className="mt-3 text-sm leading-[1.8] text-[#5C5149]">
                Mỗi ghế làm móng tại Nhã đều có rèm lụa bán riêng tư, ánh đèn
                vàng dịu, hệ thống hút bụi âm bàn không tiếng ồn và tách trà hoa
                cúc mật ong phục vụ miễn phí trong suốt buổi hẹn.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#F0E8DC] pt-5 sm:grid-cols-3">
                <div>
                  <span className="font-mono text-lg font-semibold text-[#1D1714]">
                    100%
                  </span>
                  <p className="mt-0.5 text-xs text-[#5C5149]">
                    Sơn gel thuần chay
                  </p>
                </div>
                <div>
                  <span className="font-mono text-lg font-semibold text-[#1D1714]">
                    134°C
                  </span>
                  <p className="mt-0.5 text-xs text-[#5C5149]">
                    Hấp tiệt trùng Autoclave
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="font-mono text-lg font-semibold text-[#1D1714]">
                    4.98★
                  </span>
                  <p className="mt-0.5 text-xs text-[#5C5149]">
                    Từ 2.400+ lượt hẹn
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURE 2: THỰC ĐƠN DỊCH VỤ ĐA LỰA CHỌN (#bang-dich-vu) */}
      <section
        id="bang-dich-vu"
        className="mx-auto max-w-[1320px] scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24 lg:px-10"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8F6A2E] uppercase">
              Bảng dịch vụ chuẩn salon
            </p>
            <h2 className="mt-2 font-serif text-3xl leading-tight font-medium tracking-tight text-[#1D1714] sm:text-4xl">
              Chọn nhiều dịch vụ, tự động tính phút & chi phí.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {SERVICE_CATEGORIES.map((category) => {
              const active = activeServiceCat === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveServiceCat(category.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#1D1714] text-[#FAF6F0]"
                      : "border border-[#E6DDD0] bg-white text-[#5C5149] hover:border-[#B68D4C] hover:text-[#1D1714]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {visibleServices.map((service) => {
            const isSelected = selectedServiceIds.includes(service.id);
            return (
              <article
                key={service.id}
                className={`flex flex-col justify-between rounded-[24px] border p-6 transition-all duration-300 ${
                  isSelected
                    ? "border-[#B68D4C] bg-white shadow-[0_18px_42px_rgba(182,141,76,0.12)]"
                    : "border-[#E6DDD0] bg-white hover:border-[#CBBBA4]"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold tracking-[0.12em] text-[#8F6A2E] uppercase">
                      {service.categoryLabel}
                    </span>
                    <div className="flex items-center gap-2">
                      {service.badge && (
                        <span className="rounded-full bg-[#F3ECE1] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#8F6A2E]">
                          {service.badge}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#E6DDD0] px-2.5 py-0.5 font-mono text-[11px] text-[#5C5149]">
                        <Clock className="h-3 w-3 text-[#B68D4C]" />
                        {service.durationMinutes} phút
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-3 font-serif text-xl font-medium text-[#1D1714]">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5149]">
                    {service.description}
                  </p>

                  {/* Process Steps */}
                  <ul className="mt-4 space-y-1.5 border-t border-[#F3ECE1] pt-3.5">
                    {service.steps.map((step, idx) => (
                      <li
                        key={step}
                        className="flex items-start gap-2 text-xs text-[#5C5149]"
                      >
                        <span className="mt-0.5 font-mono text-[10px] font-semibold text-[#B68D4C]">
                          0{idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#F0E8DC] pt-4">
                  <span className="font-mono text-base font-semibold text-[#1D1714] tabular-nums">
                    {formatVnd(service.price)}
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleService(service.id)}
                    aria-pressed={isSelected}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      isSelected
                        ? "bg-[#1D1714] text-[#FAF6F0] hover:bg-[#3A2E28]"
                        : "bg-[#F3ECE1] text-[#1D1714] hover:bg-[#B68D4C] hover:text-white"
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Đã chọn</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        <span>Chọn vào gói</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Sticky Service Estimator Summary Bar */}
        <div className="mt-8 rounded-[22px] border border-[#D9CEBF] bg-[#1D1714] p-5 text-[#FAF6F0] shadow-[0_20px_50px_rgba(29,23,20,0.16)] sm:px-7 sm:py-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <div>
                <p className="text-[10.5px] tracking-[0.16em] text-[#D7BE94] uppercase">
                  Gói dịch vụ đang chọn
                </p>
                <p className="mt-0.5 text-sm font-medium">
                  {selectedServices.length} dịch vụ chính
                  {selectedAddOns.length > 0
                    ? ` + ${selectedAddOns.length} phụ chọn`
                    : ""}
                </p>
              </div>
              <div className="h-7 w-px bg-white/15 hidden sm:block" />
              <div>
                <p className="text-[10.5px] tracking-[0.16em] text-[#D7BE94] uppercase">
                  Tổng thời lượng
                </p>
                <p className="mt-0.5 font-mono text-sm font-semibold">
                  {computeDurationLabel(totalDurationMinutes)}
                </p>
              </div>
              <div className="h-7 w-px bg-white/15 hidden sm:block" />
              <div>
                <p className="text-[10.5px] tracking-[0.16em] text-[#D7BE94] uppercase">
                  Tạm tính
                </p>
                <p className="mt-0.5 font-mono text-base font-semibold text-[#E8CE95] tabular-nums">
                  {formatVnd(totalAmountVnd)}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="rounded-full border border-white/25 px-4 py-2.5 text-xs font-semibold text-[#FAF6F0] transition-colors hover:border-[#E8CE95] hover:text-[#E8CE95]"
              >
                Tùy chỉnh Add-on
              </button>
              <a
                href="#dat-lich"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#B68D4C] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#9B7538]"
              >
                <span>Đặt lịch với gói này</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HYGIENE STANDARDS SECTION */}
      <section className="border-y border-[#E6DDD0] bg-white">
        <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-8 sm:py-18 lg:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8F6A2E] uppercase">
                Cam kết an toàn & vệ sinh
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-[#1D1714] sm:text-3xl">
                Quy trình tiệt trùng 3 bước chuẩn phòng khám.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F3ECE1] px-3.5 py-1.5 text-xs font-semibold text-[#8F6A2E]">
              <ShieldCheck className="h-4 w-4" />
              <span>Mở túi tiệt trùng mới trước mặt khách</span>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {HYGIENE_STANDARDS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#E6DDD0] bg-[#FAF6F0] p-6"
              >
                <span className="font-mono text-xs font-semibold text-[#B68D4C]">
                  BƯỚC {item.step}
                </span>
                <h3 className="mt-2 text-base font-bold text-[#1D1714]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5149]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FEATURE 3: ĐẶT LỊCH VIP & XUẤT THẺ HẸN (#dat-lich) */}
      <section
        id="dat-lich"
        className="mx-auto max-w-[1320px] scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24 lg:px-10"
      >
        <div className="grid gap-8 rounded-[30px] border border-[#E6DDD0] bg-white p-5 shadow-[0_24px_60px_rgba(29,23,20,0.06)] sm:p-9 lg:grid-cols-12 lg:p-11">
          {/* Left Summary Column */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8F6A2E] uppercase">
                Đặt lịch VIP trực tuyến
              </p>
              <h2 className="mt-2 font-serif text-3xl leading-tight font-medium text-[#1D1714]">
                Giữ ghế riêng & nghệ nhân cho buổi hẹn của bạn.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C5149]">
                Không cần đặt cọc trước. Miễn phí dời lịch trước 2 tiếng và bảo
                hành bong tróc trong 10 ngày.
              </p>
            </div>

            {/* Synced Nail Preset Card */}
            <div className="rounded-2xl border border-[#E6DDD0] bg-[#FAF6F0] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10.5px] font-semibold tracking-[0.14em] text-[#8F6A2E] uppercase">
                  Mẫu móng từ Studio
                </span>
                <a
                  href="#thu-mau"
                  className="text-[11px] font-semibold text-[#1D1714] underline decoration-[#B68D4C] underline-offset-4"
                >
                  Đổi mẫu khác
                </a>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <span
                  className="h-9 w-9 shrink-0 rounded-full border border-[#1D1714]/15 shadow-xs"
                  style={{ backgroundColor: appliedPreset.hex }}
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#1D1714]">
                    {appliedPreset.shadeName}
                  </p>
                  <p className="truncate text-xs text-[#5C5149]">
                    Dáng {appliedPreset.shapeLabel} · {appliedPreset.finishLabel}
                    {appliedPreset.frenchTipId !== "none"
                      ? ` · French ${appliedPreset.frenchTipLabel}`
                      : ""}
                  </p>
                </div>
              </div>
            </div>

            {/* Synced Service Package Card */}
            <div className="rounded-2xl border border-[#E6DDD0] bg-[#FAF6F0] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10.5px] font-semibold tracking-[0.14em] text-[#8F6A2E] uppercase">
                  Gói dịch vụ đã chọn
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="text-[11px] font-semibold text-[#1D1714] underline decoration-[#B68D4C] underline-offset-4"
                >
                  Chỉnh sửa gói
                </button>
              </div>

              {selectedServices.length === 0 && selectedAddOns.length === 0 ? (
                <p className="mt-2.5 text-xs text-[#5C5149]">
                  Chưa chọn dịch vụ — tiệm sẽ tư vấn gói phù hợp khi bạn đến
                  (ước tính 60 phút).
                </p>
              ) : (
                <div className="mt-3 space-y-1.5">
                  {selectedServices.map((srv) => (
                    <div
                      key={srv.id}
                      className="flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="truncate text-[#1D1714]">
                        • {srv.name}
                      </span>
                      <span className="shrink-0 font-mono text-[#5C5149]">
                        {formatVnd(srv.price)}
                      </span>
                    </div>
                  ))}
                  {selectedAddOns.map((ao) => (
                    <div
                      key={ao.id}
                      className="flex items-center justify-between gap-2 text-xs text-[#5C5149]"
                    >
                      <span className="truncate">+ {ao.name}</span>
                      <span className="shrink-0 font-mono">
                        {formatVnd(ao.price)}
                      </span>
                    </div>
                  ))}
                  <div className="mt-2.5 flex items-center justify-between border-t border-[#E6DDD0] pt-2.5 text-xs">
                    <span className="font-mono text-[#5C5149]">
                      Thời lượng: {computeDurationLabel(totalDurationMinutes)}
                    </span>
                    <span className="font-mono text-sm font-bold text-[#1D1714]">
                      {formatVnd(totalAmountVnd)}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Selected Branch Address Info */}
            <div className="space-y-2 border-t border-[#F0E8DC] pt-4 text-xs text-[#5C5149]">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B68D4C]" />
                <span>{activeBranch.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 shrink-0 text-[#B68D4C]" />
                <span>{activeBranch.hours}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#B68D4C]" />
                <span>Hotline chi nhánh: {activeBranch.phone}</span>
              </p>
            </div>
          </div>

          {/* Right Booking Form or VIP Appointment Pass */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {bookingCode ? (
                <motion.div
                  key="vip-pass"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: EASE_LUXURY }}
                  className="rounded-[26px] border border-[#CBB286] bg-gradient-to-br from-[#FAF6F0] via-white to-[#F3ECE1] p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1D1714] px-3.5 py-1 text-[11px] font-semibold text-[#FAF6F0]">
                      <Award className="h-3.5 w-3.5 text-[#E8CE95]" />
                      <span>Thẻ Hẹn VIP Đã Xác Nhận</span>
                    </span>
                    <span className="font-mono text-xs text-[#8F6A2E]">
                      {activeBranch.name}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E6DDD0] bg-white px-5 py-4">
                    <div>
                      <p className="text-[10.5px] font-semibold tracking-[0.14em] text-[#5C5149] uppercase">
                        Mã lịch hẹn của bạn
                      </p>
                      <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-[#1D1714]">
                        {bookingCode}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#D4C6B3] bg-[#FAF6F0] px-4 py-2 text-xs font-semibold text-[#1D1714] transition-colors hover:border-[#B68D4C] hover:bg-[#B68D4C] hover:text-white"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Đã sao chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Sao chép mã hẹn</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-5 grid gap-3 text-xs sm:grid-cols-2">
                    <div className="rounded-xl bg-white/80 p-3.5">
                      <span className="text-[#5C5149]">Khách hàng</span>
                      <p className="mt-1 text-sm font-semibold text-[#1D1714]">
                        {customerName} · {customerPhone}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/80 p-3.5">
                      <span className="text-[#5C5149]">Thời gian hẹn</span>
                      <p className="mt-1 font-mono text-sm font-semibold text-[#1D1714]">
                        {bookingDate} · {effectiveBookingSlot} →{" "}
                        {computeEndTimeLabel(
                          effectiveBookingSlot,
                          effectiveSlotDuration
                        )}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/80 p-3.5">
                      <span className="text-[#5C5149]">Nghệ nhân phụ trách</span>
                      <p className="mt-1 text-sm font-semibold text-[#1D1714]">
                        {selectedArtistObj
                          ? `${selectedArtistObj.name} (${selectedArtistObj.role})`
                          : "Tiệm sắp xếp nghệ nhân phù hợp"}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/80 p-3.5">
                      <span className="text-[#5C5149]">Mẫu móng & dự kiến</span>
                      <p className="mt-1 text-sm font-semibold text-[#1D1714]">
                        {appliedPreset.shadeName} ({appliedPreset.shapeLabel}) ·{" "}
                        <span className="font-mono text-[#8F6A2E]">
                          {formatVnd(totalAmountVnd)}
                        </span>
                      </p>
                    </div>
                  </div>

                  {customerNote.trim() && (
                    <p className="mt-4 rounded-xl bg-white/80 px-4 py-2.5 text-xs text-[#5C5149]">
                      Ghi chú riêng: {customerNote}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => setBookingCode(null)}
                    className="mt-6 rounded-full bg-[#1D1714] px-6 py-2.5 text-xs font-semibold text-[#FAF6F0] transition-colors hover:bg-[#3A2E28]"
                  >
                    Đặt thêm lịch khác
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleBookingSubmit}
                  className="space-y-6"
                >
                  {/* Step 1: Salon Branch */}
                  <div>
                    <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#1D1714]">
                      <Building2 className="h-3.5 w-3.5 text-[#B68D4C]" />
                      <span>1. Chọn chi nhánh</span>
                    </span>
                    <div className="grid gap-2.5 sm:grid-cols-3">
                      {SALON_BRANCHES.map((branch) => {
                        const active = branch.id === selectedBranchId;
                        return (
                          <button
                            key={branch.id}
                            type="button"
                            onClick={() => setSelectedBranchId(branch.id)}
                            className={`rounded-2xl border p-3.5 text-left transition-all ${
                              active
                                ? "border-[#B68D4C] bg-[#FAF6F0] ring-1 ring-[#B68D4C]"
                                : "border-[#E6DDD0] bg-white hover:border-[#C9B8A3]"
                            }`}
                          >
                            <span className="block text-xs font-bold text-[#1D1714]">
                              {branch.name}
                            </span>
                            <span className="mt-0.5 block text-[11px] text-[#5C5149]">
                              {branch.district}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Master Artist */}
                  <div>
                    <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#1D1714]">
                      <UserCheck className="h-3.5 w-3.5 text-[#B68D4C]" />
                      <span>2. Chọn Master Artist</span>
                    </span>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {MASTER_ARTISTS.map((artist) => {
                        const active = artist.id === selectedArtistId;
                        return (
                          <button
                            key={artist.id}
                            type="button"
                            onClick={() => setSelectedArtistId(artist.id)}
                            className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition-all ${
                              active
                                ? "border-[#B68D4C] bg-[#FAF6F0] ring-1 ring-[#B68D4C]"
                                : "border-[#E6DDD0] bg-white hover:border-[#C9B8A3]"
                            }`}
                          >
                            <SafeImage
                              src={withBasePath(artist.avatar)}
                              alt={artist.name}
                              containerClassName="h-12 w-12 shrink-0 rounded-full border border-[#E6DDD0]"
                              className="h-full w-full object-cover"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-1">
                                <span className="truncate text-xs font-bold text-[#1D1714]">
                                  {artist.name}
                                </span>
                                <span className="inline-flex items-center gap-0.5 font-mono text-[10.5px] font-semibold text-[#8F6A2E]">
                                  <Star className="h-2.5 w-2.5 fill-[#B68D4C] text-[#B68D4C]" />
                                  {artist.rating}
                                </span>
                              </div>
                              <p className="truncate text-[11px] font-medium text-[#8F6A2E]">
                                {artist.role} · {artist.experienceYears} năm
                              </p>
                              <p className="truncate text-[10.5px] text-[#5C5149]">
                                {artist.specialty}
                              </p>
                            </div>
                          </button>
                        );
                      })}

                      <button
                        type="button"
                        onClick={() => setSelectedArtistId("auto")}
                        className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition-all ${
                          selectedArtistId === "auto"
                            ? "border-[#B68D4C] bg-[#FAF6F0] ring-1 ring-[#B68D4C]"
                            : "border-[#E6DDD0] bg-white hover:border-[#C9B8A3]"
                        }`}
                      >
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F3ECE1] text-[#8F6A2E]">
                          <Sparkles className="h-5 w-5" />
                        </span>
                        <div>
                          <span className="block text-xs font-bold text-[#1D1714]">
                            Tiệm sắp xếp nghệ nhân phù hợp
                          </span>
                          <span className="mt-0.5 block text-[11px] text-[#5C5149]">
                            Ưu tiên thợ rảnh khớp đúng mẫu & khung giờ đã chọn
                          </span>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Step 3: Date & Time Slots */}
                  <div className="grid gap-5 sm:grid-cols-12">
                    <div className="sm:col-span-4">
                      <label
                        htmlFor="nha-booking-date"
                        className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#1D1714]"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#B68D4C]" />
                        <span>3. Ngày hẹn</span>
                      </label>
                      <input
                        id="nha-booking-date"
                        type="date"
                        value={bookingDate}
                        onChange={(event) => setBookingDate(event.target.value)}
                        className="w-full rounded-xl border border-[#E6DDD0] bg-[#FAF6F0] px-3.5 py-2.5 font-mono text-xs font-medium text-[#1D1714] focus:border-[#B68D4C] focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-8">
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-[#1D1714]">
                          <Clock className="h-3.5 w-3.5 text-[#B68D4C]" />
                          <span>4. Khung giờ (đóng cửa 21:00)</span>
                        </span>
                        <span className="font-mono text-[11px] text-[#8F6A2E]">
                          Dự kiến: {effectiveBookingSlot} →{" "}
                          {computeEndTimeLabel(
                            effectiveBookingSlot,
                            effectiveSlotDuration
                          )}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {TIME_SLOTS.map((slot) => {
                          const viable = isSlotViable(
                            slot,
                            effectiveSlotDuration,
                            21
                          );
                          const isBusy = activeBranch.busySlots.includes(slot);
                          const disabled = !viable || isBusy;
                          const active = effectiveBookingSlot === slot;
                          const endLabel = computeEndTimeLabel(
                            slot,
                            effectiveSlotDuration
                          );
                          return (
                            <button
                              key={slot}
                              type="button"
                              disabled={disabled}
                              onClick={() => setBookingSlot(slot)}
                              className={`rounded-xl border px-2.5 py-2 text-left transition-all ${
                                disabled
                                  ? "cursor-not-allowed border-[#EFE8DE] bg-[#F7F3EC] text-[#A3988C]"
                                  : active
                                    ? "border-[#1D1714] bg-[#1D1714] text-[#FAF6F0]"
                                    : "border-[#E6DDD0] bg-[#FAF6F0] text-[#1D1714] hover:border-[#B68D4C]"
                              }`}
                            >
                              <span className="block font-mono text-xs font-semibold">
                                {slot}
                              </span>
                              <span
                                className={`block font-mono text-[10px] ${
                                  disabled
                                    ? "text-[#A3988C]"
                                    : active
                                      ? "text-[#E8CE95]"
                                      : "text-[#5C5149]"
                                }`}
                              >
                                {!viable
                                  ? "Quá giờ 21:00"
                                  : isBusy
                                    ? "Đã kín lịch"
                                    : `→ ${endLabel}`}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Step 4: Guest Info */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="nha-customer-name"
                        className="mb-1.5 block text-xs font-semibold text-[#1D1714]"
                      >
                        Họ và tên
                      </label>
                      <input
                        id="nha-customer-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(event) =>
                          setCustomerName(event.target.value)
                        }
                        placeholder="Ví dụ: Nguyễn Ngọc Mai"
                        className="w-full rounded-xl border border-[#E6DDD0] bg-[#FAF6F0] px-4 py-2.5 text-sm text-[#1D1714] placeholder:text-[#9C9084] focus:border-[#B68D4C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="nha-customer-phone"
                        className="mb-1.5 block text-xs font-semibold text-[#1D1714]"
                      >
                        Số điện thoại
                      </label>
                      <input
                        id="nha-customer-phone"
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(event) =>
                          setCustomerPhone(event.target.value)
                        }
                        placeholder="090x xxx xxx"
                        className="w-full rounded-xl border border-[#E6DDD0] bg-[#FAF6F0] px-4 py-2.5 font-mono text-sm text-[#1D1714] placeholder:font-sans placeholder:text-[#9C9084] focus:border-[#B68D4C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="nha-customer-note"
                      className="mb-1.5 block text-xs font-semibold text-[#1D1714]"
                    >
                      Ghi chú thêm (tùy chọn)
                    </label>
                    <input
                      id="nha-customer-note"
                      type="text"
                      value={customerNote}
                      onChange={(event) => setCustomerNote(event.target.value)}
                      placeholder="Ví dụ: Cần tháo sơn cũ, thích trà hoa cúc ít ngọt..."
                      className="w-full rounded-xl border border-[#E6DDD0] bg-[#FAF6F0] px-4 py-2.5 text-sm text-[#1D1714] placeholder:text-[#9C9084] focus:border-[#B68D4C] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1D1714] py-3.5 text-xs font-semibold text-[#FAF6F0] transition-colors hover:bg-[#3A2E28]"
                  >
                    <span>Xác nhận & Xuất Thẻ Hẹn VIP</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 8. ESPRESSO FOOTER (#1D1714) */}
      <footer className="bg-[#1D1714] py-12 text-[#FAF6F0]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 border-b border-white/10 pb-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <span className="font-serif text-3xl font-semibold italic">
                Nhã.
              </span>
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#C7BDB2]">
                Tiệm Nail Nghệ Thuật & Dưỡng Tay Cao Cấp phong cách Quiet
                Luxury. Chăm chút từng đầu ngón tay bằng sự tĩnh tại và chuẩn
                mực y khoa.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-3 md:col-span-8">
              {SALON_BRANCHES.map((branch) => (
                <div key={branch.id}>
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#E8CE95] uppercase">
                    {branch.name}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#D8CFC5]">
                    {branch.address}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-[#A89E93]">
                    {branch.phone} · {branch.hours}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-col items-center justify-between gap-3 text-[11px] text-[#A89E93] sm:flex-row">
            <p>© 2026 Nhã Nail Atelier. Bảo lưu mọi quyền.</p>
            <div className="flex items-center gap-5">
              <a href="#thu-mau" className="hover:text-[#FAF6F0]">
                Studio thử màu
              </a>
              <a href="#bang-dich-vu" className="hover:text-[#FAF6F0]">
                Bảng dịch vụ
              </a>
              <a href="#dat-lich" className="hover:text-[#FAF6F0]">
                Đặt lịch VIP
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* SERVICE PACKAGE DRAWER */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gói dịch vụ đã chọn"
          className="fixed inset-0 z-50 flex justify-end bg-[#1D1714]/50 backdrop-blur-xs"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col bg-[#FAF6F0] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E6DDD0] bg-white px-6 py-5">
              <div>
                <h3 className="font-serif text-lg font-medium text-[#1D1714]">
                  Gói dịch vụ đã chọn (
                  {selectedServices.length + selectedAddOns.length})
                </h3>
                <p className="text-xs text-[#5C5149]">
                  Tự động cộng dồn thời gian & đồng bộ vào lịch hẹn VIP
                </p>
              </div>
              <button
                type="button"
                aria-label="Đóng gói dịch vụ"
                onClick={() => setDrawerOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6DDD0] text-[#5C5149] hover:border-[#1D1714] hover:text-[#1D1714]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
              {/* Selected Main Services */}
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#8F6A2E] uppercase">
                  Dịch vụ chính ({selectedServices.length})
                </p>
                {selectedServices.length === 0 ? (
                  <p className="mt-2 rounded-2xl border border-dashed border-[#D9CEBF] bg-white p-4 text-xs text-[#5C5149]">
                    Bạn chưa chọn dịch vụ chính nào. Hãy chọn từ Thực đơn bên
                    ngoài.
                  </p>
                ) : (
                  <div className="mt-2.5 space-y-2.5">
                    {selectedServices.map((srv) => (
                      <div
                        key={srv.id}
                        className="flex items-start justify-between gap-3 rounded-2xl border border-[#E6DDD0] bg-white p-3.5"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#1D1714]">
                            {srv.name}
                          </p>
                          <p className="mt-1 font-mono text-[11px] text-[#5C5149]">
                            {srv.durationMinutes} phút · {formatVnd(srv.price)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleService(srv.id)}
                          aria-label={`Xóa ${srv.name}`}
                          className="rounded-full p-1 text-[#9C9084] hover:bg-[#F3ECE1] hover:text-[#1D1714]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Add-On Options */}
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#8F6A2E] uppercase">
                  Phụ chọn chăm sóc thêm (Add-on)
                </p>
                <div className="mt-2.5 space-y-2">
                  {NAIL_ADD_ONS.map((addOn) => {
                    const active = selectedAddOnIds.includes(addOn.id);
                    return (
                      <button
                        key={addOn.id}
                        type="button"
                        onClick={() => toggleAddOn(addOn.id)}
                        className={`flex w-full items-start justify-between gap-3 rounded-2xl border p-3.5 text-left transition-colors ${
                          active
                            ? "border-[#B68D4C] bg-white ring-1 ring-[#B68D4C]"
                            : "border-[#E6DDD0] bg-white/70 hover:border-[#C9B8A3]"
                        }`}
                      >
                        <div>
                          <p className="text-xs font-semibold text-[#1D1714]">
                            {addOn.name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#5C5149]">
                            {addOn.description}
                          </p>
                          <p className="mt-1 font-mono text-[11px] text-[#8F6A2E]">
                            +{addOn.durationMinutes} phút ·{" "}
                            {formatVnd(addOn.price)}
                          </p>
                        </div>
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            active
                              ? "border-[#1D1714] bg-[#1D1714] text-white"
                              : "border-[#CBBBA4] bg-white"
                          }`}
                        >
                          {active && <Check className="h-3 w-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="border-t border-[#E6DDD0] bg-white px-6 py-5">
              <div className="flex items-center justify-between text-xs text-[#5C5149]">
                <span>Tổng thời lượng dự kiến</span>
                <span className="font-mono font-semibold text-[#1D1714]">
                  {computeDurationLabel(totalDurationMinutes)}
                </span>
              </div>
              <div className="mt-1.5 flex items-center justify-between text-sm">
                <span className="font-medium text-[#5C5149]">Tổng tạm tính</span>
                <span className="font-mono text-lg font-bold text-[#1D1714]">
                  {formatVnd(totalAmountVnd)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  document
                    .getElementById("dat-lich")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#1D1714] py-3 text-xs font-semibold text-[#FAF6F0] transition-colors hover:bg-[#3A2E28]"
              >
                <span>Tiếp tục đặt lịch với gói này</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUBTLE TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#B68D4C]/40 bg-[#1D1714] px-5 py-2.5 text-xs font-medium text-[#FAF6F0] shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
