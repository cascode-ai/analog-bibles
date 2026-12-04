# Golden Solution - R254

## Reference answer

$R_1$ is fed by $V_{DD}$. For the low-$V_1$ conducting branch, $M_3$ sinks current from X to $V_1$. While $M_1$ and $M_2$ are off, $V_Y=V_{DD}$ and
$$V_X=V_1+u-\sqrt{u^2-2I_{REF}/\beta},\qquad u=V_{DD}-V_1-V_{TH3}(V_1),$$
where $V_{TH3}(s)=V_{TH0}+\gamma(\sqrt{2|\phi_F|+s}-\sqrt{2|\phi_F|})$. This root applies while $u>0$, $V_X-V_1\le u$ and $V_X\le V_{TH0}$.

As $M_1$ and $M_2$ turn on, $V_Y$ falls along the plotted branch. The mirror-only solution has $V_{X0}=V_{TH0}+\sqrt{2I_{REF}/\beta}$. Its $V_{Y0}$ is $V_{DD}-R_1I_{REF}$ if $M_1$ is saturated, or the triode load-line solution otherwise.

Let $h(s)=s+V_{TH3}(s)$. If $V_{Y0}\le h(V_{X0})$, the cutoff plateau $(V_{X0},V_{Y0})$ is a dc solution whenever $h(\min(V_1,V_{X0}))\ge V_{Y0}$. For strict inequality, a reverse cutoff boundary within the sweep satisfies $h(V_1)=V_{Y0}$ with $V_1<V_{X0}$. For some parameters the reverse-conducting and cutoff solutions coexist, and the branch followed determines when the sweep reaches the plateau.

If $V_{Y0}>h(V_{X0})$, the channel of $M_3$ remains on at $V_1=V_{X0}$ and the current reverses through zero as its terminals become equipotential. It then injects current into X and reaches the high plateau $(V_{Xh},V_{Yh})$ in saturation, where
$$
\frac{\beta}{2}(V_{Xh}-V_{TH0})^2
=I_{REF}+\frac{\beta}{2}[V_{Yh}-V_{Xh}-V_{TH3}(V_{Xh})]^2,\qquad
V_{Yh}=V_{DD}-\frac{\beta R_1}{2}(V_{Xh}-V_{TH0})^2 .
$$
This plateau starts at $V_1=V_{Yh}-V_{TH3}(V_{Xh})$.

![Piecewise node voltage curves V_X and V_Y](/q/R254/solution-node-voltages.svg)

## Grading notes

Accept symbolic, parameter-dependent, and correctly justified numerical examples, including exact triode and saturation load lines.
- +2: Low-$V_1$ reverse current into $V_1$, with $V_X$ tracking $V_1$ and $V_Y=V_{DD}$ on the cutoff branch, followed by a fall in $V_Y$ as the mirror turns on and a high-$V_1$ plateau with $M_3$ off or injecting. Exact plateau conditions, the short forward triode interval, and discussion of multiple equilibria are optional.
- +1: The overall shape is correct with one minor error, such as a rough low-$V_1$ level or an incorrect jump or cutoff location in the large-$R_1$ case.
- 0: Correct high-$V_1$ range but no reverse conduction, or correct low range and wrong high range.
- -2 (if asserted as fact): Connects the gate or channel of $M_3$ to the wrong node, claims $V_X$ and $V_Y$ are constant throughout, or has $V_Y$ follow $V_1$.
