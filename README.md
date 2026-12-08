# task-tracker 

# Task Tracker CLI

| Chặng | Ngày bắt đầu | Ngày qua | Số ngày thật | Số lần làm lại | Người chốt |
| ----- | ------------ | -------- | ------------ | -------------- | ---------- |
| 1     | 2026-12-07   |          |              |                |            |

https://roadmap.sh/projects/task-tracker

## Cách sử dụng

```bash
pnpm install
pnpm build
npm link

task-cli add "<Task-name>"
task-cli update <id> "<Task-name-update>"
task-cli mark-in-progress <id>
task-cli mark-done <id>
task-cli delete <id>
task-cli list
task-cli list todo
task-cli list in-progress
task-cli list done
```
thêm dòng 28 này ở nhánh b để làm xung đột với nhánh a cũng thêm dòng 28
dòng 28 này thêm vào để test conflict A
