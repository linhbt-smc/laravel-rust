# laravel-rust – Môi trường dev (Docker)

Dev environment cho [Laravel for Rust](https://laravel.com/rust/docs/installation) (beta): **Nginx** → **app** (Rust + Node + `laravel` CLI, chạy `laravel dev`) · **MySQL 8.0**

```
laravel-rust/
├── docker-compose.yml
├── .env                    # biến cho docker compose (copy từ .env.example)
├── docker/
│   ├── nginx/default.conf  # reverse proxy -> app:8000
│   └── app/                # Dockerfile + entrypoint (npm ci, migrate, laravel dev)
└── app/                    # source Laravel for Rust (tạo bằng `laravel new app --rust`)
```

## Chạy

```bash
cp .env.example .env
docker compose up -d --build
docker compose logs -f app     # lần đầu compile Rust mất vài phút
```

| Dịch vụ          | Địa chỉ                         |
|------------------|---------------------------------|
| App (qua nginx)  | http://localhost:8000           |
| Health check     | http://localhost:8000/up        |
| Vite dev server  | http://localhost:5173 (HMR)     |
| MySQL (Navicat…) | `127.0.0.1:3307` · `laravel` / `secret` · DB `laravel_rust` |

## Lệnh hay dùng

```bash
docker compose exec app laravel migrate
docker compose exec app laravel route:list
docker compose exec app laravel list
docker compose exec app cargo test
docker compose exec app npm install <package>
docker compose restart app
docker compose down        # dừng, giữ dữ liệu
docker compose down -v     # dừng + xoá DB và cache build Rust
```

## Ghi chú

- `laravel dev` chạy song song: server (`cargo run`, tự build lại khi sửa `src/`, `Cargo.toml`, `.env`), queue worker và Vite (HMR cho `resources/`).
- Bind mount từ Windows không có sự kiện file nên nodemon và Vite dùng polling (`CHOKIDAR_USEPOLLING=true`).
- Thư mục build Rust nằm trong volume Docker (`cargo-target`, `cargo-build`) để build nhanh, không nằm trong `app/target`.
- `app/.env` được ưu tiên hơn biến môi trường của container. Cấu hình DB nằm ở đó:
  `DB_CONNECTION=mysql`, `DATABASE_URL=mysql://laravel:secret@mysql:3306/laravel_rust`. Đổi `DB_*` trong `.env` gốc thì sửa URL này cho khớp.
- Driver MySQL bật qua feature `database-mysql` trong `app/Cargo.toml`.
- `node_modules` được cài trong container (binary Linux), nên luôn chạy `npm` qua `docker compose exec app`.
