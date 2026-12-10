---
title: "Part II — Special Relativity II (final range)"
---

<div class="lang-switch"><a class="on">English</a><a href="../sr2-ko/">한국어</a></div>

<div class="running-head"><span>Modern Physics</span><span>Part II · Relativity II</span></div>

# Part II — Special Relativity II { .part-title }

<p class="source-note">Lecture notes, final range · <a class="pdf-link" href="notes.pdf" download="Modern-Physics-Relativity-II.pdf">This part as PDF</a></p>

**In this part.** Starting from divergence and curl, Maxwell's equations predict electromagnetic waves travelling at $c$ in every frame. From this follow the composition of velocities, Bell's spaceship paradox, the frame-dependence of electric and magnetic forces, force and constant proper acceleration, and finally Born rigid motion and the Rindler horizon. Sections 1–5 are in [Special Relativity I](../sr1/).

!!! quote "Conventions used in this part."
    - $S$ is the lab frame. A primed frame $S'$ moves relative to $S$ with velocity $v$ along $x$; $\beta = v/c$.
    - $\gamma(v) = \gamma_v = \dfrac{1}{\sqrt{1 - v^2/c^2}}$.
    - $L_0$ is a proper length (measured at rest); $\lambda$ is a line charge density and $\lambda_0$ its value in the lab; $I = \lambda v$.
    - $\hat n$ is an outward unit normal, $d\tau$ a volume element.

---

## 6 Divergence, Curl and the Invariance of Charge

### Divergence

For $\vec F = P\hat x + Q\hat y$, the outward flux through the boundary of a rectangle $[a, b]\times[c, d]$ is

$$
\oint_C \vec F\cdot\hat n\,ds = \int_c^d \big[P(b, y) - P(a, y)\big]dy + \int_a^b\big[Q(x, d) - Q(x, c)\big]dx
= \iint\left(\frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y}\right)dx\,dy = \iint(\nabla\cdot\vec F)\,dA .
$$

So $\nabla\cdot\vec F$ is the outflow per unit area (per unit volume in three dimensions): the **divergence**.

### Curl

For the circulation around a small rectangle of size $2\Delta x \times 2\Delta y$ about $(x_0, y_0)$,

$$
\oint\vec F\cdot d\vec l = \int_{-\Delta y}^{\Delta y}\big[Q(x_0 + \Delta x, y) - Q(x_0 - \Delta x, y)\big]dy - \int_{-\Delta x}^{\Delta x}\big[P(x, y_0 + \Delta y) - P(x, y_0 - \Delta y)\big]dx
= \iint\left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dx\,dy .
$$

Doing the same in each coordinate plane,

$$
\nabla\times\vec F = \hat x\left(\frac{\partial F_z}{\partial y} - \frac{\partial F_y}{\partial z}\right) + \hat y\left(\frac{\partial F_x}{\partial z} - \frac{\partial F_z}{\partial x}\right) + \hat z\left(\frac{\partial F_y}{\partial x} - \frac{\partial F_x}{\partial y}\right)
= \begin{vmatrix} \hat x & \hat y & \hat z \\ \partial_x & \partial_y & \partial_z \\ F_x & F_y & F_z \end{vmatrix},
$$

the circulation per unit area: the **curl**.

!!! example "Example 6.1"
    For $\vec F = (2x + y^2)\hat x + (x - 3y)\hat y$, $\nabla\cdot\vec F = 2 - 3 = -1$ and $(\nabla\times\vec F)_z = 1 - 2y$.

### Charge density is not invariant

Charge is invariant: $q = q_0$. A box of charge with rest volume $V_0 = L_0^3$ and rest density $\rho_0 = q_0/V_0$, seen from a frame where it moves along $x$, is contracted along $x$: $V = V_0/\gamma$. Hence

$$
\rho = \frac{q}{V} = \frac{q_0}{V_0/\gamma} = \gamma\rho_0 .
$$

This is why a neutral current-carrying wire is no longer neutral in another frame: positive and negative charges move at different speeds, so their densities change by different factors (§10).

---

## 7 Maxwell's Equations and the Speed of Light

### Magnetic flux

The magnetic flux through a surface is

$$
\Phi_B = \int \vec B\cdot\hat n\, dA .
$$

### The divergence of a curl vanishes

<figure markdown>
  ![Two surfaces with a common boundary](images/rel-surfaces.svg){ .tex-fig width="300" }
  <figcaption markdown="span">Figure 7.1. Two surfaces $S_1$, $S_2$ with the same boundary together enclose a volume.</figcaption>
</figure>

Let $S_1$ and $S_2$ share their boundary curve, as in Figure 7.1. By Stokes' theorem, with the outward normals of the closed surface they form,

$$
\iint_{S_1} (\nabla\times\vec A)\cdot\hat n_1\, dA_1 = \oint_{\partial S_1}\vec A\cdot d\vec l, \qquad
\iint_{S_2} (\nabla\times\vec A)\cdot\hat n_2\, dA_2 = -\oint_{\partial S_1}\vec A\cdot d\vec l ,
$$

