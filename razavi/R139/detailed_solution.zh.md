# 详细步骤 - R139

### 直流节点与工作区

当直流 $V_{in}\le V_{TH}$ 或 $V_b\le V_{TH}$ 时，支路截止，小信号增益为零。以下取 $A=V_{in}-V_{TH}>0$，$x=V_X$，$y=V_{out}$，$\beta_i=\mu_nC_{ox}(W/L)_i$。

取 $V_{DD}=3\ \mathrm V$、$V_{TH}=0.7\ \mathrm V$。题设 $\lambda=\gamma=0$。对正过驱动 $u$ 和漏源电压 $d$，平方律在线性区给 $I=\beta(ud-d^2/2)$，在饱和区给 $I=\beta u^2/2$。对两管分别使用 $(u,d)=(A,x)$ 和 $(V_b-V_{TH}-x,\,y-x)$，联立电流平衡与电阻压降求 $x$ 和 $y$。导通时 $M_1$ 进入饱和的判据是 $x\ge A$，$M_2$ 饱和的判据是 $y\ge V_b-V_{TH}$。

### 推导小信号增益

令 $i$ 为两管向下流动的增量电流，$v_x$、$v_{out}$ 为小信号电压。两管电流和电阻压降满足下式。

$$i=g_{m1}v_{in}+g_{ds1}v_x
=g_{ds2}v_{out}-(g_{m2}+g_{ds2})v_x,\qquad v_{out}=-R_D i.$$

$$I_{D1}=I_{D2},\qquad y=V_{DD}-I_DR_D,\qquad
A_v=-R_D\frac{g_{m1}(g_{m2}+g_{ds2})}
{g_{m2}+g_{ds2}+g_{ds1}(1+R_Dg_{ds2})}.$$

消去 $v_x$ 和 $i$，得到通用增益式。$M_2$ 饱和时 $g_{ds2}=0$，所以 $A_v=-R_Dg_{m1}g_{m2}/(g_{m2}+g_{ds1})$。令 $\delta=V_b-V_{TH}$。刚导通时 $I_D\sim\beta_2\delta^2/2$，因为 $x=O(\delta^2)$。此时 $g_{m1}=\beta_1x=O(\delta^2)$、$g_{m2}=O(\delta)$，而 $g_{ds1}$ 趋于 $\beta_1A$，故增益以三次量级离开零。

### 判断平台能否出现

令 $I_1=\beta_1 A^2/2$、$Y=V_{DD}-I_1R_D$。平台可达的条件是 $Y>A$，且在 $x=A$、$y=Y$、$V_b=V_{DD}$ 时，$M_2$ 能提供至少 $I_1$。达到 $x=A$ 后，只要 $M_1$ 饱和，$A_v=-\beta_1 A R_D$ 与 $M_2$ 的工作区无关。若只能在扫描终点达到边界，图中只有平台起点。若条件不满足，则扫描中无饱和平台。

在 $x=A$ 试算时，两管若要流过 $I_1$，$M_2$ 的漏源电压只能是 $d_2=Y-A$。若 $d_2\ge\sqrt{2I_1/\beta_2}$，$M_2$ 在边界处饱和。若 $0<d_2<\sqrt{2I_1/\beta_2}$，$M_2$ 在线性区，应反解线性区电流。

$$V_{b,\star}=V_{TH}+A+
\begin{cases}
\sqrt{2I_1/\beta_2}, & d_2\ge\sqrt{2I_1/\beta_2},\\
I_1/(\beta_2 d_2)+d_2/2, & 0<d_2<\sqrt{2I_1/\beta_2}.
\end{cases}$$

### 数值复算与曲线

图例取 $V_{in}=1.2\ \mathrm V$、$\beta_1=\beta_2=2\ \mathrm{mA/V^2}$。$R_D=4\ \mathrm{k\Omega}$ 时，$M_2$ 在 $M_1$ 达到边界时仍饱和，平台从 1.700 V 开始，增益为 −4 V/V。$R_D=9\ \mathrm{k\Omega}$ 时，$M_2$ 已进入线性区，平台从 1.825 V 开始，增益为 −9 V/V。$R_D=11\ \mathrm{k\Omega}$ 时，整个扫描中 $M_1$ 均未饱和。

此处 $I_1=0.250\ \mathrm{mA}$。$R_D=9\ \mathrm{k\Omega}$ 时 $Y=0.750\ \mathrm V$、$d_2=0.250\ \mathrm V$，求得 $V_{b,\star}=0.7+0.5+0.5+0.125=1.825\ \mathrm V$。$R_D=11\ \mathrm{k\Omega}$ 给 $Y=0.250\ \mathrm V<A=0.500\ \mathrm V$。例如在 $V_b=3\ \mathrm V$，解得 $x\approx0.371\ \mathrm V$，确实仍在线性区。

![共源共栅级的有符号增益随 Vb 变化](/q/R139/solution-01.zh.svg)
