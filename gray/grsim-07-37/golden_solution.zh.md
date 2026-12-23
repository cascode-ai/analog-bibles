# 参考答案 - grsim-07-37

**(a) 手算分析**

- **直流偏置与小信号参数：** 已知 $V_{DD} = 5\ \mathrm{V}$、$V_O = 2.5\ \mathrm{V}$ 且衬底接地，负载管 $M_2$ 为二极管接法并处于饱和区，$V_{GS2} = V_{SB2} = 2.5\ \mathrm{V}$：
  $$V_{t2} = 0.7 + 0.4\left(\sqrt{0.6 + 2.5} - \sqrt{0.6}\right) = 1.094\ \mathrm{V},\qquad I_D = \tfrac12(60\ \mu\mathrm{A/V^2})(4)(2.5 - 1.094)^2 = 237\ \mu\mathrm{A}.$$
  驱动管 $M_1$ 处于饱和区（$V_{SB1} = 0$，$V_{t1} = 0.7\ \mathrm{V}$），过驱动电压 $V_{ov1} = \sqrt{2(237.1\ \mu\mathrm{A})/(60\ \mu\mathrm{A/V^2}\cdot 100)} = 0.281\ \mathrm{V}$，故直流输入为 $V_i = V_{GS1} = 0.981\ \mathrm{V}$。由此得 $g_{m1} = 1.69\ \mathrm{mA/V}$，$g_{m2} = 0.337\ \mathrm{mA/V}$，$g_{mb2} = \frac{0.4}{2\sqrt{3.1}}\,g_{m2} = 0.0383\ \mathrm{mA/V}$（$g_{m2} + g_{mb2} = 0.376\ \mathrm{mA/V}$）。
- **低频增益：** 负载电阻 $R_L = 1/(g_{m2} + g_{mb2}) = 2.66\ \mathrm{k\Omega}$，因此
  $$A_v = -\frac{g_{m1}}{g_{m2} + g_{mb2}} = -4.49\quad (13.0\ \mathrm{dB}).$$
- **电容与零值时间常数带宽：** 取 $C_{ox} = 1.73\ \mathrm{fF/\mu m^2}$，反偏结电容系数 $1/\sqrt{1 + 2.5/0.6} = 0.440$，得 $C_{gs1} = 145\ \mathrm{fF}$，$C_{gd1} = 30.0\ \mathrm{fF}$，$C_{db1} = 35.2\ \mathrm{fF}$，$C_{gs2} = 5.8\ \mathrm{fF}$，$C_{sb2} = 1.4\ \mathrm{fF}$（$C_{gd2}$、$C_{sb1}$ 和 $C_{db2}$ 在交流下短路；输出端总电容 $C_{\text{out}} = 100 + 35.2 + 5.81 + 1.41 = 142.4\ \mathrm{fF}$）。各零值时间常数：
  - $C_{gs1}$：$R_S = 1\ \mathrm{k\Omega} \implies 0.145\ \mathrm{ns}$；
  - $C_{gd1}$：$R_S + R_L + g_{m1}R_LR_S = 8.15\ \mathrm{k\Omega} \implies 0.245\ \mathrm{ns}$；
  - $C_{\text{out}}$：$142.4\ \mathrm{fF}\times 2.66\ \mathrm{k\Omega} = 0.379\ \mathrm{ns}$。
  求和得 $T_0 = 0.769\ \mathrm{ns}$，故 $f_{-3\text{dB}} \approx 1/(2\pi T_0) = 207\ \mathrm{MHz}$。

**(a) SPICE 仿真与 0–5 V 偏置扫描**

