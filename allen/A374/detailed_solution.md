# Detailed solution - A374

The output levels come from large-signal operation of the output stage: for $V_{OH}$ the p-channel M6 is driven hard on (gate at its lowest value) and operates in the triode (linear) region while sourcing the fixed bias current sunk by M7; for $V_{OL}$ M6 is off. The gain, resolution, and poles come from the small-signal model of the uncompensated two-stage amplifier around its linear transition region, where the two high-impedance nodes each form an independent real pole with their own node capacitance.

### Step 1 — $V_{OH}$

With $V_{G6}(\min)=0$ V, M6 has $V_{SG6}=V_{DD}-V_{G6}=2.5$ V, overdrive $V_{SG6}-|V_{TP}|=2.5-0.7=1.8$ V, and $\beta_6=K'_P(W/L)_6=(50\ \mu\mathrm{A/V^2})(38)=1900\ \mu\mathrm{A/V^2}$. First check its operating region: if M6 were in saturation, it would deliver

$$
I_{D6,\mathrm{sat}}=\frac{1}{2}\beta_6(V_{SG6}-|V_{TP}|)^2=\frac{1}{2}(1900\ \mu\mathrm{A/V^2})(1.8\ \mathrm V)^2=3078\ \mu\mathrm A \gg I_7=234\ \mu\mathrm A,
$$

where $I_7=234\ \mu$A is given directly in Fig. 1 (consistent with the current-mirror ratio $(35/4.5)\times 30\ \mu\mathrm{A}=233.3\ \mu$A). Because M6 must source only $I_7=234\ \mu$A at $V_{SG6}=2.5$ V, $v_{\mathrm{out}}$ rises close to $V_{DD}$ and M6 operates in the triode (linear) region ($V_{SD6}<V_{SG6}-|V_{TP}|$):

$$
I_7=\beta_6\Bigl[(V_{SG6}-|V_{TP}|)V_{SD6}-\frac{V_{SD6}^2}2\Bigr].
$$

Solving the quadratic for the physical triode root ($0<V_{SD6}<V_{SG6}-|V_{TP}|=1.8$ V; the larger root $3.53$ V lies outside the triode region),

$$
V_{SD6}=(V_{SG6}-|V_{TP}|)\Bigl[1-\sqrt{1-\frac{2I_7}{\beta_6(V_{SG6}-|V_{TP}|)^2}}\Bigr]
=(1.8\ \mathrm V)\bigl[1-\sqrt{1-0.0760}\bigr]=0.070\ \mathrm V,
$$
$$
V_{OH}=V_{DD}-V_{SD6}=2.5-0.070=2.43\ \mathrm V .
$$

Consistency check: $V_{SD6}=0.070\ \mathrm{V}<1.8\ \mathrm{V}$ confirms M6 is deep in triode, while M7 has $V_{GS7}-V_{TN}=V_{GS8}-V_{TN}=\sqrt{2(30\ \mu\mathrm{A})/[110\ \mu\mathrm{A/V^2}\cdot 4.5]}=0.35\ \mathrm{V}$ and $V_{DS7}=V_{OH}-V_{SS}=4.93\ \mathrm{V}\gg 0.35\ \mathrm{V}$, confirming M7 stays firmly in saturation.

### Step 2 — $V_{OL}$

When the first-stage output $v_{o1}$ rises toward $V_{DD}$, $V_{SG6}<|V_{TP}|$ and M6 turns off. With no DC load current (the output drives only $C_{II}$), M7 remains biased on ($V_{GS7}\approx 1.05\ \mathrm{V}>V_{TN}$) and pulls the output all the way down to $V_{SS}$ (its current falls to zero as it enters the triode region at $V_{DS7}=0$):

$$
V_{OL}=V_{SS}=-2.5\ \mathrm V .
$$

### Step 3 — DC gain

