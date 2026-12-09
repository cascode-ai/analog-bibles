# 详细步骤 - R205

**思路：** 先由输入对管求各输出支路的电流，再分工作区求 PMOS 负载上的电压。曲线形状和扫描能够到达的分支取决于器件强度与尾管偏置。

### 1. 输入对管的电流转向

假设电路对称，采用 $\lambda=\gamma=0$ 的平方律模型，取互补轨到轨差分扫描 $V_{in2}=V_{DD}-V_{in1}$（输入共模 $V_{DD}/2$）。令 $X$、$Y$ 为左右输出，$V_{out}=V_X-V_Y$，$P$ 为 NMOS 公共源节点，$\beta_n=\mu_nC_{ox}(W/L)_1=\mu_nC_{ox}(W/L)_2$、$\beta_5=\mu_pC_{ox}(W/L)_{5,6}$、$\beta_3=\mu_pC_{ox}(W/L)_{3,4}$，$\Delta I=I_{D1}-I_{D2}$。当 $M_7$ 饱和时，尾电流为固定的 $I_{SS}$。两只输入管均导通且饱和时，令 $u_k=V_{ink}-V_P-V_{THN}$，则 $I_{Dk}=\beta_nu_k^2/2$。由 $u_1-u_2=d$ 和 $u_1^2+u_2^2=2I_{SS}/\beta_n$ 得 $u_1+u_2=\sqrt{4I_{SS}/\beta_n-d^2}$。用平方差分解即可求得电流之差。

$$
d=V_{in1}-V_{in2}=2V_{in1}-V_{DD},\qquad
I_{D1,2}=\frac{I_{SS}\pm\Delta I}{2}.
$$

$$
\Delta I=\frac{\beta_n}{2}d\sqrt{\frac{4I_{SS}}{\beta_n}-d^2},
\qquad
|d|\le d_{\rm FS}=\sqrt{\frac{2I_{SS}}{\beta_n}} .
$$

在 $|d|=d_{\rm FS}$ 时，栅压较低的输入管刚好截止。继续沿同一方向改变输入，只要导通支路仍可承载全部尾电流，两支电流就保持在 $0$ 和 $I_{SS}$。导通的输入管可能在该平台内进入三极区。

### 2. 四只 PMOS 均导通且饱和的中心分支

令 $a=V_{DD}-V_X-|V_{THP}|$、$b=V_{DD}-V_Y-|V_{THP}|$，则 $V_{out}=b-a$。$M_5$ 和 $M_4$ 的过驱动电压均为 $a$，$M_6$ 和 $M_3$ 的均为 $b$。用饱和区平方律计算四只负载管的电流，得到

$$
\begin{aligned}
I_{D1}&=\tfrac12\beta_5 a^2+\tfrac12\beta_3 b^2,\\
I_{D2}&=\tfrac12\beta_5 b^2+\tfrac12\beta_3 a^2,\\
I_{SS}&=\tfrac12(\beta_5+\beta_3)(a^2+b^2),\\
\Delta I&=\tfrac12(\beta_5-\beta_3)(a^2-b^2).
\end{aligned}
$$

$$
a^2=\frac{I_{SS}}{\beta_5+\beta_3}+\frac{\Delta I}{\beta_5-\beta_3},
\qquad
b^2=\frac{I_{SS}}{\beta_5+\beta_3}-\frac{\Delta I}{\beta_5-\beta_3}.
$$

$a$、$b$ 取非负平方根。交叉耦合管保持饱和还需 $|V_{out}|\le|V_{THP}|$。该判据由 $V_{SD3}=|V_{THP}|+a\ge b$ 和 $M_4$ 的对应条件给出。当 $\sqrt{2I_{SS}/(\beta_5+\beta_3)}\le|V_{THP}|$ 时，整个中心分支满足此条件。

平衡时 $a=b=a_0=\sqrt{I_{SS}/(\beta_5+\beta_3)}$。由上述负载方程求导，得到 $dV_{out}/d\Delta I=-1/[(\beta_5-\beta_3)a_0]$。由输入转向公式得此处 $d\Delta I/dd=g_{m1}=\sqrt{\beta_nI_{SS}}$。再用 $g_{m5}=\beta_5a_0$、$g_{m3}=\beta_3a_0$，可得 $dV_{out}/dd=-g_{m1}/(g_{m5}-g_{m3})$。因 $dd/dV_{in1}=2$，图中的中心斜率为该值的两倍。当 $a,b$ 非零时，交叉耦合两管跨导的乘积与二极管连接两管跨导的乘积之比为 $(\beta_3/\beta_5)^2$。若 $\beta_3<\beta_5$，在输入管饱和的准静态模型下，中心分支局部稳定。

### 3. 截止边界与外侧分支

输出左高右低时，$I_{D1}/I_{D2}=\beta_3/\beta_5$ 对应 $a=0$。在中心分支的这个端点，$V_X=V_{DD}-|V_{THP}|$。$a=0$ 后，$V_X$ 再升高时 $M_5$ 和 $M_4$ 可保持截止。只要 $M_3$ 仍满足 $V_{SD3}\ge b$，其电流就与 $V_X$ 无关。因此在这个固定输入下，负载方程允许 $V_{out}$ 从 $b=\sqrt{2I_{SS}/(\beta_5+\beta_3)}$ 变化到 $|V_{THP}|$。后一端点对应 $M_3$ 刚好到达饱和边界。若这两个电压相等，该区间缩为一点。

当 $I_{D1}/I_{D2}$ 进一步减小时，$M_6$ 单独提供 $I_{D2}$，$M_3$ 必须在三极区提供 $I_{D1}$。解方程时取满足 $0\le V_{SD3}\le b$ 的根。

