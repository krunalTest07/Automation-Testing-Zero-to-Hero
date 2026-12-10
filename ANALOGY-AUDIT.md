# Real-life example audit (Version 3.1)

Rule used: **pick the everyday example a beginner already understands best for THAT idea.**
Use the car only where the idea really exists in a car. Never force it.

Each example appears in three places, and all three must agree:
the 🌍 Real-life box in the book, the "Easy picture" text, and the cartoon animation.

## Week 3 · OOP (28 lessons)

| Lesson | Example chosen | Car? | Why this example fits |
|---|---|---|---|
| 15.1 Class vs object | Car type vs your real car | ✅ | "Car" is a type, your MH12 car is one real thing: a perfect match. |
| 15.2 First class | Building and painting a car | ✅ | Fields = colour/number, method = drive(). |
| 15.3 Stack vs Heap | Car key (Stack) and parked car (Heap) | ✅ | Two keys to one car = two references to one object. |
| 15.4 Default values | New car: empty tank, no colour | ✅ | Factory-fresh = default values. |
| 15.5 Constructor | Factory paints the car while building | ✅ | Constructor runs at `new`. |
| 16.1 static | Own colour vs "4 wheels" rule for all cars | ✅ | Shared vs per-object is natural for cars. |
| 16.2 static block | Factory power switched on once | ✅ | Runs once, before any car is built. |
| 16.3 Packages | **Office building floors** (HR, IT, Accounts) | ❌ | A car has no "departments" a beginner knows; offices do. |
| 16.4 Access modifiers | **Rooms in your home** | ❌ | Bedroom / kitchen / family album / doorbell maps cleanly to 4 levels. |
| 17.1 Encapsulation | Speed pedal, hidden engine | ✅ | Validated setter = pedal that refuses bad speeds. |
| 17.2 Encapsulation in POM | **TV remote** | ❌ | Buttons stay the same when the inside changes: exactly what a page class does. |
| 17.3 final | Chassis number never changes | ✅ | Clear "set once, never change". |
| 17.4 POJO | **College admission form** | ❌ | A form only holds data, like a POJO / JSON body. |
| 18.1 Inheritance | Vehicle → Car, Bike | ✅ | IS-A is natural for vehicles. |
| 18.2 super | Sports car: normal start, then turbo | ✅ | "Parent first, then my extra". |
| 18.3 Inheritance rules | **Family: one father, grandfather → father → son** | ❌ | "Only one parent class" is easiest as one biological father. |
| 18.4 IS-A vs HAS-A | Car IS-A vehicle, HAS-A engine | ✅ | The classic, clearest example. |
| 18.5 Object class | **Family tree ancestor** | ❌ | Every class has one secret great-ancestor. |
| 19.1 Polymorphism | **Pay by cash / card / UPI** + horn | mixed | "pay" is the clearest overloading picture for Indian learners. |
| 19.2 Overriding | Horn: Beep / Tring / Paaam | ✅ | Same button, the real vehicle decides. |
| 19.3 Override rules | Replacement horn must fit the socket | ✅ | Same signature = same socket. |
| 19.4 Casting / instanceof | Vehicles-only parking; check before opening the boot | ✅ | A bike has no boot → ClassCastException. |
| 19.5 Overload vs override | Pay methods vs horn | mixed | Re-uses the two pictures above. |
| 20.1 Abstraction | Press the pedal, engine hidden | ✅ | "What, not how". |
| 20.2 abstract class | Half-finished Vehicle design | ✅ | Some methods done, `start()` left blank. |
| 20.3 interface | **Smartphone = phone + camera + music player** | ❌ | One class keeping several promises (implements many). |
| 20.4 Mini WebDriver | **Universal TV remote** | ❌ | Same buttons, any TV brand = WebDriver with any browser. |
| 20.5 Abstract vs interface | Half-built design vs phone feature list | mixed | Re-uses 20.2 and 20.3. |

Result: car used in 17 lessons where it fits naturally; 8 lessons switched to better everyday examples; 3 mix the two.

## Other topics changed in this audit

| Topic | Old example | New example | Reason |
|---|---|---|---|
| 1.2 Compiler, bytecode, JVM | Hindi speech translated into a universal language | **DVD plays on any brand of DVD player** | Bytecode = the disc, JVM = the player. Much easier to picture. |
| 10.1 Strings are objects | Necklace of letter beads | **A word typed on your phone** | Everyone has counted letters / used CAPS on a phone. |
| 24.1 Exception hierarchy | Small cuts vs hospital | **Rain forecast (plan an umbrella) vs a pothole from careless driving** | Matches checked (must plan) vs unchecked (your own mistake). |

All other 240 topics were reviewed and kept: their examples already match the idea (for example, waiter = API, egg tray = fixed array, oven check every 30 s = explicit wait, locker keys = ThreadLocal).
