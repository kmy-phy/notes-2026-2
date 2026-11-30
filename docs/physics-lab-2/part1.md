---
title: "Part 1 — Fields, Induction and Optics (Experiments 1–6)"
---

<div class="lang-switch"><a class="on">English</a><a href="../part1-ko/">한국어</a></div>

<div class="running-head"><span>General Physics Lab II</span><span>Part 1 · Experiments 1–6</span></div>

# Part 1 — Fields, Induction and Optics { .part-title }

<p class="source-note">Lab manuals and the review session of 30 November 2026 · <a class="pdf-link" href="notes.pdf" download="Physics-Lab-II-Part-1.pdf">This part as PDF</a></p>

**In this part.** The six experiments of the first rotation: capacitors, electric field mapping, Faraday's law with a swinging coil, the magnetic fields of coils, the Michelson interferometer and Millikan's oil-drop experiment. Each experiment is summarised under the same five headings: purpose, theory, apparatus and procedure, analysis, and cautions. In the review session the instructor singled out Faraday's law and the Millikan experiment for a closer look; those discussions are written up in §3.6 and §6.6.

!!! quote "Conventions used in this part."
    - SI units throughout. $\mu_0 = 4\pi\times10^{-7}\ \mathrm{T\,m/A}$, $\varepsilon_0 = 8.85\times10^{-12}\ \mathrm{F/m}$, $e = 1.60\times10^{-19}\ \mathrm C$.
    - "Capstone" is the PASCO Capstone data-acquisition software; *Record*, *Highlight* (selection box), *Statistics* (mean), *Calculator* and *Area* are its tools.
    - A **Rotary Motion Sensor** measures an angle. Through a pulley and string, or a rack and pinion, it also measures a linear position.

---

## 1 Capacitors

<p class="lecture-tag">Capacitor Fundamentals · Series and Parallel Capacitors</p>

### 1.1 Purpose

Find out experimentally (a) how the capacitance of a parallel-plate capacitor depends on the plate area and on the plate spacing, and (b) how the equivalent capacitance depends on the number of identical capacitors connected in parallel or in series.

### 1.2 Theory

A capacitor stores charge $\pm Q$ on two conductors separated by an insulator. When a battery of voltage $V$ is connected, electrons are pushed onto one plate and pulled off the other until the potential difference between the plates equals $V$; the capacitor is then fully charged. The **capacitance** is the charge stored per volt, $C = Q/V$ (unit: farad, $1\ \mathrm F = 1\ \mathrm{C/V}$).

!!! abstract "Key formula 1.1 (Parallel-plate capacitor)"
    For plates of area $A$ separated by an insulator of thickness $d$ and dielectric constant $\kappa$,

    $$
    C = \frac{\kappa\varepsilon_0 A}{d}.
    $$

    So $C \propto A$ at fixed $d$, and $C \propto 1/d$ at fixed $A$.

!!! abstract "Key formula 1.2 (Equivalent capacitance)"
    In parallel the voltages are equal and the charges add; in series the charges are equal and the voltages add. Hence

    $$
    C_p = C_1 + C_2 + \cdots + C_n, \qquad \frac{1}{C_s} = \frac{1}{C_1} + \frac{1}{C_2} + \cdots + \frac{1}{C_n}.
    $$

    For $n$ identical capacitors $C$: $C_p = nC$ and $C_s = C/n$.

### 1.3 Apparatus and procedure

*Capacitor fundamentals.* Two sheets of aluminium foil with offset tabs, separated by sheets of paper and pressed flat under a heavy book, form the capacitor; a digital multimeter reads the capacitance in nF.

1. Area: measure $C$ and the foil dimensions, then fold both sheets to reduce the area by the same factor and measure again (five areas in all, one sheet of paper between the plates).
2. Spacing: with full-size foil, measure $C$ with 1, 2, 3, 4, 5 sheets of paper between the plates.

*Series and parallel.* Identical $100\ \mu\mathrm F$ capacitors are mounted on the AC/DC Electronics Laboratory board, and a multimeter measures the equivalent capacitance of 1–5 capacitors connected first in parallel, then in series.

