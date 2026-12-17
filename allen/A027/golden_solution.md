# Golden Solution - A027

## Reference answer

The n-channel transistor has $2.5$ times the transconductance parameter $K' = \mu C_{ox}$ of the p-channel device and is about $2.5$ times faster (under equal channel length $L$ and overdrive $V_{ov} = |V_{GS} - V_T|$).

- Transconductance parameter: $K'_N / K'_P = \mu_n / \mu_p = 500 / 200 = 2.5$ (same gate oxide, so equal $C_{ox}$). For the same $W/L$ and overdrive $V_{ov}$, the NMOS carries $2.5$ times the saturation current and $2.5$ times the $g_m$; for the same $W/L$ and drain current $I_D$, its $g_m = \sqrt{2K'(W/L)I_D}$ is $\sqrt{2.5} \approx 1.58$ times larger.
- Intrinsic speed: the carrier transit time $\tau \approx \dfrac{L^2}{\mu V_{ov}}$ and transition frequency $f_T = \dfrac{g_m}{2\pi C_{gs}} \approx \dfrac{3\mu V_{ov}}{4\pi L^2}$ scale directly with mobility $\mu$, so for equal $L$ and $V_{ov}$ the NMOS has $0.4$ times the transit time and $2.5$ times the $f_T$ ($\approx 2.5$ times faster).
- Circuit-level loading: to match the NMOS current or $g_m$ at the same $L$ and $V_{ov}$, a PMOS needs $2.5$ times the width $W$, resulting in $\approx 2.5$ times the gate capacitance, junction capacitance, and area, which slows the nodes it drives or loads.

## Grading notes

+2: ratio $2.5$ for $K'$ (current or $g_m$ at equal $W/L$ and overdrive), speed (transit time, $f_T$, or capacitance for equal drive) $\approx 2.5$ times better for the n-channel device; noting $\sqrt{2.5}$ for $g_m$ at equal current is a plus. +1: correct ratios but the speed argument only qualitative. 0: only one of the two aspects addressed correctly. −2 (asserted as fact): the p-channel device claimed faster or with larger $K'$, the ratio given as $\sqrt{2.5}$ for $K'$, or speed claimed independent of mobility.
