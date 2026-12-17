# 详细步骤 - R325

**思路：** 零值时间常数（ZVTC）法按 $\omega_{-3\mathrm{dB}} \approx 1/\sum_j R_jC_j$ 估算 $-3\ \mathrm{dB}$ 带宽，其中 $R_j$ 为将主输入置零、其余所有电容开路时电容 $C_j$ 两端所见的驱动点等效电阻。

记各极点为 $p_k$。展开归一化分母 $D(s)=\prod_k(1-s/p_k)$，一次项来自每次只选一个因子的 $s$ 项。由零值时间常数法，$b_1=\sum_j R_jC_j=-\sum_k 1/p_k$。仅当各极点均为负实数时，才可写成 $\sum_k 1/|p_k|$。当稳定的主极点与其余极点充分分离，且附近没有显著影响幅值的零点时，$1/b_1$ 才能可靠估算半功率角频率（单位为 $\mathrm{rad/s}$）。

### 第 1 步 — 计入 $r_O$ 与 $g_{mb}$ 的小信号模型

<!-- diagram: diagram-01.cir -->

记栅极、源极和漏极（输出端）分别为 G、S 和 D。主输入置零（$V_{in} = 0$）时，$R_G$、$R_S$ 和 $R_D$ 分别从 G、S 和 D 接交流地；衬底接地（$v_{bs} = -V_S$）且漏源间跨接 $r_O$，因此从漏极流向源极的总电流为

$$i_{DS} = g_m(V_G - V_S) - g_{mb}V_S + \frac{V_D - V_S}{r_O}.$$

当源极无外部测试电流注入时（$V_S = i_{DS}R_S$），从漏极看带源极负反馈的晶体管满足：

$$
\begin{aligned}
i_{DS}\left[1 + (g_m + g_{mb})R_S + \frac{R_S}{r_O}\right] &= g_mV_G + \frac{V_D}{r_O}\\
i_{DS} &= G_mV_G + \frac{V_D}{R_{deg}},
\end{aligned}
$$

其中带源极负反馈晶体管的漏端输出电阻与等效跨导分别为

$$R_{deg} = r_O + \left[1 + (g_m + g_{mb})r_O\right]R_S, \qquad G_m = \frac{g_mr_O}{R_{deg}} = \frac{g_mr_O}{r_O + \left[1 + (g_m + g_{mb})r_O\right]R_S}.$$

### 第 2 步 — $C_L$ 所看到的等效电阻 $R_{CL}$

令 $C_{GS}$ 与 $C_{GD}$ 开路，此时 $R_G$ 无电流流过，$V_G = 0$，晶体管在漏极呈现对地电阻 $R_{deg}$ 并与 $R_D$ 并联：

$$R_{CL} = R_{out} = R_D \parallel R_{deg} = R_D \parallel \left\{r_O + \left[1 + (g_m + g_{mb})r_O\right]R_S\right\}.$$

### 第 3 步 — $C_{GD}$ 所看到的等效电阻 $R_{GD}$

令 $C_{GS}$ 与 $C_L$ 开路，在 $C_{GD}$ 端口处接入测试电流源 $I_X$（从 G 注入、从 D 抽出）。在栅极 G，$I_X$ 全部经 $R_G$ 流入地，故 $V_G = I_XR_G$。在漏极 D，经 $R_D$、源极负反馈晶体管（$G_mV_G + V_D/R_{deg}$）及测试源抽出的电流之和为零：

$$
\begin{aligned}
\frac{V_D}{R_D} + G_mV_G + \frac{V_D}{R_{deg}} + I_X &= 0\\
V_D &= -R_{out}\left(I_X + G_mV_G\right) = -R_{out}I_X(1 + G_mR_G).
\end{aligned}
$$

由端口电压 $V_X = V_G - V_D$ 得

$$R_{GD} = \frac{V_X}{I_X} = R_G + R_{out}(1 + G_mR_G),$$

其中 $R_{out}G_mR_G$ 体现了带源极负反馈级电压增益 $G_mR_{out}$ 引起的密勒效应。

### 第 4 步 — $C_{GS}$ 所看到的等效电阻 $R_{GS}$

<!-- diagram: diagram-02.cir -->

令 $C_{GD}$ 与 $C_L$ 开路，在 $C_{GS}$ 端口处从 G 注入、从 S 抽出测试电流 $I_X$（$V_X = V_G - V_S$）。此时仍有 $V_G = I_XR_G$；由于 $C_{GD}$ 和 $C_L$ 开路，漏极电流全部经 $R_D$ 提供，故 $V_D = -R_Di_{DS}$，代入 $i_{DS}$ 表达式得

