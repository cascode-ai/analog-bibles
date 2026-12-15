# Golden Solution - R317

## Reference answer

With ideal gate drive and the tail at differential ac ground, the output is the sole independent voltage node. The diode load gives $R_{out}\simeq1/g_{m3}$ when its diode conductance dominates. A fixed-bias current-source load gives $R_{out}=r_{O1}\parallel r_{O3}$. With the usual output-pole approximation, $H(s)=-A_0/(1+s/\omega_p)$, where $A_0=g_{m1}R_{out}$ and $\omega_p=1/(R_{out}C_T)$ for total output capacitance $C_T$.

For $A_0>1$, the falling unity crossing is $\omega_u=\omega_p\sqrt{A_0^2-1}$ and the lag relative to the dc gain is $\arctan(\omega_u/\omega_p)<90^\circ$. For $A_0\le1$ there is no positive-frequency falling crossing. In the usual device model $C_{GD1}$ is a small part of $C_T$, so its right-half-plane zero cannot supply the missing lag.

## Grading notes

- +2: Identify why the output is the sole pole node and use the phase at unity to exclude 135° under the usual device-capacitance assumption. An equivalent analysis using a consistent unwrapped inversion convention is accepted. A principal angle of +135° alone does not establish 135° of lag relative to the dc gain.
- +1: Give the single-pole argument but omit the unity crossing or the phase convention.
- 0: State that there are too few poles without quantifying the phase.
- -2 (asserted as fact): Claim two significant poles for these loads with ideal drive, or attribute failure to excessive phase lag from two poles.
