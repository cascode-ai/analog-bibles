# 详细步骤 - R154

**思路：** 先求出每个输出可以变化的范围：上限为 $V_{DD}$，下限比输入共模电平低一个阈值电压（threshold voltage），并计入体效应。最大的对称摆幅要求把输出共模电平放在该范围的中间，由此确定 $R_D$。再用差分半电路求出带符号的增益。

### 第 1 步 — 每个输出的界限

图 4.11 中，$V_{in1}$ 和 $V_{in2}$ 分别驱动 $M_1$ 和 $M_2$ 的栅极。两管的漏极输出分别为 $X$ 和 $Y$，故 $V_X=V_{DD}-R_DI_{D1}$，$V_Y=V_{DD}-R_DI_{D2}$。两侧的输出界限相同。

- 上限： $V_X \le V_{DD}$，在 $I_{D1} = 0$ 时达到；电阻负载本身不需要电压余度（headroom）。
- 下限： $M_1$ 必须保持饱和，$V_{DS1} \ge V_{GS1} - V_{TH1}$。由 $V_{DS1} = V_X - V_P$ 和 $V_{GS1} = V_{in1} - V_P$：
$$V_X - V_P \ge V_{in1} - V_P - V_{TH1} \quad\Longrightarrow\quad V_X \ge V_{in1} - V_{TH1} \approx V_{in,CM} - V_{TH1},$$
这里采用图 4.11 所示的小输入摆幅近似。估算摆幅时，在饱和边界式中采用静态阈值，并忽略输入摆动及其引起的 $V_P$、$V_{TH1}$ 变化对该边界的影响。

### 第 2 步 — 过驱动电压、尾节点电压与阈值（体效应）

静态平衡时，两管匹配，各流过 $I_D=I_{SS}/2$。采用饱和区平方律 $I_D=\beta V_{ov}^2/2$，其中 $\beta=\mu_nC_{ox}(W/L)$、$V_{ov}=V_{GS}-V_{TH}$，直流计算忽略沟道长度调制。由表 2.1（$\mu_n=350\ \mathrm{cm^2/(V\cdot s)}$、$t_{ox}=9\ \mathrm{nm}$），$C_{ox}=\varepsilon_{ox}/t_{ox}=3.9(8.854\times10^{-12}\ \mathrm{F/m})/(9\times10^{-9}\ \mathrm{m})\approx3.84\ \mathrm{fF/\mu m^2}$，得 $\mu_n C_{ox}\approx134\ \mu\mathrm{A/V^2}$。

每个输入器件流过 $I_{SS}/2 = 0.25$ mA，且 $\mu_nC_{ox}(W/L) = (134\ \mu\mathrm{A/V^2})(50/0.5) = 13.4\ \mathrm{mA/V^2}$：

$$V_{ov1} = \sqrt{\frac{2I_{D1}}{\mu_nC_{ox}(W/L)}} = \sqrt{\frac{2(0.25\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}}} = 0.193\ \mathrm{V}.$$

按标准 NMOS 衬底接地，静态平衡时 $V_{SB1}=V_P$，栅源电压为 $V_{in,CM}-V_P$。由此得到

$$
\begin{aligned}
V_P&=V_{in,CM}-V_{TH1}-V_{ov1},\\
V_{TH1}&=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_P}-\sqrt{2|\phi_F|}\right).
\end{aligned}
$$

从 $V_P = 0.25$ V 开始迭代：

$$
\begin{aligned}
V_{TH1} &= 0.7 + 0.45\left(\sqrt{1.15} - 0.9487\right) = 0.7557\ \mathrm{V} &&\Rightarrow\; V_P = 1.2 - 0.193 - 0.7557 = 0.2512\ \mathrm{V},\\
V_{TH1} &= 0.7 + 0.45\left(\sqrt{1.1512} - 0.9487\right) = 0.7559\ \mathrm{V} &&\Rightarrow\; V_P = 0.2510\ \mathrm{V}\ \text{（收敛）}.
\end{aligned}
$$

所以 $V_{TH1} \approx 0.756$ V，允许的最低输出电压为

$$V_{out,min} = V_{in,CM} - V_{TH1} = 1.2\ \mathrm{V} - 0.756\ \mathrm{V} = 0.444\ \mathrm{V}.$$

每个输出可以在 0.444 V 与 3 V 之间变化，范围为 $3 - 0.444 = 2.556$ V。

### 第 3 步 — 为获得最大摆幅选择 $R_D$

为达到习题 4.4(a) 的最大对称输出摆幅，应选择 $R_D$ 使静态输出共模电平 $V_{out,CM}$ 位于允许范围的中间：

$$V_{out,CM} = \frac{V_{DD} + V_{out,min}}{2} = \frac{3 + 0.444}{2}\ \mathrm{V} = 1.722\ \mathrm{V}.$$

平衡时每个电阻流过 $I_{SS}/2$，因此

