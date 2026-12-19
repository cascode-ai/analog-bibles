由图 2.74 读出 $W=10\ \mu\mathrm m$、$L_{\rm drwn}=1\ \mu\mathrm m$。一阶估算取 $L_{\rm eff}\simeq L_{\rm drwn}-2L_d=0.82\ \mu\mathrm m$，求 $r_o$ 时仍保留表给的耗尽宽度斜率。由 $C_{ox}=\epsilon_{ox}/t_{ox}=4.32\ \mathrm{fF/\mu m^2}$、$k'=\mu_nC_{ox}\approx194\ \mu\mathrm{A/V^2}$，得 $V_{ov}=\sqrt{2I_D/(k'W/L_{\rm eff})}=0.13\ \mathrm V<V_{DS}$，因此采用饱和区模型。

| 参数 | 模型 | 估算值 |
|---|---|---:|
| $g_m$ | $\sqrt{2k'(W/L_{\rm eff})I_D}$ | 308 μA/V |
| $g_{mb}$ | $g_m\gamma/[2\sqrt{2\phi_f+V_{SB}}]$，采用背景掺杂近似 | 11.2 μA/V |
| $r_o$ | $L_{\rm eff}/[I_D(dX_d/dV_{DS})]$ | 2.05 MΩ |
| $C_{gs}$ | $(2/3)WL_{\rm eff}C_{ox}+WC_{ol}$ | 27.1 fF |
| $C_{gd}$ | $WC_{ol}$ | 3.5 fF |

体效应估算使用室温下的 $\gamma=\sqrt{2q\epsilon_{Si}N_A}/C_{ox}=0.094\ \mathrm{V^{1/2}}$ 和 $2\phi_f=2V_T\ln(N_A/n_i)=0.66\ \mathrm V$。在相同沟道长度近似下，若计入表中给出的纵向箱形注入，$g_{mb}$ 约为 15.5 μA/V。

每个结的底面积为 $A_j=10\ \mu\mathrm m^2$、与场氧化层相邻的周长为 $P_j=12\ \mu\mathrm m$。按 $C_j(V_R)=A_jC_{j0}(1+V_R/\psi_0)^{-0.5}+P_jC_{jsw0}(1+V_R/\psi_0)^{-0.4}$，得 $V_{SB}=1\ \mathrm V$ 时 $C_{sb}=11.4\ \mathrm{fF}$，$V_{DB}=V_{DS}+V_{SB}=3\ \mathrm V$ 时 $C_{db}=8.27\ \mathrm{fF}$。

## 评分说明

共七项。

+2：七项均在参考值的 ±10% 内。结电容接受场氧周长 12 μm，或全周长 22 μm（19.8 fF、14.4 fF）。接受是否保留 $(1+\lambda V_{DS})$ 的两种一致处理；有依据地计入纵向箱形注入所得 $g_{mb}\approx15.5$ μA/V 也接受。

+1：五至六项正确。例如结电容仍取零偏值 16.4 fF、$C_{gs}$ 漏掉交叠项，或把 $dX_d/dV_{DS}=0.02$ 直接当作单位为 V⁻¹ 的 $\lambda$ 而得 2.5 MΩ。各受影响的量单独计数。

0：约一半正确，例如 $g_m$、$r_o$、$C_{gs}$、$C_{gd}$ 正确，体效应和结电容错误。

−2（若作为结论断言）：饱和区中 $C_{gs}$ 的沟道项取全 $WLC_{ox}$ 且 $C_{gd}$ 也含沟道项，$g_{mb}>g_m$，错误的 $\lambda$ 使 $r_o$ 相差超过两倍，或单位错误使电容相差十倍。
