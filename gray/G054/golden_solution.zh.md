# 参考答案 - G054

采用晶体管正向放大区的低频混合 π 模型。由于 $r_b=0$ 且发射极接地，$v_{be}=v_i$。直流电源 $V_{CC}$ 为交流地，因此 $R_C$ 和 $r_o$ 均从输出端接到交流地。

- 输入电阻。晶体管的小信号跨导为 $g_m=I_C/V_T=250\ \mu\mathrm{A}/26\ \mathrm{mV}=9.62\ \mathrm{mA/V}$。因此

  $$
  R_i=r_\pi=\frac{\beta_0}{g_m}
  =\frac{200}{9.62\ \mathrm{mA/V}}
  \approx20.8\ \mathrm{k\Omega}.
  $$

- 短路跨导。定义 $i_o$ 为从输出端口流入放大器的小信号电流。$v_o=0$ 时，$R_C$ 和 $r_o$ 均无小信号电流，因此 $i_o=g_mv_i$。

  $$
  G_m=\left.\frac{i_o}{v_i}\right|_{v_o=0}
  =g_m\approx9.62\ \mathrm{mA/V}.
  $$

- 输出电阻。采用厄利效应近似，

  $$
  r_o\approx\frac{V_A}{I_C}
  =\frac{130\ \mathrm{V}}{250\ \mu\mathrm{A}}
  =520\ \mathrm{k\Omega}.
  $$

  当 $v_i=0$ 时，受控源电流为零。

  $$
  R_o=R_C\parallel r_o
  =\frac{R_Cr_o}{R_C+r_o}
  =\frac{20\times520}{20+520}\ \mathrm{k\Omega}
  \approx19.3\ \mathrm{k\Omega}.
  $$

## 评分说明

- +2：三个数值均在 $R_i\approx20.8\ \mathrm{k\Omega}$、$G_m\approx9.62\ \mathrm{mA/V}$、$R_o\approx19.3\ \mathrm{k\Omega}$ 的 ±3% 容差内。
- +1：明确忽略 $r_o$，得到 $R_o=R_C=20\ \mathrm{k\Omega}$，其余结果正确；或有一处算术错误。
- 0：三个量中有两个正确，另一个错误。
- −2（作为事实断言）：使用错误公式，如 $r_\pi=g_m/\beta_0$ 或 $r_\pi=V_T/I_C$（得到 $104\ \Omega$），仅取 $R_o=r_o$（$520\ \mathrm{k\Omega}$，忽略 $R_C$），或 $G_m$ 相差 $\beta_0$ 倍。
