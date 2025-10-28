'use client';

import React from 'react';
import { Card, Row, Col, Typography, Empty } from 'antd';
import StatCards from './StatCards';
import LineChart from './charts/LineChart';
import PieChart from './charts/PieChart';
import ColumnChart from './charts/ColumnChart';
import { StatCard, LineChartData, PieChartData, ColumnChartData, ProjectFormData } from '../types/project';

const { Title } = Typography;

interface DashboardProps {
    projects: ProjectFormData[];
}

const Dashboard: React.FC<DashboardProps> = ({ projects }) => {
    const [statCardsData, setStatCardsData] = React.useState<StatCard[]>([]);
    const [lineChartData, setLineChartData] = React.useState<LineChartData[]>([]);
    const [pieChartData, setPieChartData] = React.useState<PieChartData[]>([]);
    const [columnChartData, setColumnChartData] = React.useState<ColumnChartData[]>([]);

    React.useEffect(() => {
        updateStatistics();
    }, [projects]);

    const updateStatistics = () => {
        console.log('Обновление статистики для проектов:', projects);

        const totalProjects = projects.length;
        const totalBudget = projects.reduce((sum, project) => sum + (project.budget || 0), 0);
        const activeProjects = projects.filter(project => {
            if (!project.deadline) return false;
            return new Date(project.deadline) > new Date();
        }).length;
        const completedProjects = projects.filter(project => {
            if (!project.deadline) return false;
            return new Date(project.deadline) <= new Date();
        }).length;

        setStatCardsData([
            { title: 'Всего проектов', value: totalProjects, suffix: '', precision: 0 },
            { title: 'Общий бюджет', value: totalBudget, prefix: '$', precision: 0 },
            { title: 'Активные проекты', value: activeProjects, suffix: '', precision: 0 },
            { title: 'Завершено', value: completedProjects, suffix: '', precision: 0 },
        ]);

        const monthlyData: { [key: string]: { [category: string]: number } } = {};

        projects.forEach(project => {
            if (!project.deadline) return;

            try {
                const month = new Date(project.deadline).toISOString().substring(0, 7);
                (project.categories || []).forEach(category => {
                    if (!monthlyData[month]) {
                        monthlyData[month] = {};
                    }
                    monthlyData[month][category] = (monthlyData[month][category] || 0) + (project.budget || 0);
                });
            } catch (error) {
                console.error('Ошибка обработки даты проекта:', project.deadline);
            }
        });

        const lineData: LineChartData[] = [];
        Object.keys(monthlyData).sort().forEach(month => {
            Object.keys(monthlyData[month]).forEach(category => {
                if (monthlyData[month][category] > 0) {
                    lineData.push({
                        date: month,
                        category: getCategoryLabel(category),
                        value: monthlyData[month][category],
                    });
                }
            });
        });

        setLineChartData(lineData);

        const categoryDistribution: { [key: string]: number } = {};
        projects.forEach(project => {
            (project.categories || []).forEach(category => {
                categoryDistribution[category] = (categoryDistribution[category] || 0) + 1;
            });
        });

        const pieData: PieChartData[] = Object.keys(categoryDistribution)
            .filter(category => categoryDistribution[category] > 0)
            .map(category => ({
                category: getCategoryLabel(category),
                value: categoryDistribution[category],
                type: 'Проекты',
            }));

        setPieChartData(pieData);

        const priorityBudget: { [key: string]: number } = {};
        projects.forEach(project => {
            const priority = project.priority || 'medium';
            priorityBudget[priority] = (priorityBudget[priority] || 0) + (project.budget || 0);
        });

        const columnData: ColumnChartData[] = Object.keys(priorityBudget)
            .filter(priority => priorityBudget[priority] > 0)
            .map(priority => ({
                category: getPriorityLabel(priority),
                value: priorityBudget[priority],
            }));

        setColumnChartData(columnData);
    };

    const getCategoryLabel = (category: string) => {
        const labels: { [key: string]: string } = {
            'web': 'Веб-разработка',
            'mobile': 'Мобильная разработка',
            'ai': 'Искусственный интеллект',
            'design': 'Дизайн',
            'marketing': 'Маркетинг',
            'research': 'Исследования',
            'education': 'Образование',
        };
        return labels[category] || category;
    };

    const getPriorityLabel = (priority: string) => {
        const labels: { [key: string]: string } = {
            'low': 'Низкий',
            'medium': 'Средний',
            'high': 'Высокий',
        };
        return labels[priority] || priority;
    };

    const hasChartData = (data: any[]) => {
        return data.length > 0 && data.some(item => item.value > 0);
    };

    return (
        <div style={{
            padding: '24px 0',
            margin: 0,
            minHeight: 'calc(100vh - 200px)'
        }}>
            <Title level={2} style={{
                marginBottom: 24,
                textAlign: 'center',
                padding: '0 16px'
            }}>
                Графики проектов
            </Title>

            <div style={{ padding: '0 16px' }}>
                <StatCards data={statCardsData} />
            </div>

            <Row gutter={[16, 16]} style={{ margin: 0, padding: '0 16px' }}>
                <Col xs={24} lg={12} style={{ padding: '0 8px' }}>
                    <Card
                        title="Динамика бюджета по категориям"
                        style={{
                            borderRadius: 8,
                            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                            margin: 0
                        }}
                        bodyStyle={{ padding: '16px' }}
                    >
                        {hasChartData(lineChartData) ? (
                            <LineChart data={lineChartData} height={300} />
                        ) : (
                            <Empty description="Нет данных для отображения" />
                        )}
                    </Card>
                </Col>

                <Col xs={24} lg={12} style={{ padding: '0 8px' }}>
                    <Card
                        title="Распределение проектов по категориям"
                        style={{
                            borderRadius: 8,
                            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                            margin: 0
                        }}
                        bodyStyle={{ padding: '16px' }}
                    >
                        {hasChartData(pieChartData) ? (
                            <PieChart data={pieChartData} height={300} />
                        ) : (
                            <Empty description="Нет данных для отображения" />
                        )}
                    </Card>
                </Col>

                <Col xs={24} style={{ padding: '0 8px' }}>
                    <Card
                        title="Бюджет по приоритетам"
                        style={{
                            borderRadius: 8,
                            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                            margin: 0
                        }}
                        bodyStyle={{ padding: '16px' }}
                    >
                        {hasChartData(columnChartData) ? (
                            <ColumnChart data={columnChartData} height={300} />
                        ) : (
                            <Empty description="Нет данных для отображения" />
                        )}
                    </Card>
                </Col>
            </Row>

            <div style={{ padding: '16px', textAlign: 'center', color: '#666' }}>
                <small>Всего проектов: {projects.length} |
                    Данные для линейного графика: {lineChartData.length} |
                    Данные для круговой диаграммы: {pieChartData.length}</small>
            </div>
        </div>
    );
};

export default Dashboard;