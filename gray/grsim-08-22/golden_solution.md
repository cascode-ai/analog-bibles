# Golden Solution - grsim-08-22

## Reference answer

- **Bias ($V_T = 26\ \mathrm{mV}$; zero dc current in the $30\text{-k}\Omega$ resistor, so $V_{G1} = V_o$):** the reference chain ($10\ \mathrm{k}\Omega$, diode-connected $Q_2$ and $M_2$) carries $I_{RB} \approx 0.325\ \mathrm{mA}$ ($I_{E2} = I_{D2} \approx 0.322\ \mathrm{mA}$), putting the base of $Q_1$ at $V_{B1} \approx 1.75\ \mathrm{V}$; $Q_1$'s emitter (drain of $M_1$) is at $V_X \approx 1.00\ \mathrm{V}$, so $R_{L1}$ carries $4.00\ \mathrm{mA}$ and $Q_1$'s emitter contributes $I_{E1} \approx 0.318\ \mathrm{mA}$ ($I_{C1} \approx 0.315\ \mathrm{mA}$), giving $I_{D1} = I_{R_{L1}} + I_{E1} \approx 4.00 + 0.32 = 4.32\ \mathrm{mA}$ ($4.31\ \mathrm{mA}$ if $I_{B1}$ is neglected in the reference chain). $I_{D1}$ sets $V_o = V_{GS1} = 0.6 + \sqrt{4.32/30} \approx 0.979\ \mathrm{V}$ ($\approx 0.98\ \mathrm{V}$); $I_{C3} = \alpha V_o/1\ \mathrm{k}\Omega \approx 0.970\ \mathrm{mA}$; collector of $Q_1$ is at $V_{C1} \approx 1.76\ \mathrm{V}$ ($Q_1$ active, close to saturation; $M_1$ in saturation since $V_{DS1} = 1.00\ \mathrm{V} > V_{GS1} - V_t = 0.38\ \mathrm{V}$).
- **Small-signal parameters ($V_T = 26\ \mathrm{mV}$):** $g_{m(M1)} = 22.8\ \mathrm{mS}$, $g_{m(Q1)} = 12.1\ \mathrm{mS}$ ($r_{\pi 1} = 8.26\ \mathrm{k}\Omega$), $g_{m(Q3)} = 37.3\ \mathrm{mS}$ ($r_{\pi 3} = 2.68\ \mathrm{k}\Omega$); the base of $Q_1$ sees $R_{b1} \approx 658\ \Omega$ ($655\ \Omega$ neglecting $I_{B1}$, i.e., $10\ \mathrm{k}\Omega$ in parallel with the two diode-connected devices).
- **Shunt-shunt two-port analysis:** $f = -1/30\ \mathrm{k}\Omega$; basic amplifier with $30\ \mathrm{k}\Omega$ loading at both input and output has open-loop voltage gain $v_o/v_g \approx -183.2$ (CS stage $M_1$ into cascode $Q_1$, $10\text{-k}\Omega$ load, follower $Q_3$), $a \approx -5.50\ \mathrm{M}\Omega$, and loop gain $T = af \approx 183$ (exact open-gate return ratio / SPICE: $T = 184$).
- **Closed-loop transresistance and impedances (hand / ngspice):**
  - $v_o/i_i = a/(1+T) \approx -29.84\ \mathrm{k}\Omega$ (ideal $-30\ \mathrm{k}\Omega$; ngspice: $-29.84\ \mathrm{k}\Omega$).
  - Loop gain $T \approx 183$ (two-port hand) / $184$ (ngspice exact return ratio).
  - $R_{\text{in}} = 30\ \mathrm{k}\Omega/(1+T) \approx 163\ \Omega$ (ngspice: $162.8\ \Omega$).
  - $R_{\text{out}} = z_{oa}/(1+T) \approx 111\ \Omega/184.2 \approx 0.60\ \Omega$ (ngspice: $0.603\ \Omega$).
