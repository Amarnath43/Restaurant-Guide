import { Component, type ReactNode } from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('Uncaught error in component tree:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 px-6 text-center">
          <p className="text-lg font-semibold text-gray-900">Something went wrong.</p>
          <p className="text-sm text-gray-500">
            We hit an unexpected error loading this page.
          </p>
          <button
            onClick={() => window.location.assign('/')}
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Back to guide
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}