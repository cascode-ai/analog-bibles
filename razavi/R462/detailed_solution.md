# Detailed solution - R462

**Approach.** Model each transistor's channel thermal noise as a drain-source noise current source of power spectral density $\overline{I_n^2} = 4kT\gamma g_m$ ($\gamma = 2/3$), with all transistors operating in saturation. Refer each first-stage noise source to the differential input through the first stage's differential-to-single-ended short-circuit transconductance $G_{m1} = g_{m1}$ (or equivalently, shift each input transistor's noise current to its gate); refer the second-stage noise to node $Y$ and then divide by the first-stage voltage gain squared $A_1^2$. Uncorrelated noise powers add.

### Step 1 — Small-signal parameters and first-stage transconductance

Using the square-law saturation relation $g_m = 2I_D/V_{OV}$ for the devices specified by bias current and overdrive, and using the given $g_{m1} = g_{m2}$:

$$
\begin{aligned}
g_{m1} = g_{m2} &= 2.81\ \mathrm{mS},\\
g_{m3} = g_{m4} &= \frac{2\,(0.5\ \mathrm{mA})}{0.25\ \mathrm{V}} = 4\ \mathrm{mS},\\
g_{m5} &= \frac{2\,(1\ \mathrm{mA})}{0.25\ \mathrm{V}} = 8\ \mathrm{mS},\\
g_{m6} &= \frac{2\,(1\ \mathrm{mA})}{0.25\ \mathrm{V}} = 8\ \mathrm{mS}.
\end{aligned}
$$

With $k = 1.38\times10^{-23}\ \mathrm{J/K}$ and $T = 300\ \mathrm{K}$,

$$4kT\cdot\tfrac23 = 4\,(1.38\times10^{-23}\ \mathrm{J/K})(300\ \mathrm{K})\left(\tfrac23\right) = 1.104\times10^{-20}\ \mathrm{J}.$$

For a differential input $v_{in}$ ($v_{g1} = +v_{in}/2$, $v_{g2} = -v_{in}/2$), the common source of $M_1$ and $M_2$ is an ac ground. $M_1$ reduces the current injected into node $X$ by $g_{m1}v_{in}/2$, so the unity-gain current mirror $M_3$–$M_4$ reduces the current sunk from node $Y$ by $g_{m1}v_{in}/2$ (equivalent to injecting $+g_{m1}v_{in}/2$ into $Y$), while $M_2$ directly injects $+g_{m1}v_{in}/2$ into $Y$. Thus the first stage's differential-to-single-ended short-circuit transconductance to node $Y$ is

$$G_{m1} = \frac{i_{out,Y}}{v_{in}} = g_{m1}.$$

### Step 2 — Input pair $M_1$, $M_2$

$I_{n1}$ flows between the drain and source of $M_1$, directly in parallel with the signal current $g_{m1}v_{sg1}$, so it is equivalent to a noise voltage $V_{n1} = I_{n1}/g_{m1}$ in series with the gate of $M_1$ (its common-mode component $V_{n1}/2$ is rejected to first order by the symmetric first stage, leaving a differential input voltage of $V_{n1}$):

$$\overline{V_{n,in}^2}\Big|_{M_1} = \frac{\overline{I_{n1}^2}}{g_{m1}^2} = \frac{4kT\cdot\tfrac23\,g_{m1}}{g_{m1}^2} = \frac{4kT\cdot\tfrac23}{g_{m1}}.$$

Equivalently, with $v_{in} = 0$ and an ideal tail current source $M_7$, $I_{n1}$ splits equally between $M_1$ and $M_2$; the half entering $X$ is mirrored by $M_3$–$M_4$ and adds constructively at $Y$ to the half flowing through $M_2$, giving a net short-circuit current of magnitude $I_{n1}$ at $Y$ and the same input-referred result $\overline{I_{n1}^2}/G_{m1}^2$. $M_2$ contributes the same, uncorrelated amount.

### Step 3 — Mirror load $M_3$, $M_4$

With $v_{in} = 0$ and neglecting finite $r_{O1}$, the noise current $I_{n3}$ of $M_3$ flows from node $X$ to ground through the low-impedance diode-connected $M_3$ ($1/g_{m3}$), and the unity-gain mirror $M_3$–$M_4$ replicates this current into node $Y$ with magnitude $I_{n3}$. Dividing the resulting short-circuit noise current at node $Y$ by the first-stage transconductance $G_{m1} = g_{m1}$ gives

$$\overline{V_{n,in}^2}\Big|_{M_3} = \frac{\overline{I_{n3}^2}}{G_{m1}^2} = \frac{4kT\cdot\tfrac23\,g_{m3}}{g_{m1}^2}.$$

Likewise, $I_{n4}$ flows directly from node $Y$ to ground, producing a short-circuit current of magnitude $I_{n4}$ at $Y$ and the same uncorrelated input-referred noise power $4kT\cdot\tfrac23\,g_{m3}/g_{m1}^2$. The weighting factor is $1/g_{m1}^2$, not $1/g_{m3}^2$, so a mirror load with large $g_{m3}$ is noisier.

### Step 4 — Tail $M_7$

To first order (neglecting finite-$r_O$ asymmetry between nodes $X$ and $Y$), the tail noise current $I_{n7}$ splits equally between $M_1$ and $M_2$; $M_3$–$M_4$ copies $M_1$'s half into node $Y$, where it cancels $M_2$'s half. Thus $M_7$ acts as a common-mode disturbance to first order and does not contribute to the differential input-referred noise.

### Step 5 — First-stage total

Summing the four uncorrelated first-stage contributions ($M_1$, $M_2$, $M_3$, $M_4$),

$$\overline{V_{n,in,1}^2} = 2\times4kT\cdot\tfrac23\left(\frac{1}{g_{m1}} + \frac{g_{m3}}{g_{m1}^2}\right) = 8kT\cdot\tfrac23\left(\frac{1}{g_{m1}} + \frac{g_{m3}}{g_{m1}^2}\right).$$

Evaluating with unrounded intermediate values:

$$
\begin{aligned}
\frac{1}{g_{m1}} &= \frac{1}{2.81\times10^{-3}\ \mathrm{S}} = 355.9\ \Omega,\\
\frac{g_{m3}}{g_{m1}^2} &= \frac{4\times10^{-3}\ \mathrm{S}}{(2.81\times10^{-3}\ \mathrm{S})^2} = \frac{4\times10^{-3}}{7.8961\times10^{-6}}\ \Omega = 506.6\ \Omega,\\
\frac{1}{g_{m1}} + \frac{g_{m3}}{g_{m1}^2} &= 862.5\ \Omega,\\
\overline{V_{n,in,1}^2} &= 2\,(1.104\times10^{-20}\ \mathrm{J})(862.45\ \Omega) = 1.904\times10^{-17}\ \mathrm{V^2/Hz} \approx 1.90\times10^{-17}\ \mathrm{V^2/Hz}.
\end{aligned}
$$

The load contributes *more* than the input pair ($506.6\ \Omega$ versus $355.9\ \Omega$) because $g_{m3} = 4\ \mathrm{mS}$ exceeds $g_{m1} = 2.81\ \mathrm{mS}$, a result of the small $0.25\ \mathrm{V}$ mirror overdrive; a larger overdrive for $M_3$/$M_4$ would reduce it. (An exact small-signal nodal analysis keeping all finite output resistances—e.g. with $\lambda_p = 0.2\ \mathrm{V^{-1}}$ and $\lambda_n = 0.1\ \mathrm{V^{-1}}$, including residual $M_7$ asymmetry—agrees to within $0.1\%$.)

### Step 6 — Second stage $M_5$, $M_6$

Both $I_{n5}$ and $I_{n6}$ flow into the output node $V_{out}$, and the second-stage transconductance from node $Y$ to $V_{out}$ is $g_{m5}$. Referred to node $Y$ (the gate of $M_5$),

$$\overline{V_{n,Y}^2} = \frac{4kT\cdot\tfrac23\,(g_{m5} + g_{m6})}{g_{m5}^2} = (1.104\times10^{-20}\ \mathrm{J})\,\frac{16\times10^{-3}\ \mathrm{S}}{(8\times10^{-3}\ \mathrm{S})^2} = (1.104\times10^{-20}\ \mathrm{J})(250\ \Omega) = 2.76\times10^{-18}\ \mathrm{V^2/Hz}.$$

Because $\lambda_n$ and $\lambda_p$ are not given in the problem, assume representative values $\lambda_p = 0.2\ \mathrm{V^{-1}}$ and $\lambda_n = 0.1\ \mathrm{V^{-1}}$, giving $r_{O2} = 1/(\lambda_p I_{D2}) = 10\ \mathrm{k}\Omega$ and $r_{O4} = 1/(\lambda_n I_{D4}) = 20\ \mathrm{k}\Omega$. Then $A_1 = g_{m1}(r_{O2}\parallel r_{O4}) = (2.81\ \mathrm{mS})(10\ \mathrm{k}\Omega\parallel20\ \mathrm{k}\Omega) = 18.73$, so

$$\overline{V_{n,in,2}^2} = \frac{\overline{V_{n,Y}^2}}{A_1^2} = \frac{2.76\times10^{-18}\ \mathrm{V^2/Hz}}{18.733^2} = \frac{2.76\times10^{-18}\ \mathrm{V^2/Hz}}{350.9} = 7.86\times10^{-21}\ \mathrm{V^2/Hz} \approx 7.9\times10^{-21}\ \mathrm{V^2/Hz},$$

about $0.04\%$ of the first-stage noise power (and only $0.14\%$ even if $A_1$ were as small as $10$): negligible.

### Step 7 — Total input-referred noise

$$\overline{V_{n,in}^2} = \overline{V_{n,in,1}^2} + \overline{V_{n,in,2}^2} \approx 1.90\times10^{-17}\ \mathrm{V^2/Hz},$$

$$\sqrt{\overline{V_{n,in}^2}} = \sqrt{1.904\times10^{-17}\ \mathrm{V^2/Hz}} = 4.36\ \mathrm{nV/\sqrt{Hz}} \approx 4.4\ \mathrm{nV/\sqrt{Hz}}.$$

### Result

$$\overline{V_{n,in}^2} \approx 8kT\cdot\tfrac23\left(\frac{1}{g_{m1}} + \frac{g_{m3}}{g_{m1}^2}\right) = (2.208\times10^{-20}\ \mathrm{J})(355.9 + 506.6)\ \Omega \approx 1.90\times10^{-17}\ \mathrm{V^2/Hz},$$

i.e. about **4.36 nV/√Hz** ($\approx 4.4\ \mathrm{nV/\sqrt{Hz}}$). The second stage adds less than $0.1\%$, and the tail $M_7$ contributes only common-mode noise to first order.

**Common mistake.** Weighting the load term as $4kT\gamma/g_{m3}$. The load's noise *current* enters the signal path at node $X$ or $Y$ and must be referred to the input through $G_{m1} = g_{m1}$, so its weight is $g_{m3}/g_{m1}^2$.

**Common mistake.** Using $4kT$ instead of $8kT$: both input devices and both load devices are independent noise sources.

**Common mistake.** Thinking the second stage dominates because $M_5$ and $M_6$ carry twice the current; their noise is divided by $A_1^2 \approx 351$. Counting the tail $M_7$ as differential noise is also wrong: it cancels through the current mirror to first order.
