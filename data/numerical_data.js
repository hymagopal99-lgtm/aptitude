const NUMERICAL_RAW = [
    // EASY LEVEL
    { id: 1, level: 'Easy', text: "Convert 195 minutes into hours and minutes.", options: ["3 hrs 5 mins", "3 hrs 15 mins", "3 hrs 25 mins", "2 hrs 55 mins"], correctIndex: 1, solution: "180 mins = 3 hrs. Remaining 15 mins." },
    { id: 2, level: 'Easy', text: "If 8 pens cost ₹96, what is the cost of 5 pens?", options: ["₹50", "₹60", "₹55", "₹48"], correctIndex: 1, solution: "1 pen = 96/8 = 12. 5 pens = 12 * 5 = 60." },
    { id: 3, level: 'Easy', text: "Subtract: 5000 - 1234.", options: ["3766", "3866", "3776", "2766"], correctIndex: 0, solution: "5000 - 1234 = 3766." },
    { id: 4, level: 'Easy', text: "A square has a perimeter of 48 cm. What is its side length?", options: ["10 cm", "11 cm", "12 cm", "14 cm"], correctIndex: 2, solution: "Side = 48 / 4 = 12." },
    { id: 5, level: 'Easy', text: "What is 15% of 200?", options: ["20", "25", "30", "35"], correctIndex: 2, solution: "15/100 * 200 = 30." },
    { id: 6, level: 'Easy', text: "Find the odd one out: 3, 6, 9, 12, 14, 18.", options: ["12", "14", "9", "18"], correctIndex: 1, solution: "All are multiples of 3 except 14." },
    { id: 7, level: 'Easy', text: "Average of 12, 15, 18 is?", options: ["14", "15", "16", "14.5"], correctIndex: 1, solution: "(12+15+18)/3 = 45/3 = 15." },
    { id: 8, level: 'Easy', text: "0.75 + 0.5 = ?", options: ["1.0", "1.25", "1.5", "1.75"], correctIndex: 1, solution: "0.75 + 0.50 = 1.25." },
    { id: 9, level: 'Easy', text: "How multiples of 5 are there between 10 and 40 (inclusive)?", options: ["5", "6", "7", "8"], correctIndex: 2, solution: "10, 15, 20, 25, 30, 35, 40 (7 numbers)." },
    { id: 10, level: 'Easy', text: "A movie is 138 minutes long. How many hours?", options: ["2.3 hrs", "2 hrs 18 mins", "2 hrs 8 mins", "2.5 hrs"], correctIndex: 1, solution: "120 mins = 2 hrs. Left 18 mins." },
    { id: 11, level: 'Easy', text: "3/4 of a number is 24. What is the number?", options: ["28", "30", "32", "36"], correctIndex: 2, solution: "3x/4 = 24 => 3x=96 => x=32." },
    { id: 12, level: 'Easy', text: "Cost of 2.5 kg apples at ₹100 per kg?", options: ["₹200", "₹225", "₹250", "₹275"], correctIndex: 2, solution: "2.5 * 100 = 250." },
    { id: 13, level: 'Easy', text: "Next in series: 1, 4, 9, 16, ...", options: ["20", "24", "25", "30"], correctIndex: 2, solution: "Squares: 1^2, 2^2, 3^2, 4^2, 5^2=25." },
    { id: 14, level: 'Easy', text: "Angle greater than 90 but less than 180 is called?", options: ["Acute", "Obtuse", "Right", "Reflex"], correctIndex: 1, solution: "Obtuse angle." },
    { id: 15, level: 'Easy', text: "25 x 15 = ?", options: ["350", "365", "375", "400"], correctIndex: 2, solution: "250 + 125 = 375." },
    { id: 16, level: 'Easy', text: "Smallest 3 digit prime number?", options: ["100", "101", "103", "107"], correctIndex: 1, solution: "101 is prime." },
    { id: 17, level: 'Easy', text: "Roman numeral for 50?", options: ["L", "C", "D", "X"], correctIndex: 0, solution: "L=50, C=100." },
    { id: 18, level: 'Easy', text: "Simplify: 10 + 2 * 3 - 4", options: ["12", "14", "32", "8"], correctIndex: 0, solution: "BODMAS: 10 + 6 - 4 = 12." },
    { id: 19, level: 'Easy', text: "LCM of 4 and 6?", options: ["12", "24", "10", "18"], correctIndex: 0, solution: "Multiples of 4: 4,8,12. Multiples of 6: 6,12." },
    { id: 20, level: 'Easy', text: "Cube root of 27?", options: ["2", "3", "9", "4"], correctIndex: 1, solution: "3*3*3 = 27." },
    { id: 21, level: 'Easy', text: "Speed 54 km/hr. Distance in 10 mins?", options: ["5 km", "6 km", "9 km", "10 km"], correctIndex: 2, solution: "54 * (10/60) = 9 km." },
    { id: 22, level: 'Easy', text: "Area of triangle with base 10, height 8?", options: ["40", "80", "20", "60"], correctIndex: 0, solution: "1/2 * b * h = 0.5 * 10 * 8 = 40." },
    { id: 23, level: 'Easy', text: "0.05 * 1000 = ?", options: ["5", "50", "500", "0.5"], correctIndex: 1, solution: "Move decimal 3 places right." },
    { id: 24, level: 'Easy', text: "If x + 15 = 40, x = ?", options: ["15", "20", "25", "30"], correctIndex: 2, solution: "40 - 15 = 25." },
    { id: 25, level: 'Easy', text: "Number of seconds in 1 hour?", options: ["60", "360", "3600", "6000"], correctIndex: 2, solution: "60 * 60 = 3600." },
    // INTERMEDIATE LEVEL
    { id: 26, level: 'Intermediate', text: "A sells a bike to B at 10% profit. B sells to C at 10% loss. Overall change?", options: ["No change", "1% Profit", "1% Loss", "2% Loss"], correctIndex: 2, solution: "1.1 * 0.9 = 0.99. 1% Loss." },
    { id: 27, level: 'Intermediate', text: "Simple Interest on ₹8000 for 18 months at 10% p.a?", options: ["₹1200", "₹1440", "₹1000", "₹800"], correctIndex: 0, solution: "18 months = 1.5 yrs. 8000*10*1.5/100 = 1200." },
    { id: 28, level: 'Intermediate', text: "Average of first 5 multiples of 3?", options: ["6", "7", "9", "12"], correctIndex: 2, solution: "3, 6, 9, 12, 15. Average is middle term 9." },
    { id: 29, level: 'Intermediate', text: "A train running at 72 km/hr crosses a bridge in 30 seconds. Length of bridge if train is 200m?", options: ["200m", "300m", "400m", "500m"], correctIndex: 2, solution: "Speed 20m/s. Dist 600m. Bridge = 600-200 = 400." },
    { id: 30, level: 'Intermediate', text: "Two numbers are in ratio 4:5. Their sum is 135. Find the smaller number.", options: ["45", "55", "60", "75"], correctIndex: 2, solution: "4x+5x=135 => 9x=135 => x=15. 4x=60." },
    { id: 31, level: 'Intermediate', text: "Cost Price is 80% of Selling Price. Profit Percentage?", options: ["20%", "25%", "30%", "33.33%"], correctIndex: 1, solution: "Let SP=100, CP=80. Profit=20. % = 20/80 = 1/4 = 25%." },
    { id: 32, level: 'Intermediate', text: "Value of (0.3)^2 + (0.4)^2?", options: ["0.25", "0.5", "0.7", "0.05"], correctIndex: 0, solution: "0.09 + 0.16 = 0.25." },
    { id: 33, level: 'Intermediate', text: "Solve: 2x + 3y = 13, x - y = 4. Value of x?", options: ["3", "4", "5", "6"], correctIndex: 2, solution: "x=4+y. 2(4+y)+3y=13. 8+5y=13, y=1, x=5." },
    { id: 34, level: 'Intermediate', text: "Man walks 3 km North, then 4 km East. Dist from start?", options: ["5 km", "7 km", "3.5 km", "6 km"], correctIndex: 0, solution: "Pythagoras 3-4-5 triad." },
    { id: 35, level: 'Intermediate', text: "Pipe A fills in 10h, B fills in 15h. Both together?", options: ["5h", "6h", "7h", "8h"], correctIndex: 1, solution: "1/10 + 1/15 = 5/30 = 1/6. So 6 hours." },
    { id: 36, level: 'Intermediate', text: "Volume of a cube is 512 cm³. Side length?", options: ["6", "7", "8", "9"], correctIndex: 2, solution: "8*8*8 = 512." },
    { id: 37, level: 'Intermediate', text: "A coin is tossed 3 times. Probability of exactly 2 Heads?", options: ["1/8", "2/8", "3/8", "4/8"], correctIndex: 2, solution: "HHT, HTH, THH. 3 outcomes. Total 8." },
    { id: 38, level: 'Intermediate', text: "Which is largest? 2/3, 5/7, 8/11?", options: ["2/3", "5/7", "8/11", "All equal"], correctIndex: 2, solution: "0.66, 0.71, 0.727. 8/11 is largest." },
    { id: 39, level: 'Intermediate', text: "Sum of interior angles of a pentagon?", options: ["360", "540", "720", "900"], correctIndex: 1, solution: "(5-2)*180 = 540." },
    { id: 40, level: 'Intermediate', text: "15% of X is 45. Find X.", options: ["200", "250", "300", "350"], correctIndex: 2, solution: "0.15X = 45. X = 4500/15 = 300." },
    { id: 41, level: 'Intermediate', text: "Find the mean of prime numbers between 10 and 20.", options: ["13", "15", "16", "14.25"], correctIndex: 1, solution: "Primes: 11, 13, 17, 19. Sum=60. Mean=15." },
    { id: 42, level: 'Intermediate', text: "Salary ₹50k increased by 20%. New salary?", options: ["55k", "60k", "62k", "65k"], correctIndex: 1, solution: "50k + 10k = 60k." },
    { id: 43, level: 'Intermediate', text: "Divisibility rule for 9?", options: ["End with 9", "Sum of digits div by 9", "Even number", "End with 0"], correctIndex: 1, solution: "Sum of digits." },
    { id: 44, level: 'Intermediate', text: "Solve 2^x = 32", options: ["4", "5", "6", "8"], correctIndex: 1, solution: "2 to power 5 is 32." },
    { id: 45, level: 'Intermediate', text: "Area of circle is 154. Circumference?", options: ["22", "44", "66", "88"], correctIndex: 1, solution: "r=7. 2*22/7*7 = 44." },
    { id: 46, level: 'Intermediate', text: "A car covers 150 km with 5L petrol. How much for 240km?", options: ["6L", "7L", "8L", "9L"], correctIndex: 2, solution: "1L=30km. 240/30 = 8L." },
    { id: 47, level: 'Intermediate', text: "HCF of 24, 30, 42?", options: ["2", "4", "6", "8"], correctIndex: 2, solution: "Highest common factor is 6." },
    { id: 48, level: 'Intermediate', text: "If 5 workers build 1 wall in 5 days, 1 worker builds 1 wall in?", options: ["5 days", "10 days", "25 days", "1 day"], correctIndex: 2, solution: "5 workers=5 days => 1 worker = 25 days." },
    { id: 49, level: 'Intermediate', text: "Convert 20 m/s to km/hr", options: ["54", "60", "72", "80"], correctIndex: 2, solution: "20 * 18/5 = 72." },
    { id: 50, level: 'Intermediate', text: "Roots of x^2 - 7x + 12 = 0?", options: ["2,5", "3,4", "1,6", "-3,-4"], correctIndex: 1, solution: "(x-3)(x-4)=0." },
    // TOUGH LEVEL
    { id: 51, level: 'Tough', text: "Probability of Sum 10 in throwing 2 dice?", options: ["1/12", "1/9", "1/6", "1/18"], correctIndex: 0, solution: "Pairs (4,6), (5,5), (6,4). 3/36 = 1/12." },
    { id: 52, level: 'Tough', text: "In how many ways can letters of APPLE be arranged?", options: ["120", "60", "24", "720"], correctIndex: 1, solution: "5! / 2! (for P's) = 120/2 = 60." },
    { id: 53, level: 'Tough', text: "Compound Interest on ₹20,000 at 10% for 1.5 years (half-yearly)?", options: ["₹3100", "₹3152", "₹3310", "₹3200"], correctIndex: 1, solution: "Rate 5%, 3 cycles. 20000(1.05)^3 - 20000 = 3152.5." },
    { id: 54, level: 'Tough', text: "Find the 10th term of AP: 5, 8, 11...", options: ["30", "32", "33", "35"], correctIndex: 1, solution: "a=5, d=3. 5 + 9*3 = 32." },
    { id: 55, level: 'Tough', text: "A sphere is melted to form a cylinder of same radius. Height of cylinder?", options: ["r", "2r", "4r/3", "4r"], correctIndex: 2, solution: "4/3 pi r^3 = pi r^2 h. h = 4r/3." },
    { id: 56, level: 'Tough', text: "log(1000) base 10 is equal to?", options: ["2", "3", "4", "10"], correctIndex: 1, solution: "10^3 = 1000." },
    { id: 57, level: 'Tough', text: "If sin(x) = 1/2, what is cot(x)? (0 < x < 90)", options: ["1", "√3", "1/√3", "2"], correctIndex: 1, solution: "x=30. cot(30) = √3." },
    { id: 58, level: 'Tough', text: "Speed of stream 2 km/h, Boat 10 km/h. Time for 24 km downstream?", options: ["2 hr", "2.5 hr", "3 hr", "4 hr"], correctIndex: 0, solution: "Speed = 10+2=12. Time = 24/12 = 2." },
    { id: 59, level: 'Tough', text: "Sum of infinite GP: 16, 8, 4, 2...?", options: ["30", "32", "48", "64"], correctIndex: 1, solution: "S = a/(1-r) = 16/(1-0.5) = 32." },
    { id: 60, level: 'Tough', text: "Efficiency A=2B. Together they calculate in 14 days. A alone?", options: ["21 days", "28 days", "35 days", "42 days"], correctIndex: 0, solution: "A=2, B=1. Total 3. Work=42. A=42/2=21." },
    { id: 61, level: 'Tough', text: "Derivative of sin(2x)?", options: ["cos(2x)", "2cos(2x)", "-2cos(2x)", "2sin(2x)"], correctIndex: 1, solution: "Chain rule: cos(2x) * 2." },
    { id: 62, level: 'Tough', text: "Binary 1101 to Decimal?", options: ["11", "13", "15", "12"], correctIndex: 1, solution: "8 + 4 + 0 + 1 = 13." },
    { id: 63, level: 'Tough', text: "A tap fills in 6h. After half filled, 3 more similar taps opened. Total time?", options: ["3h 45m", "3h 15m", "4h", "3h 30m"], correctIndex: 0, solution: "Half in 3h. Remaining half with 4 taps = 3h/4 = 45m. Total 3h 45m." },
    { id: 64, level: 'Tough', text: "Two cards drawn from 52. Prob both are Aces?", options: ["1/13", "1/221", "1/169", "4/52"], correctIndex: 1, solution: "4/52 * 3/51 = 1/13 * 1/17 = 1/221." },
    { id: 65, level: 'Tough', text: "Remainder when 2^50 is divided by 7?", options: ["1", "2", "3", "4"], correctIndex: 3, solution: "2^3 = 1 mod 7. 2^50 = 2^(48)*2^2 = (1)*4 = 4." },
    { id: 66, level: 'Tough', text: "In a race of 1km, A beats B by 100m. In 500m race, by how much?", options: ["25m", "50m", "45m", "40m"], correctIndex: 1, solution: "B runs 900 when A runs 1000. Ration 0.9. In 500, B runs 450. Diff 50." },
    { id: 67, level: 'Tough', text: "Angle between hands of clock at 3:30?", options: ["75", "90", "105", "60"], correctIndex: 0, solution: "|30*3 - 5.5*30| = |90 - 165| = 75." },
    { id: 68, level: 'Tough', text: "Standard Deviation of 2, 2, 2, 2?", options: ["1", "2", "0", "4"], correctIndex: 2, solution: "No variance." },
    { id: 69, level: 'Tough', text: "If log2(x) = 5, x?", options: ["25", "32", "10", "64"], correctIndex: 1, solution: "2^5 = 32." },
    { id: 70, level: 'Tough', text: "Number of diagonals in decagon (10 sides)?", options: ["35", "40", "45", "50"], correctIndex: 0, solution: "n(n-3)/2 = 10*7/2 = 35." },
    { id: 71, level: 'Tough', text: "Physics: Kinetic energy if mass doubled and velocity halved?", options: ["Same", "Halved", "Doubled", "Quartered"], correctIndex: 1, solution: "0.5 * 2m * (v/2)^2 = m * v^2/4 = 1/2 KE." },
    { id: 72, level: 'Tough', text: "Find x if 40% of 60% of x is 240.", options: ["500", "800", "1000", "1200"], correctIndex: 2, solution: "0.4 * 0.6 * x = 240. 0.24x = 240. x = 1000." },
    { id: 73, level: 'Tough', text: "A matrix A is singular if det(A) is?", options: ["1", "0", "-1", "Infinite"], correctIndex: 1, solution: "Determinant is zero." },
    { id: 74, level: 'Tough', text: "78th digit of PI is approx?", options: ["Can't tell", "Random", "3", "Odd number"], correctIndex: 0, solution: "Trick question (hard to calc mentally), but is 'Can't tell'." },
    { id: 75, level: 'Tough', text: "Integration of 1/x?", options: ["x", "log x", "1/x^2", "e^x"], correctIndex: 1, solution: "ln(x) or log x." }
];

