# 详细步骤 - G300

在第二级两端跨接密勒电容，会产生新的主极点 $|p_1|\approx 1/(g_m R_1 R_2 C)$，并把原来的第二个极点（$500\ \mathrm{kHz}$）推到极高频率以至可以忽略（“极点分裂”）；$10\ \mathrm{MHz}$ 极点不变。单位增益反馈（$f=1$）时环路增益等于开环增益，$T(j\omega)=a(j\omega)$，因此补偿后的环路增益只保留两个有效极点。$10\ \mathrm{MHz}$ 极点决定了 $60^\circ$ 相位裕度所允许的单位增益频率，再选取主极点（即 $C$）使增益穿越点落在该处。

### 第 1 步 — 补偿后的开环增益

低频开环增益为
$$
a_0=10^{108/20}=2.512\times10^5 .
$$
在跨导 $g_m = 6.39\ \mathrm{mA/V}$、输入端和输出端对地小信号电阻分别为 $R_1 = 1.95\ \mathrm{M\Omega}$ 与 $R_2 = 86.3\ \mathrm{k\Omega}$ 的第二级两端跨接密勒电容 $C$，第二级电压增益幅值为 $g_m R_2 = 551.5 \gg 1$，由极点分裂给出的主极点为
$$
|p_1|\approx\frac{1}{R_1 C_1 + R_2 C_2 + (R_1 + R_2 + g_m R_1 R_2)C}\approx\frac{1}{g_m R_1 R_2 C},
$$
其中
$$
g_m R_1 R_2=(6.39\ \mathrm{mA/V})(1.95\ \mathrm{M\Omega})(86.3\ \mathrm{k\Omega})=1.075\times10^9\ \Omega .
$$
（略去 $R_1+R_2$ 仅使 $C$ 的系数变化 $0.19\%$；补偿前的两项时间常数之和 $R_1 C_1 + R_2 C_2 = \frac{1}{2\pi(30\ \mathrm{kHz})} + \frac{1}{2\pi(500\ \mathrm{kHz})} = 5.62\ \mu\mathrm{s}$ 不足 $g_m R_1 R_2 C \approx 6\text{--}7\ \mathrm{ms}$ 的 $0.1\%$，因此 $|p_1|\approx 1/(g_m R_1 R_2 C)$ 的精度优于 $0.3\%$。）

原来的 $30\ \mathrm{kHz}$ 极点被这一密勒极点取代，$500\ \mathrm{kHz}$ 极点被分裂到可忽略的高频处，$10\ \mathrm{MHz}$ 极点 $p_3$ 保留：
$$
a(j\omega)\approx\frac{a_0}{(1+j\omega/|p_1|)(1+j\omega/|p_3|)} .
$$

### 第 2 步 — $60^\circ$ 相位裕度下的单位增益频率

单位增益反馈时 $T(j\omega)=a(j\omega)$。在穿越频率 $\omega_u\gg|p_1|$ 处，主极点贡献 $-90^\circ$（误差小于 $0.001^\circ$）。$60^\circ$ 相位裕度（$\angle a(j\omega_u)=-120^\circ$）最多允许 $10\ \mathrm{MHz}$ 极点引入 $30^\circ$ 相移：
$$
\tan^{-1}\frac{f_u}{10\ \mathrm{MHz}}=30^\circ\ \Rightarrow\ f_u=10\ \mathrm{MHz}\times\tan30^\circ=\frac{10}{\sqrt{3}}\ \mathrm{MHz}=5.774\ \mathrm{MHz}\approx 5.77\ \mathrm{MHz},
$$
对应角频率 $\omega_u=2\pi f_u=3.628\times10^7\ \mathrm{rad/s}$。

### 第 3 步 — 渐近线设计求补偿电容

