# 详细解答 - R270

**思路：** 先核对图 5.61(a) 的三端 MOS 符号连接：$C_1$ 接于 PMOS 公共栅极（即 $M_3$ 漏极，节点 $Y$）与地之间，初值 $V_Y(0) = 0\ \mathrm{V}$。由无直流负载的导通管 $M_2$ 确定 $t > 0$ 时 $V_X(t) = V_{DD} = 3\ \mathrm{V}$；随后校核 $M_3$（饱和区）与 $M_1$（线性区）的工作区，按表 2.1 参数建立并积分 $V_Y(t)$ 的充电微分方程（同时对照 $\lambda = 0$ 的解析手算近似），最后绘制双节点瞬态波形。

### 第 1 步 — 电路连接、工艺参数换算与 $V_X(t)$

图 5.61(a) 采用标准三端 MOSFET 符号（各管体端默认接对应电源轨：NMOS $M_1$ 体端接地，PMOS $M_2$、$M_3$ 体端接 $V_{DD} = 3\ \mathrm{V}$）。$M_2$ 与 $M_3$ 源极接 $V_{DD}$，公共栅极与 $M_3$ 漏极相连于节点 $Y$。电容 $C_1$ 上端引线直连该公共栅极线（节点 $Y$），下极板接地，图示初始电压给出 $V_Y(0^+) = 0\ \mathrm{V}$。节点 $X$ 仅连接 $M_2$ 漏极与 NMOS $M_1$ 栅极（$M_1$ 源极接地、漏极接节点 $Y$）。

由表 2.1 得：$V_{Tn} = 0.7\ \mathrm{V}$，$|V_{Tp}| = 0.8\ \mathrm{V}$，$\lambda_n = 0.1\ \mathrm{V}^{-1}$，$\lambda_p = 0.2\ \mathrm{V}^{-1}$，栅氧厚度 `TOX` 为 $t_{ox} = 9\times 10^{-9}\ \mathrm{m}$，迁移率 `UO` 分别为 $\mu_n = 350\ \mathrm{cm^2/(V\cdot s)} = 0.035\ \mathrm{m^2/(V\cdot s)}$、$\mu_p = 100\ \mathrm{cm^2/(V\cdot s)} = 0.010\ \mathrm{m^2/(V\cdot s)}$。取 $\varepsilon_{ox} = 3.9\varepsilon_0 = 3.9\times 8.854\times 10^{-12}\ \mathrm{F/m} \approx 3.45\times 10^{-11}\ \mathrm{F/m}$，则

$$\mu_n C_{ox} = \frac{\mu_n\varepsilon_{ox}}{t_{ox}} = \frac{(0.035\ \mathrm{m^2/(V\cdot s)})(3.45\times 10^{-11}\ \mathrm{F/m})}{9\times 10^{-9}\ \mathrm{m}} \approx 134\ \mu\mathrm{A/V^2}.$$

由于三只晶体管完全相同（有效宽长比 $W/L$ 与 $t_{ox}$ 均相同），定义 $\beta_{n,p} = \mu_{n,p}C_{ox}(W/L)$，有

$$\frac{\beta_n}{\beta_p} = \frac{\mu_n}{\mu_p} = \frac{350}{100} = 3.5.$$

在 $t = 0^+$ 时，$V_Y(0^+) = 0\ \mathrm{V}$，故 $M_2$ 的源栅电压为 $V_{SG2}(0^+) = V_{DD} - V_Y(0^+) = 3\ \mathrm{V} > |V_{Tp}| = 0.8\ \mathrm{V}$，$M_2$ 强烈导通。由于节点 $X$ 仅驱动 $M_1$ 的理想绝缘栅极（栅电流为零且无任何直流负载），在仅计 $C_1$ 的模型中（忽略节点 $X$ 的寄生电容 $C_X$），节点 $X$ 的 KCL 要求对所有 $t > 0$ 恒有 $I_{D2}(t) = 0$。只要 $V_Y(t) < V_{DD} - |V_{Tp}| = 2.2\ \mathrm{V}$，$M_2$ 就保持反型沟道（$V_{SG2} > |V_{Tp}|$）而工作在深线性区；导通的沟道只有在源漏电压为零（$V_{SD2} = V_{DD} - V_X = 0$）时电流才为零，因此

