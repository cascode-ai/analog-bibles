# 详细解答 - R271

**思路：** 先核对图 5.61(b) 的三端 MOS 符号连接：$C_1$ 跨接于节点 $Y$（PMOS 公共栅极及 $M_3$ 漏极）与节点 $X$（$M_1$ 栅极及 $M_2$ 漏极）之间，初始压差为零。在仅计 $C_1$ 储能的模型下建立微分-代数方程，显式求出 $t = 0^+$ 时的共同初值 $V_0 = V_X(0^+) = V_Y(0^+)$，跟踪 $V_X$ 上升至 $V_{DD}$、$V_Y$ 下降至 $M_3$/$M_1$ 平衡电平过程中的两次工作区切换，并用表 2.1 参数完成波形复算。

### 第 1 步 — 核对接线

图 5.61(b) 使用标准三端 MOSFET 符号（各管体端接对应电源轨）。电容 $C_1$ 上端引线接至 PMOS 管 $M_2$、$M_3$ 的公共栅极，并在节点 $Y$ 与 $M_3$ 漏极相连；下端引线接至节点 $X$，即 NMOS 管 $M_1$ 的栅极和 $M_2$ 的漏极。设 $v = V_Y - V_X$，图示初始电容电压给出 $v(0^+) = 0\ \mathrm{V}$，即 $V_Y(0^+) = V_X(0^+)$。该条件给出两端初始电压差，共同初始电平则由启动模型中的瞬时电流平衡确定。

### 第 2 步 — 在仅有 $C_1$ 储能的模型下求瞬态

取固定的 $V_{DD} = 3\ \mathrm{V}$ 电源，忽略栅极电流、体结漏电流及其他节点寄生电容。设 $I_{D2}$、$I_{D3}$ 分别为 $M_2$、$M_3$ 流入节点 $X$、$Y$ 的漏极电流，$I_{D1}$ 为 $M_1$ 从节点 $Y$ 抽取的漏极电流；定义由 $Y$ 流向 $X$ 的电容电流为 $i_C = C_1\,dv/dt$。对节点 $X$、$Y$ 及 $(X, Y)$ 超节点列写 KCL 方程，得

$$I_{D2} + i_C = 0, \qquad I_{D3} = I_{D1} + i_C, \qquad I_{D1} = I_{D2} + I_{D3}.$$

在 $t = 0^+$ 时，$v(0^+) = 0$ 给出 $V_X(0^+) = V_Y(0^+) = V_0$。先试探区间 $V_{Tn} < V_0 < V_{DD} - |V_{Tp}|$（即 $0.7\ \mathrm{V} < V_0 < 2.2\ \mathrm{V}$）：

- $M_1$ 的 $V_{GS1} = V_{DS1} = V_0 > 0.7\ \mathrm{V}$，满足 $V_{DS1} > V_0 - 0.7\ \mathrm{V}$，处于饱和区。
- 相同的两只 PMOS 管 $M_2$、$M_3$ 均满足 $V_{SG2} = V_{SG3} = V_{SD2} = V_{SD3} = 3 - V_0 > 0.8\ \mathrm{V}$，均处于饱和区且电流相等，$I_{D2}(0^+) = I_{D3}(0^+)$。

代入表 2.1 参数（$V_{Tn} = 0.7\ \mathrm{V}$，$|V_{Tp}| = 0.8\ \mathrm{V}$，$\lambda_n = 0.1\ \mathrm{V}^{-1}$，$\lambda_p = 0.2\ \mathrm{V}^{-1}$），由超节点电流平衡 $I_{D1}(0^+) = 2I_{D3}(0^+)$ 得到共同初值 $V_0$ 的显式方程：

$$\frac{\beta_n}{2}(V_0 - 0.7)^2(1 + 0.1V_0) = \beta_p(2.2 - V_0)^2\left[1 + 0.2(3 - V_0)\right].$$

由于三只晶体管尺寸与栅氧厚度相同，$\beta_n/\beta_p = \mu_n/\mu_p = 350/100 = 3.5$（与具体 $W/L$ 及 $C_1$ 无关）。在 $(0.7, 2.2)\ \mathrm{V}$ 内求解得

$$V_X(0^+) = V_Y(0^+) = V_0 \approx 1.374\ \mathrm{V}\ (1.3740\ \mathrm{V}),$$

满足 $0.7\ \mathrm{V} < 1.374\ \mathrm{V} < 2.2\ \mathrm{V}$，验证了 $t = 0^+$ 时三管确实均处于饱和区（若令 $\lambda_n = \lambda_p = 0$，则初值根为 $V_0 \approx 1.346\ \mathrm{V}$）。

由于 $t = 0^+$ 时 $M_2$ 已导通，$dv/dt = -I_{D2}/C_1 < 0$。固定 $V_Y$ 而升高 $V_X$ 会增大 $I_{D1}$ 并减小（或保持）$I_{D2}$；固定 $V_X$ 而升高 $V_Y$ 时，$I_{D1}$ 不减而 $I_{D2} + I_{D3}$ 减小。因此随着 $v = V_Y - V_X$ 变负，维持 $I_{D1} = I_{D2} + I_{D3}$ 必然要求 $V_X$ 单调上升、$V_Y$ 单调下降。沿此轨迹：

