---
title: Placing the 5,475 marks
summary: How many marks each part of the body carries, the shapes that hold them, and the placing.
shots: 390-light-7-shroud
---
See [[the-shroud]].

@@ ^
**`SHROUD_N = 5475`**, the number of blows in St. Bridget's revelation, one mark each. **`SH_FRONT_X`**, **`SH_BACK_X`**, **`SH_Y`**: where the two figures stand on the 420 × 600 cloth.

@@ SH_ALLOC
**`SH_ALLOC`**: how many marks each part of the body carries. Most fall on the back (1,900) and the backs of the legs (995), from the scourging; then the chest, the front of the legs, the arms, the crown of thorns front and back, the face, shoulder, hands, feet and side. They add up to exactly 5,475.

@@ SHROUD_REGIONS
**`SHROUD_REGIONS`**: the parts grouped into what you can tap, each with a name, a line from the prayers, and the prayer it opens:

| One year | Prayer | Twelve years | Prayer |
|---|---|---|---|
| The crown of thorns | First | The Circumcision (loins) | First |
| The Holy Face | Second | The Mount of Olives (face) | Second |
| The hands and feet | Third | The Flogging (back, chest, arms, legs) | Third |
| The arms | Third | The Crowning of Thorns | Fourth |
| The wounded shoulder | Fourth | The Carrying of the Cross (shoulder) | Fifth |
| The scourging (chest, loins, back) | Twelfth | The Crucifixion (hands, feet) | Sixth |
| From head to foot (legs) | Tenth | The Piercing of His Side | Seventh |
| The pierced side | Fifteenth | | |

These pairings were chosen for the app from each prayer's words; they're easy to change here.

@@ SH_TORSO
**The body's shapes**, measured from the top of the head (x = 0 is the middle): the torso as a polygon with sloping shoulders, the arms and legs as **capsules** (a line with a thickness, `[x1, y1, x2, y2, radius]`). On the front the forearms fold across the body to the crossed hands, as on the Shroud; on the back they hang at the sides.

@@ shInPoly
**Three tests of "is this point inside?"**: [[shInPoly]] for the torso (the classic ray test: count how many edges a line from the point crosses; odd means inside), [[shEll]] for ellipses (head, face, hands, feet, side, shoulder: under 1 is inside), and [[shCap]] for capsules (the distance to the nearest point of the line, compared with the radius).

@@ SH_TEST
**`SH_TEST`**: each part's shape, built from those tests, and kept apart from its neighbours: the face stops where the crown begins, the chest leaves out the side wound and the forearms, the arms leave out the hands. The crown is a band around the head, cut off below the brow at the front, all the way round at the back.

@@ SH_BOX
**`SH_BOX`**: a rectangle around each part, so random points can be tried only where the part might be.

@@ SH_DOTS
**`SH_DOTS`**: every mark's position and part; **`SH_ORDER`**: the order they light in. Both are made the first time the Shroud is opened.

@@ shBuild
**`shBuild()`** places the marks. It uses its own random number generator (`mulberry32`, a well-known short one) started from a fixed seed, so the marks land in **exactly the same places on every phone, every time**: your Shroud never rearranges itself. For each part:
- try a random point in its box; keep it if it's inside the part and not too close to a mark already there (1.75 units on the crowded back and crown, 2.1 elsewhere). A grid of 2-unit cells means only nearby marks need checking;
- if a part is too crowded to fit its marks with that spacing, after many tries the spacing rule is dropped so the count is always exact.

Then the marks are shuffled (with the same generator) into **`SH_ORDER`**, so as days are prayed the lit marks are scattered over the whole body instead of filling it from the head down.
