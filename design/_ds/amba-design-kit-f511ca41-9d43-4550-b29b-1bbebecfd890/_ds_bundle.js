/* @ds-bundle: {"format":4,"namespace":"AMBADesignKit_f511ca","components":[{"name":"ReferenceTable","sourcePath":"components/data/ReferenceTable.jsx"},{"name":"RegisterTable","sourcePath":"components/data/RegisterTable.jsx"},{"name":"TraceLog","sourcePath":"components/data/TraceLog.jsx"},{"name":"Waveform","sourcePath":"components/data/Waveform.jsx"},{"name":"BlockNode","sourcePath":"components/diagram/BlockNode.jsx"},{"name":"ClockWave","sourcePath":"components/diagram/ClockWave.jsx"},{"name":"EdgeLabel","sourcePath":"components/diagram/EdgeLabel.jsx"},{"name":"Wire","sourcePath":"components/diagram/Wire.jsx"},{"name":"WireEdge","sourcePath":"components/diagram/WireEdge.jsx"},{"name":"ClockControls","sourcePath":"components/shell/ClockControls.jsx"},{"name":"ExplorerShell","sourcePath":"components/shell/ExplorerShell.jsx"},{"name":"HopChain","sourcePath":"components/shell/HopChain.jsx"},{"name":"SidebarNav","sourcePath":"components/shell/SidebarNav.jsx"},{"name":"DirBadge","sourcePath":"components/signals/DirBadge.jsx"},{"name":"SignalChip","sourcePath":"components/signals/SignalChip.jsx"},{"name":"StatusPill","sourcePath":"components/signals/StatusPill.jsx"},{"name":"InspectorCard","sourcePath":"components/teaching/InspectorCard.jsx"},{"name":"LevelLadder","sourcePath":"components/teaching/LevelLadder.jsx"},{"name":"NoteCard","sourcePath":"components/teaching/NoteCard.jsx"}],"sourceHashes":{"components/data/ReferenceTable.jsx":"fdcbacd8c754","components/data/RegisterTable.jsx":"1ec1a9902986","components/data/TraceLog.jsx":"6fd3d953f8d7","components/data/Waveform.jsx":"9836f7b05da6","components/diagram/BlockNode.jsx":"01c007d02d11","components/diagram/ClockWave.jsx":"cb89352b4373","components/diagram/EdgeLabel.jsx":"be3269e13383","components/diagram/Wire.jsx":"5d46e187855d","components/diagram/WireEdge.jsx":"bb1ff3859d16","components/shell/ClockControls.jsx":"32d6c924ca16","components/shell/ExplorerShell.jsx":"720039f3ef09","components/shell/HopChain.jsx":"7412cd8571a3","components/shell/SidebarNav.jsx":"7dea6656e2bb","components/signals/DirBadge.jsx":"2d060903ad72","components/signals/SignalChip.jsx":"2033af8b59ff","components/signals/StatusPill.jsx":"e59e4c0ef612","components/teaching/InspectorCard.jsx":"b8c97b2cbd91","components/teaching/LevelLadder.jsx":"01fb610c4448","components/teaching/NoteCard.jsx":"2a04f1dd3d59"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.AMBADesignKit_f511ca = window.AMBADesignKit_f511ca || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/data/ReferenceTable.jsx
try { (() => {
/* Three-column reference row list: name · encoding/width · meaning. */
function ReferenceTable({
  rows = [],
  nameWidth = 170,
  metaWidth = 96,
  maxWidth = 900
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid var(--line-canvas)',
      borderRadius: 'var(--r-card)',
      background: 'var(--surface-note)',
      overflow: 'hidden',
      maxWidth
    }
  }, rows.map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: r.name + i,
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 18,
      padding: '14px 22px',
      borderTop: i === 0 ? 'none' : '1px solid var(--line-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '500 12px/1.5 var(--font-mono)',
      color: r.color || 'var(--text-body)',
      width: nameWidth,
      flex: 'none'
    }
  }, r.name), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 11px/1.6 var(--font-mono)',
      color: 'var(--text-muted)',
      width: metaWidth,
      flex: 'none'
    }
  }, r.meta), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      lineHeight: 1.6,
      color: 'var(--text-dim)',
      flex: 1,
      textWrap: 'pretty',
      fontFamily: 'var(--font-sans)'
    }
  }, r.note))));
}
Object.assign(__ds_scope, { ReferenceTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/ReferenceTable.jsx", error: String((e && e.message) || e) }); }

// components/data/RegisterTable.jsx
try { (() => {
/* Register / address-map table. Rows are targetable. */
function RegisterTable({
  rows = [],
  label = 'REGISTERS',
  hint,
  selected,
  onSelect,
  addrWidth = 96
}) {
  return /*#__PURE__*/React.createElement("div", null, label && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 11px/1 var(--font-mono)',
      letterSpacing: '.16em',
      color: 'var(--text-label)',
      marginBottom: 10
    }
  }, label, hint ? ' · ' + hint : ''), rows.map(r => {
    const on = r.id !== undefined ? r.id === selected : r.name === selected;
    return /*#__PURE__*/React.createElement("div", {
      key: r.name,
      onClick: onSelect ? () => onSelect(r.id !== undefined ? r.id : r.name) : undefined,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '9px 11px',
        marginBottom: 5,
        borderRadius: 'var(--r-chip)',
        background: on ? 'color-mix(in oklch, var(--sig-request) 12%, var(--surface-block))' : 'var(--surface-block)',
        border: '1px solid ' + (on ? 'color-mix(in oklch, var(--sig-request) 40%, transparent)' : 'var(--line-chip)'),
        cursor: onSelect ? 'pointer' : 'default'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: '400 11px/1 var(--font-mono)',
        color: 'var(--text-muted)',
        width: addrWidth,
        flex: 'none'
      }
    }, r.addr), /*#__PURE__*/React.createElement("div", {
      style: {
        font: '500 12px/1 var(--font-mono)',
        color: 'var(--text-body)',
        flex: 1
      }
    }, r.name), r.access && /*#__PURE__*/React.createElement("div", {
      style: {
        font: '400 10px/1 var(--font-mono)',
        color: 'var(--text-label)'
      }
    }, r.access), /*#__PURE__*/React.createElement("div", {
      style: {
        font: '400 12px/1 var(--font-mono)',
        color: r.valueColor || 'var(--pchannel)'
      }
    }, r.value));
  }));
}
Object.assign(__ds_scope, { RegisterTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/RegisterTable.jsx", error: String((e && e.message) || e) }); }

// components/data/TraceLog.jsx
try { (() => {
/* Cycle-by-cycle trace: what happened, and which rule fired. */
function TraceLog({
  entries = [],
  label = 'TRACE',
  max
}) {
  const list = max ? entries.slice(-max) : entries;
  return /*#__PURE__*/React.createElement("div", null, label && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 11px/1 var(--font-mono)',
      letterSpacing: '.2em',
      color: 'var(--text-label)',
      marginBottom: 14
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid var(--line-canvas)',
      borderRadius: 'var(--r-card)',
      background: 'var(--surface-note)',
      overflow: 'hidden'
    }
  }, list.map((e, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 16,
      padding: '12px 20px',
      borderTop: i === 0 ? 'none' : '1px solid var(--line-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 11px/1.5 var(--font-mono)',
      color: 'var(--text-mono-dim)',
      width: 34,
      flex: 'none'
    }
  }, 'T' + e.cycle), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '500 11px/1.5 var(--font-mono)',
      color: e.color || 'var(--text-body-2)',
      width: 92,
      flex: 'none'
    }
  }, e.state), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 12px/1.5 var(--font-mono)',
      color: 'var(--text-dim)',
      flex: 1,
      textWrap: 'pretty'
    }
  }, e.text)))));
}
Object.assign(__ds_scope, { TraceLog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/TraceLog.jsx", error: String((e && e.message) || e) }); }

// components/data/Waveform.jsx
try { (() => {
/* Cycle-accurate waveform: clock rows, single-bit rows, bus rows. */
function Waveform({
  rows = [],
  cycles = 8,
  cell = 64,
  gutter = 118,
  label,
  revision,
  now = -1
}) {
  const H = 26,
    top = 2,
    bottom = 22;
  return /*#__PURE__*/React.createElement("div", null, label && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 11px/1 var(--font-mono)',
      letterSpacing: '.2em',
      color: 'var(--text-label)',
      marginBottom: 14
    }
  }, label, revision ? ' · ' + revision : ''), /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid var(--line-canvas)',
      borderRadius: 'var(--r-card)',
      background: 'var(--surface-note)',
      padding: '18px 0 14px',
      overflowX: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      padding: '0 18px 10px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: gutter,
      flex: 'none'
    }
  }), Array.from({
    length: cycles
  }, (_, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      width: cell,
      flex: 'none',
      font: '400 10px/1 var(--font-mono)',
      color: i === now ? 'var(--sig-request)' : 'var(--text-label)'
    }
  }, 'T' + i))), rows.map(row => /*#__PURE__*/React.createElement("div", {
    key: row.name,
    style: {
      display: 'flex',
      alignItems: 'center',
      padding: '0 18px',
      height: 34
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: gutter,
      flex: 'none',
      font: '400 11px/1 var(--font-mono)',
      color: row.color || 'var(--text-body-2)',
      whiteSpace: 'nowrap',
      overflow: 'hidden'
    }
  }, row.name), Array.from({
    length: cycles
  }, (_, i) => {
    const v = row.values ? row.values[i] : undefined;
    const prev = i > 0 && row.values ? row.values[i - 1] : undefined;
    const col = row.color || 'var(--text-body-2)';
    if (row.kind === 'clk') {
      const g = 'var(--line-strong)';
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          width: cell,
          flex: 'none',
          height: H,
          position: 'relative'
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: 0,
          width: '50%',
          top,
          borderTop: '1.5px solid ' + g
        }
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: '50%',
          width: '50%',
          top: bottom,
          borderTop: '1.5px solid ' + g
        }
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: '50%',
          top,
          height: 20,
          borderLeft: '1.5px solid ' + g
        }
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: 0,
          top,
          height: 20,
          borderLeft: '1.5px solid ' + g
        }
      }));
    }
    if (row.kind === 'bus') {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          width: cell,
          flex: 'none',
          height: H,
          position: 'relative'
        }
      }, v !== undefined && v !== null && v !== '' && /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: 0,
          right: 2,
          top: 3,
          height: 19,
          borderRadius: 3,
          background: 'color-mix(in oklch, ' + col + ' 14%, transparent)',
          border: '1px solid color-mix(in oklch, ' + col + ' 45%, transparent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          font: '400 9px/1 var(--font-mono)',
          color: col
        }
      }, v)));
    }
    const high = v === 1 || v === true;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        width: cell,
        flex: 'none',
        height: H,
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: high ? top : bottom,
        borderTop: '1.5px solid ' + col
      }
    }), i > 0 && prev !== undefined && high !== (prev === 1 || prev === true) && /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top,
        height: 20,
        borderLeft: '1.5px solid ' + col
      }
    }));
  })))));
}
Object.assign(__ds_scope, { Waveform });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Waveform.jsx", error: String((e && e.message) || e) }); }

