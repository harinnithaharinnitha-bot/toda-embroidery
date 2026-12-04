import "dotenv/config";
import express from "express";
import cors from "cors";
import crypto from "crypto";
import Razorpay from "razorpay";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const port = process.env.PORT || 5000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(cors());
app.use(express.json());

const orders = new Map();
const hasRazorpay = Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
const razorpay = hasRazorpay
  ? new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET })
  : null;

app.post("/api/payments/order", async (req, res) => {
  const amount = Number(req.body.amount);
  if (!Number.isFinite(amount) || amount < 1) {
    return res.status(400).json({ error: "Invalid order amount" });
  }
  if (!razorpay) {
    const orderId = `TODA-DEMO-${Date.now().toString().slice(-8)}`;
    orders.set(orderId, { amount, customer: req.body.customer, items: req.body.items, status: "demo" });
    return res.json({ demo: true, orderId });
  }
  try {
    const amountPaise = Math.round(amount * 100);
    const gatewayOrder = await razorpay.orders.create({
      amount: amountPaise,
      currency: "INR",
      receipt: `toda_${Date.now()}`
    });
    const orderId = `TODA-${Date.now().toString().slice(-8)}`;
    orders.set(orderId, { gatewayOrderId: gatewayOrder.id, amount, customer: req.body.customer, items: req.body.items, status: "created" });
    res.json({
      id: gatewayOrder.id,
      amount: gatewayOrder.amount,
      currency: gatewayOrder.currency,
      key: process.env.RAZORPAY_KEY_ID,
      orderId
    });
  } catch (error) {
    console.error("Razorpay order creation failed:", error.message);
    res.status(502).json({ error: "Payment order could not be created" });
  }
});

app.post("/api/payments/verify", (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;
  if (!hasRazorpay || !process.env.RAZORPAY_KEY_SECRET) {
    return res.status(503).json({ error: "Razorpay is not configured" });
  }
  const signatureData = `${razorpay_order_id}|${razorpay_payment_id}`;
  const expected = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(signatureData)
    .digest("hex");
  if (expected !== razorpay_signature) {
    return res.status(400).json({ error: "Invalid payment signature" });
  }
  const order = orders.get(orderId);
  if (!order || order.gatewayOrderId !== razorpay_order_id) {
    return res.status(404).json({ error: "Order not found" });
  }
  order.status = "paid";
  order.paymentId = razorpay_payment_id;
  res.json({ verified: true, orderId });
});

app.get("/api/health", (_req, res) => res.json({ status: "ok", payments: hasRazorpay ? "razorpay" : "demo" }));

const dist = path.resolve(__dirname, "../dist");
app.use(express.static(dist));
app.get("*", (_req, res) => res.sendFile(path.join(dist, "index.html")));

app.listen(port, () => {
  console.log(`Toda Embroidery server running at http://localhost:${port}`);
  console.log(hasRazorpay ? "Razorpay is configured" : "Razorpay keys missing: checkout uses demo confirmation");
});
