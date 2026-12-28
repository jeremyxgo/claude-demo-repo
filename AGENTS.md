# AGENTS.md

給在此 repo 工作的 AI agent 的規則。

## Git 流程

- 所有修改都直接 commit 並 push 到 `main`，不需要開分支，也不需要開 PR。
- 所有 commit 都用操作者（下指令的人）的身分，作者（author）和提交者（committer）都要是操作者，不要用 agent 的身分。
  - commit 前先用 `git config user.name` 和 `git config user.email` 檢查，不符就在此 repo 內設定（不要加 `--global`）。
  - email 使用操作者的 GitHub noreply 信箱，不要寫入私人信箱。不確定操作者身分時先詢問。
  - 不要把任何人的姓名、帳號或 email 寫進 repo 的檔案或 commit 訊息，身分只設定在本機的 git config。
