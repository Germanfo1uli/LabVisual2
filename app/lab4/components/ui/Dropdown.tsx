'use client';

import * as React from 'react';
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { Check, ChevronRight, Circle } from 'lucide-react';

const DropdownMenu = DropdownMenuPrimitive.Root;

const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

const DropdownMenuGroup = DropdownMenuPrimitive.Group;

const DropdownMenuPortal = DropdownMenuPrimitive.Portal;

const DropdownMenuSub = DropdownMenuPrimitive.Sub;

const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup;

const DropdownMenuSubTrigger = React.forwardRef<
    React.ElementRef<typeof DropdownMenuPrimitive.SubTrigger>,
    React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubTrigger> & {
    inset?: boolean;
}
>(({ className, inset, children, ...props }, ref) => (
    <DropdownMenuPrimitive.SubTrigger
        ref={ref}
        style={{
            display: 'flex',
            cursor: 'default',
            userSelect: 'none',
            alignItems: 'center',
            borderRadius: '0.125rem',
            padding: '0.375rem 0.5rem',
            fontSize: '0.875rem',
            outline: 'none',
            backgroundColor: 'transparent',
        }}
        {...props}
    >
        {children}
        <ChevronRight style={{ width: '1rem', height: '1rem', marginLeft: 'auto' }} />
    </DropdownMenuPrimitive.SubTrigger>
));
DropdownMenuSubTrigger.displayName =
    DropdownMenuPrimitive.SubTrigger.displayName;

const DropdownMenuSubContent = React.forwardRef<
    React.ElementRef<typeof DropdownMenuPrimitive.SubContent>,
    React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubContent>
>(({ className, ...props }, ref) => (
    <DropdownMenuPrimitive.SubContent
        ref={ref}
        style={{
            zIndex: 50,
            minWidth: '8rem',
            overflow: 'hidden',
            borderRadius: '0.375rem',
            border: '1px solid #e5e7eb',
            backgroundColor: 'white',
            padding: '0.25rem',
            color: '#111827',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        }}
        {...props}
    />
));
DropdownMenuSubContent.displayName =
    DropdownMenuPrimitive.SubContent.displayName;

const DropdownMenuContent = React.forwardRef<
    React.ElementRef<typeof DropdownMenuPrimitive.Content>,
    React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
    <DropdownMenuPrimitive.Portal>
        <DropdownMenuPrimitive.Content
            ref={ref}
            sideOffset={sideOffset}
            style={{
                zIndex: 50,
                minWidth: '14rem',
                overflow: 'hidden',
                borderRadius: '0.5rem',
                border: '1px solid #e5e7eb',
                backgroundColor: 'white',
                padding: '0.25rem',
                color: '#111827',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            }}
            {...props}
        />
    </DropdownMenuPrimitive.Portal>
));
DropdownMenuContent.displayName = DropdownMenuPrimitive.Content.displayName;

const DropdownMenuItem = React.forwardRef<
    React.ElementRef<typeof DropdownMenuPrimitive.Item>,
    React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> & {
    inset?: boolean;
}
>(({ className, inset, ...props }, ref) => (
    <DropdownMenuPrimitive.Item
        ref={ref}
        style={{
            position: 'relative',
            display: 'flex',
            cursor: 'default',
            userSelect: 'none',
            alignItems: 'center',
            borderRadius: '0.125rem',
            padding: '0.375rem 0.5rem',
            fontSize: '0.875rem',
            outline: 'none',
            transition: 'all 0.15s',
            backgroundColor: 'transparent',
        }}
        {...props}
    />
));
DropdownMenuItem.displayName = DropdownMenuPrimitive.Item.displayName;

