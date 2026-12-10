# 参考答案 - grsim-03-04

## 参考答案

- 线性区边缘：$V_i \approx 1.281\ \mathrm{V}$，$V_o \approx 0.681\ \mathrm{V}$，$A_v \approx -6.81$。
- 有源区单位小信号电压增益（$|A_v| = 1$，即 $A_v = -1$）：$V_i = 0.70\ \mathrm{V}$，$V_o = 2.95\ \mathrm{V}$。
- 最大小信号电压增益：$|A_v|_{\max} \approx 6.81$（$A_v \approx -6.81$），出现在线性区边缘（$V_i \approx 1.281\ \mathrm{V}$，$V_o \approx 0.681\ \mathrm{V}$）。

主要公式与验证要点（记 $k' = \mu_n C_{ox} = 200\ \mu\mathrm{A/V^2}$，$W/L = 10$，$k'(W/L) = 2\ \mathrm{mA/V^2}$，$\lambda = 0$，$V_{ov} = V_i - V_t$）：

- 有源区传输特性（$V_{ov} > 0$ 且 $V_o \ge V_{ov}$）：$I_D = \tfrac{1}{2}k'(W/L)V_{ov}^2$，故 $V_o = V_{DD} - I_D R_D = 3\ \mathrm{V} - (5\ \mathrm{V^{-1}})V_{ov}^2$；小信号增益 $A_v = dV_o/dV_i = -g_m R_D = -k'(W/L)R_D V_{ov} = -(10\ \mathrm{V^{-1}})V_{ov}$。
- 线性区边缘（$V_o = V_{ov}$）：$3 - 5V_{ov}^2 = V_{ov} \Rightarrow 5V_{ov}^2 + V_{ov} - 3 = 0 \Rightarrow V_{ov} = (-1 + \sqrt{61})/10 \approx 0.681\ \mathrm{V}$，得 $V_i = V_t + V_{ov} \approx 1.281\ \mathrm{V}$，$V_o \approx 0.681\ \mathrm{V}$，$A_v \approx -6.81$。
- 有源区单位增益（$|A_v| = 1$）：$(10\ \mathrm{V^{-1}})V_{ov} = 1 \Rightarrow V_{ov} = 0.10\ \mathrm{V}$，得 $V_i = 0.70\ \mathrm{V}$，$V_o = 3 - 5(0.10)^2 = 2.95\ \mathrm{V}$。因 $V_o = 2.95\ \mathrm{V} > V_{ov} = 0.10\ \mathrm{V}$，器件确在有源区。
- 最大增益：有源区内 $|A_v|$ 随 $V_{ov}$ 线性增大；线性区（$V_o < V_{ov}$）对 $V_o = V_{DD} - R_D k'(W/L)(V_{ov}V_o - V_o^2/2)$ 隐函数求导得 $A_v = -R_D k'(W/L)V_o/[1 + R_D k'(W/L)(V_{ov} - V_o)]$，其幅值随 $V_i$ 升高单调减小，因此最大幅值 $|A_v|_{\max} \approx 6.81$ 出现在线性区边缘。
- 预期 SPICE 验证结果：采用与题设参数一致的 level-1 NMOS 模型（`kp=200u vto=0.6 lambda=0`、`W=10u L=1u`）对 $V_i$ 在 $0$ 至 $3\ \mathrm{V}$ 间做直流扫描，其 $V_o(V_i)$ 曲线与导数 $dV_o/dV_i$ 在扫描步长精度内重现上述全部关键数值。

![共源放大器传输曲线 Vo(Vi) 与小信号增益幅值 −Av，标出单位增益点与线性区边缘](/q/grsim-03-04/solution-transfer.zh.svg)

## 评分说明

手算结果：得 +2 分需全部正确给出线性区边缘处 $V_i \approx 1.28\ \mathrm{V}$、$V_o \approx 0.68\ \mathrm{V}$、$A_v \approx -6.8$，单位增益点处 $V_i = 0.70\ \mathrm{V}$、$V_o = 2.95\ \mathrm{V}$，以及最大增益幅值 $|A_v| \approx 6.8$（误差在 ±2% 以内）。正确的 SPICE 仿真应显示：$V_i < 0.6\ \mathrm{V}$ 时 $V_o = 3\ \mathrm{V}$ 保持平坦，随后按抛物线下降，$V_i = 0.70\ \mathrm{V}$ 处斜率为 −1，$V_i \approx 1.28\ \mathrm{V}$（$V_o \approx 0.68\ \mathrm{V}$）处斜率最陡约为 −6.8，进入线性区后曲线逐渐变平（在 $\lambda = 0$ 且无侧向扩散 `LD` 时与手算吻合度在 ~1% 以内）。若将以下错误当作事实断言，扣 −2 分：将最大增益放在线性区边缘以外的工作点、将所求单位增益点放在线性区，或采用错误的 $g_m$ 公式。
