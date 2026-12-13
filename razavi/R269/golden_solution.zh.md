# 参考答案 - R269

图 5.60(c) 中，$C_1$ 的正极板接 $Y$，负极板沿水平共栅引线接 $G$（$M_1$ 的栅极与 $M_2$ 的栅漏节点），初始压差 $V_Y(0) - V_G(0) = V_{DD}$，且所有 NMOS 衬底接地。忽略远小于 $C_1$ 的器件寄生电容时，节点与广义节点 KCL 给出

$$
I_{D1} + I_{D2} = I_{\mathrm{REF}}, \qquad I_{D3} = I_{D1}, \qquad C_1\frac{d(V_Y - V_G)}{dt} = -I_{D1}.
$$

设 $\beta = \mu_n C_{ox}(W/L)$，$\Delta V_{1/2} = \sqrt{I_{\mathrm{REF}}/\beta}$，$V_{TH3}(V_X) = V_{TH0} + \gamma\left(\sqrt{2\Phi_F + V_X} - \sqrt{2\Phi_F}\right)$，并取表 2.1 参数 $V_{TH0} = 0.7\ \mathrm{V}$、$\gamma = 0.45\ \mathrm{V}^{1/2}$、$2\Phi_F = 0.9\ \mathrm{V}$、$V_{DD} = 3\ \mathrm{V}$ 及 $\lambda \approx 0$。

在正常共源共栅偏置 $V_b \ge 2\Delta V_{1/2} + V_{TH3}(\Delta V_{1/2})$ 下：

- 阶段 1（$0 \le t \le t_1$，$M_1$、$M_2$、$M_3$ 均饱和）：$I_{D1} = I_{D2} = I_{D3} = I_{\mathrm{REF}}/2$，$V_G = V_{TH0} + \Delta V_{1/2}$。$V_X$ 恒为由 $V_{X0} + V_{TH3}(V_{X0}) = V_b - \Delta V_{1/2}$ 解出的 $V_{X0}$（$\gamma = 0$ 时为 $V_b - V_{TH0} - \Delta V_{1/2}$），$V_Y$ 线性下降直至 $V_Y(t_1) = V_{X0} + \Delta V_{1/2}$ 时 $M_3$ 进入线性区：

$$
V_Y(t) = V_{DD} + V_{TH0} + \Delta V_{1/2} - \frac{I_{\mathrm{REF}}}{2C_1}\,t, \qquad t_1 = \frac{2C_1(V_{DD} + V_{TH0} - V_{X0})}{I_{\mathrm{REF}}}.
$$

- 阶段 2（$t_1 < t \le t_2$，$M_3$ 在线性区，$M_1$ 饱和）：$I_{D1} = I_{\mathrm{REF}}/2$ 与 $V_Y$ 的斜率 $-I_{\mathrm{REF}}/(2C_1)$ 保持不变；$V_X$ 以 $\dot{V}_X(t_1^+) = 0$ 平滑下弯（下凹），直至 $V_X(t_2) = \Delta V_{1/2}$ 时 $M_1$ 进入线性区，此时 $V_Y(t_2) = \Delta V_{1/2} + w_{32} - \sqrt{w_{32}^2 - \Delta V_{1/2}^2}$，其中 $w_{32} = V_b - \Delta V_{1/2} - V_{TH3}(\Delta V_{1/2})$。
- 阶段 3（$t > t_2$，$M_1$、$M_3$ 均在线性区）：$V_Y$ 与 $V_X$ 在 $t_2$ 处 $C^1$ 平滑转为上凹，随 $I_{D1} \to 0$、$V_G \to V_{TH0} + \sqrt{2I_{\mathrm{REF}}/\beta}$ 单调渐近衰减至 $0\ \mathrm{V}$：

$$
V_Y(\infty) = V_X(\infty) = 0\ \mathrm{V}, \qquad \tau_{\mathrm{tail}} = C_1(2R_{1,\mathrm{on}} + R_{3,\mathrm{on}}), \qquad R_{1,\mathrm{on}} = \frac{1}{\sqrt{2\beta I_{\mathrm{REF}}}}, \quad R_{3,\mathrm{on}} = \frac{1}{\beta(V_b - V_{TH0})}.
$$

- 其他 $V_b$ 范围：若 $V_{TH0} < V_b < 2\Delta V_{1/2} + V_{TH3}(\Delta V_{1/2})$，$M_1$ 初始即在线性区、流过恒定 $0 < I_0 < I_{\mathrm{REF}}/2$（$V_X$ 先恒定、$V_Y$ 斜率 $-I_0/C_1$），随后共同衰减至 $0\ \mathrm{V}$；若 $V_b \le V_{TH0}$，$M_3$ 截止，$V_X(t) = 0\ \mathrm{V}$，$V_Y(t) = V_{DD} + V_{TH0} + \sqrt{2I_{\mathrm{REF}}/\beta}$ 恒定。
- 图示算例（$I_{\mathrm{REF}} = 100\ \mu\mathrm{A}$，$\beta = 0.625\ \mathrm{mA/V^2}$，$V_b = 2.5\ \mathrm{V}$，$C_1 = 1\ \mathrm{pF}$）：$V_Y(0^+) = 4.10\ \mathrm{V}$，$V_{X0} = 1.18\ \mathrm{V}$，斜率 $-0.050\ \mathrm{V/ns}$，$t_1 = 50.4\ \mathrm{ns}$（$V_Y = 1.58\ \mathrm{V}$），$t_2 = 72.8\ \mathrm{ns}$（$V_Y = 0.46\ \mathrm{V}$，$V_X = 0.40\ \mathrm{V}$），$\tau_{\mathrm{tail}} = 6.55\ \mathrm{ns}$，$V_Y(\infty) = V_X(\infty) = 0\ \mathrm{V}$。

![节点电压 V_X 与 V_Y 随时间变化草图](/q/R269/solution-waveforms.zh.svg)

## 评分说明

+2：识别 $C_1$ 接在 $Y$ 与共栅节点 $G$ 之间且各管衬底接地，利用 $I_{D1} + I_{D2} = I_{\mathrm{REF}}$ 与 $I_{D3} = I_{D1}$ 在正常偏置下得出 $I_{D1} = I_{\mathrm{REF}}/2$、$V_Y(0^+) = V_{DD} + V_{TH0} + \sqrt{I_{\mathrm{REF}}/\beta}$、$M_3$ 进入线性区前 $V_Y$ 以 $-I_{\mathrm{REF}}/(2C_1)$ 线性下降而 $V_X$ 恒定，以及随后两节点在线性区平滑衰减至 $0\ \mathrm{V}$。接受纯符号定性草图、忽略 $M_3$ 体效应 $\gamma$ 或计入小 $\lambda$ 微倾；低 $V_b$ 与 $V_b \le V_{TH0}$ 分支不作强制要求。
+1：共栅 KCL 及初始 $-I_{\mathrm{REF}}/(2C_1)$ 斜率或分流正确，但遗漏线性区转折特征，或初值、终值不完整。
0：仅写出 $V_Y(0) - V_G(0) = V_{DD}$，未推导出支路电流、波形走势或最终电平。
−2：违背共栅拓扑的 KCL 约束，例如将 $C_1$ 下极板当作接地、在 $M_3$ 导通时仍令 $V_Y$ 不变，或令 $V_Y$、$V_X$ 越过 $0\ \mathrm{V}$ 持续向负电压下降。
