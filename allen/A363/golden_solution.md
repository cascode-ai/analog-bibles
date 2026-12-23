# Golden Solution - A363

## Reference answer

$V_{onn} \approx 1.43\ \mathrm{V}$; $V_{onp} \approx V_{DD} - 1.78\ \mathrm{V}$ (e.g. $0.72\ \mathrm{V}$ for $V_{DD} = 2.5\ \mathrm{V}$).

- $V_{onn} = V_{DSN5}(\mathrm{sat}) + V_{GSN1} = \sqrt{2\cdot100/(110\cdot10)} + 0.7 + \sqrt{2\cdot50/(110\cdot10)} \approx 0.4264 + 0.7 + 0.3015 = 1.4279\ \mathrm{V} \approx 1.43\ \mathrm{V}$.
- $V_{onp} = V_{DD} - V_{SDP5}(\mathrm{sat}) - V_{SGP1} = V_{DD} - \sqrt{2\cdot100/(50\cdot10)} - 0.7 - \sqrt{2\cdot50/(50\cdot10)} \approx V_{DD} - 0.6325 - 0.7 - 0.4472 = V_{DD} - 1.7797\ \mathrm{V} \approx V_{DD} - 1.78\ \mathrm{V}$.
- $V_{onn} + (V_{DD} - V_{onp}) \approx 1.4279 + 1.7797 = 3.2076\ \mathrm{V} \approx 3.21\ \mathrm{V}$ is the supply below which a dead zone appears: for $V_{DD} < 3.21\ \mathrm{V}$, $V_{onp} < V_{onn}$ and neither stage is fully on for $V_{onp} < V_{icm} < V_{onn}$ (e.g. $0.72\text{–}1.43\ \mathrm{V}$ at $V_{DD} = 2.5\ \mathrm{V}$); for $V_{DD} > 3.21\ \mathrm{V}$ both stages are on between $V_{onn}$ and $V_{onp}$.

## Grading notes

+2: $V_{onn} \approx 1.43\ \mathrm{V}$ ($1.40\text{–}1.46\ \mathrm{V}$; $\approx 1.52\ \mathrm{V}$ is also accepted only if body effect and assumed process parameters such as $\gamma_N = 0.4\ \mathrm{V}^{1/2}$, $2|\phi_F| = 0.7\ \mathrm{V}$ are explicitly stated, with the p-pair n-well tied to its source) and $V_{onp} \approx V_{DD} - 1.78\ \mathrm{V}$ (offset $1.75\text{–}1.81\ \mathrm{V}$, or the corresponding numeric value for a clearly stated $V_{DD}$), with both input pairs (MN1/MN2 and MP1/MP2) evaluated at $50\ \mu\mathrm{A}$ per device and each tail device (MN5, MP5) at $100\ \mu\mathrm{A}$. +1: both turn-on voltage expressions correct, with one result right and the other off by a minor arithmetic slip; or both derived correctly except using the full $100\ \mu\mathrm{A}$ in MN1/MP1 (giving $V_{onn} \approx 1.55\ \mathrm{V}$ and $V_{onp} \approx V_{DD} - 1.96\ \mathrm{V}$). 0: correct symbolic expressions for $V_{onn}$ and $V_{onp}$ without numerical values, or only one of the two turn-on voltages correctly solved while the other is omitted or substantially wrong. −2 (asserted as fact): $V_{onn}$ and $V_{onp}$ interchanged in meaning (claiming the n-stage operates at low $V_{icm}$ down to ground or the p-stage up to $V_{DD}$), asserting $V_{onp}$ as a fixed supply-independent number without specifying any $V_{DD}$, or $K'_N$ and $K'_P$ swapped between n- and p-channel devices.
