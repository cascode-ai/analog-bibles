# Detailed solution - G313

With a resistor $R_Z$ in series with $C_c$, the zero of a Miller-compensated two-stage amplifier is at $z = 1/[C_c(1/g_{m6}-R_Z)]$, which moves to infinity when $R_Z=1/g_{m6}$. $M_9$ supplies $R_Z$ as a triode device. The bias circuit of [Fig. 2] is a replica network that sets the gate overdrive of $M_9$ equal to that of $M_6$, so the required $W/L$ follows directly from matching the triode conductance of $M_9$ to $g_{m6}$.

### Step 1 — Condition for a zero at infinity

Let $v_1$ be the small-signal voltage at the gate of $M_6$ (first-stage output) and $v_o$ be the op-amp output voltage. Neglecting parasitic device capacitances (such as $C_{gd6}$ and those of $M_9$), a transmission zero occurs when $v_o = 0$ for a nonzero $v_1$. With $v_o = 0$, no current flows into the output conductance or load capacitance, so KCL at the output node equates the drain current $g_{m6}v_1$ of $M_6$ to the feedforward current through the series $R_Z$–$C_c$ branch:
$$
g_{m6}v_1=\frac{v_1}{R_Z+1/(sC_c)}\quad\Rightarrow\quad z=\frac{1}{C_c\,(1/g_{m6}-R_Z)} .
$$
Thus $R_Z=1/g_{m6}$ moves the right-half-plane zero to infinity.

### Step 2 — DC bias and $g_{m6}$

All transistors in [Fig. 1] have drawn length $L_{\text{drwn}}=1\ \mu\mathrm{m}$. For devices operating in the active (saturation) region,
$$
L_{\text{eff},\text{sat}} = L_{\text{drwn}} - 2L_d - X_d = 1 - 2(0.09) - 0.1 = 0.72\ \mu\mathrm{m},
$$
so $M_6$ ($100/1$) has $(W/L_{\text{eff}})_6 = 100/0.72 = 138.89 \approx 138.9$.

Neglecting channel-length modulation (square-law model), $M_7$ ($150/1$) and $M_5$ ($150/1$) mirror the $200\ \mu\mathrm{A}$ reference in diode-connected $M_8$ ($150/1$), giving $I_{D7} = I_{D5} = 200\ \mu\mathrm{A}$. Since zero dc current flows through $C_c$ (and with zero dc load current), $I_{D6} = I_{D7} = 200\ \mu\mathrm{A}$. Consistently, at balanced input $I_{D3} = I_{D4} = I_{D5}/2 = 100\ \mu\mathrm{A}$, and because $(W/L)_6 / (W/L)_4 = (100/1)/(50/1) = 2 = I_{D6}/I_{D4}$, we have $V_{GS6} = V_{GS4} = V_{GS3}$ (zero systematic offset), with $M_4$ and $M_6$ both saturated.

