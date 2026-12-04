import Link from "next/link";

export default function Home() {
  return (
    <div className="shell">
      <header className="topbar">
        <Link className="brand" href="/">Den<span>SC</span></Link>
        <span className="pill">HTML GAME SPACE</span>
      </header>
      <main className="main">
        <div className="eyebrow">YOUR GAME, ONLINE</div>
        <h1>HTML 游戏空间</h1>
        <p className="subtitle">上传你的 HTML 游戏，或直接进入游玩。<br />简单、快速，随时打开。</p>
        <div className="actions">
          <Link className="action" href="/upload">
            <div>
              <div className="action-icon">↑</div>
              <h2>上传</h2>
              <p>管理员验证后上传 HTML 文件，自动替换当前版本。</p>
            </div>
            <span className="arrow">↗</span>
          </Link>
          <Link className="action" href="/play">
            <div>
              <div className="action-icon">▶</div>
              <h2>游玩</h2>
              <p>无需登录或密码，任何访客都可以打开当前游戏。</p>
            </div>
            <span className="arrow">↗</span>
          </Link>
        </div>
      </main>
      <footer className="footer">DenSC · 一个简单的 HTML 游戏空间</footer>
    </div>
  );
}
