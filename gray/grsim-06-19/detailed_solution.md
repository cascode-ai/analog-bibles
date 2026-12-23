# Detailed solution - grsim-06-19

First determine which supply rail each bias voltage in [Fig. 2] tracks. Next, exploit the exact left/right symmetry of the folded-cascode op amp in [Fig. 1] (with both inputs at ac ground and perfect matching) to express $v_o$ directly in terms of the current-mirror input node $v_m$, and propagate small perturbations $v_{dd}$ and $v_{ss}$ through the circuit. Finally, verify both the first-order results ($A^+ \approx +1$, $A^- \approx 0$) and the second-order residuals against an unloaded transistor-level ngspice simulation of both figures.

### Step 1 — Which rail each bias voltage follows

Because $I_{BIAS}$ is an ideal supply-independent current source, the current in the diode-connected stack $M_{101}$–$M_{102}$ is strictly constant (zero ac current for both $v_{dd}$ and $v_{ss}$).

- **$V_{BIAS1}$:** $V_{BIAS1}$ is the gate/drain of diode-connected $M_{102}$, sitting one fixed $V_{SG102}$ below $V_{DD}$. Thus
  $$v_{b1} = v_{dd} \quad (v_{ss} = 0), \qquad v_{b1} = 0 \quad (v_{dd} = 0) .$$
  Consequently, the op-amp tail source $M_5$ maintains $v_{sg5} = 0$ for both supplies and couples to $v_{dd}$ only through its finite output resistance $r_{o5}$.
- **$V_{BIAS2}$ and $V_{BIAS3}$:** The cascoded p-channel branches $M_{103}$–$M_{104}$ and $M_{109}$–$M_{108}$ mirror $I_{BIAS}$ with very high cascode output resistances $R_{cas,104} \approx g_{m104}r_{o104}r_{o103}$ and $R_{cas,108} \approx g_{m108}r_{o108}r_{o109}$. Their output currents are therefore constant to within $O((v_{dd}-v_{ss})/R_{cas})$. Because $V_{BIAS2}$ ($V_{GS105}$ plus the triode drop $V_{DS106}$ of $M_{106}$) and $V_{BIAS3}$ ($V_{GS107}$) are developed across low-impedance NMOS loads referenced to $-V_{SS}$, both voltages track $v_{ss}$ closely and are nearly independent of $v_{dd}$:
  $$\frac{v_{b3}}{v_{ss}} \approx 1 - \frac{1}{g_{m107}R_{cas,108}}, \qquad \frac{v_{b3}}{v_{dd}} \approx \frac{1}{g_{m107}R_{cas,108}} ,$$
  with an analogous $O(1/(g_m r_o)^2)$ error for $V_{BIAS2}$.

### Step 2 — Half-circuit symmetry and negative-supply gain ($A^-$)

With both op-amp inputs at small-signal ground ($v_{inp} = v_{inm} = 0$) and perfect matching ($M_1 = M_2$, $M_{11} = M_{12}$, $M_{1A} = M_{2A}$, $M_3 = M_4$, $M_{3A} = M_{4A}$), any perturbation on $V_{DD}$ or $-V_{SS}$ is purely symmetric between the left and right halves. Testing the symmetric voltage assignment $v_{f2} = v_{f1}$, $v_{d4} = v_{g3}$, and $v_o = v_m$ (where $m$ is the mirror input node, drain/gate of $M_{3A}$), every matched transistor pair sees identical terminal small-signal voltages (including bulk terminals if body effect is present) and therefore carries identical currents, satisfying KCL at every node.

The same identity follows from KCL at the output node. Let $R_{up} \approx g_{m4A}r_{o4A}r_{o4}$ be the resistance looking up into the cascode mirror output and $R_{down} \approx g_{m2A}r_{o2A}(r_{o2}\parallel r_{o12})$ be the resistance looking down into $M_{2A}$. Writing the symmetric common-mode drain currents into the two cascode branches as $i_{d1A} = i_{cm} + (v_m - v_{ss})/R_{down}$ and $i_{d2A} = i_{cm} + (v_o - v_{ss})/R_{down}$, and noting that the cascode mirror copies $i_{d1A}$ identically when $v_o = v_m$ with output resistance $R_{up}$:

