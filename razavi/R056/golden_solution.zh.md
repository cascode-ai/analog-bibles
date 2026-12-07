# 参考答案 - R056

## 参考答案

由表 2.1 得 $C_{ox}\simeq3.837\,\mathrm{fF/\mu m^2}$、$\mu_nC_{ox}\simeq134.29\,\mathrm{\mu A/V^2}$。导通饱和条件与一阶定尺寸下界为：

$$0<V_{ov}\le0.4\,\mathrm V,\qquad
W/L_{\mathrm{eff}}\ge46.54,\qquad
\lambda\le0.1\,\mathrm{V^{-1}}.$$

在 $V_{DS}=0.4\,\mathrm V$ 处计入 CLM，宽长比下界为 44.75，$r_O=20.8\,\mathrm{k\Omega}$，一阶则为 $20\,\mathrm{k\Omega}$。取对称交叠 $C_{ov}=0.4\,\mathrm{fF/\mu m}$、漏区四边全计：

$$C_{GS}=\tfrac23WL_{\mathrm{eff}}C_{ox}+WC_{ov},\quad
C_{GD}=WC_{ov},\quad A_D=WE/2,\quad P_D=W+2E,$$

$$C_{DB}(V_{DB})=
\frac{A_DC_j}{(1+V_{DB}/V_j)^{m_j}}+
\frac{P_DC_{jsw}}{(1+V_{DB}/V_j)^{m_{jsw}}},$$

其中 $C_j=0.56\,\mathrm{fF/\mu m^2}$、$C_{jsw}=0.0035\,\mathrm{fF/\mu m}$、$V_j=0.9\,\mathrm V$、$m_j=0.45$、$m_{jsw}=0.2$。

按教材 0.5-μm 长度惯例，取 $L_{\mathrm{eff}}=0.5\,\mathrm{\mu m}$，得到下表的一阶最小面积设计；CLM 列保留相同长度。题表本身未印出 $\lambda(L_{\mathrm{eff}})$ 参考标定。

| 物理量 | 一阶 | 同长度下含 CLM |
|---|---|---|
| $W$（$\mathrm{\mu m}$） | 23.27 | 22.38 |
| $C_{GS},C_{GD}$（fF） | 39.1, 9.31 | 37.6, 8.95 |
| $C_{DB}(0)$（fF） | 19.7 | 18.9 |
| $C_{DB}(0.4\,\mathrm V)$（fF） | 16.7 | 16.0 |

## 评分说明

- +2：路线 A：采用教材 $L_{\mathrm{eff}}=0.5\,\mathrm{\mu m}$ 惯例、$V_{ov}=0.4\,\mathrm V$、$W\simeq22.3$–$23.4\,\mathrm{\mu m}$，电容计算自洽；$C_{DB}$ 取零偏 $18.8$–$19.8\,\mathrm{fF}$ 或 0.4 V 反偏 $16.0$–$16.8\,\mathrm{fF}$ 均可。或路线 B：指出未印出长度标定，给出正确的过驱动、宽长比、阻抗约束及折叠电容公式，或有依据且满足指标的带裕量设计。两路线均可满分，不强制其中一条；手算取 $134\,\mathrm{\mu A/V^2}$、$3.84\,\mathrm{fF/\mu m^2}$ 不扣分。
- +1：定尺寸或约束与电容方法整体正确，仅一处算术、单位或电容项错误。
- 0：仅尺寸约束或仅电容公式正确。
- −2：实质物理或几何错误，如误用 $V_{DS}\ge V_{GS}$ 判饱和、$r_O=\lambda/I_D$，或将共享漏区面积写成 $WE$。不因有依据的长度、偏置、周长或裕量口径导致数值不同而扣分。
