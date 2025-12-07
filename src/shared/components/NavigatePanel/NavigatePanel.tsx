import React from "react";
import styled from "styled-components";
import { Button } from "antd";
import { useAuth } from "../../context/User/AuthProvider";
import { Link, useNavigate } from "react-router-dom";

interface NavigatePanelProps {
	className?: string;
}

interface User {
	email: string;
}

interface AuthContextType {
	user: User | null;
	signout: (callback: () => void) => void;
}

const NavigatePanelContainer: React.FC<NavigatePanelProps> = ({
	className,
}) => {
	const auth = useAuth() as AuthContextType;
	const navigate = useNavigate();

	const handleSignout = () => {
		auth.signout(() => {
			navigate("/");
		});
	};

	return (
		<header className={className}>
			<div className="left-area">
				<Link to="/" style={{ textDecoration: "none" }}>
					<h1
						style={{
							fontFamily: "Roboto, Arial, sans-serif",
							fontWeight: "550",
							color: "#1677ff",
							fontSize: "48px",
							letterSpacing: "2px",
							margin: "0 0 0 30px",
							userSelect: "none",
						}}
					>
						Notes
					</h1>
				</Link>
			</div>
			{auth.user !== null ? (
				<div style={{ display: "flex", alignItems: "center" }}>
					<p
						style={{
							color: "#fff",
							margin: "0 10px 0 0",
							fontSize: "24px",
						}}
					>
						{auth.user?.email}
					</p>
					<div className="right-area">
						<Button
							type="primary"
							onClick={handleSignout}
							style={{
								width: "6em",
								height: "3em",
							}}
						>
							<span style={{ fontSize: "18px" }}>Выйти</span>
						</Button>
					</div>
				</div>
			) : (
				<div className="right-area">
					<Link to="/login">
						<Button
							type="primary"
							style={{
								width: "6em",
								height: "3em",
							}}
						>
							<span style={{ fontSize: "18px" }}>Войти</span>
						</Button>
					</Link>
				</div>
			)}
		</header>
	);
};

export const NavigatePanel = styled(NavigatePanelContainer)`
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	background-color: #333;
	display: flex;
	align-items: center;
	justify-content: space-between;
	height: 4em;

	.left-area {
		flex: 1;
	}

	.center-area {
		position: absolute;
		left: 50%;
		transform: translateX(-50%);
		display: flex;
		gap: 15px;
	}

	.right-area {
		flex: 1;
		display: flex;
		justify-content: flex-end;
		padding-right: 20px;
	}
`;
