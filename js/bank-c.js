// Theory questions, part 3, and the questions about short videos. Written for this app; these are not DVSA's own questions.
'use strict';
Bank.signs = [
  ['What shape are signs that give orders?', 'Circles', 'Triangles', 'Rectangles', 'Diamonds', 'Red circles mostly tell you what not to do. Blue circles mostly tell you what you must do.'],
  ['What shape are most warning signs?', 'Triangles with a red border', 'Blue circles', 'Green rectangles', 'Yellow squares', 'Circles give orders, triangles warn, rectangles inform.'],
  ['What colour are direction signs on motorways?', 'White on blue', 'White on green', 'Black on white', 'White on brown', 'Primary routes are green with yellow road numbers. Local routes are white.'],
  ['What colour are direction signs on primary routes?', 'White on green', 'White on blue', 'Black on yellow', 'White on red', 'These are the main routes between places. Their road numbers are yellow.'],
  ['What do brown signs show?', 'Tourist attractions', 'Temporary diversions', 'Military areas', 'Low bridges', 'They lead to places such as castles, parks and museums.'],
  ['Why is a stop sign eight-sided?', 'So you know it even under snow', 'It is cheaper', 'It fits on smaller posts', 'It is easier to make from metal', 'The give way sign is also a one-off shape: a triangle pointing down.', 'stop'],
  ['What follows the red light on its own at ordinary traffic lights?', 'Red and amber together', 'Green', 'Amber alone', 'Flashing amber', 'The order is red, red and amber, green, amber, red.'],
  ['What does red and amber together mean?', 'Stop, and get ready to go', 'Go if clear', 'Stop if you can', 'Speed up', 'Do not cross the line until green shows.'],
  ['What does a green traffic light mean?', 'You may go if the way is clear', 'You must go at once', 'You have right of way over everyone', 'Pedestrians must stop', 'Take special care if you are turning, and give way to people crossing.'],
  ['What does a flashing amber light at a pelican crossing mean?', 'Give way to people on the crossing', 'Stop and wait for green', 'Go without looking', 'The lights are broken', 'If nobody is crossing you may go with care.'],
  ['A police officer facing you has one arm raised with the palm towards you. What must you do?', 'Stop', 'Go ahead', 'Turn left', 'Pull over and switch off', 'Follow signals from authorised people even if the lights show something else.'],
  ['What does a driver’s right arm out of the window, held straight out, mean?', 'I intend to move out or turn right', 'I am slowing down', 'I am turning left', 'Please overtake', 'Moving the arm slowly up and down means slowing down or stopping.'],
  ['What do white zig-zag lines at a crossing tell you?', 'No parking and no overtaking', 'Cycle parking', 'A bus stop', 'A loading bay', 'They keep the view clear for drivers and people crossing.'],
  ['What do yellow zig-zag lines outside a school mean?', 'Do not stop, even for a moment', 'Parents may park there briefly', 'Buses only', 'A pedestrian crossing', 'Stopping there blocks the view of children crossing.'],
  ['What does a long white line with short gaps across the end of a side road, in two rows, mean?', 'Give way to the main road', 'Stop and wait every time', 'No entry', 'A bus lane', 'A single thick solid line means stop.'],
  ['What colour are temporary road-works direction signs?', 'Black on yellow', 'White on green', 'White on blue', 'Red on white', 'Yellow also marks diversion routes, sometimes with a shape symbol to follow.'],
  ['What does a blue rectangular sign usually give?', 'Information', 'A warning', 'An order to stop', 'A speed limit', 'Examples are one-way streets, parking and hospitals.'],
  ['What do reversing lights look like?', 'White', 'Red', 'Amber', 'Green', 'If you see white lights at the back of a car, expect it to move backwards.'],
  ['Hatched markings in the road have a solid white border. What must you do?', 'Keep off them except in an emergency', 'Use them to overtake', 'Park on them', 'Drive on them in slow traffic', 'With a broken border, do not enter unless it is necessary and you can see it is safe.'],
  ['What does a white arrow painted on the road, curving to the left, mean near double white lines?', 'Move back to your side of the road', 'Turn left ahead', 'One-way street', 'Park on the left', 'It warns that overtaking space is about to end.']
];
Bank.documents = [
  ['When does a new car first need an MOT test?', 'After three years', 'After one year', 'After five years', 'When it is sold', 'Then every year. In Northern Ireland it is four years.'],
  ['What is the minimum insurance you need to drive on the road?', 'Third party', 'Comprehensive', 'Breakdown cover', 'Fire and theft only', 'It covers injury and damage to others, but not your own car.'],
  ['What does third-party insurance cover?', 'Damage and injury you cause to others', 'Repairs to your own car', 'Theft of your car', 'Your own medical costs', 'Comprehensive insurance also covers your own vehicle.'],
  ['How long must you have held a full licence to supervise a learner in a car?', 'At least three years', 'At least one year', 'At least five years', 'There is no minimum', 'You must also be over 21 and licensed for that type of car, manual or automatic.'],
  ['How old must you be to supervise a learner driver?', '21 or over', '18 or over', '25 or over', '30 or over', 'And have held a full licence for at least three years.'],
  ['You have six or more penalty points within two years of passing your first test. What happens?', 'You lose your licence and must re-test', 'You get a warning letter from DVLA', 'You pay a higher road tax', 'You must wear P plates', 'Points from before the test count too. This is the New Drivers Act.'],
  ['What does SORN mean?', 'The vehicle is declared off the road', 'The vehicle has no MOT', 'The car has been sold', 'The driver is banned', 'Statutory Off Road Notification. A SORN vehicle must not be kept or used on a public road.'],
  ['What is a V5C?', 'The vehicle log book', 'An insurance certificate', 'A driving test report', 'An MOT certificate', 'It shows the registered keeper. It is not proof of ownership.'],
  ['Who must you tell if you change your address?', 'DVLA', 'DVSA', 'The local council only', 'Your test centre only', 'Both your licence and the vehicle registration certificate need updating.'],
  ['A police officer asks for your documents and you do not have them. How long may you be given to produce them?', 'Seven days', 'One day', '14 days', 'One month', 'You may be asked to take them to a police station.'],
  ['When may you drive a car without a valid MOT?', 'To a pre-booked MOT test', 'For one month after it expires', 'Within your own town', 'At night only', 'Or to a garage for repairs. It must still be insured and roadworthy.'],
  ['What is vehicle excise duty commonly called?', 'Car tax or road tax', 'Insurance', 'A toll', 'A parking permit', 'It must be paid, or a SORN made, even when the rate is zero.'],
  ['What is an insurance cover note?', 'Temporary proof of insurance', 'A bill for insured repairs', 'A list of drivers', 'A police notice', 'Most insurers now send certificates online straight away.'],
  ['What is the policy excess in car insurance?', 'The amount you pay towards a claim', 'A refund for safe driving', 'A fee for paying monthly', 'A charge for passengers', 'A higher voluntary excess can lower the price, but you must be able to afford it.'],
  ['How long does a theory test pass last before you must take it again?', 'Two years', 'One year', 'Five years', 'For ever', 'You must pass the practical test within that time.'],
  ['What is Pass Plus?', 'Extra training for new drivers', 'A faster way to book a test', 'A type of licence', 'An insurance policy', 'It covers towns, all-weather driving, night, rural roads, dual carriageways and motorways.'],
  ['What might happen to a car driven without insurance?', 'Police can seize it and have it crushed', 'It gets a parking ticket', 'Nothing until it crashes', 'The tax is doubled', 'Cameras check number plates against the insurance database.'],
  ['You are a learner. What must the car display?', 'L plates front and rear', 'A P plate', 'A green badge', 'Nothing with an instructor', 'In Wales you can use D plates. Take them off or cover them when a full licence holder drives.'],
  ['When must you tell DVLA about a medical condition?', 'When it may affect your driving', 'Only after an accident', 'Only if you are over 70', 'Never', 'You can be fined up to £1,000 if you do not, and prosecuted if it leads to a crash.'],
  ['What is the blood alcohol limit for drivers in England and Wales?', '80 mg per 100 ml of blood', '50 mg per 100 ml of blood', '100 mg per 100 ml of blood', 'Zero', 'In Scotland it is 50 mg. Changes have been proposed, so check GOV.UK. The safe choice is none at all.']
];
Bank.incidents = [
  ['You are first at the scene of a crash. What should you do first?', 'Stop safely and warn other traffic', 'Move the injured', 'Take photographs', 'Give the injured a drink', 'More vehicles may crash into the scene. Use hazard lights, then call for help.'],
  ['A casualty is not breathing normally after a crash. What should you do?', 'Call 999 and start CPR', 'Give them water', 'Sit them up', 'Wait for an ambulance before touching them', 'Put the phone on speaker. The call handler will guide you and tell you where the nearest defibrillator is.'],
  ['How fast should you give chest compressions?', 'About 120 a minute', 'About 30 a minute', 'About 60 a minute', 'About 200 a minute', 'The Highway Code says about twice a second. The beat of “Stayin’ Alive” is close.'],
  ['How deep should chest compressions be for an adult?', '5 to 6 cm', '1 to 2 cm', '3 cm', '10 cm', 'Interlock your fingers and press hard in the centre of the chest.'],
  ['Who can use a public defibrillator?', 'Anyone who is there', 'Only a doctor', 'Only a trained first aider', 'Only the police', 'It gives clear spoken instructions, and it only gives a shock if one is needed.'],
  ['You have a defibrillator and someone who can help. What should you do about CPR?', 'Keep going while the pads are attached', 'Stop until the machine is switched on', 'Wait for the ambulance', 'Stop after two minutes', 'Keep breaks in compressions as short as possible. Stand clear when it tells you to.'],
  ['What does the D in DR ABC stand for?', 'Danger', 'Defibrillator', 'Doctor', 'Drink', 'Danger, Response, Airway, Breathing, Circulation.'],
  ['A casualty is unconscious but breathing. What should you do?', 'Put them in the recovery position', 'Start CPR', 'Give them a hot drink', 'Sit them upright in the car', 'Keep watching their breathing. If you suspect a neck injury, move them only if you must keep the airway open.'],
  ['How long should you cool a burn?', 'At least 20 minutes', '2 minutes', '5 minutes', 'One minute', 'Use clean, cool water. Do not remove anything stuck to the burn or put creams on it.'],
  ['Someone is bleeding heavily with nothing in the wound. What should you do?', 'Press firmly on the wound', 'Wash it and wait', 'Apply ice only', 'Give them an aspirin', 'If something is stuck in it, press on either side and do not pull it out.'],
  ['A motorcyclist is injured and wearing a helmet. What should you do?', 'Leave it on if you can', 'Take it off straight away', 'Loosen it and sit them up', 'Cut it off', 'Removing it could make a neck injury worse. Remove it only if they are not breathing and you cannot open the airway.'],
  ['A casualty is in shock. What should you do?', 'Keep them warm and stay with them', 'Give them a hot, sweet drink', 'Walk them around', 'Give them something to eat', 'Food or drink could delay treatment.'],
  ['Where should you put a warning triangle on an ordinary road?', 'At least 45 metres behind your vehicle', '10 metres behind', 'On the roof', 'Directly behind the bumper', 'Never use one on a motorway.'],
  ['You hit a parked car and cannot find the owner. What should you do?', 'Leave your details and tell the police', 'Drive off', 'Wait an hour and leave if nobody comes', 'Tell a passer-by', 'Report it as soon as you can, and within 24 hours. You must give your name, address and registration to anyone with reasonable grounds to ask.'],
  ['When must you stop after a collision?', 'When there is any injury or damage', 'Only when someone is badly hurt', 'Only if it is your fault', 'Only if police are there', 'Failing to stop can bring 5 to 10 points and a prison sentence.'],
  ['A vehicle is carrying dangerous goods and has crashed. What should you tell the emergency services?', 'What the hazard labels and numbers say', 'The colour of the lorry', 'The driver’s age', 'The price of the load', 'Keep well away, upwind if you can, and do not use a phone close to it.'],
  ['Your engine catches fire. What should you do?', 'Pull over, get everyone out and call 999', 'Open the bonnet wide', 'Keep driving to a garage', 'Throw water over it', 'Opening the bonnet feeds the fire with air.'],
  ['A tyre bursts as you are driving. What should you do?', 'Hold the wheel and let the car slow', 'Brake as hard as you can', 'Steer sharply to the side', 'Speed up', 'Roll to a stop at the side of the road.'],
  ['You are about to enter a tunnel. What should you do?', 'Use dipped headlights and take off sunglasses', 'Switch to main beam', 'Turn off the radio traffic service', 'Close the gap ahead', 'Tune to the local station if signs say so, and note the emergency exits.'],
  ['Your vehicle catches fire in a tunnel and you can still drive. What should you do?', 'Drive out of the tunnel if you can', 'Stop and switch off the lights', 'Reverse out', 'Wait inside the car', 'If you cannot, stop, switch off, put on hazard lights, and leave by an emergency exit after raising the alarm.'],
  ['What is useful to carry for emergencies?', 'A first aid kit and warning triangle', 'A spare radio and a paper map', 'A tow rope only', 'A spare key in the ignition', 'A fire extinguisher, torch and charged phone also help.'],
  ['How can you help the emergency services find you?', 'Give the road and your direction', 'Hang up quickly to free the line', 'Move the vehicles to another road', 'Switch off your phone', 'On motorways use marker posts or driver location signs.'],
  ['An accident involves injury and you did not give your insurance details at the scene. What must you do?', 'Report it to the police within 24 hours', 'Write to DVLA within a month', 'Wait for a letter', 'Nothing, unless you are contacted', 'You must also produce the insurance certificate within seven days.']
];
Bank.loading = [
  ['Who is responsible for making sure a car is not overloaded?', 'The driver', 'The owner only', 'The passengers', 'The garage', 'The vehicle handbook gives the maximum weights.'],
  ['What effect does a heavy load have on your car?', 'It takes longer to stop', 'It stops faster', 'It uses less fuel', 'It improves steering', 'You may need to raise the tyre pressures and adjust the headlights.'],
  ['When should you raise your tyre pressures above normal?', 'When carrying a heavy load', 'When it is raining', 'When driving in town', 'When the car is empty', 'Check the handbook for the right figures.'],
  ['Your caravan starts to snake from side to side. What should you do?', 'Ease off the accelerator and slow down gently', 'Brake hard', 'Accelerate out of it', 'Steer quickly from side to side', 'Grip the wheel lightly and let it settle.'],
  ['How should weight be spread in a caravan or trailer?', 'Low down and over the axle', 'All at the back, to balance it', 'All at the front', 'As high as possible', 'Spread the weight evenly from side to side as well. Good balance reduces snaking.'],
  ['What can be fitted to reduce snaking?', 'A stabiliser', 'A roof rack', 'Fog lights', 'Larger mirrors', 'It helps, but does not replace proper loading and sensible speed.'],
  ['What is a breakaway cable for?', 'It brakes the trailer if it comes loose', 'It powers the lights on the trailer', 'It locks the boot', 'It measures weight', 'Small unbraked trailers use a secondary coupling, such as a chain.'],
  ['Can passengers ride in a caravan while it is being towed?', 'No', 'Yes, with seat belts', 'Yes, under 30 mph', 'Yes, if over 18', 'It is not safe or allowed.'],
  ['What is the speed limit for a car towing a caravan on a single carriageway?', '50 mph', '60 mph', '70 mph', '40 mph', 'On dual carriageways and motorways it is 60 mph.'],
  ['What should you do about a load on a roof rack?', 'Tie it down and keep it light', 'Hold it with one hand', 'Cover it and leave it loose', 'Drive faster so it presses down', 'A load on the roof raises the centre of gravity and adds drag.'],
  ['How should a dog travel in a car?', 'Restrained by a harness, carrier, guard or cage', 'On your lap', 'Loose on the back seat', 'With its head out of the window', 'Rule 57: a loose dog can distract you or injure someone in a sudden stop.'],
  ['What must you use if your trailer blocks your view behind?', 'Extended towing mirrors', 'A camera only', 'A passenger to look back', 'Hazard lights', 'You must have an adequate view to the rear.'],
  ['What should you do if your load sticks out beyond the back of the car?', 'Make sure it is secure and marked', 'Drive with hazard lights on', 'Ask a passenger to hold it', 'Hang a coat over it', 'An unsafe load is an offence.'],
  ['Where should heavy shopping go in the car?', 'Low down in the boot', 'On the parcel shelf', 'On the dashboard', 'On a passenger’s lap', 'Loose items become missiles in a crash.'],
  ['Why might you adjust your headlights when the car is fully loaded?', 'The weight at the back points the beam upwards', 'The bulbs get dimmer', 'The law says to use main beam', 'To save the battery', 'Most cars have a switch to lower the beam.']
];

