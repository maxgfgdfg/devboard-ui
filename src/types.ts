export type ColumnId = 'backlog' | 'in_progress' | 'review' | 'done';

export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description: string;
  column: ColumnId;
  priority: Priority;
  tag: string;
  createdAt: string;
}

export interface ColumnDef {
  id: ColumnId;
  title: string;
  accent: string;
}

export const COLUMNS: ColumnDef[] = [
  { id: 'backlog', title: 'Backlog', accent: '#8b949e' },
  { id: 'in_progress', title: 'In Progress', accent: '#58a6ff' },
  { id: 'review', title: 'Review', accent: '#d29922' },
  { id: 'done', title: 'Done', accent: '#3fb950' },
];
