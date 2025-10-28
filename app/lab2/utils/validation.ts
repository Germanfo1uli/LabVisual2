import { ProjectFormData } from '../types/project';

export interface ValidationErrors {
    name?: string;
    description?: string;
    priority?: string;
    categories?: string;
    deadline?: string;
    budget?: string;
}

export const validateProjectForm = (data: ProjectFormData): ValidationErrors => {
    const errors: ValidationErrors = {};


    if (!data.name.trim()) {
        errors.name = 'Название проекта обязательно';
    } else if (data.name.length < 3) {
        errors.name = 'Название должно содержать минимум 3 символа';
    } else if (data.name.length > 50) {
        errors.name = 'Название не должно превышать 50 символов';
    }

    if (!data.description.trim()) {
        errors.description = 'Описание проекта обязательно';
    } else if (data.description.length < 10) {
        errors.description = 'Описание должно содержать минимум 10 символов';
    } else if (data.description.length > 500) {
        errors.description = 'Описание не должно превышать 500 символов';
    }

    if (!data.priority) {
        errors.priority = 'Выберите приоритет проекта';
    }

    if (data.categories.length === 0) {
        errors.categories = 'Выберите хотя бы одну категорию';
    } else if (data.categories.length > 5) {
        errors.categories = 'Нельзя выбрать больше 5 категорий';
    }

    if (!data.deadline) {
        errors.deadline = 'Укажите дедлайн проекта';
    } else {
        const deadlineDate = new Date(data.deadline);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (deadlineDate <= today) {
            errors.deadline = 'Дедлайн должен быть в будущем';
        }

        const maxDate = new Date();
        maxDate.setFullYear(today.getFullYear() + 1);
        if (deadlineDate > maxDate) {
            errors.deadline = 'Дедлайн не может быть больше чем через год';
        }
    }
    if (!data.budget && data.budget !== 0) {
        errors.budget = 'Укажите бюджет проекта';
    } else if (data.budget < 0) {
        errors.budget = 'Бюджет не может быть отрицательным';
    } else if (data.budget > 1000000) {
        errors.budget = 'Бюджет не может превышать 1,000,000';
    } else if (!Number.isInteger(data.budget)) {
        errors.budget = 'Бюджет должен быть целым числом';
    }

    return errors;
};