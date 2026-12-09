# 详细解答 - R181

### 输入扫描与器件模型

以 $X$、$Y$ 表示左右输出，$P$ 表示共源节点，$V_{out}=V_X-V_Y$。取互补差分扫描 $V_{in2}=V_{DD}-V_{in1}$（$V_{in1}$ 从 $0$ 变到 $V_{DD}$），使 $(V_{in1}+V_{in2})/2=V_{DD}/2$，而 $\Delta V=V_{in1}-V_{in2}=2V_{in1}-V_{DD}$ 从 $-V_{DD}$ 变到 $+V_{DD}$。对换两输入会对换两输出，所以差分曲线相对扫描中点呈奇对称。平方律分析中忽略沟道长度调制与体效应（$\lambda=0$、$\gamma=0$），并令 $\beta_n=\mu_nC_{ox}(W/L)_{1,2}$、$\beta_p=\mu_pC_{ox}(W/L)_{3,4}$。

先设 $M_5$ 饱和，尾电流为 $I_{SS}$。令 $u_i=V_{in,i}-V_P-V_{THN}$ 为输入管 $M_i$ 的过驱动电压。输入管导通且饱和时，$I_{Di}=\beta_n u_i^2/2$，条件为 $u_i>0$ 且 $V_{\mathrm{drain},i}\ge V_{in,i}-V_{THN}$。由 $u_1-u_2=\Delta V$ 及 $u_1^2+u_2^2=2I_{SS}/\beta_n$，可得过驱动之和为 $\sqrt{4I_{SS}/\beta_n-\Delta V^2}$，进而有

$$
I_{D1}-I_{D2}=\frac{\beta_n}{2}\Delta V\sqrt{\frac{4I_{SS}}{\beta_n}-\Delta V^2},
\qquad I_{D1}+I_{D2}=I_{SS}.
$$

将电流较小一侧的过驱动置零，得其截止边界 $|\Delta V|=\sqrt{2I_{SS}/\beta_n}$。若扫描跨过两个边界且 $M_5$ 能维持尾电流，外侧区域的 $(I_{D1},I_{D2})$ 分别为 $(0,I_{SS})$ 或 $(I_{SS},0)$。在平台上，导通的一侧即使进入线性区，仍可承载全部尾电流。

### 由电流分配求输出

令 $I_R=(V_X-V_Y)/R_1$，取从左向右为正。节点电流定律给出 $I_{D3}=I_{D1}+I_R$、$I_{D4}=I_{D2}-I_R$。由导通的二极管连接 PMOS 电流关系反求两输出电压：

$$
V_X=V_{DD}-|V_{THP}|-\sqrt{2I_{D3}/\beta_p},
\qquad V_Y=V_{DD}-|V_{THP}|-\sqrt{2I_{D4}/\beta_p}.
$$

两电压相减并代入欧姆定律，得到用于复算任一点的单变量方程：

$$
R_1 I_R=\sqrt{\frac{2}{\beta_p}}\big(\sqrt{I_{D2}-I_R}-\sqrt{I_{D1}+I_R}\big).
$$

对于 $I_{SS}>0$ 和有限的 $R_1>0$，在 $-I_{D1}\le I_R\le I_{D2}$ 内，左端单调递增，右端单调递减，两端之差在区间端点异号，故可用二分法求唯一根。平衡时 $I_R=0$，两输出均为 $V_{DD}-|V_{THP}|-\sqrt{I_{SS}/\beta_p}$。左侧平台代入 $I_{D1}=0$、$I_{D2}=I_{SS}$，得到 $V_{sat}=R_1 I_R>0$。右侧平台输出反号。$R_1$ 趋零时，左侧平台的 $I_R\to I_{SS}/2$，于是 $V_{sat}\approx I_{SS}R_1/2$。$R_1$ 趋于无穷大时，$I_R\to0$，故 $V_{sat}\to\sqrt{2I_{SS}/\beta_p}$。

### 中心斜率

