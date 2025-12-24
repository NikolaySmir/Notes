import React, { useState, useEffect } from "react";
import { Layout, Modal, Form } from "antd";
import CardFile from "./Cardfile/Cardfile";
import Workspace from "./Workspace/Workspace";
import { useAuth, useNotes } from "../../shared/context/index";
import SearchBox from "../../shared/components/SearchBox/SearchBox";

const { Sider, Content } = Layout;

interface RecordType {
	id: string;
	title: string;
	content: string;
}

function Main() {
	const { notes, addNote, updateNote, deleteNote, getNotesByUser } =
		useNotes();
	const userId = useAuth().user?.id;

	const newRecord: RecordType = {
		id: "new",
		title: "Новая запись",
		content: "Описание...",
	};

	const [selectedRecord, setSelectedRecord] = useState<RecordType | null>(
		null
	);

	const [nextId, setNextId] = useState(20);
	const [userNotes, setUserNotes] = useState<RecordType[]>([]);
	const [loadedRecords, setLoadedRecords] = useState<RecordType[]>(() =>
		userNotes.slice(0, nextId)
	);
	const [hasMore, setHasMore] = useState(
		loadedRecords.length < userNotes.length
	);
	const [hasChanges, setHasChanges] = useState(false);
	const [filter, setFilter] = useState<string>("");
	const [form] = Form.useForm();

	const handleCardClick = (record: RecordType) => {
		setSelectedRecord(record);
		setHasChanges(false);
	};

	useEffect(() => {
		if (userId) {
			setUserNotes(getNotesByUser(userId, ""));
		}
	}, [userId]);

	useEffect(() => {
		if (notes.length > 0 && userId) {
			const filteredNotes = getNotesByUser(userId, filter);
			setUserNotes(filteredNotes);
		}
	}, [notes, userId, filter]);

	useEffect(() => {
		const newLoadedRecords = userNotes.slice(0, nextId);
		setLoadedRecords(newLoadedRecords);
	}, [userNotes, nextId]);

	useEffect(() => {
		setSelectedRecord(newRecord);
		form.setFieldsValue({
			title: newRecord.title,
			content: newRecord.content,
		});
		setHasChanges(false);
	}, []);

	useEffect(() => {
		if (selectedRecord) {
			form.setFieldsValue({
				title: selectedRecord.title,
				content: selectedRecord.content,
			});
		} else {
			form.resetFields();
		}
	}, [selectedRecord, form]);

	useEffect(() => {
		const newLoadedRecords = userNotes.slice(0, nextId);
		if (
			JSON.stringify(newLoadedRecords) !== JSON.stringify(loadedRecords)
		) {
			setLoadedRecords(newLoadedRecords);
		}
	}, [userNotes]);

	const fetchMoreData = () => {
		console.log(loadedRecords);
		console.log(userNotes);
		if (loadedRecords.length >= userNotes.length) {
			setHasMore(false);
			return;
		}
		setTimeout(() => {
			const more = userNotes.slice(
				loadedRecords.length,
				loadedRecords.length + 20
			);
			setLoadedRecords((prev) => [...prev, ...more]);
			setNextId((prev) => prev + 20);
		}, 500);
	};

	const handleSave = () => {
		form.validateFields().then((values) => {
			if (selectedRecord) {
				if (selectedRecord.id === "new") {
					addNote(values.title, values.content, userId ?? "").then(
						(id) =>
							setSelectedRecord({
								id: id ?? "",
								title: values.title,
								content: values.content,
							})
					);
				} else {
					updateNote(selectedRecord.id, values.title, values.content);
				}
				setSelectedRecord((prev) =>
					prev ? { ...prev, ...values } : null
				);
				setHasChanges(false);
			}
		});
	};

	const handleDelete = () => {
		if (!selectedRecord || selectedRecord.id === "new") return;
		Modal.confirm({
			title: "Вы уверены, что хотите удалить запись?",
			content: `"${selectedRecord.title}" будет удалена навсегда`,
			okText: "Да",
			okType: "danger",
			cancelText: "Отмена",
			onOk: () => {
				deleteNote(selectedRecord.id);
				setSelectedRecord(newRecord);
			},
		});
	};

	const handleFormChange = () => {
		setHasChanges(true);
	};
	const handleSearch = (value: string) => {
		setFilter(value);
	};

	return (
		<Layout style={{ height: "100vh" }}>
			<div>
				<SearchBox onSearch={handleSearch} />
				<Sider width={"40em"} style={{ background: "#fff" }}>
					<CardFile
						loadedRecords={loadedRecords}
						selectedRecord={selectedRecord}
						onCardClick={handleCardClick}
						hasMore={hasMore}
						fetchMoreData={fetchMoreData}
					/>
				</Sider>
			</div>
			<Layout>
				<Content style={{ padding: "16px" }}>
					<Workspace
						selectedRecord={selectedRecord}
						form={form}
						onFormChange={handleFormChange}
						onSave={handleSave}
						onDelete={handleDelete}
						hasChanges={hasChanges}
					/>
				</Content>
			</Layout>
		</Layout>
	);
}

export default Main;
