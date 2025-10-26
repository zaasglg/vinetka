import { cn } from '@/lib/utils';

interface HeadingSmallProps {
    children: React.ReactNode;
    className?: string;
}

export default function HeadingSmall({ children, className }: HeadingSmallProps) {
    return (
        <h3 className={cn('text-lg font-semibold text-gray-900 mb-4', className)}>
            {children}
        </h3>
    );
}