// Mamento data tables. Edit content here; the app logic lives in index.html.
// One row per line. Keep the quotes and commas as they are.

// ===== Wording shown in the app (one line per phrase; edit freely) =====
// Every phrase the app can show. One line per phrase.
// msg: quote on Today (one a day). enc: line under a finished habit icon. aff: Nourish line.
// hp: Today headline by progress (b nothing done, m some done, d all done).
// ha: after everything is done, by group (TONIGHT, TOMORROW, SELF-CARE), then the lines.
// low: low-energy day text. yln: line after a session (w workout, y yoga, p pelvic floor).
// wch: "What changed" check-in choices.
var TXT = {
  msg: [
    "Small steps add up to big change.",
    "No perfect week needed. Just show up.",
    "Slow and steady is still moving forward.",
    "You did something incredible. Be gentle.",
    "Ten good minutes still count.",
    "Rest days are part of the plan.",
    "You’re building strength for them too.",
    "Progress is quiet. Trust the days.",
    "One meal, one walk, one breath at a time.",
    "You are allowed to go slowly.",
    "Showing up tired still counts.",
    "The habit matters more than the pace.",
    "A missed day is a pause. Begin again.",
    "You’re not behind. You’re rebuilding.",
    "Fuel yourself like you’re worth it.",
    "Strong looks like showing up today.",
    "Small and steady wins. Keep going.",
    "Be as kind to you as to your babies.",
    "Every walk and meal is a vote for you.",
    "Not everything today. Just the next thing.",
    "Your pace is the right pace.",
    "Today is a fresh page.",
    "Start where you are, with what you have.",
    "Five minutes is better than none.",
    "You’ve done hard things before.",
    "Take the win, however small.",
    "Your body is still healing. Honor that.",
    "Breathe in slowly. You’ve got this.",
    "Good enough today is plenty.",
    "Progress, not perfection.",
    "You’re doing better than you think.",
    "Rest is productive.",
    "One good choice leads to the next.",
    "Be patient with the process.",
    "You’re getting stronger, even slowly.",
    "You showed up. That’s the hard part.",
    "Let today be gentle and still count.",
    "Sip water. Breathe. Keep going.",
    "You are more than your to-do list.",
    "Care for the one who cares for everyone.",
    "Every rep is a deposit in your future self.",
    "Your effort matters, seen or not.",
    "You can start again at any moment.",
    "Healing isn’t a straight line.",
    "Move a little. Feel a little better.",
    "Nourish yourself like you nourish them.",
    "Little by little, you’re getting stronger.",
    "Choose what feels doable today.",
    "You’re allowed to rest and still be on track.",
    "Celebrate the small stuff.",
    "Your future self says thank you.",
    "Trust your body. It knows how to heal.",
    "Today’s effort counts, no matter the size.",
    "Keep it simple. Keep it going.",
    "You’re not starting over. You’re continuing.",
    "Strong mamas rest too.",
    "Do what you can with what you’ve got.",
    "Be proud of the days you showed up.",
    "Joy counts as self-care.",
    "Take the stairs of progress one at a time.",
    "You’re making room for your well-being.",
    "It’s okay to ask for help.",
    "Your health matters as much as theirs.",
    "Gentle days build lasting strength.",
    "Notice what your body can do today.",
    "A short walk can change the whole day.",
    "You’re worth the time you give yourself.",
    "Hard days don’t erase your progress.",
    "Keep your promises to yourself.",
    "Your story is still being written.",
    "Make today a little easier on yourself.",
    "Let go of last week. Focus on today.",
    "You’re stronger than the sleepless nights.",
    "Small changes, big results over time.",
    "Be your own best cheerleader.",
    "Move with kindness, not punishment.",
    "Cheers to showing up again.",
    "You’re growing stronger with every breath.",
    "Take it one day at a time.",
    "Listen to your body. It’s talking.",
    "A good plate, a deep breath, a walk.",
    "You’re building a habit, not a deadline.",
    "Today you get to choose yourself.",
    "Fresh air helps. Even five minutes.",
    "Soft days count too.",
    "You don’t have to earn rest.",
    "Your body carried life. Be gentle with it.",
    "Doing something beats doing nothing.",
    "Every healthy meal is a gift to yourself.",
    "You’re creating a life you feel good in.",
    "Let progress be messy.",
    "Be here now. That’s enough.",
    "Nothing about this is a race.",
    "Steady hands, steady heart, steady steps.",
    "Make space for what makes you feel good.",
    "You are doing a hard job well.",
    "Stretch it out. Shake it off. Begin again.",
    "Chapter one isn’t chapter ten.",
    "Tiny habits, mighty results.",
    "Give yourself the grace you give others.",
    "Today’s plan: do a little, feel proud.",
    "Your body is on your team.",
    "Rise slowly. Move kindly.",
    "Even small movement is movement.",
    "You’re allowed to feel proud.",
    "Your needs matter too.",
    "Hydrate, move, rest, repeat.",
    "You’ve got more strength than you know.",
    "One more day of showing up.",
    "Great things take time.",
    "The best workout is the one you do.",
    "Keep the bar low and the kindness high.",
    "Protein first, and the rest follows.",
    "You’re showing them what strong is.",
    "Be gentle. Be consistent. Be you.",
    "It looks hard because it is. Keep going.",
    "Give today a quiet win.",
    "Progress hides in the ordinary days.",
    "Look how far you’ve already come.",
    "You’re a masterpiece in progress.",
    "Move because you love your body.",
    "Today you’re one step closer.",
    "Your pace belongs to you.",
    "Rebuild with patience.",
    "Every healthy choice stacks up.",
    "Make it small enough to say yes to.",
    "You are not too tired to begin gently.",
    "Good things come to those who show up.",
    "Be present with your body today.",
    "Even slow progress is progress.",
    "Take a moment. You’ve earned it.",
    "Choose consistency over intensity.",
    "You’ve got a strong heart and a strong will.",
    "Today’s effort is tomorrow’s energy.",
    "Your strength is real, even on weary days.",
    "Every day you try is a day you win.",
    "Self-care isn’t selfish.",
    "You are rebuilding with intention.",
    "Keep going. You’re closer than you think.",
    "Treat yourself with respect today.",
    "A good day, one small thing at a time.",
    "Your body deserves kindness.",
    "A calm mind helps a strong body.",
    "It’s okay to move slowly.",
    "Today is a good day to begin again.",
    "One deep breath, then the next thing.",
    "Keep it light. Keep it steady.",
    "Strength comes in quiet moments too.",
    "You’re doing the work, and it shows.",
    "Be proud of how you’re showing up.",
    "Give yourself credit.",
    "Every day is a chance to care for yourself.",
    "Doing your best looks different every day.",
    "Let your effort be enough.",
    "A walk can reset your mood.",
    "You’re building something lasting.",
    "Eat something good. Pause for you.",
    "Gentle movement is still movement.",
    "Trust the slow work.",
    "You’re stronger than yesterday.",
    "Show up for you like you do for them.",
    "You’ve survived every hard day so far.",
    "Healing takes time, and you’re giving it.",
    "Take pride in the small stuff.",
    "Your body is a work of wonder.",
    "Today’s goal: be kind to yourself.",
    "Rest now, rise later.",
    "Your health is a long game.",
    "Move your body, calm your mind.",
    "Slow mornings, steady days.",
    "Keep the promise you made to yourself.",
    "It all counts.",
    "You are enough, exactly as you are today.",
    "Bit by bit, you’re coming back to yourself.",
    "Make a little time for you today.",
    "Every effort builds on the last.",
    "You’re worth the effort.",
    "Do one thing for yourself today.",
    "Strong is built one day at a time.",
    "Be as patient as you’d be with a friend.",
    "You’ve got the courage to begin again.",
    "Trust the process, even when it’s slow.",
    "Take it easy and keep it going.",
    "A little each day adds up to a lot.",
    "You’re allowed to enjoy this.",
    "Be gentle with your expectations.",
    "Your body is doing its best.",
    "This is your time. Use it kindly.",
    "No motivation needed. Just a tiny start.",
    "Healthy habits grow quietly.",
    "Your best today is enough.",
    "Keep showing up. It’s working.",
    "One small win is all you need today.",
    "Stand tall. You’ve earned it.",
    "Even a short stretch helps.",
    "You’re doing something good for yourself.",
    "Look for the progress, not the perfection.",
    "Your strength shows in how you try.",
    "Go at your own speed.",
    "Choose the next small thing.",
    "A good day can start at any hour.",
    "Eat well, move gently, rest fully.",
    "It’s okay to have an off day.",
    "You’re making real change.",
    "Treat your body like a friend.",
    "Notice how you feel, not just numbers.",
    "Your effort today is a gift to tomorrow.",
    "You can do hard things gently.",
    "Every healthy habit starts with one day.",
    "Let your body lead the way.",
    "You’re not alone in this.",
    "One choice at a time, you’re changing.",
    "Even on slow days, you’re moving forward.",
    "Be curious about what feels good.",
    "Keep going at a pace you can keep.",
    "Today, choose to be proud of yourself.",
    "Your consistency is your superpower.",
    "Make peace with the pace.",
    "Moving forward counts, however slowly.",
    "You deserve care, too.",
    "Your daily effort adds up.",
    "Remember why you started.",
    "A little goes a long way.",
    "Let yourself feel the progress.",
    "You’re building a stronger, calmer you.",
    "Wake up and be kind to yourself.",
    "Small acts of care add up.",
    "Choose a version of today you can keep.",
    "You’re doing a lot. Add a little care for you.",
    "Strength is built in small, steady moments.",
    "Treat your body well. It’s done so much.",
    "Take a slow breath and begin.",
    "Your goals are worth the patience.",
    "Keep it kind. Keep it consistent.",
    "Look at you, still showing up.",
    "You’re creating your own rhythm.",
    "Today, let enough be enough.",
    "Slow progress still beats standing still.",
    "Care for yourself like it matters. It does.",
    "Give yourself permission to start small.",
    "A walk, a glass of water, a deep breath.",
    "You’re making a difference in your life.",
    "Believe in your slow, steady strength.",
    "This season is temporary. You’re not.",
    "Rest when needed. Move when you can.",
    "You’re a strong, capable person.",
    "No finish line, just the next good day.",
    "Be glad you showed up today.",
    "Be good to your body today.",
    "Hold your head high. You’re doing it.",
    "Gentle, steady, forward.",
    "Every day, you’re a little stronger.",
    "Make room for kindness and movement.",
    "You’re growing in ways the scale can’t see.",
    "Celebrate how your body feels.",
    "Let your day be simple.",
    "Go easy and go anyway.",
    "You’re working toward a stronger you.",
    "Today you can choose one good thing.",
    "Small steps, big heart.",
    "Your tenacity is beautiful.",
    "Each healthy choice feels good.",
    "You’re learning your body all over again.",
    "Do what you can, rest when you must.",
    "Be proud of how far you’ve come.",
    "Even a little effort moves the needle.",
    "Be your own safe place today.",
    "Your commitment is showing.",
    "Take time to feel strong.",
    "Remember to eat, drink and breathe.",
    "Keep going, one gentle day at a time.",
    "Habits form when you keep showing up.",
    "You’re doing this for you.",
    "Give your body a little love today.",
    "You’ve got this, even if it’s messy.",
    "Make healthy feel doable.",
    "Honor your effort.",
    "Your progress is personal and valid.",
    "Today is yours to shape.",
    "Stay with it. It’s building something.",
    "Take your time. There’s no rush.",
    "You’re worth every kind choice.",
    "Your energy is returning, bit by bit.",
    "Make today count in a small, kind way.",
    "Let your body feel loved today.",
    "You’re on a good path.",
    "Do what feels right today.",
    "Quiet effort is still effort.",
    "Consistency is kindness to your future self.",
    "You’re already doing the hard part.",
    "A little effort now feels good later.",
    "Lead with patience.",
    "Keep building. Keep believing.",
    "Stay curious, stay kind, stay moving.",
    "You’re stronger for what you’ve faced.",
    "Give yourself a high five.",
    "Just begin. You’ll find your rhythm.",
    "Love the body that carried you.",
    "You’ve got time, and you’re using it well.",
    "Keep goals gentle and your heart open.",
    "Another day to care for you.",
    "Tenderness is a form of strength.",
    "You’re re-learning how strong you are.",
    "Take it step by step and mile by mile.",
    "You’re doing amazing things, quietly.",
    "Nourish, move, rest, and be proud.",
    "Breathe deep. Move gently. Smile.",
    "You’re shaping a healthier you.",
    "Stay the course. It’s working.",
    "Do a little for your health today.",
    "Trust that small things matter.",
    "Today, put yourself on the list.",
    "Be a little braver than yesterday.",
    "You can’t pour from an empty cup.",
    "The work you do for yourself counts.",
    "A good habit is a gift you give daily.",
    "Let go of guilt. Pick up your water bottle.",
    "You’re in something beautiful.",
    "Strength grows where you give it time.",
    "Close the day proud of what you did.",
    "What you do for you helps them too.",
    "Notice something good about today.",
    "You’re allowed to take up space.",
    "Another day, another reason to be proud.",
    "Wherever you are is a fine place to start.",
    "You’re building a healthy life, day by day.",
    "Keep going. Your future self is cheering.",
    "Appreciate your body’s resilience.",
    "Peaceful progress is still progress.",
    "You’re doing it. Really.",
    "Let this year be about care, not perfection.",
    "End the day with kindness toward yourself.",
    "Your body keeps surprising you. Let it.",
    "A calm evening is part of the plan.",
    "Do the next kind thing for your body.",
    "Some days the win is just a walk.",
    "Caring for yourself creates energy.",
    "Savor your meal. You deserve to sit down.",
    "Your best changes daily, and that’s fine.",
    "Drop your shoulders. Unclench. Begin.",
    "You can be tired and still progress.",
    "Make this a day you move with love.",
    "Every morning is a clean start.",
    "Keep standards kind and habits steady.",
    "Stretch toward what you want, gently.",
    "Today’s task is simple: care for yourself.",
    "Look after your pelvic floor. It helps you.",
    "Breathe low and slow. Let your belly soften.",
    "You’re getting stronger from the inside out.",
    "Little by little becomes a lot.",
    "Let your routine hold you up on hard days.",
    "Your health journey is yours, and valid.",
    "Pause. Notice how far you’ve come.",
    "A gentle yes to yourself goes a long way.",
    "You are allowed to take it day by day.",
    "You’re worth showing up for.",
    "Keep momentum small and kindness big.",
    "Even a tiny plan beats no plan.",
    "Be open to feeling good today.",
    "Rest, refuel, return.",
    "You’re making steady, quiet progress.",
    "Take a deep breath, then the next step.",
    "Strong habits start with simple days.",
    "Welcome today with an open heart.",
    "One kind choice can turn the day around.",
    "Hold on to the good moments.",
    "Even the moon takes its time.",
    "You don’t have to be full to glow.",
    "The moon doesn’t rush its phases.",
    "Every phase counts, even the quiet ones.",
    "A new moon is where every cycle begins.",
    "You are allowed to wax and wane.",
    "Soft light still lights the way.",
    "Some nights are dim. The moon returns anyway.",
    "You are in a new phase, and that is okay.",
    "Be as patient with yourself as the moon is.",
    "Rest is part of the cycle.",
    "Not every day needs to be full.",
    "Small light, steady light.",
    "Growing a little, like the moon.",
    "The moon has phases. So do you.",
    "Slow and steady, like moonrise.",
    "Tonight, let the day go quiet.",
    "You are still glowing.",
    "A phase is not a finish line.",
    "New mother, new moon, new beginning.",
    "Let this phase be gentle.",
    "Your light looks different now, and it is lovely.",
    "Trust the phase you are in.",
    "Come back to yourself, like the tide."
  ],
  enc: [
    "That counts. Well done.",
    "Your body noticed.",
    "One more gentle win.",
    "You showed up. That's the hard part.",
    "Look at you go.",
    "Nice work, mama.",
    "Small and steady wins.",
    "You did that for you.",
    "Proud of you.",
    "That's one more in the bank.",
    "Good for you.",
    "You made time for yourself.",
    "Every bit adds up.",
    "Gentle and strong.",
    "Right on time.",
    "You're building something good.",
    "That took effort. Well done.",
    "A little care goes a long way.",
    "You're doing it.",
    "Another step forward.",
    "Nicely done.",
    "You earned a deep breath.",
    "Your future self says thanks.",
    "Still showing up. Love that.",
    "That's real progress.",
    "Soft day, strong effort.",
    "You kept your promise to yourself.",
    "Well done, one at a time.",
    "You're getting stronger.",
    "Healing happens like this.",
    "That was kind to your body.",
    "Doing great.",
    "You've got this.",
    "Quiet progress is still progress.",
    "Take a moment to enjoy that.",
    "Nice and easy. Just right.",
    "Well earned.",
    "You're on a good path.",
    "Keep that kindness going.",
    "That's a win.",
    "Good work, today's you.",
    "Your pace is the right pace.",
    "Feel that? That's strength.",
    "Beautifully done.",
    "Little by little, it counts.",
    "You did something good today.",
    "Rest easy. You did well.",
    "So glad you did that.",
    "A gentle yes to yourself.",
    "That one mattered.",
    "You're showing your body love.",
    "Steady as she goes.",
    "Lovely work.",
    "You're making it happen.",
    "That's how it's done.",
    "Strong, patient, you.",
    "One good thing at a time.",
    "Today is going well.",
    "You're allowed to feel proud.",
    "Nothing small about that.",
    "It all adds up.",
    "Thank you for caring for you.",
    "Great job, truly.",
    "You listened to your body.",
    "You came back to yourself.",
    "That was a good choice.",
    "Your effort shows.",
    "Another kind choice made.",
    "Done and done well.",
    "That deserves a pause.",
    "Feeling stronger already.",
    "Bit by bit, you're rebuilding.",
    "You moved the day forward.",
    "A good day in the making.",
    "You're doing it your way.",
    "Great follow-through.",
    "Your body is on your team.",
    "Calm and capable.",
    "You kept it simple. Nice.",
    "Yes. Just like that.",
    "That's self-care in action.",
    "You can be proud of that.",
    "Look what you did.",
    "Another one down, no rush.",
    "You make it look gentle.",
    "That was worth doing.",
    "Way to take care of you.",
    "Happy for you.",
    "Smooth and steady.",
    "You honored your plan.",
    "Good things come from this.",
    "You did your part today.",
    "A little win, a big deal.",
    "Showing up looks good on you.",
    "You're taking good care.",
    "That felt good, didn't it?",
    "Keep going at your pace.",
    "You're building a habit.",
    "Be proud, then rest.",
    "Well done, truly.",
    "You rose to it today.",
    "Quiet light is still light.",
    "Another bit of moonlight.",
    "You glowed today.",
    "Soft light, steady you.",
    "Small light counts.",
    "That lit up your day.",
    "Phases pass. You keep going."
  ],
  aff: [
    "You nourished yourself today.",
    "Your body asked for fuel and you listened.",
    "Feeding yourself is part of taking care of your baby.",
    "You gave your body what it needed today.",
    "Eating well today was a good choice.",
    "You made room for nourishment, and that matters.",
    "Your body is doing so much, and you fueled it.",
    "Good job taking care of you today.",
    "You showed up for yourself at the table.",
    "Fuel is not optional, and you made sure of it.",
    "Your body works hard, and today you backed it up.",
    "You put yourself on the list today.",
    "Nourishing yourself is a strong thing to do.",
    "You listened to your hunger, and that is a skill.",
    "Today you chose fuel over skipping.",
    "Your recovery is built on days like this.",
    "You gave your body something good to work with.",
    "Eating enough is a win.",
    "You took care of the person who takes care of everyone.",
    "A fed mom is a strong mom.",
    "You trusted your body today.",
    "Getting nourished counts as progress.",
    "You did not wait until you were running on empty.",
    "Your energy matters, and you protected it.",
    "Taking care of your needs takes care of your whole day.",
    "You made your body a priority today.",
    "Every meal is a little act of care.",
    "You honored what your body asked for.",
    "Your body is healing, and you gave it fuel.",
    "Feeding yourself well is part of getting stronger.",
    "Your needs are real, and you met them.",
    "You chose nourishment, and that is something to be proud of.",
    "Food is fuel, and you filled the tank.",
    "Look at you, taking good care of yourself.",
    "Some days your body needs more, and you gave it.",
    "You did the kind thing for your body today.",
    "Healing needs energy, and you made some.",
    "Your body thanks you for the fuel.",
    "You gave yourself the same care you give others.",
    "Eating enough takes courage and care, and you did both.",
    "You chose to be nourished, and that is a good thing.",
    "Your body is worth feeding well.",
    "You met your body with kindness today.",
    "Strong days start with good fuel, and you showed up.",
    "You fed yourself well today, and that is a big deal."
  ],
  hp: {
    "b": [
      "Ready when you are",
      "One small thing first",
      "Start with a sip",
      "Gentle start today",
      "A fresh day",
      "You've got this",
      "Begin anywhere",
      "Easy does it",
      "One step at a time",
      "Today is yours",
      "Start small, mama",
      "Take your time",
      "Let's begin gently",
      "New day, new start",
      "A fresh new moon",
      "New moon, new start"
    ],
    "m": [
      "Nice momentum",
      "Keep it going",
      "You're doing great",
      "You're moving, mama",
      "Steady and strong",
      "Look at you go",
      "Building momentum",
      "Making it happen",
      "Right on track",
      "Doing it, mama",
      "Every bit counts",
      "Wonderful progress",
      "You're in your flow",
      "Keep going, gently",
      "Moonlight minutes are next",
      "Waxing nicely"
    ],
    "d": [
      "All done, mama!",
      "You did it!",
      "Every task done!",
      "Day complete!",
      "Superstar mama!",
      "Beautifully done",
      "Today: conquered",
      "Rest, you earned it",
      "Full circle!",
      "Proud of you!",
      "What a day!",
      "Nailed it, mama!",
      "All checked off!",
      "Celebrate yourself!",
      "Full moon day. You showed up.",
      "Full moon, full heart"
    ]
  },
  ha: [
    [
      "TONIGHT",
      [
        "All done. Rest is part of recovery. Put your feet up.",
        "You finished today. Take a breath and be proud of yourself.",
        "Today is complete. Nothing more to do but rest.",
        "Every task done. You earned a quiet moment.",
        "Sit down with something warm to drink.",
        "You showed up today, and that is enough.",
        "Soak it in. You did what you set out to do.",
        "Let the rest of today be easy.",
        "Done for the day. Let someone take care of you, too.",
        "Look at what you did today. That is real progress.",
        "Let the evening glow softly. You earned it.",
        "Full moon day. Rest in it."
      ]
    ],
    [
      "TOMORROW",
      [
        "Sleep well. Tomorrow starts fresh.",
        "Set out your water bottle for tomorrow morning.",
        "Pick one thing to look forward to tomorrow.",
        "Lay out comfy clothes for a morning stretch.",
        "Prep a protein snack so tomorrow is easy.",
        "Tomorrow, start with a glass of water.",
        "Think of one small win to aim for tomorrow.",
        "Peek at tomorrow's list tonight so it feels familiar.",
        "Plan a short walk for tomorrow, even ten minutes.",
        "Keep tomorrow gentle. Same plan, one step at a time.",
        "Tomorrow the moon rises again, and so do you.",
        "Leave tomorrow a little room to glow."
      ]
    ],
    [
      "SELF-CARE",
      [
        "Take a few slow breaths. Your pelvic floor will thank you.",
        "Do something kind for yourself tonight.",
        "Get to bed early if you can. Healing happens while you sleep.",
        "Stretch your shoulders and jaw for a minute.",
        "Text a friend who gets it, or just say hi.",
        "Put the phone down for ten quiet minutes.",
        "A warm shower can be a reset. Take your time.",
        "Ask for help with one thing tomorrow.",
        "Notice three good things from today.",
        "Be as kind to yourself as you are to your baby.",
        "Step outside for a minute and look up if the sky is clear.",
        "Dim the lights early and let the day wind down."
      ]
    ]
  ],
  pl: [
    ["A new moon is where every cycle begins.","Start small. New moons always do.","Gentle beginnings are still beginnings.","Foundation days, one quiet step at a time."],
    ["Growing a little each week, like the moon.","Half lit and rising. Keep going.","You are building, and it shows.","Build days: steady light, steady you."],
    ["Nearly full. Steady wins this.","Almost at the full moon. You are strong.","Strength grows in quiet light too.","Stay with it. The full moon is close."],
    ["Full moon steady. Keep what you built.","You carry your own light now.","Maintenance is full moon, every month.","Hold your glow. Rest when you need to."]
  ],
  low: [
    "Just the basics today: water, a snack, five slow breaths.",
    "Keep it small. One easy thing is enough today.",
    "Be gentle with yourself. Rest counts."
  ],
  yln: {
    "w": [
      "Strong and steady, mama.",
      "You showed up for you today.",
      "Every rep counts.",
      "Your body is getting stronger."
    ],
    "y": [
      "Be proud of that.",
      "You made time for you today.",
      "Nice and gentle.",
      "Your body thanks you."
    ],
    "p": [
      "You gave your body some care.",
      "Slow and steady counts.",
      "Rest is part of recovery.",
      "Showing up is the work."
    ]
  },
  wch: [
    "More energy",
    "Slept better",
    "Less back pain",
    "Walked farther",
    "Clothes fit",
    "Lifted easier"
  ]
};

