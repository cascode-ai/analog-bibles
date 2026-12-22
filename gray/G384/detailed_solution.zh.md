# 详细步骤 - G384

[图 1] 中的放大器完全对称（$M_3$、$M_4$ 栅极接恒定直流偏置 $V_{\mathrm{BIAS}}$，$M_5$ 栅极接恒定直流偏置且无共模反馈），因此可将其分解为差模（DM）与共模（CM）半边电路。在各自半边电路中，利用低频电压增益求出 $C_{gs}$ 与 $C_{gd}$ 两端电压（密勒效应），得到低频半边输入电容 $C_{idh}$ 与 $C_{ich}$，再将其换算为 $Z_{id}$ 与 $Z_{ic}$，最后求出 T 形与 π 形网络的元件值。

### 第 1 步 — 小信号参数与低频电压增益

所有晶体管均工作在有源区（平方律模型，忽略体效应），有 $g_m = 2|I_D|/|V_{ov}|$ 与 $r_o = |V_A|/|I_D|$。代入 $I_{D1} = I_{D2} = |I_{D3}| = |I_{D4}| = 50\ \mu\text{A}$、$I_{D5} = 100\ \mu\text{A}$、$|V_{ov}| = 0.1\ \text{V}$、$V_{An} = 10\ \text{V}$ 与 $|V_{Ap}| = 20\ \text{V}$：

$$
g_{m1} = \frac{2I_{D1}}{|V_{ov}|} = \frac{2(50\ \mu\text{A})}{0.1\ \text{V}} = 1\ \text{mA/V},
$$

$$
r_{o1} = \frac{V_{An}}{I_{D1}} = 200\ \text{k}\Omega, \qquad r_{o3} = \frac{|V_{Ap}|}{|I_{D3}|} = 400\ \text{k}\Omega, \qquad r_{o5} = \frac{V_{An}}{I_{D5}} = 100\ \text{k}\Omega.
$$

由于 $M_3$、$M_4$ 的栅极接恒定直流电压 $V_{\mathrm{BIAS}}$（交流地），它们在差模和共模半边电路中均等效为接交流地的负载电阻 $r_{o3} = 400\ \text{k}\Omega$。

- **差模半边电路：** 由奇模对称性（$v_{i1} = -v_{i2} = v_{id}/2$），$M_1$ 与 $M_2$ 的公共源极为交流地（$v_s = 0$）。低频差模半边电路增益为

$$
a_{dm} = \frac{v_{o1}}{v_{i1}} = -g_{m1}(r_{o1} \parallel r_{o3}) = -(1\ \text{mA/V})(200\ \text{k}\Omega \parallel 400\ \text{k}\Omega) = -\frac{400}{3} \approx -133.3.
$$

- **共模半边电路（计入 $r_{o1}$ 的精确分析）：** 由偶模对称性（$v_{i1} = v_{i2} = v_{ic}$），$M_1$ 与 $M_2$ 向 $r_{o5}$ 注入相等的电流，故尾电流源电阻在每个半边电路中拆分为 $r_{o5h} = 2r_{o5} = 200\ \text{k}\Omega$（$M_5$ 栅极为交流地）。低频下栅极电流为零，$M_1$ 的漏极电流等于源极电流：

$$
i_{d1} = -\frac{v_{oc}}{r_{o3}} = \frac{v_s}{r_{o5h}} \implies v_{oc} = -\frac{r_{o3}}{r_{o5h}} v_s = -2v_s.
$$

由小信号漏极电流关系 $i_{d1} = g_{m1}(v_{ic} - v_s) + (v_{oc} - v_s)/r_{o1} = v_s/r_{o5h}$，代入 $v_{oc} = -2v_s$ 得

$$
g_{m1}v_{ic} = v_s\left(g_{m1} + \frac{1}{r_{o5h}} + \frac{1 + r_{o3}/r_{o5h}}{r_{o1}}\right) = v_s\left(g_{m1} + \frac{1}{r_{o5h}} + \frac{3}{r_{o1}}\right),
$$

由此解得

$$
\frac{v_s}{v_{ic}} = \frac{1\ \text{mS}}{1\ \text{mS} + 5\ \mu\text{S} + 15\ \mu\text{S}} = \frac{50}{51} \approx 0.9804, \qquad a_{cm} = \frac{v_{oc}}{v_{ic}} = -2\frac{v_s}{v_{ic}} = -\frac{100}{51} \approx -1.961.
$$

