import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getServerSession } from 'next-auth/next';
import type { Session } from 'next-auth';
import { authOptions } from '_/lib/nextauth';
import { findUserByEmail, updateUser, verifyUser } from '_/lib/db';

const updateSchema = z.object({
  name: z.string().min(3).optional(),
  email: z.string().email().optional(),
  currentPassword: z.string().min(6).optional(),
  newPassword: z.string().min(6).optional(),
});

export async function POST(request: Request) {
  const session = (await getServerSession(authOptions)) as Session | null;

  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const data = updateSchema.parse(body);
    const currentEmail = session.user.email;
    const user = findUserByEmail(currentEmail);

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    if (data.email && data.email !== currentEmail) {
      const existing = findUserByEmail(data.email);
      if (existing) {
        return NextResponse.json({ error: 'Email already in use' }, { status: 409 });
      }
    }

    if (data.newPassword) {
      if (!data.currentPassword) {
        return NextResponse.json({ error: 'Current password required to change password' }, { status: 400 });
      }

      const valid = verifyUser(currentEmail, data.currentPassword);
      if (!valid) {
        return NextResponse.json({ error: 'Current password is incorrect' }, { status: 401 });
      }
    }

    updateUser(user.id, {
      name: data.name ?? user.name,
      email: data.email ?? user.email,
      password: data.newPassword ?? user.password,
    });

    return NextResponse.json({ message: 'Profile updated successfully' });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Invalid request';
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
