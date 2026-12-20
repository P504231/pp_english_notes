import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ZoomIn, ZoomOut, RotateCcw, Search, ExternalLink } from 'lucide-react';

export default function KnowledgeGraph({ graphData }) {
  const [zoom, setZoom] = useState(0.85);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState('');

  const nodeMap = useMemo(() => Object.fromEntries(graphData.nodes.map((n) => [n.id, n])), [graphData.nodes]);
  const connectedIds = useMemo(() => {
    if (!selectedId) return new Set();
    const set = new Set([selectedId]);
    graphData.edges.forEach((e) => {
      if (e.source === selectedId) set.add(e.target);
      if (e.target === selectedId) set.add(e.source);
    });
    return set;
  }, [selectedId, graphData.edges]);

  const searchMatches = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return new Set();
    return new Set(graphData.nodes.filter((n) => n.label.toLowerCase().includes(q)).map((n) => n.id));
  }, [search, graphData.nodes]);

  const selectedNode = selectedId ? nodeMap[selectedId] : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
      <div className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
        <div className="p-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-50 dark:bg-slate-900">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search modules or rules..." className="w-full pl-9 pr-3 py-1.5 text-sm rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white" />
          </div>
          <div className="flex items-center gap-1.5">
            <button onClick={() => setZoom((z) => Math.min(2, +(z + 0.15).toFixed(2)))} className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"><ZoomIn className="w-4 h-4" /></button>
            <button onClick={() => setZoom((z) => Math.max(0.4, +(z - 0.15).toFixed(2)))} className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"><ZoomOut className="w-4 h-4" /></button>
            <button onClick={() => { setZoom(0.85); setPan({ x: 0, y: 0 }); setSelectedId(null); }} className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"><RotateCcw className="w-4 h-4" /></button>
          </div>
        </div>
        <div
          className="relative h-[580px] bg-slate-950 cursor-grab active:cursor-grabbing select-none overflow-hidden"
          onMouseDown={(e) => { if (!e.target.closest('g[data-node]')) { setDragging(true); setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y }); } }}
          onMouseMove={(e) => { if (dragging) setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y }); }}
          onMouseUp={() => setDragging(false)}
          onMouseLeave={() => setDragging(false)}
        >
          <svg className="w-full h-full" viewBox="0 0 1120 760">
            <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
              {graphData.edges.map((edge) => {
                const src = nodeMap[edge.source]; const tgt = nodeMap[edge.target];
                if (!src || !tgt) return null;
                const isHl = selectedId && (edge.source === selectedId || edge.target === selectedId);
                return (
                  <line key={edge.id} x1={src.x} y1={src.y} x2={tgt.x} y2={tgt.y}
                    stroke={edge.kind === 'prerequisite' ? '#f59e0b' : edge.kind === 'contains' ? '#475569' : '#818cf8'}
                    strokeWidth={isHl ? 2.5 : edge.kind === 'contains' ? 1.5 : 1}
                    strokeDasharray={edge.kind === 'related' ? '4 4' : undefined}
                    opacity={selectedId && !isHl ? 0.12 : isHl ? 0.95 : 0.45}
                  />
                );
              })}
              {graphData.nodes.map((node) => {
                const isSel = node.id === selectedId;
                const isHit = searchMatches.has(node.id);
                const dimmed = (selectedId && !connectedIds.has(node.id)) || (searchMatches.size > 0 && !isHit);
                const r = node.type === 'chapter' ? 22 : 13;
                return (
                  <g key={node.id} data-node="true" transform={`translate(${node.x}, ${node.y})`} onClick={() => setSelectedId(node.id)} className="cursor-pointer" opacity={dimmed ? 0.2 : 1}>
                    {(isSel || isHit) && <circle r={r + 6} fill="none" stroke={isHit ? '#facc15' : '#ffffff'} strokeWidth={2.5} />}
                    <circle r={r} fill={node.type === 'chapter' ? node.color : '#1e293b'} stroke={node.color} strokeWidth={node.type === 'chapter' ? 3 : 2.5} />
                    <text y={node.type === 'chapter' ? 4 : r + 14} textAnchor="middle" fill="#f8fafc" fontSize={node.type === 'chapter' ? 10 : 9.5} fontWeight={node.type === 'chapter' ? '700' : '500'}>{node.shortLabel}</text>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>
      </div>
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex flex-col">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">Node Inspector</h3>
        {!selectedNode ? (
          <div className="text-sm text-slate-500 dark:text-slate-400 my-auto text-center py-10">Click any node to highlight connections and inspect rules.</div>
        ) : (
          <div className="space-y-4">
            <div>
              <span className="inline-block text-[11px] font-bold uppercase px-2 py-0.5 rounded-full text-white mb-2" style={{ backgroundColor: selectedNode.color }}>{selectedNode.type}</span>
              <h4 className="text-base font-bold text-slate-900 dark:text-white">{selectedNode.label}</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{selectedNode.data.summary || selectedNode.data.description}</p>
            </div>
            {selectedNode.type === 'topic' && (
              <Link to={`/topic/${selectedNode.id}`} className="inline-flex items-center justify-center gap-1.5 w-full px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold">
                <span>Open Rules</span><ExternalLink className="w-4 h-4" />
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
