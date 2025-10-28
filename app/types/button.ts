import { ButtonProps } from '@mui/material/Button';

export type ButtonVariant = 'primary' | 'secondary' | 'danger';
export type ButtonSize = 'small' | 'medium' | 'large';

export interface CustomButtonProps extends Omit<ButtonProps, 'variant' | 'size'> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
}