
export type MemoCategory = 'COMPLIANCE' | 'INFORMATION' | 'SAFETY' | 'OPERATIONAL' | 'GROOMING';
export type MemoLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export interface TableRow {
  days: string;
  time: string;
}

export interface HighlightItem {
  id: string;
  title: string;
  content: string;
}

export interface Section {
  id: string;
  type: 'text' | 'table' | 'list';
  title?: string;
  content?: string;
  tableData?: TableRow[];
  listData?: string[];
}

export interface MemoData {
  logoUrl: string;
  to: string;
  from: string;
  ref: string;
  date: string;
  effective: string;
  validity: string;
  category: MemoCategory;
  level: MemoLevel;
  subject: string;
  salutation: string;
  introText: string;
  sections: Section[];
  highlights: HighlightItem[];
  instructions: string;
  manualIncorporation: string;
  issuedBy: string;
  issuedByTitle: string;
}
