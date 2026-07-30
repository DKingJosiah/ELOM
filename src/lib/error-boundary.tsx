import { Component, type ReactNode } from 'react'

type State = { error: Error | null }

export class ErrorBoundary extends Component<
  { children: ReactNode; fallback?: ReactNode },
  State
> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        this.props.fallback ?? (
          <div className="flex min-h-[50dvh] items-center justify-center p-8">
            <div className="max-w-md text-center">
              <h2 className="display text-2xl text-text">Something went wrong</h2>
              <p className="mt-3 text-sm text-text-secondary">
                Please try refreshing the page. If the problem persists,{' '}
                <a href="tel:+14697343221" className="text-accent underline">
                  contact us
                </a>
                .
              </p>
            </div>
          </div>
        )
      )
    }
    return this.props.children
  }
}
