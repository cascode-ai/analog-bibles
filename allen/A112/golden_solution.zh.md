$v_{OUT}(\max) = 5\ \mathrm{V}$，$v_{OUT}(\min) \approx 0.5\ \mathrm{V}$（按题给线性区方程精确解为 $0.505\ \mathrm{V}$）。

- **负载线**：$i_D = (5\ \mathrm{V} - v_{OUT})/(10\ \mathrm{k\Omega})$，是在 $i_D$–$v_{DS}$ 平面上从 $(5\ \mathrm{V},\,0)$ 到 $(0,\,0.5\ \mathrm{mA})$ 的一条直线；它与给定 $v_{GS} = v_{IN}$ 下 M1 输出特性曲线的每个交点，就是电压传输特性曲线上的一个点 $(v_{IN}, v_{OUT})$。
- **截止区（$v_{IN} \le 0.7\ \mathrm{V}$）**：M1 截止，$i_D = 0$，$v_{OUT} = V_{DD} = 5\ \mathrm{V}$。与二极管连接的 PMOS 负载不同，电阻没有阈值压降，因此输出能达到完整的 $5\ \mathrm{V}$。
- **饱和区（忽略 $\lambda$）**：由 $K'W/L = 220\ \mu\mathrm{A/V^2}$，得 $v_{OUT} = 5\ \mathrm{V} - (10\ \mathrm{k\Omega})(110\ \mu\mathrm{A/V^2})(v_{IN} - 0.7\ \mathrm{V})^2 = 5\ \mathrm{V} - (1.1\ \mathrm{V^{-1}})(v_{IN} - 0.7\ \mathrm{V})^2$：$v_{IN} = 1\ \mathrm{V}$ 时为 $4.90\ \mathrm{V}$，$1.5\ \mathrm{V}$ 时为 $4.30\ \mathrm{V}$，$2\ \mathrm{V}$ 时为 $3.14\ \mathrm{V}$。当 $v_{OUT} = v_{IN} - 0.7\ \mathrm{V}$，即 $v_{IN} \approx 2.43\ \mathrm{V}$、$v_{OUT} \approx 1.73\ \mathrm{V}$ 时，M1 进入线性区；此处传输特性斜率最陡，约为 $-3.8\ \mathrm{V/V}$。
- **线性区（$v_{IN} > 2.43\ \mathrm{V}$）**：由 $(220\ \mu\mathrm{A/V^2})\left[(v_{IN} - 0.7\ \mathrm{V})v_{OUT} - v_{OUT}^2/2\right] = (5\ \mathrm{V} - v_{OUT})/(10\ \mathrm{k\Omega})$ 得：$v_{IN} = 2.5\ \mathrm{V}$ 时为 $1.52\ \mathrm{V}$，$3\ \mathrm{V}$ 时为 $1.01\ \mathrm{V}$，$4\ \mathrm{V}$ 时为 $0.664\ \mathrm{V}$，$5\ \mathrm{V}$ 时为 $0.505\ \mathrm{V}$。曲线趋于平坦，逼近这一最小值。
- **$\lambda = 0.04\ \mathrm{V^{-1}}$ 的影响**：若在饱和区计入因子 $(1+\lambda v_{DS})$，饱和区各点略有下移（$v_{IN} = 2\ \mathrm{V}$ 时为 $2.92\ \mathrm{V}$；饱和边界移至 $v_{IN} \approx 2.38\ \mathrm{V}$、$v_{OUT} \approx 1.68\ \mathrm{V}$）。由于题给线性区方程不含 $\lambda$ 项，$v_{OUT}(\min)$ 仍为 $0.505\ \mathrm{V} \approx 0.5\ \mathrm{V}$（即便在线性区也乘入 $(1+\lambda v_{DS})$，仍有 $v_{OUT}(\min) = 0.495\ \mathrm{V} \approx 0.50\ \mathrm{V}$）。

![vGS 从 1.5 V 到 5 V 时 M1 的输出特性、10 kΩ 负载线及其交点](/q/A112/solution-loadline.zh.svg)

![10 kΩ 负载时 M1 的电压传输特性，从 5 V 降到 0.505 V](/q/A112/solution-curves.zh.svg)

## 评分说明

- +2：$v_{OUT}(\max) = 5\ \mathrm{V}$ 且 $v_{OUT}(\min) \in [0.45,\,0.55]\ \mathrm{V}$，通过负载线 $i_D = (5\ \mathrm{V} - v_{OUT})/(10\ \mathrm{k\Omega})$（连接 $(5\ \mathrm{V},\,0)$ 与 $(0,\,0.5\ \mathrm{mA})$）得到形状正确的电压传输特性曲线（$v_{IN} \le V_T = 0.7\ \mathrm{V}$ 时保持 $5\ \mathrm{V}$ 平坦，饱和区按平方律下降，线性区趋于平缓逼近 $\approx 0.5\ \mathrm{V}$）。转折点与中间数值在 $\pm 10\%$ 容差内均可；忽略 $\lambda$ 或计入 $(1+\lambda v_{DS})$（仅在饱和区或两区均计入）均给满分。
- +1：两个输出极值均正确，但负载线图解或传输特性描述较粗糙（或缺少关键转折点），或中间计算点存在轻微数值笔误。
- 0：在未出现 −2 分档所列原理性错误的前提下，仅求对一个极值；或负载线与分区方法正确，但因计算笔误导致 $v_{OUT}(\min)$ 落在 $0.45$–$0.55\ \mathrm{V}$ 之外。
- −2（作为确定结论给出，优先生效）：给出 $v_{OUT}(\max) = V_{DD} - V_T = 4.3\ \mathrm{V}$（照搬二极管连接 PMOS 负载的结论），给出 $v_{OUT}(\min) = 0\ \mathrm{V}$，或在 $v_{IN} = 5\ \mathrm{V}$ 时仍将 M1 按饱和区处理从而得出负值或零输出。