// components/diagram/BlockNode.jsx
try { (() => {
/* A block in the network: name, role, address range or live state. */
function BlockNode({
  label,
  sub,
  range,
  rangeColor,
  accent = 'var(--sig-request)',
  selected = false,
  state,
  stateColor,
  controls = [],
  width = 176,
  height,
  x,
  y,
  onClick,
  onContextMenu,
  children
}) {
  const placed = x !== undefined && y !== undefined;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    onContextMenu: onContextMenu,
    style: {
      position: placed ? 'absolute' : undefined,
      left: placed ? x : undefined,
      top: placed ? y : undefined,
      width,
      minHeight: height || 66,
      padding: '11px 12px',
      borderRadius: 'var(--r-block)',
      background: 'var(--surface-card)',
      border: '1px solid ' + (selected ? 'color-mix(in oklch, ' + accent + ' 62%, transparent)' : 'var(--line-card)'),
      boxShadow: selected ? '0 0 0 1px color-mix(in oklch, ' + accent + ' 40%, transparent), 0 0 22px -8px ' + accent : 'none',
      cursor: onClick ? 'pointer' : 'default',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      gap: 4,
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '500 13px/1.1 var(--font-mono)',
      letterSpacing: '.03em',
      color: selected ? accent : 'var(--text-hi)'
    }
  }, label), sub && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 10px/1.2 var(--font-mono)',
      color: 'var(--text-mono-dim)'
    }
  }, sub), range && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 10px/1.2 var(--font-mono)',
      color: rangeColor || 'var(--text-label)'
    }
  }, range), state && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 3,
      font: '500 10px/1.2 var(--font-mono)',
      color: stateColor || accent
    }
  }, state), controls.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 4,
      marginTop: 8
    }
  }, controls.map(c => /*#__PURE__*/React.createElement("span", {
    key: c.label,
    onClick: e => {
      e.stopPropagation();
      c.onClick && c.onClick();
    },
    style: {
      font: '500 9.5px/1 var(--font-mono)',
      padding: '5px 7px',
      borderRadius: 'var(--r-wire)',
      border: '1px solid ' + (c.on ? 'color-mix(in oklch, ' + (c.color || accent) + ' 44%, transparent)' : 'var(--line-chip)'),
      background: c.on ? 'color-mix(in oklch, ' + (c.color || accent) + ' 16%, var(--surface-block))' : 'var(--surface-block)',
      color: c.on ? c.color || accent : 'var(--text-mono-dim)',
      cursor: 'pointer'
    }
  }, c.label))), children);
}
Object.assign(__ds_scope, { BlockNode });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/diagram/BlockNode.jsx", error: String((e && e.message) || e) }); }