// ===== Walk ideas: [text, steps]. Time shown = steps / 100, rounded =====
var WIDEAS = [
  {
    "id": "home",
    "n": "At home",
    "ic": "home",
    "l": [
      ["Pace the hallway while the baby naps",600],
      ["Dance with the baby for one song",400],
      ["Walk laps while you’re on a call",800],
      ["March in place during a show",500],
      ["Walk to every room and back, twice",300],
      ["Pace the kitchen while the kettle boils",150],
      ["Take a lap of the house before each feed",250],
      ["Walk while you listen to a podcast",1000],
      ["Bounce and walk the baby to calm them",500],
      ["Pace while you fold laundry",400],
      ["Walk laps during a commercial break",200],
      ["Pace while you brush your teeth",200],
      ["Walk circles while the microwave runs",100],
      ["Walk to every window in the house",150],
      ["Put things away one trip at a time",300],
      ["Walk up and down the stairs once",200],
      ["Dance to a favorite song while you cook",400],
      ["Pace while the coffee brews",150],
      ["Eat a snack standing and walking",200],
      ["Walk laps during tummy time",500],
      ["Take a lap when you finish a task",250],
      ["Walk the hallway with a warm drink",300],
      ["Sing a song while you walk in circles",400],
      ["Walk to the farthest bathroom",100],
      ["Take a walking break between chores",500],
      ["Pace while you plan your day",400],
      ["Walk a figure eight around the kitchen island",250],
      ["Call a friend and walk through your home",900],
      ["Listen to a voice message while walking laps",500],
      ["Pace while the bath fills",200],
      ["Take a lap before you sit to nurse or feed",150],
      ["Walk while dinner cooks",600],
      ["Walk a slow hallway lap and breathe",300],
      ["Put one thing away every time you pass it",200],
      ["Take a slow lap with a glass of water",200],
      ["March in place while you wash dishes",300],
      ["Replay a favorite song and walk the whole time",500],
      ["Pace while you read a short article",400],
      ["Walk around the house after each meal",600],
      ["Walk the hallway while the baby plays",500],
      ["Walk laps while a short laundry cycle runs",600],
      ["Stroll through the house with the baby in a carrier",800],
      ["Walk and tidy one room for five minutes",400],
      ["Pace while you wait for a video call to start",150],
      ["Take a lap every time the baby smiles at you",150],
      ["Take a five minute lap after sitting for half an hour",500],
      ["Walk the long way to the other side of the house",100],
      ["Walk while you watch the baby play on the floor",400],
      ["Dance gently for one song",450],
      ["End the day with one slow lap",300]
    ]
  },
  {
    "id": "baby",
    "n": "With the baby",
    "ic": "baby",
    "l": [
      ["Stroller loop around the block",1500],
      ["Baby-wear and walk the yard",1000],
      ["Walk to the mailbox and back",300],
      ["Walk the baby to sleep",700],
      ["Take the stroller to the end of the street and back",1200],
      ["Walk laps in the driveway with the stroller",600],
      ["Stroll the baby around the cul-de-sac",1000],
      ["Walk the stroller to a neighbor’s house and back",900],
      ["Walk the baby in a carrier while you tidy",600],
      ["Take the baby out for fresh air and a lap",800],
      ["Walk the stroller while the baby naps",1500],
      ["Take a morning stroll after the first feed",1200],
      ["Take an evening stroll to wind down",1200],
      ["Walk the stroller to the corner store",1400],
      ["Walk the stroller around a nearby park",2000],
      ["Walk the baby while singing a song",500],
      ["Carry the baby and pace the room until calm",400],
      ["Walk the stroller up and down the sidewalk",800],
      ["Take a baby and stroller loop after lunch",1000],
      ["Bounce and walk through the house with the baby",500],
      ["Walk the stroller to the library",1800],
      ["Take a walk to show the baby the trees",700],
      ["Walk the baby to a window and name what you see",150],
      ["Stroller walk with a podcast in one ear",1500],
      ["Take a stroller walk with a friend",1800],
      ["Walk the stroller around a parking lot loop",700],
      ["Walk the stroller through the neighborhood",1600],
      ["Do a backyard lap with the baby on your hip",400],
      ["Walk the stroller to see the neighbor’s garden",900],
      ["Take the baby for a sunset stroll",1200],
      ["Do a stroller loop before the next feed",900],
      ["Walk the stroller to the end of the block and back twice",1500],
      ["Walk the baby in the carrier around the store",1000],
      ["Walk the baby around the playground",800],
      ["Walk the stroller on a quiet side street",1200],
      ["Do a lap of the building with the stroller",700],
      ["Walk the stroller up one hill",900],
      ["Walk the stroller out to say hi to the neighbors",700],
      ["Walk a slow lap with the baby on your chest",400],
      ["Walk the baby through the garden",500],
      ["Walk the stroller to the bus stop and back",1100],
      ["Take the baby for a short walk when they’re fussy",700],
      ["Walk the stroller to the farmers market",1600],
      ["Take the baby to pick up the mail",300],
      ["Take a long stroll with a warm drink",1700],
      ["Walk the baby around the block in the carrier",1100],
      ["Take the stroller along the trail",2000],
      ["Wake-up walk with the baby",900],
      ["Take a rainy day stroll under the cover",1000],
      ["Walk with the baby until you reach your favorite spot",1300]
    ]
  },
  {
    "id": "out",
    "n": "Out and about",
    "ic": "out",
    "l": [
      ["Park far from the store door",400],
      ["Take the stairs",300],
      ["Walk a loop of the store first",600],
      ["Walk the whole length of the grocery aisle before shopping",500],
      ["Park at the back of the lot",400],
      ["Walk to a coffee shop instead of driving",1500],
      ["Walk a lap around the building at an appointment",300],
      ["Walk while you wait for a pickup order",300],
      ["Take a lap around the waiting room",150],
      ["Walk to your next errand if it’s close",1000],
      ["Walk the long way to the car",150],
      ["Walk a lap of the mall before you shop",1200],
      ["Carry one bag at a time to the car",150],
      ["Walk the length of the pharmacy aisles",300],
      ["Walk a loop around the school pick-up lot",400],
      ["Walk to the post office",1200],
      ["Return the cart to the far corral",200],
      ["Walk around the library stacks",500],
      ["Walk the farmers market twice",1200],
      ["Walk a lap while the kids’ activity runs",1000],
      ["Walk a block while your order is made",300],
      ["Take the long way to the restroom",150],
      ["Walk the hallway at the doctor’s office",200],
      ["Take a lap around the community center",400],
      ["Walk the whole home goods store",1500],
      ["Do a lap around the garden center",800],
      ["Walk the outdoor mall loop",1500],
      ["Walk to pick up lunch",1200],
      ["Walk the long way around the block at pickup",600],
      ["Take the stairs to the second floor",250],
      ["Take the farthest elevator and walk",150],
      ["Walk the aisle of a thrift store",900],
      ["Walk the hallway while you wait for a visit",300],
      ["Walk to a nearby bus stop and back",1000],
      ["Take a walk before your appointment",800],
      ["Walk around the building after your appointment",500],
      ["Do a quick lap in the parking garage",400],
      ["Walk to the pharmacy instead of driving",1000],
      ["Take a lap around the playground while waiting",500],
      ["Walk to the corner and back before getting in the car",300],
      ["Park a block away on purpose",700],
      ["Walk the long way to the restaurant",500],
      ["Walk a lap outside while you wait for a table",400],
      ["Take a stroll after dinner out",900],
      ["Walk laps at the kids’ practice field",1200],
      ["Walk the trails at the park",2000],
      ["Walk the store’s outdoor section",400],
      ["Walk laps at the pool while the kids swim",500],
      ["Walk the terminal while you wait to board",1500],
      ["Walk a lap while the car is washed",400]
    ]
  },
  {
    "id": "sun",
    "n": "Outside",
    "ic": "sun",
    "l": [
      ["Walk to a nearby park and back",1500],
      ["Walk the block with a coffee",900],
      ["Step outside and loop the yard",500],
      ["Walk to the end of the street and back",800],
      ["Walk a sunny loop around the neighborhood",1500],
      ["Water the garden, then take a lap",300],
      ["Walk barefoot on the grass for a few minutes",400],
      ["Walk a few minutes in the morning sun",600],
      ["Walk and listen to the birds",800],
      ["Take a lap around the park pond",1500],
      ["Walk a favorite trail",2500],
      ["Walk after dinner while it’s still light",1400],
      ["Take a lap and check the mail",300],
      ["Walk to a neighbor’s mailbox and back",500],
      ["Walk a lap around the block before bed",900],
      ["Walk while the sun comes up",900],
      ["Walk to watch the sunset",1300],
      ["Take a walk in the first snow",900],
      ["Take a short walk in light rain",700],
      ["Walk around a local lake",2500],
      ["Take a walk and notice five green things",800],
      ["Take a walk and notice five sounds",800],
      ["Walk to a bench and sit for one minute, then walk back",1000],
      ["Take a lap around the neighborhood park",1500],
      ["Walk to a nearby café",1800],
      ["Walk a loop on a quiet street",1200],
      ["Take the long way home",800],
      ["Walk the garden path twice",300],
      ["Take a slow walk with a friend",2000],
      ["Take a lap at the track",1400],
      ["Pick flowers on a short walk",600],
      ["Walk to a nearby tree and back",400],
      ["Walk to the neighbor’s yard and wave",500],
      ["Take a lap around the community garden",700],
      ["Walk and breathe in the fresh air",600],
      ["Walk to a nearby viewpoint",1500],
      ["Take a walk before breakfast",800],
      ["Take a walk at lunchtime",1000],
      ["Walk a loop around your building",600],
      ["Walk to the dog park and watch the dogs",1500],
      ["Take a walk while you call your mom",1200],
      ["Take a walk with a podcast",1500],
      ["Walk a favorite loop",1600],
      ["Walk to the nearest crosswalk and back",300],
      ["Take a few laps around the patio",300],
      ["Walk the sidewalk in front of your house",300],
      ["Walk to a nearby playground",1300],
      ["Walk after a rain to see the puddles",700],
      ["Take a walk and stop to stretch halfway",1000],
      ["Walk a trail loop at your own pace",2200]
    ]
  }
];

