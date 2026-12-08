# Golden Solution - R101

## Reference answer

Use $\lambda_n=0.1\,\mathrm{V^{-1}}$ from Table 2.1 and $V_{DD}=3\,\mathrm V$.

For the current direction shown, $I_X=I_{D1}-(3\,\mathrm V-V_X)/R_D$. Let $a=V_b-0.7\,\mathrm V$ and $\beta=\mu_nC_{ox}(W/L)_1$. When $a>0$, use $I_{D1}=\beta(aV_X-V_X^2/2)(1+\lambda_n V_X)$ below $V_X=a$ and $I_{D1}=I_0(1+\lambda_n V_X)$ above it, with $I_0=\beta a^2/2$. Only mark this boundary if reached.

- The curve rises from $-3\,\mathrm V/R_D$. In saturation it is a line of slope $1/R_D+\lambda_n I_0$. If the sweep ends in saturation, $I_X(3\,\mathrm V)=I_0(1+\lambda_n\,3\,\mathrm V)$. Find the zero where $I_{D1}=(3\,\mathrm V-V_X)/R_D$.
- For $a\le0$, the whole curve is the resistor line up to $I_X=0$ at 3 V.

![Illustrative characteristic](/q/R101/solution-01.svg)

## Grading notes

+2 for the signed KCL, starting current, applicable regions and model-consistent slopes and endpoint, including the resistor-only branch when justified. +1 for the correct curve with one applicable feature missing. 0 for omitting an active branch. −2 for reversing the indicated current or claiming nonzero drain current at $V_X=0$. With explicit $\lambda=0$, the saturated slope and maximum-sweep endpoint in saturation are $1/R_D$ and $I_0$.
