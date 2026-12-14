'use client';

import {useFormStatus} from 'react-dom';
import {Button} from '@/components/ui/button';
import type { ReactNode } from 'react';

interface Props { 
    children: ReactNode;
    pendingValue: ReactNode;
    className?:string;
}

export default function SubmitButton({children, pendingValue, className}: Props) {
    const {pending} = useFormStatus()
    return (
        <Button type="submit" className={className} disabled={pending}>
            {pending ? pendingValue : children}
        </Button>
    );
}