// ===== Food: protein ideas, ingredient table, serving sizes, goal defaults =====
var PID = {
  "bf": [
    ["2 scrambled eggs","2 eggs",12,180],
    ["Greek yogurt with berries","¾ cup",15,150],
    ["Cottage cheese with fruit","½ cup",12,130],
    ["Egg and cheese toast","1 slice",16,260],
    ["Protein oats","1 cup",15,300],
    ["Peanut butter toast","2 tbsp",8,290],
    ["Breakfast burrito","1 small",18,330],
    ["Yogurt parfait with nuts","1 cup",17,280],
    ["Protein smoothie","1 glass",20,250],
    ["2 hard-boiled eggs","2 eggs",12,140],
    ["Veggie omelet","2 eggs",14,220],
    ["Cottage cheese on toast","1 slice",13,200],
    ["Chia pudding with milk","1 cup",10,230],
    ["Turkey sausage patties","2 patties",12,160],
    ["Egg muffins","2 muffins",12,170],
    ["Overnight oats with yogurt","1 jar",16,320],
    ["Ricotta on toast","1 slice",10,220],
    ["Avocado toast with egg","1 slice",9,280],
    ["Smoked salmon on a bagel thin","1 bagel",15,290],
    ["Tofu scramble","½ cup",12,170],
    ["Banana with peanut butter","2 tbsp",9,290],
    ["Protein pancakes","2 small",14,240],
    ["Egg and spinach wrap","1 wrap",14,240],
    ["Greek yogurt with granola","¾ cup",14,260],
    ["Milk with high-protein cereal","1 bowl",13,220],
    ["Breakfast quesadilla","½ tortilla",15,300],
    ["Kefir smoothie","1 cup",11,180],
    ["Almond butter oatmeal","1 cup",10,320],
    ["Egg and cheese cup","1 cup",14,190],
    ["Yogurt with hemp seeds","1 tbsp",17,190],
    ["Ham and cheese roll-ups","2 slices",13,180],
    ["Sweet potato and egg hash","1 cup",11,230],
    ["Cottage cheese pancakes","2 small",15,230],
    ["Peanut butter oat bites","3 bites",8,240],
    ["Egg salad on toast","1 slice",13,260],
    ["Soy milk smoothie","1 glass",10,200],
    ["Skyr with fruit","¾ cup",17,140],
    ["Bean and egg tacos","2 small",16,320],
    ["Whole-grain toast with ricotta","1 slice",11,210],
    ["Protein waffle","1 waffle",12,220],
    ["Turkey bacon and egg","2 strips, 1 egg",13,180],
    ["Quinoa breakfast bowl","1 cup",11,260],
    ["Milk and a hard-boiled egg","1 cup, 1 egg",14,220],
    ["Peanut butter yogurt dip with apple","¼ cup",11,230],
    ["Lox and cream cheese toast","1 slice",13,250],
    ["Cheese omelet","2 eggs",16,270],
    ["Tuna and egg toast","1 slice",18,270],
    ["Edamame and egg bowl","½ cup",15,210],
    ["Greek yogurt smoothie","1 glass",18,230],
    ["Egg white scramble","4 whites",15,90]
  ],
  "sn": [
    ["Greek yogurt cup","170 g",17,120],
    ["Cottage cheese with fruit","½ cup",12,130],
    ["2 string cheese sticks","2 sticks",12,160],
    ["Edamame","1 cup",17,190],
    ["Beef jerky","1 oz",9,80],
    ["Peanut butter on apple slices","2 tbsp",8,260],
    ["Hard-boiled eggs","2 eggs",12,140],
    ["Roasted chickpeas","½ cup",7,180],
    ["Turkey roll-ups","3 slices",13,90],
    ["Almonds","¼ cup",7,200],
    ["Hummus with veggies","¼ cup",5,110],
    ["Protein bar","1 bar",15,200],
    ["Tuna pouch with crackers","1 pouch",17,130],
    ["Cheese and whole-grain crackers","1 oz",8,190],
    ["Trail mix with nuts","¼ cup",6,180],
    ["Greek yogurt with honey","¾ cup",14,150],
    ["Cottage cheese with tomatoes","½ cup",12,110],
    ["Pistachios","¼ cup",6,170],
    ["Peanut butter banana","2 tbsp",9,290],
    ["Milk, a tall glass","1 cup",8,120],
    ["Kefir","1 cup",10,110],
    ["Pumpkin seeds","¼ cup",9,180],
    ["Deli turkey and cheese","2 slices each",14,170],
    ["Skyr cup","1 cup",17,130],
    ["Egg salad on cucumber","½ cup",10,150],
    ["Baby bell cheeses","2 cheeses",10,140],
    ["Soy milk","1 cup",7,100],
    ["Tofu cubes with soy sauce","½ cup",10,90],
    ["Tuna salad on crackers","4 crackers",12,170],
    ["Protein yogurt drink","1 bottle",15,150],
    ["Cheddar cubes","1 oz",7,110],
    ["Peanuts","¼ cup",9,210],
    ["Sunflower seed butter on toast","1 slice",7,210],
    ["Greek yogurt dip with pretzels","¼ cup",7,150],
    ["Edamame hummus on crackers","¼ cup",6,160],
    ["Smoked salmon on cucumber","2 oz",11,90],
    ["Rice cake with peanut butter","1 cake, 1 tbsp",5,130],
    ["Cottage cheese on rice cakes","½ cup",13,180],
    ["Protein pudding","1 cup",15,140],
    ["Mixed nuts and cheese","¼ cup, 1 oz",13,300],
    ["Cheese quesadilla slice","½ tortilla",9,180],
    ["Chocolate milk","1 cup",8,190],
    ["Lupini beans","½ cup",13,100],
    ["Roasted edamame","¼ cup",13,130],
    ["Ricotta with berries","½ cup",14,190],
    ["Tuna on avocado half","½ pouch",10,200],
    ["Boiled egg and cheese","1 egg, 1 oz",13,180],
    ["Greek yogurt smoothie shot","1 cup",12,130],
    ["Peanut butter protein balls","2 balls",8,200],
    ["Seaweed and tuna","1 pouch",17,120],
    ["Turkey meatball","2 meatballs",10,140],
    ["Black bean dip with chips","¼ cup",5,160],
    ["Whey protein in milk","1 scoop",25,230]
  ],
  "me": [
    ["Rotisserie chicken","3 oz",22,140],
    ["Chicken salad wrap","1 wrap",24,380],
    ["Tuna melt","1 sandwich",26,390],
    ["Turkey and cheese sandwich","1 sandwich",24,370],
    ["Egg fried rice","1 cup",14,330],
    ["Chicken and rice bowl","1 bowl",28,420],
    ["Lentil soup","1 cup",14,230],
    ["Black bean quesadilla","½ tortilla",15,320],
    ["Salmon fillet","4 oz",25,230],
    ["Burrito bowl with beans","1 bowl",20,480],
    ["Chili","1 cup",20,290],
    ["Chicken noodle soup","1 bowl",16,240],
    ["Tofu stir-fry","1 cup",18,290],
    ["Shrimp tacos","2 tacos",20,300],
    ["Baked chicken thigh","1 thigh",20,240],
    ["Ground turkey and veggies","4 oz",22,220],
    ["Turkey meatballs with pasta","4 meatballs",26,420],
    ["Egg sandwich","1 sandwich",16,340],
    ["Greek chicken pita","1 pita",26,390],
    ["Bean and cheese burrito","1 burrito",18,380],
    ["Tuna salad sandwich","1 sandwich",22,350],
    ["Chicken Caesar salad","1 bowl",30,390],
    ["Pulled chicken sandwich","1 sandwich",25,400],
    ["Chickpea curry with rice","1 cup",14,360],
    ["Sheet-pan chicken and veggies","1 plate",30,380],
    ["Lentil and rice bowl","1 cup",16,340],
    ["Cottage cheese and veggie plate","1 cup",24,220],
    ["Beef and bean tacos","2 tacos",22,420],
    ["Turkey chili","1 cup",22,260],
    ["Salmon salad","1 bowl",25,340],
    ["Tofu and veggie curry","1 cup",16,310],
    ["Chicken quesadilla","½ tortilla",20,340],
    ["Rotisserie chicken and potatoes","1 plate",28,380],
    ["Shrimp fried rice","1 cup",18,340],
    ["Edamame noodle bowl","1 bowl",20,360],
    ["Hard-boiled egg salad plate","2 eggs",16,260],
    ["Baked cod","4 oz",20,120],
    ["Pork tenderloin and veggies","4 oz",24,220],
    ["Stuffed sweet potato with beans","1 potato",14,320],
    ["Bean and rice bowl","1 cup",12,330],
    ["Chicken lettuce wraps","3 wraps",22,240],
    ["Beef stew","1 bowl",22,300],
    ["Tuna pasta salad","1 cup",20,360],
    ["Eggs and toast plate","2 eggs, 1 toast",16,290],
    ["Chicken and veggie soup","1 bowl",18,220],
    ["Salmon rice bowl","1 bowl",26,440],
    ["Turkey burger","1 patty",24,330],
    ["Veggie and egg frittata","1 slice",14,230],
    ["Peanut noodles with tofu","1 cup",17,380],
    ["Slow-cooker pulled pork","3 oz",22,230],
    ["Cheese tortellini with chicken","1 cup",26,420],
    ["Chickpea salad sandwich","1 sandwich",14,330]
  ],
  "qk": [
    ["Protein shake","1 shake",25,160],
    ["Greek yogurt cup","170 g",17,120],
    ["2 string cheese sticks","2 sticks",12,160],
    ["Tuna pouch","1 pouch",17,90],
    ["Beef jerky","1 oz",9,80],
    ["Rotisserie chicken","3 oz",22,140],
    ["Deli turkey","3 oz",16,90],
    ["Hard-boiled eggs","2 eggs",12,140],
    ["Cottage cheese cup","½ cup",12,110],
    ["Protein bar","1 bar",15,200],
    ["Skyr cup","1 cup",17,130],
    ["Chicken bites, pre-cooked","3 oz",20,130],
    ["Edamame, frozen","1 cup",17,190],
    ["Protein yogurt drink","1 bottle",15,150],
    ["Cheese stick and almonds","1 stick, ¼ cup",13,240],
    ["Tuna and crackers kit","1 kit",15,180],
    ["Peanut butter squeeze pack","2 tbsp",8,190],
    ["Milk carton","1 cup",8,120],
    ["Kefir bottle","1 cup",10,110],
    ["Chocolate milk","1 cup",8,190],
    ["Packaged egg bites","2 bites",12,190],
    ["Smoked salmon pack","2 oz",11,90],
    ["Pre-cooked sausage links","2 links",10,180],
    ["Lupini beans","½ cup",13,100],
    ["Baby bell cheeses","2 cheeses",10,140],
    ["Roasted chickpeas","½ cup",7,180],
    ["Whey in a shaker","1 scoop",25,120],
    ["Single-serve hummus and pita","1 cup",7,200],
    ["Cheese and salami snack pack","1 pack",12,220],
    ["Tofu snack pack","½ cup",10,90],
    ["Almond butter pouch","2 tbsp",7,200],
    ["Rotisserie chicken wrap","1 wrap",22,330],
    ["Turkey and cheese slice","3 slices",14,170],
    ["Pistachios","¼ cup",6,170],
    ["Greek yogurt tube","2 tubes",8,90],
    ["Protein pudding cup","1 cup",15,140],
    ["Canned chicken on crackers","3 oz",18,180],
    ["Canned salmon pouch","3 oz",17,120],
    ["Sardines on toast","1 can",20,270],
    ["Black beans, ready-to-eat cup","½ cup",8,110],
    ["Cottage cheese, single-serve","1 cup",14,110],
    ["Tuna salad cup","1 cup",14,180],
    ["Peanuts","¼ cup",9,210],
    ["Soy milk box","1 cup",7,100],
    ["Cheese crisps","1 oz",13,150],
    ["Egg salad cup","1 cup",12,190],
    ["Veggie burger patty, microwaved","1 patty",12,130],
    ["Protein oatmeal cup","1 cup",10,180],
    ["Turkey jerky","1 oz",10,80],
    ["Mini protein pancakes","3 pancakes",10,170],
    ["Pumpkin seeds","¼ cup",9,180],
    ["Instant lentil soup cup","1 cup",9,160]
  ]
};

