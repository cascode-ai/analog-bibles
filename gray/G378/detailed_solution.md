# Detailed solution - G378

The total mean-square noise current in a band $[0, f_{BW}]$ is the integral of the one-sided current spectral density over frequency. Because the dc gate-leakage shot noise and the capacitively coupled channel thermal noise (induced gate noise) are statistically independent, we integrate each spectral density separately: the white shot noise integrates proportionally to $f_{BW}$, while the coupled channel noise, whose density rises as $f^2$, integrates proportionally to $f_{BW}^3/3$. Equating the two integrated mean-square currents (equivalently, the two rms currents) gives $f_{BW}$ as a function of $g_m$, which we then evaluate at $g_m = 1\ \mathrm{mS}$.

### Step 1 — Device parameters and noise model

With $t_{ox} = 80\ \text{Å} = 8.0\times10^{-9}\ \mathrm{m}$ and no lateral diffusion ($WL = 50\ \mu\mathrm{m}\times0.5\ \mu\mathrm{m} = 25\ \mu\mathrm{m}^2$), the oxide capacitance per unit area and saturation intrinsic gate–source capacitance are

$$
C_{ox} = \frac{\epsilon_{ox}}{t_{ox}} = \frac{3.45\times10^{-11}\ \mathrm{F/m}}{8.0\times10^{-9}\ \mathrm{m}} = 4.3125\times10^{-3}\ \mathrm{F/m^2} = 4.3125\ \mathrm{fF/\mu m^2},
$$

$$
C_{gs} = \frac{2}{3}C_{ox}WL = \frac{2}{3}(4.3125\ \mathrm{fF/\mu m^2})(25\ \mu\mathrm{m}^2) = 71.875\ \mathrm{fF} \approx 71.9\ \mathrm{fF},
\qquad
C_{gs}^2 = 5.166\times10^{-27}\ \mathrm{F^2}.
$$

The white shot-noise spectral density and the thermal-energy factor in the induced gate noise are

$$
2qI_G = 2(1.6\times10^{-19}\ \mathrm{C})(0.05\times10^{-15}\ \mathrm{A}) = 1.6\times10^{-35}\ \mathrm{A^2/Hz},
\qquad
\frac{16}{15}kT = \frac{16}{15}(4.15\times10^{-21}\ \mathrm{J}) = 4.427\times10^{-21}\ \mathrm{J}.
$$

Physically, the induced gate noise follows van der Ziel's long-channel saturation relation $\overline{i_g^2} = 4kT\delta g_g\Delta f$ with $\delta = 4/3$ and shunt conductance $g_g = \omega^2 C_{gs}^2/(5g_{d0})$, where $g_{d0} = g_m$ in the long-channel square-law model (for short-channel devices, the zero-bias drain conductance $g_{d0}$ replaces $g_m$). The $1/g_m$ factor—omitted by a printing erratum in Eq. (11.16) of Gray et al., 5th ed., and restored in the authors' official errata—is essential for dimensional consistency: $\omega C_{gs}$ has units of $\mathrm{S}$, so $\omega^2 C_{gs}^2/g_m$ has units of $\mathrm{S}$, and $(kT/g_m)\omega^2 C_{gs}^2\Delta f$ has units of $\mathrm{J\cdot S\cdot Hz} = \mathrm{A^2}$.

### Step 2 — Integrated noise currents

Integrating the two one-sided spectral densities from $f = 0$ to $f = f_{BW}$ (with $\omega = 2\pi f$):

$$
\overline{i_{g,\mathrm{shot}}^2} = \int_0^{f_{BW}} 2qI_G\,df = 2qI_G f_{BW},
$$

$$
\overline{i_{g,\mathrm{ind}}^2} = \int_0^{f_{BW}} \frac{16}{15}\frac{kT}{g_m}(2\pi f)^2 C_{gs}^2\,df = \frac{16}{15}\frac{kT}{g_m}(2\pi)^2 C_{gs}^2\,\frac{f_{BW}^3}{3}.
$$