### 1.4 Analysis

- Plot $C$ against $A$: a straight line through the origin, so $C \propto A$.
- Plot $C$ against the number of sheets: $C$ falls as the spacing grows, and $C$ against $1/(\text{sheets})$ is linear, so $C \propto 1/d$.
- Parallel: $C_p$ against $n$ is a line whose slope is the capacitance of one capacitor.
- Series: $C_s$ against $n$ decreases; $C_s$ against $1/n$ is a line whose slope is again the capacitance of one capacitor, the same slope as in the parallel graph.

### 1.5 Cautions

- The two foil sheets must not touch anywhere, and the book must press the layers flat without covering the tabs.
- Folded foil traps air and wrinkles, so the effective spacing is not exactly one sheet of paper; this is the main reason the data scatter.
- With polarised (electrolytic) capacitors, connect the COM lead of the meter to the negative lead of the capacitor.

!!! info "Remark — From the review"
    The instructor noted that this is known as an experiment in which accurate results are hard to obtain, yet many teams' data showed the proportional relationships quite clearly.

---

## 2 Electric Field Mapping

### 2.1 Purpose

Use the potential measured on conductive paper to draw the **equipotential lines** (isolines) around two electrode configurations, a dipole and a pair of parallel plates, and from them draw the **electric field lines**.

### 2.2 Theory

The field and the potential are related by $\vec E = -\nabla V$. Moving along an equipotential line does not change $V$, so no work is done by the field and $\vec E$ has no component along the line.

!!! abstract "Key formula 2.1 (Rules for field lines)"
    1. Field lines begin on positive charge and end on negative charge.
    2. The number of lines leaving (or arriving at) a charge is proportional to the charge, and their density shows the field strength.
    3. Field lines never cross.
    4. Field lines cross every equipotential line **at right angles**.
    5. Equipotential lines have no direction, but **field lines do**: they point from high potential to low potential.

The last rule was added by the instructor during the review: an equipotential line only marks where $V$ is constant, while a field line carries the direction of $\vec E$.

### 2.3 Apparatus and procedure

Conductive paper with electrodes drawn in conductive ink (a dipole of two 1-cm dots 10 cm apart; two 10-cm plates 8 cm apart), pinned to a cork board; an 18 V power supply set to 10 V DC; a digital multimeter whose COM lead is clipped to the negative electrode and whose other lead ends in a metal T-pin probe.

1. Touch the probe to the paper and search for points where the meter reads 1.0 V; mark them and join them into a smooth line labelled "1.0 V".
2. Repeat for 3.0, 5.0, 7.0 and 9.0 V. Search all around the electrodes, since an isoline may close on itself or leave the paper and re-enter elsewhere.
3. Repeat with the parallel-plate paper.

### 2.4 Analysis

Starting perpendicular to the positive electrode, draw an arrow that meets the next isoline at a right angle, then continue from isoline to isoline until the line reaches the negative electrode or the edge of the paper. Draw ten lines for the dipole, spaced evenly around the positive electrode. For the plates, draw seven of the ten lines from the inner face and three from the outer face, reflecting the larger charge density on the inner surfaces. Between the plates the isolines are nearly parallel and evenly spaced (a nearly uniform field); near the ends they bulge outward (the fringe field).

### 2.5 Cautions

- Touch the probe only to the solid black area of the paper, not to the printed grid marks.
- Never connect the supply terminals without a load (short circuit).
- A field line must leave and meet every surface and isoline at right angles; if it cannot, the isolines were drawn inaccurately.

---

## 3 Electromagnetic Induction: Faraday's Law

<p class="lecture-tag">Discussed in detail in the review</p>

### 3.1 Purpose

Measure the voltage induced in a coil (the induction wand) that swings like a pendulum through the gap of a magnet, and check Faraday's law and Lenz's law. Then compare the decrease in the pendulum's energy with the energy delivered to the circuit.

### 3.2 Theory

