# Golden Solution - R254

## Reference answer

Let $\beta=\mu_n C_{ox}(W/L)$ for the three identical NMOS devices, with grounded bulks, Table 2.1 parameters ($V_{TH0}=0.7\ \mathrm{V}$, $\gamma=0.45\ \mathrm{V}^{1/2}$, $2|\phi_F|=0.9\ \mathrm{V}$), ideal $I_{REF}$, $V_{DD}=3\ \mathrm{V}$, and first-order $\lambda=0$. Define $V_{TH3}(s)=V_{TH0}+\gamma(\sqrt{2|\phi_F|+s}-\sqrt{2|\phi_F|})$ and $h(s)=s+V_{TH3}(s)$. Let $(V_{X0},V_{Y0})$ be the $I_3=0$ mirror bias: $V_{X0}=V_{TH0}+\sqrt{2I_{REF}/\beta}$, and $V_{Y0}=V_{DD}-R_1I_{REF}$ if $M_1$ is saturated (else the triode load-line root).

- Low-$V_1$ reverse conduction: $M_3$ sinks $I_{REF}$ from X to $V_1$; while $V_X\le V_{TH0}$, $M_1$ and $M_2$ are off, $V_Y=V_{DD}$, and $V_X=V_1+u-\sqrt{u^2-2I_{REF}/\beta}$ with $u=V_{DD}-V_1-V_{TH3}(V_1)$ (valid for $u>0$, $V_X-V_1\le u$). As $V_X$ exceeds $V_{TH0}$, $M_1$ and $M_2$ turn on and $V_Y$ falls.
- Case A ($V_{Y0}\le h(V_{X0})$): the $M_3$-off plateau $(V_{X0},V_{Y0})$ holds whenever $h(\min(V_1,V_{X0}))\ge V_{Y0}$ (starting at $h(V_1)=V_{Y0}$ if $h(0)<V_{Y0}<h(V_{X0})$, or throughout the sweep if $V_{Y0}\le V_{TH0}$); reverse and cutoff equilibria can coexist for some parameters.
- Case B ($V_{Y0}>h(V_{X0})$): $I_3$ crosses zero at $V_1=V_{X0}$, reverses to inject current into X, and enters a saturation plateau $(V_{Xh},V_{Yh})$ for $V_1\ge V_{Yh}-V_{TH3}(V_{Xh})$, solving
$$
\frac{\beta}{2}(V_{Xh}-V_{TH0})^2
=I_{REF}+\frac{\beta}{2}[V_{Yh}-V_{Xh}-V_{TH3}(V_{Xh})]^2,\qquad
V_{Yh}=V_{DD}-\frac{\beta R_1}{2}(V_{Xh}-V_{TH0})^2 .
$$

Retaining Table 2.1's $\lambda=0.1\ \mathrm{V}^{-1}$ adds only a millivolt-level residual slope on the Case B high-$V_1$ plateau, preserving the piecewise behavior.

![Piecewise node voltage curves V_X and V_Y](/q/R254/solution-node-voltages.svg)

## Grading notes

Accept symbolic, parameter-dependent, and correctly justified numerical examples, including exact triode and saturation load lines.
- +2: Low-$V_1$ reverse current into $V_1$, with $V_X$ tracking $V_1$ and $V_Y=V_{DD}$ on the cutoff branch, followed by a fall in $V_Y$ as the mirror turns on and a high-$V_1$ plateau with $M_3$ off or injecting. Exact plateau conditions, the short forward triode interval, and discussion of multiple equilibria are optional.
- +1: The overall shape is correct with one minor error, such as a rough low-$V_1$ level or an incorrect jump or cutoff location in the large-$R_1$ case.
- 0: Correct high-$V_1$ range but no reverse conduction, or correct low range and wrong high range.
- -2 (if asserted as fact): Connects the gate or channel of $M_3$ to the wrong node, claims $V_X$ and $V_Y$ are constant throughout without justifying the large-$R_1$ cutoff regime ($V_{Y0}\le V_{TH0}$), or has $V_Y$ follow $V_1$.
