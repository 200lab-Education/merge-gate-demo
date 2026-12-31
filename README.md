# merge-gate-demo

Repo nhỏ để xem một merge gate hoạt động: bot viết code và mở pull request, chỉ người mới được duyệt.

Dữ liệu trong này là giả.

- `contract/`: hai bên đã thống nhất dữ liệu ra sao. Chủ repo duyệt mới được đổi.
- `web/`, `server/`: bot được sửa, nhưng phải qua kiểm tra.

```
npm run check
npm test
```
