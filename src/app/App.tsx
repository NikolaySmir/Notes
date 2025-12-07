import React, { lazy, Suspense, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import styled from "styled-components";

import NotFound from "../pages/ErrorPage/Error";
import { AuthProvider, PrivateRoute } from "../shared/context/User";
import { ErrorBoundary, NavigatePanel } from "../shared/components";
import { Spin } from "antd";
import AutoHideMessage from "../shared/components/ModalMessage/ModalMessage";

const AppStyled = styled.div`
	display: flex;
	flex-direction: column;
`;

const MainContent = styled.div`
	display: flex;
	justify-content: center;
	align-items: center;
	height: 100vh;
`;

const Main = lazy(() => import("../pages/MainPage/Main"));
const SignIn = lazy(() => import("../pages/SignInPage/SignIn"));
const SignUp = lazy(() => import("../pages/SignUpPage/SignUp"));
// const DataTable = lazy(() => import("../pages/TablePage/Table"));
// const CardByIdAndType = lazy(() => import("../pages/CardPage/Сard"));

const App: React.FC = () => {
	const [categoriesType, setCategoriesType] = useState<string>("");
	const [msg, setMsg] = useState("");

	const clearMessage = () => {
		setMsg("");
	};

	return (
		<AuthProvider msg={msg} setMsg={setMsg}>
			<AppStyled>
				<Router>
					<NavigatePanel />
					<Suspense fallback={<Spin />}>
						<ErrorBoundary>
							<MainContent>
								<Routes>
									<Route
										path="/"
										element={
											<Suspense
												fallback={<Spin size="large" />}
											>
												<Main />
											</Suspense>
										}
									/>
									<Route
										path="/login"
										element={
											<Suspense
												fallback={<Spin size="large" />}
											>
												<SignIn />
											</Suspense>
										}
									/>
									<Route
										path="/register"
										element={
											<Suspense
												fallback={<Spin size="large" />}
											>
												<SignUp />
											</Suspense>
										}
									/>
									{/* <Route
										path="/:type"
										element={
											<PrivateRoute>
												<Suspense fallback={<Spin />}>
													<DataTable
														setCategoriesType={
															setCategoriesType
														}
													/>
												</Suspense>
											</PrivateRoute>
										}
									/>
									<Route
										path="/:type/:id"
										element={
											<PrivateRoute>
												<Suspense fallback={<Spin />}>
													<CardByIdAndType />
												</Suspense>
											</PrivateRoute>
										}
									/> */}
									<Route
										path="*"
										element={
											<Suspense fallback={<Spin />}>
												<NotFound />
											</Suspense>
										}
									/>
								</Routes>
							</MainContent>
							<AutoHideMessage
								message={msg}
								onClear={clearMessage}
							/>
						</ErrorBoundary>
					</Suspense>
				</Router>
			</AppStyled>
		</AuthProvider>
	);
};

export { App };