- **Large-signal transfer characteristic (ngspice dc sweep):**
  - Linear region ($-95\ \mu\mathrm{A} \lesssim i_i \lesssim +33\ \mu\mathrm{A}$): $v_o \approx 0.979\ \mathrm{V} - (29.8\ \mathrm{k}\Omega)\,i_i$.
  - Positive input current ($i_i \gtrsim +33\ \mu\mathrm{A}$): as $i_i$ increases, $Q_1$ saturates (above $\approx 20\ \mu\mathrm{A}$) and $v_o$ falls until $Q_3$ cuts off at $i_i \approx 0.98\ \mathrm{V}/30\ \mathrm{k}\Omega \approx +33\ \mu\mathrm{A}$ ($v_o \approx 0.033\ \mathrm{V}$). Beyond cutoff, the ideal input current flows directly through $R_F = 30\ \mathrm{k}\Omega$ and $R_{L3} = 1\ \mathrm{k}\Omega$ to ground, so $v_o$ rises slowly as $v_o \approx (1\ \mathrm{k}\Omega)\,i_i$ (e.g., $0.10\ \mathrm{V}$ at $i_i = 100\ \mu\mathrm{A}$).
  - Negative input current ($i_i \lesssim -95\ \mu\mathrm{A}$): as $i_i$ becomes negative, $v_o$ rises until $Q_1$ cuts off near $i_i \approx -95\ \mu\mathrm{A}$ and $Q_3$ is driven solely through $R_{L2} = 10\ \mathrm{k}\Omega$, giving an upper limit of $v_o \approx (5 - V_{BE3})(\beta+1)R_{L3}/[R_{L2}+(\beta+1)R_{L3}] \approx (5 - 0.81)/1.10 \approx 3.80\ \mathrm{V}$ (ngspice: $3.80\ \mathrm{V}$ at $-95\ \mu\mathrm{A}$, drooping by only $\approx 0.09\ \mathrm{mV}/\mu\mathrm{A}$ for more negative $i_i$; $M_1$ cuts off below $-107\ \mu\mathrm{A}$).

![Output voltage versus input current from −200 µA to 100 µA: nearly flat at 3.80 V below −95 µA, a straight line of slope −29.8 kΩ through 0.979 V at zero input, reaching 0.033 V at 33 µA where Q3 cuts off, then rising slowly as (1 kΩ)·ii](/q/grsim-08-22/solution-transfer.svg)

## Grading notes

- **Expected numerical ranges:** Accept both $V_T = 26\ \mathrm{mV}$ and SPICE default $27\,^\circ\mathrm{C}$ ($V_T = 25.86\ \mathrm{mV}$), standard hand bias estimates (e.g., $V_{BE} \approx 0.7\ \mathrm{V}$), and either two-port shunt-shunt loop gain ($T \approx 183$) or exact open-gate return ratio ($T \approx 184$).
  - DC operating point: $V_o \approx 0.97\text{–}0.99\ \mathrm{V}$ (exact $0.979\ \mathrm{V}$), $I_{D1} \approx 4.3\ \mathrm{mA}$, $I_{C1} \approx 0.31\text{–}0.32\ \mathrm{mA}$.
  - Closed-loop transresistance: $v_o/i_i \approx -29.5\text{ to }-29.9\ \mathrm{k}\Omega$ (exact $-29.84\ \mathrm{k}\Omega$).
  - Loop gain: $T \approx 175\text{–}190$ (exact $183\text{–}184$).
  - Input resistance: $R_{\text{in}} \approx 155\text{–}170\ \Omega$ (exact $163\ \Omega$).
  - Output resistance: $R_{\text{out}} \approx 0.55\text{–}0.65\ \Omega$ (exact $0.60\ \Omega$).
  - SPICE comparison: simulated small-signal quantities should agree with hand calculations within $\approx 5\%$.
- **Large-signal transfer characteristic:** The SPICE plot should show a linear region with slope $\approx -30\ \mathrm{k}\Omega$ passing through $(0,\ 0.98\ \mathrm{V})$, an upper clamp near $3.8\ \mathrm{V}$ reached around $i_i \approx -95\ \mu\mathrm{A}$ ($Q_1$ cutoff), and a lower breakpoint near $0.03\ \mathrm{V}$ around $i_i \approx +33\ \mu\mathrm{A}$ ($Q_3$ cutoff) followed by a gentle positive feedthrough slope of $+1\ \mathrm{k}\Omega$ ($v_o \approx i_i R_{L3}$).
- **Common deductions:** Deduct for a positive transresistance sign, multiplying (rather than dividing) $R_{\text{in}}$ or $R_{\text{out}}$ by $1+T$, misidentifying the shunt-shunt feedback topology, or omitting the SPICE comparison or large-signal transfer plot.
