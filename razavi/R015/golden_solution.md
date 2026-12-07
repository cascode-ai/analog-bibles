# Golden Solution - R015

## Reference answer

Source and bulk are grounded, $V_{GS}=V_X$, $V_{DS}=V_D$. Drain KCL gives $V_D=V_X+R_1(I_1-I_X)$. For $V_X\le0.7\,\mathrm V$, $I_X=g_m=0$ and $V_D=V_X+I_1R_1$. In conduction solve:

$$u=V_X-0.7\,\mathrm V,\quad d=V_D,\quad F=1+\lambda d,\quad \lambda=0.1\,\mathrm{V}^{-1},\quad\beta=\mu_nC_{ox}W/L,$$
$$I_X=I_1+\frac{V_X-d}{R_1}=\begin{cases}\beta u^2F/2,&d\ge u>0,\\
\beta(ud-d^2/2)F,&0<d<u,\end{cases}\quad
g_m=\begin{cases}\beta uF,&d\ge u>0,\\\beta dF,&0<d<u.\end{cases}$$

Set $d=u$ in KCL to obtain the unchanged boundary current and new cubic boundary equation:

$$I_B=I_1+\frac{0.7\,\mathrm V}{R_1},\quad
\frac{\beta}{2}u_B^2(1+\lambda u_B)=I_B,\quad V_{X1}=0.7\,\mathrm V+u_B.$$

If $V_{X1}>3\,\mathrm V$, no triode segment occurs in the sweep. Compare $g_{m,B}=\beta u_B(1+\lambda u_B)$ with $G_1=1/R_1$: greater gives subsequent decrease, less gives increase, equality gives a constant triode segment.

Use one illustrative example throughout: $I_1=0.2\,\mathrm{mA}$, $R_1=1\,\mathrm{k\Omega}$, $\beta=2\,\mathrm{mA/V^2}$. With $I_B=0.90000\,\mathrm{mA}$, the cubic gives $u_B=0.90833\,\mathrm V$, hence $V_{X1}=1.60833\,\mathrm V$ and $g_{m,B}=1.98167\,\mathrm{mS}$. Maximum drain voltage is about 1.12472 V, leaving about 1.87528 V from 3 V; plots assume this suffices.

Supply compliance requires $V_{DD}-V_D\ge V_{\mathrm{head,min}}$, with minimum headroom set by implementation. Check endpoints, turn-on and interior drain maxima where $g_mR_1=1$; $V_D<V_{DD}$ alone does not guarantee compliance.

![Solution curves](/q/R015/solution-r015.svg)

![Solution curves](/q/R015/solution-r015-gm.svg)

## Grading notes

+2: Correct cutoff, λ-dependent load and boundary equations, increasing current, transconductance trend based on its computed boundary value, and compliance caveat. λ=0 is an identified qualitative approximation only.

+1: Main relations correct but boundary or conditions incomplete.

0: Wrong region transition.

-2: $I_X$ held at $I_1$ or reversed polarity.
