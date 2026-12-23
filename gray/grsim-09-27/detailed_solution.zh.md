# 详细步骤 - grsim-09-27

去掉 $C_c$ 后，两级运放有两个相距较远但未经补偿的极点：一个在第一级的高阻输出端，另一个在由寄生电容决定的输出节点。环路由 $1\ \mathrm{M\Omega}$ / $R_x$ 分压器闭合，构成串联-并联（series-shunt）负反馈网络，其低频反馈系数为 $\beta=R_x/(1\ \mathrm{M\Omega}+R_x)$。忽略 $M_1$ 栅极的高频输入负载效应时，环路增益为 $T(j\omega)=a(j\omega)\beta$：对给定的相位裕度 $\phi_M$，找到开环相位为 $-180^\circ+\phi_M$ 的频率，并在该处取 $\beta=1/|a|$。先仿真开环响应、确定反馈结构的前向电压增益并由此求 $R_x$，再检验闭环特性——包括开环仿真中未计入的 $R_x\parallel1\ \mathrm{M\Omega}$ 与 $M_1$ 输入电容所引入的极点。

### 第 1 步 — 仿真设置

模型采用 level 1，参数取自题给的 $k'$、$V_t$、$t_{ox}$、交叠电容和结电容数据。所有器件的有效沟长为 $L_{\text{eff}}=8-2(0.3)-1=6.4\ \mu\mathrm{m}$，因此 $\lambda_n=0.2/6.4=0.03125\ \mathrm{V^{-1}}$，$\lambda_p=0.1/6.4=0.015625\ \mathrm{V^{-1}}$。由 $N_A=10^{15}\ \mathrm{cm^{-3}}$ 与 $N_D=10^{16}\ \mathrm{cm^{-3}}$（$T=300\ \mathrm{K}$，$n_i=1.45\times10^{10}\ \mathrm{cm^{-3}}$）算得体效应参数为 $\gamma_n=0.21\ \mathrm{V^{1/2}}$、$\phi_n=0.58\ \mathrm{V}$ 与 $\gamma_p=0.67\ \mathrm{V^{1/2}}$、$\phi_p=0.70\ \mathrm{V}$。漏区和源区宽 $2\ \mu\mathrm{m}$：$A_D=A_S=W\cdot2\ \mu\mathrm{m}$，$P_D=P_S=2(W+2\ \mu\mathrm{m})$。在 $20\ \mu\mathrm{A}$ 偏置下，各管均工作在饱和区，$I_{D1}=I_{D2}=10.4\ \mu\mathrm{A}$，$I_{D6}=I_{D7}=21.2\ \mu\mathrm{A}$。相对于 $v_o$，$M_1$ 的栅极是反相输入端，因此反馈分压器接回 $M_1$ 栅极，而输入信号加在 $M_2$ 栅极。

```spice
* grsim-09-27 uncompensated op amp (effective L = 6.4 um, 2-um diffusions)
.model nm nmos level=1 kp=60.4u vto=0.7 lambda=0.03125 gamma=0.21 phi=0.58 tox=40n
+ cgso=0.35n cgdo=0.35n cj=0.08m cjsw=0.5n mj=0.5 mjsw=0.5 pb=0.65
.model pm pmos level=1 kp=30.2u vto=-0.7 lambda=0.015625 gamma=0.67 phi=0.70 tox=40n
+ cgso=0.35n cgdo=0.35n cj=0.20m cjsw=1.5n mj=0.5 mjsw=0.5 pb=0.65
VDD vdd 0 5
VSS vss 0 -5
IB g8 vss 20u
M8 g8 g8 vdd vdd pm w=100u l=6.4u ad=200p as=200p pd=204u ps=204u
M5 s g8 vdd vdd pm w=100u l=6.4u ad=200p as=200p pd=204u ps=204u
M7 o g8 vdd vdd pm w=100u l=6.4u ad=200p as=200p pd=204u ps=204u
M1 d1 inm s vdd pm w=100u l=6.4u ad=200p as=200p pd=204u ps=204u
M2 d2 inp s vdd pm w=100u l=6.4u ad=200p as=200p pd=204u ps=204u
M3 d1 d1 vss vss nm w=50u l=6.4u ad=100p as=100p pd=104u ps=104u
M4 d2 d1 vss vss nm w=50u l=6.4u ad=100p as=100p pd=104u ps=104u
M6 o d2 vss vss nm w=100u l=6.4u ad=200p as=200p pd=204u ps=204u
* open loop: RL o 0 1meg / Lf o inm 1e9 / Cf inm 0 1 / Vp inp 0 ac 1
* closed loop: RF o inm 1meg / RX inm 0 {Rx} / Vp inp 0 ac 1 pulse(0 {0.1/Acl} 50n 1n 1n 10u 20u)
.ac dec 200 10 1g
.end
```

