import { Component, type ReactNode } from "react";
import { useLocaleStore } from "../store/useLocaleStore";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      const zh = useLocaleStore.getState().language === "zh";
      return (
        <div className="mx-auto flex min-h-[60vh] max-w-[42rem] flex-col items-start justify-center px-6 py-16 text-ink">
          <p className="eyebrow text-rust">{zh ? "檢視復原" : "View recovery"}</p>
          <h1 className="mt-4 font-serif text-3xl text-ink">
            {zh ? "這個頁面被中斷了。" : "Something interrupted this page."}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {zh
              ? "重新載入以取得最新的頁面套件，或回到首頁。"
              : "Reload to fetch the latest page bundle or return to the homepage."}
          </p>
          <div className="mt-6 flex gap-4">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="border border-ink bg-ink px-4 py-2 font-mono text-xs text-paper transition-colors hover:bg-rust hover:border-rust"
            >
              {zh ? "重新載入頁面" : "Reload page"}
            </button>
            <a
              href="/"
              className="border border-line px-4 py-2 font-mono text-xs text-ink transition-colors hover:border-ink"
            >
              {zh ? "回到首頁" : "Back home"}
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
