# 详细步骤 - G061

图中的 npn 晶体管接成射极跟随器。信号源通过 $R_S$ 驱动基极，集电极接 $V_{CC}$，发射极驱动接到 $-V_{EE}$ 的 $R_L$。输出 $v_o$ 取发射极对地电压。在题给偏置点附近作小信号分析时，直流偏置源 BIAS 的增量电压为零，两个电源端均为交流地。采用混合 $\pi$ 模型，忽略 $r_b$ 和 $r_o$。

### 第 1 步 — 小信号参数

跨导 $g_m$ 表示基极—发射极电压变化引起的集电极电流变化与该电压变化之比。$r_\pi$ 是基极和发射极之间的小信号电阻。

$$
g_m=\frac{I_C}{V_T}
=\frac{1\ \mathrm{mA}}{26\ \mathrm{mV}}
\approx38.46\ \mathrm{mA/V},
\qquad
r_\pi=\frac{\beta_0}{g_m}
=5.2\ \mathrm{k\Omega}.
$$

### 第 2 步 — 从基极看进去的输入电阻

取流入基极的电流为 $i_b$ 的正方向，令 $v_b$ 为基极对交流地的电压。$r_\pi$ 两端的电压为 $v_{be}=i_b r_\pi$。集电极小信号电流为 $g_m v_{be}=\beta_0 i_b$，所以流出发射极并流经 $R_L$ 的电流为 $(\beta_0+1)i_b$。基极到交流地的电压是 $r_\pi$ 和 $R_L$ 两端压降之和。

$$
v_b=i_b r_\pi+(\beta_0+1)i_bR_L.
$$

输入端口在基极，因此 $R_S$ 在所求看入电阻之外。

$$
R_i=\frac{v_b}{i_b}=r_\pi+(\beta_0+1)R_L
=5.2\ \mathrm{k\Omega}+100.5\ \mathrm{k\Omega}
=105.7\ \mathrm{k\Omega},
$$

其中 $(\beta_0+1)R_L=201(500\ \Omega)=100.5\ \mathrm{k\Omega}$。

### 第 3 步 — 计入 $R_S$ 和 $R_L$ 的电压增益

从信号源看，$R_S$ 与基极输入电阻串联。输出为 $R_L$ 两端的电压，因此

$$
i_b=\frac{v_s}{R_S+R_i},
\qquad
v_o=(\beta_0+1)i_bR_L.
$$

代入 $i_b$ 并使用第 2 步的输入电阻，得到

$$
\frac{v_o}{v_s}
=\frac{(\beta_0+1)R_L}{R_S+r_\pi+(\beta_0+1)R_L}
=\frac{100.5\ \mathrm{k\Omega}}
{5\ \mathrm{k\Omega}+5.2\ \mathrm{k\Omega}+100.5\ \mathrm{k\Omega}}
\approx0.908.
$$

增益为正且略小于 1，因为分母在分子的基础上加了两个正的串联电阻 $R_S$ 和 $r_\pi$。

### 第 4 步 — 计入 $R_L$ 的输出电阻

将理想信号源短路，使 $v_s=0$，此时基极通过 $R_S$ 接交流地。在发射极与交流地之间施加测试电压 $v_x$，取从输出节点流入晶体管发射极的测试电流为 $i_x$。负载支路仍接在输出节点，并有自己的支路电流。

由基极—发射极回路得

$$
v_x+i_b(R_S+r_\pi)=0,
\qquad
i_b=-\frac{v_x}{R_S+r_\pi}.
$$

按上述电流方向，在发射极应用基尔霍夫电流定律，得到 $i_x+i_b+g_m v_{be}=0$。由于 $g_m v_{be}=\beta_0 i_b$，有

$$
i_x=-(\beta_0+1)i_b
=\frac{(\beta_0+1)v_x}{R_S+r_\pi}.
$$

因此，从发射极看入晶体管支路的电阻 $R_e$ 为

$$
R_e=\frac{v_x}{i_x}
=\frac{R_S+r_\pi}{\beta_0+1}
=\frac{10.2\ \mathrm{k\Omega}}{201}
\approx50.75\ \Omega.
$$

测试源还向负载提供 $v_x/R_L$ 的电流。两个支路的端电压均为 $v_x$，所以它们在输出端口并联。

$$
R_o=\frac{v_x}{i_x+v_x/R_L}
=R_e\parallel R_L
\approx50.75\ \Omega\parallel500\ \Omega
\approx46.1\ \Omega.
$$

### 结果

$$
\boxed{R_i=105.7\ \mathrm{k\Omega}},\qquad
\boxed{\frac{v_o}{v_s}\approx0.908},\qquad
\boxed{R_o\approx46.1\ \Omega}.
$$
