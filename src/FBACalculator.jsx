import React, { useState } from "react";

// Utility function to format numbers as currency (e.g., $1,234.56)
function formatCurrency(value) {
  if (value === "" || isNaN(value)) return "";
  return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function FBACalculator() {
  // State hooks for user inputs
  const [sellingPrice, setSellingPrice] = useState("");
  const [productCost, setProductCost] = useState("");
  const [referralFeePercent, setReferralFeePercent] = useState("");
  const [fbaFee, setFbaFee] = useState("");
  const [shippingCost, setShippingCost] = useState("");

  // Function to reset the calculator
  const resetCalculator = () => {
    setSellingPrice("");
    setProductCost("");
    setReferralFeePercent("");
    setFbaFee("");
    setShippingCost("");
  };

  // Input validation helpers
  const isInputValid = (value) => value !== "" && !isNaN(value) && Number(value) >= 0;

  // Calculations
  const referralFee =
    isInputValid(sellingPrice) && isInputValid(referralFeePercent)
      ? (Number(sellingPrice) * Number(referralFeePercent)) / 100
      : 0;
  const totalCost =
    [productCost, fbaFee, shippingCost].every(isInputValid)
      ? Number(productCost) + Number(fbaFee) + Number(shippingCost) + referralFee
      : 0;
  const netProfit = isInputValid(sellingPrice) && totalCost !== 0 ? Number(sellingPrice) - totalCost : 0;
  const profitMargin =
    isInputValid(sellingPrice) && Number(sellingPrice) !== 0
      ? (netProfit / Number(sellingPrice)) * 100
      : 0;

  // Helper for error messages
  const showError = (value, label) => {
    if (value === "") return `${label} is required.`;
    if (isNaN(value)) return `${label} must be a number.`;
    if (Number(value) < 0) return `${label} cannot be negative.`;
    return null;
  };

  return (
    <div style={styles.container}>
            padding: 0;
          }
          .fba-card {
            padding: 12px;
            border-radius: 0;
            box-shadow: none;
            max-width: 100vw;
            margin: 0;
            min-height: 100vh;
          }
          .fba-section {
            margin-bottom: 9px;
          }
          .fba-input-group label, .fba-input-group input {
            font-size: 1rem;
          }
          .fba-input {
            max-width: 95vw;
            width: 99%;
            font-size: 1rem;
          }
          .fba-reset-btn {
            width: 100%;
            font-size: 1.08rem;
            margin-top: 13px;
          }
        }
      `}</style>
      <div style={styles.container} className="fba-container">
      <div style={styles.card}>
        {/* Title */}
        <h2>Amazon FBA Profit Calculator</h2>

        {/* Input section */}
        <div style={styles.section}>
          <h3>Inputs</h3>

          {/* Selling Price */}
          <div style={styles.inputGroup}>
            <label>
              Selling Price ($):
              <input
                type="number"
                min="0"
                step="0.01"
                value={sellingPrice}
                onChange={e => setSellingPrice(e.target.value)}
                style={styles.input}
                placeholder="e.g. 29.99"
              />
            </label>
            <span style={styles.tooltip} title="Item's final selling price on Amazon">
              ⓘ
            </span>
          </div>
          {showError(sellingPrice, "Selling Price") && (
            <div style={styles.error}>{showError(sellingPrice, "Selling Price")}</div>
          )}

          {/* Product Cost */}
          <div style={styles.inputGroup}>
            <label>
              Product Cost ($):
              <input
                type="number"
                min="0"
                step="0.01"
                value={productCost}
                onChange={e => setProductCost(e.target.value)}
                style={styles.input}
                placeholder="e.g. 10.00"
              />
            </label>
            <span style={styles.tooltip} title="How much you pay for the product itself">
              ⓘ
            </span>
          </div>
          {showError(productCost, "Product Cost") && (
            <div style={styles.error}>{showError(productCost, "Product Cost")}</div>
          )}

          {/* Referral Fee Percent */}
          <div style={styles.inputGroup}>
            <label>
              Referral Fee (%):
              <input
                type="number"
                min="0"
                step="0.1"
                value={referralFeePercent}
                onChange={e => setReferralFeePercent(e.target.value)}
                style={styles.input}
                placeholder="e.g. 15"
              />
            </label>
            <span style={styles.tooltip} title="Amazon's percentage charge per sale (usually 15%)">
              ⓘ
            </span>
          </div>
          {showError(referralFeePercent, "Referral Fee") && (
            <div style={styles.error}>{showError(referralFeePercent, "Referral Fee")}</div>
          )}

          {/* FBA Fee */}
          <div style={styles.inputGroup}>
            <label>
              FBA Fee ($):
              <input
                type="number"
                min="0"
                step="0.01"
                value={fbaFee}
                onChange={e => setFbaFee(e.target.value)}
                style={styles.input}
                placeholder="e.g. 4.25"
              />
            </label>
            <span style={styles.tooltip} title="Amazon's fee for order fulfillment, shipping, and handling">
              ⓘ
            </span>
          </div>
          {showError(fbaFee, "FBA Fee") && <div style={styles.error}>{showError(fbaFee, "FBA Fee")}</div>}

          {/* Shipping Cost */}
          <div style={styles.inputGroup}>
            <label>
              Shipping Cost ($):
              <input
                type="number"
                min="0"
                step="0.01"
                value={shippingCost}
                onChange={e => setShippingCost(e.target.value)}
                style={styles.input}
                placeholder="e.g. 2.50"
              />
            </label>
            <span style={styles.tooltip} title="Cost to ship the product to Amazon's warehouse">
              ⓘ
            </span>
          </div>
          {showError(shippingCost, "Shipping Cost") && (
            <div style={styles.error}>{showError(shippingCost, "Shipping Cost")}</div>
          )}

          {/* Reset button */}
          <button style={styles.resetBtn} onClick={resetCalculator}>Reset</button>
        </div>

        {/* Output section */}
        <div style={styles.section}>
          <h3>Results</h3>

          <div style={styles.resultRow}>
            <span>Referral Fee: </span>
            <span>{formatCurrency(referralFee)}</span>
          </div>
          <div style={styles.resultRow}>
            <span>Total Cost: </span>
            <span>{formatCurrency(totalCost)}</span>
          </div>
          <div style={styles.resultRow}>
            <span>Net Profit: </span>
            <span>{formatCurrency(netProfit)}</span>
          </div>
          <div
            style={{
              ...styles.resultRow,
              color: profitMargin >= 0 ? "green" : "crimson",
              fontWeight: 600,
              fontSize: 18,
            }}
          >
            <span>Profit Margin: </span>
            <span>
              {isNaN(profitMargin) || sellingPrice === "" ? "" : profitMargin.toFixed(2) + "%"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// CSS-in-JS for layout and visual improvements
const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f3f8fa",
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    padding: 16,
  },
  card: {
    background: "#fff",
    borderRadius: 18,
    boxShadow: "0 8px 36px rgba(0,0,0,0.11)",
    padding: 32,
    maxWidth: 420,
    width: "100%",
    margin: 12,
    display: "flex",
    flexDirection: "column",
    gap: 24,
  },
  section: {
    marginBottom: 12,
  },
  inputGroup: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    marginBottom: 3,
  },
  input: {
    border: "1px solid #b7c8d3",
    borderRadius: 6,
    padding: "7px 8px",
    fontSize: 16,
    marginLeft: 5,
    outline: "none",
    width: 120,
    background: "#fcfdff",
    transition: "border 0.2s",
  },
  error: {
    color: "crimson",
    fontSize: 13,
    marginBottom: 6,
    marginLeft: 1,
  },
  tooltip: {
    display: "inline-block",
    marginLeft: 5,
    fontSize: 15,
    cursor: "pointer",
    color: "#355a8a",
    borderBottom: "1px dotted #355a8a",
  },
  resetBtn: {
    marginTop: 15,
    background: "#f6fafd",
    border: "1px solid #c3deef",
    borderRadius: 8,
    padding: "7px 15px",
    fontWeight: 600,
    cursor: "pointer",
    color: "#355a8a",
    transition: "background 0.2s, border 0.2s",
  },
  resultRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 16,
    marginTop: 5,
    marginBottom: 5,
  },
};

export default FBACalculator;

