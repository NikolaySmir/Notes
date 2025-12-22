import React, { useState, useEffect } from "react";
import { Layout, Modal, Form } from "antd";
import CardFile from "./Cardfile/Cardfile";
import Workspace from "./Workspace/Workspace";
import { useAuth, useNotes } from "../../shared/context/index";

const { Sider, Content } = Layout;

interface RecordType {
	id: string;
	title: string;
	content: string;
}

function Main() {
	const { addNote, updateNote, deleteNote, getNotesByUser } = useNotes();
	const userId = useAuth().user?.id;
	const userNotes = getNotesByUser(userId ?? "");

	const newRecord: RecordType = {
		id: "new",
		title: "Новая запись",
		content: "Описание...",
	};

	const [selectedRecord, setSelectedRecord] = useState<RecordType | null>(
		null
	);
	const [hasMore, setHasMore] = useState(true);
	const [nextId, setNextId] = useState(20);
	const [loadedRecords, setLoadedRecords] = useState<RecordType[]>(() =>
		userNotes.slice(0, nextId)
	);
	const [hasChanges, setHasChanges] = useState(false);
	const [form] = Form.useForm();

	const handleCardClick = (record: RecordType) => {
		setSelectedRecord(record);
		setHasChanges(false);
	};

	useEffect(() => {
		setSelectedRecord(newRecord);
		form.setFieldsValue({
			title: newRecord.title,
			content: newRecord.content,
		});
		setHasChanges(false);
	}, []);

	useEffect(() => {
		const newLoadedRecords = userNotes.slice(0, nextId);
		if (
			JSON.stringify(newLoadedRecords) !== JSON.stringify(loadedRecords)
		) {
			setLoadedRecords(newLoadedRecords);
		}
	}, [userNotes]);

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

	const fetchMoreData = () => {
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

	return (
		<Layout style={{ height: "100vh" }}>
			<Sider width={"40em"} style={{ background: "#fff" }}>
				<CardFile
					loadedRecords={loadedRecords}
					selectedRecord={selectedRecord}
					onCardClick={handleCardClick}
					hasMore={hasMore}
					fetchMoreData={fetchMoreData}
				/>
			</Sider>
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
