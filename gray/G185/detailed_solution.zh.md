# 详细步骤 - G185

小信号电路有两个电容 $C_{gs}$ 和 $C_{gd}$（$C_{db}=C_{sb}=0$），且输出电阻趋于无穷大（$\lambda=0$，$r_o\to\infty$），因此增益有两个极点。列出节点方程，读出二阶分母的系数，再用极点远离近似 $|p_2|\approx a_1/a_2$，并与精确根比较。

### 第 1 步 — 器件参数

设 NMOS 工作在饱和区，由给定的几何尺寸得 $L_{\text{eff}}=L_{\text{drwn}}-2L_d-X_d=2-2(0.2)-0=1.6\ \mu\mathrm{m}$，$W/L_{\text{eff}}=100/1.6=62.5$。按平方律模型计算并保留未舍入中间值：

$$
g_m=\sqrt{2k_n'\frac{W}{L_{\text{eff}}}I_D}=\sqrt{2(60\ \mu\mathrm A/\mathrm V^2)(62.5)(0.5\ \mathrm{mA})}\approx 1.936\ \mathrm{mA/V}\quad(\approx 1.94\ \mathrm{mA/V}),
$$
$$
C_{gs}=\tfrac23WL_{\text{eff}}C_{ox}=\tfrac23(100\ \mu\mathrm m)(1.6\ \mu\mathrm m)(0.7\ \mathrm{fF/\mu m^2})\approx 74.67\ \mathrm{fF}\quad(\approx 74.7\ \mathrm{fF}),\qquad C_{gd}=14\ \mathrm{fF}.
$$

### 第 2 步 — 传递函数

由于 $\lambda=0$（$r_o\to\infty$）且 $C_{db}=C_{sb}=0$，在栅极（电压 $v_g$）和漏极（电压 $v_o$）列 KCL 得：

$$
\frac{v_i-v_g}{R_S}=sC_{gs}v_g+sC_{gd}(v_g-v_o),\qquad
sC_{gd}(v_g-v_o)=g_mv_g+\frac{v_o}{R_L}.
$$

消去 $v_g$ 得

$$
\frac{v_o}{v_i}=\frac{-g_mR_L\,(1-sC_{gd}/g_m)}{1+a_1s+a_2s^2},
$$
$$
a_1=R_S\bigl[C_{gs}+C_{gd}(1+g_mR_L)\bigr]+R_LC_{gd},\qquad a_2=R_SR_LC_{gs}C_{gd}.
$$

数值上 $a_1\approx 2.312\times10^{-9}\ \mathrm{s}$（$\approx 2.31\times10^{-9}\ \mathrm{s}$），$a_2\approx 5.227\times10^{-20}\ \mathrm s^2$（$\approx 5.23\times10^{-20}\ \mathrm s^2$）。

### 第 3 步 — 次极点

将分母按两个实左半平面极点 $p_1=-|p_1|$ 和 $p_2=-|p_2|$ 精确因式分解：

$$
1+a_1s+a_2s^2=\left(1+\frac{s}{|p_1|}\right)\left(1+\frac{s}{|p_2|}\right),
$$

于是 $a_1=1/|p_1|+1/|p_2|$ 且 $a_2=1/(|p_1||p_2|)$（等价于 $|p_1|+|p_2|=a_1/a_2$）。若 $|p_1|\ll|p_2|$，则 $|p_1|\approx 1/a_1$，从而

$$
|p_2|\approx\frac{a_1}{a_2}=\frac1{R_LC_{gd}}+\frac1{R_SC_{gs}}+\frac1{R_LC_{gs}}+\frac{g_m}{C_{gs}} .
$$

（短路时间常数倒数之和给出完全相同的表达式：将 $C_{gs}$ 短路得 $R_{gd,\text{sc}}=R_L$，将 $C_{gd}$ 短路得 $1/R_{gs,\text{sc}}=1/R_S+1/R_L+g_m$，其倒数时间常数之和同样等于 $a_1/a_2$。）

| 项 | 数值（rad/s） |
|---|---|
| $1/(R_LC_{gd})=1/[(5\ \mathrm{k\Omega})(14\ \mathrm{fF})]$ | $1.43\times10^{10}$ |
| $1/(R_SC_{gs})=1/[(10\ \mathrm{k\Omega})(74.67\ \mathrm{fF})]$ | $1.34\times10^{9}$ |
| $1/(R_LC_{gs})=1/[(5\ \mathrm{k\Omega})(74.67\ \mathrm{fF})]$ | $2.68\times10^{9}$ |
| $g_m/C_{gs}=(1.936\ \mathrm{mA/V})/(74.67\ \mathrm{fF})$ | $2.59\times10^{10}$ |

$$
|p_2|\approx 4.42\times10^{10}\ \mathrm{rad/s},\qquad f_2=\frac{|p_2|}{2\pi}\approx 7.04\ \mathrm{GHz}.
$$

### 第 4 步 — 近似的校验

主极点近似为 $|p_1|\approx 1/a_1=4.32\times10^8\ \mathrm{rad/s}$（$68.8\ \mathrm{MHz}$，约 $69\ \mathrm{MHz}$），比 $|p_2|$ 低约 100 倍，因此第 3 步所设的极点分离成立。直接求解 $1+a_1s+a_2s^2=0$ 得精确极点 $p_1=-4.37\times10^8\ \mathrm{rad/s}$（$|p_1|=4.37\times10^8\ \mathrm{rad/s}$，$69.5\ \mathrm{MHz}$）和 $p_2=-4.38\times10^{10}\ \mathrm{rad/s}$（$|p_2|=4.38\times10^{10}\ \mathrm{rad/s}$，$6.97\ \mathrm{GHz}$），故次极点幅值为 $|p_2|\approx 4.4\times10^{10}\ \mathrm{rad/s}$，约 $7.0\ \mathrm{GHz}$。它高于 $\omega_T=g_m/(C_{gs}+C_{gd})=2.18\times10^{10}\ \mathrm{rad/s}$（$3.48\ \mathrm{GHz}$），主要是由于 $g_m/C_{gs}$ 和 $1/(R_LC_{gd})$ 两项。
