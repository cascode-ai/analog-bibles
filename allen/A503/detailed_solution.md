# Detailed solution - A503

Replace the continuous-time integrator's input resistor with a parasitic-insensitive noninverting switched-capacitor (SC) branch. During $\phi_1$, the input capacitor $C_1$ samples the selected source voltage; during $\phi_2$, its plates switch to ground and virtual ground so that a charge packet $C_1 v_s$ transfers into the integrating capacitor $C_I$ with a positive (noninverting) sign. Switches 1 and 2 select $v_{in}^*$ or $-V_{REF}$ during $\phi_1$, and charge conservation at the virtual-ground node gives the discrete-time difference equation.

### Step 1 — Circuit topology and switch phasing

- **Op amp and integrating capacitor $C_I$.** The op amp has its noninverting input grounded ($V_+ = 0$), and the integrating capacitor $C_I$ connects the inverting input (virtual ground, $V_- = 0$) to the output $v_{int}$. Before a conversion, if $V_{th} = 0$, closing a reset switch across $C_I$ forces the op amp into unity-gain feedback and initializes $v_{int}(0) = V_- = 0 = V_{th}$. If the comparator threshold is nonzero ($V_{th} \neq 0$), shorting $C_I$ with $V_+ = 0$ would only reset $v_{int}$ to $0$; instead, one can tie both $V_+$ and the $\phi_1$ reference of $C_1$'s right plate to $V_{th}$ (keeping $C_1$'s left plate switched between $v_s$ and ground) so that closing the reset switch across $C_I$ initializes $v_{int}(0) = V_{th}$ without altering the charge transfer, or precharge $C_I$ to $V_{th}$.
- **Input capacitor $C_1$ (4 switches).** Let $V_{cm}$ denote the op amp's noninverting reference ($V_{cm} = 0$ in the standard grounded configuration, or $V_{cm} = V_{th}$ for nonzero $V_{th}$):
  - Left plate: connected to the source bus on $\phi_1$, and to ground ($0\text{ V}$) on $\phi_2$.
  - Right plate: connected to $V_{cm}$ ($0\text{ V}$ when grounded) on $\phi_1$, and to the op amp's inverting input ($V_- = V_{cm}$) on $\phi_2$.
  - **Parasitic insensitivity:** The left-plate parasitic capacitance $C_{pL}$ is driven directly by voltage sources ($v_s$ on $\phi_1$, ground on $\phi_2$) and never connects to the summing node $V_-$. The right-plate parasitic capacitance $C_{pR}$ stays at the fixed potential $V_{cm}$ during both $\phi_1$ and $\phi_2$ ($\Delta v_{CpR} = 0$), so neither parasitic transfers charge to $C_I$. (Interchanging $\phi_1$ and $\phi_2$ on all switches gives an equally valid noninverting integrator that transfers charge on $\phi_1$.)
- **Switches 1 and 2.** Switch 1 connects $v_{in}^*$ and switch 2 connects $-V_{REF}$ to the source bus. To avoid two switches in series, they are merged directly with the $\phi_1$ left-plate switch: during run-up, the left plate connects to $v_{in}^*$ through a switch driven by $\phi_1\cdot\text{RUNUP}$; during run-down, it connects to $-V_{REF}$ through a switch driven by $\phi_1\cdot\overline{\text{RUNUP}}$. The digital control signal $\text{RUNUP}$ is asserted at the start of a conversion and cleared by the counter carry after $N_{REF}$ clock periods.
- **Comparator.** It compares $v_{int}$ with $V_{th}$ at the end of each $\phi_2$, after $v_{int}$ has settled. During run-up $v_{int} > V_{th}$ (comparator output high); during run-down, when $v_{int}$ falls back to (or below) $V_{th}$, the comparator transitions low and signals digital control to stop the counter.

### Step 2 — Charge transfer in one clock period

Let clock period $n-1$ span the interval $[(n-1)T, nT]$, with $\phi_1$ active in the first half and $\phi_2$ active in the second half, and let $v_s(n-1) \in \{v_{in}^*, -V_{REF}\}$ be the source selected during $\phi_1$ of period $n-1$.

At the end of $\phi_1$, $C_1$'s left plate is at $v_s(n-1)$ and its right plate is at $V_{cm}$ ($0\text{ V}$ when grounded), so the charge on its right plate is

$$
q_R(\phi_1) = C_1\bigl(V_{cm} - v_s(n-1)\bigr) \xrightarrow{V_{cm}=0} -C_1 v_s(n-1).
$$

Meanwhile $C_I$ is disconnected from $C_1$, so $v_{int}$ holds its previous value $v_{int}(n-1)$ and the charge on $C_I$'s left plate is $q_{I,L}(\phi_1) = C_I\bigl(V_{cm} - v_{int}(n-1)\bigr)$.

During $\phi_2$, $C_1$'s left plate connects to $0\text{ V}$ and its right plate connects to the inverting input $V_- = V_{cm}$, so

$$
q_R(\phi_2) = C_1(V_{cm} - 0) = C_1 V_{cm} \xrightarrow{V_{cm}=0} 0.
$$

