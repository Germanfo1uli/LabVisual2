'use client';

import React, { useState } from 'react';
import { ThemeProvider, CssBaseline, Container, Typography, Box, Paper, Alert, Grid, Card, CardContent } from '@mui/material';
import { theme } from '../../labvis/app/theme/theme';
import CustomButton from '../app/components/CustomButton';
import UserTable from '../app/components/UserTable';
import Navigation, { NavigationSpacer } from '../app/components/Navigation';
import { User } from '../../labvis/app/types/user';

const mockUsers: User[] = [
  {
    id: 1,
    name: 'Иван Иванов',
    email: 'ivan@example.com',
    roles: ['admin'],
    status: true,
    lastLogin: '2024-01-15T10:30:00Z',
  },
  {
    id: 2,
    name: 'Петр Петров',
    email: 'petr@example.com',
    roles: ['user'],
    status: false,
    lastLogin: '2024-01-14T15:45:00Z',
  },
  {
    id: 3,
    name: 'Мария Сидорова',
    email: 'maria@example.com',
    roles: ['moderator', 'user'],
    status: true,
    lastLogin: '2024-01-15T09:20:00Z',
  },
  {
    id: 4,
    name: 'Анна Козлова',
    email: 'anna@example.com',
    roles: ['user'],
    status: true,
    lastLogin: '2024-01-13T14:20:00Z',
  },
  {
    id: 5,
    name: 'Сергей Смирнов',
    email: 'sergey@example.com',
    roles: ['moderator'],
    status: false,
    lastLogin: '2024-01-12T11:10:00Z',
  },
];

