import React, {
	createContext,
	useContext,
	useState,
	useCallback,
	useMemo,
} from "react";
import type { ReactNode } from "react";

interface User {
	id: string;
	name: string;
}

interface AuthContextType {
	user: User | null;
	signin: (newUser: User, callback: () => void) => void;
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
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
	const [user, setUser] = useState<User | null>(() => {
		const storedUser = localStorage.getItem("user");
		return storedUser ? JSON.parse(storedUser) : null;
	});

	const signin = useCallback((newUser: User, callback: () => void) => {
		setUser(newUser);
		localStorage.setItem("user", JSON.stringify(newUser));
		callback();
	}, []);

	const signout = useCallback((callback: () => void) => {
		setUser(null);
		localStorage.removeItem("user");
		callback();
	}, []);

	const value = useMemo(
		() => ({ user, signin, signout }),
		[user, signin, signout]
	);

	return (
		<AuthContext.Provider value={value}>{children}</AuthContext.Provider>
	);
};