$$V_X(t) = V_{DD} = 3.000\ \mathrm{V} \qquad (t > 0).$$

（若计入节点 $X$ 处很小的寄生电容 $C_X \ll C_1$ 且初值 $V_X(0^-) < V_{DD}$，导通的 $M_2$ 也会在 $C_1$ 尚维持 $V_Y \approx 0\ \mathrm{V}$ 的极短寄生时间尺度内将 $C_X$ 迅速充电至 $3\ \mathrm{V}$。）

### 第 2 步 — 工作区校核与 $V_Y(t)$ 的充电微分方程

在 $V_X(t) = 3\ \mathrm{V}$ 且 $0 \le V_Y(t) < 2.2\ \mathrm{V}$ 条件下，逐一校核 $M_3$ 与 $M_1$ 的工作区：

- $M_3$（二极管连接 PMOS，$V_{SG3} = V_{SD3} = V_{DD} - V_Y = 3 - V_Y$）：过驱动电压为 $V_{SG3} - |V_{Tp}| = (3 - V_Y) - 0.8 = 2.2 - V_Y > 0$。因 $V_{SD3} = V_{SG3} > V_{SG3} - |V_{Tp}|$，$M_3$ 全程处于饱和区。
- $M_1$（NMOS，$V_{GS1} = V_X = 3\ \mathrm{V}$，$V_{DS1} = V_Y$）：过驱动电压为 $V_{GS1} - V_{Tn} = 3 - 0.7 = 2.3\ \mathrm{V}$。因 $V_Y < 2.2\ \mathrm{V} < 2.3\ \mathrm{V}$，满足 $V_{DS1} < V_{GS1} - V_{Tn}$，故 $M_1$ 全程处于线性区。

采用计入表 2.1 沟道长度调制（$\lambda_n = 0.1\ \mathrm{V}^{-1}$，$\lambda_p = 0.2\ \mathrm{V}^{-1}$）的连续平方律模型（在线性区与饱和区均保留 $(1 + \lambda V_{DS})$ 因子以保证边界连续），两管漏极电流分别为

$$I_{D3}(V_Y) = \frac{\beta_p}{2}(2.2 - V_Y)^2\left[1 + \lambda_p(3 - V_Y)\right], \qquad I_{D1}(V_Y) = \beta_n\left(2.3V_Y - \frac{1}{2}V_Y^2\right)(1 + \lambda_n V_Y).$$

对节点 $Y$ 列写 KCL 方程，得一阶自治微分方程：

$$C_1\frac{dV_Y}{dt} = I_{D3}(V_Y) - I_{D1}(V_Y).$$

在 $t = 0^+$（$V_Y = 0\ \mathrm{V}$）时，$I_{D1}(0) = 0$，$I_{D3}(0) = \tfrac{1}{2}\beta_p(2.2)^2(1 + 0.2\times 3) = 3.872\,\beta_p > 0$，故 $V_Y(t)$ 以初始斜率 $dV_Y/dt|_{0^+} = 3.872\,\beta_p/C_1 > 0$ 开始上升。在 $0 \le V_Y < 2.2\ \mathrm{V}$ 区间内，$I_{D3}(V_Y)$ 随 $V_Y$ 严格单调递减，而 $I_{D1}(V_Y)$ 随 $V_Y$ 严格单调递增，因此 $dV_Y/dt$ 单调减小趋于零，$V_Y(t)$ 无超调地单调上凸趋近于唯一稳态平衡值 $V_{Y\infty}$。

令 $I_{D3}(V_{Y\infty}) = I_{D1}(V_{Y\infty})$ 并代入 $\beta_n/\beta_p = 3.5$：