// components/diagram/ClockWave.jsx
try { (() => {
/* A real square wave: rise/fall edges, one period, marching in its travel direction. */
function ClockWave({
  width = 120,
  height = 18,
  period = 24,
  running = true,
  gated = false,
  dir = 'out',
  color = 'var(--text-label)'
}) {
  const hi = 2,
    lo = height - 2;
  let d = 'M0,' + lo;
  for (let x = 0; x <= width * 2; x += period) {
    d += ' L' + x + ',' + lo + ' L' + x + ',' + hi + ' L' + (x + period / 2) + ',' + hi + ' L' + (x + period / 2) + ',' + lo;
  }
  const clipId = 'clkclip-' + width + '-' + height + '-' + period;
  if (gated) {
    return /*#__PURE__*/React.createElement("svg", {
      width: width,
      height: height,
      style: {
        display: 'block',
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("line", {
      x1: "0",
      y1: lo,
      x2: width,
      y2: lo,
      stroke: color,
      strokeWidth: "1.5",
      strokeDasharray: "4 4"
    }));
  }
  return /*#__PURE__*/React.createElement("svg", {
    width: width,
    height: height,
    style: {
      display: 'block',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("clipPath", {
    id: clipId
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0",
    y: "0",
    width: width,
    height: height
  }))), /*#__PURE__*/React.createElement("g", {
    clipPath: 'url(#' + clipId + ')'
  }, /*#__PURE__*/React.createElement("path", {
    d: d,
    fill: "none",
    stroke: color,
    strokeWidth: "1.5",
    style: {
      ['--clk-period']: period + 'px',
      animation: running ? 'clkMarch .9s linear infinite' : 'none',
      animationDirection: dir === 'back' ? 'reverse' : 'normal',
      transform: 'translateX(' + (dir === 'back' ? 0 : -period) + 'px)'
    }
  })));
}
Object.assign(__ds_scope, { ClockWave });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/diagram/ClockWave.jsx", error: String((e && e.message) || e) }); }

// components/diagram/EdgeLabel.jsx
try { (() => {
/* A port or bundle name pinned to a wire inside the network canvas. */
function EdgeLabel({
  label,
  x = 0,
  y = 0,
  color = 'var(--text-label)',
  bg = 'var(--bg-page)'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: x,
      top: y,
      font: '400 9px/1 var(--font-mono)',
      color,
      background: bg,
      padding: '2px 4px',
      whiteSpace: 'nowrap'
    }
  }, label);
}
Object.assign(__ds_scope, { EdgeLabel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/diagram/EdgeLabel.jsx", error: String((e && e.message) || e) }); }

// components/diagram/Wire.jsx
try { (() => {
const HUES = {
  request: 'var(--sig-request)',
  accept: 'var(--sig-accept)',
  stall: 'var(--sig-stall)',
  error: 'var(--sig-error)',
  idle: 'var(--sig-idle)'
};

/* A horizontal wire between two blocks: port label, live signal, flow dot. */
function Wire({
  port,
  signal = 'idle',
  message,
  dir = 'out',
  width,
  flex,
  thickness = 3,
  dashed = false
}) {
  const color = HUES[signal] || signal;
  const moving = signal !== 'idle';
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      minWidth: 0,
      width,
      flex: flex || (width ? 'none' : 1)
    }
  }, port && /*#__PURE__*/React.createElement("span", {
    style: {
      font: '400 9px/1 var(--font-mono)',
      color,
      whiteSpace: 'nowrap'
    }
  }, port), /*#__PURE__*/React.createElement("span", {
    style: {
      height: thickness,
      borderRadius: 'var(--r-wire)',
      background: dashed ? 'transparent' : color,
      backgroundImage: dashed ? 'repeating-linear-gradient(90deg,' + color + ' 0 6px,transparent 6px 12px)' : undefined,
      position: 'relative',
      display: 'block'
    }
  }, moving && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: -2,
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: color,
      boxShadow: '0 0 8px ' + color,
      animation: (dir === 'back' ? 'flowL' : 'flowR') + ' 1.6s linear infinite'
    }
  })), message && /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 8px/1.2 var(--font-mono)',
      color,
      whiteSpace: 'nowrap'
    }
  }, message));
}
Object.assign(__ds_scope, { Wire });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/diagram/Wire.jsx", error: String((e && e.message) || e) }); }

// components/diagram/WireEdge.jsx
try { (() => {
const HUES = {
  request: 'var(--sig-request)',
  accept: 'var(--sig-accept)',
  stall: 'var(--sig-stall)',
  error: 'var(--sig-error)',
  idle: 'var(--sig-idle)'
};

/* One routed edge inside a network <svg>. Must be rendered inside an <svg>. */
function WireEdge({
  d,
  signal = 'idle',
  dir = 'out',
  width = 1.6,
  dash = '5 5',
  handshake = false,
  markerId
}) {
  const color = HUES[signal] || signal;
  const moving = signal !== 'idle';
  const id = markerId || 'arw-' + Math.abs(String(d).length * 31 + (signal.length || 0));
  return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("marker", {
    id: id,
    viewBox: "0 0 8 8",
    refX: "7",
    refY: "4",
    markerWidth: "7",
    markerHeight: "7",
    orient: "auto"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M0,0 L8,4 L0,8 Z",
    fill: color
  }))), /*#__PURE__*/React.createElement("path", {
    d: d,
    fill: "none",
    stroke: color,
    strokeWidth: width,
    strokeDasharray: moving ? dash : undefined,
    markerEnd: 'url(#' + id + ')',
    markerStart: handshake ? 'url(#' + id + ')' : undefined,
    style: {
      animation: moving ? (dir === 'back' ? 'flowB' : 'flowF') + ' .9s linear infinite' : undefined
    }
  }));
}
Object.assign(__ds_scope, { WireEdge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/diagram/WireEdge.jsx", error: String((e && e.message) || e) }); }

// components/shell/ClockControls.jsx
try { (() => {
/* 1 CLK / RUN / RESET plus the live cycle counter and bus phase. */
function ClockControls({
  label = 'CLOCK',
  cycle = 0,
  phase = 'IDLE',
  running = false,
  onStep,
  onRun,
  onReset
}) {
  const btn = (bg, stroke, fg) => ({
    padding: '9px 14px',
    borderRadius: 'var(--r-chip)',
    border: '1px solid ' + stroke,
    background: bg,
    font: '500 12px/1 var(--font-mono)',
    color: fg,
    cursor: 'pointer'
  });
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 11px/1 var(--font-mono)',
      letterSpacing: '.2em',
      color: 'var(--text-label)',
      marginBottom: 12
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 7,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onStep,
    style: btn('color-mix(in oklch, var(--sig-request) 14%, var(--surface-block))', 'color-mix(in oklch, var(--sig-request) 34%, transparent)', 'oklch(0.80 0.12 245)')
  }, "1 CLK"), /*#__PURE__*/React.createElement("div", {
    onClick: onRun,
    style: running ? btn('color-mix(in oklch, var(--sig-stall) 16%, var(--surface-block))', 'color-mix(in oklch, var(--sig-stall) 40%, transparent)', 'var(--sig-stall)') : btn('color-mix(in oklch, var(--sig-accept) 13%, var(--surface-block))', 'color-mix(in oklch, var(--sig-accept) 32%, transparent)', 'var(--sig-accept)')
  }, running ? 'PAUSE' : 'RUN'), /*#__PURE__*/React.createElement("div", {
    onClick: onReset,
    style: btn('var(--surface-card-2)', 'var(--line-canvas)', 'var(--text-muted)')
  }, "RESET")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      font: '400 12px/1.6 var(--font-mono)',
      color: 'var(--text-mono-dim)'
    }
  }, 'T' + cycle + ' · ' + phase));
}
Object.assign(__ds_scope, { ClockControls });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/shell/ClockControls.jsx", error: String((e && e.message) || e) }); }

// components/shell/HopChain.jsx
try { (() => {
/* Live hop-chain breadcrumbs: the path a transfer takes through the network. */
function HopChain({
  items = [],
  onSelect
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      flexWrap: 'wrap',
      minWidth: 0
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: it.label + i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onSelect ? () => onSelect(it, i) : undefined,
    style: {
      padding: '7px 13px',
      borderRadius: 'var(--r-chip)',
      border: '1px solid ' + (it.active ? 'color-mix(in oklch, ' + (it.color || 'var(--sig-request)') + ' 46%, transparent)' : 'var(--line-chip)'),
      background: it.active ? 'color-mix(in oklch, ' + (it.color || 'var(--sig-request)') + ' 14%, var(--surface-block))' : 'var(--surface-card)',
      font: '500 12px/1 var(--font-mono)',
      color: it.active ? it.color || 'var(--sig-request)' : 'var(--text-mono-dim)',
      cursor: onSelect ? 'pointer' : 'default',
      whiteSpace: 'nowrap'
    }
  }, it.label), i < items.length - 1 && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 12px/1 var(--font-mono)',
      color: 'oklch(0.42 0.01 258)'
    }
  }, it.arrow || '→'))));
}
Object.assign(__ds_scope, { HopChain });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/shell/HopChain.jsx", error: String((e && e.message) || e) }); }

