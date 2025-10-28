'use client';

import React, { useState } from 'react';
import { Tabs, Typography } from 'antd';
import ProjectForm from './components/ProjectForm';
import Dashboard from './components/Dashboard';
import { ProjectFormData } from './types/project';
import './styles/globals.css';
import Navigation, { NavigationSpacer } from '../components/Navigation';

const { Title } = Typography;

export default function Lab2Page() {
    const [activeTab, setActiveTab] = useState('1');
    const [projects, setProjects] = useState<ProjectFormData[]>([]);

    const addProject = (project: ProjectFormData) => {
        console.log('Добавляем проект:', project);
        setProjects(prev => [...prev, project]);
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            margin: 0,
            padding: 0
        }}>
            {/* Навигация */}
            <Navigation
                position="sticky"
                elevateOnScroll={true}
            />
            <NavigationSpacer />

            <div style={{
                minHeight: '100vh',
                margin: 0,
                padding: '20px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            }}>
                <div style={{
                    maxWidth: 1200,
                    margin: '0 auto',
                    background: 'white',
                    borderRadius: 12,
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                    overflow: 'hidden',
                    minHeight: 'calc(100vh - 40px)'
                }}>
                    <div style={{
                        background: 'linear-gradient(135deg, #1890ff 0%, #722ed1 100%)',
                        padding: '24px',
                        textAlign: 'center',
                        margin: 0
                    }}>
                        <Title level={1} style={{ color: 'white', margin: 0 }}>
                            2 Задание
                        </Title>
                        <Title level={4} style={{ color: 'rgba(255, 255, 255, 0.8)', margin: '8px 0 0 0' }}>
                            Типизированные формы графики и тыды
                        </Title>
                    </div>

                    <Tabs
                        activeKey={activeTab}
                        onChange={setActiveTab}
                        centered
                        size="large"
                        style={{
                            margin: 0,
                            padding: '0 24px'
                        }}
                        items={[
                            {
                                key: '1',
                                label: (
                                    <span style={{ padding: '0 16px', fontWeight: 500 }}>
                                        Графики
                                    </span>
                                ),
                                children: <Dashboard projects={projects} />,
                            },
                            {
                                key: '2',
                                label: (
                                    <span style={{ padding: '0 16px', fontWeight: 500 }}>
                                        Создать проект
                                    </span>
                                ),
                                children: <ProjectForm onProjectCreated={addProject} />,
                            },
                        ]}
                    />
                </div>
            </div>
        </div>
    );
}