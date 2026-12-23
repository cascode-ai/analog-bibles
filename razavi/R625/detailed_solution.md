# Detailed solution - R625

**Approach.** After input offset storage, the residual input-referred offset is the amplifier's own offset divided by $1 + A_v$. So find how the amplifier's offset $V_{OS}$ and its gain $A_v$ change when the input-pair width is doubled at constant bias current, channel length, and load; both change by a factor of $\sqrt{2}$, in the favorable direction.

### Step 1 — Residual offset after input offset storage

Following the polarities in [Fig. 1] and [Fig. 2], define $V_{XY} = V_X - V_Y$ and $V_{out} = V_{out,\text{top}} - V_{out,\text{bot}}$ (top output is inverting, marked `−`; bottom output is non-inverting, marked `+`). With $V_{OS}$ in series with input $X$ (`+` at $X$, `−` at the amplifier `+` terminal), the amplifier model is $V_{out} = -A_v(V_{XY} - V_{OS})$. In the cancellation phase, $S_3$ and $S_4$ enforce negative unity-gain feedback with $V_{XY} = V_{out}$, so

$$
\begin{aligned}
V_{XY} &= -A_v(V_{XY} - V_{OS}),\\
V_{XY}(1 + A_v) &= A_vV_{OS},\\
V_{XY,0} &= \frac{A_v}{1 + A_v}V_{OS},
\end{aligned}
$$

which $C_1$, $C_2$ store with their left plates at $V_{CM}$. In the amplification phase X and Y float and, with $C_{in}$ neglected, $V_{XY} = V_{XY,0} + V_{in}$:

$$
\begin{aligned}
V_{out} &= -A_v\left(\frac{A_v}{1 + A_v}V_{OS} + V_{in} - V_{OS}\right)\\
&= -A_v\left(V_{in} - \frac{V_{OS}}{1 + A_v}\right).
\end{aligned}
$$

The output is zero for

$$V_{OS,tot} = \frac{V_{OS}}{1 + A_v} \approx \frac{V_{OS}}{A_v}\quad(A_v \gg 1),$$

so the result depends on both $V_{OS}$ and $A_v$, and both depend on the input-pair width.

### Step 2 — Effect of doubling $W$ on the overdrive and transconductance

At constant $I_D$ and $L$ (primes denote the new design; written for an NMOS input pair, with identical scaling for a PMOS input pair):

$$V_{ov} = \sqrt{\frac{2I_D}{\mu_nC_{ox}(W/L)}} \propto \frac{1}{\sqrt{W}} \quad\Longrightarrow\quad V_{ov}' = \frac{V_{ov}}{\sqrt{2}},$$

$$g_m = \sqrt{2\mu_nC_{ox}\frac{W}{L}I_D} \propto \sqrt{W} \quad\Longrightarrow\quad g_m' = \sqrt{2}\,g_m .$$

### Step 3 — Effect on the amplifier's own offset $V_{OS}$

For a differential pair with resistive loads $R_D$, the input-referred offset terms add in power (rms) for uncorrelated random mismatches:

$$\overline{V_{OS}^2} = \overline{\Delta V_{TH}^2} + \left(\frac{V_{ov}}{2}\right)^2\left[\overline{\left(\frac{\Delta(W/L)}{W/L}\right)^2} + \overline{\left(\frac{\Delta R_D}{R_D}\right)^2}\right]$$

(often written in worst-case magnitude form as $V_{OS} = \Delta V_{TH} + \frac{V_{ov}}{2}\left[\frac{\Delta(W/L)}{W/L} + \frac{\Delta R_D}{R_D}\right]$). Each contribution scales as follows:

- **Threshold mismatch.** By Pelgrom's area law, $\sigma(\Delta V_{TH}) = A_{VTH}/\sqrt{WL}$. Doubling $W$ at fixed $L$ doubles the gate area, so $\Delta V_{TH}$ falls by $\sqrt{2}$.
- **Load mismatch.** For unchanged resistive loads, $\Delta R_D/R_D$ is unchanged while the prefactor $V_{ov}/2$ falls by $\sqrt{2}$ (Step 2), so the resistive load term falls by $\sqrt{2}$. For unchanged PMOS current-source loads, the load drain-current mismatch $\Delta I_{D,P}$ is unchanged and is referred to the input as $\Delta I_{D,P}/g_{mN}$—specifically $(g_{mP}/g_{mN})\Delta V_{TH,P}$ for threshold mismatch and $(I_D/g_{mN})\frac{\Delta(W/L)_P}{(W/L)_P} = \frac{V_{ov,N}}{2}\frac{\Delta(W/L)_P}{(W/L)_P}$ for load $W/L$ mismatch. Since $g_{mN}$ rises by $\sqrt{2}$, both active-load terms also fall by $\sqrt{2}$.
- **Input-pair $W/L$ (current-factor) mismatch.** The prefactor $V_{ov}/2$ falls by $\sqrt{2}$. Under Pelgrom's area law, $\sigma(\Delta(W/L)/(W/L)) \propto 1/\sqrt{WL}$ also falls by $\sqrt{2}$, so this term drops by $\sqrt{2}\cdot\sqrt{2} = 2$ (or by $\sqrt{2}$ if the relative $W/L$ mismatch is treated as unchanged).

