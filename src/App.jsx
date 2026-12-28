const REPO_URL = 'https://github.com/jeremyxgo/claude-demo-repo'

const SETUP_COMMANDS = `git clone ${REPO_URL}.git
cd claude-demo-repo
npm install
npm run dev`

const FILES = [
  { name: 'index.html', description: '網頁入口，載入 React 應用程式。' },
  { name: 'src/main.jsx', description: '把 App 元件掛載到頁面上。' },
  { name: 'src/App.jsx', description: '你正在看的這個頁面的內容。' },
  { name: 'src/index.css', description: '頁面樣式，包含深色模式與手機版面。' },
  { name: 'README.md', description: '專案說明文件。' },
]

function Section({ id, title, children }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {children}
    </section>
  )
}

export default function App() {
  return (
    <>
      <main>
        <header className="hero">
          <h1>claude-demo-repo</h1>
          <p>一個用來示範與試驗 Claude 的公開專案。目前剛起步，內容會陸續加入。</p>
          <a className="button" href={REPO_URL}>在 GitHub 上查看</a>
        </header>

        <Section id="start" title="開始使用">
          <div>
            <p>需要先安裝 Node.js（20.19 以上的 20.x，或 22.12 以上）。把專案複製到本機、安裝套件，再啟動開發伺服器。</p>
            <pre tabIndex={0}><code>{SETUP_COMMANDS}</code></pre>
          </div>
        </Section>

        <Section id="files" title="專案內容">
          <dl>
            {FILES.map(({ name, description }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </Section>
      </main>

      <footer>
        <p>有問題或建議，歡迎到 <a href={`${REPO_URL}/issues`}>GitHub Issues</a> 提出。</p>
      </footer>
    </>
  )
}