// Ingredients, one row each. Columns: 0 names (| separated), 1 kcal, 2 protein g, 3 carbs g, 4 fat g, 5 fiber g (all per 100 g),
// 6 grams per cup (0 = none), 7 grams per piece (0 = none), 8 "k" canned or "c" cooked (or ""), 9 and 10 starting amount and unit.
var ING = [
  ["all purpose flour|plain flour|flour",364,10.3,76.3,1,2.7,125,0,"",0.25,"cup"],
  ["whole wheat flour|wholemeal flour",340,13.2,72,2.5,10.7,120,0,"",0.25,"cup"],
  ["bread flour",361,12,72.5,1.7,2.4,127,0,"",0.25,"cup"],
  ["almond flour|almond meal",600,22,22,50,10,96,0,"",0.25,"cup"],
  ["cornmeal",362,8.1,76.9,3.9,7.3,157,0,"",0.25,"cup"],
  ["cornstarch|corn starch",381,0.3,91.3,0.1,0.9,128,0,"",1,"tbsp"],
  ["rolled oat|oat|oatmeal",379,13.2,67.7,6.5,10.1,81,0,"",0.5,"cup"],
  ["white rice|rice",365,7.1,80,0.7,1.3,185,0,"",0.25,"cup"],
  ["brown rice",370,7.9,77.2,2.9,3.5,190,0,"",0.25,"cup"],
  ["quinoa",368,14.1,64.2,6.1,7,170,0,"",0.25,"cup"],
  ["pasta|spaghetti|macaroni|penne|noodle",371,13,74.7,1.5,3.2,105,0,"",2,"oz"],
  ["whole wheat bread",252,12.5,42.7,3.5,6,0,32,"",1,"piece"],
  ["white bread|bread",265,9,49,3.2,2.7,0,28,"",1,"piece"],
  ["bread crumb|breadcrumb",395,13.4,72,5.3,4.5,108,0,"",0.25,"cup"],
  ["granulated sugar|white sugar|sugar",387,0,100,0,0,200,0,"",1,"tbsp"],
  ["brown sugar",380,0.1,98,0,0,213,0,"",1,"tbsp"],
  ["powdered sugar|confectioners sugar|icing sugar",389,0,99.8,0,0,120,0,"",1,"tbsp"],
  ["honey",304,0.3,82.4,0,0.2,340,0,"",1,"tbsp"],
  ["maple syrup",260,0,67,0.1,0,315,0,"",1,"tbsp"],
  ["molasses",290,0,74.7,0.1,0,337,0,"",1,"tbsp"],
  ["butter",717,0.9,0.1,81.1,0,227,14,"",1,"tbsp"],
  ["olive oil",884,0,0,100,0,216,0,"",1,"tbsp"],
  ["coconut oil",892,0,0,99.1,0,218,0,"",1,"tbsp"],
  ["vegetable oil|canola oil|cooking oil|oil",884,0,0,100,0,218,0,"",1,"tbsp"],
  ["margarine",717,0.2,0.7,80.7,0,227,0,"",1,"tbsp"],
  ["shortening",884,0,0,100,0,205,0,"",1,"tbsp"],
  ["lard",902,0,0,100,0,205,0,"",1,"tbsp"],
  ["mayonnaise|mayo",680,1,0.6,75,0,220,0,"",1,"tbsp"],
  ["whole milk|milk",61,3.2,4.8,3.3,0,244,0,"",1,"cup"],
  ["skim milk|nonfat milk|fat free milk",34,3.4,5,0.1,0,245,0,"",1,"cup"],
  ["2 percent milk|low fat milk",50,3.3,4.8,2,0,245,0,"",1,"cup"],
  ["buttermilk",40,3.3,4.8,0.9,0,245,0,"",1,"cup"],
  ["heavy cream|whipping cream|double cream|cream",340,2.8,2.8,36.1,0,238,0,"",1,"tbsp"],
  ["half and half",131,3.1,4.3,11.5,0,242,0,"",2,"tbsp"],
  ["sour cream",198,2.4,4.6,19.4,0,230,0,"",2,"tbsp"],
  ["cream cheese",342,6,5.5,34,0,232,0,"",2,"tbsp"],
  ["greek yogurt",97,9,4,5,0,245,0,"",0.75,"cup"],
  ["nonfat greek yogurt",59,10.2,3.6,0.4,0,245,0,"",0.75,"cup"],
  ["yogurt",61,3.5,4.7,3.3,0,245,0,"",0.75,"cup"],
  ["cheddar cheese|cheddar|cheese",403,24.9,1.3,33.1,0,113,0,"",1,"oz"],
  ["part skim mozzarella",254,24.3,2.8,15.9,0,112,0,"",1,"oz"],
  ["mozzarella",300,22.2,2.2,22.4,0,112,0,"",1,"oz"],
  ["parmesan",431,38.5,4.1,28.6,0,100,0,"",1,"tbsp"],
  ["cottage cheese",98,11.1,3.4,4.3,0,226,0,"",0.5,"cup"],
  ["ricotta",174,11.3,3,13,0,246,0,"",0.25,"cup"],
  ["egg white",52,10.9,0.7,0.2,0,243,33,"",1,"piece"],
  ["egg yolk",322,15.9,3.6,26.5,0,243,17,"",1,"piece"],
  ["egg",143,12.6,0.7,9.5,0,243,50,"",1,"piece"],
  ["chicken breast",120,22.5,0,2.6,0,140,174,"",4,"oz"],
  ["chicken thigh",121,19.7,0,4.1,0,140,100,"",1,"piece"],
  ["chicken",120,22.5,0,2.6,0,140,174,"",4,"oz"],
  ["ground beef|beef mince|hamburger",254,17.2,0,20,0,226,0,"",4,"oz"],
  ["ground turkey",148,19.7,0,7.7,0,226,0,"",4,"oz"],
  ["salmon",208,20.4,0,13.4,0,0,0,"",4,"oz"],
  ["tuna",116,25.5,0,0.8,0,0,0,"",4,"oz"],
  ["shrimp|prawn",85,20.1,0,0.5,0,0,0,"",4,"oz"],
  ["tofu",144,15.8,4.3,8.7,2.3,252,0,"",3,"oz"],
  ["black bean",341,21.6,62.4,1.4,15.5,194,0,"",0.25,"cup"],
  ["canned bean|kidney bean",91,6,16.6,0.3,6.9,170,0,"",0.5,"cup"],
  ["chickpea|garbanzo",378,20.5,63,6,12.2,200,0,"",0.25,"cup"],
  ["lentil",352,24.6,63.4,1.1,10.7,192,0,"",0.25,"cup"],
  ["peanut butter",588,25,20,50,6,258,0,"",2,"tbsp"],
  ["almond butter",614,21,19,56,10,250,0,"",2,"tbsp"],
  ["almond",579,21.2,21.6,49.9,12.5,143,0,"",1,"oz"],
  ["walnut",654,15.2,13.7,65.2,6.7,117,0,"",1,"oz"],
  ["pecan",691,9.2,13.9,72,9.6,109,0,"",1,"oz"],
  ["peanut",567,25.8,16.1,49.2,8.5,146,0,"",1,"oz"],
  ["cashew",553,18.2,30.2,43.9,3.3,137,0,"",1,"oz"],
  ["chia seed|chia",486,16.5,42.1,30.7,34.4,170,0,"",1,"tbsp"],
  ["flax seed|flaxseed|flax",534,18.3,28.9,42.2,27.3,168,0,"",1,"tbsp"],
  ["sunflower seed",584,20.8,20,51.5,8.6,140,0,"",1,"oz"],
  ["shredded coconut|coconut flake|coconut",660,6.9,23.7,64.5,16.3,80,0,"",2,"tbsp"],
  ["chocolate chip|chocolate",479,4.2,63.1,30,5.9,170,0,"",1,"tbsp"],
  ["dark chocolate",598,7.8,45.9,42.6,10.9,170,0,"",1,"oz"],
  ["cocoa powder|cocoa",228,19.6,57.9,13.7,33.2,86,0,"",1,"tbsp"],
  ["banana",89,1.1,22.8,0.3,2.6,225,118,"",1,"piece"],
  ["apple",52,0.3,13.8,0.2,2.4,125,182,"",1,"piece"],
  ["blueberry",57,0.7,14.5,0.3,2.4,148,0,"",1,"cup"],
  ["strawberry",32,0.7,7.7,0.3,2,152,0,"",1,"cup"],
  ["raspberry",52,1.2,11.9,0.7,6.5,123,0,"",1,"cup"],
  ["orange juice",45,0.7,10.4,0.2,0.2,248,0,"",1,"cup"],
  ["orange",47,0.9,11.8,0.1,2.4,180,131,"",1,"piece"],
  ["lemon juice",22,0.4,6.9,0.2,0.3,244,0,"",1,"tbsp"],
  ["lemon",29,1.1,9.3,0.3,2.8,244,58,"",1,"piece"],
  ["avocado",160,2,8.5,14.7,6.7,150,150,"",0.5,"piece"],
  ["raisin",299,3.1,79.2,0.5,3.7,145,0,"",0.25,"cup"],
  ["date",277,1.8,75,0.2,6.7,147,24,"",1,"piece"],
  ["tomato paste",82,4.3,18.9,0.5,4.1,262,0,"",1,"tbsp"],
  ["tomato sauce",24,1.2,5.3,0.3,1.5,245,0,"",0.25,"cup"],
  ["tomato",18,0.9,3.9,0.2,1.2,180,123,"",1,"piece"],
  ["onion",40,1.1,9.3,0.1,1.7,160,110,"",1,"piece"],
  ["garlic",149,6.4,33,0.5,2.1,136,3,"",1,"piece"],
  ["sweet potato",86,1.6,20.1,0.1,3,133,130,"",1,"piece"],
  ["potato",77,2,17.5,0.1,2.2,150,173,"",1,"piece"],
  ["carrot",41,0.9,9.6,0.2,2.8,128,61,"",1,"piece"],
  ["broccoli",34,2.8,6.6,0.4,2.6,91,0,"",1,"cup"],
  ["spinach",23,2.9,3.6,0.4,2.2,30,0,"",1,"cup"],
  ["bell pepper|pepper",31,1,6,0.3,2.1,149,119,"",1,"piece"],
  ["zucchini",17,1.2,3.1,0.3,1,124,196,"",1,"piece"],
  ["mushroom",22,3.1,3.3,0.3,1,70,0,"",1,"cup"],
  ["celery",16,0.7,3,0.2,1.6,101,40,"",1,"piece"],
  ["pea",81,5.4,14.5,0.4,5.7,145,0,"",0.5,"cup"],
  ["cauliflower",25,1.9,5,0.3,2,107,0,"",1,"cup"],
  ["cabbage",25,1.3,5.8,0.1,2.5,70,0,"",1,"cup"],
  ["applesauce",42,0.2,11.3,0.1,1.2,244,0,"",0.5,"cup"],
  ["pumpkin puree|pumpkin",34,1.1,8.1,0.3,2.9,245,0,"",0.5,"cup"],
  ["coconut milk",197,2,2.8,21.3,0,226,0,"",0.25,"cup"],
  ["almond milk",15,0.6,0.3,1.2,0.2,240,0,"",1,"cup"],
  ["broth|stock",4,0.6,0.4,0.1,0,240,0,"",1,"cup"],
  ["ketchup",101,1,27.4,0.1,0.3,240,0,"",1,"tbsp"],
  ["soy sauce",53,8.1,4.9,0.6,0.8,255,0,"",1,"tbsp"],
  ["vinegar",18,0,0,0,0,239,0,"",1,"tbsp"],
  ["hummus",166,7.9,14.3,9.6,6,246,0,"",2,"tbsp"],
  ["jam|jelly",250,0.4,65,0.1,1,320,0,"",1,"tbsp"],
  ["black bean|kidney bean|pinto bean|navy bean|cannellini bean|white bean|bean",91,6,16.6,0.3,6.9,172,250,"k",0.5,"cup"],
  ["chickpea|garbanzo",139,7,22.5,2.8,6.4,164,250,"k",0.5,"cup"],
  ["lentil",116,9,20.1,0.4,7.9,198,250,"k",0.5,"cup"],
  ["tuna",116,25.5,0,0.8,0,0,140,"k",3,"oz"],
  ["white rice|rice",130,2.7,28.2,0.3,0.4,158,0,"c",1,"cup"],
  ["brown rice",123,2.7,25.6,1,1.6,195,0,"c",1,"cup"],
  ["pasta|spaghetti|macaroni|penne|noodle",158,5.8,30.9,0.9,1.8,140,0,"c",1,"cup"],
  ["quinoa",120,4.4,21.3,1.9,2.8,185,0,"c",1,"cup"],
  ["chicken breast|chicken",165,31,0,3.6,0,140,0,"c",4,"oz"],
  ["black bean|kidney bean|pinto bean|bean",132,8.9,23.7,0.5,8.7,172,0,"c",0.5,"cup"],
  ["chickpea|garbanzo",164,8.9,27.4,2.6,7.6,164,0,"c",0.5,"cup"],
  ["lentil",116,9,20.1,0.4,7.9,198,0,"c",0.5,"cup"],
  ["oatmeal|oat",71,2.5,12,1.5,1.7,234,0,"c",1,"cup"],
  ["sweet potato",90,2,20.7,0.2,3.3,200,130,"c",1,"piece"],
  ["potato",93,2.5,21.2,0.1,2.2,156,173,"c",1,"piece"]
];

