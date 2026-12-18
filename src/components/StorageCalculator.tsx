"use client";

import { useState } from "react";

/**
 * "How much do you have today?" — the visitor sets how much photo data they
 * keep now and how much they add each year, and sees what keeping it costs in
 * a cloud plan versus on hard drives they own. Storage only: bckup's own plan
 * is not shown (no pricing on the site, the user 2026-12-16/18).
 *
 * Reference prices (checked 2026-12-18, update when they move):
 * - Cloud: Google One 2 TB, ₹6,500 a year in India (freepressjournal.in,
 *   Jul 2025); plans stack in 2 TB blocks. Dropbox Plus is similar (2 TB,
 *   $9.99/month yearly).
 * - Drives: WD Elements 4 TB about ₹24,000, 2 TB about ₹11,600
 *   (smartprix.com, Dec 2026), so about ₹6,000 per TB, bought once.
 */
const CLOUD_BLOCK_TB = 2;
const CLOUD_BLOCK_PER_YEAR = 6500;
const DRIVE_TB = 4;
const DRIVE_PRICE = 24000;

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

function costs(now: number, perYear: number, years: number) {
  const rows: { year: number; tb: number; cloud: number; drives: number }[] = [];
  let cloud = 0;
  for (let y = 1; y <= years; y++) {
    const tb = now + perYear * (y - 1); // data held during year y
    cloud += Math.ceil(tb / CLOUD_BLOCK_TB) * CLOUD_BLOCK_PER_YEAR;
    const drives = Math.ceil(Math.max(tb, 0.01) / DRIVE_TB) * DRIVE_PRICE;
    rows.push({ year: y, tb, cloud, drives });
  }
  return rows;
}

export default function StorageCalculator() {
  const [now, setNow] = useState(4);
  const [perYear, setPerYear] = useState(2);
  const [years, setYears] = useState(5);

  const rows = costs(now, perYear, years);
  const last = rows[rows.length - 1];
  const max = Math.max(last.cloud, last.drives);
  const ratio = last.drives > 0 ? last.cloud / last.drives : 0;

  return (
    <div className="calc">
      <div className="calc-inputs">
        <label className="calc-field">
          <span className="calc-label">
            Photos and videos you keep today
            <output>{now} TB</output>
          </span>
          <input
            type="range"
            min={0.5}
            max={40}
            step={0.5}
            value={now}
            onChange={(e) => setNow(Number(e.target.value))}
          />
        </label>
        <label className="calc-field">
          <span className="calc-label">
            New work you add each year
            <output>{perYear} TB</output>
          </span>
          <input
            type="range"
            min={0}
            max={10}
            step={0.5}
            value={perYear}
            onChange={(e) => setPerYear(Number(e.target.value))}
          />
        </label>
        <div className="calc-field">
          <span className="calc-label">Over</span>
          <div className="calc-seg" role="group" aria-label="Number of years">
            {[1, 3, 5].map((y) => (
              <button
                key={y}
                type="button"
                aria-pressed={years === y}
                className={years === y ? "is-on" : ""}
                onClick={() => setYears(y)}
              >
                {y} {y === 1 ? "year" : "years"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="calc-result" aria-live="polite">
        <p className="calc-head">
          {ratio >= 1.15 ? (
            <>
              Keeping it in the cloud costs <strong>{ratio.toFixed(1)}×</strong> more.
            </>
          ) : (
            <>For a short time, the cloud and your own drives cost about the same.</>
          )}
        </p>

        <div className="calc-bars">
          <div className="calc-bar">
            <div className="calc-bar-top">
              <span>Cloud plan</span>
              <strong>{inr(last.cloud)}</strong>
            </div>
            <div className="calc-track"><i className="is-cloud" style={{ width: `${(last.cloud / max) * 100}%` }} /></div>
            <p>Paid every year, and it grows with your archive.</p>
          </div>
          <div className="calc-bar">
            <div className="calc-bar-top">
              <span>Drives you own, with bckup</span>
              <strong>{inr(last.drives)}</strong>
            </div>
            <div className="calc-track"><i className="is-own" style={{ width: `${(last.drives / max) * 100}%` }} /></div>
            <p>Bought once. No fee per drive, and they stay yours.</p>
          </div>
        </div>

        <p className="calc-fine">
          Storage only, for {last.tb.toLocaleString("en-IN")} TB by year {years}. Cloud is a 2 TB plan at ₹6,500 a year,
          stacked as you grow; drives are 4 TB at about ₹24,000 each. Your bckup plan isn&apos;t included: we
          share it on the demo call.
        </p>
      </div>
    </div>
  );
}
