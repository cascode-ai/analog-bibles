# Detailed solution - G338

The multiplier sits in the feedback path of an inverting op-amp stage. Assume negative feedback, use the virtual ground to relate $Z$ to $V_{\text{in}}$, solve the multiplier equation for $V_{\text{out}}$, and then check for which $V_{\text{ref}}$ the feedback is actually negative.

### Step 1 — Virtual-ground node equation

With an ideal op amp in a negative-feedback loop, the differential input voltage is zero and no current enters the inputs. The non-inverting input is grounded, so the inverting node is a virtual ground at $0\ \mathrm{V}$. The two equal resistors $R$ connect that node to $V_{\text{in}}$ and to the multiplier output $Z$; KCL at the inverting node gives

$$
\frac{V_{\text{in}}-0}{R}+\frac{Z-0}{R}=0\quad\Longrightarrow\quad Z=-V_{\text{in}} .
$$

The op amp therefore drives its output to whatever value makes the multiplier produce exactly $-V_{\text{in}}$.

### Step 2 — Multiplier equation and transfer characteristic

The multiplier inputs are $X=V_{\text{out}}$ (the op-amp output) and $Y=V_{\text{ref}}$, so

$$
Z=0.1\,XY=0.1\,V_{\text{out}}V_{\text{ref}} .
$$

Equating with Step 1,

$$
0.1\,V_{\text{out}}V_{\text{ref}}=-V_{\text{in}}\quad\Longrightarrow\quad
V_{\text{out}}=-\frac{10\,V_{\text{in}}}{V_{\text{ref}}},
$$

where all voltages are in volts (because the multiplier scale constant is $0.1\ \mathrm{V}^{-1}$, the factor $-10$ carries units of $\mathrm{V}$).

The circuit is an analog divider: it computes $V_{\text{in}}/V_{\text{ref}}$ with a scale factor of $-10\ \mathrm{V}$. For a fixed $V_{\text{ref}} > 0$, the dc transfer characteristic $V_{\text{out}}$ versus $V_{\text{in}}$ is a straight line through the origin with slope $-10/V_{\text{ref}}$; for example, the slope is $-1$ at $V_{\text{ref}}=10\ \mathrm{V}$ and $-10$ at $V_{\text{ref}}=1\ \mathrm{V}$.

### Step 3 — Condition for negative feedback and operating limits

Step 1 assumed negative feedback, so we must check the loop polarity. Holding $V_{\text{in}}$ fixed, suppose $V_{\text{out}}$ rises by a small increment $\delta$. The multiplier output rises by $0.1\,V_{\text{ref}}\,\delta$, and through the equal $R$–$R$ divider the inverting node rises by half of that, $0.05\,V_{\text{ref}}\,\delta$. The feedback factor returned to the inverting input is therefore $f = \partial v_-/\partial V_{\text{out}} = 0.05\,V_{\text{ref}}$, and for an op amp of finite open-loop gain $A_0$ the loop gain is $T = A_0 f = 0.05\,A_0 V_{\text{ref}}$ (yielding $V_{\text{out}}/V_{\text{in}} = -(A_0/2)/(1 + 0.05\,A_0 V_{\text{ref}})$, which converges to $-10/V_{\text{ref}}$ as $A_0 \to \infty$ only when $T > 0$). Because this node drives the inverting input, the op amp pushes its output down, opposing the original change, only if $0.05\,V_{\text{ref}}\,\delta$ has the same sign as $\delta$:

$$
V_{\text{ref}}>0 .
$$

For $V_{\text{ref}}<0$, the multiplier inverts the fed-back signal, making $T < 0$ (positive feedback); the equilibrium is unstable and the output latches at a supply limit, so the divider formula does not apply. At $V_{\text{ref}}=0$, $Z=0$ identically, breaking the feedback path so the op amp operates open-loop and saturates for any $V_{\text{in}}\ne 0$. As $V_{\text{ref}}\to0^+$, the feedback factor $0.05\,V_{\text{ref}}$ (and hence the loop gain $T = 0.05\,A_0 V_{\text{ref}}$ for any finite $A_0$) vanishes while the required output $-10\,V_{\text{in}}/V_{\text{ref}}$ grows without bound, so the output saturates. With a typical $\pm10\ \mathrm{V}$ signal range on all ports, keeping $|V_{\text{out}}|\le10\ \mathrm{V}$ requires $|V_{\text{in}}|\le V_{\text{ref}}$ (with $0 < V_{\text{ref}} \le 10\ \mathrm{V}$, which also ensures $|Z| = |V_{\text{in}}| \le 10\ \mathrm{V}$).