export default function Home() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [loadingStates, setLoadingStates] = useState<{ [key: string]: boolean }>({});

  const handleUserSelect = (user: User) => {
    setSelectedUser(user);
    console.log('Выбран пользователь:', user);
  };

  const handleRowClick = (user: User) => {
    console.log('Клик по строке:', user);
  };

  const handleStatusChange = (userId: number, newStatus: boolean) => {
    setUsers(prevUsers =>
        prevUsers.map(user =>
            user.id === userId ? { ...user, status: newStatus } : user
        )
    );
    console.log(`Статус пользователя ${userId} изменен на: ${newStatus}`);
  };

  const simulateLoading = (buttonType: string) => {
    setLoadingStates(prev => ({ ...prev, [buttonType]: true }));
    setTimeout(() => {
      setLoadingStates(prev => ({ ...prev, [buttonType]: false }));
    }, 2000);
  };

  const stats = {
    total: users.length,
    active: users.filter(user => user.status).length,
    admins: users.filter(user => user.roles.includes('admin')).length,
  };

  return (
      <ThemeProvider theme={theme}>
        <CssBaseline />

        {/* Новая улучшенная навигация */}
        <Navigation
            position="sticky"
            elevateOnScroll={true}
        />
        <NavigationSpacer />

        <Container maxWidth="xl" sx={{ py: 4 }}>
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
                variant="h1"
                component="h1"
                gutterBottom
                sx={{
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                }}
            >
              MUI Dashboard
            </Typography>
            <Typography
                variant="h6"
                sx={{
                  color: 'text.secondary',
                  maxWidth: 600,
                  mx: 'auto',
                  fontSize: { xs: '1rem', md: '1.25rem' }
                }}
            >
              Современная система управления пользователями с Material-UI
            </Typography>
          </Box>

          {/* Статистические карточки */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={4}>
              <Card sx={{
                background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                color: 'white',
                height: '100%',
                transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 8px 25px rgba(99, 102, 241, 0.3)',
                },
              }}>
                <CardContent sx={{ textAlign: 'center', p: 3 }}>
                  <Typography variant="h3" fontWeight="bold">
                    {stats.total}
                  </Typography>
                  <Typography variant="h6">
                    Всего пользователей
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Card sx={{
                background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                color: 'white',
                height: '100%',
                transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 8px 25px rgba(16, 185, 129, 0.3)',
                },
              }}>
                <CardContent sx={{ textAlign: 'center', p: 3 }}>
                  <Typography variant="h3" fontWeight="bold">
                    {stats.active}
                  </Typography>
                  <Typography variant="h6">
                    Активных
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Card sx={{
                background: 'linear-gradient(135deg, #EC4899 0%, #DB2777 100%)',
                color: 'white',
                height: '100%',
                transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 8px 25px rgba(236, 72, 153, 0.3)',
                },
              }}>
                <CardContent sx={{ textAlign: 'center', p: 3 }}>
                  <Typography variant="h3" fontWeight="bold">
                    {stats.admins}
                  </Typography>
                  <Typography variant="h6">
                    Администраторов
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Grid container spacing={4}>
            {/* Панель действий */}
            <Grid item xs={12} md={4}>
              <Paper
                  sx={{
                    p: 4,
                    height: 'fit-content',
                    transition: 'box-shadow 0.2s ease-in-out',
                    '&:hover': {
                      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                    },
                  }}
              >
                <Typography variant="h5" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
                  Действия с пользователями
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <CustomButton
                      variant="primary"
                      size="large"
                      fullWidth
                  >
                    Создать пользователя
                  </CustomButton>

                  <CustomButton
                      variant="secondary"
                      size="large"
                      fullWidth
                  >
                    Экспорт данных
                  </CustomButton>

                  <CustomButton
                      variant="danger"
                      size="large"
                      fullWidth
                  >
                    Удалить выбранных
                  </CustomButton>
                </Box>

                <Typography variant="h6" sx={{ mt: 4, mb: 2, fontWeight: 600 }}>
                  Тестовые действия
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <CustomButton
                      variant="primary"
                      loading={loadingStates.primary}
                      onClick={() => simulateLoading('primary')}
                      fullWidth
                  >
                    {loadingStates.primary ? 'Загрузка...' : 'Тест загрузки'}
                  </CustomButton>

                  <CustomButton
                      variant="danger"
                      loading={loadingStates.danger}
                      onClick={() => simulateLoading('danger')}
                      fullWidth
                  >
                    {loadingStates.danger ? 'Загрузка...' : 'Опасное действие'}
                  </CustomButton>

                  <CustomButton
                      variant="secondary"
                      disabled
                      fullWidth
                  >
                    Неактивная кнопка
                  </CustomButton>
                </Box>
              </Paper>
            </Grid>

            {/* Таблица пользователей */}
            <Grid item xs={12} md={8}>
              <Paper
                  sx={{
                    p: 4,
                    transition: 'box-shadow 0.2s ease-in-out',
                    '&:hover': {
                      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                    },
                  }}
              >
                <Box sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 3
                }}>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Управление пользователями
                  </Typography>
                  <Typography
                      variant="body2"
                      sx={{
                        color: 'text.secondary',
                        backgroundColor: 'action.hover',
                        px: 2,
                        py: 0.5,
                        borderRadius: 1,
                        fontWeight: 500,
                      }}
                  >
                    {users.length} записей
                  </Typography>
                </Box>

                {selectedUser && (
                    <Alert
                        severity="info"
                        sx={{
                          mb: 3,
                          background: 'linear-gradient(135deg, #E0F2FE 0%, #BAE6FD 100%)',
                          color: '#0C4A6E',
                          border: '1px solid #7DD3FC',
                          borderRadius: 2,
                          fontWeight: 500,
                        }}
                        onClose={() => setSelectedUser(null)}
                    >
                      <strong>Выбран пользователь:</strong> {selectedUser.name} ({selectedUser.email})
                    </Alert>
                )}

                <UserTable
                    users={users}
                    onUserSelect={handleUserSelect}
                    onRowClick={handleRowClick}
                    onStatusChange={handleStatusChange}
                />
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </ThemeProvider>
  );
}