# 详细步骤 - G377

栅极漏电流的散粒噪声具有平坦（白噪声）的谱密度，而沟道热噪声经 $C_{gs}$ 耦合到栅极形成的感应栅噪声（induced gate noise）谱密度按 $\omega^2$ 增长且与 $1/g_m$ 成正比。先由氧化层厚度和栅极面积求出 $C_{gs}$，核验两个谱密度的物理模型与量纲，再令两者相等解出以 $g_m$ 表示的交点频率，并代入 $g_m = 1\ \mathrm{mS}$ 计算数值。

### 第 1 步 — 栅极电容

单位面积栅氧化层电容为

$$
C_{ox} = \frac{\epsilon_{ox}}{t_{ox}} = \frac{3.45\times10^{-11}\ \mathrm{F/m}}{80\times10^{-10}\ \mathrm{m}} = 4.3125\times10^{-3}\ \mathrm{F/m^2} = 4.3125\ \mathrm{fF/\mu m^2}.
$$

无横向扩散时，$WL = (50\ \mu\mathrm{m})(0.5\ \mu\mathrm{m}) = 25\ \mu\mathrm{m^2}$，饱和区栅源电容为

$$
C_{gs} = \frac{2}{3}C_{ox}WL = \frac{2}{3}\left(4.3125\ \mathrm{fF/\mu m^2}\right)\left(25\ \mu\mathrm{m^2}\right) = 71.875\ \mathrm{fF} \approx 71.9\ \mathrm{fF}.
$$

### 第 2 步 — 两个谱密度与量纲核验

直流栅极漏电流的白散粒噪声谱密度为

$$
\frac{\overline{i_{g,\mathrm{shot}}^2}}{\Delta f} = 2qI_G = 2\left(1.6\times10^{-19}\ \mathrm{C}\right)\left(0.05\times10^{-15}\ \mathrm{A}\right) = 1.6\times10^{-35}\ \mathrm{A^2/Hz}.
$$

在 van der Ziel 的饱和区 MOSFET 分布沟道模型中，沟道热噪声经电容耦合到栅极形成的感应栅噪声谱密度为 $4kT\delta g_g$，其中 $\delta = 4/3$，非准静态栅极输入导纳的实部为 $g_g = \omega^2C_{gs}^2/(5g_{d0})$（适用于 $\omega C_{gs}/g_{d0} \ll 1$），整理得 $\frac{16}{15}\frac{kT}{g_{d0}}\omega^2C_{gs}^2$。在长沟道平方律饱和区模型中，零偏置漏电导等于跨导（$g_{d0} = g_m$），从而得到修正后的 Gray 等人式 (11.16)：

$$
\frac{\overline{i_{g,\mathrm{ind}}^2}}{\Delta f} = \frac{16}{15}\frac{kT}{g_m}\omega^2C_{gs}^2.
$$

量纲核验表明分母中的 $g_m$ 不可或缺：

$$
\left[\frac{kT}{g_m}\omega^2C_{gs}^2\right]
= \frac{\mathrm{J}\cdot\mathrm{s^{-2}}\cdot\mathrm{F^2}}{\mathrm{S}}
= \frac{(\mathrm{V\cdot A\cdot s})\cdot\mathrm{s^{-2}}\cdot(\mathrm{A\cdot s/V})^2}{\mathrm{A/V}}
= \mathrm{A^2\cdot s} = \mathrm{A^2/Hz}.
$$

*（教材勘误说明：Gray, Hurst, Lewis & Meyer 第 5 版原印本式 (11.16) 漏写了分母中的 $g_m$，导致右端多出一个电导量纲 $\mathrm{S}$；教材官方勘误表已在分母中补回 $g_m$。）*

计算未舍入的数值因子：

$$
\frac{16}{15}kT = \frac{16}{15}\left(4.15\times10^{-21}\ \mathrm{J}\right) = 4.4267\times10^{-21}\ \mathrm{J},
\qquad
C_{gs}^2 = \left(7.1875\times10^{-14}\ \mathrm{F}\right)^2 = 5.1660\times10^{-27}\ \mathrm{F^2}.
$$

