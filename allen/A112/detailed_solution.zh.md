# 详细步骤 - A112

电阻在 M1 的 $i_D$–$v_{DS}$ 平面上给出一条直的负载线。对每个输入电压，该直线与 $v_{GS}=v_{IN}$ 时 M1 输出特性曲线的交点就是电压传输特性曲线上的一个点 $(v_{IN},v_{OUT})$。下面先画出负载线图解，再按截止、饱和、线性三个工作区分别计算交点，最后核对 $\lambda$ 的影响。

### 第 1 步 — 负载线与器件曲线

由于 M1 的源极和衬底均接地（$v_{SB} = 0$，无体效应，故 $V_T = 0.7\ \mathrm{V}$ 为常数），其端电压为 $v_{GS} = v_{IN}$、$v_{DS} = v_{OUT}$。从 $V_{DD}$ 经负载电阻 $R$ 到漏极列 KVL，得负载线

$$
i_D=\frac{V_{DD}-v_{OUT}}{R}=\frac{5\ \mathrm{V}-v_{OUT}}{10\ \mathrm{k\Omega}},
$$

它是从 $(v_{DS},i_D)=(5\ \mathrm{V},\,0)$ 到 $(0,\,0.5\ \mathrm{mA})$ 的直线。

图解时先忽略 $\lambda$。当 $v_{GS} \ge V_T$ 时，MOS 管漏极电流为

