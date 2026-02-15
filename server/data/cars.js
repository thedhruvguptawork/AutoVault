const cars = [

{ id:1, brand:"Honda", model:"Civic", year:2023, engine:"2.0L I4", hp:158, transmission:"CVT", topSpeed:200, priceINR:2200000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1619767886558-efdc259cde1a" },

{ id:2, brand:"Toyota", model:"Corolla", year:2023, engine:"1.8L I4", hp:138, transmission:"CVT", topSpeed:195, priceINR:1800000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1580273916550-e323be2ae537" },

{ id:3, brand:"Hyundai", model:"Verna", year:2023, engine:"1.5L Turbo", hp:160, transmission:"DCT", topSpeed:210, priceINR:1700000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1549924231-f129b911e442" },

{ id:4, brand:"Maruti Suzuki", model:"Baleno", year:2023, engine:"1.2L I4", hp:90, transmission:"Manual", topSpeed:180, priceINR:900000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1553440569-bcc63803a83d" },

{ id:5, brand:"Tata", model:"Nexon", year:2023, engine:"1.2L Turbo", hp:118, transmission:"Manual", topSpeed:180, priceINR:1400000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1593941707882-a5bac6861d75" },

{ id:6, brand:"Mahindra", model:"XUV700", year:2023, engine:"2.0L Turbo", hp:197, transmission:"Automatic", topSpeed:200, priceINR:2400000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1621135802920-133df287f89c" },

{ id:7, brand:"Kia", model:"Seltos", year:2023, engine:"1.5L Turbo", hp:158, transmission:"DCT", topSpeed:200, priceINR:1600000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1617531653332-bd46c24f2068" },

{ id:8, brand:"Skoda", model:"Slavia", year:2023, engine:"1.5L TSI", hp:148, transmission:"DSG", topSpeed:210, priceINR:1800000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1552519507-da3b142c6e3d" },

{ id:9, brand:"Volkswagen", model:"Virtus", year:2023, engine:"1.5L TSI", hp:148, transmission:"DSG", topSpeed:210, priceINR:1750000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1583267746897-2cf415887172" },

{ id:10, brand:"MG", model:"Hector", year:2023, engine:"1.5L Turbo", hp:141, transmission:"CVT", topSpeed:190, priceINR:1800000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2" },

{ id:11, brand:"Audi", model:"A6", year:2023, engine:"2.0L Turbo", hp:261, transmission:"Automatic", topSpeed:250, priceINR:6500000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1503376780353-7e6692767b70" },

{ id:12, brand:"Audi", model:"RS5", year:2023, engine:"2.9L Twin Turbo V6", hp:444, transmission:"Automatic", topSpeed:250, priceINR:11000000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6" },

{ id:13, brand:"BMW", model:"3 Series", year:2023, engine:"2.0L Turbo", hp:255, transmission:"Automatic", topSpeed:250, priceINR:7000000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1555215695-3004980ad54d" },

{ id:14, brand:"BMW", model:"M4 Competition", year:2023, engine:"3.0L Twin Turbo I6", hp:503, transmission:"Automatic", topSpeed:290, priceINR:14000000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1511910849309-0c0d8e6a7b87" },

{ id:15, brand:"Mercedes", model:"C-Class", year:2023, engine:"2.0L Turbo", hp:255, transmission:"Automatic", topSpeed:250, priceINR:6000000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1555215695-3004980ad54d" },

{ id:16, brand:"Mercedes", model:"AMG C63", year:2023, engine:"4.0L Twin Turbo V8", hp:503, transmission:"Automatic", topSpeed:290, priceINR:15000000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1617814076367-b759c7d7e738" },

{ id:17, brand:"Porsche", model:"911 Carrera", year:2023, engine:"3.0L Twin Turbo Flat-6", hp:379, transmission:"PDK", topSpeed:293, priceINR:18000000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1504215680853-026ed2a45def" },

{ id:18, brand:"Lamborghini", model:"Huracan EVO", year:2023, engine:"5.2L V10", hp:631, transmission:"Dual Clutch", topSpeed:325, priceINR:35000000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1603386329225-868f9b1ee6e9" },

{ id:19, brand:"Ferrari", model:"F8 Tributo", year:2023, engine:"3.9L Twin Turbo V8", hp:710, transmission:"Dual Clutch", topSpeed:340, priceINR:40000000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1502877338535-766e1452684a" },

{ id:20, brand:"Rolls-Royce", model:"Ghost", year:2023, engine:"6.75L Twin Turbo V12", hp:563, transmission:"Automatic", topSpeed:250, priceINR:65000000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1580273916550-e323be2ae537" },

{ id:21, brand:"Ford", model:"Mustang GT", year:2023, engine:"5.0L V8", hp:450, transmission:"Automatic", topSpeed:250, priceINR:7500000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1542362567-b07e54358753" },

{ id:22, brand:"Chevrolet", model:"Camaro SS", year:2023, engine:"6.2L V8", hp:455, transmission:"Manual", topSpeed:290, priceINR:8000000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1549921296-3a6b6c44d0b6" },

{ id:23, brand:"Nissan", model:"GT-R", year:2023, engine:"3.8L Twin Turbo V6", hp:565, transmission:"Dual Clutch", topSpeed:315, priceINR:21000000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1606152421802-db97b9c7a11b" },

{ id:24, brand:"Tesla", model:"Model 3", year:2023, engine:"Electric Motor", hp:283, transmission:"Automatic", topSpeed:225, priceINR:6000000, fuelType:"Electric", image:"https://images.unsplash.com/photo-1511396275275-9b3a5f8d5d51" },

{ id:25, brand:"Tesla", model:"Model S Plaid", year:2023, engine:"Tri Motor Electric", hp:1020, transmission:"Automatic", topSpeed:322, priceINR:13000000, fuelType:"Electric", image:"https://images.unsplash.com/photo-1560958089-b8a1929cea89" },

{ id:26, brand:"Jeep", model:"Wrangler", year:2023, engine:"2.0L Turbo", hp:270, transmission:"Automatic", topSpeed:180, priceINR:6000000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" },

{ id:27, brand:"Land Rover", model:"Defender", year:2023, engine:"3.0L Turbo", hp:395, transmission:"Automatic", topSpeed:208, priceINR:9000000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1592194996308-7b43878e84a6" },

{ id:28, brand:"Volvo", model:"XC90", year:2023, engine:"2.0L Hybrid", hp:400, transmission:"Automatic", topSpeed:230, priceINR:9500000, fuelType:"Hybrid", image:"https://images.unsplash.com/photo-1502877338535-766e1452684a" },

{ id:29, brand:"Jaguar", model:"F-Type", year:2023, engine:"5.0L Supercharged V8", hp:575, transmission:"Automatic", topSpeed:300, priceINR:13000000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1525609004556-c46c7d6cf023" },

{ id:30, brand:"Aston Martin", model:"DB11", year:2023, engine:"4.0L Twin Turbo V8", hp:528, transmission:"Automatic", topSpeed:309, priceINR:30000000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1504215680853-026ed2a45def" },

{ id:31, brand:"Mercedes", model:"G-Class (G 63 AMG)", year:2023, engine:"4.0L Twin Turbo V8", hp:577, transmission:"9-Speed Automatic", topSpeed:240, priceINR:30000000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1617814076367-b759c7d7e738" },

{ id:32, brand:"Land Rover", model:"Defender 110", year:2023, engine:"3.0L Turbo Inline-6", hp:395, transmission:"8-Speed Automatic", topSpeed:208, priceINR:9500000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1592194996308-7b43878e84a6" },

{ id:33, brand:"Land Rover", model:"Range Rover Velar", year:2023, engine:"2.0L Turbo Inline-4", hp:247, transmission:"8-Speed Automatic", topSpeed:217, priceINR:9000000, fuelType:"Petrol", image:"https://images.unsplash.com/photo-1553440569-bcc63803a83d" }

];

module.exports = cars;
