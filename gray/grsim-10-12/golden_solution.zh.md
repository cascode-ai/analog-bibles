当 $|V_i| \le 2\sqrt{2I_1/\beta} = \sqrt{8I_1/\beta} = 1/\sqrt{3}\ \mathrm{V} \approx 0.577\ \mathrm{V}$ 时，$I_o = \dfrac{\beta}{4}V_i^2 = 300\ \mu\mathrm{A/V^2} \times V_i^2$，其中 $\beta = \mu_nC_{ox}(W/L)_n = \mu_pC_{ox}(W/L)_p = 1200\ \mu\mathrm{A/V^2}$（NMOS 与 PMOS 的 $\beta$ 相等）。$I_o$ 从 $V_i = 0$ 时的 $0$ 变化到范围边界处的 $100\ \mu\mathrm{A}$（$= 2I_1$）。

推导：
- $M_1$、$M_5$（以及 $M_4$、$M_8$）流过 $I_1 = 50\ \mu\mathrm{A}$，故 $V_{GS1} + |V_{GS5}| = 2V_t + 2\sqrt{2I_1/\beta} = 1.4 + 2(0.2887) = 1.977\ \mathrm{V}$，两种类型器件的 $V_t$ 均为 $0.7\ \mathrm{V}$。
- 支路 $M_3$–$M_6$（电流 $I_A$；$M_3$ 的栅极接 $-$ 输入端，$M_6$ 的栅极与 $M_5$ 的栅极相连）：$V_{GS3} + |V_{GS6}| = V_{GS1} + |V_{GS5}| - V_i \Rightarrow 2\sqrt{2I_A/\beta} = 2\sqrt{2I_1/\beta} - V_i$。
- 支路 $M_2$–$M_7$（电流 $I_B$；$M_2$ 的栅极接 $+$ 输入端，$M_7$ 的栅极与 $M_8$ 的栅极相连）：$2\sqrt{2I_B/\beta} = 2\sqrt{2I_1/\beta} + V_i$。
- 因此 $I_{A,B} = \left(\sqrt{I_1} \mp V_i\sqrt{\beta/8}\right)^2$，$I_A + I_B = 2I_1 + \beta V_i^2/4$。
- $M_9$–$M_{10}$ 把 $I_A + I_B$ 镜像到输出节点，$M_1$ 和 $M_4$ 各从该节点抽走 $I_1$：$I_o = I_A + I_B - 2I_1 = \beta V_i^2/4$，与 $I_1$ 无关。
- 范围：两条支路都必须导通（$I_A, I_B \ge 0$），故 $|V_i| \le \sqrt{8I_1/\beta} = 1/\sqrt{3}\ \mathrm{V} \approx 0.577\ \mathrm{V}$。超出此范围后一条支路截止，$I_o = \tfrac{\beta}{8}(|V_i| + \sqrt{8I_1/\beta})^2 - 2I_1 = (150\ \mu\mathrm{A/V^2})(|V_i| + 1/\sqrt{3}\ \mathrm{V})^2 - 100\ \mu\mathrm{A}$，低于理想平方律（按未舍入边界计算，在 $|V_i| = 1\ \mathrm{V}$ 时为 $273.2\ \mu\mathrm{A}$，而平方律为 $300\ \mu\mathrm{A}$）。
- 题中建议的偏置（$-$ 输入端 $3\ \mathrm{V}$，输出 $3.5\ \mathrm{V}$）在此范围内（乃至整个 $|V_i| \le 1\ \mathrm{V}$ 扫描区间内）使所有导通器件保持饱和。

预期仿真结果：直流扫描在 $|V_i| \le 0.577\ \mathrm{V}$ 范围内精确给出 $I_o = 300\ \mu\mathrm{A/V^2}\,V_i^2$（偏差在约 $10^{-5}\ \mu\mathrm{A}$ 以内），且关于 $V_i$ 对称（$\pm 0.289\ \mathrm{V}$ 时为 $25.06\ \mu\mathrm{A}$，$\pm 0.5\ \mathrm{V}$ 时为 $75.00\ \mu\mathrm{A}$，$\pm 1/\sqrt{3}\ \mathrm{V} \approx \pm 0.577\ \mathrm{V}$ 时为 $100\ \mu\mathrm{A}$），超出范围后按单支路规律增长变慢（$\pm 0.7\ \mathrm{V}$ 时为 $144.74\ \mu\mathrm{A}$，$\pm 1\ \mathrm{V}$ 时为 $273.21\ \mu\mathrm{A}$）。

![直流传输特性 Io(Vi)（−1 V 至 1 V）：在 ±0.577 V 以内为精确抛物线 300 µA/V²·Vi²，端点为 100 µA，超出后单支路增长变慢，±1 V 时为 273.2 µA 而非 300 µA](/q/grsim-10-12/solution-transfer.zh.svg)

对于 $V_i = V_a\sin\omega t$ 且 $V_a \le 0.577\ \mathrm{V}$，$I_o = \tfrac{\beta}{8}V_a^2(1 - \cos 2\omega t)$：包含一个直流项和一个二次谐波，二者幅值均为 $150\ \mu\mathrm{A/V^2} \times V_a^2$（$V_a = 0.5\ \mathrm{V}$ 时为 $37.50\ \mu\mathrm{A}$，二次谐波相对 $\sin 2\omega t$ 的相位为 $-90^\circ$）。基波在理想情况下为零，只要驱动保持在平方律范围内，就不存在更高次谐波。

![0.5 V、1 kHz 正弦输入 Vi（右轴）与输出电流 Io（左轴）的瞬态波形：Io 是在 0 与 75 µA 之间以 2 kHz 振荡的升余弦，直流分量 37.5 µA，无基波](/q/grsim-10-12/solution-waveform.zh.svg)

评论：该电路起平方器 / 倍频器的作用。只有器件失配或 $V_i$ 中存在直流偏移 $V_0$ 时才会出现基波（幅值为 $(\beta/2)|V_0|V_a$）。驱动超过 $\pm 0.577\ \mathrm{V}$ 仍保持偶对称，会引入 4 次及更高的偶次谐波。

## 评分说明

+2 分档要求：
- 给出推导，证明两条交叉耦合串联支路电流为 $(\sqrt{I_1} \mp V_i\sqrt{\beta/8})^2$，且输出（镜像后的两支路之和减去 $2I_1$）为 $I_o = (\beta/4)V_i^2 = 300\ \mu\mathrm{A/V^2}\,V_i^2$（$\pm 3\%$）；
- 给出适用范围 $|V_i| \le 0.577\ \mathrm{V}$（$\approx 0.58\ \mathrm{V}$），以及边界处的 $I_o = 100\ \mu\mathrm{A}$；
- 提供仿真（或正确预测的仿真结果），验证该范围内的抛物线传输特性；
- 针对正弦输入，得到幅值为 $150\ \mu\mathrm{A/V^2}\,V_a^2$ 的主导二次谐波、基波 $\approx 0$，并指出倍频作用。

错误判定：得出 $I_o$ 与 $V_i$ 呈线性关系、把适用范围错误地由 $V_t$（如 $\pm 0.7\ \mathrm{V}$）或以错误方式由 $2I_1$（如 $\pm 0.29\ \mathrm{V}$）决定、出现符号错误导致 $I_o$ 为 $V_i$ 的奇函数，或声称零均值正弦输入下基波占主导。
