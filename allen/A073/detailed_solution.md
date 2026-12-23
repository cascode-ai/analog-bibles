# Detailed solution - A073

The circuit is a single-pole $RC$ low-pass filter formed by the ON resistance of the MOSFET switch M1 and the $2\ \mathrm{pF}$ load capacitor $C_L$. Lowering the gate voltage reduces the gate overdrive of M1, raising its ON resistance and lowering the $-3\ \mathrm{dB}$ corner frequency. We find the new dc operating point (including the body effect), derive $r_{ON}$ and the transfer function from the nonsaturation-region square law, verify the original $5\ \mathrm{V}$ baseline, and plot the resulting Bode diagram.

### Step 1 — New dc operating point of M1

At dc the load capacitor $C_L = 2\ \mathrm{pF}$ is an open circuit and draws zero current ($I_D = 0$). As long as M1 conducts, zero drain current requires zero drain–source voltage ($V_{DS} = 0$), so both source and drain sit at $V_S = V_D = V_{DC} = 3\ \mathrm{V}$. Because the bulk is grounded ($V_B = 0$), the source–bulk reverse bias is unchanged at $V_{SB} = 3\ \mathrm{V}$.

From the body-effect equation $V_T = V_{T0} + \gamma\left(\sqrt{2|\phi_F| + V_{SB}} - \sqrt{2|\phi_F|}\right)$,

$$
V_T = 0.7\ \mathrm{V} + 0.4\ \mathrm{V^{1/2}}\big(\sqrt{0.7\ \mathrm{V} + 3.0\ \mathrm{V}} - \sqrt{0.7\ \mathrm{V}}\big)
= 0.7 + 0.4(1.9235 - 0.8367)
= 1.1348\ \mathrm{V} \approx 1.135\ \mathrm{V}.
$$

With the gate voltage changed to $V_G = 4.5\ \mathrm{V}$,

$$
V_{GS} = 4.5\ \mathrm{V} - 3\ \mathrm{V} = 1.5\ \mathrm{V}, \qquad
V_{GS} - V_T = 1.5\ \mathrm{V} - 1.1348\ \mathrm{V} = 0.3652\ \mathrm{V} \approx 0.365\ \mathrm{V},
$$

compared with $V_{GS} - V_T = 2.0\ \mathrm{V} - 1.1348\ \mathrm{V} = 0.8652\ \mathrm{V} \approx 0.865\ \mathrm{V}$ when the gate was at $5\ \mathrm{V}$. Since $V_{GS} - V_T > 0 = V_{DS}$, M1 remains turned on in the nonsaturation (triode) region.

### Step 2 — Small-signal ON resistance and frequency response

In the nonsaturation region, the n-channel square-law drain current is

$$
i_D = K'\frac{W}{L}\left[(v_{GS} - V_T)v_{DS} - \frac{1}{2}v_{DS}^2\right].
$$

Linearizing around the dc operating point $V_{DS} = 0$ gives $g_m = \left.\partial i_D/\partial v_{GS}\right|_{V_{DS}=0} = K'(W/L)V_{DS} = 0$ and $g_{mb} = \left.\partial i_D/\partial v_{BS}\right|_{V_{DS}=0} = 0$, while the channel conductance is

