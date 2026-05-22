export type ContentBlock = 
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "highlight"; text: string }
  | { type: "formula"; text: string }
  | { type: "subtitle"; text: string };

export interface Kuis {
  id: number;
  pertanyaan: string;
  opsi: string[];
  jawabanBenar: number; // Index dari array opsi (0 = A, 1 = B, dst)
  pembahasan: string;
}

export interface Materi {
  id: string; // Cocok dengan ID di learningModules
  bab: string;
  judul: string;
  konten: ContentBlock[];
  kuis: Kuis[];
}
