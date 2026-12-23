# Detailed solution - R446

**Approach.** The choice is governed by the DC level that the error amplifier's output $V_E$ must provide: it drives the gates of the NMOS current sources $M_3$/$M_4$, so it must sit about one NMOS gate-source voltage above ground. Compare this target level with the natural (balanced) output voltage and output headroom of a differential pair with an active current-mirror load for each input-device type, check the input common-mode range, and verify with a Level-1 SPICE check.

### Step 1 — The CMFB loop and the level $V_E$ must provide

In [Fig. 1], $V_{out,CM}$ feeds the non-inverting (`+`) input of the error amplifier and $V_{REF}$ feeds the inverting (`-`) input. If $V_{out,CM}$ rises above $V_{REF}$, $V_E$ rises, $M_3$/$M_4$ sink more current, and $V_{out1}$/$V_{out2}$ are pulled back down: negative feedback, as required. In equilibrium $M_3$ and $M_4$ must carry their bias currents, so

$$V_E = V_{GS3} = V_{TH,N} + V_{OD3}.$$

With typical $3\ \mathrm{V}$ CMOS parameters ($V_{TH,N} \approx 0.7\ \mathrm{V}$, $|V_{TH,P}| \approx 0.8\ \mathrm{V}$, and $V_{OD3} \approx 0.2\text{–}0.3\ \mathrm{V}$):

$$V_E \approx 0.7\ \mathrm{V} + 0.3\ \mathrm{V} = 1.0\ \mathrm{V},$$

much closer to ground than to $V_{DD} = 3\ \mathrm{V}$. Because the folded-cascode output nodes sit between two stacked PMOS devices above and two stacked NMOS devices below, maximizing symmetric output swing places the nominal output common-mode level near mid-supply, so we assume the usual choice $V_{REF} \approx V_{DD}/2 = 1.5\ \mathrm{V}$.

### Step 2 — Natural output level of a differential pair with a current-mirror load

Label the five transistors of the error amplifier: input pair $M_A$ (diode side) and $M_B$ (output side), tail current source $M_T$, and active current-mirror load $M_C$ (diode-connected) and $M_D$ (output side). With zero differential input ($V_{out,CM} = V_{REF}$) and matched pairs ($M_A = M_B$, $M_C = M_D$), setting the output equal to the diode node gives both $M_A$/$M_B$ and $M_C$/$M_D$ identical $V_{GS}$ and identical $V_{DS}$, so the branch currents match exactly even with channel-length modulation:

$$V_{out}\Big|_{\mathrm{balanced}} = V_{\mathrm{diode}}.$$

Forcing $V_E$ away from $V_{\mathrm{diode}}$ requires unequal branch currents, i.e., a **systematic input offset**

$$V_{os} = V_{out,CM} - V_{REF} \approx \frac{V_E - V_{\mathrm{diode}}}{A_v},$$

where $A_v > 0$ is the error amplifier's low-frequency differential gain. In the CMFB loop, this offset appears directly as a static common-mode error $V_{out,CM} - V_{REF}$.

### Step 3 — Option 1: PMOS input pair with an NMOS current mirror

The NMOS mirror $M_C$/$M_D$ has its sources tied to ground, so

$$V_{out}\Big|_{\mathrm{balanced}} = V_{GS,C} = V_{TH,N} + V_{OD,C} \approx 0.9\text{–}1.0\ \mathrm{V},$$

which directly matches the level $V_E$ must provide. If $M_C$ (and $M_D$) is a scaled replica of $M_3$/$M_4$ (same current density and channel length), then $V_{GS,C} \approx V_{GS3}$ to first order (up to the small channel-length-modulation difference between $V_{DS,C} = V_{GS,C}$ and $V_{DS3}$ beneath the NMOS cascode). The loop therefore settles with the error amplifier nearly balanced, negligible systematic offset, and $V_{out,CM} \approx V_{REF}$.

<!-- diagram: diagram-01.cir -->

Here $V_{out,CM}$ drives the diode-side PMOS $M_A$ and $V_{REF}$ drives the output-side PMOS $M_B$, giving the required non-inverting polarity from $V_{out,CM}$ to $V_E$: raising $V_{out,CM}$ reduces the current of $M_A$ and hence the current mirrored into $M_D$, while $M_B$ takes a larger share of the tail current and pushes more current into node $V_E$, so $V_E$ rises.

**Output range.** $M_D$ stays saturated down to $V_E \ge V_{OD,D} \approx 0.2\text{–}0.3\ \mathrm{V}$, and $M_B$ stays saturated up to

