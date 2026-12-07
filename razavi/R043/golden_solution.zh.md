# 参考答案 - R043

## 参考答案

取 $C_{ox}=3.84\,\mathrm{fF/\mu m^2}$、$\mu_n C_{ox}\approx134.3\,\mathrm{\mu A/V^2}$，栅源、栅漏交叠对称，每侧单位宽度的交叠电容为 $C_{\mathrm{ov}}=0.4\,\mathrm{fF/\mu m}$。若 $0.50\,\mu\mathrm m$ 为绘制长度，按 $L_D=0.08\,\mu\mathrm m$ 得 $L_{\mathrm{eff}}=L-2L_D=0.34\,\mu\mathrm m$。另一种约定直接取 $0.50\,\mu\mathrm m$ 为有效长度。表中用 $I_D=1\,\mathrm{mA}$ 的一阶平方律跨导和短路电流增益估算 $f_T$。源、漏接交流地时，$C_{GS}$ 和 $C_{GD}$ 都产生输入电流。

令 $E=1.5\,\mu\mathrm m$ 为源／漏区的最小横向尺寸。共用漏区面积为 $A_D=WE/2=37.5\,\mu\mathrm m^2$，两个源区总面积为 $A_S=WE=75\,\mu\mathrm m^2$。扣除临栅边后，$P_D=2E=3\,\mu\mathrm m$，$P_S=W+4E=56\,\mu\mathrm m$。结电容以零偏值为基准。

| 量 | 模型 | 计入侧向扩散，$L_{\mathrm{eff}}=0.34\,\mu\mathrm m$ | 直接采用给定长度，$L_{\mathrm{eff}}=0.50\,\mu\mathrm m$ |
| --- | --- | --- | --- |
| $C_{GS}$ | $\tfrac23 WL_{\mathrm{eff}}C_{ox}+WC_{\mathrm{ov}}$ | 63.5 fF | 84.0 fF |
| $C_{GD}$ | $WC_{\mathrm{ov}}$ | 20.0 fF | 20.0 fF |
| $C_{GB}$ | 反型层屏蔽 | $\approx 0$ fF | $\approx 0$ fF |
| $C_{DB0}$ | $A_DC_j+P_DC_{jsw}$ | 21.0 fF | 21.0 fF |
| $C_{SB0}$ | $A_SC_j+P_SC_{jsw}$ | 42.2 fF | 42.2 fF |
| $g_m$ | $\sqrt{2\,\mu_nC_{ox}(W/L_{\mathrm{eff}})I_D}$ | 6.28 mS | 5.18 mS |
| $f_T$ | $\frac{g_m}{2\pi(C_{GS}+C_{GD})}$ | $\approx 12.0$ GHz | $\approx 7.94$ GHz |
| 反偏结电容 $C_J(V_R)$ | $\frac{A\,C_j}{(1+V_R/P_B)^{M_J}}+\frac{P\,C_{jsw}}{(1+V_R/P_B)^{M_{JSW}}}$ | $V_R=V_{DB}$ 或 $V_{SB}$ | $V_R=V_{DB}$ 或 $V_{SB}$ |

其中 $C_j=0.56\,\mathrm{fF/\mu m^2}$、$C_{jsw}=0.0035\,\mathrm{fF/\mu m}$、$P_B=0.9\,\mathrm V$、$M_J=0.45$、$M_{JSW}=0.2$。折算反偏结电容时，$A$ 和 $P$ 取对应结的面积和周长。若各扩散区四边全计，则 $C_{DB0}=21.2\,\mathrm{fF}$、$C_{SB0}=42.4\,\mathrm{fF}$。

## 评分说明

+2：始终采用两种有效长度约定中的同一种，正确求出栅电容与折叠结电容，并在 $f_T$ 分母中计入 $C_{GD}$。相应结果容差为 ±5%，接受两种侧壁计法，也接受略去很小的侧壁项。明确给出物理合理的反偏并一致折算，也可得满分。

+1：有一项小算术错误，或电容各项正确，但只用 $C_{GS}$ 求 $f_T$，两种长度分别得到约 15.8 或 9.8 GHz。

0：颠倒折叠版图的源漏几何，例如把外侧两个区域计入漏区而得到约 42 fF 的 $C_{DB0}$。

−2：完全漏掉交叠电容，得到 $C_{GD}=0$，或把结电容计入 $f_T$ 分母。