$$
\left(i_{cm} + \frac{v_m - v_{ss}}{R_{down}}\right) + \frac{v_m - v_o}{R_{up}} = i_{cm} + \frac{v_o - v_{ss}}{R_{down}}
\;\Longrightarrow\; (v_m - v_o)\!\left(\frac{1}{R_{down}} + \frac{1}{R_{up}}\right) = 0
\;\Longrightarrow\; v_o = v_m .
$$

Since $v_m$ sits below $V_{DD}$ across the diode-connected stack $M_3$–$M_{3A}$ of small-signal resistance $R_{\mathrm{mirror,in}} = (g_{m3}+g_{ds3})^{-1} + (g_{m3A}+g_{ds3A})^{-1} \approx 1/g_{m3} + 1/g_{m3A}$ ($= 2/g_{m3}$ when $M_3, M_{3A}$ are matched), the output voltage for either supply is simply

$$
v_o = v_m = v_{dd} - i_{d1A}\, R_{\mathrm{mirror,in}} ,
$$

where $i_{d1A}$ is the small-signal drain current flowing down from node $m$ into $M_{1A}$.

Now apply $v_{ss}$ with $v_{dd} = 0$:

1. **Folding nodes:** Because the sources and gates of $M_{11}$, $M_{12}$ and the gates of $M_{1A}$, $M_{2A}$ all move together by $v_{ss}$, the folding nodes track $v_{ss}$. However, since $v_m \approx 0$, $M_{1A}$ experiences $v_{ds1A} \approx -v_{ss}$, which would reduce $i_{d1A}$ by $v_{ss}/r_{o1A}$ unless its source drops slightly below $v_{ss}$:
   $$v_{f1} - v_{ss} \approx -\frac{v_{ss}}{g_{m1A}r_{o1A}} .$$
2. **Input pair and tail source $M_5$:** The common-source node (`cs`) is **not** held at ac ground — it is biased by the high-impedance tail source $M_5$ ($r_{o5}$). When both folding nodes rise together by $v_{ss}$, the common-mode drain modulation $v_{ss}/r_{o1}$ in $M_1$, $M_2$ forces node `cs` to float up by $v_{cs} \approx v_{ss}/(g_{m1}r_{o1})$ so that $g_{m1}v_{cs}$ cancels $v_{ss}/r_{o1}$. Only the resulting tail-current change through $r_{o5}$ alters $I_{SD1}$ and $I_{SD2}$:
   $$\Delta i_{sd1} = \Delta i_{sd2} = -\frac{v_{cs}}{2r_{o5}} \approx -\frac{v_{ss}}{2g_{m1}r_{o1}r_{o5}} .$$
3. **Bottom current sinks $M_{11}$, $M_{12}$:** Two $O(1/(g_m r_o)^2)$ effects reduce $I_{D11}$:
   - the folding-node lag $v_{f1} - v_{ss}$ across $r_{o11}$, giving $\Delta i_{d11,\mathrm{ro}} \approx -v_{ss}/(g_{m1A}r_{o1A}r_{o11})$;
   - the finite cascode resistance $R_{cas,108}$ of $M_{109}/M_{108}$, which lowers the current into $M_{107}$ by $v_{ss}/R_{cas,108}$ and hence lowers $I_{D11}$ by $\Delta i_{d11,\mathrm{bias}} \approx -K\,v_{ss}/(g_{m108}r_{o108}r_{o109})$, where $K = (W/L)_{11}/(W/L)_{107}$ (the analogous $V_{BIAS2}$ lag enters only at $O(1/(g_m r_o)^3)$ because $M_{1A}$ buffers it to $f_1$ across $r_{o11}$).