since the outward normal of $S_2$ induces the opposite orientation on the common boundary. Adding, and using the divergence theorem on the enclosed volume $V$,

$$
\oiint_{\partial V} (\nabla\times\vec A)\cdot\hat n\, dA = 0 = \iiint_V \nabla\cdot(\nabla\times\vec A)\, d\tau .
$$

This holds for every volume, so $\nabla\cdot(\nabla\times\vec A) = 0$ for every vector field $\vec A$.

### Ampère's law needs a correction

Ampère's law $\nabla\times\vec B = \mu_0\vec J$ would then force $0 = \nabla\cdot(\mu_0\vec J)$. But charge conservation says otherwise: the current out of a closed surface equals the rate at which the charge inside decreases,

$$
\iiint (\nabla\cdot\vec J)\, d\tau = \oiint_{\partial V}\vec J\cdot\hat n\, dA = I = -\frac{dq}{dt}
\quad\Longrightarrow\quad
\nabla\cdot\vec J = -\frac{\partial\rho}{\partial t} .
$$

With Gauss's law $\rho = \varepsilon_0\nabla\cdot\vec E$, what does vanish is

$$
0 = \nabla\cdot\left( \mu_0\vec J + \mu_0\varepsilon_0\frac{\partial\vec E}{\partial t} \right),
\qquad\text{since}\qquad
\nabla\cdot(\nabla\times\vec B) = \mu_0\left( \nabla\cdot\vec J + \varepsilon_0\frac{\partial(\nabla\cdot\vec E)}{\partial t} \right) = 0 .
$$

!!! abstract "Ampère–Maxwell law"
    $$
    \nabla\times\vec B = \mu_0\left( \vec J + \varepsilon_0\frac{\partial\vec E}{\partial t} \right).
    $$

### Electromagnetic waves

Take the curl once more:

$$
\nabla\times(\nabla\times\vec B) = \mu_0\left( \nabla\times\vec J + \varepsilon_0\frac{\partial(\nabla\times\vec E)}{\partial t} \right)
= \nabla(\nabla\cdot\vec B) - \nabla^2\vec B ,
$$

where $(\nabla^2\vec B)_x = \dfrac{\partial^2 B_x}{\partial x^2} + \dfrac{\partial^2 B_x}{\partial y^2} + \dfrac{\partial^2 B_x}{\partial z^2}$, and similarly for the other components. This rests on a vector identity, proved below in Cartesian coordinates.

!!! abstract "Lemma 7.1 (Curl of a curl)"
    For any vector field $\vec A$ whose components have continuous second partial derivatives,

    $$
    \nabla\times(\nabla\times\vec A) = \nabla(\nabla\cdot\vec A) - \nabla^2\vec A,
    \qquad (\nabla^2\vec A)_i = \frac{\partial^2 A_i}{\partial x^2} + \frac{\partial^2 A_i}{\partial y^2} + \frac{\partial^2 A_i}{\partial z^2} .
    $$

!!! success "Proof"
    Write $\partial_x = \partial/\partial x$ and so on. The components of the curl are

    $$
    (\nabla\times\vec A)_x = \partial_y A_z - \partial_z A_y, \qquad
    (\nabla\times\vec A)_y = \partial_z A_x - \partial_x A_z, \qquad
    (\nabla\times\vec A)_z = \partial_x A_y - \partial_y A_x .
    $$

    Applying the curl again, the $x$-component is

    $$
    \begin{aligned}
    \big[\nabla\times(\nabla\times\vec A)\big]_x
    &= \partial_y(\nabla\times\vec A)_z - \partial_z(\nabla\times\vec A)_y \\
    &= \partial_y(\partial_x A_y - \partial_y A_x) - \partial_z(\partial_z A_x - \partial_x A_z) \\
    &= \partial_x\partial_y A_y + \partial_x\partial_z A_z - \partial_y^2 A_x - \partial_z^2 A_x ,
    \end{aligned}
    $$

    where the mixed derivatives were reordered, $\partial_y\partial_x = \partial_x\partial_y$ and $\partial_z\partial_x = \partial_x\partial_z$ (equality of mixed partials, valid because the second derivatives are continuous). Now add and subtract $\partial_x^2 A_x$:

    $$
    \begin{aligned}
    \big[\nabla\times(\nabla\times\vec A)\big]_x
    &= \big(\partial_x^2 A_x + \partial_x\partial_y A_y + \partial_x\partial_z A_z\big) - \big(\partial_x^2 A_x + \partial_y^2 A_x + \partial_z^2 A_x\big) \\
    &= \partial_x\big(\partial_x A_x + \partial_y A_y + \partial_z A_z\big) - \nabla^2 A_x \\
    &= \big[\nabla(\nabla\cdot\vec A)\big]_x - (\nabla^2\vec A)_x .
    \end{aligned}
    $$

    The $y$- and $z$-components follow in the same way, or by relabelling $x \to y \to z \to x$, which leaves the definitions of curl, divergence and $\nabla^2$ unchanged. So the identity holds component by component. $\square$

