import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error boundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAFBFC] text-[#263442] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#263442]/12 rounded-2xl p-8 text-center space-y-4">
            <h1 className="font-[Manrope] text-2xl font-bold text-[#142B45]">
              Something went wrong
            </h1>
            <p className="text-sm text-[#263442]/80 leading-relaxed">
              We encountered an unexpected page issue. Please reload the page or contact our
              Janakpuri clinic desk at +91 88834 39111.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#142B45] rounded-lg hover:bg-[#1d3b5c] transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
