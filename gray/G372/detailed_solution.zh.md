# 详细步骤 - G372

由于信号源是与电阻 $R_S$ 并联的诺顿电流源 $i_s$，最直接的做法是将电路中的所有噪声源都折算到 $Q_1$ 发射极处、与 $i_s$ 并联的等效输入噪声电流。假设两只晶体管均工作在正向放大区，且 $r_{b1} = r_{b2} = 0$、忽略厄利效应（$r_{o1}, r_{o2} \to \infty$），并按题意忽略闪烁噪声与电容效应。共基（CB）输入级与共射（CE）级具有相同的等效输入噪声源，但共基级从发射极到集电极的电流增益仅约 $1$，因此 $Q_1$ 集电极节点上的全部噪声电流——包括 5 kΩ 负载电阻 $R_L$ 与后级共射管 $Q_2$——几乎无衰减地折算到输入端。

### 第 1 步 — 小信号参数与 $Q_1$ 的共基输入噪声源

在 $I_{C1} = I_{C2} = 1\ \mathrm{mA}$、$\beta_1 = \beta_2 = \beta = 100$ 及 $V_T = kT/q = 26\ \mathrm{mV}$ 下：

$$
g_{m1} = g_{m2} = g_m = \frac{I_C}{V_T} = \frac{1\ \mathrm{mA}}{26\ \mathrm{mV}} \approx 38.46\ \mathrm{mS}\quad \left(\frac{1}{2g_m} = 13\ \Omega\right),
\qquad
I_{B1} = I_{B2} = I_B = \frac{I_C}{\beta} = 10\ \mu\mathrm{A},
$$

$$
\alpha = \frac{\beta}{\beta+1} = \frac{100}{101} \approx 0.9901,
\qquad
r_{\pi 1} = r_{\pi 2} = \frac{\beta}{g_m} = 2.6\ \mathrm{k\Omega},
\qquad
r_{e1} = \frac{\alpha}{g_{m1}} \approx 25.74\ \Omega.
$$

在混合 $\pi$ 噪声模型（$r_{b1} = 0$、$r_{o1} \to \infty$）中，$Q_1$ 含有两个互不相关的散粒噪声电流源：基极-发射极间的基极散粒噪声 $i_{nb1}$（$\overline{i_{nb1}^2}/\Delta f = 2qI_{B1}$）和集电极-发射极间的集电极散粒噪声 $i_{nc1}$（$\overline{i_{nc1}^2}/\Delta f = 2qI_{C1}$）。将其折算到共基输入端口（发射极对接地基极）：

- **输入短路**（$v_{e1} = 0$）：$v_{\pi 1} = 0$，集电极短路噪声电流即为 $i_{nc1}$。若在发射极串联输入电压源 $v_{i1}$，其产生的集电极电流为 $-g_{m1}v_{i1}$，故 $v_{i1} = -i_{nc1}/g_{m1}$：
  $$
  \frac{\overline{v_{i1}^2}}{\Delta f} = \frac{2qI_{C1}}{g_{m1}^2} \approx 4kT\,\frac{1}{2g_{m1}} = 4kT(13\ \Omega) = 2.158\times10^{-19}\ \mathrm{V^2/Hz} \approx 2.16\times10^{-19}\ \mathrm{V^2/Hz}.
  $$
  （直接按 $2qI_{C1}/g_{m1}^2 = 2qV_T^2/I_{C1}$ 计算得 $2.163\times10^{-19}\ \mathrm{V^2/Hz}$，两者 $0.24\%$ 的微小差异仅源于题给舍入常数 $4kT = 1.66\times10^{-20}\ \mathrm{V\cdot C}$ 与 $4qV_T = 1.664\times10^{-20}\ \mathrm{V\cdot C}$ 的差别。）
