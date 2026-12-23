# Detailed solution - G184

Find $g_m$ and $C_{gs}$ from the bias current and geometry, replace the bridging capacitance $C_{gd}$ by its Miller equivalents at the gate and drain, and verify that the input pole formed by $R_S$ with the total gate capacitance dominates the −3-dB frequency. With $\lambda = 0$ ($r_o \to \infty$) and $C_{db} = 0$, the output node has only $R_L$ and the drain side of $C_{gd}$.

### Step 1 — Transconductance and low-frequency gain

The effective channel length is $L_{\text{eff}} = L_{\text{drwn}} - 2L_d - X_d = 2\ \mu\mathrm{m} - 2(0.2\ \mu\mathrm{m}) - 0 = 1.6\ \mu$m, so $W/L_{\text{eff}} = 100/1.6 = 62.5$. In saturation, writing $V_{ov} = V_{GS} - V_t$ in the square-law model $I_D = \tfrac{k_n'}{2}\tfrac{W}{L_{\text{eff}}}V_{ov}^2$, the small-signal transconductance is

$$
g_m = \sqrt{2k_n'\frac{W}{L_{\text{eff}}}I_D} = \sqrt{2(60\ \mu\mathrm{A/V^2})(62.5)(0.5\ \mathrm{mA})} = \sqrt{3.75}\ \mathrm{mA/V} \approx 1.936\ \mathrm{mA/V}\ (\approx 1.94\ \mathrm{mA/V}).
$$

At low frequency, the capacitors are open circuits, no current flows into the MOSFET gate ($r_\pi \to \infty$), so $v_{gs} = v_i$, and with $\lambda = 0$ the low-frequency small-signal voltage gain is

$$
A_{v0} = \left.\frac{v_o}{v_i}\right|_{\omega=0} = -g_mR_L = -(1.936\ \mathrm{mA/V})(5\ \mathrm{k\Omega}) \approx -9.682\ (\approx -9.68).
$$

### Step 2 — Gate-source capacitance

From the given saturation-region expression,

$$
C_{gs} = \tfrac{2}{3}WL_{\text{eff}}C_{ox} = \tfrac{2}{3}(100\ \mu\mathrm{m})(1.6\ \mu\mathrm{m})(0.7\ \mathrm{fF/\mu m^2}) \approx 74.67\ \mathrm{fF}\ (\approx 74.7\ \mathrm{fF}).
$$

### Step 3 — Miller capacitance and input pole

$C_{gd}$ bridges the gate and drain, across which the low-frequency voltage gain is $v_o/v_{gs} = -g_mR_L \approx -9.682$. The Miller approximation replaces $C_{gd}$ by an equivalent gate-to-ground capacitance

$$
C_M = C_{gd}(1 + g_mR_L) = (14\ \mathrm{fF})(1 + 9.682) \approx 149.55\ \mathrm{fF}\ (\approx 150\ \mathrm{fF}),
$$

giving a total input capacitance at the gate node of

$$
C_t = C_{gs} + C_M \approx 74.67\ \mathrm{fF} + 149.55\ \mathrm{fF} = 224.22\ \mathrm{fF}\ (\approx 224\ \mathrm{fF}).
$$

The only resistance seen at the gate is $R_S$ (a MOSFET has no $r_\pi$, and no gate resistance is specified), so the input pole gives

$$
\omega_{-3\text{dB}} = \frac{1}{R_SC_t} = \frac{1}{(10\ \mathrm{k\Omega})(224.22\ \mathrm{fF})} \approx 4.460\times10^8\ \mathrm{rad/s},\qquad
f_{-3\text{dB}} = \frac{\omega_{-3\text{dB}}}{2\pi} \approx 70.98\ \mathrm{MHz}\ (\approx 71.0\ \mathrm{MHz}).
$$

At the drain node, the output-side Miller capacitance is $C_{M,\text{out}} = C_{gd}\bigl[1 + 1/(g_mR_L)\bigr] \approx 15.45$ fF, which with $R_L = 5\ \mathrm{k\Omega}$ places an output pole at $f_{p,\text{out}} = 1/(2\pi R_LC_{M,\text{out}}) \approx 2.06$ GHz ($\approx 29\,f_{-3\text{dB}}$). Because this pole lies far above $71.0$ MHz, the input pole dominates the −3-dB frequency.

### Step 4 — Check against the exact transfer function

Applying KCL at the gate and drain nodes without the Miller approximation yields the exact two-pole, one-zero transfer function

$$
\frac{v_o(s)}{v_i(s)} = \frac{-g_mR_L(1 - sC_{gd}/g_m)}{1 + s\bigl[R_SC_{gs} + R_SC_{gd}(1 + g_mR_L) + R_LC_{gd}\bigr] + s^2R_SR_LC_{gs}C_{gd}}.
$$

The Miller approximation drops the $R_LC_{gd}$ term in the $s$-coefficient (equivalently, the current through $C_{gd}$ into $R_L$). Retaining it gives the open-circuit time-constant (dominant-pole) estimate

$$
\omega_{p1,\text{OCT}} = \frac{1}{R_S\bigl[C_{gs} + C_{gd}(1 + g_mR_L + R_L/R_S)\bigr]} \approx 4.325\times10^8\ \mathrm{rad/s}\quad (68.8\ \mathrm{MHz}).
$$

The exact transfer function has poles at $f_{p1} \approx 69.52$ MHz and $f_{p2} \approx 6.97$ GHz and a right-half-plane zero at $f_z = g_m/(2\pi C_{gd}) \approx 22.0$ GHz, placing its exact −3-dB frequency at $69.51$ MHz ($\approx 69.5$ MHz). Thus the Miller estimate of $71.0$ MHz overestimates the exact −3-dB frequency by about $2.1\%$ and exceeds the open-circuit time-constant estimate by about $3.1\%$.