在 $10\ \mathrm{MHz}$ 极点以下，波特图幅值渐近线以 $-20\ \mathrm{dB/dec}$ 下降，即 $|a(j\omega)|_{\mathrm{asym}}=a_0|p_1|/\omega$。令该渐近线在 $\omega_u$ 处等于单位值（$0\ \mathrm{dB}$），得 $a_0|p_1|=\omega_u$：
$$
C=\frac{a_0}{g_m R_1 R_2\,\omega_u}=\frac{2.512\times10^5}{(1.075\times10^9\ \Omega)(3.628\times10^7\ \mathrm{rad/s})}=6.44\ \mathrm{pF}\approx 6.4\ \mathrm{pF},
$$
其中按未舍入中间值计算为 $6.439\ \mathrm{pF}$。此时主极点位于 $|p_1|/2\pi = 23.0\ \mathrm{Hz}$，在直线渐近意义下开环增益于 $5.77\ \mathrm{MHz}$（约 **$5.8\ \mathrm{MHz}$**）处降至 $0\ \mathrm{dB}$。

### 第 4 步 — 精确双极点校验与模型限制

在 $f_u = 5.774\ \mathrm{MHz}$ 处，$10\ \mathrm{MHz}$ 极点使实际增益幅值较渐近线衰减
$$
\sqrt{1+\left(\frac{f_u}{10\ \mathrm{MHz}}\right)^2}=\sqrt{1+\tan^2 30^\circ}=\frac{2}{\sqrt{3}}\approx 1.155\quad (1.25\ \mathrm{dB}).
$$
因此，取渐近设计值 $C=6.44\ \mathrm{pF}$（$6.439\ \mathrm{pF}$）时，求解 $|a(j\omega)|=1$ 得到的真实 $0\ \mathrm{dB}$ 频率略低，为 $5.14\ \mathrm{MHz}$（若代入舍入后的 $6.4\ \mathrm{pF}$ 则为 $5.16\ \mathrm{MHz}$），相位裕度略大，为 $\mathrm{PM} = 62.8^\circ \approx 63^\circ$。

若要求在双极点模型下同时严格满足 $|a(j\omega_u)|=1$ 与 $\mathrm{PM}=60^\circ$，则应将 $C$ 缩小 $2/\sqrt{3}$ 倍：
$$
C=\frac{6.439\ \mathrm{pF}}{1.1547}=5.58\ \mathrm{pF}\approx 5.6\ \mathrm{pF},
$$
此时主极点位于 $|p_1|/2\pi = 26.5\ \mathrm{Hz}$，精确 $0\ \mathrm{dB}$ 频率为 $5.77\ \mathrm{MHz}$，$\mathrm{PM}=60.0^\circ$。

作为模型限制校验，电容 $C$ 跨接在第二级两端形成的前馈通路还会引入一个右半平面（RHP）零点 $f_z = g_m/(2\pi C)$，对应 $182\ \mathrm{MHz}$（$C=5.58\ \mathrm{pF}$）或 $158\ \mathrm{MHz}$（$C=6.44\ \mathrm{pF}$）。由于第二级跨导 $g_m = 6.39\ \mathrm{mA/V}$ 较大（典型双极型增益级），$f_z \gg f_u$，在 $5.77\ \mathrm{MHz}$ 附近仅引入约 $1.8^\circ\text{--}2.1^\circ$ 的附加滞后相移；若在仍忽略分裂极点的前提下显式计入该右半平面零点，精确 $60^\circ$ 相位裕度对应的解略微移动至 $C \approx 6.13\ \mathrm{pF}$、$f_{0\,\mathrm{dB}} \approx 5.35\ \mathrm{MHz}$。

小结：在忽略高频右半平面零点的标准双极点模型下，按波特渐近线设计得 $C\approx 6.4\ \mathrm{pF}$（$6.44\ \mathrm{pF}$），渐近 $0\ \mathrm{dB}$ 频率约 $5.8\ \mathrm{MHz}$（实际 $5.14\ \mathrm{MHz}$）；按精确双极点计算得 $C\approx 5.6\ \mathrm{pF}$（$5.58\ \mathrm{pF}$），$0\ \mathrm{dB}$ 频率恰为 $5.77\ \mathrm{MHz}$、$\mathrm{PM}=60^\circ$。
