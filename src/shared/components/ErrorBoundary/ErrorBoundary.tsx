import React, { Component } from "react";
import type { ReactNode } from "react";

interface ErrorBoundaryProps {
	children: ReactNode;
}

interface ErrorBoundaryState {
	hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
	constructor(props: ErrorBoundaryProps) {
		super(props);
		this.state = {
			hasError: false,
		};
	}

	static getDerivedStateFromError(error: any): ErrorBoundaryState {
		return {
			hasError: true,
		};
	}

	componentDidCatch(error: any, errorInfo: any): void {
		console.error(error, errorInfo);
	}

	render() {
		if (this.state.hasError) {
			return (
				<h4 style={{ position: "fixed", top: "40px", margin: "20px" }}>
					Что-то пошло не так...
				</h4>
			);
		}
		return this.props.children;
	}
}

export { ErrorBoundary };
