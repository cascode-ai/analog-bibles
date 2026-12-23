# 详细步骤 - A292

没有电平移位器时，密勒补偿作用于双极点环路，只是把两个极点分裂开。这里 PMOS 源极跟随器 MT1 在密勒环路（$v_{o1}$ → MT1 → M6 → $v_{out}$ → $C_c$ → $v_{o1}$）内增加了第三个节点——M6 的栅极。写出三节点模型的特征多项式，追踪 $C_c$ 增大时其根的变化，再看栅极极点对可达带宽的影响。

### 第 1 步 — $C_c=0$ 时的极点

信号通路中的三个节点及其未补偿（$C_c=0$）极点为：

- 第一级输出 $v_{o1}$：共源共栅输出电阻 $R_I=1/G_I$ 极大，因此 $p_{o1}=-G_I/C_I$ 是最低的极点；
- 运放输出端 $v_{out}$：$p_{out}=-G_{II}/C_L$，其中 $G_{II}=g_{ds6}+g_{ds7}$；
- M6 栅极 $v_{G6}$：源极跟随器的输出电阻为 $1/(g_{mT1}+g_{mbT1}+g_{dsT1}+g_{dsT2})\approx 1/g_{mT1}$（若 MT1 衬底接源极，则 $g_{mbT1}=0$）。该高频节点的并联总电容为 $C_{G6}\approx C_{gs6}+C_{gd6}+C_{db,T2}+C_{sb,T1}$：由于 $v_{out}$ 是频率低得多的节点，在 $|p_{G6}|$ 附近已被 $C_L$ 旁路，因此 $C_{gd6}$ 不会按 M6 的直流增益 $g_{m6}R_{II}$ 发生密勒倍增（其低频密勒耦合反而会略微拉低 $p_{out}$）。故 $p_{G6}\approx -g_{mT1}/C_{G6}$，通常在三个极点中频率最高。

### 第 2 步 — 含 $C_c$ 的特征多项式与零点

将源极跟随器作单向建模，从 $v_{o1}$ 到 $v_{G6}$ 的传输函数为

$$
v_{G6}=\frac{g_{mT1}}{g_{mT1}+sC_{G6}}\,v_{o1}.
$$

在 $v_{o1}$ 处（第一级输出电流 $i_{o1}=g_{m1}v_{in}$）和 $v_{out}$ 处（PMOS 管 M6 从 $v_{out}$ 抽取小信号电流 $g_{m6}v_{G6}$）对跨接其间的 $C_c$ 列 KCL，得

$$
\bigl[G_I+s(C_I+C_c)\bigr]v_{o1}-sC_cv_{out}=i_{o1},
$$
$$
\left(\frac{g_{m6}g_{mT1}}{g_{mT1}+sC_{G6}}-sC_c\right)v_{o1}+\bigl[G_{II}+s(C_L+C_c)\bigr]v_{out}=0.
$$

消去 $v_{o1}$ 得 $v_{out}/i_{o1}=N(s)/P(s)$，其中特征多项式为

$$
P(s)=(g_{mT1}+sC_{G6})\left[(G_I+sC_I)(G_{II}+sC_L)+sC_c\bigl(G_I+G_{II}+s(C_I+C_L)\bigr)\right]+sC_cg_{m6}g_{mT1}.
$$

当 $C_c=0$ 时，$P(s)=(g_{mT1}+sC_{G6})(G_I+sC_I)(G_{II}+sC_L)$，恰好还原第 1 步的三个实极点。传递函数分子为 $N(s)=sC_c(g_{mT1}+sC_{G6})-g_{m6}g_{mT1}$。令 $\omega_g=g_{mT1}/C_{G6}=|p_{G6}|$，其精确零点为

$$
z_{R,L}=\frac{\omega_g}{2}\left[-1\pm\sqrt{1+\frac{4g_{m6}}{C_c\omega_g}}\right], \qquad z_L=-\omega_g-z_R.
$$

当 $g_{m6}/C_c\ll\omega_g$ 时，两零点简化为位于 $+g_{m6}/C_c$ 附近的右半平面零点和位于 $-\omega_g$ 附近的左半平面零点；若栅极极点较低（$g_{m6}/C_c\gtrsim\omega_g$），右半平面零点会明显低于 $g_{m6}/C_c$，并趋向 $\sqrt{g_{m6}\omega_g/C_c}$。

### 第 3 步 — $C_c$ 增大时的根轨迹

以 $C_c$ 为根轨迹参数改写 $P(s)=0$，可见共有三个开环极点（$p_{o1}$、$p_{out}$、$p_{G6}$）和三个有限开环零点（$s=0$ 以及 $sC_c$ 系数的两个根），因此三条根轨迹分支均终止于有限点，而不会趋于无穷远：

- $p_{o1}$ 向原点移动并成为主极点，$p_1\approx -G_IG_{II}/(g_{m6}C_c)$。
- $p_{out}$ 向高频移动（极点分裂），趋向栅极极点 $p_{G6}$，而 $p_{G6}$ 向低频方向内移。
- 将 $P(s)$ 中的 $sC_c$ 项除以 $sC_c$，得 $C_c\to\infty$ 时的极限方程 $(g_{mT1}+sC_{G6})[G_I+G_{II}+s(C_I+C_L)]+g_{m6}g_{mT1}=0$。忽略 $G_I+G_{II}$ 相对于 $g_{m6}$ 和 $|s|(C_I+C_L)$ 的项后，得