!!! info "Remark — where the trick lies"
    The curl of a curl only produces the cross terms $\partial_x\partial_y A_y$, $\partial_x\partial_z A_z$ and the "missing" second derivatives $-\partial_y^2 A_x$, $-\partial_z^2 A_x$. Adding and subtracting the single term $\partial_x^2 A_x$ completes both a divergence and a Laplacian at once.

That is Lemma 7.1 with $\vec A = \vec B$.

In vacuum, $\rho = 0$ and $\vec J = 0$; with $\nabla\cdot\vec B = 0$ and Faraday's law $\nabla\times\vec E = -\partial\vec B/\partial t$,

$$
-\nabla^2\vec B = \mu_0\varepsilon_0\frac{\partial}{\partial t}\left( -\frac{\partial\vec B}{\partial t} \right)
\quad\Longrightarrow\quad
\nabla^2\vec B = \mu_0\varepsilon_0\frac{\partial^2\vec B}{\partial t^2} .
$$

!!! abstract "Wave equation"
    The magnetic field in vacuum obeys a wave equation with speed

    $$
    c = \frac{1}{\sqrt{\mu_0\varepsilon_0}} .
    $$

    Starting from $\nabla\times\vec E = -\partial\vec B/\partial t$ instead gives the same equation for $\vec E$.

!!! info "Remark — the speed of what, relative to what?"
    $\mu_0$ and $\varepsilon_0$ are constants of nature, so Maxwell's equations fix the speed of light without naming any frame. If they hold in every inertial frame, $c$ is the same in every inertial frame. This is the starting point of special relativity.

---

## 8 Composition of Velocities and the Lorentz Factor

Let $S'$ move with velocity $v$ relative to $S$, and let an object move with velocity $u$ relative to $S'$ (along the same line). Its velocity in $S$ is

$$
w = \frac{v + u}{1 + \dfrac{vu}{c^2}} .
$$

!!! abstract "Proposition 8.1"
    $$
    \gamma(w) = \gamma(v)\,\gamma(u)\left( 1 + \frac{vu}{c^2} \right).
    $$

!!! success "Proof"
    $$
    \frac{1}{\gamma(w)^2} = 1 - \frac{w^2}{c^2}
    = \frac{\left(1 + \frac{vu}{c^2}\right)^2 - \frac{(v+u)^2}{c^2}}{\left(1 + \frac{vu}{c^2}\right)^2}
    = \frac{1 - \frac{u^2}{c^2} - \frac{v^2}{c^2}\left(1 - \frac{u^2}{c^2}\right)}{\left(1 + \frac{vu}{c^2}\right)^2}
    = \frac{\left(1 - \frac{u^2}{c^2}\right)\left(1 - \frac{v^2}{c^2}\right)}{\left(1 + \frac{vu}{c^2}\right)^2} .
    $$

    In the numerator the cross terms $\pm 2vu/c^2$ cancel, and $1 + \frac{v^2u^2}{c^4} - \frac{u^2}{c^2} - \frac{v^2}{c^2}$ factors. So $\dfrac{1}{\gamma(w)^2} = \dfrac{1}{\big(\gamma(v)\gamma(u)(1 + vu/c^2)\big)^2}$. $\square$

!!! example "Example 8.2 (Two equal speeds in opposite directions)"
    If $S'$ moves at $-v$ relative to $S$ and the object moves at $-v$ relative to $S'$, then $w = -\dfrac{2v}{1 + \beta^2}$ and $\gamma(w) = \gamma_v^2(1 + \beta^2)$. This case is used in §10.

---

## 9 Length Contraction and Bell's Spaceship Paradox

A rod (or two spaceships joined by a thread) has proper length $L_0$ in $S'$; in $S$, where $S'$ moves at $v$, its length is $L_0/\gamma(v)$.

!!! note "The three frames"
    | frame | what it is | moves relative to $S$ at |
    |---|---|---|
    | $S$ | the lab frame, from which everything is watched | $0$ |
    | $S'$ | the rest frame of the ships **before** they accelerate; the rod or thread has its proper length $L_0$ here | $v$ |
    | $S''$ | the rest frame of the ships **after** they accelerate; it moves at $u$ relative to $S'$ | $w = \dfrac{v+u}{1 + vu/c^2}$ |

    All three move along the same $x$-axis. $S$ and $S'$ are fixed throughout; $S''$ is the frame the ships end up in. The question is what the separation of the ships is in each of them.

Now let both ends **accelerate simultaneously in $S'$** with identical programmes, until each moves with speed $u$ relative to $S'$. Because the two ends do exactly the same thing at the same $S'$-times, their separation measured in $S'$ stays $L_0$ throughout.

