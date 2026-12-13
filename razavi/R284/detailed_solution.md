# Detailed solution - R284

At low frequency with ideal bias and tail current sources, an unloaded output, and matched operating-point small-signal parameters for $M_1,M_2$, the supply-to-output gain is $A_{sup}=v_{out}/v_{dd}=1$. Use a saturation bias point and fixed PMOS source-to-body voltages during the supply perturbation.

### Supply perturbation and mirror bias

The $M_1$ drain connects directly to the supply. The ideal bias source fixes the current in diode-connected $M_3$, so its gate–drain node, also the $M_4$ gate, tracks the supply. With $v_{sg4}=0$, $M_4$ injects output current through its finite output conductance $g_4=1/r_{O4}$.

Ground both inputs for the supply test. Let the two NMOS output conductances be $g=1/r_O$ and their source-node coefficients be $a=g_m+g_{mb}+g$, with $g_{mb}$ the body transconductance for fixed bulks. Take $i_1,i_2$ from the respective drains toward common source P and $i_4=g_4(v_{dd}-v_{out})$ into the output from the PMOS. The ideal tail has zero incremental current.

<!-- diagram: diagram-01.cir -->

$$
 i_1=g v_{dd}-a v_P,\qquad i_2=g v_{out}-a v_P,\qquad
 i_1+i_2=0,\qquad i_2=i_4.
 $$

$$
v_P=\frac{g(v_{dd}+v_{out})}{2a},\qquad
i_2=\frac{g}{2}(v_{out}-v_{dd}),\qquad
(g_4+g/2)(v_{out}-v_{dd})=0.
$$

With $g_4+g/2>0$, the unique solution is $v_{out}=v_{dd}$. Both drains then move together and P moves to $g v_{dd}/a$, so each branch has zero incremental current. This concerns the increments. Equal DC branch currents of $I_{SS}/2$ require a separate symmetric bias condition.

### Output resistance, differential gain, and input-referred PSRR

For differential gain, AC-ground the supply. With $v_{1,2}=\pm v_d/2$ and the output shorted, tail KCL gives $v_P=0$. Only the $M_2$ half contributes at the output, so $|G_m|=g_m/2$. For output resistance, set both inputs to zero and apply an output test voltage. The same KCL gives $i_2=(g/2)v_{out}$ and $M_4$ contributes $g_4v_{out}$, giving the exact matched-model output conductance.

$$
R_{out}=\frac{1}{g_4+g/2}=(2r_O)\|r_{O4},\qquad
|A_{DM}|=\frac{g_m}{2}R_{out},\qquad
\mathrm{PSRR}=\frac{|A_{DM}|}{|A_{sup}|}=|A_{DM}|.
$$

Supply ripple appears at full amplitude at the output. The input-referred PSRR is the ratio |ADM|/|Asup|. A supply ripple of amplitude vdd corresponds to a differential input of amplitude vdd/PSRR.

With gm=1 mS and rO=rO4=100 kΩ, Rout=66.67 kΩ. The differential gain magnitude and linear PSRR are both 33.33, or 30.46 dB.

### Unequal operating-point parameters

For unequal NMOS operating points, let $g_j=1/r_{Oj}$ and $a_j=g_{mj}+g_{mbj}+g_j$. Eliminate P from $i_1=g_1v_{dd}-a_1v_P$, $i_2=g_2v_{out}-a_2v_P$, and $i_1+i_2=0$, then impose $i_2=i_4$. Equal dimensions alone need not give equal small-signal parameters, especially when the DC drain voltages differ.

$$
 A_{sup}=\frac{(a_1+a_2)g_4+a_2g_1}{(a_1+a_2)g_4+a_1g_2}.
 $$
