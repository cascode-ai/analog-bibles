# 详细步骤 - G004

用临界场模型估算雪崩击穿。对平面突变结采用耗尽近似，令 $W_1$、$W_2$ 分别为 p、n 两侧的耗尽宽度，$\epsilon=\epsilon_{Si}$ 为硅的介电常数。由耗尽区总电压求出峰值电场，并在击穿时令其等于 $\mathcal E_{crit}$。

### 第 1 步 — 峰值电场与结电压的关系

由电荷中性（charge neutrality）$N_AW_1=N_DW_2$ 和泊松方程（Poisson's equation），耗尽区上的电压为 $V_j=\tfrac12|\mathcal E_{max}|(W_1+W_2)$，结处峰值电场为 $|\mathcal E_{max}|=qN_AW_1/\epsilon=qN_DW_2/\epsilon$。消去宽度：

$$
W_1+W_2=\frac{\epsilon|\mathcal E_{max}|}{q}\left(\frac1{N_A}+\frac1{N_D}\right)
\quad\Rightarrow\quad
|\mathcal E_{max}|=\left[\frac{2qN_AN_DV_j}{\epsilon(N_A+N_D)}\right]^{1/2}.
$$

这里 $V_j=\psi_0+V_R$，其中 $\psi_0$ 为内建电势，$V_R$ 为外加反向电压的幅值。以 $V_{j,\mathrm{BR}}$ 表示击穿时的耗尽区总电压，以 $BV$ 表示此时的外加反向电压幅值。

### 第 2 步 — 击穿电压

令 $|\mathcal E_{max}|=\mathcal E_{crit}$，解出电压：

$$
V_{j,\mathrm{BR}}=\frac{\epsilon\,\mathcal E_{crit}^2}{2q}\left(\frac1{N_A}+\frac1{N_D}\right).
$$

代入数值：

$$
\begin{aligned}
\frac{\epsilon\,\mathcal E_{crit}^2}{2q}&=\frac{(1.04\times10^{-12}\ \mathrm{F/cm})(4\times10^5\ \mathrm{V/cm})^2}{2(1.6\times10^{-19}\ \mathrm C)}=5.2\times10^{17}\ \mathrm{V\,cm^{-3}},\\
V_{j,\mathrm{BR}}&=(5.2\times10^{17}\ \mathrm{V\,cm^{-3}})\left(1.25\times10^{-16}+10^{-17}\right)\mathrm{cm^3}=70.2\ \mathrm V.
\end{aligned}
$$

外加反向击穿电压为 $BV=V_{j,\mathrm{BR}}-\psi_0$。题面条件不足以求出 $\psi_0$。在 $BV\gg\psi_0$ 的高反偏近似下，$BV\approx70\ \mathrm V$。

### 第 3 步 — 由哪一侧决定击穿

$1/N_A$ 项占总和的 92.6%：轻掺杂的 p 侧承担了大部分耗尽宽度，决定了击穿电压。若只保留 $N_A$（单边结近似，one-sided approximation），得到 $(5.2\times10^{17}\ \mathrm{V\,cm^{-3}})/(8\times10^{15}\ \mathrm{cm^{-3}})=65$ V，比双边模型的 $V_{j,\mathrm{BR}}$ 低约 7%。

结果：$BV\approx70$ V。
