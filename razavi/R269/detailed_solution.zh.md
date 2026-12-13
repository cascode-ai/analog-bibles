# 详细解答 - R269

**思路：** 抓住电容 $C_1$ 跨接在输出节点 $Y$ 与共栅节点 $G$ 之间所引入的电流分流约束。在图 5.60(c) 中，$C_1$ 的正极板接节点 $Y$（$M_3$ 的漏极），负极板沿水平连续的共栅引线接节点 $G$（$M_1$ 的栅极与二极管连接管 $M_2$ 的栅漏节点），按照教材原理图惯例，三个未单画出体端引线的 NMOS 晶体管衬底均接地。由于 $C_1$ 跨接在 $Y$ 与 $G$ 之间，经 $M_3$、$M_1$ 从节点 $Y$ 抽走的放电电流会从 $C_1$ 负极板流入节点 $G$，从而抵消一部分进入 $M_2$ 的参考电流，使任意时刻都满足 $I_{D1} + I_{D2} = I_{\mathrm{REF}}$。依次追踪 $M_3$ 与 $M_1$ 退出饱和区的转折时刻，即可完整确定 $V_Y(t)$ 与 $V_X(t)$ 的分段波形。

### 电路连接、器件模型与 KCL 方程

记 $M_2$ 与 $M_1$ 的共栅节点为 $G$，电容电压为 $V_{C1}(t) = V_Y(t) - V_G(t)$，题目给定初始压差 $V_{C1}(0) = V_{DD} = 3\ \mathrm{V}$。忽略远小于外接电容 $C_1$ 的器件寄生电容，设从节点 $Y$ 流入 $C_1$ 正极板（并从负极板流入节点 $G$）的电流为 $I_{C1} = C_1\,\frac{d(V_Y - V_G)}{dt}$。分别对节点 $Y$、节点 $G$ 与节点 $X$ 列写 KCL：

$$
\begin{aligned}
I_{D3} + C_1\frac{d(V_Y - V_G)}{dt} &= 0,\\
I_{\mathrm{REF}} + C_1\frac{d(V_Y - V_G)}{dt} &= I_{D2},\\
I_{D3} &= I_{D1}.
\end{aligned}
$$

消去前两式中的电容电流（等价于对包含 $Y$、$C_1$ 与 $G$ 的广义节点列写 KCL），得到对任意 $t \ge 0$ 恒成立的基本关系：

$$
I_{D1} + I_{D2} = I_{\mathrm{REF}}, \qquad I_{D3} = I_{D1}, \qquad C_1\frac{d(V_Y - V_G)}{dt} = -I_{D1}.
$$

由于 $M_1$、$M_2$、$M_3$ 为相同晶体管，三者具有相同的跨导参数 $\beta = \mu_n C_{ox}(W/L)$。各管衬底接地（$V_{B1} = V_{B2} = V_{B3} = 0$）时，$M_1$ 与 $M_2$ 的源极接地（$V_{SB1} = V_{SB2} = 0$），阈值电压为 $V_{TH1} = V_{TH2} = V_{TH0} = 0.7\ \mathrm{V}$；上管 $M_3$ 的源极电压为 $V_X \ge 0$，计入体效应后的阈值电压为

$$
V_{TH3}(V_X) = V_{TH0} + \gamma\left(\sqrt{2\Phi_F + V_X} - \sqrt{2\Phi_F}\right),
$$

其中由表 2.1 取 $\gamma = 0.45\ \mathrm{V}^{1/2}$、$2\Phi_F = 0.9\ \mathrm{V}$。按本章手算波形分析的常规模型，主解忽略沟道长度调制（$\lambda \approx 0$）：在饱和区（$V_{DS} \ge V_{GS} - V_{TH} > 0$）有 $I_D = \frac{1}{2}\beta(V_{GS} - V_{TH})^2$；在线性区（$0 \le V_{DS} < V_{GS} - V_{TH}$）有 $I_D = \beta\left[(V_{GS} - V_{TH})V_{DS} - \frac{1}{2}V_{DS}^2\right]$。若计入表 2.1 中的 $\lambda = 0.1\ \mathrm{V}^{-1}$，由于共源共栅管 $M_3$ 对节点 $X$ 的屏蔽作用，仅会使初始阶段 $V_X$ 随 $V_Y$ 下降出现极轻微的下倾，不改变三个工作阶段与 $0\ \mathrm{V}$ 终态。

