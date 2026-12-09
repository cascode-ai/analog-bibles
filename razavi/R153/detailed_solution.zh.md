# 详细步骤 - R153

**思路：** 当晶体管不流过电流时，对应的输出达到 $V_{DD}$；输出最多只能下降到使输入晶体管离开饱和区为止，即比其栅极低一个阈值电压（threshold voltage）。计算这个下限（计入体效应），再求差值。

### 第 1 步 — 限制每个输出的因素

$X$ 点的输出为 $V_X = V_{DD} - R_DI_{D1}$。

上限： $I_{D1} \ge 0$，所以 $V_X \le V_{DD}$；电阻负载本身没有饱和条件，因此上限就是整个电源电压 $V_{DD} = 3$ V，在电流完全被导向另一边时达到。

下限： $M_1$ 必须保持饱和：

$$
\begin{aligned}
V_{DS1} &\ge V_{GS1} - V_{TH1}\\
V_X - V_P &\ge V_{in1} - V_P - V_{TH1}\\
V_X &\ge V_{in1} - V_{TH1}.
\end{aligned}
$$

$V_P$ 被消去：漏极最低可以降到比栅极低一个阈值电压。按图 4.11 所示的小输入摆幅近似，取 $V_{in1} \approx V_{in,CM} = 1.2$ V，

$$V_{out,min} = V_{in,CM} - V_{TH1},$$

其中 $V_{TH1}$ 包含体效应。估算摆幅时，在饱和边界式中采用静态阈值，并忽略输入摆动及其引起的 $V_P$、$V_{TH1}$ 变化对该边界的影响。

### 第 2 步 — 输入器件的过驱动电压

静态平衡时，两管匹配，各流过 $I_D=I_{SS}/2$。采用饱和区平方律 $I_D=\beta V_{ov}^2/2$，其中 $\beta=\mu_nC_{ox}(W/L)$、$V_{ov}=V_{GS}-V_{TH}$，并在本直流摆幅估算中忽略沟道长度调制（$\lambda=0$）。由表 2.1（$\mu_n=350\ \mathrm{cm^2/(V\cdot s)}$、$t_{ox}=9\ \mathrm{nm}$），$C_{ox}=\varepsilon_{ox}/t_{ox}=3.9(8.854\times10^{-12}\ \mathrm{F/m})/(9\times10^{-9}\ \mathrm{m})\approx3.84\ \mathrm{fF/\mu m^2}$，得 $\mu_n C_{ox}\approx134\ \mu\mathrm{A/V^2}$。

每个器件流过 $I_{SS}/2 = 0.25$ mA，$W/L = 50/0.5 = 100$：

$$
\begin{aligned}
\mu_nC_{ox}\frac{W}{L} &= (134\ \mu\mathrm{A/V^2})(100) = 13.4\ \mathrm{mA/V^2},\\
V_{ov1} &= \sqrt{\frac{2I_{D1}}{\mu_nC_{ox}(W/L)}} = \sqrt{\frac{2(0.25\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}}} = \sqrt{0.0373\ \mathrm{V^2}} = 0.193\ \mathrm{V}.
\end{aligned}
$$

### 第 3 步 — 尾节点电压与计入体效应的阈值

按标准 NMOS 衬底接地，静态平衡时 $V_{SB1}=V_P$，栅源电压为 $V_{in,CM}-V_P$。由此得到

$$
\begin{aligned}
V_P&=V_{in,CM}-V_{TH1}-V_{ov1},\\
V_{TH1}&=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_P}-\sqrt{2|\phi_F|}\right).
\end{aligned}
$$

这两个方程相互耦合，因此从 $V_P = 0.25$ V 开始迭代：

$$
\begin{aligned}
V_{TH1} &= 0.7 + 0.45\left(\sqrt{1.15} - 0.9487\right) = 0.7 + 0.45(1.0724 - 0.9487) = 0.7557\ \mathrm{V},\\
V_P &= 1.2 - 0.193 - 0.7557 = 0.2512\ \mathrm{V}.
\end{aligned}
$$

以 $V_P = 0.2512$ V 重复一次：

$$V_{TH1} = 0.7 + 0.45\left(\sqrt{1.1512} - 0.9487\right) = 0.7559\ \mathrm{V}, \qquad V_P = 0.2510\ \mathrm{V}.$$

所以 $V_P \approx 0.251$ V，$V_{TH1} \approx 0.756$ V：体效应使阈值升高约 56 mV。

### 第 4 步 — 输出范围

下限：

$$V_{out,min} = V_{in,CM} - V_{TH1} = 1.2\ \mathrm{V} - 0.756\ \mathrm{V} = 0.444\ \mathrm{V}.$$

上限： $V_{out,max} = V_{DD} = 3$ V。

单端摆幅（每个输出）：

$$V_{out,max} - V_{out,min} = 3\ \mathrm{V} - 0.444\ \mathrm{V} = 2.56\ \mathrm{V}\ \text{峰峰值}.$$

差分摆幅： 在此近似下，尾电流全转向时，一端为 3 V，另一端为 0.444 V。输入反向时两端互换，故 $V_X-V_Y$ 介于 $-2.556$ V 和 $+2.556$ V 之间。

$$\Delta V_{\rm diff,pp}=2(V_{out,max}-V_{out,min})=2(2.556\ \mathrm{V})\approx5.11\ \mathrm{V}\ \text{峰峰值}.$$

这要求输出共模电平位于允许范围的中间，

$$V_{out,CM}=\frac{V_{DD}+V_{out,min}}{2}=\frac{3.000\ \mathrm{V}+0.444\ \mathrm{V}}{2}\approx1.72\ \mathrm{V}.$$

静态平衡时 $V_{out,CM}=V_{DD}-R_DI_{SS}/2$，因此 $R_D=(V_{DD}-V_{out,CM})/(I_{SS}/2)=(1.278\ \mathrm{V})/(0.25\ \mathrm{mA})\approx5.11$ kΩ。验算得导通侧输出 $V_{DD}-R_DI_{SS}\approx0.444$ V。另一侧支路电流趋于零时，输出达到 $V_{DD}$。

不考虑体效应时（$V_{TH1} = 0.7$ V）：$V_{out,min} = 0.5$ V，单端摆幅为 2.5 V，差分摆幅为 5.0 V。因此体效应反而使允许的摆幅略有增大（约 2 %）：阈值越高，漏极就能比栅极降得越低。另外，尾电流管的电压余度（headroom）$V_P \approx 0.25$ V 限制的是输入共模范围，而不是输出摆幅。

### 结果

采用静态阈值近似时，电阻负载输出范围为 0.444–3 V。由第 4 步可得，单端峰峰值为 2.56 V，差分峰峰值为 5.11 V。

**常见错误：** 把下限取为 $V_{in,CM} - V_{GS1} = V_P \approx 0.25$ V，或者取为过驱动电压（0.19 V）。饱和条件允许漏极降到比栅极低一个阈值电压，即 $V_{in,CM} - V_{TH1}$。

**常见错误：** 把摆幅的上限限制为 $V_{DD} - V_{TH}$，或比 $V_{DD}$ 低某个过驱动电压。对于电阻负载，晶体管截止时输出就直接达到 $V_{DD}$。

**常见错误：** 对 $M_1$ 使用 $V_{TH0} = 0.7$ V，而它的源极比接地的衬底高约 0.25 V。这样会把下限算成 0.5 V 而不是 0.444 V，使每个输出的摆幅被低估 56 mV。