Combining $i_{d1A} = \Delta i_{d11} - \Delta i_{sd1}$ in $v_o = v_m = -i_{d1A}R_{\mathrm{mirror,in}}$ (with $R_{\mathrm{mirror,in}} \approx 2/g_{m3}$) yields

$$
A^- = \frac{v_o}{v_{ss}} \approx \frac{2}{g_{m3}}\left(\frac{K}{g_{m108}r_{o108}r_{o109}} + \frac{1}{g_{m1A}r_{o1A}r_{o11}} - \frac{1}{2g_{m1}r_{o1}r_{o5}}\right) \sim O\!\left(\frac{1}{(g_m r_o)^2}\right) \approx 0 .
$$

(If the bias circuit is replaced by ideal rail-following voltage sources, the first term vanishes and $A^-$ remains $O(1/(g_m r_o)^2)$, changing sign when the tail term exceeds the $M_{11}$ term.)

### Step 3 — Positive-supply gain ($A^+$) and PSRR

Now apply $v_{dd}$ with $v_{ss} = 0$:

- **Tail coupling:** With $v_{b1} = v_{dd}$ ($v_{sg5} = 0$) and node `cs` held near ac ground by the $1/(2g_{m1})$ impedance of $M_1$, $M_2$, the tail current rises by $\Delta i_{sd5} \approx v_{dd}/r_{o5}$ and splits equally between $M_1$ and $M_2$: $\Delta i_{sd1} = \Delta i_{sd2} \approx +v_{dd}/(2r_{o5})$.
- **Folding nodes and mirror tracking:** Because $v_{b2}, v_{b3} \sim O(1/(g_m r_o)^2)\,v_{dd} \approx 0$, $M_{11}$ and $M_{12}$ keep nearly constant currents. At each folding node, $I_{D1A} = I_{D11} - I_{SD1}$, so both cascode currents drop by
  $$i_{d1A} = i_{d2A} \approx -\frac{v_{dd}}{2r_{o5}} .$$
  (The drain-modulation term $+v_m/R_{down}$ is smaller by $\sim 2r_{o5}/R_{down} \sim 1/(g_m r_o)$.)
- **Output voltage:** As proved in Step 2, the common-mode current $i_{d1A} = i_{d2A}$ cancels out of the differential output KCL (so it is not multiplied by $R_o$), while forcing $v_o = v_m$. Because $i_{d1A} < 0$ slightly reduces the $V_{SG}$ drops across $M_3$ and $M_{3A}$, $v_m$ — and hence $v_o$ — rises slightly *above* $v_{dd}$:

$$
A^+ = \frac{v_o}{v_{dd}} = \frac{v_m}{v_{dd}} \approx 1 + \frac{1}{2r_{o5}}\left(\frac{1}{g_{m3}} + \frac{1}{g_{m3A}}\right) = 1 + \frac{1}{g_{m3}r_{o5}} \approx +1 .
$$

The differential open-loop gain is $A_{dm} \approx g_{m1}R_o$ with $R_o = R_{up} \parallel R_{down}$. Therefore:

$$
PSRR^+ = \frac{A_{dm}}{A^+} \approx A_{dm} , \qquad PSRR^- = \frac{A_{dm}}{|A^-|} \gg A_{dm} .
$$

### Step 4 — SPICE model and operating-point verification

Choose $\pm 2.5\text{ V}$ supplies and a Level-1 MOSFET model with $k_n' = 194\ \mu\mathrm{A/V^2}$, $k_p' = 64.7\ \mu\mathrm{A/V^2}$, $V_{tn} = 0.6\text{ V}$, $V_{tp} = -0.8\text{ V}$, $L = 0.82\ \mu\mathrm{m}$, $\lambda_n = 0.024\ \mathrm{V^{-1}}$, $\lambda_p = 0.049\ \mathrm{V^{-1}}$, and $I_{BIAS} = 100\ \mu\mathrm{A}$. Widths are chosen for $|V_{ov}| \approx 0.2\text{ V}$ at $|I_{D5}| = I_{D11} = I_{D12} = 200\ \mu\mathrm{A}$ ($K = 2$) and $100\ \mu\mathrm{A}$ elsewhere. For $M_{106}$ in triode with $V_{DS106} = 0.30\text{ V}$ and $V_{GS106} - V_{tn} = V_{DS106} + V_{ov105} = 0.50\text{ V}$,

