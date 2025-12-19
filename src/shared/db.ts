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

export interface Note {
	id: string;
	userId: string;
	title: string;
	content: string;
	createdAt: Date;
	updatedAt: Date;
}

export class MyDatabase extends Dexie {
	users: Dexie.Table<User, string>;
	notes: Dexie.Table<Note, string>;

	constructor() {
		super("MyDatabase");
		this.version(1).stores({
			users: "id, email, name, hashedPassword",
			notes: "id, userId, title, createdAt, updatedAt",
		});

		this.users = this.table("users");
		this.notes = this.table("notes");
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

	async addNote(
		userId: string,
		title: string,
		content: string
	): Promise<string> {
		const id = crypto.randomUUID();
		const now = new Date();
		await this.notes.put({
			id,
			userId,
			title,
			content,
			createdAt: now,
			updatedAt: now,
		});
		return id;
	}

	async getNotesByUser(userId: string): Promise<Note[]> {
		return this.notes.where("userId").equals(userId).toArray();
	}

	async updateNote(
		id: string,
		title: string,
		content: string
	): Promise<boolean> {
		const note = await this.notes.get(id);
		if (!note) return false;

		await this.notes.update(id, {
			title,
			content,
			updatedAt: new Date(),
		});
		return true;
	}

	async deleteNote(id: string): Promise<boolean> {
		const note = await this.notes.get(id);
		if (!note) return false;

		await this.notes.delete(id);
		return true;
	}
}

export const db = new MyDatabase();