$$
\begin{aligned}
b&=\sqrt{2I_{D2}/\beta_5},\\
I_{D1}&=\beta_3(bV_{SD3}-V_{SD3}^2/2),\\
V_{SD3}&=b-\sqrt{b^2-2I_{D1}/\beta_3}.
\end{aligned}
$$

$$
V_{out}=V_X-V_Y
=|V_{THP}|+\sqrt{\frac{2I_{D2}}{\beta_5}-\frac{2I_{D1}}{\beta_3}} .
$$

外侧分支的两个输出均有正的恢复电导。二极管连接的负载设定 $Y$，$M_3$ 的三极区输出电导使 $X$ 回到平衡值。完全转向时，$I_{D1}=0$、$I_{D2}=I_{SS}$，因而 $V_{SD3}=0$，$X$ 达到 $V_{DD}$，$V_{out}=|V_{THP}|+\sqrt{2I_{SS}/\beta_5}$。左右互换得到另一外侧分支和负电平平台。

### 4. 交叉耦合较强或临界时

$\beta_3>\beta_5$ 时，中心分支因正反馈发生再生。若满足上述余量检查，平衡输入附近有两个共存的外侧平衡点。令 $\Delta I_c=I_{SS}(\beta_3-\beta_5)/(\beta_5+\beta_3)>0$。正扫时，正输出分支在 $\Delta I=+\Delta I_c$ 处终止，此时 $I_{D1}/I_{D2}=\beta_3/\beta_5$，输出随后切换至负分支。反扫时左右互换，在 $\Delta I=-\Delta I_c$ 处切换。若 $\beta_3=\beta_5$，负载均饱和时的方程要求 $\Delta I=0$，且只固定 $a^2+b^2$，理想中心增益方程奇异。

若一只交叉耦合管在二极管连接负载截止前已进入三极区，需在更早的边界将该管的三极区电流代入 KCL。不同尾管偏置也可能使恒定尾电流的假设失效。示例图采用第 1–3 步的工作条件。

### 5. 数值校核与草图

示例取 $V_{DD}=3\ \mathrm{V}$、$V_{THN}=0.7\ \mathrm{V}$、$V_{THP}=-0.8\ \mathrm{V}$（$\lambda=\gamma=0$），以及 $\beta_n=2$、$\beta_5=1$、$\beta_3=0.8$ 或 $1.2$，单位均为 $\mathrm{mA/V^2}$，取 $I_{SS}=0.200\ \mathrm{mA}$。取示例尾管过驱动电压为 $0.25\ \mathrm V$，供饱和余量核对。

- 输入转向公式给出 $d_{\rm FS}=0.44721\ \mathrm V$。两端平台分别从 $V_{in1}=1.27639$ 和 $1.72361\ \mathrm V$ 开始，$V_{out}=\pm1.43246\ \mathrm V$。
- $\beta_3=0.8\ \mathrm{mA/V^2}$ 时，$a_0=0.33333\ \mathrm V$，$V_{out}$ 对 $V_{in1}$ 的中心斜率为 $-18.97\ \mathrm{V/V}$。截止边界为 $|\Delta I|=22.22\ \mu\mathrm A$，对应 $V_{in1}\approx1.48240$ 和 $1.51760\ \mathrm V$。中性区间为 $|V_{out}|=0.47140$ 至 $0.80000\ \mathrm V$。在 $V_{in1}=1.490\ \mathrm V$，代入输入转向公式得 $\Delta I\approx-12.64\ \mu\mathrm A$，第 2 步给出 $V_{out}\approx+0.199\ \mathrm V$。在 $1.400\ \mathrm V$，$I_{D1}=0.040\ \mathrm{mA}$、$I_{D2}=0.160\ \mathrm{mA}$，由第 3 步得 $V_{out}=0.8\ \mathrm V+\sqrt{0.22\ \mathrm{V^2}}\approx1.269\ \mathrm V$。
- $\beta_3=1.2\ \mathrm{mA/V^2}$ 时，$|\Delta I_c|\approx18.18\ \mu\mathrm A$，对应正扫切换输入 $V_{in1}\approx1.51439\ \mathrm V$ 和反扫切换输入 $1.48561\ \mathrm V$。中心放大图画出两个外侧分支和不稳定的中心平衡分支。
- 平衡时 $V_P=1.5-0.7-\sqrt{I_{SS}/\beta_n}=0.484\ \mathrm V$，转向过程中逐渐上升。完全转向前，NMOS 饱和所需 $V_D\ge V_{in,k}-V_{THN}\le1.024\ \mathrm V$，而负载使两端漏压均不低于 $1.568\ \mathrm V$。平台上，导通支路的漏压为 $V_D=1.568\ \mathrm V$。当较高栅压超过 $V_D+V_{THN}$，该 NMOS 进入三极区，使用 $I_{SS}=\tfrac12\beta_n[(V_{in,k}-V_{THN}-V_P)^2-(V_{in,k}-V_{THN}-V_D)^2]$ 求其公共源电压。所得 $V_P$ 随较高的栅压继续上升，并保持在示例尾管过驱动电压以上。

![差分输出随输入一变化的示例，含理想切换和迟滞分支](/q/R205/solution-transfer.zh.svg)

**常见错误：** 在差模增益中把 $g_{m3}$ 和 $g_{m5}$ 相加。$M_3$ 的栅极接对侧输出，因而产生负的差模电导。

**常见错误：** 把较弱交叉耦合时的竖直区间当作迟滞。理想模型的正反扫在同一输入电压到达该区间。
