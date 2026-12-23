# 详细步骤 - A358

两级运放的输入等效噪声由第一级决定：n 沟道输入对 M1–M2（$W/L = 3\ \mu\mathrm{m}/1\ \mu\mathrm{m}$）和 p 沟道电流镜负载 M3–M4（$W/L = 15\ \mu\mathrm{m}/1\ \mu\mathrm{m}$），后者的噪声电流与输入信号电流流入同一个输出节点。我们先将 M1–M4 相互独立的 $1/f$ 噪声与热噪声折算到差分输入端，再将总谱密度在 1 Hz–100 kHz 内积分。

### 第 1 步 — 第一级输入等效噪声谱密度

第一级四只晶体管均工作在饱和区，每管静态电流 $I_D = 15\ \mu\mathrm{A}$（为 $30\ \mu\mathrm{A}$ 尾电流的一半），且对称匹配，满足 $g_{m1} = g_{m2}$、$g_{m3} = g_{m4}$。对差分输入 $v_{in}$，从输入端到第一级输出节点（M2/M4 公共漏极）的短路信号跨导幅值为 $|G_{m1}| = g_{m1}$。

把各晶体管折合到栅极的噪声电压谱密度 $e_{ni}^2$ 等效为漏极噪声电流谱密度 $i_{ni}^2 = g_{mi}^2 e_{ni}^2$：
- M1 与 M3 的噪声电流经电流镜 M3–M4 以单位增益镜像到 M2/M4 漏极节点；
- M2 与 M4 的噪声电流直接注入该输出节点。

由于四个噪声源相互独立且对称匹配（$e_{n1}^2 = e_{n2}^2$、$e_{n3}^2 = e_{n4}^2$），第一级短路输出噪声电流总谱密度为 $i_{out}^2 = 2g_{m1}^2 e_{n1}^2 + 2g_{m3}^2 e_{n3}^2$。除以 $G_{m1}^2 = g_{m1}^2$ 即得输入等效噪声电压谱密度：

$$
e_{eq}^2 = 2e_{n1}^2\Bigl[1 + \Bigl(\frac{g_{m3}}{g_{m1}}\Bigr)^2\frac{e_{n3}^2}{e_{n1}^2}\Bigr].
$$

按题意忽略第二级（M6、M7）和偏置电流源（M5、M8）：第二级噪声折算到输入端时要除以第一级电压增益的平方，而对称差分对中尾电流源 M5 的噪声表现为共模信号。

### 第 2 步 — $1/f$ 噪声

将题给栅极等效 $1/f$ 噪声公式写作 $e_{ni}^2(1/f) = B/(fW_iL_i)$，其中 $B = KF/(2C_{ox}K')$：

$$
B_N = \frac{4\times10^{-28}}{2(24.7\times10^{-4})(110\times10^{-6})} = 7.361\times10^{-22}\ \mathrm{V^2\cdot m^2},
$$
$$
B_P = \frac{0.5\times10^{-28}}{2(24.7\times10^{-4})(50\times10^{-6})} = 2.024\times10^{-22}\ \mathrm{V^2\cdot m^2}.
$$

对 M1（$W_1L_1 = 3\ \mu\mathrm{m}\times 1\ \mu\mathrm{m} = 3\times10^{-12}\ \mathrm{m^2}$）：

$$
e_{n1}^2(1/f) = \frac{7.361\times10^{-22}}{(3\times10^{-12}\ \mathrm{m^2})\,f} = \frac{2.454\times10^{-10}}{f}\ \mathrm{V^2/Hz}.
$$

由于 $g_m^2 = 2K'(W/L)I_D$ 且 M1 与 M3 流过相同的 $I_D$，在负载噪声比中 $I_D$ 以及沟道宽度 $W_1, W_3$ 均相消；再代入 $B = KF/(2C_{ox}K')$ 后，$K'_P, K'_N$ 也随之约去：

$$
\Bigl(\frac{g_{m3}}{g_{m1}}\Bigr)^2\frac{e_{n3}^2(1/f)}{e_{n1}^2(1/f)}
= \frac{K'_PB_P}{K'_NB_N}\Bigl(\frac{L_1}{L_3}\Bigr)^2
= \frac{KF_P}{KF_N}\Bigl(\frac{L_1}{L_3}\Bigr)^2
= \frac{0.5\times10^{-28}}{4\times10^{-28}}(1)^2 = 0.125.
$$

因此，输入等效 $1/f$ 噪声谱密度为

