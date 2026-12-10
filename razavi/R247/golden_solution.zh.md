# 参考答案 - R247

## 参考答案

令两只相同 NMOS 的跨导系数均为 $\beta=\mu_n C_{ox}(W/L)$，$I_1$ 为 $M_1$ 的漏极电流，并取两管衬底均接地、表 2.1 参数为 $V_{TH0}=0.7\ \mathrm V$、$\gamma=0.45\ \mathrm{V}^{1/2}$、$2|\phi_F|=0.9\ \mathrm V$。作一阶草图时先忽略沟道长度调制（$\lambda=0$）：两节点在 $0\le V_{DD}\le V_{TH0}=0.7\ \mathrm V$ 时均跟随电源。导通后，$V_X$ 沿电阻负载的二极管曲线上升，$V_Y$ 上升更快，且 $V_X<V_Y<V_{DD}$。$M_1$ 的源衬电压和体效应阈值分别为 $V_{SB1}$、$V_{TH1}$。

$$
V_{SB1}=R_2I_1,\qquad
V_{TH1}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{SB1}}-\sqrt{2|\phi_F|}\right).
$$

$$
V_X=V_{TH0}+\frac{\sqrt{1+2\beta R_1(V_{DD}-V_{TH0})}-1}{\beta R_1},
\qquad V_{DD}>V_{TH0}=0.7\ \mathrm V .
$$
$$
V_X=V_{SB1}+V_{TH1}+\sqrt{2I_1/\beta},\qquad V_Y=V_{DD}-R_1I_1.
$$

若计入表 2.1 中的沟道长度调制（$\lambda=0.1\ \mathrm{V}^{-1}$），$V_Y$（以及 $V_X$）仅略微降低，但 $V_X<V_Y<V_{DD}$ 与 $M_1$ 全程饱和仍严格成立。

![两节点电压的电源扫描](/q/R247/solution-voltage-sweep.zh.svg)

## 评分说明

- +2：两节点在 0.7 V 之前均跟随电源。此后 $V_X$ 沿电阻负载的二极管曲线缓慢上升。源极负反馈和体效应减小 $M_1$ 的电流，因此 $V_Y>V_X$ 且继续上升，算例中大致为直线。$M_1$ 保持饱和。
- +1：$V_Y>V_X$ 的次序正确，但 $V_Y$ 斜率错误，例如画成水平线。
- 0：$V_X$ 正确，但取 $V_Y=V_X$。
- -2（断言为事实时）：给出 $V_Y<V_X$、$M_1$ 处于线性区，或 $V_Y$ 随电源升高而下降。
