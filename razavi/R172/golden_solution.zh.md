# 参考答案 - R172

## 参考答案

按教材第 4 章常规直流摆幅模型（忽略沟道长度调制 $\lambda=0$，NMOS 衬底接地、PMOS 衬底接 $V_{DD}$）及表 2.1（$C_{ox}=\varepsilon_{ox}/t_{ox}\approx 3.84\ \mathrm{fF/\mu m^2}$，$\mu_nC_{ox}\approx 134\ \mu\mathrm{A/V^2}$，$\mu_pC_{ox}\approx 38.4\ \mu\mathrm{A/V^2}$），允许的输入共模范围约为 1.23–2.32 V。令 $\beta=\mu C_{ox}(W/L)$，当支路电流为 $I_{SS}/2$ 时，$V_{ov1}\approx0.193$ V。

$$V_{ov}=\sqrt{2I_D/\beta},\qquad V_X=V_{DD}-|V_{THP}|-\sqrt{2(I_{SS}/2)/\beta_p}\approx1.393\ \mathrm{V}.$$

分别用两个边界处的源极电位计算含体效应的阈值。

| 界限 | 边界条件 | 输入共模电平 |
|---|---|---|
| 下限 | $V_P=V_{ov,SS}=0.273$ V，$V_{TH1}(V_P)\approx0.761$ V | $V_P+V_{ov1}+V_{TH1}\approx1.23$ V |
| 上限 | $V_P=V_X-V_{ov1}\approx1.200$ V，$V_{TH1}(V_P)\approx0.925$ V | $V_X+V_{TH1}\approx2.32$ V |

忽略体效应时，下限为 1.17 V，上限为 2.09 V。

## 评分说明

两个界限权重相同。

- +2：在教材常规 $\lambda=0$ 直流模型下计入体效应，分别用 $V_{GS1}+V_{ov,SS}$ 和 $V_{DD}-|V_{GS3}|+V_{TH1}$ 得到下限 1.22–1.24 V、上限 2.30–2.33 V；若在直流偏置方程中自洽保留表 2.1 的 $\lambda$（得到约 1.21 V 和 2.43 V），同样给 +2。
- +1：忽略体效应（得 1.17 V 和 2.09 V），其余推理正确，或有一处错误。
- 0：一个界限正确。
- -2（断言为事实时）：将上限取为 $V_{DD}$ 或漏计负载过驱动而取 $V_{DD}-|V_{THP}|+V_{TH}$，求下限时忽略尾管电压余度（得约 0.89–0.95 V），或用 $\mu_nC_{ox}$ 计算二极管压降。
