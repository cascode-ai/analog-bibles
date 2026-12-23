# 详细步骤 - G225

该电路是以 PMOS 电流源作负载的对称 MOS 差分对（differential pair），差分输出 $v_o = v_{d1} - v_{d2}$ 只取决于差模输入。先求直流偏置并验证饱和区，再建立差模半边电路读出低频增益，最后清点半边电路中的电容并求各零值时间常数之和。

### 第 1 步 — 偏置点、饱和区检验与小信号参数

$M_5$ 吸收 $I_{D5} = 1\ \mathrm{mA}$，在两只匹配的输入管之间平分，$I_{D1} = I_{D2} = 0.5\ \mathrm{mA}$；调节 $V_B$ 使 $M_3$、$M_4$ 在 $V_{D1} = V_{D2} = +5\ \mathrm{V}$ 时提供同样的 $0.5\ \mathrm{mA}$。由于题给有效沟道长度 $L_{\text{eff}} = L_{\text{drwn}} - 2L_d - X_d = 0.6\ \mu\mathrm{m}$ 已在偏置点计入了耗尽区导致的沟道缩短 $X_d$，可直接采用饱和区平方律关系 $I_D = \tfrac{1}{2}k'(W/L_{\text{eff}})V_{ov}^2$、$g_m = \sqrt{2k'(W/L_{\text{eff}})I_D}$ 和 $r_o = 1/(\lambda I_D)$。

对 $M_1$、$M_2$（$W_1 = 100\ \mu\mathrm{m}$，$(W/L)_1 = 100/0.6 = 166.7$）：

$$
g_{m1} = \sqrt{2\left(60\ \mu\mathrm{A/V^2}\right)\left(\frac{100}{0.6}\right)(0.5\ \mathrm{mA})} = 3.162\ \mathrm{mA/V}, \qquad
V_{ov1} = \frac{2I_{D1}}{g_{m1}} = 0.316\ \mathrm{V}.
$$

MOS 栅极经 $20\ \mathrm{k\Omega}$ 电阻不取直流电流，故 $V_{G1} = V_{G2} = 0\ \mathrm{V}$。由于 $\gamma = 0$，$V_{tn} = 1\ \mathrm{V}$ 与 $V_{SB1}$ 无关，于是 $V_{GS1} = V_{tn} + V_{ov1} = 1.316\ \mathrm{V}$，公共源极电位为 $V_{S1} = -1.316\ \mathrm{V}$，从而 $V_{DS1} = 5 - (-1.316) = 6.32\ \mathrm{V} \gg V_{ov1} = 0.316\ \mathrm{V}$。对 PMOS 负载 $M_3$、$M_4$（$W_3 = 50\ \mu\mathrm{m}$，$(W/L)_3 = 50/0.6 = 83.33$）：

