import React, { lazy, Suspense, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import styled from "styled-components";

import NotFound from "../pages/ErrorPage/Error";
import { AuthProvider, PrivateRoute } from "../shared/context/User";
import { ErrorBoundary, NavigatePanel } from "../shared/components";
import { Spin } from "antd";

const AppStyled = styled.div`
	display: flex;
	flex-direction: column;
`;

const MainContent = styled.div`
	padding-top: 50px;
	max-height: 94vh;
`;

const Main = lazy(() => import("../pages/MainPage/Main"));
const SignIn = lazy(() => import("../pages/SignInPage/SignIn"));
// const Signup = lazy(() => import("../pages/SignUpPage/Signup"));
// const DataTable = lazy(() => import("../pages/TablePage/Table"));
// const CardByIdAndType = lazy(() => import("../pages/CardPage/Сard"));

const App: React.FC = () => {
	const [categoriesType, setCategoriesType] = useState<string>("");

	return (
		<AuthProvider>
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
											<Suspense fallback={<Spin />}>
												<Main />
											</Suspense>
										}
									/>
									<Route
										path="/login"
										element={
											<Suspense fallback={<Spin />}>
												<SignIn />
											</Suspense>
										}
									/>
									{/* <Route
										path="/register"
										element={
											<Suspense fallback={<Spin />}>
												<Signup />
											</Suspense>
										}
									/> */}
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
						</ErrorBoundary>
					</Suspense>
				</Router>
			</AppStyled>
		</AuthProvider>
	);
};

export { App };