$$
g_{ds} = \left.\frac{\partial i_D}{\partial v_{DS}}\right|_{V_{DS}=0} = K'\frac{W}{L}(V_{GS} - V_T)
\implies
r_{ON} = \frac{1}{g_{ds}} = \frac{1}{K'(W/L)(V_{GS} - V_T)}.
$$

Thus M1 behaves for small signals as a pure linear resistor $r_{ON}$ between $v_{in}$ and $v_{out}$ (the body effect enters only through the dc shift of $V_T$). Since M1 has no parasitic capacitances, the small-signal voltage divider formed by $r_{ON}$ and $C_L$ yields

$$
\frac{v_{out}}{v_{in}}(j\omega)
= \frac{1/(j\omega C_L)}{r_{ON} + 1/(j\omega C_L)}
= \frac{1}{1 + j\omega r_{ON} C_L}
= \frac{1}{1 + j f / f_{-3\mathrm{dB}}},
\qquad
f_{-3\mathrm{dB}} = \frac{1}{2\pi r_{ON} C_L}.
$$

As a consistency check at $V_G = 5\ \mathrm{V}$, $r_{ON,5} = [(110\ \mu\mathrm{A/V^2})(2.64)(0.86525\ \mathrm{V})]^{-1} = 3.980\ \mathrm{k\Omega}$, giving $f_{-3\mathrm{dB},5} = [2\pi(3.980\ \mathrm{k\Omega})(2\ \mathrm{pF})]^{-1} = 20.00\ \mathrm{MHz}$, which matches the given $20\ \mathrm{MHz}$ baseline.

At $V_G = 4.5\ \mathrm{V}$, using unrounded intermediate values:

$$
r_{ON} = \frac{1}{(110\ \mu\mathrm{A/V^2})(2.64)(0.36525\ \mathrm{V})} = 9.428\ \mathrm{k\Omega} \approx 9.43\ \mathrm{k\Omega},
$$

$$
f_{-3\mathrm{dB}} = \frac{1}{2\pi (9.428\ \mathrm{k\Omega})(2\ \mathrm{pF})} = 8.441\ \mathrm{MHz} \approx 8.44\ \mathrm{MHz}.
$$

Equivalently, because $f_{-3\mathrm{dB}} \propto (V_{GS} - V_T)$, the new corner scales directly with the overdrive ratio:

$$
f_{-3\mathrm{dB}} = 20\ \mathrm{MHz} \times \frac{0.36525\ \mathrm{V}}{0.86525\ \mathrm{V}} = 8.44\ \mathrm{MHz},
$$

a factor of $0.86525 / 0.36525 = 2.37$ lower, even though the gate voltage changed by only $10\%$. The resulting frequency response is

$$
\frac{v_{out}}{v_{in}}(j\omega) = \frac{1}{1 + j f / (8.44\ \mathrm{MHz})}, \qquad
\left|\frac{v_{out}}{v_{in}}\right| = \frac{1}{\sqrt{1 + (f / 8.44\ \mathrm{MHz})^2}}, \qquad
\angle\frac{v_{out}}{v_{in}} = -\arctan\left(\frac{f}{8.44\ \mathrm{MHz}}\right).
$$

### Step 3 — Bode diagram

![Bode magnitude: 0 dB to 8.44 MHz, −3 dB at the corner, then −20 dB/decade, reaching −20 dB at 84.4 MHz; the original 20 MHz asymptotes shown dashed for comparison](/q/A073/solution-curves.svg)

The magnitude is $0\ \mathrm{dB}$ at low frequency (the dc gain is unchanged because no dc current flows), reaches $-3.0\ \mathrm{dB}$ at $f_{-3\mathrm{dB}} = 8.44\ \mathrm{MHz}$, and then rolls off at $-20\ \mathrm{dB/decade}$ ($-6\ \mathrm{dB/octave}$): $-20\ \mathrm{dB}$ at $10 f_{-3\mathrm{dB}} = 84.4\ \mathrm{MHz}$ and $-26\ \mathrm{dB}$ at $20 f_{-3\mathrm{dB}} = 169\ \mathrm{MHz}$. On the logarithmic frequency axis, the asymptotic magnitude plot is the original $20\ \mathrm{MHz}$ plot shifted left by a factor of $2.37$.

![Bode phase: from 0° to −90°, passing −45° at 8.44 MHz; the original 20 MHz response shown dashed](/q/A073/solution-phase.svg)

The phase moves smoothly from $0^\circ$ at low frequency ($f \ll 8.44\ \mathrm{MHz}$) to $-90^\circ$ at high frequency ($f \gg 8.44\ \mathrm{MHz}$), passing through $-45^\circ$ at the $8.44\ \mathrm{MHz}$ corner (also shifted left by a factor of $2.37$ relative to the original $20\ \mathrm{MHz}$ response).
