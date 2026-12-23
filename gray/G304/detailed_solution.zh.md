# 详细步骤 - G304

闭环极点是 $1 + a(s)f(s) = 0$ 的根。基本放大器贡献两个负实极点，$C_F$ 使电流并联反馈系数随频率变化，为环路增益增加一个零点。下面依次推导反馈系数与符号约定、绘制 $|f| \in [0, 0.01]$ 时的两种根轨迹、求解给定 $R_F$ 与 $R_E$ 下的闭环极点，并计算 $10\ \mathrm{kHz}$ 至 $100\ \mathrm{MHz}$ 内的 $|i_o/i_s|$。

### 第 1 步 — 反馈系数、符号约定与环路增益

在 [图 1] 的电流并联（shunt-series）结构中，$i_s$ 流入 $Q_1$ 基极（共射级，反相），而 $i_o$ 定义为流入 $Q_2$ 集电极（$Q_2$ 从基极电压到集电极电流为同相）。因此 [图 2] 所示基本放大器为反相放大器，低频增益 $a_0 = -4000$（幅值为题干给出的 $4000$）。基本放大器有两个负实极点 $p_1 = -2\pi(3\ \mathrm{MHz})$ 与 $p_2 = -2\pi(6\ \mathrm{MHz})$（幅值分别为 $|p_1|/(2\pi) = 3\ \mathrm{MHz}$、$|p_2|/(2\pi) = 6\ \mathrm{MHz}$），其传递函数为
$$
a(s) = \frac{a_0}{\left(1 - \dfrac{s}{p_1}\right)\left(1 - \dfrac{s}{p_2}\right)} = \frac{-4000}{\left(1 + \dfrac{s}{|p_1|}\right)\left(1 + \dfrac{s}{|p_2|}\right)} .
$$

对于电流并联反馈网络（$g$ 参数反向电流传输比 $f(s) = i_{fb}/i_o|_{v_i=0}$，取 $i_{e2} \approx i_{c2} = i_o$），将输入端交流短路（$v_{b1} = 0$）后，进入发射极节点的电流 $i_{e2}$ 在 $R_E$ 与 $Z_F = R_F \parallel (1/sC_F)$ 之间分流。经 $Z_F$ 流向 $Q_1$ 基极的反馈电流自端口 1 流出（因此流入反馈网络端口 1 的电流 $i_{fb}$ 为负）：
$$
f(s) = -\frac{R_E}{R_E + Z_F} = -\frac{R_E}{R_E + R_F}\cdot\frac{1 + sR_FC_F}{1 + s\dfrac{R_ER_F}{R_E + R_F}C_F} = f_0\,\frac{1 + s/\omega_z}{1 + s/\omega_p} .
$$
代入 $R_F = 5\ \mathrm{k\Omega}$、$R_E = 50\ \Omega$、$C_F = 1.5\ \mathrm{pF}$ 得：
- 低频反馈系数：$f_0 = -50/5050 = -0.009901$（$|f_0| \approx 0.00990$）。
- 反馈零点：$f_z = \omega_z/(2\pi) = 1/(2\pi R_FC_F) = 1/(2\pi \cdot 5\ \mathrm{k\Omega} \cdot 1.5\ \mathrm{pF}) = 21.22\ \mathrm{MHz}$（$\approx 21.2\ \mathrm{MHz}$）。
- 反馈极点：$f_p = \omega_p/(2\pi) = [(R_E + R_F)/R_E]\,f_z = 101\,f_z = 2.143\ \mathrm{GHz}$（$\approx 2.14\ \mathrm{GHz}$），高于 $100\ \mathrm{MHz}$ 二十余倍，画根轨迹时可忽略。