在平衡点施加差分小信号 $v_d$，两侧输出扰动满足 $v_Y=-v_X$。$R_1$ 的中点是交流地，因此从左输出看到的电阻是 $R_1/2$ 与二极管电阻 $1/g_{m3}$ 并联。

<!-- diagram: diagram-01.cir -->

节点 $X$ 的电流方程为 $g_{m1}v_d/2+(g_{m3}+2/R_1)v_X=0$。由 $v_{out}=2v_X$ 和 $d\Delta V/dV_{in1}=2$ 得

$$
\left.\frac{dV_{out}}{d\Delta V}\right|_0=-g_{m1}\left(\frac{1}{g_{m3}}\parallel\frac{R_1}{2}\right),
\qquad
\left.\frac{dV_{out}}{dV_{in1}}\right|_{V_{DD}/2}=-2g_{m1}\left(\frac{1}{g_{m3}}\parallel\frac{R_1}{2}\right).
$$

平方律给出 $g_{m1}=\sqrt{\beta_n I_{SS}}$、$g_{m3}=\sqrt{\beta_p I_{SS}}$，因为平衡时两管各自流过 $I_{SS}/2$。

### 示例曲线与适用条件验证

示例图取 $V_{DD}=3\ \mathrm{V}$、$V_{THN}=0.7\ \mathrm{V}$、$|V_{THP}|=0.8\ \mathrm{V}$、$\lambda=0$、$\gamma=0$、$\beta_n=13.4\ \mathrm{mA/V^2}$、$\beta_p=3.84\ \mathrm{mA/V^2}$、$I_{SS}=1\ \mathrm{mA}$、$R_1=2\ \mathrm{k\Omega}$，尾管过驱动取 $0.25\ \mathrm{V}$（例如 $V_b=0.95\ \mathrm{V}$，且尾管 $\mu_n C_{ox}(W/L)_5=32\ \mathrm{mA/V^2}$）。

电流换向的两个边界为 $1.5\ \mathrm{V}\pm\sqrt{I_{SS}/(2\beta_n)}$，即 $1.3068$ 和 $1.6932\ \mathrm{V}$。换向区内，$V_P$ 在平衡时取最小值 $V_P=1.5\ \mathrm{V}-V_{THN}-\sqrt{I_{SS}/\beta_n}=0.527\ \mathrm{V}$。最小输出为 $1.545\ \mathrm{V}$，高于换向区内最严格的输入管漏极电压要求 $1.6932\ \mathrm{V}-V_{THN}=0.9932\ \mathrm{V}$。在平台区，$V_P$ 随导通管栅压升高而上升。即使该输入管进入线性区，在固定漏压和电流下，关系式 $I_D=\frac{\beta_n}{2}[(V_{in,i}-V_{THN}-V_P)^2-(V_{in,i}-V_{THN}-V_{\mathrm{drain},i})^2]$ 也给出同样的单调趋势。因此整个示例扫描中，$V_P$ 均高于尾管过驱动。

取 $V_{in1}=1.40\ \mathrm{V}$，由换向方程得 $I_{D1}=0.15935\ \mathrm{mA}$、$I_{D2}=0.84065\ \mathrm{mA}$。解负载方程得 $I_R=0.11717\ \mathrm{mA}$，$V_{out}=+0.23435\ \mathrm{V}$。在左侧平台，解得 $I_R=0.17611\ \mathrm{mA}$，故 $V_{sat}=0.35221\ \mathrm{V}$。在两个换向边界处，平台与过渡段连续相接，斜率均为零。图中横轴对应的中心斜率约为 $-2.47\ \mathrm{V/V}$。

![由电流分配方程和负载方程采样得到的差分输出曲线](/q/R181/solution-vout.zh.svg)

对其他参数，应先核对尾管饱和条件和各导通输入管的工作区。如某管离开假定工作区，可保持节点方程，并改用对应的截止、线性区或饱和区电流关系。题中未给出偏置和尺寸，因此实际平台幅度和工作区边界不能唯一确定。
