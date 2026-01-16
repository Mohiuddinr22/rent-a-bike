const mongoose = require('mongoose');

const bikeSchema = mongoose.Schema({
    bikeID: {
        type: String,
        required: true
    },
    model: {
        type: String,
        required: true
    },
    type: {
        type: String,
        required: true,
        enum: [
            "Mountain Bike",
            "Road Bike",
            "Hybrid Bike",
            "Cruiser Bike",
            "BMX Bike",
            "Touring Bike",
            "Folding Bike",
            "Cyclocross Bike",
            "Track Bike",
            "Fixed-Gear Bike",
            "Recumbent Bike",
            "Electric Bike",
            "Fat Bike",
            "City Bike",
            "Gravel Bike",
            "Tandem Bike",
            "Cargo Bike",
            "Triathlon Bike",
            "Enduro Bike",
            "Downhill Bike",
            "Trail Bike",
            "Cross Country Bike",
            "All-Mountain Bike",
            "Dirt Jump Bike",
            "Freestyle BMX",
            "Flatland BMX",
            "Touring E-Bike",
            "Commuter Bike",
            "Folding E-Bike",
            "Touring Road Bike",
            "Compact Road Bike",
            "Fitness Bike",
            "Adventure Bike",
            "Bikepacking Bike",
            "Rigid Mountain Bike",
            "Kids' Bike",
            "Balance Bike",
            "Tricycle",
            "Hardtail Mountain Bike",
            "Full-Suspension Mountain Bike",
            "Singlespeed Bike",
            "Step-Through Bike",
            "Mini BMX",
            "BMX Race Bike",
            "Gravel E-Bike",
            "Mini Velo",
            "Mixte Bike",
            "Penny Farthing",
            "Chopper Bike",
            "Street Bike",
            "Sport Bike",
            "Standard Motorcycle",
            "Dual-Sport Motorcycle",
            "Scooter",
            "Moped",
            "Off-Road Bike",
            "Dirt Bike",
            "Supermoto",
            "Café Racer",
            "Bobber",
            "Scrambler",
            "Flat Tracker",
            "Mini Bike",
            "Pocket Bike",
            "Electric Motorcycle",
            "Electric Scooter",
            "Fat Tire Bike",
            "Trial Bike",
            "Motorized Bicycle",
            "Trials Motorcycle",
            "Vintage Motorcycle",
            "Retro Motorcycle",
            "Classic Motorcycle",
            "Electric Moped",
            "Kick Scooter",
            "Hoverboard",
            "Unicycle",
            "Electric Unicycle",
            "Trike Motorcycle"
        ]
    },
    brand: {
        type: String,
        required: true,
        enum: ["Harley-Davidson", "Ducati", "BMW", "Yamaha", "Honda", "Kawasaki",
                "Suzuki", "Triumph", "Indian", "KTM", "Aprilia", "Royal Enfield",
                "MV Agusta", "Moto Guzzi", "Husqvarna", "Benelli", "Victory", 
                "Bajaj", "Hero", "Mahindra", "Norton", "Bimota", "Can-Am",
                "GASGAS", "Zongshen", "SYM", "CFMoto", "Zero Motorcycles",
                "Energica", "Lightning Motorcycles", "Arcimoto", "Trek", "Giant", "Specialized", "Cannondale", "Santa Cruz", "Marin",
                "Raleigh", "GT", "Kona", "Huffy", "Schwinn", "Jamis", "Canyon",
                "Surlly", "Transition", "Fuji", "Sixthreezero", "Felt", "Orbea",
                "Electra", "Evil", "Rocky Mountain", "Niner", "Ibis", "Mongoose",
                "Woom", "Yeti Cycles", "Acheer", "Giordana", "Bianchi", "Cube",
                "Salsa", "Cervelo", "Merida", "Vilano", "6KU", "Kestrel", "Montague",
                "Sage Titanium Bicycles", "Priority Bicycle", "Addmotor", "Pure Fix Bikes",
                "Fortified Bikes", "Scotto", "Colnago", "Magnum Bikes", "Brompton",
                "Tommaso", "Alchemy Bikes", "All-City Bikes", "Ghost Cycles",
                "Devinici Bikes", "Beio Bikes", "Critical / Retrospec Cycles",
                "Co-Op Cycles", "Marcy Bikes", "Exerpeutic Bikes", "Firmstrong",
                "Pinarello"]
    },
    rph: {
        type: Number
    },
    standID: {
        type: String
    },
    condition: {
        type: String,
        enum: ["Very Bad", "Bad", "Normal", "Good", "Very Good", "Excellent"]
    },
    status: {
        type: String,
        enum: ["Available", "Unavailable"]
    },
    rating: {
        type: Number
    }
});

const Bike = mongoose.model('Bike', bikeSchema);

module.exports = Bike;