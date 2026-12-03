interface Props {
  laravelVersion: string;
  number: string;
}

const styles = `
.kz-docs{color-scheme:light dark;--bg:light-dark(#ffffff,#14102b);--ink:light-dark(#251C53,#ECEAF6);--sub:light-dark(#4A3F8C,#B8B3D6);--muted:light-dark(#5b5570,#a39fbd);--fill:light-dark(#efedf8,#211a45);--fill2:light-dark(#ffffff,#1a1438);--line:light-dark(#CBCBCB,#3a3363);--zone:light-dark(#B8B3D6,#4A3F8C);--acc:#F05922;--acc2:#FFAA80;
  min-height:100vh;background:var(--bg);color:var(--ink);font:16px/1.55 "Be Vietnam Pro",system-ui,sans-serif;overflow-x:clip}
.kz-docs *{box-sizing:border-box;min-width:0}
.kz-docs .band{padding-block:clamp(24px,3.5vw,48px);padding-left:max(5vw,16px,env(safe-area-inset-left,0px));padding-right:max(5vw,16px,env(safe-area-inset-right,0px))}
.kz-docs .wrap{max-width:1240px;margin:0 auto}
.kz-docs h1{font-size:clamp(30px,4vw,44px);line-height:1.08;letter-spacing:-.02em;margin:0 0 10px;font-weight:700}
.kz-docs h2{font-size:22px;line-height:1.2;margin:0 0 14px;letter-spacing:-.01em;font-weight:700}
.kz-docs .lead{color:var(--sub);max-width:70ch;margin:0}
.kz-docs code,.kz-docs .mono{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:.88em}
.kz-docs .scroll{overflow-x:auto;margin-top:22px;border-top:3px solid var(--ink)}
.kz-docs .dia{display:block;width:100%;min-width:900px;height:auto}
.kz-docs .dia text{font-family:"Be Vietnam Pro",system-ui,sans-serif;fill:var(--ink)}
.kz-docs .dia .m{font-family:"JetBrains Mono",ui-monospace,monospace}
.kz-docs .dia .t{font-size:17px;font-weight:700}
.kz-docs .dia .s{font-size:13px;fill:var(--muted)}
.kz-docs .dia .p{font-size:14px;font-weight:600}
.kz-docs .dia .lab{font-size:13px;font-weight:600;paint-order:stroke;stroke:var(--bg);stroke-width:4px}
.kz-docs .cols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:clamp(24px,4vw,56px)}
.kz-docs ol{margin:0;padding:0;list-style:none;counter-reset:s}
.kz-docs ol li{counter-increment:s;display:grid;grid-template-columns:34px minmax(0,1fr);gap:10px;padding:12px 0;border-top:1px solid var(--line)}
.kz-docs ol li::before{content:counter(s);width:26px;height:26px;border-radius:50%;background:var(--acc);color:#fff;font-weight:700;font-size:14px;display:grid;place-items:center;margin-top:1px}
.kz-docs ol b{display:block}
.kz-docs table{width:100%;border-collapse:collapse;font-size:14.5px;margin-bottom:26px}
.kz-docs th{background:#251C53;color:#fff;text-align:left;font-weight:600;padding:8px 10px}
.kz-docs td{padding:8px 10px;border-bottom:1px solid var(--line);vertical-align:top}
.kz-docs td:first-child{white-space:nowrap}
.kz-docs .key{display:flex;flex-wrap:wrap;gap:8px 22px;margin-top:12px;font-size:14px;color:var(--sub)}
.kz-docs .key span{display:inline-flex;align-items:center;gap:8px}
.kz-docs .key i{display:inline-block;width:28px;height:0;border-top:2.5px solid var(--acc)}
.kz-docs .key i.d{border-top-style:dashed}
.kz-docs .key i.g{border-top-color:var(--sub)}
.kz-docs .note{font-size:14px;color:var(--muted);margin-top:4px}
.kz-docs footer{font-size:12px;color:var(--muted);text-align:center}
@media(max-width:820px){.kz-docs .cols{grid-template-columns:minmax(0,1fr)}}
@media(max-width:600px){.kz-docs table{font-size:13px}.kz-docs th,.kz-docs td{padding:6px 5px}.kz-docs td:first-child{white-space:normal}}
`;

const ports = [
  ["8000", "nginx:80", <>Mở app trên trình duyệt</>],
  ["5173", "app:5173", <>Vite dev server + HMR</>],
  [
    "3307",
    "mysql:3306",
    <>
      Navicat (<code>laravel</code> / <code>secret</code>)
    </>,
  ],
] as const;