- **标称偏置（$V_i = 0.981\ \mathrm{V}$，$V_O = 2.50\ \mathrm{V}$，$I_D = 237\ \mu\mathrm{A}$）：** 增益 $= -4.49$（$13.04\ \mathrm{dB}$）；$-3\ \mathrm{dB}$ 带宽 $= 238\ \mathrm{MHz}$（半功率点 $-3.01\ \mathrm{dB}$；按 $-3.00\ \mathrm{dB}$ 为 $237\ \mathrm{MHz}$）；主极点 $= 1.54\times10^9\ \mathrm{rad/s}$（$245\ \mathrm{MHz}$）；**第二主极点 $= 8.32\times10^9\ \mathrm{rad/s}$（$1.32\ \mathrm{GHz}$）**；右半平面零点（RHP zero）$= +5.62\times10^{10}\ \mathrm{rad/s}$（$8.95\ \mathrm{GHz}$）。零值时间常数估算（$207\ \mathrm{MHz}$）偏保守 $13\%$，这在 $p_2/p_1 \approx 5.4$ 时符合预期。
- **带宽随 $V_i \in [0, 5]\ \mathrm{V}$ 的变化：**
  - $V_i < 0.7\ \mathrm{V}$：$M_1$ 截止（直流增益为零，$-3\ \mathrm{dB}$ 带宽无定义）。
  - 饱和区（$0.7\ \mathrm{V} < V_i \le 1.39\ \mathrm{V}$；线性区边界在 $V_i = 1.393\ \mathrm{V}$、$V_O = 0.693\ \mathrm{V}$）：直流增益保持在约 $-4.56$ 至 $-4.25$，带宽随输入偏置单调上升（$0.80\ \mathrm{V}$ 时 $110\ \mathrm{MHz}$，$0.981\ \mathrm{V}$ 时 $238\ \mathrm{MHz}$，$1.20\ \mathrm{V}$ 时 $322\ \mathrm{MHz}$，$1.393\ \mathrm{V}$ 时 $367\ \mathrm{MHz}$）。
  - 线性区（$1.39\ \mathrm{V} < V_i \le 5.0\ \mathrm{V}$）：增益幅值迅速下降（$1.45\ \mathrm{V}$ 时 $3.7\ \mathrm{dB}$，约 $1.50\ \mathrm{V}$ 处跌破 $0\ \mathrm{dB}$，$2.0\ \mathrm{V}$ 时 $-13.1\ \mathrm{dB}$，$3.0\ \mathrm{V}$ 时 $-23.8\ \mathrm{dB}$，$5.0\ \mathrm{V}$ 时 $-34.6\ \mathrm{dB}$），而 $-3\ \mathrm{dB}$ 带宽继续上升（$2.0\ \mathrm{V}$ 时 $629\ \mathrm{MHz}$，$3.0\ \mathrm{V}$ 时 $930\ \mathrm{MHz}$，$4.0\ \mathrm{V}$ 时 $5.23\ \mathrm{GHz}$，$5.0\ \mathrm{V}$ 时 $17.2\ \mathrm{GHz}$）。当 $V_i \gtrsim 3.5\ \mathrm{V}$ 时，右半平面零点 $\omega_z = g_{m1}/C_{gd1}$ 下降并逼近 $|\omega_{p1}|$，几乎抵消主极点的幅值滚降，从而使 $-3\ \mathrm{dB}$ 频率推向第二极点附近。

![仿真的 −3 dB 带宽随直流输入电压（0 至 5 V）的变化曲线（ngspice）](/q/grsim-07-37/solution-bandwidth.zh.svg)

**(b) 短沟道效应（$\mathcal{E}_c = 1.5\times10^6\ \mathrm{V/m}$）**

$$R_{SX1} = \frac{1}{(1.5\times10^6)(60\times10^{-6})(100\times10^{-6})} = 111\ \Omega,\qquad R_{SX2} = \frac{1}{(1.5\times10^6)(60\times10^{-6})(4\times10^{-6})} = 2.78\ \mathrm{k\Omega}.$$

