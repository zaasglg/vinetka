interface SettingsLayoutProps {
    children: React.ReactNode;
}

export default function SettingsLayout({ children }: SettingsLayoutProps) {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
                <p className="text-gray-600">Manage your account settings and preferences.</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-1">
                    <nav className="space-y-1">
                        <a href="/settings/profile" className="block px-3 py-2 text-sm font-medium text-gray-900 bg-gray-100 rounded-md">
                            Profile
                        </a>
                        <a href="/settings/password" className="block px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md">
                            Password
                        </a>
                        <a href="/settings/two-factor" className="block px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md">
                            Two Factor
                        </a>
                        <a href="/settings/appearance" className="block px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md">
                            Appearance
                        </a>
                    </nav>
                </div>
                
                <div className="lg:col-span-3">
                    {children}
                </div>
            </div>
        </div>
    );
}