In the linear transition region all signal-path transistors operate in saturation. From Fig. 1, the tail current $I_5=30\ \mu$A splits equally at balance into $I_{D1}=I_{D2}=I_{D3}=I_{D4}=15\ \mu$A, and the output stage carries $I_{D6}=I_{D7}=I_7=234\ \mu$A. Using the standard hand-analysis small-signal parameters $g_m=\sqrt{2K'(W/L)I_D}$ and $g_{ds}=\lambda I_D$:

$$
g_{m1}=\sqrt{2(110\ \mu\mathrm{A/V^2})(3)(15\ \mu\mathrm A)}=99.5\ \mu\mathrm S,\qquad
g_{ds2}+g_{ds4}=(15\ \mu\mathrm A)(0.04+0.05)\ \mathrm{V^{-1}}=1.35\ \mu\mathrm S,
$$
$$
g_{m6}=\sqrt{2(50\ \mu\mathrm{A/V^2})(38)(234\ \mu\mathrm A)}=943\ \mu\mathrm S,\qquad
g_{ds6}+g_{ds7}=(234\ \mu\mathrm A)(0.05+0.04)\ \mathrm{V^{-1}}=21.06\ \mu\mathrm S .
$$

With $v_{G1}$ grounded and $v_{in}=v_{G2}$, the differential-to-single-ended first stage has inverting gain $A_{v1}=v_{o1}/v_{in}=-g_{m1}/(g_{ds2}+g_{ds4})=-73.70$ V/V, and the common-source second stage has inverting gain $A_{v2}=v_{\mathrm{out}}/v_{o1}=-g_{m6}/(g_{ds6}+g_{ds7})=-44.78$ V/V. The overall DC gain is therefore positive:

$$
A_v(0)=A_{v1}A_{v2}=\left(-\frac{g_{m1}}{g_{ds2}+g_{ds4}}\right)\left(-\frac{g_{m6}}{g_{ds6}+g_{ds7}}\right)=(-73.70)(-44.78)\approx 3300\ \mathrm{V/V}.
$$

### Step 4 — Input resolution

Using the unrounded values ($V_{OH}=2.430\ \mathrm{V}$, $A_v(0)=3300.1\ \mathrm{V/V}$):

$$
V_{in}(\min)=\frac{V_{OH}-V_{OL}}{A_v(0)}=\frac{2.43\ \mathrm V-(-2.5\ \mathrm V)}{3300}=1.49\ \mathrm{mV}\approx 1.5\ \mathrm{mV}.
$$

### Step 5 — Poles

Without a compensation capacitor bridging $v_{o1}$ and $v_{\mathrm{out}}$ (and with intrinsic overlap capacitances omitted from the given model), each high-impedance node forms an independent left-half-plane pole set by its total output conductance and capacitance to ground:

$$
p_1=-\frac{g_{ds2}+g_{ds4}}{C_I}=-\frac{1.35\ \mu\mathrm S}{0.2\ \mathrm{pF}}=-6.75\times10^6\ \mathrm{rad/s}\quad(f_{p1}=1.07\ \mathrm{MHz}),
$$
$$
p_2=-\frac{g_{ds6}+g_{ds7}}{C_{II}}=-\frac{21.06\ \mu\mathrm S}{5\ \mathrm{pF}}=-4.21\times10^6\ \mathrm{rad/s}\quad(f_{p2}=0.67\ \mathrm{MHz}).
$$

Note that $|p_2|<|p_1|$ here, so the output node sets the slightly lower-frequency pole, and the two poles lie close together (acceptable for an open-loop comparator that does not operate with negative feedback).

| Quantity | Value |
|---|---|
| $V_{OH}$ | 2.43 V |
| $V_{OL}$ | −2.5 V |
| $A_v(0)$ | ≈ 3300 V/V |
| $V_{in}(\min)$ | ≈ 1.49 mV (≈ 1.5 mV) |
| $p_1$ | $-6.75\times10^6$ rad/s (1.07 MHz) |
| $p_2$ | $-4.21\times10^6$ rad/s (0.67 MHz) |