### Step 3 — Equal total noise bandwidth in terms of $g_m$ and at $g_m = 1\ \mathrm{mS}$

Setting $\overline{i_{g,\mathrm{shot}}^2} = \overline{i_{g,\mathrm{ind}}^2}$ and cancelling one factor of $f_{BW} > 0$:

$$
f_{BW}^2 = \frac{3\cdot 2qI_G\,g_m}{\frac{16}{15}kT(2\pi)^2 C_{gs}^2} = 3f_0^2, \qquad
f_0 = \frac{1}{2\pi}\sqrt{\frac{2qI_G\,g_m}{\frac{16}{15}kT C_{gs}^2}},
$$

where $f_0$ is the spot-density crossover frequency at which the two spectral densities are equal. Checking dimensions using unrounded intermediate values:

$$
\frac{2qI_G}{\frac{16}{15}kT C_{gs}^2} = \frac{1.6\times10^{-35}\ \mathrm{A^2/Hz}}{(4.427\times10^{-21}\ \mathrm{J})(5.166\times10^{-27}\ \mathrm{F^2})} = 6.997\times10^{11}\ \mathrm{\Omega\cdot s^{-2}}.
$$

Multiplying by $g_m$ (in $\mathrm{S} = \Omega^{-1}$) cancels the factor of $\Omega$ and gives $\omega_0^2$ in $\mathrm{s^{-2}}$:

$$
\omega_0 = \left(8.365\times10^5\ \mathrm{rad/(s\cdot S^{1/2})}\right)\sqrt{g_m}, \qquad
f_0 = \frac{\omega_0}{2\pi} = \left(133.1\ \mathrm{kHz\cdot S^{-1/2}}\right)\sqrt{g_m},
$$

$$
f_{BW} = \sqrt{3}\,f_0 = \left(230.6\ \mathrm{kHz\cdot S^{-1/2}}\right)\sqrt{g_m} = \left(7.29\ \mathrm{kHz}\right)\sqrt{\frac{g_m}{1\ \mathrm{mS}}}.
$$

Evaluating at $g_m = 1\ \mathrm{mS} = 10^{-3}\ \mathrm{S}$:

$$
\omega_0 = 2.645\times10^4\ \mathrm{rad/s}, \qquad
f_0 = 4.210\ \mathrm{kHz} \approx 4.21\ \mathrm{kHz},
$$

$$
f_{BW} = \sqrt{3}\,f_0 = 7.292\ \mathrm{kHz} \approx 7.29\ \mathrm{kHz}.
$$

### Step 4 — Sanity checks

- At $g_m = 1\ \mathrm{mS}$ and $f_{BW} = 7.292\ \mathrm{kHz}$, both integrals evaluate to $\overline{i_{g,\mathrm{shot}}^2} = \overline{i_{g,\mathrm{ind}}^2} = 1.167\times10^{-31}\ \mathrm{A^2}$, corresponding to $0.342\ \mathrm{fA}$ rms.
- The device transition frequency at $g_m = 1\ \mathrm{mS}$ is $f_T \approx g_m/(2\pi C_{gs}) \approx 2.21\ \mathrm{GHz} \gg f_{BW}$, confirming $\omega C_{gs}/g_m \ll 1$ and validating the low-frequency $\omega^2$ induced gate noise expression across the entire band.
- The total integrated noises become equal at a higher frequency than the spot-density crossover ($f_{BW} = \sqrt{3}\,f_0 > f_0$), because below $f_0$ the white shot noise dominates and the $f^2$-rising coupled noise must exceed it above $f_0$ to catch up in integrated area. Note also that the original erroneous 5th-edition formula (without $1/g_m$) produced $230.6\ \mathrm{kHz}$, which numerically corresponds to an unphysical $g_m = 1\ \mathrm{S}$.
