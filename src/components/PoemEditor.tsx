"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import { useCallback, useEffect, useRef, useState } from "react";
import { Bold, Italic, AlignLeft, AlignCenter, Quote } from "lucide-react";

interface PoemEditorProps {
  content?: string;
  onChange: (html: string, text: string) => void;
  onAlignmentChange?: (alignment: "left" | "center") => void;
}

interface ToolbarPos {
  top: number;
  left: number;
}

export default function PoemEditor({ content, onChange, onAlignmentChange }: PoemEditorProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [toolbarPos, setToolbarPos] = useState<ToolbarPos | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

    const editor = useEditor(
      {
        content: content || "",
        immediatelyRender: false,
        extensions: [
        StarterKit.configure({
          hardBreak: {},
          heading: false,
          codeBlock: false,
          code: false,
        }),
        Placeholder.configure({
          placeholder: "Spill your soul onto the page…",
        }),
        TextAlign.configure({
          types: ["paragraph"],
          defaultAlignment: "left",
        }),
      ],
      editorProps: {
        attributes: {
          class: "poem-editor-body focus:outline-none",
          spellcheck: "true",
        },
      },
      onUpdate({ editor }) {
        onChange(editor.getHTML(), editor.getText());
        // Check alignment of current selection or first paragraph
        const isCentered = editor.isActive({ textAlign: "center" });
        if (onAlignmentChange) {
          onAlignmentChange(isCentered ? "center" : "left");
        }
      },
      onSelectionUpdate({ editor }) {
        const { empty } = editor.state.selection;
        
        // Sync alignment on selection change too
        const isCentered = editor.isActive({ textAlign: "center" });
        if (onAlignmentChange) {
          onAlignmentChange(isCentered ? "center" : "left");
        }

        if (empty) {
          setToolbarPos(null);
          return;
        }
        positionToolbar();
      },
    },
    []
  );

  const positionToolbar = useCallback(() => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
      setToolbarPos(null);
      return;
    }
    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    const wrap = wrapRef.current;
    if (!wrap) return;
    const wrapRect = wrap.getBoundingClientRect();
    setToolbarPos({
      top: rect.top - wrapRect.top - 52,
      left: Math.max(0, rect.left - wrapRect.left + rect.width / 2 - 110),
    });
  }, []);

  // Hide toolbar on click outside
  useEffect(() => {
    const hide = () => setToolbarPos(null);
    document.addEventListener("mousedown", hide);
    return () => document.removeEventListener("mousedown", hide);
  }, []);

  useEffect(() => {
    if (editor && content && editor.isEmpty) {
      editor.commands.setContent(content);
    }
  }, [editor, content]);

  if (!mounted || !editor) return null;

  const ToolBtn = ({
    onClick,
    active,
    title,
    children,
  }: {
    onClick: () => void;
    active: boolean;
    title: string;
    children: React.ReactNode;
  }) => (
    <button
      type="button"
      onMouseDown={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick();
      }}
      title={title}
      className={`flex items-center justify-center w-8 h-8 rounded-lg transition-all ${
        active
          ? "bg-black text-white dark:bg-white dark:text-black"
          : "text-gray-500 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-zinc-800"
      }`}
    >
      {children}
    </button>
  );

  return (
    <div ref={wrapRef} className="relative">
      {/* Floating selection toolbar */}
      {toolbarPos && (
        <div
          style={{ top: toolbarPos.top, left: toolbarPos.left }}
          className="absolute z-50 flex items-center gap-0.5 px-2 py-1.5 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl shadow-xl shadow-black/10"
        >
          <ToolBtn
            onClick={() => editor.chain().focus().toggleBold().run()}
            active={editor.isActive("bold")}
            title="Bold"
          >
            <Bold className="w-3.5 h-3.5" />
          </ToolBtn>
          <ToolBtn
            onClick={() => editor.chain().focus().toggleItalic().run()}
            active={editor.isActive("italic")}
            title="Italic"
          >
            <Italic className="w-3.5 h-3.5" />
          </ToolBtn>

          <div className="w-px h-4 bg-gray-200 dark:bg-zinc-700 mx-1" />

          <ToolBtn
            onClick={() => editor.chain().focus().setTextAlign("left").run()}
            active={editor.isActive({ textAlign: "left" })}
            title="Align left"
          >
            <AlignLeft className="w-3.5 h-3.5" />
          </ToolBtn>
          <ToolBtn
            onClick={() => editor.chain().focus().setTextAlign("center").run()}
            active={editor.isActive({ textAlign: "center" })}
            title="Center"
          >
            <AlignCenter className="w-3.5 h-3.5" />
          </ToolBtn>

          <div className="w-px h-4 bg-gray-200 dark:bg-zinc-700 mx-1" />

          <ToolBtn
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            active={editor.isActive("blockquote")}
            title="Blockquote"
          >
            <Quote className="w-3.5 h-3.5" />
          </ToolBtn>
        </div>
      )}

      <EditorContent editor={editor} />
    </div>
  );
}
