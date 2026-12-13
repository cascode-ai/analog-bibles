# 参考答案 - R270

图 5.61(a) 采用三端 MOS 符号（各管体端接对应电源轨），电容 $C_1$ 接在 PMOS 公共栅极（即 $M_3$ 漏极，节点 $Y$）与地之间，故 $V_Y(0^+) = 0\ \mathrm{V}$。在 $t = 0^+$ 时，$V_{SG2} = 3\ \mathrm{V} > |V_{Tp}| = 0.8\ \mathrm{V}$ 使 $M_2$ 导通；由于节点 $X$ 仅驱动 $M_1$ 的理想栅极（仅计 $C_1$ 时恒有 $I_{D2} = 0$），导通的 $M_2$ 处于深线性区且 $V_{SD2} = 0$，因此在 $t > 0$ 时恒有 $V_X(t) = V_{DD} = 3.000\ \mathrm{V}$。

当 $0 \le V_Y < 2.2\ \mathrm{V}$ 时，二极管连接的 $M_3$ 处于饱和区（过驱动 $V_{SG3} - |V_{Tp}| = 2.2 - V_Y$），$M_1$ 处于线性区（过驱动 $V_{GS1} - V_{Tn} = 2.3\ \mathrm{V} > V_Y$）。令 $\beta_{n,p} = \mu_{n,p}C_{ox}(W/L)$（同尺寸下 $\beta_n/\beta_p = 350/100 = 3.5$），计入表 2.1 沟道长度调制（$\lambda_n = 0.1\ \mathrm{V}^{-1}$、$\lambda_p = 0.2\ \mathrm{V}^{-1}$），节点 $Y$ 的 KCL 方程为

$$C_1\frac{dV_Y}{dt} = \frac{\beta_p}{2}(2.2 - V_Y)^2\left[1 + \lambda_p(3 - V_Y)\right] - \beta_n\left(2.3V_Y - \frac{1}{2}V_Y^2\right)(1 + \lambda_n V_Y).$$

因此 $V_Y(t)$ 从 $0\ \mathrm{V}$ 单调上凸充电并趋于平衡值 $V_Y(\infty) \approx 0.343\ \mathrm{V}$（若取 $\lambda_n = \lambda_p = 0$ 作手算近似，则平衡值为 $0.250\ \mathrm{V}$）。在代表性算例（各管 $W/L = 20$，$\beta_n = 2.68\ \mathrm{mA/V^2}$，$C_1 = 1\ \mathrm{pF}$）中，$V_Y(0.25\ \mathrm{ns}) = 0.300\ \mathrm{V}$，$V_Y(0.50\ \mathrm{ns}) = 0.337\ \mathrm{V}$。

![节点 X 和 Y 的瞬态电压](/q/R270/solution-waveforms.zh.svg)

## 评分说明

+2：识别 $C_1$ 接于 PMOS 公共栅极（节点 $Y$）与地之间（$V_Y(0^+) = 0\ \mathrm{V}$），说明无直流负载的导通管 $M_2$ 将 $V_X$ 维持在 $V_{DD} = 3\ \mathrm{V}$（或说明计入寄生电容 $C_X$ 时被迅速充电至 $V_{DD}$），并画出 $V_Y(t)$ 从 $0\ \mathrm{V}$ 单调上升至 $M_3$ 饱和与 $M_1$ 线性区电流平衡电平（计入表 2.1 的 $\lambda$ 时约 $0.343\ \mathrm{V}$，明确声明忽略 $\lambda$ 手算时约 $0.250\ \mathrm{V}$ 均接受）。+1：栅极电容接法与稳态电平（$V_X = V_{DD}$、低电平 $V_Y$）正确，但瞬态演化或工作区判据不完整。0：仅有孤立正确观察（如仅写出 $V_Y(0) = 0\ \mathrm{V}$ 或仅列稳态电流平衡）。−2：把 $C_1$ 当作接在衬底/独立 n 阱上并据此推导结充电波形，反转沟道电流方向，或在节点 $X$ 无直流负载时声称 $V_X$ 稳定在中间镜像电压。
