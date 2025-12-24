import React, { useState } from "react";
import { Form, Input, Radio, Button } from "antd";
import { db } from "../../shared/db";
import { useAuth } from "../../shared/context";
import { useLocation, useNavigate } from "react-router-dom";

interface SignUpValues {
	nickname: string;
	email: string;
	password: string;
	confirmPassword: string;
}

const SignUp: React.FC = () => {
	const [form] = Form.useForm();
	const auth = useAuth();
	const navigate = useNavigate();
	const location = useLocation();
	const from = (location.state as { from?: string })?.from || "/";

	const handleFinish = (values: {
		name: string;
		email: string;
		password: string;
	}) => {
		auth.signup(values, () => {
			navigate(from, { replace: true });
		});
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
				Регистрация
			</span>
			<Form form={form} layout="vertical" onFinish={handleFinish}>
				<Form.Item
					label={<span style={labelStyle}>Никнейм:</span>}
					name="nickname"
					rules={[
						{ required: true, message: "Пожалуйста, введите ник" },
					]}
				>
					<Input
						size="large"
						placeholder="Введите ваш ник"
						style={inputStyle}
					/>
				</Form.Item>
				<Form.Item
					label={<span style={labelStyle}>Email:</span>}
					name="email"
					rules={[
						{
							required: true,
							message: "Пожалуйста, введите почту",
						},
						{
							type: "email",
							message: "Пожалуйста, введите корректный email",
						},
					]}
				>
					<Input
						type="email"
						size="large"
						placeholder="Введите почту"
						autoComplete="email"
						style={inputStyle}
					/>
				</Form.Item>
				<Form.Item
					label={<span style={labelStyle}>Пароль:</span>}
					name="password"
					rules={[
						{
							min: 8,
							message: "Пароль должен быть не менее 8 символов",
						},
						{
							required: true,
							message: "Пожалуйста, введите пароль",
						},
					]}
				>
					<Input.Password
						size="large"
						placeholder="Введите пароль"
						autoComplete="new-password"
						style={inputStyle}
					/>
				</Form.Item>
				<Form.Item
					label={<span style={labelStyle}>Повторите пароль:</span>}
					name="confirmPassword"
					dependencies={["password"]}
					rules={[
						{
							required: true,
							message: "Пожалуйста, повторите пароль",
						},
						({ getFieldValue }) => ({
							validator(_, value) {
								if (
									!value ||
									getFieldValue("password") === value
								) {
									return Promise.resolve();
								}
								return Promise.reject(
									new Error("Пароли не совпадают")
								);
							},
						}),
					]}
				>
					<Input.Password
						size="large"
						placeholder="Повторите пароль"
						autoComplete="new-password"
						style={inputStyle}
					/>
				</Form.Item>
				<Form.Item style={{ textAlign: "center", marginTop: "20px" }}>
					<Button type="primary" htmlType="submit" size="large">
						Зарегистрироваться
					</Button>
				</Form.Item>
			</Form>
		</div>
	);
};

export default SignUp;
