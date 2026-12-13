# Golden Solution - R284

## Reference answer

At low frequency with ideal bias and tail current sources, an unloaded output, and matched operating-point small-signal parameters for $M_1,M_2$, the supply-to-output gain is $A_{sup}=v_{out}/v_{dd}=1$. Use a saturation bias point and fixed PMOS source-to-body voltages during the supply perturbation.

The $M_1$ drain connects directly to the supply. The ideal bias source fixes the current in diode-connected $M_3$, so its gate–drain node, also the $M_4$ gate, tracks the supply. With $v_{sg4}=0$, $M_4$ injects output current through its finite output conductance $g_4=1/r_{O4}$.

Ground both inputs for the supply test. Let the two NMOS output conductances be $g=1/r_O$ and their source-node coefficients be $a=g_m+g_{mb}+g$, with $g_{mb}$ the body transconductance for fixed bulks. Take $i_1,i_2$ from the respective drains toward common source P and $i_4=g_4(v_{dd}-v_{out})$ into the output from the PMOS. The ideal tail has zero incremental current.

$$
 i_1=g v_{dd}-a v_P,\qquad i_2=g v_{out}-a v_P,\qquad
 i_1+i_2=0,\qquad i_2=i_4.
 $$

$$
v_P=\frac{g(v_{dd}+v_{out})}{2a},\qquad
i_2=\frac{g}{2}(v_{out}-v_{dd}),\qquad
(g_4+g/2)(v_{out}-v_{dd})=0.
$$

$$
R_{out}=\frac{1}{g_4+g/2}=(2r_O)\|r_{O4},\qquad
|A_{DM}|=\frac{g_m}{2}R_{out},\qquad
\mathrm{PSRR}=\frac{|A_{DM}|}{|A_{sup}|}=|A_{DM}|.
$$

Supply ripple appears at full amplitude at the output. The input-referred PSRR is the ratio |ADM|/|Asup|. A supply ripple of amplitude vdd corresponds to a differential input of amplitude vdd/PSRR.

## Grading notes

+2: obtain unit supply transfer under stated assumptions, explain it by current balance, and relate input-referred PSRR to differential gain. Accept equivalent results with clear assumptions. +1: correct supply result but no PSRR. 0: substantially correct equations with an algebra slip. −2: assert near-complete rejection of supply disturbances at the output in this model.
