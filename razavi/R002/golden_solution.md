# Golden Solution - R002

## Reference answer

The drain bias and operating region are unspecified, so the exact values are undetermined. For the usual strong-inversion saturation estimate, use the square-law bias current and retain first-order CLM in the output conductance.
$$g_m\approx\sqrt{2\mu C_{ox}(W/L)|I_D|},\qquad r_O\approx\frac1{\lambda|I_D|}.$$

For finite drain bias within the same saturation model, let $F=1+\lambda|V_{DS}|$ and $\beta=\mu C_{ox}(W/L)$. Then $g_m=\sqrt{2\beta|I_D|F}$ and $r_O=F/(\lambda|I_D|)$.

With $W/L=100$ and $|I_D|=0.5$ mA:

| Device | $g_m$ | $r_O$ | $g_mr_O$ |
|---|---|---|---|
| NMOS | 3.66 mS | 20 kΩ | 73.2 |
| PMOS | 1.96 mS | 10 kΩ | 19.6 |

The NMOS intrinsic gain is about 3.74 times the PMOS value. The finite-$V_{DS}$ correction cannot be evaluated because $V_{DS}$ is unspecified; these are the usual $\lambda|V_{DS}|\ll1$ estimates.

## Grading notes

+2: State the saturation and small-CLM assumptions and give all six numerical estimates within ±3%, or give the correct bias-dependent expressions and explain why a unique numerical result requires more bias information. Consistent finite-voltage corrections for an explicit assumed bias are valid.
 
+1: Correct method with one arithmetic slip or incomplete explanation of the bias assumption.

0: One device or one class of quantities correct.

−2: Incorrect small-signal formulas or incorrect use of the device parameters.
