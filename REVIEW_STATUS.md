# 答案审核状态

## 审核说明

[English](#how-review-works)

AI 参与起草解答。维护者在审阅台检查题目与解答，确认通过后再批量上传批准记录。批量上传发布的是维护者已经作出的决定。部分历史记录里的本地占位账号来自这套批量上传流程。

批准对应整道题的特定版本，涵盖题干、答案、评分说明、译文及配图等题目目录内的文件。目录中任一文件新增、删除或更改，都会使原批准失效。当前版本有有效批准时，题目最下方会显示最近 3 位审核人、协助审核的 AI 和审核时间，题头省略「未审核」标签。审核由项目维护者完成，内容仍可能有误。发现问题可以使用题目旁的「反馈此题」。

## How review works

[中文](#审核说明)

AI helps draft the solutions. A maintainer checks the problem and solution in the review workbench, then uploads the approval records in batches. The upload publishes decisions the maintainer has already made. Some historical records retain a local placeholder account from that batch workflow.

Each approval covers a specific version of the whole problem, including its statement, answers, grading notes, translations, figures, and other files in the problem folder. Adding, removing, or changing any file invalidates the approval. When the current version has a valid approval, the reader lists the last three reviewers, the assisting AI, and the time below the question, and omits the “Unreviewed” label. The review is performed by a project maintainer, and errors can still remain. Use “Report a problem” on the question to flag an error.

## 审核清单

`review-status.json` 是独立的审核清单，不修改题目 Markdown，不读取独立审核工作区，不包含 Gemini 报告、聊天记录或 PDF 批次。

## 数据结构

顶层为 `schemaVersion: 1` 与以题目 ID 为键的 `records`。每条记录的 `status` 可为：

- `UNREVIEWED`：未审核，也是缺省状态。
- `IN_REVIEW`：审核中。
- `NEEDS_REVISION`：待修订。
- `APPROVED`：记录人工批准决定，且批准范围、身份字段、时间及所有哈希通过格式或内容校验。

示意记录（占位哈希无效，不能直接作为批准记录使用）：

```json
{
  "schemaVersion": 1,
  "records": {
    "R001": {
      "status": "APPROVED",
      "scope": "question-directory-v1",
      "humanApproval": {
        "kind": "human",
        "decision": "APPROVED",
        "reviewer": "Zhishuai Zhang",
        "agent": "Gemini Neon [Extra High]",
        "approvedAt": "2026-12-22T23:00:00Z"
      },
      "hashes": {
        "instruction.md": "此处须填写64位小写SHA-256",
        "golden_solution.md": "此处须填写64位小写SHA-256",
        "detailed_solution.md": "此处须填写64位小写SHA-256"
      }
    }
  }
}
```

`question-directory-v1` 表示人工批准整个题目目录：原题、参考答案（含评分说明）、详细步骤、所有译文、配图和其他支持文件。`hashes` 必须列出目录内**全部**文件，以相对目录的 `/` 路径为键，值为原始文件字节的完整 SHA-256。缺少三个核心 Markdown 中的任一个，均不能批准。任一文件增删或字节变化会使整题批准失效；跨平台换行变化也会失效。此版本不支持局部或单语言批准，避免一个语言的批准错误地隐藏另一个语言的标签。

可选的 `history` 保存同一题较早的批准，每条含 `reviewer`、`approvedAt` 和可选的 `agent`，从旧到新排列。它们针对当时的版本，不参与当前版本的批准判断。

可选的 `aiReview`（例如 `{"provider":"Gemini","result":"PASS"}`）或 `provenance` 仅为内部信息，不参与批准判断；不要存放完整报告。旧界面来源说明为“AI 撰写，已对照参考答案，仍可能有误”，不代表人工批准。

## 人工批准流程

1. 人工检查上述完整范围，明确批准当前版本，记录真实人工身份（`humanApproval.reviewer`）、协同核验的 AI/Agent 名称（`humanApproval.agent`，含推理档位格式如 `"Gemini Neon [Extra High]"` 或 `"Claude Opus 5.6 [extra]"`，自 `2026-12-22T23:00:00Z` 起为必填非空字段；若纯人工未借助 AI 可填 `"none"`）以及 UTC 时间。自动化程序不生成批准决定。
2. 使用共享只读哈希函数取得当前目录快照，例如在仓库根目录执行：

   ```sh
   node --input-type=module -e "import {hashQuestion} from './site/review-status.mjs'; console.log(JSON.stringify(hashQuestion('razavi/R001'), null, 2))"
   ```

   也可以用下面的命令写入人工已经作出的批准。它会计算哈希，并把原来的批准移入 `history`：

   ```sh
   node tools/record-approval.mjs --reviewer "Zhishuai Zhang" --agent "Claude Opus 5.6 [extra]" razavi/R001 allen/A117
   ```

   如果其他工具整条覆盖了记录、丢了 `history`，运行 `node tools/record-approval.mjs --rebuild-history` 可从 git 历史补回。

3. 将快照和批准记录写入清单，执行 `npm run review:check` 及 `npm test`，按正常代码审阅流程验收。不得将未审内容的哈希直接刷新以消除失效状态。

清单保存人工批准声明。构建校验可核对内容版本与记录格式，审核过程与身份需要通过人工记录和代码审阅确认。线上审阅表单的投票、评论和评分不直接写入清单。维护者发布批准记录后，网站才会使用清单中的有效状态。

## 构建与校验

`npm run review:check` 遍历三本教材的题目，按教材、章节及总计输出四类**有效状态**数量。无效记录（包括不存在的题目）输出具体错误并以退出码 1 结束。失效批准计入 `UNREVIEWED`。

`npm run build` 共用同一校验逻辑，将有效状态放入构建索引的 `reviewStatus`。有效批准的题目另在 `reviews` 中按时间从新到旧公开最近 3 位审核人（`by`，每人只取最近一次）、协助审核的 AI（`ai`）和时间（`at`）。早期只记了账号的批准，按维护者确认的真实姓名显示，对应关系见 `site/review-status.mjs`；邮箱和哈希不公开。无效单条记录会报告警告并按未审核处理，保证内容变化后仍可发布带标签的页面；清单缺失、非法 JSON 或顶层版本错误会阻止构建，以免静默忽略配置错误。完整与轻量索引均参与原有内容哈希缓存，状态变化会更新索引地址。

题目卡片顶部编号旁，除有效 `APPROVED` 外均显示小型中性色“未审核”（英文为 `Unreviewed`）。版本化题包成功加载时，有效批准的题目省略标签，并在题目最下方显示“[时间] 审核人: 某某, 某 AI”；每人一行，最多 3 位；完整历史保留在清单的 `history` 里。回退到未绑定版本的内容时显示「版本未核实」。缺失 `reviewStatus` 的旧索引同样默认显示未审核。标签表示整道题的审核状态，在原题、参考答案、详细步骤和评分说明之间切换时保持可见；没有详细步骤的题目也显示。各部分均属于同一审核范围。不显示原来的来源说明，不改答案正文和双栏布局。
