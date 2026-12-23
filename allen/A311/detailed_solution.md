# Detailed solution - A311

The buffer is a class-AB source-follower output stage. M18 (p-channel) and M19 (n-channel) are level shifters, each a source follower driven from the common gate node: M18's source is $V_{SG18}$ above that node and drives the gate of the n-channel output device M22, and M19's source is $V_{GS19}$ below it and drives the gate of the p-channel output device M21. With every node voltage known at the quiescent point, each device's $V_{GS}$, $V_{DS}$, and source–bulk voltage are fixed; once we compute the body-effect thresholds and confirm saturation, each aspect ratio follows directly from the square law. The bulks are as drawn (n-channel to $V_{SS}$, p-channel to $V_{DD}$), so the body effect is significant.

### Step 1 — Quiescent node voltages and currents

From the schematic, M18's drain connects to $V_{SS} = -2.5$ V and M19's drain connects to $V_{DD} = +2.5$ V (they are not in series). Because the gates of M21 and M22 draw no dc current, M18 carries $I_{17}=100$ µA and M19 carries $I_{20}=100$ µA. With the common gate node at 0 V:

$$
V_{S18}=0+1.5=+1.5\ \mathrm V,\qquad V_{S19}=0-1.5=-1.5\ \mathrm V.
$$

The first node is the gate of M22 ($V_{G22}=+1.5$ V), and the second is the gate of M21 ($V_{G21}=-1.5$ V).

With $v_{out}=0$ V (the common source of M22 and M21), the output devices have $V_{GS22}=1.5-0=1.5$ V and $V_{SG21}=0-(-1.5)=1.5$ V, with drains at $V_{D22}=V_{DD}=+2.5$ V and $V_{D21}=V_{SS}=-2.5$ V. At dc with no resistive load ($C_L$ is open), KCL at $v_{out}$ sets $I_{D22}=I_{D21}=100$ µA.

### Step 2 — Body-effect thresholds and saturation check

In magnitude, the threshold voltage with body effect is

$$
|V_T|=|V_{T0}|+\gamma\left(\sqrt{2|\phi_F|+|V_{SB}|}-\sqrt{2|\phi_F|}\right),
$$

where $|V_{SB}|=V_S-V_B\ge 0$ for NMOS ($V_B=V_{SS}=-2.5$ V) and $|V_{SB}|=V_{BS}=V_B-V_S\ge 0$ for PMOS ($V_B=V_{DD}=+2.5$ V). For M18, the source is at $+1.5$ V and the bulk at $+2.5$ V, so $V_{BS18}=1.0$ V:

$$
|V_{T18}|=0.7+0.57\left(\sqrt{0.8+1.0}-\sqrt{0.8}\right)=0.9549\ \mathrm V \approx 0.955\ \mathrm V .
$$

The others follow in the same way:

| Device | Type | Source (V) | $\lvert V_{SB}\rvert$ (V) | $\lvert V_T\rvert$ (V) | $\lvert V_{GS}\rvert-\lvert V_T\rvert$ (V) | $\lvert V_{DS}\rvert$ (V) |
|---|---|---|---|---|---|---|
| M18 | p | +1.5 | 1.0 | 0.955 | 0.545 | 4.0 |
| M19 | n | −1.5 | 1.0 | 0.887 | 0.613 | 4.0 |
| M22 | n | 0 | 2.5 | 1.081 | 0.419 | 2.5 |
| M21 | p | 0 | 2.5 | 1.226 | 0.274 | 2.5 |

Every transistor satisfies $|V_{DS}|>|V_{GS}|-|V_T|>0$, so all four devices operate well in saturation, justifying the saturation square-law model.

### Step 3 — Aspect ratios

Neglecting channel-length modulation, each saturated device satisfies $I_D=\frac{1}{2}K'(W/L)(|V_{GS}|-|V_T|)^2$. With $I_D=100$ µA and $|V_{GS}|=1.5$ V,

$$
\frac{W}{L}=\frac{2I_D}{K'\left(1.5\ \mathrm V-|V_T|\right)^2}.
$$

Using unrounded intermediate thresholds, for M18 ($|V_{T18}|=0.9549$ V):

$$
\frac{W_{18}}{L_{18}}=\frac{2(100\ \mu\mathrm A)}{(50\ \mu\mathrm{A/V^2})(1.5-0.9549)^2\ \mathrm{V^2}}\approx 13.5 .
$$

| Device | $K'$ (µA/V²) | $\lvert V_{GS}\rvert-\lvert V_T\rvert$ (V) | $W/L$ |
|---|---|---|---|
| M18 | 50 | 0.545 | 13.5 |
| M19 | 110 | 0.613 | 4.84 |
| M22 | 110 | 0.419 | 10.4 |
| M21 | 50 | 0.274 | 53.1 |

For M21, keeping unrounded intermediate precision ($|V_{T21}|=1.2256$ V, overdrive $0.2744$ V) gives $W_{21}/L_{21}=53.14\approx 53.1$ (substituting the 3-decimal rounded overdrive $0.274$ V directly gives $53.3$).

Without the body effect ($|V_T|=0.7$ V), the p-channel devices (M18, M21) would need $W/L=6.25$ and the n-channel devices (M19, M22) would need $2.84$. The body effect more than doubles the sizes, most strongly for the output devices, whose sources sit 2.5 V from their bulks.