$$
C_{G6}(C_I+C_L)s^2+g_{mT1}(C_I+C_L)s+g_{mT1}g_{m6}=0,
$$
$$
\omega_0\approx\sqrt{\frac{g_{mT1}g_{m6}}{C_{G6}(C_I+C_L)}},\qquad \mathrm{Re}\,s\approx -\frac{g_{mT1}}{2C_{G6}},\qquad
\zeta_\infty\approx\frac{1}{2}\sqrt{\frac{g_{mT1}(C_I+C_L)}{g_{m6}C_{G6}}}.
$$

（若保留 $G_I+G_{II}$，极限实部会略微左移 $-(G_I+G_{II})/[2(C_I+C_L)]$。）

- 若 $\zeta_\infty < 1$（即大致 $|p_{G6}|<4g_{m6}/(C_I+C_L)$），外移的输出极点与内移的栅极极点在实轴上的分离点（break-away point）相遇，随后作为一对共轭复极点离开实轴。它们的实部几乎维持在 $-|p_{G6}|/2$ 附近，而虚部不断上升并趋于有限极限，故阻尼比下降并趋向 $\zeta_\infty$。
- 若 $|p_{G6}|\gg g_{m6}/C_L$（$\zeta_\infty\gg 1$），极点保持为实数：栅极极点几乎不动，输出极点在 $-g_{m6}/(C_I+C_L)$ 附近饱和，与普通两级运放相同。

### 第 4 步 — 根轨迹示例与相位裕度验证

取示例参数 $G_I=10$ nS、$C_I=0.1$ pF、$G_{II}=10\ \mu$S、$C_L=10$ pF、$g_{m6}=1$ mS（$g_{m6}/C_L=100$ Mrad/s）、$g_{mT1}=0.5$ mS、$C_{G6}=10$ pF（$|p_{G6}|=50$ Mrad/s）：

- $C_c=0$ 时，三个实极点分别位于 $-0.1$、$-1.0$ 和 $-50$ Mrad/s。
- $C_c$ 增大时，$p_{out}$ 与 $p_{G6}$ 在 $C_c\approx 13.6$ fF（$\approx 14$ fF）时于分离点 $-25.54$ Mrad/s 处相遇；其相比 $-|p_{G6}|/2=-25.0$ Mrad/s 多出的 $-0.5$ Mrad/s 正来自 $-(G_I+G_{II})/[2(C_I+C_L)]\approx -0.50$ Mrad/s。
- $C_c=5$ pF 时，主极点位于 $-20$ rad/s（$-G_IG_{II}/(g_{m6}C_c)$），共轭复极点位于 $(-25.5\pm j65.2)$ Mrad/s（$\zeta=0.364\approx 0.36$），已接近 $C_c\to\infty$ 时的有限极限 $\omega_0\approx 70.4$ Mrad/s（精确值 $70.7$ Mrad/s）与 $\zeta_\infty\approx 0.36$；此时精确零点为 $z_R=+78.1$ Mrad/s（明显低于 $g_{m6}/C_c=200$ Mrad/s）和 $z_L=-128.1$ Mrad/s。
- 若取 $g_{m1}=0.1$ mS，则 $C_c=2$ pF 对应 $g_{m1}/C_c=50$ Mrad/s，受欠阻尼复极点峰化及右半平面零点（$+135$ Mrad/s）影响，单位增益频率被推高至 $74.7$ Mrad/s，相位裕度为负（$\mathrm{PM}\approx -19^\circ$）；将 $C_c$ 增至 $5$ pF 后，$g_{m1}/C_c$ 降至 $20$ Mrad/s（$\omega_{ug}=22.6$ Mrad/s），相位裕度恢复至 $\mathrm{PM}\approx +69^\circ$。

![s 平面根轨迹：位于 −50 Mrad/s 的栅极极点与位于 −1.0 Mrad/s 的输出极点相向移动，在 Cc ≈ 14 fF 时于 −25.5 Mrad/s 处相遇，并在 Cc = 5 pF 时形成 −25.5 ± j65.2 Mrad/s 的复极点对，同时第一级极点移向原点](/q/A292/solution-locus.zh.svg)

### 第 5 步 — 对补偿的影响

- 若 $|p_{G6}|$ 远高于 $GB$（数倍，最好约 $10$ 倍），电路表现与普通两级运放相同；栅极极点仅增加约 $\arctan(GB/|p_{G6}|)$ 的额外相位滞后。
- 若 $|p_{G6}|$ 不够高，非主复极点对无法被推到 $\omega_0$ 以外且阻尼降低（出现峰化与振铃），同时右半平面零点也低于 $g_{m6}/C_c$。因此可达的 $GB\approx g_{m1}/C_c$ 受栅极极点限制：增大 $C_c$ 只能以降低 $GB$ 为代价恢复相位裕度；要保持 $GB$，必须通过增大 $g_{mT1}$（增大偏置电流或 MT1 宽长比）或减小 M6 栅极电容 $C_{G6}$ 来提高 $|p_{G6}|$。
