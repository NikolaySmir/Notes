import React, { useState, useEffect } from "react";
import { Layout, Card, Button, Modal, Form, Input, Row, Col } from "antd";
import InfiniteScroll from "react-infinite-scroll-component";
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
	const [isEditing, setIsEditing] = useState(false);

	const [form] = Form.useForm();

	const handleCardClick = (record: RecordType) => {
		setSelectedRecord(record);
		form.setFieldsValue({ title: record.title, content: record.content });
		setHasChanges(false);
		setIsEditing(false);
	};

	useEffect(() => {
		setSelectedRecord(newRecord);
		form.setFieldsValue({
			title: newRecord.title,
			content: newRecord.content,
		});
		setHasChanges(false);
		setIsEditing(false);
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
			setHasChanges(false);
			setIsEditing(false);
		}
	}, [selectedRecord]);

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
					addNote(values.title, values.content, userId ?? "");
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
				console.log("Подтверждение удаления");
				deleteNote(selectedRecord.id);
				setSelectedRecord(newRecord);
			},
		});
	};

	const onFormValuesChange = () => {
		setHasChanges(true);
		setIsEditing(true);
	};

	return (
		<Layout style={{ height: "100vh" }}>
			<Sider width={"40em"} style={{ background: "#fff" }}>
				<InfiniteScroll
					dataLength={loadedRecords.length}
					next={fetchMoreData}
					hasMore={hasMore}
					loader={<h4>Загрузка...</h4>}
					height={window.innerHeight}
					style={{ padding: "10px", height: "95vh" }}
				>
					<Row gutter={[16, 16]}>
						<Col span={24} key={newRecord.id}>
							<Card
								size="small"
								hoverable
								onClick={() => handleCardClick(newRecord)}
								style={{
									cursor: "pointer",
									borderColor:
										selectedRecord?.id === newRecord.id
											? "#1677ff"
											: undefined,
									boxShadow:
										selectedRecord?.id === newRecord.id
											? "0 0 10px #1677ff"
											: undefined,
								}}
							>
								<Card.Meta
									title={newRecord.title}
									description={""}
								/>
							</Card>
						</Col>
						{[...loadedRecords].map((note) => (
							<Col span={24} key={note.id}>
								<Card
									size="small"
									hoverable
									onClick={() => handleCardClick(note)}
									style={{
										cursor: "pointer",
										borderColor:
											selectedRecord?.id === note.id
												? "#1677ff"
												: undefined,
										boxShadow:
											selectedRecord?.id === note.id
												? "0 0 10px #1677ff"
												: undefined,
									}}
								>
									<Card.Meta
										title={note.title}
										description={
											note.content.length > 100
												? note.content.slice(0, 100) +
												  "..."
												: note.content
										}
									/>
								</Card>
							</Col>
						))}
					</Row>
				</InfiniteScroll>
			</Sider>
			<Layout>
				<Content style={{ padding: "16px" }}>
					{selectedRecord ? (
						<Card style={{ marginBottom: 16 }}>
							<Form
								form={form}
								layout="vertical"
								onValuesChange={onFormValuesChange}
								initialValues={{
									title: selectedRecord.title,
									content: selectedRecord.content,
								}}
							>
								<Form.Item
									name="title"
									rules={[
										{
											required: true,
											message:
												"Пожалуйста, введите заголовок",
										},
									]}
								>
									<Input />
								</Form.Item>
								<Form.Item
									name="content"
									rules={[
										{
											required: true,
											message:
												"Пожалуйста, введите содержание",
										},
									]}
								>
									<Input.TextArea rows={4} />
								</Form.Item>
							</Form>
						</Card>
					) : (
						<p>Выберите запись из списка</p>
					)}

					<Button
						type="primary"
						onClick={handleSave}
						disabled={!hasChanges}
					>
						Сохранить
					</Button>
					<Button
						danger
						style={{ marginLeft: 8 }}
						onClick={handleDelete}
						disabled={
							!selectedRecord || selectedRecord.id === "new"
						}
					>
						Удалить
					</Button>
				</Content>
			</Layout>
		</Layout>
	);
}

export default Main;
