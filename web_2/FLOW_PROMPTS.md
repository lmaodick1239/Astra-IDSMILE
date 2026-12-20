# Illustration direction

[Flow project](https://flow.google.com/project/43513321-dd62-49dd-98fd-f91159265dd8) · [Source sheets](source/flow) · [Trimmed art](assets/cels)

The supplied Mizuki, Mizuki V2, Kanade, Ena and Mafuyu images were the visual references. The production drawings come from Google Flow. The notes below describe the art direction and selections. They are summaries of the requests.

| Sheet | Direction and choice |
| --- | --- |
| 0 and 3 | Kanade with silver hair and headphones, Ena with a brown bob, Mafuyu with a purple ponytail. Separate the poses on green. Use the turning portraits in the school and train memories. |
| 4 and 7 | Give Mizuki a high side ponytail and a red bow. Pose one hand near the collar and another reaching out. The raised palm carries the tags and ribbon card. In the bridge, a loose negative lands briefly against the finger. |
| 5 and 6 | Seated figure and airborne stride, both fully framed. Use the seated profile on the train. |
| 1 and 2 | Windblown close-ups made the hair read as long and loose. These two drawings and the loose silhouette from sheet 7 are out of the playback list. |
| expressions and expressionsB | Match a laugh, an interrupted sentence and a quiet expression. Hold the head angle and eye spacing. The first sheet supplies the three transitions. |
| spring and friends | Four friends from behind under an imagined tree. Mizuki turns and points. Leave room for the branches and falling petals. |
| Mizuki crossing portrait | Regenerate Mizuki from the canonical `Mizuki.png` side-ponytail reference. Keep the high ponytail and red bow, close both eyes, and touch the rose ribbon at her chest. Use a flat green key background. The keyed crop is only used for the right-hand portrait in “Ena stays behind.” |
| train and rest | Three tired friends on the way home. Kanade leans to one side. Ena begins to wake. The train sheet supplies the shot. |

Each sheet is 1600 × 900. [prepare.py](source/prepare.py) removes the green matte, trims the transparent margins and builds the playback list. The 17 selected drawings use their original aspect ratios. The archive includes alternates so the selection can be revisited. [scenery.cjs](source/scenery.cjs) draws the places. [film.js](web/film.js) animates the props, lettering, gestures and camera.
