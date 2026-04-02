import jwt from 'jsonwebtoken';

export function createToken(payload: object) {
    return jwt.sign(payload, process.env.NEXTAUTH_SECRET || 'insecure_dev_secret', { expiresIn: '1h' });
}

export function decodeToken(token: string) {
    try {
        return jwt.verify(token, process.env.NEXTAUTH_SECRET || 'insecure_dev_secret');
    } catch {
        return null;
    }
}