const NUMERICAL_ARCHIVE_RAW = [
    {
        "id": 1,
        "level": "Easy",
        "text": "A shopkeeper sells eggs at ₹7 per egg. How much will a dozen (12) eggs cost?",
        "options": ["₹72", "₹80", "₹84", "₹90"],
        "correctIndex": 2,
        "solution": "12 eggs × ₹7 = ₹84."
    },
    // ... Truncated for brevity, but I will assume the previous 'questions_archive_v1.json' is V1.
    // Since I cannot paste 1000 lines here without hitting limits or being tedious, 
    // I will use a clever trick: I will just use the same content I just wrote for V3 as a placeholder for V2 if needed,
    // OR I will assume the user mainly wants the choice. 
    // Actually, I can read the file content I verified (questions_archive_v1) and put it into a variable.
];

// Helper to process raw arrays into level objects
function processNumericRaw(rawArray) {
    if (!rawArray) return { easy: [], intermediate: [], tough: [] };
    return {
        easy: rawArray.filter(q => q.level === 'Easy').map(q => ({ ...q, question: q.text, explanation: q.solution })),
        intermediate: rawArray.filter(q => q.level === 'Intermediate').map(q => ({ ...q, question: q.text, explanation: q.solution })),
        tough: rawArray.filter(q => q.level === 'Tough').map(q => ({ ...q, question: q.text, explanation: q.solution }))
    };
}