由于 $a_0 < 0$ 且 $f_0 < 0$，低频环路增益 $T_0 = a_0 f_0$ 为正值（确认为负反馈）：
$$
T_0 = a_0 f_0 = (-4000)\left(-\frac{50}{5050}\right) = 39.60 \approx 39.6 ,
\qquad
A_0 = \frac{a_0}{1 + T_0} = \frac{-4000}{40.604} = -98.51 \approx -98.5 ,
$$
故低频增益幅值 $|A_0| = 98.5$（$39.9\ \mathrm{dB}$）。若将 $i_o$ 参考箭头反向，则 $a_0$ 与 $f_0$ 同时变正（$a_0 = +4000$、$f_0 = +0.00990$、$A_0 = +98.5$），而环路增益 $T(s) = a(s)f(s)$、根轨迹、极点位置及幅频响应 $|i_o/i_s|$ 均完全不变。下文扫描根轨迹时，题干中的 $f$ 即表示 $|f|$ 从 $0$ 变化到 $0.01$，对应 $T_0 = |a_0|\,|f|$ 从 $0$ 变化到 $40$。

因此，环路增益 $T(s) = a(s)f(s)$ 的开环极点位于 $-3$ 和 $-6\ \mathrm{MHz}$；接入 $C_F$ 时还在 $-21.22\ \mathrm{MHz}$ 处有一个有限零点（忽略 $-2.14\ \mathrm{GHz}$ 的远极点）。

### 第 2 步 — 无 $C_F$ 时的根轨迹

令标度频率变量 $\tilde{s} = s/(2\pi)$（单位 MHz）。两个开环极点（$-3$ 与 $-6\ \mathrm{MHz}$）、无零点时，$1 + T(s) = 0$ 化为
$$
\left(1 + \frac{\tilde{s}}{3}\right)\left(1 + \frac{\tilde{s}}{6}\right) + T_0 = 0
\quad\Longrightarrow\quad
\tilde{s}^2 + (3 + 6)\tilde{s} + 18(1 + T_0) = 0 .
$$
实轴上的根轨迹段位于 $-3$ 与 $-6\ \mathrm{MHz}$ 之间。当判别式 $9^2 - 72(1 + T_0) = 0$，即 $T_0 = 1.5^2/18 = 0.125$（$|f| = 0.125/4000 = 3.125 \times 10^{-5} \approx 3.1 \times 10^{-5}$）时，两极点在中点 $\tilde{s} = -4.50\ \mathrm{MHz}$ 处相遇并分离。此后两根之和恒为 $-9\ \mathrm{MHz}$，两分支沿 $\mathrm{Re}\,\tilde{s} = -4.5\ \mathrm{MHz}$ 竖直上下分开，在扫描终点 $|f| = 0.01$（$T_0 = 40$）处到达 $-4.5 \pm j26.8\ \mathrm{MHz}$。

### 第 3 步 — 有 $C_F$ 时的根轨迹

忽略 $2.14\ \mathrm{GHz}$ 反馈极点后，位于 $-f_z = -21.22\ \mathrm{MHz}$ 的环路增益零点使特征方程变为
$$
\left(1 + \frac{\tilde{s}}{3}\right)\left(1 + \frac{\tilde{s}}{6}\right) + T_0\left(1 + \frac{\tilde{s}}{f_z}\right) = 0
\quad\Longrightarrow\quad
\tilde{s}^2 + \left(9 + \frac{18\,T_0}{21.22}\right)\tilde{s} + 18(1 + T_0) = 0 .
$$
对于两个实极点和一个位于其左侧的实零点，实轴上的轨迹段为 $[-6, -3]\ \mathrm{MHz}$ 与 $(-\infty, -21.22]\ \mathrm{MHz}$；复数部分是以零点（$-21.22\ \mathrm{MHz}$）为圆心的圆，半径为
$$
R = \sqrt{(f_z - 3)(f_z - 6)} = \sqrt{(21.221 - 3)(21.221 - 6)} = 16.65\ \mathrm{MHz} \approx 16.7\ \mathrm{MHz} .
$$
用未舍入的中间值计算：
- **分离点：** $\tilde{s} = -21.22 + 16.65 = -4.57\ \mathrm{MHz}$，对应 $T_0 = 0.159 \approx 0.16$（$|f| = 3.97 \times 10^{-5} \approx 4.0 \times 10^{-5}$）。
- **扫描终点（$|f| = 0.01$，$T_0 = 40$）：** 极点沿圆弧略微越过圆的最高／最低点，到达 $-21.5 \pm j16.7\ \mathrm{MHz}$（精确为 $-21.46 \pm j16.65\ \mathrm{MHz}$）。
- **重回实轴点（超出题设范围）：** 继续增大环路增益，圆弧将在 $T_0 = 78.7 \approx 79$（$|f| = 0.0197$）时于 $\tilde{s} = -21.22 - 16.65 = -37.87 \approx -37.9\ \mathrm{MHz}$ 处回到实轴，此后一支趋向零点 $-21.22\ \mathrm{MHz}$，另一支趋向 $-\infty$。

