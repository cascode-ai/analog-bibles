# 详细解答 - R185

### 偏置与输出节点方程

令 $X$、$Y$ 为左右输出，$V_{out}=V_X-V_Y$，$P$ 为输入对的共源节点，取 $I_R=(V_X-V_Y)/R_1$ 从左向右为正。采用忽略沟道长度调制与体效应（$\lambda=0$、$\gamma=0$）的平方律模型，取互补轨到轨差分扫描 $V_{in2}=V_{DD}-V_{in1}$，使输入共模保持为 $V_{DD}/2$，差分输入 $\Delta V=V_{in1}-V_{in2}=2V_{in1}-V_{DD}$ 从 $-V_{DD}$ 扫到 $+V_{DD}$。记 $\beta_n=\mu_nC_{ox}(W/L)_{1,2}$。

负载和尾管的饱和电流为
$$
I_P=\tfrac12\beta_p(V_{DD}-V_{b2}-|V_{THP}|)^2,\qquad
I_{SS}=\tfrac12\beta_5(V_{b1}-V_{THN})^2,
$$
其中 $\beta_p=\mu_pC_{ox}(W/L)_{3,4}$，$\beta_5=\mu_nC_{ox}(W/L)_5$，过驱动必须为正。当两负载均饱和时，节点电流定律给出 $I_P=I_{D1}+I_R$、$I_P+I_R=I_{D2}$。相加得 $I_{D1}+I_{D2}=2I_P$，所以尾管饱和要求 $2I_P=I_{SS}$。两式相减得到

$$V_{out}=R_1 I_R=-\tfrac12R_1(I_{D1}-I_{D2}).$$

### 电流换向与传输曲线

两输入管均导通且饱和时，令其过驱动为 $u_i=V_{in,i}-V_P-V_{THN}$。由 $I_{Di}=\beta_n u_i^2/2$ 得

$$u_1-u_2=\Delta V,\qquad u_1^2+u_2^2=2I_{SS}/\beta_n.$$

求出 $u_1+u_2$，再利用 $u_1^2-u_2^2=(u_1-u_2)(u_1+u_2)$：

$$
I_{D1}-I_{D2}=\tfrac12\beta_n\Delta V\sqrt{4I_{SS}/\beta_n-\Delta V^2}.
$$

将较弱输入管的过驱动置零，得边界 $|\Delta V|=D=\sqrt{2I_{SS}/\beta_n}$。超出此窗口时，若尾管仍饱和，则全部 $I_{SS}$ 集中在一侧。$V_{in1}$ 较低时，$M_1$ 截止，左负载电流全部经 $R_1$ 流向右输出，故 $V_{out}=+I_{SS}R_1/2$。另一端电流反向，输出为 $-I_{SS}R_1/2$。交换输入相当于将曲线绕 $(V_{DD}/2,0)$ 中心对称。

当 $z=\Delta V/D$ 在 $[-1,1]$ 内时，过渡段为 $V_{out}=-(I_{SS}R_1/2)z\sqrt{2-z^2}$。其相对 $z$ 的导数在两个边界均为零，故过渡段与两侧平台连续相接，切线斜率为零。平衡点处，电流差对 $\Delta V$ 的导数为 $g_{m1}=\sqrt{\beta_n I_{SS}}$，因此相对 $\Delta V$ 的增益为 $-g_{m1}R_1/2$，相对 $V_{in1}$ 的斜率为 $-g_{m1}R_1$。

<!-- diagram: diagram-01.cir -->

小信号半电路也可验证因子 2。差分激励下，$R_1$ 的中点是交流地，故每侧看到 $R_1/2$（若计 $\lambda\neq 0$，每侧看到 $R_1/2\parallel r_{O1}\parallel r_{O3}$，且由有限输出电阻确定输出共模电平）。

### 数值示例与电压余度

取示例参数 $V_{DD}=3\ \mathrm{V}$、$V_{THN}=0.7\ \mathrm{V}$、$|V_{THP}|=0.8\ \mathrm{V}$（$\lambda=0$、$\gamma=0$），以及 $\beta_n=2\ \mathrm{mA/V^2}$、$R_1=10\ \mathrm{k\Omega}$、$V_{b1}=1.0\ \mathrm{V}$、$V_{b2}=1.9\ \mathrm{V}$、$\beta_5=(40/9)\ \mathrm{mA/V^2}$、$\beta_p=(20/9)\ \mathrm{mA/V^2}$。代入电流公式得 $I_{SS}=0.20\ \mathrm{mA}$、$I_P=0.10\ \mathrm{mA}$。平台幅度为 $(0.20\ \mathrm{mA})(10\ \mathrm{k\Omega})/2=1.00\ \mathrm{V}$。由 $D=0.44721\ \mathrm{V}$ 得换向边界 $V_{DD}/2\pm D/2=1.5\ \mathrm{V}\pm D/2$，即 $1.27639$、$1.72361\ \mathrm{V}$。例如 $V_{in1}=1.40\ \mathrm{V}$ 时，$z=-0.44721$，求得 $V_{out}=0.600\ \mathrm{V}$。图中横轴的中心斜率为 $-(10\ \mathrm{k\Omega})\sqrt{(2\ \mathrm{mA/V^2})(0.20\ \mathrm{mA})}=-6.325\ \mathrm{V/V}$。

电阻确定输出差值。为检验示例是否可行，取输出共同电平 $1.90\ \mathrm{V}$。两输出始终在 $1.40$ 与 $2.40\ \mathrm{V}$ 之间，低于 PMOS 饱和上限 $V_{b2}+|V_{THP}|=2.70\ \mathrm{V}$。换向区内，两输出都高于 NMOS 最严格的饱和下限 $1.72361\ \mathrm{V}-V_{THN}=1.02361\ \mathrm{V}$。此外，
$$
V_P=\frac{V_{DD}}{2}-V_{THN}-\tfrac12\sqrt{4I_{SS}/\beta_n-\Delta V^2}
\ge 0.48377\ \mathrm{V}>V_{b1}-V_{THN}.
$$
在任一平台上，导通管漏极固定在 $1.40\ \mathrm{V}$。在给定电流和漏极电压下，其源极电压随栅压升高而上升。饱和区由 $V_P=V_{in,i}-V_{THN}-\sqrt{2I_{SS}/\beta_n}$ 得到这一结论，线性区由下式得到同样结论：
$$
V_P=V_{in,i}-V_{THN}-\sqrt{(V_{in,i}-V_{THN}-V_{\mathrm{drain},i})^2+2I_{SS}/\beta_n}.
$$
因此平台上输入管进入线性区时，尾电流仍可保持不变。导通管栅压到达 $3.0\ \mathrm{V}$ 时，上式给出 $V_P=1.295\ \mathrm{V}$，仍高于尾管所需的 $0.30\ \mathrm{V}$。

![用换向公式计算的示例差分传输曲线](/q/R185/solution-vout.zh.svg)

所选共同电平只是一个可行工作路径。若偏置电流不匹配或无法满足电压余度，应将实际 PMOS 和尾管电流代入节点方程，并采用相应的器件工作区。题设不足以给出一组普适的限幅电平。
