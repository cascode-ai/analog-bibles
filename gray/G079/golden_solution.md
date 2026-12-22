# Golden solution — G079

## Reference answer

### Half-circuit model

Use $g_m v_{gs}$ in parallel with $r_{ok}$ for transistor $M_k$, with the supply at AC ground and body effect neglected. Let $i_k$ be positive from drain to source, $R=R_1=R_2$, $v_t$ be the shared source voltage, and $G_t=1/r_{\text{tail}}$. The branch and tail equations are

$$
\begin{aligned}
i_k&=g_m(v_{ik}-v_t)+\frac{v_{ok}-v_t}{r_{ok}}
=a_kv_{ik}-b_kv_t,\qquad v_{ok}=-Ri_k,\\
a_k&=\frac{g_mr_{ok}}{r_{ok}+R},\qquad b_k=\frac{1+g_mr_{ok}}{r_{ok}+R},\\
i_1+i_2&=G_tv_t.
\end{aligned}
$$

Write $S=a_1+a_2$, $B=b_1+b_2$, $\delta a=a_1-a_2$, $\delta b=b_1-b_2$, and $D=B+G_t$. The tail equation gives $v_t/v_{id}=\delta a/(2D)$ under pure differential excitation and $v_t/v_{ic}=S/D$ under pure common-mode excitation. The outputs are $v_{od}=-R(i_1-i_2)$ and $v_{oc}=-RG_tv_t/2$.

### Gains at $r_{\text{tail}}=1\ \mathrm{M\Omega}$

The given branch values yield $D=1.96570\ \mathrm{mS}$, $\delta a=3.845\times10^{-7}\ \mathrm{S}$, and the tail ratios $\delta a/(2D)=9.78\times10^{-5}$ and $S/D=0.99750$. For example, $A_{dm-cm}=-(10\ \mathrm{k\Omega})[1/(2\times1\ \mathrm{M\Omega})](9.78\times10^{-5})$.

| Input | Gain from the branch and tail equations | Value (V/V) |
|---|---|---:|
| Differential | $A_{dm}=-R[S/2-\delta b\,\delta a/(2D)]$ | $-9.804$ |
| Differential | $A_{dm-cm}=-(RG_t/2)\,\delta a/(2D)$ | $-4.89\times10^{-7}$ |
| Common mode | $A_{cm}=-(RG_t/2)\,S/D$ | $-4.99\times10^{-3}$ |
| Common mode | $A_{cm-dm}=-R(\delta a-\delta b\,S/D)$ | $-3.93\times10^{-4}$ |

### Ideal tail current source

Set $G_t=0$ and $D=B$. The fixed sum $i_1+i_2=0$ gives $A_{cm}=A_{dm-cm}=0$. The formula for $A_{dm}$ still gives $-9.804\ \mathrm{V/V}$ to the precision shown. With $\bar r_o=(r_{o1}+r_{o2})/2$ and $\Delta r_o=r_{o1}-r_{o2}$, the remaining conversion is

$$
A_{cm-dm}=-\frac{2R(a_1b_2-a_2b_1)}{B}
\approx-\frac{R\Delta r_o}{(\bar r_o+R)(\bar r_o+1/g_m)}
\approx-3.91\times10^{-4}\ \mathrm{V/V}.
$$

Here $v_t/v_{ic}=S/B\approx0.9980$. The source swing changes the drain-to-source voltages, and the unequal $r_o$ values produce a differential current even with the sum fixed.

## Grading notes

Grade the four gains and the ideal-tail conclusion. All numerical gains are in V/V.

- +2 — Accept $A_{dm}$ in $[-10,-9.8]$, including $-10$ from the $\bar r_o\gg R$ approximation for $A_{dm}$, and $A_{cm}\approx-0.005$. Require $A_{cm-dm}$ to have the negative sign and be within 10% of $-3.9\times10^{-4}$. Accept $|A_{dm-cm}|$ below about $10^{-5}$ or a statement that it is negligible. In the ideal-tail limit, $A_{dm}$ stays approximately the same, $A_{cm}$ and $A_{dm-cm}$ go to zero, and $A_{cm-dm}$ stays near $-3.9\times10^{-4}$.
- +1 — A single sign or calculation slip with the rest correct, such as reversing the finite-tail sign of $A_{cm-dm}$ while getting its magnitude and ideal-tail conclusion right. Apply the model-error rule below when the slip comes from an incorrect model.
- 0 — About half correct, or a model error affecting only one result even when the rest are correct. Examples include claiming $A_{cm-dm}\to0$ with the finite-tail values correct, or incorrectly computing $A_{dm-cm}$ while getting the other parts right. The latter includes using $-g_m\Delta r_o/4=-2.5$, or grounding the differential tail and omitting the coupling between halves to obtain about $-9.6\times10^{-4}$.
- −2 — Most gains are wrong, or the student misses the conversion caused by $r_o$ mismatch both at finite tail resistance and in the ideal-tail limit. Examples include arguing that matched loads imply $A_{cm-dm}=0$, or using two independent common-mode halves each with $2r_{\text{tail}}$ to obtain $A_{cm-dm}\approx-2\times10^{-7}$ and claiming that all mismatch effects vanish in the ideal-tail limit.