保持偏置电流不变，将 $R_{SX1}$、$R_{SX2}$ 串联在衬底接地的四端 MOSFET 源极支路中（器件电容均接在 $R_{SX1}$、$R_{SX2}$ 下端，即地与输出端）：
- $M_1$ 的体跨导为 $g_{mb1} = \frac{0.4}{2\sqrt{0.6}}\,g_{m1} = 0.435\ \mathrm{mA/V}$，故其等效跨导为 $G_{m1} = g_{m1}/[1 + (g_{m1} + g_{mb1})R_{SX1}] = 1.365\ \mathrm{mA/V}$。
- $M_2$ 端等效负载电阻变为 $R_L = R_{SX2} + 1/(g_{m2} + g_{mb2}) = 5.44\ \mathrm{k\Omega}$。
- 低频增益：$A_v = -G_{m1}R_L = -7.42$（$17.4\ \mathrm{dB}$）。
- 时间常数：$C_{gs1}$ 对应 $R_S \implies 0.145\ \mathrm{ns}$；$C_{gd1}$ 对应 $R_S + R_L + G_{m1}R_LR_S = 13.86\ \mathrm{k\Omega} \implies 0.416\ \mathrm{ns}$；$C_{\text{out}}$ 对应 $5.44\ \mathrm{k\Omega} \implies 0.775\ \mathrm{ns}$。于是 $T_0 = 1.336\ \mathrm{ns}$，$f_{-3\text{dB}} \approx 119\ \mathrm{MHz}$（线性 SPICE 精确值：$-7.42$，$131\ \mathrm{MHz}$）。
- *其他体效应模型约定：* (1) 若在 $M_1$ 上略去 $g_{mb1}$（取 $G_{m1} = g_{m1}/(1 + g_{m1}R_{SX1}) = 1.42\ \mathrm{mA/V}$）而仍取 $R_L = 5.44\ \mathrm{k\Omega}$，则 $A_v = -7.73$（$17.8\ \mathrm{dB}$），$T_0 = 1.345\ \mathrm{ns}$，$f_{-3\text{dB}} \approx 118\ \mathrm{MHz}$（精确值：$130\ \mathrm{MHz}$）。(2) 若将两管的体效应控制电压 $v_{bs}$ 同样参考到 $R_{SX}$ 下端（对应物理速度饱和不改变真实源-衬偏压），则 $G_{m1} = 1.42\ \mathrm{mA/V}$，$R_L = (1 + g_{m2}R_{SX2})/(g_{m2} + g_{mb2}) = 5.16\ \mathrm{k\Omega}$，$A_v = -7.32$（$17.3\ \mathrm{dB}$），$T_0 = 1.284\ \mathrm{ns}$，$f_{-3\text{dB}} \approx 124\ \mathrm{MHz}$（精确值：$136\ \mathrm{MHz}$）。
- 无论采用上述哪种一致的模型约定，窄尺寸负载管 $M_2$ 的大电阻 $R_{SX2}$ 都使负载电阻增大约一倍，而 $R_{SX1}$ 对 $M_1$ 的负反馈衰减较小，因此速度饱和（velocity saturation）使**增益升高、带宽降低**。

## 评分说明

- **+2：** (a)、(b) 两部分完整准确：(a) 手算增益 $-4.49$（$\pm 5\%$）且计入 $M_2$ 体效应，零值法 $f_{-3\text{dB}}$ 在 $195\text{–}220\ \mathrm{MHz}$；SPICE 给出 $f_{-3\text{dB}} \approx 235\text{–}242\ \mathrm{MHz}$、第二主极点 $\approx 1.25\text{–}1.4\ \mathrm{GHz}$，并画出覆盖 $0\text{–}5\ \mathrm{V}$ 完整区间的带宽曲线（$V_i < 0.7\ \mathrm{V}$ 截止、饱和区约 $0.1\text{–}0.37\ \mathrm{GHz}$ 单调上升至 $V_i \approx 1.39\ \mathrm{V}$、进入线性区后持续上升至 $5\ \mathrm{V}$）；(b) 正确求得 $R_{SX1} = 111\ \Omega$ 与 $R_{SX2} = 2.78\ \mathrm{k\Omega}$，增益在 $-7.1\text{ 至 }-7.9$、零值法 $f_{-3\text{dB}}$ 在 $112\text{–}128\ \mathrm{MHz}$（三种一致的体效应处理均给满分：严格四端计入 $g_{mb1}$ 得 $-7.42$ / $119\ \mathrm{MHz}$，略去 $g_{mb1}$ 得 $-7.73$ / $118\ \mathrm{MHz}$，或外部 $v_{bs}$ 参考得 $-7.32$ / $124\ \mathrm{MHz}$；若明确标出精确双极点 SPICE 带宽约 $129\text{–}137\ \mathrm{MHz}$ 亦可）。
- **+1：** 存在轻微算术/舍入偏差，或遗漏一项次要内容（例如未给出第二极点提取结果，或扫描曲线在 $5\ \mathrm{V}$ 前提前截断但定性正确反映了截止、饱和与线性区），主体物理结论与两部分结果基本正确。
- **0：** 约一半核心要求正确（例如 (a) 部分手算正确，但缺少 SPICE 仿真/扫描或 (b) 部分缺失或严重出错）。
- **−1：** 两部分均存在明显原理遗漏（如漏算 $C_{gd1}$ 的密勒等效电阻或漏加 $R_{SX2}$，但仍正确识别了基本拓扑）。
- **−2（将错误结论当作确定结果）：** 忽略 $M_2$ 体效应并声称其在本题中可忽略，未经论证直接把 $-\sqrt{100/4} = -5$ 当作最终增益，或短沟道分析得出“速度饱和使增益下降”的相反结论（未认识到窄尺寸负载管的 $R_{SX2}$ 占主导）。
