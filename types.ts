export interface Project {
    id: number;
    title: string;
    description: string;
    tech: string[];
    link: string;
}

export interface Skill {
    name: string;
    category: 'frontend' | 'creative' | 'backend';
}