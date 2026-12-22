# 参考答案 - G057

## 参考答案

输入接发射极，基极接地，集电极经 $R_C$ 接交流地。采用忽略 $r_b$ 和 $r_o$ 的正向放大区小信号模型，$v_{be}=-v_i$，其中 $v_i$ 为发射极电压。偏置点处有
$$
g_m=\frac{I_C}{V_T}
=\frac{250\ \mu\mathrm A}{26\ \mathrm{mV}}
\approx 9.62\ \mathrm{mA/V},\qquad r_\pi=\frac{\beta_0}{g_m}.
$$

从发射极看入的输入电导为 $g_m+1/r_\pi$，因此
$$
R_i=\frac{1}{g_m+1/r_\pi}
=\frac{\beta_0}{\beta_0+1}\frac{V_T}{I_C}
=\frac{200}{201}\frac{26\ \mathrm{mV}}{250\ \mu\mathrm A}
\approx 103.5\ \Omega.
$$

令 $v_o=0$，则 $R_C$ 中的信号电流为零。流向外部短路支路的电流 $i_o$ 与流入集电极的信号电流互为相反数，因此 $i_o=-g_mv_{be}=g_mv_i$，得到 $G_m=\left.i_o/v_i\right|_{v_o=0}=g_m\approx 9.62\ \mathrm{mA/V}$。

令 $v_i=0$，则 $v_{be}=0$，受控源的电流为零。从集电极看向交流地只有 $R_C$，因此 $R_o=R_C=10\ \mathrm{k\Omega}$。

## 评分说明

- +2 分：$R_i\approx 104\ \Omega$（100–106 Ω，接受 $1/g_m=104\ \Omega$ 的近似），$G_m\approx 9.6\ \mathrm{mA/V}$，且 $R_o=10\ \mathrm{k\Omega}$。
- +1 分：其中一个数值有小误差。
- 0 分：三个数值中有两个正确。
- −2 分：明确断言 $R_i=r_\pi$（20.8 kΩ）或 $R_i=(\beta_0+1)/g_m$，$G_m=\alpha_0g_m/\beta_0$ 或类似表达式（其中 $\alpha_0=\beta_0/(\beta_0+1)$），或在忽略 $r_o$ 的条件下给出 $R_o\ne R_C$。
