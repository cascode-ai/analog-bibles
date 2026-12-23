# 详细步骤 - R465

**思路。** 衬底驱动（bulk-driven）差分对的小信号增益幅值为 $|A_v| = g_{mb1}(r_{O1}\parallel r_{O3}) = \eta\,g_{m1}(r_{O1}\parallel r_{O3})$。漏极电流保持恒定时，$g_{m1}$ 和各 $r_O$ 都不变，因此增益只通过 $\eta$ 变化，而 $\eta$ 取决于阱与源极之间的电压，也就是输入共模电平。

### 第 1 步 — 恒定电流下衬底驱动差分对的增益

假设 $M_1$–$M_4$ 对称匹配且均工作在饱和区，源-阱结电流可忽略。由于 $M_1$ 和 $M_2$ 的源极接交流地（$V_{DD}$）、栅极接 $V_{b1}$（对差模信号为交流地），每一半电路独立工作。n 阱电压的微小升高 $v_w$ 使 $V_{BS}$ 和 $|V_{TH}|$ 增大，从而使 PMOS 源漏电流减小 $g_{mb}v_w$，其中

$$g_{mb} = \eta\,g_m, \qquad \eta = \frac{\partial|V_{TH}|}{\partial V_{BS}} .$$

每个阱驱动其自身的漏极，负载为 $r_{O1}\parallel r_{O3}$，故 $v_{d1}/v_{w1} = -g_{mb1}(r_{O1}\parallel r_{O3})$，取 $v_{in} = v_{w1} - v_{w2}$、$v_{out} = v_{d1} - v_{d2}$ 时，差模增益幅值为

$$|A_v| = g_{mb1}(r_{O1}\parallel r_{O3}) = \eta\,g_{m1}(r_{O1}\parallel r_{O3}).$$

为了在 $V_{in,CM}$ 变化时使漏极电流保持在设计值 $I_D$，可固定 $V_{b2}$（由 $M_3$、$M_4$ 设定偏置电流 $I_D$），并由共模反馈（CMFB）调节 $V_{b1}$，使 $V_{SG1,2} - |V_{TH1,2}|$ 保持不变且 $V_{out,CM}$ 稳定。（相反，若固定 $V_{b1}$ 而把共模反馈作用在 $V_{b2}$ 上，则会迫使 $I_{D3,4}$ 随变化中的 $I_{D1,2}$ 一起改变，无法保持 $I_D$ 恒定；见第 4 步。）在 $I_D$（及 $V_{out,CM}$）恒定时，$g_{m1} = \sqrt{2\mu_pC_{ox}(W/L)_1I_D}$、$r_{O1} = 1/(\lambda_pI_D)$ 和 $r_{O3} = 1/(\lambda_nI_D)$ 都是常数。

### 第 2 步 — $\eta$ 如何依赖于输入共模电平

由 PMOS 体效应公式（$V_{BS} = V_B - V_S > 0$ 表示 p+ 源极与 n 阱结处于反向偏置）

$$|V_{TH}| = |V_{TH0}| + \gamma\left(\sqrt{2|\phi_F| + V_{BS}} - \sqrt{2|\phi_F|}\right)$$

对 $V_{BS}$ 求导：

$$\eta = \frac{\partial|V_{TH}|}{\partial V_{BS}} = \gamma\cdot\frac{1}{2\sqrt{2|\phi_F| + V_{BS}}} = \frac{\gamma}{2\sqrt{2|\phi_F| + V_{BS}}} .$$

源极位于 $V_{DD}$，阱位于 $V_{in,CM}$，因此 $V_{BS} = V_{in,CM} - V_{DD}$，并且

$$\eta = \frac{\gamma}{2\sqrt{2|\phi_F| + V_{in,CM} - V_{DD}}} = \frac{0.4\ \mathrm{V^{1/2}}}{2\sqrt{0.8\ \mathrm{V} + V_{in,CM} - V_{DD}}} = \frac{0.2\ \mathrm{V^{1/2}}}{\sqrt{0.8\ \mathrm{V} + V_{in,CM} - V_{DD}}} .$$

因此在 $I_D$ 恒定时，

$$|A_v| \propto \eta \propto \frac{1}{\sqrt{0.8\ \mathrm{V} + V_{in,CM} - V_{DD}}} .$$

### 第 3 步 — 变化的方向与大小

升高 $V_{in,CM}$ 会增大阱-源结的反向偏置，使耗尽区（depletion region）变宽，因此阈值电压（threshold voltage）对阱电压**变得不那么敏感**：$\eta$ 和增益都减小。把 $V_{in,CM}$ 降到 $V_{DD}$ 以下（轻微正向偏置）则会使它们增大。

以 $V_{in,CM} = V_{DD}$ 时的增益为基准归一化（按未舍入中间值计算，$|A_v|/|A_{v0}| = \eta/\eta_0 = \sqrt{0.8\ \mathrm{V}/(0.8\ \mathrm{V} + V_{BS})}$）：

| $V_{in,CM} - V_{DD}$ | $2\lvert\phi_F\rvert + V_{BS}$ | $\eta$ | 相对增益 |
|---|---|---|---|
| −0.3 V | 0.5 V | 0.283 | 1.26 |
| −0.2 V | 0.6 V | 0.258 | 1.15 |
| −0.1 V | 0.7 V | 0.239 | 1.07 |
| 0 | 0.8 V | 0.224 | 1.00 |
| +0.5 V | 1.3 V | 0.175 | 0.78 |
| +1.0 V | 1.8 V | 0.149 | 0.67 |