var DV = {
  "acc": "#4f8062",
  "acc2": "#7b5aa0",
  "c1": "#4f7fae",
  "c2": "#c2623b",
  "c3": "#c78f1f",
  "logo1": "#4f8062",
  "logo2": "#7b5aa0",
  "logoSize": 32,
  "fs": 16,
  "rc": 14,
  "rb": 10,
  "pad": 14,
  "mw": 560,
  "font": "Figtree",
  "pg": 120,
  "cg": 1800,
  "cb": 180,
  "ft": 60,
  "fb": 25,
  "s0": 4600,
  "sinc": 500,
  "scap": 8000,
  "pw": 4,
  "msg": 1,
  "walkwk": 1,
  "prot": 1
};

// ===== Evening wind-down steps (WDS standard, WDC C-section) =====
var WDS = [
  {
    "n": "Belly breathing",
    "h": "",
    "b": [
      "Lie flat. One hand on your chest, one on your belly.",
      "Breathe in through your nose for 4. Your belly rises, your chest stays still.",
      "Breathe out through your mouth for 8. Your belly falls fully."
    ],
    "c": [["Breathe in",4,1.18,0],["Breathe out",8,1,0]]
  },
  {
    "n": "Lying twist",
    "h": "Go gently. Stop if anything pulls or hurts.",
    "b": [
      "Lie flat. Pull your right knee to your chest, then let it fall across to the left.",
      "Right arm out to the side. Turn your head right. Breathe deeply.",
      "Hold 30 seconds, then switch sides. Keep going."
    ],
    "c": [
      ["Right knee to the left",30,1.06,14,1],
      ["Left knee to the right",30,1.06,-14,1]
    ]
  },
  {
    "n": "Belly massage",
    "h": "Go gently. Stop if anything pulls or your belly domes.",
    "b": [
      "Lie flat. Both palms on your belly, just below your ribs.",
      "Press gently. Slowly move your hands along your large intestine: up the right side, across the top, down the left side.",
      "Repeat 15 times."
    ],
    "c": [
      ["Up the right side",4,1.1,0],
      ["Across the top",4,1.1,0],
      ["Down the left side",4,1,0]
    ]
  }
];

var WDC = [
  {
    "n": "Knee rocks",
    "h": "Go gently. Stop if anything pulls or hurts.",
    "b": [
      "Wait until your provider has cleared you. Lie on your back, knees bent, feet flat. A pillow under your knees is fine.",
      "Let both knees drop a small way to one side, then the other. Only as far as feels easy, with no pull at your incision.",
      "Switch every 30 seconds. Keep going."
    ],
    "c": [
      ["Knees to the right",30,1.06,14,1],
      ["Knees to the left",30,1.06,-14,1]
    ]
  },
  {
    "n": "Belly massage",
    "h": "Go gently. Stay above your incision.",
    "b": [
      "Lie flat. Both palms on your upper belly, well above your incision.",
      "Use light touch only. Slowly move up the right side, then across the top. Stop before you reach the hip bone. Never press on or near your incision.",
      "Repeat 10 times. Skip it if your incision is sore, red or leaking, and call your provider."
    ],
    "c": [
      ["Up the right side",4,1.1,0],
      ["Across the top",4,1.1,0],
      ["Ease off above the scar",4,1,0]
    ]
  }
];