- **输入开路**：对发射极列 KCL 得 $v_{e1} = (i_{nb1} + i_{nc1})/(g_{m1}/\alpha_1)$，从而集电极噪声电流为 $-g_{m1}v_{e1} + i_{nc1} = -\alpha_1 i_{nb1} + (1 - \alpha_1)i_{nc1}$。令其等于 $-\alpha_1 i_{i1}$ 并利用 $(1 - \alpha_1)/\alpha_1 = 1/\beta_1$，得 $i_{i1} = i_{nb1} - i_{nc1}/\beta_1$：
  $$
  \frac{\overline{i_{i1}^2}}{\Delta f} = 2q\left(I_{B1} + \frac{I_{C1}}{\beta_1^2}\right) = 2(1.6\times10^{-19})(10 + 0.1)\times10^{-6} = 3.232\times10^{-24}\ \mathrm{A^2/Hz}.
  $$

因此，在 $r_b = 0$、$r_o \to \infty$ 条件下，共基级的等效输入噪声功率谱密度与共射级完全相同（$Q_2$ 同样有 $v_{i2} = i_{nc2}/g_{m2}$ 和 $i_{i2} = i_{nb2} + i_{nc2}/\beta_2$）。

### 第 2 步 — 把集电极节点的噪声折算到输入（单位增益近似）

在标准教科书近似下（$\alpha_1 \approx 1$、$R_S \gg r_{e1}$，并忽略 $v_i$ 与 $i_i$ 的相关性），共基级从输入到 $Q_1$ 集电极的电流增益约等于 $1$，因此注入 $Q_1$ 集电极节点的任何噪声电流都会以等值电流折算到发射极输入端。集电极节点（$R_L = 5\ \mathrm{k\Omega}$）上有两项噪声源：

- 5 kΩ 负载电阻的热噪声：
  $$
  \frac{\overline{i_{nL}^2}}{\Delta f} = \frac{4kT}{R_L} = \frac{1.66\times10^{-20}}{5\times10^3} = 3.32\times10^{-24}\ \mathrm{A^2/Hz}.
  $$
- 后级共射管 $Q_2$ 的等效输入噪声电流（流入集电极节点）：
  $$
  \frac{\overline{i_{i2}^2}}{\Delta f} = 2q\left(I_{B2} + \frac{I_{C2}}{\beta_2^2}\right) = 3.232\times10^{-24}\ \mathrm{A^2/Hz}.
  $$
  $Q_2$ 的串联输入电压噪声源跨接在 $R_L = 5\ \mathrm{k\Omega}$ 上仅产生 $\overline{v_{i2}^2}/(R_L^2\,\Delta f) = 2.158\times10^{-19}/(5\ \mathrm{k\Omega})^2 = 8.63\times10^{-27}\ \mathrm{A^2/Hz}$（不足 $4kT/R_S$ 的 $0.3\%$），在不计相关性近似下可以忽略。

将各项互不相关的输入等效噪声电流功率谱密度相加，得

$$
\frac{\overline{i_i^2}}{\Delta f} = 2q(10 + 0.1 + 10 + 0.1)\ \mu\mathrm{A} + 3.32\times10^{-24}\ \mathrm{A^2/Hz}
= 6.464\times10^{-24} + 3.32\times10^{-24} = 9.784\times10^{-24}\ \mathrm{A^2/Hz}.
$$

### 第 3 步 — $R_S = 5\ \mathrm{k\Omega}$ 时的噪声系数

信号源电阻的热噪声电流功率谱密度为

$$
\frac{\overline{i_{ns}^2}}{\Delta f} = \frac{4kT}{R_S} = \frac{1.66\times10^{-20}}{5\times10^3} = 3.32\times10^{-24}\ \mathrm{A^2/Hz}.
$$

$Q_1$ 的输入电压噪声源通过 $R_S$ 贡献 $\overline{v_{i1}^2}/(R_S^2\,\Delta f) = 2.158\times10^{-19}/(5\ \mathrm{k\Omega})^2 = 8.63\times10^{-27}\ \mathrm{A^2/Hz}$。与 $\overline{i_i^2}/\Delta f$ 相加得 $9.793\times10^{-24}\ \mathrm{A^2/Hz}$，因此

$$
F = 1 + \frac{\overline{i_i^2} + \overline{v_{i1}^2}/R_S^2}{(4kT/R_S)\,\Delta f}
= 1 + \frac{9.793\times10^{-24}}{3.32\times10^{-24}} = 3.950 \approx 3.95,
\qquad
\mathrm{NF} = 10\log_{10}(3.950) = 5.97\ \mathrm{dB} \approx 6.0\ \mathrm{dB}.
$$

