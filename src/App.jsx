import React, { useState, useEffect, useRef, useMemo } from 'react';
// Only import icons that are actually used in JSX
import {
  Download, Upload, Save, LayoutTemplate, Square,
  Grid3X3, Settings, Plus, Trash2, Maximize
} from 'lucide-react';

// --- TYPES & CONSTANTS ---

const THEMES = {
  dark: {
    id: 'dark', name: 'Dark (Default)',
    bg: '#121214', grid: '#232328',
    sectionBg: '#1c1c21', sectionBorder: '#3f3f46',
    text: '#ececec', accent: '#8b5cf6'
  },
  light: {
    id: 'light', name: 'Notion Light',
    bg: '#ffffff', grid: '#f0f0f0',
    sectionBg: '#f7f7f5', sectionBorder: '#e5e5e5',
    text: '#37352f', accent: '#2563eb'
  },
  blueprint: {
    id: 'blueprint', name: 'Blueprint',
    bg: '#1e3a8a', grid: '#2563eb',
    sectionBg: 'transparent', sectionBorder: '#60a5fa',
    text: '#ffffff', accent: '#93c5fd'
  }
};

const DEFAULT_CONFIG = {
  width: 1920,
  height: 1080,
  cols: 15,
  rows: 7,
  margin: 32,
  gap: 16,
  themeId: 'dark',
  showGridLines: true
};

const TEMPLATES = [
  {
    name: "Notion Command Center",
    config: { ...DEFAULT_CONFIG, cols: 15, rows: 7 },
    sections: [
      { id: '1', title: 'Capture Inbox', col: 0, row: 0, colSpan: 3, rowSpan: 2, color: '#8b5cf6' },
      { id: '2', title: 'Today', col: 3, row: 0, colSpan: 4, rowSpan: 2, color: '#3b82f6' },
      { id: '3', title: 'Tasks', col: 7, row: 0, colSpan: 3, rowSpan: 2, color: '#10b981' },
      { id: '4', title: 'Projects', col: 10, row: 0, colSpan: 3, rowSpan: 2, color: '#0ea5e9' },
      { id: '5', title: 'Areas', col: 13, row: 0, colSpan: 2, rowSpan: 2, color: '#f59e0b' },
      
      { id: '6', title: 'Resources', col: 0, row: 2, colSpan: 4, rowSpan: 2, color: '#14b8a6' },
      { id: '7', title: 'Databases', col: 4, row: 2, colSpan: 7, rowSpan: 2, color: '#8b5cf6' },
      { id: '8', title: 'Templates', col: 11, row: 2, colSpan: 4, rowSpan: 2, color: '#eab308' },
      
      { id: '9', title: 'Meetings', col: 0, row: 4, colSpan: 4, rowSpan: 2, color: '#ef4444' },
      { id: '10', title: 'Content', col: 4, row: 4, colSpan: 4, rowSpan: 2, color: '#3b82f6' },
      { id: '11', title: 'AI Tools', col: 8, row: 4, colSpan: 3, rowSpan: 2, color: '#d946ef' },
      { id: '12', title: 'Automations', col: 11, row: 4, colSpan: 4, rowSpan: 2, color: '#06b6d4' },
      
      { id: '13', title: 'Archive', col: 0, row: 6, colSpan: 4, rowSpan: 1, color: '#64748b' },
      { id: '14', title: 'Admin', col: 4, row: 6, colSpan: 4, rowSpan: 1, color: '#f43f5e' },
      { id: '15', title: 'Search', col: 8, row: 6, colSpan: 7, rowSpan: 1, color: '#3b82f6' }
    ]
  },
  {
    name: "Blank 15x7 Grid",
    config: { ...DEFAULT_CONFIG, cols: 15, rows: 7 },
    sections: []
  },
  {
    name: "Stream Deck Compact (5x3)",
    config: { ...DEFAULT_CONFIG, cols: 5, rows: 3, width: 800, height: 480, margin: 16, gap: 12 },
    sections: [
       { id: 's1', title: 'Audio', col: 0, row: 0, colSpan: 2, rowSpan: 1, color: '#8b5cf6' },
       { id: 's2', title: 'Scenes', col: 2, row: 0, colSpan: 3, rowSpan: 1, color: '#3b82f6' }
    ]
  }
];

// --- UTILS ---

