type User = {
    id: string;
    email: string;
    name: string;
    password: string;
};

const users: User[] = [
    {
        id: '1',
        email: 'test@freshcart.com',
        name: 'Test User',
        password: 'password',
    },
];

export function findUserByEmail(email: string) {
    return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function addUser(user: User) {
    users.push(user);
    return user;
}

export function verifyUser(email: string, password: string) {
    const user = findUserByEmail(email);
    if (!user) return null;
    if (user.password !== password) return null;
    return user;
}