Because threshold mismatch and load mismatch typically dominate $V_{OS}$ in CMOS differential pairs (and all dominant terms fall by $\sqrt{2}$, with the smaller input-pair $W/L$ term falling even faster), the amplifier's own offset drops to

$$V_{OS}' \approx \frac{V_{OS}}{\sqrt{2}}$$

(strictly $V_{OS}' \lesssim V_{OS}/\sqrt{2}$ when input-pair $W/L$ mismatch is appreciable).

### Step 4 — Effect on the gain $A_v$

$A_v = g_m R_{out}$, where $R_{out} = R_D \parallel r_O$ (or $r_{OP} \parallel r_O$ for current-source loads) with $r_O = 1/(\lambda I_D)$. Because the bias current, channel length (hence $\lambda$), and loads are unchanged, $R_{out}$ is unchanged, and

$$A_v' = \sqrt{2}\,A_v .$$

### Step 5 — The new overall offset

For $A_v \gg 1$:

$$V_{OS,tot}' \approx \frac{V_{OS}'}{A_v'} = \frac{V_{OS}/\sqrt{2}}{\sqrt{2}\,A_v} = \frac{1}{2}\cdot\frac{V_{OS}}{A_v} = \frac{1}{2}V_{OS,tot}.$$

With the original design at $V_{OS,tot} = 1\ \mathrm{mV}$:

$$V_{OS,tot}' \approx \frac{1\ \mathrm{mV}}{2} = 0.5\ \mathrm{mV}.$$

**Finite-gain check.** Keeping the "$1 +$" term, the ratio of the new offset to the old one is

$$\frac{V_{OS}'/(1 + \sqrt{2}\,A_v)}{V_{OS}/(1 + A_v)} = \frac{1 + A_v}{\sqrt{2} + 2A_v}.$$

| Original $A_v$ | 10 | 30 | 100 | $\to\infty$ |
|---|---|---|---|---|
| New overall offset | 0.51 mV | 0.50 mV | 0.50 mV | 0.50 mV |

For any reasonable gain the answer is $0.5\ \mathrm{mV}$.

### Step 6 — Remarks on what was neglected

- **Input capacitance.** Let $C_{in}$ be the original single-ended input capacitance at each node ($X$ and $Y$ to ac ground) and let $C_1 = C_2 = C$. Because the capacitive divider $C/(C + C_{in})$ attenuates $V_{in}$ during amplification, the original residual offset is $\frac{V_{OS}}{1 + A_v}\left(1 + \frac{C_{in}}{C}\right)$. Doubling $W$ doubles $C_{in}$ to $2C_{in}$ (and if Miller capacitance $(1 + A_v)C_{gd}$ is significant, $C_{in}$ grows even faster because $A_v$ also increases by $\sqrt{2}$), giving a new factor $1 + 2C_{in}/C$. Relative to the original $1\ \mathrm{mV}$, the new-to-old offset ratio is therefore worsened by $\frac{1 + 2C_{in}/C}{1 + C_{in}/C}$, losing part of the improvement unless $C \gg C_{in}$.
- **Charge injection.** The mismatch in charge injected by $S_3$ and $S_4$ often limits the residual offset in practice. It does not scale with the amplifier's $V_{OS}$ and is neglected here, as instructed.

### Result

$$V_{OS,tot}' \approx \frac{V_{OS}/\sqrt{2}}{1 + \sqrt{2}\,A_v} \approx \frac{1\ \mathrm{mV}}{\sqrt{2}\cdot\sqrt{2}} = 0.5\ \mathrm{mV}.$$

Doubling the input-pair width at constant current lowers the amplifier's own offset by $\approx \sqrt{2}$ (larger area lowers $\Delta V_{TH}$; lower overdrive / larger $g_m$ lowers load and $W/L$ mismatch terms) and raises its gain by $\sqrt{2}$ ($g_m \propto \sqrt{W}$). The residual offset after storage, $V_{OS}/(1 + A_v)$, therefore halves, to about $0.5\ \mathrm{mV}$.

**Common mistake.** Assuming the offset stays at $1\ \mathrm{mV}$ because offset cancellation makes the result independent of the amplifier. The storage loop only divides the amplifier's offset by $1 + A_v$.

**Common mistake.** Considering only one of the two effects, which gives $1\ \mathrm{mV}/\sqrt{2} \approx 0.71\ \mathrm{mV}$. Doubling $W$ both reduces the offset and increases the gain.

**Common mistake.** Taking the gain as proportional to $W$ and concluding $0.25\ \mathrm{mV}$. For square-law devices at constant current, $g_m$ grows only as $\sqrt{W}$.
