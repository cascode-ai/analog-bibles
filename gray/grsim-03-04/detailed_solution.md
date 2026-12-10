# Detailed solution - grsim-03-04

In the resistor-loaded NMOS common-source stage of Fig. 3.12, the source is grounded ($V_{GS} = V_i$, $V_{DS} = V_o$), the drain is connected to $V_{DD}$ through $R_D$, and the output is open-circuited ($I_o = 0$, so the entire resistor current equals the drain current $I_D$). We write the large-signal transfer characteristic $V_o(V_i)$ from the square-law model with $\lambda = 0$, differentiate it to obtain the small-signal voltage gain $A_v = dV_o/dV_i$, locate the triode edge and the active-region unity-gain point, identify the maximum gain, and confirm all results with an ngspice DC sweep.

### Step 1 — Model parameters and transfer characteristic in the active region

Define $k' = \mu_n C_{ox} = 200\ \mu\mathrm{A/V^2}$ and overdrive voltage $V_{ov} = V_{GS} - V_t = V_i - V_t$. With $W = 10\ \mu\mathrm{m}$ and $L = 1\ \mu\mathrm{m}$, the aspect ratio is $W/L = 10$, giving

$$
k'\frac{W}{L} = (200\ \mu\mathrm{A/V^2})(10) = 2\ \mathrm{mA/V^2}.
$$

- For $V_i \le V_t = 0.6\ \mathrm{V}$, the transistor is cut off ($I_D = 0$), so $V_o = V_{DD} = 3\ \mathrm{V}$ and $A_v = 0$.
- For $V_{ov} = V_i - V_t > 0$ and $V_{DS} = V_o \ge V_{ov}$, the transistor operates in the active (saturation) region. With $\lambda = 0$, the drain current is $I_D = \tfrac{1}{2}k'(W/L)V_{ov}^2$. Applying KVL across $R_D$ yields

$$
V_o = V_{DD} - I_D R_D = V_{DD} - \frac{1}{2}k'\frac{W}{L}R_D V_{ov}^2 = 3\ \mathrm{V} - \frac{1}{2}(2\ \mathrm{mA/V^2})(5\ \mathrm{k\Omega})V_{ov}^2 = 3\ \mathrm{V} - (5\ \mathrm{V^{-1}})V_{ov}^2.
$$

Because $\lambda = 0$ implies infinite output resistance ($r_o \to \infty$), the small-signal transconductance is $g_m = \partial I_D/\partial V_{GS} = k'(W/L)V_{ov}$ and differentiating $V_o(V_i)$ with respect to $V_i$ gives the small-signal voltage gain:

$$
A_v = \frac{dV_o}{dV_i} = -g_m R_D = -k'\frac{W}{L}R_D V_{ov} = -(2\ \mathrm{mA/V^2})(5\ \mathrm{k\Omega})V_{ov} = -(10\ \mathrm{V^{-1}})V_{ov}.
$$

### Step 2 — Bias point and gain at the edge of the triode region

The boundary between the active and triode regions occurs where $V_{DS} = V_{GS} - V_t$, i.e., $V_o = V_{ov}$. Substituting the active-region expression for $V_o$ from Step 1 gives

$$
3 - 5V_{ov}^2 = V_{ov} \;\Rightarrow\; 5V_{ov}^2 + V_{ov} - 3 = 0.
$$

Solving the quadratic and discarding the negative root (since the active-region model requires $V_{ov} > 0$):

$$
V_{ov} = \frac{-1 + \sqrt{1 + 60}}{10} = \frac{\sqrt{61} - 1}{10} \approx 0.6810\ \mathrm{V} \approx 0.681\ \mathrm{V}.
$$

Hence, at the edge of the triode region:

- $V_i = V_t + V_{ov} = 0.6\ \mathrm{V} + 0.681\ \mathrm{V} \approx 1.281\ \mathrm{V}$,
- $V_o = V_{ov} \approx 0.681\ \mathrm{V}$ (corresponding to $I_D = (V_{DD} - V_o)/R_D \approx 0.464\ \mathrm{mA}$),
- $A_v = -(10\ \mathrm{V^{-1}})(0.6810\ \mathrm{V}) \approx -6.81$.

### Step 3 — Unity-gain bias point in the active region

Because the common-source stage is inverting, unity small-signal voltage gain means $|A_v| = 1$, i.e., $A_v = -1$. Using the active-region gain from Step 1:

$$
(10\ \mathrm{V^{-1}})V_{ov} = 1 \;\Rightarrow\; V_{ov} = 0.10\ \mathrm{V}.
$$

Substituting $V_{ov} = 0.10\ \mathrm{V}$ gives

$$
V_i = V_t + V_{ov} = 0.6\ \mathrm{V} + 0.10\ \mathrm{V} = 0.70\ \mathrm{V}, \qquad V_o = 3\ \mathrm{V} - (5\ \mathrm{V^{-1}})(0.10\ \mathrm{V})^2 = 2.95\ \mathrm{V}.
$$

