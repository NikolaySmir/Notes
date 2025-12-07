import Dexie from "dexie";

async function hashPassword(password: string): Promise<string> {
	const encoder = new TextEncoder();
	const data = encoder.encode(password);
	const hashBuffer = await crypto.subtle.digest("SHA-256", data);
	const hashArray = Array.from(new Uint8Array(hashBuffer));
	const hashHex = hashArray
		.map((b) => b.toString(16).padStart(2, "0"))
		.join("");
	return hashHex;
}

export interface User {
	id: string;
	name: string;
	email: string;
	hashedPassword: string;
}

export class MyDatabase extends Dexie {
	users: Dexie.Table<User, string>;

	constructor() {
		super("MyDatabase");
		this.version(1).stores({
			users: "id, email, name, hashedPassword",
		});
		this.users = this.table("users");
	}

	async isEmailExists(email: string): Promise<boolean> {
		const user = await this.users.where("email").equals(email).first();
		return !!user;
	}

	async registerUser(
		name: string,
		email: string,
		password: string
	): Promise<string | null> {
		const exists = await this.isEmailExists(email);
		if (exists) {
			return null;
		}

		const id = crypto.randomUUID();
		const hashedPassword = await hashPassword(password);

		await this.users.put({ id, name, email, hashedPassword });
		return id;
	}

	async authenticateUser(email: string, password: string): Promise<boolean> {
		const user = await this.users.where("email").equals(email).first();
		if (!user) return false;
		const inputHash = await hashPassword(password);
		return inputHash === user.hashedPassword;
	}
}

export const db = new MyDatabase();