可见，反馈零点将根轨迹显著弯向远离 $j\omega$ 轴的左半平面。

![以 s/2π（MHz）表示的 |f| 从 0 到 0.01 全 s 平面根轨迹：无 CF 时沿 −4.5 MHz 竖直分开，|f0| = 0.0099 时到达 −4.5 ± j26.7 MHz；有 CF 时沿以 −21.2 MHz 为圆心、半径 16.7 MHz 的圆弧运动，到达 −21.3 ± j16.7 MHz](/q/G304/solution-root-loci.zh.svg)

### 第 4 步 — $|f_0| = 0.00990$ 时的闭环极点

将未舍入的 $T_0 = 4000 \times 50/5050 = 39.604$ 代入两个二次方程（$\tilde{s} = s/(2\pi)$，单位 MHz）：

| 情形 | $\tilde{s}$ 项系数（MHz） | 常数项（$\mathrm{MHz}^2$） | 极点 $s/(2\pi)$（MHz） | $f_n = \omega_n/(2\pi)$ | $Q$ |
|---|---|---|---|---|---|
| 无 $C_F$ | $9.00$ | $730.9$ | $-4.5 \pm j26.7$ | $27.0\ \mathrm{MHz}$ | $3.0$ |
| 有 $C_F$ | $42.6$ | $730.9$ | $-21.3 \pm j16.7$ | $27.0\ \mathrm{MHz}$ | $0.63$ |

具体计算：
- **无 $C_F$：** $\tilde{s} = -4.50 \pm j\sqrt{730.87 - 4.50^2} = -4.50 \pm j26.66 \approx -4.5 \pm j26.7\ \mathrm{MHz}$，$f_n = \sqrt{730.87} = 27.03 \approx 27.0\ \mathrm{MHz}$，$Q = 27.03/9.00 = 3.00$。
- **有 $C_F$：** $\tilde{s} = -21.30 \pm j\sqrt{730.87 - 21.30^2} = -21.30 \pm j16.65 \approx -21.3 \pm j16.7\ \mathrm{MHz}$，自然频率同样为 $f_n = 27.0\ \mathrm{MHz}$，$Q = 27.03/42.59 = 0.635 \approx 0.63$（与负实轴夹角 $\arctan(16.65/21.30) = 38.0^\circ$）。可见 $C_F$ 不改变自然频率，只增大了阻尼。

若再计入 $2.143\ \mathrm{GHz}$ 的反馈极点，三次方程 $(1 + \tilde{s}/3)(1 + \tilde{s}/6)(1 + \tilde{s}/2143) + 39.604(1 + \tilde{s}/21.221) = 0$ 的根为 $-21.47 \pm j16.79\ \mathrm{MHz}$（$\approx -21.5 \pm j16.8\ \mathrm{MHz}$）以及 $-2.109\ \mathrm{GHz}$（$\approx -2.11\ \mathrm{GHz}$），证实了二极点估算的准确性。

### 第 5 步 — 闭环增益幅值 $|i_o/i_s|$