// ===== Moves, yoga and plans =====
var MVSTEPS = [
  [
    ["kettlebell glute bridge","glute bridge"],
    [
      "Lie on your back, knees bent, feet hip-width apart. Hold the bell on your hip bones.",
      "Breathe in to get ready. Breathe out and press through your heels to lift your hips.",
      "Stop when your hips and knees make a line. Ribs stay down, glutes do the work.",
      "Breathe in at the top. Lower slowly, one bone at a time."
    ]
  ],
  [
    ["single-leg kettlebell bridge"],
    [
      "Set up like a two-leg bridge, bell on your hip bones. Lift one foot off the floor.",
      "Breathe out and press through the other heel to lift your hips.",
      "Keep your hips level. Do not let one side drop or your back arch.",
      "Lower slowly. Finish all reps, then switch legs."
    ]
  ],
  [
    ["banded bridge with abduction"],
    [
      "Lie on your back, knees bent, with a band just above your knees.",
      "Press your knees out into the band and keep them there.",
      "Breathe out and lift your hips. Hold 2 seconds and keep breathing.",
      "Lower slowly with the knees still pressing out."
    ]
  ],
  [
    ["kettlebell hip thrust"],
    [
      "Sit on the floor with your upper back against a bench or couch. Bell on your hip bones, feet flat.",
      "Breathe out and drive through your heels to lift your hips.",
      "At the top your shins are straight up and down and your ribs are down. Hold 1 second.",
      "Lower with control and breathe in at the bottom."
    ]
  ],
  [
    ["kettlebell goblet squat to chair","squat to a chair","chair squats"],
    [
      "Stand in front of a chair, feet shoulder-width apart. Hold the bell close to your chest.",
      "Breathe in. Sit your hips back and bend your knees until you lightly touch the chair.",
      "Knees stay in line with your toes. Chest stays tall.",
      "Breathe out and press through your whole foot to stand up."
    ]
  ],
  [
    ["kettlebell goblet squat"],
    [
      "Stand with feet shoulder-width apart. Hold the bell close to your chest.",
      "Breathe in. Sit your hips back and bend your knees.",
      "Go down only as far as you can keep your heels down and chest tall.",
      "Breathe out and press through your whole foot to stand up."
    ]
  ],
  [
    ["incline push-up","low-incline push-up","push-up"],
    [
      "Place your hands on a counter, bench or the floor, a little wider than your shoulders. Body in one straight line.",
      "Breathe in and bend your elbows to lower your chest toward your hands.",
      "Keep your belly flat. If it domes, use a higher surface.",
      "Breathe out and press away from the surface."
    ]
  ],
  [
    ["wall push-ups"],
    [
      "Stand an arm's length from the wall. Hands on the wall at shoulder height, a little wider than your shoulders.",
      "Breathe in and bend your elbows to bring your chest toward the wall.",
      "Keep your body in one straight line.",
      "Breathe out and press back to the start."
    ]
  ],
  [
    ["supported kettlebell row"],
    [
      "Stand beside a bench or sturdy chair. Rest one hand on it and hinge forward with a flat back.",
      "Let the bell hang under your shoulder.",
      "Breathe out and pull your elbow up toward your hip.",
      "Breathe in and lower slowly. Finish all reps, then switch sides."
    ]
  ],
  [
    ["single-arm kettlebell row"],
    [
      "Stand with your feet hip-width apart and hinge forward with a flat back. Rest your free hand on your thigh or a bench.",
      "Let the bell hang under your shoulder.",
      "Breathe out and pull your elbow up toward your hip.",
      "Breathe in and lower slowly. Finish all reps, then switch sides."
    ]
  ],
  [
    ["kettlebell bent-over row"],
    [
      "Hold the bell with both hands. Hinge forward with a flat back and soft knees.",
      "Let the bell hang below your chest.",
      "Breathe out and pull your elbows toward your hips.",
      "Breathe in and lower slowly. Keep your back flat."
    ]
  ],
  [
    ["dead bug"],
    [
      "Lie on your back with knees over hips and arms up. Press your low back gently into the floor.",
      "Breathe in to get ready. Breathe out and slowly lower the opposite arm and leg.",
      "Go only as far as your low back stays flat and your belly stays flat.",
      "Return to the start and switch sides."
    ]
  ],
  [
    ["bird dog"],
    [
      "Start on hands and knees, hands under shoulders and knees under hips. Keep your spine long.",
      "Breathe out and slide one leg straight back. Keep your hips level.",
      "Hold 2 seconds and keep breathing.",
      "Return with control and switch sides."
    ]
  ],
  [
    ["bird dog, legs only"],
    [
      "Start on hands and knees, hands under shoulders and knees under hips.",
      "Breathe out and slide one leg straight back. Do not let your trunk move.",
      "Hold 2 seconds and keep breathing.",
      "Return with control and switch sides."
    ]
  ],
  [
    [
      "kettlebell deadlift",
      "kettlebell suitcase deadlift",
      "kettlebell romanian deadlift",
      "hip hinge"
    ],
    [
      "Stand with feet hip-width apart. Hold the bell in front of you or at your side.",
      "Breathe in. Push your hips back with a flat back and a soft bend in your knees.",
      "Lower the bell along your legs until you feel your hamstrings stretch.",
      "Breathe out and push your hips forward to stand tall."
    ]
  ],
  [
    ["kettlebell halo"],
    [
      "Stand tall and hold the bell upside down at your chest, close to your body.",
      "Breathe normally. Circle the bell slowly around your head.",
      "Keep your ribs down and do not lean back.",
      "Do half the circles one way, then switch direction."
    ]
  ],
  [
    ["kettlebell floor press","single-arm kettlebell floor press"],
    [
      "Lie on your back, knees bent, feet flat. Hold the bell by your chest with your elbow on the floor.",
      "Breathe out and press the bell straight up.",
      "Keep your belly flat and your ribs down.",
      "Breathe in and lower until your elbow touches the floor."
    ]
  ],
  [
    ["single-arm kettlebell press"],
    [
      "Stand tall and hold the bell at your shoulder.",
      "Breathe out and press it straight up by your ear.",
      "Keep your ribs down and do not arch your back.",
      "Breathe in and lower to your shoulder. Finish all reps, then switch sides."
    ]
  ],
  [
    ["banded side steps","banded lateral walk","side steps"],
    [
      "Put a light band above your knees. Stand with feet hip-width apart and a small bend in your knees.",
      "Step one foot out to the side, keeping tension on the band.",
      "Bring the other foot in without letting your knees fall inward.",
      "Take all the steps one way, then walk back the other way."
    ]
  ],
  [
    ["side-lying clamshell","banded clamshell","clamshells"],
    [
      "Lie on your side with knees bent and feet together. Add a band above your knees if it says banded.",
      "Breathe out and open your top knee like a clamshell. Keep your feet together.",
      "Do not let your hips roll back.",
      "Lower slowly. Finish all reps, then switch sides."
    ]
  ],
  [
    ["kettlebell reverse lunge"],
    [
      "Stand tall, holding a wall or chair with one hand and the bell in the other.",
      "Breathe in and step one foot back.",
      "Lower until both knees are bent, with your front knee over your ankle.",
      "Breathe out and press through your front foot to stand. Finish all reps, then switch sides."
    ]
  ],
  [
    ["kettlebell split squat"],
    [
      "Stand in a long step, one foot forward and one back. Hold a wall or chair for balance.",
      "Breathe in and lower straight down.",
      "Front knee stays over your ankle and chest stays tall.",
      "Breathe out and press through your front foot to stand. Finish all reps, then switch sides."
    ]
  ],
  [
    ["kettlebell farmer's carry","kettlebell suitcase carry","walk"],
    [
      "Hold a bell in each hand, or one bell for a suitcase carry. Stand tall with your shoulders down.",
      "Take slow, steady steps and keep breathing.",
      "Keep your ribs stacked over your hips. Do not lean to the side.",
      "Walk the set distance, then put the bell down with a flat back."
    ]
  ],
  [
    ["pallof press"],
    [
      "Stand sideways to a band that is anchored at chest height. Hold the band at your chest with both hands.",
      "Breathe out and press your hands straight out.",
      "Do not let the band turn you. Hold 2 seconds.",
      "Breathe in and bring your hands back to your chest. Finish all reps, then switch sides."
    ]
  ],
  [
    ["kettlebell low step-up"],
    [
      "Stand facing a low, sturdy step with the bell at your chest or by your side.",
      "Place one foot fully on the step.",
      "Breathe out and press through that foot to stand tall.",
      "Lower slowly. Finish all reps, then switch legs."
    ]
  ],
  [
    ["side plank (knees)","side plank"],
    [
      "Lie on your side with knees bent and your elbow under your shoulder.",
      "Breathe out and lift your hips so your body makes a line from knees to head.",
      "Hold and keep breathing. Keep your belly flat.",
      "Lower slowly. Finish, then switch sides."
    ]
  ],
  [
    ["360 breathing"],
    [
      "Sit or lie down comfortably. Rest your hands on your lower ribs.",
      "Breathe in through your nose and feel your ribs widen like an umbrella.",
      "Breathe out slowly and let your ribs soften.",
      "Keep your shoulders relaxed and use about 30% effort."
    ]
  ],
  [
    [
      "transverse abdominis \"zipper\"",
      "transverse abdominis “zipper”",
      "transverse abdominis zipper"
    ],
    [
      "Lie on your back with knees bent. Rest your hands on your lower belly.",
      "Breathe in and let your belly expand.",
      "Breathe out and gently draw your lower belly in from your pant line up to your ribs.",
      "Keep it light. Do not suck in, tilt your pelvis or squeeze your glutes."
    ]
  ],
  [
    ["blow before you lift"],
    [
      "Before you lift anything, including your baby, take a breath in.",
      "Start to breathe out gently through your lips as you begin to lift.",
      "Keep breathing out through the effort.",
      "Never hold your breath or strain, including on the toilet."
    ]
  ],
  [
    ["thoracic extension (foam roller)","thoracic extension"],
    [
      "Lie on your back with a foam roller under your shoulder blades. Hands behind your head, knees bent.",
      "Keep your ribs down and your low back relaxed.",
      "Breathe in and gently lean back over the roller. Hold 3 to 4 seconds.",
      "Breathe out and lift back up. Move the roller up or down a little to try a new spot."
    ]
  ],
  [
    ["figure 4 stretch"],
    [
      "Lie on your back with knees bent. Cross one ankle over the opposite knee.",
      "Hold behind your thigh and gently pull toward you.",
      "Breathe slowly and keep your head and shoulders relaxed.",
      "Hold 30 seconds, then switch sides."
    ]
  ],
  [
    ["hip flexor stretch"],
    [
      "Kneel on one knee with the other foot forward, or stand in a long step.",
      "Tuck your pelvis under and squeeze your glute on the back side.",
      "Gently shift forward until you feel a stretch at the front of your back hip.",
      "Breathe slowly and hold 30 seconds, then switch sides."
    ]
  ],
  [
    ["prone on elbows"],
    [
      "Lie face down with your elbows under your shoulders.",
      "Press gently through your forearms to lift your chest.",
      "Let your belly and low back relax and breathe slowly.",
      "Stop if you feel pulling at your belly or a scar, or any pain."
    ]
  ],
  [
    ["settle in"],
    [
      "Lie down or sit in a comfy spot.",
      "Let your shoulders, jaw and hands soften.",
      "Breathe in through your nose and out slowly.",
      "Stay for a few breaths before you start."
    ]
  ],
  [
    ["knee rocks"],
    [
      "Lie on your back with knees bent and feet together.",
      "Let both knees fall slowly to one side.",
      "Move gently and keep your shoulders on the floor.",
      "Bring them back to the middle and rock to the other side."
    ]
  ],
  [
    ["knees to chest"],
    [
      "Lie on your back and bring one or both knees toward your chest.",
      "Hold behind your thighs, not on your kneecaps.",
      "Breathe slowly and let your low back relax.",
      "Hold 20 to 30 seconds, then lower slowly."
    ]
  ],
  [
    ["cat-cow"],
    [
      "Start on hands and knees, hands under shoulders and knees under hips.",
      "Breathe in and let your belly drop as you lift your head and tailbone.",
      "Breathe out and round your back toward the ceiling.",
      "Move slowly with your breath."
    ]
  ],
  [
    ["child's pose, wide knees","child’s pose, wide knees"],
    [
      "Start on hands and knees. Spread your knees wide and bring your big toes together.",
      "Sit your hips back toward your heels.",
      "Reach your arms forward and rest your forehead down.",
      "Breathe slowly into your back and stay as long as you like."
    ]
  ],
  [
    ["legs up the wall"],
    [
      "Sit with one hip against a wall, then lie back and swing your legs up the wall.",
      "Move closer or farther from the wall until it feels comfortable.",
      "Rest your arms by your sides and breathe slowly.",
      "Stay 2 to 5 minutes. Bend your knees to come out."
    ]
  ],
  [
    ["rest and check in"],
    [
      "Lie down or sit comfortably.",
      "Close your eyes if you like and breathe slowly.",
      "Notice how your body feels, including your belly, pelvic floor and back.",
      "Note anything that needs attention before your next session."
    ]
  ],
  [
    ["calf raises"],
    [
      "Stand tall near a wall or counter for balance, feet hip-width apart.",
      "Breathe out and rise onto your toes.",
      "Hold 1 second at the top.",
      "Breathe in and lower slowly."
    ]
  ],
  [
    ["floor to stand"],
    [
      "Start sitting on the floor. Bring one foot flat and place your hands beside you.",
      "Breathe out and press through your feet and hands to lift your hips.",
      "Walk your hands toward your legs as you stand up.",
      "Stand tall and breathe. Reverse the steps to sit back down."
    ]
  ],
  [
    ["pelvic tilts"],
    [
      "Lie on your back with knees bent and feet flat.",
      "Breathe out and gently tilt your pelvis to flatten your low back.",
      "Breathe in and return to neutral.",
      "Move slowly and keep your glutes and thighs relaxed."
    ]
  ],
  [
    ["heel slides"],
    [
      "Lie on your back with knees bent and feet flat. Gently engage your lower belly.",
      "Breathe out and slide one heel away along the floor.",
      "Keep your pelvis still and your low back flat.",
      "Breathe in and slide back. Switch sides."
    ]
  ],
  [
    ["toe taps"],
    [
      "Lie on your back with knees bent over your hips.",
      "Breathe out and lower one foot to tap the floor.",
      "Keep your low back flat and belly flat.",
      "Bring the leg back up and switch sides."
    ]
  ]
];

