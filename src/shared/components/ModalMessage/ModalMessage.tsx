import React, { useEffect } from "react";

interface AutoHideMessageProps {
	message: string;
	duration?: number;
	onClear?: () => void;
}

const AutoHideMessage: React.FC<AutoHideMessageProps> = ({
	message,
	duration = 3000,
	onClear,
}) => {
	useEffect(() => {
		let timer: NodeJS.Timeout;
		if (message) {
			timer = setTimeout(() => {
				if (onClear) onClear();
			}, duration);
		}
		return () => clearTimeout(timer);
	}, [message, duration, onClear]);

	if (!message) return null;

	const style: React.CSSProperties = {
		color: "#222",
		fontSize: "1.2rem",
		fontFamily: "Roboto, Arial, sans-serif",
		position: "fixed",
		top: "4em",
		right: "1em",
		maxWidth: "20em",
		maxHeight: "10em",
		padding: "12px 24px",
		margin: "0 auto",
		backgroundColor: "#ffffff",
		borderRadius: "20px",
		boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
		border: "1px solid #ccc",
		zIndex: 9999,
		transition: "opacity 0.3s ease, transform 0.3s ease",
		transform: "translateY(0)",
		userSelect: "none",
	};

	return <div style={style}>{message}</div>;
};

export default AutoHideMessage;
