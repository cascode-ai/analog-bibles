# 详细步骤 - G015

在均匀掺杂的基区中，少数载流子以扩散方式穿越基区，浓度呈线性分布，由此得到基区渡越时间 $\tau_F=W_B^2/(2D_p)$。再加上发射结耗尽层电容的充电时间即得 $\tau_T=1/(2\pi f_T)$，基区存储电荷为 $\tau_F|I_C|$。$pnp$ 管的电流取幅值计算。

### 第 1 步 — 基区渡越时间

记 $p(0)$ 为中性基区靠发射结一侧的过剩空穴浓度，$A$ 为结面积，$q$ 为元电荷。在低注入、基区复合可忽略的近似下，过剩浓度近似线性下降至集电结一侧的零值。对三角形分布积分得到存储电荷 $Q_B=\tfrac12qAp(0)W_B$，再按菲克定律用浓度梯度求得扩散电流 $|I_C|=qAD_pp(0)/W_B$。两者之比即渡越时间（transit time）：

$$
\tau_F=\frac{Q_B}{|I_C|}=\frac{W_B^2}{2D_p}=\frac{(10\times10^{-4}\ \mathrm{cm})^2}{2(13\ \mathrm{cm^2/s})}=3.85\times10^{-8}\ \mathrm s=38.5\ \mathrm{ns}.
$$

### 第 2 步 — $f_T$

室温取热电压 $V_T=26$ mV。由忽略 $C_\mu$ 的混合 π 模型，$f_T=g_m/(2\pi C_\pi)$，其中 $C_\pi=\tau_Fg_m+C_{je}$，故

$$
\tau_T=\frac1{2\pi f_T}=\tau_F+\frac{C_{je}}{g_m},\qquad
g_m=\frac{|I_C|}{V_T}=\frac{0.5\ \mathrm{mA}}{26\ \mathrm{mV}}=19.2\ \mathrm{mA/V}.
$$

$$
\frac{C_{je}}{g_m}=\frac{2\ \mathrm{pF}}{19.2\ \mathrm{mA/V}}=0.104\ \mathrm{ns},\qquad
\tau_T=38.5\ \mathrm{ns}+0.104\ \mathrm{ns}=38.6\ \mathrm{ns},\qquad
f_T=\frac1{2\pi(38.6\ \mathrm{ns})}=4.13\ \mathrm{MHz}.
$$

宽基区起主导作用：耗尽层电容项只使 $f_T$ 改变 0.3%。本题基区较宽，扩散渡越时间决定了频率量级。

### 第 3 步 — 基区存储电荷

$$
Q_B=\tau_F|I_C|=(38.5\ \mathrm{ns})(0.5\ \mathrm{mA})=1.92\times10^{-11}\ \mathrm C=19.2\ \mathrm{pC}.
$$

结果：$f_T\approx4.1$ MHz，$Q_B\approx19$ pC。
