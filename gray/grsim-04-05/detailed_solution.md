# Detailed solution - grsim-04-05

In the MOS cascode current mirror, $M_1$ mirrors the reference current set by $M_3$, while $M_2$ (whose gate is held at $2V_{GS}$ by the diode-connected stack $M_4$–$M_3$) shields $M_1$'s drain from variations in $V_{OUT}$. Because $M_1$ presents an output resistance $r_{o1}$ at the source of $M_2$ and body effect is ignored ($\gamma = 0 \implies g_{mb2} = 0$), the small-signal output resistance is the source-degenerated cascode value $R_o = r_{o2}(1 + g_{m2}r_{o1}) + r_{o1}$. Below we compute the device parameters, derive $R_o$, identify the two $I_{OUT}$–$V_{OUT}$ breakpoints, and verify all results in ngspice.

### Step 1 — Effective dimensions and small-signal parameters

Accounting for lateral diffusion $L_d = 0.09\ \mu\mathrm{m}$ with $X_d = 0$, the effective channel length and aspect ratio of all four identical devices are

$$
L_{\mathrm{eff}} = L_{\mathrm{drawn}} - 2L_d - X_d = 1 - 2(0.09) - 0 = 0.82\ \mu\mathrm{m}, \qquad
\frac{W}{L_{\mathrm{eff}}} = \frac{100}{0.82} = 121.95.
$$

In the active region with $I_D = I_{IN} = 100\ \mu\mathrm{A}$, the simplified square-law relation $I_D = \frac{1}{2}k'(W/L_{\mathrm{eff}})V_{ov}^2$ (keeping unrounded intermediate values) gives