$$
\begin{aligned}
i_{DS} &= g_m(V_G - V_S) - g_{mb}V_S - \frac{R_Di_{DS} + V_S}{r_O}\\
i_{DS}\,\frac{r_O + R_D}{r_O} &= g_mV_G - \left(g_m + g_{mb} + \frac{1}{r_O}\right)V_S\\
i_{DS} &= \frac{g_mr_OV_G - \left[1 + (g_m + g_{mb})r_O\right]V_S}{r_O + R_D}.
\end{aligned}
$$

在源极节点 S，由 KCL 得 $i_{DS} = V_S/R_S + I_X$。代入上式并在两边同乘以 $R_S(r_O + R_D)$：

$$
\begin{aligned}
g_mr_OR_SV_G - \left[1 + (g_m + g_{mb})r_O\right]R_SV_S &= (r_O + R_D)V_S + (r_O + R_D)R_SI_X\\
V_S\,\underbrace{\left\{r_O + R_D + \left[1 + (g_m + g_{mb})r_O\right]R_S\right\}}_{\equiv\,N} &= g_mr_OR_SV_G - (r_O + R_D)R_SI_X .
\end{aligned}
$$

利用 $N - g_mr_OR_S = r_O + R_D + R_S(1 + g_{mb}r_O)$ 及 $V_G = I_XR_G$ 计算 $V_X = V_G - V_S$，得

$$R_{GS} = \frac{V_X}{I_X} = \frac{R_G\left[r_O + R_D + R_S(1 + g_{mb}r_O)\right] + R_S(r_O + R_D)}{r_O + R_D + R_S\left[1 + (g_m + g_{mb})r_O\right]}.$$

令 $R_x = (r_O + R_D)/(1 + g_{mb}r_O)$，分子分母同除以 $(1 + g_{mb}r_O)(R_S + R_x)$，可化为紧凑形式：

$$R_{GS} = \frac{R_G + R_S'}{1 + g_m'R_S'},\qquad R_S' = R_S \parallel \frac{r_O + R_D}{1 + g_{mb}r_O},\qquad g_m' = \frac{g_mr_O}{r_O + R_D}.$$

可见有限的 $r_O$ 和体效应均削弱了对 $C_{GS}$ 的源极自举降阻作用（$g_m' < g_m$ 且 $R_S' < R_S$）。

### 第 5 步 — 零值时间常数带宽估算式

$$\omega_{-3\mathrm{dB}} \approx \frac{1}{R_{GS}C_{GS} + R_{GD}C_{GD} + R_{CL}C_L}$$

其中 $R_{CL}$、$R_{GD}$ 和 $R_{GS}$ 如上式所示。

### 第 6 步 — 极限检验（$\lambda = \gamma = 0$）

令 $r_O \to \infty$、$g_{mb} \to 0$：

- $R_{deg} \to \infty \implies R_{CL} \to R_D$；
- $G_m \to \dfrac{g_m}{1 + g_mR_S} \implies R_{GD} \to R_G + R_D\left(1 + \dfrac{g_mR_G}{1 + g_mR_S}\right) = R_D + \left(1 + \dfrac{g_mR_D}{1 + g_mR_S}\right)R_G$；
- $R_S' \to R_S$ 且 $g_m' \to g_m \implies R_{GS} \to \dfrac{R_G + R_S}{1 + g_mR_S}$，

精确退化为教材中理想带源极负反馈共源级的零值时间常数结果。

### 结果

$$\omega_{-3\mathrm{dB}} \approx \frac{1}{R_{GS}C_{GS} + R_{GD}C_{GD} + R_{CL}C_L}$$

- $R_{CL} = R_{out} = R_D \parallel \left\{r_O + \left[1 + (g_m + g_{mb})r_O\right]R_S\right\}$
- $R_{GD} = R_G + R_{out}(1 + G_mR_G)$，其中 $G_m = \dfrac{g_mr_O}{r_O + \left[1 + (g_m + g_{mb})r_O\right]R_S}$
- $R_{GS} = \dfrac{R_G\left[r_O + R_D + R_S(1 + g_{mb}r_O)\right] + R_S(r_O + R_D)}{r_O + R_D + R_S\left[1 + (g_m + g_{mb})r_O\right]} = \dfrac{R_G + R_S'}{1 + g_m'R_S'}$

**常见错误：** 求各电容的零值电阻 $R_j$ 时将其他电容短路而非开路。

**常见错误：** 将各支路转折频率直接相加 $\sum_j 1/(R_jC_j)$，而非先将各时间常数相加 $\sum_j R_jC_j$ 再取倒数。

**常见错误：** 在 $\lambda > 0$ 时仍取 $R_{CL} = R_D$，或在求 $R_{GS}$ 时漏计 $g_{mb}$ 与 $R_D/r_O$ 分流负载。