Because $C_1$'s right plate and $C_I$'s left plate form an isolated node at $V_- = V_{cm}$ (and $C_{pR}$ remains at $V_{cm}$ with $\Delta q_{CpR} = 0$), total charge is conserved, $\Delta q_R + \Delta q_{I,L} = 0$:

$$
\bigl[q_R(\phi_2) - q_R(\phi_1)\bigr] + \bigl[q_{I,L}(\phi_2) - q_{I,L}(\phi_1)\bigr] = 0
\;\Longrightarrow\;
C_1 v_s(n-1) - C_I\,\Delta v_{int} = 0
\;\Longrightarrow\;
\Delta v_{int} = +\frac{C_1}{C_I}\,v_s(n-1).
$$

Both $V_{cm}$ and the parasitic capacitances cancel identically.

### Step 3 — Discrete-time relation and transfer function

Evaluating $v_{int}(n)$ at $t = nT$ — the end of $\phi_2$ of period $n-1$, which is also held throughout $\phi_1$ of period $n$ — with $v_s(n-1)$ held constant over period $n-1$ gives

$$
v_{int}(n) = v_{int}(n-1) + \frac{C_1}{C_I}\,v_s(n-1), \qquad
H(z) = \frac{V_{int}(z)}{V_s(z)} = \frac{C_1}{C_I}\,\frac{z^{-1}}{1 - z^{-1}},
$$

a noninverting, delayed discrete-time integrator. (For a general time-varying input $v_s(t)$ sampled at the falling edge of $\phi_1$ at $t = (n - \tfrac{1}{2})T$, the $\phi_1 \to \phi_2$ relation is $v_{int}(nT) = v_{int}((n-1)T) + \frac{C_1}{C_I}v_s((n-\tfrac{1}{2})T)$ with half-period delay $H_{21}(z) = \frac{C_1}{C_I}\frac{z^{-1/2}}{1 - z^{-1}}$, while observing the held output at $\phi_1$ gives the full-period delay $H_{11}(z) = \frac{C_1}{C_I}\frac{z^{-1}}{1 - z^{-1}}$. Here $v_{in}^*$ is already sampled-and-held and $-V_{REF}$ is DC, so $v_s((n-\tfrac{1}{2})T) = v_s(n-1)$.)

During run-up ($v_s = v_{in}^* > 0$), $v_{int}$ rises by $+\frac{C_1}{C_I}v_{in}^*$ per period; during run-down ($v_s = -V_{REF} < 0$), it falls by $-\frac{C_1}{C_I}V_{REF}$ per period.

### Step 4 — Dual-slope consistency and positive-reference alternative

Starting from $v_{int}(0) = V_{th}$, after $N_{REF}$ run-up periods the integrator reaches

$$
v_{int}(N_{REF}) = V_{th} + N_{REF}\frac{C_1}{C_I}\,v_{in}^*.
$$

Returning to $V_{th}$ during run-down requires $N_{out}$ periods satisfying $N_{out}\frac{C_1}{C_I}V_{REF} = N_{REF}\frac{C_1}{C_I}v_{in}^*$, so

$$
N_{out} = N_{REF}\,\frac{v_{in}^*}{V_{REF}}
$$

(quantized to an integer number of clock cycles when the comparator trips at the end of $\phi_2$), independent of the capacitor ratio $C_1/C_I$. Comparing the per-period step $\Delta v_{int} = \frac{C_1}{C_I}v_s$ with the continuous-time integrator step $\Delta v_{int} = K T v_s$ (where $K$ is the continuous-time integrator gain constant and $T$ is the clock period) gives the equivalence $K = \dfrac{C_1}{C_I T}$.

**Equivalent alternative without a negative reference:** One can keep a positive reference $+V_{REF}$ and drive the shared input capacitor $C_1$ as an inverting, delay-free SC branch during run-down ($\overline{\text{RUNUP}}$): connect the left plate to ground on $\phi_1$ and to $+V_{REF}$ on $\phi_2$ (with the left-plate switches driven by $\phi_1\cdot\text{RUNUP}$ to $v_{in}^*$, $\phi_2\cdot\text{RUNUP}$ and $\phi_1\cdot\overline{\text{RUNUP}}$ to ground, and $\phi_2\cdot\overline{\text{RUNUP}}$ to $+V_{REF}$), while keeping the right plate switched to $V_{cm}$ ($0\text{ V}$) on $\phi_1$ and to $V_-$ on $\phi_2$. During run-down, $q_R(\phi_1) = C_1 V_{cm}$ and $q_R(\phi_2) = C_1(V_{cm} - V_{REF})$, so $\Delta q_R = -C_1 V_{REF}$ and charge conservation gives

$$
-C_1 V_{REF} - C_I\,\Delta v_{int} = 0
\;\Longrightarrow\;
v_{int}(n) = v_{int}(n-1) - \frac{C_1}{C_I}\,V_{REF}.
$$

This produces the identical run-down slope, remains parasitic-insensitive, and — because the same $C_1$ is shared for both run-up and run-down — keeps $N_{out}$ independent of capacitor ratios.
