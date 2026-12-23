# 详细步骤 - G382

利用电路的对称性，采用差模（DM）和共模（CM）半边电路进行分析。在每个半边电路中，栅极电流由 $C_{gs}$ 和 $C_{gd}$ 乘以其两端电压决定，而两端电压由低频电压增益给出（密勒效应）。由此求得两种模式的输入电容；再按 $Z_{id}$ 和 $Z_{ic}$ 的定义，将 T 形和 π 形网络中的各阻抗表达式换算为电容，即得全部元件值。

### 第 1 步 — 小信号参数与半边电路的低频增益

所有晶体管均工作在有源区，$|V_{ov}| = 0.2\ \mathrm{V}$，$I_{D1} = I_{D2} = |I_{D3}| = |I_{D4}| = 100\ \mu\mathrm{A}$，$I_{D5} = 200\ \mu\mathrm{A}$。按平方律跨导公式 $g_m = 2|I_D|/|V_{ov}|$ 与输出电阻 $r_o = |V_A|/|I_D|$（忽略体效应）：

$$
g_{m1} = \frac{2I_{D1}}{|V_{ov}|} = \frac{2(100\ \mu\mathrm{A})}{0.2\ \mathrm{V}} = 1\ \mathrm{mA/V},\qquad
r_{o1} = \frac{V_{An}}{I_{D1}} = \frac{10\ \mathrm{V}}{100\ \mu\mathrm{A}} = 100\ \mathrm{k\Omega},
$$

$$
r_{o3} = \frac{|V_{Ap}|}{|I_{D3}|} = \frac{20\ \mathrm{V}}{100\ \mu\mathrm{A}} = 200\ \mathrm{k\Omega},\qquad
r_{o5} = \frac{V_{An}}{I_{D5}} = \frac{10\ \mathrm{V}}{200\ \mu\mathrm{A}} = 50\ \mathrm{k\Omega}.
$$

由于 $V_{\text{BIAS}}$ 和 $V_{cmc}$ 均为恒定直流偏置，$M_3$、$M_4$ 和 $M_5$ 的栅极均为交流地。在共模半边电路中，尾电流管拆分为两个并联的半管，每个半边电路看到的尾电阻为 $r_{o5h} = 2r_{o5} = 100\ \mathrm{k\Omega}$。

- **差模半边电路**：$M_1$–$M_2$ 的公共源极节点为交流地（$v_s = 0$），漏极负载为 $r_{o3}$，栅极到漏极的电压增益为

$$
a_{dm} = -g_{m1}(r_{o1}\parallel r_{o3}) = -(1\ \mathrm{mA/V})\left(100\ \mathrm{k\Omega}\parallel 200\ \mathrm{k\Omega}\right) = -\frac{200}{3} \approx -66.7 .
$$

- **共模半边电路**：栅极接 $v_{ic}$，源极经 $r_{o5h}$ 接交流地，漏极负载为 $r_{o3}$。低频时栅极电流为零，漏极电流与源极电流相等，故 $v_s/r_{o5h} = -v_{oc}/r_{o3}$，得 $v_{oc} = -(r_{o3}/r_{o5h})v_s = -2v_s$（即 $v_s = -v_{oc}/2$）。在源极列 KCL：

$$
\frac{v_s}{r_{o5h}} = g_{m1}(v_{ic} - v_s) + \frac{v_{oc} - v_s}{r_{o1}} = g_{m1}(v_{ic} - v_s) - \frac{3v_s}{r_{o1}},
$$

两边同乘 $r_{o5h} = 100\ \mathrm{k\Omega}$（代入 $g_{m1}r_{o5h} = 100$、$r_{o5h}/r_{o1} = 1$）得 $v_s = 100(v_{ic} - v_s) - 3v_s$，即 $104v_s = 100v_{ic}$，由此得到

$$
\frac{v_s}{v_{ic}} = \frac{25}{26} \approx 0.962,\qquad a_{cm} = \frac{v_{oc}}{v_{ic}} = -\frac{25}{13} \approx -1.92 .
$$

（若在共模半边电路中忽略 $r_{o1}$，则 $v_s/v_{ic} = g_{m1}r_{o5h}/(1 + g_{m1}r_{o5h}) = 100/101 \approx 0.990$，$a_{cm} = -200/101 \approx -1.98$。）

### 第 2 步 — 每个半边电路的输入电容

$M_1$ 的栅极电流为 $i_g = sC_{gs}(v_g - v_s) + sC_{gd}(v_g - v_d)$。差模时 $v_s = 0$，$v_d = a_{dm}v_g$：

$$
C_{idh} = C_{gs} + C_{gd}(1 - a_{dm}) = 180\ \mathrm{fF} + (20\ \mathrm{fF})\left(1 + \frac{200}{3}\right) = \frac{4600}{3}\ \mathrm{fF} \approx 1533\ \mathrm{fF} = 1.53\ \mathrm{pF}.
$$

共模时源极紧跟栅极，使 $C_{gs}$ 被自举（bootstrapping），而漏极与栅极反向变化：

$$
C_{ich} = C_{gs}\left(1 - \frac{25}{26}\right) + C_{gd}\left(1 + \frac{25}{13}\right) = \frac{90}{13}\ \mathrm{fF} + \frac{760}{13}\ \mathrm{fF} = 6.92\ \mathrm{fF} + 58.46\ \mathrm{fF} = 65.4\ \mathrm{fF}.
$$

