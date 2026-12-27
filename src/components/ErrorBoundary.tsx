import { Component, type ErrorInfo, type ReactNode } from 'react';
import { BUSINESS } from '../lib/constants';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    let readable = 'An unexpected issue occurred while loading this page.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string };
      if (parsed?.error?.toLowerCase().includes('quota')) {
        readable = 'The service has reached its daily database quota. Please try again tomorrow or reach us on WhatsApp.';
      } else if (parsed?.error?.toLowerCase().includes('permission')) {
        readable = 'You do not have permission to view this resource. Please sign in with an authorized account.';
      }
    } catch {
      if (error.message && error.message.length < 220) {
        readable = error.message;
      }
    }
    return { hasError: true, message: readable };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Application error boundary caught:', error, errorInfo);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center px-6 py-16 bg-[#F4F7F6]">
          <div className="max-w-lg w-full bg-white border border-slate-200 rounded-xl p-8 text-center">
            <h1 className="font-display text-2xl font-bold text-[#0B3B2E] mb-3">
              Something went wrong
            </h1>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              {this.state.message}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, message: '' });
                  window.location.href = '/';
                }}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B3B2E] rounded-lg hover:bg-[#146B54] transition-smooth"
              >
                Return to Home
              </button>
              <a
                href={BUSINESS.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 text-sm font-semibold text-[#0B3B2E] bg-[#F59E0B] rounded-lg hover:bg-[#D97706] transition-smooth"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
