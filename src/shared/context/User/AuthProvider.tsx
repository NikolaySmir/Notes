import React, {
	createContext,
	useContext,
	useState,
	useCallback,
	useMemo,
} from "react";
import type { ReactNode } from "react";
import { db } from "../../db";

interface User {
	id: string;
	name: string;
	email: string;
}

interface Credentials {
	name?: string;
	email: string;
	password: string;
}

interface AuthContextType {
	user: User | null;
	signup: (
		credentials: Credentials & { name: string },
		callback: () => void
	) => Promise<void>;
	signin: (credentials: Credentials, callback: () => void) => Promise<void>;
	signout: (callback: () => void) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = (): AuthContextType => {
	const context = useContext(AuthContext);
	if (!context) {
		throw new Error("useAuth must be used within an AuthProvider");
	}
	return context;
};

interface AuthProviderProps {
	children: ReactNode;
	msg: string;
	setMsg: React.Dispatch<React.SetStateAction<string>>;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({
	children,
	msg,
	setMsg,
}) => {
	const [user, setUser] = useState<User | null>(() => {
		const storedUser = localStorage.getItem("user");
		return storedUser ? JSON.parse(storedUser) : null;
	});

	const signup = useCallback(
		async (
			values: { name: string; email: string; password: string },
			callback: () => void
		) => {
			const { name, email, password } = values;
			const userId = await db.registerUser(name, email, password);
			if (userId) {
				const user = {
					id: userId,
					name,
					email,
				};
				setUser(user);
				localStorage.setItem("user", JSON.stringify(user));
				callback();
			} else {
				setMsg("Этот email уже зарегистрирован");
			}
		},
		[setUser]
	);

	const signin = useCallback(
		async (credentials: Credentials, callback: () => void) => {
			const { email, password } = credentials;

			const isAuthenticated = await db.authenticateUser(email, password);
			if (isAuthenticated) {
				const user = await db.users
					.where("email")
					.equals(email)
					.first();

				if (user) {
					const userData = {
						id: user.id,
						name: user.name,
						email: user.email,
					};

					setUser(userData);
					localStorage.setItem("user", JSON.stringify(userData));
					callback();
				} else {
					setMsg("Пользователь не найден после авторизации");
				}
			} else {
				setMsg("Неверный email или пароль");
			}
		},
		[setUser]
	);

	const signout = useCallback((callback: () => void) => {
		setUser(null);
		localStorage.removeItem("user");
		callback();
	}, []);

	const value = useMemo(
		() => ({ user, signup, signin, signout }),
		[user, signup, signin, signout]
	);

	return (
		<AuthContext.Provider value={value}>{children}</AuthContext.Provider>
	);
};