Using the square-law saturation relation $I_D=\frac{k'_n}{2}\left(\frac{W}{L_{\text{eff}}}\right)V_{ov}^2$ with unrounded $(W/L_{\text{eff}})_6 = 100/0.72$:
$$
V_{ov6}=\sqrt{\frac{2I_{D6}}{k'_n(W/L_{\text{eff}})_6}}=\sqrt{\frac{2(200\ \mu\mathrm{A})}{(194\ \mu\mathrm{A/V^2})(100/0.72)}}=0.1218\ \mathrm{V}\approx 0.122\ \mathrm{V},
$$
$$
g_{m6}=k'_n\left(\frac{W}{L_{\text{eff}}}\right)_6V_{ov6}=\frac{2I_{D6}}{V_{ov6}}=3.283\ \mathrm{mA/V}\approx 3.28\ \mathrm{mA/V},\qquad \frac{1}{g_{m6}}=304.6\ \Omega\approx 305\ \Omega .
$$
Since $M_6$'s source and body are both tied to $-1.5\ \mathrm{V}$, $V_{SB6}=0$, $V_{t6}=V_{tn}=0.6\ \mathrm{V}$, and $V_{GS6}=0.6+0.1218=0.722\ \mathrm{V}$.

### Step 3 — Gate drive of $M_9$ from the replica bias

In [Fig. 2] with the updated values ($\pm 1.5\ \mathrm{V}$, $I_s = 200\ \mu\mathrm{A}$, $L = 1\ \mu\mathrm{m}$, $W_8 = W_{10} = 150\ \mu\mathrm{m}$, $W_{11} = W_{12} = 100\ \mu\mathrm{m}$):

- $M_{10}$ ($150/1$) matches $M_8$ ($150/1$) and mirrors $I_s=200\ \mu\mathrm{A}$ into diode-connected $M_{11}$ and $M_{12}$, provided $M_{10}$ stays saturated. Checking headroom: $(W/L_{\text{eff}})_{10}=150/0.72=208.3$, so $|V_{ov10}|=\sqrt{2(200\ \mu\mathrm{A}) / [(64.7\ \mu\mathrm{A/V^2})(208.3)]}=0.172\ \mathrm{V}$; across the $3.0\ \mathrm{V}$ total supply, $V_{SD10} = 3.0\ \mathrm{V} - V_{GS12} - V_{GS11} = 3.0 - 0.722 - (V_{t11} + 0.122) = 2.16\ \mathrm{V} - V_{t11} \gg |V_{ov10}|$, confirming that $M_{10}$ is well in saturation (and diode-connected $M_{11}, M_{12}$ are saturated since $V_{DS}=V_{GS}>V_{GS}-V_t$).
- $M_{12}$ ($100/1$, $V_{SB12}=0$) carries $200\ \mu\mathrm{A}$ and has the same size, current, and $V_{SB}$ as $M_6$, so $V_{GS12}=V_{GS6}=0.722\ \mathrm{V}$. The source of $M_{11}$ therefore sits at $V_{S11} = -1.5\ \mathrm{V} + V_{GS6}$, which equals the gate voltage $V_{G6}$ of $M_6$.
- In [Fig. 1], $M_9$ has its source tied to the gate of $M_6$ (first-stage output) and its gate driven by the gate of $M_{11}$.

Hence $M_9$ and $M_{11}$ share the same gate voltage and the same dc source voltage, giving $V_{GS9}=V_{GS11}$. Because all NMOS bodies are tied to $-1.5\ \mathrm{V}$, they also have the same source–body voltage ($V_{SB9}=V_{SB11}=V_{GS6}$) and thus the same threshold voltage ($V_{t9}=V_{t11}$), so the body effect cancels completely. Furthermore, for saturated $M_{11}$ ($100/1$ at $200\ \mu\mathrm{A}$), its overdrive voltage $V_{ov11}=\sqrt{2I_{D11}/[k'_n(W/L_{\text{eff}})_{11}]}$ does not depend on $V_{t11}$ and equals $V_{ov6}$:
$$
V_{GS9}-V_{t9}=V_{GS11}-V_{t11}=V_{ov11}=V_{ov6}=0.1218\ \mathrm{V}\approx 0.122\ \mathrm{V} .
$$

### Step 4 — Triode resistance of $M_9$

Because no dc current flows through $C_c$, $I_{D9}=0$ and $V_{DS9}=0$, placing $M_9$ deep in the triode region. From the square-law triode equation
$$
I_{D9}=k'_n\left(\frac{W}{L_{\text{eff}}}\right)_9\left[(V_{GS9}-V_{t9})V_{DS9}-\frac{1}{2}V_{DS9}^2\right],
$$
evaluating the partial derivatives at $V_{DS9}=0$ gives $g_{m9}=\partial I_{D9}/\partial V_{GS9}\big|_{V_{DS9}=0}=0$ and $g_{mb9}=\partial I_{D9}/\partial V_{BS9}\big|_{V_{DS9}=0}=0$. Even though $M_9$'s source moves with $v_1$ while its gate and body are at ac ground, $M_9$ acts purely as a two-terminal small-signal resistor whose resistance is the inverse of its drain–source conductance:
$$
g_{ds9}=\frac{\partial I_{D9}}{\partial V_{DS9}}\Big|_{V_{DS9}=0}=k'_n\left(\frac{W}{L_{\text{eff}}}\right)_9(V_{GS9}-V_{t9}),
\qquad
R_Z=\frac{1}{g_{ds9}}=\frac{1}{k'_n(W/L_{\text{eff}})_9\,V_{ov6}} .
$$
Setting $R_Z=1/g_{m6}=1/[k'_n(W/L_{\text{eff}})_6V_{ov6}]$, the common factors $k'_n$ and $V_{ov6}$ cancel:
$$
\left(\frac{W}{L_{\text{eff}}}\right)_9=\left(\frac{W}{L_{\text{eff}}}\right)_6=\frac{100}{0.72}=138.89\approx 138.9\ (\approx 139) .
$$
This tracking holds across bias-current and process variations because $V_{ov6}$ and $k'_n$ appear identically in $R_Z$ and $1/g_{m6}$.

### Step 5 — Drawn size

In the triode region with $V_{DS9}\approx 0$, there is no drain pinch-off depletion region, so the given effective length is
$$
L_{\text{eff},9}=L_{\text{drwn}}-2L_d=1-2(0.09)=0.82\ \mu\mathrm{m} .
$$
Using the exact unrounded effective aspect ratio with $L_{9,\text{drwn}}=1\ \mu\mathrm{m}$,
$$
W_9=\left(\frac{W}{L_{\text{eff}}}\right)_9 L_{\text{eff},9}=W_6\frac{L_{\text{eff},9}}{L_{\text{eff},6}}=100\ \mu\mathrm{m}\times\frac{0.82}{0.72}=113.9\ \mu\mathrm{m}\approx 114\ \mu\mathrm{m},
\qquad
\left(\frac{W}{L}\right)_{9,\text{drawn}}=\frac{113.9}{1}\approx\frac{114}{1},
$$
which gives $R_Z = 304.6\ \Omega \approx 305\ \Omega$ (or $304.3\ \Omega$ if $W_9$ is rounded to $114\ \mu\mathrm{m}$). Note that if $X_d$ were mistakenly subtracted for $M_9$ as well, its $L_{\text{eff}}$ would be $0.72\ \mu\mathrm{m}$ and $W_9$ would be $100\ \mu\mathrm{m}$ (an exact copy of $M_6$), which would yield $R_Z \approx 347\ \Omega$ under the actual $L_{\text{eff},9}=0.82\ \mu\mathrm{m}$.
