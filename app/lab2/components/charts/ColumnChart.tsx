'use client';

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ColumnChartData } from '../../types/project';

interface CustomColumnChartProps {
    data: ColumnChartData[];
    height?: number;
}

const CustomColumnChart: React.FC<CustomColumnChartProps> = ({ data, height = 300 }) => {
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
            <BarChart data={filteredData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                    dataKey="category"
                    tick={{ fontSize: 12 }}
                />
                <YAxis
                    tickFormatter={(value) => `$${value.toLocaleString()}`}
                />
                <Tooltip
                    formatter={(value: number) => [`$${value.toLocaleString()}`, 'Бюджет']}
                />
                <Legend />
                <Bar
                    dataKey="value"
                    fill="#1890ff"
                    radius={[4, 4, 0, 0]}
                    name="Бюджет"
                />
            </BarChart>
        </ResponsiveContainer>
    );
};

export default CustomColumnChart;