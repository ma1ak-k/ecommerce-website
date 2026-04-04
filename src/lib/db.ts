import { ProductType } from '_/api/types';

type CartItem = ProductType & { quantity: number };

type User = {
    id: string;
    email: string;
    name: string;
    password: string;
    cart: CartItem[];
    wishlist: ProductType[];
};

const users: User[] = [
    {
        id: '1',
        email: 'test@freshcart.com',
        name: 'Test User',
        password: 'password',
        cart: [],
        wishlist: [],
    },
];

export function findUserByEmail(email: string) {
    return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function findUserById(id: string) {
    return users.find((u) => u.id === id);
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

export function updateUser(id: string, updates: Partial<Omit<User, 'id'>>) {
    const user = findUserById(id);
    if (!user) return null;
    if (updates.email) user.email = updates.email;
    if (updates.name) user.name = updates.name;
    if (updates.password) user.password = updates.password;
    if (updates.cart) user.cart = updates.cart;
    if (updates.wishlist) user.wishlist = updates.wishlist;
    return user;
}

export function getUserCart(id: string) {
    const user = findUserById(id);
    return user?.cart ?? [];
}

export function getUserWishlist(id: string) {
    const user = findUserById(id);
    return user?.wishlist ?? [];
}