$$\frac{1}{2}(2.2 - V_{Y\infty})^2\left[1 + 0.2(3 - V_{Y\infty})\right] = 3.5\left(2.3V_{Y\infty} - \frac{1}{2}V_{Y\infty}^2\right)(1 + 0.1V_{Y\infty}).$$

在 $[0, 2.2)\ \mathrm{V}$ 内数值求解得

$$V_Y(\infty) = V_{Y\infty} \approx 0.343\ \mathrm{V}\ (0.3428\ \mathrm{V}).$$

（若仅在饱和管 $M_3$ 中计入 $\lambda_p$ 而略去线性区 $M_1$ 的 $(1 + \lambda_n V_Y)$ 因子，则平衡根为 $0.352\ \mathrm{V}$，相差不足 $2.5\%$。）由于 $0.343\ \mathrm{V} < 2.2\ \mathrm{V} < 2.3\ \mathrm{V}$，$M_2$、$M_3$ 始终导通且 $M_1$ 始终处于线性区，与工作区假设完全自洽。

### 第 3 步 — $\lambda = 0$ 解析手算近似与代表性波形复算

为便于手算对照，考察忽略沟道长度调制（$\lambda_n = \lambda_p = 0$）时的闭合解析解。将 $\beta_n = 3.5\beta_p$ 代入节点 $Y$ 的 KCL 方程：

$$
\begin{aligned}
C_1\frac{dV_Y}{dt} &= \frac{\beta_p}{2}(2.2 - V_Y)^2 - 3.5\beta_p\left(2.3V_Y - \frac{1}{2}V_Y^2\right)\\
&= \beta_p\left[\frac{1}{2}(4.84 - 4.4V_Y + V_Y^2) - 8.05V_Y + 1.75V_Y^2\right]\\
&= \beta_p\left(2.25V_Y^2 - 10.25V_Y + 2.42\right).
\end{aligned}
$$

令 $2.25V_Y^2 - 10.25V_Y + 2.42 = 0$，判别式 $\Delta = (-10.25)^2 - 4(2.25)(2.42) = 105.0625 - 21.78 = 83.2825$，求得两根为

$$V_{Y1,2} = \frac{10.25 \mp \sqrt{83.2825}}{4.5} \implies V_{Y1} \approx 0.2498\ \mathrm{V}, \qquad V_{Y2} \approx 4.3058\ \mathrm{V}.$$

其中 $V_{Y2} > V_{DD}$ 超出有效工作区间 $0 \le V_Y < 2.2\ \mathrm{V}$，应舍去；故 $\lambda = 0$ 时的物理稳态根为 $V_{Y1} \approx 0.250\ \mathrm{V}$。计入表 2.1 的 $\lambda$ 后稳态 $V_Y(\infty)$ 从 $0.250\ \mathrm{V}$ 升至 $0.343\ \mathrm{V}$，原因在于低电平 $V_Y$ 下 $M_3$ 承受较大的源漏电压 $V_{SD3} = 3 - V_Y \approx 2.66\ \mathrm{V}$ 且 $\lambda_p = 0.2\ \mathrm{V}^{-1}$（使 $I_{D3}$ 增大约 $53\%$），而 $M_1$ 的 $V_{DS1} = V_Y \approx 0.34\ \mathrm{V}$ 很小且 $\lambda_n = 0.1\ \mathrm{V}^{-1}$（$I_{D1}$ 仅增大约 $3.4\%$）。

将二次式因式分解为 $2.25(V_{Y1} - V_Y)(V_{Y2} - V_Y)$，对 $0 \le V_Y < V_{Y1}$ 分离变量并作部分分式积分：

$$\int_0^{V_Y}\frac{du}{(V_{Y1} - u)(V_{Y2} - u)} = \frac{1}{V_{Y2} - V_{Y1}}\ln\!\left[\frac{V_{Y1}(V_{Y2} - V_Y)}{V_{Y2}(V_{Y1} - V_Y)}\right] = \frac{2.25\beta_p}{C_1}t.$$

