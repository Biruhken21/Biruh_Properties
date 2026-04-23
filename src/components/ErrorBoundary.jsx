import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#fcfcf9] flex items-center justify-center p-6 text-center">
          <div className="max-w-2xl">
            <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse">
              <span className="text-4xl text-accent">⚠️</span>
            </div>
            <h1 className="text-4xl font-black text-neutral-900 mb-4 tracking-tighter uppercase">Something went wrong</h1>
            <p className="text-neutral-500 mb-10 font-medium">
              The application encountered a temporary error. We have been notified and it will be fixed shortly.
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="px-8 py-4 bg-black text-white font-black uppercase text-xs tracking-widest rounded-2xl hover:bg-neutral-800 transition-all shadow-xl"
            >
              Refresh Platform
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