$$
e_{eq}^2(1/f) = 2\Bigl(\frac{2.454\times10^{-10}}{f}\Bigr)(1 + 0.125) = \frac{5.521\times10^{-10}}{f}\ \mathrm{V^2/Hz} \approx \frac{5.52\times10^{-10}}{f}\ \mathrm{V^2/Hz}.
$$

### 第 3 步 — 热噪声

代入热噪声模型 $e_{ni}^2(\mathrm{th}) = 8kT/(3g_{mi})$ 后，负载项 $(g_{m3}/g_{m1})^2(e_{n3}^2/e_{n1}^2)$ 化简为 $g_{m3}/g_{m1}$，方括号变为 $1 + g_{m3}/g_{m1}$。在 $I_D = 15\ \mu\mathrm{A}$ 下由 $g_m = \sqrt{2K'(W/L)I_D}$ 得

$$
g_{m1} = \sqrt{2(110\ \mu\mathrm{A/V^2})(3)(15\ \mu\mathrm{A})} = 99.50\ \mu\mathrm{S} \approx 99.5\ \mu\mathrm{S},
$$
$$
g_{m3} = \sqrt{2(50\ \mu\mathrm{A/V^2})(15)(15\ \mu\mathrm{A})} = 150.0\ \mu\mathrm{S} = 150\ \mu\mathrm{S},
$$

故 $g_{m3}/g_{m1} = 1.508$。取 $k = 1.380649\times10^{-23}\ \mathrm{J/K}$、$T = 300\ \mathrm{K}$（$kT = 4.142\times10^{-21}\ \mathrm{J}$），有 $8kT/(3g_{m1}) = 1.110\times10^{-16}\ \mathrm{V^2/Hz}$，于是

$$
e_{eq}^2(\mathrm{th}) = 2\,\frac{8kT}{3g_{m1}}\Bigl(1 + \frac{g_{m3}}{g_{m1}}\Bigr)
= 2(1.110\times10^{-16})(2.508)
= 5.567\times10^{-16}\ \mathrm{V^2/Hz} \approx 5.57\times10^{-16}\ \mathrm{V^2/Hz}\quad\bigl(23.6\ \mathrm{nV/\sqrt{Hz}}\bigr).
$$

$1/f$ 转折频率为

$$
f_c = \frac{5.521\times10^{-10}}{5.567\times10^{-16}} = 992\ \mathrm{kHz} \approx 1\ \mathrm{MHz},
$$

远高于 100 kHz 的频带上限，说明整个 1 Hz–100 kHz 频带内均由 $1/f$ 噪声主导。

### 第 4 步 — 1 Hz–100 kHz 内的均方根噪声

将总输入等效噪声谱密度在 $f_L = 1\ \mathrm{Hz}$ 至 $f_H = 100\ \mathrm{kHz}$ 内积分（保留未舍入中间值计算）：

$$
v_n^2 = \int_{f_L}^{f_H}\Bigl[\frac{5.521\times10^{-10}}{f} + 5.567\times10^{-16}\Bigr]\,df
= (5.521\times10^{-10})\ln(10^5) + (5.567\times10^{-16})(10^5 - 1),
$$
$$
v_n^2 = 6.356\times10^{-9} + 5.57\times10^{-11} = 6.412\times10^{-9}\ \mathrm{V^2},
$$
$$
v_{n,\mathrm{rms}} = \sqrt{6.412\times10^{-9}\ \mathrm{V^2}} = 80.1\ \mu\mathrm{V} \approx 80\ \mu\mathrm{V}\ \mathrm{rms}.
$$

**合理性检查与分量对照：**
- 仅计 $1/f$ 噪声时为 $\sqrt{6.356\times10^{-9}} = 79.7\ \mu\mathrm{V}$，而热噪声单独仅贡献 $\sqrt{5.57\times10^{-11}} = 7.46\ \mu\mathrm{V}$（仅占总均方噪声功率的 $0.87\%$）。
- 若仅去掉 M3/M4 的 $1/f$ 项但保留 M1–M4 热噪声，结果为 $\sqrt{5.650\times10^{-9} + 5.57\times10^{-11}} = 75.5\ \mu\mathrm{V}$（若同时去掉 M3/M4 的 $1/f$ 与热噪声则为 $75.3\ \mu\mathrm{V}$，仅计 M1/M2 的 $1/f$ 噪声则为 $75.2\ \mu\mathrm{V}$）。可见 M3/M4 的 $1/f$ 负载项约占总噪声功率的 $11.0\%$（计入 M3/M4 热噪声后共占 $11.5\%$）。
