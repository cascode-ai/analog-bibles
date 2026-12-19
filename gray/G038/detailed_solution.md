# Detailed solution - G038

### 1. Junction model at zero bias

The $p$-type resistor forms a junction with the lightly doped $n$ epi. Take the zero-bias capacitance since no bias is specified. Approximate the dopant profile by a one-sided step junction using the Fig. 2.17 epi background $N_D=10^{15}\ \mathrm{cm^{-3}}$ and an effective built-in potential $\psi_0=0.55\ \mathrm V$. With the depletion width $w_0=\sqrt{2\epsilon_{\mathrm{Si}}\psi_0/(qN_D)}$ on the epi side, the capacitance per unit area is

$$
c_{j0}=\frac{\epsilon_{\mathrm{Si}}}{w_0}
=\sqrt{\frac{q\epsilon_{\mathrm{Si}}N_D}{2\psi_0}}
=\sqrt{\frac{(1.6\times10^{-19}\ \mathrm C)(1.04\times10^{-12}\ \mathrm{F/cm})(10^{15}\ \mathrm{cm^{-3}})}{2(0.55\ \mathrm V)}}
=1.23\times10^{-8}\ \mathrm{F/cm^2}
=1.23\times10^{-4}\ \mathrm{pF/\mu m^2}.
$$

### 2. Length, bottom area and sidewall area

Let $L$ be the body length between the two heads, $W$ its width, $h=26\ \mu\mathrm m$ the side of each head, and $x_j=3\ \mu\mathrm m$ the junction depth. Ignore the heads' contribution to resistance. The body has $R/R_\square=100$ squares, so $L=100W$. Its bottom area plus that of the heads is $A_b=LW+2h^2$. The exposed outline consists of the two long body edges and the outline of each head less the shared neck of width $W$, so $P=2L+2(4h-W)$. Approximating the sidewall as a quarter-cylinder gives arc length $\pi x_j/2$ and area $A_s=P\pi x_j/2$.

For $W=6\ \mu\mathrm m$, the body length is $600\ \mu\mathrm m$, the total bottom area is $(600)(6)+2(26)^2=4952\ \mu\mathrm m^2$ and the perimeter is $2(600)+2(4\cdot26-6)=1396\ \mu\mathrm m$. The sidewall area is $(1396\ \mu\mathrm m)(3\ \mu\mathrm m)\pi/2\approx6578\ \mu\mathrm m^2$.

### 3. Capacitance for both widths

Multiply the area by the per-area capacitance from step 1. For example, $C_{j0}=c_{j0}(A_b+A_s)\approx(1.23\times10^{-4}\ \mathrm{pF/\mu m^2})(11{,}530\ \mu\mathrm m^2)=1.42\ \mathrm{pF}$ at $W=6\ \mu\mathrm m$. Applying the same relations at $12\ \mu\mathrm m$ gives the second row.

| Width $W$ (μm) | $L$ (μm) | $A_b$ (μm²) | $P$ (μm) | $A_s$ (μm²) | $C_{j0}$ at $10^{-4}$ (pF) | $C_{j0}$ at $1.23\times10^{-4}$ (pF) |
| --- | --- | --- | --- | --- | --- | --- |
| 6 | 600 | 4952 | 1396 | 6578 | 1.15 | 1.42 |
| 12 | 1200 | 15,752 | 2584 | 12,177 | 2.79 | 3.44 |

At fixed resistance, doubling the width doubles the length, so the body's bottom area quadruples. With the fixed heads and the sidewalls included, the total capacitance grows by about 2.4 times. The sidewall accounts for over half of the area of the narrower resistor. A vertical-wall approximation uses $A_s=Px_j$. With $c_{j0}=10^{-4}\ \mathrm{pF/\mu m^2}$ that gives about 0.91 and 2.35 pF.
