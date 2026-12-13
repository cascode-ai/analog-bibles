# 详细解答 - R277

**思路：** $C_1$ 跨接在二极管连接节点 X（$+$）与尾节点 P（$-$）之间且初始电压为零，故 $t = 0^+$ 时 $V_P(0^+) = V_X(0^+)$。我们先检验这一较高的尾节点电平是否使输入对 $M_1$、$M_2$ 截止（从而在 $I_{SS}$ 给 $C_1$ 线性充电期间出现水平平台），再依次追踪 $t_1$ 处的光滑导通、$t_2$ 处 $M_4$ 的夹断拐点以及最终收敛至 $V_X(\infty) = V_Y(\infty)$ 的过程。

### 1. 节点 KCL 与起始截止判据

取同型器件匹配、理想尾电流源 $I_{SS}$，且仅计 $C_1$ 储能。令 $i_C = C_1\,d(V_X - V_P)/dt$ 从 X 经电容流向 P，$J_3, J_4$ 为流入 X、Y 的 PMOS 电流，$I_1, I_2$ 为流入 P 的 NMOS 电流：

$$
J_3 = I_1 + i_C, \qquad I_1 + I_2 + i_C = I_{SS}, \qquad J_4 = I_2.
$$

初始时刻 $v_C(0^+) = 0$，故 $V_P = V_X$。先试设 $M_1$、$M_2$ 截止（$I_1 = I_2 = 0$），则由 KCL 得 $i_C = I_{SS}$、$J_3(X_0) = I_{SS}$。因二极管连接的 $M_3$ 处于饱和区（$V_{SD3} = V_{SG3} = V_{DD} - X_0$），试解初值 $X_0$ 满足

$$
\frac{1}{2}\beta_p\left(V_{DD} - X_0 - |V_{Tp}|\right)^2\left[1 + \lambda_p(V_{DD} - X_0)\right] = I_{SS}.
$$

将 $X_0$ 与 NMOS 导通电平 $P_{\rm on}$（满足 $P_{\rm on} + V_{Tn}(P_{\rm on}) = 1.5\ \mathrm{V}$）比较：

- 存在截止平台（$X_0 > P_{\rm on}$）：此时 $V_{GS1,2} = 1.5\ \mathrm{V} - V_P < V_{Tn}(V_P)$，输入对确实截止，$V_X = X_0$ 保持恒定。
- 平台期 $V_Y$ 电平：$M_4$ 与 $M_3$ 共栅，满足 $V_{SG4} = V_{DD} - X_0 > |V_{Tp}|$（沟道开启），但 $J_4 = I_2 = 0$；已开启的沟道只有在 $V_{SD4} = 0$ 的深线性区才能零电流，故 $V_Y = V_{DD}$。
- 平台时长：$C_1$ 承接全部 $I_{SS}$，使 $V_P$ 以 $I_{SS}/C_1$ 的速率线性下降，直至 $V_P = P_{\rm on}$，历时

$$
t_1 = \frac{C_1(X_0 - P_{\rm on})}{I_{SS}}.
$$

若 $X_0 \le P_{\rm on}$，则输入对从 $t = 0^+$ 起即导通，应以 $V_P = V_X$ 联立导通态 KCL 求解初值。

### 2. 差分对导通（$t > t_1$）与 $t_1$ 处光滑过渡

当 $V_P$ 降至 $P_{\rm on}$ 以下后，$M_1$、$M_2$ 导通并逐步接管 $I_{SS}$。$M_3$ 电流（$J_3 = I_{SS} - I_2$）减小，使 $V_X$ 向半电流偏置上升；同时 $I_2 > 0$ 将 $V_Y$ 从 $V_{DD}$ 向下拉，此时 $M_4$ 起初工作在线性区。

在 $t = t_1^+$ 处，两条波形均以水平光滑相切（$C^1$ 连续）的方式离开平台：

