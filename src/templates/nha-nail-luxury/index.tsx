"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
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
  Quote,
  ShieldCheck,
  ShoppingBag,
  Star,
  Trash2,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { SafeImage } from "@/components/ui/SafeImage";
import { formatVnd, withBasePath } from "@/lib/paths";
import {
  COMPLETED_NAIL_WORKS,
  computeDurationLabel,
  computeEndTimeLabel,
  FRENCH_TIP_OPTIONS,
  HYGIENE_STANDARDS,
  isSlotViable,
  MASTER_ARTISTS,
  NAIL_ADD_ONS,
  NAIL_FINISHES,
  NAIL_NAV_ITEMS,
  NAIL_SERVICES,
  NAIL_SHADES,
  NAIL_SHAPES,
  SALON_BRANCHES,
  SALON_TESTIMONIALS,
  SERVICE_CATEGORIES,
  SKIN_TONES,
  TIME_SLOTS,
  WORK_CATEGORIES,
  type CompletedNailWork,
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
        fill={active ? "#0D0D0D" : "#F5F5F5"}
        stroke={active ? "#0D0D0D" : "#A3A3A3"}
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
    <div className="flex flex-col overflow-hidden border border-dashed border-[#D4D4D4] bg-[#FAFAFA]">
      <div className="relative flex items-center justify-center px-4 py-5 sm:px-8 sm:py-8">
        <svg
          role="img"
          aria-label={`Mô phỏng bàn tay với dáng móng ${shapeId} và màu sơn ${shade.name}`}
          viewBox="0 0 420 450"
          className="relative z-10 h-auto w-full max-w-[320px] drop-shadow-[0_20px_32px_rgba(13,13,13,0.1)] sm:max-w-[365px]"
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
              <stop
                offset="32%"
                stopColor={shade.secondaryHex}
                stopOpacity="0.45"
              />
              <stop
                offset="50%"
                stopColor={shade.highlightHex}
                stopOpacity="0.95"
              />
              <stop
                offset="68%"
                stopColor={shade.secondaryHex}
                stopOpacity="0.45"
              />
              <stop offset="100%" stopColor={shade.hex} stopOpacity="0" />
            </linearGradient>

            <radialGradient id="nha-pearl-sheen" cx="42%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
              <stop
                offset="48%"
                stopColor={shade.highlightHex}
                stopOpacity="0.34"
              />
              <stop
                offset="100%"
                stopColor={shade.secondaryHex}
                stopOpacity="0.18"
              />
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

          {/* Architectural studio backdrop ring */}
          <circle
            cx="210"
            cy="228"
            r="178"
            fill="none"
            stroke="#D4D4D4"
            strokeWidth="1"
            strokeDasharray="4 5"
          />

          {/* Wrist & Palm */}
          <path
            d="M150 444 L145 344 C132 324 118 308 112 288 C108 265 128 250 144 252 L286 254 C306 254 328 268 328 294 C328 320 310 344 294 362 L288 444 Z"
            fill="url(#nha-palm-grad)"
            stroke={skinTone.strokeHex}
            strokeWidth="1.2"
          />

          {/* Subtle delicate bracelet on wrist */}
          <path
            d="M148 398 Q217 412 288 396"
            fill="none"
            stroke="#0D0D0D"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.4"
          />
          <circle
            cx="218"
            cy="405"
            r="3.2"
            fill="#FFFFFF"
            stroke="#0D0D0D"
            strokeWidth="1.1"
          />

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
                <path
                  d={finger.fingerPath}
                  fill="url(#nha-palm-grad)"
                  stroke={skinTone.strokeHex}
                  strokeWidth="1.15"
                />
                <path
                  d={`M ${finger.cx - 8} ${finger.knuckleY} Q ${finger.cx} ${finger.knuckleY + 3} ${finger.cx + 8} ${finger.knuckleY}`}
                  fill="none"
                  stroke={skinTone.knuckleHex}
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.65"
                />

                <g
                  transform={`translate(${finger.cx}, ${finger.cy}) rotate(${finger.rotate})`}
                >
                  <defs>
                    <clipPath id={clipId}>
                      <path d={bodyPath} />
                    </clipPath>
                  </defs>

                  <path
                    d={bodyPath}
                    transform="translate(0, 2)"
                    fill="rgba(13, 13, 13, 0.14)"
                  />

                  <path d={bodyPath} fill="url(#nha-nail-base)" />

                  <g clipPath={`url(#${clipId})`}>
                    {isCatEye && (
                      <path d={bodyPath} fill="url(#nha-cateye-beam)" />
                    )}

                    {isPearl && (
                      <path d={bodyPath} fill="url(#nha-pearl-sheen)" />
                    )}

                    {isShimmer && (
                      <g opacity="0.88">
                        <circle
                          cx="-4"
                          cy="-12"
                          r="1.1"
                          fill={shade.highlightHex}
                        />
                        <circle
                          cx="5"
                          cy="-6"
                          r="0.9"
                          fill={shade.highlightHex}
                        />
                        <circle cx="-2" cy="4" r="1.2" fill="#FFFFFF" />
                        <circle
                          cx="4"
                          cy="10"
                          r="0.85"
                          fill={shade.highlightHex}
                        />
                        <circle cx="-6" cy="-2" r="0.75" fill="#FFFFFF" />
                        <circle cx="2" cy="-16" r="1" fill="#FFFFFF" />
                      </g>
                    )}

                    {isMatte && (
                      <path d={bodyPath} fill="url(#nha-matte-velvet)" />
                    )}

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

                    <ellipse
                      cx="0"
                      cy={finger.height * 0.44}
                      rx={finger.width * 0.32}
                      ry="4.2"
                      fill="rgba(255,255,255,0.16)"
                    />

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

                  <path
                    d={bodyPath}
                    fill="none"
                    stroke={
                      isMatte
                        ? "rgba(13, 13, 13, 0.22)"
                        : "rgba(255, 255, 255, 0.5)"
                    }
                    strokeWidth="0.9"
                  />
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Status bar placed cleanly BELOW SVG so it never overlaps on mobile */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[#D4D4D4] bg-white px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className="h-4 w-4 shrink-0 rounded-full border border-[#0D0D0D]/20"
            style={{ backgroundColor: shade.hex }}
          />
          <div className="min-w-0">
            <span className="block truncate text-xs font-semibold text-[#0D0D0D]">
              {shade.name}
            </span>
            <span className="block truncate text-[11px] text-[#525252]">
              {NAIL_FINISHES[shade.finish].name}
            </span>
          </div>
        </div>
        <span className="shrink-0 border border-dashed border-[#D4D4D4] bg-[#FAFAFA] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0D0D0D]">
          {NAIL_SHAPES.find((s) => s.id === shapeId)?.name}
        </span>
      </div>
    </div>
  );
}

