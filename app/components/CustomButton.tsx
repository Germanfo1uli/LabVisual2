'use client';

import React from 'react';
import {
    Button,
    CircularProgress,
    Box,
} from '@mui/material';
import { CustomButtonProps } from '../types/button';

const CustomButton: React.FC<CustomButtonProps> = ({
                                                       variant = 'primary',
                                                       size = 'medium',
                                                       loading = false,
                                                       disabled = false,
                                                       children,
                                                       startIcon,
                                                       ...props
                                                   }) => {
    const getMuiVariant = () => {
        if (variant === 'danger') return 'contained';
        return variant;
    };

    const getMuiColor = () => {
        switch (variant) {
            case 'primary':
                return 'primary';
            case 'secondary':
                return 'secondary';
            case 'danger':
                return 'error';
            default:
                return 'primary';
        }
    };

    return (
        <Button
            variant={getMuiVariant()}
            size={size}
            color={getMuiColor()}
            disabled={disabled || loading}
            startIcon={
                loading ? (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <CircularProgress size={16} color="inherit" />
                    </Box>
                ) : (
                    startIcon
                )
            }
            sx={{
                position: 'relative',
                ...props.sx,
            }}
            {...props}
        >
            {children}
        </Button>
    );
};

export default CustomButton;