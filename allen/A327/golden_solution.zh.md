# 参考答案 - A327

所需跨导：$g_m = 1/R_1 = 1/(3.2\ \mathrm{k\Omega}) = 312.5\ \mu\mathrm{S}$。一种完整设计（将新增器件编号为 M15–M19，避免与 [图 1] 中的 M1–M14 重名）：p 沟道源极耦合输入对 M15–M16（$W/L = 20\ \mu\mathrm{m}/1\ \mu\mathrm{m}$），由 p 沟道尾电流源 M19（$I_{SS} = 100\ \mu\mathrm{A}$，$W/L = 20\ \mu\mathrm{m}/1\ \mu\mathrm{m}$）偏置，负载为 n 沟道电流镜 M17–M18（$W/L = 5\ \mu\mathrm{m}/1\ \mu\mathrm{m}$），输出端（M16 与电流镜输出管 M18 的公共漏极）接到电流放大器的输入节点。

- **输出电流与跨导**：采用 1:1 电流镜负载时，差分输入对两侧的漏极电流增量 $\pm g_{m15}v_{id}/2$ 在输出端同向叠加，短路输出电流为 $i_o = g_{m15}v_{id}$，其中 $g_{m15}$ 为单个输入管在 $I_D = I_{SS}/2$ 下的跨导：
  $$g_m = g_{m15} = \sqrt{2K'_P\left(\frac{W}{L}\right)\left(\frac{I_{SS}}{2}\right)} = \sqrt{K'_P\left(\frac{W}{L}\right)I_{SS}}.$$
- **尺寸确定**：令 $g_m = 312.5\ \mu\mathrm{S}$，得
  $$\left(\frac{W}{L}\right)I_{SS} = \frac{g_m^2}{K'_P} = \frac{(312.5\ \mu\mathrm{S})^2}{50\ \mu\mathrm{A/V^2}} = 1.953\ \mathrm{mA}.$$
  取 $I_{SS} = 100\ \mu\mathrm{A}$（每支路 $I_D = 50\ \mu\mathrm{A}$），得 $W/L = 19.53 \approx 20$，即 $W/L = 20\ \mu\mathrm{m}/1\ \mu\mathrm{m}$（此时 $g_m = 316.2\ \mu\mathrm{S}$，相对目标偏差 $+1.2\%$）。电流镜负载 M17–M18 取 $W/L = 5\ \mu\mathrm{m}/1\ \mu\mathrm{m}$，尾电流源 M19 取 $W/L = 20\ \mu\mathrm{m}/1\ \mu\mathrm{m}$。（若改用 n 沟道输入对，则需 $(W/L)I_{SS} = g_m^2/K'_N = 0.888\ \mathrm{mA}$，例如 $I_{SS} = 100\ \mu\mathrm{A}$ 时 $W/L \approx 9$，$g_m = 314.6\ \mu\mathrm{S}$。）
- **闭环增益**：电流放大器电流增益为 $A_o = 0.1$，注入电流 $i_o = g_m v_{id}$ 取代 $v_{in}/R_1$（在 $r_i \ll A_o R_2$ 且 $r_{out} \gg r_i$ 条件下）：
  $$A_v = -g_m R_2 \frac{A_o}{1+A_o} = -(312.5\ \mu\mathrm{S})(352\ \mathrm{k\Omega})\frac{0.1}{1.1} = -10$$
  （二极管连接侧输入管 M15 的栅极为反相输入端，M16 的栅极为同相输入端），同时将输入端变为高阻差分输入。
- **检验**：
  - 输出电阻：$r_{out} = r_{ds16}\|r_{ds18} = 1/[(\lambda_N + \lambda_P)(50\ \mu\mathrm{A})] = 1/[(0.09\ \mathrm{V^{-1}})(50\ \mu\mathrm{A})] = 222\ \mathrm{k\Omega} \gg 451\ \Omega$，因此 $i_o$ 几乎全部流入电流放大器（计入有限 $r_i = 451\ \Omega$ 与 $r_{out} = 222\ \mathrm{k\Omega}$ 时，$g_m = 312.5\ \mu\mathrm{S}$ 对应 $A_v = -9.85$，$g_m = 316.2\ \mu\mathrm{S}$ 对应 $A_v = -9.97$）。
  - 直流相容性：$v_{id} = 0$ 时 p 沟道与 n 沟道支路电流均为 $50\ \mu\mathrm{A}$，向电流放大器输入节点注入的静态直流电流标称为零。该节点在 $-1.7\ \mathrm{V}$ 时，M18 的 $V_{DS} = 1.3\ \mathrm{V} > V_{ov} = 0.43\ \mathrm{V}$（饱和）；输入接近 $0\ \mathrm{V}$ 时公共源极电位约为 $+1.02\ \mathrm{V}$，故 M15–M16 的 $V_{SD} \approx 2.7$–$2.9\ \mathrm{V} > V_{ov} = 0.32\ \mathrm{V}$（饱和），尾电流源 M19 的 $V_{SD} \approx 1.98\ \mathrm{V} > V_{ov} = 0.45\ \mathrm{V}$（饱和）。若采用 n 沟道输入对，为保证输出侧输入管饱和，输入共模电平须保持在约 $-1.0\ \mathrm{V}$ 以下。

## 评分说明

接受任何采用电流镜负载差分对、以正确的单管全跨导公式 $g_m = \sqrt{K'(W/L)I_{SS}}$ 推得且使 $g_m = 312.5\ \mu\mathrm{S}$（$\pm 5\%$）的设计，只要偏置电流与器件尺寸前后一致即可。

- **+2 分**：正确求得目标跨导 $g_m = 1/R_1 = 312.5\ \mu\mathrm{S}$，正确写出 $g_m = \sqrt{K'(W/L)I_{SS}}$，给出一组前后一致的偏置电流与器件尺寸，并将电流镜输出端漏极接到电流放大器输入节点；给出直流工作点相容性、输入共模范围或输出电阻检验属于加分项。
- **+1 分**：目标 $g_m$ 与设计思路正确，但在 $g_m$ 表达式中遗漏 $\sqrt{2}$ 因子（例如把单管电流误作 $I_{SS}$ 而非 $I_{SS}/2$），或未给出电流镜负载管/尾电流源管的器件级尺寸。
- **0 分**：仅正确写出目标 $g_m = 1/R_1 = 312.5\ \mu\mathrm{S}$，未完成一致的器件尺寸设计。
- **−2 分（作为结论断言）**：将目标跨导取为 $g_m = 1/(2R_1)$，误用其他 $R_1$ 值（如 $10\ \mathrm{k\Omega}$）计算 $1/R_1$，或将电流镜负载差分对的输出电流误作 $g_m v_{id}/2$ 并据此定尺寸。
