$$\omega_{-3\mathrm{dB}} \approx \frac{1}{R_{GS}C_{GS} + R_{GD}C_{GD} + R_{CL}C_L}$$

令 $b_1=R_{GS}C_{GS}+R_{GD}C_{GD}+R_{CL}C_L$。当稳定的主极点与其余极点充分分离，且附近没有显著影响幅值的零点时，$1/b_1$ 才能可靠估算半功率角频率（单位为 $\mathrm{rad/s}$）。

求各电阻时将主输入置零，其余电容开路：

- $R_{CL} = R_{out} = R_D \parallel \left\{r_O + [1 + (g_m + g_{mb})r_O]R_S\right\}$。
- $R_{GD} = R_G + R_{out}(1 + G_mR_G)$，其中 $G_m = \dfrac{g_mr_O}{r_O + [1 + (g_m + g_{mb})r_O]R_S}$ 为带源极负反馈级的等效跨导。
- $R_{GS} = \dfrac{R_G + R_S'}{1 + g_m'R_S'} = \dfrac{R_G[r_O + R_D + R_S(1 + g_{mb}r_O)] + R_S(r_O + R_D)}{r_O + R_D + R_S[1 + (g_m + g_{mb})r_O]}$，其中 $R_S' = R_S \parallel \dfrac{r_O + R_D}{1 + g_{mb}r_O}$，$g_m' = \dfrac{g_mr_O}{r_O + R_D}$。
- 极限检验（$\lambda = \gamma = 0$，即 $r_O \to \infty$、$g_{mb} = 0$）：$R_{GS} = \dfrac{R_G + R_S}{1 + g_mR_S}$，$R_{GD} = R_D + \left(1 + \dfrac{g_mR_D}{1 + g_mR_S}\right)R_G$，$R_{CL} = R_D$。

推导要点（在各电容两端施加测试电流源 $I_X$；漏源电流 $i_{DS} = g_mV_{GS} - g_{mb}V_S + (V_D - V_S)/r_O$）：

- $C_L$：$V_G = 0$ 时从漏端看进去的等效电阻，即 $R_D$ 与源极负反馈输出电阻 $r_O + [1 + (g_m + g_{mb})r_O]R_S$ 并联。
- $C_{GD}$：$I_X$ 从 G 注入、从 D 抽出，$V_G = I_XR_G$，$V_D = -R_{out}(I_X + G_mV_G)$，由 $(V_G - V_D)/I_X$ 得 $R_{GD}$。
- $C_{GS}$：$I_X$ 从 G 注入、从 S 抽出，配合 $V_D = -R_Di_{DS}$ 联立源漏 KCL 即得 $R_{GS}$（$r_O$ 与 $g_{mb}$ 均削弱了源极自举效应）。

## 评分说明

+2：写出零值时间常数和，且三个等效电阻均与参考答案等价并正确包含 $r_O$ 与 $g_{mb}$（即 $R_{CL} = R_D\parallel[r_O + (1+(g_m+g_{mb})r_O)R_S]$、$R_{GD} = R_G + R_{out}(1 + G_mR_G)$ 及正确的 $R_{GS}$），同时 $\lambda = \gamma = 0$ 极限正确。+1：三个电阻中有两个完全正确，第三个仅漏一项（如 $R_{GS}$ 中漏计 $g_{mb}$）。0：方法正确但只给出 $\lambda = \gamma = 0$ 时的电阻（未计入 $r_O$、$g_{mb}$），或其中一个电阻严重错误。−2（作为事实断言）：求零值电阻时把其余电容短路而非开路、把 $-3\ \mathrm{dB}$ 带宽写成各 $1/(RC)$ 之和，或在存在 $r_O$ 且无近似说明时声称 $R_{CL} = R_D$ 精确成立。