此外，$M_2$ 为二极管连接（$V_{DS2} = V_{GS2} = V_G$），只要 $I_{D2} > 0$ 就始终工作在饱和区，满足 $I_{D2} = \frac{1}{2}\beta(V_G - V_{TH0})^2$。

### 阶段 1：三管均处于饱和区（$0 \le t \le t_1$）

先考虑正常的共源共栅栅极偏置 $V_b$，使 $t = 0^+$ 时 $M_1$ 与 $M_3$ 均工作在饱和区（下面立即验证 $V_b$ 所需满足的条件）。由于 $M_1$ 与 $M_2$ 完全相同，具有相同的栅源电压 $V_{GS1} = V_{GS2} = V_G$ 和阈值电压 $V_{TH0}$，且均在饱和区，两管电流必然相等：

$$
I_{D1} = I_{D2} \quad \Longrightarrow \quad I_{D1} = I_{D2} = I_{D3} = \frac{I_{\mathrm{REF}}}{2}.
$$

定义对应于电流 $I_{\mathrm{REF}}/2$ 的过驱动电压：

$$
\Delta V_{1/2} \equiv \sqrt{\frac{2(I_{\mathrm{REF}}/2)}{\beta}} = \sqrt{\frac{I_{\mathrm{REF}}}{\beta}}.
$$

在整个阶段 1 中，共栅电压保持恒定：

$$
V_G(t) = V_{G0} = V_{TH0} + \Delta V_{1/2}.
$$

由电容压差 $V_Y - V_G$ 在 $t = 0$ 不能跃变，节点 $Y$ 的初始电压为

$$
V_Y(0^+) = V_{DD} + V_{G0} = V_{DD} + V_{TH0} + \sqrt{\frac{I_{\mathrm{REF}}}{\beta}},
$$

该值高于 $V_{DD}$，对任何常规偏置 $V_b \le V_{DD} + V_{TH3}$ 均保证 $M_3$ 在 $t = 0^+$ 处于饱和区。由于饱和的 $M_3$ 同样具有跨导参数 $\beta$ 且流过 $I_{D3} = I_{\mathrm{REF}}/2$，其栅源过驱动电压也等于 $\Delta V_{1/2}$：

$$
V_b - V_{X0} - V_{TH3}(V_{X0}) = \Delta V_{1/2} \quad \Longrightarrow \quad V_{X0} + V_{TH3}(V_{X0}) = V_b - \sqrt{\frac{I_{\mathrm{REF}}}{\beta}}.
$$

（若忽略 $M_3$ 的体效应，即取 $\gamma = 0$，则直接简化为 $V_{X0} = V_b - V_{TH0} - \sqrt{I_{\mathrm{REF}}/\beta}$。）因此在阶段 1 内 $V_X(t) = V_{X0}$ 保持水平恒定。检验 $M_1$ 的饱和条件 $V_{DS1} \ge V_{GS1} - V_{TH0}$ 即要求 $V_{X0} \ge \Delta V_{1/2}$，对应的偏置条件为

$$
V_b \ge 2\Delta V_{1/2} + V_{TH3}(\Delta V_{1/2}).
$$

由于阶段 1 内 $\dot{V}_G = 0$，有 $C_1\dot{V}_Y = -I_{\mathrm{REF}}/2$，故 $V_Y(t)$ 以恒定斜率 $-I_{\mathrm{REF}}/(2C_1)$ 线性下降：

$$
V_Y(t) = V_{DD} + V_{TH0} + \Delta V_{1/2} - \frac{I_{\mathrm{REF}}}{2C_1}\,t.
$$