const volumes = [
  ["./app", "app:/app", <>Mã nguồn, sửa trên Windows</>],
  [
    "./docker/nginx/default.conf",
    "nginx:/etc/nginx/conf.d/",
    <>Cấu hình proxy</>,
  ],
  ["cargo-registry", "/usr/local/cargo/registry", <>Cache crate tải về</>],
  [
    "cargo-build",
    "/usr/local/cargo/build",
    <>
      <code>build-dir</code> trong <code>.cargo/config.toml</code>
    </>,
  ],
  [
    "cargo-target",
    "/cargo-target",
    <>
      <code>CARGO_TARGET_DIR</code>, build nhanh hơn bind mount
    </>,
  ],
  [
    "mysql-data",
    "/var/lib/mysql",
    <>
      Mất khi chạy <code>down -v</code>
    </>,
  ],
] as const;

const configs = [
  [
    "app/Cargo.toml",
    <>
      feature <code>database-mysql</code>
    </>,
  ],
  [
    "app/.env",
    <>
      <code>DB_CONNECTION=mysql</code>, <code>DATABASE_URL</code>,{" "}
      <code>SERVER_HOST=0.0.0.0</code>
    </>,
  ],
  ["app/vite.config.ts", <>host, origin, CORS, polling đọc từ env</>],
  [
    "app/src/app.rs",
    <>
      <code>trust_proxies(["172.16.0.0/12"])</code>
    </>,
  ],
] as const;

