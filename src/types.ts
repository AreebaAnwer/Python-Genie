/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Category = 'Basics' | 'Data Structures';

export interface VisualState {
  type: 'list' | 'tuple' | 'dict' | 'set' | 'variable' | 'output';
  data: any;
  highlightedIndices?: number[];
  action?: 'add' | 'remove' | 'update' | 'none';
  label?: string;
}

export interface ExecutionStep {
  line: number;
  explanation: string;
  variables: Record<string, any>;
  output: string[];
  visuals: VisualState[];
}

export interface Lesson {
  id: string;
  title: string;
  category: Category;
  description: string;
  content: string;
  code: string;
  steps: ExecutionStep[];
}