// Three questions about a silent clip, like the video part of the real test. Each set uses a hazard clip and asks about its situation.
const VideoSets = [
  { clip: 'h11', title: 'Town centre', qs: [
    ['Why should the driver have slowed down as they approached the amber globes?', 'People might have been about to cross', 'The shops were closed', 'A roundabout was ahead', 'The road was one way', 'Flashing amber globes mark a zebra crossing.'],
    ['What do the zig-zag lines before the crossing tell the driver?', 'Not to overtake or park there', 'That the road is ending', 'To change lanes', 'To speed up', 'They keep the view of the crossing clear.'],
    ['The adult and child had not stepped onto the crossing. What should the driver have done?', 'Given way to them while they waited', 'Carried on at the same speed', 'Sounded the horn', 'Flashed to tell them to cross', 'Since 2022 drivers should give way to people waiting as well as those crossing.'],
    ['When should the driver have moved off again?', 'When both people were clear of the crossing', 'When they were halfway', 'As soon as the child was across', 'When the driver behind beeped', 'Wait until everyone is clear.']] },
  { clip: 'h14', title: 'Country road', qs: [
    ['Why was the bend before the horses a place to slow down?', 'The driver could not see round it', 'The limit fell to 20 mph', 'It was a one-way road', 'Overtaking is safer on bends', 'Always be able to stop within the distance you can see to be clear.'],
    ['What is the most the driver should do when passing the horses?', '10 mph', '20 mph', '30 mph', '40 mph', 'Pass wide and slow: under 10 mph and at least 2 metres away.'],
    ['Why should the driver avoid revving or using the horn?', 'It could frighten the horses', 'It wastes fuel', 'It is illegal in the country', 'Riders wear headphones', 'A startled horse can bolt into the road.'],
    ['What does the round white sign with a black diagonal line mean for a car on this road?', 'The limit is 60 mph', 'No speed limit', 'The limit is 70 mph', 'End of the road', 'It is a single carriageway, so the national speed limit is 60 mph. That would be too fast here.']] },
  { clip: 'h02', title: 'Residential street', qs: [
    ['What was the first clue that a child might appear?', 'The ball rolling into the road', 'The speed limit sign', 'The parked van’s colour', 'The street lights', 'Where there is a ball, expect a child.'],
    ['Why was the parked van a hazard?', 'It hid the pavement from the driver', 'It was the wrong colour', 'It was facing the right way', 'It was a commercial vehicle', 'Slow down whenever you cannot see behind something.'],
    ['What is the typical stopping distance at 20 mph?', '12 metres', '23 metres', '36 metres', '5 metres', 'At 30 mph it nearly doubles, to 23 metres. Lower limits save lives.'],
    ['What should the driver do once the child has crossed?', 'Check for more children before moving off', 'Drive on at once', 'Sound the horn', 'Reverse', 'Friends may follow.']] },
  { clip: 'h20', title: 'Dual carriageway', qs: [
    ['What should the lorry driver have done on the slip road?', 'Matched speed and given way to traffic already there', 'Stopped on the main carriageway', 'Expected others to brake', 'Used the right-hand lane', 'Traffic joining gives way to traffic on the main road.'],
    ['What could our driver do early on to help?', 'Adjust speed or move to the right-hand lane if it is clear', 'Speed up to close the gap', 'Flash to make the lorry stop', 'Move onto the verge', 'Look ahead for slip roads and plan.'],
    ['What is the national speed limit for a car on this road?', '70 mph', '60 mph', '50 mph', '80 mph', 'Dual carriageways have a central reservation. The limit is 70 mph unless signs show otherwise.'],
    ['What gap should our driver leave behind the lorry in dry weather?', 'At least two seconds', 'One second', 'One car length', 'Half a second', 'Drop back further so that you can see past it.']] },
  { clip: 'h17', title: 'Fog', qs: [
    ['Which lights should the driver use in this visibility?', 'Dipped headlights, with fog lights if needed', 'Sidelights only', 'Main beam', 'Hazard lights', 'Main beam reflects off the fog.'],
    ['What does the triangular sign tell the driver?', 'There is a hazard ahead', 'They must stop', 'The limit has ended', 'No entry', 'Triangles warn.'],
    ['Why was it important to drive slowly?', 'To be able to stop within the distance the driver could see', 'To save fuel', 'To keep the engine cool', 'To let others overtake', 'Something could be stopped in the road, as the van was.'],
    ['The van blocked the lane. What should the driver have done before passing?', 'Waited until the other side was clear', 'Sounded the horn and gone', 'Squeezed past on the left', 'Asked the van driver to move', 'The obstruction is on our side, so we give way.']] }
];
