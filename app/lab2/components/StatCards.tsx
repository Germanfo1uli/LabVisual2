'use client';

import React from 'react';
import { Card, Row, Col, Statistic } from 'antd';
import { StatCard } from '../types/project';
import { UserOutlined, DollarOutlined, ProjectOutlined, CalendarOutlined } from '@ant-design/icons';

interface StatCardsProps {
    data: StatCard[];
}

const StatCards: React.FC<StatCardsProps> = ({ data }) => {
    const getIcon = (title: string) => {
        switch (title.toLowerCase()) {
            case 'проекты':
                return <ProjectOutlined />;
            case 'бюджет':
                return <DollarOutlined />;
            case 'активные проекты':
                return <UserOutlined />;
            case 'завершено':
                return <CalendarOutlined />;
            default:
                return <ProjectOutlined />;
        }
    };

    return (
        <Row gutter={[16, 16]} style={{ margin: 0 }}>
            {data.map((stat, index) => (
                <Col xs={24} sm={12} lg={6} key={index} style={{ padding: '0 8px' }}>
                    <Card
                        style={{
                            borderRadius: 8,
                            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                            border: '1px solid #f0f0f0',
                            margin: 0
                        }}
                        bodyStyle={{ padding: '16px' }}
                    >
                        <Statistic
                            title={stat.title}
                            value={stat.value}
                            prefix={getIcon(stat.title)}
                            suffix={stat.suffix}
                            precision={stat.precision}
                            valueStyle={{
                                color: '#1890ff',
                                fontSize: '24px'
                            }}
                        />
                    </Card>
                </Col>
            ))}
        </Row>
    );
};

export default StatCards;