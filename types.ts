export interface PolicySection {
  id: string;
  title: string;
  content: string | string[];
  subsections?: {
    title: string;
    content: string[];
  }[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum TriadNode {
  INDIVIDUAL = 'Individual Therapist',
  COUPLES = 'Couples Therapist',
  PRESCRIBER = 'Prescriber',
}

export interface TriadConnection {
  from: TriadNode;
  to: TriadNode;
  description: string;
  allowed: string[];
  prohibited: string[];
}
