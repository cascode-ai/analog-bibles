# 详细步骤 - G279

以运放的受控电压源 $a_v v_x$（其中 $v_x = v_+ - v_- = v_i - v_o$）为参考受控源。先在 $v_i = 0$ 时求回归比 $\mathcal{R}$，再求渐近增益 $A_\infty$ 和直接馈通 $d$，最后在输入、输出两端口应用布莱克曼阻抗公式。由于 MOS 栅极在低频下不取信号电流，$R_o$ 中始终没有信号电流，栅极电压恒等于受控源的值（$a_v v_x$，或在测试时等于 $v_t$）。

### 第 1 步 — 跟随器参数

设 NMOS 源极跟随器工作在饱和区，由平方律得跨导

$$
g_m = \sqrt{2k'(W/L)I_D} = \sqrt{2(180\ \mu\mathrm{A/V^2})(100)(0.5\ \mathrm{mA})} = 4.2426\ \mathrm{mA/V} \approx 4.243\ \mathrm{mA/V}.
$$

体跨导（body transconductance）为 $g_{mb} = g_m\gamma/(2\sqrt{2|\phi_f| + V_{SB}})$，工作点处 $V_{SB} = 0$，故

$$
g_{mb} = \frac{g_m\gamma}{2\sqrt{2|\phi_f|}} = \frac{(4.2426\ \mathrm{mA/V})(0.3\ \mathrm{V^{1/2}})}{2\sqrt{0.6\ \mathrm{V}}} = 0.8216\ \mathrm{mA/V} \approx 0.822\ \mathrm{mA/V}.
$$

衬底接地时（$v_{bs} = -v_o$）且 $r_o = \infty$，流入输出节点的跟随器小信号漏源电流为 $i_d = g_m v_{gs} + g_{mb} v_{bs} = g_m(v_g - v_o) - g_{mb}v_o$。输出节点还经 $R_i = 1\ \mathrm{M\Omega}$（$1/R_i = 0.0010\ \mathrm{mA/V}$）连到同相输入端。

### 第 2 步 — 回归比

令 $v_i = 0$，用独立测试电压 $v_t$ 代替 $a_v v_x$，故 $v_g = v_t$。在输出节点列 KCL（电流源 $I_D$ 理想，$r_o = \infty$；$R_i$ 接到接地的同相输入端），并保留未舍入中间值：

$$
g_m(v_t - v_o) = g_{mb}v_o + \frac{v_o}{R_i} \quad\Rightarrow\quad v_o = v_t\,\frac{g_m}{g_m + g_{mb} + 1/R_i} = 0.83760\,v_t .
$$

于是 $v_x = v_+ - v_- = -v_o$，返回电压为 $v_r = a_v v_x = -a_v(0.83760)v_t$，因此回归比为

$$
\mathcal{R} = -\frac{v_r}{v_t} = \frac{a_v\,g_m}{g_m + g_{mb} + 1/R_i} = 837.60 \approx 838 .
$$

### 第 3 步 — 闭环增益

当 $a_v \to \infty$ 时，为保持栅极和输出电压有限，必有 $v_x = v_i - v_o \to 0$，故 $A_\infty = 1$。当 $a_v = 0$ 时栅极交流接地（$v_g = 0$），$v_i$ 只能经 $R_i$ 到达输出端：

$$
d = \left.\frac{v_o}{v_i}\right|_{a_v=0} = \frac{1/R_i}{g_m + g_{mb} + 1/R_i} = 1.974\times10^{-4} \approx 1.97\times10^{-4}.
$$

$$
\frac{v_o}{v_i} = A_\infty\frac{\mathcal{R}}{1+\mathcal{R}} + \frac{d}{1+\mathcal{R}} = (1)\frac{837.60}{838.60} + \frac{1.974\times10^{-4}}{838.60} = 0.99881 \approx 0.9988 .
$$

### 第 4 步 — 输入电阻（布莱克曼公式）

由布莱克曼阻抗公式，$R_{in} = R_{in}(a_v{=}0)\,\frac{1+\mathcal{R}(\text{short})}{1+\mathcal{R}(\text{open})}$。$a_v = 0$（$v_g = 0$）时，$v_i$ 看到 $R_i$ 与跟随器栅极接地时的输出电阻 $1/(g_m + g_{mb}) = 197.46\ \Omega$ 串联：

$$
R_{in}(a_v{=}0) = R_i + \frac{1}{g_m + g_{mb}} = 1.000197\ \mathrm{M\Omega} \approx 1.0002\ \mathrm{M\Omega}.
$$

- 输入端口短路（$v_i = 0$）：$\mathcal{R}(\text{short}) = 837.60$，与第 2 步相同。
- 输入端口开路（$i_{in} = 0$）：$R_i$ 中不可能有电流，同相输入端跟随输出（$v_+ = v_- = v_o$），$v_x = 0$，故 $\mathcal{R}(\text{open}) = 0$。

$$
R_{in} = (1.000197\ \mathrm{M\Omega})\,\frac{1 + 837.60}{1 + 0} = 838.8\ \mathrm{M\Omega} \approx 839\ \mathrm{M\Omega}.
$$

### 第 5 步 — 输出电阻（布莱克曼公式）

由布莱克曼阻抗公式（$v_i = 0$），$R_{out} = R_{out}(a_v{=}0)\,\frac{1+\mathcal{R}(\text{short})}{1+\mathcal{R}(\text{open})}$。$a_v = 0$ 时，输出端看到跟随器的 $1/(g_m + g_{mb}) = 197.46\ \Omega$ 与接到接地输入端的 $R_i$ 并联：

$$
R_{out}(a_v{=}0) = \frac{1}{g_m + g_{mb}} \parallel R_i = \frac{1}{g_m + g_{mb} + 1/R_i} = 197.42\ \Omega \approx 197.4\ \Omega.
$$

输出短路（$v_o = 0$，$v_i = 0$）使 $v_x = 0$，故 $\mathcal{R}(\text{short}) = 0$；输出开路时 $\mathcal{R}(\text{open}) = 837.60$：

$$
R_{out} = (197.42\ \Omega)\,\frac{1 + 0}{1 + 837.60} = 0.2354\ \Omega \approx 0.235\ \Omega .
$$

这些结果都是精确的。由于 $R_i = 1\ \mathrm{M\Omega}$ 远大于 $1/(g_m + g_{mb}) = 197.5\ \Omega$，经 $R_i$ 的前馈通路非常弱：$v_o/v_i$、$R_{in}$ 和 $R_{out}$ 与串联-并联二端口分析结果在六位以上有效数字内一致，而 $\mathcal{R} = 837.6$ 与二端口环路增益 $T = a_v g_m/(g_m + g_{mb}) = 837.8$ 仅相差 $0.020\%$（在三位有效数字 $838$ 内一致），差别来自 $\mathcal{R}$ 中计入的 $1/R_i$ 负载项。
