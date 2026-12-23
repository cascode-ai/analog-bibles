$V_{DD}(\min) \approx 0.93\ \mathrm{V}$（$0.930\ \mathrm{V}$）。

- 饱和电压（$W/L = 100$，平方律饱和关系 $V_{DS}(\mathrm{sat}) = \sqrt{2I_D/[K'(W/L)]}$）：$V_{DS5}(\mathrm{sat}) = \sqrt{2\cdot 100/(110\cdot 100)} = 0.135\ \mathrm{V}$（$0.1348\ \mathrm{V}$）；$V_{DS1}(\mathrm{sat}) = V_{DS2}(\mathrm{sat}) = \sqrt{2\cdot 50/(110\cdot 100)} = 0.095\ \mathrm{V}$（$0.0953\ \mathrm{V}$）；$V_{SD3}(\mathrm{sat}) = V_{SD4}(\mathrm{sat}) = \sqrt{2\cdot 50/(50\cdot 100)} = 0.141\ \mathrm{V}$（$0.1414\ \mathrm{V}$）。
- 下限：$v_{icm} \ge V_{DS5}(\mathrm{sat}) + V_{GS1} = V_{DS5}(\mathrm{sat}) + V_{T1} + V_{DS1}(\mathrm{sat}) = 0.1348 + 0.7 + 0.0953 = 0.930\ \mathrm{V}$。
- 上限：$v_{icm} \le V_{DD} - V_{SD3}(\mathrm{sat}) + V_{T1} = V_{DD} + 0.559\ \mathrm{V}$，总是高于 $V_{DD}$，因此在电源轨范围 $[0, V_{DD}]$ 内上端就是 $V_{DD}$ 本身。
- 轨内范围 $[0.930\ \mathrm{V},\, V_{DD}]$ 在 $V_{DD}(\min) = 0.930\ \mathrm{V} \approx 0.93\ \mathrm{V}$ 时缩为一点（$v_{icm} = V_{DD} = 0.930\ \mathrm{V}$；此时输出漏极允许窗口 $[0.230\ \mathrm{V},\, 0.789\ \mathrm{V}]$ 以及栅偏置 $V_{G5} = 0.835\ \mathrm{V}$、$V_{G3} = 0.089\ \mathrm{V}$ 均位于 $[0, V_{DD}]$ 内）。
- 条件“上限 = 下限”，即 $V_{DD} = V_{SD3}(\mathrm{sat}) + V_{DS1}(\mathrm{sat}) + V_{DS5}(\mathrm{sat}) = 0.372\ \mathrm{V}$（未舍入为 $0.3716\ \mathrm{V}$），在这里并不充分：此时唯一的共模点位于 $0.930\ \mathrm{V}$，远高于 $0.37\ \mathrm{V}$ 的电源。对于增强型输入器件，最低电源电压由下限（$\approx V_T + 2V_{ON}$）决定。
- （附注：若计入体效应且衬底接地，按教材典型参数 $\gamma_N = 0.4\ \mathrm{V}^{1/2}$、$2\phi_F = 0.7\ \mathrm{V}$，$V_{T1}$ 升至 $\approx 0.73\ \mathrm{V}$，$V_{DD}(\min)$ 变为 $\approx 0.96\ \mathrm{V}$。）

## 评分说明

+2：$\approx 0.93\ \mathrm{V}$（忽略体效应时 $0.90\text{–}0.96\ \mathrm{V}$；若明确声明计入体效应，则 $\approx 0.96\ \mathrm{V}$、$0.95\text{–}0.97\ \mathrm{V}$ 亦可），指出起约束作用的是输入共模下限 $V_{DS5}(\mathrm{sat}) + V_{T1} + V_{DS1}(\mathrm{sat})$（上限被 $V_{DD}$ 截断），并采用正确电流（M5 为 $100\ \mu\mathrm{A}$，M1–M4 各为 $50\ \mu\mathrm{A}$）算出各饱和电压。+1：轨内截断的 ICMR 推导思路正确，但某一饱和电压存在轻微笔误（结果在 $0.93\ \mathrm{V}$ 的 $\pm 0.05\ \mathrm{V}$ 范围内，即 $0.88\text{–}0.98\ \mathrm{V}$，且不符合 +2 条件）。0：写出正确上下限但未推出最低电源电压；或上下限及轨内截断论证正确，但在整理过驱动电压公式时出现代数笔误（例如在已定义 $\beta = \frac{1}{2}K'(W/L)$ 的前提下仍写作 $V_{ON} = \sqrt{2I/\beta}$，得到 $\approx 1.03\ \mathrm{V}$），属于计算失误而非模型错误。−2（作为事实断言）：将三个饱和电压之和 $0.37\ \mathrm{V}$ 作为最终答案而未检验该共模点是否落在电源轨内，沿用教材中错误的 $0.671\ \mathrm{V}$，或按电流镜（二极管连接）负载推导 ICMR 极限。
