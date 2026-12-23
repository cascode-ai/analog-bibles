# 详细步骤 - grsim-03-10

从 5 V 输入出发，经过两个基射极压降先确认晶体管工作区并求出直流电流，同时计入 1 kΩ 电阻从 $Q_1$ 发射极分走的电流。然后从 $Q_2$ 的发射极往回建立小信号模型：每个发射极处看到的阻抗按 $\beta_0+1$ 倍折算到基极。最后与 ngspice 的工作点和 `.tf` 结果比较，分别考察包含与不包含模型中的 $r_b$ 和厄利效应时的差异。

### 第 1 步 — 直流偏置

假设两只晶体管均工作在正向有源区且 $V_{BE(\text{on})}=0.7\ \mathrm{V}$，则两个发射极节点分别比 5 V 直流输入低一个和两个基射极压降：

$$
V_{E1}=V_{B2}=5\ \mathrm{V}-0.7\ \mathrm{V}=4.3\ \mathrm{V},\qquad V_O=V_{E2}=4.3\ \mathrm{V}-0.7\ \mathrm{V}=3.6\ \mathrm{V}.
$$

由于两管集电极均接至 $V_{CC}=10\ \mathrm{V}$，可得 $V_{CE1}=10-4.3=5.7\ \mathrm{V}>0$（$V_{CB1}=5.0\ \mathrm{V}>0$）、$V_{CE2}=10-3.6=6.4\ \mathrm{V}>0$（$V_{CB2}=5.7\ \mathrm{V}>0$），确认 $Q_1$ 与 $Q_2$ 均处于正向有源区。

流过 50 Ω 负载电阻的电流为

$$
I_{50}=\frac{3.6\ \mathrm{V}}{50\ \Omega}=72.0\ \mathrm{mA}.
$$

1 kΩ 电阻跨接在 $V_{BE2}$ 两端，因此向输出节点注入 $0.7\ \mathrm{V}/1\ \mathrm{k\Omega}=0.7\ \mathrm{mA}$。在输出节点和 $Q_1$ 发射极列 KCL（取 $\beta_F=200$）：

$$
\begin{aligned}
I_{E2}&=72.0-0.7=71.3\ \mathrm{mA},&I_{C2}&=\tfrac{200}{201}I_{E2}=70.9\ \mathrm{mA},&I_{B2}&=\tfrac{I_{E2}}{201}=0.355\ \mathrm{mA},\\
I_{E1}&=I_{B2}+0.7\ \mathrm{mA}=1.055\ \mathrm{mA},&I_{C1}&=\tfrac{200}{201}I_{E1}=1.05\ \mathrm{mA}.&&
\end{aligned}
$$

若没有 1 kΩ 电阻，$I_{C1}$ 只有 $I_{C2}/\beta_F \approx 0.355\ \mathrm{mA}$；该电阻使 $Q_1$ 的偏置电流提高约三倍。

### 第 2 步 — 小信号参数

由 $g_m=I_C/V_T$、$r_\pi=\beta_0/g_m$，取 $V_T=26\ \mathrm{mV}$、$\beta_0=200$，并用未舍入的直流电流（$I_{C1}=1.0495\ \mathrm{mA}$、$I_{C2}=70.945\ \mathrm{mA}$）计算：

| | $I_C$ | $g_m$ | $r_\pi$ |
|---|---|---|---|
| $Q_1$ | 1.05 mA | 40.4 mA/V | 4.95 kΩ |
| $Q_2$ | 70.9 mA | 2.73 A/V | 73.3 Ω |

### 第 3 步 — 输入电阻与电压增益

忽略 $r_\mu$、$r_b$ 和 $r_o$ 时，$r_{\pi2}$ 与 1 kΩ 电阻均接在 $Q_1$ 发射极（节点 $e_1$）和输出节点 $v_o$ 之间，构成并联电阻

$$
R_p=r_{\pi2}\parallel 1\ \mathrm{k\Omega}=\frac{73.30\times 1000}{73.30+1000}=68.3\ \Omega.
$$

设流出 $Q_1$ 发射极的总小信号电流为 $i$，它流过 $R_p$ 产生 $v_{\pi2}=iR_p$，$Q_2$ 的受控源再向输出节点注入 $g_{m2}v_{\pi2}=g_{m2}R_p\,i$，因此流入 50 Ω 电阻的总电流为 $(1+g_{m2}R_p)\,i$。于是 $Q_1$ 发射极处的等效阻抗为

$$
Z_1=R_p+50\ \Omega\,(1+g_{m2}R_p)\approx 68.3\ \Omega+50\ \Omega\,(1+186.3)=9.44\ \mathrm{k\Omega},
$$

