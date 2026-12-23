**偏置与小信号元件**：尾电流 $1\ \mathrm{mA}$ 对称分配得 $I_{E2} = I_{E3} = 0.5\ \mathrm{mA}$，故 $I_{C2} = \frac{\beta}{\beta+1}I_{E2} = 0.4975\ \mathrm{mA}$、$I_{B2} = I_{E2}/(\beta+1) = 2.49\ \mu\mathrm{A}$。对 $Q_1$（及 $Q_4$）发射极列 KCL，必须把 $I_{B2}$ 叠加到 $10\ \mu\mathrm{A}$ 偏置源上：
$$I_{E1} = 10\ \mu\mathrm{A} + 2.49\ \mu\mathrm{A} = 12.49\ \mu\mathrm{A}, \qquad I_{C1} = \frac{\beta}{\beta+1}I_{E1} = 12.43\ \mu\mathrm{A}.$$
四只晶体管均工作在正向放大区（$V_{B1} \approx 0\ \mathrm{V}$，$V_{E1} = V_{B2} \approx -0.7\ \mathrm{V}$，$V_{C2} = 3.51\ \mathrm{V}$，$V_{CB1} = 6.00\ \mathrm{V}$，$V_{CB2} = 4.21\ \mathrm{V}$，$V_{CS2} = 9.51\ \mathrm{V}$）。由此得：
- $Q_1, Q_4$：$g_{m1} = 0.478\ \mathrm{mA/V}$，$r_{\pi1} = 418.5\ \mathrm{k\Omega}$；
- $Q_2, Q_3$：$g_{m2} = 19.14\ \mathrm{mA/V}$，$r_{\pi2} = 10.45\ \mathrm{k\Omega}$；
- 由 $2\ \mathrm{mA}$ 处 $f_T = 500\ \mathrm{MHz}$（$g_m = 76.92\ \mathrm{mA/V}$，$g_m/\omega_T = 24.49\ \mathrm{pF}$）得：$\tau_F = (24.49 - 0.5 - 4)\ \mathrm{pF} / (76.92\ \mathrm{mA/V}) = 259.8\ \mathrm{ps} \approx 260\ \mathrm{ps}$；
- $C_{\pi1} = 4.12\ \mathrm{pF}$，$C_{\pi2} = 8.97\ \mathrm{pF}$，$C_{\mu1} = 0.145\ \mathrm{pF}$，$C_{\mu2} = 0.170\ \mathrm{pF}$，$C_{cs2} = 0.468\ \mathrm{pF}$（$C_{cs1}$ 跨接在 $+6\ \mathrm{V}$ 与 $-6\ \mathrm{V}$ 交流地之间，对交流无影响）。
*（若采用 $\alpha \approx 1$ 近似，即 $I_{C2} = 0.5\ \mathrm{mA}$、$I_{B2} = 2.5\ \mu\mathrm{A}$、$I_{C1} = 12.5\ \mu\mathrm{A}$，各项结果变化均不超过 $0.5\%$。）*

**(a)** 单端输入 $v_i$、差分输出 $v_o = v_{c2} - v_{c3}$ 的低频增益：
$$\frac{v_o}{v_i} = -g_{m2}R_C \cdot \frac{(\beta + 1)r_{\pi2}}{R_S + r_{\pi1} + (\beta + 1)r_{\pi2}} = -95.68 \times 0.8306 = -79.5\ (38.00\ \mathrm{dB})$$
*（取 $\alpha \approx 1$ 时为 $-79.9$。）*

**(b)** 差模半边电路的零值时间常数（$r_b = 0$）：
- $C_{\pi1}$：$R_{\pi10} = r_{\pi1} \parallel \dfrac{R_S + r_{\pi2}}{1 + g_{m1}r_{\pi2}} = 3.38\ \mathrm{k\Omega} \to 14.0\ \mathrm{ns}$；
- $C_{\mu1}$：$R_{\mu10} = R_S \parallel [r_{\pi1} + (\beta + 1)r_{\pi2}] = 9.96\ \mathrm{k\Omega} \to 1.44\ \mathrm{ns}$；
- $C_{\pi2}$：$R_{\pi20} = r_{\pi2} \parallel \dfrac{R_S + r_{\pi1}}{\beta + 1} = 10.45\ \mathrm{k\Omega} \parallel 2.13\ \mathrm{k\Omega} = 1.77\ \mathrm{k\Omega} \to 15.9\ \mathrm{ns}$；
- $C_{\mu2}$：$R_{\mu20} = R_{\pi20} + R_C + g_{m2}R_C R_{\pi20} = 176.2\ \mathrm{k\Omega} \to 29.9\ \mathrm{ns}$；
- $C_{cs2}$：$R_{cs20} = R_C = 5.00\ \mathrm{k\Omega} \to 2.34\ \mathrm{ns}$。

总时间常数 $T_0 = 63.6\ \mathrm{ns} \implies f_{-3\text{dB}} \approx \dfrac{1}{2\pi T_0} = 2.50\ \mathrm{MHz}$。

