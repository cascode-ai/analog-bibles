# 详细步骤 - G057

### 第 1 步 — 偏置点处的小信号模型

图 1 中，输入接发射极，基极接地，输出取自集电极。直流电源 $V_{CC}$ 在小信号电路中为交流地，因此 $R_C$ 将集电极接至交流地。在给定偏置点采用正向放大区的混合 $\pi$ 模型。忽略 $r_b$ 后，内部基极直接接地。忽略 $r_o$ 后，省去集电极与发射极之间的电阻支路。

在正向放大区，$I_C$ 随 $V_{BE}$ 指数变化，因此晶体管的跨导为该关系在偏置点处的斜率。基极与发射极之间的小信号电阻 $r_\pi$ 由电流增益 $\beta_0$ 求得。
$$
g_m=\left.\frac{\partial I_C}{\partial V_{BE}}\right|_{\mathrm{bias}}
=\frac{I_C}{V_T}
=\frac{250\ \mu\mathrm A}{26\ \mathrm{mV}}
\approx 9.615\ \mathrm{mA/V},\qquad
r_\pi=\frac{\beta_0}{g_m}
\approx\frac{200}{9.615\ \mathrm{mA/V}}
\approx 20.8\ \mathrm{k\Omega}.
$$

令 $v_i$ 和 $v_o$ 分别为发射极、集电极对地的信号电压。$r_\pi$ 两端的基射信号电压为 $v_{be}=v_b-v_i=-v_i$。受控源电流 $i_c=g_mv_{be}$ 以从集电极流向发射极为参考正方向。

### 第 2 步 — 输入电阻

在发射极施加测试电压 $v_i$，令 $i_i$ 为从测试源流入放大器的电流。由发射极流向接地基极的电流为 $v_i/r_\pi$。按 $i_c$ 由集电极指向发射极的参考方向，在发射极列写基尔霍夫电流方程，得到
$$
i_i+i_c=\frac{v_i}{r_\pi}
\qquad\Longrightarrow\qquad
i_i=\frac{v_i}{r_\pi}-g_mv_{be}
=\left(\frac{1}{r_\pi}+g_m\right)v_i.
$$

代入 $1/r_\pi=g_m/\beta_0$，并定义 $\alpha_0=\beta_0/(\beta_0+1)$，得到输入电阻
$$
R_i=\frac{v_i}{i_i}
=\frac{1}{g_m+1/r_\pi}
=\frac{\beta_0}{\beta_0+1}\frac{1}{g_m}
=\frac{\alpha_0}{g_m}.
$$

因此 $R_i=(200/201)(26\ \mathrm{mV}/250\ \mu\mathrm A)\approx 103.5\ \Omega$。由于 $1/r_\pi=g_m/200$，输入电导主要由 $g_m$ 项决定，所以可取近似值 $R_i\approx 1/g_m=104\ \Omega$。

### 第 3 步 — 跨导

将输出端对交流地短路，以求短路跨导。此时 $v_o=0$，$R_C$ 两端均为交流地，电阻中没有信号电流。令 $i_o$ 为放大器送入外部短路支路的电流。在集电极列写基尔霍夫电流方程，得到 $i_o+i_c=0$，因此
$$
G_m=\left.\frac{i_o}{v_i}\right|_{v_o=0}
=\frac{-g_mv_{be}}{v_i}
=g_m\approx 9.62\ \mathrm{mA/V}.
$$

移除外部短路且输出空载时，集电极电压为 $v_o=-R_Ci_c=g_mR_Cv_i$。$v_i$ 为正时，流入集电极的电流减小，$v_o$ 上升。空载电压增益为 $g_mR_C\approx 96.2\ \mathrm{V/V}$。

### 第 4 步 — 输出电阻

测量输出电阻时，先令输入电压为零。此时 $v_{be}=0$，受控源电流为零。省去 $r_o$ 支路后，测试电压 $v_o$ 只会通过 $R_C$ 向电路送入电流。令该电流为 $i_{\mathrm{test}}$，得到
$$
i_{\mathrm{test}}=\frac{v_o}{R_C},\qquad
R_o=\frac{v_o}{i_{\mathrm{test}}}=R_C=10\ \mathrm{k\Omega}.
$$