const generateId = () => Math.random().toString(36).substr(2, 9);

const downloadJson = (data, filename) => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  // Must be in DOM for Firefox; revoke after the click tick completes
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 100);
};

// --- MAIN APP COMPONENT ---

export default function TouchPortalDesigner() {
  const [config, setConfig] = useState(TEMPLATES[0].config);
  const [sections, setSections] = useState(TEMPLATES[0].sections);
  const [selectedId, setSelectedId] = useState(null);
  const [zoom, setZoom] = useState(0.8);
  const svgRef = useRef(null);

  // Computed layout values
  const layout = useMemo(() => {
    const { width, height, cols, rows, margin, gap } = config;
    const availWidth = width - (margin * 2);
    const availHeight = height - (margin * 2);
    const cellW = (availWidth - (gap * (cols - 1))) / cols;
    const cellH = (availHeight - (gap * (rows - 1))) / rows;
    return { cellW, cellH, availWidth, availHeight };
  }, [config]);

  const activeTheme = THEMES[config.themeId];
  const selectedSection = sections.find(s => s.id === selectedId);

  // --- ACTIONS ---

  const handleAddSection = () => {
    const newSection = {
      id: generateId(),
      title: 'New Section',
      col: 0, row: 0,
      colSpan: 2, rowSpan: 2,
      color: activeTheme.accent
    };
    setSections([...sections, newSection]);
    setSelectedId(newSection.id);
  };

  const handleUpdateSection = (id, updates) => {
    setSections(sections.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const handleDeleteSection = (id) => {
    setSections(sections.filter(s => s.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  const loadTemplate = (template) => {
    if (confirm("Replace current layout with template?")) {
      setConfig(template.config);
      setSections(template.sections);
      setSelectedId(null);
    }
  };

  const exportPNG = () => {
    if (!svgRef.current) return;

    // Serialize the SVG. Strip selection states so they don't appear in the export.
    const svgData = new XMLSerializer().serializeToString(svgRef.current);

    // Encode SVG to base64 safely using TextEncoder (replaces deprecated unescape/btoa)
    const encoded = new TextEncoder().encode(svgData);
    const binaryStr = Array.from(encoded).map(b => String.fromCharCode(b)).join('');
    const base64 = btoa(binaryStr);

    const canvas = document.createElement('canvas');
    canvas.width = config.width;
    canvas.height = config.height;
    const ctx = canvas.getContext('2d');

    const img = new Image();
    img.src = 'data:image/svg+xml;base64,' + base64;

    img.onload = () => {
      // Fill background explicitly — some browsers skip SVG rect fill on canvas
      ctx.fillStyle = activeTheme.bg;
      ctx.fillRect(0, 0, config.width, config.height);
      ctx.drawImage(img, 0, 0);

      const pngUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = pngUrl;
      a.download = 'touch-portal-wireframe.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    };

    img.onerror = () => {
      console.error('[TP Wireframe] PNG export failed: SVG could not be rasterized.');
      alert('PNG export failed. Please try again.');
    };
  };

  const exportJSON = () => {
    downloadJson({ config, sections }, 'tp-wireframe-layout.json');
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        if (data.config && data.sections) {
          setConfig(data.config);
          setSections(data.sections);
          setSelectedId(null);
        }
      } catch (err) {
        alert("Invalid JSON file.");
      }
    };
    reader.readAsText(file);
  };

  // Prevent sections from overflowing grid bounds (basic clamping)
  useEffect(() => {
    setSections(prev => prev.map(s => {
      let changed = false;
      let newS = { ...s };
      if (newS.col < 0) { newS.col = 0; changed = true; }
      if (newS.row < 0) { newS.row = 0; changed = true; }
      if (newS.col + newS.colSpan > config.cols) { 
        if (newS.colSpan > config.cols) newS.colSpan = config.cols;
        newS.col = config.cols - newS.colSpan;
        changed = true; 
      }
      if (newS.row + newS.rowSpan > config.rows) { 
        if (newS.rowSpan > config.rows) newS.rowSpan = config.rows;
        newS.row = config.rows - newS.rowSpan;
        changed = true; 
      }
      return changed ? newS : s;
    }));
  }, [config.cols, config.rows]);

  // --- RENDER HELPERS ---

  const renderGridLines = () => {
    if (!config.showGridLines) return null;
    const lines = [];
    const { margin, gap } = config;
    const { cellW, cellH } = layout;

    // Draw grid rects to show exact button placement zones
    for (let r = 0; r < config.rows; r++) {
      for (let c = 0; c < config.cols; c++) {
        const x = margin + c * (cellW + gap);
        const y = margin + r * (cellH + gap);
        lines.push(
          <rect 
            key={`grid-${r}-${c}`}
            x={x} y={y} width={cellW} height={cellH}
            fill="none"
            stroke={activeTheme.grid}
            strokeWidth="2"
            strokeDasharray="4 4"
            rx="4"
          />
        );
      }
    }
    return lines;
  };

  const renderSections = () => {
    const { margin, gap } = config;
    const { cellW, cellH } = layout;

    return sections.map(s => {
      const x = margin + s.col * (cellW + gap);
      const y = margin + s.row * (cellH + gap);
      // Width calculation: covers cell spans PLUS the gaps between them
      const w = (s.colSpan * cellW) + ((s.colSpan - 1) * gap);
      const h = (s.rowSpan * cellH) + ((s.rowSpan - 1) * gap);
      const isSelected = selectedId === s.id;

      return (
        <g 
          key={s.id} 
          transform={`translate(${x}, ${y})`}
          onClick={(e) => { e.stopPropagation(); setSelectedId(s.id); }}
          style={{ cursor: 'pointer' }}
        >
          {/* Main Background Box */}
          <rect
            x={0} y={0} width={w} height={h}
            fill={activeTheme.sectionBg}
            stroke={isSelected ? activeTheme.accent : activeTheme.sectionBorder}
            strokeWidth={isSelected ? 4 : 2}
            rx={12}
          />
          
          {/* Header Accent Line */}
          {s.color && (
            <rect
              x={0} y={0} width={w} height={4}
              fill={s.color}
              rx={2}
            />
          )}

          {/* Section Title */}
          <text
            x={16} y={28}
            fill={activeTheme.text}
            fontSize={14}
            fontWeight="600"
            fontFamily="system-ui, -apple-system, sans-serif"
            style={{ textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.8 }}
          >
            {s.title}
          </text>
          
          {/* Placeholder Icon/Indicator (Optional visual flair for wireframe) */}
          <circle cx={w - 20} cy={22} r={4} fill={s.color || activeTheme.text} opacity={0.5} />

          {/* Optional: Inner dashed placement area to indicate "put buttons here" */}
           <rect
            x={16} y={48} width={w - 32} height={h - 64}
            fill="none"
            stroke={activeTheme.text}
            strokeWidth="1"
            strokeDasharray="2 6"
            opacity={0.1}
            rx={6}
          />
        </g>
      );
    });
  };


  return (
    <div className="flex flex-col h-screen bg-[#0d0d0f] text-slate-200 font-sans overflow-hidden">
      
      {/* TOP TOOLBAR */}
      <header className="h-14 border-b border-slate-800 bg-[#121214] flex items-center justify-between px-4 shrink-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-violet-600 flex items-center justify-center">
            <LayoutTemplate size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-white">Touch Portal Layout Designer</h1>
            <p className="text-xs text-slate-500">Wireframe & Background Generator</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 rounded cursor-pointer transition-colors">
            <Upload size={14} /> Import JSON
            <input type="file" accept=".json" className="hidden" onChange={handleFileUpload} />
          </label>
          <button onClick={exportJSON} className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 rounded transition-colors">
            <Save size={14} /> Save JSON
          </button>
          <div className="w-px h-6 bg-slate-800 mx-2"></div>
          <button onClick={exportPNG} className="flex items-center gap-2 px-4 py-1.5 text-xs font-medium bg-violet-600 hover:bg-violet-500 text-white rounded transition-colors shadow-lg shadow-violet-900/20">
            <Download size={14} /> Export PNG Background
          </button>
        </div>
      </header>

      {/* MAIN WORKSPACE */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* LEFT SIDEBAR: Layers & Templates */}
        <aside className="w-64 border-r border-slate-800 bg-[#121214] flex flex-col shrink-0 overflow-y-auto">
          <div className="p-4 border-b border-slate-800">
            <button 
              onClick={handleAddSection}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded text-sm font-medium transition-colors"
            >
              <Plus size={16} /> Add New Section
            </button>
          </div>
          
          <div className="p-4 border-b border-slate-800">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Square size={12} /> Elements ({sections.length})
            </h3>
            <div className="flex flex-col gap-1">
              {sections.map(s => (
                <div 
                  key={s.id}
                  onClick={() => setSelectedId(s.id)}
                  className={`flex items-center justify-between px-3 py-2 rounded text-sm cursor-pointer border transition-colors ${
                    selectedId === s.id 
                      ? 'bg-violet-900/30 border-violet-500/50 text-violet-100' 
                      : 'bg-transparent border-transparent hover:bg-slate-800/50 text-slate-400'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color || activeTheme.text }}></div>
                    <span className="truncate">{s.title}</span>
                  </div>
                  {selectedId === s.id && (
                    <button onClick={(e) => { e.stopPropagation(); handleDeleteSection(s.id); }} className="text-slate-500 hover:text-red-400">
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              ))}
              {sections.length === 0 && (
                <div className="text-center py-4 text-xs text-slate-600 border border-dashed border-slate-800 rounded">
                  Canvas is empty. Add a section to start.
                </div>
              )}
            </div>
          </div>

          <div className="p-4">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
              <LayoutTemplate size={12} /> Starter Layouts
            </h3>
            <div className="flex flex-col gap-2">
              {TEMPLATES.map((t, i) => (
                <button 
                  key={i}
                  onClick={() => loadTemplate(t)}
                  className="text-left px-3 py-2 text-sm text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded transition-colors"
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* CENTER: Canvas Viewport */}
        <main className="flex-1 bg-[#0a0a0c] relative overflow-auto flex items-center justify-center grid-bg" style={{ backgroundImage: 'radial-gradient(#222 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
          
          {/* Zoom Controls */}
          <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-slate-900 border border-slate-700 rounded-lg p-1 shadow-xl z-20">
            <button onClick={() => setZoom(z => Math.max(0.2, z - 0.1))} className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white"><MinusIcon size={16}/></button>
            <span className="text-xs font-mono w-12 text-center text-slate-300">{Math.round(zoom * 100)}%</span>
            <button onClick={() => setZoom(z => Math.min(2, z + 0.1))} className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white"><Plus size={16}/></button>
            <div className="w-px h-4 bg-slate-700 mx-1"></div>
            <button onClick={() => setZoom(0.8)} className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white" title="Reset Zoom"><Maximize size={16}/></button>
          </div>

          {/* The Actual Canvas */}
          <div 
            className="transition-transform origin-center shadow-2xl"
            style={{ 
              transform: `scale(${zoom})`,
              width: config.width,
              height: config.height,
              backgroundColor: activeTheme.bg,
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
            }}
            onClick={() => setSelectedId(null)}
          >
            <svg 
              ref={svgRef}
              xmlns="http://www.w3.org/2000/svg"
              width={config.width} 
              height={config.height}
              viewBox={`0 0 ${config.width} ${config.height}`}
              style={{ display: 'block' }}
            >
              <defs>
                {/* System fonts only — external @import URLs cause CORS errors in PNG export */}
              </defs>
              
              {/* Background */}
              <rect width="100%" height="100%" fill={activeTheme.bg} />
              
              {/* Grid System Guides */}
              {renderGridLines()}

              {/* Placed Sections */}
              {renderSections()}

            </svg>
          </div>
        </main>

        {/* RIGHT SIDEBAR: Settings */}
        <aside className="w-72 border-l border-slate-800 bg-[#121214] flex flex-col shrink-0 overflow-y-auto">
          
          {/* CONTEXTUAL PROPERTIES */}
          {selectedSection ? (
            <div className="p-4 border-b border-slate-800">
              <h3 className="text-xs font-bold text-violet-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Settings size={12} /> Section Properties
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Title</label>
                  <input 
                    type="text" 
                    value={selectedSection.title}
                    onChange={(e) => handleUpdateSection(selectedId, { title: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">Start Col (X)</label>
                    <input 
                      type="number" min="0" max={config.cols - 1}
                      value={selectedSection.col}
                      onChange={(e) => handleUpdateSection(selectedId, { col: parseInt(e.target.value) || 0 })}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">Start Row (Y)</label>
                    <input 
                      type="number" min="0" max={config.rows - 1}
                      value={selectedSection.row}
                      onChange={(e) => handleUpdateSection(selectedId, { row: parseInt(e.target.value) || 0 })}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">Width (Cols)</label>
                    <input 
                      type="number" min="1" max={config.cols}
                      value={selectedSection.colSpan}
                      onChange={(e) => handleUpdateSection(selectedId, { colSpan: parseInt(e.target.value) || 1 })}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">Height (Rows)</label>
                    <input 
                      type="number" min="1" max={config.rows}
                      value={selectedSection.rowSpan}
                      onChange={(e) => handleUpdateSection(selectedId, { rowSpan: parseInt(e.target.value) || 1 })}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-slate-500 mb-2">Accent Color</label>
                  <div className="flex flex-wrap gap-2">
                    {['#ef4444', '#f59e0b', '#10b981', '#14b8a6', '#0ea5e9', '#3b82f6', '#8b5cf6', '#d946ef', '#64748b', 'transparent'].map(color => (
                      <button
                        key={color}
                        onClick={() => handleUpdateSection(selectedId, { color: color === 'transparent' ? null : color })}
                        className={`w-6 h-6 rounded-full border-2 ${selectedSection.color === color ? 'border-white' : 'border-transparent'}`}
                        style={{ backgroundColor: color === 'transparent' ? '#333' : color, backgroundImage: color === 'transparent' ? 'linear-gradient(45deg, #444 25%, transparent 25%, transparent 75%, #444 75%, #444), linear-gradient(45deg, #444 25%, transparent 25%, transparent 75%, #444 75%, #444)' : 'none', backgroundSize: '8px 8px', backgroundPosition: '0 0, 4px 4px' }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 border-b border-slate-800 bg-slate-900/20">
              <p className="text-sm text-slate-500 text-center py-4">Select a section to edit properties, or edit global canvas settings below.</p>
            </div>
          )}

          {/* GLOBAL SETTINGS */}
          <div className="p-4">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Grid3X3 size={12} /> Canvas & Grid Setup
            </h3>
            
            <div className="space-y-5">
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Total Columns</label>
                  <input 
                    type="number" min="1" max="30"
                    value={config.cols}
                    onChange={(e) => setConfig({...config, cols: parseInt(e.target.value) || 15})}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Total Rows</label>
                  <input 
                    type="number" min="1" max="20"
                    value={config.rows}
                    onChange={(e) => setConfig({...config, rows: parseInt(e.target.value) || 7})}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  Outer Margin (px) <span className="text-slate-400">{config.margin}</span>
                </label>
                <input 
                  type="range" min="0" max="100"
                  value={config.margin}
                  onChange={(e) => setConfig({...config, margin: parseInt(e.target.value)})}
                  className="w-full accent-violet-500"
                />
              </div>

              <div>
                <label className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  Grid Gap (px) <span className="text-slate-400">{config.gap}</span>
                </label>
                <input 
                  type="range" min="0" max="50"
                  value={config.gap}
                  onChange={(e) => setConfig({...config, gap: parseInt(e.target.value)})}
                  className="w-full accent-violet-500"
                />
              </div>

              <div className="h-px bg-slate-800 my-2"></div>

              <div>
                <label className="block text-xs text-slate-500 mb-2">Visual Theme</label>
                <select 
                  value={config.themeId}
                  onChange={(e) => setConfig({...config, themeId: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                >
                  {Object.values(THEMES).map(t => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>

              <label className="flex items-center gap-2 cursor-pointer mt-2">
                <input 
                  type="checkbox" 
                  checked={config.showGridLines}
                  onChange={(e) => setConfig({...config, showGridLines: e.target.checked})}
                  className="rounded bg-slate-900 border-slate-700 text-violet-500 focus:ring-violet-500"
                />
                <span className="text-sm text-slate-300">Show Placement Grid Lines</span>
              </label>

               <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-800">
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Export Width</label>
                  <input 
                    type="number"
                    value={config.width}
                    onChange={(e) => setConfig({...config, width: parseInt(e.target.value) || 1920})}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Export Height</label>
                  <input 
                    type="number"
                    value={config.height}
                    onChange={(e) => setConfig({...config, height: parseInt(e.target.value) || 1080})}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white"
                  />
                </div>
              </div>
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
}

// Minimal missing icon fallback
function MinusIcon(props) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="5" y1="12" x2="19" y2="12"></line></svg>
}