散粒噪声谱密度为常数，感应栅噪声谱密度随 $\omega^2$ 单调上升，因此两者在唯一频率处相交，低于该频率时漏电流散粒噪声占主导。

### 第 3 步 — 交点频率（含 $g_m$ 表达式与 $g_m = 1$ mS 数值）

令两个谱密度相等并解出 $\omega^2$：

$$
2qI_G = \frac{16}{15}\frac{kT}{g_m}\omega^2C_{gs}^2
\implies
\omega^2 = \frac{2qI_G\,g_m}{\frac{16}{15}kT\,C_{gs}^2}.
$$

代入未舍入中间值：

$$
\omega^2 = \frac{1.6\times10^{-35}\ \mathrm{A^2/Hz}}{\left(4.4267\times10^{-21}\ \mathrm{J}\right)\left(5.1660\times10^{-27}\ \mathrm{F^2}\right)}\,g_m
= \left(6.997\times10^{11}\ \mathrm{\Omega\cdot s^{-2}}\right)g_m
\approx \left(7.00\times10^{11}\ \mathrm{\Omega\cdot s^{-2}}\right)g_m.
$$

注意前置系数的单位是 $\mathrm{\Omega\cdot s^{-2}} = \mathrm{S^{-1}\cdot s^{-2}}$，乘以 $g_m$（单位 $\mathrm{S}$）后 $\omega^2$ 的单位才为 $\mathrm{s^{-2}}$。开平方并除以 $2\pi$：

$$
\omega_0 = \left(8.365\times10^5\ \mathrm{rad/(s\cdot S^{1/2})}\right)\sqrt{g_m},
\qquad
f_0 = \frac{\omega_0}{2\pi} = \left(133.1\ \mathrm{kHz\cdot S^{-1/2}}\right)\sqrt{g_m} = \left(4.21\ \mathrm{kHz}\right)\sqrt{\frac{g_m}{1\ \mathrm{mS}}}.
$$

代入 $g_m = 1\ \mathrm{mS} = 10^{-3}\ \mathrm{S}$：

$$
\omega_0^2 = \left(6.997\times10^{11}\ \mathrm{\Omega\cdot s^{-2}}\right)\left(10^{-3}\ \mathrm{S}\right) = 7.00\times10^8\ \mathrm{s^{-2}},
$$

$$
\omega_0 = 2.645\times10^4\ \mathrm{rad/s} \approx 2.65\times10^4\ \mathrm{rad/s},
\qquad
f_0 = \frac{\omega_0}{2\pi} = 4.21\ \mathrm{kHz}.
$$

### 第 4 步 — 验算与物理解释

- **回代验算（$g_m = 1\ \mathrm{mS}$）：** $\frac{16}{15}\frac{kT}{g_m}(2\pi f_0)^2C_{gs}^2 = \frac{4.4267\times10^{-21}}{10^{-3}}(2\pi\times4209.8)^2(5.1660\times10^{-27}) = 1.60\times10^{-35}\ \mathrm{A^2/Hz} = 2qI_G$。
- **准静态适用性核验：** 当 $g_m = 1\ \mathrm{mS}$ 时，本征特征频率 $f_T \approx g_m/(2\pi C_{gs}) = 2.21\ \mathrm{GHz}$，因此 $f_0/f_T = \omega_0 C_{gs}/g_m \approx 1.9\times10^{-6} \ll 1$，低频感应栅噪声近似远在有效范围内。
- **物理趋势：** 增大 $g_m$ 会降低沟道等效热噪声电阻（$\propto 1/g_m$），从而减小感应栅噪声谱密度，使交点频率按 $\sqrt{g_m}$ 上移。高于 $f_0$（在 $g_m = 1\ \mathrm{mS}$ 时高于约 $4.21\ \mathrm{kHz}$）后，尽管直流漏电流仅有 $0.05\ \mathrm{fA}$，栅极噪声电流仍由经 $C_{gs}$ 耦合的沟道热噪声主导。
