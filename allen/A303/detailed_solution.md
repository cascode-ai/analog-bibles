# Detailed solution - A303

Find the resistance looking into each cascode source with the inspection formula $R_s=(r_{ds}+R_D)/(1+g_mr_{ds})$, where $R_D$ is the load on the cascode's drain (neglecting body effect, as only $g_m$ and $r_{ds}$ are requested). At node A this is immediate. At node B the drain load is the output node, which is high impedance only at low frequency; above the dominant pole $C_L$ shorts it, so the resistance that matters for the pole is different from the dc value. Node A is the source of M6 (drains of M1 and M3), node B the source of M7 (drains of M2 and M4); both have capacitance $C$ to ground, and the folding-node resistances $r_{ds1}\parallel r_{ds3}$ and $r_{ds2}\parallel r_{ds4}$ are large. For concrete numerical checks, we also evaluate the formulas on the companion folded-cascode design ($g_{m1}=629\ \mu$S, $g_{m6}=g_{m7}=490\ \mu$S, $r_{ds7}=200$ kΩ, $r_{ds2}\parallel r_{ds4}=500\text{ k}\Omega\parallel 133\text{ k}\Omega\approx 105$ kΩ, $R_9\approx 102$ MΩ, $R_{out}\approx 9.6$ MΩ, $C_L=10$ pF, $GB=g_{m1}/C_L\approx 6.3\times10^7$ rad/s) with a representative parasitic $C=0.5$ pF.

### Step 1 — Node A (source of M6)

M6's drain drives the diode-connected cascode mirror M8/M10, whose small-signal input resistance is $R_{D6}\approx 1/g_{m8}+1/g_{m10}\approx 2/g_{mN}$ (with $g_{m8}=g_{m10}=g_{mN}$). Since $2/g_{mN}\ll r_{ds6}$ and $g_{m6}r_{ds6}\gg 1$,

$$
R_A=(r_{ds1}\parallel r_{ds3})\parallel\frac{r_{ds6}+R_{D6}}{1+g_{m6}r_{ds6}}\approx\frac{r_{ds6}+2/g_{mN}}{1+g_{m6}r_{ds6}}\approx\frac1{g_{m6}},\qquad
p_A\approx-\frac{g_{m6}}{C}.
$$

The large folding-node resistance $r_{ds1}\parallel r_{ds3}$ in parallel with $1/g_{m6}$ is negligible.

### Step 2 — Node B (source of M7) at dc

At dc, M7's drain sees the output resistance of the cascode M9/M11, $R_9\approx g_{m9}r_{ds9}r_{ds11}$ (exact $r_{ds9}+r_{ds11}+g_{m9}r_{ds9}r_{ds11}$):

$$
R_B(0)=(r_{ds2}\parallel r_{ds4})\parallel\frac{r_{ds7}+R_9}{1+g_{m7}r_{ds7}}\approx(r_{ds2}\parallel r_{ds4})\parallel\frac{R_9}{g_{m7}r_{ds7}},
$$

which is of the order of $r_{ds}$. For the companion design ($g_{m7}=490\ \mu$S, $r_{ds7}=200$ kΩ, $R_9=102$ MΩ, $r_{ds2}\parallel r_{ds4}=105$ kΩ), $(r_{ds7}+R_9)/(1+g_{m7}r_{ds7})\approx 1.03$ MΩ and $R_B(0)\approx 105\text{ k}\Omega\parallel 1.03\text{ M}\Omega\approx 95.5$ kΩ. A naive estimate using $R_B(0)$ would place a pole at $-1/(R_B(0)C)\approx -2.1\times10^7$ rad/s for $C=0.5$ pF, below $GB\approx 6.3\times10^7$ rad/s.

### Step 3 — Node B above the dominant pole

That high resistance exists only while the output node is high impedance. Above the dominant pole ($|s|\gg 1/(R_9C_L)$), $C_L$ reduces M7's drain load to $Z_D(s)\approx 1/(sC_L)$, so the impedance looking into M7's source becomes

$$
Z_{s7}(s)\approx\frac{r_{ds7}+1/(sC_L)}{1+g_{m7}r_{ds7}}.
$$