1. $M_1$ 由饱和出发，在 $V_{DS1} = V_{GS1} - V_{Tn}$ 即 $V_X - V_Y = V_{Tn} = 0.7\ \mathrm{V}$（$v = -0.7\ \mathrm{V}$）处进入线性区。
2. $M_2$ 由饱和出发，在 $V_{SD2} = V_{SG2} - |V_{Tp}|$ 即 $V_{DD} - V_X = V_{DD} - V_Y - |V_{Tp}| \iff V_X - V_Y = |V_{Tp}| = 0.8\ \mathrm{V}$（$v = -0.8\ \mathrm{V}$）处进入线性区。由于 $V_X - V_Y$ 从 $0\ \mathrm{V}$ 单调增大，必先经过 $0.7\ \mathrm{V}$ 再经过 $0.8\ \mathrm{V}$，故 $M_1$ 先于 $M_2$ 进入线性区。
3. 二极管连接的 $M_3$（因 $V_Y \le 1.374\ \mathrm{V} < 2.2\ \mathrm{V}$，恒有 $V_{SD3} = V_{SG3} = 3 - V_Y > 0.8\ \mathrm{V}$）全程保持饱和。

稳态时（$dv/dt = 0$）有 $I_{D2} = 0$；此时 $V_Y(\infty) < 2.2\ \mathrm{V}$ 使 $M_2$ 沟道保持开启，故零电流要求 $V_{SD2} = 0$，即 $V_X(\infty) = V_{DD} = 3.000\ \mathrm{V}$。此时 $M_1$ 处于线性区（$V_Y < 2.3\ \mathrm{V}$）、$M_3$ 饱和，由 $I_{D1} = I_{D3}$ 确定稳态 $V_Y$：

$$\beta_n\left[(V_{DD} - V_{Tn})V_Y - \frac{1}{2}V_Y^2\right](1 + \lambda_n V_Y) = \frac{\beta_p}{2}(V_{DD} - V_Y - |V_{Tp}|)^2\left[1 + \lambda_p(V_{DD} - V_Y)\right].$$

### 第 3 步 — 复算波形

先将题面表 2.1 参数换算为 $\mu_n C_{ox}$：由 `UO` 得 $\mu_n = 350\ \mathrm{cm^2/(V\cdot s)} = 0.035\ \mathrm{m^2/(V\cdot s)}$，由 `TOX` 得 $t_{ox} = 9\times 10^{-9}\ \mathrm{m}$；取 $\varepsilon_{ox} = 3.9\varepsilon_0 = 3.9\times 8.854\times 10^{-12}\ \mathrm{F/m} \approx 3.45\times 10^{-11}\ \mathrm{F/m}$，则

$$\mu_n C_{ox} = \frac{\mu_n\varepsilon_{ox}}{t_{ox}} = \frac{(0.035\ \mathrm{m^2/(V\cdot s)})(3.45\times 10^{-11}\ \mathrm{F/m})}{9\times 10^{-9}\ \mathrm{m}} \approx 134\ \mu\mathrm{A/V^2}.$$

代表性示例取各管 $W/L = 20$、$C_1 = 1\ \mathrm{pF}$，则 $\beta_n = \mu_n C_{ox}(W/L) \approx (134\ \mu\mathrm{A/V^2})(20) = 2.68\ \mathrm{mA/V^2}$，$\beta_p = (100/350)\beta_n \approx 0.766\ \mathrm{mA/V^2}$。采用连续平方律模型——对过驱动电压 $u > 0$ 与沟道两端非负压差幅值 $d \ge 0$，$0 \le d < u$ 时线性区电流为 $\beta(ud - d^2/2)(1 + \lambda d)$，$d \ge u$ 时饱和区电流为 $\tfrac{1}{2}\beta u^2(1 + \lambda d)$——对每个给定的 $v$ 令 $V_Y = V_X + v$ 解出满足 $I_{D1} = I_{D2} + I_{D3}$ 的节点电压，并积分 $dt = -(C_1/I_{D2})\,dv$：

- $t = 0^+$（$v = 0\ \mathrm{V}$）：$V_X(0^+) = V_Y(0^+) = 1.374\ \mathrm{V}$（三管均饱和）。
- 转区点 1（$V_X - V_Y = V_{Tn} = 0.7\ \mathrm{V}$，$M_1$ 进入线性区）：发生在 $t_1 \approx 1.42\ \mathrm{ns}$（$1.420\ \mathrm{ns}$），此时 $V_X \approx 1.699\ \mathrm{V}$、$V_Y \approx 0.999\ \mathrm{V}$（此时 $M_2$ 的 $V_{SD2} = 1.301\ \mathrm{V} > V_{SG2} - |V_{Tp}| = 1.201\ \mathrm{V}$，验证了 $M_2$ 仍处于饱和区，$M_1$ 确实先于 $M_2$ 进入线性区）。
- 转区点 2（$V_X - V_Y = |V_{Tp}| = 0.8\ \mathrm{V}$，$M_2$ 进入线性区）：发生在 $t_2 \approx 1.56\ \mathrm{ns}$（$1.558\ \mathrm{ns}$），此时 $V_X \approx 1.748\ \mathrm{V}$、$V_Y \approx 0.948\ \mathrm{V}$。
- 后期与稳态：$t = 5\ \mathrm{ns}$ 时 $V_X \approx 2.928\ \mathrm{V}$、$V_Y \approx 0.364\ \mathrm{V}$；$t \to \infty$ 时 $V_X(\infty) = 3.000\ \mathrm{V}$，稳态根 $V_Y(\infty) \approx 0.343\ \mathrm{V}$（$0.3428\ \mathrm{V}$，低于 NMOS 线性区上限 $2.3\ \mathrm{V}$ 及 PMOS 截止电平 $2.2\ \mathrm{V}$；若忽略 $\lambda$ 则稳态根约 $0.250\ \mathrm{V}$）。

供电上电时序、节点寄生电容与预充电状态都会影响实际物理启动过程，题面未给定这些量；下图给出固定 $3\ \mathrm{V}$ 电源且仅计 $C_1$ 储能时的自洽瞬态轨迹。

![节点 X 和 Y 的瞬态电压](/q/R271/solution-waveforms.zh.svg)
