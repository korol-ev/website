'use client';

import { useState } from 'react';

const EVKM = 1.5;
const PRICE = 18;
const COST = 9;

const formatInr = (value) => `₹${Math.round(value).toLocaleString('en-IN')}`;

/**
 * Interactive EV driver savings and station earnings calculator.
 */
export function CalculatorSection() {
  const [tab, setTab] = useState('driver');

  // Driver savings inputs
  const [kmPerDay, setKmPerDay] = useState(40);
  const [fuelPrice, setFuelPrice] = useState(100);
  const [mileage, setMileage] = useState(15);

  // Station earnings inputs
  const [chargers, setChargers] = useState(4);
  const [sessionsPerDay, setSessionsPerDay] = useState(6);
  const [kwhPerSession, setKwhPerSession] = useState(20);

  const petrolMonthly = (kmPerDay * 30 / mileage) * fuelPrice;
  const evMonthly = kmPerDay * 30 * EVKM;
  const yearlySavings = (petrolMonthly - evMonthly) * 12;

  const monthlyKwh = chargers * sessionsPerDay * kwhPerSession * 30;
  const monthlyRevenue = monthlyKwh * PRICE;
  const electricityCost = monthlyKwh * COST;
  const grossMargin = monthlyKwh * (PRICE - COST);

  return (
    <section className="section section--alt" id="calc">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">Calculator</span>
            <h2>Run the numbers</h2>
          </div>
        </div>

        <div className="calc-tabs reveal" role="tablist" aria-label="Calculator mode">
          <button
            type="button"
            role="tab"
            className={`calc-tab${tab === 'driver' ? ' is-active' : ''}`}
            aria-selected={tab === 'driver'}
            onClick={() => setTab('driver')}
          >
            Driver savings
          </button>
          <button
            type="button"
            role="tab"
            className={`calc-tab${tab === 'station' ? ' is-active' : ''}`}
            aria-selected={tab === 'station'}
            onClick={() => setTab('station')}
          >
            Station earnings
          </button>
        </div>

        {tab === 'driver' ? (
          <div className="calc-card reveal" role="tabpanel">
            <div className="calc-ctrl">
              <label>
                <span className="calc-label-row">
                  <span>Distance per day</span>
                  <b>{kmPerDay} km</b>
                </span>
                <input
                  type="range"
                  min={10}
                  max={200}
                  value={kmPerDay}
                  onChange={(e) => setKmPerDay(Number(e.target.value))}
                />
              </label>
              <label>
                <span className="calc-label-row">
                  <span>Petrol price</span>
                  <b>₹{fuelPrice} per litre</b>
                </span>
                <input
                  type="range"
                  min={80}
                  max={130}
                  value={fuelPrice}
                  onChange={(e) => setFuelPrice(Number(e.target.value))}
                />
              </label>
              <label>
                <span className="calc-label-row">
                  <span>Petrol vehicle mileage</span>
                  <b>{mileage} km per litre</b>
                </span>
                <input
                  type="range"
                  min={8}
                  max={30}
                  value={mileage}
                  onChange={(e) => setMileage(Number(e.target.value))}
                />
              </label>
            </div>

            <div className="calc-out">
              <div className="calc-out__row">
                <span>Petrol cost per month</span>
                <b>{formatInr(petrolMonthly)}</b>
              </div>
              <div className="calc-out__row">
                <span>EV charging cost per month</span>
                <b>{formatInr(evMonthly)}</b>
              </div>
              <div className="calc-out__row calc-out__row--big">
                <span>You save each year</span>
                <b>{formatInr(yearlySavings)}</b>
              </div>
              <small className="calc-note">
                Assumes about ₹1.5 per km for EV charging and 30 days a month.
              </small>
            </div>
          </div>
        ) : (
          <div className="calc-card reveal" role="tabpanel">
            <div className="calc-ctrl">
              <label>
                <span className="calc-label-row">
                  <span>Chargers at your station</span>
                  <b>{chargers}</b>
                </span>
                <input
                  type="range"
                  min={1}
                  max={12}
                  value={chargers}
                  onChange={(e) => setChargers(Number(e.target.value))}
                />
              </label>
              <label>
                <span className="calc-label-row">
                  <span>Sessions per charger each day</span>
                  <b>{sessionsPerDay}</b>
                </span>
                <input
                  type="range"
                  min={1}
                  max={20}
                  value={sessionsPerDay}
                  onChange={(e) => setSessionsPerDay(Number(e.target.value))}
                />
              </label>
              <label>
                <span className="calc-label-row">
                  <span>Average energy per session</span>
                  <b>{kwhPerSession} kWh</b>
                </span>
                <input
                  type="range"
                  min={5}
                  max={50}
                  value={kwhPerSession}
                  onChange={(e) => setKwhPerSession(Number(e.target.value))}
                />
              </label>
            </div>

            <div className="calc-out">
              <div className="calc-out__row">
                <span>Monthly revenue</span>
                <b>{formatInr(monthlyRevenue)}</b>
              </div>
              <div className="calc-out__row">
                <span>Electricity cost</span>
                <b>{formatInr(electricityCost)}</b>
              </div>
              <div className="calc-out__row calc-out__row--big">
                <span>Gross margin</span>
                <b>{formatInr(grossMargin)}</b>
              </div>
              <small className="calc-note">
                Illustration only. Assumes ₹18 per kWh sold and ₹9 per kWh electricity. Rent, staff
                and franchise fees are not included.
              </small>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
