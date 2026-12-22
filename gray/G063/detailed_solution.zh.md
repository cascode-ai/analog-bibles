# 详细解答 - G063

图 1 中，漏极接 $V_{DD}=5\,\mathrm V$，栅极由叠加在 $3\,\mathrm V$ 偏置上的 $v_i$ 驱动，源极为输出节点。$200\,\mu\mathrm A$ 电流下拉源和 $R$ 都从输出节点接到地。题设指定衬底接地，故 $V_{SB}=V_O$，阈值电压随输出电压变化。

### 第 1 步 — 由偏置电流求过驱动电压

$R\to\infty$ 时，电阻支路无电流。由源极节点的基尔霍夫电流定律可得 $I_D=200\,\mu\mathrm A$。先按饱和区计算，取题设的 $\lambda=0$，采用给定的平方律。定义过驱动电压 $V_{\mathrm{OV}}\equiv V_{GS}-V_t$，得到

$$
I_D=\frac{\mu_n C_{ox}}{2}\frac WL V_{\mathrm{OV}}^2,\qquad
V_{\mathrm{OV}}=\sqrt{\frac{2I_D}{\mu_n C_{ox}(W/L)}}
=\sqrt{\frac{2(200\,\mu\mathrm A)}{(90\,\mu\mathrm{A/V^2})(10)}}
=0.6667\,\mathrm V.
$$

晶体管导通，故取正根。固定的电流决定过驱动电压。体效应决定阈值电压，过驱动电压与阈值电压之和为 $V_{GS}$。

### 第 2 步 — 求输出偏置并检验饱和条件

栅极直流电压为 $V_G=3\,\mathrm V$，因此 $V_{GS}=V_G-V_O$。衬底接地，偏置方程为

$$
V_O=V_G-V_{\mathrm{OV}}-V_t,\qquad
V_t=V_{t0}+\gamma\left(\sqrt{2\phi_f+V_O}-\sqrt{2\phi_f}\right).
$$

为消去根式，令 $w=\sqrt{2\phi_f+V_O}$，于是 $V_O=w^2-2\phi_f$。代入得到

$$
w^2+\gamma w-\left(V_G-V_{\mathrm{OV}}-V_{t0}+2\phi_f+\gamma\sqrt{2\phi_f}\right)=0.
$$

代入题给参数，方程化为 $w^2+(0.19\,\mathrm{V}^{1/2})w-2.39173\,\mathrm V=0$。由于 $w$ 是平方根，用求根公式取正根 $w\approx1.45444\,\mathrm{V}^{1/2}$。回代得到

$$
\begin{aligned}
V_O&=w^2-2\phi_f\approx1.505\,\mathrm V,\\
V_t&=V_{t0}+\gamma(w-\sqrt{2\phi_f})\approx0.828\,\mathrm V.
\end{aligned}
$$

体效应使阈值升高约 $0.128\,\mathrm V$。过驱动电压固定，因此输出偏置电压下降相同的量。算得 $V_{\mathrm{OV}}>0$，且 $V_{DS}=V_{DD}-V_O\approx3.495\,\mathrm V>V_{\mathrm{OV}}$，验证了器件处于饱和区。

### 第 3 步 — 求小信号跨导

固定 $V_{SB}$ 时，对平方律电流关于 $V_{GS}$ 求导，得到栅极跨导

$$
g_m=\mu_n C_{ox}\frac WL V_{\mathrm{OV}}
=(90\,\mu\mathrm{A/V^2})(10)(0.6667\,\mathrm V)
\approx0.600\,\mathrm{mA/V}.
$$

固定 $V_{GS}$ 时，阈值升高会使过驱动电压等量减小。又因 $V_{BS}=-V_{SB}$，两次符号反转给出体跨导 $g_{mb}=g_m\,dV_t/dV_{SB}$。对阈值公式求导，并在第 2 步所得的工作点求值，

$$
\chi\equiv\frac{g_{mb}}{g_m}
=\frac{\gamma}{2\sqrt{2\phi_f+V_{SB}}}
=\frac{0.19\,\mathrm{V}^{1/2}}{2(1.45444\,\mathrm{V}^{1/2})}
\approx0.0653,\qquad
g_{mb}=\chi g_m\approx39.2\,\mu\mathrm{A/V}.
$$

### 第 4 步 — 列出源极的小信号节点方程

栅极电压增量为 $v_i$，源极电压增量为 $v_o$，衬底为交流地。因此 $v_{gs}=v_i-v_o$，$v_{bs}=-v_o$。理想电流下拉源没有电流增量，且 $R\to\infty$ 时电阻支路开路。由基尔霍夫电流定律，晶体管的小信号电流 $i_d$ 为零。由于 $\lambda=0$，电流表达式中没有漏源电导项，于是

$$
i_d=g_m v_{gs}+g_{mb}v_{bs}=g_m(v_i-v_o)-g_{mb}v_o=0.
$$

解得小信号增益

$$
\frac{v_o}{v_i}=\frac{g_m}{g_m+g_{mb}}
=\frac{1}{1+\chi}\approx0.939.
$$

源极电压升高时，阈值也随之升高。为保持电流不变，$v_{gs}$ 必须增大，因此输出的升幅小于输入。直流输出为 $V_O\approx1.505\,\mathrm V$，小信号增益为 $v_o/v_i\approx0.939$。
