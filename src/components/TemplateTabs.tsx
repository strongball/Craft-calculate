import React, { useState, useRef, useEffect } from 'react';
import { Plus, X, Edit2 } from 'lucide-react';
import { Template } from '../utils/calculator';

interface TemplateTabsProps {
  templates: Template[];
  activeId: string;
  onSelect: (id: string) => void;
  onAdd: () => void;
  onRemove: (id: string) => void;
  onRename: (id: string, newName: string) => void;
}

export function TemplateTabs({ templates, activeId, onSelect, onAdd, onRemove, onRename }: TemplateTabsProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editingId && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editingId]);

  const handleRenameSubmit = (id: string) => {
    if (editName.trim()) {
      onRename(id, editName.trim());
    }
    setEditingId(null);
  };

  return (
    <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-3 mb-4">
      {templates.map(t => {
        const isActive = t.id === activeId;
        const isEditing = editingId === t.id;

        return (
          <div
            key={t.id}
            className={`group flex items-center gap-2 px-4 py-2 rounded-xl border transition-all shrink-0 cursor-pointer ${
              isActive
                ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
            }`}
            onClick={() => !isEditing && onSelect(t.id)}
          >
            {isEditing ? (
              <input
                ref={inputRef}
                type="text"
                value={editName}
                onChange={e => setEditName(e.target.value)}
                onBlur={() => handleRenameSubmit(t.id)}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleRenameSubmit(t.id);
                  if (e.key === 'Escape') setEditingId(null);
                }}
                className="bg-slate-900 text-white px-2 py-0.5 rounded text-sm w-24 outline-none border border-indigo-400"
              />
            ) : (
              <span
                className="text-sm font-medium whitespace-nowrap select-none"
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  setEditName(t.name);
                  setEditingId(t.id);
                }}
              >
                {t.name}
              </span>
            )}

            {isActive && !isEditing && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setEditName(t.name);
                  setEditingId(t.id);
                }}
                className="p-0.5 text-indigo-200 hover:text-white rounded transition-colors opacity-0 group-hover:opacity-100"
                title="重新命名"
              >
                <Edit2 size={12} />
              </button>
            )}

            {templates.length > 1 && !isEditing && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(t.id);
                }}
                className={`p-0.5 rounded transition-colors opacity-0 group-hover:opacity-100 ${
                  isActive ? 'text-indigo-200 hover:text-white hover:bg-indigo-500' : 'text-slate-500 hover:text-rose-400 hover:bg-slate-600'
                }`}
                title="刪除設定檔"
              >
                <X size={14} />
              </button>
            )}
          </div>
        );
      })}

      <button
        onClick={onAdd}
        className="flex items-center justify-center w-9 h-9 shrink-0 rounded-xl border border-slate-700 bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white transition-colors ml-1"
        title="新增設定檔"
      >
        <Plus size={18} />
      </button>
    </div>
  );
}
