# Detailed solution - R150

**Approach:** Each analog line is coupled to the clock line by its own capacitive divider. Both glitches have the same polarity, so they cancel in $V_X - V_Y$ except for the part due to the mismatch between the two coupling capacitances.

### Step 1 — Equivalent circuit of each analog node during a clock edge

The inverter driving $L_1$ is a low-impedance driver, so the magnitude of the step on $L_1$ is $|\Delta V_{CK}|=3$ V on every edge. Call the coupling capacitances $C_{c3} = 10$ fF ($L_1$–$L_3$) and $C_{c2} = (1 - 10\%)\times 10\ \mathrm{fF} = 9$ fF ($L_1$–$L_2$); each drain also has $C_g = 100$ fF to ground. The coupling model in Fig. 4.2(b) includes no direct capacitance between $L_2$ and $L_3$.

During a fast clock edge, the resistance at each node ($R_D\parallel r_O$) cannot move charge, because the edge is much shorter than the node time constant $(R_D\parallel r_O)(C_c + C_g)$. So each node keeps its charge.

### Step 2 — Glitch on each line (charge conservation)

For a node with coupling capacitance $C_c$ to the clock and $C_g$ to ground, conserving the charge $Q = C_c(V_{node} - V_{CK}) + C_gV_{node}$ gives

$$
\begin{aligned}
C_c\,(\Delta V_{node} - \Delta V_{CK}) + C_g\,\Delta V_{node} &= 0\\
\Delta V_{node} &= \Delta V_{CK}\,\frac{C_c}{C_c + C_g}.
\end{aligned}
$$

For a rising edge, the jump on $L_2$ (node $X$) is

$$\Delta V_X = (3\ \mathrm{V})\frac{9\ \mathrm{fF}}{9\ \mathrm{fF} + 100\ \mathrm{fF}} = (3\ \mathrm{V})(0.08257) = 0.2477\ \mathrm{V}.$$

The jump on $L_3$ (node $Y$) is

$$\Delta V_Y = (3\ \mathrm{V})\frac{10\ \mathrm{fF}}{10\ \mathrm{fF} + 100\ \mathrm{fF}} = (3\ \mathrm{V})(0.09091) = 0.2727\ \mathrm{V}.$$

Each single-ended glitch is about a quarter of a volt.

### Step 3 — Differential glitch

Both glitches come from the same clock edge, so they have the same sign (both nodes jump up on a rising edge) and subtract in the differential output:

$$
\begin{aligned}
\Delta(V_X - V_Y) &= \Delta V_X - \Delta V_Y\\
&= 0.2477\ \mathrm{V} - 0.2727\ \mathrm{V}\\
&= -0.0250\ \mathrm{V}.
\end{aligned}
$$

The differential glitch has a magnitude of about 25 mV: negative on a rising clock edge (the more strongly coupled line $L_3$ jumps more) and positive on a falling edge.

First-order check: Let $C_c=9.5$ fF be the mean coupling and $\Delta C=1$ fF the difference, so that $C_{c2,3}=C_c\mp\Delta C/2$. Since $\Delta C\ll C_c+C_g$,

$$
\begin{aligned}
|\Delta V_X - \Delta V_Y| &\approx |\Delta V_{CK}|\,\frac{\partial}{\partial C_c}\!\left(\frac{C_c}{C_c + C_g}\right)\Delta C = |\Delta V_{CK}|\,\frac{C_g\,\Delta C}{(C_c + C_g)^2}\\
&= (3\ \mathrm{V})\frac{(100\ \mathrm{fF})(1\ \mathrm{fF})}{(109.5\ \mathrm{fF})^2} = 25.0\ \mathrm{mV},
\end{aligned}
$$

which confirms the result. (The cruder estimate $3\ \mathrm{V}\times 1\ \mathrm{fF}/110\ \mathrm{fF} = 27$ mV gives the same order of magnitude.)

### Step 4 — Common-mode jump and decay

The common-mode jump on a rising edge is $(\Delta V_X+\Delta V_Y)/2 \approx 0.260$ V. The 25 mV differential residue is about one eleventh of the 273 mV jump on $L_3$. If the coupling capacitors and the rest of the two paths match, the differential glitch vanishes.

Assuming equal small-signal drain resistances $R_D\parallel r_O$, the two jumps decay with $\tau_X=(R_D\parallel r_O)(109\ \mathrm{fF})$ and $\tau_Y=(R_D\parallel r_O)(110\ \mathrm{fF})$. Measured from one edge, the differential disturbance is the difference of these two decays.

$$\Delta(V_X-V_Y)(t)=\Delta V_X(0^+)e^{-t/\tau_X}-\Delta V_Y(0^+)e^{-t/\tau_Y}.$$

### Result

The differential glitch amplitude at a fast 3 V edge is 25 mV. Its polarity is negative at the rising edge and positive at the falling edge.

**Common mistake:** Adding the two glitches (≈ 0.52 V), as if they had opposite polarities. A rising clock edge pushes *both* lines up, so the disturbance is mostly common-mode.

**Common mistake:** Claiming that the differential glitch is zero because the arrangement "is differential". Here the coupling capacitances differ by 1 fF, which leaves 25 mV.

**Common mistake:** Using $C_g = 100$ fF alone as the divider denominator ($3\ \mathrm{V}\times 1/100 = 30$ mV), or quoting the single-ended 0.27 V as the differential glitch. The denominators are 109 fF and 110 fF.