export function NhaNailLuxuryTemplate() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Completed nail works filter
  const [activeWorkCat, setActiveWorkCat] = useState<
    "tat-ca" | CompletedNailWork["category"]
  >("tat-ca");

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

  const visibleWorks = useMemo(() => {
    if (activeWorkCat === "tat-ca") return COMPLETED_NAIL_WORKS;
    return COMPLETED_NAIL_WORKS.filter((w) => w.category === activeWorkCat);
  }, [activeWorkCat]);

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
    showToast(
      `Đã đồng bộ mẫu "${activeShade.name}" (${activeShape.name}) vào lịch hẹn`
    );
    document.getElementById("dat-lich")?.scrollIntoView({ behavior: "smooth" });
  };

  const applyWorkPreset = (
    work: CompletedNailWork,
    target: "thu-mau" | "dat-lich"
  ) => {
    setSelectedShapeId(work.preset.shapeId);
    setSelectedShadeId(work.preset.shadeId);
    setSelectedFrenchId(work.preset.frenchTip);
    const shadeObj = NAIL_SHADES.find((s) => s.id === work.preset.shadeId);
    const shapeObj = NAIL_SHAPES.find((s) => s.id === work.preset.shapeId);
    const frenchObj = FRENCH_TIP_OPTIONS.find(
      (f) => f.id === work.preset.frenchTip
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
    if (
      target === "dat-lich" &&
      !selectedServiceIds.includes(work.recommendedServiceId)
    ) {
      setSelectedServiceIds((prev) => [...prev, work.recommendedServiceId]);
    }
    showToast(
      target === "thu-mau"
        ? `Đang thử mẫu ${work.code} trên Studio`
        : `Đã chọn mẫu ${work.code} vào lịch hẹn`
    );
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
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

  const totalBagCount = selectedServices.length + selectedAddOns.length;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FFFFFF] font-sans text-[#0D0D0D] antialiased selection:bg-[#0D0D0D] selection:text-white">
      {/* 1. TOP INFO STRIP: ADDRESS, WORKING HOURS & HOTLINE */}
      <div className="border-b border-dashed border-[#D4D4D4] bg-[#FAFAFA] text-[11px] text-[#525252]">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-2 sm:px-8 lg:px-10">
          <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#0D0D0D]">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">
                3 Chi nhánh: Thảo Điền · Đồng Khởi (Q.1) · Tây Hồ (HN)
              </span>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono">
            <span className="inline-flex items-center gap-1.5 text-[#0D0D0D]">
              <Clock className="h-3 w-3 shrink-0" />
              09:30 – 21:00 (Thứ 2 – CN)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3 w-3 shrink-0" />
              028 3898 6168
            </span>
          </div>
        </div>
      </div>

      {/* 2. STICKY PURE WHITE ARCHITECTURAL HEADER */}
      <header className="sticky top-0 z-40 border-b border-dashed border-[#D4D4D4] bg-[#FFFFFF]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-2 px-4 sm:h-18 sm:gap-4 sm:px-8 lg:px-10">
          <a
            href="#trang-chu"
            className="flex min-w-0 items-baseline gap-2"
          >
            <span className="font-serif text-[26px] leading-none font-semibold tracking-tight text-[#0D0D0D] italic sm:text-[28px]">
              Nhã.
            </span>
            <span className="hidden text-[10px] font-semibold tracking-[0.2em] text-[#525252] uppercase sm:inline">
              Nail Atelier
            </span>
          </a>

          <nav
            aria-label="Điều hướng Nhã Nail Atelier"
            className="hidden items-center gap-7 text-[13px] font-medium text-[#525252] md:flex lg:gap-9"
          >
            {NAIL_NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[#0D0D0D]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 border border-dashed border-[#0D0D0D] bg-white px-2.5 py-2 text-xs font-semibold text-[#0D0D0D] transition-colors hover:bg-[#0D0D0D] hover:text-white sm:px-3.5"
            >
              <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
              <span className="sm:hidden">Gói ({totalBagCount})</span>
              <span className="hidden sm:inline">Gói dịch vụ</span>
              <span className="hidden h-4.5 min-w-[18px] items-center justify-center bg-[#0D0D0D] px-1 font-mono text-[10px] text-white sm:inline-flex">
                {totalBagCount}
              </span>
            </button>

            <a
              href="#dat-lich"
              className="hidden bg-[#0D0D0D] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#262626] sm:inline-flex"
            >
              Đặt lịch ngay
            </a>

            <button
              type="button"
              aria-label={mobileMenuOpen ? "Đóng menu" : "Mở menu"}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex h-9 w-9 shrink-0 items-center justify-center border border-dashed border-[#D4D4D4] bg-white text-[#0D0D0D] md:hidden"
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
          <div className="border-t border-dashed border-[#D4D4D4] bg-white px-4 py-4 md:hidden">
            <nav className="flex flex-col divide-y divide-dashed divide-[#E5E5E5] text-sm font-medium text-[#0D0D0D]">
              {NAIL_NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 hover:text-[#525252]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <a
              href="#dat-lich"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 flex w-full items-center justify-center bg-[#0D0D0D] py-2.5 text-xs font-semibold text-white"
            >
              Đặt lịch VIP ngay
            </a>
          </div>
        )}
      </header>

      {/* 3. HERO BENTO 12-COLUMN ARCHITECTURAL GRID */}
      <section
        id="trang-chu"
        className="border-b border-dashed border-[#D4D4D4] bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-0 lg:border lg:border-dashed lg:border-[#D4D4D4]">
            {/* Left Bento Cell: Editorial Copy + CTAs + 3 Fact Cells */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_LUXURY }}
              className="flex flex-col justify-between lg:col-span-7 lg:border-r lg:border-dashed lg:border-[#D4D4D4]"
            >
              <div className="lg:p-10">
                <div className="inline-flex items-center gap-2 border border-dashed border-[#D4D4D4] bg-[#FAFAFA] px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#0D0D0D] uppercase">
                  <span className="h-1.5 w-1.5 bg-[#0D0D0D]" />
                  <span>Tiệm Nail Nghệ Thuật · Sơn Gel Nhật</span>
                </div>

                <h1 className="mt-5 font-serif text-[2.25rem] leading-[1.1] font-medium tracking-[-0.02em] text-[#0D0D0D] sm:text-5xl lg:text-[3.4rem]">
                  Bảng giá minh bạch,{" "}
                  <span className="italic underline decoration-[#D4D4D4] decoration-dashed underline-offset-8">
                    mẫu làm thực tế
                  </span>{" "}
                  & chuẩn sạch y khoa.
                </h1>

                <p className="mt-5 max-w-[540px] text-[15px] leading-[1.75] text-[#525252] sm:text-base">
                  Tại <strong className="font-semibold text-[#0D0D0D]">Nhã</strong>,
                  bạn xem trước bộ nail đã hoàn thiện từ khách hàng thật, đối
                  chiếu giá từng hạng mục rõ ràng và ướm thử 5 dáng móng trước
                  khi đặt ghế.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#bang-dich-vu"
                    className="group inline-flex items-center gap-2 bg-[#0D0D0D] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#262626]"
                  >
                    <span>Xem bảng giá & dịch vụ</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </a>
                  <a
                    href="#san-pham-mau"
                    className="inline-flex items-center gap-1.5 border border-dashed border-[#0D0D0D] bg-white px-5 py-3 text-xs font-semibold text-[#0D0D0D] transition-colors hover:bg-[#FAFAFA]"
                  >
                    <span>Mẫu shop đã làm</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* 3 Fact Cells */}
              <div className="mt-8 grid grid-cols-1 divide-y divide-dashed divide-[#D4D4D4] border border-dashed border-[#D4D4D4] bg-[#FAFAFA] sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-0 lg:border-x-0 lg:border-b-0">
                <div className="p-4 sm:p-5">
                  <p className="text-[10.5px] font-semibold tracking-[0.14em] text-[#525252] uppercase">
                    Dịch vụ từ
                  </p>
                  <p className="mt-1 font-mono text-lg font-bold text-[#0D0D0D] tabular-nums">
                    250.000 ₫
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#525252]">
                    Niêm yết trọn gói, 0 phụ phí
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-[10.5px] font-semibold tracking-[0.14em] text-[#525252] uppercase">
                    Giờ mở cửa
                  </p>
                  <p className="mt-1 font-mono text-lg font-bold text-[#0D0D0D]">
                    09:30 – 21:00
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#525252]">
                    Tất cả các ngày trong tuần
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-[10.5px] font-semibold tracking-[0.14em] text-[#525252] uppercase">
                    Khách hàng đánh giá
                  </p>
                  <p className="mt-1 font-mono text-lg font-bold text-[#0D0D0D]">
                    4.98★ / 2.400+
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#525252]">
                    Bảo hành bong tróc 10 ngày
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right Bento Photo Mosaic (3 images) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, ease: EASE_LUXURY }}
              className="grid grid-cols-2 gap-3 lg:col-span-5 lg:gap-0"
            >
              <div className="relative col-span-2 overflow-hidden border border-dashed border-[#D4D4D4] lg:border-0 lg:border-b lg:border-dashed">
                <SafeImage
                  src={withBasePath(
                    "/images/nha-nail-luxury/hero-manicure.webp"
                  )}
                  alt="Bộ móng sơn thạch ngọc trai hoàn thiện tại Nhã Nail Atelier"
                  priority
                  containerClassName="aspect-[16/10] w-full"
                  className="h-full w-full object-cover"
                />
                <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2 border border-dashed border-[#0D0D0D]/20 bg-white/95 px-3 py-2 backdrop-blur-sm">
                  <span className="truncate text-[11px] font-semibold text-[#0D0D0D]">
                    Mẫu thực tế #NHA-03 · Sơn thạch Nhật
                  </span>
                  <span className="shrink-0 font-mono text-[11px] font-bold text-[#0D0D0D]">
                    520.000 ₫
                  </span>
                </div>
              </div>

              <div className="overflow-hidden border border-dashed border-[#D4D4D4] lg:border-0 lg:border-r lg:border-dashed">
                <SafeImage
                  src={withBasePath(
                    "/images/nha-nail-luxury/atelier-interior.webp"
                  )}
                  alt="Không gian làm nail tĩnh tại tại Nhã"
                  containerClassName="aspect-[4/3] w-full"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="overflow-hidden border border-dashed border-[#D4D4D4] lg:border-0">
                <SafeImage
                  src={withBasePath("/images/nha-nail-luxury/spa-ritual.webp")}
                  alt="Liệu trình Spa hoa trà dưỡng tay chân"
                  containerClassName="aspect-[4/3] w-full"
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. SECTION MẪU NAIL ĐÃ LÀM & FEEDBACK KHÁCH HÀNG (#san-pham-mau) */}
      <section
        id="san-pham-mau"
        className="scroll-mt-20 border-b border-dashed border-[#D4D4D4] bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#525252] uppercase">
                01 / Bộ sưu tập thực tế & Đánh giá
              </p>
              <h2 className="mt-2 font-serif text-3xl leading-tight font-medium tracking-tight text-[#0D0D0D] sm:text-4xl">
                Mẫu nail shop đã làm & cảm nhận từ khách hàng.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {WORK_CATEGORIES.map((cat) => {
                const active = activeWorkCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveWorkCat(cat.id)}
                    className={`border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "border-[#0D0D0D] bg-[#0D0D0D] text-white"
                        : "border-dashed border-[#D4D4D4] bg-white text-[#525252] hover:border-[#0D0D0D] hover:text-[#0D0D0D]"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 12-Col Bento Grid */}
          <div className="mt-8 grid gap-4 lg:grid-cols-12">
            {visibleWorks.map((work, index) => {
              const total = visibleWorks.length;
              let spanClass = "lg:col-span-4";
              if (total === 1) {
                spanClass = "lg:col-span-12";
              } else if (total === 2) {
                spanClass = index === 0 ? "lg:col-span-7" : "lg:col-span-5";
              } else if (total === 5) {
                spanClass =
                  index === 0
                    ? "lg:col-span-7"
                    : index === 1
                      ? "lg:col-span-5"
                      : "lg:col-span-4";
              } else if (total === 4) {
                spanClass =
                  index === 0 || index === 3 ? "lg:col-span-7" : "lg:col-span-5";
              }
              const isFeaturedWide =
                total === 1 || (total >= 4 && index === 0);

              return (
                <article
                  key={work.id}
                  className={`group flex flex-col justify-between border border-dashed border-[#D4D4D4] bg-white transition-colors hover:border-[#0D0D0D] ${spanClass}`}
                >
                  <div
                    className={
                      isFeaturedWide
                        ? "grid h-full sm:grid-cols-12"
                        : "flex h-full flex-col"
                    }
                  >
                    <div
                      className={`relative overflow-hidden ${
                        isFeaturedWide
                          ? "border-b border-dashed border-[#D4D4D4] sm:col-span-6 sm:border-r sm:border-b-0"
                          : "border-b border-dashed border-[#D4D4D4]"
                      }`}
                    >
                      <SafeImage
                        src={withBasePath(work.image)}
                        alt={`${work.code} - ${work.title}`}
                        containerClassName={
                          isFeaturedWide
                            ? "aspect-[4/3] h-full w-full sm:aspect-auto"
                            : "aspect-[4/3] w-full"
                        }
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 border border-dashed border-[#0D0D0D]/20 bg-white/95 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#0D0D0D]">
                        {work.code}
                      </span>
                    </div>

                    <div
                      className={`flex min-w-0 flex-1 flex-col justify-between p-5 ${
                        isFeaturedWide ? "sm:col-span-6" : ""
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#525252]">
                          <span className="font-semibold uppercase">
                            {work.categoryLabel}
                          </span>
                          <span className="font-mono">
                            {work.durationMinutes} phút · {work.shapeLabel}
                          </span>
                        </div>

                        <h3 className="mt-2 font-serif text-xl font-medium text-[#0D0D0D] break-words">
                          {work.title}
                        </h3>

                        <div className="mt-3 flex items-center gap-2 text-xs text-[#525252]">
                          <span
                            className="h-3.5 w-3.5 shrink-0 rounded-full border border-[#0D0D0D]/20"
                            style={{ backgroundColor: work.shadeHex }}
                          />
                          <span className="truncate">
                            Thợ thực hiện: {work.artistName}
                          </span>
                        </div>

                        <blockquote className="mt-3 border-l-2 border-dashed border-[#D4D4D4] pl-3 text-xs leading-relaxed text-[#525252] italic">
                          “{work.clientQuote}”
                          <footer className="mt-1 font-sans font-semibold text-[#0D0D0D] not-italic">
                            — {work.clientName}
                          </footer>
                        </blockquote>
                      </div>

                      <div className="mt-5 border-t border-dashed border-[#D4D4D4] pt-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] text-[#525252]">
                            Giá hoàn thiện
                          </span>
                          <span className="font-mono text-base font-bold text-[#0D0D0D] tabular-nums">
                            {formatVnd(work.price)}
                          </span>
                        </div>

                        <div className="mt-3 grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => applyWorkPreset(work, "thu-mau")}
                            className="border border-dashed border-[#0D0D0D] bg-white px-2.5 py-2 text-[11.5px] font-semibold text-[#0D0D0D] transition-colors hover:bg-[#FAFAFA]"
                          >
                            Thử mẫu này
                          </button>
                          <button
                            type="button"
                            onClick={() => applyWorkPreset(work, "dat-lich")}
                            className="bg-[#0D0D0D] px-2.5 py-2 text-[11.5px] font-semibold text-white transition-colors hover:bg-[#262626]"
                          >
                            Đặt làm mẫu này
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 3-Column Client Feedback Strip */}
          <div className="mt-10 border border-dashed border-[#D4D4D4] bg-[#FAFAFA]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[#D4D4D4] px-5 py-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0D0D0D]">
                <Quote className="h-3.5 w-3.5 shrink-0" />
                <span>Feedback khách hàng thực tế tại 3 chi nhánh</span>
              </div>
              <span className="font-mono text-xs font-semibold text-[#0D0D0D]">
                4.98★ trung bình · 2.400+ lượt đánh giá
              </span>
            </div>

            <div className="grid grid-cols-1 divide-y divide-dashed divide-[#D4D4D4] md:grid-cols-3 md:divide-x md:divide-y-0">
              {SALON_TESTIMONIALS.map((review) => (
                <div
                  key={review.id}
                  className="flex min-w-0 flex-col justify-between p-5 sm:p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#0D0D0D]">
                        {review.rating} · {review.workCode}
                      </span>
                      <span className="font-mono text-[11px] text-[#525252]">
                        {review.dateLabel}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#0D0D0D]">
                      “{review.quote}”
                    </p>
                  </div>

                  <div className="mt-5 border-t border-dashed border-[#D4D4D4] pt-3.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#0D0D0D]">
                        {review.clientName}
                      </span>
                      <span className="font-mono font-bold text-[#0D0D0D] tabular-nums">
                        {formatVnd(review.amountSpent)}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-[#525252]">
                      {review.branchName} · {review.serviceSummary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SECTION BẢNG DỊCH VỤ & GIÁ CẢ (#bang-dich-vu) — ARCHITECTURAL COLUMN MATRIX */}
      <section
        id="bang-dich-vu"
        className="scroll-mt-20 border-b border-dashed border-[#D4D4D4] bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#525252] uppercase">
                02 / Bảng giá niêm yết & Tạm tính
              </p>
              <h2 className="mt-2 font-serif text-3xl leading-tight font-medium tracking-tight text-[#0D0D0D] sm:text-4xl">
                Dịch vụ minh bạch giá VND, chọn nhiều gói & Add-on.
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
                    className={`border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "border-[#0D0D0D] bg-[#0D0D0D] text-white"
                        : "border-dashed border-[#D4D4D4] bg-white text-[#525252] hover:border-[#0D0D0D] hover:text-[#0D0D0D]"
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid items-start gap-6 lg:grid-cols-12">
            {/* Left (8 cols): 2-Column Dashed Price Matrix */}
            <div className="grid gap-4 md:grid-cols-2 lg:col-span-8">
              {visibleServices.map((service) => {
                const isSelected = selectedServiceIds.includes(service.id);
                return (
                  <article
                    key={service.id}
                    className={`flex min-w-0 flex-col justify-between border p-5 transition-colors ${
                      isSelected
                        ? "border-[#0D0D0D] bg-[#FAFAFA]"
                        : "border-dashed border-[#D4D4D4] bg-white hover:border-[#0D0D0D]"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10.5px] font-semibold tracking-[0.12em] text-[#525252] uppercase">
                          {service.categoryLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 border border-dashed border-[#D4D4D4] bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-[#0D0D0D]">
                          <Clock className="h-3 w-3 shrink-0" />
                          {service.durationMinutes}p
                        </span>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="min-w-0 flex-1 font-serif text-lg font-medium text-[#0D0D0D] break-words">
                          {service.name}
                        </h3>
                        <span className="shrink-0 font-mono text-base font-bold text-[#0D0D0D] tabular-nums">
                          {formatVnd(service.price)}
                        </span>
                      </div>

                      {service.badge && (
                        <span className="mt-1.5 inline-block border border-dashed border-[#D4D4D4] bg-white px-2 py-0.5 text-[10.5px] font-semibold text-[#0D0D0D]">
                          {service.badge}
                        </span>
                      )}

                      <p className="mt-2.5 text-xs leading-relaxed text-[#525252]">
                        {service.description}
                      </p>

                      {/* Compact 4-step process */}
                      <ul className="mt-3.5 space-y-1 border-t border-dashed border-[#D4D4D4] pt-3">
                        {service.steps.map((step, idx) => (
                          <li
                            key={step}
                            className="flex min-w-0 items-start gap-2 text-[11.5px] text-[#525252]"
                          >
                            <span className="mt-0.5 shrink-0 font-mono text-[10px] font-bold text-[#0D0D0D]">
                              0{idx + 1}
                            </span>
                            <span className="min-w-0 break-words">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-dashed border-[#D4D4D4] pt-3.5">
                      <span className="font-mono text-xs text-[#525252]">
                        {isSelected ? "Đã thêm vào gói" : "Chọn nhiều dịch vụ"}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleService(service.id)}
                        aria-pressed={isSelected}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          isSelected
                            ? "bg-[#0D0D0D] text-white"
                            : "border border-dashed border-[#0D0D0D] bg-white text-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white"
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
                            <span>Chọn</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Right (4 cols): Live Estimator & Quick Add-on Column */}
            <aside className="border border-dashed border-[#0D0D0D] bg-[#FAFAFA] p-5 sm:p-6 lg:sticky lg:top-24 lg:col-span-4">
              <div className="flex items-center justify-between border-b border-dashed border-[#D4D4D4] pb-3.5">
                <div>
                  <p className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#525252] uppercase">
                    Tạm tính trực tiếp
                  </p>
                  <h3 className="mt-0.5 font-serif text-xl font-medium text-[#0D0D0D]">
                    Gói hẹn của bạn ({totalBagCount})
                  </h3>
                </div>
                <ShoppingBag className="h-5 w-5 shrink-0 text-[#0D0D0D]" />
              </div>

              {/* Selected services list */}
              <div className="mt-4 space-y-2">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#525252] uppercase">
                  Dịch vụ đã chọn ({selectedServices.length})
                </p>
                {selectedServices.length === 0 ? (
                  <p className="border border-dashed border-[#D4D4D4] bg-white p-3 text-xs text-[#525252]">
                    Chưa chọn dịch vụ chính. Bấm “+ Chọn” ở bảng bên cạnh.
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {selectedServices.map((srv) => (
                      <div
                        key={srv.id}
                        className="flex min-w-0 items-center justify-between gap-2 border border-dashed border-[#D4D4D4] bg-white px-3 py-2 text-xs"
                      >
                        <span className="min-w-0 truncate font-medium text-[#0D0D0D]">
                          {srv.name}
                        </span>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="font-mono font-semibold text-[#0D0D0D] tabular-nums">
                            {formatVnd(srv.price)}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleService(srv.id)}
                            aria-label={`Bỏ ${srv.name}`}
                            className="text-[#525252] hover:text-[#0D0D0D]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Quick Add-ons */}
              <div className="mt-5 border-t border-dashed border-[#D4D4D4] pt-4">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#525252] uppercase">
                  Tích nhanh Add-on (4 phụ chọn)
                </p>
                <div className="mt-2.5 space-y-2">
                  {NAIL_ADD_ONS.map((addOn) => {
                    const active = selectedAddOnIds.includes(addOn.id);
                    return (
                      <button
                        key={addOn.id}
                        type="button"
                        onClick={() => toggleAddOn(addOn.id)}
                        className={`flex w-full min-w-0 items-start justify-between gap-2.5 border p-2.5 text-left transition-colors ${
                          active
                            ? "border-[#0D0D0D] bg-white"
                            : "border-dashed border-[#D4D4D4] bg-white/70 hover:border-[#0D0D0D]"
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-[#0D0D0D] break-words">
                            {addOn.name}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-[#525252]">
                            +{addOn.durationMinutes}p · {formatVnd(addOn.price)}
                          </p>
                        </div>
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border ${
                            active
                              ? "border-[#0D0D0D] bg-[#0D0D0D] text-white"
                              : "border-[#A3A3A3] bg-white"
                          }`}
                        >
                          {active && <Check className="h-3 w-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Totals + CTA */}
              <div className="mt-5 border-t border-dashed border-[#0D0D0D] pt-4">
                <div className="flex items-center justify-between text-xs text-[#525252]">
                  <span>Tổng thời lượng dự kiến</span>
                  <span className="font-mono font-semibold text-[#0D0D0D]">
                    {computeDurationLabel(totalDurationMinutes)}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#0D0D0D]">
                    Tổng chi phí tạm tính
                  </span>
                  <span className="font-mono text-lg font-bold text-[#0D0D0D] tabular-nums">
                    {formatVnd(totalAmountVnd)}
                  </span>
                </div>

                <a
                  href="#dat-lich"
                  className="mt-4 flex w-full items-center justify-center gap-2 bg-[#0D0D0D] py-3 text-xs font-semibold text-white transition-colors hover:bg-[#262626]"
                >
                  <span>Đặt lịch với gói này</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 6. STUDIO THỬ DÁNG & MÀU SƠN TRỰC TIẾP (#thu-mau) */}
      <section
        id="thu-mau"
        className="scroll-mt-20 border-b border-dashed border-[#D4D4D4] bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#525252] uppercase">
                03 / Studio thử mẫu trực quan
              </p>
              <h2 className="mt-2 font-serif text-3xl leading-tight font-medium tracking-tight text-[#0D0D0D] sm:text-4xl">
                Ướm thử 5 dáng móng & 8 sắc sơn Nhật trước khi tới tiệm.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#525252]">
              So sánh độ tôn da tay qua 3 tông da, chọn hiệu ứng Ngọc trai, Mắt
              mèo từ tính, Nhũ kim sa hoặc Sơn lì nhung.
            </p>
          </div>

          <div className="mt-8 grid items-start gap-6 lg:grid-cols-12">
            {/* Left: SVG Hand Try-On Stage */}
            <div className="lg:col-span-5">
              <HandTryOnStage
                shapeId={selectedShapeId}
                shade={activeShade}
                frenchTipId={selectedFrenchId}
                skinTone={activeSkin}
              />
            </div>

            {/* Right: Interactive Controls */}
            <div className="space-y-6 border border-dashed border-[#D4D4D4] bg-white p-4 sm:p-7 lg:col-span-7">
              {/* Step 1: 5 Nail Shapes */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tracking-[0.1em] text-[#0D0D0D] uppercase">
                    1. Dáng móng (5 dáng)
                  </span>
                  <span className="text-xs font-medium text-[#525252]">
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
                        className={`flex min-w-0 flex-col items-center gap-1.5 border px-2 py-2.5 text-center transition-colors ${
                          active
                            ? "border-[#0D0D0D] bg-[#FAFAFA] text-[#0D0D0D]"
                            : "border-dashed border-[#D4D4D4] bg-white text-[#525252] hover:border-[#0D0D0D]"
                        }`}
                      >
                        <ShapeMiniIcon shape={shape.id} active={active} />
                        <span className="text-[11px] leading-tight font-semibold break-words">
                          {shape.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2.5 border border-dashed border-[#D4D4D4] bg-[#FAFAFA] px-3.5 py-2 text-xs leading-relaxed text-[#525252]">
                  <strong className="font-semibold text-[#0D0D0D]">
                    {activeShape.name}:
                  </strong>{" "}
                  {activeShape.shortDesc} {activeShape.handMatch}
                </p>
              </div>

              {/* Step 2: 8 Nail Shades */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tracking-[0.1em] text-[#0D0D0D] uppercase">
                    2. Bảng 8 sắc sơn Nhật
                  </span>
                  <span className="border border-dashed border-[#D4D4D4] bg-[#FAFAFA] px-2.5 py-0.5 text-[11px] font-medium text-[#0D0D0D]">
                    {activeShade.collection}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-4">
                  {NAIL_SHADES.map((shade) => {
                    const active = shade.id === selectedShadeId;
                    return (
                      <button
                        key={shade.id}
                        type="button"
                        onClick={() => setSelectedShadeId(shade.id)}
                        aria-pressed={active}
                        className={`flex min-w-0 items-center gap-2.5 border p-2.5 text-left transition-colors ${
                          active
                            ? "border-[#0D0D0D] bg-[#FAFAFA]"
                            : "border-dashed border-[#D4D4D4] bg-white hover:border-[#0D0D0D]"
                        }`}
                      >
                        <span
                          className="h-7 w-7 shrink-0 rounded-full border border-[#0D0D0D]/20 shadow-inner"
                          style={{
                            background:
                              shade.finish === "cateye"
                                ? `linear-gradient(135deg, ${shade.hex} 20%, ${shade.highlightHex} 52%, ${shade.secondaryHex} 85%)`
                                : shade.finish === "pearl"
                                  ? `radial-gradient(circle at 35% 30%, ${shade.highlightHex}, ${shade.hex} 65%, ${shade.secondaryHex})`
                                  : shade.hex,
                          }}
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[11.5px] font-semibold text-[#0D0D0D]">
                            {shade.name}
                          </span>
                          <span className="block truncate text-[10px] text-[#525252]">
                            {NAIL_FINISHES[shade.finish].name}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-[#525252]">
                  {activeShade.description}
                </p>
              </div>

              {/* Step 3 & 4: French Tip + Skin Tone */}
              <div className="grid gap-5 border-t border-dashed border-[#D4D4D4] pt-5 sm:grid-cols-2">
                <div>
                  <span className="font-mono text-xs font-semibold tracking-[0.1em] text-[#0D0D0D] uppercase">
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
                          className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors ${
                            active
                              ? "border-[#0D0D0D] bg-[#0D0D0D] text-white"
                              : "border-dashed border-[#D4D4D4] bg-[#FAFAFA] text-[#525252] hover:border-[#0D0D0D]"
                          }`}
                        >
                          {opt.id !== "none" && (
                            <span
                              className="h-2.5 w-2.5 rounded-full border border-[#0D0D0D]/20"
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
                  <span className="font-mono text-xs font-semibold tracking-[0.1em] text-[#0D0D0D] uppercase">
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
                          className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors ${
                            active
                              ? "border-[#0D0D0D] bg-[#0D0D0D] text-white"
                              : "border-dashed border-[#D4D4D4] bg-[#FAFAFA] text-[#525252] hover:border-[#0D0D0D]"
                          }`}
                        >
                          <span
                            className="h-3 w-3 rounded-full border border-[#0D0D0D]/20"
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
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#D4D4D4] pt-5">
                <div className="min-w-0 text-xs text-[#525252]">
                  <span className="block font-semibold text-[#0D0D0D] break-words">
                    {activeShape.name} · {activeShade.name}
                  </span>
                  <span>French Tip: {activeFrench.label}</span>
                </div>
                <button
                  type="button"
                  onClick={handleApplyStudioPreset}
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#0D0D0D] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#262626] sm:w-auto"
                >
                  <Hand className="h-4 w-4 shrink-0" />
                  <span>Áp dụng mẫu này vào lịch hẹn</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. HYGIENE STANDARDS SECTION */}
      <section className="border-b border-dashed border-[#D4D4D4] bg-[#FAFAFA]">
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-8 sm:py-16 lg:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#525252] uppercase">
                Cam kết an toàn & vệ sinh
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-[#0D0D0D] sm:text-3xl">
                Quy trình tiệt trùng 3 bước chuẩn phòng khám.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 border border-dashed border-[#D4D4D4] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0D0D0D]">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>Mở túi tiệt trùng mới trước mặt khách</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 divide-y divide-dashed divide-[#D4D4D4] border border-dashed border-[#D4D4D4] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            {HYGIENE_STANDARDS.map((item) => (
              <div key={item.step} className="p-6">
                <span className="font-mono text-xs font-bold text-[#0D0D0D]">
                  BƯỚC {item.step}
                </span>
                <h3 className="mt-2 text-base font-bold text-[#0D0D0D]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. SECTION ĐỊA CHỈ, GIỜ MỞ CỬA & ĐẶT LỊCH VIP (#dat-lich) */}
      <section id="dat-lich" className="scroll-mt-20 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid gap-8 border border-dashed border-[#D4D4D4] bg-white p-4 sm:p-8 lg:grid-cols-12 lg:gap-0 lg:p-0">
            {/* Left Column (5 cols): Address Table + Working Hours + Summary */}
            <div className="space-y-6 lg:col-span-5 lg:border-r lg:border-dashed lg:border-[#D4D4D4] lg:p-9">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#525252] uppercase">
                  04 / Địa chỉ & Đặt lịch VIP
                </p>
                <h2 className="mt-2 font-serif text-3xl leading-tight font-medium text-[#0D0D0D]">
                  Hệ thống 3 chi nhánh & giữ ghế không cần cọc.
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525252]">
                  Mở cửa <strong>09:30 – 21:00</strong> tất cả các ngày. Miễn
                  phí dời lịch trước 2 tiếng và bảo hành bong tróc 10 ngày.
                </p>
              </div>

              {/* 3 Branches Directory */}
              <div className="divide-y divide-dashed divide-[#D4D4D4] border border-dashed border-[#D4D4D4] bg-[#FAFAFA]">
                {SALON_BRANCHES.map((branch) => {
                  const isCurrent = branch.id === selectedBranchId;
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      onClick={() => setSelectedBranchId(branch.id)}
                      className={`block w-full p-4 text-left transition-colors ${
                        isCurrent
                          ? "bg-white"
                          : "hover:bg-white/70"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2 text-xs font-bold text-[#0D0D0D]">
                          <span>{branch.name}</span>
                          {isCurrent && (
                            <span className="bg-[#0D0D0D] px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-white">
                              Đang chọn
                            </span>
                          )}
                        </span>
                        <span className="font-mono text-[10.5px] text-[#525252]">
                          {branch.phone}
                        </span>
                      </div>
                      <p className="mt-1.5 flex items-start gap-1.5 text-xs text-[#525252]">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D0D0D]" />
                        <span className="min-w-0 break-words">
                          {branch.address}
                        </span>
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-[#525252]">
                        <Clock className="h-3 w-3 shrink-0 text-[#0D0D0D]" />
                        <span>{branch.hours}</span>
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Synced Nail Preset Card */}
              <div className="border border-dashed border-[#D4D4D4] bg-[#FAFAFA] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] font-semibold tracking-[0.12em] text-[#525252] uppercase">
                    Mẫu móng đã chọn
                  </span>
                  <a
                    href="#thu-mau"
                    className="text-[11px] font-semibold text-[#0D0D0D] underline decoration-dashed underline-offset-4"
                  >
                    Đổi mẫu khác
                  </a>
                </div>
                <div className="mt-3 flex min-w-0 items-center gap-3">
                  <span
                    className="h-8 w-8 shrink-0 rounded-full border border-[#0D0D0D]/20"
                    style={{ backgroundColor: appliedPreset.hex }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#0D0D0D]">
                      {appliedPreset.shadeName}
                    </p>
                    <p className="truncate text-xs text-[#525252]">
                      Dáng {appliedPreset.shapeLabel} ·{" "}
                      {appliedPreset.finishLabel}
                      {appliedPreset.frenchTipId !== "none"
                        ? ` · French ${appliedPreset.frenchTipLabel}`
                        : ""}
                    </p>
                  </div>
                </div>
              </div>

              {/* Synced Service Package Card */}
              <div className="border border-dashed border-[#D4D4D4] bg-[#FAFAFA] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] font-semibold tracking-[0.12em] text-[#525252] uppercase">
                    Gói dịch vụ ({totalBagCount})
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    className="text-[11px] font-semibold text-[#0D0D0D] underline decoration-dashed underline-offset-4"
                  >
                    Chỉnh sửa gói
                  </button>
                </div>

                {selectedServices.length === 0 &&
                selectedAddOns.length === 0 ? (
                  <p className="mt-2.5 text-xs text-[#525252]">
                    Chưa chọn dịch vụ — tiệm sẽ tư vấn gói phù hợp khi bạn đến
                    (ước tính 60 phút).
                  </p>
                ) : (
                  <div className="mt-3 space-y-1.5">
                    {selectedServices.map((srv) => (
                      <div
                        key={srv.id}
                        className="flex min-w-0 items-center justify-between gap-2 text-xs"
                      >
                        <span className="min-w-0 truncate text-[#0D0D0D]">
                          • {srv.name}
                        </span>
                        <span className="shrink-0 font-mono text-[#525252] tabular-nums">
                          {formatVnd(srv.price)}
                        </span>
                      </div>
                    ))}
                    {selectedAddOns.map((ao) => (
                      <div
                        key={ao.id}
                        className="flex min-w-0 items-center justify-between gap-2 text-xs text-[#525252]"
                      >
                        <span className="min-w-0 truncate">+ {ao.name}</span>
                        <span className="shrink-0 font-mono tabular-nums">
                          {formatVnd(ao.price)}
                        </span>
                      </div>
                    ))}
                    <div className="mt-2.5 flex items-center justify-between border-t border-dashed border-[#D4D4D4] pt-2.5 text-xs">
                      <span className="font-mono text-[#525252]">
                        {computeDurationLabel(totalDurationMinutes)}
                      </span>
                      <span className="font-mono text-sm font-bold text-[#0D0D0D] tabular-nums">
                        {formatVnd(totalAmountVnd)}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column (7 cols): 4-Step Booking Form & VIP Pass */}
            <div className="min-w-0 lg:col-span-7 lg:p-9">
              <AnimatePresence mode="wait">
                {bookingCode ? (
                  <motion.div
                    key="vip-pass"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4, ease: EASE_LUXURY }}
                    className="border border-dashed border-[#0D0D0D] bg-[#FAFAFA] p-5 sm:p-8"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 bg-[#0D0D0D] px-3.5 py-1 text-[11px] font-semibold text-white">
                        <Award className="h-3.5 w-3.5" />
                        <span>Thẻ Hẹn VIP Đã Xác Nhận</span>
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#0D0D0D]">
                        {activeBranch.name}
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border border-dashed border-[#D4D4D4] bg-white px-5 py-4">
                      <div>
                        <p className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#525252] uppercase">
                          Mã lịch hẹn của bạn
                        </p>
                        <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-[#0D0D0D]">
                          {bookingCode}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyCode}
                        className="inline-flex items-center gap-1.5 border border-dashed border-[#0D0D0D] bg-white px-4 py-2 text-xs font-semibold text-[#0D0D0D] transition-colors hover:bg-[#0D0D0D] hover:text-white"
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
                      <div className="min-w-0 border border-dashed border-[#D4D4D4] bg-white p-3.5">
                        <span className="text-[#525252]">Khách hàng</span>
                        <p className="mt-1 text-sm font-semibold text-[#0D0D0D] break-words">
                          {customerName} · {customerPhone}
                        </p>
                      </div>
                      <div className="min-w-0 border border-dashed border-[#D4D4D4] bg-white p-3.5">
                        <span className="text-[#525252]">Thời gian hẹn</span>
                        <p className="mt-1 font-mono text-sm font-semibold text-[#0D0D0D]">
                          {bookingDate} · {effectiveBookingSlot} →{" "}
                          {computeEndTimeLabel(
                            effectiveBookingSlot,
                            effectiveSlotDuration
                          )}
                        </p>
                      </div>
                      <div className="min-w-0 border border-dashed border-[#D4D4D4] bg-white p-3.5">
                        <span className="text-[#525252]">
                          Nghệ nhân phụ trách
                        </span>
                        <p className="mt-1 text-sm font-semibold text-[#0D0D0D] break-words">
                          {selectedArtistObj
                            ? `${selectedArtistObj.name} (${selectedArtistObj.role})`
                            : "Tiệm sắp xếp nghệ nhân phù hợp"}
                        </p>
                      </div>
                      <div className="min-w-0 border border-dashed border-[#D4D4D4] bg-white p-3.5">
                        <span className="text-[#525252]">
                          Mẫu móng & dự kiến
                        </span>
                        <p className="mt-1 text-sm font-semibold text-[#0D0D0D] break-words">
                          {appliedPreset.shadeName} ({appliedPreset.shapeLabel})
                          ·{" "}
                          <span className="font-mono">
                            {formatVnd(totalAmountVnd)}
                          </span>
                        </p>
                      </div>
                    </div>

                    {customerNote.trim() && (
                      <p className="mt-4 border border-dashed border-[#D4D4D4] bg-white px-4 py-2.5 text-xs text-[#525252]">
                        Ghi chú riêng: {customerNote}
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={() => setBookingCode(null)}
                      className="mt-6 bg-[#0D0D0D] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#262626]"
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
                      <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#0D0D0D]">
                        <Building2 className="h-3.5 w-3.5 shrink-0" />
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
                              className={`min-w-0 border p-3.5 text-left transition-colors ${
                                active
                                  ? "border-[#0D0D0D] bg-[#FAFAFA]"
                                  : "border-dashed border-[#D4D4D4] bg-white hover:border-[#0D0D0D]"
                              }`}
                            >
                              <span className="block truncate text-xs font-bold text-[#0D0D0D]">
                                {branch.name}
                              </span>
                              <span className="mt-0.5 block truncate text-[11px] text-[#525252]">
                                {branch.district}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 2: Master Artist */}
                    <div>
                      <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#0D0D0D]">
                        <UserCheck className="h-3.5 w-3.5 shrink-0" />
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
                              className={`flex min-w-0 items-center gap-3 border p-3 text-left transition-colors ${
                                active
                                  ? "border-[#0D0D0D] bg-[#FAFAFA]"
                                  : "border-dashed border-[#D4D4D4] bg-white hover:border-[#0D0D0D]"
                              }`}
                            >
                              <SafeImage
                                src={withBasePath(artist.avatar)}
                                alt={artist.name}
                                containerClassName="h-11 w-11 shrink-0 rounded-full border border-[#D4D4D4]"
                                className="h-full w-full object-cover"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-1">
                                  <span className="truncate text-xs font-bold text-[#0D0D0D]">
                                    {artist.name}
                                  </span>
                                  <span className="inline-flex shrink-0 items-center gap-0.5 font-mono text-[10.5px] font-semibold text-[#0D0D0D]">
                                    <Star className="h-2.5 w-2.5 fill-[#0D0D0D] text-[#0D0D0D]" />
                                    {artist.rating}
                                  </span>
                                </div>
                                <p className="truncate text-[11px] font-medium text-[#525252]">
                                  {artist.role} · {artist.experienceYears} năm
                                </p>
                                <p className="truncate text-[10.5px] text-[#525252]">
                                  {artist.specialty}
                                </p>
                              </div>
                            </button>
                          );
                        })}

                        <button
                          type="button"
                          onClick={() => setSelectedArtistId("auto")}
                          className={`flex min-w-0 items-center gap-3 border p-3 text-left transition-colors ${
                            selectedArtistId === "auto"
                              ? "border-[#0D0D0D] bg-[#FAFAFA]"
                              : "border-dashed border-[#D4D4D4] bg-white hover:border-[#0D0D0D]"
                          }`}
                        >
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-dashed border-[#D4D4D4] bg-[#FAFAFA] text-[#0D0D0D]">
                            <Users className="h-4 w-4" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <span className="block text-xs font-bold text-[#0D0D0D] break-words">
                              Tiệm sắp xếp nghệ nhân phù hợp
                            </span>
                            <span className="mt-0.5 block text-[11px] text-[#525252] break-words">
                              Ưu tiên thợ rảnh khớp mẫu & khung giờ đã chọn
                            </span>
                          </div>
                        </button>
                      </div>
                    </div>

                    {/* Step 3: Date & Time Slots */}
                    <div className="grid gap-5 sm:grid-cols-12">
                      <div className="min-w-0 sm:col-span-4">
                        <label
                          htmlFor="nha-booking-date"
                          className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#0D0D0D]"
                        >
                          <Calendar className="h-3.5 w-3.5 shrink-0" />
                          <span>3. Ngày hẹn</span>
                        </label>
                        <input
                          id="nha-booking-date"
                          type="date"
                          value={bookingDate}
                          onChange={(event) =>
                            setBookingDate(event.target.value)
                          }
                          className="box-border w-full min-w-0 max-w-full appearance-none border border-dashed border-[#D4D4D4] bg-[#FAFAFA] px-3 py-2.5 font-mono text-xs font-medium text-[#0D0D0D] focus:border-[#0D0D0D] focus:outline-none"
                        />
                      </div>

                      <div className="min-w-0 sm:col-span-8">
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                          <span className="flex items-center gap-1.5 text-xs font-semibold text-[#0D0D0D]">
                            <Clock className="h-3.5 w-3.5 shrink-0" />
                            <span>4. Khung giờ (đóng cửa 21:00)</span>
                          </span>
                          <span className="font-mono text-[11px] font-semibold text-[#0D0D0D]">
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
                                className={`min-w-0 border px-2.5 py-2 text-left transition-colors ${
                                  disabled
                                    ? "cursor-not-allowed border-dashed border-[#E5E5E5] bg-[#FAFAFA] text-[#A3A3A3]"
                                    : active
                                      ? "border-[#0D0D0D] bg-[#0D0D0D] text-white"
                                      : "border-dashed border-[#D4D4D4] bg-white text-[#0D0D0D] hover:border-[#0D0D0D]"
                                }`}
                              >
                                <span className="block font-mono text-xs font-semibold">
                                  {slot}
                                </span>
                                <span
                                  className={`block truncate font-mono text-[10px] ${
                                    disabled
                                      ? "text-[#A3A3A3]"
                                      : active
                                        ? "text-[#D4D4D4]"
                                        : "text-[#525252]"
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
                      <div className="min-w-0">
                        <label
                          htmlFor="nha-customer-name"
                          className="mb-1.5 block text-xs font-semibold text-[#0D0D0D]"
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
                          className="w-full min-w-0 border border-dashed border-[#D4D4D4] bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#0D0D0D] placeholder:text-[#737373] focus:border-[#0D0D0D] focus:outline-none"
                        />
                      </div>
                      <div className="min-w-0">
                        <label
                          htmlFor="nha-customer-phone"
                          className="mb-1.5 block text-xs font-semibold text-[#0D0D0D]"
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
                          className="w-full min-w-0 border border-dashed border-[#D4D4D4] bg-[#FAFAFA] px-3.5 py-2.5 font-mono text-sm text-[#0D0D0D] placeholder:font-sans placeholder:text-[#737373] focus:border-[#0D0D0D] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="nha-customer-note"
                        className="mb-1.5 block text-xs font-semibold text-[#0D0D0D]"
                      >
                        Ghi chú thêm (tùy chọn)
                      </label>
                      <input
                        id="nha-customer-note"
                        type="text"
                        value={customerNote}
                        onChange={(event) =>
                          setCustomerNote(event.target.value)
                        }
                        placeholder="Ví dụ: Cần tháo sơn cũ, thích trà hoa cúc ít ngọt..."
                        className="w-full min-w-0 border border-dashed border-[#D4D4D4] bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#0D0D0D] placeholder:text-[#737373] focus:border-[#0D0D0D] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 bg-[#0D0D0D] py-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#262626]"
                    >
                      <span>Xác nhận & Xuất Thẻ Hẹn VIP</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 9. ARCHITECTURAL FOOTER */}
      <footer className="border-t border-dashed border-[#D4D4D4] bg-[#0D0D0D] py-12 text-white">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid gap-8 border-b border-dashed border-white/20 pb-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <span className="font-serif text-3xl font-semibold italic">
                Nhã.
              </span>
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#D4D4D4]">
                Tiệm Nail Nghệ Thuật & Dưỡng Tay Cao Cấp. Bảng giá minh bạch,
                sơn gel Nhật không HEMA và quy trình tiệt trùng Autoclave 134°C.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-3 md:col-span-8">
              {SALON_BRANCHES.map((branch) => (
                <div key={branch.id} className="min-w-0">
                  <p className="font-mono text-xs font-semibold tracking-[0.12em] text-white uppercase">
                    {branch.name}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#D4D4D4] break-words">
                    {branch.address}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-[#A3A3A3]">
                    {branch.phone} · {branch.hours}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-col items-center justify-between gap-3 text-[11px] text-[#A3A3A3] sm:flex-row">
            <p>© 2026 Nhã Nail Atelier. Bảo lưu mọi quyền.</p>
            <div className="flex flex-wrap items-center gap-5">
              <a href="#san-pham-mau" className="hover:text-white">
                Mẫu đã làm
              </a>
              <a href="#bang-dich-vu" className="hover:text-white">
                Bảng giá
              </a>
              <a href="#thu-mau" className="hover:text-white">
                Studio thử màu
              </a>
              <a href="#dat-lich" className="hover:text-white">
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
          className="fixed inset-0 z-50 flex justify-end bg-[#0D0D0D]/50 backdrop-blur-xs"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col border-l border-dashed border-[#D4D4D4] bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-dashed border-[#D4D4D4] bg-white px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <h3 className="font-serif text-lg font-medium text-[#0D0D0D]">
                  Gói dịch vụ đã chọn ({totalBagCount})
                </h3>
                <p className="text-xs text-[#525252]">
                  Tự động cộng dồn thời gian & đồng bộ vào lịch hẹn VIP
                </p>
              </div>
              <button
                type="button"
                aria-label="Đóng gói dịch vụ"
                onClick={() => setDrawerOpen(false)}
                className="flex h-8 w-8 shrink-0 items-center justify-center border border-dashed border-[#D4D4D4] text-[#0D0D0D] hover:border-[#0D0D0D]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#525252] uppercase">
                  Dịch vụ chính ({selectedServices.length})
                </p>
                {selectedServices.length === 0 ? (
                  <p className="mt-2 border border-dashed border-[#D4D4D4] bg-[#FAFAFA] p-4 text-xs text-[#525252]">
                    Bạn chưa chọn dịch vụ chính nào. Hãy chọn từ Bảng dịch vụ.
                  </p>
                ) : (
                  <div className="mt-2.5 space-y-2">
                    {selectedServices.map((srv) => (
                      <div
                        key={srv.id}
                        className="flex min-w-0 items-start justify-between gap-3 border border-dashed border-[#D4D4D4] bg-[#FAFAFA] p-3.5"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-[#0D0D0D] break-words">
                            {srv.name}
                          </p>
                          <p className="mt-1 font-mono text-[11px] text-[#525252]">
                            {srv.durationMinutes} phút · {formatVnd(srv.price)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleService(srv.id)}
                          aria-label={`Xóa ${srv.name}`}
                          className="shrink-0 p-1 text-[#525252] hover:text-[#0D0D0D]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#525252] uppercase">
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
                        className={`flex w-full min-w-0 items-start justify-between gap-3 border p-3.5 text-left transition-colors ${
                          active
                            ? "border-[#0D0D0D] bg-[#FAFAFA]"
                            : "border-dashed border-[#D4D4D4] bg-white hover:border-[#0D0D0D]"
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-[#0D0D0D] break-words">
                            {addOn.name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#525252] break-words">
                            {addOn.description}
                          </p>
                          <p className="mt-1 font-mono text-[11px] font-semibold text-[#0D0D0D]">
                            +{addOn.durationMinutes} phút ·{" "}
                            {formatVnd(addOn.price)}
                          </p>
                        </div>
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border ${
                            active
                              ? "border-[#0D0D0D] bg-[#0D0D0D] text-white"
                              : "border-[#A3A3A3] bg-white"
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

            <div className="border-t border-dashed border-[#D4D4D4] bg-[#FAFAFA] px-5 py-5 sm:px-6">
              <div className="flex items-center justify-between text-xs text-[#525252]">
                <span>Tổng thời lượng dự kiến</span>
                <span className="font-mono font-semibold text-[#0D0D0D]">
                  {computeDurationLabel(totalDurationMinutes)}
                </span>
              </div>
              <div className="mt-1.5 flex items-center justify-between text-sm">
                <span className="font-medium text-[#525252]">Tổng tạm tính</span>
                <span className="font-mono text-lg font-bold text-[#0D0D0D] tabular-nums">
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
                className="mt-4 flex w-full items-center justify-center gap-2 bg-[#0D0D0D] py-3 text-xs font-semibold text-white transition-colors hover:bg-[#262626]"
              >
                <span>Tiếp tục đặt lịch với gói này</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RESPONSIVE SAFE TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 z-50 max-w-[calc(100vw-2rem)] -translate-x-1/2 border border-dashed border-white/30 bg-[#0D0D0D] px-4 py-2.5 text-center text-xs font-medium text-white shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
