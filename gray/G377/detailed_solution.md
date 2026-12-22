# Detailed solution - G377

The gate-leakage shot noise has a flat (white) spectral density, whereas the induced gate noise coupled from channel thermal noise through $C_{gs}$ rises as $\omega^2$ and scales inversely with $g_m$. Compute $C_{gs}$ from the oxide thickness and gate area, verify the physical model and units of both spectral densities, equate them to solve for the crossover frequency in terms of $g_m$, and evaluate at $g_m = 1\ \mathrm{mS}$.

### Step 1 — Gate capacitance

The gate oxide capacitance per unit area is

$$
C_{ox} = \frac{\epsilon_{ox}}{t_{ox}} = \frac{3.45\times10^{-11}\ \mathrm{F/m}}{80\times10^{-10}\ \mathrm{m}} = 4.3125\times10^{-3}\ \mathrm{F/m^2} = 4.3125\ \mathrm{fF/\mu m^2}.
$$

With zero lateral diffusion, $WL = (50\ \mu\mathrm{m})(0.5\ \mu\mathrm{m}) = 25\ \mu\mathrm{m^2}$, so the saturated gate–source capacitance is

$$
C_{gs} = \frac{2}{3}C_{ox}WL = \frac{2}{3}\left(4.3125\ \mathrm{fF/\mu m^2}\right)\left(25\ \mu\mathrm{m^2}\right) = 71.875\ \mathrm{fF} \approx 71.9\ \mathrm{fF}.
$$

### Step 2 — The two spectral densities and dimensional check

The white shot-noise spectral density of the dc gate leakage current is

$$
\frac{\overline{i_{g,\mathrm{shot}}^2}}{\Delta f} = 2qI_G = 2\left(1.6\times10^{-19}\ \mathrm{C}\right)\left(0.05\times10^{-15}\ \mathrm{A}\right) = 1.6\times10^{-35}\ \mathrm{A^2/Hz}.
$$

In van der Ziel's distributed-channel model of a saturated MOSFET, channel thermal noise couples capacitively to the gate with spectral density $4kT\delta g_g$, where $\delta = 4/3$ and the real part of the non-quasi-static gate admittance is $g_g = \omega^2C_{gs}^2/(5g_{d0})$ (valid for $\omega C_{gs}/g_{d0} \ll 1$). Combining these gives $\frac{16}{15}\frac{kT}{g_{d0}}\omega^2C_{gs}^2$. In the long-channel square-law saturation model, the zero-bias drain conductance equals the transconductance ($g_{d0} = g_m$), yielding the corrected Gray et al. Eq. (11.16):

$$
\frac{\overline{i_{g,\mathrm{ind}}^2}}{\Delta f} = \frac{16}{15}\frac{kT}{g_m}\omega^2C_{gs}^2.
$$

Checking the units confirms that $1/g_m$ is required:

$$
\left[\frac{kT}{g_m}\omega^2C_{gs}^2\right]
= \frac{\mathrm{J}\cdot\mathrm{s^{-2}}\cdot\mathrm{F^2}}{\mathrm{S}}
= \frac{(\mathrm{V\cdot A\cdot s})\cdot\mathrm{s^{-2}}\cdot(\mathrm{A\cdot s/V})^2}{\mathrm{A/V}}
= \mathrm{A^2\cdot s} = \mathrm{A^2/Hz}.
$$

*(Textbook erratum note: the original 5th-edition printing of Gray, Hurst, Lewis & Meyer Eq. (11.16) omitted $1/g_m$ from the denominator, leaving an extra unit of conductance $\mathrm{S}$ on the right-hand side; the official textbook errata restore $g_m$ in the denominator.)*

Evaluating the unrounded numerical factors:

$$
\frac{16}{15}kT = \frac{16}{15}\left(4.15\times10^{-21}\ \mathrm{J}\right) = 4.4267\times10^{-21}\ \mathrm{J},
\qquad
C_{gs}^2 = \left(7.1875\times10^{-14}\ \mathrm{F}\right)^2 = 5.1660\times10^{-27}\ \mathrm{F^2}.
$$