### 第 2 步 — 开环响应

接 $1\ \mathrm{M\Omega}$ 负载、$M_1$ 栅极保持交流地（由 $L_f$ 在直流下形成单位反馈将静态输出稳定在 $v_o\approx0\ \mathrm{V}$）时：

| 量 | ngspice |
|---|---|
| 直流增益 $a_0$ | $2.55\times10^{4}$（88.1 dB） |
| 主极点（$-3\ \mathrm{dB}$） | $15.7\ \mathrm{kHz}$ |
| 相位 $-135^\circ$（等效第二极点） | $6.84\ \mathrm{MHz}$，此处 $\lvert a\rvert=46.7$（$33.4\ \mathrm{dB}$） |
| 相位 $-180^\circ$ | $29.1\ \mathrm{MHz}$，此处 $\lvert a\rvert=3.21$（$10.1\ \mathrm{dB}$） |

第一级输出端（$M_6$ 的栅极，约 $0.40\ \mathrm{pF}$ 的 $C_{gs6}$ 加上漏结电容与交叠电容，节点电阻约 $2.16\ \mathrm{M\Omega}$）决定低频主极点。输出节点（漏结电容与交叠电容约 $0.19\ \mathrm{pF}$，节点电阻 $532\ \mathrm{k\Omega}$，并经 $C_{gd6}=35\ \mathrm{fF}$ 进一步极点分裂）决定兆赫兹范围的第二极点，而 $M_3$–$M_4$ 电流镜在约 $27/54\ \mathrm{MHz}$ 处引入一个零极点对。相位在 $29.1\ \mathrm{MHz}$ 处达到 $-180^\circ$ 时 $|a|=3.21>1$，因此单位增益跟随器是不稳定的。

![1 MΩ 负载下未补偿 CMOS 运放在 1 kHz 至 1 GHz 内的开环幅值与相位仿真曲线：直流增益 88.1 dB，主极点 15.7 kHz，−135° 位于 6.84 MHz（|a| = 46.7），−180° 位于 29.1 MHz（|a| = 3.21，单位增益不稳定）](/q/grsim-09-27/solution-open-loop.zh.svg)

### 第 3 步 — 反馈结构的前向电压增益及由开环数据求 $R_x$

在串联-并联（series-shunt）反馈结构中（$R_F=1\ \mathrm{M\Omega}$ 接于 $v_o$ 与 $M_1$ 栅极之间，$R_x$ 接于 $M_1$ 栅极与地之间，输入 $v_i$ 加于 $M_2$ 栅极）：
- 反馈网络在输出端的负载效应（输入端口开路）为 $R_F+R_x=1\ \mathrm{M\Omega}+R_x$。由于 $R_x\ll1\ \mathrm{M\Omega}$，该负载基本等于开环仿真中已接入的 $1\ \mathrm{M\Omega}$ 电阻。
- 反馈网络在输入端的负载效应（输出端口短路）是将 $R_x\parallel1\ \mathrm{M\Omega}$ 串联在 $M_1$ 栅极回路中。在直流下（以及忽略 $M_1$ 栅电容的理想开环估计中），MOSFET 栅极电流为零，不产生衰减。

