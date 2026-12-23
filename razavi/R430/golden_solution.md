# Golden Solution - R430

## Reference answer

$V_X = V_{DD} - |V_{GS7}| \approx 1.84$ V.

- Node X drives the gates of $M_7$ and $M_8$; at balance $M_7$ carries $I_{SS}/2 = 0.5$ mA with $W/L = 100/0.5 = 200$, so $|V_{GS7}| = |V_{THP}| + \sqrt{2|I_{D7}|/[\mu_p C_{ox}(W/L)]} = 0.8 + \sqrt{2(0.5\ \mathrm{mA})/(38.4\ \mu\mathrm{A/V^2} \cdot 200)} \approx 0.8 + 0.361 = 1.161$ V.
- $V_X = V_{DD} - |V_{GS7}| \approx 3 - 1.161 = 1.839\ \mathrm{V} \approx 1.84$ V (independent of $V_{b1}$ and $V_{b2}$ as long as all transistors remain in saturation).

## Grading notes

+2: $V_X \approx 1.84$ V ($\pm 0.03$ V, i.e., 1.81–1.87 V) obtained as $V_{DD} - |V_{GS7}|$ with $|I_{D7}| = I_{SS}/2 = 0.5$ mA and $W/L = 200$. +1: correct relation $V_X = V_{DD} - |V_{GS7}|$ with a single minor slip—such as taking $W/L = 100$ instead of $200$ ($\approx 1.69$ V), taking $|I_{D7}| = I_{SS} = 1$ mA instead of $I_{SS}/2$ ($\approx 1.69$ V), or an arithmetic error in the 0.03–0.10 V range. 0: correct physical setup ($V_X = V_{DD} - |V_{GS7}|$), but with a larger arithmetic/unit error ($> 0.1$ V, other than the single $W/L = 100$ or $|I_{D7}| = I_{SS}$ slips above), or leaving the numerical value uncomputed. -2 (asserted as fact): $V_X$ taken as $V_{DD} - |V_{GS5}| - |V_{GS7}|$ (treating the load as a standard two-diode cascode mirror, $\approx 0.68$ V), or asserting that $V_X$ is set by $V_{b1}$.
