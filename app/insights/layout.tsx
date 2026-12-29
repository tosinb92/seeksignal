import "./insights.css";
export default function InsightsLayout({children}: {children: React.ReactNode}) {
  return <div className="site ss-insights"><header className="topbar shell"><a className="brand" href="/"><span className="brandMark">S</span>SeekSignal</a><a className="navCta" href="/#scan">Free diagnostic →</a></header><main className="shell ss-guide-main">{children}</main><footer className="shell ss-guide-footer"><a href="/">SeekSignal home</a><a href="/insights">Buyer guides</a><a href="/privacy">Privacy</a></footer></div>;
}
