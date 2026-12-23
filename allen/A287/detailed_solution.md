# Detailed solution - A287

The cascode gate bias is $V_{Bias}=V_{GS,MB5}$, measured from the common-source node, so MB5 must be sized to produce the bias that puts M1 and M2 exactly at the edge of saturation. The current of MB5 comes from MB1 and MB2 through the mirror MB3–MB4, which fixes the MB1/MB2 currents; since MB1 and MB2 share their gate and source with M1 and M2, their sizes follow from current scaling. Neglecting channel-length modulation and the body effect, all devices operate in saturation (with M1 and M2 at the saturation boundary $V_{DS}=V_{DS}(\mathrm{sat})$) and obey $i_D=\frac{K'W}{2L}(v_{GS}-V_T)^2$.

### Step 1 — Required bias voltage

With $V_{DS}(\mathrm{sat})=\sqrt{2I/(K'_N W/L)}$ for M1 and MC1 (both $W/L=10$, $I=50\ \mu\mathrm{A}$, and identical $V_{TN}=0.7\ \mathrm{V}$ since the body effect is neglected):

$$
V_{DS}(\mathrm{sat})=\sqrt{\frac{2(50\ \mu\mathrm{A})}{(110\ \mu\mathrm{A/V^2})(10)}}\approx 0.3015\ \mathrm{V}\ (0.302\ \mathrm{V}),
$$
$$
V_{Bias}=V_{DS1}+V_{GS,C1}=V_{DS}(\mathrm{sat})+V_{TN}+V_{DS}(\mathrm{sat})\approx 0.7\ \mathrm{V}+2(0.3015\ \mathrm{V})=1.303\ \mathrm{V} .
$$

### Step 2 — Size of MB5

Diode-connected MB5 is in saturation ($V_{DS,MB5}=V_{GS,MB5}>V_{GS,MB5}-V_{TN}$) and carries $5\ \mu\mathrm{A}$ with $V_{GS,MB5}=V_{Bias}\approx 1.303\ \mathrm{V}$, i.e. an overdrive of $V_{GS,MB5}-V_{TN}=2V_{DS}(\mathrm{sat})\approx 0.6030\ \mathrm{V}$:

$$
\left(\frac{W}{L}\right)_{MB5}=\frac{2I_{MB5}}{K'_N(V_{GS,MB5}-V_{TN})^2}=\frac{2(5\ \mu\mathrm{A})}{(110\ \mu\mathrm{A/V^2})(0.6030\ \mathrm{V})^2}=0.25 .
$$

Algebraically, because $V_{GS,MB5}-V_{TN}=2V_{DS}(\mathrm{sat})$, both $K'_N$ and $V_{TN}$ cancel to give the exact ratio $(W/L)_{MB5}=\dfrac{I_{MB5}}{4I_{M1}}\left(\dfrac{W}{L}\right)_{M1}=\dfrac{5}{4\times 50}\times 10=0.25$.

### Step 3 — MB1–MB4

MB3 = MB4, so the mirror copies with ratio 1: $I_{MB3}=I_{MB4}=I_{MB5}=5\ \mu\mathrm{A}$. MB3 carries the sum of the MB1 and MB2 drain currents, which are equal by symmetry: $I_{MB1}=I_{MB2}=2.5\ \mu\mathrm{A}$. MB1 and MB2 have the same $V_{GS}$ as M1 and M2 (gates on the inputs, sources on the common-source node), so

$$
\left(\frac{W}{L}\right)_{MB1}=\left(\frac{W}{L}\right)_{MB2}=10\cdot\frac{2.5\ \mu\mathrm{A}}{50\ \mu\mathrm{A}}=0.5 .
$$

The size of MB3 = MB4 is not fixed by these conditions; only their equality matters. Via $V_{SG,MB3}=V_{SG,MB4}$, it sets the drain voltage of MB1/MB2 ($V_{DD}-V_{SG,MB3}$) and the saturation voltage of MB4, so it must be chosen large enough that MB1, MB2, and MB4 stay saturated (diode-connected MB3 is automatically saturated; for example $W/L = 1$).

### Step 4 — Current in M5

Every branch that returns to the common-source node passes through M5: M1, M2, MB1, MB2, and MB5 (whose source is also at that node):

$$
I_5=50+50+2.5+2.5+5=110\ \mu\mathrm{A} .
$$

(As a check, this also equals the total DC current drawn from $V_{DD}$ through M3, M4, MB3, and MB4: $50+50+5+5=110\ \mu\mathrm{A}$.)