因此，根据开环数据，该反馈结构的**前向电压增益**近似等于 $1\ \mathrm{M\Omega}$ 负载下的仿真开环增益 $a(j\omega)$，其直流值为 $a_0=2.55\times10^4$（$88.1\ \mathrm{dB}$），频率响应见第 2 步。

在穿越频率 $f_c$ 处，开环相位须为 $-180^\circ+\phi_M$，且 $|a(f_c)|\beta=1$：

$$
\beta=\frac{1}{|a(f_c)|},\qquad R_x=\frac{\beta}{1-\beta}\,(1\ \mathrm{M\Omega}),\qquad \frac{v_o}{v_i}\Big|_{\text{dc}}\approx\frac{1}{\beta}.
$$

| $\phi_M$ | $f_c$ | $\lvert a(f_c)\rvert=1/\beta$ | $R_x$ |
|---|---|---|---|
| 80° | 1.49 MHz | 265 | 3.79 kΩ |
| 60° | 4.36 MHz | 83.6 | 12.1 kΩ |
| 45° | 6.84 MHz | 46.7 | 21.9 kΩ |
| 20° | 13.2 MHz | 15.6 | 68.6 kΩ |

例如 $60^\circ$ 时，$4.36\ \mathrm{MHz}$ 处相位为 $-120^\circ$，$|a|=83.6$；于是 $\beta=0.0120$，$R_x=0.0120/(1-0.0120)\times1\ \mathrm{M\Omega}=12.1\ \mathrm{k\Omega}$。

### 第 4 步 — 用这些 $R_x$ 闭环：遗漏的输入极点

用这些阻值仿真反馈电路（此时 $1\ \mathrm{M\Omega}$ 电阻作为反馈电阻 $R_F$），并在 $M_1$ 栅极用 Tian 双注入法（电压注入与电流注入）测量实际环路增益，得到：

| 目标 $\phi_M$ | 实际 $\phi_M$ | 峰值 | 过冲（100 mV 阶跃） |
|---|---|---|---|
| 80° | 79.7° | 无 | 0 % |
| 60° | 54.5° | 0.7 dB | 13.8 % |
| 45° | 24.7° | 8.1 dB | 45.6 % |
| 20° | −37.0° | — | 振荡（输出摆幅约 3.4–4 V） |

实际相位裕度偏小，且 $R_x$ 越大越严重。开环仿真中 $M_1$ 的栅极由理想源驱动，而在反馈电路中栅极由 $R_x\parallel1\ \mathrm{M\Omega}$ 驱动。$M_1$ 的栅电容（$C_{gs1}=\tfrac23WL_{\text{eff}}C_{ox}+WC_{\text{ov}}=0.40\ \mathrm{pF}$ 加上 $C_{gd1}=35\ \mathrm{fF}$，低频时受公共源极节点 $s$ 跟随效应部分减小，在 $5\text{–}10\ \mathrm{MHz}$ 频段等效输入电容约 $C_{\text{in}}\approx0.3\text{–}0.4\ \mathrm{pF}$）在反馈/前向环路中形成一个位于 $1/[2\pi(R_x\parallel1\ \mathrm{M\Omega})C_{\text{in}}]$ 的高频极点。$R_x=21.9\ \mathrm{k\Omega}$ 时该极点约为 $19\text{–}22\ \mathrm{MHz}$，在 $7.3\ \mathrm{MHz}$ 穿越频率处损失约 $20^\circ$ 相位，正好解释从 $45^\circ$ 降到 $24.7^\circ$ 的现象。$R_x=68.6\ \mathrm{k\Omega}$ 时该极点降至约 $5\text{–}6\ \mathrm{MHz}$，低于穿越频率，环路变得不稳定。

