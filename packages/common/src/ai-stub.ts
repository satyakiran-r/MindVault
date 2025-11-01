import type { Note } from './types';

export async function summarizeNote(note: Note) {
  // Simple local stub: return first 2 sentences or first 120 chars
  const content = note.content || '';
  const sentences = content.split(/[\.\n]/).filter(Boolean);
  const summary = sentences.slice(0,2).join('. ').slice(0,200);
  return `SUMMARY: ${summary}`;
}
