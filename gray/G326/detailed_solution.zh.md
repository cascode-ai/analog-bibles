# 详细步骤 - G326

先依据双极点环路增益模型由 45° 相位裕度要求确定负载电容 $C_L$，再求该单级套筒式共源共栅运放在大信号差模驱动下可向 $C_L$ 提供的最大电流；在 1:1 匹配电流镜负载和 MOSFET 栅极反馈结构下，上升和下降两个方向均由全部尾电流 $I_{\text{TAIL}}$ 对 $C_L$ 充放电。

### 第 1 步 — 45° 相位裕度所需的负载电容

输出电容以 $C_L$ 为主、输出电阻为 $R_o$，故输出节点形成主极点 $p_1 \approx -1/(R_o C_L)$；低频差模增益为 $a_0 = g_{m1} R_o \gg 1$（输入对管 $M_1$–$M_2$ 与 1:1 电流镜 $M_3$–$M_4$ 给出短路跨导 $G_m = g_{m1}$）。在单位增益负反馈（$f = 1$）下，双极点环路增益为
$$
T(s) = a(s) = \frac{a_0}{(1 + s/|p_1|)(1 + s/|p_2|)}.
$$
在 $\omega \gg |p_1|$ 时，主极点贡献 $-90^\circ$ 相移，环路增益简化为
$$
T(j\omega) \approx \frac{a_0 |p_1|}{j\omega(1 + j\omega/|p_2|)} = \frac{g_{m1}/C_L}{j\omega(1 + j\omega/|p_2|)}, \qquad \angle T(j\omega) \approx -90^\circ - \tan^{-1}\!\left(\frac{\omega}{|p_2|}\right).
$$
其中次极点 $|p_2| = 200\ \mathrm{Mrad/s}$ 来自内部节点，与 $C_L$ 无关。45° 相位裕度（$\angle T(j\omega_{gc}) = -135^\circ$）要求 $\tan^{-1}(\omega_{gc}/|p_2|) = 45^\circ$，即增益穿越频率为 $\omega_{gc} = |p_2|$。

- **标准波特渐近线法则**：忽略 $p_2$ 在 $\omega = |p_2|$ 处的 $-3\ \mathrm{dB}$ 幅度衰减，令渐近单位增益频率 $\omega_u \approx g_{m1}/C_L$ 等于 $|p_2|$：
$$
C_L = \frac{g_{m1}}{|p_2|} = \frac{0.3\ \mathrm{mA/V}}{2\times 10^8\ \mathrm{rad/s}} = 1.5\ \mathrm{pF}.
$$
（取 $C_L = 1.5\ \mathrm{pF}$ 时，真实穿越频率略低于 $|p_2|$，为 $\omega_{gc} \approx 157\ \mathrm{Mrad/s}$，对应实际相位裕度约 $51.8^\circ$。）
- **精确双极点穿越条件**（$a_0 \gg 1$）：计入 $\omega_{gc} = |p_2|$ 处的幅度因子 $|1 + j\omega_{gc}/|p_2|| = \sqrt{2}$，得
$$
|T(j|p_2|)| \approx \frac{g_{m1}/C_L}{|p_2|\sqrt{1 + 1^2}} = \frac{g_{m1}}{\sqrt{2}\,C_L |p_2|} = 1 \quad\Rightarrow\quad C_L = \frac{g_{m1}}{\sqrt{2}\,|p_2|} = \frac{1.5\ \mathrm{pF}}{\sqrt{2}} \approx 1.061\ \mathrm{pF}\ (\approx 1.06\ \mathrm{pF}).
$$

### 第 2 步 — 压摆时的输出电流

大差模输入使输入对管中一管截止，全部 $I_{\text{TAIL}}$ 流过另一管。由于单位增益反馈线仅接至高阻抗的 $M_2$ 栅极（`in−`），反馈支路不从输出端抽取电流，全部输出电流都对 $C_L$ 充放电：

- **$M_1$ 截止（$V_{\text{in}+} \ll V_{\text{in}-}$）**：$M_2$ 流过全部 $I_{\text{TAIL}}$，而 $M_1$–$M_{1A}$、$M_{3A}$–$M_3$ 及镜像支路 $M_4$–$M_{4A}$ 均无电流，因此 $M_2$–$M_{2A}$ 从输出端抽出 $I_{\text{TAIL}}$（$I_o = -I_{\text{TAIL}}$）。
- **$M_2$ 截止（$V_{\text{in}+} \gg V_{\text{in}-}$）**：$M_1$–$M_{1A}$ 将全部 $I_{\text{TAIL}}$ 送入 $M_{3A}$–$M_3$，1:1 电流镜 $M_3$–$M_4$ 复制该电流，使 $M_4$–$M_{4A}$ 向输出端注入 $I_{\text{TAIL}}$，同时 $M_2$–$M_{2A}$ 不抽取电流（$I_o = +I_{\text{TAIL}}$）。

因此最大输出电流在上升和下降两个方向上对称地限制为 $\pm I_{\text{TAIL}}$（假定输出摆幅内导通器件保持在饱和区）。

### 第 3 步 — 压摆率

采用标准波特渐近线结果 $C_L = 1.5\ \mathrm{pF}$ 时：
$$
\mathrm{SR} = \left|\frac{dV_o}{dt}\right|_{\max} = \frac{I_{\text{TAIL}}}{C_L} = \frac{0.5\ \mathrm{mA}}{1.5\ \mathrm{pF}} = 3.33\times 10^8\ \mathrm{V/s} \approx 333\ \mathrm{V/\mu s},
$$
输出上升与下降时相同。若采用未舍入的精确穿越值 $C_L = g_{m1}/(\sqrt{2}\,|p_2|) \approx 1.0607\ \mathrm{pF}$，则压摆率为
$$
\mathrm{SR} = \frac{I_{\text{TAIL}}}{C_L} = \frac{\sqrt{2}\,I_{\text{TAIL}}|p_2|}{g_{m1}} = \frac{0.5\ \mathrm{mA}}{1.0607\ \mathrm{pF}} \approx 471\ \mathrm{V/\mu s}.
$$