// components/shell/SidebarNav.jsx
try { (() => {
/* The EXPLORE / REFERENCE rail: grouped mono rows with a square status dot. */
function SidebarNav({
  label = 'EXPLORE',
  items = [],
  active,
  onSelect,
  note
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 11px/1 var(--font-mono)',
      letterSpacing: '.2em',
      color: 'var(--text-label)',
      marginBottom: 14
    }
  }, label), items.map(it => {
    const on = it.id === active;
    return /*#__PURE__*/React.createElement("div", {
      key: it.id,
      onClick: onSelect ? () => onSelect(it.id) : undefined,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 11,
        padding: '11px 13px',
        marginBottom: 4,
        borderRadius: 'var(--r-nav)',
        background: on ? 'var(--surface-block)' : 'transparent',
        borderLeft: '2px solid ' + (on ? it.color || 'var(--sig-request)' : 'transparent'),
        cursor: onSelect ? 'pointer' : 'default'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 7,
        height: 7,
        borderRadius: 'var(--r-wire)',
        flex: 'none',
        background: on ? it.color || 'var(--sig-request)' : 'var(--sig-idle)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        font: '500 13px/1 var(--font-mono)',
        color: on ? 'var(--text-hi)' : 'var(--text-mono-dim)'
      }
    }, it.label));
  }), note && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--line-nav)',
      margin: '26px 0 18px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 12px/1.7 var(--font-mono)',
      color: 'var(--text-mono-dim)'
    }
  }, note)));
}
Object.assign(__ds_scope, { SidebarNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/shell/SidebarNav.jsx", error: String((e && e.message) || e) }); }

// components/shell/ExplorerShell.jsx
try { (() => {
/* Full page shell: sticky header with hop-chain, left rail, content column. */
function ExplorerShell({
  protocol = 'APB',
  title = 'Network Explorer',
  backHref,
  backLabel,
  crumbs = [],
  onCrumb,
  statusLine,
  statusNote,
  statusColor = 'var(--sig-accept)',
  navLabel = 'EXPLORE',
  views = [],
  activeView,
  onView,
  navNote,
  clock,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      background: 'var(--bg-page)',
      color: 'var(--text-hi)',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 28,
      padding: '16px 34px',
      borderBottom: '1px solid var(--line-rule)',
      position: 'sticky',
      top: 0,
      zIndex: 30,
      background: 'var(--bg-header)',
      backdropFilter: 'blur(6px)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 250
    }
  }, backHref ? /*#__PURE__*/React.createElement("a", {
    href: backHref,
    style: {
      font: '400 11px/1 var(--font-mono)',
      letterSpacing: '.22em',
      color: 'var(--text-mono-dim)',
      textDecoration: 'none'
    }
  }, '← ' + (backLabel || protocol)) : /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 11px/1 var(--font-mono)',
      letterSpacing: '.22em',
      color: 'var(--text-mono-dim)'
    }
  }, protocol), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 23,
      fontWeight: 700,
      letterSpacing: '-.01em',
      marginTop: 5
    }
  }, title)), /*#__PURE__*/React.createElement(__ds_scope.HopChain, {
    items: crumbs,
    onSelect: onCrumb
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      paddingLeft: 26,
      borderLeft: '1px solid var(--line-rule)',
      textAlign: 'right'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '500 12px/1.3 var(--font-mono)',
      color: statusColor
    }
  }, statusLine), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 12px/1.4 var(--font-mono)',
      color: 'var(--text-muted)',
      marginTop: 3
    }
  }, statusNote))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 252,
      flex: 'none',
      padding: '30px 24px 60px',
      borderRight: '1px solid var(--line-rule)',
      position: 'sticky',
      top: 78
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.SidebarNav, {
    label: navLabel,
    items: views,
    active: activeView,
    onSelect: onView,
    note: navNote
  }), clock && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--line-nav)',
      margin: '22px 0 18px'
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.ClockControls, clock))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      padding: '32px 38px 90px',
      maxWidth: 1180
    }
  }, children)));
}
Object.assign(__ds_scope, { ExplorerShell });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/shell/ExplorerShell.jsx", error: String((e && e.message) || e) }); }

