import { Router } from "express";
import { cars } from "../../fakeData/fakeCars.js";

export const router = Router();

router.get("/", (req, res) => {
  res.json(cars);
});

router.post("/", (req, res) => {
  const { car_number, brand } = req.body || {};
  if (!car_number || !brand) {
    return res.status(400).json({ error: "car number and brand are required" });
  }

  const nextId = String(
    (cars.reduce((max, u) => Math.max(max, Number(u.id)), 0) || 0) + 1,
  );

  const newCar = { id: nextId, car_number: car_number, brand: brand };

  cars.push(newCar);

  return res.status(201).json(newCar);
});

router.put("/:id", (req, res) => {
  const car = cars.find((u) => u.id === req.params.id);

  if (!car) {
    return res.status(404).json({ error: "Car not found!" });
  }

  const { car_number, brand, model } = req.body;

  if (!car_number || !brand || !model) {
    return res
      .status(400)
      .json({ error: "car name, brand and model are required!" });
  }

  car.car_number = car_number;
  car.brand = brand;
  car.model = model;

  res.status(200).json(car);
});

router.delete("/:id", (req, res) => {
  const carIndex = cars.findIndex((u) => u.id === req.params.id);

  if (carIndex === -1) {
    return res.status(404).json({ error: "Car not found!" });
  }

  const deletedCar = cars.splice(carIndex, 1)[0];

  return res.status(200).json({ message: "Car deleted.", car: deletedCar });
});
