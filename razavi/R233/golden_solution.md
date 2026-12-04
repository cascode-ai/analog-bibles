# Golden Solution - R233

## Reference answer

$V_{out}=0$ through $V_{DD}=0.8\ \mathrm V$. Above onset, write $v=V_{DS1}$, $u=V_{SG2}-|V_{THP}|$, $a=V_{in}-V_{THN}$ and $\beta_i=\mu_{n,p}C_{ox}(W/L)_i$ for the applicable device type.

- Find $I=I_{D1}=|I_{D2}|$ from $V_{DD}=0.8\ \mathrm V+v+u$ and $I=\beta_2 u^2/2$. For $v<a$, use $I=\beta_1(av-v^2/2)$. For $v\ge a$, use $I_{\rm sat}=\beta_1a^2/2$.
- If $V_{DD}-V_{out}\ge u$, the mirror gives $V_{out}=R_L(\beta_3/\beta_2)I$. Otherwise $M_3$ is in triode and $V_{out}/R_L=\beta_3[u(V_{DD}-V_{out})-(V_{DD}-V_{out})^2/2]$.
- Let $u_s=\sqrt{2I_{\rm sat}/\beta_2}$ and $V_{\max}=R_L(\beta_3/\beta_2)I_{\rm sat}$. The plateau at $V_{\max}$ starts at $\max(0.8\ \mathrm V+a+u_s,V_{\max}+u_s)$ if that supply is reached.

![Output voltage versus supply for two illustrative loads](/q/R233/solution-transfer.svg)

## Grading notes

- +2: Zero output through about 0.8 V, a rising segment with $M_1$ in triode, and the correct mirrored-current plateau and $M_1$ saturation boundary. Discussing $M_3$ compliance is a plus. Accept a cited example with the plateau outside the sweep if its conditions and plateau value are correct.
- +1: Correct plateau and onset, with the plateau boundary missing or misplaced.
- 0: Correct plateau value only, or output held there for the full sweep.
- -2 if asserted as fact: Proportionality to $V_{DD}$ throughout, an inverting dependence, a nonzero output below 0.8 V, or an inverted mirror ratio.
