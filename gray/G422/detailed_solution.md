# Detailed solution - G422

Remove the current-mirror path ($M_{25}\to M_5$) and let the sense devices feed current straight into the first-stage nodes (the drains of $M_1$/$M_3$ and $M_2$/$M_4$), as $M_{21A}$, $M_{21B}$ do in [Fig. 2]. The design is fixed by three requirements: KCL at the first-stage nodes with the given $I_{D3}=I_{D4}=150\ \mu$A, negative feedback around the CM loop, and equal (CM-only) injection into the two nodes.

### Step 1 — Tail current and the required injection

The gate of $M_5$ now goes to a fixed bias with $|I_{D5}|=200\ \mu$A, so $|I_{D1}|=|I_{D2}|=100\ \mu$A. KCL at the drain of $M_1$, where the PMOS $M_1$ and the injector source current and the NMOS $M_3$ sinks it:

$$
|I_{D1}|+I_{\mathrm{inj}}=I_{D3}
\;\Rightarrow\;
I_{\mathrm{inj}}=150\ \mu\mathrm A-100\ \mu\mathrm A=50\ \mu\mathrm A
$$

sourced into each node, and likewise at the drain of $M_2$. Since current must be sourced, the sense pairs are made of PMOS devices (the complement of the NMOS pairs in [Fig. 1]) with PMOS tail current sources $M_{26}$, $M_{27}$ from $V_{DD}$. (An NMOS-pair alternative that sinks current from the first-stage nodes is also structurally possible if $|I_{D5}|$ is raised so that $|I_{D1}| > I_{D3}$, e.g. $|I_{D5}|=400\ \mu$A with $50\ \mu$A sunk per node, provided $V_{D1} = -V_{SS} + V_{GS9} \ge V_{CM} - V_{tn}$ keeps the NMOS injectors in saturation. Because the drains of $M_1$ and $M_2$ sit near $-V_{SS}$, PMOS injectors enjoy much larger $V_{DS}$ headroom.)

### Step 2 — The modified CM-sense circuit

- Pair 1: PMOS $M_{21}$ (gate $V_{o1}$) and $M_{22}$ (gate $V_{CM}$), tail $|I_{D26}| = 100\ \mu$A.
- Pair 2: PMOS $M_{23}$ (gate $V_{CM}$) and $M_{24}$ (gate $V_{o2}$), tail $|I_{D27}| = 100\ \mu$A.
- The drains of $M_{21}$ and $M_{24}$ go to $-V_{SS}$.
- The $V_{CM}$-gated devices are the injectors. Split each into two equal halves: $M_{22}\to M_{22A}$, $M_{22B}$ and $M_{23}\to M_{23A}$, $M_{23B}$, each half having half the $W/L$ of $M_{21}$/$M_{24}$ so that $M_{22A}\parallel M_{22B}$ matches $M_{21}$ and $M_{23A}\parallel M_{23B}$ matches $M_{24}$. Connect the drains of $M_{22A}$ and $M_{23A}$ to the drain of $M_1$, and the drains of $M_{22B}$ and $M_{23B}$ to the drain of $M_2$.
- $M_{25}$ is removed.

### Step 3 — Bias currents

At balance ($V_{o1}=V_{o2}=V_{CM}$) each pair splits its tail current equally.

| Device | Current magnitude |
|---|---|
| $M_5$ (fixed bias) | $200\ \mu$A |
| $M_1$, $M_2$ | $100\ \mu$A each |
| $M_{26}$, $M_{27}$ (PMOS tails) | $100\ \mu$A each |
| $M_{21}$, $M_{24}$ (to $-V_{SS}$) | $50\ \mu$A each |
| $M_{22A}$, $M_{22B}$, $M_{23A}$, $M_{23B}$ | $25\ \mu$A each |
| Injected into each first-stage node | $25+25=50\ \mu$A |
| $M_3$, $M_4$ | $100+50=150\ \mu$A each ✓ |
| $M_6$, $M_7$, $M_9$, $M_{10}$ | $400\ \mu$A each (unchanged) |

### Step 4 — Polarity of the CM loop

Suppose $V_{oc}$ rises. The output-gated PMOS devices $M_{21}$, $M_{24}$ have their gates raised and conduct less, so with fixed tails the $V_{CM}$-gated devices conduct more. More current is injected into both first-stage nodes against the fixed sinks $M_3$, $M_4$, so these nodes rise. They drive the gates of the NMOS common-source devices $M_6$, $M_9$, which then conduct more and pull both outputs down. The initial rise of $V_{oc}$ is opposed: the loop is negative feedback.

### Step 5 — No DM component in the injected currents

Let $g_m = g_{m21} = g_{m22} = 2g_{m22A} = g_{m23} = g_{m24}$ be the transconductance of one full side of each matched PMOS pair (at $50\ \mu$A), and write small deviations around balance as $v_{O1} - V_{CM} = (v_{OC} - V_{CM}) + v_{od}/2$ and $v_{O2} - V_{CM} = (v_{OC} - V_{CM}) - v_{od}/2$. With ideal fixed tails, each PMOS differential pair converts its gate voltage difference into $\pm (g_m/2)$ times that difference:

$$
i_{22}=i_{22A}+i_{22B}=+\frac{g_m}2(v_{O1}-V_{CM}),\qquad i_{23}=i_{23A}+i_{23B}=+\frac{g_m}2(v_{O2}-V_{CM}).
$$

Because $M_{22A}$/$M_{22B}$ and $M_{23A}$/$M_{23B}$ are equal halves, each first-stage node receives half of each branch current:

$$
i_{\mathrm{inj},1}=i_{22A}+i_{23A}=i_{\mathrm{inj},2}=i_{22B}+i_{23B}=\frac{i_{22}+i_{23}}2=\frac{g_m}2\!\left(\frac{v_{O1}+v_{O2}}2-V_{CM}\right)=\frac{g_m}2(v_{OC}-V_{CM}),
$$

so the DM parts $\pm v_{od}/2$ cancel and the two nodes receive identical CM-only currents ($i_{\mathrm{inj},1} - i_{\mathrm{inj},2} = 0$). Sending all of $M_{22}$ to one node instead of splitting it would add a DM feedback path: connecting $M_{22}$ to the drain of $M_2$ (which drives $V_{o1}$ through $M_6$) introduces negative DM feedback that collapses the DM gain, while connecting it to the drain of $M_1$ (which drives $V_{o2}$ through $M_9$) introduces positive DM feedback.

### Step 6 — Comparison with the original scheme

The CMFB loop no longer passes through the $M_{25}$–$M_5$ mirror or the $M_1$–$M_2$ tail node, so the mirror-node pole (and tail-node pole) are removed from the CMFB loop. The tradeoff is the extra drain capacitance ($\Delta C_1$) and output conductance ($\Delta g_{ds}$) of the injecting devices at the high-impedance first-stage nodes. Because this two-stage op amp is Miller-compensated by $C$, the dominant pole $|p_1| \approx 1/(g_{m6}R_1R_2C)$ is governed mainly by the Miller capacitance $g_{m6}R_2C \gg C_1$, while the added capacitance $\Delta C_1$ lowers the nondominant pole $|p_2| \approx g_{m6}C/(C_1C_2 + C_1C + C_2C)$ (reducing phase margin) and the added output conductance slightly reduces the first-stage resistance $R_1$ and low-frequency gain.