例如，在 $V_{in,CM} = V_{DD} - 0.3\ \mathrm{V}$ 时：

$$\eta = \frac{0.4\ \mathrm{V^{1/2}}}{2\sqrt{0.8\ \mathrm{V} - 0.3\ \mathrm{V}}} = \frac{0.2\ \mathrm{V^{1/2}}}{\sqrt{0.5\ \mathrm{V}}} \approx 0.283, \qquad \frac{\eta}{\eta_0} = \sqrt{\frac{0.8}{0.5}} \approx 1.26 .$$

表中的负值表示源-阱结处于轻微正向偏置，只有在其结电流可以忽略时才可用（最多几百毫伏）；正值（$V_{in,CM} > V_{DD}$）仅在允许输入电平高于 $V_{DD}$ 时适用（使源-阱结反偏，同时由 $V_{b1}$ 保持 $M_1$、$M_2$ 饱和）。

对数灵敏度为

$$\frac{d\ln|A_v|}{dV_{in,CM}} = -\frac{1}{2\left(2|\phi_F| + V_{in,CM} - V_{DD}\right)},$$

在 $V_{in,CM} = V_{DD}$ 时为 $-1/(2\times 0.8\ \mathrm{V}) = -0.625\ \mathrm{V^{-1}}$：即每 $100\ \mathrm{mV}$ 增益变化约 $-6.25\,\%$；相对 $V_{DD}$ 处，在 $V_{DD} - 0.3\ \mathrm{V}$ 时升高 $+26\,\%$，在 $V_{DD} + 0.5\ \mathrm{V}$ 时降低 $-22\,\%$（在 $300\text{–}500\ \mathrm{mV}$ 范围内变化约 $20\text{–}26\,\%$）。

### 第 4 步 — 后果

- 放大器的增益精度取决于输入共模电平所处的位置。
- 当差分输入较大时，每个阱围绕 $V_{in,CM}$ 的摆幅都相当大，因此每一半电路的增量增益都随其瞬时阱电压而变化，从而引起谐波失真。
- （超出恒定电流假设的情况：若 $V_{SG}$ 固定且由作用于 $V_{b2}$ 的共模反馈维持 $I_{D3} = I_{D1} = I_D$ 随 $V_{in,CM}$ 变化，则升高 $V_{in,CM}$ 还会使 $|V_{TH}|$ 增大，$|V_{OV}| = V_{SG} - |V_{TH}|$ 与 $I_D$ 减小。由于 $g_{m1}(r_{O1}\parallel r_{O3}) = \frac{2I_D}{|V_{OV}|}\cdot\frac{1}{(\lambda_p+\lambda_n)I_D} = \frac{2}{(\lambda_p+\lambda_n)|V_{OV}|} \propto 1/|V_{OV}|$，有 $|A_v| \propto \eta/|V_{OV}|$。令 $X = 0.8\ \mathrm{V} + V_{in,CM} - V_{DD}$，并利用 $d|V_{OV}|/dV_{in,CM} = -d|V_{TH}|/dV_{BS} = -\eta$，可得
  $$\frac{d\ln|A_v|}{dV_{in,CM}} = -\frac{1}{2X} + \frac{\eta}{|V_{OV}|} = -\frac{1}{2X} + \frac{\gamma}{2\sqrt{X}\,|V_{OV}|}.$$
  因此 $g_{m1}(r_{O1}\parallel r_{O3})$ 的增大与 $\eta$ 的下降方向相反，当过驱动电压较小时——$|V_{OV}| < \gamma\sqrt{X}$，例如 $V_{in,CM} = V_{DD}$ 时 $|V_{OV}| < 0.4\sqrt{0.8} \approx 0.36\ \mathrm{V}$——净变化趋势甚至会反转，$|A_v|$ 随 $V_{in,CM}$ 升高而增大。）

### 结果

$$|A_v| = \eta\,g_{m1}(r_{O1}\parallel r_{O3}), \qquad \eta = \frac{\gamma}{2\sqrt{2|\phi_F| + V_{in,CM} - V_{DD}}},$$

因此在漏极电流恒定时，增益按 $1/\sqrt{0.8\ \mathrm{V} + V_{in,CM} - V_{DD}}$ 变化。当 $V_{in,CM}$ 升高（阱的反向偏置增大）时增益**减小**，当 $V_{in,CM}$ 降到 $V_{DD}$ 以下时增益**增大**：$V_{DD} - 0.3\ \mathrm{V}$ 时 $\eta \approx 0.283$（约 $0.28$，$+26\,\%$），$V_{DD}$ 时为 $0.224$（约 $0.22$），$V_{DD} + 0.5\ \mathrm{V}$ 时为 $0.175$（约 $0.18$，$-22\,\%$），在 $300\text{–}500\ \mathrm{mV}$ 范围内变化约 $20\text{–}26\,\%$。

**常见错误。** 因为电流恒定，就断定增益与输入共模电平无关。电流恒定只固定了 $g_m$ 和 $r_O$，而 $\eta$ 仍取决于阱与源极之间的电压。

**常见错误。** 因为反向偏置增大会使 $|V_{TH}|$ 增大，就把变化方向弄反。增益取决于**斜率** $\partial|V_{TH}|/\partial V_{BS}$，而它随反向偏置的增大而减小。