Because the shot-noise density is constant while the induced gate-noise density rises monotonically as $\omega^2$, the two curves cross at a single frequency, below which gate-leakage shot noise dominates.

### Step 3 — Crossover frequency in terms of $g_m$ and at $g_m = 1$ mS

Setting the two spectral densities equal and solving for $\omega^2$:

$$
2qI_G = \frac{16}{15}\frac{kT}{g_m}\omega^2C_{gs}^2
\implies
\omega^2 = \frac{2qI_G\,g_m}{\frac{16}{15}kT\,C_{gs}^2}.
$$

Substituting the unrounded intermediate values:

$$
\omega^2 = \frac{1.6\times10^{-35}\ \mathrm{A^2/Hz}}{\left(4.4267\times10^{-21}\ \mathrm{J}\right)\left(5.1660\times10^{-27}\ \mathrm{F^2}\right)}\,g_m
= \left(6.997\times10^{11}\ \mathrm{\Omega\cdot s^{-2}}\right)g_m
\approx \left(7.00\times10^{11}\ \mathrm{\Omega\cdot s^{-2}}\right)g_m.
$$

Note that the prefactor has units of $\mathrm{\Omega\cdot s^{-2}} = \mathrm{S^{-1}\cdot s^{-2}}$, so multiplying by $g_m$ (in $\mathrm{S}$) yields $\mathrm{s^{-2}}$ for $\omega^2$. Taking the square root and dividing by $2\pi$:

$$
\omega_0 = \left(8.365\times10^5\ \mathrm{rad/(s\cdot S^{1/2})}\right)\sqrt{g_m},
\qquad
f_0 = \frac{\omega_0}{2\pi} = \left(133.1\ \mathrm{kHz\cdot S^{-1/2}}\right)\sqrt{g_m} = \left(4.21\ \mathrm{kHz}\right)\sqrt{\frac{g_m}{1\ \mathrm{mS}}}.
$$

Evaluating at $g_m = 1\ \mathrm{mS} = 10^{-3}\ \mathrm{S}$:

$$
\omega_0^2 = \left(6.997\times10^{11}\ \mathrm{\Omega\cdot s^{-2}}\right)\left(10^{-3}\ \mathrm{S}\right) = 7.00\times10^8\ \mathrm{s^{-2}},
$$

$$
\omega_0 = 2.645\times10^4\ \mathrm{rad/s} \approx 2.65\times10^4\ \mathrm{rad/s},
\qquad
f_0 = \frac{\omega_0}{2\pi} = 4.21\ \mathrm{kHz}.
$$

### Step 4 — Verification and physical interpretation

- **Back-substitution ($g_m = 1\ \mathrm{mS}$):** $\frac{16}{15}\frac{kT}{g_m}(2\pi f_0)^2C_{gs}^2 = \frac{4.4267\times10^{-21}}{10^{-3}}(2\pi\times4209.8)^2(5.1660\times10^{-27}) = 1.60\times10^{-35}\ \mathrm{A^2/Hz} = 2qI_G$.
- **Quasi-static regime check:** At $g_m = 1\ \mathrm{mS}$, the intrinsic transit frequency is $f_T \approx g_m/(2\pi C_{gs}) = 2.21\ \mathrm{GHz}$, so $f_0/f_T = \omega_0 C_{gs}/g_m \approx 1.9\times10^{-6} \ll 1$, confirming that the low-frequency induced-gate-noise formula is well within its region of validity.
- **Physical trend:** Increasing $g_m$ reduces the effective channel noise resistance ($\propto 1/g_m$), which lowers the induced gate-noise spectral density and raises the crossover frequency as $\sqrt{g_m}$. Above $f_0$ (above about $4.21\ \mathrm{kHz}$ at $g_m = 1\ \mathrm{mS}$), induced gate noise dominates over the dc gate-leakage shot noise even though $I_G$ is only $0.05\ \mathrm{fA}$.