$$
\begin{aligned}
V_{DD} - R_D\frac{I_{SS}}{2} &= V_{out,CM}\\
R_D &= \frac{V_{DD} - V_{out,CM}}{I_{SS}/2} = \frac{3.000\ \mathrm{V} - 1.722\ \mathrm{V}}{0.25\ \mathrm{mA}} = \frac{1.278\ \mathrm{V}}{0.25\ \mathrm{mA}} = 5.11\ \mathrm{k}\Omega .
\end{aligned}
$$

验证： 在摆幅近似下，尾电流全转向时，低端输出为 $V_{DD}-R_DI_{SS}\approx3.000\ \mathrm{V}-(5.1117\ \mathrm{k}\Omega)(0.5\ \mathrm{mA})\approx0.444$ V，达到估算的饱和边界。高端支路电流趋于零，输出趋于 $V_{DD}$。

（不考虑体效应时，$V_{out,min} = 0.5$ V，$V_{out,CM} = 1.75$ V，$R_D = 1.25\ \mathrm{V}/0.25\ \mathrm{mA} = 5.0$ kΩ。）

### 第 4 步 — 输入器件的跨导

保持 $V_{TH}$ 不变，对第 2 步的平方律求导，得 $g_m=\beta V_{ov}=\sqrt{2\beta I_D}$。代入静态支路电流 $I_D=I_{SS}/2$，

$$g_m = \sqrt{2(13.4\ \mathrm{mA/V^2})(0.25\ \mathrm{mA})} = \sqrt{6.70\times10^{-6}}\ \mathrm{A/V} = 2.59\ \mathrm{mS}.$$

（验证：$g_m = 2I_D/V_{ov} = 2(0.25\ \mathrm{mA})/0.193\ \mathrm{V} = 2.59$ mS。）

### 第 5 步 — 差分增益

令 $v_{in}=v_{in1}-v_{in2}$。施加差分激励时，两栅极的小信号分别为 $+v_{in}/2$ 和 $-v_{in}/2$。两侧小信号输出分别为 $M_1$ 漏极的 $v_{out1}=v_X$ 和 $M_2$ 漏极的 $v_{out2}=v_Y$。定义 $A_v=(v_X-v_Y)/v_{in}$。

由对称性，两支路的小信号电流在公共源极处相消，因此 $P$ 为交流虚地。忽略 $r_O$ 时，每半边为共源级，栅极小信号到漏极的增益为 $-g_mR_D$。

$$
\begin{aligned}
v_X-v_Y&=-g_mR_D\frac{v_{in}}{2}-g_mR_D\frac{v_{in}}{2}
=-g_mR_D\,v_{in},\\
A_v&=-g_mR_D\approx-(2.59\ \mathrm{mS})(5.11\ \mathrm{k}\Omega)
\approx-13.2\ \mathrm{V/V}.
\end{aligned}
$$

用给定的 $\lambda$ 求输出电阻 $r_O$，在每个小信号半电路中与 $R_D$ 并联。这个增量近似沿用第 2–4 步的直流工作点和 $g_m$。

$$
\begin{aligned}
r_O &\approx \frac{1}{\lambda I_D} = \frac{1}{(0.1\ \mathrm{V^{-1}})(0.25\ \mathrm{mA})} = 40\ \mathrm{k}\Omega,\\
R_D\parallel r_O &\approx \frac{(5.11)(40)}{5.11 + 40}\ \mathrm{k}\Omega \approx 4.53\ \mathrm{k}\Omega.
\end{aligned}
$$

将 $X$ 和 $Y$ 的小信号电流平衡方程相减，得到差分输出与差分输入的关系。

$$\left(\frac{1}{R_D}+\frac{1}{r_O}\right)(v_X-v_Y)=-g_m(v_{in1}-v_{in2}).$$

按上述端口顺序，带符号的差分增益为

$$A_v=\frac{v_X-v_Y}{v_{in1}-v_{in2}}=-g_m(R_D\parallel r_O)\approx-11.7\ \mathrm{V/V}.$$

### 结果

按 $(v_X-v_Y)/(v_{in1}-v_{in2})$ 定义，计入 $r_O$ 时增益约为 $-11.7$ V/V，忽略其负载作用时约为 $-13.2$ V/V。忽略体效应时，$R_D=5.0$ kΩ，两种情况的增益分别为 $-11.5$ V/V 和 $-12.9$ V/V。

**常见错误：** 令 $R_DI_{SS}/2$ 等于整个摆幅（2.56 V），得到 $R_D \approx 10$ kΩ，增益约为 26。这样平衡时输出会处于其范围的底部；应当是 $R_DI_{SS}$ 等于整个单端摆幅。

**常见错误：** 用全部尾电流计算 $g_m$，$\sqrt{2(13.4\ \mathrm{mA/V^2})(0.5\ \mathrm{mA})} = 3.66$ mS，得到的增益约为 18.7。每个输入器件只流过 $I_{SS}/2$。

**常见错误：** 把 $g_mR_D/2$ 当作差分增益。两个输出各自沿相反方向变化 $g_mR_D\,v_{in}/2$，因此差分增益幅值为 $g_mR_D$。