const DropdownMenuCheckboxItem = React.forwardRef<
    React.ElementRef<typeof DropdownMenuPrimitive.CheckboxItem>,
    React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => (
    <DropdownMenuPrimitive.CheckboxItem
        ref={ref}
        style={{
            position: 'relative',
            display: 'flex',
            cursor: 'default',
            userSelect: 'none',
            alignItems: 'center',
            borderRadius: '0.125rem',
            padding: '0.375rem 0.5rem 0.375rem 1.5rem',
            fontSize: '0.875rem',
            outline: 'none',
            transition: 'all 0.15s',
            backgroundColor: 'transparent',
        }}
        checked={checked}
        {...props}
    >
    <span style={{
        position: 'absolute',
        left: '0.5rem',
        display: 'flex',
        height: '0.875rem',
        width: '0.875rem',
        alignItems: 'center',
        justifyContent: 'center'
    }}>
      <DropdownMenuPrimitive.ItemIndicator>
        <Check style={{ width: '1rem', height: '1rem' }} />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
        {children}
    </DropdownMenuPrimitive.CheckboxItem>
));
DropdownMenuCheckboxItem.displayName =
    DropdownMenuPrimitive.CheckboxItem.displayName;

const DropdownMenuRadioItem = React.forwardRef<
    React.ElementRef<typeof DropdownMenuPrimitive.RadioItem>,
    React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioItem>
>(({ className, children, ...props }, ref) => (
    <DropdownMenuPrimitive.RadioItem
        ref={ref}
        style={{
            position: 'relative',
            display: 'flex',
            cursor: 'default',
            userSelect: 'none',
            alignItems: 'center',
            borderRadius: '0.125rem',
            padding: '0.375rem 0.5rem 0.375rem 1.5rem',
            fontSize: '0.875rem',
            outline: 'none',
            transition: 'all 0.15s',
            backgroundColor: 'transparent',
        }}
        {...props}
    >
    <span style={{
        position: 'absolute',
        left: '0.5rem',
        display: 'flex',
        height: '0.875rem',
        width: '0.875rem',
        alignItems: 'center',
        justifyContent: 'center'
    }}>
      <DropdownMenuPrimitive.ItemIndicator>
        <Circle style={{ width: '0.5rem', height: '0.5rem', fill: 'currentColor' }} />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
        {children}
    </DropdownMenuPrimitive.RadioItem>
));
DropdownMenuRadioItem.displayName = DropdownMenuPrimitive.RadioItem.displayName;

const DropdownMenuLabel = React.forwardRef<
    React.ElementRef<typeof DropdownMenuPrimitive.Label>,
    React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label> & {
    inset?: boolean;
}
>(({ className, inset, ...props }, ref) => (
    <DropdownMenuPrimitive.Label
        ref={ref}
        style={{
            padding: '0.375rem 0.5rem',
            fontSize: '0.875rem',
            fontWeight: 600,
            color: '#374151',
        }}
        {...props}
    />
));
DropdownMenuLabel.displayName = DropdownMenuPrimitive.Label.displayName;

const DropdownMenuSeparator = React.forwardRef<
    React.ElementRef<typeof DropdownMenuPrimitive.Separator>,
    React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
    <DropdownMenuPrimitive.Separator
        ref={ref}
        style={{
            marginLeft: '-0.25rem',
            marginRight: '-0.25rem',
            marginTop: '0.25rem',
            marginBottom: '0.25rem',
            height: '1px',
            backgroundColor: '#f3f4f6',
        }}
        {...props}
    />
));
DropdownMenuSeparator.displayName = DropdownMenuPrimitive.Separator.displayName;

const DropdownMenuShortcut = ({
                                  className,
                                  ...props
                              }: React.HTMLAttributes<HTMLSpanElement>) => {
    return (
        <span
            style={{
                marginLeft: 'auto',
                fontSize: '0.75rem',
                letterSpacing: '0.05em',
                opacity: 0.6,
            }}
            {...props}
        />
    );
};
DropdownMenuShortcut.displayName = 'DropdownMenuShortcut';

export {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuCheckboxItem,
    DropdownMenuRadioItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuGroup,
    DropdownMenuPortal,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuRadioGroup,
};