!!! abstract "Key formula 3.1 (Faraday's law for the coil)"
    A changing magnetic flux $\Phi_B$ through a coil of $N$ turns induces

    $$
    \mathcal E = -N\frac{d\Phi_B}{dt} = -NA\frac{dB}{dt},
    $$

    where the second equality holds if $B$ is uniform over the coil area $A$ and perpendicular to it. The 200 turns of the wand do not all have the same area, so $NA$ is replaced by the total area $\sum A_i \approx N\pi r_{\text{avg}}^2$ (to better than 2 %):

    $$
    \mathcal E = -N\pi r_{\text{avg}}^2\,\frac{dB}{dt}, \qquad \mathcal E_{\text{avg}} = -N\pi r_{\text{avg}}^2\,\frac{\Delta B}{\Delta t}.
    $$

    The wand's coil has inner diameter 1.9 cm and outer diameter 3.1 cm, so the average diameter is 2.5 cm and $r_{\text{avg}} = 0.0125\ \mathrm m$; $N = 200$.

**Lenz's law.** The induced current flows so that its own magnetic field opposes the change of flux that produced it. When the coil enters the field the flux increases, and when it leaves the flux decreases, so the induced voltage has opposite signs on entry and exit.

**Energy (Procedure C).** If the pendulum's centre of mass, a distance $d$ from the pivot, is released from angle $\theta_i$ and rises on the other side to $\theta_{f2}$ with the circuit closed (*loss run*) and to $\theta_{f3}$ with it open (*friction run*), the energy lost to electrical heating is

$$
\Delta U = mg(h_3 - h_2) = mgd\,(\cos\theta_{f2} - \cos\theta_{f3}).
$$

The friction run is there to subtract the energy lost at the pivot, so that what remains is only the energy taken by the current. The electrical energy is the area under the power–time curve,

$$
E = \int P\,dt, \qquad P = I^2(R + r) = \frac{V^2 (R + r)}{r^2},
$$

where $V$ is the voltage across the load resistor $r = 4.7\ \Omega$, $I = V/r$, and $R$ is the coil resistance. Conservation of energy predicts $E = \Delta U$.

### 3.3 Apparatus and procedure

Induction wand (200-turn coil at the end of a pendulum), variable-gap magnet (cylindrical magnets with square iron pole plates), **Magnetic Field Sensor**, **Voltage Sensor**, and a **Rotary Motion Sensor** at the pivot, which measures the swing angle for the loss and friction runs of Procedure C.

*Procedure A.*

1. With the pendulum held aside, tare the magnetic field sensor and probe the field between the pole plates: at the centre, about 0.5 cm from each edge, and outside the plates to find where the field drops to $0.001\ \mathrm T$. That distance marks the boundary of the region influenced by the magnet. Do this for plate separations 1.5 cm and 3.0 cm.
2. Time 10 oscillations to find the period (just over 1 s).
3. Pull the wand out beyond the zero-field point, record, release, and let it swing through the magnet and back. Label the runs "Strong Field" (1.5 cm gap) and "Weak Field" (3.0 cm gap), starting from the same position.

*Procedure B.* Tape the magnetic field sensor to the wand with its sensing point as near the coil centre as possible, set a 3 cm gap, and record $V(t)$ and $B(t)$ together on one graph. Capstone's Calculator defines

$$
\text{EMF} = 200 \times 3.14 \times r_{\text{ave}}^2 \times \frac{dB}{dt}, \qquad r_{\text{ave}} = \frac{0.025}{2}\ \mathrm m,
$$

from the measured field, so the EMF curve can be laid over the measured voltage.

*Procedure C.* Plug a $4.7\ \Omega$ resistor into the wand handle, find the mass and the pivot-to-centre-of-mass distance, release from $0.500\ \mathrm{rad}$ with the coil connected (loss run) and with the resistor plug turned round so the coil is open (friction run), and record the angle and the voltage.

### 3.4 Analysis