- 由于 $V_P$ 线性穿过 $P_{\rm on}$，过驱动电压满足 $V_{GS} - V_{Tn} \propto (t - t_1)$，平方律电流按 $I_1, I_2 \propto (t - t_1)^2$ 起步，初始变化率为零（$\dot{I}_1(t_1^+) = \dot{I}_2(t_1^+) = 0$）。
- 代入 $J_3(V_X) = I_{SS} - I_2$ 及深线性区 $J_4(V_X, V_Y) = I_2$，即得

$$
\left.\frac{dV_X}{dt}\right|_{t_1^+} = 0, \qquad \left.\frac{dV_Y}{dt}\right|_{t_1^+} = 0.
$$

### 3. $M_4$ 穿过夹断边界（$t = t_2$）

记 $M_4$ 的过驱动电压为 $u_4 = V_{DD} - V_X - |V_{Tp}|$，源漏电压为 $d_4 = V_{DD} - V_Y$。在连续 Shichman–Hodges 平方律模型下：

$$
J_4 =
\begin{cases}
\beta_p\!\left(u_4 d_4 - \dfrac{d_4^2}{2}\right)(1 + \lambda_p d_4), & 0 \le d_4 \le u_4 \text{（线性区）}, \\[8pt]
\dfrac{1}{2}\beta_p u_4^2 (1 + \lambda_p d_4), & d_4 \ge u_4 \text{（饱和区）}.
\end{cases}
$$

当 $d_4 = u_4$ 时 $M_4$ 进入饱和区，对应的夹断转区边界为

$$
V_Y = V_X + |V_{Tp}| \qquad (t = t_2).
$$

在边界 $d_4 = u_4$ 处，$J_4$ 的两个一阶偏导均严格连续，故 $t_2$ 左右两侧的 $dV_X/dt$ 与 $dV_Y/dt$ 严格相等。仅二阶偏导 $\partial^2 J_4 / \partial V_{SD4}^2$ 在夹断处跳变，使 $V_Y(t)$ 由线性区的下凹加速转为饱和区的上凹指数收敛，形成光滑的 S 形拐点而非尖锐折角。

### 4. 稳态分析：有限 $\lambda$ 与 $\lambda = 0$

进入全饱和尾段（$t > t_2$）后，在平衡点附近线性化有 $J_4 - J_3 \simeq -g_{o4}(V_Y - V_X)$ 与 $I_2 - I_1 \simeq g_{o2}(V_Y - V_X)$。结合 $J_3 = I_1 + i_C$ 与 $J_4 = I_2$ 消元，得

$$
i_C = (J_3 - J_4) + (I_2 - I_1) \simeq (g_{o2} + g_{o4})(V_Y - V_X) \quad \Longrightarrow \quad V_Y - V_X \simeq \frac{i_C}{g_{o2} + g_{o4}}.
$$

- 计入有限输出电导（$\lambda > 0$）：随 $i_C \to 0$，两节点收敛到同一平衡偏置 $V_Y(\infty) = V_X(\infty)$（每支路流过 $I_{SS}/2$）。
- 取理想 $\lambda = 0$：饱和的 $M_1, M_2$ 迫使 $I_1 = I_2$，故 $i_C \to 0$ 时 $J_4 \to J_3 = \frac{1}{2}\beta_p u_4^2$。在线性区 $J_4 = \frac{1}{2}\beta_p[u_4^2 - (u_4 - d_4)^2]$，使 $u_4 - d_4 = V_Y - (V_X + |V_{Tp}|) \to 0^+$；一旦进入 $V_Y \le V_X + |V_{Tp}|$，$\lambda = 0$ 饱和模型对 $V_Y$ 零斜率，单独该模型无法确定 $V_Y = V_X$。

### 5. 代表性数值验算与波形

结合表 2.1 默认工艺参数与均衡示意尺寸进行复算：

