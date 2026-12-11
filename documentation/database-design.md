# Database Design

Phase 1 defines only the custom `accounts.User` model (extends Django's `AbstractUser` with a `role` field), created before the first migration so it never has to be swapped later.

Entities planned for Phase 2: Pharmacy (facility), Medicine, MedicineCategory, Inventory, Order, OrderItem, Prescription, Notification. The ER diagram and constraints will be documented here.
