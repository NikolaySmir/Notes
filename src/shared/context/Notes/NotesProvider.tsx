import React, {
	createContext,
	useContext,
	useState,
	useCallback,
	useEffect,
} from "react";
import { db } from "../../db";
import type { Note } from "../../db";

interface NotesContextType {
	notes: Note[];
	addNote: (
		title: string,
		content: string,
		userId: string
	) => Promise<string | null>;
	updateNote: (
		id: string,
		title: string,
		content: string
	) => Promise<boolean>;
	deleteNote: (id: string) => Promise<boolean>;
	getNotesByUser: (userId: string, filter?: string) => Note[];
}

const NotesContext = createContext<NotesContextType | null>(null);

export const useNotes = (): NotesContextType => {
	const context = useContext(NotesContext);
	if (!context) {
		throw new Error("useNotes must be used within NotesProvider");
	}
	return context;
};

interface NotesProviderProps {
	children: React.ReactNode;
}

export const NotesProvider: React.FC<NotesProviderProps> = ({ children }) => {
	const [notes, setNotes] = useState<Note[]>([]);

	useEffect(() => {
		const loadNotes = async () => {
			const allNotes = await db.notes.toArray();
			setNotes(allNotes);
		};
		loadNotes();
	}, []);

	const addNote = useCallback(
		async (title: string, content: string, userId: string) => {
			const id = await db.addNote(userId, title, content);
			const now = new Date();
			const newNote: Note = {
				id,
				userId,
				title,
				content,
				createdAt: now,
				updatedAt: now,
			};
			setNotes((prev) => [...prev, newNote]);
			return id;
		},
		[]
	);

	const updateNote = useCallback(
		async (id: string, title: string, content: string) => {
			const success = await db.updateNote(id, title, content);
			if (success) {
				setNotes((prev) =>
					prev.map((note) =>
						note.id === id
							? { ...note, title, content, updatedAt: new Date() }
							: note
					)
				);
			}
			return success;
		},
		[]
	);

	const deleteNote = useCallback(async (id: string) => {
		const success = await db.deleteNote(id);
		if (success) {
			setNotes((prev) => prev.filter((note) => note.id !== id));
		}
		return success;
	}, []);

	const getNotesByUser = useCallback(
		(userId: string, filter?: string) => {
			let filteredNotes = notes.filter((note) => note.userId === userId);

			if (filter && filter.trim() !== "") {
				const lowerFilter = filter.toLowerCase();
				filteredNotes = filteredNotes.filter(
					(note) =>
						note.title.toLowerCase().includes(lowerFilter) ||
						note.content.toLowerCase().includes(lowerFilter)
				);
			}
			return filteredNotes
				.slice()
				.sort(
					(a, b) =>
						new Date(b.updatedAt).getTime() -
						new Date(a.updatedAt).getTime()
				);
		},
		[notes]
	);

	const value: NotesContextType = {
		notes,
		addNote,
		updateNote,
		deleteNote,
		getNotesByUser,
	};

	return (
		<NotesContext.Provider value={value}>{children}</NotesContext.Provider>
	);
};
