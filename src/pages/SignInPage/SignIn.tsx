import React from "react";
import { Form, Input, Button } from "antd";
import { useAuth } from "../../shared/context/User/AuthProvider";
import { Link, useLocation, useNavigate } from "react-router-dom";

interface SignInValues {
	email: string;
	password: string;
}

const SignIn: React.FC = () => {
	const auth = useAuth();
	const navigate = useNavigate();
	const location = useLocation();

	const from = (location.state as { from?: string })?.from || "/";

	const onFinish = (values: SignInValues) => {
		const { email, password } = values;
		auth.signin({ email, password }, () => {
			navigate(from, { replace: true });
		});
	};

	const onFinishFailed = (errorInfo: any) => {
		console.log("Failed:", errorInfo);
	};

	const inputStyle: React.CSSProperties = { fontSize: "24px" };
	const labelStyle: React.CSSProperties = {
		fontSize: "24px",
		color: "#222",
		fontFamily: "Roboto, Arial, sans-serif",
		userSelect: "none",
	};

	return (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				position: "absolute",
				top: "50%",
				left: "50%",
				transform: "translate(-50%, -50%)",
				width: "100%",
			}}
		>
			<span
				style={{
					fontSize: "32px",
					marginBottom: 20,
					fontFamily: "Roboto, Arial, sans-serif",
					userSelect: "none",
				}}
			>
				Авторизация
			</span>
			<Form
				name="signin"
				layout="vertical"
				onFinish={onFinish}
				onFinishFailed={onFinishFailed}
				autoComplete="off"
				initialValues={{
					email: "",
					password: "",
				}}
			>
				<Form.Item
					label={<span style={labelStyle}>Email:</span>}
					name="email"
					rules={[
						{
							required: true,
							message: "Пожалуйста, введите email",
						},
						{ type: "email", message: "Некорректный email" },
					]}
					style={{ marginBottom: 24, userSelect: "none" }}
				>
					<Input
						placeholder="Введите email"
						autoComplete="email"
						size="large"
						style={inputStyle}
					/>
				</Form.Item>
				<Form.Item
					label={<span style={labelStyle}>Пароль:</span>}
					name="password"
					rules={[
						{
							required: true,
							message: "Пожалуйста, введите пароль",
						},
						{
							min: 8,
							message: "Пароль должен быть не менее 8 символов",
						},
					]}
					style={{ marginBottom: 32, userSelect: "none" }}
				>
					<Input.Password
						placeholder="Введите пароль"
						autoComplete="current-password"
						size="large"
						style={inputStyle}
					/>
				</Form.Item>
				<Form.Item style={{ textAlign: "center" }}>
					<Button
						style={{
							width: "15em",
							height: "3em",
						}}
						type="primary"
						htmlType="submit"
					>
						<span style={{ fontSize: "18px" }}>Авторизоваться</span>
					</Button>
				</Form.Item>
			</Form>
			<Link to="/register" style={{ textDecoration: "none" }}>
				<span
					style={{
						fontSize: "18px",
						color: "#4481f1",
						fontFamily: "Roboto, Arial, sans-serif",
						userSelect: "none",
					}}
				>
					Зарегистрироваться
				</span>
			</Link>
		</div>
	);
};

export default SignIn;
