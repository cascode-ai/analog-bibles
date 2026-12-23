# 详细步骤 - R572

**思路。** 把开关建模为固定电阻 $R_{on} = 1/[\beta(V_{DD} - V_{TH})]$ 时，$C_H$ 按简单的 RC 指数规律放电，下降到 1 mV 所需的时间可由对数求出。再用平方律晶体管模型重新计算（先是饱和区的恒流放电，然后是线性区的精确解），并进行比较，解释差别的来源。

### 第 1 步 — 端口与器件常数

$t_0$ 之后栅极处于 3 V，电位较低的端口，即接地的输入端，是源极：

$$V_{GS} = 3\ \mathrm{V},\qquad V_{DS} = V_{out},\qquad V_{SB} = 0\ \ (\text{无体效应，} V_{TH} = 0.7\ \mathrm{V}).$$

过驱动电压（overdrive voltage）恒定，$V_{ov} = V_{DD} - V_{TH} = 2.3$ V，且

$$\beta = \mu_nC_{ox}\frac WL = (134\ \mu\mathrm{A/V^2})(40) = 5.36\ \mathrm{mA/V^2}.$$

### 第 2 步 — 线性电阻模型

$$R_{on} = \frac{1}{\beta(V_{DD} - V_{TH})} = \frac{1}{(5.36\times10^{-3}\ \mathrm{A/V^2})(2.3\ \mathrm{V})} = \frac{1}{12.33\ \mathrm{mS}} = 81.12\ \Omega \approx 81.1\ \Omega ,$$

它是线性区 $I_D$–$V_{DS}$ 曲线在 $V_{DS} = 0$ 处斜率的倒数。于是

$$\tau = R_{on}C_H = (81.12\ \Omega)(1\ \mathrm{pF}) = 81.12\ \mathrm{ps} \approx 81.1\ \mathrm{ps},$$

由 $C_H\,dV_{out}/dt = -V_{out}/R_{on}$ 及 $V_{out}(t_0) = 3$ V 得

$$V_{out}(t) = (3\ \mathrm{V})\,e^{-(t - t_0)/\tau}.$$

当 $V_{out} = 1$ mV 时：

$$
\begin{aligned}
e^{-(t - t_0)/\tau} &= \frac{1\ \mathrm{mV}}{3\ \mathrm{V}} = \frac{1}{3000},\\
t - t_0 &= \tau\ln 3000 = 81.12\ \mathrm{ps}\times8.006 = 649.4\ \mathrm{ps} \approx 0.649\ \mathrm{ns}.
\end{aligned}
$$

### 第 3 步 — 平方律模型，第 1 段：饱和区（3 V → 2.3 V）

以 $t_0$ 为时间零点（令 $t_0 = 0$），当 $V_{out} \ge 2.3$ V 时 $M_1$ 饱和，并且由于 $\lambda = 0$，其电流恒定：

$$I_D = \frac12\beta V_{ov}^2 = \frac12(5.36\ \mathrm{mA/V^2})(2.3\ \mathrm{V})^2 = 14.18\ \mathrm{mA} \approx 14.2\ \mathrm{mA},$$

$$t_1 = \frac{C_H\Delta V}{I_D} = \frac{(1\ \mathrm{pF})(0.7\ \mathrm{V})}{14.18\ \mathrm{mA}} = 49.4\ \mathrm{ps}.$$

### 第 4 步 — 平方律模型，第 2 段：线性区（2.3 V → 1 mV）

由 $I_D = \beta[V_{ov}V_{out} - V_{out}^2/2]$：

$$C_H\frac{dV_{out}}{dt} = -\frac{\beta}{2}V_{out}(2V_{ov} - V_{out}).$$

利用 $\dfrac{1}{V(2V_{ov} - V)} = \dfrac{1}{2V_{ov}}\left[\dfrac1V + \dfrac{1}{2V_{ov} - V}\right]$ 分离变量：

$$\frac{1}{2V_{ov}}\left[\ln\frac{V}{2V_{ov} - V}\right]_{V_{ov}}^{V_{out}} = -\frac{\beta}{2C_H}(t - t_1),$$

其中下限给出 $\ln 1 = 0$。令 $u = \beta V_{ov}(t - t_1)/C_H = (t - t_1)/81.12\ \mathrm{ps}$：

$$\frac{V_{out}}{2V_{ov} - V_{out}} = e^{-u}, \qquad V_{out} = \frac{2V_{ov}e^{-u}}{1 + e^{-u}} .$$

当 $V_{out} = 1$ mV 时：

