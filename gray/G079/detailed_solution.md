# Detailed solution — G079

### Model and topology

Ground the supply for small-signal analysis. Each drain is connected to AC ground through $R=R_1=R_2=10\ \mathrm{k\Omega}$, and the two sources share the voltage $v_t$ at the top of $r_{\text{tail}}$. Use the small-signal model for saturation, $g_m v_{gs}$ in parallel with each transistor's own $r_{ok}$, with $g_m=1\ \mathrm{mA/V}$ on both sides and body effect neglected. Solve each half with $v_t$ as a shared unknown. The tail-node current equation then determines how the two halves interact when $r_{o1}\ne r_{o2}$.

### 1. Find the current in each half at a given tail voltage

Let $i_k$ ($k=1,2$) be the small-signal current from drain to source in $M_k$. Apply the transistor model and Kirchhoff's current law (KCL) at the drain.

$$
i_k=g_m(v_{ik}-v_t)+\frac{v_{ok}-v_t}{r_{ok}},\qquad
\frac{v_{ok}}{R}+i_k=0.
$$

Substituting $v_{ok}=-Ri_k$ into the first equation and collecting the terms in $i_k$ gives

$$
\left(1+\frac{R}{r_{ok}}\right)i_k=g_m v_{ik}-\left(g_m+\frac1{r_{ok}}\right)v_t.
$$

Thus

$$
i_k=a_kv_{ik}-b_kv_t,\qquad
a_k=\frac{g_m r_{ok}}{r_{ok}+R},\qquad
b_k=\frac{1+g_m r_{ok}}{r_{ok}+R}.
$$

Here $a_k$ gives the change in branch current per volt of gate swing with $v_t$ fixed. A rise of $v_t$ at fixed gate voltage reduces $v_{gs}$ and also acts through $r_{ok}$. The extra contribution to $b_k$ is $b_k-a_k=1/(r_{ok}+R)$, the conductance of the series path from the source through $r_{ok}$ and $R$ to AC ground.

For example, $a_1=(1\ \mathrm{mA/V})(505\ \mathrm{k\Omega})/(515\ \mathrm{k\Omega})$. The same formulas give the two branch coefficients below. Here $\mathrm{mA/V}$ and $\mathrm{mS}$ are equivalent.

| Branch | $a_k$ (mS) | $b_k$ (mS) |
|---|---:|---:|
| $M_1$, $r_{o1}=505\ \mathrm{k\Omega}$ | 0.980583 | 0.982524 |
| $M_2$, $r_{o2}=495\ \mathrm{k\Omega}$ | 0.980198 | 0.982178 |

Define $S=a_1+a_2=1.960781\ \mathrm{mS}$ and $B=b_1+b_2=1.964702\ \mathrm{mS}$. For the differences, put the fractions over a common denominator before evaluating, so that rounding the nearly equal branch coefficients does not limit the precision. With $\Delta r_o=r_{o1}-r_{o2}=10\ \mathrm{k\Omega}$,

$$
\begin{aligned}
\delta a&=a_1-a_2
=\frac{g_m R\,\Delta r_o}{(r_{o1}+R)(r_{o2}+R)}
\approx 3.845\times10^{-7}\ \mathrm S,\\
\delta b&=b_1-b_2
=\frac{(g_m R-1)\Delta r_o}{(r_{o1}+R)(r_{o2}+R)}
\approx 3.461\times10^{-7}\ \mathrm S.
\end{aligned}
$$

For example, $\delta a=10(10\ \mathrm{k\Omega})/[(515\ \mathrm{k\Omega})(505\ \mathrm{k\Omega})]$. For $\delta b$ the numerator uses $g_mR-1=9$.

### 2. Couple the halves at the shared tail node

With $G_t=1/r_{\text{tail}}$, KCL at the tail gives $i_1+i_2=G_tv_t$. Inserting the two branch equations and solving for $v_t$ gives

$$
v_t=\frac{a_1v_{i1}+a_2v_{i2}}{D},\qquad D=B+G_t.
$$

At $r_{\text{tail}}=1\ \mathrm{M\Omega}$, $G_t=1.00\ \mathrm{\mu S}$ and $D=1.965702\ \mathrm{mS}$. From the drain voltages and the definitions of $v_{oc}$ and $v_{od}$,

$$
\begin{aligned}
v_{oc}&=-\frac R2(i_1+i_2)=-\frac{RG_t}{2}v_t,\\
v_{od}&=-R(i_1-i_2)=-R\bigl(a_1v_{i1}-a_2v_{i2}-\delta b\,v_t\bigr).
\end{aligned}
$$

The first equation relates the average output voltage to the tail current change because the two loads have the same resistance.

### 3. Apply a pure differential input

Set $v_{i1}=v_{id}/2$ and $v_{i2}=-v_{id}/2$ so that $v_{ic}=0$. From Step 2,

