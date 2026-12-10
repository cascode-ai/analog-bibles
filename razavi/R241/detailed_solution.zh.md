# 详细步骤 - R241

**思路：** 在匹配的工作点附近线性化，再比较两条支路。器件共用栅压或源压产生的电流变化会在相减时抵消。

### 第 1 步 — 匹配偏置及器件参数

假设除 $|V_{TH3}|$ 与 $|V_{TH4}|$ 的 $1\ \mathrm{mV}$ 失配外其余器件参数完全匹配（采用标准 CMOS 衬底接法）。由表 2.1（`TOX = 9e-9 m`，PMOS `UO = 100 cm^2/V/s`）及 $\varepsilon_{ox}=3.9\varepsilon_0$，得 $C_{ox}=\varepsilon_{ox}/t_{ox}\approx3.84\times10^{-3}\ \mathrm{F/m^2}$，从而 $\mu_p C_{ox}\approx38.4\ \mu\mathrm{A/V^2}$。在匹配且各支路器件饱和的工作点，$V_{out}=V_F$，每条支路流过 $I_D=I_{D5}/2=0.25\ \mathrm{mA}$。一阶估算式为 $g_m\simeq\sqrt{2\mu C_{ox}(W/L)I_D}$ 和 $r_O\simeq1/(\lambda I_D)$。计算跨导所用的直流关系近似忽略沟道长度调制，同时保留由其产生的小信号输出电导。由 $W/L=100$ 得

$$
\begin{aligned}
g_{m4}&\simeq\sqrt{2(38.4\ \mu\mathrm{A/V^2})(100)(0.25\ \mathrm{mA})}\simeq1.386\ \mathrm{mS},\\
r_{O2}&\simeq\frac{1}{(0.1\ \mathrm{V^{-1}})(0.25\ \mathrm{mA})}=40\ \mathrm{k}\Omega,\\
r_{O4}&\simeq\frac{1}{(0.2\ \mathrm{V^{-1}})(0.25\ \mathrm{mA})}=20\ \mathrm{k}\Omega.
\end{aligned}
$$

### 第 2 步 — 支路差值与偏差符号

PMOS 电流取正幅值，令 $\Delta=V_{out}-V_F$，$\delta=|V_{TH4}|-|V_{TH3}|=1\ \mathrm{mV}$。两只 NMOS 的栅压、源压均相同，漏压相差 $\Delta$。两只 PMOS 的栅压、源压也分别相同，其 $V_{SD}$ 相差 $-\Delta$。固定 $V_{SG}$ 时，PMOS 阈值幅值增大会减小过驱动电压，所以电流的一阶变化为 $-g_{m4}\delta$。因此

$$I_{D2}-I_{D1}\simeq\frac{\Delta}{r_{O2}},\qquad
|I_{D4}|-|I_{D3}|\simeq-g_{m4}\delta-\frac{\Delta}{r_{O4}}.$$

在 F 点和输出点列基尔霍夫电流定律（KCL），得 $I_{D1}=|I_{D3}|$、$I_{D2}=|I_{D4}|$。令两种电流差相等，得到

$$\Delta\simeq-g_{m4}\frac{r_{O2}r_{O4}}{r_{O2}+r_{O4}}\delta
\simeq-(1.386\ \mathrm{mS})(13.33\ \mathrm{k}\Omega)(1\ \mathrm{mV})
\simeq-18.5\ \mathrm{mV}.$$

输出相对于 F 点下降，使 $V_{SD4}$ 增大而 $V_{DS2}$ 减小，补偿输出电压固定时 $M_4$ 的电流减量。

### 第 3 步 — 偏置模型的影响

上述估算采用电流镜和输入对管的饱和区模型。更细的平方律模型在直流电流中保留 $1+\lambda V_D^\ast$，其中 NMOS 取 $V_D^\ast=V_{DS}$，PMOS 取 $V_D^\ast=V_{SD}$。再用该偏置下的 $g_m=2I_D/V_{ov}$ 和 $r_O=(1+\lambda V_D^\ast)/(\lambda I_D)$。采用表 2.1 给出的参数（`VTO = 0.7 / -0.8 V`、`GAMMA = 0.45 V^{1/2}`、`PHI = 0.9 V`）及图中 $1.5\ \mathrm{V}$ 输入共模电平，计入体效应得 $V_F\simeq1.874\ \mathrm{V}$、$V_P\simeq0.511\ \mathrm{V}$（不计体效应则 $V_P\simeq0.618\ \mathrm{V}$），代入同一支路差值方程分别得 $\Delta\simeq-24.4\ \mathrm{mV}$ 与 $-24.3\ \mathrm{mV}$，均落在满分容差范围内。
