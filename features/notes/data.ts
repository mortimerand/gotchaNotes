import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Element, Root } from "hast";
import rehypeSanitize from "rehype-sanitize";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

export type Note = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  updatedAt: string;
  cover?: string;
};

export type NoteDocument = Note & {
  html: string;
};

type StoredNote = {
  summary: Note;
  markdown: string;
};

function plainText(markdown: string) {
  return markdown
    .replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^#{1,6}\s+.*$/gm, " ")
    .replace(/^\s*\|?(?:\s*:?-{3,}:?\s*\|)+\s*$/gm, " ")
    .replace(/[>*_`|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanMarkdown(markdown: string, title: string) {
  const escapedTitle = title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return markdown
    .replace(new RegExp(`^#\\s+${escapedTitle}\\s*$`, "gm"), "")
    .replace(/^(?:类型|描述):\s*.*$/gm, "");
}

function excerptFromMarkdown(markdown: string, title: string) {
  const paragraphs = cleanMarkdown(markdown, title)
    .split(/\n{2,}/)
    .map(plainText)
    .filter((paragraph) => paragraph.length >= 24);
  const excerpt = paragraphs.find(
    (paragraph) =>
      !paragraph.startsWith("版本") &&
      !paragraph.startsWith("《") &&
      !paragraph.startsWith(title),
  );
  return (excerpt ?? paragraphs[0] ?? title).slice(0, 140);
}

function rehypeResponsiveTables() {
  return (tree: Root) => {
    const wrapTables = (node: Root | Element): void => {
      for (let index = 0; index < node.children.length; index += 1) {
        const child = node.children[index];
        if (child.type !== "element") continue;
        wrapTables(child);
        if (child.tagName === "table") {
          node.children[index] = {
            type: "element",
            tagName: "div",
            properties: { className: ["table-scroll"] },
            children: [child],
          };
        }
      }
    };
    wrapTables(tree);
  };
}

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeSanitize)
  .use(rehypeResponsiveTables)
  .use(rehypeSlug)
  .use(rehypeStringify);

const notesDirectory = path.join(process.cwd(), "content/notes");
const storedNotes = new Map<string, StoredNote>();

for (const filename of fs.readdirSync(notesDirectory).filter((name) => name.endsWith(".md"))) {
  const { data, content } = matter(fs.readFileSync(path.join(notesDirectory, filename), "utf8"));
  const summary: Note = {
    slug: String(data.slug),
    title: String(data.title),
    excerpt: excerptFromMarkdown(content, String(data.title)),
    category: String(data.category),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    updatedAt: String(data.updatedAt),
  };
  storedNotes.set(summary.slug, { summary, markdown: content });
}

export const notes: Note[] = Array.from(storedNotes.values(), ({ summary }) => summary).sort(
  (a, b) => b.updatedAt.localeCompare(a.updatedAt) || a.title.localeCompare(b.title, "zh-CN"),
);

export function getNoteSearchText(slug: string) {
  const note = storedNotes.get(slug);
  return note ? plainText(cleanMarkdown(note.markdown, note.summary.title)) : "";
}

export async function getNoteBySlug(slug: string): Promise<NoteDocument | null> {
  const note = storedNotes.get(slug);
  if (!note) return null;
  const html = await processor.process(cleanMarkdown(note.markdown, note.summary.title));
  return { ...note.summary, html: String(html) };
}
