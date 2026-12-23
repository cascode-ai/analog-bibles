# Golden Solution - A349

## Reference answer

$LG \approx -(g_m r_{ds})^2 / 6$ (negative feedback, for $g_m r_{ds} \gg 1$).

- Sensing: the two equal resistors put the output common mode $v_c = (v_{o1} + v_{o2})/2$ on the gate of M13 while carrying zero common-mode current at low frequency (M13's gate draws zero current); M14 is at $V_{CMREF}$; the M13 drain goes to ground, and the M14 drain feeds the diode-connected M15.
- A CM rise reduces M13's current and increases M14's by $g_m v_c / 2$ (tail M12 fixes their sum for $g_m r_{ds} \gg 1$); M15 mirrors this 1:1 to M16 and M17, which, through the cascodes M18 and M19, sink an extra $g_m v_c / 2$ directly from each output ($v_{o1}$ and $v_{o2}$).
- Output CM resistance: three cascode branches in parallel — the p-channel M4–M6 (M5–M7) branch ($\approx g_m r_{ds}^2$, since for CM signals the input pair M1–M2 presents $\approx 2 g_m r_{ds}^2 \gg r_{ds4}$ at the folding node), the n-channel M10–M8 (M11–M9) branch ($\approx g_m r_{ds}^2$), and the CMFB branch M16–M18 (M17–M19) ($\approx g_m r_{ds}^2$), with no low-frequency CM loading from the sensing resistors: $R_{\text{out,cm}} \approx g_m r_{ds}^2 / 3$.
- $LG = -(g_m / 2)(g_m r_{ds}^2 / 3) = -(g_m r_{ds})^2 / 6$ (exact small-signal nodal check: $LG / (g_m r_{ds})^2 = -0.1648 \approx -0.165$ at $g_m r_{ds} = 100$, approaching $-1/6 \approx -0.1667$ as $g_m r_{ds} \to \infty$). The only high-impedance node in the loop is the output, so the load capacitors compensate it — much better frequency behaviour than the circuit whose CMFB drives the gates of the bottom sinks.

## Grading notes

+2: $|LG| \approx (g_m r_{ds})^2/6$ with the half-current of the M13–M14 pair (M13's half is dumped to ground), injection at the outputs through M16–M19, and an output resistance including the CMFB cascodes ($g_m r_{ds}^2/3$); negative feedback. +1: $(g_m r_{ds})^2/8$ from using the differential-mode folding-node resistance, or $(g_m r_{ds})^2/4$ from omitting the CMFB cascode branch; otherwise sound. 0: correct injection path (M14 → M15 → M16/M17 → M18/M19 into the outputs) and cascode output resistance, but the pair current not halved ($(g_m r_{ds})^2/3$), or not halved and the CMFB cascode branch also omitted ($(g_m r_{ds})^2/2$); or the right order with no derivation. −2 (asserted as fact): a loop gain of order $(g_m r_{ds})^3$ (as if a high-impedance gate node were in the loop) or $g_m r_{ds}$, or positive feedback; also a $(g_m r_{ds})^2$-order result obtained from an explicitly wrong model (e.g., the CMFB pair treated as a $g_m r_{ds}$ voltage-gain stage and the output stage as another $g_m r_{ds}$, or a CM sensing factor of 1/2), which does not qualify for 0.