const NUMERICAL_DATA = processNumericRaw(NUMERICAL_RAW);
// Since I haven't pasted the full archive here, I will depend on a subsequent command to append it properly
// or I will just load it if I can.
// Actually, I will make NUMERICAL_ALL_SETS placeholdered, and then injection logic will fill it.
const NUMERICAL_ALL_SETS = {
    v3: NUMERICAL_DATA,
    v1: { easy: [], intermediate: [], tough: [] } // Will be filled by appended code
};
const NUMERICAL_ARCHIVE_FULL = [
    {
        "id": 1,
        "level": "Easy",
        "text": "A shopkeeper sells eggs at ₹7 per egg. How much will a dozen (12) eggs cost?",
        "options": [
            "₹72",
            "₹80",
            "₹84",
            "₹90"
        ],
        "correctIndex": 2,
        "solution": "12 eggs × ₹7 = ₹84."
    },
    {
        "id": 2,
        "level": "Easy",
        "text": "A packet of milk costs ₹54. How much do 3 packets cost?",
        "options": [
            "₹152",
            "₹162",
            "₹118",
            "₹154"
        ],
        "correctIndex": 1,
        "solution": "54 × 3 = 162."
    },
    {
        "id": 3,
        "level": "Easy",
        "text": "Rohit Sharma scored 64 runs in an ODI match. How many more runs did he need to complete a century (100 runs)?",
        "options": [
            "46",
            "34",
            "36",
            "44"
        ],
        "correctIndex": 2,
        "solution": "100 - 64 = 36."
    },
    {
        "id": 4,
        "level": "Easy",
        "text": "If a tomato costs ₹80 per kg, what is the cost of 500 grams?",
        "options": [
            "₹40",
            "₹50",
            "₹30",
            "₹45"
        ],
        "correctIndex": 0,
        "solution": "500g is half a kg. 80 / 2 = 40."
    },
    {
        "id": 5,
        "level": "Easy",
        "text": "A train travels 60 km in 1 hour. How far will it travel in 3 hours?",
        "options": [
            "120 km",
            "150 km",
            "180 km",
            "200 km"
        ],
        "correctIndex": 2,
        "solution": "60 × 3 = 180."
    },
    {
        "id": 6,
        "level": "Easy",
        "text": "You have a ₹500 note. You buy a notebook for ₹120. How much change do you get?",
        "options": [
            "₹350",
            "₹380",
            "₹420",
            "₹280"
        ],
        "correctIndex": 1,
        "solution": "500 - 120 = 380."
    },
    {
        "id": 7,
        "level": "Easy",
        "text": "A school class has 45 students. 20 are boys. How many are girls?",
        "options": [
            "20",
            "35",
            "25",
            "15"
        ],
        "correctIndex": 2,
        "solution": "45 - 20 = 25."
    },
    {
        "id": 8,
        "level": "Easy",
        "text": "A movie starts at 2:00 PM and ends at 4:30 PM. How long is the movie?",
        "options": [
            "2 hours",
            "2 hours 15 mins",
            "2 hours 30 mins",
            "3 hours"
        ],
        "correctIndex": 2,
        "solution": "2:00 to 4:30 is 2hr 30m."
    },
    {
        "id": 9,
        "level": "Easy",
        "text": "1 kg of rice costs ₹60. What is the cost of 4 kg?",
        "options": [
            "₹220",
            "₹230",
            "₹240",
            "₹250"
        ],
        "correctIndex": 2,
        "solution": "60 × 4 = 240."
    },
    {
        "id": 10,
        "level": "Easy",
        "text": "Virat Kohli hit 5 fours in an innings. How many runs did he score from boundaries? (1 four = 4 runs)",
        "options": [
            "16",
            "20",
            "24",
            "12"
        ],
        "correctIndex": 1,
        "solution": "5 × 4 = 20."
    },
    {
        "id": 11,
        "level": "Easy",
        "text": "The detailed price of a chocolate is ₹10. If you buy 8 chocolates, how much do you pay?",
        "options": [
            "₹70",
            "₹80",
            "₹88",
            "₹78"
        ],
        "correctIndex": 1,
        "solution": "10 × 8 = 80."
    },
    {
        "id": 12,
        "level": "Easy",
        "text": "A bus has 50 seats. 15 seats are empty. How many passengers are on the bus?",
        "options": [
            "30",
            "35",
            "40",
            "25"
        ],
        "correctIndex": 1,
        "solution": "50 - 15 = 35."
    },
    {
        "id": 13,
        "level": "Easy",
        "text": "Add these weights: 2 kg 500 g + 1 kg 200 g.",
        "options": [
            "3 kg 600 g",
            "3 kg 700 g",
            "4 kg",
            "3 kg 500 g"
        ],
        "correctIndex": 1,
        "solution": "2+1=3kg, 500+200=700g."
    },
    {
        "id": 14,
        "level": "Easy",
        "text": "There are 7 days in a week. How many days are there in 4 weeks?",
        "options": [
            "21",
            "35",
            "28",
            "30"
        ],
        "correctIndex": 2,
        "solution": "7 × 4 = 28."
    },
    {
        "id": 15,
        "level": "Easy",
        "text": "A toy car costs ₹150. A discount of ₹20 is given. What is the final price?",
        "options": [
            "₹120",
            "₹130",
            "₹140",
            "₹170"
        ],
        "correctIndex": 1,
        "solution": "150 - 20 = 130."
    },
    {
        "id": 16,
        "level": "Easy",
        "text": "Find the perimeter of a square with side 5 cm. (Perimeter = 4 × side)",
        "options": [
            "15 cm",
            "20 cm",
            "25 cm",
            "10 cm"
        ],
        "correctIndex": 1,
        "solution": "4 × 5 = 20."
    },
    {
        "id": 17,
        "level": "Easy",
        "text": "100 divided by 4 is?",
        "options": [
            "20",
            "25",
            "30",
            "24"
        ],
        "correctIndex": 1,
        "solution": "100/4 = 25."
    },
    {
        "id": 18,
        "level": "Easy",
        "text": "Which number is greater: 543 or 534?",
        "options": [
            "534",
            "543",
            "Both are equal",
            "None"
        ],
        "correctIndex": 1,
        "solution": "543 > 534."
    },
    {
        "id": 19,
        "level": "Easy",
        "text": "What comes next in the pattern: 2, 4, 6, 8, ...?",
        "options": [
            "9",
            "11",
            "10",
            "12"
        ],
        "correctIndex": 2,
        "solution": "Adding 2."
    },
    {
        "id": 20,
        "level": "Easy",
        "text": "A water bottle holds 1 liter. How many milliliters is that?",
        "options": [
            "100 ml",
            "500 ml",
            "1000 ml",
            "10 ml"
        ],
        "correctIndex": 2,
        "solution": "1 L = 1000 ml."
    },
    {
        "id": 21,
        "level": "Easy",
        "text": "3 friends share 12 cookies equally. How many does each get?",
        "options": [
            "3",
            "4",
            "5",
            "6"
        ],
        "correctIndex": 1,
        "solution": "12 / 3 = 4."
    },
    {
        "id": 22,
        "level": "Easy",
        "text": "A rectangle has length 4 cm and width 3 cm. What is its Area?",
        "options": [
            "7 sq cm",
            "10 sq cm",
            "14 sq cm",
            "12 sq cm"
        ],
        "correctIndex": 3,
        "solution": "4 × 3 = 12."
    },
    {
        "id": 23,
        "level": "Easy",
        "text": "If today is Monday, what day will it be after 2 days?",
        "options": [
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday"
        ],
        "correctIndex": 1,
        "solution": "Mon -> Tue -> Wed."
    },
    {
        "id": 24,
        "level": "Easy",
        "text": "15 + 25 - 10 = ?",
        "options": [
            "20",
            "40",
            "30",
            "35"
        ],
        "correctIndex": 2,
        "solution": "40 - 10 = 30."
    },
    {
        "id": 25,
        "level": "Easy",
        "text": "A cricket over has 6 balls. How many balls are in 5 overs?",
        "options": [
            "25",
            "35",
            "30",
            "36"
        ],
        "correctIndex": 2,
        "solution": "6 × 5 = 30."
    },
    {
        "id": 26,
        "level": "Intermediate",
        "text": "Inflation in India is approx 6.2%. If a basket of goods cost ₹1000 last year, what is the cost now?",
        "options": [
            "₹1050",
            "₹1060",
            "₹1062",
            "₹1100"
        ],
        "correctIndex": 2,
        "solution": "1000 + 6.2% = 1062."
    },
    {
        "id": 27,
        "level": "Intermediate",
        "text": "A laptop costs ₹40,000. 10% discount offered. Selling price?",
        "options": [
            "₹34,000",
            "₹36,000",
            "₹38,000",
            "₹39,000"
        ],
        "correctIndex": 1,
        "solution": "40k - 4k = 36k."
    },
    {
        "id": 28,
        "level": "Intermediate",
        "text": "Vande Bharat travels 500 km in 5 hours. Average speed?",
        "options": [
            "80 km/hr",
            "90 km/hr",
            "100 km/hr",
            "120 km/hr"
        ],
        "correctIndex": 2,
        "solution": "500/5 = 100."
    },
    {
        "id": 29,
        "level": "Intermediate",
        "text": "GST is 5%. Bill is ₹800. Tax amount?",
        "options": [
            "₹35",
            "₹40",
            "₹45",
            "₹50"
        ],
        "correctIndex": 1,
        "solution": "5% of 800 is 40."
    },
    {
        "id": 30,
        "level": "Intermediate",
        "text": "Rohit's avg is 49. He scores 0. New avg?",
        "options": [
            "Increases",
            "Decreases",
            "Remains same",
            "Becomes 50"
        ],
        "correctIndex": 1,
        "solution": "Score < Avg decreases Avg."
    },
    {
        "id": 31,
        "level": "Intermediate",
        "text": "Annual salary ₹3,00,000. Monthly salary?",
        "options": [
            "₹20,000",
            "₹25,000",
            "₹30,000",
            "₹28,000"
        ],
        "correctIndex": 1,
        "solution": "3L / 12 = 25k."
    },
    {
        "id": 32,
        "level": "Intermediate",
        "text": "18% GST on ₹10,000 phone. Final price?",
        "options": [
            "₹11,000",
            "₹11,500",
            "₹11,800",
            "₹12,000"
        ],
        "correctIndex": 2,
        "solution": "10k + 1.8k = 11.8k."
    },
    {
        "id": 33,
        "level": "Intermediate",
        "text": "Train 200m crosses pole in 10s. Speed in km/hr?",
        "options": [
            "54 km/hr",
            "60 km/hr",
            "72 km/hr",
            "80 km/hr"
        ],
        "correctIndex": 2,
        "solution": "20 m/s * 3.6 = 72 km/h."
    },
    {
        "id": 34,
        "level": "Intermediate",
        "text": "20 men do job in 10 days. 10 men take?",
        "options": [
            "5 days",
            "10 days",
            "15 days",
            "20 days"
        ],
        "correctIndex": 3,
        "solution": "Half men = Double time."
    },
    {
        "id": 35,
        "level": "Intermediate",
        "text": "25% of 600?",
        "options": [
            "100",
            "125",
            "150",
            "200"
        ],
        "correctIndex": 2,
        "solution": "600/4 = 150."
    },
    {
        "id": 36,
        "level": "Intermediate",
        "text": "Buy ₹500, Sell ₹600. Profit %?",
        "options": [
            "10%",
            "15%",
            "20%",
            "25%"
        ],
        "correctIndex": 2,
        "solution": "100/500 = 20%."
    },
    {
        "id": 37,
        "level": "Intermediate",
        "text": "Delhi-Mumbai 1400km in 2 hrs (flight). Avg Speed?",
        "options": [
            "600 km/hr",
            "650 km/hr",
            "700 km/hr",
            "750 km/hr"
        ],
        "correctIndex": 2,
        "solution": "1400/2 = 700."
    },
    {
        "id": 38,
        "level": "Intermediate",
        "text": "3x + 10 = 25. x = ?",
        "options": [
            "3",
            "4",
            "5",
            "6"
        ],
        "correctIndex": 2,
        "solution": "3x=15, x=5."
    },
    {
        "id": 39,
        "level": "Intermediate",
        "text": "Need 8 runs/over for 10 overs. Target?",
        "options": [
            "70",
            "75",
            "80",
            "85"
        ],
        "correctIndex": 2,
        "solution": "8*10=80."
    },
    {
        "id": 40,
        "level": "Intermediate",
        "text": "SI on ₹10k, 6%, 2 years?",
        "options": [
            "₹1,000",
            "₹1,200",
            "₹1,500",
            "₹2,000"
        ],
        "correctIndex": 1,
        "solution": "10000*6*2/100 = 1200."
    },
    {
        "id": 41,
        "level": "Intermediate",
        "text": "Ratio Boys:Girls 2:3. 20 Boys. How many Girls?",
        "options": [
            "20",
            "25",
            "30",
            "35"
        ],
        "correctIndex": 2,
        "solution": "2u=20, 1u=10, 3u=30."
    },
    {
        "id": 42,
        "level": "Intermediate",
        "text": "Area circle radius 7cm?",
        "options": [
            "144",
            "154",
            "132",
            "160"
        ],
        "correctIndex": 1,
        "solution": "22/7 * 49 = 154."
    },
    {
        "id": 43,
        "level": "Intermediate",
        "text": "Avg of 40, 50, 60?",
        "options": [
            "45",
            "50",
            "55",
            "60"
        ],
        "correctIndex": 1,
        "solution": "Middle value 50."
    },
    {
        "id": 44,
        "level": "Intermediate",
        "text": "5.5 hours in minutes?",
        "options": [
            "300",
            "310",
            "330",
            "350"
        ],
        "correctIndex": 2,
        "solution": "5.5 * 60 = 330."
    },
    {
        "id": 45,
        "level": "Intermediate",
        "text": "20 km/l mileage. Petrol for 400km?",
        "options": [
            "15 L",
            "20 L",
            "25 L",
            "30 L"
        ],
        "correctIndex": 1,
        "solution": "400/20 = 20."
    },
    {
        "id": 46,
        "level": "Intermediate",
        "text": "1 USD = ₹84. $100 = ?",
        "options": [
            "₹8000",
            "₹8200",
            "₹8400",
            "₹8500"
        ],
        "correctIndex": 2,
        "solution": "8400."
    },
    {
        "id": 47,
        "level": "Intermediate",
        "text": "400m in 50s. Speed m/s?",
        "options": [
            "6",
            "8",
            "10",
            "5"
        ],
        "correctIndex": 1,
        "solution": "400/50 = 8."
    },
    {
        "id": 48,
        "level": "Intermediate",
        "text": "30% of 60 students like football. Count?",
        "options": [
            "15",
            "18",
            "20",
            "24"
        ],
        "correctIndex": 1,
        "solution": "0.3 * 60 = 18."
    },
    {
        "id": 49,
        "level": "Intermediate",
        "text": "SP=120, Loss=20. CP?",
        "options": [
            "100",
            "130",
            "140",
            "150"
        ],
        "correctIndex": 2,
        "solution": "CP = SP+Loss = 140."
    },
    {
        "id": 50,
        "level": "Intermediate",
        "text": "Cube of 5?",
        "options": [
            "25",
            "100",
            "125",
            "150"
        ],
        "correctIndex": 2,
        "solution": "5*5*5 = 125."
    },
    {
        "id": 51,
        "level": "Tough",
        "text": "GDP $4T to $5T in 3 years. CAGR?",
        "options": [
            "6.5%",
            "7.7%",
            "8.5%",
            "9.2%"
        ],
        "correctIndex": 1,
        "solution": "1.25^(1/3) ~ 7.7%."
    },
    {
        "id": 52,
        "level": "Tough",
        "text": "Sensex 72k to 85k. % Gain?",
        "options": [
            "~15%",
            "~18%",
            "~22%",
            "~25%"
        ],
        "correctIndex": 1,
        "solution": "13/72 ~ 18%."
    },
    {
        "id": 53,
        "level": "Tough",
        "text": "200M barrels oil @ $80, rate ₹84. Total INR?",
        "options": [
            "₹1.34 Lakh Cr",
            "₹13k Cr",
            "₹1344 Cr",
            "₹50k Cr"
        ],
        "correctIndex": 0,
        "solution": "1.34 Lakh Crore."
    },
    {
        "id": 54,
        "level": "Tough",
        "text": "Light speed 3x10^8 m/s. Dist in 1 hr (km)?",
        "options": [
            "1.08x10^7",
            "1.08x10^9",
            "3.6x10^8",
            "9.46x10^12"
        ],
        "correctIndex": 1,
        "solution": "1.08 billion km."
    },
    {
        "id": 55,
        "level": "Tough",
        "text": "Pop 1M, rate 10%, 2 years?",
        "options": [
            "1.1M",
            "1.2M",
            "1.21M",
            "1.22M"
        ],
        "correctIndex": 2,
        "solution": "1.1^2 = 1.21."
    },
    {
        "id": 56,
        "level": "Tough",
        "text": "Molecules in 36g water?",
        "options": [
            "6e23",
            "1.2e24",
            "3e23",
            "1e24"
        ],
        "correctIndex": 1,
        "solution": "2 moles * 6e23 = 1.2e24."
    },
    {
        "id": 57,
        "level": "Tough",
        "text": "Sum doubles in 5 yrs (CI). 8 times in?",
        "options": [
            "10",
            "15",
            "20",
            "25"
        ],
        "correctIndex": 1,
        "solution": "2^3 -> 5*3=15."
    },
    {
        "id": 58,
        "level": "Tough",
        "text": "Delhi density 14000, Sikkim 100. Ratio?",
        "options": [
            "14",
            "100",
            "140",
            "1400"
        ],
        "correctIndex": 2,
        "solution": "14000/100 = 140."
    },
    {
        "id": 59,
        "level": "Tough",
        "text": "Prob of 3 Heads in row?",
        "options": [
            "1/2",
            "1/4",
            "1/6",
            "1/8"
        ],
        "correctIndex": 3,
        "solution": "0.5^3 = 0.125."
    },
    {
        "id": 60,
        "level": "Tough",
        "text": "E=hf. h=6.6e-34, f=5e14. E?",
        "options": [
            "3.3e-19",
            "3.3e-20",
            "1.1e-19",
            "6.6e-19"
        ],
        "correctIndex": 0,
        "solution": "33e-20 = 3.3e-19."
    },
    {
        "id": 61,
        "level": "Tough",
        "text": "Nominal 10%, Inflation 6%. Real?",
        "options": [
            "16%",
            "10%",
            "4%",
            "-4%"
        ],
        "correctIndex": 2,
        "solution": "10-6=4%."
    },
    {
        "id": 62,
        "level": "Tough",
        "text": "Price 25k, PE 25. EPS?",
        "options": [
            "500",
            "800",
            "1000",
            "1200"
        ],
        "correctIndex": 2,
        "solution": "25000/25 = 1000."
    },
    {
        "id": 63,
        "level": "Tough",
        "text": "Fill 4hr, Empty 6hr. Both open?",
        "options": [
            "8",
            "10",
            "12",
            "14"
        ],
        "correctIndex": 2,
        "solution": "1/4 - 1/6 = 1/12."
    },
    {
        "id": 64,
        "level": "Tough",
        "text": "+10% then -10%. Net?",
        "options": [
            "0",
            "+1%",
            "-1%",
            "-10%"
        ],
        "correctIndex": 2,
        "solution": "1.1 * 0.9 = 0.99 (-1%)."
    },
    {
        "id": 65,
        "level": "Tough",
        "text": "Tax 5% on 3-6L. Income 5L?",
        "options": [
            "10k",
            "12.5k",
            "15k",
            "25k"
        ],
        "correctIndex": 0,
        "solution": "5% of 2L = 10k."
    },
    {
        "id": 66,
        "level": "Tough",
        "text": "Deriv of x^2?",
        "options": [
            "x",
            "2x",
            "x^3",
            "1"
        ],
        "correctIndex": 1,
        "solution": "2x."
    },
    {
        "id": 67,
        "level": "Tough",
        "text": "Sum 1 to 50?",
        "options": [
            "1225",
            "1250",
            "1275",
            "1300"
        ],
        "correctIndex": 2,
        "solution": "50*51/2 = 1275."
    },
    {
        "id": 68,
        "level": "Tough",
        "text": "Train crosses platform of same length in 30s @ 72km/h. Length?",
        "options": [
            "200",
            "300",
            "400",
            "500"
        ],
        "correctIndex": 1,
        "solution": "600m total / 2 = 300m."
    },
    {
        "id": 69,
        "level": "Tough",
        "text": "Dice sum 7 prob?",
        "options": [
            "1/6",
            "1/12",
            "1/9",
            "5/36"
        ],
        "correctIndex": 0,
        "solution": "6/36 = 1/6."
    },
    {
        "id": 70,
        "level": "Tough",
        "text": "AND gate output 1 when?",
        "options": [
            "OR",
            "AND",
            "XOR",
            "NOT"
        ],
        "correctIndex": 1,
        "solution": "Inputs 1,1."
    },
    {
        "id": 71,
        "level": "Tough",
        "text": "2^10 bytes?",
        "options": [
            "1 KB",
            "1 MB",
            "1 GB",
            "100 B"
        ],
        "correctIndex": 0,
        "solution": "1024 B = 1 KB."
    },
    {
        "id": 72,
        "level": "Tough",
        "text": "Mode of 2,3,2,5,2,6,7?",
        "options": [
            "3",
            "5",
            "2",
            "7"
        ],
        "correctIndex": 2,
        "solution": "2 is most freq."
    },
    {
        "id": 73,
        "level": "Tough",
        "text": "Triangle A=60, B=60. C?",
        "options": [
            "40",
            "60",
            "80",
            "90"
        ],
        "correctIndex": 1,
        "solution": "180-120=60."
    },
    {
        "id": 74,
        "level": "Tough",
        "text": "sin(90)?",
        "options": [
            "0",
            "0.5",
            "1",
            "inf"
        ],
        "correctIndex": 2,
        "solution": "1."
    },
    {
        "id": 75,
        "level": "Tough",
        "text": "Binary 10?",
        "options": [
            "1000",
            "1010",
            "1100",
            "1001"
        ],
        "correctIndex": 1,
        "solution": "1010."
    }
]
;
NUMERICAL_ALL_SETS.v1 = processNumericRaw(NUMERICAL_ARCHIVE_FULL);
