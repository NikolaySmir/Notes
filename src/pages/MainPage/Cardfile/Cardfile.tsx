import React from "react";
import { Card, Row, Col, Spin } from "antd";
import InfiniteScroll from "react-infinite-scroll-component";

interface RecordType {
	id: string;
	title: string;
	content: string;
}

interface CardFileProps {
	loadedRecords: RecordType[];
	selectedRecord?: RecordType | null;
	onCardClick: (record: RecordType) => void;
	hasMore: boolean;
	fetchMoreData: () => void;
}

const CardFile: React.FC<CardFileProps> = ({
	loadedRecords,
	selectedRecord,
	onCardClick,
	hasMore,
	fetchMoreData,
}) => {
	const newRecord: RecordType = {
		id: "new",
		title: "Новая запись",
		content: "Описание...",
	};

	return (
		<InfiniteScroll
			dataLength={loadedRecords.length}
			next={fetchMoreData}
			hasMore={hasMore}
			loader={
				<Spin
					style={{
						display: "flex",
						justifyContent: "center",
						alignItems: "center",
						margin: "10px",
					}}
				></Spin>
			}
			height={window.innerHeight}
			style={{ padding: "10px", height: "95vh" }}
		>
			<Row gutter={[16, 16]}>
				<Col span={24} key={newRecord.id}>
					<Card
						size="small"
						hoverable
						onClick={() => onCardClick(newRecord)}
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
							userSelect: "none",
						}}
					>
						<Card.Meta title={newRecord.title} description="" />
					</Card>
				</Col>
				{loadedRecords.map((note) => (
					<Col span={24} key={note.id}>
						<Card
							size="small"
							hoverable
							onClick={() => onCardClick(note)}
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
								userSelect: "none",
							}}
						>
							<Card.Meta
								title={note.title}
								description={
									note.content.length > 100
										? note.content.slice(0, 100) + "..."
										: note.content
								}
							/>
						</Card>
					</Col>
				))}
			</Row>
		</InfiniteScroll>
	);
};

export default CardFile;