<figure markdown>
  ![Bell's spaceship paradox](images/rel-bell.svg){ .tex-fig width="380" }
  <figcaption markdown="span">Figure 9.1. Worldlines of the two ends in $S'$. Their $x'$-separation stays $L_0$, but along a line of simultaneity of the new rest frame $S''$ it is $\gamma(u)L_0$.</figcaption>
</figure>

**In the new rest frame $S''$** of the ends: $S'$ sees the separation as $L_0$, and $S'$ moves at $u$ relative to $S''$, so the separation in $S''$ must be longer by the factor $\gamma(u)$:

$$
\text{separation in } S'' = \gamma(u)L_0 .
$$

**In $S$**, the ends move with $w = \dfrac{v+u}{1 + vu/c^2}$, so the separation is contracted from its rest value $\gamma(u)L_0$:

$$
\text{separation in } S = \frac{\gamma(u)L_0}{\gamma(w)} .
$$

A thread tied between the ships, with proper length $L_0$, would have length $L_0$ in $S''$ and $L_0/\gamma(w)$ in $S$:

| frame | separation of the ends | thread at its natural length |
|---|---|---|
| $S'$ (before) | $L_0$ | $L_0$ |
| $S''$ (after) | $\gamma(u)L_0$ | $L_0$ |
| $S$ (after) | $\gamma(u)L_0/\gamma(w)$ | $L_0/\gamma(w)$ |

In every frame the ends end up farther apart than the thread's natural length, by the same factor $\gamma(u)$, so the thread is stretched and breaks. All frames agree on this, as they must.

!!! info "Remark — what contracts"
    Length contraction is not something that happens to a gap between independently moving objects; it is a statement about measurements of a body in its own rest frame. Accelerating two ends "simultaneously" is simultaneous only in $S'$, and in the ends' new rest frame the front end started earlier, which is why their separation grows.

---

## 10 Electric and Magnetic Forces in Different Frames

### Setting

<figure markdown>
  ![Two current-carrying wires](images/rel-wires.svg){ .tex-fig width="500" }
  <figcaption markdown="span">Figure 10.1. Two neutral wires a distance $d$ apart. The positive ions are at rest in $S$; the electrons move with $v$ in wire ⟨i⟩ and with $-v$ in wire ⟨ii⟩.</figcaption>
</figure>

In the lab frame $S$ each wire is neutral: positive ions with line density $+\lambda_0$ at rest, and electrons with $-\lambda_0$, moving. A line density measured in a frame where the charges move with speed $u$ is $\gamma(u)$ times the **proper** density (the density in their own rest frame), since lengths contract by $\gamma(u)$. The current is $I = \lambda v$.

In $S$ (proper densities measured in the charges' own rest frames):

| wire | carriers | density in $S$ | current in $S$ | proper density |
|---|---|---|---|---|
| ⟨i⟩ | $(+)$ | $+\lambda_0$ | $0$ | $+\lambda_0$ |
| | $(-)$ | $-\lambda_0$ | $-\lambda_0 v$ | $-\lambda_0/\gamma_v$ |
| ⟨ii⟩ | $(+)$ | $+\lambda_0$ | $0$ | $+\lambda_0$ |
| | $(-)$ | $-\lambda_0$ | $-\lambda_0(-v) = +\lambda_0 v$ | $-\lambda_0/\gamma_v$ |

So in $S$ there is no electric force: only the magnetic force between opposite currents $I_1 = -\lambda_0 v$, $I_2 = \lambda_0 v$. The force per unit length is

$$
f = \frac{F}{L} = I_2 B_1 = \frac{\mu_0 I_1 I_2}{2\pi d} ,
\qquad |f| = \frac{\mu_0\lambda_0^2 v^2}{2\pi d}\ \text{(repulsive)} .
$$

### The same wires in the electrons' frame

Let $S'$ move with the electrons of wire ⟨i⟩, at velocity $v$. There the ions of both wires move with $-v$; the electrons of ⟨i⟩ are at rest; the electrons of ⟨ii⟩ move with

$$
w = \frac{-v - v}{1 + v^2/c^2} = -\frac{2v}{1 + \beta^2}, \qquad \gamma(w) = \gamma_v^2(1 + \beta^2)
$$

(Proposition 8.1). Each density is $\gamma(\text{speed in } S')$ times its proper density:

| wire | carriers | density in $S'$ | current in $S'$ |
|---|---|---|---|
| ⟨i⟩ | $(+)$ | $\gamma_v\lambda_0$ | $\gamma_v\lambda_0(-v)$ |
| | $(-)$ | $-\lambda_0/\gamma_v$ | $0$ |
| ⟨ii⟩ | $(+)$ | $\gamma_v\lambda_0$ | $\gamma_v\lambda_0(-v)$ |
| | $(-)$ | $-\dfrac{\lambda_0}{\gamma_v}\gamma(w) = -\lambda_0\gamma_v(1+\beta^2)$ | $-\lambda_0\gamma_v(1+\beta^2)\,w = 2\lambda_0\gamma_v v$ |

**Electric force.** The wires are no longer neutral:

$$
\lambda_1' = \gamma_v\lambda_0 - \frac{\lambda_0}{\gamma_v} = \beta^2\gamma_v\lambda_0, \qquad
\lambda_2' = \gamma_v\lambda_0 - \lambda_0\gamma_v(1+\beta^2) = -\beta^2\gamma_v\lambda_0 ,
$$

using $\gamma_v - 1/\gamma_v = \gamma_v(1 - 1/\gamma_v^2) = \gamma_v\beta^2$. The field of a line charge gives

$$
f_E = \frac{1}{2\pi\varepsilon_0}\frac{\lambda_1'\lambda_2'}{d} = -\frac{\beta^4\gamma_v^2\lambda_0^2}{2\pi\varepsilon_0 d}
\quad\text{(attractive)} .
$$

With $\beta^2 = v^2/c^2$ and $c^2 = 1/(\mu_0\varepsilon_0)$, its size is

$$
|f_E| = \frac{\beta^2\gamma_v^2\lambda_0^2}{2\pi\varepsilon_0 d}\cdot\frac{v^2}{c^2} = \frac{\mu_0\gamma_v^2\lambda_0^2 v^2}{2\pi d}\,\beta^2 .
$$

**Magnetic force.** The net currents are

$$
I_1' = -\gamma_v\lambda_0 v, \qquad I_2' = -\gamma_v\lambda_0 v + 2\lambda_0\gamma_v v = \gamma_v\lambda_0 v ,
$$

opposite, so the force is repulsive:

$$
|f_B| = \frac{\mu_0\gamma_v^2\lambda_0^2 v^2}{2\pi d}\quad\text{(repulsive)} .
$$

**Net force.**

$$
S':\quad \sum f = \frac{\mu_0\gamma_v^2\lambda_0^2 v^2}{2\pi d}\,(1 - \beta^2) = \frac{\mu_0\lambda_0^2 v^2}{2\pi d}, \qquad
S:\quad \sum f = \frac{\mu_0 |I_1 I_2|}{2\pi d} = \frac{\mu_0\lambda_0^2 v^2}{2\pi d} ,
$$

since $1 - \beta^2 = 1/\gamma_v^2$. Both repulsive, and equal.

!!! abstract "Conclusion"
    Changing the inertial frame can create electric or magnetic fields that were not there before: in $S$ the force is purely magnetic, in $S'$ it is partly electric. **But the net force does not change.** Electric and magnetic fields are frame-dependent parts of a single electromagnetic field, and magnetism can be seen as the relativistic consequence of electrostatics plus length contraction.

---

## 11 Relativistic Force and Hyperbolic Motion

Special relativity deals with inertial frames moving uniformly; general relativity extends it to gravity and acceleration. By Einstein's **equivalence principle**, a space that accelerates has the same effect as gravity: the inertial force felt inside an accelerating frame cannot be distinguished from a gravitational force. One consequence of general relativity is the event horizon of a black hole. In this section and the next we follow a particle, and then a rigid body, moving with constant proper acceleration, and find a mathematical form similar to such a horizon.

### The three-force

The four-vector is a tool: its components are not what we observe. The spatial part $\gamma m v$ of the four-momentum can grow without bound, but the velocity we measure in three dimensions never exceeds $c$. In the end, every quantity has to be converted back into a three-dimensional one, the kind we can observe.

In Newtonian mechanics force was defined by $F = ma$. This holds only when the mass does not change; in general the force is the time derivative of momentum, $F = dp/dt$. Momentum is conserved: when two bodies act on each other, action and reaction give them equal and opposite impulses. But $p = mv$ is conserved only approximately, at speeds much smaller than $c$. Near the speed of light it is $\gamma m v$, the spatial part of the four-momentum, that is conserved, so we take the **three-force** to be its time derivative. For a particle the mass does not change, so $m$ comes out of the derivative, and by the chain rule

$$
F_1 = \frac{dp_1}{dt} = \frac{d(\gamma mv)}{dt} = m\frac{d(\gamma v)}{dv}\frac{dv}{dt} .
$$

Differentiating $\gamma$ with respect to $v$ gives

$$
\dfrac{d\gamma}{dv} = \dfrac{d}{dv}\left(1 - \dfrac{v^2}{c^2}\right)^{-1/2} = \gamma^3\dfrac{v}{c^2}
$$

Substituting,

$$
F_1 = m\left(\gamma^3\frac{v^2}{c^2} + \gamma\right)\frac{dv}{dt} = m\gamma(\gamma^2\beta^2 + 1)\frac{dv}{dt} = m\gamma^3\frac{dv}{dt},
$$

using $\gamma^2\beta^2 + 1 = \gamma^2$.

!!! abstract "Proposition 11.1"
    The component of force along the direction of motion is the same in $S$ and in the instantaneous rest frame $S'$: $F_1 = F_1'$.

This is not obvious: the components of force perpendicular to the motion can differ between the two frames.

!!! success "Proof"
    With $\mathbb P = (E/c, p_1, p_2, p_3)$, $p_1 = \gamma_v(p_1' + \beta E'/c)$ and $dt = \gamma_v\,dt'$ (for a particle momentarily at rest in $S'$). Then

    $$
    F_1 = \frac{dp_1}{dt} = \frac{\gamma_v\,d(p_1' + \beta E'/c)}{\gamma_v\,dt'} = \frac{dp_1'}{dt'} + \frac{\beta}{c}\frac{dE'}{dt'} = F_1',
    $$

    because in the rest frame the particle's energy does not change to first order ($dE'/dt' = F'\cdot v' = 0$). $\square$

!!! info "Remark — two questions from the class"
    *Why can $\gamma_v$ be taken out of the derivative?* $v$ is the speed of $S'$ relative to $S$. $S'$ is an inertial frame chosen at one instant; it does not accelerate with the particle. So $v$, and with it $\gamma_v$ and $\beta$, is a constant.

    *Does $dE'/dt'$ really vanish, when the particle's speed $u'$ in $S'$ changes?* $dE'/dt'$ is energy divided by time, a power, and power is also force times velocity: $dE'/dt' = F_1'u'$. At the instant considered, $u' = 0$. Directly: with $E' = \gamma' mc^2$, $\gamma' = \gamma(u')$, the derivative of $\gamma$ computed above gives

    $$
    \frac{dE'}{dt'} = mc^2\,\gamma'^3\frac{u'}{c^2}\frac{du'}{dt'} = 0 \quad (u' = 0),
    \qquad
    \frac{dp_1'}{dt'} = m\left(\gamma'^3\frac{u'^2}{c^2} + \gamma'\right)\frac{du'}{dt'} = m\frac{du'}{dt'} \ne 0 .
    $$

    The energy keeps a factor $u'$ and vanishes; the momentum keeps the term $\gamma' = 1$ and does not.

### Constant proper acceleration

As with proper length and proper time, "proper" refers to a rest frame. A particle has constant **proper acceleration** $a_0$ if its acceleration is $a_0$ in its instantaneous rest frame at every moment. Since the particle's velocity keeps changing, a new rest frame must be chosen at every instant: $S_1'$ at one moment, $S_2'$ at the next, and so on. At the moment $S_k'$ is chosen the particle is at rest in it, and a time $dt_k'$ later its velocity in $S_k'$ is $a_0\,dt_k'$.

In the rest frame $S'$ the particle's velocity is $u' = 0$, far below $c$, so mechanics there must reduce to Newton's: in $F_1' = m\left(\gamma'^3u'^2/c^2 + \gamma'\right)du'/dt'$ the first term drops and $\gamma' = 1$, so $F_1' = m\,du'/dt' = ma_0$. By Proposition 11.1

$$
m\gamma^3\frac{dv}{dt} = ma_0, \qquad \frac{dv}{dt} = \frac{a_0}{\gamma^3} .
$$

Equivalently, $\dfrac{d(\gamma v)}{dt} = a_0$, so with $v = 0$ at $t = 0$, $\gamma v = a_0t$. Solving,

$$
\frac{v^2}{1 - v^2/c^2} = a_0^2t^2 \;\Longrightarrow\; v = \frac{a_0t}{\sqrt{1 + a_0^2t^2/c^2}} < c .
$$

Integrating once more,

$$
x = \frac{c^2}{a_0}\left(1 + \frac{a_0^2t^2}{c^2}\right)^{1/2} + C = X\left(1 + \frac{c^2t^2}{X^2}\right)^{1/2} + C, \qquad X = \frac{c^2}{a_0} .
$$

Here $X$, a velocity squared divided by an acceleration, has the dimension of length. Moving $C$ to the left and squaring removes the root.

!!! abstract "Hyperbolic motion"
    With $X = c^2/a_0$,

    $$
    (x - C)^2 - c^2t^2 = X^2 ,
    $$

    a hyperbola in the $(x, ct)$ plane with centre $(C, 0)$ and asymptotes $x - C = \pm ct$.

Differentiating, $2(x - C)\dfrac{dx}{dt} - 2c^2t = 0$, so $\beta = \dfrac{1}{c}\dfrac{dx}{dt} = \dfrac{ct}{x - C} < 1$: the particle approaches but never reaches the speed of light.

For $a_0^2t^2/c^2 \ll 1$, $x \approx X\left(1 + \dfrac{a_0^2t^2}{2c^2}\right) + C = X + C + \frac12 a_0t^2$, the Newtonian result.

<figure markdown>
  ![Worldline of constant proper acceleration](images/rel-hyperbola.svg){ .tex-fig width="340" }
  <figcaption markdown="span">Figure 11.1. The worldline of a particle with constant proper acceleration $a_0$: a hyperbola with centre $(C, 0)$, approaching the light lines $x - C = \pm ct$.</figcaption>
</figure>

To find the asymptotes, let $x$ and $ct$ go to infinity. Then $X^2$ is negligible next to $(x - C)^2$ and $c^2t^2$, so $x - C \approx \pm ct$. The worldline approaches these light lines without ever reaching them, like a horizon. If $C = 0$ the picture is only shifted, and the asymptotes are the light cone $x = \pm ct$ through the origin.

!!! info "Remark — what comes next"
    This finishes the particle. Section 12 turns to a rigid body made of such particles. It asks what is needed for the body to accelerate while keeping its proper length $L_0$; in Bell's paradox this means the string does not break. It then compares the Rindler horizon with the event horizon of a black hole.

---

## 12 Born Rigid Motion and the Rindler Horizon

So far the accelerating object was a point, a zero-dimensional particle. Now we take a **rigid body**: a body made of infinitely many small **elements**, each of which moves like the particles of §11, put together so that its shape never changes. An ideal rigid body does not stretch or shrink at all. Probably no such body exists; even a diamond would not satisfy the condition exactly. We nevertheless ask how such a body would have to move. The answer, the Rindler horizon, turns out to have the same mathematical form as the event horizon around a black hole.

### Conditions for rigid motion

Take a rigid body of proper length $L_0$ and divide it into small elements, numbered $1, 2, 3, \dots$; each element is treated as a particle. As an element accelerates its velocity changes at every moment, and at each moment we choose its instantaneous rest frame $S'$.

!!! note "Definition 12.1 (Born rigid motion)"
    A body moves **rigidly** (keeps its proper length $L_0$ while accelerating) if

    1. in the instantaneous rest frame of any element, every other element has velocity $0$;
    2. on a line of simultaneity of that frame, the distances between the elements do not change.

Condition 1 is the essential one. If it holds, then in the rest frame of element 1 the elements 2, 3, … are at rest at every moment, so the distances between them cannot change, and condition 2 follows. Condition 2 is stated separately because the argument below works with lines of simultaneity.

### Time axis, space axis and the centre of the hyperbola

Let a particle move with constant proper acceleration $a_0$; by §11 its worldline is the hyperbola $(x - C)^2 - c^2t^2 = X^2$, $X = c^2/a_0$. Fix an event $(x_1, ct_1)$ on it.

**The tangent is the time axis.** For an object moving uniformly, the time axis of its rest frame lies along its worldline. Here the velocity changes, so the time axis $ct'$ of the instantaneous rest frame $S'$ at $(x_1, ct_1)$ is the tangent to the worldline there. Its slope in the $(x, ct)$ plane is $\dfrac{d(ct)}{dx}$.

**The space axis is the line of simultaneity.** In a Minkowski diagram the time axis of $S'$ tilts toward the light line by some angle and the space axis tilts toward it by the same angle, so the two are mirror images in the $45^\circ$ light line. Reflection in that line swaps $x$ and $ct$, so the space axis $x'$ has the reciprocal slope:

$$
\frac{dx}{d(ct)} = \frac1c\frac{dx}{dt} = \frac{v_1}{c} = \beta_1 ,
$$

the velocity of the particle at that instant. The $x'$-axis is also the line of simultaneity of $S'$: every event on it happens at the same time in $S'$.

Differentiating the worldline with respect to $t$,

$$
2(x - C)\frac{dx}{dt} - 2c^2t = 0 ,
\qquad\text{so}\qquad
\left.\frac{dx}{d(ct)}\right|_{(x_1,\,ct_1)} = \frac{ct_1}{x_1 - C} .
$$

The right-hand side is the slope of the line joining $(C, 0)$ and $(x_1, ct_1)$.

!!! abstract "Proposition 12.2"
    At every event of a worldline of constant proper acceleration, the line of simultaneity of the instantaneous rest frame passes through the centre $(C, 0)$ of the hyperbola. Its slope is the velocity $\beta$ at that event.

<figure markdown>
  ![Time axis and line of simultaneity](images/rel-rindler-axes.svg){ .tex-fig width="300" }
  <figcaption markdown="span">Figure 12.1. At $(x_1, ct_1)$ the tangent is the time axis $ct'$ of the instantaneous rest frame. Its mirror image in the light line is the space axis $x'$, the line of simultaneity, and it passes through the centre $(C, 0)$.</figcaption>
</figure>

### All elements share one centre

Take two elements of the body, each with constant proper acceleration. Their worldlines are hyperbolas

$$
(x - C_1)^2 - c^2t^2 = X_1^2, \qquad (x - C_2)^2 - c^2t^2 = X_2^2 ,
$$

with centres $(C_1, 0)$ and $(C_2, 0)$. A priori there is no reason for the centres to be equal, so we keep them different and show that rigidity forces $C_1 = C_2$.

At an event $(x_1, ct_1)$ of element 1 with $t_1 \ne 0$, the line of simultaneity is, by Proposition 12.2,

$$
ct = \beta_1(x - C_1), \qquad \beta_1 = \frac{ct_1}{x_1 - C_1} .
$$

It meets the worldline of element 2 at an event $(x_2, ct_2)$, so $ct_2 = \beta_1(x_2 - C_1)$. Repeating the computation of Proposition 12.2 for element 2, its velocity there is

$$
\beta_2 = \frac{ct_2}{x_2 - C_2} = \beta_1\,\frac{x_2 - C_1}{x_2 - C_2} .
$$

By condition 1 the two elements must be at rest relative to each other on this line of simultaneity, that is $\beta_2 = \beta_1$. Since $\beta_1 \ne 0$, this means $\dfrac{x_2 - C_1}{x_2 - C_2} = 1$, so $C_1 = C_2$. The line joining the common centre to $(x_2, ct_2)$ is then also the $x'$-axis, the line of simultaneity, of element 2, and its slope is $\beta_2$.

<figure markdown>
  ![Two elements with different centres](images/rel-born-centres.svg){ .tex-fig width="340" }
  <figcaption markdown="span">Figure 12.2. Elements 1 and 2 with centres $C_1 \ne C_2$. The line of simultaneity of element 1 at $(x_1, ct_1)$ passes through $C_1$; where it meets worldline 2 the velocity of element 2 is $ct_2/(x_2 - C_2)$, which differs from $\beta_1$. The elements are not at rest relative to each other.</figcaption>
</figure>

Conversely, if every element has the same centre $(C, 0)$, a line $ct = \beta(x - C)$ through the centre meets every worldline at an event where that element's velocity is $\beta$, so all elements are at rest in a common frame. The interval from $(C, 0)$ to any event on the hyperbola of element $k$ is $(x - C)^2 - c^2t^2 = X_k^2$. Two events on a common line of simultaneity have the same $t'$, so in that frame element $k$ is at distance $X_k$ from the centre. The distance between elements $j$ and $k$ is therefore always $X_k - X_j$, which is condition 2.

!!! abstract "Theorem 12.3 (Born rigid motion)"
    A rigid body accelerates while keeping its proper length $L_0$ if and only if the hyperbolic worldlines of all its elements have the same centre. This common centre is the **Rindler horizon**. An element at distance $X$ from it has proper acceleration

    $$
    a = \frac{c^2}{X} .
    $$

Each element therefore has a different proper acceleration, depending on its position: the elements nearer the horizon accelerate harder. The distance $X$ and the acceleration $a$ are not independent variables; each is a function of the other. Once the reference point (the horizon) is fixed, the distance of each element from it is fixed, and with it that element's proper acceleration. A body whose elements move in this way accelerates without changing its proper length $L_0$: it satisfies Born's condition for rigid motion.

### Bell's paradox revisited

In Bell's spaceship paradox (§9) the two ships carried out the same acceleration programme. Their worldlines are therefore congruent hyperbolas shifted by $L_0$, with different centres, $C_1 \ne C_2$. On a line of simultaneity of the rear ship, the front ship's velocity differs from the rear ship's, so in the rear ship's rest frame the front ship is not at rest, and the proper distance between them cannot stay constant. That is why the thread between them breaks.

| motion | centres | proper distance |
|---|---|---|
| Born rigid motion | $C_1 = C_2$ | constant, $L_0$ |
| Bell's spaceships | $C_1 \ne C_2$ | grows, the thread breaks |

### The Rindler horizon

Let $(C, 0)$ be the common centre of all the elements of the body. The asymptote $x - C = ct$ through it is the worldline of a photon, at $45^\circ$. The Rindler horizon is in fact not only the centre but this whole boundary line.

!!! abstract "Proposition 12.4"
    No signal emitted from an event on or beyond the horizon, that is with $ct \ge x - C$, ever reaches the accelerating body, even if the signal is light.

!!! success "Proof"
    The fastest signal toward the body is light moving in the $+x$ direction. Emitted at $(x_e, ct_e)$, it follows $x = x_e + c(t - t_e)$, so $x - C - ct = x_e - C - ct_e \le 0$ at all times. An element with $X > 0$ is at $x - C = \sqrt{X^2 + c^2t^2} > ct$. The light is therefore always behind the element in space and never catches up. $\square$

<figure markdown>
  ![The Rindler horizon](images/rel-rindler-horizon.svg){ .tex-fig width="360" }
  <figcaption markdown="span">Figure 12.3. A rigid rod of proper length $L_0$ in Born rigid motion. All worldlines share the centre $(C, 0)$, and each line of simultaneity through it cuts the rod at the same length $L_0$. An element at distance $X$ has $a = c^2/X$. No signal from the shaded region $ct \ge x - C$, behind the horizon, reaches the rod.</figcaption>
</figure>

!!! info "Remark — black holes"
    This is like the reason a signal from a black hole, whose gravity is so strong that not even light escapes, cannot reach us across its event horizon. According to general relativity, acceleration and the acceleration due to gravity cannot be distinguished from each other (the equivalence principle, §11), and the mathematical form of the two situations is exactly the same.
