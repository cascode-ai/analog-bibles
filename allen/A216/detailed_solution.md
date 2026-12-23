# Detailed solution - A216

Compute the small-signal parameters of M1 and M2 at the given bias, including the body transconductance of M1 (its source sits 5 V above its bulk), then write KCL at the output node to get the gain and the output resistance.

### Step 1 — Bias and regions

With $v_{OUT}=0$ V and $I_D=200\ \mu\mathrm A$ in both devices:

- M1: $V_{DS1}=5-0=5$ V, $V_{SB1}=0-(-5)=5$ V.
- M2: $V_{DS2}=0-(-5)=5$ V and $V_{SB2}=0$ V; its gate is at a fixed bias and its source is at −5 V (both ac ground), so for small signals $v_{gs2}=v_{bs2}=0$ and M2 acts as a current sink with only $g_{ds2}$.

Both drain–source voltages (5 V) far exceed the overdrive voltage ($V_{OV}\approx 0.60$ V, Step 2), so both devices operate in saturation. (With the body effect, $V_{T1}=V_{T0}+\gamma(\sqrt{2|\phi_F|+V_{SB1}}-\sqrt{2|\phi_F|})\approx 1.32$ V, so M1 requires a dc gate bias $V_{G1}=V_{T1}+V_{OV1}\approx 1.92$ V, well inside the $\pm 5$ V rails.)

### Step 2 — Small-signal parameters

Using the standard first-order square-law expressions for transconductance, body transconductance, and output conductance:

$$
g_{m1}=\sqrt{2K'_N\frac{W}{L}I_D}=\sqrt{2(110\ \mu\mathrm{A/V^2})(10)(200\ \mu\mathrm A)}\approx 663.3\ \mu\mathrm S,
$$

$$
g_{mbs1}=\frac{\gamma\,g_{m1}}{2\sqrt{2|\phi_F|+V_{SB1}}}=\frac{(0.4\ \mathrm{V^{1/2}})(663.3\ \mu\mathrm S)}{2\sqrt{0.7\ \mathrm V+5\ \mathrm V}}\approx 55.6\ \mu\mathrm S,
$$

$$
g_{ds1}=g_{ds2}=\lambda I_D=(0.04\ \mathrm{V^{-1}})(200\ \mu\mathrm A)=8.0\ \mu\mathrm S .
$$

The corresponding overdrive voltage is $V_{OV1}=2I_D/g_{m1}\approx 0.603$ V (using unrounded $g_{m1}=663.32\ \mu\mathrm S$, $g_{mbs1}=55.57\ \mu\mathrm S$ in the subsequent steps).

### Step 3 — Voltage gain

In the small-signal model of M1, the gate is at $v_{in}$, the source at $v_{out}$, the drain at ac ground (+5 V), and the bulk at ac ground (−5 V), so $v_{gs1}=v_{in}-v_{out}$, $v_{bs1}=-v_{out}$, and $v_{ds1}=-v_{out}$. Writing KCL at the unloaded output node (current entering from M1 equals current leaving through M2):

$$
g_{m1}(v_{in}-v_{out})-g_{mbs1}v_{out}-g_{ds1}v_{out}-g_{ds2}v_{out}=0 ,
$$

$$
\frac{v_{out}}{v_{in}}=\frac{g_{m1}}{g_{m1}+g_{mbs1}+g_{ds1}+g_{ds2}}
=\frac{663.3}{663.3+55.6+8.0+8.0}=\frac{663.3}{734.9}\approx 0.903\ \mathrm{V/V}.
$$

The body effect is the main loss: without $g_{mbs1}$ the gain would be $663.3/(663.3+16.0)\approx 0.976$ V/V.

### Step 4 — Output resistance

With $v_{in}=0$ and a test voltage $v_t$ applied at the output, $v_{gs1}=v_{bs1}=v_{ds1}=-v_t$ and $v_{ds2}=v_t$. The same four conductances carry the test current into the node, $i_t=(g_{m1}+g_{mbs1}+g_{ds1}+g_{ds2})v_t$:

$$
R_{out}=\frac{v_t}{i_t}=\frac{1}{g_{m1}+g_{mbs1}+g_{ds1}+g_{ds2}}=\frac{1}{734.9\ \mu\mathrm S}\approx 1.36\ \mathrm{k\Omega}.
$$

If the bias equation instead retains the channel-length modulation factor $(1+\lambda V_{DS})$ with $V_{DS1}=V_{DS2}=5$ V ($1+\lambda V_{DS}=1.20$), then

$$
V_{OV1}=\sqrt{\frac{2I_D}{K'_N(W/L)(1+\lambda V_{DS1})}}\approx 0.550\ \mathrm V,\qquad
g_{m1}=\frac{2I_D}{V_{OV1}}\approx 726.6\ \mu\mathrm S,\qquad
g_{mbs1}\approx 60.9\ \mu\mathrm S.
$$

Keeping $g_{ds}=\lambda I_D=8.0\ \mu\mathrm S$ yields $A_v\approx 0.904$ V/V and $R_{out}\approx 1.24$ kΩ; using the exact Level-1 derivative $g_{ds}=\lambda I_D/(1+\lambda V_{DS})\approx 6.67\ \mu\mathrm S$ yields $A_v\approx 0.907$ V/V and $R_{out}\approx 1.25$ kΩ. All readings of the first-order model are consistent, with $A_v\approx 0.90$–$0.91$ V/V and $R_{out}\approx 1.24$–$1.36$ kΩ.
