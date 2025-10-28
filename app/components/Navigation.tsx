'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    Box,
    Tabs,
    Tab,
    AppBar,
    Toolbar,
    Typography,
    useScrollTrigger,
    Slide,
    Container,
} from '@mui/material';

interface NavigationProps {
    className?: string;
    elevateOnScroll?: boolean;
    position?: 'static' | 'fixed' | 'sticky';
}

interface NavItem {
    label: string;
    path: string;
}

const navItems: NavItem[] = [
    { label: 'Главная', path: '/' },
    { label: 'Lab 2', path: '/lab2' },
    { label: 'Lab 3', path: '/lab3' },
    { label: 'Lab 4', path: '/lab4' },
];

interface HideOnScrollProps {
    children: React.ReactElement;
}

function HideOnScroll({ children }: HideOnScrollProps) {
    const trigger = useScrollTrigger();

    return (
        <Slide appear={false} direction="down" in={!trigger}>
            {children}
        </Slide>
    );
}

export default function Navigation({
                                       className,
                                       elevateOnScroll = false,
                                       position = 'sticky'
                                   }: NavigationProps) {
    const pathname = usePathname();

    const activeTab = navItems.find(item => item.path === pathname)?.path || '/';

    const navigationContent = (
        <AppBar
            position={position}
            elevation={elevateOnScroll ? 4 : 0}
            sx={{
                backgroundColor: 'background.paper',
                backgroundImage: 'none',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                borderBottom: '1px solid',
                borderColor: 'divider',
            }}
            className={className}
        >
            <Container maxWidth="xl" disableGutters>
                <Toolbar
                    sx={{
                        px: { xs: 2, md: 4 },
                        minHeight: { xs: 64, md: 72 }
                    }}
                >
                    <Typography
                        variant="h6"
                        component="div"
                        sx={{
                            mr: 4,
                            fontWeight: 700,
                            background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            color: 'transparent',
                            display: { xs: 'none', sm: 'block' }
                        }}
                    >
                        MUI System
                    </Typography>

                    <Tabs
                        value={activeTab}
                        sx={{
                            flex: 1,
                            '& .MuiTabs-indicator': {
                                backgroundColor: 'primary.main',
                                height: 3,
                                borderRadius: '3px 3px 0 0',
                            },
                            '& .MuiTab-root': {
                                minHeight: 64,
                                fontWeight: 600,
                                fontSize: '0.95rem',
                                textTransform: 'none',
                                color: 'text.secondary',
                                position: 'relative',
                                transition: 'all 0.2s ease-in-out',
                                '&:hover': {
                                    color: 'primary.main',
                                    backgroundColor: 'action.hover',
                                },
                                '&.Mui-selected': {
                                    color: 'primary.main',
                                    fontWeight: 700,
                                },
                            },
                        }}
                    >
                        {navItems.map((item) => (
                            <Tab
                                key={item.path}
                                label={item.label}
                                value={item.path}
                                component={Link}
                                href={item.path}
                                sx={{
                                    mx: 0.5,
                                    borderRadius: 1,
                                    '&::after': {
                                        content: '""',
                                        position: 'absolute',
                                        bottom: 0,
                                        left: '50%',
                                        width: 0,
                                        height: 2,
                                        backgroundColor: 'primary.main',
                                        transition: 'all 0.3s ease-in-out',
                                        transform: 'translateX(-50%)',
                                    },
                                    '&:hover::after': {
                                        width: '80%',
                                    },
                                    '&.Mui-selected::after': {
                                        width: '100%',
                                    },
                                }}
                            />
                        ))}
                    </Tabs>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );

    if (elevateOnScroll) {
        return <HideOnScroll>{navigationContent}</HideOnScroll>;
    }

    return navigationContent;
}

export function NavigationSpacer() {
    return <Toolbar sx={{ minHeight: { xs: 64, md: 72 } }} />;
}