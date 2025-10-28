export interface ProjectFormData {
    id?: string;
    name: string;
    description: string;
    priority: 'low' | 'medium' | 'high';
    categories: string[];
    deadline: string;
    budget: number;
    createdAt?: Date;
}

export interface ValidationErrors {
    name?: string;
    description?: string;
    priority?: string;
    categories?: string;
    deadline?: string;
    budget?: string;
}

export interface StatCard {
    title: string;
    value: number | string;
    prefix?: string;
    suffix?: string;
    precision?: number;
}

export interface ChartData {
    date?: string;
    category?: string;
    value: number;
    type?: string;
}

export interface LineChartData extends ChartData {
    date: string;
    category: string;
}

export interface PieChartData extends ChartData {
    category: string;
    type: string;
}

export interface ColumnChartData extends ChartData {
    category: string;
}