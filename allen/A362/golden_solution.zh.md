# 参考答案 - A362

$V_{DD}(\min) \approx 1.14\ \mathrm{V}$（$1.141\ \mathrm{V}$），轨内唯一的共模工作点位于 $v_{icm} = 0\ \mathrm{V}$（下电源轨）。

- **饱和电压**（用 $V_{DS}(\mathrm{sat}) = \sqrt{2I_D/[K'(W/L)]}$，$W/L = 100$，$I_{D5} = 100\ \mu\mathrm{A}$，$I_{D1} = I_{D2} = I_{D3} = I_{D4} = 50\ \mu\mathrm{A}$）：$V_{DS5}(\mathrm{sat}) = 0.135\ \mathrm{V}$（$0.1348\ \mathrm{V}$），$V_{DS1}(\mathrm{sat}) = V_{DS2}(\mathrm{sat}) = 0.095\ \mathrm{V}$（$0.0953\ \mathrm{V}$），$V_{SD3}(\mathrm{sat}) = V_{SD4}(\mathrm{sat}) = 0.141\ \mathrm{V}$（$0.1414\ \mathrm{V}$）。
- **器件 ICMR 下限**（M5 处于饱和边缘，$V_{T1} = -1\ \mathrm{V}$）：$v_{icm,\min} = V_{DS5}(\mathrm{sat}) + V_{T1} + V_{DS1}(\mathrm{sat}) = 0.135 - 1 + 0.095 = -0.770\ \mathrm{V}$（低于地电位：器件允许的 ICMR 延伸至负电源轨以下）。
- **器件 ICMR 上限**（M1/M2 与 M3/M4 同时处于饱和边缘）：$v_{icm,\max} = V_{DD} - V_{SD3}(\mathrm{sat}) + V_{T1} = V_{DD} - 1.141\ \mathrm{V}$。
- **轨内 ICMR 与最低电源电压**：将 $[-0.770\ \mathrm{V},\, V_{DD} - 1.141\ \mathrm{V}]$ 与 $[0,\, V_{DD}]$ 求交，得轨内范围为 $[0,\, V_{DD} - 1.141\ \mathrm{V}]$；当 $V_{DD}(\min) = V_{SD3}(\mathrm{sat}) - V_{T1} = 1.141\ \mathrm{V} \approx 1.14\ \mathrm{V}$ 时，其宽度缩为零，唯一共模点位于 $v_{icm} = 0\ \mathrm{V}$。（若直接令无约束的上限等于下限，得 $V_{DD} = V_{DS5}(\mathrm{sat}) + V_{DS1}(\mathrm{sat}) + V_{SD3}(\mathrm{sat}) = 0.372\ \mathrm{V}$，此时工作点位于 $v_{icm} = -0.770\ \mathrm{V}$，超出电源轨范围。）
- **在 $V_{DD} = 1.141\ \mathrm{V}$、$v_{icm} = 0\ \mathrm{V}$ 处验证**：$V_{GS1} = -1 + 0.095 = -0.905\ \mathrm{V}$，因此公共源极位于 $V_{S1} = 0 - V_{GS1} = 0.905\ \mathrm{V}$，$V_{DS5} = 0.905\ \mathrm{V} > 0.135\ \mathrm{V}$（M5 处于饱和区）；漏极位于 $V_{D1} = V_{DD} - 0.141 = 1.000\ \mathrm{V}$，得 $V_{DS1} = 0.095\ \mathrm{V} = V_{DS1}(\mathrm{sat})$、$V_{SD3} = 0.141\ \mathrm{V} = V_{SD3}(\mathrm{sat})$。偏置电压 $V_{GS5} = 0.835\ \mathrm{V}$ 与 $V_{SG3} = 0.841\ \mathrm{V}$（$V_{G3} = 0.300\ \mathrm{V}$）也都位于 $[0,\, V_{DD}]$ 内。
- *（注：若计入体效应且衬底接地，按常见参数 $\gamma = 0.4\ \mathrm{V}^{1/2}$、$2|\phi_F| = 0.7\ \mathrm{V}$ 计算，源极电压 $V_{S1} \approx 0.76\ \mathrm{V}$ 会使 $V_{T1}$ 升至 $\approx -0.85\ \mathrm{V}$，$V_{DD}(\min)$ 降至 $\approx 0.99$–$1.00\ \mathrm{V}$。）*

## 评分说明

- **+2 分**：$V_{DD}(\min) \approx 1.14\ \mathrm{V}$（1.12–1.16 V；仅当明确说明计入体效应并给出所假设的工艺参数如 $\gamma = 0.4\ \mathrm{V}^{1/2}$、$2|\phi_F| = 0.7\ \mathrm{V}$ 时，也可接受 $\approx 1.0\ \mathrm{V}$），正确按各管电流（M5 为 $100\ \mu\mathrm{A}$，M1–M4 为 $50\ \mu\mathrm{A}$）算出三个饱和电压，指出耗尽型输入对使器件下限低于地电位（$-0.770\ \mathrm{V}$）、由上限 $V_{DD} - V_{SD3}(\mathrm{sat}) + V_{T1}$ 与下电源轨 $v_{icm} \ge 0$ 求交起约束作用，并明确唯一工作点位于 $v_{icm} = 0\ \mathrm{V}$。
- **+1 分**：轨内求交推理正确且正确识别 $v_{icm} = 0\ \mathrm{V}$ 为约束电源轨，但存在轻微的数值或过驱动电压计算失误（结果超出 1.12–1.16 V 但在 1.08–1.20 V 范围内），或遗漏在 $v_{icm} = 0\ \mathrm{V}$ 处对 M5 仍处于饱和区的核验。
- **0 分**：按正确的饱和电压推导出两个器件 ICMR 极限（$v_{icm,\min} \approx -0.77\ \mathrm{V}$ 与 $v_{icm,\max} \approx V_{DD} - 1.14\ \mathrm{V}$），但未完成轨内求交以求得 $V_{DD}(\min)$；或轨内求交逻辑正确，但过驱动电压存在较大计算错误（例如 $V_{DS}(\mathrm{sat})$ 漏掉系数 2，或对 M1–M4 误用 $100\ \mu\mathrm{A}$）。
- **−2 分**（作为定论断言）：直接给出 $0.37\ \mathrm{V}$（令无约束上下限相等得到饱和电压之和，忽略题设显式要求的 $0 \le v_{icm} \le V_{DD}$ 轨内条件）、断言教材解答册中的错误结果 $0.711\ \mathrm{V}$、采用错误的负载或饱和模型（例如误按二极管连接负载处理或 $V_{T1}$ 符号取反），或声称负阈值电压能使 $V_{DD}(\min)$ 低于增强型情形（$0.93\ \mathrm{V}$）。
