# Detailed solution - A472

Use two 5-bit binary-weighted capacitor arrays built from the unit capacitor $C$. Size the series scaling (attenuating) capacitor $C_s$ so that the entire LSB section, seen through $C_s$, presents an effective unit capacitor $C$ terminating the MSB array; then the LSB section contributes exactly $1/32$ of its own 5-bit binary output. Verify the resulting 10-bit output by a Thevenin reduction with charge conservation at the MSB top node, and cross-check it with the direct two-node charge-conservation equations.

### Step 1 — The two 5-bit arrays

Label the input bits $b_0$ (MSB) through $b_9$ (LSB).

| Section | Capacitors (bit) | Total |
|---|---|---|
| MSB array (top plate = buffer input) | $16C\ (b_0),\ 8C\ (b_1),\ 4C\ (b_2),\ 2C\ (b_3),\ C\ (b_4)$ | $31C$ |
| LSB array | $16C\ (b_5),\ 8C\ (b_6),\ 4C\ (b_7),\ 2C\ (b_8),\ C\ (b_9)$, terminating $C$ (bottom plate grounded) | $32C$ |

During $\phi_1$, all capacitors are discharged to zero initial charge (both array top plates and all bottom plates are grounded). During $\phi_2$, each bit capacitor's bottom plate switches to $V_{REF}$ if $b_i = 1$ or to ground if $b_i = 0$, while the terminating capacitor's bottom plate stays grounded. As shown in Step 2, $C_s = \frac{32}{31}C > C$, so the unit capacitor $C$ is strictly the smallest capacitor in the design.

### Step 2 — Scaling capacitor $C_s$

For the MSB array to behave like a properly terminated 5-bit binary array, its top node must see a total capacitance of $32C$: its own $31C$ plus an effective unit capacitor $C$ from the LSB side. With all bottom plates driven by ideal voltage sources ($V_{REF}$ or ground), zeroing the sources places all six LSB-side capacitors in parallel from the LSB top plate to ground, giving a total LSB-side capacitance of $32C$. Therefore $C_s$ in series with $32C$ must equal $C$:

$$
\frac{1}{C_s}+\frac{1}{32C}=\frac{1}{C}
\quad\Longrightarrow\quad
\frac{1}{C_s}=\frac{31}{32C}
\quad\Longrightarrow\quad
C_s=\frac{32}{31}C\approx 1.032C .
$$

### Step 3 — Thevenin equivalent of the LSB side

Because all capacitors start discharged at the end of $\phi_1$, the LSB array disconnected from $C_s$ forms a capacitive divider with total capacitance $32C$. Its open-circuit top-plate voltage during $\phi_2$ is

$$
V_L=\frac{V_{REF}}{32C}\sum_{i=5}^{9}b_i\,2^{9-i}C=\frac{V_{REF}}{32}\sum_{i=5}^{9}b_i\,2^{9-i},
$$

behind a Thevenin source capacitance of $32C$. Connecting $C_s$ in series does not alter the open-circuit voltage (no charge flows into an open circuit), so looking from the MSB top node into $C_s$, the entire LSB stage is equivalent to a voltage source $V_L$ behind an effective capacitance

$$
C_{\mathrm{eq}}=\frac{(32C)\,C_s}{32C+C_s}=C .
$$

### Step 4 — Output voltage and two-node verification

The unity-gain buffer is ideal (infinite input impedance, zero charge drawn), so $v_{OUT}$ equals the MSB top-plate voltage. Applying charge conservation at the MSB top node (zero initial charge; $31C$ from the MSB array plus the effective $C$ from the LSB side, total $32C$):

$$
v_{OUT}=\frac{C\,V_{REF}\sum_{i=0}^{4}b_i\,2^{4-i}+C\,V_L}{32C}
=V_{REF}\sum_{i=0}^{4}\frac{b_i}{2^{i+1}}+\frac{V_L}{32}.
$$

Since $\frac{V_L}{32}=\frac{V_{REF}}{1024}\sum_{i=5}^{9}b_i\,2^{9-i}=V_{REF}\sum_{i=5}^{9}\frac{b_i}{2^{i+1}}$,

$$
v_{OUT}=V_{REF}\sum_{i=0}^{9}\frac{b_i}{2^{i+1}} ,
$$

which is the exact output of an ideal 10-bit binary DAC (LSB $= V_{REF}/1024$, full scale $= \frac{1023}{1024}V_{REF}$).

As a direct cross-check without Thevenin reduction, let $A = \sum_{i=0}^{4} b_i\,2^{4-i}$, $B = \sum_{i=5}^{9} b_i\,2^{9-i}$, and let $v_L$ be the loaded LSB top-plate voltage. Charge conservation at both top nodes gives

$$
\begin{aligned}
\text{LSB node:}&\quad 32C\,v_L + C_s\left(v_L - v_{OUT}\right) = C\,V_{REF}B,\\
\text{MSB node:}&\quad 31C\,v_{OUT} + C_s\left(v_{OUT} - v_L\right) = C\,V_{REF}A.
\end{aligned}
$$

Eliminating $v_L$ yields

$$
v_{OUT} = V_{REF}\,\frac{A(32C + C_s) + B\,C_s}{992C + 63C_s}.
$$

Substituting $C_s = \frac{32}{31}C$ reduces this identically to $v_{OUT} = V_{REF}\left(\frac{A}{32} + \frac{B}{1024}\right) = V_{REF}\sum_{i=0}^{9}\frac{b_i}{2^{i+1}}$ for all $1024$ input codes.

Compared with a single-stage 10-bit binary array, the largest-to-smallest capacitor ratio (element spread) drops from $512$ to $16$, and the total capacitance drops from $1024C$ to $31C + 32C + \frac{32}{31}C = \frac{1985}{31}C \approx 64.03C$ (about $64C$).