**(c)** 完整 BJT 电路的 SPICE 仿真（$r_b = 0$，$V_T = 26\ \mathrm{mV}$，偏置点 $C_{je} = 4\ \mathrm{pF}$）：
- 低频增益：$-79.5$（$38.00\ \mathrm{dB}$）；
- $-3\text{-dB}$ 带宽：$3.66\ \mathrm{MHz}$（固定 $V_{BE} = 0.7\ \mathrm{V}$ 线性小信号模型为 $3.67\ \mathrm{MHz}$；按不同 SPICE $C_{je}$/温度约定一般在 $3.48\text{–}3.72\ \mathrm{MHz}$）。零值时间常数法估算值（$2.50\ \mathrm{MHz}$）偏保守约 $1.46$ 倍，原因是射极跟随器的感性输出阻抗与 $Q_2$ 密勒输入电容相互作用，在 $-2.59 \pm j2.54\ \mathrm{MHz}$ 处形成一对接近最平坦（Butterworth）响应的复极点（$f_n \approx 3.63\ \mathrm{MHz}$，$\zeta \approx 0.714$），叠加 $C_{\pi1}$ 在 $-18.5\ \mathrm{MHz}$ 处引入的左半平面前馈零点；
- $100\ \mathrm{MHz}$ 处：$|v_o/v_i| = 0.467$（$-6.61\ \mathrm{dB}$），绝对相位 $+46.8^\circ$（相对低频 $180^\circ$ 滞后 $133.2^\circ$）。

**(d)** 各晶体管取 $r_b = 200\ \Omega$ 时：
- 低频增益：$-78.2$（$37.87\ \mathrm{dB}$，下降 $1.6\%$ 或 $0.14\ \mathrm{dB}$）；
- 手算零值法估算：$T_0 = 67.1\ \mathrm{ns} \implies 2.37\ \mathrm{MHz}$（下降 $5.3\%$）；
- 仿真 $-3\text{-dB}$ 带宽：$3.45\ \mathrm{MHz}$（线性模型为 $3.47\ \mathrm{MHz}$，下降 $5.6\%$）；
- $100\ \mathrm{MHz}$ 处：$|v_o/v_i| = 0.448$（$-6.97\ \mathrm{dB}$），绝对相位 $+45.9^\circ$（滞后 $134.1^\circ$）。
- 影响分析：$r_b = 200\ \Omega$ 的影响很小（增益仅降约 $1.6\%$，带宽降约 $5.6\%$），因为在 $Q_1$ 侧它远小于 $10\ \mathrm{k\Omega}$ 源电阻，在 $Q_2$ 侧也远小于跟随器输出电阻 $2.13\ \mathrm{k\Omega}$ 和 $r_{\pi2} = 10.45\ \mathrm{k\Omega}$。

## 评分说明

- **+2**：在 $Q_1/Q_4$ 直流偏置中正确计入 $I_{B2} \approx 2.5\ \mu\mathrm{A}$（$I_{C1} \approx 12.4\text{–}12.5\ \mu\mathrm{A}$）；求得 (a) $v_o/v_i \approx -79.5$ 至 $-80$（$\pm 5\%$）及 (b) 零值法 $f_{-3\text{dB}} \approx 2.50\ \mathrm{MHz}$（$2.3\text{–}2.7\ \mathrm{MHz}$），并指出 $C_{\mu2}$、$C_{\pi2}$、$C_{\pi1}$ 为主导项；完成参数一致的 BJT/小信号 SPICE 仿真，给出 (c) 增益 $\approx 38.0\ \mathrm{dB}$（$\pm 0.5\ \mathrm{dB}$）、$-3\text{-dB}$ 带宽 $3.4\text{–}3.8\ \mathrm{MHz}$（并解释零值法偏保守的复极点/左半平面零点成因），以及 $100\ \mathrm{MHz}$ 处幅值 $-6.0$ 至 $-7.5\ \mathrm{dB}$、相对相位滞后 $128^\circ\text{–}140^\circ$；在 (d) 中得出 $r_b = 200\ \Omega$ 使增益降约 $1.5\text{–}2\%$、带宽降约 $5\text{–}6\%$，并给出合理的阻抗解释。
- **+1**：手算与仿真方法整体正确，但存在一处有限失误，例如手算偏置时漏计 $I_{B2}$（取 $I_{C1} = 10\ \mu\mathrm{A}$ 得 $-76.7$ 与 $2.1\ \mathrm{MHz}$）但模型内部自洽、未解释仿真带宽高于零值法的物理原因，或 SPICE 中 $C_{je}$/温度设定略有偏差而未加说明。
- **0**：约一半正确，例如 (a)–(b) 手算正确但 (c)–(d) 仿真缺失或不一致，或者 SPICE 仿真与 $r_b$ 趋势正确但零值时间常数电阻推导有明显错误（如遗漏 $C_{\mu2}$ 密勒效应或算错跟随器输出电阻）。
- **−1**：仅基本建模思路或个别公式正确，手算与仿真均存在较大错误（如增益符号出错且时间常数明显错误，或缺失多个小问）。
- **−2**：将基本概念错误当作结论断言，例如把射极跟随器的电压增益当成 $\beta$、仿真显示带宽约高出 $1.5$ 倍却不加说明地把零值法结果等同于精确 $-3\text{-dB}$ 带宽，或声称 $r_b = 200\ \Omega$ 会使带宽大幅下降。