var MVPM = {
  "heavier": "Use the heavier bell only after two sessions in a row with no belly doming, heaviness, leaking or pain.",
  "slow": "Take 3 seconds up and 3 seconds down.",
  "band": "Add a light band as your PT shows you.",
  "hold support": "Hold a wall or sturdy chair with your free hand."
};

var PALS = [
  {
    "n": "Forest & peach",
    "L": ["#fdf7f0","#f8ebe0","#1e3932","#5a6b63","#ebdacb","#2f6b57","#7b5aa0","#d9822b"],
    "D": ["#121e1a","#1b2a25","#fce7d9","#9fb1a8","#2b3d36","#4f9a80","#b79bd6","#eba15a"]
  },
  {
    "n": "Sand & terracotta",
    "L": ["#fcf2e8","#f5e5d4","#3a2e26","#6c5f53","#ead9c6","#a35b44","#7a7752","#d28b3a"],
    "D": ["#1b1512","#2a201b","#f6e8dd","#a8968a","#3a2e27","#e0937a","#b5b186","#ecaa5c"]
  },
  {
    "n": "Teal & slate",
    "L": ["#f4f8f6","#e6efec","#1d3330","#55696a","#d5e3df","#2a7a78","#5f6fa8","#d98a3a"],
    "D": ["#0f1a19","#18282a","#e3efec","#86a0a0","#233838","#55b8b5","#97a6e0","#eba55c"]
  },
  {
    "n": "Blush & mauve",
    "L": ["#fdf4f2","#f8e4e2","#3a2a30","#74616a","#f1d9d9","#b3546b","#7e6aa6","#d98a4a"],
    "D": ["#1a1214","#2a1d21","#f6e7ea","#a68c95","#38262c","#e68aa1","#b8a5e0","#efa866"]
  },
  {
    "n": "Minimal",
    "L": ["#ffffff","#f4f4f2","#1c1c1c","#686862","#e8e8e4","#2e6b4a","#2e6b4a","#2e6b4a"],
    "D": ["#0e0e0e","#1a1a19","#efefec","#8e8e88","#262624","#6fbf93","#6fbf93","#6fbf93"]
  }
];

var CYP = [
  [
    "Period",
    1,
    [
      ["A","gentle movement and rest"],
      ["B","easy breathing and light effort"],
      ["C","listening to your body and keeping it light"],
      ["A","short and easy, stop when tired"],
      ["B","slow moves and a good stretch"]
    ]
  ],
  [
    "Follicular",
    3,
    [
      ["B","building strength with steady reps"],
      ["C","adding a little weight if form feels good"],
      ["A","slow lowering, count 3 on the way down"],
      ["B","a bit more effort with your core engaged"],
      ["C","feeling strong and resting fully between sets"],
      ["A","smooth reps and steady breathing"]
    ]
  ],
  [
    "Ovulation window",
    2,
    [
      ["A","a good warm up and slow reps"],
      ["B","form first, ease off jumpy moves"],
      ["C","a steady pace and a full warm up"]
    ]
  ],
  [
    "Luteal",
    2,
    [
      ["C","steady effort and recovery"],
      ["A","lighter weights and longer rests"],
      ["B","consistency over intensity"],
      ["C","extra rest if you feel tired"],
      ["A","a gentle finish and a good stretch"],
      ["B","simple moves done well"]
    ]
  ]
];

var ALT = {
  "Kettlebell glute bridge": "Banded glute bridge",
  "Kettlebell goblet squat to chair": "Kettlebell box squat",
  "Incline push-up": "Wall push-up",
  "Supported kettlebell row": "Banded row",
  "Dead bug": "Toe taps",
  "Kettlebell deadlift": "Kettlebell sumo deadlift",
  "Kettlebell halo": "Banded pull-apart",
  "Kettlebell floor press": "Single-arm kettlebell floor press",
  "Banded side steps": "Banded lateral walk",
  "Bird dog": "Bird dog, legs only",
  "Kettlebell reverse lunge (hold support)": "Kettlebell step-back to chair",
  "Kettlebell suitcase deadlift": "Single-leg kettlebell deadlift (hold support)",
  "Single-arm kettlebell row": "Banded single-arm row",
  "Side-lying clamshell": "Side-lying leg lift",
  "Kettlebell farmer’s carry": "Kettlebell suitcase carry",
  "Single-leg kettlebell bridge": "Kettlebell hip thrust (on floor)",
  "Kettlebell goblet squat": "Kettlebell sumo squat",
  "Low-incline push-up": "Incline push-up (slow)",
  "Supported kettlebell row (heavier)": "Banded row (heavier)",
  "Dead bug (slow)": "Toe taps (slow)",
  "Kettlebell deadlift (heavier)": "Kettlebell sumo deadlift (heavier)",
  "Single-arm kettlebell floor press": "Banded single-arm press",
  "Banded clamshell": "Side-lying leg lift (band)",
  "Kettlebell split squat (hold support)": "Kettlebell reverse lunge (hold support)",
  "Kettlebell farmer’s carry (heavier)": "Kettlebell suitcase carry (heavier)",
  "Kettlebell goblet squat (heavier)": "Kettlebell sumo squat (heavier)",
  "Kettlebell hip thrust": "Single-leg kettlebell bridge",
  "Push-up": "Push-up (slow)",
  "Kettlebell bent-over row": "Single-arm kettlebell row (heavier)",
  "Dead bug (band)": "Bird dog (band)",
  "Kettlebell Romanian deadlift": "Single-leg kettlebell Romanian deadlift",
  "Single-arm kettlebell press": "Kettlebell floor press (heavier)",
  "Banded lateral walk": "Banded side steps (heavier)",
  "Pallof press": "Banded anti-rotation hold",
  "Kettlebell low step-up": "Kettlebell lateral step-up",
  "Side plank (knees)": "Side plank (knees, hold 20 sec)",
  "Kettlebell suitcase carry": "Kettlebell farmer’s carry"
};

var BACK = [
  "Back release yoga",
  "Slow, gentle moves to ease tension all over, with extra care for your low back. Go at your own pace. Skip anything that does not feel right today. Stopping is always okay.",
  [
    [
      "Settle in",
      "2 min",
      "Lie on your back, knees bent, feet flat. Let the floor hold your weight. Notice where your body touches the floor, with nothing to fix. A hand on your belly is optional."
    ],
    [
      "Knee rocks",
      "1–2 min",
      "Let both knees sway slowly side to side, only as far as feels easy. Exhale as they move. This loosens the low back."
    ],
    [
      "Knees to chest",
      "5 slow breaths",
      "Hold behind one or both thighs. Breathe into your back and let it soften. Skip if your belly domes."
    ],
    [
      "Cat-cow",
      "8 slow rounds",
      "Small, slow movements. Exhale to round, inhale to lengthen. Move the way your low back asks for."
    ],
    [
      "Child’s pose, wide knees",
      "1–2 min",
      "Knees wide, hips back, forehead resting on your hands or a pillow. Breathe into your low back and the sides of your ribs. Place a pillow under your hips if your knees complain."
    ],
    [
      "Figure 4 stretch",
      "30–60 sec per side",
      "Tight hips often pull on the low back. Keep your head and shoulders relaxed."
    ],
    [
      "Legs up the wall",
      "3–5 min",
      "Hips near the wall, legs resting up. Or rest your calves on a chair or couch. Let your breath slow down."
    ],
    [
      "Rest and check in",
      "2 min",
      "Lie still and notice what feels a little softer than before. You are in charge of this time. If feelings feel big, open your eyes, press your feet into the floor and look around the room. Stopping is okay."
    ]
  ]
];

var PH = [
  {
    "n": "Foundation",
    "d": "2–3 sets of 8–12 with a light kettlebell and slow tempo. Aim for about 5–6 out of 10 effort and exhale on the effort.",
    "S": {
      "A": [
        "Kettlebell glute bridge",
        "Kettlebell goblet squat to chair",
        "Incline push-up",
        "Supported kettlebell row",
        "Dead bug"
      ],
      "B": [
        "Kettlebell deadlift",
        "Kettlebell halo",
        "Kettlebell floor press",
        "Banded side steps",
        "Bird dog"
      ],
      "C": [
        "Kettlebell reverse lunge (hold support)",
        "Kettlebell suitcase deadlift",
        "Single-arm kettlebell row",
        "Side-lying clamshell",
        "Kettlebell farmer’s carry"
      ]
    }
  },
  {
    "n": "Build",
    "d": "3 sets of 10–12. Go up a kettlebell size only after two sessions in a row with no belly doming, no pelvic heaviness, no leaking and no pain. Aim for about 5–6 out of 10 effort.",
    "S": {
      "A": [
        "Single-leg kettlebell bridge",
        "Kettlebell goblet squat",
        "Low-incline push-up",
        "Supported kettlebell row (heavier)",
        "Dead bug (slow)"
      ],
      "B": [
        "Kettlebell deadlift (heavier)",
        "Kettlebell halo",
        "Single-arm kettlebell floor press",
        "Banded clamshell",
        "Bird dog"
      ],
      "C": [
        "Kettlebell split squat (hold support)",
        "Kettlebell suitcase deadlift",
        "Single-arm kettlebell row",
        "Banded side steps",
        "Kettlebell farmer’s carry (heavier)"
      ]
    }
  },
  {
    "n": "Strengthen",
    "d": "3 sets of 8–12. Increase loads slowly, exhale on the effort, and keep breathing. Do push-ups and side planks only if your belly stays flat on easier versions first.",
    "S": {
      "A": [
        "Kettlebell goblet squat (heavier)",
        "Kettlebell hip thrust",
        "Push-up",
        "Kettlebell bent-over row",
        "Dead bug (band)"
      ],
      "B": [
        "Kettlebell Romanian deadlift",
        "Single-arm kettlebell press",
        "Kettlebell halo",
        "Banded lateral walk",
        "Pallof press"
      ],
      "C": [
        "Kettlebell low step-up",
        "Kettlebell floor press",
        "Single-arm kettlebell row",
        "Side plank (knees)",
        "Kettlebell suitcase carry"
      ]
    }
  }
];

PH.push({
  "n": "Maintenance",
  "d": "3 sets of 8–12 on your Strengthen moves, rotating A, B and C. Hold your loads and add weight only when it feels easy. Every fourth week is an easy week: 2 sets, lighter. Stop and ease off if your belly domes or you feel pressure or leaking.",
  "S": PH[2].S
});

var PHMS = [
  [
    ["s","Move your body","12 days of workout, yoga or pelvic floor",12],
    ["f","Check in with you","Note how you feel after 3 sessions",3],
    ["c","Core comfort","Your core feels steady on a cough or lift",1],
    ["w","Everyday movement","A walk on 5 days this week",5],
    ["n","Fuel your recovery","Reach your protein goal, 5 days",5]
  ],
  [
    ["s","Move your body","18 days of workout, yoga or pelvic floor",18],
    ["f","Check in with you","Note how you feel after 5 sessions",5],
    ["h","Building strength","Try a little more weight on 2 exercises",2],
    ["c","Core comfort under effort","Your core feels steady on your heaviest set",1],
    ["n","Fuel your recovery","Reach your protein goal, 5 days",5]
  ],
  [
    ["s","Move your body","24 days of workout, yoga or pelvic floor",24],
    ["f","Check in with you","Note how you feel after 5 sessions",5],
    ["h","Building strength","Try a little more weight on 2 more exercises",2],
    ["n","Fuel your recovery","Reach your protein goal, 5 days",5]
  ],
  [
    ["m","Move your body","16 days of workout, yoga or pelvic floor in 4 weeks",16],
    ["t","Keep strength steady","2 strength sessions this week",2],
    ["f","Check in with you","Note how you feel once in 4 weeks",1],
    ["n","Fuel your recovery","Reach your protein goal, 5 days",5],
    ["e","Easy week","Tap when you take a lighter week. It counts.",1]
  ]
];