$$V_E \le V_{REF} + |V_{TH,P}| \approx 1.5\ \mathrm{V} + 0.8\ \mathrm{V} = 2.3\ \mathrm{V}.$$

Thus $V_E \approx 1.0\ \mathrm{V}$ sits well inside the linear output range, with $\approx 0.7\ \mathrm{V}$ of margin below and $\approx 1.3\ \mathrm{V}$ of margin above.

### Step 4 — Option 2: NMOS input pair with a PMOS current mirror

For the required non-inverting polarity from $V_{out,CM}$ to $V_E$, $V_{out,CM}$ again drives the diode-side NMOS $M_A$ and $V_{REF}$ drives the output-side NMOS $M_B$. Because the PMOS mirror $M_C$/$M_D$ has its sources tied to $V_{DD}$,

$$V_{out}\Big|_{\mathrm{balanced}} = V_{DD} - |V_{GS,C}| = V_{DD} - |V_{TH,P}| - |V_{OD,C}| \approx 3 - (0.8 + 0.2\text{–}0.3) = 1.9\text{–}2.0\ \mathrm{V},$$

roughly $1\ \mathrm{V}$ *above* the required $V_E \approx 1.0\ \mathrm{V}$. Two drawbacks follow:

1. **Systematic offset.** With the modest voltage gain of a simple five-transistor stage (typically $A_v \approx 30\text{–}60$), pulling the output down by $\approx 0.9\text{–}1.0\ \mathrm{V}$ requires a systematic input error $V_{out,CM} - V_{REF} \approx (V_E - V_{\mathrm{diode}})/A_v$ of order $-15$ to $-30\ \mathrm{mV}$, so $V_{out,CM}$ settles noticeably below $V_{REF}$.
2. **Tight headroom on $M_B$.** The output-side NMOS $M_B$ has its gate at $V_{REF} \approx 1.5\ \mathrm{V}$ and its drain at $V_E$, so saturation requires
$$V_E \ge V_{REF} - V_{TH,N} \approx 1.5\ \mathrm{V} - 0.7\ \mathrm{V} = 0.8\ \mathrm{V}.$$
At $V_E \approx 1.0\ \mathrm{V}$ this leaves only $\approx 0.2\ \mathrm{V}$ of margin; a slightly higher $V_{REF}$, lower $V_{TH,N}$, or smaller $V_{GS3}$ pushes $M_B$ into triode, causing the error-amplifier gain and the CMFB loop gain to collapse.

The NMOS option can still be made to work—for instance, by inserting a level shifter between the amplifier and $M_3$/$M_4$—but as a standalone single stage it is the weaker, process-sensitive choice.

### Step 5 — Input common-mode range and Level-1 verification

Both inputs sit near $V_{REF} \approx 1.5\ \mathrm{V}$.

- **PMOS input pair.** Keeping the tail $M_T$ and input devices saturated below $V_{DD}$ requires
$$V_{in,CM} \le V_{DD} - |V_{OD,T}| - |V_{GS,P}| \approx 3 - (0.2\text{–}0.3) - (0.8 + 0.2\text{–}0.3) = 1.6\text{–}1.8\ \mathrm{V}$$
(specifically $1.8\ \mathrm{V}$ for $0.2\ \mathrm{V}$ overdrives, $1.6\ \mathrm{V}$ for $0.3\ \mathrm{V}$ overdrives). The lower bound, set by $M_A$ and $M_B$ saturation, is very low: $V_{in,CM} \ge \max(V_{GS,C}, V_E) - |V_{TH,P}| \approx 1.0 - 0.8 = 0.2\ \mathrm{V}$. Hence $V_{REF} \approx 1.5\ \mathrm{V}$ fits comfortably.
- **NMOS input pair.** The lower bound (keeping $M_T$ saturated) is $V_{in,CM} \ge V_{GS,N} + V_{OD,T} \approx 1.1\text{–}1.3\ \mathrm{V}$. If a level shifter decouples the output so that it stays near $V_{\mathrm{balanced}} \approx 1.9\text{–}2.0\ \mathrm{V}$, the upper bound is $V_{in,CM} \le V_{DD} - |V_{GS,C}| + V_{TH,N} \approx 2.6\text{–}2.7\ \mathrm{V}$. When directly driving $V_E \approx 1.0\ \mathrm{V}$, however, Step 4's saturation bound on $M_B$ already caps $V_{REF} \le V_E + V_{TH,N} \approx 1.7\ \mathrm{V}$—so a standalone NMOS pair does *not* even gain extra upper input CM range over the PMOS pair!

