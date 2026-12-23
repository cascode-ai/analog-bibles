# Detailed solution - R450

**Approach.** A 1-V step far exceeds the linear input range of the pair, so the response starts with **slewing**: $M_2$ turns off, $M_1$ takes all of $I_{SS}$, and the mirror pushes a constant current into the capacitive divider, so X rises linearly. Once $V_{in} - V_X$ reaches the edge of the linear range, $M_2$ turns on and its current grows. Compute (1) the slewing time until $M_2$ turns on and (2) the extra time for $I_{D2}$ to reach $0.1I_{SS}$, from the large-signal pair characteristic.

### Step 1 — Initial state: $M_2$ turns off

Before the step $V_{in} = V_X$, so

$$I_{D1} = I_{D2} = \frac{I_{SS}}{2} = 0.5\ \mathrm{mA}.$$

X cannot jump, since $V_{out}$ above the divider changes only as fast as a finite current charges the capacitors and $M_2$'s gate draws no current (transistor capacitances neglected). For a positive $+1$-V step (a $-1$-V step would turn $M_1$ off and jump $I_{D2}$ immediately to $I_{SS}$, never crossing $0.1I_{SS}$), at $t = 0^+$

$$\Delta V \equiv V_{in} - V_X = 1\ \mathrm{V}.$$

With $k \equiv \mu_nC_{ox}(W/L) = (134\ \mu\mathrm{A/V^2})(100/0.5) = 0.0268\ \mathrm{A/V^2}$, one device takes the entire tail current when $|\Delta V|$ exceeds

$$\Delta V_{max} = \sqrt{\frac{2I_{SS}}{k}} = \sqrt{\frac{2\,(1\ \mathrm{mA})}{0.0268\ \mathrm{A/V^2}}} = \sqrt{0.07463\ \mathrm{V^2}} = 0.2732\ \mathrm{V} \approx 0.273\ \mathrm{V}.$$

Since $1\ \mathrm{V} > 0.2732\ \mathrm{V}$:

$$I_{D1} = I_{SS} = 1\ \mathrm{mA}, \qquad I_{D2} = 0 .$$

### Step 2 — Slewing: how fast X rises

$M_4$ mirrors $I_{D1} = 1$ mA into the output, and with $M_2$ off all of it flows into $C_1$ in series with $C_2$:

$$C_s = \frac{C_1C_2}{C_1 + C_2} = 0.25\ \mathrm{pF}, \qquad \frac{dV_{out}}{dt} = \frac{I_{SS}}{C_s} = \frac{1\ \mathrm{mA}}{0.25\ \mathrm{pF}} = 4\ \mathrm{V/ns}.$$

The same current flows through $C_1$ into X and on through $C_2$, so

$$\frac{dV_X}{dt} = \frac{I_{SS}}{C_2} = \frac{1\ \mathrm{mA}}{0.5\ \mathrm{pF}} = 2\ \mathrm{V/ns}$$

(equivalently $\beta\,dV_{out}/dt$ with $\beta = C_1/(C_1 + C_2) = 0.5$).

### Step 3 — Time until $M_2$ turns on

$V_{in}$ is constant, so $\Delta V$ falls as X rises. $M_2$ turns on when $\Delta V$ has fallen from $1\ \mathrm{V}$ to $0.2732\ \mathrm{V}$, i.e. X has risen by $1 - 0.2732 = 0.7268\ \mathrm{V}$:

$$t_1 = \frac{1\ \mathrm{V} - 0.2732\ \mathrm{V}}{2\ \mathrm{V/ns}} = 0.3634\ \mathrm{ns} \approx 0.363\ \mathrm{ns}.$$

Meanwhile the output rises by $4\ \mathrm{V/ns}\times 0.3634\ \mathrm{ns} = 1.454\ \mathrm{V}$ ($M_4$ stays saturated, as given). Because $V_{out}$ rises faster than $V_X$, $V_{out} - V_X$ increases by $+0.727\ \mathrm{V}$ (and rises further in Step 5), so $M_2$ enters and remains in saturation once it turns on.

### Step 4 — The value of $\Delta V$ at which $I_{D2} = 0.1I_{SS}$

The target is $I_{D2} = 0.1\ \mathrm{mA}$, so $I_{D1} = I_{SS} - I_{D2} = 0.9\ \mathrm{mA}$. The two devices share the source node and threshold voltage (any body effect cancels identically), so $\Delta V = V_{ov1} - V_{ov2}$ with $V_{ov} = \sqrt{2I_D/k}$:

$$
\begin{aligned}
V_{ov1} &= \sqrt{\frac{2\,(0.9\ \mathrm{mA})}{0.0268\ \mathrm{A/V^2}}} = \sqrt{0.06716}\ \mathrm{V} = 0.2592\ \mathrm{V},\\
V_{ov2} &= \sqrt{\frac{2\,(0.1\ \mathrm{mA})}{0.0268\ \mathrm{A/V^2}}} = \sqrt{0.007463}\ \mathrm{V} = 0.0864\ \mathrm{V},\\
\Delta V &= 0.2592\ \mathrm{V} - 0.0864\ \mathrm{V} = 0.1728\ \mathrm{V} \approx 0.173\ \mathrm{V}.
\end{aligned}
$$

(Algebraically, $\Delta V = (\sqrt{0.9}-\sqrt{0.1})\sqrt{2I_{SS}/k} = \sqrt{0.8I_{SS}/k}$.) Check with the pair characteristic

$$I_{D1} - I_{D2} = \frac{k}{2}\,\Delta V\sqrt{\frac{4I_{SS}}{k} - \Delta V^2} ;$$