// Extra credit charms (optional, "just for fun"): [title, description, how, line shown in the reveal]
// how: "t" = the mom taps the charm when it feels true, "a" = the app earns it. One list per phase (Foundation, Build, Strengthen, Maintenance).
var PHXC = [
  [
    ["Stargazer","Step outside and look up at the sky","t","You looked up. The sky was there for you."],
    ["Tide Pool","A warm bath or shower, taken slowly","t","Slow, warm water, just for you."],
    ["First Wish","Write one wish for yourself","t","A wish is a seed. You planted one."]
  ],
  [
    ["Constellation","Reach out to a friend, 3 times","t","Good company is a kind of light."],
    ["First Light","A walk at sunrise or sunset","t","You met the day on its own terms."],
    ["Orbit","5 minutes of dancing or music","t","You moved to your own music."]
  ],
  [
    ["Meteor Shower","Try something new","t","Something new, and you tried it."],
    ["Rising Tide","Move on 3 days in a row","a","Three days in a row. Steady, like the tide."],
    ["Aurora","Make something, any kind","t","You made something. That is its own kind of glow."]
  ],
  [
    ["Eclipse","Take an easy week","a","You rested on purpose. That is strength too."],
    ["Harvest Moon","Share a meal with someone","t","Sharing a table feeds more than the body."],
    ["Supermoon","One hour that is just yours","t","One whole hour that was yours."]
  ]
];

// Moon year charms (Maintenance, yearly, optional): [title, description, how, line shown in the reveal]
// how: "a" = the app earns it, "t" = the mom taps it (the date-window ones only open near their dates).
var PHYR = [
  ["Twelve Moons","12 full moon months","a","Twelve moons. A whole year of showing up."],
  ["Around the Sun","One year with Mamento","a","One trip around the sun. Look how far you have come."],
  ["Blue Moon","Two full moon months in a row","a","Rare and lovely. Two full moons in a row."],
  ["Solstice Glow","Move or step outside near Jun 21 or Dec 21","t","The longest day or the longest night, and you met it."],
  ["Equinox Balance","Move or step outside near Mar 20 or Sep 22","t","Day and night in balance, like you."],
  ["Meteor Watch","Look up during the Perseids (Aug 8 to 16) or Geminids (Dec 10 to 16)","t","You looked up and made a wish."],
  ["Comet Return","Come back after a break. No catch-up.","a","Welcome back. Comets always return."],
  ["Light-Year","150 move days in 12 months","a","A light-year of showing up. Well done, mama."]
];

var PC = {
  "360 breathing": "Starting position: on your back, knees bent.",
  "Pelvic tilts": "Starting position: on your back, knees bent.",
  "Heel slides": "Starting position: on your back, knees bent. Slide one heel out along the floor.",
  "Toe taps": "Similar position: knees over hips. Lower one toe to tap the floor while the other stays up.",
  "Glute bridge": "Same move, band optional.",
  "Cat-cow": "Start on hands and knees, then round and lengthen your spine.",
  "Hip flexor stretch": "Kneeling version (left) and standing version (right). Do one a day.",
  "Bird dog": "Top: start. Bottom: extend one leg. Legs only for now.",
  "Bird dog, legs only": "Top: start. Bottom: extend one leg."
};

var PM = {
  "360 breathing": ["ta"],
  "Pelvic tilts": ["ta"],
  "Heel slides": ["ta"],
  "Toe taps": ["dead"],
  "Glute bridge": ["bridge"],
  "Cat-cow": ["bird"],
  "Bird dog": ["bird"],
  "Thoracic extension (foam roller)": ["thor"],
  "Prone on elbows": ["poe"],
  "Figure 4 stretch": ["fig4"],
  "Hip flexor stretch": ["kneel","stand"],
  "Transverse abdominis “zipper”": ["ta"],
  "Bird dog, legs only": ["bird"],
  "Dead bug": ["dead"],
  "Banded bridge with abduction": ["bridge"]
};

var PLS = {
  "A": [
    "Bridge with breath",
    "Toe taps (tabletop)",
    "Clamshell series",
    "Bird dog",
    "Side plank (knees, hold)"
  ],
  "B": ["Heel slides","Side-lying leg lifts","Quadruped hip extension","Dead bug","Seated spine twist"],
  "C": [
    "Standing roll-down (soft knees)",
    "Standing side leg lifts",
    "Pilates squat (chair behind you)",
    "Wall push-up (slow)",
    "Standing balance (hold 30 sec)"
  ]
};

// ===== Info icon tips =====
var TIPS = {
  "tg": "Tap a goal to see numbers",
  "hist": "Your check-ins\nSwipe right to edit.\nSwipe left to delete.",
  "stp": "Enter your steps\nType your total for today.\nTap outside the box to save.\nType 0 to reset.",
  "bf": "Calories are set from your age, height, weight and weekly goal. Breastfeeding adds about 330 calories a day and raises your minimum to 1,500, because eating too little can cut your energy and milk supply. Protein is set for you, and you can adjust carbs and fat.",
  "sd": "Phases, step goals and the goal graph count from your start date.",
  "walk": "Logging a walk\nTap a time or a shortcut to log a walk. Times count about 100 steps a minute.\nHold any button to change its minutes and steps. Hold a shortcut to delete it.\nTap + Custom to enter your own minutes and steps. Check “Save as shortcut” to keep it as a button.\nIn Today’s walks, swipe a walk left to delete it. Tap ⋯ to edit it.\nTap the ring to type in the total steps from your phone.",
  "sets": "Stop any move that makes your belly cone or dome. Faded numbers are what you lifted last time.",
  "release": "Kneel on the floor with your big toes together and knees apart. Sit back toward your heels and fold forward, resting your forehead on the floor or a pillow. Rest your arms by your sides or reach them out front. Breathe in slowly, then let a long breath out through your mouth. Stay for 1 to 2 minutes. Skip it if kneeling hurts, or lie on your back with knees to chest instead.",
  "prep": "Breathe in and let your belly relax. Breathe out and gently lift your pelvic floor, like stopping a flow of urine. Let go fully. Do this 5 times. Stop any move that makes your belly cone or dome.",
  "pi": "Aim for protein at every meal and snack. Amounts are approximate, so check labels.",
  "rg": "Tap + to add • Swipe left to delete • Pin to save here",
  "meals": "Meals and water\nTap dots to edit and swipe left to delete.\nTo remove water, tap the last full drop.",
  "rf": "Swipe left to delete."
};

// Exercise photos (files in the img folder; also listed in sw.js so they work offline)
var PIC = {
  "thor": "img/thor.jpg",
  "poe": "img/poe.jpg",
  "fig4": "img/fig4.jpg",
  "stand": "img/stand.jpg",
  "kneel": "img/kneel.jpg",
  "ta": "img/ta.jpg",
  "bird": "img/bird.jpg",
  "dead": "img/dead.jpg",
  "bridge": "img/bridge.jpg"
};

// Charm notes and trigger rules. Key: phase+item (0s = Foundation Move your body; 3m = Maintenance Move; 1x0 = extra credit; 3y0 = Moon year). Each row: [tap note she sees, trigger rule for the Library]. The tap note shows when she taps a charm in Charms.
var CHN = {
  "0s": ["Workout, yoga and pelvic floor days all count. Your three rings fill at 3, 7 and 12 days.","Days since the phase started with Weights, No weights, Yoga or Pelvic floor logged (bonus workouts count, walks do not). Rings fill at 25%, 60% and 100% of 12 days"],
  "0f": ["Jot a quick how-did-it-feel note after a session. 3 notes earns it.","Days with a how-did-it-feel note since the phase started, 3 needed"],
  "0c": ["Tap this charm when your core feels steady on a cough or a lift. Only you can tell.","She taps the charm"],
  "0w": ["A walk on 5 days in any 7. Rest days are fine.","Best 7-day window with 5 days that have a logged walk or steps"],
  "0n": ["Reach your protein goal on 5 days in any 7. Your goal is on the Eat tab.","Best 7-day window with 5 days where the Nourish egg is full (3 of 3 thirds of the protein goal)"],
  "1s": ["Workout, yoga and pelvic floor days all count. Your three rings fill at 5, 11 and 18 days.","Days since the phase started with Weights, No weights, Yoga or Pelvic floor logged (bonus workouts count, walks do not). Rings fill at 25%, 60% and 100% of 18 days"],
  "1f": ["Jot a quick how-did-it-feel note after a session. 5 notes earns it.","Days with a how-did-it-feel note since the phase started, 5 needed"],
  "1h": ["Try a little more weight on 2 exercises, only when it feels easy.","Exercises where she lifted heavier than her best earlier weight since the phase started, 2 needed"],
  "1c": ["Tap when your core feels steady on your heaviest set.","She taps the charm"],
  "1n": ["Reach your protein goal on 5 days in any 7. Your goal is on the Eat tab.","Best 7-day window with 5 days where the Nourish egg is full (3 of 3 thirds of the protein goal)"],
  "2s": ["Workout, yoga and pelvic floor days all count. Your three rings fill at 6, 14 and 24 days.","Days since the phase started with Weights, No weights, Yoga or Pelvic floor logged (bonus workouts count, walks do not). Rings fill at 25%, 60% and 100% of 24 days"],
  "2f": ["Jot a quick how-did-it-feel note after a session. 5 notes earns it.","Days with a how-did-it-feel note since the phase started, 5 needed"],
  "2h": ["Try a little more weight on 2 more exercises, only when it feels easy.","Same rule as Build, 2 more exercises"],
  "2n": ["Reach your protein goal on 5 days in any 7. Your goal is on the Eat tab.","Best 7-day window with 5 days where the Nourish egg is full (3 of 3 thirds of the protein goal)"],
  "3m": ["16 days of workout, yoga or pelvic floor in the last 4 weeks. Rest days are part of the plan.","Last 28 days, 16 days with Weights, No weights, Yoga or Pelvic floor logged"],
  "3t": ["Two strength sessions this week keep your strength steady.","Last 7 days with Weights or No weights logged, 2 needed"],
  "3f": ["Note how you feel after a session once in 4 weeks.","Last 28 days, 1 how-did-it-feel note"],
  "3n": ["Reach your protein goal on 5 days in any 7 within the last 4 weeks. Your goal is on the Eat tab.","Best 7-day window in the last 28 days with 5 days where the Nourish egg is full"],
  "3e": ["Tap when you take a lighter week. It counts, and you never need it to finish.","She taps it; counts for 4 weeks; also earns the Eclipse charm"],
  "0x0": ["Step outside and look up at the sky. Tap the charm when you have done it.","She taps it"],
  "0x1": ["A warm bath or shower, taken slowly. Tap the charm when you have done it.","She taps it"],
  "0x2": ["Write one wish for yourself. Tap the charm when you have done it.","She taps it"],
  "1x0": ["Reach out to a friend, 3 times. Tap the charm when you have done it.","She taps it"],
  "1x1": ["A walk at sunrise or sunset. Tap the charm when you have done it.","She taps it"],
  "1x2": ["5 minutes of dancing or music. Tap the charm when you have done it.","She taps it"],
  "2x0": ["Try something new. Tap the charm when you have done it.","She taps it"],
  "2x1": ["Move on 3 days in a row. This one earns itself.","App earns it: 3 days in a row, counted from the phase start, each with a workout, yoga, pelvic floor or walk"],
  "2x2": ["Make something, any kind. Tap the charm when you have done it.","She taps it"],
  "3x0": ["Take an easy week. This one earns itself.","App earns it when Easy week is tapped"],
  "3x1": ["Share a meal with someone. Tap the charm when you have done it.","She taps it"],
  "3x2": ["One hour that is just yours. Tap the charm when you have done it.","She taps it"],
  "3y0": ["12 full moon months. This one earns itself.","App earns it when the full moon month count reaches 12"],
  "3y1": ["One year with Mamento. This one earns itself.","App earns it 365 days after her start date"],
  "3y2": ["Two full moon months in a row. This one earns itself.","App earns it when two calendar months in a row are both full moon months"],
  "3y3": ["Move or step outside near Jun 21 or Dec 21. Tap the charm when you have done it.","She taps it; opens within 3 days of Jun 21 or Dec 21, otherwise \"Opens near its date\""],
  "3y4": ["Move or step outside near Mar 20 or Sep 22. Tap the charm when you have done it.","She taps it; opens within 3 days of Mar 20 or Sep 22"],
  "3y5": ["Look up during the Perseids (Aug 8 to 16) or Geminids (Dec 10 to 16). Tap the charm when you have done it.","She taps it; opens only Aug 8 to 16 or Dec 10 to 16"],
  "3y6": ["Come back after a break. No catch-up.. This one earns itself.","App earns it when she is active again after 14 or more days with nothing logged"],
  "3y7": ["150 move days in 12 months. This one earns itself.","App earns it at 150 of the last 365 days with a workout, yoga, pelvic floor or walk"]
};
