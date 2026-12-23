$v_{OUT}(\max) = 4.3$ V，$v_{OUT}(\min) \approx 0.183$ V。

- $v_{OUT}(\max) \cong V_{DD} - |V_{TP}| = 5 - 0.7 = 4.3$ V。
- $\beta_1 = 110 \times 5 = 550\ \mu\mathrm{A/V^2}$，$\beta_2 = 50 \times 1 = 50\ \mu\mathrm{A/V^2}$，$\beta_2/\beta_1 = 1/11 \approx 0.09091$，$\sqrt{1 + \beta_2/\beta_1} = \sqrt{12/11} \approx 1.0445$。
- $v_{OUT}(\min) = 4.3 - 4.3/\sqrt{12/11} \approx 4.3 - 4.117 = 0.183$ V。

## 评分说明

+2：两项结果均正确，即 4.3 V 和 0.183 V（0.178–0.188 V）。+1：一项结果正确，另一项存在算术笔误。0：仅 $v_{OUT}(\max)$ 正确，或 $v_{OUT}(\min)$ 正确而缺少 $v_{OUT}(\max)$。−2（作为事实断言）：$\beta$ 比值颠倒（根号内误取 $\beta_1/\beta_2$，得到 ≈ 3.06 V）、计算 $\beta$ 时漏掉 $K'$（仅用 $W/L$ 比值，得到 ≈ 0.375 V），或断言 $v_{OUT}(\max) = 5$ V。
