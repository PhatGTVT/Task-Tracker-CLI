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

## Bằng chứng

## Danh sách PR đã merge của repo
https://github.com/PhatGTVT/Task-Tracker-CLI/pulls?q=is%3Apr+state%3Aclosed

## output git log -10 của repo
PS D:\2_MONBACK\it-training-main\00-BaiTap\FullStack\task-tracker> git log -10
commit 172d3205e2c8116ff3ae20f37216c536e2da0062 (HEAD -> docs--add-evendence, origin/main, origin/HEAD, main)
Merge: 63a337b 2d7d27e
Author: PhatGTVT <2dphat13@gmail.com>
Date:   Tue Dec 8 11:44:48 2026 +0700

    Merge pull request #11 from PhatGTVT/docs/conflict-b
    
    docs: add a short description like branch a to make conflict

commit 2d7d27e602df8bcf0bfdc4291b61325de92e0030 (origin/docs/conflict-b)
Merge: a68e51a 63a337b
Author: PhatGTVT <2dphat13@gmail.com>
Date:   Tue Dec 8 11:43:43 2026 +0700

    Merge branch 'main' into docs/conflict-b

commit a68e51ac250221a6e0bf6d0631dbab5da848c1fd
Author: PhatGTVT <2dphat13@gmail.com>
Date:   Tue Dec 8 11:15:51 2026 +0700

    docs: add a short description like branch a to make conflict

commit 63a337b0ced275240f01647c08eddf20de28a57a
Merge: 2d74f5f 1ad630c
Author: PhatGTVT <2dphat13@gmail.com>
Date:   Tue Dec 8 11:12:20 2026 +0700

    Merge pull request #10 from PhatGTVT/docs/conflict-a
    
    docs: add a short description to practice conflict A

commit 1ad630c2a114f9ba9f230fcf452f04af61426ef9 (origin/docs/conflict-a, docs/conflict-a)
Author: PhatGTVT <2dphat13@gmail.com>
Date:   Tue Dec 8 11:11:34 2026 +0700

    docs: add a short description to practice conflict A

commit 2d74f5f4b31d3a13ed0fdea9762de761a511e3fc
Merge: a89259d 446166f
Author: PhatGTVT <2dphat13@gmail.com>
Date:   Tue Dec 8 11:00:14 2026 +0700

    Merge pull request #9 from PhatGTVT/revert-8-docs/practice-revert
    
    Revert "docs: add temporary note by mistake"

commit 446166f801660e31152535055277fc63017cf40a (origin/revert-8-docs/practice-revert)
Author: PhatGTVT <2dphat13@gmail.com>
Date:   Tue Dec 8 10:59:26 2026 +0700

    Revert "docs: add temporary note by mistake (#8)"
    
    This reverts commit a89259d1e0edd95dcd04e44e599a2c626d013113.

commit a89259d1e0edd95dcd04e44e599a2c626d013113
Author: PhatGTVT <2dphat13@gmail.com>
Date:   Tue Dec 8 10:59:06 2026 +0700

    docs: add temporary note by mistake (#8)
    
    them mot dong loi de thuc hanh git revert

commit d459ff61322bdc48dc45a94eb497a7097b54beaf
Author: PhatGTVT <2dphat13@gmail.com>
Date:   Tue Dec 8 10:29:54 2026 +0700

    docs: add usage guide to README (#7)
    
    Bo sung huong dan cai dat va cac lenh su dung task-cli cho nguoi moi clone repo.

commit ac62de7d3ed466042d0b0b8b713e548fdaaac41b
Author: PhatGTVT <2dphat13@gmail.com>
Date:   Tue Dec 8 10:05:01 2026 +0700

    refactor: extract error helpers and add why comments (#6)
    
    Gom logic bao loi va tim task theo ID de giam lap code, dong thoi bo sung comment giai thich ly do thiet ke o cac cho de nham.
(END)

## link 3 PR, số dòng hiện ở tab Files changed
https://github.com/PhatGTVT/Task-Tracker-CLI/pull/4/changes số dòng thay đổi -90 +7
https://github.com/PhatGTVT/Task-Tracker-CLI/pull/5/changes số dòng thay đổi +107 -2
https://github.com/PhatGTVT/Task-Tracker-CLI/pull/3/changes số dòng thay đổi +85 -1

## link PR có conflict đã gỡ
https://github.com/PhatGTVT/Task-Tracker-CLI/pull/11

## commit revert trong git log
commit 446166f801660e31152535055277fc63017cf40a (origin/revert-8-docs/practice-revert)
Author: PhatGTVT <2dphat13@gmail.com>
Date:   Tue Dec 8 10:59:26 2026 +0700

    Revert "docs: add temporary note by mistake (#8)"
    
    This reverts commit a89259d1e0edd95dcd04e44e599a2c626d013113.

## npx tsc --noEmit không báo lỗi;
PS D:\2_MONBACK\it-training-main\00-BaiTap\FullStack\task-tracker> npx tsc --noEmit
PS D:\2_MONBACK\it-training-main\00-BaiTap\FullStack\task-tracker> 

##
tsconfig.json:
        "strict": true,
		"noUncheckedIndexedAccess": true,
biome.json:
        "suspicious": {
		    "noExplicitAny": "error"
        }

## lint không báo lỗi
PS D:\2_MONBACK\it-training-main\00-BaiTap\FullStack\task-tracker> pnpm lint
$ biome check .
Checked 14 files in 6ms. No fixes applied.