# 参考答案 - R080

## 参考答案

源极电位 $V_S$ 固定，$V_{SB}=V_S-V_B$。在源体结零偏或反偏的范围内，$V_B$ 越负，阈值越高。令 $V_{ov}=V_{GS}-V_{TH}$、$\beta=\mu_nC_{ox}W/L$。初始饱和要求 $V_{DS}\ge V_{ov0}>0$，其中 $V_{ov0}=V_{GS}-V_{TH}(V_{SB}=V_S)$。此后只要 $V_{ov}>0$，器件就保持饱和。用平方律和一阶输出电阻近似得到

$$
\begin{aligned}
V_{TH}&=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_S-V_B}-\sqrt{2|\phi_F|}\right),\\
V_{B,\mathrm{off}}&=V_S+2|\phi_F|-\left[\sqrt{2|\phi_F|}+\frac{V_{GS}-V_{TH0}}{\gamma}\right]^2,\\
g_m&=\beta V_{ov},\qquad r_O=\frac{2}{\lambda\beta V_{ov}^2},\qquad
g_mr_O=\frac{2}{\lambda V_{ov}}.
\end{aligned}
$$

截止前，$g_m$ 的下降逐渐放缓并趋于零，$r_O$ 和 $g_mr_O$ 则发散。理想截止区内 $g_m=g_{ds}=0$，所以 $r_O$ 形式上为无穷大，$g_mr_O$ 无定义。接地示例取 $V_S=0$，截止点为 $V_{B,\mathrm{off}}\approx-3.343\ \mathrm V$。

![栅跨导 g_m](/q/R080/solution-transconductance.zh.svg)

![输出电阻 r_O](/q/R080/solution-output-resistance.zh.svg)

![本征增益 g_m r_O](/q/R080/solution-intrinsic-gain.zh.svg)

## 评分说明

- +2 分。画出体效应导致的三条曲线及有限负电压处的理想截止。截止前 $g_m$ 降至零，而 $r_O$ 和 $g_mr_O$ 从饱和侧发散。截止区中 $g_m=0$，$r_O$ 形式上为无穷大，$g_mr_O$ 无定义。可用满足初始饱和的任意示例偏置。
- +1 分。三个趋势及体效应解释正确，但未画到截止或未区分单侧极限与截止区。
- 0 分。三个趋势中答对两个。
- −2 分。断言 $g_m$ 增大、$r_O$ 减小、负衬底偏置使 $V_{TH}$ 降低，或 $g_mr_O$ 恒定。