$$
\left(\frac{W}{L}\right)_{106} = \frac{I_{BIAS}}{k_n'\left[(V_{GS106}-V_{tn})V_{DS106} - \tfrac{1}{2}V_{DS106}^2\right]} \approx \frac{100}{194\times 0.105} \approx 4.91 \;\Rightarrow\; W_{106} = 4.03\ \mu\mathrm{m} .
$$

This places the folding nodes $\approx 0.31\text{ V}$ above $-V_{SS}$, giving $M_{11}$, $M_{12}$ a $0.11\text{ V}$ saturation margin above $V_{DSAT} \approx 0.20\text{ V}$.

```spice
* grsim-06-19 folded cascode op amp and bias circuit
.model nm nmos level=1 kp=194u  vto=0.6  lambda=0.024
.model pm pmos level=1 kp=64.7u vto=-0.8 lambda=0.049
VDD vdd 0 dc 2.5  ac 1
VSS vss 0 dc -2.5 ac 0
IB   n101 vss 100u
M102 b1   b1   vdd  vdd pm w=63.4u  l=0.82u
M101 n101 n101 b1   vdd pm w=63.4u  l=0.82u
M103 n103 b1   vdd  vdd pm w=63.4u  l=0.82u
M104 b2   n101 n103 vdd pm w=63.4u  l=0.82u
M105 b2   b2   n106 vss nm w=21.2u  l=0.82u
M106 n106 b2   vss  vss nm w=4.03u  l=0.82u
M109 n109 b1   vdd  vdd pm w=63.4u  l=0.82u
M108 b3   n101 n109 vdd pm w=63.4u  l=0.82u
M107 b3   b3   vss  vss nm w=21.2u  l=0.82u
M5  cs  b1  vdd vdd pm w=126.8u l=0.82u
M1  f1  inp cs  vdd pm w=63.4u  l=0.82u
M2  f2  inm cs  vdd pm w=63.4u  l=0.82u
M11 f1  b3  vss vss nm w=42.3u  l=0.82u
M12 f2  b3  vss vss nm w=42.3u  l=0.82u
M1A m   b2  f1  vss nm w=21.2u  l=0.82u
M2A out b2  f2  vss nm w=21.2u  l=0.82u
M3  g3  g3  vdd vdd pm w=63.4u  l=0.82u
M3A m   m   g3  vdd pm w=63.4u  l=0.82u
M4  d4  g3  vdd vdd pm w=63.4u  l=0.82u
M4A out m   d4  vdd pm w=63.4u  l=0.82u
Vp  inp 0 dc 0.51483
Lf  out inm 100G
Cf  inm cm 1
Vcm cm 0 0.51483
.ac lin 1 1 1
.end
```

The $100\text{ GH}$ / $1\text{ F}$ feedback network closes the loop at dc (zero dc voltage drop across $L_f$) while presenting $|j\omega L_f| \approx 628\ \mathrm{G\Omega} \gg R_o \approx 25\ \mathrm{M\Omega}$ at $1\text{ Hz}$ so that $M_2$'s gate is at ac ground and the high-impedance output node is completely unloaded. (By contrast, a $1\ \mathrm{G\Omega}$ feedback resistor would shunt $R_o \approx 25\ \mathrm{M\Omega}$ and load the output by $\approx 2.5\%$.) A `.op` check confirms that $M_{106}$ is the only transistor in triode ($V_{DS106} = 0.300\text{ V} < V_{DSAT106} = 0.497\text{ V}$) and all 19 other transistors are cleanly in saturation ($|V_{DS}| - |V_{DSAT}| \ge 0.109\text{ V}$).

### Step 5 — Comparison of hand calculations and SPICE simulations

Setting the dc input level to $0.51483\text{ V}$ aligns $V_o = V_m = 0.51483\text{ V}$ so that the two halves share identical dc bias conditions as assumed in the hand analysis (under perfect matching, removing $L_f$/$C_f$ and tying both inputs open-loop to the same dc voltage automatically yields $V_o = V_m$ and identical ac gains). A second run with `Vp = Vcm = 0` biases the output at $0\text{ V}$ to show the effect of systematic drain-voltage asymmetry.

Using nominal textbook parameters ($g_m = 2I_D/|V_{ov}| = 1.0\text{ mS}$ for $100\ \mu\mathrm{A}$ devices, $r_{on} = 417\ \mathrm{k\Omega}$ / $208\ \mathrm{k\Omega}$, $r_{op} = 204\ \mathrm{k\Omega}$ / $102\ \mathrm{k\Omega}$), the hand formulas give $R_{down} = 43.0\ \mathrm{M\Omega}$, $R_{up} = 41.6\ \mathrm{M\Omega}$, $R_o = 21.1\ \mathrm{M\Omega}$, $A_{dm} \approx g_{m1}R_o = 2.11\times 10^4$, $A^+ \approx 1 + 1/(g_{m3}r_{o5}) = +1.010$, and $A^- \approx +7.1\times 10^{-5}$. Substituting the actual Level-1 `.op` small-signal parameters (where $g_{ds} = \lambda I_D/(1+\lambda |V_{DS}|)$ and $g_m \propto \sqrt{1+\lambda |V_{DS}|}$ raise $R_o$ to $25.3\ \mathrm{M\Omega}$ and $g_{m1}$ to $1.09\text{ mS}$) brings every hand formula into $<1\%$ agreement with ngspice:

| Quantity | Hand (nominal $|V_{ov}|=0.2\text{ V}$) | Hand (using `.op` $g_m, r_o$) | ngspice, $v_o = v_m$ | ngspice, $v_o = 0$ |
|---|---|---|---|---|
| $A_{dm}$ | $2.11\times 10^4$ | $2.75\times 10^4$ | $2.76\times 10^4$ | $2.82\times 10^4$ |
| $A^+ = v_o/v_{dd}$ | $+1.010$ | $+1.009$ | $+1.009$ | $+0.969$ |
| $A^- = v_o/v_{ss}$ | $+7.1\times 10^{-5}$ | $+5.7\times 10^{-5}$ | $+5.6\times 10^{-5}$ | $+0.025$ |

At matched dc bias ($v_o = v_m$), ngspice confirms both the first-order behavior and the second-order formulas: the output follows $V_{DD}$ slightly above unity ($A^+ = +1.009$, giving $PSRR^+ = 2.73\times 10^4 \approx 89\text{ dB}$, virtually equal to $A_{dm}$) and rejects $-V_{SS}$ to $A^- = +5.6\times 10^{-5}$ ($PSRR^- = 4.9\times 10^8 \approx 174\text{ dB}$). Replacing the bias circuit with ideal rail-following voltage sources leaves $A^+$ virtually unchanged ($+1.009$) while changing $A^-$ to $-1.5\times 10^{-5}$, directly matching the Step 2 formula (removing the $K/(g_{m108}r_{o108}r_{o109})$ bias-branch term leaves $-1.5\times 10^{-5}$).

When the output is forced to $0\text{ V}$ (differing from $V_m = 0.520\text{ V}$ by $0.52\text{ V}$), the drain-source voltages of $M_{2A}$ and $M_{4A}$ no longer equal those of $M_{1A}$ and $M_{3A}$. Their Level-1 $g_m$ and $r_o$ values diverge by $\sim 1\%$; multiplied by the large output resistance $R_o \approx 26\ \mathrm{M\Omega}$, this systematic asymmetry raises $A^-$ to $+0.025$ ($PSRR^- \approx 121\text{ dB}$) and pulls $A^+$ to $+0.969$, while preserving $A^+ \approx +1$ and $|A^-| \ll 1$.
