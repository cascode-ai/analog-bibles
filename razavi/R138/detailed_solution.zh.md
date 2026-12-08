# 详细步骤 - R138

**思路：** 电平移位量等于跟随器的栅源电压，$V_{GS1} = V_{in} - V_{out} = 1$ V。计入体效应后，$M_1$ 在设计点（$V_{out} = 1.5$ V）的阈值电压（threshold voltage）只留下很小的过驱动电压，因此 $M_1$ 必须非常宽；$M_2$ 的源极接地，其尺寸与不计体效应时相同。对于最小输入，先求出 $M_2$ 退出饱和时的输出电平，再在该电平下重新计算 $M_1$ 的阈值电压。

### 第 1 步 — 设计点

由 $V_{in} = 2.5$ V 和 $V_{in} - V_{out} = 1$ V 得

$$V_{out} = 1.5\ \mathrm{V},\qquad V_{GS1} = 1\ \mathrm{V},\qquad V_{GS2} = V_{GS1} + 0.5\ \mathrm{V} = 1.5\ \mathrm{V} = V_b.$$

### 第 2 步 — 计入体效应的 $M_1$ 阈值电压

按题意沿用 (a) 的 $I_D=0.5\ \mathrm{mA}$、$V_{GS2}-V_{GS1}=0.5\ \mathrm V$ 和 $\lambda=0$。题干把 $\gamma$ 的单位印为 $\mathrm{V^{-1}}$。阈值公式中根号差的单位是 $\mathrm{V^{1/2}}$，因此与表 2.1 的 GAMMA 定义一致，应使用 $\gamma=0.45\ \mathrm{V^{1/2}}$。

$V_{SB1} = V_{out} = 1.5$ V：

$$
\begin{aligned}
V_{TH1} &= V_{TH0} + \gamma\left(\sqrt{2|\phi_F| + V_{SB1}} - \sqrt{2|\phi_F|}\right),\\
\sqrt{0.9 + 1.5} &= \sqrt{2.4} = 1.5492\ \mathrm{V^{1/2}},\qquad \sqrt{0.9} = 0.9487\ \mathrm{V^{1/2}},\\
V_{TH1} &= 0.7 + 0.45\,(1.5492 - 0.9487) = 0.7 + 0.45\times0.6005 = 0.7 + 0.2702 = 0.9702\ \mathrm{V},
\end{aligned}
$$

比 $V_{TH0}$ 高 0.27 V。

### 第 3 步 — $M_1$ 的尺寸

由表 2.1，$\mu_n=350\ \mathrm{cm^2/(V\cdot s)}=0.035\ \mathrm{m^2/(V\cdot s)}$，$t_{ox}=9\ \mathrm{nm}$。用 $C_{ox}\simeq3.9\varepsilon_0/t_{ox}$ 得 $\mu_nC_{ox}\simeq134.29\ \mu\mathrm{A/V^2}$，手算可取约 $134\ \mu\mathrm{A/V^2}$。

$$V_{ov1} = V_{GS1} - V_{TH1} = 1 - 0.9702 = 0.0298\ \mathrm{V},$$

$$\left(\frac{W}{L}\right)_1 = \frac{2I_D}{\mu_nC_{ox}V_{ov1}^2} = \frac{2(0.5\ \mathrm{mA})}{(134\ \mu\mathrm{A/V^2})(0.0298\ \mathrm{V})^2} = \frac{1\ \mathrm{mA}}{(134\ \mu\mathrm{A/V^2})(8.86\times10^{-4}\ \mathrm{V^2})} \approx 8.4\times10^3 .$$

若 $L = 0.5$ μm，则 $W \approx 4.2$ mm，约为不计体效应时所需的 41.5 μm 的 100 倍。

- 过驱动约为 30 mV，且 $W/L\propto V_{ov1}^{-2}$。阈值变化几毫伏就会使所算宽长比显著改变。
- 过驱动电压只有 30 mV 时，器件接近弱反型，此时平方律不再准确。实际中会放宽指标（接受较小的移位量，或者在有隔离阱的工艺中把 $M_1$ 的衬底接到其源极）；在本题的模型范围内，答案为 $\approx 8.4\times10^3$。

### 第 4 步 — $M_2$ 的尺寸

$M_2$ 的源极和衬底都接地，因此 $V_{TH2} = 0.7$ V：

$$
\begin{aligned}
V_{ov2} &= V_{GS2} - V_{TH2} = 1.5 - 0.7 = 0.8\ \mathrm{V},\\
\left(\frac{W}{L}\right)_2 &= \frac{2(0.5\ \mathrm{mA})}{(134\ \mu\mathrm{A/V^2})(0.8\ \mathrm{V})^2} = \frac{1\ \mathrm{mA}}{85.76\ \mu\mathrm{A}} = 11.7,
\end{aligned}
$$

与不计体效应时相同（例如 5.8/0.5），$V_b = 1.5$ V。

### 第 5 步 — 使 $M_2$ 保持饱和的最小输入

$M_2$ 在 $V_{DS2} = V_{out} \ge V_{ov2} = 0.8$ V 时饱和，因此最低输出为 0.8 V。此时 $M_2$ 仍强制电流为 0.5 mA，因此 $M_1$ 保持 $V_{ov1} = 0.0298$ V，但由于其源极已下降到 0.8 V，其阈值电压较低：

$$
\begin{aligned}
\sqrt{0.9 + 0.8} &= \sqrt{1.7} = 1.3038\ \mathrm{V^{1/2}},\\
V_{TH1}(V_{SB} = 0.8\ \mathrm{V}) &= 0.7 + 0.45\,(1.3038 - 0.9487) = 0.7 + 0.45\times0.3552 = 0.7 + 0.1598 = 0.8598\ \mathrm{V},\\
V_{GS1} &= V_{TH1} + V_{ov1} = 0.8598 + 0.0298 = 0.8896\ \mathrm{V},\\
V_{in,min} &= V_{out} + V_{GS1} = 0.8 + 0.8896 \approx 1.69\ \mathrm{V}.
\end{aligned}
$$

若不计体效应，最小输入将为 $0.8 + 1.0 = 1.8$ V。计入体效应后，跟随器的 $V_{GS}$ 随其源极下降而减小，因此移位量并不恒定：$V_{in} = 2.5$ V 时为 1 V，而 $V_{in} = 1.69$ V 时只有 0.89 V（跟随器的小信号增益小于 1）。低于 1.69 V 时，$M_2$ 进入线性区（triode region），电流降到 0.5 mA 以下。

$M_1$ 始终保持饱和：$V_{DS1} = 3 - V_{out} \ge 1.5$ V $\gg V_{ov1} = 0.03$ V ✓。

### 结果

- $(W/L)_1 = \dfrac{2I_D}{\mu_nC_{ox}(V_{GS1} - V_{TH1})^2} \approx 8.4\times10^3$（例如 $L = 0.5$ μm 时 $W \approx 4.2$ mm），因为在 $V_{SB} = 1.5$ V 时 $V_{TH1} = 0.970$ V，只留下 30 mV 的过驱动电压。
- $(W/L)_2 \approx 11.7$（不变；$V_b = 1.5$ V，没有体效应）。
- 使 $M_2$ 保持饱和的最小输入：$V_{out} = 0.8$ V，$V_{TH1} = 0.860$ V，$V_{GS1} = 0.890$ V，因此 $V_{in,min} \approx 1.69$ V。