### 第 4 步 — 精确小信号验证（计入有限 $\alpha$、输入分流与相关性）

直接利用六个互不相关的物理噪声源（$i_{ns}, i_{nb1}, i_{nc1}, i_{nL}, i_{nb2}, i_{nc2}$）列节点方程，可以严格计入所有二阶修正项。在 $Q_1$ 发射极处，从信号源 $i_s$ 到 $Q_1$ 集电极电流的精确电流传输比为

$$
A_{i1} = \frac{i_{c1}}{i_s} = \alpha_1\frac{R_S}{R_S + r_{e1}} = \frac{1}{\frac{1}{\alpha_1} + \frac{1}{g_{m1}R_S}} = \frac{1}{1.01 + 0.0052} = \frac{1}{1.0152} \approx 0.9850,
\qquad
\frac{1}{A_{i1}^2} = 1.0306.
$$

由于 $v_{i1}$ 与 $i_{i1}$ 来自同一物理源 $i_{nc1}$（$v_{i2}$ 与 $i_{i2}$ 同样共享 $i_{nc2}$），两者相干叠加，贡献 $(1/\beta + 1/(g_m R))^2 (2qI_C) = (0.01 + 0.0052)^2(3.20\times10^{-22}) = 7.39\times10^{-26}\ \mathrm{A^2/Hz}$。将全部六个噪声源折算到 $i_s$：

| 噪声源 | 折算至输入端的功率谱密度（$\mathrm{A^2/Hz}$） | 对 $F$ 的贡献 |
| --- | --- | --- |
| $R_S$ 热噪声（$i_{ns}$） | $3.320\times10^{-24}$ | $1.0000$ |
| $Q_1$ 基极散粒噪声（$i_{nb1}$） | $3.200\times10^{-24}$ | $0.9639$ |
| $Q_1$ 集电极散粒噪声（$i_{nc1}$，含 $v_{i1}, i_{i1}$ 相关性） | $7.39\times10^{-26}$ | $0.0223$ |
| $R_L = 5\ \mathrm{k\Omega}$ 热噪声（$i_{nL} / A_{i1}$） | $3.422\times10^{-24}$ | $1.0306$ |
| $Q_2$ 基极散粒噪声（$i_{nb2} / A_{i1}$） | $3.298\times10^{-24}$ | $0.9934$ |
| $Q_2$ 集电极散粒噪声（$i_{nc2}$，经 $R_L$ 与 $A_{i1}$ 折算） | $7.62\times10^{-26}$ | $0.0230$ |
| **总计** | **$1.339\times10^{-23}$** | **$F = 4.033$（$\mathrm{NF} = 6.06\ \mathrm{dB}$）** |

（等价地，将 $Q_1$ 与 $R_L$ 视作第一级应用 Friis 公式，可得 $F_1 = 3.017$、$F_2 = 1.986$、可用功率增益 $G_{\mathrm{av}1} = A_{i1}^2(R_L/R_S) = 0.9703$，从而 $F = F_1 + (F_2 - 1)/G_{\mathrm{av}1} = 4.033$。）需要指出，若仅对集电极节点电流保留 $1/\alpha_1^2 = 1.0201$ 并考虑相关性，而忽略发射极输入分流因子 $R_S/(R_S + r_{e1})$，则只得到 $F = 4.012$（$6.03\ \mathrm{dB}$）；同时计入两者才得到精确值 $F = 4.033$（$6.06\ \mathrm{dB}$），与标准近似（$5.97\ \mathrm{dB}$）仅差 $0.09\ \mathrm{dB}$。

### 第 5 步 — 物理解释

两个基极散粒噪声电流（$I_{B1}, I_{B2}$）和 5 kΩ 负载电阻各自折算到输入端的噪声都与信号源电阻 $R_S$ 本身大致相当，从而将噪声因子 $F$ 从 $1$ 抬高到约 $4$（$\mathrm{NF} \approx 6\ \mathrm{dB}$）。与共射级（电流增益 $\beta$ 可抑制后级噪声）不同，共基输入级不提供电流增益（$A_{i1} < 1$），因此集电极负载和第二级在很大程度上决定了整体噪声系数。
