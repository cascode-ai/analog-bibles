# 详细步骤 - A214

负向压摆时，n 沟道源极跟随器无法把源极往下拉：它会进入截止区，只剩电流沉和负载电阻与 $C_L$ 相连。下面先验证 M1 的截止条件，再在 $v_{OUT} = 0\ \mathrm{V}$ 处对输出节点列 KCL。

### 第 1 步 — 大的负阶跃使 M1 截止

为得到最快下降速率，令 $v_{IN}$ 阶跃至其下限 $-2.5\ \mathrm{V}$；由于负载电容 $C_L = 50\ \mathrm{pF}$ 阻止 $v_{OUT}$ 突变，该瞬间输出仍保持 $v_{OUT} = 0\ \mathrm{V}$。此时 M1 漏极在 $+2.5\ \mathrm{V}$（$V_{DS1} = +2.5\ \mathrm{V} > 0$），其栅源电压为

$$
V_{GS1} = v_{IN} - v_{OUT} = -2.5\ \mathrm{V} < 0 < V_T,
$$

其中增强型 n 沟道 MOSFET 的阈值电压 $V_T > 0$。因此 M1 截止，漏极电流为零（$i_{D1} = 0$）。实际上，任何满足 $v_{IN} < v_{OUT} + V_T$ 的输入阶跃都会使 M1 截止：在漏极固定于 $+2.5\ \mathrm{V} > v_{OUT}$ 的条件下，n 沟道源极跟随器只能向负载输出电流（$i_{D1} \ge 0$），不能吸收电流。

### 第 2 步 — 放电电流与压摆率

在输出节点 $v_{OUT}$ 列 KCL：M1 提供电流 $i_{D1} = 0$，理想电流沉从节点向 $-2.5\ \mathrm{V}$ 抽走 $I_Q = 200\ \mu\mathrm{A}$，负载电阻 $R_L = 10\ \mathrm{k\Omega}$ 上从输出节点流向地的电流为 $i_{R_L} = v_{OUT}/R_L$：

$$
C_L\frac{dv_{OUT}}{dt} = i_{D1} - I_Q - \frac{v_{OUT}}{R_L} = 0 - 200\ \mu\mathrm{A} - \frac{0\ \mathrm{V}}{10\ \mathrm{k\Omega}} = -200\ \mu\mathrm{A}.
$$

在 $v_{OUT} = 0\ \mathrm{V}$ 时电阻电流为零，因此仅由 $200\ \mu\mathrm{A}$ 电流沉对 $C_L$ 放电：

$$
SR^- = \left.\frac{dv_{OUT}}{dt}\right|_{v_{OUT}=0} = -\frac{I_Q}{C_L} = -\frac{200\ \mu\mathrm{A}}{50\ \mathrm{pF}} = -4\times10^{6}\ \mathrm{V/s} = -4\ \mathrm{V/\mu s}.
$$

由于下降速率受限于固定的 $200\ \mu\mathrm{A}$ 偏置电流沉而非 M1 强大的输出驱动电流，$|SR^-|$ 远小于正向压摆率（按同题 (c) 小问的工艺参数 $K'_N = 110\ \mu\mathrm{A/V^2}$、$V_T = 0.7\ \mathrm{V}$ 算得正向压摆率约 $352\ \mathrm{V/\mu s}$，$|SR^-|$ 仅为其约 $1/88$）。同时可以看到，在器件寄生电容远小于 $C_L = 50\ \mathrm{pF}$ 的假设下，该结果与 M1 的 $W/L$、$V_T$ 和 $K'_N$ 均无关。当 $v_{OUT} < 0\ \mathrm{V}$ 后，电阻电流反向，以幅值 $|v_{OUT}|/R_L = -v_{OUT}/R_L$ 从地流入输出节点，与 $I_Q$ 抵消并使下降进一步变慢，直至 $v_{OUT}$ 趋近于 $-I_Q R_L = -2.0\ \mathrm{V}$。
