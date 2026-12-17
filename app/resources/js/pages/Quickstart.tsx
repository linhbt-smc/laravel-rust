interface Props {
  laravelVersion: string;
}

const styles = `
.kz-quickstart{min-height:100vh;background:#fff;color:#251C53;font:16px/1.55 "Be Vietnam Pro",system-ui,sans-serif}
.kz-quickstart article{max-width:680px;margin:auto;padding:clamp(24px,6vw,64px) 20px}
.kz-quickstart a{color:inherit;text-decoration:underline #F05922 2px;text-underline-offset:4px}
.kz-quickstart h1{font-size:clamp(32px,5vw,44px);font-weight:700;margin:24px 0 0}
.kz-quickstart ol{list-style:decimal;padding-left:24px;margin-top:24px}
.kz-quickstart li{padding:12px 0 12px 6px;border-top:1px solid #efedf8}
.kz-quickstart li::marker{color:#F05922;font-weight:700}
.kz-quickstart code{display:block;margin-top:6px;padding:8px 12px;background:#efedf8;font:14px/1.5 "JetBrains Mono",monospace}
`;

const steps = [
  ["Khởi động các dịch vụ Docker từ thư mục gốc của dự án.", "docker compose up"],
  ["Trong thư mục app/, cài các gói JavaScript.", "npm install"],
  ["Chạy Vite để cập nhật giao diện khi bạn sửa mã.", "npm run dev"],
  ["Mở terminal khác trong app/ và chạy máy chủ Rust.", "cargo run"],
];

export default function Quickstart({ laravelVersion }: Props) {
  return (
    <main className="kz-quickstart" lang="vi">
      <style>{styles}</style>
      <article>
        <a href="/docs">← Quay lại tài liệu</a>
        <h1>Quickstart</h1>
        <p>Laravel for Rust v{laravelVersion}</p>
        <ol>
          {steps.map(([description, command]) => (
            <li key={command}>
              {description}
              <code>{command}</code>
            </li>
          ))}
        </ol>
        <p>
          Với cấu hình Docker mặc định, bước 1 tự khởi động Vite và máy chủ Rust.
          Khi các dịch vụ đã sẵn sàng, mở <a href="http://localhost:8000">localhost:8000</a>.
          Chỉ làm các bước 2–4 khi chạy ứng dụng thủ công và đã dừng các tiến trình dùng cùng cổng.
        </p>
      </article>
    </main>
  );
}
