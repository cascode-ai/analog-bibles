# 参考答案 - A465

$x = 28/3 \approx 9.33$。

推导（$1\,\mathrm{LSB} = V_{REF}/64$；码字 $k = 8m + n$，$m \in \{0,\dots,7\}$ 为 MSB 子 DAC 数值，$n \in \{0,\dots,7\}$ 为 LSB 子 DAC 数值）：
- 输出：$v_{OUT} = (m/8)V_{REF} + (n/8)(V_{REF}/x) = (8m + 8n/x)\,\mathrm{LSB}$。
- 组内台阶（$n \to n+1$）：$(8/x)\,\mathrm{LSB} \implies \mathrm{DNL}_g = (8/x - 1)\,\mathrm{LSB}$（对所有 $x > 4$ 均严格位于 $(-1, +1)\,\mathrm{LSB}$ 内）。
- 组间跳变台阶（$n$：$7 \to 0$，$m \to m+1$）：$(8 - 56/x)\,\mathrm{LSB} \implies \mathrm{DNL}_t = (7 - 56/x)\,\mathrm{LSB} = -7\,\mathrm{DNL}_g$。
- 由于对所有 $x \neq 0$ 均有 $|\mathrm{DNL}_t| = 7|\mathrm{DNL}_g| \ge |\mathrm{DNL}_g|$，该 DAC 的总体 DNL 恒为 $|\mathrm{DNL}_t| = |7 - 56/x|\,\mathrm{LSB}$。
- 当 $x > 8$ 时，跳变处 DNL 为正且随 $x$ 增大；在 $7 - 56/x = 1$ 即 $x = 56/6 = 28/3 \approx 9.33$ 时达到 $+1\,\mathrm{LSB}$（此时 $\mathrm{DNL}_g = -\frac{1}{7}\,\mathrm{LSB} \approx -0.14\,\mathrm{LSB}$）。在下界一侧，在 $x = 7$ 时达到 $|\mathrm{DNL}| = 1\,\mathrm{LSB}$（$\mathrm{DNL}_t = -1\,\mathrm{LSB}$，$\mathrm{DNL}_g = +\frac{1}{7}\,\mathrm{LSB} \approx +0.14\,\mathrm{LSB}$）。因此 $7 \le x \le 28/3 \approx 9.33$ 可保证 $|\mathrm{DNL}| \le 1\,\mathrm{LSB}$，而引起 $1\,\mathrm{LSB}$ DNL 的最大 $x$ 为 $28/3 \approx 9.33$。

## 评分说明

- +2 分：给出 $x = 28/3 \approx 9.33$（容差 $\pm 0.05$），并识别出组间跳变台阶 $(8 - 56/x)\,\mathrm{LSB}$（或 $\mathrm{DNL}_t = (7 - 56/x)\,\mathrm{LSB}$ 或等价表达式）。提及下限 $x = 7$ 为加分项，非必需。
- +1 分：方法与组间跳变表达式正确，但最终数值有轻微算术失误；或仅给出范围 $7 \le x \le 28/3$（或 $7$–$9.33$）而未明确指出最大值为 $28/3 \approx 9.33$。
- 0 分：组内台阶分析正确，但组间跳变台阶表达式有误从而得到不同数值；或组间跳变方程正确，但仅给出较小根 $x = 7$ 而非最大值 $28/3 \approx 9.33$，其余推理合理。
- −2 分（作为定论断言）：给出 $x = 6$（对应 $M = K = 2$ 的结果）、$x = 4$（仅令组内 $\mathrm{DNL}_g = +1\,\mathrm{LSB}$ 而忽略 $-7\,\mathrm{LSB}$ 的组间跳变）、$x = 16$（按 $\mathrm{DNL}_g = -0.5\,\mathrm{LSB}$ 求得），或由错误模型得出的其他数值。