// components/signals/DirBadge.jsx
try { (() => {
/* Direction badge: which side drives this signal. */
function DirBadge({
  from = 'M',
  to = 'S',
  label,
  color = 'var(--text-mono-dim)'
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      font: '400 9.5px/1 var(--font-mono)',
      letterSpacing: '.06em',
      padding: '4px 7px',
      borderRadius: 'var(--r-wire)',
      color,
      background: 'var(--surface-chip)',
      border: '1px solid var(--line-chip)',
      whiteSpace: 'nowrap'
    }
  }, label || from + ' → ' + to);
}
Object.assign(__ds_scope, { DirBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/signals/DirBadge.jsx", error: String((e && e.message) || e) }); }

// components/signals/SignalChip.jsx
try { (() => {
/* A signal or channel name as a mono chip, tinted by its channel hue. */
function SignalChip({
  name,
  color = 'var(--text-body-2)',
  active = false,
  size = 'md',
  onClick
}) {
  const s = size === 'sm' ? {
    font: '400 10px/1 var(--font-mono)',
    padding: '4px 8px'
  } : size === 'lg' ? {
    font: '600 12px/1 var(--font-mono)',
    padding: '5px 10px'
  } : {
    font: '500 11px/1 var(--font-mono)',
    padding: '4px 9px'
  };
  const tinted = active || color !== 'var(--text-body-2)';
  return /*#__PURE__*/React.createElement("span", {
    onClick: onClick,
    style: {
      ...s,
      borderRadius: 'var(--r-chip)',
      whiteSpace: 'nowrap',
      color: tinted ? color : 'var(--text-body-2)',
      background: tinted ? 'color-mix(in oklch, ' + color + ' 14%, transparent)' : 'var(--surface-chip)',
      border: '1px solid ' + (tinted ? 'color-mix(in oklch, ' + color + ' 38%, transparent)' : 'var(--line-chip)'),
      cursor: onClick ? 'pointer' : 'default'
    }
  }, name);
}
Object.assign(__ds_scope, { SignalChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/signals/SignalChip.jsx", error: String((e && e.message) || e) }); }

// components/signals/StatusPill.jsx
try { (() => {
/* Status pill with an optional pulsing dot: readiness, live/idle state. */
function StatusPill({
  label,
  color = 'var(--ok)',
  pulse = false
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7,
      font: '400 10.5px/1 var(--font-mono)',
      color,
      background: 'color-mix(in oklch, ' + color + ' 12%, transparent)',
      border: '1px solid color-mix(in oklch, ' + color + ' 38%, transparent)',
      borderRadius: 'var(--r-pill)',
      padding: '4px 11px 4px 9px',
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: color,
      animation: pulse ? 'readyPulse 2.2s ease-in-out infinite' : 'none'
    }
  }), label);
}
Object.assign(__ds_scope, { StatusPill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/signals/StatusPill.jsx", error: String((e && e.message) || e) }); }

// components/teaching/InspectorCard.jsx
try { (() => {
/* Inspector for the selected block: what it is, its rules, its ports. */
function InspectorCard({
  name,
  sub,
  accent = 'var(--sig-request)',
  prose,
  rulesTitle = 'RULES',
  rules = [],
  ports = [],
  portsTitle = 'PORTS',
  emptyPorts
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 18,
      flexWrap: 'wrap',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 420px',
      minWidth: 340,
      background: 'var(--surface-card)',
      border: '1px solid var(--line-card)',
      borderTop: '2px solid ' + accent,
      borderRadius: 'var(--r-card)',
      padding: '20px 22px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 10,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 18px/1 var(--font-mono)',
      color: accent
    }
  }, name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-dim)'
    }
  }, sub)), prose && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      lineHeight: 1.62,
      color: 'var(--text-body)',
      margin: '12px 0 16px',
      textWrap: 'pretty'
    }
  }, prose), rules.length > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 10px/1 var(--font-mono)',
      letterSpacing: '.16em',
      color: 'var(--text-label)',
      marginBottom: 8
    }
  }, rulesTitle), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 7
    }
  }, rules.map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 9,
      alignItems: 'flex-start',
      fontSize: 12.5,
      lineHeight: 1.55,
      color: 'var(--text-body-2)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 'none',
      width: 5,
      height: 5,
      borderRadius: '50%',
      background: accent,
      marginTop: 7
    }
  }), /*#__PURE__*/React.createElement("span", null, r)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 300px',
      minWidth: 280,
      background: 'var(--surface-card-2)',
      border: '1px solid var(--line-card)',
      borderRadius: 'var(--r-card)',
      padding: '18px 20px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 10px/1 var(--font-mono)',
      letterSpacing: '.16em',
      color: 'var(--text-label)',
      marginBottom: 11
    }
  }, portsTitle), ports.length > 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, ports.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.name,
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr auto',
      gap: 10,
      alignItems: 'baseline',
      paddingBottom: 6,
      borderBottom: '1px solid var(--line-subtle)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: '400 11.5px/1.4 var(--font-mono)',
      color: p.color || 'var(--text-body-2)'
    }
  }, p.name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-muted)',
      textAlign: 'right'
    }
  }, p.note)))) : /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      lineHeight: 1.6,
      color: 'var(--text-muted)'
    }
  }, emptyPorts || 'No ports of its own on this interface.')));
}
Object.assign(__ds_scope, { InspectorCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/teaching/InspectorCard.jsx", error: String((e && e.message) || e) }); }

// components/teaching/LevelLadder.jsx
try { (() => {
/* Progressive levels: each level adds exactly one idea to the previous picture. */
function LevelLadder({
  levels = [],
  active,
  onPick,
  label = 'LEVELS',
  accent = 'var(--sig-accept)'
}) {
  return /*#__PURE__*/React.createElement("div", null, label && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 11px/1 var(--font-mono)',
      letterSpacing: '.2em',
      color: 'var(--text-label)',
      margin: '0 0 12px'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 9,
      flexWrap: 'wrap'
    }
  }, levels.map(l => {
    const on = l.id === active;
    return /*#__PURE__*/React.createElement("div", {
      key: l.id,
      onClick: onPick ? () => onPick(l.id) : undefined,
      style: {
        padding: '11px 15px',
        borderRadius: 'var(--r-nav)',
        minWidth: 112,
        border: '1px solid ' + (on ? 'color-mix(in oklch, ' + accent + ' 46%, transparent)' : 'var(--line-chip)'),
        background: on ? 'color-mix(in oklch, ' + accent + ' 12%, var(--surface-card))' : 'var(--surface-card)',
        cursor: onPick ? 'pointer' : 'default'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: '500 12px/1 var(--font-mono)',
        color: on ? accent : 'var(--text-label)'
      }
    }, l.id), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        color: on ? 'var(--text-hi)' : 'var(--text-muted)',
        marginTop: 6
      }
    }, l.name));
  })));
}
Object.assign(__ds_scope, { LevelLadder });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/teaching/LevelLadder.jsx", error: String((e && e.message) || e) }); }

