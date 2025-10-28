'use client';

import React from 'react';
import {
    DataGrid,
    GridColDef,
    GridRowParams,
    GridRenderCellParams,
    GridSelectionModel,
} from '@mui/x-data-grid';
import {
    Chip,
    Switch,
    Box,
    Avatar,
    Typography,
    Tooltip,
} from '@mui/material';
import { User, UserTableProps, UserRole } from '../types/user';

const UserTable: React.FC<UserTableProps> = ({
                                                 users,
                                                 onUserSelect,
                                                 onRowClick,
                                                 onStatusChange,
                                             }) => {
    const getRoleColor = (role: UserRole) => {
        const colors = {
            admin: 'error',
            moderator: 'warning',
            user: 'primary',
        } as const;

        return colors[role];
    };

    const getStatusLabel = (status: boolean) => (
        <Chip
            label={status ? 'Активен' : 'Неактивен'}
            color={status ? 'success' : 'default'}
            size="small"
            variant="outlined"
            sx={{ height: 24, fontSize: '0.7rem' }}
        />
    );

    const columns: GridColDef[] = [
        {
            field: 'id',
            headerName: 'ID',
            width: 50,
            type: 'number',
            align: 'center',
            headerAlign: 'center',
            sortable: false,
        },
        {
            field: 'name',
            headerName: 'Пользователь',
            flex: 1,
            minWidth: 150,
            renderCell: (params: GridRenderCellParams<User>) => (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Avatar
                        sx={{
                            width: 28,
                            height: 28,
                            background: 'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)',
                            fontSize: '0.75rem',
                        }}
                    >
                        {params.value?.charAt(0).toUpperCase()}
                    </Avatar>
                    <Box>
                        <Typography variant="body2" fontWeight={500} noWrap>
                            {params.value}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" noWrap sx={{ fontSize: '0.65rem' }}>
                            ID: {params.row.id}
                        </Typography>
                    </Box>
                </Box>
            ),
        },
        {
            field: 'email',
            headerName: 'Email',
            flex: 1,
            minWidth: 150,
            renderCell: (params: GridRenderCellParams) => (
                <Tooltip title={params.value} placement="top">
                    <Typography variant="body2" noWrap sx={{ fontSize: '0.75rem' }}>
                        {params.value}
                    </Typography>
                </Tooltip>
            ),
        },
        {
            field: 'roles',
            headerName: 'Роли',
            width: 120,
            renderCell: (params: GridRenderCellParams<UserRole[]>) => {
                const roles = params.value || [];
                const mainRole = roles[0];
                const additionalRoles = roles.length > 1 ? `+${roles.length - 1}` : '';

                return (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Chip
                            label={mainRole === 'admin' ? 'Админ' :
                                mainRole === 'moderator' ? 'Модератор' : 'Пользователь'}
                            color={getRoleColor(mainRole)}
                            size="small"
                            variant="outlined"
                            sx={{ height: 22, fontSize: '0.65rem' }}
                        />
                        {additionalRoles && (
                            <Typography variant="caption" sx={{ fontSize: '0.65rem', color: 'text.secondary' }}>
                                {additionalRoles}
                            </Typography>
                        )}
                    </Box>
                );
            },
        },
        {
            field: 'status',
            headerName: 'Статус',
            width: 100,
            renderCell: (params: GridRenderCellParams<boolean>) => (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Switch
                        checked={params.value}
                        onChange={(event) => {
                            event.stopPropagation();
                            onStatusChange?.(params.row.id, event.target.checked);
                        }}
                        color="success"
                        size="small"
                        sx={{ transform: 'scale(0.8)' }}
                    />
                    {getStatusLabel(params.value)}
                </Box>
            ),
        },
        {
            field: 'lastLogin',
            headerName: 'Последний вход',
            width: 120,
            type: 'dateTime',
            valueGetter: (params) => new Date(params.value),
            renderCell: (params: GridRenderCellParams<Date>) => (
                <Typography variant="body2" noWrap sx={{ fontSize: '0.75rem' }}>
                    {params.value?.toLocaleDateString('ru-RU', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric'
                    })}
                </Typography>
            ),
        },
    ];

    const handleRowClick = (params: GridRowParams) => {
        onRowClick?.(params.row as User);
    };

    const handleSelectionChange = (selectionModel: GridSelectionModel) => {
        if (selectionModel.length > 0) {
            const selectedUserId = selectionModel[0] as number;
            const selectedUser = users.find(user => user.id === selectedUserId);
            if (selectedUser) {
                onUserSelect?.(selectedUser);
            }
        }
    };

    return (
        <Box sx={{
            height: 500,
            width: '100%',
            '& .MuiDataGrid-root': {
                border: 'none',
                fontFamily: 'inherit',
                fontSize: '0.75rem',
            },
            '& .MuiDataGrid-cell': {
                borderBottom: '1px solid #F1F5F9',
                py: 0.5,
                px: 1,
            },
            '& .MuiDataGrid-columnHeaders': {
                backgroundColor: '#F8FAFC',
                borderBottom: '2px solid #E2E8F0',
                fontWeight: 600,
                fontSize: '0.75rem',
            },
            '& .MuiDataGrid-row': {
                '&:hover': {
                    backgroundColor: '#F8FAFC',
                },
                '&.Mui-selected': {
                    backgroundColor: '#E0F2FE',
                    '&:hover': {
                        backgroundColor: '#BAE6FD',
                    },
                },
            },
            '& .MuiDataGrid-columnHeaderTitle': {
                fontWeight: 600,
                fontSize: '0.75rem',
            },
            '& .MuiCheckbox-root': {
                padding: 0,
                marginRight: 0.5,
            },
        }}>
            <DataGrid
                rows={users}
                columns={columns}
                pageSize={5}
                rowsPerPageOptions={[5]}
                checkboxSelection
                disableSelectionOnClick
                onRowClick={handleRowClick}
                onSelectionModelChange={handleSelectionChange}
                sx={{
                    '& .MuiDataGrid-cell:focus': {
                        outline: 'none',
                    },
                }}
                disableColumnMenu
                density="compact"
                autoHeight
                getRowHeight={() => 'auto'}
            />
        </Box>
    );
};

export default UserTable;