'use client';

import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const registerSchema = z.object({
    name: z.string().min(3, 'Name must be at least 3 characters'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterForm() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema),
    });

    async function onSubmit(data: RegisterFormValues) {
        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            const response = await res.json();
            if (!res.ok) {
                toast.error(response.error || 'Registration failed');
                return;
            }

            toast.success('Registration successful! Please sign in.');
        } catch (error) {
            toast.error('Failed to register.');
            console.error(error);
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
                <input
                    {...register('name')}
                    type="text"
                    placeholder="Name"
                    className="w-full border rounded px-3 py-2"
                />
                {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
            </div>

            <div>
                <input
                    {...register('email')}
                    type="email"
                    placeholder="Email"
                    className="w-full border rounded px-3 py-2"
                />
                {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
            </div>

            <div>
                <input
                    {...register('password')}
                    type="password"
                    placeholder="Password"
                    className="w-full border rounded px-3 py-2"
                />
                {errors.password && <p className="text-red-600 text-sm mt-1">{errors.password.message}</p>}
            </div>

            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-emerald-600 text-white px-6 py-2 font-semibold disabled:opacity-60"
            >
                {isSubmitting ? 'Registering...' : 'Register'}
            </button>
        </form>
    );
}

