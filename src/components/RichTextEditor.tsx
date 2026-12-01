import React, { useEffect, useRef, useState } from 'react';
import {
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  Quote,
  Link as LinkIcon,
  Image as ImageIcon,
  Table as TableIcon,
  Undo2,
  Redo2,
  Loader2,
  Heading1,
  Heading2,
  Heading3,
  Pilcrow,
} from 'lucide-react';
import { uploadBlogImageFile } from '../utils/blogApi';

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange }) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [uploadError, setUploadError] = useState('');

  // Sync external value changes (e.g. when loading an existing blog to edit)
  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value || '';
    }
  }, [value]);

  const exec = (command: string, arg?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, arg);
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const handleInsertLink = () => {
    const url = window.prompt('Enter the URL (e.g. https://skeneticdigital.com):');
    if (!url) return;
    const safeUrl = /^https?:\/\//i.test(url) || url.startsWith('/') ? url : `https://${url}`;
    exec('createLink', safeUrl);
  };

  const handleInsertTable = () => {
    const rowsStr = window.prompt('Number of rows (including header):', '3');
    const colsStr = window.prompt('Number of columns:', '3');
    const rows = Math.min(12, Math.max(2, Number(rowsStr) || 3));
    const cols = Math.min(8, Math.max(2, Number(colsStr) || 3));

    let html =
      '<div class="overflow-x-auto my-4"><table class="w-full border-collapse border border-slate-300 text-sm"><thead><tr>';
    for (let c = 0; c < cols; c++) {
      html += `<th class="border border-slate-300 bg-slate-100 px-3 py-2 text-left font-semibold">Header ${c + 1}</th>`;
    }
    html += '</tr></thead><tbody>';
    for (let r = 1; r < rows; r++) {
      html += '<tr>';
      for (let c = 0; c < cols; c++) {
        html += '<td class="border border-slate-300 px-3 py-2">Cell</td>';
      }
      html += '</tr>';
    }
    html += '</tbody></table></div><p><br/></p>';
    exec('insertHTML', html);
  };

  const handleImageFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    setIsUploadingImage(true);
    try {
      const { url } = await uploadBlogImageFile(file);
      const alt = window.prompt('Image alt text (for SEO):', file.name.replace(/\.[^.]+$/, '')) || 'Blog image';
      const safeAlt = alt.replace(/"/g, '&quot;');
      exec(
        'insertHTML',
        `<figure class="my-6"><img src="${url}" alt="${safeAlt}" class="w-full max-w-2xl mx-auto rounded-xl border border-slate-200" /><figcaption class="text-center text-xs text-slate-500 mt-2">${safeAlt}</figcaption></figure><p><br/></p>`
      );
    } catch (err: unknown) {
      setUploadError(err instanceof Error ? err.message : 'Failed to upload image.');
    } finally {
      setIsUploadingImage(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const toolbarBtn =
    'p-2 rounded-lg text-slate-600 hover:text-blue-700 hover:bg-blue-50 transition-colors cursor-pointer';

  return (
    <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white focus-within:ring-2 focus-within:ring-blue-500/30 focus-within:border-blue-400">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 p-2.5 bg-slate-50 border-b border-slate-200">
        {/* Headings */}
        <button type="button" onClick={() => exec('formatBlock', 'H1')} className={toolbarBtn} title="Heading 1">
          <Heading1 size={16} />
        </button>
        <button type="button" onClick={() => exec('formatBlock', 'H2')} className={toolbarBtn} title="Heading 2">
          <Heading2 size={16} />
        </button>
        <button type="button" onClick={() => exec('formatBlock', 'H3')} className={toolbarBtn} title="Heading 3">
          <Heading3 size={16} />
        </button>
        <button type="button" onClick={() => exec('formatBlock', 'P')} className={toolbarBtn} title="Paragraph">
          <Pilcrow size={16} />
        </button>

        <span className="w-px h-5 bg-slate-200 mx-1" />

        {/* Inline formatting */}
        <button type="button" onClick={() => exec('bold')} className={toolbarBtn} title="Bold">
          <Bold size={16} />
        </button>
        <button type="button" onClick={() => exec('italic')} className={toolbarBtn} title="Italic">
          <Italic size={16} />
        </button>
        <button type="button" onClick={() => exec('underline')} className={toolbarBtn} title="Underline">
          <Underline size={16} />
        </button>

        <span className="w-px h-5 bg-slate-200 mx-1" />

        {/* Alignment */}
        <button type="button" onClick={() => exec('justifyLeft')} className={toolbarBtn} title="Align Left">
          <AlignLeft size={16} />
        </button>
        <button type="button" onClick={() => exec('justifyCenter')} className={toolbarBtn} title="Align Center">
          <AlignCenter size={16} />
        </button>
        <button type="button" onClick={() => exec('justifyRight')} className={toolbarBtn} title="Align Right">
          <AlignRight size={16} />
        </button>

        <span className="w-px h-5 bg-slate-200 mx-1" />

        {/* Lists & Quote */}
        <button type="button" onClick={() => exec('insertUnorderedList')} className={toolbarBtn} title="Bullet List">
          <List size={16} />
        </button>
        <button type="button" onClick={() => exec('insertOrderedList')} className={toolbarBtn} title="Numbered List">
          <ListOrdered size={16} />
        </button>
        <button type="button" onClick={() => exec('formatBlock', 'BLOCKQUOTE')} className={toolbarBtn} title="Blockquote">
          <Quote size={16} />
        </button>

        <span className="w-px h-5 bg-slate-200 mx-1" />

        {/* Link, Image, Table */}
        <button type="button" onClick={handleInsertLink} className={toolbarBtn} title="Insert Link">
          <LinkIcon size={16} />
        </button>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploadingImage}
          className={toolbarBtn}
          title="Upload & Insert Image"
        >
          {isUploadingImage ? <Loader2 size={16} className="animate-spin text-blue-600" /> : <ImageIcon size={16} />}
        </button>
        <button type="button" onClick={handleInsertTable} className={toolbarBtn} title="Insert Table">
          <TableIcon size={16} />
        </button>

        <span className="w-px h-5 bg-slate-200 mx-1" />

        {/* Undo / Redo */}
        <button type="button" onClick={() => exec('undo')} className={toolbarBtn} title="Undo">
          <Undo2 size={16} />
        </button>
        <button type="button" onClick={() => exec('redo')} className={toolbarBtn} title="Redo">
          <Redo2 size={16} />
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleImageFileSelected}
          className="hidden"
        />
      </div>

      {uploadError && (
        <div className="px-4 py-2 bg-red-50 border-b border-red-200 text-xs text-red-700">
          {uploadError}
        </div>
      )}

      {/* Editable Content Area */}
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={() => {
          if (editorRef.current) onChange(editorRef.current.innerHTML);
        }}
        className="blog-prose min-h-[340px] max-h-[600px] overflow-y-auto p-5 text-slate-800 focus:outline-none"
      />
    </div>
  );
};
