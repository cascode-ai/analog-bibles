# 参考答案 - R029

## 参考答案


$V_X(0)=1\,\mathrm V$、原下端节点 $V_S(0)=3\,\mathrm V$，因此 X 是有效源极。电荷从 $C_2$ 流向 $C_1$：$V_X$ 上升、$V_S$ 下降，图示 $I_X<0$ 并向零增加。取 $\beta=\mu_nC_{ox}(W/L)$，计入题给体效应和 $\lambda=0.1\,\mathrm{V^{-1}}$：

$$I_X(0)=-(0.00682137\,\mathrm{V^2})\beta,\qquad
C_1(V_X-1\,\mathrm V)=C_2(3\,\mathrm V-V_S).$$

令 $c+V_{TH}(c)=2\,\mathrm V$，得 $c=1.09181495\,\mathrm V$。记 $r=C_2/C_1$，则

$$r_{crit}=\frac{c-1\,\mathrm V}{3\,\mathrm V-c}=0.04811638.$$

- $r<r_{crit}$：在线性区等压，$V_X=V_S\to(1+3r)/(1+r)\,\mathrm V$。
- $r>r_{crit}$：保持反向饱和，$V_X\to c$、$V_S\to3\,\mathrm V-(c-1\,\mathrm V)/r$。
- 等号时两种极限在 $c$ 重合。

这些是忽略亚阈值和结漏电的理想沟道模型极限。图取 $\beta=1\,\mathrm{mA/V^2}$、$C_1=1\,\mathrm{pF}$。

![V_X 曲线](/q/R029/solution-vx.zh.svg)

![I_X 曲线](/q/R029/solution-ix.zh.svg)

## 评分说明

+2：源漏互换、含题给 λ 的负初始电流、新电荷守恒、X 上升及电容比相关极限正确。+1：方向和机制正确，但缺守恒式或一条分支。0：机制正确但算术错误。−2：断言旧正电流放电、源极接地或旧电容比分界。带符号电流从负值向零增加是正确行为。
