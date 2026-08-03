import { Component, type ReactNode } from 'react';
import styles from './ErrorBoundart.module.css';

type Props = {
  children: ReactNode;
};

type State = {
  hasError: boolean;
};

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className={styles.error__boundary}>
          <h1 className={styles.error__boundary_title}>Something went wrong</h1>
          <button
            className={styles.error__boundary_btn}
            onClick={() => window.location.reload()}
          >
            Reload page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