- **教材常用共模近似：** 在源极跟随增益中忽略 $r_{o1}$，得 $v_s/v_{ic} \approx g_{m1}r_{o5h}/(1 + g_{m1}r_{o5h}) = 200/201 \approx 0.9950$；从 $M_1$ 漏极向下看的源极负反馈输出电阻为 $R_{o(\mathrm{down})} = r_{o1} + r_{o5h} + g_{m1}r_{o1}r_{o5h} = 40.4\ \text{M}\Omega$，故 $R_{o(\mathrm{down})} \parallel r_{o3} = 396.1\ \text{k}\Omega$，再取 $G_{m,\mathrm{cm}} \approx 1/r_{o5h}$，得 $a_{cm} \approx -(R_{o(\mathrm{down})} \parallel r_{o3})/r_{o5h} = -(396.1\ \text{k}\Omega)/(200\ \text{k}\Omega) \approx -1.980$。

### 第 2 步 — 半边电路输入电容

在任一半边电路中，栅极电流为 $i_g = sC_{gs}(v_g - v_s) + sC_{gd}(v_g - v_d)$。用直流电压增益 $v_s/v_g$ 与 $v_d/v_g$ 代入，即可得到精确的 $s \to 0$ 低频等效输入电容。

差模时（$v_s = 0$，$v_d = a_{dm}v_g$）：

$$
C_{idh} = C_{gs} + C_{gd}(1 - a_{dm}) = 180\ \text{fF} + (20\ \text{fF})\left(1 + \frac{400}{3}\right) = \frac{8600}{3}\ \text{fF} \approx 2867\ \text{fF} \approx 2.87\ \text{pF}.
$$

共模时，源极跟随栅极变化（对 $C_{gs}$ 产生自举效应），漏极则与栅极反向变化。代入精确共模增益（$1 - v_s/v_{ic} = 1/51$，$1 - a_{cm} = 151/51$）：

$$
C_{ich} = C_{gs}\left(1 - \frac{v_s}{v_{ic}}\right) + C_{gd}(1 - a_{cm}) = (180\ \text{fF})\left(\frac{1}{51}\right) + (20\ \text{fF})\left(\frac{151}{51}\right) = 3.53\ \text{fF} + 59.22\ \text{fF} = \frac{3200}{51}\ \text{fF} \approx 62.7\ \text{fF}.
$$

采用教材常用共模近似（$v_s/v_{ic} \approx 200/201$，$a_{cm} \approx -1.980$）时：

$$
C_{ich} \approx \frac{C_{gs}}{1 + g_{m1}r_{o5h}} + C_{gd}(1 - a_{cm}) = \frac{180\ \text{fF}}{201} + (20\ \text{fF})(2.980) = 0.90\ \text{fF} + 59.61\ \text{fF} = 60.5\ \text{fF}.
$$

保留 $r_{o1}$ 使 $C_{gs}$ 项由 $0.90\ \text{fF}$ 增至 $3.53\ \text{fF}$（因为 $v_{oc} - v_s = -3v_s$ 使流过 $r_{o1}$ 的电流增大到 3 倍），但 $C_{ich}$ 仍主要由 $C_{gd}$ 的密勒项（约 $59\text{–}60\ \text{fF}$）决定。

### 第 3 步 — 差模与共模输入阻抗（$Z_{id}$ 与 $Z_{ic}$）

- **差模激励**（$v_{i1} = -v_{i2} = v_{id}/2$，$i_{i1} = -i_{i2} = i_{id}$）：

$$
i_{id} = i_{i1} = sC_{idh}\frac{v_{id}}{2} \implies Z_{id} = \frac{v_{id}}{i_{id}} = \frac{2}{sC_{idh}} = \frac{1}{s(C_{idh}/2)},
$$

故 $Z_{id}$ 对应电容 $C_{id} = C_{idh}/2 = 4300/3\ \text{fF} \approx 1433\ \text{fF} \approx 1.43\ \text{pF}$。

- **共模激励**（$v_{i1} = v_{i2} = v_{ic}$，$i_{i1} = i_{i2} = i_{ic}$）：