$$
\frac{v_t}{v_{id}}=\frac{\delta a}{2D}
=\frac{3.845\times10^{-7}\ \mathrm S}{2(1.965702\ \mathrm{mS})}
\approx9.78\times10^{-5}.
$$

Using this ratio in the difference and average of the outputs gives

$$
\begin{aligned}
A_{dm}&=-R\left(\frac S2-\delta b\,\frac{\delta a}{2D}\right)
\approx-9.804\ \mathrm{V/V},\\
A_{dm-cm}&=-\frac{RG_t}{2}\frac{\delta a}{2D}
=-\frac{10\ \mathrm{k\Omega}}{2(1\ \mathrm{M\Omega})}(9.78\times10^{-5})
\approx-4.89\times10^{-7}\ \mathrm{V/V}.
\end{aligned}
$$

The two terms in parentheses in $A_{dm}$ are about $0.980390\ \mathrm{mS}$ and $3.38\times10^{-11}\ \mathrm S$. The second term can be neglected for $A_{dm}$ at the stated precision. In the symmetric differential half circuit, the tail is a virtual AC ground and the effective drain load is $R_d=R\parallel\bar r_o$, where $\bar r_o=(r_{o1}+r_{o2})/2=500\ \mathrm{k\Omega}$. This gives $-g_m R_d\approx-9.80\ \mathrm{V/V}$. The small actual tail swing produces the average output in the mismatched circuit.

To recover that average output with half circuits, treat the output conductances as $g_{ok}=1/r_{ok}$. To first order in $|\Delta r_o|/\bar r_o$, the conductance deviations from $1/\bar r_o$ are $+\Delta g_o/2$ and $-\Delta g_o/2$, where

$$
\Delta g_o=g_{o1}-g_{o2}=-\frac{\Delta r_o}{r_{o1}r_{o2}}
\approx-\frac{\Delta r_o}{\bar r_o^2}.
$$

Multiplying each deviation by the drain-to-source voltage of its symmetric half gives an equivalent current source directed from drain to source. Under differential drive the symmetric drain-to-source voltages are $-g_mR_d v_{id}/2$ and $+g_mR_d v_{id}/2$. The two equivalent currents are therefore equal, with value $j_c=-\Delta g_o g_mR_d v_{id}/4$ in each half. Their response is common mode, so each symmetric half sees $2r_{\text{tail}}$ at its source.

Let $\Delta i_c$ be the change in average branch current due to $j_c$. With the gates at AC ground for this response, the drain voltage change is $-R\Delta i_c$ and the source voltage change is $2r_{\text{tail}}\Delta i_c$. Inserting these voltages and $j_c$ into the transistor current equation gives

$$
\begin{aligned}
H\Delta i_c&=j_c,\qquad H=1+\frac{R}{\bar r_o}+2r_{\text{tail}}\left(g_m+\frac1{\bar r_o}\right),\\
A_{dm-cm}&\approx-\frac{Rj_c}{H v_{id}}
=\frac{R\,\Delta g_o\,g_mR_d}{4H}.
\end{aligned}
$$

For $R\ll\bar r_o$, $g_m\bar r_o\gg1$, and $2g_mr_{\text{tail}}\gg1$, take $R_d\approx R$ and $H\approx 2g_mr_{\text{tail}}$. This yields the leading estimate

$$
A_{dm-cm}\approx-\frac{R^2\Delta r_o}{8\bar r_o^2 r_{\text{tail}}}
\approx-5.00\times10^{-7}\ \mathrm{V/V}.
$$

### 4. Apply a pure common-mode input

Set $v_{i1}=v_{i2}=v_{ic}$ so that $v_{id}=0$. The shared source follows most of the gate swing.

$$
\frac{v_t}{v_{ic}}=\frac S D
\approx\frac{1.960781\ \mathrm{mS}}{1.965702\ \mathrm{mS}}
\approx0.99750.
$$

The average output from Step 2 gives

$$
A_{cm}=-\frac{RG_t}{2}\frac S D
\approx-\frac{10\ \mathrm{k\Omega}}{2(1\ \mathrm{M\Omega})}(0.99750)
\approx-4.99\times10^{-3}\ \mathrm{V/V}.
$$

For the average response, the average branch current is $G_tv_t/2$, so the ratio of tail voltage to that average current is $2r_{\text{tail}}$. For identical halves this gives the usual common-mode half circuit with a source resistance of $2r_{\text{tail}}$. Taking $r_o\to\infty$ for the approximate average gain makes $a_k=b_k=g_m$ and yields $-g_mR/(1+2g_mr_{\text{tail}})\approx-5.00\times10^{-3}\ \mathrm{V/V}$. Keep the distinct $r_{ok}$ values and the shared $v_t$ to find the difference of the branch currents.

