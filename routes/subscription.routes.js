import { Router } from "express";
import authorize from "../middlewares/auth.middleware.js";
import { createSubscription, getUserSubscriptions } from "../controllers/subscription.controller.js";

const subscriptionRoutes = Router();

// Get all subscriptions
subscriptionRoutes.get('/', (req, res) => {
  res.json({ title: "Get all subscriptions" });
});

// Get subscription details
subscriptionRoutes.get('/:id', (req, res) => {
  res.json({ title: "Get subscription details", id: req.params.id });
});

// Create subscription
subscriptionRoutes.post('/', authorize, createSubscription);

// Update subscription
subscriptionRoutes.put('/:id', (req, res) => {
  res.json({ title: "Update subscription", id: req.params.id, body: req.body });
});

// Delete subscription
subscriptionRoutes.delete('/:id', (req, res) => {
  res.json({ title: "Delete subscription", id: req.params.id });
});

// Get all subscriptions for a user
subscriptionRoutes.get('/user/:id', authorize, getUserSubscriptions);

// Cancel subscription
subscriptionRoutes.put('/:id/cancel', (req, res) => {
  res.json({ title: "Cancel subscription", id: req.params.id });
});

// Get upcoming renewals
subscriptionRoutes.get('/upcoming-renewals', (req, res) => {
  res.json({ title: "Get upcoming renewals" });
});

export default subscriptionRoutes;
