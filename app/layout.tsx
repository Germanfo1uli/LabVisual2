import { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
    title: 'MUI Next.js App',
    description: 'Material-UI with TypeScript in Next.js',
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="ru">
        <head>
            <link
                rel="stylesheet"
                href="https://fonts.googleapis.com/css?family=Roboto:300,400,500,700&display=swap"
            />
            <link
                rel="stylesheet"
                href="https://fonts.googleapis.com/icon?family=Material+Icons"
            />
        </head>
        <body>
        {children}
        </body>
        </html>
    );
}