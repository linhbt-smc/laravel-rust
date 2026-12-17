
## Điều phối Codex (Claude ra lệnh – Codex thực thi – Claude giám sát)
1. Giao việc: `scripts/codex-run.sh <task> "<yêu cầu rõ ràng, phạm vi file, tiêu chí hoàn thành>"` (mặc định sandbox workspace-write; chỉ đọc: thêm `read-only`). Chạy nền với `run_in_background` nếu việc dài.
2. Giám sát: xem tiến độ bằng `tail .codex-runs/<task>.jsonl` (mỗi dòng là một sự kiện: lệnh Codex chạy, tin nhắn, token).
3. Nghiệm thu: Claude luôn tự kiểm tra `git diff`, chạy test/lint; không tin báo cáo của Codex mà chưa kiểm chứng.
4. Chưa đạt: `scripts/codex-run.sh <task> --resume "<yêu cầu sửa cụ thể>"`.
5. Không giao Codex: commit/push, xóa dữ liệu, thao tác ngoài repo.
