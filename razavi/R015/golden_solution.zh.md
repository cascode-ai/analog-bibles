# 参考答案 - R015

源体接地，$V_{GS}=V_X$、$V_{DS}=V_D$。漏极 KCL 为 $V_D=V_X+R_1(I_1-I_X)$。$V_X\le0.7\,\mathrm V$ 时 $I_X=g_m=0$、$V_D=V_X+I_1R_1$。导通时联立：

$$u=V_X-0.7\,\mathrm V,\quad d=V_D,\quad F=1+\lambda d,\quad \lambda=0.1\,\mathrm{V}^{-1},\quad\beta=\mu_nC_{ox}W/L,$$
$$I_X=I_1+\frac{V_X-d}{R_1}=\begin{cases}\beta u^2F/2,&d\ge u>0,\\
\beta(ud-d^2/2)F,&0<d<u,\end{cases}\quad
g_m=\begin{cases}\beta uF,&d\ge u>0,\\\beta dF,&0<d<u.\end{cases}$$

令 $d=u$，由 KCL 得到不变的边界电流与新的三次边界方程：

$$I_B=I_1+\frac{0.7\,\mathrm V}{R_1},\quad
\frac{\beta}{2}u_B^2(1+\lambda u_B)=I_B,\quad V_{X1}=0.7\,\mathrm V+u_B.$$

若 $V_{X1}>3\,\mathrm V$，扫描内不进入线性区。在线性区比较 $g_{m,B}=\beta u_B(1+\lambda u_B)$ 与 $G_1=1/R_1$：大于则随后下降，小于则上升，相等则恒定。

统一示例取 $I_1=0.2\,\mathrm{mA}$、$R_1=1\,\mathrm{k\Omega}$、$\beta=2\,\mathrm{mA/V^2}$。$I_B=0.90000\,\mathrm{mA}$；三次方程正根 $u_B=0.90833\,\mathrm V$，故 $V_{X1}=1.60833\,\mathrm V$、$g_{m,B}=1.98167\,\mathrm{mS}$。最大漏压约 1.12472 V，3 V 电源留下约 1.87528 V；图假设此裕量足够。

供流器要求 $V_{DD}-V_D\ge V_{\mathrm{head,min}}$，最低裕量由实现决定。检查扫尾、开启点和内部 $g_mR_1=1$ 的漏压极值；仅 $V_D<V_{DD}$ 不足以保证顺从。

![答案曲线](/q/R015/solution-r015.zh.svg)

![答案曲线](/q/R015/solution-r015-gm.zh.svg)

## 评分说明

+2：截止、含 λ 的负载与边界方程正确，电流上升，跨导趋势按实算边界值判断，并交代顺从条件。λ=0 仅为明确说明的定性近似。

+1：主要关系正确但边界或条件不完整。

0：工作区切换错误。

−2：把 $I_X$ 固定为 $I_1$ 或极性颠倒。
