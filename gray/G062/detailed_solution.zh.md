# 详细解答 - G062

### 第 1 步 · 漏极电流与栅源电压

图 1 中，NMOS 的漏极接 $V_{DD}=5\,\mathrm V$，输出为源极对地电压。电阻 $R$ 和理想的 $200\,\mu\mathrm A$ 下拉电流源都接在输出节点与地之间。电流源从输出节点向地抽取电流，因此由直流基尔霍夫电流定律（KCL）得到

$$
I_D=200\,\mu\mathrm A+\frac{V_O}{R}.
$$

$R\to\infty$ 时，电阻支路开路，故 $I_D=200\,\mu\mathrm A$。忽略体效应，得 $V_t=V_{t0}=0.7\,\mathrm V$。先假设晶体管工作在饱和区，使用题给的 $\lambda=0$ 时的平方律

$$
I_D=\frac{\mu_nC_{ox}}{2}\frac WL(V_{GS}-V_t)^2.
$$

晶体管导通时，过驱动电压 $V_{GS}-V_t$ 为正，因此取正平方根：

$$
V_{GS}=V_t+\sqrt{\frac{2I_D}{\mu_nC_{ox}(W/L)}}
=0.700\,\mathrm V+\sqrt{\frac{2(200\,\mu\mathrm A)}{(90\,\mu\mathrm{A/V^2})(10)}}
=1.367\,\mathrm V.
$$

### 第 2 步 · 直流输出电压与工作区检查

求直流工作点时，将小信号输入 $v_i$ 置零，栅极电压等于 $3\,\mathrm V$ 的偏置电压。由 $V_{GS}=V_G-V_O$ 得

$$
V_O=V_G-V_{GS}=3\,\mathrm V-1.367\,\mathrm V=1.633\,\mathrm V.
$$

导通的 NMOS 进入饱和区的判据为 $V_{DS}\ge V_{GS}-V_t$。本题中，$V_{DS}=V_{DD}-V_O\approx3.37\,\mathrm V$，正的过驱动电压为 $V_{GS}-V_t\approx0.667\,\mathrm V$。因此该工作点满足饱和区假设。

### 第 3 步 · 小信号增益

跨导 $g_m$ 是漏极电流在偏置点对 $V_{GS}$ 的导数。对饱和区平方律求导，再用第 1 步的偏置关系，得到

$$
g_m=\mu_nC_{ox}\frac WL(V_{GS}-V_t)
=\sqrt{2\mu_nC_{ox}\frac WL I_D}
=\sqrt{2(90\,\mu\mathrm{A/V^2})(10)(200\,\mu\mathrm A)}
=0.60\,\mathrm{mA/V}.
$$

电源电压固定，故漏极为交流地，且 $v_{gs}=v_i-v_o$。忽略体效应，晶体管流入源极节点的受控电流为 $g_m(v_i-v_o)$。令 $R_{\mathrm{eff}}$ 为 $R$、下拉电流源的输出电阻和晶体管输出电阻 $r_o$ 的并联等效电阻。由 KCL，流入源极节点的受控电流等于流经该等效电阻的流出电流：

$$
g_m(v_i-v_o)=\frac{v_o}{R_{\mathrm{eff}}}
\quad\Rightarrow\quad
\frac{v_o}{v_i}=\frac{g_mR_{\mathrm{eff}}}{1+g_mR_{\mathrm{eff}}}.
$$

电阻支路开路，理想下拉电流源无小信号电流，而 $\lambda=0$ 使 $r_o$ 为无穷大。因此 $R_{\mathrm{eff}}\to\infty$，节点方程化为 $g_m(v_i-v_o)=0$。该偏置点的 $g_m>0$，所以 $v_o=v_i$。

$$
V_O\approx1.63\,\mathrm V,\qquad \frac{v_o}{v_i}=+1.
$$