1. **Four peaks per second.** In the first second (one period) there are two positive and two negative peaks: the coil enters the field, leaves it on the other side, enters again on the way back and leaves again. Entry and exit give opposite polarity, so the direction of the voltage matters.
2. **Strong vs. weak field.** The amplitude of the pulses is visibly larger for the 1.5 cm gap.
3. **$\Delta B$ and $\Delta t$.** Use the interval from the moment the coil starts to enter the field (where $B \approx 0$ and the voltage starts to change) to the moment it sits at the centre of the gap. At the centre the flux is maximal, $d\Phi/dt = 0$, so the centre is where the voltage **crosses zero between the first two pulses**. Then $\Delta B = B_{\max}$, the centre value from Procedure A, and $\Delta t$ is read from the selection box to 0.01 s.
4. **Average EMF vs. mean voltage.** Compute $\mathcal E_{\text{avg}} = N\pi r_{\text{avg}}^2\,\Delta B/\Delta t$ and compare it with the mean of the measured voltage over the same interval (Highlight, then Statistics → Mean). Agreement between the two is the experimental check of Faraday's law.
5. **Lenz's law.** First fill in the table of predictions from theory (external field increasing or decreasing, positive or negative; direction of the induced field; induced current clockwise or counterclockwise; polarity of the voltage), then compare it with the signs of the measured peaks.
6. **Power curve.** For the loss run the $P$–$t$ graph has two humps close together, like a two-humped camel, with the first hump larger: these are the coil entering and leaving the field. The area under the pair (Capstone's Area tool) is the electrical energy, e.g. $0.0072\ \mathrm{W\,s} = 0.0072\ \mathrm J$. Compare it with $\Delta U$ from the loss and friction angles. The instructor asked everyone to carry out this calculation.

### 3.5 Cautions

- Drape the voltage-sensor leads over the rods so they exert no torque on the pendulum.
- Release from the same position (Procedure A) or the same angle, $0.500 \pm 0.005\ \mathrm{rad}$ (Procedure C), in every run.
- On the combined graph of Procedure B, read the voltage on the left axis and the magnetic field on the right axis.
- The resistances in Procedure C are so small that contact resistance matters. The coil is nominally $1.9\ \Omega$, but about $3.3\ \Omega$ is measured between its terminals, which is the value used for $R$ in the Calculator.

### 3.6 Discussion in the review

**Three averages.** Each team computed, from its own Procedure B data and in volts:

1. the average EMF from the magnetic field values, $N\pi r_{\text{avg}}^2\,\Delta B/\Delta t$, using the green $B$–$t$ curve;
2. the mean of the measured voltage over the interval, from the $V$–$t$ curve;
3. the mean of the calculated EMF curve over the same interval, from the black EMF–$t$ curve.

The interval is the one in §3.4: from the moment the coil enters the field to the moment it reaches the centre of the gap. The same $\Delta t$ must be used in all three. Quantities 1 and 2 may differ, since one is a model built from $B$ measured at a single point and the other is the voltage actually measured. Quantities 1 and 3, however, are mathematically the same:

$$
\frac{1}{t_2 - t_1}\int_{t_1}^{t_2} N\pi r_{\text{avg}}^2\,\frac{dB}{dt}\,dt = N\pi r_{\text{avg}}^2\,\frac{B(t_2) - B(t_1)}{t_2 - t_1}.
$$

So any difference between 1 and 3 comes from the inputs, such as which $\Delta B$ and which end points of the interval were used, not from the formula. The teams' values for 1 and 3 did differ, and the instructor left the reason as an open question for each team to settle.

**Why the EMF curve differs from the voltage curve.** Every team saw the same thing: compared with the measured voltage, the calculated EMF peaks are **higher and narrower**.

- One student suggested an internal voltage drop: the measured voltage is lower because part of the EMF is lost inside the circuit. The instructor agreed that such a drop exists.
- The instructor's main point was the model in the Calculator. It takes the field measured at the centre of the coil and treats it as **uniform over the whole coil area**. In reality, while the coil is entering the field, part of the coil is already inside the field and part is not, so the flux through the coil is changing even when the centre (where the sensor is) is still outside. The real voltage therefore starts earlier and lasts longer, while the calculated EMF sees nothing until the centre enters: the calculated peak is **narrower**.
- When the centre crosses the edge of the field, its field changes fastest. The model assigns this largest rate of change to **every part of the coil at once**, whereas in reality the other parts of the coil are changing less at that moment. So the calculated peak is **higher**.

In short, the coil is too large compared with the region over which the field changes, and this is the most important thing the comparison of the EMF and $V$ graphs shows.

---

## 4 Magnetic Fields of Coils

### 4.1 Purpose

Measure directly the magnetic field produced by a current in a single coil, a pair of Helmholtz coils and a solenoid, and compare it with theory.

### 4.2 Theory

!!! abstract "Key formula 4.1 (Fields of coils)"
    On the axis of a single coil of radius $R$ and $N$ turns carrying current $I$, at distance $x$ from its centre,

    $$
    B = \frac{\mu_0 N I R^2}{2\,(x^2 + R^2)^{3/2}}.
    $$

    For two coaxial coils a distance $d$ apart, with $x$ measured from the midpoint, the fields add:

    $$
    B = \frac{\mu_0 N I R^2}{2}\left\{\left[\left(x - \tfrac d2\right)^2 + R^2\right]^{-3/2} + \left[\left(x + \tfrac d2\right)^2 + R^2\right]^{-3/2}\right\}.
    $$

    The Helmholtz spacing $d = R$ makes the field between the coils very nearly uniform; at the midpoint

    $$
    B = \left(\frac45\right)^{3/2}\frac{\mu_0 N I}{R}.
    $$

    Inside a long solenoid with $n$ turns per unit length, $B = \mu_0 n I$, directed along the axis.

### 4.3 Apparatus and procedure

Two 500-turn field coils on a Helmholtz base, a solenoid (2920 turns), an optics track through the coils, the **Magnetic Field Sensor** (axial and perpendicular components), and a **Rotary Motion Sensor**. A thread tied to the field-sensor probe runs over the rotary-motion-sensor pulley to a 20 g hanging mass, so the rotary motion sensor records the **position of the probe** as it is slid along the track. Power comes from the 850 interface (15 V DC for the coils, about 100 mA for the solenoid).

1. *Single coil.* Put the probe at the coil centre, tare the field sensor and zero the rotary motion sensor there, then slide the probe from about 15 cm before the coil to 15 cm past it while recording.
2. *Helmholtz coils.* Mount the second coil a distance $R$ from the first, in series and with the current in the same sense; zero at the midpoint and scan as before.
3. *Other spacings.* Repeat with $d = 1.5R$ and $d = 0.5R$.
4. *Solenoid.* Move the probe inside the solenoid near its centre, from the axis to the windings and back, then draw it slowly out past the end.

### 4.4 Analysis

- Fit Key formula 4.1 as a user-defined curve, with $\mu_0$, $N$, $I$, $R$ entered and locked, and compare it with the measured axial field.
- At $d = R$ the field is flat around the midpoint; at $d = 1.5R$ it dips in the middle (two separate humps); at $d = 0.5R$ it forms a single, taller peak.
- In the solenoid the field is nearly the same everywhere near the centre; it falls to about half its central value at the ends and to nearly zero outside. Compare the mean central field with $\mu_0 n I$, with $n$ = 2920 / (measured length).
- On the axis the perpendicular component should be zero; a nonzero value means the probe is off the axis or tilted.

### 4.5 Cautions

- Measure the radius to the middle of the windings, and align the track so the probe passes through the coil centre.
- Tare the field sensor with the current off, and keep the probe pressed against the same side of the track during every scan.
- Turn the current off between runs so the coils do not heat up.

---

## 5 Michelson Interferometer

### 5.1 Purpose

Count the interference fringes that pass a reference mark as the optical path difference between the two arms changes, and use the count to measure the wavelength of the laser, the refractive index of air (by changing the pressure) and the refractive index of glass (by rotating a glass plate).

### 5.2 Theory

The beam splitter sends half the light to the movable mirror $M_1$ and half to the fixed mirror $M_2$; the two returning beams recombine on the screen. Because they come from the same source they are coherent, and the pattern of bright and dark rings depends on the difference of their optical path lengths.

<figure markdown>
  ![Michelson interferometer](images/lab-michelson.svg){ .tex-fig width="360" }
  <figcaption markdown="span">Figure 5.1. The Michelson interferometer. Moving $M_1$ by $d_m$ changes the path of that arm by $2d_m$.</figcaption>
</figure>

!!! abstract "Key formula 5.1 (Counting fringes)"
    Light travels to $M_1$ and back, so moving $M_1$ by $d_m$ changes the path by $2d_m$; each change of one wavelength moves the pattern by one fringe. If $N$ fringes pass,

    $$
    2d_m = N\lambda \quad\Longrightarrow\quad \lambda = \frac{2d_m}{N}.
    $$

    More generally, $N$ fringes pass whenever the optical path length of one arm changes by $N\lambda/2$.

**Refractive index of air.** In a medium of index $n$ the wavelength is $\lambda_0/n$. A vacuum cell of length $d$ in one arm is crossed twice, so it holds $2dn/\lambda_0$ wavelengths. Pumping it from pressure $P_i$ to $P_f$ changes this number by

$$
N = \frac{2d\,(n_i - n_f)}{\lambda_0} \quad\Longrightarrow\quad \frac{\Delta n}{\Delta P} = \frac{n_i - n_f}{P_i - P_f} = \frac{N\lambda_0}{2d\,(P_i - P_f)}.
$$

At low pressure $n$ is linear in $P$ with $n = 1$ in vacuum, so $n_{\text{atm}} = 1 + \dfrac{\Delta n}{\Delta P}\,P_{\text{atm}}$. (For comparison, $n = 1.000293$ at 0 °C and 1 atm.) Here $d = 3\ \mathrm{cm}$, and absolute pressure = atmospheric pressure − gauge reading.

**Refractive index of glass.** Rotating a glass plate of thickness $t$ by angle $\theta$ lengthens the path inside the glass. Writing the change of optical path, using Snell's law $\sin\theta = n\sin\phi$, isolating the square root and squaring (a term of order $(\lambda N/2)^2$ is dropped) gives

$$
n = \frac{\left(t - \frac{\lambda N}{2}\right)(1 - \cos\theta)}{t\,(1 - \cos\theta) - \frac{\lambda N}{2}}.
$$

The intermediate step is $\lambda N/2 = t\sqrt{n^2 - \sin^2\theta} + t\,(1 - n - \cos\theta)$.

### 5.3 Apparatus and procedure

Precision interferometer base with micrometer, movable and adjustable mirrors, beam splitter, compensator plate, an 18 mm lens to spread the beam, a screen, a laser, and the accessory set (rotating pointer, vacuum cell with hand pump, glass plate). No sensor is used: the fringes are counted **by eye**.

1. *Alignment.* Make the beam parallel to the base and reflect it from $M_1$ straight back into the laser; set the beam splitter at 45° and bring the two sets of spots on the screen together with the screws behind $M_2$; insert the lens to obtain circular fringes.
2. *Wavelength.* Turn the micrometer one full turn counter-clockwise and then to zero, set a reference mark on a fringe boundary, and turn slowly counter-clockwise, counting at least 20 fringes. One small micrometer division is $1\ \mu\mathrm m$ of mirror motion.
3. *Air.* Put the vacuum cell between the beam splitter and $M_1$, perpendicular to the beam. Count the fringes $N$ while pumping the air out (or letting it back in), and record $P_i$ and $P_f$.
4. *Glass.* Mount the glass plate on the rotating pointer, start at 0°, and count the fringes while rotating it through at least 5°.

### 5.4 Analysis

Compute $\lambda = 2d_m/N$ for three or more runs and average. For air, draw the $n$–$P$ line from the slope and read off $n_{\text{atm}}$. For glass, use the formula above; crown glass lies between 1.485 and 1.755.

### 5.5 Cautions

- **Backlash.** A micrometer turned back the other way slips a little before the mirror moves. Wind it one full turn counter-clockwise first and then turn only counter-clockwise while counting.
- Count many fringes and repeat several times: the uncertainty of a single count is spread over many fringes.
- When $\theta$ is small, $1 - \cos\theta$ is a difference of two nearly equal numbers; keep extra digits in the calculation.
- The pattern need not be symmetric or sharp; it is enough that maxima and minima are clearly distinct.

!!! info "Remark — From the review"
    The instructor recalled that this experiment is hard, because the fringes are counted by eye, but memorable, because it is rare to watch an interference pattern change so directly.

---

## 6 Millikan's Oil-Drop Experiment

<p class="lecture-tag">Discussed in detail in the review</p>

### 6.1 Purpose

Measure the falling speed of a charged oil drop with no field and its rising speed in an electric field, compute the charge on the drop, and see whether the charges of many drops are integer multiples of a single elementary charge $e$.

### 6.2 Theory

<figure markdown>
  ![Forces on an oil drop](images/lab-millikan.svg){ .tex-fig width="340" }
  <figcaption markdown="span">Figure 6.1. Forces on the drop at terminal speed: falling with no field (left) and rising in the field $E$ (right). Buoyancy is neglected.</figcaption>
</figure>

**Falling with no field.** The drop of mass $m$ feels gravity and air drag $kv$. Within milliseconds it reaches terminal speed $v_f$, moves uniformly, and the net force is zero:

$$
mg = kv_f. \tag{1}
$$

**Rising in a field.** With plate voltage $V$ and plate separation $d$ the field is $E = V/d$, and the drop moves up at terminal speed $v_r$:

$$
qE = mg + kv_r. \tag{2}
$$

Dividing (2) by (1) eliminates the unknown $k$:

$$
q = \frac{mg\,(v_f + v_r)}{E\,v_f} = \frac{mg\,d\,(v_f + v_r)}{V v_f}.
$$

**Mass from Stokes' law.** With $m = \frac43\pi a^3\rho$ for a sphere of radius $a$ and density $\rho$, and Stokes' law $k = 6\pi\eta a$ for a sphere in a fluid of viscosity $\eta$, equation (1) gives

$$
\tfrac43\pi a^3\rho g = 6\pi\eta a v_f \quad\Longrightarrow\quad a = \sqrt{\frac{9\eta v_f}{2\rho g}}.
$$

**Correction to the viscosity.** Stokes' law treats the drop as a rigid sphere and the air as a continuous fluid flowing smoothly around it, and it comes from balancing the viscous and inertial forces of that flow. The drops here are about a micrometre in radius, comparable to the mean free path of air molecules. Then the air can no longer be treated as a continuous fluid: individual molecules collide with the drop and that picture breaks down. So the viscosity is replaced by an effective one,

$$
\eta_{\text{eff}} = \eta\,\frac{1}{1 + \dfrac{b}{pa}},
$$

where $p$ is the air pressure and $b$ a constant. As $a$ becomes smaller, $b/(pa)$ grows and the factor $1/(1 + b/pa)$ becomes smaller; for large enough drops it is close to 1 and no correction is needed. Putting $\eta_{\text{eff}}$ into Stokes' law, $a^2(1 + b/pa) = 9\eta v_f/(2\rho g)$, a quadratic in $a$ whose positive root is

$$
a = \sqrt{\left(\frac{b}{2p}\right)^2 + \frac{9\eta v_f}{2\rho g}} - \frac{b}{2p}.
$$

!!! abstract "Key formula 6.1 (Charge on the drop)"

    $$
    q = \frac{4\pi}{3}\left[\sqrt{\left(\frac{b}{2p}\right)^2 + \frac{9\eta v_f}{2\rho g}} - \frac{b}{2p}\right]^3 \frac{\rho g\,d\,(v_f + v_r)}{V v_f}
    $$

    with $b = 8.22\times10^{-3}\ \mathrm{Pa\,m}$, $p = 101.3\times10^3\ \mathrm{Pa}$, $\rho = 886\ \mathrm{kg/m^3}$, $g = 9.80\ \mathrm{m/s^2}$, $\eta$ from the table of the viscosity of dry air against temperature, and $d$, $V$, $v_f$, $v_r$ measured. In the end only the two speeds $v_f$ and $v_r$ have to be measured for each drop; everything else is known or computed.

### 6.3 Apparatus and procedure

Millikan oil-drop apparatus (capacitor plates in a viewing chamber, halogen lamp, viewing scope with a reticle, thorium-232 ionisation source, thermistor), high-voltage DC supply, multimeter, atomiser with non-volatile oil.

1. Level the apparatus, measure the plate spacing (the plastic spacer) with a micrometer, focus the reticle and the lamp, and measure the thermistor resistance to get the chamber temperature (repeat about every 15 minutes).
2. Spray a few drops in with the ionisation lever at *Spray*, then set it to *Off*. Choose a drop that falls slowly (about 0.02–0.05 mm/s) with the plates grounded and rises when the voltage is applied.
3. Time the fall over 1.00 mm (or 0.5 mm) with no field, several times. One small reticle division is 0.1 mm.
4. Apply 500 V with the polarity that makes the drop rise, and time the rise over the same distance. Repeat at 450, 400, 350 and 300 V.

In our class the motion of the drop against the reticle scale was filmed with a phone, and the times were read from the video: the falling speed with no field and the rising speed with the field on.

### 6.4 Analysis

For each drop compute $a$, $m$ and $q$ from Key formula 6.1. The charges of different drops should cluster at integer multiples of $e = 1.60\times10^{-19}\ \mathrm C$. Changing the charge of the *same* drop with the ionisation source and finding again integer multiples is the strongest evidence that charge is quantised.

### 6.5 Cautions

- Choose slow drops: they carry few excess electrons and are easiest to time accurately. Avoid drops that are too bright or that respond too abruptly to a change of polarity.
- Spray as little oil as possible; too many drops make it impossible to follow one. Applying the voltage for a few seconds sweeps most drops out.
- The plate spacing enters directly through $E = V/d$, so measure it carefully, excluding the raised rim of the spacer.
- The chamber warms under the lamp, which changes $\eta$; measure the temperature periodically.
- Keep the room dark, the background behind the apparatus dark, and the apparatus free of drafts and vibration.

### 6.6 Discussion in the review

**Results.** This was one of the hardest experiments to reproduce. Some data were good, but quite a few teams obtained charges of 0.5, 1.5 or 2.5 times $e$, half-integer rather than integer multiples. The instructor watched the measurements and could not tell whether the cause was the measurement or the calculation, which was not checked; the experiment seems to need more time to be done properly.

**The final formula, taken apart.** Key formula 6.1 looks complicated, but apart from the two measured speeds every symbol is a number, a known constant ($b$, $p$, $\rho$, $g$, $d$, $V$) or something computed from the temperature ($\eta$). The structure is: (1) at terminal speed with no field, gravity balances the drag; (2) with the field, the electric force $qE$, $E = V/d$, balances gravity plus drag; (3) the mass is $\frac43\pi a^3\rho$, treating the drop as a sphere; (4) Stokes' law $k = 6\pi\eta a$ gives $a$; (5) the viscosity is corrected for very small drops. The derivation of Stokes' law itself is involved but not out of reach; interested students were encouraged to look it up.

**Speed as a function of time.** The instructor also worked out how the falling drop approaches terminal speed. Take downward as positive. Newton's second law with drag $kv$ is

$$
m\frac{dv}{dt} = mg - kv \quad\Longrightarrow\quad \frac{dv}{g - \frac km v} = dt.
$$

Integrating from rest ($v = 0$ at $t = 0$) to speed $v$ at time $t$,

$$
-\frac mk \ln\!\left(\frac{g - \frac km v}{g}\right) = t
\quad\Longrightarrow\quad \frac km v = g\left(1 - e^{-kt/m}\right),
$$

so

$$
v(t) = \frac{mg}{k}\left(1 - e^{-kt/m}\right) \;\xrightarrow{\;t\to\infty\;}\; \frac{mg}{k} = v_f .
$$

The time constant $m/k$ is tiny for an oil drop, which is why the drop is at terminal speed within milliseconds. Students were encouraged to practise this separation of variables.
