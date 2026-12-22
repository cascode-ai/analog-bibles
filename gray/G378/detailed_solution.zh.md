# 详细步骤 - G378

频带 $[0, f_{BW}]$ 内的总均方噪声电流等于单边电流谱密度对频率的积分。直流栅极漏电流散粒噪声与经栅电容耦合的沟道热噪声（感应栅噪声）统计独立，分别积分：白噪声形式的散粒噪声积分后与 $f_{BW}$ 成正比，而谱密度按 $f^2$ 上升的耦合沟道噪声积分后与 $f_{BW}^3/3$ 成正比。令两个积分均方噪声电流相等（等价于有效值噪声电流相等），先求出 $f_{BW}$ 关于 $g_m$ 的表达式，再代入 $g_m = 1\ \mathrm{mS}$ 求数值。

### 第 1 步 — 器件参数与噪声模型

取 $t_{ox} = 80\ \text{Å} = 8.0\times10^{-9}\ \mathrm{m}$，且无横向扩散（$WL = 50\ \mu\mathrm{m}\times0.5\ \mu\mathrm{m} = 25\ \mu\mathrm{m}^2$），单位面积栅氧化层电容与饱和区本征栅源电容为

$$
C_{ox} = \frac{\epsilon_{ox}}{t_{ox}} = \frac{3.45\times10^{-11}\ \mathrm{F/m}}{8.0\times10^{-9}\ \mathrm{m}} = 4.3125\times10^{-3}\ \mathrm{F/m^2} = 4.3125\ \mathrm{fF/\mu m^2},
$$

$$
C_{gs} = \frac{2}{3}C_{ox}WL = \frac{2}{3}(4.3125\ \mathrm{fF/\mu m^2})(25\ \mu\mathrm{m}^2) = 71.875\ \mathrm{fF} \approx 71.9\ \mathrm{fF},
\qquad
C_{gs}^2 = 5.166\times10^{-27}\ \mathrm{F^2}.
$$

白噪声散粒噪声谱密度及感应栅噪声中的热能系数为

$$
2qI_G = 2(1.6\times10^{-19}\ \mathrm{C})(0.05\times10^{-15}\ \mathrm{A}) = 1.6\times10^{-35}\ \mathrm{A^2/Hz},
\qquad
\frac{16}{15}kT = \frac{16}{15}(4.15\times10^{-21}\ \mathrm{J}) = 4.427\times10^{-21}\ \mathrm{J}.
$$

从物理上看，感应栅噪声源于 van der Ziel 长沟道饱和模型 $\overline{i_g^2} = 4kT\delta g_g\Delta f$，其中 $\delta = 4/3$，等效并联电导 $g_g = \omega^2 C_{gs}^2/(5g_{d0})$；在长沟道平方律模型中零偏置漏电导 $g_{d0} = g_m$（短沟道器件中应以 $g_{d0}$ 替代 $g_m$）。因子 $1/g_m$（Gray 等人第 5 版式 (11.16) 曾漏印并在作者官方勘误表中补正）是量纲成立的必要条件：$\omega C_{gs}$ 的量纲为 $\mathrm{S}$，因此 $\omega^2 C_{gs}^2/g_m$ 的量纲为 $\mathrm{S}$，从而 $(kT/g_m)\omega^2 C_{gs}^2\Delta f$ 的量纲为 $\mathrm{J\cdot S\cdot Hz} = \mathrm{A^2}$。

### 第 2 步 — 积分噪声电流

在 $f = 0$ 到 $f = f_{BW}$ 范围内对两个单边谱密度积分（$\omega = 2\pi f$）：

$$
\overline{i_{g,\mathrm{shot}}^2} = \int_0^{f_{BW}} 2qI_G\,df = 2qI_G f_{BW},
$$

$$
\overline{i_{g,\mathrm{ind}}^2} = \int_0^{f_{BW}} \frac{16}{15}\frac{kT}{g_m}(2\pi f)^2 C_{gs}^2\,df = \frac{16}{15}\frac{kT}{g_m}(2\pi)^2 C_{gs}^2\,\frac{f_{BW}^3}{3}.
$$

