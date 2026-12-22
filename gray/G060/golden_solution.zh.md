# 参考答案 - G060

$R_D=10\ \mathrm{k\Omega}$ 时，输入电阻 $R_i$ 约为 $505\ \Omega$。$R_D=1\ \mathrm{M\Omega}$ 时，$R_i$ 约为 $1.0\ \mathrm{k\Omega}$。

在 $I_D=100\ \mu\mathrm A$ 的偏置下，用饱和区平方律近似求 $g_m$，并用 $r_o$ 保留沟道长度调制的影响。忽略体效应，有

$$
g_m\approx\sqrt{2\mu_n C_{ox}(W/L)I_D}=2\ \mathrm{mA/V},\qquad
r_o\approx\frac{1}{\lambda I_D}=1\ \mathrm{M\Omega},\qquad
g_mr_o=2000.
$$

栅极和 $V_{DD}$ 均为交流地。设 $v_i$ 和 $v_o$ 分别为源极和漏极的小信号电压，$i_i$ 为流入源极的电流。由节点方程得

$$
i_i=g_mv_i+\frac{v_i-v_o}{r_o},\qquad v_o=i_iR_D,
\qquad R_i=\frac{v_i}{i_i}=\frac{r_o+R_D}{1+g_mr_o}.
$$

- $R_D=10\ \mathrm{k\Omega}$ 时，$R_i=(1\ \mathrm{M\Omega}+10\ \mathrm{k\Omega})/2001\approx504.7\ \Omega$，接近 $1/g_m=500\ \Omega$。
- $R_D=1\ \mathrm{M\Omega}$ 时，并联的理想电流源提供直流偏置电流，在小信号电路中开路。因此 $R_i=(2\ \mathrm{M\Omega})/2001\approx999.5\ \Omega$。此时 $R_D=r_o$，所以结果约为 $2/g_m$。

## 评分说明

- 2 分。两项数值均在参考值（约 $505\ \Omega$ 和 $1.0\ \mathrm{k\Omega}$）的 $\pm3\%$ 以内，并给出 $(r_o+R_D)/(1+g_mr_o)$ 或等效推导。
- 1 分。第一种情况给出 $1/g_m=500\ \Omega$ 且第二种情况正确，或有轻微算术错误。
- 0 分。第一种情况正确，但第二种情况给出约 $500\ \Omega$，遗漏漏极负载的影响。
- −2 分。断言两种情况均有 $R_i=1/g_m$ 且声称 $R_D$ 没有影响，断言 $R_i=r_o$，擅自引入 $g_{mb}$ 并使用 $R_i=1/(g_m+g_{mb})$，或因公式错误而算错 $g_m$（例如得到 $1\ \mathrm{mA/V}$ 或 $4\ \mathrm{mA/V}$）。
