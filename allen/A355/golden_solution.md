# Golden Solution - A355

## Reference answer

Per unit bandwidth ($\Delta f = 1\ \mathrm{Hz}$), $\overline{e_{eq}^2}/\Delta f \approx 1.01\times10^{-16}\ \mathrm{V^2/Hz}$, i.e. $e_{eq} \approx 10.1\ \mathrm{nV/\sqrt{Hz}}$ ($\approx 10\ \mathrm{nV/\sqrt{Hz}}$).

- In saturation (neglecting channel-length modulation in $g_m$), $g_m = \sqrt{2K'_N(W/L)I_D} = \sqrt{2(25\ \mu\mathrm{A/V^2})(15)(20\ \mu\mathrm{A})} \approx 122.5\ \mu\mathrm{S}$ ($g_m^2 = 1.50\times10^{-8}\ \mathrm{S^2}$ exact; unrounded $g_m \approx 122.47\ \mu\mathrm{S}$).
- MOSFET channel thermal noise (at $T = 300\ \mathrm{K}$, $kT \approx 4.142\times10^{-21}\ \mathrm{J}$): $8kT/(3g_m) = (1.1045\times10^{-20}\ \mathrm{J})/(122.47\ \mu\mathrm{S}) \approx 9.02\times10^{-17}\ \mathrm{V^2/Hz}$ ($9.50\ \mathrm{nV/\sqrt{Hz}}$; $9.01\times10^{-17}\ \mathrm{V^2/Hz}$ if $k = 1.38\times10^{-23}\ \mathrm{J/K}$).
- $R_D$ thermal noise: output noise current density $4kT/R_D$, referred to the input by dividing by $g_m^2$: $4kT/(g_m^2R_D) = (1.6568\times10^{-20}\ \mathrm{J})/[(1.50\times10^{-8}\ \mathrm{S^2})(100\ \mathrm{k\Omega})] \approx 1.10\times10^{-17}\ \mathrm{V^2/Hz}$ ($3.32\ \mathrm{nV/\sqrt{Hz}}$).
- Total (uncorrelated sources): $\overline{e_{eq}^2}/\Delta f = 8kT/(3g_m) + 4kT/(g_m^2R_D) \approx 1.01\times10^{-16}\ \mathrm{V^2/Hz} \implies e_{eq} \approx 10.1\ \mathrm{nV/\sqrt{Hz}}$. (Finite $r_{ds}$ scales the output signal and both drain noise currents identically and drops out; at low frequencies the gate impedance is infinite so the equivalent input noise current is zero.)

## Grading notes

+2: 9.8–10.3 nV/√Hz (or $\overline{e_{eq}^2}/\Delta f$ in $0.96\times10^{-16}$–$1.06\times10^{-16}\ \mathrm{V^2/Hz}$, i.e. $\approx 1.0\times10^{-16}\ \mathrm{V^2/Hz}$) with both the MOSFET channel thermal noise and $R_D$'s thermal noise properly referred to the input. +1: MOSFET thermal noise only (≈ 9.5 nV/√Hz or $9.0\times10^{-17}\ \mathrm{V^2/Hz}$) with $R_D$ not considered, or a small numerical/rounding slip with both sources modeled correctly. 0: correct symbolic input-referred noise expressions including $R_D$, but $g_m$ computed wrongly by more than 10% (other than the $W/L = 150$ error below). −2 (asserted as fact): $R_D$'s thermal noise voltage added directly at the input without dividing its noise power by $(g_mR_D)^2$ (giving ≈ 41–42 nV/√Hz), a drain current-noise formula such as $(8kT/3)g_m$ or $4kTg_m$ used directly as a voltage noise without dividing by $g_m^2$, $W/L$ taken as 150 instead of 15, or $1/f$ noise substituted for thermal noise.
