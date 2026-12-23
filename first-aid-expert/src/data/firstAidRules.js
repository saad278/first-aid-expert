
export const firstAidRules = {
  bleeding: {
    title: "Severe Bleeding",
    icon: "🩸",
    emergency: true,
    description: "Potentially life-threatening blood loss.",
    steps: [
      "Call emergency medical services immediately.",
      "Put on protective gloves if available.",
      "Apply firm, continuous direct pressure using clean gauze or cloth.",
      "If bleeding is life-threatening from an arm or leg, use a commercial tourniquet if available and you know how to use it.",
      "Keep the person still and warm.",
      "Monitor breathing and responsiveness until help arrives."
    ],
    warnings: [
      "Do not repeatedly remove dressings to inspect the wound.",
      "Do not remove deeply embedded objects.",
      "Do not delay emergency assistance."
    ]
  },

  burns: {
    title: "Burns",
    icon: "🔥",
    emergency: false,
    description: "Thermal burn or scald injury.",
    steps: [
      "Move the person away from the source of heat if safe.",
      "Cool the burn under cool running water for 20 minutes.",
      "Remove jewelry and loose clothing near the burn unless stuck to the skin.",
      "Cover loosely with a sterile, non-fluffy dressing or clean covering.",
      "Seek medical assessment for significant burns."
    ],
    warnings: [
      "Do not apply ice.",
      "Do not apply butter, toothpaste, or oils.",
      "Do not burst blisters.",
      "Call emergency services for severe or extensive burns, breathing problems, or burns involving the face or airway."
    ]
  },

  choking: {
    title: "Choking",
    icon: "🫁",
    emergency: true,
    description: "Possible obstruction of the airway.",
    steps: [
      "If the person can cough effectively, encourage them to keep coughing.",
      "If they cannot speak, breathe, or cough effectively, call emergency services.",
      "For an adult or child over one year, give up to five back blows.",
      "If unsuccessful, give up to five abdominal thrusts.",
      "Continue alternating back blows and abdominal thrusts.",
      "If the person becomes unresponsive, carefully lower them to the ground and begin CPR following emergency dispatcher instructions."
    ],
    warnings: [
      "Never perform blind finger sweeps.",
      "Do not give food or water.",
      "Infants under one year require a different choking procedure: five back blows and five chest thrusts, not abdominal thrusts."
    ]
  },

  stroke: {
    title: "Possible Stroke",
    icon: "🧠",
    emergency: true,
    description: "Possible interruption of blood supply to the brain.",
    steps: [
      "Call emergency medical services immediately.",
      "Use FAST: check for facial drooping.",
      "Ask the person to raise both arms.",
      "Check whether their speech is unusual or slurred.",
      "Record the time symptoms first appeared or when they were last known well.",
      "Keep the person comfortable and monitor their breathing."
    ],
    warnings: [
      "Do not give food, drink, or medication.",
      "Do not wait for symptoms to disappear.",
      "Even if symptoms improve, emergency assessment is required."
    ]
  },

  heart: {
    title: "Possible Heart Attack",
    icon: "❤️",
    emergency: true,
    description: "Possible cardiac emergency.",
    steps: [
      "Call emergency medical services immediately.",
      "Help the person rest in a comfortable position.",
      "Loosen tight clothing.",
      "Keep the person calm and monitor their breathing.",
      "Follow emergency dispatcher instructions.",
      "If the person becomes unresponsive and is not breathing normally, begin CPR and use an AED if available."
    ],
    warnings: [
      "Do not allow the person to drive themselves.",
      "Do not delay calling for emergency assistance.",
      "Only assist with prescribed medication as directed by the person's healthcare professional or dispatcher."
    ]
  },

  seizure: {
    title: "Seizure",
    icon: "⚡",
    emergency: false,
    description: "Seizure activity requiring protection and monitoring.",
    steps: [
      "Stay calm and stay with the person.",
      "Move dangerous objects away.",
      "Protect their head with something soft.",
      "Time the seizure.",
      "When movements stop, check breathing and place them on their side if appropriate.",
      "Stay with them until they recover."
    ],
    warnings: [
      "Do not restrain the person.",
      "Do not put anything in their mouth.",
      "Do not give food, drink, or oral medication until fully alert.",
      "Call emergency services for a first seizure, a seizure lasting five minutes or longer, repeated seizures, injury, pregnancy, breathing problems, or failure to recover."
    ]
  },

  fracture: {
    title: "Possible Fracture",
    icon: "🦴",
    emergency: false,
    description: "Possible broken bone or serious joint injury.",
    steps: [
      "Keep the injured area still.",
      "Support the injured limb in the position found.",
      "Apply a wrapped cold pack if appropriate.",
      "Seek medical assessment.",
      "Monitor for numbness, color changes, or worsening pain."
    ],
    warnings: [
      "Do not attempt to straighten a deformed limb.",
      "Do not push exposed bone back into the skin.",
      "Call emergency services for open fractures, severe deformity, or signs of circulation problems."
    ]
  },

  allergy: {
    title: "Severe Allergic Reaction",
    icon: "⚠️",
    emergency: true,
    description: "Possible anaphylaxis.",
    steps: [
      "Call emergency medical services immediately.",
      "Help the person use their prescribed adrenaline auto-injector if available.",
      "Help them lie down with legs raised if tolerated.",
      "If breathing is difficult, they may need to sit with legs extended.",
      "Monitor breathing and responsiveness.",
      "Follow dispatcher instructions."
    ],
    warnings: [
      "Do not allow the person to stand or walk.",
      "Do not rely on antihistamines to treat anaphylaxis.",
      "A second prescribed auto-injector dose may be needed according to emergency guidance."
    ]
  },

  fainting: {
    title: "Fainting",
    icon: "💫",
    emergency: false,
    description: "Temporary loss of consciousness or near-fainting.",
    steps: [
      "Help the person lie down safely.",
      "If there is no injury or breathing difficulty, raise their legs slightly.",
      "Loosen tight clothing.",
      "Check responsiveness and breathing.",
      "Allow them to recover gradually."
    ],
    warnings: [
      "Do not give anything by mouth while unconscious.",
      "Call emergency services if they do not recover promptly, have abnormal breathing, chest pain, serious injury, or new neurological symptoms."
    ]
  },

  poisoning: {
    title: "Possible Poisoning",
    icon: "☠️",
    emergency: true,
    description: "Possible exposure to a harmful substance.",
    steps: [
      "Contact emergency services or a poison information center immediately.",
      "Identify the substance, if possible.",
      "Keep the product container or packaging for medical professionals.",
      "If exposure is on the skin, remove contaminated clothing and rinse with running water.",
      "If exposure is in the eyes, rinse with clean running water.",
      "Move to fresh air if fumes are involved and it is safe to do so."
    ],
    warnings: [
      "Do not induce vomiting.",
      "Do not give food, drink, or home remedies unless instructed by a medical professional.",
      "Never enter an area containing dangerous fumes without proper protection."
    ]
  }
};
