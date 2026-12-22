# 详细步骤 - G058

### 第 1 步 — 建立输出电阻测试电路

图 1 中基极接地，发射极为输入端，集电极为输出端。求小信号输出电阻时，将独立输入电流源置零。理想电流源置零后等效为开路，因此输入支路的小信号电流为零。按题意将 $R_C$ 视为开路，并忽略 $r_b$ 和 $r_\mu$。

图 2 的 T 模型中，$r_e$ 接在发射极与接地的基极之间。按题意在发射极与集电极之间加入 $r_o$。令 $v_e$ 为发射极对地电压。保留受控源，其电流参考方向由地指向集电极，带符号的电流为 $g_mv_e$。

在集电极与地之间施加测试电压 $v_x$，令 $i_x$ 为测试源流入集电极的电流。测试源所见的电阻为 $R_o=v_x/i_x$。

### 第 2 步 — 建立测试电流与发射极电压的关系

输入支路开路后，经 $r_o$ 流入发射极节点的电流等于经 $r_e$ 流出的电流。对发射极应用基尔霍夫电流定律，得到

$$
\frac{v_x-v_e}{r_o}=\frac{v_e}{r_e}
\quad\Longrightarrow\quad
v_e=v_x\frac{r_e}{r_o+r_e}.
$$

对集电极，取测试电流和受控源电流的参考方向为流入，经 $r_o$ 的电流参考方向为流出。用发射极方程消去 $r_o$ 支路的电流，得到

$$
i_x+g_mv_e=\frac{v_x-v_e}{r_o}
\quad\Longrightarrow\quad
i_x=\frac{v_e}{r_e}-g_mv_e
   =v_e\left(\frac{1}{r_e}-g_m\right).
$$

### 第 3 步 — 用 T 模型的参数关系化简

共射和共基的小信号电流增益分别为 $\beta_0$ 和 $\alpha_0=\beta_0/(\beta_0+1)$。由 $r_e=\alpha_0/g_m$ 和 $r_\pi=\beta_0/g_m$，可将测试电流式中的差值化简为

$$
\frac{1}{r_e}
=\frac{g_m}{\alpha_0}
=g_m+\frac{g_m}{\beta_0}
=g_m+\frac{1}{r_\pi},
\qquad
i_x=\frac{v_e}{r_\pi}.
$$

由于 $g_mv_e=\alpha_0(v_e/r_e)$，从集电极流经 $r_o$ 的电流中，比例为 $\alpha_0$ 的部分由受控源提供。余下比例为 $1-\alpha_0$ 的部分由测试源提供，其大小等于基极端的小信号电流大小。两项电流相减使测试电流较小，因而输出电阻较高。

### 第 4 步 — 计算输出电阻

将第 2 步的发射极电压代入 $i_x=v_e/r_\pi$，再用 $r_\pi/r_e=\beta_0/\alpha_0=\beta_0+1$，得到

$$
R_o=\frac{v_x}{i_x}
=\frac{r_\pi(r_o+r_e)}{r_e}
=(\beta_0+1)(r_o+r_e)
=(\beta_0+1)r_o+r_\pi.
$$

当 $r_o\gg r_e$ 时，$R_o\approx(\beta_0+1)r_o$。若同时满足 $\beta_0\gg1$，则 $R_o\approx\beta_0r_o$。

例如，取集电极偏置电流 $I_C=250\,\mu\mathrm{A}$、厄利电压 $V_A=130\,\mathrm{V}$ 和 $\beta_0=200$。由厄利效应的常用近似式 $r_o\approx V_A/I_C$ 得到 $r_o\approx(130\,\mathrm{V})/(250\,\mu\mathrm{A})=520\,\mathrm{k}\Omega$。在 $r_e\ll r_o$ 的条件下，按上文的第一层近似得到 $R_o\approx201(520\,\mathrm{k}\Omega)\approx105\,\mathrm{M}\Omega$。
