# 详细解答 - G029

在弱反型区（亚阈值工作区），漏极电流与栅源电压呈指数关系，因此跨导 $g_m$ 与 $I_D/(nV_T)$ 成正比；随后按标准小信号定义，由 $g_m$ 除以 $2\pi$ 与总栅电容之积即可求得单位电流增益频率 $f_T$。

### 第 1 步 — 亚阈值跨导

亚阈值区中，$n$ 沟道 MOSFET 的漏极电流模型为

$$
I_D=\frac{W}{L}I_t\exp\!\left(\frac{V_{GS}-V_t}{nV_T}\right)\left(1-e^{-V_{DS}/V_T}\right),
$$

其中 $V_T=kT/q$ 为热电压（按室温 $T\approx 300\ \mathrm K$ 取 $V_T\approx 26\ \mathrm{mV}$），$V_t$ 为阈值电压，$I_t$ 为与工艺相关的特征电流，$n>1$ 为亚阈值斜率因子。

当 $V_{DS}=1\ \mathrm V$ 时，$V_{DS}/V_T\approx 38.5$，故 $1-e^{-V_{DS}/V_T}=1-e^{-38.5}\approx 1$（误差小于 $10^{-16}$）。因此器件处于弱反型饱和状态，漏极电流与 $V_{DS}$ 无关，对 $V_{GS}$ 求偏导得

$$
g_m=\frac{\partial I_D}{\partial V_{GS}}=\frac{I_D}{nV_T}
=\frac{10\times 10^{-9}\ \mathrm A}{1.5(26\times 10^{-3}\ \mathrm V)}
=2.564\times 10^{-7}\ \mathrm{A/V}\approx 0.256\ \mu\mathrm{A/V}.
$$

物理上，因子 $n>1$ 源于栅氧电容与耗尽层电容的分压作用：栅压变化量中仅有 $1/n$ 作用到半导体表面势上。

### 第 2 步 — 单位电流增益频率 $f_T$

将漏极、源极和衬底接交流地时，输入栅压 $v_{gs}$ 引起的栅极小信号电流为 $i_g=j\omega(C_{gs}+C_{gd}+C_{gb})v_{gs}$，短路漏极电流为 $i_d\approx g_m v_{gs}$（忽略高频前馈项 $-j\omega C_{gd}v_{gs}$）。令电流增益幅值 $|i_d/i_g|=1$，得特征频率：

$$
f_T=\frac{g_m}{2\pi(C_{gs}+C_{gd}+C_{gb})}
=\frac{2.564\times 10^{-7}\ \mathrm S}{2\pi(10\times 10^{-15}\ \mathrm F)}
=4.08\times 10^6\ \mathrm{Hz}=4.08\ \mathrm{MHz}\approx 4.1\ \mathrm{MHz}.
$$

若按 $300\ \mathrm K$ 精确值 $V_T=25.85\ \mathrm{mV}$ 计算，得 $g_m=0.258\ \mu\mathrm{A/V}$、$f_T=4.10\ \mathrm{MHz}$，差异不足 0.6%。即使总栅电容小至 $10\ \mathrm{fF}$，纳安级偏置电流仍使器件 $f_T$ 限制在数兆赫兹量级。
