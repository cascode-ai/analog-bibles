# 详细步骤 - R152

### 第 1 步 — 建立 PMOS 工作点方程

所有漏极电流都取正的幅值。两个负载电阻接地，由 KCL 得
$$
I_{D1}=I_{D2}=\tfrac12 I_{D3},\qquad V_{out1}=V_{out2}=R_DI_{D1}.
$$
取相等且恒定的阈值幅值 $V_T=|V_{THP}|$，忽略沟道长度调制。假设尾管偏置满足 $V_{DD}-V_b>V_T$。记器件的过驱动为 $U=V_{SG}-V_T$，源漏电压为 $D=V_{SD}$，器件系数为 $\beta_j$。$U\le0$ 时电流为零，$0\le D<U$ 时电流为 $\beta_j(UD-D^2/2)$，$D\ge U>0$ 时电流为 $\beta_j U^2/2$。

<!-- diagram: diagram-01.cir -->

尾管的 $U=V_{ov3}=V_{DD}-V_b-V_T$，$D=V_{DD}-V_P$。输入对的 $U=V_P-V_{in,CM}-V_T$，$D=V_P-R_DI_{D1}$。联立这些关系和 KCL 即可求各点，包括饱和区间没有交集时的工作点。

### 第 2 步 — 从截止区向低共模电压扫描

当 $V_{in,CM}\ge V_{DD}-V_T$ 时，由 $V_P\le V_{DD}$ 得输入对截止。已偏置的尾管在 $V_{SD3}=0$ 时电流为零，故 $V_P=V_{DD}$。两路负载电压均为零。

略低于截止点时，支路电流小，负载电压也小，因此输入对饱和，尾管在线性区。该区间的方程化为
$$
\frac{\beta_1}{2}(V_P-V_{in,CM}-V_T)^2
=\frac{\beta_3}{2}\left[V_{ov3}(V_{DD}-V_P)-\frac{(V_{DD}-V_P)^2}{2}\right] .
$$
输入降低时，支路电流与负载电压上升。方程还表明，刚低于截止点时，$V_{DD}-V_P$ 随输入离开截止点的差值按二阶增长，所以 $V_P$ 以零斜率接到截止区的电平。

### 第 3 步 — 求饱和边界

尾管在 $V_P=V_{DD}-V_{ov3}$ 时达到饱和边界。此时 $I_{D3}=I_{SS}=\beta_3V_{ov3}^2/2$。若输入对仍在饱和区，其所需的源栅电压及对应共模电压为
$$
V_{SG1,\mathrm{sat}}=V_T+\sqrt{I_{SS}/\beta_1},\qquad
V_{in,CM,\mathrm{tail}}=V_{DD}-V_{ov3}-V_{SG1,\mathrm{sat}} .
$$
尾管饱和时，电流和输出电压恒定。若输入对也饱和，则 $V_P=V_{in,CM}+V_{SG1,\mathrm{sat}}$。输入管的饱和条件 $V_P-V_{out1}\ge V_P-V_{in,CM}-V_T$ 在平台上等价于
$$
V_{in,CM}\ge V_{in,CM,\mathrm{tri}}=R_DI_{SS}/2-V_T .
$$
低于该点且尾管仍饱和时，输入对进入线性区。固定 $I_{D1}$ 时，电流方程为 $I_{D1}=\beta_1[(V_{out1}-V_{in,CM}-V_T)D+D^2/2]$，其中 $D=V_P-V_{out1}$。取正根得
$$
V_P=V_{in,CM}+V_T+\sqrt{(V_{out1}-V_{in,CM}-V_T)^2+I_{SS}/\beta_1}.
$$
该曲线在边界处接上输入对饱和时的直线，输入继续降低后位于直线上方。若算出的下限高于按输入管饱和求得的尾管饱和点，则不存在所有器件同时饱和的区间。这时用第 1 步的工作区判据和 KCL 求解，必要时在尾管边界使用输入对的线性区方程。题目未给体效应参数。若输入管衬底接 $V_{DD}$ 并计入体效应，对输入管应改用 $V_T(V_{DD}-V_P)$。截止时 $V_P=V_{DD}$，仍用零偏置阈值。

### 第 4 步 — 计算示例曲线

作为示意绘图示例，取第 4 章默认电源与阈值 $V_{DD}=3\ \mathrm{V}$、$V_T=|V_{THP}|=0.8\ \mathrm{V}$（截止点 $V_{DD}-V_T=2.20\ \mathrm{V}$），并取 $V_b=1.9\ \mathrm{V}$、$\beta_1=12.5\ \mathrm{mA/V^2}$、$\beta_3\approx11.11\ \mathrm{mA/V^2}$、$R_D=4\ \mathrm{k}\Omega$。由第 3 步得 $V_{ov3}=0.30\ \mathrm{V}$、$I_{SS}=0.50\ \mathrm{mA}$、$V_{SG1,\mathrm{sat}}=1.00\ \mathrm{V}$、$R_DI_{SS}/2=1.00\ \mathrm{V}$。降低输入时，尾管在 1.70 V 饱和，输入对在 0.20 V 进入线性区。取 $V_{in,CM}=2.00\ \mathrm{V}$，求解第 2 步方程得 $V_P\approx2.929\ \mathrm{V}$、$I_{D1}\approx0.104\ \mathrm{mA}$、$V_{out1}\approx0.417\ \mathrm{V}$。此时 $V_{SD3}\approx0.071\ \mathrm{V}<0.30\ \mathrm{V}$，且 $V_{SD1}\approx2.512\ \mathrm{V}>V_{SG1}-V_T\approx0.129\ \mathrm{V}$，与所用工作区一致。零输入时，线性区表达式给出 $V_P\approx1.083\ \mathrm{V}$，负载电压仍为 1.00 V。

![PMOS 支路电流、源极电压和输出电压随共模输入的变化](/q/R152/solution-common-mode.zh.svg)