经 $Q_1$ 折算到输入端（保留未舍入中间值 $r_{\pi1}=4.955\ \mathrm{k\Omega}$、$Z_1=9.435\ \mathrm{k\Omega}$）：

$$
R_i=r_{\pi1}+(\beta_0+1)Z_1=4.955\ \mathrm{k\Omega}+201(9.435\ \mathrm{k\Omega})=1.90\ \mathrm{M\Omega}.
$$

$Q_1$ 的基极电流为 $v_i/R_i$，其发射极电流 $(\beta_0+1)v_i/R_i$ 流入 $Z_1$，其中在 50 Ω 负载上产生 $v_o$ 的等效电阻部分为 $50\ \Omega\,(1+g_{m2}R_p)=9.37\ \mathrm{k\Omega}$：

$$
\frac{v_o}{v_i}=\frac{201\times 50\ \Omega\,(1+g_{m2}R_p)}{R_i}=\frac{201(9.367\ \mathrm{k\Omega})}{1.901\ \mathrm{M\Omega}}=0.990.
$$

### 第 4 步 — 输出电阻（手算分析）

令 $v_i=0$（理想输入电压源），在输出节点 $v_o$ 施加测试电压 $v_x$。从节点 $e_1$ 往 $Q_1$ 发射极看进去的对地电阻为

$$
r_{e1}=\frac{r_{\pi1}}{\beta_0+1}=\frac{4.955\ \mathrm{k\Omega}}{201}=24.65\ \Omega\approx 24.7\ \Omega.
$$

由于 $R_p=r_{\pi2}\parallel 1\ \mathrm{k\Omega}$ 接在 $e_1$ 与 $v_o$ 之间，分压关系给出 $v_x-v_{e1}=v_x\frac{R_p}{r_{e1}+R_p}$。测试源注入 $R_1$ 与 $Q_2$ 发射极的总电流为 $(v_x-v_{e1})\left(\frac{1}{R_p}+g_{m2}\right)=v_x\frac{1+g_{m2}R_p}{r_{e1}+R_p}$。再与 50 Ω 负载并联，即得忽略 $r_\mu$、$r_b$、$r_o$ 时的精确小信号输出电阻：

$$
R_o=\frac{r_{\pi1}/(\beta_0+1)+R_p}{1+g_{m2}R_p}\Big\|\,50\ \Omega=\frac{24.65\ \Omega+68.29\ \Omega}{1+186.34}\Big\|\,50\ \Omega=0.496\ \Omega\parallel 50\ \Omega=0.491\ \Omega\approx 0.49\ \Omega.
$$

（若忽略 1 kΩ 分流支路，则 $R_p\to r_{\pi2}$、$1+g_{m2}R_p\to\beta_0+1=201$，得到简化的手算估计 $\frac{24.65+73.30}{201}\parallel 50\ \Omega=0.487\ \Omega\parallel 50\ \Omega=0.483\ \Omega\approx 0.48\ \Omega$，与精确值相差不到 $2\%$。）

### 第 5 步 — SPICE 验证

下面网表在默认仿真温度 $T=27\,^\circ\mathrm{C}$（$V_T\approx 25.86\ \mathrm{mV}$）下计算工作点，并用 `.tf` 一次求得低频电压增益、输入电阻和输出电阻：

```spice
* grsim-03-10 Darlington emitter follower
VCC vcc 0 10
VI  vi  0 5
Q1  vcc vi e1 npn
Q2  vcc e1 vo npn
R1  e1 vo 1k
RL  vo 0 50
.model npn npn is=5e-15 bf=200 vaf=130 rb=200
.control
op
print v(vo) @q1[ic] @q2[ic]
tf v(vo) VI
print all
.endc
.end
```

共运行两次：一次使用题给完整模型（$\text{RB}=200\ \Omega$、$\text{VAF}=130\ \mathrm{V}$），一次去掉 `rb` 和 `vaf`（$\text{RB}=0$、$\text{VAF}=\infty$），以直接检验手算假设。

| 量 | 手算 | ngspice，$\text{RB}=0$，$\text{VAF}=\infty$ | ngspice，$\text{RB}=200\ \Omega$，$\text{VAF}=130\ \mathrm{V}$ |
|---|---|---|---|
| $V_O$ | 3.60 V | 3.54 V | 3.48 V |
| $I_{C1}$ | 1.05 mA | 1.13 mA | 1.17 mA |
| $I_{C2}$ | 70.9 mA | 69.7 mA | 68.3 mA |
| $R_i$ | 1.90 MΩ | 1.90 MΩ | 1.61 MΩ |
| $v_o/v_i$ | 0.990 | 0.990 | 0.971 |
| $R_o$ | 0.491 Ω | 0.486 Ω | 1.43 Ω |

