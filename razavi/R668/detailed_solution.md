# Detailed solution - R668

**Approach.** Chain three requirements: constant dynamic range with $kT/C$ noise forces $C \to 4C$; a constant time constant $C/G_m$ then forces $G_m \to 4G_m$; and with the overdrive voltage halved, the square-law saturation relations $g_m = 2I_D/V_{ov}$ and $g_m = \mu C_{ox}(W/L)V_{ov}$ determine the drain current and aspect ratio of the input pair.

### Step 1 — Capacitor scaling (from the noise requirement)

The output swing is halved, so to maintain the same dynamic range the rms noise voltage $v_{n,\mathrm{rms}} = \sqrt{kT/C}$ must be halved, and the mean-square noise must drop to $1/4$ of its original value. With $\overline{v_n^2} = kT/C$:

$$\frac{kT}{C'} = \frac{1}{4}\cdot\frac{kT}{C} \quad\Rightarrow\quad C' = 4C .$$

All capacitors in the switched-capacitor network are multiplied by 4, which keeps their ratios (and hence the closed-loop gain and feedback factor, neglecting input parasitics) unchanged.

### Step 2 — Transconductance scaling (from the time constant)

Keeping the small-signal time constant $\tau \propto C/G_m$ unchanged with $C' = 4C$:

$$\frac{4C}{G_m'} = \frac{C}{G_m} \quad\Rightarrow\quad G_m' = 4G_m .$$

For a one-stage op amp with a balanced input differential pair ($M_1$, $M_2$), $G_m$ is the transconductance $g_{m1}$ of each input transistor (or scales directly with $g_{m1}$), so

$$g_{m1}' = 4g_{m1}.$$

### Step 3 — Square-law relations for the input transistors

Each input transistor ($M_1$, $M_2$) operates in saturation and carries $I_D = I_{SS}/2$. Under the long-channel square-law model (neglecting channel-length modulation), with overdrive voltage $V_{ov} = V_{GS} - V_{TH}$:

$$I_D = \frac{1}{2}\,\mu C_{ox}\,\frac{W}{L}\,V_{ov}^2, \qquad g_m = \mu C_{ox}\,\frac{W}{L}\,V_{ov} = \frac{2I_D}{V_{ov}} .$$

Given: $V_{ov}' = V_{ov}/2$, same $\mu C_{ox}$, and same channel length $L$.

### Step 4 — Drain current and tail current

From $g_m = 2I_D/V_{ov}$, we have $I_D = g_m V_{ov}/2$; substituting $g_m' = 4g_m$ and $V_{ov}' = V_{ov}/2$:

$$I_D' = \frac{(4g_m)(V_{ov}/2)}{2} = 2\cdot\frac{g_m V_{ov}}{2} = 2I_D ,$$

so the tail current doubles:

$$I_{SS}' = 2I_{SS}.$$

At half the overdrive voltage, the transconductance efficiency $g_m/I_D = 2/V_{ov}$ doubles, so a $4\times$ larger $g_m$ requires only $2\times$ the current.

### Step 5 — Aspect ratio

From $g_m = \mu C_{ox}(W/L)V_{ov}$:

$$\left(\frac{W}{L}\right)' = \frac{4g_m}{\mu C_{ox}(V_{ov}/2)} = 8\cdot\frac{g_m}{\mu C_{ox}V_{ov}} = 8\,\frac{W}{L}.$$

With $L$ fixed, $W' = 8W$. Check with the square-law drain-current equation:

$$I_D' = \frac{1}{2}\,\mu C_{ox}\left(8\,\frac{W}{L}\right)\left(\frac{V_{ov}}{2}\right)^2 = 8\cdot\frac{1}{4}\cdot\frac{1}{2}\,\mu C_{ox}\,\frac{W}{L}\,V_{ov}^2 = 2I_D .\ \checkmark$$

### Step 6 — Power and side effects

For a single-stage op amp whose total supply current is $I_{SS}$ (or scales directly with $I_{SS}$):

$$P' = V_{DD}'\,I_{SS}' = \frac{V_{DD}}{2}\cdot 2I_{SS} = V_{DD}I_{SS} = P :$$

the halved supply exactly offsets the doubled current.

**Numerical illustration.** Originally $I_{SS} = 1\ \mathrm{mA}$ ($I_D = 0.5\ \mathrm{mA}$ per device) and $V_{ov} = 0.2\ \mathrm{V}$, so $g_{m1} = 2(0.5\ \mathrm{mA})/(0.2\ \mathrm{V}) = 5\ \mathrm{mS}$. After scaling, $V_{ov}' = 0.1\ \mathrm{V}$ and $I_{SS}' = 2\ \mathrm{mA}$ ($I_D' = 1\ \mathrm{mA}$ per device), so $g_{m1}' = 2(1\ \mathrm{mA})/(0.1\ \mathrm{V}) = 20\ \mathrm{mS}$, four times larger, as required; meanwhile $(W/L)'/(W/L) = (g_{m1}'/V_{ov}')/(g_{m1}/V_{ov}) = (20/0.1)/(5/0.2) = 8$.

**Side effect.** The $8\times$ wider input devices have about $8\times$ the gate capacitance ($\approx \tfrac{2}{3}WLC_{ox}$), while the other capacitors grew only $4\times$; this extra input capacitance slightly reduces the feedback factor and loads the circuit.

### Result

- Tail current: $I_{SS} \to 2I_{SS}$ (each input device carries twice the current).
- Dimensions: $W/L \to 8\,W/L$, i.e., $W \to 8W$ at the same $L$.
- Power: $V_{DD}I_{SS} \to (V_{DD}/2)(2I_{SS})$, unchanged.

These follow from $C \times 4$ (halved rms $kT/C$ noise voltage, i.e., mean-square noise reduced to $1/4$), $G_m \times 4$ (same $C/G_m$), and the halved overdrive in $g_m = 2I_D/V_{ov} = \mu C_{ox}(W/L)V_{ov}$.

**Common mistake.** Scaling both the tail current and $W/L$ by 4, the factor of $g_m$. That holds only at constant overdrive; with $V_{ov}$ halved, the current rises only by 2 and $W/L$ by 8.

**Common mistake.** Reducing the current or width along with the supply, or keeping $G_m$ unchanged. The capacitors must grow by 4 for the noise target, so $G_m$ must grow by 4 to keep the speed, and the input pair gets bigger, not smaller.