### 第 5 步 — 由真实环路增益求 $R_x$

计入这一输入负载效应（扫描 $R_x$ 并在 $M_1$ 栅极用双注入法测量真实环路增益），得到真正能实现所需相位裕度的阻值：

| 目标 $\phi_M$ | $R_x$ | 实际 $\phi_M$ | 闭环直流增益 | 穿越频率 $f_c$ | $-3\ \mathrm{dB}$ 带宽 | 峰值 | 过冲 |
|---|---|---|---|---|---|---|---|
| 80° | 3.69 kΩ | 80.0° | 269（48.6 dB） | 1.46 MHz | 1.83 MHz | 无 | 0 % |
| 60° | 10.3 kΩ | 60.1° | 97.7（39.8 dB） | 3.91 MHz | 7.06 MHz | 0.07 dB | 8.1 % |
| 45° | 15.1 kΩ | 45.1° | 67.0（36.5 dB） | 5.50 MHz | 9.63 MHz | 2.5 dB | 23.5 % |
| 20° | 23.6 kΩ | 20.0° | 43.3（32.7 dB） | 7.63 MHz | 11.7 MHz | 10.0 dB | 50.9 % |

每次瞬态仿真均按精确的闭环直流增益 $A_{\text{cl}}$ 取输入阶跃 $100\ \mathrm{mV}/A_{\text{cl}}$，使四种情况的输出稳态变化都严格为 $100\ \mathrm{mV}$。

![四种相位裕度下闭环增益幅值（dB）随频率的变化：80° 时平坦于 48.6 dB 无峰值，之后增益逐步降低，6–8 MHz 附近的峰值逐渐增大，20° 时达 10.0 dB](/q/grsim-09-27/solution-closed-loop.zh.svg)

![对 100 mV 输出阶跃的闭环瞬态响应：80° 时平滑稳定无过冲（0%），60° 时过冲 8.1%，45° 时 23.5%，20° 时 50.9% 并伴随长时间振铃](/q/grsim-09-27/solution-step.zh.svg)

### 第 6 步 — 讨论

- **增益与带宽。** $R_x$ 越大，反馈越强（$\beta$ 越大），闭环直流增益下降（$\approx1/\beta$），$-3\ \mathrm{dB}$ 带宽上升：从增益 $269$ 时的 $1.83\ \mathrm{MHz}$ 提高到增益 $43.3$ 时的 $11.7\ \mathrm{MHz}$。穿越频率向非主极点靠近，这正是侵蚀相位裕度的原因。
- **峰值和过冲随相位裕度变化**，与二阶系统理论高度一致：$80^\circ$ 时为 $0$（过阻尼，$\zeta\approx1.2$），$60^\circ$ 时很小（过冲 $8.1\%$，峰值仅 $0.07\ \mathrm{dB}$），$45^\circ$ 时为 $2.5\ \mathrm{dB}$ 和 $23.5\%$，$20^\circ$ 时为 $10.0\ \mathrm{dB}$ 和 $50.9\%$ 并伴随长时间振铃。这些结果与标准双极点理论预测（$60^\circ$、$45^\circ$、$20^\circ$ 时过冲分别约 $9\%$、$23\%$、$57\%$）吻合良好。
- **反馈网络是环路的一部分。** 在反馈节点由理想源驱动的开环仿真中求得的 $R_x$ 会高估可实现的相位裕度，因为反馈电阻 $R_x\parallel1\ \mathrm{M\Omega}$ 与 $M_1$ 的输入电容增加了一个高频极点。采用 $1\ \mathrm{M\Omega}$ 反馈电阻时，仅 $0.3\text{–}0.4\ \mathrm{pF}$ 的输入电容在几兆赫兹处就已起显著作用，仅凭开环数据设计的 $20^\circ$ 电路会直接振荡。因此，环路增益必须在反馈网络就位的情况下，在 $M_1$ 栅极用双注入法测量。