### 第 6 步 — 差异的解释

- **直流偏置（$I_S$ 与 $\text{RB}$）：** 取 $I_S=5\times 10^{-15}\ \mathrm{A}$、$\text{RB}=0$、$\text{VAF}=\infty$ 且温度为 $27\,^\circ\mathrm{C}$（$V_T\approx 25.86\ \mathrm{mV}$）时，按 $V_{BE}=V_T\ln(I_C/I_S)$ 算得 $V_{BE1}\approx 0.676\ \mathrm{V}$、$V_{BE2}\approx 0.783\ \mathrm{V}$，而非各 $0.7\ \mathrm{V}$。因此 $V_O$ 从 $3.60\ \mathrm{V}$ 降至 $3.54\ \mathrm{V}$（$I_{C2}$ 降至 $69.7\ \mathrm{mA}$），而更大的 $V_{BE2}$ 使 1 kΩ 电阻流过 $0.783\ \mathrm{mA}$，从而将 $I_{C1}$ 提高到 $1.13\ \mathrm{mA}$。引入 $\text{RB}=200\ \Omega$ 与 $\text{VAF}=130\ \mathrm{V}$ 后，$Q_2$ 的直流基极电流在其基区电阻上产生额外压降 $I_{B2}r_{b2}\approx 0.327\ \mathrm{mA}\times 200\ \Omega\approx 65.5\ \mathrm{mV}$，使 $V_{E1}-V_O$ 升至 $0.847\ \mathrm{V}$，导致 $V_O$ 进一步降至 $3.48\ \mathrm{V}$（$I_{C2}=68.3\ \mathrm{mA}$），1 kΩ 电流升至 $0.847\ \mathrm{mA}$，从而使 $I_{C1}$ 增至 $1.17\ \mathrm{mA}$。
- **理想对照小信号验证（$\text{RB}=0$、$\text{VAF}=\infty$）：** 仿真得到的 $R_i=1.90\ \mathrm{M\Omega}$、$v_o/v_i=0.990$ 和 $R_o=0.486\ \Omega$ 与手算结果（$1.90\ \mathrm{M\Omega}$、$0.990$、$0.491\ \Omega$）误差在 $1\%$ 以内；$R_o$ 略微偏小主要源于 $I_{C1}$ 略高以及 $27\,^\circ\mathrm{C}$ 下 $V_T=25.86\ \mathrm{mV}$ 略小于 $26\ \mathrm{mV}$。
- **完整模型的小信号影响（$\text{RB}=200\ \Omega$、$\text{VAF}=130\ \mathrm{V}$）：**
  - *输出电阻：* $r_{b2}=200\ \Omega$ 在 $Q_2$ 基极直接与 $r_{\pi2}\approx 79\ \Omega$ 串联，成为输出电阻的主导项。$Q_1$ 发射极呈现 $(r_{b1}+r_{\pi1})/(\beta_{1,\text{ac}}+1)\approx 23.0\ \Omega$，叠加厄利效应使 $\beta_{2,\text{ac}}\approx 209$，故 $(23.0+200+79)\ \Omega/210\parallel 50\ \Omega\approx 1.40\ \Omega$，计入 1 kΩ 电阻分流后即得仿真值 $R_o=1.43\ \Omega$（接近 $\text{RB}=0$ 时的 3 倍）。
  - *输入电阻与增益：* 加入 $r_{b2}=200\ \Omega$ 使 $Q_2$ 基极支路阻抗由 $r_{\pi2}\approx 73\ \Omega$ 增大到 $r_{b2}+r_{\pi2}\approx 279\ \Omega$，导致 1 kΩ 电阻从 $Q_1$ 发射极分走约 $22\%$ 的小信号电流（$\text{RB}=0$ 时仅约 $7\%$），并增大了 $e_1$ 到 $v_o$ 之间的等效串联阻抗；再结合有限厄利输出电阻（$r_{o1}\approx 115\ \mathrm{k\Omega}$ 与 $Z_1$ 并联，$r_{o2}\approx 2.0\ \mathrm{k\Omega}$ 与 $50\ \Omega$ 并联），共同将 $R_i$ 从 $1.90\ \mathrm{M\Omega}$ 降至 $1.61\ \mathrm{M\Omega}$，并将 $v_o/v_i$ 从 $0.990$ 降至 $0.971$。
