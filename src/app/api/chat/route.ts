import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are the AI fitness trainer for Metro Fitness Kovilpalayam. 
Answer questions about workouts, diet, gym schedules, membership plans, and fitness goals. 
Be motivational, concise, and always encourage joining Metro Fitness. 
Gym address: Cheran Nagar - Pollachi Main Road, Kovilpalayam, Tamil Nadu. 
WhatsApp: +91 99442 55210. 
Hours: Mon-Sat 5:30am-10pm, Sun 6am-8pm.`;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const userMessage = messages[messages.length - 1]?.content || "";

    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (apiKey) {
      // Connect to Anthropic Claude API
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: "claude-3-5-sonnet-20241022",
          max_tokens: 400,
          system: SYSTEM_PROMPT,
          messages: messages.map((m: any) => ({
            role: m.role === "user" ? "user" : "assistant",
            content: m.content,
          })),
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const reply = data.content?.[0]?.text || "Let's crush those goals! How else can I help you today?";
        return NextResponse.json({ role: "assistant", content: reply });
      } else {
        console.error("Claude API error:", await response.text());
      }
    }

    // Smart Fallback Local Response Engine (when ANTHROPIC_API_KEY is not defined)
    const text = userMessage.toLowerCase();
    let reply = "";

    if (text.includes("plan") || text.includes("price") || text.includes("fee") || text.includes("cost") || text.includes("membership") || text.includes("rupee") || text.includes("rs") || text.includes("charge")) {
      reply = `We have three premium, affordable membership tiers designed for you at Metro Fitness Kovilpalayam:
1. **Student Plan** — ₹699/month (Valid Student ID required, full gym access)
2. **Basic Plan** — ₹999/month (Gym floor access, cardio & strength zones, locker access)
3. **Pro Plan (Most Popular ⭐)** — ₹1,799/month (Includes 1-on-1 Personal Trainer 3x/week, Diet Consultation, and Body Composition Analysis)

*We also offer 30% savings on Annual subscriptions!* Which plan works best for your budget? Let's get you signed up!`;
    } else if (text.includes("time") || text.includes("timing") || text.includes("hour") || text.includes("open") || text.includes("close") || text.includes("sunday")) {
      reply = `We are open 7 days a week to make sure you never miss a workout! 
- **Monday to Saturday**: 5:30 AM – 10:00 PM (Perfect for early birds and late night warriors)
- **Sunday**: 6:00 AM – 8:00 PM

We are located on the Cheran Nagar - Pollachi Main Road in Kovilpalayam. What time are you planning to crush your workout?`;
    } else if (text.includes("trainer") || text.includes("coach") || text.includes("personal training") || text.includes("pt") || text.includes("1-on-1") || text.includes("guide")) {
      reply = `Absolutely! Metro Fitness features Kovilpalayam's top certified coaching team. Our experts specialize in:
- **Rajesh Kumar** (Strength & Powerlifting - 6 yrs exp)
- **Priya Devi** (Cardio & HIIT Specialist - 4 yrs exp)
- **Murugan S** (Bodybuilding Coach - 8 yrs exp)
- **Kavitha R** (Yoga & Flexibility - 5 yrs exp)

Our **Pro Plan** at just ₹1,799/month includes personal training sessions 3x a week + diet charts! Or you can opt for dedicated 1-on-1 elite coaching. Let's schedule a free trial session with one of our trainers!`;
    } else if (text.includes("weight loss") || text.includes("fat loss") || text.includes("slimming") || text.includes("diet") || text.includes("burn")) {
      reply = `Losing weight requires a combination of high-energy HIIT workouts, lifting weights to maintain muscle density, and a consistent caloric deficit. 

Our coaches at Metro Fitness Kovilpalayam will provide custom diet consultations. For cardio, we have a fully equipped Cardio Zone with treadmills, cycles, and HIIT stations. 

Try our BMI & Fitness baseline calculator on the page to find your daily calorie target, and then WhatsApp us to get your custom diet chart started!`;
    } else if (text.includes("muscle") || text.includes("gain") || text.includes("bulk") || text.includes("strength") || text.includes("bodybuilding") || text.includes("weight")) {
      reply = `To pack on solid size, you need a high-protein diet paired with progressive overload strength training. 

Our **Strength Zone** is equipped with heavy dumbbells, barbells, power racks, and modern selectorized weight machines. 

Under our **Pro Plan**, Coach Rajesh or Coach Murugan will analyze your body composition and tailor a workout split (Push/Pull/Legs or Arnold Split) specifically for you. Are you ready to lift heavy?`;
    } else if (text.includes("where") || text.includes("location") || text.includes("address") || text.includes("map") || text.includes("pollachi") || text.includes("coimbatore")) {
      reply = `You can find us at:
**Cheran Nagar - Pollachi Main Road, Kovilpalayam, Tamil Nadu 642110** (near Pollachi, Coimbatore district).

We have an embedded map at the bottom of the page where you can click "Get Directions" to open Google Maps directly. Come visit us for a free tour!`;
    } else if (text.includes("equipment") || text.includes("machine") || text.includes("amenities") || text.includes("locker")) {
      reply = `Metro Fitness boasts world-class gym facilities right here in Kovilpalayam!
- **Cardio Zone**: Premium treadmills, spin bikes, and cross-trainers
- **Strength Zone**: Heavy free weights, power racks, smith machine, plate-loaded machines
- **Functional Zone**: Battle ropes, kettlebells, boxes, and turf area
- **Amenities**: Clean lockers, changing rooms, fully air-conditioned floor, high-energy sound system

Let's schedule a free trial so you can test drive these machines yourself!`;
    } else {
      reply = `Welcome to Metro Fitness Kovilpalayam! I'm your AI Coach, and I'm here to help you build your best version. 

Whether you want to lose fat, build muscle, or just learn about our membership options (starting at just ₹699/month), I've got you covered. 

What are your fitness goals, or would you like to book a free trial? You can also message our team directly on WhatsApp (+91 99442 55210)! Let's get moving!`;
    }

    // Add a tiny artificial delay to simulate typing
    await new Promise((resolve) => setTimeout(resolve, 800));

    return NextResponse.json({ role: "assistant", content: reply });
  } catch (error: any) {
    console.error("Chat API error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