若在共模半边电路中忽略 $r_{o1}$，则 $C_{ich} = 180(1/101) + 20(301/101) = 1.78\ \mathrm{fF} + 59.60\ \mathrm{fF} = 61.4\ \mathrm{fF}$。

### 第 3 步 — $Z_{id}$ 与 $Z_{ic}$

差模时（$v_{i1} = v_{id}/2$，$v_{i2} = -v_{id}/2$），$i_{i1} = sC_{idh}v_{id}/2$，$i_{i2} = -i_{i1}$，故 $i_{id} = (i_{i1} - i_{i2})/2 = i_{i1}$，

$$
Z_{id} = \frac{v_{id}}{i_{id}} = \frac{2}{sC_{idh}},
$$

即电容 $C_{idh}/2 = 2300/3\ \mathrm{fF} \approx 767\ \mathrm{fF} = 0.767\ \mathrm{pF}$（$\approx 0.77\ \mathrm{pF}$）。共模时（$v_{i1} = v_{i2} = v_{ic}$），$i_{i1} = i_{i2} = sC_{ich}v_{ic}$，故 $i_{ic} = (i_{i1} + i_{i2})/2 = i_{i1}$，$Z_{ic} = 1/(sC_{ich})$，即 $65.4\ \mathrm{fF}$ 的电容（忽略 $r_{o1}$ 时为 $61.4\ \mathrm{fF}$）。

### 第 4 步 — T 形网络元件

在 [图 2] 中，每个串联元件的阻抗为 $Z_{id}/2 = 1/(sC_{idh})$，即 $C_{idh} = 1533\ \mathrm{fF} = 1.53\ \mathrm{pF}$ 的电容。中心并联支路元件的阻抗为

$$
\frac{Z_{ic}}{2} - \frac{Z_{id}}{4} = \frac{1}{s}\left(\frac{1}{2C_{ich}} - \frac{1}{2C_{idh}}\right),
$$

由于 $C_{idh} > C_{ich}$，它对应一个正电容：

$$
C_{T,\mathrm{shunt}} = \left(\frac{1}{2C_{ich}} - \frac{1}{2C_{idh}}\right)^{-1} = \left(\frac{1}{130.8\ \mathrm{fF}} - \frac{1}{3067\ \mathrm{fF}}\right)^{-1} = 136.6\ \mathrm{fF} \approx 137\ \mathrm{fF}
$$

（采用 $C_{ich} = 61.4\ \mathrm{fF}$ 时为 $127.9\ \mathrm{fF} \approx 128\ \mathrm{fF}$）。作为核验，共模时每端看到 $C_{idh}$ 与 $C_{T,\mathrm{shunt}}/2 = 68.3\ \mathrm{fF}$ 串联，等效电容为 $(1533 \times 68.3)/(1533 + 68.3) = 65.4\ \mathrm{fF} = C_{ich}$。

### 第 5 步 — π 形网络元件

在 [图 3] 中，每个并联元件的阻抗为 $Z_{ic} = 1/(sC_{ich})$，即 $65.4\ \mathrm{fF}$ 的电容（忽略 $r_{o1}$ 时为 $61.4\ \mathrm{fF}$）。跨接元件 $Z_{id}\parallel(-2Z_{ic})$ 的导纳为 $Y_b = 1/Z_{id} - 1/(2Z_{ic}) = s(C_{idh}/2 - C_{ich}/2)$，即电容

$$
C_{\pi,\mathrm{bridge}} = \frac{C_{idh}}{2} - \frac{C_{ich}}{2} = 766.7\ \mathrm{fF} - 32.7\ \mathrm{fF} = 734\ \mathrm{fF} = 0.734\ \mathrm{pF}
$$

（采用 $C_{ich} = 61.4\ \mathrm{fF}$ 时为 $736\ \mathrm{fF}$）。作为核验，差模时每端看到的输入电容为 $C_{\pi,\mathrm{shunt}} + 2C_{\pi,\mathrm{bridge}} = 65.4 + 2(734.0) = 1533\ \mathrm{fF} = C_{idh}$。

| 元件 | 精确值（保留 $r_{o1}$） | 共模忽略 $r_{o1}$ 时（$C_{ich}\approx 61.4\ \mathrm{fF}$） |
|---|---|---|
| T 形串联，$Z_{id}/2$ | 各 $1.53\ \mathrm{pF}$ | 各 $1.53\ \mathrm{pF}$ |
| T 形并联，$Z_{ic}/2 - Z_{id}/4$ | $137\ \mathrm{fF}$ | $128\ \mathrm{fF}$ |
| π 形并联，$Z_{ic}$ | 各 $65.4\ \mathrm{fF}$ | 各 $61.4\ \mathrm{fF}$ |
| π 形跨接，$Z_{id}\parallel(-2Z_{ic})$ | $734\ \mathrm{fF}$ | $736\ \mathrm{fF}$ |

差模输入电容很大，是因为密勒效应把 $C_{gd}$ 放大了 $1 + 66.7$ 倍；而共模时尾电流的负反馈使增益很小，并通过源极自举几乎抵消了 $C_{gs}$。
