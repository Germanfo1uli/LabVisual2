'use client';

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { LineChartData } from '../../types/project';

interface CustomLineChartProps {
    data: LineChartData[];
    height?: number;
}

const CustomLineChart: React.FC<CustomLineChartProps> = ({ data, height = 300 }) => {
    const processData = () => {
        const dates = [...new Set(data.map(item => item.date))].sort();
        const categories = [...new Set(data.map(item => item.category))];

        return dates.map(date => {
            const result: any = { date };
            categories.forEach(category => {
                const item = data.find(d => d.date === date && d.category === category);
                result[category] = item ? item.value : 0;
            });
            return result;
        });
    };

    const chartData = processData();
    const categories = [...new Set(data.map(item => item.category))];

    const activeCategories = categories.filter(category =>
        data.some(item => item.category === category && item.value > 0)
    );

    const colors = ['#1890ff', '#52c41a', '#faad14', '#f5222d', '#722ed1', '#13c2c2'];

    if (activeCategories.length === 0) {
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
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                    dataKey="date"
                    tickFormatter={(value) => {
                        const months: { [key: string]: string } = {
                            '01': 'Янв', '02': 'Фев', '03': 'Мар', '04': 'Апр',
                            '05': 'Май', '06': 'Июн', '07': 'Июл', '08': 'Авг',
                            '09': 'Сен', '10': 'Окт', '11': 'Ноя', '12': 'Дек'
                        };
                        const [year, month] = value.split('-');
                        return `${months[month]} ${year}`;
                    }}
                />
                <YAxis
                    tickFormatter={(value) => `$${value.toLocaleString()}`}
                />
                <Tooltip
                    formatter={(value: number, name: string) => [`$${value.toLocaleString()}`, name]}
                    labelFormatter={(label) => `Период: ${label}`}
                />
                <Legend />
                {activeCategories.map((category, index) => (
                    <Line
                        key={category}
                        type="monotone"
                        dataKey={category}
                        stroke={colors[index % colors.length]}
                        strokeWidth={2}
                        dot={{ r: 4 }}
                        activeDot={{ r: 6 }}
                        name={category}
                    />
                ))}
            </LineChart>
        </ResponsiveContainer>
    );
};

export default CustomLineChart;