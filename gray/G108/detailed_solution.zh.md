# 详细步骤 - G108

失调的组成与不加电阻时相同。在 $V_{CE3}=V_{CE4}$ 且 $V_{CE1}=V_{CE2}$ 的直流工作点下，四只晶体管均工作在正向放大区，两对管中的厄利效应均相互抵消。输入失调电压 $V_{OS}=V_{BE1}-V_{BE2}$ 由三部分构成：npn 的 $I_S$ 失配、pnp 电流镜产生的电流失配，以及系统性的基极电流项 $2/\beta_F$。只有电流镜一项发生变化。发射极负反馈使 pnp 的 $I_S$ 失配除以 $1+g_mR/\alpha_F$，但以 $(g_mR/\alpha_F)/(1+g_mR/\alpha_F)$ 的权重引入电阻失配和 $\alpha_F$ 失配。先由 KCL 确定标称直流偏置，再将电流镜的 KVL 线性化求出各权重，最后将所有项按最坏情况方向相加。

### 第 1 步 — 偏置值

忽略 npn 基极电流及输出直流负载电流（$I_{C2}=I_{C4}$），在 $Q_3$ 集电极处列 KCL 得 $I_{C1}=I_{C3}+I_{B3}+I_{B4}$。结合 $I_{C1}+I_{C2}=I_{\text{TAIL}}=100\ \mu\mathrm{A}$，得到精确的全局 KCL 关系

$$
I_{E3}+I_{E4}=(I_{C3}+I_{B3})+(I_{C4}+I_{B4})=I_{C1}+I_{C2}=100\ \mu\mathrm{A}.
$$

在标称对称时（$I_{E3}=I_{E4}=I_E$），每只 pnp 管的发射极电流均为 $I_E=50\ \mu\mathrm{A}$，因此发射极电阻上的压降为 $I_ER=(50\ \mu\mathrm{A})(2\ \mathrm{k\Omega})=100\ \mathrm{mV}$。取 $\alpha_F=\beta_F/(1+\beta_F)=15/16=0.9375$，标称 pnp 集电极电流为 $I_{C3}=I_{C4}=\alpha_FI_E=46.875\ \mu\mathrm{A}$（相应 $I_{C1}=53.125\ \mu\mathrm{A}$、$I_{C2}=46.875\ \mu\mathrm{A}$），于是

$$
g_m=\frac{I_{C3}}{V_T}=\frac{46.875\ \mu\mathrm{A}}{26\ \mathrm{mV}}=1.80\ \mathrm{mA/V},\qquad
\frac{g_mR}{\alpha_F}=\frac{I_ER}{V_T}=\frac{100\ \mathrm{mV}}{26\ \mathrm{mV}}=3.846\approx 3.85 .
$$

（若采用常见近似 $I_C\approx 50\ \mu\mathrm{A}$，则得 $g_mR/\alpha_F\approx 4.10$，最终失调电压仅差 $0.01\ \mathrm{mV}$。）

### 第 2 步 — 带负反馈电流镜的失配

$Q_3$ 与 $Q_4$ 共用基极节点，发射极分别经 $R_3$、$R_4$ 接 $+V_{\text{SUP}}$，所以由 KVL 得

$$
\frac{I_{C3}}{\alpha_{F3}}R_3+V_T\ln\frac{I_{C3}}{I_{S3}}=\frac{I_{C4}}{\alpha_{F4}}R_4+V_T\ln\frac{I_{C4}}{I_{S4}} .
$$

把每个量写成平均值加差值（$\Delta x=x_4-x_3$），展开到一阶（注意 $I_CR/(\alpha_FV_T)=g_mR/\alpha_F=I_ER/V_T$），

$$
\frac{\Delta I_C}{I_C}=\frac{1}{1+g_mR/\alpha_F}\frac{\Delta I_S}{I_S}+\frac{g_mR/\alpha_F}{1+g_mR/\alpha_F}\left(-\frac{\Delta R}{R}+\frac{\Delta\alpha_F}{\alpha_F}\right).
$$

$\beta_F$ 失配通过 $\alpha_F=\beta_F/(1+\beta_F)$ 进入：$\dfrac{\Delta\alpha_F}{\alpha_F}=\dfrac{1}{1+\beta_F}\dfrac{\Delta\beta_F}{\beta_F}=\dfrac{0.10}{16}=0.00625$。

### 第 3 步 — 电流镜项的最坏情况

三种负载失配都取最坏情况的幅度，且符号相加（采用未舍入的 $g_mR/\alpha_F=3.846$）：

$$
\left|\frac{\Delta I_C}{I_C}\right|_{\text{load}}=\frac{0.05}{4.846}+\frac{3.846}{4.846}(0.005+0.00625)=0.0103+0.0089=0.0192 .
$$

不加电阻时这一项为 $0.05$。负反馈使 $I_S$ 部分减小到近五分之一，但电阻失配和 $\alpha_F$ 失配又加回了几乎同样多。（若采用 $I_C\approx 50\ \mu\mathrm{A}$ 近似，则 $g_mR/\alpha_F=4.10$ 给出 $0.0098+0.0090=0.0188$。）

### 第 4 步 — 总失调

另外两项到一阶保持不变。npn 对贡献 $\Delta I_{SN}/I_{SN}=0.05$。在二极管节点列 KCL 得 $I_{C1}/I_{C2}=(I_{C3}/I_{C4})(1+1/\beta_{F3})+1/\beta_{F4}$；由于 $1/\beta_{F3}+1/\beta_{F4}$ 对 $\beta_{F3}$ 与 $\beta_{F4}$ 对称，$\pm 10\%$ 的 $\beta_F$ 失配在基极电流项中到一阶相互抵消，故基极电流项仍为 $2/\beta_F=2/15=0.1333$（保留对数时为 $\ln(1+2/\beta_F)=0.1252$）：

$$
|V_{OS}|\approx V_T\left(0.05+0.0192+0.1333\right)=(26\ \mathrm{mV})(0.2026)=5.27\ \mathrm{mV}\approx 5.3\ \mathrm{mV}.
$$

若基极电流项保留为 $\ln(1+2/\beta_F)$，则得 $(26\ \mathrm{mV})(0.1944)=5.05\ \mathrm{mV}$。在最坏角（$I_{S1}<I_{S2}$、$I_{S3}>I_{S4}$、$R_3<R_4$、$\beta_3>\beta_4$，此时 $V_{OS}>0$）精确求解非线性电路方程，得 $5.03\ \mathrm{mV}$。失调只从约 $6.1\ \mathrm{mV}$ 降到 $5.0$–$5.3\ \mathrm{mV}$，因为起主导作用的贡献，即低 $\beta_F$ 的 pnp 电流镜的 $2/\beta_F$ 基极电流误差（按 $V_T\ln(1+2/\beta_F)$ 精确计算单独就有 $3.3\ \mathrm{mV}$，线性化为 $3.5\ \mathrm{mV}$），不受发射极负反馈的影响。