Only a $V_{REF}$ well above $\approx 1.7\ \mathrm{V}$ paired with a level shifter would favor an NMOS input stage on input-range grounds, and such a high output CM wastes upper swing in this folded cascode. For the usual mid-supply $V_{REF}$, the required output level $V_E$ is decisive.

**Level-1 SPICE verification.** Using representative $3\ \mathrm{V}$ parameters ($V_{TH,N} = 0.7\ \mathrm{V}$, $|V_{TH,P}| = 0.8\ \mathrm{V}$, $\mu_n C_{ox} = 134\ \mu\mathrm{A/V}^2$, $\mu_p C_{ox} = 38.4\ \mu\mathrm{A/V}^2$, $\lambda = 0.1\ \mathrm{V}^{-1}$, $I_{\mathrm{tail}} = 200\ \mu\mathrm{A}$, all OTA devices sized for $|V_{OD}| = 0.2\ \mathrm{V}$) at $V_{REF} = 1.5\ \mathrm{V}$ and target $V_E = 1.0\ \mathrm{V}$:

| Implementation | $V_{\mathrm{balanced}}$ | $A_v$ at $V_E = 1.0\ \mathrm{V}$ | Input error $V_{out,CM} - V_{REF}$ | $M_B$ margin to triode |
| --- | --- | --- | --- | --- |
| PMOS input + NMOS mirror ($V_{OD,C} = 0.2\ \mathrm{V}$) | $0.90\ \mathrm{V}$ | $59$ | $+1.8\ \mathrm{mV}$ | $1.3\ \mathrm{V}$ |
| PMOS input + NMOS mirror ($M_C$/$M_D$ replica, $V_{OD,C} = 0.3\ \mathrm{V}$) | $0.99\ \mathrm{V}$ | $58$ | $+0.1\ \mathrm{mV}$ | $1.3\ \mathrm{V}$ |
| NMOS input + PMOS mirror ($|V_{OD,C}| = 0.2\ \mathrm{V}$) | $2.00\ \mathrm{V}$ | $55$ | $-17.8\ \mathrm{mV}$ | $0.2\ \mathrm{V}$ |

Moreover, if $V_{REF}$ is raised from $1.5\ \mathrm{V}$ to $1.8\ \mathrm{V}$ while holding $V_E = 1.0\ \mathrm{V}$, the NMOS-input $M_B$ enters triode ($-0.1\ \mathrm{V}$ margin), its gain collapses to $A_v \approx 2.3$, and the input error worsens to $-41\ \mathrm{mV}$, whereas the PMOS-input stage still maintains $A_v \approx 61$ and $+1.7\ \mathrm{mV}$ error.

### Result

Use a **PMOS input pair** (with an NMOS current-mirror load). Because $V_E$ must sit at $V_{GS3} = V_{TH,N} + V_{OD3} \approx 1.0\ \mathrm{V}$ to bias the NMOS current sources $M_3$/$M_4$, a PMOS pair with an NMOS mirror naturally produces an NMOS $V_{GS}$ at balance. Sizing the mirror as a scaled replica of $M_3$/$M_4$ yields nearly zero systematic offset ($V_{out,CM} \approx V_{REF}$) and wide output headroom around $1\ \mathrm{V}$, while accommodating a mid-supply $V_{REF} \approx 1.5\ \mathrm{V}$. An NMOS pair with a PMOS mirror naturally balances near $V_{DD} - |V_{GS,C}| \approx 1.9\text{–}2.0\ \mathrm{V}$, incurring a substantial systematic offset to pull $V_E$ down to $1\ \mathrm{V}$ and leaving its output-side input device only $\approx 0.2\ \mathrm{V}$ from triode.

**Common mistake.** Deciding solely from the input common-mode range ("the inputs are at mid-supply, so either type works, or NMOS is faster"). The decisive constraint is the DC level of the *output* $V_E$, which must equal $V_{GS}$ of the NMOS current sources.

**Common mistake.** Assuming $V_E$ drives the PMOS current sources at the top. Here it drives the bottom NMOS current sources $M_3$/$M_4$, which is why $V_E$ must sit about $1\ \mathrm{V}$ above ground; if $V_E$ drove the top PMOS current sources instead, the opposite conclusion (NMOS input pair with a PMOS mirror) would follow.

**Common mistake.** Claiming the NMOS version cannot work at all. With careful biasing or an added level shifter it can function, but as a single stage it suffers from systematic offset and very tight, process-sensitive headroom.
