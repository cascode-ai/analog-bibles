# 答案审核状态

## 审核说明

[English](#how-review-works)

AI 参与起草解答。维护者在审阅台检查题目与解答，确认通过后再批量上传批准记录。批量上传发布的是维护者已经作出的决定。部分历史记录里的本地占位账号来自这套批量上传流程。

批准对应整道题的特定版本，涵盖题干、答案、评分说明、译文及配图等题目目录内的文件。目录中任一文件新增、删除或更改，都会使原批准失效。当前版本有有效批准时，题目最下方会显示最近 3 位审核人、协助审核的 AI 和审核时间，题头省略「未审核」标签。审核由项目维护者完成，内容仍可能有误。发现问题可以使用题目旁的「反馈此题」。

## How review works

[中文](#审核说明)

AI helps draft the solutions. A maintainer checks the problem and solution in the review workbench, then uploads the approval records in batches. The upload publishes decisions the maintainer has already made. Some historical records retain a local placeholder account from that batch workflow.

Each approval covers a specific version of the whole problem, including its statement, answers, grading notes, translations, figures, and other files in the problem folder. Adding, removing, or changing any file invalidates the approval. When the current version has a valid approval, the reader lists the last three reviewers, the assisting AI, and the time below the question, and omits the “Unreviewed” label. The review is performed by a project maintainer, and errors can still remain. Use “Report a problem” on the question to flag an error.

### 修订历史 / Revision history

点击题头「修订历史」可按本地时间倒序查看题目目录的 Git 提交和有时间记录的人工审核。每次审核仅对应当时的版本，同一人的多次审核分别显示。弹窗保留 GitHub 文件历史和各次提交的链接。构建时使用完整 Git 历史，按章节生成带内容哈希的静态文件，打开弹窗时才加载。浅克隆或源码包的本地构建只显示审核记录。

Open **Revision history** in a question header to see file commits and dated review decisions in local time, newest first. Each approval applies to the version reviewed at the time. The dialog links to individual commits and the directory history on GitHub. Build from a full Git checkout to include file revisions. Local builds from shallow clones or source archives show only reviews.

## 审核清单

审核清单由两部分共同组成，不修改题目 Markdown，不读取独立审核工作区，不包含 Gemini 报告、聊天记录或 PDF 批次：

- **`reviews/*.jsonl`（所有新增审核写入这里）**：按审阅人或「审阅人 + 协同 AI 通道」分片的追加式精简 JSONL 日志（例如 `reviews/zhishuai-zhang-gemini.jsonl`、`reviews/zhishuai-zhang-claude.jsonl`、`reviews/mengmeng-luo.jsonl`）。每条仅需 1 行 5 个字段、1 个 16 位目录指纹 `sha`；不同同事或通道只往各自文件末尾追加，多人并行提 PR 或同时复审同一道题均为 0 冲突。
- **`review-status.json`（只读历史基线）**：保留早期全量记录与既有仿真校验兼容，日常审核 PR 不再修改该文件。

## 数据结构

`reviews/*.jsonl` 中每行为一条独立 JSON 审核记录（缺省 `status` 为 `APPROVED`）：

```jsonl
{"id":"R001","sha":"9f86d081884c7d65","by":"Zhishuai Zhang","ai":"Gemini Neon [Antigravity]","at":"2026-12-23T00:15:00Z"}
```

- `sha` 是整个题目目录（按相对路径排序后的全部文件名与原始字节）计算出的单个 16 位小写十六进制 SHA-256 摘要，与旧版逐文件列哈希具备同等严格校验能力：目录内任一文件增删、改名或改动任意字节，`sha` 即刻失配并使批准失效。
- `by` 为人工审阅人，`ai` 为协同核验的 AI/Agent（自 `2026-12-22T23:00:00Z` 起必填；纯人工填 `"none"`），`at` 为 UTC 时间；若需显式撤回或标记非批准状态，可追加带 `"status": "NEEDS_REVISION"` / `"IN_REVIEW"` / `"UNREVIEWED"` 的行。
- 构建与校验时，`site/review-status.mjs` 统一读取 `review-status.json` 基线与所有 `reviews/*.jsonl` 并按时间聚合，自动保留历次所有审阅人记录；并发合入的旧快照批准不会覆盖已匹配当前目录指纹的有效 `APPROVED`。

旧版 `review-status.json` 中的记录沿用原有 `schemaVersion: 1` 结构（支持 `UNREVIEWED`、`IN_REVIEW`、`NEEDS_REVISION`、`APPROVED` 及可选 `history`），向后完全兼容。

`question-directory-v1` 表示人工批准整个题目目录：原题、参考答案（含评分说明）、详细步骤、所有译文、配图和其他支持文件。`hashes` 必须列出目录内**全部**文件，以相对目录的 `/` 路径为键，值为原始文件字节的完整 SHA-256。缺少三个核心 Markdown 中的任一个，均不能批准。任一文件增删或字节变化会使整题批准失效；跨平台换行变化也会失效。此版本不支持局部或单语言批准，避免一个语言的批准错误地隐藏另一个语言的标签。

可选的 `history` 保存同一题较早的批准，每条含 `reviewer`、`approvedAt` 和可选的 `agent`，从旧到新排列。它们针对当时的版本，不参与当前版本的批准判断。

可选的 `aiReview`（例如 `{"provider":"Gemini","result":"PASS"}`）或 `provenance` 仅为内部信息，不参与批准判断；不要存放完整报告。旧界面来源说明为“AI 撰写，已对照参考答案，仍可能有误”，不代表人工批准。

## 人工批准流程

1. 人工检查上述完整范围，明确批准当前版本，记录真实人工身份（`humanApproval.reviewer`）、协同核验的 AI/Agent 名称（`humanApproval.agent`，统一采用 `模型 [工具]` 格式，如 `"Gemini Neon [Antigravity]"`、`"Claude Opus 5.6 [Claude Code]"` 或 `"MiniMax-Internal-Model [MiniMax Code]"`，不标注思考强度；自 `2026-12-22T23:00:00Z` 起为必填非空字段，纯人工未借助 AI 填 `"none"`）以及 UTC 时间。自动化程序不生成批准决定。
2. 使用共享只读哈希函数取得当前目录快照，例如在仓库根目录执行：

   ```sh
   node --input-type=module -e "import {hashQuestion} from './site/review-status.mjs'; console.log(JSON.stringify(hashQuestion('razavi/R001'), null, 2))"
   ```

   推荐使用下面的命令将人工已经作出的批准以精简单行格式追加到对应的 `reviews/<通道>.jsonl` 文件中（按 `--reviewer` 与 `--agent` 家族自动分片，可用 `--file <name>.jsonl` 指定文件名），永不修改已有记录：

   ```sh
   node tools/record-approval.mjs --reviewer "Zhishuai Zhang" --agent "Claude Opus 5.6 [Claude Code]" razavi/R001 allen/A117
   ```

   如需阶段性整理 `reviews/` 下的分片文件，可运行 `node tools/record-approval.mjs --compact` 无损折叠为 `reviews/0000-compacted.jsonl`。

3. 将快照和批准记录写入清单，执行 `npm run review:check` 及 `npm test`，按正常代码审阅流程验收。不得将未审内容的哈希直接刷新以消除失效状态。

## 审校与核验方法

不管是批量抽查未审核题库，还是处理 GitHub Issue 反馈，统一遵循「有则改之，无则加勉」的独立核验闭环：

1. **按题获取结构化题包**：使用 `tools/qa-interface.mjs` 抽样或拉取单题（自动拆分参考答案、评分说明、详答、中英文文件、配图路径与目录哈希）：

   ```sh
   node tools/qa-interface.mjs sample --count 40 --status UNREVIEWED --seed 20261223
   node tools/qa-interface.mjs get --id R001
   ```

2. **五维独立核验**：
   - **逐图目检**：查看该题目录下全部 `figure-*.png` 与自绘 `solution-*.svg`，核对电路拓扑、管型、节点标号、版图尺寸与坐标刻度。原书扫描图 `figure-*.png` 受版权保护，不得随意涂改；若确有原书印刷勘误，应在题干与解答中补充清晰说明。
   - **独立复算与仿真**：涉及解析与数值计算时用 Python / SymPy 重新推导与复算（保留未舍入中间值检查）；涉及电路仿真题（`grsim-*` / `alsim-*` 等）用 `ngspice` 实际跑网表复现，不轻信原解文本。
   - **双语与结构对齐**：核对中英文题干、参考答案、详细解答、配图以及 `## Grading notes` / `## 评分说明` 数值与表述一致；保持参考答案与评分说明分节清晰，符合 `SOLUTION_STYLE.md` 与 KaTeX 语法要求。
   - **核查评分标尺（`[-2, +2]` 对称尺度）**：全库统一采用对称有符号 `[-2, +2]` 评分尺度（`+2` = 100% 满分，`+1` ≈ 75% 轻微失误，`0` = 50% 中点，即两问等权只答对一问记 `0` 分，`-2` = 根本物理错误）。审校与处理 Issue 时不要把 `0` 分中点误判为矛盾，只修正真正存在的档位重叠、锚点数值错误或双语不一致。
   - **配图完整性**：若题干明确要求作图（sketch / plot / draw），确保存在准确、无文字遮挡的中英文 `solution-*.svg` 并已在解答中正确嵌入。
3. **就地修复与并发协作**：
   - 批量抽查或清 Issue 时采用 **1 Agent 管 1 题（审 + 修闭环）**，配合 15–20 路空位补位并发池；每个任务只允许修改自己负责的单个 `<book>/<ID>/` 目录，严禁在并发过程中触碰公共清单或其他题目目录。
   - 提交代码时只暂存明确改动过的题目目录和对应的 `reviews/<通道>.jsonl`（避免 `git add -A` 带入无关改动）。
4. **门禁校验与双身份批准**：
   - 修复完成后，由维护者确认并通过 `npm run review:check`、`node site/check-math.mjs` 以及 `npm test`。
   - 运行 `node tools/record-approval.mjs --reviewer "<人名>" --agent "<模型 [工具]>" <book/ID>...` 追加 1-hash 精简记录到各自的 `reviews/<通道>.jsonl`，确保人名与协同 AI 名称同时留痕且多人并行 0 冲突。

清单保存人工批准声明。构建校验可核对内容版本与记录格式，审核过程与身份需要通过人工记录和代码审阅确认。线上审阅表单的投票、评论和评分不直接写入清单。维护者发布批准记录后，网站才会使用清单中的有效状态。

## 构建与校验

`npm run review:check` 遍历三本教材的题目，按教材、章节及总计输出四类**有效状态**数量。无效记录（包括不存在的题目）输出具体错误并以退出码 1 结束。失效批准计入 `UNREVIEWED`。

`npm run build` 共用同一校验逻辑，将有效状态放入构建索引的 `reviewStatus`。有效批准的题目另在 `reviews` 中按时间从新到旧公开最近 3 位审核人（`by`，每人只取最近一次）、协助审核的 AI（`ai`）和时间（`at`）。早期只记了账号的批准，按维护者确认的真实姓名显示，对应关系见 `site/review-status.mjs`；邮箱和哈希不公开。无效单条记录会报告警告并按未审核处理，保证内容变化后仍可发布带标签的页面；清单缺失、非法 JSON 或顶层版本错误会阻止构建，以免静默忽略配置错误。完整与轻量索引均参与原有内容哈希缓存，状态变化会更新索引地址。

题目卡片顶部编号旁，除有效 `APPROVED` 外均显示小型中性色“未审核”（英文为 `Unreviewed`）。版本化题包成功加载时，有效批准的题目省略标签，并在题目最下方显示“[时间] 审核人: 某某, 某 AI”；每人一行，最多 3 位；完整历史保留在清单的 `history` 里。回退到未绑定版本的内容时显示「版本未核实」。缺失 `reviewStatus` 的旧索引同样默认显示未审核。标签表示整道题的审核状态，在原题、参考答案、详细步骤和评分说明之间切换时保持可见；没有详细步骤的题目也显示。各部分均属于同一审核范围。不显示原来的来源说明，不改答案正文和双栏布局。
