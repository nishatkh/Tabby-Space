import { r as reactExports, j as jsxRuntimeExports, ai as React, ae as withAlpha, ah as hexToRgb, u as useStore, ab as uiStore, i as prefsStore, w as ACCENTS, E as layoutStore, Q as bookmarksStore, P as tasksStore, O as notesStore, N as weatherSettingsStore, T as weatherCacheStore, W as WALLPAPER_PRESETS, aj as closeSettingsWheel, X, ak as openSettings } from "./newtab.js";
import { h as hasReducedMotionListener, i as initPrefersReducedMotion, p as prefersReducedMotion, m as motion, A as AnimatePresence } from "./proxy.js";
import { t as toDisplayTemp } from "./weather.js";
function useReducedMotion() {
  !hasReducedMotionListener.current && initPrefersReducedMotion();
  const [shouldReduceMotion] = reactExports.useState(prefersReducedMotion.current);
  return shouldReduceMotion;
}
function cn(...inputs) {
  return inputs.filter(Boolean).join(" ");
}
function mixHex(hexA, hexB, weightB) {
  const a = hexToRgb(hexA) ?? [38, 103, 255];
  const b = hexToRgb(hexB) ?? [2, 6, 18];
  const w = Math.max(0, Math.min(1, weightB));
  const r = Math.round(a[0] * (1 - w) + b[0] * w);
  const g = Math.round(a[1] * (1 - w) + b[1] * w);
  const bl = Math.round(a[2] * (1 - w) + b[2] * w);
  return `#${[r, g, bl].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}
const DEFAULT_EMOTION_SEGMENTS = [
  { id: "happiness", label: "Happiness", value: 12, fillRatio: 1 },
  { id: "awe", label: "Awe", value: 10, fillRatio: 0.8656 },
  { id: "admiration", label: "Admiration", value: 5, fillRatio: 0.7352 },
  { id: "surprise", label: "Surprise", value: 12, fillRatio: 1 },
  { id: "sadness", label: "Sadness", value: 6, fillRatio: 0.7352 },
  { id: "fear", label: "Fear", value: 4, fillRatio: 0.5494 },
  { id: "anger", label: "Anger", value: 2, fillRatio: 0.3794 },
  { id: "anticipation", label: "Anticipation", value: 5, fillRatio: 0.7431 }
];
const VIEWBOX_SIZE = 360;
const CENTER = VIEWBOX_SIZE / 2;
const INNER_RADIUS = 22;
const OUTER_RADIUS = 162;
const MAX_FILL_RADIUS = 148;
const WEDGE_GAP = 2.2;
const LABEL_RADIUS = 122;
const SPRING_TRANSITION = {
  type: "spring",
  stiffness: 320,
  damping: 25,
  mass: 0.75
};
function createRoundedSectorPath(cx, cy, rIn, rOut, startDeg, endDeg, halfGap, crIn, crOut) {
  const safeROut = Math.max(rIn + 2, rOut);
  const a1 = (startDeg - 90) * Math.PI / 180;
  const a2 = (endDeg - 90) * Math.PI / 180;
  const span = a2 - a1;
  const pointAt = (r, angle) => [
    cx + r * Math.cos(angle),
    cy + r * Math.sin(angle)
  ];
  let effectiveCrOut = Math.min(
    crOut,
    (safeROut - rIn) * 0.45,
    safeROut * span * 0.38
  );
  let effectiveCrIn = Math.min(
    crIn,
    (safeROut - rIn) * 0.45,
    rIn * span * 0.35
  );
  let rCo = safeROut - effectiveCrOut;
  let offCo = Math.asin(
    Math.min(0.99, (halfGap + effectiveCrOut) / Math.max(rCo, 1e-3))
  );
  if (offCo * 2 >= span) {
    effectiveCrOut = Math.max(
      0.5,
      (safeROut * Math.sin(span / 2) - halfGap) / (1 + Math.sin(span / 2))
    );
    rCo = safeROut - effectiveCrOut;
    offCo = Math.asin(
      Math.min(0.99, (halfGap + effectiveCrOut) / Math.max(rCo, 1e-3))
    );
  }
  let rCi = rIn + effectiveCrIn;
  let offCi = Math.asin(
    Math.min(0.99, (halfGap + effectiveCrIn) / Math.max(rCi, 1e-3))
  );
  if (offCi * 2 >= span) {
    effectiveCrIn = Math.max(
      0.5,
      (rIn * Math.sin(span / 2) - halfGap) / (1 - Math.sin(span / 2))
    );
    rCi = rIn + effectiveCrIn;
    offCi = Math.asin(
      Math.min(0.99, (halfGap + effectiveCrIn) / Math.max(rCi, 1e-3))
    );
  }
  const angCo1 = a1 + offCo;
  const angCo2 = a2 - offCo;
  const angCi1 = a1 + offCi;
  const angCi2 = a2 - offCi;
  const pOutStart = pointAt(safeROut, angCo1);
  const pOutEnd = pointAt(safeROut, angCo2);
  const cO2 = pointAt(rCo, angCo2);
  const pRad2Top = [
    cO2[0] + effectiveCrOut * -Math.sin(a2),
    cO2[1] + effectiveCrOut * Math.cos(a2)
  ];
  const cI2 = pointAt(rCi, angCi2);
  const pRad2Bot = [
    cI2[0] + effectiveCrIn * -Math.sin(a2),
    cI2[1] + effectiveCrIn * Math.cos(a2)
  ];
  const pInEnd = pointAt(rIn, angCi2);
  const pInStart = pointAt(rIn, angCi1);
  const cI1 = pointAt(rCi, angCi1);
  const pRad1Bot = [
    cI1[0] + effectiveCrIn * Math.sin(a1),
    cI1[1] - effectiveCrIn * Math.cos(a1)
  ];
  const cO1 = pointAt(rCo, angCo1);
  const pRad1Top = [
    cO1[0] + effectiveCrOut * Math.sin(a1),
    cO1[1] - effectiveCrOut * Math.cos(a1)
  ];
  const f = (n) => n.toFixed(2);
  return [
    `M ${f(pRad1Top[0])} ${f(pRad1Top[1])}`,
    `A ${f(effectiveCrOut)} ${f(effectiveCrOut)} 0 0 1 ${f(pOutStart[0])} ${f(pOutStart[1])}`,
    `A ${f(safeROut)} ${f(safeROut)} 0 0 1 ${f(pOutEnd[0])} ${f(pOutEnd[1])}`,
    `A ${f(effectiveCrOut)} ${f(effectiveCrOut)} 0 0 1 ${f(pRad2Top[0])} ${f(pRad2Top[1])}`,
    `L ${f(pRad2Bot[0])} ${f(pRad2Bot[1])}`,
    `A ${f(effectiveCrIn)} ${f(effectiveCrIn)} 0 0 1 ${f(pInEnd[0])} ${f(pInEnd[1])}`,
    `A ${f(rIn)} ${f(rIn)} 0 0 0 ${f(pInStart[0])} ${f(pInStart[1])}`,
    `A ${f(effectiveCrIn)} ${f(effectiveCrIn)} 0 0 1 ${f(pRad1Bot[0])} ${f(pRad1Bot[1])}`,
    "Z"
  ].join(" ");
}
const EmotionWheel = ({
  segments = DEFAULT_EMOTION_SEGMENTS,
  maxValue = 12,
  size,
  className,
  activeId: controlledActiveId,
  defaultActiveId = null,
  enableBlurShade = true,
  enableMorphMotion = true,
  showCenterReadout = true,
  accentColor = "#2667ff",
  onSegmentSelect,
  onSegmentHover,
  style,
  ...props
}) => {
  const uid = reactExports.useId().replace(/:/g, "");
  const trackGradId = `emotion-wheel-track-${uid}`;
  const blurFilterId = `emotion-wheel-blur-${uid}`;
  const rimBlurFilterId = `emotion-wheel-rim-blur-${uid}`;
  const prefersReducedMotion2 = useReducedMotion();
  const useMotion = enableMorphMotion && !prefersReducedMotion2;
  const palette = reactExports.useMemo(() => {
    const core = mixHex(accentColor, "#020612", 0.94);
    const trackMid = mixHex(accentColor, "#020612", 0.88);
    const trackOuter = mixHex(accentColor, "#020612", 0.72);
    const trackEdge = mixHex(accentColor, "#020612", 0.52);
    const mid = mixHex(accentColor, "#020612", 0.48);
    const bright = mixHex(accentColor, "#ffffff", 0.22);
    const highlight = mixHex(accentColor, "#ffffff", 0.72);
    const label = mixHex(accentColor, "#ffffff", 0.78);
    return {
      core,
      trackMid,
      trackOuter,
      trackEdge,
      mid,
      base: accentColor,
      bright,
      highlight,
      label
    };
  }, [accentColor]);
  const [hoveredId, setHoveredId] = reactExports.useState(null);
  const [internalSelectedId, setInternalSelectedId] = reactExports.useState(
    defaultActiveId
  );
  const selectedId = controlledActiveId !== void 0 ? controlledActiveId : internalSelectedId;
  const focusedId = hoveredId ?? selectedId;
  const computedSegments = reactExports.useMemo(() => {
    const count = Math.max(1, segments.length);
    const stepDeg = 360 / count;
    const halfGap = WEDGE_GAP / 2;
    return segments.map((segment, index) => {
      const startDeg = index * stepDeg;
      const endDeg = (index + 1) * stepDeg;
      const midRad = (startDeg + stepDeg / 2 - 90) * Math.PI / 180;
      const asymRad = (startDeg + stepDeg * 0.64 - 90) * Math.PI / 180;
      const segmentMax = segment.maxValue ?? maxValue;
      const ratio = segment.fillRatio !== void 0 ? Math.max(0, Math.min(1, segment.fillRatio)) : segmentMax > 0 ? Math.max(0, Math.min(1, segment.value / segmentMax)) : 0;
      const baseFillRadius = INNER_RADIUS + ratio * (MAX_FILL_RADIUS - INNER_RADIUS);
      const isFocused = focusedId === segment.id;
      const isDimmed = Boolean(focusedId && !isFocused);
      const targetFillRadius = isFocused && useMotion ? Math.min(OUTER_RADIUS - 3, baseFillRadius + 6) : baseFillRadius;
      const targetOuterRadius = isFocused && useMotion ? OUTER_RADIUS + 5 : OUTER_RADIUS;
      const initialFillPath = createRoundedSectorPath(
        CENTER,
        CENTER,
        INNER_RADIUS,
        INNER_RADIUS + 8,
        startDeg,
        endDeg,
        halfGap,
        7,
        8
      );
      const outerPath = createRoundedSectorPath(
        CENTER,
        CENTER,
        INNER_RADIUS,
        targetOuterRadius,
        startDeg,
        endDeg,
        halfGap,
        7,
        14
      );
      const fillPath = createRoundedSectorPath(
        CENTER,
        CENTER,
        INNER_RADIUS,
        targetFillRadius,
        startDeg,
        endDeg,
        halfGap,
        7,
        12
      );
      const labelRadius = isFocused && useMotion ? LABEL_RADIUS + 3 : LABEL_RADIUS;
      const labelX = CENTER + labelRadius * Math.cos(midRad);
      const labelY = CENTER + labelRadius * Math.sin(midRad);
      const gradStartX = CENTER + INNER_RADIUS * Math.cos(midRad);
      const gradStartY = CENTER + INNER_RADIUS * Math.sin(midRad);
      const gradEndX = CENTER + targetFillRadius * Math.cos(midRad);
      const gradEndY = CENTER + targetFillRadius * Math.sin(midRad);
      const glowCenterX = CENTER + targetFillRadius * 0.94 * Math.cos(asymRad);
      const glowCenterY = CENTER + targetFillRadius * 0.94 * Math.sin(asymRad);
      const glowRadius = Math.max(36, (targetFillRadius - INNER_RADIUS) * 0.85);
      const safeSegId = `${uid}-${index}`;
      return {
        index,
        segment,
        initialFillPath,
        outerPath,
        fillPath,
        labelX,
        labelY,
        gradStartX,
        gradStartY,
        gradEndX,
        gradEndY,
        glowCenterX,
        glowCenterY,
        glowRadius,
        clipId: `wedge-clip-${safeSegId}`,
        baseGradId: `wedge-base-${safeSegId}`,
        bloomGradId: `wedge-bloom-${safeSegId}`,
        rimGradId: `wedge-rim-${safeSegId}`,
        crispRimGradId: `wedge-crisp-${safeSegId}`,
        isFocused,
        isDimmed,
        hasVisibleFill: ratio > 0.02
      };
    });
  }, [segments, maxValue, focusedId, useMotion, uid]);
  const focusedSegment = reactExports.useMemo(
    () => segments.find((s) => s.id === focusedId) ?? null,
    [segments, focusedId]
  );
  const handleHover = (segment) => {
    setHoveredId(segment?.id ?? null);
    onSegmentHover?.(segment);
  };
  const handleSelect = (segment) => {
    const nextId = selectedId === segment.id ? null : segment.id;
    if (controlledActiveId === void 0) {
      setInternalSelectedId(nextId);
    }
    onSegmentSelect?.(nextId ? segment : null);
  };
  const transition = useMotion ? SPRING_TRANSITION : { duration: 0 };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ...props,
      className: cn(
        "relative inline-flex w-full max-w-[360px] aspect-square items-center justify-center bg-transparent select-none",
        className
      ),
      style: {
        ...size ? { width: size, height: size, maxWidth: size } : {},
        ...style
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "svg",
          {
            viewBox: `0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`,
            className: "w-full h-full block overflow-visible",
            role: "img",
            "aria-label": "Interactive emotion wheel radial chart",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("defs", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "radialGradient",
                  {
                    id: trackGradId,
                    gradientUnits: "userSpaceOnUse",
                    cx: CENTER,
                    cy: CENTER,
                    r: OUTER_RADIUS,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: palette.core }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "58%", stopColor: palette.trackMid }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "86%", stopColor: palette.trackOuter }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: palette.trackEdge })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "filter",
                  {
                    id: blurFilterId,
                    x: "-35%",
                    y: "-35%",
                    width: "170%",
                    height: "170%",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("feGaussianBlur", { stdDeviation: "8", result: "blur" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "filter",
                  {
                    id: rimBlurFilterId,
                    x: "-25%",
                    y: "-25%",
                    width: "150%",
                    height: "150%",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("feGaussianBlur", { stdDeviation: "3.5" })
                  }
                ),
                computedSegments.map(
                  ({
                    segment,
                    initialFillPath,
                    fillPath,
                    gradStartX,
                    gradStartY,
                    gradEndX,
                    gradEndY,
                    glowCenterX,
                    glowCenterY,
                    glowRadius,
                    clipId,
                    baseGradId,
                    bloomGradId,
                    rimGradId,
                    crispRimGradId,
                    index
                  }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(React.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("clipPath", { id: clipId, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.path,
                      {
                        d: fillPath,
                        initial: useMotion ? { d: initialFillPath } : false,
                        animate: { d: fillPath },
                        transition: {
                          ...transition,
                          d: {
                            ...SPRING_TRANSITION,
                            delay: useMotion && !focusedId ? index * 0.03 : 0
                          }
                        }
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "linearGradient",
                      {
                        id: baseGradId,
                        gradientUnits: "userSpaceOnUse",
                        x1: gradStartX,
                        y1: gradStartY,
                        x2: gradEndX,
                        y2: gradEndY,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: palette.core }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "38%", stopColor: palette.trackMid }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "68%", stopColor: palette.mid }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "88%", stopColor: palette.base }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: palette.bright })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "radialGradient",
                      {
                        id: bloomGradId,
                        gradientUnits: "userSpaceOnUse",
                        cx: glowCenterX,
                        cy: glowCenterY,
                        r: glowRadius,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: palette.highlight, stopOpacity: "0.34" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "36%", stopColor: palette.bright, stopOpacity: "0.42" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "70%", stopColor: palette.base, stopOpacity: "0.18" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: palette.core, stopOpacity: "0" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "linearGradient",
                      {
                        id: rimGradId,
                        gradientUnits: "userSpaceOnUse",
                        x1: gradStartX,
                        y1: gradStartY,
                        x2: gradEndX,
                        y2: gradEndY,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: palette.base, stopOpacity: "0.12" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "55%", stopColor: palette.base, stopOpacity: "0.48" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "88%", stopColor: palette.bright, stopOpacity: "0.9" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: palette.highlight, stopOpacity: "0.95" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "linearGradient",
                      {
                        id: crispRimGradId,
                        gradientUnits: "userSpaceOnUse",
                        x1: gradStartX,
                        y1: gradStartY,
                        x2: gradEndX,
                        y2: gradEndY,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: palette.bright, stopOpacity: "0.08" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "62%", stopColor: palette.bright, stopOpacity: "0.32" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "90%", stopColor: palette.highlight, stopOpacity: "0.78" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: palette.highlight, stopOpacity: "1" })
                        ]
                      }
                    )
                  ] }, segment.id)
                )
              ] }),
              computedSegments.map(
                ({
                  index,
                  segment,
                  initialFillPath,
                  outerPath,
                  fillPath,
                  labelX,
                  labelY,
                  clipId,
                  baseGradId,
                  bloomGradId,
                  rimGradId,
                  crispRimGradId,
                  isFocused,
                  isDimmed,
                  hasVisibleFill
                }) => {
                  const blurFilter = enableBlurShade && isDimmed ? "blur(1.6px)" : "blur(0px)";
                  const groupOpacity = enableBlurShade && isDimmed ? 0.42 : 1;
                  const wedgeMorphTransition = {
                    ...transition,
                    d: {
                      ...SPRING_TRANSITION,
                      delay: useMotion && !focusedId ? index * 0.03 : 0
                    }
                  };
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.g,
                    {
                      onMouseEnter: () => handleHover(segment),
                      onMouseLeave: () => handleHover(null),
                      onFocus: () => handleHover(segment),
                      onBlur: () => handleHover(null),
                      onClick: () => handleSelect(segment),
                      onKeyDown: (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleSelect(segment);
                        }
                      },
                      tabIndex: 0,
                      role: "button",
                      "aria-pressed": selectedId === segment.id,
                      "aria-label": `${segment.label}: ${segment.value}`,
                      className: "group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#467dff]/60",
                      initial: useMotion ? { opacity: 0, scale: 0.94 } : false,
                      animate: {
                        opacity: groupOpacity,
                        scale: 1,
                        filter: blurFilter
                      },
                      whileTap: useMotion ? { scale: 0.97 } : void 0,
                      transition: {
                        ...transition,
                        opacity: {
                          duration: 0.22,
                          delay: useMotion && !focusedId ? index * 0.025 : 0
                        },
                        scale: {
                          ...SPRING_TRANSITION,
                          delay: useMotion && !focusedId ? index * 0.025 : 0
                        }
                      },
                      style: { transformOrigin: `${CENTER}px ${CENTER}px` },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: `${segment.label}: ${segment.value}` }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: enableBlurShade && isFocused && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.path,
                          {
                            d: fillPath,
                            fill: segment.color ?? palette.base,
                            filter: `url(#${blurFilterId})`,
                            initial: { opacity: 0 },
                            animate: { opacity: 0.5 },
                            exit: { opacity: 0 },
                            transition,
                            style: { pointerEvents: "none" }
                          },
                          `${segment.id}-shade`
                        ) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.path,
                          {
                            d: outerPath,
                            fill: `url(#${trackGradId})`,
                            stroke: isFocused ? withAlpha(palette.highlight, 0.45) : withAlpha(palette.bright, 0.24),
                            strokeWidth: isFocused ? 1.25 : 0.9,
                            initial: false,
                            animate: {
                              d: outerPath,
                              opacity: isFocused ? 1 : 0.96
                            },
                            transition
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          motion.g,
                          {
                            clipPath: `url(#${clipId})`,
                            initial: useMotion ? { opacity: 0 } : false,
                            animate: { opacity: hasVisibleFill ? 1 : 0 },
                            transition,
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                motion.path,
                                {
                                  d: fillPath,
                                  fill: segment.color ?? `url(#${baseGradId})`,
                                  initial: useMotion ? { d: initialFillPath } : false,
                                  animate: { d: fillPath },
                                  transition: wedgeMorphTransition
                                }
                              ),
                              !segment.color && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                motion.path,
                                {
                                  d: fillPath,
                                  fill: `url(#${bloomGradId})`,
                                  initial: useMotion ? { d: initialFillPath } : false,
                                  animate: { d: fillPath },
                                  transition: wedgeMorphTransition
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                motion.path,
                                {
                                  d: fillPath,
                                  fill: "none",
                                  stroke: `url(#${rimGradId})`,
                                  strokeWidth: 11,
                                  filter: `url(#${rimBlurFilterId})`,
                                  initial: useMotion ? { d: initialFillPath } : false,
                                  animate: { d: fillPath },
                                  transition: wedgeMorphTransition
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                motion.path,
                                {
                                  d: fillPath,
                                  fill: "none",
                                  stroke: `url(#${crispRimGradId})`,
                                  strokeWidth: 2,
                                  initial: useMotion ? { d: initialFillPath } : false,
                                  animate: { d: fillPath },
                                  transition: wedgeMorphTransition
                                }
                              )
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          motion.g,
                          {
                            initial: false,
                            animate: {
                              x: labelX,
                              y: labelY,
                              scale: isFocused && useMotion ? 1.04 : 1
                            },
                            transition,
                            style: { pointerEvents: "none" },
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "text",
                                {
                                  x: "0",
                                  y: "-3",
                                  textAnchor: "middle",
                                  fill: "#f4f8ff",
                                  className: "tabular-nums",
                                  style: {
                                    fontFamily: 'Geist, Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                                    fontSize: "14.5px",
                                    fontWeight: isFocused ? 500 : 400,
                                    lineHeight: 1,
                                    textShadow: "0 1px 4px rgba(2, 6, 18, 0.8)"
                                  },
                                  children: segment.value
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "text",
                                {
                                  x: "0",
                                  y: "10.5",
                                  textAnchor: "middle",
                                  fill: palette.label,
                                  style: {
                                    fontFamily: 'Geist, Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                                    fontSize: "9.5px",
                                    fontWeight: 400,
                                    lineHeight: 1,
                                    textShadow: "0 1px 4px rgba(2, 6, 18, 0.85)"
                                  },
                                  children: segment.label
                                }
                              )
                            ]
                          }
                        )
                      ]
                    },
                    segment.id
                  );
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showCenterReadout && focusedSegment && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: useMotion ? { opacity: 0, scale: 0.78, filter: "blur(4px)" } : { opacity: 0 },
            animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
            exit: useMotion ? { opacity: 0, scale: 0.78, filter: "blur(4px)" } : { opacity: 0 },
            transition: { type: "spring", stiffness: 380, damping: 28 },
            className: "pointer-events-none absolute inset-0 z-10 flex items-center justify-center",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex h-10 w-10 items-center justify-center rounded-full text-[#f4f8ff] backdrop-blur-md",
                style: {
                  backgroundColor: withAlpha(palette.core, 0.95),
                  boxShadow: `inset 0 -1px 2px ${withAlpha(palette.highlight, 0.8)}, inset 0 -4px 10px ${withAlpha(palette.bright, 0.55)}, inset 0 0 0 1px ${withAlpha(palette.bright, 0.38)}, 0 4px 16px ${withAlpha(palette.base, 0.35)}`
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-medium tabular-nums leading-none", children: focusedSegment.value })
              }
            )
          },
          focusedSegment.id
        ) })
      ]
    }
  );
};
const SECTION_DESCRIPTIONS = {
  general: "Clock style, search engine, greeting, and links",
  appearance: "Wallpapers, accent colors, liquid glass, and motion",
  layout: "Show, hide, reorder, and resize dashboard widgets",
  weather: "Location, city search, and temperature units",
  data: "Export or import backups and reset stored data"
};
function SettingsWheelModal() {
  const open = useStore(uiStore, (state) => state.settingsWheelOpen);
  const accentId = useStore(prefsStore, (state) => state.accent);
  const accentColor = ACCENTS.find((item) => item.id === accentId)?.color ?? "#6d6cf5";
  const layout = useStore(layoutStore, (state) => state);
  const bookmarks = useStore(bookmarksStore, (state) => state);
  const tasks = useStore(tasksStore, (state) => state);
  const notes = useStore(notesStore, (state) => state);
  const weatherSettings = useStore(weatherSettingsStore, (state) => state);
  const weatherSnapshot = useStore(weatherCacheStore, (state) => state);
  const [hovered, setHovered] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!open) {
      setHovered(null);
      return;
    }
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeSettingsWheel();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);
  const segments = reactExports.useMemo(() => {
    const visibleWidgets = layout.widgets.filter((widget) => widget.visible).length;
    const totalWidgets = layout.widgets.length;
    const storedItems = bookmarks.length + tasks.length + notes.length;
    const weatherValue = weatherSnapshot ? Math.round(toDisplayTemp(weatherSnapshot.temperature, weatherSettings.unit)) : weatherSettings.enabled ? 1 : 0;
    return [
      {
        id: "general",
        label: "General",
        value: 8,
        fillRatio: 0.76
      },
      {
        id: "appearance",
        label: "Appearance",
        value: WALLPAPER_PRESETS.length,
        fillRatio: 0.96
      },
      {
        id: "layout",
        label: "Widgets",
        value: visibleWidgets,
        maxValue: totalWidgets,
        fillRatio: Math.max(0.35, visibleWidgets / Math.max(1, totalWidgets))
      },
      {
        id: "weather",
        label: "Weather",
        value: weatherValue,
        fillRatio: weatherSettings.enabled ? 0.84 : 0.45
      },
      {
        id: "data",
        label: "Data",
        value: storedItems,
        fillRatio: Math.min(0.95, Math.max(0.45, storedItems / 20))
      }
    ];
  }, [
    bookmarks.length,
    layout.widgets,
    notes.length,
    tasks.length,
    weatherSettings.enabled,
    weatherSettings.unit,
    weatherSnapshot
  ]);
  const activeSection = hovered?.id ?? null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "Settings menu",
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.18 },
      className: "fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/60 p-4 backdrop-blur-md",
      onClick: closeSettingsWheel,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.92, y: 8 },
          animate: { opacity: 1, scale: 1, y: 0 },
          exit: { opacity: 0, scale: 0.94, y: 6 },
          transition: { type: "spring", stiffness: 340, damping: 28 },
          className: "relative flex flex-col items-center gap-4",
          onClick: (event) => event.stopPropagation(),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "gf-icon-btn gf-icon-btn--bordered absolute -top-2 -right-2",
                "aria-label": "Close settings menu",
                onClick: closeSettingsWheel,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 16, "aria-hidden": true })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-[15px] font-semibold tracking-tight text-fg", children: hovered ? hovered.label : "Settings" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 min-h-[18px] text-[12.5px] text-muted", children: activeSection ? SECTION_DESCRIPTIONS[activeSection] : "Select a section to customize Tabby Space" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              EmotionWheel,
              {
                segments,
                size: 340,
                accentColor,
                onSegmentHover: setHovered,
                onSegmentSelect: (segment) => {
                  if (!segment) return;
                  openSettings(segment.id);
                }
              }
            )
          ]
        }
      )
    }
  ) : null });
}
export {
  SettingsWheelModal as default
};
