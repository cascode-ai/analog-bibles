# 详细步骤 - G294

20 dB 的闭环增益确定了反馈系数，从而确定低频环路增益 $T_0$。然后加入主极点 $p_D$，使 $|T|$ 从 $T_0$ 以 $-20$ dB/dec 下降，恰在第一个原有极点（300 kHz）处降到单位值；此处主极点贡献 $-90^\circ$，300 kHz 极点约贡献 $-45^\circ$，即相位裕度为 $45^\circ$。最后用精确的环路增益校验这一准则。

### 第 1 步 — 反馈系数与低频环路增益

20 dB 闭环增益即 $A_0=10$。由 $A_0=a_0/(1+a_0f)$，$a_0=5000$：
$$
f=\frac{a_0/A_0-1}{a_0}=\frac{499}{5000}=0.0998,\qquad T_0=a_0f=499 .
$$

### 第 2 步 — 主极点

$f$ 与频率无关时，环路增益为
$$
T(jf_\mathrm{s})=\frac{499}{\left(1+j\dfrac{f_\mathrm{s}}{|p_D|}\right)\left(1+j\dfrac{f_\mathrm{s}}{300\ \mathrm{kHz}}\right)\left(1+j\dfrac{f_\mathrm{s}}{2\ \mathrm{MHz}}\right)\left(1+j\dfrac{f_\mathrm{s}}{25\ \mathrm{MHz}}\right)} .
$$
在 $|p_D|$ 与 $300\ \mathrm{kHz}$ 之间，$-20\ \mathrm{dB/dec}$ 幅值渐近线为 $|T|\approx T_0|p_D|/f_\mathrm{s}$。令这条渐近线在 $|p_1|=300\ \mathrm{kHz}$ 处等于单位值：
$$
|p_D|=\frac{|p_1|}{T_0}=\frac{300\ \mathrm{kHz}}{499}=601.2\ \mathrm{Hz}\approx600\ \mathrm{Hz}.
$$
它是单位增益补偿值（$60\ \mathrm{Hz}$）的十倍，因为需要滚降的低频环路增益小了十倍（$499$ 对比 $5000$）。（若近似取 $T_0\approx500$，则得 $|p_D|=600\ \mathrm{Hz}$。）

### 第 3 步 — 精确校验

取未舍入的渐近值 $|p_D|=601.2\ \mathrm{Hz}$ 求解 $|T(jf_c)|=1$，得 $f_c=234.7\ \mathrm{kHz}\approx235\ \mathrm{kHz}$（$300\ \mathrm{kHz}$ 处的实际幅值比渐近线低约 $3.1\ \mathrm{dB}$，主要来自 $300\ \mathrm{kHz}$ 极点的 $\sqrt{2}$ 因子）。计入全部四个极点，在 $f_c=234.7\ \mathrm{kHz}$ 处环路增益的相位为
$$
\angle T(f_c)=-\tan^{-1}\frac{234.7\ \mathrm{kHz}}{601.2\ \mathrm{Hz}}-\tan^{-1}\frac{234.7}{300}-\tan^{-1}\frac{234.7}{2000}-\tan^{-1}\frac{234.7}{25000}=-89.9^\circ-38.0^\circ-6.7^\circ-0.5^\circ=-135.1^\circ,
$$
故 $\mathrm{PM}=180^\circ+\angle T(f_c)=44.9^\circ\approx45^\circ$。注意，由于这里的 $|p_D|$ 是单位增益情形的十倍，主极点贡献的相位为 $-89.85^\circ$ 而非完整的 $-90^\circ$。联立精确的四极点方程 $|T(jf_c)|=1$ 与 $\angle T(jf_c)=-135^\circ$，解得 $f_c=233.9\ \mathrm{kHz}$（此处 $|p_D|$ 贡献 $-89.85^\circ$，三个原有极点共贡献 $-45.15^\circ$）以及 $|p_D|=598.4\ \mathrm{Hz}\approx598\ \mathrm{Hz}$。（若把主极点相位近似取为 $-90^\circ$、令三个原有极点共贡献 $-45^\circ$，则交点频率移至 $232.9\ \mathrm{kHz}$，得 $|p_D|=594.9\ \mathrm{Hz}\approx595\ \mathrm{Hz}$，其实际四极点相位裕度为 $45.1^\circ$。）

### 第 4 步 — 加反馈后的带宽

闭环增益为 $A=\dfrac1f\cdot\dfrac{T}{1+T}$：在 $|T|\gg1$ 时保持在 $A_0=10\approx1/f$ 附近，越过交点后随 $|T|$ 滚降。因此带宽近似等于单位环路增益频率，名义上为 $|p_1|=300\ \mathrm{kHz}$（$|p_D|=601.2\ \mathrm{Hz}$ 时精确交点为 $235\ \mathrm{kHz}$，$|p_D|=598.4\ \mathrm{Hz}$ 时为 $234\ \mathrm{kHz}$）；由于 $45^\circ$ 相位裕度，闭环幅值在约 $238\ \mathrm{kHz}$ 处出现约 $2.4\ \mathrm{dB}$ 的峰化，并在约 $400\ \mathrm{kHz}$ 处降到 $-3\ \mathrm{dB}$（$|p_D|=601.2\ \mathrm{Hz}$ 时为 $399.5\ \mathrm{kHz}$，$|p_D|=598.4\ \mathrm{Hz}$ 时为 $398.2\ \mathrm{kHz}$）。这与单位增益情形下的带宽相同，是按单位增益补偿的放大器（$|p_D|=60\ \mathrm{Hz}$）在增益为 10 时所得约 $30\ \mathrm{kHz}$ 名义带宽的十倍。结果：$|p_D|\approx600\ \mathrm{Hz}$（精确 $45^\circ$ 相位裕度时为 $598\ \mathrm{Hz}$），带宽名义上 $\approx300\ \mathrm{kHz}$（穿越频率 $\approx235\ \mathrm{kHz}$；闭环 $-3\ \mathrm{dB}$ 频率 $\approx400\ \mathrm{kHz}$）。
