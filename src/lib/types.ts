export interface Resource { id: string; title: string; description: string; url: string; category: string; tech: string }
export interface Item { label: string; note?: string }
export interface Section { heading: string; items: Item[]; code?: boolean }
export interface Stage { id: number; title: string; sections: Section[] }
export interface Plan { name: string; stages: Stage[] }
export const CATEGORIES = ['Documentation', 'Tutorial', 'Tool', 'Course', 'Design'] as const
