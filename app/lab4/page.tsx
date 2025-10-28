'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './components/ui/Dialog';
import UserMenu from './components/UserMenu';
import { Tabs, TabItem } from './components/ui/Tabs';
import { Button } from './components/ui/Button';
import Navigation, { NavigationSpacer } from '../components/Navigation';

export default function Lab4Page() {
    const [activeTab, setActiveTab] = useState('profile');
    const [dialogOpen, setDialogOpen] = useState(false);

    const tabs: TabItem[] = [
        {
            id: 'profile',
            title: 'Profile',
            content: (
                <div className="p-4 bg-white rounded-lg border border-gray-200">
                    <h3 className="text-lg font-semibold mb-2">Profile Information</h3>
                    <p className="text-gray-600">
                        This is your profile information. You can edit your personal details here.
                    </p>
                </div>
            ),
        },
        {
            id: 'settings',
            title: 'Settings',
            content: (
                <div className="p-4 bg-white rounded-lg border border-gray-200">
                    <h3 className="text-lg font-semibold mb-2">Settings</h3>
                    <p className="text-gray-600">
                        Configure your application settings and preferences.
                    </p>
                </div>
            ),
        },
        {
            id: 'billing',
            title: 'Billing',
            content: (
                <div className="p-4 bg-white rounded-lg border border-gray-200">
                    <h3 className="text-lg font-semibold mb-2">Billing Information</h3>
                    <p className="text-gray-600">
                        Manage your subscription and payment methods.
                    </p>
                </div>
            ),
        },
        {
            id: 'advanced',
            title: 'Advanced',
            disabled: true,
            content: (
                <div className="p-4 bg-white rounded-lg border border-gray-200">
                    <h3 className="text-lg font-semibold mb-2">Advanced Settings</h3>
                    <p className="text-gray-600">
                        Advanced configuration options (coming soon).
                    </p>
                </div>
            ),
        },
    ];

    const handleTabChange = (value: string) => {
        setActiveTab(value);
        console.log('Tab changed to:', value);
    };

    const handleUserMenuAction = (action: string) => {
        console.log('User menu action:', action);
        setDialogOpen(true);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <Navigation
                position="sticky"
                elevateOnScroll={true}
            />
            <NavigationSpacer />

            <div className="p-8">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">
                            Radix UI + Tailwind CSS Lab
                        </h1>
                        <p className="text-lg text-gray-600">
                            Modern, accessible, and beautifully styled components
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2">
                        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Dialog Component</h2>
                            <p className="text-gray-600 mb-4">
                                A fully accessible modal dialog with overlay and smooth animations.
                            </p>
                            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                                <DialogTrigger asChild>
                                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                                        Open Dialog
                                    </button>
                                </DialogTrigger>
                                <DialogContent className="sm:max-w-md">
                                    <DialogHeader>
                                        <DialogTitle className="text-xl">Welcome to Radix Dialog</DialogTitle>
                                        <DialogDescription className="text-gray-600">
                                            This is a fully accessible modal dialog component built with Radix UI
                                            and styled with Tailwind CSS.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="mt-4 space-y-4">
                                        <p className="text-gray-700">
                                            The dialog includes proper focus management, keyboard navigation,
                                            and smooth animations.
                                        </p>
                                        <div className="flex justify-end space-x-2 pt-4">
                                            <button
                                                onClick={() => setDialogOpen(false)}
                                                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                onClick={() => setDialogOpen(false)}
                                                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition-colors"
                                            >
                                                Confirm
                                            </button>
                                        </div>
                                    </div>
                                </DialogContent>
                            </Dialog>
                        </div>

                        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Dropdown Menu</h2>
                            <p className="text-gray-600 mb-4">
                                A customizable dropdown menu with user profile options.
                            </p>
                            <div className="flex justify-center">
                                <UserMenu
                                    onProfileClick={() => handleUserMenuAction('profile')}
                                    onSettingsClick={() => handleUserMenuAction('settings')}
                                    onBillingClick={() => handleUserMenuAction('billing')}
                                    onLogoutClick={() => handleUserMenuAction('logout')}
                                />
                            </div>
                        </div>

                        <div className="md:col-span-2 bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Tabs Component</h2>
                            <p className="text-gray-600 mb-6">
                                A fully accessible tabs component with support for disabled tabs and
                                change callbacks.
                            </p>
                            <Tabs
                                tabs={tabs}
                                value={activeTab}
                                onValueChange={handleTabChange}
                                className="w-full"
                            />
                            <div className="mt-4 text-sm text-gray-500">
                                Current active tab: <span className="font-medium text-blue-600">{activeTab}</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 text-center text-gray-500">
                        <p>Сделал с болью</p>
                    </div>
                </div>
            </div>
        </div>
    );
}