'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import loginCart from '@images/login_cart.png';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const response = await signIn('credentials', {
      redirect: false,
      email,
      password,
      remember: remember ? 'true' : 'false',
      callbackUrl: '/account',
    });

    setLoading(false);

    if (response?.error) {
      toast.error('Invalid credentials');
      return;
    }

    toast.success('Logged in successfully');
    router.push('/account');
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-5xl w-full overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        <div className="hidden lg:flex items-center justify-center p-0">
          <div className="relative w-full h-full min-h-[600px]">
            <Image
              src={loginCart}
              alt="Shopping illustration"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="p-8 md:p-12">
          <h1 className="text-3xl font-extrabold text-green-700 mb-2">FreshCart</h1>
          <p className="text-lg text-slate-500 mb-8">Welcome Back! Sign in to continue your fresh shopping experience</p>

          <div className="space-y-3 mb-6">
            <button className="w-full rounded-lg border border-slate-300 px-4 py-2 flex items-center justify-center gap-2 text-slate-700 hover:bg-slate-50">
              <span>G</span>
              Continue with Google
            </button>
            <button className="w-full rounded-lg border border-slate-300 px-4 py-2 flex items-center justify-center gap-2 text-slate-700 hover:bg-slate-50">
              <span>f</span>
              Continue with Facebook
            </button>
          </div>

          <div className="flex items-center gap-2 text-slate-400 text-sm mb-6">
            <span className="h-px flex-1 bg-slate-300"></span>
            OR CONTINUE WITH EMAIL
            <span className="h-px flex-1 bg-slate-300"></span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-1 text-sm font-medium text-slate-700">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-green-400"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-slate-700">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-green-400"
                placeholder="Enter your password"
                required
              />
              <div className="text-right mt-1">
                <Link href="#" className="text-sm text-green-600 hover:text-green-700">Forgot Password?</Link>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                id="remember"
                type="checkbox"
                className="h-4 w-4 text-green-600 border-slate-300 rounded"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <label htmlFor="remember" className="text-sm text-slate-600">Keep me signed in</label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-green-600 text-white py-2 font-semibold hover:bg-green-700 transition disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            New to FreshCart?{' '}
            <Link href="/register" className="text-green-600 font-semibold hover:text-green-700">
              Create an account
            </Link>
          </p>

          <div className="flex justify-between items-center text-xs text-slate-500 mt-6">
            <span>SSL Secured</span>
            <span>50K+ Users</span>
            <span>4.9 Rating</span>
          </div>
        </div>
      </div>
    </div>
  );
}