### 第 3 步 — 含 $g_m$ 的等噪声带宽表达式及 $g_m = 1\ \mathrm{mS}$ 时的数值

令 $\overline{i_{g,\mathrm{shot}}^2} = \overline{i_{g,\mathrm{ind}}^2}$ 并约去一个因子 $f_{BW} > 0$：

$$
f_{BW}^2 = \frac{3\cdot 2qI_G\,g_m}{\frac{16}{15}kT(2\pi)^2 C_{gs}^2} = 3f_0^2, \qquad
f_0 = \frac{1}{2\pi}\sqrt{\frac{2qI_G\,g_m}{\frac{16}{15}kT C_{gs}^2}},
$$

其中 $f_0$ 是两点谱密度相等的交越频率。使用未舍入的中间值并核对量纲：

$$
\frac{2qI_G}{\frac{16}{15}kT C_{gs}^2} = \frac{1.6\times10^{-35}\ \mathrm{A^2/Hz}}{(4.427\times10^{-21}\ \mathrm{J})(5.166\times10^{-27}\ \mathrm{F^2})} = 6.997\times10^{11}\ \mathrm{\Omega\cdot s^{-2}}.
$$

乘以 $g_m$（单位 $\mathrm{S} = \Omega^{-1}$）恰好消去 $\Omega$，使 $\omega_0^2$ 的量纲为 $\mathrm{s^{-2}}$：

$$
\omega_0 = \left(8.365\times10^5\ \mathrm{rad/(s\cdot S^{1/2})}\right)\sqrt{g_m}, \qquad
f_0 = \frac{\omega_0}{2\pi} = \left(133.1\ \mathrm{kHz\cdot S^{-1/2}}\right)\sqrt{g_m},
$$

$$
f_{BW} = \sqrt{3}\,f_0 = \left(230.6\ \mathrm{kHz\cdot S^{-1/2}}\right)\sqrt{g_m} = \left(7.29\ \mathrm{kHz}\right)\sqrt{\frac{g_m}{1\ \mathrm{mS}}}.
$$

代入 $g_m = 1\ \mathrm{mS} = 10^{-3}\ \mathrm{S}$：

$$
\omega_0 = 2.645\times10^4\ \mathrm{rad/s}, \qquad
f_0 = 4.210\ \mathrm{kHz} \approx 4.21\ \mathrm{kHz},
$$

$$
f_{BW} = \sqrt{3}\,f_0 = 7.292\ \mathrm{kHz} \approx 7.29\ \mathrm{kHz}.
$$

### 第 4 步 — 合理性检验

- 在 $g_m = 1\ \mathrm{mS}$、$f_{BW} = 7.292\ \mathrm{kHz}$ 处，两个积分均等于 $\overline{i_{g,\mathrm{shot}}^2} = \overline{i_{g,\mathrm{ind}}^2} = 1.167\times10^{-31}\ \mathrm{A^2}$，即有效值噪声电流均为 $0.342\ \mathrm{fA}$ rms。
- 在 $g_m = 1\ \mathrm{mS}$ 时，晶体管的特征频率 $f_T \approx g_m/(2\pi C_{gs}) \approx 2.21\ \mathrm{GHz} \gg f_{BW}$，满足 $\omega C_{gs}/g_m \ll 1$，说明低频 $\omega^2$ 形式的感应栅噪声近似在整个频带内均充分成立。
- 总积分噪声相等的频率高于点谱密度交越频率（$f_{BW} = \sqrt{3}\,f_0 > f_0$），因为低于 $f_0$ 时白噪声散粒噪声占主导，按 $f^2$ 增长的耦合噪声必须在高于 $f_0$ 的频段超过散粒噪声才能在积分面积上追平。此外，第 5 版原印本漏掉 $1/g_m$ 后得到的 $230.6\ \mathrm{kHz}$，数值上相当于隐含取不切实际的 $g_m = 1\ \mathrm{S}$。
