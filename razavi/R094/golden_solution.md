# Golden Solution - R094

## Reference answer

Use $\lambda_n=0.1\,\mathrm{V^{-1}}$ and $\lambda_p=0.2\,\mathrm{V^{-1}}$ from Table 2.1 and $V_{DD}=3\,\mathrm V$.

Let $v=V_{out}$, $d=3-v$, $a=V_b-0.7\,\mathrm V$ and $u=2.2\,\mathrm V-V_{in}$. KCL gives $I_{D1}(a,v)=d/R_D+|I_{D2}(u,d)|$. If $a\le0$, $V_{out}=3$ V throughout. For $a>0$, the curve decreases until $M_2$ cuts off at $2.2$ V, then is flat.

- With both devices on, test $d=u$ for the $M_2$ region boundary and $v=a$ for the $M_1$ boundary. Only mark boundaries actually crossed. The slope is $-g_{m2}/(1/R_D+g_{ds1}+g_{ds2})$.
- On the plateau, the resistor alone supplies $M_1$. If $M_1$ is saturated, $v=(3\,\mathrm V-R_DI_1)/(1+\lambda_nR_DI_1)$, where $I_1=\beta_1a^2/2$. If this falls below $a$, solve $I_{D1}(a,v)=(3-v)/R_D$ using the triode law.

For overdrive $u>0$ and drain-voltage magnitude $d$, use $\beta(ud-d^2/2)(1+\lambda d)$ in triode and $\tfrac12\beta u^2(1+\lambda d)$ in saturation. For $u\le0$ the device is off.

![Illustrative characteristic](/q/R094/solution-vout.svg)

## Grading notes

+2 for KCL, the actual region sequence, the 2.2 V cutoff and the resulting plateau, or the justified 3 V line for $a\le0$. +1 for the correct characteristic with a relevant boundary or the plateau level missing. 0 for a decreasing sketch with no PMOS cutoff or a missing load branch. −2 for claiming a rising transfer or identifying $M_1$ as the input. An explicit $\lambda=0$ approximation may use $-g_{m2}R_D$ when both devices saturate and $3\,\mathrm V-R_DI_1$ when $M_1$ remains saturated on the plateau.
