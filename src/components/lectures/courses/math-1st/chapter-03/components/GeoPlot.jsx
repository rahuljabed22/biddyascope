"use client";

import React, { memo, useId, useMemo } from 'react';
import { buildGeoPlotLayout } from './geoPlotEngine.js';

const GeoPlot = memo(function GeoPlot({ spec }) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');

  const layout = useMemo(() => {
    if (!spec) return null;
    return buildGeoPlotLayout(spec, { monochrome: false, width: 480, height: 282, fontScale: 1.04 });
  }, [spec]);

  if (!layout) return null;

  const {
    W,
    H,
    pad,
    gridX,
    gridY,
    hasXAxis,
    hasYAxis,
    showOriginLabel,
    ox,
    oy,
    polygons,
    circles,
    curves,
    lines,
    segments,
    rightAngles,
    angles,
    points,
    callouts,
    caption,
  } = layout;

  return (
    <figure className="my-2.5 py-1">
      <div className="w-full flex justify-center">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full max-w-[520px] h-auto block select-none"
          role="img"
          aria-label={caption || 'জ্যামিতিক চিত্র'}
        >
          <defs>
            <marker
              id={`${uid}-axis-arr`}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--muted)" />
            </marker>
            {/* Dynamic colored arrowheads for curved line/point callouts */}
            {callouts.map((c, i) => (
              <marker
                key={`mk-${i}`}
                id={`${uid}-arr-${i}`}
                viewBox="0 0 10 10"
                refX="8.5"
                refY="5"
                markerWidth={c.kind === 'line' ? '6.8' : '5.5'}
                markerHeight={c.kind === 'line' ? '6.8' : '5.5'}
                orient="auto"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 L 2.2 5 z" fill={c.color} />
              </marker>
            ))}
          </defs>

          {/* Subtle Coordinate Grid */}
          {gridX.map((g, i) => (
            <line
              key={`gx-${i}`}
              x1={g.px}
              y1={pad}
              x2={g.px}
              y2={H - pad}
              stroke="var(--card-border)"
              strokeWidth="0.75"
              opacity="0.65"
            />
          ))}
          {gridY.map((g, i) => (
            <line
              key={`gy-${i}`}
              x1={pad}
              y1={g.py}
              x2={W - pad}
              y2={g.py}
              stroke="var(--card-border)"
              strokeWidth="0.75"
              opacity="0.65"
            />
          ))}

          {/* Coordinate Axes with Arrowheads */}
          {hasXAxis && (
            <>
              <line
                x1={pad - 6}
                y1={oy}
                x2={W - pad + 8}
                y2={oy}
                stroke="var(--muted)"
                strokeWidth="1.35"
                markerEnd={`url(#${uid}-axis-arr)`}
              />
              <text
                x={W - pad + 10}
                y={Math.max(13, oy - 6)}
                textAnchor="end"
                fontSize="11"
                fontWeight="700"
                fontStyle="italic"
                fill="var(--muted)"
              >
                X
              </text>
            </>
          )}
          {hasYAxis && (
            <>
              <line
                x1={ox}
                y1={H - pad + 6}
                x2={ox}
                y2={pad - 8}
                stroke="var(--muted)"
                strokeWidth="1.35"
                markerEnd={`url(#${uid}-axis-arr)`}
              />
              <text
                x={Math.min(W - 14, ox + 7)}
                y={pad + 2}
                fontSize="11"
                fontWeight="700"
                fontStyle="italic"
                fill="var(--muted)"
              >
                Y
              </text>
            </>
          )}
          {showOriginLabel && (
            <text
              x={Math.max(8, ox - 11)}
              y={Math.min(H - 6, oy + 13)}
              fontSize="10"
              fontWeight="700"
              fontStyle="italic"
              fill="var(--muted)"
            >
              O
            </text>
          )}

          {/* Shaded Polygons */}
          {polygons.map((poly, i) => (
            <polygon
              key={`poly-${i}`}
              points={poly.pointsStr}
              fill={poly.fill}
              fillOpacity={poly.opacity}
              stroke={poly.stroke}
              strokeWidth={poly.strokeWidth}
            />
          ))}

          {/* Circles & Conic Curves */}
          {(circles || []).map((ci, i) => (
            <circle
              key={`ci-${i}`}
              cx={ci.cx}
              cy={ci.cy}
              r={ci.r}
              fill="none"
              stroke={ci.stroke}
              strokeWidth={ci.strokeWidth}
              strokeDasharray={ci.dash}
            />
          ))}
          {(curves || []).map((cv, i) => (
            <polyline
              key={`cv-${i}`}
              points={cv.pointsStr}
              fill="none"
              stroke={cv.stroke}
              strokeWidth={cv.strokeWidth}
              strokeDasharray={cv.dash}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ))}

          {/* Infinite Straight Lines */}
          {lines.map((ln, i) => (
            <line
              key={`ln-${i}`}
              x1={ln.px1}
              y1={ln.py1}
              x2={ln.px2}
              y2={ln.py2}
              stroke={ln.stroke}
              strokeWidth={ln.strokeWidth}
              strokeDasharray={ln.dash}
            />
          ))}

          {/* Finite Line Segments */}
          {segments.map((seg, i) => (
            <line
              key={`seg-${i}`}
              x1={seg.px1}
              y1={seg.py1}
              x2={seg.px2}
              y2={seg.py2}
              stroke={seg.stroke}
              strokeWidth={seg.strokeWidth}
              strokeDasharray={seg.dash}
            />
          ))}

          {/* Exact 90° Right Angle Squares */}
          {rightAngles.map((ra, i) => (
            <path key={`ra-${i}`} d={ra.path} fill="none" stroke={ra.stroke} strokeWidth="1.5" />
          ))}

          {/* Angle Arcs */}
          {angles.map((ang, i) => (
            <g key={`ang-${i}`}>
              <path d={ang.path} fill="none" stroke={ang.stroke} strokeWidth="1.8" />
              {ang.label && (
                <>
                  <rect
                    x={ang.lx - ang.bgW / 2}
                    y={ang.ly - ang.bgH + 2.8}
                    width={ang.bgW}
                    height={ang.bgH}
                    rx="2.5"
                    fill="var(--surface)"
                    fillOpacity="0.92"
                  />
                  <text
                    x={ang.lx}
                    y={ang.ly}
                    textAnchor="middle"
                    fontSize="10.2"
                    fontWeight="700"
                    fill={ang.stroke}
                  >
                    {ang.label}
                  </text>
                </>
              )}
            </g>
          ))}

          {/* Plotted Points */}
          {points.map((pt, i) => (
            <circle
              key={`pt-${i}`}
              cx={pt.px}
              cy={pt.py}
              r={pt.r}
              fill={pt.fill}
              stroke="var(--surface)"
              strokeWidth="1.6"
            />
          ))}

          {/* Pass 1: Curved Leader Arrows + Anchor Dots (always behind text pills) */}
          {callouts.map((c, i) => {
            const isEq = c.kind === 'line' || c.kind === 'circle' || c.kind === 'curve';
            return (
              <g key={`co-arr-${i}`}>
                {c.arrowPath && (
                  <path
                    d={c.arrowPath}
                    fill="none"
                    stroke={c.color}
                    strokeWidth={isEq ? '1.45' : '1.15'}
                    strokeOpacity={isEq ? '0.95' : '0.85'}
                    markerEnd={`url(#${uid}-arr-${i})`}
                  />
                )}
                {c.anchorDot && (
                  <circle cx={c.anchorDot.x} cy={c.anchorDot.y} r="2.7" fill={c.color} />
                )}
              </g>
            );
          })}

          {/* Pass 2: 100% Opaque Crisp Equation & Coordinate Tags (always on top) */}
          {callouts.map((c, i) => {
            const isEq = c.kind === 'line' || c.kind === 'circle' || c.kind === 'curve';
            return (
              <g key={`co-pill-${i}`}>
                <rect
                  x={c.cx - c.w / 2}
                  y={c.cy - c.h / 2}
                  width={c.w}
                  height={c.h}
                  rx="4.5"
                  fill="var(--card)"
                  fillOpacity="1"
                  stroke={c.color}
                  strokeWidth={isEq ? '1.2' : '0.85'}
                  strokeOpacity={isEq ? '0.92' : '0.65'}
                />
                <text
                  x={c.cx}
                  y={c.cy + 3.7}
                  textAnchor="middle"
                  fontSize={isEq ? '10.6' : '10.1'}
                  fontWeight={isEq ? '700' : '600'}
                  fill={isEq ? c.color : 'var(--fg)'}
                >
                  {c.text}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      {caption && (
        <figcaption className="text-[11.5px] sm:text-xs text-center text-[var(--muted)] mt-2 leading-snug">
          {caption}
        </figcaption>
      )}
    </figure>
  );
});

export default GeoPlot;