Once $|1/(sC_L)|\ll r_{ds7}$, i.e., $\omega\gg 1/(r_{ds7}C_L)$ ($5.0\times10^5$ rad/s in the companion design, still two decades below $GB$), $Z_{s7}$ drops to $\approx 1/g_{m7}$ — well before the naive frequency $1/(R_B(0)C)$.

Exactly, writing KCL at node B and at the output with $G_B=g_{ds2}+g_{ds4}$, $k=g_{m7}+g_{ds7}$, and $G_9=1/R_9$,

$$
\begin{aligned}
(G_B+k+sC)\,v_B - g_{ds7}\,v_{out} &= i_{in,B}, \\
-k\,v_B + (g_{ds7}+G_9+sC_L)\,v_{out} &= i_9,
\end{aligned}
$$

gives the characteristic equation

$$
CC_Ls^2+\left[C(g_{ds7}+G_9)+C_L(G_B+k)\right]s+(G_B+k)G_9+G_Bg_{ds7}=0.
$$

Comparing the two terms in the linear coefficient shows $C_L(G_B+k)\gg C(g_{ds7}+G_9)$ whenever

$$
C\ll\frac{G_B+k}{g_{ds7}+G_9}C_L\approx g_{m7}r_{ds7}C_L
$$

(about $980$ pF in the companion design, so always satisfied by a parasitic $C$). Under this condition the roots split cleanly into the dominant output pole and the node-B nondominant pole:

$$
p_1\approx-\frac{(G_B+k)G_9+G_Bg_{ds7}}{C_L(G_B+k)}=-\frac{G_9+G_Bg_{ds7}/(G_B+k)}{C_L}=-\frac{1}{R_{out}C_L},\qquad
p_B\approx-\frac{G_B+k}{C}\approx-\frac{g_{m7}}{C}.
$$

Thus no pole or pole–zero pair appears near $-1/(R_B(0)C)$. In the companion design at $C=0.5$ pF, $-g_{m7}/C=-9.8\times10^8$ rad/s (exact $p_B=-1.01\times10^9$ rad/s), against a dominant pole $p_1\approx -1.04\times10^4$ rad/s (for exact $R_{out}\approx 9.6$ MΩ). The dc resistance at node B only sets how M2's signal current divides at dc, which is already contained in $R_{out}$.

### Step 4 — Influence on the frequency response

Both nodes give nondominant poles of about $-g_m/C$, equal by symmetry ($g_{m6}=g_{m7}=g_m$) and far above $GB$ when $C$ is a few hundred femtofarads. Solving the node-B/output KCL above for $v_{out}$ gives

$$
v_{out}=\frac{k\,i_{in,B}+(G_B+k+sC)\,i_9}{D_B(s)},
$$

where $D_B(s)$ is the quadratic of Step 3. The mirrored current $i_9$ from the M1–M6–M8/M10–M9/M11 half-path carries the pole $p_A$ and is multiplied by $(G_B+k+sC)$, whose zero at $-(G_B+k)/C$ nearly cancels $p_B$ in $D_B(s)$; meanwhile $i_{in,B}$ from the M2–M7 half-path sees poles $p_1$ and $p_B$. Since each half-path carries half of the differential signal current ($g_{m1}v_{id}/2$),

$$
\frac{v_{out}}{v_{id}}(s)\approx\frac{A_{vd}}{1+s/|p_1|}\cdot\frac12\!\left[\frac1{1+s/|p_A|}+\frac1{1+s/|p_B|}\right]
=\frac{A_{vd}}{1+s/|p_1|}\cdot\frac{1+s/|z|}{(1+s/|p_A|)(1+s/|p_B|)},
$$

with $\dfrac1{|z|}=\dfrac12\!\left(\dfrac1{|p_A|}+\dfrac1{|p_B|}\right)$. For $p_A=p_B$, the zero between the two poles cancels one of them (nearly cancels in the full nodal solution), so the pair acts as a single nondominant pole at $\approx -g_m/C$. The phase margin is reduced by about $\arctan(GB\cdot C/g_m)$, which is only a few degrees for the companion design ($\approx 3.7^\circ$ with $GB=6.3\times10^7$ rad/s, $g_m=490\ \mu$S, and $C=0.5$ pF; full nodal analysis gives $3.5^\circ$) and remains small as long as $C\ll C_Lg_m/g_{m1}$.
