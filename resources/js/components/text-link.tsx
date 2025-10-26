import { Link } from '@inertiajs/react';
import { cn } from '@/lib/utils';

interface TextLinkProps {
    href: string;
    className?: string;
    children: React.ReactNode;
    method?: 'get' | 'post' | 'put' | 'patch' | 'delete';
    as?: 'button' | 'a';
    preserveScroll?: boolean;
    preserveState?: boolean;
}

export default function TextLink({ 
    href, 
    className, 
    children, 
    method = 'get',
    as = 'a',
    preserveScroll = false,
    preserveState = false,
    ...props 
}: TextLinkProps) {
    return (
        <Link
            href={href}
            method={method}
            as={as}
            preserveScroll={preserveScroll}
            preserveState={preserveState}
            className={cn(
                'text-blue-600 hover:text-blue-800 underline transition-colors duration-200',
                className
            )}
            {...props}
        >
            {children}
        </Link>
    );
}