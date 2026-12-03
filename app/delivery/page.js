
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  readOrder,
  saveOrder,
  calculateOrder,
  money,
} from "../../lib/order";

export default function Delivery() {
  const [order, setOrder] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    eventType: "Birthday",
    eventDate: "",
    eventTime: "",
    notes: "",
    deliveryRequired: true,
  });

  const [saved, setSaved] = useState(false);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    setOrder((o) => ({ ...o, ...readOrder() }));
  }, []);

  const update = (k, v) => {
    setOrder((o) => ({ ...o, [k]: v }));
    setSaved(false);
    setApiError("");
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaved(false);
    setApiError("");

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(order),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Order submission failed"
        );
      }

      saveOrder({ ...order, orderId: result.orderId, orderNumber: result.orderNumber });
      setSaved(true);
      window.location.href = `/orders/${result.orderId}`;
    } catch (error) {
      setApiError(error.message);
    }
  };

  const c = calculateOrder(order);

  return (
    <section className="page-section container">
      <div className="page-heading">
        <p className="eyebrow">STEP 03 · DELIVERY DETAILS</p>
        <h1>
          Where's the party <em>happening?</em>
        </h1>
        <p>
          Share a few details so we can prepare your sweet delivery.
        </p>
      </div>

      <div className="delivery-layout">
        <form
          className="panel delivery-form"
          onSubmit={submit}
        >
          <p className="eyebrow">YOUR DETAILS</p>
          <h2>Who's placing the order?</h2>

          <div className="field-grid">
            <label className="field">
              <span>Full name *</span>
              <input
                required
                value={order.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Your name"
              />
            </label>

            <label className="field">
              <span>Phone number *</span>
              <input
                required
                type="tel"
                pattern="[0-9]{10}"
                title="Enter a 10-digit phone number"
                value={order.phone}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="10-digit mobile number"
              />
            </label>
          </div>

          <label className="field">
            <span>Email address</span>
            <input
              type="email"
              value={order.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="you@example.com"
            />
          </label>

          <div className="form-divider"></div>

          <p className="eyebrow">THE CELEBRATION</p>
          <h2>Tell us about the event</h2>

          <div className="field-grid">
            <label className="field">
              <span>Event type</span>
              <select
                value={order.eventType}
                onChange={(e) => update("eventType", e.target.value)}
              >
                <option>Birthday</option>
                <option>Wedding</option>
                <option>College event</option>
                <option>Corporate event</option>
                <option>Family gathering</option>
                <option>Other</option>
              </select>
            </label>

            <label className="field">
              <span>Event date *</span>
              <input
                required
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={order.eventDate}
                onChange={(e) => update("eventDate", e.target.value)}
              />
            </label>
          </div>

          <div className="field-grid">
            <label className="field">
              <span>Preferred delivery time *</span>
              <input
                required
                type="time"
                value={order.eventTime}
                onChange={(e) => update("eventTime", e.target.value)}
              />
            </label>

            <label className="field">
              <span>City *</span>
              <input
                required
                value={order.city}
                onChange={(e) => update("city", e.target.value)}
                placeholder="Your city"
              />
            </label>
          </div>

          <label className="field">
            <span>Delivery address *</span>
            <textarea
              required
              rows="3"
              value={order.address}
              onChange={(e) => update("address", e.target.value)}
              placeholder="House number, street, area and landmark"
            />
          </label>

          <label className="field">
            <span>Special instructions</span>
            <textarea
              rows="2"
              value={order.notes}
              onChange={(e) => update("notes", e.target.value)}
              placeholder="Anything else we should know?"
            />
          </label>

          <label className="check-line">
            <input
              type="checkbox"
              checked={order.deliveryRequired !== false}
              onChange={(e) =>
                update("deliveryRequired", e.target.checked)
              }
            />
            I need delivery to my event location
          </label>

          <button
            className="button button-dark full-button"
            type="submit"
          >
            Save delivery details →
          </button>

          {saved && (
            <p className="success-message">
              ✓ Delivery details saved! You can now review your invoice.
            </p>
          )}

          {apiError && (
            <p className="error-message">{apiError}</p>
          )}
        </form>

        <aside className="summary-card">
          <p className="eyebrow">ORDER ESTIMATE</p>
          <h3>Almost party time.</h3>

          <div className="summary-line">
            <span>Guests</span>
            <strong>{c.guests}</strong>
          </div>

          <div className="summary-line">
            <span>Total scoops</span>
            <strong>{c.totalScoops}</strong>
          </div>

          <div className="summary-line">
            <span>Delivery</span>
            <strong>
              {c.delivery === 0 ? "Free" : money(c.delivery)}
            </strong>
          </div>

          <div className="summary-total">
            <span>Estimated total</span>
            <strong>{money(c.total)}</strong>
          </div>

          <p className="small muted">
            Save your details, then review and print your invoice.
          </p>

          <Link
            className="button button-outline full-button"
            href="/invoice"
          >
            Go to invoice →
          </Link>
        </aside>
      </div>
    </section>
  );
}