闭环电流增益为 $A(s) = a(s)/[1 + a(s)f(s)]$。由于 $f(s)$ 在 $-21.22\ \mathrm{MHz}$ 处的零点只出现在分母中，它**不是** $i_o/i_s$ 的零点（即“幻零点”，phantom zero）。在精确二端口模型中，$f(s)$ 位于 $-2.143\ \mathrm{GHz}$ 的极点会在 $A(s)$ 中引入一个 $-2.143\ \mathrm{GHz}$ 的远端闭环零点，并与 $-2.109\ \mathrm{GHz}$ 的远端闭环极点几乎抵消。因此在 $10\ \mathrm{kHz}\text{–}100\ \mathrm{MHz}$ 范围内，闭环传递函数可准确近似为二极点低通形式：
$$
\frac{i_o}{i_s}(s) \approx \frac{A_0}{1 + \dfrac{s}{Q\omega_n} + \dfrac{s^2}{\omega_n^2}},
\qquad
A_0 = -98.5\ (|A_0| = 98.5 = 39.9\ \mathrm{dB}),
\qquad
\frac{\omega_n}{2\pi} = 27.0\ \mathrm{MHz} .
$$

按精确二端口式 $A(s) = a(s)/[1 + a(s)f(s)]$ 计算的代表性幅值 $|i_o/i_s|$（有 $C_F$ 时，上述二极点近似在 $10\ \mathrm{kHz}\text{–}100\ \mathrm{MHz}$ 内与精确值偏差小于 $1.5\%$，在 $20$、$30$、$50$、$100\ \mathrm{MHz}$ 处依次为 $78.8$、$55.9$、$26.0$、$7.1$）：

| 频率 | $1\ \mathrm{MHz}$ | $5\ \mathrm{MHz}$ | $10\ \mathrm{MHz}$ | $20\ \mathrm{MHz}$ | $30\ \mathrm{MHz}$ | $50\ \mathrm{MHz}$ | $100\ \mathrm{MHz}$ |
|---|---|---|---|---|---|---|---|
| 无 $C_F$ | $98.6$ | $102$ | $113$ | $191$ | $226$ | $39.4$ | $7.7$ |
| 有 $C_F$ | $98.5$ | $97.7$ | $94.7$ | $79.1$ | $56.4$ | $26.4$ | $7.2$ |

![10 kHz 至 100 MHz 对数坐标下的闭环电流增益幅值 |io/is|：低频 98.5（39.9 dB）；无 CF 时在 26.3 MHz 处峰值 300（+9.7 dB），−3 dB 位于 41.2 MHz；有 CF 时无峰化，−3 dB 位于 24.2 MHz；高频均按 −40 dB/dec 滚降](/q/G304/solution-gain.zh.svg)

- **无 $C_F$（$Q = 3.00 > 1/\sqrt{2}$）：** 几 MHz 以下平坦于 $98.5$（$39.9\ \mathrm{dB}$），在 $f_{\text{pk}} = f_n\sqrt{1 - 1/(2Q^2)} = 26.3\ \mathrm{MHz}$ 处产生 $|A|_{\text{pk}} = |A_0|\,Q/\sqrt{1 - 1/(4Q^2)} = 300$（相对低频 $+9.7\ \mathrm{dB}$）的谐振峰，$-3\ \mathrm{dB}$ 频率为 $41.2\ \mathrm{MHz}$，随后按 $-40\ \mathrm{dB/dec}$ 滚降（$100\ \mathrm{MHz}$ 处为 $7.7$）。
- **有 $C_F$（$Q = 0.635 < 1/\sqrt{2} \approx 0.707$）：** 幅频响应单调下降、无峰化，在数 MHz 内保持平坦于 $98.5$，在 $24.0\ \mathrm{MHz}$ 处下降 $3\ \mathrm{dB}$（精确三极点模型为 $24.2\ \mathrm{MHz}$），随后按 $-40\ \mathrm{dB/dec}$ 滚降（$100\ \mathrm{MHz}$ 处为 $7.1$［二极点］/ $7.2$［精确三极点］）。
