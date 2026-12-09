# 详细解答 - R191

### 输入扫描与负载模型

令 $X$、$Y$ 为左右输出，取 $V_{out}=V_X-V_Y$（若取反向极性则曲线关于零轴镜像），$P$ 为 NMOS 输入对的共源节点。采用互补轨到轨差分扫描 $V_{in2}=V_{DD}-V_{in1}$，输入共模固定在 $V_{DD}/2$，差分输入 $\Delta V=V_{in1}-V_{in2}=2V_{in1}-V_{DD}$ 变化。对换输入会对换输出，因此曲线关于 $V_{in1}=V_{DD}/2$ 奇对称。采用忽略沟道长度调制与体效应（$\lambda=\gamma=0$）的平方律模型，定义 $\beta_n=\mu_n C_{ox}(W/L)_{1,2}$、$\beta_p=\mu_p C_{ox}(W/L)_{3,4}$、$\beta_5=\mu_p C_{ox}(W/L)_{5,6}$，以及 $M_7$ 的尾电流 $I_{SS}$ 和 $M_5$、$M_6$ 的饱和电流 $I_P$。取常规工作条件 $I_P<I_{SS}/2$（若 $I_P\ge I_{SS}/2$，平衡时两只二极管均已截止，中心附近由进入线性区的 $M_5$、$M_6$ 主导），先分析左半程，输入对换向时有 $I_{D1}\le I_{D2}$。

定义二极管截止电压 $B_D=V_{DD}-|V_{THP}|$、PMOS 电流源饱和边界 $B_P=V_{b1}+|V_{THP}|$，以及其过驱动 $u=V_{DD}-B_P>0$。输出节点为 $V$ 时，二极管提供 $\tfrac12\beta_p\max(B_D-V,0)^2$。另一只 PMOS 在 $V\le B_P$ 时提供饱和电流 $I_P=\beta_5u^2/2$，在 $B_P<V\le V_{DD}$ 的线性区提供 $\beta_5[u(V_{DD}-V)-(V_{DD}-V)^2/2]$。NMOS 支路电流等于这两股电流之和。

### 电流换向与中心区

$M_7$ 饱和且两输入 NMOS 均导通并饱和时，两者过驱动之差为 $\Delta V$，平方和为 $2I_{SS}/\beta_n$。用平方差得到
$$
I_{D1}-I_{D2}=\frac{\beta_n}{2}\Delta V\sqrt{4I_{SS}/\beta_n-\Delta V^2},\qquad
I_{D1,2}=\frac{I_{SS}\pm(I_{D1}-I_{D2})}{2}.
$$
较弱器件在其过驱动为零时截止，对应 $|\Delta V|=\sqrt{2I_{SS}/\beta_n}$。设 $B_P\ge B_D$，此时只要二极管导通，同侧 PMOS 电流源就处于饱和。两支路电流均不小于 $I_P$ 时，二极管电流为 $I_{Di}-I_P$，由其平方律得
$$
V_{out}=\sqrt{\frac{2(I_{D2}-I_P)}{\beta_p}}-\sqrt{\frac{2(I_{D1}-I_P)}{\beta_p}}.
$$

平衡时，每个 NMOS 流过 $I_{SS}/2$，每只二极管流过 $I_{SS}/2-I_P$。在差分小信号 $\delta v$ 下，$P$ 为交流地。饱和的 PMOS 电流源无增量电流，二极管呈现 $1/g_{m3}$。

<!-- diagram: diagram-01.cir -->

左输出满足 $g_{m1}\delta v/2+g_{m3}v_X=0$，且 $v_Y=-v_X$。因此对差分输入的增益为 $-g_{m1}/g_{m3}$，其中 $g_{m1}=\sqrt{\beta_n I_{SS}}$、$g_{m3}=\sqrt{2\beta_p(I_{SS}/2-I_P)}$。分走的二极管电流越大，增益幅度越大。对 $V_{in1}$ 轴的斜率是该增益的两倍。

### 截止、理想台阶与完全换向