当 $M_3$ 下降至饱和区与线性区边界 $V_{DS3} = V_{GS3} - V_{TH3}(V_{X0})$，即 $V_Y(t_1) - V_{X0} = \Delta V_{1/2}$ 时，阶段 1 在 $t = t_1$ 结束：

$$
V_Y(t_1) = V_{X0} + \Delta V_{1/2} = V_b - V_{TH3}(V_{X0}), \qquad t_1 = \frac{2C_1\left(V_{DD} + V_{TH0} - V_{X0}\right)}{I_{\mathrm{REF}}}.
$$

### 阶段 2：$M_3$ 进入线性区而 $M_1$ 仍饱和（$t_1 < t \le t_2$）

当 $V_Y$ 降至 $V_Y(t_1)$ 以下时，$M_3$ 进入线性区；而只要 $V_X > \Delta V_{1/2}$，$M_1$ 仍然处于饱和区（若恰好 $V_{X0} = \Delta V_{1/2}$，则 $t_2 = t_1$，电路直接进入阶段 3）。在 $M_1$ 保持饱和期间，$M_1$ 与 $M_2$ 仍然维持 $I_{D1} = I_{D2} = I_{\mathrm{REF}}/2$ 和 $V_G(t) = V_{G0}$ 不变。因此在整个阶段 2 中，$V_Y(t)$ 继续沿同一斜率 $-I_{\mathrm{REF}}/(2C_1)$ 的直线下降。注意在 $t = 2C_1 V_{DD}/I_{\mathrm{REF}}$ 时刻，$V_Y$ 会穿过 $V_{G0}$（即电容压差 $V_{C1} = 0\ \mathrm{V}$）并使 $C_1$ 两端极性反转，但由于此时 $V_Y > 0$，$M_3$ 与 $M_1$ 仍继续导通放电，过程不会在此停下。

与此同时，随着 $V_{DS3} = V_Y - V_X$ 减小，处于线性区的 $M_3$ 要继续通过 $I_{D3} = \frac{1}{2}\beta\Delta V_{1/2}^2$，节点 $X$ 必须下降以增大 $M_3$ 的栅源过驱动电压 $w_3(V_X) \equiv V_b - V_X - V_{TH3}(V_X)$，满足

$$
w_3(V_X)(V_Y - V_X) - \frac{1}{2}(V_Y - V_X)^2 = \frac{1}{2}\Delta V_{1/2}^2.
$$

将该约束对时间 $t$ 求导，可得