To see which contribution dominates that difference, use the relation between $a_k$ and $b_k$ from Step 1 to write

$$
i_k=-\frac{v_{ic}}{r_{ok}+R}+b_k(v_{ic}-v_t).
$$

The first term is the branch response when both the gate and the source are moved by $v_{ic}$, so only the path through $r_{ok}$ and $R$ contributes. The second term accounts for the small gap between the actual source swing and $v_{ic}$. Subtracting the two branch equations gives

$$
\begin{aligned}
\frac{i_1-i_2}{v_{ic}}
&=\left(\frac1{r_{o2}+R}-\frac1{r_{o1}+R}\right)
+\delta b\left(1-\frac S D\right)\\
&\approx3.845\times10^{-8}\ \mathrm S+
(3.461\times10^{-7}\ \mathrm S)(0.00250)
\approx3.932\times10^{-8}\ \mathrm S.
\end{aligned}
$$

The first term dominates and is positive because $r_{o1}>r_{o2}$. Hence

$$
A_{cm-dm}=-R\frac{i_1-i_2}{v_{ic}}
\approx-(10\ \mathrm{k\Omega})(3.932\times10^{-8}\ \mathrm S)
\approx-3.93\times10^{-4}\ \mathrm{V/V}.
$$

The same conductance perturbation as in Step 3 gives a half-circuit check. Let $v_{ds}^{(0)}$ be the change in the symmetric drain-to-source voltage in the symmetric circuit. The common-mode half carries a branch current $g_m v_{ic}/H$, obtained from the same branch equation with a gate drive and no added current source. Thus $v_{ds}^{(0)}/v_{ic}=-(R+2r_{\text{tail}})g_m/H$. The mismatch currents are $+\Delta g_o v_{ds}^{(0)}/2$ and $-\Delta g_o v_{ds}^{(0)}/2$. They drive a differential response with a virtual ground at the tail and drain load $R_d$. The output difference is $-R_d$ times the difference of the injected currents. With $H\approx 2g_mr_{\text{tail}}$, $R\ll2r_{\text{tail}}$, and $R_d\approx R$, this gives

$$
A_{cm-dm}\approx-R_d\,\Delta g_o\,\frac{v_{ds}^{(0)}}{v_{ic}}
\approx R\,\Delta g_o
\approx-\frac{R\Delta r_o}{\bar r_o^2}
\approx-4.00\times10^{-4}\ \mathrm{V/V}.
$$

### 5. Take the ideal-tail limit

When $r_{\text{tail}}\to\infty$, $G_t\to0$ and $D\to B$. In this limit, $i_1+i_2=0$ for either input. Since the loads are matched, $v_{oc}=0$, so $A_{cm}$ and $A_{dm-cm}$ both tend to zero.

The differential-input tail ratio tends to $\delta a/(2B)$, still about $9.8\times10^{-5}$. In the formula from Step 3 this gives

$$
A_{dm}\ \longrightarrow\ -R\left(\frac{S}{2}-\frac{\delta b\,\delta a}{2B}\right)
\approx-9.804\ \mathrm{V/V}.
$$

For common-mode input, $v_t/v_{ic}\to S/B\approx0.9980$. Use $v_{od}$ from Step 2 and simplify by expanding $\delta a B-\delta b S=2(a_1b_2-a_2b_1)$. Substitution of the branch coefficients gives

$$
\begin{aligned}
A_{cm-dm}&\ \longrightarrow\
-R\left(\delta a-\delta b\,\frac S B\right)
=-\frac{2R(a_1b_2-a_2b_1)}B\\
&=-\frac{2g_mR\Delta r_o}
{(1+g_m r_{o1})(r_{o2}+R)+(1+g_m r_{o2})(r_{o1}+R)}.
\end{aligned}
$$

In the last step, $a_1b_2-a_2b_1=g_m\Delta r_o/[(r_{o1}+R)(r_{o2}+R)]$. Substituting the given values into the exact expression gives

$$
-\frac{2(1\ \mathrm{mA/V})(10\ \mathrm{k\Omega})(10\ \mathrm{k\Omega})}
{506(505\ \mathrm{k\Omega})+496(515\ \mathrm{k\Omega})}
\approx-3.91\times10^{-4}\ \mathrm{V/V}.
$$

Replacing $r_{o1}$ and $r_{o2}$ by $\bar r_o$ in the denominator gives the small-mismatch approximation $-R\Delta r_o/[(\bar r_o+R)(\bar r_o+1/g_m)]$. Since both $R$ and $1/g_m$ are small compared with $\bar r_o$, the leading estimate is $-R\Delta r_o/\bar r_o^2$. Physically, the common-mode input still moves the shared source and changes both drain-to-source voltages. The unequal $r_o$ values allow opposite branch current changes even though the ideal tail source fixes their sum.