export default function Docs({ laravelVersion, number }: Props) {
  return (
    <div className="kz-docs">
      <title>Laravel Rust Dev</title>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
      />
      <style>{styles}</style>

      <div className="band">
        <div className="wrap">
          <h1>Sơ đồ triển khai dev: Laravel for Rust trên Docker</h1>
          <h2>Laravel for Rust v{number}</h2>
          <p className="lead">
            3 container trong mạng <code>network-laravel-rust</code>. Nginx nhận
            request ở cổng 8000 rồi chuyển vào app. App chạy{" "}
            <code>laravel dev</code>: server Rust, queue worker và Vite. Dữ liệu
            nằm trong MySQL 8.0.
          </p>

          <div className="scroll">
            <Diagram />
          </div>
          <div className="key">
            <span>
              <i />
              Request HTTP của trang
            </span>
            <span>
              <i className="d" />
              Asset JS/CSS từ Vite
            </span>
            <span>
              <i className="g" />
              Kết nối DB / mount mã nguồn
            </span>
          </div>
        </div>
      </div>

      <div className="band" style={{ paddingTop: 0 }}>
        <div className="wrap cols">
          <section>
            <h2>Một request đi như thế nào</h2>
            <ol>
              <li>
                <div>
                  <b>
                    Trình duyệt gọi <code>localhost:8000</code>
                  </b>
                  Nginx nhận ở cổng 80 và proxy sang <code>app:8000</code>. IP
                  của app được resolve lại mỗi 10 giây, nên app restart không
                  gây 502 kéo dài.
                </div>
              </li>
              <li>
                <div>
                  <b>Server Rust xử lý và render Inertia</b>Handler trong{" "}
                  <code>src/</code> đọc/ghi MySQL qua{" "}
                  <code>DATABASE_URL=mysql://…@mysql:3306/laravel_rust</code>.
                </div>
              </li>
              <li>
                <div>
                  <b>
                    HTML trả về trỏ asset sang <code>localhost:5173</code>
                  </b>
                  Trình duyệt lấy React/Tailwind thẳng từ Vite (CORS cho mọi
                  cổng localhost) và giữ kết nối HMR.
                </div>
              </li>
              <li>
                <div>
                  <b>Sửa code là thấy ngay</b>Sửa <code>resources/</code> thì
                  Vite cập nhật tại chỗ. Sửa <code>src/</code>,{" "}
                  <code>Cargo.toml</code> hoặc <code>.env</code> thì nodemon
                  build lại server và trang tự tải lại.
                </div>
              </li>
            </ol>
            <h2 style={{ marginTop: 28 }}>Thứ tự khởi động</h2>
            <ol>
              <li>
                <div>
                  <b>mysql</b>Chờ healthcheck <code>mysqladmin ping</code> báo
                  OK.
                </div>
              </li>
              <li>
                <div>
                  <b>app · entrypoint</b>
                  <code>npm ci</code> nếu chưa có <code>node_modules</code>, rồi{" "}
                  <code>migrate --force</code>, rồi <code>laravel dev</code>.
                </div>
              </li>
              <li>
                <div>
                  <b>nginx</b>Khởi động sau app. Lần build đầu, nginx hiện trang
                  chờ tự tải lại sau 3 giây.
                </div>
              </li>
            </ol>
          </section>

          <section>
            <h2>Cổng</h2>
            <div className="scroll" style={{ border: 0, margin: 0 }}>
              <table>
                <thead>
                  <tr>
                    <th>Host</th>
                    <th>Container</th>
                    <th>Dùng cho</th>
                  </tr>
                </thead>
                <tbody>
                  {ports.map(([host, target, note]) => (
                    <tr key={host}>
                      <td className="mono">{host}</td>
                      <td className="mono">{target}</td>
                      <td>{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2>Mount và volume</h2>
            <div className="scroll" style={{ border: 0, margin: 0 }}>
              <table>
                <thead>
                  <tr>
                    <th>Nguồn</th>
                    <th>Đích</th>
                    <th>Ghi chú</th>
                  </tr>
                </thead>
                <tbody>
                  {volumes.map(([source, target, note]) => (
                    <tr key={source}>
                      <td className="mono">{source}</td>
                      <td className="mono">{target}</td>
                      <td>{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2>Cấu hình chính</h2>
            <table>
              <thead>
                <tr>
                  <th>File</th>
                  <th>Giá trị</th>
                </tr>
              </thead>
              <tbody>
                {configs.map(([file, value]) => (
                  <tr key={file}>
                    <td className="mono">{file}</td>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="note">
              <code>app/.env</code> được ưu tiên hơn biến môi trường container.
              Đổi <code>DB_*</code> ở <code>.env</code> gốc thì sửa{" "}
              <code>DATABASE_URL</code> cho khớp.
            </p>
          </section>
        </div>
      </div>

      <footer className="band" style={{ paddingTop: 0 }}>
        <i className="note">Laravel for Rust v{laravelVersion} · </i>
        <a
          href={welcome}
          className="font-medium text-zinc-450 underline decoration-zinc-500/30 underline-offset-4 transition hover:decoration-zinc-500 text-[11px]"
        >
          Come back to Welcome page
        </a>
      </footer>
    </div>
  );
}

const welcome = "/";

function Diagram() {
  const box = { fill: "var(--fill2)", stroke: "var(--ink)", strokeWidth: 1.5 };
  const inner = { fill: "var(--fill)", stroke: "var(--zone)" };
  const orange = { fill: "none", stroke: "#F05922", strokeWidth: 2.5 };
  const grey = { fill: "none", stroke: "var(--sub)", strokeWidth: 2.5 };

  return (
    <svg
      className="dia"
      viewBox="0 0 1120 660"
      role="img"
      aria-label="Sơ đồ: trình duyệt, VS Code và Navicat trên máy host kết nối tới nginx, app và mysql trong Docker"
    >
      <defs>
        <marker
          id="ao"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0L10 5L0 10z" fill="#F05922" />
        </marker>
        <marker
          id="ag"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0L10 5L0 10z" style={{ fill: "var(--sub)" }} />
        </marker>
      </defs>

      {/* zones */}
      <rect
        x="16"
        y="40"
        width="244"
        height="560"
        rx="10"
        style={{
          fill: "none",
          stroke: "var(--zone)",
          strokeWidth: 1.5,
          strokeDasharray: "6 5",
        }}
      />
      <text x="32" y="68" className="p" style={{ fill: "var(--sub)" }}>
        Máy host · Windows 11
      </text>
      <rect
        x="300"
        y="40"
        width="804"
        height="600"
        rx="10"
        style={{ fill: "var(--fill)", stroke: "var(--zone)", strokeWidth: 1.5 }}
      />
      <text x="320" y="68" className="p" style={{ fill: "var(--sub)" }}>
        Docker Desktop · network-laravel-rust
      </text>

      {/* host */}
      <rect x="40" y="96" width="196" height="120" rx="8" style={box} />
      <text x="56" y="126" className="t">
        Trình duyệt
      </text>
      <text x="56" y="150" className="s m">
        localhost:8000
      </text>
      <text x="56" y="170" className="s m">
        localhost:5173
      </text>

      <rect x="40" y="290" width="196" height="96" rx="8" style={box} />
      <text x="56" y="320" className="t">
        VS Code
      </text>
      <text x="56" y="344" className="s">
        sửa code trong <tspan className="m">./app</tspan>
      </text>

      <rect x="40" y="470" width="196" height="96" rx="8" style={box} />
      <text x="56" y="500" className="t">
        Navicat
      </text>
      <text x="56" y="524" className="s m">
        127.0.0.1:3307
      </text>

      {/* nginx */}
      <rect x="336" y="150" width="200" height="140" rx="8" style={box} />
      <text x="352" y="180" className="t">
        nginx
      </text>
      <text x="352" y="204" className="s m">
        nginx:1.27-alpine
      </text>
      <text x="352" y="226" className="s">
        reverse proxy, cổng 80
      </text>
      <text x="352" y="248" className="s">
        resolver 127.0.0.11
      </text>

      {/* app */}
      <rect
        x="600"
        y="80"
        width="480"
        height="330"
        rx="8"
        style={{ ...box, strokeWidth: 2 }}
      />
      <text x="620" y="110" className="t">
        app{" "}
        <tspan className="s m" dx="6">
          laravel-rust/app:dev
        </tspan>
      </text>
      <text x="620" y="132" className="s">
        Rust 1.100 · Node 26 · laravel CLI · lệnh{" "}
        <tspan className="m">laravel dev</tspan>
      </text>
      <rect x="624" y="150" width="432" height="64" rx="6" style={inner} />
      <text x="640" y="176" className="p">
        vite{" "}
        <tspan className="s m" dx="4">
          Vite+ · :5173
        </tspan>
      </text>
      <text x="640" y="198" className="s">
        HMR cho resources/ (React, Tailwind)
      </text>
      <rect
        x="624"
        y="226"
        width="432"
        height="64"
        rx="6"
        style={{ fill: "var(--fill)", stroke: "#F05922", strokeWidth: 1.5 }}
      />
      <text x="640" y="252" className="p">
        server{" "}
        <tspan className="s m" dx="4">
          cargo run · :8000
        </tspan>
      </text>
      <text x="640" y="274" className="s">
        nodemon build lại khi sửa src/, Cargo.toml, .env
      </text>
      <rect x="624" y="302" width="432" height="64" rx="6" style={inner} />
      <text x="640" y="328" className="p">
        queue{" "}
        <tspan className="s m" dx="4">
          cargo run -- queue:work
        </tspan>
      </text>
      <text x="640" y="350" className="s">
        xử lý job từ bảng jobs (database)
      </text>
      <text x="620" y="396" className="s">
        volume:{" "}
        <tspan className="m">cargo-registry · cargo-build · cargo-target</tspan>
      </text>

      {/* mysql */}
      <rect x="600" y="470" width="480" height="100" rx="8" style={box} />
      <text x="620" y="500" className="t">
        mysql{" "}
        <tspan className="s m" dx="6">
          mysql:8.0 · :3306
        </tspan>
      </text>
      <text x="620" y="524" className="s">
        DB <tspan className="m">laravel_rust</tspan> · utf8mb4 · healthcheck
      </text>
      <text x="620" y="548" className="s">
        volume: <tspan className="m">mysql-data</tspan>
      </text>

      {/* arrows */}
      <path d="M236 186H330" style={orange} markerEnd="url(#ao)" />
      <text x="283" y="178" className="lab m" textAnchor="middle">
        :8000
      </text>

      <path d="M536 258H618" style={orange} markerEnd="url(#ao)" />
      <text x="568" y="249" className="lab m" textAnchor="middle">
        app:8000
      </text>

      <path
        d="M236 116H566V182H618"
        style={{ ...orange, strokeWidth: 2, strokeDasharray: "7 5" }}
        markerEnd="url(#ao)"
      />
      <text x="400" y="108" className="lab m" textAnchor="middle">
        :5173 · JS + HMR
      </text>

      <path
        d="M236 352H594"
        style={{ ...grey, strokeWidth: 2, strokeDasharray: "3 4" }}
        markerEnd="url(#ag)"
      />
      <text x="415" y="343" className="lab m" textAnchor="middle">
        ./app → /app (polling)
      </text>

      <path d="M840 410V464" style={grey} markerEnd="url(#ag)" />
      <text x="852" y="442" className="lab m">
        mysql:3306 (server + queue)
      </text>

      <path d="M236 518H594" style={grey} markerEnd="url(#ag)" />
      <text x="415" y="509" className="lab m" textAnchor="middle">
        :3307 → 3306
      </text>

      <text x="320" y="620" className="s">
        Cổng mở ra host: 8000 (nginx), 5173 (vite), 3307 (mysql)
      </text>
    </svg>
  );
}
