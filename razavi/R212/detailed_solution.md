# Detailed solution - R212

### 1. Common-mode bias for a 2 kΩ load

Let $P$ be the common NMOS source and the PMOS gate node. From Table 2.1 ($t_{ox}=9\ \mathrm{nm}$, $\mu_n=350\ \mathrm{cm^2/V/s}$, $\mu_p=100\ \mathrm{cm^2/V/s}$), $C_{ox}=\varepsilon_{ox}/t_{ox}=(3.9\times8.854\times10^{-12}\ \mathrm{F/m})/(9\times10^{-9}\ \mathrm{m})\approx3.837\ \mathrm{fF/\mu m^2}$, giving the standard textbook values $\mu_nC_{ox}\approx134\ \mu\mathrm{A/V^2}$ and $\mu_pC_{ox}\approx38.4\ \mu\mathrm{A/V^2}$ (using exact $134.3$ and $38.37\ \mu\mathrm{A/V^2}$ changes the voltages below by less than $0.2\ \mathrm{mV}$). With $W/L=50/0.5=100$, define $k_n=\mu_n C_{ox}(W/L)=13.4\ \mathrm{mA/V^2}$ and $k_p=\mu_p C_{ox}(W/L)=3.84\ \mathrm{mA/V^2}$. For a device with overdrive $a$ and forward drain-source voltage magnitude $z$, the conducting triode law is $I=k(az-z^2/2)$ for $0\le z\le a$. Saturation gives $I=ka^2/2$ for $z\ge a$. At a known triode current the physical root is

$$z=a-\sqrt{a^2-2I/k}$$

For the PMOS load, the deep-triode resistance is the inverse slope at $z=0$, $R_{on}\approx 1/(k_p a_p)$. Thus $a_p=1/[(3.84\ \mathrm{mA/V^2})(2\ \mathrm{k}\Omega)]=0.13021$ V and $V_P=V_{DD}-|V_{THP}|-a_p=2.06979$ V. At balance $I_{D5}/2=10\ \mu\mathrm A$ flows in each saturated input NMOS. Add its $V_{GS}=V_{THN}+\sqrt{I_{D5}/k_n}=0.73863$ V to $V_P$.

$$
V_{in,CM}=V_{DD}-|V_{THP}|-\frac{1}{k_pR_{on}}
+V_{THN}+\sqrt{I_{D5}/k_n}\approx2.8084\ \mathrm V.
$$

The quadratic triode root at 10 µA gives a load drop of 21.83 mV, below the 130.21 mV overdrive. The resulting input-NMOS $V_{DS}\approx0.908$ V exceeds its 38.63 mV overdrive. The deep-triode linear estimate for the load drop is 20 mV.

### 2. Determine the end-region boundary

To vary $V_{in1}$ and $V_{in2}$ differentially across the full $0$ to $V_{DD}=3$ V range, their common mode must sit at the midpoint $V_{DD}/2=1.5$ V rather than at the 2.808 V bias of Part 1. Write $x=V_{in1}$, so $V_{in2}=V_{DD}-x$. Use $I_{D5}=20\ \mu\mathrm A$ as a fixed tail current (verified saturated below). Solve the left half of the sweep and mirror the results about $x=1.5$ V, exchanging the two output labels.

At the low end $M_1$ is off and its conducting PMOS load has zero drop, so $V_{out1}=3$ V. The other branch carries all the tail current. Let $u_n,u_p$ be the saturation overdrives required to carry that current individually. When $M_4$ is saturated it fixes $V_P=P_s$. The input $x_b$ at which $M_2$ also reaches its saturation boundary satisfies $V_{DD}-x_b-P_s-V_{THN}=u_n$.

$$u_n=\sqrt{2I_{D5}/k_n},\quad u_p=\sqrt{2I_{D5}/k_p},\quad
P_s=V_{DD}-|V_{THP}|-u_p,\quad
x_b=V_{DD}-P_s-V_{THN}-u_n.$$

Numerically $u_n=0.054636$ V, $u_p=0.102062$ V, $P_s=2.097938$ V and $x_b=0.147426$ V. For $0\le x<x_b$, $M_2$ is in triode, so use its smaller voltage root.

$$
V_P=P_s,\qquad a_2=V_{DD}-x-V_P-V_{THN},\qquad
V_{out2}=V_P+a_2-\sqrt{a_2^2-u_n^2}.
$$

At $x=0$, $a_2\approx0.20206$ V and $V_{out2}\approx2.105465$ V. Here $V_{out2}-P_s<a_2$ and $V_{DD}-V_{out2}>u_p$. These inequalities hold to the boundary, where $V_{out2}$ tends to $P_s+u_n=2.152574$ V.

### 3. Continue past the boundary

For $x>x_b$, while $M_1$ remains off, saturated $M_2$ sets $V_P$ and $M_4$ uses the triode root.

$$
V_P=V_{DD}-x-V_{THN}-u_n,\qquad
a_p=V_{DD}-V_P-|V_{THP}|,\qquad
V_{out2}=V_{DD}-a_p+\sqrt{a_p^2-u_p^2}.
$$

The right-hand limit is $V_{DD}-u_p=2.897938$ V. At $x=x_b$ exactly, the two saturated devices pass the same $20\ \mu\mathrm A$ independent of drain voltage. The strict $\lambda=0$ model allows the entire interval from 2.152574 to 2.897938 V at this input. The dashed vertical segment in the sketch denotes that interval. The mirrored interval occurs at $3-x_b=2.852574$ V.

At $x=0.20$ V, $V_P\approx2.04536$ V and $a_p\approx0.15464$ V, giving $V_{out2}\approx2.961535$ V. The PMOS drop is below $a_p$, the input NMOS is saturated, and $V_{out1}$ stays at 3 V.

### 4. Resolve the central current steering

Both input devices conduct when $|d|\le u_n$, with $d=V_{in1}-V_{in2}$. In saturation their overdrive difference is $d$ and their overdrive sum is $s$ from the fixed tail current. Use these to split the current and apply the triode root to each load.

$$
\begin{aligned}
d&=2x-V_{DD},&
s&=\sqrt{4I_{D5}/k_n-d^2},&
J&=(k_n/2)ds,\\
I_1&=(I_{D5}+J)/2,&
I_2&=(I_{D5}-J)/2,&
V_P&=V_{DD}/2-V_{THN}-s/2,\\
a_p&=V_{DD}-V_P-|V_{THP}|,&
V_{out,k}&=V_{DD}-a_p+\sqrt{a_p^2-2I_k/k_p}\quad(k=1,2).
\end{aligned}
$$

This region extends from 1.472682 to 1.527318 V. Both outputs are near 3 V, above the NMOS saturation limits, with PMOS drops below 4 mV. At either edge, one of $I_1,I_2$ goes to zero and the other to $I_{D5}$, so the central equations join the outer solutions continuously. The minimum $V_P=0.76137$ V occurs at balance and exceeds the tail overdrive $u_n$ for the given size and current.

| $x$ (V) | $V_{out1}$ (V) | $V_{out2}$ (V) |
|---|---:|---:|
| 0 | 3.000000 | 2.105465 |
| $x_b^-$ | 3.000000 | 2.152574 |
| $x_b^+$ | 3.000000 | 2.897938 |
| 0.20 | 3.000000 | 2.961535 |
| 1.00 | 3.000000 | 2.994528 |
| 1.472682 | 3.000000 | 2.996346 |
| 1.50 | 2.998189 | 2.998189 |

![Output voltages over the full sweep and a close-up of current steering](/q/R212/solution-outputs.svg)
