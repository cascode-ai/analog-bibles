# Detailed solution - A032

Once the layout is fixed, the number of resistor squares $N$ and the capacitor area $A_C$ no longer change; only the sheet resistance $R_\square$ and the capacitance per unit area $C_A$ vary with process tolerances. Because the $-3$ dB corner frequency of the first-order RC low-pass filter is inversely proportional to $RC$, its extremes occur when both independent tolerances push $RC$ in the same direction.

### Step 1 — How the corner frequency scales

For the series-$R$, shunt-$C$ low-pass filter,

$$
f_{-3\mathrm{dB}}=\frac{1}{2\pi RC},\qquad R=NR_\square,\qquad C=A_CC_A.
$$

With $N$ and $A_C$ fixed so that $f_{\mathrm{nom}}=1/(2\pi R_{\mathrm{nom}}C_{\mathrm{nom}})=1$ MHz at $R_{\square,\mathrm{nom}}=50\ \Omega/\square$ and $C_{A,\mathrm{nom}}=2\ \mathrm{fF/\mu m^2}$, we have $R/R_{\mathrm{nom}}=R_\square/R_{\square,\mathrm{nom}}$ and $C/C_{\mathrm{nom}}=C_A/C_{A,\mathrm{nom}}$, giving

$$
f_{-3\mathrm{dB}}=f_{\mathrm{nom}}\,\frac{R_{\mathrm{nom}}}{R}\cdot\frac{C_{\mathrm{nom}}}{C}=f_{\mathrm{nom}}\,\frac{R_{\square,\mathrm{nom}}}{R_\square}\cdot\frac{C_{A,\mathrm{nom}}}{C_A},\qquad f_{\mathrm{nom}}=1\ \mathrm{MHz}.
$$

The resistor varies by $\pm 30\%$ ($R_\square = 35$ to $65\ \Omega/\square$) and the capacitor by $\pm 10\%$ ($C_A = 1.8$ to $2.2\ \mathrm{fF/\mu m^2}$), independently.

### Step 2 — Maximum $-3$ dB frequency

The corner frequency is maximized when both $R$ and $C$ are at their lower tolerance limits, $R=0.7R_{\mathrm{nom}}$ and $C=0.9C_{\mathrm{nom}}$:

$$
f_{\max}=\frac{f_{\mathrm{nom}}}{(1-0.30)(1-0.10)}=\frac{1\ \mathrm{MHz}}{(0.7)(0.9)}=\frac{1\ \mathrm{MHz}}{0.63}=1.587\ \mathrm{MHz}\approx 1.59\ \mathrm{MHz}.
$$

### Step 3 — Minimum $-3$ dB frequency

The corner frequency is minimized when both $R$ and $C$ are at their upper tolerance limits, $R=1.3R_{\mathrm{nom}}$ and $C=1.1C_{\mathrm{nom}}$:

$$
f_{\min}=\frac{f_{\mathrm{nom}}}{(1+0.30)(1+0.10)}=\frac{1\ \mathrm{MHz}}{(1.3)(1.1)}=\frac{1\ \mathrm{MHz}}{1.43}=0.699\ \mathrm{MHz}\approx 0.70\ \mathrm{MHz}.
$$

### Step 4 — Interpretation

The worst-case corner-frequency range is $0.70$–$1.59$ MHz, i.e. $-30.1\%$ to $+58.7\%$ around the nominal $1$ MHz; the spread is asymmetric because $f_{-3\mathrm{dB}}$ varies inversely with $RC$. Notice that the result depends only on the fractional tolerances and nominal corner frequency, not on the specific layout ratio chosen to realize $R_{\mathrm{nom}}C_{\mathrm{nom}}=1/(2\pi\cdot 1\ \mathrm{MHz})=159.2$ ns (for instance, an equal-value choice $R_{\mathrm{nom}}=12.62\ \mathrm{k\Omega}$, $C_{\mathrm{nom}}=12.62$ pF yields $R_{\min}=8.83\ \mathrm{k\Omega}$, $C_{\min}=11.35$ pF and the same $1/[2\pi(8.83\ \mathrm{k\Omega})(11.35\ \mathrm{pF})]=1.59$ MHz). Absolute RC time constants are therefore poorly controlled in integrated CMOS processes, which is why precision integrated filters rely on ratios of like components or active tuning.