with $\Delta V = 0.1728\ \mathrm{V}$ and $4I_{SS}/k = 0.14925\ \mathrm{V^2}$, $0.0134\times 0.1728\times\sqrt{0.14925 - 0.02985} = 0.0134\times 0.1728\times 0.3455 = 0.800\ \mathrm{mA} = 0.9 - 0.1\ \mathrm{mA}$. ✓

### Step 5 — Time from $M_2$ turn-on to $I_{D2} = 0.1I_{SS}$

Now the mirror delivers $I_{D4} = I_{D1}$ while $M_2$ removes $I_{D2}$, so the net current into the capacitors is $I_{D1} - I_{D2}$:

$$\frac{dV_X}{dt} = \frac{I_{D1} - I_{D2}}{C_2}, \qquad \frac{d\Delta V}{dt} = -\frac{I_{D1} - I_{D2}}{C_2}.$$

Let $a \equiv 4I_{SS}/k = 0.14925\ \mathrm{V^2}$ ($\sqrt{a} = 0.3863\ \mathrm{V}$), so the limits are $x_2 = \sqrt{a/2} = 0.2732\ \mathrm{V}$ and $x_1 = \sqrt{a/5} = 0.1728\ \mathrm{V}$. Integrating as $\Delta V$ falls from $x_2$ to $x_1$:

$$t_2 = C_2\int_{x_1}^{x_2}\frac{d\Delta V}{I_{D1} - I_{D2}} = \frac{C_2}{k/2}\int_{x_1}^{x_2}\frac{dx}{x\sqrt{a - x^2}}.$$

The antiderivative is

$$\int\frac{dx}{x\sqrt{a - x^2}} = -\frac{1}{\sqrt{a}}\ln\frac{\sqrt{a} + \sqrt{a - x^2}}{x}.$$

Evaluating at the two endpoints using the unrounded expressions $x_2 = \sqrt{a/2}$ and $x_1 = \sqrt{a/5}$:

$$
\begin{aligned}
x_2 = 0.2732\ \mathrm{V}:&\quad \frac{\sqrt{a} + \sqrt{a - x_2^2}}{x_2} = 1 + \sqrt{2} = 2.4142,\quad \ln 2.4142 = 0.8814,\\
x_1 = 0.1728\ \mathrm{V}:&\quad \frac{\sqrt{a} + \sqrt{a - x_1^2}}{x_1} = 2 + \sqrt{5} = 4.2361,\quad \ln 4.2361 = 1.4436.
\end{aligned}
$$

So the integral is $(1.4436 - 0.8814)/0.3863\ \mathrm{V} = 1.455\ \mathrm{V^{-1}}$, and

$$t_2 = \frac{0.5\ \mathrm{pF}}{0.0134\ \mathrm{A/V^2}}\times 1.455\ \mathrm{V^{-1}} = (3.731\times 10^{-11}\ \mathrm{s\cdot V})(1.455\ \mathrm{V^{-1}}) = 5.43\times 10^{-11}\ \mathrm{s} \approx 0.0543\ \mathrm{ns} \approx 0.054\ \mathrm{ns}.$$

Check: the net current falls only from $1\ \mathrm{mA}$ to $0.8\ \mathrm{mA}$ here; a constant $1\ \mathrm{mA}$ would give $t_2 = C_2(0.1004\ \mathrm{V})/(1\ \mathrm{mA}) = 0.0502\ \mathrm{ns}$ and $0.8\ \mathrm{mA}$ would give $0.0628\ \mathrm{ns}$, bracketing $0.0543\ \mathrm{ns}$.

### Step 6 — Total time

$$t = t_1 + t_2 = 0.3634\ \mathrm{ns} + 0.0543\ \mathrm{ns} = 0.4177\ \mathrm{ns} \approx 0.42\ \mathrm{ns}.$$

| Phase | $\Delta V = V_{in} - V_X$ | $I_{D2}$ | Current into $C_1$–$C_2$ | Duration |
|---|---|---|---|---|
| Slewing | $1\ \mathrm{V} \to 0.273\ \mathrm{V}$ | $0$ | $1\ \mathrm{mA}$ (constant) | $0.363\ \mathrm{ns}$ |
| $M_2$ turning on | $0.273\ \mathrm{V} \to 0.173\ \mathrm{V}$ | $0 \to 0.1\ \mathrm{mA}$ | $1\ \mathrm{mA} \to 0.8\ \mathrm{mA}$ | $0.054\ \mathrm{ns}$ |

### Result

$I_{D2}$ reaches $0.1I_{SS}$ about **0.42 ns** ($0.418\ \mathrm{ns}$) after the step: about $0.363\ \mathrm{ns}$ of slewing (with $M_2$ off, $I_{SS}$ charging the series $C_1$–$C_2$, X rising at $I_{SS}/C_2 = 2\ \mathrm{V/ns}$ until $V_{in} - V_X = 0.273\ \mathrm{V}$), plus about $0.054\ \mathrm{ns}$ while $M_2$ turns on and its current grows to $0.1\ \mathrm{mA}$ (at $V_{in} - V_X = 0.173\ \mathrm{V}$).

**Common mistake.** Treating the 1-V step with small-signal (exponential) settling. A pair with $\sqrt{2I_{SS}/k} = 0.27$ V of linear range is completely switched, so the response starts with a constant-current ramp and $M_2$ stays off for the first 0.36 ns.

**Common mistake.** Using $I_{SS}/(C_1 + C_2) = 1$ V/ns or the output slope 4 V/ns for X, which gives about 0.8 ns or 0.2 ns. The current flows *through* $C_1$ and $C_2$ in series, so X rises at $I_{SS}/C_2 = 2$ V/ns.

**Common mistake.** Stopping when $M_2$ turns on (0.36 ns), where $I_{D2} = 0$; $\Delta V$ must fall further, to 0.173 V.
