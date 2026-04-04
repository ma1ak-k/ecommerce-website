import { NextResponse } from 'next/server';
import { z } from 'zod';
import { addUser, findUserByEmail } from '_/lib/db';

const registerSchema = z.object({
    name: z.string().min(3),
    email: z.string().email(),
    password: z.string().min(6),
});

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const data = registerSchema.parse(body);

        if (findUserByEmail(data.email)) {
            return NextResponse.json({ error: 'User already exists' }, { status: 409 });
        }

        const newUser = addUser({
            id: `${Date.now()}`,
            email: data.email,
            name: data.name,
            password: data.password,
            cart: [],
            wishlist: [],
        });

        return NextResponse.json({ message: 'Registered successfully', user: { id: newUser.id, email: newUser.email, name: newUser.name } }, { status: 201 });
    } catch (error: unknown) {
        const msg = error instanceof Error ? error.message : 'Invalid request';
        return NextResponse.json({ error: msg }, { status: 400 });
    }
}
