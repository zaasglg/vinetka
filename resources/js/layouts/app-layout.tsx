import { Head } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';

interface AppLayoutProps {
    children: React.ReactNode;
    title?: string;
    breadcrumbs?: BreadcrumbItem[];
}

export default function AppLayout({ children, title, breadcrumbs }: AppLayoutProps) {
    return (
        <>
            {title && <Head title={title} />}
            <div className="min-h-screen bg-gray-50">
                <main className="py-6">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {breadcrumbs && (
                            <nav className="mb-6">
                                <ol className="flex items-center space-x-2 text-sm text-gray-500">
                                    {breadcrumbs.map((item, index) => (
                                        <li key={index} className="flex items-center">
                                            {index > 0 && <span className="mx-2">/</span>}
                                            {item.href ? (
                                                <a href={item.href} className="hover:text-gray-700">
                                                    {item.title}
                                                </a>
                                            ) : (
                                                <span className="text-gray-900">{item.title}</span>
                                            )}
                                        </li>
                                    ))}
                                </ol>
                            </nav>
                        )}
                        {children}
                    </div>
                </main>
            </div>
        </>
    );
}