$$
i_{ic} = i_{i1} = sC_{ich}v_{ic} \implies Z_{ic} = \frac{v_{ic}}{i_{ic}} = \frac{1}{sC_{ich}},
$$

故 $Z_{ic}$ 对应电容 $C_{ic} = C_{ich} = 62.7\ \text{fF}$（精确值；教材近似为 $60.5\ \text{fF}$）。

### 第 4 步 — T 形网络元件（[图 2]）

每个串联元件的阻抗为

$$
Z_{\mathrm{T,ser}} = \frac{Z_{id}}{2} = \frac{1}{sC_{idh}},
$$

对应电容 $C_{\mathrm{T,ser}} = C_{idh} = 2.87\ \text{pF}$（$2867\ \text{fF}$）。

接地并联元件的阻抗为

$$
Z_{\mathrm{T,sh}} = \frac{Z_{ic}}{2} - \frac{Z_{id}}{4} = \frac{1}{2sC_{ich}} - \frac{1}{2sC_{idh}} = \frac{1}{sC_{\mathrm{T,sh}}},
$$

故其电容 $C_{\mathrm{T,sh}}$ 满足

$$
\frac{1}{C_{\mathrm{T,sh}}} = \frac{1}{2C_{ich}} - \frac{1}{2C_{idh}}.
$$

- 精确值（$2C_{ich} = 125.5\ \text{fF}$，$2C_{idh} = 5733\ \text{fF}$）：$C_{\mathrm{T,sh}} = 128.3\ \text{fF} \approx 128\ \text{fF}$。
- 教材近似值（$2C_{ich} = 121.0\ \text{fF}$）：$C_{\mathrm{T,sh}} = 123.6\ \text{fF} \approx 124\ \text{fF}$。

### 第 5 步 — π 形网络元件（[图 3]）

每个接地并联元件均为 $Z_{ic} = 1/(sC_{ich})$，即电容 $C_{\pi,\mathrm{sh}} = C_{ich} = 62.7\ \text{fF}$（精确值；近似值为 $60.5\ \text{fF}$）。

桥接元件 $Z_{\pi,\mathrm{br}} = Z_{id} \parallel (-2Z_{ic})$ 的导纳为

$$
Y_{\pi,\mathrm{br}} = \frac{1}{Z_{id}} - \frac{1}{2Z_{ic}} = s\frac{C_{idh}}{2} - s\frac{C_{ich}}{2} = s\frac{C_{idh} - C_{ich}}{2},
$$

因此它是一个电容，数值为

$$
C_{\pi,\mathrm{br}} = \frac{C_{idh} - C_{ich}}{2} = 1433.3\ \text{fF} - 31.4\ \text{fF} = 1402.0\ \text{fF} \approx 1.40\ \text{pF}
$$

（取 $C_{ich} = 60.5\ \text{fF}$ 时为 $1433.3\ \text{fF} - 30.3\ \text{fF} = 1403.1\ \text{fF} \approx 1.40\ \text{pF}$）。

| 元件 | 精确值（共模计入 $r_{o1}$） | 教材共模近似 |
|---|---|---|
| T 形串联，$Z_{id}/2$（每个） | $2.87\ \text{pF}$ | $2.87\ \text{pF}$ |
| T 形并联，$Z_{ic}/2 - Z_{id}/4$ | $128\ \text{fF}$ | $124\ \text{fF}$ |
| π 形并联，$Z_{ic}$（每个） | $62.7\ \text{fF}$ | $60.5\ \text{fF}$ |
| π 形桥接，$Z_{id} \parallel (-2Z_{ic})$ | $1.40\ \text{pF}$ | $1.40\ \text{pF}$ |

合理性检验：由于差模强密勒倍增与共模源极跟随自举，使 $C_{idh}$ 达到 $C_{ich}$ 的 45 倍以上；因此 T 形并联电容略大于 $2C_{ich}$（保证共模下 $2C_{idh}$ 与 $C_{\mathrm{T,sh}}$ 串联总电容等于 $2C_{ich}$），而 π 形桥接电容略小于 $C_{idh}/2$（保证差模下 $2C_{\pi,\mathrm{br}} + C_{\pi,\mathrm{sh}} = C_{idh}$）。
