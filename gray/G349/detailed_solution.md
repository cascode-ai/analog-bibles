# Detailed solution - G349

Find the equivalent input noise voltage generator $\overline{v_i^2}$ by shorting the input and referring all output noise currents back through $g_m$, and find the equivalent input noise current generator $\overline{i_i^2}$ by opening the input and referring the output noise currents back through the current gain $A_i = g_m Z_{\mathrm{in}}$. With gate leakage and capacitances neglected, $|Z_{\mathrm{in}}|\to\infty$ and $\overline{i_i^2} = 0$.

### Step 1 — Small-signal model and noise sources

In the ac schematic, the NMOS transistor operates as a common-source stage with transconductance $g_m = 1\ \mathrm{mA/V}$ and resistive drain load $R_L = 10\ \mathrm{k\Omega}$. With flicker noise, gate leakage current ($I_G = 0$), and device capacitances ($C_{gs} = C_{gd} = 0$) neglected, the input impedance is infinite ($Z_{\mathrm{in}}\to\infty$) and the only noise sources are two uncorrelated currents at the output node:

- MOSFET channel thermal noise between drain and source: $\overline{i_d^2} = 4kT\frac{2}{3}g_m\Delta f$.
- Load resistor thermal noise in parallel with $R_L$: $\overline{i_L^2} = (4kT/R_L)\Delta f$.

(A finite noiseless output resistance $r_o$ is not specified; even if present in parallel with $R_L$, it would scale the signal current and both output noise currents identically and therefore cancel out of the input-referred noise.)

### Step 2 — Equivalent input noise voltage

Short the input terminals of the noisy circuit so that $v_{gs} = 0$. Because $i_d$ and $i_L$ are statistically independent, the mean-square output noise voltage is $\overline{v_{o,n}^2} = (\overline{i_d^2} + \overline{i_L^2})R_L^2$ (equivalently, the short-circuit output noise current squared is $\overline{i_{o,n}^2} = \overline{i_d^2} + \overline{i_L^2}$).

In the noiseless circuit with the input shorted and the series generator $v_i$ applied, $v_{gs} = v_i$ produces a drain current $g_m v_i$ and output voltage $v_o = -g_m R_L v_i$ (voltage gain magnitude $|A_v| = g_m R_L = 10$). Equating the output noise powers gives $\overline{v_i^2} = \overline{v_{o,n}^2}/(g_m R_L)^2 = (\overline{i_d^2} + \overline{i_L^2})/g_m^2$:

$$
\frac{\overline{v_i^2}}{\Delta f} = 4kT\,\frac{2}{3g_m} + \frac{4kT}{g_m^2 R_L} = 4kT\left(\frac{2}{3g_m} + \frac{1}{g_m^2 R_L}\right).
$$

With $g_m = 1\ \mathrm{mA/V} = 10^{-3}\ \mathrm{A/V}$ and $R_L = 10\ \mathrm{k\Omega} = 10^4\ \Omega$, the equivalent input noise resistance terms are

$$
\frac{2}{3g_m} = \frac{2000}{3}\ \Omega \approx 667\ \Omega, \qquad
\frac{1}{g_m^2 R_L} = \frac{1}{(10^{-3}\ \mathrm{A/V})^2(10^4\ \Omega)} = 100\ \Omega.
$$

Evaluating with unrounded intermediate values and $4kT = 1.66\times10^{-20}\ \mathrm{V\cdot C}$ (noting $(\mathrm{V\cdot C})\cdot\Omega = \mathrm{V^2/Hz}$):

$$
\frac{\overline{v_i^2}}{\Delta f} = (1.66\times10^{-20}\ \mathrm{V\cdot C})\left(\frac{2000}{3} + 100\right)\ \Omega
= (1.66\times10^{-20}\ \mathrm{V\cdot C})\left(\frac{2300}{3}\ \Omega\right)
\approx 1.27\times10^{-17}\ \mathrm{V^2/Hz}
\quad(\approx 3.57\ \mathrm{nV/\sqrt{Hz}} \approx 3.6\ \mathrm{nV/\sqrt{Hz}}).
$$

Channel thermal noise dominates at $1.11\times10^{-17}\ \mathrm{V^2/Hz}$ ($\approx 3.33\ \mathrm{nV/\sqrt{Hz}}$, 87% of the total). The load resistor contributes $1.66\times10^{-18}\ \mathrm{V^2/Hz}$ (13% of the total), increasing the mean-square input noise voltage by 15% over the channel noise alone because the voltage gain is only $g_m R_L = 10$.

### Step 3 — Equivalent input noise current

Open-circuit the input port. In the standard two-port noise representation (series $v_i$ at the input port, shunt $i_i$ across the gate–source terminals of the noiseless stage), an open input leaves $v_i$ open-circuited and forces all of $i_i$ into the stage's input impedance $Z_{\mathrm{in}}$, producing $v_{gs} = i_i Z_{\mathrm{in}}$ and short-circuit output current $i_o = g_m Z_{\mathrm{in}} i_i$ (current gain $A_i = g_m Z_{\mathrm{in}}$). Equating the output noise $|g_m Z_{\mathrm{in}}|^2 \overline{i_i^2}$ to the actual open-circuit output noise $\overline{i_d^2} + \overline{i_L^2}$ gives

$$
\frac{\overline{i_i^2}}{\Delta f} = \frac{\overline{i_d^2} + \overline{i_L^2}}{|g_m Z_{\mathrm{in}}|^2 \Delta f} = \frac{1}{|Z_{\mathrm{in}}|^2}\frac{\overline{v_i^2}}{\Delta f}.
$$

Because gate leakage and capacitive effects are neglected, $|Z_{\mathrm{in}}| \to \infty$ (infinite current gain) and no noise current enters or leaves the gate, so

$$
\frac{\overline{i_i^2}}{\Delta f} = 0.
$$

(Equivalently, if the gate is driven through an arbitrary noiseless source resistance $R_S$, no current flows through $R_S$ in the actual circuit, so the output noise remains $(\overline{i_d^2} + \overline{i_L^2})R_L^2$ independent of $R_S$. In the equivalent noise circuit, $v_{gs} = v_i + i_i R_S$ since $Z_{\mathrm{in}}\to\infty$; matching the output noise as $R_S\to\infty$ forces $\overline{i_i^2} = 0$.)

In a real MOS stage, gate leakage current adds shot noise $2qI_G\Delta f$, and at high frequencies the finite gate–source capacitance $C_{gs}$ lowers the input impedance to $Z_{\mathrm{in}} = 1/(j\omega C_{gs})$ (making the current gain finite, $A_i = g_m/(j\omega C_{gs})$), which refers the output noise currents to an equivalent input noise current $\overline{i_i^2}/\Delta f = \omega^2 C_{gs}^2 (\overline{v_i^2}/\Delta f)$ (along with $C_{gd}$ feedback and distributed induced gate noise). All of these effects are excluded under the stated assumptions.
