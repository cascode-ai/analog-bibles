# Detailed solution - A331

An output can swing until the transistors between it and a supply rail run out of drain–source voltage. Each saturated transistor in the stack between the output and a rail needs at least $V_{DS}(\mathrm{sat})=V_{ON}$ (or $V_{SD}(\mathrm{sat})=V_{ON}$ for p-channel devices), so with wide-swing biasing on any cascode stack, the output can reach within $nV_{ON}$ of the rail when $n$ devices are stacked on that side. Below we inspect the output stack and biasing on each side of every circuit.

### Step 1 — Two-stage Miller op amps, [Fig. 1] and [Fig. 2]

In [Fig. 1] each output has one p-channel device to $V_{DD}$ (M7 at $v_{o1}$, M6 at $v_{o2}$) and one n-channel current source to $V_{SS}$ (M9, M8). Keeping each saturated,

$$
V_o(\max)=V_{DD}-V_{SD7}(\mathrm{sat})=V_{DD}-V_{ON},\qquad
V_o(\min)=V_{SS}+V_{DS9}(\mathrm{sat})=V_{SS}+V_{ON}.
$$

No threshold enters, because the gates of M6–M9 are driven by the first stage or bias line rather than tied to the outputs. The push–pull output stages of [Fig. 2] likewise have a single transistor from each output to each rail (M7/M9 at $v_{o1}$ and M6/M8 at $v_{o2}$, with M13–M10 and M14–M12 acting as auxiliary branches that drive the gates of M9 and M8), so the limits are the same. These are the widest output ranges of the five.

### Step 2 — Folded-cascode op amp, [Fig. 3]

Each output sits between two cascode stacks: M4–M6 (at $v_{OUT}^-$) and M5–M7 (at $v_{OUT}^+$) above, and M8–M10 and M9–M11 below (with ground representing $V_{SS}$). Achieving the full wide-swing limit requires setting the external cascode biases to

$$
V_{PB2}=V_{DD}-|V_{TP}|-2V_{ON},\qquad V_{NB2}=V_{SS}+V_{TN}+2V_{ON},
$$

which places the outer devices M4/M5 and M10/M11 at the edge of saturation ($V_{SD4}=V_{SD5}=V_{ON}$ and $V_{DS10}=V_{DS11}=V_{ON}$). Keeping the cascode devices M6/M7 and M8/M9 saturated as well then yields

$$
V_o(\max)=V_{DD}-V_{SD4}(\mathrm{sat})-V_{SD6}(\mathrm{sat})=V_{DD}-2V_{ON},\qquad
V_o(\min)=V_{SS}+V_{DS10}(\mathrm{sat})+V_{DS8}(\mathrm{sat})=V_{SS}+2V_{ON}.
$$

### Step 3 — Class B folded-cascode push–pull op amp, [Fig. 4]

Above each output are the folding source and its cascode (M6–M8 at $v_{OUT}^-$ and M7–M9 at $v_{OUT}^+$); below are the wide-swing cascode current mirrors M18–M21 (output branch M19–M21) and M10–M13 (output branch M11–M13). Using the same wide-swing cascode biases $V_{PB2}=V_{DD}-|V_{TP}|-2V_{ON}$ and $V_{NB2}=V_{SS}+V_{TN}+2V_{ON}$ keeps the outer devices at the edge of saturation ($V_{SD6}=V_{SD7}=V_{ON}$ above, and $V_{DS21}=V_{DS13}=V_{ON}$ below, avoiding the extra $V_{TN}$ drop of a conventional cascode mirror). Keeping M8/M9 and M19/M11 saturated therefore gives

$$
V_o(\max)=V_{DD}-2V_{ON},\qquad V_o(\min)=V_{SS}+2V_{ON}.
$$

### Step 4 — Class AB op amp with cascoded outputs, [Fig. 5]

Each output is driven by a signal-controlled cascoded current-mirror output stage: M9–M13 (at $v_{o1}$) and M10–M14 (at $v_{o2}$) mirroring M7/M8 above, and M11–M15 and M12–M16 mirroring M5/M6 below. The cascode gates are self-biased for high swing by M25–M24–$R_1$–M23 (for M13/M14) and M26–$R_2$–M27–M28 (for M15/M16). Since $V_{D24}=V_{G25}=V_{DD}-|V_{TP}|-V_{ON}$ and $V_{D27}=V_{G28}=V_{SS}+V_{TN}+V_{ON}$, choosing the resistor drops $I_{23}R_1=I_{26}R_2=V_{ON}$ sets the cascode gate voltages to

$$
V_{G13}=V_{G14}=V_{DD}-|V_{TP}|-2V_{ON},\qquad V_{G15}=V_{G16}=V_{SS}+V_{TN}+2V_{ON},
$$

which places M9/M10 and M11/M12 at the edge of saturation ($V_{SD9}=V_{SD10}=V_{ON}$ and $V_{DS11}=V_{DS12}=V_{ON}$). Keeping M13/M14 and M15/M16 saturated then gives

$$
V_o(\max)=V_{DD}-2V_{ON},\qquad V_o(\min)=V_{SS}+2V_{ON}.
$$

### Step 5 — Comparison

| Op amp | $V_o(\max)$ | $V_o(\min)$ |
|---|---|---|
| [Fig. 1] | $V_{DD} - V_{ON}$ | $V_{SS} + V_{ON}$ |
| [Fig. 2] | $V_{DD} - V_{ON}$ | $V_{SS} + V_{ON}$ |
| [Fig. 3] | $V_{DD} - 2V_{ON}$ | $V_{SS} + 2V_{ON}$ |
| [Fig. 4] | $V_{DD} - 2V_{ON}$ | $V_{SS} + 2V_{ON}$ |
| [Fig. 5] | $V_{DD} - 2V_{ON}$ | $V_{SS} + 2V_{ON}$ |

The two-stage designs swing within one $V_{ON}$ of each rail, the cascoded ones within two; the differential output swing of each is twice the single-ended range. Cascoding trades one $V_{ON}$ of swing at each end for higher output resistance.
