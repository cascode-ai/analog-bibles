# Golden Solution - R305

## Reference answer

There is no finite gain in either frequency limit of the stated $\lambda=0$ model. In fact, for nonzero input the ideal small-signal equations have no solution at any frequency.

Let X be the drain of $M_1$ and source of $M_2$. Adding KCL at X and the output cancels the $M_2$ and $C_1$ currents. The fixed-bias PMOS contributes no signal current for $\lambda=0$. The remaining equation is $g_{m1}V_{in}=0$.

Retaining finite output resistances gives an inverting cascode gain at low frequency and $-g_{m1}(r_{O1}\parallel r_{O3})$ at high frequency. Both magnitudes diverge as the output conductances tend to zero.

## Grading notes

+2: states that neither frequency extreme has finite gain at $\lambda=0$ (the ideal model is inconsistent, or the finite-$r_O$ gain magnitudes are unbounded in the limit), with the reason that X and the output have no signal return path to ground. Giving the finite-$r_O$ cascode gain at low frequency and $-g_{m1}(r_{O1}\parallel r_{O3})$ at high frequency is a plus. +1: explicitly departs from $\lambda=0$ and obtains both finite-$r_O$ results. 0: one extreme right, e.g., unbounded at low frequency and the other wrong or missing. -2 (asserted as fact): a finite gain at $\lambda=0$, such as $-g_{m1}/g_{m2}$ or a capacitive-divider ratio, or claiming that $C_1$ has no effect at high frequency while using finite $r_O$.

