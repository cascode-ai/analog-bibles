# Golden Solution - R017

## Reference answer

The output is the electrical source and the input is the drain. The curve rises from the origin and keeps rising with a smaller positive slope in saturation for the stated nonzero λ.

$$V_{GS}=2\,\mathrm{V}-V_{out},\qquad V_{DS}=V_{in}-V_{out},\qquad V_{SB}=V_{out}.$$

$$V_{TH}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{out}}-\sqrt{2|\phi_F|}\right).$$

$$x=V_{in},\quad y=V_{out},\quad d=x-y,\quad u=2\,\mathrm V-y-V_{TH}(y),\quad F=1+\lambda d,$$
$$\lambda=0.1\,\mathrm{V}^{-1},\quad k=\beta R_1,\quad\beta=\mu_nC_{ox}W/L,\quad
y=\begin{cases}k(ud-d^2/2)F,&0\le d<u,\\ku^2F/2,&d\ge u>0.\end{cases}$$

Low input is triode with $x<2\,\mathrm V-V_{TH}(y)$; close tracking additionally requires a strong device or light load. Transition follows from load balance and $d=u$:

$$y_k=\frac{k}{2}u_k^2(1+\lambda u_k),\quad
u_k=2\,\mathrm V-y_k-V_{TH}(y_k),\quad x_k=2\,\mathrm V-V_{TH}(y_k).$$

The saturation branch solves $y=ku^2[1+\lambda(x-y)]/2$ and still rises. Transition input lies between 1.0918 and 1.3 V. Output stays below the 1.091815 V bound solving $2\,\mathrm V-y=V_{TH}(y)$. Since $k$ is unspecified, there is no unique curve.

![Output versus input voltage](/q/R017/solution-transfer.svg)

## Grading notes

+2: Output as electrical source; load equations with body effect and the stated λ; correct transition and continuous positive slope; saturation still rising and upper bound about 1.092 V. Neither initial slope near unity nor output near its bound is required. A horizontal plateau is an identified λ=0 approximation only.

+1: Main model correct with a minor body-effect or boundary omission.

0: Rising-then-flat shape without load relation or upper bound.

-2: Inverting, zero throughout, unbounded tracking or 2 V output asserted. Do not penalize source/drain names alone when terminal biases and symmetric channel model are consistent.
