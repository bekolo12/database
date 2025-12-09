export interface Label {
    name: string;
    hyperlinked: boolean;
    url: string | null;
}

export interface Section {
    id: string;
    name: string;
    labels: Label[];
}

export interface Department {
    id: number;
    name: string;
    icon: string;
    color: 'blue' | 'green' | 'orange' | 'red' | 'yellow' | 'purple';
    description?: string;
    sections: Section[];
}

export interface ColorScheme {
    bg: string;
    light: string;
    text: string;
    border: string;
    hoverText: string;
    iconBg: string;
}

export type ViewState = 
    | { type: 'home' }
    | { type: 'section'; deptId: number; sectionId: string };
