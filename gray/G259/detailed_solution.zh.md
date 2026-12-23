# 详细步骤 - G259

电阻 $R_{E1}$、$R_F$、$R_{E2}$ 检测 $Q_3$ 的发射极电流（串联采样），并在 $Q_1$ 的基射回路中串联送回一个电压（串联求和）：这是电流串联反馈，其闭环增益为跨导。用 $z$ 参数表示反馈网络，以 $z_{11f}$ 和 $z_{22f}$ 作为基本放大器的负载，以 $z_{12f}$（折算到集电极电流）作为 $f$。输出阻抗需要单独处理，因为环路控制的是 $Q_3$ 的发射极电流而不是集电极电流。

### 第 1 步 — 小信号参数

由 $g_m=I_C/V_T$、$r_\pi=\beta/g_m$、$r_o=V_A/I_C$：

| 器件 | $I_C$ (mA) | $g_m$ (mA/V) | $r_\pi$ (kΩ) | $r_o$ (kΩ) |
|---|---|---|---|---|
| $Q_1$ | 0.5 | 19.2 | 6.24 | 80 |
| $Q_2$ | 0.77 | 29.6 | 4.05 | 51.9 |
| $Q_3$ | 0.73 | 28.1 | 4.27 | 54.8 |

### 第 2 步 — 反馈网络

对由并联支路 $R_{E1}$、串联支路 $R_F$ 和并联支路 $R_{E2}$ 构成的 $\Pi$ 形网络（端口 1 在 $Q_1$ 发射极，端口 2 在 $Q_3$ 发射极）：

$$
z_{11f}=R_{E1}\parallel(R_F+R_{E2})=256\ \Omega,\qquad z_{22f}=R_{E2}\parallel(R_F+R_{E1})=256\ \Omega,
$$

$$
z_{12f}=\left.\frac{v_1}{i_2}\right|_{i_1=0}=z_{22f}\frac{R_{E1}}{R_F+R_{E1}}=\frac{R_{E1}R_{E2}}{R_{E1}+R_{E2}+R_F}=\frac{(290)(290)}{2480}\ \Omega=33.9\ \Omega .
$$

驱动该网络的是 $Q_3$ 的发射极电流 $i_o/\alpha_3$，其中 $\alpha_3=\beta/(\beta+1)=0.9917$，因此折算到输出电流后

$$
f=\frac{z_{12f}}{\alpha_3}=34.2\ \Omega .
$$

### 第 3 步 — 基本放大器的跨导

在前向通路中忽略 $r_o$（它远大于集电极负载）。$Q_1$ 发射极接 $z_{11f}$、$Q_3$ 发射极接 $z_{22f}$ 时，从基极看进去的电阻为

$$
R_{in1}=r_{\pi1}+(\beta+1)z_{11f}=6.24\ \mathrm{k\Omega}+(121)(256\ \Omega)=37.2\ \mathrm{k\Omega},\qquad
R_{in3}=r_{\pi3}+(\beta+1)z_{22f}=35.3\ \mathrm{k\Omega}.
$$

沿三级跟踪信号：

$$
i_{c1}=\frac{\beta v_s}{R_{in1}},\qquad
v_{c1}=-i_{c1}\,(R_{L1}\parallel r_{\pi2})=-i_{c1}(2.93\ \mathrm{k\Omega}),
$$

$$
v_{c2}=-g_{m2}v_{c1}\,(R_{L2}\parallel R_{in3})=-g_{m2}v_{c1}(5.13\ \mathrm{k\Omega}),\qquad
i_o=\frac{\beta v_{c2}}{R_{in3}} .
$$

把各因子相乘：

$$
a=\frac{i_o}{v_s}=\frac{120}{37.2\ \mathrm{k\Omega}}\,(2.93\ \mathrm{k\Omega})(29.6\ \mathrm{mA/V})(5.13\ \mathrm{k\Omega})\frac{120}{35.3\ \mathrm{k\Omega}}=4.88\ \mathrm{A/V}.
$$

两次反相相互抵消，故 $a>0$，反馈为负反馈。

### 第 4 步 — 环路增益与总增益

$$
T=af=(4.88\ \mathrm{A/V})(34.2\ \Omega)=167,
$$

$$
\frac{i_o}{v_s}=\frac{a}{1+T}=\frac{4.88\ \mathrm{A/V}}{168}=29.1\ \mathrm{mA/V},
$$

接近理想值 $1/f=29.2$ mA/V。（若在基本放大器中按实际节点计入 $r_{o1}$、$r_{o2}$、$r_{o3}$，由于 $Q_1$ 的发射极退化电阻 $z_{11f}$ 使 $Q_1$ 的集电极输出电阻远大于 $r_{o1}$，则 $T$ 降为 151；若直接把 $r_{o1}$ 和 $r_{o2}$ 并在 $R_{L1}$ 和 $R_{L2}$ 上，则得 $T\approx147$。计入全部 $r_o$ 的精确节点分析给出 $i_o/v_s = 29.0$ mA/V。）

