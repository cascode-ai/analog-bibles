# 详细步骤 - A166

负载管 M3 的栅压固定，因此由它设定偏置电流。由该电流求出各器件的 $g_m$ 和 $g_{ds}$，计算共源共栅支路的输出电阻与负载的并联值，并分别验证近似增益 $-g_{m1}R_{out}$ 与精确小信号节点表达式。然后与图中的传输曲线比较，并注意全部饱和的区域有多窄。

### 第 1 步 — 偏置电流

M3 处于饱和，$V_{SG3}=V_{DD}-V_{GG3}=5-2.3=2.7$ V。用平方律计算（按手算惯例，直流偏置中不计 $(1+\lambda v_{DS})$ 因子）：

$$
I_D=\frac{K'_P}{2}\frac{W}{L}(V_{SG3}-|V_{TP}|)^2=\frac{(50\ \mu\mathrm{A/V^2})(2)}{2}(2.7-0.7)^2=200\ \mu\mathrm{A}.
$$

M1 和 M2 流过相同的漏极电流、具有相同的 $W/L=2$，且忽略体效应（以及直流中的 $\lambda$），因此

$$
V_{OV1}=V_{OV2}=\sqrt{\frac{2I_D}{K'_N(W/L)}}=\sqrt{\frac{2(200\ \mu\mathrm{A})}{(110\ \mu\mathrm{A/V^2})(2)}}=1.348\ \mathrm{V},
\qquad
V_{GS1}=V_{GS2}=0.7+1.348=2.048\ \mathrm{V}\approx 2.05\ \mathrm{V}.
$$

### 第 2 步 — 小信号参数

在常规饱和区小信号近似（$\lambda V_{DS}\ll 1$）下，由 $g_m\approx\sqrt{2K'(W/L)I_D}$ 和 $g_{ds}\approx\lambda I_D$：

$$
\begin{aligned}
g_{m1}=g_{m2}&=\sqrt{2(110\ \mu\mathrm{A/V^2})(2)(200\ \mu\mathrm{A})}=296.6\ \mu\mathrm{S}\approx 297\ \mu\mathrm{S},\\
g_{ds1}=g_{ds2}&=(0.04\ \mathrm{V^{-1}})(200\ \mu\mathrm{A})=8\ \mu\mathrm{S}\quad(r_{ds1}=r_{ds2}=125\ \mathrm{k\Omega}),\\
g_{ds3}&=(0.05\ \mathrm{V^{-1}})(200\ \mu\mathrm{A})=10\ \mu\mathrm{S}\quad(r_{ds3}=100\ \mathrm{k\Omega}).
\end{aligned}
$$

### 第 3 步 — 输出电阻与增益

从共源共栅管 M2 的漏极向下看，该管由 $r_{ds1}$ 作源极负反馈（$v_{gs2}=-v_1$，忽略体效应），代入未舍入的 $g_{m2}=296.65\ \mu\mathrm{S}$：

$$
R_{down}=r_{ds1}+r_{ds2}+g_{m2}r_{ds1}r_{ds2}=250\ \mathrm{k\Omega}+(296.65\ \mu\mathrm{S})(125\ \mathrm{k\Omega})^2=4.89\ \mathrm{M\Omega}.
$$

向上看，负载管 M3 呈现 $r_{ds3}=100\ \mathrm{k\Omega}$。二者并联得 $R_{out}=R_{down}\parallel r_{ds3}=98.0\ \mathrm{k\Omega}\approx r_{ds3}$，因此输出电阻主要由负载决定：

$$
A_v\approx -g_{m1}R_{out}=-(296.65\ \mu\mathrm{S})(97.99\ \mathrm{k\Omega})=-29.1\ \mathrm{V/V},
$$

进一步简化取 $R_{out}\approx r_{ds3}$，得到教材的手算估计

$$
A_v\approx -\frac{g_{m1}}{g_{ds3}}=-\frac{296.65\ \mu\mathrm{S}}{10\ \mu\mathrm{S}}=-29.7\ \mathrm{V/V}.
$$

若不作近似，设 $v_1$ 为 M1–M2 中间节点的小信号电压。由于 M2 的栅极以及 M3 的栅极和源极均为交流地（$v_{gs2}=-v_1$，$v_{sg3}=0$），对节点 1 和输出节点分别列基尔霍夫电流定律（KCL）方程：

$$
\begin{aligned}
g_{m1}v_{in}+g_{ds1}v_1-\bigl[-g_{m2}v_1+g_{ds2}(v_{out}-v_1)\bigr]&=0,\\
-g_{m2}v_1+g_{ds2}(v_{out}-v_1)+g_{ds3}v_{out}&=0.
\end{aligned}
$$

由第二式得 $v_1=\dfrac{g_{ds2}+g_{ds3}}{g_{m2}+g_{ds2}}v_{out}$，代入第一式即得精确节点增益：

$$
A_v=\frac{v_{out}}{v_{in}}=-\frac{g_{m1}(g_{ds2}+g_{m2})}{g_{ds1}g_{ds2}+g_{ds1}g_{ds3}+g_{ds2}g_{ds3}+g_{ds3}g_{m2}}=-28.3\ \mathrm{V/V}.
$$

其幅值略低于 $-29.1\ \mathrm{V/V}$，因为短路跨导 $G_m=g_{m1}(g_{m2}+g_{ds2})/(g_{ds1}+g_{m2}+g_{ds2})=289.1\ \mu\mathrm{S}$ 比 $g_{m1}$ 低约 2.6%，这是由于 $g_{m1}v_{in}$ 有一小部分经 $r_{ds1}$ 分流。因此小信号增益约为 $-30\ \mathrm{V/V}$（视近似程度为 $-28.3$ 至 $-29.7\ \mathrm{V/V}$）。

### 第 4 步 — 全部饱和的区域有多窄

当 $v_{OUT}\ge V_{GG2}-V_{TN}=3.4-0.7=2.7$ V 时 M2 饱和，当 $v_{OUT}\le V_{GG3}+|V_{TP}|=2.3+0.7=3.0$ V 时 M3 饱和。这 0.3 V 的输出窗口除以约 28–30 的增益，只对应 $v_{IN}\approx 2.05$–$2.09$ V 附近约 10–11 mV 的输入。M1 在此处也恰好位于自身的饱和边缘：$V_{DS1}=3.4-V_{GS2}=3.4-2.048=1.352$ V，而 $V_{OV1}=1.348$ V。若在直流电流中保留 $(1+\lambda v_{DS})$ 因子，窗口内 M3 提供约 220–223 µA，M1 进入线性区约 50–76 mV（中点处约 60 mV），因此严格来说不存在三个器件同时饱和的点；上面的增益是标称的手算值（将 220 µA 代入手算小信号公式得 $-27.0$ 至 $-28.3\ \mathrm{V/V}$）。

### 第 5 步 — 与图中传输曲线比较

尽管图中每 0.5 V 标出了图解作图点 A–K（点 E 为 2.0 V，点 F 为 2.5 V）并以 0.1 V 的 $v_{IN}$ 折线步长绘制传输曲线，但即便是 0.1 V 的步长也比约 10–11 mV 的高增益窗口宽近 10 倍。图中最陡的一段直线直接连接 $v_{IN}=2.0$ V（$v_{OUT}\approx 3.58$ V）与 $v_{IN}=2.1$ V（$v_{OUT}\approx 2.48$ V），弦斜率为 $-10.9\ \mathrm{V/V}$；在粗糙坐标轴上按 $v_{IN}=2.0\to 2.1$ V、$v_{OUT}=3.5\to 2.5$ V 读出的平均斜率为

$$
\frac{\Delta v_{OUT}}{\Delta v_{IN}}\approx\frac{2.5-3.5}{2.1-2.0}=-10\ \mathrm{V/V},
$$

约为计算增益的三分之一。这一平均值覆盖了 M3（3.0 V 以上）或 M2（2.7 V 以下）已退出饱和、增益低得多的范围。

用 ngspice 对同一 level-1 模型作精细大信号扫描与小信号 `.tf` 验证（直流中保留 $\lambda$），可以分辨出过渡区的细节：

| $v_{IN}$ (V) | 2.00 | 2.05 | 2.07 | 2.08 | 2.085 | 2.09 | 2.10 | 2.12 | 2.15 |
|---|---|---|---|---|---|---|---|---|---|
| $v_{OUT}$ (V) | 3.58 | 3.32 | 3.14 | 2.97 | 2.83 | 2.70 | 2.48 | 2.23 | 2.02 |
| 局部斜率 (V/V) | −4.2 | −6.9 | −11.5 | −27.7 | −27.1 | −26.4 | −17.3 | −9.2 | −5.3 |

在 M3 刚进入饱和的 $v_{IN}\approx 2.079$ V、$v_{OUT}\approx 3.00$ V 处，峰值局部斜率达到 $-27.8\ \mathrm{V/V}$（$\approx -28\ \mathrm{V/V}$；$2.08$ V 处为 $-27.7\ \mathrm{V/V}$，窗口中点 $v_{IN}=2.085$ V、$v_{OUT}=2.83$ V 处为 $-27.1\ \mathrm{V/V}$），与小信号增益一致；在两侧 20–30 mV 内即降到约 $-10\ \mathrm{V/V}$。因此，计算得到的约 $-30\ \mathrm{V/V}$（精确节点值为 $-28.3\ \mathrm{V/V}$）与狭窄高增益窗口内的真实局部斜率相符，而粗糙采样的题图曲线只显示了平均后的、小得多的斜率。