当 $I_{D1}=I_P$ 时，强侧 $I_{D2}=I_{SS}-I_P$，且 $V_Y=B_D-\sqrt{2(I_{SS}-2I_P)/\beta_p}$。二极管电流降到零时，中心分支达到 $V_X=B_D$。恰在这个输入下，若 $M_1$ 仍饱和，则 $[B_D,B_P]$ 内的任意 $V_X$ 都满足理想负载方程。$I_{D1}<I_P$ 时，$M_3$ 截止，$M_5$ 在线性区，反解其电流式得
$$V_X=B_P+\sqrt{u^2-2I_{D1}/\beta_5}.$$
此分支在台阶边界趋向 $B_P$，并在 $I_{D1}=0$ 时达到 $V_{DD}$。台阶高度是 $B_P-B_D$。若 $B_P<B_D$，两只 PMOS 在一部分线性区电压范围内同时导通，二极管截止电流需由 $V=B_D$ 时的线性区电流求得，此时总电流关系给出连续的截止过渡。

完全换向后，若尾管仍饱和，则强侧流过 $I_{SS}$。若该侧 PMOS 电流源也饱和，二极管就流过 $I_{SS}-I_P$，正平台为 $|V_{THP}|+\sqrt{2(I_{SS}-I_P)/\beta_p}$。对换两输入电压即得负平台。

### 共用偏置的可行示例

作为示意绘图示例，取 $V_{DD}=3\ \mathrm{V}$、$V_{THN}=0.7\ \mathrm{V}$、$|V_{THP}|=0.8\ \mathrm{V}$（从而 $V_{DD}/2=1.5\ \mathrm{V}$、$B_D=2.2\ \mathrm{V}$）、$\lambda=\gamma=0$，并取 $I_{SS}=1.00\ \mathrm{mA}$、$I_P=0.40\ \mathrm{mA}$、$\beta_p=3.84\ \mathrm{mA/V^2}$、$\beta_n=400\ \mathrm{mA/V^2}$，以及共用的 $V_{b1}=1.43\ \mathrm{V}$。取 $\beta_5=2I_P/(0.77\ \mathrm{V})^2\approx1.3493\ \mathrm{mA/V^2}$、$\mu_nC_{ox}(W/L)_7=2I_{SS}/(0.73\ \mathrm{V})^2\approx3.7530\ \mathrm{mA/V^2}$。因此 $B_P=2.23\ \mathrm{V}$，尾管要求 $V_P\ge0.73\ \mathrm{V}$。换向时 $V_P$ 在平衡点取最小值 $1.5\ \mathrm{V}-V_{THN}-\sqrt{I_{SS}/\beta_n}=0.75\ \mathrm{V}$。最低输出 $1.6410\ \mathrm{V}$ 也高于换向时最严格的 NMOS 饱和边界，约为 $1.53536-0.7=0.83536\ \mathrm{V}$。在平台段，导通管的栅压增大，而其漏压和电流保持恒定。即使进入线性区，栅极过驱动增大也使同一电流所需的漏源压降减小，故源压仍上升，尾管余度得以保持。

左侧完全换向边界为 $V_{in1}=1.5\ \mathrm{V}-\tfrac12\sqrt{2I_{SS}/\beta_n}=1.464645\ \mathrm{V}$。左侧二极管截止输入为
$$V_{in1}=\tfrac12\left[V_{DD}+\sqrt{2I_P/\beta_n}-\sqrt{2(I_{SS}-I_P)/\beta_n}\right]=1.494975\ \mathrm{V}.$$
该处台阶连接 $+0.32275\ \mathrm{V}$ 和 $+0.35275\ \mathrm{V}$。$V_{in1}=1.4975\ \mathrm{V}$ 时，由换向式得 $I_{D1}=0.45006\ \mathrm{mA}$，由中心段公式得 $V_{out}=0.11798\ \mathrm{V}$。$V_{in1}=1.4800\ \mathrm{V}$ 时，用单二极管截止公式得 $1.15161\ \mathrm{V}$。平台为 $\pm1.35902\ \mathrm{V}$，与相邻曲段连续相接，边界斜率为零。放大图显示两个理想台阶及图中横轴对应的中心斜率，约为 $-45.64\ \mathrm{V/V}$。

![由分段公式计算并附中心放大的差分传输曲线](/q/R191/solution-vout.zh.svg)
