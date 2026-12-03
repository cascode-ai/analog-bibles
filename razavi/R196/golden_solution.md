# Golden Solution - R196

## Reference answer

The matched circuit admits $V_X=V_Y$ for equal inputs. Both output KCL equations are identical on this symmetric branch, so the differential output is zero throughout the sweep.

$$V_{out}=V_X-V_Y=0,\qquad 0\le V_{in1}=V_{in2}\le3\ \mathrm V.$$

![The symmetric zero-output branch during a common-mode sweep](/q/R196/solution-transfer.svg)

The symmetric branch is differentially unstable wherever $g_{m3}>g_{ds1}+g_{ds3}$. There, perturbations can trigger regeneration.

## Grading notes

- +2: Zero differential output throughout, justified by symmetry. Noting possible metastability and latching is a bonus.
- 0: Gives only a single-ended output, with no zero differential result.
- -2 (asserted as fact): A deterministic, smoothly varying nonzero differential output under the common input.
