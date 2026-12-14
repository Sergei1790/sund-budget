'use client';

import {createCategory} from '@/lib/actions';
import SubmitButton from '@/components/SubmitButton';
import {Input} from '@/components/ui/input';
import {toast} from 'sonner';
export default function AddCategoryForm() {
    return (
        <form 
            action={async (formData) => {
                try {
                    const result = await createCategory(formData);
                    if(result?.error){
                        toast.error(result.error)
                    } else{
                        toast.success('Category added');
                    }
                } catch {
                    toast.error('Failed to add category');
                }
            }} className="space-y-3">
            <div className="flex gap-2">
                <Input id="name" name="name" placeholder="New category name" required />
                <SubmitButton pendingValue='Adding...'>Add</SubmitButton>
            </div>
        </form>
    );
}