$$
\begin{aligned}
e^{-u} &= \frac{0.001}{4.6 - 0.001} = 2.174\times10^{-4},\\
u &= 8.434,\\
t - t_1 &= 8.434\times81.12\ \mathrm{ps} = 684.1\ \mathrm{ps} \approx 684\ \mathrm{ps}.
\end{aligned}
$$

平方律模型的总时间为 $49.38 + 684.10 = 733.5$ ps $\approx 0.733$ ns。

### 第 5 步 — 比较

| 模型 | 下降到 1 mV 所需的时间 |
|---|---|
| 线性电阻 $R_{on} = 81.1\ \Omega$ | 0.649 ns |
| 平方律（饱和区 + 线性区） | 0.733 ns |

电阻模型**更快**，快 $733 - 649 = 84$ ps，即把时间低估了约 11 %，因为在相同电压下，实际晶体管的电流总是比电阻**小**：

- 在饱和区，其电流被限制在 14.2 mA，而电阻在开始时会流过 $3\ \mathrm{V}/81.1\ \Omega = 37$ mA。
- 在线性区，$I_D = \beta V_{ov}V_{out} - \beta V_{out}^2/2 = V_{out}/R_{on} - \beta V_{out}^2/2$，因此 $I_D/(V_{out}/R_{on}) = 1 - V_{out}/(2V_{ov})$：2.3 V 时为 0.5，1 V 时为 0.78，0.1 V 时为 0.98。
- 只有在接近结束时（$V_{out} \ll 2V_{ov} = 4.6$ V），两者才以同样的 81 ps 时间常数衰减，因此差别是在早期积累起来的，之后一直保留下去。

在 2.3 V 处把瞬态过程分成两段（总计由未舍入中间值算得）：

| 区段 | 电阻模型 | 平方律 | 差值 |
|---|---|---|---|
| 3 V → 2.3 V | $\tau\ln(3/2.3) = 21.6$ ps | 49.4 ps | 27.8 ps |
| 2.3 V → 1 mV | $\tau\ln(2300) = 627.9$ ps | 684.1 ps | 56.2 ps |
| 总计 | 649.4 ps | 733.5 ps | 84.0 ps |

**波形**（$t_0$ 之后的时间）：

| $t$ (ps) | 0 | 25 | 49.4 | 100 | 200 | 400 | 649.4 | 733.5 |
|---|---|---|---|---|---|---|---|---|
| 电阻模型（V） | 3.00 | 2.20 | 1.63 | 0.87 | 0.25 | 0.022 | 0.001 | 0.00035 |
| 平方律（V） | 3.00 | 2.65 | 2.30 | 1.60 | 0.62 | 0.060 | 0.0028 | 0.001 |

平方律曲线先是一段直线，并且始终位于指数曲线上方；在后期，两条曲线在对数坐标上斜率相同，平方律曲线向后平移了约 84 ps。

### 结果

**线性电阻模型：** $R_{on} = 1/(5.36\ \mathrm{mA/V^2}\times2.3\ \mathrm{V}) = 81.1\ \Omega$，$\tau = 81.1$ ps，且

$$t = \tau\ln\frac{3\ \mathrm{V}}{1\ \mathrm{mV}} = 8.01\,\tau = 0.649\ \mathrm{ns}.$$

**平方律模型：** 饱和区 49 ps 加上线性区 684 ps，总计 0.733 ns。

**比较：** 电阻模型把时间低估了约 84 ps（相对平方律时间约 11 %）。实际晶体管的电流总是小于电阻的电流：在饱和区，其电流被限制在 $\tfrac12\beta(2.3\ \mathrm{V})^2 = 14.2$ mA，而电阻在 3 V 时会流过 37 mA；在线性区，其电流 $\beta[(V_{DD} - V_{TH})V_{out} - V_{out}^2/2]$ 小于 $V_{out}/R_{on}$。只有在接近结束时（$V_{out} \ll 2(V_{DD} - V_{TH})$）两者才一致，此时它们都以同样的 81.1 ps 时间常数衰减。

**常见错误。** 断定电阻模型给出的时间**更长**。$R_{on}$ 是晶体管的**最小**电阻（在 $V_{DS} \to 0$ 时）；在任何有限的 $V_{DS}$ 下，大信号电阻 $V_{DS}/I_D$ 都更大，因此实际放电更慢。

**常见错误。** 忘记对数，回答 $t = \tau$（81 ps），或者用错比值，例如 $\tau\ln 3$（89 ps）。从 3 V 下降到 1 mV 相当于 3000 倍，即 $\ln 3000 \approx 8$ 个时间常数。

**常见错误。** 在 $R_{on}$ 中用 $V_{DD}$ 代替 $V_{DD} - V_{TH}$，得到 62 Ω 和 0.50 ns。沟道电荷由过驱动电压决定，而不是由全部栅极电压决定。
