# 详细步骤 - G003

采用突变结的耗尽近似。令 $V_D=V_p-V_n$ 为外加偏置，正值表示正向偏置。$A$ 为结面积，$\epsilon=\epsilon_{Si}$ 为硅的介电常数，$W_1$、$W_2$ 分别为 p 侧和 n 侧的耗尽深度，$W_{\rm tot}=W_1+W_2$。耗尽区上的电压为 $\psi_0-V_D$，其中 $\psi_0$ 为内建电势。

### 第 1 步 — 内建电势

$$
\psi_0=\frac{kT}{q}\ln\frac{N_AN_D}{n_i^2}=(0.026\ \mathrm V)\ln\frac{(8\times10^{15})(10^{17})}{(1.5\times10^{10})^2}=0.751\ \mathrm V .
$$

### 第 2 步 — 零偏电容

p 侧带符号的耗尽电荷为 $Q_p=-qAN_AW_1$，耗尽电容定义为 $dQ_p/dV_D$。用电荷中性条件 $N_AW_1=N_DW_2$ 和泊松方程求出 $W_1$，再对 $V_D$ 求导。

$$
W_1=\sqrt{\frac{2\epsilon(\psi_0-V_D)}{qN_A(1+N_A/N_D)}},\qquad
\frac{dW_1}{dV_D}=-\frac{W_1}{2(\psi_0-V_D)}.
$$

$$
C_j=\frac{dQ_p}{dV_D}=\frac{qAN_AW_1}{2(\psi_0-V_D)}=\frac{\epsilon A}{W_1+W_2}.
$$

代入两侧深度公式，并定义零偏电容为 $C_{j0}=C_j(0)$，得到

$$
C_j=A\left[\frac{q\epsilon N_AN_D}{2(N_A+N_D)(\psi_0-V_D)}\right]^{1/2}=\frac{C_{j0}}{\sqrt{1-V_D/\psi_0}},\qquad
C_{j0}=A\left[\frac{q\epsilon N_AN_D}{2(N_A+N_D)\psi_0}\right]^{1/2}.
$$

代入数值，其中 $N_AN_D/(N_A+N_D)=7.41\times10^{15}\ \mathrm{cm^{-3}}$：

$$
\begin{aligned}
C_{j0}&=(2\times10^{-5}\ \mathrm{cm^2})\left[\frac{(1.6\times10^{-19}\ \mathrm C)(1.04\times10^{-12}\ \mathrm{F/cm})(7.41\times10^{15}\ \mathrm{cm^{-3}})}{2(0.751\ \mathrm V)}\right]^{1/2}\\
&=(2\times10^{-5}\ \mathrm{cm^2})(2.864\times10^{-8}\ \mathrm{F/cm^2})=5.73\times10^{-13}\ \mathrm F=0.573\ \mathrm{pF}.
\end{aligned}
$$

等价地，零偏总宽度为 $W_{\rm tot}=0.363\ \mu$m，$\epsilon A/W_{\rm tot}=(1.04\times10^{-12}\ \mathrm{F/cm})(2\times10^{-5}\ \mathrm{cm^2})/(3.63\times10^{-5}\ \mathrm{cm})=0.573$ pF。

### 第 3 步 — 5 V 反向偏置与 0.3 V 正向偏置

反向偏置 $V_D=-5$ V 时，结电压升高，耗尽区变宽：

$$
C_j=\frac{0.573\ \mathrm{pF}}{\sqrt{1+5\ \mathrm V/0.751\ \mathrm V}}=0.207\ \mathrm{pF}.
$$

正向偏置 $V_D=+0.3$ V 时，耗尽区变窄：

$$
C_j=\frac{0.573\ \mathrm{pF}}{\sqrt{1-0.3\ \mathrm V/0.751\ \mathrm V}}=0.739\ \mathrm{pF}.
$$

正向偏置时的耗尽区电压为 $\psi_0-V_D\approx0.451\ \mathrm V$。上式给出耗尽近似下的电容。正偏下注入的少数载流子还会贡献小信号扩散电容。

结果：$C_{j0}=0.573$ pF；5 V 反向偏置时 $C_j=0.207$ pF；0.3 V 正向偏置时 $C_j=0.739$ pF。