// components/teaching/NoteCard.jsx
try { (() => {
/* The level note: what this level adds, in one sentence. */
function NoteCard({
  label,
  children,
  accent = 'var(--sig-accept)',
  labelWidth = 150,
  maxWidth = 900
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 26,
      alignItems: 'flex-start',
      maxWidth,
      padding: '20px 24px',
      borderLeft: '2px solid ' + accent,
      background: 'var(--surface-note)',
      borderRadius: '0 var(--r-note) var(--r-note) 0'
    }
  }, label && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '500 12px/1.5 var(--font-mono)',
      color: accent,
      flex: 'none',
      width: labelWidth
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      lineHeight: 1.6,
      color: 'var(--text-body)',
      textWrap: 'pretty'
    }
  }, children));
}
Object.assign(__ds_scope, { NoteCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/teaching/NoteCard.jsx", error: String((e && e.message) || e) }); }

__ds_ns.ReferenceTable = __ds_scope.ReferenceTable;

__ds_ns.RegisterTable = __ds_scope.RegisterTable;

__ds_ns.TraceLog = __ds_scope.TraceLog;

__ds_ns.Waveform = __ds_scope.Waveform;

__ds_ns.BlockNode = __ds_scope.BlockNode;

__ds_ns.ClockWave = __ds_scope.ClockWave;

__ds_ns.EdgeLabel = __ds_scope.EdgeLabel;

__ds_ns.Wire = __ds_scope.Wire;

__ds_ns.WireEdge = __ds_scope.WireEdge;

__ds_ns.ClockControls = __ds_scope.ClockControls;

__ds_ns.ExplorerShell = __ds_scope.ExplorerShell;

__ds_ns.HopChain = __ds_scope.HopChain;

__ds_ns.SidebarNav = __ds_scope.SidebarNav;

__ds_ns.DirBadge = __ds_scope.DirBadge;

__ds_ns.SignalChip = __ds_scope.SignalChip;

__ds_ns.StatusPill = __ds_scope.StatusPill;

__ds_ns.InspectorCard = __ds_scope.InspectorCard;

__ds_ns.LevelLadder = __ds_scope.LevelLadder;

__ds_ns.NoteCard = __ds_scope.NoteCard;

})();
