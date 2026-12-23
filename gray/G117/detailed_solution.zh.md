# 详细步骤 - G117

驱动级看到的是 $Q_1$ 的基极：其信号电压基本等于输出电压（跟随器增益接近 1），信号电流等于负载电流除以 $\beta_F$。对每种负载求最大不削波幅度、相应的基极信号电流、驱动功率，以及负载功率与驱动功率之比。

### 第 1 步 — 偏置电流与最大幅度

当 $R_1=R_2=0$ 时，二极管连接的 $Q_3$ 将 $Q_2$ 基极钳位在 $-V_{CC}+V_{BE(\text{on})}=-14.3$ V。忽略 $Q_2$ 和 $Q_3$ 的基极电流时，电流镜偏置电流为

$$
I_Q=I_R=\frac{0-(-V_{CC}+V_{BE(\text{on})})}{R_3}=\frac{15\ \mathrm V-0.7\ \mathrm V}{5\ \mathrm{k\Omega}}=2.86\ \mathrm{mA}.
$$

静态时 $V_o=0$。正向摆幅受 $Q_1$ 在 $V_{CC}-V_{CE(\text{sat})}=14.8$ V 处饱和的限制（按图 1 独立输出级的标准模型，假设驱动级可将 $V_i$ 推升至 $V_{CC}+V_{BE(\text{on})}-V_{CE(\text{sat})}=15.5$ V）。负半周中，当 $I_{e1}=I_Q+V_o/R_L=0$（即 $V_o=-I_QR_L$）时 $Q_1$ 截止，而当 $V_o=-V_{CC}+V_{CE(\text{sat})}=-14.8$ V 时 $Q_2$ 饱和。对于对称不削波正弦波，$\hat V_o=\min(14.8\ \mathrm V,\ I_QR_L)$：

| $R_L$ | $I_QR_L$ | $\hat V_o$ | 限幅机理 | $P_L=\hat V_o^2/(2R_L)$ |
|---|---|---|---|---|
| 2 kΩ | 5.72 V | 5.72 V | $Q_1$ 截止 | 8.18 mW |
| 10 kΩ | 28.6 V | 14.8 V | $Q_1$/$Q_2$ 饱和 | 10.95 mW |

### 第 2 步 — $Q_1$ 基极的信号电流与电压

$Q_2$ 处于放大区时吸收恒定电流 $I_Q$，由输出节点 KCL 得 $I_{e1}=I_Q+I_o=I_Q+V_o/R_L$，因此 $Q_1$ 发射极电流的信号分量就是负载电流 $i_{e1}=i_o=v_o/R_L$。由于 $i_{e1}=(\beta_F+1)i_{b1}$ 且 $\beta_F=100\gg1$，采用常规近似 $i_{c1}\approx i_{e1}$（$i_{c1}=\beta_Fi_{b1}$）可得基极信号电流幅度为

$$
\hat I_b\approx\frac{\hat V_o}{\beta_FR_L}\qquad\left(\text{精确值为 }\frac{\hat V_o}{(\beta_F+1)R_L}\right).
$$

在静态工作点处（取 $V_T\approx26$ mV），$1/g_m=V_T/I_Q\approx9.1\ \Omega\ll R_L$，因此射极跟随器的电压增益 $A_v\approx R_L/(R_L+1/g_m)$ 在两种负载下均超过 $0.995$，基极信号电压幅度 $\hat V_i\approx\hat V_o$ 且与 $i_{b1}$ 同相。将总电压和总基极电流写为 $V_i(t)=V_{BE(\text{on})}+v_i(t)$ 与 $I_{b1}(t)=I_{BQ}+i_{b1}(t)$，直流分量与零均值正弦信号分量的交叉项在一个周期内平均为零；除去直流偏置功率 $V_{BE(\text{on})}I_{BQ}$ 后，驱动级向 $Q_1$ 提供的平均信号功率为

$$
P_i=\overline{v_i(t)\,i_{b1}(t)}=\tfrac{1}{2}\hat V_i\hat I_b\approx\frac{\hat V_o^2}{2\beta_FR_L}=\frac{P_L}{\beta_F}.
$$

### 第 3 步 — 各负载下的驱动功率

$R_L=2\ \mathrm{k\Omega}$ 时：

$$
\hat I_b=\frac{5.72\ \mathrm V}{(100)(2\ \mathrm{k\Omega})}=28.6\ \mu\mathrm A,\qquad
P_i=\tfrac{1}{2}(5.72\ \mathrm V)(28.6\ \mu\mathrm A)=81.8\ \mu\mathrm W.
$$

$R_L=10\ \mathrm{k\Omega}$ 时：

$$
\hat I_b=\frac{14.8\ \mathrm V}{(100)(10\ \mathrm{k\Omega})}=14.8\ \mu\mathrm A,\qquad
P_i=\tfrac{1}{2}(14.8\ \mathrm V)(14.8\ \mu\mathrm A)=109.5\ \mu\mathrm W.
$$

### 第 4 步 — 功率增益

$$
G_P=\frac{P_L}{P_i}=\frac{8.18\ \mathrm{mW}}{81.8\ \mu\mathrm W}=\frac{10.95\ \mathrm{mW}}{109.5\ \mu\mathrm W}=\beta_F=100\quad(20\ \mathrm{dB})
$$

两种负载下相同。电压增益约为 1，因此功率增益全部来自电流增益。若保留精确发射极电流关系 $i_{e1}=(\beta_F+1)i_{b1}$，则 $P_i$ 分别为 $81.0\ \mu\mathrm W$（$2\ \mathrm{k\Omega}$）和 $108.4\ \mu\mathrm W$（$10\ \mathrm{k\Omega}$），功率增益 $G_P=\beta_F+1=101$（$20.0$ dB）。

若对 $Q_2$ 和 $Q_3$ 也取 $\beta_F=100$，二者的基极电流使电流镜输出降为 $I_Q=2.86\ \mathrm{mA}/(1+2/100)=2.86\ \mathrm{mA}/1.02=2.804$ mA（$\approx2.80$ mA）。$R_L=2\ \mathrm{k\Omega}$ 时 $\hat V_o$ 降为 $5.608\ \mathrm V\approx5.61$ V（$P_L=7.86$ mW），$P_i=P_L/\beta_F=78.6\ \mu\mathrm W$（用 $\beta_F+1$ 时为 $77.8\ \mu\mathrm W$）；$10\ \mathrm{k\Omega}$ 时 $I_QR_L=28.04\ \mathrm V>14.8$ V，幅度仍为 $14.8$ V，功率增益不变。
