import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import { Bold, Italic, List, ListOrdered, Link as LinkIcon, Undo, Redo, Code } from "lucide-react";
import { useEffect } from "react";

interface RichTextEditorProps {
  content: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

const MenuBar = ({ editor }: { editor: any }) => {
  if (!editor) return null;

  const addLink = () => {
    const url = window.prompt("Enter URL:");
    if (url) {
      editor.chain().focus().extendMarkRange("link").setLink({ href: url, target: "_blank" }).run();
    }
  };

  const btnClass = (active: boolean) =>
    `p-1.5 rounded-md transition-colors ${active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:bg-secondary"}`;

  return (
    <div className="flex flex-wrap items-center gap-0.5 p-2 border-b border-border bg-secondary/30 rounded-t-lg">
      <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} className={btnClass(editor.isActive("bold"))} title="Bold">
        <Bold size={14} />
      </button>
      <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} className={btnClass(editor.isActive("italic"))} title="Italic">
        <Italic size={14} />
      </button>
      <button type="button" onClick={() => editor.chain().focus().toggleCode().run()} className={btnClass(editor.isActive("code"))} title="Code">
        <Code size={14} />
      </button>
      <div className="w-px h-5 bg-border mx-1" />
      <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} className={btnClass(editor.isActive("bulletList"))} title="Bullet List">
        <List size={14} />
      </button>
      <button type="button" onClick={() => editor.chain().focus().toggleOrderedList().run()} className={btnClass(editor.isActive("orderedList"))} title="Numbered List">
        <ListOrdered size={14} />
      </button>
      <div className="w-px h-5 bg-border mx-1" />
      <button type="button" onClick={addLink} className={btnClass(editor.isActive("link"))} title="Add Link">
        <LinkIcon size={14} />
      </button>
      {editor.isActive("link") && (
        <button type="button" onClick={() => editor.chain().focus().unsetLink().run()}
          className="px-2 py-1 rounded-md text-[10px] text-destructive hover:bg-destructive/10" title="Remove Link">
          Unlink
        </button>
      )}
      <div className="w-px h-5 bg-border mx-1" />
      <button type="button" onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()}
        className={`${btnClass(false)} disabled:opacity-30`} title="Undo">
        <Undo size={14} />
      </button>
      <button type="button" onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()}
        className={`${btnClass(false)} disabled:opacity-30`} title="Redo">
        <Redo size={14} />
      </button>
    </div>
  );
};

const RichTextEditor = ({ content, onChange, placeholder }: RichTextEditorProps) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: false,
        blockquote: false,
        codeBlock: false,
        horizontalRule: false,
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { class: "text-primary underline", target: "_blank", rel: "noopener noreferrer" },
      }),
    ],
    content: content || "",
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: "prose prose-sm prose-invert max-w-none px-3 py-2 min-h-[80px] focus:outline-none text-foreground [&_a]:text-primary [&_a]:underline [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:my-0.5 [&_p]:my-1 text-sm leading-relaxed",
      },
    },
  });

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content || "");
    }
  }, [content]);

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <MenuBar editor={editor} />
      <EditorContent editor={editor} />
      {!content && placeholder && (
        <div className="absolute px-3 py-2 text-muted-foreground pointer-events-none text-sm">{placeholder}</div>
      )}
    </div>
  );
};

export default RichTextEditor;
