import { NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyUser } from '_/lib/db';

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const data = loginSchema.parse(body);

        const user = verifyUser(data.email, data.password);
        if (!user) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
        }

        return NextResponse.json({ user: { id: user.id, email: user.email, name: user.name } });
    } catch (error: unknown) {
        const msg = error instanceof Error ? error.message : 'Invalid request';
        return NextResponse.json({ error: msg }, { status: 400 });
    }
}