$$
\dot{V}_X(t) = \frac{w_3(V_X) - (V_Y - V_X)}{\left[w_3(V_X) - (V_Y - V_X)\right] - w_3'(V_X)(V_Y - V_X)}\,\dot{V}_Y.
$$

在 $t = t_1^+$ 处，$V_Y - V_X = w_3(V_{X0}) = \Delta V_{1/2}$，分子为零，故 $\dot{V}_X(t_1^+) = 0$：$V_X(t)$ 在 $t_1$ 处以水平切线平滑离开平台 $V_{X0}$（无折角），并随 $t$ 增大呈下凹形态（$\ddot{V}_X < 0$）加速下降。

当 $V_X$ 降至 $V_X(t_2) = \Delta V_{1/2}$ 时，$M_1$ 到达线性区边界，阶段 2 在 $t = t_2$ 结束。记 $w_{32} \equiv w_3(\Delta V_{1/2}) = V_b - \Delta V_{1/2} - V_{TH3}(\Delta V_{1/2}) \ge \Delta V_{1/2}$，由 $w_{32} d - \frac{1}{2}d^2 = \frac{1}{2}\Delta V_{1/2}^2$ 解出 $d = V_Y(t_2) - \Delta V_{1/2} \le w_{32}$，即得

$$
V_Y(t_2) = \Delta V_{1/2} + w_{32} - \sqrt{w_{32}^2 - \Delta V_{1/2}^2}, \qquad t_2 = \frac{2C_1\left[V_{DD} + V_{TH0} + \Delta V_{1/2} - V_Y(t_2)\right]}{I_{\mathrm{REF}}}.
$$

### 阶段 3：$M_3$ 与 $M_1$ 均处于线性区（$t > t_2$）与终态

当 $t > t_2$ 时，$M_1$ 与 $M_3$ 均工作在线性区：

$$
I_{D1} = \beta\left[(V_G - V_{TH0})V_X - \frac{1}{2}V_X^2\right] = I_{D3} = \beta\left[w_3(V_X)(V_Y - V_X) - \frac{1}{2}(V_Y - V_X)^2\right].
$$

由于平方律模型在饱和与线性区交界 $V_X = V_G - V_{TH0}$ 处满足 $\partial I_{D1}/\partial V_X = 0$，在 $t = t_2^+$ 对 $I_{D1} + I_{D2} = I_{\mathrm{REF}}$ 求导可得 $\dot{V}_G(t_2^+) = 0$，因此 $\dot{V}_Y$ 与 $\dot{V}_X$ 在 $t = t_2$ 处均连续（$C^1$ 平滑过渡，无尖角）。当 $V_X$ 降至 $\Delta V_{1/2}$ 以下后，$I_{D1} = I_{D3}$ 从 $I_{\mathrm{REF}}/2$ 单调衰减趋向 $0$，而 $I_{D2} = I_{\mathrm{REF}} - I_{D1}$ 上升趋向 $I_{\mathrm{REF}}$，共栅电压随之平滑上升至

$$
V_{G,\infty} = V_{TH0} + \sqrt{\frac{2I_{\mathrm{REF}}}{\beta}}.
$$

随着 $I_{D1}$ 减小，$|\dot{V}_Y|$ 逐渐放缓，$V_Y(t)$ 与 $V_X(t)$ 均呈上凹形态（$V_X(t)$ 在 $t_2$ 处经过拐点由下凹转为上凹），单调趋近于两段导通沟道漏源电压均为零的唯一零电流稳态：

$$
V_Y(\infty) = 0\ \mathrm{V}, \qquad V_X(\infty) = 0\ \mathrm{V}, \qquad V_{C1}(\infty) = V_Y(\infty) - V_{G,\infty} = -\left(V_{TH0} + \sqrt{\frac{2I_{\mathrm{REF}}}{\beta}}\right).
$$

为求 $V_Y, V_X \to 0^+$ 时的尾段衰减快慢，将两管深线性区沟道线性化为导通电阻：

$$
R_{1,\mathrm{on}} = \frac{1}{\beta(V_{G,\infty} - V_{TH0})} = \frac{1}{\sqrt{2\beta I_{\mathrm{REF}}}}, \qquad R_{3,\mathrm{on}} = \frac{1}{\beta(V_b - V_{TH0})}.
$$

在小电压尾段，$V_X$ 与 $V_Y$ 构成电阻分压 $V_X \approx \frac{R_{1,\mathrm{on}}}{R_{1,\mathrm{on}} + R_{3,\mathrm{on}}}V_Y$，支路电流为 $I_{D1} \approx \frac{V_Y}{R_{1,\mathrm{on}} + R_{3,\mathrm{on}}}$。同时，二极管连接的 $M_2$ 在稳态附近的跨导为 $g_{m2,\infty} = \sqrt{2\beta I_{\mathrm{REF}}} = 1/R_{1,\mathrm{on}}$，故 $\Delta I_{D2} = -I_{D1}$ 引起栅极电压偏移 $V_G - V_{G,\infty} \approx -I_{D1}/g_{m2,\infty} = -V_X$。将 $V_Y - V_G \approx -V_{G,\infty} + V_Y + V_X$ 代入 $C_1\,\frac{d(V_Y - V_G)}{dt} = -I_{D1}$，得

$$
C_1\left(1 + \frac{R_{1,\mathrm{on}}}{R_{1,\mathrm{on}} + R_{3,\mathrm{on}}}\right)\dot{V}_Y \approx -\frac{V_Y}{R_{1,\mathrm{on}} + R_{3,\mathrm{on}}} \quad \Longrightarrow \quad \tau_{\mathrm{tail}} = C_1\left(2R_{1,\mathrm{on}} + R_{3,\mathrm{on}}\right),
$$

可见 $V_Y(t)$ 与 $V_X(t)$ 均从正侧按指数规律渐近趋于 $0\ \mathrm{V}$（始终满足 $0 < V_X(t) < V_Y(t)$），不会越过零点变负。

### 其他 $V_b$ 偏置区间

- 若 $V_{TH0} < V_b < 2\Delta V_{1/2} + V_{TH3}(\Delta V_{1/2})$，因 $V_Y(0^+) > V_{DD}$，$M_3$ 初始仍在饱和区，但较低的 $V_b$ 使 $V_X < V_G - V_{TH0}$，故 $M_1$ 从 $t = 0^+$ 起即处于线性区，流过恒定电流 $0 < I_0 < I_{\mathrm{REF}}/2$。此时 $V_X$ 先保持恒定，$V_Y$ 以斜率 $-I_0/C_1$ 线性下降；待 $M_3$ 也进入线性区后，$V_Y$ 与 $V_X$ 同样按尾段时间常数 $\tau_{\mathrm{tail}}$ 平滑衰减至 $0\ \mathrm{V}$。
- 若 $V_b \le V_{TH0}$，因 $V_X \ge 0$ 时 $V_{GS3} \le V_b \le V_{TH0}$，$M_3$ 从 $t = 0^+$ 起始终截止，故 $I_{D3} = I_{D1} = 0$、$I_{D2} = I_{\mathrm{REF}}$，$V_X(t) \equiv 0\ \mathrm{V}$，$V_Y(t) \equiv V_{DD} + V_{TH0} + \sqrt{2I_{\mathrm{REF}}/\beta}$ 保持恒定。

### 代表性数值验算与波形草图

采用表 2.1 默认值（由 $\mu_n = 350\ \mathrm{cm^2/(V\cdot s)}$ 与 $t_{ox} = 9\ \mathrm{nm}$ 得 $\mu_n C_{ox} \approx 134.3\ \mu\mathrm{A/V^2}$，$V_{TH0} = 0.7\ \mathrm{V}$，$\gamma = 0.45\ \mathrm{V}^{1/2}$，$2\Phi_F = 0.9\ \mathrm{V}$，$V_{DD} = 3\ \mathrm{V}$，取 $\lambda \approx 0$），选取代表性参数 $I_{\mathrm{REF}} = 100\ \mu\mathrm{A}$、$\beta = 0.625\ \mathrm{mA/V^2}$（对应 $W/L \approx 4.65$）、$V_b = 2.5\ \mathrm{V}$、$C_1 = 1\ \mathrm{pF}$ 进行验算：

1. $\Delta V_{1/2} = \sqrt{0.100/0.625}\ \mathrm{V} = 0.400\ \mathrm{V}$，故 $V_{G0} = 0.7 + 0.400 = 1.100\ \mathrm{V}$，初值 $V_Y(0^+) = 3.0 + 1.100 = 4.100\ \mathrm{V}$，线性段放电斜率为 $-I_{\mathrm{REF}}/(2C_1) = -50\ \mu\mathrm{A}/(1\ \mathrm{pF}) = -0.050\ \mathrm{V/ns}$。
2. 由 $V_{X0} + 0.7 + 0.45(\sqrt{0.9 + V_{X0}} - \sqrt{0.9}) = 2.5 - 0.400 = 2.100\ \mathrm{V}$ 解得 $V_{X0} = 1.178\ \mathrm{V} > 0.400\ \mathrm{V}$（验证 $M_1$ 饱和）。因此 $V_Y(t_1) = 1.178 + 0.400 = 1.578\ \mathrm{V}$，转折时刻 $t_1 = 2(1\ \mathrm{pF})(3.700 - 1.178)/(100\ \mu\mathrm{A}) = 50.44\ \mathrm{ns}$。
3. 在 $V_X(t_2) = 0.400\ \mathrm{V}$ 处，$V_{TH3}(0.400\ \mathrm{V}) = 0.786\ \mathrm{V}$，$w_{32} = 2.5 - 0.400 - 0.786 = 1.314\ \mathrm{V}$，解得 $V_Y(t_2) = 0.400 + 1.314 - \sqrt{1.314^2 - 0.400^2} = 0.462\ \mathrm{V}$，对应 $t_2 = (4.100 - 0.462)/0.050 = 72.75\ \mathrm{ns}$。
4. 尾段中，$V_{G,\infty} = 0.7 + \sqrt{2}(0.400) = 1.266\ \mathrm{V}$，$R_{1,\mathrm{on}} = [0.625\ \mathrm{mA/V^2} \times 0.5657\ \mathrm{V}]^{-1} = 2.828\ \mathrm{k\Omega}$，$R_{3,\mathrm{on}} = [0.625\ \mathrm{mA/V^2} \times 1.800\ \mathrm{V}]^{-1} = 0.889\ \mathrm{k\Omega}$，电压比 $V_X/V_Y \to 0.761$，尾段时间常数 $\tau_{\mathrm{tail}} = (1\ \mathrm{pF})(2 \times 2.828 + 0.889)\ \mathrm{k\Omega} = 6.55\ \mathrm{ns}$。

| $t$ (ns) | 工作区（$M_1$，$M_3$） | $V_Y$ (V) | $V_X$ (V) | $V_G$ (V) | $I_{D1} = I_{D3}$ ($\mu\mathrm{A}$) |
|---|---|---|---|---|---|
| $0^+$ | 饱和，饱和 | 4.100 | 1.178 | 1.100 | 50.0 |
| 20.0 | 饱和，饱和 | 3.100 | 1.178 | 1.100 | 50.0 |
| 50.44 ($t_1$) | 饱和，饱和/线性区边界 | 1.578 | 1.178 | 1.100 | 50.0 |
| 60.0 | 饱和，线性区（$V_{C1} = 0$） | 1.100 | 0.962 | 1.100 | 50.0 |
| 72.75 ($t_2$) | 饱和/线性区边界，线性区 | 0.462 | 0.400 | 1.100 | 50.0 |
| 90.0 | 线性区，线性区 | 0.046 | 0.036 | 1.232 | 11.4 |
| $\infty$ | 线性区，线性区（$V_{DS}=0$） | 0 | 0 | 1.266 | 0 |

![节点电压 V_X 与 V_Y 随时间变化草图](/q/R269/solution-waveforms.zh.svg)

**常见错误：** 将 $C_1$ 的下极板误作接地而非接共栅节点 $G$，从而误得初值 $V_Y(0^+) = V_{DD}$ 与初始放电电流 $I_{\mathrm{REF}}$（正确应为 $V_Y(0^+) = V_{DD} + V_{G0}$ 与 $I_{\mathrm{REF}}/2$）。

**常见错误：** 以为当电容压差 $V_{C1} = V_Y - V_G$ 降到 $0\ \mathrm{V}$（即 $V_Y = V_{G0}$）时放电就会停止。该时刻 $M_3$ 与 $M_1$ 仍有正的过驱动电压和漏源电压，电流会继续把 $V_Y$ 与 $V_X$ 拉向 $0\ \mathrm{V}$，并将 $C_1$ 反向充电至 $-V_{G,\infty}$。

**常见错误：** 在 $t_1$ 处给 $V_Y$ 画出折角，或让 $V_Y$ 保持直线一直撞到 $0\ \mathrm{V}$。由于饱和的 $M_1$ 在 $t_2$ 前一直维持 $I_{D1} = I_{\mathrm{REF}}/2$，$V_Y$ 越过 $t_1$ 后仍保持原直线斜率，直到 $t_2$ 时 $M_1$ 进入线性区才平滑过渡为指数 RC 拖尾。
