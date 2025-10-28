'use client';

import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PieChartData } from '../../types/project';

interface CustomPieChartProps {
    data: PieChartData[];
    height?: number;
}

const CustomPieChart: React.FC<CustomPieChartProps> = ({ data, height = 300 }) => {
    const colors = ['#1890ff', '#13c2c2', '#52c41a', '#faad14', '#f5222d', '#722ed1', '#eb2f96'];

    const filteredData = data.filter(item => item.value > 0);

    if (filteredData.length === 0) {
        return (
            <div style={{
                height,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#999'
            }}>
                Нет данных для отображения
            </div>
        );
    }

    return (
        <ResponsiveContainer width="100%" height={height}>
            <PieChart>
                <Pie
                    data={filteredData}
                    cx="50%"
                    cy="50%"
                    labelLine={true}
                    label={({ category, percent }) =>
                        percent > 0.05 ? `${(percent * 100).toFixed(1)}%` : ''
                    }
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="category"
                >
                    {filteredData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                </Pie>
                <Tooltip
                    formatter={(value: number, name: string) => [`${value} проектов`, name]}
                />
                <Legend
                    formatter={(value, entry) => (
                        <span style={{ fontSize: '12px' }}>{value}</span>
                    )}
                />
            </PieChart>
        </ResponsiveContainer>
    );
};

export default CustomPieChart;