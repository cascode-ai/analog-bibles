# Detailed solution - A154

Model each transistor's noise by a voltage source $e_{ni}$ in series with its gate. Short the output and find the noise current each source produces there; the sources are uncorrelated, so the powers add. Dividing the total by $g_{m1}^2$ refers it back to the input. The load devices are weighted by $(g_{m3}/g_{m1})^2$, so their contribution depends on the transconductance ratio.

### Step 1 — Transconductances

At balance each of M1–M4 carries $I_{SS}/2=25$ µA. With $g_m=\sqrt{2K'(W/L)I_D}$:

$$
g_{m1}=g_{m2}=\sqrt{2(110\ \mu\mathrm{A/V^2})(2)(25\ \mu\mathrm A)}=104.9\ \mu\mathrm S,\qquad
g_{m3}=g_{m4}=\sqrt{2(50\ \mu\mathrm{A/V^2})(1)(25\ \mu\mathrm A)}=50\ \mu\mathrm S,
$$

$$
\left(\frac{g_{m3}}{g_{m1}}\right)^2=\frac{K'_P(W/L)_3}{K'_N(W/L)_1}=\frac{50}{220}\approx 0.2273 .
$$

### Step 2 — Output noise current from each device

With the output shorted (assuming matched pairs $g_{m1}=g_{m2}$, $g_{m3}=g_{m4}$ and neglecting channel-length modulation in M1–M4), let $v_s$ be the small-signal voltage at the common-source tail node. Because the 1:1 current mirror M3–M4 copies $i_{d1}$ to the output, the input pair's combined contribution to the short-circuit output current is $i_{d1}-i_{d2}=g_{m1}(e_{n1}-v_s)-g_{m1}(e_{n2}-v_s)=g_{m1}(e_{n1}-e_{n2})$, independent of $v_s$ (and hence of the tail resistance $r_{o5}$):

- M1: with a high-impedance tail source M5, $e_{n1}$ raises the tail node by $v_s\approx e_{n1}/2$, so M1's drain carries $+0.5\,g_{m1}e_{n1}$ (mirrored through M3/M4 to the output) while M2's drain changes by $-0.5\,g_{m1}e_{n1}$ (contributing another $+0.5\,g_{m1}e_{n1}$ directly to $i_{d4}-i_{d2}$). Both halves add to give a total output noise current of $g_{m1}e_{n1}$.
- M2: symmetrically, $e_{n2}$ shifts the tail node by $v_s\approx e_{n2}/2$, producing $+0.5\,g_{m2}e_{n2}$ directly in M2's drain and $-0.5\,g_{m2}e_{n2}$ in M1's drain (mirrored to the output), which combine to a total output noise current of magnitude $g_{m2}e_{n2}$.
- M4: its gate noise produces $g_{m4}e_{n4}$ directly in the output.
- M3: its noise current $g_{m3}e_{n3}$ flows in its own diode conductance $g_{m3}$, producing a voltage of magnitude $e_{n3}$ on the gate line, which M4 converts into $g_{m4}e_{n3}=g_{m3}e_{n3}$ at the output.
- M5: the tail noise splits equally into both halves (shifting $v_s$ equally for M1 and M2); the mirror cancels it in $i_{d1}-i_{d2}$ (it is a common-mode current), so it is rejected.

$$
\overline{i_{to}^2}=g_{m1}^2e_{n1}^2+g_{m2}^2e_{n2}^2+g_{m3}^2e_{n3}^2+g_{m4}^2e_{n4}^2 .
$$

### Step 3 — Equivalent input noise voltage

Dividing by $g_{m1}^2$, with every $e_{ni}=1\ \mathrm{nV/\sqrt{Hz}}$:

$$
e_{eq}^2=2e_{n1}^2+2\left(\frac{g_{m3}}{g_{m1}}\right)^2e_{n3}^2=\left(2+2\times\frac{50}{220}\right)\times10^{-18}\ \mathrm{V^2/Hz}\approx2.455\times10^{-18}\ \mathrm{V^2/Hz},
$$

$$
e_{eq}=1.57\ \mathrm{nV/\sqrt{Hz}}.
$$

The input pair contributes $\sqrt2$ times one device's noise; the loads add less than a quarter of that power because their transconductance is smaller.

### Step 4 — Equivalent output noise current

$$
i_{to}=g_{m1}e_{eq}=(104.9\ \mu\mathrm S)(1.567\ \mathrm{nV/\sqrt{Hz}})=1.64\times10^{-13}\ \mathrm{A/\sqrt{Hz}}=0.164\ \mathrm{pA/\sqrt{Hz}} .
$$

This is the short-circuit noise current at the output; multiplied by the output resistance it gives the open-circuit output noise voltage.