注意到 $2.25(V_{Y2} - V_{Y1}) = \sqrt{83.2825} \approx 9.126$，记速率常数 $r = \sqrt{83.2825}\,\beta_p/C_1$，反解即得 $\lambda = 0$ 时的精确解析轨迹：

$$V_Y(t) = V_{Y1}\,\frac{1 - e^{-r t}}{1 - (V_{Y1}/V_{Y2})e^{-r t}} \qquad (\lambda = 0).$$

作图时采用计入表 2.1 全部参数（含 $\lambda_n = 0.1\ \mathrm{V}^{-1}$、$\lambda_p = 0.2\ \mathrm{V}^{-1}$）的代表性算例：取三管 $W/L = 20$，$C_1 = 1\ \mathrm{pF}$，则 $\beta_n = (134\ \mu\mathrm{A/V^2})(20) = 2.68\ \mathrm{mA/V^2}$，$\beta_p = (100/350)\beta_n \approx 0.766\ \mathrm{mA/V^2}$。从 $V_Y(0) = 0\ \mathrm{V}$ 数值积分得：初始斜率为 $2.96\ \mathrm{V/ns}$（$I_{D3}(0) = 2.96\ \mathrm{mA}$），$V_Y(0.10\ \mathrm{ns}) = 0.196\ \mathrm{V}$，$V_Y(0.25\ \mathrm{ns}) = 0.300\ \mathrm{V}$，$V_Y(0.50\ \mathrm{ns}) = 0.337\ \mathrm{V}$，$V_Y(1.0\ \mathrm{ns}) = 0.343\ \mathrm{V}$，稳态稳定在 $V_Y(\infty) = 0.343\ \mathrm{V}$、支路电流 $I_{D3}(\infty) = I_{D1}(\infty) = 2.02\ \mathrm{mA}$（同一尺寸下若令 $\lambda = 0$，则 $r = 6.99\ \mathrm{ns}^{-1}$，$V_Y(0.25\ \mathrm{ns}) = 0.208\ \mathrm{V}$，稳态趋于 $0.250\ \mathrm{V}$）。

### 结果

- 对所有 $t > 0$，$V_X(t) = V_{DD} = 3.000\ \mathrm{V}$：$V_Y < 2.2\ \mathrm{V}$ 使 $M_2$ 保持导通，而节点 $X$ 仅驱动 $M_1$ 栅极（$I_{D2} = 0$），故 $M_2$ 处于 $V_{SD2} = 0$ 的深线性区。
- $V_Y(t)$ 从 $0\ \mathrm{V}$ 出发，在 $M_3$ 饱和供流与 $M_1$ 线性区分流作用下斜率递减地单调上升，计入表 2.1 参数时趋于 $V_Y(\infty) \approx 0.343\ \mathrm{V}$（若忽略 $\lambda$ 则约 $0.250\ \mathrm{V}$）。

![节点 X 和 Y 的瞬态电压](/q/R270/solution-waveforms.zh.svg)

**常见错误：** 以为 $V_X$ 会稳定在低于 $V_{DD}$ 的某个电流镜中间电压。节点 $X$ 没有通向地的直流负载路径，只要 $M_2$ 有导通沟道就会把 $V_X$ 一直拉到 $V_{DD}$，使 $M_2$ 进入 $V_{SD2} = 0$ 的深线性区。

**常见错误：** 在求解 $V_Y(\infty)$ 时误设 $M_1$ 处于饱和区。当 $V_{GS1} = 3\ \mathrm{V}$ 时，$M_1$ 的饱和边界为 $V_{DS1} = V_{GS1} - V_{Tn} = 2.3\ \mathrm{V}$，而 $V_Y$ 全程不超过 $0.343\ \mathrm{V}$，$M_1$ 始终处于线性区。

**常见错误：** 把穿过 $M_3$ 引出的栅极水平线误读为衬底或独立 n 阱连线，并按 pn 结正偏充电绘图。图 5.61(a) 使用三端 MOSFET 符号，$C_1$ 接在 PMOS 公共栅极（节点 $Y$）与地之间。
