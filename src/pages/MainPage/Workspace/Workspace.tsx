import React, { useEffect } from "react";
import { Card, Button, Form, Input } from "antd";

interface RecordType {
	id: string;
	title: string;
	content: string;
}

interface WorkspaceProps {
	selectedRecord: RecordType | null;
	onFormChange: () => void;
	onSave: () => void;
	onDelete: () => void;
	hasChanges: boolean;
	form: any;
}

const Workspace: React.FC<WorkspaceProps> = ({
	selectedRecord,
	onFormChange,
	onSave,
	onDelete,
	hasChanges,
	form,
}) => {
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

	return (
		<div>
			{selectedRecord ? (
				<Card style={{ marginBottom: 16 }}>
					<Form
						form={form}
						layout="vertical"
						onValuesChange={onFormChange}
					>
						<Form.Item
							name="title"
							rules={[
								{
									required: true,
									message: "Пожалуйста, введите заголовок",
								},
							]}
							style={{ userSelect: "none" }}
						>
							<Input />
						</Form.Item>
						<Form.Item
							name="content"
							rules={[
								{
									required: true,
									message: "Пожалуйста, введите содержание",
								},
							]}
							style={{ userSelect: "none" }}
						>
							<Input.TextArea rows={10} />
						</Form.Item>
					</Form>
				</Card>
			) : (
				<p>Выберите запис��ь из списка</p>
			)}

			<Button type="primary" onClick={onSave} disabled={!hasChanges}>
				Сохранить
			</Button>
			<Button
				danger
				style={{ marginLeft: 8 }}
				onClick={onDelete}
				disabled={!selectedRecord || selectedRecord.id === "new"}
			>
				Удалить
			</Button>
		</div>
	);
};

export default Workspace;