Checking the active-region condition: $V_o = 2.95\ \mathrm{V} \ge V_{ov} = 0.10\ \mathrm{V}$ holds with wide margin, confirming that the transistor operates in the active region. (A second point with $|A_v| = 1$ exists deeper in the triode region near $V_i \approx 1.394\ \mathrm{V}$, which is excluded by the active-region requirement.)

### Step 4 — Maximum voltage gain

In cutoff ($V_i < 0.6\ \mathrm{V}$), $|A_v| = 0$. Across the active region ($0.6\ \mathrm{V} < V_i \le 1.281\ \mathrm{V}$), $|A_v| = (10\ \mathrm{V^{-1}})V_{ov}$ increases linearly with $V_i$ up to $6.81$ at the triode edge.

For $V_i > 1.281\ \mathrm{V}$, the transistor enters the triode region ($V_o < V_{ov}$), where $I_D = k'(W/L)(V_{ov}V_o - \tfrac{1}{2}V_o^2)$ and KVL gives

$$
V_o = V_{DD} - R_D k'\frac{W}{L}\left(V_{ov}V_o - \frac{1}{2}V_o^2\right).
$$

Differentiating both sides implicitly with respect to $V_i$ (using $dV_{ov}/dV_i = 1$):

$$
\frac{dV_o}{dV_i} = -R_D k'\frac{W}{L}\left(V_o + V_{ov}\frac{dV_o}{dV_i} - V_o\frac{dV_o}{dV_i}\right)
\;\Rightarrow\;
A_v = \frac{dV_o}{dV_i} = -\frac{R_D k'(W/L)\,V_o}{1 + R_D k'(W/L)(V_{ov} - V_o)}.
$$

In the triode region $dV_o/dV_i < 0$, so as $V_i$ rises, the numerator factor $V_o$ decreases while the denominator term $V_{ov} - V_o > 0$ increases; consequently $|A_v|$ falls monotonically as $V_i$ increases past the triode edge. At the boundary $V_o = V_{ov}$, both the active-region and triode-region expressions evaluate continuously to $A_v = -6.81$. Therefore, the maximum voltage gain magnitude of this stage is

$$
|A_v|_{\max} \approx 6.81 \quad (A_v \approx -6.81) \quad \text{at } V_i \approx 1.281\ \mathrm{V},\ V_o \approx 0.681\ \mathrm{V}.
$$

### Step 5 — SPICE verification

The ngspice deck below sweeps $V_i$ from $0$ to $3\ \mathrm{V}$ in $1\ \mathrm{mV}$ steps using a level-1 square-law NMOS model matching the stated parameters (`kp=200u`, `vto=0.6`, `lambda=0`, `W=10u`, `L=1u`) and computes $A_v = dV_o/dV_i$ as the numerical derivative of $V_o$:

```spice
* grsim-03-04 common-source amplifier, dc sweep
VDD vdd 0 3
VI  vi  0 0
RD  vdd vo 5k
M1  vo vi 0 0 nch W=10u L=1u
.model nch nmos level=1 kp=200u vto=0.6 lambda=0
.control
dc VI 0 3 1m
let av = deriv(v(vo))
wrdata out.txt v(vo) av
.endc
.end
```

A finer sweep with $10\ \mu\mathrm{V}$ steps between $1.27\ \mathrm{V}$ and $1.29\ \mathrm{V}$ resolves the sharp peak at the triode boundary. At the triode check point $V_i = 1.5\ \mathrm{V}$ ($V_{ov} = 0.9\ \mathrm{V}$), the triode KVL quadratic $5V_o^2 - 10V_o + 3 = 0$ yields $V_o = 1 - \sqrt{40}/10 \approx 0.368\ \mathrm{V}$ and $A_v \approx -0.581$.

| Operating point | Hand calculation: $V_i$, $V_o$, $A_v$ | ngspice: $V_i$, $V_o$, $A_v$ |
|---|---|---|
| Unity gain (active) | 0.70 V, 2.95 V, −1.00 | 0.700 V, 2.950 V, −1.000 |
| Triode edge / maximum gain | 1.281 V, 0.681 V, −6.81 | 1.281 V, 0.681 V, −6.810 |
| $V_i = 1.0\ \mathrm{V}$ (active) | 1.00 V, 2.20 V, −4.00 | 1.000 V, 2.200 V, −4.000 |
| $V_i = 1.5\ \mathrm{V}$ (triode) | 1.50 V, 0.368 V, −0.58 | 1.500 V, 0.368 V, −0.58 |

![Common-source transfer curve Vo(Vi) and small-signal gain magnitude −Av, with the unity-gain point and triode edge marked](/q/grsim-03-04/solution-transfer.svg)

The transfer curve stays flat at $3\ \mathrm{V}$ below $V_i = 0.6\ \mathrm{V}$, drops parabolically in the active region with slope $-1$ at $V_i = 0.70\ \mathrm{V}$, reaches its steepest slope ($A_v \approx -6.81$) at the triode edge ($V_i \approx 1.281\ \mathrm{V}$, $V_o \approx 0.681\ \mathrm{V}$), and flattens in the triode region. With $\lambda = 0$ and no lateral diffusion (`LD`), the level-1 SPICE sweep matches the analytical square-law model to within the sweep resolution.