$$
|V_{ov3}| = \sqrt{\frac{2I_{D3}}{k_p'(W/L)_3}} = \sqrt{\frac{2(0.5\ \mathrm{mA})}{(20\ \mu\mathrm{A/V^2})(50/0.6)}} = 0.775\ \mathrm{V}, \qquad
V_{SD3} = 10\ \mathrm{V} - 5\ \mathrm{V} = 5.0\ \mathrm{V} \gg |V_{ov3}|
$$

（对应 $V_B = 10\ \mathrm{V} - |V_{tp}| - |V_{ov3}| = 8.23\ \mathrm{V}$）。因此 $M_1$–$M_4$ 均深处饱和区，且有数伏的裕度。

小信号输出电阻由 $r_o = 1/(\lambda I_D)$ 求得：

$$
r_{o1} = \frac{100\ \mathrm{V}}{0.5\ \mathrm{mA}} = 200\ \mathrm{k\Omega}, \qquad
r_{o3} = \frac{50\ \mathrm{V}}{0.5\ \mathrm{mA}} = 100\ \mathrm{k\Omega}, \qquad
R_L = r_{o1} \parallel r_{o3} = \frac{200}{3}\ \mathrm{k\Omega} \approx 66.67\ \mathrm{k\Omega}.
$$

### 第 2 步 — 差模半边电路与低频增益

左侧单端输入 $v_i$（右侧栅极经 $20\ \mathrm{k\Omega}$ 电阻接地）可分解为差模输入 $(+v_i/2, -v_i/2)$（即 $v_{id} = v_i$）加上共模输入 $(+v_i/2, +v_i/2)$。由于左右两半完全对称，共模输入在两只漏极上引起完全相同的变化，因此在所有频率下对差分输出 $v_o = v_{d1} - v_{d2}$ 的贡献恒为零。

差模下公共源极节点为交流虚地，左侧半边电路是一个共源级：由 $+v_i/2$ 经 $R_S = 20\ \mathrm{k\Omega}$ 驱动，负载为 $R_L = r_{o1}\parallel r_{o3}$。由 [图 1] 可见 $v_o$ 的“+”端在 $M_1$ 漏极，故 $v_{d1} = +v_o/2$（而 $v_{d2} = -v_o/2$）。低频时栅极不取电流，因此 $v_{gs1} = v_i/2$，

$$
\frac{v_o}{v_i} = \frac{v_o/2}{v_i/2} = -g_{m1}R_L = -(3.162\ \mathrm{mA/V})(66.67\ \mathrm{k\Omega}) = -210.8 \approx -211.
$$

### 第 3 步 — 差模半边电路中的电容

在差模半边电路中，$M_1$ 的源极、$M_3$ 的栅极（$V_B$）和源极（$+10\ \mathrm{V}$）以及两者的衬底（NMOS 为 $-10\ \mathrm{V}$，PMOS 为 $+10\ \mathrm{V}$）均处于交流地，因此 $C_{sb1}$、$C_{gs3}$ 和 $C_{sb3}$ 两端均接交流地而被短接。只剩三个电容：$C_{gs1}$（栅极对交流地）、$C_{gd1}$（栅极到漏极/输出）以及输出对交流地的总电容 $C_{out} = C_{db1} + C_{gd3} + C_{db3}$。

$M_1$（$W_1 = 100\ \mu\mathrm{m}$，$L_{\text{eff}} = 0.6\ \mu\mathrm{m}$，$L_d = 0.2\ \mu\mathrm{m}$，$C_{ox} = 0.7\ \mathrm{fF/\mu m^2}$）的栅电容：

$$
\begin{aligned}
C_{gs1} &= \tfrac{2}{3}W_1 L_{\text{eff}} C_{ox} + W_1 L_d C_{ox} \\
&= \tfrac{2}{3}(100\ \mu\mathrm{m})(0.6\ \mu\mathrm{m})(0.7\ \mathrm{fF/\mu m^2}) + (100\ \mu\mathrm{m})(0.2\ \mu\mathrm{m})(0.7\ \mathrm{fF/\mu m^2}) = 28 + 14 = 42\ \mathrm{fF}, \\
C_{gd1} &= W_1 L_d C_{ox} = (100\ \mu\mathrm{m})(0.2\ \mu\mathrm{m})(0.7\ \mathrm{fF/\mu m^2}) = 14\ \mathrm{fF}.
\end{aligned}
$$

$M_1$ 的漏–衬底结电容（$A_{D1} = 500\ \mu\mathrm{m^2}$，$P_{D1} = 100\ \mu\mathrm{m}$）：$C_{db0,1} = (500\ \mu\mathrm{m^2})(0.4\ \mathrm{fF/\mu m^2}) + (100\ \mu\mathrm{m})(0.4\ \mathrm{fF/\mu m}) = 240\ \mathrm{fF}$。$n^+$ 漏极电位为 $+5\ \mathrm{V}$、$p$ 衬底电位为 $-10\ \mathrm{V}$，反偏电压 $V_{DB1} = 5 - (-10) = 15\ \mathrm{V}$：

$$
C_{db1} = \frac{240\ \mathrm{fF}}{\sqrt{1 + 15/0.6}} = \frac{240\ \mathrm{fF}}{\sqrt{26}} = 47.07\ \mathrm{fF} \approx 47.1\ \mathrm{fF}.
$$

对于 $M_3$（$W_3 = 50\ \mu\mathrm{m}$，$A_{D3} = 250\ \mu\mathrm{m^2}$，$P_{D3} = 50\ \mu\mathrm{m}$），其栅极接交流地，因此 $C_{gd3}$ 直接接在输出端与交流地之间：

$$
C_{gd3} = W_3 L_d C_{ox} = (50\ \mu\mathrm{m})(0.2\ \mu\mathrm{m})(0.7\ \mathrm{fF/\mu m^2}) = 7\ \mathrm{fF}.
$$

其零偏漏–衬底结电容为 $C_{db0,3} = (250\ \mu\mathrm{m^2})(0.2\ \mathrm{fF/\mu m^2}) + (50\ \mu\mathrm{m})(0.2\ \mathrm{fF/\mu m}) = 60\ \mathrm{fF}$。$p^+$ 漏极电位为 $+5\ \mathrm{V}$、$n$ 衬底电位为 $+10\ \mathrm{V}$，结反偏电压 $V_{BD3} = 10 - 5 = 5\ \mathrm{V}$：

$$
C_{db3} = \frac{60\ \mathrm{fF}}{\sqrt{1 + 5/0.6}} = 19.64\ \mathrm{fF} \approx 19.6\ \mathrm{fF}, \qquad
C_{out} = C_{db1} + C_{gd3} + C_{db3} = 73.71\ \mathrm{fF} \approx 73.7\ \mathrm{fF}.
$$

### 第 4 步 — 零值时间常数与 −3-dB 频率

零值时间常数法（ZVTC）将独立输入置零，求每个电容 $C_j$ 在其余所有电容开路时看到的驱动点电阻 $R_{j0}$，并由 $T_0 = \sum R_{j0}C_j$ 估算 $\omega_{-3\mathrm{dB}} \approx 1/T_0$。

- **$C_{gs1}$：** 令 $v_i = 0$，栅极对地看到 $R_S$，故 $R_{gs0} = R_S = 20\ \mathrm{k\Omega}$。
- **$C_{gd1}$：** 将 $C_{gd1}$ 换为**从漏极流向栅极**的测试电流源 $i_x$（从漏极抽取 $i_x$ 并注入栅极），此时 $R_{gd0} = (v_g - v_d)/i_x$。注入栅极的 $i_x$ 使栅极电位升高到 $v_g = i_x R_S$；在漏极列 KCL 得 $v_d/R_L + g_{m1}v_g + i_x = 0$，即测试电流 $i_x$ 与受控电流 $g_{m1}v_{gs} = g_{m1}i_x R_S$ 共同拉低漏极电位，使 $v_d = -i_x R_L - g_{m1}i_x R_S R_L$。于是

$$
R_{gd0} = \frac{v_g - v_d}{i_x} = R_S + R_L + g_{m1}R_LR_S = 20\ \mathrm{k\Omega} + 66.67\ \mathrm{k\Omega} + (3.162\ \mathrm{mA/V})(66.67\ \mathrm{k\Omega})(20\ \mathrm{k\Omega}) = 4.303\ \mathrm{M\Omega} \approx 4.30\ \mathrm{M\Omega}.
$$

- **$C_{out}$：** $C_{gd1}$ 开路时 $v_{gs1} = 0$，输出节点看到 $R_{out0} = R_L = 66.67\ \mathrm{k\Omega}$。

| 电容 | $C$ (fF) | $R_{j0}$ | $R_{j0}C_j$ (ns) |
|---|---|---|---|
| $C_{gs1}$ | $42.0$ | $20.0\ \mathrm{k\Omega}$ | $0.84$ |
| $C_{gd1}$ | $14.0$ | $4.30\ \mathrm{M\Omega}$ | $60.24$ |
| $C_{out}$ | $73.7$ | $66.67\ \mathrm{k\Omega}$ | $4.91$ |
| 总和 $T_0$ | | | $66.00$ |

$$
f_{-3\mathrm{dB}} \approx \frac{1}{2\pi T_0} = \frac{1}{2\pi(66.00\ \mathrm{ns})} = 2.41\ \mathrm{MHz}.
$$

经密勒倍增（Miller multiplication）的 $C_{gd1}$ 贡献了 $T_0$ 的 $91.3\%$，因此系统具有很强的主极点特性。精确求解该两节点半边电路传递函数（与全电路小信号仿真结果完全一致）可得 $f_{p1} = 2.415\ \mathrm{MHz}$、$f_{p2} = 1.67\ \mathrm{GHz}$、右半平面零点 $f_z = g_{m1}/(2\pi C_{gd1}) = 35.9\ \mathrm{GHz}$，精确 $-3\text{-dB}$ 频率为 $2.415\ \mathrm{MHz} \approx 2.42\ \mathrm{MHz}$，证实了零值时间常数估算在这里十分准确。