### 第 5 步 — 输入阻抗

串联求和使计入负载的输入阻抗乘以 $1+T$：

$$
Z_{in}=R_{in1}(1+T)=(37.2\ \mathrm{k\Omega})(168)=6.25\ \mathrm{M\Omega}.
$$

在这一量级上，跨接在 $Q_1$ 集电极与发射极之间的 $r_{o1}$（80 kΩ）已不可忽略：即使环路增益趋于无穷大（$v_{c1}\to 0$），流经 $r_{o1}$ 注入 $Q_1$ 集电极的电流 $v_{e1}/r_{o1}$ 也会迫使 $g_{m1}v_{be1}=v_{e1}/r_{o1}=(v_s-v_{be1})/r_{o1}$，从而产生基极电流 $i_{b1}=v_{be1}/r_{\pi1}=v_s/(r_{\pi1}+\beta r_{o1})$，使 $Z_{in}$ 受限于上限 $r_{\pi1}+\beta r_{o1}=9.61$ MΩ。结合有限环路增益（计入 $r_o$ 时 $T\approx151$，$R_{in1,\text{eff}}(1+T)\approx5.47$ MΩ），可得 $Z_{in}\approx5.47\ \mathrm{M\Omega}\parallel9.61\ \mathrm{M\Omega}\approx3.49$ MΩ；计入全部 $r_o$ 的精确节点分析（或对 $g_{m2}$ 应用布莱克曼公式）给出 $Z_{in}\approx3.50$ MΩ。

### 第 6 步 — 输出阻抗

当 $Q_3$ 发射极接 $z_{22f}$、基极接 $R_{L2}$ 时，基本放大器的开环输出电阻为

$$
z_{oa}=r_{o3}\!\left(1+g_{m3}\frac{z_{22f}r_{\pi3}}{z_{22f}+r_{\pi3}+R_{L2}}\right)+z_{22f}\parallel(r_{\pi3}+R_{L2})\approx215\ \mathrm{k\Omega}
$$

（若把 $r_{o2}$ 与 $R_{L2}$ 并联则为 225 kΩ）。二端口公式 $Z_{out}=z_{oa}(1+T)\approx36$ MΩ 在这里不适用：环路保持的是 $Q_3$ 的发射极电流，而集电极电流与之相差基极电流，基极电流并未被检测。在发射极电流保持不变时（$i_{e3}=0$，且 $v_s=0$ 时有 $v_{e3}=0$），集电极上的测试电压 $v$ 使 $v/r_{o3}$ 流过 $r_{o3}$；为保持发射极电流为零，须有 $g_{m3}v_{be3}+v_{be3}/r_{\pi3}=-v/r_{o3}$，故

$$
i_c=\frac{v}{r_{o3}}+g_{m3}v_{be3}=\frac{v}{r_{o3}}\left(1-\frac{\beta}{\beta+1}\right)=\frac{v}{(\beta+1)r_{o3}} .
$$

因此即使环路增益无穷大，$Z_{out}$ 也不能超过 $(\beta+1)r_{o3}=(121)(54.8\ \mathrm{k\Omega})=6.63$ MΩ。在有限环路增益下，集电极导纳由该上限与反馈项叠加，近似有 $Z_{out}\approx(\beta+1)r_{o3}\parallel[z_{oa}(1+T)]\approx6.63\ \mathrm{M\Omega}\parallel36\ \mathrm{M\Omega}\approx5.6$ MΩ。精确节点分析（输入接地，计入全部 $r_o$；等价地对 $g_{m2}$ 应用布莱克曼公式：$Z_{out}(0)=222.6$ kΩ、$\mathcal{R}_{\text{short}}=152.6$、$\mathcal{R}_{\text{open}}=5.12$，因为断开 $Q_3$ 集电极后基极电流 $i_{b3}$ 仍能维持反馈）给出

$$
Z_{out}=222.6\ \mathrm{k\Omega}\times\frac{1+152.6}{1+5.12}=5.58\ \mathrm{M\Omega}\approx5.6\ \mathrm{M\Omega}.
$$

小结：$i_o/v_s\approx29.1$ mA/V（计入全部 $r_o$ 时为 29.0 mA/V），$T\approx167$（基本放大器计入 $r_o$ 时为 151），$Z_{in}\approx6.25$ MΩ（计入全部 $r_o$ 时为 3.5 MΩ），$Z_{out}\approx5.6$ MΩ。