- 工艺参数（$t_{ox} = 9\ \mathrm{nm}$）：$C_{ox} = \varepsilon_{ox}/t_{ox} \approx 3.84\ \mathrm{mF/m^2}$，教材折算得 $\mu_n C_{ox} \approx 134\ \mu\mathrm{A/V^2}$、$\mu_p C_{ox} \approx 38.4\ \mu\mathrm{A/V^2}$；$|V_{Tp}| = 0.8\ \mathrm{V}$，$V_{Tn}(V_P) = 0.7 + 0.45(\sqrt{0.9 + V_P} - \sqrt{0.9})\ \mathrm{V}$，$\lambda_n = 0.1\ \mathrm{V}^{-1}$，$\lambda_p = 0.2\ \mathrm{V}^{-1}$。
- 示例尺寸与偏置：$V_{DD} = 3\ \mathrm{V}$，$I_{SS} = 200\ \mu\mathrm{A}$，$C_1 = 1\ \mathrm{pF}$，取 $(W/L)_{1,2} = (W/L)_{3,4} = 15$，得 $\beta_n = 2.01\ \mathrm{mA/V^2}$、$\beta_p = 0.576\ \mathrm{mA/V^2}$。

代入核验导通电平 $P_{\rm on} = 0.664\ \mathrm{V}$：

$$
P_{\rm on} + 0.7\ \mathrm{V} + 0.45\ \mathrm{V}^{1/2}\!\left(\sqrt{0.9 + P_{\rm on}} - \sqrt{0.9}\right)\mathrm{V}^{1/2} = 0.664\ \mathrm{V} + 0.836\ \mathrm{V} = 1.500\ \mathrm{V}.
$$

由 $J_3(X_0) = I_{SS}$ 解出 $X_0$ 并代入求平台时长 $t_1$：

$$
\frac{1}{2}(0.576\ \mathrm{mA/V^2})(2.2\ \mathrm{V} - X_0)^2\left[1 + 0.2\ \mathrm{V}^{-1}(3.0\ \mathrm{V} - X_0)\right] = 200\ \mu\mathrm{A} \quad \Longrightarrow \quad X_0 = 1.471\ \mathrm{V},
$$

$$
t_1 = \frac{(1\ \mathrm{pF})(1.471\ \mathrm{V} - 0.664\ \mathrm{V})}{200\ \mu\mathrm{A}} = 4.03\ \mathrm{ns}.
$$

对每个电容电压 $v = V_X - V_P$，置 $V_P = V_X - v$，由 $J_4 = I_2$ 与 $J_3 + I_2 = I_{SS}$ 解出 $(V_X, V_Y)$ 并积分 $C_1\,dv/dt = J_3 - I_1$，关键时刻结果如下：

| 时刻 $t$ (ns) | 电路工作区 | $V_X$ (V) | $V_Y$ (V) | $V_P$ (V) |
|---|---|---|---|---|
| $0 \to 4.03$ ($t_1$) | $M_{1,2}$ 截止；$M_4$ 深线性区 | 1.471 | 3.000 | $1.471 \to 0.664$ |
| 7.00 | $M_{1,2}$ 饱和；$M_4$ 线性区 | 1.621 | 2.709 | 0.453 |
| 8.82 ($t_2$) | $M_4$ 夹断边界（$V_Y = V_X + |V_{Tp}|$） | 1.659 | 2.459 | 0.430 |
| 10.00 | 全管饱和 | 1.668 | 2.067 | 0.422 |
| $\infty$ | 平衡稳态（$v_\infty = 1.262\ \mathrm{V}$） | 1.676 | 1.676 | 0.414 |

在稳态附近取 $v = v_\infty - 0.100\ \mathrm{mV}$，由相同 KCL 算得 $i_C \simeq 0.0613\ \mu\mathrm{A}$，全饱和尾段局部时间常数为 $\tau = C_1/|di_C/dv| \simeq 1.63\ \mathrm{ns}$。

![节点 X 和 Y 的瞬态电压](/q/R277/solution-waveforms.zh.svg)
