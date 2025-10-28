'use client';

import React, { useState } from 'react';
import { Form, Input, Select, DatePicker, InputNumber, Button, Card, message } from 'antd';
import { ProjectFormData, ValidationErrors } from '../types/project';
import { validateProjectForm } from '../utils/validation';
import dayjs from 'dayjs';

const { Option } = Select;
const { TextArea } = Input;

interface ProjectFormProps {
    onProjectCreated: (project: ProjectFormData) => void;
}

const ProjectForm: React.FC<ProjectFormProps> = ({ onProjectCreated }) => {
    const [form] = Form.useForm();
    const [errors, setErrors] = useState<ValidationErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const priorityOptions = [
        { value: 'low', label: 'Низкий' },
        { value: 'medium', label: 'Средний' },
        { value: 'high', label: 'Высокий' },
    ];

    const categoryOptions = [
        { value: 'web', label: 'Веб-разработка' },
        { value: 'mobile', label: 'Мобильная разработка' },
        { value: 'ai', label: 'Искусственный интеллект' },
        { value: 'design', label: 'Дизайн' },
        { value: 'marketing', label: 'Маркетинг' },
        { value: 'research', label: 'Исследования' },
        { value: 'education', label: 'Образование' },
    ];

    const handleSubmit = async (values: any) => {
        setIsSubmitting(true);

        const formData: ProjectFormData = {
            ...values,
            deadline: values.deadline.format('YYYY-MM-DD'),
            id: Date.now().toString(),
            createdAt: new Date(),
        };

        const validationErrors = validateProjectForm(formData);

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setIsSubmitting(false);
            return;
        }

        setErrors({});

        const submissionData = {
            ...formData,
            deadline: new Date(formData.deadline),
        };

        console.log('Данные проекта:', submissionData);

        onProjectCreated(submissionData);

        setTimeout(() => {
            setIsSubmitting(false);
            message.success('Проект успешно создан!');
            form.resetFields();
        }, 500);
    };

    const handleValuesChange = () => {
        if (Object.keys(errors).length > 0) {
            setErrors({});
        }
    };

    return (
        <Card
            title="Создание нового проекта"
            className="project-form"
            style={{
                maxWidth: 600,
                margin: '20px auto',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                borderRadius: 8
            }}
        >
            <Form
                form={form}
                layout="vertical"
                onFinish={handleSubmit}
                onValuesChange={handleValuesChange}
                requiredMark="optional"
            >
                <Form.Item
                    label="Название проекта"
                    name="name"
                    validateStatus={errors.name ? 'error' : ''}
                    help={errors.name}
                    rules={[{ required: true, message: 'Пожалуйста, введите название проекта' }]}
                >
                    <Input
                        placeholder="Введите название проекта"
                        size="large"
                    />
                </Form.Item>

                <Form.Item
                    label="Описание проекта"
                    name="description"
                    validateStatus={errors.description ? 'error' : ''}
                    help={errors.description}
                    rules={[{ required: true, message: 'Пожалуйста, введите описание проекта' }]}
                >
                    <TextArea
                        placeholder="Опишите ваш проект..."
                        rows={4}
                        showCount
                        maxLength={500}
                    />
                </Form.Item>

                <Form.Item
                    label="Приоритет"
                    name="priority"
                    validateStatus={errors.priority ? 'error' : ''}
                    help={errors.priority}
                    rules={[{ required: true, message: 'Пожалуйста, выберите приоритет' }]}
                >
                    <Select
                        placeholder="Выберите приоритет"
                        size="large"
                    >
                        {priorityOptions.map(option => (
                            <Option key={option.value} value={option.value}>
                                {option.label}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>

                <Form.Item
                    label="Категории"
                    name="categories"
                    validateStatus={errors.categories ? 'error' : ''}
                    help={errors.categories}
                    rules={[{ required: true, message: 'Пожалуйста, выберите категории' }]}
                >
                    <Select
                        mode="multiple"
                        placeholder="Выберите категории"
                        size="large"
                        maxTagCount={3}
                    >
                        {categoryOptions.map(option => (
                            <Option key={option.value} value={option.value}>
                                {option.label}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>

                <Form.Item
                    label="Дедлайн"
                    name="deadline"
                    validateStatus={errors.deadline ? 'error' : ''}
                    help={errors.deadline}
                    rules={[{ required: true, message: 'Пожалуйста, выберите дедлайн' }]}
                >
                    <DatePicker
                        placeholder="Выберите дату"
                        size="large"
                        style={{ width: '100%' }}
                        disabledDate={(current) => {
                            return current && current < dayjs().startOf('day');
                        }}
                    />
                </Form.Item>

                <Form.Item
                    label="Бюджет ($)"
                    name="budget"
                    validateStatus={errors.budget ? 'error' : ''}
                    help={errors.budget}
                    rules={[{ required: true, message: 'Пожалуйста, укажите бюджет' }]}
                >
                    <InputNumber
                        placeholder="Введите бюджет"
                        size="large"
                        style={{ width: '100%' }}
                        min={0}
                        max={1000000}
                        step={100}
                        formatter={(value) => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                        parser={(value) => value?.replace(/\$\s?|(,*)/g, '') as any}
                    />
                </Form.Item>

                <Form.Item>
                    <Button
                        type="primary"
                        htmlType="submit"
                        size="large"
                        loading={isSubmitting}
                        style={{
                            width: '100%',
                            backgroundColor: '#1890ff',
                            borderColor: '#1890ff'
                        }}
                    >
                        {isSubmitting ? 'Создание...' : 'Создать проект'}
                    </Button>
                </Form.Item>
            </Form>
        </Card>
    );
};

export default ProjectForm;