$$
i_D=\frac{K'W}{2L}(v_{GS}-V_T)^2\ \ (v_{DS}\ge v_{GS}-V_T),\qquad
i_D=\frac{K'W}{L}\left[(v_{GS}-V_T)v_{DS}-\frac{v_{DS}^2}{2}\right]\ \ (0 \le v_{DS}<v_{GS}-V_T),
$$

而 $v_{GS} \le V_T$ 时 $i_D = 0$。代入 $K'W/L=(110\ \mu\mathrm{A/V^2})(2)=220\ \mu\mathrm{A/V^2}$ 与 $V_T = 0.7\ \mathrm{V}$，得

$$
i_D=(110\ \mu\mathrm{A/V^2})(v_{GS}-0.7\ \mathrm{V})^2\ \ (v_{DS}\ge v_{GS}-V_T),\qquad
i_D=(220\ \mu\mathrm{A/V^2})\left[(v_{GS}-0.7\ \mathrm{V})v_{DS}-\frac{v_{DS}^2}{2}\right]\ \ (v_{DS}<v_{GS}-V_T).
$$

饱和边界 $v_{DS}=v_{GS}-V_T$ 是抛物线 $i_D=(110\ \mu\mathrm{A/V^2})v_{DS}^2$。

![vGS 从 1.5 V 到 5 V 时 M1 的输出特性、10 kΩ 负载线及其交点](/q/A112/solution-loadline.zh.svg)

随着 $v_{IN}$ 从 $0$ 升高到 $5\ \mathrm{V}$，沿负载线从右向左（或随 $v_{IN}$ 减小从左向右）依次读出各交点，就描出了电压传输特性曲线。

### 第 2 步 — 截止区：最大输出

$v_{IN}\le V_T=0.7\ \mathrm{V}$ 时 M1 截止，$i_D=0$。交点是负载线在 $i_D=0$ 处的右端点，故

$$
v_{OUT}=V_{DD}=5\ \mathrm{V}.
$$

与二极管连接的 PMOS 负载不同，电阻没有阈值压降，所以 $v_{OUT}(\max)=5\ \mathrm{V}$。

### 第 3 步 — 饱和区

刚超过阈值时 $v_{OUT}$ 较大（$v_{OUT} \ge v_{IN}-V_T$），M1 饱和。令饱和电流等于负载线电流，得

$$
v_{OUT}=V_{DD}-R\,\frac{K'W}{2L}(v_{IN}-V_T)^2=5\ \mathrm{V}-(1.1\ \mathrm{V^{-1}})(v_{IN}-0.7\ \mathrm{V})^2.
$$

典型点：$v_{IN}=1\ \mathrm{V}$ 时 $v_{OUT}=4.90\ \mathrm{V}$，$v_{IN}=1.5\ \mathrm{V}$ 时为 $4.30\ \mathrm{V}$，$v_{IN}=2\ \mathrm{V}$ 时为 $5-1.1(1.3)^2=3.14\ \mathrm{V}$。当 $v_{OUT}=v_{IN}-V_T$ 时 M1 离开饱和区；令 $x=v_{IN}-V_T$，即 $5-1.1x^2=x$（$1.1x^2+x-5=0$），取正根得 $x=\frac{-1+\sqrt{1+22}}{2.2}=1.725\ \mathrm{V}$：

$$
v_{IN}=2.43\ \mathrm{V},\qquad v_{OUT}=1.73\ \mathrm{V},\qquad
\frac{dv_{OUT}}{dv_{IN}}=-2(1.1\ \mathrm{V^{-1}})(1.725\ \mathrm{V})=-3.80\ \mathrm{V/V}\approx -3.8\ \mathrm{V/V}.
$$

在饱和区内，$\left|dv_{OUT}/dv_{IN}\right|=2.2(v_{IN}-V_T)$ 随输入线性增大，到该边界处达到 $3.8\ \mathrm{V/V}$。

### 第 4 步 — 线性区：最小输出

$v_{IN}>2.43\ \mathrm{V}$ 时交点位于饱和抛物线左侧，M1 工作在线性区：

$$
(220\ \mu\mathrm{A/V^2})\left[(v_{IN}-0.7\ \mathrm{V})v_{OUT}-\frac{v_{OUT}^2}{2}\right]=\frac{5\ \mathrm{V}-v_{OUT}}{10\ \mathrm{k\Omega}}.
$$

两边同乘 $10\ \mathrm{k\Omega}$，化为关于 $v_{OUT}$ 的二次方程（电压以 V 计）：

$$
1.1v_{OUT}^2-\left[2.2(v_{IN}-0.7)+1\right]v_{OUT}+5=0.
$$

对此式两边求隐函数导数得 $\frac{dv_{OUT}}{dv_{IN}}=-\frac{2.2\,v_{OUT}}{1+2.2(v_{IN}-0.7-v_{OUT})}$；它在边界 $v_{OUT}=v_{IN}-0.7$ 处与饱和区斜率 $-3.80\ \mathrm{V/V}$ 连续衔接，且随着 $v_{IN}$ 继续增大，分子减小、分母增大，斜率幅值单调递减。因此饱和–线性边界确为整条传输特性曲线最陡的点。

当 $v_{IN}=5\ \mathrm{V}$ 时，方程化为 $1.1v_{OUT}^2-10.46v_{OUT}+5=0$，取满足 $v_{OUT} < v_{IN}-V_T = 4.3\ \mathrm{V}$ 的物理根：

$$
v_{OUT}=\frac{10.46-\sqrt{10.46^2-4(1.1)(5)}}{2(1.1)}=0.505\ \mathrm{V}.
$$

在 $0$–$5\ \mathrm{V}$ 输入范围内的各交点汇总（$\lambda = 0$）：

| $v_{IN}$ (V) | 0–0.7 | 1 | 1.5 | 2 | 2.43 | 2.5 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|---|---|---|
| $v_{OUT}$ (V) | 5 | 4.90 | 4.30 | 3.14 | 1.73 | 1.52 | 1.01 | 0.664 | 0.505 |
| 工作区 | 截止 | 饱和 | 饱和 | 饱和 | 边界 | 线性 | 线性 | 线性 | 线性 |

### 第 5 步 — 传输特性、输出范围与 $\lambda$ 核对

![10 kΩ 负载时 M1 的电压传输特性，从 5 V 降到 0.505 V](/q/A112/solution-curves.zh.svg)

输出在 $v_{IN}=0.7\ \mathrm{V}$ 以前保持 $5\ \mathrm{V}$ 平坦；M1 饱和时按平方律下降，在饱和–线性边界 $(2.43\ \mathrm{V},\,1.73\ \mathrm{V})$ 处斜率最陡，约为 $-3.8\ \mathrm{V/V}$；随后在线性区趋于平缓。对 $0\le v_{IN}\le 5\ \mathrm{V}$：

$$
v_{OUT}(\max)=5\ \mathrm{V},\qquad v_{OUT}(\min)\approx 0.5\ \mathrm{V}\ (0.505\ \mathrm{V}).
$$

**沟道长度调制核对（$\lambda = 0.04\ \mathrm{V^{-1}}$）：** 在饱和区计入因子 $(1+\lambda v_{DS})$ 后，有 $R\frac{K'W}{2L}(v_{IN}-V_T)^2(1+\lambda v_{OUT}) = V_{DD} - v_{OUT}$，解得

$$
v_{OUT}=\frac{V_{DD}-R\frac{K'W}{2L}(v_{IN}-V_T)^2}{1+\lambda R\frac{K'W}{2L}(v_{IN}-V_T)^2}=\frac{5-1.1(v_{IN}-0.7)^2}{1+0.044(v_{IN}-0.7)^2}\ \mathrm{V}.
$$

这使饱和电流略有增大，饱和区各点略为下移：例如 $v_{IN}=2\ \mathrm{V}$ 时输出为 $2.92\ \mathrm{V}$（而非 $3.14\ \mathrm{V}$），饱和边界略微左移至 $(2.38\ \mathrm{V},\,1.68\ \mathrm{V})$。由于题给线性区表达式不含 $\lambda$ 项，$v_{OUT}(\min)$ 仍为 $0.505\ \mathrm{V}\approx 0.5\ \mathrm{V}$（即便像 SPICE Level 1 那样在线性区也保留因子 $(1+\lambda v_{DS})$，仍有 $v_{OUT}(\min)=0.495\ \mathrm{V}\approx 0.50\ \mathrm{V}$）。
