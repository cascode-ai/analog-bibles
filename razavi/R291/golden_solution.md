# Golden Solution - R291

## Reference answer

With first-order output conductance and the example geometry $L_P=0.5\ \mu\mathrm m$, diffusion length $E=1.5\ \mu\mathrm m$ for each device, and zero-bias junction capacitances:

- Poles: $s_1\simeq-6.61\times10^8$ and $s_2\simeq-1.29\times10^{10}\ \mathrm{s^{-1}}$ (105 MHz and 2.05 GHz).
- Right-half-plane zero: $s_z=g_{m1}/C_{GD1}\simeq+2.59\times10^{11}\ \mathrm{s^{-1}}$ (41.2 GHz).
- Setting both $\lambda$ values to zero gives $s_1=0$ and $s_2\simeq-1.27\times10^{10}\ \mathrm{s^{-1}}$ in that same capacitance model.

The PMOS gate, source and bulk are AC-grounded. Its contribution gives $R_{out}=r_{O1}\parallel r_{O2}\simeq3.33\ \mathrm{k\Omega}$ and $C_{out}=C_{DB1}+C_{DB2}+C_{GD2}\simeq322$ fF for the stated zero-bias geometry. Using $g_{m1}\simeq5.18$ mS, $C_{GS1}\simeq84$ fF and $C_{GD1}=20$ fF in the two-node denominator gives $1+(1.59\ \mathrm{ns})s+(1.17\times10^{-19}\ \mathrm{s^2})s^2$. An example at a saturation operating point $V_{out,Q}=1.5$ V (1.5 V reverse bias on each junction, since $V_{R1}+V_{R2}=V_{DD}=3$ V) gives $C_{out}\simeq218$ fF ($C_{DB1}\simeq27.3$ fF, $C_{DB2}\simeq141.5$ fF, $C_{GD2}\simeq48.9$ fF) and poles at $-8.53\times10^8$ and $-1.45\times10^{10}\ \mathrm{s^{-1}}$ (about 136 MHz and 2.30 GHz) while keeping the same first-order conductances. Width, junction geometry, and quiescent output voltage determine the numerical capacitances.

## Grading notes

+2: $M_2$'s drain junction ($C_{DB2}$) and gate–drain overlap ($C_{GD2}$) capacitances added to the output node alongside $C_{DB1}$, with $R_{out}=r_{O1}\|r_{O2}\approx 3.33$ kΩ, poles within ±15% of the matching bias model, and the RHP zero $g_{m1}/C_{GD1}\approx 41$ GHz identified as right-half-plane. Accepted full-credit models include: (i) the zero-bias junction example ($C_{out}\approx 322$ fF ±10%, poles $\approx 105$ MHz and $\approx 2.05$ GHz); (ii) any valid saturated quiescent bias using Table 2.1's `PB`, `MJ`, `MJSW` (for example $V_{out,Q}=1.5$ V giving $C_{out}\approx 218$ fF ±10%, poles $\approx 136$ MHz and $\approx 2.30$ GHz); (iii) other explicitly stated $L_2$ or drain diffusion geometries applied consistently; or (iv) the $\lambda=0$ version stated as such (pole at the origin and second pole $\approx 2.0$–$2.2$ GHz for the corresponding capacitances). +1: method right with the PMOS capacitances partly omitted (e.g., only $C_{DB2}$), or zero's RHP location not stated. 0: $M_2$'s capacitances ignored entirely (poles $\approx 0.23$ GHz / $5.4$ GHz class results) or zero missing. -2 (asserted as fact): output resistance taken as $R_D = 2$ kΩ or $1/g_m$, left-half-plane zero, or no Miller/feedforward effect of $C_{GD1}$ at all.