$$
V_{ov} = \sqrt{\frac{2I_D}{k'(W/L_{\mathrm{eff}})}} = \sqrt{\frac{2(100\ \mu\mathrm{A})}{(194\ \mu\mathrm{A/V^2})(100/0.82)}} = 0.09194\ \mathrm{V} \approx 0.092\ \mathrm{V},
$$

$$
g_m = \frac{2I_D}{V_{ov}} = \sqrt{2k'\frac{W}{L_{\mathrm{eff}}}I_D} = 2.175\ \mathrm{mS}, \qquad
r_o = \frac{1}{\lambda I_D} = \frac{1}{(0.0244\ \mathrm{V^{-1}})(100\ \mu\mathrm{A})} = 409.8\ \mathrm{k\Omega} \approx 410\ \mathrm{k\Omega}.
$$

(Using the unrounded $\lambda = (dX_d/dV_{DS})/L_{\mathrm{eff}} = 0.02/0.82 = 0.02439\ \mathrm{V^{-1}}$ gives $r_o = 410.0\ \mathrm{k\Omega}$ exactly.)

### Step 2 — Small-signal output resistance

At dc and low frequencies, MOSFET gate currents are zero, so a test signal applied at $V_{OUT}$ cannot perturb the bias branch $M_4$–$M_3$. Both $M_1$'s gate and $M_2$'s gate are therefore exact ac grounds ($v_{g1} = v_{g2} = 0$). With $v_{gs1} = 0$, $M_1$ reduces to its output resistance $r_{o1}$ between $M_2$'s source and ground.

Applying a test voltage $v_x$ and test current $i_x$ at the drain of $M_2$, the entire current $i_x$ flows out of $M_2$'s source into $r_{o1}$, raising $M_2$'s source by $v_{s2} = i_x r_{o1}$ and making $v_{gs2} = -i_x r_{o1}$. Ignoring body effect ($g_{mb2} = 0$), KCL at the drain of $M_2$ gives

$$
i_x = g_{m2}v_{gs2} + \frac{v_x - v_{s2}}{r_{o2}} = -g_{m2}r_{o1}i_x + \frac{v_x - i_x r_{o1}}{r_{o2}}.
$$

Solving for $R_o = v_x / i_x$ with $g_{m2}r_{o1} = (2.175\ \mathrm{mS})(409.8\ \mathrm{k\Omega}) = 891.5$ yields

$$
R_o = r_{o2}(1 + g_{m2}r_{o1}) + r_{o1} = 409.8\ \mathrm{k\Omega}\,(1 + 891.5) + 409.8\ \mathrm{k\Omega} = 366.2\ \mathrm{M\Omega} \approx 366\ \mathrm{M\Omega},
$$

which is nearly equal to the cascode approximation $g_m r_o^2 = 365.4\ \mathrm{M\Omega}$ (using exact $\lambda = 0.02/0.82\ \mathrm{V^{-1}}$ gives $R_o = 366.5\ \mathrm{M\Omega}$).

### Step 3 — Operating regions and breakpoints of the $I_{OUT}$–$V_{OUT}$ characteristic

The diode-connected input stack $M_4$–$M_3$ fixes $M_1$'s gate at $V_{G1} = V_{GS} = V_t + V_{ov} = 0.692\ \mathrm{V}$ and $M_2$'s gate at $V_{G2} = 2V_{GS} = 2(V_t + V_{ov}) = 1.384\ \mathrm{V}$. Whenever both $M_1$ and $M_2$ are active, $M_1$'s drain sits one $V_{GS}$ below $V_{G2}$, at $V_{DS1} = V_t + V_{ov} = 0.692\ \mathrm{V}$ (matching $V_{DS3}$).

1. **Lower breakpoint ($M_1$ enters the active region, $V_{OUT} \approx 0.09\text{–}0.10\ \mathrm{V}$):** $M_1$ requires $V_{DS1} \ge V_{ov} \approx 0.092\ \mathrm{V}$. At this boundary $M_2$ is deep in the triode region with a large overdrive $V_{GS2} - V_t = V_{G2} - V_{DS1} - V_t \approx 0.69\ \mathrm{V}$ and small on-resistance $R_{\mathrm{on}2} \approx [k'(W/L_{\mathrm{eff}})(V_{GS2}-V_t)]^{-1} \approx 61\ \Omega$, so $M_2$ drops only $V_{DS2} \approx 6\ \mathrm{mV}$. Hence $M_1$ enters the active region at $V_{OUT} = V_{ov} + V_{DS2} \approx 0.097\text{–}0.098\ \mathrm{V}$. Below this voltage both transistors are in triode and $I_{OUT}$ rises steeply from $0$.
2. **Intermediate region ($0.097\ \mathrm{V} < V_{OUT} < 0.782\ \mathrm{V}$):** $M_1$ is active while $M_2$ remains in triode. Because $V_{DS1}$ is reduced from $0.69\ \mathrm{V}$ down to $0.09\ \mathrm{V}$ at the lower knee, channel-length modulation lowers $I_{OUT}$ by roughly $\lambda V_t/(1+\lambda V_{GS}) \approx 1.4\%$, to $98.6\ \mu\mathrm{A}$. As $V_{OUT}$ increases through this region, $V_{DS1}$ tracks $V_{OUT}$ closely through $M_2$'s small triode resistance, so the output resistance is near that of a simple mirror, $R_o \approx r_{o1} \approx 0.42\text{–}0.52\ \mathrm{M\Omega}$ (slope $\approx 2.3\ \mu\mathrm{A/V}$), raising $I_{OUT}$ gently from $98.6\ \mu\mathrm{A}$ to $100.0\ \mu\mathrm{A}$.
3. **Upper breakpoint ($M_2$ enters the active region, $V_{OUT(\min)} \approx 0.78\ \mathrm{V}$):** $M_2$ requires $V_{DS2} \ge V_{GS2} - V_t$, i.e., $V_{OUT} - V_{DS1} \ge V_{G2} - V_{DS1} - V_t$, which simplifies directly to

$$
V_{OUT(\min)} = V_{G2} - V_t = V_t + 2V_{ov} = 0.6 + 2(0.0919) = 0.784\ \mathrm{V} \approx 0.78\ \mathrm{V}.
$$

Above $0.78\ \mathrm{V}$ both devices are active, $M_2$ shields $M_1$'s drain, and the curve becomes flat at $I_{OUT} \approx 100.0\ \mu\mathrm{A}$ with slope $1/R_o \approx 2.7\ \mathrm{nA/V}$ (hand).

### Step 4 — SPICE verification

```spice
* grsim-04-05 MOS cascode current mirror
VDD  vdd 0 3
IIN  vdd g4 100u
M4   g4 g4 g3 0 nch W=100u L=0.82u
M3   g3 g3 0 0 nch W=100u L=0.82u
M2   out g4 d1 0 nch W=100u L=0.82u
M1   d1 g3 0 0 nch W=100u L=0.82u
VOUT out 0 2
.model nch nmos level=1 kp=194u vto=0.6 lambda=0.0244 gamma=0
.control
op
tf v(d1) VOUT
print all
dc VOUT 0 3 1m
let iout = -i(VOUT)
wrdata iv.txt iout
.endc
.end
```

Entering `L = 0.82u` directly (with `LD = 0`) is identical in ngspice to entering `L = 1u` with `LD = 0.09u` in `.model`. The input resistance reported by `.tf` at `VOUT = 2 V` is $R_o$.

| Quantity | Hand | ngspice (Level-1) |
|---|---|---|
| $V_{G2} = 2V_{GS}$ | $1.384\ \mathrm{V}$ | $1.382\ \mathrm{V}$ |
| $V_{DS1}$ (at $V_{OUT} = 2\ \mathrm{V}$) | $0.692\ \mathrm{V}$ | $0.692\ \mathrm{V}$ |
| Lower / upper breakpoint | $0.092\text{–}0.098\ \mathrm{V}$ / $0.784\ \mathrm{V}$ | $0.097\ \mathrm{V}$ / $0.782\ \mathrm{V}$ |
| $R_o$ (at $V_{OUT} = 2\ \mathrm{V}$) | $366\ \mathrm{M\Omega}$ | $390\ \mathrm{M\Omega}$ (`.tf` and $1.5\text{–}2.5\ \mathrm{V}$ slope) |
| $R_o$ across $V_{OUT} = 1 / 2 / 3\ \mathrm{V}$ | $366\ \mathrm{M\Omega}$ | $376 / 390 / 404\ \mathrm{M\Omega}$ |
| $I_{OUT}$ at $0.09 / 0.097 / 0.2 / 0.782 / 2\ \mathrm{V}$ | — | $97.9 / 98.6 / 98.8 / 100.0 / 100.0\ \mu\mathrm{A}$ |

![ngspice IOUT–VOUT characteristic of the MOS cascode current mirror from 0 to 3 V, with breakpoints at 0.097 V and 0.782 V and a zoomed inset around 100 μA](/q/grsim-04-05/solution-iv.svg)

At $V_{OUT} = 2\ \mathrm{V}$ ($V_{DS1} = 0.692\ \mathrm{V}$, $V_{DS2} = 1.308\ \mathrm{V}$), the simulated $R_o = 390.1\ \mathrm{M\Omega}$ is $6.5\%$ higher than the simplified hand estimate ($366.2\ \mathrm{M\Omega}$). This arises directly from the Level-1 current law $I_D = \frac{1}{2}k'(W/L_{\mathrm{eff}})V_{ov}^2(1+\lambda V_{DS})$: at fixed $I_D$, $r_o = (1+\lambda V_{DS})/(\lambda I_D)$ scales as $(1+\lambda V_{DS})$ while $g_m = \sqrt{2k'(W/L_{\mathrm{eff}})I_D(1+\lambda V_{DS})}$ scales as $\sqrt{1+\lambda V_{DS}}$, so the dominant term $g_{m2}r_{o1}r_{o2}$ increases by

$$
(1+\lambda V_{DS1})(1+\lambda V_{DS2})^{3/2} = (1.0169)(1.0319)^{3/2} = 1.066 \quad (+6.6\%).
$$

For the same reason, as $V_{OUT}$ (and thus $V_{DS2}$) increases from $1\ \mathrm{V}$ to $3\ \mathrm{V}$, the simulated $R_o$ rises smoothly from $376\ \mathrm{M\Omega}$ to $404\ \mathrm{M\Omega}$. The plotted curve and zoomed inset clearly confirm all three regions: steep triode rise below $0.097\ \mathrm{V}$, gentle ramp from $98.6$ to $100.0\ \mu\mathrm{A}$ between $0.097\ \mathrm{V}$ and $0.782\ \mathrm{V}$, and the flat cascode plateau above $0.782\ \mathrm{V}$.
